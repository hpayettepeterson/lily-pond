import * as T from 'three'

// Optics of a tea-stained pond. One unit is a metre, the surface is y = 0.
// Dissolved plant matter absorbs blue most strongly and red least.
export const FLOOR = -2.05
export const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 }

function noiseTexture(r) {
  const n = 256, px = new Uint8Array(n * n * 4)
  for (let c = 0; c < 4; c++) {
    const f = new Float32Array(n * n)
    for (let m = 8, g = 1; m <= n; m *= 2, g *= .55) {
      const s = Float32Array.from({ length: m * m }, () => r() - .5)
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
        const i = x * m / n, j = y * m / n, a = i | 0, b = j | 0
        let u = i - a, v = j - b; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v)
        const q = (p, q) => s[(q % m) * m + p % m]
        f[y * n + x] += g * ((1 - v) * ((1 - u) * q(a, b) + u * q(a + 1, b)) + v * ((1 - u) * q(a, b + 1) + u * q(a + 1, b + 1)))
      }
    }
    for (let i = 0; i < f.length; i++) px[4 * i + c] = Math.max(0, Math.min(255, 128 + f[i] * 170))
  }
  const t = new T.DataTexture(px, n, n)
  t.wrapS = t.wrapT = T.RepeatWrapping; t.generateMipmaps = true
  t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.needsUpdate = true
  return t
}

// Random values on a grid of 32 x 32 x 32. The graphics chip blends them, which is much faster than a calculation for each corner.
function volume(r) {
  const n = 32, t = new T.Data3DTexture(Uint8Array.from({ length: n ** 3 }, () => r() * 256), n, n, n)
  t.format = T.RedFormat; t.type = T.UnsignedByteType; t.minFilter = t.magFilter = T.LinearFilter; t.wrapS = t.wrapT = t.wrapR = T.RepeatWrapping; t.unpackAlignment = 1; t.needsUpdate = true; return t
}

export const MASK = 14 // metres covered by the light mask on the surface
export const CAU = 3.2 // metres per caustic tile
export const PACE = .75 // the speed of the waves; 1 is the speed of real ones. From so near, and without the soft movement of a film, that looks like a film that runs too fast
const v3 = (x, y, z) => new T.Vector3(x, y, z)
export const U = {
  uTime: { value: 0 }, uMir: { value: 0 },
  uSun: { value: v3(.2, 1, .1).normalize() }, uSunAir: { value: v3(.2, 1, .1).normalize() },
  uSunCol: { value: v3(3, 2.85, 2.5) }, uSkyCol: { value: v3(.8, .95, 1.05) },
  uKd: { value: v3(.27, .405, .98) }, uC: { value: v3(.31, .437, 1.0) }, uScat: { value: v3(.0066, .0064, .0056) },
  tCau: { value: null }, tMask: { value: null }, tNoise: { value: noiseTexture(rng(7)) }, tVol: { value: volume(rng(12)) },
  uMaskC: { value: new T.Vector2(0, -3.5) },
  uOcc: { value: Array.from({ length: 10 }, () => new T.Vector4(0, 50, 0, .1)) },
  // Season and weather, set by world.js
  uIce: { value: 0 }, uSnow: { value: 0 }, uPass: { value: 1 }, uPads: { value: 1 }, uPadAge: { value: 0 }, uPadLight: { value: 1 }, uWeed: { value: 1 }, uWeedAge: { value: 0 }, uFloat: { value: 0 }, uLitter: { value: .2 }, uTree: { value: v3(.035, .07, .022) }, uLeaves: { value: 1 },
  uCloud: { value: 0 }, uNight: { value: 0 }, uRain: { value: 0 }, uSnowfall: { value: 0 }, uWind: { value: .2 }, uWave: { value: 1 }, uDrift: { value: new T.Vector2() }, uNest: { value: v3(0, 0, 0) },
  uPx: { value: .0014 }, uBloom: { value: 0 }, uCamY: { value: -1.1 }, uRip: { value: Array.from({ length: 8 }, () => new T.Vector4(0, 0, -99, 0)) },
}

