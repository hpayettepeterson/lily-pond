import * as T from 'three'
import { U, glsl, Paint } from './water.js'

const quadCam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), tri = new T.BufferGeometry()
tri.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3))
const pass = (uniforms, fragmentShader) => { const s = new T.Scene(), m = new T.Mesh(tri, new T.ShaderMaterial({ uniforms, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'varying vec2 u;\n' + fragmentShader })); m.frustumCulled = false; s.add(m); s.mat = m.material; return s }
const rt = (o = {}) => new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, depthBuffer: false, minFilter: T.LinearFilter, magFilter: T.LinearFilter, ...o })

export class Post {
  constructor(gl, cam) {
    this.gl = gl; this.cam = cam
    this.main = rt({ depthBuffer: true, samples: 4, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter })
    this.main.depthTexture = new T.DepthTexture(4, 4, T.UnsignedIntType)
    this.ray = rt(); this.ray2 = rt(); this.q = rt(); this.q2 = rt(); this.e = rt(); this.e2 = rt()
    const near = cam.near.toFixed(3), farz = cam.far.toFixed(1)
    const lin = `float lin(float d){float z=d*2.-1.;return 2.*${near}*${farz}/(${farz}+${near}-z*(${farz}-${near}));}`
    this.shafts = pass({ ...U, tD: { value: this.main.depthTexture }, uInv: { value: new T.Matrix4() }, uF: { value: 0 } }, glsl + lin + `
      uniform sampler2D tD;uniform mat4 uInv;uniform float uF;
      void main(){
        vec4 a=uInv*vec4(u*2.-1.,1.,1.);vec3 rd=normalize(a.xyz/a.w-cameraPosition);
        vec4 b=uInv*vec4(u*2.-1.,texture2D(tD,u).r*2.-1.,1.);float z=min(lin(texture2D(tD,u).r),7.5),d=min(length(b.xyz/b.w-cameraPosition),7.5);
        if(rd.y>0.)d=min(d,-cameraPosition.y/max(rd.y,1e-3));
        float j=fract(52.9829189*fract(dot(gl_FragCoord.xy+5.588*uF,vec2(.06711056,.00583715))));
        vec3 L=vec3(0.),src=uScat*uSunCol*phase(dot(rd,uSun));const int N=18;float ds=d/float(N);
        for(int i=0;i<N;i++){float s=(float(i)+j)*ds;vec3 p=cameraPosition+rd*s;
          float v=pads(toSurf(p),2.2+min(1.6,-p.y))*focus(p);
          float k=v-1.;L+=src*down(p.y)*exp(-uC*s)*(k<0.?k:k*2.4)*ds;}
        gl_FragColor=vec4(L,z);
      }`)
    this.blur = pass({ t: { value: null }, s: { value: new T.Vector2() }, k: { value: 0 } }, `uniform sampler2D t;uniform vec2 s;uniform float k;
      void main(){vec4 c=vec4(0.);float w=0.,d0=texture2D(t,u).a;for(int i=-5;i<=5;i++){float f=float(i);vec4 x=texture2D(t,u+s*f);float g=exp(-f*f*.09)*mix(1.,exp(-abs(x.a-d0)*1.6),k);c+=x*g;w+=g;}gl_FragColor=vec4(c.rgb/w,k>.5?d0:1.);}`)
    this.copy = pass({ t: { value: this.main.texture }, l: { value: 2 } }, `uniform sampler2D t;uniform float l;void main(){gl_FragColor=vec4(clamp(textureLod(t,u,l).rgb,0.,14.),1.);}`)
    this.final = pass({
      t: { value: this.main.texture }, tD: { value: this.main.depthTexture }, tR: { value: this.ray.texture }, tQ: { value: this.q.texture }, tE: { value: this.e.texture },
      px: { value: new T.Vector2() }, exposure: { value: 1 }, time: U.uTime, near: { value: 1 }, night: { value: 0 }, grain: { value: 1 }
    }, lin + `
      uniform sampler2D t,tD,tR,tQ,tE;uniform vec2 px;uniform float exposure,time,near,night,grain;
      vec3 curve(vec3 x){x*=.72;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
      void main(){
        float d=lin(texture2D(tD,u).r);
        // Water softens distant things. Close to the lens the focus falls off.
        float soft=smoothstep(2.0,6.,d)*2.6+smoothstep(.62,.22,d)*7.*near;
        vec3 c=vec3(0.);float w=0.;
        for(int i=0;i<9;i++){float a=float(i)*2.39996,r=sqrt(float(i)/9.)*soft;vec2 o=vec2(cos(a),sin(a))*r*px;
          float dd=lin(texture2D(tD,u+o).r);float k=i==0?1.:smoothstep(-.35,.0,dd-d+.12);c+=clamp(textureLod(t,u+o,min(soft*.28,2.)).rgb,0.,90.)*k;w+=k;}
        c/=w;
        vec3 q=texture2D(tQ,u).rgb,e=texture2D(tE,u).rgb;
        c=mix(c,q,.10+.45*smoothstep(3.2,8.,d));c=mix(c,e,.085);
        // The light rays are drawn small. Take them only from places at the same distance, so that edges stay clean.
        ivec2 rs=textureSize(tR,0);vec2 rp=u*vec2(rs)-.5,rf=fract(rp);ivec2 ri=ivec2(floor(rp));float dz=min(d,7.5),rw=0.;vec3 ray=vec3(0.);
        for(int j=0;j<2;j++)for(int i=0;i<2;i++){vec4 x=texelFetch(tR,clamp(ri+ivec2(i,j),ivec2(0),rs-1),0);
          float k=(i==0?1.-rf.x:rf.x)*(j==0?1.-rf.y:rf.y)*exp(-abs(x.a-dz)*6.)+1e-5;ray+=x.rgb*min(1.,dz/max(x.a,.05))*k;rw+=k;}
        c+=ray/rw;
        c=max(c,0.)*exposure;
        vec2 v=(u-.5)*vec2(1.,.82);c*=1.-.62*dot(v,v)*1.5;
        float l=dot(c,vec3(.3,.6,.1));c=max(mix(vec3(l),c,mix(mix(.80,.92,smoothstep(.0,.45,l)),.55,night)),0.);
        c=curve(c);
        c=mix(c,c*c*(3.-2.*c),.58);
        c=pow(c,vec3(1./2.2));
        float g=fract(sin(dot(gl_FragCoord.xy+fract(time)*61.,vec2(12.9898,78.233)))*43758.5453);
        c+=(g-.5)*.020*grain*(1.-.5*min(l,1.));
        gl_FragColor=vec4(c,1.);
      }`)
    // For a slow graphics chip: makes the full picture from a smaller one and keeps the edges sharp. After "FidelityFX Super Resolution 1.0" (EASU) by AMD, MIT licence.
    this.grow = pass({ t: { value: null }, time: U.uTime }, `uniform sampler2D t;uniform float time;
      void tap(inout vec4 s,vec2 o,vec2 dir,vec2 len,float lob,float clp,vec3 c){vec2 v=vec2(dot(o,dir),dot(o,vec2(-dir.y,dir.x)))*len;float d=min(dot(v,v),clp),b=.4*d-1.,a=lob*d-1.,w=(1.5625*b*b-.5625)*a*a;s+=vec4(c*w,w);}
      void edge(inout vec3 r,float w,float a,float b,float c,float d,float e){
        float x=d-b,y=e-a,lx=clamp(abs(x)/max(max(abs(d-c),abs(c-b)),1e-5),0.,1.),ly=clamp(abs(y)/max(max(abs(e-c),abs(c-a)),1e-5),0.,1.);r+=vec3(x,y,lx*lx+ly*ly)*w;}
      void main(){
        ivec2 S=textureSize(t,0)-1;vec2 p=u*vec2(S+1)-.5,fp=floor(p),q=p-fp;ivec2 z=ivec2(fp);
        #define R(x,y) texelFetch(t,clamp(z+ivec2(x,y),ivec2(0),S),0).rgb
        #define L(c) dot(c,vec3(.5,1.,.5))
        vec3 b=R(0,-1),c=R(1,-1),e=R(-1,0),f=R(0,0),g=R(1,0),h=R(2,0),i=R(-1,1),j=R(0,1),k=R(1,1),l=R(2,1),n=R(0,2),o=R(1,2);
        float bl=L(b),cl=L(c),el=L(e),fl=L(f),gl=L(g),hl=L(h),il=L(i),jl=L(j),kl=L(k),ll=L(l),nl=L(n),ol=L(o);vec3 r=vec3(0.);
        edge(r,(1.-q.x)*(1.-q.y),bl,el,fl,gl,jl);edge(r,q.x*(1.-q.y),cl,fl,gl,hl,kl);edge(r,(1.-q.x)*q.y,fl,il,jl,kl,nl);edge(r,q.x*q.y,gl,jl,kl,ll,ol);
        float m=dot(r.xy,r.xy);vec2 dir=m<3e-5?vec2(1.,0.):r.xy/sqrt(m);float w=r.z*.5;w*=w;
        float st=1./max(abs(dir.x),abs(dir.y)),lob=.5-.29*w,clp=1./lob;vec2 len=vec2(1.+(st-1.)*w,1.-.5*w);vec4 s=vec4(0.);
        #define A(c,x,y) tap(s,vec2(x,y)-q,dir,len,lob,clp,c);
        A(b,0.,-1.)A(c,1.,-1.)A(e,-1.,0.)A(f,0.,0.)A(g,1.,0.)A(h,2.,0.)A(i,-1.,1.)A(j,0.,1.)A(k,1.,1.)A(l,2.,1.)A(n,0.,2.)A(o,1.,2.)
        vec3 lo=min(min(f,g),min(j,k)),hi=max(max(f,g),max(j,k)),x=clamp(s.rgb/s.w,lo,hi);
        // a little more contrast at small details
        x+=(x-(f+g+j+k)*.25)*.35;x+=(fract(sin(dot(gl_FragCoord.xy+fract(time)*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*.014;
        gl_FragColor=vec4(x,1.);
      }`)
    this.small = new T.WebGLRenderTarget(4, 4, { depthBuffer: false }); this.out = null // "out": null is the screen
    this.f = 0
  }
  part(cut) { this.cut = cut; for (const t of [this.main, this.ray, this.ray2, this.q, this.q2, this.e, this.e2]) { t.scissorTest = cut < 1; t.scissor.set(0, 0, t.width, Math.ceil(t.height * cut)) } } // only this part of the picture is seen, counted from the lower edge
  size(w, h, cut = 1) {
    this.w = w; this.h = h; this.main.setSize(w, h)
    const z = (a, b, k) => { for (const t of [a, b]) t.setSize(Math.max(2, Math.ceil(w / k)), Math.max(2, Math.ceil(h / k))) }
    z(this.ray, this.ray2, 3); z(this.q, this.q2, 4); z(this.e, this.e2, 16)
    this.part(cut)
    this.final.mat.uniforms.px.value.set(1 / w * h / 900, 1 / h * h / 900)
  }
  go(s, target) { this.gl.setRenderTarget(target); this.gl.render(s, quadCam) }
  soften(a, b, k, spread = 1) {
    const m = this.blur.mat.uniforms; m.k.value = k
    m.t.value = a.texture; m.s.value.set(spread / a.width, 0); this.go(this.blur, b)
    m.t.value = b.texture; m.s.value.set(0, spread / a.height); this.go(this.blur, a)
  }
  finish(target = null) {
    const c = this.cam, s = this.shafts.mat.uniforms
    s.uInv.value.multiplyMatrices(c.matrixWorld, c.projectionMatrixInverse); s.uF.value = this.f++ % 8
    // The full-screen camera sits at the origin, so pass the real eye position by hand.
    quadCam.position.copy(c.position); quadCam.updateMatrixWorld()
    this.go(this.shafts, this.ray); this.soften(this.ray, this.ray2, 1)
    this.copy.mat.uniforms.t.value = this.main.texture; this.copy.mat.uniforms.l.value = 2; this.go(this.copy, this.q); this.soften(this.q, this.q2, 0)
    this.copy.mat.uniforms.t.value = this.q.texture; this.copy.mat.uniforms.l.value = 0; this.go(this.copy, this.e); this.soften(this.e, this.e2, 0, 1.2)
    this.go(this.final, target)
  }
}

