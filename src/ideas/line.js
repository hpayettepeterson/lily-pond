import * as T from 'three'
import { U, glsl, Paint } from '../water.js'
import { waveGLSL, ripGLSL, waveHeight } from '../waves.js'
import { BLOOMS } from '../pond.js'
import { mat, instanced, join } from '../mat.js'
import { clamp, mix, ss, ease } from '../actors.js'
import { paintShore } from './shore.js'
import { starField, turn, limb, GAL } from './stars.js'
import { VIEW } from '../world.js'
import { animals, el, clock } from './bar.js'
const { sin, cos, tan, PI, max, min, abs, exp } = Math, atan = (y, x = 1) => Math.atan2(y, x)

// The eye at the water line: the pond below and the shore above in one picture.
const EYE = .075, YAW = -.10, SOFT = .025

const airGLSL = shore => /* glsl */`
uniform sampler2D tShore,tBare;uniform float uAlt,uCover,uFog,uMoon,uMilky,uLod;uniform vec2 uLimb;uniform mat3 uStar;
float day1(){return dot(uSkyCol,vec3(.3,.6,.1))/.87;}
float cloud(vec2 q){return .50*vn(vec3(q,1.))+.26*vn(vec3(q*2.1+3.,4.))+.14*vn(vec3(q*4.3+7.,9.))+.07*vn(vec3(q*8.9+1.,5.))+.04*vn(vec3(q*18.,3.));}
vec3 heaven(vec3 d,float fine){
  float e=max(d.y,.0),B=day1(),hi=smoothstep(-.06,.42,uAlt),low=smoothstep(.34,.03,uAlt)*smoothstep(-.24,-.04,uAlt),mu=dot(d,uSunAir);
  vec2 sh=normalize(uSunAir.xz+1e-4),dh=normalize(d.xz+1e-4);float side=pow(.5+.5*dot(sh,dh),2.);
  vec3 zen=mix(vec3(.060,.120,.300),vec3(.085,.235,.640),hi),hor=mix(vec3(.62,.50,.46),vec3(.62,.78,.92),smoothstep(.0,.34,uAlt));
  vec3 c=mix(hor,zen,1.-exp(-e*mix(2.6,3.0,hi)));
  c=mix(c,mix(vec3(.075,.120,.185),vec3(.014,.032,.080),1.-exp(-e*3.4)),uNight);
  c+=low*(vec3(1.25,.50,.14)*exp(-e*5.5)*(.12+1.05*side)+vec3(.40,.14,.16)*exp(-e*2.2)*.35);
  c*=B*1.55;
  float n=uNight;vec3 S=uSunCol;
  c+=S*mix(.10*pow(max(mu,0.),6.)+.32*pow(max(mu,0.),48.)+1.2*pow(max(mu,0.),700.),.030*pow(max(mu,0.),8.)+.07*pow(max(mu,0.),90.)+.30*pow(max(mu,0.),1400.),n)*(1.-.8*uFog);
  float r=acos(clamp(mu,-1.,1.));
  if(n<.5)c+=S*22.*smoothstep(.0068,.0050,r)*(1.-uFog);
  // clouds
  vec2 q=d.xz/(e+.10)*vec2(.62,.62)-uDrift*.006;float a=cloud(q),b=cloud(q+sh*.16);
  float lim=mix(.72,.40,uCover),dens=smoothstep(lim,lim+.15,a)*smoothstep(.0,.05,e)*smoothstep(.08,.22,uCover),lit=clamp(.62+(a-b)*4.2,0.,1.4);
  vec3 white=S*.34*lit+uSkyCol*(.85+.45*lit),grey=uSkyCol*(.78+.30*smoothstep(.35,.62,a));
  white+=low*vec3(.9,.36,.16)*side*lit*B;
  float dim=mix(1.,.44,uNight);vec3 cl=mix(white,grey,smoothstep(.70,1.,uCover))*dim;
  c=mix(c,cl,dens*mix(.92,1.,uCover)*(1.-.35*smoothstep(.35,.0,e)*(1.-uCover)));
  c=mix(c,uSkyCol*dim*(1.02+.22*(a-.5))*mix(1.,1.12,smoothstep(.3,.0,e)),smoothstep(.80,.98,uCover));
  // moon and Milky Way
  if(n>.05&&uCover<.93){float open=(1.-dens*.95)*n;
    if(uMilky>.01){vec3 g=d*uStar;float b=asin(clamp(dot(g,vec3(-0.86767,-0.19807,0.45598)),-1.,1.)),ce=.5+.5*dot(g,vec3(-0.05488,-0.87344,-0.48383)),k=.34*vn(g*11.)+.26*vn(g*24.+3.)+.20*vn(g*52.+5.)+.20*vn(g*118.),w=mix(.12,.19,ce);
      float m=exp(-b*b/(w*w))*(.25+1.0*ce*ce)*(.38+1.1*k*k),rift=smoothstep(.070,.0,abs(b+.012+.13*(vn(g*6.+2.)-.5)+.07*(vn(g*17.)-.5)))*smoothstep(.30,.62,.5*vn(g*8.+9.)+.5*k)*smoothstep(.25,.7,ce);
      c+=fine*uMilky*open*mix(vec3(.017,.019,.024),vec3(.024,.022,.021),ce*ce)*m*(1.-.70*rift)*smoothstep(.0,.30,e);}
    vec3 X=normalize(cross(uSunAir,vec3(0.,1.,0.))),Y=cross(X,uSunAir);vec2 m=vec2(dot(d,X),dot(d,Y))/.0076,q2=vec2(dot(m,uLimb),dot(m,vec2(-uLimb.y,uLimb.x)));float rr=length(m);
    if(mu>0.&&rr<1.3){float z=sqrt(max(0.,1.-rr*rr)),ph=acos(clamp(2.*uMoon-1.,-1.,1.)),l=smoothstep(-.05,.12,q2.x*sin(ph)+z*cos(ph));c+=smoothstep(1.02,.95,rr)*vec3(1.,.97,.88)*(l*.97+.0016*(1.-uMoon)*(1.-uMoon))*(.75+.35*vn(vec3(m*3.,2.)))*open*1.5;}}
  return mix(c,uSkyCol*1.18,uFog*.94);
}
vec3 view(vec3 d,float fine,float blur){
  vec3 c=heaven(d,fine);float e=asin(clamp(d.y,-1.,1.)),az=atan(d.x,-d.z);
  vec2 uv=vec2(az/2.0944+.185,${shore.line.toFixed(5)}+(e-.0004)/.250);
  float up=uv.y-${shore.line.toFixed(5)};uv.y=clamp(uv.y,${(shore.line + .010).toFixed(5)},.985);
  float lod=max(0.,uLod+blur);vec4 s=textureLod(tShore,uv,lod),bare=textureLod(tBare,uv,lod);vec2 nq=uv*vec2(38.,5.);float n3=textureLod(tNoise,nq,blur).r,n4=textureLod(tNoise,nq*5.,blur).g,tone=s.b;
  float lv=smoothstep(.27,.97,uLeaves);if(lv<.02)s=bare;else if(lv<.985)s=mix(s,bare,smoothstep(.52,.80,s.g)*smoothstep(lv-.10,lv+.10,n3*.55+s.b*.45+.02));
  if(up<.90&&s.a>.003){
    float k=s.g,l=s.r*2.05*mix(.60,1.,smoothstep(.0,.26,up)),leafy=smoothstep(.48,.70,k),bark=smoothstep(.15,.40,bare.g)*(1.-leafy),rock=step(s.b,.07)*(1.-leafy)*(1.-bark);
    float al=s.a;
    vec3 leaf=uTree*mix(vec3(1.20,.80,.66),vec3(1.02,1.12,.92),s.b)*1.55;
    // autumn: birch yellow, sugar maple orange, red maple red, and some trees that are still green
    vec3 fall=tone<.34?vec3(.50,.31,.030):tone<.60?vec3(.47,.170,.022):tone<.86?vec3(.32,.055,.018):vec3(.17,.145,.030);leaf=mix(leaf,fall*mix(.6,1.,lv)*1.25,smoothstep(1.25,1.85,uTree.r/max(uTree.g,.001)));
    vec3 C=mix(vec3(.036,.053,.021)*mix(.75,1.25,s.b),vec3(.13,.115,.095),bark);C=mix(C,leaf,leafy);C=mix(C,vec3(.15,.145,.13),rock);C*=mix(.45,1.,smoothstep(.0,.016,up)); // wet and dark at the water
    vec2 sh=normalize(uSunAir.xz+1e-4),dh=normalize(d.xz);float front=smoothstep(.55,-.75,dot(sh,dh));
    vec3 E=uSunCol*(.13+.80*front)*smoothstep(-.02,.35,uAlt+.35*uNight)+uSkyCol*(.62+.25*l);
    float white=uSnow>.05?smoothstep(.55,1.05,l*(.66+.62*n4))*smoothstep(.0,.35,uSnow)*(1.-leafy)*mix(.62,.22,bark)*(1.-.8*rock)*smoothstep(.004,.03,up):0.;
    C=mix(C*l,vec3(.78,.82,.88)*.8,white)*E;
    // the far shore is a little pale, and it vanishes in fog
    C=mix(C,uSkyCol*vec3(.92,1.,1.06)*.8,.055+.10*uCover*.5);float f=1.-uFog*.90*smoothstep(-.02,.10,.12-e*.2);
    c=mix(c,C,(up<.012?1.:al)*f);
  }
  return c;
}`

