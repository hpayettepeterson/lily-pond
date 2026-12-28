(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var fp=0,ju=1,dp=2;var Qu=1,pp=2,cs=3,Wi=0,cn=1,Pt=2,Ns=0,wr=1,Pr=2,ef=3,tf=4,hs=5,sr=100,mp=101,gp=102,vp=103,xp=104,yp=200,Fs=201,_p=202,bp=203,_o=204,ss=205,wp=206,Mp=207,Sp=208,Tp=209,Ap=210,Ep=211,Cp=212,Rp=213,Pp=214,Tc=0,Ac=1,Ec=2,Mr=3,Cc=4,Rc=5,Pc=6,Lc=7,nf=0,Lp=1,Ip=2,qi=0,Dp=1,Np=2,Fp=3,Up=4,zp=5,kp=6,Bp=7;var sf=300,Lr=301,Ir=302,Ic=303,Dc=304,Ka=306,An=1e3,ns=1001,Ql=1002,Yn=1003,Op=1004;var ja=1005;var At=1006,Nc=1007;var Ut=1008;var Ti=1009,rf=1010,of=1011,Io=1012,Fc=1013,us=1014,mi=1015,En=1016,Uc=1017,zc=1018,Do=1020,af=35902,lf=35899,cf=1021,hf=1022,sn=1023,bo=1026,No=1027,Fo=1028,kc=1029,uf=1030,Bc=1031;var Oc=1033,Qa=33776,el=33777,tl=33778,nl=33779,Vc=35840,Gc=35841,Hc=35842,Wc=35843,qc=36196,Xc=37492,Yc=37496,$c=37808,Zc=37809,Jc=37810,Kc=37811,jc=37812,Qc=37813,eh=37814,th=37815,nh=37816,ih=37817,sh=37818,rh=37819,oh=37820,ah=37821,lh=36492,ch=36494,hh=36495,uh=36283,fh=36284,dh=36285,ph=36286;var Sa=2300,ec=2301,jl=2302,Vu=2400,Gu=2401,Hu=2402;var Vp=3200,Gp=3201;var Hp=0,Wp=1,Xi="",ui="srgb",Ps="srgb-linear",Ta="linear",St="srgb";var br=7680;var Wu=519,qp=512,Xp=513,Yp=514,ff=515,$p=516,Zp=517,Jp=518,Kp=519,tc=35044,fs=35048;var df="300 es",Hi=2e3,Aa=2001;var Ls=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kd=1234567,_a=Math.PI/180,wo=180/Math.PI;function is(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[t&63|128]+Ln[t>>8&255]+"-"+Ln[t>>16&255]+Ln[t>>24&255]+Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function pf(i,e){return(i%e+e)%e}function L1(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function I1(i,e,t){return i!==e?(t-i)/(e-i):0}function ba(i,e,t){return(1-t)*i+t*e}function D1(i,e,t,n){return ba(i,e,1-Math.exp(-t*n))}function N1(i,e=1){return e-Math.abs(pf(i,e*2)-e)}function F1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function U1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function z1(i,e){return i+Math.floor(Math.random()*(e-i+1))}function k1(i,e){return i+Math.random()*(e-i)}function B1(i){return i*(.5-Math.random())}function O1(i){i!==void 0&&(kd=i);let e=kd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function V1(i){return i*_a}function G1(i){return i*wo}function H1(i){return(i&i-1)===0&&i!==0}function W1(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function q1(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function X1(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),h=o(t/2),l=r((e+n)/2),d=o((e+n)/2),u=r((e-n)/2),m=o((e-n)/2),c=r((n-e)/2),v=o((n-e)/2);switch(s){case"XYX":i.set(a*d,h*u,h*m,a*l);break;case"YZY":i.set(h*m,a*d,h*u,a*l);break;case"ZXZ":i.set(h*u,h*m,a*d,a*l);break;case"XZX":i.set(a*d,h*v,h*c,a*l);break;case"YXY":i.set(h*c,a*d,h*v,a*l);break;case"ZYZ":i.set(h*v,h*c,a*d,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Gi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Mt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Vn={DEG2RAD:_a,RAD2DEG:wo,generateUUID:is,clamp:ht,euclideanModulo:pf,mapLinear:L1,inverseLerp:I1,lerp:ba,damp:D1,pingpong:N1,smoothstep:F1,smootherstep:U1,randInt:z1,randFloat:k1,randFloatSpread:B1,seededRandom:O1,degToRad:V1,radToDeg:G1,isPowerOfTwo:H1,ceilPowerOfTwo:W1,floorPowerOfTwo:q1,setQuaternionFromProperEuler:X1,normalize:Mt,denormalize:Gi},Ne=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},On=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let h=n[s+0],l=n[s+1],d=n[s+2],u=n[s+3],m=r[o+0],c=r[o+1],v=r[o+2],p=r[o+3];if(a===0){e[t+0]=h,e[t+1]=l,e[t+2]=d,e[t+3]=u;return}if(a===1){e[t+0]=m,e[t+1]=c,e[t+2]=v,e[t+3]=p;return}if(u!==p||h!==m||l!==c||d!==v){let g=1-a,f=h*m+l*c+d*v+u*p,x=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){let A=Math.sqrt(_),S=Math.atan2(A,f*x);g=Math.sin(g*S)/A,a=Math.sin(a*S)/A}let y=a*x;if(h=h*g+m*y,l=l*g+c*y,d=d*g+v*y,u=u*g+p*y,g===1-a){let A=1/Math.sqrt(h*h+l*l+d*d+u*u);h*=A,l*=A,d*=A,u*=A}}e[t]=h,e[t+1]=l,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],h=n[s+1],l=n[s+2],d=n[s+3],u=r[o],m=r[o+1],c=r[o+2],v=r[o+3];return e[t]=a*v+d*u+h*c-l*m,e[t+1]=h*v+d*m+l*u-a*c,e[t+2]=l*v+d*c+a*m-h*u,e[t+3]=d*v-a*u-h*m-l*c,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,h=Math.sin,l=a(n/2),d=a(s/2),u=a(r/2),m=h(n/2),c=h(s/2),v=h(r/2);switch(o){case"XYZ":this._x=m*d*u+l*c*v,this._y=l*c*u-m*d*v,this._z=l*d*v+m*c*u,this._w=l*d*u-m*c*v;break;case"YXZ":this._x=m*d*u+l*c*v,this._y=l*c*u-m*d*v,this._z=l*d*v-m*c*u,this._w=l*d*u+m*c*v;break;case"ZXY":this._x=m*d*u-l*c*v,this._y=l*c*u+m*d*v,this._z=l*d*v+m*c*u,this._w=l*d*u-m*c*v;break;case"ZYX":this._x=m*d*u-l*c*v,this._y=l*c*u+m*d*v,this._z=l*d*v-m*c*u,this._w=l*d*u+m*c*v;break;case"YZX":this._x=m*d*u+l*c*v,this._y=l*c*u+m*d*v,this._z=l*d*v-m*c*u,this._w=l*d*u-m*c*v;break;case"XZY":this._x=m*d*u-l*c*v,this._y=l*c*u-m*d*v,this._z=l*d*v+m*c*u,this._w=l*d*u+m*c*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],h=t[9],l=t[2],d=t[6],u=t[10],m=n+a+u;if(m>0){let c=.5/Math.sqrt(m+1);this._w=.25/c,this._x=(d-h)*c,this._y=(r-l)*c,this._z=(o-s)*c}else if(n>a&&n>u){let c=2*Math.sqrt(1+n-a-u);this._w=(d-h)/c,this._x=.25*c,this._y=(s+o)/c,this._z=(r+l)/c}else if(a>u){let c=2*Math.sqrt(1+a-n-u);this._w=(r-l)/c,this._x=(s+o)/c,this._y=.25*c,this._z=(h+d)/c}else{let c=2*Math.sqrt(1+u-n-a);this._w=(o-s)/c,this._x=(r+l)/c,this._y=(h+d)/c,this._z=.25*c}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,h=t._y,l=t._z,d=t._w;return this._x=n*d+o*a+s*l-r*h,this._y=s*d+o*h+r*a-n*l,this._z=r*d+o*l+n*h-s*a,this._w=o*d-n*a-s*h-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let h=1-a*a;if(h<=Number.EPSILON){let c=1-t;return this._w=c*o+t*this._w,this._x=c*n+t*this._x,this._y=c*s+t*this._y,this._z=c*r+t*this._z,this.normalize(),this}let l=Math.sqrt(h),d=Math.atan2(l,a),u=Math.sin((1-t)*d)/l,m=Math.sin(t*d)/l;return this._w=o*u+this._w*m,this._x=n*u+this._x*m,this._y=s*u+this._y*m,this._z=r*u+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,h=e.w,l=2*(o*s-a*n),d=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+h*l+o*u-a*d,this.y=n+h*d+a*l-r*u,this.z=s+h*u+r*d-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,h=t.z;return this.x=s*h-r*a,this.y=r*o-n*h,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return vu.copy(this).projectOnVector(e),this.sub(vu)}reflect(e){return this.sub(vu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vu=new W,Bd=new On,st=class i{constructor(e,t,n,s,r,o,a,h,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,h,l)}set(e,t,n,s,r,o,a,h,l){let d=this.elements;return d[0]=e,d[1]=s,d[2]=a,d[3]=t,d[4]=r,d[5]=h,d[6]=n,d[7]=o,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],h=n[6],l=n[1],d=n[4],u=n[7],m=n[2],c=n[5],v=n[8],p=s[0],g=s[3],f=s[6],x=s[1],_=s[4],y=s[7],A=s[2],S=s[5],R=s[8];return r[0]=o*p+a*x+h*A,r[3]=o*g+a*_+h*S,r[6]=o*f+a*y+h*R,r[1]=l*p+d*x+u*A,r[4]=l*g+d*_+u*S,r[7]=l*f+d*y+u*R,r[2]=m*p+c*x+v*A,r[5]=m*g+c*_+v*S,r[8]=m*f+c*y+v*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],l=e[7],d=e[8];return t*o*d-t*a*l-n*r*d+n*a*h+s*r*l-s*o*h}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],l=e[7],d=e[8],u=d*o-a*l,m=a*h-d*r,c=l*r-o*h,v=t*u+n*m+s*c;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/v;return e[0]=u*p,e[1]=(s*l-d*n)*p,e[2]=(a*n-s*o)*p,e[3]=m*p,e[4]=(d*t-s*h)*p,e[5]=(s*r-a*t)*p,e[6]=c*p,e[7]=(n*h-l*t)*p,e[8]=(o*t-n*r)*p,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let h=Math.cos(r),l=Math.sin(r);return this.set(n*h,n*l,-n*(h*o+l*a)+o+e,-s*l,s*h,-s*(-l*o+h*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(xu.makeScale(e,t)),this}rotate(e){return this.premultiply(xu.makeRotation(-e)),this}translate(e,t){return this.premultiply(xu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xu=new st;function mf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ea(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jp(){let i=Ea("canvas");return i.style.display="block",i}var Od={};function Mo(i){i in Od||(Od[i]=!0,console.warn(i))}function Qp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Vd=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gd=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Y1(){let i={enabled:!0,workingColorSpace:Ps,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===St&&(s.r=Rs(s.r),s.g=Rs(s.g),s.b=Rs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===St&&(s.r=xo(s.r),s.g=xo(s.g),s.b=xo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xi?Ta:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Mo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Mo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ps]:{primaries:e,whitePoint:n,transfer:Ta,toXYZ:Vd,fromXYZ:Gd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ui},outputColorSpaceConfig:{drawingBufferColorSpace:ui}},[ui]:{primaries:e,whitePoint:n,transfer:St,toXYZ:Vd,fromXYZ:Gd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ui}}}),i}var mt=Y1();function Rs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var so,nc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{so===void 0&&(so=Ea("canvas")),so.width=e.width,so.height=e.height;let s=so.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=so}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ea("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Rs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Rs(t[n]/255)*255):t[n]=Rs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$1=0,So=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$1++}),this.uuid=is(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(yu(s[o].image)):r.push(yu(s[o]))}else r=yu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function yu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?nc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Z1=0,_u=new W,$n=class i extends Ls{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ns,s=ns,r=At,o=Ut,a=sn,h=Ti,l=i.DEFAULT_ANISOTROPY,d=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Z1++}),this.uuid=is(),this.name="",this.source=new So(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=h,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(_u).x}get height(){return this.source.getSize(_u).y}get depth(){return this.source.getSize(_u).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case An:e.x=e.x-Math.floor(e.x);break;case ns:e.x=e.x<0?0:1;break;case Ql:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case An:e.y=e.y-Math.floor(e.y);break;case ns:e.y=e.y<0?0:1;break;case Ql:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=sf;$n.DEFAULT_ANISOTROPY=1;var _t=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,h=e.elements,l=h[0],d=h[4],u=h[8],m=h[1],c=h[5],v=h[9],p=h[2],g=h[6],f=h[10];if(Math.abs(d-m)<.01&&Math.abs(u-p)<.01&&Math.abs(v-g)<.01){if(Math.abs(d+m)<.1&&Math.abs(u+p)<.1&&Math.abs(v+g)<.1&&Math.abs(l+c+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,y=(c+1)/2,A=(f+1)/2,S=(d+m)/4,R=(u+p)/4,b=(v+g)/4;return _>y&&_>A?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=S/n,r=R/n):y>A?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=b/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=R/r,s=b/r),this.set(n,s,r,t),this}let x=Math.sqrt((g-v)*(g-v)+(u-p)*(u-p)+(m-d)*(m-d));return Math.abs(x)<.001&&(x=1),this.x=(g-v)/x,this.y=(u-p)/x,this.z=(m-d)/x,this.w=Math.acos((l+c+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ic=class extends Ls{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:At,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new $n(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:At,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new So(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Et=class extends ic{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ca=class extends $n{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Yn,this.minFilter=Yn,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var To=class extends $n{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Yn,this.minFilter=Yn,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rs=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Bi):Bi.fromBufferAttribute(r,o),Bi.applyMatrix4(e.matrixWorld),this.expandByPoint(Bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Cl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Cl.copy(n.boundingBox)),Cl.applyMatrix4(e.matrixWorld),this.union(Cl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bi),Bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(da),Rl.subVectors(this.max,da),ro.subVectors(e.a,da),oo.subVectors(e.b,da),ao.subVectors(e.c,da),Ks.subVectors(oo,ro),js.subVectors(ao,oo),vr.subVectors(ro,ao);let t=[0,-Ks.z,Ks.y,0,-js.z,js.y,0,-vr.z,vr.y,Ks.z,0,-Ks.x,js.z,0,-js.x,vr.z,0,-vr.x,-Ks.y,Ks.x,0,-js.y,js.x,0,-vr.y,vr.x,0];return!bu(t,ro,oo,ao,Rl)||(t=[1,0,0,0,1,0,0,0,1],!bu(t,ro,oo,ao,Rl))?!1:(Pl.crossVectors(Ks,js),t=[Pl.x,Pl.y,Pl.z],bu(t,ro,oo,ao,Rl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ss),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ss=[new W,new W,new W,new W,new W,new W,new W,new W],Bi=new W,Cl=new rs,ro=new W,oo=new W,ao=new W,Ks=new W,js=new W,vr=new W,da=new W,Rl=new W,Pl=new W,xr=new W;function bu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){xr.fromArray(i,r);let a=s.x*Math.abs(xr.x)+s.y*Math.abs(xr.y)+s.z*Math.abs(xr.z),h=e.dot(xr),l=t.dot(xr),d=n.dot(xr);if(Math.max(-Math.max(h,l,d),Math.min(h,l,d))>a)return!1}return!0}var J1=new rs,pa=new W,wu=new W,Is=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):J1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pa.subVectors(e,this.center);let t=pa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(pa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pa.copy(e.center).add(wu)),this.expandByPoint(pa.copy(e.center).sub(wu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ts=new W,Mu=new W,Ll=new W,Qs=new W,Su=new W,Il=new W,Tu=new W,Ao=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ts)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ts.copy(this.origin).addScaledVector(this.direction,t),Ts.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Mu.copy(e).add(t).multiplyScalar(.5),Ll.copy(t).sub(e).normalize(),Qs.copy(this.origin).sub(Mu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ll),a=Qs.dot(this.direction),h=-Qs.dot(Ll),l=Qs.lengthSq(),d=Math.abs(1-o*o),u,m,c,v;if(d>0)if(u=o*h-a,m=o*a-h,v=r*d,u>=0)if(m>=-v)if(m<=v){let p=1/d;u*=p,m*=p,c=u*(u+o*m+2*a)+m*(o*u+m+2*h)+l}else m=r,u=Math.max(0,-(o*m+a)),c=-u*u+m*(m+2*h)+l;else m=-r,u=Math.max(0,-(o*m+a)),c=-u*u+m*(m+2*h)+l;else m<=-v?(u=Math.max(0,-(-o*r+a)),m=u>0?-r:Math.min(Math.max(-r,-h),r),c=-u*u+m*(m+2*h)+l):m<=v?(u=0,m=Math.min(Math.max(-r,-h),r),c=m*(m+2*h)+l):(u=Math.max(0,-(o*r+a)),m=u>0?r:Math.min(Math.max(-r,-h),r),c=-u*u+m*(m+2*h)+l);else m=o>0?-r:r,u=Math.max(0,-(o*m+a)),c=-u*u+m*(m+2*h)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Mu).addScaledVector(Ll,m),c}intersectSphere(e,t){Ts.subVectors(e.center,this.origin);let n=Ts.dot(this.direction),s=Ts.dot(Ts)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,h=n+o;return h<0?null:a<0?this.at(h,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,h,l=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,m=this.origin;return l>=0?(n=(e.min.x-m.x)*l,s=(e.max.x-m.x)*l):(n=(e.max.x-m.x)*l,s=(e.min.x-m.x)*l),d>=0?(r=(e.min.y-m.y)*d,o=(e.max.y-m.y)*d):(r=(e.max.y-m.y)*d,o=(e.min.y-m.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-m.z)*u,h=(e.max.z-m.z)*u):(a=(e.max.z-m.z)*u,h=(e.min.z-m.z)*u),n>h||a>s)||((a>n||n!==n)&&(n=a),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ts)!==null}intersectTriangle(e,t,n,s,r){Su.subVectors(t,e),Il.subVectors(n,e),Tu.crossVectors(Su,Il);let o=this.direction.dot(Tu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Qs.subVectors(this.origin,e);let h=a*this.direction.dot(Il.crossVectors(Qs,Il));if(h<0)return null;let l=a*this.direction.dot(Su.cross(Qs));if(l<0||h+l>o)return null;let d=-a*Qs.dot(Tu);return d<0?null:this.at(d/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},dt=class i{constructor(e,t,n,s,r,o,a,h,l,d,u,m,c,v,p,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,h,l,d,u,m,c,v,p,g)}set(e,t,n,s,r,o,a,h,l,d,u,m,c,v,p,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=h,f[2]=l,f[6]=d,f[10]=u,f[14]=m,f[3]=c,f[7]=v,f[11]=p,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/lo.setFromMatrixColumn(e,0).length(),r=1/lo.setFromMatrixColumn(e,1).length(),o=1/lo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),h=Math.cos(s),l=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let m=o*d,c=o*u,v=a*d,p=a*u;t[0]=h*d,t[4]=-h*u,t[8]=l,t[1]=c+v*l,t[5]=m-p*l,t[9]=-a*h,t[2]=p-m*l,t[6]=v+c*l,t[10]=o*h}else if(e.order==="YXZ"){let m=h*d,c=h*u,v=l*d,p=l*u;t[0]=m+p*a,t[4]=v*a-c,t[8]=o*l,t[1]=o*u,t[5]=o*d,t[9]=-a,t[2]=c*a-v,t[6]=p+m*a,t[10]=o*h}else if(e.order==="ZXY"){let m=h*d,c=h*u,v=l*d,p=l*u;t[0]=m-p*a,t[4]=-o*u,t[8]=v+c*a,t[1]=c+v*a,t[5]=o*d,t[9]=p-m*a,t[2]=-o*l,t[6]=a,t[10]=o*h}else if(e.order==="ZYX"){let m=o*d,c=o*u,v=a*d,p=a*u;t[0]=h*d,t[4]=v*l-c,t[8]=m*l+p,t[1]=h*u,t[5]=p*l+m,t[9]=c*l-v,t[2]=-l,t[6]=a*h,t[10]=o*h}else if(e.order==="YZX"){let m=o*h,c=o*l,v=a*h,p=a*l;t[0]=h*d,t[4]=p-m*u,t[8]=v*u+c,t[1]=u,t[5]=o*d,t[9]=-a*d,t[2]=-l*d,t[6]=c*u+v,t[10]=m-p*u}else if(e.order==="XZY"){let m=o*h,c=o*l,v=a*h,p=a*l;t[0]=h*d,t[4]=-u,t[8]=l*d,t[1]=m*u+p,t[5]=o*d,t[9]=c*u-v,t[2]=v*u-c,t[6]=a*d,t[10]=p*u+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(K1,e,j1)}lookAt(e,t,n){let s=this.elements;return ci.subVectors(e,t),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),er.crossVectors(n,ci),er.lengthSq()===0&&(Math.abs(n.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),er.crossVectors(n,ci)),er.normalize(),Dl.crossVectors(ci,er),s[0]=er.x,s[4]=Dl.x,s[8]=ci.x,s[1]=er.y,s[5]=Dl.y,s[9]=ci.y,s[2]=er.z,s[6]=Dl.z,s[10]=ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],h=n[8],l=n[12],d=n[1],u=n[5],m=n[9],c=n[13],v=n[2],p=n[6],g=n[10],f=n[14],x=n[3],_=n[7],y=n[11],A=n[15],S=s[0],R=s[4],b=s[8],M=s[12],w=s[1],C=s[5],P=s[9],O=s[13],F=s[2],V=s[6],B=s[10],X=s[14],k=s[3],re=s[7],J=s[11],$=s[15];return r[0]=o*S+a*w+h*F+l*k,r[4]=o*R+a*C+h*V+l*re,r[8]=o*b+a*P+h*B+l*J,r[12]=o*M+a*O+h*X+l*$,r[1]=d*S+u*w+m*F+c*k,r[5]=d*R+u*C+m*V+c*re,r[9]=d*b+u*P+m*B+c*J,r[13]=d*M+u*O+m*X+c*$,r[2]=v*S+p*w+g*F+f*k,r[6]=v*R+p*C+g*V+f*re,r[10]=v*b+p*P+g*B+f*J,r[14]=v*M+p*O+g*X+f*$,r[3]=x*S+_*w+y*F+A*k,r[7]=x*R+_*C+y*V+A*re,r[11]=x*b+_*P+y*B+A*J,r[15]=x*M+_*O+y*X+A*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],h=e[9],l=e[13],d=e[2],u=e[6],m=e[10],c=e[14],v=e[3],p=e[7],g=e[11],f=e[15];return v*(+r*h*u-s*l*u-r*a*m+n*l*m+s*a*c-n*h*c)+p*(+t*h*c-t*l*m+r*o*m-s*o*c+s*l*d-r*h*d)+g*(+t*l*u-t*a*c-r*o*u+n*o*c+r*a*d-n*l*d)+f*(-s*a*d-t*h*u+t*a*m+s*o*u-n*o*m+n*h*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],l=e[7],d=e[8],u=e[9],m=e[10],c=e[11],v=e[12],p=e[13],g=e[14],f=e[15],x=u*g*l-p*m*l+p*h*c-a*g*c-u*h*f+a*m*f,_=v*m*l-d*g*l-v*h*c+o*g*c+d*h*f-o*m*f,y=d*p*l-v*u*l+v*a*c-o*p*c-d*a*f+o*u*f,A=v*u*h-d*p*h-v*a*m+o*p*m+d*a*g-o*u*g,S=t*x+n*_+s*y+r*A;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/S;return e[0]=x*R,e[1]=(p*m*r-u*g*r-p*s*c+n*g*c+u*s*f-n*m*f)*R,e[2]=(a*g*r-p*h*r+p*s*l-n*g*l-a*s*f+n*h*f)*R,e[3]=(u*h*r-a*m*r-u*s*l+n*m*l+a*s*c-n*h*c)*R,e[4]=_*R,e[5]=(d*g*r-v*m*r+v*s*c-t*g*c-d*s*f+t*m*f)*R,e[6]=(v*h*r-o*g*r-v*s*l+t*g*l+o*s*f-t*h*f)*R,e[7]=(o*m*r-d*h*r+d*s*l-t*m*l-o*s*c+t*h*c)*R,e[8]=y*R,e[9]=(v*u*r-d*p*r-v*n*c+t*p*c+d*n*f-t*u*f)*R,e[10]=(o*p*r-v*a*r+v*n*l-t*p*l-o*n*f+t*a*f)*R,e[11]=(d*a*r-o*u*r-d*n*l+t*u*l+o*n*c-t*a*c)*R,e[12]=A*R,e[13]=(d*p*s-v*u*s+v*n*m-t*p*m-d*n*g+t*u*g)*R,e[14]=(v*a*s-o*p*s-v*n*h+t*p*h+o*n*g-t*a*g)*R,e[15]=(o*u*s-d*a*s+d*n*h-t*u*h-o*n*m+t*a*m)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,h=e.z,l=r*o,d=r*a;return this.set(l*o+n,l*a-s*h,l*h+s*a,0,l*a+s*h,d*a+n,d*h-s*o,0,l*h-s*a,d*h+s*o,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,h=t._w,l=r+r,d=o+o,u=a+a,m=r*l,c=r*d,v=r*u,p=o*d,g=o*u,f=a*u,x=h*l,_=h*d,y=h*u,A=n.x,S=n.y,R=n.z;return s[0]=(1-(p+f))*A,s[1]=(c+y)*A,s[2]=(v-_)*A,s[3]=0,s[4]=(c-y)*S,s[5]=(1-(m+f))*S,s[6]=(g+x)*S,s[7]=0,s[8]=(v+_)*R,s[9]=(g-x)*R,s[10]=(1-(m+p))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=lo.set(s[0],s[1],s[2]).length(),o=lo.set(s[4],s[5],s[6]).length(),a=lo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Oi.copy(this);let l=1/r,d=1/o,u=1/a;return Oi.elements[0]*=l,Oi.elements[1]*=l,Oi.elements[2]*=l,Oi.elements[4]*=d,Oi.elements[5]*=d,Oi.elements[6]*=d,Oi.elements[8]*=u,Oi.elements[9]*=u,Oi.elements[10]*=u,t.setFromRotationMatrix(Oi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Hi,h=!1){let l=this.elements,d=2*r/(t-e),u=2*r/(n-s),m=(t+e)/(t-e),c=(n+s)/(n-s),v,p;if(h)v=r/(o-r),p=o*r/(o-r);else if(a===Hi)v=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Aa)v=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=d,l[4]=0,l[8]=m,l[12]=0,l[1]=0,l[5]=u,l[9]=c,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Hi,h=!1){let l=this.elements,d=2/(t-e),u=2/(n-s),m=-(t+e)/(t-e),c=-(n+s)/(n-s),v,p;if(h)v=1/(o-r),p=o/(o-r);else if(a===Hi)v=-2/(o-r),p=-(o+r)/(o-r);else if(a===Aa)v=-1/(o-r),p=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=d,l[4]=0,l[8]=0,l[12]=m,l[1]=0,l[5]=u,l[9]=0,l[13]=c,l[2]=0,l[6]=0,l[10]=v,l[14]=p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},lo=new W,Oi=new dt,K1=new W(0,0,0),j1=new W(1,1,1),er=new W,Dl=new W,ci=new W,Hd=new dt,Wd=new On,yn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],h=s[1],l=s[5],d=s[9],u=s[2],m=s[6],c=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,c),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,c),this._z=Math.atan2(h,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-u,c),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(m,c),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ht(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,c));break;case"XZY":this._z=Math.asin(-ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,c),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wd.setFromEuler(this),this.setFromQuaternion(Wd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var Eo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Q1=0,qd=new W,co=new On,As=new dt,Nl=new W,ma=new W,eg=new W,tg=new On,Xd=new W(1,0,0),Yd=new W(0,1,0),$d=new W(0,0,1),Zd={type:"added"},ng={type:"removed"},ho={type:"childadded",child:null},Au={type:"childremoved",child:null},$t=class i extends Ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Q1++}),this.uuid=is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new W,t=new yn,n=new On,s=new W(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new dt},normalMatrix:{value:new st}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return co.setFromAxisAngle(e,t),this.quaternion.multiply(co),this}rotateOnWorldAxis(e,t){return co.setFromAxisAngle(e,t),this.quaternion.premultiply(co),this}rotateX(e){return this.rotateOnAxis(Xd,e)}rotateY(e){return this.rotateOnAxis(Yd,e)}rotateZ(e){return this.rotateOnAxis($d,e)}translateOnAxis(e,t){return qd.copy(e).applyQuaternion(this.quaternion),this.position.add(qd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xd,e)}translateY(e){return this.translateOnAxis(Yd,e)}translateZ(e){return this.translateOnAxis($d,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(As.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Nl.copy(e):Nl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?As.lookAt(ma,Nl,this.up):As.lookAt(Nl,ma,this.up),this.quaternion.setFromRotationMatrix(As),s&&(As.extractRotation(s.matrixWorld),co.setFromRotationMatrix(As),this.quaternion.premultiply(co.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zd),ho.child=e,this.dispatchEvent(ho),ho.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ng),Au.child=e,this.dispatchEvent(Au),Au.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),As.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),As.multiply(e.parent.matrixWorld)),e.applyMatrix4(As),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zd),ho.child=e,this.dispatchEvent(ho),ho.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,e,eg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,tg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let h=a.shapes;if(Array.isArray(h))for(let l=0,d=h.length;l<d;l++){let u=h[l];r(e.shapes,u)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let h=0,l=this.material.length;h<l;h++)a.push(r(e.materials,this.material[h]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let h=this.animations[a];s.animations.push(r(e.animations,h))}}if(t){let a=o(e.geometries),h=o(e.materials),l=o(e.textures),d=o(e.images),u=o(e.shapes),m=o(e.skeletons),c=o(e.animations),v=o(e.nodes);a.length>0&&(n.geometries=a),h.length>0&&(n.materials=h),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),m.length>0&&(n.skeletons=m),c.length>0&&(n.animations=c),v.length>0&&(n.nodes=v)}return n.object=s,n;function o(a){let h=[];for(let l in a){let d=a[l];delete d.metadata,h.push(d)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};$t.DEFAULT_UP=new W(0,1,0);$t.DEFAULT_MATRIX_AUTO_UPDATE=!0;$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vi=new W,Es=new W,Eu=new W,Cs=new W,uo=new W,fo=new W,Jd=new W,Cu=new W,Ru=new W,Pu=new W,Lu=new _t,Iu=new _t,Du=new _t,ir=class i{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Vi.subVectors(e,t),s.cross(Vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Vi.subVectors(s,t),Es.subVectors(n,t),Eu.subVectors(e,t);let o=Vi.dot(Vi),a=Vi.dot(Es),h=Vi.dot(Eu),l=Es.dot(Es),d=Es.dot(Eu),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let m=1/u,c=(l*h-a*d)*m,v=(o*d-a*h)*m;return r.set(1-c-v,v,c)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Cs)===null?!1:Cs.x>=0&&Cs.y>=0&&Cs.x+Cs.y<=1}static getInterpolation(e,t,n,s,r,o,a,h){return this.getBarycoord(e,t,n,s,Cs)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Cs.x),h.addScaledVector(o,Cs.y),h.addScaledVector(a,Cs.z),h)}static getInterpolatedAttribute(e,t,n,s,r,o){return Lu.setScalar(0),Iu.setScalar(0),Du.setScalar(0),Lu.fromBufferAttribute(e,t),Iu.fromBufferAttribute(e,n),Du.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Lu,r.x),o.addScaledVector(Iu,r.y),o.addScaledVector(Du,r.z),o}static isFrontFacing(e,t,n,s){return Vi.subVectors(n,t),Es.subVectors(e,t),Vi.cross(Es).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vi.subVectors(this.c,this.b),Es.subVectors(this.a,this.b),Vi.cross(Es).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;uo.subVectors(s,n),fo.subVectors(r,n),Cu.subVectors(e,n);let h=uo.dot(Cu),l=fo.dot(Cu);if(h<=0&&l<=0)return t.copy(n);Ru.subVectors(e,s);let d=uo.dot(Ru),u=fo.dot(Ru);if(d>=0&&u<=d)return t.copy(s);let m=h*u-d*l;if(m<=0&&h>=0&&d<=0)return o=h/(h-d),t.copy(n).addScaledVector(uo,o);Pu.subVectors(e,r);let c=uo.dot(Pu),v=fo.dot(Pu);if(v>=0&&c<=v)return t.copy(r);let p=c*l-h*v;if(p<=0&&l>=0&&v<=0)return a=l/(l-v),t.copy(n).addScaledVector(fo,a);let g=d*v-c*u;if(g<=0&&u-d>=0&&c-v>=0)return Jd.subVectors(r,s),a=(u-d)/(u-d+(c-v)),t.copy(s).addScaledVector(Jd,a);let f=1/(g+p+m);return o=p*f,a=m*f,t.copy(n).addScaledVector(uo,o).addScaledVector(fo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},e0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},tr={h:0,s:0,l:0},Fl={h:0,s:0,l:0};function Nu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ft=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ui){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=mt.workingColorSpace){if(e=pf(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Nu(o,r,e+1/3),this.g=Nu(o,r,e),this.b=Nu(o,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=ui){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ui){let n=e0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rs(e.r),this.g=Rs(e.g),this.b=Rs(e.b),this}copyLinearToSRGB(e){return this.r=xo(e.r),this.g=xo(e.g),this.b=xo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ui){return mt.workingToColorSpace(In.copy(this),e),Math.round(ht(In.r*255,0,255))*65536+Math.round(ht(In.g*255,0,255))*256+Math.round(ht(In.b*255,0,255))}getHexString(e=ui){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(In.copy(this),t);let n=In.r,s=In.g,r=In.b,o=Math.max(n,s,r),a=Math.min(n,s,r),h,l,d=(a+o)/2;if(a===o)h=0,l=0;else{let u=o-a;switch(l=d<=.5?u/(o+a):u/(2-o-a),o){case n:h=(s-r)/u+(s<r?6:0);break;case s:h=(r-n)/u+2;break;case r:h=(n-s)/u+4;break}h/=6}return e.h=h,e.s=l,e.l=d,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=ui){mt.workingToColorSpace(In.copy(this),e);let t=In.r,n=In.g,s=In.b;return e!==ui?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(tr),this.setHSL(tr.h+e,tr.s+t,tr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(tr),e.getHSL(Fl);let n=ba(tr.h,Fl.h,t),s=ba(tr.s,Fl.s,t),r=ba(tr.l,Fl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new ft;ft.NAMES=e0;var ig=0,rr=class extends Ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=is(),this.name="",this.type="Material",this.blending=wr,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_o,this.blendDst=ss,this.blendEquation=sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=Mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=br,this.stencilZFail=br,this.stencilZPass=br,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==wr&&(n.blending=this.blending),this.side!==Wi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==_o&&(n.blendSrc=this.blendSrc),this.blendDst!==ss&&(n.blendDst=this.blendDst),this.blendEquation!==sr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Mr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==br&&(n.stencilFail=this.stencilFail),this.stencilZFail!==br&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==br&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let h=r[a];delete h.metadata,o.push(h)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ra=class extends rr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=nf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var tn=new W,Ul=new Ne,sg=0,Bt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=tc,this.updateRanges=[],this.gpuType=mi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ul.fromBufferAttribute(this,t),Ul.applyMatrix3(e),this.setXY(t,Ul.x,Ul.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Gi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Gi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Gi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Gi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Gi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array),r=Mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==tc&&(e.usage=this.usage),e}};var Pa=class extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var La=class extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Fe=class extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},rg=0,Mi=new dt,Fu=new $t,po=new W,hi=new rs,ga=new rs,xn=new W,Qe=class i extends Ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mf(e)?La:Pa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mi.makeRotationFromQuaternion(e),this.applyMatrix4(Mi),this}rotateX(e){return Mi.makeRotationX(e),this.applyMatrix4(Mi),this}rotateY(e){return Mi.makeRotationY(e),this.applyMatrix4(Mi),this}rotateZ(e){return Mi.makeRotationZ(e),this.applyMatrix4(Mi),this}translate(e,t,n){return Mi.makeTranslation(e,t,n),this.applyMatrix4(Mi),this}scale(e,t,n){return Mi.makeScale(e,t,n),this.applyMatrix4(Mi),this}lookAt(e){return Fu.lookAt(e),Fu.updateMatrix(),this.applyMatrix4(Fu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(po).negate(),this.translate(po.x,po.y,po.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Fe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];hi.setFromBufferAttribute(r),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Is);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let n=this.boundingSphere.center;if(hi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ga.setFromBufferAttribute(a),this.morphTargetsRelative?(xn.addVectors(hi.min,ga.min),hi.expandByPoint(xn),xn.addVectors(hi.max,ga.max),hi.expandByPoint(xn)):(hi.expandByPoint(ga.min),hi.expandByPoint(ga.max))}hi.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)xn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(xn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],h=this.morphTargetsRelative;for(let l=0,d=a.count;l<d;l++)xn.fromBufferAttribute(a,l),h&&(po.fromBufferAttribute(e,l),xn.add(po)),s=Math.max(s,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],h=[];for(let b=0;b<n.count;b++)a[b]=new W,h[b]=new W;let l=new W,d=new W,u=new W,m=new Ne,c=new Ne,v=new Ne,p=new W,g=new W;function f(b,M,w){l.fromBufferAttribute(n,b),d.fromBufferAttribute(n,M),u.fromBufferAttribute(n,w),m.fromBufferAttribute(r,b),c.fromBufferAttribute(r,M),v.fromBufferAttribute(r,w),d.sub(l),u.sub(l),c.sub(m),v.sub(m);let C=1/(c.x*v.y-v.x*c.y);isFinite(C)&&(p.copy(d).multiplyScalar(v.y).addScaledVector(u,-c.y).multiplyScalar(C),g.copy(u).multiplyScalar(c.x).addScaledVector(d,-v.x).multiplyScalar(C),a[b].add(p),a[M].add(p),a[w].add(p),h[b].add(g),h[M].add(g),h[w].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let b=0,M=x.length;b<M;++b){let w=x[b],C=w.start,P=w.count;for(let O=C,F=C+P;O<F;O+=3)f(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let _=new W,y=new W,A=new W,S=new W;function R(b){A.fromBufferAttribute(s,b),S.copy(A);let M=a[b];_.copy(M),_.sub(A.multiplyScalar(A.dot(M))).normalize(),y.crossVectors(S,M);let C=y.dot(h[b])<0?-1:1;o.setXYZW(b,_.x,_.y,_.z,C)}for(let b=0,M=x.length;b<M;++b){let w=x[b],C=w.start,P=w.count;for(let O=C,F=C+P;O<F;O+=3)R(e.getX(O+0)),R(e.getX(O+1)),R(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,c=n.count;m<c;m++)n.setXYZ(m,0,0,0);let s=new W,r=new W,o=new W,a=new W,h=new W,l=new W,d=new W,u=new W;if(e)for(let m=0,c=e.count;m<c;m+=3){let v=e.getX(m+0),p=e.getX(m+1),g=e.getX(m+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,p),o.fromBufferAttribute(t,g),d.subVectors(o,r),u.subVectors(s,r),d.cross(u),a.fromBufferAttribute(n,v),h.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),a.add(d),h.add(d),l.add(d),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(p,h.x,h.y,h.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let m=0,c=t.count;m<c;m+=3)s.fromBufferAttribute(t,m+0),r.fromBufferAttribute(t,m+1),o.fromBufferAttribute(t,m+2),d.subVectors(o,r),u.subVectors(s,r),d.cross(u),n.setXYZ(m+0,d.x,d.y,d.z),n.setXYZ(m+1,d.x,d.y,d.z),n.setXYZ(m+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xn.fromBufferAttribute(e,t),xn.normalize(),e.setXYZ(t,xn.x,xn.y,xn.z)}toNonIndexed(){function e(a,h){let l=a.array,d=a.itemSize,u=a.normalized,m=new l.constructor(h.length*d),c=0,v=0;for(let p=0,g=h.length;p<g;p++){a.isInterleavedBufferAttribute?c=h[p]*a.data.stride+a.offset:c=h[p]*d;for(let f=0;f<d;f++)m[v++]=l[c++]}return new Bt(m,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let h=s[a],l=e(h,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let h=[],l=r[a];for(let d=0,u=l.length;d<u;d++){let m=l[d],c=e(m,n);h.push(c)}t.morphAttributes[a]=h}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,h=o.length;a<h;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let l in h)h[l]!==void 0&&(e[l]=h[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let h in n){let l=n[h];e.data.attributes[h]=l.toJSON(e.data)}let s={},r=!1;for(let h in this.morphAttributes){let l=this.morphAttributes[h],d=[];for(let u=0,m=l.length;u<m;u++){let c=l[u];d.push(c.toJSON(e.data))}d.length>0&&(s[h]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let d=s[l];this.setAttribute(l,d.clone(t))}let r=e.morphAttributes;for(let l in r){let d=[],u=r[l];for(let m=0,c=u.length;m<c;m++)d.push(u[m].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,d=o.length;l<d;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kd=new dt,yr=new Ao,zl=new Is,jd=new W,kl=new W,Bl=new W,Ol=new W,Uu=new W,Vl=new W,Qd=new W,Gl=new W,Ue=class extends $t{constructor(e=new Qe,t=new Ra){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Vl.set(0,0,0);for(let h=0,l=r.length;h<l;h++){let d=a[h],u=r[h];d!==0&&(Uu.fromBufferAttribute(u,e),o?Vl.addScaledVector(Uu,d):Vl.addScaledVector(Uu.sub(t),d))}t.add(Vl)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zl.copy(n.boundingSphere),zl.applyMatrix4(r),yr.copy(e.ray).recast(e.near),!(zl.containsPoint(yr.origin)===!1&&(yr.intersectSphere(zl,jd)===null||yr.origin.distanceToSquared(jd)>(e.far-e.near)**2))&&(Kd.copy(r).invert(),yr.copy(e.ray).applyMatrix4(Kd),!(n.boundingBox!==null&&yr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,yr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,h=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,m=r.groups,c=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,p=m.length;v<p;v++){let g=m[v],f=o[g.materialIndex],x=Math.max(g.start,c.start),_=Math.min(a.count,Math.min(g.start+g.count,c.start+c.count));for(let y=x,A=_;y<A;y+=3){let S=a.getX(y),R=a.getX(y+1),b=a.getX(y+2);s=Hl(this,f,e,n,l,d,u,S,R,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let v=Math.max(0,c.start),p=Math.min(a.count,c.start+c.count);for(let g=v,f=p;g<f;g+=3){let x=a.getX(g),_=a.getX(g+1),y=a.getX(g+2);s=Hl(this,o,e,n,l,d,u,x,_,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let v=0,p=m.length;v<p;v++){let g=m[v],f=o[g.materialIndex],x=Math.max(g.start,c.start),_=Math.min(h.count,Math.min(g.start+g.count,c.start+c.count));for(let y=x,A=_;y<A;y+=3){let S=y,R=y+1,b=y+2;s=Hl(this,f,e,n,l,d,u,S,R,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let v=Math.max(0,c.start),p=Math.min(h.count,c.start+c.count);for(let g=v,f=p;g<f;g+=3){let x=g,_=g+1,y=g+2;s=Hl(this,o,e,n,l,d,u,x,_,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function og(i,e,t,n,s,r,o,a){let h;if(e.side===cn?h=n.intersectTriangle(o,r,s,!0,a):h=n.intersectTriangle(s,r,o,e.side===Wi,a),h===null)return null;Gl.copy(a),Gl.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Gl);return l<t.near||l>t.far?null:{distance:l,point:Gl.clone(),object:i}}function Hl(i,e,t,n,s,r,o,a,h,l){i.getVertexPosition(a,kl),i.getVertexPosition(h,Bl),i.getVertexPosition(l,Ol);let d=og(i,e,t,n,kl,Bl,Ol,Qd);if(d){let u=new W;ir.getBarycoord(Qd,kl,Bl,Ol,u),s&&(d.uv=ir.getInterpolatedAttribute(s,a,h,l,u,new Ne)),r&&(d.uv1=ir.getInterpolatedAttribute(r,a,h,l,u,new Ne)),o&&(d.normal=ir.getInterpolatedAttribute(o,a,h,l,u,new W),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let m={a,b:h,c:l,normal:new W,materialIndex:0};ir.getNormal(kl,Bl,Ol,m.normal),d.face=m,d.barycoord=u}return d}var os=class i extends Qe{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let h=[],l=[],d=[],u=[],m=0,c=0;v("z","y","x",-1,-1,n,t,e,o,r,0),v("z","y","x",1,-1,n,t,-e,o,r,1),v("x","z","y",1,1,e,n,t,s,o,2),v("x","z","y",1,-1,e,n,-t,s,o,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new Fe(l,3)),this.setAttribute("normal",new Fe(d,3)),this.setAttribute("uv",new Fe(u,2));function v(p,g,f,x,_,y,A,S,R,b,M){let w=y/R,C=A/b,P=y/2,O=A/2,F=S/2,V=R+1,B=b+1,X=0,k=0,re=new W;for(let J=0;J<B;J++){let $=J*C-O;for(let ne=0;ne<V;ne++){let ae=ne*w-P;re[p]=ae*x,re[g]=$*_,re[f]=F,l.push(re.x,re.y,re.z),re[p]=0,re[g]=0,re[f]=S>0?1:-1,d.push(re.x,re.y,re.z),u.push(ne/R),u.push(1-J/b),X+=1}}for(let J=0;J<b;J++)for(let $=0;$<R;$++){let ne=m+$+V*J,ae=m+$+V*(J+1),L=m+($+1)+V*(J+1),he=m+($+1)+V*J;h.push(ne,ae,he),h.push(ae,L,he),k+=6}a.addGroup(c,k,M),c+=k,m+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Dr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Dn(i){let e={};for(let t=0;t<i.length;t++){let n=Dr(i[t]);for(let s in n)e[s]=n[s]}return e}function ag(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function gf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var t0={clone:Dr,merge:Dn},lg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rt=class extends rr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lg,this.fragmentShader=cg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Dr(e.uniforms),this.uniformsGroups=ag(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ia=class extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=Hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},nr=new W,ep=new Ne,tp=new Ne,nn=class extends Ia{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_a*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wo*2*Math.atan(Math.tan(_a*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){nr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(nr.x,nr.y).multiplyScalar(-e/nr.z),nr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(nr.x,nr.y).multiplyScalar(-e/nr.z)}getViewSize(e,t){return this.getViewBounds(e,ep,tp),t.subVectors(tp,ep)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_a*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let h=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/h,t-=o.offsetY*n/l,s*=o.width/h,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},mo=-90,go=1,sc=class extends $t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(mo,go,e,t);s.layers=this.layers,this.add(s);let r=new nn(mo,go,e,t);r.layers=this.layers,this.add(r);let o=new nn(mo,go,e,t);o.layers=this.layers,this.add(o);let a=new nn(mo,go,e,t);a.layers=this.layers,this.add(a);let h=new nn(mo,go,e,t);h.layers=this.layers,this.add(h);let l=new nn(mo,go,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,h]=t;for(let l of t)this.remove(l);if(e===Hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Aa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,h,l,d]=this.children,u=e.getRenderTarget(),m=e.getActiveCubeFace(),c=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let p=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,h),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=p,e.setRenderTarget(n,5,s),e.render(t,d),e.setRenderTarget(u,m,c),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Da=class extends $n{constructor(e=[],t=Lr,n,s,r,o,a,h,l,d){super(e,t,n,s,r,o,a,h,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},rc=class extends Et{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Da(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new os(5,5,5),r=new Rt({name:"CubemapFromEquirect",uniforms:Dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:Ns});r.uniforms.tEquirect.value=t;let o=new Ue(s,r),a=t.minFilter;return t.minFilter===Ut&&(t.minFilter=At),new sc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},lt=class extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}},hg={type:"move"},Co=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,h=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let p of e.hand.values()){let g=t.getJointPose(p,n),f=this._getHandJoint(l,p);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let d=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],m=d.position.distanceTo(u.position),c=.02,v=.005;l.inputState.pinching&&m>c+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&m<=c-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(hg)))}return a!==null&&(a.visible=s!==null),h!==null&&(h.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var _n=class extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},oc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=tc,this.updateRanges=[],this.version=0,this.uuid=is()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=is()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=is()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Bn=new W,Na=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyMatrix4(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyNormalMatrix(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.transformDirection(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Gi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Gi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Gi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Gi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Gi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array),r=Mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Si=class extends $n{constructor(e=null,t=1,n=1,s,r,o,a,h,l=Yn,d=Yn,u,m){super(null,o,a,h,l,d,s,r,u,m),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zn=class extends Bt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},vo=new dt,np=new dt,Wl=[],ip=new rs,ug=new dt,va=new Ue,xa=new Is,fi=class extends Ue{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ug)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new rs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vo),ip.copy(e.boundingBox).applyMatrix4(vo),this.boundingBox.union(ip)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Is),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vo),xa.copy(e.boundingSphere).applyMatrix4(vo),this.boundingSphere.union(xa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(va.geometry=this.geometry,va.material=this.material,va.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xa.copy(this.boundingSphere),xa.applyMatrix4(n),e.ray.intersectsSphere(xa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vo),np.multiplyMatrices(n,vo),va.matrixWorld=np,va.raycast(e,Wl);for(let o=0,a=Wl.length;o<a;o++){let h=Wl[o];h.instanceId=r,h.object=this,t.push(h)}Wl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Zn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Si(new Float32Array(s*this.count),s,this.count,Fo,mi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,h=s*e;r[h]=a,r.set(n,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},zu=new W,fg=new W,dg=new st,ts=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=zu.subVectors(n,t).cross(fg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(zu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||dg.getNormalMatrix(e),s=this.coplanarPoint(zu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},_r=new Is,pg=new Ne(.5,.5),ql=new W,Fa=class{constructor(e=new ts,t=new ts,n=new ts,s=new ts,r=new ts,o=new ts){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Hi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],h=r[2],l=r[3],d=r[4],u=r[5],m=r[6],c=r[7],v=r[8],p=r[9],g=r[10],f=r[11],x=r[12],_=r[13],y=r[14],A=r[15];if(s[0].setComponents(l-o,c-d,f-v,A-x).normalize(),s[1].setComponents(l+o,c+d,f+v,A+x).normalize(),s[2].setComponents(l+a,c+u,f+p,A+_).normalize(),s[3].setComponents(l-a,c-u,f-p,A-_).normalize(),n)s[4].setComponents(h,m,g,y).normalize(),s[5].setComponents(l-h,c-m,f-g,A-y).normalize();else if(s[4].setComponents(l-h,c-m,f-g,A-y).normalize(),t===Hi)s[5].setComponents(l+h,c+m,f+g,A+y).normalize();else if(t===Aa)s[5].setComponents(h,m,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_r.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_r.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_r)}intersectsSprite(e){_r.center.set(0,0,0);let t=pg.distanceTo(e.center);return _r.radius=.7071067811865476+t,_r.applyMatrix4(e.matrixWorld),this.intersectsSphere(_r)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ql.x=s.normal.x>0?e.max.x:e.min.x,ql.y=s.normal.y>0?e.max.y:e.min.y,ql.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ql)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ac=class extends rr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},sp=new dt,qu=new Ao,Xl=new Is,Yl=new W,Ua=class extends $t{constructor(e=new Qe,t=new ac){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xl.copy(n.boundingSphere),Xl.applyMatrix4(s),Xl.radius+=r,e.ray.intersectsSphere(Xl)===!1)return;sp.copy(s).invert(),qu.copy(e.ray).applyMatrix4(sp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,l=n.index,u=n.attributes.position;if(l!==null){let m=Math.max(0,o.start),c=Math.min(l.count,o.start+o.count);for(let v=m,p=c;v<p;v++){let g=l.getX(v);Yl.fromBufferAttribute(u,g),rp(Yl,g,h,s,e,t,this)}}else{let m=Math.max(0,o.start),c=Math.min(u.count,o.start+o.count);for(let v=m,p=c;v<p;v++)Yl.fromBufferAttribute(u,v),rp(Yl,v,h,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function rp(i,e,t,n,s,r,o){let a=qu.distanceSqToPoint(i);if(a<t){let h=new W;qu.closestPointToPoint(i,h),h.applyMatrix4(n);let l=s.ray.origin.distanceTo(h);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Sr=class extends $n{constructor(e,t,n=us,s,r,o,a=Yn,h=Yn,l,d=bo,u=1){if(d!==bo&&d!==No)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:e,height:t,depth:u};super(m,s,r,o,a,h,d,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new So(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},za=class extends $n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ro=class i extends Qe{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],h=[],l=new W,d=new Ne;o.push(0,0,0),a.push(0,0,1),h.push(.5,.5);for(let u=0,m=3;u<=t;u++,m+=3){let c=n+u/t*s;l.x=e*Math.cos(c),l.y=e*Math.sin(c),o.push(l.x,l.y,l.z),a.push(0,0,1),d.x=(o[m]/e+1)/2,d.y=(o[m+1]/e+1)/2,h.push(d.x,d.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Fe(o,3)),this.setAttribute("normal",new Fe(a,3)),this.setAttribute("uv",new Fe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Tr=class i extends Qe{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:h};let l=this;s=Math.floor(s),r=Math.floor(r);let d=[],u=[],m=[],c=[],v=0,p=[],g=n/2,f=0;x(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(d),this.setAttribute("position",new Fe(u,3)),this.setAttribute("normal",new Fe(m,3)),this.setAttribute("uv",new Fe(c,2));function x(){let y=new W,A=new W,S=0,R=(t-e)/n;for(let b=0;b<=r;b++){let M=[],w=b/r,C=w*(t-e)+e;for(let P=0;P<=s;P++){let O=P/s,F=O*h+a,V=Math.sin(F),B=Math.cos(F);A.x=C*V,A.y=-w*n+g,A.z=C*B,u.push(A.x,A.y,A.z),y.set(V,R,B).normalize(),m.push(y.x,y.y,y.z),c.push(O,1-w),M.push(v++)}p.push(M)}for(let b=0;b<s;b++)for(let M=0;M<r;M++){let w=p[M][b],C=p[M+1][b],P=p[M+1][b+1],O=p[M][b+1];(e>0||M!==0)&&(d.push(w,C,O),S+=3),(t>0||M!==r-1)&&(d.push(C,P,O),S+=3)}l.addGroup(f,S,0),f+=S}function _(y){let A=v,S=new Ne,R=new W,b=0,M=y===!0?e:t,w=y===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,g*w,0),m.push(0,w,0),c.push(.5,.5),v++;let C=v;for(let P=0;P<=s;P++){let F=P/s*h+a,V=Math.cos(F),B=Math.sin(F);R.x=M*B,R.y=g*w,R.z=M*V,u.push(R.x,R.y,R.z),m.push(0,w,0),S.x=V*.5+.5,S.y=B*.5*w+.5,c.push(S.x,S.y),v++}for(let P=0;P<s;P++){let O=A+P,F=C+P;y===!0?d.push(F,F+1,O):d.push(F+1,F,O),b+=3}l.addGroup(f,b,y===!0?1:2),f+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var lc=class i extends Qe{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),d(),this.setAttribute("position",new Fe(r,3)),this.setAttribute("normal",new Fe(r.slice(),3)),this.setAttribute("uv",new Fe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let _=new W,y=new W,A=new W;for(let S=0;S<t.length;S+=3)c(t[S+0],_),c(t[S+1],y),c(t[S+2],A),h(_,y,A,x)}function h(x,_,y,A){let S=A+1,R=[];for(let b=0;b<=S;b++){R[b]=[];let M=x.clone().lerp(y,b/S),w=_.clone().lerp(y,b/S),C=S-b;for(let P=0;P<=C;P++)P===0&&b===S?R[b][P]=M:R[b][P]=M.clone().lerp(w,P/C)}for(let b=0;b<S;b++)for(let M=0;M<2*(S-b)-1;M++){let w=Math.floor(M/2);M%2===0?(m(R[b][w+1]),m(R[b+1][w]),m(R[b][w])):(m(R[b][w+1]),m(R[b+1][w+1]),m(R[b+1][w]))}}function l(x){let _=new W;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(x),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function d(){let x=new W;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];let y=g(x)/2/Math.PI+.5,A=f(x)/Math.PI+.5;o.push(y,1-A)}v(),u()}function u(){for(let x=0;x<o.length;x+=6){let _=o[x+0],y=o[x+2],A=o[x+4],S=Math.max(_,y,A),R=Math.min(_,y,A);S>.9&&R<.1&&(_<.2&&(o[x+0]+=1),y<.2&&(o[x+2]+=1),A<.2&&(o[x+4]+=1))}}function m(x){r.push(x.x,x.y,x.z)}function c(x,_){let y=x*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function v(){let x=new W,_=new W,y=new W,A=new W,S=new Ne,R=new Ne,b=new Ne;for(let M=0,w=0;M<r.length;M+=9,w+=6){x.set(r[M+0],r[M+1],r[M+2]),_.set(r[M+3],r[M+4],r[M+5]),y.set(r[M+6],r[M+7],r[M+8]),S.set(o[w+0],o[w+1]),R.set(o[w+2],o[w+3]),b.set(o[w+4],o[w+5]),A.copy(x).add(_).add(y).divideScalar(3);let C=g(A);p(S,w+0,x,C),p(R,w+2,_,C),p(b,w+4,y,C)}}function p(x,_,y,A){A<0&&x.x===1&&(o[_]=x.x-1),y.x===0&&y.z===0&&(o[_]=A/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function f(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,h=r-1,l;for(;a<=h;)if(s=Math.floor(a+(h-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)h=s-1;else{h=s;break}if(s=h,n[s]===o)return s/(r-1);let d=n[s],m=n[s+1]-d,c=(o-d)/m;return(s+c)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),h=t||(o.isVector2?new Ne:new W);return h.copy(a).sub(o).normalize(),h}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,s=[],r=[],o=[],a=new W,h=new dt;for(let c=0;c<=e;c++){let v=c/e;s[c]=this.getTangentAt(v,new W)}r[0]=new W,o[0]=new W;let l=Number.MAX_VALUE,d=Math.abs(s[0].x),u=Math.abs(s[0].y),m=Math.abs(s[0].z);d<=l&&(l=d,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),m<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let c=1;c<=e;c++){if(r[c]=r[c-1].clone(),o[c]=o[c-1].clone(),a.crossVectors(s[c-1],s[c]),a.length()>Number.EPSILON){a.normalize();let v=Math.acos(ht(s[c-1].dot(s[c]),-1,1));r[c].applyMatrix4(h.makeRotationAxis(a,v))}o[c].crossVectors(s[c],r[c])}if(t===!0){let c=Math.acos(ht(r[0].dot(r[e]),-1,1));c/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(c=-c);for(let v=1;v<=e;v++)r[v].applyMatrix4(h.makeRotationAxis(s[v],c*v)),o[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Po=class extends di{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=h}getPoint(e,t=new Ne){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,h=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),m=h-this.aX,c=l-this.aY;h=m*d-c*u+this.aX,l=m*u+c*d+this.aY}return n.set(h,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},cc=class extends Po{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function vf(){let i=0,e=0,t=0,n=0;function s(r,o,a,h){i=r,e=a,t=-3*r+3*o-2*a-h,n=2*r-2*o+a+h}return{initCatmullRom:function(r,o,a,h,l){s(o,a,l*(a-r),l*(h-o))},initNonuniformCatmullRom:function(r,o,a,h,l,d,u){let m=(o-r)/l-(a-r)/(l+d)+(a-o)/d,c=(a-o)/d-(h-o)/(d+u)+(h-a)/u;m*=d,c*=d,s(o,a,m,c)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var $l=new W,ku=new vf,Bu=new vf,Ou=new vf,as=class extends di{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new W){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),h=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:h===0&&a===r-1&&(a=r-2,h=1);let l,d;this.closed||a>0?l=s[(a-1)%r]:($l.subVectors(s[0],s[1]).add(s[0]),l=$l);let u=s[a%r],m=s[(a+1)%r];if(this.closed||a+2<r?d=s[(a+2)%r]:($l.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=$l),this.curveType==="centripetal"||this.curveType==="chordal"){let c=this.curveType==="chordal"?.5:.25,v=Math.pow(l.distanceToSquared(u),c),p=Math.pow(u.distanceToSquared(m),c),g=Math.pow(m.distanceToSquared(d),c);p<1e-4&&(p=1),v<1e-4&&(v=p),g<1e-4&&(g=p),ku.initNonuniformCatmullRom(l.x,u.x,m.x,d.x,v,p,g),Bu.initNonuniformCatmullRom(l.y,u.y,m.y,d.y,v,p,g),Ou.initNonuniformCatmullRom(l.z,u.z,m.z,d.z,v,p,g)}else this.curveType==="catmullrom"&&(ku.initCatmullRom(l.x,u.x,m.x,d.x,this.tension),Bu.initCatmullRom(l.y,u.y,m.y,d.y,this.tension),Ou.initCatmullRom(l.z,u.z,m.z,d.z,this.tension));return n.set(ku.calc(h),Bu.calc(h),Ou.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new W().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function op(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,h=i*a;return(2*t-2*n+r+o)*h+(-3*t+3*n-2*r-o)*a+r*i+t}function mg(i,e){let t=1-i;return t*t*e}function gg(i,e){return 2*(1-i)*i*e}function vg(i,e){return i*i*e}function wa(i,e,t,n){return mg(i,e)+gg(i,t)+vg(i,n)}function xg(i,e){let t=1-i;return t*t*t*e}function yg(i,e){let t=1-i;return 3*t*t*i*e}function _g(i,e){return 3*(1-i)*i*i*e}function bg(i,e){return i*i*i*e}function Ma(i,e,t,n,s){return xg(i,e)+yg(i,t)+_g(i,n)+bg(i,s)}var ka=class extends di{constructor(e=new Ne,t=new Ne,n=new Ne,s=new Ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ne){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ma(e,s.x,r.x,o.x,a.x),Ma(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},hc=class extends di{constructor(e=new W,t=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new W){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ma(e,s.x,r.x,o.x,a.x),Ma(e,s.y,r.y,o.y,a.y),Ma(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ba=class extends di{constructor(e=new Ne,t=new Ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ne){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uc=class extends di{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oa=class extends di{constructor(e=new Ne,t=new Ne,n=new Ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ne){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(wa(e,s.x,r.x,o.x),wa(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Va=class extends di{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(wa(e,s.x,r.x,o.x),wa(e,s.y,r.y,o.y),wa(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ga=class extends di{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ne){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,h=s[o===0?o:o-1],l=s[o],d=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(op(a,h.x,l.x,d.x,u.x),op(a,h.y,l.y,d.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ne().fromArray(s))}return this}},Xu=Object.freeze({__proto__:null,ArcCurve:cc,CatmullRomCurve3:as,CubicBezierCurve:ka,CubicBezierCurve3:hc,EllipseCurve:Po,LineCurve:Ba,LineCurve3:uc,QuadraticBezierCurve:Oa,QuadraticBezierCurve3:Va,SplineCurve:Ga}),fc=class extends di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],h=a.getLength(),l=h===0?0:1-o/h;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,h=o.getPoints(a);for(let l=0;l<h.length;l++){let d=h[l];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Xu[s.type]().fromJSON(s))}return this}},Ha=class extends fc{constructor(e){super(),this.type="Path",this.currentPoint=new Ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ba(this.currentPoint.clone(),new Ne(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Oa(this.currentPoint.clone(),new Ne(e,t),new Ne(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new ka(this.currentPoint.clone(),new Ne(e,t),new Ne(n,s),new Ne(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ga(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(e+a,t+h,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,h){let l=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+l,t+d,n,s,r,o,a,h),this}absellipse(e,t,n,s,r,o,a,h){let l=new Po(e,t,n,s,r,o,a,h);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let d=l.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},or=class extends Ha{constructor(e){super(e),this.uuid=is(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ha().fromJSON(s))}return this}};function wg(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=n0(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,h,l;if(n&&(r=Eg(i,e,r,t)),i.length>80*t){a=1/0,h=1/0;let d=-1/0,u=-1/0;for(let m=t;m<s;m+=t){let c=i[m],v=i[m+1];c<a&&(a=c),v<h&&(h=v),c>d&&(d=c),v>u&&(u=v)}l=Math.max(d-a,u-h),l=l!==0?32767/l:0}return Wa(r,o,t,a,h,l,0),o}function n0(i,e,t,n,s){let r;if(s===kg(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=ap(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=ap(o/n|0,i[o],i[o+1],r);return r&&Lo(r,r.next)&&(Xa(r),r=r.next),r}function Ar(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Lo(t,t.next)||qt(t.prev,t,t.next)===0)){if(Xa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Wa(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Ig(i,n,s,r);let a=i;for(;i.prev!==i.next;){let h=i.prev,l=i.next;if(r?Sg(i,n,s,r):Mg(i)){e.push(h.i,i.i,l.i),Xa(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Tg(Ar(i),e),Wa(i,e,t,n,s,r,2)):o===2&&Ag(i,e,t,n,s,r):Wa(Ar(i),e,t,n,s,r,1);break}}}function Mg(i){let e=i.prev,t=i,n=i.next;if(qt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,h=t.y,l=n.y,d=Math.min(s,r,o),u=Math.min(a,h,l),m=Math.max(s,r,o),c=Math.max(a,h,l),v=n.next;for(;v!==e;){if(v.x>=d&&v.x<=m&&v.y>=u&&v.y<=c&&ya(s,a,r,h,o,l,v.x,v.y)&&qt(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Sg(i,e,t,n){let s=i.prev,r=i,o=i.next;if(qt(s,r,o)>=0)return!1;let a=s.x,h=r.x,l=o.x,d=s.y,u=r.y,m=o.y,c=Math.min(a,h,l),v=Math.min(d,u,m),p=Math.max(a,h,l),g=Math.max(d,u,m),f=Yu(c,v,e,t,n),x=Yu(p,g,e,t,n),_=i.prevZ,y=i.nextZ;for(;_&&_.z>=f&&y&&y.z<=x;){if(_.x>=c&&_.x<=p&&_.y>=v&&_.y<=g&&_!==s&&_!==o&&ya(a,d,h,u,l,m,_.x,_.y)&&qt(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=c&&y.x<=p&&y.y>=v&&y.y<=g&&y!==s&&y!==o&&ya(a,d,h,u,l,m,y.x,y.y)&&qt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=f;){if(_.x>=c&&_.x<=p&&_.y>=v&&_.y<=g&&_!==s&&_!==o&&ya(a,d,h,u,l,m,_.x,_.y)&&qt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=x;){if(y.x>=c&&y.x<=p&&y.y>=v&&y.y<=g&&y!==s&&y!==o&&ya(a,d,h,u,l,m,y.x,y.y)&&qt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Tg(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Lo(n,s)&&s0(n,t,t.next,s)&&qa(n,s)&&qa(s,n)&&(e.push(n.i,t.i,s.i),Xa(t),Xa(t.next),t=i=s),t=t.next}while(t!==i);return Ar(t)}function Ag(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Fg(o,a)){let h=r0(o,a);o=Ar(o,o.next),h=Ar(h,h.next),Wa(o,e,t,n,s,r,0),Wa(h,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Eg(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,h=r<o-1?e[r+1]*n:i.length,l=n0(i,a,h,n,!1);l===l.next&&(l.steiner=!0),s.push(Ng(l))}s.sort(Cg);for(let r=0;r<s.length;r++)t=Rg(s[r],t);return t}function Cg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Rg(i,e){let t=Pg(i,e);if(!t)return e;let n=r0(t,i);return Ar(n,n.next),Ar(t,t.next)}function Pg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Lo(i,t))return t;do{if(Lo(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,h=o.x,l=o.y,d=1/0;t=o;do{if(n>=t.x&&t.x>=h&&n!==t.x&&i0(s<l?n:r,s,h,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);qa(t,i)&&(u<d||u===d&&(t.x>o.x||t.x===o.x&&Lg(o,t)))&&(o=t,d=u)}t=t.next}while(t!==a);return o}function Lg(i,e){return qt(i.prev,i,e.prev)<0&&qt(e.next,i,i.next)<0}function Ig(i,e,t,n){let s=i;do s.z===0&&(s.z=Yu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Dg(s)}function Dg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let h=t;for(;a>0||h>0&&o;)a!==0&&(h===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,h--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Yu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Ng(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function i0(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function ya(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&i0(i,e,t,n,s,r,o,a)}function Fg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Ug(i,e)&&(qa(i,e)&&qa(e,i)&&zg(i,e)&&(qt(i.prev,i,e.prev)||qt(i,e.prev,e))||Lo(i,e)&&qt(i.prev,i,i.next)>0&&qt(e.prev,e,e.next)>0)}function qt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Lo(i,e){return i.x===e.x&&i.y===e.y}function s0(i,e,t,n){let s=Jl(qt(i,e,t)),r=Jl(qt(i,e,n)),o=Jl(qt(t,n,i)),a=Jl(qt(t,n,e));return!!(s!==r&&o!==a||s===0&&Zl(i,t,e)||r===0&&Zl(i,n,e)||o===0&&Zl(t,i,n)||a===0&&Zl(t,e,n))}function Zl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Jl(i){return i>0?1:i<0?-1:0}function Ug(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&s0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function qa(i,e){return qt(i.prev,i,i.next)<0?qt(i,e,i.next)>=0&&qt(i,i.prev,e)>=0:qt(i,e,i.prev)<0||qt(i,i.next,e)<0}function zg(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function r0(i,e){let t=$u(i.i,i.x,i.y),n=$u(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ap(i,e,t,n){let s=$u(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Xa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function $u(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function kg(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Zu=class{static triangulate(e,t,n=2){return wg(e,t,n)}},yo=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];lp(e),cp(n,e);let o=e.length;t.forEach(lp);for(let h=0;h<t.length;h++)s.push(o),o+=t[h].length,cp(n,t[h]);let a=Zu.triangulate(n,s);for(let h=0;h<a.length;h+=3)r.push(a.slice(h,h+3));return r}};function lp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function cp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ya=class i extends lc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Zt=class i extends Qe{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),h=Math.floor(s),l=a+1,d=h+1,u=e/a,m=t/h,c=[],v=[],p=[],g=[];for(let f=0;f<d;f++){let x=f*m-o;for(let _=0;_<l;_++){let y=_*u-r;v.push(y,-x,0),p.push(0,0,1),g.push(_/a),g.push(1-f/h)}}for(let f=0;f<h;f++)for(let x=0;x<a;x++){let _=x+l*f,y=x+l*(f+1),A=x+1+l*(f+1),S=x+1+l*f;c.push(_,y,S),c.push(y,A,S)}this.setIndex(c),this.setAttribute("position",new Fe(v,3)),this.setAttribute("normal",new Fe(p,3)),this.setAttribute("uv",new Fe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Er=class i extends Qe{constructor(e=new or([new Ne(0,.5),new Ne(-.5,-.5),new Ne(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,h=0;if(Array.isArray(e)===!1)l(e);else for(let d=0;d<e.length;d++)l(e[d]),this.addGroup(a,h,d),a+=h,h=0;this.setIndex(n),this.setAttribute("position",new Fe(s,3)),this.setAttribute("normal",new Fe(r,3)),this.setAttribute("uv",new Fe(o,2));function l(d){let u=s.length/3,m=d.extractPoints(t),c=m.shape,v=m.holes;yo.isClockWise(c)===!1&&(c=c.reverse());for(let g=0,f=v.length;g<f;g++){let x=v[g];yo.isClockWise(x)===!0&&(v[g]=x.reverse())}let p=yo.triangulateShape(c,v);for(let g=0,f=v.length;g<f;g++){let x=v[g];c=c.concat(x)}for(let g=0,f=c.length;g<f;g++){let x=c[g];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let g=0,f=p.length;g<f;g++){let x=p[g],_=x[0]+u,y=x[1]+u,A=x[2]+u;n.push(_,y,A),h+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Bg(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function Bg(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var ls=class i extends Qe{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let h=Math.min(o+a,Math.PI),l=0,d=[],u=new W,m=new W,c=[],v=[],p=[],g=[];for(let f=0;f<=n;f++){let x=[],_=f/n,y=0;f===0&&o===0?y=.5/t:f===n&&h===Math.PI&&(y=-.5/t);for(let A=0;A<=t;A++){let S=A/t;u.x=-e*Math.cos(s+S*r)*Math.sin(o+_*a),u.y=e*Math.cos(o+_*a),u.z=e*Math.sin(s+S*r)*Math.sin(o+_*a),v.push(u.x,u.y,u.z),m.copy(u).normalize(),p.push(m.x,m.y,m.z),g.push(S+y,1-_),x.push(l++)}d.push(x)}for(let f=0;f<n;f++)for(let x=0;x<t;x++){let _=d[f][x+1],y=d[f][x],A=d[f+1][x],S=d[f+1][x+1];(f!==0||o>0)&&c.push(_,y,S),(f!==n-1||h<Math.PI)&&c.push(y,A,S)}this.setIndex(c),this.setAttribute("position",new Fe(v,3)),this.setAttribute("normal",new Fe(p,3)),this.setAttribute("uv",new Fe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var $a=class i extends Qe{constructor(e=new Va(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new W,h=new W,l=new Ne,d=new W,u=[],m=[],c=[],v=[];p(),this.setIndex(v),this.setAttribute("position",new Fe(u,3)),this.setAttribute("normal",new Fe(m,3)),this.setAttribute("uv",new Fe(c,2));function p(){for(let _=0;_<t;_++)g(_);g(r===!1?t:0),x(),f()}function g(_){d=e.getPointAt(_/t,d);let y=o.normals[_],A=o.binormals[_];for(let S=0;S<=s;S++){let R=S/s*Math.PI*2,b=Math.sin(R),M=-Math.cos(R);h.x=M*y.x+b*A.x,h.y=M*y.y+b*A.y,h.z=M*y.z+b*A.z,h.normalize(),m.push(h.x,h.y,h.z),a.x=d.x+n*h.x,a.y=d.y+n*h.y,a.z=d.z+n*h.z,u.push(a.x,a.y,a.z)}}function f(){for(let _=1;_<=t;_++)for(let y=1;y<=s;y++){let A=(s+1)*(_-1)+(y-1),S=(s+1)*_+(y-1),R=(s+1)*_+y,b=(s+1)*(_-1)+y;v.push(A,S,b),v.push(S,R,b)}}function x(){for(let _=0;_<=t;_++)for(let y=0;y<=s;y++)l.x=_/t,l.y=y/s,c.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Xu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var dc=class extends rr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pc=class extends rr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Kl(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Og(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Cr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},mc=class extends Cr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vu,endingEnd:Vu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],h=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gu:r=e,a=2*t-n;break;case Hu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Gu:o=e,h=2*n-t;break;case Hu:o=1,h=n+s[1]-s[0];break;default:o=e-1,h=t}let l=(n-t)*.5,d=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(h-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,l=h-a,d=this._offsetPrev,u=this._offsetNext,m=this._weightPrev,c=this._weightNext,v=(n-t)/(s-t),p=v*v,g=p*v,f=-m*g+2*m*p-m*v,x=(1+m)*g+(-1.5-2*m)*p+(-.5+m)*v+1,_=(-1-c)*g+(1.5+c)*p+.5*v,y=c*g-c*p;for(let A=0;A!==a;++A)r[A]=f*o[d+A]+x*o[l+A]+_*o[h+A]+y*o[u+A];return r}},gc=class extends Cr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,l=h-a,d=(n-t)/(s-t),u=1-d;for(let m=0;m!==a;++m)r[m]=o[l+m]*u+o[h+m]*d;return r}},vc=class extends Cr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},pi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Kl(t,this.TimeBufferType),this.values=Kl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Kl(e.times,Array),values:Kl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new mc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Sa:t=this.InterpolantFactoryMethodDiscrete;break;case ec:t=this.InterpolantFactoryMethodLinear;break;case jl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sa;case this.InterpolantFactoryMethodLinear:return ec;case this.InterpolantFactoryMethodSmooth:return jl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let h=n[a];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,h),e=!1;break}if(o!==null&&o>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,h,o),e=!1;break}o=h}if(s!==void 0&&Og(s))for(let a=0,h=s.length;a!==h;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===jl,r=e.length-1,o=1;for(let a=1;a<r;++a){let h=!1,l=e[a],d=e[a+1];if(l!==d&&(a!==1||l!==e[0]))if(s)h=!0;else{let u=a*n,m=u-n,c=u+n;for(let v=0;v!==n;++v){let p=t[u+v];if(p!==t[m+v]||p!==t[c+v]){h=!0;break}}}if(h){if(a!==o){e[o]=e[a];let u=a*n,m=o*n;for(let c=0;c!==n;++c)t[m+c]=t[u+c]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,h=o*n,l=0;l!==n;++l)t[h+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};pi.prototype.ValueTypeName="";pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=ec;var ar=class extends pi{constructor(e,t,n){super(e,t,n)}};ar.prototype.ValueTypeName="bool";ar.prototype.ValueBufferType=Array;ar.prototype.DefaultInterpolation=Sa;ar.prototype.InterpolantFactoryMethodLinear=void 0;ar.prototype.InterpolantFactoryMethodSmooth=void 0;var xc=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}};xc.prototype.ValueTypeName="color";var yc=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}};yc.prototype.ValueTypeName="number";var _c=class extends Cr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=(n-t)/(s-t),l=e*a;for(let d=l+a;l!==d;l+=4)On.slerpFlat(r,0,o,l-a,o,l,h);return r}},Za=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new _c(this.times,this.values,this.getValueSize(),e)}};Za.prototype.ValueTypeName="quaternion";Za.prototype.InterpolantFactoryMethodSmooth=void 0;var lr=class extends pi{constructor(e,t,n){super(e,t,n)}};lr.prototype.ValueTypeName="string";lr.prototype.ValueBufferType=Array;lr.prototype.DefaultInterpolation=Sa;lr.prototype.InterpolantFactoryMethodLinear=void 0;lr.prototype.InterpolantFactoryMethodSmooth=void 0;var bc=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}};bc.prototype.ValueTypeName="vector";var wc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,h,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return h?h(d):d},this.setURLModifier=function(d){return h=d,this},this.addHandler=function(d,u){return l.push(d,u),this},this.removeHandler=function(d){let u=l.indexOf(d);return u!==-1&&l.splice(u,2),this},this.getHandler=function(d){for(let u=0,m=l.length;u<m;u+=2){let c=l[u],v=l[u+1];if(c.global&&(c.lastIndex=0),c.test(d))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},o0=new wc,Mc=class{constructor(e){this.manager=e!==void 0?e:o0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Mc.DEFAULT_MATERIAL_NAME="__DEFAULT";var bn=class extends Ia{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,h=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=d*this.view.offsetY,h=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ds=class extends Qe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Sc=class extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var xf="\\[\\]\\.:\\/",Vg=new RegExp("["+xf+"]","g"),yf="[^"+xf+"]",Gg="[^"+xf.replace("\\.","")+"]",Hg=/((?:WC+[\/:])*)/.source.replace("WC",yf),Wg=/(WCOD+)?/.source.replace("WCOD",Gg),qg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yf),Xg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yf),Yg=new RegExp("^"+Hg+Wg+qg+Xg+"$"),$g=["material","materials","bones","map"],Ju=class{constructor(e,t,n){let s=n||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Vg,"")}static parseTrackName(e){let t=Yg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);$g.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let h=n(a.children);if(h)return h}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===l){l=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=Ju;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uw=new Float32Array(1);var Ja=class extends oc{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var hp=new dt,Rr=class{constructor(e,t,n=0,s=1/0){this.ray=new Ao(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Eo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return hp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hp),this}intersectObject(e,t=!0,n=[]){return Ku(e,this,n,t),n.sort(up),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ku(e[s],this,n,t);return n.sort(up),n}};function up(i,e){return i.distance-e.distance}function Ku(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Ku(r[o],e,t,!0)}}function _f(i,e,t,n){let s=Zg(n);switch(t){case cf:return i*e;case Fo:return i*e/s.components*s.byteLength;case kc:return i*e/s.components*s.byteLength;case uf:return i*e*2/s.components*s.byteLength;case Bc:return i*e*2/s.components*s.byteLength;case hf:return i*e*3/s.components*s.byteLength;case sn:return i*e*4/s.components*s.byteLength;case Oc:return i*e*4/s.components*s.byteLength;case Qa:case el:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case tl:case nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gc:case Wc:return Math.max(i,16)*Math.max(e,8)/4;case Vc:case Hc:return Math.max(i,8)*Math.max(e,8)/2;case qc:case Xc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $c:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Jc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case jc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Qc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case eh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case th:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case nh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ih:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case sh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case rh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case oh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ah:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case lh:case ch:case hh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case uh:case fh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case dh:case ph:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zg(i){switch(i){case Ti:case rf:return{byteLength:1,components:1};case Io:case of:case En:return{byteLength:2,components:1};case Uc:case zc:return{byteLength:2,components:4};case us:case Fc:case mi:return{byteLength:4,components:1};case af:case lf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function P0(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Kg(i){let e=new WeakMap;function t(a,h){let l=a.array,d=a.usage,u=l.byteLength,m=i.createBuffer();i.bindBuffer(h,m),i.bufferData(h,l,d),a.onUploadCallback();let c;if(l instanceof Float32Array)c=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)c=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?c=i.HALF_FLOAT:c=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)c=i.SHORT;else if(l instanceof Uint32Array)c=i.UNSIGNED_INT;else if(l instanceof Int32Array)c=i.INT;else if(l instanceof Int8Array)c=i.BYTE;else if(l instanceof Uint8Array)c=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)c=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:m,type:c,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,h,l){let d=h.array,u=h.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,d);else{u.sort((c,v)=>c.start-v.start);let m=0;for(let c=1;c<u.length;c++){let v=u[m],p=u[c];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++m,u[m]=p)}u.length=m+1;for(let c=0,v=u.length;c<v;c++){let p=u[c];i.bufferSubData(l,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let h=e.get(a);h&&(i.deleteBuffer(h.buffer),e.delete(a))}function o(a,h){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,h));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,h),l.version=a.version}}return{get:s,remove:r,update:o}}var jg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,ev=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,iv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,rv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ov=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,av=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hv=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,uv=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,fv=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,dv=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,pv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,yv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_v=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,bv=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,wv=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Mv=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Sv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Av=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ev=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Lv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Iv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Dv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Fv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Uv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ov=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gv=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Wv=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,qv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xv=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$v=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Jv=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Kv=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,jv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Qv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ex=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ix=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ox=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ax=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ux=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,px=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,gx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_x=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,bx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ax=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Ex=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Px=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ix=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Nx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Fx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Ux=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,zx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Bx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ox=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Vx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,qx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Xx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,$x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Jx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ey=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ty=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ny=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,sy=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ry=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,oy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,ay=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ly=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cy=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,hy=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,uy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,fy=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dy=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,py=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,my=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,gy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vy=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,xy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,yy=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_y=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,by=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,wy=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,My=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ty=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Ay=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ey=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Cy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ry=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Py=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ct={alphahash_fragment:jg,alphahash_pars_fragment:Qg,alphamap_fragment:ev,alphamap_pars_fragment:tv,alphatest_fragment:nv,alphatest_pars_fragment:iv,aomap_fragment:sv,aomap_pars_fragment:rv,batching_pars_vertex:ov,batching_vertex:av,begin_vertex:lv,beginnormal_vertex:cv,bsdfs:hv,iridescence_fragment:uv,bumpmap_pars_fragment:fv,clipping_planes_fragment:dv,clipping_planes_pars_fragment:pv,clipping_planes_pars_vertex:mv,clipping_planes_vertex:gv,color_fragment:vv,color_pars_fragment:xv,color_pars_vertex:yv,color_vertex:_v,common:bv,cube_uv_reflection_fragment:wv,defaultnormal_vertex:Mv,displacementmap_pars_vertex:Sv,displacementmap_vertex:Tv,emissivemap_fragment:Av,emissivemap_pars_fragment:Ev,colorspace_fragment:Cv,colorspace_pars_fragment:Rv,envmap_fragment:Pv,envmap_common_pars_fragment:Lv,envmap_pars_fragment:Iv,envmap_pars_vertex:Dv,envmap_physical_pars_fragment:Wv,envmap_vertex:Nv,fog_vertex:Fv,fog_pars_vertex:Uv,fog_fragment:zv,fog_pars_fragment:kv,gradientmap_pars_fragment:Bv,lightmap_pars_fragment:Ov,lights_lambert_fragment:Vv,lights_lambert_pars_fragment:Gv,lights_pars_begin:Hv,lights_toon_fragment:qv,lights_toon_pars_fragment:Xv,lights_phong_fragment:Yv,lights_phong_pars_fragment:$v,lights_physical_fragment:Zv,lights_physical_pars_fragment:Jv,lights_fragment_begin:Kv,lights_fragment_maps:jv,lights_fragment_end:Qv,logdepthbuf_fragment:ex,logdepthbuf_pars_fragment:tx,logdepthbuf_pars_vertex:nx,logdepthbuf_vertex:ix,map_fragment:sx,map_pars_fragment:rx,map_particle_fragment:ox,map_particle_pars_fragment:ax,metalnessmap_fragment:lx,metalnessmap_pars_fragment:cx,morphinstance_vertex:hx,morphcolor_vertex:ux,morphnormal_vertex:fx,morphtarget_pars_vertex:dx,morphtarget_vertex:px,normal_fragment_begin:mx,normal_fragment_maps:gx,normal_pars_fragment:vx,normal_pars_vertex:xx,normal_vertex:yx,normalmap_pars_fragment:_x,clearcoat_normal_fragment_begin:bx,clearcoat_normal_fragment_maps:wx,clearcoat_pars_fragment:Mx,iridescence_pars_fragment:Sx,opaque_fragment:Tx,packing:Ax,premultiplied_alpha_fragment:Ex,project_vertex:Cx,dithering_fragment:Rx,dithering_pars_fragment:Px,roughnessmap_fragment:Lx,roughnessmap_pars_fragment:Ix,shadowmap_pars_fragment:Dx,shadowmap_pars_vertex:Nx,shadowmap_vertex:Fx,shadowmask_pars_fragment:Ux,skinbase_vertex:zx,skinning_pars_vertex:kx,skinning_vertex:Bx,skinnormal_vertex:Ox,specularmap_fragment:Vx,specularmap_pars_fragment:Gx,tonemapping_fragment:Hx,tonemapping_pars_fragment:Wx,transmission_fragment:qx,transmission_pars_fragment:Xx,uv_pars_fragment:Yx,uv_pars_vertex:$x,uv_vertex:Zx,worldpos_vertex:Jx,background_vert:Kx,background_frag:jx,backgroundCube_vert:Qx,backgroundCube_frag:ey,cube_vert:ty,cube_frag:ny,depth_vert:iy,depth_frag:sy,distanceRGBA_vert:ry,distanceRGBA_frag:oy,equirect_vert:ay,equirect_frag:ly,linedashed_vert:cy,linedashed_frag:hy,meshbasic_vert:uy,meshbasic_frag:fy,meshlambert_vert:dy,meshlambert_frag:py,meshmatcap_vert:my,meshmatcap_frag:gy,meshnormal_vert:vy,meshnormal_frag:xy,meshphong_vert:yy,meshphong_frag:_y,meshphysical_vert:by,meshphysical_frag:wy,meshtoon_vert:My,meshtoon_frag:Sy,points_vert:Ty,points_frag:Ay,shadow_vert:Ey,shadow_frag:Cy,sprite_vert:Ry,sprite_frag:Py},Ve={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},ds={basic:{uniforms:Dn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:Dn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new ft(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:Dn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:Dn([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:Dn([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new ft(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:Dn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:Dn([Ve.points,Ve.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:Dn([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:Dn([Ve.common,Ve.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:Dn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:Dn([Ve.sprite,Ve.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:Dn([Ve.common,Ve.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:Dn([Ve.lights,Ve.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};ds.physical={uniforms:Dn([ds.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var mh={r:0,b:0,g:0},Nr=new yn,Ly=new dt;function Iy(i,e,t,n,s,r,o){let a=new ft(0),h=r===!0?0:1,l,d,u=null,m=0,c=null;function v(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?t:e).get(y)),y}function p(_){let y=!1,A=v(_);A===null?f(a,h):A&&A.isColor&&(f(A,1),y=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,y){let A=v(y);A&&(A.isCubeTexture||A.mapping===Ka)?(d===void 0&&(d=new Ue(new os(1,1,1),new Rt({name:"BackgroundCubeMaterial",uniforms:Dr(ds.backgroundCube.uniforms),vertexShader:ds.backgroundCube.vertexShader,fragmentShader:ds.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(S,R,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Nr.copy(y.backgroundRotation),Nr.x*=-1,Nr.y*=-1,Nr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Nr.y*=-1,Nr.z*=-1),d.material.uniforms.envMap.value=A,d.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Ly.makeRotationFromEuler(Nr)),d.material.toneMapped=mt.getTransfer(A.colorSpace)!==St,(u!==A||m!==A.version||c!==i.toneMapping)&&(d.material.needsUpdate=!0,u=A,m=A.version,c=i.toneMapping),d.layers.enableAll(),_.unshift(d,d.geometry,d.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Ue(new Zt(2,2),new Rt({name:"BackgroundMaterial",uniforms:Dr(ds.background.uniforms),vertexShader:ds.background.vertexShader,fragmentShader:ds.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=mt.getTransfer(A.colorSpace)!==St,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||m!==A.version||c!==i.toneMapping)&&(l.material.needsUpdate=!0,u=A,m=A.version,c=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function f(_,y){_.getRGB(mh,gf(i)),n.buffers.color.setClear(mh.r,mh.g,mh.b,y,o)}function x(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),h=y,f(a,h)},getClearAlpha:function(){return h},setClearAlpha:function(_){h=_,f(a,h)},render:p,addToRenderList:g,dispose:x}}function Dy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,o=!1;function a(w,C,P,O,F){let V=!1,B=u(O,P,C);r!==B&&(r=B,l(r.object)),V=c(w,O,P,F),V&&v(w,O,P,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,y(w,C,P,O),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function h(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function d(w){return i.deleteVertexArray(w)}function u(w,C,P){let O=P.wireframe===!0,F=n[w.id];F===void 0&&(F={},n[w.id]=F);let V=F[C.id];V===void 0&&(V={},F[C.id]=V);let B=V[O];return B===void 0&&(B=m(h()),V[O]=B),B}function m(w){let C=[],P=[],O=[];for(let F=0;F<t;F++)C[F]=0,P[F]=0,O[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:P,attributeDivisors:O,object:w,attributes:{},index:null}}function c(w,C,P,O){let F=r.attributes,V=C.attributes,B=0,X=P.getAttributes();for(let k in X)if(X[k].location>=0){let J=F[k],$=V[k];if($===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&($=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&($=w.instanceColor)),J===void 0||J.attribute!==$||$&&J.data!==$.data)return!0;B++}return r.attributesNum!==B||r.index!==O}function v(w,C,P,O){let F={},V=C.attributes,B=0,X=P.getAttributes();for(let k in X)if(X[k].location>=0){let J=V[k];J===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(J=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(J=w.instanceColor));let $={};$.attribute=J,J&&J.data&&($.data=J.data),F[k]=$,B++}r.attributes=F,r.attributesNum=B,r.index=O}function p(){let w=r.newAttributes;for(let C=0,P=w.length;C<P;C++)w[C]=0}function g(w){f(w,0)}function f(w,C){let P=r.newAttributes,O=r.enabledAttributes,F=r.attributeDivisors;P[w]=1,O[w]===0&&(i.enableVertexAttribArray(w),O[w]=1),F[w]!==C&&(i.vertexAttribDivisor(w,C),F[w]=C)}function x(){let w=r.newAttributes,C=r.enabledAttributes;for(let P=0,O=C.length;P<O;P++)C[P]!==w[P]&&(i.disableVertexAttribArray(P),C[P]=0)}function _(w,C,P,O,F,V,B){B===!0?i.vertexAttribIPointer(w,C,P,F,V):i.vertexAttribPointer(w,C,P,O,F,V)}function y(w,C,P,O){p();let F=O.attributes,V=P.getAttributes(),B=C.defaultAttributeValues;for(let X in V){let k=V[X];if(k.location>=0){let re=F[X];if(re===void 0&&(X==="instanceMatrix"&&w.instanceMatrix&&(re=w.instanceMatrix),X==="instanceColor"&&w.instanceColor&&(re=w.instanceColor)),re!==void 0){let J=re.normalized,$=re.itemSize,ne=e.get(re);if(ne===void 0)continue;let ae=ne.buffer,L=ne.type,he=ne.bytesPerElement,G=L===i.INT||L===i.UNSIGNED_INT||re.gpuType===Fc;if(re.isInterleavedBufferAttribute){let K=re.data,te=K.stride,ve=re.offset;if(K.isInstancedInterleavedBuffer){for(let we=0;we<k.locationSize;we++)f(k.location+we,K.meshPerAttribute);w.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let we=0;we<k.locationSize;we++)g(k.location+we);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let we=0;we<k.locationSize;we++)_(k.location+we,$/k.locationSize,L,J,te*he,(ve+$/k.locationSize*we)*he,G)}else{if(re.isInstancedBufferAttribute){for(let K=0;K<k.locationSize;K++)f(k.location+K,re.meshPerAttribute);w.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let K=0;K<k.locationSize;K++)g(k.location+K);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let K=0;K<k.locationSize;K++)_(k.location+K,$/k.locationSize,L,J,$*he,$/k.locationSize*K*he,G)}}else if(B!==void 0){let J=B[X];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(k.location,J);break;case 3:i.vertexAttrib3fv(k.location,J);break;case 4:i.vertexAttrib4fv(k.location,J);break;default:i.vertexAttrib1fv(k.location,J)}}}}x()}function A(){b();for(let w in n){let C=n[w];for(let P in C){let O=C[P];for(let F in O)d(O[F].object),delete O[F];delete C[P]}delete n[w]}}function S(w){if(n[w.id]===void 0)return;let C=n[w.id];for(let P in C){let O=C[P];for(let F in O)d(O[F].object),delete O[F];delete C[P]}delete n[w.id]}function R(w){for(let C in n){let P=n[C];if(P[w.id]===void 0)continue;let O=P[w.id];for(let F in O)d(O[F].object),delete O[F];delete P[w.id]}}function b(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:b,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfProgram:R,initAttributes:p,enableAttribute:g,disableUnusedAttributes:x}}function Ny(i,e,t){let n;function s(l){n=l}function r(l,d){i.drawArrays(n,l,d),t.update(d,n,1)}function o(l,d,u){u!==0&&(i.drawArraysInstanced(n,l,d,u),t.update(d,n,u))}function a(l,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,u);let c=0;for(let v=0;v<u;v++)c+=d[v];t.update(c,n,1)}function h(l,d,u,m){if(u===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let v=0;v<l.length;v++)o(l[v],d[v],m[v]);else{c.multiDrawArraysInstancedWEBGL(n,l,0,d,0,m,0,u);let v=0;for(let p=0;p<u;p++)v+=d[p]*m[p];t.update(v,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=h}function Fy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==sn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let b=R===En&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Ti&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==mi&&!b)}function h(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",d=h(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);let u=t.logarithmicDepthBuffer===!0,m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=v>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:m,maxTextures:c,maxVertexTextures:v,maxTextureSize:p,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:A,maxSamples:S}}function Uy(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ts,a=new st,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(u,m){let c=u.length!==0||m||n!==0||s;return s=m,n=u.length,c},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,m){t=d(u,m,0)},this.setState=function(u,m,c){let v=u.clippingPlanes,p=u.clipIntersection,g=u.clipShadows,f=i.get(u);if(!s||v===null||v.length===0||r&&!g)r?d(null):l();else{let x=r?0:n,_=x*4,y=f.clippingState||null;h.value=y,y=d(v,m,_,c);for(let A=0;A!==_;++A)y[A]=t[A];f.clippingState=y,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=x}};function l(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(u,m,c,v){let p=u!==null?u.length:0,g=null;if(p!==0){if(g=h.value,v!==!0||g===null){let f=c+p*4,x=m.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<f)&&(g=new Float32Array(f));for(let _=0,y=c;_!==p;++_,y+=4)o.copy(u[_]).applyMatrix4(x,a),o.normal.toArray(g,y),g[y+3]=o.constant}h.value=g,h.needsUpdate=!0}return e.numPlanes=p,e.numIntersection=0,g}}function zy(i){let e=new WeakMap;function t(o,a){return a===Ic?o.mapping=Lr:a===Dc&&(o.mapping=Ir),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ic||a===Dc)if(e.has(o)){let h=e.get(o).texture;return t(h,o.mapping)}else{let h=o.image;if(h&&h.height>0){let l=new rc(h.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let h=e.get(a);h!==void 0&&(e.delete(a),h.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var zo=4,a0=[.125,.215,.35,.446,.526,.582],zr=20,bf=new bn,l0=new ft,wf=null,Mf=0,Sf=0,Tf=!1,Ur=(1+Math.sqrt(5))/2,Uo=1/Ur,c0=[new W(-Ur,Uo,0),new W(Ur,Uo,0),new W(-Uo,0,Ur),new W(Uo,0,Ur),new W(0,Ur,-Uo),new W(0,Ur,Uo),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],ky=new W,xh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=ky}=r;wf=this._renderer.getRenderTarget(),Mf=this._renderer.getActiveCubeFace(),Sf=this._renderer.getActiveMipmapLevel(),Tf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,n,s,h,a),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=f0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=u0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(wf,Mf,Sf),this._renderer.xr.enabled=Tf,e.scissorTest=!1,gh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Lr||e.mapping===Ir?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),wf=this._renderer.getRenderTarget(),Mf=this._renderer.getActiveCubeFace(),Sf=this._renderer.getActiveMipmapLevel(),Tf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:At,minFilter:At,generateMipmaps:!1,type:En,format:sn,colorSpace:Ps,depthBuffer:!1},s=h0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=h0(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=By(r)),this._blurMaterial=Oy(r,e,t)}return s}_compileMaterial(e){let t=new Ue(this._lodPlanes[0],e);this._renderer.compile(t,bf)}_sceneToCubeUV(e,t,n,s,r){let h=new nn(90,1,t,n),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,m=u.autoClear,c=u.toneMapping;u.getClearColor(l0),u.toneMapping=qi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let p=new Ra({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),g=new Ue(new os,p),f=!1,x=e.background;x?x.isColor&&(p.color.copy(x),e.background=null,f=!0):(p.color.copy(l0),f=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(h.up.set(0,l[_],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x+d[_],r.y,r.z)):y===1?(h.up.set(0,0,l[_]),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y+d[_],r.z)):(h.up.set(0,l[_],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y,r.z+d[_]));let A=this._cubeSize;gh(s,y*A,_>2?A:0,A,A),u.setRenderTarget(s),f&&u.render(g,h),u.render(e,h)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=c,u.autoClear=m,e.background=x}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Lr||e.mapping===Ir;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=f0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=u0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ue(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let h=this._cubeSize;gh(t,0,0,3*h,2*h),n.setRenderTarget(t),n.render(o,bf)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=c0[(s-r-1)%c0.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let h=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,u=new Ue(this._lodPlanes[s],l),m=l.uniforms,c=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*c):2*Math.PI/(2*zr-1),p=r/v,g=isFinite(r)?1+Math.floor(d*p):zr;g>zr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${zr}`);let f=[],x=0;for(let R=0;R<zr;++R){let b=R/p,M=Math.exp(-b*b/2);f.push(M),R===0?x+=M:R<g&&(x+=2*M)}for(let R=0;R<f.length;R++)f[R]=f[R]/x;m.envMap.value=e.texture,m.samples.value=g,m.weights.value=f,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);let{_lodMax:_}=this;m.dTheta.value=v,m.mipInt.value=_-n;let y=this._sizeLods[s],A=3*y*(s>_-zo?s-_+zo:0),S=4*(this._cubeSize-y);gh(t,A,S,3*y,2*y),h.setRenderTarget(t),h.render(u,bf)}};function By(i){let e=[],t=[],n=[],s=i,r=i-zo+1+a0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let h=1/a;o>i-zo?h=a0[o-i+zo-1]:o===0&&(h=0),n.push(h);let l=1/(a-2),d=-l,u=1+l,m=[d,d,u,d,u,u,d,d,u,u,d,u],c=6,v=6,p=3,g=2,f=1,x=new Float32Array(p*v*c),_=new Float32Array(g*v*c),y=new Float32Array(f*v*c);for(let S=0;S<c;S++){let R=S%3*2/3-1,b=S>2?0:-1,M=[R,b,0,R+2/3,b,0,R+2/3,b+1,0,R,b,0,R+2/3,b+1,0,R,b+1,0];x.set(M,p*v*S),_.set(m,g*v*S);let w=[S,S,S,S,S,S];y.set(w,f*v*S)}let A=new Qe;A.setAttribute("position",new Bt(x,p)),A.setAttribute("uv",new Bt(_,g)),A.setAttribute("faceIndex",new Bt(y,f)),e.push(A),s>zo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function h0(i,e,t){let n=new Et(i,e,t);return n.texture.mapping=Ka,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function gh(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Oy(i,e,t){let n=new Float32Array(zr),s=new W(0,1,0);return new Rt({name:"SphericalGaussianBlur",defines:{n:zr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ff(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ns,depthTest:!1,depthWrite:!1})}function u0(){return new Rt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ff(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ns,depthTest:!1,depthWrite:!1})}function f0(){return new Rt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ff(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ns,depthTest:!1,depthWrite:!1})}function Ff(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Vy(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let h=a.mapping,l=h===Ic||h===Dc,d=h===Lr||h===Ir;if(l||d){let u=e.get(a),m=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return t===null&&(t=new xh(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let c=a.image;return l&&c&&c.height>0||d&&c&&s(c)?(t===null&&(t=new xh(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let h=0,l=6;for(let d=0;d<l;d++)a[d]!==void 0&&h++;return h===l}function r(a){let h=a.target;h.removeEventListener("dispose",r);let l=e.get(h);l!==void 0&&(e.delete(h),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Gy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Mo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Hy(i,e,t,n){let s={},r=new WeakMap;function o(u){let m=u.target;m.index!==null&&e.remove(m.index);for(let v in m.attributes)e.remove(m.attributes[v]);m.removeEventListener("dispose",o),delete s[m.id];let c=r.get(m);c&&(e.remove(c),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function a(u,m){return s[m.id]===!0||(m.addEventListener("dispose",o),s[m.id]=!0,t.memory.geometries++),m}function h(u){let m=u.attributes;for(let c in m)e.update(m[c],i.ARRAY_BUFFER)}function l(u){let m=[],c=u.index,v=u.attributes.position,p=0;if(c!==null){let x=c.array;p=c.version;for(let _=0,y=x.length;_<y;_+=3){let A=x[_+0],S=x[_+1],R=x[_+2];m.push(A,S,S,R,R,A)}}else if(v!==void 0){let x=v.array;p=v.version;for(let _=0,y=x.length/3-1;_<y;_+=3){let A=_+0,S=_+1,R=_+2;m.push(A,S,S,R,R,A)}}else return;let g=new(mf(m)?La:Pa)(m,1);g.version=p;let f=r.get(u);f&&e.remove(f),r.set(u,g)}function d(u){let m=r.get(u);if(m){let c=u.index;c!==null&&m.version<c.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:h,getWireframeAttribute:d}}function Wy(i,e,t){let n;function s(m){n=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function h(m,c){i.drawElements(n,c,r,m*o),t.update(c,n,1)}function l(m,c,v){v!==0&&(i.drawElementsInstanced(n,c,r,m*o,v),t.update(c,n,v))}function d(m,c,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,c,0,r,m,0,v);let g=0;for(let f=0;f<v;f++)g+=c[f];t.update(g,n,1)}function u(m,c,v,p){if(v===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<m.length;f++)l(m[f]/o,c[f],p[f]);else{g.multiDrawElementsInstancedWEBGL(n,c,0,r,m,0,p,0,v);let f=0;for(let x=0;x<v;x++)f+=c[x]*p[x];t.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=h,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function qy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Xy(i,e,t){let n=new WeakMap,s=new _t;function r(o,a,h){let l=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=d!==void 0?d.length:0,m=n.get(a);if(m===void 0||m.count!==u){let M=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",M)};m!==void 0&&m.texture.dispose();let c=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],_=0;c===!0&&(_=1),v===!0&&(_=2),p===!0&&(_=3);let y=a.attributes.position.count*_,A=1;y>e.maxTextureSize&&(A=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*A*4*u),R=new Ca(S,y,A,u);R.type=mi,R.needsUpdate=!0;let b=_*4;for(let w=0;w<u;w++){let C=g[w],P=f[w],O=x[w],F=y*A*4*w;for(let V=0;V<C.count;V++){let B=V*b;c===!0&&(s.fromBufferAttribute(C,V),S[F+B+0]=s.x,S[F+B+1]=s.y,S[F+B+2]=s.z,S[F+B+3]=0),v===!0&&(s.fromBufferAttribute(P,V),S[F+B+4]=s.x,S[F+B+5]=s.y,S[F+B+6]=s.z,S[F+B+7]=0),p===!0&&(s.fromBufferAttribute(O,V),S[F+B+8]=s.x,S[F+B+9]=s.y,S[F+B+10]=s.z,S[F+B+11]=O.itemSize===4?s.w:1)}}m={count:u,texture:R,size:new Ne(y,A)},n.set(a,m),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let c=0;for(let p=0;p<l.length;p++)c+=l[p];let v=a.morphTargetsRelative?1:1-c;h.getUniforms().setValue(i,"morphTargetBaseInfluence",v),h.getUniforms().setValue(i,"morphTargetInfluences",l)}h.getUniforms().setValue(i,"morphTargetsTexture",m.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function Yy(i,e,t,n){let s=new WeakMap;function r(h){let l=n.render.frame,d=h.geometry,u=e.get(h,d);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),h.isInstancedMesh&&(h.hasEventListener("dispose",a)===!1&&h.addEventListener("dispose",a),s.get(h)!==l&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),s.set(h,l))),h.isSkinnedMesh){let m=h.skeleton;s.get(m)!==l&&(m.update(),s.set(m,l))}return u}function o(){s=new WeakMap}function a(h){let l=h.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var L0=new $n,d0=new Sr(1,1),I0=new Ca,D0=new To,N0=new Da,p0=[],m0=[],g0=new Float32Array(16),v0=new Float32Array(9),x0=new Float32Array(4);function Bo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=p0[s];if(r===void 0&&(r=new Float32Array(s),p0[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function hn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function un(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function _h(i,e){let t=m0[e];t===void 0&&(t=new Int32Array(e),m0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function $y(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Zy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2fv(this.addr,e),un(t,e)}}function Jy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(hn(t,e))return;i.uniform3fv(this.addr,e),un(t,e)}}function Ky(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4fv(this.addr,e),un(t,e)}}function jy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),un(t,e)}else{if(hn(t,n))return;x0.set(n),i.uniformMatrix2fv(this.addr,!1,x0),un(t,n)}}function Qy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),un(t,e)}else{if(hn(t,n))return;v0.set(n),i.uniformMatrix3fv(this.addr,!1,v0),un(t,n)}}function e2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),un(t,e)}else{if(hn(t,n))return;g0.set(n),i.uniformMatrix4fv(this.addr,!1,g0),un(t,n)}}function t2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function n2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2iv(this.addr,e),un(t,e)}}function i2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3iv(this.addr,e),un(t,e)}}function s2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4iv(this.addr,e),un(t,e)}}function r2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function o2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2uiv(this.addr,e),un(t,e)}}function a2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3uiv(this.addr,e),un(t,e)}}function l2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4uiv(this.addr,e),un(t,e)}}function c2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(d0.compareFunction=ff,r=d0):r=L0,t.setTexture2D(e||r,s)}function h2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||D0,s)}function u2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||N0,s)}function f2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||I0,s)}function d2(i){switch(i){case 5126:return $y;case 35664:return Zy;case 35665:return Jy;case 35666:return Ky;case 35674:return jy;case 35675:return Qy;case 35676:return e2;case 5124:case 35670:return t2;case 35667:case 35671:return n2;case 35668:case 35672:return i2;case 35669:case 35673:return s2;case 5125:return r2;case 36294:return o2;case 36295:return a2;case 36296:return l2;case 35678:case 36198:case 36298:case 36306:case 35682:return c2;case 35679:case 36299:case 36307:return h2;case 35680:case 36300:case 36308:case 36293:return u2;case 36289:case 36303:case 36311:case 36292:return f2}}function p2(i,e){i.uniform1fv(this.addr,e)}function m2(i,e){let t=Bo(e,this.size,2);i.uniform2fv(this.addr,t)}function g2(i,e){let t=Bo(e,this.size,3);i.uniform3fv(this.addr,t)}function v2(i,e){let t=Bo(e,this.size,4);i.uniform4fv(this.addr,t)}function x2(i,e){let t=Bo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function y2(i,e){let t=Bo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function _2(i,e){let t=Bo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function b2(i,e){i.uniform1iv(this.addr,e)}function w2(i,e){i.uniform2iv(this.addr,e)}function M2(i,e){i.uniform3iv(this.addr,e)}function S2(i,e){i.uniform4iv(this.addr,e)}function T2(i,e){i.uniform1uiv(this.addr,e)}function A2(i,e){i.uniform2uiv(this.addr,e)}function E2(i,e){i.uniform3uiv(this.addr,e)}function C2(i,e){i.uniform4uiv(this.addr,e)}function R2(i,e,t){let n=this.cache,s=e.length,r=_h(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||L0,r[o])}function P2(i,e,t){let n=this.cache,s=e.length,r=_h(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||D0,r[o])}function L2(i,e,t){let n=this.cache,s=e.length,r=_h(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||N0,r[o])}function I2(i,e,t){let n=this.cache,s=e.length,r=_h(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||I0,r[o])}function D2(i){switch(i){case 5126:return p2;case 35664:return m2;case 35665:return g2;case 35666:return v2;case 35674:return x2;case 35675:return y2;case 35676:return _2;case 5124:case 35670:return b2;case 35667:case 35671:return w2;case 35668:case 35672:return M2;case 35669:case 35673:return S2;case 5125:return T2;case 36294:return A2;case 36295:return E2;case 36296:return C2;case 35678:case 36198:case 36298:case 36306:case 35682:return R2;case 35679:case 36299:case 36307:return P2;case 35680:case 36300:case 36308:case 36293:return L2;case 36289:case 36303:case 36311:case 36292:return I2}}var Ef=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=d2(t.type)}},Cf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=D2(t.type)}},Rf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Af=/(\w+)(\])?(\[|\.)?/g;function y0(i,e){i.seq.push(e),i.map[e.id]=e}function N2(i,e,t){let n=i.name,s=n.length;for(Af.lastIndex=0;;){let r=Af.exec(n),o=Af.lastIndex,a=r[1],h=r[2]==="]",l=r[3];if(h&&(a=a|0),l===void 0||l==="["&&o+2===s){y0(t,l===void 0?new Ef(a,i,e):new Cf(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Rf(a),y0(t,u)),t=u}}}var ko=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);N2(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],h=n[a.id];h.needsUpdate!==!1&&a.setValue(e,h.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function _0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var F2=37297,U2=0;function z2(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var b0=new st;function k2(i){mt._getMatrix(b0,mt.workingColorSpace,i);let e=`mat3( ${b0.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case Ta:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function w0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+z2(i.getShaderSource(e),a)}else return r}function B2(i,e){let t=k2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function O2(i,e){let t;switch(e){case Dp:t="Linear";break;case Np:t="Reinhard";break;case Fp:t="Cineon";break;case Up:t="ACESFilmic";break;case kp:t="AgX";break;case Bp:t="Neutral";break;case zp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var vh=new W;function V2(){mt.getLuminanceCoefficients(vh);let i=vh.x.toFixed(4),e=vh.y.toFixed(4),t=vh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function G2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(il).join(`
`)}function H2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function W2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function il(i){return i!==""}function M0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function S0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var q2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pf(i){return i.replace(q2,Y2)}var X2=new Map;function Y2(i,e){let t=ct[e];if(t===void 0){let n=X2.get(e);if(n!==void 0)t=ct[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Pf(t)}var $2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function T0(i){return i.replace($2,Z2)}function Z2(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function A0(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function J2(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Qu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===pp?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===cs&&(e="SHADOWMAP_TYPE_VSM"),e}function K2(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Lr:case Ir:e="ENVMAP_TYPE_CUBE";break;case Ka:e="ENVMAP_TYPE_CUBE_UV";break}return e}function j2(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ir:e="ENVMAP_MODE_REFRACTION";break}return e}function Q2(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case nf:e="ENVMAP_BLENDING_MULTIPLY";break;case Lp:e="ENVMAP_BLENDING_MIX";break;case Ip:e="ENVMAP_BLENDING_ADD";break}return e}function e_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function t_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,h=J2(t),l=K2(t),d=j2(t),u=Q2(t),m=e_(t),c=G2(t),v=H2(r),p=s.createProgram(),g,f,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(il).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(il).join(`
`),f.length>0&&(f+=`
`)):(g=[A0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(il).join(`
`),f=[A0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qi?"#define TONE_MAPPING":"",t.toneMapping!==qi?ct.tonemapping_pars_fragment:"",t.toneMapping!==qi?O2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,B2("linearToOutputTexel",t.outputColorSpace),V2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(il).join(`
`)),o=Pf(o),o=M0(o,t),o=S0(o,t),a=Pf(a),a=M0(a,t),a=S0(a,t),o=T0(o),a=T0(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",t.glslVersion===df?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===df?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=x+g+o,y=x+f+a,A=_0(s,s.VERTEX_SHADER,_),S=_0(s,s.FRAGMENT_SHADER,y);s.attachShader(p,A),s.attachShader(p,S),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function R(C){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(A)||"",F=s.getShaderInfoLog(S)||"",V=P.trim(),B=O.trim(),X=F.trim(),k=!0,re=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,A,S);else{let J=w0(s,A,"vertex"),$=w0(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+V+`
`+J+`
`+$)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(B===""||X==="")&&(re=!1);re&&(C.diagnostics={runnable:k,programLog:V,vertexShader:{log:B,prefix:g},fragmentShader:{log:X,prefix:f}})}s.deleteShader(A),s.deleteShader(S),b=new ko(s,p),M=W2(s,p)}let b;this.getUniforms=function(){return b===void 0&&R(this),b};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(p,F2)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=U2++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=A,this.fragmentShader=S,this}var n_=0,Lf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new If(e),t.set(e,n)),n}},If=class{constructor(e){this.id=n_++,this.code=e,this.usedTimes=0}};function i_(i,e,t,n,s,r,o){let a=new Eo,h=new Lf,l=new Set,d=[],u=s.logarithmicDepthBuffer,m=s.vertexTextures,c=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,w,C,P,O){let F=P.fog,V=O.geometry,B=M.isMeshStandardMaterial?P.environment:null,X=(M.isMeshStandardMaterial?t:e).get(M.envMap||B),k=X&&X.mapping===Ka?X.image.height:null,re=v[M.type];M.precision!==null&&(c=s.getMaxPrecision(M.precision),c!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",c,"instead."));let J=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,$=J!==void 0?J.length:0,ne=0;V.morphAttributes.position!==void 0&&(ne=1),V.morphAttributes.normal!==void 0&&(ne=2),V.morphAttributes.color!==void 0&&(ne=3);let ae,L,he,G;if(re){let at=ds[re];ae=at.vertexShader,L=at.fragmentShader}else ae=M.vertexShader,L=M.fragmentShader,h.update(M),he=h.getVertexShaderID(M),G=h.getFragmentShaderID(M);let K=i.getRenderTarget(),te=i.state.buffers.depth.getReversed(),ve=O.isInstancedMesh===!0,we=O.isBatchedMesh===!0,ze=!!M.map,Ce=!!M.matcap,U=!!X,Xe=!!M.aoMap,ke=!!M.lightMap,Le=!!M.bumpMap,Y=!!M.normalMap,Se=!!M.displacementMap,pe=!!M.emissiveMap,Me=!!M.metalnessMap,We=!!M.roughnessMap,Te=M.anisotropy>0,N=M.clearcoat>0,E=M.dispersion>0,j=M.iridescence>0,T=M.sheen>0,D=M.transmission>0,H=Te&&!!M.anisotropyMap,q=N&&!!M.clearcoatMap,Q=N&&!!M.clearcoatNormalMap,ce=N&&!!M.clearcoatRoughnessMap,me=j&&!!M.iridescenceMap,ee=j&&!!M.iridescenceThicknessMap,be=T&&!!M.sheenColorMap,Re=T&&!!M.sheenRoughnessMap,Ie=!!M.specularMap,Ee=!!M.specularColorMap,Oe=!!M.specularIntensityMap,Z=D&&!!M.transmissionMap,le=D&&!!M.thicknessMap,ye=!!M.gradientMap,De=!!M.alphaMap,_e=M.alphaTest>0,ge=!!M.alphaHash,Be=!!M.extensions,nt=qi;M.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(nt=i.toneMapping);let yt={shaderID:re,shaderType:M.type,shaderName:M.name,vertexShader:ae,fragmentShader:L,defines:M.defines,customVertexShaderID:he,customFragmentShaderID:G,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:c,batching:we,batchingColor:we&&O._colorsTexture!==null,instancing:ve,instancingColor:ve&&O.instanceColor!==null,instancingMorph:ve&&O.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Ps,alphaToCoverage:!!M.alphaToCoverage,map:ze,matcap:Ce,envMap:U,envMapMode:U&&X.mapping,envMapCubeUVHeight:k,aoMap:Xe,lightMap:ke,bumpMap:Le,normalMap:Y,displacementMap:m&&Se,emissiveMap:pe,normalMapObjectSpace:Y&&M.normalMapType===Wp,normalMapTangentSpace:Y&&M.normalMapType===Hp,metalnessMap:Me,roughnessMap:We,anisotropy:Te,anisotropyMap:H,clearcoat:N,clearcoatMap:q,clearcoatNormalMap:Q,clearcoatRoughnessMap:ce,dispersion:E,iridescence:j,iridescenceMap:me,iridescenceThicknessMap:ee,sheen:T,sheenColorMap:be,sheenRoughnessMap:Re,specularMap:Ie,specularColorMap:Ee,specularIntensityMap:Oe,transmission:D,transmissionMap:Z,thicknessMap:le,gradientMap:ye,opaque:M.transparent===!1&&M.blending===wr&&M.alphaToCoverage===!1,alphaMap:De,alphaTest:_e,alphaHash:ge,combine:M.combine,mapUv:ze&&p(M.map.channel),aoMapUv:Xe&&p(M.aoMap.channel),lightMapUv:ke&&p(M.lightMap.channel),bumpMapUv:Le&&p(M.bumpMap.channel),normalMapUv:Y&&p(M.normalMap.channel),displacementMapUv:Se&&p(M.displacementMap.channel),emissiveMapUv:pe&&p(M.emissiveMap.channel),metalnessMapUv:Me&&p(M.metalnessMap.channel),roughnessMapUv:We&&p(M.roughnessMap.channel),anisotropyMapUv:H&&p(M.anisotropyMap.channel),clearcoatMapUv:q&&p(M.clearcoatMap.channel),clearcoatNormalMapUv:Q&&p(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&p(M.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&p(M.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&p(M.iridescenceThicknessMap.channel),sheenColorMapUv:be&&p(M.sheenColorMap.channel),sheenRoughnessMapUv:Re&&p(M.sheenRoughnessMap.channel),specularMapUv:Ie&&p(M.specularMap.channel),specularColorMapUv:Ee&&p(M.specularColorMap.channel),specularIntensityMapUv:Oe&&p(M.specularIntensityMap.channel),transmissionMapUv:Z&&p(M.transmissionMap.channel),thicknessMapUv:le&&p(M.thicknessMap.channel),alphaMapUv:De&&p(M.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Y||Te),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!V.attributes.uv&&(ze||De),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:te,skinning:O.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ne,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:ze&&M.map.isVideoTexture===!0&&mt.getTransfer(M.map.colorSpace)===St,decodeVideoTextureEmissive:pe&&M.emissiveMap.isVideoTexture===!0&&mt.getTransfer(M.emissiveMap.colorSpace)===St,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Pt,flipSided:M.side===cn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Be&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&M.extensions.multiDraw===!0||we)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return yt.vertexUv1s=l.has(1),yt.vertexUv2s=l.has(2),yt.vertexUv3s=l.has(3),l.clear(),yt}function f(M){let w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(let C in M.defines)w.push(C),w.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(x(w,M),_(w,M),w.push(i.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function x(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function _(M,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){let w=v[M.type],C;if(w){let P=ds[w];C=t0.clone(P.uniforms)}else C=M.uniforms;return C}function A(M,w){let C;for(let P=0,O=d.length;P<O;P++){let F=d[P];if(F.cacheKey===w){C=F,++C.usedTimes;break}}return C===void 0&&(C=new t_(i,w,M,r),d.push(C)),C}function S(M){if(--M.usedTimes===0){let w=d.indexOf(M);d[w]=d[d.length-1],d.pop(),M.destroy()}}function R(M){h.remove(M)}function b(){h.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:y,acquireProgram:A,releaseProgram:S,releaseShaderCache:R,programs:d,dispose:b}}function s_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,h){i.get(o)[a]=h}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function r_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function E0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function C0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,m,c,v,p,g){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:m,material:c,groupOrder:v,renderOrder:u.renderOrder,z:p,group:g},i[e]=f):(f.id=u.id,f.object=u,f.geometry=m,f.material=c,f.groupOrder=v,f.renderOrder=u.renderOrder,f.z=p,f.group=g),e++,f}function a(u,m,c,v,p,g){let f=o(u,m,c,v,p,g);c.transmission>0?n.push(f):c.transparent===!0?s.push(f):t.push(f)}function h(u,m,c,v,p,g){let f=o(u,m,c,v,p,g);c.transmission>0?n.unshift(f):c.transparent===!0?s.unshift(f):t.unshift(f)}function l(u,m){t.length>1&&t.sort(u||r_),n.length>1&&n.sort(m||E0),s.length>1&&s.sort(m||E0)}function d(){for(let u=e,m=i.length;u<m;u++){let c=i[u];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:h,finish:d,sort:l}}function o_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new C0,i.set(n,[o])):s>=r.length?(o=new C0,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function a_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new W,color:new ft};break;case"SpotLight":t={position:new W,direction:new W,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new ft,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":t={color:new ft,position:new W,halfWidth:new W,halfHeight:new W};break}return i[e.id]=t,t}}}function l_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var c_=0;function h_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function u_(i){let e=new a_,t=l_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new W);let s=new W,r=new dt,o=new dt;function a(l){let d=0,u=0,m=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let c=0,v=0,p=0,g=0,f=0,x=0,_=0,y=0,A=0,S=0,R=0;l.sort(h_);for(let M=0,w=l.length;M<w;M++){let C=l[M],P=C.color,O=C.intensity,F=C.distance,V=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)d+=P.r*O,u+=P.g*O,m+=P.b*O;else if(C.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(C.sh.coefficients[B],O);R++}else if(C.isDirectionalLight){let B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let X=C.shadow,k=t.get(C);k.shadowIntensity=X.intensity,k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,n.directionalShadow[c]=k,n.directionalShadowMap[c]=V,n.directionalShadowMatrix[c]=C.shadow.matrix,x++}n.directional[c]=B,c++}else if(C.isSpotLight){let B=e.get(C);B.position.setFromMatrixPosition(C.matrixWorld),B.color.copy(P).multiplyScalar(O),B.distance=F,B.coneCos=Math.cos(C.angle),B.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),B.decay=C.decay,n.spot[p]=B;let X=C.shadow;if(C.map&&(n.spotLightMap[A]=C.map,A++,X.updateMatrices(C),C.castShadow&&S++),n.spotLightMatrix[p]=X.matrix,C.castShadow){let k=t.get(C);k.shadowIntensity=X.intensity,k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,n.spotShadow[p]=k,n.spotShadowMap[p]=V,y++}p++}else if(C.isRectAreaLight){let B=e.get(C);B.color.copy(P).multiplyScalar(O),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=B,g++}else if(C.isPointLight){let B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),B.distance=C.distance,B.decay=C.decay,C.castShadow){let X=C.shadow,k=t.get(C);k.shadowIntensity=X.intensity,k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,k.shadowCameraNear=X.camera.near,k.shadowCameraFar=X.camera.far,n.pointShadow[v]=k,n.pointShadowMap[v]=V,n.pointShadowMatrix[v]=C.shadow.matrix,_++}n.point[v]=B,v++}else if(C.isHemisphereLight){let B=e.get(C);B.skyColor.copy(C.color).multiplyScalar(O),B.groundColor.copy(C.groundColor).multiplyScalar(O),n.hemi[f]=B,f++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ve.LTC_FLOAT_1,n.rectAreaLTC2=Ve.LTC_FLOAT_2):(n.rectAreaLTC1=Ve.LTC_HALF_1,n.rectAreaLTC2=Ve.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=m;let b=n.hash;(b.directionalLength!==c||b.pointLength!==v||b.spotLength!==p||b.rectAreaLength!==g||b.hemiLength!==f||b.numDirectionalShadows!==x||b.numPointShadows!==_||b.numSpotShadows!==y||b.numSpotMaps!==A||b.numLightProbes!==R)&&(n.directional.length=c,n.spot.length=p,n.rectArea.length=g,n.point.length=v,n.hemi.length=f,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+A-S,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=R,b.directionalLength=c,b.pointLength=v,b.spotLength=p,b.rectAreaLength=g,b.hemiLength=f,b.numDirectionalShadows=x,b.numPointShadows=_,b.numSpotShadows=y,b.numSpotMaps=A,b.numLightProbes=R,n.version=c_++)}function h(l,d){let u=0,m=0,c=0,v=0,p=0,g=d.matrixWorldInverse;for(let f=0,x=l.length;f<x;f++){let _=l[f];if(_.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(_.isSpotLight){let y=n.spot[c];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),c++}else if(_.isRectAreaLight){let y=n.rectArea[v];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),v++}else if(_.isPointLight){let y=n.point[m];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),m++}else if(_.isHemisphereLight){let y=n.hemi[p];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(g),p++}}}return{setup:a,setupView:h,state:n}}function R0(i){let e=new u_(i),t=[],n=[];function s(d){l.camera=d,t.length=0,n.length=0}function r(d){t.push(d)}function o(d){n.push(d)}function a(){e.setup(t)}function h(d){e.setupView(t,d)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:h,pushLight:r,pushShadow:o}}function f_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new R0(i),e.set(s,[a])):r>=o.length?(a=new R0(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var d_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,p_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function m_(i,e,t){let n=new Fa,s=new Ne,r=new Ne,o=new _t,a=new dc({depthPacking:Gp}),h=new pc,l={},d=t.maxTextureSize,u={[Wi]:cn,[cn]:Wi,[Pt]:Pt},m=new Rt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:d_,fragmentShader:p_}),c=m.clone();c.defines.HORIZONTAL_PASS=1;let v=new Qe;v.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let p=new Ue(v,m),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qu;let f=this.type;this.render=function(S,R,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let M=i.getRenderTarget(),w=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Ns),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let O=f!==cs&&this.type===cs,F=f===cs&&this.type!==cs;for(let V=0,B=S.length;V<B;V++){let X=S[V],k=X.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let re=k.getFrameExtents();if(s.multiply(re),r.copy(k.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/re.x),s.x=r.x*re.x,k.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/re.y),s.y=r.y*re.y,k.mapSize.y=r.y)),k.map===null||O===!0||F===!0){let $=this.type!==cs?{minFilter:Yn,magFilter:Yn}:{};k.map!==null&&k.map.dispose(),k.map=new Et(s.x,s.y,$),k.map.texture.name=X.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let J=k.getViewportCount();for(let $=0;$<J;$++){let ne=k.getViewport($);o.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),P.viewport(o),k.updateMatrices(X,$),n=k.getFrustum(),y(R,b,k.camera,X,this.type)}k.isPointLightShadow!==!0&&this.type===cs&&x(k,b),k.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(M,w,C)};function x(S,R){let b=e.update(p);m.defines.VSM_SAMPLES!==S.blurSamples&&(m.defines.VSM_SAMPLES=S.blurSamples,c.defines.VSM_SAMPLES=S.blurSamples,m.needsUpdate=!0,c.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Et(s.x,s.y)),m.uniforms.shadow_pass.value=S.map.texture,m.uniforms.resolution.value=S.mapSize,m.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(R,null,b,m,p,null),c.uniforms.shadow_pass.value=S.mapPass.texture,c.uniforms.resolution.value=S.mapSize,c.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(R,null,b,c,p,null)}function _(S,R,b,M){let w=null,C=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)w=C;else if(w=b.isPointLight===!0?h:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let P=w.uuid,O=R.uuid,F=l[P];F===void 0&&(F={},l[P]=F);let V=F[O];V===void 0&&(V=w.clone(),F[O]=V,R.addEventListener("dispose",A)),w=V}if(w.visible=R.visible,w.wireframe=R.wireframe,M===cs?w.side=R.shadowSide!==null?R.shadowSide:R.side:w.side=R.shadowSide!==null?R.shadowSide:u[R.side],w.alphaMap=R.alphaMap,w.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,w.map=R.map,w.clipShadows=R.clipShadows,w.clippingPlanes=R.clippingPlanes,w.clipIntersection=R.clipIntersection,w.displacementMap=R.displacementMap,w.displacementScale=R.displacementScale,w.displacementBias=R.displacementBias,w.wireframeLinewidth=R.wireframeLinewidth,w.linewidth=R.linewidth,b.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let P=i.properties.get(w);P.light=b}return w}function y(S,R,b,M,w){if(S.visible===!1)return;if(S.layers.test(R.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===cs)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let O=e.update(S),F=S.material;if(Array.isArray(F)){let V=O.groups;for(let B=0,X=V.length;B<X;B++){let k=V[B],re=F[k.materialIndex];if(re&&re.visible){let J=_(S,re,M,w);S.onBeforeShadow(i,S,R,b,O,J,k),i.renderBufferDirect(b,null,O,J,S,k),S.onAfterShadow(i,S,R,b,O,J,k)}}}else if(F.visible){let V=_(S,F,M,w);S.onBeforeShadow(i,S,R,b,O,V,null),i.renderBufferDirect(b,null,O,V,S,null),S.onAfterShadow(i,S,R,b,O,V,null)}}let P=S.children;for(let O=0,F=P.length;O<F;O++)y(P[O],R,b,M,w)}function A(S){S.target.removeEventListener("dispose",A);for(let b in l){let M=l[b],w=S.target.uuid;w in M&&(M[w].dispose(),delete M[w])}}}var g_={[Tc]:Ac,[Ec]:Pc,[Cc]:Lc,[Mr]:Rc,[Ac]:Tc,[Pc]:Ec,[Lc]:Cc,[Rc]:Mr};function v_(i,e){function t(){let Z=!1,le=new _t,ye=null,De=new _t(0,0,0,0);return{setMask:function(_e){ye!==_e&&!Z&&(i.colorMask(_e,_e,_e,_e),ye=_e)},setLocked:function(_e){Z=_e},setClear:function(_e,ge,Be,nt,yt){yt===!0&&(_e*=nt,ge*=nt,Be*=nt),le.set(_e,ge,Be,nt),De.equals(le)===!1&&(i.clearColor(_e,ge,Be,nt),De.copy(le))},reset:function(){Z=!1,ye=null,De.set(-1,0,0,0)}}}function n(){let Z=!1,le=!1,ye=null,De=null,_e=null;return{setReversed:function(ge){if(le!==ge){let Be=e.get("EXT_clip_control");ge?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),le=ge;let nt=_e;_e=null,this.setClear(nt)}},getReversed:function(){return le},setTest:function(ge){ge?K(i.DEPTH_TEST):te(i.DEPTH_TEST)},setMask:function(ge){ye!==ge&&!Z&&(i.depthMask(ge),ye=ge)},setFunc:function(ge){if(le&&(ge=g_[ge]),De!==ge){switch(ge){case Tc:i.depthFunc(i.NEVER);break;case Ac:i.depthFunc(i.ALWAYS);break;case Ec:i.depthFunc(i.LESS);break;case Mr:i.depthFunc(i.LEQUAL);break;case Cc:i.depthFunc(i.EQUAL);break;case Rc:i.depthFunc(i.GEQUAL);break;case Pc:i.depthFunc(i.GREATER);break;case Lc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}De=ge}},setLocked:function(ge){Z=ge},setClear:function(ge){_e!==ge&&(le&&(ge=1-ge),i.clearDepth(ge),_e=ge)},reset:function(){Z=!1,ye=null,De=null,_e=null,le=!1}}}function s(){let Z=!1,le=null,ye=null,De=null,_e=null,ge=null,Be=null,nt=null,yt=null;return{setTest:function(at){Z||(at?K(i.STENCIL_TEST):te(i.STENCIL_TEST))},setMask:function(at){le!==at&&!Z&&(i.stencilMask(at),le=at)},setFunc:function(at,ki,oi){(ye!==at||De!==ki||_e!==oi)&&(i.stencilFunc(at,ki,oi),ye=at,De=ki,_e=oi)},setOp:function(at,ki,oi){(ge!==at||Be!==ki||nt!==oi)&&(i.stencilOp(at,ki,oi),ge=at,Be=ki,nt=oi)},setLocked:function(at){Z=at},setClear:function(at){yt!==at&&(i.clearStencil(at),yt=at)},reset:function(){Z=!1,le=null,ye=null,De=null,_e=null,ge=null,Be=null,nt=null,yt=null}}}let r=new t,o=new n,a=new s,h=new WeakMap,l=new WeakMap,d={},u={},m=new WeakMap,c=[],v=null,p=!1,g=null,f=null,x=null,_=null,y=null,A=null,S=null,R=new ft(0,0,0),b=0,M=!1,w=null,C=null,P=null,O=null,F=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,X=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(k)[1]),B=X>=1):k.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),B=X>=2);let re=null,J={},$=i.getParameter(i.SCISSOR_BOX),ne=i.getParameter(i.VIEWPORT),ae=new _t().fromArray($),L=new _t().fromArray(ne);function he(Z,le,ye,De){let _e=new Uint8Array(4),ge=i.createTexture();i.bindTexture(Z,ge),i.texParameteri(Z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<ye;Be++)Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,De,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(le+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return ge}let G={};G[i.TEXTURE_2D]=he(i.TEXTURE_2D,i.TEXTURE_2D,1),G[i.TEXTURE_CUBE_MAP]=he(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[i.TEXTURE_2D_ARRAY]=he(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),G[i.TEXTURE_3D]=he(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(i.DEPTH_TEST),o.setFunc(Mr),Le(!1),Y(ju),K(i.CULL_FACE),Xe(Ns);function K(Z){d[Z]!==!0&&(i.enable(Z),d[Z]=!0)}function te(Z){d[Z]!==!1&&(i.disable(Z),d[Z]=!1)}function ve(Z,le){return u[Z]!==le?(i.bindFramebuffer(Z,le),u[Z]=le,Z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=le),Z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=le),!0):!1}function we(Z,le){let ye=c,De=!1;if(Z){ye=m.get(le),ye===void 0&&(ye=[],m.set(le,ye));let _e=Z.textures;if(ye.length!==_e.length||ye[0]!==i.COLOR_ATTACHMENT0){for(let ge=0,Be=_e.length;ge<Be;ge++)ye[ge]=i.COLOR_ATTACHMENT0+ge;ye.length=_e.length,De=!0}}else ye[0]!==i.BACK&&(ye[0]=i.BACK,De=!0);De&&i.drawBuffers(ye)}function ze(Z){return v!==Z?(i.useProgram(Z),v=Z,!0):!1}let Ce={[sr]:i.FUNC_ADD,[mp]:i.FUNC_SUBTRACT,[gp]:i.FUNC_REVERSE_SUBTRACT};Ce[vp]=i.MIN,Ce[xp]=i.MAX;let U={[yp]:i.ZERO,[Fs]:i.ONE,[_p]:i.SRC_COLOR,[_o]:i.SRC_ALPHA,[Ap]:i.SRC_ALPHA_SATURATE,[Sp]:i.DST_COLOR,[wp]:i.DST_ALPHA,[bp]:i.ONE_MINUS_SRC_COLOR,[ss]:i.ONE_MINUS_SRC_ALPHA,[Tp]:i.ONE_MINUS_DST_COLOR,[Mp]:i.ONE_MINUS_DST_ALPHA,[Ep]:i.CONSTANT_COLOR,[Cp]:i.ONE_MINUS_CONSTANT_COLOR,[Rp]:i.CONSTANT_ALPHA,[Pp]:i.ONE_MINUS_CONSTANT_ALPHA};function Xe(Z,le,ye,De,_e,ge,Be,nt,yt,at){if(Z===Ns){p===!0&&(te(i.BLEND),p=!1);return}if(p===!1&&(K(i.BLEND),p=!0),Z!==hs){if(Z!==g||at!==M){if((f!==sr||y!==sr)&&(i.blendEquation(i.FUNC_ADD),f=sr,y=sr),at)switch(Z){case wr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pr:i.blendFunc(i.ONE,i.ONE);break;case ef:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}else switch(Z){case wr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ef:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}x=null,_=null,A=null,S=null,R.set(0,0,0),b=0,g=Z,M=at}return}_e=_e||le,ge=ge||ye,Be=Be||De,(le!==f||_e!==y)&&(i.blendEquationSeparate(Ce[le],Ce[_e]),f=le,y=_e),(ye!==x||De!==_||ge!==A||Be!==S)&&(i.blendFuncSeparate(U[ye],U[De],U[ge],U[Be]),x=ye,_=De,A=ge,S=Be),(nt.equals(R)===!1||yt!==b)&&(i.blendColor(nt.r,nt.g,nt.b,yt),R.copy(nt),b=yt),g=Z,M=!1}function ke(Z,le){Z.side===Pt?te(i.CULL_FACE):K(i.CULL_FACE);let ye=Z.side===cn;le&&(ye=!ye),Le(ye),Z.blending===wr&&Z.transparent===!1?Xe(Ns):Xe(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),o.setFunc(Z.depthFunc),o.setTest(Z.depthTest),o.setMask(Z.depthWrite),r.setMask(Z.colorWrite);let De=Z.stencilWrite;a.setTest(De),De&&(a.setMask(Z.stencilWriteMask),a.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),a.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),pe(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):te(i.SAMPLE_ALPHA_TO_COVERAGE)}function Le(Z){w!==Z&&(Z?i.frontFace(i.CW):i.frontFace(i.CCW),w=Z)}function Y(Z){Z!==fp?(K(i.CULL_FACE),Z!==C&&(Z===ju?i.cullFace(i.BACK):Z===dp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):te(i.CULL_FACE),C=Z}function Se(Z){Z!==P&&(B&&i.lineWidth(Z),P=Z)}function pe(Z,le,ye){Z?(K(i.POLYGON_OFFSET_FILL),(O!==le||F!==ye)&&(i.polygonOffset(le,ye),O=le,F=ye)):te(i.POLYGON_OFFSET_FILL)}function Me(Z){Z?K(i.SCISSOR_TEST):te(i.SCISSOR_TEST)}function We(Z){Z===void 0&&(Z=i.TEXTURE0+V-1),re!==Z&&(i.activeTexture(Z),re=Z)}function Te(Z,le,ye){ye===void 0&&(re===null?ye=i.TEXTURE0+V-1:ye=re);let De=J[ye];De===void 0&&(De={type:void 0,texture:void 0},J[ye]=De),(De.type!==Z||De.texture!==le)&&(re!==ye&&(i.activeTexture(ye),re=ye),i.bindTexture(Z,le||G[Z]),De.type=Z,De.texture=le)}function N(){let Z=J[re];Z!==void 0&&Z.type!==void 0&&(i.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function j(){try{i.compressedTexImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function T(){try{i.texSubImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function D(){try{i.texSubImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function H(){try{i.compressedTexSubImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function q(){try{i.compressedTexSubImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Q(){try{i.texStorage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ce(){try{i.texStorage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function me(){try{i.texImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ee(){try{i.texImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function be(Z){ae.equals(Z)===!1&&(i.scissor(Z.x,Z.y,Z.z,Z.w),ae.copy(Z))}function Re(Z){L.equals(Z)===!1&&(i.viewport(Z.x,Z.y,Z.z,Z.w),L.copy(Z))}function Ie(Z,le){let ye=l.get(le);ye===void 0&&(ye=new WeakMap,l.set(le,ye));let De=ye.get(Z);De===void 0&&(De=i.getUniformBlockIndex(le,Z.name),ye.set(Z,De))}function Ee(Z,le){let De=l.get(le).get(Z);h.get(le)!==De&&(i.uniformBlockBinding(le,De,Z.__bindingPointIndex),h.set(le,De))}function Oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},re=null,J={},u={},m=new WeakMap,c=[],v=null,p=!1,g=null,f=null,x=null,_=null,y=null,A=null,S=null,R=new ft(0,0,0),b=0,M=!1,w=null,C=null,P=null,O=null,F=null,ae.set(0,0,i.canvas.width,i.canvas.height),L.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:te,bindFramebuffer:ve,drawBuffers:we,useProgram:ze,setBlending:Xe,setMaterial:ke,setFlipSided:Le,setCullFace:Y,setLineWidth:Se,setPolygonOffset:pe,setScissorTest:Me,activeTexture:We,bindTexture:Te,unbindTexture:N,compressedTexImage2D:E,compressedTexImage3D:j,texImage2D:me,texImage3D:ee,updateUBOMapping:Ie,uniformBlockBinding:Ee,texStorage2D:Q,texStorage3D:ce,texSubImage2D:T,texSubImage3D:D,compressedTexSubImage2D:H,compressedTexSubImage3D:q,scissor:be,viewport:Re,reset:Oe}}function x_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ne,d=new WeakMap,u,m=new WeakMap,c=!1;try{c=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(N,E){return c?new OffscreenCanvas(N,E):Ea("canvas")}function p(N,E,j){let T=1,D=Te(N);if((D.width>j||D.height>j)&&(T=j/Math.max(D.width,D.height)),T<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let H=Math.floor(T*D.width),q=Math.floor(T*D.height);u===void 0&&(u=v(H,q));let Q=E?v(H,q):u;return Q.width=H,Q.height=q,Q.getContext("2d").drawImage(N,0,0,H,q),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+D.width+"x"+D.height+") to ("+H+"x"+q+")."),Q}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+D.width+"x"+D.height+")."),N;return N}function g(N){return N.generateMipmaps}function f(N){i.generateMipmap(N)}function x(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(N,E,j,T,D=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let H=E;if(E===i.RED&&(j===i.FLOAT&&(H=i.R32F),j===i.HALF_FLOAT&&(H=i.R16F),j===i.UNSIGNED_BYTE&&(H=i.R8)),E===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(H=i.R8UI),j===i.UNSIGNED_SHORT&&(H=i.R16UI),j===i.UNSIGNED_INT&&(H=i.R32UI),j===i.BYTE&&(H=i.R8I),j===i.SHORT&&(H=i.R16I),j===i.INT&&(H=i.R32I)),E===i.RG&&(j===i.FLOAT&&(H=i.RG32F),j===i.HALF_FLOAT&&(H=i.RG16F),j===i.UNSIGNED_BYTE&&(H=i.RG8)),E===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(H=i.RG8UI),j===i.UNSIGNED_SHORT&&(H=i.RG16UI),j===i.UNSIGNED_INT&&(H=i.RG32UI),j===i.BYTE&&(H=i.RG8I),j===i.SHORT&&(H=i.RG16I),j===i.INT&&(H=i.RG32I)),E===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(H=i.RGB8UI),j===i.UNSIGNED_SHORT&&(H=i.RGB16UI),j===i.UNSIGNED_INT&&(H=i.RGB32UI),j===i.BYTE&&(H=i.RGB8I),j===i.SHORT&&(H=i.RGB16I),j===i.INT&&(H=i.RGB32I)),E===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(H=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(H=i.RGBA16UI),j===i.UNSIGNED_INT&&(H=i.RGBA32UI),j===i.BYTE&&(H=i.RGBA8I),j===i.SHORT&&(H=i.RGBA16I),j===i.INT&&(H=i.RGBA32I)),E===i.RGB&&(j===i.UNSIGNED_INT_5_9_9_9_REV&&(H=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(H=i.R11F_G11F_B10F)),E===i.RGBA){let q=D?Ta:mt.getTransfer(T);j===i.FLOAT&&(H=i.RGBA32F),j===i.HALF_FLOAT&&(H=i.RGBA16F),j===i.UNSIGNED_BYTE&&(H=q===St?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT_4_4_4_4&&(H=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(H=i.RGB5_A1)}return(H===i.R16F||H===i.R32F||H===i.RG16F||H===i.RG32F||H===i.RGBA16F||H===i.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function y(N,E){let j;return N?E===null||E===us||E===Do?j=i.DEPTH24_STENCIL8:E===mi?j=i.DEPTH32F_STENCIL8:E===Io&&(j=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===us||E===Do?j=i.DEPTH_COMPONENT24:E===mi?j=i.DEPTH_COMPONENT32F:E===Io&&(j=i.DEPTH_COMPONENT16),j}function A(N,E){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==Yn&&N.minFilter!==At?Math.log2(Math.max(E.width,E.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?E.mipmaps.length:1}function S(N){let E=N.target;E.removeEventListener("dispose",S),b(E),E.isVideoTexture&&d.delete(E)}function R(N){let E=N.target;E.removeEventListener("dispose",R),w(E)}function b(N){let E=n.get(N);if(E.__webglInit===void 0)return;let j=N.source,T=m.get(j);if(T){let D=T[E.__cacheKey];D.usedTimes--,D.usedTimes===0&&M(N),Object.keys(T).length===0&&m.delete(j)}n.remove(N)}function M(N){let E=n.get(N);i.deleteTexture(E.__webglTexture);let j=N.source,T=m.get(j);delete T[E.__cacheKey],o.memory.textures--}function w(N){let E=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let T=0;T<6;T++){if(Array.isArray(E.__webglFramebuffer[T]))for(let D=0;D<E.__webglFramebuffer[T].length;D++)i.deleteFramebuffer(E.__webglFramebuffer[T][D]);else i.deleteFramebuffer(E.__webglFramebuffer[T]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[T])}else{if(Array.isArray(E.__webglFramebuffer))for(let T=0;T<E.__webglFramebuffer.length;T++)i.deleteFramebuffer(E.__webglFramebuffer[T]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let T=0;T<E.__webglColorRenderbuffer.length;T++)E.__webglColorRenderbuffer[T]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[T]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let j=N.textures;for(let T=0,D=j.length;T<D;T++){let H=n.get(j[T]);H.__webglTexture&&(i.deleteTexture(H.__webglTexture),o.memory.textures--),n.remove(j[T])}n.remove(N)}let C=0;function P(){C=0}function O(){let N=C;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),C+=1,N}function F(N){let E=[];return E.push(N.wrapS),E.push(N.wrapT),E.push(N.wrapR||0),E.push(N.magFilter),E.push(N.minFilter),E.push(N.anisotropy),E.push(N.internalFormat),E.push(N.format),E.push(N.type),E.push(N.generateMipmaps),E.push(N.premultiplyAlpha),E.push(N.flipY),E.push(N.unpackAlignment),E.push(N.colorSpace),E.join()}function V(N,E){let j=n.get(N);if(N.isVideoTexture&&Me(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&j.__version!==N.version){let T=N.image;if(T===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(T.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(j,N,E);return}}else N.isExternalTexture&&(j.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+E)}function B(N,E){let j=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&j.__version!==N.version){G(j,N,E);return}t.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+E)}function X(N,E){let j=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&j.__version!==N.version){G(j,N,E);return}t.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+E)}function k(N,E){let j=n.get(N);if(N.version>0&&j.__version!==N.version){K(j,N,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+E)}let re={[An]:i.REPEAT,[ns]:i.CLAMP_TO_EDGE,[Ql]:i.MIRRORED_REPEAT},J={[Yn]:i.NEAREST,[Op]:i.NEAREST_MIPMAP_NEAREST,[ja]:i.NEAREST_MIPMAP_LINEAR,[At]:i.LINEAR,[Nc]:i.LINEAR_MIPMAP_NEAREST,[Ut]:i.LINEAR_MIPMAP_LINEAR},$={[qp]:i.NEVER,[Kp]:i.ALWAYS,[Xp]:i.LESS,[ff]:i.LEQUAL,[Yp]:i.EQUAL,[Jp]:i.GEQUAL,[$p]:i.GREATER,[Zp]:i.NOTEQUAL};function ne(N,E){if(E.type===mi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===At||E.magFilter===Nc||E.magFilter===ja||E.magFilter===Ut||E.minFilter===At||E.minFilter===Nc||E.minFilter===ja||E.minFilter===Ut)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,re[E.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,re[E.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,re[E.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,J[E.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,J[E.minFilter]),E.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,$[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Yn||E.minFilter!==ja&&E.minFilter!==Ut||E.type===mi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ae(N,E){let j=!1;N.__webglInit===void 0&&(N.__webglInit=!0,E.addEventListener("dispose",S));let T=E.source,D=m.get(T);D===void 0&&(D={},m.set(T,D));let H=F(E);if(H!==N.__cacheKey){D[H]===void 0&&(D[H]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,j=!0),D[H].usedTimes++;let q=D[N.__cacheKey];q!==void 0&&(D[N.__cacheKey].usedTimes--,q.usedTimes===0&&M(E)),N.__cacheKey=H,N.__webglTexture=D[H].texture}return j}function L(N,E,j){return Math.floor(Math.floor(N/j)/E)}function he(N,E,j,T){let H=N.updateRanges;if(H.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,j,T,E.data);else{H.sort((ee,be)=>ee.start-be.start);let q=0;for(let ee=1;ee<H.length;ee++){let be=H[q],Re=H[ee],Ie=be.start+be.count,Ee=L(Re.start,E.width,4),Oe=L(be.start,E.width,4);Re.start<=Ie+1&&Ee===Oe&&L(Re.start+Re.count-1,E.width,4)===Ee?be.count=Math.max(be.count,Re.start+Re.count-be.start):(++q,H[q]=Re)}H.length=q+1;let Q=i.getParameter(i.UNPACK_ROW_LENGTH),ce=i.getParameter(i.UNPACK_SKIP_PIXELS),me=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let ee=0,be=H.length;ee<be;ee++){let Re=H[ee],Ie=Math.floor(Re.start/4),Ee=Math.ceil(Re.count/4),Oe=Ie%E.width,Z=Math.floor(Ie/E.width),le=Ee,ye=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Oe),i.pixelStorei(i.UNPACK_SKIP_ROWS,Z),t.texSubImage2D(i.TEXTURE_2D,0,Oe,Z,le,ye,j,T,E.data)}N.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Q),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),i.pixelStorei(i.UNPACK_SKIP_ROWS,me)}}function G(N,E,j){let T=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(T=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(T=i.TEXTURE_3D);let D=ae(N,E),H=E.source;t.bindTexture(T,N.__webglTexture,i.TEXTURE0+j);let q=n.get(H);if(H.version!==q.__version||D===!0){t.activeTexture(i.TEXTURE0+j);let Q=mt.getPrimaries(mt.workingColorSpace),ce=E.colorSpace===Xi?null:mt.getPrimaries(E.colorSpace),me=E.colorSpace===Xi||Q===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let ee=p(E.image,!1,s.maxTextureSize);ee=We(E,ee);let be=r.convert(E.format,E.colorSpace),Re=r.convert(E.type),Ie=_(E.internalFormat,be,Re,E.colorSpace,E.isVideoTexture);ne(T,E);let Ee,Oe=E.mipmaps,Z=E.isVideoTexture!==!0,le=q.__version===void 0||D===!0,ye=H.dataReady,De=A(E,ee);if(E.isDepthTexture)Ie=y(E.format===No,E.type),le&&(Z?t.texStorage2D(i.TEXTURE_2D,1,Ie,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,Ie,ee.width,ee.height,0,be,Re,null));else if(E.isDataTexture)if(Oe.length>0){Z&&le&&t.texStorage2D(i.TEXTURE_2D,De,Ie,Oe[0].width,Oe[0].height);for(let _e=0,ge=Oe.length;_e<ge;_e++)Ee=Oe[_e],Z?ye&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Ee.width,Ee.height,be,Re,Ee.data):t.texImage2D(i.TEXTURE_2D,_e,Ie,Ee.width,Ee.height,0,be,Re,Ee.data);E.generateMipmaps=!1}else Z?(le&&t.texStorage2D(i.TEXTURE_2D,De,Ie,ee.width,ee.height),ye&&he(E,ee,be,Re)):t.texImage2D(i.TEXTURE_2D,0,Ie,ee.width,ee.height,0,be,Re,ee.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Z&&le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,Ie,Oe[0].width,Oe[0].height,ee.depth);for(let _e=0,ge=Oe.length;_e<ge;_e++)if(Ee=Oe[_e],E.format!==sn)if(be!==null)if(Z){if(ye)if(E.layerUpdates.size>0){let Be=_f(Ee.width,Ee.height,E.format,E.type);for(let nt of E.layerUpdates){let yt=Ee.data.subarray(nt*Be/Ee.data.BYTES_PER_ELEMENT,(nt+1)*Be/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,nt,Ee.width,Ee.height,1,be,yt)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,Ee.width,Ee.height,ee.depth,be,Ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_e,Ie,Ee.width,Ee.height,ee.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Z?ye&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,Ee.width,Ee.height,ee.depth,be,Re,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,_e,Ie,Ee.width,Ee.height,ee.depth,0,be,Re,Ee.data)}else{Z&&le&&t.texStorage2D(i.TEXTURE_2D,De,Ie,Oe[0].width,Oe[0].height);for(let _e=0,ge=Oe.length;_e<ge;_e++)Ee=Oe[_e],E.format!==sn?be!==null?Z?ye&&t.compressedTexSubImage2D(i.TEXTURE_2D,_e,0,0,Ee.width,Ee.height,be,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,_e,Ie,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Z?ye&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Ee.width,Ee.height,be,Re,Ee.data):t.texImage2D(i.TEXTURE_2D,_e,Ie,Ee.width,Ee.height,0,be,Re,Ee.data)}else if(E.isDataArrayTexture)if(Z){if(le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,Ie,ee.width,ee.height,ee.depth),ye)if(E.layerUpdates.size>0){let _e=_f(ee.width,ee.height,E.format,E.type);for(let ge of E.layerUpdates){let Be=ee.data.subarray(ge*_e/ee.data.BYTES_PER_ELEMENT,(ge+1)*_e/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ge,ee.width,ee.height,1,be,Re,Be)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,be,Re,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ie,ee.width,ee.height,ee.depth,0,be,Re,ee.data);else if(E.isData3DTexture)Z?(le&&t.texStorage3D(i.TEXTURE_3D,De,Ie,ee.width,ee.height,ee.depth),ye&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,be,Re,ee.data)):t.texImage3D(i.TEXTURE_3D,0,Ie,ee.width,ee.height,ee.depth,0,be,Re,ee.data);else if(E.isFramebufferTexture){if(le)if(Z)t.texStorage2D(i.TEXTURE_2D,De,Ie,ee.width,ee.height);else{let _e=ee.width,ge=ee.height;for(let Be=0;Be<De;Be++)t.texImage2D(i.TEXTURE_2D,Be,Ie,_e,ge,0,be,Re,null),_e>>=1,ge>>=1}}else if(Oe.length>0){if(Z&&le){let _e=Te(Oe[0]);t.texStorage2D(i.TEXTURE_2D,De,Ie,_e.width,_e.height)}for(let _e=0,ge=Oe.length;_e<ge;_e++)Ee=Oe[_e],Z?ye&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,be,Re,Ee):t.texImage2D(i.TEXTURE_2D,_e,Ie,be,Re,Ee);E.generateMipmaps=!1}else if(Z){if(le){let _e=Te(ee);t.texStorage2D(i.TEXTURE_2D,De,Ie,_e.width,_e.height)}ye&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,Re,ee)}else t.texImage2D(i.TEXTURE_2D,0,Ie,be,Re,ee);g(E)&&f(T),q.__version=H.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function K(N,E,j){if(E.image.length!==6)return;let T=ae(N,E),D=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+j);let H=n.get(D);if(D.version!==H.__version||T===!0){t.activeTexture(i.TEXTURE0+j);let q=mt.getPrimaries(mt.workingColorSpace),Q=E.colorSpace===Xi?null:mt.getPrimaries(E.colorSpace),ce=E.colorSpace===Xi||q===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let me=E.isCompressedTexture||E.image[0].isCompressedTexture,ee=E.image[0]&&E.image[0].isDataTexture,be=[];for(let ge=0;ge<6;ge++)!me&&!ee?be[ge]=p(E.image[ge],!0,s.maxCubemapSize):be[ge]=ee?E.image[ge].image:E.image[ge],be[ge]=We(E,be[ge]);let Re=be[0],Ie=r.convert(E.format,E.colorSpace),Ee=r.convert(E.type),Oe=_(E.internalFormat,Ie,Ee,E.colorSpace),Z=E.isVideoTexture!==!0,le=H.__version===void 0||T===!0,ye=D.dataReady,De=A(E,Re);ne(i.TEXTURE_CUBE_MAP,E);let _e;if(me){Z&&le&&t.texStorage2D(i.TEXTURE_CUBE_MAP,De,Oe,Re.width,Re.height);for(let ge=0;ge<6;ge++){_e=be[ge].mipmaps;for(let Be=0;Be<_e.length;Be++){let nt=_e[Be];E.format!==sn?Ie!==null?Z?ye&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be,0,0,nt.width,nt.height,Ie,nt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be,Oe,nt.width,nt.height,0,nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be,0,0,nt.width,nt.height,Ie,Ee,nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be,Oe,nt.width,nt.height,0,Ie,Ee,nt.data)}}}else{if(_e=E.mipmaps,Z&&le){_e.length>0&&De++;let ge=Te(be[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,De,Oe,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(ee){Z?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,be[ge].width,be[ge].height,Ie,Ee,be[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,Oe,be[ge].width,be[ge].height,0,Ie,Ee,be[ge].data);for(let Be=0;Be<_e.length;Be++){let yt=_e[Be].image[ge].image;Z?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be+1,0,0,yt.width,yt.height,Ie,Ee,yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be+1,Oe,yt.width,yt.height,0,Ie,Ee,yt.data)}}else{Z?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Ie,Ee,be[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,Oe,Ie,Ee,be[ge]);for(let Be=0;Be<_e.length;Be++){let nt=_e[Be];Z?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be+1,0,0,Ie,Ee,nt.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be+1,Oe,Ie,Ee,nt.image[ge])}}}g(E)&&f(i.TEXTURE_CUBE_MAP),H.__version=D.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function te(N,E,j,T,D,H){let q=r.convert(j.format,j.colorSpace),Q=r.convert(j.type),ce=_(j.internalFormat,q,Q,j.colorSpace),me=n.get(E),ee=n.get(j);if(ee.__renderTarget=E,!me.__hasExternalTextures){let be=Math.max(1,E.width>>H),Re=Math.max(1,E.height>>H);D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?t.texImage3D(D,H,ce,be,Re,E.depth,0,q,Q,null):t.texImage2D(D,H,ce,be,Re,0,q,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),pe(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,T,D,ee.__webglTexture,0,Se(E)):(D===i.TEXTURE_2D||D>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&D<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,T,D,ee.__webglTexture,H),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(N,E,j){if(i.bindRenderbuffer(i.RENDERBUFFER,N),E.depthBuffer){let T=E.depthTexture,D=T&&T.isDepthTexture?T.type:null,H=y(E.stencilBuffer,D),q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=Se(E);pe(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Q,H,E.width,E.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,H,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,H,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,N)}else{let T=E.textures;for(let D=0;D<T.length;D++){let H=T[D],q=r.convert(H.format,H.colorSpace),Q=r.convert(H.type),ce=_(H.internalFormat,q,Q,H.colorSpace),me=Se(E);j&&pe(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,me,ce,E.width,E.height):pe(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,ce,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ce,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function we(N,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let T=n.get(E.depthTexture);T.__renderTarget=E,(!T.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),V(E.depthTexture,0);let D=T.__webglTexture,H=Se(E);if(E.depthTexture.format===bo)pe(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,D,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,D,0);else if(E.depthTexture.format===No)pe(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,D,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,D,0);else throw new Error("Unknown depthTexture format")}function ze(N){let E=n.get(N),j=N.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==N.depthTexture){let T=N.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),T){let D=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,T.removeEventListener("dispose",D)};T.addEventListener("dispose",D),E.__depthDisposeCallback=D}E.__boundDepthTexture=T}if(N.depthTexture&&!E.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");let T=N.texture.mipmaps;T&&T.length>0?we(E.__webglFramebuffer[0],N):we(E.__webglFramebuffer,N)}else if(j){E.__webglDepthbuffer=[];for(let T=0;T<6;T++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[T]),E.__webglDepthbuffer[T]===void 0)E.__webglDepthbuffer[T]=i.createRenderbuffer(),ve(E.__webglDepthbuffer[T],N,!1);else{let D=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=E.__webglDepthbuffer[T];i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,D,i.RENDERBUFFER,H)}}else{let T=N.texture.mipmaps;if(T&&T.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),ve(E.__webglDepthbuffer,N,!1);else{let D=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,D,i.RENDERBUFFER,H)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(N,E,j){let T=n.get(N);E!==void 0&&te(T.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&ze(N)}function U(N){let E=N.texture,j=n.get(N),T=n.get(E);N.addEventListener("dispose",R);let D=N.textures,H=N.isWebGLCubeRenderTarget===!0,q=D.length>1;if(q||(T.__webglTexture===void 0&&(T.__webglTexture=i.createTexture()),T.__version=E.version,o.memory.textures++),H){j.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(E.mipmaps&&E.mipmaps.length>0){j.__webglFramebuffer[Q]=[];for(let ce=0;ce<E.mipmaps.length;ce++)j.__webglFramebuffer[Q][ce]=i.createFramebuffer()}else j.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){j.__webglFramebuffer=[];for(let Q=0;Q<E.mipmaps.length;Q++)j.__webglFramebuffer[Q]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(q)for(let Q=0,ce=D.length;Q<ce;Q++){let me=n.get(D[Q]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&pe(N)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let Q=0;Q<D.length;Q++){let ce=D[Q];j.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[Q]);let me=r.convert(ce.format,ce.colorSpace),ee=r.convert(ce.type),be=_(ce.internalFormat,me,ee,ce.colorSpace,N.isXRRenderTarget===!0),Re=Se(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,be,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,j.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),ve(j.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(H){t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture),ne(i.TEXTURE_CUBE_MAP,E);for(let Q=0;Q<6;Q++)if(E.mipmaps&&E.mipmaps.length>0)for(let ce=0;ce<E.mipmaps.length;ce++)te(j.__webglFramebuffer[Q][ce],N,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ce);else te(j.__webglFramebuffer[Q],N,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);g(E)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(q){for(let Q=0,ce=D.length;Q<ce;Q++){let me=D[Q],ee=n.get(me),be=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(be=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(be,ee.__webglTexture),ne(be,me),te(j.__webglFramebuffer,N,me,i.COLOR_ATTACHMENT0+Q,be,0),g(me)&&f(be)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Q=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,T.__webglTexture),ne(Q,E),E.mipmaps&&E.mipmaps.length>0)for(let ce=0;ce<E.mipmaps.length;ce++)te(j.__webglFramebuffer[ce],N,E,i.COLOR_ATTACHMENT0,Q,ce);else te(j.__webglFramebuffer,N,E,i.COLOR_ATTACHMENT0,Q,0);g(E)&&f(Q),t.unbindTexture()}N.depthBuffer&&ze(N)}function Xe(N){let E=N.textures;for(let j=0,T=E.length;j<T;j++){let D=E[j];if(g(D)){let H=x(N),q=n.get(D).__webglTexture;t.bindTexture(H,q),f(H),t.unbindTexture()}}}let ke=[],Le=[];function Y(N){if(N.samples>0){if(pe(N)===!1){let E=N.textures,j=N.width,T=N.height,D=i.COLOR_BUFFER_BIT,H=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=n.get(N),Q=E.length>1;if(Q)for(let me=0;me<E.length;me++)t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,q.__webglMultisampledFramebuffer);let ce=N.texture.mipmaps;ce&&ce.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,q.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,q.__webglFramebuffer);for(let me=0;me<E.length;me++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(D|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(D|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,q.__webglColorRenderbuffer[me]);let ee=n.get(E[me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ee,0)}i.blitFramebuffer(0,0,j,T,0,0,j,T,D,i.NEAREST),h===!0&&(ke.length=0,Le.length=0,ke.push(i.COLOR_ATTACHMENT0+me),N.depthBuffer&&N.resolveDepthBuffer===!1&&(ke.push(H),Le.push(H),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Le)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ke))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let me=0;me<E.length;me++){t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,q.__webglColorRenderbuffer[me]);let ee=n.get(E[me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,ee,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,q.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&h){let E=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Se(N){return Math.min(s.maxSamples,N.samples)}function pe(N){let E=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Me(N){let E=o.render.frame;d.get(N)!==E&&(d.set(N,E),N.update())}function We(N,E){let j=N.colorSpace,T=N.format,D=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||j!==Ps&&j!==Xi&&(mt.getTransfer(j)===St?(T!==sn||D!==Ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),E}function Te(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=P,this.setTexture2D=V,this.setTexture2DArray=B,this.setTexture3D=X,this.setTextureCube=k,this.rebindTextures=Ce,this.setupRenderTarget=U,this.updateRenderTargetMipmap=Xe,this.updateMultisampleRenderTarget=Y,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=te,this.useMultisampledRTT=pe}function y_(i,e){function t(n,s=Xi){let r,o=mt.getTransfer(s);if(n===Ti)return i.UNSIGNED_BYTE;if(n===Uc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===af)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===rf)return i.BYTE;if(n===of)return i.SHORT;if(n===Io)return i.UNSIGNED_SHORT;if(n===Fc)return i.INT;if(n===us)return i.UNSIGNED_INT;if(n===mi)return i.FLOAT;if(n===En)return i.HALF_FLOAT;if(n===cf)return i.ALPHA;if(n===hf)return i.RGB;if(n===sn)return i.RGBA;if(n===bo)return i.DEPTH_COMPONENT;if(n===No)return i.DEPTH_STENCIL;if(n===Fo)return i.RED;if(n===kc)return i.RED_INTEGER;if(n===uf)return i.RG;if(n===Bc)return i.RG_INTEGER;if(n===Oc)return i.RGBA_INTEGER;if(n===Qa||n===el||n===tl||n===nl)if(o===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===el)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===nl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===el)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===tl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===nl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vc||n===Gc||n===Hc||n===Wc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qc||n===Xc||n===Yc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===qc||n===Xc)return o===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$c||n===Zc||n===Jc||n===Kc||n===jc||n===Qc||n===eh||n===th||n===nh||n===ih||n===sh||n===rh||n===oh||n===ah)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$c)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Kc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===eh)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===th)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nh)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ih)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sh)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rh)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oh)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ah)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lh||n===ch||n===hh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===lh)return o===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ch)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uh||n===fh||n===dh||n===ph)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===uh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ph)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Do?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var __=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,b_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Df=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new za(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Rt({vertexShader:__,fragmentShader:b_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ue(new Zt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nf=class extends Ls{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",h=1,l=null,d=null,u=null,m=null,c=null,v=null,p=typeof XRWebGLBinding<"u",g=new Df,f={},x=t.getContextAttributes(),_=null,y=null,A=[],S=[],R=new Ne,b=null,M=new nn;M.viewport=new _t;let w=new nn;w.viewport=new _t;let C=[M,w],P=new Sc,O=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let K=A[G];return K===void 0&&(K=new Co,A[G]=K),K.getTargetRaySpace()},this.getControllerGrip=function(G){let K=A[G];return K===void 0&&(K=new Co,A[G]=K),K.getGripSpace()},this.getHand=function(G){let K=A[G];return K===void 0&&(K=new Co,A[G]=K),K.getHandSpace()};function V(G){let K=S.indexOf(G.inputSource);if(K===-1)return;let te=A[K];te!==void 0&&(te.update(G.inputSource,G.frame,l||o),te.dispatchEvent({type:G.type,data:G.inputSource}))}function B(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",X);for(let G=0;G<A.length;G++){let K=S[G];K!==null&&(S[G]=null,A[G].disconnect(K))}O=null,F=null,g.reset();for(let G in f)delete f[G];e.setRenderTarget(_),c=null,m=null,u=null,s=null,y=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return m!==null?m:c},this.getBinding=function(){return u===null&&p&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",B),s.addEventListener("inputsourceschange",X),x.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(R),p&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,ve=null,we=null;x.depth&&(we=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=x.stencil?No:bo,ve=x.stencil?Do:us);let ze={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};u=this.getBinding(),m=u.createProjectionLayer(ze),s.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),y=new Et(m.textureWidth,m.textureHeight,{format:sn,type:Ti,depthTexture:new Sr(m.textureWidth,m.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{let te={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};c=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:c}),e.setPixelRatio(1),e.setSize(c.framebufferWidth,c.framebufferHeight,!1),y=new Et(c.framebufferWidth,c.framebufferHeight,{format:sn,type:Ti,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(h),l=null,o=await s.requestReferenceSpace(a),he.setContext(s),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(G){for(let K=0;K<G.removed.length;K++){let te=G.removed[K],ve=S.indexOf(te);ve>=0&&(S[ve]=null,A[ve].disconnect(te))}for(let K=0;K<G.added.length;K++){let te=G.added[K],ve=S.indexOf(te);if(ve===-1){for(let ze=0;ze<A.length;ze++)if(ze>=S.length){S.push(te),ve=ze;break}else if(S[ze]===null){S[ze]=te,ve=ze;break}if(ve===-1)break}let we=A[ve];we&&we.connect(te)}}let k=new W,re=new W;function J(G,K,te){k.setFromMatrixPosition(K.matrixWorld),re.setFromMatrixPosition(te.matrixWorld);let ve=k.distanceTo(re),we=K.projectionMatrix.elements,ze=te.projectionMatrix.elements,Ce=we[14]/(we[10]-1),U=we[14]/(we[10]+1),Xe=(we[9]+1)/we[5],ke=(we[9]-1)/we[5],Le=(we[8]-1)/we[0],Y=(ze[8]+1)/ze[0],Se=Ce*Le,pe=Ce*Y,Me=ve/(-Le+Y),We=Me*-Le;if(K.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(We),G.translateZ(Me),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),we[10]===-1)G.projectionMatrix.copy(K.projectionMatrix),G.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let Te=Ce+Me,N=U+Me,E=Se-We,j=pe+(ve-We),T=Xe*U/N*Te,D=ke*U/N*Te;G.projectionMatrix.makePerspective(E,j,T,D,Te,N),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function $(G,K){K===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(K.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let K=G.near,te=G.far;g.texture!==null&&(g.depthNear>0&&(K=g.depthNear),g.depthFar>0&&(te=g.depthFar)),P.near=w.near=M.near=K,P.far=w.far=M.far=te,(O!==P.near||F!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),O=P.near,F=P.far),P.layers.mask=G.layers.mask|6,M.layers.mask=P.layers.mask&3,w.layers.mask=P.layers.mask&5;let ve=G.parent,we=P.cameras;$(P,ve);for(let ze=0;ze<we.length;ze++)$(we[ze],ve);we.length===2?J(P,M,w):P.projectionMatrix.copy(M.projectionMatrix),ne(G,P,ve)};function ne(G,K,te){te===null?G.matrix.copy(K.matrixWorld):(G.matrix.copy(te.matrixWorld),G.matrix.invert(),G.matrix.multiply(K.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(K.projectionMatrix),G.projectionMatrixInverse.copy(K.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=wo*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(m===null&&c===null))return h},this.setFoveation=function(G){h=G,m!==null&&(m.fixedFoveation=G),c!==null&&c.fixedFoveation!==void 0&&(c.fixedFoveation=G)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(G){return f[G]};let ae=null;function L(G,K){if(d=K.getViewerPose(l||o),v=K,d!==null){let te=d.views;c!==null&&(e.setRenderTargetFramebuffer(y,c.framebuffer),e.setRenderTarget(y));let ve=!1;te.length!==P.cameras.length&&(P.cameras.length=0,ve=!0);for(let U=0;U<te.length;U++){let Xe=te[U],ke=null;if(c!==null)ke=c.getViewport(Xe);else{let Y=u.getViewSubImage(m,Xe);ke=Y.viewport,U===0&&(e.setRenderTargetTextures(y,Y.colorTexture,Y.depthStencilTexture),e.setRenderTarget(y))}let Le=C[U];Le===void 0&&(Le=new nn,Le.layers.enable(U),Le.viewport=new _t,C[U]=Le),Le.matrix.fromArray(Xe.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(Xe.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(ke.x,ke.y,ke.width,ke.height),U===0&&(P.matrix.copy(Le.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),ve===!0&&P.cameras.push(Le)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&p){u=n.getBinding();let U=u.getDepthInformation(te[0]);U&&U.isValid&&U.texture&&g.init(U,s.renderState)}if(we&&we.includes("camera-access")&&p){e.state.unbindTexture(),u=n.getBinding();for(let U=0;U<te.length;U++){let Xe=te[U].camera;if(Xe){let ke=f[Xe];ke||(ke=new za,f[Xe]=ke);let Le=u.getCameraImage(Xe);ke.sourceTexture=Le}}}}for(let te=0;te<A.length;te++){let ve=S[te],we=A[te];ve!==null&&we!==void 0&&we.update(ve,K,l||o)}ae&&ae(G,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),v=null}let he=new P0;he.setAnimationLoop(L),this.setAnimationLoop=function(G){ae=G},this.dispose=function(){}}},Fr=new yn,w_=new dt;function M_(i,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,gf(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,x,_,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),u(g,f)):f.isMeshPhongMaterial?(r(g,f),d(g,f)):f.isMeshStandardMaterial?(r(g,f),m(g,f),f.isMeshPhysicalMaterial&&c(g,f,y)):f.isMeshMatcapMaterial?(r(g,f),v(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),p(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?h(g,f,x,_):f.isSpriteMaterial?l(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===cn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===cn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let x=e.get(f),_=x.envMap,y=x.envMapRotation;_&&(g.envMap.value=_,Fr.copy(y),Fr.x*=-1,Fr.y*=-1,Fr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Fr.y*=-1,Fr.z*=-1),g.envMapRotation.value.setFromMatrix4(w_.makeRotationFromEuler(Fr)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function h(g,f,x,_){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*x,g.scale.value=_*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function l(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function d(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function m(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function c(g,f,x){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===cn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,f){f.matcap&&(g.matcap.value=f.matcap)}function p(g,f){let x=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function S_(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(x,_){let y=_.program;n.uniformBlockBinding(x,y)}function l(x,_){let y=s[x.id];y===void 0&&(v(x),y=d(x),s[x.id]=y,x.addEventListener("dispose",g));let A=_.program;n.updateUBOMapping(x,A);let S=e.render.frame;r[x.id]!==S&&(m(x),r[x.id]=S)}function d(x){let _=u();x.__bindingPointIndex=_;let y=i.createBuffer(),A=x.__size,S=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,A,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(x){let _=s[x.id],y=x.uniforms,A=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let S=0,R=y.length;S<R;S++){let b=Array.isArray(y[S])?y[S]:[y[S]];for(let M=0,w=b.length;M<w;M++){let C=b[M];if(c(C,S,M,A)===!0){let P=C.__offset,O=Array.isArray(C.value)?C.value:[C.value],F=0;for(let V=0;V<O.length;V++){let B=O[V],X=p(B);typeof B=="number"||typeof B=="boolean"?(C.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,P+F,C.__data)):B.isMatrix3?(C.__data[0]=B.elements[0],C.__data[1]=B.elements[1],C.__data[2]=B.elements[2],C.__data[3]=0,C.__data[4]=B.elements[3],C.__data[5]=B.elements[4],C.__data[6]=B.elements[5],C.__data[7]=0,C.__data[8]=B.elements[6],C.__data[9]=B.elements[7],C.__data[10]=B.elements[8],C.__data[11]=0):(B.toArray(C.__data,F),F+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(x,_,y,A){let S=x.value,R=_+"_"+y;if(A[R]===void 0)return typeof S=="number"||typeof S=="boolean"?A[R]=S:A[R]=S.clone(),!0;{let b=A[R];if(typeof S=="number"||typeof S=="boolean"){if(b!==S)return A[R]=S,!0}else if(b.equals(S)===!1)return b.copy(S),!0}return!1}function v(x){let _=x.uniforms,y=0,A=16;for(let R=0,b=_.length;R<b;R++){let M=Array.isArray(_[R])?_[R]:[_[R]];for(let w=0,C=M.length;w<C;w++){let P=M[w],O=Array.isArray(P.value)?P.value:[P.value];for(let F=0,V=O.length;F<V;F++){let B=O[F],X=p(B),k=y%A,re=k%X.boundary,J=k+re;y+=re,J!==0&&A-J<X.storage&&(y+=A-J),P.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=y,y+=X.storage}}}let S=y%A;return S>0&&(y+=A-S),x.__size=y,x.__cache={},this}function p(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function g(x){let _=x.target;_.removeEventListener("dispose",g);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function f(){for(let x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:h,update:l,dispose:f}}var yh=class{constructor(e={}){let{canvas:t=jp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let c;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");c=n.getContextAttributes().alpha}else c=o;let v=new Uint32Array(4),p=new Int32Array(4),g=null,f=null,x=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,A=!1;this._outputColorSpace=ui;let S=0,R=0,b=null,M=-1,w=null,C=new _t,P=new _t,O=null,F=new ft(0),V=0,B=t.width,X=t.height,k=1,re=null,J=null,$=new _t(0,0,B,X),ne=new _t(0,0,B,X),ae=!1,L=new Fa,he=!1,G=!1,K=new dt,te=new W,ve=new _t,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ze=!1;function Ce(){return b===null?k:1}let U=n;function Xe(I,ie){return t.getContext(I,ie)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:h,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",_e,!1),U===null){let ie="webgl2";if(U=Xe(ie,I),U===null)throw Xe(ie)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let ke,Le,Y,Se,pe,Me,We,Te,N,E,j,T,D,H,q,Q,ce,me,ee,be,Re,Ie,Ee,Oe;function Z(){ke=new Gy(U),ke.init(),Ie=new y_(U,ke),Le=new Fy(U,ke,e,Ie),Y=new v_(U,ke),Le.reversedDepthBuffer&&m&&Y.buffers.depth.setReversed(!0),Se=new qy(U),pe=new s_,Me=new x_(U,ke,Y,pe,Le,Ie,Se),We=new zy(y),Te=new Vy(y),N=new Kg(U),Ee=new Dy(U,N),E=new Hy(U,N,Se,Ee),j=new Yy(U,E,N,Se),ee=new Xy(U,Le,Me),Q=new Uy(pe),T=new i_(y,We,Te,ke,Le,Ee,Q),D=new M_(y,pe),H=new o_,q=new f_(ke),me=new Iy(y,We,Te,Y,j,c,h),ce=new m_(y,j,Le),Oe=new S_(U,Se,Le,Y),be=new Ny(U,ke,Se),Re=new Wy(U,ke,Se),Se.programs=T.programs,y.capabilities=Le,y.extensions=ke,y.properties=pe,y.renderLists=H,y.shadowMap=ce,y.state=Y,y.info=Se}Z();let le=new Nf(y,U);this.xr=le,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let I=ke.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=ke.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(I){I!==void 0&&(k=I,this.setSize(B,X,!1))},this.getSize=function(I){return I.set(B,X)},this.setSize=function(I,ie,ue=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=I,X=ie,t.width=Math.floor(I*k),t.height=Math.floor(ie*k),ue===!0&&(t.style.width=I+"px",t.style.height=ie+"px"),this.setViewport(0,0,I,ie)},this.getDrawingBufferSize=function(I){return I.set(B*k,X*k).floor()},this.setDrawingBufferSize=function(I,ie,ue){B=I,X=ie,k=ue,t.width=Math.floor(I*ue),t.height=Math.floor(ie*ue),this.setViewport(0,0,I,ie)},this.getCurrentViewport=function(I){return I.copy(C)},this.getViewport=function(I){return I.copy($)},this.setViewport=function(I,ie,ue,fe){I.isVector4?$.set(I.x,I.y,I.z,I.w):$.set(I,ie,ue,fe),Y.viewport(C.copy($).multiplyScalar(k).round())},this.getScissor=function(I){return I.copy(ne)},this.setScissor=function(I,ie,ue,fe){I.isVector4?ne.set(I.x,I.y,I.z,I.w):ne.set(I,ie,ue,fe),Y.scissor(P.copy(ne).multiplyScalar(k).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(I){Y.setScissorTest(ae=I)},this.setOpaqueSort=function(I){re=I},this.setTransparentSort=function(I){J=I},this.getClearColor=function(I){return I.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor(...arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha(...arguments)},this.clear=function(I=!0,ie=!0,ue=!0){let fe=0;if(I){let oe=!1;if(b!==null){let Pe=b.texture.format;oe=Pe===Oc||Pe===Bc||Pe===kc}if(oe){let Pe=b.texture.type,qe=Pe===Ti||Pe===us||Pe===Io||Pe===Do||Pe===Uc||Pe===zc,Je=me.getClearColor(),$e=me.getClearAlpha(),et=Je.r,it=Je.g,Ke=Je.b;qe?(v[0]=et,v[1]=it,v[2]=Ke,v[3]=$e,U.clearBufferuiv(U.COLOR,0,v)):(p[0]=et,p[1]=it,p[2]=Ke,p[3]=$e,U.clearBufferiv(U.COLOR,0,p))}else fe|=U.COLOR_BUFFER_BIT}ie&&(fe|=U.DEPTH_BUFFER_BIT),ue&&(fe|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(fe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),me.dispose(),H.dispose(),q.dispose(),pe.dispose(),We.dispose(),Te.dispose(),j.dispose(),Ee.dispose(),Oe.dispose(),T.dispose(),le.dispose(),le.removeEventListener("sessionstart",oi),le.removeEventListener("sessionend",ha),Ms.stop()};function ye(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function De(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let I=Se.autoReset,ie=ce.enabled,ue=ce.autoUpdate,fe=ce.needsUpdate,oe=ce.type;Z(),Se.autoReset=I,ce.enabled=ie,ce.autoUpdate=ue,ce.needsUpdate=fe,ce.type=oe}function _e(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function ge(I){let ie=I.target;ie.removeEventListener("dispose",ge),Be(ie)}function Be(I){nt(I),pe.remove(I)}function nt(I){let ie=pe.get(I).programs;ie!==void 0&&(ie.forEach(function(ue){T.releaseProgram(ue)}),I.isShaderMaterial&&T.releaseShaderCache(I))}this.renderBufferDirect=function(I,ie,ue,fe,oe,Pe){ie===null&&(ie=we);let qe=oe.isMesh&&oe.matrixWorld.determinant()<0,Je=T1(I,ie,ue,fe,oe);Y.setMaterial(fe,qe);let $e=ue.index,et=1;if(fe.wireframe===!0){if($e=E.getWireframeAttribute(ue),$e===void 0)return;et=2}let it=ue.drawRange,Ke=ue.attributes.position,ut=it.start*et,Tt=(it.start+it.count)*et;Pe!==null&&(ut=Math.max(ut,Pe.start*et),Tt=Math.min(Tt,(Pe.start+Pe.count)*et)),$e!==null?(ut=Math.max(ut,0),Tt=Math.min(Tt,$e.count)):Ke!=null&&(ut=Math.max(ut,0),Tt=Math.min(Tt,Ke.count));let Yt=Tt-ut;if(Yt<0||Yt===1/0)return;Ee.setup(oe,fe,Je,ue,$e);let Nt,Ct=be;if($e!==null&&(Nt=N.get($e),Ct=Re,Ct.setIndex(Nt)),oe.isMesh)fe.wireframe===!0?(Y.setLineWidth(fe.wireframeLinewidth*Ce()),Ct.setMode(U.LINES)):Ct.setMode(U.TRIANGLES);else if(oe.isLine){let je=fe.linewidth;je===void 0&&(je=1),Y.setLineWidth(je*Ce()),oe.isLineSegments?Ct.setMode(U.LINES):oe.isLineLoop?Ct.setMode(U.LINE_LOOP):Ct.setMode(U.LINE_STRIP)}else oe.isPoints?Ct.setMode(U.POINTS):oe.isSprite&&Ct.setMode(U.TRIANGLES);if(oe.isBatchedMesh)if(oe._multiDrawInstances!==null)Mo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ct.renderMultiDrawInstances(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount,oe._multiDrawInstances);else if(ke.get("WEBGL_multi_draw"))Ct.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{let je=oe._multiDrawStarts,Ht=oe._multiDrawCounts,vt=oe._multiDrawCount,ai=$e?N.get($e).bytesPerElement:1,io=pe.get(fe).currentProgram.getUniforms();for(let li=0;li<vt;li++)io.setValue(U,"_gl_DrawID",li),Ct.render(je[li]/ai,Ht[li])}else if(oe.isInstancedMesh)Ct.renderInstances(ut,Yt,oe.count);else if(ue.isInstancedBufferGeometry){let je=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,Ht=Math.min(ue.instanceCount,je);Ct.renderInstances(ut,Yt,Ht)}else Ct.render(ut,Yt)};function yt(I,ie,ue){I.transparent===!0&&I.side===Pt&&I.forceSinglePass===!1?(I.side=cn,I.needsUpdate=!0,El(I,ie,ue),I.side=Wi,I.needsUpdate=!0,El(I,ie,ue),I.side=Pt):El(I,ie,ue)}this.compile=function(I,ie,ue=null){ue===null&&(ue=I),f=q.get(ue),f.init(ie),_.push(f),ue.traverseVisible(function(oe){oe.isLight&&oe.layers.test(ie.layers)&&(f.pushLight(oe),oe.castShadow&&f.pushShadow(oe))}),I!==ue&&I.traverseVisible(function(oe){oe.isLight&&oe.layers.test(ie.layers)&&(f.pushLight(oe),oe.castShadow&&f.pushShadow(oe))}),f.setupLights();let fe=new Set;return I.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;let Pe=oe.material;if(Pe)if(Array.isArray(Pe))for(let qe=0;qe<Pe.length;qe++){let Je=Pe[qe];yt(Je,ue,oe),fe.add(Je)}else yt(Pe,ue,oe),fe.add(Pe)}),f=_.pop(),fe},this.compileAsync=function(I,ie,ue=null){let fe=this.compile(I,ie,ue);return new Promise(oe=>{function Pe(){if(fe.forEach(function(qe){pe.get(qe).currentProgram.isReady()&&fe.delete(qe)}),fe.size===0){oe(I);return}setTimeout(Pe,10)}ke.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let at=null;function ki(I){at&&at(I)}function oi(){Ms.stop()}function ha(){Ms.start()}let Ms=new P0;Ms.setAnimationLoop(ki),typeof self<"u"&&Ms.setContext(self),this.setAnimationLoop=function(I){at=I,le.setAnimationLoop(I),I===null?Ms.stop():Ms.start()},le.addEventListener("sessionstart",oi),le.addEventListener("sessionend",ha),this.render=function(I,ie){if(ie!==void 0&&ie.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ie.parent===null&&ie.matrixWorldAutoUpdate===!0&&ie.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(ie),ie=le.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,ie,b),f=q.get(I,_.length),f.init(ie),_.push(f),K.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),L.setFromProjectionMatrix(K,Hi,ie.reversedDepth),G=this.localClippingEnabled,he=Q.init(this.clippingPlanes,G),g=H.get(I,x.length),g.init(),x.push(g),le.enabled===!0&&le.isPresenting===!0){let Pe=y.xr.getDepthSensingMesh();Pe!==null&&ua(Pe,ie,-1/0,y.sortObjects)}ua(I,ie,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(re,J),ze=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,ze&&me.addToRenderList(g,I),this.info.render.frame++,he===!0&&Q.beginShadows();let ue=f.state.shadowsArray;ce.render(ue,I,ie),he===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();let fe=g.opaque,oe=g.transmissive;if(f.setupLights(),ie.isArrayCamera){let Pe=ie.cameras;if(oe.length>0)for(let qe=0,Je=Pe.length;qe<Je;qe++){let $e=Pe[qe];Nd(fe,oe,I,$e)}ze&&me.render(I);for(let qe=0,Je=Pe.length;qe<Je;qe++){let $e=Pe[qe];Dd(g,I,$e,$e.viewport)}}else oe.length>0&&Nd(fe,oe,I,ie),ze&&me.render(I),Dd(g,I,ie);b!==null&&R===0&&(Me.updateMultisampleRenderTarget(b),Me.updateRenderTargetMipmap(b)),I.isScene===!0&&I.onAfterRender(y,I,ie),Ee.resetDefaultState(),M=-1,w=null,_.pop(),_.length>0?(f=_[_.length-1],he===!0&&Q.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function ua(I,ie,ue,fe){if(I.visible===!1)return;if(I.layers.test(ie.layers)){if(I.isGroup)ue=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(ie);else if(I.isLight)f.pushLight(I),I.castShadow&&f.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||L.intersectsSprite(I)){fe&&ve.setFromMatrixPosition(I.matrixWorld).applyMatrix4(K);let qe=j.update(I),Je=I.material;Je.visible&&g.push(I,qe,Je,ue,ve.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||L.intersectsObject(I))){let qe=j.update(I),Je=I.material;if(fe&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),ve.copy(I.boundingSphere.center)):(qe.boundingSphere===null&&qe.computeBoundingSphere(),ve.copy(qe.boundingSphere.center)),ve.applyMatrix4(I.matrixWorld).applyMatrix4(K)),Array.isArray(Je)){let $e=qe.groups;for(let et=0,it=$e.length;et<it;et++){let Ke=$e[et],ut=Je[Ke.materialIndex];ut&&ut.visible&&g.push(I,qe,ut,ue,ve.z,Ke)}}else Je.visible&&g.push(I,qe,Je,ue,ve.z,null)}}let Pe=I.children;for(let qe=0,Je=Pe.length;qe<Je;qe++)ua(Pe[qe],ie,ue,fe)}function Dd(I,ie,ue,fe){let oe=I.opaque,Pe=I.transmissive,qe=I.transparent;f.setupLightsView(ue),he===!0&&Q.setGlobalState(y.clippingPlanes,ue),fe&&Y.viewport(C.copy(fe)),oe.length>0&&Al(oe,ie,ue),Pe.length>0&&Al(Pe,ie,ue),qe.length>0&&Al(qe,ie,ue),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function Nd(I,ie,ue,fe){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[fe.id]===void 0&&(f.state.transmissionRenderTarget[fe.id]=new Et(1,1,{generateMipmaps:!0,type:ke.has("EXT_color_buffer_half_float")||ke.has("EXT_color_buffer_float")?En:Ti,minFilter:Ut,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));let Pe=f.state.transmissionRenderTarget[fe.id],qe=fe.viewport||C;Pe.setSize(qe.z*y.transmissionResolutionScale,qe.w*y.transmissionResolutionScale);let Je=y.getRenderTarget(),$e=y.getActiveCubeFace(),et=y.getActiveMipmapLevel();y.setRenderTarget(Pe),y.getClearColor(F),V=y.getClearAlpha(),V<1&&y.setClearColor(16777215,.5),y.clear(),ze&&me.render(ue);let it=y.toneMapping;y.toneMapping=qi;let Ke=fe.viewport;if(fe.viewport!==void 0&&(fe.viewport=void 0),f.setupLightsView(fe),he===!0&&Q.setGlobalState(y.clippingPlanes,fe),Al(I,ue,fe),Me.updateMultisampleRenderTarget(Pe),Me.updateRenderTargetMipmap(Pe),ke.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let Tt=0,Yt=ie.length;Tt<Yt;Tt++){let Nt=ie[Tt],Ct=Nt.object,je=Nt.geometry,Ht=Nt.material,vt=Nt.group;if(Ht.side===Pt&&Ct.layers.test(fe.layers)){let ai=Ht.side;Ht.side=cn,Ht.needsUpdate=!0,Fd(Ct,ue,fe,je,Ht,vt),Ht.side=ai,Ht.needsUpdate=!0,ut=!0}}ut===!0&&(Me.updateMultisampleRenderTarget(Pe),Me.updateRenderTargetMipmap(Pe))}y.setRenderTarget(Je,$e,et),y.setClearColor(F,V),Ke!==void 0&&(fe.viewport=Ke),y.toneMapping=it}function Al(I,ie,ue){let fe=ie.isScene===!0?ie.overrideMaterial:null;for(let oe=0,Pe=I.length;oe<Pe;oe++){let qe=I[oe],Je=qe.object,$e=qe.geometry,et=qe.group,it=qe.material;it.allowOverride===!0&&fe!==null&&(it=fe),Je.layers.test(ue.layers)&&Fd(Je,ie,ue,$e,it,et)}}function Fd(I,ie,ue,fe,oe,Pe){I.onBeforeRender(y,ie,ue,fe,oe,Pe),I.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),oe.onBeforeRender(y,ie,ue,fe,I,Pe),oe.transparent===!0&&oe.side===Pt&&oe.forceSinglePass===!1?(oe.side=cn,oe.needsUpdate=!0,y.renderBufferDirect(ue,ie,fe,oe,I,Pe),oe.side=Wi,oe.needsUpdate=!0,y.renderBufferDirect(ue,ie,fe,oe,I,Pe),oe.side=Pt):y.renderBufferDirect(ue,ie,fe,oe,I,Pe),I.onAfterRender(y,ie,ue,fe,oe,Pe)}function El(I,ie,ue){ie.isScene!==!0&&(ie=we);let fe=pe.get(I),oe=f.state.lights,Pe=f.state.shadowsArray,qe=oe.state.version,Je=T.getParameters(I,oe.state,Pe,ie,ue),$e=T.getProgramCacheKey(Je),et=fe.programs;fe.environment=I.isMeshStandardMaterial?ie.environment:null,fe.fog=ie.fog,fe.envMap=(I.isMeshStandardMaterial?Te:We).get(I.envMap||fe.environment),fe.envMapRotation=fe.environment!==null&&I.envMap===null?ie.environmentRotation:I.envMapRotation,et===void 0&&(I.addEventListener("dispose",ge),et=new Map,fe.programs=et);let it=et.get($e);if(it!==void 0){if(fe.currentProgram===it&&fe.lightsStateVersion===qe)return zd(I,Je),it}else Je.uniforms=T.getUniforms(I),I.onBeforeCompile(Je,y),it=T.acquireProgram(Je,$e),et.set($e,it),fe.uniforms=Je.uniforms;let Ke=fe.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ke.clippingPlanes=Q.uniform),zd(I,Je),fe.needsLights=E1(I),fe.lightsStateVersion=qe,fe.needsLights&&(Ke.ambientLightColor.value=oe.state.ambient,Ke.lightProbe.value=oe.state.probe,Ke.directionalLights.value=oe.state.directional,Ke.directionalLightShadows.value=oe.state.directionalShadow,Ke.spotLights.value=oe.state.spot,Ke.spotLightShadows.value=oe.state.spotShadow,Ke.rectAreaLights.value=oe.state.rectArea,Ke.ltc_1.value=oe.state.rectAreaLTC1,Ke.ltc_2.value=oe.state.rectAreaLTC2,Ke.pointLights.value=oe.state.point,Ke.pointLightShadows.value=oe.state.pointShadow,Ke.hemisphereLights.value=oe.state.hemi,Ke.directionalShadowMap.value=oe.state.directionalShadowMap,Ke.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,Ke.spotShadowMap.value=oe.state.spotShadowMap,Ke.spotLightMatrix.value=oe.state.spotLightMatrix,Ke.spotLightMap.value=oe.state.spotLightMap,Ke.pointShadowMap.value=oe.state.pointShadowMap,Ke.pointShadowMatrix.value=oe.state.pointShadowMatrix),fe.currentProgram=it,fe.uniformsList=null,it}function Ud(I){if(I.uniformsList===null){let ie=I.currentProgram.getUniforms();I.uniformsList=ko.seqWithValue(ie.seq,I.uniforms)}return I.uniformsList}function zd(I,ie){let ue=pe.get(I);ue.outputColorSpace=ie.outputColorSpace,ue.batching=ie.batching,ue.batchingColor=ie.batchingColor,ue.instancing=ie.instancing,ue.instancingColor=ie.instancingColor,ue.instancingMorph=ie.instancingMorph,ue.skinning=ie.skinning,ue.morphTargets=ie.morphTargets,ue.morphNormals=ie.morphNormals,ue.morphColors=ie.morphColors,ue.morphTargetsCount=ie.morphTargetsCount,ue.numClippingPlanes=ie.numClippingPlanes,ue.numIntersection=ie.numClipIntersection,ue.vertexAlphas=ie.vertexAlphas,ue.vertexTangents=ie.vertexTangents,ue.toneMapping=ie.toneMapping}function T1(I,ie,ue,fe,oe){ie.isScene!==!0&&(ie=we),Me.resetTextureUnits();let Pe=ie.fog,qe=fe.isMeshStandardMaterial?ie.environment:null,Je=b===null?y.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:Ps,$e=(fe.isMeshStandardMaterial?Te:We).get(fe.envMap||qe),et=fe.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,it=!!ue.attributes.tangent&&(!!fe.normalMap||fe.anisotropy>0),Ke=!!ue.morphAttributes.position,ut=!!ue.morphAttributes.normal,Tt=!!ue.morphAttributes.color,Yt=qi;fe.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(Yt=y.toneMapping);let Nt=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,Ct=Nt!==void 0?Nt.length:0,je=pe.get(fe),Ht=f.state.lights;if(he===!0&&(G===!0||I!==w)){let kn=I===w&&fe.id===M;Q.setState(fe,I,kn)}let vt=!1;fe.version===je.__version?(je.needsLights&&je.lightsStateVersion!==Ht.state.version||je.outputColorSpace!==Je||oe.isBatchedMesh&&je.batching===!1||!oe.isBatchedMesh&&je.batching===!0||oe.isBatchedMesh&&je.batchingColor===!0&&oe.colorTexture===null||oe.isBatchedMesh&&je.batchingColor===!1&&oe.colorTexture!==null||oe.isInstancedMesh&&je.instancing===!1||!oe.isInstancedMesh&&je.instancing===!0||oe.isSkinnedMesh&&je.skinning===!1||!oe.isSkinnedMesh&&je.skinning===!0||oe.isInstancedMesh&&je.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&je.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&je.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&je.instancingMorph===!1&&oe.morphTexture!==null||je.envMap!==$e||fe.fog===!0&&je.fog!==Pe||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==Q.numPlanes||je.numIntersection!==Q.numIntersection)||je.vertexAlphas!==et||je.vertexTangents!==it||je.morphTargets!==Ke||je.morphNormals!==ut||je.morphColors!==Tt||je.toneMapping!==Yt||je.morphTargetsCount!==Ct)&&(vt=!0):(vt=!0,je.__version=fe.version);let ai=je.currentProgram;vt===!0&&(ai=El(fe,ie,oe));let io=!1,li=!1,fa=!1,Wt=ai.getUniforms(),bi=je.uniforms;if(Y.useProgram(ai.program)&&(io=!0,li=!0,fa=!0),fe.id!==M&&(M=fe.id,li=!0),io||w!==I){Y.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Wt.setValue(U,"projectionMatrix",I.projectionMatrix),Wt.setValue(U,"viewMatrix",I.matrixWorldInverse);let Xn=Wt.map.cameraPosition;Xn!==void 0&&Xn.setValue(U,te.setFromMatrixPosition(I.matrixWorld)),Le.logarithmicDepthBuffer&&Wt.setValue(U,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(fe.isMeshPhongMaterial||fe.isMeshToonMaterial||fe.isMeshLambertMaterial||fe.isMeshBasicMaterial||fe.isMeshStandardMaterial||fe.isShaderMaterial)&&Wt.setValue(U,"isOrthographic",I.isOrthographicCamera===!0),w!==I&&(w=I,li=!0,fa=!0)}if(oe.isSkinnedMesh){Wt.setOptional(U,oe,"bindMatrix"),Wt.setOptional(U,oe,"bindMatrixInverse");let kn=oe.skeleton;kn&&(kn.boneTexture===null&&kn.computeBoneTexture(),Wt.setValue(U,"boneTexture",kn.boneTexture,Me))}oe.isBatchedMesh&&(Wt.setOptional(U,oe,"batchingTexture"),Wt.setValue(U,"batchingTexture",oe._matricesTexture,Me),Wt.setOptional(U,oe,"batchingIdTexture"),Wt.setValue(U,"batchingIdTexture",oe._indirectTexture,Me),Wt.setOptional(U,oe,"batchingColorTexture"),oe._colorsTexture!==null&&Wt.setValue(U,"batchingColorTexture",oe._colorsTexture,Me));let wi=ue.morphAttributes;if((wi.position!==void 0||wi.normal!==void 0||wi.color!==void 0)&&ee.update(oe,ue,ai),(li||je.receiveShadow!==oe.receiveShadow)&&(je.receiveShadow=oe.receiveShadow,Wt.setValue(U,"receiveShadow",oe.receiveShadow)),fe.isMeshGouraudMaterial&&fe.envMap!==null&&(bi.envMap.value=$e,bi.flipEnvMap.value=$e.isCubeTexture&&$e.isRenderTargetTexture===!1?-1:1),fe.isMeshStandardMaterial&&fe.envMap===null&&ie.environment!==null&&(bi.envMapIntensity.value=ie.environmentIntensity),li&&(Wt.setValue(U,"toneMappingExposure",y.toneMappingExposure),je.needsLights&&A1(bi,fa),Pe&&fe.fog===!0&&D.refreshFogUniforms(bi,Pe),D.refreshMaterialUniforms(bi,fe,k,X,f.state.transmissionRenderTarget[I.id]),ko.upload(U,Ud(je),bi,Me)),fe.isShaderMaterial&&fe.uniformsNeedUpdate===!0&&(ko.upload(U,Ud(je),bi,Me),fe.uniformsNeedUpdate=!1),fe.isSpriteMaterial&&Wt.setValue(U,"center",oe.center),Wt.setValue(U,"modelViewMatrix",oe.modelViewMatrix),Wt.setValue(U,"normalMatrix",oe.normalMatrix),Wt.setValue(U,"modelMatrix",oe.matrixWorld),fe.isShaderMaterial||fe.isRawShaderMaterial){let kn=fe.uniformsGroups;for(let Xn=0,gu=kn.length;Xn<gu;Xn++){let gr=kn[Xn];Oe.update(gr,ai),Oe.bind(gr,ai)}}return ai}function A1(I,ie){I.ambientLightColor.needsUpdate=ie,I.lightProbe.needsUpdate=ie,I.directionalLights.needsUpdate=ie,I.directionalLightShadows.needsUpdate=ie,I.pointLights.needsUpdate=ie,I.pointLightShadows.needsUpdate=ie,I.spotLights.needsUpdate=ie,I.spotLightShadows.needsUpdate=ie,I.rectAreaLights.needsUpdate=ie,I.hemisphereLights.needsUpdate=ie}function E1(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(I,ie,ue){let fe=pe.get(I);fe.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,fe.__autoAllocateDepthBuffer===!1&&(fe.__useRenderToTexture=!1),pe.get(I.texture).__webglTexture=ie,pe.get(I.depthTexture).__webglTexture=fe.__autoAllocateDepthBuffer?void 0:ue,fe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,ie){let ue=pe.get(I);ue.__webglFramebuffer=ie,ue.__useDefaultFramebuffer=ie===void 0};let C1=U.createFramebuffer();this.setRenderTarget=function(I,ie=0,ue=0){b=I,S=ie,R=ue;let fe=!0,oe=null,Pe=!1,qe=!1;if(I){let $e=pe.get(I);if($e.__useDefaultFramebuffer!==void 0)Y.bindFramebuffer(U.FRAMEBUFFER,null),fe=!1;else if($e.__webglFramebuffer===void 0)Me.setupRenderTarget(I);else if($e.__hasExternalTextures)Me.rebindTextures(I,pe.get(I.texture).__webglTexture,pe.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Ke=I.depthTexture;if($e.__boundDepthTexture!==Ke){if(Ke!==null&&pe.has(Ke)&&(I.width!==Ke.image.width||I.height!==Ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Me.setupDepthRenderbuffer(I)}}let et=I.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(qe=!0);let it=pe.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(it[ie])?oe=it[ie][ue]:oe=it[ie],Pe=!0):I.samples>0&&Me.useMultisampledRTT(I)===!1?oe=pe.get(I).__webglMultisampledFramebuffer:Array.isArray(it)?oe=it[ue]:oe=it,C.copy(I.viewport),P.copy(I.scissor),O=I.scissorTest}else C.copy($).multiplyScalar(k).floor(),P.copy(ne).multiplyScalar(k).floor(),O=ae;if(ue!==0&&(oe=C1),Y.bindFramebuffer(U.FRAMEBUFFER,oe)&&fe&&Y.drawBuffers(I,oe),Y.viewport(C),Y.scissor(P),Y.setScissorTest(O),Pe){let $e=pe.get(I.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+ie,$e.__webglTexture,ue)}else if(qe){let $e=ie;for(let et=0;et<I.textures.length;et++){let it=pe.get(I.textures[et]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+et,it.__webglTexture,ue,$e)}}else if(I!==null&&ue!==0){let $e=pe.get(I.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,$e.__webglTexture,ue)}M=-1},this.readRenderTargetPixels=function(I,ie,ue,fe,oe,Pe,qe,Je=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $e=pe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&qe!==void 0&&($e=$e[qe]),$e){Y.bindFramebuffer(U.FRAMEBUFFER,$e);try{let et=I.textures[Je],it=et.format,Ke=et.type;if(!Le.textureFormatReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Le.textureTypeReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ie>=0&&ie<=I.width-fe&&ue>=0&&ue<=I.height-oe&&(I.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Je),U.readPixels(ie,ue,fe,oe,Ie.convert(it),Ie.convert(Ke),Pe))}finally{let et=b!==null?pe.get(b).__webglFramebuffer:null;Y.bindFramebuffer(U.FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(I,ie,ue,fe,oe,Pe,qe,Je=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $e=pe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&qe!==void 0&&($e=$e[qe]),$e)if(ie>=0&&ie<=I.width-fe&&ue>=0&&ue<=I.height-oe){Y.bindFramebuffer(U.FRAMEBUFFER,$e);let et=I.textures[Je],it=et.format,Ke=et.type;if(!Le.textureFormatReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Le.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ut),U.bufferData(U.PIXEL_PACK_BUFFER,Pe.byteLength,U.STREAM_READ),I.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Je),U.readPixels(ie,ue,fe,oe,Ie.convert(it),Ie.convert(Ke),0);let Tt=b!==null?pe.get(b).__webglFramebuffer:null;Y.bindFramebuffer(U.FRAMEBUFFER,Tt);let Yt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Qp(U,Yt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ut),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Pe),U.deleteBuffer(ut),U.deleteSync(Yt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,ie=null,ue=0){let fe=Math.pow(2,-ue),oe=Math.floor(I.image.width*fe),Pe=Math.floor(I.image.height*fe),qe=ie!==null?ie.x:0,Je=ie!==null?ie.y:0;Me.setTexture2D(I,0),U.copyTexSubImage2D(U.TEXTURE_2D,ue,0,0,qe,Je,oe,Pe),Y.unbindTexture()};let R1=U.createFramebuffer(),P1=U.createFramebuffer();this.copyTextureToTexture=function(I,ie,ue=null,fe=null,oe=0,Pe=null){Pe===null&&(oe!==0?(Mo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Pe=oe,oe=0):Pe=0);let qe,Je,$e,et,it,Ke,ut,Tt,Yt,Nt=I.isCompressedTexture?I.mipmaps[Pe]:I.image;if(ue!==null)qe=ue.max.x-ue.min.x,Je=ue.max.y-ue.min.y,$e=ue.isBox3?ue.max.z-ue.min.z:1,et=ue.min.x,it=ue.min.y,Ke=ue.isBox3?ue.min.z:0;else{let wi=Math.pow(2,-oe);qe=Math.floor(Nt.width*wi),Je=Math.floor(Nt.height*wi),I.isDataArrayTexture?$e=Nt.depth:I.isData3DTexture?$e=Math.floor(Nt.depth*wi):$e=1,et=0,it=0,Ke=0}fe!==null?(ut=fe.x,Tt=fe.y,Yt=fe.z):(ut=0,Tt=0,Yt=0);let Ct=Ie.convert(ie.format),je=Ie.convert(ie.type),Ht;ie.isData3DTexture?(Me.setTexture3D(ie,0),Ht=U.TEXTURE_3D):ie.isDataArrayTexture||ie.isCompressedArrayTexture?(Me.setTexture2DArray(ie,0),Ht=U.TEXTURE_2D_ARRAY):(Me.setTexture2D(ie,0),Ht=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,ie.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ie.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,ie.unpackAlignment);let vt=U.getParameter(U.UNPACK_ROW_LENGTH),ai=U.getParameter(U.UNPACK_IMAGE_HEIGHT),io=U.getParameter(U.UNPACK_SKIP_PIXELS),li=U.getParameter(U.UNPACK_SKIP_ROWS),fa=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Nt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Nt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,et),U.pixelStorei(U.UNPACK_SKIP_ROWS,it),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ke);let Wt=I.isDataArrayTexture||I.isData3DTexture,bi=ie.isDataArrayTexture||ie.isData3DTexture;if(I.isDepthTexture){let wi=pe.get(I),kn=pe.get(ie),Xn=pe.get(wi.__renderTarget),gu=pe.get(kn.__renderTarget);Y.bindFramebuffer(U.READ_FRAMEBUFFER,Xn.__webglFramebuffer),Y.bindFramebuffer(U.DRAW_FRAMEBUFFER,gu.__webglFramebuffer);for(let gr=0;gr<$e;gr++)Wt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,pe.get(I).__webglTexture,oe,Ke+gr),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,pe.get(ie).__webglTexture,Pe,Yt+gr)),U.blitFramebuffer(et,it,qe,Je,ut,Tt,qe,Je,U.DEPTH_BUFFER_BIT,U.NEAREST);Y.bindFramebuffer(U.READ_FRAMEBUFFER,null),Y.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(oe!==0||I.isRenderTargetTexture||pe.has(I)){let wi=pe.get(I),kn=pe.get(ie);Y.bindFramebuffer(U.READ_FRAMEBUFFER,R1),Y.bindFramebuffer(U.DRAW_FRAMEBUFFER,P1);for(let Xn=0;Xn<$e;Xn++)Wt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,wi.__webglTexture,oe,Ke+Xn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,wi.__webglTexture,oe),bi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,kn.__webglTexture,Pe,Yt+Xn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,kn.__webglTexture,Pe),oe!==0?U.blitFramebuffer(et,it,qe,Je,ut,Tt,qe,Je,U.COLOR_BUFFER_BIT,U.NEAREST):bi?U.copyTexSubImage3D(Ht,Pe,ut,Tt,Yt+Xn,et,it,qe,Je):U.copyTexSubImage2D(Ht,Pe,ut,Tt,et,it,qe,Je);Y.bindFramebuffer(U.READ_FRAMEBUFFER,null),Y.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else bi?I.isDataTexture||I.isData3DTexture?U.texSubImage3D(Ht,Pe,ut,Tt,Yt,qe,Je,$e,Ct,je,Nt.data):ie.isCompressedArrayTexture?U.compressedTexSubImage3D(Ht,Pe,ut,Tt,Yt,qe,Je,$e,Ct,Nt.data):U.texSubImage3D(Ht,Pe,ut,Tt,Yt,qe,Je,$e,Ct,je,Nt):I.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Pe,ut,Tt,qe,Je,Ct,je,Nt.data):I.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Pe,ut,Tt,Nt.width,Nt.height,Ct,Nt.data):U.texSubImage2D(U.TEXTURE_2D,Pe,ut,Tt,qe,Je,Ct,je,Nt);U.pixelStorei(U.UNPACK_ROW_LENGTH,vt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ai),U.pixelStorei(U.UNPACK_SKIP_PIXELS,io),U.pixelStorei(U.UNPACK_SKIP_ROWS,li),U.pixelStorei(U.UNPACK_SKIP_IMAGES,fa),Pe===0&&ie.generateMipmaps&&U.generateMipmap(Ht),Y.unbindTexture()},this.initRenderTarget=function(I){pe.get(I).__webglFramebuffer===void 0&&Me.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Me.setTextureCube(I,0):I.isData3DTexture?Me.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Me.setTexture2DArray(I,0):Me.setTexture2D(I,0),Y.unbindTexture()},this.resetState=function(){S=0,R=0,b=null,Y.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var Uf=-2.05,Nn=i=>()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};function T_(i){let t=new Uint8Array(262144);for(let s=0;s<4;s++){let r=new Float32Array(65536);for(let o=8,a=1;o<=256;o*=2,a*=.55){let h=Float32Array.from({length:o*o},()=>i()-.5);for(let l=0;l<256;l++)for(let d=0;d<256;d++){let u=d*o/256,m=l*o/256,c=u|0,v=m|0,p=u-c,g=m-v;p=p*p*(3-2*p),g=g*g*(3-2*g);let f=(x,_)=>h[_%o*o+x%o];r[l*256+d]+=a*((1-g)*((1-p)*f(c,v)+p*f(c+1,v))+g*((1-p)*f(c,v+1)+p*f(c+1,v+1)))}}for(let o=0;o<r.length;o++)t[4*o+s]=Math.max(0,Math.min(255,128+r[o]*170))}let n=new Si(t,256,256);return n.wrapS=n.wrapT=An,n.generateMipmaps=!0,n.minFilter=Ut,n.magFilter=At,n.needsUpdate=!0,n}function A_(i){let t=new To(Uint8Array.from({length:32768},()=>i()*256),32,32,32);return t.format=Fo,t.type=Ti,t.minFilter=t.magFilter=At,t.wrapS=t.wrapT=t.wrapR=An,t.unpackAlignment=1,t.needsUpdate=!0,t}var Vo=14,Oo=3.2,Us=(i,e,t)=>new W(i,e,t),xe={uTime:{value:0},uMir:{value:0},uSun:{value:Us(.2,1,.1).normalize()},uSunAir:{value:Us(.2,1,.1).normalize()},uSunCol:{value:Us(3,2.85,2.5)},uSkyCol:{value:Us(.8,.95,1.05)},uKd:{value:Us(.27,.405,.98)},uC:{value:Us(.31,.437,1)},uScat:{value:Us(.0066,.0064,.0056)},tCau:{value:null},tMask:{value:null},tNoise:{value:T_(Nn(7))},tVol:{value:A_(Nn(12))},uMaskC:{value:new Ne(0,-3.5)},uOcc:{value:Array.from({length:10},()=>new _t(0,50,0,.1))},uIce:{value:0},uSnow:{value:0},uPass:{value:1},uPads:{value:1},uPadAge:{value:0},uPadLight:{value:1},uWeed:{value:1},uWeedAge:{value:0},uFloat:{value:0},uLitter:{value:.2},uTree:{value:Us(.035,.07,.022)},uLeaves:{value:1},uCloud:{value:0},uNight:{value:0},uRain:{value:0},uSnowfall:{value:0},uWind:{value:.2},uWave:{value:1},uDrift:{value:new Ne},uNest:{value:Us(0,0,0)},uPx:{value:.0014},uBloom:{value:0},uCamY:{value:-1.1},uRip:{value:Array.from({length:8},()=>new _t(0,0,-99,0))}},bt=`
uniform float uTime,uMir,uIce,uSnow,uPass,uPads,uPadAge,uPadLight,uWeed,uWeedAge,uFloat,uLitter,uLeaves,uCloud,uNight,uRain,uSnowfall,uWind;
uniform vec2 uDir,uDrift; // the direction of the wind, and how far it went since the start
uniform vec3 uTree,uNest;
uniform vec3 uSun,uSunAir,uSunCol,uSkyCol,uKd,uC,uScat;
uniform sampler2D tCau,tMask,tNoise;
uniform highp sampler3D tVol;
uniform vec2 uMaskC;
uniform vec4 uOcc[10];
const float MASK=${Vo.toFixed(1)},CAU=${Oo.toFixed(1)},PI=3.14159265;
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
`,F0=`
vec3 dry(vec3 p,vec3 N,vec3 V,vec3 alb,float gl,float sil,vec3 tr,float ao){
  float nl=dot(N,uSunAir),nv=max(dot(N,V),0.);
  vec3 up=uSkyCol*1.45,dn=(uSkyCol*.42+uSunCol*.05)*vec3(.40,.42,.28),E=mix(dn,up,smoothstep(-1.,1.,N.y))*ao;
  vec3 c=alb*(uSunCol*max(nl,0.)*.9+E)+tr*(uSunCol*max(-nl,0.)*.8+up*.4*ao);
  float fr=.04+.96*pow(1.-nv,5.),pw=mix(14.,220.,gl);vec3 H=normalize(uSunAir+V),R=reflect(-V,N);
  c+=uSunCol*pow(max(dot(N,H),0.),pw)*(pw+8.)/25.*fr*gl;
  vec3 env=mix(dn*.8,uSkyCol*mix(1.5,.9,R.y),smoothstep(-.08,.25,R.y));c+=env*fr*gl*.7;
  return mix(c,env*mix(vec3(1.),alb*2.,.6),sil*.6);
}`,E_=(i,e,t)=>i.replace(/void\s+main\s*\(\s*\)/,"void draw()")+`
void main(){draw();`+(t?"uvec4 b=floatBitsToUint(gl_FragColor)&0x7f800000u;if(b.x==0x7f800000u||b.y==0x7f800000u||b.z==0x7f800000u||b.w==0x7f800000u)discard;":"")+`gl_FragColor=min(max(gl_FragColor,0.),vec4(vec3(${e.toFixed(1)}),1.))*float(dot(gl_FragColor.rgb,vec3(1.))<1e4);}`,Kt=class extends Rt{constructor({top:e=90,exact:t=!1,...n}={}){super(n.fragmentShader?{...n,fragmentShader:E_(n.fragmentShader,e,t)}:void 0)}},U0=[];{let i=Nn(41);for(let[e,t,n]of[[2,1,.009],[3,-1,.011],[4,3,.013],[6,1,.017],[7,-4,.018],[9,3,.021],[8,8,.017],[12,-2,.02],[11,7,.018],[15,4,.017],[14,-9,.015],[18,3,.013],[-5,9,.012],[4,13,.012],[-3,-7,.008]]){let s=2*Math.PI*Math.hypot(e,t)/Oo;U0.push({kx:2*Math.PI*e/Oo,ky:2*Math.PI*t/Oo,a:n/s,w:Math.sqrt(9.81*s+73e-6*s**3),p:i()*6.28})}}var C_=`
uniform float uWave;
vec3 wave(vec2 p,float t){ // height, slope x, slope z
  vec3 r=vec3(0.);float a;
  ${U0.map(i=>`a=dot(p,vec2(${i.kx.toFixed(5)},${i.ky.toFixed(5)}))-${i.w.toFixed(5)}*t+${i.p.toFixed(4)};r+=vec3(${i.a.toFixed(6)}*sin(a),vec2(${(i.a*i.kx).toFixed(6)},${(i.a*i.ky).toFixed(6)})*cos(a));`).join(`
  `)}
  return r*uWave;
}`,bh=class{constructor(e=512,t=220){this.rt=new Et(e,e,{type:En,format:sn,depthBuffer:!1,generateMipmaps:!0,minFilter:Ut,magFilter:At,wrapS:An,wrapT:An}),xe.tCau.value=this.rt.texture;let n=new Zt(1.24,1.24,t,t);this.scene=new _n,this.cam=new bn(-.5,.5,.5,-.5,-1,1);let s=new Ue(n,new Rt({uniforms:{uTime:xe.uTime,uWave:xe.uWave},depthTest:!1,depthWrite:!1,blending:hs,blendSrc:Fs,blendDst:Fs,vertexShader:`uniform float uTime;varying vec2 a,b;${C_}
        void main(){vec2 q=position.xy*${Oo.toFixed(1)};vec3 w=wave(q,uTime);
        vec2 off=w.yz*.25*1.25*1.9;a=q;b=q+off;gl_Position=vec4(b/${Oo.toFixed(1)}*2.,0.,1.);}`,fragmentShader:"varying vec2 a,b;void main(){float A=length(cross(vec3(dFdx(a),0.),vec3(dFdy(a),0.))),B=length(cross(vec3(dFdx(b),0.),vec3(dFdy(b),0.)));gl_FragColor=vec4(vec3(clamp(A/max(B,1e-9),0.,9.)),1.);}"}));s.frustumCulled=!1,this.scene.add(s)}render(e){e.setRenderTarget(this.rt),e.setClearColor(0,1),e.clear(),e.render(this.scene,this.cam),e.setRenderTarget(null)}},rn=(i,e,t=1)=>{let n=xe.uRip.value;n.unshift(n.pop()),n[0].set(i,e,xe.uTime.value,t)};var{sin:Th,cos:Ah,sqrt:Go,exp:kf,PI:Ai,max:wh,min:Mh}=Math,k0=Ai/180,zs=(i,e,t)=>(i=wh(0,Mh(1,(i-e)/(t-e))),i*i*(3-2*i)),kr=16,cr=[],zf=Nn(52);for(let i=0;i<kr;i++){let e=2.5*.835**i*(.95+.1*zf()),t=2*Ai/e,n=[.16,-.34,.42,-.12,.58,-.5,.22,-.78,.7,-.3,.95,-.62,.1,1.1,-.95,.45][i]+.08*(zf()-.5);cr.push({x:t*Ah(n),y:t*Th(n),k:t,w:Go(9.81*t+73e-6*t**3),p:2*Ai*zf()})}var B0=Array.from({length:4},()=>new _t),O0=Array.from({length:4},()=>new _t),V0=(i,e,t)=>i[e>>2].setComponent(e&3,t);Object.assign(xe,{uGlass:{value:0},uDir:{value:new Ne(1,0)},uAmp:{value:B0},uPhase:{value:O0},uCrest:{value:0},uBlow:{value:0},tRip:{value:null},uSea:{value:new _t(0,0,1,1)}});var Ei=`
uniform vec4 uAmp[4],uPhase[4];uniform float uCrest;
vec3 wave(vec2 p){ // height, slope x, slope z
  vec2 q=vec2(dot(p,uDir),uDir.x*p.y-uDir.y*p.x);vec3 r=vec3(0.);float a;
  ${cr.map((i,e)=>{let t=`[${e>>2}].${"xyzw"[e&3]}`;return`a=dot(q,vec2(${i.x.toFixed(5)},${i.y.toFixed(5)}))-uPhase${t};r+=uAmp${t}*vec3(sin(a),vec2(${i.x.toFixed(5)},${i.y.toFixed(5)})*cos(a));`}).join(`
  `)}
  r.yz*=1.+2.*uCrest*r.x;r.x+=uCrest*r.x*r.x; // the crests are sharper than the troughs
  return vec3(r.x,uDir*r.y+vec2(-uDir.y,uDir.x)*r.z);
}`,G0=new Float32Array(kr),z0=new Float32Array(kr),H0=new Float32Array(kr),Lt={crest:0,sea:[0,0,1,1],angle:null,speed:0,level:1,turn:!1},ks=(i,e)=>{let t=xe.uDir.value,n=i*t.x+e*t.y,s=t.x*e-t.y*i,r=0;for(let o=0;o<kr;o++)r+=G0[o]*Th(cr[o].x*n+cr[o].y*s-H0[o]);return r+Lt.crest*r*r},R_={high:1};function P_(i,e){let t=Ah((e-228)*k0),n=.25+.75*zs(t,-.4,.85),s=i/3.6,r=Mh(.095,.0068*s*n*zs(s,.4,3.6))*R_.high,o=wh(.2,21*r),a=2*Ai/o,h=.68*s*(.45+.55*n),l=0,d=cr.map(p=>{let g=(a/p.k)**2,f=g*kf(-1.25*g)*Mh(1,(p.k/a)**-.25);return l+=f,f}),u=r/4*Go(2/wh(l,1e-6)),m=1-zs(r,.01,.035),c=0;return{a:cr.map((p,g)=>{let f=u*Go(d[g])+.0045*m*zs(p.k,2.6,4.5)*zs(p.k,22,7)/p.k;return c+=(f*p.k)**2/2,f}),high:r,slope:Go(c),crest:a*zs(r,.012,.05)*.8,rip:.19*zs(h,.9,5.5),bare:.66-.5*zs(h,.8,4.2),lee:.3+.7*zs(t,-.4,.6),gust:s*.5}}function W0(i,e,t,n=!1){let s=P_(e,t),r=(t-58)*k0,o=n||(n=Lt.angle===null)?1:1-kf(-i/3.5),a=n?0:((r-Lt.angle)%(2*Ai)+3*Ai)%(2*Ai)-Ai;Math.abs(a)>1&&(Lt.turn=!0),(n||Lt.turn&&Lt.level<.06)&&(Lt.angle=r,Lt.turn=!1,a=0),Lt.angle+=wh(-i*.03,Mh(i*.03,a)),xe.uDir.value.set(Th(Lt.angle),-Ah(Lt.angle)),Lt.level=n?1:Lt.level+((Lt.turn?0:1)-Lt.level)*(1-kf(-i/(Lt.turn?1.2:2.5)));for(let h=0;h<kr;h++)V0(B0,h,G0[h]=Lt.level*(z0[h]+=(s.a[h]-z0[h])*o));return xe.uCrest.value=Lt.crest+=(s.crest-Lt.crest)*o,[s.slope,s.rip,s.bare,s.lee].forEach((h,l)=>{Lt.sea[l]+=(h-Lt.sea[l])*o,xe.uSea.value.setComponent(l,Lt.sea[l]*(l<2?Lt.level:1))}),Lt.speed+=(s.gust-Lt.speed)*o,xe.uBlow.value=(xe.uBlow.value+Lt.speed*i)%80,Lt.level}function q0(i){for(let e=0;e<kr;e++)V0(O0,e,H0[e]=(cr[e].w*i-cr[e].p)%(2*Ai))}var Bf=.56,Sh=class{constructor(e=256){this.rt=new Et(e,e,{type:En,format:sn,depthBuffer:!1,generateMipmaps:!0,minFilter:Ut,magFilter:At,wrapS:An,wrapT:An,anisotropy:8}),xe.tRip.value=this.rt.texture;let t=Nn(77),n=[];for(;n.length<24;){let a=3.6*7.2**t(),h=(t()+t()+t()-1.5)*1.5,l=Math.round(a*Ah(h)),d=Math.round(a*Th(h));if(l>0&&!n.some(u=>u.x===l&&u.y===d)){let u=2*Ai*Math.hypot(l,d)/Bf;n.push({x:l,y:d,k:u,w:Go(9.81*u+73e-6*u**3),p:2*Ai*t()})}}this.list=n,this.ph=Array.from({length:6},()=>new _t);let s=Go(2/n.length);this.scene=new _n,this.cam=new bn(-1,1,1,-1,0,1);let r=new Qe;r.setAttribute("position",new Fe([-1,-1,0,3,-1,0,-1,3,0],3));let o=new Ue(r,new Rt({uniforms:{uP:{value:this.ph}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=(position.xy*.5+.5)*6.2831853;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform vec4 uP[6];void main(){vec2 s=vec2(0.);${n.map((a,h)=>{let l=Math.hypot(a.x,a.y);return`s+=vec2(${(a.x/l*s).toFixed(5)},${(a.y/l*s).toFixed(5)})*cos(dot(u,vec2(${a.x}.,${a.y}.))-uP[${h>>2}].${"xyzw"[h&3]});`}).join("")}gl_FragColor=vec4(s,dot(s,s),1.);}`}));o.frustumCulled=!1,this.scene.add(o)}render(e,t){xe.uIce.value>.5||xe.uSea.value.y<.002||(this.list.forEach((n,s)=>this.ph[s>>2].setComponent(s&3,(n.w*.7*t-n.p)%(2*Ai))),e.setRenderTarget(this.rt),e.render(this.scene,this.cam),e.setRenderTarget(null))}},Eh=`
uniform sampler2D tRip;uniform vec4 uSea;uniform float uBlow;
vec2 along(vec2 q){return vec2(dot(q,uDir),uDir.x*q.y-uDir.y*q.x);}
vec2 back(vec2 s){return uDir*s.x+vec2(-uDir.y,uDir.x)*s.y;}
// Gusts: patches of ripples that run over the water with the wind.
float gust(vec2 b){vec2 g=vec2(b.x-uBlow,b.y*1.6);float n=.68*texture2D(tNoise,g*.0125).r+.32*texture2D(tNoise,g*.05+.37).g;return smoothstep(uSea.z-.12,uSea.z+.12,n);}
vec2 ripple(vec2 b){return .78*texture2D(tRip,b/${Bf.toFixed(1)}).xy+.62*(texture2D(tRip,mat2(.921,.389,-.389,.921)*b/${(Bf*2.27).toFixed(3)}).xy*mat2(.921,.389,-.389,.921));}`;var sl=43.98,Vf=-69.62,Cn=Math.PI/180,{sin:on,cos:fn,PI:$0,max:Jn,min:Rh,abs:xS,exp:X0,pow:L_}=Math,gi=Vn.smoothstep,Gf=Vn.lerp,rl=Vn.clamp,I_=15*6e4,D_=(i,e)=>{for(let t=1;t<i.length;t++)if(e<=i[t][0]){let[n,s]=i[t-1],[r,o]=i[t],a=(e-n)/(r-n);return Array.isArray(s)?s.map((h,l)=>Gf(h,o[l],a)):Gf(s,o,a)}return i.at(-1)[1]},N_={pads:[[0,0],[118,0],[135,.34],[150,.66],[170,1],[235,1],[262,.8],[285,.5],[305,.12],[320,0],[366,0]],padAge:[[0,-1],[140,-1],[156,-.4],[172,0],[235,.1],[270,.7],[292,1],[366,1]],weed:[[0,.2],[100,.14],[140,.46],[170,.9],[190,1],[250,1],[285,.7],[315,.34],[340,.24],[366,.2]],weedAge:[[0,1],[95,.8],[115,0],[245,0],[292,.9],[320,1],[366,1]],floating:[[0,0],[262,0],[275,.4],[288,1],[305,.8],[325,.15],[340,0],[366,0]],litter:[[0,.8],[100,.6],[180,.2],[262,.2],[290,.8],[310,1],[366,.8]],tree:[[0,[.06,.05,.044]],[122,[.065,.055,.042]],[136,[.095,.13,.035]],[160,[.04,.08,.024]],[255,[.045,.075,.022]],[276,[.24,.13,.022]],[288,[.33,.105,.018]],[305,[.14,.075,.03]],[318,[.06,.05,.044]],[366,[.06,.05,.044]]],leaves:[[0,.25],[122,.3],[145,.85],[160,1],[280,1],[300,.6],[318,.25],[366,.25]],murk:[[0,.88],[80,.95],[105,1.08],[150,1.02],[190,1],[260,.97],[320,.9],[366,.88]],growth:[[0,1.8],[150,1.9],[166,.8],[184,1],[244,1.45],[285,1.7],[366,1.8]]},Vr={spring:{name:"Spring",doy:144,water:16,air:15},summer:{name:"Summer",doy:184,water:24,air:24},autumn:{name:"Autumn",doy:285,water:13,air:11},openwinter:{name:"Winter without ice",doy:350,water:3,air:0},winter:{name:"Winter with ice",doy:24,water:2,air:-6,ice:.28,snow:.55}},Bs={cloud:.06,rain:0,snow:0,wind:.2,fog:0,storm:0},ps={sun:{name:"Sun",...Bs},partly:{name:"Sun and clouds",...Bs,cloud:.5,wind:.35},clouds:{name:"Clouds",...Bs,cloud:1,wind:.3},rain:{name:"Rain",...Bs,cloud:1,rain:.6,wind:.42},storm:{name:"Thunderstorm",...Bs,cloud:1,rain:1,wind:.95,storm:1,warm:!0},wind:{name:"Wind",...Bs,cloud:.3,wind:1},fog:{name:"Fog",...Bs,cloud:.9,fog:1,wind:.04},snow:{name:"Snow",...Bs,cloud:1,snow:.8,wind:.3,cold:!0}},F_=new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric"});function Os(i=Date.now()){let e={};for(let{type:n,value:s}of F_.formatToParts(i))e[n]=+s;let t=Date.UTC(e.year,e.month-1,e.day,e.hour,e.minute,e.second);return{...e,h:e.hour+e.minute/60+e.second/3600,doy:Math.round((Date.UTC(e.year,e.month-1,e.day)-Date.UTC(e.year,0,1))/864e5)+1,offset:Math.round((t-i)/36e5*4)/4}}var Hf=(i,e,t)=>{let n=Date.UTC(i,0,e)+t*36e5+162e5;return n-4.5*36e5-Os(n).offset*36e5};function U_(i){let e=i/864e5-10957.5,t=23.439*Cn,n=(18.697374558+24.06570982441908*e)*15*Cn,s=(357.528+.9856003*e)*Cn,r=(280.46+.9856474*e)*Cn+(1.915*on(s)+.02*on(2*s))*Cn,o=(134.963+13.064993*e)*Cn,a=(93.272+13.22935*e)*Cn,h=(218.316+13.176396*e)*Cn+6.289*Cn*on(o),l=5.128*Cn*on(a),d=(u,m)=>{let c=Math.asin(on(m)*fn(t)+fn(m)*on(t)*on(u)),v=Math.atan2(on(u)*fn(t)-Math.tan(m)*on(t),fn(u)),p=n+Vf*Cn-v;return{alt:Math.asin(on(sl*Cn)*on(c)+fn(sl*Cn)*fn(c)*fn(p)),az:Math.atan2(on(p),fn(p)*on(sl*Cn)-Math.tan(c)*fn(sl*Cn))}};return{sun:d(r,0),moon:{...d(h,l),lit:(1-fn(h-r)*fn(l))/2},lst:n+Vf*Cn}}function Lh(i,e,t){let n=Jn(1,i.slice(0,7).reduce((h,l)=>h+l.t,0)/7+2),s=t||0,r=0,o=0,a=0;for(let{t:h,snowfall:l=0,rain:d=0,doy:u}of i){let m=fn((u-172)/365*2*$0),c=h+3+2*m;if(s>0){let v=l/100;o+=v*.1,r=o>0?Jn(r*.93+v,o/.45):0;let p=Rh(o,Jn(0,h)*.003+(h>1?d*3e-4:0));if(o>0&&(r*=1-p/o),o-=p,o<.001&&(o=r=0),h<-.5){let f=Jn(0,o-.083*s);if(f>0){let x=Rh(f,.03);s+=x,o-=x*.3,r=Jn(0,r-x)}s+=-(h+.5)*86400*2.2/(306e6*(s+.08+5*r))}let g=o<.004?1:.25;s-=Jn(0,h+2*(1+m)*g)*.005*g,n=1.5,s<=0&&(s=r=o=0,n=.8)}else n+=(c-n)/(n<4&&c<n?3.5:6),n<0&&(n=1,s=.012);e?.(a++,n,s,r)}return{water:n,ice:s,snow:r}}var Of=i=>({t:7.7+12.8*fn((i-206)/365*2*$0),doy:i,snowfall:0});async function z_(){let i=`https://api.open-meteo.com/v1/forecast?latitude=${sl}&longitude=${Vf}&current=temperature_2m,weather_code,cloud_cover,precipitation,snow_depth,wind_speed_10m,wind_direction_10m&daily=temperature_2m_mean,snowfall_sum,precipitation_sum${document.documentElement.dataset.idea==="days"?",temperature_2m_max,temperature_2m_min,weather_code,cloud_cover_mean,wind_speed_10m_max":""}&past_days=90&forecast_days=1&timezone=America%2FNew_York`,e=await fetch(i,{signal:AbortSignal.timeout(15e3),referrerPolicy:"no-referrer"});if(!e.ok)throw new Error("weather "+e.status);let{current:t,daily:n}=await e.json(),s=t.weather_code,r=n.time.map((c,v)=>({t:n.temperature_2m_mean[v],snowfall:n.snowfall_sum[v]||0,rain:n.precipitation_sum[v]||0,doy:Math.round((Date.parse(c)-Date.parse(c.slice(0,4)+"-01-01"))/864e5)+1})).filter(c=>Number.isFinite(c.t)),o=s>=71&&s<=77||s===85||s===86,a=s>=95,h=a||s>=51&&s<=67||s>=80&&s<=82,l=s===45||s===48,d=[65,67,82,97,99].includes(s)?1:[63,66,81,95,96].includes(s)?.65:s>=51&&s<=57?.2:.4,u={cloud:rl(t.cloud_cover/100,0,1),rain:h?d:0,snow:o?rl(.35+t.precipitation*.4,.35,1):0,wind:rl(t.wind_speed_10m/40,.04,1),kmh:t.wind_speed_10m,from:t.wind_direction_10m,fog:l?1:0,storm:a?1:0},m=a?"thunderstorm":o?"snow":l?"fog":h?d<.3?"light rain":"rain":u.cloud>.85?"cloudy":u.cloud>.3?"sun and clouds":"clear";return{wx:u,name:m,air:t.temperature_2m,...Lh(r.slice(0,-1)),snowOnIce:t.snow_depth||0,daily:n}}var Br=new W,Or=58*Cn,Ch=(i,e)=>{let t=Jn(i,.05),n=e-Or;Br.set(on(n)*fn(t),on(t),-fn(n)*fn(t)),xe.uSunAir.value.copy(Br),xe.uSun.value.set(Br.x/1.333,Math.sqrt(1-(1-Br.y**2)/1.777),Br.z/1.333).normalize()},Y0=i=>i.x*.3+i.y*.6+i.z*.1,Ph=class{constructor(e,t){let n=(r,o)=>e.has(r)?o?o[e.get(r)]?e.get(r):"now":+e.get(r):"now",s=e.has("manual");this.season=n("season",Vr),this.weather=n("weather",ps),this.hour=n("hour"),s&&!e.has("real")&&(this.season==="now"&&(this.season="summer"),this.weather==="now"&&(this.weather="sun"),this.hour==="now"&&(this.hour=18.4)),this.onSeason=t,this.live=null,this.failed=!1,this.w={...Bs},this.t=0,this.flash=0,this.nextFlash=6,this.quiet=matchMedia("(prefers-reduced-motion: reduce)").matches,this.base={kd:xe.uKd.value.clone(),c:xe.uC.value.clone()},this.year(),Object.assign(this.w,this.sky()),(!s||e.has("real"))&&(this.loaded=this.load(),setInterval(()=>this.load(),I_))}async load(){try{this.live=await z_(),this.failed=!1}catch{this.failed=!this.live}this.season==="now"&&this.year(),this.onChange?.()}year(){let e=Vr[this.season],t=this.past||Os(),n=e?e.doy:t.doy,s=n+(this.past?.frac||0),r=e?{water:e.water,ice:e.ice||0,snow:e.snow||0,air:e.air}:this.past?.env||null;if(!r){let h=this.live||{...Lh(Array.from({length:120},(l,d)=>Of(n-119+d))),air:Of(n).t,snowOnIce:.1};r={water:h.water,ice:h.ice,air:h.air,snow:h.ice>0?rl(Jn(h.snow,h.snowOnIce)/.12,0,.9):0}}let o=Object.fromEntries(Object.entries(N_).map(([h,l])=>[h,D_(l,s)])),a=this.env;this.env={...r,...o,doy:n,iced:r.ice>.01},xe.uIce.value=this.env.iced?1:0,xe.uSnow.value=r.snow,xe.uPads.value=o.pads,xe.uPadAge.value=o.padAge,xe.uWeed.value=o.weed,xe.uWeedAge.value=o.weedAge,xe.uFloat.value=o.floating*(this.env.iced?0:1),xe.uLitter.value=o.litter,xe.uTree.value.set(...o.tree),xe.uLeaves.value=o.leaves,(!a||a.doy!==n||a.iced!==this.env.iced)&&this.onSeason?.(this.env,!!a&&this.season==="now"&&this.was==="now"),this.was=this.season}given(){return this.weather==="now"?this.past?.wx||this.live?.wx||ps.partly:ps[this.weather]}sky(){let e=this.given(),t=this.env.air<2.5,n={cloud:e.cloud,rain:e.rain,snow:e.snow,wind:e.wind,fog:e.fog,storm:e.storm};return n.snow&&!t&&this.season!=="now"&&(n.rain=Jn(n.rain,n.snow*.6),n.snow=0),n}set(e,t){this[e]=t,e==="season"&&(this.year(),ps[this.weather]&&!this.allowed(this.weather)&&(this.weather="clouds")),this.onChange?.()}allowed(e){let t=ps[e],n=Of(this.env.doy).t;return!(t.cold&&Rh(this.env.air,n)>4)&&!(t.warm&&Jn(this.env.air,n)<5)}get h(){return this.hour==="now"?Os().h:this.hour}step(e){let t=this.given();this.level=W0(e,this.env.iced?0:t.kmh??t.wind*40,t.from??225,e>.4),xe.uDrift.value.addScaledVector(xe.uDir.value,e*(.08+this.w.wind)),this.t+=e;let n=this.sky(),s=1-X0(-e/1.1);for(let r in n)this.w[r]+=(n[r]-this.w[r])*s;return this.nextFlash-=e,this.nextFlash<0&&(this.nextFlash=9+18*Math.random(),this.w.storm>.6&&!this.quiet&&(this.flash=1)),this.flash*=X0(-e/.22),this.light()}light(){let{w:e,env:t,t:n}=this,s=this.past||Os(),r=!this.past&&this.season==="now"&&this.hour==="now",o=r?Date.now():Hf(s.year,t.doy,this.h),a=U_(o),{alt:h,az:l}=a.sun;this.alt=h,this.moon=a.moon,this.lst=a.lst,(this.sunDir??(this.sunDir=new W)).set(on(l-Or)*fn(h),on(h),-fn(l-Or)*fn(h));let d=gi(h,-.035,.42),u=gi(h,-.17,.2),m=1-gi(h,.02,.5),c=.5+.3*on(n*.071)+.17*on(n*.163+2)+.08*on(n*.39+1),v=rl(Jn(gi(e.cloud-c,-.1,.14),gi(e.cloud,.82,1)),0,1),p=Jn(v,e.fog),g=1-.975*p,f=(1-.26*e.rain)*(1-.28*e.storm)*(1-.22*e.snow);Ch(h,l),xe.uSunCol.value.set(3.1,2.95-1.15*m,2.6-1.9*m).multiplyScalar(d*g);let x=xe.uSkyCol.value.set(.72+.1*m,.88-.08*m,1.02-.1*m).multiplyScalar(u*(.35+.65*d));Br.set(.95,.96,.95).multiplyScalar(u*(.3+.75*d)),x.lerp(Br,.9*p).multiplyScalar(f);let _=a.moon,y=this.season!=="now",A=y?.95:_.lit,S=y?1:gi(_.alt,-.04,.35),R=gi(1-u,.5,1)*S*A**1.4;u<.5&&(y?this.low?Ch(...this.low):Ch(.95,Or+.55):Ch(_.alt,_.az),xe.uSunCol.value.set(.125,.135,.145).multiplyScalar(R*g));let b=(1-u)*(.03+S*A**1.4*.04*(1-.35*e.cloud));x.x+=b*.82,x.y+=b,x.z+=b*1.2,x.addScalar(this.flash*.55*(1-.5*gi(u,0,1)));let M=t.iced?Gf(.62,.1,gi(t.snow,0,.95)):1;xe.uPass.value=M,x.multiplyScalar(M),xe.uCloud.value=Jn(e.cloud*.55,p),xe.uRain.value=t.iced?0:e.rain,xe.uSnowfall.value=t.iced?0:e.snow,xe.uWind.value=t.iced?0:e.wind,xe.uWave.value=t.iced?0:(.3+2*e.wind**1.25)*(this.level??1);let w=t.murk*(1+.16*e.rain*e.rain);xe.uKd.value.copy(this.base.kd).multiplyScalar(w),xe.uC.value.copy(this.base.c).multiplyScalar(w),this.dim=xe.uNight.value=1-u;let C=Y0(xe.uSkyCol.value)*1.9+Y0(xe.uSunCol.value)*(t.iced?.55:1),P=gi(xe.uSun.value.z,-.25,.3)*d*g;return this.exposure=Rh(40,2.75*L_(4.6/Jn(C,.001),.55)*(1+1.5*this.dim)*(t.iced?1.25:1))*(1+.4*P)*(1+.15*this.flash),this.night=1-u,xe.uBloom.value=gi(this.h,6.5,9)*(1-gi(this.h,14.5,17))*(1-.8*gi(e.rain,.2,.8)),{...t,...e,day:u,s:d*g,dark:1-u*(.3+.7*d)*(1-.3*p)*(.45+.55*M)}}};function Z0(i,e){let t=new Qe,n=[],s=[],r=96,o=180,a=2*Math.PI/o;for(let l=0;l<=r;l++){let d=l?.16*300**((l-1)/(r-1)):0;for(let u=0;u<=o;u++)if(n.push(Math.sin(u*a)*d,0,-Math.cos(u*a)*d),l<r&&u<o){let m=l*(o+1)+u,c=m+o+1;s.push(m,c,m+1,m+1,c,c+1)}}t.setAttribute("position",new Fe(n,3)),t.setIndex(s);let h=new Ue(t,new Kt({uniforms:{...xe,tMir:{value:i},uMirM:{value:e}},side:Pt,vertexShader:bt+Ei+"uniform float uGlass;varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;if(uIce<.5)vW.y+=wave(vW.xz).x*smoothstep(26.,6.,length(vW.xz));if(-(viewMatrix*vec4(vW,1.)).z<uGlass)vW.y=3.;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fragmentShader:bt+Ei+Eh+`
      varying vec3 vW;uniform sampler2D tMir;uniform mat4 uMirM;uniform vec4 uRip[8];
      vec3 sky(vec3 d){
        float e=d.y;
        vec3 c=mix(vec3(1.12,1.12,1.05),vec3(.34,.60,1.),smoothstep(.0,.9,e))*uSkyCol*1.55;
        float mu=max(dot(d,uSunAir),0.);
        c+=uSunCol*(.35*pow(mu,10.)+1.1*pow(mu,90.)+26.*smoothstep(.9994,.9999,mu));
        float cl=texture2D(tNoise,d.xz/(d.y+.25)*.11-uDrift*.0018).r;
        c=mix(c,uSkyCol*2.7+uSunCol*.25,smoothstep(.5,.72,cl)*min(1.,uCloud*2.2+.15)*.6*smoothstep(.1,.4,e));
        c=mix(c,uSkyCol*mix(1.5,.95,uRain)*(.62+.75*cl),smoothstep(.5,1.,uCloud));c*=mix(1.,.20,uNight);
        // Shoreline trees: pine and maple against the sky.
        float a=atan(d.x,d.z);
        float t=.10+.10*texture2D(tNoise,vec2(a*.35,.2)).g+.05*texture2D(tNoise,vec2(a*1.7,.6)).r,sf=.005+.03*smoothstep(.30,.0,e),in1=smoothstep(-sf,sf,t-e);
        float kind=smoothstep(.40,.60,texture2D(tNoise,vec2(a*.9,.83)).b),hue=texture2D(tNoise,vec2(a*2.7,.37)).a;
        for(int i=0;i<3;i++){float w=.050+.021*float(i),x=a/w+float(i)*3.7,id=floor(x),h=hash(vec2(id,float(i)+3.)),q=abs(fract(x)-.5+.3*(hash(vec2(id,7.))-.5))*w;
          // A pine is a cone with layers of branches. Broad trees have round crowns.
          float top=.13+.17*h,lay=.72+.56*abs(fract(e*(34.+20.*h)+h)-.5),pine=top-q*(3.4+2.*h)/lay,crown=.10+.12*h+.055*sqrt(max(0.,1.-pow(q/(w*.62),2.)))+.03*(texture2D(tNoise,vec2(a*5.,.3+h)).g-.5);
          in1=max(in1,smoothstep(-sf,sf,(kind<.5?pine:crown)-e));}
        vec3 broad=uTree*mix(vec3(.75,1.25,.8),vec3(1.25,.8,.9),hue);
        vec3 leaf=mix(vec3(.022,.045,.020),broad,kind)*(uSunCol*.5+uSkyCol)*(.6+.9*texture2D(tNoise,vec2(a*3.,e*4.)).b);
        leaf=mix(leaf,c,kind*(1.-uLeaves)*.7*smoothstep(.02,.12,e)); // bare branches let the sky through
        return mix(c,leaf,in1);
      }
      // Rings from raindrops. Each cell holds one drop at a time.
      vec2 rain(vec2 q,float t){
        vec2 s=vec2(0.);
        for(int i=0;i<4;i++){
          float f=float(i),cs=.15+.05*f;vec2 g=q/cs+f*7.3,id=floor(g);float h=hash(id+f*31.),tt=t*(1.05+.3*h)+h*9.,n=floor(tt),a=fract(tt);
          float on=step(hash(id*1.7+n*3.1+f),.12+uRain*.85);
          vec2 c=vec2(hash(id+n*1.3+f),hash(id+n*2.7+f+5.))*.5+.25,o=(fract(g)-c)*cs;float r=length(o),R=a*cs*.55;
          float b=exp(-pow((r-R)/(.007+.010*a),2.));s+=o/max(r,1e-3)*b*sin((r-R)*300.)*on*(1.-a)*smoothstep(.5,.36,max(abs(fract(g.x)-.5),abs(fract(g.y)-.5)));
          s+=o/max(r,1e-3)*on*smoothstep(.10,.0,a)*exp(-r*r/3e-5)*1.6;
        }
        return s;
      }
      // Distance to the nearest edge between cells: long cracks in the ice.
      float crack(vec2 q){
        vec2 n=floor(q),f=fract(q),mr=vec2(0.),mg=vec2(0.);float m=8.;
        for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=vec2(float(i),float(j)),o=vec2(hash(n+g),hash(n+g+17.))*.8+.1,r=g+o-f;float d=dot(r,r);if(d<m){m=d;mr=r;mg=g;}}
        m=8.;for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){vec2 g=mg+vec2(float(i),float(j)),o=vec2(hash(n+g),hash(n+g+17.))*.8+.1,r=g+o-f;if(dot(mr-r,mr-r)>1e-4)m=min(m,dot(.5*(mr+r),normalize(r-mr)));}
        return m;
      }
      // Gas bubbles from the mud, frozen in flat white discs.
      float discs(vec2 q,float cs,float lim){
        vec2 g=q/cs,id=floor(g);float h=hash(id),z=0.;if(h>lim)return 0.;
        vec2 c=vec2(hash(id+3.),hash(id+9.))*.5+.25;float r=length((fract(g)-c)*cs),R=cs*(.05+.17*hash(id+21.));
        return smoothstep(R,R*.86,r)*(.55+.45*smoothstep(R*.2,R,r));
      }
      void main(){
        vec3 ray=vW-cameraPosition;float d=length(ray);ray/=d;
        vec3 w=wave(vW.xz);
        vec2 sl=w.yz;
        // Capillary detail fades with distance so that it does not shimmer.
        float fine=exp(-d*.45);
        vec2 q=vW.xz*2.3;
        sl+=fine*.05*(texture2D(tNoise,q+vec2(uTime*.05,uTime*.031)).rg-.5+texture2D(tNoise,q*1.9-vec2(uTime*.06,-uTime*.043)).ba-.5);
        if(uSea.y>.002&&d<9.){vec2 b=along(vW.xz);sl+=back(ripple(b))*uSea.y*gust(b)*uSea.w*.6*exp(-d*.30);}
        if(uRain>.01&&d<6.)sl+=rain(vW.xz,uTime)*.42*exp(-d*.30);
        if(uIce>.5)sl=.020*(texture2D(tNoise,vW.xz*.55).rg-.5)+.012*fine*(texture2D(tNoise,q).ba-.5);
        else for(int i=0;i<8;i++){
          float age=uTime-uRip[i].z;if(age<0.||age>7.)continue;
          vec2 o=vW.xz-uRip[i].xy;float r=length(o);
          float front=age*.34,b=exp(-pow((r-front)/(.05+.05*age),2.));
          sl+=o/max(r,.01)*b*sin((r-front)*52.)*uRip[i].w*.24*exp(-age*.6)/(1.+r*1.5);
        }
        sl*=mix(1.,.55,smoothstep(3.,12.,d));
        vec3 N=normalize(vec3(sl.x,-1.,sl.y)); // points down, to the eye
        float ci=max(dot(-ray,N),.001);
        float s2=1.777*(1.-ci*ci);
        vec3 R=reflect(ray,N);R.y=-abs(R.y);
        float F=1.;vec3 T=vec3(0.);
        if(s2<1.){
          float ct=sqrt(1.-s2);
          float a=(1.333*ci-ct)/(1.333*ci+ct),b=(1.333*ct-ci)/(1.333*ct+ci);F=.5*(a*a+b*b);
          T=sky(normalize(refract(ray,N,1.333)));
        }
        vec4 pr=uMirM*vec4(vW.x+sl.x*.9,0.,vW.z+sl.y*.9,1.);
        vec2 mu=pr.xy/pr.w*.5+.5;
        vec3 back=far(vec3(vW.x,0.,vW.z),R);
        // Small waves draw a reflection out, more so the farther away it is.
        float sm=.0010+.0050*smoothstep(1.,6.,d);vec4 mt=vec4(0.);for(int i=-2;i<=2;i++)mt+=texture2D(tMir,clamp(mu+vec2(.4*(mod(float(i)+2.,2.)-.5),float(i))*sm*(1.-uIce*.7),.002,.998))*.2;
        vec3 refl=mt.rgb+back*(1.-mt.a);
        vec3 c=mix(T,refl,F);
        // Pollen and small bubbles held on the film.
        float sp=smoothstep(.76,.86,texture2D(tNoise,vW.xz*7.3+uTime*.002).a)*smoothstep(.56,.8,texture2D(tNoise,vW.xz*.6).r)*fine;
        c=mix(c,uSkyCol*.36,sp*.13*(1.-uIce));
        if(uSnowfall>.01&&d<4.){vec2 g=vW.xz/.045,id=floor(g);float h=hash(id),tt=uTime*.55+h*7.,n=floor(tt);vec2 o=fract(g)-vec2(hash(id+n),hash(id+n+4.))*.6-.2;c+=uSkyCol*.9*smoothstep(.10,.03,length(o))*step(hash(id+n*1.9),uSnowfall*.30)*(1.-fract(tt));}
        if(uIce>.5){
          vec2 i=vW.xz;float sn=snowAt(i),warp=texture2D(tNoise,i*.4).r-.5,milk=texture2D(tNoise,i*.9).g;
          vec3 light=(uSkyCol/max(uPass,.05)*1.15+uSunCol*.62*uSun.y)*iceLight(i);
          light*=mix(1.,.60,uNight);vec3 glow=light*vec3(.86,.97,1.);
          float cr=crack(i*.62+warp*.25),c2=crack(i*1.7+warp*.5+9.);
          float line=smoothstep(.012,.0,cr)+.45*smoothstep(.014,.0,c2)*step(.52,texture2D(tNoise,i*.21).b)+.35*smoothstep(.16,.0,cr)*smoothstep(.35,.75,texture2D(tNoise,i*vec2(4.,3.)).a);
          float bub=max(max(discs(i,.21,.34),discs(i+3.7,.10,.30)),discs(i+1.3,.045,.38))*smoothstep(.44,.60,texture2D(tNoise,i*.35+.6).a);
          float m=clamp(.20+.34*milk+.55*sn,0.,1.);
          c=mix(c,glow*(.60+.35*milk),m);
          c=mix(c,glow*1.35+light*.12,clamp(line,0.,1.)*.62);
          c=mix(c,glow*1.45+.0,bub*.72);
        }
        gl_FragColor=vec4(fog(c,vec3(vW.x,min(vW.y,0.),vW.z)),1.);
      }`}));return h.frustumCulled=!1,h.renderOrder=-1,h}function J0(){let i=new Ue(new os(60,60,60),new Kt({uniforms:xe,side:cn,depthWrite:!1,vertexShader:"varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fragmentShader:bt+"varying vec3 vW;void main(){vec3 d=normalize(vW-cameraPosition);d.y=min(d.y,.55);gl_FragColor=vec4(far(cameraPosition,d),1.);}"}));return i.frustumCulled=!1,i.renderOrder=-10,i}var{exp:SS,floor:K0}=Math,Wf=(i,e,t)=>i+(e-i)*t,qf=Vn.smoothstep,k_=Nn(99),B_=Float32Array.from({length:4096},()=>k_()),Ci=(i,e)=>{let t=K0(i),n=K0(e),s=i-t,r=e-n;s=s*s*(3-2*s),r=r*r*(3-2*r);let o=(a,h)=>B_[((h&63)<<6)+(a&63)];return Wf(Wf(o(t,n),o(t+1,n),s),Wf(o(t,n+1),o(t+1,n+1),s),r)},rt=(i,e)=>{let t=qf(-e,2,9),n=Uf-.95*t+.16*qf(-i,1.2,4)+.1*qf(i,2.2,5);return n+=.2*(Ci(i*.55+9,e*.55)-.5)+.085*(Ci(i*1.9,e*1.9+5)-.5)+.02*(Ci(i*7,e*7)-.5),n},Xt={a:new W(.05,-2.02,-3.55),b:new W(3.35,.12,-2.15),r:.125},Gr=[[-2.15,-3.55,.52,.8],[-1.42,-3.95,.3,.7],[1.05,-1.92,.15,.62],[-.62,-4.9,.36,.6]];function Ze({v:i="",vd:e="",f:t="",fd:n="",post:s="",uniforms:r={},side:o=Pt,transparent:a=!1,a2c:h=!1,depthWrite:l=!0,solid:d=!1,bulk:u=!1,...m}){return new Kt({top:12,uniforms:{...xe,...r},side:o,transparent:a,alphaToCoverage:h,depthWrite:l,...m,vertexShader:bt+`
      varying vec3 vW,vN,vL;varying vec2 vUv;varying vec4 vX;
      ${e}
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
        {${i}}
        vW=P;vN=N;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
      }`,fragmentShader:bt+F0+`
      varying vec3 vW,vN,vL;varying vec2 vUv;varying vec4 vX;
      ${n}
      void main(){
        cut(vW);
        vec3 N=normalize(vN),V=normalize(cameraPosition-vW);
        ${d?"if(uMir>.5&&uMir<1.5&&dot(N,V)<0.)discard;":""} // no view into a floating body from above
        ${u?(u===2?"if(!gl_FrontFacing&&dot(N,V)<0.)N=-N;":"")+"N=normalize(N+V*max(0.,.04-dot(N,V)));":"if(dot(N,V)<0.)N=-N;"} // round bodies: no flip of the light at the edge; 2 = open at the ends
        vec3 alb=vec3(.2),tr=vec3(0.);float gl=.1,sil=0.,ao=1.,alpha=1.,cov=1.;
        ${t}
        if(uMir>3.5){if(alpha<.5||cov<.18||uMir>4.5&&vW.y<.0)discard;gl_FragColor=vec4(dry(vW,N,V,alb,gl,sil,tr,ao),1.);return;} // seen from the air, or its mirror image on the water
        vec3 c=lit(vW,N,V,alb,gl,sil,tr,ao);
        ${s}
        c=fog(c,vW);if(cov<1.)c=mix(far(cameraPosition,-V),c,max(cov,0.)); // a thread thinner than a pixel lets the water behind it through
        gl_FragColor=vec4(c,alpha);
      }`})}var It=`
vec3 bump(vec3 N,vec3 P,float h,float k){
  vec3 dx=dFdx(P),dy=dFdy(P);float hx=dFdx(h),hy=dFdy(h);
  vec3 r1=cross(dy,N),r2=cross(N,dx);float det=dot(dx,r1);
  vec3 g=sign(det)*(hx*r1+hy*r2);
  return normalize(abs(det)*N-k*g);
}`,vi=(i,e,t,n=[0,1])=>{let s=new fi(i,e,t.length),r=new $t;return t.forEach((o,a)=>{r.position.set(...o.p),r.rotation.set(...o.r||[0,0,0],"YXZ"),r.scale.set(...Array.isArray(o.s)?o.s:[o.s??1,o.s??1,o.s??1]),r.updateMatrix(),s.setMatrixAt(a,r.matrix)}),s.frustumCulled=!1,s.layers.disableAll(),n.forEach(o=>s.layers.enable(o)),s},Fn=(i,e,t,n)=>i.setAttribute(e,new Zn(new Float32Array(n),t)),wn=(i,...e)=>(i.traverse(t=>{t.layers.disableAll(),e.forEach(n=>t.layers.enable(n)),t.frustumCulled=!1}),i);function Kn(i){let e=new Qe,t=Object.keys(i[0].attributes),n=[],s=0;for(let r of t){let o=i[0].attributes[r].itemSize,a=new Float32Array(i.reduce((l,d)=>l+d.attributes[r].count*o,0)),h=0;for(let l of i)a.set(l.attributes[r].array,h),h+=l.attributes[r].array.length;e.setAttribute(r,new Bt(a,o))}for(let r of i){for(let o of r.index.array)n.push(o+s);s+=r.attributes.position.count}return e.setIndex(n),e}var{sin:jn,cos:Vs,PI:Hr,hypot:O_,max:ol,min:Dh,exp:Ho,sqrt:j0,abs:Xf}=Math,Gn=(i,e,t)=>i+(e-i)*t,V_=Vn.smoothstep,Mn=(...i)=>new W(...i),Yf=Mn(0,1,0);function Ih(i,e,t,n,{stiff:s=.5,torn:r=0,ph:o=0}={}){let a=new as(i,!1,"catmullrom",s),h=a.computeFrenetFrames(t),l=[],d=[],u=[],m=[],c=a.getLength(),v=Mn(),p=Mn(),g=Mn(),f=Mn(),x=[];for(let A=-2;A<=t+2;A++){let S=Dh(t,ol(0,A)),R=S/t,b=h.tangents[S];a.getPointAt(R,v),f.crossVectors(b,Xf(b.y)>.95?Mn(1,0,0):Yf).normalize(),g.crossVectors(f,b).normalize(),x.push(l.length/3);for(let M=0;M<=n;M++){let w=M/n*2*Hr,[C,P]=e(R,w),O=A<0?A===-2?.02:.72:A>t?A===t+2?.02:.72:1;p.copy(g).multiplyScalar(Vs(w)).addScaledVector(f,jn(w));let F=A<1?-1:A>t-1?1:0,V=F>0?r*C*(2.6*Ci(w*2.3+o,3.1+O*2)+(O<1?-1.1:0)):0;l.push(v.x+p.x*C*O+b.x*V,v.y+p.y*C*O+b.y*V,v.z+p.z*C*O+b.z*V),d.push(M/n,R*c),u.push(P,C)}if(x.length>1)for(let M=0;M<n;M++){let w=x.at(-2)+M,C=x.at(-1)+M;m.push(w,w+1,C,w+1,C+1,C)}}let _=new Qe;_.setAttribute("position",new Fe(l,3)),_.setAttribute("uv",new Fe(d,2)),_.setAttribute("ext",new Fe(u,2)),_.setIndex(m),_.computeVertexNormals();let y=_.attributes.normal;for(let A of x){let S=Mn().fromBufferAttribute(y,A).add(Mn().fromBufferAttribute(y,A+n)).normalize();y.setXYZ(A,S.x,S.y,S.z),y.setXYZ(A+n,S.x,S.y,S.z)}return _}function Q0(i){let e=new lt,{a:t,b:n}=Xt,s=n.clone().sub(t).normalize(),r=s.clone().cross(Yf).normalize(),o=r.clone().cross(s).normalize(),a=(F=1)=>(i()-.5)*2*F,h=F=>{let V=t.clone().lerp(n,F);return V.y+=.1*jn(F*Hr)-.02+.018*jn(F*11),V.z+=.06*jn(F*5)+.015*jn(F*13+1),V},l=[.16,.33,.485,.625,.755,.875],d=[],u=[];l.forEach((F,V)=>{let B=4+V%2,X=i()*6.28;for(let k=0;k<B;k++){let re=F+a(.012),J=X+k/B*2*Hr+a(.3),$=o.clone().multiplyScalar(Vs(J)).addScaledVector(r,jn(J)),ne=$.clone().addScaledVector(s,.28+a(.12)).normalize(),ae=h(re),L=$.y<-.25,he=ae.z+ne.z>-2,G=i()<.42&&!L?Gn(.42,.95,i())*Gn(1.1,.75,re):Gn(.05,.24,i()**1.6);he&&(G=Dh(G,ol(.08,(-2.05-ae.z)/ol(.05,ne.z))));let K=Gn(.013,.027,i())*Gn(1.15,.8,re)*(G>.4?1.1:1);d.push([re,J,K]),u.push([ae.addScaledVector($,Xt.r*Gn(1,.6,re)*.55),ne,G,K])}});let m=(F,V)=>{let B=Vs(V),X=jn(V),k=Ci(B*1.6+5,X*1.6+F*5)-.5,re=Xf(Ci(B*4.2+X*3.1+9,F*3.2+X*2.3)-.5)*2,J=V_(Ci(B*1.5+21,X*1.5+F*9)+.12*(Ci(B*5,X*5+F*24)-.5),.54,.7),$=Xt.r*Gn(1.12,.7,Dh(1,F))*(1+.5*Ho(-F*24)+.15*k-.075*Ho(-((re/.3)**2))+.055*J),ne=0;for(let[ae,L,he]of d){let G=Xf(V-L)%(2*Hr);G=Dh(G,2*Hr-G);let K=O_((F-ae)*4.3,G*Xt.r)/(he*1.9);K<2.4&&($+=he*.55*Ho(-K*K),ne=ol(ne,Ho(-K*K)))}return[$,J-.55*Ho(-((re/.22)**2))+(ne>.4,0)]},c=Ih(Array.from({length:15},(F,V)=>h(V/14*1.12)),(F,V)=>m(F*1.12,V),300,88,{stiff:.5}),v=[],p=(F,V,B,X,k)=>{let re=k?4:6,J=[F.clone()],$=[],ne=V.clone(),ae=i()*40,L=B<.3||i()<(k?.3:.55),he=B<.3?.72:L?.42:.12,G=F.clone();for(let te=0;te<re;te++)ne.add(Mn(a(),a()+.1,a()).multiplyScalar(B<.3?.1:.24+.1*k)).normalize(),G=G.clone().addScaledVector(ne,B/re*(.75+.5*i())),J.push(G),$.push(ne.clone());let K=te=>X*Gn(1,he,te**.85)*(1+(k?.25:.7)*Ho(-te*B*34))*(1+.1*jn(te*B*60+ae));if(v.push(Ih(J,(te,ve)=>{let we=Ci(Vs(ve)*1.7+ae,jn(ve)*1.7+te*B*14)-.5;return[K(te)*(1+.3*we),we>.16?.5:-.2*(we<-.2)]},[30,14,8][k],[14,8,6][k],{stiff:.22,torn:L?1.3:0,ph:ae})),k<2&&B>.3){for(let te=1;te<re;te++)if(i()<(k?.5:.8)){let ve=Mn(a(),a(),a()).cross($[te]).normalize(),we=Gn(.6,1.05,i());p(J[te],$[te].clone().multiplyScalar(Vs(we)).addScaledVector(ve,jn(we)).normalize(),B*Gn(.22,.52,i())*(1.1-te/(re+2)),K(te/re)*Gn(.4,.62,i()),k+1)}}};for(let[F,V,B,X]of u)p(F,V,B,X,0);for(let F=0;F<34;F++){let V=-1.15-3.6*i(),B=a(.5)*(2.6-V),X=i()*6.28,k=Gn(.07,.34,i()**2),re=5,J=Gn(.0018,.0052,i())*(k>.2?1.25:1),$=i()*30,ne=[];for(let ae=0;ae<=re;ae++){let L=B+Vs(X)*k*ae/re+a(.008),he=V+jn(X)*k*ae/re+a(.008);ne.push(Mn(L,rt(L,he)+J*.7+.01*i(),he))}if(v.push(Ih(ne,ae=>[J*Gn(1.15,.5,ae),0],12,6,{stiff:.3,ph:$})),k>.16){let ae=ne[2],L=ae.x+Vs(X+.7)*k*.4,he=ae.z+jn(X+.7)*k*.4;v.push(Ih([ae,Mn((ae.x+L)/2,rt(L,he)+.012,(ae.z+he)/2+.006),Mn(L,rt(L,he)+.006,he)],G=>[J*Gn(.6,.22,G),0],8,5,{ph:$}))}}let g=F=>Ze({bulk:!0,vd:"attribute vec2 ext;",v:"vX=vec4(ext,0.,0.);",fd:It,f:`
    float R=vX.y,ar=vUv.x*6.2832*R,al=vUv.y,bark=smoothstep(.25,.75,vX.x),hole=smoothstep(-.15,-.85,vX.x);
    vec2 g=vec2(cos(vUv.x*6.2832),sin(vUv.x*6.2832))*R;
    float fw=max(length(fwidth(g)),1e-5),k1=1.-smoothstep(.15,.5,fw*${F?"420.":"190."}),k2=1.-smoothstep(.15,.5,fw*${F?"900.":"520."}),k3=1.-smoothstep(.10,.38,fw*${F?"160.":"62."}),k4=1.-smoothstep(.3,.8,length(fwidth(vW))*150.);
    float grain=mix(.5,vn(vec3(g*${F?"420.":"190."},al*7.)),k1),fine=mix(.5,vn(vec3(g*${F?"900.":"520."},al*21.)),k2),sw=max(.16,fw*${F?"160.":"62."}*1.9),split=k3*min(1.,.20/sw)*smoothstep(sw,.0,abs(vn(vec3(g*${F?"160.":"62."},al*3.1+7.))-.5)),big=fbm(vW*3.1),spot=fbm(vW*17.);
    vec3 wd=mix(vec3(.082,.062,.043),vec3(.165,.134,.098),grain*.6+fine*.4);wd=mix(wd,vec3(.074,.050,.031),smoothstep(.45,.7,big)*.6);wd*=1.-.72*split;
    float pl=fbm(vec3(g*70.,al*13.)),fv=max(.11,fw*48.*1.9),fis=min(1.,.14/fv)*smoothstep(fv,.0,abs(vn(vec3(g*48.,al*11.))-.5));vec3 bk=mix(vec3(.050,.034,.023),vec3(.115,.076,.050),pl)*(1.-.75*fis);
    alb=mix(wd,bk,bark*${F?".55":"1."})*(1.-.7*hole);
    float up=smoothstep(-.25,.85,N.y+.35*(spot-.5)),fuzz=mix(.5,vn(vW*150.)*.6+vn(vW*330.)*.4,k4),film=up*smoothstep(.30,.58,big*.45+spot*.55+.10);
    alb=mix(alb,mix(vec3(.044,.039,.020),vec3(.110,.092,.050),fuzz)*mix(.8,1.15,spot),film*.88);
    float hh=mix(.0022*grain+.0010*fine-.0050*split,.0060*pl-.0085*fis,bark)*${F?".35":"1."}+.0030*fuzz*film*k4;
    N=bump(N,vW,hh,1.);gl=.10*(1.-film);ao=mix(.42,1.,smoothstep(-.9,.35,N.y))*(1.-.55*hole)*mix(.6,1.,under(vW));`});e.add(new Ue(c,g(!1)),new Ue(Kn(v),g(!0)));let f=10,x=30,_=190,y=[],A=[],S=[],R=[],b=Mn(),M=Mn();for(let F=0;F<=_;F++)for(let V=0;V<=x;V++){let B=F/_*.985+.004,X=(V/x-.5)*3.5,k=.004,re=(ne,ae)=>{let L=h(ne),he=h(ne+.002).sub(h(ne-.002)).normalize(),G=Mn().crossVectors(he,Yf).normalize(),K=Mn().crossVectors(G,he),te=m(ne,(ae+2*Hr)%(2*Hr))[0];return L.addScaledVector(K,Vs(ae)*te).addScaledVector(G,jn(ae)*te)},J=re(B,X),$=Mn().crossVectors(b.copy(re(B,X+.05)).sub(J),M.copy(re(B+k,X)).sub(J)).normalize();if(y.push(...J),A.push(...$),S.push(X*Xt.r,B*4.2),F<_&&V<x){let ne=F*(x+1)+V,ae=ne+x+1;R.push(ne,ne+1,ae,ne+1,ae+1,ae)}}let w=new Qe;w.setAttribute("position",new Fe(y,3)),w.setAttribute("normal",new Fe(A,3)),w.setAttribute("uv",new Fe(S,2)),w.setIndex(R),Fn(w,"sh",1,Array.from({length:f},(F,V)=>(V+1)/f)),e.add(vi(w,Ze({a2c:!0,vd:"attribute float sh;",v:`
      float m=smoothstep(.40,.66,fbm(P*3.1)*.45+fbm(P*17.)*.55+.06),ln=mix(.004,.026,m*m)*smoothstep(-.35,.45,N.y);
      vec3 wv=vec3(sin(uTime*.7+P.x*5.+P.z*3.),0.,cos(uTime*.55+P.x*4.));P+=N*ln*sh+(wv*.35+vec3(0.,-.25,0.))*ln*sh*sh;vX=vec4(sh,m,ln,0.);`,f:`float s=vX.x,fw=length(fwidth(vUv))*1.;
      float a1=vn(vec3(vUv*210.,1.)),a2=vn(vec3(vUv*520.,4.)),far1=smoothstep(.002,.006,fw),d=mix(a1*.55+a2*.45,.5+.22*(vn(vec3(vUv*90.,2.))-.5),far1);
      float dens=mix(.20,.92,s)-.26*vX.y+.10;alpha=smoothstep(dens-.10,dens+.10,d)*smoothstep(.02,.35,vX.y)*mix(1.,.5,far1*s);if(alpha<.04)discard;
      alb=mix(vec3(.030,.027,.014),mix(vec3(.082,.075,.030),vec3(.118,.092,.050),fbm(vW*9.)),s)*mix(.75,1.2,d);tr=alb*.5;gl=0.;N=normalize(mix(N,vec3(0.,1.,0.),.35));ao=mix(.45,1.,s)*under(vW);`}),Array.from({length:f},()=>({p:[0,0,0]}))));let C=new Zt(1,1,1,3);C.translate(0,.5,0);let P=[],O=[];for(let[F,V,B]of Gr)for(let X=0;X<620*B/.4;X++){let k=i()*6.28,re=j0(i())*.84,J=j0(ol(0,1-re*re));P.push({p:[F+Vs(k)*re*B,rt(F,V)-.06*B+J*B*.74,V+jn(k)*re*B],r:[a(.8),i()*6.28,a(.8)],s:[.0022,.008+.022*i()**2,1]}),O.push(i(),i())}return Fn(C,"sd",2,O),e.add(vi(C,Ze({vd:"attribute vec2 sd;",v:"float h=uv.y;P.x+=h*h*.010*sin(uTime*.8+sd.x*30.+P.x*3.);P.z+=h*h*.008*cos(uTime*.63+sd.y*30.);vX=vec4(sd,h,0.);",f:"alb=mix(vec3(.036,.033,.015),vec3(.090,.076,.036),vX.x)*mix(.5,1.1,vX.z);tr=alb*.6;gl=.0;N=normalize(mix(N,vec3(0.,1.,0.),.6));"}),P)),wn(e,0,1)}var{sin:G_,cos:H_,max:W_}=Math,Un=(i,e,t)=>i+(e-i)*t,Ri=2.6,q_=[.05,.037,.023],X_=[.098,.075,.049],Y_=[.02,.014,.009];function em(i,e=2048){let t=Nn(77),n=[],s=(X,k,re)=>X.map((J,$)=>Un(J,k[$],re)),r=0,o=1,a=2,h=3,l=(X,k,re,J,$,ne,ae,L,he,G=0)=>{let K=W_(re,J)*1.1,te=t();for(let ve of[-Ri,0,Ri])for(let we of[-Ri,0,Ri]){let ze=X+ve,Ce=k+we;ze>-K&&Ce>-K&&ze<Ri+K&&Ce<Ri+K&&n.push(ze,Ce,re,J,$,ne+G*.1,ae,L,...he,te)}},d=()=>t()*Ri,u=()=>t()*6.2832,m=(X,k,re,J)=>{for(let $=0;$<X;$++){let ne=Un(k,re,t()),ae=t()<.5;l(d(),d(),ne,ne*Un(.5,1,t()),u(),r,J*Un(.4,1,t()),ae?.55:.28,ae?X_:Y_)}},c=()=>s(s([.018,.012,.008],[.15,.088,.042],t()**1.7),[.19,.152,.1],t()<.14?t():0),v=(X,k,re,J,$)=>{for(let ne=0;ne<X;ne++){let ae=Un(k,re,t()**2.2);l(d(),d(),ae,ae*Un(.45,.95,t()),u(),o,Un(J,$,t()),Un(.42,.64,t()),c())}},p=(X,k)=>{for(let re=0;re<X;re++){let J=Un(.024,.056,t()),$=J*Un(.7,1.05,t()),ne=d(),ae=d(),L=u(),he=[0,0,1,2,3][t()*5|0],G=Un(.45,1,t())*(1-.45*k),K=s(c(),t()<.4?[.03,.02,.013]:[.205,.122,.058],t()*.75);l(ne+.0022,ae+.0026,J,$,L,a,.55*G,.36,[.01,.007,.004],he),l(ne,ae,J,$,L,a,G,Un(.55,.75,t()),K,he)}};m(280,.06,.32,.5),v(9e3,.0014,.01,.3,.85),p(240,1),m(320,.03,.14,.55),v(4500,.0014,.008,.35,.9);for(let X=0;X<560;X++){let k=t()<.3?5:1,re=Un(.025,.052,t()),J=d(),$=d(),ne=u(),ae=s([.05,.027,.014],[.215,.12,.05],t()),L=Un(.4,1,t());for(let he=0;he<k;he++){let G=ne+(he?(t()-.5)*.5:0);l(J+H_(G)*re,$+G_(G)*re,re,.0042,G,h,L,.7,ae)}}p(130,0),m(220,.012,.06,.45);for(let X=0;X<44;X++){let k=Un(.025,.11,t()**1.6),re=u(),J=d(),$=d(),ne=Un(.008,.021,t());l(J+.003,$+.0035,k,ne*1.3,re,h,.6,.3,[.009,.006,.004],1),l(J,$,k,ne,re,h,.95,.92,s([.024,.016,.01],[.105,.078,.05],t()),1)}v(4200,.001,.005,.35,.9);let g=new Ds,f=new Float32Array(n),x=f.length/12,_=new Ja(f,12);g.setAttribute("position",new Fe([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),g.setIndex([0,1,2,0,2,3]),g.instanceCount=x;for(let[X,k]of[["a",0],["b",4],["c",8]])g.setAttribute(X,new Na(_,4,k));let y="float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}",A=new Rt({uniforms:{rel:{value:0}},depthTest:!1,depthWrite:!1,side:Pt,transparent:!0,blending:hs,blendSrc:_o,blendDst:ss,vertexShader:`attribute vec4 a,b,c;varying vec2 p;varying vec4 B,C;varying vec2 S;void main(){p=position.xy;B=b;C=c;S=a.zw;vec2 q=p*a.zw,o=vec2(cos(b.x),sin(b.x));gl_Position=vec4((a.xy+vec2(q.x*o.x-q.y*o.y,q.x*o.y+q.y*o.x))/${Ri.toFixed(1)}*2.-1.,0.,1.);}`,fragmentShader:y+`varying vec2 p;varying vec4 B,C;varying vec2 S;uniform float rel;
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
        gl_FragColor=vec4(rel>.5?vec3(h):sqrt(col),al*B.z);}`}),S=new _n,R=new Ue(g,A),b=new bn(-1,1,1,-1,0,1);R.frustumCulled=!1,S.add(R);let M=()=>new Et(e,e,{depthBuffer:!1}),w=M(),C=M(),P=new ft,O=i.getClearAlpha();i.getClearColor(P),i.setClearColor(new ft(...q_.map(Math.sqrt)),1),i.setRenderTarget(w),i.clear(),i.render(S,b),A.uniforms.rel.value=1,i.setClearColor(new ft(.4,.4,.4),1),i.setRenderTarget(C),i.clear(),i.render(S,b);let F=new Et(e,e,{depthBuffer:!1,generateMipmaps:!0,minFilter:Ut,magFilter:At,wrapS:An,wrapT:An,anisotropy:12}),V=new Ue(new Zt(2,2),new Rt({uniforms:{A:{value:w.texture},B:{value:C.texture}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:y+"varying vec2 u;uniform sampler2D A,B;void main(){vec2 g=floor(gl_FragCoord.xy);float n=h2(g),k=h2(g+71.);gl_FragColor=vec4(texture2D(A,u).rgb*(.86+.28*n),texture2D(B,u).r+.05*(k-.5));}"})),B=new _n;return V.frustumCulled=!1,B.add(V),i.setRenderTarget(F),i.render(B,b),i.setRenderTarget(null),i.setClearColor(P,O),w.dispose(),C.dispose(),g.dispose(),A.dispose(),F.texture}var{sin:wt,cos:an,PI:Sn,hypot:ms,max:tm,min:$f,exp:Fh,atan2:Nh,sqrt:Zf,abs:$_,floor:BS}=Math,Qt=(i,e,t)=>i+(e-i)*t,Z_=Vn.smoothstep;function J_(i){let e=new Zt(20,15,260,220);e.rotateX(-Sn/2),e.translate(0,0,-5.4);let t=e.attributes.position,n=new Float32Array(t.count),s=new W,r=Xt.b.clone().sub(Xt.a),o=r.lengthSq();for(let h=0;h<t.count;h++){let l=t.getX(h),d=t.getZ(h),u=rt(l,d);t.setY(h,u),s.set(l,u,d).sub(Xt.a);let m=Vn.clamp(s.dot(r)/o,0,1),c=s.addScaledVector(r,-m).length(),v=1-.72*Fh(-(((c-.06)/.19)**2));for(let[p,g,f]of Gr)v*=1-.7*Fh(-((tm(0,ms(l-p,d-g)-f*.82)/(.3*f))**2));n[h]=v}e.setAttribute("ao",new Bt(n,1)),e.computeVertexNormals();let a=new Ue(e,Ze({uniforms:{tLit:{value:em(i)}},vd:"attribute float ao;",v:"vX.x=ao;",fd:It+"uniform sampler2D tLit;",f:`
      vec2 q=vW.xz;float dist=length(cameraPosition-vW);
      float big=texture2D(tNoise,q*.21).r,mid=texture2D(tNoise,q*.83).g,small=texture2D(tNoise,q*3.1).b;
      // Two copies of the painted bottom, turned against each other, so that no pattern repeats.
      vec2 a=q/${Ri.toFixed(1)},b=vec2(q.x*.819-q.y*.574,q.x*.574+q.y*.819)/${Ri.toFixed(1)}*1.13+.37;
      float mx=smoothstep(.44,.56,big*.7+small*.3);vec4 la=texture2D(tLit,a),lb=texture2D(tLit,b),l=mix(la,lb,mx);
      float e=.0016+.0009*dist;vec2 A=vec2(e,0.)/${Ri.toFixed(1)},B=A.yx;
      float hx=mix(texture2D(tLit,a+A).a,texture2D(tLit,b+vec2(A.x*.819,A.x*.574)*1.13).a,mx),hz=mix(texture2D(tLit,a+B).a,texture2D(tLit,b+vec2(-A.x*.574,A.x*.819)*1.13).a,mx);
      vec3 mud=l.rgb*l.rgb*mix(.72,1.22,smoothstep(.32,.68,mid*.55+big*.45));
      mud=mix(mud,vec3(.040,.041,.017)*(.6+l.a),smoothstep(.54,.72,big*.6+small*.4)*.45); // thin green film
      float rough=.0042;
      if(uNest.z>.01){vec2 o=q-uNest.xy;float rr=length(o)+.035*(mid-.5)+.02*(small-.5),in1=smoothstep(.31,.24,rr)*uNest.z,rim=smoothstep(.06,.0,abs(rr-.33))*uNest.z;
        float peb=texture2D(tNoise,q*7.3).r,gr=fbm(vec3(q*58.,3.));vec3 sand=mix(vec3(.105,.082,.050),vec3(.215,.175,.112),smoothstep(.35,.65,peb*.5+gr*.5));sand=mix(sand,vec3(.055,.043,.028),smoothstep(.56,.68,gr)*.75);
        vec2 eg=q*230.;float egg=smoothstep(.36,.20,length(fract(eg)-.5))*step(hash(floor(eg)+2.),.62*smoothstep(.17,.04,rr));sand=mix(sand,vec3(.36,.28,.12),egg*.7);
        mud=mix(mud,sand,in1);mud*=1.-.25*rim;rough*=1.-.7*in1;N=bump(N,vW,.018*gr*in1,.5);}
      N=normalize(N+vec3(l.a-hx,0.,l.a-hz)*rough/e*exp(-dist*.10));
      alb=mud;gl=.02;ao=vX.x*under(vW)*mix(.62,1.08,smoothstep(.22,.62,l.a));`}));return wn(a,0,1)}function nm(i){let e=new or,t=[];if(i===0)for(let h=0;h<=28;h++){let l=h/28,d=(.17+.1*wt(l*Sn*9+1))*wt(Sn*l**.8)+.008;t.push([d,l-.5])}else if(i===2)for(let h=0;h<=20;h++){let l=h/20,d=.3*wt(Sn*l**.62)*(1-.25*l)+.012*(h%2);t.push([d,l*.9-.45])}if(i===1){let h=[[0,.55],[.1,.25],[.18,.28],[.17,.17],[.5,.28],[.38,.1],[.42,.02],[.22,-.06],[.36,-.24],[.12,-.22],[.02,-.26]];h.forEach(([l,d],u)=>u?e.lineTo(l,d):e.moveTo(l,d)),e.lineTo(.012,-.5),[...h].reverse().forEach(([l,d])=>e.lineTo(-l,d))}else e.moveTo(t[0][0],t[0][1]),t.forEach(([h,l])=>e.lineTo(h,l)),e.lineTo(.008,.64),[...t].reverse().forEach(([h,l])=>e.lineTo(-h,l));let n=new Er(e);n.rotateX(-Sn/2);let s=n.toNonIndexed(),r=[],o=s.attributes.position.array;for(let h=0;h<o.length;h+=9){let l=[0,3,6].map(u=>[o[h+u],0,o[h+u+2]]),d=[0,1,2].map(u=>l[u].map((m,c)=>(m+l[(u+1)%3][c])/2));for(let u of[[l[0],d[0],d[2]],[d[0],l[1],d[1]],[d[2],d[1],l[2]],[d[0],d[1],d[2]]])u.forEach(m=>r.push(...m))}for(let h=0;h<r.length;h+=3)r[h+1]=.5*r[h]**2+.22*r[h+2]**2+.03*wt(r[h+2]*14+i);let a=new Qe;return a.setAttribute("position",new Bt(new Float32Array(r),3)),a.setAttribute("uv",new Bt(new Float32Array(r.length/3*2),2)),a.computeVertexNormals(),a}function K_(i){let e=new lt,t=Ze({fd:It,vd:"attribute vec3 tint;attribute float ls;varying vec3 vT;",v:"vT=tint;if(ls>uLitter||uNest.z>.5&&distance(M[3].xz,uNest.xy)<.33)P=M[3].xyz;float fresh=smoothstep(.35,.9,uLitter)*step(.30,ls);vT=mix(vT,vT.x*mix(vec3(1.25,.50,.10),vec3(1.35,.95,.14),fract(ls*17.)),fresh*.75);",f:`
    float vein=smoothstep(.02,.0,abs(vL.x))+.55*smoothstep(.12,.0,abs(fract((abs(vL.x)*.8+vL.z)*8.)-.5)*.9);
    float rot=fbm(vec3(vL.xz*9.,vT.x*40.));
    alb=vT*mix(.55,1.2,rot);alb=mix(alb,vec3(.10,.075,.04),smoothstep(.45,.75,texture2D(tNoise,vW.xz*2.3).g)*.55);alb*=1.-.25*vein;
    tr=alb*.25;gl=.08;ao=under(vW)*mix(.55,1.,smoothstep(-.02,.07,vL.y));`});t.fragmentShader=t.fragmentShader.replace(It,"varying vec3 vT;"+It);for(let n=0;n<3;n++){let s=[],r=[],o=[];for(let h=0;h<230;h++){o.push(h<95?0:(h-95)/135*.78+.21);let l=-.9-5*i()**1.3,d=(i()-.5)*(3-l*1.6),u=rt(d,l),m=.075+.06*i(),c=.05,v=(rt(d+c,l)-rt(d-c,l))/(2*c),p=(rt(d,l+c)-rt(d,l-c))/(2*c),g=i()*6.28;s.push({p:[d,u+.003+.006*i(),l],s:m,r:[p*.8*an(g)+(i()-.5)*.5,g,(i()-.5)*.5]});let f=i(),x=.45+.6*i();r.push(Qt(.13,.21,f)*x,Qt(.075,.112,f)*x,Qt(.034,.042,f)*x)}let a=nm(n);Fn(a,"tint",3,r),Fn(a,"ls",1,o),e.add(vi(a,t,s))}return e}function j_(i){let e=Gr.map(([t,n,s,r],o)=>{let a=new Ya(1,22),h=a.attributes.position,l=new Map,d=[],u=[];for(let c=0;c<h.count;c++){let v=new W().fromBufferAttribute(h,c),p=v.toArray().map(g=>g.toFixed(4)).join();if(!l.has(p)){l.set(p,d.length/3);let g=(x,_)=>Ci(v.x*x+_+v.z*x*.7,v.y*x+_*1.7-v.z*x*.6)-.5,f=1+.42*g(1.3,o*7+3)+.16*g(3.1,o+11)+.05*g(8,5);d.push(t+v.x*f*s,rt(t,n)-.08*s+v.y*f*s*r,n+v.z*f*s*.9)}u.push(l.get(p))}let m=new Qe;return m.setAttribute("position",new Fe(d,3)),m.setAttribute("uv",new Fe(d.length/3*2,2)),m.setIndex(u),m.computeVertexNormals(),m});return wn(new Ue(Kn(e),Ze({bulk:!0,fd:It,f:`
    float g=fbm(vW*70.),b=fbm(vW*7.),s=fbm(vW*24.);
    alb=mix(vec3(.070,.064,.054),vec3(.165,.150,.128),smoothstep(.3,.7,g));
    float silt=smoothstep(-.05,.7,N.y+.35*(b-.5));
    alb=mix(alb,mix(vec3(.050,.042,.020),vec3(.108,.086,.048),s),silt*.92);
    N=bump(N,vW,.020*s+.006*g,.8);gl=.04;ao=mix(.38,1.,smoothstep(-.55,.45,N.y))*mix(.6,1.,s*1.4)*under(vW);`})),0,1)}function Q_(i){let n=[],s=[],r=[],o=i?.4:.1;for(let h=0;h<=9;h++)for(let l=0;l<=72;l++){let d=l/72,u=o+d*(2*Sn-2*o),m=h/9,c=m*(i?1+.13*an(u-Sn)+.1*Fh(-((((d<.5?d:1-d)-.06)/.07)**2)):1+.05*Fh(-(((d<.5?d:1-d)/.03)**2))),v=an(u)*c*(i?1.12:1),p=wt(u)*c*(i?.88:1);if(n.push(v,.012*m*m*wt(u*5+i)+.02*m**6,p),s.push(u,m),h<9&&l<72){let g=h*73+l,f=g+72+1;r.push(g,g+1,f,g+1,f+1,f)}}let a=new Qe;return a.setAttribute("position",new Fe(n,3)),a.setAttribute("uv",new Fe(s,2)),a.setIndex(r),a.computeVertexNormals(),a}function eb(){let i=[],e=[],t=[],n=[],s=(o,a,h,l,d)=>{let u=i.length/3,m=9;for(let c=0;c<=m;c++)for(let v of[-1,-.5,0,.5,1]){let p=c/m,g=h*wt(Sn*(.05+.95*p)**.72)**.8,f=.003+a*p;i.push(f*an(o)-v*g*wt(o),l+.0012*(1-v*v)*-1+.001*p,f*wt(o)+v*g*an(o)),e.push(v,p),t.push(d,o)}for(let c=0;c<m;c++)for(let v=0;v<4;v++){let p=u+c*5+v;n.push(p,p+1,p+5,p+1,p+6,p+5)}};for(let o=0;o<8;o++)s((o+.5)*Sn/4,.041,.0092,-.003,2);for(let o=0;o<8;o++)s(o*Sn/4+.1,.052,.01,-.0045,1);for(let o=0;o<4;o++)s(o*Sn/2+.45,.05,.012,-.0062,0);let r=new Qe;return r.setAttribute("position",new Fe(i,3)),r.setAttribute("uv",new Fe(e,2)),r.setAttribute("ext",new Fe(t,2)),r.setIndex(n),r.computeVertexNormals(),r}var Wo=[],Jf=[];function tb(i){let e=new lt,t=[[-2.15,-2.35,1.35,1.25,44],[-3.7,-4.6,1.6,1.6,24],[2.95,-3.9,1.3,1.3,26],[.3,.75,2.3,.85,26],[-.75,-5.9,1.3,.8,12],[1.55,-1.15,.5,.45,4],.../line|days/.test(document.documentElement.dataset.idea)||/idea=(line|days)/.test(location.search)?[[-.62,-1.12,.46,.26,6],[.62,-1.75,.42,.3,5]]:[]],n=[];for(let[d,u,m,c,v]of t){let p=Array.from({length:Math.ceil(v/6)},()=>{let g=i()*6.28,f=Zf(i())*.85;return[d+an(g)*f*m,u+wt(g)*f*c,.8+.4*i()]});n.push(...p);for(let g=0,f=0;g<v&&f<900;f++){let x=i()*6.28,_=Zf(i()),y=d+an(x)*_*m,A=u+wt(x)*_*c,S=.068+.068*i();if(Wo.some(b=>ms(b.x-y,b.z-A)<(b.R+S)*.82)||ms(y,A+2.5)<.75)continue;let R=p.reduce((b,M)=>ms(M[0]-y,M[1]-A)*M[2]<ms(b[0]-y,b[1]-A)*b[2]?M:b);Wo.push({x:y,z:A,R:S,yaw:i()*6.28,kind:i()<.3?1:0,s:i(),young:i()<.12,bx:R[0]+(i()-.5)*.12,bz:R[1]+(i()-.5)*.12}),g++}}let s=Ze({fd:"",vd:Ei+"attribute vec4 sd;",v:`
      vec2 c=M[3].xz;vec3 w=wave(c);
      c=vec2(.012*sin(uTime*.31+sd.x*40.),.012*cos(uTime*.27+sd.y*40.));P.xz+=c;
      vec3 wp=wave(P.xz);P.y+=mix(w.x,wp.x,.7)-.0015+(uMir>3.5?.0055+.009*uv.y*uv.y*uv.y*step(.62,sd.y)*sin(uv.x*3.+sd.x*20.):0.);N=normalize(N-vec3(wp.y,0.,wp.z)*.7);vX=sd;
      float gs=smoothstep(0.,.16,uPads*1.16-sd.x);vec3 o=vec3(M[3].x+c.x,P.y,M[3].z+c.y);P=o+(P-o)*gs*mix(1.,.72,clamp(-uPadAge,0.,1.))+vec3(0.,-.55*(1.-gs),0.);`,f:`
      if(uMir==2.){gl_FragColor=vec4(.94);return;}
      float a=vUv.x,q=vUv.y;
      float k=vX.z>.5?11.:15.;
      float sp=abs(fract(a/6.2832*k+.5)-.5)/k*6.28*q;            // main veins
      float fork=smoothstep(.34,.62,q);
      float a2=abs(fract(a/6.2832*k*2.+.5)-.5)/k*3.14*q;
      float vein=smoothstep(.030,.004,sp)*(1.-.5*q)+.6*fork*smoothstep(.018,.003,a2);
      float net=smoothstep(.40,.62,fbm(vec3(vL.xz*24.,vX.x*9.)));
      float aut=clamp(uPadAge,0.,1.)*smoothstep(0.,.35,uPadAge+.45-vX.y*.6),spr=clamp(-uPadAge,0.,1.)*smoothstep(.95,.35,vX.y);
      float old=smoothstep(.62-.24*aut,.78-.20*aut,fbm(vec3(vL.xz*4.,vX.x*50.)))*step(.45-.45*aut,vX.y);
      vec3 under1=mix(vec3(.135,.055,.040),vec3(.16,.13,.045),smoothstep(.2,.9,vX.y+.3*net));  // red-purple underside
      if(vX.z>.5)under1=vec3(.13,.15,.045);
      if(vX.w>.5)under1=vec3(.105,.036,.024);
      alb=mix(under1,under1*1.7,vein);
      alb=mix(alb,vec3(.16,.10,.04),old);
      tr=mix(vec3(.32,.46,.045),vec3(.48,.42,.05),vX.y*.6)*(1.-.62*vein)*mix(.72,1.05,net);
      if(vX.w>.5)tr=mix(vec3(.23,.085,.024),vec3(.26,.17,.030),vX.x)*(1.-.5*vein)*mix(.7,1.05,net);
      tr=mix(tr,vec3(.42,.15,.035)*(1.-.5*vein),spr*.85);under1=mix(under1,vec3(.22,.06,.04),spr);
      tr=mix(tr,mix(vec3(.62,.44,.035),vec3(.36,.17,.025),vX.y)*(1.-.45*vein),aut*.9);alb=mix(alb,vec3(.17,.11,.045),aut*.7);
      tr=mix(tr,vec3(.23,.11,.02),old);
      if(old>.5&&fbm(vec3(vL.xz*13.,vX.x*50.))>.63)discard;
      gl=.35;ao=.9;N=vec3(N.x,-abs(N.y),N.z);tr*=uPadLight;
      if(uMir>3.5){ // the green, waxy upper side
        N=vec3(N.x,abs(N.y),N.z);alb=mix(vec3(.052,.112,.022),vec3(.090,.150,.030),vX.y)*mix(.80,1.12,net);alb=mix(alb,alb*1.7,vein*.55);alb=mix(alb,vec3(.16,.055,.030),.7*smoothstep(.90,1.,q)*step(vX.z,.5));
        if(vX.w>.5)alb=vec3(.085,.038,.022);alb=mix(alb,vec3(.26,.17,.05),old);alb=mix(alb,mix(vec3(.21,.145,.030),vec3(.115,.055,.024),vX.y)*(.7+.6*net),aut*.88);alb=mix(alb,vec3(.18,.06,.03),spr*.8);tr=vec3(0.);gl=mix(.55,.16,max(aut,old));ao=1.;}`});for(let d of[0,1]){let u=Wo.filter(c=>c.kind===d),m=Q_(d);Fn(m,"sd",4,u.flatMap(c=>[c.s,c.s*7.13%1,d,c.young?1:0])),e.add(vi(m,s,u.map(c=>({p:[c.x,0,c.z],r:[0,c.yaw,0],s:c.R})),[0,2]))}let r=[[-.95,-2.05],[-2.25,-2.95],[2.35,-3.15],[-1.7,-1.8],[-3.2,-4.3],[-.5,-5.4],...t.length>6?[[-.4,-1],[.6,-1.7],[-1.35,-1.75]]:[]].map(([d,u],m)=>{for(let c=0;;c++){let v=d+an(c*2.4)*.011*c,p=u+wt(c*2.4)*.011*c;if(c>300||Wo.every(g=>ms(g.x-v,g.z-p)>g.R+.05)){let g=n.reduce((f,x)=>ms(x[0]-v,x[1]-p)<ms(f[0]-v,f[1]-p)?x:f);return{x:v,z:p,R:.85+.25*i(),yaw:i()*6.28,kind:0,s:.9+.02*m%.08,bx:g[0],bz:g[1]}}}});Jf.push(...r),e.add(vi(eb(),Ze({vd:Ei+"uniform float uBloom;attribute vec2 ext;",v:`
      float gs=smoothstep(0.,.16,uPads*1.16-.93),cl=mix(.26,1.,uBloom)*gs;vec2 c=M[3].xz;vec3 w=wave(c),o=vec3(M[3].x,w.x,M[3].z);c=vec2(.012*sin(uTime*.31+M[3].x*4.),.012*cos(uTime*.27+M[3].z*4.));o.xz+=c;
      P=o+(P-vec3(M[3].x,0.,M[3].z))*vec3(cl,1.,cl);if(gs<.01)P=vec3(0.,9.,0.);vX=vec4(ext,uBloom,0.);`,f:`if(uMir==2.){gl_FragColor=vec4(.8);return;}
      float line=abs(fract(vUv.x*4.+.5)-.5),vein=smoothstep(.16,.02,line)*.5,t=vUv.y;
      if(vX.x<.5){alb=mix(vec3(.052,.066,.022),vec3(.090,.045,.024),smoothstep(.55,1.,abs(vUv.x)));tr=mix(vec3(.090,.115,.022),vec3(.12,.060,.020),smoothstep(.5,1.,abs(vUv.x)))*(1.-.4*vein);}
      else{alb=vec3(.42,.42,.37)*(1.-.12*vein);tr=vec3(.56,.57,.47)*mix(.62,1.,t)*(1.-.18*vein)*mix(.8,1.,step(1.5,vX.x));}
      gl=.2;ao=.95;N=vec3(N.x,-abs(N.y),N.z);`}),r.map(d=>({p:[d.x,0,d.z],r:[0,d.yaw,0],s:d.R})),[0,2]));let o=new Tr(1,1,1,7,26,!0);o.translate(0,.5,0);let a=[],h=[],l=[];for(let d of[...Wo,...r])a.push(d.bx,rt(d.bx,d.bz)-.02,d.bz),h.push(d.x,-.004,d.z),l.push(d.s,.0021+.0013*d.s+d.kind*.0012,d.s*3.7%1,d.kind);return Fn(o,"sa",3,a),Fn(o,"sb",3,h),Fn(o,"sd",4,l),e.add(vi(o,Ze({vd:"attribute vec3 sa,sb;attribute vec4 sd;uniform float uPx;varying float vA;",fd:"varying float vA;",v:`
      float h=uv.y;vec3 a=sa,b=sb;
      float gs=smoothstep(0.,.16,uPads*1.16-sd.x);b.y-=.55*(1.-gs);
      vec3 side=vec3(sin(sd.x*40.),0.,cos(sd.z*40.))*(.20+.42*sd.z),flat1=vec3(b.x-a.x,0.,b.z-a.z);
      vec3 c1=a+vec3(0.,.34+.5*sd.z,0.)+side*.9+flat1*.65,c2=b+vec3(0.,-.36-.4*sd.x,0.)-side*.75-flat1*.25;
      float g=1.-h;
      vec3 q=g*g*g*a+3.*g*g*h*c1+3.*g*h*h*c2+h*h*h*b;
      vec3 dq=3.*(g*g*(c1-a)+2.*g*h*(c2-c1)+h*h*(b-c2));
      float w=h*g*4.;q.x+=w*.022*sin(uTime*.33+sd.x*20.);q.z+=w*.018*cos(uTime*.29+sd.z*20.);q+=push(q)*w;
      vec3 t=normalize(dq),u=normalize(cross(t,vec3(.31,.1,.95))),k=cross(u,t);
      vec3 n=u*normal.x+k*normal.z;float need=uPx*.70*distance(q,cameraPosition),R=sd.y*mix(.6,1.,gs);vA=clamp(R/need*1.2,.12,1.);P=gs>.002?q+n*max(R,need):a;N=n;vX=vec4(sd.x,h,sd.zw);`,f:`float gg=fbm(vec3(vX.x*90.,vX.y*60.,vUv.x*4.));alb=mix(vec3(.098,.060,.026),vec3(.105,.036,.024),step(.45,vX.z));alb=mix(alb,vec3(.072,.078,.028),vX.w*.8);
      alb=mix(alb,vec3(.070,.056,.032),smoothstep(.38,.66,gg)*smoothstep(1.,.15,vX.y));tr=alb*.35;gl=.22;cov=vA;`}),[...Wo,...r].map(()=>({p:[0,0,0]})))),e}function nb(i,e,t){let n=[],s=[],r=[],o=[],a=[],h=new W(0,1,0),l=(m=1)=>(i()-.5)*2*m,d=(m,c)=>{let{n:v,L:p,W:g,id:f}=c,x=m.clone(),_=n.length/3,y=c.across||[-1,0,1],A=i(),S=c.hd;for(let R=0;R<=v;R++){let b=R/v,M=c.el-c.arch*b**(c.pow||1.3),w=new W(an(S),0,wt(S)),C=w.clone().multiplyScalar(an(M)).addScaledVector(h,wt(M)),P=new W(-wt(S),0,an(S)),O=(c.twist||0)*b,F=C.clone().cross(P).negate();P.multiplyScalar(an(O)).addScaledVector(F,wt(O)),F.crossVectors(P,C);let V=g*c.shape(b);for(let B of y){let X=P.clone().multiplyScalar(B*V).addScaledVector(F,$_(B)*V*(c.fold||0)+(c.wavy||0)*g*B*B*wt(b*p*190+B*2+A*9));n.push(x.x+X.x,x.y+X.y,x.z+X.z),o.push(X.x,X.y,X.z,V),s.push(B,b),r.push(c.y,f,c.age,A)}if(x.addScaledVector(C,p/v),S+=(c.curl||0)/v,R<v)for(let B=0;B<y.length-1;B++){let X=_+R*y.length+B,k=X+y.length;a.push(X,k,X+1,X+1,k,k+1)}}};if(t===0){let m=i()*9,c=p=>new W(.05*e*wt(p/e*3+m)-.05*e*wt(m),p,.05*e*an(p/e*2.6+m)-.05*e*an(m)),v=i()*6.28;for(let p=.09*e+.03;p<e;p+=Qt(.05,.026,p/e)*Qt(.8,1.25,i())){v+=Sn+l(.75);let g=p/e,f=Z_(g,.86,1),x=(.055+.08*wt(Sn*$f(1,.12+.86*g))**.8)*Qt(.8,1.15,i())*(1-.35*f);d(c(p),{hd:v,el:Qt(.55,1.25,f)+l(.25),arch:Qt(1.7,.8,f)*Qt(.7,1.25,i()),pow:1.2,L:x,W:x*Qt(.135,.19,i()),n:11,id:0,y:g,age:Vn.clamp(1-g*1.25+l(.3),0,1),across:[-1,-.55,0,.55,1],fold:Qt(.25,.8,i()),wavy:.13,curl:l(.5),twist:l(.5),shape:_=>_<.07?.1:wt(Sn*((_-.07)/.93)**.82)**.78+.02})}for(let p=0;p<20;p++)for(let g of[0,Sn/2]){let f=c(e*p/20),x=c(e*(p+1)/20).sub(f);if(d(f,{hd:Nh(x.z,x.x),el:Nh(x.y,ms(x.x,x.z)),arch:0,twist:0,L:x.length(),W:Qt(.0021,.0012,p/20),n:1,id:2,y:p/20,age:.5,shape:()=>1}),g)break}}else if(t===1)for(let m=0;m<11;m++){let c=i()*6.28,v=e*Qt(.38,1.05,i());d(new W(.014*an(c),0,.014*wt(c)),{hd:c+l(.5),el:1.5-.35*i(),arch:Qt(.15,2,i()**1.6),pow:1.9,L:v,W:Qt(.0021,.0036,i()),n:18,id:1,y:.5,age:i()**2,fold:.12,twist:l(1.6),curl:l(1.1),shape:p=>(1-p**6*.9)*(.75+.25*$f(1,p*8))})}else if(t===3)for(let m=0;m<15;m++){let c=m/15*6.28+l(.2),v=e*Qt(.6,1.1,i());d(new W(.004*an(c),0,.004*wt(c)),{hd:c,el:Qt(.5,1.25,i()),arch:Qt(.5,1.3,i()),L:v,W:.0026,n:7,id:1,y:.5,age:.25+.6*i(),fold:.3,shape:p=>1-p**1.6*.95})}else{let m=c=>new W(e*(c-.5),.05*wt(c*5),.07*wt(c*6.5));for(let c=0;c<84;c++){let v=c/84,p=m(v),g=(.02*wt(Sn*$f(1,.1+v*.9))**.5+.004)*Qt(.8,1.2,i());for(let f=0;f<4;f++){let x=Sn/2*(f%2?1:-1)+l(.9),_=l(1.4),y={across:[-1,1],hd:x,el:_,arch:.5*i(),L:g,W:32e-5,n:2,id:3,y:v,age:i(),curl:l(.8),shape:S=>1-.6*S};d(p,y);let A=p.clone().add(new W(an(x)*an(_),wt(_),wt(x)*an(_)).multiplyScalar(g*.45));d(A,{...y,hd:x+.7,L:g*.6,n:1}),d(A,{...y,el:_+.7,L:g*.55,n:1}),i()<.3&&d(A,{hd:i()*6.28,el:-1.2,arch:0,L:.0026,W:.001,n:3,id:4,y:v,age:i(),shape:S=>wt(Sn*(.1+.85*S))})}}for(let c=0;c<28;c++){let v=m(c/28),p=m((c+1)/28).sub(v);d(v,{hd:Nh(p.z,p.x),el:Nh(p.y,ms(p.x,p.z)),arch:0,L:p.length(),W:.001,n:1,id:2,y:c/28,age:.3,shape:()=>1})}}let u=new Qe;return u.setAttribute("position",new Fe(n,3)),u.setAttribute("uv",new Fe(s,2)),u.setAttribute("ext",new Fe(r,4)),u.setAttribute("off",new Fe(o,4)),u.setIndex(a),u.computeVertexNormals(),u}function ib(i){let e=new lt,[t,n]=[!1,!0].map(o=>Ze({transparent:o,depthWrite:!o,vd:"attribute vec4 ext,sd;attribute vec4 off;uniform float uPx;varying vec2 vA;",v:`
      // Threads thinner than a pixel are drawn one pixel wide and fainter, so that they do not break up into dots.
      vec3 O=mat3(M)*off.xyz;float wd=max(1e-6,off.w*length(M[0].xyz)),need=uPx*.70*distance(P,cameraPosition),k=ext.y<.5?1.:max(1.,need/wd);P+=O*(k-1.);vA=vec2(ext.y<.5?1.:clamp(wd/need*1.7,${o?".04":".16"},1.),ext.z);
      float h=max(0.,P.y-M[3].y),b=sd.w;
      vec2 sw=vec2(sin(uTime*.42+sd.x*30.+h*1.6),cos(uTime*.35+sd.y*30.+h*1.4));
      P.xz+=(sw*.045+vec2(.05*sin(uTime*.09),.03))*h*h*(1.-b)+sw*.02*b;
      P.y+=b*.02*sin(uTime*.2+sd.x*9.);
      P.xz+=(ext.y<.5?.006:ext.y<1.5?.010:0.)*uv.y*uv.y*vec2(sin(uTime*.9+ext.w*40.+uv.y*2.),cos(uTime*.75+ext.w*70.+uv.y*2.))*(1.-b);
      P+=push(P)*vec3(1.,.4,1.)*min(1.,h*2.+b);
      if(sd.z<1.5){float gw=clamp(uWeed*(1.25+.5*sd.x)-.32*sd.y,.0,1.);gw=b>.5?smoothstep(.25,.7,uWeed)*step(sd.x,uWeed*1.3):gw;P=M[3].xyz+(P-M[3].xyz)*(gw<.03?0.:gw);}
      if(uNest.z>.5&&b<.5&&distance(M[3].xz,uNest.xy)<.34)P=M[3].xyz;vX=vec4(ext.w,ext.x,ext.y,sd.x);`,fd:"varying vec2 vA;",f:`
      float s=vUv.x,t=vUv.y,kd=vX.z,sd=vX.x,age=clamp(vA.y+uWeedAge*.8*smoothstep(-.1,.5,uWeedAge*1.2-vX.w*.7),0.,1.),up=N.y;
      float mott=fbm(vec3(s*2.2+sd*31.,t*7.,sd*17.)),dirt=fbm(vW*46.);
      if(kd<.5){
        float ed=abs(s)+.42*(vn(vec3(t*13.,sd*50.,s>0.?1.:5.))-.45)*age*age;if(ed>1.)discard; // old margins are eaten away
        if(age>.55&&vn(vec3(s*3.2+sd*20.,t*17.,sd*9.))>.90-.10*age)discard;
        float lines=abs(fract(s*5.5+.5)-.5),fw=fwidth(s*5.5),vein=(1.-smoothstep(.05,.16+fw,lines))*(1.-smoothstep(.25,.8,fw)),mid=smoothstep(.11,.03,abs(s));
        vec3 fresh=mix(vec3(.050,.066,.017),vec3(.072,.060,.018),sd*sd),old=mix(vec3(.072,.046,.018),vec3(.046,.028,.013),mott);
        alb=mix(fresh,old,smoothstep(.15,.85,age+.35*(mott-.5)));
        tr=mix(mix(vec3(.088,.108,.016),vec3(.115,.090,.016),sd),mix(vec3(.105,.052,.011),vec3(.050,.026,.009),mott),smoothstep(.2,.9,age+.4*(mott-.5)))*(1.-.35*vein)*(1.-.55*mid);
        alb*=1.-.22*vein;alb=mix(alb,vec3(.095,.080,.036),mid*.6);
        float film=smoothstep(.30,.75,dirt*.55+mott*.35+.30*age+.10*abs(up));alb=mix(alb,vec3(.092,.074,.045)*mix(.7,1.2,dirt),film*.72);tr*=1.-.62*film;gl=.30*(1.-film);
      }else if(kd<1.5){float mid=smoothstep(.35,.10,abs(s));alb=mix(vec3(.040,.060,.018),vec3(.070,.052,.022),age)*mix(.8,1.2,mott);tr=mix(vec3(.070,.105,.018),vec3(.085,.058,.014),age)*(1.-.3*mid);
        float film=smoothstep(.35,.8,dirt*.6+age*.5+.15*t);alb=mix(alb,vec3(.085,.070,.042),film*.65);tr*=1.-.55*film;gl=.25;}
      else if(kd<2.5){alb=mix(vec3(.060,.050,.020),vec3(.075,.036,.020),sd);tr=alb*.3;}
      else if(kd<3.5){float young=smoothstep(.45,1.,vX.y);alb=mix(mix(vec3(.050,.050,.019),vec3(.064,.040,.018),age),vec3(.046,.080,.016),young*.8)*mix(.55,1.45,sd);tr=alb*mix(1.2,1.9,young);}
      else{alb=vec3(.060,.052,.026);tr=vec3(.075,.050,.020);}
      ${o?"alpha=min(1.,vA.x*(kd>2.5&&kd<3.5?mix(3.4,1.25,t)*mix(.55,1.15,vX.y)*mix(.6,1.3,fract(sd*7.)):1.5));if(kd<2.5)alb*=.55;":"cov=vA.x;ao=mix(.55,1.,smoothstep(0.,.35,vX.y))*mix(.8,1.,.5+.5*up);"}`})),s=(o,a,h,l=1)=>{for(let d=0;d<l;d++){let u=h.filter((c,v)=>v%l===d);if(!u.length)continue;let m=nb(i,a*Qt(.9,1.1,i()),o);Fn(m,"sd",4,u.flatMap(()=>[i(),i(),o===3?2:i(),o===2?1:0])),e.add(vi(m,o===2?n:t,u))}},r=(o,a,h,l,d=0)=>Array.from({length:l},()=>{let u=i()*6.28,m=Zf(i())*h,c=o+an(u)*m,v=a+wt(u)*m;return{p:[c,rt(c,v)-.01+d,v],r:[0,i()*6.28,0],s:.75+.45*i()}});s(0,1.15,[...r(-1.75,-2.25,.46,8),...r(2.5,-4.1,.7,6)],4),s(0,.8,[...r(-1.3,-1.85,.26,4),...r(-2.7,-2.9,.6,9),...r(1.9,-3.7,.5,6),...r(-.2,-5.6,.9,7)],4),s(0,.5,[...r(1.62,-1.52,.16,3),...r(-1,-2.6,.3,5)],2),s(1,.75,[...r(.35,-3,.5,12),...r(-1.05,-3.3,.5,11),...r(1.55,-2.6,.35,9)],4),s(1,.42,[...r(-.55,-1.85,.3,7),...r(.75,-1.7,.22,5),...r(.1,-2.4,.4,7)],3),s(2,.42,[{p:[-1.12,-.16,-2.3],r:[0,.5,.06]},{p:[-1.85,-.12,-2.75],r:[.1,1.6,-.05]},{p:[2.05,-.2,-2.9],r:[0,-.4,-.1],s:1.1},{p:[-.62,-.1,-2.75],r:[0,.9,.04]},{p:[-2.6,-.24,-3.3],r:[0,.2,.1],s:1.2}],2);{let o=[];for(let a=0;a<64;a++){let h=sb(i)*1.7,l=-1.2-1.9*i();o.push({p:[h,rt(h,l)-.003,l],r:[0,i()*6,0],s:Qt(.7,1.25,i())})}s(3,.058,o,3)}return e}var sb=i=>(i()-.5)*2;function rb(i){let e=new ls(1,28,18),t=e.attributes.position;for(let s=0;s<t.count;s++){let r=t.getX(s),o=t.getY(s),a=t.getZ(s);t.setXYZ(s,r*.05*(1+.16*o),o*.028+.006*r,a*.0165*(1-.25*r)*(1-.35*tm(0,o)))}e.computeVertexNormals();let n=[[-.38,-1.62],[-.28,-1.75],[.52,-2.05],[.18,-1.98],[-.78,-2.2],[.95,-2.35],[-.1,-2.7],[.42,-2.62]].map(([s,r])=>({p:[s,rt(s,r)+.012,r],r:[(i()-.5)*.4,i()*6.28,.75+.3*i()],s:.8+.4*i()}));return wn(vi(e,Ze({bulk:!0,fd:It,f:"float d=length(vL.xy*vec2(1.,1.8)-vec2(-.028,.012));float ring=sin(d*980.+5.*fbm(vL*70.)),band=fbm(vec3(d*90.,2.,1.));alb=mix(vec3(.020,.016,.010),vec3(.050,.036,.018),band)*(1.+.10*ring);alb=mix(alb,vec3(.078,.060,.036),smoothstep(.42,.72,fbm(vW*46.)+.25*N.y)*.8);N=bump(N,vW,.00022*ring,1.);gl=.25;ao=mix(.45,1.,smoothstep(-.02,.02,vL.y+vL.x*.5));"}),n),0,1)}function ob(i){let e=new lt,t=Ze({solid:!1,vd:Ei+"attribute vec4 sd;varying vec3 vT;",fd:"varying vec3 vT;",v:`
      float on=step(sd.x,uFloat);vec3 o=M[3].xyz;vec3 l=P-o;
      if(sd.w<.5){ // afloat, pushed by the wind
        o.xz=mod(o.xz+uDrift*.16*(.7+.6*sd.y)+vec2(7.,6.4),vec2(14.,7.2))-vec2(7.,6.4);l*=smoothstep(.0,.5,min(o.z+6.4,.8-o.z));o.xz+=.03*vec2(sin(uTime*.23+sd.y*40.),cos(uTime*.19+sd.z*40.));vec3 w=wave(o.xz);
        P=o+l*vec3(1.,.35,1.)+vec3(0.,w.x-.004,0.);N=normalize(vec3(-w.y,1.,-w.z)+(N-vec3(0.,1.,0.))*.4);
      }else{ // sinking: it slides from side to side and turns
        float k=fract(uTime*.011+sd.y),a=uTime*(.8+.5*sd.z)+sd.x*30.,ca=cos(.75*sin(a)),sa=sin(.75*sin(a)),y=a*.35,cy=cos(y),sy=sin(y);
        l=vec3(l.x*cy-l.z*sy,l.y,l.x*sy+l.z*cy);l=vec3(l.x*ca-l.y*sa,l.x*sa+l.y*ca,l.z);N=vec3(-sa,ca,0.);
        o.y=-2.1*k;o.x+=.16*sin(a)+.25*k;P=o+l;on*=step(k,.93);
      }
      if(on<.5)P=vec3(0.,9.,0.);
      vT=sd.z<.34?vec3(.62,.10,.02):sd.z<.62?vec3(.72,.34,.03):sd.z<.84?vec3(.74,.55,.05):vec3(.30,.17,.05);vX=sd;`,f:`if(uMir==2.){gl_FragColor=vec4(.9);return;}
      float vein=smoothstep(.02,.0,abs(vL.x))+.55*smoothstep(.12,.0,abs(fract((abs(vL.x)*.8+vL.z)*8.)-.5)*.9),sp=fbm(vec3(vL.xz*11.,vX.y*40.));
      alb=vT*.30*mix(.6,1.1,sp);tr=vT*(1.-.5*vein)*mix(.55,1.1,sp);tr=mix(tr,vec3(.10,.05,.015),smoothstep(.60,.72,sp)*.8);gl=.2;`});for(let n=0;n<3;n++){let s=[],r=[];for(let h=0;h<40;h++){let l=h>33;s.push({p:l?[(i()-.5)*2.6,0,-1.2-1.6*i()]:[(i()-.5)*14,0,.4-6.4*i()],r:[0,i()*6.28,0],s:.07+.055*i()}),r.push(l?.3+.1*i():i()*.98+.01,i(),i(),l?1:0)}let o=nm(n);Fn(o,"sd",4,r);let a=vi(o,t,s,[0,1,2]);a.frustumCulled=!1,e.add(a)}return e}function im(i){let e=Nn(20260724),t=new lt;return t.add(J_(i),K_(e),Q0(e),j_(e),tb(e),ib(e),rb(e),ob(e)),t}var Kf=new bn(-1,1,1,-1,0,1),sm=new Qe;sm.setAttribute("position",new Fe([-1,-1,0,3,-1,0,-1,3,0],3));var al=(i,e)=>{let t=new _n,n=new Ue(sm,new Rt({uniforms:i,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;
`+e}));return n.frustumCulled=!1,t.add(n),t.mat=n.material,t},Wr=(i={})=>new Et(4,4,{type:En,depthBuffer:!1,minFilter:At,magFilter:At,...i}),Uh=class{constructor(e,t){this.gl=e,this.cam=t,this.main=Wr({depthBuffer:!0,samples:4,generateMipmaps:!0,minFilter:Ut}),this.main.depthTexture=new Sr(4,4,us),this.ray=Wr(),this.ray2=Wr(),this.q=Wr(),this.q2=Wr(),this.e=Wr(),this.e2=Wr();let n=t.near.toFixed(3),s=t.far.toFixed(1),r=`float lin(float d){float z=d*2.-1.;return 2.*${n}*${s}/(${s}+${n}-z*(${s}-${n}));}`;this.shafts=al({...xe,tD:{value:this.main.depthTexture},uInv:{value:new dt},uF:{value:0}},bt+r+`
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
      }`),this.blur=al({t:{value:null},s:{value:new Ne},k:{value:0}},`uniform sampler2D t;uniform vec2 s;uniform float k;
      void main(){vec4 c=vec4(0.);float w=0.,d0=texture2D(t,u).a;for(int i=-5;i<=5;i++){float f=float(i);vec4 x=texture2D(t,u+s*f);float g=exp(-f*f*.09)*mix(1.,exp(-abs(x.a-d0)*1.6),k);c+=x*g;w+=g;}gl_FragColor=vec4(c.rgb/w,k>.5?d0:1.);}`),this.copy=al({t:{value:this.main.texture},l:{value:2}},"uniform sampler2D t;uniform float l;void main(){gl_FragColor=vec4(clamp(textureLod(t,u,l).rgb,0.,14.),1.);}"),this.final=al({t:{value:this.main.texture},tD:{value:this.main.depthTexture},tR:{value:this.ray.texture},tQ:{value:this.q.texture},tE:{value:this.e.texture},px:{value:new Ne},exposure:{value:1},time:xe.uTime,near:{value:1},night:{value:0},grain:{value:1}},r+`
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
      }`),this.grow=al({t:{value:null},time:xe.uTime},`uniform sampler2D t;uniform float time;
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
      }`),this.small=new Et(4,4,{depthBuffer:!1}),this.out=null,this.f=0}part(e){this.cut=e;for(let t of[this.main,this.ray,this.ray2,this.q,this.q2,this.e,this.e2])t.scissorTest=e<1,t.scissor.set(0,0,t.width,Math.ceil(t.height*e))}size(e,t,n=1){this.w=e,this.h=t,this.main.setSize(e,t);let s=(r,o,a)=>{for(let h of[r,o])h.setSize(Math.max(2,Math.ceil(e/a)),Math.max(2,Math.ceil(t/a)))};s(this.ray,this.ray2,3),s(this.q,this.q2,4),s(this.e,this.e2,16),this.part(n),this.final.mat.uniforms.px.value.set(1/e*t/900,1/t*t/900)}go(e,t){this.gl.setRenderTarget(t),this.gl.render(e,Kf)}soften(e,t,n,s=1){let r=this.blur.mat.uniforms;r.k.value=n,r.t.value=e.texture,r.s.value.set(s/e.width,0),this.go(this.blur,t),r.t.value=t.texture,r.s.value.set(0,s/e.height),this.go(this.blur,e)}finish(e=null){let t=this.cam,n=this.shafts.mat.uniforms;n.uInv.value.multiplyMatrices(t.matrixWorld,t.projectionMatrixInverse),n.uF.value=this.f++%8,Kf.position.copy(t.position),Kf.updateMatrixWorld(),this.go(this.shafts,this.ray),this.soften(this.ray,this.ray2,1),this.copy.mat.uniforms.t.value=this.main.texture,this.copy.mat.uniforms.l.value=2,this.go(this.copy,this.q),this.soften(this.q,this.q2,0),this.copy.mat.uniforms.t.value=this.q.texture,this.copy.mat.uniforms.l.value=0,this.go(this.copy,this.e),this.soften(this.e,this.e2,0,1.2),this.go(this.final,e)}};function rm(i=6500){let e=new Ds;e.setAttribute("position",new Fe([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);let t=3,n=()=>(t=t*16807%2147483647)/2147483647;e.setAttribute("sd",new Zn(Float32Array.from({length:i*4},n),4)),e.instanceCount=i;let s=new Ue(e,new Kt({top:12,uniforms:xe,transparent:!0,depthWrite:!1,blending:hs,blendSrc:Fs,blendDst:ss,vertexShader:bt+`attribute vec4 sd;varying vec2 q;varying vec4 c;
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
      }`,fragmentShader:"varying vec2 q;varying vec4 c;void main(){float r=dot(q,q);float a=exp(-r*3.6)*(1.-smoothstep(.7,1.,r));gl_FragColor=c*a;}"}));return s.frustumCulled=!1,s.renderOrder=20,s}var{sin:zh,cos:jf,PI:kh,abs:gs,sign:om,max:vs,min:qr,pow:Hn,sqrt:Bh}=Math,Gs=i=>i.trim().split(/\s+/).map(e=>e.split(":").map(Number)),ab={bass:{top:Gs("0:0 .03:.022 .07:.041 .12:.060 .18:.083 .25:.106 .32:.122 .4:.128 .5:.121 .6:.099 .7:.069 .78:.052 .83:.049 .88:.054"),bot:Gs("0:-.022 .03:-.054 .07:-.074 .12:-.089 .18:-.103 .25:-.115 .35:-.126 .45:-.121 .55:-.104 .65:-.078 .75:-.054 .81:-.047 .88:-.052"),wid:Gs("0:.020 .03:.040 .07:.053 .12:.062 .18:.071 .25:.077 .35:.076 .5:.064 .6:.049 .7:.032 .8:.017 .88:.0025"),eye:[.098,.021,.0155],mouth:[.132,-.046,-.006],op:.272,fins:[["d1",.33,.52,[.03,.054,.058,.054,.046,.034,.022],10],["d2",.525,.715,[.056,.083,.086,.078,.06,.036],0],["an",.585,.715,[.036,.066,.074,.066,.04],0]],tail:[.845,.118,.022,.05],pel:[.305,-.112,.024,.1,.046],pec:[.292,-.018,.062,.112,.062]},wperch:{top:Gs("0:0 .03:.021 .08:.047 .14:.078 .2:.109 .27:.137 .34:.149 .42:.145 .52:.121 .62:.091 .7:.063 .76:.049 .81:.046 .87:.052"),bot:Gs("0:-.014 .03:-.034 .08:-.058 .14:-.080 .2:-.098 .28:-.115 .36:-.122 .46:-.118 .55:-.100 .63:-.075 .7:-.055 .76:-.046 .81:-.044 .87:-.050"),wid:Gs("0:.009 .03:.023 .08:.038 .15:.050 .25:.058 .38:.057 .5:.047 .62:.033 .72:.020 .8:.012 .87:.002"),eye:[.076,.02,.0165],mouth:[.064,-.025,-.005],op:.238,fins:[["d1",.272,.468,[.045,.092,.115,.108,.09,.062,.03],9],["d2",.478,.668,[.088,.094,.08,.062,.046,.036],0],["an",.565,.69,[.05,.088,.08,.058,.04],0]],tail:[.835,.125,.058,.03],pel:[.278,-.11,.02,.118,.04],pec:[.25,-.034,.048,.14,.046]},sunfish:{top:Gs("0:0 .03:.034 .07:.068 .12:.106 .18:.147 .26:.187 .35:.205 .45:.199 .55:.167 .64:.120 .72:.075 .78:.058 .82:.058 .88:.064"),bot:Gs("0:-.016 .03:-.046 .07:-.078 .12:-.110 .18:-.140 .27:-.170 .37:-.182 .48:-.172 .57:-.140 .65:-.100 .72:-.066 .78:-.054 .82:-.054 .88:-.060"),wid:Gs("0:.010 .03:.027 .08:.044 .15:.056 .28:.064 .42:.057 .55:.041 .68:.024 .78:.013 .88:.002"),eye:[.096,.026,.0205],mouth:[.056,-.02,-.005],op:.262,fins:[["d1",.29,.495,[.052,.078,.086,.088,.086,.084,.084],10],["d2",.497,.685,[.092,.118,.126,.112,.078,.044],0],["an",.545,.69,[.066,.104,.116,.1,.056],0]],tail:[.845,.124,.028,.05],pel:[.312,-.172,.022,.146,.048],pec:[.288,-.036,.058,.2,.056]}};function Qf(i){let e=i.length,t=[],n=[];for(let s=0;s<e-1;s++)t.push((i[s+1][1]-i[s][1])/(i[s+1][0]-i[s][0]));for(let s=0;s<e;s++)n.push(s===0?t[0]:s===e-1?t[e-2]:t[s-1]*t[s]<=0?0:2*t[s-1]*t[s]/(t[s-1]+t[s]));return s=>{if(s<=i[0][0])return i[0][1];if(s>=i[e-1][0])return i[e-1][1];let r=0;for(;s>i[r+1][0];)r++;let o=i[r+1][0]-i[r][0],a=(s-i[r][0])/o,h=a*a,l=h*a;return(2*l-3*h+1)*i[r][1]+(l-2*h+a)*o*n[r]+(3*h-2*l)*i[r+1][1]+(l-h)*o*n[r+1]}}var lb=(i,e)=>{let t=vs(0,qr(1,e))*(i.length-1),n=qr(i.length-2,t|0);return i[n]+(i[n+1]-i[n])*(t-n)},qo=.4;function am(i,e=1){let t=ab[i],n=Qf(t.top),s=Qf(t.bot),r=Qf(t.wid),[o,a,h]=t.mouth,l=t.top.at(-1)[0],d=$=>h+(a-h)*Hn(qr(1,$/o),1.15),u=()=>({p:[],n:[],uv:[],d:[],h:[],i:[]}),m=($,ne,ae,L,he,G,K,te,ve,we=0,ze=0,Ce=0)=>{$.p.push(qo-ne,ae,L),$.uv.push(he,G),$.d.push(K,ne,te,ve),$.h.push(qo-we,ze,Ce)},c=u(),v=u(),p=vs(16,Math.round(40*e)),g=($,ne,ae,L,he,G,K,te=0)=>{for(let ve=0;ve<p;ve++){let we=ve/p*2*kh,ze=jf(we),Ce=zh(we),U=.92,Xe=ze>0?K+(ae-K)*Hn(ze,U):K-(K-L)*Hn(-ze,U),ke=he*om(Ce)*Hn(gs(Ce),U),Le=Xe;te&&ze*te>0&&(Le=K+(Xe-K)*.25-te*.55*(ae-L)*(1-(ke/he)**2)*gs(ze)),m($,ne,Le,ke,ne,1-gs(we/kh-1),te&&ze*te>.25?3:G,0,0,o,a,0)}},f=($,ne,ae)=>{for(let L=0;L<ae-1;L++)for(let he=0;he<p;he++){let G=ne+L*p+he,K=ne+L*p+(he+1)%p;$.i.push(G,G+p,K,K,G+p,K+p)}},x=Math.round(104*e),_=[];for(let $=0;$<=x;$++){let ne=$/x;_.push(l*(ne*.55+.45*ne*ne))}_[0]=5e-4;let y=0;for(let $ of _){let ne=vs(0,qr(1,($-o)/.02)),ae=$<o,L=n($),he=s($),G=ae?d($)-.002:d(o)+(he-d(o))*Bh(ne),K=Bh(qr(1,$/.018+.02)),te=r($)*1*(.35+.65*K),ve=ae?G+(L-G)*.22:(L+G)/2*(.35+.65*ne)+(G+(L-G)*.22)*.65*(1-ne),we=1+.045*vs(0,1-gs(($-t.op+.035)/.06));g(c,$,ae?G+(L-G)*(.55+.45*K):L,G,te*we,0,ve)}f(c,y,_.length),c.p.push(qo+6e-4,(n(0)+h)/2,0),c.uv.push(0,.4),c.d.push(0,0,0,0),c.h.push(qo-o,a,0);{let $=c.p.length/3-1;for(let ne=0;ne<p;ne++)c.i.push($,ne,(ne+1)%p)}let A=Math.round(20*e),S=c.p.length/3,R=-.006;for(let $=0;$<=A;$++){let ne=$/A,ae=R+(o+.035-R)*ne,L=vs(0,ae),he=Bh(qr(1,ne*5+.03)),G=d(L)-.001-.01*vs(0,ne-.72),K=s(L)*(1-.04*ne),te=G+(K-G)*(.35+.65*he);g(c,ae,G,te,r(vs(.006,L))*.97*(.3+.7*he)*(1-.12*ne),1,G-(G-te)*.18,1)}f(c,S,A+1);{let $=c.p.length/3;m(c,R-.001,h-.008,0,0,.9,1,0,0,o,a,0);for(let ne=0;ne<p;ne++)c.i.push($,S+ne,S+(ne+1)%p)}let[b,M,w]=t.eye,C=n(b),P=b<o?d(b):s(b),O=b<o?P+(C-P)*.22:(C+P)/2,F=Hn(vs(0,(M-O)/(C-O)),1/.92),V=r(b)*Hn(Bh(vs(0,1-F*F)),.92);for(let $ of[-1,1]){let ne=c.p.length/3,ae=Math.round(20*e),L=7;for(let he=0;he<=L;he++)for(let G=0;G<=ae;G++){let K=he/L*1.45,te=G/ae*2*kh,ve=zh(K)*w;m(c,b+jf(te)*ve,M+zh(te)*ve,$*(V-w*.42+jf(K)*w*.72),0,0,2,he/L,te)}for(let he=0;he<L;he++)for(let G=0;G<ae;G++){let K=ne+he*(ae+1)+G,te=K+ae+1;$<0?c.i.push(K,K+1,te,K+1,te+1,te):c.i.push(K,te,K+1,K+1,te,te+1)}}let B=($,ne,ae,L,he)=>{let G=v.p.length/3;for(let K=0;K<=ne;K++)for(let te=0;te<=ae;te++){let ve=K/ne,we=te/ae,[ze,Ce,U]=L(ve,we),Xe=he?he(ve):[L(ve,0)[0],L(ve,0)[1],0];m(v,ze,Ce,U,ve,we,$,we,ve,...Xe)}for(let K=0;K<ne;K++)for(let te=0;te<ae;te++){let ve=G+K*(ae+1)+te,we=ve+ae+1;v.i.push(ve,we,ve+1,ve+1,we,we+1)}},X=e>.7?1:.5;for(let[$,ne,ae,L,he]of t.fins){let G=$==="an",K=G?s:n,te=G?-1:1,ve=G?.55:he?.28:.55;B({d1:4,d2:5,an:7}[$],he?he*6:Math.round(26*X),Math.round(8*X),(we,ze)=>{let Ce=ne+(ae-ne)*we,U=lb(L,we);if(he){let ke=gs(we*he-Math.round(we*he))*2;U*=1-.2*Hn(ke,1.4)}else U*=Hn(vs(0,1-Hn(gs(we*2-1),9)),.5)*.5+.5;let Xe=K(Ce)-te*.01;return[Ce+ze*U*ve*(.6+.55*we),Xe+te*ze*(U+.01),0]})}{let[$,ne,ae,L]=t.tail,he=n($),G=s($);B(6,Math.round(36*X),Math.round(12*X),(K,te)=>{let ve=K*2-1,we=(he+G)/2+(he-G)/2*ve*.92,ze=1-ae*(1-Hn(gs(ve),1.5))-L*Hn(gs(ve),7),Ce=ne*om(ve)*Hn(gs(ve),.92),U=Hn(te,.85);return[$-.012+(ze-$+.012)*te,we+(Ce-we)*(U*.75+.25*te*te),0]},K=>[$,0,0])}for(let $ of[-1,1]){let[ne,ae,L,he,G]=t.pel,[K,te,ve,we,ze]=t.pec;B(8,Math.round(12*X),Math.round(8*X),(Ce,U)=>{let Xe=he*(1-.45*Hn(Ce,1.6));return[ne+Xe*U,ae+G*(.1+.55*U)*-Ce*1+.002,$*(L+.01*U)]},()=>[ne,ae,$*L]),B(9,Math.round(14*X),Math.round(9*X),(Ce,U)=>{let Xe=we*(1-.55*Hn(gs(Ce-.32)/.68,2)),ke=ze*(.24+.76*zh(qr(1,U*.78+.06)*kh*.62));return[K+Xe*U,te+ke*(.5-Ce),$*(ve+.002)]},()=>[K,te,$*(ve-.004)])}let k=$=>{let ne=new Qe;return ne.setAttribute("position",new Fe($.p,3)),ne.setAttribute("uv",new Fe($.uv,2)),ne.setAttribute("aD",new Fe($.d,4)),ne.setAttribute("aH",new Fe($.h,3)),ne.setIndex($.i),ne.computeVertexNormals(),ne},re=new Float32Array(512*4);for(let $=0;$<512;$++){let ne=$/511*l;re.set([n(ne),s(ne),r(ne),ne<o?d(ne):9],$*4)}let J=new Si(re,512,1,sn,mi);return J.needsUpdate=!0,{body:k(c),fins:k(v),prof:J,end:l,spec:t}}var hm={bass:0,wperch:1,sunfish:5,fry:6},cb={bass:[64,26],wperch:[48,20],sunfish:[40,24],fry:[50,20]},hb=`
precision highp float;varying vec2 u;uniform sampler2D prof;uniform float end,opx,pass,sp;uniform vec3 eye;uniform vec2 scl,hinge;uniform sampler2D tNoise;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return .5*vn(p)+.27*vn(p*2.1+5.)+.14*vn(p*4.3+9.)+.09*vn(p*9.1);}
float S(float a,float b,float x){return smoothstep(a,b,x);}
float ln(float d,float w){return 1.-smoothstep(w*.5,w*1.3,abs(d));}
void main(){
  float s=u.x*end,v=u.y;vec4 P=texture2D(prof,vec2(u.x,.5));
  float a=v*3.14159,top=P.x,bot=P.y,h=top-bot,yc=(top+bot)*.5;
  float y=yc+h*.5*cos(a);vec2 p=vec2(s,y);float n=(y-yc)/(h*.5);           // n: 1 back, -1 belly
  float g=fb(p*22.),f=fb(p*90.),w=fb(p*7.+3.);
  // Overlapping scales in offset rows
  vec2 c=vec2(s*scl.x*1.15,v*scl.y);float row=floor(c.y);c.x+=.5*mod(row,2.);
  vec2 q=fract(c)-.5;float cell=h2(floor(c)+row*7.);
  float d1=length(vec2(q.x+.25,q.y*.98)),d2=min(length(vec2(q.x-.25+.5*0.,abs(q.y)-1.)),9.);
  float rim=smoothstep(.40,.62,d1);                    // free edge of a scale
  float ridge=(1.-smoothstep(.0,.66,d1));
  float headEdge=opx-.55*(y-yc-.004)*(y-yc-.004)/max(h*.3,.01)*1.2;
  float body=S(headEdge-.004,headEdge+.03,s);          // scales start behind the gill cover
  float cheek=S(.10,.16,s)*(1.-body)*.55;
  float sc=max(body,cheek*.5)*(1.-S(end-.03,end,s)*.7);
  vec3 col;float sil=0.,gloss=.45,hgt=ridge*.55*sc,ao=1.;
  float e=length((p-eye.xy)/eye.z);
  if(sp<.5||sp>5.5){ // largemouth bass, and its young
    vec3 back=vec3(.026,.036,.012),side=vec3(.105,.118,.040),low=vec3(.29,.27,.145),belly=vec3(.60,.56,.42);
    col=mix(back,side,S(.92,.36,n));col=mix(col,low,S(.12,-.38,n));col=mix(col,belly,S(-.42,-.86,n));
    col*=.80+.42*g;
    float line=mix(.004,.010,S(.1,.35,s))-.006*S(.4,.8,s);
    float bl=vn(vec2(s*21.,1.))*.55+vn(vec2(s*47.,7.))*.45,wd=(.010+.024*bl)*S(.14,.30,s)+.010*(1.-S(.14,.30,s));
    wd*=mix(1.,.72,S(.55,.85,s));
    float rag=(fb(p*60.)-.45)*.022;
    float band=1.-smoothstep(wd*.55,wd*1.25,abs(y-line+rag));
    band*=mix(.75,1.,S(.18,.4,bl+.2*g));
    col=mix(col,vec3(.017,.021,.009),band*.88);
    float up=S(.02,.05,y-line)*S(.95,.5,n)*body;col=mix(col,vec3(.024,.031,.011),up*S(.52,.70,fb(p*vec2(34.,46.)))*.75);
    float dots=S(-.008,-.03,y-line)*S(-.92,-.4,n)*body*S(.34,.12,length(q*vec2(1.,1.15)));col=mix(col,vec3(.07,.075,.03),dots*(.18+.55*step(.45,cell)));
    float chk=ln((y-eye.y)+.62*(s-eye.x)-.012,.0055)+ln((y-eye.y)+.36*(s-eye.x)+.006,.005)+ln((y-eye.y)+.95*(s-eye.x)-.035,.0045);
    col=mix(col,vec3(.03,.035,.014),clamp(chk,0.,1.)*S(.115,.14,s)*(1.-S(opx-.03,opx,s))*.62*S(-.95,-.5,n));
    sil=.13*S(.2,-.3,n)*body;
    if(sp>5.5){col=mix(col,vec3(.13,.13,.055),.35*(1.-band));sil=.30*S(.5,-.2,n)*(1.-band);}
  }else if(sp<1.5){ // white perch
    vec3 back=vec3(.022,.026,.014),side=vec3(.20,.20,.115),belly=vec3(.62,.60,.50);
    col=mix(back,side,S(.94,.10,n));col=mix(col,belly,S(-.30,-.86,n));col*=.85+.28*g;
    col*=1.-.10*S(.3,1.,n)*cell;
    float rows=ln(q.y,.10)*S(-.6,.5,n)*.22*body;col*=1.-rows;
    sil=.46*S(.80,.15,n)*S(-1.,-.62,n)*mix(.55,1.,body);
    col=mix(col,vec3(.24,.20,.19),(1.-body)*S(-.4,-.9,n)*.25);
  }else{ // pumpkinseed
    vec3 back=vec3(.050,.060,.020),side=vec3(.22,.20,.055),belly=vec3(.70,.33,.040);
    col=mix(back,side,S(.88,.30,n));col=mix(col,belly,S(.02,-.55,n));col*=.84+.3*g;
    float sp1=S(.50,.68,vn(vec2(s*52.,y*58.)+cell*.14));col=mix(col,vec3(.42,.19,.030),sp1*.8*body*S(.95,.4,n));
    float bl=S(.56,.72,vn(vec2(s*46.+9.,y*50.+3.)));col=mix(col,vec3(.050,.155,.165),bl*.62*body*S(-.75,-.2,n));
    for(int i=0;i<5;i++){float k=float(i),yy=eye.y+.030-.030*k-.24*(s-eye.x)+.006*sin(s*74.+k*1.9);
      col=mix(col,vec3(.055,.30,.36),ln(y-yy,.0042)*S(.035,.06,s)*(1.-S(opx-.035,opx-.015,s))*.85);}
    vec2 ear=(p-vec2(opx+.006,eye.y+.006))/vec2(.027,.021);float el=length(ear);
    col=mix(col,vec3(.78,.74,.55),S(1.25,1.1,el));col=mix(col,vec3(.012,.012,.010),S(1.02,.94,el));
    col=mix(col,vec3(.72,.07,.018),S(.44,.34,length(ear-vec2(.70,-.05)))*S(1.05,.98,el));
    sil=.08;
  }
  // Scale edges, lateral line, gill cover, mouth line, nostrils
  col*=1.-(sp<.5?.30:sp<1.5?.26:.20)*rim*sc*(1.-.4*S(-.4,-.9,n));
  float ll=yc+h*(.18-.12*S(.35,.7,s)-.03);
  float lat=ln(y-ll,.0024)*body*S(.3,.12,abs(q.x));col*=1.-.42*lat;hgt-=.25*lat;
  float opEdge=s-headEdge;ao*=1.-.62*S(.016,.0,opEdge)*step(0.,opEdge)*S(-1.,-.8,n);
  hgt+=.9*S(.004,-.012,opEdge)*S(-.10,-.0,opEdge+.02);
  float pre=headEdge-.055;hgt-=.35*ln(s-pre,.004)*S(.5,.2,n);col*=1.-.20*ln(s-pre,.004)*S(.5,.2,n);
  if(P.w<1.){float m=y-P.w;ao*=1.-.80*ln(m,.0030)*S(.0,.01,s);hgt+=.25*S(.0,.012,m)*S(.026,.012,m);}
  float mx=length((p-hinge)/vec2(.010,.012));ao*=1.-.45*S(1.2,.3,mx);
  ao*=1.-.7*S(1.,.4,length((p-vec2(eye.x*.52,mix(eye.y,top,.38)))/vec2(.0045,.0032)));
  // Socket
  hgt-=.6*S(1.35,1.0,e);ao*=mix(.45,1.,S(.92,1.22,e));
  sil*=1.-S(1.6,1.1,e);gloss=mix(.55,.42,body);
  col*=mix(.86,1.12,f);
  if(pass<.5)gl_FragColor=vec4(sqrt(clamp(col,0.,1.)),sil);
  else gl_FragColor=vec4(clamp(hgt*.5+.35,0.,1.),gloss,clamp(ao,0.,1.),rim*sc);
}`;function ub(i,e,t){let n=t.spec,s=new _n,r=new bn(-1,1,1,-1,0,1),o=new Rt({vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:hb,depthTest:!1,uniforms:{prof:{value:t.prof},end:{value:t.end},opx:{value:n.op},pass:{value:0},sp:{value:hm[e]},eye:{value:new W(...n.eye)},scl:{value:new Ne(...cb[e])},hinge:{value:new Ne(n.mouth[0],n.mouth[1])},tNoise:xe.tNoise}});s.add(new Ue(new Zt(2,2),o));let a=e==="fry"?256:2048,h=e==="fry"?64:640;return[0,1].map(l=>{let d=new Et(a,h,{depthBuffer:!1,generateMipmaps:!0,minFilter:Ut,magFilter:At,anisotropy:8});return o.uniforms.pass.value=l,i.setRenderTarget(d),i.render(s,r),i.setRenderTarget(null),d.texture})}var lm=`
attribute vec4 aD;attribute vec3 aH;
attribute vec4 iA; // tail phase, stroke size, bend, tail lag
attribute vec4 iB; // jaw, gill, pectoral phase, fin spread
attribute vec4 iC; // seed, pectoral stroke, pectoral angle, tone
uniform float uLen,uHinge,uWaves;
varying vec3 vW;centroid varying vec3 vP,vN,vS;centroid varying vec4 vD,vC;centroid varying vec2 vUv;
mat3 ry(float a){float s=sin(a),c=cos(a);return mat3(c,0.,-s,0.,1.,0.,s,0.,c);}
mat3 rx(float a){float s=sin(a),c=cos(a);return mat3(1.,0.,0.,0.,c,s,0.,-s,c);}
mat3 rz(float a){float s=sin(a),c=cos(a);return mat3(c,s,0.,-s,c,0.,0.,0.,1.);}
void main(){
  vec3 p=position,n=normal;vD=aD;if(aD.x>2.5&&aD.x<3.5)vD.w=iB.x;vC=iC;vUv=uv;float part=aD.x,s=aD.y;
  if(part<1.5&&part>.5||part>2.5&&part<3.5){ // lower jaw
    vec3 q=p-aH;float a=-iB.x*.72;p=aH+rz(a)*q;n=rz(a)*n;
  }else if(part<2.5&&s<uHinge+.03){ // the skull lifts a little when the mouth opens
    vec3 h=vec3(${qo.toFixed(2)}-uHinge-.05,0.,0.);float a=iB.x*.10*smoothstep(uHinge+.03,uHinge-.02,s);p=h+rz(a)*(p-h);
  }
  if(part<3.5)p.z*=1.+(iB.y*.34+iB.x*.10)*smoothstep(.05,.0,abs(s-uHinge*.55-.12)*.6)*smoothstep(.0,.01,abs(p.z)); // gill covers
  float r=aD.z,er=iB.w;
  if(part>3.5&&part<5.5||part>6.5&&part<7.5){ // dorsal and anal fins fold and ripple
    float k=mix(.30,1.,er);vec3 q=p-vec3(0.,aH.y,0.);p.y=aH.y+q.y*k;p.x-=abs(q.y)*(1.-k)*.7;
    p.z+=r*r*(.010+.012*er)*sin(uTime*4.6+iC.x*20.-s*24.)*step(4.5,part)+r*r*.03*iA.z;
  }else if(part>5.5&&part<6.5){ // tail fin
    p.y*=mix(.80,1.,er)*1.;p.z+=r*r*.016*sin(uTime*3.1+iC.x*9.+p.y*18.);
  }else if(part>7.5&&part<8.5){ // pelvic fins
    float sd=sign(aH.z);vec3 q=p-aH;float a=mix(.12,.62,er)+.08*sin(iB.z*.5+sd);p=aH+rx(-sd*a*.55)*ry(sd*(.10+.25*er))*rz(-.10-.42*er)*q;
  }else if(part>8.5){ // pectoral fins scull
    float sd=sign(aH.z);vec3 q=p-aH;float ph=iB.z+(sd>0.?0.:iC.x*2.+.5)-r*1.25;
    float sw=iC.z+iC.y*.52*sin(ph);p=aH+ry(sd*sw)*rx(sd*(.25+.55*iC.y*cos(ph)))*rz(-.28)*q;p.z+=sd*r*r*.02;
    n=ry(sd*sw)*n;
  }
  // Body wave. The head swings a little, the tail most.
  float at=max(0.,.020-.086*s+.168*s*s),k=6.2832/uWaves,ph=iA.x-k*s,A=at*iA.y;
  float z0=A*sin(ph)+iA.z*(s-.38)*(s-.38)+iA.w*pow(max(0.,s-.5),2.);
  float dz=(-.086+.336*s)*iA.y*sin(ph)-k*A*cos(ph)+2.*iA.z*(s-.38)+2.*iA.w*max(0.,s-.5);
  float th=atan(-dz);float side=p.z;
  float sh=.6667*iA.z*iA.z*pow(s-.38,3.)*sign(1.);
  p=vec3(p.x+sh-side*sin(th),p.y,z0+side*cos(th));
  n=vec3(n.x*cos(th)-n.z*sin(th),n.y,n.x*sin(th)+n.z*cos(th));
  mat4 M=modelMatrix*instanceMatrix;
  vW=(M*vec4(p,1.)).xyz;vP=vW;vN=normalize(mat3(M)*n);vS=normalize(mat3(M)*vec3(-sin(th),0.,cos(th)));
  gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);
}`,cm=`
varying vec3 vW;centroid varying vec3 vP,vN,vS;centroid varying vec4 vD,vC;centroid varying vec2 vUv;uniform sampler2D tSkin,tForm;uniform float uSp,uEnd,uLen;uniform vec3 uFin,uRay;uniform float uPale;
${It}
vec3 wet(vec3 N,vec3 V,vec3 alb,float gl,float sil,float ao,vec3 tr){
  vec3 c=lit(vP,N,V,alb,gl,0.,tr,ao);
  // Guanine plates stand upright in the skin and mirror the water at eye level.
  vec3 Q=normalize(mix(N,vS*sign(dot(vS,N)),.55));sil*=smoothstep(.0,.22,dot(Q,V)); // a plate that looks away mirrors nothing
  vec3 e=around(vP,reflect(-V,Q))*2.4+sunAt(vP)*.10*pow(max(dot(normalize(uSun+V),Q),0.),9.);
  return mix(c,e*mix(vec3(.75),alb*3.2,.55)*ao,sil);
}`;function um(i,e,t){let[n,s]=ub(i,e,t),r={bass:[[.13,.125,.055],[.07,.07,.028]],wperch:[[.17,.165,.125],[.08,.08,.055]],sunfish:[[.16,.135,.045],[.075,.065,.02]],fry:[[.15,.14,.075],[.08,.075,.04]]}[e],o={...xe,tSkin:{value:n},tForm:{value:s},uSp:{value:hm[e]},uEnd:{value:t.end},uLen:{value:1},uHinge:{value:t.spec.mouth[0]},uWaves:{value:e==="pickerel"?.92:e==="sunfish"?1.15:1},uFin:{value:new W(...r[0])},uRay:{value:new W(...r[1])},uPale:{value:0}},a=new Kt({top:3,exact:!0,uniforms:o,side:Pt,vertexShader:bt+lm,fragmentShader:bt+cm+`
    void main(){
      cut(vP);vec3 N=normalize(vN),V=normalize(cameraPosition-vP);float part=vD.x;
      N=normalize(N+V*max(0.,.12-dot(N,V)));
      // The skin is read before the branches: a chip compares neighbour points for it, and at the lip these take different branches.
      vec2 uvs=vec2(vUv.x/uEnd,vUv.y);vec4 skin=texture2D(tSkin,uvs),form=texture2D(tForm,uvs);
      vec3 rough=bump(N,vW,form.r*.0034*instScale(),1.-smoothstep(.6,2.6,length(cameraPosition-vP))),c;
      if(part>1.5&&part<2.5){ // eye
        float r=vD.z,a=vD.w;vec2 q=r*vec2(cos(a),sin(a));
        float pup=length((q-vec2(-.07,0.))*vec2(.93,1.));
        vec3 iris=uSp<.5||uSp>5.5?vec3(.33,.20,.045):uSp<1.5?vec3(.42,.38,.24):uSp<2.5?vec3(.40,.34,.10):uSp<3.5?vec3(.46,.36,.10):uSp<4.5?vec3(.26,.20,.10):vec3(.42,.16,.05);
        iris*=.62+.55*fbm(vec3(q*9.,2.))+.35*smoothstep(.62,.50,pup);
        vec3 k=mix(vec3(.004),iris,smoothstep(.43,.50,pup));k=mix(k,vec3(.03,.03,.018),smoothstep(.84,.95,r));
        c=lit(vP,N,V,k,.55,0.,vec3(0.),.8);
        c+=around(vP,reflect(-V,N))*(.05+.35*pow(1.-max(dot(N,V),0.),4.));
      }else if(part>2.5&&part<3.5){ // inside the mouth
        float op=smoothstep(.10,.45,vD.w);c=lit(vP,N,V,mix(vec3(.050,.046,.024),vec3(.40,.31,.235),op),.3,0.,vec3(0.),mix(.7,.42,op));
      }else{
        vec3 alb=skin.rgb*skin.rgb*mix(.78,1.22,vC.w);
        c=wet(rough,V,alb,form.g,skin.a*mix(1.,.72,form.a),form.b,vec3(0.));
      }
      gl_FragColor=vec4(fog(c,vP),1.);
    }`.replace("instScale()","uLen")}),h=new Kt({top:3,exact:!0,uniforms:o,side:Pt,transparent:!0,depthWrite:!0,vertexShader:bt+lm,fragmentShader:bt+cm+`
    void main(){
      cut(vP);vec3 N=normalize(vN),V=normalize(cameraPosition-vP);if(dot(N,V)<0.)N=-N;
      float part=vD.x,r=vD.z,a=vD.w;
      float cnt=part<4.5?(uSp<.5||uSp>4.5&&uSp<5.5?10.:uSp<1.5?9.:uSp<2.5?13.:12.):part<5.5?14.:part<6.5?19.:part<7.5?11.:part<8.5?6.:15.;
      if(uSp>2.5&&uSp<4.5&&part<4.5)cnt=15.;
      float spiny=part<4.5&&!(uSp>2.5&&uSp<4.5)?1.:0.;
      float x=a*cnt,fw=max(fwidth(x),1e-3);
      float d=abs(fract(x+.5)-.5);float ray=1.-smoothstep(.09,.09+fw*1.2+.07,d);
      float x2=x*2.+.0,d2=abs(fract(x2)-.5);float br=(1.-smoothstep(.10,.12+fw*2.+.1,d2))*smoothstep(.42,.62,r)*(1.-spiny);
      float seg=.5+.5*sin(r*92.);ray=max(ray,br*.8);ray*=mix(1.,.82+.18*seg,(1.-spiny)*smoothstep(.2,.5,r)*(1.-smoothstep(.3,1.2,fw*3.)));
      vec3 mem=uFin,ry=uRay;float al=.66;
      float mot=fbm(vec3(vUv*7.,vC.x*9.));
      if(uSp<.5){ // bass
        if(part>7.5&&part<8.5){mem=vec3(.40,.36,.22);ry=vec3(.26,.22,.12);}
        if(part>8.5){mem=vec3(.34,.31,.19);ry=vec3(.23,.20,.105);al=.20;}
        if(part>5.5&&part<6.5)mem=mix(mem,vec3(.05,.055,.022),smoothstep(.55,.95,r)*.6);
        if(part>3.5&&part<5.5)mem=mix(mem,ry,smoothstep(.45,.7,mot)*.7);
      }else if(uSp<1.5){
        if(part>6.5&&part<8.5){mem=mix(vec3(.42,.24,.22),vec3(.36,.34,.28),smoothstep(.0,.55,r));}
        if(part>8.5){mem=vec3(.42,.41,.33);ry=vec3(.27,.26,.20);al=.15;}
        if(part>5.5&&part<6.5)mem=mix(mem,vec3(.08,.08,.06),smoothstep(.6,1.,r)*.55);
      }else if(uSp<2.5){
        if(part>6.5&&part<8.5){mem=vec3(.50,.155,.026);ry=vec3(.48,.21,.05);al=.66;}
        if(part>8.5){mem=vec3(.46,.36,.14);ry=vec3(.30,.23,.08);al=.17;}
        if(part<4.5){mem=mix(mem,vec3(.018),smoothstep(.74,.84,a)*smoothstep(.98,.93,a)*smoothstep(.1,.3,r));}
      }else if(uSp<3.5){if(part>6.5)mem=vec3(.30,.22,.07);if(part>8.5){al=.22;ry=vec3(.18,.14,.05);}
        mem=mix(mem,ry,smoothstep(.5,.7,mot)*.6*step(part,6.6));
      }else if(uSp<4.5){if(part>6.5){mem=vec3(.44,.30,.15);ry=vec3(.28,.19,.085);}
      }else if(uSp<5.5){
        if(part>4.5&&part<7.5){float sp=smoothstep(.55,.68,vn(vec3(vUv*vec2(15.,8.),3.)));mem=mix(mem,vec3(.40,.17,.03),sp*.8);}
        if(part>6.5&&part<8.5)mem=mix(vec3(.55,.30,.05),mem,smoothstep(.2,.9,r)*.6);
        if(part>8.5){mem=vec3(.44,.38,.19);ry=vec3(.28,.23,.10);al=.16;}
      }else al=.22;
      vec3 alb=mix(mem,ry,ray)*mix(.8,1.2,vC.w);
      float base=smoothstep(.10,.0,r);
      float alpha=mix(al,.95,max(ray*.85,base));float sk=0.;
      if(part>5.5&&part<6.5){ // skin runs out over the root of the tail in a curve
        float arc=.47-.13*pow(abs(a-.5)*2.,2.);sk=smoothstep(arc+.09,arc-.09,r+.10*(mot-.5)-.07*ray);
        vec4 q=texture2D(tSkin,vec2(.96,mix(.62,.10,a)));alb=mix(alb,q.rgb*q.rgb*mix(.78,1.22,vC.w),sk);alpha=mix(alpha,1.,sk);}
      alpha*=1.-smoothstep(.93,1.,r+.06*(mot-.5)+.05*(1.-ray)*step(r,1.))*.75;
      if(alpha<.05)discard;
      vec3 c=lit(vP,N,V,alb,.35,0.,alb*(1.-.55*ray)*(1.-sk)*.95,.92);
      gl_FragColor=vec4(fog(c,vP),alpha);
    }`});return{body:a,fins:h}}var{sin:nd,cos:dm,PI:Hh,hypot:fb,max:Oh,min:Vh,exp:pm,abs:JS,sqrt:KS,atan2:jS,asin:QS}=Math,se=(i=0,e=0,t=0)=>new W(i,e,t),Ae=(i,e,t)=>Oh(e,Vh(t,i)),de=(i,e,t)=>i+(e-i)*t,tt=Vn.smoothstep,xi=i=>i-2*Hh*Math.round(i/(2*Hh)),Ge=(i,e)=>1-pm(-i/e),ed=11,z=(i=1,e)=>{ed=ed*16807%2147483647;let t=ed/2147483647;return e===void 0?t*i:i+(e-i)*t},Xr=i=>i[Math.floor(z()*i.length)],td=Xt.b.clone().sub(Xt.a),db=td.lengthSq(),Qn=se(),Gh=se();function ei(i,e,t,n=.05){t.set(0,0,0);let s=rt(i.x,i.z)+e-i.y;s>0&&(t.y+=s);let r=i.y+n+e*.5;r>0&&(t.y-=r);let o=Ae(Qn.copy(i).sub(Xt.a).dot(td)/db,0,1);Gh.copy(Xt.a).addScaledVector(td,o),Gh.y+=.1*nd(o*Hh),Qn.copy(i).sub(Gh);let a=Qn.length(),h=Xt.r+e-a;h>0&&t.addScaledVector(Qn,h/Oh(a,.01));for(let[l,d,u,m]of Gr)Qn.set(i.x-l,(i.y-rt(l,d))/m,i.z-d),a=Qn.length(),h=u+e-a,h>0&&t.addScaledVector(Qn,h/Oh(a,.01));return Qn.set(i.x,i.y+1.12,i.z),a=Qn.length(),h=.42+e-a,h>0&&t.addScaledVector(Qn,h/Oh(a,.01)),t}var pb=se(),fm=se();function Xo(i,e,t,n,s,r,o){ei(i,s,r,o);for(let a of[n,t])ei(pb.copy(i).addScaledVector(e,a),s*.7,fm,-9).lengthSq()>r.lengthSq()&&r.copy(fm);return r}var zt=class extends Ue{constructor(e,t,n,s,r,o=1){let a=new Qe,h=(t+1)*(n+1),l=[],d=new Float32Array(h*2);for(let u of["position","normal"])a.setAttribute(u,new Bt(new Float32Array(h*3),3).setUsage(fs));for(let u=0;u<=t;u++)for(let m=0;m<=n;m++)if(d.set([m/n,u/t],(u*(n+1)+m)*2),u<t&&m<n){let c=u*(n+1)+m,v=c+n+1;l.push(c,c+1,v,v,c+1,v+1)}a.setAttribute("uv",new Bt(d,2)),a.setIndex(l),super(a,r),Object.assign(this,{pts:Array.from({length:e},()=>se()),seg:t,ring:n,rad:s,flat:o,up:se(0,1,0),frustumCulled:!1}),this.curve=new as(this.pts,!1,"centripetal")}update(){let e=this.geometry.attributes.position,t=this.geometry.attributes.normal,{seg:n,ring:s,rad:r,flat:o}=this;for(let a=0;a<=n;a++){let h=a/n;this.curve.getPoint(h,Qn);let l=this.curve.getTangent(h,Gh),d=this.side,u=d?d.dot(l):0,m=d?d.x-l.x*u:l.y*this.up.z-l.z*this.up.y,c=d?d.y-l.y*u:l.z*this.up.x-l.x*this.up.z,v=d?d.z-l.z*u:l.x*this.up.y-l.y*this.up.x,p=fb(m,c,v)||1,g=[m/p,c/p,v/p],f=[g[1]*l.z-g[2]*l.y,g[2]*l.x-g[0]*l.z,g[0]*l.y-g[1]*l.x],x=r(h),_=a*(s+1),y=typeof o=="function"?o(h):o;for(let A=0;A<=s;A++){let S=A/s*2*Hh,R=dm(S),b=nd(S);e.setXYZ(_+A,Qn.x+x*(g[0]*b*y+f[0]*R),Qn.y+x*(g[1]*b*y+f[1]*R),Qn.z+x*(g[2]*b*y+f[2]*R)),t.setXYZ(_+A,g[0]*b/y+f[0]*R,g[1]*b/y+f[1]*R,g[2]*b/y+f[2]*R)}}e.needsUpdate=t.needsUpdate=!0}},Wh=class extends Ue{constructor(e=260){let t=new Ds;t.setAttribute("position",new Fe([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),t.instanceCount=e;let n=new Zn(new Float32Array(e*4),4).setUsage(fs),s=new Zn(new Float32Array(e*2),2).setUsage(fs);t.setAttribute("pa",n),t.setAttribute("pb",s),super(t,new Kt({top:12,uniforms:xe,transparent:!0,depthWrite:!1,blending:hs,blendSrc:Fs,blendDst:ss,vertexShader:bt+"attribute vec4 pa;attribute vec2 pb;varying vec2 q;varying vec3 vW;varying vec2 k;void main(){q=position.xy;k=pb;vW=pa.xyz;gl_Position=projectionMatrix*(viewMatrix*vec4(pa.xyz,1.)+vec4(position.xy*pa.w*vec2(1.,pb.x<.5?.84:1.),0.,0.));}",fragmentShader:bt+`varying vec2 q;varying vec3 vW;varying vec2 k;void main(){
        float r=length(q);if(r>1.||k.y<=0.)discard;vec3 V=normalize(cameraPosition-vW);
        if(k.x<.5){ // bubble: a bright rim that mirrors the light from above
          vec3 N=normalize(vec3(q,sqrt(1.-r*r)));vec3 w=(vec4(N,0.)*viewMatrix).xyz;
          vec3 c=around(vW,reflect(-V,w));float f=.10+.9*pow(r,3.5);c=c*f*2.2+sunAt(vW)*pow(max(dot(w,uSun),0.),40.)*1.6;
          float a=(.12+.62*pow(r,4.))*k.y*smoothstep(1.,.93,r);gl_FragColor=vec4(fog(c,vW)*a,a);
        }else{ float n=fbm(vec3(q*2.+k.x*7.,k.x*3.));float a=smoothstep(1.,.1,r+.7*(n-.5))*k.y*.5;
          vec3 c=vec3(.21,.155,.085)*(sunAt(vW)*.45+uSkyCol*down(vW.y)*.9);gl_FragColor=vec4(fog(c,vW)*a,a);}
      }`})),Object.assign(this,{a:n,b:s,n:e,k:0,frustumCulled:!1,renderOrder:12,P:Array.from({length:e},()=>({life:0}))})}add(e,t,n,s,r){let o=this.P[this.k++%this.n];Object.assign(o,{x:e.x,y:e.y,z:e.z,vx:t.x,vy:t.y,vz:t.z,size:n,life:s,age:0,kind:r,s:z()})}bubbles(e,t,n=.03,s=.004){for(let r=0;r<t;r++)this.add(se(e.x+z(-1,1)*n,e.y+z(-1,1)*n,e.z+z(-1,1)*n),se(z(-.04,.04),.1,z(-.04,.04)),s*z(.4,1.5),12,0)}silt(e,t,n=.05){for(let s=0;s<t;s++)this.add(se(e.x+z(-1,1)*n*.6,e.y+z(0,.5)*n,e.z+z(-1,1)*n*.6),se(z(-.03,.03),z(.005,.03),z(-.03,.03)),n*z(.6,1.2),z(3,6),1+z())}step(e){this.P.forEach((t,n)=>{if(t.life>0)if(t.age+=e,t.life-=e,t.kind<1){let s=Vh(.34,.12+t.size*26);t.vy+=(s-t.vy)*Ge(e,.12),t.x+=(t.vx+.03*nd(t.age*15+t.s*9))*e,t.z+=(t.vz+.03*dm(t.age*13+t.s*7))*e,t.y+=t.vy*e,t.y>-.004&&(t.life=0),this.a.setXYZW(n,t.x,t.y,t.z,t.size),this.b.setXY(n,0,1)}else{let s=pm(-e*1.3);t.vx*=s,t.vy*=s,t.vz*=s,t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e,this.a.setXYZW(n,t.x,t.y,t.z,t.size*(1+t.age*.5)),this.b.setXY(n,t.kind,Vh(1,t.age*5)*Vh(1,t.life/2)/(1+t.age*.45))}t.life<=0&&this.b.setXY(n,0,0)}),this.a.needsUpdate=this.b.needsUpdate=!0}};var{sin:kt,cos:hr,PI:ur,hypot:mb,max:Rn,min:Pi,exp:gm,abs:id,sqrt:qh,atan2:Xh,asin:gb}=Math,ll=new $t,Yi=se(),sd=se(),zn=se(),Hs=class{constructor(e){Object.assign(this,{L:.3,pos:se(),yaw:0,pitch:0,roll:0,v:0,w:0,phase:z(9),amp:.1,bend:0,lag:0,jaw:0,gill:0,pecP:z(9),pecA:.6,pecW:.6,fin:.8,tone:z(),seed:z(),dir:se(1,0,0),go:0,turn:1.6,tau:.22,accel:.5,stride:.62,breath:1,nose:0,burst:0,coast:0,drift:se(),jawT:0,gillT:0,finT:.8,push:se(),alarm:0,away:se(),top:.05,hidden:!1,glide:!1,age:z(20),rowing:0},e),this.r=this.r||this.L*.16,this.home=this.pos.clone(),this.t=0,this.wait=0}heading(e=Yi){return e.set(hr(this.yaw)*hr(this.pitch),kt(this.pitch),-kt(this.yaw)*hr(this.pitch))}toward(e){this.dir.copy(e).sub(this.pos);let t=this.dir.length();return t>1e-5&&this.dir.divideScalar(t),t}flee(e,t=1){this.alarm>.35||(this.alarm=t*z(.7,1.1),this.away.copy(this.pos).sub(e),this.away.y*=.5,this.away.x+=z(-.1,.1),this.pos.z>-1.1&&this.away.z>0&&(this.away.x=(this.away.x<0?-1:1)*Rn(id(this.away.x),this.away.z),this.away.z=0),this.away.normalize(),this.burst=z(.1,.22),this.lag=0)}step(e){this.age+=e,this.t+=e;let t=this.go,n=this.turn,s=this.tau,r=this.dir;this.alarm>0&&(this.alarm-=e,r=this.away,t=Rn(t,5.5*Pi(2.4,qh(.2/this.L))*tt(this.alarm,0,.5)+1),n=14,s=.05,this.finT=.1),this.burst>0&&(this.burst-=e,t=Rn(t,7*Pi(2.2,Rn(1,qh(.2/this.L)))));let o=this.heed,a=o&&this.m!=="strike"&&this.m!=="coil"&&this.m!=="hooked"?o.length():0;a>.06&&(t=Rn(t,Pi(1.7,.25+1.5*a)*Pi(1.6,qh(.4/this.L))));let h=this.heading(sd);this.L>.12?Xo(this.pos,h,-.38*this.L,.38*this.L,this.r,this.push,this.top):ei(this.pos,this.r,this.push,this.top),zn.copy(this.pos).addScaledVector(h,this.L*(.5+this.v/this.L*.35));let l=ei(zn,this.r*1.3,se(),this.top),d=Yi.copy(r).addScaledVector(l,9/Rn(this.L,.12)).addScaledVector(this.push,6/Rn(this.L,.12));a>.06&&d.addScaledVector(o,2.6),d.normalize();let u=Xh(-d.z,d.x),m=Ae(gb(Ae(d.y,-1,1)),-.95,.8)*Pi(1,.25+this.v/this.L)+this.nose,c=xi(u-this.yaw),v=this.v/this.L<.15,p=n*(v?.55:1),f=(Ae(c*(n>8?12:2.6),-p,p)-this.w)*Ge(e,s);this.w+=f,this.yaw+=this.w*e,this.pitch+=(m-this.pitch)*Ge(e,n>8?.08:.45),this.roll+=(Ae(-this.w*.16*Pi(1.5,this.v/this.L),-.5,.5)+(this.list||0)-this.roll)*Ge(e,.25);let x=t;this.glide&&this.alarm<=0&&(this.coast-=e,this.coast<-this.on&&(this.coast=z(.4,1.3),this.on=z(.35,.9)),x*=this.coast>0?.62:1.45),this.on??(this.on=.6),x*=Rn(.35,1-id(c)*.35);let _=x*this.L,A=_>this.v?t>4?.06:this.accel:t<.05?.55:.9,S=this.v;this.v+=(_-this.v)*Ge(e,A),this.pos.addScaledVector(this.heading(sd),this.v*e).addScaledVector(this.drift,e).addScaledVector(this.push,Pi(1,e*7));let R=this.v/this.L,b=Ae((this.v-S)/e/this.L*.5,-.3,1.6),M=this.glide&&this.coast>0&&this.alarm<=0,w=R/this.stride*(1-this.rowing*.6)+.35+(this.fan||0)*1.1,C=M?.1:(this.fan||0)+Ae(.1+R*.55+b*.8,.08,1.5)*(1-this.rowing*.75);this.phase+=2*ur*Pi(w,14)*e,this.amp+=(C-this.amp)*Ge(e,.1),this.bend+=(Ae(-this.w*(n>8?.16:.36),-1.15,1.15)-this.bend)*Ge(e,.06),this.lag+=(Ae(f/e*.035,-.9,.9)-this.lag)*Ge(e,.07);let P=1-tt(R,.3,1.3);this.pecP+=e*2*ur*de(.7,1.15+this.rowing*1.1,P)*(1+.3*kt(this.age*.7)),this.pecA+=(de(.06,.72+this.rowing*.35,P)-this.pecA)*Ge(e,.3),this.pecW+=(de(.1,.72,P)-this.pecW)*Ge(e,.3),this.fin+=(this.finT-this.fin)*Ge(e,.18);let O=this.age*2*ur*this.breath*(1+R*.15),F=.5+.5*kt(O);this.jaw+=(Rn(this.jawT,.045+.06*F)-this.jaw)*Ge(e,this.jawT>.3?.022:.07),this.gill+=(Rn(this.gillT,.25*(.5+.5*kt(O-1.3)))-this.gill)*Ge(e,.05)}write(e,t){ll.position.copy(this.pos),ll.rotation.set(this.roll,this.yaw,this.pitch,"YZX"),ll.scale.setScalar(this.hidden?0:this.L),ll.updateMatrix(),e.set(t,ll.matrix,[this.phase,this.amp,this.bend,this.lag],[this.jaw,this.gill,this.pecP,this.fin],[this.seed,this.pecA,this.pecW,this.tone])}mouth(e=se()){return this.heading(e).multiplyScalar(this.L*.4).add(this.pos)}};function cl(i,e,t,n,s=1){i.go=0;let r=i.seed*40,o=i.age;Yi.copy(t).sub(i.pos);let a=Yi.length();i.drift.lerp(Yi.multiplyScalar(Pi(.5,.05/Rn(a,.02))).add(sd.set(kt(o*.37+r)*.01,kt(o*.52+r*2)*.008,hr(o*.31+r)*.01).multiplyScalar(s)),Ge(e,.8)),a>i.L*.8?(i.toward(t),i.go=.35):n!==void 0&&i.dir.set(hr(n+.22*kt(o*.21+r)),.04*kt(o*.3+r),-kt(n+.22*kt(o*.21+r)))}var rd=[[-1.35,-1.02,-2.35,-.15],[.95,-1.42,-2.55,2.9],[-.55,-1.38,-2.75,.2],[2,-.72,-2.55,2.75],[-2.25,-.75,-2.9,-.2],[.35,-1.55,-2.2,3.3],[-.95,-.62,-1.75,-.35]],vb=[[.62,-1.78,-2.45,2.9],[.15,-1.72,-2.75,.3],[-.75,-1.74,-2.55,-.1],[1.35,-1.66,-2.75,2.7],[-1.45,-1.72,-2.9,.2]],mm=i=>i.act<.4?vb:rd,Yr=class extends Hs{constructor(e,t){super({L:e,pos:se(...rd[t*3%7]),turn:1.5,breath:.75,tone:.35+.3*z(),r:e*.15}),this.i=t,this.spot=rd[t*3%7],this.mood("hold",z(6,18)),this.hunger=z(.3,1)}mood(e,t=9){this.m=e,this.T=t,this.t=0,this.jawT=this.gillT=0,this.nose=0,this.finT=.85}settle(e){let t=mm(e);this.spot=t[(this.i*2+1)%t.length],this.pos.set(this.spot[0],this.spot[1],this.spot[2]),this.yaw=this.spot[3],this.v=0,this.hunger=z(.1,.6)*e.act,this.mood("hold",z(6,18)/e.act)}think(e,t){this.hunger=Pi(1.3,this.hunger+e/650*t.act**1.5*(1+.5*t.gloom));let n=t.bass.find(s=>s!==this&&!s.guards&&s.L>this.L*1.12&&s.pos.distanceTo(this.pos)<s.L*1.05&&s.m!=="strike");switch(n&&this.m!=="give"&&(this.away.copy(this.pos).sub(n.pos),this.mood("give",z(1.4,2.4))),this.m!=="hold"&&this.drift.multiplyScalar(gm(-e*3)),this.m){case"hold":{cl(this,e,zn.set(this.spot[0],this.spot[1],this.spot[2]),this.spot[3],1),this.finT=.8+.2*kt(this.age*.4);let s=this.hunger>.55&&t.dark<.8&&t.prey(this,this.L*3.4);if(s&&z()<e*.6){this.prey=s,this.mood("stalk",8);break}if(this.t>this.T){let r=z();r<.16?this.mood("yawn",1.9):r<.3&&this.pos.z>-3?this.mood("look",t.close&&t.act<.4?z(20,30):z(5,9)):this.move(t)}break}case"yawn":{cl(this,e,this.pos,void 0);let s=kt(ur*Ae(this.t/this.T,0,1))**1.6;this.jawT=s*.95,this.gillT=s*.9,this.nose=.1*s,this.finT=.6+.4*s,this.t>this.T&&this.mood("hold",z(10,25));break}case"look":{zn.set(.1*kt(this.seed*9),-1.12+.1*kt(this.age*.5),-.62-this.L*.5);let s=this.toward(zn);this.go=s>.25?.55:.02,s<.25&&(this.dir.set(-this.pos.x,.02,.6-this.pos.z).normalize(),cl(this,e,zn)),this.t>this.T&&this.move(t);break}case"move":{let s=this.toward(this.way[0]);this.go=this.pace*(.85+.15*kt(this.age*.8)),this.finT=.45,s<this.L*.7&&(this.way.shift(),this.way.length||this.mood("hold",z(14,40)/t.act));let r=this.hunger>.8&&t.dark<.8&&t.prey(this,this.L*2.6);r&&z()<e*.8&&(this.prey=r,this.mood("stalk",7)),this.t>40&&this.mood("hold",12);break}case"stalk":{if(!this.prey||this.prey.hidden||this.t>this.T){this.hunger-=.3,this.move(t);break}let s=this.toward(this.prey.pos);this.finT=.12,this.go=s>this.L*1.5?.75:.32,this.nose=0,s<this.L*(.95+.25*this.seed)&&id(xi(Xh(-this.dir.z,this.dir.x)-this.yaw))<.5&&this.mood("coil",.16);break}case"coil":{this.toward(this.prey.pos),this.go=0,this.finT=0,this.lag=de(this.lag,this.seed>.5?1.2:-1.2,Ge(e,.05)),this.t>this.T&&(this.aim=this.prey.pos.clone(),this.mood("strike",.42));break}case"strike":{this.finT=0,this.t<.16&&this.aim.lerp(this.prey.pos,.3),this.toward(this.aim),this.t<.2&&(this.burst=.05);let s=this.mouth(),r=s.distanceTo(this.prey.pos);this.jawT=r<this.L*.55&&!this.bit||this.t>.1&&this.t<.24?1:0,this.gillT=this.t>.16&&this.t<.36?1:0,!this.bit&&this.prey.near&&t.scare(this.pos,this.L*2.2,this),!this.bit&&r<this.L*.24&&(this.bit=!0,z()<.45&&t.eat(this.prey,this),this.hunger=z(0,.3),s.y>-.09&&(rn(s.x,s.z,1.6),t.fx.bubbles(s,14,.05))),this.t>this.T&&(this.bit=!1,this.mood("swallow",2.2));break}case"swallow":{this.go=.25,this.dir.y*=.9;let s=this.t;this.jawT=s<1.4?.32*Rn(0,kt(s*9)):0,this.gillT=this.jawT*1.6,this.t>this.T&&(this.hunger>.5?this.mood("hold",8):this.move(t));break}case"give":{this.dir.copy(this.away).normalize(),this.dir.y*=.3,this.go=1.3*(1-this.t/this.T)+.3,this.finT=.2,this.t>this.T&&this.move(t);break}}}move(e){let t=mm(e).filter(a=>a!==this.spot&&!e.bass.some(h=>h!==this&&h.spot===a)),n=e.room.who(this,["loon","beaver"],3),s=n&&t.filter(a=>mb(a[0]-n.pos.x,a[2]-n.pos.z)>1.3);s?.length&&(t=s),this.spot=Xr(t),this.pace=z(.35,.75)*de(.42,1,e.act);let r=se(this.spot[0],this.spot[1],this.spot[2]),o=this.pos;if(this.way=[],e.act<.4)return e.close&&z()<.35&&this.way.push(se(z(-.7,.7),z(-.75,-.5),z(-1.3,-1))),this.way.push(r),this.mood("move");if(z()<.5)this.way.push(se(z(-.9,.9),z(-1.3,-.8),z(-1.2,-1.9)));else if(z()<.4){let a=z()<.5?-1:1;this.way.push(se(a*z(2.6,3.4),z(-1.2,-.7),z(-1.8,-3)))}o.x*r.x<0&&this.way.push(se((o.x+r.x)/2,-1,-2-.4*z())),this.way.push(r),this.mood("move")}},Yh=class extends Yr{constructor(e,t,n){super(e,t),this.brood=n,this.spot=null,this.pos.copy(n.at).add(se(.4,-.05,.1)),this.ph=z(6),this.side=1,this.rest=6,this.mood("guard")}get guards(){return this.family}back(e){this.mood("guard"),this.calm=z(7,18),this.ph=Xh((this.pos.z-e.z)/.3,(this.pos.x-e.x)/.38)}settle(e){if(!this.family)return super.settle(e);this.pos.copy(this.brood.at).add(se(.3,.02,.08)),this.v=0,this.mood("guard")}think(e,t){if(this.fan=0,!this.family)return super.think(e,t);let n=this.family==="nest",s=this.brood.at;if(this.drift.multiplyScalar(gm(-e*2)),this.rest-=e,this.m!=="charge"&&(this.calm=(this.calm??5)-e,this.calm<0)){let o=(h,l)=>!h.hidden&&h.pos.distanceTo(s)<l,a=t.bass.find(h=>h!==this&&o(h,.72))||t.perch.fish.find(h=>o(h,.55))||[t.sunfish,t.turtle].find(h=>o(h,.55));a&&(this.foe=a,this.mood("charge",1.3))}if(this.m==="charge"){let o=this.toward(this.foe.pos);if(this.go=4.2,this.finT=1,this.gillT=.75,this.jawT=o<this.L?.35:0,this.brood.panic=Rn(this.brood.panic,.8),o<this.L*.75){let a=this.foe;a instanceof Yr&&(a.away.copy(a.pos).sub(this.pos),a.mood("give",2.4)),a.flee?.(this.pos,.8),t.perch.fish.includes(a)&&t.perch.scare(this.pos,.5),this.back(s)}else(this.t>this.T||this.pos.distanceTo(s)>1.15)&&this.back(s);return}this.rest<-z(6,30)&&(this.rest=z(5,14)),z()<e*.04&&(this.side*=-1),this.rest<0&&(this.ph+=e*.42*this.side),zn.set(s.x+.38*hr(this.ph),s.y-.05+.06*kt(this.age*.3),s.z+.3*kt(this.ph)),zn.y=Rn(zn.y,rt(zn.x,zn.z)+this.L*.24),n&&(zn.set(s.x+.13*hr(this.ph),s.y+.06+.02*kt(this.age*.4),s.z+.11*kt(this.ph)),this.finT=1,this.nose=-.1,this.fan=this.rest>0?.55+.25*kt(this.age*.6):.1);let r=zn.distanceTo(this.pos);this.finT=.95,this.rest>0&&r<.3?cl(this,e,zn,Xh(-(this.pos.z-s.z),this.pos.x-s.x)+1.1*this.side,.8):(this.toward(zn),this.go=Ae(r*2.6,.18,1.6))}},hl=class{constructor(e,t,n){Object.assign(this,{sep:1,align:1,hold:1,speed:1.1,feed:.02,spread:.5},n),this.fish=Array.from({length:e},(s,r)=>t(r)),this.at=this.fish[0].pos.clone(),this.goal=this.at.clone(),this.t=0,this.panic=0,this.way=[]}step(e,t){if(this.off)return;this.base??(this.base=this.speed),this.speed=this.base*de(.4,1,t.act),this.t+=e,this.panic=Rn(0,this.panic-e*.35),this.brain(e,t,this);let n=this.fish,s=this.mid??(this.mid=se()),r=se();s.set(0,0,0);let o=0;for(let h of n)!h.hidden&&h.pos.distanceTo(this.goal)<2.2&&(s.add(h.pos),o++);o||(s.copy(this.goal),o=1),s.divideScalar(o),this.at.copy(s);let a=t.room.around(this.at,this.spread*2.2+1);n.forEach((h,l)=>{if(h.hidden){if(h.out)return;if((h.gone-=e)<0){let g=Ae(this.goal.z,-3.2,-1.8),f=(this.goal.x<0?-1:1)*t.edge(g,.35);h.hidden=!1,h.pos.set(f,this.goal.y,g),h.v=0,h.busy=0,h.yaw=f>0?ur:0}return}let d=se(),u=se(),m=0,c=h.L*3.2;for(let g of n){if(g===h||g.hidden)continue;let f=h.pos.x-g.pos.x,x=h.pos.y-g.pos.y,_=h.pos.z-g.pos.z,y=qh(f*f+x*x*1.6+_*_);if(y<c){let A=h.L*1.15*this.sep*(1-.4*this.panic);if(y<A){let S=(A-y)/A/Rn(y,.01);d.x+=f*S,d.y+=x*S,d.z+=_*S}g.heading(Yi),u.add(Yi),m++}}let v=zn.set(kt(h.seed*50+this.t*.11),.45*kt(h.seed*90+this.t*.13),hr(h.seed*70+this.t*.09)).multiplyScalar(this.spread*(1-.55*this.panic)*(.5+h.seed*.5));r.copy(this.goal).add(v).sub(h.pos);let p=r.length();if(r.normalize(),h.act?.(e,t,this),h.busy>0){h.busy-=e,h.step(e);return}if(h.dir.copy(r).multiplyScalar(this.hold*Pi(1.2,p/this.spread*.8)).addScaledVector(d,2.2),m&&h.dir.addScaledVector(u,this.align*.9/m),h.dir.y*=.3,h.heading(Yi),h.dir.addScaledVector(Yi,.55),h.dir.normalize(),h.go=this.speed*(1+this.panic*1.6)*Ae(.55+p/this.spread*.5,.5,1.7)*(.88+.24*h.seed),h.finT=this.panic>.3?.15:.45+.3*kt(h.age*.3+h.seed*9),h.jawT=0,h.nose=0,a.length){let g=t.room.part(h,a,e);g>.04&&(h.go*=1+g,h.snap=0,g>.5&&(h.finT=.15,this.panic=Rn(this.panic,.35*g)))}z()<e*this.feed*t.act&&(h.snap=.01),h.snap&&(h.snap+=e,h.dir.y+=h.up??(h.up=z(-.5,.9)),h.go*=1.35,h.jawT=h.snap>.3&&h.snap<.4?.8:0,h.gillT=h.snap>.38&&h.snap<.5?.7:0,h.snap>.6&&(h.snap=0,h.up=void 0)),h.step(e)})}scare(e,t){if(this.off)return;let n=!1;for(let s of this.fish)!s.hidden&&s.pos.distanceTo(e)<t+s.L&&(s.flee(e),n=!0);return n&&(this.panic=1),n}},vm=(i,e)=>function(t,n,s){s.way.length||(s.way=i().map(a=>se(...a)),s.goal.copy(s.at));let r=s.way[0],o=Yi.copy(r).sub(s.goal).length();s.goal.addScaledVector(Yi.normalize(),Pi(o,s.speed*s.fish[0].L*(1+s.panic*1.5)*t*(s.goal.distanceTo(s.at)>.9?.3:1.05))),o<(e||.25)&&s.way.shift()},$h=class extends Hs{constructor(e){super({L:e,pos:se(7,-1,-3),turn:2.2,breath:1.1,rowing:1,r:e*.24,away1:z(3600,10800),m:"out"})}call(){this.m==="out"&&(this.away1=0)}think(e,t){if(this.m==="out"){if(this.pos.set(7,-1,-3),this.go=0,t.here.sunfish&&(this.away1-=e)<0){let n=this.s=z()<.5?-1:1;this.pos.set(n*t.edge(-1.8,.3),-1.1,-1.8),this.yaw=n>0?ur:0,this.way=[se(n*.85,-1.15,-1.7),se(-.2*n,-1,-1.25),se(-.55,-1.25,-1.6),se(.45,-1.35,-1.5),se(-.75,-.8,-1.6),se(-n*t.edge(-2,.5),-1,-2)],this.m="go"}return}if(this.finT=.95,this.m==="go"){let n=this.toward(this.way[0]);this.go=1,n<.1&&(this.way.shift(),this.t=0,this.way.length?(this.m="pick",this.T=z(5,11),this.at=this.pos.clone(),this.face=z(-ur,ur)):(this.m="out",this.away1=z(5400,14400)))}else{cl(this,e,this.at,this.face,1.2);let n=this.t%3.4;n>2.6?(this.go=.5,this.jawT=n>2.95&&n<3.08?.9:0,this.gillT=n>3.05&&n<3.2?.8:0):this.jawT=this.gillT=0,this.t>this.T&&(this.m="go")}}};var{sin:dn,cos:xs,PI:$i,max:xm,min:ul,abs:ym,atan2:xb,asin:yb,hypot:_b}=Math,ys=se(),Yo=se(),fl=se(),ti=24,yi=-.82,$o=.44;function _m(i){let e=Array.from({length:ti},(Y,Se)=>se(de(yi,$o,Se/(ti-1)),0,0)),t=Array.from({length:ti},()=>new Ne),n={uP:{value:e},uA:{value:t},uAir:{value:1},uPh:{value:new Ne}},s=`uniform vec3 uP[${ti}];uniform vec2 uA[${ti}];`,r=`
    float k=clamp((q.x-(${yi}))/${($o-yi).toFixed(3)},0.,1.)*${(ti-1).toFixed(1)};int i=int(min(k,${(ti-2).toFixed(1)}));float w=k-float(i);
    vec2 a=mix(uA[i],uA[i+1],w);vec2 c=cos(a),s=sin(a);vec3 e=vec3(-q.y*s.x,q.y*c.x,q.z);e=vec3(e.x*c.y+e.z*s.y,e.y,-e.x*s.y+e.z*c.y)+mix(uP[i],uP[i+1],w);
    vec3 m=vec3(n.x*c.x-n.y*s.x,n.x*s.x+n.y*c.x,n.z);m=vec3(m.x*c.y+m.z*s.y,m.y,-m.x*s.y+m.z*c.y);P=(M*vec4(e,1.)).xyz;N=mat3(M)*m;`,o=new lt,a=new lt,h=new lt;a.add(h),o.add(a);let l=It+`uniform float uAir;varying vec3 vT;
    float kk(float f,float fw){return clamp(1.5-fw*f*1.25,0.,1.);}
    // Hair height at a point of the skin (metres along and across the hair), 0.5 where a pixel holds many hairs
    float hairs(float lay,float rg,float sg,float fw){float a=vn(vec3(lay*36.,rg*190.,sg)),b=vn(vec3(lay*58.,rg*520.,sg+3.)),c=vn(vec3(lay*90.,rg*1250.,sg+9.));
      return .5+(a-.5)*.42*kk(190.,fw)+(b-.5)*.62*kk(520.,fw)+(c-.5)*.60*kk(1250.,fw);}`,d=`vec3 T1=normalize(vT+N*(.10+.30*(hair-.5))),T2=normalize(vT-N*(.12+.30*(hair-.5)));float th1=dot(T1,H1),th2=dot(T2,H1);
      vec3 S1=sunAt(vW)*max(dot(N,uSun)+.25,0.),K1=uSkyCol*down(vW.y)*skyVis(vW);float up=pow(max(N.y,0.),2.);
      float ax=dot(vT,normalize(V+vec3(0.,1.,0.))),k1=pow(1.-min(th1*th1,1.),42.),k2=pow(1.-min(th2*th2,1.),11.),k3=pow(1.-min(ax*ax,1.),9.);
      c+=vX.x*ao*(S1*(k1*.035+k2*.32*alb)+K1*up*k3*(.030+.030*uAir+.50*alb));`,u=14,m=ni([[-.5,0,.02,.018,.034],[-.468,.002,.034,.032,.048],[-.425,.005,.06,.056,.078],[-.37,.008,.086,.08,.106],[-.3,.009,.107,.1,.128],[-.21,.008,.12,.114,.138],[-.11,.005,.122,.12,.138],[-.01,.001,.115,.119,.129],[.08,-.002,.102,.11,.116],[.15,-.003,.089,.099,.103],[.21,0,.081,.09,.096],[.26,.004,.077,.085,.092],[.3,.003,.071,.08,.085],[.335,-.002,.06,.072,.072],[.365,-.008,.048,.064,.059],[.385,-.012,.041,.057,.051],[.398,-.014,.034,.049,.044],[.405,-.016,.023,.036,.032],[.4085,-.017,.011,.019,.017],[.4095,-.0175,3e-4,3e-4,3e-4]],60,8,.94);{let Y=m.attributes.position,Se=m.attributes.normal,pe=[[-.275,-.04,.105,.105,.07,.06,.021],[-.165,-.07,.11,.03,.06,.05,-.007],[.085,-.05,.095,.06,.06,.05,.01],[.165,.07,.03,.035,.05,.09,-.007],[.285,-.036,.075,.042,.042,.04,.012],[.332,.042,.042,.02,.014,.022,.005],[.343,.024,.062,.012,.01,.02,-.0045],[.374,.022,.045,.024,.018,.02,-.007],[.396,-.022,.032,.016,.018,.022,.006],[.402,-.04,0,.014,.02,.006,-.005],[.38,-.066,0,.024,.016,.03,-.005]];for(let Me=0;Me<Y.count;Me++){let We=Y.getX(Me),Te=Y.getY(Me),N=ym(Y.getZ(Me)),E=0;for(let[j,T,D,H,q,Q,ce]of pe)E+=ce*Math.exp(-(((We-j)/H)**2+((Te-T)/q)**2+((N-D)/Q)**2));Y.setXYZ(Me,We+Se.getX(Me)*E,Te+Se.getY(Me)*E,Y.getZ(Me)+Se.getZ(Me)*E)}m.computeVertexNormals()}let c=(Y,Se)=>{let pe=m.attributes.position,Me=se(),We=9;for(let Te=0;Te<pe.count;Te++)if(pe.getZ(Te)>0){let N=(pe.getX(Te)-Y)**2+(pe.getY(Te)-Se)**2;N<We&&(We=N,Me.set(pe.getX(Te),pe.getY(Te),pe.getZ(Te)))}return Me},v=(Y,Se)=>Fn(Y,"sh",1,Array.from({length:Se},(pe,Me)=>1-Me/(Se-1))),p=Y=>{let Se=new dt;for(let pe=0;pe<Y.count;pe++)Y.setMatrixAt(pe,Se);return Y.frustumCulled=!1,Y};v(m,u);let g=p(new fi(m,Ze({uniforms:n,a2c:!0,side:Wi,vd:s+"uniform vec2 uPh;varying vec3 vT;attribute float sh;",fd:l,v:`vec3 q=p;float len=mix(.0125,.0030,smoothstep(.19,.35,p.x))*smoothstep(-.505,-.43,p.x)*mix(1.,1.35,smoothstep(.5,.9,uv.y));
      float roll=smoothstep(-.44,-.28,p.x)*smoothstep(.22,.02,p.x)*uPh.y,wv=p.x*30.+uPh.x;q+=n*(len*sh+roll*sin(wv));q+=(vec3(-1.,0.,0.)+n*n.x)*len*sh*2.2;n=normalize(n-vec3(roll*30.*cos(wv),0.,0.));
      ${r}vX=vec4(sh,len,0.,0.);vec3 t0=vec3(-1.,-.22*(1.-abs(n.y)),0.);vec3 t2=vec3(t0.x*c.x-t0.y*s.x,t0.x*s.x+t0.y*c.x,0.);t2=vec3(t2.x*c.y,t2.y,-t2.x*s.y);vT=normalize(mat3(M)*t2);`,f:`float sg=vL.z<0.?7.:0.,sh=vX.x,ring=vUv.y*.40,fw=fwidth(ring),lay=vL.x+sh*vX.y*1.6,mid=sin(vUv.y*PI);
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
      N=bump(N,vW,.0012*hair+.0013*lock_,1.);gl=.08;ao=mix(.52,1.,sh);sil=(.015+.075*uAir)*(1.-.7*face)*smoothstep(.2,.9,hair*.5+lock_*.5);vec3 H1=normalize(uSun+V);`,post:d}),u));a.add(g);let f=new Ue(ni([[-.812,0,.0012,.0012,.006],[-.8,0,.0035,.0035,.034],[-.765,0,.0055,.0055,.056],[-.7,0,.008,.0075,.066],[-.63,0,.0105,.0095,.063],[-.565,0,.014,.012,.053],[-.515,0,.018,.0155,.042],[-.47,0,.024,.021,.038]],48,8,.8),Ze({uniforms:n,bulk:2,vd:s,v:`vec3 q=p;${r}`,fd:It,f:`vec2 h=vec2(vL.x*165.,vL.z*205.);h.y+=.5*mod(floor(h.x),2.);vec2 ce=fract(h)-.5;float fa=clamp(1.3-1.1*max(fwidth(h.x),fwidth(h.y)),0.,1.),sc=mix(.7,smoothstep(.54,.32,max(abs(ce.x),abs(ce.y)*1.05)),fa);
      float n=fbm(vL*38.);alb=mix(vec3(.026,.023,.021),vec3(.052,.046,.041),sc)*(.65+.7*n);alb=mix(alb,vec3(.080,.047,.026),smoothstep(-.540,-.485,vL.x+.020*fbm(vec3(vL.x*50.,vL.z*260.,vL.y*90.))));N=bump(N,vW,.0010*sc*fa+.0022*n,1.);gl=.50;`}));a.add(f);let x=.28,_=(Y,Se,pe,Me)=>(Y.position.set(Se-x,pe,Me),h.add(Y),Y),y=(Y,Se,pe,Me,We,Te,N)=>{let E=_(new Ue(new ls(.5,20,14),Y),Se,pe,Me);return E.scale.set(We,Te,N),E},A=Jo("vec3(.020,.010,.005)","r-.80"),S=Ze({bulk:2,fd:It,f:"float n=fbm(vL*26.),w=vn(vL*34.);alb=vec3(.020,.017,.016)*(.7+.7*n);N=bump(N,vW,.0007*w,1.);gl=.75;"}),R=Ze({f:"alb=vec3(.003);gl=.2;"}),b=Ze({f:"alb=vec3(.10,.085,.07);gl=.4;"}),M=Ze({fd:It,f:"float h=vn(vL*vec3(24.,9.,24.));alb=mix(vec3(.030,.020,.015),vec3(.075,.045,.026),h)*smoothstep(-.15,.5,vL.y+.35);N=bump(N,vW,.0012*h,1.);gl=.12;"});y(S,.401,.004,0,.03,.028,.036),y(S,.4075,-.008,0,.013,.024,.015);for(let Y of[-1,1]){y(S,.403,0,Y*.0135,.023,.022,.02),y(R,.4128,5e-4,Y*.0125,.008,.007,.0085);let Se=c(.34,.0245),pe=_(Ko(.0084,A),.34,.0245,Y*(Se.z-.0018));pe.rotation.y=Y<0?$i-.4:.4;let Me=c(.268,.066),We=_(new Ue(new ls(.5,22,14),M),.264,Me.y+.003,Y*(Me.z+.001));We.scale.set(.031,.037,.013),We.rotation.set(Y*.5,Y*-.6,.4);for(let N=0;N<9;N++){let E=N%3,j=N/3|0,T=c(.392-.006*j,-.018-.008*E),D=new zt(3,8,4,q=>de(95e-5,3e-4,q),b),H=.04+.012*j;D.pts[0].set(T.x-x,T.y,Y*(T.z-.001)),D.pts[1].set(T.x-x-H*.35,T.y-.004-.004*E,Y*(T.z+H*.55)),D.pts[2].set(T.x-x-H*1.05,T.y-.01-.01*E,Y*(T.z+H*.85)),D.update(),h.add(D)}let Te=y(Ze({f:"alb=mix(vec3(.46,.17,.030),vec3(.60,.33,.10),smoothstep(-.4,.4,vL.y));gl=.6;"}),.3985,-.048,Y*.0036,.006,.019,.0068);Te.rotation.z=-.1}let w=(Y,Se,pe,Me,We)=>{let Te=new zt(Y,Se,20,pe,null);v(Te.geometry,7);let N={uK:{value:se(Me,We[0],We[1])}},E=p(new fi(Te.geometry,Ze({uniforms:{...n,...N},a2c:!0,vd:"uniform vec3 uK;varying vec3 vT;attribute float sh;",fd:l+"uniform vec3 uK;",v:"float len=uK.x*mix(1.,.25,uv.y);P=(M*vec4(p+n*len*sh,1.)).xyz;vX=vec4(sh,len,0.,0.);vT=normalize(cross(N,vec3(0.,0.,1.))+vec3(-.2,-.3,0.));",f:`float sh=vX.x,ring=vUv.x*uK.z,fw=min(fwidth(ring),.02),lay=vUv.y*uK.y+sh*vX.y*1.4,hair=hairs(lay,ring+.004*vn(vec3(lay*20.,ring*60.,1.)),2.,fw);alpha=sh<.01?1.:smoothstep(-.10,.13,(hair-.5)*1.5+.56-sh*.86);if(alpha<.04)discard;
        alb=mix(vec3(.040,.025,.016),mix(vec3(.092,.054,.030),vec3(.036,.026,.021),smoothstep(.45,.95,vUv.y)),smoothstep(.05,.85,sh))*(.80+.42*hair);N=bump(N,vW,.0010*hair,1.);gl=.10;ao=mix(.55,1.,sh);vec3 H1=normalize(uSun+V);`,post:d}),7));return o.add(E),Te},C=Ze({bulk:2,fd:It,f:"float n=fbm(vW*0.+vL*vec3(150.,150.,150.)),w=sin(vL.x*900.)*clamp(1.4-fwidth(vL.x)*700.,0.,1.);alb=vec3(.030,.024,.021)*(.65+.8*n);N=bump(N,vW,.0005*n+.00016*w,1.);gl=.42;"}),P=Ze({f:"float k=abs(fract(vUv.x+.5)-.5);alb=mix(vec3(.030,.024,.021),vec3(.052,.040,.034),smoothstep(.1,.4,k));tr=vec3(.050,.026,.016)*smoothstep(.12,.4,k);gl=.35;"}),O=(Y,Se,pe,Me,We,Te,N)=>{let E=[],j=new lt,T=H=>Y*(1-.13*H*H)*(H<-.6?.9:1);for(let H=0;H<5;H++){let q=H/2-1,Q=q*Se,ce=T(q),me=new zt(6,22,10,ee=>ee<.86?de(Me,Me*.66,ee/.86)*(1+.13*dn(ee*20)):Me*.5*(1-(ee-.86)/.14)+4e-4,null,.92);me.pts.forEach((ee,be)=>{let Re=be/5*(1+We);ee.set(xs(Q)*ce*Re,-pe*Y*Re*Re+(Re<.95?Me*.35:0),dn(Q)*ce*Re)}),me.update(),E.push(me.geometry)}let D=ni(N.map(([H,q,Q,ce,me])=>[H*Y,q*Y,Q*Y,ce*Y,me*Y]),20,4);return j.toes=new Ue(Kn([...E,D]),C),j.web=new Ue($r(5,Y*.97,Se,pe,Te),P),j.add(j.toes,j.web),o.add(j),j},F=[-1,1].map(Y=>({s:Y,leg:w(4,18,Se=>de(.05,.0165,tt(Se,0,.8)),.007,[.18,.15]),foot:O(.158,.48,.12,.0098,.1,.13,[[-.1,.02,.02,.02,.03],[-.05,.02,.085,.075,.095],[.08,.02,.085,.07,.125],[.26,.01,.06,.05,.15],[.42,-.01,.03,.03,.12],[.5,-.02,.008,.008,.06]])})),V=[-1,1].map(Y=>({s:Y,leg:w(4,16,Se=>de(.026,.0115,tt(Se,0,.85)),.006,[.12,.1]),foot:O(.043,.55,.62,.004,.26,.7,[[-.16,.02,.04,.04,.06],[-.08,.02,.15,.14,.19],[.12,0,.14,.12,.25],[.34,-.06,.1,.09,.22],[.44,-.1,.02,.02,.1]])})),B=new lt,X=Ze({fd:It,f:"float n=fbm(vec3(vUv.x*5.,vL.x*60.,vL.z*60.));alb=mix(vec3(.075,.062,.045),vec3(.17,.15,.115),n);float cut_=smoothstep(.030,.018,vUv.y)*step(.5,vX.x+1.);alb=mix(alb,vec3(.52,.40,.22),cut_);N=bump(N,vW,.0016*n,1.);gl=.15;"}),k=Ze({f:"alb=vec3(.060,.040,.028);gl=.2;"}),re=new zt(6,60,12,Y=>de(.0125,.0035,Y)*(Y<.03?de(.35,1,Y/.03):1),X);[[0,0,0],[-.17,.01,.028],[-.35,-.004,.044],[-.53,.02,.078],[-.72,.03,.088],[-.92,.062,.12]].forEach((Y,Se)=>re.pts[Se].set(...Y)),re.update(),B.add(re);let J=[];for(let Y=0;Y<9;Y++){let Se=.3+.075*Y,pe=Y*2.4,Me=re.curve.getPoint(Se,se()),We=de(.26,.12,(Se-.3)/.7),Te=new zt(3,14,6,E=>de(.003,.0011,E),k),N=se(-.8,.5*dn(pe)+.12,.5*xs(pe)).normalize();Te.pts[0].copy(Me),Te.pts[1].copy(Me).addScaledVector(N,We*.5).add(se(-.02,.01,0)),Te.pts[2].copy(Me).addScaledVector(N,We).add(se(-.05,.012,0)),Te.update(),B.add(Te);for(let E=0;E<5;E++){let j=new Zt(1,1,6,4),T=j.attributes.position,D=z(.04,.062);for(let q=0;q<T.count;q++){let Q=T.getX(q)+.5,ce=T.getY(q)*2,me=.36*D*Math.pow(dn($i*ul(1,.04+Q*.95)),.72);T.setXYZ(q,Q*D,.1*D*ce*ce-.16*D*Q*Q,ce*me)}let H=new dt().makeRotationFromEuler(new yn(z(-.7,.7),$i+z(-1,1),z(-.4,.4),"YZX")).setPosition(Te.curve.getPoint(.28+.18*E,se()));j.applyMatrix4(H),j.computeVertexNormals(),J.push(j)}}let $={uLeaf:{value:se(.05,.092,.018)}},ne=new Ue(Kn(J),Ze({uniforms:$,fd:"uniform vec3 uLeaf;",vd:"",v:"vec3 q=p;q.y+=.006*sin(uTime*5.+p.x*30.);P=(M*vec4(q,1.)).xyz;",f:"float r=abs(vUv.y-.5);alb=uLeaf*(.75+.5*fbm(vL*60.));alb=mix(alb,uLeaf*1.7,smoothstep(.05,.01,r)*.5);tr=uLeaf*.55;gl=.25;"}));B.add(ne),B.position.set(.386-x,-.046,0),h.add(B),B.visible=!1;let ae=new zt(6,48,16,Y=>(.0165+.0016*dn(Y*31)+.0012*dn(Y*53+1))*(Y<.08?.45+.55*Math.sqrt(Y/.08):Y>.88?.25+.75*Math.sqrt((1-Y)/.12):1),Ze({fd:It,f:"vec2 h=vec2(vUv.x*5.,vUv.y*11.);h.x+=.5*mod(floor(h.y),2.);float n=fbm(vL*55.),d=length((fract(h)-.5)*vec2(1.,1.5))+.25*(n-.5),sc=smoothstep(.30,.20,d);alb=mix(vec3(.095,.062,.034),vec3(.045,.030,.018),sc)*(.55+.9*n);N=bump(N,vW,.0022*n-.0016*sc,1.);gl=.15;"}));[[.01,-.004,-.115],[.012,.002,-.06],[0,0,0],[-.008,-.007,.055],[-.004,-.002,.105],[-.022,.01,.15]].forEach((Y,Se)=>ae.pts[Se].set(...Y));for(let Y=0;Y<11;Y++){let Se=ae.curve.getPoint(.1+.078*Y,se()),pe=z(.035,.085),Me=new zt(4,10,5,Te=>de(.0013,4e-4,Te),k),We=z(-.7,.7);Me.pts.forEach((Te,N)=>Te.set(Se.x-pe*N/3*.8,Se.y-.012-pe*(N/3)**1.4*.55,Se.z+We*pe*N/3)),Me.update(),ae.add(Me)}ae.update(),ae.position.set(.398-x,-.046,0),h.add(ae),ae.visible=!1,wn(o,0,1),g.layers.enable(2),f.layers.enable(2),o.visible=!1;let L={L:.55,group:o,hidden:!0,pos:se(9,-1,-3),yaw:0,pitch:0,roll:0,v:0,w:0,pv:0,m:"away",t:0,stroke:0,air:1,plan:[],n:0,hp:0,hy:0,wag:0,tp:0,tw:0,arch:0,dig:0,top:0,fold:1,kick:0,scareT:0,rear:{L:.5,pos:se(0,50,0),hidden:!0}},he={cross:Y=>[["swim",se(Y*.75,-1.1,-1.72)],["swim",se(-Y*.1,-1.32,-1.58)],["swim",se(-Y*.9,-1.02,-1.85)]],carry:Y=>[["swim",se(Y*.7,-.92,-1.8)],["swim",se(-Y*.25,-1.06,-1.62)],["swim",se(-Y*1,-1.12,-1.95)]],dig:Y=>{let Se=i.here.nest?.85:Y*.42;return[["swim",se(Se+Y*.8,-1.35,-2.45)],["swim",se(Se,0,-2.72)],["dig",z(7,10)],["swim",se(Se-Y*.95,-1.15,-1.95)]]},surface:Y=>[["float",se(Y*.3,0,-1.72)],["dive"],["swim",se(-Y*.5,-1.05,-1.72)]],slap:Y=>[["float",se(Y*.22,0,-1.78)],["slap"],["swim",se(-Y*.45,-1.1,-1.8)]]},G=()=>i.iced?{carry:.6,cross:.25,dig:.15}:i.autumn?{carry:.6,surface:.15,dig:.15,cross:.1}:{surface:.3,dig:.3,cross:.25,carry:.11,slap:.04},K=()=>{let Y=Math.random();for(let[Se,pe]of Object.entries(G()))if((Y-=pe)<0)return Se;return"cross"},te=()=>{let Y=L.plan.shift();if(L.t=0,!Y){L.m="leave";return}L.m=Y[0],Y[1]?.isVector3?L.to=Y[1]:L.T=Y[1]},ve=Y=>{let Se=i.loon,pe=L.due?L.s:Y==="dig"&&i.here.nest?1:Se.hidden?Math.random()<.5?1:-1:Se.pos.x>0?-1:1,Me=he[Y](pe),We=Me[0][1].z-.12,Te=Me[0][0]==="float";return L.s=pe,!Se.hidden&&(Se.m!=="leave"||xs(Se.yaw)*pe>-.2||_b(Se.pos.x-pe*i.edge(We,.55),Se.pos.z-We)<2.6)?(Se.makeWay(pe*9),!1):(L.kind=Y,L.plan=Me,L.pos.set(pe*i.edge(We,.55),Te?-.075:Me[0][1].y-.05,We),L.yaw=pe>0?$i:0,L.pitch=L.roll=L.w=L.pv=0,L.v=.5,L.air=Te?1:.45,L.top=Te?1:0,L.fast=0,L.hidden=!1,o.visible=!0,B.visible=Y==="carry",B.scale.z=pe>0?-1:1,ne.visible=i.leafy,$.uLeaf.value.set(...i.autumn?[.2,.125,.02]:[.05,.092,.018]),ae.visible=!1,te(),!0)},we=()=>{L.due=null,L.m="away",L.hidden=!0,o.visible=!1,L.pos.set(9,-1,-3)};L.away=we,L.call=Y=>{if(L.m!=="away"||L.due)return;let Se=Object.keys(G());Y||(Y=Se[L.n++%Se.length]),ve(Y)||(L.due=Y)},L.makeWay=()=>{L.due=null,L.m==="float"?(L.plan=[["dive"]],te()):L.m==="swim"||L.m==="dig"?(L.plan=[],te()):(L.m==="dive"||L.m==="slap")&&(L.plan=[])},L.startle=()=>{L.m==="float"?(L.plan=[["swim",se(-L.s*.45,-1.1,-1.8)]],L.m="slap",L.t=0,L.fast=1):["away","slap","dive","leave"].includes(L.m)||(L.fast=1,L.plan=[],te())};let ze=se(),Ce=new Ne,U=(Y,Se,pe,Me)=>{let We=Ae((Y-yi)/($o-yi),0,1)*(ti-1),Te=ul(ti-2,We|0),N=We-Te,E=de(t[Te].x,t[Te+1].x,N),j=de(t[Te].y,t[Te+1].y,N),T=-Se*dn(E),D=Se*xs(E);return Me.set(T*xs(j)+pe*dn(j),D,-T*dn(j)+pe*xs(j)).add(ze.copy(e[Te]).lerp(e[Te+1],N))};function Xe(Y,Se){let pe=($o-yi)/(ti-1),Me=Math.round(-yi/pe),We=Te=>{let N=t[Te].x,E=t[Te].y;return ze.set(xs(N)*xs(E),dn(N),-xs(N)*dn(E))};for(let Te=0;Te<ti;Te++){let N=yi+Te*pe;t[Te].set(Y(N),Se(N))}e[Me].set(yi+Me*pe,0,0);for(let Te=Me+1;Te<ti;Te++)e[Te].copy(e[Te-1]).addScaledVector(We(Te).add(We(Te-1).clone()).normalize(),pe);for(let Te=Me-1;Te>=0;Te--)e[Te].copy(e[Te+1]).addScaledVector(We(Te).add(We(Te+1).clone()).normalize(),-pe)}L.step=Y=>{if(L.m==="away"){if(L.due){if(!ve(L.due))return;L.due=null}else if(!(i.loon.hidden&&Math.random()<Y/3600*de(1/10,1/3,tt(i.dark,.3,.7))*(i.iced?.5:1)&&ve(K())))return}L.t+=Y;let Se=null,pe=.64,Me=null,We=1.05,Te=0,N=0,E=0,j=0,T=0,D=.95,H=.35;if(L.fast&&(pe=1.25,We=2.1,D=1.8),L.m==="float")T=1,pe=L.fast?.9:.46,We=1.25,Se=L.to,Me=.02,Te=.26,E=.04,(L.pos.x-L.to.x)*L.s<0&&te();else if(L.m==="slap"){if(T=1,pe=.3,Me=.02,Te=.2,E=L.t<.42?1.25*tt(L.t,0,.34):-.45,H=.05,L.t>.47&&!L.hit){L.hit=1;let le=U(-.66,0,0,ys).applyMatrix4(a.matrixWorld);rn(le.x,le.z,5),rn(le.x+.1,le.z-.05,3);for(let ye=0;ye<110;ye++){let De=z();i.fx.add(se(le.x+z(-.16,.16),-.03-.34*De*De,le.z+z(-.1,.1)),se(z(-.3,.3),z(-1.3,-.2),z(-.2,.2)),.0062*z(.3,1.5),12,0)}i.scare(se(le.x,-.1,le.z),1.9)}L.t>.62&&(L.hit=0,L.m="dive",L.t=0,L.fast=1)}else if(L.m==="dive")pe=L.fast?1.3:.85,We=1.7,Me=-.95*(1-.35*tt(L.t,.9,1.5)),Te=-.35*(1-tt(L.t,.5,1.2)),E=.25*(1-tt(L.t,.3,1)),L.dove||(L.dove=1,rn(L.pos.x,L.pos.z,2.6),i.fx.bubbles(se(L.pos.x,-.08,L.pos.z),34,.15,.005)),L.t>1.5&&(L.dove=0,te());else if(L.m==="swim")Se=L.to,L.plan[0]?.[0]==="dig"&&(Se.y=rt(Se.x,Se.z)+.3,L.pos.distanceTo(Se)<.45&&(pe=.34)),(L.pos.distanceTo(Se)<.24||(L.pos.x-Se.x)*L.s<-.05||L.t>14)&&te();else if(L.m==="dig"){pe=0,j=1,We=.55,Me=-.52,Te=-.34+.07*dn(L.t*5.2),N=.22*dn(L.t*1.7),E=.2;let le=U(.43,-.02,0,ys).applyMatrix4(a.matrixWorld),ye=rt(le.x,le.z);L.pos.y+=Ae(ye+.012-le.y,-.4,.4)*Ge(Y,.5),L.t>.8&&z()<Y*13&&i.fx.silt(se(le.x+z(-.08,.08),ye+.02,le.z+z(-.05,.08)),1,.095),z()<Y*1.2&&i.fx.bubbles(le,2,.02,.002),L.t>L.T-1.2&&!ae.visible&&!B.visible&&(ae.visible=!0,i.fx.silt(se(le.x,ye+.02,le.z),7,.07)),L.t>L.T&&te()}else if(Se=fl.set(-L.s*i.edge(-2.3,1.6),L.kind==="dig"?-.8:-1,-2.3).clone(),ym(L.pos.x)>i.edge(L.pos.z,.95)||L.t>25)return we();let q=L.yaw,Q=Me??0;if(Se&&(ys.copy(Se).sub(L.pos),q=xb(-ys.z,ys.x),Me===null&&(Q=Ae(yb(Ae(ys.y/xm(.05,ys.length()),-1,1)),-.7,.6))),!j){let[le,ye]=i.room.steer(L,q,Q,1.5,T||L.m==="dive"?0:.75);q=le,Me===null&&(Q=Ae(ye,-.7,.6))}let ce=Ae(xi(q-L.yaw)*1.7,-D,D);L.w+=(ce-L.w)*Ge(Y,.35),L.yaw+=L.w*Y,L.pv+=((Q-L.pitch)*3-L.pv)*Ge(Y,.18),L.pitch+=L.pv*Y,L.roll+=(Ae(-L.w*.3,-.45,.45)*(1-T)-L.roll)*Ge(Y,.4);let me=T||L.fast?1:0;L.alt=de(L.alt??me,me,Ge(Y,.3)),L.stroke+=We*Y;let ee=L.stroke%1,be=ee<.36?dn(ee/.36*$i):0;L.v+=(pe*(L.alt>.5?1:.72+1.15*be)-L.v)*Ge(Y,.24),Zo(L.yaw,L.pitch,Yo),L.pos.addScaledVector(Yo,L.v*Y),L.top+=(T-L.top)*Ge(Y,.2),T?L.pos.y+=(-.075+.005*dn(L.t*2.1)-L.pos.y)*Ge(Y,.3):(j?ei(L.pos,.08,fl,.02):Xo(L.pos,Yo,-.62,.3,.15,fl,L.m==="dive"?-.12:.02),L.pos.addScaledVector(fl,ul(1,Y*5)));let Re=(le,ye,De)=>L[le]+=(ye-L[le])*Ge(Y,De);Re("hp",Te+Ae(L.pv*.25,-.3,.3),.25),Re("hy",N+Ae(L.w*.35,-.4,.4)+(j?0:.07*dn(L.t*1.1+L.s)),.3),Re("tp",E+Ae(L.pv*.5,-.4,.4),ul(H,.12)),Re("wag",T||j?.03:.17*ul(1,L.v/.6),.5),Re("tw",Ae(-L.w*.55,-.6,.6),.25),Re("arch",(T?.06:.13)+(1-L.alt)*.13*be+j*.26,.15),Re("dig",j,.4),Xe(le=>le>0?L.hp*tt(le,.08,.25):L.arch*tt(-le,.02,.4)-L.tp*tt(-le,.44,.6)+.22*L.tp*tt(-le,.6,.82)+L.wag*tt(-le,.4,.74)*dn(L.stroke*2*$i+.4-5*(-le-.42)),le=>le>0?L.hy*tt(le,.06,.25):L.tw*.55*tt(-le,0,.42)+L.tw*tt(-le,.45,.8));let Ie=pl(L,-.34,.3,.11);dl(a,Ie,L.yaw,L.pitch+L.tilt,L.roll+L.heel*.7),U(x,0,0,h.position);let Ee=(x-yi)/($o-yi)*(ti-1)|0;h.rotation.set(0,t[Ee].y,t[Ee].x,"YZX"),a.updateMatrixWorld();let Oe=(le,ye,De,_e)=>U(ye,De,_e,le).applyMatrix4(a.matrixWorld),Z=(le,ye,De,_e,ge)=>{let Be=Ae((ye-yi)/($o-yi),0,1)*(ti-1)|0;le.quaternion.copy(a.quaternion).multiply(ke.setFromEuler(Le.set(0,t[Be].y,t[Be].x,"YZX"))).multiply(ke.setFromEuler(Le.set(ge,De,_e,"YZX")))};for(let{s:le,leg:ye,foot:De}of F){let _e=(L.stroke+(le>0?.5*L.alt:0))%1,ge=_e<.36,Be=ge?_e/.36:_e<.58?1:1-tt(_e,.58,1),nt=ge?.5-.5*xs(Be*$i):Be,yt=j?.35:1,at=de(.55,nt,yt),ki=ge?1:_e<.58?.62:.34,oi=ge?dn(Be*$i):0,ha=de(-.225,-.475,at),Ms=de(-.15,-.07,at)-.03*L.top*(1-at),ua=le*(de(.1,.092,at)+.042*oi);Oe(ye.pts[0],-.265,-.03,le*.058),Oe(ye.pts[1],de(-.232,-.305,at),de(-.078,-.062,at),le*.08),Oe(ye.pts[2],de(-.232,-.385,at),de(-.118,-.072,at),le*(.096+.02*oi)),Oe(ye.pts[3],ha,Ms,ua),ye.up.set(0,1,0).applyQuaternion(a.quaternion),ye.update(),De.position.copy(ye.pts[3]),Z(De,ha,$i+le*.16,de(ge?-1.35:-.7,.06,at),le*(ge?.2:.55)),De.scale.set(1,1,ki),Re("kick",be,.1)}for(let{s:le,leg:ye,foot:De}of V){let _e=L.dig,ge=.5+.5*dn(L.t*12+(le>0?$i:0)),Be=ae.visible&&!j?1:0,nt=de(de(.238,.3,Be),de(.31,.4,ge),_e),yt=de(de(-.099,-.094,Be),de(-.15,-.1,ge),_e),at=le*de(de(.029,.042,Be),.038,_e);Oe(ye.pts[0],.075,-.045,le*.062),Oe(ye.pts[1],de(.105,.12,_e),de(-.07,-.1,_e),le*.072),Oe(ye.pts[2],de(.18,.22,_e),de(-.092,-.138,_e),le*de(.056,.058,_e)),Oe(ye.pts[3],nt,yt,at),ye.update(),De.position.copy(ye.pts[3]),Z(De,nt,le*.15,de(-.1,-.9,_e),0),De.scale.set(1,1,de(.62,1,_e))}L.rear.pos.copy(Oe(fl,-.38,0,0)),L.rear.hidden=!1,T?L.air=1:(L.air=xm(.05,L.air-Y*.055),z()<Y*(2+34*L.air*L.air)&&(Oe(ys,z(-.42,.3),z(.05,.1),z(-.09,.09)),i.fx.add(ys,se(Yo.x*.15,.1,Yo.z*.15),z(9e-4,.003),9,0)),L.t%5.5<Y&&L.m!=="dig"&&i.fx.bubbles(Oe(ys,.43,0,0),5,.012,.003)),n.uAir.value=L.air,n.uPh.value.x=(n.uPh.value.x+Y*(4+9*L.v))%(2*$i),n.uPh.value.y=.001+.0022*L.kick,T&&z()<Y*2.2&&rn(L.pos.x+Yo.x*z(-.4,.35),L.pos.z,.9)};let ke=new On,Le=new yn;return L}var{sin:ot,cos:pn,PI:pt,hypot:jo,max:Ws,min:ii,exp:bm,abs:qs,sqrt:y5,atan2:Zi,pow:ml,sign:od}=Math,gt=se(),Pn=se(),Li=se();function ni(i,e=36,t=6,n=1){let s=[],r=[],o=[],a=[],h=(d,u,m,c,v)=>.5*(2*u+(m-d)*v+(2*d-5*u+4*m-c)*v*v+(3*u-d-3*m+c)*v**3);for(let d=0;d<i.length-1;d++)for(let u=0;u<t;u++)a.push(i[0].map((m,c)=>h(i[Ws(0,d-1)][c],i[d][c],i[d+1][c],i[ii(i.length-1,d+2)][c],u/t)));a.push(i.at(-1)),a.forEach(([d,u,m,c,v],p)=>{for(let g=0;g<e;g++){let f=g/e*2*pt,x=pn(f),_=ot(f);s.push(d,u+(x>0?m*ml(x,n):-c*ml(-x,n)),Ws(v,0)*od(_)*ml(qs(_),n)),r.push(p/(a.length-1),1-qs(f/pt-1))}if(p)for(let g=0;g<e;g++){let f=(p-1)*e+g,x=(p-1)*e+(g+1)%e;o.push(f,x,f+e,x,x+e,f+e)}});let l=new Qe;return l.setAttribute("position",new Fe(s,3)),l.setAttribute("uv",new Fe(r,2)),l.setIndex(o),l.computeVertexNormals(),l}function $r(i,e,t,n=.15,s=.22){let r=[],o=[],a=[],h=(i-1)*8,l=6;for(let u=0;u<=h;u++)for(let m=0;m<=l;m++){let c=u/h*2-1,v=m/l,p=qs(u/8%1-.5)*2,g=e*(1-.12*c*c)*(1-s*(1-p*p)),f=c*t;r.push(pn(f)*g*v,-n*e*v*v,ot(f)*g*v),o.push(u/8,v)}for(let u=0;u<h;u++)for(let m=0;m<l;m++){let c=u*(l+1)+m,v=c+l+1;a.push(c,v,c+1,v,v+1,c+1)}let d=new Qe;return d.setAttribute("position",new Fe(r,3)),d.setAttribute("uv",new Fe(o,2)),d.setIndex(a),d.computeVertexNormals(),d}var ad=(i,e,t)=>`float k=abs(fract(vUv.x+.5)-.5);float t=1.-smoothstep(.07,.17,k);alb=mix(${i},${e},t);tr=${t}*(1.-t);gl=.3;`,dl=(i,e,t,n,s=0)=>{i.position.copy(e),i.rotation.set(s,t,n,"YZX")},pl=(i,e,t,n)=>{let s=i.pos,r=pn(i.yaw),o=ot(i.yaw),a=xe.uIce.value>.5||s.y<-.8?0:bm(5*ii(0,s.y+.08)),h=(c,v)=>a&&ks(s.x+r*c+o*v,s.z-o*c+r*v),l=h(e,0),d=h(t,0),u=h(0,-n),m=h(0,n);return i.tilt=a*Zi(d-l,t-e),i.heel=-a*Zi(m-u,2*n),(i.seat||(i.seat=se())).set(s.x,s.y+a*(l+d+u+m)/4,s.z)},Zo=(i,e,t)=>t.set(pn(i)*pn(e),ot(e),-ot(i)*pn(e)),Jo=(i,e)=>Ze({bulk:2,f:`float r=length(vL.xy)/.5;float h=${e};vec3 i=${i};alb=mix(vec3(.003),i,smoothstep(.0,.08,h));alb=mix(alb,vec3(.01),smoothstep(.86,.95,r));gl=.9;sil=0.;`}),Ko=(i,e)=>{let t=new Ue(new ls(.5,20,14),e);return t.scale.setScalar(i*2),t};function bb(i){let e="float stripe(float x,float fw){float w=max(.06,fw);return mix(smoothstep(.5-w,.5+w,abs(fract(x)-.5)*2.),.5,smoothstep(.45,1.1,w));}",t=new lt,n=new lt,s=`
    float fine=fbm(vec3(vL.x*190.,vL.y*60.,vL.z*60.));`,r=Ze({solid:!0,bulk:2,fd:It+e,f:s+`
    float up=vUv.y; // 0 back, 1 belly
    float belly=smoothstep(.60,.67,up+.02*sin(vL.x*60.));
    vec3 black=vec3(.012,.013,.014),white=vec3(.70,.69,.63);ao=mix(.7,1.25,smoothstep(-.005,-.09,vW.y));
    alb=mix(black,white,belly);
    // White squares in rows on the back, fine dots on the flanks
    vec2 q=vec2(vL.x*46.,up*30.),qw=fwidth(q);q.x+=.5*mod(floor(q.y),2.);vec2 sqc=abs(fract(q)-.5);float qm=max(qw.x,qw.y),qa=clamp(.5*qm,.04,.17),qf=smoothstep(.65,1.5,qm);
    float zone=smoothstep(-.17,-.10,vL.x)*smoothstep(.20,.12,vL.x)*smoothstep(.40,.34,up);
    float sq=mix(smoothstep(.32+qa,.32-qa,max(sqc.x*1.15,sqc.y)),.24,qf)*zone;
    vec2 d=vec2(vL.x*85.,up*52.),dw=fwidth(d);d.x+=.5*mod(floor(d.y),2.);float dm=max(dw.x,dw.y),da=clamp(.5*dm,.04,.13),dot1=mix(smoothstep(.16+da,.16-da,length(fract(d)-.5)),.085,smoothstep(.6,1.3,dm))*(1.-zone)*(1.-smoothstep(.46,.56,up))*smoothstep(-.24,-.18,vL.x)*smoothstep(.24,.18,vL.x);
    alb=mix(alb,white,max(sq,dot1*.8));
    float ch=smoothstep(.17,.22,vL.x)*smoothstep(.42,.60,up)*(1.-smoothstep(.72,.8,up));alb=mix(alb,mix(white,black,stripe(up*26.,fwidth(up*26.))),ch);
    alb*=.8+.35*fine;N=bump(N,vW,.0011*fine,.8);gl=.45;sil=.10*belly;`});n.add(new Ue(ni([[-.33,.012,.004,.004,.018],[-.29,.008,.014,.016,.05],[-.22,0,.052,.044,.078],[-.12,0,.078,.072,.102],[0,0,.086,.088,.112],[.11,0,.08,.084,.102],[.19,.006,.064,.064,.078],[.245,.016,.044,.044,.05],[.27,.022,.03,.03,.034]],44,7),r));for(let p of[-1,1]){let g=new Ue(ni([[-.26,.04,.006,.006,.01],[-.16,.036,.034,.03,.016],[0,.026,.048,.044,.018],[.12,.022,.042,.038,.016],[.18,.02,.016,.016,.008]],24,6),r);g.position.z=p*.088,g.rotation.x=-p*.3,n.add(g)}let o=Ze({bulk:2,fd:It+e,f:s.replace(/vL/g,"vW")+`
    vec3 black=vec3(.010,.016,.014),white=vec3(.74,.73,.68);alb=black;
    float a=vUv.x,t=vUv.y;float ring=stripe(a*34.,min(fwidth(a*34.),.5));
    float col=smoothstep(.40,.43,t)*smoothstep(.62,.59,t)*smoothstep(.06,.12,abs(a-.0))*smoothstep(.06,.12,1.-a);alb=mix(alb,mix(black,white,ring),col);
    float thr=smoothstep(.76,.78,t)*smoothstep(.84,.82,t)*smoothstep(.36,.40,a)*smoothstep(.64,.60,a);alb=mix(alb,mix(black,white,ring),thr);
    float base=smoothstep(.16,.0,t);alb=mix(alb,mix(black,white,stripe(a*40.,min(fwidth(a*40.),.5))),base*smoothstep(.2,.3,a)*smoothstep(.8,.7,a));
    gl=.6;sil=.05;`}),a=new zt(5,30,20,p=>de(.052,.03,tt(p,0,.55))+.004*tt(p,.8,1),o),h=new lt;h.add(new Ue(ni([[-.05,0,.012,.012,.012],[-.04,.002,.03,.026,.025],[-.012,.005,.036,.031,.029],[.018,.003,.031,.026,.024],[.04,-.002,.018,.017,.014],[.05,-.004,.012,.012,.009]],28,5),Ze({bulk:2,f:"alb=vec3(.010,.017,.014);gl=.7;"}))),h.add(new Ue(ni([[.036,-.004,.015,.014,.01],[.065,-.005,.011,.01,.0072],[.095,-.006,.0066,.007,.0045],[.118,-.007,.0026,.0034,.002],[.126,-.0074,4e-4,6e-4,4e-4]],18,4),Ze({bulk:2,f:"alb=vec3(.016,.017,.018);alb=mix(alb,vec3(.002),smoothstep(.0012,.0,abs(vL.y+.006)));gl=.6;"})));let l=Jo("vec3(.42,.018,.010)","r-.42");for(let p of[-1,1]){let g=Ko(.0062,l);g.position.set(.018,.008,p*.0215),p<0&&(g.rotation.y=pt),h.add(g)}let d=Ze({f:ad("vec3(.05,.05,.045)","vec3(.022,.024,.024)","vec3(.10,.085,.06)")}),u=Ze({bulk:2,f:"alb=vec3(.03,.032,.03);gl=.3;"}),m=[-1,1].map(p=>{let g=new zt(4,14,10,x=>de(.013,.0062,x),u,.45),f=new Ue($r(3,.105,.52),d);return t.add(g,f),{s:p,leg:g,foot:f}});t.add(n,a,h),wn(t,0,1),n.children[0].layers.enable(2),t.visible=!1;let c={L:.75,group:t,hidden:!0,pos:se(9,0,-3),yaw:0,pitch:0,roll:0,v:0,w:0,m:"away",t:0,T:z(45,90),stroke:0,face:0,look:0,reach:0,near:!1,tall:0,eye:0},v=(p,g=9)=>{c.m=p,c.T=g,c.t=0};return c.call=()=>{c.m==="away"&&(c.T=0,i.beaver.makeWay())},c.flee=()=>{(c.m==="swim"||c.m==="peer")&&v("dive",1.1)},c.makeWay=(p=c.pos.x+c.s)=>{c.m==="away"||c.flight||(c.flight=1,c.s=p<c.pos.x?-1:1,c.m!=="dive"&&(c.under?v("leave",9):v("alert",i.room.gap(c,i.beaver)<1.6?.15:z(1,1.5))))},c.step=p=>{c.t+=p;let g=0,f=c.yaw,x=0,_=0,y=0,A=0,S=.035,R=1,b=i.beaver;if(c.m==="away"){if(c.hidden=!0,t.visible=!1,!i.here.loon||c.t<c.T||i.dark>.75||b.due)return;let he=z(-1.55,-2),G=b.hidden?z()<.5?-1:1:b.s,K=G*i.edge(he,.6);if(!b.hidden&&(b.m!=="leave"||b.pos.x*G>-.2||jo(b.pos.x-K,b.pos.z-he)<2.6)||!i.room.free(K,0,he,.7))return;c.s=G,c.pos.set(K,.035,he),c.yaw=G>0?pt:0,c.pitch=0,c.stop=G*z(.15,.7),c.peeks=1+(z()*2|0),v("swim",40),t.visible=!0,c.hidden=!1,c.under=!1,c.flight=0,c.v=.3,c.w=0}!c.flight&&!b.hidden&&i.room.gap(c,b)<(b.m==="leave"?1.6:c.under?2:2.8)&&c.makeWay(b.pos.x);let M=0,w=0;if(c.m==="swim")g=.34,_=1,f=c.s>0?pt:0,f+=.12*ot(c.t*.8),(c.pos.x-c.stop)*c.s<0&&v("peer",z(3.5,5.5));else if(c.m==="peer")g=.05,_=.35,y=tt(c.t,0,.5)*tt(c.T,c.t,c.t+.5>c.T?c.T-.5:c.T),y=ii(tt(c.t,0,.5),1-tt(c.t,c.T-.5,c.T)),A=.9*ot(c.t*2.1),c.t>c.T&&(--c.peeks>0?(c.stop-=c.s*.35,v("swim")):v("dive",1.1));else if(c.m==="alert"){let he=c.pos.x-b.pos.x,G=c.pos.z-b.pos.z;M=1,g=.26,_=1.1,R=1.7,f=b.hidden?c.s>0?2.6:.5:Zi(-G,he),w=Ae(b.hidden?xi((c.s>0?0:pt)-c.yaw):xi(Zi(G,-he)-c.yaw),-1.5,1.5),c.t>c.T&&v("dive",1.1)}else if(c.m==="dive")g=de(.3,1.35,tt(c.t,.1,.9)),_=1.8,x=-.95*tt(c.t,0,.35)*(1-.55*tt(c.t,.7,1.1)),c.under=!0,c.flight&&(f=c.s>0?2.5:.6,R=2.6),c.dove||(c.dove=1,rn(c.pos.x,c.pos.z,2.2),i.fx.bubbles(c.pos.clone().setY(-.05),26,.1,.005)),c.t>c.T&&(c.dove=0,c.way=0,c.flight?v("leave",9):v("hunt",z(9,14)),i.scare(c.pos,1.5,c));else if(c.m==="hunt"){_=1.8,R=2.6;let he=(te,ve=0)=>!te.hidden&&qs(te.pos.x)<2.6+ve&&te.pos.z<-.8+ve*.5&&te.pos.z>-4.4-ve;if(c.prey&&!he(c.prey,.7)&&(c.prey=null,c.miss=0),!c.prey){let te=[...i.perch.fish].filter(ve=>he(ve)&&ve.pos.distanceTo(c.pos)<3.2);c.prey=te.sort((ve,we)=>ve.pos.distanceTo(c.pos)-we.pos.distanceTo(c.pos))[0]}let G=c.prey&&c.t>.8?gt.copy(c.prey.pos):gt.set(-c.s*(.2+.9*ot(c.t*.7)),-1.15-.35*ot(c.t*.5),-2-.5*ot(c.t*.9));G.z=ii(G.z,-.85),G.sub(c.pos);let K=G.length();f=Zi(-G.z,G.x),x=Ae(Math.asin(G.y/Ws(K,.01)),-.8,.7),g=1.35,c.reach+=((K<.6&&c.prey?1:0)-c.reach)*Ge(p,.08),c.prey&&K<.42&&(!c.miss&&z()<.45?(i.eat(c.prey),c.fed=1):c.miss=1,i.scare(c.pos,.9,c),K<.28&&(c.prey=null,c.miss=0)),(c.t>c.T||c.fed&&c.t>5)&&(c.fed=0,c.prey=null,v("leave",9))}else if(c.m==="leave"){_=1.8,g=1.25;let he=gt.set(-c.s*i.edge(-4,1.5),-.7,-4).sub(c.pos);f=Zi(-he.z,he.x),x=.06,R=2,(qs(c.pos.x)>i.edge(c.pos.z,.8)||c.t>c.T)&&(v("away",z(150,330)),c.under=!1)}[f,x]=i.room.steer(c,f,x,1.9,c.under&&c.m!=="dive"?.75:0);let C=xi(f-c.yaw),P=Ae(C*2.4,-R,R);c.w+=(P-c.w)*Ge(p,.22),c.yaw+=c.w*p,c.pitch+=(x-c.pitch)*Ge(p,.28),c.roll+=(Ae(-c.w*.28,-.8,.8)*(c.under?1:0)-c.roll)*Ge(p,.3),c.stroke+=_*p;let O=c.stroke%1,F=O<.38?ot(O/.38*pt):0;c.v+=(g*(.8+.75*F*(c.under?1:.4))-c.v)*Ge(p,.2),Zo(c.yaw,c.pitch,Pn),c.pos.addScaledVector(Pn,c.v*p),c.under?(Xo(c.pos,Pn,-.26,.46,.13,Li,-.05),c.pos.addScaledVector(Li,ii(1,p*8)),z()<p*(5+14*F)&&i.fx.add(gt.copy(c.pos).add(Li.set(z(-.15,.1),z(.02,.08),z(-.07,.07))),se(Pn.x*.3,.1,Pn.z*.3),z(.0012,.0042),9,0)):c.pos.y+=(S+.004*ot(c.t*2.2)-c.pos.y)*Ge(p,.25),c.v>.9&&c.under&&i.fry.scare(c.pos,.6),!c.under&&_&&z()<p*1.4&&rn(c.pos.x-Pn.x*.1,c.pos.z,.7);let V=pl(c,-.28,.25,.09);dl(n,V,c.yaw,c.pitch+c.tilt,c.roll+c.heel*.7),n.updateMatrixWorld(),c.face+=(y-c.face)*Ge(p,.1),c.look+=(A-c.look)*Ge(p,.15),c.tall+=(M-c.tall)*Ge(p,.15),c.eye+=(w-c.eye)*Ge(p,.12);let B=c.under?0:1,X=c.face,k=c.under?1:0,re=.012*ot(c.stroke*2*pt-.6)*k,J=(he,G,K,te)=>he.set(G,K,te).applyMatrix4(n.matrixWorld),$=[de(de(.27,.4,X),.5+re+.05*c.reach,k),de(de(.235,-.055,X),.012,k)],ne=[de(de(.29,.355,X),.385,k),de(de(.12,.085,X),.03,k)],ae=c.look*X,L=.035*c.tall*(1-k)*(1-X);$[1]+=L,ne[1]+=L*.5,J(a.pts[0],.2,.012,0),J(a.pts[1],.275,de(.036,.024,k),0),J(a.pts[2],ne[0],ne[1],.01*ae),J(a.pts[3],de($[0]-.01,$[0]-.045,Ws(k,0)),$[1]+de(-.028+.075*X,0,k),.02*ae),J(a.pts[4],$[0],$[1],.03*ae),(a.side||(a.side=se())).set(0,0,1).applyQuaternion(n.quaternion),a.update(),h.position.copy(a.pts[4]),h.rotation.set(c.roll,c.yaw-ae*.8+c.eye*(1-k),c.pitch*k+de(0,-.55,X*(1-k)),"YZX");for(let{s:he,leg:G,foot:K}of m){let te=(c.stroke+(c.under||he>0?0:.5))%1,ve=te<.38,we=ve?te/.38:1-(te-.38)/.62,ze=.5-.5*pn(we*pt),Ce=c.under?1:.45,U=ve?1:.32,Xe=de(-.17,-.3,ze),ke=he*(.075+Ce*.095*ot(we*pt)+.02),Le=de(-.085,-.02,c.under?.8:0)-(c.under?0:.05);J(G.pts[0],-.2,-.02,he*.055),J(G.pts[1],-.235,-.04,he*.085),J(G.pts[2],de(-.22,Xe,.5),Le*.7-.01,ke*.9),J(G.pts[3],Xe,Le,ke),G.update(),K.position.copy(G.pts[3]),K.quaternion.copy(n.quaternion).multiply(new On().setFromEuler(new yn(he*de(.2,1.25,Ce),-he*.45*Ce,pt+de(1,-.15,ze)*(c.under?.7:1)*-1,"YXZ"))),K.scale.set(1,1,U)}},c}function wb(i){let e=new lt,t=new lt,n=1,s=Ze({solid:!0,bulk:2,fd:It,f:`
    vec2 q=vL.xz*vec2(1.,1.);float r=vUv.y;
    // Scutes: a row down the middle, a row on each side and small plates along the rim
    float x=q.x*34.,z=q.y;float lane=smoothstep(.0225,.0240,abs(z));
    float a=abs(fract(x+.5*lane)-.5)*2.;float seam=max(smoothstep(.90,.96,a),smoothstep(.0022,.0010,abs(abs(z)-.0232)));
    float rim=smoothstep(.40,.42,r);float an=atan(q.y,q.x)*12./3.1416;seam=mix(seam,max(smoothstep(.88,.95,abs(fract(an)-.5)*2.),smoothstep(.02,.008,abs(r-.415))),rim);
    alb=mix(vec3(.030,.034,.018),vec3(.055,.056,.026),fbm(vL*70.));alb=mix(alb,vec3(.20,.17,.055),seam*(1.-rim)*.55);
    float arc=smoothstep(.10,.05,abs(length(vec2(fract(an)-.5,(r-.50)*5.))-.30));alb=mix(alb,vec3(.23,.030,.013),rim*arc);alb=mix(alb,vec3(.22,.030,.013),smoothstep(.0016,.0006,abs(z))*(1.-rim)*.6);
    N=bump(N,vW,-.0012*seam,1.);gl=.5;`}),r=ni([[-.076,.002,.003,.002,.018],[-.068,.002,.013,.004,.04],[-.045,.002,.027,.006,.055],[-.01,.002,.034,.008,.06],[.03,.002,.029,.008,.054],[.058,.002,.017,.006,.039],[.072,.002,.004,.003,.018]],48,6),o=ni([[-.066,0,.003,.003,.022],[-.05,-.004,.004,.007,.038],[0,-.005,.005,.009,.042],[.045,-.004,.004,.007,.036],[.063,-.001,.003,.003,.02]],30,5);t.add(new Ue(r,s));let a=new Ue(o,Ze({bulk:2,f:"float s=max(smoothstep(.0012,.0004,abs(vL.z)),smoothstep(.93,.97,abs(fract(vL.x*30.)-.5)*2.));alb=mix(vec3(.55,.36,.055),vec3(.30,.10,.02),fbm(vL*30.)*.5);alb*=1.-.45*s;gl=.4;"}));a.position.y=-.008,t.add(a);let h=_=>Ze({bulk:2,f:`alb=vec3(.026,.030,.017)*(.8+.5*fbm(vW*120.));${_}gl=.35;`}),l="float k=abs(fract(vUv.x*7.)-.5);alb=mix(alb,vec3(.55,.42,.045),smoothstep(.13,.07,k)*.9);",d=new zt(4,18,14,_=>de(.0135,.0105,_),h(l)),u=new lt;u.add(new Ue(ni([[-.012,0,.009,.009,.0095],[0,.001,.0112,.0095,.0112],[.012,.001,.0095,.0085,.0095],[.021,-5e-4,.006,.0065,.0062],[.0255,-.001,.002,.003,.0025]],22,5),Ze({bulk:2,f:"alb=vec3(.026,.030,.017);float s=smoothstep(.0016,.0008,abs(vL.y+.0008-.12*vL.x))+smoothstep(.0014,.0006,abs(vL.y+.0052));alb=mix(alb,vec3(.58,.44,.05),clamp(s,0.,1.)*step(vL.x,.013));vec2 q=(vL.xy-vec2(-.004,.0045))/vec2(.0055,.0025);alb=mix(alb,vec3(.62,.46,.05),smoothstep(1.1,.8,length(q)));gl=.5;"})));let m=Jo("vec3(.50,.40,.06)","max(r-.40,abs(vL.y)*2.-.9*step(.86,abs(vL.x)*2.))");for(let _ of[-1,1]){let y=Ko(.0029,m);y.position.set(.0115,.0036,_*.0082),_<0&&(y.rotation.y=pt),u.add(y)}let c=h("float k=smoothstep(.10,.05,abs(vUv.x-.25));alb=mix(alb,vec3(.24,.034,.014),k*.8);"),v=Ze({f:ad("vec3(.045,.045,.024)","vec3(.028,.032,.018)","vec3(.10,.07,.03)")}),p=[[.046,.036,1,0,.034],[.046,-.036,1,.5,.034],[-.046,.034,0,.5,.036],[-.046,-.034,0,0,.036]].map(([_,y,A,S,R])=>{let b=new zt(3,10,12,w=>de(A?.0125:.0135,.0085,w),c,.8),M=new Ue($r(5,A?.024:.032,.62,.1,.12),v);return e.add(b,M),{x:_,z:y,s:od(y),front:A,ph:S,len:R,t:b,f:M}}),g=new Ue(ni([[-.105,-.004,6e-4,6e-4,6e-4],[-.09,-.003,.0024,.0024,.0024],[-.066,0,.006,.006,.006]],12,4),c);t.add(g),e.add(t,d,u),wn(e,0,1),t.children[0].layers.enable(2),e.visible=!1,e.scale.setScalar(n);let f={L:.17,group:e,hidden:!0,pos:se(9,-1,-3),yaw:0,pitch:0,roll:0,v:0,w:0,m:"away",t:0,T:z(20,45),p:0,ext:1,hy:0,tuck:0};f.call=()=>{f.m==="away"&&(f.T=0)};let x=(_,y=20)=>{f.m=_,f.T=y,f.t=0};return f.flee=()=>{(f.m==="breathe"||f.m==="rise"||f.m==="go"&&f.pos.y>-.45&&!f.rush)&&(f.rush=3,f.way=[se(f.pos.x-(f.s||1)*.45,-1.15,f.pos.z-.15)],x("go"))},f.sleep=()=>{f.m="sleep",f.t=0,f.pos.set(.98,0,-1.72),f.pos.y=rt(f.pos.x,f.pos.z)+.01,f.yaw=2.5,f.pitch=-.05,f.v=0,f.hidden=!1,e.visible=!0},f.step=_=>{if(f.m==="sleep"&&f.still)return;f.still=f.m==="sleep"&&f.t>2,f.t+=_;let y=0,A=.25,S=.25,R=null,b=null,M=0,w=0;if(f.m==="away")if(f.hidden=!0,e.visible=!1,i.here.turtle&&f.t>f.T&&i.dark<.8){let J=z()<.5?-1:1,$=z(-1.5,-2),ne=J*i.edge($,.25);if(!i.room.free(ne,-1.1,$,1.1))return;f.s=J,f.pos.set(ne,z(-1.3,-.9),$),f.yaw=J>0?pt:0,f.way=[se(J*.75,-1,-1.65),se(J*.1,-.55,-1.35)],f.plan=["breathe","down","walk","go","exit"],f.v=.2,f.w=0,x("go"),e.visible=!0,f.hidden=!1}else return;let C=f.m!=="sleep"&&i.room.who(f,["loon","beaver"],1.3),P=C&&f.m==="walk"&&i.room.gap(f,C)<.9?1:0;if(C&&f.flee(),f.tuck+=(P-f.tuck)*Ge(_,P?.1:.9),f.m==="sleep")A=0,S=0,b=-.05;else if(f.m==="go"){R=f.way[0],y=.22,A=1.15,S=1,f.rush>0?(f.rush-=_,y=.5,A=2.3):f.rush=0;let J=f.heed.length();if(J>.1&&(y=Ws(y,.22+.25*J),A=Ws(A,1.15+J)),f.pos.distanceTo(R)<.12||f.t>22){if(f.way.shift(),f.t=0,!f.way.length){let $=f.plan.shift();if($==="breathe")f.way=[se(f.pos.x-f.s*.12,-.05,f.pos.z-.1)],x("rise");else if($==="down"){let ne=z(-.7,.7),ae=z(-1.5,-1.9);f.way=[se(ne,rt(ne,ae)+.07,ae)],x("go")}else $==="walk"?x("walk",z(12,22)):$==="go"?(f.way=[se(-f.s*.6,-1.2,-1.7)],x("go")):(f.way=[se(-f.s*i.edge(-2.2,.4),-1,-2.2)],f.end=1,x("go"));if($==="exit")f.last=1;else if(f.last){f.last=0,f.way=null,x("away",z(90,220));return}}if(f.last&&!f.way?.length){f.last=0,x("away",z(90,220));return}}if(f.last&&qs(f.pos.x)>i.edge(f.pos.z,.2)){f.last=0,x("away",z(90,220));return}}else if(f.m==="rise")R=f.way[0],y=.16,A=.9,S=.8,(f.pos.y>-.075||f.t>15)&&(rn(f.pos.x,f.pos.z,.7),x("breathe",z(6,11)));else if(f.m==="breathe")b=.42,A=.28,S=.3,M=1,f.pos.y+=(-.052-f.pos.y)*Ge(_,.5),f.t>f.T&&(i.fx.bubbles(f.pos.clone().addScaledVector(Zo(f.yaw,.4,se()),.1),5,.012,.0022),f.way=[se(f.pos.x-f.s*.3,-.6,f.pos.z-.1)],x("go"));else if(f.m==="walk"){let J=rt(f.pos.x,f.pos.z);f.pos.y+=(J+.036-f.pos.y)*Ge(_,.4),b=-.04;let $=ot(f.t*.7)>.35||f.tuck>.1;f.tuck>.1&&(f.t-=_*.8),y=$?0:.045,A=$?0:.8,S=.55,w=-.6,R=se(f.pos.x-f.s*.4,f.pos.y,f.pos.z+.15*ot(f.t*.4)),!$&&z()<_*1.3&&i.fx.silt(se(f.pos.x,J+.005,f.pos.z),1,.022),f.t>f.T&&(f.way=[se(f.pos.x-f.s*.4,-1.2,-1.6)],x("go"))}let O=f.yaw,F=0;if(R&&(gt.copy(R).sub(f.pos),O=Zi(-gt.z,gt.x),F=Ae(Math.asin(gt.y/Ws(.01,gt.length())),-.6,.7)),b!==null&&(F=b),f.m!=="sleep"&&f.tuck<.1){let[J,$]=i.room.steer(f,O,F);O=J,b===null&&(F=Ae($,-.9,.7))}let V=Ae(xi(O-f.yaw)*1.8,-1.2,1.2);f.w+=(V-f.w)*Ge(_,.4),f.yaw+=f.w*_,f.pitch+=(F-f.pitch)*Ge(_,.6),f.roll+=(Ae(-f.w*.25,-.4,.4)+.05*ot(f.p*2*pt)-f.roll)*Ge(_,.3),f.v+=(y-f.v)*Ge(_,.5),f.p+=A*_,Zo(f.yaw,f.pitch,Pn),f.pos.addScaledVector(Pn,f.v*_),f.m!=="walk"&&f.m!=="sleep"&&(ei(f.pos,.06,Li,-.03),f.pos.addScaledVector(Li,ii(1,_*6))),f.m!=="sleep"&&(f.pos.y+=.006*ot(f.p*4*pt)*_);let B=pl(f,-.07,.09,.05);dl(t,B,f.yaw,f.pitch+f.tilt*.7,f.roll+f.heel*.7),t.updateMatrixWorld();let X=(J,$,ne,ae)=>J.set($,ne,ae).applyMatrix4(t.matrixWorld);f.hy+=(.035*M+w*.02-f.hy)*Ge(_,.4);let k=.01*ot(f.age=(f.age||0)+_*.9),re=f.m==="sleep"?.03:.03*f.tuck;S*=1-.8*f.tuck,X(d.pts[0],.05-re,0,0),X(d.pts[1],.07-re,.002+f.hy*.3,k*.4),X(d.pts[2],.08-re,.003+f.hy*.7,k*.8),X(d.pts[3],.09-re,.003+f.hy,k),d.up.set(0,1,0).applyQuaternion(t.quaternion),d.update(),u.position.copy(d.pts[3]),u.rotation.set(f.roll,f.yaw-k*8,f.pitch+f.hy*5,"YZX");for(let J of p){let $=(f.p+J.ph)%1,ne=$<.45?$/.45:1-($-.45)/.55,ae=.5-.5*pn(ne*pt),L=$<.45,he=S,G=J.front?de(.9,-.75,ae)*he+.15*(1-he):de(.25,-1.25,ae)*he-.5*(1-he),K=J.x+ot(G)*J.len,te=J.z+J.s*pn(G)*J.len,ve=(L?-.012:.004)*he-.008;X(J.t.pts[0],J.x*.8,-.002,J.z*.82),X(J.t.pts[1],de(J.x,K,.55),ve*.3,de(J.z,te,.62)),X(J.t.pts[2],K,ve,te),J.t.update(),J.f.position.copy(J.t.pts[2]),J.f.quaternion.copy(t.quaternion).multiply(new On().setFromEuler(new yn(L?J.s*1.1*he:J.s*.15,-J.s*(pt/2-G*.8)+(J.front?0:-J.s*.5),0,"YXZ"))),J.f.scale.set(1,1,L?1:.5)}},f}function Mb(i){let e=new lt,t=new lt,n=.062,s="float n=fbm(vL*60.);float up=vUv.y;vec3 back=mix(vec3(.055,.075,.018),vec3(.10,.13,.03),n),belly=mix(vec3(.56,.52,.34),vec3(.26,.25,.13),smoothstep(.45,.65,fbm(vL*42.)));alb=mix(back,belly,smoothstep(.52,.72,up+.08*(n-.5)));";t.add(new Ue(ni([[-.066,.002,.006,.006,.01],[-.05,.004,.018,.016,.026],[-.015,.003,.024,.024,.036],[.018,.002,.022,.021,.035],[.044,.001,.017,.012,.029],[.06,-.001,.009,.007,.017],[.067,-.002,.002,.003,.005]],32,6),Ze({solid:!0,bulk:2,fd:It,f:s+"float ear=length((vL.xy-vec2(.021,.009))/vec2(.0085,.0085));alb=mix(alb,vec3(.085,.075,.026),smoothstep(1.,.86,ear)*step(.02,abs(vL.z)));alb*=1.-.4*smoothstep(.10,.03,abs(ear-1.));N=bump(N,vW,.0012*n,.8);gl=.6;"})));let r=Jo("vec3(.50,.36,.07)*(.7+.5*fbm(vL*20.))","max(abs(vL.x)*1.1,abs(vL.y)*1.9)-.22");for(let c of[-1,1]){let v=Ko(.0082,r);v.position.set(.034,.019,c*.0195),v.rotation.y=c<0?pt:0,t.add(v)}let o=Ze({solid:!0,bulk:2,f:"float n=fbm(vW*70.);alb=mix(vec3(.06,.08,.02),vec3(.12,.14,.04),n);float bar=smoothstep(.62,.75,sin(vUv.y*24.));alb=mix(alb,vec3(.025,.032,.010),bar*.7*step(abs(vUv.x-.5),.42)+0.);alb=mix(alb,vec3(.42,.38,.20),smoothstep(.36,.46,abs(vUv.x-.5))*.0+.06);alb*=.72;gl=.5;"}),a=Ze({f:ad("vec3(.10,.10,.035)","vec3(.07,.08,.022)","vec3(.24,.18,.05)")}),h=[-1,1].map(c=>{let v=new zt(6,34,12,g=>g<.42?de(.0125,.0105,qs(g-.15)/.27)+.003*ot(g/.42*pt):g<.78?de(.0078,.0044,(g-.42)/.36)+.0032*ot((g-.42)/.36*pt):.004,o),p=new Ue($r(5,.052,.55,.08,.16),a);return e.add(v,p),{s:c,t:v,f:p}}),l=[-1,1].map(c=>{let v=new zt(4,14,10,g=>de(.0065,.0038,g),o),p=new Ue($r(4,.017,.8,.1,.7),a);return e.add(v,p),{s:c,t:v,f:p}});e.add(t),wn(e,0,1);let d=[[-.6,-1.55,.5],[-1.35,-1.95,-.4],[1.18,-1.75,2.4],[-.15,-1.95,1.2]],u={L:.13,group:e,pos:se(d[0][0],-.012,d[0][1]),yaw:d[0][2],pitch:.5,roll:0,v:0,w:0,m:"float",t:0,T:z(25,45),k:1,spot:d[0],kick:9},m=(c,v=20)=>{u.m=c,u.T=v,u.t=0};return u.call=()=>{(u.m==="float"||u.m==="hide")&&(u.T=0)},u.flee=c=>{if(u.m==="float"||u.m==="swim"&&u.pos.y>-.5){let v=c?od(u.pos.x-c.x)||1:0,p=c?Ae(u.pos.x+v*z(.4,.7),-1.5,1.4):z(-.5,.5),g=c?Ae(p+v*z(0,.4),-1.6,1.5):z(-1.1,1.1);u.fast=1,m("dive",12),u.way=[se(p,-1.2,z(-1.6,-2)),se(g,0,z(-2,-2.5))],u.way[1].y=rt(u.way[1].x,u.way[1].z)+.035}},u.step=c=>{u.t+=c,u.kick+=c;let v=null,p=0,g=0,f=u.m!=="sleep"&&i.room.who(u,["loon","beaver"],1.2);if(f&&(u.m==="hide"?u.T=Ws(u.T,u.t+6):u.fast||u.flee(f.pos)),u.m==="float"){p=1,g=.55+.05*ot(u.t*.6);let b=gt.set(u.spot[0],-.018,u.spot[1]);u.pos.lerp(b,Ge(c,.7)),u.pos.y+=.0018*ot(xe.uTime.value*1.6)*c*8,u.yaw+=.02*ot(u.t*.23)*c,z()<c*.06&&(u.kick=.32),u.t>u.T&&(z()<.5?u.flee():(u.spot=Xr(d.filter(M=>M!==u.spot)),u.way=[se((u.pos.x+u.spot[0])/2,-.45,-1.65),se(u.spot[0],-.05,u.spot[1])],m("swim",14)))}else if(u.m==="sleep"){p=.8,g=.06;let b=rt(u.pos.x,u.pos.z)+.022;u.pos.y+=(b-u.pos.y)*Ge(c,.3)}else if(u.m==="hide"){p=.8,g=.1;let b=rt(u.pos.x,u.pos.z)+.03;u.pos.y+=(b-u.pos.y)*Ge(c,.3),u.t>u.T&&(u.spot=Xr(d),u.way=[se(u.spot[0]*.8,-.7,-1.6),se(u.spot[0],-.05,u.spot[1])],i.fx.silt(u.pos,3,.03),m("swim",16))}else{v=u.way[0];let b=u.pos.distanceTo(v);if((b<.11||u.m==="dive"&&u.way.length>1&&u.pos.y<v.y+.3||u.t>u.T&&b<.22||u.t>40)&&(u.way.shift(),!u.way.length)){u.m==="swim"?(rn(u.pos.x,u.pos.z,.8),m("float",z(30,80))):(i.fx.silt(u.pos,8,.05),m("hide",z(14,35)));return}let M=u.fast?.55:.95;u.kick>M&&(u.kick=0,u.t>1.5&&(u.fast=0))}let x=u.kick,_=x<.2?1:0;if(v){gt.copy(v).sub(u.pos);let b=Zi(-gt.z,gt.x),M=Ae(Math.asin(gt.y/Ws(.01,gt.length())),-1.1,1),[w,C]=i.room.steer(u,b,M);u.w+=(Ae(xi(w-u.yaw)*4,-3,3)-u.w)*Ge(c,.2),u.yaw+=u.w*c,u.pitch+=(C-u.pitch)*Ge(c,.25)}else u.w=0,u.pitch+=(g-u.pitch)*Ge(c,.6);u.v+=((v&&_?.95:0)-u.v)*Ge(c,_?.1:.75),Zo(u.yaw,u.pitch,Pn),p||(u.pos.addScaledVector(Pn,u.v*c),ei(u.pos,.03,Li,-.03),u.pos.addScaledVector(Li,ii(1,c*6)));let y=p?0:x<.2?tt(x,0,.2):x<.55?1:1-tt(x,.55,.92);u.e=de(u.e??0,y,Ge(c,.03)),u.rest=de(u.rest??1,p,Ge(c,.3));let A=pl(u,-.05,.06,.03);dl(t,A,u.yaw,u.pitch+u.tilt*.7,u.heel*.7),t.updateMatrixWorld();let S=(b,M,w,C)=>b.set(M,w,C).applyMatrix4(t.matrixWorld),R=u.m==="hide"||u.m==="sleep"?1:0;u.low=de(u.low??0,R,Ge(c,.3));for(let{s:b,t:M,f:w}of h){let C=u.e,P=u.rest*(1-u.low),O=.006*ot(u.t*.8+b)*P+(x<.8&&p?.02*ot(x*4):0),F=[de(de(-.02,-.098,C),-.075,P),de(-.004,-.026,P),b*de(de(.052,.026,C),.046,P)],V=[de(de(-.062,-.148,C),-.118,P)-O,de(-.005,-.02,P)+O,b*de(de(.022,.022,C),.072,P)],B=[de(de(-.055,-.178,C),-.146,P)-O,de(-.007,-.036,P)+O,b*de(de(.045,.026,C),.06,P)],X=M.pts;S(X[0],-.048,0,b*.012),S(X[1],de(-.048,F[0],.5),F[1]*.4+.002,de(b*.016,F[2],.55)),S(X[2],...F),S(X[3],(F[0]+V[0])/2,(F[1]+V[1])/2,(F[2]+V[2])/2),S(X[4],...V),S(X[5],...B),M.update(),w.position.copy(X[5]);let k=Li.copy(X[5]).sub(X[4]).normalize();w.quaternion.setFromUnitVectors(se(1,0,0),k).multiply(new On().setFromAxisAngle(se(1,0,0),b*(_&&!p?1.2:.5))),w.scale.set(1,1,p?.75:x<.22?1.15:.45)}for(let{s:b,t:M,f:w}of l){let C=u.rest,P=M.pts;S(P[0],.022,-.008,b*.022),S(P[1],de(.008,.022,C),-.016,b*de(.032,.046,C)),S(P[2],de(-.012,.034,C),-.02-.01*C,b*de(.032,.052,C)),S(P[3],de(-.026,.046,C),-.02-.018*C,b*de(.028,.046,C)),M.update(),w.position.copy(P[3]),w.quaternion.setFromUnitVectors(se(1,0,0),Li.copy(P[3]).sub(P[2]).normalize()),w.scale.set(1,1,de(.4,1,C))}},u}function Sb(i){let n=Ze({bulk:2,fd:It,f:"float a=abs(vUv.x-.5)*2.;float up=1.-a;alb=mix(vec3(.040,.040,.018),vec3(.42,.36,.15),smoothstep(.52,.80,1.-abs(vUv.x*2.-1.)));alb*=.85+.3*fbm(vW*50.);gl=.75;sil=.07;"}),s=new zt(22,70,16,m=>.019*ml(ot(pt*ii(1,.075+m*.95)),.55)*(1-.45*m)+.0015,n,m=>1-.55*tt(m,.35,1)),r=new lt,o=new Zt(1,1,60,1),a=new Ue(o,Ze({f:"alb=mix(vec3(.05,.048,.02),vec3(.16,.13,.05),abs(vUv.y-.5)*2.);tr=alb*.8;gl=.3;"})),h=Jo("vec3(.40,.32,.12)","r-.45"),l=[-1,1].map(m=>{let c=Ko(.0042,h);return c.s=m,r.add(c),c}),d=[-1,1].map(m=>{let c=new Ue($r(4,.024,.6,.1,.05),a.material);return c.s=m,r.add(c),c});r.add(s,a),wn(r,0,1),r.visible=!1;let u=new Hs({L:.7,pos:se(8,-1.9,-3),turn:1.4,r:.03,top:.4});return Object.assign(u,{group:r,m:"away",T:z(90,300),hidden:!0,ph:0,trail:[]}),u.call=()=>{u.m==="away"&&(u.T=0,u.forced=!0)},u.go2=m=>{if(u.t+=m*0,u.clock=(u.clock||0)+m,u.m==="away")if(r.visible=!1,u.hidden=!0,u.clock>u.T&&i.here.eel&&(i.dark>.62||u.forced)){let S=z()<.5?-1:1,R=z(-1.5,-1.9);if(!i.room.free(S*i.edge(R,.4),rt(S*i.edge(R,.4),R),R,.9))return;u.forced=!1,u.s=S,u.pos.set(S*i.edge(R,.4),0,R),u.pos.y=rt(u.pos.x,R)+.05,u.yaw=S>0?pt:0,u.v=0,u.trail=[];for(let b=0;b<200;b++)u.trail.push(se(u.pos.x+S*b*.006,u.pos.y,R));u.way=[1.1,.5,-.1,-.7,-1.3].map(b=>se(S*b,0,R+z(-.3,.25))),u.way.push(se(-S*i.edge(R-.4,.9),0,R-.4)),u.m="go",u.clock=0,r.visible=!0,u.hidden=!1}else return;let c=u.way[0],v=rt(u.pos.x,u.pos.z);u.toward(c),u.dir.y=Ae((v+.045-u.pos.y)*5,-.4,.4);let p=ot(u.clock*.55)>.72;if(u.go=p?.06:.42,u.nose=p?-.22:0,jo(c.x-u.pos.x,c.z-u.pos.z)<.14&&(u.way.shift(),!u.way.length)){u.m="away",u.clock=0,u.T=z(400,1200);return}u.step(m);let g=0;for(;(g=u.trail[0].distanceTo(u.pos))>.006;){let S=u.trail.pop();u.trail.unshift(S.copy(u.trail[0]).lerp(u.pos,.006/g))}u.ph+=m*2*pt*(.35+1.7*u.v/.7);let f=s.pts,x=S=>{if(S<g)return gt.copy(u.pos).lerp(u.trail[0],S/g);let R=(S-g)/.006,b=ii(198,R|0);return gt.copy(u.trail[b]).lerp(u.trail[b+1],R-b)};for(let S=0;S<22;S++){let R=S/21,b=R*.7,M=x(b).clone(),w=x(b+.02);Pn.copy(M).sub(w).normalize();let C=(.006+.04*R)*Ae(.35+2.2*u.v/.7,.3,1),P=C*ot(u.ph-R*2*pt*1.35);f[S].set(M.x-Pn.z*-P,M.y,M.z+Pn.x*-P)}s.update();let _=o.attributes.position;for(let S=0;S<=60;S++){let R=S/60,b=.3+.7*R;s.curve.getPoint(b,gt);let M=s.rad(b)*(1+.75*tt(R,0,.15))+.008*tt(R,.85,1)*(1-tt(R,.97,1)*.9),w=b>.42?M:s.rad(b)*.8;_.setXYZ(S,gt.x,gt.y+M,gt.z),_.setXYZ(61+S,gt.x,gt.y-w,gt.z)}_.needsUpdate=!0,o.computeVertexNormals(),s.curve.getPoint(.028,gt),s.curve.getPoint(0,Pn),Li.copy(Pn).sub(gt).normalize();let y=-Li.z,A=Li.x;for(let S of l)S.position.set(gt.x+y*S.s*.0085,gt.y+.006,gt.z+A*S.s*.0085),S.lookAt(Pn.set(S.position.x+y*S.s,S.position.y,S.position.z+A*S.s));s.curve.getPoint(.14,gt),s.curve.getPoint(.2,Pn);for(let S of d)S.position.set(gt.x+y*S.s*.014,gt.y-.002,gt.z+A*S.s*.014),S.rotation.set(0,u.yaw+pt-S.s*(.5+.3*ot(u.clock*5+S.s)),.2,"YXZ"),S.scale.set(1,1,.8);p&&z()<m*1.5&&i.fx.silt(se(u.pos.x,v+.01,u.pos.z),1,.025)},u}function Tb(i,e){let n=ni([[.5,0,.02,.02,.03],[.44,0,.1,.1,.13],[.28,0,.15,.16,.19],[.1,0,.13,.13,.15],[0,.01,.07,.07,.06],[-.12,.01,.05,.05,.025],[-.35,.01,.03,.03,.01],[-.6,.01,.008,.008,.003]],20,4),s=new Zt(.62,1,20,2),r=s.attributes.position;for(let v=0;v<r.count;v++){let p=r.getX(v),g=(.31-p)/.62,f=r.getY(v)*2*.12*ml(ot(pt*ii(1,.06+g*.94)),.7);r.setXYZ(v,.02-g*.64,.01+f,0)}s.computeVertexNormals();let o=Kn([n,s]),a=Array.from({length:9},()=>[z(),0,0,0]);Fn(o,"sd",4,a.flat());let h=o.attributes.sd;h.setUsage(fs);let l=Ze({vd:"attribute vec4 sd;",v:"float s=max(0.,.12-position.x);float a=.55*s*sd.y*sin(sd.z-s*7.);vec3 q=position;q.z+=a;P=(M*vec4(q,1.)).xyz;vX=sd;",f:"float n=fbm(vL*26.);float up=vUv.y;alb=mix(vec3(.075,.080,.030),vec3(.34,.31,.18),smoothstep(.55,.85,up)*step(-.05,vL.x));alb*=.7+.6*n;alb=mix(alb,vec3(.018),smoothstep(.62,.70,fbm(vL*60.))*.8);if(vL.x<-.02){tr=vec3(.20,.17,.07);}float e=length((vL.xy-vec2(.34,.065))/vec2(.035));alb=mix(alb,vec3(.30,.22,.05),smoothstep(1.1,.9,e)*step(.09,abs(vL.z)));alb=mix(alb,vec3(.004),smoothstep(.75,.6,e)*step(.09,abs(vL.z)));gl=.4;"}),d=new fi(o,l,9),u=new $t;d.frustumCulled=!1,d.layers.enable(1),e.add(d);let m=Xt.b.clone().sub(Xt.a),c=Array.from({length:9},(v,p)=>{let g={L:z(.055,.085),i:p,log:p<6,u:z(.14,.5),th:z(-.6,.7),yaw:z(6.28),go:0,wait:z(2,9),ph:0,amp:0,pos:se(),hidden:!1};return g.log||(g.x=z(-.6,.6),g.z=z(-1.5,-2)),g});return{list:c,step(v){c.forEach((p,g)=>{if((p.shy=(p.shy||0)-v)<0){p.shy=.3;for(let{o:_,here:y,ends:A,r:S}of i.room.all)y&&p.go<=0&&_.pos.distanceTo(p.pos)<1&&ii(A[0].distanceTo(p.pos),A[1].distanceTo(p.pos),_.pos.distanceTo(p.pos))<.13+S&&(p.wait=0,p.shy=1)}p.wait-=v,p.wait<0&&(p.go=z(.25,.7),p.wait=z(3,14)/i.act,p.yaw+=z(-1.4,1.4),p.sp=z(.5,1.6)),p.go>0&&(p.go-=v);let f=p.go>0?1:0;p.amp+=(f-p.amp)*Ge(v,.07),p.ph+=v*(6+46*p.amp);let x=p.amp*p.L*2.6*v;if(p.log){p.u=Ae(p.u+pn(p.yaw)*x/3.9,.12,.55),p.th=Ae(p.th+ot(p.yaw)*x/Xt.r,-.9,1);let _=u.position.copy(Xt.a).addScaledVector(m,p.u);_.y+=.1*ot(p.u*pt)-.02+pn(p.th)*Xt.r*1.12+.004,_.z+=.06*ot(p.u*5)+ot(p.th)*Xt.r*1.16,u.rotation.set(-p.th*0,Zi(-m.z,m.x)-p.yaw*.25,.55*pn(p.yaw*.25),"YZX")}else p.x=Ae(p.x+pn(p.yaw)*x,-1.2,1.2),p.z=Ae(p.z-ot(p.yaw)*x,-2.4,-1.35),u.position.set(p.x,rt(p.x,p.z)+p.L*.16+.004,p.z),u.rotation.set(0,p.yaw,-.1);p.pos.copy(u.position),u.scale.setScalar(p.L),u.updateMatrix(),d.setMatrixAt(g,u.matrix),h.setXYZW(g,a[g][0],p.amp*.8,p.ph,0)}),d.instanceMatrix.needsUpdate=!0,h.needsUpdate=!0}}}function Ab(i,e){let t=new or,n=[[.42,0],[.36,.07],[.2,.1],[.22,.35],[.16,.72],[.05,1],[-.02,1.04],[-.08,.98],[-.06,.9],[-.13,.88],[-.11,.78],[-.17,.72],[-.15,.4],[-.12,.12],[-.38,.17],[-.44,0]];n.forEach(([m,c],v)=>v?t.lineTo(m,c):t.moveTo(m,c)),[...n].reverse().slice(1,-1).forEach(([m,c])=>t.lineTo(m,-c));let s=new Ue(new Er(t).rotateX(-pt/2),new Rt({side:Pt,vertexShader:"void main(){gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}",fragmentShader:"void main(){gl_FragColor=vec4(.92);}"}));s.layers.set(2),s.frustumCulled=!1,s.visible=!1,e.add(s);let r=new lt,o=Ze({fd:It,f:"float r=sin(vUv.y*150.);alb=vec3(.62,.40,.045)*(.8+.3*fbm(vW*90.));N=bump(N,vW,.0006*r,1.);gl=.4;"}),a=Ze({f:"alb=vec3(.012);gl=.8;"}),h=Ze({fd:It,f:"float n=fbm(vec3(vUv.x*24.,vUv.y*7.,2.));alb=vec3(.045,.028,.014)*(.6+.9*n);N=bump(N,vW,.004*n,1.);gl=.1;"}),l=[-1,1].map(m=>{let c=new lt,v=new zt(3,12,14,g=>de(.0125,.0115,g),o);v.pts[0].set(-.03,.17,0),v.pts[1].set(-.012,.08,0),v.pts[2].set(0,0,0),v.update();let p=new zt(3,14,18,g=>de(.052,.018,g),h);return p.pts[0].set(-.11,.34,0),p.pts[1].set(-.065,.23,0),p.pts[2].set(-.026,.145,0),p.update(),c.add(v,p),c.toes=[[0,1],[.62,.92],[-.62,.92],[pt,.72]].map(([g,f])=>{let x=new zt(4,16,10,y=>de(.0098,.0062,y),o),_=new zt(3,10,8,y=>de(.0056,4e-4,y),a);return c.add(x,_),{a:g,l:f,t:x,c:_}}),c.position.z=m*.055,r.add(c),c});r.visible=!1,wn(r,0,1),e.add(r);let d={L:.5,pos:se(0,9,0),hidden:!0,t:0,T:z(120,240),m:"away"},u=m=>{for(let c of l)for(let{a:v,l:p,t:g,c:f}of c.toes){let x=.062*p,_=[pn(v),ot(v)],y=(S,R,b)=>S.set(_[0]*R,b,_[1]*R);y(g.pts[0],0,0),y(g.pts[1],x*.4,-.004-.006*m),y(g.pts[2],x*de(.75,.62,m),de(-.004,-.03,m)),y(g.pts[3],x*de(1,.6,m),de(-.012,-.054,m)),g.update();let A=g.pts[3];f.pts[0].copy(A),y(f.pts[1],x*de(1.18,.46,m),A.y-.016),y(f.pts[2],x*de(1.22,.26,m),A.y-de(.034,.02,m)),f.update()}};return u(0),d.call=m=>{d.m==="away"&&(d.T=0,d.want=m)},d.step=m=>{if(d.t+=m,d.m==="away"){if(i.here.eagle&&d.t>d.T&&i.dark<.6){d.m="pass",d.t=0;let c=d.a=z(-.5,.5)+(z()<.5?pt:0);s.rotation.y=c,d.strike=!i.iced&&(d.want??z()<.35)&&i.loon.hidden&&i.beaver.hidden,d.want=void 0;let v=d.strike&&[...i.perch.fish].filter(p=>!p.hidden&&qs(p.pos.x)<1.6&&p.pos.z>-3).sort((p,g)=>g.pos.y-p.pos.y)[0];d.fish=v||null,d.c=v?se(v.pos.x,0,v.pos.z):se(z(-.6,.6),0,z(-1.7,-2.4)),d.strike&&(d.c.z=Ae(d.c.z,-1.85,-1.4)),s.visible=!0}return}if(d.m==="pass"){let c=-4.5+d.t*8;s.position.set(d.c.x+pn(d.a)*c,0,d.c.z-ot(d.a)*c),!d.scared&&!d.strike&&c>-1.2&&(d.scared=1,i.perch.scare(s.position.clone().setY(-.3),1.5),i.fry.scare(s.position.clone().setY(-.1),1.4),i.frog?.flee(),i.turtle.flee(),z()<.6&&i.loon.flee()),c>4.8&&(s.visible=!1,d.scared=0,d.strike?(d.m="gap",d.t=0,d.fish&&!d.fish.hidden&&(d.lure=d.fish)):(d.m="away",d.t=0,d.T=z(260,620)))}else if(d.m==="gap"){let c=d.lure;if(c&&!c.hidden&&(c.busy=.2,c.dir.set(d.c.x-c.pos.x,-.17-c.pos.y,d.c.z-c.pos.z).normalize(),c.go=1.6),d.t>2.4&&!(i.loon.hidden&&i.beaver.hidden&&i.room.free(d.c.x,0,d.c.z,.7))){s.visible=!1,d.m="away",d.t=0,d.T=z(120,300);return}d.t>2.4&&(d.m="grab",d.t=0,d.b=z()<.5?0:pt,c&&!c.hidden&&jo(c.pos.x-d.c.x,c.pos.z-d.c.z)<.7?(d.c.set(c.pos.x,0,c.pos.z),d.catch=c):d.catch=null,r.visible=!0,s.visible=!0)}else if(d.m==="grab"){let c=d.t/.62,v=-.3*ot(pt*Ae(c,0,1))+.1*(1-2*ii(1,qs(c-.5)*2)),p=(c-.5)*.85,g=se(pn(d.b),0,-ot(d.b));if(r.rotation.set(0,d.b,de(.75,-.55,c),"YZX"),r.position.set(d.c.x+g.x*p,ii(.22,.2+v*1.35),d.c.z+g.z*p),u(tt(c,.42,.56)),s.position.set(d.c.x+g.x*p*1.3,0,d.c.z+g.z*p*1.3),s.rotation.y=d.b,!d.hit&&c>.16&&(d.hit=1,rn(r.position.x,r.position.z,4),i.fx.bubbles(r.position.clone().setY(-.06),90,.11,.0075),i.scare(r.position,1.7),i.frog?.flee()),c>.2&&c<.8&&z()<.7&&i.fx.bubbles(r.position,5,.06,.005),d.catch&&c>.5){let f=d.catch;f.busy=.3,f.go=0,f.pos.copy(r.position).y-=.055,f.yaw=d.b,f.pitch=.1,f.amp=1.2,f.phase+=m*60}c>1.15&&(d.catch&&i.eat(d.catch),rn(r.position.x,r.position.z,3),r.visible=s.visible=!1,d.hit=d.scared=0,d.m="away",d.t=0,d.T=z(300,700))}},d}function Eb(i,e){let n=Array.from({length:7},()=>({x:z(-1.4,1.2),z:z(-1.2,-2.6),a:z(6.28),v:0,w:z(3),s:z(.8,1.2),f:0})),s=new Qe,r=[],o=(m,c,v,p,g)=>{let f=jo(v-m,p-c),x=-(p-c)/f*g,_=(v-m)/f*g;r.push(m-x,0,c-_,v-x,0,p-_,v+x,0,p+_,m-x,0,c-_,v+x,0,p+_,m+x,0,c+_)};o(-.006,0,.006,0,.0012);for(let m of[-1,1]){o(.001,0,.01,m*.013,3e-4),o(-.002,0,-.014,m*.012,3e-4),o(.004,0,.01,m*.004,3e-4);for(let[c,v]of[[.01,.013],[-.014,.012],[.01,.004]])for(let p=0;p<6;p++){let g=p/6*2*pt,f=(p+1)/6*2*pt,x=.0022;r.push(c,0,m*v,c+pn(g)*x,0,m*v+ot(g)*x,c+pn(f)*x,0,m*v+ot(f)*x)}}s.setAttribute("position",new Fe(r,3)),s.setAttribute("normal",new Fe(r.map((m,c)=>c%3===1?-1:0),3)),s.setAttribute("uv",new Fe(new Float32Array(r.length/3*2),2));let a=new fi(s,Ze({f:"if(uMir==2.){gl_FragColor=vec4(.8);return;}alb=vec3(.02,.016,.010);gl=.1;"}),7),h=new $t;a.frustumCulled=!1,a.layers.enable(2),i.add(a);let l=0,d=1,u=m=>{let c=0;for(let v of e.room.all)if(v.here&&v.o.pos.y>-.22)for(let p=1;p<v.ends.length;p++){let g=v.ends[p-1],f=v.ends[p].x-g.x,x=v.ends[p].z-g.z,_=Ae(((m.x-g.x)*f+(m.z-g.z)*x)/(f*f+x*x+1e-9),0,1),y=m.x-g.x-f*_,A=m.z-g.z-x*_,S=1-(jo(y,A)-v.r)/(.2+.4*(v.o.v||0));S>c&&(c=S,l=Zi(-A,y))}return ii(c,1)};return{mesh:a,L:n,step(m){a.visible&&(d+=((xe.uSea.value.x+xe.uSea.value.y>.13?0:1)-d)*Ge(m,4),n.forEach((c,v)=>{c.w-=m,c.f-=m;let p=u(c);p>0&&c.f<0&&(c.a=l+z(-.35,.35),c.v=.55+.7*p,c.f=z(.1,.22),c.w=z(.5,1.6),rn(c.x,c.z,.2)),c.w<0&&(c.w=z(.5,3.5),c.v=z(.25,.6),c.a+=z(-.9,.9),jo(c.x,c.z+1.9)>1.3&&(c.a=Zi(-(-1.9-c.z),-c.x)),rn(c.x,c.z,.16)),c.v*=bm(-m*4.5),c.x+=pn(c.a)*c.v*m,c.z-=ot(c.a)*c.v*m,h.position.set(c.x,ks(c.x,c.z)-.0015,c.z),h.rotation.y=c.a,h.scale.setScalar(c.s*(d<.02?1e-4:d)),h.updateMatrix(),a.setMatrixAt(v,h.matrix)}),a.instanceMatrix.needsUpdate=!0)}}}function wm(i,e){let t=e.loon=bb(e),n=e.turtle=wb(e),s=e.frog=Mb(e),r=e.eel=Sb(e),o=e.eagle=Ab(e,i),a=e.beaver=_m(e),h=Tb(e,i),l=e.striders=Eb(i,e);for(let d of[t,n,s,r,a])i.add(d.group);return{calls:{Loon:()=>e.here.loon&&t.call(),"Painted turtle":()=>e.here.turtle&&n.call(),Bullfrog:()=>e.here.frog&&s.call(),Eagle:()=>e.here.eagle&&o.call(!0),"Eel (night)":()=>e.here.eel&&r.call(),Beaver:()=>a.call()},bodies:()=>[t,n,r,a,a.hidden?a:a.rear],season(d){let u=e.here,m=c=>{c.m="away",c.t=0,c.hidden=!0,c.group.visible=!1};l.mesh.visible=u.striders,u.loon||(m(t),t.under=!1),u.turtle?n.m==="sleep"&&(m(n),n.T=z(8,30)):d.water<=8?n.sleep():m(n),u.frog?s.m==="sleep"&&(s.m="float",s.t=0,s.T=z(25,45),s.pos.set(s.spot[0],-.018,s.spot[1])):(s.m="sleep",s.t=0,s.v=0,s.pos.set(-.62,rt(-.62,-1.42)+.022,-1.42),s.yaw=.4),a.away(),!u.eel&&r.m!=="away"&&(r.m="away",r.clock=0)},step(d,u){t.step(d),n.step(d),s.step(d),r.go2(d),o.step(d),a.step(d),h.step(d),l.step(d)}}}var{sin:Zh,cos:Qo,max:Jh,min:ea,hypot:Mm,sqrt:w5}=Math,Sm=2.4,Cb={loon:i=>i.under?[-.3,.56,.085]:[-.3,.36,.1],beaver:()=>[-.76,.37,.125],turtle:()=>[-.08,.09,.06],frog:()=>[-.12,.045,.034],bass:i=>[-.42*i.L,.42*i.L,.115*i.L],sunfish:i=>[-.4*i.L,.4*i.L,.18*i.L]},Kh={beaver:9,loon:6,bass:4,turtle:2.5,eel:2.5,sunfish:1.5,frog:1},Rb={beaver:.6,loon:.95,turtle:.14,frog:.1,eel:.14,sunfish:.1},Pb=i=>i.kind==="bass"?.05+.55*i.o.L:Rb[i.kind],Lb=(i,e)=>i.kind==="loon"?e.kind==="beaver"?2.2:.28:i.kind==="beaver"?e.kind==="loon"?1.7:.25:Pb(e),Ib=(i,e)=>{let t=e.o,n=i.L<.1;return e.kind==="bass"?t.guards&&i.near?.06+.12*t.v:((n?.09:.13)+.26*t.L+.32*ea(1.2,t.v))*(t.m==="stalk"?.55:1):{loon:n?.55:.95,beaver:n?.42:.6,turtle:.13+.12*t.v,frog:.11+.14*t.v,eel:.12,sunfish:.1}[e.kind]};function Db(i,e,t,n,s,r,o){let a=e.x-i.x,h=e.y-i.y,l=e.z-i.z,d=n.x-t.x,u=n.y-t.y,m=n.z-t.z,c=i.x-t.x-s.x*r,v=i.y-t.y-s.y*r,p=i.z-t.z-s.z*r,g=a*a+h*h+l*l,f=d*d+u*u+m*m,x=d*c+u*v+m*p,_=a*c+h*v+l*p,y=a*d+h*u+l*m,A=g*f-y*y,S=A>1e-9?Ae((y*x-_*f)/A,0,1):.5,R=(y*S+x)/f;return R<0?(R=0,S=Ae(-_/g,0,1)):R>1&&(R=1,S=Ae((y-_)/g,0,1)),o.set(c+a*S-d*R,v+h*S-u*R,p+l*S-m*R),o.length()}function Tm(){let i=[],e=se(),t=se(),n=se(),s=se(),r=[],o=(u,m)=>{let c=m==="eel"?3:1;u.heed=se(),i.push(u.body={o:u,kind:m,i:i.length,here:!1,ends:Array.from({length:c+1},()=>se()),r:.02,h:se(1,0,0),vel:se(),sum:se()}),r.push([])},a=(u,m,c,v)=>{let p=99;for(let g=1;g<u.ends.length;g++)for(let f=1;f<m.ends.length;f++){let x=Db(u.ends[g-1],u.ends[g],m.ends[f-1],m.ends[f],s,c,t);x<p&&(p=x,v.copy(t))}return p-u.r-m.r},h=u=>u.o.pos.y>-.1;function l(u,m,c,v,p,g){let f=u.o,x=Lb(u,m);if(v>=x||f.prey===m.o||f.foe===m.o&&f.m==="charge")return;f.dir&&u.kind!=="eel"&&m.o.v>.5&&v<.15&&p<.7&&!(f.alarm>0)&&Kh[m.kind]>Kh[u.kind]&&f.flee(m.o.pos,.6),n.copy(c).multiplyScalar(g);let _=Ae(1-v/x,0,1.2)*(1-.5*p/Sm);if(f.v>.04){let A=n.dot(u.h);A<0&&n.addScaledVector(u.h,-.8*A),n.length()<.3&&n.add(t.set(-u.h.z,0,u.h.x).multiplyScalar(.5))}h(u)&&(n.y=0);let y=n.length();y>1e-4&&u.sum.addScaledVector(n,_/y)}let d={all:i,add:o,gap:(u,m)=>u.body.here&&m.body.here?r[ea(u.body.i,m.body.i)][Jh(u.body.i,m.body.i)]??99:99,free:(u,m,c,v,p)=>i.every(g=>!g.here||g.o===p||Mm(g.o.pos.x-u,g.o.pos.y-m,g.o.pos.z-c)>v),who(u,m,c){let v=null,p=c;for(let g of i)if(g.here&&g.o!==u&&m.includes(g.kind)){let f=d.gap(u,g.o);f<p&&(p=f,v=g.o)}return v},steer(u,m,c,v=1.9,p=0){let g=t.copy(u.heed).multiplyScalar(v);if(p&&g.addScaledVector(ei(n.copy(u.pos).addScaledVector(u.body.h,p),.2,e,-9),5),g.lengthSq()<.01)return[m,c];let f=Qo(m)*Qo(c)+g.x,x=Zh(c)+g.y,_=-Zh(m)*Qo(c)+g.z;return[Math.atan2(-_,f),h(u.body)?c:Ae(Math.atan2(x,Mm(f,_)),-1.1,.9)]},step(u){for(let m of i){let c=m.o;if(m.here=!c.hidden&&c.m!=="away"&&c.m!=="out",m.sum.set(0,0,0),!m.here){c.heed.set(0,0,0);continue}if(m.h.set(Qo(c.yaw)*Qo(c.pitch),Zh(c.pitch),-Zh(c.yaw)*Qo(c.pitch)),m.vel.copy(m.h).multiplyScalar(c.v||0),m.kind==="eel"){for(let v=0;v<4;v++)m.ends[v].copy(c.trail[v*38]||c.pos);m.r=.02}else{let[v,p,g]=Cb[m.kind](c);m.ends[0].copy(c.pos).addScaledVector(m.h,v),m.ends[1].copy(c.pos).addScaledVector(m.h,p),m.r=g}}for(let m=0;m<i.length;m++)for(let c=m+1;c<i.length;c++){let v=i[m],p=i[c];if(r[m][c]=99,!v.here||!p.here)continue;let g=p.o.pos.x-v.o.pos.x,f=p.o.pos.y-v.o.pos.y,x=p.o.pos.z-v.o.pos.z;if(g*g+f*f+x*x>25)continue;s.copy(p.vel).sub(v.vel);let _=s.lengthSq(),y=_>1e-4?Ae(-(g*s.x+f*s.y+x*s.z)/_,0,Sm):0,A=r[m][c]=a(v,p,0,e);if(A<0){let R=e.length()||1,b=v.o.still?99:Kh[v.kind],M=p.o.still?99:Kh[p.kind],w=-A*ea(1,u*9)/R;v.o.m!=="hooked"&&v.o.pos.addScaledVector(e,w*M/(b+M)),p.o.m!=="hooked"&&p.o.pos.addScaledVector(e,-w*b/(b+M))}let S=y>.05?a(v,p,y,e):A;e.normalize(),l(v,p,e,S,y,1),l(p,v,e,S,y,-1)}for(let m of i)m.here&&m.o.heed.lerp(m.sum.clampLength(0,1.4),Ge(u,.14))},around:(u,m)=>i.filter(c=>c.here&&c.o.pos.distanceTo(u)<m+(c.kind==="beaver"||c.kind==="loon"?.8:.3)),part(u,m,c){let v=0;for(let p of m){let g=p.o;if(g.prey===u&&g.m!=="stalk")continue;let f=99;for(let S=1;S<p.ends.length;S++){let R=p.ends[S-1],b=p.ends[S],M=b.x-R.x,w=b.y-R.y,C=b.z-R.z,P=Ae(((u.pos.x-R.x)*M+(u.pos.y-R.y)*w+(u.pos.z-R.z)*C)/(M*M+w*w+C*C),0,1);t.set(u.pos.x-R.x-M*P,u.pos.y-R.y-w*P,u.pos.z-R.z-C*P);let O=t.length();O<f&&(f=O,e.copy(t))}e.divideScalar(Jh(f,.001));let x=f-p.r-u.L*.13,_=Ib(u,p);if(x>_)continue;x<0&&u.pos.addScaledVector(e,ea(1.6*c,-x*ea(1,c*24)));let y=1-Jh(0,x)/_,A=e.dot(p.h);A>0&&e.addScaledVector(p.h,-.7*A).normalize(),u.dir.addScaledVector(e,2.8*y),v=Jh(v,y*(.5+ea(1.4,g.v)*1.6)),g.v>.8&&x<_*.75&&!(u.alarm>0)&&u.flee(t.copy(u.pos).sub(e),.6)}return v}};return d}var{sin:jh,cos:Qh,PI:Nb,hypot:Am,max:Fb,min:D5,tan:Ub,abs:Em}=Math,Zr=class{constructor(e,t,n,s=1,r=t,o=.3){let a=am(t,s),h=um(e,r,a);h.body.uniforms.uLen.value=o,this.n=n,this.A=[4,4,4].map(l=>new Zn(new Float32Array(n*l),l).setUsage(fs)),this.group=new lt,this.meshes=[a.body,a.fins].map((l,d)=>{["iA","iB","iC"].forEach((m,c)=>l.setAttribute(m,this.A[c]));let u=new fi(l,d?h.fins:h.body,n);return u.frustumCulled=!1,u.renderOrder=d?5:0,u.layers.enable(1),d?u.instanceMatrix=this.im:this.im=u.instanceMatrix,this.group.add(u),u}),this.im.setUsage(fs),this.mats=h}set(e,t,n,s,r){this.meshes[0].setMatrixAt(e,t),this.A[0].setXYZW(e,...n),this.A[1].setXYZW(e,...s),this.A[2].setXYZW(e,...r)}flush(){this.im.needsUpdate=!0;for(let e of this.A)e.needsUpdate=!0}};function zb(i,e,t,n){let s=new Zr(e,n==="fry"?"bass":n,1,1,n),r=new $t,o=+(t.get("len")||.5);return s.mats.body.uniforms.uLen.value=o,i.add(s.group),{season(){},weather(){},names:[],here:()=>!0,call(){},step(a,h){r.position.set(+(t.get("x")||0),+(t.get("y")||-1),+(t.get("z")||-.62)),r.rotation.set(0,+(t.get("yaw")||0),0),r.scale.setScalar(o),r.updateMatrix(),s.set(0,r.matrix,[h*4,+(t.get("amp")||.3),+(t.get("bend")||0),0],[+(t.get("jaw")||0),+(t.get("gill")||0),h*6,+(t.get("fin")||1)],[.3,.8,+(t.get("pec")||.7),.5]),s.flush()}}}function Cm(i,e,t,n){if(t.get("model")&&!t.get("model").startsWith("_"))return zb(i,n,t,t.get("model"));let s=new Wh;i.add(s);let r=[new Yr(.47,0),null,new Yr(.23,2)],o={bass:r,fx:s,dark:0,act:1,gloom:0,iced:!1,here:{},t:0,edge:(b,M=.5)=>Em(b)*Ub(e.fov*Nb/360)*e.aspect+M};o.perch=new hl(16,b=>new Hs({L:z(.165,.235),pos:se(-4.5+z(-.4,.4),-1.1+z(-.2,.2),-3.2+z(-.4,.4)),glide:!0,turn:2.4,tau:.18,breath:1.4,stride:.68,tone:.3+.5*z()}),{sep:1.05,spread:.55,speed:1.35,feed:.035,align:1.1,brain:vm(()=>{let b=z()<.5?1:-1,M=z()<.45?-1.9:-2.7,w=o.perch.depth||0;return o.close&&o.act<.4&&z()<.7?[[b*-o.edge(-2.7,.5),-1.2,-2.7],[b*-.8,z(-1,-.75),-1.8],[b*.4,z(-.8,-.5),z(-1.5,-1.2)],[b*o.edge(-2.2,.9),-1,-2.2],[b*o.edge(-4,.8),-1.4,-4.4]]:[[b*-o.edge(-3.4,.4),-1,-3.4],[b*-.9,z(-1.35,-.8),M-.3],[b*.6,z(-1.3,-.7),M],...z()<.4?[[b*1.1,-1.1,-3.4],[b*-.5,-1.3,-3.2],[b*.8,-.9,-2.6]]:[],[b*o.edge(-3,.9),-1.1,-3.2],...z()<.35?[[b*o.edge(-4.2,.8),-1.4,-4.6]]:[]].map(([C,P,O])=>[C,P+w,O])})});let a=[[[-1,-.5,-1.95],[-1.45,-.38,-2.3],[-.65,-.62,-1.7],[-1.9,-.6,-2.6],[-.3,-.45,-2.1]],[[1.5,-.55,-2.9],[1.05,-.75,-2.3],[.4,-.45,-2.4],[1.9,-.5,-2.6]],[[-.45,-1.25,-1.6],[-1.05,-1.15,-2.1],[.3,-1.38,-1.7],[-3.1,-1.25,-2.7],[-.2,-1.05,-2.3]]],h=[[[-.35,-1.74,-2.5],[-.6,-1.76,-2.3]],[[.95,-1.7,-2.55],[1.15,-1.66,-2.7]]],l=a.map((b,M)=>new hl([42,36,90][M],()=>Object.assign(new Hs({L:M<2?z(.03,.046):z(.022,.03),pos:se(...b[0]).add(se(z(-.2,.2),z(-.1,.1),z(-.2,.2))),turn:5,tau:.09,breath:2.4,stride:.7,accel:.15,glide:!0,top:.03}),{near:!0}),{sep:M<2?1:.85,spread:M<2?.24:.17,speed:M<2?1.6:2.6,feed:.12,align:M<2?.8:.3,brain(w,C,P){(!P.next||P.t>P.next)&&(P.next=P.t+(M<2?z(12,34):z(28,60)),P.to=se(...Xr(P.deep&&M<2?h[M]:b))),P.goal.lerp(u.copy(P.to).add(se(.12*jh(P.t*.4),.05*jh(P.t*.3),.1*Qh(P.t*.35))),1-Math.exp(-w*(P.panic>.3?2:M<2?.22:.1)))}})),d=o.brood=l[2];o.young=l,r[1]=o.father=new Yh(.36,1,d),o.fry={fish:l.flatMap(b=>b.fish),scare:(b,M)=>l.forEach(w=>w.scare(b,M)),step:(b,M)=>l.forEach(w=>w.step(b,M))};let u=se();o.sunfish=new $h(.155);let m=[[new Zr(n,"bass",3,1,"bass",.4),r],[new Zr(n,"wperch",16,.75,"wperch",.2),o.perch.fish],[new Zr(n,"bass",168,.32,"fry",.04),o.fry.fish],[new Zr(n,"sunfish",1,1,"sunfish",.16),[o.sunfish]]];m.forEach(([b])=>i.add(b.group)),o.prey=(b,M,w=b.L*.34)=>{let C,P=M,O=b.heading(se());for(let F of[...o.fry.fish,...o.perch.fish,...o.extra||[]]){if(F.hidden||F.L>w)continue;let V=F.pos.distanceTo(b.pos);V<P&&u.copy(F.pos).sub(b.pos).dot(O)>V*.1&&(P=V,C=F)}return C},o.eat=b=>{b.hidden=!0,b.gone=z(60,140),b.eaten?.()},o.scare=(b,M,w)=>{if(o.fry.scare(b,M),(!w||w.L>.3)&&o.perch.scare(b,M),!w)for(let C of[...r,o.sunfish])C.pos.distanceTo(b)<M*.75&&C.flee(b,.7)},o.room=Tm();let c=wm(i,o,t);for(let b of r)o.room.add(b,"bass");o.room.add(o.sunfish,"sunfish");for(let b of["loon","beaver","turtle","frog","eel"])o.room.add(o[b],b);let v=[...r],p=()=>m.flatMap(b=>b[1]),g=new Rr,f=new Ne(9,9),x={x:0,y:0,t:0,v:0};addEventListener("pointermove",b=>{let M=performance.now(),w=Am(b.clientX-x.x,b.clientY-x.y)/Fb(8,M-x.t);x.v=x.v*.6+w*.4,Object.assign(x,{x:b.clientX,y:b.clientY,t:M}),f.set(b.clientX/innerWidth*2-1,1-b.clientY/innerHeight*2)}),addEventListener("pointerdown",b=>{b.pointerType==="touch"&&Object.assign(x,{x:b.clientX,y:b.clientY,t:performance.now(),v:0})});let _=()=>{if(o.noTouch)return;if(x.v<.9||performance.now()-x.t>120){x.v*=.9;return}g.setFromCamera(f,e);let b=se();for(let M of p()){if(M.hidden)continue;g.ray.closestPointToPoint(M.pos,b);let w=b.distanceTo(M.pos),C=b.distanceTo(e.position);w<.1+M.L*.55&&C<3.6&&M.flee(b,.55)}o.beaver.hidden||(g.ray.closestPointToPoint(o.beaver.pos,b),b.distanceTo(o.beaver.pos)<.3&&o.beaver.startle())},y={"Largemouth bass":()=>{let b=r[0];b.way=[se(-.7,-1,-1.7),se(.5,-1.15,-1.45)],b.pace=.7,b.spot=b.spot,b.mood("move"),b.way.push(se(b.spot[0],b.spot[1],b.spot[2]))},"White perch":()=>{let b=o.perch,M=b.at.x<0?-1:1;if(Am(b.at.x,b.at.z)>3.6){let w=se(M*o.edge(-3,.5),-1.1,-3);b.fish.forEach(C=>C.pos.add(u.copy(w).sub(b.at))),b.goal.copy(w),b.at.copy(w)}b.way=[se(M*.9,-1.05,-2.3),se(-M*.5,-.95,-1.95),se(-M*o.edge(-3,1.2),-1.1,-3.2)]},Pumpkinseed:()=>{o.here.sunfish&&o.sunfish.call()},"Father bass":()=>{if(o.here.nest){let C=o.father;C.pos.distanceTo(d.at)>2.5&&C.settle(o),C.rest=-1,C.calm=0;return}if(!o.here.brood)return;let b=d,M=b.at.x<0?-1:1,w=o.edge(-2,.15);if(Em(b.at.x)>w){let C=se(M*w,-1.2,-2.1).sub(b.at);b.fish.forEach(P=>P.pos.add(C)),b.at.add(C),b.goal.copy(b.at),o.father.pos.add(C)}b.to=se(-.25,-1.15,-1.45),b.next=b.t+45},"Bass hunts":()=>{if(!o.here.hunt)return;let b=r[0];b.hunger=1.3;let M=o.fry.fish.filter(w=>!w.hidden).sort((w,C)=>w.pos.distanceTo(b.pos)-C.pos.distanceTo(b.pos))[0];M&&(b.prey=M,b.mood("stalk",14))},...c.calls},A=b=>{let M=b.doy,w=(O,F)=>M>=O&&M<=F,C=Ae((b.water-2)/16,.16,1),P={};return P.loon=w(102,305)&&!b.iced,P.turtle=w(92,296)&&b.water>8,P.frog=w(116,288)&&b.water>9.5,P.striders=w(110,300)&&!b.iced,P.sunfish=b.water>14,P.eel=b.water>7,P.nest=w(136,164),P.brood=w(165,197),P.father=P.nest||P.brood,P.hunt=C>.3,P.eagle=!b.iced||b.snow<.7,{d:M,on:w,act:C,h:P,key:JSON.stringify([P,b.iced,C<.4,w(165,262),w(263,318)])}},S={Pumpkinseed:"sunfish","Father bass":"father","Bass hunts":"hunt",Loon:"loon","Painted turtle":"turtle",Bullfrog:"frog",Eagle:"eagle","Eel (night)":"eel"},R=xe.uOcc.value;return{W:o,calls:y,names:Object.keys(y),call:b=>y[b]?.(),here:b=>o.here[S[b]]!==!1,weather(b){o.dark=b.dark,o.gloom=Ae(b.cloud*.6+b.rain*.6,0,1)*(1-o.dark),o.rain=b.rain},jumps:b=>A(b).key!==o.key,season(b,M){let{d:w,on:C,act:P,h:O,key:F}=A(b),V=Object.assign(o.here,O);if(o.iced=b.iced,o.autumn=C(258,334),o.leafy=C(135,300),o.act=P,M&&F===o.key)return;o.key=F;let B=[-.42,-2.62];xe.uNest.value.set(...B,V.nest?1:0),o.father.family=V.nest?"nest":V.brood?"brood":null,d.off=!V.brood,V.nest?d.at.set(B[0],rt(...B)+.13,B[1]):V.brood&&(d.goal.set(-.45,-1.25,-1.6),d.at.copy(d.goal),d.next=0);let X=d.at.clone(),k=C(165,262)?1:C(263,318)?.5:w>318||w<100?.22:.14,re=o.act<.4;l.forEach((J,$)=>{J.off=$===2&&!V.brood,J.deep=re,J.next=0,J.fish.forEach((ae,L)=>{ae.L0??(ae.L0=ae.L),ae.L=ae.L0*($<2?b.growth:1),ae.r=ae.L*.16,ae.out=J.off||$<2&&L>=Math.ceil(J.fish.length*k),ae.hidden=ae.out,ae.gone=0,ae.alarm=0;let he=$<2&&re?h[$][0]:a[$][0];ae.pos.set(he[0]+z(-.2,.2),he[1]+z(-.08,.08),he[2]+z(-.2,.2))});let ne=$<2&&re?h[$][0]:a[$][0];$<2&&(J.goal.set(...ne),J.at.copy(J.goal))}),d.at.copy(X),d.goal.copy(X),o.perch.depth=re?-.42:0,o.perch.way=[];for(let J of r)J.settle(o);c.season(b)},freeCam(b){if(t.has("follow")){let F={...o,bass:r[0],perch:o.perch.fish[0],fry:o.fry.fish[0]}[t.get("follow")],V=+(t.get("d")||.8),B=+(t.get("a")||1.57)+(t.has("rel")?F.yaw:0),X=+(t.get("e")||-.2);b.position.set(F.pos.x+V*Qh(B)*Qh(X),F.pos.y+V*jh(X),F.pos.z+V*jh(B)*Qh(X)),b.lookAt(F.pos),b.updateMatrixWorld();return}let[M,w,C,P,O]=t.get("free").split(",").map(Number);b.position.set(M,w,C),b.rotation.set(O||0,P||0,0,"YXZ"),b.updateMatrixWorld()},step(b,M){o.t=M,_(),o.room.step(b);for(let C of v)C.think(b,o),C.step(b);if(o.sunfish.think(b,o),o.sunfish.step(b),o.rain>.25&&!o.iced&&z()<o.rain*b*45){let C=-.7-2.6*z(),P=z(-1,1)*o.edge(C,0);s.add(se(P,-.02-.03*z(),C),se(0,-.16,0),z(6e-4,.0019),5,0)}o.perch.step(b,o),o.fry.step(b,o),c.step(b,M),s.step(b);for(let C of r)!C.brood&&C.v/C.L>1.6&&o.fry.scare(C.pos,C.L*.9);for(let[C,P]of m)P.forEach((O,F)=>O.write(C,F)),C.flush();let w=[...v,...c.bodies()];for(let C=0;C<10;C++){let P=w[C];P&&!P.hidden?R[C].set(P.pos.x,P.pos.y,P.pos.z,P.L*.3):R[C].set(0,50,0,.1)}}}}var Ye=(i,e={},...t)=>{let n=Object.assign(document.createElement(i),e);return n.append(...t),n},gl=i=>{let e=Math.round(i*60)%1440,t=Math.floor(e/60);return`${t%12||12}:${String(e%60).padStart(2,"0")} ${t<12?"am":"pm"}`},Pm=(i,e,t,n)=>{let s=e.map(([a,h])=>Ye("button",{type:"button",textContent:h,onclick:()=>{n(a),r()}})),r=()=>s.forEach((a,h)=>a.setAttribute("aria-pressed",e[h][0]===t()));r();let o=Ye("div",{className:"set picks",role:"group",ariaLabel:i},Ye("span",{textContent:i}),...s);return o.mark=r,o},Rm=(i,e,t,n)=>{let s=Ye("select",{onchange:()=>{n(s.value),s.blur()}},...Object.entries(e).map(([o,a])=>Ye("option",{value:o,textContent:a.name||a})));s.value=t();let r=Ye("label",{className:"pick"},i,s);return r.show=()=>(s.value=t(),s.options[0].textContent=mn()?`${i}: now`:"Now",s),r};function eu(i,e){let t={now:"Now"},n=Rm("Season",{...t,...Vr},()=>i.season,l=>{e("season",l),a()}),s=Rm("Weather",{...t,...ps},()=>i.weather,l=>{e("weather",l),a()}),r=Ye("output"),o=Ye("input",{type:"range",min:0,max:24,step:.05,oninput:()=>{e("hour",+o.value),a()},onchange:()=>o.blur()}),a=()=>{n.show();for(let l of s.show().options)l.disabled=l.value!=="now"&&!i.allowed(l.value);document.activeElement!==o&&(o.value=i.h),r.textContent=i.hour==="now"?"Now":gl(i.h),h.disabled=i.season==="now"&&i.weather==="now"&&i.hour==="now"},h=Ye("button",{type:"button",className:"now",textContent:"Everything now",onclick:()=>{e("hour","now"),e("weather","now"),i.season!=="now"&&e("season","now"),a(),h.blur()}});return a(),setInterval(a,1500),[n,s,Ye("label",{className:"time"},"Time",o,r),h]}function Lm(i,e=n=>i.call(n),t=()=>!0){let n=i.names.filter(r=>!/night|hunts/i.test(r)).map(r=>Ye("button",{type:"button",textContent:r,onclick:o=>{e(r),o.target.blur(),_s()}})),s=()=>n.forEach(r=>{r.disabled=!i.here(r.textContent)||!t(r.textContent),r.title=r.disabled?"Not here at this time":""});return s(),setInterval(s,700),[Ye("div",{className:"calls"},...n)]}function Im(){let i=Ye("p",{id:"words"});document.body.append(i);let e=0,t=(n,s=5)=>{n&&(i.textContent=n),i.className=n?"on":"",e=s};return t.step=n=>{e>0&&(e-=n)<=0&&(i.className="")},t}var Dm=matchMedia("(max-width: 760px), (max-height: 480px)"),cd=matchMedia("(pointer: coarse)"),Jr=()=>cd.matches,mn=()=>cd.matches||Dm.matches,Nm=()=>{},ld=()=>{},hd=()=>ld(),_s=()=>Nm();function tu(i,e=!1){let t=Ye("button",{id:"show",type:"button"}),n=document.querySelector("canvas"),s,r=()=>{t.className="",clearTimeout(s),s=setTimeout(()=>{t.className=e?"":"rest"},6e3)},o=l=>{e=l,i.classList.toggle("shut",!l),t.textContent=l?"Hide controls":"Show controls",t.setAttribute("aria-expanded",l),r()},a=()=>{let l=mn();document.documentElement.classList.toggle("phone",l),l&&(i.classList.remove("off"),document.body.style.cursor="")};t.setAttribute("aria-controls","ui"),t.onclick=()=>o(!e),document.body.append(t);let h=e;o(!1),ld=()=>{ld=()=>{},h&&mn()&&innerHeight>innerWidth&&o(!0)},n.addEventListener("pointerdown",()=>{mn()&&o(!1)}),addEventListener("pointerdown",r),addEventListener("keydown",l=>{l.key==="Escape"&&mn()&&o(!1)}),Nm=()=>{mn()&&o(!1)},Dm.addEventListener("change",a),cd.addEventListener("change",a),a()}var{min:zm,max:vl,sqrt:Fm,round:kb}=Math,Um=(i,e,t)=>vl(e,zm(t,i)),Bb=.66,ud=.5;function km({gl:i,draw:e,size:t}){let n=i.getContext(),s=new Uint8Array(4),r={rate:60,every:1,iv:16.7,scale:1,top:1,picks:[]},o=()=>{i.setRenderTarget(null),n.readPixels(0,0,1,1,n.RGBA,n.UNSIGNED_BYTE,s)},a=x=>{o();let _=performance.now();for(let y=0;y<x;y++)e();return o(),(performance.now()-_)/x},h=x=>t(r.scale=x,r.top),l=()=>{r.every=vl(1,kb(1e3/r.iv/r.rate))},d=0,u=0,m=0,c=0,v=0,p=!1,g=()=>{r.top=zm(devicePixelRatio||1,2,Fm(26e5/(innerWidth*innerHeight))),h(r.top),a(1);let x=a(3),_=0;if(x>250)r.rate=20,h(r.top*ud);else{h(r.top*.6),a(1),_=a(3);let y=vl(.001,(x-_)/(r.top*r.top*.64)),A=vl(0,x-y*r.top*r.top),S=R=>Fm(vl(0,Bb*1e3/R-A)/y)/r.top;r.rate=S(60)>=.62?60:S(30)>=ud?30:20,h(r.top*Um(S(r.rate),ud,1))}r.picks.push([+x.toFixed(1),+_.toFixed(1),+r.scale.toFixed(2),r.rate]),r.picks.length>6&&r.picks.shift(),l(),e(),v=performance.now(),u=m=c=0},f=()=>new Promise(x=>{let _=[],y=0,A=S=>{y&&_.push(S-y),y=S,_.length<13?requestAnimationFrame(A):(_.sort((R,b)=>R-b),r.iv=Um(_[6],3,50),l(),x())};requestAnimationFrame(A)});return{P:r,async start(){g(),await f()},skip:()=>++d%r.every,seen(x,_){if(x>400){u=m=0;return}if(u+=x,m++,u<3e3)return;let y=u/m,A=r.every*r.iv;u=m=0,c=y>A*1.35?c+1:0,y<A*.7?(r.iv=y/r.every,l()):c>1&&_-v>2e4?a(2)>A*.8?g():(r.iv=y/r.every,l(),c=0,v=_):!p&&_-v>2e4&&(r.rate<60||r.scale<r.top*.9)&&(p=!0,g())}}}var Bm=[["pond","Underwater","./"],["line","Waterline","line.html"],["days","Any day since 1940","days.html"],["fishing","Fishing","fishing.html"],["ice","Ice fishing","fishing.html?season=winter&hour=12&weather=sun"]];function nu(i,e="pond"){let t=Bm.map(([,r])=>Ye("a",{textContent:r})),n=r=>r==="pond"||r==="line",s=()=>{let r=e==="fishing"&&i.env?.iced?"ice":e,o=new URLSearchParams;if(n(e))for(let a of["season","weather","hour"])i[a]!=="now"&&o.set(a,a==="hour"?(+i.hour).toFixed(2):i[a]);Bm.forEach(([a,,h],l)=>{t[l].href=n(a)&&String(o)?h+"?"+o:h,a===r?t[l].setAttribute("aria-current","page"):t[l].removeAttribute("aria-current")})};return s(),setInterval(s,400),Ye("nav",{className:"views",ariaLabel:"View"},...t)}var Om=i=>Math.round(i*9/5+32)+"\xA0\xB0F",Ob=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],Vm=i=>{let e=Math.round(i*60)%1440,t=Math.floor(e/60);return`${t%12||12}:${String(e%60).padStart(2,"0")} ${t<12?"am":"pm"}`};function fd(i){let e=Os(),t=i.live,n=i.season==="now"&&i.weather==="now"&&i.hour==="now",s=i.env,r=s.iced?`ice ${Math.max(1,Math.round(s.ice*39.4))} in`:`water ${Om(s.water)}`;return[n?"Now at Lily Pond":i.season==="now"?"Lily Pond":Vr[i.season].name,`${i.season==="now"?`${Ob[e.month-1]} ${e.day}, `:""}${Vm(i.h)}`,i.weather!=="now"?ps[i.weather].name.toLowerCase():t?`${t.name}${i.season==="now"?", "+Om(t.air):""}`:i.failed?"no weather data, typical weather":"weather loads",r].join(" \xB7 ")}var dd=()=>Object.assign(document.createElement("a"),{className:"credit",href:"https://open-meteo.com/",target:"_blank",rel:"noreferrer",textContent:"Weather data: Open-Meteo"});function Gm({world:i,life:e,change:t}){let n=document.getElementById("ui");if(!e.names.length)return;let s=(f,x={},..._)=>{let y=Object.assign(document.createElement(f),x);return y.append(..._),y},r=s("output",{id:"status"}),o=(f,x)=>{let _=s("select",{onchange:()=>t(f,_.value)},s("option",{value:"now",textContent:"Now"}),...Object.entries(x).map(([y,{name:A}])=>s("option",{value:y,textContent:A})));return _},a=o("season",Vr),h=o("weather",ps),l=s("output"),d=s("input",{type:"range",min:0,max:24,step:.05,oninput:()=>{t("hour",+d.value),c()}}),u=s("button",{type:"button",className:"now",textContent:"Everything now",onclick:()=>{t("hour","now"),t("weather","now"),i.season!=="now"&&t("season","now")}}),m=e.names.map(f=>s("button",{type:"button",textContent:f,onclick:()=>{e.call(f),_s()}}));n.append(nu(i),r,s("div",{className:"row"},s("label",{className:"pick"},"Season",a),s("label",{className:"pick"},"Weather",h),s("label",{className:"time"},"Time",d,l),u),s("div",{className:"row"},s("div",{className:"calls"},...m),s("span",{className:"key",textContent:"H hides this bar"})));function c(){let f=i.season==="now"&&i.weather==="now"&&i.hour==="now";a.value=i.season,h.value=i.weather,a.options[0].textContent=mn()?"Season: now":"Now",h.options[0].textContent=mn()?"Weather: now":"Now",(document.activeElement!==d||i.hour==="now")&&(d.value=i.h),l.textContent=i.hour==="now"?"Now":Vm(i.h),u.disabled=f;for(let x of h.options)x.disabled=x.value!=="now"&&!i.allowed(x.value);m.forEach((x,_)=>{x.disabled=!e.here(e.names[_]),x.title=x.disabled?"Not here in this season":"",x.ariaLabel=e.names[_]}),r.textContent=fd(i)}i.onChange=c,c(),setInterval(c,5e3),n.append(dd());let v,p=!1,g=()=>{p||mn()||(n.classList.remove("off"),document.body.style.cursor="",clearTimeout(v),v=setTimeout(()=>{mn()||(!n.matches(":hover")&&!n.contains(document.activeElement)?(n.classList.add("off"),document.body.style.cursor="none"):g())},5e3))};addEventListener("pointermove",g),addEventListener("keydown",f=>{f.key.toLowerCase()==="h"&&!f.metaKey&&!f.ctrlKey&&!mn()&&(p=!p,n.classList.toggle("off",p)),g()}),n.addEventListener("click",f=>{f.target.tagName==="BUTTON"&&f.target.blur()});for(let f of[a,h,d])f.addEventListener("change",()=>f.blur());tu(n),g()}var{sin:xt,cos:ia,PI:jt,hypot:Hm,max:Ot,min:Tn,exp:Wm,abs:Ji,sqrt:iu,atan2:Q5,asin:eT,round:Xm,floor:Vb,log10:Gb,pow:xl}=Math,ln=-1.42,Ki=-.12,yl=.127,Ii={worm:{name:"Soft worm",L:.15,sink:.16,vmax:1.5,tau:.11,soft:.16,hint:"The soft worm sinks slowly. Lift it a little, then let it sink. Bass often take it while it sinks.",next:"Lift the worm a little, then let it sink."},plug:{name:"Minnow plug",L:.09,sink:.02,vmax:.85,tau:.16,soft:.42,swims:!0,hint:"The minnow plug swims like a small fish. Keep it moving at an even speed.",next:"Keep the lure swimming."},popper:{name:"Popper",L:.062,sink:0,vmax:1.7,tau:.07,soft:.16,hint:"The popper floats. Give it a short pull, then wait until the rings are gone. Best in the evening.",next:"Give the popper a short pull, then wait."},jig:{name:"Ice jig",L:.046,sink:.42,vmax:1.3,tau:.07,soft:.16,hint:"Lift the jig a little, then let it sink. Fish are slow in cold water.",next:"Lift the jig a little, then let it sink."}},pd=(i,e=44,t=20,n=1,s=0)=>{let r=[],o=[],a=[],h=t+1;for(let d=0;d<=e;d++)for(let u=0;u<=t;u++){let m=d/e,c=u/t*2*jt,v=i(m);if(r.push(m-.5,v*ia(c),v*xt(c)*n),o.push(u/t,m),d<e&&u<t){let p=d*h+u;a.push(p,p+h,p+1,p+1,p+h,p+h+1)}}if(s){let d=i(1),u=r.length/3;for(let m=0;m<=5;m++)for(let c=0;c<=t;c++){let v=1-m/5,p=c/t*2*jt;if(r.push(.5-s*(1-v*v),d*v*ia(p),d*v*xt(p)*n),o.push(c/t,2),m<5&&c<t){let g=u+m*h+c;a.push(g,g+h,g+1,g+1,g+h,g+h+1)}}}let l=new Qe;return l.setAttribute("position",new Fe(r,3)),l.setAttribute("uv",new Fe(o,2)),l.setIndex(a),l.computeVertexNormals(),l},ta=(i,e)=>Kn(Array.from({length:i},(t,n)=>{let s=new $a(new as([[0,.002],[0,-.012],[6e-4,-.0175],[.004,-.0208],[.008,-.0185],[.0092,-.0125]].map(([r,o])=>se(r*e,o*e,0))),22,55e-5*e,6);return s.rotateY(n/i*2*jt+.5),s})),na=()=>Ze({bulk:!0,f:"alb=vec3(.045,.042,.038);gl=.95;sil=.35;"});function Hb(i){let e={},t=n=>{let s=new lt;return s.visible=!1,i.add(s),e[n]=s};{let n=t("worm"),s=r=>.0046*Tn(1,iu(r*9)*.8+.15,iu((1-r)*9)*.8+.15)*(Ji(r-.56)<.045?1.13:1);n.body=new zt(7,46,12,s,Ze({f:"float n=fbm(vec3(vUv*vec2(9.,60.),3.));alb=mix(vec3(.085,.094,.026),vec3(.046,.052,.017),n);alb=mix(alb,vec3(.008),step(.66,vn(vec3(vUv*vec2(14.,110.),9.))));gl=.55;tr=vec3(.030,.034,.010);"})),n.hook=new Ue(ta(1,1.25),na()),n.add(n.body,n.hook)}{let n=t("plug"),s=new Ue(pd(d=>.092*xl(Ot(0,xt(jt*xl(Tn(1,d*.985+.012),.88))),.72)+.004,48,22,.74),Ze({bulk:!0,f:`
      float y=vL.y,x=vL.x,back=smoothstep(.012,.058,y),bel=smoothstep(-.040,-.072,y),bars=smoothstep(.25,.75,.5+.5*sin(x*46.))*smoothstep(-.02,.03,y)*(1.-back)*step(x,.22);
      float sc=smoothstep(.35,.5,length(fract(vec2(x*46.+floor(y*70.)*.5,y*70.))-.5));
      alb=mix(vec3(.13,.13,.105)*(1.-.22*sc),vec3(.020,.034,.014),back);alb=mix(alb,vec3(.040,.055,.025),bars*.7);alb=mix(alb,vec3(.18,.080,.024),bel);sil=.42*(1.-back)*(1.-bel);gl=.95;
      float e=length(vL.xy-vec2(.335,.018));alb=mix(alb,vec3(.36,.29,.08),smoothstep(.027,.024,e));alb=mix(alb,vec3(.004),smoothstep(.016,.013,e));if(e<.027)sil=0.;
      float gi=abs(length(vL.xy-vec2(.36,.0))-.125);alb=mix(alb,vec3(.30,.035,.018),smoothstep(.010,.004,gi)*step(x,.27)*step(-.05,y)*step(y,.03));`})),r=new Ro(.105,20,-jt/2,jt);r.scale(1.25,1,1),r.rotateX(jt/2),r.rotateZ(-.72),r.translate(.455,-.022,0);let o=new Ue(r,Ze({f:"alb=vec3(.16,.16,.13);tr=vec3(.30,.30,.24);gl=1.;"})),a=new Ue(ta(3,.8/.09),na()),h=new Ue(ta(3,.8/.09),na());a.position.set(.1,-.088,0),h.position.set(-.5,-.01,0),h.rotation.z=-.9;let l=new lt;l.scale.setScalar(.09),l.add(s,o,a,h),n.add(l),n.h1=a,n.h2=h}{let n=t("popper"),s=new Ue(pd(d=>.165*xl(d,.55)*(1-.1*xt(jt*d))+.012,34,22,1,.12),Ze({bulk:!0,f:`
      float back=smoothstep(-.03,.05,vL.y);alb=mix(vec3(.105,.10,.055),vec3(.034,.060,.012),back);float s=vn(vL*17.+4.);alb=mix(alb,vec3(.012,.020,.008),smoothstep(.60,.68,s)*back);gl=.95;
      float e=length(vec2(vL.x-.24,vL.y-.075));alb=mix(alb,vec3(.22,.16,.02),smoothstep(.052,.046,e));alb=mix(alb,vec3(.004),smoothstep(.028,.022,e));if(vUv.y>1.5)alb=vec3(.42,.030,.018);`})),r=[];for(let d=0;d<16;d++){let u=new Zt(.72*z(.7,1.1),.035,8,1);u.translate(-.36,0,0);let m=u.attributes.position,c=z(6.28),v=z(.03,.22);for(let p=0;p<m.count;p++){let g=-m.getX(p);m.setY(p,m.getY(p)*xt(jt*Ae(g*1.2+.1,0,1))+ia(c)*v*g),m.setZ(p,xt(c)*v*g)}u.rotateX(c*.5),u.translate(-.47,0,0),u.computeVertexNormals(),r.push(u)}let o=new Ue(Kn(r),Ze({f:"float n=vn(vL*22.);alb=mix(vec3(.075,.07,.042),vec3(.018,.022,.008),step(.55,n)*.8);tr=alb*.5;"})),a=new Ue(ta(3,.75/.062),na()),h=new Ue(ta(3,.75/.062),na());a.position.set(.05,-.14,0),h.position.set(-.5,0,0),h.rotation.z=-1.1;let l=new lt;l.scale.setScalar(.062),l.add(s,o,a,h),n.add(l),n.h1=a,n.h2=h}{let n=t("jig"),s=new Ue(pd(a=>.118*xl(Ot(0,xt(jt*xl(Tn(1,a*.97+.02),1.35))),.8)+.01,40,20,.34),Ze({bulk:!0,f:"float h=fract(vL.x*6.+vL.y*1.5),e=smoothstep(.42,.5,abs(h-.5));alb=mix(vec3(.34,.33,.30),vec3(.42,.27,.07),smoothstep(.06,-.12,vL.x));alb*=mix(1.,.72,e*.5);sil=.75;gl=1.;alb=mix(alb,vec3(.36,.022,.014),smoothstep(-.33,-.38,vL.x));if(vL.x<-.36)sil=.05;"})),r=new Ue(ta(3,.62/.046),na());r.position.set(-.5,0,0),r.rotation.z=-jt/2;let o=new lt;o.scale.setScalar(.046),o.rotation.z=jt/2,o.add(s,r),n.add(o),n.spin=o,n.h1=r,n.h2=r}for(let n in e)wn(e[n],0,1);return e}function Wb(i){let e=new lt,t={...xe,uT:{value:.3}},n=bt+"varying vec3 vW,vL,vN;void main(){vL=position;vN=mat3(modelMatrix)*normal;vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",s="vec3 up=uSkyCol/max(uPass,.04);",r=new Ue(new Ro(yl,48).rotateX(jt/2),new Kt({uniforms:t,side:Pt,transparent:!0,vertexShader:n,fragmentShader:bt+`varying vec3 vW,vL,vN;uniform float uT;
    void main(){if(uMir>.5)discard;${s}float a=atan(vL.z,vL.x),r=length(vL.xz)/${yl},lim=.965+.010*sin(a*3.+1.)+.005*sin(a*8.);if(r>lim+.02)discard;
      vec3 d=normalize(vW-cameraPosition);vec2 p=vL.xz,h=d.xz;float A=dot(h,h),B=dot(p,h),C=dot(p,p)-${yl}*${yl},k=(-B+sqrt(max(0.,B*B-A*C)))/max(A,1e-4),y=k*d.y,top=uT*.92;vec3 c;vec3 sun=uSunCol*max(uSunAir.y,0.)*.5;
      if(y>top){vec2 q=(p+h*(top/d.y))*9.;c=up*vec3(.95,1.,1.04)*(1.25+.25*sin(q.x*2.+uTime*1.7)*sin(q.y*2.3-uTime*1.3))+sun*.6;}
      else{float v=y/top;vec2 w=p+h*k;float an=atan(w.y,w.x);c=(up*.62+sun*.7)*mix(vec3(.16,.30,.28),vec3(.74,.90,.94),pow(v,.9))*(.88+.10*sin(y*330.+an)+.14*(vn(vec3(an*4.,y*26.,3.))-.5));c*=mix(.72,1.,smoothstep(.0,.10,v));}
      c*=1.-.35*smoothstep(lim-.09,lim,r);gl_FragColor=vec4(fog(c,vW),smoothstep(lim+.02,lim-.01,r));}`}));r.position.set(Ki,-.006,ln);let o=new Ue(new Tr(1,1,1,40,24,!0).translate(0,-.5,0),new Kt({uniforms:t,side:Pt,transparent:!0,depthWrite:!1,blending:Pr,vertexShader:bt+`varying vec3 vW,vN;varying float vD;void main(){float d=-position.y,D=d*1.7;vD=d;vec3 ax=normalize(mix(vec3(0.,1.,0.),uSun,.55*smoothstep(.02,.4,dot(uSunCol,vec3(.33))/max(dot(uSkyCol,vec3(.33))*4.,1e-3))));float r=${yl}*(.93+.95*d);vec3 P=vec3(${Ki},-.012,${ln})-ax*D+vec3(position.x*r,0.,position.z*r);vW=P;vN=vec3(position.x,0.,position.z);gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,fragmentShader:bt+`varying vec3 vW,vN;varying float vD;void main(){if(uMir>.5)discard;${s}vec3 V=normalize(cameraPosition-vW);vec2 v=normalize(V.xz),n=normalize(vN.xz);float f=abs(dot(v,n));vec3 c=(up+uSunCol*.55*max(uSunAir.y,0.))*exp(-uKd*vD*1.7*1.35)*vec3(.040,.034,.022)*pow(f,2.2)*(1.-smoothstep(.55,1.,vD))*(.85+.3*vn(vec3(vW.xz*7.,vW.y*2.-uTime*.05)));gl_FragColor=vec4(c*exp(-uC*length(cameraPosition-vW)*.6),1.);}`}));return e.add(r,o),wn(e,0),e.visible=!1,e.uT=t.uT,i.add(e),e}var qm=i=>{let e=Xm(i*39.37*4);return(e>>2)+["","\xBC","\xBD","\xBE"][e&3]+" in"},qb={bass:[-5.528,3.273],perch:[-5.122,3.136],sunfish:[-5.179,3.237]},Xb=(i,e,t)=>{let[n,s]=qb[e],r=Ot(1,Xm(10**(n+s*Gb(i*1e3))*t/28.35));return r<16?`${r} oz`:`${Vb(r/16)} lb ${r%16} oz`},Yb={bass:"Largemouth bass",perch:"White perch",sunfish:"Pumpkinseed"};function Ym({scene:i,cam:e,life:t,world:n,change:s,canvas:r,fin:o}){let a=t.W,h=Hb(i),l={kind:"worm",pos:se(.35,-.02,ln),v:se(),want:se(.35,-.5,ln),act:0,still:0,swim:0,yaw:jt,pitch:0,roll:0,L:.15,in:!0,near:!1,get hidden(){return!this.in},set hidden(T){},set gone(T){},r:.01},d=Wb(i),u=()=>n.env.iced,m=null,c="worm",v=0,p=null,g=null,f=0,x=0,_=0,y=0,A=0,S=0,R=1.5,b=new zt(4,26,5,T=>Ot(16e-5,xe.uPx.value*.62*R),Ze({f:"alb=vec3(.20,.21,.15);tr=alb;gl=.6;cov=.52;"}));wn(b,0,1),i.add(b);let M=se(),w=se(),C=se(),P=se(),O=se(),F=Im();a.noTouch=!0;try{y=+localStorage.getItem("pond.fishing.longest")||0}catch{}let V=new Rr,B=new Ne,X=(T,D)=>{if(u())return l.want.set(Ki+Ae((T-Ki)*.12,-.07,.07),Ae(D,rt(Ki,ln)+.02,-.05),ln);l.want.set(Ae(T,-a.edge(ln,-.06),a.edge(ln,-.06)),Ae(D,rt(T,ln)+.02,-.012),ln)},k=Jr()?"your finger":"the mouse",re=null,J=T=>{let D=T.pointerType==="touch";if(D&&(T.target!==r||re&&re.id!==T.pointerId))return;B.set(T.clientX/innerWidth*2-1,1-T.clientY/innerHeight*2),V.setFromCamera(B,e);let{origin:H,direction:q}=V.ray,Q=(ln-H.z)/Tn(-.001,q.z),ce=H.x+q.x*Q,me=H.y+q.y*Q,ee=l.want;if(k=D?"your finger":"the mouse",!D)return X(ce,me);if(T.type==="pointerdown")!p&&l.in&&ee.copy(l.pos);else if(re)X(u()?Ki+(ee.x-Ki)/.12+ce-re.x:ee.x+ce-re.x,ee.y+me-re.y);else return;re={id:T.pointerId,x:ce,y:me}},$=T=>{re?.id===T.pointerId&&(re=null,!p&&Ii[l.kind].sink>.1&&(l.want.y=rt(l.want.x,ln)+.02))};addEventListener("pointermove",J),addEventListener("pointerdown",J),addEventListener("pointerup",$),addEventListener("pointercancel",$);function ne(T){if(p||g)return p&&F("Land this fish first. Then you can change the lure.");l.kind=T,l.L=Ii[T].L,ae(l.want.x);for(let D of a.bass)D.wary=Tn(D.wary||0,3);F(Ii[T].hint,9)}function ae(T){u()&&(T=Ki),l.in=!0,l.pos.set(T,u()?-.06:-.02,ln),l.v.set(0,-.4,0),L(l.pos,.35,5)}function L(T,D=1,H=12){if(u())return a.fx.bubbles(se(T.x,Tn(-.05,T.y),T.z),H*.5|0,.03,.003);rn(T.x,T.z,D*1.5),a.fx.bubbles(se(T.x,Tn(-.03,T.y),T.z),H,.03+.05*D,.004)}function he(T){let D=Ii[l.kind],H=l.pos,q=l.v,Q=l.want;if(p){f+=((p.pull<.05?1:0)-f)*Ge(T,.15);return}if(g?.on){f+=(0-f)*Ge(T,.15);return}let ce=l.kind==="popper",me=Q.x-H.x,ee=(ce?-.006:Q.y)-H.y,be=Hm(me,Ot(0,ee)),Re=Tn(D.vmax,be/D.soft),Ie=be>.004?me/be*Re:0,Ee=ee>0?be>.004?ee/be*Re:0:Ot(ee/.25,-Ot(.03,D.sink));l.kind==="plug"&&ee<=0&&(Ee=Ot(ee/.3,-.09-Ji(Ie)*.55)),ce&&(Ee=ee/.08),q.x+=(Ie-q.x)*Ge(T,D.tau),q.y+=(Ee-q.y)*Ge(T,D.tau),q.z+=((ln-H.z)*3-q.z)*Ge(T,.3),H.addScaledVector(q,T),ei(H,.01,O,-.004),H.add(O),ce||(H.y=Tn(H.y,-.02));let Oe=q.length();l.act+=(Oe-l.act)*Ge(T,.16),l.still=Oe<.1?l.still+T:0,l.swim=Ae(l.swim+(l.act>.13?T:-3*T),0,3),f+=((be<.02||ee<-.03&&Ji(me)<.05?1:0)-f)*Ge(T,.25),ce&&Oe>.42&&(x-=T)<0&&(x=.3,rn(H.x,H.z,.9),a.fx.bubbles(se(H.x+(q.x>0?.03:-.03),-.03,H.z),7,.02,.0035)),!ce&&H.y<rt(H.x,H.z)+.03&&Oe>.12&&z()<T*9&&a.fx.silt(H,1,.035),Ji(q.x)>.06&&(l.yaw=q.x>0?0:jt)}let G=2.35,K=(T,D=.14)=>{T.prey=l,T.bit=!1,T.tasted=!1,T.mood("coil",D)},te=(T,D)=>{D&&!T.usual?(T.usual=[T.turn,T.tau,T.top],T.turn=12,T.tau=.04):!D&&T.usual&&([T.turn,T.tau,T.top]=T.usual,T.usual=null)};function ve(T,D,H){if(p?.f===T)return ke(D);let q=T.prey===l&&(T.m==="coil"||T.m==="strike");if(te(T,q),g?.f===T&&(g.on||T.hidden)){T.go=0;return}if(T.wary=Ot(0,(T.wary||0)-D),T.fresh&&Ji(T.pos.x)>a.edge(T.pos.z,.3)&&(T.fresh=!1,T.L=T===a.father?z(.31,.4):z(.23,.53),T.r=T.L*.15,T.wary=z(8,20)),q){if(T.top=T.pos.y<-.08?-2:T.usual[2],T.m==="strike"&&!T.bit){T.T=.6,T.t<.42&&(T.burst=.05);let me=T.mouth(w),ee=me.distanceTo(l.pos);T.aim.copy(l.pos).addScaledVector(l.v,Tn(.22,ee/Ot(.6,T.v))),ee<T.L*.42&&l.pos.lerp(me,Ge(D,.035))}if(H(D,a),T.bit&&!T.tasted){if(T.tasted=!0,z()<(l.kind==="popper"?.68:.82))return Ce(T);F("It missed the hook. "+Ii[l.kind].next),T.away.copy(T.pos).sub(l.pos),T.mood("give",1.1),T.wary=z(5,11)}else T.m==="swallow"&&(T.tasted||F("It missed the lure. "+Ii[l.kind].next),T.mood("give",1),T.wary=z(2,5));return}if(T.m==="lure")return we(T,D);if(H(D,a),T.wary>0||T.m==="give"||T.m==="strike"||T.m==="charge"||!l.in||p)return;let Q=T.pos.distanceTo(l.pos);if(T.guards){l.pos.distanceTo(T.brood.at)<.6&&z()<D*1.6&&K(T,.1);return}let ce=M.copy(l.pos).sub(T.pos).dot(T.heading(P))/Ot(Q,.01);Q<G&&ce>-.55?(T.see=(T.see||0)+D*(.07+.6*Tn(1,l.act*1.7))*de(.22,1,a.act)*(1.35-Q/G)*(a.dark>.7?.5:1)*(T.L<.3?.55:1)*(a.iced?.85:1),T.see>.7&&!a.bass.some(me=>me!==T&&me.m==="lure")&&(T.see=0,T.keen=0,T.mood("lure",z(13,22)),p||F("A bass has seen the lure."))):T.see=Ot(0,(T.see||0)-D*.1)}function we(T,D){let H=Oe=>{p||F(Oe)},q=Ii[l.kind],Q=l.pos,ce=C.copy(Q).sub(T.pos),me=ce.length();ce.divideScalar(Ot(me,.01));let ee=T.L*.5+.12+.04*xt(T.age*.7),be=P.copy(Q).addScaledVector(ce,-ee),Re=me<ee+.24,Ie=l.act;if(be.y-=.025,T.drift.multiplyScalar(Wm(-D*3)),T.finT=me<1?.95:.55,T.jawT=T.gillT=0,me>ee+.09){let Oe=T.toward(be);T.go=Ae(Oe*2.6+(q.swims?Ot(0,l.v.dot(ce))/T.L:0),.3,q.swims?3.4:2)*de(.5,1,a.act)}else T.dir.copy(ce),T.go=0,T.drift.addScaledVector(ce,(me-ee)*D*2.4);Re&&!T.told&&(T.told=!0,H("It follows. "+q.next));let Ee;if(q.swims?(T.keen=Ot(0,T.keen+D*(l.swim>.3?Re?.2+.3*Tn(1,Ie/.3):.05:l.still>.5?-.35:0)*de(.45,1,a.act)),Ee=l.swim>1.8,Re&&l.still>.9&&!T.nudged&&(T.nudged=!0,H("Do not stop. "+q.next)),l.still||(T.nudged=!1)):(T.keen+=D*(Re?Ie>.035&&Ie<.8?.26+.5*Tn(1,Ie/.25):l.kind==="popper"&&l.still<4?.24:.05:Ie>.05?.05:0)*de(.45,1,a.act),l.still>3&&(T.keen-=D*.15),Ee=l.still>.22&&l.still<(l.kind==="popper"?2.6:1.7)||l.kind!=="popper"&&l.v.y<-.05&&Ji(l.v.x)<.15),!p&&Re&&T.keen>.5&&Ee&&z()<D*(q.swims?1.1:2.6)*T.keen)return T.told=!1,K(T,q.swims?.06:.14);if(!p&&Ie>1.45&&me<ee+.35&&z()<D*5)return T.told=!1,T.away.copy(T.pos).sub(Q),T.mood("give",1.8),T.wary=z(8,16),F("Too fast. The bass turned away.");(T.t>T.T||me>G+.5)&&(T.told=!1,T.wary=z(9,18),T.move(a),H("It lost interest."))}for(let T of a.bass){let D=T.think.bind(T);T.think=H=>ve(T,H,D)}for(let T of a.perch.fish)T.act=D=>{if(p?.f===T){ke(D),T.busy=.05;return}if(g?.f===T&&g.on){T.go=0,T.busy=.05;return}if(T.chase>0){T.chase-=D,T.toward(l.pos),T.go=a.iced?1.7:3.1,T.busy=.05,T.jawT=0;let H=T.mouth(w).distanceTo(l.pos);H<.07&&(T.jawT=1),(H<.034||!l.in||p)&&(T.chase=0,!p&&l.in&&z()<.5?Ce(T):T.flee(l.pos,.4));return}!p&&l.in&&l.kind!=="popper"&&l.act>.05&&l.act<1.3&&T.pos.distanceTo(l.pos)<.8&&z()<D*(a.iced?.055:.035*a.act)&&(T.chase=1.8)};let ze=T=>a.bass.includes(T)?"bass":T===a.sunfish?"sunfish":"perch";function Ce(T){te(T,!1),p={f:T,t:0,T:0,tired:0,slack:0,hand:0,strain:0,tip:l.want.clone(),up:0,air:0,pull:0,rest:!0,power:0,dir:se(0,-1,0)},T.turn0=T.turn,T.tau0=T.tau,T.alarm=T.burst=0,T.mood?.("hooked",99),T.nose=0,a.fry.scare(T.pos,.8),a.perch.scare(T.pos,.7),l.pos.y>-.12&&L(l.pos,1,16),F(ze(T)==="bass"?"A bass is on the line. Pull it up slowly.":"A white perch is on the line.",8)}function U(T){T.turn=T.turn0,T.tau=T.tau0,T.jawT=T.gillT=0,T.list=0,T.accel=T.accel0??T.accel}function Xe(T){let D=p.f;p=null,U(D),l.v.set(0,0,0),D.away.copy(D.pos).sub(l.pos).add(M.set(0,-.3,-.4)),D.mood?(D.mood("give",2.2),D.wary=z(40,80)):(D.busy=0,D.flee(l.pos,.8)),F(T)}function ke(T){let D=p.f,H=l.want,q=D.mouth(w),Q=Ot(.35,D.L/.4);p.t+=T,p.T-=T;let ce=C.copy(H).sub(q);ce.y=Ot(0,ce.y);let me=ce.length();if(ce.divideScalar(Ot(me,.001)),p.pull=Ae((me-.07)/.62,0,1),p.T<0)if(p.rest=!p.rest&&p.t>1.6&&z()<.35+.55*p.tired,p.rest)p.T=z(.5,1.3)*(1+p.tired);else{p.T=z(.6,1.6)*(1-.45*p.tired),p.power=z(.65,1)*(1-.78*p.tired)*(a.iced?.72:1);let le=z()<.3&&D.pos.y>-1.15&&p.tired<.7;p.dir.set(-ce.x*z(.2,1)+z(-.8,.8),le?1.2:-z(.05,.85),z(-.75,.45)),Ji(D.pos.x)>a.edge(D.pos.z,-.45)&&(p.dir.x=-Math.sign(D.pos.x)*z(.5,1)),D.pos.z>-1.15&&(p.dir.z=-.6),D.pos.z<-2.2&&(p.dir.z=.6),D.pos.y<-1.55&&(p.dir.y=z(.1,.6)),p.dir.normalize()}let ee=p.rest?0:p.power;D.dir.copy(p.rest?ce:p.dir),D.go=p.rest?.5:(1.2+3.6*ee)*Tn(1.5,iu(.32/D.L)),D.turn=5.5,D.tau=.1,D.nose=0,D.coast=0,D.finT=.35+.5*(p.rest?1:0),D.jawT=.5+.25*ee*xt(p.t*21),D.gillT=.45+.3*xt(p.t*5),ee&&(D.lag=de(D.lag,1*ee*xt(p.t*17),Ge(T,.04))),D.list=1.25*tt(p.tired,.62,1)*(p.rest?1:.3),D.pos.addScaledVector(ce,p.pull*(p.rest?1.05:.42)*(1+.5*p.tired)/iu(Q)*T),p.tired=Tn(1,p.tired+T*(.018+.075*p.pull*(p.rest?.5:1.3))/Q),p.hand=Tn(.9,p.hand*Wm(-T/.25)+Ot(0,P.copy(H).sub(p.tip).dot(ce))),p.tip.copy(H);let[be,Re,Ie,Ee]=a.iced?[.18,.42,2.4,.14]:[.3,.75,1.2,.22],Oe=ee&&p.t>.9?tt(p.hand,be,Re)*(.5+.5*ee):0;if(p.strain=Ae(p.strain+T*(Oe>0?Ie*Oe:-Ee),0,1.1),p.slack=p.pull<.03?p.slack+T:Ot(0,p.slack-T*2),l.pos.copy(q),l.act=0,l.still=0,p.strain>.45&&!p.warned&&(p.warned=p.t,F(`Too hard. Move ${k} slowly.`)),p.strain<.15&&(p.warned=0),p.slack>1.2&&!p.loose&&(p.loose=!0,F(`The line is loose. Move ${k} up.`)),p.slack||(p.loose=!1),p.air>0){p.air-=T,p.air<=0?(D.pos.y=-.14,D.v=D.L*2,D.pitch=-.7,p.dir.set(p.dir.x,-.9,p.dir.z).normalize(),p.T=.5,L(D.pos,1.7,34),D.hidden=!1):D.hidden=p.air<.52;return}if(!a.iced&&q.y>-.1&&ee>.35&&D.heading(P).y>.22&&D.v>D.L*1.7){p.air=.62,L(q,1.5,26),F("It jumps.");return}if(p.slack>3&&z()<T*.8)return Xe("The line was loose, and the fish threw the hook.");if(p.strain>1&&p.t-p.warned>3)return Xe("You pulled too hard. The hook came out.");let Z=p.t>22;Z&&(p.tired=1),p.up=p.tired>.6&&q.y>(Z?-.7:-.27)&&H.y>(Z?-.4:-.22)?p.up+T:Ot(0,p.up-T*.06),p.tired>.95&&D.pos.y<-.14&&(D.pos.y+=.14*T),p.tired>.62&&!p.said&&(p.said=!0,F("The fish is tired. Bring it to the surface.",6)),p.up>.45&&Y(D)}let Le=Ye("div",{id:"catch"});document.body.append(Le);function Y(T){let D=ze(T),H=.92+.22*T.seed;U(T),L(T.pos,1.3,26),p=null,l.in=!1,_++,g={f:T,t:0,x:Ae(T.pos.x,-1,1),on:!u(),end:u()?4.2:5,from:T.pos.clone(),yaw:T.yaw,pitch:T.pitch,roll:T.roll,side:ia(T.yaw)<0?-1:1},g.on?g.at=e.getWorldDirection(se()).multiplyScalar(Ot(.44,T.L*1.5)).add(e.position).add(M.set(0,-.05*T.L,0)):T.hidden=!0;let q=T.L>y;if(q){y=T.L;try{localStorage.setItem("pond.fishing.longest",y.toFixed(4))}catch{}}Le.replaceChildren(Ye("b",{textContent:Yb[D]}),Ye("span",{textContent:`${qm(T.L)} \xB7 ${Xb(T.L,D,H)}${q&&_>1?" \xB7 your longest":""}`})),Le.className="on",F(""),E()}function Se(T){g.t+=T;let{f:D,x:H,side:q,end:Q}=g,ce=g.t;if(g.on){let me=tt(ce,0,1.4);D.pos.lerpVectors(g.from,g.at,me),D.pos.x+=.012*xt(ce*1.3)*me,D.pos.y+=.008*xt(ce*.9)*me,D.yaw=g.yaw+xi((q>0?-.28:jt+.28)-g.yaw)*me+.09*xt(ce*.8)*me,D.pitch=de(g.pitch,.2,me)+.03*xt(ce*1.1),D.roll=de(g.roll,0,me)+.07*xt(ce*.63)*me,D.v=D.w=D.go=0,D.jawT=.4,D.gillT=.28+.26*xt(ce*4.2),D.finT=1,l.pos.copy(D.mouth(w)),l.v.set(0,0,0),ce>Q&&(g.on=!1,U(D),D.v=D.L*.5,a.fx.bubbles(D.mouth(w),5,.02,.003),Le.append(Ye("span",{textContent:"Released"})),D.mood?(D.away.set(q,-.22,-.95),D.mood("give",1.7),D.wary=60,D.fresh=!0):(D.busy=0,D.flee(M.copy(D.pos).add(P.set(-q*.3,.1,.3)),.8)))}else ce>Q&&D.hidden&&(D.hidden=!1,D.pos.set(H,-.16,ln-.1),D.v=D.L*.4,D.pitch=-.4,D.roll=0,D.yaw=H>0?jt-.5:.5,L(D.pos,1.1,24),Le.append(Ye("span",{textContent:"Released"})),D.mood?(D.away.set(H>0?-1:1,-.8,-.7),D.mood("give",1.7),D.wary=60,D.fresh=!0):(D.busy=0,D.flee(se(H,0,ln+.2),1)));ce>Q+1.7&&D.mood&&D.m!=="move"&&D.fresh&&!g.gone&&(g.gone=!0,D.spot=D.spot||[-1.35,-1.02,-2.35,-.15],D.pace=.8,D.way=[se((H>0?-1:1)*a.edge(-2.7,.7),-1.1,-2.7),se(...D.spot.slice(0,3))],D.mood("move")),ce>Q+2.8&&(Le.className="",g=null,ae(l.want.x))}function pe(T){let D=p?p.f:g?.on?g.f:null;for(let be in h)h[be].visible=(l.in||!!D)&&be===l.kind;let H=h[l.kind],q=l.pos,Q=l.v,ce=Q.length(),me=l.yaw===0?1:-1,ee=M.copy(q);if(l.kind==="worm"){let be=H.body.pts,Re=l.L/6,Ie=Ae(-Q.y*3.2,-1,1),Ee=A*2*jt*2.3;if(D){let Oe=ia(D.yaw)*.005,Z=-xt(D.yaw)*.005;for(let le=0;le<7;le++){let ye=le-3,De=Ji(ye)/3,_e=xt(A*2.1+ye)*.004*De;be[le].set(q.x+Oe+ye*Re*.17+_e,q.y-.008-l.L*.46*De*(.35+.65*De),q.z+Z+.01*De+ye*.002)}}else for(let Oe=0;Oe<7;Oe++){let Z=Oe-3,le=Ji(Z)/3;be[Oe].set(q.x+Z*Re*(1-.22*le*le*Ji(Ie))-Q.x*.035*le*le,q.y+le*le*.026*(Ie+.15)+.0045*le*xt(Ee+Z*1.1)*(ce>.02?1:.25),q.z+.01*le*le*xt(Ee*.8+Z))}H.body.update(),H.hook.position.set(q.x,q.y+.004,q.z),H.hook.rotation.set(0,me<0?jt:0,.2*xt(A*2)),ee.y+=.007}else if(l.kind==="jig")l.pitch+=(Ae(Q.y*.55,-.9,.5)*(Q.y<0?xt(A*23)*.5+.4:.25)-l.pitch)*Ge(T,.06),l.turn=(l.turn||0)+T*(1.1*xt(A*.7)+Q.y*9),H.position.set(q.x,q.y-.022,q.z),H.rotation.set(0,l.turn,l.pitch,"YZX"),H.h1.rotation.x=.25*xt(A*5),ee.y+=.001,D&&(H.rotation.set(D.roll,D.yaw,D.pitch,"YZX"),ee.copy(q));else{let be=l.kind==="popper",Re=Tn(1,ce*1.6),Ie=A*2*jt*(4+5*Re);l.pitch+=((be?.42*(1-Re):Ae(-.12-Q.y*.3,-.6,.5)*Re)-l.pitch)*Ge(T,.12),S+=((be&&!D&&!u()?ks(q.x,q.z):0)-S)*Ge(T,D?.1:.03),ee.y+=S,H.position.copy(q),H.position.y+=S,H.rotation.set(be?0:Re*.42*xt(Ie),(me>0?0:jt)+(be?0:Re*.2*xt(Ie+1)),l.pitch,"YZX"),D&&H.rotation.set(D.roll,D.yaw,D.pitch,"YZX");for(let Ee of[H.h1,H.h2])Ee.rotation.x=.3*xt(Ie*.5+Ee.position.x*9);ee.x+=me*ia(l.pitch)*l.L*.5,ee.y+=xt(l.pitch)*l.L*.5,D&&D.heading(ee).multiplyScalar(l.L*.5).add(q)}if(b.visible=l.in||!!D,R+=((g?.on?Ot(.44,g.f.L*1.5):1.5)-R)*Ge(T,.3),b.visible){let be=.012+(u()?0:Ji(ks(ee.x,ee.z))+.01),Re=!p&&g?.on,Ie=Re?ee.x+.16:l.want.x*.85+.55,Ee=1.7,Oe=Ae((be-ee.y)/(Ee-ee.y),.001,1),Z=de(ee.x,Ie,Oe),le=Re?ee.z-.04:de(ee.z,ln+.5,Oe),ye=p&&!p.rest?xt(A*90)*(.002*p.pull+.01*p.strain):0,De=f*Tn(.1,(be-ee.y)*.16);if(u()){let _e=.004*xt(A*1.1)+ye;for(let ge=0;ge<4;ge++){let Be=ge/3;b.pts[ge].set(de(ee.x,Ki,Be)+_e*xt(jt*Be),de(ee.y,0,Be),de(ee.z,ln,Be))}return b.update()}b.pts[0].copy(ee),b.pts[1].set(de(ee.x,Z,.33)-De+ye,de(ee.y,be,.33),de(ee.z,le,.33)),b.pts[2].set(de(ee.x,Z,.67)-De*.7-ye,de(ee.y,be,.67),de(ee.z,le,.67)),b.pts[3].set(Z,be,le),b.update()}}let Me,We;function Te(T){m=T,d.visible=T,p&&(U(p.f),p=null),!(!T&&l.kind!=="jig")&&(T&&l.kind!=="jig"&&(c=l.kind),l.kind=T?"jig":c,l.L=Ii[l.kind].L,g||ae(l.want.x),X(l.want.x,T?-1:-.5),We?.mark(),F(Ii[l.kind].hint,9))}function N(T){if(v=Ae(v+T*(l.act>.04&&l.act<1?1:-.35),0,9),v<3||p||g)return;let D=a.perch;if(D.call>0){D.call-=T;return}if(D.call=z(16,30),D.way=[se(Ki+z(-.3,.3),Ae(l.pos.y-.06,-1.5,-.5),ln-.42),se(Ki+z(-.25,.25),Ae(l.pos.y,-1.5,-.5),ln-.3),se((z()<.5?-1:1)*a.edge(-2.6,.2),-1.35,-2.6)],Hm(D.at.x,D.at.z)>3.6){let H=D.at.x<0?-1:1,q=se(H*a.edge(-2.8,.4),-1.2,-2.8);D.fish.forEach(Q=>Q.pos.add(M.copy(q).sub(D.at))),D.goal.copy(q),D.at.copy(q)}}let E=()=>{Me&&(Me.textContent=`${_?`Caught: ${_}`:"No fish yet"}${y?` \xB7 Longest: ${qm(y)}`:""}`)};function j(T){We=Pm("Lure",Object.entries(Ii).map(([q,{name:Q}])=>[q,Q]),()=>l.kind,q=>{ne(q),_s()}),Me=Ye("span"),E();let D=We.mark,H=[...We.querySelectorAll("button")];We.mark=()=>{D(),H.forEach((q,Q)=>{let ce=Object.keys(Ii)[Q]==="jig";q.disabled=ce!==!!u(),q.title=q.disabled?ce?"For winter with ice":"Not through the ice":""})},We.mark(),r.style.cursor="none",T.append(We,...eu(n,s),Me),F(`${k[0].toUpperCase()+k.slice(1)} moves the lure. ${Ii[l.kind].next}`,12)}return{ui:j,lure:l,aim:X,choose:ne,get H(){return p},get held(){return g},get caught(){return _},start:{season:"summer",hour:17.6,weather:"partly"},barAt:"top",busy:()=>!!(p||g),step(T,D){if(A=D,!!u()!==m&&Te(!!u()),m&&(d.uT.value=Ot(.08,n.env.ice),N(T)),g&&Se(T),o.near.value+=((g?.on?0:1)-o.near.value)*Ge(T,.3),he(T),pe(T),F.step(T),l.in&&!p&&l.act<.5)for(let H of a.young||[])!H.off&&H.at.distanceTo(l.pos)<.75&&H.t>(H.look||0)&&z()<T*.5&&(H.look=H.t+z(8,16),H.next=H.t+5,H.to=se(l.pos.x+z(-.1,.1),Ae(l.pos.y-.05,-1.7,-.2),l.pos.z-.12))}}}var{sin:Di,cos:sa,PI:Kr,max:si,min:Ni,abs:iT,sqrt:_l,floor:ji,ceil:sT,hypot:$b}=Math;function $m(i=4096,e=512,t=5){let n=Nn(t),s=new Float32Array(i*e*4),r=new Float32Array(i*e*4),o=(p,g)=>p+(g-p)*n();for(let p=0;p<s.length;p+=4)s[p]=r[p]=.26,s[p+2]=r[p+2]=.5;let a=e-34,h=(p,g,f,x,_,y)=>{let A=f+p[g+3]*(1-f),S=f/A;p[g]+=(x-p[g])*S,p[g+1]+=(_-p[g+1])*S,p[g+2]+=(y-p[g+2])*S,p[g+3]=A},l=(p,g,f,x,_,y)=>{if(g<0||g>=e)return;let A=((e-1-g)*i+(p%i+i)%i)*4;h(s,A,f,x,_,y),_!==1&&h(r,A,f,x,_,y)},d=(p,g,f,x,_,y,A=.75)=>{x=si(0,Ni(1,x));let S=o(-.5,.5),R=sa(S),b=Di(S),M=f*o(.8,1.15),w=si(.5,f*A*o(.8,1.15)),C=f+1;for(let P=ji(g-C);P<=g+C;P++)for(let O=ji(p-C);O<=p+C;O++){let F=O+.5-p,V=P+.5-g,B=(F*R+V*b)/M,X=(V*R-F*b)/w,k=(1-_l(B*B+X*X))*Ni(M,w)+.5;k>0&&l(O,P,Ni(1,k),x,_,y)}},u=(p,g,f,x,_,y,A,S)=>{let R=f-p,b=x-g,M=R*R+b*b||1,w=_/2,C=w+1,P=Ni(1,_);for(let O=ji(Ni(g,x)-C);O<=si(g,x)+C;O++)for(let F=ji(Ni(p,f)-C);F<=si(p,f)+C;F++){let V=F+.5-p,B=O+.5-g,X=si(0,Ni(1,(V*R+B*b)/M)),k=si(w,.5)+.5-$b(V-R*X,B-b*X);k>0&&l(F,O,Ni(1,k)*P,y,A,S)}};function m(p,g,f,x,_,y){let A=o(-.025,.025),S=g-f,R=f*[o(.13,.18),o(.2,.27),o(.2,.25)][x],b=w=>p+A*(g-w)+(x===1?Di((g-w)/f*5+_*9)*f*.006:0);u(p,g,b(S+f*.5),S+f*.5,si(1.3,f*.017),.3*y,.5,_),u(b(S+f*.5),S+f*.5,b(S),S+f*.03,si(.8,f*.008),.3*y,.5,_);let M=[.05,o(.24,.4),.08][x];if(x===1)for(let w=g-f*M;w>S+f*.015;){let C=(w-S)/(f*(1-M)),P=b(w),O=Ni(1,.16+1.25*C)*(C>.8?1-(C-.8)*1.6:1);for(let F of[-1,1]){if(n()<.13*C+.03)continue;let V=R*O*o(.55,1.18),B=o(.02,.2)+.3*(1-C),X=si(5,ji(V/.85));for(let k=0;k<X;k++){let re=n()**.8,J=P+F*V*re,$=w-V*B*re*re-o(-.6,1)*(1.2+3.4*Di(re*Kr*.85)),ne=(.16+.2*re+.16*(1-C)+(F<0?.1:0)+.12*(n()-.35))*y;d(J,$,o(1.2,2.7),ne,0,_,.62)}n()<.5&&u(P,w,P+F*V*.55,w-V*B*.3,.8,.2*y,.5,_)}w-=f*o(.026,.058)*(.55+.6*C)}else for(let w=g-f*M;w>S;){let C=(w-S)/(f*(1-M)),P=b(w),O=C**.88*o(.74,1.1)+.02;for(let F of[-1,1]){let V=si(1.4,R*O*o(.72,1.14)),B=x?o(.08,.26):o(.14,.36),X=si(3,ji(V/1.25));for(let k=0;k<X;k++){let re=n()**.62,J=P+F*V*re,$=w+V*re*B+o(-1.6,1.8),ne=(.12+.22*re+.1*(1-C)+(F<0?.09:0)+.15*(n()-.4))*y;d(J,$,o(1,2.1),ne,0,_,.7)}}w-=o(1.7,3.4)}for(let w=0;w<5;w++)d(b(S)+o(-.6,.6),S+w*1.6,.8+.22*w,.36*y,0,_,1.5)}function c(p,g,f,x,_,y){let A=g-f,S=f*o(.24,.34),R=g-f*o(.22,.34),b=y?.82*_:.4*_,M=(P,O,F,V,B)=>{let X=P+sa(F)*V,k=O+Di(F)*V,re=P+sa(F)*V*.5+o(-1.4,1.4),J=O+Di(F)*V*.5+o(-.8,.8),$=(y?B>1.25?b:B>.8?.5*_:.33*_:b*(B<1?.86:1))*o(.85,1.12);if(u(P,O,re,J,B,$,.5,x),u(re,J,X,k,B*.85,$,.5,x),V>3.4){let ne=n()<.5?3:2;for(let ae=0;ae<ne;ae++)M(X,k,F+o(-.62,.62),V*o(.58,.82),B*.64)}},w=p+o(-2,2);u(p,g,w,R,si(1.6,f*.022),b,.5,x);for(let P=0;P<3;P++)M(w,R+o(-3,6),-Kr/2+(P-1)*.42+o(-.15,.15),f*o(.145,.19),f*.013);let C=Array.from({length:19},()=>{let P=o(0,6.28),O=_l(n());return[p+sa(P)*O*S*.72,A+f*.36+Di(P)*O*f*.3,S*o(.28,.46)]}).sort((P,O)=>O[1]-P[1]);for(let[P,O,F]of C)for(let V=0,B=ji(F*F*.26)+12;V<B;V++){let X=o(0,6.28),k=_l(n()),re=sa(X)*k,J=Di(X)*k,$=(.3-.34*J-.16*re+.1*(1-(O-A)/f))*_*o(.62,1.3);d(P+re*F,O+J*F*.82,o(1.3,2.5),si(.05,$),1,x,.85)}}for(let[p,g,f,x,_]of[[.74,150,170,330,14],[.92,130,130,300,6],[1.08,105,70,215,0]]){let y=Array.from({length:g},(A,S)=>{let R=(S+o(0,.9))/g*i,b=Di(R/i*2*Kr*3+1)+.7*Di(R/i*2*Kr*7+4)+o(-.9,.9);return{px:R,zone:b,h:o(f,x)*(.86+.16*Di(R/i*2*Kr*5+2)),t:o(.12,1),k:n()}}).sort((A,S)=>A.k-S.k);for(let A=0;A<i;A++)for(let S=ji(a-f*.24-3*n());S<a+4;S++)l(A,S,1,.1*p*o(.8,1.2),0,.5);for(let{px:A,zone:S,h:R}of y){let b=S>.45;for(let M=0;M<46;M++){let w=n(),C=R*(b?.22:.17)*(1.05-.75*w);d(A+o(-1,1)*C,a-_-R*(.05+(b?.3:.6)*w),R*o(.022,.04),o(.085,.15)*p,0,.5,.8)}}for(let{px:A,zone:S,h:R,t:b}of y)S>.75?c(A,a-_,R*.78,b,p,!1):S>.45?c(A,a-_,R*.72,b,p,n()<.6):m(A,a-_,R*(S<-.8?1.12:1),S<-.8?1:S<-.1?0:2,b,p)}for(let p=0;p<520;p++){let g=o(0,i),f=o(6,17),x=o(.12,1),_=n()<.7?1:0;for(let y=0;y<26;y++){let A=o(Kr,2*Kr),S=_l(n());d(g+sa(A)*S*f*1.5,a+3+Di(A)*S*f,o(1.4,2.8),(.2-.34*Di(A)*S)*o(.65,1.3),_,x,.8)}}for(let p=0;p<260;p++){let g=o(0,i),f=o(3,13)*(n()<.12?1.7:1),x=o(.4,.74),_=f*1.35,y=f*.62;for(let A=ji(a+5-y);A<a+5;A++)for(let S=ji(g-_);S<=g+_;S++){let R=(S+.5-g)/_,b=(A+.5-a-5)/y,M=(1-_l(R*R+b*b))*y+.5;M>0&&l(S,A,Ni(1,M),x*(b<-.55-.25*R?1:.6)*o(.92,1.08),0,.02)}}for(let p of[s,r]){let g=new Float32Array(i);for(let f=0;f<i;f++){let x=0;for(;x<a&&p[((e-1-x)*i+f)*4+3]<.55;)x++;g[f]=a-x}for(let f=0;f<i;f++){let x=0;for(let y=-14;y<=14;y+=2)x+=g[(f+y+i)%i]/15;let _=x*(.56+.16*n());for(let y=ji(a-_);y<a+5;y++){let A=((e-1-y)*i+f)*4,S=p[A+3],R=(1-S)*Ni(1,(y-a+_)/5);if(R>.004){let b=R/(S+R);p[A]+=(.1-p[A])*b,p[A+1]+=(0-p[A+1])*b,p[A+2]+=(.5-p[A+2])*b,p[A+3]=S+R}}}}let v=p=>{let g=new Uint8Array(i*e*4);for(let x=0;x<g.length;x++)g[x]=si(0,Ni(255,p[x]*255+.5));let f=new Si(g,i,e,sn);return f.wrapS=An,f.wrapT=ns,f.generateMipmaps=!0,f.minFilter=Ut,f.magFilter=At,f.anisotropy=4,f.colorSpace=Xi,f.needsUpdate=!0,f};return{full:v(s),bare:v(r),line:1-(a+5)/e,aspect:i/e}}var Zb=`11 3.7 61 45 1.8 1;11 1.8 56 23 2.4 0;11 53.8 53 42 2.4 0;12 15.4 57 2 3.3 0;12 54 55 58 1.8 0;13 23.9 54 56 2.2 0;13 47.5 49 19 1.9 -1;2 31.8 89 16 2 0;14 50.7 74 9 2.1 1;15 20.7 71 50 3 0
0 40.5 56 32 2.2 1;0 9.2 59 9 2.3 0;0 56.7 60 43 2.5 -1;1 25.8 60 14 2.7 0;1 54.4 63 40 3.4 -1;20 41.4 45 17 1.3 0;20 22.2 40 15 2.2 0;20 46.2 33 58 2.5 1;19 45 45 8 2.9 -1;19 30.7 27 58 3.1 1
18 36.9 38 47 0 -1;18 50.1 33 22 3.5 -1;18 58.9 32 41 3.2 -1;19 50.8 8 52 .8 0;19 46.3 10 37 2.7 1;19 55.3 6 24 3.7 1;18 24.2 -34 23 1.9 -1;18 55.3 -26 18 2 -1;19 2.6 -29 53 2.6 0;18 21 -29 50 2.7 1;18 28 -25 25 2.8 1;18 45.7 -26 59 3.2 -1;18 5.8 -30 25 3 1;19 6.9 -27 40 3.3 1
16 29.4 -26 26 1 1;17 33.6 -37 6 1.6 -1;17 37.3 -43 0 1.9 0;16 .3 -22 37 2.3 -1;16 5.4 -19 48 2.6 -1;16 50.2 -34 18 2.3 1;17 42.5 -39 2 2.4 -1;15 58.9 -26 7 2.9 -1;16 21.2 -25 36 2.9 -1;16 35.9 -28 13 2.8 -1;17 30.8 -37 18 2.7 -1
15 17 -9 23 2.6 -1;14 50.9 -16 3 2.8 0;13 25.2 -11 10 1 -1;12 41.7 -1 27 2.7 0;13 2.2 10 58 2.8 1;14 15.7 19 11 0 1;14 45 27 4 2.4 1;13 54.7 18 24 2.7 0;14 32.1 38 19 3 0;15 1.9 40 23 3.5 1;15 34.7 26 43 2.2 0;16 30.2 21 29 2.8 1;16 41.3 31 36 2.8 0;17 15 36 49 3.2 1;16 42.9 38 55 3.5 1;17 .3 30 56 3.9 0
17 34.9 12 34 2.1 0;17 10.4 -15 43 2.4 0;16 37.2 -10 34 2.6 -1;16 14.3 -3 42 2.8 1;17 43.5 4 34 2.8 1;10 8.4 11 58 1.4 -1;11 49.1 14 34 2.1 0;10 20 19 51 2.1 1;11 14.1 20 31 2.6 0;11 14.2 15 26 3.3 0;9 45.9 23 46 3 0;7 45.3 28 2 1.1 1;7 34.6 31 53 1.6 0;6 37.7 16 24 1.9 0;6 22.9 22 31 2.9 1;6 43.9 25 8 3.1 1
7 39.3 5 13 .3 0;7 27.2 8 17 2.9 -1;6 45.1 -16 43 -1.5 -1;6 58.6 -28 58 1.5 -1;7 8.4 -26 24 1.8 0;6 22.7 -17 57 2 -1;7 24.1 -29 18 2.5 -1;5 14.5 -8 12 .1 -1;5 55.2 7 24 .5 1;5 25.1 6 21 1.6 -1;5 36.2 -1 12 1.7 -1;5 40.8 -1 57 1.8 -1;5 32 -0.3 0 2.2 -1;5 47.8 -9 40 2.1 -1;5 35.4 -5 55 2.8 -1
4 35.9 16 31 .9 1;5 26.3 28 36 1.7 -1;3 47.5 24 6 2.9 -1;3 44.9 24 7 3.7 -1;3 45.8 24 22 3.9 -1;3 49.2 24 3 3.6 -1;5 37.6 21 9 3 -1;5 16.7 46 0 .1 0;5 59.5 44 57 1.9 0;5 59.7 37 13 2.6 -1;4 57 33 10 2.7 1;3 24.3 49 52 1.8 0;3 8.2 40 57 2.1 -1;0 8.4 29 5 2.1 -1;1 9.7 35 37 2.1 1;2 3.9 42 20 2.3 1
23 4.8 15 12 2.5 -1;23 3.8 28 5 2.4 1;0 13.2 15 11 2.8 -1;21 44.2 9 53 2.4 1;2 7.2 23 28 2 1;1 54.6 20 48 2.6 0;0 43.6 -17 59 2 1;3 2.3 4 5 2.5 1;22 57.7 -29 37 1.2 0;21 31.6 -5 34 2.9 0;22 5.8 -0.3 0 3 0;21 47 -16 8 2.9 0;20 21 -14 47 3.1 1;9 27.6 -8 40 2 1
12 15.8 -17 33 2.6 -1;12 34.4 -23 24 2.7 0;12 29.9 -16 31 3 0;12 10.1 -22 37 3 1;17 56.6 51 29 2.2 1;17 30.4 52 18 2.8 0;21 18.6 62 35 2.5 0;12 56 38 19 2.9 0;5 32.7 -17 49 2.6 0;5 28.2 -20 46 2.8 0;5 39.6 -34 4 2.6 -1;8 3.6 -40 0 2.3 -1;20 37.5 14 36 3.6 0;20 39.6 15 55 3.8 -1;5 7.8 -5 5 2.8 0`,{sin:Qi,cos:ri,PI:su,log10:Jb,sqrt:Kb,abs:Zm,floor:aT}=Math,jr=su/180,jb=[[192.859,27.128],[266.405,-28.936]].map(([i,e])=>new W(ri(e*jr)*ri(i*jr),ri(e*jr)*Qi(i*jr),Qi(e*jr)));function Km(){let i=Nn(8),e=[],t=[],n=(r,o,a)=>{e.push(r.x,r.y,r.z),t.push(o,a,i())};for(let r of Zb.split(/[;\n]/)){let[o,a,h,l,d,u]=r.trim().split(" ").map(Number),m=(o+a/60)*15*jr,c=h<0||Object.is(h,-0),v=(Zm(h)+l/60)*(c?-1:1)*jr;n(new W(ri(v)*ri(m),ri(v)*Qi(m),Qi(v)),d,u)}for(let r=0;r<5200;r++){let o=2*i()-1,a=i()*2*su,h=Kb(1-o*o),l=new W(h*ri(a),h*Qi(a),o),d=Zm(l.dot(jb[0]));i()>.42+.58*Math.exp(-((d/.22)**2))||n(l,6.2+Jb(.003+.997*i())/.5*.92,i()<.25?1:i()<.3?-1:0)}let s=new Qe;return s.setAttribute("position",new Fe(e,3)),s.setAttribute("st",new Fe(t,3)),s}function jm(i,e,t,n){let s=(h,l)=>{let d=e-h,u=Qi(l),m=ri(l),c=Qi(t)*u+ri(t)*m*ri(d),v=Qi(d)*m,p=ri(d)*m*Qi(t)-u*ri(t);return[v*ri(n)-p*Qi(n),c,-(p*ri(n)+v*Qi(n))]},r=s(0,0),o=s(su/2,0),a=s(0,su/2);return i.set(r[0],o[0],a[0],r[1],o[1],a[1],r[2],o[2],a[2])}var md=new W,Jm=new W;function Qm(i,e,t){return e?(md.set(-t.z,0,t.x).normalize(),Jm.crossVectors(md,t),i.set(e.dot(md),e.dot(Jm)).normalize()):i}var{sin:en,cos:es,tan:ru,PI:fr,max:gd,min:t1,abs:Qb,exp:wT}=Math,vd=(i,e=1)=>Math.atan2(i,e),ew=.075,tw=-.1,e1=i=>`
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
  vec2 q=d.xz/(e+.10)*vec2(.62,.62)-uDrift*.012;float a=cloud(q),b=cloud(q+sh*.16);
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
  vec2 uv=vec2(az/2.0944+.185,${i.line.toFixed(5)}+(e-.0004)/.250);
  float up=uv.y-${i.line.toFixed(5)};uv.y=clamp(uv.y,${(i.line+.01).toFixed(5)},.985);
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
}`;function nw(){let i=[],e=(t,n,s,r,o,a,h=.003,l=.55)=>{for(let d=0;d<t;d++){let u=(d+a)/t*2*fr,m=[],c=[],v=[],p=7;for(let f=0;f<=p;f++){let x=f/p,_=r*en(fr*t1(1,.1+x*.9)**.85)**.75,y=n+l*x*x,A=.004+es(n+l*x*.5)*s*x,S=h+en(n+l*x*.45)*s*x;for(let R of[-1,0,1]){let b=.3*_*R*R;m.push(es(u)*(A-b*en(y))-en(u)*_*R,S+b*es(y),en(u)*(A-b*en(y))+es(u)*_*R),c.push(o,x)}if(f<p)for(let R=0;R<2;R++){let b=f*3+R;v.push(b,b+1,b+3,b+1,b+4,b+3)}}let g=new Qe;g.setAttribute("position",new Fe(m,3)),g.setAttribute("uv",new Fe(c,2)),g.setIndex(v),g.computeVertexNormals(),i.push(g)}};return e(4,.06,.06,.0125,4,.2,.001,.25),e(8,.2,.062,.0115,0,0),e(8,.48,.058,.011,1,.5),e(7,.78,.051,.01,2,.2),e(6,1.05,.043,.0085,3,.1),e(16,.85,.022,.0016,5,0,.006,.3),e(12,1.15,.024,.0014,5,.4,.006,.2),Kn(i)}function iw(){let i=[],e=[],t=[],n=(m,c,v,p,g=[0,0,0])=>{[m,c,v].forEach((f,x)=>{i.push(...f),e.push(...p),t.push(g[x])})},s=[.03,.02,.012],r=[.75,.74,.7],o=[.55,.36,.05];for(let m of[-1,1]){let c=[[.2,.04,.1],[.22,.02,.42],[.13,0,.86],[-.1,0,.84],[-.24,.02,.42],[-.22,.04,.1]].map(([p,g,f])=>[p,g,f*m]),v=[.1,.45,.9,.9,.45,.1];n(c[0],c[1],c[5],s,[v[0],v[1],v[5]]),n(c[1],c[4],c[5],s,[v[1],v[4],v[5]]),n(c[1],c[2],c[4],s,[v[1],v[2],v[4]]),n(c[2],c[3],c[4],s,[v[2],v[3],v[4]]);for(let p=0;p<5;p++){let g=.11-p*.048;n([g+.022,0,.85*m],[g-.026,0,.85*m],[g-.012-.018*p,.03,(1.1-.035*Qb(p-1))*m],s,[.9,.9,1.15])}}let a=[[.46,.012,.5],[.4,.04,.5],[.3,.062,.5],[.1,.085,0],[-.15,.075,0],[-.32,.035,0]],h=7,l=([m,c],v)=>[m,.01+c*es(v/h*2*fr),c*.95*en(v/h*2*fr)];for(let m=0;m<5;m++)for(let c=0;c<h;c++){let v=m===0?o:m<2?r:s;n(l(a[m],c),l(a[m+1],c),l(a[m],c+1),v),n(l(a[m+1],c),l(a[m+1],c+1),l(a[m],c+1),v)}n([-.26,.02,.05],[-.26,.02,-.05],[-.56,.01,.15],r),n([-.26,.02,-.05],[-.56,.01,-.15],[-.56,.01,.15],r);let d=new Qe;d.setAttribute("position",new Fe(i,3)),d.setAttribute("color",new Fe(e,3)),d.setAttribute("aW",new Fe(t,1)),d.computeVertexNormals();let u=new Ue(d,new Kt({side:Pt,uniforms:{...xe,uBeat:{value:0}},vertexShader:"attribute vec3 color;attribute float aW;uniform float uBeat;varying vec3 vC,vN,vW;void main(){vec3 p=position;float s=sign(p.z);p.y+=uBeat*aW*aW*.62;p.z-=s*abs(uBeat)*aW*aW*.18;vC=color;vN=mat3(modelMatrix)*normalize(normal+vec3(0.,0.,-s*uBeat*aW*.8));vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:bt+"varying vec3 vC,vN,vW;void main(){vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec3 E=uSkyCol*(.75+.75*N.y)+uSunCol*.8*max(dot(N,uSunAir),0.);vec3 c=mix(vC*E,uSkyCol*vec3(.92,1.,1.06)*.8,.10);gl_FragColor=vec4(c,1.);}"}));return u.frustumCulled=!1,u}function ou({scene:i,cam:e,gl:t,post:n,life:s,world:r,change:o,canvas:a}){s.W.close=!0,xe.uPadLight.value=.45,r.low=[.25,Or+.36];let h=s.W,l=$m(),d={tShore:{value:l.full},tBare:{value:l.bare},uStar:{value:new st},uMilky:{value:0},uLod:{value:1.6},uAlt:{value:.5},uCover:{value:0},uFog:{value:0},uMoon:{value:.9},uLimb:{value:new Ne(1,0)},uSlab:{value:new Ne}},u=new nn(70,1,.05,400),m=new nn,c=new dt;u.layers.set(3),u.layers.enable(4),m.layers.set(3);let v=new Et(4,4,{type:En,samples:4,generateMipmaps:!0,minFilter:Ut,magFilter:At}),p=new Et(4,4,{type:En,samples:2}),g="uniform vec2 uSlab;float snowTop(vec2 p){float w=p.y+.7*sin(p.x*.41),a=.5+.24*sin(w*1.05+p.x*.33)+.14*sin(p.x*1.27-w*.62+2.1)+.09*sin(p.x*2.9+w*1.7+.6)+.035*sin(p.x*6.3-w*4.1);return uSlab.y*(.62+.72*a);}",f="varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",x={...xe,...d},_=new Ue(new os(300,300,300),new Kt({uniforms:x,side:cn,depthWrite:!1,vertexShader:f,fragmentShader:bt+e1(l)+"varying vec3 vW;void main(){gl_FragColor=vec4(view(normalize(vW-cameraPosition),1.,0.),1.);}"}));_.renderOrder=-10;let y=`vec2(atan(d.x,-d.z)/2.0944+.185,${l.line.toFixed(5)}+(asin(d.y)-.0004)/.250)`,A=new Ua(Km(),new Kt({uniforms:{...x,uPx:{value:1},uShow:{value:0}},transparent:!0,depthWrite:!1,blending:Pr,vertexShader:bt+"uniform sampler2D tShore,tBare;uniform mat3 uStar;uniform float uPx,uShow,uCover;attribute vec3 st;varying vec4 vC;varying float vS;void main(){vec3 d=uStar*position;float e=d.y;vec2 uv="+y+";float tree=uv.y<.98?(uLeaves>.5?textureLod(tShore,uv,1.).a:textureLod(tBare,uv,1.).a):0.,air=exp(-.16/max(e+.02,.02)),tw=1.+.35*smoothstep(.35,.05,e)*sin(uTime*(5.+4.*st.z)+st.z*60.);float b=pow(2.512,1.9-st.x)*air*tw*uShow*(1.-tree)*smoothstep(.0,.03,e);vC=vec4(st.y>.5?vec3(1.,.80,.60):st.y<-.5?vec3(.78,.88,1.):vec3(1.,.97,.93),b);vS=uPx*(1.9+2.1*smoothstep(3.4,-1.,st.x));gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+d*140.,1.);gl_PointSize=vS;if(b<.006||e<0.)gl_Position=vec4(2.,2.,2.,1.);}",fragmentShader:"varying vec4 vC;varying float vS;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vC.rgb*vC.a*exp(-r*r*3.2)*smoothstep(1.,.7,r),1.);}"}));A.renderOrder=-9;let S=new Qe,R=[],b=[],M=170,w=150;for(let Ce=0;Ce<=M;Ce++){let U=.25*560**(Ce/M);for(let Xe=0;Xe<=w;Xe++){let ke=(Xe/w-.5)*2.7;if(R.push(en(ke)*U,0,-es(ke)*U),Ce<M&&Xe<w){let Le=Ce*(w+1)+Xe;b.push(Le,Le+1,Le+w+1,Le+1,Le+w+2,Le+w+1)}}}S.setAttribute("position",new Fe(R,3)),S.setIndex(b);let C=new Ue(S,new Kt({uniforms:{...x,tMir:{value:p.texture},uMirM:{value:c},uRip:xe.uRip},side:Pt,vertexShader:bt+Ei+g+"varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;float d=length(vW.xz);if(uIce<.5)vW.y+=wave(vW.xz).x*smoothstep(26.,6.,d);else vW.y+=snowTop(vW.xz);gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fragmentShader:bt+Ei+Eh+g+e1(l)+`
      varying vec3 vW;uniform sampler2D tMir;uniform mat4 uMirM;uniform vec4 uRip[8];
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
        vec3 w=wave(q);vec2 sl=w.yz,b=along(q);float fine=exp(-d*.40);
        sl+=fine*.05*(texture2D(tNoise,q*2.3+vec2(uTime*.05,uTime*.031)).rg-.5+texture2D(tNoise,q*4.4-vec2(uTime*.06,-uTime*.043)).ba-.5);
        // Gusts darken the water in patches. With a wind from the land, the water near the shore stays smoother than the open pond.
        float lee=mix(uSea.w,1.,smoothstep(5.,60.,d)),cat=gust(b)*lee,rs=uSea.y*cat;if(d<16.)sl+=back(ripple(b))*rs*(.75+3.*max(0.,dot(sl,uDir)))*exp(-d*.12);
        sl+=(.02+.45*rs)*(texture2D(tNoise,q*vec2(.55,.9)+uTime*.07).rg-.5)*smoothstep(1.,5.,d);
        if(uRain>.01&&d<7.)sl+=rings(q,uTime)*.42*exp(-d*.25);
        for(int i=0;i<8;i++){float age=uTime-uRip[i].z;if(age<0.||age>7.)continue;vec2 o=q-uRip[i].xy;float r=length(o),front=age*.34,b=exp(-pow((r-front)/(.05+.05*age),2.));sl+=o/max(r,.01)*b*sin((r-front)*52.)*uRip[i].w*.24*exp(-age*.6)/(1.+r*1.5);}
        float far=smoothstep(2.,16.,d),f=mix(1.,.10,smoothstep(1.5,18.,d))*(1.-.92*smoothstep(12.,40.,d));sl*=f;
        // Waves too small to see from here: they make the reflection wide and dark.
        float sg=(.030+.03*uRain)*far+sqrt(uSea.x*uSea.x*(1.-f*f)*lee*lee+rs*rs*mix(.05,1.,smoothstep(.6,5.,d)));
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
        if(uSnowfall>.01)c+=uSkyCol*.0;
        gl_FragColor=vec4(c,1.);
      }`}));for(let Ce of[_,C,A])Ce.frustumCulled=!1,Ce.layers.set(4),i.add(Ce);let P=i.children.find(Ce=>Ce.isGroup&&Ce.children.length===8),[,,O,,F,,,V]=P.children,B=Ce=>Ce.traverse(U=>{U.isMesh&&U.layers.enable(3)});B(O),F.children.slice(0,2).forEach(B),B(V);for(let Ce of["loon","turtle","frog","beaver"])h[Ce].group&&B(h[Ce].group);let X=vi(nw(),Ze({vd:Ei+"uniform float uBloom;",v:"vec3 o=M[3].xyz;float gs=smoothstep(0.,.16,uPads*1.16-.93);vec3 l=P-o;float bl=uv.x>3.5&&uv.x<4.5?1.:uBloom;l.xz*=mix(.30,1.,bl);l.y*=mix(1.35,1.,bl);N=normalize(mix(vec3(N.x,.3,N.z),N,bl));P=o+l*gs;P.y+=wave(o.xz).x+.003;if(gs<.02)P=vec3(0.,60.,0.);vX.xy=uv;",f:`
    float t=vX.y,k=vX.x;if(k<3.5){alb=mix(vec3(.60,.61,.52),vec3(.74,.74,.73),smoothstep(.0,.5,t));alb=mix(alb,vec3(.74,.60,.62),.18*smoothstep(1.5,.0,k)*smoothstep(.4,1.,t));tr=vec3(.46,.47,.42);gl=.12;ao=mix(.55,1.,t)*mix(1.,.86,k/4.);}
    else if(k<4.5){alb=mix(vec3(.10,.14,.04),vec3(.15,.09,.045),t);gl=.3;}else{alb=mix(vec3(.62,.34,.03),vec3(.80,.52,.05),t);tr=alb*.4;gl=.1;ao=.9;}`}),Jf.map((Ce,U)=>({p:[Ce.x,0,Ce.z],r:[0,Ce.yaw,0],s:Ce.R*(1.02+.1*(U%3))})),[3]);i.add(X);let k=new _n,re=new bn(-1,1,1,-1,0,1),J={...x,tA:{value:v.texture},uRes:{value:new Ne},uTan:{value:.7},uPD:{value:.6},uRot:{value:new st},uE:{value:new W},uFw:{value:new W(0,0,-1)},uExp:{value:1},uDa:{value:0},uGrain:{value:1},uFall:{value:new Ne}},$=new Qe;$.setAttribute("position",new Fe([-1,-1,0,3,-1,0,-1,3,0],3));let ne=new Ue($,new Rt({uniforms:J,depthTest:!1,depthWrite:!1,transparent:!0,vertexShader:"varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:bt+Ei+g+`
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
      }`}));ne.frustumCulled=!1,k.add(ne);let ae=iw(),L={t:0,on:0,wait:25,b:0};ae.layers.set(3),ae.visible=!1,i.add(ae);let he=new Ne,G=new yn(0,0,0,"YXZ"),K=.6,te=.5,ve=()=>h.here.eagle&&h.dark<.6&&r.w.fog<.5&&r.w.rain<.5,we=ae.position,ze=(Ce=Math.random()<.5?-1:1)=>{ve()&&!L.on&&(L.on=1,L.t=16,L.s=Ce)};return{cut:{low:.64,mirror:[.28,.58],high:.38},targets:[v,p],start:{},barAt:"bottom",low(){if(xe.uIce.value>.5)return .64;let Ce=K*ru(e.fov*fr/360),U=e.rotation.y,Xe=0;for(let ke=-8;ke<=8;ke++){let Le=ke/8*Ce*e.aspect;Xe=gd(Xe,ks(e.position.x-en(U)*K+es(U)*Le,e.position.z-es(U)*K-en(U)*Le))}return Math.ceil(50*(.625+.5*Xe/Ce))/50},A:d,stars:A,fly:ze,bright:()=>(r.alt??1)>-.05?J.uExp.value*te:0,ui(Ce){Ce.append(...eu(r,o),...Lm(s,U=>{U==="Beaver"?h.beaver.call(r.env.iced?"cross":["surface","slap","carry"][L.b++%3]):U!=="Eagle"?s.call(U):ze()},U=>U!=="Eagle"||ve()))},step(Ce){if(h.eagle.want=!1,L.t+=Ce,!L.on){(L.wait-=Ce)<0&&ve()&&(L.on=1,L.t=0,L.s=Math.random()<.5?-1:1),ae.visible=!1;return}let U=L.s*(-88+2.05*L.t),Xe=L.s*L.t*.46,ke=21,Le=14.5+2.6*en(L.t*.06)+1.1*en(L.t*.21);if(L.t>88){L.on=0,L.wait=90+200*Math.random();return}we.set(U+ke*es(Xe),Le,-54+ke*.8*en(Xe));let Y=vd(es(Xe)*L.s*.8,-en(Xe)*L.s)*-1;ae.rotation.set(-.4*L.s,Y,0,"YXZ"),ae.visible=!0;let Se=L.t%11,pe=tt(Se,0,.4)*(1-tt(Se,1.5,2.1));ae.material.uniforms.uBeat.value=.1+.02*en(L.t*1.7)+pe*.75*en(L.t*2*fr*2.7)},camera(Ce,U){let Xe=Ce.aspect<1?-.02:-.035;xe.uGlass.value=xe.uIce.value>.5?0:.62,Ce.position.set(.01*en(U*.23),-.075,.01*en(U*.17)),Ce.rotation.set(Xe,tw+.003*en(U*.19),0,"YXZ"),Ce.updateMatrixWorld()},over(Ce,U=!0,Xe=0){t.getDrawingBufferSize(he),n.out&&he.set(n.out.width,n.out.height),J.uGrain.value=n.out?0:1;let ke=he.x,Le=he.y;(v.width!==ke||v.height!==Le)&&(v.setSize(ke,Le),p.setSize(ke>>1,Le>>1));let Y=xe.uIce.value>.5?r.env.ice:0,Se=Le*Xe*(Y?.3:1)|0;v.scissorTest=Xe>0,v.scissor.set(0,Se,ke,Le-Se);let pe=e.fov*fr/360;K=Y?1.9:.62;let Me=.1*ru(pe),We=ew+(Y?.02+.21*r.env.snow:0),Te=-vd(We/K)-vd(Me);u.fov=e.fov,u.aspect=e.aspect,u.updateProjectionMatrix(),u.position.set(e.position.x,We+(Y?0:.35*ks(0,-.3)),e.position.z),u.rotation.set(Te,e.rotation.y,.0022*en(Ce*.5),"YXZ"),u.updateMatrixWorld(),m.position.set(u.position.x,-u.position.y,u.position.z),m.rotation.set(-u.rotation.x,u.rotation.y,-u.rotation.z,"YXZ"),m.fov=u.fov,m.aspect=u.aspect,m.near=.05,m.far=400,m.updateProjectionMatrix(),m.updateMatrixWorld(),c.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse),d.uAlt.value=r.alt??.5,d.uCover.value=r.w.cloud,d.uFog.value=r.w.fog,d.uMoon.value=r.season==="now"?r.moon?.lit??.9:.95,Qm(d.uLimb.value,r.sunDir,xe.uSunAir.value);let N=Ae(xe.uSunCol.value.y/.135,0,1)*xe.uNight.value,E=A.material.uniforms;J.uDa.value=.34*N,jm(d.uStar.value,r.lst||0,43.98*fr/180,Or),d.uMilky.value=(1-tt(r.alt??0,-.3,-.2))*(1-.97*tt(N,.02,.5))*(1-r.w.fog),E.uShow.value=1.1*(1-tt(r.alt??0,-.26,-.08))*(1-.62*tt(N,.02,.6))*(1-tt(r.w.cloud,.15,.9))*(1-r.w.fog),E.uPx.value=Le/900,A.visible=E.uShow.value>.002;let j=gd(.0045,xe.uSkyCol.value.x*.3+xe.uSkyCol.value.y*.6+xe.uSkyCol.value.z*.1)/xe.uPass.value;te=j,J.uExp.value=t1(11,.92*(.87/j)**.7)*(Y?1-.3*r.env.snow:1),J.uRes.value.set(ke,Le),J.uTan.value=ru(pe),d.uLod.value=Math.log2(2*ru(pe)/Le/(.25/512)),J.uPD.value=K,J.uRot.value.setFromMatrix4(u.matrixWorld),J.uE.value.copy(u.position),J.uFw.value.set(-en(u.rotation.y),0,-es(u.rotation.y)),d.uSlab.value.set(gd(.05,Y),.16*r.env.snow),J.uFall.value.set(r.w.rain,r.w.snow);let T=xe.uPass.value;xe.uSkyCol.value.multiplyScalar(1/T);let D=xe.uMir.value;U&&(xe.uMir.value=5,t.setRenderTarget(p),t.setClearColor(0,0),t.clear(),t.render(i,m)),xe.uMir.value=4,t.setRenderTarget(v),t.clear(),t.render(i,u),xe.uMir.value=D,t.setRenderTarget(n.out),t.render(k,re),xe.uSkyCol.value.multiplyScalar(T)}}}var{round:Ys,floor:r1,min:bs,max:Fi,abs:n1,cos:sw,sqrt:o1,PI:rw}=Math,lu=864e5,a1=Date.UTC(1940,0,1),l1=43.98,c1=-69.62,Wn=(i,e,t)=>Ys((Date.UTC(i,e-1,t)-a1)/lu),eo=i=>new Date(a1+i*lu),aa=i=>eo(i).toISOString().slice(0,10),bl=i=>Wn(...i.split("-").map(Number)),Qr=(i,e={month:"long",day:"numeric",year:"numeric"})=>eo(i).toLocaleDateString("en-US",{timeZone:"UTC",...e}),Xs=i=>`${Ys(i*9/5+32)} \xB0F`,ra=i=>`${Fi(1,Ys(i/.0254))} in`,dr=(i,e={},t)=>{let n=document.createElementNS("http://www.w3.org/2000/svg",i);for(let s in e)n.setAttribute(s,e[s]);return t?.append(n),n},He={n:0},h1=["hi","lo","mean","snow","rain","cloud","wind","water","ice","cover"],ow="temperature_2m_mean,temperature_2m_max,temperature_2m_min,snowfall_sum,precipitation_sum,cloud_cover_mean,wind_speed_10m_max",u1="https://archive-api.open-meteo.com/v1/archive",wd=()=>{let i=Os();return Wn(i.year,i.month,i.day)};function aw(i){let e=atob(i),t=e.length/7,n=Fi(t,wd())+400;for(let s of h1)He[s]=new Float32Array(n);He.n=He.archive=t;for(let s=0;s<t;s++){let r=o=>e.charCodeAt(s*7+o);He.mean[s]=r(0)/2-45,He.hi[s]=r(1)/2-45,He.lo[s]=r(2)/2-45,He.snow[s]=r(3)/4,He.rain[s]=(r(4)/20)**2,He.cloud[s]=r(5)/100,He.wind[s]=r(6)}}function i1(i){let e=bl(i.time[0]),t=i.temperature_2m_mean,n=t.findLastIndex(Number.isFinite);if(!(e>He.n))for(let s=Fi(0,He.archive-e);s<=n;s++){let r=e+s;if(He.n=Fi(He.n,r+1),!Number.isFinite(t[s])){for(let o of h1)He[o][r]=He[o][r-1];continue}He.mean[r]=t[s],He.hi[r]=i.temperature_2m_max[s],He.lo[r]=i.temperature_2m_min[s],He.snow[r]=i.snowfall_sum[s]||0,He.rain[r]=i.precipitation_sum[s]||0,He.cloud[r]=(i.cloud_cover_mean[s]??50)/100,He.wind[r]=i.wind_speed_10m_max[s]||10}}async function lw(i){if(!i?.cloud_cover_mean)return;let e=bl(i.time[0]);e>He.n&&await fetch(`${u1}?latitude=${l1}&longitude=${c1}&start_date=${aa(He.n)}&end_date=${aa(e-1)}&daily=${ow}&timezone=America%2FNew_York`,{signal:AbortSignal.timeout(2e4),referrerPolicy:"no-referrer"}).then(t=>t.ok?t.json():null).then(t=>{t?.daily&&i1(t.daily)}).catch(()=>{}),i1(i),f1()}var Md=i=>{let e=eo(i);return Ys((e-Date.UTC(e.getUTCFullYear(),0,1))/lu)+1};function f1(){Lh(Array.from({length:He.n},(i,e)=>({t:He.mean[e],snowfall:He.snow[e],rain:He.rain[e],doy:Md(e)})),(i,e,t,n)=>{He.water[i]=e,He.ice[i]=t,He.cover[i]=n},.18)}var oa=new Map;function au(i){if(!oa.has(i)){let e={v:null};oa.set(i,e),oa.size>40&&oa.delete(oa.keys().next().value);let t=`${i<wd()-60?u1:"https://api.open-meteo.com/v1/forecast"}?latitude=${l1}&longitude=${c1}&start_date=${aa(i)}&end_date=${aa(i+1)}&hourly=temperature_2m,cloud_cover,precipitation,snowfall,wind_speed_10m,wind_direction_10m&timezone=GMT&timeformat=unixtime`;fetch(t,{signal:AbortSignal.timeout(2e4),referrerPolicy:"no-referrer"}).then(n=>n.ok?n.json():null).then(n=>{let s=n?.hourly;s?.temperature_2m?.slice(0,29).every(Number.isFinite)&&(e.v=s)}).catch(()=>{})}return oa.get(i).v}var xd=i=>i>.08?Ae(.16+.42*o1(i/3),0,1):0,yd=i=>i>.05?Ae(.28+.6*o1(i/2),0,1):0,_d={fog:0,storm:0};function s1(i,e,t){let n=!t&&au(i);if(n){let c=eo(i),v=Ae((Hf(c.getUTCFullYear(),Md(i),e)/1e3-n.time[0])/3600,0,n.time.length-1.001),p=r1(v),g=v-p,f=R=>de(n[R][p]??0,n[R][p+1]??0,g),x=f("snowfall"),_=f("precipitation"),y=n.wind_direction_10m,A=Number.isFinite(y?.[p])?y[p]+(((y[p+1]??y[p])-y[p]+540)%360-180)*g:void 0,S=Fi(yd(x),x>.05?0:xd(_));return{..._d,cloud:Fi(f("cloud_cover")/100,S>.2?.92:0),snow:yd(x),rain:x>.05?0:xd(_),wind:Ae(f("wind_speed_10m")/40,.04,1),air:f("temperature_2m"),kmh:f("wind_speed_10m"),from:A}}let s=He.rain[i],r=He.snow[i],o=He.wind[i]*.62,a=t?He.mean[i]:(He.hi[i]+He.lo[i])/2-(He.hi[i]-He.lo[i])/2*sw((e-3.5)/24*2*rw);if(t)return{..._d,cloud:He.cloud[i],rain:r>.4||s<1?0:Ae(s/26,.12,.85),snow:r>.4?Ae(r/14,.2,1):0,wind:Ae(o/40,.04,1),air:a,kmh:o};let h=s>.6,l=Ae(.12+s/18,0,1),d=(i*7.31+13.7)%24,u=bs(n1(e-d),24-n1(e-d)),m=h&&u<12*l?1:0;return{..._d,cloud:m?Fi(.9,He.cloud[i]):He.cloud[i],rain:m&&r<.4?xd(s/24/l):0,snow:m&&r>=.4?yd(r/24/l):0,wind:Ae(o/40,.04,1),air:a,kmh:o}}var cw=(i,e)=>(i.snow>.05?i.snow>.75?"heavy snow":"snow":i.rain>.05?i.rain>.72?"heavy rain":i.rain<.3?"light rain":"rain":i.cloud>.85?"cloudy":i.cloud>.3?e?"some clouds":"sun and clouds":e?"clear":"sun")+(i.kmh>38?", strong wind":"");function bd(){let i=[];for(let e=1940;Wn(e,11,1)<He.n;e++){let t=Wn(e,7,1),n=bs(Wn(e+1,7,1),He.n),s={y:e,seg:[],days:0,top:0,at:t},r=-1;for(let o=t;o<=n;o++){let a=o<n?He.ice[o]:0;a>.01?(r<0&&(r=o),s.days++,a>s.top&&(s.top=a,s.at=o)):r>=0&&(s.seg.push([r,o-1]),r=-1)}s.first=s.seg[0]?.[0],s.last=s.seg.at(-1)?.[1],s.open=s.last===He.n-1,s.now=Wn(e+1,7,1)>He.n,i.push(s)}return i}function d1(i){let{world:e,life:t,fade:n,canvas:s,manual:r}=i;if(document.head.append(Ye("style",{textContent:`
#day{position:fixed;left:0;top:0;padding:20px 110px 46px 26px;color:#fbf6ea;font:17px/1.45 system-ui,sans-serif;text-shadow:0 1px 10px rgba(0,0,0,.6),0 0 2px rgba(0,0,0,.45);pointer-events:none}#day.dark{color:#0f1c26;text-shadow:0 0 14px rgba(255,255,255,.45)}#day.under{background:radial-gradient(100% 100% at 0 0,rgba(16,11,5,.72),rgba(16,11,5,.5) 48%,rgba(16,11,5,0) 100%)}
#day b{display:block;font-size:34px;line-height:1.15;font-weight:650;letter-spacing:-.01em}#day p{margin:2px 0 0}
#ui.days{background:rgba(20,15,9,.84);padding:14px 20px 12px;gap:10px 10px}#ui.days input[type=date]{width:auto;font:inherit;color:inherit;background:#3b2f1d;border:0;border-radius:4px;padding:5px 7px;color-scheme:dark}#ui.days input[type=range]{width:170px}
#ui.days .set{margin-right:6px}#ui.days .head{display:flex;gap:14px;align-items:baseline;width:100%;margin-top:2px}#ui.days .head b{font-size:14px;font-weight:600}#ui.days .head button{margin-left:auto}
#ice{width:100%;height:150px;outline:none;cursor:pointer;overflow:visible}#ice text{fill:#f3ead8;opacity:.78;font:12px system-ui,sans-serif}#ice:focus-visible{outline:2px solid #d9a648;outline-offset:3px}
#tip{position:fixed;z-index:3;padding:8px 11px;border-radius:6px;background:#0f0b06;color:#f3ead8;font:13px/1.45 system-ui,sans-serif;pointer-events:none;white-space:nowrap;box-shadow:0 2px 14px rgba(0,0,0,.5)}#tip b{display:block;font-size:14px}#tip[hidden]{display:none}
#list{position:fixed;z-index:2;right:20px;top:20px;bottom:264px;width:min(560px,calc(100vw - 40px));overflow:auto;background:rgba(20,15,9,.95);color:#f3ead8;font:13px/1.3 system-ui,sans-serif;border-radius:8px}#list[hidden]{display:none}#list table{border-collapse:collapse;width:100%;font-variant-numeric:tabular-nums}#list th{position:sticky;top:0;background:#1d160d;text-align:left;font-weight:600;padding:9px 12px}#list td{padding:5px 12px}#list tr:nth-child(even) td{background:rgba(255,240,210,.05)}#list button{font:inherit;color:inherit;background:none;border:0;padding:0;text-decoration:underline;cursor:pointer}#list .close{display:none}
.phone #day{padding:max(14px,env(safe-area-inset-top)) 160px 30px max(16px,env(safe-area-inset-left));font-size:15px}.phone #day b{font-size:21px}
.phone #ui.days{padding:12px max(12px,env(safe-area-inset-right)) max(12px,env(safe-area-inset-bottom)) max(12px,env(safe-area-inset-left));gap:8px}.phone #ui.days .views{flex-basis:100%}.phone #ui.days input[type=date]{flex:1 1 90px;width:0;padding:0 5px;-webkit-appearance:none;appearance:none}@media (pointer:coarse){#ui.days input[type=date]::-webkit-calendar-picker-indicator{display:none}}.phone #ui.days input[type=range]{width:0}
.phone #ui.days .set{margin:0;gap:2px}.phone #ui.days .set button{min-width:38px;padding:0;font-size:18px}.phone #ui.days label.time{flex:1 1 300px}.phone #ui.days>button{order:3;flex:1 1 90px}.phone #ui.days>select{order:4;flex:1 1 160px;padding:0 24px 0 9px}
.phone #ui.days .head{order:5;display:grid;grid-template-columns:1fr auto;align-items:center;gap:0 10px;margin:0}.phone #ui.days .head span{font-size:13px;grid-column:1}.phone #ui.days .head button{grid-area:1/2/3/3}.phone #ice{order:6;height:142px;touch-action:pan-y}.phone #ui.days a.credit{order:7}
.phone #list{inset:0;bottom:0!important;width:auto;z-index:6;border-radius:0;font-size:15px;padding:max(0px,env(safe-area-inset-top)) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)}.phone #list td{padding:9px 8px}.phone #list th{padding:10px 8px;top:52px}.phone #list .close{display:block;position:sticky;top:0;width:100%;min-height:52px;background:#1d160d;font-size:16px;font-weight:600;text-align:left;padding:0 8px;z-index:1}`})),!window.WEATHER_DAYS)return document.body.append(Ye("p",{id:"day",textContent:"The weather table (weather.js) is missing."})),{};aw(window.WEATHER_DAYS),f1();let o=ou(i),a=!0,h=w=>n(()=>{a=w,xe.uPadLight.value=w?.45:1});e.onSeason=null;let l={i:0,h:12,frac:0,live:!0,play:null,faded:-9,t:0},d=()=>bs(He.n-1,wd());l.i=d();let u=(w,C)=>{let P=Ae(w,0,He.n-1),O=Fi(0,P-1),F=He.ice[O]>0==He.ice[P]>0,V=F?C:C<.5?0:1,B=k=>de(He[k][O],He[k][P],V),X=B("ice");return{water:B("water"),ice:X,snow:X>0?Ae(B("cover")/.12,0,.9):0,deep:B("cover"),doy:Md(P)}},m=()=>{let w=eo(l.i),C=l.play==="year",P=C?l.frac:l.h/24,O=s1(l.i,l.h,C),F=u(l.i,P);F.air=O.air,e.past={year:w.getUTCFullYear(),doy:F.doy,frac:P,env:F,wx:O},e.hour=l.h,e.year()},c=w=>w.ice>.01;function v(w,C=l.h,P=null){l.i=Ae(w,1,He.n-1),l.h=C,l.frac=l.h/24,l.live=!1,l.play=P,l.faded=l.t,e.season=e.weather="now",au(l.i),n(()=>{m(),t.season(e.env,!0)}),A()}function p(){l.live=!0,l.play=null,l.i=d(),l.faded=l.t,n(()=>{e.past=null,e.season=e.weather=e.hour="now",e.year(),t.season(e.env,!0)}),A()}function g(w){l.play===w?(l.play=null,w==="year"&&au(l.i)):(l.live&&v(d(),e.h,w),l.play=w,l.frac=l.h/24,w==="year"&&(l.i>He.n-5&&v(l.i-365,12,w),l.h=12)),A()}let f=Ye("b"),x=Ye("p"),_=Ye("p"),y=Ye("div",{id:"day"},f,x,_);document.body.append(y);function A(){y.className=a?o.bright()>.46?"dark":"":"under";let w=e.dim>.6,C=e.env,P=l.i,O=l.live?null:e.past?.wx,F=e.env.iced?`Ice ${ra(C.ice)}${(e.past?.env.deep??0)>.02?`, snow on the ice ${ra(e.past.env.deep)}`:""}`:`Water ${Xs(C.water)}`,V=Os(),B=mn()?"short":"long";if(f.textContent=Qr(l.live?Wn(V.year,V.month,V.day):P,{weekday:B,month:B,day:"numeric",year:"numeric"}),l.live)x.textContent=`${gl(e.h)}, now${e.live?`: ${e.live.name}, ${Xs(e.live.air)}`:""}`,_.textContent=F;else if(l.play==="year")x.textContent=`High ${Xs(He.hi[P])}, low ${Xs(He.lo[P])}`,_.textContent=F;else{let X=w&&e.moon?.alt>0&&O.cloud<.85?`, moon ${Ys(e.moon.lit*100)}% lit`:"";x.textContent=`${gl(l.h)}, ${cw(O,w)}, ${Xs(O.air)}${X}`,_.textContent=`High ${Xs(He.hi[P])}, low ${Xs(He.lo[P])}. ${F}`}S.show?.()}let S={};function R(w){w.classList.add("days");let C=bd(),P=null,O=null,F=Ye("input",{type:"date",min:"1940-01-02",ariaLabel:"Date"});F.addEventListener("change",()=>{F.value>=F.min&&F.value<=F.max&&v(bl(F.value))});let V=(q,Q,ce)=>Ye("button",{type:"button",textContent:q,ariaLabel:ce||q,onclick:me=>{Q(),me.currentTarget.blur()}}),B=q=>{let Q=eo(l.i),ce=Q.getUTCFullYear()+q,me=Q.getUTCMonth(),ee=bs(Q.getUTCDate(),new Date(Date.UTC(ce,me+1,0)).getUTCDate());v(Wn(ce,me+1,ee))},X=Ye("input",{type:"range",min:0,max:23.95,step:.05,ariaLabel:"Time",oninput:()=>{l.h=+X.value,l.play=null,l.live?v(d(),l.h):(m(),A())},onchange:()=>X.blur()}),k=Ye("output"),re=V("Play the day",()=>{g("day"),l.play&&_s()}),J=V("Play the year",()=>{g("year"),l.play&&_s()}),$=V("Today",p),ne=(q,Q=1)=>{let ce=1;for(let me=1;me<He.n;me++)He[q][me]*Q>He[q][ce]*Q&&(ce=me);return ce},ae=Ye("select",{ariaLabel:"Records"}),L=[["Hottest day","hi",1,14,q=>Xs(q)],["Coldest day","lo",-1,7.5,q=>Xs(q)],["Most rain","rain",1,12,q=>`${(q/25.4).toFixed(1)} in`],["Most snow","snow",1,12,q=>`${Ys(q/2.54)} in`],["Strongest wind","wind",1,12,q=>`${Ys(q/1.609)} mph`],["Thickest ice","ice",1,12,q=>ra(q)]].map(([q,Q,ce,me,ee])=>{let be=ne(Q,ce);return{i:be,h:me,t:`${q}: ${ee(He[Q][be])}, ${Qr(be)}`}});ae.append(Ye("option",{textContent:"Records since 1940",value:""}),...L.map((q,Q)=>Ye("option",{textContent:q.t,value:Q}))),ae.onchange=()=>{let q=L[ae.value];ae.value="",ae.blur(),q&&v(q.i,q.h)};let he=Ye("select",{ariaLabel:"View"},Ye("option",{textContent:"At the waterline",value:"1"}),Ye("option",{textContent:"Under the water",value:""}));he.onchange=()=>{h(!!he.value),he.blur()};let G=Ye("div",{id:"list",hidden:!0}),K=V("Table",()=>{G.hidden=!G.hidden,G.style.bottom=w.offsetHeight+12+"px",K.setAttribute("aria-pressed",!G.hidden)}),te=dr("svg",{id:"ice",tabindex:0,role:"img","aria-label":"Ice on the pond in each winter since 1940. Use the arrow keys to move and Enter to open a day."}),ve=Ye("div",{id:"tip",hidden:!0});w.append(F,Ye("div",{className:"set",role:"group",ariaLabel:"Day"},V("\u2212",()=>v(l.i-1),"One day back"),Ye("span",{textContent:"Day"}),V("+",()=>v(l.i+1),"One day on")),Ye("div",{className:"set",role:"group",ariaLabel:"Year"},V("\u2212",()=>B(-1),"One year back"),Ye("span",{textContent:"Year"}),V("+",()=>B(1),"One year on")),Ye("label",{className:"time"},"Time",X,k),re,J,he,ae,$,Ye("div",{className:"head"},Ye("b",{textContent:"Ice on the pond, every winter since 1940"}),Ye("span",{textContent:`Calculated from the weather. ${Jr()?"Tap":"Click on"} a day to see it.`}),K),te),document.body.append(ve,G),w.append(Ye("a",{className:"credit",href:"https://open-meteo.com/",target:"_blank",rel:"noreferrer",textContent:"Weather: ERA5, Copernicus Climate Change Service, by Open-Meteo"}));let we=4,ze=124,Ce=40,U=[11,12,1,2,3,4,5],Xe={w:0,slot:0},ke=["Nov","Dec","Jan","Feb","Mar","Apr"],Le,Y,Se=[],pe=(q,Q)=>we+(Q-Wn(q.y,11,1))/181.25*ze,Me=q=>Ce+(q+.5)*Xe.slot;function We(){te.replaceChildren();let q=te.clientWidth||w.clientWidth-40;Xe.w=q,Xe.slot=(q-Ce-6)/C.length;let Q=bs(24,Fi(2,Xe.slot-Fi(2,Xe.slot*.2)));U.forEach((ce,me)=>{let ee=we+(Date.UTC(ce>6?2001:2002,ce-1,1)-Date.UTC(2001,10,1))/lu/181.25*ze;dr("path",{d:`M${Ce} ${Ys(ee)+.5}H${q-6}`,stroke:"#f3ead8","stroke-opacity":.16},te),me<6&&(dr("text",{x:0,y:ee+ze/12+4},te).textContent=ke[me])}),Se=C.map((ce,me)=>{let ee=dr("g",{fill:"#4f9fe0"},te);for(let[be,Re]of ce.seg){let Ie=Fi(we,pe(ce,be)),Ee=bs(we+ze,pe(ce,Re+1));Ee>Ie&&dr("rect",{x:(Me(me)-Q/2).toFixed(2),y:Ie.toFixed(1),width:Q.toFixed(2),height:Fi(1.2,Ee-Ie).toFixed(1),rx:bs(3,Q/3,(Ee-Ie)/2).toFixed(2)},ee)}return ce.y%10===0&&(dr("text",{x:Me(me),y:we+ze+17,"text-anchor":"middle"},te).textContent=ce.y),ee}),Y=dr("circle",{r:4,fill:"none",stroke:"#fff","stroke-width":1.5,visibility:"hidden"},te),Le=dr("circle",{r:5,fill:"#d9930c",stroke:"#140f09","stroke-width":2},te),N()}let Te=q=>{let Q=eo(q);return Q.getUTCFullYear()-(Q.getUTCMonth()<6?1:0)-1940},N=()=>{let q=Ae(Te(l.i),0,C.length-1);Le.setAttribute("cx",Me(q)),Le.setAttribute("cy",Ae(pe(C[q],l.i+l.frac),we-2,we+ze+3))},E=q=>`Winter ${q.y}\u2013${String(q.y+1).slice(2)}`,j=q=>q.seg.length?`Ice from ${Qr(q.first,{month:"long",day:"numeric"})} ${q.open?"until now":"to "+Qr(q.last,{month:"long",day:"numeric"})}`:q.now?"No ice yet":"No ice";function T(q,Q,ce,me){if(P!==null&&Se[P]?.setAttribute("fill","#4f9fe0"),P=q,q===null){ve.hidden=!0,Y.setAttribute("visibility","hidden");return}let ee=C[q];Q=Ae(Q,Wn(ee.y,11,1),bs(He.n-1,Wn(ee.y+1,5,1))),O=[q,Q],Se[q].setAttribute("fill","#8cc4f2"),Y.setAttribute("visibility","visible"),Y.setAttribute("cx",Me(q)),Y.setAttribute("cy",pe(ee,Q+.5)),ve.replaceChildren(Ye("b",{textContent:`${Qr(Q)}: ${He.ice[Q]>.01?`ice ${ra(He.ice[Q])}`:"no ice"}`}),Ye("div",{textContent:`${E(ee)}. ${j(ee)}`}),...ee.seg.length?[Ye("div",{textContent:`${ee.days} ${ee.days===1?"day":"days"} with ice, up to ${ra(ee.top)} thick`})]:[]),ve.hidden=!1;let be=te.getBoundingClientRect(),Re=be.left+(ce??Me(q)),Ie=ve.offsetWidth;ve.style.left=Ae(Re-Ie/2,8,innerWidth-Ie-8)+"px",ve.style.top=be.top-ve.offsetHeight-10+"px"}let D=q=>{let Q=te.getBoundingClientRect(),ce=Ae(r1((q.clientX-Q.left-Ce)/Xe.slot),0,C.length-1),me=Wn(C[ce].y,11,1)+Ys((q.clientY-Q.top-we)/ze*181.25-.5);return[ce,me]};te.addEventListener("pointermove",q=>{let[Q,ce]=D(q);T(Q,ce)}),te.addEventListener("pointerleave",()=>T(null)),te.addEventListener("blur",()=>T(null)),te.addEventListener("click",q=>{let[Q,ce]=D(q);T(Q,ce),v(O[1],l.live?12:l.h),Jr()&&T(null)}),te.addEventListener("keydown",q=>{let Q={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-7],ArrowDown:[0,7]}[q.key];if(q.key==="Enter"&&O)return v(O[1],l.live?12:l.h);if(!Q)return;q.preventDefault();let ce=P??Ae(Te(l.i),0,C.length-1),me=Ae(ce+Q[0],0,C.length-1),ee=(O?.[1]??C[ce].at)-Wn(C[ce].y,11,1);T(me,Wn(C[me].y,11,1)+ee+Q[1])});let H=()=>{let q=Q=>{let ce={month:"short",day:"numeric"};return Ye("tr",{},Ye("td",{},Ye("button",{type:"button",textContent:`${Q.y}\u2013${String(Q.y+1).slice(2)}`,onclick:()=>{v(Q.seg.length?Q.at:bs(Wn(Q.y+1,1,20),He.n-1),12),mn()&&(K.click(),_s())}})),...[Q.seg.length?Qr(Q.first,ce):Q.now?"no ice yet":"no ice",Q.seg.length?Q.open?"until now":Qr(Q.last,ce):"",Q.days,Q.seg.length?ra(Q.top):""].map(me=>Ye("td",{textContent:me})))};G.replaceChildren(Ye("button",{type:"button",className:"close",textContent:"Close the table",onclick:()=>K.click()}),Ye("table",{},Ye("thead",{},Ye("tr",{},...["Winter","First ice","Last ice","Days with ice","Thickest ice"].map(Q=>Ye("th",{textContent:Q})))),Ye("tbody",{},...[...C].reverse().map(q))))};S.show=()=>{F.max=aa(He.n-1),document.activeElement!==F&&(F.value=aa(l.i)),(document.activeElement!==X||l.play)&&(X.value=l.live?e.h:l.h),k.textContent=l.live?"Now":gl(l.h),re.setAttribute("aria-pressed",l.play==="day"),J.setAttribute("aria-pressed",l.play==="year"),$.disabled=l.live,Le&&N()},S.data=()=>{C=bd(),We(),H(),S.show()},addEventListener("resize",We),S.data(),addEventListener("keydown",q=>{q.key==="Escape"&&!G.hidden&&K.click()})}let b=async()=>{await lw(e.live?.daily),l.live&&(l.i=d()),S.data?.(),A()};e.loaded&&e.loaded.then(b),i.q?.has("day")&&setTimeout(()=>v(bl(i.q.get("day")),+i.q.get("at")||12),50);let M=0;return{near:290,stay:2e4,open:!0,ui:R,view:h,camera:(w,C)=>{a&&o.camera(w,C)},over:w=>{a&&o.over(w)},A:o.A,stars:o.stars,go:(w,C,P)=>v(typeof w=="string"?bl(w):w,C,P),live:p,play:g,S:l,D:He,winters:bd,weatherAt:s1,step(w,C){if(o.step(w),l.t=C,l.play==="day"&&(l.h+=w*24/70,l.h>21&&au(bs(He.n-1,l.i+1)),l.h>=24&&(l.i>=He.n-2?(l.h=23.9,l.play=null):(l.h-=24,l.i++))),l.play==="year")for(l.frac+=w*365/120;l.frac>=1;){if(l.frac--,l.i>=He.n-2){l.play=null;break}l.i++}if(!l.live){let P=u(l.i,l.play==="year"?l.frac:l.h/24);c(P)!==e.env.iced||t.jumps(P)&&C-l.faded>2.5?(l.faded=C,n(()=>{m(),t.season(e.env,!0)})):(m(),t.jumps(e.env)||t.season(e.env,!0))}(C-M>.2||C<M)&&(M=C,A())}}}var p1={fishing:Ym,days:d1,line:ou};var zi=new URLSearchParams(location.search),Zs=document.querySelector("canvas"),Gt=new yh({canvas:Zs,antialias:!1,powerPreference:"high-performance",stencil:!1});Gt.outputColorSpace=Ps;Gt.toneMapping=qi;Gt.autoClear=!1;var Vt=new nn(52,1,.06,60),to=new _n,g1=new bh,v1=new Sh,_i=new nn,$s=new Et(4,4,{type:En,samples:2}),x1=new dt,Rd=new Et(1024,1024,{generateMipmaps:!0,minFilter:Ut,depthBuffer:!1});xe.tMask.value=Rd.texture;var y1=new Si(new Uint8Array(4),1,1);y1.needsUpdate=!0;var Tl=new bn(-Vo/2,Vo/2,Vo/2,-Vo/2,.1,30);Tl.position.set(xe.uMaskC.value.x,12,xe.uMaskC.value.y);Tl.up.set(0,0,-1);Tl.lookAt(xe.uMaskC.value.x,0,xe.uMaskC.value.y);Tl.layers.set(2);Vt.layers.set(0);_i.layers.set(1);var vn=new Uh(Gt,Vt);to.add(J0(),Z0($s.texture,x1),im(Gt),rm());var mr=Cm(to,Vt,zi,Gt),fu=Math.min(devicePixelRatio||1,1.3),Sd=0,Ml=!0,pr={},_1=0,du=0,qn=fu,cu=0,Td=0,Ad=15,Ed=!1,Js=!1,gn=+(zi.get("t")||40),ca=zi.has("manual"),uu=document.documentElement.dataset.idea,hw=p1[uu],Ui=new Ph(zi,(i,e)=>queueMicrotask(()=>mr.season(i,e))),Sl=vn.final.mat.uniforms;function la(i){let e=Ui.step(i);Sl.exposure.value=Ui.exposure,Sl.night.value=Ui.night,Dt?.light?.(),mr.weather(e)}var m1=zi.has("clear")&&(()=>{xe.uC.value.setScalar(.02),xe.uKd.value.setScalar(.02),xe.uScat.value.setScalar(.004),Sl.exposure.value=.62}),b1=i=>pr.low&&Math.min(1,(Dt.low?.()??pr.low)+Math.max(0,560-i)/1600);function mu(){let i=innerWidth,e=innerHeight;Gt.setPixelRatio(du||qn),Gt.setSize(i,e,!1),Vt.aspect=i/e,Vt.fov=i<e?84:70,_1=i<e?.13:0,Vt.updateProjectionMatrix(),xe.uPx.value=2*Math.tan(Vt.fov*Math.PI/360)/(e*qn);let t=Math.round(i*qn),n=Math.round(e*qn);vn.size(t,n,b1(n)),vn.out=qn<du*.98?vn.small:null,vn.out&&vn.small.setSize(t,n),Sl.grain.value=vn.out?0:1,$s.setSize(t>>1,n>>1);let[s,r]=pr.mirror||[0,1];$s.scissorTest=!!pr.mirror,$s.scissor.set(0,s*$s.height|0,$s.width,Math.ceil((r-s)*$s.height)),Ml=!0}addEventListener("resize",()=>{Js=!0});mu();Zs.addEventListener("webglcontextrestored",()=>location.reload());function no(){Js&&(Js=!1,mu());let i=!ws||Ml||Sd%2===0,e=!ws||Ml||Sd%2===1;if(Ml||Sd++,Ml=!1,xe.uTime.value=gn,q0(gn),pr.low&&vn.part(b1(vn.h)),Dt?.draw)return Dt.draw(gn);Vt.position.set(.012*Math.sin(gn*.23),-1.12+.01*Math.sin(gn*.31),.012*Math.sin(gn*.17)),Vt.rotation.set(.25+.003*Math.sin(gn*.27),_1+.004*Math.sin(gn*.19),.003*Math.sin(gn*.21),"XYZ"),Vt.updateMatrixWorld(),(zi.has("free")||zi.has("follow"))&&mr.freeCam?.(Vt),xe.uGlass.value=0,Dt?.camera?.(Vt,gn),Dt?.before?.(),g1.render(Gt),v1.render(Gt,gn),Gt.setClearColor(0,0),i&&(xe.uMir.value=2,xe.tMask.value=y1,Gt.setRenderTarget(Rd),Gt.clear(),Gt.render(to,Tl),xe.tMask.value=Rd.texture),_i.position.set(Vt.position.x,-Vt.position.y,Vt.position.z),_i.rotation.set(-Vt.rotation.x,Vt.rotation.y,-Vt.rotation.z,Vt.rotation.order),_i.fov=Vt.fov,_i.aspect=Vt.aspect,_i.near=.06,_i.far=30,_i.updateProjectionMatrix(),_i.updateMatrixWorld(),x1.multiplyMatrices(_i.projectionMatrix,_i.matrixWorldInverse),!Dt?.noMirror&&i&&(xe.uMir.value=1,Gt.setRenderTarget($s),Gt.clear(),Gt.render(to,_i)),xe.uMir.value=0,Gt.setRenderTarget(vn.main),Gt.clear(),Gt.render(to,Vt),vn.finish(vn.out),Dt?.over?.(gn,e,pr.high),vn.out&&(vn.grow.mat.uniforms.t.value=vn.small.texture,vn.go(vn.grow,null))}var w1=i=>M1(()=>Ui.set("season",i));function M1(i){if(ca){i();for(let s=0;s<6;s++)la(1);return}no();let e=document.querySelector(".old"),t=document.createElement("canvas"),n=t.getContext("2d");t.className="old",t.width=Zs.width,t.height=Zs.height,n.drawImage(Zs,0,0),e&&(n.globalAlpha=+getComputedStyle(e).opacity,n.drawImage(e,0,0,t.width,t.height),e.remove()),Zs.after(t),i();for(let s=0;s<6;s++)la(1);requestAnimationFrame(()=>requestAnimationFrame(()=>{t.style.opacity=0,setTimeout(()=>t.remove(),1e3)}))}function pu(i){gn+=i,xe.uTime.value=gn,la(i),m1&&m1(),Dt?.step?.(i,gn),mr.step(i,gn),Dt?.after?.(i,gn)}var S1=(i,e)=>{i==="season"?w1(e):Ui.set(i,e)},Dt=hw?.({scene:to,cam:Vt,mirCam:_i,gl:Gt,life:mr,world:Ui,post:vn,fin:Sl,canvas:Zs,q:zi,change:S1,turn:w1,fade:M1,relight:la,manual:ca,get t(){return gn}});Dt?.cut&&(pr=Dt.cut,Js=!0);Dt?.sharp&&(fu=qn=Math.min(devicePixelRatio||1,Dt.sharp),Js=!0);if(Dt?.start)for(let i in Dt.start)zi.has(i)||Ui.set(i,Dt.start[i]);if(!ca||zi.has("ui"))if(Dt?.ui){let i=document.getElementById("ui");i.className=Dt.barAt||"",Dt.ui(i);let e=document.createElement("output");e.id="status",i.prepend(nu(Ui,uu),...uu==="line"?[e]:[]),uu!=="days"&&i.append(dd());let t=()=>{e.textContent=fd(Ui)};t(),setInterval(t,700);let n,s=!0,r=!0,o=l=>{clearTimeout(n),n=setTimeout(()=>{mn()||(s&&(i.matches(":hover")||i.contains(document.activeElement))?o(2500):i.classList.add("off"))},l)},a=l=>{i.classList.remove("off"),o(l)},h=l=>{if(mn())return;let d=s,u=i.classList.contains("off");s=i.contains(l.target)||!(u&&Dt.busy?.())&&(Dt.barAt==="top"?l.clientY<(u?56:i.offsetHeight+12):l.clientY>innerHeight-Math.max(Dt.near||130,u?0:i.offsetHeight+12)),s?a(6e3):d&&!i.classList.contains("off")&&(o(r?8e3:Dt.barAt==="top"?2500:5e3),r=!1)};addEventListener("pointermove",h),addEventListener("pointerdown",h),addEventListener("keydown",l=>{(l.key==="Tab"||i.contains(document.activeElement))&&(s=!0,a(6e3))}),a(Dt.stay||6e3),tu(i,Dt.open)}else Gm({world:Ui,life:mr,change:S1});zi.has("call")&&setTimeout(()=>mr.call(zi.get("call")),2500);var Pd=0,wl=0,hu=0,Ld=16,Cd=[innerWidth,innerHeight],ws=Jr()&&!ca&&km({gl:Gt,draw:no,size:(i,e)=>{qn=i,du=e,mu()}});function Id(i){if(requestAnimationFrame(Id),(innerWidth!==Cd[0]||innerHeight!==Cd[1])&&(Cd=[innerWidth,innerHeight],Js=!0),ws&&ws.skip())return;let e=i-Pd,t=Math.min(.05,e/1e3||.016);if(Pd=i,e>400&&(wl=hu=cu=0),pu(t),no(),ws)return ws.seen(e,i);wl+=t,hu++,wl>2&&(Ld=wl/hu*1e3,wl=0,hu=0,Ld>21?(Td=0,++cu>1&&(cu=0,Ed&&(Ad=Math.min(450,Ad*4)),Ed=!1,qn>.6&&(qn=Math.max(.6,qn*.86),Js=!0))):(cu=0,++Td>Ad&&qn<fu&&(Td=0,Ed=!0,qn=Math.min(fu,qn*1.1),Js=!0)))}window.pond={scene:to,gl:Gt,post:vn,mirRT:$s,caustics:g1,ripples:v1,draw:no,ready:!0,life:mr,world:Ui,cam:Vt,U:xe,mode:Dt,hand:ws,size(i,e){qn=i,du=e,mu()},recut(i){pr=i,Js=!0},sim(i){for(let e=0,t=Math.round(i*60);e<t;e++)pu(1/60);return no(),gn},run(i,e){for(let t=0,n=Math.round(i*60);t<n&&e?.(t/60)!==!0;t++)pu(1/60);no()},stats:()=>({ms:Ld,scale:qn,calls:Gt.info.render.calls})};if(!ca){Zs.style.opacity=0;let i=document.getElementById("wait"),e=async()=>{if(ws){for(let t=0;t<60;t++)pu(.05);await ws.start(),Pd=performance.now(),requestAnimationFrame(Id)}i.remove(),Zs.style.opacity=1,hd()};Promise.race([Ui.loaded,new Promise(t=>setTimeout(t,3e3))]).then(()=>{for(let t=0;t<6;t++)la(1);setTimeout(e,60)})}ca?queueMicrotask(()=>{for(let i=0;i<6;i++)la(1);no(),document.getElementById("wait")?.remove(),hd()}):ws||requestAnimationFrame(Id);})();