export const glsl = /* glsl */`
uniform float uTime,uMir,uIce,uSnow,uPass,uPads,uPadAge,uPadLight,uWeed,uWeedAge,uFloat,uLitter,uLeaves,uCloud,uNight,uRain,uSnowfall,uWind;
uniform vec2 uDir,uDrift; // the direction of the wind, and how far it went since the start
uniform vec3 uTree,uNest;
uniform vec3 uSun,uSunAir,uSunCol,uSkyCol,uKd,uC,uScat;
uniform sampler2D tCau,tMask,tNoise;
uniform highp sampler3D tVol;
uniform vec2 uMaskC;
uniform vec4 uOcc[10];
const float MASK=${MASK.toFixed(1)},CAU=${CAU.toFixed(1)},PI=3.14159265;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return textureLod(tVol,(i+f+.5)/32.,0.).r;}
float fbm(vec3 p){return .53*vn(p)+.27*vn(p*2.07+3.1)+.13*vn(p*4.3+7.)+.07*vn(p*8.7);}
vec3 down(float y){return exp(uKd*min(y,0.));}
vec2 toSurf(vec3 p){return p.xz-uSun.xz/uSun.y*p.y;}
// Light that passes ice with wind-blown snow: 1 for clear ice, close to 0 below deep snow.
float snowAt(vec2 q){float n=texture2D(tNoise,q*.105+.31).r*.62+texture2D(tNoise,q*.33).g*.38;return smoothstep(.78-uSnow*.62,.92-uSnow*.62,n+.06);}
float iceLight(vec2 q){return mix(.80,.055,snowAt(q));}
// Fraction of sunlight that passes the lily pads and other things afloat.
float pads(vec2 q,float lod){
  vec2 m=vec2(q.x-uMaskC.x,uMaskC.y-q.y)/MASK+.5;vec2 e=smoothstep(vec2(.5),vec2(.46),abs(m-.5));
  float v=1.-textureLod(tMask,m,lod).r*e.x*e.y;if(uIce>.5)v*=iceLight(q);return v;
}
float focus(vec3 p){
  float dep=max(0.,-p.y);
  vec2 q=toSurf(p);float c=textureLod(tCau,vec2(dot(q,uDir),uDir.x*q.y-uDir.y*q.x)/CAU,abs(dep-1.2)*1.5).r;
  return mix(1.,c,smoothstep(0.,.45,dep)*exp(-.16*dep));
}
vec3 sunAt(vec3 p){
  float s=pads(toSurf(p),1.6+min(2.6,-p.y*1.35));
  return uSunCol*exp(uKd*.9*min(p.y,0.)/max(uSun.y,.5))*s*focus(p);
}
float skyVis(vec3 p){vec2 m=vec2(p.x-uMaskC.x,uMaskC.y-p.z)/MASK+.5;vec2 e=smoothstep(vec2(.5),vec2(.46),abs(m-.5));return mix(.34,1.,1.-textureLod(tMask,m,4.6).r*e.x*e.y);}
// Small particles throw most of the light forward: the water glows around the sun and stays dark away from it.
float phase(float mu){float g=.66,h=.90;return .26+.40*(1.-g*g)/pow(1.+g*g-2.*g*mu,1.5)+.022*(1.-h*h)/pow(1.+h*h-2.*h*mu,1.5);}
// Light scattered into a ray of length d. Exact for light that decays with depth.
vec3 veil(vec3 ro,vec3 rd,float d){
  vec3 k=uC-uKd*rd.y*.97;
  vec3 src=uScat*(uSkyCol*1.9*mix(.60,1.85,smoothstep(-.45,.95,rd.y))+uSunCol*.82*phase(dot(rd,uSun))); // brighter up, darker down
  return src*exp(uKd*min(ro.y,0.))*(1.-exp(-k*d))/k;
}
vec3 far(vec3 p,vec3 d){return veil(p,d,60.);}
// Approximate surroundings for reflections on wet skin and shell.
vec3 around(vec3 p,vec3 d){
  vec3 c=far(p,d);
  float w=smoothstep(.5,.86,d.y);
  c+=w*down(p.y)*(uSkyCol*1.5+uSunCol*.55*skyVis(p)*pow(max(dot(d,uSun),0.),6.));
  c*=mix(.45,1.,smoothstep(-.9,.1,d.y));
  return c;
}
vec3 fog(vec3 c,vec3 p){
  vec3 ro=cameraPosition,rd=p-ro;float d=length(rd);rd/=max(d,1e-4);
  if(uMir>.5&&uMir<1.5){float t=ro.y/max(ro.y-p.y,1e-3);ro+=rd*d*t;d*=1.-t;}
  return c*exp(-uC*d)+veil(ro,rd,d);
}
#define cut(p) if(uMir>.5&&uMir<1.5&&(p).y>-.004)discard
// Soft contact shade from moving animals above a resting surface.
float under(vec3 p){
  float o=1.;
  for(int i=0;i<10;i++){vec3 d=uOcc[i].xyz-p;float r=uOcc[i].w,h=dot(d,d);
    o*=1.-.62*clamp(r*r/(h+.02),0.,1.)*smoothstep(0.,.02,d.y);}
  return o;
}
// alb colour, gl gloss 0..1, sil silver 0..1, tr colour of transmitted light
vec3 lit(vec3 p,vec3 N,vec3 V,vec3 alb,float gl,float sil,vec3 tr,float ao){
  vec3 S=sunAt(p),D=down(p.y);
  float nl=dot(N,uSun),sv=skyVis(p);
  vec3 sky=uSkyCol*D*sv*1.55*pow(max(.5+.5*N.y,0.),1.4);
  vec3 side=far(p,normalize(vec3(N.x,N.y*.25,N.z)+1e-3))*2.7;
  vec3 floorUp=(uSunCol*.4+uSkyCol)*D*exp(-uKd*1.1)*vec3(.10,.072,.04)*sv*(.5-.5*N.y);
  vec3 E=(sky+side+floorUp)*ao;
  vec3 c=alb*(S*max(nl,0.)*.95+E);
  c+=tr*(S*max(-nl,0.)*.9+uSkyCol*D*sv*1.2*max(-N.y,0.)*ao);
  vec3 H=normalize(uSun+V);
  float nh=clamp(dot(N,H),0.,1.),nv=clamp(dot(N,V),0.,1.);
  float fr=.03+.12*pow(1.-nv,5.);sil*=smoothstep(.02,.30,nv);
  float pw=mix(12.,190.,gl);
  c+=S*pow(nh,pw)*(pw+8.)/25.*mix(.02,.16,gl)*(fr*2.+sil*.35);
  vec3 R=reflect(-V,N);
  vec3 env=around(p,R)*ao;
  c=mix(c,env*mix(vec3(1.),alb*2.2,.6),sil);
  c+=env*fr*gl*.8;
  return c;
}
`