function flower() { // fragrant water lily: four green sepals, four rings of white petals and a yellow centre
  const list = [], ring = (n, el, L, W, id, off, y = .003, cup = .55) => { for (let k = 0; k < n; k++) {
    const a = (k + off) / n * 2 * PI, pos = [], uv = [], idx = [], m = 7; for (let j = 0; j <= m; j++) { const t = j / m, w = W * sin(PI * min(1, .10 + t * .90) ** .85) ** .75, e = el + cup * t * t, x = .004 + cos(el + cup * t * .5) * L * t, h = y + sin(el + cup * t * .45) * L * t; for (const s of [-1, 0, 1]) { const lift = .30 * w * s * s; pos.push(cos(a) * (x - lift * sin(e)) - sin(a) * w * s, h + lift * cos(e), sin(a) * (x - lift * sin(e)) + cos(a) * w * s); uv.push(id, t) } if (j < m) for (let q = 0; q < 2; q++) { const b = j * 3 + q; idx.push(b, b + 1, b + 3, b + 1, b + 4, b + 3) } }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); list.push(g) } }
  ring(4, .06, .060, .0125, 4, .2, .001, .25); ring(8, .20, .062, .0115, 0, 0); ring(8, .48, .058, .0110, 1, .5); ring(7, .78, .051, .0100, 2, .2); ring(6, 1.05, .043, .0085, 3, .1); ring(16, .85, .022, .0016, 5, 0, .006, .3); ring(12, 1.15, .024, .0014, 5, .4, .006, .2)
  return join(list)
}

