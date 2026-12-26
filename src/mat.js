import * as T from 'three'
import { U, glsl, dryGLSL, Paint } from './water.js'

// One lighting model for every surface under water. Each caller supplies the shape and the colour.
export function mat({ v = '', vd = '', f = '', fd = '', post = '', uniforms = {}, side = T.DoubleSide, transparent = false, a2c = false, depthWrite = true, solid = false, bulk = false, ...rest }) {
  return new Paint({ top: 12,
    uniforms: { ...U, ...uniforms }, side, transparent, alphaToCoverage: a2c, depthWrite, ...rest,
    vertexShader: glsl + `
      varying vec3 vW,vN,vL;varying vec2 vUv;varying vec4 vX;
      ${vd}
      // Plants give way to passing animals.
      vec3 push(vec3 p){vec3 o=vec3(0.);for(int i=0;i<10;i++){vec3 d=p-uOcc[i].xyz;float r=uOcc[i].w*1.5,h=length(d);o+=d/max(h,.02)*max(0.,r-h)*.55;}return o;}
      void main(){
        vec3 p=position,n=normal;vUv=uv;vX=vec4(0.);vL=position;
        mat4 M=modelMatrix;
        #ifdef USE_INSTANCING
          M=modelMatrix*instanceMatrix;
        #endif
        vec3 P,N;
        P=(M*vec4(p,1.)).xyz;N=mat3(M)*n;
        {${v}}
        vW=P;vN=N;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
      }`,
    fragmentShader: glsl + dryGLSL + `
      varying vec3 vW,vN,vL;varying vec2 vUv;varying vec4 vX;
      ${fd}
      void main(){
        cut(vW);
        vec3 N=normalize(vN),V=normalize(cameraPosition-vW);
        ${solid ? 'if(uMir>.5&&uMir<1.5&&dot(N,V)<0.)discard;' : ''} // no view into a floating body from above
        ${bulk ? (bulk === 2 ? 'if(!gl_FrontFacing&&dot(N,V)<0.)N=-N;' : '') + 'N=normalize(N+V*max(0.,.04-dot(N,V)));' : 'if(dot(N,V)<0.)N=-N;'} // round bodies: no flip of the light at the edge; 2 = open at the ends
        vec3 alb=vec3(.2),tr=vec3(0.);float gl=.1,sil=0.,ao=1.,alpha=1.,cov=1.;
        ${f}
        if(uMir>3.5){if(alpha<.5||cov<.18||uMir>4.5&&vW.y<.0)discard;gl_FragColor=vec4(dry(vW,N,V,alb,gl,sil,tr,ao),1.);return;} // seen from the air, or its mirror image on the water
        vec3 c=lit(vW,N,V,alb,gl,sil,tr,ao);
        ${post}
        c=fog(c,vW);if(cov<1.)c=mix(far(cameraPosition,-V),c,max(cov,0.)); // a thread thinner than a pixel lets the water behind it through
        gl_FragColor=vec4(c,alpha);
      }`
  })
}

// Bend the normal by the slope of a height function sampled in world space.
export const bumpGLSL = `
vec3 bump(vec3 N,vec3 P,float h,float k){
  vec3 dx=dFdx(P),dy=dFdy(P);float hx=dFdx(h),hy=dFdy(h);
  vec3 r1=cross(dy,N),r2=cross(N,dx);float det=dot(dx,r1);
  vec3 g=sign(det)*(hx*r1+hy*r2);
  return normalize(abs(det)*N-k*g);
}`

export const instanced = (geo, material, list, layers = [0, 1]) => {
  const m = new T.InstancedMesh(geo, material, list.length), o = new T.Object3D()
  list.forEach((d, i) => { o.position.set(...d.p); o.rotation.set(...(d.r || [0, 0, 0]), 'YXZ'); o.scale.set(...(Array.isArray(d.s) ? d.s : [d.s ?? 1, d.s ?? 1, d.s ?? 1])); o.updateMatrix(); m.setMatrixAt(i, o.matrix) })
  m.frustumCulled = false; m.layers.disableAll(); layers.forEach(l => m.layers.enable(l))
  return m
}
export const attr = (geo, name, size, arr) => geo.setAttribute(name, new T.InstancedBufferAttribute(new Float32Array(arr), size))
export const onLayers = (m, ...l) => { m.traverse(o => { o.layers.disableAll(); l.forEach(k => o.layers.enable(k)); o.frustumCulled = false }); return m }

// Join indexed geometries that carry the same attributes.
export function join(list) {
  const out = new T.BufferGeometry(), names = Object.keys(list[0].attributes), idx = []; let base = 0
  for (const n of names) {
    const size = list[0].attributes[n].itemSize, all = new Float32Array(list.reduce((s, g) => s + g.attributes[n].count * size, 0)); let k = 0
    for (const g of list) { all.set(g.attributes[n].array, k); k += g.attributes[n].array.length }
    out.setAttribute(n, new T.BufferAttribute(all, size))
  }
  for (const g of list) { for (const i of g.index.array) idx.push(i + base); base += g.attributes.position.count }
  out.setIndex(idx); return out
}