// Above the water: sun, open sky and a little light from the pond.
export const dryGLSL = /* glsl */`
vec3 dry(vec3 p,vec3 N,vec3 V,vec3 alb,float gl,float sil,vec3 tr,float ao){
  float nl=dot(N,uSunAir),nv=max(dot(N,V),0.);
  vec3 up=uSkyCol*1.45,dn=(uSkyCol*.42+uSunCol*.05)*vec3(.40,.42,.28),E=mix(dn,up,smoothstep(-1.,1.,N.y))*ao;
  vec3 c=alb*(uSunCol*max(nl,0.)*.9+E)+tr*(uSunCol*max(-nl,0.)*.8+up*.4*ao);
  float fr=.04+.96*pow(1.-nv,5.),pw=mix(14.,220.,gl);vec3 H=normalize(uSunAir+V),R=reflect(-V,N);
  c+=uSunCol*pow(max(dot(N,H),0.),pw)*(pw+8.)/25.*fr*gl;
  vec3 env=mix(dn*.8,uSkyCol*mix(1.5,.9,R.y),smoothstep(-.08,.25,R.y));c+=env*fr*gl*.7;
  return mix(c,env*mix(vec3(1.),alb*2.,.6),sil*.6);
}`

// Some graphics chips calculate an invalid number at a very thin triangle, for example at the lip of a fish. The glow would make a white square from
// one such point. So no material gives one: "exact" leaves such a point out; the others make it dark, which costs less. "top": no brighter light.
const sure = (f, top, exact) => f.replace(/void\s+main\s*\(\s*\)/, 'void draw()') + '\nvoid main(){draw();' + (exact ? 'uvec4 b=floatBitsToUint(gl_FragColor)&0x7f800000u;if(b.x==0x7f800000u||b.y==0x7f800000u||b.z==0x7f800000u||b.w==0x7f800000u)discard;' : '') + `gl_FragColor=min(max(gl_FragColor,0.),vec4(vec3(${top.toFixed(1)}),1.))*float(dot(gl_FragColor.rgb,vec3(1.))<1e4);}`
export class Paint extends T.ShaderMaterial {
  constructor({ top = 90, exact = false, ...p } = {}) { super(p.fragmentShader ? { ...p, fragmentShader: sure(p.fragmentShader, top, exact) } : undefined) }
}