// Bald eagle from far away: broad flat wings with open tips, white head and tail. "aW": 0 at the body, 1 at the wing tip.
function eagle() {
  const P = [], C = [], K = [], tri = (a, b, c, col, w = [0, 0, 0]) => { [a, b, c].forEach((v, i) => { P.push(...v); C.push(...col); K.push(w[i]) }) }, dark = [.030, .020, .012], white = [.75, .74, .70], bill = [.55, .36, .05]
  for (const s of [-1, 1]) { const w = [[.20, .04, .10], [.22, .02, .42], [.13, 0, .86], [-.10, 0, .84], [-.24, .02, .42], [-.22, .04, .10]].map(([x, y, z]) => [x, y, z * s]), k = [.1, .45, .9, .9, .45, .1]
    tri(w[0], w[1], w[5], dark, [k[0], k[1], k[5]]); tri(w[1], w[4], w[5], dark, [k[1], k[4], k[5]]); tri(w[1], w[2], w[4], dark, [k[1], k[2], k[4]]); tri(w[2], w[3], w[4], dark, [k[2], k[3], k[4]])
    for (let i = 0; i < 5; i++) { const x = .11 - i * .048; tri([x + .022, 0, .85 * s], [x - .026, 0, .85 * s], [x - .012 - .018 * i, .03, (1.10 - .035 * abs(i - 1)) * s], dark, [.9, .9, 1.15]) } }
  const ring = [[.46, .012, .5], [.40, .040, .5], [.30, .062, .5], [.10, .085, 0], [-.15, .075, 0], [-.32, .035, 0]], n = 7, at = ([x, R], j) => [x, .01 + R * cos(j / n * 2 * PI), R * .95 * sin(j / n * 2 * PI)]
  for (let i = 0; i < 5; i++) for (let j = 0; j < n; j++) { const c = i === 0 ? bill : i < 2 ? white : dark; tri(at(ring[i], j), at(ring[i + 1], j), at(ring[i], j + 1), c); tri(at(ring[i + 1], j), at(ring[i + 1], j + 1), at(ring[i], j + 1), c) }
  tri([-.26, .02, .05], [-.26, .02, -.05], [-.56, .01, .15], white); tri([-.26, .02, -.05], [-.56, .01, -.15], [-.56, .01, .15], white)
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.setAttribute('aW', new T.Float32BufferAttribute(K, 1)); g.computeVertexNormals()
  const m = new T.Mesh(g, new Paint({ side: T.DoubleSide, uniforms: { ...U, uBeat: { value: 0 } }, vertexShader: 'attribute vec3 color;attribute float aW;uniform float uBeat;varying vec3 vC,vN,vW;void main(){vec3 p=position;float s=sign(p.z);p.y+=uBeat*aW*aW*.62;p.z-=s*abs(uBeat)*aW*aW*.18;vC=color;vN=mat3(modelMatrix)*normalize(normal+vec3(0.,0.,-s*uBeat*aW*.8));vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: glsl + 'varying vec3 vC,vN,vW;void main(){vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec3 E=uSkyCol*(.75+.75*N.y)+uSunCol*.8*max(dot(N,uSunAir),0.);vec3 c=mix(vC*E,uSkyCol*vec3(.92,1.,1.06)*.8,.10);gl_FragColor=vec4(c,1.);}' })); m.frustumCulled = false; return m
}

export function line({ scene, cam, gl, post, life, world, change, canvas }) {
  life.W.close = true // the eye is close to the surface: in cold water some fish must pass near it
  U.uPadLight.value = .45; world.low = [.25, VIEW + .36] // in a chosen season the moon stands low over the trees
  const W = life.W, s = paintShore(), A = { tShore: { value: s.full }, tBare: { value: s.bare }, uStar: { value: new T.Matrix3() }, uMilky: { value: 0 }, uLod: { value: 1.6 }, uAlt: { value: .5 }, uCover: { value: 0 }, uFog: { value: 0 }, uMoon: { value: .9 }, uLimb: { value: new T.Vector2(1, 0) }, uSlab: { value: new T.Vector2() } }
  const air = new T.PerspectiveCamera(70, 1, .05, 400), mir = new T.PerspectiveCamera(), M = new T.Matrix4(); air.layers.set(3); air.layers.enable(4); mir.layers.set(3)
  const rt = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: 4, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, magFilter: T.LinearFilter }), mr = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: 2 })
  // A film makes quick water a little soft. So the water of the last picture stays for a moment ("last"), and only the water: "uKeep" is its part in the new picture.
  const last = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, depthBuffer: false, minFilter: T.NearestFilter, magFilter: T.NearestFilter }), soft = { tLast: { value: last.texture }, uKeep: { value: 0 }, uSize: { value: new T.Vector2(4, 4) } }; let was = -1
  const snowTop = 'uniform vec2 uSlab;float snowTop(vec2 p){float w=p.y+.7*sin(p.x*.41),a=.5+.24*sin(w*1.05+p.x*.33)+.14*sin(p.x*1.27-w*.62+2.1)+.09*sin(p.x*2.9+w*1.7+.6)+.035*sin(p.x*6.3-w*4.1);return uSlab.y*(.62+.72*a);}' // drifts: the same height for the cut and for the surface behind it
  const vert = 'varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}', uni = { ...U, ...A }

  const dome = new T.Mesh(new T.BoxGeometry(300, 300, 300), new Paint({ uniforms: uni, side: T.BackSide, depthWrite: false, vertexShader: vert, fragmentShader: glsl + airGLSL(s) + 'varying vec3 vW;void main(){gl_FragColor=vec4(view(normalize(vW-cameraPosition),1.,0.),1.);}' })); dome.renderOrder = -10
  const SH = `vec2(atan(d.x,-d.z)/2.0944+.185,${s.line.toFixed(5)}+(asin(d.y)-.0004)/.250)`
  const stars = new T.Points(starField(), new Paint({ uniforms: { ...uni, uPx: { value: 1 }, uShow: { value: 0 } }, transparent: true, depthWrite: false, blending: T.AdditiveBlending,
    vertexShader: glsl + 'uniform sampler2D tShore,tBare;uniform mat3 uStar;uniform float uPx,uShow,uCover;attribute vec3 st;varying vec4 vC;varying float vS;void main(){vec3 d=uStar*position;float e=d.y;vec2 uv=' + SH + ';float tree=uv.y<.98?(uLeaves>.5?textureLod(tShore,uv,1.).a:textureLod(tBare,uv,1.).a):0.,air=exp(-.16/max(e+.02,.02)),tw=1.+.35*smoothstep(.35,.05,e)*sin(uTime*(5.+4.*st.z)+st.z*60.);float b=pow(2.512,1.9-st.x)*air*tw*uShow*(1.-tree)*smoothstep(.0,.03,e);vC=vec4(st.y>.5?vec3(1.,.80,.60):st.y<-.5?vec3(.78,.88,1.):vec3(1.,.97,.93),b);vS=uPx*(1.9+2.1*smoothstep(3.4,-1.,st.x));gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+d*140.,1.);gl_PointSize=vS;if(b<.006||e<0.)gl_Position=vec4(2.,2.,2.,1.);}',
    fragmentShader: 'varying vec4 vC;varying float vS;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vC.rgb*vC.a*exp(-r*r*3.2)*smoothstep(1.,.7,r),1.);}' })); stars.renderOrder = -9

  // The water from above: rings of small squares, finer near the eye.
  const g = new T.BufferGeometry(), P = [], I = [], NR = 170, NA = 150; for (let i = 0; i <= NR; i++) { const r = .25 * 560 ** (i / NR); for (let j = 0; j <= NA; j++) { const a = (j / NA - .5) * 2.7; P.push(sin(a) * r, 0, -cos(a) * r); if (i < NR && j < NA) { const k = i * (NA + 1) + j; I.push(k, k + 1, k + NA + 1, k + 1, k + NA + 2, k + NA + 1) } } } g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I)
  const top = new T.Mesh(g, new Paint({ uniforms: { ...uni, ...soft, tMir: { value: mr.texture }, uMirM: { value: M }, uRip: U.uRip }, side: T.DoubleSide,
    vertexShader: glsl + waveGLSL + snowTop + 'varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;float d=length(vW.xz);if(uIce<.5){float l;vW.y+=waves(vW.xz,vW.xz*.038,vec2(-vW.z,vW.x)*.018,l).x*smoothstep(26.,6.,d);}else vW.y+=snowTop(vW.xz);gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}',
    fragmentShader: glsl + waveGLSL + ripGLSL + snowTop + airGLSL(s) + `
      varying vec3 vW;uniform sampler2D tMir;uniform mat4 uMirM;uniform vec4 uRip[8];uniform float uGlass,uKeep;uniform sampler2D tLast;uniform vec2 uSize;
      vec2 rings(vec2 q,float t){vec2 s=vec2(0.);for(int i=0;i<4;i++){float f=float(i),cs=.15+.05*f;vec2 g=q/cs+f*7.3,id=floor(g);float h=hash(id+f*31.),tt=t*(1.05+.3*h)+h*9.,n=floor(tt),a=fract(tt);float on=step(hash(id*1.7+n*3.1+f),.12+uRain*.85);vec2 c=vec2(hash(id+n*1.3+f),hash(id+n*2.7+f+5.))*.5+.25,o=(fract(g)-c)*cs;float r=length(o),R=a*cs*.55,b=exp(-pow((r-R)/(.007+.010*a),2.));s+=o/max(r,1e-3)*b*sin((r-R)*300.)*on*(1.-a);}return s;}
      void main(){
        vec3 ray=vW-cameraPosition;float d=length(ray);ray/=d;vec2 q=vW.xz;
        if(uIce>.5){ // ice with snow blown over it
          float sn=max(smoothstep(.25,.75,snowAt(q)*1.15),smoothstep(.35,.65,uSnow)),n=fbm(vec3(q*3.1,1.)),e=.03+.01*d;float hx=texture2D(tNoise,(q+vec2(e,0.))*.33).g-texture2D(tNoise,(q-vec2(e,0.))*.33).g,hz=texture2D(tNoise,(q+vec2(0.,e))*.33).g-texture2D(tNoise,(q-vec2(0.,e))*.33).g;
          float e2=.06+.02*d;vec2 dr=vec2(snowTop(q+vec2(e2,0.))-snowTop(q-vec2(e2,0.)),snowTop(q+vec2(0.,e2))-snowTop(q-vec2(0.,e2)))/(2.*e2);vec3 N=normalize(vec3(-hx*1.5-dr.x*2.2,1.,-hz*1.5-dr.y*2.2)),L=uSunCol*max(dot(N,uSunAir),0.)*.72+uSkyCol*vec3(.90,.95,1.04)*(.90+.55*N.x);
          vec3 snow=vec3(.86,.89,.93)*L*(.94+.12*n),R=reflect(ray,vec3(0.,1.,0.));R.y=abs(R.y)+.012;float F=.03+.97*pow(1.-max(-ray.y,.02),5.);
          vec3 ice=mix(vec3(.10,.115,.105)*L*(.7+.6*n),view(R,0.,1.5),F*.72);float ck=abs(texture2D(tNoise,q*.12).b-.5);ice+=L*.16*smoothstep(.006,.0,ck);
          vec4 pr=uMirM*vec4(vW,1.);vec4 m=texture2D(tMir,pr.xy/pr.w*.5+.5);ice=mix(ice,m.rgb,m.a*F*.7);
          vec3 c=mix(ice,snow,sn)*mix(1.,.42,smoothstep(35.,125.,d));gl_FragColor=vec4(mix(c,uSkyCol*1.18,(1.-exp(-d*.035))*uFog),1.);return;}
        float lost;vec3 w=waves(q,dFdx(q),dFdy(q),lost);vec2 sl=w.yz,b=along(q);float fine=exp(-d*.40);
        sl+=fine*.05*(texture2D(tNoise,q*2.3+vec2(uTime*.05,uTime*.031)).rg-.5+texture2D(tNoise,q*4.4-vec2(uTime*.06,-uTime*.043)).ba-.5);
        // Gusts darken the water in patches. With a wind from the land, the water near the shore stays smoother than the open pond.
        float lee=mix(uSea.w,1.,smoothstep(5.,60.,d)),cat=gust(b)*lee,rs=uSea.y*cat;if(d<16.)sl+=back(ripple(b))*rs*(.75+3.*max(0.,dot(sl,uDir)))*exp(-d*.12);
        sl+=(.02+.45*rs)*(texture2D(tNoise,q*vec2(.55,.9)+uTime*.07).rg-.5)*smoothstep(1.,5.,d);
        if(uRain>.01&&d<7.)sl+=rings(q,uTime)*.42*exp(-d*.25);
        for(int i=0;i<8;i++){float age=uTime-uRip[i].z;if(age<0.||age>7.)continue;vec2 o=q-uRip[i].xy;float r=length(o),front=age*.34,b=exp(-pow((r-front)/(.05+.05*age),2.));sl+=o/max(r,.01)*b*sin((r-front)*52.)*uRip[i].w*.24*exp(-age*.6)/(1.+r*1.5);}
        float far=smoothstep(2.,16.,d),f=mix(1.,.10,smoothstep(1.5,18.,d))*(1.-.92*smoothstep(12.,40.,d));sl*=f;
        // Waves too small to see from here: they make the reflection wide and dark.
        float sg=(.030+.03*uRain)*far+sqrt((uSea.x*uSea.x*(1.-f*f)+lost*f*f)*lee*lee+rs*rs*mix(.05,1.,smoothstep(.6,5.,d)));
        vec3 N=normalize(vec3(-sl.x,1.,-sl.y));float ci=max(dot(-ray,N),.012),rough=max(0.,sg-.05),F=.02+.98*pow(1.-min(1.,ci+rough*.62),5.);F*=mix(1.,.88,smoothstep(3.,40.,d));
        vec3 R=reflect(ray,N);float wide=fwidth(R.y);R.y=abs(R.y)+.0025;R=normalize(R);
        float bl=max(.7+1.6*far,min(6.,.5*log2(1.+pow(wide/max(fwidth(ray.y),1e-5),2.))));sg=sqrt(sg*sg+.10*wide*wide); // steep water shows much of the shore in one point of the picture: there the reflection is softer
        vec3 re=view(R,0.,bl);if(sg>.012){vec3 a=view(normalize(vec3(R.x,R.y+sg*.8,R.z)),0.,bl),b=view(normalize(vec3(R.x,R.y+sg*2.1,R.z)),0.,bl+.5);float k=smoothstep(.03,.16,sg);re=mix(re,re*mix(.40,.20,k)+a*mix(.36,.42,k)+b*mix(.24,.38,k),smoothstep(.012,.05,sg));}
        vec4 pr=uMirM*vec4(vW.x+sl.x*.30,vW.y*0.,vW.z+sl.y*.30,1.);vec2 mu=pr.xy/pr.w*.5+.5;vec4 m=vec4(0.);for(int i=-1;i<=1;i++)m+=texture2D(tMir,clamp(mu+vec2(0.,float(i)*.0022),.002,.998))/3.;re=mix(re,m.rgb,clamp(m.a,0.,1.)*mix(1.,.25,smoothstep(.05,.16,max(sg,uSea.y*.9))));
        {vec3 H=normalize(uSunAir-ray);vec2 hs=H.xz/max(H.y,.08);float s2=.0010+.45*sg*sg,g2=dot(hs+sl*.8,hs+sl*.8),D=exp(-g2/(2.*s2))/(6.283*s2),sp=textureLod(tNoise,q*vec2(1.9,1.1)/(1.+d*.05)+uTime*vec2(.11,.07),0.).r*textureLod(tNoise,q.yx*vec2(1.3,2.3)/(1.+d*.05)-uTime*vec2(.09,.05),0.).g;
          sp=mix(smoothstep(.22,.42,sp)*2.4,1.,smoothstep(8.,40.,d));re+=uSunCol*min(D*.010,3.)*sp*smoothstep(.0,.05,uSunAir.y);}
        vec3 T=refract(ray,N,.75),body=(uSkyCol*1.5+uSunCol*.62*max(uSunAir.y,0.))*vec3(.026,.0155,.0055)*(1.+.8*max(dot(T,-uSun),0.));
        vec3 c=mix(body,re,F);
        float hz=1.-exp(-d*.030);c=mix(c,uSkyCol*1.18,hz*uFog*.96);
        if(-dot(vW.xz-cameraPosition.xz,normalize(vec2(viewMatrix[0][2],viewMatrix[2][2])))<uGlass)discard; // this water is on the near side of the glass
        gl_FragColor=vec4(uKeep>0.?mix(c,texture2D(tLast,gl_FragCoord.xy/uSize).rgb,uKeep):c,1.);
      }` }))
  for (const m of [dome, top, stars]) { m.frustumCulled = false; m.layers.set(4); scene.add(m) }

  // What reaches into the air: the trunk, the leaves on the water, the flowers and the animals.
  const pond = scene.children.find(o => o.isGroup && o.children.length === 8), [, , wood, , lilies, , , afloat] = pond.children, show = o => o.traverse(m => { if (m.isMesh) m.layers.enable(3) })
  show(wood); lilies.children.slice(0, 2).forEach(show); show(afloat); for (const k of ['loon', 'turtle', 'frog', 'beaver']) if (W[k].group) show(W[k].group)
  const fl = instanced(flower(), mat({ vd: waveGLSL + 'uniform float uBloom;', v: 'vec3 o=M[3].xyz;float gs=smoothstep(0.,.16,uPads*1.16-.93);vec3 l=P-o;float bl=uv.x>3.5&&uv.x<4.5?1.:uBloom;l.xz*=mix(.30,1.,bl);l.y*=mix(1.35,1.,bl);N=normalize(mix(vec3(N.x,.3,N.z),N,bl));P=o+l*gs;P.y+=wave(o.xz).x+.003;if(gs<.02)P=vec3(0.,60.,0.);vX.xy=uv;', f: `
    float t=vX.y,k=vX.x;if(k<3.5){alb=mix(vec3(.60,.61,.52),vec3(.74,.74,.73),smoothstep(.0,.5,t));alb=mix(alb,vec3(.74,.60,.62),.18*smoothstep(1.5,.0,k)*smoothstep(.4,1.,t));tr=vec3(.46,.47,.42);gl=.12;ao=mix(.55,1.,t)*mix(1.,.86,k/4.);}
    else if(k<4.5){alb=mix(vec3(.10,.14,.04),vec3(.15,.09,.045),t);gl=.3;}else{alb=mix(vec3(.62,.34,.03),vec3(.80,.52,.05),t);tr=alb*.4;gl=.1;ao=.9;}` }), BLOOMS.map((p, i) => ({ p: [p.x, 0, p.z], r: [0, p.yaw, 0], s: p.R * (1.02 + .1 * (i % 3)) })), [3]); scene.add(fl)

  const quad = new T.Scene(), qc = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), Q = { ...uni, tA: { value: rt.texture }, uRes: { value: new T.Vector2() }, uTan: { value: .7 }, uPD: { value: .6 }, uRot: { value: new T.Matrix3() }, uE: { value: new T.Vector3() }, uFw: { value: new T.Vector3(0, 0, -1) }, uExp: { value: 1 }, uDa: { value: 0 }, uGrain: { value: 1 }, uFall: { value: new T.Vector2() } }
  const tri = new T.BufferGeometry(); tri.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3))
  const over = new T.Mesh(tri, new T.ShaderMaterial({ uniforms: Q, depthTest: false, depthWrite: false, transparent: true, vertexShader: 'varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: glsl + waveGLSL + snowTop + `
      varying vec2 u;uniform float uDa,uGrain;uniform sampler2D tA;uniform vec2 uRes,uFall;uniform float uTan,uPD,uExp;uniform mat3 uRot;uniform vec3 uE,uFw;
      vec3 curve(vec3 x){x*=.72;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
      vec3 grade(vec3 c){c*=uExp;vec2 v=(u-.5)*vec2(1.,.82);c*=1.-.62*dot(v,v)*1.1;c=curve(c);c=mix(c,c*c*(3.-2.*c),.42);return pow(c,vec3(1./2.2));}
      vec3 at(vec2 p,float soft){return textureLod(tA,p,soft).rgb+max(textureLod(tA,p,5.).rgb-1.4,0.)*.10+max(textureLod(tA,p,7.).rgb-1.2,0.)*.08;}
      void main(){
        vec3 d=uRot*vec3((u*2.-1.)*vec2(uRes.x/uRes.y,1.)*uTan,-1.),P=uE+d*(uPD/max(dot(d,uFw),.05));
        float px=uPD*2.*uTan/uRes.y*1.2,x=dot(P.xz,vec2(-uFw.z,uFw.x)),h=P.y;vec3 c;float a=1.;
        if(uIce<.5){
          // the water climbs a little on the glass, and its edge bends the light
          h-=wave(P.xz).x+.0011*sin(x*31.+uTime*.7)*sin(x*13.-uTime*.43);
          if(h<-.0075){if(uDa<.01)discard;gl_FragColor=vec4(0.,0.,0.,uDa);return;}
          float f=.0062,b=1.-smoothstep(0.,f,h);vec2 q=u;q.y+=b*b*.055;q.x+=.010*b*sin(x*60.+uTime*.8);
          c=at(q,log2(1.+14.*b));c*=mix(1.,.40,b*smoothstep(-.001,.0012,h))*mix(1.,.72,smoothstep(.0022,.0,abs(h-.0060)));
          vec3 rim=at(vec2(u.x,min(.98,u.y+.20)),2.)*1.05;c=mix(c,rim,smoothstep(.0014+px,.0002,abs(h+.0006))*.85);
          c=grade(c);a=h>0.?1.:smoothstep(-.0070,-.0004,h)*mix(.30,1.,smoothstep(-.0016,.0,h));
        }else{
          // a cut through snow and ice: snow, then white ice with fine bubbles, then clear dark ice with threads of bubbles
          float sn=snowTop(P.xz),I=uSlab.x+.006*sin(x*5.+1.)+.004*sin(x*17.),n=fbm(vec3(x*3.2,h*9.,1.)),g=fbm(vec3(x*160.,h*160.,4.));vec3 L=uSkyCol*1.0+uSunCol*.26*max(uSunAir.y,0.);
          float edge=smoothstep(-px*.8,px*.8,h-sn);if(edge>=1.){c=at(u,0.);a=1.;}
          else if(h>0.){c=L*mix(vec3(.50,.58,.70),vec3(.80,.84,.90),smoothstep(0.,sn,h))*(.88+.24*g);}
          else if(h>-I){float t=-h/I,mk=smoothstep(.40,.14,t+.22*(n-.5));vec3 clear=mix(vec3(.150,.190,.180),vec3(.046,.064,.054),smoothstep(.1,1.,t))*(.72+.56*n);
            vec2 q=vec2(x/.030,h/.050);float col=floor(q.x),ch=hash(vec2(col,1.7)),cx=(ch-.5)*.6;q.y+=ch*13.;float row=floor(q.y),rh=hash(vec2(col,row)),len=.05+.22*pow(hash(vec2(row,col+5.)),2.);vec2 o=vec2(fract(q.x)-.5-cx+.05*sin(h*60.+ch*20.),fract(q.y)-.5);
            float thread=step(.80,ch)*step(rh,.62)*smoothstep(.085,.02,abs(o.x))*smoothstep(len,len*.6,abs(o.y));
            vec2 f=vec2(x,h)/.013,fi=floor(f);float fine=step(.86,hash(fi))*smoothstep(.24,.10,length(fract(f)-.5-.5*(vec2(hash(fi+3.),hash(fi+7.))-.5)));
            c=L*mix(clear,vec3(.56,.62,.66)*(.80+.40*g),mk*.80);c+=L*(.16*thread*(1.-mk)+.10*fine*mix(.25,1.,mk));
            float cc=floor(x/.46),kh=hash(vec2(cc,9.)),kx=(cc+.2+.6*kh)*.46+(kh-.5)*.9*h+.012*vn(vec3(h*30.,cc,2.));c+=L*.13*step(.45,kh)*smoothstep(.0045,.0,abs(x-kx))*smoothstep(1.,.55,t)*vn(vec3(h*70.,cc,6.));c*=mix(1.,.60,smoothstep(.90,1.,t));}
          else{if(uDa<.01)discard;gl_FragColor=vec4(0.,0.,0.,uDa);return;}
          if(edge>0.&&edge<1.)c=mix(c,at(u,0.),edge);
          c=grade(c);a=smoothstep(-I-px,-I+px,h);
        }
        if(h>0.){ // rain and snow in the air
          vec2 q=u*uRes/uRes.y;float r=0.;
          if(uFall.x>.02)for(int i=0;i<3;i++){float f=float(i),z=26.+17.*f;vec2 g=vec2(q.x+q.y*.24*uWind*uDir.x,q.y+uTime*(1.9-.35*f))*vec2(z*2.4,z*.16);g.y+=hash(vec2(floor(g.x),f))*17.;vec2 id=floor(g);vec2 o=fract(g)-.5;r+=step(hash(id+f*9.),uFall.x*.42)*smoothstep(.09,.0,abs(o.x+.2*(hash(id+4.)-.5)))*smoothstep(.5,.1,abs(o.y))*(.26-.06*f);}
          c=mix(c,vec3(.80,.84,.86)*clamp(uExp*uSkyCol*.8,.12,1.),min(r,.5)*.55);
          float s1=0.;if(uFall.y>.02)for(int i=0;i<5;i++){float f=float(i),z=7.+6.*f;vec2 g=vec2(q.x+.06*sin(uTime*.6+f*2.+q.y*3.)-uDrift.x*.12,q.y+uTime*(.34-.045*f))*z+f*5.;vec2 id=floor(g),o=fract(g)-.5-.55*(vec2(hash(id+2.),hash(id+6.))-.5);float R=(.07+.05*hash(id))*(1.+.4*f*.25);s1+=step(hash(id+f*7.),uFall.y*.62)*smoothstep(R,R*.35,length(o));}
          c=mix(c,vec3(clamp(dot(uSkyCol,vec3(.3,.6,.1))*uExp*1.10,0.,.93))*vec3(.985,.99,1.),min(s1,1.)*.80);
        }
        c+=(fract(sin(dot(gl_FragCoord.xy+fract(uTime)*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*.014*uGrain;
        float da=uDa,A=1.-(1.-a)*(1.-da);gl_FragColor=vec4(c*a/max(A,1e-3),A);
      }` })); over.frustumCulled = false; quad.add(over)

  // A bald eagle circles over the far trees, now and then.
  const ea = eagle(), E = { t: 0, on: 0, wait: 25, b: 0 }; ea.layers.set(3); ea.visible = false; scene.add(ea)
  const copy = new T.Scene(); { const m = new T.Mesh(tri, new Paint({ uniforms: { t: { value: rt.texture } }, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'varying vec2 u;uniform sampler2D t;void main(){gl_FragColor=vec4(textureLod(t,u,0.).rgb,1.);}' })); m.frustumCulled = false; copy.add(m) }
  const v2 = new T.Vector2(); let pd = .6, B0 = .5
  const can = () => W.here.eagle && W.dark < .6 && world.w.fog < .5 && world.w.rain < .5, P0 = ea.position, fly = (s = Math.random() < .5 ? -1 : 1) => { if (can() && !E.on) { E.on = 1; E.t = 16; E.s = s } }
  return {
    cut: { low: .64, mirror: [.28, .58], high: .38 }, targets: [rt, mr], start: {}, barAt: 'bottom', // only these parts of the pictures are seen
    // How much of the lower picture is seen now? The highest wave on the glass decides that.
    low() {
      if (U.uIce.value > .5) return .64; const y = pd * tan(cam.fov * PI / 360), a = cam.rotation.y; let h = 0
      for (let i = -8; i <= 8; i++) { const s = i / 8 * y * cam.aspect; h = max(h, waveHeight(cam.position.x - sin(a) * pd + cos(a) * s, cam.position.z - cos(a) * pd - sin(a) * s)) }
      return Math.ceil(50 * (.625 + .5 * h / y)) / 50
    },
    A, stars, fly, bright: () => (world.alt ?? 1) > -.05 ? Q.uExp.value * B0 : 0,
    ui(box) { box.append(...clock(world, change), ...animals(life, n => { if (n === 'Beaver') W.beaver.call(world.env.iced ? 'cross' : ['surface', 'slap', 'carry'][E.b++ % 3]); else if (n !== 'Eagle') life.call(n); else fly() }, n => n !== 'Eagle' || can())) },
    // The eagle turns in wide circles and drifts over the far shore; mostly it glides, sometimes it beats its wings a few times.
    step(dt) {
      W.eagle.want = false; E.t += dt; if (!E.on) { if ((E.wait -= dt) < 0 && can()) { E.on = 1; E.t = 0; E.s = Math.random() < .5 ? -1 : 1 } ea.visible = false; return }
      const x = E.s * (-88 + 2.05 * E.t), a = E.s * E.t * .46, r = 21, y = 14.5 + 2.6 * sin(E.t * .06) + 1.1 * sin(E.t * .21); if (E.t > 88) { E.on = 0; E.wait = 90 + 200 * Math.random(); return }
      P0.set(x + r * cos(a), y, -54 + r * .8 * sin(a)); const yaw = atan(cos(a) * E.s * .8, -sin(a) * E.s) * -1; ea.rotation.set(-.40 * E.s, yaw, 0, 'YXZ'); ea.visible = true
      const k = E.t % 11, f = ss(k, 0, .4) * (1 - ss(k, 1.5, 2.1)); ea.material.uniforms.uBeat.value = .10 + .02 * sin(E.t * 1.7) + f * .75 * sin(E.t * 2 * PI * 2.7)
    },
    // the lower half: the eye just under the surface, looking slightly down
    camera(c, t) { const p = c.aspect < 1 ? -.02 : -.035; U.uGlass.value = U.uIce.value > .5 ? 0 : .62; c.position.set(.010 * sin(t * .23), -.075, .010 * sin(t * .17)); c.rotation.set(p, YAW + .003 * sin(t * .19), 0, 'YXZ'); c.updateMatrixWorld() },
    over(t, high = true, from = 0) {
      gl.getDrawingBufferSize(v2); if (post.out) v2.set(post.out.width, post.out.height); Q.uGrain.value = post.out ? 0 : 1; const w = v2.x, h = v2.y; if (rt.width !== w || rt.height !== h) { rt.setSize(w, h); mr.setSize(w >> 1, h >> 1); last.setSize(w, h); soft.uSize.value.set(w, h); was = -1 } const ice = U.uIce.value > .5 ? world.env.ice : 0, y1 = h * from * (ice ? .3 : 1) | 0; rt.scissorTest = from > 0; rt.scissor.set(0, y1, w, h - y1) // bright snow shines over its edge, so it needs a larger part
      const half = cam.fov * PI / 360; pd = ice ? 1.9 : .62
      // The line lies a little above the middle of the picture. From that follows how far the upper eye looks down.
      const y0 = .10 * tan(half), eye = EYE + (ice ? .02 + .21 * world.env.snow : 0), pitch = -atan(eye / pd) - atan(y0)
      air.fov = cam.fov; air.aspect = cam.aspect; air.updateProjectionMatrix(); air.position.set(cam.position.x, eye, cam.position.z); air.rotation.set(pitch, cam.rotation.y, .0022 * sin(t * .5), 'YXZ'); air.updateMatrixWorld()
      mir.position.set(air.position.x, -air.position.y, air.position.z); mir.rotation.set(-air.rotation.x, air.rotation.y, -air.rotation.z, 'YXZ'); mir.fov = air.fov; mir.aspect = air.aspect; mir.near = .05; mir.far = 400; mir.updateProjectionMatrix(); mir.updateMatrixWorld(); M.multiplyMatrices(mir.projectionMatrix, mir.matrixWorldInverse)
      A.uAlt.value = world.alt ?? .5; A.uCover.value = world.w.cloud; A.uFog.value = world.w.fog; A.uMoon.value = world.season === 'now' ? world.moon?.lit ?? .9 : .95
      limb(A.uLimb.value, world.sunDir, U.uSunAir.value) // the bright side of the moon points to the sun
      const moonlight = clamp(U.uSunCol.value.y / .135, 0, 1) * U.uNight.value, su = stars.material.uniforms
      Q.uDa.value = .34 * moonlight; turn(A.uStar.value, world.lst || 0, 43.98 * PI / 180, VIEW); A.uMilky.value = (1 - ss(world.alt ?? 0, -.30, -.20)) * (1 - .97 * ss(moonlight, .02, .5)) * (1 - world.w.fog); su.uShow.value = 1.1 * (1 - ss(world.alt ?? 0, -.26, -.08)) * (1 - .62 * ss(moonlight, .02, .6)) * (1 - ss(world.w.cloud, .15, .9)) * (1 - world.w.fog); su.uPx.value = h / 900; stars.visible = su.uShow.value > .002
      const B = max(.0045, U.uSkyCol.value.x * .3 + U.uSkyCol.value.y * .6 + U.uSkyCol.value.z * .1) / U.uPass.value
      B0 = B; Q.uExp.value = min(11, .92 * (.87 / B) ** .70) * (ice ? 1 - .30 * world.env.snow : 1); Q.uRes.value.set(w, h); Q.uTan.value = tan(half); A.uLod.value = Math.log2(2 * tan(half) / h / (.25 / 512)); Q.uPD.value = pd; Q.uRot.value.setFromMatrix4(air.matrixWorld); Q.uE.value.copy(air.position); Q.uFw.value.set(-sin(air.rotation.y), 0, -cos(air.rotation.y)); A.uSlab.value.set(max(.05, ice), .16 * world.env.snow); Q.uFall.value.set(world.w.rain, world.w.snow)
      // light above the ice is not weakened by the ice
      const pass = U.uPass.value; U.uSkyCol.value.multiplyScalar(1 / pass); const mirMode = U.uMir.value
      if (high) { U.uMir.value = 5; gl.setRenderTarget(mr); gl.setClearColor(0, 0); gl.clear(); gl.render(scene, mir) }
      const gone = t - was; was = ice ? -1 : t; soft.uKeep.value = ice || !(gone > 0 && gone < .2) ? 0 : Math.exp(-gone / SOFT)
      U.uMir.value = 4; gl.setRenderTarget(rt); gl.clear(); gl.render(scene, air)
      if (!ice) { const top = min(h, h * (.5 + .5 * tan(-pitch) / tan(half)) + 8 | 0); last.scissorTest = true; last.scissor.set(0, y1, w, max(1, top - y1)); gl.setRenderTarget(last); gl.render(copy, qc) }
      U.uMir.value = mirMode; gl.setRenderTarget(post.out); gl.render(quad, qc); U.uSkyCol.value.multiplyScalar(pass)
    }
  }
}
