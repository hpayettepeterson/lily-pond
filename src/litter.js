import * as T from 'three'
import { rng } from './water.js'
const { sin, cos, max } = Math, mix = (a, b, t) => a + (b - a) * t

// The bottom of the pond, painted once at the start: silt, crumbs of old leaves, pine needles, twigs, and whole leaves that sink into the silt.
export const TILE = 2.6 // metres
const SILT = [.050, .037, .023], PALE = [.098, .075, .049], DARK = [.020, .014, .009]
export function paintFloor(gl, N = 2048) {
  const r = rng(77), D = [], two = (a, b, t) => a.map((v, i) => mix(v, b[i], t)), CLOUD = 0, CRUMB = 1, LEAF = 2, LINE = 3
  // x y half-length half-width | angle kind opacity height | colour seed. Things across the border are painted twice, so that the tile repeats without a seam.
  const put = (x, y, a, b, an, kind, o, h, c, sub = 0) => { const R = max(a, b) * 1.1, sd = r(); for (const ox of [-TILE, 0, TILE]) for (const oy of [-TILE, 0, TILE]) { const X = x + ox, Y = y + oy; if (X > -R && Y > -R && X < TILE + R && Y < TILE + R) D.push(X, Y, a, b, an, kind + sub * .1, o, h, ...c, sd) } }
  const P = () => r() * TILE, A = () => r() * 6.2832
  const cloud = (n, s0, s1, o) => { for (let i = 0; i < n; i++) { const R = mix(s0, s1, r()), up = r() < .5; put(P(), P(), R, R * mix(.5, 1, r()), A(), CLOUD, o * mix(.4, 1, r()), up ? .55 : .28, up ? PALE : DARK) } }
  const brown = () => two(two([.018, .012, .008], [.150, .088, .042], r() ** 1.7), [.19, .152, .10], r() < .14 ? r() : 0)
  const crumbs = (n, s0, s1, o0, o1) => { for (let i = 0; i < n; i++) { const s = mix(s0, s1, r() ** 2.2); put(P(), P(), s, s * mix(.45, .95, r()), A(), CRUMB, mix(o0, o1, r()), mix(.42, .64, r()), brown()) } }
  // Oak twice as often as maple, birch and beech
  const leaves = (n, deep) => { for (let i = 0; i < n; i++) { const s = mix(.024, .056, r()), w = s * mix(.7, 1.05, r()), x = P(), y = P(), an = A(), sub = [0, 0, 1, 2, 3][r() * 5 | 0], o = mix(.45, 1, r()) * (1 - .45 * deep), c = two(brown(), r() < .4 ? [.030, .020, .013] : [.205, .122, .058], r() * .75); put(x + .0022, y + .0026, s, w, an, LEAF, .55 * o, .36, [.010, .007, .004], sub); put(x, y, s, w, an, LEAF, o, mix(.55, .75, r()), c, sub) } }
  cloud(280, .06, .32, .5); crumbs(9000, .0014, .010, .3, .85); leaves(240, 1); cloud(320, .03, .14, .55); crumbs(4500, .0014, .008, .35, .9)
  for (let i = 0; i < 560; i++) { const n = r() < .3 ? 5 : 1, L = mix(.025, .052, r()), x = P(), y = P(), an = A(), c = two([.050, .027, .014], [.215, .120, .050], r()), o = mix(.4, 1, r()); for (let k = 0; k < n; k++) { const b = an + (k ? (r() - .5) * .5 : 0); put(x + cos(b) * L, y + sin(b) * L, L, .0042, b, LINE, o, .70, c) } } // white pine needles, alone or in their bundles of five
  leaves(130, 0); cloud(220, .012, .06, .45)
  for (let i = 0; i < 44; i++) { const L = mix(.025, .11, r() ** 1.6), b = A(), x = P(), y = P(), w = mix(.008, .021, r()); put(x + .003, y + .0035, L, w * 1.3, b, LINE, .6, .3, [.009, .006, .004], 1); put(x, y, L, w, b, LINE, .95, .92, two([.024, .016, .010], [.105, .078, .050], r()), 1) }
  crumbs(4200, .001, .005, .35, .9)

  const g = new T.InstancedBufferGeometry(), f = new Float32Array(D), n = f.length / 12, ib = new T.InstancedInterleavedBuffer(f, 12)
  g.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.instanceCount = n
  for (const [k, o] of [['a', 0], ['b', 4], ['c', 8]]) g.setAttribute(k, new T.InterleavedBufferAttribute(ib, 4, o))
  const hash = `float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}`
  const m = new T.ShaderMaterial({
    uniforms: { rel: { value: 0 } }, depthTest: false, depthWrite: false, side: T.DoubleSide, transparent: true, blending: T.CustomBlending, blendSrc: T.SrcAlphaFactor, blendDst: T.OneMinusSrcAlphaFactor,
    vertexShader: `attribute vec4 a,b,c;varying vec2 p;varying vec4 B,C;varying vec2 S;void main(){p=position.xy;B=b;C=c;S=a.zw;vec2 q=p*a.zw,o=vec2(cos(b.x),sin(b.x));gl_Position=vec4((a.xy+vec2(q.x*o.x-q.y*o.y,q.x*o.y+q.y*o.x))/${TILE.toFixed(1)}*2.-1.,0.,1.);}`,
    fragmentShader: hash + `varying vec2 p;varying vec4 B,C;varying vec2 S;uniform float rel;
      void main(){
        float k=floor(B.y+.001),sub=floor(fract(B.y+.001)*10.),sd=C.w*61.,al=0.,h=B.w;vec3 col=C.rgb;float px=fwidth(p.x)+1e-4,n=vn(p*2.6+sd),n2=vn(p*7.+sd*3.);
        if(k<.5)al=smoothstep(1.,.0,length(p)*(.75+.5*n));
        else if(k<1.5){float a=atan(p.y,p.x);al=smoothstep(1.,1.-max(.18,2.*px),length(p)/(.55+.45*vn(vec2(a*1.6+sd,sd))));col*=.75+.5*n;}
        else if(k<2.5){ // a leaf along x, stalk at -1
          float t=p.x*.5+.5,w,y=p.y;
          if(sub<.5)w=(.40+.24*sin(t*28.3+1.+.6*sign(y)))*sin(3.1416*pow(t,.8));
          else if(sub<1.5){vec2 q=p+vec2(.25,0.);float a=atan(q.y,q.x),R=.36+.60*pow(abs(cos(a*2.5)),1.4)*(1.-.30*abs(a)/3.14)+.05*sin(a*31.);w=length(q)<R?9.:0.;w=mix(w,0.,step(2.75,abs(a)));}
          else if(sub<2.5)w=.72*sin(3.1416*pow(t,.62))*(1.-.25*t)+.02*sin(t*90.);
          else w=.52*sin(3.1416*pow(t,.85));
          float e=w-abs(y),mid=smoothstep(.035+px,.0,abs(y)),ve=abs(fract((t*1.0-abs(y)*.42)*8.)-.5);ve=smoothstep(.10,.0,ve)*step(abs(y),w);
          al=smoothstep(0.,.05+px,e);al=max(al,smoothstep(.028+px,.0,abs(y))*step(p.x,-.6));
          al*=1.-smoothstep(.62,.70,n*.6+n2*.4+.22*smoothstep(.3,1.,abs(t-.5)*2.)*vn(vec2(sd)));
          col=mix(col,vec3(.026,.018,.011),smoothstep(.42,.75,vn(p*3.+sd*5.))*.65);col=mix(col,vec3(.075,.056,.036),smoothstep(.5,.8,vn(p*2.2+sd*7.))*.75);col*=1.-.35*max(mid,ve*.7);col*=.8+.4*n2;h+=.10*max(mid,ve)-.10*n;
        }else{float bend=.35*(fract(sd)-.5)*(1.-p.x*p.x),y=(p.y-bend*(sub>.5?.6:1.))*S.y,w=sub>.5?S.y*.22*(1.-.35*p.x):.00052;float f=fwidth(y);al=smoothstep(w+f*.75,max(0.,w-f*.75),abs(y))*smoothstep(1.,.97,abs(p.x));if(sub>.5)col*=.7+.6*vn(vec2(p.x*30.,y*900.)+sd);h*=1.;}
        gl_FragColor=vec4(rel>.5?vec3(h):sqrt(col),al*B.z);}` })
  const s = new T.Scene(), mesh = new T.Mesh(g, m), cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); mesh.frustumCulled = false; s.add(mesh)
  const flat = () => new T.WebGLRenderTarget(N, N, { depthBuffer: false }), a = flat(), b = flat(), old = new T.Color(), oa = gl.getClearAlpha(); gl.getClearColor(old)
  gl.setClearColor(new T.Color(...SILT.map(Math.sqrt)), 1); gl.setRenderTarget(a); gl.clear(); gl.render(s, cam)
  m.uniforms.rel.value = 1; gl.setClearColor(new T.Color(.4, .4, .4), 1); gl.setRenderTarget(b); gl.clear(); gl.render(s, cam)
  // Fine grain, and the relief goes into the fourth channel.
  const out = new T.WebGLRenderTarget(N, N, { depthBuffer: false, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, magFilter: T.LinearFilter, wrapS: T.RepeatWrapping, wrapT: T.RepeatWrapping, anisotropy: 12 })
  const q = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ uniforms: { A: { value: a.texture }, B: { value: b.texture } }, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: hash + 'varying vec2 u;uniform sampler2D A,B;void main(){vec2 g=floor(gl_FragCoord.xy);float n=h2(g),k=h2(g+71.);gl_FragColor=vec4(texture2D(A,u).rgb*(.86+.28*n),texture2D(B,u).r+.05*(k-.5));}' })), s2 = new T.Scene(); q.frustumCulled = false; s2.add(q)
  gl.setRenderTarget(out); gl.render(s2, cam); gl.setRenderTarget(null); gl.setClearColor(old, oa); a.dispose(); b.dispose(); g.dispose(); m.dispose()
  return out.texture
}