// Waves that repeat over one caustic tile. They make the pattern of light on the bottom. The waves of the surface itself are in waves.js.
const waves = []
{
  const r = rng(41)
  // The third number is the slope.
  for (const [kx, ky, sl] of [[2, 1, .009], [3, -1, .011], [4, 3, .013], [6, 1, .017], [7, -4, .018], [9, 3, .021], [8, 8, .017], [12, -2, .02], [11, 7, .018], [15, 4, .017], [14, -9, .015], [18, 3, .013], [-5, 9, .012], [4, 13, .012], [-3, -7, .008]]) {
    const k = 2 * Math.PI * Math.hypot(kx, ky) / CAU
    waves.push({ kx: 2 * Math.PI * kx / CAU, ky: 2 * Math.PI * ky / CAU, a: sl / k, w: Math.sqrt(9.81 * k + 7.3e-5 * k ** 3), p: r() * 6.28 })
  }
}
const causticGLSL = /* glsl */`
uniform float uWave;
vec3 wave(vec2 p,float t){ // height, slope x, slope z
  vec3 r=vec3(0.);float a;
  ${waves.map(w => `a=dot(p,vec2(${w.kx.toFixed(5)},${w.ky.toFixed(5)}))-${w.w.toFixed(5)}*t+${w.p.toFixed(4)};r+=vec3(${w.a.toFixed(6)}*sin(a),vec2(${(w.a * w.kx).toFixed(6)},${(w.a * w.ky).toFixed(6)})*cos(a));`).join('\n  ')}
  return r*uWave;
}`

// Caustics from the refraction of a light sheet through those waves.
export class Caustics {
  constructor(size = 512, grid = 220) {
    this.rt = new T.WebGLRenderTarget(size, size, { type: T.HalfFloatType, format: T.RGBAFormat, depthBuffer: false, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, magFilter: T.LinearFilter, wrapS: T.RepeatWrapping, wrapT: T.RepeatWrapping })
    U.tCau.value = this.rt.texture
    const g = new T.PlaneGeometry(1.24, 1.24, grid, grid)
    this.scene = new T.Scene(); this.cam = new T.OrthographicCamera(-.5, .5, .5, -.5, -1, 1)
    const m = new T.Mesh(g, new T.ShaderMaterial({
      uniforms: { uTime: U.uTime, uWave: U.uWave }, depthTest: false, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneFactor,
      vertexShader: `uniform float uTime;varying vec2 a,b;${causticGLSL}
        void main(){vec2 q=position.xy*${CAU.toFixed(1)};vec3 w=wave(q,uTime*${PACE.toFixed(2)});
        vec2 off=w.yz*.25*1.25*1.9;a=q;b=q+off;gl_Position=vec4(b/${CAU.toFixed(1)}*2.,0.,1.);}`,
      fragmentShader: `varying vec2 a,b;void main(){float A=length(cross(vec3(dFdx(a),0.),vec3(dFdy(a),0.))),B=length(cross(vec3(dFdx(b),0.),vec3(dFdy(b),0.)));gl_FragColor=vec4(vec3(clamp(A/max(B,1e-9),0.,9.)),1.);}`
    }))
    m.frustumCulled = false; this.scene.add(m)
  }
  render(gl) { gl.setRenderTarget(this.rt); gl.setClearColor(0, 1); gl.clear(); gl.render(this.scene, this.cam); gl.setRenderTarget(null) }
}

export const rippleAt = (x, z, amp = 1) => { const r = U.uRip.value; r.unshift(r.pop()); r[0].set(x, z, U.uTime.value, amp) }
