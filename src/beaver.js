import * as T from 'three'
import { mat, bumpGLSL, onLayers, attr, join } from './mat.js'
import { V, R, clamp, mix, ss, wrap, ease, solid, solidBody, Tube, floorY, rippleAt } from './actors.js'
import { loft, web, webF, eyeMat, eyeball, place, ride, dirOf } from './creatures.js'
const { sin, cos, PI, max, min, abs, atan2, asin, hypot } = Math
const t1 = V(), t2 = V(), t3 = V()

/* North American beaver, about 82 cm from nose to rump and a 30 cm tail. Swims under water at about
   0.64 m/s (Allers & Culik 1997). Both hind feet push together under water and one after the other
   at the surface; the front paws stay folded under the chin and the tail steers. Active all winter
   under the ice. Dives here stay under 30 seconds (Graf et al. 2017). */
const N = 24, X0 = -.82, X1 = .44
export function makeBeaver(W) {
  // One bent line from nose to tail. Every part of the body follows it.
  const P = Array.from({ length: N }, (_, i) => V(mix(X0, X1, i / (N - 1)), 0, 0)), A = Array.from({ length: N }, () => new T.Vector2())
  const uni = { uP: { value: P }, uA: { value: A }, uAir: { value: 1 }, uPh: { value: new T.Vector2() } }
  const vd = `uniform vec3 uP[${N}];uniform vec2 uA[${N}];`, bendV = `
    float k=clamp((q.x-(${X0}))/${(X1 - X0).toFixed(3)},0.,1.)*${(N - 1).toFixed(1)};int i=int(min(k,${(N - 2).toFixed(1)}));float w=k-float(i);
    vec2 a=mix(uA[i],uA[i+1],w);vec2 c=cos(a),s=sin(a);vec3 e=vec3(-q.y*s.x,q.y*c.x,q.z);e=vec3(e.x*c.y+e.z*s.y,e.y,-e.x*s.y+e.z*c.y)+mix(uP[i],uP[i+1],w);
    vec3 m=vec3(n.x*c.x-n.y*s.x,n.x*s.x+n.y*c.x,n.z);m=vec3(m.x*c.y+m.z*s.y,m.y,-m.x*s.y+m.z*c.y);P=(M*vec4(e,1.)).xyz;N=mat3(M)*m;`
  const g = new T.Group(), body = new T.Group(), head = new T.Group(); body.add(head); g.add(body)

  // Fur in thin layers of fine hair. Every hair points back and, on the flanks, a little down.
  const furFD = bumpGLSL + `uniform float uAir;varying vec3 vT;
    float kk(float f,float fw){return clamp(1.5-fw*f*1.25,0.,1.);}
    // Hair height at a point of the skin (metres along and across the hair), 0.5 where a pixel holds many hairs
    float hairs(float lay,float rg,float sg,float fw){float a=vn(vec3(lay*36.,rg*190.,sg)),b=vn(vec3(lay*58.,rg*520.,sg+3.)),c=vn(vec3(lay*90.,rg*1250.,sg+9.));
      return .5+(a-.5)*.42*kk(190.,fw)+(b-.5)*.62*kk(520.,fw)+(c-.5)*.60*kk(1250.,fw);}`
  // Hair shines across its length: a narrow clear light and a wide warm one (Kajiya and Kay).
  const sheen = `vec3 T1=normalize(vT+N*(.10+.30*(hair-.5))),T2=normalize(vT-N*(.12+.30*(hair-.5)));float th1=dot(T1,H1),th2=dot(T2,H1);
      vec3 S1=sunAt(vW)*max(dot(N,uSun)+.25,0.),K1=uSkyCol*down(vW.y)*skyVis(vW);float up=pow(max(N.y,0.),2.);
      float ax=dot(vT,normalize(V+vec3(0.,1.,0.))),k1=pow(1.-min(th1*th1,1.),42.),k2=pow(1.-min(th2*th2,1.),11.),k3=pow(1.-min(ax*ax,1.),9.);
      c+=vX.x*ao*(S1*(k1*.035+k2*.32*alb)+K1*up*k3*(.030+.030*uAir+.50*alb));`
  const L0 = 14, coat = loft([[-.50, 0, .020, .018, .034], [-.468, .002, .034, .032, .048], [-.425, .005, .060, .056, .078], [-.37, .008, .086, .080, .106], [-.30, .009, .107, .100, .128], [-.21, .008, .120, .114, .138], [-.11, .005, .122, .120, .138], [-.01, .001, .115, .119, .129], [.08, -.002, .102, .110, .116], [.15, -.003, .089, .099, .103], [.21, 0, .081, .090, .096], [.26, .004, .077, .085, .092], [.30, .003, .071, .080, .085], [.335, -.002, .060, .072, .072], [.365, -.008, .048, .064, .059], [.385, -.012, .041, .057, .051], [.398, -.014, .034, .049, .044], [.405, -.016, .023, .036, .032], [.4085, -.017, .011, .019, .017], [.4095, -.0175, .0003, .0003, .0003]], 60, 8, .94)
  { // Muscle and bone under the skin: haunch, shoulder, cheeks, brow, eye socket, muzzle
    const q = coat.attributes.position, m = coat.attributes.normal, B = [[-.275, -.040, .105, .105, .070, .060, .021], [-.165, -.070, .110, .030, .060, .050, -.007], [.085, -.050, .095, .060, .060, .050, .010], [.165, .070, .030, .035, .050, .090, -.007], [.285, -.036, .075, .042, .042, .040, .012], [.332, .042, .042, .020, .014, .022, .005], [.343, .024, .062, .012, .010, .020, -.0045], [.374, .022, .045, .024, .018, .020, -.007], [.396, -.022, .032, .016, .018, .022, .006], [.402, -.040, 0, .014, .020, .006, -.005], [.380, -.066, 0, .024, .016, .030, -.005]]
    for (let i = 0; i < q.count; i++) { const x = q.getX(i), y = q.getY(i), z = abs(q.getZ(i)); let d = 0; for (const [a, b, c, u, v, w, k] of B) d += k * Math.exp(-(((x - a) / u) ** 2 + ((y - b) / v) ** 2 + ((z - c) / w) ** 2)); q.setXYZ(i, x + m.getX(i) * d, y + m.getY(i) * d, q.getZ(i) + m.getZ(i) * d) }
    coat.computeVertexNormals()
  }
  const skin = (x, y) => { const q = coat.attributes.position, b = V(); let d = 9; for (let i = 0; i < q.count; i++) if (q.getZ(i) > 0) { const e = (q.getX(i) - x) ** 2 + (q.getY(i) - y) ** 2; if (e < d) { d = e; b.set(q.getX(i), q.getY(i), q.getZ(i)) } } return b }
  const layers = (geo, n) => attr(geo, 'sh', 1, Array.from({ length: n }, (_, i) => 1 - i / (n - 1))), ident = m => { const I = new T.Matrix4(); for (let i = 0; i < m.count; i++) m.setMatrixAt(i, I); m.frustumCulled = false; return m }
  layers(coat, L0)
  const fur = ident(new T.InstancedMesh(coat, mat({
    uniforms: uni, a2c: true, side: T.FrontSide, vd: vd + 'uniform vec2 uPh;varying vec3 vT;attribute float sh;', fd: furFD,
    // Loose skin rolls a little when the hind feet push.
    v: `vec3 q=p;float len=mix(.0125,.0030,smoothstep(.19,.35,p.x))*smoothstep(-.505,-.43,p.x)*mix(1.,1.35,smoothstep(.5,.9,uv.y));
      float roll=smoothstep(-.44,-.28,p.x)*smoothstep(.22,.02,p.x)*uPh.y,wv=p.x*30.+uPh.x;q+=n*(len*sh+roll*sin(wv));q+=(vec3(-1.,0.,0.)+n*n.x)*len*sh*2.2;n=normalize(n-vec3(roll*30.*cos(wv),0.,0.));
      ${bendV}vX=vec4(sh,len,0.,0.);vec3 t0=vec3(-1.,-.22*(1.-abs(n.y)),0.);vec3 t2=vec3(t0.x*c.x-t0.y*s.x,t0.x*s.x+t0.y*c.x,0.);t2=vec3(t2.x*c.y,t2.y,-t2.x*s.y);vT=normalize(mat3(M)*t2);`,
    f: `float sg=vL.z<0.?7.:0.,sh=vX.x,ring=vUv.y*.40,fw=fwidth(ring),lay=vL.x+sh*vX.y*1.6,mid=sin(vUv.y*PI);
      float rg=ring+.20*vL.x*mid+.012*vn(vec3(lay*7.,ring*17.,sg+5.))+.004*vn(vec3(lay*19.,ring*60.,sg+6.));
      float hair=hairs(lay,rg,sg,fw),lock_=vn(vec3(lay*21.,rg*58.,sg+2.));
      alpha=sh<.01?1.:smoothstep(-.10,.13,(hair-.5)*1.5+(lock_-.5)*.11+.56-sh*.86);if(alpha<.04)discard;
      float face=smoothstep(.23,.33,vL.x),tone=fbm(vec3(vL.x*5.,ring*8.,sg));
      vec3 under=mix(vec3(.040,.024,.015),vec3(.060,.046,.034),smoothstep(.55,.9,vUv.y)),tip=mix(mix(vec3(.104,.058,.029),vec3(.132,.077,.040),smoothstep(.1,.5,vUv.y)),vec3(.118,.084,.055),smoothstep(.60,.92,vUv.y));
      tip=mix(tip,vec3(.158,.095,.050),face*.65);tip*=mix(.72,1.,smoothstep(-.46,-.22,vL.x));
      alb=mix(under,tip,smoothstep(.05,.85,sh+.25*(hair-.5)))*(.80+.42*tone)*(.86+.28*hair+.10*(lock_-.5));
      // Dark skin shows around the eye and at the lips
      float er=length((vL.xy-vec2(.340,.0245))/vec2(.0145,.0115));alb*=mix(.30,1.,smoothstep(.62,1.05,er));alb=mix(alb,alb*1.35,smoothstep(1.7,1.1,er)*smoothstep(.95,1.15,er));
      float lip=abs(vL.y+.0465+.10*(.40-vL.x)-.010*smoothstep(.375,.350,vL.x));alb*=1.-.80*smoothstep(.0032,.0012,lip)*smoothstep(.346,.362,vL.x);alb*=1.-.6*smoothstep(.0028,.0010,abs(vL.z))*smoothstep(.398,.403,vL.x)*step(vL.y,-.010);
      alb*=mix(1.,.45,smoothstep(.388,.402,vL.x)*smoothstep(-.030,-.010,vL.y));
      N=bump(N,vW,.0012*hair+.0013*lock_,1.);gl=.08;ao=mix(.52,1.,sh);sil=(.015+.075*uAir)*(1.-.7*face)*smoothstep(.2,.9,hair*.5+lock_*.5);vec3 H1=normalize(uSun+V);`,
    post: sheen
  }), L0)); body.add(fur)

  // The tail: flat, bare and covered with small scales
  const tail = new T.Mesh(loft([[-.812, 0, .0012, .0012, .006], [-.800, 0, .0035, .0035, .034], [-.765, 0, .0055, .0055, .056], [-.70, 0, .0080, .0075, .066], [-.63, 0, .0105, .0095, .063], [-.565, 0, .0140, .012, .053], [-.515, 0, .0180, .0155, .042], [-.47, 0, .024, .021, .038]], 48, 8, .8), mat({
    uniforms: uni, bulk: 2, vd, v: `vec3 q=p;${bendV}`, fd: bumpGLSL,
    f: `vec2 h=vec2(vL.x*165.,vL.z*205.);h.y+=.5*mod(floor(h.x),2.);vec2 ce=fract(h)-.5;float fa=clamp(1.3-1.1*max(fwidth(h.x),fwidth(h.y)),0.,1.),sc=mix(.7,smoothstep(.54,.32,max(abs(ce.x),abs(ce.y)*1.05)),fa);
      float n=fbm(vL*38.);alb=mix(vec3(.026,.023,.021),vec3(.052,.046,.041),sc)*(.65+.7*n);alb=mix(alb,vec3(.080,.047,.026),smoothstep(-.540,-.485,vL.x+.020*fbm(vec3(vL.x*50.,vL.z*260.,vL.y*90.))));N=bump(N,vW,.0010*sc*fa+.0022*n,1.);gl=.50;` })); body.add(tail)

  // Head: small eyes and short round ears high on the skull, a broad black nose, orange front teeth
  const HX = .28, H = (m, x, y, z) => { m.position.set(x - HX, y, z); head.add(m); return m }, ball = (m, x, y, z, a, b, c) => { const o = H(new T.Mesh(new T.SphereGeometry(.5, 20, 14), m), x, y, z); o.scale.set(a, b, c); return o }
  const em = eyeMat('vec3(.020,.010,.005)', 'r-.80')
  const noseM = mat({ bulk: 2, fd: bumpGLSL, f: `float n=fbm(vL*26.),w=vn(vL*34.);alb=vec3(.020,.017,.016)*(.7+.7*n);N=bump(N,vW,.0007*w,1.);gl=.75;` }), dark = mat({ f: 'alb=vec3(.003);gl=.2;' }), whisk = mat({ f: 'alb=vec3(.10,.085,.07);gl=.4;' }), earM = mat({ fd: bumpGLSL, f: `float h=vn(vL*vec3(24.,9.,24.));alb=mix(vec3(.030,.020,.015),vec3(.075,.045,.026),h)*smoothstep(-.15,.5,vL.y+.35);N=bump(N,vW,.0012*h,1.);gl=.12;` })
  ball(noseM, .4010, .0040, 0, .030, .028, .036); ball(noseM, .4075, -.0080, 0, .013, .024, .015)
  for (const s of [-1, 1]) {
    ball(noseM, .4030, .0000, s * .0135, .023, .022, .020); ball(dark, .4128, .0005, s * .0125, .0080, .0070, .0085)
    const w = skin(.340, .0245), e = H(eyeball(.0084, em), .340, .0245, s * (w.z - .0018)); e.rotation.y = s < 0 ? PI - .40 : .40
    const a = skin(.268, .066), ear = H(new T.Mesh(new T.SphereGeometry(.5, 22, 14), earM), .264, a.y + .003, s * (a.z + .001)); ear.scale.set(.031, .037, .013); ear.rotation.set(s * .50, s * -.60, .40)
    for (let i = 0; i < 9; i++) { const r = i % 3, c = (i / 3 | 0), b = skin(.392 - .006 * c, -.018 - .008 * r), k = new Tube(3, 8, 4, t => mix(.00095, .00030, t), whisk), l = .040 + .012 * c; k.pts[0].set(b.x - HX, b.y, s * (b.z - .001)); k.pts[1].set(b.x - HX - l * .35, b.y - .004 - .004 * r, s * (b.z + l * .55)); k.pts[2].set(b.x - HX - l * 1.05, b.y - .010 - .010 * r, s * (b.z + l * .85)); k.update(); head.add(k) }
    const tm = ball(mat({ f: `alb=mix(vec3(.46,.17,.030),vec3(.60,.33,.10),smoothstep(-.4,.4,vL.y));gl=.6;` }), .3985, -.0480, s * .0036, .0060, .0190, .0068); tm.rotation.z = -.10
  }

  // Legs. The thigh lies inside the body: only the dark ankle and the webbed foot show.
  const limb = (n, seg, rad, len, k) => { const t = new Tube(n, seg, 20, rad, null); layers(t.geometry, 7); const uL = { uK: { value: V(len, k[0], k[1]) } }
    const m = ident(new T.InstancedMesh(t.geometry, mat({ uniforms: { ...uni, ...uL }, a2c: true, vd: 'uniform vec3 uK;varying vec3 vT;attribute float sh;', fd: furFD + 'uniform vec3 uK;',
      v: `float len=uK.x*mix(1.,.25,uv.y);P=(M*vec4(p+n*len*sh,1.)).xyz;vX=vec4(sh,len,0.,0.);vT=normalize(cross(N,vec3(0.,0.,1.))+vec3(-.2,-.3,0.));`,
      f: `float sh=vX.x,ring=vUv.x*uK.z,fw=min(fwidth(ring),.02),lay=vUv.y*uK.y+sh*vX.y*1.4,hair=hairs(lay,ring+.004*vn(vec3(lay*20.,ring*60.,1.)),2.,fw);alpha=sh<.01?1.:smoothstep(-.10,.13,(hair-.5)*1.5+.56-sh*.86);if(alpha<.04)discard;
        alb=mix(vec3(.040,.025,.016),mix(vec3(.092,.054,.030),vec3(.036,.026,.021),smoothstep(.45,.95,vUv.y)),smoothstep(.05,.85,sh))*(.80+.42*hair);N=bump(N,vW,.0010*hair,1.);gl=.10;ao=mix(.55,1.,sh);vec3 H1=normalize(uSun+V);`, post: sheen }), 7)); g.add(m); return t }
  const pawM = mat({ bulk: 2, fd: bumpGLSL, f: `float n=fbm(vW*0.+vL*vec3(150.,150.,150.)),w=sin(vL.x*900.)*clamp(1.4-fwidth(vL.x)*700.,0.,1.);alb=vec3(.030,.024,.021)*(.65+.8*n);N=bump(N,vW,.0005*n+.00016*w,1.);gl=.42;` }), webM = mat({ f: `float k=abs(fract(vUv.x+.5)-.5);alb=mix(vec3(.030,.024,.021),vec3(.052,.040,.034),smoothstep(.1,.4,k));tr=vec3(.050,.026,.016)*smoothstep(.12,.4,k);gl=.35;` })
  // A foot along +x: toes with blunt claws, a pad at the ankle and the web between the toes
  const makeFoot = (len, spread, cup, r0, claw, hollow, pad) => {
    const parts = [], o = new T.Group(), L = a => len * (1 - .13 * a * a) * (a < -.6 ? .90 : 1)
    for (let i = 0; i < 5; i++) { const a = i / 2 - 1, an = a * spread, l = L(a), t = new Tube(6, 22, 10, q => (q < .86 ? mix(r0, r0 * .66, q / .86) * (1 + .13 * sin(q * 20)) : r0 * .50 * (1 - (q - .86) / .14) + .0004), null, .92); t.pts.forEach((p, j) => { const q = j / 5 * (1 + claw); p.set(cos(an) * l * q, -cup * len * q * q + (q < .95 ? r0 * .35 : 0), sin(an) * l * q) }); t.update(); parts.push(t.geometry) }
    const h = loft(pad.map(([x, y, u, d, w]) => [x * len, y * len, u * len, d * len, w * len]), 20, 4); o.toes = new T.Mesh(join([...parts, h]), pawM); o.web = new T.Mesh(web(5, len * .97, spread, cup, hollow), webM); o.add(o.toes, o.web); g.add(o); return o
  }
  const hind = [-1, 1].map(s => ({ s, leg: limb(4, 18, t => mix(.050, .0165, ss(t, 0, .80)), .0070, [.18, .15]), foot: makeFoot(.158, .48, .12, .0098, .10, .13, [[-.10, .02, .02, .02, .03], [-.05, .02, .085, .075, .095], [.08, .02, .085, .070, .125], [.26, .01, .060, .050, .150], [.42, -.01, .030, .030, .120], [.50, -.02, .008, .008, .06]]) }))
  const fore = [-1, 1].map(s => ({ s, leg: limb(4, 16, t => mix(.026, .0115, ss(t, 0, .85)), .0060, [.12, .10]), foot: makeFoot(.043, .55, .62, .0040, .26, .70, [[-.16, .02, .04, .04, .06], [-.08, .02, .15, .14, .19], [.12, 0, .14, .12, .25], [.34, -.06, .10, .09, .22], [.44, -.10, .02, .02, .10]]) }))

  // What it carries: a branch cut at the thick end, or a root of the water lily
  const branch = new T.Group(), bark = mat({ fd: bumpGLSL, f: `float n=fbm(vec3(vUv.x*5.,vL.x*60.,vL.z*60.));alb=mix(vec3(.075,.062,.045),vec3(.17,.15,.115),n);float cut_=smoothstep(.030,.018,vUv.y)*step(.5,vX.x+1.);alb=mix(alb,vec3(.52,.40,.22),cut_);N=bump(N,vW,.0016*n,1.);gl=.15;` }), twigM = mat({ f: `alb=vec3(.060,.040,.028);gl=.2;` })
  const stem = new Tube(6, 60, 12, t => mix(.0125, .0035, t) * (t < .03 ? mix(.35, 1, t / .03) : 1), bark); [[0, 0, 0], [-.17, .010, .028], [-.35, -.004, .044], [-.53, .020, .078], [-.72, .030, .088], [-.92, .062, .120]].forEach((p, i) => stem.pts[i].set(...p)); stem.update(); branch.add(stem)
  const leafG = []; for (let i = 0; i < 9; i++) {
    const t = .30 + .075 * i, a = i * 2.4, b = stem.curve.getPoint(t, V()), l = mix(.26, .12, (t - .3) / .7), tw = new Tube(3, 14, 6, k => mix(.0030, .0011, k), twigM), d = V(-.80, .5 * sin(a) + .12, .5 * cos(a)).normalize(); tw.pts[0].copy(b); tw.pts[1].copy(b).addScaledVector(d, l * .5).add(V(-.02, .010, 0)); tw.pts[2].copy(b).addScaledVector(d, l).add(V(-.05, .012, 0)); tw.update(); branch.add(tw)
    for (let j = 0; j < 5; j++) { const f = new T.PlaneGeometry(1, 1, 6, 4), q = f.attributes.position, L = R(.040, .062); for (let k = 0; k < q.count; k++) { const u = q.getX(k) + .5, v = q.getY(k) * 2, w = .36 * L * Math.pow(sin(PI * min(1, .04 + u * .95)), .72); q.setXYZ(k, u * L, .10 * L * v * v - .16 * L * u * u, v * w) } const m = new T.Matrix4().makeRotationFromEuler(new T.Euler(R(-.7, .7), PI + R(-1.0, 1.0), R(-.4, .4), 'YZX')).setPosition(tw.curve.getPoint(.28 + .18 * j, V())); f.applyMatrix4(m); f.computeVertexNormals(); leafG.push(f) }
  }
  const leafU = { uLeaf: { value: V(.050, .092, .018) } }, leaves = new T.Mesh(join(leafG), mat({ uniforms: leafU, fd: 'uniform vec3 uLeaf;', vd: '', v: `vec3 q=p;q.y+=.006*sin(uTime*5.+p.x*30.);P=(M*vec4(q,1.)).xyz;`, f: `float r=abs(vUv.y-.5);alb=uLeaf*(.75+.5*fbm(vL*60.));alb=mix(alb,uLeaf*1.7,smoothstep(.05,.01,r)*.5);tr=uLeaf*.55;gl=.25;` })); branch.add(leaves)
  branch.position.set(.386 - HX, -.046, 0); head.add(branch); branch.visible = false
  const root = new Tube(6, 48, 16, t => (.0165 + .0016 * sin(t * 31) + .0012 * sin(t * 53 + 1)) * (t < .08 ? .45 + .55 * Math.sqrt(t / .08) : t > .88 ? .25 + .75 * Math.sqrt((1 - t) / .12) : 1), mat({ fd: bumpGLSL, f: `vec2 h=vec2(vUv.x*5.,vUv.y*11.);h.x+=.5*mod(floor(h.y),2.);float n=fbm(vL*55.),d=length((fract(h)-.5)*vec2(1.,1.5))+.25*(n-.5),sc=smoothstep(.30,.20,d);alb=mix(vec3(.095,.062,.034),vec3(.045,.030,.018),sc)*(.55+.9*n);N=bump(N,vW,.0022*n-.0016*sc,1.);gl=.15;` })); [[.010, -.004, -.115], [.012, .002, -.060], [0, 0, 0], [-.008, -.007, .055], [-.004, -.002, .105], [-.022, .010, .150]].forEach((p, i) => root.pts[i].set(...p));
  for (let i = 0; i < 11; i++) { const b = root.curve.getPoint(.10 + .078 * i, V()), l = R(.035, .085), k = new Tube(4, 10, 5, t => mix(.0013, .0004, t), twigM), a = R(-.7, .7); k.pts.forEach((p, j) => p.set(b.x - l * j / 3 * .8, b.y - .012 - l * (j / 3) ** 1.4 * .55, b.z + a * l * j / 3)); k.update(); root.add(k) }
  root.update(); root.position.set(.398 - HX, -.046, 0); head.add(root); root.visible = false

  onLayers(g, 0, 1); fur.layers.enable(2); tail.layers.enable(2); g.visible = false
  const o = { L: .55, group: g, hidden: true, pos: V(9, -1, -3), yaw: 0, pitch: 0, roll: 0, v: 0, w: 0, pv: 0, m: 'away', t: 0, stroke: 0, air: 1, plan: [], n: 0, hp: 0, hy: 0, wag: 0, tp: 0, tw: 0, arch: 0, dig: 0, top: 0, fold: 1, kick: 0, scareT: 0, rear: { L: .5, pos: V(0, 50, 0), hidden: true } }

  // Routes. Each one starts beyond one edge of the view and ends beyond the other.
  const routes = {
    cross: s => [['swim', V(s * .75, -1.10, -1.72)], ['swim', V(-s * .10, -1.32, -1.58)], ['swim', V(-s * .9, -1.02, -1.85)]],
    carry: s => [['swim', V(s * .7, -.92, -1.80)], ['swim', V(-s * .25, -1.06, -1.62)], ['swim', V(-s * 1.0, -1.12, -1.95)]],
    dig: s => { const x = W.here.nest ? .85 : s * .42; return [['swim', V(x + s * .8, -1.35, -2.45)], ['swim', V(x, 0, -2.72)], ['dig', R(7, 10)], ['swim', V(x - s * .95, -1.15, -1.95)]] },
    surface: s => [['float', V(s * .30, 0, -1.72)], ['dive'], ['swim', V(-s * .50, -1.05, -1.72)]],
    slap: s => [['float', V(s * .22, 0, -1.78)], ['slap'], ['swim', V(-s * .45, -1.1, -1.8)]]
  }
  // What is likely in each season: branches for the winter store in autumn, food from the store under the ice.
  const season = () => W.iced ? { carry: .6, cross: .25, dig: .15 } : W.autumn ? { carry: .6, surface: .15, dig: .15, cross: .1 } : { surface: .30, dig: .30, cross: .25, carry: .11, slap: .04 }
  const choose = () => { let r = Math.random(); for (const [k, p] of Object.entries(season())) if ((r -= p) < 0) return k; return 'cross' }
  const next = () => { const a = o.plan.shift(); o.t = 0; if (!a) { o.m = 'leave'; return } o.m = a[0]; if (a[1]?.isVector3) o.to = a[1]; else o.T = a[1] }
  const begin = kind => {
    const L = W.loon, s = o.due ? o.s : kind === 'dig' && W.here.nest ? 1 : L.hidden ? Math.random() < .5 ? 1 : -1 : L.pos.x > 0 ? -1 : 1, plan = routes[kind](s), z = plan[0][1].z - .12, up = plan[0][0] === 'float'
    o.s = s; if (!L.hidden && (L.m !== 'leave' || cos(L.yaw) * s > -.2 || hypot(L.pos.x - s * W.edge(z, .55), L.pos.z - z) < 2.6)) { L.makeWay(s * 9); return false } // it does not come while a loon is here
    o.kind = kind; o.plan = plan; o.pos.set(s * W.edge(z, .55), up ? -.075 : plan[0][1].y - .05, z); o.yaw = s > 0 ? PI : 0; o.pitch = o.roll = o.w = o.pv = 0; o.v = .5; o.air = up ? 1 : .45; o.top = up ? 1 : 0; o.fast = 0; o.hidden = false; g.visible = true
    branch.visible = kind === 'carry'; branch.scale.z = s > 0 ? -1 : 1; leaves.visible = W.leafy; leafU.uLeaf.value.set(...(W.autumn ? [.20, .125, .020] : [.050, .092, .018])); root.visible = false; next(); return true
  }
  const away = () => { o.due = null; o.m = 'away'; o.hidden = true; g.visible = false; o.pos.set(9, -1, -3) }
  o.away = away
  o.call = kind => { if (o.m !== 'away' || o.due) return; const k = Object.keys(season()); kind ||= k[o.n++ % k.length]; if (!begin(kind)) o.due = kind }
  // A loon is called: the beaver ends what it does and swims away.
  o.makeWay = () => { o.due = null; if (o.m === 'float') { o.plan = [['dive']]; next() } else if (o.m === 'swim' || o.m === 'dig') { o.plan = []; next() } else if (o.m === 'dive' || o.m === 'slap') o.plan = [] }
  // A sudden move of the pointer: it slaps the water with its tail and dives, or it hurries away.
  o.startle = () => { if (o.m === 'float') { o.plan = [['swim', V(-o.s * .45, -1.1, -1.8)]]; o.m = 'slap'; o.t = 0; o.fast = 1 } else if (!['away', 'slap', 'dive', 'leave'].includes(o.m)) { o.fast = 1; o.plan = []; next() } }

  const fr = V(), ang = new T.Vector2()
  const at = (x, y, z, out) => { const k = clamp((x - X0) / (X1 - X0), 0, 1) * (N - 1), i = min(N - 2, k | 0), w = k - i, a = mix(A[i].x, A[i + 1].x, w), b = mix(A[i].y, A[i + 1].y, w), ex = -y * sin(a), ey = y * cos(a); return out.set(ex * cos(b) + z * sin(b), ey, -ex * sin(b) + z * cos(b)).add(fr.copy(P[i]).lerp(P[i + 1], w)) }
  function spine(th, ph) { // integrate the bend from the middle to both ends
    const h = (X1 - X0) / (N - 1), mid = Math.round(-X0 / h), dir = i => { const a = A[i].x, b = A[i].y; return fr.set(cos(a) * cos(b), sin(a), -cos(a) * sin(b)) }
    for (let i = 0; i < N; i++) { const x = X0 + i * h; A[i].set(th(x), ph(x)) } P[mid].set(X0 + mid * h, 0, 0)
    for (let i = mid + 1; i < N; i++) P[i].copy(P[i - 1]).addScaledVector(dir(i).add(dir(i - 1).clone()).normalize(), h); for (let i = mid - 1; i >= 0; i--) P[i].copy(P[i + 1]).addScaledVector(dir(i).add(dir(i + 1).clone()).normalize(), -h)
  }

  o.step = dt => {
    // One visit in about three hours at night and at dusk, one in about ten hours by day. No memory: a reload changes nothing.
    if (o.m === 'away') { if (o.due) { if (!begin(o.due)) return; o.due = null } else if (!(W.loon.hidden && Math.random() < dt / 3600 * mix(1 / 10, 1 / 3, ss(W.dark, .3, .7)) * (W.iced ? .5 : 1) && begin(choose()))) return }
    o.t += dt; let tgt = null, go = .64, pit = null, freq = 1.05, hp = 0, hy = 0, tp = 0, dig = 0, top = 0, turn = .95, tau = .35
    if (o.fast) { go = 1.25; freq = 2.1; turn = 1.8 }
    if (o.m === 'float') { top = 1; go = o.fast ? .9 : .46; freq = 1.25; tgt = o.to; pit = .02; hp = .26; tp = .04; if ((o.pos.x - o.to.x) * o.s < 0) next() }
    else if (o.m === 'slap') { top = 1; go = .3; pit = .02; hp = .2; tp = o.t < .42 ? 1.25 * ss(o.t, 0, .34) : -.45; tau = .05; if (o.t > .47 && !o.hit) { o.hit = 1; const q = at(-.66, 0, 0, t1).applyMatrix4(body.matrixWorld); rippleAt(q.x, q.z, 5); rippleAt(q.x + .1, q.z - .05, 3); for (let i = 0; i < 110; i++) { const y = R(); W.fx.add(V(q.x + R(-.16, .16), -.03 - .34 * y * y, q.z + R(-.10, .10)), V(R(-.3, .3), R(-1.3, -.2), R(-.2, .2)), .0062 * R(.3, 1.5), 12, 0) } W.scare(V(q.x, -.1, q.z), 1.9) } if (o.t > .62) { o.hit = 0; o.m = 'dive'; o.t = 0; o.fast = 1 } }
    else if (o.m === 'dive') { go = o.fast ? 1.3 : .85; freq = 1.7; pit = -.95 * (1 - .35 * ss(o.t, .9, 1.5)); hp = -.35 * (1 - ss(o.t, .5, 1.2)); tp = .25 * (1 - ss(o.t, .3, 1)); if (!o.dove) { o.dove = 1; rippleAt(o.pos.x, o.pos.z, 2.6); W.fx.bubbles(V(o.pos.x, -.08, o.pos.z), 34, .15, .005) } if (o.t > 1.5) { o.dove = 0; next() } }
    else if (o.m === 'swim') { tgt = o.to; if (o.plan[0]?.[0] === 'dig') { tgt.y = floorY(tgt.x, tgt.z) + .30; if (o.pos.distanceTo(tgt) < .45) go = .34 } if (o.pos.distanceTo(tgt) < .24 || (o.pos.x - tgt.x) * o.s < -.05 || o.t > 14) next() }
    else if (o.m === 'dig') { go = 0; dig = 1; freq = .55; pit = -.52; hp = -.34 + .07 * sin(o.t * 5.2); hy = .22 * sin(o.t * 1.7); tp = .20; const q = at(.43, -.02, 0, t1).applyMatrix4(body.matrixWorld), f = floorY(q.x, q.z); o.pos.y += clamp(f + .012 - q.y, -.4, .4) * ease(dt, .5)
      if (o.t > .8 && R() < dt * 13) W.fx.silt(V(q.x + R(-.08, .08), f + .02, q.z + R(-.05, .08)), 1, .095); if (R() < dt * 1.2) W.fx.bubbles(q, 2, .02, .002); if (o.t > o.T - 1.2 && !root.visible && !branch.visible) { root.visible = true; W.fx.silt(V(q.x, f + .02, q.z), 7, .07) } if (o.t > o.T) next() }
    else { tgt = t3.set(-o.s * W.edge(-2.3, 1.6), o.kind === 'dig' ? -.8 : -1.0, -2.3).clone(); if (abs(o.pos.x) > W.edge(o.pos.z, .95) || o.t > 25) return away() }

    let yawT = o.yaw, pT = pit ?? 0; if (tgt) { t1.copy(tgt).sub(o.pos); yawT = atan2(-t1.z, t1.x); if (pit === null) pT = clamp(asin(clamp(t1.y / max(.05, t1.length()), -1, 1)), -.7, .6) }
    if (!dig) { const [y, p] = W.room.steer(o, yawT, pT, 1.5, top || o.m === 'dive' ? 0 : .75); yawT = y; if (pit === null) pT = clamp(p, -.7, .6) }
    const wT = clamp(wrap(yawT - o.yaw) * 1.7, -turn, turn); o.w += (wT - o.w) * ease(dt, .35); o.yaw += o.w * dt; o.pv += ((pT - o.pitch) * 3 - o.pv) * ease(dt, .18); o.pitch += o.pv * dt; o.roll += (clamp(-o.w * .30, -.45, .45) * (1 - top) - o.roll) * ease(dt, .4)
    // A push with the feet, then a glide
    const alt = top || o.fast ? 1 : 0; o.alt = mix(o.alt ?? alt, alt, ease(dt, .3)); o.stroke += freq * dt; const ph = o.stroke % 1, push = ph < .36 ? sin(ph / .36 * PI) : 0
    o.v += (go * (o.alt > .5 ? 1 : .72 + 1.15 * push) - o.v) * ease(dt, .24); dirOf(o.yaw, o.pitch, t2); o.pos.addScaledVector(t2, o.v * dt)
    o.top += (top - o.top) * ease(dt, .2); if (top) o.pos.y += (-.075 + .005 * sin(o.t * 2.1) - o.pos.y) * ease(dt, .3); else { dig ? solid(o.pos, .08, t3, .02) : solidBody(o.pos, t2, -.62, .30, .15, t3, o.m === 'dive' ? -.12 : .02); o.pos.addScaledVector(t3, min(1, dt * 5)) }

    // The body bends into the turn; the tail steers and moves a little with each push.
    const E = (k, v, t) => o[k] += (v - o[k]) * ease(dt, t); E('hp', hp + clamp(o.pv * .25, -.3, .3), .25); E('hy', hy + clamp(o.w * .35, -.4, .4) + (dig ? 0 : .07 * sin(o.t * 1.1 + o.s)), .3); E('tp', tp + clamp(o.pv * .5, -.4, .4) , min(tau, .12)); E('wag', top || dig ? .03 : .17 * min(1, o.v / .6), .5); E('tw', clamp(-o.w * .55, -.6, .6), .25); E('arch', (top ? .06 : .13) + (1 - o.alt) * .13 * push + dig * .26, .15); E('dig', dig, .4)
    spine(x => x > 0 ? o.hp * ss(x, .08, .25) : o.arch * ss(-x, .02, .40) - o.tp * ss(-x, .44, .60) + .22 * o.tp * ss(-x, .60, .82) + o.wag * ss(-x, .40, .74) * sin(o.stroke * 2 * PI + .4 - 5 * (-x - .42)), x => x > 0 ? o.hy * ss(x, .06, .25) : o.tw * .55 * ss(-x, 0, .42) + o.tw * ss(-x, .45, .80))
    const seat = ride(o, -.34, .30, .11); place(body, seat, o.yaw, o.pitch + o.tilt, o.roll + o.heel * .7); at(HX, 0, 0, head.position); const k = (HX - X0) / (X1 - X0) * (N - 1) | 0; head.rotation.set(0, A[k].y, A[k].x, 'YZX'); body.updateMatrixWorld()

    const set = (p, x, y, z) => at(x, y, z, p).applyMatrix4(body.matrixWorld), Q = (f, x, yaw, pitch, roll) => { const k = clamp((x - X0) / (X1 - X0), 0, 1) * (N - 1) | 0; f.quaternion.copy(body.quaternion).multiply(q1.setFromEuler(eu.set(0, A[k].y, A[k].x, 'YZX'))).multiply(q1.setFromEuler(eu.set(roll, yaw, pitch, 'YZX'))) }
    for (const { s, leg, foot } of hind) {
      // Power: the open foot sweeps from beside the belly to behind the body. Recovery: folded, close to the body.
      const p = (o.stroke + (s > 0 ? .5 * o.alt : 0)) % 1, pw = p < .36, u = pw ? p / .36 : p < .58 ? 1 : 1 - ss(p, .58, 1), q = pw ? .5 - .5 * cos(u * PI) : u, sw = dig ? .35 : 1, qq = mix(.55, q, sw), open = pw ? 1 : p < .58 ? .62 : .34, out = pw ? sin(u * PI) : 0
      const ax = mix(-.225, -.475, qq), ay = mix(-.150, -.070, qq) - .030 * o.top * (1 - qq), az = s * (mix(.100, .092, qq) + .042 * out)
      set(leg.pts[0], -.265, -.030, s * .058); set(leg.pts[1], mix(-.232, -.305, qq), mix(-.078, -.062, qq), s * .080); set(leg.pts[2], mix(-.232, -.385, qq), mix(-.118, -.072, qq), s * (.096 + .02 * out)); set(leg.pts[3], ax, ay, az); leg.up.set(0, 1, 0).applyQuaternion(body.quaternion); leg.update()
      foot.position.copy(leg.pts[3]); Q(foot, ax, PI + s * .16, mix(pw ? -1.35 : -.70, .06, qq), s * (pw ? .20 : .55)); foot.scale.set(1, 1, open); E('kick', push, .1)
    }
    for (const { s, leg, foot } of fore) {
      const d = o.dig, w = .5 + .5 * sin(o.t * 12 + (s > 0 ? PI : 0)), hold = root.visible && !dig ? 1 : 0
      const px = mix(mix(.238, .30, hold), mix(.31, .40, w), d), py = mix(mix(-.099, -.094, hold), mix(-.150, -.100, w), d), pz = s * mix(mix(.029, .042, hold), .038, d)
      set(leg.pts[0], .075, -.045, s * .062); set(leg.pts[1], mix(.105, .12, d), mix(-.070, -.100, d), s * .072); set(leg.pts[2], mix(.180, .22, d), mix(-.092, -.138, d), s * mix(.056, .058, d)); set(leg.pts[3], px, py, pz); leg.update()
      foot.position.copy(leg.pts[3]); Q(foot, px, s * .15, mix(-.10, -.9, d), 0); foot.scale.set(1, 1, mix(.62, 1, d))
    }
    o.rear.pos.copy(set(t3, -.38, 0, 0)); o.rear.hidden = false

    // Air leaves the fur in fine bubbles, most of them right after a dive.
    if (top) o.air = 1; else { o.air = max(.05, o.air - dt * .055); if (R() < dt * (2 + 34 * o.air * o.air)) { set(t1, R(-.42, .30), R(.05, .10), R(-.09, .09)); W.fx.add(t1, V(t2.x * .15, .1, t2.z * .15), R(.0009, .0030), 9, 0) } if (o.t % 5.5 < dt && o.m !== 'dig') W.fx.bubbles(set(t1, .43, 0, 0), 5, .012, .003) }
    uni.uAir.value = o.air; uni.uPh.value.x = (uni.uPh.value.x + dt * (4 + 9 * o.v)) % (2 * PI); uni.uPh.value.y = .0010 + .0022 * o.kick; if (top && R() < dt * 2.2) rippleAt(o.pos.x + t2.x * R(-.4, .35), o.pos.z, .9)
  }
  const q1 = new T.Quaternion(), eu = new T.Euler()
  return o
}