// Fine drifting matter and water fleas.
export function makeMotes(n = 6500) {
  const g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3])
  let s = 3; const r = () => (s = s * 16807 % 2147483647) / 2147483647
  g.setAttribute('sd', new T.InstancedBufferAttribute(Float32Array.from({ length: n * 4 }, r), 4)); g.instanceCount = n
  const m = new T.Mesh(g, new Paint({
    top: 12, uniforms: U, transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor,
    vertexShader: glsl + `attribute vec4 sd;varying vec2 q;varying vec4 c;
      void main(){
        q=position.xy;
        vec3 box=vec3(5.2,2.3,4.6);
        vec3 p=sd.xyz*box+vec3(.012*uTime,-.0016*uTime*(.3+sd.w),.004*uTime);
        p+=vec3(.05*sin(uTime*.21+sd.y*40.),.03*sin(uTime*.27+sd.x*50.),.05*cos(uTime*.18+sd.z*44.));
        float flea=step(.90,fract(sd.w*37.));
        p.y+=flea*(.018*abs(sin(uTime*2.6+sd.x*90.))+.05*sin(uTime*.4+sd.z*30.));
        p=mod(p,box)+vec3(-2.6,-2.3,-4.7);
        float d=length(p-cameraPosition),near=smoothstep(.20,.42,d);
        float big=pow(fract(sd.w*91.),7.),size=mix(.00034,.0011,big)*(1.+flea*.4),coc=abs(1.-d/1.6)*.0017*min(1.,1.6/d)*d;
        float R=size+coc,k=size*size/(R*R);
        vec3 L=sunAt(p)*(.24+.35*phase(dot(normalize(p-cameraPosition),uSun)))+uSkyCol*down(p.y)*.34;
        c=vec4(L*vec3(1.5,1.25,.8)*mix(1.,.42,smoothstep(.15,.7,big))*exp(-uC*d),1.)*min(1.,pow(k,.8)*.8)*mix(1.,.6,smoothstep(.15,.7,big))*near*smoothstep(0.,-.03,p.y);
        float an=sd.x*50.+uTime*(.1+.3*sd.y),st=mix(1.,.35+.65*sd.z,step(.4,fract(sd.y*53.)));vec2 o=position.xy*vec2(1.,st);o=vec2(o.x*cos(an)-o.y*sin(an),o.x*sin(an)+o.y*cos(an));
        gl_Position=projectionMatrix*(viewMatrix*vec4(p,1.)+vec4(o*R*1.7,0.,0.));
      }`,
    fragmentShader: `varying vec2 q;varying vec4 c;void main(){float r=dot(q,q);float a=exp(-r*3.6)*(1.-smoothstep(.7,1.,r));gl_FragColor=c*a;}`
  }))
  m.frustumCulled = false; m.renderOrder = 20
  return m
}
