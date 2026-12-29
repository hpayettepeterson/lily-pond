(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var mp=0,ef=1,gp=2;var tf=1,vp=2,cs=3,Wi=0,hn=1,Pt=2,Ns=0,wr=1,Pr=2,nf=3,sf=4,hs=5,sr=100,xp=101,yp=102,_p=103,bp=104,wp=200,Fs=201,Mp=202,Sp=203,_o=204,ss=205,Tp=206,Ap=207,Ep=208,Cp=209,Rp=210,Pp=211,Lp=212,Ip=213,Dp=214,Ec=0,Cc=1,Rc=2,Mr=3,Pc=4,Lc=5,Ic=6,Dc=7,rf=0,Np=1,Fp=2,qi=0,Up=1,zp=2,kp=3,Bp=4,Op=5,Vp=6,Gp=7;var of=300,Lr=301,Ir=302,Nc=303,Fc=304,ja=306,Tn=1e3,ns=1001,tc=1002,An=1003,Hp=1004;var Qa=1005;var Et=1006,Uc=1007;var Ut=1008;var Ti=1009,af=1010,lf=1011,Io=1012,zc=1013,us=1014,mi=1015,_n=1016,kc=1017,Bc=1018,Do=1020,cf=35902,hf=35899,uf=1021,ff=1022,sn=1023,bo=1026,No=1027,Fo=1028,Oc=1029,df=1030,Vc=1031;var Gc=1033,el=33776,tl=33777,nl=33778,il=33779,Hc=35840,Wc=35841,qc=35842,Xc=35843,Yc=36196,$c=37492,Zc=37496,Jc=37808,Kc=37809,jc=37810,Qc=37811,eh=37812,th=37813,nh=37814,ih=37815,sh=37816,rh=37817,oh=37818,ah=37819,lh=37820,ch=37821,hh=36492,uh=36494,fh=36495,dh=36283,ph=36284,mh=36285,gh=36286;var Ta=2300,nc=2301,ec=2302,Hu=2400,Wu=2401,qu=2402;var Wp=3200,qp=3201;var Xp=0,Yp=1,Xi="",ui="srgb",Ps="srgb-linear",Aa="linear",St="srgb";var br=7680;var Xu=519,$p=512,Zp=513,Jp=514,pf=515,Kp=516,jp=517,Qp=518,e0=519,ic=35044,fs=35048;var mf="300 es",Hi=2e3,Ea=2001;var Ls=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vd=1234567,ba=Math.PI/180,wo=180/Math.PI;function is(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[t&63|128]+Ln[t>>8&255]+"-"+Ln[t>>16&255]+Ln[t>>24&255]+Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]).toLowerCase()}function ht(n,e,t){return Math.max(e,Math.min(t,n))}function gf(n,e){return(n%e+e)%e}function U1(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function z1(n,e,t){return n!==e?(t-n)/(e-n):0}function wa(n,e,t){return(1-t)*n+t*e}function k1(n,e,t,i){return wa(n,e,1-Math.exp(-t*i))}function B1(n,e=1){return e-Math.abs(gf(n,e*2)-e)}function O1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function V1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function G1(n,e){return n+Math.floor(Math.random()*(e-n+1))}function H1(n,e){return n+Math.random()*(e-n)}function W1(n){return n*(.5-Math.random())}function q1(n){n!==void 0&&(Vd=n);let e=Vd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function X1(n){return n*ba}function Y1(n){return n*wo}function $1(n){return(n&n-1)===0&&n!==0}function Z1(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function J1(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function K1(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),h=o(t/2),l=r((e+i)/2),d=o((e+i)/2),u=r((e-i)/2),m=o((e-i)/2),c=r((i-e)/2),v=o((i-e)/2);switch(s){case"XYX":n.set(a*d,h*u,h*m,a*l);break;case"YZY":n.set(h*m,a*d,h*u,a*l);break;case"ZXZ":n.set(h*u,h*m,a*d,a*l);break;case"XZX":n.set(a*d,h*v,h*c,a*l);break;case"YXY":n.set(h*c,a*d,h*v,a*l);break;case"ZYZ":n.set(h*v,h*c,a*d,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Gi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Mt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Gn={DEG2RAD:ba,RAD2DEG:wo,generateUUID:is,clamp:ht,euclideanModulo:gf,mapLinear:U1,inverseLerp:z1,lerp:wa,damp:k1,pingpong:B1,smoothstep:O1,smootherstep:V1,randInt:G1,randFloat:H1,randFloatSpread:W1,seededRandom:q1,degToRad:X1,radToDeg:Y1,isPowerOfTwo:$1,ceilPowerOfTwo:Z1,floorPowerOfTwo:J1,setQuaternionFromProperEuler:K1,normalize:Mt,denormalize:Gi},Ne=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let h=i[s+0],l=i[s+1],d=i[s+2],u=i[s+3],m=r[o+0],c=r[o+1],v=r[o+2],p=r[o+3];if(a===0){e[t+0]=h,e[t+1]=l,e[t+2]=d,e[t+3]=u;return}if(a===1){e[t+0]=m,e[t+1]=c,e[t+2]=v,e[t+3]=p;return}if(u!==p||h!==m||l!==c||d!==v){let g=1-a,f=h*m+l*c+d*v+u*p,x=f>=0?1:-1,b=1-f*f;if(b>Number.EPSILON){let A=Math.sqrt(b),S=Math.atan2(A,f*x);g=Math.sin(g*S)/A,a=Math.sin(a*S)/A}let y=a*x;if(h=h*g+m*y,l=l*g+c*y,d=d*g+v*y,u=u*g+p*y,g===1-a){let A=1/Math.sqrt(h*h+l*l+d*d+u*u);h*=A,l*=A,d*=A,u*=A}}e[t]=h,e[t+1]=l,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],h=i[s+1],l=i[s+2],d=i[s+3],u=r[o],m=r[o+1],c=r[o+2],v=r[o+3];return e[t]=a*v+d*u+h*c-l*m,e[t+1]=h*v+d*m+l*u-a*c,e[t+2]=l*v+d*c+a*m-h*u,e[t+3]=d*v-a*u-h*m-l*c,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,h=Math.sin,l=a(i/2),d=a(s/2),u=a(r/2),m=h(i/2),c=h(s/2),v=h(r/2);switch(o){case"XYZ":this._x=m*d*u+l*c*v,this._y=l*c*u-m*d*v,this._z=l*d*v+m*c*u,this._w=l*d*u-m*c*v;break;case"YXZ":this._x=m*d*u+l*c*v,this._y=l*c*u-m*d*v,this._z=l*d*v-m*c*u,this._w=l*d*u+m*c*v;break;case"ZXY":this._x=m*d*u-l*c*v,this._y=l*c*u+m*d*v,this._z=l*d*v+m*c*u,this._w=l*d*u-m*c*v;break;case"ZYX":this._x=m*d*u-l*c*v,this._y=l*c*u+m*d*v,this._z=l*d*v-m*c*u,this._w=l*d*u+m*c*v;break;case"YZX":this._x=m*d*u+l*c*v,this._y=l*c*u+m*d*v,this._z=l*d*v-m*c*u,this._w=l*d*u-m*c*v;break;case"XZY":this._x=m*d*u-l*c*v,this._y=l*c*u-m*d*v,this._z=l*d*v+m*c*u,this._w=l*d*u+m*c*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],h=t[9],l=t[2],d=t[6],u=t[10],m=i+a+u;if(m>0){let c=.5/Math.sqrt(m+1);this._w=.25/c,this._x=(d-h)*c,this._y=(r-l)*c,this._z=(o-s)*c}else if(i>a&&i>u){let c=2*Math.sqrt(1+i-a-u);this._w=(d-h)/c,this._x=.25*c,this._y=(s+o)/c,this._z=(r+l)/c}else if(a>u){let c=2*Math.sqrt(1+a-i-u);this._w=(r-l)/c,this._x=(s+o)/c,this._y=.25*c,this._z=(h+d)/c}else{let c=2*Math.sqrt(1+u-i-a);this._w=(o-s)/c,this._x=(r+l)/c,this._y=(h+d)/c,this._z=.25*c}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,h=t._y,l=t._z,d=t._w;return this._x=i*d+o*a+s*l-r*h,this._y=s*d+o*h+r*a-i*l,this._z=r*d+o*l+i*h-s*a,this._w=o*d-i*a-s*h-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let h=1-a*a;if(h<=Number.EPSILON){let c=1-t;return this._w=c*o+t*this._w,this._x=c*i+t*this._x,this._y=c*s+t*this._y,this._z=c*r+t*this._z,this.normalize(),this}let l=Math.sqrt(h),d=Math.atan2(l,a),u=Math.sin((1-t)*d)/l,m=Math.sin(t*d)/l;return this._w=o*u+this._w*m,this._x=i*u+this._x*m,this._y=s*u+this._y*m,this._z=r*u+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,h=e.w,l=2*(o*s-a*i),d=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+h*l+o*u-a*d,this.y=i+h*d+a*l-r*u,this.z=s+h*u+r*d-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,h=t.z;return this.x=s*h-r*a,this.y=r*o-i*h,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return yu.copy(this).projectOnVector(e),this.sub(yu)}reflect(e){return this.sub(yu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yu=new X,Gd=new Vn,st=class n{constructor(e,t,i,s,r,o,a,h,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,h,l)}set(e,t,i,s,r,o,a,h,l){let d=this.elements;return d[0]=e,d[1]=s,d[2]=a,d[3]=t,d[4]=r,d[5]=h,d[6]=i,d[7]=o,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],h=i[6],l=i[1],d=i[4],u=i[7],m=i[2],c=i[5],v=i[8],p=s[0],g=s[3],f=s[6],x=s[1],b=s[4],y=s[7],A=s[2],S=s[5],R=s[8];return r[0]=o*p+a*x+h*A,r[3]=o*g+a*b+h*S,r[6]=o*f+a*y+h*R,r[1]=l*p+d*x+u*A,r[4]=l*g+d*b+u*S,r[7]=l*f+d*y+u*R,r[2]=m*p+c*x+v*A,r[5]=m*g+c*b+v*S,r[8]=m*f+c*y+v*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],l=e[7],d=e[8];return t*o*d-t*a*l-i*r*d+i*a*h+s*r*l-s*o*h}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],l=e[7],d=e[8],u=d*o-a*l,m=a*h-d*r,c=l*r-o*h,v=t*u+i*m+s*c;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/v;return e[0]=u*p,e[1]=(s*l-d*i)*p,e[2]=(a*i-s*o)*p,e[3]=m*p,e[4]=(d*t-s*h)*p,e[5]=(s*r-a*t)*p,e[6]=c*p,e[7]=(i*h-l*t)*p,e[8]=(o*t-i*r)*p,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let h=Math.cos(r),l=Math.sin(r);return this.set(i*h,i*l,-i*(h*o+l*a)+o+e,-s*l,s*h,-s*(-l*o+h*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(_u.makeScale(e,t)),this}rotate(e){return this.premultiply(_u.makeRotation(-e)),this}translate(e,t){return this.premultiply(_u.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_u=new st;function vf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ca(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function t0(){let n=Ca("canvas");return n.style.display="block",n}var Hd={};function Mo(n){n in Hd||(Hd[n]=!0,console.warn(n))}function n0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Wd=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qd=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function j1(){let n={enabled:!0,workingColorSpace:Ps,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===St&&(s.r=Rs(s.r),s.g=Rs(s.g),s.b=Rs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===St&&(s.r=xo(s.r),s.g=xo(s.g),s.b=xo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xi?Aa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Mo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Mo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ps]:{primaries:e,whitePoint:i,transfer:Aa,toXYZ:Wd,fromXYZ:qd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ui},outputColorSpaceConfig:{drawingBufferColorSpace:ui}},[ui]:{primaries:e,whitePoint:i,transfer:St,toXYZ:Wd,fromXYZ:qd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ui}}}),n}var mt=j1();function Rs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function xo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var so,sc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{so===void 0&&(so=Ca("canvas")),so.width=e.width,so.height=e.height;let s=so.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=so}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ca("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Rs(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Rs(t[i]/255)*255):t[i]=Rs(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Q1=0,So=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Q1++}),this.uuid=is(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(bu(s[o].image)):r.push(bu(s[o]))}else r=bu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function bu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?sc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var eg=0,wu=new X,$n=class n extends Ls{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ns,s=ns,r=Et,o=Ut,a=sn,h=Ti,l=n.DEFAULT_ANISOTROPY,d=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=is(),this.name="",this.source=new So(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=h,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(wu).x}get height(){return this.source.getSize(wu).y}get depth(){return this.source.getSize(wu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==of)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Tn:e.x=e.x-Math.floor(e.x);break;case ns:e.x=e.x<0?0:1;break;case tc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Tn:e.y=e.y-Math.floor(e.y);break;case ns:e.y=e.y<0?0:1;break;case tc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=of;$n.DEFAULT_ANISOTROPY=1;var _t=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,h=e.elements,l=h[0],d=h[4],u=h[8],m=h[1],c=h[5],v=h[9],p=h[2],g=h[6],f=h[10];if(Math.abs(d-m)<.01&&Math.abs(u-p)<.01&&Math.abs(v-g)<.01){if(Math.abs(d+m)<.1&&Math.abs(u+p)<.1&&Math.abs(v+g)<.1&&Math.abs(l+c+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,y=(c+1)/2,A=(f+1)/2,S=(d+m)/4,R=(u+p)/4,_=(v+g)/4;return b>y&&b>A?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=S/i,r=R/i):y>A?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=S/s,r=_/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=R/r,s=_/r),this.set(i,s,r,t),this}let x=Math.sqrt((g-v)*(g-v)+(u-p)*(u-p)+(m-d)*(m-d));return Math.abs(x)<.001&&(x=1),this.x=(g-v)/x,this.y=(u-p)/x,this.z=(m-d)/x,this.w=Math.acos((l+c+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rc=class extends Ls{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Et,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new $n(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Et,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new So(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tt=class extends rc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ra=class extends $n{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var To=class extends $n{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rs=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Bi):Bi.fromBufferAttribute(r,o),Bi.applyMatrix4(e.matrixWorld),this.expandByPoint(Bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Pl.copy(i.boundingBox)),Pl.applyMatrix4(e.matrixWorld),this.union(Pl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bi),Bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pa),Ll.subVectors(this.max,pa),ro.subVectors(e.a,pa),oo.subVectors(e.b,pa),ao.subVectors(e.c,pa),Ks.subVectors(oo,ro),js.subVectors(ao,oo),vr.subVectors(ro,ao);let t=[0,-Ks.z,Ks.y,0,-js.z,js.y,0,-vr.z,vr.y,Ks.z,0,-Ks.x,js.z,0,-js.x,vr.z,0,-vr.x,-Ks.y,Ks.x,0,-js.y,js.x,0,-vr.y,vr.x,0];return!Mu(t,ro,oo,ao,Ll)||(t=[1,0,0,0,1,0,0,0,1],!Mu(t,ro,oo,ao,Ll))?!1:(Il.crossVectors(Ks,js),t=[Il.x,Il.y,Il.z],Mu(t,ro,oo,ao,Ll))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ss),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ss=[new X,new X,new X,new X,new X,new X,new X,new X],Bi=new X,Pl=new rs,ro=new X,oo=new X,ao=new X,Ks=new X,js=new X,vr=new X,pa=new X,Ll=new X,Il=new X,xr=new X;function Mu(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){xr.fromArray(n,r);let a=s.x*Math.abs(xr.x)+s.y*Math.abs(xr.y)+s.z*Math.abs(xr.z),h=e.dot(xr),l=t.dot(xr),d=i.dot(xr);if(Math.max(-Math.max(h,l,d),Math.min(h,l,d))>a)return!1}return!0}var tg=new rs,ma=new X,Su=new X,Is=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):tg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ma.subVectors(e,this.center);let t=ma.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ma,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Su.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ma.copy(e.center).add(Su)),this.expandByPoint(ma.copy(e.center).sub(Su))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ts=new X,Tu=new X,Dl=new X,Qs=new X,Au=new X,Nl=new X,Eu=new X,Ao=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ts)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ts.copy(this.origin).addScaledVector(this.direction,t),Ts.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Tu.copy(e).add(t).multiplyScalar(.5),Dl.copy(t).sub(e).normalize(),Qs.copy(this.origin).sub(Tu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Dl),a=Qs.dot(this.direction),h=-Qs.dot(Dl),l=Qs.lengthSq(),d=Math.abs(1-o*o),u,m,c,v;if(d>0)if(u=o*h-a,m=o*a-h,v=r*d,u>=0)if(m>=-v)if(m<=v){let p=1/d;u*=p,m*=p,c=u*(u+o*m+2*a)+m*(o*u+m+2*h)+l}else m=r,u=Math.max(0,-(o*m+a)),c=-u*u+m*(m+2*h)+l;else m=-r,u=Math.max(0,-(o*m+a)),c=-u*u+m*(m+2*h)+l;else m<=-v?(u=Math.max(0,-(-o*r+a)),m=u>0?-r:Math.min(Math.max(-r,-h),r),c=-u*u+m*(m+2*h)+l):m<=v?(u=0,m=Math.min(Math.max(-r,-h),r),c=m*(m+2*h)+l):(u=Math.max(0,-(o*r+a)),m=u>0?r:Math.min(Math.max(-r,-h),r),c=-u*u+m*(m+2*h)+l);else m=o>0?-r:r,u=Math.max(0,-(o*m+a)),c=-u*u+m*(m+2*h)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Tu).addScaledVector(Dl,m),c}intersectSphere(e,t){Ts.subVectors(e.center,this.origin);let i=Ts.dot(this.direction),s=Ts.dot(Ts)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,h=i+o;return h<0?null:a<0?this.at(h,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,h,l=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,m=this.origin;return l>=0?(i=(e.min.x-m.x)*l,s=(e.max.x-m.x)*l):(i=(e.max.x-m.x)*l,s=(e.min.x-m.x)*l),d>=0?(r=(e.min.y-m.y)*d,o=(e.max.y-m.y)*d):(r=(e.max.y-m.y)*d,o=(e.min.y-m.y)*d),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-m.z)*u,h=(e.max.z-m.z)*u):(a=(e.max.z-m.z)*u,h=(e.min.z-m.z)*u),i>h||a>s)||((a>i||i!==i)&&(i=a),(h<s||s!==s)&&(s=h),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ts)!==null}intersectTriangle(e,t,i,s,r){Au.subVectors(t,e),Nl.subVectors(i,e),Eu.crossVectors(Au,Nl);let o=this.direction.dot(Eu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Qs.subVectors(this.origin,e);let h=a*this.direction.dot(Nl.crossVectors(Qs,Nl));if(h<0)return null;let l=a*this.direction.dot(Au.cross(Qs));if(l<0||h+l>o)return null;let d=-a*Qs.dot(Eu);return d<0?null:this.at(d/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},dt=class n{constructor(e,t,i,s,r,o,a,h,l,d,u,m,c,v,p,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,h,l,d,u,m,c,v,p,g)}set(e,t,i,s,r,o,a,h,l,d,u,m,c,v,p,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=h,f[2]=l,f[6]=d,f[10]=u,f[14]=m,f[3]=c,f[7]=v,f[11]=p,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/lo.setFromMatrixColumn(e,0).length(),r=1/lo.setFromMatrixColumn(e,1).length(),o=1/lo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),h=Math.cos(s),l=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let m=o*d,c=o*u,v=a*d,p=a*u;t[0]=h*d,t[4]=-h*u,t[8]=l,t[1]=c+v*l,t[5]=m-p*l,t[9]=-a*h,t[2]=p-m*l,t[6]=v+c*l,t[10]=o*h}else if(e.order==="YXZ"){let m=h*d,c=h*u,v=l*d,p=l*u;t[0]=m+p*a,t[4]=v*a-c,t[8]=o*l,t[1]=o*u,t[5]=o*d,t[9]=-a,t[2]=c*a-v,t[6]=p+m*a,t[10]=o*h}else if(e.order==="ZXY"){let m=h*d,c=h*u,v=l*d,p=l*u;t[0]=m-p*a,t[4]=-o*u,t[8]=v+c*a,t[1]=c+v*a,t[5]=o*d,t[9]=p-m*a,t[2]=-o*l,t[6]=a,t[10]=o*h}else if(e.order==="ZYX"){let m=o*d,c=o*u,v=a*d,p=a*u;t[0]=h*d,t[4]=v*l-c,t[8]=m*l+p,t[1]=h*u,t[5]=p*l+m,t[9]=c*l-v,t[2]=-l,t[6]=a*h,t[10]=o*h}else if(e.order==="YZX"){let m=o*h,c=o*l,v=a*h,p=a*l;t[0]=h*d,t[4]=p-m*u,t[8]=v*u+c,t[1]=u,t[5]=o*d,t[9]=-a*d,t[2]=-l*d,t[6]=c*u+v,t[10]=m-p*u}else if(e.order==="XZY"){let m=o*h,c=o*l,v=a*h,p=a*l;t[0]=h*d,t[4]=-u,t[8]=l*d,t[1]=m*u+p,t[5]=o*d,t[9]=c*u-v,t[2]=v*u-c,t[6]=a*d,t[10]=p*u+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ng,e,ig)}lookAt(e,t,i){let s=this.elements;return ci.subVectors(e,t),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),er.crossVectors(i,ci),er.lengthSq()===0&&(Math.abs(i.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),er.crossVectors(i,ci)),er.normalize(),Fl.crossVectors(ci,er),s[0]=er.x,s[4]=Fl.x,s[8]=ci.x,s[1]=er.y,s[5]=Fl.y,s[9]=ci.y,s[2]=er.z,s[6]=Fl.z,s[10]=ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],h=i[8],l=i[12],d=i[1],u=i[5],m=i[9],c=i[13],v=i[2],p=i[6],g=i[10],f=i[14],x=i[3],b=i[7],y=i[11],A=i[15],S=s[0],R=s[4],_=s[8],M=s[12],w=s[1],C=s[5],P=s[9],k=s[13],F=s[2],G=s[6],V=s[10],$=s[14],B=s[3],te=s[7],Q=s[11],Z=s[15];return r[0]=o*S+a*w+h*F+l*B,r[4]=o*R+a*C+h*G+l*te,r[8]=o*_+a*P+h*V+l*Q,r[12]=o*M+a*k+h*$+l*Z,r[1]=d*S+u*w+m*F+c*B,r[5]=d*R+u*C+m*G+c*te,r[9]=d*_+u*P+m*V+c*Q,r[13]=d*M+u*k+m*$+c*Z,r[2]=v*S+p*w+g*F+f*B,r[6]=v*R+p*C+g*G+f*te,r[10]=v*_+p*P+g*V+f*Q,r[14]=v*M+p*k+g*$+f*Z,r[3]=x*S+b*w+y*F+A*B,r[7]=x*R+b*C+y*G+A*te,r[11]=x*_+b*P+y*V+A*Q,r[15]=x*M+b*k+y*$+A*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],h=e[9],l=e[13],d=e[2],u=e[6],m=e[10],c=e[14],v=e[3],p=e[7],g=e[11],f=e[15];return v*(+r*h*u-s*l*u-r*a*m+i*l*m+s*a*c-i*h*c)+p*(+t*h*c-t*l*m+r*o*m-s*o*c+s*l*d-r*h*d)+g*(+t*l*u-t*a*c-r*o*u+i*o*c+r*a*d-i*l*d)+f*(-s*a*d-t*h*u+t*a*m+s*o*u-i*o*m+i*h*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],l=e[7],d=e[8],u=e[9],m=e[10],c=e[11],v=e[12],p=e[13],g=e[14],f=e[15],x=u*g*l-p*m*l+p*h*c-a*g*c-u*h*f+a*m*f,b=v*m*l-d*g*l-v*h*c+o*g*c+d*h*f-o*m*f,y=d*p*l-v*u*l+v*a*c-o*p*c-d*a*f+o*u*f,A=v*u*h-d*p*h-v*a*m+o*p*m+d*a*g-o*u*g,S=t*x+i*b+s*y+r*A;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/S;return e[0]=x*R,e[1]=(p*m*r-u*g*r-p*s*c+i*g*c+u*s*f-i*m*f)*R,e[2]=(a*g*r-p*h*r+p*s*l-i*g*l-a*s*f+i*h*f)*R,e[3]=(u*h*r-a*m*r-u*s*l+i*m*l+a*s*c-i*h*c)*R,e[4]=b*R,e[5]=(d*g*r-v*m*r+v*s*c-t*g*c-d*s*f+t*m*f)*R,e[6]=(v*h*r-o*g*r-v*s*l+t*g*l+o*s*f-t*h*f)*R,e[7]=(o*m*r-d*h*r+d*s*l-t*m*l-o*s*c+t*h*c)*R,e[8]=y*R,e[9]=(v*u*r-d*p*r-v*i*c+t*p*c+d*i*f-t*u*f)*R,e[10]=(o*p*r-v*a*r+v*i*l-t*p*l-o*i*f+t*a*f)*R,e[11]=(d*a*r-o*u*r-d*i*l+t*u*l+o*i*c-t*a*c)*R,e[12]=A*R,e[13]=(d*p*s-v*u*s+v*i*m-t*p*m-d*i*g+t*u*g)*R,e[14]=(v*a*s-o*p*s-v*i*h+t*p*h+o*i*g-t*a*g)*R,e[15]=(o*u*s-d*a*s+d*i*h-t*u*h-o*i*m+t*a*m)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,h=e.z,l=r*o,d=r*a;return this.set(l*o+i,l*a-s*h,l*h+s*a,0,l*a+s*h,d*a+i,d*h-s*o,0,l*h-s*a,d*h+s*o,r*h*h+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,h=t._w,l=r+r,d=o+o,u=a+a,m=r*l,c=r*d,v=r*u,p=o*d,g=o*u,f=a*u,x=h*l,b=h*d,y=h*u,A=i.x,S=i.y,R=i.z;return s[0]=(1-(p+f))*A,s[1]=(c+y)*A,s[2]=(v-b)*A,s[3]=0,s[4]=(c-y)*S,s[5]=(1-(m+f))*S,s[6]=(g+x)*S,s[7]=0,s[8]=(v+b)*R,s[9]=(g-x)*R,s[10]=(1-(m+p))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=lo.set(s[0],s[1],s[2]).length(),o=lo.set(s[4],s[5],s[6]).length(),a=lo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Oi.copy(this);let l=1/r,d=1/o,u=1/a;return Oi.elements[0]*=l,Oi.elements[1]*=l,Oi.elements[2]*=l,Oi.elements[4]*=d,Oi.elements[5]*=d,Oi.elements[6]*=d,Oi.elements[8]*=u,Oi.elements[9]*=u,Oi.elements[10]*=u,t.setFromRotationMatrix(Oi),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Hi,h=!1){let l=this.elements,d=2*r/(t-e),u=2*r/(i-s),m=(t+e)/(t-e),c=(i+s)/(i-s),v,p;if(h)v=r/(o-r),p=o*r/(o-r);else if(a===Hi)v=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Ea)v=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=d,l[4]=0,l[8]=m,l[12]=0,l[1]=0,l[5]=u,l[9]=c,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Hi,h=!1){let l=this.elements,d=2/(t-e),u=2/(i-s),m=-(t+e)/(t-e),c=-(i+s)/(i-s),v,p;if(h)v=1/(o-r),p=o/(o-r);else if(a===Hi)v=-2/(o-r),p=-(o+r)/(o-r);else if(a===Ea)v=-1/(o-r),p=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=d,l[4]=0,l[8]=0,l[12]=m,l[1]=0,l[5]=u,l[9]=0,l[13]=c,l[2]=0,l[6]=0,l[10]=v,l[14]=p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},lo=new X,Oi=new dt,ng=new X(0,0,0),ig=new X(1,1,1),er=new X,Fl=new X,ci=new X,Xd=new dt,Yd=new Vn,Dn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],h=s[1],l=s[5],d=s[9],u=s[2],m=s[6],c=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,c),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,c),this._z=Math.atan2(h,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-u,c),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(m,c),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ht(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,c));break;case"XZY":this._z=Math.asin(-ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,c),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Xd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yd.setFromEuler(this),this.setFromQuaternion(Yd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Dn.DEFAULT_ORDER="XYZ";var Eo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},sg=0,$d=new X,co=new Vn,As=new dt,Ul=new X,ga=new X,rg=new X,og=new Vn,Zd=new X(1,0,0),Jd=new X(0,1,0),Kd=new X(0,0,1),jd={type:"added"},ag={type:"removed"},ho={type:"childadded",child:null},Cu={type:"childremoved",child:null},Zt=class n extends Ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new X,t=new Dn,i=new Vn,s=new X(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new dt},normalMatrix:{value:new st}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return co.setFromAxisAngle(e,t),this.quaternion.multiply(co),this}rotateOnWorldAxis(e,t){return co.setFromAxisAngle(e,t),this.quaternion.premultiply(co),this}rotateX(e){return this.rotateOnAxis(Zd,e)}rotateY(e){return this.rotateOnAxis(Jd,e)}rotateZ(e){return this.rotateOnAxis(Kd,e)}translateOnAxis(e,t){return $d.copy(e).applyQuaternion(this.quaternion),this.position.add($d.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zd,e)}translateY(e){return this.translateOnAxis(Jd,e)}translateZ(e){return this.translateOnAxis(Kd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(As.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ul.copy(e):Ul.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ga.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?As.lookAt(ga,Ul,this.up):As.lookAt(Ul,ga,this.up),this.quaternion.setFromRotationMatrix(As),s&&(As.extractRotation(s.matrixWorld),co.setFromRotationMatrix(As),this.quaternion.premultiply(co.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jd),ho.child=e,this.dispatchEvent(ho),ho.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ag),Cu.child=e,this.dispatchEvent(Cu),Cu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),As.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),As.multiply(e.parent.matrixWorld)),e.applyMatrix4(As),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jd),ho.child=e,this.dispatchEvent(ho),ho.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,e,rg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,og,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let h=a.shapes;if(Array.isArray(h))for(let l=0,d=h.length;l<d;l++){let u=h[l];r(e.shapes,u)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let h=0,l=this.material.length;h<l;h++)a.push(r(e.materials,this.material[h]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let h=this.animations[a];s.animations.push(r(e.animations,h))}}if(t){let a=o(e.geometries),h=o(e.materials),l=o(e.textures),d=o(e.images),u=o(e.shapes),m=o(e.skeletons),c=o(e.animations),v=o(e.nodes);a.length>0&&(i.geometries=a),h.length>0&&(i.materials=h),l.length>0&&(i.textures=l),d.length>0&&(i.images=d),u.length>0&&(i.shapes=u),m.length>0&&(i.skeletons=m),c.length>0&&(i.animations=c),v.length>0&&(i.nodes=v)}return i.object=s,i;function o(a){let h=[];for(let l in a){let d=a[l];delete d.metadata,h.push(d)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Zt.DEFAULT_UP=new X(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vi=new X,Es=new X,Ru=new X,Cs=new X,uo=new X,fo=new X,Qd=new X,Pu=new X,Lu=new X,Iu=new X,Du=new _t,Nu=new _t,Fu=new _t,ir=class n{constructor(e=new X,t=new X,i=new X){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Vi.subVectors(e,t),s.cross(Vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Vi.subVectors(s,t),Es.subVectors(i,t),Ru.subVectors(e,t);let o=Vi.dot(Vi),a=Vi.dot(Es),h=Vi.dot(Ru),l=Es.dot(Es),d=Es.dot(Ru),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let m=1/u,c=(l*h-a*d)*m,v=(o*d-a*h)*m;return r.set(1-c-v,v,c)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Cs)===null?!1:Cs.x>=0&&Cs.y>=0&&Cs.x+Cs.y<=1}static getInterpolation(e,t,i,s,r,o,a,h){return this.getBarycoord(e,t,i,s,Cs)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Cs.x),h.addScaledVector(o,Cs.y),h.addScaledVector(a,Cs.z),h)}static getInterpolatedAttribute(e,t,i,s,r,o){return Du.setScalar(0),Nu.setScalar(0),Fu.setScalar(0),Du.fromBufferAttribute(e,t),Nu.fromBufferAttribute(e,i),Fu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Du,r.x),o.addScaledVector(Nu,r.y),o.addScaledVector(Fu,r.z),o}static isFrontFacing(e,t,i,s){return Vi.subVectors(i,t),Es.subVectors(e,t),Vi.cross(Es).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vi.subVectors(this.c,this.b),Es.subVectors(this.a,this.b),Vi.cross(Es).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;uo.subVectors(s,i),fo.subVectors(r,i),Pu.subVectors(e,i);let h=uo.dot(Pu),l=fo.dot(Pu);if(h<=0&&l<=0)return t.copy(i);Lu.subVectors(e,s);let d=uo.dot(Lu),u=fo.dot(Lu);if(d>=0&&u<=d)return t.copy(s);let m=h*u-d*l;if(m<=0&&h>=0&&d<=0)return o=h/(h-d),t.copy(i).addScaledVector(uo,o);Iu.subVectors(e,r);let c=uo.dot(Iu),v=fo.dot(Iu);if(v>=0&&c<=v)return t.copy(r);let p=c*l-h*v;if(p<=0&&l>=0&&v<=0)return a=l/(l-v),t.copy(i).addScaledVector(fo,a);let g=d*v-c*u;if(g<=0&&u-d>=0&&c-v>=0)return Qd.subVectors(r,s),a=(u-d)/(u-d+(c-v)),t.copy(s).addScaledVector(Qd,a);let f=1/(g+p+m);return o=p*f,a=m*f,t.copy(i).addScaledVector(uo,o).addScaledVector(fo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},i0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},tr={h:0,s:0,l:0},zl={h:0,s:0,l:0};function Uu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ft=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ui){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=mt.workingColorSpace){if(e=gf(e,1),t=ht(t,0,1),i=ht(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Uu(o,r,e+1/3),this.g=Uu(o,r,e),this.b=Uu(o,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=ui){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ui){let i=i0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rs(e.r),this.g=Rs(e.g),this.b=Rs(e.b),this}copyLinearToSRGB(e){return this.r=xo(e.r),this.g=xo(e.g),this.b=xo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ui){return mt.workingToColorSpace(In.copy(this),e),Math.round(ht(In.r*255,0,255))*65536+Math.round(ht(In.g*255,0,255))*256+Math.round(ht(In.b*255,0,255))}getHexString(e=ui){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(In.copy(this),t);let i=In.r,s=In.g,r=In.b,o=Math.max(i,s,r),a=Math.min(i,s,r),h,l,d=(a+o)/2;if(a===o)h=0,l=0;else{let u=o-a;switch(l=d<=.5?u/(o+a):u/(2-o-a),o){case i:h=(s-r)/u+(s<r?6:0);break;case s:h=(r-i)/u+2;break;case r:h=(i-s)/u+4;break}h/=6}return e.h=h,e.s=l,e.l=d,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=ui){mt.workingToColorSpace(In.copy(this),e);let t=In.r,i=In.g,s=In.b;return e!==ui?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(tr),this.setHSL(tr.h+e,tr.s+t,tr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(tr),e.getHSL(zl);let i=wa(tr.h,zl.h,t),s=wa(tr.s,zl.s,t),r=wa(tr.l,zl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new ft;ft.NAMES=i0;var lg=0,rr=class extends Ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=is(),this.name="",this.type="Material",this.blending=wr,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_o,this.blendDst=ss,this.blendEquation=sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=Mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=br,this.stencilZFail=br,this.stencilZPass=br,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==wr&&(i.blending=this.blending),this.side!==Wi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==_o&&(i.blendSrc=this.blendSrc),this.blendDst!==ss&&(i.blendDst=this.blendDst),this.blendEquation!==sr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Mr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==br&&(i.stencilFail=this.stencilFail),this.stencilZFail!==br&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==br&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let h=r[a];delete h.metadata,o.push(h)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Pa=class extends rr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=rf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var tn=new X,kl=new Ne,cg=0,Bt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ic,this.updateRanges=[],this.gpuType=mi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)kl.fromBufferAttribute(this,t),kl.applyMatrix3(e),this.setXY(t,kl.x,kl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Gi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Mt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Gi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Gi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Gi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Gi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),i=Mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),i=Mt(i,this.array),s=Mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),i=Mt(i,this.array),s=Mt(s,this.array),r=Mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ic&&(e.usage=this.usage),e}};var La=class extends Bt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ia=class extends Bt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Fe=class extends Bt{constructor(e,t,i){super(new Float32Array(e),t,i)}},hg=0,Mi=new dt,zu=new Zt,po=new X,hi=new rs,va=new rs,xn=new X,Qe=class n extends Ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vf(e)?Ia:La)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new st().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mi.makeRotationFromQuaternion(e),this.applyMatrix4(Mi),this}rotateX(e){return Mi.makeRotationX(e),this.applyMatrix4(Mi),this}rotateY(e){return Mi.makeRotationY(e),this.applyMatrix4(Mi),this}rotateZ(e){return Mi.makeRotationZ(e),this.applyMatrix4(Mi),this}translate(e,t,i){return Mi.makeTranslation(e,t,i),this.applyMatrix4(Mi),this}scale(e,t,i){return Mi.makeScale(e,t,i),this.applyMatrix4(Mi),this}lookAt(e){return zu.lookAt(e),zu.updateMatrix(),this.applyMatrix4(zu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(po).negate(),this.translate(po.x,po.y,po.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Fe(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];hi.setFromBufferAttribute(r),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Is);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let i=this.boundingSphere.center;if(hi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];va.setFromBufferAttribute(a),this.morphTargetsRelative?(xn.addVectors(hi.min,va.min),hi.expandByPoint(xn),xn.addVectors(hi.max,va.max),hi.expandByPoint(xn)):(hi.expandByPoint(va.min),hi.expandByPoint(va.max))}hi.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)xn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(xn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],h=this.morphTargetsRelative;for(let l=0,d=a.count;l<d;l++)xn.fromBufferAttribute(a,l),h&&(po.fromBufferAttribute(e,l),xn.add(po)),s=Math.max(s,i.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],h=[];for(let _=0;_<i.count;_++)a[_]=new X,h[_]=new X;let l=new X,d=new X,u=new X,m=new Ne,c=new Ne,v=new Ne,p=new X,g=new X;function f(_,M,w){l.fromBufferAttribute(i,_),d.fromBufferAttribute(i,M),u.fromBufferAttribute(i,w),m.fromBufferAttribute(r,_),c.fromBufferAttribute(r,M),v.fromBufferAttribute(r,w),d.sub(l),u.sub(l),c.sub(m),v.sub(m);let C=1/(c.x*v.y-v.x*c.y);isFinite(C)&&(p.copy(d).multiplyScalar(v.y).addScaledVector(u,-c.y).multiplyScalar(C),g.copy(u).multiplyScalar(c.x).addScaledVector(d,-v.x).multiplyScalar(C),a[_].add(p),a[M].add(p),a[w].add(p),h[_].add(g),h[M].add(g),h[w].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let _=0,M=x.length;_<M;++_){let w=x[_],C=w.start,P=w.count;for(let k=C,F=C+P;k<F;k+=3)f(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let b=new X,y=new X,A=new X,S=new X;function R(_){A.fromBufferAttribute(s,_),S.copy(A);let M=a[_];b.copy(M),b.sub(A.multiplyScalar(A.dot(M))).normalize(),y.crossVectors(S,M);let C=y.dot(h[_])<0?-1:1;o.setXYZW(_,b.x,b.y,b.z,C)}for(let _=0,M=x.length;_<M;++_){let w=x[_],C=w.start,P=w.count;for(let k=C,F=C+P;k<F;k+=3)R(e.getX(k+0)),R(e.getX(k+1)),R(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let m=0,c=i.count;m<c;m++)i.setXYZ(m,0,0,0);let s=new X,r=new X,o=new X,a=new X,h=new X,l=new X,d=new X,u=new X;if(e)for(let m=0,c=e.count;m<c;m+=3){let v=e.getX(m+0),p=e.getX(m+1),g=e.getX(m+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,p),o.fromBufferAttribute(t,g),d.subVectors(o,r),u.subVectors(s,r),d.cross(u),a.fromBufferAttribute(i,v),h.fromBufferAttribute(i,p),l.fromBufferAttribute(i,g),a.add(d),h.add(d),l.add(d),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(p,h.x,h.y,h.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let m=0,c=t.count;m<c;m+=3)s.fromBufferAttribute(t,m+0),r.fromBufferAttribute(t,m+1),o.fromBufferAttribute(t,m+2),d.subVectors(o,r),u.subVectors(s,r),d.cross(u),i.setXYZ(m+0,d.x,d.y,d.z),i.setXYZ(m+1,d.x,d.y,d.z),i.setXYZ(m+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)xn.fromBufferAttribute(e,t),xn.normalize(),e.setXYZ(t,xn.x,xn.y,xn.z)}toNonIndexed(){function e(a,h){let l=a.array,d=a.itemSize,u=a.normalized,m=new l.constructor(h.length*d),c=0,v=0;for(let p=0,g=h.length;p<g;p++){a.isInterleavedBufferAttribute?c=h[p]*a.data.stride+a.offset:c=h[p]*d;for(let f=0;f<d;f++)m[v++]=l[c++]}return new Bt(m,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let h=s[a],l=e(h,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let h=[],l=r[a];for(let d=0,u=l.length;d<u;d++){let m=l[d],c=e(m,i);h.push(c)}t.morphAttributes[a]=h}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,h=o.length;a<h;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let l in h)h[l]!==void 0&&(e[l]=h[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let h in i){let l=i[h];e.data.attributes[h]=l.toJSON(e.data)}let s={},r=!1;for(let h in this.morphAttributes){let l=this.morphAttributes[h],d=[];for(let u=0,m=l.length;u<m;u++){let c=l[u];d.push(c.toJSON(e.data))}d.length>0&&(s[h]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let d=s[l];this.setAttribute(l,d.clone(t))}let r=e.morphAttributes;for(let l in r){let d=[],u=r[l];for(let m=0,c=u.length;m<c;m++)d.push(u[m].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,d=o.length;l<d;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ep=new dt,yr=new Ao,Bl=new Is,tp=new X,Ol=new X,Vl=new X,Gl=new X,ku=new X,Hl=new X,np=new X,Wl=new X,Ue=class extends Zt{constructor(e=new Qe,t=new Pa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Hl.set(0,0,0);for(let h=0,l=r.length;h<l;h++){let d=a[h],u=r[h];d!==0&&(ku.fromBufferAttribute(u,e),o?Hl.addScaledVector(ku,d):Hl.addScaledVector(ku.sub(t),d))}t.add(Hl)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Bl.copy(i.boundingSphere),Bl.applyMatrix4(r),yr.copy(e.ray).recast(e.near),!(Bl.containsPoint(yr.origin)===!1&&(yr.intersectSphere(Bl,tp)===null||yr.origin.distanceToSquared(tp)>(e.far-e.near)**2))&&(ep.copy(r).invert(),yr.copy(e.ray).applyMatrix4(ep),!(i.boundingBox!==null&&yr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,yr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,h=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,m=r.groups,c=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,p=m.length;v<p;v++){let g=m[v],f=o[g.materialIndex],x=Math.max(g.start,c.start),b=Math.min(a.count,Math.min(g.start+g.count,c.start+c.count));for(let y=x,A=b;y<A;y+=3){let S=a.getX(y),R=a.getX(y+1),_=a.getX(y+2);s=ql(this,f,e,i,l,d,u,S,R,_),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let v=Math.max(0,c.start),p=Math.min(a.count,c.start+c.count);for(let g=v,f=p;g<f;g+=3){let x=a.getX(g),b=a.getX(g+1),y=a.getX(g+2);s=ql(this,o,e,i,l,d,u,x,b,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let v=0,p=m.length;v<p;v++){let g=m[v],f=o[g.materialIndex],x=Math.max(g.start,c.start),b=Math.min(h.count,Math.min(g.start+g.count,c.start+c.count));for(let y=x,A=b;y<A;y+=3){let S=y,R=y+1,_=y+2;s=ql(this,f,e,i,l,d,u,S,R,_),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let v=Math.max(0,c.start),p=Math.min(h.count,c.start+c.count);for(let g=v,f=p;g<f;g+=3){let x=g,b=g+1,y=g+2;s=ql(this,o,e,i,l,d,u,x,b,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function ug(n,e,t,i,s,r,o,a){let h;if(e.side===hn?h=i.intersectTriangle(o,r,s,!0,a):h=i.intersectTriangle(s,r,o,e.side===Wi,a),h===null)return null;Wl.copy(a),Wl.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Wl);return l<t.near||l>t.far?null:{distance:l,point:Wl.clone(),object:n}}function ql(n,e,t,i,s,r,o,a,h,l){n.getVertexPosition(a,Ol),n.getVertexPosition(h,Vl),n.getVertexPosition(l,Gl);let d=ug(n,e,t,i,Ol,Vl,Gl,np);if(d){let u=new X;ir.getBarycoord(np,Ol,Vl,Gl,u),s&&(d.uv=ir.getInterpolatedAttribute(s,a,h,l,u,new Ne)),r&&(d.uv1=ir.getInterpolatedAttribute(r,a,h,l,u,new Ne)),o&&(d.normal=ir.getInterpolatedAttribute(o,a,h,l,u,new X),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let m={a,b:h,c:l,normal:new X,materialIndex:0};ir.getNormal(Ol,Vl,Gl,m.normal),d.face=m,d.barycoord=u}return d}var os=class n extends Qe{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let h=[],l=[],d=[],u=[],m=0,c=0;v("z","y","x",-1,-1,i,t,e,o,r,0),v("z","y","x",1,-1,i,t,-e,o,r,1),v("x","z","y",1,1,e,i,t,s,o,2),v("x","z","y",1,-1,e,i,-t,s,o,3),v("x","y","z",1,-1,e,t,i,s,r,4),v("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(h),this.setAttribute("position",new Fe(l,3)),this.setAttribute("normal",new Fe(d,3)),this.setAttribute("uv",new Fe(u,2));function v(p,g,f,x,b,y,A,S,R,_,M){let w=y/R,C=A/_,P=y/2,k=A/2,F=S/2,G=R+1,V=_+1,$=0,B=0,te=new X;for(let Q=0;Q<V;Q++){let Z=Q*C-k;for(let ie=0;ie<G;ie++){let oe=ie*w-P;te[p]=oe*x,te[g]=Z*b,te[f]=F,l.push(te.x,te.y,te.z),te[p]=0,te[g]=0,te[f]=S>0?1:-1,d.push(te.x,te.y,te.z),u.push(ie/R),u.push(1-Q/_),$+=1}}for(let Q=0;Q<_;Q++)for(let Z=0;Z<R;Z++){let ie=m+Z+G*Q,oe=m+Z+G*(Q+1),D=m+(Z+1)+G*(Q+1),ue=m+(Z+1)+G*Q;h.push(ie,oe,ue),h.push(oe,D,ue),B+=6}a.addGroup(c,B,M),c+=B,m+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Dr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Nn(n){let e={};for(let t=0;t<n.length;t++){let i=Dr(n[t]);for(let s in i)e[s]=i[s]}return e}function fg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function xf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var s0={clone:Dr,merge:Nn},dg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rt=class extends rr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dg,this.fragmentShader=pg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Dr(e.uniforms),this.uniformsGroups=fg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Da=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=Hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},nr=new X,ip=new Ne,sp=new Ne,nn=class extends Da{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ba*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wo*2*Math.atan(Math.tan(ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){nr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(nr.x,nr.y).multiplyScalar(-e/nr.z),nr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(nr.x,nr.y).multiplyScalar(-e/nr.z)}getViewSize(e,t){return this.getViewBounds(e,ip,sp),t.subVectors(sp,ip)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ba*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let h=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/h,t-=o.offsetY*i/l,s*=o.width/h,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},mo=-90,go=1,oc=class extends Zt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(mo,go,e,t);s.layers=this.layers,this.add(s);let r=new nn(mo,go,e,t);r.layers=this.layers,this.add(r);let o=new nn(mo,go,e,t);o.layers=this.layers,this.add(o);let a=new nn(mo,go,e,t);a.layers=this.layers,this.add(a);let h=new nn(mo,go,e,t);h.layers=this.layers,this.add(h);let l=new nn(mo,go,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,h]=t;for(let l of t)this.remove(l);if(e===Hi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Ea)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,h,l,d]=this.children,u=e.getRenderTarget(),m=e.getActiveCubeFace(),c=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let p=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,h),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=p,e.setRenderTarget(i,5,s),e.render(t,d),e.setRenderTarget(u,m,c),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},Na=class extends $n{constructor(e=[],t=Lr,i,s,r,o,a,h,l,d){super(e,t,i,s,r,o,a,h,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ac=class extends Tt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Na(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new os(5,5,5),r=new Rt({name:"CubemapFromEquirect",uniforms:Dr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hn,blending:Ns});r.uniforms.tEquirect.value=t;let o=new Ue(s,r),a=t.minFilter;return t.minFilter===Ut&&(t.minFilter=Et),new oc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},lt=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},mg={type:"move"},Co=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,h=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let p of e.hand.values()){let g=t.getJointPose(p,i),f=this._getHandJoint(l,p);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let d=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],m=d.position.distanceTo(u.position),c=.02,v=.005;l.inputState.pinching&&m>c+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&m<=c-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(mg)))}return a!==null&&(a.visible=s!==null),h!==null&&(h.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new lt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var cn=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},lc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ic,this.updateRanges=[],this.version=0,this.uuid=is()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=is()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=is()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},On=new X,Fa=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)On.fromBufferAttribute(this,t),On.applyMatrix4(e),this.setXYZ(t,On.x,On.y,On.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)On.fromBufferAttribute(this,t),On.applyNormalMatrix(e),this.setXYZ(t,On.x,On.y,On.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)On.fromBufferAttribute(this,t),On.transformDirection(e),this.setXYZ(t,On.x,On.y,On.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Gi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Mt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Gi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Gi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Gi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Gi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),i=Mt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),i=Mt(i,this.array),s=Mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),i=Mt(i,this.array),s=Mt(s,this.array),r=Mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Si=class extends $n{constructor(e=null,t=1,i=1,s,r,o,a,h,l=An,d=An,u,m){super(null,o,a,h,l,d,s,r,u,m),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zn=class extends Bt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},vo=new dt,rp=new dt,Xl=[],op=new rs,gg=new dt,xa=new Ue,ya=new Is,fi=class extends Ue{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,gg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new rs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,vo),op.copy(e.boundingBox).applyMatrix4(vo),this.boundingBox.union(op)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Is),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,vo),ya.copy(e.boundingSphere).applyMatrix4(vo),this.boundingSphere.union(ya)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(xa.geometry=this.geometry,xa.material=this.material,xa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ya.copy(this.boundingSphere),ya.applyMatrix4(i),e.ray.intersectsSphere(ya)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vo),rp.multiplyMatrices(i,vo),xa.matrixWorld=rp,xa.raycast(e,Xl);for(let o=0,a=Xl.length;o<a;o++){let h=Xl[o];h.instanceId=r,h.object=this,t.push(h)}Xl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Zn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Si(new Float32Array(s*this.count),s,this.count,Fo,mi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,h=s*e;r[h]=a,r.set(i,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Bu=new X,vg=new X,xg=new st,ts=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Bu.subVectors(i,t).cross(vg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Bu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||xg.getNormalMatrix(e),s=this.coplanarPoint(Bu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},_r=new Is,yg=new Ne(.5,.5),Yl=new X,Ua=class{constructor(e=new ts,t=new ts,i=new ts,s=new ts,r=new ts,o=new ts){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Hi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],h=r[2],l=r[3],d=r[4],u=r[5],m=r[6],c=r[7],v=r[8],p=r[9],g=r[10],f=r[11],x=r[12],b=r[13],y=r[14],A=r[15];if(s[0].setComponents(l-o,c-d,f-v,A-x).normalize(),s[1].setComponents(l+o,c+d,f+v,A+x).normalize(),s[2].setComponents(l+a,c+u,f+p,A+b).normalize(),s[3].setComponents(l-a,c-u,f-p,A-b).normalize(),i)s[4].setComponents(h,m,g,y).normalize(),s[5].setComponents(l-h,c-m,f-g,A-y).normalize();else if(s[4].setComponents(l-h,c-m,f-g,A-y).normalize(),t===Hi)s[5].setComponents(l+h,c+m,f+g,A+y).normalize();else if(t===Ea)s[5].setComponents(h,m,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_r.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_r.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_r)}intersectsSprite(e){_r.center.set(0,0,0);let t=yg.distanceTo(e.center);return _r.radius=.7071067811865476+t,_r.applyMatrix4(e.matrixWorld),this.intersectsSphere(_r)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Yl.x=s.normal.x>0?e.max.x:e.min.x,Yl.y=s.normal.y>0?e.max.y:e.min.y,Yl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Yl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var cc=class extends rr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ap=new dt,Yu=new Ao,$l=new Is,Zl=new X,za=class extends Zt{constructor(e=new Qe,t=new cc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$l.copy(i.boundingSphere),$l.applyMatrix4(s),$l.radius+=r,e.ray.intersectsSphere($l)===!1)return;ap.copy(s).invert(),Yu.copy(e.ray).applyMatrix4(ap);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,l=i.index,u=i.attributes.position;if(l!==null){let m=Math.max(0,o.start),c=Math.min(l.count,o.start+o.count);for(let v=m,p=c;v<p;v++){let g=l.getX(v);Zl.fromBufferAttribute(u,g),lp(Zl,g,h,s,e,t,this)}}else{let m=Math.max(0,o.start),c=Math.min(u.count,o.start+o.count);for(let v=m,p=c;v<p;v++)Zl.fromBufferAttribute(u,v),lp(Zl,v,h,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function lp(n,e,t,i,s,r,o){let a=Yu.distanceSqToPoint(n);if(a<t){let h=new X;Yu.closestPointToPoint(n,h),h.applyMatrix4(i);let l=s.ray.origin.distanceTo(h);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Sr=class extends $n{constructor(e,t,i=us,s,r,o,a=An,h=An,l,d=bo,u=1){if(d!==bo&&d!==No)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:e,height:t,depth:u};super(m,s,r,o,a,h,d,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new So(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ka=class extends $n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ro=class n extends Qe{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],h=[],l=new X,d=new Ne;o.push(0,0,0),a.push(0,0,1),h.push(.5,.5);for(let u=0,m=3;u<=t;u++,m+=3){let c=i+u/t*s;l.x=e*Math.cos(c),l.y=e*Math.sin(c),o.push(l.x,l.y,l.z),a.push(0,0,1),d.x=(o[m]/e+1)/2,d.y=(o[m+1]/e+1)/2,h.push(d.x,d.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Fe(o,3)),this.setAttribute("normal",new Fe(a,3)),this.setAttribute("uv",new Fe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Tr=class n extends Qe{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:h};let l=this;s=Math.floor(s),r=Math.floor(r);let d=[],u=[],m=[],c=[],v=0,p=[],g=i/2,f=0;x(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(d),this.setAttribute("position",new Fe(u,3)),this.setAttribute("normal",new Fe(m,3)),this.setAttribute("uv",new Fe(c,2));function x(){let y=new X,A=new X,S=0,R=(t-e)/i;for(let _=0;_<=r;_++){let M=[],w=_/r,C=w*(t-e)+e;for(let P=0;P<=s;P++){let k=P/s,F=k*h+a,G=Math.sin(F),V=Math.cos(F);A.x=C*G,A.y=-w*i+g,A.z=C*V,u.push(A.x,A.y,A.z),y.set(G,R,V).normalize(),m.push(y.x,y.y,y.z),c.push(k,1-w),M.push(v++)}p.push(M)}for(let _=0;_<s;_++)for(let M=0;M<r;M++){let w=p[M][_],C=p[M+1][_],P=p[M+1][_+1],k=p[M][_+1];(e>0||M!==0)&&(d.push(w,C,k),S+=3),(t>0||M!==r-1)&&(d.push(C,P,k),S+=3)}l.addGroup(f,S,0),f+=S}function b(y){let A=v,S=new Ne,R=new X,_=0,M=y===!0?e:t,w=y===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,g*w,0),m.push(0,w,0),c.push(.5,.5),v++;let C=v;for(let P=0;P<=s;P++){let F=P/s*h+a,G=Math.cos(F),V=Math.sin(F);R.x=M*V,R.y=g*w,R.z=M*G,u.push(R.x,R.y,R.z),m.push(0,w,0),S.x=G*.5+.5,S.y=V*.5*w+.5,c.push(S.x,S.y),v++}for(let P=0;P<s;P++){let k=A+P,F=C+P;y===!0?d.push(F,F+1,k):d.push(F+1,F,k),_+=3}l.addGroup(f,_,y===!0?1:2),f+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var hc=class n extends Qe{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),l(i),d(),this.setAttribute("position",new Fe(r,3)),this.setAttribute("normal",new Fe(r.slice(),3)),this.setAttribute("uv",new Fe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let b=new X,y=new X,A=new X;for(let S=0;S<t.length;S+=3)c(t[S+0],b),c(t[S+1],y),c(t[S+2],A),h(b,y,A,x)}function h(x,b,y,A){let S=A+1,R=[];for(let _=0;_<=S;_++){R[_]=[];let M=x.clone().lerp(y,_/S),w=b.clone().lerp(y,_/S),C=S-_;for(let P=0;P<=C;P++)P===0&&_===S?R[_][P]=M:R[_][P]=M.clone().lerp(w,P/C)}for(let _=0;_<S;_++)for(let M=0;M<2*(S-_)-1;M++){let w=Math.floor(M/2);M%2===0?(m(R[_][w+1]),m(R[_+1][w]),m(R[_][w])):(m(R[_][w+1]),m(R[_+1][w+1]),m(R[_+1][w]))}}function l(x){let b=new X;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(x),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function d(){let x=new X;for(let b=0;b<r.length;b+=3){x.x=r[b+0],x.y=r[b+1],x.z=r[b+2];let y=g(x)/2/Math.PI+.5,A=f(x)/Math.PI+.5;o.push(y,1-A)}v(),u()}function u(){for(let x=0;x<o.length;x+=6){let b=o[x+0],y=o[x+2],A=o[x+4],S=Math.max(b,y,A),R=Math.min(b,y,A);S>.9&&R<.1&&(b<.2&&(o[x+0]+=1),y<.2&&(o[x+2]+=1),A<.2&&(o[x+4]+=1))}}function m(x){r.push(x.x,x.y,x.z)}function c(x,b){let y=x*3;b.x=e[y+0],b.y=e[y+1],b.z=e[y+2]}function v(){let x=new X,b=new X,y=new X,A=new X,S=new Ne,R=new Ne,_=new Ne;for(let M=0,w=0;M<r.length;M+=9,w+=6){x.set(r[M+0],r[M+1],r[M+2]),b.set(r[M+3],r[M+4],r[M+5]),y.set(r[M+6],r[M+7],r[M+8]),S.set(o[w+0],o[w+1]),R.set(o[w+2],o[w+3]),_.set(o[w+4],o[w+5]),A.copy(x).add(b).add(y).divideScalar(3);let C=g(A);p(S,w+0,x,C),p(R,w+2,b,C),p(_,w+4,y,C)}}function p(x,b,y,A){A<0&&x.x===1&&(o[b]=x.x-1),y.x===0&&y.z===0&&(o[b]=A/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function f(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,h=r-1,l;for(;a<=h;)if(s=Math.floor(a+(h-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)h=s-1;else{h=s;break}if(s=h,i[s]===o)return s/(r-1);let d=i[s],m=i[s+1]-d,c=(o-d)/m;return(s+c)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),h=t||(o.isVector2?new Ne:new X);return h.copy(a).sub(o).normalize(),h}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new X,s=[],r=[],o=[],a=new X,h=new dt;for(let c=0;c<=e;c++){let v=c/e;s[c]=this.getTangentAt(v,new X)}r[0]=new X,o[0]=new X;let l=Number.MAX_VALUE,d=Math.abs(s[0].x),u=Math.abs(s[0].y),m=Math.abs(s[0].z);d<=l&&(l=d,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),m<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let c=1;c<=e;c++){if(r[c]=r[c-1].clone(),o[c]=o[c-1].clone(),a.crossVectors(s[c-1],s[c]),a.length()>Number.EPSILON){a.normalize();let v=Math.acos(ht(s[c-1].dot(s[c]),-1,1));r[c].applyMatrix4(h.makeRotationAxis(a,v))}o[c].crossVectors(s[c],r[c])}if(t===!0){let c=Math.acos(ht(r[0].dot(r[e]),-1,1));c/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(c=-c);for(let v=1;v<=e;v++)r[v].applyMatrix4(h.makeRotationAxis(s[v],c*v)),o[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Po=class extends di{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=h}getPoint(e,t=new Ne){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,h=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),m=h-this.aX,c=l-this.aY;h=m*d-c*u+this.aX,l=m*u+c*d+this.aY}return i.set(h,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},uc=class extends Po{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function yf(){let n=0,e=0,t=0,i=0;function s(r,o,a,h){n=r,e=a,t=-3*r+3*o-2*a-h,i=2*r-2*o+a+h}return{initCatmullRom:function(r,o,a,h,l){s(o,a,l*(a-r),l*(h-o))},initNonuniformCatmullRom:function(r,o,a,h,l,d,u){let m=(o-r)/l-(a-r)/(l+d)+(a-o)/d,c=(a-o)/d-(h-o)/(d+u)+(h-a)/u;m*=d,c*=d,s(o,a,m,c)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Jl=new X,Ou=new yf,Vu=new yf,Gu=new yf,as=class extends di{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new X){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),h=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:h===0&&a===r-1&&(a=r-2,h=1);let l,d;this.closed||a>0?l=s[(a-1)%r]:(Jl.subVectors(s[0],s[1]).add(s[0]),l=Jl);let u=s[a%r],m=s[(a+1)%r];if(this.closed||a+2<r?d=s[(a+2)%r]:(Jl.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Jl),this.curveType==="centripetal"||this.curveType==="chordal"){let c=this.curveType==="chordal"?.5:.25,v=Math.pow(l.distanceToSquared(u),c),p=Math.pow(u.distanceToSquared(m),c),g=Math.pow(m.distanceToSquared(d),c);p<1e-4&&(p=1),v<1e-4&&(v=p),g<1e-4&&(g=p),Ou.initNonuniformCatmullRom(l.x,u.x,m.x,d.x,v,p,g),Vu.initNonuniformCatmullRom(l.y,u.y,m.y,d.y,v,p,g),Gu.initNonuniformCatmullRom(l.z,u.z,m.z,d.z,v,p,g)}else this.curveType==="catmullrom"&&(Ou.initCatmullRom(l.x,u.x,m.x,d.x,this.tension),Vu.initCatmullRom(l.y,u.y,m.y,d.y,this.tension),Gu.initCatmullRom(l.z,u.z,m.z,d.z,this.tension));return i.set(Ou.calc(h),Vu.calc(h),Gu.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new X().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function cp(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,h=n*a;return(2*t-2*i+r+o)*h+(-3*t+3*i-2*r-o)*a+r*n+t}function _g(n,e){let t=1-n;return t*t*e}function bg(n,e){return 2*(1-n)*n*e}function wg(n,e){return n*n*e}function Ma(n,e,t,i){return _g(n,e)+bg(n,t)+wg(n,i)}function Mg(n,e){let t=1-n;return t*t*t*e}function Sg(n,e){let t=1-n;return 3*t*t*n*e}function Tg(n,e){return 3*(1-n)*n*n*e}function Ag(n,e){return n*n*n*e}function Sa(n,e,t,i,s){return Mg(n,e)+Sg(n,t)+Tg(n,i)+Ag(n,s)}var Ba=class extends di{constructor(e=new Ne,t=new Ne,i=new Ne,s=new Ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Ne){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Sa(e,s.x,r.x,o.x,a.x),Sa(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fc=class extends di{constructor(e=new X,t=new X,i=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new X){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Sa(e,s.x,r.x,o.x,a.x),Sa(e,s.y,r.y,o.y,a.y),Sa(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Oa=class extends di{constructor(e=new Ne,t=new Ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ne){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dc=class extends di{constructor(e=new X,t=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new X){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new X){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Va=class extends di{constructor(e=new Ne,t=new Ne,i=new Ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ne){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Ma(e,s.x,r.x,o.x),Ma(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ga=class extends di{constructor(e=new X,t=new X,i=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new X){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Ma(e,s.x,r.x,o.x),Ma(e,s.y,r.y,o.y),Ma(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ha=class extends di{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ne){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,h=s[o===0?o:o-1],l=s[o],d=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(cp(a,h.x,l.x,d.x,u.x),cp(a,h.y,l.y,d.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Ne().fromArray(s))}return this}},$u=Object.freeze({__proto__:null,ArcCurve:uc,CatmullRomCurve3:as,CubicBezierCurve:Ba,CubicBezierCurve3:fc,EllipseCurve:Po,LineCurve:Oa,LineCurve3:dc,QuadraticBezierCurve:Va,QuadraticBezierCurve3:Ga,SplineCurve:Ha}),pc=class extends di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $u[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],h=a.getLength(),l=h===0?0:1-o/h;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,h=o.getPoints(a);for(let l=0;l<h.length;l++){let d=h[l];i&&i.equals(d)||(t.push(d),i=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new $u[s.type]().fromJSON(s))}return this}},Wa=class extends pc{constructor(e){super(),this.type="Path",this.currentPoint=new Ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Oa(this.currentPoint.clone(),new Ne(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Va(this.currentPoint.clone(),new Ne(e,t),new Ne(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Ba(this.currentPoint.clone(),new Ne(e,t),new Ne(i,s),new Ne(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ha(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(e+a,t+h,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,h){let l=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+l,t+d,i,s,r,o,a,h),this}absellipse(e,t,i,s,r,o,a,h){let l=new Po(e,t,i,s,r,o,a,h);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let d=l.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},or=class extends Wa{constructor(e){super(e),this.uuid=is(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Wa().fromJSON(s))}return this}};function Eg(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=r0(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,h,l;if(i&&(r=Ig(n,e,r,t)),n.length>80*t){a=1/0,h=1/0;let d=-1/0,u=-1/0;for(let m=t;m<s;m+=t){let c=n[m],v=n[m+1];c<a&&(a=c),v<h&&(h=v),c>d&&(d=c),v>u&&(u=v)}l=Math.max(d-a,u-h),l=l!==0?32767/l:0}return qa(r,o,t,a,h,l,0),o}function r0(n,e,t,i,s){let r;if(s===Hg(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=hp(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=hp(o/i|0,n[o],n[o+1],r);return r&&Lo(r,r.next)&&(Ya(r),r=r.next),r}function Ar(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Lo(t,t.next)||qt(t.prev,t,t.next)===0)){if(Ya(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function qa(n,e,t,i,s,r,o){if(!n)return;!o&&r&&zg(n,i,s,r);let a=n;for(;n.prev!==n.next;){let h=n.prev,l=n.next;if(r?Rg(n,i,s,r):Cg(n)){e.push(h.i,n.i,l.i),Ya(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Pg(Ar(n),e),qa(n,e,t,i,s,r,2)):o===2&&Lg(n,e,t,i,s,r):qa(Ar(n),e,t,i,s,r,1);break}}}function Cg(n){let e=n.prev,t=n,i=n.next;if(qt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,h=t.y,l=i.y,d=Math.min(s,r,o),u=Math.min(a,h,l),m=Math.max(s,r,o),c=Math.max(a,h,l),v=i.next;for(;v!==e;){if(v.x>=d&&v.x<=m&&v.y>=u&&v.y<=c&&_a(s,a,r,h,o,l,v.x,v.y)&&qt(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Rg(n,e,t,i){let s=n.prev,r=n,o=n.next;if(qt(s,r,o)>=0)return!1;let a=s.x,h=r.x,l=o.x,d=s.y,u=r.y,m=o.y,c=Math.min(a,h,l),v=Math.min(d,u,m),p=Math.max(a,h,l),g=Math.max(d,u,m),f=Zu(c,v,e,t,i),x=Zu(p,g,e,t,i),b=n.prevZ,y=n.nextZ;for(;b&&b.z>=f&&y&&y.z<=x;){if(b.x>=c&&b.x<=p&&b.y>=v&&b.y<=g&&b!==s&&b!==o&&_a(a,d,h,u,l,m,b.x,b.y)&&qt(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=c&&y.x<=p&&y.y>=v&&y.y<=g&&y!==s&&y!==o&&_a(a,d,h,u,l,m,y.x,y.y)&&qt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=f;){if(b.x>=c&&b.x<=p&&b.y>=v&&b.y<=g&&b!==s&&b!==o&&_a(a,d,h,u,l,m,b.x,b.y)&&qt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=x;){if(y.x>=c&&y.x<=p&&y.y>=v&&y.y<=g&&y!==s&&y!==o&&_a(a,d,h,u,l,m,y.x,y.y)&&qt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Pg(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Lo(i,s)&&a0(i,t,t.next,s)&&Xa(i,s)&&Xa(s,i)&&(e.push(i.i,t.i,s.i),Ya(t),Ya(t.next),t=n=s),t=t.next}while(t!==n);return Ar(t)}function Lg(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Og(o,a)){let h=l0(o,a);o=Ar(o,o.next),h=Ar(h,h.next),qa(o,e,t,i,s,r,0),qa(h,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Ig(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,h=r<o-1?e[r+1]*i:n.length,l=r0(n,a,h,i,!1);l===l.next&&(l.steiner=!0),s.push(Bg(l))}s.sort(Dg);for(let r=0;r<s.length;r++)t=Ng(s[r],t);return t}function Dg(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Ng(n,e){let t=Fg(n,e);if(!t)return e;let i=l0(t,n);return Ar(i,i.next),Ar(t,t.next)}function Fg(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(Lo(n,t))return t;do{if(Lo(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,h=o.x,l=o.y,d=1/0;t=o;do{if(i>=t.x&&t.x>=h&&i!==t.x&&o0(s<l?i:r,s,h,l,s<l?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);Xa(t,n)&&(u<d||u===d&&(t.x>o.x||t.x===o.x&&Ug(o,t)))&&(o=t,d=u)}t=t.next}while(t!==a);return o}function Ug(n,e){return qt(n.prev,n,e.prev)<0&&qt(e.next,n,n.next)<0}function zg(n,e,t,i){let s=n;do s.z===0&&(s.z=Zu(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,kg(s)}function kg(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let h=t;for(;a>0||h>0&&o;)a!==0&&(h===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,h--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function Zu(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Bg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function o0(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function _a(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&o0(n,e,t,i,s,r,o,a)}function Og(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Vg(n,e)&&(Xa(n,e)&&Xa(e,n)&&Gg(n,e)&&(qt(n.prev,n,e.prev)||qt(n,e.prev,e))||Lo(n,e)&&qt(n.prev,n,n.next)>0&&qt(e.prev,e,e.next)>0)}function qt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Lo(n,e){return n.x===e.x&&n.y===e.y}function a0(n,e,t,i){let s=jl(qt(n,e,t)),r=jl(qt(n,e,i)),o=jl(qt(t,i,n)),a=jl(qt(t,i,e));return!!(s!==r&&o!==a||s===0&&Kl(n,t,e)||r===0&&Kl(n,i,e)||o===0&&Kl(t,n,i)||a===0&&Kl(t,e,i))}function Kl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function jl(n){return n>0?1:n<0?-1:0}function Vg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&a0(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Xa(n,e){return qt(n.prev,n,n.next)<0?qt(n,e,n.next)>=0&&qt(n,n.prev,e)>=0:qt(n,e,n.prev)<0||qt(n,n.next,e)<0}function Gg(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function l0(n,e){let t=Ju(n.i,n.x,n.y),i=Ju(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function hp(n,e,t,i){let s=Ju(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ya(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ju(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Hg(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Ku=class{static triangulate(e,t,i=2){return Eg(e,t,i)}},yo=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];up(e),fp(i,e);let o=e.length;t.forEach(up);for(let h=0;h<t.length;h++)s.push(o),o+=t[h].length,fp(i,t[h]);let a=Ku.triangulate(i,s);for(let h=0;h<a.length;h+=3)r.push(a.slice(h,h+3));return r}};function up(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function fp(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var $a=class n extends hc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Jt=class n extends Qe{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),h=Math.floor(s),l=a+1,d=h+1,u=e/a,m=t/h,c=[],v=[],p=[],g=[];for(let f=0;f<d;f++){let x=f*m-o;for(let b=0;b<l;b++){let y=b*u-r;v.push(y,-x,0),p.push(0,0,1),g.push(b/a),g.push(1-f/h)}}for(let f=0;f<h;f++)for(let x=0;x<a;x++){let b=x+l*f,y=x+l*(f+1),A=x+1+l*(f+1),S=x+1+l*f;c.push(b,y,S),c.push(y,A,S)}this.setIndex(c),this.setAttribute("position",new Fe(v,3)),this.setAttribute("normal",new Fe(p,3)),this.setAttribute("uv",new Fe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Er=class n extends Qe{constructor(e=new or([new Ne(0,.5),new Ne(-.5,-.5),new Ne(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,h=0;if(Array.isArray(e)===!1)l(e);else for(let d=0;d<e.length;d++)l(e[d]),this.addGroup(a,h,d),a+=h,h=0;this.setIndex(i),this.setAttribute("position",new Fe(s,3)),this.setAttribute("normal",new Fe(r,3)),this.setAttribute("uv",new Fe(o,2));function l(d){let u=s.length/3,m=d.extractPoints(t),c=m.shape,v=m.holes;yo.isClockWise(c)===!1&&(c=c.reverse());for(let g=0,f=v.length;g<f;g++){let x=v[g];yo.isClockWise(x)===!0&&(v[g]=x.reverse())}let p=yo.triangulateShape(c,v);for(let g=0,f=v.length;g<f;g++){let x=v[g];c=c.concat(x)}for(let g=0,f=c.length;g<f;g++){let x=c[g];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let g=0,f=p.length;g<f;g++){let x=p[g],b=x[0]+u,y=x[1]+u,A=x[2]+u;i.push(b,y,A),h+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Wg(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};function Wg(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var ls=class n extends Qe{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let h=Math.min(o+a,Math.PI),l=0,d=[],u=new X,m=new X,c=[],v=[],p=[],g=[];for(let f=0;f<=i;f++){let x=[],b=f/i,y=0;f===0&&o===0?y=.5/t:f===i&&h===Math.PI&&(y=-.5/t);for(let A=0;A<=t;A++){let S=A/t;u.x=-e*Math.cos(s+S*r)*Math.sin(o+b*a),u.y=e*Math.cos(o+b*a),u.z=e*Math.sin(s+S*r)*Math.sin(o+b*a),v.push(u.x,u.y,u.z),m.copy(u).normalize(),p.push(m.x,m.y,m.z),g.push(S+y,1-b),x.push(l++)}d.push(x)}for(let f=0;f<i;f++)for(let x=0;x<t;x++){let b=d[f][x+1],y=d[f][x],A=d[f+1][x],S=d[f+1][x+1];(f!==0||o>0)&&c.push(b,y,S),(f!==i-1||h<Math.PI)&&c.push(y,A,S)}this.setIndex(c),this.setAttribute("position",new Fe(v,3)),this.setAttribute("normal",new Fe(p,3)),this.setAttribute("uv",new Fe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Za=class n extends Qe{constructor(e=new Ga(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new X,h=new X,l=new Ne,d=new X,u=[],m=[],c=[],v=[];p(),this.setIndex(v),this.setAttribute("position",new Fe(u,3)),this.setAttribute("normal",new Fe(m,3)),this.setAttribute("uv",new Fe(c,2));function p(){for(let b=0;b<t;b++)g(b);g(r===!1?t:0),x(),f()}function g(b){d=e.getPointAt(b/t,d);let y=o.normals[b],A=o.binormals[b];for(let S=0;S<=s;S++){let R=S/s*Math.PI*2,_=Math.sin(R),M=-Math.cos(R);h.x=M*y.x+_*A.x,h.y=M*y.y+_*A.y,h.z=M*y.z+_*A.z,h.normalize(),m.push(h.x,h.y,h.z),a.x=d.x+i*h.x,a.y=d.y+i*h.y,a.z=d.z+i*h.z,u.push(a.x,a.y,a.z)}}function f(){for(let b=1;b<=t;b++)for(let y=1;y<=s;y++){let A=(s+1)*(b-1)+(y-1),S=(s+1)*b+(y-1),R=(s+1)*b+y,_=(s+1)*(b-1)+y;v.push(A,S,_),v.push(S,R,_)}}function x(){for(let b=0;b<=t;b++)for(let y=0;y<=s;y++)l.x=b/t,l.y=y/s,c.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new $u[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var mc=class extends rr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gc=class extends rr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ql(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function qg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Cr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let h=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===h)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vc=class extends Cr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hu,endingEnd:Hu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],h=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Wu:r=e,a=2*t-i;break;case qu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(h===void 0)switch(this.getSettings_().endingEnd){case Wu:o=e,h=2*i-t;break;case qu:o=1,h=i+s[1]-s[0];break;default:o=e-1,h=t}let l=(i-t)*.5,d=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(h-i),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,l=h-a,d=this._offsetPrev,u=this._offsetNext,m=this._weightPrev,c=this._weightNext,v=(i-t)/(s-t),p=v*v,g=p*v,f=-m*g+2*m*p-m*v,x=(1+m)*g+(-1.5-2*m)*p+(-.5+m)*v+1,b=(-1-c)*g+(1.5+c)*p+.5*v,y=c*g-c*p;for(let A=0;A!==a;++A)r[A]=f*o[d+A]+x*o[l+A]+b*o[h+A]+y*o[u+A];return r}},xc=class extends Cr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,l=h-a,d=(i-t)/(s-t),u=1-d;for(let m=0;m!==a;++m)r[m]=o[l+m]*u+o[h+m]*d;return r}},yc=class extends Cr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},pi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ql(t,this.TimeBufferType),this.values=Ql(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ql(e.times,Array),values:Ql(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ta:t=this.InterpolantFactoryMethodDiscrete;break;case nc:t=this.InterpolantFactoryMethodLinear;break;case ec:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ta;case this.InterpolantFactoryMethodLinear:return nc;case this.InterpolantFactoryMethodSmooth:return ec}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let h=i[a];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,h),e=!1;break}if(o!==null&&o>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,h,o),e=!1;break}o=h}if(s!==void 0&&qg(s))for(let a=0,h=s.length;a!==h;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ec,r=e.length-1,o=1;for(let a=1;a<r;++a){let h=!1,l=e[a],d=e[a+1];if(l!==d&&(a!==1||l!==e[0]))if(s)h=!0;else{let u=a*i,m=u-i,c=u+i;for(let v=0;v!==i;++v){let p=t[u+v];if(p!==t[m+v]||p!==t[c+v]){h=!0;break}}}if(h){if(a!==o){e[o]=e[a];let u=a*i,m=o*i;for(let c=0;c!==i;++c)t[m+c]=t[u+c]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,h=o*i,l=0;l!==i;++l)t[h+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};pi.prototype.ValueTypeName="";pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=nc;var ar=class extends pi{constructor(e,t,i){super(e,t,i)}};ar.prototype.ValueTypeName="bool";ar.prototype.ValueBufferType=Array;ar.prototype.DefaultInterpolation=Ta;ar.prototype.InterpolantFactoryMethodLinear=void 0;ar.prototype.InterpolantFactoryMethodSmooth=void 0;var _c=class extends pi{constructor(e,t,i,s){super(e,t,i,s)}};_c.prototype.ValueTypeName="color";var bc=class extends pi{constructor(e,t,i,s){super(e,t,i,s)}};bc.prototype.ValueTypeName="number";var wc=class extends Cr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=(i-t)/(s-t),l=e*a;for(let d=l+a;l!==d;l+=4)Vn.slerpFlat(r,0,o,l-a,o,l,h);return r}},Ja=class extends pi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new wc(this.times,this.values,this.getValueSize(),e)}};Ja.prototype.ValueTypeName="quaternion";Ja.prototype.InterpolantFactoryMethodSmooth=void 0;var lr=class extends pi{constructor(e,t,i){super(e,t,i)}};lr.prototype.ValueTypeName="string";lr.prototype.ValueBufferType=Array;lr.prototype.DefaultInterpolation=Ta;lr.prototype.InterpolantFactoryMethodLinear=void 0;lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Mc=class extends pi{constructor(e,t,i,s){super(e,t,i,s)}};Mc.prototype.ValueTypeName="vector";var Sc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,h,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return h?h(d):d},this.setURLModifier=function(d){return h=d,this},this.addHandler=function(d,u){return l.push(d,u),this},this.removeHandler=function(d){let u=l.indexOf(d);return u!==-1&&l.splice(u,2),this},this.getHandler=function(d){for(let u=0,m=l.length;u<m;u+=2){let c=l[u],v=l[u+1];if(c.global&&(c.lastIndex=0),c.test(d))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},c0=new Sc,Tc=class{constructor(e){this.manager=e!==void 0?e:c0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Tc.DEFAULT_MATERIAL_NAME="__DEFAULT";var yn=class extends Da{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,h=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=d*this.view.offsetY,h=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ds=class extends Qe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ac=class extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var _f="\\[\\]\\.:\\/",Xg=new RegExp("["+_f+"]","g"),bf="[^"+_f+"]",Yg="[^"+_f.replace("\\.","")+"]",$g=/((?:WC+[\/:])*)/.source.replace("WC",bf),Zg=/(WCOD+)?/.source.replace("WCOD",Yg),Jg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bf),Kg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bf),jg=new RegExp("^"+$g+Zg+Jg+Kg+"$"),Qg=["material","materials","bones","map"],ju=class{constructor(e,t,i){let s=i||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ft=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Xg,"")}static parseTrackName(e){let t=jg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Qg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let h=i(a.children);if(h)return h}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===l){l=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=ju;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gw=new Float32Array(1);var Ka=class extends lc{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var dp=new dt,Rr=class{constructor(e,t,i=0,s=1/0){this.ray=new Ao(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Eo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return dp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(dp),this}intersectObject(e,t=!0,i=[]){return Qu(e,this,i,t),i.sort(pp),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Qu(e[s],this,i,t);return i.sort(pp),i}};function pp(n,e){return n.distance-e.distance}function Qu(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Qu(r[o],e,t,!0)}}function wf(n,e,t,i){let s=ev(i);switch(t){case uf:return n*e;case Fo:return n*e/s.components*s.byteLength;case Oc:return n*e/s.components*s.byteLength;case df:return n*e*2/s.components*s.byteLength;case Vc:return n*e*2/s.components*s.byteLength;case ff:return n*e*3/s.components*s.byteLength;case sn:return n*e*4/s.components*s.byteLength;case Gc:return n*e*4/s.components*s.byteLength;case el:case tl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case nl:case il:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wc:case Xc:return Math.max(n,16)*Math.max(e,8)/4;case Hc:case qc:return Math.max(n,8)*Math.max(e,8)/2;case Yc:case $c:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Zc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Kc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case jc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case eh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case th:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case nh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ih:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case sh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case rh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case oh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ah:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case lh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ch:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case hh:case uh:case fh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case dh:case ph:return Math.ceil(n/4)*Math.ceil(e/4)*8;case mh:case gh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ev(n){switch(n){case Ti:case af:return{byteLength:1,components:1};case Io:case lf:case _n:return{byteLength:2,components:1};case kc:case Bc:return{byteLength:2,components:4};case us:case zc:case mi:return{byteLength:4,components:1};case cf:case hf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function D0(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function nv(n){let e=new WeakMap;function t(a,h){let l=a.array,d=a.usage,u=l.byteLength,m=n.createBuffer();n.bindBuffer(h,m),n.bufferData(h,l,d),a.onUploadCallback();let c;if(l instanceof Float32Array)c=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)c=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?c=n.HALF_FLOAT:c=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)c=n.SHORT;else if(l instanceof Uint32Array)c=n.UNSIGNED_INT;else if(l instanceof Int32Array)c=n.INT;else if(l instanceof Int8Array)c=n.BYTE;else if(l instanceof Uint8Array)c=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)c=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:m,type:c,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,h,l){let d=h.array,u=h.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,d);else{u.sort((c,v)=>c.start-v.start);let m=0;for(let c=1;c<u.length;c++){let v=u[m],p=u[c];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++m,u[m]=p)}u.length=m+1;for(let c=0,v=u.length;c<v;c++){let p=u[c];n.bufferSubData(l,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let h=e.get(a);h&&(n.deleteBuffer(h.buffer),e.delete(a))}function o(a,h){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,h));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,h),l.version=a.version}}return{get:s,remove:r,update:o}}var iv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sv=`#ifdef USE_ALPHAHASH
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
#endif`,rv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ov=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,av=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cv=`#ifdef USE_AOMAP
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
#endif`,hv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,uv=`#ifdef USE_BATCHING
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
#endif`,fv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gv=`#ifdef USE_IRIDESCENCE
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
#endif`,vv=`#ifdef USE_BUMPMAP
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
#endif`,xv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_v=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Sv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Tv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Av=`#define PI 3.141592653589793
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
} // validated`,Ev=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cv=`vec3 transformedNormal = objectNormal;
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
#endif`,Rv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Iv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fv=`#ifdef USE_ENVMAP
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
#endif`,Uv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zv=`#ifdef USE_ENVMAP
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
#endif`,kv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bv=`#ifdef USE_ENVMAP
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
#endif`,Ov=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wv=`#ifdef USE_GRADIENTMAP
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
}`,qv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$v=`uniform bool receiveShadow;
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
#endif`,Zv=`#ifdef USE_ENVMAP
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
#endif`,Jv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ex=`PhysicalMaterial material;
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
#endif`,tx=`struct PhysicalMaterial {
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
}`,nx=`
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
#endif`,ix=`#if defined( RE_IndirectDiffuse )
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
#endif`,sx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ox=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ax=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ux=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fx=`#if defined( USE_POINTS_UV )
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
#endif`,dx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,px=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xx=`#ifdef USE_MORPHTARGETS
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
#endif`,yx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_x=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tx=`#ifdef USE_NORMALMAP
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
#endif`,Ax=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ex=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Px=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ix=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ux=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ox=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vx=`float getShadowMask() {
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
}`,Gx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hx=`#ifdef USE_SKINNING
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
#endif`,Wx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qx=`#ifdef USE_SKINNING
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
#endif`,Xx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$x=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jx=`#ifdef USE_TRANSMISSION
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
#endif`,Kx=`#ifdef USE_TRANSMISSION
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
#endif`,jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ey=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ty=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ny=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iy=`uniform sampler2D t2D;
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
}`,sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ry=`#ifdef ENVMAP_TYPE_CUBE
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
}`,oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ay=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ly=`#include <common>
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
}`,cy=`#if DEPTH_PACKING == 3200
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
}`,hy=`#define DISTANCE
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
}`,uy=`#define DISTANCE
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
}`,fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,py=`uniform float scale;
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
}`,my=`uniform vec3 diffuse;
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
}`,gy=`#include <common>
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
}`,vy=`uniform vec3 diffuse;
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
}`,xy=`#define LAMBERT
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
}`,yy=`#define LAMBERT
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
}`,_y=`#define MATCAP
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
}`,by=`#define MATCAP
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
}`,wy=`#define NORMAL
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
}`,My=`#define NORMAL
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
}`,Sy=`#define PHONG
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
}`,Ty=`#define PHONG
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
}`,Ay=`#define STANDARD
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
}`,Ey=`#define STANDARD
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
}`,Cy=`#define TOON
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
}`,Ry=`#define TOON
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
}`,Py=`uniform float size;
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
}`,Ly=`uniform vec3 diffuse;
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
}`,Iy=`#include <common>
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
}`,Dy=`uniform vec3 color;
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
}`,Ny=`uniform float rotation;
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
}`,Fy=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:iv,alphahash_pars_fragment:sv,alphamap_fragment:rv,alphamap_pars_fragment:ov,alphatest_fragment:av,alphatest_pars_fragment:lv,aomap_fragment:cv,aomap_pars_fragment:hv,batching_pars_vertex:uv,batching_vertex:fv,begin_vertex:dv,beginnormal_vertex:pv,bsdfs:mv,iridescence_fragment:gv,bumpmap_pars_fragment:vv,clipping_planes_fragment:xv,clipping_planes_pars_fragment:yv,clipping_planes_pars_vertex:_v,clipping_planes_vertex:bv,color_fragment:wv,color_pars_fragment:Mv,color_pars_vertex:Sv,color_vertex:Tv,common:Av,cube_uv_reflection_fragment:Ev,defaultnormal_vertex:Cv,displacementmap_pars_vertex:Rv,displacementmap_vertex:Pv,emissivemap_fragment:Lv,emissivemap_pars_fragment:Iv,colorspace_fragment:Dv,colorspace_pars_fragment:Nv,envmap_fragment:Fv,envmap_common_pars_fragment:Uv,envmap_pars_fragment:zv,envmap_pars_vertex:kv,envmap_physical_pars_fragment:Zv,envmap_vertex:Bv,fog_vertex:Ov,fog_pars_vertex:Vv,fog_fragment:Gv,fog_pars_fragment:Hv,gradientmap_pars_fragment:Wv,lightmap_pars_fragment:qv,lights_lambert_fragment:Xv,lights_lambert_pars_fragment:Yv,lights_pars_begin:$v,lights_toon_fragment:Jv,lights_toon_pars_fragment:Kv,lights_phong_fragment:jv,lights_phong_pars_fragment:Qv,lights_physical_fragment:ex,lights_physical_pars_fragment:tx,lights_fragment_begin:nx,lights_fragment_maps:ix,lights_fragment_end:sx,logdepthbuf_fragment:rx,logdepthbuf_pars_fragment:ox,logdepthbuf_pars_vertex:ax,logdepthbuf_vertex:lx,map_fragment:cx,map_pars_fragment:hx,map_particle_fragment:ux,map_particle_pars_fragment:fx,metalnessmap_fragment:dx,metalnessmap_pars_fragment:px,morphinstance_vertex:mx,morphcolor_vertex:gx,morphnormal_vertex:vx,morphtarget_pars_vertex:xx,morphtarget_vertex:yx,normal_fragment_begin:_x,normal_fragment_maps:bx,normal_pars_fragment:wx,normal_pars_vertex:Mx,normal_vertex:Sx,normalmap_pars_fragment:Tx,clearcoat_normal_fragment_begin:Ax,clearcoat_normal_fragment_maps:Ex,clearcoat_pars_fragment:Cx,iridescence_pars_fragment:Rx,opaque_fragment:Px,packing:Lx,premultiplied_alpha_fragment:Ix,project_vertex:Dx,dithering_fragment:Nx,dithering_pars_fragment:Fx,roughnessmap_fragment:Ux,roughnessmap_pars_fragment:zx,shadowmap_pars_fragment:kx,shadowmap_pars_vertex:Bx,shadowmap_vertex:Ox,shadowmask_pars_fragment:Vx,skinbase_vertex:Gx,skinning_pars_vertex:Hx,skinning_vertex:Wx,skinnormal_vertex:qx,specularmap_fragment:Xx,specularmap_pars_fragment:Yx,tonemapping_fragment:$x,tonemapping_pars_fragment:Zx,transmission_fragment:Jx,transmission_pars_fragment:Kx,uv_pars_fragment:jx,uv_pars_vertex:Qx,uv_vertex:ey,worldpos_vertex:ty,background_vert:ny,background_frag:iy,backgroundCube_vert:sy,backgroundCube_frag:ry,cube_vert:oy,cube_frag:ay,depth_vert:ly,depth_frag:cy,distanceRGBA_vert:hy,distanceRGBA_frag:uy,equirect_vert:fy,equirect_frag:dy,linedashed_vert:py,linedashed_frag:my,meshbasic_vert:gy,meshbasic_frag:vy,meshlambert_vert:xy,meshlambert_frag:yy,meshmatcap_vert:_y,meshmatcap_frag:by,meshnormal_vert:wy,meshnormal_frag:My,meshphong_vert:Sy,meshphong_frag:Ty,meshphysical_vert:Ay,meshphysical_frag:Ey,meshtoon_vert:Cy,meshtoon_frag:Ry,points_vert:Py,points_frag:Ly,shadow_vert:Iy,shadow_frag:Dy,sprite_vert:Ny,sprite_frag:Fy},Ve={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},ds={basic:{uniforms:Nn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:Nn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new ft(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:Nn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:Nn([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:Nn([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new ft(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:Nn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:Nn([Ve.points,Ve.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:Nn([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:Nn([Ve.common,Ve.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:Nn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:Nn([Ve.sprite,Ve.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:Nn([Ve.common,Ve.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:Nn([Ve.lights,Ve.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};ds.physical={uniforms:Nn([ds.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var vh={r:0,b:0,g:0},Nr=new Dn,Uy=new dt;function zy(n,e,t,i,s,r,o){let a=new ft(0),h=r===!0?0:1,l,d,u=null,m=0,c=null;function v(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?t:e).get(y)),y}function p(b){let y=!1,A=v(b);A===null?f(a,h):A&&A.isColor&&(f(A,1),y=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(b,y){let A=v(y);A&&(A.isCubeTexture||A.mapping===ja)?(d===void 0&&(d=new Ue(new os(1,1,1),new Rt({name:"BackgroundCubeMaterial",uniforms:Dr(ds.backgroundCube.uniforms),vertexShader:ds.backgroundCube.vertexShader,fragmentShader:ds.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(S,R,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Nr.copy(y.backgroundRotation),Nr.x*=-1,Nr.y*=-1,Nr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Nr.y*=-1,Nr.z*=-1),d.material.uniforms.envMap.value=A,d.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Uy.makeRotationFromEuler(Nr)),d.material.toneMapped=mt.getTransfer(A.colorSpace)!==St,(u!==A||m!==A.version||c!==n.toneMapping)&&(d.material.needsUpdate=!0,u=A,m=A.version,c=n.toneMapping),d.layers.enableAll(),b.unshift(d,d.geometry,d.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Ue(new Jt(2,2),new Rt({name:"BackgroundMaterial",uniforms:Dr(ds.background.uniforms),vertexShader:ds.background.vertexShader,fragmentShader:ds.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=mt.getTransfer(A.colorSpace)!==St,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||m!==A.version||c!==n.toneMapping)&&(l.material.needsUpdate=!0,u=A,m=A.version,c=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function f(b,y){b.getRGB(vh,xf(n)),i.buffers.color.setClear(vh.r,vh.g,vh.b,y,o)}function x(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),h=y,f(a,h)},getClearAlpha:function(){return h},setClearAlpha:function(b){h=b,f(a,h)},render:p,addToRenderList:g,dispose:x}}function ky(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=m(null),r=s,o=!1;function a(w,C,P,k,F){let G=!1,V=u(k,P,C);r!==V&&(r=V,l(r.object)),G=c(w,k,P,F),G&&v(w,k,P,F),F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,y(w,C,P,k),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function h(){return n.createVertexArray()}function l(w){return n.bindVertexArray(w)}function d(w){return n.deleteVertexArray(w)}function u(w,C,P){let k=P.wireframe===!0,F=i[w.id];F===void 0&&(F={},i[w.id]=F);let G=F[C.id];G===void 0&&(G={},F[C.id]=G);let V=G[k];return V===void 0&&(V=m(h()),G[k]=V),V}function m(w){let C=[],P=[],k=[];for(let F=0;F<t;F++)C[F]=0,P[F]=0,k[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:P,attributeDivisors:k,object:w,attributes:{},index:null}}function c(w,C,P,k){let F=r.attributes,G=C.attributes,V=0,$=P.getAttributes();for(let B in $)if($[B].location>=0){let Q=F[B],Z=G[B];if(Z===void 0&&(B==="instanceMatrix"&&w.instanceMatrix&&(Z=w.instanceMatrix),B==="instanceColor"&&w.instanceColor&&(Z=w.instanceColor)),Q===void 0||Q.attribute!==Z||Z&&Q.data!==Z.data)return!0;V++}return r.attributesNum!==V||r.index!==k}function v(w,C,P,k){let F={},G=C.attributes,V=0,$=P.getAttributes();for(let B in $)if($[B].location>=0){let Q=G[B];Q===void 0&&(B==="instanceMatrix"&&w.instanceMatrix&&(Q=w.instanceMatrix),B==="instanceColor"&&w.instanceColor&&(Q=w.instanceColor));let Z={};Z.attribute=Q,Q&&Q.data&&(Z.data=Q.data),F[B]=Z,V++}r.attributes=F,r.attributesNum=V,r.index=k}function p(){let w=r.newAttributes;for(let C=0,P=w.length;C<P;C++)w[C]=0}function g(w){f(w,0)}function f(w,C){let P=r.newAttributes,k=r.enabledAttributes,F=r.attributeDivisors;P[w]=1,k[w]===0&&(n.enableVertexAttribArray(w),k[w]=1),F[w]!==C&&(n.vertexAttribDivisor(w,C),F[w]=C)}function x(){let w=r.newAttributes,C=r.enabledAttributes;for(let P=0,k=C.length;P<k;P++)C[P]!==w[P]&&(n.disableVertexAttribArray(P),C[P]=0)}function b(w,C,P,k,F,G,V){V===!0?n.vertexAttribIPointer(w,C,P,F,G):n.vertexAttribPointer(w,C,P,k,F,G)}function y(w,C,P,k){p();let F=k.attributes,G=P.getAttributes(),V=C.defaultAttributeValues;for(let $ in G){let B=G[$];if(B.location>=0){let te=F[$];if(te===void 0&&($==="instanceMatrix"&&w.instanceMatrix&&(te=w.instanceMatrix),$==="instanceColor"&&w.instanceColor&&(te=w.instanceColor)),te!==void 0){let Q=te.normalized,Z=te.itemSize,ie=e.get(te);if(ie===void 0)continue;let oe=ie.buffer,D=ie.type,ue=ie.bytesPerElement,O=D===n.INT||D===n.UNSIGNED_INT||te.gpuType===zc;if(te.isInterleavedBufferAttribute){let Y=te.data,ne=Y.stride,xe=te.offset;if(Y.isInstancedInterleavedBuffer){for(let be=0;be<B.locationSize;be++)f(B.location+be,Y.meshPerAttribute);w.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let be=0;be<B.locationSize;be++)g(B.location+be);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let be=0;be<B.locationSize;be++)b(B.location+be,Z/B.locationSize,D,Q,ne*ue,(xe+Z/B.locationSize*be)*ue,O)}else{if(te.isInstancedBufferAttribute){for(let Y=0;Y<B.locationSize;Y++)f(B.location+Y,te.meshPerAttribute);w.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Y=0;Y<B.locationSize;Y++)g(B.location+Y);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let Y=0;Y<B.locationSize;Y++)b(B.location+Y,Z/B.locationSize,D,Q,Z*ue,Z/B.locationSize*Y*ue,O)}}else if(V!==void 0){let Q=V[$];if(Q!==void 0)switch(Q.length){case 2:n.vertexAttrib2fv(B.location,Q);break;case 3:n.vertexAttrib3fv(B.location,Q);break;case 4:n.vertexAttrib4fv(B.location,Q);break;default:n.vertexAttrib1fv(B.location,Q)}}}}x()}function A(){_();for(let w in i){let C=i[w];for(let P in C){let k=C[P];for(let F in k)d(k[F].object),delete k[F];delete C[P]}delete i[w]}}function S(w){if(i[w.id]===void 0)return;let C=i[w.id];for(let P in C){let k=C[P];for(let F in k)d(k[F].object),delete k[F];delete C[P]}delete i[w.id]}function R(w){for(let C in i){let P=i[C];if(P[w.id]===void 0)continue;let k=P[w.id];for(let F in k)d(k[F].object),delete k[F];delete P[w.id]}}function _(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:_,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfProgram:R,initAttributes:p,enableAttribute:g,disableUnusedAttributes:x}}function By(n,e,t){let i;function s(l){i=l}function r(l,d){n.drawArrays(i,l,d),t.update(d,i,1)}function o(l,d,u){u!==0&&(n.drawArraysInstanced(i,l,d,u),t.update(d,i,u))}function a(l,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,d,0,u);let c=0;for(let v=0;v<u;v++)c+=d[v];t.update(c,i,1)}function h(l,d,u,m){if(u===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let v=0;v<l.length;v++)o(l[v],d[v],m[v]);else{c.multiDrawArraysInstancedWEBGL(i,l,0,d,0,m,0,u);let v=0;for(let p=0;p<u;p++)v+=d[p]*m[p];t.update(v,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=h}function Oy(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==sn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let _=R===_n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Ti&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==mi&&!_)}function h(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",d=h(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);let u=t.logarithmicDepthBuffer===!0,m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=v>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:m,maxTextures:c,maxVertexTextures:v,maxTextureSize:p,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:A,maxSamples:S}}function Vy(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ts,a=new st,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(u,m){let c=u.length!==0||m||i!==0||s;return s=m,i=u.length,c},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,m){t=d(u,m,0)},this.setState=function(u,m,c){let v=u.clippingPlanes,p=u.clipIntersection,g=u.clipShadows,f=n.get(u);if(!s||v===null||v.length===0||r&&!g)r?d(null):l();else{let x=r?0:i,b=x*4,y=f.clippingState||null;h.value=y,y=d(v,m,b,c);for(let A=0;A!==b;++A)y[A]=t[A];f.clippingState=y,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=x}};function l(){h.value!==t&&(h.value=t,h.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(u,m,c,v){let p=u!==null?u.length:0,g=null;if(p!==0){if(g=h.value,v!==!0||g===null){let f=c+p*4,x=m.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<f)&&(g=new Float32Array(f));for(let b=0,y=c;b!==p;++b,y+=4)o.copy(u[b]).applyMatrix4(x,a),o.normal.toArray(g,y),g[y+3]=o.constant}h.value=g,h.needsUpdate=!0}return e.numPlanes=p,e.numIntersection=0,g}}function Gy(n){let e=new WeakMap;function t(o,a){return a===Nc?o.mapping=Lr:a===Fc&&(o.mapping=Ir),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Nc||a===Fc)if(e.has(o)){let h=e.get(o).texture;return t(h,o.mapping)}else{let h=o.image;if(h&&h.height>0){let l=new ac(h.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let h=e.get(a);h!==void 0&&(e.delete(a),h.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var zo=4,h0=[.125,.215,.35,.446,.526,.582],zr=20,Mf=new yn,u0=new ft,Sf=null,Tf=0,Af=0,Ef=!1,Ur=(1+Math.sqrt(5))/2,Uo=1/Ur,f0=[new X(-Ur,Uo,0),new X(Ur,Uo,0),new X(-Uo,0,Ur),new X(Uo,0,Ur),new X(0,Ur,-Uo),new X(0,Ur,Uo),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],Hy=new X,_h=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=Hy}=r;Sf=this._renderer.getRenderTarget(),Tf=this._renderer.getActiveCubeFace(),Af=this._renderer.getActiveMipmapLevel(),Ef=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,i,s,h,a),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=m0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=p0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Sf,Tf,Af),this._renderer.xr.enabled=Ef,e.scissorTest=!1,xh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Lr||e.mapping===Ir?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Sf=this._renderer.getRenderTarget(),Tf=this._renderer.getActiveCubeFace(),Af=this._renderer.getActiveMipmapLevel(),Ef=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Et,minFilter:Et,generateMipmaps:!1,type:_n,format:sn,colorSpace:Ps,depthBuffer:!1},s=d0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=d0(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wy(r)),this._blurMaterial=qy(r,e,t)}return s}_compileMaterial(e){let t=new Ue(this._lodPlanes[0],e);this._renderer.compile(t,Mf)}_sceneToCubeUV(e,t,i,s,r){let h=new nn(90,1,t,i),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,m=u.autoClear,c=u.toneMapping;u.getClearColor(u0),u.toneMapping=qi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let p=new Pa({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),g=new Ue(new os,p),f=!1,x=e.background;x?x.isColor&&(p.color.copy(x),e.background=null,f=!0):(p.color.copy(u0),f=!0);for(let b=0;b<6;b++){let y=b%3;y===0?(h.up.set(0,l[b],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x+d[b],r.y,r.z)):y===1?(h.up.set(0,0,l[b]),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y+d[b],r.z)):(h.up.set(0,l[b],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y,r.z+d[b]));let A=this._cubeSize;xh(s,y*A,b>2?A:0,A,A),u.setRenderTarget(s),f&&u.render(g,h),u.render(e,h)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=c,u.autoClear=m,e.background=x}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Lr||e.mapping===Ir;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=m0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=p0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ue(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let h=this._cubeSize;xh(t,0,0,3*h,2*h),i.setRenderTarget(t),i.render(o,Mf)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=f0[(s-r-1)%f0.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let h=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,u=new Ue(this._lodPlanes[s],l),m=l.uniforms,c=this._sizeLods[i]-1,v=isFinite(r)?Math.PI/(2*c):2*Math.PI/(2*zr-1),p=r/v,g=isFinite(r)?1+Math.floor(d*p):zr;g>zr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${zr}`);let f=[],x=0;for(let R=0;R<zr;++R){let _=R/p,M=Math.exp(-_*_/2);f.push(M),R===0?x+=M:R<g&&(x+=2*M)}for(let R=0;R<f.length;R++)f[R]=f[R]/x;m.envMap.value=e.texture,m.samples.value=g,m.weights.value=f,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);let{_lodMax:b}=this;m.dTheta.value=v,m.mipInt.value=b-i;let y=this._sizeLods[s],A=3*y*(s>b-zo?s-b+zo:0),S=4*(this._cubeSize-y);xh(t,A,S,3*y,2*y),h.setRenderTarget(t),h.render(u,Mf)}};function Wy(n){let e=[],t=[],i=[],s=n,r=n-zo+1+h0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let h=1/a;o>n-zo?h=h0[o-n+zo-1]:o===0&&(h=0),i.push(h);let l=1/(a-2),d=-l,u=1+l,m=[d,d,u,d,u,u,d,d,u,u,d,u],c=6,v=6,p=3,g=2,f=1,x=new Float32Array(p*v*c),b=new Float32Array(g*v*c),y=new Float32Array(f*v*c);for(let S=0;S<c;S++){let R=S%3*2/3-1,_=S>2?0:-1,M=[R,_,0,R+2/3,_,0,R+2/3,_+1,0,R,_,0,R+2/3,_+1,0,R,_+1,0];x.set(M,p*v*S),b.set(m,g*v*S);let w=[S,S,S,S,S,S];y.set(w,f*v*S)}let A=new Qe;A.setAttribute("position",new Bt(x,p)),A.setAttribute("uv",new Bt(b,g)),A.setAttribute("faceIndex",new Bt(y,f)),e.push(A),s>zo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function d0(n,e,t){let i=new Tt(n,e,t);return i.texture.mapping=ja,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function xh(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function qy(n,e,t){let i=new Float32Array(zr),s=new X(0,1,0);return new Rt({name:"SphericalGaussianBlur",defines:{n:zr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zf(),fragmentShader:`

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
		`,blending:Ns,depthTest:!1,depthWrite:!1})}function p0(){return new Rt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zf(),fragmentShader:`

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
		`,blending:Ns,depthTest:!1,depthWrite:!1})}function m0(){return new Rt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ns,depthTest:!1,depthWrite:!1})}function zf(){return`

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
	`}function Xy(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let h=a.mapping,l=h===Nc||h===Fc,d=h===Lr||h===Ir;if(l||d){let u=e.get(a),m=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return t===null&&(t=new _h(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let c=a.image;return l&&c&&c.height>0||d&&c&&s(c)?(t===null&&(t=new _h(n)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let h=0,l=6;for(let d=0;d<l;d++)a[d]!==void 0&&h++;return h===l}function r(a){let h=a.target;h.removeEventListener("dispose",r);let l=e.get(h);l!==void 0&&(e.delete(h),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Yy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Mo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function $y(n,e,t,i){let s={},r=new WeakMap;function o(u){let m=u.target;m.index!==null&&e.remove(m.index);for(let v in m.attributes)e.remove(m.attributes[v]);m.removeEventListener("dispose",o),delete s[m.id];let c=r.get(m);c&&(e.remove(c),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function a(u,m){return s[m.id]===!0||(m.addEventListener("dispose",o),s[m.id]=!0,t.memory.geometries++),m}function h(u){let m=u.attributes;for(let c in m)e.update(m[c],n.ARRAY_BUFFER)}function l(u){let m=[],c=u.index,v=u.attributes.position,p=0;if(c!==null){let x=c.array;p=c.version;for(let b=0,y=x.length;b<y;b+=3){let A=x[b+0],S=x[b+1],R=x[b+2];m.push(A,S,S,R,R,A)}}else if(v!==void 0){let x=v.array;p=v.version;for(let b=0,y=x.length/3-1;b<y;b+=3){let A=b+0,S=b+1,R=b+2;m.push(A,S,S,R,R,A)}}else return;let g=new(vf(m)?Ia:La)(m,1);g.version=p;let f=r.get(u);f&&e.remove(f),r.set(u,g)}function d(u){let m=r.get(u);if(m){let c=u.index;c!==null&&m.version<c.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:h,getWireframeAttribute:d}}function Zy(n,e,t){let i;function s(m){i=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function h(m,c){n.drawElements(i,c,r,m*o),t.update(c,i,1)}function l(m,c,v){v!==0&&(n.drawElementsInstanced(i,c,r,m*o,v),t.update(c,i,v))}function d(m,c,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,r,m,0,v);let g=0;for(let f=0;f<v;f++)g+=c[f];t.update(g,i,1)}function u(m,c,v,p){if(v===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<m.length;f++)l(m[f]/o,c[f],p[f]);else{g.multiDrawElementsInstancedWEBGL(i,c,0,r,m,0,p,0,v);let f=0;for(let x=0;x<v;x++)f+=c[x]*p[x];t.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=h,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function Jy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Ky(n,e,t){let i=new WeakMap,s=new _t;function r(o,a,h){let l=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=d!==void 0?d.length:0,m=i.get(a);if(m===void 0||m.count!==u){let M=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",M)};m!==void 0&&m.texture.dispose();let c=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],b=0;c===!0&&(b=1),v===!0&&(b=2),p===!0&&(b=3);let y=a.attributes.position.count*b,A=1;y>e.maxTextureSize&&(A=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*A*4*u),R=new Ra(S,y,A,u);R.type=mi,R.needsUpdate=!0;let _=b*4;for(let w=0;w<u;w++){let C=g[w],P=f[w],k=x[w],F=y*A*4*w;for(let G=0;G<C.count;G++){let V=G*_;c===!0&&(s.fromBufferAttribute(C,G),S[F+V+0]=s.x,S[F+V+1]=s.y,S[F+V+2]=s.z,S[F+V+3]=0),v===!0&&(s.fromBufferAttribute(P,G),S[F+V+4]=s.x,S[F+V+5]=s.y,S[F+V+6]=s.z,S[F+V+7]=0),p===!0&&(s.fromBufferAttribute(k,G),S[F+V+8]=s.x,S[F+V+9]=s.y,S[F+V+10]=s.z,S[F+V+11]=k.itemSize===4?s.w:1)}}m={count:u,texture:R,size:new Ne(y,A)},i.set(a,m),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let c=0;for(let p=0;p<l.length;p++)c+=l[p];let v=a.morphTargetsRelative?1:1-c;h.getUniforms().setValue(n,"morphTargetBaseInfluence",v),h.getUniforms().setValue(n,"morphTargetInfluences",l)}h.getUniforms().setValue(n,"morphTargetsTexture",m.texture,t),h.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}return{update:r}}function jy(n,e,t,i){let s=new WeakMap;function r(h){let l=i.render.frame,d=h.geometry,u=e.get(h,d);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),h.isInstancedMesh&&(h.hasEventListener("dispose",a)===!1&&h.addEventListener("dispose",a),s.get(h)!==l&&(t.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,n.ARRAY_BUFFER),s.set(h,l))),h.isSkinnedMesh){let m=h.skeleton;s.get(m)!==l&&(m.update(),s.set(m,l))}return u}function o(){s=new WeakMap}function a(h){let l=h.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var N0=new $n,g0=new Sr(1,1),F0=new Ra,U0=new To,z0=new Na,v0=[],x0=[],y0=new Float32Array(16),_0=new Float32Array(9),b0=new Float32Array(4);function Bo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=v0[s];if(r===void 0&&(r=new Float32Array(s),v0[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function un(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function fn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function wh(n,e){let t=x0[e];t===void 0&&(t=new Int32Array(e),x0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Qy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function e2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;n.uniform2fv(this.addr,e),fn(t,e)}}function t2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(un(t,e))return;n.uniform3fv(this.addr,e),fn(t,e)}}function n2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;n.uniform4fv(this.addr,e),fn(t,e)}}function i2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(un(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(un(t,i))return;b0.set(i),n.uniformMatrix2fv(this.addr,!1,b0),fn(t,i)}}function s2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(un(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(un(t,i))return;_0.set(i),n.uniformMatrix3fv(this.addr,!1,_0),fn(t,i)}}function r2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(un(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(un(t,i))return;y0.set(i),n.uniformMatrix4fv(this.addr,!1,y0),fn(t,i)}}function o2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function a2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;n.uniform2iv(this.addr,e),fn(t,e)}}function l2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;n.uniform3iv(this.addr,e),fn(t,e)}}function c2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;n.uniform4iv(this.addr,e),fn(t,e)}}function h2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function u2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;n.uniform2uiv(this.addr,e),fn(t,e)}}function f2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;n.uniform3uiv(this.addr,e),fn(t,e)}}function d2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;n.uniform4uiv(this.addr,e),fn(t,e)}}function p2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(g0.compareFunction=pf,r=g0):r=N0,t.setTexture2D(e||r,s)}function m2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||U0,s)}function g2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||z0,s)}function v2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||F0,s)}function x2(n){switch(n){case 5126:return Qy;case 35664:return e2;case 35665:return t2;case 35666:return n2;case 35674:return i2;case 35675:return s2;case 35676:return r2;case 5124:case 35670:return o2;case 35667:case 35671:return a2;case 35668:case 35672:return l2;case 35669:case 35673:return c2;case 5125:return h2;case 36294:return u2;case 36295:return f2;case 36296:return d2;case 35678:case 36198:case 36298:case 36306:case 35682:return p2;case 35679:case 36299:case 36307:return m2;case 35680:case 36300:case 36308:case 36293:return g2;case 36289:case 36303:case 36311:case 36292:return v2}}function y2(n,e){n.uniform1fv(this.addr,e)}function _2(n,e){let t=Bo(e,this.size,2);n.uniform2fv(this.addr,t)}function b2(n,e){let t=Bo(e,this.size,3);n.uniform3fv(this.addr,t)}function w2(n,e){let t=Bo(e,this.size,4);n.uniform4fv(this.addr,t)}function M2(n,e){let t=Bo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function S2(n,e){let t=Bo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function T2(n,e){let t=Bo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function A2(n,e){n.uniform1iv(this.addr,e)}function E2(n,e){n.uniform2iv(this.addr,e)}function C2(n,e){n.uniform3iv(this.addr,e)}function R2(n,e){n.uniform4iv(this.addr,e)}function P2(n,e){n.uniform1uiv(this.addr,e)}function L2(n,e){n.uniform2uiv(this.addr,e)}function I2(n,e){n.uniform3uiv(this.addr,e)}function D2(n,e){n.uniform4uiv(this.addr,e)}function N2(n,e,t){let i=this.cache,s=e.length,r=wh(t,s);un(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||N0,r[o])}function F2(n,e,t){let i=this.cache,s=e.length,r=wh(t,s);un(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||U0,r[o])}function U2(n,e,t){let i=this.cache,s=e.length,r=wh(t,s);un(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||z0,r[o])}function z2(n,e,t){let i=this.cache,s=e.length,r=wh(t,s);un(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||F0,r[o])}function k2(n){switch(n){case 5126:return y2;case 35664:return _2;case 35665:return b2;case 35666:return w2;case 35674:return M2;case 35675:return S2;case 35676:return T2;case 5124:case 35670:return A2;case 35667:case 35671:return E2;case 35668:case 35672:return C2;case 35669:case 35673:return R2;case 5125:return P2;case 36294:return L2;case 36295:return I2;case 36296:return D2;case 35678:case 36198:case 36298:case 36306:case 35682:return N2;case 35679:case 36299:case 36307:return F2;case 35680:case 36300:case 36308:case 36293:return U2;case 36289:case 36303:case 36311:case 36292:return z2}}var Rf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=x2(t.type)}},Pf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=k2(t.type)}},Lf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Cf=/(\w+)(\])?(\[|\.)?/g;function w0(n,e){n.seq.push(e),n.map[e.id]=e}function B2(n,e,t){let i=n.name,s=i.length;for(Cf.lastIndex=0;;){let r=Cf.exec(i),o=Cf.lastIndex,a=r[1],h=r[2]==="]",l=r[3];if(h&&(a=a|0),l===void 0||l==="["&&o+2===s){w0(t,l===void 0?new Rf(a,n,e):new Pf(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Lf(a),w0(t,u)),t=u}}}var ko=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);B2(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],h=i[a.id];h.needsUpdate!==!1&&a.setValue(e,h.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function M0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var O2=37297,V2=0;function G2(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var S0=new st;function H2(n){mt._getMatrix(S0,mt.workingColorSpace,n);let e=`mat3( ${S0.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(n)){case Aa:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function T0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+G2(n.getShaderSource(e),a)}else return r}function W2(n,e){let t=H2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function q2(n,e){let t;switch(e){case Up:t="Linear";break;case zp:t="Reinhard";break;case kp:t="Cineon";break;case Bp:t="ACESFilmic";break;case Vp:t="AgX";break;case Gp:t="Neutral";break;case Op:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var yh=new X;function X2(){mt.getLuminanceCoefficients(yh);let n=yh.x.toFixed(4),e=yh.y.toFixed(4),t=yh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sl).join(`
`)}function $2(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Z2(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function sl(n){return n!==""}function A0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function E0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var J2=/^[ \t]*#include +<([\w\d./]+)>/gm;function If(n){return n.replace(J2,j2)}var K2=new Map;function j2(n,e){let t=ct[e];if(t===void 0){let i=K2.get(e);if(i!==void 0)t=ct[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return If(t)}var Q2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function C0(n){return n.replace(Q2,e_)}function e_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function R0(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function t_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===tf?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===vp?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===cs&&(e="SHADOWMAP_TYPE_VSM"),e}function n_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Lr:case Ir:e="ENVMAP_TYPE_CUBE";break;case ja:e="ENVMAP_TYPE_CUBE_UV";break}return e}function i_(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ir:e="ENVMAP_MODE_REFRACTION";break}return e}function s_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case rf:e="ENVMAP_BLENDING_MULTIPLY";break;case Np:e="ENVMAP_BLENDING_MIX";break;case Fp:e="ENVMAP_BLENDING_ADD";break}return e}function r_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function o_(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,h=t_(t),l=n_(t),d=i_(t),u=s_(t),m=r_(t),c=Y2(t),v=$2(r),p=s.createProgram(),g,f,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(sl).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(sl).join(`
`),f.length>0&&(f+=`
`)):(g=[R0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sl).join(`
`),f=[R0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qi?"#define TONE_MAPPING":"",t.toneMapping!==qi?ct.tonemapping_pars_fragment:"",t.toneMapping!==qi?q2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,W2("linearToOutputTexel",t.outputColorSpace),X2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sl).join(`
`)),o=If(o),o=A0(o,t),o=E0(o,t),a=If(a),a=A0(a,t),a=E0(a,t),o=C0(o),a=C0(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",t.glslVersion===mf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let b=x+g+o,y=x+f+a,A=M0(s,s.VERTEX_SHADER,b),S=M0(s,s.FRAGMENT_SHADER,y);s.attachShader(p,A),s.attachShader(p,S),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function R(C){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",k=s.getShaderInfoLog(A)||"",F=s.getShaderInfoLog(S)||"",G=P.trim(),V=k.trim(),$=F.trim(),B=!0,te=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,A,S);else{let Q=T0(s,A,"vertex"),Z=T0(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+G+`
`+Q+`
`+Z)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(V===""||$==="")&&(te=!1);te&&(C.diagnostics={runnable:B,programLog:G,vertexShader:{log:V,prefix:g},fragmentShader:{log:$,prefix:f}})}s.deleteShader(A),s.deleteShader(S),_=new ko(s,p),M=Z2(s,p)}let _;this.getUniforms=function(){return _===void 0&&R(this),_};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(p,O2)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=V2++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=A,this.fragmentShader=S,this}var a_=0,Df=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Nf(e),t.set(e,i)),i}},Nf=class{constructor(e){this.id=a_++,this.code=e,this.usedTimes=0}};function l_(n,e,t,i,s,r,o){let a=new Eo,h=new Df,l=new Set,d=[],u=s.logarithmicDepthBuffer,m=s.vertexTextures,c=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,w,C,P,k){let F=P.fog,G=k.geometry,V=M.isMeshStandardMaterial?P.environment:null,$=(M.isMeshStandardMaterial?t:e).get(M.envMap||V),B=$&&$.mapping===ja?$.image.height:null,te=v[M.type];M.precision!==null&&(c=s.getMaxPrecision(M.precision),c!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",c,"instead."));let Q=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Z=Q!==void 0?Q.length:0,ie=0;G.morphAttributes.position!==void 0&&(ie=1),G.morphAttributes.normal!==void 0&&(ie=2),G.morphAttributes.color!==void 0&&(ie=3);let oe,D,ue,O;if(te){let at=ds[te];oe=at.vertexShader,D=at.fragmentShader}else oe=M.vertexShader,D=M.fragmentShader,h.update(M),ue=h.getVertexShaderID(M),O=h.getFragmentShaderID(M);let Y=n.getRenderTarget(),ne=n.state.buffers.depth.getReversed(),xe=k.isInstancedMesh===!0,be=k.isBatchedMesh===!0,ke=!!M.map,Ze=!!M.matcap,U=!!$,Je=!!M.aoMap,Ae=!!M.lightMap,Re=!!M.bumpMap,W=!!M.normalMap,ve=!!M.displacementMap,he=!!M.emissiveMap,ye=!!M.metalnessMap,ze=!!M.roughnessMap,Te=M.anisotropy>0,N=M.clearcoat>0,E=M.dispersion>0,j=M.iridescence>0,T=M.sheen>0,I=M.transmission>0,H=Te&&!!M.anisotropyMap,q=N&&!!M.clearcoatMap,K=N&&!!M.clearcoatNormalMap,ce=N&&!!M.clearcoatRoughnessMap,me=j&&!!M.iridescenceMap,ee=j&&!!M.iridescenceThicknessMap,Se=T&&!!M.sheenColorMap,Pe=T&&!!M.sheenRoughnessMap,Ie=!!M.specularMap,Ce=!!M.specularColorMap,Oe=!!M.specularIntensityMap,J=I&&!!M.transmissionMap,le=I&&!!M.thicknessMap,we=!!M.gradientMap,De=!!M.alphaMap,Me=M.alphaTest>0,ge=!!M.alphaHash,Be=!!M.extensions,nt=qi;M.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(nt=n.toneMapping);let yt={shaderID:te,shaderType:M.type,shaderName:M.name,vertexShader:oe,fragmentShader:D,defines:M.defines,customVertexShaderID:ue,customFragmentShaderID:O,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:c,batching:be,batchingColor:be&&k._colorsTexture!==null,instancing:xe,instancingColor:xe&&k.instanceColor!==null,instancingMorph:xe&&k.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:Y===null?n.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Ps,alphaToCoverage:!!M.alphaToCoverage,map:ke,matcap:Ze,envMap:U,envMapMode:U&&$.mapping,envMapCubeUVHeight:B,aoMap:Je,lightMap:Ae,bumpMap:Re,normalMap:W,displacementMap:m&&ve,emissiveMap:he,normalMapObjectSpace:W&&M.normalMapType===Yp,normalMapTangentSpace:W&&M.normalMapType===Xp,metalnessMap:ye,roughnessMap:ze,anisotropy:Te,anisotropyMap:H,clearcoat:N,clearcoatMap:q,clearcoatNormalMap:K,clearcoatRoughnessMap:ce,dispersion:E,iridescence:j,iridescenceMap:me,iridescenceThicknessMap:ee,sheen:T,sheenColorMap:Se,sheenRoughnessMap:Pe,specularMap:Ie,specularColorMap:Ce,specularIntensityMap:Oe,transmission:I,transmissionMap:J,thicknessMap:le,gradientMap:we,opaque:M.transparent===!1&&M.blending===wr&&M.alphaToCoverage===!1,alphaMap:De,alphaTest:Me,alphaHash:ge,combine:M.combine,mapUv:ke&&p(M.map.channel),aoMapUv:Je&&p(M.aoMap.channel),lightMapUv:Ae&&p(M.lightMap.channel),bumpMapUv:Re&&p(M.bumpMap.channel),normalMapUv:W&&p(M.normalMap.channel),displacementMapUv:ve&&p(M.displacementMap.channel),emissiveMapUv:he&&p(M.emissiveMap.channel),metalnessMapUv:ye&&p(M.metalnessMap.channel),roughnessMapUv:ze&&p(M.roughnessMap.channel),anisotropyMapUv:H&&p(M.anisotropyMap.channel),clearcoatMapUv:q&&p(M.clearcoatMap.channel),clearcoatNormalMapUv:K&&p(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&p(M.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&p(M.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&p(M.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&p(M.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&p(M.sheenRoughnessMap.channel),specularMapUv:Ie&&p(M.specularMap.channel),specularColorMapUv:Ce&&p(M.specularColorMap.channel),specularIntensityMapUv:Oe&&p(M.specularIntensityMap.channel),transmissionMapUv:J&&p(M.transmissionMap.channel),thicknessMapUv:le&&p(M.thicknessMap.channel),alphaMapUv:De&&p(M.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(W||Te),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!G.attributes.uv&&(ke||De),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ne,skinning:k.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:ie,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:nt,decodeVideoTexture:ke&&M.map.isVideoTexture===!0&&mt.getTransfer(M.map.colorSpace)===St,decodeVideoTextureEmissive:he&&M.emissiveMap.isVideoTexture===!0&&mt.getTransfer(M.emissiveMap.colorSpace)===St,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Pt,flipSided:M.side===hn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Be&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&M.extensions.multiDraw===!0||be)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return yt.vertexUv1s=l.has(1),yt.vertexUv2s=l.has(2),yt.vertexUv3s=l.has(3),l.clear(),yt}function f(M){let w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(let C in M.defines)w.push(C),w.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(x(w,M),b(w,M),w.push(n.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function x(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function b(M,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){let w=v[M.type],C;if(w){let P=ds[w];C=s0.clone(P.uniforms)}else C=M.uniforms;return C}function A(M,w){let C;for(let P=0,k=d.length;P<k;P++){let F=d[P];if(F.cacheKey===w){C=F,++C.usedTimes;break}}return C===void 0&&(C=new o_(n,w,M,r),d.push(C)),C}function S(M){if(--M.usedTimes===0){let w=d.indexOf(M);d[w]=d[d.length-1],d.pop(),M.destroy()}}function R(M){h.remove(M)}function _(){h.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:y,acquireProgram:A,releaseProgram:S,releaseShaderCache:R,programs:d,dispose:_}}function c_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,h){n.get(o)[a]=h}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function h_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function P0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function L0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,m,c,v,p,g){let f=n[e];return f===void 0?(f={id:u.id,object:u,geometry:m,material:c,groupOrder:v,renderOrder:u.renderOrder,z:p,group:g},n[e]=f):(f.id=u.id,f.object=u,f.geometry=m,f.material=c,f.groupOrder=v,f.renderOrder=u.renderOrder,f.z=p,f.group=g),e++,f}function a(u,m,c,v,p,g){let f=o(u,m,c,v,p,g);c.transmission>0?i.push(f):c.transparent===!0?s.push(f):t.push(f)}function h(u,m,c,v,p,g){let f=o(u,m,c,v,p,g);c.transmission>0?i.unshift(f):c.transparent===!0?s.unshift(f):t.unshift(f)}function l(u,m){t.length>1&&t.sort(u||h_),i.length>1&&i.sort(m||P0),s.length>1&&s.sort(m||P0)}function d(){for(let u=e,m=n.length;u<m;u++){let c=n[u];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:h,finish:d,sort:l}}function u_(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new L0,n.set(i,[o])):s>=r.length?(o=new L0,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function f_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new X,color:new ft};break;case"SpotLight":t={position:new X,direction:new X,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new ft,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":t={color:new ft,position:new X,halfWidth:new X,halfHeight:new X};break}return n[e.id]=t,t}}}function d_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var p_=0;function m_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function g_(n){let e=new f_,t=d_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new X);let s=new X,r=new dt,o=new dt;function a(l){let d=0,u=0,m=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let c=0,v=0,p=0,g=0,f=0,x=0,b=0,y=0,A=0,S=0,R=0;l.sort(m_);for(let M=0,w=l.length;M<w;M++){let C=l[M],P=C.color,k=C.intensity,F=C.distance,G=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)d+=P.r*k,u+=P.g*k,m+=P.b*k;else if(C.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(C.sh.coefficients[V],k);R++}else if(C.isDirectionalLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let $=C.shadow,B=t.get(C);B.shadowIntensity=$.intensity,B.shadowBias=$.bias,B.shadowNormalBias=$.normalBias,B.shadowRadius=$.radius,B.shadowMapSize=$.mapSize,i.directionalShadow[c]=B,i.directionalShadowMap[c]=G,i.directionalShadowMatrix[c]=C.shadow.matrix,x++}i.directional[c]=V,c++}else if(C.isSpotLight){let V=e.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(P).multiplyScalar(k),V.distance=F,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,i.spot[p]=V;let $=C.shadow;if(C.map&&(i.spotLightMap[A]=C.map,A++,$.updateMatrices(C),C.castShadow&&S++),i.spotLightMatrix[p]=$.matrix,C.castShadow){let B=t.get(C);B.shadowIntensity=$.intensity,B.shadowBias=$.bias,B.shadowNormalBias=$.normalBias,B.shadowRadius=$.radius,B.shadowMapSize=$.mapSize,i.spotShadow[p]=B,i.spotShadowMap[p]=G,y++}p++}else if(C.isRectAreaLight){let V=e.get(C);V.color.copy(P).multiplyScalar(k),V.halfWidth.set(C.width*.5,0,0),V.halfHeight.set(0,C.height*.5,0),i.rectArea[g]=V,g++}else if(C.isPointLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){let $=C.shadow,B=t.get(C);B.shadowIntensity=$.intensity,B.shadowBias=$.bias,B.shadowNormalBias=$.normalBias,B.shadowRadius=$.radius,B.shadowMapSize=$.mapSize,B.shadowCameraNear=$.camera.near,B.shadowCameraFar=$.camera.far,i.pointShadow[v]=B,i.pointShadowMap[v]=G,i.pointShadowMatrix[v]=C.shadow.matrix,b++}i.point[v]=V,v++}else if(C.isHemisphereLight){let V=e.get(C);V.skyColor.copy(C.color).multiplyScalar(k),V.groundColor.copy(C.groundColor).multiplyScalar(k),i.hemi[f]=V,f++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ve.LTC_FLOAT_1,i.rectAreaLTC2=Ve.LTC_FLOAT_2):(i.rectAreaLTC1=Ve.LTC_HALF_1,i.rectAreaLTC2=Ve.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=u,i.ambient[2]=m;let _=i.hash;(_.directionalLength!==c||_.pointLength!==v||_.spotLength!==p||_.rectAreaLength!==g||_.hemiLength!==f||_.numDirectionalShadows!==x||_.numPointShadows!==b||_.numSpotShadows!==y||_.numSpotMaps!==A||_.numLightProbes!==R)&&(i.directional.length=c,i.spot.length=p,i.rectArea.length=g,i.point.length=v,i.hemi.length=f,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=y+A-S,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=R,_.directionalLength=c,_.pointLength=v,_.spotLength=p,_.rectAreaLength=g,_.hemiLength=f,_.numDirectionalShadows=x,_.numPointShadows=b,_.numSpotShadows=y,_.numSpotMaps=A,_.numLightProbes=R,i.version=p_++)}function h(l,d){let u=0,m=0,c=0,v=0,p=0,g=d.matrixWorldInverse;for(let f=0,x=l.length;f<x;f++){let b=l[f];if(b.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(b.isSpotLight){let y=i.spot[c];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),c++}else if(b.isRectAreaLight){let y=i.rectArea[v];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),v++}else if(b.isPointLight){let y=i.point[m];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),m++}else if(b.isHemisphereLight){let y=i.hemi[p];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(g),p++}}}return{setup:a,setupView:h,state:i}}function I0(n){let e=new g_(n),t=[],i=[];function s(d){l.camera=d,t.length=0,i.length=0}function r(d){t.push(d)}function o(d){i.push(d)}function a(){e.setup(t)}function h(d){e.setupView(t,d)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:h,pushLight:r,pushShadow:o}}function v_(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new I0(n),e.set(s,[a])):r>=o.length?(a=new I0(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var x_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y_=`uniform sampler2D shadow_pass;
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
}`;function __(n,e,t){let i=new Ua,s=new Ne,r=new Ne,o=new _t,a=new mc({depthPacking:qp}),h=new gc,l={},d=t.maxTextureSize,u={[Wi]:hn,[hn]:Wi,[Pt]:Pt},m=new Rt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:x_,fragmentShader:y_}),c=m.clone();c.defines.HORIZONTAL_PASS=1;let v=new Qe;v.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let p=new Ue(v,m),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tf;let f=this.type;this.render=function(S,R,_){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let M=n.getRenderTarget(),w=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Ns),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let k=f!==cs&&this.type===cs,F=f===cs&&this.type!==cs;for(let G=0,V=S.length;G<V;G++){let $=S[G],B=$.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let te=B.getFrameExtents();if(s.multiply(te),r.copy(B.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/te.x),s.x=r.x*te.x,B.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/te.y),s.y=r.y*te.y,B.mapSize.y=r.y)),B.map===null||k===!0||F===!0){let Z=this.type!==cs?{minFilter:An,magFilter:An}:{};B.map!==null&&B.map.dispose(),B.map=new Tt(s.x,s.y,Z),B.map.texture.name=$.name+".shadowMap",B.camera.updateProjectionMatrix()}n.setRenderTarget(B.map),n.clear();let Q=B.getViewportCount();for(let Z=0;Z<Q;Z++){let ie=B.getViewport(Z);o.set(r.x*ie.x,r.y*ie.y,r.x*ie.z,r.y*ie.w),P.viewport(o),B.updateMatrices($,Z),i=B.getFrustum(),y(R,_,B.camera,$,this.type)}B.isPointLightShadow!==!0&&this.type===cs&&x(B,_),B.needsUpdate=!1}f=this.type,g.needsUpdate=!1,n.setRenderTarget(M,w,C)};function x(S,R){let _=e.update(p);m.defines.VSM_SAMPLES!==S.blurSamples&&(m.defines.VSM_SAMPLES=S.blurSamples,c.defines.VSM_SAMPLES=S.blurSamples,m.needsUpdate=!0,c.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Tt(s.x,s.y)),m.uniforms.shadow_pass.value=S.map.texture,m.uniforms.resolution.value=S.mapSize,m.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(R,null,_,m,p,null),c.uniforms.shadow_pass.value=S.mapPass.texture,c.uniforms.resolution.value=S.mapSize,c.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(R,null,_,c,p,null)}function b(S,R,_,M){let w=null,C=_.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)w=C;else if(w=_.isPointLight===!0?h:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let P=w.uuid,k=R.uuid,F=l[P];F===void 0&&(F={},l[P]=F);let G=F[k];G===void 0&&(G=w.clone(),F[k]=G,R.addEventListener("dispose",A)),w=G}if(w.visible=R.visible,w.wireframe=R.wireframe,M===cs?w.side=R.shadowSide!==null?R.shadowSide:R.side:w.side=R.shadowSide!==null?R.shadowSide:u[R.side],w.alphaMap=R.alphaMap,w.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,w.map=R.map,w.clipShadows=R.clipShadows,w.clippingPlanes=R.clippingPlanes,w.clipIntersection=R.clipIntersection,w.displacementMap=R.displacementMap,w.displacementScale=R.displacementScale,w.displacementBias=R.displacementBias,w.wireframeLinewidth=R.wireframeLinewidth,w.linewidth=R.linewidth,_.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let P=n.properties.get(w);P.light=_}return w}function y(S,R,_,M,w){if(S.visible===!1)return;if(S.layers.test(R.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===cs)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,S.matrixWorld);let k=e.update(S),F=S.material;if(Array.isArray(F)){let G=k.groups;for(let V=0,$=G.length;V<$;V++){let B=G[V],te=F[B.materialIndex];if(te&&te.visible){let Q=b(S,te,M,w);S.onBeforeShadow(n,S,R,_,k,Q,B),n.renderBufferDirect(_,null,k,Q,S,B),S.onAfterShadow(n,S,R,_,k,Q,B)}}}else if(F.visible){let G=b(S,F,M,w);S.onBeforeShadow(n,S,R,_,k,G,null),n.renderBufferDirect(_,null,k,G,S,null),S.onAfterShadow(n,S,R,_,k,G,null)}}let P=S.children;for(let k=0,F=P.length;k<F;k++)y(P[k],R,_,M,w)}function A(S){S.target.removeEventListener("dispose",A);for(let _ in l){let M=l[_],w=S.target.uuid;w in M&&(M[w].dispose(),delete M[w])}}}var b_={[Ec]:Cc,[Rc]:Ic,[Pc]:Dc,[Mr]:Lc,[Cc]:Ec,[Ic]:Rc,[Dc]:Pc,[Lc]:Mr};function w_(n,e){function t(){let J=!1,le=new _t,we=null,De=new _t(0,0,0,0);return{setMask:function(Me){we!==Me&&!J&&(n.colorMask(Me,Me,Me,Me),we=Me)},setLocked:function(Me){J=Me},setClear:function(Me,ge,Be,nt,yt){yt===!0&&(Me*=nt,ge*=nt,Be*=nt),le.set(Me,ge,Be,nt),De.equals(le)===!1&&(n.clearColor(Me,ge,Be,nt),De.copy(le))},reset:function(){J=!1,we=null,De.set(-1,0,0,0)}}}function i(){let J=!1,le=!1,we=null,De=null,Me=null;return{setReversed:function(ge){if(le!==ge){let Be=e.get("EXT_clip_control");ge?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),le=ge;let nt=Me;Me=null,this.setClear(nt)}},getReversed:function(){return le},setTest:function(ge){ge?Y(n.DEPTH_TEST):ne(n.DEPTH_TEST)},setMask:function(ge){we!==ge&&!J&&(n.depthMask(ge),we=ge)},setFunc:function(ge){if(le&&(ge=b_[ge]),De!==ge){switch(ge){case Ec:n.depthFunc(n.NEVER);break;case Cc:n.depthFunc(n.ALWAYS);break;case Rc:n.depthFunc(n.LESS);break;case Mr:n.depthFunc(n.LEQUAL);break;case Pc:n.depthFunc(n.EQUAL);break;case Lc:n.depthFunc(n.GEQUAL);break;case Ic:n.depthFunc(n.GREATER);break;case Dc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}De=ge}},setLocked:function(ge){J=ge},setClear:function(ge){Me!==ge&&(le&&(ge=1-ge),n.clearDepth(ge),Me=ge)},reset:function(){J=!1,we=null,De=null,Me=null,le=!1}}}function s(){let J=!1,le=null,we=null,De=null,Me=null,ge=null,Be=null,nt=null,yt=null;return{setTest:function(at){J||(at?Y(n.STENCIL_TEST):ne(n.STENCIL_TEST))},setMask:function(at){le!==at&&!J&&(n.stencilMask(at),le=at)},setFunc:function(at,ki,oi){(we!==at||De!==ki||Me!==oi)&&(n.stencilFunc(at,ki,oi),we=at,De=ki,Me=oi)},setOp:function(at,ki,oi){(ge!==at||Be!==ki||nt!==oi)&&(n.stencilOp(at,ki,oi),ge=at,Be=ki,nt=oi)},setLocked:function(at){J=at},setClear:function(at){yt!==at&&(n.clearStencil(at),yt=at)},reset:function(){J=!1,le=null,we=null,De=null,Me=null,ge=null,Be=null,nt=null,yt=null}}}let r=new t,o=new i,a=new s,h=new WeakMap,l=new WeakMap,d={},u={},m=new WeakMap,c=[],v=null,p=!1,g=null,f=null,x=null,b=null,y=null,A=null,S=null,R=new ft(0,0,0),_=0,M=!1,w=null,C=null,P=null,k=null,F=null,G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,$=0,B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(B)[1]),V=$>=1):B.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),V=$>=2);let te=null,Q={},Z=n.getParameter(n.SCISSOR_BOX),ie=n.getParameter(n.VIEWPORT),oe=new _t().fromArray(Z),D=new _t().fromArray(ie);function ue(J,le,we,De){let Me=new Uint8Array(4),ge=n.createTexture();n.bindTexture(J,ge),n.texParameteri(J,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(J,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Be=0;Be<we;Be++)J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?n.texImage3D(le,0,n.RGBA,1,1,De,0,n.RGBA,n.UNSIGNED_BYTE,Me):n.texImage2D(le+Be,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Me);return ge}let O={};O[n.TEXTURE_2D]=ue(n.TEXTURE_2D,n.TEXTURE_2D,1),O[n.TEXTURE_CUBE_MAP]=ue(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[n.TEXTURE_2D_ARRAY]=ue(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),O[n.TEXTURE_3D]=ue(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Y(n.DEPTH_TEST),o.setFunc(Mr),Re(!1),W(ef),Y(n.CULL_FACE),Je(Ns);function Y(J){d[J]!==!0&&(n.enable(J),d[J]=!0)}function ne(J){d[J]!==!1&&(n.disable(J),d[J]=!1)}function xe(J,le){return u[J]!==le?(n.bindFramebuffer(J,le),u[J]=le,J===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=le),J===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=le),!0):!1}function be(J,le){let we=c,De=!1;if(J){we=m.get(le),we===void 0&&(we=[],m.set(le,we));let Me=J.textures;if(we.length!==Me.length||we[0]!==n.COLOR_ATTACHMENT0){for(let ge=0,Be=Me.length;ge<Be;ge++)we[ge]=n.COLOR_ATTACHMENT0+ge;we.length=Me.length,De=!0}}else we[0]!==n.BACK&&(we[0]=n.BACK,De=!0);De&&n.drawBuffers(we)}function ke(J){return v!==J?(n.useProgram(J),v=J,!0):!1}let Ze={[sr]:n.FUNC_ADD,[xp]:n.FUNC_SUBTRACT,[yp]:n.FUNC_REVERSE_SUBTRACT};Ze[_p]=n.MIN,Ze[bp]=n.MAX;let U={[wp]:n.ZERO,[Fs]:n.ONE,[Mp]:n.SRC_COLOR,[_o]:n.SRC_ALPHA,[Rp]:n.SRC_ALPHA_SATURATE,[Ep]:n.DST_COLOR,[Tp]:n.DST_ALPHA,[Sp]:n.ONE_MINUS_SRC_COLOR,[ss]:n.ONE_MINUS_SRC_ALPHA,[Cp]:n.ONE_MINUS_DST_COLOR,[Ap]:n.ONE_MINUS_DST_ALPHA,[Pp]:n.CONSTANT_COLOR,[Lp]:n.ONE_MINUS_CONSTANT_COLOR,[Ip]:n.CONSTANT_ALPHA,[Dp]:n.ONE_MINUS_CONSTANT_ALPHA};function Je(J,le,we,De,Me,ge,Be,nt,yt,at){if(J===Ns){p===!0&&(ne(n.BLEND),p=!1);return}if(p===!1&&(Y(n.BLEND),p=!0),J!==hs){if(J!==g||at!==M){if((f!==sr||y!==sr)&&(n.blendEquation(n.FUNC_ADD),f=sr,y=sr),at)switch(J){case wr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Pr:n.blendFunc(n.ONE,n.ONE);break;case nf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case sf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}else switch(J){case wr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Pr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case nf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}x=null,b=null,A=null,S=null,R.set(0,0,0),_=0,g=J,M=at}return}Me=Me||le,ge=ge||we,Be=Be||De,(le!==f||Me!==y)&&(n.blendEquationSeparate(Ze[le],Ze[Me]),f=le,y=Me),(we!==x||De!==b||ge!==A||Be!==S)&&(n.blendFuncSeparate(U[we],U[De],U[ge],U[Be]),x=we,b=De,A=ge,S=Be),(nt.equals(R)===!1||yt!==_)&&(n.blendColor(nt.r,nt.g,nt.b,yt),R.copy(nt),_=yt),g=J,M=!1}function Ae(J,le){J.side===Pt?ne(n.CULL_FACE):Y(n.CULL_FACE);let we=J.side===hn;le&&(we=!we),Re(we),J.blending===wr&&J.transparent===!1?Je(Ns):Je(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),o.setFunc(J.depthFunc),o.setTest(J.depthTest),o.setMask(J.depthWrite),r.setMask(J.colorWrite);let De=J.stencilWrite;a.setTest(De),De&&(a.setMask(J.stencilWriteMask),a.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),a.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),he(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?Y(n.SAMPLE_ALPHA_TO_COVERAGE):ne(n.SAMPLE_ALPHA_TO_COVERAGE)}function Re(J){w!==J&&(J?n.frontFace(n.CW):n.frontFace(n.CCW),w=J)}function W(J){J!==mp?(Y(n.CULL_FACE),J!==C&&(J===ef?n.cullFace(n.BACK):J===gp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ne(n.CULL_FACE),C=J}function ve(J){J!==P&&(V&&n.lineWidth(J),P=J)}function he(J,le,we){J?(Y(n.POLYGON_OFFSET_FILL),(k!==le||F!==we)&&(n.polygonOffset(le,we),k=le,F=we)):ne(n.POLYGON_OFFSET_FILL)}function ye(J){J?Y(n.SCISSOR_TEST):ne(n.SCISSOR_TEST)}function ze(J){J===void 0&&(J=n.TEXTURE0+G-1),te!==J&&(n.activeTexture(J),te=J)}function Te(J,le,we){we===void 0&&(te===null?we=n.TEXTURE0+G-1:we=te);let De=Q[we];De===void 0&&(De={type:void 0,texture:void 0},Q[we]=De),(De.type!==J||De.texture!==le)&&(te!==we&&(n.activeTexture(we),te=we),n.bindTexture(J,le||O[J]),De.type=J,De.texture=le)}function N(){let J=Q[te];J!==void 0&&J.type!==void 0&&(n.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function j(){try{n.compressedTexImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function T(){try{n.texSubImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function I(){try{n.texSubImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function H(){try{n.compressedTexSubImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function q(){try{n.compressedTexSubImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function K(){try{n.texStorage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ce(){try{n.texStorage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function me(){try{n.texImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ee(){try{n.texImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Se(J){oe.equals(J)===!1&&(n.scissor(J.x,J.y,J.z,J.w),oe.copy(J))}function Pe(J){D.equals(J)===!1&&(n.viewport(J.x,J.y,J.z,J.w),D.copy(J))}function Ie(J,le){let we=l.get(le);we===void 0&&(we=new WeakMap,l.set(le,we));let De=we.get(J);De===void 0&&(De=n.getUniformBlockIndex(le,J.name),we.set(J,De))}function Ce(J,le){let De=l.get(le).get(J);h.get(le)!==De&&(n.uniformBlockBinding(le,De,J.__bindingPointIndex),h.set(le,De))}function Oe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},te=null,Q={},u={},m=new WeakMap,c=[],v=null,p=!1,g=null,f=null,x=null,b=null,y=null,A=null,S=null,R=new ft(0,0,0),_=0,M=!1,w=null,C=null,P=null,k=null,F=null,oe.set(0,0,n.canvas.width,n.canvas.height),D.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Y,disable:ne,bindFramebuffer:xe,drawBuffers:be,useProgram:ke,setBlending:Je,setMaterial:Ae,setFlipSided:Re,setCullFace:W,setLineWidth:ve,setPolygonOffset:he,setScissorTest:ye,activeTexture:ze,bindTexture:Te,unbindTexture:N,compressedTexImage2D:E,compressedTexImage3D:j,texImage2D:me,texImage3D:ee,updateUBOMapping:Ie,uniformBlockBinding:Ce,texStorage2D:K,texStorage3D:ce,texSubImage2D:T,texSubImage3D:I,compressedTexSubImage2D:H,compressedTexSubImage3D:q,scissor:Se,viewport:Pe,reset:Oe}}function M_(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ne,d=new WeakMap,u,m=new WeakMap,c=!1;try{c=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(N,E){return c?new OffscreenCanvas(N,E):Ca("canvas")}function p(N,E,j){let T=1,I=Te(N);if((I.width>j||I.height>j)&&(T=j/Math.max(I.width,I.height)),T<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let H=Math.floor(T*I.width),q=Math.floor(T*I.height);u===void 0&&(u=v(H,q));let K=E?v(H,q):u;return K.width=H,K.height=q,K.getContext("2d").drawImage(N,0,0,H,q),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+I.width+"x"+I.height+") to ("+H+"x"+q+")."),K}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+I.width+"x"+I.height+")."),N;return N}function g(N){return N.generateMipmaps}function f(N){n.generateMipmap(N)}function x(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(N,E,j,T,I=!1){if(N!==null){if(n[N]!==void 0)return n[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let H=E;if(E===n.RED&&(j===n.FLOAT&&(H=n.R32F),j===n.HALF_FLOAT&&(H=n.R16F),j===n.UNSIGNED_BYTE&&(H=n.R8)),E===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(H=n.R8UI),j===n.UNSIGNED_SHORT&&(H=n.R16UI),j===n.UNSIGNED_INT&&(H=n.R32UI),j===n.BYTE&&(H=n.R8I),j===n.SHORT&&(H=n.R16I),j===n.INT&&(H=n.R32I)),E===n.RG&&(j===n.FLOAT&&(H=n.RG32F),j===n.HALF_FLOAT&&(H=n.RG16F),j===n.UNSIGNED_BYTE&&(H=n.RG8)),E===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(H=n.RG8UI),j===n.UNSIGNED_SHORT&&(H=n.RG16UI),j===n.UNSIGNED_INT&&(H=n.RG32UI),j===n.BYTE&&(H=n.RG8I),j===n.SHORT&&(H=n.RG16I),j===n.INT&&(H=n.RG32I)),E===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(H=n.RGB8UI),j===n.UNSIGNED_SHORT&&(H=n.RGB16UI),j===n.UNSIGNED_INT&&(H=n.RGB32UI),j===n.BYTE&&(H=n.RGB8I),j===n.SHORT&&(H=n.RGB16I),j===n.INT&&(H=n.RGB32I)),E===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(H=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(H=n.RGBA16UI),j===n.UNSIGNED_INT&&(H=n.RGBA32UI),j===n.BYTE&&(H=n.RGBA8I),j===n.SHORT&&(H=n.RGBA16I),j===n.INT&&(H=n.RGBA32I)),E===n.RGB&&(j===n.UNSIGNED_INT_5_9_9_9_REV&&(H=n.RGB9_E5),j===n.UNSIGNED_INT_10F_11F_11F_REV&&(H=n.R11F_G11F_B10F)),E===n.RGBA){let q=I?Aa:mt.getTransfer(T);j===n.FLOAT&&(H=n.RGBA32F),j===n.HALF_FLOAT&&(H=n.RGBA16F),j===n.UNSIGNED_BYTE&&(H=q===St?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT_4_4_4_4&&(H=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(H=n.RGB5_A1)}return(H===n.R16F||H===n.R32F||H===n.RG16F||H===n.RG32F||H===n.RGBA16F||H===n.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function y(N,E){let j;return N?E===null||E===us||E===Do?j=n.DEPTH24_STENCIL8:E===mi?j=n.DEPTH32F_STENCIL8:E===Io&&(j=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===us||E===Do?j=n.DEPTH_COMPONENT24:E===mi?j=n.DEPTH_COMPONENT32F:E===Io&&(j=n.DEPTH_COMPONENT16),j}function A(N,E){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==An&&N.minFilter!==Et?Math.log2(Math.max(E.width,E.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?E.mipmaps.length:1}function S(N){let E=N.target;E.removeEventListener("dispose",S),_(E),E.isVideoTexture&&d.delete(E)}function R(N){let E=N.target;E.removeEventListener("dispose",R),w(E)}function _(N){let E=i.get(N);if(E.__webglInit===void 0)return;let j=N.source,T=m.get(j);if(T){let I=T[E.__cacheKey];I.usedTimes--,I.usedTimes===0&&M(N),Object.keys(T).length===0&&m.delete(j)}i.remove(N)}function M(N){let E=i.get(N);n.deleteTexture(E.__webglTexture);let j=N.source,T=m.get(j);delete T[E.__cacheKey],o.memory.textures--}function w(N){let E=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let T=0;T<6;T++){if(Array.isArray(E.__webglFramebuffer[T]))for(let I=0;I<E.__webglFramebuffer[T].length;I++)n.deleteFramebuffer(E.__webglFramebuffer[T][I]);else n.deleteFramebuffer(E.__webglFramebuffer[T]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[T])}else{if(Array.isArray(E.__webglFramebuffer))for(let T=0;T<E.__webglFramebuffer.length;T++)n.deleteFramebuffer(E.__webglFramebuffer[T]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let T=0;T<E.__webglColorRenderbuffer.length;T++)E.__webglColorRenderbuffer[T]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[T]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let j=N.textures;for(let T=0,I=j.length;T<I;T++){let H=i.get(j[T]);H.__webglTexture&&(n.deleteTexture(H.__webglTexture),o.memory.textures--),i.remove(j[T])}i.remove(N)}let C=0;function P(){C=0}function k(){let N=C;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),C+=1,N}function F(N){let E=[];return E.push(N.wrapS),E.push(N.wrapT),E.push(N.wrapR||0),E.push(N.magFilter),E.push(N.minFilter),E.push(N.anisotropy),E.push(N.internalFormat),E.push(N.format),E.push(N.type),E.push(N.generateMipmaps),E.push(N.premultiplyAlpha),E.push(N.flipY),E.push(N.unpackAlignment),E.push(N.colorSpace),E.join()}function G(N,E){let j=i.get(N);if(N.isVideoTexture&&ye(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&j.__version!==N.version){let T=N.image;if(T===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(T.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O(j,N,E);return}}else N.isExternalTexture&&(j.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+E)}function V(N,E){let j=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&j.__version!==N.version){O(j,N,E);return}t.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+E)}function $(N,E){let j=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&j.__version!==N.version){O(j,N,E);return}t.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+E)}function B(N,E){let j=i.get(N);if(N.version>0&&j.__version!==N.version){Y(j,N,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+E)}let te={[Tn]:n.REPEAT,[ns]:n.CLAMP_TO_EDGE,[tc]:n.MIRRORED_REPEAT},Q={[An]:n.NEAREST,[Hp]:n.NEAREST_MIPMAP_NEAREST,[Qa]:n.NEAREST_MIPMAP_LINEAR,[Et]:n.LINEAR,[Uc]:n.LINEAR_MIPMAP_NEAREST,[Ut]:n.LINEAR_MIPMAP_LINEAR},Z={[$p]:n.NEVER,[e0]:n.ALWAYS,[Zp]:n.LESS,[pf]:n.LEQUAL,[Jp]:n.EQUAL,[Qp]:n.GEQUAL,[Kp]:n.GREATER,[jp]:n.NOTEQUAL};function ie(N,E){if(E.type===mi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Et||E.magFilter===Uc||E.magFilter===Qa||E.magFilter===Ut||E.minFilter===Et||E.minFilter===Uc||E.minFilter===Qa||E.minFilter===Ut)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,te[E.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,te[E.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,te[E.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,Q[E.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,Q[E.minFilter]),E.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,Z[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===An||E.minFilter!==Qa&&E.minFilter!==Ut||E.type===mi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");n.texParameterf(N,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function oe(N,E){let j=!1;N.__webglInit===void 0&&(N.__webglInit=!0,E.addEventListener("dispose",S));let T=E.source,I=m.get(T);I===void 0&&(I={},m.set(T,I));let H=F(E);if(H!==N.__cacheKey){I[H]===void 0&&(I[H]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,j=!0),I[H].usedTimes++;let q=I[N.__cacheKey];q!==void 0&&(I[N.__cacheKey].usedTimes--,q.usedTimes===0&&M(E)),N.__cacheKey=H,N.__webglTexture=I[H].texture}return j}function D(N,E,j){return Math.floor(Math.floor(N/j)/E)}function ue(N,E,j,T){let H=N.updateRanges;if(H.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,j,T,E.data);else{H.sort((ee,Se)=>ee.start-Se.start);let q=0;for(let ee=1;ee<H.length;ee++){let Se=H[q],Pe=H[ee],Ie=Se.start+Se.count,Ce=D(Pe.start,E.width,4),Oe=D(Se.start,E.width,4);Pe.start<=Ie+1&&Ce===Oe&&D(Pe.start+Pe.count-1,E.width,4)===Ce?Se.count=Math.max(Se.count,Pe.start+Pe.count-Se.start):(++q,H[q]=Pe)}H.length=q+1;let K=n.getParameter(n.UNPACK_ROW_LENGTH),ce=n.getParameter(n.UNPACK_SKIP_PIXELS),me=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let ee=0,Se=H.length;ee<Se;ee++){let Pe=H[ee],Ie=Math.floor(Pe.start/4),Ce=Math.ceil(Pe.count/4),Oe=Ie%E.width,J=Math.floor(Ie/E.width),le=Ce,we=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Oe),n.pixelStorei(n.UNPACK_SKIP_ROWS,J),t.texSubImage2D(n.TEXTURE_2D,0,Oe,J,le,we,j,T,E.data)}N.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,K),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ce),n.pixelStorei(n.UNPACK_SKIP_ROWS,me)}}function O(N,E,j){let T=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(T=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(T=n.TEXTURE_3D);let I=oe(N,E),H=E.source;t.bindTexture(T,N.__webglTexture,n.TEXTURE0+j);let q=i.get(H);if(H.version!==q.__version||I===!0){t.activeTexture(n.TEXTURE0+j);let K=mt.getPrimaries(mt.workingColorSpace),ce=E.colorSpace===Xi?null:mt.getPrimaries(E.colorSpace),me=E.colorSpace===Xi||K===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let ee=p(E.image,!1,s.maxTextureSize);ee=ze(E,ee);let Se=r.convert(E.format,E.colorSpace),Pe=r.convert(E.type),Ie=b(E.internalFormat,Se,Pe,E.colorSpace,E.isVideoTexture);ie(T,E);let Ce,Oe=E.mipmaps,J=E.isVideoTexture!==!0,le=q.__version===void 0||I===!0,we=H.dataReady,De=A(E,ee);if(E.isDepthTexture)Ie=y(E.format===No,E.type),le&&(J?t.texStorage2D(n.TEXTURE_2D,1,Ie,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,Ie,ee.width,ee.height,0,Se,Pe,null));else if(E.isDataTexture)if(Oe.length>0){J&&le&&t.texStorage2D(n.TEXTURE_2D,De,Ie,Oe[0].width,Oe[0].height);for(let Me=0,ge=Oe.length;Me<ge;Me++)Ce=Oe[Me],J?we&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,Ce.width,Ce.height,Se,Pe,Ce.data):t.texImage2D(n.TEXTURE_2D,Me,Ie,Ce.width,Ce.height,0,Se,Pe,Ce.data);E.generateMipmaps=!1}else J?(le&&t.texStorage2D(n.TEXTURE_2D,De,Ie,ee.width,ee.height),we&&ue(E,ee,Se,Pe)):t.texImage2D(n.TEXTURE_2D,0,Ie,ee.width,ee.height,0,Se,Pe,ee.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){J&&le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,De,Ie,Oe[0].width,Oe[0].height,ee.depth);for(let Me=0,ge=Oe.length;Me<ge;Me++)if(Ce=Oe[Me],E.format!==sn)if(Se!==null)if(J){if(we)if(E.layerUpdates.size>0){let Be=wf(Ce.width,Ce.height,E.format,E.type);for(let nt of E.layerUpdates){let yt=Ce.data.subarray(nt*Be/Ce.data.BYTES_PER_ELEMENT,(nt+1)*Be/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,nt,Ce.width,Ce.height,1,Se,yt)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,0,Ce.width,Ce.height,ee.depth,Se,Ce.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Me,Ie,Ce.width,Ce.height,ee.depth,0,Ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else J?we&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,0,Ce.width,Ce.height,ee.depth,Se,Pe,Ce.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Me,Ie,Ce.width,Ce.height,ee.depth,0,Se,Pe,Ce.data)}else{J&&le&&t.texStorage2D(n.TEXTURE_2D,De,Ie,Oe[0].width,Oe[0].height);for(let Me=0,ge=Oe.length;Me<ge;Me++)Ce=Oe[Me],E.format!==sn?Se!==null?J?we&&t.compressedTexSubImage2D(n.TEXTURE_2D,Me,0,0,Ce.width,Ce.height,Se,Ce.data):t.compressedTexImage2D(n.TEXTURE_2D,Me,Ie,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):J?we&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,Ce.width,Ce.height,Se,Pe,Ce.data):t.texImage2D(n.TEXTURE_2D,Me,Ie,Ce.width,Ce.height,0,Se,Pe,Ce.data)}else if(E.isDataArrayTexture)if(J){if(le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,De,Ie,ee.width,ee.height,ee.depth),we)if(E.layerUpdates.size>0){let Me=wf(ee.width,ee.height,E.format,E.type);for(let ge of E.layerUpdates){let Be=ee.data.subarray(ge*Me/ee.data.BYTES_PER_ELEMENT,(ge+1)*Me/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ge,ee.width,ee.height,1,Se,Pe,Be)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,Se,Pe,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ie,ee.width,ee.height,ee.depth,0,Se,Pe,ee.data);else if(E.isData3DTexture)J?(le&&t.texStorage3D(n.TEXTURE_3D,De,Ie,ee.width,ee.height,ee.depth),we&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,Se,Pe,ee.data)):t.texImage3D(n.TEXTURE_3D,0,Ie,ee.width,ee.height,ee.depth,0,Se,Pe,ee.data);else if(E.isFramebufferTexture){if(le)if(J)t.texStorage2D(n.TEXTURE_2D,De,Ie,ee.width,ee.height);else{let Me=ee.width,ge=ee.height;for(let Be=0;Be<De;Be++)t.texImage2D(n.TEXTURE_2D,Be,Ie,Me,ge,0,Se,Pe,null),Me>>=1,ge>>=1}}else if(Oe.length>0){if(J&&le){let Me=Te(Oe[0]);t.texStorage2D(n.TEXTURE_2D,De,Ie,Me.width,Me.height)}for(let Me=0,ge=Oe.length;Me<ge;Me++)Ce=Oe[Me],J?we&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,Se,Pe,Ce):t.texImage2D(n.TEXTURE_2D,Me,Ie,Se,Pe,Ce);E.generateMipmaps=!1}else if(J){if(le){let Me=Te(ee);t.texStorage2D(n.TEXTURE_2D,De,Ie,Me.width,Me.height)}we&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Se,Pe,ee)}else t.texImage2D(n.TEXTURE_2D,0,Ie,Se,Pe,ee);g(E)&&f(T),q.__version=H.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function Y(N,E,j){if(E.image.length!==6)return;let T=oe(N,E),I=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+j);let H=i.get(I);if(I.version!==H.__version||T===!0){t.activeTexture(n.TEXTURE0+j);let q=mt.getPrimaries(mt.workingColorSpace),K=E.colorSpace===Xi?null:mt.getPrimaries(E.colorSpace),ce=E.colorSpace===Xi||q===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let me=E.isCompressedTexture||E.image[0].isCompressedTexture,ee=E.image[0]&&E.image[0].isDataTexture,Se=[];for(let ge=0;ge<6;ge++)!me&&!ee?Se[ge]=p(E.image[ge],!0,s.maxCubemapSize):Se[ge]=ee?E.image[ge].image:E.image[ge],Se[ge]=ze(E,Se[ge]);let Pe=Se[0],Ie=r.convert(E.format,E.colorSpace),Ce=r.convert(E.type),Oe=b(E.internalFormat,Ie,Ce,E.colorSpace),J=E.isVideoTexture!==!0,le=H.__version===void 0||T===!0,we=I.dataReady,De=A(E,Pe);ie(n.TEXTURE_CUBE_MAP,E);let Me;if(me){J&&le&&t.texStorage2D(n.TEXTURE_CUBE_MAP,De,Oe,Pe.width,Pe.height);for(let ge=0;ge<6;ge++){Me=Se[ge].mipmaps;for(let Be=0;Be<Me.length;Be++){let nt=Me[Be];E.format!==sn?Ie!==null?J?we&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be,0,0,nt.width,nt.height,Ie,nt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be,Oe,nt.width,nt.height,0,nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be,0,0,nt.width,nt.height,Ie,Ce,nt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be,Oe,nt.width,nt.height,0,Ie,Ce,nt.data)}}}else{if(Me=E.mipmaps,J&&le){Me.length>0&&De++;let ge=Te(Se[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,De,Oe,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(ee){J?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Se[ge].width,Se[ge].height,Ie,Ce,Se[ge].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,Oe,Se[ge].width,Se[ge].height,0,Ie,Ce,Se[ge].data);for(let Be=0;Be<Me.length;Be++){let yt=Me[Be].image[ge].image;J?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be+1,0,0,yt.width,yt.height,Ie,Ce,yt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be+1,Oe,yt.width,yt.height,0,Ie,Ce,yt.data)}}else{J?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Ie,Ce,Se[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,Oe,Ie,Ce,Se[ge]);for(let Be=0;Be<Me.length;Be++){let nt=Me[Be];J?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be+1,0,0,Ie,Ce,nt.image[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be+1,Oe,Ie,Ce,nt.image[ge])}}}g(E)&&f(n.TEXTURE_CUBE_MAP),H.__version=I.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function ne(N,E,j,T,I,H){let q=r.convert(j.format,j.colorSpace),K=r.convert(j.type),ce=b(j.internalFormat,q,K,j.colorSpace),me=i.get(E),ee=i.get(j);if(ee.__renderTarget=E,!me.__hasExternalTextures){let Se=Math.max(1,E.width>>H),Pe=Math.max(1,E.height>>H);I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?t.texImage3D(I,H,ce,Se,Pe,E.depth,0,q,K,null):t.texImage2D(I,H,ce,Se,Pe,0,q,K,null)}t.bindFramebuffer(n.FRAMEBUFFER,N),he(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,T,I,ee.__webglTexture,0,ve(E)):(I===n.TEXTURE_2D||I>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&I<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,T,I,ee.__webglTexture,H),t.bindFramebuffer(n.FRAMEBUFFER,null)}function xe(N,E,j){if(n.bindRenderbuffer(n.RENDERBUFFER,N),E.depthBuffer){let T=E.depthTexture,I=T&&T.isDepthTexture?T.type:null,H=y(E.stencilBuffer,I),q=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=ve(E);he(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,K,H,E.width,E.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,K,H,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,H,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,q,n.RENDERBUFFER,N)}else{let T=E.textures;for(let I=0;I<T.length;I++){let H=T[I],q=r.convert(H.format,H.colorSpace),K=r.convert(H.type),ce=b(H.internalFormat,q,K,H.colorSpace),me=ve(E);j&&he(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,me,ce,E.width,E.height):he(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,me,ce,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ce,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function be(N,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,N),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let T=i.get(E.depthTexture);T.__renderTarget=E,(!T.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),G(E.depthTexture,0);let I=T.__webglTexture,H=ve(E);if(E.depthTexture.format===bo)he(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,I,0,H):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,I,0);else if(E.depthTexture.format===No)he(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,I,0,H):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,I,0);else throw new Error("Unknown depthTexture format")}function ke(N){let E=i.get(N),j=N.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==N.depthTexture){let T=N.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),T){let I=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,T.removeEventListener("dispose",I)};T.addEventListener("dispose",I),E.__depthDisposeCallback=I}E.__boundDepthTexture=T}if(N.depthTexture&&!E.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");let T=N.texture.mipmaps;T&&T.length>0?be(E.__webglFramebuffer[0],N):be(E.__webglFramebuffer,N)}else if(j){E.__webglDepthbuffer=[];for(let T=0;T<6;T++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[T]),E.__webglDepthbuffer[T]===void 0)E.__webglDepthbuffer[T]=n.createRenderbuffer(),xe(E.__webglDepthbuffer[T],N,!1);else{let I=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,H=E.__webglDepthbuffer[T];n.bindRenderbuffer(n.RENDERBUFFER,H),n.framebufferRenderbuffer(n.FRAMEBUFFER,I,n.RENDERBUFFER,H)}}else{let T=N.texture.mipmaps;if(T&&T.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),xe(E.__webglDepthbuffer,N,!1);else{let I=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,H=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,H),n.framebufferRenderbuffer(n.FRAMEBUFFER,I,n.RENDERBUFFER,H)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ze(N,E,j){let T=i.get(N);E!==void 0&&ne(T.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&ke(N)}function U(N){let E=N.texture,j=i.get(N),T=i.get(E);N.addEventListener("dispose",R);let I=N.textures,H=N.isWebGLCubeRenderTarget===!0,q=I.length>1;if(q||(T.__webglTexture===void 0&&(T.__webglTexture=n.createTexture()),T.__version=E.version,o.memory.textures++),H){j.__webglFramebuffer=[];for(let K=0;K<6;K++)if(E.mipmaps&&E.mipmaps.length>0){j.__webglFramebuffer[K]=[];for(let ce=0;ce<E.mipmaps.length;ce++)j.__webglFramebuffer[K][ce]=n.createFramebuffer()}else j.__webglFramebuffer[K]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){j.__webglFramebuffer=[];for(let K=0;K<E.mipmaps.length;K++)j.__webglFramebuffer[K]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(q)for(let K=0,ce=I.length;K<ce;K++){let me=i.get(I[K]);me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&he(N)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let K=0;K<I.length;K++){let ce=I[K];j.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[K]);let me=r.convert(ce.format,ce.colorSpace),ee=r.convert(ce.type),Se=b(ce.internalFormat,me,ee,ce.colorSpace,N.isXRRenderTarget===!0),Pe=ve(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe,Se,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,j.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),xe(j.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(H){t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture),ie(n.TEXTURE_CUBE_MAP,E);for(let K=0;K<6;K++)if(E.mipmaps&&E.mipmaps.length>0)for(let ce=0;ce<E.mipmaps.length;ce++)ne(j.__webglFramebuffer[K][ce],N,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ce);else ne(j.__webglFramebuffer[K],N,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);g(E)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(q){for(let K=0,ce=I.length;K<ce;K++){let me=I[K],ee=i.get(me),Se=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Se=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Se,ee.__webglTexture),ie(Se,me),ne(j.__webglFramebuffer,N,me,n.COLOR_ATTACHMENT0+K,Se,0),g(me)&&f(Se)}t.unbindTexture()}else{let K=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(K=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(K,T.__webglTexture),ie(K,E),E.mipmaps&&E.mipmaps.length>0)for(let ce=0;ce<E.mipmaps.length;ce++)ne(j.__webglFramebuffer[ce],N,E,n.COLOR_ATTACHMENT0,K,ce);else ne(j.__webglFramebuffer,N,E,n.COLOR_ATTACHMENT0,K,0);g(E)&&f(K),t.unbindTexture()}N.depthBuffer&&ke(N)}function Je(N){let E=N.textures;for(let j=0,T=E.length;j<T;j++){let I=E[j];if(g(I)){let H=x(N),q=i.get(I).__webglTexture;t.bindTexture(H,q),f(H),t.unbindTexture()}}}let Ae=[],Re=[];function W(N){if(N.samples>0){if(he(N)===!1){let E=N.textures,j=N.width,T=N.height,I=n.COLOR_BUFFER_BIT,H=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=i.get(N),K=E.length>1;if(K)for(let me=0;me<E.length;me++)t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,q.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,q.__webglMultisampledFramebuffer);let ce=N.texture.mipmaps;ce&&ce.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,q.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,q.__webglFramebuffer);for(let me=0;me<E.length;me++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(I|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(I|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,q.__webglColorRenderbuffer[me]);let ee=i.get(E[me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ee,0)}n.blitFramebuffer(0,0,j,T,0,0,j,T,I,n.NEAREST),h===!0&&(Ae.length=0,Re.length=0,Ae.push(n.COLOR_ATTACHMENT0+me),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Ae.push(H),Re.push(H),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Re)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ae))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let me=0;me<E.length;me++){t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,q.__webglColorRenderbuffer[me]);let ee=i.get(E[me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,q.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,ee,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,q.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&h){let E=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function ve(N){return Math.min(s.maxSamples,N.samples)}function he(N){let E=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ye(N){let E=o.render.frame;d.get(N)!==E&&(d.set(N,E),N.update())}function ze(N,E){let j=N.colorSpace,T=N.format,I=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||j!==Ps&&j!==Xi&&(mt.getTransfer(j)===St?(T!==sn||I!==Ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),E}function Te(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=P,this.setTexture2D=G,this.setTexture2DArray=V,this.setTexture3D=$,this.setTextureCube=B,this.rebindTextures=Ze,this.setupRenderTarget=U,this.updateRenderTargetMipmap=Je,this.updateMultisampleRenderTarget=W,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=he}function S_(n,e){function t(i,s=Xi){let r,o=mt.getTransfer(s);if(i===Ti)return n.UNSIGNED_BYTE;if(i===kc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Bc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===cf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===hf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===af)return n.BYTE;if(i===lf)return n.SHORT;if(i===Io)return n.UNSIGNED_SHORT;if(i===zc)return n.INT;if(i===us)return n.UNSIGNED_INT;if(i===mi)return n.FLOAT;if(i===_n)return n.HALF_FLOAT;if(i===uf)return n.ALPHA;if(i===ff)return n.RGB;if(i===sn)return n.RGBA;if(i===bo)return n.DEPTH_COMPONENT;if(i===No)return n.DEPTH_STENCIL;if(i===Fo)return n.RED;if(i===Oc)return n.RED_INTEGER;if(i===df)return n.RG;if(i===Vc)return n.RG_INTEGER;if(i===Gc)return n.RGBA_INTEGER;if(i===el||i===tl||i===nl||i===il)if(o===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===el)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===nl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===il)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===el)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===tl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===nl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===il)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Hc||i===Wc||i===qc||i===Xc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Hc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===qc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Yc||i===$c||i===Zc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Yc||i===$c)return o===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Zc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Jc||i===Kc||i===jc||i===Qc||i===eh||i===th||i===nh||i===ih||i===sh||i===rh||i===oh||i===ah||i===lh||i===ch)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Jc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Kc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===jc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Qc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===eh)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===th)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nh)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ih)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===sh)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rh)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===oh)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ah)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===lh)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ch)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===hh||i===uh||i===fh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===hh)return o===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===uh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===dh||i===ph||i===mh||i===gh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===dh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ph)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===mh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Do?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var T_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,A_=`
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

}`,Ff=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ka(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Rt({vertexShader:T_,fragmentShader:A_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ue(new Jt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uf=class extends Ls{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",h=1,l=null,d=null,u=null,m=null,c=null,v=null,p=typeof XRWebGLBinding<"u",g=new Ff,f={},x=t.getContextAttributes(),b=null,y=null,A=[],S=[],R=new Ne,_=null,M=new nn;M.viewport=new _t;let w=new nn;w.viewport=new _t;let C=[M,w],P=new Ac,k=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let Y=A[O];return Y===void 0&&(Y=new Co,A[O]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(O){let Y=A[O];return Y===void 0&&(Y=new Co,A[O]=Y),Y.getGripSpace()},this.getHand=function(O){let Y=A[O];return Y===void 0&&(Y=new Co,A[O]=Y),Y.getHandSpace()};function G(O){let Y=S.indexOf(O.inputSource);if(Y===-1)return;let ne=A[Y];ne!==void 0&&(ne.update(O.inputSource,O.frame,l||o),ne.dispatchEvent({type:O.type,data:O.inputSource}))}function V(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",$);for(let O=0;O<A.length;O++){let Y=S[O];Y!==null&&(S[O]=null,A[O].disconnect(Y))}k=null,F=null,g.reset();for(let O in f)delete f[O];e.setRenderTarget(b),c=null,m=null,u=null,s=null,y=null,ue.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(O){l=O},this.getBaseLayer=function(){return m!==null?m:c},this.getBinding=function(){return u===null&&p&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",V),s.addEventListener("inputsourceschange",$),x.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(R),p&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,xe=null,be=null;x.depth&&(be=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=x.stencil?No:bo,xe=x.stencil?Do:us);let ke={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};u=this.getBinding(),m=u.createProjectionLayer(ke),s.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),y=new Tt(m.textureWidth,m.textureHeight,{format:sn,type:Ti,depthTexture:new Sr(m.textureWidth,m.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{let ne={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};c=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:c}),e.setPixelRatio(1),e.setSize(c.framebufferWidth,c.framebufferHeight,!1),y=new Tt(c.framebufferWidth,c.framebufferHeight,{format:sn,type:Ti,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(h),l=null,o=await s.requestReferenceSpace(a),ue.setContext(s),ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(O){for(let Y=0;Y<O.removed.length;Y++){let ne=O.removed[Y],xe=S.indexOf(ne);xe>=0&&(S[xe]=null,A[xe].disconnect(ne))}for(let Y=0;Y<O.added.length;Y++){let ne=O.added[Y],xe=S.indexOf(ne);if(xe===-1){for(let ke=0;ke<A.length;ke++)if(ke>=S.length){S.push(ne),xe=ke;break}else if(S[ke]===null){S[ke]=ne,xe=ke;break}if(xe===-1)break}let be=A[xe];be&&be.connect(ne)}}let B=new X,te=new X;function Q(O,Y,ne){B.setFromMatrixPosition(Y.matrixWorld),te.setFromMatrixPosition(ne.matrixWorld);let xe=B.distanceTo(te),be=Y.projectionMatrix.elements,ke=ne.projectionMatrix.elements,Ze=be[14]/(be[10]-1),U=be[14]/(be[10]+1),Je=(be[9]+1)/be[5],Ae=(be[9]-1)/be[5],Re=(be[8]-1)/be[0],W=(ke[8]+1)/ke[0],ve=Ze*Re,he=Ze*W,ye=xe/(-Re+W),ze=ye*-Re;if(Y.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(ze),O.translateZ(ye),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),be[10]===-1)O.projectionMatrix.copy(Y.projectionMatrix),O.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let Te=Ze+ye,N=U+ye,E=ve-ze,j=he+(xe-ze),T=Je*U/N*Te,I=Ae*U/N*Te;O.projectionMatrix.makePerspective(E,j,T,I,Te,N),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function Z(O,Y){Y===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(Y.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let Y=O.near,ne=O.far;g.texture!==null&&(g.depthNear>0&&(Y=g.depthNear),g.depthFar>0&&(ne=g.depthFar)),P.near=w.near=M.near=Y,P.far=w.far=M.far=ne,(k!==P.near||F!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),k=P.near,F=P.far),P.layers.mask=O.layers.mask|6,M.layers.mask=P.layers.mask&3,w.layers.mask=P.layers.mask&5;let xe=O.parent,be=P.cameras;Z(P,xe);for(let ke=0;ke<be.length;ke++)Z(be[ke],xe);be.length===2?Q(P,M,w):P.projectionMatrix.copy(M.projectionMatrix),ie(O,P,xe)};function ie(O,Y,ne){ne===null?O.matrix.copy(Y.matrixWorld):(O.matrix.copy(ne.matrixWorld),O.matrix.invert(),O.matrix.multiply(Y.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(Y.projectionMatrix),O.projectionMatrixInverse.copy(Y.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=wo*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(m===null&&c===null))return h},this.setFoveation=function(O){h=O,m!==null&&(m.fixedFoveation=O),c!==null&&c.fixedFoveation!==void 0&&(c.fixedFoveation=O)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(O){return f[O]};let oe=null;function D(O,Y){if(d=Y.getViewerPose(l||o),v=Y,d!==null){let ne=d.views;c!==null&&(e.setRenderTargetFramebuffer(y,c.framebuffer),e.setRenderTarget(y));let xe=!1;ne.length!==P.cameras.length&&(P.cameras.length=0,xe=!0);for(let U=0;U<ne.length;U++){let Je=ne[U],Ae=null;if(c!==null)Ae=c.getViewport(Je);else{let W=u.getViewSubImage(m,Je);Ae=W.viewport,U===0&&(e.setRenderTargetTextures(y,W.colorTexture,W.depthStencilTexture),e.setRenderTarget(y))}let Re=C[U];Re===void 0&&(Re=new nn,Re.layers.enable(U),Re.viewport=new _t,C[U]=Re),Re.matrix.fromArray(Je.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(Je.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),U===0&&(P.matrix.copy(Re.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),xe===!0&&P.cameras.push(Re)}let be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&p){u=i.getBinding();let U=u.getDepthInformation(ne[0]);U&&U.isValid&&U.texture&&g.init(U,s.renderState)}if(be&&be.includes("camera-access")&&p){e.state.unbindTexture(),u=i.getBinding();for(let U=0;U<ne.length;U++){let Je=ne[U].camera;if(Je){let Ae=f[Je];Ae||(Ae=new ka,f[Je]=Ae);let Re=u.getCameraImage(Je);Ae.sourceTexture=Re}}}}for(let ne=0;ne<A.length;ne++){let xe=S[ne],be=A[ne];xe!==null&&be!==void 0&&be.update(xe,Y,l||o)}oe&&oe(O,Y),Y.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Y}),v=null}let ue=new D0;ue.setAnimationLoop(D),this.setAnimationLoop=function(O){oe=O},this.dispose=function(){}}},Fr=new Dn,E_=new dt;function C_(n,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,xf(n)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,x,b,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),u(g,f)):f.isMeshPhongMaterial?(r(g,f),d(g,f)):f.isMeshStandardMaterial?(r(g,f),m(g,f),f.isMeshPhysicalMaterial&&c(g,f,y)):f.isMeshMatcapMaterial?(r(g,f),v(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),p(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?h(g,f,x,b):f.isSpriteMaterial?l(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===hn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===hn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let x=e.get(f),b=x.envMap,y=x.envMapRotation;b&&(g.envMap.value=b,Fr.copy(y),Fr.x*=-1,Fr.y*=-1,Fr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Fr.y*=-1,Fr.z*=-1),g.envMapRotation.value.setFromMatrix4(E_.makeRotationFromEuler(Fr)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function h(g,f,x,b){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*x,g.scale.value=b*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function l(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function d(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function m(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function c(g,f,x){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===hn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,f){f.matcap&&(g.matcap.value=f.matcap)}function p(g,f){let x=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function R_(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function h(x,b){let y=b.program;i.uniformBlockBinding(x,y)}function l(x,b){let y=s[x.id];y===void 0&&(v(x),y=d(x),s[x.id]=y,x.addEventListener("dispose",g));let A=b.program;i.updateUBOMapping(x,A);let S=e.render.frame;r[x.id]!==S&&(m(x),r[x.id]=S)}function d(x){let b=u();x.__bindingPointIndex=b;let y=n.createBuffer(),A=x.__size,S=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,A,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,y),y}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(x){let b=s[x.id],y=x.uniforms,A=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let S=0,R=y.length;S<R;S++){let _=Array.isArray(y[S])?y[S]:[y[S]];for(let M=0,w=_.length;M<w;M++){let C=_[M];if(c(C,S,M,A)===!0){let P=C.__offset,k=Array.isArray(C.value)?C.value:[C.value],F=0;for(let G=0;G<k.length;G++){let V=k[G],$=p(V);typeof V=="number"||typeof V=="boolean"?(C.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,P+F,C.__data)):V.isMatrix3?(C.__data[0]=V.elements[0],C.__data[1]=V.elements[1],C.__data[2]=V.elements[2],C.__data[3]=0,C.__data[4]=V.elements[3],C.__data[5]=V.elements[4],C.__data[6]=V.elements[5],C.__data[7]=0,C.__data[8]=V.elements[6],C.__data[9]=V.elements[7],C.__data[10]=V.elements[8],C.__data[11]=0):(V.toArray(C.__data,F),F+=$.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(x,b,y,A){let S=x.value,R=b+"_"+y;if(A[R]===void 0)return typeof S=="number"||typeof S=="boolean"?A[R]=S:A[R]=S.clone(),!0;{let _=A[R];if(typeof S=="number"||typeof S=="boolean"){if(_!==S)return A[R]=S,!0}else if(_.equals(S)===!1)return _.copy(S),!0}return!1}function v(x){let b=x.uniforms,y=0,A=16;for(let R=0,_=b.length;R<_;R++){let M=Array.isArray(b[R])?b[R]:[b[R]];for(let w=0,C=M.length;w<C;w++){let P=M[w],k=Array.isArray(P.value)?P.value:[P.value];for(let F=0,G=k.length;F<G;F++){let V=k[F],$=p(V),B=y%A,te=B%$.boundary,Q=B+te;y+=te,Q!==0&&A-Q<$.storage&&(y+=A-Q),P.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=y,y+=$.storage}}}let S=y%A;return S>0&&(y+=A-S),x.__size=y,x.__cache={},this}function p(x){let b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=48,b.storage=48):x.isMatrix4?(b.boundary=64,b.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),b}function g(x){let b=x.target;b.removeEventListener("dispose",g);let y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function f(){for(let x in s)n.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:h,update:l,dispose:f}}var bh=class{constructor(e={}){let{canvas:t=t0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let c;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");c=i.getContextAttributes().alpha}else c=o;let v=new Uint32Array(4),p=new Int32Array(4),g=null,f=null,x=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,A=!1;this._outputColorSpace=ui;let S=0,R=0,_=null,M=-1,w=null,C=new _t,P=new _t,k=null,F=new ft(0),G=0,V=t.width,$=t.height,B=1,te=null,Q=null,Z=new _t(0,0,V,$),ie=new _t(0,0,V,$),oe=!1,D=new Ua,ue=!1,O=!1,Y=new dt,ne=new X,xe=new _t,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function Ze(){return _===null?B:1}let U=i;function Je(L,se){return t.getContext(L,se)}try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:h,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",Me,!1),U===null){let se="webgl2";if(U=Je(se,L),U===null)throw Je(se)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Ae,Re,W,ve,he,ye,ze,Te,N,E,j,T,I,H,q,K,ce,me,ee,Se,Pe,Ie,Ce,Oe;function J(){Ae=new Yy(U),Ae.init(),Ie=new S_(U,Ae),Re=new Oy(U,Ae,e,Ie),W=new w_(U,Ae),Re.reversedDepthBuffer&&m&&W.buffers.depth.setReversed(!0),ve=new Jy(U),he=new c_,ye=new M_(U,Ae,W,he,Re,Ie,ve),ze=new Gy(y),Te=new Xy(y),N=new nv(U),Ce=new ky(U,N),E=new $y(U,N,ve,Ce),j=new jy(U,E,N,ve),ee=new Ky(U,Re,ye),K=new Vy(he),T=new l_(y,ze,Te,Ae,Re,Ce,K),I=new C_(y,he),H=new u_,q=new v_(Ae),me=new zy(y,ze,Te,W,j,c,h),ce=new __(y,j,Re),Oe=new R_(U,ve,Re,W),Se=new By(U,Ae,ve),Pe=new Zy(U,Ae,ve),ve.programs=T.programs,y.capabilities=Re,y.extensions=Ae,y.properties=he,y.renderLists=H,y.shadowMap=ce,y.state=W,y.info=ve}J();let le=new Uf(y,U);this.xr=le,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let L=Ae.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Ae.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(L){L!==void 0&&(B=L,this.setSize(V,$,!1))},this.getSize=function(L){return L.set(V,$)},this.setSize=function(L,se,fe=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=L,$=se,t.width=Math.floor(L*B),t.height=Math.floor(se*B),fe===!0&&(t.style.width=L+"px",t.style.height=se+"px"),this.setViewport(0,0,L,se)},this.getDrawingBufferSize=function(L){return L.set(V*B,$*B).floor()},this.setDrawingBufferSize=function(L,se,fe){V=L,$=se,B=fe,t.width=Math.floor(L*fe),t.height=Math.floor(se*fe),this.setViewport(0,0,L,se)},this.getCurrentViewport=function(L){return L.copy(C)},this.getViewport=function(L){return L.copy(Z)},this.setViewport=function(L,se,fe,de){L.isVector4?Z.set(L.x,L.y,L.z,L.w):Z.set(L,se,fe,de),W.viewport(C.copy(Z).multiplyScalar(B).round())},this.getScissor=function(L){return L.copy(ie)},this.setScissor=function(L,se,fe,de){L.isVector4?ie.set(L.x,L.y,L.z,L.w):ie.set(L,se,fe,de),W.scissor(P.copy(ie).multiplyScalar(B).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(L){W.setScissorTest(oe=L)},this.setOpaqueSort=function(L){te=L},this.setTransparentSort=function(L){Q=L},this.getClearColor=function(L){return L.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor(...arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha(...arguments)},this.clear=function(L=!0,se=!0,fe=!0){let de=0;if(L){let ae=!1;if(_!==null){let Le=_.texture.format;ae=Le===Gc||Le===Vc||Le===Oc}if(ae){let Le=_.texture.type,We=Le===Ti||Le===us||Le===Io||Le===Do||Le===kc||Le===Bc,$e=me.getClearColor(),Xe=me.getClearAlpha(),et=$e.r,it=$e.g,Ke=$e.b;We?(v[0]=et,v[1]=it,v[2]=Ke,v[3]=Xe,U.clearBufferuiv(U.COLOR,0,v)):(p[0]=et,p[1]=it,p[2]=Ke,p[3]=Xe,U.clearBufferiv(U.COLOR,0,p))}else de|=U.COLOR_BUFFER_BIT}se&&(de|=U.DEPTH_BUFFER_BIT),fe&&(de|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(de)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),me.dispose(),H.dispose(),q.dispose(),he.dispose(),ze.dispose(),Te.dispose(),j.dispose(),Ce.dispose(),Oe.dispose(),T.dispose(),le.dispose(),le.removeEventListener("sessionstart",oi),le.removeEventListener("sessionend",ua),Ms.stop()};function we(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function De(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let L=ve.autoReset,se=ce.enabled,fe=ce.autoUpdate,de=ce.needsUpdate,ae=ce.type;J(),ve.autoReset=L,ce.enabled=se,ce.autoUpdate=fe,ce.needsUpdate=de,ce.type=ae}function Me(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ge(L){let se=L.target;se.removeEventListener("dispose",ge),Be(se)}function Be(L){nt(L),he.remove(L)}function nt(L){let se=he.get(L).programs;se!==void 0&&(se.forEach(function(fe){T.releaseProgram(fe)}),L.isShaderMaterial&&T.releaseShaderCache(L))}this.renderBufferDirect=function(L,se,fe,de,ae,Le){se===null&&(se=be);let We=ae.isMesh&&ae.matrixWorld.determinant()<0,$e=P1(L,se,fe,de,ae);W.setMaterial(de,We);let Xe=fe.index,et=1;if(de.wireframe===!0){if(Xe=E.getWireframeAttribute(fe),Xe===void 0)return;et=2}let it=fe.drawRange,Ke=fe.attributes.position,ut=it.start*et,At=(it.start+it.count)*et;Le!==null&&(ut=Math.max(ut,Le.start*et),At=Math.min(At,(Le.start+Le.count)*et)),Xe!==null?(ut=Math.max(ut,0),At=Math.min(At,Xe.count)):Ke!=null&&(ut=Math.max(ut,0),At=Math.min(At,Ke.count));let $t=At-ut;if($t<0||$t===1/0)return;Ce.setup(ae,de,$e,fe,Xe);let Nt,Ct=Se;if(Xe!==null&&(Nt=N.get(Xe),Ct=Pe,Ct.setIndex(Nt)),ae.isMesh)de.wireframe===!0?(W.setLineWidth(de.wireframeLinewidth*Ze()),Ct.setMode(U.LINES)):Ct.setMode(U.TRIANGLES);else if(ae.isLine){let je=de.linewidth;je===void 0&&(je=1),W.setLineWidth(je*Ze()),ae.isLineSegments?Ct.setMode(U.LINES):ae.isLineLoop?Ct.setMode(U.LINE_LOOP):Ct.setMode(U.LINE_STRIP)}else ae.isPoints?Ct.setMode(U.POINTS):ae.isSprite&&Ct.setMode(U.TRIANGLES);if(ae.isBatchedMesh)if(ae._multiDrawInstances!==null)Mo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ct.renderMultiDrawInstances(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount,ae._multiDrawInstances);else if(Ae.get("WEBGL_multi_draw"))Ct.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{let je=ae._multiDrawStarts,Ht=ae._multiDrawCounts,vt=ae._multiDrawCount,ai=Xe?N.get(Xe).bytesPerElement:1,io=he.get(de).currentProgram.getUniforms();for(let li=0;li<vt;li++)io.setValue(U,"_gl_DrawID",li),Ct.render(je[li]/ai,Ht[li])}else if(ae.isInstancedMesh)Ct.renderInstances(ut,$t,ae.count);else if(fe.isInstancedBufferGeometry){let je=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,Ht=Math.min(fe.instanceCount,je);Ct.renderInstances(ut,$t,Ht)}else Ct.render(ut,$t)};function yt(L,se,fe){L.transparent===!0&&L.side===Pt&&L.forceSinglePass===!1?(L.side=hn,L.needsUpdate=!0,Rl(L,se,fe),L.side=Wi,L.needsUpdate=!0,Rl(L,se,fe),L.side=Pt):Rl(L,se,fe)}this.compile=function(L,se,fe=null){fe===null&&(fe=L),f=q.get(fe),f.init(se),b.push(f),fe.traverseVisible(function(ae){ae.isLight&&ae.layers.test(se.layers)&&(f.pushLight(ae),ae.castShadow&&f.pushShadow(ae))}),L!==fe&&L.traverseVisible(function(ae){ae.isLight&&ae.layers.test(se.layers)&&(f.pushLight(ae),ae.castShadow&&f.pushShadow(ae))}),f.setupLights();let de=new Set;return L.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;let Le=ae.material;if(Le)if(Array.isArray(Le))for(let We=0;We<Le.length;We++){let $e=Le[We];yt($e,fe,ae),de.add($e)}else yt(Le,fe,ae),de.add(Le)}),f=b.pop(),de},this.compileAsync=function(L,se,fe=null){let de=this.compile(L,se,fe);return new Promise(ae=>{function Le(){if(de.forEach(function(We){he.get(We).currentProgram.isReady()&&de.delete(We)}),de.size===0){ae(L);return}setTimeout(Le,10)}Ae.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let at=null;function ki(L){at&&at(L)}function oi(){Ms.stop()}function ua(){Ms.start()}let Ms=new D0;Ms.setAnimationLoop(ki),typeof self<"u"&&Ms.setContext(self),this.setAnimationLoop=function(L){at=L,le.setAnimationLoop(L),L===null?Ms.stop():Ms.start()},le.addEventListener("sessionstart",oi),le.addEventListener("sessionend",ua),this.render=function(L,se){if(se!==void 0&&se.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),se.parent===null&&se.matrixWorldAutoUpdate===!0&&se.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(se),se=le.getCamera()),L.isScene===!0&&L.onBeforeRender(y,L,se,_),f=q.get(L,b.length),f.init(se),b.push(f),Y.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),D.setFromProjectionMatrix(Y,Hi,se.reversedDepth),O=this.localClippingEnabled,ue=K.init(this.clippingPlanes,O),g=H.get(L,x.length),g.init(),x.push(g),le.enabled===!0&&le.isPresenting===!0){let Le=y.xr.getDepthSensingMesh();Le!==null&&fa(Le,se,-1/0,y.sortObjects)}fa(L,se,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(te,Q),ke=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,ke&&me.addToRenderList(g,L),this.info.render.frame++,ue===!0&&K.beginShadows();let fe=f.state.shadowsArray;ce.render(fe,L,se),ue===!0&&K.endShadows(),this.info.autoReset===!0&&this.info.reset();let de=g.opaque,ae=g.transmissive;if(f.setupLights(),se.isArrayCamera){let Le=se.cameras;if(ae.length>0)for(let We=0,$e=Le.length;We<$e;We++){let Xe=Le[We];zd(de,ae,L,Xe)}ke&&me.render(L);for(let We=0,$e=Le.length;We<$e;We++){let Xe=Le[We];Ud(g,L,Xe,Xe.viewport)}}else ae.length>0&&zd(de,ae,L,se),ke&&me.render(L),Ud(g,L,se);_!==null&&R===0&&(ye.updateMultisampleRenderTarget(_),ye.updateRenderTargetMipmap(_)),L.isScene===!0&&L.onAfterRender(y,L,se),Ce.resetDefaultState(),M=-1,w=null,b.pop(),b.length>0?(f=b[b.length-1],ue===!0&&K.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function fa(L,se,fe,de){if(L.visible===!1)return;if(L.layers.test(se.layers)){if(L.isGroup)fe=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(se);else if(L.isLight)f.pushLight(L),L.castShadow&&f.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||D.intersectsSprite(L)){de&&xe.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Y);let We=j.update(L),$e=L.material;$e.visible&&g.push(L,We,$e,fe,xe.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||D.intersectsObject(L))){let We=j.update(L),$e=L.material;if(de&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),xe.copy(L.boundingSphere.center)):(We.boundingSphere===null&&We.computeBoundingSphere(),xe.copy(We.boundingSphere.center)),xe.applyMatrix4(L.matrixWorld).applyMatrix4(Y)),Array.isArray($e)){let Xe=We.groups;for(let et=0,it=Xe.length;et<it;et++){let Ke=Xe[et],ut=$e[Ke.materialIndex];ut&&ut.visible&&g.push(L,We,ut,fe,xe.z,Ke)}}else $e.visible&&g.push(L,We,$e,fe,xe.z,null)}}let Le=L.children;for(let We=0,$e=Le.length;We<$e;We++)fa(Le[We],se,fe,de)}function Ud(L,se,fe,de){let ae=L.opaque,Le=L.transmissive,We=L.transparent;f.setupLightsView(fe),ue===!0&&K.setGlobalState(y.clippingPlanes,fe),de&&W.viewport(C.copy(de)),ae.length>0&&Cl(ae,se,fe),Le.length>0&&Cl(Le,se,fe),We.length>0&&Cl(We,se,fe),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function zd(L,se,fe,de){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[de.id]===void 0&&(f.state.transmissionRenderTarget[de.id]=new Tt(1,1,{generateMipmaps:!0,type:Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float")?_n:Ti,minFilter:Ut,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));let Le=f.state.transmissionRenderTarget[de.id],We=de.viewport||C;Le.setSize(We.z*y.transmissionResolutionScale,We.w*y.transmissionResolutionScale);let $e=y.getRenderTarget(),Xe=y.getActiveCubeFace(),et=y.getActiveMipmapLevel();y.setRenderTarget(Le),y.getClearColor(F),G=y.getClearAlpha(),G<1&&y.setClearColor(16777215,.5),y.clear(),ke&&me.render(fe);let it=y.toneMapping;y.toneMapping=qi;let Ke=de.viewport;if(de.viewport!==void 0&&(de.viewport=void 0),f.setupLightsView(de),ue===!0&&K.setGlobalState(y.clippingPlanes,de),Cl(L,fe,de),ye.updateMultisampleRenderTarget(Le),ye.updateRenderTargetMipmap(Le),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let At=0,$t=se.length;At<$t;At++){let Nt=se[At],Ct=Nt.object,je=Nt.geometry,Ht=Nt.material,vt=Nt.group;if(Ht.side===Pt&&Ct.layers.test(de.layers)){let ai=Ht.side;Ht.side=hn,Ht.needsUpdate=!0,kd(Ct,fe,de,je,Ht,vt),Ht.side=ai,Ht.needsUpdate=!0,ut=!0}}ut===!0&&(ye.updateMultisampleRenderTarget(Le),ye.updateRenderTargetMipmap(Le))}y.setRenderTarget($e,Xe,et),y.setClearColor(F,G),Ke!==void 0&&(de.viewport=Ke),y.toneMapping=it}function Cl(L,se,fe){let de=se.isScene===!0?se.overrideMaterial:null;for(let ae=0,Le=L.length;ae<Le;ae++){let We=L[ae],$e=We.object,Xe=We.geometry,et=We.group,it=We.material;it.allowOverride===!0&&de!==null&&(it=de),$e.layers.test(fe.layers)&&kd($e,se,fe,Xe,it,et)}}function kd(L,se,fe,de,ae,Le){L.onBeforeRender(y,se,fe,de,ae,Le),L.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),ae.onBeforeRender(y,se,fe,de,L,Le),ae.transparent===!0&&ae.side===Pt&&ae.forceSinglePass===!1?(ae.side=hn,ae.needsUpdate=!0,y.renderBufferDirect(fe,se,de,ae,L,Le),ae.side=Wi,ae.needsUpdate=!0,y.renderBufferDirect(fe,se,de,ae,L,Le),ae.side=Pt):y.renderBufferDirect(fe,se,de,ae,L,Le),L.onAfterRender(y,se,fe,de,ae,Le)}function Rl(L,se,fe){se.isScene!==!0&&(se=be);let de=he.get(L),ae=f.state.lights,Le=f.state.shadowsArray,We=ae.state.version,$e=T.getParameters(L,ae.state,Le,se,fe),Xe=T.getProgramCacheKey($e),et=de.programs;de.environment=L.isMeshStandardMaterial?se.environment:null,de.fog=se.fog,de.envMap=(L.isMeshStandardMaterial?Te:ze).get(L.envMap||de.environment),de.envMapRotation=de.environment!==null&&L.envMap===null?se.environmentRotation:L.envMapRotation,et===void 0&&(L.addEventListener("dispose",ge),et=new Map,de.programs=et);let it=et.get(Xe);if(it!==void 0){if(de.currentProgram===it&&de.lightsStateVersion===We)return Od(L,$e),it}else $e.uniforms=T.getUniforms(L),L.onBeforeCompile($e,y),it=T.acquireProgram($e,Xe),et.set(Xe,it),de.uniforms=$e.uniforms;let Ke=de.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ke.clippingPlanes=K.uniform),Od(L,$e),de.needsLights=I1(L),de.lightsStateVersion=We,de.needsLights&&(Ke.ambientLightColor.value=ae.state.ambient,Ke.lightProbe.value=ae.state.probe,Ke.directionalLights.value=ae.state.directional,Ke.directionalLightShadows.value=ae.state.directionalShadow,Ke.spotLights.value=ae.state.spot,Ke.spotLightShadows.value=ae.state.spotShadow,Ke.rectAreaLights.value=ae.state.rectArea,Ke.ltc_1.value=ae.state.rectAreaLTC1,Ke.ltc_2.value=ae.state.rectAreaLTC2,Ke.pointLights.value=ae.state.point,Ke.pointLightShadows.value=ae.state.pointShadow,Ke.hemisphereLights.value=ae.state.hemi,Ke.directionalShadowMap.value=ae.state.directionalShadowMap,Ke.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,Ke.spotShadowMap.value=ae.state.spotShadowMap,Ke.spotLightMatrix.value=ae.state.spotLightMatrix,Ke.spotLightMap.value=ae.state.spotLightMap,Ke.pointShadowMap.value=ae.state.pointShadowMap,Ke.pointShadowMatrix.value=ae.state.pointShadowMatrix),de.currentProgram=it,de.uniformsList=null,it}function Bd(L){if(L.uniformsList===null){let se=L.currentProgram.getUniforms();L.uniformsList=ko.seqWithValue(se.seq,L.uniforms)}return L.uniformsList}function Od(L,se){let fe=he.get(L);fe.outputColorSpace=se.outputColorSpace,fe.batching=se.batching,fe.batchingColor=se.batchingColor,fe.instancing=se.instancing,fe.instancingColor=se.instancingColor,fe.instancingMorph=se.instancingMorph,fe.skinning=se.skinning,fe.morphTargets=se.morphTargets,fe.morphNormals=se.morphNormals,fe.morphColors=se.morphColors,fe.morphTargetsCount=se.morphTargetsCount,fe.numClippingPlanes=se.numClippingPlanes,fe.numIntersection=se.numClipIntersection,fe.vertexAlphas=se.vertexAlphas,fe.vertexTangents=se.vertexTangents,fe.toneMapping=se.toneMapping}function P1(L,se,fe,de,ae){se.isScene!==!0&&(se=be),ye.resetTextureUnits();let Le=se.fog,We=de.isMeshStandardMaterial?se.environment:null,$e=_===null?y.outputColorSpace:_.isXRRenderTarget===!0?_.texture.colorSpace:Ps,Xe=(de.isMeshStandardMaterial?Te:ze).get(de.envMap||We),et=de.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,it=!!fe.attributes.tangent&&(!!de.normalMap||de.anisotropy>0),Ke=!!fe.morphAttributes.position,ut=!!fe.morphAttributes.normal,At=!!fe.morphAttributes.color,$t=qi;de.toneMapped&&(_===null||_.isXRRenderTarget===!0)&&($t=y.toneMapping);let Nt=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,Ct=Nt!==void 0?Nt.length:0,je=he.get(de),Ht=f.state.lights;if(ue===!0&&(O===!0||L!==w)){let Bn=L===w&&de.id===M;K.setState(de,L,Bn)}let vt=!1;de.version===je.__version?(je.needsLights&&je.lightsStateVersion!==Ht.state.version||je.outputColorSpace!==$e||ae.isBatchedMesh&&je.batching===!1||!ae.isBatchedMesh&&je.batching===!0||ae.isBatchedMesh&&je.batchingColor===!0&&ae.colorTexture===null||ae.isBatchedMesh&&je.batchingColor===!1&&ae.colorTexture!==null||ae.isInstancedMesh&&je.instancing===!1||!ae.isInstancedMesh&&je.instancing===!0||ae.isSkinnedMesh&&je.skinning===!1||!ae.isSkinnedMesh&&je.skinning===!0||ae.isInstancedMesh&&je.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&je.instancingColor===!1&&ae.instanceColor!==null||ae.isInstancedMesh&&je.instancingMorph===!0&&ae.morphTexture===null||ae.isInstancedMesh&&je.instancingMorph===!1&&ae.morphTexture!==null||je.envMap!==Xe||de.fog===!0&&je.fog!==Le||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==K.numPlanes||je.numIntersection!==K.numIntersection)||je.vertexAlphas!==et||je.vertexTangents!==it||je.morphTargets!==Ke||je.morphNormals!==ut||je.morphColors!==At||je.toneMapping!==$t||je.morphTargetsCount!==Ct)&&(vt=!0):(vt=!0,je.__version=de.version);let ai=je.currentProgram;vt===!0&&(ai=Rl(de,se,ae));let io=!1,li=!1,da=!1,Wt=ai.getUniforms(),bi=je.uniforms;if(W.useProgram(ai.program)&&(io=!0,li=!0,da=!0),de.id!==M&&(M=de.id,li=!0),io||w!==L){W.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Wt.setValue(U,"projectionMatrix",L.projectionMatrix),Wt.setValue(U,"viewMatrix",L.matrixWorldInverse);let Yn=Wt.map.cameraPosition;Yn!==void 0&&Yn.setValue(U,ne.setFromMatrixPosition(L.matrixWorld)),Re.logarithmicDepthBuffer&&Wt.setValue(U,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(de.isMeshPhongMaterial||de.isMeshToonMaterial||de.isMeshLambertMaterial||de.isMeshBasicMaterial||de.isMeshStandardMaterial||de.isShaderMaterial)&&Wt.setValue(U,"isOrthographic",L.isOrthographicCamera===!0),w!==L&&(w=L,li=!0,da=!0)}if(ae.isSkinnedMesh){Wt.setOptional(U,ae,"bindMatrix"),Wt.setOptional(U,ae,"bindMatrixInverse");let Bn=ae.skeleton;Bn&&(Bn.boneTexture===null&&Bn.computeBoneTexture(),Wt.setValue(U,"boneTexture",Bn.boneTexture,ye))}ae.isBatchedMesh&&(Wt.setOptional(U,ae,"batchingTexture"),Wt.setValue(U,"batchingTexture",ae._matricesTexture,ye),Wt.setOptional(U,ae,"batchingIdTexture"),Wt.setValue(U,"batchingIdTexture",ae._indirectTexture,ye),Wt.setOptional(U,ae,"batchingColorTexture"),ae._colorsTexture!==null&&Wt.setValue(U,"batchingColorTexture",ae._colorsTexture,ye));let wi=fe.morphAttributes;if((wi.position!==void 0||wi.normal!==void 0||wi.color!==void 0)&&ee.update(ae,fe,ai),(li||je.receiveShadow!==ae.receiveShadow)&&(je.receiveShadow=ae.receiveShadow,Wt.setValue(U,"receiveShadow",ae.receiveShadow)),de.isMeshGouraudMaterial&&de.envMap!==null&&(bi.envMap.value=Xe,bi.flipEnvMap.value=Xe.isCubeTexture&&Xe.isRenderTargetTexture===!1?-1:1),de.isMeshStandardMaterial&&de.envMap===null&&se.environment!==null&&(bi.envMapIntensity.value=se.environmentIntensity),li&&(Wt.setValue(U,"toneMappingExposure",y.toneMappingExposure),je.needsLights&&L1(bi,da),Le&&de.fog===!0&&I.refreshFogUniforms(bi,Le),I.refreshMaterialUniforms(bi,de,B,$,f.state.transmissionRenderTarget[L.id]),ko.upload(U,Bd(je),bi,ye)),de.isShaderMaterial&&de.uniformsNeedUpdate===!0&&(ko.upload(U,Bd(je),bi,ye),de.uniformsNeedUpdate=!1),de.isSpriteMaterial&&Wt.setValue(U,"center",ae.center),Wt.setValue(U,"modelViewMatrix",ae.modelViewMatrix),Wt.setValue(U,"normalMatrix",ae.normalMatrix),Wt.setValue(U,"modelMatrix",ae.matrixWorld),de.isShaderMaterial||de.isRawShaderMaterial){let Bn=de.uniformsGroups;for(let Yn=0,xu=Bn.length;Yn<xu;Yn++){let gr=Bn[Yn];Oe.update(gr,ai),Oe.bind(gr,ai)}}return ai}function L1(L,se){L.ambientLightColor.needsUpdate=se,L.lightProbe.needsUpdate=se,L.directionalLights.needsUpdate=se,L.directionalLightShadows.needsUpdate=se,L.pointLights.needsUpdate=se,L.pointLightShadows.needsUpdate=se,L.spotLights.needsUpdate=se,L.spotLightShadows.needsUpdate=se,L.rectAreaLights.needsUpdate=se,L.hemisphereLights.needsUpdate=se}function I1(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return _},this.setRenderTargetTextures=function(L,se,fe){let de=he.get(L);de.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,de.__autoAllocateDepthBuffer===!1&&(de.__useRenderToTexture=!1),he.get(L.texture).__webglTexture=se,he.get(L.depthTexture).__webglTexture=de.__autoAllocateDepthBuffer?void 0:fe,de.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,se){let fe=he.get(L);fe.__webglFramebuffer=se,fe.__useDefaultFramebuffer=se===void 0};let D1=U.createFramebuffer();this.setRenderTarget=function(L,se=0,fe=0){_=L,S=se,R=fe;let de=!0,ae=null,Le=!1,We=!1;if(L){let Xe=he.get(L);if(Xe.__useDefaultFramebuffer!==void 0)W.bindFramebuffer(U.FRAMEBUFFER,null),de=!1;else if(Xe.__webglFramebuffer===void 0)ye.setupRenderTarget(L);else if(Xe.__hasExternalTextures)ye.rebindTextures(L,he.get(L.texture).__webglTexture,he.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Ke=L.depthTexture;if(Xe.__boundDepthTexture!==Ke){if(Ke!==null&&he.has(Ke)&&(L.width!==Ke.image.width||L.height!==Ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ye.setupDepthRenderbuffer(L)}}let et=L.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(We=!0);let it=he.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(it[se])?ae=it[se][fe]:ae=it[se],Le=!0):L.samples>0&&ye.useMultisampledRTT(L)===!1?ae=he.get(L).__webglMultisampledFramebuffer:Array.isArray(it)?ae=it[fe]:ae=it,C.copy(L.viewport),P.copy(L.scissor),k=L.scissorTest}else C.copy(Z).multiplyScalar(B).floor(),P.copy(ie).multiplyScalar(B).floor(),k=oe;if(fe!==0&&(ae=D1),W.bindFramebuffer(U.FRAMEBUFFER,ae)&&de&&W.drawBuffers(L,ae),W.viewport(C),W.scissor(P),W.setScissorTest(k),Le){let Xe=he.get(L.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+se,Xe.__webglTexture,fe)}else if(We){let Xe=se;for(let et=0;et<L.textures.length;et++){let it=he.get(L.textures[et]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+et,it.__webglTexture,fe,Xe)}}else if(L!==null&&fe!==0){let Xe=he.get(L.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Xe.__webglTexture,fe)}M=-1},this.readRenderTargetPixels=function(L,se,fe,de,ae,Le,We,$e=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=he.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&We!==void 0&&(Xe=Xe[We]),Xe){W.bindFramebuffer(U.FRAMEBUFFER,Xe);try{let et=L.textures[$e],it=et.format,Ke=et.type;if(!Re.textureFormatReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Re.textureTypeReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}se>=0&&se<=L.width-de&&fe>=0&&fe<=L.height-ae&&(L.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+$e),U.readPixels(se,fe,de,ae,Ie.convert(it),Ie.convert(Ke),Le))}finally{let et=_!==null?he.get(_).__webglFramebuffer:null;W.bindFramebuffer(U.FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(L,se,fe,de,ae,Le,We,$e=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=he.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&We!==void 0&&(Xe=Xe[We]),Xe)if(se>=0&&se<=L.width-de&&fe>=0&&fe<=L.height-ae){W.bindFramebuffer(U.FRAMEBUFFER,Xe);let et=L.textures[$e],it=et.format,Ke=et.type;if(!Re.textureFormatReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Re.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ut),U.bufferData(U.PIXEL_PACK_BUFFER,Le.byteLength,U.STREAM_READ),L.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+$e),U.readPixels(se,fe,de,ae,Ie.convert(it),Ie.convert(Ke),0);let At=_!==null?he.get(_).__webglFramebuffer:null;W.bindFramebuffer(U.FRAMEBUFFER,At);let $t=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await n0(U,$t,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ut),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Le),U.deleteBuffer(ut),U.deleteSync($t),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,se=null,fe=0){let de=Math.pow(2,-fe),ae=Math.floor(L.image.width*de),Le=Math.floor(L.image.height*de),We=se!==null?se.x:0,$e=se!==null?se.y:0;ye.setTexture2D(L,0),U.copyTexSubImage2D(U.TEXTURE_2D,fe,0,0,We,$e,ae,Le),W.unbindTexture()};let N1=U.createFramebuffer(),F1=U.createFramebuffer();this.copyTextureToTexture=function(L,se,fe=null,de=null,ae=0,Le=null){Le===null&&(ae!==0?(Mo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Le=ae,ae=0):Le=0);let We,$e,Xe,et,it,Ke,ut,At,$t,Nt=L.isCompressedTexture?L.mipmaps[Le]:L.image;if(fe!==null)We=fe.max.x-fe.min.x,$e=fe.max.y-fe.min.y,Xe=fe.isBox3?fe.max.z-fe.min.z:1,et=fe.min.x,it=fe.min.y,Ke=fe.isBox3?fe.min.z:0;else{let wi=Math.pow(2,-ae);We=Math.floor(Nt.width*wi),$e=Math.floor(Nt.height*wi),L.isDataArrayTexture?Xe=Nt.depth:L.isData3DTexture?Xe=Math.floor(Nt.depth*wi):Xe=1,et=0,it=0,Ke=0}de!==null?(ut=de.x,At=de.y,$t=de.z):(ut=0,At=0,$t=0);let Ct=Ie.convert(se.format),je=Ie.convert(se.type),Ht;se.isData3DTexture?(ye.setTexture3D(se,0),Ht=U.TEXTURE_3D):se.isDataArrayTexture||se.isCompressedArrayTexture?(ye.setTexture2DArray(se,0),Ht=U.TEXTURE_2D_ARRAY):(ye.setTexture2D(se,0),Ht=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,se.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,se.unpackAlignment);let vt=U.getParameter(U.UNPACK_ROW_LENGTH),ai=U.getParameter(U.UNPACK_IMAGE_HEIGHT),io=U.getParameter(U.UNPACK_SKIP_PIXELS),li=U.getParameter(U.UNPACK_SKIP_ROWS),da=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Nt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Nt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,et),U.pixelStorei(U.UNPACK_SKIP_ROWS,it),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ke);let Wt=L.isDataArrayTexture||L.isData3DTexture,bi=se.isDataArrayTexture||se.isData3DTexture;if(L.isDepthTexture){let wi=he.get(L),Bn=he.get(se),Yn=he.get(wi.__renderTarget),xu=he.get(Bn.__renderTarget);W.bindFramebuffer(U.READ_FRAMEBUFFER,Yn.__webglFramebuffer),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,xu.__webglFramebuffer);for(let gr=0;gr<Xe;gr++)Wt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,he.get(L).__webglTexture,ae,Ke+gr),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,he.get(se).__webglTexture,Le,$t+gr)),U.blitFramebuffer(et,it,We,$e,ut,At,We,$e,U.DEPTH_BUFFER_BIT,U.NEAREST);W.bindFramebuffer(U.READ_FRAMEBUFFER,null),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(ae!==0||L.isRenderTargetTexture||he.has(L)){let wi=he.get(L),Bn=he.get(se);W.bindFramebuffer(U.READ_FRAMEBUFFER,N1),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,F1);for(let Yn=0;Yn<Xe;Yn++)Wt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,wi.__webglTexture,ae,Ke+Yn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,wi.__webglTexture,ae),bi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Bn.__webglTexture,Le,$t+Yn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Bn.__webglTexture,Le),ae!==0?U.blitFramebuffer(et,it,We,$e,ut,At,We,$e,U.COLOR_BUFFER_BIT,U.NEAREST):bi?U.copyTexSubImage3D(Ht,Le,ut,At,$t+Yn,et,it,We,$e):U.copyTexSubImage2D(Ht,Le,ut,At,et,it,We,$e);W.bindFramebuffer(U.READ_FRAMEBUFFER,null),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else bi?L.isDataTexture||L.isData3DTexture?U.texSubImage3D(Ht,Le,ut,At,$t,We,$e,Xe,Ct,je,Nt.data):se.isCompressedArrayTexture?U.compressedTexSubImage3D(Ht,Le,ut,At,$t,We,$e,Xe,Ct,Nt.data):U.texSubImage3D(Ht,Le,ut,At,$t,We,$e,Xe,Ct,je,Nt):L.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Le,ut,At,We,$e,Ct,je,Nt.data):L.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Le,ut,At,Nt.width,Nt.height,Ct,Nt.data):U.texSubImage2D(U.TEXTURE_2D,Le,ut,At,We,$e,Ct,je,Nt);U.pixelStorei(U.UNPACK_ROW_LENGTH,vt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ai),U.pixelStorei(U.UNPACK_SKIP_PIXELS,io),U.pixelStorei(U.UNPACK_SKIP_ROWS,li),U.pixelStorei(U.UNPACK_SKIP_IMAGES,da),Le===0&&se.generateMipmaps&&U.generateMipmap(Ht),W.unbindTexture()},this.initRenderTarget=function(L){he.get(L).__webglFramebuffer===void 0&&ye.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?ye.setTextureCube(L,0):L.isData3DTexture?ye.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?ye.setTexture2DArray(L,0):ye.setTexture2D(L,0),W.unbindTexture()},this.resetState=function(){S=0,R=0,_=null,W.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var kf=-2.05,Fn=n=>()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};function P_(n){let t=new Uint8Array(262144);for(let s=0;s<4;s++){let r=new Float32Array(65536);for(let o=8,a=1;o<=256;o*=2,a*=.55){let h=Float32Array.from({length:o*o},()=>n()-.5);for(let l=0;l<256;l++)for(let d=0;d<256;d++){let u=d*o/256,m=l*o/256,c=u|0,v=m|0,p=u-c,g=m-v;p=p*p*(3-2*p),g=g*g*(3-2*g);let f=(x,b)=>h[b%o*o+x%o];r[l*256+d]+=a*((1-g)*((1-p)*f(c,v)+p*f(c+1,v))+g*((1-p)*f(c,v+1)+p*f(c+1,v+1)))}}for(let o=0;o<r.length;o++)t[4*o+s]=Math.max(0,Math.min(255,128+r[o]*170))}let i=new Si(t,256,256);return i.wrapS=i.wrapT=Tn,i.generateMipmaps=!0,i.minFilter=Ut,i.magFilter=Et,i.needsUpdate=!0,i}function L_(n){let t=new To(Uint8Array.from({length:32768},()=>n()*256),32,32,32);return t.format=Fo,t.type=Ti,t.minFilter=t.magFilter=Et,t.wrapS=t.wrapT=t.wrapR=Tn,t.unpackAlignment=1,t.needsUpdate=!0,t}var Vo=14,Oo=3.2,Bf=.75,Us=(n,e,t)=>new X(n,e,t),_e={uTime:{value:0},uMir:{value:0},uSun:{value:Us(.2,1,.1).normalize()},uSunAir:{value:Us(.2,1,.1).normalize()},uSunCol:{value:Us(3,2.85,2.5)},uSkyCol:{value:Us(.8,.95,1.05)},uKd:{value:Us(.27,.405,.98)},uC:{value:Us(.31,.437,1)},uScat:{value:Us(.0066,.0064,.0056)},tCau:{value:null},tMask:{value:null},tNoise:{value:P_(Fn(7))},tVol:{value:L_(Fn(12))},uMaskC:{value:new Ne(0,-3.5)},uOcc:{value:Array.from({length:10},()=>new _t(0,50,0,.1))},uIce:{value:0},uSnow:{value:0},uPass:{value:1},uPads:{value:1},uPadAge:{value:0},uPadLight:{value:1},uWeed:{value:1},uWeedAge:{value:0},uFloat:{value:0},uLitter:{value:.2},uTree:{value:Us(.035,.07,.022)},uLeaves:{value:1},uCloud:{value:0},uNight:{value:0},uRain:{value:0},uSnowfall:{value:0},uWind:{value:.2},uWave:{value:1},uDrift:{value:new Ne},uNest:{value:Us(0,0,0)},uPx:{value:.0014},uBloom:{value:0},uCamY:{value:-1.1},uRip:{value:Array.from({length:8},()=>new _t(0,0,-99,0))}},bt=`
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
`,k0=`
vec3 dry(vec3 p,vec3 N,vec3 V,vec3 alb,float gl,float sil,vec3 tr,float ao){
  float nl=dot(N,uSunAir),nv=max(dot(N,V),0.);
  vec3 up=uSkyCol*1.45,dn=(uSkyCol*.42+uSunCol*.05)*vec3(.40,.42,.28),E=mix(dn,up,smoothstep(-1.,1.,N.y))*ao;
  vec3 c=alb*(uSunCol*max(nl,0.)*.9+E)+tr*(uSunCol*max(-nl,0.)*.8+up*.4*ao);
  float fr=.04+.96*pow(1.-nv,5.),pw=mix(14.,220.,gl);vec3 H=normalize(uSunAir+V),R=reflect(-V,N);
  c+=uSunCol*pow(max(dot(N,H),0.),pw)*(pw+8.)/25.*fr*gl;
  vec3 env=mix(dn*.8,uSkyCol*mix(1.5,.9,R.y),smoothstep(-.08,.25,R.y));c+=env*fr*gl*.7;
  return mix(c,env*mix(vec3(1.),alb*2.,.6),sil*.6);
}`,I_=(n,e,t)=>n.replace(/void\s+main\s*\(\s*\)/,"void draw()")+`
void main(){draw();`+(t?"uvec4 b=floatBitsToUint(gl_FragColor)&0x7f800000u;if(b.x==0x7f800000u||b.y==0x7f800000u||b.z==0x7f800000u||b.w==0x7f800000u)discard;":"")+`gl_FragColor=min(max(gl_FragColor,0.),vec4(vec3(${e.toFixed(1)}),1.))*float(dot(gl_FragColor.rgb,vec3(1.))<1e4);}`,Xt=class extends Rt{constructor({top:e=90,exact:t=!1,...i}={}){super(i.fragmentShader?{...i,fragmentShader:I_(i.fragmentShader,e,t)}:void 0)}},B0=[];{let n=Fn(41);for(let[e,t,i]of[[2,1,.009],[3,-1,.011],[4,3,.013],[6,1,.017],[7,-4,.018],[9,3,.021],[8,8,.017],[12,-2,.02],[11,7,.018],[15,4,.017],[14,-9,.015],[18,3,.013],[-5,9,.012],[4,13,.012],[-3,-7,.008]]){let s=2*Math.PI*Math.hypot(e,t)/Oo;B0.push({kx:2*Math.PI*e/Oo,ky:2*Math.PI*t/Oo,a:i/s,w:Math.sqrt(9.81*s+73e-6*s**3),p:n()*6.28})}}var D_=`
uniform float uWave;
vec3 wave(vec2 p,float t){ // height, slope x, slope z
  vec3 r=vec3(0.);float a;
  ${B0.map(n=>`a=dot(p,vec2(${n.kx.toFixed(5)},${n.ky.toFixed(5)}))-${n.w.toFixed(5)}*t+${n.p.toFixed(4)};r+=vec3(${n.a.toFixed(6)}*sin(a),vec2(${(n.a*n.kx).toFixed(6)},${(n.a*n.ky).toFixed(6)})*cos(a));`).join(`
  `)}
  return r*uWave;
}`,Mh=class{constructor(e=512,t=220){this.rt=new Tt(e,e,{type:_n,format:sn,depthBuffer:!1,generateMipmaps:!0,minFilter:Ut,magFilter:Et,wrapS:Tn,wrapT:Tn}),_e.tCau.value=this.rt.texture;let i=new Jt(1.24,1.24,t,t);this.scene=new cn,this.cam=new yn(-.5,.5,.5,-.5,-1,1);let s=new Ue(i,new Rt({uniforms:{uTime:_e.uTime,uWave:_e.uWave},depthTest:!1,depthWrite:!1,blending:hs,blendSrc:Fs,blendDst:Fs,vertexShader:`uniform float uTime;varying vec2 a,b;${D_}
        void main(){vec2 q=position.xy*${Oo.toFixed(1)};vec3 w=wave(q,uTime*${Bf.toFixed(2)});
        vec2 off=w.yz*.25*1.25*1.9;a=q;b=q+off;gl_Position=vec4(b/${Oo.toFixed(1)}*2.,0.,1.);}`,fragmentShader:"varying vec2 a,b;void main(){float A=length(cross(vec3(dFdx(a),0.),vec3(dFdy(a),0.))),B=length(cross(vec3(dFdx(b),0.),vec3(dFdy(b),0.)));gl_FragColor=vec4(vec3(clamp(A/max(B,1e-9),0.,9.)),1.);}"}));s.frustumCulled=!1,this.scene.add(s)}render(e){e.setRenderTarget(this.rt),e.setClearColor(0,1),e.clear(),e.render(this.scene,this.cam),e.setRenderTarget(null)}},rn=(n,e,t=1)=>{let i=_e.uRip.value;i.unshift(i.pop()),i[0].set(n,e,_e.uTime.value,t)};var{sin:Eh,cos:Ch,sqrt:Go,exp:Vf,PI:Ai,max:Gf,min:Sh}=Math,H0=Ai/180,zs=(n,e,t)=>(n=Gf(0,Sh(1,(n-e)/(t-e))),n*n*(3-2*n)),kr=16,ks=[],Of=Fn(52);for(let n=0;n<kr;n++){let e=2.5*.835**n*(.95+.1*Of()),t=2*Ai/e,i=[.16,-.34,.42,-.12,.58,-.5,.22,-.78,.7,-.3,.95,-.62,.1,1.1,-.95,.45][n]+.08*(Of()-.5);ks.push({x:t*Ch(i),y:t*Eh(i),k:t,w:Go(9.81*t+73e-6*t**3),p:2*Ai*Of()})}var W0=Array.from({length:4},()=>new _t),q0=Array.from({length:4},()=>new _t),X0=(n,e,t)=>n[e>>2].setComponent(e&3,t);Object.assign(_e,{uGlass:{value:0},uDir:{value:new Ne(1,0)},uAmp:{value:W0},uPhase:{value:q0},uCrest:{value:0},uBlow:{value:0},tRip:{value:null},uSea:{value:new _t(0,0,1,1)}});var O0=n=>Array.from({length:4},(e,t)=>n(t,`vec4(${[0,1,2,3].map(i=>ks[t*4+i].x.toFixed(4))})`,`vec4(${[0,1,2,3].map(i=>ks[t*4+i].y.toFixed(4))})`)).join(`
  `),Ei=`
uniform vec4 uAmp[4],uPhase[4];uniform float uCrest;
vec2 along(vec2 q){return vec2(dot(q,uDir),uDir.x*q.y-uDir.y*q.x);}
vec2 back(vec2 s){return uDir*s.x+vec2(-uDir.y,uDir.x)*s.y;}
vec3 tops(vec3 r){r.yz*=1.+2.*uCrest*r.x;r.x+=uCrest*r.x*r.x;return vec3(r.x,back(r.yz));} // the crests are sharper than the troughs
vec3 wave(vec2 p){ // height, slope x, slope z
  vec2 q=along(p);vec3 r=vec3(0.);vec4 X,Y,g,c;
  ${O0((n,e,t)=>`X=${e};Y=${t};g=X*q.x+Y*q.y-uPhase[${n}];c=uAmp[${n}]*cos(g);r+=vec3(dot(uAmp[${n}],sin(g)),dot(c,X),dot(c,Y));`)}
  return tops(r);
}
// The same for one point of a picture that covers the size "u" and "v" on the water. A wave that is too small for this point would only flicker: it is left out, and its slope goes into "lost".
vec3 waves(vec2 p,vec2 u,vec2 v,out float lost){
  vec2 q=along(p),a=along(u),b=along(v);vec3 r=vec3(0.);lost=0.;vec4 X,Y,A,g,c;
  ${O0((n,e,t)=>`X=${e};Y=${t};g=X*a.x+Y*a.y;c=X*b.x+Y*b.y;A=uAmp[${n}]*exp(-.17*(g*g+c*c));lost+=.5*dot(uAmp[${n}]*uAmp[${n}]-A*A,X*X+Y*Y);g=X*q.x+Y*q.y-uPhase[${n}];c=A*cos(g);r+=vec3(dot(A,sin(g)),dot(c,X),dot(c,Y));`)}
  return tops(r);
}`,Y0=new Float32Array(kr),V0=new Float32Array(kr),$0=new Float32Array(kr),Lt={crest:0,sea:[0,0,1,1],angle:null,speed:0,level:1,turn:!1},cr=(n,e)=>{let t=_e.uDir.value,i=n*t.x+e*t.y,s=t.x*e-t.y*n,r=0;for(let o=0;o<kr;o++)r+=Y0[o]*Eh(ks[o].x*i+ks[o].y*s-$0[o]);return r+Lt.crest*r*r},rl={high:1,pace:Bf,ripples:.6,gusts:.2};function N_(n,e){let t=Ch((e-228)*H0),i=.25+.75*zs(t,-.4,.85),s=n/3.6,r=Sh(.095,.0068*s*i*zs(s,.4,3.6))*rl.high,o=.4+17*r,a=2*Ai/o,h=.68*s*(.45+.55*i),l=0,d=ks.map(p=>{let g=(a/p.k)**2,f=g*Vf(-1.25*g)*Sh(1,(p.k/a)**-.6);return l+=f,f}),u=r/4*Go(2/Gf(l,1e-6)),m=1-zs(r,.01,.035),c=0;return{a:ks.map((p,g)=>{let f=u*Go(d[g])+.0045*m*zs(p.k,2.6,4.5)*zs(p.k,22,7)/p.k;return c+=(f*p.k)**2/2,f}),high:r,slope:Go(c),crest:a*zs(r,.012,.05)*.8,rip:.19*zs(h,.9,5.5),bare:.66-.5*zs(h,.8,4.2),lee:.3+.7*zs(t,-.4,.6),gust:s*rl.gusts}}function Z0(n,e,t,i=!1){let s=N_(e,t),r=(t-58)*H0,o=i||(i=Lt.angle===null)?1:1-Vf(-n/3.5),a=i?0:((r-Lt.angle)%(2*Ai)+3*Ai)%(2*Ai)-Ai;Math.abs(a)>1&&(Lt.turn=!0),(i||Lt.turn&&Lt.level<.06)&&(Lt.angle=r,Lt.turn=!1,a=0),Lt.angle+=Gf(-n*.03,Sh(n*.03,a)),_e.uDir.value.set(Eh(Lt.angle),-Ch(Lt.angle)),Lt.level=i?1:Lt.level+((Lt.turn?0:1)-Lt.level)*(1-Vf(-n/(Lt.turn?1.2:2.5)));for(let h=0;h<kr;h++)X0(W0,h,Y0[h]=Lt.level*(V0[h]+=(s.a[h]-V0[h])*o));return _e.uCrest.value=Lt.crest+=(s.crest-Lt.crest)*o,[s.slope,s.rip,s.bare,s.lee].forEach((h,l)=>{Lt.sea[l]+=(h-Lt.sea[l])*o,_e.uSea.value.setComponent(l,Lt.sea[l]*(l<2?Lt.level:1))}),Lt.speed+=(s.gust-Lt.speed)*o,_e.uBlow.value=(_e.uBlow.value+Lt.speed*n)%80,Lt.level}var G0=40,J0=40;function K0(n){G0+=n*rl.pace,J0+=n*rl.pace*rl.ripples;for(let e=0;e<kr;e++)X0(q0,e,$0[e]=(ks[e].w*G0-ks[e].p)%(2*Ai))}var Th=.56,Ah=class{constructor(e=256){this.rt=new Tt(e,e,{type:_n,format:sn,depthBuffer:!1,generateMipmaps:!0,minFilter:Ut,magFilter:Et,wrapS:Tn,wrapT:Tn,anisotropy:8}),_e.tRip.value=this.rt.texture;let t=Fn(77),i=[];for(;i.length<24;){let a=3.6*7.2**t(),h=(t()+t()+t()-1.5)*1.5,l=Math.round(a*Ch(h)),d=Math.round(a*Eh(h));if(l>0&&!i.some(u=>u.x===l&&u.y===d)){let u=2*Ai*Math.hypot(l,d)/Th;i.push({x:l,y:d,k:u,w:Go(9.81*u+73e-6*u**3),p:2*Ai*t()})}}this.list=i,this.ph=Array.from({length:6},()=>new _t);let s=0;for(let a of i)s+=(a.a=(a.k*Th)**-.4)**2;s=Go(2/s),this.scene=new cn,this.cam=new yn(-1,1,1,-1,0,1);let r=new Qe;r.setAttribute("position",new Fe([-1,-1,0,3,-1,0,-1,3,0],3));let o=new Ue(r,new Rt({uniforms:{uP:{value:this.ph}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=(position.xy*.5+.5)*6.2831853;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform vec4 uP[6];void main(){vec2 s=vec2(0.);${i.map((a,h)=>{let l=Math.hypot(a.x,a.y);return`s+=vec2(${(a.x/l*a.a*s).toFixed(5)},${(a.y/l*a.a*s).toFixed(5)})*cos(dot(u,vec2(${a.x}.,${a.y}.))-uP[${h>>2}].${"xyzw"[h&3]});`}).join("")}gl_FragColor=vec4(s,dot(s,s),1.);}`}));o.frustumCulled=!1,this.scene.add(o)}render(e){_e.uIce.value>.5||_e.uSea.value.y<.002||(this.list.forEach((t,i)=>this.ph[i>>2].setComponent(i&3,(t.w*J0-t.p)%(2*Ai))),e.setRenderTarget(this.rt),e.render(this.scene,this.cam),e.setRenderTarget(null))}},Rh=`
uniform sampler2D tRip;uniform vec4 uSea;uniform float uBlow;
// Gusts: patches of ripples that run over the water with the wind.
float gust(vec2 b){vec2 g=vec2(b.x-uBlow,b.y*1.6);float n=.68*texture2D(tNoise,g*.0125).r+.32*texture2D(tNoise,g*.05+.37).g;return smoothstep(uSea.z-.12,uSea.z+.12,n);}
vec2 ripple(vec2 b){return .78*texture2D(tRip,b/${Th.toFixed(1)}).xy+.62*(texture2D(tRip,mat2(.921,.389,-.389,.921)*b/${(Th*2.27).toFixed(3)}).xy*mat2(.921,.389,-.389,.921));}`;var ol=43.98,Wf=-69.62,En=Math.PI/180,{sin:on,cos:dn,PI:em,max:Jn,min:Lh,abs:MS,exp:j0,pow:F_}=Math,gi=Gn.smoothstep,qf=Gn.lerp,al=Gn.clamp,U_=15*6e4,z_=(n,e)=>{for(let t=1;t<n.length;t++)if(e<=n[t][0]){let[i,s]=n[t-1],[r,o]=n[t],a=(e-i)/(r-i);return Array.isArray(s)?s.map((h,l)=>qf(h,o[l],a)):qf(s,o,a)}return n.at(-1)[1]},k_={pads:[[0,0],[118,0],[135,.34],[150,.66],[170,1],[235,1],[262,.8],[285,.5],[305,.12],[320,0],[366,0]],padAge:[[0,-1],[140,-1],[156,-.4],[172,0],[235,.1],[270,.7],[292,1],[366,1]],weed:[[0,.2],[100,.14],[140,.46],[170,.9],[190,1],[250,1],[285,.7],[315,.34],[340,.24],[366,.2]],weedAge:[[0,1],[95,.8],[115,0],[245,0],[292,.9],[320,1],[366,1]],floating:[[0,0],[262,0],[275,.4],[288,1],[305,.8],[325,.15],[340,0],[366,0]],litter:[[0,.8],[100,.6],[180,.2],[262,.2],[290,.8],[310,1],[366,.8]],tree:[[0,[.06,.05,.044]],[122,[.065,.055,.042]],[136,[.095,.13,.035]],[160,[.04,.08,.024]],[255,[.045,.075,.022]],[276,[.24,.13,.022]],[288,[.33,.105,.018]],[305,[.14,.075,.03]],[318,[.06,.05,.044]],[366,[.06,.05,.044]]],leaves:[[0,.25],[122,.3],[145,.85],[160,1],[280,1],[300,.6],[318,.25],[366,.25]],murk:[[0,.88],[80,.95],[105,1.08],[150,1.02],[190,1],[260,.97],[320,.9],[366,.88]],growth:[[0,1.8],[150,1.9],[166,.8],[184,1],[244,1.45],[285,1.7],[366,1.8]]},Vr={spring:{name:"Spring",doy:144,water:16,air:15},summer:{name:"Summer",doy:184,water:24,air:24},autumn:{name:"Autumn",doy:285,water:13,air:11},openwinter:{name:"Winter without ice",doy:350,water:3,air:0},winter:{name:"Winter with ice",doy:24,water:2,air:-6,ice:.28,snow:.55}},Bs={cloud:.06,rain:0,snow:0,wind:.2,fog:0,storm:0},ps={sun:{name:"Sun",...Bs},partly:{name:"Sun and clouds",...Bs,cloud:.5,wind:.35},clouds:{name:"Clouds",...Bs,cloud:1,wind:.3},rain:{name:"Rain",...Bs,cloud:1,rain:.6,wind:.42},storm:{name:"Thunderstorm",...Bs,cloud:1,rain:1,wind:.95,storm:1,warm:!0},wind:{name:"Wind",...Bs,cloud:.3,wind:1},fog:{name:"Fog",...Bs,cloud:.9,fog:1,wind:.04},snow:{name:"Snow",...Bs,cloud:1,snow:.8,wind:.3,cold:!0}},B_=new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric"});function Os(n=Date.now()){let e={};for(let{type:i,value:s}of B_.formatToParts(n))e[i]=+s;let t=Date.UTC(e.year,e.month-1,e.day,e.hour,e.minute,e.second);return{...e,h:e.hour+e.minute/60+e.second/3600,doy:Math.round((Date.UTC(e.year,e.month-1,e.day)-Date.UTC(e.year,0,1))/864e5)+1,offset:Math.round((t-n)/36e5*4)/4}}var Xf=(n,e,t)=>{let i=Date.UTC(n,0,e)+t*36e5+162e5;return i-4.5*36e5-Os(i).offset*36e5};function O_(n){let e=n/864e5-10957.5,t=23.439*En,i=(18.697374558+24.06570982441908*e)*15*En,s=(357.528+.9856003*e)*En,r=(280.46+.9856474*e)*En+(1.915*on(s)+.02*on(2*s))*En,o=(134.963+13.064993*e)*En,a=(93.272+13.22935*e)*En,h=(218.316+13.176396*e)*En+6.289*En*on(o),l=5.128*En*on(a),d=(u,m)=>{let c=Math.asin(on(m)*dn(t)+dn(m)*on(t)*on(u)),v=Math.atan2(on(u)*dn(t)-Math.tan(m)*on(t),dn(u)),p=i+Wf*En-v;return{alt:Math.asin(on(ol*En)*on(c)+dn(ol*En)*dn(c)*dn(p)),az:Math.atan2(on(p),dn(p)*on(ol*En)-Math.tan(c)*dn(ol*En))}};return{sun:d(r,0),moon:{...d(h,l),lit:(1-dn(h-r)*dn(l))/2},lst:i+Wf*En}}function Dh(n,e,t){let i=Jn(1,n.slice(0,7).reduce((h,l)=>h+l.t,0)/7+2),s=t||0,r=0,o=0,a=0;for(let{t:h,snowfall:l=0,rain:d=0,doy:u}of n){let m=dn((u-172)/365*2*em),c=h+3+2*m;if(s>0){let v=l/100;o+=v*.1,r=o>0?Jn(r*.93+v,o/.45):0;let p=Lh(o,Jn(0,h)*.003+(h>1?d*3e-4:0));if(o>0&&(r*=1-p/o),o-=p,o<.001&&(o=r=0),h<-.5){let f=Jn(0,o-.083*s);if(f>0){let x=Lh(f,.03);s+=x,o-=x*.3,r=Jn(0,r-x)}s+=-(h+.5)*86400*2.2/(306e6*(s+.08+5*r))}let g=o<.004?1:.25;s-=Jn(0,h+2*(1+m)*g)*.005*g,i=1.5,s<=0&&(s=r=o=0,i=.8)}else i+=(c-i)/(i<4&&c<i?3.5:6),i<0&&(i=1,s=.012);e?.(a++,i,s,r)}return{water:i,ice:s,snow:r}}var Hf=n=>({t:7.7+12.8*dn((n-206)/365*2*em),doy:n,snowfall:0});async function V_(){let n=`https://api.open-meteo.com/v1/forecast?latitude=${ol}&longitude=${Wf}&current=temperature_2m,weather_code,cloud_cover,precipitation,snow_depth,wind_speed_10m,wind_direction_10m&daily=temperature_2m_mean,snowfall_sum,precipitation_sum${document.documentElement.dataset.idea==="days"?",temperature_2m_max,temperature_2m_min,weather_code,cloud_cover_mean,wind_speed_10m_max":""}&past_days=90&forecast_days=1&timezone=America%2FNew_York`,e=await fetch(n,{signal:AbortSignal.timeout(15e3),referrerPolicy:"no-referrer"});if(!e.ok)throw new Error("weather "+e.status);let{current:t,daily:i}=await e.json(),s=t.weather_code,r=i.time.map((c,v)=>({t:i.temperature_2m_mean[v],snowfall:i.snowfall_sum[v]||0,rain:i.precipitation_sum[v]||0,doy:Math.round((Date.parse(c)-Date.parse(c.slice(0,4)+"-01-01"))/864e5)+1})).filter(c=>Number.isFinite(c.t)),o=s>=71&&s<=77||s===85||s===86,a=s>=95,h=a||s>=51&&s<=67||s>=80&&s<=82,l=s===45||s===48,d=[65,67,82,97,99].includes(s)?1:[63,66,81,95,96].includes(s)?.65:s>=51&&s<=57?.2:.4,u={cloud:al(t.cloud_cover/100,0,1),rain:h?d:0,snow:o?al(.35+t.precipitation*.4,.35,1):0,wind:al(t.wind_speed_10m/40,.04,1),kmh:t.wind_speed_10m,from:t.wind_direction_10m,fog:l?1:0,storm:a?1:0},m=a?"thunderstorm":o?"snow":l?"fog":h?d<.3?"light rain":"rain":u.cloud>.85?"cloudy":u.cloud>.3?"sun and clouds":"clear";return{wx:u,name:m,air:t.temperature_2m,...Dh(r.slice(0,-1)),snowOnIce:t.snow_depth||0,daily:i}}var Br=new X,Or=58*En,Ph=(n,e)=>{let t=Jn(n,.05),i=e-Or;Br.set(on(i)*dn(t),on(t),-dn(i)*dn(t)),_e.uSunAir.value.copy(Br),_e.uSun.value.set(Br.x/1.333,Math.sqrt(1-(1-Br.y**2)/1.777),Br.z/1.333).normalize()},Q0=n=>n.x*.3+n.y*.6+n.z*.1,Ih=class{constructor(e,t){let i=(r,o)=>e.has(r)?o?o[e.get(r)]?e.get(r):"now":+e.get(r):"now",s=e.has("manual");this.season=i("season",Vr),this.weather=i("weather",ps),this.hour=i("hour"),s&&!e.has("real")&&(this.season==="now"&&(this.season="summer"),this.weather==="now"&&(this.weather="sun"),this.hour==="now"&&(this.hour=18.4)),this.onSeason=t,this.live=null,this.failed=!1,this.w={...Bs},this.t=0,this.flash=0,this.nextFlash=6,this.quiet=matchMedia("(prefers-reduced-motion: reduce)").matches,this.base={kd:_e.uKd.value.clone(),c:_e.uC.value.clone()},this.year(),Object.assign(this.w,this.sky()),(!s||e.has("real"))&&(this.loaded=this.load(),setInterval(()=>this.load(),U_))}async load(){try{this.live=await V_(),this.failed=!1}catch{this.failed=!this.live}this.season==="now"&&this.year(),this.onChange?.()}year(){let e=Vr[this.season],t=this.past||Os(),i=e?e.doy:t.doy,s=i+(this.past?.frac||0),r=e?{water:e.water,ice:e.ice||0,snow:e.snow||0,air:e.air}:this.past?.env||null;if(!r){let h=this.live||{...Dh(Array.from({length:120},(l,d)=>Hf(i-119+d))),air:Hf(i).t,snowOnIce:.1};r={water:h.water,ice:h.ice,air:h.air,snow:h.ice>0?al(Jn(h.snow,h.snowOnIce)/.12,0,.9):0}}let o=Object.fromEntries(Object.entries(k_).map(([h,l])=>[h,z_(l,s)])),a=this.env;this.env={...r,...o,doy:i,iced:r.ice>.01},_e.uIce.value=this.env.iced?1:0,_e.uSnow.value=r.snow,_e.uPads.value=o.pads,_e.uPadAge.value=o.padAge,_e.uWeed.value=o.weed,_e.uWeedAge.value=o.weedAge,_e.uFloat.value=o.floating*(this.env.iced?0:1),_e.uLitter.value=o.litter,_e.uTree.value.set(...o.tree),_e.uLeaves.value=o.leaves,(!a||a.doy!==i||a.iced!==this.env.iced)&&this.onSeason?.(this.env,!!a&&this.season==="now"&&this.was==="now"),this.was=this.season}given(){return this.weather==="now"?this.past?.wx||this.live?.wx||ps.partly:ps[this.weather]}sky(){let e=this.given(),t=this.env.air<2.5,i={cloud:e.cloud,rain:e.rain,snow:e.snow,wind:e.wind,fog:e.fog,storm:e.storm};return i.snow&&!t&&this.season!=="now"&&(i.rain=Jn(i.rain,i.snow*.6),i.snow=0),i}set(e,t){this[e]=t,e==="season"&&(this.year(),ps[this.weather]&&!this.allowed(this.weather)&&(this.weather="clouds")),this.onChange?.()}allowed(e){let t=ps[e],i=Hf(this.env.doy).t;return!(t.cold&&Lh(this.env.air,i)>4)&&!(t.warm&&Jn(this.env.air,i)<5)}get h(){return this.hour==="now"?Os().h:this.hour}step(e){let t=this.given();this.level=Z0(e,this.env.iced?0:t.kmh??t.wind*40,t.from??225,e>.4),_e.uDrift.value.addScaledVector(_e.uDir.value,e*(.08+this.w.wind)),this.t+=e;let i=this.sky(),s=1-j0(-e/1.1);for(let r in i)this.w[r]+=(i[r]-this.w[r])*s;return this.nextFlash-=e,this.nextFlash<0&&(this.nextFlash=9+18*Math.random(),this.w.storm>.6&&!this.quiet&&(this.flash=1)),this.flash*=j0(-e/.22),this.light()}light(){let{w:e,env:t,t:i}=this,s=this.past||Os(),r=!this.past&&this.season==="now"&&this.hour==="now",o=r?Date.now():Xf(s.year,t.doy,this.h),a=O_(o),{alt:h,az:l}=a.sun;this.alt=h,this.moon=a.moon,this.lst=a.lst,(this.sunDir??(this.sunDir=new X)).set(on(l-Or)*dn(h),on(h),-dn(l-Or)*dn(h));let d=gi(h,-.035,.42),u=gi(h,-.17,.2),m=1-gi(h,.02,.5),c=.5+.3*on(i*.071)+.17*on(i*.163+2)+.08*on(i*.39+1),v=al(Jn(gi(e.cloud-c,-.1,.14),gi(e.cloud,.82,1)),0,1),p=Jn(v,e.fog),g=1-.975*p,f=(1-.26*e.rain)*(1-.28*e.storm)*(1-.22*e.snow);Ph(h,l),_e.uSunCol.value.set(3.1,2.95-1.15*m,2.6-1.9*m).multiplyScalar(d*g);let x=_e.uSkyCol.value.set(.72+.1*m,.88-.08*m,1.02-.1*m).multiplyScalar(u*(.35+.65*d));Br.set(.95,.96,.95).multiplyScalar(u*(.3+.75*d)),x.lerp(Br,.9*p).multiplyScalar(f);let b=a.moon,y=this.season!=="now",A=y?.95:b.lit,S=y?1:gi(b.alt,-.04,.35),R=gi(1-u,.5,1)*S*A**1.4;u<.5&&(y?this.low?Ph(...this.low):Ph(.95,Or+.55):Ph(b.alt,b.az),_e.uSunCol.value.set(.125,.135,.145).multiplyScalar(R*g));let _=(1-u)*(.03+S*A**1.4*.04*(1-.35*e.cloud));x.x+=_*.82,x.y+=_,x.z+=_*1.2,x.addScalar(this.flash*.55*(1-.5*gi(u,0,1)));let M=t.iced?qf(.62,.1,gi(t.snow,0,.95)):1;_e.uPass.value=M,x.multiplyScalar(M),_e.uCloud.value=Jn(e.cloud*.55,p),_e.uRain.value=t.iced?0:e.rain,_e.uSnowfall.value=t.iced?0:e.snow,_e.uWind.value=t.iced?0:e.wind,_e.uWave.value=t.iced?0:(.3+2*e.wind**1.25)*(this.level??1);let w=t.murk*(1+.16*e.rain*e.rain);_e.uKd.value.copy(this.base.kd).multiplyScalar(w),_e.uC.value.copy(this.base.c).multiplyScalar(w),this.dim=_e.uNight.value=1-u;let C=Q0(_e.uSkyCol.value)*1.9+Q0(_e.uSunCol.value)*(t.iced?.55:1),P=gi(_e.uSun.value.z,-.25,.3)*d*g;return this.exposure=Lh(40,2.75*F_(4.6/Jn(C,.001),.55)*(1+1.5*this.dim)*(t.iced?1.25:1))*(1+.4*P)*(1+.15*this.flash),this.night=1-u,_e.uBloom.value=gi(this.h,6.5,9)*(1-gi(this.h,14.5,17))*(1-.8*gi(e.rain,.2,.8)),{...t,...e,day:u,s:d*g,dark:1-u*(.3+.7*d)*(1-.3*p)*(.45+.55*M)}}};function tm(n,e){let t=new Qe,i=[],s=[],r=96,o=180,a=2*Math.PI/o;for(let l=0;l<=r;l++){let d=l?.16*300**((l-1)/(r-1)):0;for(let u=0;u<=o;u++)if(i.push(Math.sin(u*a)*d,0,-Math.cos(u*a)*d),l<r&&u<o){let m=l*(o+1)+u,c=m+o+1;s.push(m,c,m+1,m+1,c,c+1)}}t.setAttribute("position",new Fe(i,3)),t.setIndex(s);let h=new Ue(t,new Xt({uniforms:{..._e,tMir:{value:n},uMirM:{value:e}},side:Pt,vertexShader:bt+Ei+"uniform float uGlass;varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;if(uIce<.5)vW.y+=wave(vW.xz).x*smoothstep(26.,6.,length(vW.xz));if(-(viewMatrix*vec4(vW,1.)).z<uGlass)vW.y=3.;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fragmentShader:bt+Ei+Rh+`
      varying vec3 vW;uniform sampler2D tMir;uniform mat4 uMirM;uniform vec4 uRip[8];
      vec3 sky(vec3 d){
        float e=d.y;
        vec3 c=mix(vec3(1.12,1.12,1.05),vec3(.34,.60,1.),smoothstep(.0,.9,e))*uSkyCol*1.55;
        float mu=max(dot(d,uSunAir),0.);
        c+=uSunCol*(.35*pow(mu,10.)+1.1*pow(mu,90.)+26.*smoothstep(.9994,.9999,mu));
        float cl=texture2D(tNoise,d.xz/(d.y+.25)*.11-uDrift*.0010).r;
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
      }`}));return h.frustumCulled=!1,h.renderOrder=-1,h}function nm(){let n=new Ue(new os(60,60,60),new Xt({uniforms:_e,side:hn,depthWrite:!1,vertexShader:"varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fragmentShader:bt+"varying vec3 vW;void main(){vec3 d=normalize(vW-cameraPosition);d.y=min(d.y,.55);gl_FragColor=vec4(far(cameraPosition,d),1.);}"}));return n.frustumCulled=!1,n.renderOrder=-10,n}var{exp:RS,floor:im}=Math,Yf=(n,e,t)=>n+(e-n)*t,$f=Gn.smoothstep,G_=Fn(99),H_=Float32Array.from({length:4096},()=>G_()),Ci=(n,e)=>{let t=im(n),i=im(e),s=n-t,r=e-i;s=s*s*(3-2*s),r=r*r*(3-2*r);let o=(a,h)=>H_[((h&63)<<6)+(a&63)];return Yf(Yf(o(t,i),o(t+1,i),s),Yf(o(t,i+1),o(t+1,i+1),s),r)},rt=(n,e)=>{let t=$f(-e,2,9),i=kf-.95*t+.16*$f(-n,1.2,4)+.1*$f(n,2.2,5);return i+=.2*(Ci(n*.55+9,e*.55)-.5)+.085*(Ci(n*1.9,e*1.9+5)-.5)+.02*(Ci(n*7,e*7)-.5),i},Yt={a:new X(.05,-2.02,-3.55),b:new X(3.35,.12,-2.15),r:.125},Gr=[[-2.15,-3.55,.52,.8],[-1.42,-3.95,.3,.7],[1.05,-1.92,.15,.62],[-.62,-4.9,.36,.6]];function Ye({v:n="",vd:e="",f:t="",fd:i="",post:s="",uniforms:r={},side:o=Pt,transparent:a=!1,a2c:h=!1,depthWrite:l=!0,solid:d=!1,bulk:u=!1,...m}){return new Xt({top:12,uniforms:{..._e,...r},side:o,transparent:a,alphaToCoverage:h,depthWrite:l,...m,vertexShader:bt+`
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
        {${n}}
        vW=P;vN=N;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
      }`,fragmentShader:bt+k0+`
      varying vec3 vW,vN,vL;varying vec2 vUv;varying vec4 vX;
      ${i}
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
}`,vi=(n,e,t,i=[0,1])=>{let s=new fi(n,e,t.length),r=new Zt;return t.forEach((o,a)=>{r.position.set(...o.p),r.rotation.set(...o.r||[0,0,0],"YXZ"),r.scale.set(...Array.isArray(o.s)?o.s:[o.s??1,o.s??1,o.s??1]),r.updateMatrix(),s.setMatrixAt(a,r.matrix)}),s.frustumCulled=!1,s.layers.disableAll(),i.forEach(o=>s.layers.enable(o)),s},Un=(n,e,t,i)=>n.setAttribute(e,new Zn(new Float32Array(i),t)),bn=(n,...e)=>(n.traverse(t=>{t.layers.disableAll(),e.forEach(i=>t.layers.enable(i)),t.frustumCulled=!1}),n);function Kn(n){let e=new Qe,t=Object.keys(n[0].attributes),i=[],s=0;for(let r of t){let o=n[0].attributes[r].itemSize,a=new Float32Array(n.reduce((l,d)=>l+d.attributes[r].count*o,0)),h=0;for(let l of n)a.set(l.attributes[r].array,h),h+=l.attributes[r].array.length;e.setAttribute(r,new Bt(a,o))}for(let r of n){for(let o of r.index.array)i.push(o+s);s+=r.attributes.position.count}return e.setIndex(i),e}var{sin:jn,cos:Vs,PI:Hr,hypot:W_,max:ll,min:Fh,exp:Ho,sqrt:sm,abs:Zf}=Math,Hn=(n,e,t)=>n+(e-n)*t,q_=Gn.smoothstep,wn=(...n)=>new X(...n),Jf=wn(0,1,0);function Nh(n,e,t,i,{stiff:s=.5,torn:r=0,ph:o=0}={}){let a=new as(n,!1,"catmullrom",s),h=a.computeFrenetFrames(t),l=[],d=[],u=[],m=[],c=a.getLength(),v=wn(),p=wn(),g=wn(),f=wn(),x=[];for(let A=-2;A<=t+2;A++){let S=Fh(t,ll(0,A)),R=S/t,_=h.tangents[S];a.getPointAt(R,v),f.crossVectors(_,Zf(_.y)>.95?wn(1,0,0):Jf).normalize(),g.crossVectors(f,_).normalize(),x.push(l.length/3);for(let M=0;M<=i;M++){let w=M/i*2*Hr,[C,P]=e(R,w),k=A<0?A===-2?.02:.72:A>t?A===t+2?.02:.72:1;p.copy(g).multiplyScalar(Vs(w)).addScaledVector(f,jn(w));let F=A<1?-1:A>t-1?1:0,G=F>0?r*C*(2.6*Ci(w*2.3+o,3.1+k*2)+(k<1?-1.1:0)):0;l.push(v.x+p.x*C*k+_.x*G,v.y+p.y*C*k+_.y*G,v.z+p.z*C*k+_.z*G),d.push(M/i,R*c),u.push(P,C)}if(x.length>1)for(let M=0;M<i;M++){let w=x.at(-2)+M,C=x.at(-1)+M;m.push(w,w+1,C,w+1,C+1,C)}}let b=new Qe;b.setAttribute("position",new Fe(l,3)),b.setAttribute("uv",new Fe(d,2)),b.setAttribute("ext",new Fe(u,2)),b.setIndex(m),b.computeVertexNormals();let y=b.attributes.normal;for(let A of x){let S=wn().fromBufferAttribute(y,A).add(wn().fromBufferAttribute(y,A+i)).normalize();y.setXYZ(A,S.x,S.y,S.z),y.setXYZ(A+i,S.x,S.y,S.z)}return b}function rm(n){let e=new lt,{a:t,b:i}=Yt,s=i.clone().sub(t).normalize(),r=s.clone().cross(Jf).normalize(),o=r.clone().cross(s).normalize(),a=(F=1)=>(n()-.5)*2*F,h=F=>{let G=t.clone().lerp(i,F);return G.y+=.1*jn(F*Hr)-.02+.018*jn(F*11),G.z+=.06*jn(F*5)+.015*jn(F*13+1),G},l=[.16,.33,.485,.625,.755,.875],d=[],u=[];l.forEach((F,G)=>{let V=4+G%2,$=n()*6.28;for(let B=0;B<V;B++){let te=F+a(.012),Q=$+B/V*2*Hr+a(.3),Z=o.clone().multiplyScalar(Vs(Q)).addScaledVector(r,jn(Q)),ie=Z.clone().addScaledVector(s,.28+a(.12)).normalize(),oe=h(te),D=Z.y<-.25,ue=oe.z+ie.z>-2,O=n()<.42&&!D?Hn(.42,.95,n())*Hn(1.1,.75,te):Hn(.05,.24,n()**1.6);ue&&(O=Fh(O,ll(.08,(-2.05-oe.z)/ll(.05,ie.z))));let Y=Hn(.013,.027,n())*Hn(1.15,.8,te)*(O>.4?1.1:1);d.push([te,Q,Y]),u.push([oe.addScaledVector(Z,Yt.r*Hn(1,.6,te)*.55),ie,O,Y])}});let m=(F,G)=>{let V=Vs(G),$=jn(G),B=Ci(V*1.6+5,$*1.6+F*5)-.5,te=Zf(Ci(V*4.2+$*3.1+9,F*3.2+$*2.3)-.5)*2,Q=q_(Ci(V*1.5+21,$*1.5+F*9)+.12*(Ci(V*5,$*5+F*24)-.5),.54,.7),Z=Yt.r*Hn(1.12,.7,Fh(1,F))*(1+.5*Ho(-F*24)+.15*B-.075*Ho(-((te/.3)**2))+.055*Q),ie=0;for(let[oe,D,ue]of d){let O=Zf(G-D)%(2*Hr);O=Fh(O,2*Hr-O);let Y=W_((F-oe)*4.3,O*Yt.r)/(ue*1.9);Y<2.4&&(Z+=ue*.55*Ho(-Y*Y),ie=ll(ie,Ho(-Y*Y)))}return[Z,Q-.55*Ho(-((te/.22)**2))+(ie>.4,0)]},c=Nh(Array.from({length:15},(F,G)=>h(G/14*1.12)),(F,G)=>m(F*1.12,G),300,88,{stiff:.5}),v=[],p=(F,G,V,$,B)=>{let te=B?4:6,Q=[F.clone()],Z=[],ie=G.clone(),oe=n()*40,D=V<.3||n()<(B?.3:.55),ue=V<.3?.72:D?.42:.12,O=F.clone();for(let ne=0;ne<te;ne++)ie.add(wn(a(),a()+.1,a()).multiplyScalar(V<.3?.1:.24+.1*B)).normalize(),O=O.clone().addScaledVector(ie,V/te*(.75+.5*n())),Q.push(O),Z.push(ie.clone());let Y=ne=>$*Hn(1,ue,ne**.85)*(1+(B?.25:.7)*Ho(-ne*V*34))*(1+.1*jn(ne*V*60+oe));if(v.push(Nh(Q,(ne,xe)=>{let be=Ci(Vs(xe)*1.7+oe,jn(xe)*1.7+ne*V*14)-.5;return[Y(ne)*(1+.3*be),be>.16?.5:-.2*(be<-.2)]},[30,14,8][B],[14,8,6][B],{stiff:.22,torn:D?1.3:0,ph:oe})),B<2&&V>.3){for(let ne=1;ne<te;ne++)if(n()<(B?.5:.8)){let xe=wn(a(),a(),a()).cross(Z[ne]).normalize(),be=Hn(.6,1.05,n());p(Q[ne],Z[ne].clone().multiplyScalar(Vs(be)).addScaledVector(xe,jn(be)).normalize(),V*Hn(.22,.52,n())*(1.1-ne/(te+2)),Y(ne/te)*Hn(.4,.62,n()),B+1)}}};for(let[F,G,V,$]of u)p(F,G,V,$,0);for(let F=0;F<34;F++){let G=-1.15-3.6*n(),V=a(.5)*(2.6-G),$=n()*6.28,B=Hn(.07,.34,n()**2),te=5,Q=Hn(.0018,.0052,n())*(B>.2?1.25:1),Z=n()*30,ie=[];for(let oe=0;oe<=te;oe++){let D=V+Vs($)*B*oe/te+a(.008),ue=G+jn($)*B*oe/te+a(.008);ie.push(wn(D,rt(D,ue)+Q*.7+.01*n(),ue))}if(v.push(Nh(ie,oe=>[Q*Hn(1.15,.5,oe),0],12,6,{stiff:.3,ph:Z})),B>.16){let oe=ie[2],D=oe.x+Vs($+.7)*B*.4,ue=oe.z+jn($+.7)*B*.4;v.push(Nh([oe,wn((oe.x+D)/2,rt(D,ue)+.012,(oe.z+ue)/2+.006),wn(D,rt(D,ue)+.006,ue)],O=>[Q*Hn(.6,.22,O),0],8,5,{ph:Z}))}}let g=F=>Ye({bulk:!0,vd:"attribute vec2 ext;",v:"vX=vec4(ext,0.,0.);",fd:It,f:`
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
    N=bump(N,vW,hh,1.);gl=.10*(1.-film);ao=mix(.42,1.,smoothstep(-.9,.35,N.y))*(1.-.55*hole)*mix(.6,1.,under(vW));`});e.add(new Ue(c,g(!1)),new Ue(Kn(v),g(!0)));let f=10,x=30,b=190,y=[],A=[],S=[],R=[],_=wn(),M=wn();for(let F=0;F<=b;F++)for(let G=0;G<=x;G++){let V=F/b*.985+.004,$=(G/x-.5)*3.5,B=.004,te=(ie,oe)=>{let D=h(ie),ue=h(ie+.002).sub(h(ie-.002)).normalize(),O=wn().crossVectors(ue,Jf).normalize(),Y=wn().crossVectors(O,ue),ne=m(ie,(oe+2*Hr)%(2*Hr))[0];return D.addScaledVector(Y,Vs(oe)*ne).addScaledVector(O,jn(oe)*ne)},Q=te(V,$),Z=wn().crossVectors(_.copy(te(V,$+.05)).sub(Q),M.copy(te(V+B,$)).sub(Q)).normalize();if(y.push(...Q),A.push(...Z),S.push($*Yt.r,V*4.2),F<b&&G<x){let ie=F*(x+1)+G,oe=ie+x+1;R.push(ie,ie+1,oe,ie+1,oe+1,oe)}}let w=new Qe;w.setAttribute("position",new Fe(y,3)),w.setAttribute("normal",new Fe(A,3)),w.setAttribute("uv",new Fe(S,2)),w.setIndex(R),Un(w,"sh",1,Array.from({length:f},(F,G)=>(G+1)/f)),e.add(vi(w,Ye({a2c:!0,vd:"attribute float sh;",v:`
      float m=smoothstep(.40,.66,fbm(P*3.1)*.45+fbm(P*17.)*.55+.06),ln=mix(.004,.026,m*m)*smoothstep(-.35,.45,N.y);
      vec3 wv=vec3(sin(uTime*.7+P.x*5.+P.z*3.),0.,cos(uTime*.55+P.x*4.));P+=N*ln*sh+(wv*.35+vec3(0.,-.25,0.))*ln*sh*sh;vX=vec4(sh,m,ln,0.);`,f:`float s=vX.x,fw=length(fwidth(vUv))*1.;
      float a1=vn(vec3(vUv*210.,1.)),a2=vn(vec3(vUv*520.,4.)),far1=smoothstep(.002,.006,fw),d=mix(a1*.55+a2*.45,.5+.22*(vn(vec3(vUv*90.,2.))-.5),far1);
      float dens=mix(.20,.92,s)-.26*vX.y+.10;alpha=smoothstep(dens-.10,dens+.10,d)*smoothstep(.02,.35,vX.y)*mix(1.,.5,far1*s);if(alpha<.04)discard;
      alb=mix(vec3(.030,.027,.014),mix(vec3(.082,.075,.030),vec3(.118,.092,.050),fbm(vW*9.)),s)*mix(.75,1.2,d);tr=alb*.5;gl=0.;N=normalize(mix(N,vec3(0.,1.,0.),.35));ao=mix(.45,1.,s)*under(vW);`}),Array.from({length:f},()=>({p:[0,0,0]}))));let C=new Jt(1,1,1,3);C.translate(0,.5,0);let P=[],k=[];for(let[F,G,V]of Gr)for(let $=0;$<620*V/.4;$++){let B=n()*6.28,te=sm(n())*.84,Q=sm(ll(0,1-te*te));P.push({p:[F+Vs(B)*te*V,rt(F,G)-.06*V+Q*V*.74,G+jn(B)*te*V],r:[a(.8),n()*6.28,a(.8)],s:[.0022,.008+.022*n()**2,1]}),k.push(n(),n())}return Un(C,"sd",2,k),e.add(vi(C,Ye({vd:"attribute vec2 sd;",v:"float h=uv.y;P.x+=h*h*.010*sin(uTime*.8+sd.x*30.+P.x*3.);P.z+=h*h*.008*cos(uTime*.63+sd.y*30.);vX=vec4(sd,h,0.);",f:"alb=mix(vec3(.036,.033,.015),vec3(.090,.076,.036),vX.x)*mix(.5,1.1,vX.z);tr=alb*.6;gl=.0;N=normalize(mix(N,vec3(0.,1.,0.),.6));"}),P)),bn(e,0,1)}var{sin:X_,cos:Y_,max:$_}=Math,zn=(n,e,t)=>n+(e-n)*t,Ri=2.6,Z_=[.05,.037,.023],J_=[.098,.075,.049],K_=[.02,.014,.009];function om(n,e=2048){let t=Fn(77),i=[],s=($,B,te)=>$.map((Q,Z)=>zn(Q,B[Z],te)),r=0,o=1,a=2,h=3,l=($,B,te,Q,Z,ie,oe,D,ue,O=0)=>{let Y=$_(te,Q)*1.1,ne=t();for(let xe of[-Ri,0,Ri])for(let be of[-Ri,0,Ri]){let ke=$+xe,Ze=B+be;ke>-Y&&Ze>-Y&&ke<Ri+Y&&Ze<Ri+Y&&i.push(ke,Ze,te,Q,Z,ie+O*.1,oe,D,...ue,ne)}},d=()=>t()*Ri,u=()=>t()*6.2832,m=($,B,te,Q)=>{for(let Z=0;Z<$;Z++){let ie=zn(B,te,t()),oe=t()<.5;l(d(),d(),ie,ie*zn(.5,1,t()),u(),r,Q*zn(.4,1,t()),oe?.55:.28,oe?J_:K_)}},c=()=>s(s([.018,.012,.008],[.15,.088,.042],t()**1.7),[.19,.152,.1],t()<.14?t():0),v=($,B,te,Q,Z)=>{for(let ie=0;ie<$;ie++){let oe=zn(B,te,t()**2.2);l(d(),d(),oe,oe*zn(.45,.95,t()),u(),o,zn(Q,Z,t()),zn(.42,.64,t()),c())}},p=($,B)=>{for(let te=0;te<$;te++){let Q=zn(.024,.056,t()),Z=Q*zn(.7,1.05,t()),ie=d(),oe=d(),D=u(),ue=[0,0,1,2,3][t()*5|0],O=zn(.45,1,t())*(1-.45*B),Y=s(c(),t()<.4?[.03,.02,.013]:[.205,.122,.058],t()*.75);l(ie+.0022,oe+.0026,Q,Z,D,a,.55*O,.36,[.01,.007,.004],ue),l(ie,oe,Q,Z,D,a,O,zn(.55,.75,t()),Y,ue)}};m(280,.06,.32,.5),v(9e3,.0014,.01,.3,.85),p(240,1),m(320,.03,.14,.55),v(4500,.0014,.008,.35,.9);for(let $=0;$<560;$++){let B=t()<.3?5:1,te=zn(.025,.052,t()),Q=d(),Z=d(),ie=u(),oe=s([.05,.027,.014],[.215,.12,.05],t()),D=zn(.4,1,t());for(let ue=0;ue<B;ue++){let O=ie+(ue?(t()-.5)*.5:0);l(Q+Y_(O)*te,Z+X_(O)*te,te,.0042,O,h,D,.7,oe)}}p(130,0),m(220,.012,.06,.45);for(let $=0;$<44;$++){let B=zn(.025,.11,t()**1.6),te=u(),Q=d(),Z=d(),ie=zn(.008,.021,t());l(Q+.003,Z+.0035,B,ie*1.3,te,h,.6,.3,[.009,.006,.004],1),l(Q,Z,B,ie,te,h,.95,.92,s([.024,.016,.01],[.105,.078,.05],t()),1)}v(4200,.001,.005,.35,.9);let g=new Ds,f=new Float32Array(i),x=f.length/12,b=new Ka(f,12);g.setAttribute("position",new Fe([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),g.setIndex([0,1,2,0,2,3]),g.instanceCount=x;for(let[$,B]of[["a",0],["b",4],["c",8]])g.setAttribute($,new Fa(b,4,B));let y="float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}",A=new Rt({uniforms:{rel:{value:0}},depthTest:!1,depthWrite:!1,side:Pt,transparent:!0,blending:hs,blendSrc:_o,blendDst:ss,vertexShader:`attribute vec4 a,b,c;varying vec2 p;varying vec4 B,C;varying vec2 S;void main(){p=position.xy;B=b;C=c;S=a.zw;vec2 q=p*a.zw,o=vec2(cos(b.x),sin(b.x));gl_Position=vec4((a.xy+vec2(q.x*o.x-q.y*o.y,q.x*o.y+q.y*o.x))/${Ri.toFixed(1)}*2.-1.,0.,1.);}`,fragmentShader:y+`varying vec2 p;varying vec4 B,C;varying vec2 S;uniform float rel;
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
        gl_FragColor=vec4(rel>.5?vec3(h):sqrt(col),al*B.z);}`}),S=new cn,R=new Ue(g,A),_=new yn(-1,1,1,-1,0,1);R.frustumCulled=!1,S.add(R);let M=()=>new Tt(e,e,{depthBuffer:!1}),w=M(),C=M(),P=new ft,k=n.getClearAlpha();n.getClearColor(P),n.setClearColor(new ft(...Z_.map(Math.sqrt)),1),n.setRenderTarget(w),n.clear(),n.render(S,_),A.uniforms.rel.value=1,n.setClearColor(new ft(.4,.4,.4),1),n.setRenderTarget(C),n.clear(),n.render(S,_);let F=new Tt(e,e,{depthBuffer:!1,generateMipmaps:!0,minFilter:Ut,magFilter:Et,wrapS:Tn,wrapT:Tn,anisotropy:12}),G=new Ue(new Jt(2,2),new Rt({uniforms:{A:{value:w.texture},B:{value:C.texture}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:y+"varying vec2 u;uniform sampler2D A,B;void main(){vec2 g=floor(gl_FragCoord.xy);float n=h2(g),k=h2(g+71.);gl_FragColor=vec4(texture2D(A,u).rgb*(.86+.28*n),texture2D(B,u).r+.05*(k-.5));}"})),V=new cn;return G.frustumCulled=!1,V.add(G),n.setRenderTarget(F),n.render(V,_),n.setRenderTarget(null),n.setClearColor(P,k),w.dispose(),C.dispose(),g.dispose(),A.dispose(),F.texture}var{sin:wt,cos:an,PI:Mn,hypot:ms,max:am,min:Kf,exp:zh,atan2:Uh,sqrt:jf,abs:j_,floor:WS}=Math,Qt=(n,e,t)=>n+(e-n)*t,Q_=Gn.smoothstep;function eb(n){let e=new Jt(20,15,260,220);e.rotateX(-Mn/2),e.translate(0,0,-5.4);let t=e.attributes.position,i=new Float32Array(t.count),s=new X,r=Yt.b.clone().sub(Yt.a),o=r.lengthSq();for(let h=0;h<t.count;h++){let l=t.getX(h),d=t.getZ(h),u=rt(l,d);t.setY(h,u),s.set(l,u,d).sub(Yt.a);let m=Gn.clamp(s.dot(r)/o,0,1),c=s.addScaledVector(r,-m).length(),v=1-.72*zh(-(((c-.06)/.19)**2));for(let[p,g,f]of Gr)v*=1-.7*zh(-((am(0,ms(l-p,d-g)-f*.82)/(.3*f))**2));i[h]=v}e.setAttribute("ao",new Bt(i,1)),e.computeVertexNormals();let a=new Ue(e,Ye({uniforms:{tLit:{value:om(n)}},vd:"attribute float ao;",v:"vX.x=ao;",fd:It+"uniform sampler2D tLit;",f:`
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
      alb=mud;gl=.02;ao=vX.x*under(vW)*mix(.62,1.08,smoothstep(.22,.62,l.a));`}));return bn(a,0,1)}function lm(n){let e=new or,t=[];if(n===0)for(let h=0;h<=28;h++){let l=h/28,d=(.17+.1*wt(l*Mn*9+1))*wt(Mn*l**.8)+.008;t.push([d,l-.5])}else if(n===2)for(let h=0;h<=20;h++){let l=h/20,d=.3*wt(Mn*l**.62)*(1-.25*l)+.012*(h%2);t.push([d,l*.9-.45])}if(n===1){let h=[[0,.55],[.1,.25],[.18,.28],[.17,.17],[.5,.28],[.38,.1],[.42,.02],[.22,-.06],[.36,-.24],[.12,-.22],[.02,-.26]];h.forEach(([l,d],u)=>u?e.lineTo(l,d):e.moveTo(l,d)),e.lineTo(.012,-.5),[...h].reverse().forEach(([l,d])=>e.lineTo(-l,d))}else e.moveTo(t[0][0],t[0][1]),t.forEach(([h,l])=>e.lineTo(h,l)),e.lineTo(.008,.64),[...t].reverse().forEach(([h,l])=>e.lineTo(-h,l));let i=new Er(e);i.rotateX(-Mn/2);let s=i.toNonIndexed(),r=[],o=s.attributes.position.array;for(let h=0;h<o.length;h+=9){let l=[0,3,6].map(u=>[o[h+u],0,o[h+u+2]]),d=[0,1,2].map(u=>l[u].map((m,c)=>(m+l[(u+1)%3][c])/2));for(let u of[[l[0],d[0],d[2]],[d[0],l[1],d[1]],[d[2],d[1],l[2]],[d[0],d[1],d[2]]])u.forEach(m=>r.push(...m))}for(let h=0;h<r.length;h+=3)r[h+1]=.5*r[h]**2+.22*r[h+2]**2+.03*wt(r[h+2]*14+n);let a=new Qe;return a.setAttribute("position",new Bt(new Float32Array(r),3)),a.setAttribute("uv",new Bt(new Float32Array(r.length/3*2),2)),a.computeVertexNormals(),a}function tb(n){let e=new lt,t=Ye({fd:It,vd:"attribute vec3 tint;attribute float ls;varying vec3 vT;",v:"vT=tint;if(ls>uLitter||uNest.z>.5&&distance(M[3].xz,uNest.xy)<.33)P=M[3].xyz;float fresh=smoothstep(.35,.9,uLitter)*step(.30,ls);vT=mix(vT,vT.x*mix(vec3(1.25,.50,.10),vec3(1.35,.95,.14),fract(ls*17.)),fresh*.75);",f:`
    float vein=smoothstep(.02,.0,abs(vL.x))+.55*smoothstep(.12,.0,abs(fract((abs(vL.x)*.8+vL.z)*8.)-.5)*.9);
    float rot=fbm(vec3(vL.xz*9.,vT.x*40.));
    alb=vT*mix(.55,1.2,rot);alb=mix(alb,vec3(.10,.075,.04),smoothstep(.45,.75,texture2D(tNoise,vW.xz*2.3).g)*.55);alb*=1.-.25*vein;
    tr=alb*.25;gl=.08;ao=under(vW)*mix(.55,1.,smoothstep(-.02,.07,vL.y));`});t.fragmentShader=t.fragmentShader.replace(It,"varying vec3 vT;"+It);for(let i=0;i<3;i++){let s=[],r=[],o=[];for(let h=0;h<230;h++){o.push(h<95?0:(h-95)/135*.78+.21);let l=-.9-5*n()**1.3,d=(n()-.5)*(3-l*1.6),u=rt(d,l),m=.075+.06*n(),c=.05,v=(rt(d+c,l)-rt(d-c,l))/(2*c),p=(rt(d,l+c)-rt(d,l-c))/(2*c),g=n()*6.28;s.push({p:[d,u+.003+.006*n(),l],s:m,r:[p*.8*an(g)+(n()-.5)*.5,g,(n()-.5)*.5]});let f=n(),x=.45+.6*n();r.push(Qt(.13,.21,f)*x,Qt(.075,.112,f)*x,Qt(.034,.042,f)*x)}let a=lm(i);Un(a,"tint",3,r),Un(a,"ls",1,o),e.add(vi(a,t,s))}return e}function nb(n){let e=Gr.map(([t,i,s,r],o)=>{let a=new $a(1,22),h=a.attributes.position,l=new Map,d=[],u=[];for(let c=0;c<h.count;c++){let v=new X().fromBufferAttribute(h,c),p=v.toArray().map(g=>g.toFixed(4)).join();if(!l.has(p)){l.set(p,d.length/3);let g=(x,b)=>Ci(v.x*x+b+v.z*x*.7,v.y*x+b*1.7-v.z*x*.6)-.5,f=1+.42*g(1.3,o*7+3)+.16*g(3.1,o+11)+.05*g(8,5);d.push(t+v.x*f*s,rt(t,i)-.08*s+v.y*f*s*r,i+v.z*f*s*.9)}u.push(l.get(p))}let m=new Qe;return m.setAttribute("position",new Fe(d,3)),m.setAttribute("uv",new Fe(d.length/3*2,2)),m.setIndex(u),m.computeVertexNormals(),m});return bn(new Ue(Kn(e),Ye({bulk:!0,fd:It,f:`
    float g=fbm(vW*70.),b=fbm(vW*7.),s=fbm(vW*24.);
    alb=mix(vec3(.070,.064,.054),vec3(.165,.150,.128),smoothstep(.3,.7,g));
    float silt=smoothstep(-.05,.7,N.y+.35*(b-.5));
    alb=mix(alb,mix(vec3(.050,.042,.020),vec3(.108,.086,.048),s),silt*.92);
    N=bump(N,vW,.020*s+.006*g,.8);gl=.04;ao=mix(.38,1.,smoothstep(-.55,.45,N.y))*mix(.6,1.,s*1.4)*under(vW);`})),0,1)}function ib(n){let i=[],s=[],r=[],o=n?.4:.1;for(let h=0;h<=9;h++)for(let l=0;l<=72;l++){let d=l/72,u=o+d*(2*Mn-2*o),m=h/9,c=m*(n?1+.13*an(u-Mn)+.1*zh(-((((d<.5?d:1-d)-.06)/.07)**2)):1+.05*zh(-(((d<.5?d:1-d)/.03)**2))),v=an(u)*c*(n?1.12:1),p=wt(u)*c*(n?.88:1);if(i.push(v,.012*m*m*wt(u*5+n)+.02*m**6,p),s.push(u,m),h<9&&l<72){let g=h*73+l,f=g+72+1;r.push(g,g+1,f,g+1,f+1,f)}}let a=new Qe;return a.setAttribute("position",new Fe(i,3)),a.setAttribute("uv",new Fe(s,2)),a.setIndex(r),a.computeVertexNormals(),a}function sb(){let n=[],e=[],t=[],i=[],s=(o,a,h,l,d)=>{let u=n.length/3,m=9;for(let c=0;c<=m;c++)for(let v of[-1,-.5,0,.5,1]){let p=c/m,g=h*wt(Mn*(.05+.95*p)**.72)**.8,f=.003+a*p;n.push(f*an(o)-v*g*wt(o),l+.0012*(1-v*v)*-1+.001*p,f*wt(o)+v*g*an(o)),e.push(v,p),t.push(d,o)}for(let c=0;c<m;c++)for(let v=0;v<4;v++){let p=u+c*5+v;i.push(p,p+1,p+5,p+1,p+6,p+5)}};for(let o=0;o<8;o++)s((o+.5)*Mn/4,.041,.0092,-.003,2);for(let o=0;o<8;o++)s(o*Mn/4+.1,.052,.01,-.0045,1);for(let o=0;o<4;o++)s(o*Mn/2+.45,.05,.012,-.0062,0);let r=new Qe;return r.setAttribute("position",new Fe(n,3)),r.setAttribute("uv",new Fe(e,2)),r.setAttribute("ext",new Fe(t,2)),r.setIndex(i),r.computeVertexNormals(),r}var Wo=[],Qf=[];function rb(n){let e=new lt,t=[[-2.15,-2.35,1.35,1.25,44],[-3.7,-4.6,1.6,1.6,24],[2.95,-3.9,1.3,1.3,26],[.3,.75,2.3,.85,26],[-.75,-5.9,1.3,.8,12],[1.55,-1.15,.5,.45,4],.../line|days/.test(document.documentElement.dataset.idea)||/idea=(line|days)/.test(location.search)?[[-.62,-1.12,.46,.26,6],[.62,-1.75,.42,.3,5]]:[]],i=[];for(let[d,u,m,c,v]of t){let p=Array.from({length:Math.ceil(v/6)},()=>{let g=n()*6.28,f=jf(n())*.85;return[d+an(g)*f*m,u+wt(g)*f*c,.8+.4*n()]});i.push(...p);for(let g=0,f=0;g<v&&f<900;f++){let x=n()*6.28,b=jf(n()),y=d+an(x)*b*m,A=u+wt(x)*b*c,S=.068+.068*n();if(Wo.some(_=>ms(_.x-y,_.z-A)<(_.R+S)*.82)||ms(y,A+2.5)<.75)continue;let R=p.reduce((_,M)=>ms(M[0]-y,M[1]-A)*M[2]<ms(_[0]-y,_[1]-A)*_[2]?M:_);Wo.push({x:y,z:A,R:S,yaw:n()*6.28,kind:n()<.3?1:0,s:n(),young:n()<.12,bx:R[0]+(n()-.5)*.12,bz:R[1]+(n()-.5)*.12}),g++}}let s=Ye({fd:"",vd:Ei+"attribute vec4 sd;",v:`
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
        if(vX.w>.5)alb=vec3(.085,.038,.022);alb=mix(alb,vec3(.26,.17,.05),old);alb=mix(alb,mix(vec3(.21,.145,.030),vec3(.115,.055,.024),vX.y)*(.7+.6*net),aut*.88);alb=mix(alb,vec3(.18,.06,.03),spr*.8);tr=vec3(0.);gl=mix(.55,.16,max(aut,old));ao=1.;}`});for(let d of[0,1]){let u=Wo.filter(c=>c.kind===d),m=ib(d);Un(m,"sd",4,u.flatMap(c=>[c.s,c.s*7.13%1,d,c.young?1:0])),e.add(vi(m,s,u.map(c=>({p:[c.x,0,c.z],r:[0,c.yaw,0],s:c.R})),[0,2]))}let r=[[-.95,-2.05],[-2.25,-2.95],[2.35,-3.15],[-1.7,-1.8],[-3.2,-4.3],[-.5,-5.4],...t.length>6?[[-.4,-1],[.6,-1.7],[-1.35,-1.75]]:[]].map(([d,u],m)=>{for(let c=0;;c++){let v=d+an(c*2.4)*.011*c,p=u+wt(c*2.4)*.011*c;if(c>300||Wo.every(g=>ms(g.x-v,g.z-p)>g.R+.05)){let g=i.reduce((f,x)=>ms(x[0]-v,x[1]-p)<ms(f[0]-v,f[1]-p)?x:f);return{x:v,z:p,R:.85+.25*n(),yaw:n()*6.28,kind:0,s:.9+.02*m%.08,bx:g[0],bz:g[1]}}}});Qf.push(...r),e.add(vi(sb(),Ye({vd:Ei+"uniform float uBloom;attribute vec2 ext;",v:`
      float gs=smoothstep(0.,.16,uPads*1.16-.93),cl=mix(.26,1.,uBloom)*gs;vec2 c=M[3].xz;vec3 w=wave(c),o=vec3(M[3].x,w.x,M[3].z);c=vec2(.012*sin(uTime*.31+M[3].x*4.),.012*cos(uTime*.27+M[3].z*4.));o.xz+=c;
      P=o+(P-vec3(M[3].x,0.,M[3].z))*vec3(cl,1.,cl);if(gs<.01)P=vec3(0.,9.,0.);vX=vec4(ext,uBloom,0.);`,f:`if(uMir==2.){gl_FragColor=vec4(.8);return;}
      float line=abs(fract(vUv.x*4.+.5)-.5),vein=smoothstep(.16,.02,line)*.5,t=vUv.y;
      if(vX.x<.5){alb=mix(vec3(.052,.066,.022),vec3(.090,.045,.024),smoothstep(.55,1.,abs(vUv.x)));tr=mix(vec3(.090,.115,.022),vec3(.12,.060,.020),smoothstep(.5,1.,abs(vUv.x)))*(1.-.4*vein);}
      else{alb=vec3(.42,.42,.37)*(1.-.12*vein);tr=vec3(.56,.57,.47)*mix(.62,1.,t)*(1.-.18*vein)*mix(.8,1.,step(1.5,vX.x));}
      gl=.2;ao=.95;N=vec3(N.x,-abs(N.y),N.z);`}),r.map(d=>({p:[d.x,0,d.z],r:[0,d.yaw,0],s:d.R})),[0,2]));let o=new Tr(1,1,1,7,26,!0);o.translate(0,.5,0);let a=[],h=[],l=[];for(let d of[...Wo,...r])a.push(d.bx,rt(d.bx,d.bz)-.02,d.bz),h.push(d.x,-.004,d.z),l.push(d.s,.0021+.0013*d.s+d.kind*.0012,d.s*3.7%1,d.kind);return Un(o,"sa",3,a),Un(o,"sb",3,h),Un(o,"sd",4,l),e.add(vi(o,Ye({vd:"attribute vec3 sa,sb;attribute vec4 sd;uniform float uPx;varying float vA;",fd:"varying float vA;",v:`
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
      alb=mix(alb,vec3(.070,.056,.032),smoothstep(.38,.66,gg)*smoothstep(1.,.15,vX.y));tr=alb*.35;gl=.22;cov=vA;`}),[...Wo,...r].map(()=>({p:[0,0,0]})))),e}function ob(n,e,t){let i=[],s=[],r=[],o=[],a=[],h=new X(0,1,0),l=(m=1)=>(n()-.5)*2*m,d=(m,c)=>{let{n:v,L:p,W:g,id:f}=c,x=m.clone(),b=i.length/3,y=c.across||[-1,0,1],A=n(),S=c.hd;for(let R=0;R<=v;R++){let _=R/v,M=c.el-c.arch*_**(c.pow||1.3),w=new X(an(S),0,wt(S)),C=w.clone().multiplyScalar(an(M)).addScaledVector(h,wt(M)),P=new X(-wt(S),0,an(S)),k=(c.twist||0)*_,F=C.clone().cross(P).negate();P.multiplyScalar(an(k)).addScaledVector(F,wt(k)),F.crossVectors(P,C);let G=g*c.shape(_);for(let V of y){let $=P.clone().multiplyScalar(V*G).addScaledVector(F,j_(V)*G*(c.fold||0)+(c.wavy||0)*g*V*V*wt(_*p*190+V*2+A*9));i.push(x.x+$.x,x.y+$.y,x.z+$.z),o.push($.x,$.y,$.z,G),s.push(V,_),r.push(c.y,f,c.age,A)}if(x.addScaledVector(C,p/v),S+=(c.curl||0)/v,R<v)for(let V=0;V<y.length-1;V++){let $=b+R*y.length+V,B=$+y.length;a.push($,B,$+1,$+1,B,B+1)}}};if(t===0){let m=n()*9,c=p=>new X(.05*e*wt(p/e*3+m)-.05*e*wt(m),p,.05*e*an(p/e*2.6+m)-.05*e*an(m)),v=n()*6.28;for(let p=.09*e+.03;p<e;p+=Qt(.05,.026,p/e)*Qt(.8,1.25,n())){v+=Mn+l(.75);let g=p/e,f=Q_(g,.86,1),x=(.055+.08*wt(Mn*Kf(1,.12+.86*g))**.8)*Qt(.8,1.15,n())*(1-.35*f);d(c(p),{hd:v,el:Qt(.55,1.25,f)+l(.25),arch:Qt(1.7,.8,f)*Qt(.7,1.25,n()),pow:1.2,L:x,W:x*Qt(.135,.19,n()),n:11,id:0,y:g,age:Gn.clamp(1-g*1.25+l(.3),0,1),across:[-1,-.55,0,.55,1],fold:Qt(.25,.8,n()),wavy:.13,curl:l(.5),twist:l(.5),shape:b=>b<.07?.1:wt(Mn*((b-.07)/.93)**.82)**.78+.02})}for(let p=0;p<20;p++)for(let g of[0,Mn/2]){let f=c(e*p/20),x=c(e*(p+1)/20).sub(f);if(d(f,{hd:Uh(x.z,x.x),el:Uh(x.y,ms(x.x,x.z)),arch:0,twist:0,L:x.length(),W:Qt(.0021,.0012,p/20),n:1,id:2,y:p/20,age:.5,shape:()=>1}),g)break}}else if(t===1)for(let m=0;m<11;m++){let c=n()*6.28,v=e*Qt(.38,1.05,n());d(new X(.014*an(c),0,.014*wt(c)),{hd:c+l(.5),el:1.5-.35*n(),arch:Qt(.15,2,n()**1.6),pow:1.9,L:v,W:Qt(.0021,.0036,n()),n:18,id:1,y:.5,age:n()**2,fold:.12,twist:l(1.6),curl:l(1.1),shape:p=>(1-p**6*.9)*(.75+.25*Kf(1,p*8))})}else if(t===3)for(let m=0;m<15;m++){let c=m/15*6.28+l(.2),v=e*Qt(.6,1.1,n());d(new X(.004*an(c),0,.004*wt(c)),{hd:c,el:Qt(.5,1.25,n()),arch:Qt(.5,1.3,n()),L:v,W:.0026,n:7,id:1,y:.5,age:.25+.6*n(),fold:.3,shape:p=>1-p**1.6*.95})}else{let m=c=>new X(e*(c-.5),.05*wt(c*5),.07*wt(c*6.5));for(let c=0;c<84;c++){let v=c/84,p=m(v),g=(.02*wt(Mn*Kf(1,.1+v*.9))**.5+.004)*Qt(.8,1.2,n());for(let f=0;f<4;f++){let x=Mn/2*(f%2?1:-1)+l(.9),b=l(1.4),y={across:[-1,1],hd:x,el:b,arch:.5*n(),L:g,W:32e-5,n:2,id:3,y:v,age:n(),curl:l(.8),shape:S=>1-.6*S};d(p,y);let A=p.clone().add(new X(an(x)*an(b),wt(b),wt(x)*an(b)).multiplyScalar(g*.45));d(A,{...y,hd:x+.7,L:g*.6,n:1}),d(A,{...y,el:b+.7,L:g*.55,n:1}),n()<.3&&d(A,{hd:n()*6.28,el:-1.2,arch:0,L:.0026,W:.001,n:3,id:4,y:v,age:n(),shape:S=>wt(Mn*(.1+.85*S))})}}for(let c=0;c<28;c++){let v=m(c/28),p=m((c+1)/28).sub(v);d(v,{hd:Uh(p.z,p.x),el:Uh(p.y,ms(p.x,p.z)),arch:0,L:p.length(),W:.001,n:1,id:2,y:c/28,age:.3,shape:()=>1})}}let u=new Qe;return u.setAttribute("position",new Fe(i,3)),u.setAttribute("uv",new Fe(s,2)),u.setAttribute("ext",new Fe(r,4)),u.setAttribute("off",new Fe(o,4)),u.setIndex(a),u.computeVertexNormals(),u}function ab(n){let e=new lt,[t,i]=[!1,!0].map(o=>Ye({transparent:o,depthWrite:!o,vd:"attribute vec4 ext,sd;attribute vec4 off;uniform float uPx;varying vec2 vA;",v:`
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
      ${o?"alpha=min(1.,vA.x*(kd>2.5&&kd<3.5?mix(3.4,1.25,t)*mix(.55,1.15,vX.y)*mix(.6,1.3,fract(sd*7.)):1.5));if(kd<2.5)alb*=.55;":"cov=vA.x;ao=mix(.55,1.,smoothstep(0.,.35,vX.y))*mix(.8,1.,.5+.5*up);"}`})),s=(o,a,h,l=1)=>{for(let d=0;d<l;d++){let u=h.filter((c,v)=>v%l===d);if(!u.length)continue;let m=ob(n,a*Qt(.9,1.1,n()),o);Un(m,"sd",4,u.flatMap(()=>[n(),n(),o===3?2:n(),o===2?1:0])),e.add(vi(m,o===2?i:t,u))}},r=(o,a,h,l,d=0)=>Array.from({length:l},()=>{let u=n()*6.28,m=jf(n())*h,c=o+an(u)*m,v=a+wt(u)*m;return{p:[c,rt(c,v)-.01+d,v],r:[0,n()*6.28,0],s:.75+.45*n()}});s(0,1.15,[...r(-1.75,-2.25,.46,8),...r(2.5,-4.1,.7,6)],4),s(0,.8,[...r(-1.3,-1.85,.26,4),...r(-2.7,-2.9,.6,9),...r(1.9,-3.7,.5,6),...r(-.2,-5.6,.9,7)],4),s(0,.5,[...r(1.62,-1.52,.16,3),...r(-1,-2.6,.3,5)],2),s(1,.75,[...r(.35,-3,.5,12),...r(-1.05,-3.3,.5,11),...r(1.55,-2.6,.35,9)],4),s(1,.42,[...r(-.55,-1.85,.3,7),...r(.75,-1.7,.22,5),...r(.1,-2.4,.4,7)],3),s(2,.42,[{p:[-1.12,-.16,-2.3],r:[0,.5,.06]},{p:[-1.85,-.12,-2.75],r:[.1,1.6,-.05]},{p:[2.05,-.2,-2.9],r:[0,-.4,-.1],s:1.1},{p:[-.62,-.1,-2.75],r:[0,.9,.04]},{p:[-2.6,-.24,-3.3],r:[0,.2,.1],s:1.2}],2);{let o=[];for(let a=0;a<64;a++){let h=lb(n)*1.7,l=-1.2-1.9*n();o.push({p:[h,rt(h,l)-.003,l],r:[0,n()*6,0],s:Qt(.7,1.25,n())})}s(3,.058,o,3)}return e}var lb=n=>(n()-.5)*2;function cb(n){let e=new ls(1,28,18),t=e.attributes.position;for(let s=0;s<t.count;s++){let r=t.getX(s),o=t.getY(s),a=t.getZ(s);t.setXYZ(s,r*.05*(1+.16*o),o*.028+.006*r,a*.0165*(1-.25*r)*(1-.35*am(0,o)))}e.computeVertexNormals();let i=[[-.38,-1.62],[-.28,-1.75],[.52,-2.05],[.18,-1.98],[-.78,-2.2],[.95,-2.35],[-.1,-2.7],[.42,-2.62]].map(([s,r])=>({p:[s,rt(s,r)+.012,r],r:[(n()-.5)*.4,n()*6.28,.75+.3*n()],s:.8+.4*n()}));return bn(vi(e,Ye({bulk:!0,fd:It,f:"float d=length(vL.xy*vec2(1.,1.8)-vec2(-.028,.012));float ring=sin(d*980.+5.*fbm(vL*70.)),band=fbm(vec3(d*90.,2.,1.));alb=mix(vec3(.020,.016,.010),vec3(.050,.036,.018),band)*(1.+.10*ring);alb=mix(alb,vec3(.078,.060,.036),smoothstep(.42,.72,fbm(vW*46.)+.25*N.y)*.8);N=bump(N,vW,.00022*ring,1.);gl=.25;ao=mix(.45,1.,smoothstep(-.02,.02,vL.y+vL.x*.5));"}),i),0,1)}function hb(n){let e=new lt,t=Ye({solid:!1,vd:Ei+"attribute vec4 sd;varying vec3 vT;",fd:"varying vec3 vT;",v:`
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
      alb=vT*.30*mix(.6,1.1,sp);tr=vT*(1.-.5*vein)*mix(.55,1.1,sp);tr=mix(tr,vec3(.10,.05,.015),smoothstep(.60,.72,sp)*.8);gl=.2;`});for(let i=0;i<3;i++){let s=[],r=[];for(let h=0;h<40;h++){let l=h>33;s.push({p:l?[(n()-.5)*2.6,0,-1.2-1.6*n()]:[(n()-.5)*14,0,.4-6.4*n()],r:[0,n()*6.28,0],s:.07+.055*n()}),r.push(l?.3+.1*n():n()*.98+.01,n(),n(),l?1:0)}let o=lm(i);Un(o,"sd",4,r);let a=vi(o,t,s,[0,1,2]);a.frustumCulled=!1,e.add(a)}return e}function cm(n){let e=Fn(20260724),t=new lt;return t.add(eb(n),tb(e),rm(e),nb(e),rb(e),ab(e),cb(e),hb(e)),t}var ed=new yn(-1,1,1,-1,0,1),hm=new Qe;hm.setAttribute("position",new Fe([-1,-1,0,3,-1,0,-1,3,0],3));var cl=(n,e)=>{let t=new cn,i=new Ue(hm,new Rt({uniforms:n,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;
`+e}));return i.frustumCulled=!1,t.add(i),t.mat=i.material,t},Wr=(n={})=>new Tt(4,4,{type:_n,depthBuffer:!1,minFilter:Et,magFilter:Et,...n}),kh=class{constructor(e,t){this.gl=e,this.cam=t,this.main=Wr({depthBuffer:!0,samples:4,generateMipmaps:!0,minFilter:Ut}),this.main.depthTexture=new Sr(4,4,us),this.ray=Wr(),this.ray2=Wr(),this.q=Wr(),this.q2=Wr(),this.e=Wr(),this.e2=Wr();let i=t.near.toFixed(3),s=t.far.toFixed(1),r=`float lin(float d){float z=d*2.-1.;return 2.*${i}*${s}/(${s}+${i}-z*(${s}-${i}));}`;this.shafts=cl({..._e,tD:{value:this.main.depthTexture},uInv:{value:new dt},uF:{value:0}},bt+r+`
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
      }`),this.blur=cl({t:{value:null},s:{value:new Ne},k:{value:0}},`uniform sampler2D t;uniform vec2 s;uniform float k;
      void main(){vec4 c=vec4(0.);float w=0.,d0=texture2D(t,u).a;for(int i=-5;i<=5;i++){float f=float(i);vec4 x=texture2D(t,u+s*f);float g=exp(-f*f*.09)*mix(1.,exp(-abs(x.a-d0)*1.6),k);c+=x*g;w+=g;}gl_FragColor=vec4(c.rgb/w,k>.5?d0:1.);}`),this.copy=cl({t:{value:this.main.texture},l:{value:2}},"uniform sampler2D t;uniform float l;void main(){gl_FragColor=vec4(clamp(textureLod(t,u,l).rgb,0.,14.),1.);}"),this.final=cl({t:{value:this.main.texture},tD:{value:this.main.depthTexture},tR:{value:this.ray.texture},tQ:{value:this.q.texture},tE:{value:this.e.texture},px:{value:new Ne},exposure:{value:1},time:_e.uTime,near:{value:1},night:{value:0},grain:{value:1}},r+`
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
      }`),this.grow=cl({t:{value:null},time:_e.uTime},`uniform sampler2D t;uniform float time;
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
      }`),this.small=new Tt(4,4,{depthBuffer:!1}),this.out=null,this.f=0}part(e){this.cut=e;for(let t of[this.main,this.ray,this.ray2,this.q,this.q2,this.e,this.e2])t.scissorTest=e<1,t.scissor.set(0,0,t.width,Math.ceil(t.height*e))}size(e,t,i=1){this.w=e,this.h=t,this.main.setSize(e,t);let s=(r,o,a)=>{for(let h of[r,o])h.setSize(Math.max(2,Math.ceil(e/a)),Math.max(2,Math.ceil(t/a)))};s(this.ray,this.ray2,3),s(this.q,this.q2,4),s(this.e,this.e2,16),this.part(i),this.final.mat.uniforms.px.value.set(1/e*t/900,1/t*t/900)}go(e,t){this.gl.setRenderTarget(t),this.gl.render(e,ed)}soften(e,t,i,s=1){let r=this.blur.mat.uniforms;r.k.value=i,r.t.value=e.texture,r.s.value.set(s/e.width,0),this.go(this.blur,t),r.t.value=t.texture,r.s.value.set(0,s/e.height),this.go(this.blur,e)}finish(e=null){let t=this.cam,i=this.shafts.mat.uniforms;i.uInv.value.multiplyMatrices(t.matrixWorld,t.projectionMatrixInverse),i.uF.value=this.f++%8,ed.position.copy(t.position),ed.updateMatrixWorld(),this.go(this.shafts,this.ray),this.soften(this.ray,this.ray2,1),this.copy.mat.uniforms.t.value=this.main.texture,this.copy.mat.uniforms.l.value=2,this.go(this.copy,this.q),this.soften(this.q,this.q2,0),this.copy.mat.uniforms.t.value=this.q.texture,this.copy.mat.uniforms.l.value=0,this.go(this.copy,this.e),this.soften(this.e,this.e2,0,1.2),this.go(this.final,e)}};function um(n=6500){let e=new Ds;e.setAttribute("position",new Fe([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);let t=3,i=()=>(t=t*16807%2147483647)/2147483647;e.setAttribute("sd",new Zn(Float32Array.from({length:n*4},i),4)),e.instanceCount=n;let s=new Ue(e,new Xt({top:12,uniforms:_e,transparent:!0,depthWrite:!1,blending:hs,blendSrc:Fs,blendDst:ss,vertexShader:bt+`attribute vec4 sd;varying vec2 q;varying vec4 c;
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
      }`,fragmentShader:"varying vec2 q;varying vec4 c;void main(){float r=dot(q,q);float a=exp(-r*3.6)*(1.-smoothstep(.7,1.,r));gl_FragColor=c*a;}"}));return s.frustumCulled=!1,s.renderOrder=20,s}var{sin:Bh,cos:td,PI:Oh,abs:gs,sign:fm,max:vs,min:qr,pow:Wn,sqrt:Vh}=Math,Gs=n=>n.trim().split(/\s+/).map(e=>e.split(":").map(Number)),ub={bass:{top:Gs("0:0 .03:.022 .07:.041 .12:.060 .18:.083 .25:.106 .32:.122 .4:.128 .5:.121 .6:.099 .7:.069 .78:.052 .83:.049 .88:.054"),bot:Gs("0:-.022 .03:-.054 .07:-.074 .12:-.089 .18:-.103 .25:-.115 .35:-.126 .45:-.121 .55:-.104 .65:-.078 .75:-.054 .81:-.047 .88:-.052"),wid:Gs("0:.020 .03:.040 .07:.053 .12:.062 .18:.071 .25:.077 .35:.076 .5:.064 .6:.049 .7:.032 .8:.017 .88:.0025"),eye:[.098,.021,.0155],mouth:[.132,-.046,-.006],op:.272,fins:[["d1",.33,.52,[.03,.054,.058,.054,.046,.034,.022],10],["d2",.525,.715,[.056,.083,.086,.078,.06,.036],0],["an",.585,.715,[.036,.066,.074,.066,.04],0]],tail:[.845,.118,.022,.05],pel:[.305,-.112,.024,.1,.046],pec:[.292,-.018,.062,.112,.062]},wperch:{top:Gs("0:0 .03:.021 .08:.047 .14:.078 .2:.109 .27:.137 .34:.149 .42:.145 .52:.121 .62:.091 .7:.063 .76:.049 .81:.046 .87:.052"),bot:Gs("0:-.014 .03:-.034 .08:-.058 .14:-.080 .2:-.098 .28:-.115 .36:-.122 .46:-.118 .55:-.100 .63:-.075 .7:-.055 .76:-.046 .81:-.044 .87:-.050"),wid:Gs("0:.009 .03:.023 .08:.038 .15:.050 .25:.058 .38:.057 .5:.047 .62:.033 .72:.020 .8:.012 .87:.002"),eye:[.076,.02,.0165],mouth:[.064,-.025,-.005],op:.238,fins:[["d1",.272,.468,[.045,.092,.115,.108,.09,.062,.03],9],["d2",.478,.668,[.088,.094,.08,.062,.046,.036],0],["an",.565,.69,[.05,.088,.08,.058,.04],0]],tail:[.835,.125,.058,.03],pel:[.278,-.11,.02,.118,.04],pec:[.25,-.034,.048,.14,.046]},sunfish:{top:Gs("0:0 .03:.034 .07:.068 .12:.106 .18:.147 .26:.187 .35:.205 .45:.199 .55:.167 .64:.120 .72:.075 .78:.058 .82:.058 .88:.064"),bot:Gs("0:-.016 .03:-.046 .07:-.078 .12:-.110 .18:-.140 .27:-.170 .37:-.182 .48:-.172 .57:-.140 .65:-.100 .72:-.066 .78:-.054 .82:-.054 .88:-.060"),wid:Gs("0:.010 .03:.027 .08:.044 .15:.056 .28:.064 .42:.057 .55:.041 .68:.024 .78:.013 .88:.002"),eye:[.096,.026,.0205],mouth:[.056,-.02,-.005],op:.262,fins:[["d1",.29,.495,[.052,.078,.086,.088,.086,.084,.084],10],["d2",.497,.685,[.092,.118,.126,.112,.078,.044],0],["an",.545,.69,[.066,.104,.116,.1,.056],0]],tail:[.845,.124,.028,.05],pel:[.312,-.172,.022,.146,.048],pec:[.288,-.036,.058,.2,.056]}};function nd(n){let e=n.length,t=[],i=[];for(let s=0;s<e-1;s++)t.push((n[s+1][1]-n[s][1])/(n[s+1][0]-n[s][0]));for(let s=0;s<e;s++)i.push(s===0?t[0]:s===e-1?t[e-2]:t[s-1]*t[s]<=0?0:2*t[s-1]*t[s]/(t[s-1]+t[s]));return s=>{if(s<=n[0][0])return n[0][1];if(s>=n[e-1][0])return n[e-1][1];let r=0;for(;s>n[r+1][0];)r++;let o=n[r+1][0]-n[r][0],a=(s-n[r][0])/o,h=a*a,l=h*a;return(2*l-3*h+1)*n[r][1]+(l-2*h+a)*o*i[r]+(3*h-2*l)*n[r+1][1]+(l-h)*o*i[r+1]}}var fb=(n,e)=>{let t=vs(0,qr(1,e))*(n.length-1),i=qr(n.length-2,t|0);return n[i]+(n[i+1]-n[i])*(t-i)},qo=.4;function dm(n,e=1){let t=ub[n],i=nd(t.top),s=nd(t.bot),r=nd(t.wid),[o,a,h]=t.mouth,l=t.top.at(-1)[0],d=Z=>h+(a-h)*Wn(qr(1,Z/o),1.15),u=()=>({p:[],n:[],uv:[],d:[],h:[],i:[]}),m=(Z,ie,oe,D,ue,O,Y,ne,xe,be=0,ke=0,Ze=0)=>{Z.p.push(qo-ie,oe,D),Z.uv.push(ue,O),Z.d.push(Y,ie,ne,xe),Z.h.push(qo-be,ke,Ze)},c=u(),v=u(),p=vs(16,Math.round(40*e)),g=(Z,ie,oe,D,ue,O,Y,ne=0)=>{for(let xe=0;xe<p;xe++){let be=xe/p*2*Oh,ke=td(be),Ze=Bh(be),U=.92,Je=ke>0?Y+(oe-Y)*Wn(ke,U):Y-(Y-D)*Wn(-ke,U),Ae=ue*fm(Ze)*Wn(gs(Ze),U),Re=Je;ne&&ke*ne>0&&(Re=Y+(Je-Y)*.25-ne*.55*(oe-D)*(1-(Ae/ue)**2)*gs(ke)),m(Z,ie,Re,Ae,ie,1-gs(be/Oh-1),ne&&ke*ne>.25?3:O,0,0,o,a,0)}},f=(Z,ie,oe)=>{for(let D=0;D<oe-1;D++)for(let ue=0;ue<p;ue++){let O=ie+D*p+ue,Y=ie+D*p+(ue+1)%p;Z.i.push(O,O+p,Y,Y,O+p,Y+p)}},x=Math.round(104*e),b=[];for(let Z=0;Z<=x;Z++){let ie=Z/x;b.push(l*(ie*.55+.45*ie*ie))}b[0]=5e-4;let y=0;for(let Z of b){let ie=vs(0,qr(1,(Z-o)/.02)),oe=Z<o,D=i(Z),ue=s(Z),O=oe?d(Z)-.002:d(o)+(ue-d(o))*Vh(ie),Y=Vh(qr(1,Z/.018+.02)),ne=r(Z)*1*(.35+.65*Y),xe=oe?O+(D-O)*.22:(D+O)/2*(.35+.65*ie)+(O+(D-O)*.22)*.65*(1-ie),be=1+.045*vs(0,1-gs((Z-t.op+.035)/.06));g(c,Z,oe?O+(D-O)*(.55+.45*Y):D,O,ne*be,0,xe)}f(c,y,b.length),c.p.push(qo+6e-4,(i(0)+h)/2,0),c.uv.push(0,.4),c.d.push(0,0,0,0),c.h.push(qo-o,a,0);{let Z=c.p.length/3-1;for(let ie=0;ie<p;ie++)c.i.push(Z,ie,(ie+1)%p)}let A=Math.round(20*e),S=c.p.length/3,R=-.006;for(let Z=0;Z<=A;Z++){let ie=Z/A,oe=R+(o+.035-R)*ie,D=vs(0,oe),ue=Vh(qr(1,ie*5+.03)),O=d(D)-.001-.01*vs(0,ie-.72),Y=s(D)*(1-.04*ie),ne=O+(Y-O)*(.35+.65*ue);g(c,oe,O,ne,r(vs(.006,D))*.97*(.3+.7*ue)*(1-.12*ie),1,O-(O-ne)*.18,1)}f(c,S,A+1);{let Z=c.p.length/3;m(c,R-.001,h-.008,0,0,.9,1,0,0,o,a,0);for(let ie=0;ie<p;ie++)c.i.push(Z,S+ie,S+(ie+1)%p)}let[_,M,w]=t.eye,C=i(_),P=_<o?d(_):s(_),k=_<o?P+(C-P)*.22:(C+P)/2,F=Wn(vs(0,(M-k)/(C-k)),1/.92),G=r(_)*Wn(Vh(vs(0,1-F*F)),.92);for(let Z of[-1,1]){let ie=c.p.length/3,oe=Math.round(20*e),D=7;for(let ue=0;ue<=D;ue++)for(let O=0;O<=oe;O++){let Y=ue/D*1.45,ne=O/oe*2*Oh,xe=Bh(Y)*w;m(c,_+td(ne)*xe,M+Bh(ne)*xe,Z*(G-w*.42+td(Y)*w*.72),0,0,2,ue/D,ne)}for(let ue=0;ue<D;ue++)for(let O=0;O<oe;O++){let Y=ie+ue*(oe+1)+O,ne=Y+oe+1;Z<0?c.i.push(Y,Y+1,ne,Y+1,ne+1,ne):c.i.push(Y,ne,Y+1,Y+1,ne,ne+1)}}let V=(Z,ie,oe,D,ue)=>{let O=v.p.length/3;for(let Y=0;Y<=ie;Y++)for(let ne=0;ne<=oe;ne++){let xe=Y/ie,be=ne/oe,[ke,Ze,U]=D(xe,be),Je=ue?ue(xe):[D(xe,0)[0],D(xe,0)[1],0];m(v,ke,Ze,U,xe,be,Z,be,xe,...Je)}for(let Y=0;Y<ie;Y++)for(let ne=0;ne<oe;ne++){let xe=O+Y*(oe+1)+ne,be=xe+oe+1;v.i.push(xe,be,xe+1,xe+1,be,be+1)}},$=e>.7?1:.5;for(let[Z,ie,oe,D,ue]of t.fins){let O=Z==="an",Y=O?s:i,ne=O?-1:1,xe=O?.55:ue?.28:.55;V({d1:4,d2:5,an:7}[Z],ue?ue*6:Math.round(26*$),Math.round(8*$),(be,ke)=>{let Ze=ie+(oe-ie)*be,U=fb(D,be);if(ue){let Ae=gs(be*ue-Math.round(be*ue))*2;U*=1-.2*Wn(Ae,1.4)}else U*=Wn(vs(0,1-Wn(gs(be*2-1),9)),.5)*.5+.5;let Je=Y(Ze)-ne*.01;return[Ze+ke*U*xe*(.6+.55*be),Je+ne*ke*(U+.01),0]})}{let[Z,ie,oe,D]=t.tail,ue=i(Z),O=s(Z);V(6,Math.round(36*$),Math.round(12*$),(Y,ne)=>{let xe=Y*2-1,be=(ue+O)/2+(ue-O)/2*xe*.92,ke=1-oe*(1-Wn(gs(xe),1.5))-D*Wn(gs(xe),7),Ze=ie*fm(xe)*Wn(gs(xe),.92),U=Wn(ne,.85);return[Z-.012+(ke-Z+.012)*ne,be+(Ze-be)*(U*.75+.25*ne*ne),0]},Y=>[Z,0,0])}for(let Z of[-1,1]){let[ie,oe,D,ue,O]=t.pel,[Y,ne,xe,be,ke]=t.pec;V(8,Math.round(12*$),Math.round(8*$),(Ze,U)=>{let Je=ue*(1-.45*Wn(Ze,1.6));return[ie+Je*U,oe+O*(.1+.55*U)*-Ze*1+.002,Z*(D+.01*U)]},()=>[ie,oe,Z*D]),V(9,Math.round(14*$),Math.round(9*$),(Ze,U)=>{let Je=be*(1-.55*Wn(gs(Ze-.32)/.68,2)),Ae=ke*(.24+.76*Bh(qr(1,U*.78+.06)*Oh*.62));return[Y+Je*U,ne+Ae*(.5-Ze),Z*(xe+.002)]},()=>[Y,ne,Z*(xe-.004)])}let B=Z=>{let ie=new Qe;return ie.setAttribute("position",new Fe(Z.p,3)),ie.setAttribute("uv",new Fe(Z.uv,2)),ie.setAttribute("aD",new Fe(Z.d,4)),ie.setAttribute("aH",new Fe(Z.h,3)),ie.setIndex(Z.i),ie.computeVertexNormals(),ie},te=new Float32Array(512*4);for(let Z=0;Z<512;Z++){let ie=Z/511*l;te.set([i(ie),s(ie),r(ie),ie<o?d(ie):9],Z*4)}let Q=new Si(te,512,1,sn,mi);return Q.needsUpdate=!0,{body:B(c),fins:B(v),prof:Q,end:l,spec:t}}var gm={bass:0,wperch:1,sunfish:5,fry:6},db={bass:[64,26],wperch:[48,20],sunfish:[40,24],fry:[50,20]},pb=`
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
}`;function mb(n,e,t){let i=t.spec,s=new cn,r=new yn(-1,1,1,-1,0,1),o=new Rt({vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:pb,depthTest:!1,uniforms:{prof:{value:t.prof},end:{value:t.end},opx:{value:i.op},pass:{value:0},sp:{value:gm[e]},eye:{value:new X(...i.eye)},scl:{value:new Ne(...db[e])},hinge:{value:new Ne(i.mouth[0],i.mouth[1])},tNoise:_e.tNoise}});s.add(new Ue(new Jt(2,2),o));let a=e==="fry"?256:2048,h=e==="fry"?64:640;return[0,1].map(l=>{let d=new Tt(a,h,{depthBuffer:!1,generateMipmaps:!0,minFilter:Ut,magFilter:Et,anisotropy:8});return o.uniforms.pass.value=l,n.setRenderTarget(d),n.render(s,r),n.setRenderTarget(null),d.texture})}var pm=`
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
}`,mm=`
varying vec3 vW;centroid varying vec3 vP,vN,vS;centroid varying vec4 vD,vC;centroid varying vec2 vUv;uniform sampler2D tSkin,tForm;uniform float uSp,uEnd,uLen;uniform vec3 uFin,uRay;uniform float uPale;
${It}
vec3 wet(vec3 N,vec3 V,vec3 alb,float gl,float sil,float ao,vec3 tr){
  vec3 c=lit(vP,N,V,alb,gl,0.,tr,ao);
  // Guanine plates stand upright in the skin and mirror the water at eye level.
  vec3 Q=normalize(mix(N,vS*sign(dot(vS,N)),.55));sil*=smoothstep(.0,.22,dot(Q,V)); // a plate that looks away mirrors nothing
  vec3 e=around(vP,reflect(-V,Q))*2.4+sunAt(vP)*.10*pow(max(dot(normalize(uSun+V),Q),0.),9.);
  return mix(c,e*mix(vec3(.75),alb*3.2,.55)*ao,sil);
}`;function vm(n,e,t){let[i,s]=mb(n,e,t),r={bass:[[.13,.125,.055],[.07,.07,.028]],wperch:[[.17,.165,.125],[.08,.08,.055]],sunfish:[[.16,.135,.045],[.075,.065,.02]],fry:[[.15,.14,.075],[.08,.075,.04]]}[e],o={..._e,tSkin:{value:i},tForm:{value:s},uSp:{value:gm[e]},uEnd:{value:t.end},uLen:{value:1},uHinge:{value:t.spec.mouth[0]},uWaves:{value:e==="pickerel"?.92:e==="sunfish"?1.15:1},uFin:{value:new X(...r[0])},uRay:{value:new X(...r[1])},uPale:{value:0}},a=new Xt({top:3,exact:!0,uniforms:o,side:Pt,vertexShader:bt+pm,fragmentShader:bt+mm+`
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
    }`.replace("instScale()","uLen")}),h=new Xt({top:3,exact:!0,uniforms:o,side:Pt,transparent:!0,depthWrite:!0,vertexShader:bt+pm,fragmentShader:bt+mm+`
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
    }`});return{body:a,fins:h}}var{sin:rd,cos:ym,PI:qh,hypot:gb,max:Gh,min:Hh,exp:_m,abs:t5,sqrt:n5,atan2:i5,asin:s5}=Math,re=(n=0,e=0,t=0)=>new X(n,e,t),Ee=(n,e,t)=>Gh(e,Hh(t,n)),pe=(n,e,t)=>n+(e-n)*t,tt=Gn.smoothstep,xi=n=>n-2*qh*Math.round(n/(2*qh)),Ge=(n,e)=>1-_m(-n/e),id=11,z=(n=1,e)=>{id=id*16807%2147483647;let t=id/2147483647;return e===void 0?t*n:n+(e-n)*t},Xr=n=>n[Math.floor(z()*n.length)],sd=Yt.b.clone().sub(Yt.a),vb=sd.lengthSq(),Qn=re(),Wh=re();function ei(n,e,t,i=.05){t.set(0,0,0);let s=rt(n.x,n.z)+e-n.y;s>0&&(t.y+=s);let r=n.y+i+e*.5;r>0&&(t.y-=r);let o=Ee(Qn.copy(n).sub(Yt.a).dot(sd)/vb,0,1);Wh.copy(Yt.a).addScaledVector(sd,o),Wh.y+=.1*rd(o*qh),Qn.copy(n).sub(Wh);let a=Qn.length(),h=Yt.r+e-a;h>0&&t.addScaledVector(Qn,h/Gh(a,.01));for(let[l,d,u,m]of Gr)Qn.set(n.x-l,(n.y-rt(l,d))/m,n.z-d),a=Qn.length(),h=u+e-a,h>0&&t.addScaledVector(Qn,h/Gh(a,.01));return Qn.set(n.x,n.y+1.12,n.z),a=Qn.length(),h=.42+e-a,h>0&&t.addScaledVector(Qn,h/Gh(a,.01)),t}var xb=re(),xm=re();function Xo(n,e,t,i,s,r,o){ei(n,s,r,o);for(let a of[i,t])ei(xb.copy(n).addScaledVector(e,a),s*.7,xm,-9).lengthSq()>r.lengthSq()&&r.copy(xm);return r}var zt=class extends Ue{constructor(e,t,i,s,r,o=1){let a=new Qe,h=(t+1)*(i+1),l=[],d=new Float32Array(h*2);for(let u of["position","normal"])a.setAttribute(u,new Bt(new Float32Array(h*3),3).setUsage(fs));for(let u=0;u<=t;u++)for(let m=0;m<=i;m++)if(d.set([m/i,u/t],(u*(i+1)+m)*2),u<t&&m<i){let c=u*(i+1)+m,v=c+i+1;l.push(c,c+1,v,v,c+1,v+1)}a.setAttribute("uv",new Bt(d,2)),a.setIndex(l),super(a,r),Object.assign(this,{pts:Array.from({length:e},()=>re()),seg:t,ring:i,rad:s,flat:o,up:re(0,1,0),frustumCulled:!1}),this.curve=new as(this.pts,!1,"centripetal")}update(){let e=this.geometry.attributes.position,t=this.geometry.attributes.normal,{seg:i,ring:s,rad:r,flat:o}=this;for(let a=0;a<=i;a++){let h=a/i;this.curve.getPoint(h,Qn);let l=this.curve.getTangent(h,Wh),d=this.side,u=d?d.dot(l):0,m=d?d.x-l.x*u:l.y*this.up.z-l.z*this.up.y,c=d?d.y-l.y*u:l.z*this.up.x-l.x*this.up.z,v=d?d.z-l.z*u:l.x*this.up.y-l.y*this.up.x,p=gb(m,c,v)||1,g=[m/p,c/p,v/p],f=[g[1]*l.z-g[2]*l.y,g[2]*l.x-g[0]*l.z,g[0]*l.y-g[1]*l.x],x=r(h),b=a*(s+1),y=typeof o=="function"?o(h):o;for(let A=0;A<=s;A++){let S=A/s*2*qh,R=ym(S),_=rd(S);e.setXYZ(b+A,Qn.x+x*(g[0]*_*y+f[0]*R),Qn.y+x*(g[1]*_*y+f[1]*R),Qn.z+x*(g[2]*_*y+f[2]*R)),t.setXYZ(b+A,g[0]*_/y+f[0]*R,g[1]*_/y+f[1]*R,g[2]*_/y+f[2]*R)}}e.needsUpdate=t.needsUpdate=!0}},Xh=class extends Ue{constructor(e=260){let t=new Ds;t.setAttribute("position",new Fe([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),t.instanceCount=e;let i=new Zn(new Float32Array(e*4),4).setUsage(fs),s=new Zn(new Float32Array(e*2),2).setUsage(fs);t.setAttribute("pa",i),t.setAttribute("pb",s),super(t,new Xt({top:12,uniforms:_e,transparent:!0,depthWrite:!1,blending:hs,blendSrc:Fs,blendDst:ss,vertexShader:bt+"attribute vec4 pa;attribute vec2 pb;varying vec2 q;varying vec3 vW;varying vec2 k;void main(){q=position.xy;k=pb;vW=pa.xyz;gl_Position=projectionMatrix*(viewMatrix*vec4(pa.xyz,1.)+vec4(position.xy*pa.w*vec2(1.,pb.x<.5?.84:1.),0.,0.));}",fragmentShader:bt+`varying vec2 q;varying vec3 vW;varying vec2 k;void main(){
        float r=length(q);if(r>1.||k.y<=0.)discard;vec3 V=normalize(cameraPosition-vW);
        if(k.x<.5){ // bubble: a bright rim that mirrors the light from above
          vec3 N=normalize(vec3(q,sqrt(1.-r*r)));vec3 w=(vec4(N,0.)*viewMatrix).xyz;
          vec3 c=around(vW,reflect(-V,w));float f=.10+.9*pow(r,3.5);c=c*f*2.2+sunAt(vW)*pow(max(dot(w,uSun),0.),40.)*1.6;
          float a=(.12+.62*pow(r,4.))*k.y*smoothstep(1.,.93,r);gl_FragColor=vec4(fog(c,vW)*a,a);
        }else{ float n=fbm(vec3(q*2.+k.x*7.,k.x*3.));float a=smoothstep(1.,.1,r+.7*(n-.5))*k.y*.5;
          vec3 c=vec3(.21,.155,.085)*(sunAt(vW)*.45+uSkyCol*down(vW.y)*.9);gl_FragColor=vec4(fog(c,vW)*a,a);}
      }`})),Object.assign(this,{a:i,b:s,n:e,k:0,frustumCulled:!1,renderOrder:12,P:Array.from({length:e},()=>({life:0}))})}add(e,t,i,s,r){let o=this.P[this.k++%this.n];Object.assign(o,{x:e.x,y:e.y,z:e.z,vx:t.x,vy:t.y,vz:t.z,size:i,life:s,age:0,kind:r,s:z()})}bubbles(e,t,i=.03,s=.004){for(let r=0;r<t;r++)this.add(re(e.x+z(-1,1)*i,e.y+z(-1,1)*i,e.z+z(-1,1)*i),re(z(-.04,.04),.1,z(-.04,.04)),s*z(.4,1.5),12,0)}silt(e,t,i=.05){for(let s=0;s<t;s++)this.add(re(e.x+z(-1,1)*i*.6,e.y+z(0,.5)*i,e.z+z(-1,1)*i*.6),re(z(-.03,.03),z(.005,.03),z(-.03,.03)),i*z(.6,1.2),z(3,6),1+z())}step(e){this.P.forEach((t,i)=>{if(t.life>0)if(t.age+=e,t.life-=e,t.kind<1){let s=Hh(.34,.12+t.size*26);t.vy+=(s-t.vy)*Ge(e,.12),t.x+=(t.vx+.03*rd(t.age*15+t.s*9))*e,t.z+=(t.vz+.03*ym(t.age*13+t.s*7))*e,t.y+=t.vy*e,t.y>-.004&&(t.life=0),this.a.setXYZW(i,t.x,t.y,t.z,t.size),this.b.setXY(i,0,1)}else{let s=_m(-e*1.3);t.vx*=s,t.vy*=s,t.vz*=s,t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e,this.a.setXYZW(i,t.x,t.y,t.z,t.size*(1+t.age*.5)),this.b.setXY(i,t.kind,Hh(1,t.age*5)*Hh(1,t.life/2)/(1+t.age*.45))}t.life<=0&&this.b.setXY(i,0,0)}),this.a.needsUpdate=this.b.needsUpdate=!0}};var{sin:kt,cos:hr,PI:ur,hypot:yb,max:Cn,min:Pi,exp:wm,abs:od,sqrt:Yh,atan2:$h,asin:_b}=Math,hl=new Zt,Yi=re(),ad=re(),kn=re(),Hs=class{constructor(e){Object.assign(this,{L:.3,pos:re(),yaw:0,pitch:0,roll:0,v:0,w:0,phase:z(9),amp:.1,bend:0,lag:0,jaw:0,gill:0,pecP:z(9),pecA:.6,pecW:.6,fin:.8,tone:z(),seed:z(),dir:re(1,0,0),go:0,turn:1.6,tau:.22,accel:.5,stride:.62,breath:1,nose:0,burst:0,coast:0,drift:re(),jawT:0,gillT:0,finT:.8,push:re(),alarm:0,away:re(),top:.05,hidden:!1,glide:!1,age:z(20),rowing:0},e),this.r=this.r||this.L*.16,this.home=this.pos.clone(),this.t=0,this.wait=0}heading(e=Yi){return e.set(hr(this.yaw)*hr(this.pitch),kt(this.pitch),-kt(this.yaw)*hr(this.pitch))}toward(e){this.dir.copy(e).sub(this.pos);let t=this.dir.length();return t>1e-5&&this.dir.divideScalar(t),t}flee(e,t=1){this.alarm>.35||(this.alarm=t*z(.7,1.1),this.away.copy(this.pos).sub(e),this.away.y*=.5,this.away.x+=z(-.1,.1),this.pos.z>-1.1&&this.away.z>0&&(this.away.x=(this.away.x<0?-1:1)*Cn(od(this.away.x),this.away.z),this.away.z=0),this.away.normalize(),this.burst=z(.1,.22),this.lag=0)}step(e){this.age+=e,this.t+=e;let t=this.go,i=this.turn,s=this.tau,r=this.dir;this.alarm>0&&(this.alarm-=e,r=this.away,t=Cn(t,5.5*Pi(2.4,Yh(.2/this.L))*tt(this.alarm,0,.5)+1),i=14,s=.05,this.finT=.1),this.burst>0&&(this.burst-=e,t=Cn(t,7*Pi(2.2,Cn(1,Yh(.2/this.L)))));let o=this.heed,a=o&&this.m!=="strike"&&this.m!=="coil"&&this.m!=="hooked"?o.length():0;a>.06&&(t=Cn(t,Pi(1.7,.25+1.5*a)*Pi(1.6,Yh(.4/this.L))));let h=this.heading(ad);this.L>.12?Xo(this.pos,h,-.38*this.L,.38*this.L,this.r,this.push,this.top):ei(this.pos,this.r,this.push,this.top),kn.copy(this.pos).addScaledVector(h,this.L*(.5+this.v/this.L*.35));let l=ei(kn,this.r*1.3,re(),this.top),d=Yi.copy(r).addScaledVector(l,9/Cn(this.L,.12)).addScaledVector(this.push,6/Cn(this.L,.12));a>.06&&d.addScaledVector(o,2.6),d.normalize();let u=$h(-d.z,d.x),m=Ee(_b(Ee(d.y,-1,1)),-.95,.8)*Pi(1,.25+this.v/this.L)+this.nose,c=xi(u-this.yaw),v=this.v/this.L<.15,p=i*(v?.55:1),f=(Ee(c*(i>8?12:2.6),-p,p)-this.w)*Ge(e,s);this.w+=f,this.yaw+=this.w*e,this.pitch+=(m-this.pitch)*Ge(e,i>8?.08:.45),this.roll+=(Ee(-this.w*.16*Pi(1.5,this.v/this.L),-.5,.5)+(this.list||0)-this.roll)*Ge(e,.25);let x=t;this.glide&&this.alarm<=0&&(this.coast-=e,this.coast<-this.on&&(this.coast=z(.4,1.3),this.on=z(.35,.9)),x*=this.coast>0?.62:1.45),this.on??(this.on=.6),x*=Cn(.35,1-od(c)*.35);let b=x*this.L,A=b>this.v?t>4?.06:this.accel:t<.05?.55:.9,S=this.v;this.v+=(b-this.v)*Ge(e,A),this.pos.addScaledVector(this.heading(ad),this.v*e).addScaledVector(this.drift,e).addScaledVector(this.push,Pi(1,e*7));let R=this.v/this.L,_=Ee((this.v-S)/e/this.L*.5,-.3,1.6),M=this.glide&&this.coast>0&&this.alarm<=0,w=R/this.stride*(1-this.rowing*.6)+.35+(this.fan||0)*1.1,C=M?.1:(this.fan||0)+Ee(.1+R*.55+_*.8,.08,1.5)*(1-this.rowing*.75);this.phase+=2*ur*Pi(w,14)*e,this.amp+=(C-this.amp)*Ge(e,.1),this.bend+=(Ee(-this.w*(i>8?.16:.36),-1.15,1.15)-this.bend)*Ge(e,.06),this.lag+=(Ee(f/e*.035,-.9,.9)-this.lag)*Ge(e,.07);let P=1-tt(R,.3,1.3);this.pecP+=e*2*ur*pe(.7,1.15+this.rowing*1.1,P)*(1+.3*kt(this.age*.7)),this.pecA+=(pe(.06,.72+this.rowing*.35,P)-this.pecA)*Ge(e,.3),this.pecW+=(pe(.1,.72,P)-this.pecW)*Ge(e,.3),this.fin+=(this.finT-this.fin)*Ge(e,.18);let k=this.age*2*ur*this.breath*(1+R*.15),F=.5+.5*kt(k);this.jaw+=(Cn(this.jawT,.045+.06*F)-this.jaw)*Ge(e,this.jawT>.3?.022:.07),this.gill+=(Cn(this.gillT,.25*(.5+.5*kt(k-1.3)))-this.gill)*Ge(e,.05)}write(e,t){hl.position.copy(this.pos),hl.rotation.set(this.roll,this.yaw,this.pitch,"YZX"),hl.scale.setScalar(this.hidden?0:this.L),hl.updateMatrix(),e.set(t,hl.matrix,[this.phase,this.amp,this.bend,this.lag],[this.jaw,this.gill,this.pecP,this.fin],[this.seed,this.pecA,this.pecW,this.tone])}mouth(e=re()){return this.heading(e).multiplyScalar(this.L*.4).add(this.pos)}};function ul(n,e,t,i,s=1){n.go=0;let r=n.seed*40,o=n.age;Yi.copy(t).sub(n.pos);let a=Yi.length();n.drift.lerp(Yi.multiplyScalar(Pi(.5,.05/Cn(a,.02))).add(ad.set(kt(o*.37+r)*.01,kt(o*.52+r*2)*.008,hr(o*.31+r)*.01).multiplyScalar(s)),Ge(e,.8)),a>n.L*.8?(n.toward(t),n.go=.35):i!==void 0&&n.dir.set(hr(i+.22*kt(o*.21+r)),.04*kt(o*.3+r),-kt(i+.22*kt(o*.21+r)))}var ld=[[-1.35,-1.02,-2.35,-.15],[.95,-1.42,-2.55,2.9],[-.55,-1.38,-2.75,.2],[2,-.72,-2.55,2.75],[-2.25,-.75,-2.9,-.2],[.35,-1.55,-2.2,3.3],[-.95,-.62,-1.75,-.35]],bb=[[.62,-1.78,-2.45,2.9],[.15,-1.72,-2.75,.3],[-.75,-1.74,-2.55,-.1],[1.35,-1.66,-2.75,2.7],[-1.45,-1.72,-2.9,.2]],bm=n=>n.act<.4?bb:ld,Yr=class extends Hs{constructor(e,t){super({L:e,pos:re(...ld[t*3%7]),turn:1.5,breath:.75,tone:.35+.3*z(),r:e*.15}),this.i=t,this.spot=ld[t*3%7],this.mood("hold",z(6,18)),this.hunger=z(.3,1)}mood(e,t=9){this.m=e,this.T=t,this.t=0,this.jawT=this.gillT=0,this.nose=0,this.finT=.85}settle(e){let t=bm(e);this.spot=t[(this.i*2+1)%t.length],this.pos.set(this.spot[0],this.spot[1],this.spot[2]),this.yaw=this.spot[3],this.v=0,this.hunger=z(.1,.6)*e.act,this.mood("hold",z(6,18)/e.act)}think(e,t){this.hunger=Pi(1.3,this.hunger+e/650*t.act**1.5*(1+.5*t.gloom));let i=t.bass.find(s=>s!==this&&!s.guards&&s.L>this.L*1.12&&s.pos.distanceTo(this.pos)<s.L*1.05&&s.m!=="strike");switch(i&&this.m!=="give"&&(this.away.copy(this.pos).sub(i.pos),this.mood("give",z(1.4,2.4))),this.m!=="hold"&&this.drift.multiplyScalar(wm(-e*3)),this.m){case"hold":{ul(this,e,kn.set(this.spot[0],this.spot[1],this.spot[2]),this.spot[3],1),this.finT=.8+.2*kt(this.age*.4);let s=this.hunger>.55&&t.dark<.8&&t.prey(this,this.L*3.4);if(s&&z()<e*.6){this.prey=s,this.mood("stalk",8);break}if(this.t>this.T){let r=z();r<.16?this.mood("yawn",1.9):r<.3&&this.pos.z>-3?this.mood("look",t.close&&t.act<.4?z(20,30):z(5,9)):this.move(t)}break}case"yawn":{ul(this,e,this.pos,void 0);let s=kt(ur*Ee(this.t/this.T,0,1))**1.6;this.jawT=s*.95,this.gillT=s*.9,this.nose=.1*s,this.finT=.6+.4*s,this.t>this.T&&this.mood("hold",z(10,25));break}case"look":{kn.set(.1*kt(this.seed*9),-1.12+.1*kt(this.age*.5),-.62-this.L*.5);let s=this.toward(kn);this.go=s>.25?.55:.02,s<.25&&(this.dir.set(-this.pos.x,.02,.6-this.pos.z).normalize(),ul(this,e,kn)),this.t>this.T&&this.move(t);break}case"move":{let s=this.toward(this.way[0]);this.go=this.pace*(.85+.15*kt(this.age*.8)),this.finT=.45,s<this.L*.7&&(this.way.shift(),this.way.length||this.mood("hold",z(14,40)/t.act));let r=this.hunger>.8&&t.dark<.8&&t.prey(this,this.L*2.6);r&&z()<e*.8&&(this.prey=r,this.mood("stalk",7)),this.t>40&&this.mood("hold",12);break}case"stalk":{if(!this.prey||this.prey.hidden||this.t>this.T){this.hunger-=.3,this.move(t);break}let s=this.toward(this.prey.pos);this.finT=.12,this.go=s>this.L*1.5?.75:.32,this.nose=0,s<this.L*(.95+.25*this.seed)&&od(xi($h(-this.dir.z,this.dir.x)-this.yaw))<.5&&this.mood("coil",.16);break}case"coil":{this.toward(this.prey.pos),this.go=0,this.finT=0,this.lag=pe(this.lag,this.seed>.5?1.2:-1.2,Ge(e,.05)),this.t>this.T&&(this.aim=this.prey.pos.clone(),this.mood("strike",.42));break}case"strike":{this.finT=0,this.t<.16&&this.aim.lerp(this.prey.pos,.3),this.toward(this.aim),this.t<.2&&(this.burst=.05);let s=this.mouth(),r=s.distanceTo(this.prey.pos);this.jawT=r<this.L*.55&&!this.bit||this.t>.1&&this.t<.24?1:0,this.gillT=this.t>.16&&this.t<.36?1:0,!this.bit&&this.prey.near&&t.scare(this.pos,this.L*2.2,this),!this.bit&&r<this.L*.24&&(this.bit=!0,z()<.45&&t.eat(this.prey,this),this.hunger=z(0,.3),s.y>-.09&&(rn(s.x,s.z,1.6),t.fx.bubbles(s,14,.05))),this.t>this.T&&(this.bit=!1,this.mood("swallow",2.2));break}case"swallow":{this.go=.25,this.dir.y*=.9;let s=this.t;this.jawT=s<1.4?.32*Cn(0,kt(s*9)):0,this.gillT=this.jawT*1.6,this.t>this.T&&(this.hunger>.5?this.mood("hold",8):this.move(t));break}case"give":{this.dir.copy(this.away).normalize(),this.dir.y*=.3,this.go=1.3*(1-this.t/this.T)+.3,this.finT=.2,this.t>this.T&&this.move(t);break}}}move(e){let t=bm(e).filter(a=>a!==this.spot&&!e.bass.some(h=>h!==this&&h.spot===a)),i=e.room.who(this,["loon","beaver"],3),s=i&&t.filter(a=>yb(a[0]-i.pos.x,a[2]-i.pos.z)>1.3);s?.length&&(t=s),this.spot=Xr(t),this.pace=z(.35,.75)*pe(.42,1,e.act);let r=re(this.spot[0],this.spot[1],this.spot[2]),o=this.pos;if(this.way=[],e.act<.4)return e.close&&z()<.35&&this.way.push(re(z(-.7,.7),z(-.75,-.5),z(-1.3,-1))),this.way.push(r),this.mood("move");if(z()<.5)this.way.push(re(z(-.9,.9),z(-1.3,-.8),z(-1.2,-1.9)));else if(z()<.4){let a=z()<.5?-1:1;this.way.push(re(a*z(2.6,3.4),z(-1.2,-.7),z(-1.8,-3)))}o.x*r.x<0&&this.way.push(re((o.x+r.x)/2,-1,-2-.4*z())),this.way.push(r),this.mood("move")}},Zh=class extends Yr{constructor(e,t,i){super(e,t),this.brood=i,this.spot=null,this.pos.copy(i.at).add(re(.4,-.05,.1)),this.ph=z(6),this.side=1,this.rest=6,this.mood("guard")}get guards(){return this.family}back(e){this.mood("guard"),this.calm=z(7,18),this.ph=$h((this.pos.z-e.z)/.3,(this.pos.x-e.x)/.38)}settle(e){if(!this.family)return super.settle(e);this.pos.copy(this.brood.at).add(re(.3,.02,.08)),this.v=0,this.mood("guard")}think(e,t){if(this.fan=0,!this.family)return super.think(e,t);let i=this.family==="nest",s=this.brood.at;if(this.drift.multiplyScalar(wm(-e*2)),this.rest-=e,this.m!=="charge"&&(this.calm=(this.calm??5)-e,this.calm<0)){let o=(h,l)=>!h.hidden&&h.pos.distanceTo(s)<l,a=t.bass.find(h=>h!==this&&o(h,.72))||t.perch.fish.find(h=>o(h,.55))||[t.sunfish,t.turtle].find(h=>o(h,.55));a&&(this.foe=a,this.mood("charge",1.3))}if(this.m==="charge"){let o=this.toward(this.foe.pos);if(this.go=4.2,this.finT=1,this.gillT=.75,this.jawT=o<this.L?.35:0,this.brood.panic=Cn(this.brood.panic,.8),o<this.L*.75){let a=this.foe;a instanceof Yr&&(a.away.copy(a.pos).sub(this.pos),a.mood("give",2.4)),a.flee?.(this.pos,.8),t.perch.fish.includes(a)&&t.perch.scare(this.pos,.5),this.back(s)}else(this.t>this.T||this.pos.distanceTo(s)>1.15)&&this.back(s);return}this.rest<-z(6,30)&&(this.rest=z(5,14)),z()<e*.04&&(this.side*=-1),this.rest<0&&(this.ph+=e*.42*this.side),kn.set(s.x+.38*hr(this.ph),s.y-.05+.06*kt(this.age*.3),s.z+.3*kt(this.ph)),kn.y=Cn(kn.y,rt(kn.x,kn.z)+this.L*.24),i&&(kn.set(s.x+.13*hr(this.ph),s.y+.06+.02*kt(this.age*.4),s.z+.11*kt(this.ph)),this.finT=1,this.nose=-.1,this.fan=this.rest>0?.55+.25*kt(this.age*.6):.1);let r=kn.distanceTo(this.pos);this.finT=.95,this.rest>0&&r<.3?ul(this,e,kn,$h(-(this.pos.z-s.z),this.pos.x-s.x)+1.1*this.side,.8):(this.toward(kn),this.go=Ee(r*2.6,.18,1.6))}},fl=class{constructor(e,t,i){Object.assign(this,{sep:1,align:1,hold:1,speed:1.1,feed:.02,spread:.5},i),this.fish=Array.from({length:e},(s,r)=>t(r)),this.at=this.fish[0].pos.clone(),this.goal=this.at.clone(),this.t=0,this.panic=0,this.way=[]}step(e,t){if(this.off)return;this.base??(this.base=this.speed),this.speed=this.base*pe(.4,1,t.act),this.t+=e,this.panic=Cn(0,this.panic-e*.35),this.brain(e,t,this);let i=this.fish,s=this.mid??(this.mid=re()),r=re();s.set(0,0,0);let o=0;for(let h of i)!h.hidden&&h.pos.distanceTo(this.goal)<2.2&&(s.add(h.pos),o++);o||(s.copy(this.goal),o=1),s.divideScalar(o),this.at.copy(s);let a=t.room.around(this.at,this.spread*2.2+1);i.forEach((h,l)=>{if(h.hidden){if(h.out)return;if((h.gone-=e)<0){let g=Ee(this.goal.z,-3.2,-1.8),f=(this.goal.x<0?-1:1)*t.edge(g,.35);h.hidden=!1,h.pos.set(f,this.goal.y,g),h.v=0,h.busy=0,h.yaw=f>0?ur:0}return}let d=re(),u=re(),m=0,c=h.L*3.2;for(let g of i){if(g===h||g.hidden)continue;let f=h.pos.x-g.pos.x,x=h.pos.y-g.pos.y,b=h.pos.z-g.pos.z,y=Yh(f*f+x*x*1.6+b*b);if(y<c){let A=h.L*1.15*this.sep*(1-.4*this.panic);if(y<A){let S=(A-y)/A/Cn(y,.01);d.x+=f*S,d.y+=x*S,d.z+=b*S}g.heading(Yi),u.add(Yi),m++}}let v=kn.set(kt(h.seed*50+this.t*.11),.45*kt(h.seed*90+this.t*.13),hr(h.seed*70+this.t*.09)).multiplyScalar(this.spread*(1-.55*this.panic)*(.5+h.seed*.5));r.copy(this.goal).add(v).sub(h.pos);let p=r.length();if(r.normalize(),h.act?.(e,t,this),h.busy>0){h.busy-=e,h.step(e);return}if(h.dir.copy(r).multiplyScalar(this.hold*Pi(1.2,p/this.spread*.8)).addScaledVector(d,2.2),m&&h.dir.addScaledVector(u,this.align*.9/m),h.dir.y*=.3,h.heading(Yi),h.dir.addScaledVector(Yi,.55),h.dir.normalize(),h.go=this.speed*(1+this.panic*1.6)*Ee(.55+p/this.spread*.5,.5,1.7)*(.88+.24*h.seed),h.finT=this.panic>.3?.15:.45+.3*kt(h.age*.3+h.seed*9),h.jawT=0,h.nose=0,a.length){let g=t.room.part(h,a,e);g>.04&&(h.go*=1+g,h.snap=0,g>.5&&(h.finT=.15,this.panic=Cn(this.panic,.35*g)))}z()<e*this.feed*t.act&&(h.snap=.01),h.snap&&(h.snap+=e,h.dir.y+=h.up??(h.up=z(-.5,.9)),h.go*=1.35,h.jawT=h.snap>.3&&h.snap<.4?.8:0,h.gillT=h.snap>.38&&h.snap<.5?.7:0,h.snap>.6&&(h.snap=0,h.up=void 0)),h.step(e)})}scare(e,t){if(this.off)return;let i=!1;for(let s of this.fish)!s.hidden&&s.pos.distanceTo(e)<t+s.L&&(s.flee(e),i=!0);return i&&(this.panic=1),i}},Mm=(n,e)=>function(t,i,s){s.way.length||(s.way=n().map(a=>re(...a)),s.goal.copy(s.at));let r=s.way[0],o=Yi.copy(r).sub(s.goal).length();s.goal.addScaledVector(Yi.normalize(),Pi(o,s.speed*s.fish[0].L*(1+s.panic*1.5)*t*(s.goal.distanceTo(s.at)>.9?.3:1.05))),o<(e||.25)&&s.way.shift()},Jh=class extends Hs{constructor(e){super({L:e,pos:re(7,-1,-3),turn:2.2,breath:1.1,rowing:1,r:e*.24,away1:z(3600,10800),m:"out"})}call(){this.m==="out"&&(this.away1=0)}think(e,t){if(this.m==="out"){if(this.pos.set(7,-1,-3),this.go=0,t.here.sunfish&&(this.away1-=e)<0){let i=this.s=z()<.5?-1:1;this.pos.set(i*t.edge(-1.8,.3),-1.1,-1.8),this.yaw=i>0?ur:0,this.way=[re(i*.85,-1.15,-1.7),re(-.2*i,-1,-1.25),re(-.55,-1.25,-1.6),re(.45,-1.35,-1.5),re(-.75,-.8,-1.6),re(-i*t.edge(-2,.5),-1,-2)],this.m="go"}return}if(this.finT=.95,this.m==="go"){let i=this.toward(this.way[0]);this.go=1,i<.1&&(this.way.shift(),this.t=0,this.way.length?(this.m="pick",this.T=z(5,11),this.at=this.pos.clone(),this.face=z(-ur,ur)):(this.m="out",this.away1=z(5400,14400)))}else{ul(this,e,this.at,this.face,1.2);let i=this.t%3.4;i>2.6?(this.go=.5,this.jawT=i>2.95&&i<3.08?.9:0,this.gillT=i>3.05&&i<3.2?.8:0):this.jawT=this.gillT=0,this.t>this.T&&(this.m="go")}}};var{sin:pn,cos:xs,PI:$i,max:Sm,min:dl,abs:Tm,atan2:wb,asin:Mb,hypot:Sb}=Math,ys=re(),Yo=re(),pl=re(),ti=24,yi=-.82,$o=.44;function Am(n){let e=Array.from({length:ti},(W,ve)=>re(pe(yi,$o,ve/(ti-1)),0,0)),t=Array.from({length:ti},()=>new Ne),i={uP:{value:e},uA:{value:t},uAir:{value:1},uPh:{value:new Ne}},s=`uniform vec3 uP[${ti}];uniform vec2 uA[${ti}];`,r=`
    float k=clamp((q.x-(${yi}))/${($o-yi).toFixed(3)},0.,1.)*${(ti-1).toFixed(1)};int i=int(min(k,${(ti-2).toFixed(1)}));float w=k-float(i);
    vec2 a=mix(uA[i],uA[i+1],w);vec2 c=cos(a),s=sin(a);vec3 e=vec3(-q.y*s.x,q.y*c.x,q.z);e=vec3(e.x*c.y+e.z*s.y,e.y,-e.x*s.y+e.z*c.y)+mix(uP[i],uP[i+1],w);
    vec3 m=vec3(n.x*c.x-n.y*s.x,n.x*s.x+n.y*c.x,n.z);m=vec3(m.x*c.y+m.z*s.y,m.y,-m.x*s.y+m.z*c.y);P=(M*vec4(e,1.)).xyz;N=mat3(M)*m;`,o=new lt,a=new lt,h=new lt;a.add(h),o.add(a);let l=It+`uniform float uAir;varying vec3 vT;
    float kk(float f,float fw){return clamp(1.5-fw*f*1.25,0.,1.);}
    // Hair height at a point of the skin (metres along and across the hair), 0.5 where a pixel holds many hairs
    float hairs(float lay,float rg,float sg,float fw){float a=vn(vec3(lay*36.,rg*190.,sg)),b=vn(vec3(lay*58.,rg*520.,sg+3.)),c=vn(vec3(lay*90.,rg*1250.,sg+9.));
      return .5+(a-.5)*.42*kk(190.,fw)+(b-.5)*.62*kk(520.,fw)+(c-.5)*.60*kk(1250.,fw);}`,d=`vec3 T1=normalize(vT+N*(.10+.30*(hair-.5))),T2=normalize(vT-N*(.12+.30*(hair-.5)));float th1=dot(T1,H1),th2=dot(T2,H1);
      vec3 S1=sunAt(vW)*max(dot(N,uSun)+.25,0.),K1=uSkyCol*down(vW.y)*skyVis(vW);float up=pow(max(N.y,0.),2.);
      float ax=dot(vT,normalize(V+vec3(0.,1.,0.))),k1=pow(1.-min(th1*th1,1.),42.),k2=pow(1.-min(th2*th2,1.),11.),k3=pow(1.-min(ax*ax,1.),9.);
      c+=vX.x*ao*(S1*(k1*.035+k2*.32*alb)+K1*up*k3*(.030+.030*uAir+.50*alb));`,u=14,m=ni([[-.5,0,.02,.018,.034],[-.468,.002,.034,.032,.048],[-.425,.005,.06,.056,.078],[-.37,.008,.086,.08,.106],[-.3,.009,.107,.1,.128],[-.21,.008,.12,.114,.138],[-.11,.005,.122,.12,.138],[-.01,.001,.115,.119,.129],[.08,-.002,.102,.11,.116],[.15,-.003,.089,.099,.103],[.21,0,.081,.09,.096],[.26,.004,.077,.085,.092],[.3,.003,.071,.08,.085],[.335,-.002,.06,.072,.072],[.365,-.008,.048,.064,.059],[.385,-.012,.041,.057,.051],[.398,-.014,.034,.049,.044],[.405,-.016,.023,.036,.032],[.4085,-.017,.011,.019,.017],[.4095,-.0175,3e-4,3e-4,3e-4]],60,8,.94);{let W=m.attributes.position,ve=m.attributes.normal,he=[[-.275,-.04,.105,.105,.07,.06,.021],[-.165,-.07,.11,.03,.06,.05,-.007],[.085,-.05,.095,.06,.06,.05,.01],[.165,.07,.03,.035,.05,.09,-.007],[.285,-.036,.075,.042,.042,.04,.012],[.332,.042,.042,.02,.014,.022,.005],[.343,.024,.062,.012,.01,.02,-.0045],[.374,.022,.045,.024,.018,.02,-.007],[.396,-.022,.032,.016,.018,.022,.006],[.402,-.04,0,.014,.02,.006,-.005],[.38,-.066,0,.024,.016,.03,-.005]];for(let ye=0;ye<W.count;ye++){let ze=W.getX(ye),Te=W.getY(ye),N=Tm(W.getZ(ye)),E=0;for(let[j,T,I,H,q,K,ce]of he)E+=ce*Math.exp(-(((ze-j)/H)**2+((Te-T)/q)**2+((N-I)/K)**2));W.setXYZ(ye,ze+ve.getX(ye)*E,Te+ve.getY(ye)*E,W.getZ(ye)+ve.getZ(ye)*E)}m.computeVertexNormals()}let c=(W,ve)=>{let he=m.attributes.position,ye=re(),ze=9;for(let Te=0;Te<he.count;Te++)if(he.getZ(Te)>0){let N=(he.getX(Te)-W)**2+(he.getY(Te)-ve)**2;N<ze&&(ze=N,ye.set(he.getX(Te),he.getY(Te),he.getZ(Te)))}return ye},v=(W,ve)=>Un(W,"sh",1,Array.from({length:ve},(he,ye)=>1-ye/(ve-1))),p=W=>{let ve=new dt;for(let he=0;he<W.count;he++)W.setMatrixAt(he,ve);return W.frustumCulled=!1,W};v(m,u);let g=p(new fi(m,Ye({uniforms:i,a2c:!0,side:Wi,vd:s+"uniform vec2 uPh;varying vec3 vT;attribute float sh;",fd:l,v:`vec3 q=p;float len=mix(.0125,.0030,smoothstep(.19,.35,p.x))*smoothstep(-.505,-.43,p.x)*mix(1.,1.35,smoothstep(.5,.9,uv.y));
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
      N=bump(N,vW,.0012*hair+.0013*lock_,1.);gl=.08;ao=mix(.52,1.,sh);sil=(.015+.075*uAir)*(1.-.7*face)*smoothstep(.2,.9,hair*.5+lock_*.5);vec3 H1=normalize(uSun+V);`,post:d}),u));a.add(g);let f=new Ue(ni([[-.812,0,.0012,.0012,.006],[-.8,0,.0035,.0035,.034],[-.765,0,.0055,.0055,.056],[-.7,0,.008,.0075,.066],[-.63,0,.0105,.0095,.063],[-.565,0,.014,.012,.053],[-.515,0,.018,.0155,.042],[-.47,0,.024,.021,.038]],48,8,.8),Ye({uniforms:i,bulk:2,vd:s,v:`vec3 q=p;${r}`,fd:It,f:`vec2 h=vec2(vL.x*165.,vL.z*205.);h.y+=.5*mod(floor(h.x),2.);vec2 ce=fract(h)-.5;float fa=clamp(1.3-1.1*max(fwidth(h.x),fwidth(h.y)),0.,1.),sc=mix(.7,smoothstep(.54,.32,max(abs(ce.x),abs(ce.y)*1.05)),fa);
      float n=fbm(vL*38.);alb=mix(vec3(.026,.023,.021),vec3(.052,.046,.041),sc)*(.65+.7*n);alb=mix(alb,vec3(.080,.047,.026),smoothstep(-.540,-.485,vL.x+.020*fbm(vec3(vL.x*50.,vL.z*260.,vL.y*90.))));N=bump(N,vW,.0010*sc*fa+.0022*n,1.);gl=.50;`}));a.add(f);let x=.28,b=(W,ve,he,ye)=>(W.position.set(ve-x,he,ye),h.add(W),W),y=(W,ve,he,ye,ze,Te,N)=>{let E=b(new Ue(new ls(.5,20,14),W),ve,he,ye);return E.scale.set(ze,Te,N),E},A=Jo("vec3(.020,.010,.005)","r-.80"),S=Ye({bulk:2,fd:It,f:"float n=fbm(vL*26.),w=vn(vL*34.);alb=vec3(.020,.017,.016)*(.7+.7*n);N=bump(N,vW,.0007*w,1.);gl=.75;"}),R=Ye({f:"alb=vec3(.003);gl=.2;"}),_=Ye({f:"alb=vec3(.10,.085,.07);gl=.4;"}),M=Ye({fd:It,f:"float h=vn(vL*vec3(24.,9.,24.));alb=mix(vec3(.030,.020,.015),vec3(.075,.045,.026),h)*smoothstep(-.15,.5,vL.y+.35);N=bump(N,vW,.0012*h,1.);gl=.12;"});y(S,.401,.004,0,.03,.028,.036),y(S,.4075,-.008,0,.013,.024,.015);for(let W of[-1,1]){y(S,.403,0,W*.0135,.023,.022,.02),y(R,.4128,5e-4,W*.0125,.008,.007,.0085);let ve=c(.34,.0245),he=b(Ko(.0084,A),.34,.0245,W*(ve.z-.0018));he.rotation.y=W<0?$i-.4:.4;let ye=c(.268,.066),ze=b(new Ue(new ls(.5,22,14),M),.264,ye.y+.003,W*(ye.z+.001));ze.scale.set(.031,.037,.013),ze.rotation.set(W*.5,W*-.6,.4);for(let N=0;N<9;N++){let E=N%3,j=N/3|0,T=c(.392-.006*j,-.018-.008*E),I=new zt(3,8,4,q=>pe(95e-5,3e-4,q),_),H=.04+.012*j;I.pts[0].set(T.x-x,T.y,W*(T.z-.001)),I.pts[1].set(T.x-x-H*.35,T.y-.004-.004*E,W*(T.z+H*.55)),I.pts[2].set(T.x-x-H*1.05,T.y-.01-.01*E,W*(T.z+H*.85)),I.update(),h.add(I)}let Te=y(Ye({f:"alb=mix(vec3(.46,.17,.030),vec3(.60,.33,.10),smoothstep(-.4,.4,vL.y));gl=.6;"}),.3985,-.048,W*.0036,.006,.019,.0068);Te.rotation.z=-.1}let w=(W,ve,he,ye,ze)=>{let Te=new zt(W,ve,20,he,null);v(Te.geometry,7);let N={uK:{value:re(ye,ze[0],ze[1])}},E=p(new fi(Te.geometry,Ye({uniforms:{...i,...N},a2c:!0,vd:"uniform vec3 uK;varying vec3 vT;attribute float sh;",fd:l+"uniform vec3 uK;",v:"float len=uK.x*mix(1.,.25,uv.y);P=(M*vec4(p+n*len*sh,1.)).xyz;vX=vec4(sh,len,0.,0.);vT=normalize(cross(N,vec3(0.,0.,1.))+vec3(-.2,-.3,0.));",f:`float sh=vX.x,ring=vUv.x*uK.z,fw=min(fwidth(ring),.02),lay=vUv.y*uK.y+sh*vX.y*1.4,hair=hairs(lay,ring+.004*vn(vec3(lay*20.,ring*60.,1.)),2.,fw);alpha=sh<.01?1.:smoothstep(-.10,.13,(hair-.5)*1.5+.56-sh*.86);if(alpha<.04)discard;
        alb=mix(vec3(.040,.025,.016),mix(vec3(.092,.054,.030),vec3(.036,.026,.021),smoothstep(.45,.95,vUv.y)),smoothstep(.05,.85,sh))*(.80+.42*hair);N=bump(N,vW,.0010*hair,1.);gl=.10;ao=mix(.55,1.,sh);vec3 H1=normalize(uSun+V);`,post:d}),7));return o.add(E),Te},C=Ye({bulk:2,fd:It,f:"float n=fbm(vW*0.+vL*vec3(150.,150.,150.)),w=sin(vL.x*900.)*clamp(1.4-fwidth(vL.x)*700.,0.,1.);alb=vec3(.030,.024,.021)*(.65+.8*n);N=bump(N,vW,.0005*n+.00016*w,1.);gl=.42;"}),P=Ye({f:"float k=abs(fract(vUv.x+.5)-.5);alb=mix(vec3(.030,.024,.021),vec3(.052,.040,.034),smoothstep(.1,.4,k));tr=vec3(.050,.026,.016)*smoothstep(.12,.4,k);gl=.35;"}),k=(W,ve,he,ye,ze,Te,N)=>{let E=[],j=new lt,T=H=>W*(1-.13*H*H)*(H<-.6?.9:1);for(let H=0;H<5;H++){let q=H/2-1,K=q*ve,ce=T(q),me=new zt(6,22,10,ee=>ee<.86?pe(ye,ye*.66,ee/.86)*(1+.13*pn(ee*20)):ye*.5*(1-(ee-.86)/.14)+4e-4,null,.92);me.pts.forEach((ee,Se)=>{let Pe=Se/5*(1+ze);ee.set(xs(K)*ce*Pe,-he*W*Pe*Pe+(Pe<.95?ye*.35:0),pn(K)*ce*Pe)}),me.update(),E.push(me.geometry)}let I=ni(N.map(([H,q,K,ce,me])=>[H*W,q*W,K*W,ce*W,me*W]),20,4);return j.toes=new Ue(Kn([...E,I]),C),j.web=new Ue($r(5,W*.97,ve,he,Te),P),j.add(j.toes,j.web),o.add(j),j},F=[-1,1].map(W=>({s:W,leg:w(4,18,ve=>pe(.05,.0165,tt(ve,0,.8)),.007,[.18,.15]),foot:k(.158,.48,.12,.0098,.1,.13,[[-.1,.02,.02,.02,.03],[-.05,.02,.085,.075,.095],[.08,.02,.085,.07,.125],[.26,.01,.06,.05,.15],[.42,-.01,.03,.03,.12],[.5,-.02,.008,.008,.06]])})),G=[-1,1].map(W=>({s:W,leg:w(4,16,ve=>pe(.026,.0115,tt(ve,0,.85)),.006,[.12,.1]),foot:k(.043,.55,.62,.004,.26,.7,[[-.16,.02,.04,.04,.06],[-.08,.02,.15,.14,.19],[.12,0,.14,.12,.25],[.34,-.06,.1,.09,.22],[.44,-.1,.02,.02,.1]])})),V=new lt,$=Ye({fd:It,f:"float n=fbm(vec3(vUv.x*5.,vL.x*60.,vL.z*60.));alb=mix(vec3(.075,.062,.045),vec3(.17,.15,.115),n);float cut_=smoothstep(.030,.018,vUv.y)*step(.5,vX.x+1.);alb=mix(alb,vec3(.52,.40,.22),cut_);N=bump(N,vW,.0016*n,1.);gl=.15;"}),B=Ye({f:"alb=vec3(.060,.040,.028);gl=.2;"}),te=new zt(6,60,12,W=>pe(.0125,.0035,W)*(W<.03?pe(.35,1,W/.03):1),$);[[0,0,0],[-.17,.01,.028],[-.35,-.004,.044],[-.53,.02,.078],[-.72,.03,.088],[-.92,.062,.12]].forEach((W,ve)=>te.pts[ve].set(...W)),te.update(),V.add(te);let Q=[];for(let W=0;W<9;W++){let ve=.3+.075*W,he=W*2.4,ye=te.curve.getPoint(ve,re()),ze=pe(.26,.12,(ve-.3)/.7),Te=new zt(3,14,6,E=>pe(.003,.0011,E),B),N=re(-.8,.5*pn(he)+.12,.5*xs(he)).normalize();Te.pts[0].copy(ye),Te.pts[1].copy(ye).addScaledVector(N,ze*.5).add(re(-.02,.01,0)),Te.pts[2].copy(ye).addScaledVector(N,ze).add(re(-.05,.012,0)),Te.update(),V.add(Te);for(let E=0;E<5;E++){let j=new Jt(1,1,6,4),T=j.attributes.position,I=z(.04,.062);for(let q=0;q<T.count;q++){let K=T.getX(q)+.5,ce=T.getY(q)*2,me=.36*I*Math.pow(pn($i*dl(1,.04+K*.95)),.72);T.setXYZ(q,K*I,.1*I*ce*ce-.16*I*K*K,ce*me)}let H=new dt().makeRotationFromEuler(new Dn(z(-.7,.7),$i+z(-1,1),z(-.4,.4),"YZX")).setPosition(Te.curve.getPoint(.28+.18*E,re()));j.applyMatrix4(H),j.computeVertexNormals(),Q.push(j)}}let Z={uLeaf:{value:re(.05,.092,.018)}},ie=new Ue(Kn(Q),Ye({uniforms:Z,fd:"uniform vec3 uLeaf;",vd:"",v:"vec3 q=p;q.y+=.006*sin(uTime*5.+p.x*30.);P=(M*vec4(q,1.)).xyz;",f:"float r=abs(vUv.y-.5);alb=uLeaf*(.75+.5*fbm(vL*60.));alb=mix(alb,uLeaf*1.7,smoothstep(.05,.01,r)*.5);tr=uLeaf*.55;gl=.25;"}));V.add(ie),V.position.set(.386-x,-.046,0),h.add(V),V.visible=!1;let oe=new zt(6,48,16,W=>(.0165+.0016*pn(W*31)+.0012*pn(W*53+1))*(W<.08?.45+.55*Math.sqrt(W/.08):W>.88?.25+.75*Math.sqrt((1-W)/.12):1),Ye({fd:It,f:"vec2 h=vec2(vUv.x*5.,vUv.y*11.);h.x+=.5*mod(floor(h.y),2.);float n=fbm(vL*55.),d=length((fract(h)-.5)*vec2(1.,1.5))+.25*(n-.5),sc=smoothstep(.30,.20,d);alb=mix(vec3(.095,.062,.034),vec3(.045,.030,.018),sc)*(.55+.9*n);N=bump(N,vW,.0022*n-.0016*sc,1.);gl=.15;"}));[[.01,-.004,-.115],[.012,.002,-.06],[0,0,0],[-.008,-.007,.055],[-.004,-.002,.105],[-.022,.01,.15]].forEach((W,ve)=>oe.pts[ve].set(...W));for(let W=0;W<11;W++){let ve=oe.curve.getPoint(.1+.078*W,re()),he=z(.035,.085),ye=new zt(4,10,5,Te=>pe(.0013,4e-4,Te),B),ze=z(-.7,.7);ye.pts.forEach((Te,N)=>Te.set(ve.x-he*N/3*.8,ve.y-.012-he*(N/3)**1.4*.55,ve.z+ze*he*N/3)),ye.update(),oe.add(ye)}oe.update(),oe.position.set(.398-x,-.046,0),h.add(oe),oe.visible=!1,bn(o,0,1),g.layers.enable(2),f.layers.enable(2),o.visible=!1;let D={L:.55,group:o,hidden:!0,pos:re(9,-1,-3),yaw:0,pitch:0,roll:0,v:0,w:0,pv:0,m:"away",t:0,stroke:0,air:1,plan:[],n:0,hp:0,hy:0,wag:0,tp:0,tw:0,arch:0,dig:0,top:0,fold:1,kick:0,scareT:0,rear:{L:.5,pos:re(0,50,0),hidden:!0}},ue={cross:W=>[["swim",re(W*.75,-1.1,-1.72)],["swim",re(-W*.1,-1.32,-1.58)],["swim",re(-W*.9,-1.02,-1.85)]],carry:W=>[["swim",re(W*.7,-.92,-1.8)],["swim",re(-W*.25,-1.06,-1.62)],["swim",re(-W*1,-1.12,-1.95)]],dig:W=>{let ve=n.here.nest?.85:W*.42;return[["swim",re(ve+W*.8,-1.35,-2.45)],["swim",re(ve,0,-2.72)],["dig",z(7,10)],["swim",re(ve-W*.95,-1.15,-1.95)]]},surface:W=>[["float",re(W*.3,0,-1.72)],["dive"],["swim",re(-W*.5,-1.05,-1.72)]],slap:W=>[["float",re(W*.22,0,-1.78)],["slap"],["swim",re(-W*.45,-1.1,-1.8)]]},O=()=>n.iced?{carry:.6,cross:.25,dig:.15}:n.autumn?{carry:.6,surface:.15,dig:.15,cross:.1}:{surface:.3,dig:.3,cross:.25,carry:.11,slap:.04},Y=()=>{let W=Math.random();for(let[ve,he]of Object.entries(O()))if((W-=he)<0)return ve;return"cross"},ne=()=>{let W=D.plan.shift();if(D.t=0,!W){D.m="leave";return}D.m=W[0],W[1]?.isVector3?D.to=W[1]:D.T=W[1]},xe=W=>{let ve=n.loon,he=D.due?D.s:W==="dig"&&n.here.nest?1:ve.hidden?Math.random()<.5?1:-1:ve.pos.x>0?-1:1,ye=ue[W](he),ze=ye[0][1].z-.12,Te=ye[0][0]==="float";return D.s=he,!ve.hidden&&(ve.m!=="leave"||xs(ve.yaw)*he>-.2||Sb(ve.pos.x-he*n.edge(ze,.55),ve.pos.z-ze)<2.6)?(ve.makeWay(he*9),!1):(D.kind=W,D.plan=ye,D.pos.set(he*n.edge(ze,.55),Te?-.075:ye[0][1].y-.05,ze),D.yaw=he>0?$i:0,D.pitch=D.roll=D.w=D.pv=0,D.v=.5,D.air=Te?1:.45,D.top=Te?1:0,D.fast=0,D.hidden=!1,o.visible=!0,V.visible=W==="carry",V.scale.z=he>0?-1:1,ie.visible=n.leafy,Z.uLeaf.value.set(...n.autumn?[.2,.125,.02]:[.05,.092,.018]),oe.visible=!1,ne(),!0)},be=()=>{D.due=null,D.m="away",D.hidden=!0,o.visible=!1,D.pos.set(9,-1,-3)};D.away=be,D.call=W=>{if(D.m!=="away"||D.due)return;let ve=Object.keys(O());W||(W=ve[D.n++%ve.length]),xe(W)||(D.due=W)},D.makeWay=()=>{D.due=null,D.m==="float"?(D.plan=[["dive"]],ne()):D.m==="swim"||D.m==="dig"?(D.plan=[],ne()):(D.m==="dive"||D.m==="slap")&&(D.plan=[])},D.startle=()=>{D.m==="float"?(D.plan=[["swim",re(-D.s*.45,-1.1,-1.8)]],D.m="slap",D.t=0,D.fast=1):["away","slap","dive","leave"].includes(D.m)||(D.fast=1,D.plan=[],ne())};let ke=re(),Ze=new Ne,U=(W,ve,he,ye)=>{let ze=Ee((W-yi)/($o-yi),0,1)*(ti-1),Te=dl(ti-2,ze|0),N=ze-Te,E=pe(t[Te].x,t[Te+1].x,N),j=pe(t[Te].y,t[Te+1].y,N),T=-ve*pn(E),I=ve*xs(E);return ye.set(T*xs(j)+he*pn(j),I,-T*pn(j)+he*xs(j)).add(ke.copy(e[Te]).lerp(e[Te+1],N))};function Je(W,ve){let he=($o-yi)/(ti-1),ye=Math.round(-yi/he),ze=Te=>{let N=t[Te].x,E=t[Te].y;return ke.set(xs(N)*xs(E),pn(N),-xs(N)*pn(E))};for(let Te=0;Te<ti;Te++){let N=yi+Te*he;t[Te].set(W(N),ve(N))}e[ye].set(yi+ye*he,0,0);for(let Te=ye+1;Te<ti;Te++)e[Te].copy(e[Te-1]).addScaledVector(ze(Te).add(ze(Te-1).clone()).normalize(),he);for(let Te=ye-1;Te>=0;Te--)e[Te].copy(e[Te+1]).addScaledVector(ze(Te).add(ze(Te+1).clone()).normalize(),-he)}D.step=W=>{if(D.m==="away"){if(D.due){if(!xe(D.due))return;D.due=null}else if(!(n.loon.hidden&&Math.random()<W/3600*pe(1/10,1/3,tt(n.dark,.3,.7))*(n.iced?.5:1)&&xe(Y())))return}D.t+=W;let ve=null,he=.64,ye=null,ze=1.05,Te=0,N=0,E=0,j=0,T=0,I=.95,H=.35;if(D.fast&&(he=1.25,ze=2.1,I=1.8),D.m==="float")T=1,he=D.fast?.9:.46,ze=1.25,ve=D.to,ye=.02,Te=.26,E=.04,(D.pos.x-D.to.x)*D.s<0&&ne();else if(D.m==="slap"){if(T=1,he=.3,ye=.02,Te=.2,E=D.t<.42?1.25*tt(D.t,0,.34):-.45,H=.05,D.t>.47&&!D.hit){D.hit=1;let le=U(-.66,0,0,ys).applyMatrix4(a.matrixWorld);rn(le.x,le.z,5),rn(le.x+.1,le.z-.05,3);for(let we=0;we<110;we++){let De=z();n.fx.add(re(le.x+z(-.16,.16),-.03-.34*De*De,le.z+z(-.1,.1)),re(z(-.3,.3),z(-1.3,-.2),z(-.2,.2)),.0062*z(.3,1.5),12,0)}n.scare(re(le.x,-.1,le.z),1.9)}D.t>.62&&(D.hit=0,D.m="dive",D.t=0,D.fast=1)}else if(D.m==="dive")he=D.fast?1.3:.85,ze=1.7,ye=-.95*(1-.35*tt(D.t,.9,1.5)),Te=-.35*(1-tt(D.t,.5,1.2)),E=.25*(1-tt(D.t,.3,1)),D.dove||(D.dove=1,rn(D.pos.x,D.pos.z,2.6),n.fx.bubbles(re(D.pos.x,-.08,D.pos.z),34,.15,.005)),D.t>1.5&&(D.dove=0,ne());else if(D.m==="swim")ve=D.to,D.plan[0]?.[0]==="dig"&&(ve.y=rt(ve.x,ve.z)+.3,D.pos.distanceTo(ve)<.45&&(he=.34)),(D.pos.distanceTo(ve)<.24||(D.pos.x-ve.x)*D.s<-.05||D.t>14)&&ne();else if(D.m==="dig"){he=0,j=1,ze=.55,ye=-.52,Te=-.34+.07*pn(D.t*5.2),N=.22*pn(D.t*1.7),E=.2;let le=U(.43,-.02,0,ys).applyMatrix4(a.matrixWorld),we=rt(le.x,le.z);D.pos.y+=Ee(we+.012-le.y,-.4,.4)*Ge(W,.5),D.t>.8&&z()<W*13&&n.fx.silt(re(le.x+z(-.08,.08),we+.02,le.z+z(-.05,.08)),1,.095),z()<W*1.2&&n.fx.bubbles(le,2,.02,.002),D.t>D.T-1.2&&!oe.visible&&!V.visible&&(oe.visible=!0,n.fx.silt(re(le.x,we+.02,le.z),7,.07)),D.t>D.T&&ne()}else if(ve=pl.set(-D.s*n.edge(-2.3,1.6),D.kind==="dig"?-.8:-1,-2.3).clone(),Tm(D.pos.x)>n.edge(D.pos.z,.95)||D.t>25)return be();let q=D.yaw,K=ye??0;if(ve&&(ys.copy(ve).sub(D.pos),q=wb(-ys.z,ys.x),ye===null&&(K=Ee(Mb(Ee(ys.y/Sm(.05,ys.length()),-1,1)),-.7,.6))),!j){let[le,we]=n.room.steer(D,q,K,1.5,T||D.m==="dive"?0:.75);q=le,ye===null&&(K=Ee(we,-.7,.6))}let ce=Ee(xi(q-D.yaw)*1.7,-I,I);D.w+=(ce-D.w)*Ge(W,.35),D.yaw+=D.w*W,D.pv+=((K-D.pitch)*3-D.pv)*Ge(W,.18),D.pitch+=D.pv*W,D.roll+=(Ee(-D.w*.3,-.45,.45)*(1-T)-D.roll)*Ge(W,.4);let me=T||D.fast?1:0;D.alt=pe(D.alt??me,me,Ge(W,.3)),D.stroke+=ze*W;let ee=D.stroke%1,Se=ee<.36?pn(ee/.36*$i):0;D.v+=(he*(D.alt>.5?1:.72+1.15*Se)-D.v)*Ge(W,.24),Zo(D.yaw,D.pitch,Yo),D.pos.addScaledVector(Yo,D.v*W),D.top+=(T-D.top)*Ge(W,.2),T?D.pos.y+=(-.075+.005*pn(D.t*2.1)-D.pos.y)*Ge(W,.3):(j?ei(D.pos,.08,pl,.02):Xo(D.pos,Yo,-.62,.3,.15,pl,D.m==="dive"?-.12:.02),D.pos.addScaledVector(pl,dl(1,W*5)));let Pe=(le,we,De)=>D[le]+=(we-D[le])*Ge(W,De);Pe("hp",Te+Ee(D.pv*.25,-.3,.3),.25),Pe("hy",N+Ee(D.w*.35,-.4,.4)+(j?0:.07*pn(D.t*1.1+D.s)),.3),Pe("tp",E+Ee(D.pv*.5,-.4,.4),dl(H,.12)),Pe("wag",T||j?.03:.17*dl(1,D.v/.6),.5),Pe("tw",Ee(-D.w*.55,-.6,.6),.25),Pe("arch",(T?.06:.13)+(1-D.alt)*.13*Se+j*.26,.15),Pe("dig",j,.4),Je(le=>le>0?D.hp*tt(le,.08,.25):D.arch*tt(-le,.02,.4)-D.tp*tt(-le,.44,.6)+.22*D.tp*tt(-le,.6,.82)+D.wag*tt(-le,.4,.74)*pn(D.stroke*2*$i+.4-5*(-le-.42)),le=>le>0?D.hy*tt(le,.06,.25):D.tw*.55*tt(-le,0,.42)+D.tw*tt(-le,.45,.8));let Ie=gl(D,-.34,.3,.11);ml(a,Ie,D.yaw,D.pitch+D.tilt,D.roll+D.heel*.7),U(x,0,0,h.position);let Ce=(x-yi)/($o-yi)*(ti-1)|0;h.rotation.set(0,t[Ce].y,t[Ce].x,"YZX"),a.updateMatrixWorld();let Oe=(le,we,De,Me)=>U(we,De,Me,le).applyMatrix4(a.matrixWorld),J=(le,we,De,Me,ge)=>{let Be=Ee((we-yi)/($o-yi),0,1)*(ti-1)|0;le.quaternion.copy(a.quaternion).multiply(Ae.setFromEuler(Re.set(0,t[Be].y,t[Be].x,"YZX"))).multiply(Ae.setFromEuler(Re.set(ge,De,Me,"YZX")))};for(let{s:le,leg:we,foot:De}of F){let Me=(D.stroke+(le>0?.5*D.alt:0))%1,ge=Me<.36,Be=ge?Me/.36:Me<.58?1:1-tt(Me,.58,1),nt=ge?.5-.5*xs(Be*$i):Be,yt=j?.35:1,at=pe(.55,nt,yt),ki=ge?1:Me<.58?.62:.34,oi=ge?pn(Be*$i):0,ua=pe(-.225,-.475,at),Ms=pe(-.15,-.07,at)-.03*D.top*(1-at),fa=le*(pe(.1,.092,at)+.042*oi);Oe(we.pts[0],-.265,-.03,le*.058),Oe(we.pts[1],pe(-.232,-.305,at),pe(-.078,-.062,at),le*.08),Oe(we.pts[2],pe(-.232,-.385,at),pe(-.118,-.072,at),le*(.096+.02*oi)),Oe(we.pts[3],ua,Ms,fa),we.up.set(0,1,0).applyQuaternion(a.quaternion),we.update(),De.position.copy(we.pts[3]),J(De,ua,$i+le*.16,pe(ge?-1.35:-.7,.06,at),le*(ge?.2:.55)),De.scale.set(1,1,ki),Pe("kick",Se,.1)}for(let{s:le,leg:we,foot:De}of G){let Me=D.dig,ge=.5+.5*pn(D.t*12+(le>0?$i:0)),Be=oe.visible&&!j?1:0,nt=pe(pe(.238,.3,Be),pe(.31,.4,ge),Me),yt=pe(pe(-.099,-.094,Be),pe(-.15,-.1,ge),Me),at=le*pe(pe(.029,.042,Be),.038,Me);Oe(we.pts[0],.075,-.045,le*.062),Oe(we.pts[1],pe(.105,.12,Me),pe(-.07,-.1,Me),le*.072),Oe(we.pts[2],pe(.18,.22,Me),pe(-.092,-.138,Me),le*pe(.056,.058,Me)),Oe(we.pts[3],nt,yt,at),we.update(),De.position.copy(we.pts[3]),J(De,nt,le*.15,pe(-.1,-.9,Me),0),De.scale.set(1,1,pe(.62,1,Me))}D.rear.pos.copy(Oe(pl,-.38,0,0)),D.rear.hidden=!1,T?D.air=1:(D.air=Sm(.05,D.air-W*.055),z()<W*(2+34*D.air*D.air)&&(Oe(ys,z(-.42,.3),z(.05,.1),z(-.09,.09)),n.fx.add(ys,re(Yo.x*.15,.1,Yo.z*.15),z(9e-4,.003),9,0)),D.t%5.5<W&&D.m!=="dig"&&n.fx.bubbles(Oe(ys,.43,0,0),5,.012,.003)),i.uAir.value=D.air,i.uPh.value.x=(i.uPh.value.x+W*(4+9*D.v))%(2*$i),i.uPh.value.y=.001+.0022*D.kick,T&&z()<W*2.2&&rn(D.pos.x+Yo.x*z(-.4,.35),D.pos.z,.9)};let Ae=new Vn,Re=new Dn;return D}var{sin:ot,cos:mn,PI:pt,hypot:jo,max:Ws,min:ii,exp:Em,abs:qs,sqrt:S5,atan2:Zi,pow:vl,sign:cd}=Math,gt=re(),Rn=re(),Li=re();function ni(n,e=36,t=6,i=1){let s=[],r=[],o=[],a=[],h=(d,u,m,c,v)=>.5*(2*u+(m-d)*v+(2*d-5*u+4*m-c)*v*v+(3*u-d-3*m+c)*v**3);for(let d=0;d<n.length-1;d++)for(let u=0;u<t;u++)a.push(n[0].map((m,c)=>h(n[Ws(0,d-1)][c],n[d][c],n[d+1][c],n[ii(n.length-1,d+2)][c],u/t)));a.push(n.at(-1)),a.forEach(([d,u,m,c,v],p)=>{for(let g=0;g<e;g++){let f=g/e*2*pt,x=mn(f),b=ot(f);s.push(d,u+(x>0?m*vl(x,i):-c*vl(-x,i)),Ws(v,0)*cd(b)*vl(qs(b),i)),r.push(p/(a.length-1),1-qs(f/pt-1))}if(p)for(let g=0;g<e;g++){let f=(p-1)*e+g,x=(p-1)*e+(g+1)%e;o.push(f,x,f+e,x,x+e,f+e)}});let l=new Qe;return l.setAttribute("position",new Fe(s,3)),l.setAttribute("uv",new Fe(r,2)),l.setIndex(o),l.computeVertexNormals(),l}function $r(n,e,t,i=.15,s=.22){let r=[],o=[],a=[],h=(n-1)*8,l=6;for(let u=0;u<=h;u++)for(let m=0;m<=l;m++){let c=u/h*2-1,v=m/l,p=qs(u/8%1-.5)*2,g=e*(1-.12*c*c)*(1-s*(1-p*p)),f=c*t;r.push(mn(f)*g*v,-i*e*v*v,ot(f)*g*v),o.push(u/8,v)}for(let u=0;u<h;u++)for(let m=0;m<l;m++){let c=u*(l+1)+m,v=c+l+1;a.push(c,v,c+1,v,v+1,c+1)}let d=new Qe;return d.setAttribute("position",new Fe(r,3)),d.setAttribute("uv",new Fe(o,2)),d.setIndex(a),d.computeVertexNormals(),d}var hd=(n,e,t)=>`float k=abs(fract(vUv.x+.5)-.5);float t=1.-smoothstep(.07,.17,k);alb=mix(${n},${e},t);tr=${t}*(1.-t);gl=.3;`,ml=(n,e,t,i,s=0)=>{n.position.copy(e),n.rotation.set(s,t,i,"YZX")},gl=(n,e,t,i)=>{let s=n.pos,r=mn(n.yaw),o=ot(n.yaw),a=_e.uIce.value>.5||s.y<-.8?0:Em(5*ii(0,s.y+.08)),h=(c,v)=>a&&cr(s.x+r*c+o*v,s.z-o*c+r*v),l=h(e,0),d=h(t,0),u=h(0,-i),m=h(0,i);return n.tilt=a*Zi(d-l,t-e),n.heel=-a*Zi(m-u,2*i),(n.seat||(n.seat=re())).set(s.x,s.y+a*(l+d+u+m)/4,s.z)},Zo=(n,e,t)=>t.set(mn(n)*mn(e),ot(e),-ot(n)*mn(e)),Jo=(n,e)=>Ye({bulk:2,f:`float r=length(vL.xy)/.5;float h=${e};vec3 i=${n};alb=mix(vec3(.003),i,smoothstep(.0,.08,h));alb=mix(alb,vec3(.01),smoothstep(.86,.95,r));gl=.9;sil=0.;`}),Ko=(n,e)=>{let t=new Ue(new ls(.5,20,14),e);return t.scale.setScalar(n*2),t};function Tb(n){let e="float stripe(float x,float fw){float w=max(.06,fw);return mix(smoothstep(.5-w,.5+w,abs(fract(x)-.5)*2.),.5,smoothstep(.45,1.1,w));}",t=new lt,i=new lt,s=`
    float fine=fbm(vec3(vL.x*190.,vL.y*60.,vL.z*60.));`,r=Ye({solid:!0,bulk:2,fd:It+e,f:s+`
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
    alb*=.8+.35*fine;N=bump(N,vW,.0011*fine,.8);gl=.45;sil=.10*belly;`});i.add(new Ue(ni([[-.33,.012,.004,.004,.018],[-.29,.008,.014,.016,.05],[-.22,0,.052,.044,.078],[-.12,0,.078,.072,.102],[0,0,.086,.088,.112],[.11,0,.08,.084,.102],[.19,.006,.064,.064,.078],[.245,.016,.044,.044,.05],[.27,.022,.03,.03,.034]],44,7),r));for(let p of[-1,1]){let g=new Ue(ni([[-.26,.04,.006,.006,.01],[-.16,.036,.034,.03,.016],[0,.026,.048,.044,.018],[.12,.022,.042,.038,.016],[.18,.02,.016,.016,.008]],24,6),r);g.position.z=p*.088,g.rotation.x=-p*.3,i.add(g)}let o=Ye({bulk:2,fd:It+e,f:s.replace(/vL/g,"vW")+`
    vec3 black=vec3(.010,.016,.014),white=vec3(.74,.73,.68);alb=black;
    float a=vUv.x,t=vUv.y;float ring=stripe(a*34.,min(fwidth(a*34.),.5));
    float col=smoothstep(.40,.43,t)*smoothstep(.62,.59,t)*smoothstep(.06,.12,abs(a-.0))*smoothstep(.06,.12,1.-a);alb=mix(alb,mix(black,white,ring),col);
    float thr=smoothstep(.76,.78,t)*smoothstep(.84,.82,t)*smoothstep(.36,.40,a)*smoothstep(.64,.60,a);alb=mix(alb,mix(black,white,ring),thr);
    float base=smoothstep(.16,.0,t);alb=mix(alb,mix(black,white,stripe(a*40.,min(fwidth(a*40.),.5))),base*smoothstep(.2,.3,a)*smoothstep(.8,.7,a));
    gl=.6;sil=.05;`}),a=new zt(5,30,20,p=>pe(.052,.03,tt(p,0,.55))+.004*tt(p,.8,1),o),h=new lt;h.add(new Ue(ni([[-.05,0,.012,.012,.012],[-.04,.002,.03,.026,.025],[-.012,.005,.036,.031,.029],[.018,.003,.031,.026,.024],[.04,-.002,.018,.017,.014],[.05,-.004,.012,.012,.009]],28,5),Ye({bulk:2,f:"alb=vec3(.010,.017,.014);gl=.7;"}))),h.add(new Ue(ni([[.036,-.004,.015,.014,.01],[.065,-.005,.011,.01,.0072],[.095,-.006,.0066,.007,.0045],[.118,-.007,.0026,.0034,.002],[.126,-.0074,4e-4,6e-4,4e-4]],18,4),Ye({bulk:2,f:"alb=vec3(.016,.017,.018);alb=mix(alb,vec3(.002),smoothstep(.0012,.0,abs(vL.y+.006)));gl=.6;"})));let l=Jo("vec3(.42,.018,.010)","r-.42");for(let p of[-1,1]){let g=Ko(.0062,l);g.position.set(.018,.008,p*.0215),p<0&&(g.rotation.y=pt),h.add(g)}let d=Ye({f:hd("vec3(.05,.05,.045)","vec3(.022,.024,.024)","vec3(.10,.085,.06)")}),u=Ye({bulk:2,f:"alb=vec3(.03,.032,.03);gl=.3;"}),m=[-1,1].map(p=>{let g=new zt(4,14,10,x=>pe(.013,.0062,x),u,.45),f=new Ue($r(3,.105,.52),d);return t.add(g,f),{s:p,leg:g,foot:f}});t.add(i,a,h),bn(t,0,1),i.children[0].layers.enable(2),t.visible=!1;let c={L:.75,group:t,hidden:!0,pos:re(9,0,-3),yaw:0,pitch:0,roll:0,v:0,w:0,m:"away",t:0,T:z(45,90),stroke:0,face:0,look:0,reach:0,near:!1,tall:0,eye:0},v=(p,g=9)=>{c.m=p,c.T=g,c.t=0};return c.call=()=>{c.m==="away"&&(c.T=0,n.beaver.makeWay())},c.flee=()=>{(c.m==="swim"||c.m==="peer")&&v("dive",1.1)},c.makeWay=(p=c.pos.x+c.s)=>{c.m==="away"||c.flight||(c.flight=1,c.s=p<c.pos.x?-1:1,c.m!=="dive"&&(c.under?v("leave",9):v("alert",n.room.gap(c,n.beaver)<1.6?.15:z(1,1.5))))},c.step=p=>{c.t+=p;let g=0,f=c.yaw,x=0,b=0,y=0,A=0,S=.035,R=1,_=n.beaver;if(c.m==="away"){if(c.hidden=!0,t.visible=!1,!n.here.loon||c.t<c.T||n.dark>.75||_.due)return;let ue=z(-1.55,-2),O=_.hidden?z()<.5?-1:1:_.s,Y=O*n.edge(ue,.6);if(!_.hidden&&(_.m!=="leave"||_.pos.x*O>-.2||jo(_.pos.x-Y,_.pos.z-ue)<2.6)||!n.room.free(Y,0,ue,.7))return;c.s=O,c.pos.set(Y,.035,ue),c.yaw=O>0?pt:0,c.pitch=0,c.stop=O*z(.15,.7),c.peeks=1+(z()*2|0),v("swim",40),t.visible=!0,c.hidden=!1,c.under=!1,c.flight=0,c.v=.3,c.w=0}!c.flight&&!_.hidden&&n.room.gap(c,_)<(_.m==="leave"?1.6:c.under?2:2.8)&&c.makeWay(_.pos.x);let M=0,w=0;if(c.m==="swim")g=.34,b=1,f=c.s>0?pt:0,f+=.12*ot(c.t*.8),(c.pos.x-c.stop)*c.s<0&&v("peer",z(3.5,5.5));else if(c.m==="peer")g=.05,b=.35,y=tt(c.t,0,.5)*tt(c.T,c.t,c.t+.5>c.T?c.T-.5:c.T),y=ii(tt(c.t,0,.5),1-tt(c.t,c.T-.5,c.T)),A=.9*ot(c.t*2.1),c.t>c.T&&(--c.peeks>0?(c.stop-=c.s*.35,v("swim")):v("dive",1.1));else if(c.m==="alert"){let ue=c.pos.x-_.pos.x,O=c.pos.z-_.pos.z;M=1,g=.26,b=1.1,R=1.7,f=_.hidden?c.s>0?2.6:.5:Zi(-O,ue),w=Ee(_.hidden?xi((c.s>0?0:pt)-c.yaw):xi(Zi(O,-ue)-c.yaw),-1.5,1.5),c.t>c.T&&v("dive",1.1)}else if(c.m==="dive")g=pe(.3,1.35,tt(c.t,.1,.9)),b=1.8,x=-.95*tt(c.t,0,.35)*(1-.55*tt(c.t,.7,1.1)),c.under=!0,c.flight&&(f=c.s>0?2.5:.6,R=2.6),c.dove||(c.dove=1,rn(c.pos.x,c.pos.z,2.2),n.fx.bubbles(c.pos.clone().setY(-.05),26,.1,.005)),c.t>c.T&&(c.dove=0,c.way=0,c.flight?v("leave",9):v("hunt",z(9,14)),n.scare(c.pos,1.5,c));else if(c.m==="hunt"){b=1.8,R=2.6;let ue=(ne,xe=0)=>!ne.hidden&&qs(ne.pos.x)<2.6+xe&&ne.pos.z<-.8+xe*.5&&ne.pos.z>-4.4-xe;if(c.prey&&!ue(c.prey,.7)&&(c.prey=null,c.miss=0),!c.prey){let ne=[...n.perch.fish].filter(xe=>ue(xe)&&xe.pos.distanceTo(c.pos)<3.2);c.prey=ne.sort((xe,be)=>xe.pos.distanceTo(c.pos)-be.pos.distanceTo(c.pos))[0]}let O=c.prey&&c.t>.8?gt.copy(c.prey.pos):gt.set(-c.s*(.2+.9*ot(c.t*.7)),-1.15-.35*ot(c.t*.5),-2-.5*ot(c.t*.9));O.z=ii(O.z,-.85),O.sub(c.pos);let Y=O.length();f=Zi(-O.z,O.x),x=Ee(Math.asin(O.y/Ws(Y,.01)),-.8,.7),g=1.35,c.reach+=((Y<.6&&c.prey?1:0)-c.reach)*Ge(p,.08),c.prey&&Y<.42&&(!c.miss&&z()<.45?(n.eat(c.prey),c.fed=1):c.miss=1,n.scare(c.pos,.9,c),Y<.28&&(c.prey=null,c.miss=0)),(c.t>c.T||c.fed&&c.t>5)&&(c.fed=0,c.prey=null,v("leave",9))}else if(c.m==="leave"){b=1.8,g=1.25;let ue=gt.set(-c.s*n.edge(-4,1.5),-.7,-4).sub(c.pos);f=Zi(-ue.z,ue.x),x=.06,R=2,(qs(c.pos.x)>n.edge(c.pos.z,.8)||c.t>c.T)&&(v("away",z(150,330)),c.under=!1)}[f,x]=n.room.steer(c,f,x,1.9,c.under&&c.m!=="dive"?.75:0);let C=xi(f-c.yaw),P=Ee(C*2.4,-R,R);c.w+=(P-c.w)*Ge(p,.22),c.yaw+=c.w*p,c.pitch+=(x-c.pitch)*Ge(p,.28),c.roll+=(Ee(-c.w*.28,-.8,.8)*(c.under?1:0)-c.roll)*Ge(p,.3),c.stroke+=b*p;let k=c.stroke%1,F=k<.38?ot(k/.38*pt):0;c.v+=(g*(.8+.75*F*(c.under?1:.4))-c.v)*Ge(p,.2),Zo(c.yaw,c.pitch,Rn),c.pos.addScaledVector(Rn,c.v*p),c.under?(Xo(c.pos,Rn,-.26,.46,.13,Li,-.05),c.pos.addScaledVector(Li,ii(1,p*8)),z()<p*(5+14*F)&&n.fx.add(gt.copy(c.pos).add(Li.set(z(-.15,.1),z(.02,.08),z(-.07,.07))),re(Rn.x*.3,.1,Rn.z*.3),z(.0012,.0042),9,0)):c.pos.y+=(S+.004*ot(c.t*2.2)-c.pos.y)*Ge(p,.25),c.v>.9&&c.under&&n.fry.scare(c.pos,.6),!c.under&&b&&z()<p*1.4&&rn(c.pos.x-Rn.x*.1,c.pos.z,.7);let G=gl(c,-.28,.25,.09);ml(i,G,c.yaw,c.pitch+c.tilt,c.roll+c.heel*.7),i.updateMatrixWorld(),c.face+=(y-c.face)*Ge(p,.1),c.look+=(A-c.look)*Ge(p,.15),c.tall+=(M-c.tall)*Ge(p,.15),c.eye+=(w-c.eye)*Ge(p,.12);let V=c.under?0:1,$=c.face,B=c.under?1:0,te=.012*ot(c.stroke*2*pt-.6)*B,Q=(ue,O,Y,ne)=>ue.set(O,Y,ne).applyMatrix4(i.matrixWorld),Z=[pe(pe(.27,.4,$),.5+te+.05*c.reach,B),pe(pe(.235,-.055,$),.012,B)],ie=[pe(pe(.29,.355,$),.385,B),pe(pe(.12,.085,$),.03,B)],oe=c.look*$,D=.035*c.tall*(1-B)*(1-$);Z[1]+=D,ie[1]+=D*.5,Q(a.pts[0],.2,.012,0),Q(a.pts[1],.275,pe(.036,.024,B),0),Q(a.pts[2],ie[0],ie[1],.01*oe),Q(a.pts[3],pe(Z[0]-.01,Z[0]-.045,Ws(B,0)),Z[1]+pe(-.028+.075*$,0,B),.02*oe),Q(a.pts[4],Z[0],Z[1],.03*oe),(a.side||(a.side=re())).set(0,0,1).applyQuaternion(i.quaternion),a.update(),h.position.copy(a.pts[4]),h.rotation.set(c.roll,c.yaw-oe*.8+c.eye*(1-B),c.pitch*B+pe(0,-.55,$*(1-B)),"YZX");for(let{s:ue,leg:O,foot:Y}of m){let ne=(c.stroke+(c.under||ue>0?0:.5))%1,xe=ne<.38,be=xe?ne/.38:1-(ne-.38)/.62,ke=.5-.5*mn(be*pt),Ze=c.under?1:.45,U=xe?1:.32,Je=pe(-.17,-.3,ke),Ae=ue*(.075+Ze*.095*ot(be*pt)+.02),Re=pe(-.085,-.02,c.under?.8:0)-(c.under?0:.05);Q(O.pts[0],-.2,-.02,ue*.055),Q(O.pts[1],-.235,-.04,ue*.085),Q(O.pts[2],pe(-.22,Je,.5),Re*.7-.01,Ae*.9),Q(O.pts[3],Je,Re,Ae),O.update(),Y.position.copy(O.pts[3]),Y.quaternion.copy(i.quaternion).multiply(new Vn().setFromEuler(new Dn(ue*pe(.2,1.25,Ze),-ue*.45*Ze,pt+pe(1,-.15,ke)*(c.under?.7:1)*-1,"YXZ"))),Y.scale.set(1,1,U)}},c}function Ab(n){let e=new lt,t=new lt,i=1,s=Ye({solid:!0,bulk:2,fd:It,f:`
    vec2 q=vL.xz*vec2(1.,1.);float r=vUv.y;
    // Scutes: a row down the middle, a row on each side and small plates along the rim
    float x=q.x*34.,z=q.y;float lane=smoothstep(.0225,.0240,abs(z));
    float a=abs(fract(x+.5*lane)-.5)*2.;float seam=max(smoothstep(.90,.96,a),smoothstep(.0022,.0010,abs(abs(z)-.0232)));
    float rim=smoothstep(.40,.42,r);float an=atan(q.y,q.x)*12./3.1416;seam=mix(seam,max(smoothstep(.88,.95,abs(fract(an)-.5)*2.),smoothstep(.02,.008,abs(r-.415))),rim);
    alb=mix(vec3(.030,.034,.018),vec3(.055,.056,.026),fbm(vL*70.));alb=mix(alb,vec3(.20,.17,.055),seam*(1.-rim)*.55);
    float arc=smoothstep(.10,.05,abs(length(vec2(fract(an)-.5,(r-.50)*5.))-.30));alb=mix(alb,vec3(.23,.030,.013),rim*arc);alb=mix(alb,vec3(.22,.030,.013),smoothstep(.0016,.0006,abs(z))*(1.-rim)*.6);
    N=bump(N,vW,-.0012*seam,1.);gl=.5;`}),r=ni([[-.076,.002,.003,.002,.018],[-.068,.002,.013,.004,.04],[-.045,.002,.027,.006,.055],[-.01,.002,.034,.008,.06],[.03,.002,.029,.008,.054],[.058,.002,.017,.006,.039],[.072,.002,.004,.003,.018]],48,6),o=ni([[-.066,0,.003,.003,.022],[-.05,-.004,.004,.007,.038],[0,-.005,.005,.009,.042],[.045,-.004,.004,.007,.036],[.063,-.001,.003,.003,.02]],30,5);t.add(new Ue(r,s));let a=new Ue(o,Ye({bulk:2,f:"float s=max(smoothstep(.0012,.0004,abs(vL.z)),smoothstep(.93,.97,abs(fract(vL.x*30.)-.5)*2.));alb=mix(vec3(.55,.36,.055),vec3(.30,.10,.02),fbm(vL*30.)*.5);alb*=1.-.45*s;gl=.4;"}));a.position.y=-.008,t.add(a);let h=b=>Ye({bulk:2,f:`alb=vec3(.026,.030,.017)*(.8+.5*fbm(vW*120.));${b}gl=.35;`}),l="float k=abs(fract(vUv.x*7.)-.5);alb=mix(alb,vec3(.55,.42,.045),smoothstep(.13,.07,k)*.9);",d=new zt(4,18,14,b=>pe(.0135,.0105,b),h(l)),u=new lt;u.add(new Ue(ni([[-.012,0,.009,.009,.0095],[0,.001,.0112,.0095,.0112],[.012,.001,.0095,.0085,.0095],[.021,-5e-4,.006,.0065,.0062],[.0255,-.001,.002,.003,.0025]],22,5),Ye({bulk:2,f:"alb=vec3(.026,.030,.017);float s=smoothstep(.0016,.0008,abs(vL.y+.0008-.12*vL.x))+smoothstep(.0014,.0006,abs(vL.y+.0052));alb=mix(alb,vec3(.58,.44,.05),clamp(s,0.,1.)*step(vL.x,.013));vec2 q=(vL.xy-vec2(-.004,.0045))/vec2(.0055,.0025);alb=mix(alb,vec3(.62,.46,.05),smoothstep(1.1,.8,length(q)));gl=.5;"})));let m=Jo("vec3(.50,.40,.06)","max(r-.40,abs(vL.y)*2.-.9*step(.86,abs(vL.x)*2.))");for(let b of[-1,1]){let y=Ko(.0029,m);y.position.set(.0115,.0036,b*.0082),b<0&&(y.rotation.y=pt),u.add(y)}let c=h("float k=smoothstep(.10,.05,abs(vUv.x-.25));alb=mix(alb,vec3(.24,.034,.014),k*.8);"),v=Ye({f:hd("vec3(.045,.045,.024)","vec3(.028,.032,.018)","vec3(.10,.07,.03)")}),p=[[.046,.036,1,0,.034],[.046,-.036,1,.5,.034],[-.046,.034,0,.5,.036],[-.046,-.034,0,0,.036]].map(([b,y,A,S,R])=>{let _=new zt(3,10,12,w=>pe(A?.0125:.0135,.0085,w),c,.8),M=new Ue($r(5,A?.024:.032,.62,.1,.12),v);return e.add(_,M),{x:b,z:y,s:cd(y),front:A,ph:S,len:R,t:_,f:M}}),g=new Ue(ni([[-.105,-.004,6e-4,6e-4,6e-4],[-.09,-.003,.0024,.0024,.0024],[-.066,0,.006,.006,.006]],12,4),c);t.add(g),e.add(t,d,u),bn(e,0,1),t.children[0].layers.enable(2),e.visible=!1,e.scale.setScalar(i);let f={L:.17,group:e,hidden:!0,pos:re(9,-1,-3),yaw:0,pitch:0,roll:0,v:0,w:0,m:"away",t:0,T:z(20,45),p:0,ext:1,hy:0,tuck:0};f.call=()=>{f.m==="away"&&(f.T=0)};let x=(b,y=20)=>{f.m=b,f.T=y,f.t=0};return f.flee=()=>{(f.m==="breathe"||f.m==="rise"||f.m==="go"&&f.pos.y>-.45&&!f.rush)&&(f.rush=3,f.way=[re(f.pos.x-(f.s||1)*.45,-1.15,f.pos.z-.15)],x("go"))},f.sleep=()=>{f.m="sleep",f.t=0,f.pos.set(.98,0,-1.72),f.pos.y=rt(f.pos.x,f.pos.z)+.01,f.yaw=2.5,f.pitch=-.05,f.v=0,f.hidden=!1,e.visible=!0},f.step=b=>{if(f.m==="sleep"&&f.still)return;f.still=f.m==="sleep"&&f.t>2,f.t+=b;let y=0,A=.25,S=.25,R=null,_=null,M=0,w=0;if(f.m==="away")if(f.hidden=!0,e.visible=!1,n.here.turtle&&f.t>f.T&&n.dark<.8){let Q=z()<.5?-1:1,Z=z(-1.5,-2),ie=Q*n.edge(Z,.25);if(!n.room.free(ie,-1.1,Z,1.1))return;f.s=Q,f.pos.set(ie,z(-1.3,-.9),Z),f.yaw=Q>0?pt:0,f.way=[re(Q*.75,-1,-1.65),re(Q*.1,-.55,-1.35)],f.plan=["breathe","down","walk","go","exit"],f.v=.2,f.w=0,x("go"),e.visible=!0,f.hidden=!1}else return;let C=f.m!=="sleep"&&n.room.who(f,["loon","beaver"],1.3),P=C&&f.m==="walk"&&n.room.gap(f,C)<.9?1:0;if(C&&f.flee(),f.tuck+=(P-f.tuck)*Ge(b,P?.1:.9),f.m==="sleep")A=0,S=0,_=-.05;else if(f.m==="go"){R=f.way[0],y=.22,A=1.15,S=1,f.rush>0?(f.rush-=b,y=.5,A=2.3):f.rush=0;let Q=f.heed.length();if(Q>.1&&(y=Ws(y,.22+.25*Q),A=Ws(A,1.15+Q)),f.pos.distanceTo(R)<.12||f.t>22){if(f.way.shift(),f.t=0,!f.way.length){let Z=f.plan.shift();if(Z==="breathe")f.way=[re(f.pos.x-f.s*.12,-.05,f.pos.z-.1)],x("rise");else if(Z==="down"){let ie=z(-.7,.7),oe=z(-1.5,-1.9);f.way=[re(ie,rt(ie,oe)+.07,oe)],x("go")}else Z==="walk"?x("walk",z(12,22)):Z==="go"?(f.way=[re(-f.s*.6,-1.2,-1.7)],x("go")):(f.way=[re(-f.s*n.edge(-2.2,.4),-1,-2.2)],f.end=1,x("go"));if(Z==="exit")f.last=1;else if(f.last){f.last=0,f.way=null,x("away",z(90,220));return}}if(f.last&&!f.way?.length){f.last=0,x("away",z(90,220));return}}if(f.last&&qs(f.pos.x)>n.edge(f.pos.z,.2)){f.last=0,x("away",z(90,220));return}}else if(f.m==="rise")R=f.way[0],y=.16,A=.9,S=.8,(f.pos.y>-.075||f.t>15)&&(rn(f.pos.x,f.pos.z,.7),x("breathe",z(6,11)));else if(f.m==="breathe")_=.42,A=.28,S=.3,M=1,f.pos.y+=(-.052-f.pos.y)*Ge(b,.5),f.t>f.T&&(n.fx.bubbles(f.pos.clone().addScaledVector(Zo(f.yaw,.4,re()),.1),5,.012,.0022),f.way=[re(f.pos.x-f.s*.3,-.6,f.pos.z-.1)],x("go"));else if(f.m==="walk"){let Q=rt(f.pos.x,f.pos.z);f.pos.y+=(Q+.036-f.pos.y)*Ge(b,.4),_=-.04;let Z=ot(f.t*.7)>.35||f.tuck>.1;f.tuck>.1&&(f.t-=b*.8),y=Z?0:.045,A=Z?0:.8,S=.55,w=-.6,R=re(f.pos.x-f.s*.4,f.pos.y,f.pos.z+.15*ot(f.t*.4)),!Z&&z()<b*1.3&&n.fx.silt(re(f.pos.x,Q+.005,f.pos.z),1,.022),f.t>f.T&&(f.way=[re(f.pos.x-f.s*.4,-1.2,-1.6)],x("go"))}let k=f.yaw,F=0;if(R&&(gt.copy(R).sub(f.pos),k=Zi(-gt.z,gt.x),F=Ee(Math.asin(gt.y/Ws(.01,gt.length())),-.6,.7)),_!==null&&(F=_),f.m!=="sleep"&&f.tuck<.1){let[Q,Z]=n.room.steer(f,k,F);k=Q,_===null&&(F=Ee(Z,-.9,.7))}let G=Ee(xi(k-f.yaw)*1.8,-1.2,1.2);f.w+=(G-f.w)*Ge(b,.4),f.yaw+=f.w*b,f.pitch+=(F-f.pitch)*Ge(b,.6),f.roll+=(Ee(-f.w*.25,-.4,.4)+.05*ot(f.p*2*pt)-f.roll)*Ge(b,.3),f.v+=(y-f.v)*Ge(b,.5),f.p+=A*b,Zo(f.yaw,f.pitch,Rn),f.pos.addScaledVector(Rn,f.v*b),f.m!=="walk"&&f.m!=="sleep"&&(ei(f.pos,.06,Li,-.03),f.pos.addScaledVector(Li,ii(1,b*6))),f.m!=="sleep"&&(f.pos.y+=.006*ot(f.p*4*pt)*b);let V=gl(f,-.07,.09,.05);ml(t,V,f.yaw,f.pitch+f.tilt*.7,f.roll+f.heel*.7),t.updateMatrixWorld();let $=(Q,Z,ie,oe)=>Q.set(Z,ie,oe).applyMatrix4(t.matrixWorld);f.hy+=(.035*M+w*.02-f.hy)*Ge(b,.4);let B=.01*ot(f.age=(f.age||0)+b*.9),te=f.m==="sleep"?.03:.03*f.tuck;S*=1-.8*f.tuck,$(d.pts[0],.05-te,0,0),$(d.pts[1],.07-te,.002+f.hy*.3,B*.4),$(d.pts[2],.08-te,.003+f.hy*.7,B*.8),$(d.pts[3],.09-te,.003+f.hy,B),d.up.set(0,1,0).applyQuaternion(t.quaternion),d.update(),u.position.copy(d.pts[3]),u.rotation.set(f.roll,f.yaw-B*8,f.pitch+f.hy*5,"YZX");for(let Q of p){let Z=(f.p+Q.ph)%1,ie=Z<.45?Z/.45:1-(Z-.45)/.55,oe=.5-.5*mn(ie*pt),D=Z<.45,ue=S,O=Q.front?pe(.9,-.75,oe)*ue+.15*(1-ue):pe(.25,-1.25,oe)*ue-.5*(1-ue),Y=Q.x+ot(O)*Q.len,ne=Q.z+Q.s*mn(O)*Q.len,xe=(D?-.012:.004)*ue-.008;$(Q.t.pts[0],Q.x*.8,-.002,Q.z*.82),$(Q.t.pts[1],pe(Q.x,Y,.55),xe*.3,pe(Q.z,ne,.62)),$(Q.t.pts[2],Y,xe,ne),Q.t.update(),Q.f.position.copy(Q.t.pts[2]),Q.f.quaternion.copy(t.quaternion).multiply(new Vn().setFromEuler(new Dn(D?Q.s*1.1*ue:Q.s*.15,-Q.s*(pt/2-O*.8)+(Q.front?0:-Q.s*.5),0,"YXZ"))),Q.f.scale.set(1,1,D?1:.5)}},f}function Eb(n){let e=new lt,t=new lt,i=.062,s="float n=fbm(vL*60.);float up=vUv.y;vec3 back=mix(vec3(.055,.075,.018),vec3(.10,.13,.03),n),belly=mix(vec3(.56,.52,.34),vec3(.26,.25,.13),smoothstep(.45,.65,fbm(vL*42.)));alb=mix(back,belly,smoothstep(.52,.72,up+.08*(n-.5)));";t.add(new Ue(ni([[-.066,.002,.006,.006,.01],[-.05,.004,.018,.016,.026],[-.015,.003,.024,.024,.036],[.018,.002,.022,.021,.035],[.044,.001,.017,.012,.029],[.06,-.001,.009,.007,.017],[.067,-.002,.002,.003,.005]],32,6),Ye({solid:!0,bulk:2,fd:It,f:s+"float ear=length((vL.xy-vec2(.021,.009))/vec2(.0085,.0085));alb=mix(alb,vec3(.085,.075,.026),smoothstep(1.,.86,ear)*step(.02,abs(vL.z)));alb*=1.-.4*smoothstep(.10,.03,abs(ear-1.));N=bump(N,vW,.0012*n,.8);gl=.6;"})));let r=Jo("vec3(.50,.36,.07)*(.7+.5*fbm(vL*20.))","max(abs(vL.x)*1.1,abs(vL.y)*1.9)-.22");for(let c of[-1,1]){let v=Ko(.0082,r);v.position.set(.034,.019,c*.0195),v.rotation.y=c<0?pt:0,t.add(v)}let o=Ye({solid:!0,bulk:2,f:"float n=fbm(vW*70.);alb=mix(vec3(.06,.08,.02),vec3(.12,.14,.04),n);float bar=smoothstep(.62,.75,sin(vUv.y*24.));alb=mix(alb,vec3(.025,.032,.010),bar*.7*step(abs(vUv.x-.5),.42)+0.);alb=mix(alb,vec3(.42,.38,.20),smoothstep(.36,.46,abs(vUv.x-.5))*.0+.06);alb*=.72;gl=.5;"}),a=Ye({f:hd("vec3(.10,.10,.035)","vec3(.07,.08,.022)","vec3(.24,.18,.05)")}),h=[-1,1].map(c=>{let v=new zt(6,34,12,g=>g<.42?pe(.0125,.0105,qs(g-.15)/.27)+.003*ot(g/.42*pt):g<.78?pe(.0078,.0044,(g-.42)/.36)+.0032*ot((g-.42)/.36*pt):.004,o),p=new Ue($r(5,.052,.55,.08,.16),a);return e.add(v,p),{s:c,t:v,f:p}}),l=[-1,1].map(c=>{let v=new zt(4,14,10,g=>pe(.0065,.0038,g),o),p=new Ue($r(4,.017,.8,.1,.7),a);return e.add(v,p),{s:c,t:v,f:p}});e.add(t),bn(e,0,1);let d=[[-.6,-1.55,.5],[-1.35,-1.95,-.4],[1.18,-1.75,2.4],[-.15,-1.95,1.2]],u={L:.13,group:e,pos:re(d[0][0],-.012,d[0][1]),yaw:d[0][2],pitch:.5,roll:0,v:0,w:0,m:"float",t:0,T:z(25,45),k:1,spot:d[0],kick:9},m=(c,v=20)=>{u.m=c,u.T=v,u.t=0};return u.call=()=>{(u.m==="float"||u.m==="hide")&&(u.T=0)},u.flee=c=>{if(u.m==="float"||u.m==="swim"&&u.pos.y>-.5){let v=c?cd(u.pos.x-c.x)||1:0,p=c?Ee(u.pos.x+v*z(.4,.7),-1.5,1.4):z(-.5,.5),g=c?Ee(p+v*z(0,.4),-1.6,1.5):z(-1.1,1.1);u.fast=1,m("dive",12),u.way=[re(p,-1.2,z(-1.6,-2)),re(g,0,z(-2,-2.5))],u.way[1].y=rt(u.way[1].x,u.way[1].z)+.035}},u.step=c=>{u.t+=c,u.kick+=c;let v=null,p=0,g=0,f=u.m!=="sleep"&&n.room.who(u,["loon","beaver"],1.2);if(f&&(u.m==="hide"?u.T=Ws(u.T,u.t+6):u.fast||u.flee(f.pos)),u.m==="float"){p=1,g=.55+.05*ot(u.t*.6);let _=gt.set(u.spot[0],-.018,u.spot[1]);u.pos.lerp(_,Ge(c,.7)),u.pos.y+=.0018*ot(_e.uTime.value*1.6)*c*8,u.yaw+=.02*ot(u.t*.23)*c,z()<c*.06&&(u.kick=.32),u.t>u.T&&(z()<.5?u.flee():(u.spot=Xr(d.filter(M=>M!==u.spot)),u.way=[re((u.pos.x+u.spot[0])/2,-.45,-1.65),re(u.spot[0],-.05,u.spot[1])],m("swim",14)))}else if(u.m==="sleep"){p=.8,g=.06;let _=rt(u.pos.x,u.pos.z)+.022;u.pos.y+=(_-u.pos.y)*Ge(c,.3)}else if(u.m==="hide"){p=.8,g=.1;let _=rt(u.pos.x,u.pos.z)+.03;u.pos.y+=(_-u.pos.y)*Ge(c,.3),u.t>u.T&&(u.spot=Xr(d),u.way=[re(u.spot[0]*.8,-.7,-1.6),re(u.spot[0],-.05,u.spot[1])],n.fx.silt(u.pos,3,.03),m("swim",16))}else{v=u.way[0];let _=u.pos.distanceTo(v);if((_<.11||u.m==="dive"&&u.way.length>1&&u.pos.y<v.y+.3||u.t>u.T&&_<.22||u.t>40)&&(u.way.shift(),!u.way.length)){u.m==="swim"?(rn(u.pos.x,u.pos.z,.8),m("float",z(30,80))):(n.fx.silt(u.pos,8,.05),m("hide",z(14,35)));return}let M=u.fast?.55:.95;u.kick>M&&(u.kick=0,u.t>1.5&&(u.fast=0))}let x=u.kick,b=x<.2?1:0;if(v){gt.copy(v).sub(u.pos);let _=Zi(-gt.z,gt.x),M=Ee(Math.asin(gt.y/Ws(.01,gt.length())),-1.1,1),[w,C]=n.room.steer(u,_,M);u.w+=(Ee(xi(w-u.yaw)*4,-3,3)-u.w)*Ge(c,.2),u.yaw+=u.w*c,u.pitch+=(C-u.pitch)*Ge(c,.25)}else u.w=0,u.pitch+=(g-u.pitch)*Ge(c,.6);u.v+=((v&&b?.95:0)-u.v)*Ge(c,b?.1:.75),Zo(u.yaw,u.pitch,Rn),p||(u.pos.addScaledVector(Rn,u.v*c),ei(u.pos,.03,Li,-.03),u.pos.addScaledVector(Li,ii(1,c*6)));let y=p?0:x<.2?tt(x,0,.2):x<.55?1:1-tt(x,.55,.92);u.e=pe(u.e??0,y,Ge(c,.03)),u.rest=pe(u.rest??1,p,Ge(c,.3));let A=gl(u,-.05,.06,.03);ml(t,A,u.yaw,u.pitch+u.tilt*.7,u.heel*.7),t.updateMatrixWorld();let S=(_,M,w,C)=>_.set(M,w,C).applyMatrix4(t.matrixWorld),R=u.m==="hide"||u.m==="sleep"?1:0;u.low=pe(u.low??0,R,Ge(c,.3));for(let{s:_,t:M,f:w}of h){let C=u.e,P=u.rest*(1-u.low),k=.006*ot(u.t*.8+_)*P+(x<.8&&p?.02*ot(x*4):0),F=[pe(pe(-.02,-.098,C),-.075,P),pe(-.004,-.026,P),_*pe(pe(.052,.026,C),.046,P)],G=[pe(pe(-.062,-.148,C),-.118,P)-k,pe(-.005,-.02,P)+k,_*pe(pe(.022,.022,C),.072,P)],V=[pe(pe(-.055,-.178,C),-.146,P)-k,pe(-.007,-.036,P)+k,_*pe(pe(.045,.026,C),.06,P)],$=M.pts;S($[0],-.048,0,_*.012),S($[1],pe(-.048,F[0],.5),F[1]*.4+.002,pe(_*.016,F[2],.55)),S($[2],...F),S($[3],(F[0]+G[0])/2,(F[1]+G[1])/2,(F[2]+G[2])/2),S($[4],...G),S($[5],...V),M.update(),w.position.copy($[5]);let B=Li.copy($[5]).sub($[4]).normalize();w.quaternion.setFromUnitVectors(re(1,0,0),B).multiply(new Vn().setFromAxisAngle(re(1,0,0),_*(b&&!p?1.2:.5))),w.scale.set(1,1,p?.75:x<.22?1.15:.45)}for(let{s:_,t:M,f:w}of l){let C=u.rest,P=M.pts;S(P[0],.022,-.008,_*.022),S(P[1],pe(.008,.022,C),-.016,_*pe(.032,.046,C)),S(P[2],pe(-.012,.034,C),-.02-.01*C,_*pe(.032,.052,C)),S(P[3],pe(-.026,.046,C),-.02-.018*C,_*pe(.028,.046,C)),M.update(),w.position.copy(P[3]),w.quaternion.setFromUnitVectors(re(1,0,0),Li.copy(P[3]).sub(P[2]).normalize()),w.scale.set(1,1,pe(.4,1,C))}},u}function Cb(n){let i=Ye({bulk:2,fd:It,f:"float a=abs(vUv.x-.5)*2.;float up=1.-a;alb=mix(vec3(.040,.040,.018),vec3(.42,.36,.15),smoothstep(.52,.80,1.-abs(vUv.x*2.-1.)));alb*=.85+.3*fbm(vW*50.);gl=.75;sil=.07;"}),s=new zt(22,70,16,m=>.019*vl(ot(pt*ii(1,.075+m*.95)),.55)*(1-.45*m)+.0015,i,m=>1-.55*tt(m,.35,1)),r=new lt,o=new Jt(1,1,60,1),a=new Ue(o,Ye({f:"alb=mix(vec3(.05,.048,.02),vec3(.16,.13,.05),abs(vUv.y-.5)*2.);tr=alb*.8;gl=.3;"})),h=Jo("vec3(.40,.32,.12)","r-.45"),l=[-1,1].map(m=>{let c=Ko(.0042,h);return c.s=m,r.add(c),c}),d=[-1,1].map(m=>{let c=new Ue($r(4,.024,.6,.1,.05),a.material);return c.s=m,r.add(c),c});r.add(s,a),bn(r,0,1),r.visible=!1;let u=new Hs({L:.7,pos:re(8,-1.9,-3),turn:1.4,r:.03,top:.4});return Object.assign(u,{group:r,m:"away",T:z(90,300),hidden:!0,ph:0,trail:[]}),u.call=()=>{u.m==="away"&&(u.T=0,u.forced=!0)},u.go2=m=>{if(u.t+=m*0,u.clock=(u.clock||0)+m,u.m==="away")if(r.visible=!1,u.hidden=!0,u.clock>u.T&&n.here.eel&&(n.dark>.62||u.forced)){let S=z()<.5?-1:1,R=z(-1.5,-1.9);if(!n.room.free(S*n.edge(R,.4),rt(S*n.edge(R,.4),R),R,.9))return;u.forced=!1,u.s=S,u.pos.set(S*n.edge(R,.4),0,R),u.pos.y=rt(u.pos.x,R)+.05,u.yaw=S>0?pt:0,u.v=0,u.trail=[];for(let _=0;_<200;_++)u.trail.push(re(u.pos.x+S*_*.006,u.pos.y,R));u.way=[1.1,.5,-.1,-.7,-1.3].map(_=>re(S*_,0,R+z(-.3,.25))),u.way.push(re(-S*n.edge(R-.4,.9),0,R-.4)),u.m="go",u.clock=0,r.visible=!0,u.hidden=!1}else return;let c=u.way[0],v=rt(u.pos.x,u.pos.z);u.toward(c),u.dir.y=Ee((v+.045-u.pos.y)*5,-.4,.4);let p=ot(u.clock*.55)>.72;if(u.go=p?.06:.42,u.nose=p?-.22:0,jo(c.x-u.pos.x,c.z-u.pos.z)<.14&&(u.way.shift(),!u.way.length)){u.m="away",u.clock=0,u.T=z(400,1200);return}u.step(m);let g=0;for(;(g=u.trail[0].distanceTo(u.pos))>.006;){let S=u.trail.pop();u.trail.unshift(S.copy(u.trail[0]).lerp(u.pos,.006/g))}u.ph+=m*2*pt*(.35+1.7*u.v/.7);let f=s.pts,x=S=>{if(S<g)return gt.copy(u.pos).lerp(u.trail[0],S/g);let R=(S-g)/.006,_=ii(198,R|0);return gt.copy(u.trail[_]).lerp(u.trail[_+1],R-_)};for(let S=0;S<22;S++){let R=S/21,_=R*.7,M=x(_).clone(),w=x(_+.02);Rn.copy(M).sub(w).normalize();let C=(.006+.04*R)*Ee(.35+2.2*u.v/.7,.3,1),P=C*ot(u.ph-R*2*pt*1.35);f[S].set(M.x-Rn.z*-P,M.y,M.z+Rn.x*-P)}s.update();let b=o.attributes.position;for(let S=0;S<=60;S++){let R=S/60,_=.3+.7*R;s.curve.getPoint(_,gt);let M=s.rad(_)*(1+.75*tt(R,0,.15))+.008*tt(R,.85,1)*(1-tt(R,.97,1)*.9),w=_>.42?M:s.rad(_)*.8;b.setXYZ(S,gt.x,gt.y+M,gt.z),b.setXYZ(61+S,gt.x,gt.y-w,gt.z)}b.needsUpdate=!0,o.computeVertexNormals(),s.curve.getPoint(.028,gt),s.curve.getPoint(0,Rn),Li.copy(Rn).sub(gt).normalize();let y=-Li.z,A=Li.x;for(let S of l)S.position.set(gt.x+y*S.s*.0085,gt.y+.006,gt.z+A*S.s*.0085),S.lookAt(Rn.set(S.position.x+y*S.s,S.position.y,S.position.z+A*S.s));s.curve.getPoint(.14,gt),s.curve.getPoint(.2,Rn);for(let S of d)S.position.set(gt.x+y*S.s*.014,gt.y-.002,gt.z+A*S.s*.014),S.rotation.set(0,u.yaw+pt-S.s*(.5+.3*ot(u.clock*5+S.s)),.2,"YXZ"),S.scale.set(1,1,.8);p&&z()<m*1.5&&n.fx.silt(re(u.pos.x,v+.01,u.pos.z),1,.025)},u}function Rb(n,e){let i=ni([[.5,0,.02,.02,.03],[.44,0,.1,.1,.13],[.28,0,.15,.16,.19],[.1,0,.13,.13,.15],[0,.01,.07,.07,.06],[-.12,.01,.05,.05,.025],[-.35,.01,.03,.03,.01],[-.6,.01,.008,.008,.003]],20,4),s=new Jt(.62,1,20,2),r=s.attributes.position;for(let v=0;v<r.count;v++){let p=r.getX(v),g=(.31-p)/.62,f=r.getY(v)*2*.12*vl(ot(pt*ii(1,.06+g*.94)),.7);r.setXYZ(v,.02-g*.64,.01+f,0)}s.computeVertexNormals();let o=Kn([i,s]),a=Array.from({length:9},()=>[z(),0,0,0]);Un(o,"sd",4,a.flat());let h=o.attributes.sd;h.setUsage(fs);let l=Ye({vd:"attribute vec4 sd;",v:"float s=max(0.,.12-position.x);float a=.55*s*sd.y*sin(sd.z-s*7.);vec3 q=position;q.z+=a;P=(M*vec4(q,1.)).xyz;vX=sd;",f:"float n=fbm(vL*26.);float up=vUv.y;alb=mix(vec3(.075,.080,.030),vec3(.34,.31,.18),smoothstep(.55,.85,up)*step(-.05,vL.x));alb*=.7+.6*n;alb=mix(alb,vec3(.018),smoothstep(.62,.70,fbm(vL*60.))*.8);if(vL.x<-.02){tr=vec3(.20,.17,.07);}float e=length((vL.xy-vec2(.34,.065))/vec2(.035));alb=mix(alb,vec3(.30,.22,.05),smoothstep(1.1,.9,e)*step(.09,abs(vL.z)));alb=mix(alb,vec3(.004),smoothstep(.75,.6,e)*step(.09,abs(vL.z)));gl=.4;"}),d=new fi(o,l,9),u=new Zt;d.frustumCulled=!1,d.layers.enable(1),e.add(d);let m=Yt.b.clone().sub(Yt.a),c=Array.from({length:9},(v,p)=>{let g={L:z(.055,.085),i:p,log:p<6,u:z(.14,.5),th:z(-.6,.7),yaw:z(6.28),go:0,wait:z(2,9),ph:0,amp:0,pos:re(),hidden:!1};return g.log||(g.x=z(-.6,.6),g.z=z(-1.5,-2)),g});return{list:c,step(v){c.forEach((p,g)=>{if((p.shy=(p.shy||0)-v)<0){p.shy=.3;for(let{o:b,here:y,ends:A,r:S}of n.room.all)y&&p.go<=0&&b.pos.distanceTo(p.pos)<1&&ii(A[0].distanceTo(p.pos),A[1].distanceTo(p.pos),b.pos.distanceTo(p.pos))<.13+S&&(p.wait=0,p.shy=1)}p.wait-=v,p.wait<0&&(p.go=z(.25,.7),p.wait=z(3,14)/n.act,p.yaw+=z(-1.4,1.4),p.sp=z(.5,1.6)),p.go>0&&(p.go-=v);let f=p.go>0?1:0;p.amp+=(f-p.amp)*Ge(v,.07),p.ph+=v*(6+46*p.amp);let x=p.amp*p.L*2.6*v;if(p.log){p.u=Ee(p.u+mn(p.yaw)*x/3.9,.12,.55),p.th=Ee(p.th+ot(p.yaw)*x/Yt.r,-.9,1);let b=u.position.copy(Yt.a).addScaledVector(m,p.u);b.y+=.1*ot(p.u*pt)-.02+mn(p.th)*Yt.r*1.12+.004,b.z+=.06*ot(p.u*5)+ot(p.th)*Yt.r*1.16,u.rotation.set(-p.th*0,Zi(-m.z,m.x)-p.yaw*.25,.55*mn(p.yaw*.25),"YZX")}else p.x=Ee(p.x+mn(p.yaw)*x,-1.2,1.2),p.z=Ee(p.z-ot(p.yaw)*x,-2.4,-1.35),u.position.set(p.x,rt(p.x,p.z)+p.L*.16+.004,p.z),u.rotation.set(0,p.yaw,-.1);p.pos.copy(u.position),u.scale.setScalar(p.L),u.updateMatrix(),d.setMatrixAt(g,u.matrix),h.setXYZW(g,a[g][0],p.amp*.8,p.ph,0)}),d.instanceMatrix.needsUpdate=!0,h.needsUpdate=!0}}}function Pb(n,e){let t=new or,i=[[.42,0],[.36,.07],[.2,.1],[.22,.35],[.16,.72],[.05,1],[-.02,1.04],[-.08,.98],[-.06,.9],[-.13,.88],[-.11,.78],[-.17,.72],[-.15,.4],[-.12,.12],[-.38,.17],[-.44,0]];i.forEach(([m,c],v)=>v?t.lineTo(m,c):t.moveTo(m,c)),[...i].reverse().slice(1,-1).forEach(([m,c])=>t.lineTo(m,-c));let s=new Ue(new Er(t).rotateX(-pt/2),new Rt({side:Pt,vertexShader:"void main(){gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}",fragmentShader:"void main(){gl_FragColor=vec4(.92);}"}));s.layers.set(2),s.frustumCulled=!1,s.visible=!1,e.add(s);let r=new lt,o=Ye({fd:It,f:"float r=sin(vUv.y*150.);alb=vec3(.62,.40,.045)*(.8+.3*fbm(vW*90.));N=bump(N,vW,.0006*r,1.);gl=.4;"}),a=Ye({f:"alb=vec3(.012);gl=.8;"}),h=Ye({fd:It,f:"float n=fbm(vec3(vUv.x*24.,vUv.y*7.,2.));alb=vec3(.045,.028,.014)*(.6+.9*n);N=bump(N,vW,.004*n,1.);gl=.1;"}),l=[-1,1].map(m=>{let c=new lt,v=new zt(3,12,14,g=>pe(.0125,.0115,g),o);v.pts[0].set(-.03,.17,0),v.pts[1].set(-.012,.08,0),v.pts[2].set(0,0,0),v.update();let p=new zt(3,14,18,g=>pe(.052,.018,g),h);return p.pts[0].set(-.11,.34,0),p.pts[1].set(-.065,.23,0),p.pts[2].set(-.026,.145,0),p.update(),c.add(v,p),c.toes=[[0,1],[.62,.92],[-.62,.92],[pt,.72]].map(([g,f])=>{let x=new zt(4,16,10,y=>pe(.0098,.0062,y),o),b=new zt(3,10,8,y=>pe(.0056,4e-4,y),a);return c.add(x,b),{a:g,l:f,t:x,c:b}}),c.position.z=m*.055,r.add(c),c});r.visible=!1,bn(r,0,1),e.add(r);let d={L:.5,pos:re(0,9,0),hidden:!0,t:0,T:z(120,240),m:"away"},u=m=>{for(let c of l)for(let{a:v,l:p,t:g,c:f}of c.toes){let x=.062*p,b=[mn(v),ot(v)],y=(S,R,_)=>S.set(b[0]*R,_,b[1]*R);y(g.pts[0],0,0),y(g.pts[1],x*.4,-.004-.006*m),y(g.pts[2],x*pe(.75,.62,m),pe(-.004,-.03,m)),y(g.pts[3],x*pe(1,.6,m),pe(-.012,-.054,m)),g.update();let A=g.pts[3];f.pts[0].copy(A),y(f.pts[1],x*pe(1.18,.46,m),A.y-.016),y(f.pts[2],x*pe(1.22,.26,m),A.y-pe(.034,.02,m)),f.update()}};return u(0),d.call=m=>{d.m==="away"&&(d.T=0,d.want=m)},d.step=m=>{if(d.t+=m,d.m==="away"){if(n.here.eagle&&d.t>d.T&&n.dark<.6){d.m="pass",d.t=0;let c=d.a=z(-.5,.5)+(z()<.5?pt:0);s.rotation.y=c,d.strike=!n.iced&&(d.want??z()<.35)&&n.loon.hidden&&n.beaver.hidden,d.want=void 0;let v=d.strike&&[...n.perch.fish].filter(p=>!p.hidden&&qs(p.pos.x)<1.6&&p.pos.z>-3).sort((p,g)=>g.pos.y-p.pos.y)[0];d.fish=v||null,d.c=v?re(v.pos.x,0,v.pos.z):re(z(-.6,.6),0,z(-1.7,-2.4)),d.strike&&(d.c.z=Ee(d.c.z,-1.85,-1.4)),s.visible=!0}return}if(d.m==="pass"){let c=-4.5+d.t*8;s.position.set(d.c.x+mn(d.a)*c,0,d.c.z-ot(d.a)*c),!d.scared&&!d.strike&&c>-1.2&&(d.scared=1,n.perch.scare(s.position.clone().setY(-.3),1.5),n.fry.scare(s.position.clone().setY(-.1),1.4),n.frog?.flee(),n.turtle.flee(),z()<.6&&n.loon.flee()),c>4.8&&(s.visible=!1,d.scared=0,d.strike?(d.m="gap",d.t=0,d.fish&&!d.fish.hidden&&(d.lure=d.fish)):(d.m="away",d.t=0,d.T=z(260,620)))}else if(d.m==="gap"){let c=d.lure;if(c&&!c.hidden&&(c.busy=.2,c.dir.set(d.c.x-c.pos.x,-.17-c.pos.y,d.c.z-c.pos.z).normalize(),c.go=1.6),d.t>2.4&&!(n.loon.hidden&&n.beaver.hidden&&n.room.free(d.c.x,0,d.c.z,.7))){s.visible=!1,d.m="away",d.t=0,d.T=z(120,300);return}d.t>2.4&&(d.m="grab",d.t=0,d.b=z()<.5?0:pt,c&&!c.hidden&&jo(c.pos.x-d.c.x,c.pos.z-d.c.z)<.7?(d.c.set(c.pos.x,0,c.pos.z),d.catch=c):d.catch=null,r.visible=!0,s.visible=!0)}else if(d.m==="grab"){let c=d.t/.62,v=-.3*ot(pt*Ee(c,0,1))+.1*(1-2*ii(1,qs(c-.5)*2)),p=(c-.5)*.85,g=re(mn(d.b),0,-ot(d.b));if(r.rotation.set(0,d.b,pe(.75,-.55,c),"YZX"),r.position.set(d.c.x+g.x*p,ii(.22,.2+v*1.35),d.c.z+g.z*p),u(tt(c,.42,.56)),s.position.set(d.c.x+g.x*p*1.3,0,d.c.z+g.z*p*1.3),s.rotation.y=d.b,!d.hit&&c>.16&&(d.hit=1,rn(r.position.x,r.position.z,4),n.fx.bubbles(r.position.clone().setY(-.06),90,.11,.0075),n.scare(r.position,1.7),n.frog?.flee()),c>.2&&c<.8&&z()<.7&&n.fx.bubbles(r.position,5,.06,.005),d.catch&&c>.5){let f=d.catch;f.busy=.3,f.go=0,f.pos.copy(r.position).y-=.055,f.yaw=d.b,f.pitch=.1,f.amp=1.2,f.phase+=m*60}c>1.15&&(d.catch&&n.eat(d.catch),rn(r.position.x,r.position.z,3),r.visible=s.visible=!1,d.hit=d.scared=0,d.m="away",d.t=0,d.T=z(300,700))}},d}function Lb(n,e){let i=Array.from({length:7},()=>({x:z(-1.4,1.2),z:z(-1.2,-2.6),a:z(6.28),v:0,w:z(3),s:z(.8,1.2),f:0})),s=new Qe,r=[],o=(m,c,v,p,g)=>{let f=jo(v-m,p-c),x=-(p-c)/f*g,b=(v-m)/f*g;r.push(m-x,0,c-b,v-x,0,p-b,v+x,0,p+b,m-x,0,c-b,v+x,0,p+b,m+x,0,c+b)};o(-.006,0,.006,0,.0012);for(let m of[-1,1]){o(.001,0,.01,m*.013,3e-4),o(-.002,0,-.014,m*.012,3e-4),o(.004,0,.01,m*.004,3e-4);for(let[c,v]of[[.01,.013],[-.014,.012],[.01,.004]])for(let p=0;p<6;p++){let g=p/6*2*pt,f=(p+1)/6*2*pt,x=.0022;r.push(c,0,m*v,c+mn(g)*x,0,m*v+ot(g)*x,c+mn(f)*x,0,m*v+ot(f)*x)}}s.setAttribute("position",new Fe(r,3)),s.setAttribute("normal",new Fe(r.map((m,c)=>c%3===1?-1:0),3)),s.setAttribute("uv",new Fe(new Float32Array(r.length/3*2),2));let a=new fi(s,Ye({f:"if(uMir==2.){gl_FragColor=vec4(.8);return;}alb=vec3(.02,.016,.010);gl=.1;"}),7),h=new Zt;a.frustumCulled=!1,a.layers.enable(2),n.add(a);let l=0,d=1,u=m=>{let c=0;for(let v of e.room.all)if(v.here&&v.o.pos.y>-.22)for(let p=1;p<v.ends.length;p++){let g=v.ends[p-1],f=v.ends[p].x-g.x,x=v.ends[p].z-g.z,b=Ee(((m.x-g.x)*f+(m.z-g.z)*x)/(f*f+x*x+1e-9),0,1),y=m.x-g.x-f*b,A=m.z-g.z-x*b,S=1-(jo(y,A)-v.r)/(.2+.4*(v.o.v||0));S>c&&(c=S,l=Zi(-A,y))}return ii(c,1)};return{mesh:a,L:i,step(m){a.visible&&(d+=((_e.uSea.value.x+_e.uSea.value.y>.13?0:1)-d)*Ge(m,4),i.forEach((c,v)=>{c.w-=m,c.f-=m;let p=u(c);p>0&&c.f<0&&(c.a=l+z(-.35,.35),c.v=.55+.7*p,c.f=z(.1,.22),c.w=z(.5,1.6),rn(c.x,c.z,.2)),c.w<0&&(c.w=z(.5,3.5),c.v=z(.25,.6),c.a+=z(-.9,.9),jo(c.x,c.z+1.9)>1.3&&(c.a=Zi(-(-1.9-c.z),-c.x)),rn(c.x,c.z,.16)),c.v*=Em(-m*4.5),c.x+=mn(c.a)*c.v*m,c.z-=ot(c.a)*c.v*m,h.position.set(c.x,cr(c.x,c.z)-.0015,c.z),h.rotation.y=c.a,h.scale.setScalar(c.s*(d<.02?1e-4:d)),h.updateMatrix(),a.setMatrixAt(v,h.matrix)}),a.instanceMatrix.needsUpdate=!0)}}}function Cm(n,e){let t=e.loon=Tb(e),i=e.turtle=Ab(e),s=e.frog=Eb(e),r=e.eel=Cb(e),o=e.eagle=Pb(e,n),a=e.beaver=Am(e),h=Rb(e,n),l=e.striders=Lb(n,e);for(let d of[t,i,s,r,a])n.add(d.group);return{calls:{Loon:()=>e.here.loon&&t.call(),"Painted turtle":()=>e.here.turtle&&i.call(),Bullfrog:()=>e.here.frog&&s.call(),Eagle:()=>e.here.eagle&&o.call(!0),"Eel (night)":()=>e.here.eel&&r.call(),Beaver:()=>a.call()},bodies:()=>[t,i,r,a,a.hidden?a:a.rear],season(d){let u=e.here,m=c=>{c.m="away",c.t=0,c.hidden=!0,c.group.visible=!1};l.mesh.visible=u.striders,u.loon||(m(t),t.under=!1),u.turtle?i.m==="sleep"&&(m(i),i.T=z(8,30)):d.water<=8?i.sleep():m(i),u.frog?s.m==="sleep"&&(s.m="float",s.t=0,s.T=z(25,45),s.pos.set(s.spot[0],-.018,s.spot[1])):(s.m="sleep",s.t=0,s.v=0,s.pos.set(-.62,rt(-.62,-1.42)+.022,-1.42),s.yaw=.4),a.away(),!u.eel&&r.m!=="away"&&(r.m="away",r.clock=0)},step(d,u){t.step(d),i.step(d),s.step(d),r.go2(d),o.step(d),a.step(d),h.step(d),l.step(d)}}}var{sin:Kh,cos:Qo,max:jh,min:ea,hypot:Rm,sqrt:E5}=Math,Pm=2.4,Ib={loon:n=>n.under?[-.3,.56,.085]:[-.3,.36,.1],beaver:()=>[-.76,.37,.125],turtle:()=>[-.08,.09,.06],frog:()=>[-.12,.045,.034],bass:n=>[-.42*n.L,.42*n.L,.115*n.L],sunfish:n=>[-.4*n.L,.4*n.L,.18*n.L]},Qh={beaver:9,loon:6,bass:4,turtle:2.5,eel:2.5,sunfish:1.5,frog:1},Db={beaver:.6,loon:.95,turtle:.14,frog:.1,eel:.14,sunfish:.1},Nb=n=>n.kind==="bass"?.05+.55*n.o.L:Db[n.kind],Fb=(n,e)=>n.kind==="loon"?e.kind==="beaver"?2.2:.28:n.kind==="beaver"?e.kind==="loon"?1.7:.25:Nb(e),Ub=(n,e)=>{let t=e.o,i=n.L<.1;return e.kind==="bass"?t.guards&&n.near?.06+.12*t.v:((i?.09:.13)+.26*t.L+.32*ea(1.2,t.v))*(t.m==="stalk"?.55:1):{loon:i?.55:.95,beaver:i?.42:.6,turtle:.13+.12*t.v,frog:.11+.14*t.v,eel:.12,sunfish:.1}[e.kind]};function zb(n,e,t,i,s,r,o){let a=e.x-n.x,h=e.y-n.y,l=e.z-n.z,d=i.x-t.x,u=i.y-t.y,m=i.z-t.z,c=n.x-t.x-s.x*r,v=n.y-t.y-s.y*r,p=n.z-t.z-s.z*r,g=a*a+h*h+l*l,f=d*d+u*u+m*m,x=d*c+u*v+m*p,b=a*c+h*v+l*p,y=a*d+h*u+l*m,A=g*f-y*y,S=A>1e-9?Ee((y*x-b*f)/A,0,1):.5,R=(y*S+x)/f;return R<0?(R=0,S=Ee(-b/g,0,1)):R>1&&(R=1,S=Ee((y-b)/g,0,1)),o.set(c+a*S-d*R,v+h*S-u*R,p+l*S-m*R),o.length()}function Lm(){let n=[],e=re(),t=re(),i=re(),s=re(),r=[],o=(u,m)=>{let c=m==="eel"?3:1;u.heed=re(),n.push(u.body={o:u,kind:m,i:n.length,here:!1,ends:Array.from({length:c+1},()=>re()),r:.02,h:re(1,0,0),vel:re(),sum:re()}),r.push([])},a=(u,m,c,v)=>{let p=99;for(let g=1;g<u.ends.length;g++)for(let f=1;f<m.ends.length;f++){let x=zb(u.ends[g-1],u.ends[g],m.ends[f-1],m.ends[f],s,c,t);x<p&&(p=x,v.copy(t))}return p-u.r-m.r},h=u=>u.o.pos.y>-.1;function l(u,m,c,v,p,g){let f=u.o,x=Fb(u,m);if(v>=x||f.prey===m.o||f.foe===m.o&&f.m==="charge")return;f.dir&&u.kind!=="eel"&&m.o.v>.5&&v<.15&&p<.7&&!(f.alarm>0)&&Qh[m.kind]>Qh[u.kind]&&f.flee(m.o.pos,.6),i.copy(c).multiplyScalar(g);let b=Ee(1-v/x,0,1.2)*(1-.5*p/Pm);if(f.v>.04){let A=i.dot(u.h);A<0&&i.addScaledVector(u.h,-.8*A),i.length()<.3&&i.add(t.set(-u.h.z,0,u.h.x).multiplyScalar(.5))}h(u)&&(i.y=0);let y=i.length();y>1e-4&&u.sum.addScaledVector(i,b/y)}let d={all:n,add:o,gap:(u,m)=>u.body.here&&m.body.here?r[ea(u.body.i,m.body.i)][jh(u.body.i,m.body.i)]??99:99,free:(u,m,c,v,p)=>n.every(g=>!g.here||g.o===p||Rm(g.o.pos.x-u,g.o.pos.y-m,g.o.pos.z-c)>v),who(u,m,c){let v=null,p=c;for(let g of n)if(g.here&&g.o!==u&&m.includes(g.kind)){let f=d.gap(u,g.o);f<p&&(p=f,v=g.o)}return v},steer(u,m,c,v=1.9,p=0){let g=t.copy(u.heed).multiplyScalar(v);if(p&&g.addScaledVector(ei(i.copy(u.pos).addScaledVector(u.body.h,p),.2,e,-9),5),g.lengthSq()<.01)return[m,c];let f=Qo(m)*Qo(c)+g.x,x=Kh(c)+g.y,b=-Kh(m)*Qo(c)+g.z;return[Math.atan2(-b,f),h(u.body)?c:Ee(Math.atan2(x,Rm(f,b)),-1.1,.9)]},step(u){for(let m of n){let c=m.o;if(m.here=!c.hidden&&c.m!=="away"&&c.m!=="out",m.sum.set(0,0,0),!m.here){c.heed.set(0,0,0);continue}if(m.h.set(Qo(c.yaw)*Qo(c.pitch),Kh(c.pitch),-Kh(c.yaw)*Qo(c.pitch)),m.vel.copy(m.h).multiplyScalar(c.v||0),m.kind==="eel"){for(let v=0;v<4;v++)m.ends[v].copy(c.trail[v*38]||c.pos);m.r=.02}else{let[v,p,g]=Ib[m.kind](c);m.ends[0].copy(c.pos).addScaledVector(m.h,v),m.ends[1].copy(c.pos).addScaledVector(m.h,p),m.r=g}}for(let m=0;m<n.length;m++)for(let c=m+1;c<n.length;c++){let v=n[m],p=n[c];if(r[m][c]=99,!v.here||!p.here)continue;let g=p.o.pos.x-v.o.pos.x,f=p.o.pos.y-v.o.pos.y,x=p.o.pos.z-v.o.pos.z;if(g*g+f*f+x*x>25)continue;s.copy(p.vel).sub(v.vel);let b=s.lengthSq(),y=b>1e-4?Ee(-(g*s.x+f*s.y+x*s.z)/b,0,Pm):0,A=r[m][c]=a(v,p,0,e);if(A<0){let R=e.length()||1,_=v.o.still?99:Qh[v.kind],M=p.o.still?99:Qh[p.kind],w=-A*ea(1,u*9)/R;v.o.m!=="hooked"&&v.o.pos.addScaledVector(e,w*M/(_+M)),p.o.m!=="hooked"&&p.o.pos.addScaledVector(e,-w*_/(_+M))}let S=y>.05?a(v,p,y,e):A;e.normalize(),l(v,p,e,S,y,1),l(p,v,e,S,y,-1)}for(let m of n)m.here&&m.o.heed.lerp(m.sum.clampLength(0,1.4),Ge(u,.14))},around:(u,m)=>n.filter(c=>c.here&&c.o.pos.distanceTo(u)<m+(c.kind==="beaver"||c.kind==="loon"?.8:.3)),part(u,m,c){let v=0;for(let p of m){let g=p.o;if(g.prey===u&&g.m!=="stalk")continue;let f=99;for(let S=1;S<p.ends.length;S++){let R=p.ends[S-1],_=p.ends[S],M=_.x-R.x,w=_.y-R.y,C=_.z-R.z,P=Ee(((u.pos.x-R.x)*M+(u.pos.y-R.y)*w+(u.pos.z-R.z)*C)/(M*M+w*w+C*C),0,1);t.set(u.pos.x-R.x-M*P,u.pos.y-R.y-w*P,u.pos.z-R.z-C*P);let k=t.length();k<f&&(f=k,e.copy(t))}e.divideScalar(jh(f,.001));let x=f-p.r-u.L*.13,b=Ub(u,p);if(x>b)continue;x<0&&u.pos.addScaledVector(e,ea(1.6*c,-x*ea(1,c*24)));let y=1-jh(0,x)/b,A=e.dot(p.h);A>0&&e.addScaledVector(p.h,-.7*A).normalize(),u.dir.addScaledVector(e,2.8*y),v=jh(v,y*(.5+ea(1.4,g.v)*1.6)),g.v>.8&&x<b*.75&&!(u.alarm>0)&&u.flee(t.copy(u.pos).sub(e),.6)}return v}};return d}var{sin:eu,cos:tu,PI:kb,hypot:Im,max:Bb,min:k5,tan:Ob,abs:Dm}=Math,Zr=class{constructor(e,t,i,s=1,r=t,o=.3){let a=dm(t,s),h=vm(e,r,a);h.body.uniforms.uLen.value=o,this.n=i,this.A=[4,4,4].map(l=>new Zn(new Float32Array(i*l),l).setUsage(fs)),this.group=new lt,this.meshes=[a.body,a.fins].map((l,d)=>{["iA","iB","iC"].forEach((m,c)=>l.setAttribute(m,this.A[c]));let u=new fi(l,d?h.fins:h.body,i);return u.frustumCulled=!1,u.renderOrder=d?5:0,u.layers.enable(1),d?u.instanceMatrix=this.im:this.im=u.instanceMatrix,this.group.add(u),u}),this.im.setUsage(fs),this.mats=h}set(e,t,i,s,r){this.meshes[0].setMatrixAt(e,t),this.A[0].setXYZW(e,...i),this.A[1].setXYZW(e,...s),this.A[2].setXYZW(e,...r)}flush(){this.im.needsUpdate=!0;for(let e of this.A)e.needsUpdate=!0}};function Vb(n,e,t,i){let s=new Zr(e,i==="fry"?"bass":i,1,1,i),r=new Zt,o=+(t.get("len")||.5);return s.mats.body.uniforms.uLen.value=o,n.add(s.group),{season(){},weather(){},names:[],here:()=>!0,call(){},step(a,h){r.position.set(+(t.get("x")||0),+(t.get("y")||-1),+(t.get("z")||-.62)),r.rotation.set(0,+(t.get("yaw")||0),0),r.scale.setScalar(o),r.updateMatrix(),s.set(0,r.matrix,[h*4,+(t.get("amp")||.3),+(t.get("bend")||0),0],[+(t.get("jaw")||0),+(t.get("gill")||0),h*6,+(t.get("fin")||1)],[.3,.8,+(t.get("pec")||.7),.5]),s.flush()}}}function Nm(n,e,t,i){if(t.get("model")&&!t.get("model").startsWith("_"))return Vb(n,i,t,t.get("model"));let s=new Xh;n.add(s);let r=[new Yr(.47,0),null,new Yr(.23,2)],o={bass:r,fx:s,dark:0,act:1,gloom:0,iced:!1,here:{},t:0,edge:(_,M=.5)=>Dm(_)*Ob(e.fov*kb/360)*e.aspect+M};o.perch=new fl(16,_=>new Hs({L:z(.165,.235),pos:re(-4.5+z(-.4,.4),-1.1+z(-.2,.2),-3.2+z(-.4,.4)),glide:!0,turn:2.4,tau:.18,breath:1.4,stride:.68,tone:.3+.5*z()}),{sep:1.05,spread:.55,speed:1.35,feed:.035,align:1.1,brain:Mm(()=>{let _=z()<.5?1:-1,M=z()<.45?-1.9:-2.7,w=o.perch.depth||0;return o.close&&o.act<.4&&z()<.7?[[_*-o.edge(-2.7,.5),-1.2,-2.7],[_*-.8,z(-1,-.75),-1.8],[_*.4,z(-.8,-.5),z(-1.5,-1.2)],[_*o.edge(-2.2,.9),-1,-2.2],[_*o.edge(-4,.8),-1.4,-4.4]]:[[_*-o.edge(-3.4,.4),-1,-3.4],[_*-.9,z(-1.35,-.8),M-.3],[_*.6,z(-1.3,-.7),M],...z()<.4?[[_*1.1,-1.1,-3.4],[_*-.5,-1.3,-3.2],[_*.8,-.9,-2.6]]:[],[_*o.edge(-3,.9),-1.1,-3.2],...z()<.35?[[_*o.edge(-4.2,.8),-1.4,-4.6]]:[]].map(([C,P,k])=>[C,P+w,k])})});let a=[[[-1,-.5,-1.95],[-1.45,-.38,-2.3],[-.65,-.62,-1.7],[-1.9,-.6,-2.6],[-.3,-.45,-2.1]],[[1.5,-.55,-2.9],[1.05,-.75,-2.3],[.4,-.45,-2.4],[1.9,-.5,-2.6]],[[-.45,-1.25,-1.6],[-1.05,-1.15,-2.1],[.3,-1.38,-1.7],[-3.1,-1.25,-2.7],[-.2,-1.05,-2.3]]],h=[[[-.35,-1.74,-2.5],[-.6,-1.76,-2.3]],[[.95,-1.7,-2.55],[1.15,-1.66,-2.7]]],l=a.map((_,M)=>new fl([42,36,90][M],()=>Object.assign(new Hs({L:M<2?z(.03,.046):z(.022,.03),pos:re(..._[0]).add(re(z(-.2,.2),z(-.1,.1),z(-.2,.2))),turn:5,tau:.09,breath:2.4,stride:.7,accel:.15,glide:!0,top:.03}),{near:!0}),{sep:M<2?1:.85,spread:M<2?.24:.17,speed:M<2?1.6:2.6,feed:.12,align:M<2?.8:.3,brain(w,C,P){(!P.next||P.t>P.next)&&(P.next=P.t+(M<2?z(12,34):z(28,60)),P.to=re(...Xr(P.deep&&M<2?h[M]:_))),P.goal.lerp(u.copy(P.to).add(re(.12*eu(P.t*.4),.05*eu(P.t*.3),.1*tu(P.t*.35))),1-Math.exp(-w*(P.panic>.3?2:M<2?.22:.1)))}})),d=o.brood=l[2];o.young=l,r[1]=o.father=new Zh(.36,1,d),o.fry={fish:l.flatMap(_=>_.fish),scare:(_,M)=>l.forEach(w=>w.scare(_,M)),step:(_,M)=>l.forEach(w=>w.step(_,M))};let u=re();o.sunfish=new Jh(.155);let m=[[new Zr(i,"bass",3,1,"bass",.4),r],[new Zr(i,"wperch",16,.75,"wperch",.2),o.perch.fish],[new Zr(i,"bass",168,.32,"fry",.04),o.fry.fish],[new Zr(i,"sunfish",1,1,"sunfish",.16),[o.sunfish]]];m.forEach(([_])=>n.add(_.group)),o.prey=(_,M,w=_.L*.34)=>{let C,P=M,k=_.heading(re());for(let F of[...o.fry.fish,...o.perch.fish,...o.extra||[]]){if(F.hidden||F.L>w)continue;let G=F.pos.distanceTo(_.pos);G<P&&u.copy(F.pos).sub(_.pos).dot(k)>G*.1&&(P=G,C=F)}return C},o.eat=_=>{_.hidden=!0,_.gone=z(60,140),_.eaten?.()},o.scare=(_,M,w)=>{if(o.fry.scare(_,M),(!w||w.L>.3)&&o.perch.scare(_,M),!w)for(let C of[...r,o.sunfish])C.pos.distanceTo(_)<M*.75&&C.flee(_,.7)},o.room=Lm();let c=Cm(n,o,t);for(let _ of r)o.room.add(_,"bass");o.room.add(o.sunfish,"sunfish");for(let _ of["loon","beaver","turtle","frog","eel"])o.room.add(o[_],_);let v=[...r],p=()=>m.flatMap(_=>_[1]),g=new Rr,f=new Ne(9,9),x={x:0,y:0,t:0,v:0};addEventListener("pointermove",_=>{let M=performance.now(),w=Im(_.clientX-x.x,_.clientY-x.y)/Bb(8,M-x.t);x.v=x.v*.6+w*.4,Object.assign(x,{x:_.clientX,y:_.clientY,t:M}),f.set(_.clientX/innerWidth*2-1,1-_.clientY/innerHeight*2)}),addEventListener("pointerdown",_=>{_.pointerType==="touch"&&Object.assign(x,{x:_.clientX,y:_.clientY,t:performance.now(),v:0})});let b=()=>{if(o.noTouch)return;if(x.v<.9||performance.now()-x.t>120){x.v*=.9;return}g.setFromCamera(f,e);let _=re();for(let M of p()){if(M.hidden)continue;g.ray.closestPointToPoint(M.pos,_);let w=_.distanceTo(M.pos),C=_.distanceTo(e.position);w<.1+M.L*.55&&C<3.6&&M.flee(_,.55)}o.beaver.hidden||(g.ray.closestPointToPoint(o.beaver.pos,_),_.distanceTo(o.beaver.pos)<.3&&o.beaver.startle())},y={"Largemouth bass":()=>{let _=r[0];_.way=[re(-.7,-1,-1.7),re(.5,-1.15,-1.45)],_.pace=.7,_.spot=_.spot,_.mood("move"),_.way.push(re(_.spot[0],_.spot[1],_.spot[2]))},"White perch":()=>{let _=o.perch,M=_.at.x<0?-1:1;if(Im(_.at.x,_.at.z)>3.6){let w=re(M*o.edge(-3,.5),-1.1,-3);_.fish.forEach(C=>C.pos.add(u.copy(w).sub(_.at))),_.goal.copy(w),_.at.copy(w)}_.way=[re(M*.9,-1.05,-2.3),re(-M*.5,-.95,-1.95),re(-M*o.edge(-3,1.2),-1.1,-3.2)]},Pumpkinseed:()=>{o.here.sunfish&&o.sunfish.call()},"Father bass":()=>{if(o.here.nest){let C=o.father;C.pos.distanceTo(d.at)>2.5&&C.settle(o),C.rest=-1,C.calm=0;return}if(!o.here.brood)return;let _=d,M=_.at.x<0?-1:1,w=o.edge(-2,.15);if(Dm(_.at.x)>w){let C=re(M*w,-1.2,-2.1).sub(_.at);_.fish.forEach(P=>P.pos.add(C)),_.at.add(C),_.goal.copy(_.at),o.father.pos.add(C)}_.to=re(-.25,-1.15,-1.45),_.next=_.t+45},"Bass hunts":()=>{if(!o.here.hunt)return;let _=r[0];_.hunger=1.3;let M=o.fry.fish.filter(w=>!w.hidden).sort((w,C)=>w.pos.distanceTo(_.pos)-C.pos.distanceTo(_.pos))[0];M&&(_.prey=M,_.mood("stalk",14))},...c.calls},A=_=>{let M=_.doy,w=(k,F)=>M>=k&&M<=F,C=Ee((_.water-2)/16,.16,1),P={};return P.loon=w(102,305)&&!_.iced,P.turtle=w(92,296)&&_.water>8,P.frog=w(116,288)&&_.water>9.5,P.striders=w(110,300)&&!_.iced,P.sunfish=_.water>14,P.eel=_.water>7,P.nest=w(136,164),P.brood=w(165,197),P.father=P.nest||P.brood,P.hunt=C>.3,P.eagle=!_.iced||_.snow<.7,{d:M,on:w,act:C,h:P,key:JSON.stringify([P,_.iced,C<.4,w(165,262),w(263,318)])}},S={Pumpkinseed:"sunfish","Father bass":"father","Bass hunts":"hunt",Loon:"loon","Painted turtle":"turtle",Bullfrog:"frog",Eagle:"eagle","Eel (night)":"eel"},R=_e.uOcc.value;return{W:o,calls:y,names:Object.keys(y),call:_=>y[_]?.(),here:_=>o.here[S[_]]!==!1,weather(_){o.dark=_.dark,o.gloom=Ee(_.cloud*.6+_.rain*.6,0,1)*(1-o.dark),o.rain=_.rain},jumps:_=>A(_).key!==o.key,season(_,M){let{d:w,on:C,act:P,h:k,key:F}=A(_),G=Object.assign(o.here,k);if(o.iced=_.iced,o.autumn=C(258,334),o.leafy=C(135,300),o.act=P,M&&F===o.key)return;o.key=F;let V=[-.42,-2.62];_e.uNest.value.set(...V,G.nest?1:0),o.father.family=G.nest?"nest":G.brood?"brood":null,d.off=!G.brood,G.nest?d.at.set(V[0],rt(...V)+.13,V[1]):G.brood&&(d.goal.set(-.45,-1.25,-1.6),d.at.copy(d.goal),d.next=0);let $=d.at.clone(),B=C(165,262)?1:C(263,318)?.5:w>318||w<100?.22:.14,te=o.act<.4;l.forEach((Q,Z)=>{Q.off=Z===2&&!G.brood,Q.deep=te,Q.next=0,Q.fish.forEach((oe,D)=>{oe.L0??(oe.L0=oe.L),oe.L=oe.L0*(Z<2?_.growth:1),oe.r=oe.L*.16,oe.out=Q.off||Z<2&&D>=Math.ceil(Q.fish.length*B),oe.hidden=oe.out,oe.gone=0,oe.alarm=0;let ue=Z<2&&te?h[Z][0]:a[Z][0];oe.pos.set(ue[0]+z(-.2,.2),ue[1]+z(-.08,.08),ue[2]+z(-.2,.2))});let ie=Z<2&&te?h[Z][0]:a[Z][0];Z<2&&(Q.goal.set(...ie),Q.at.copy(Q.goal))}),d.at.copy($),d.goal.copy($),o.perch.depth=te?-.42:0,o.perch.way=[];for(let Q of r)Q.settle(o);c.season(_)},freeCam(_){if(t.has("follow")){let F={...o,bass:r[0],perch:o.perch.fish[0],fry:o.fry.fish[0]}[t.get("follow")],G=+(t.get("d")||.8),V=+(t.get("a")||1.57)+(t.has("rel")?F.yaw:0),$=+(t.get("e")||-.2);_.position.set(F.pos.x+G*tu(V)*tu($),F.pos.y+G*eu($),F.pos.z+G*eu(V)*tu($)),_.lookAt(F.pos),_.updateMatrixWorld();return}let[M,w,C,P,k]=t.get("free").split(",").map(Number);_.position.set(M,w,C),_.rotation.set(k||0,P||0,0,"YXZ"),_.updateMatrixWorld()},step(_,M){o.t=M,b(),o.room.step(_);for(let C of v)C.think(_,o),C.step(_);if(o.sunfish.think(_,o),o.sunfish.step(_),o.rain>.25&&!o.iced&&z()<o.rain*_*45){let C=-.7-2.6*z(),P=z(-1,1)*o.edge(C,0);s.add(re(P,-.02-.03*z(),C),re(0,-.16,0),z(6e-4,.0019),5,0)}o.perch.step(_,o),o.fry.step(_,o),c.step(_,M),s.step(_);for(let C of r)!C.brood&&C.v/C.L>1.6&&o.fry.scare(C.pos,C.L*.9);for(let[C,P]of m)P.forEach((k,F)=>k.write(C,F)),C.flush();let w=[...v,...c.bodies()];for(let C=0;C<10;C++){let P=w[C];P&&!P.hidden?R[C].set(P.pos.x,P.pos.y,P.pos.z,P.L*.3):R[C].set(0,50,0,.1)}}}}var qe=(n,e={},...t)=>{let i=Object.assign(document.createElement(n),e);return i.append(...t),i},xl=n=>{let e=Math.round(n*60)%1440,t=Math.floor(e/60);return`${t%12||12}:${String(e%60).padStart(2,"0")} ${t<12?"am":"pm"}`},Um=(n,e,t,i)=>{let s=e.map(([a,h])=>qe("button",{type:"button",textContent:h,onclick:()=>{i(a),r()}})),r=()=>s.forEach((a,h)=>a.setAttribute("aria-pressed",e[h][0]===t()));r();let o=qe("div",{className:"set picks",role:"group",ariaLabel:n},qe("span",{textContent:n}),...s);return o.mark=r,o},Fm=(n,e,t,i)=>{let s=qe("select",{onchange:()=>{i(s.value),s.blur()}},...Object.entries(e).map(([o,a])=>qe("option",{value:o,textContent:a.name||a})));s.value=t();let r=qe("label",{className:"pick"},n,s);return r.show=()=>(s.value=t(),s.options[0].textContent=gn()?`${n}: now`:"Now",s),r};function nu(n,e){let t={now:"Now"},i=Fm("Season",{...t,...Vr},()=>n.season,l=>{e("season",l),a()}),s=Fm("Weather",{...t,...ps},()=>n.weather,l=>{e("weather",l),a()}),r=qe("output"),o=qe("input",{type:"range",min:0,max:24,step:.05,oninput:()=>{e("hour",+o.value),a()},onchange:()=>o.blur()}),a=()=>{i.show();for(let l of s.show().options)l.disabled=l.value!=="now"&&!n.allowed(l.value);document.activeElement!==o&&(o.value=n.h),r.textContent=n.hour==="now"?"Now":xl(n.h),h.disabled=n.season==="now"&&n.weather==="now"&&n.hour==="now"},h=qe("button",{type:"button",className:"now",textContent:"Everything now",onclick:()=>{e("hour","now"),e("weather","now"),n.season!=="now"&&e("season","now"),a(),h.blur()}});return a(),setInterval(a,1500),[i,s,qe("label",{className:"time"},"Time",o,r),h]}function zm(n,e=i=>n.call(i),t=()=>!0){let i=n.names.filter(r=>!/night|hunts/i.test(r)).map(r=>qe("button",{type:"button",textContent:r,onclick:o=>{e(r),o.target.blur(),_s()}})),s=()=>i.forEach(r=>{r.disabled=!n.here(r.textContent)||!t(r.textContent),r.title=r.disabled?"Not here at this time":""});return s(),setInterval(s,700),[qe("div",{className:"calls"},...i)]}function km(){let n=qe("p",{id:"words"});document.body.append(n);let e=0,t=(i,s=5)=>{i&&(n.textContent=i),n.className=i?"on":"",e=s};return t.step=i=>{e>0&&(e-=i)<=0&&(n.className="")},t}var Bm=matchMedia("(max-width: 760px), (max-height: 480px)"),fd=matchMedia("(pointer: coarse)"),Jr=()=>fd.matches,gn=()=>fd.matches||Bm.matches,Om=()=>{},ud=()=>{},dd=()=>ud(),_s=()=>Om();function iu(n,e=!1){let t=qe("button",{id:"show",type:"button"}),i=document.querySelector("canvas"),s,r=()=>{t.className="",clearTimeout(s),s=setTimeout(()=>{t.className=e?"":"rest"},6e3)},o=l=>{e=l,n.classList.toggle("shut",!l),t.textContent=l?"Hide controls":"Show controls",t.setAttribute("aria-expanded",l),r()},a=()=>{let l=gn();document.documentElement.classList.toggle("phone",l),l&&(n.classList.remove("off"),document.body.style.cursor="")};t.setAttribute("aria-controls","ui"),t.onclick=()=>o(!e),document.body.append(t);let h=e;o(!1),ud=()=>{ud=()=>{},h&&gn()&&innerHeight>innerWidth&&o(!0)},i.addEventListener("pointerdown",()=>{gn()&&o(!1)}),addEventListener("pointerdown",r),addEventListener("keydown",l=>{l.key==="Escape"&&gn()&&o(!1)}),Om=()=>{gn()&&o(!1)},Bm.addEventListener("change",a),fd.addEventListener("change",a),a()}var{min:Hm,max:yl,sqrt:Vm,round:Gb}=Math,Gm=(n,e,t)=>yl(e,Hm(t,n)),Hb=.66,pd=.5;function Wm({gl:n,draw:e,size:t}){let i=n.getContext(),s=new Uint8Array(4),r={rate:60,every:1,iv:16.7,scale:1,top:1,picks:[]},o=()=>{n.setRenderTarget(null),i.readPixels(0,0,1,1,i.RGBA,i.UNSIGNED_BYTE,s)},a=x=>{o();let b=performance.now();for(let y=0;y<x;y++)e();return o(),(performance.now()-b)/x},h=x=>t(r.scale=x,r.top),l=()=>{r.every=yl(1,Gb(1e3/r.iv/r.rate))},d=0,u=0,m=0,c=0,v=0,p=!1,g=()=>{r.top=Hm(devicePixelRatio||1,2,Vm(26e5/(innerWidth*innerHeight))),h(r.top),a(1);let x=a(3),b=0;if(x>250)r.rate=20,h(r.top*pd);else{h(r.top*.6),a(1),b=a(3);let y=yl(.001,(x-b)/(r.top*r.top*.64)),A=yl(0,x-y*r.top*r.top),S=R=>Vm(yl(0,Hb*1e3/R-A)/y)/r.top;r.rate=S(60)>=.62?60:S(30)>=pd?30:20,h(r.top*Gm(S(r.rate),pd,1))}r.picks.push([+x.toFixed(1),+b.toFixed(1),+r.scale.toFixed(2),r.rate]),r.picks.length>6&&r.picks.shift(),l(),e(),v=performance.now(),u=m=c=0},f=()=>new Promise(x=>{let b=[],y=0,A=S=>{y&&b.push(S-y),y=S,b.length<13?requestAnimationFrame(A):(b.sort((R,_)=>R-_),r.iv=Gm(b[6],3,50),l(),x())};requestAnimationFrame(A)});return{P:r,async start(){g(),await f()},skip:()=>++d%r.every,seen(x,b){if(x>400){u=m=0;return}if(u+=x,m++,u<3e3)return;let y=u/m,A=r.every*r.iv;u=m=0,c=y>A*1.35?c+1:0,y<A*.7?(r.iv=y/r.every,l()):c>1&&b-v>2e4?a(2)>A*.8?g():(r.iv=y/r.every,l(),c=0,v=b):!p&&b-v>2e4&&(r.rate<60||r.scale<r.top*.9)&&(p=!0,g())}}}var qm=[["pond","Underwater","./"],["line","Waterline","line.html"],["days","Any day since 1940","days.html"],["fishing","Fishing","fishing.html"],["ice","Ice fishing","fishing.html?season=winter&hour=12&weather=sun"]];function su(n,e="pond"){let t=qm.map(([,r])=>qe("a",{textContent:r})),i=r=>r==="pond"||r==="line",s=()=>{let r=e==="fishing"&&n.env?.iced?"ice":e,o=new URLSearchParams;if(i(e))for(let a of["season","weather","hour"])n[a]!=="now"&&o.set(a,a==="hour"?(+n.hour).toFixed(2):n[a]);qm.forEach(([a,,h],l)=>{t[l].href=i(a)&&String(o)?h+"?"+o:h,a===r?t[l].setAttribute("aria-current","page"):t[l].removeAttribute("aria-current")})};return s(),setInterval(s,400),qe("nav",{className:"views",ariaLabel:"View"},...t)}var Xm=n=>Math.round(n*9/5+32)+"\xA0\xB0F",Wb=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],Ym=n=>{let e=Math.round(n*60)%1440,t=Math.floor(e/60);return`${t%12||12}:${String(e%60).padStart(2,"0")} ${t<12?"am":"pm"}`};function md(n){let e=Os(),t=n.live,i=n.season==="now"&&n.weather==="now"&&n.hour==="now",s=n.env,r=s.iced?`ice ${Math.max(1,Math.round(s.ice*39.4))} in`:`water ${Xm(s.water)}`;return[i?"Now at Lily Pond":n.season==="now"?"Lily Pond":Vr[n.season].name,`${n.season==="now"?`${Wb[e.month-1]} ${e.day}, `:""}${Ym(n.h)}`,n.weather!=="now"?ps[n.weather].name.toLowerCase():t?`${t.name}${n.season==="now"?", "+Xm(t.air):""}`:n.failed?"no weather data, typical weather":"weather loads",r].join(" \xB7 ")}var gd=()=>Object.assign(document.createElement("a"),{className:"credit",href:"https://open-meteo.com/",target:"_blank",rel:"noreferrer",textContent:"Weather data: Open-Meteo"});function $m({world:n,life:e,change:t}){let i=document.getElementById("ui");if(!e.names.length)return;let s=(f,x={},...b)=>{let y=Object.assign(document.createElement(f),x);return y.append(...b),y},r=s("output",{id:"status"}),o=(f,x)=>{let b=s("select",{onchange:()=>t(f,b.value)},s("option",{value:"now",textContent:"Now"}),...Object.entries(x).map(([y,{name:A}])=>s("option",{value:y,textContent:A})));return b},a=o("season",Vr),h=o("weather",ps),l=s("output"),d=s("input",{type:"range",min:0,max:24,step:.05,oninput:()=>{t("hour",+d.value),c()}}),u=s("button",{type:"button",className:"now",textContent:"Everything now",onclick:()=>{t("hour","now"),t("weather","now"),n.season!=="now"&&t("season","now")}}),m=e.names.map(f=>s("button",{type:"button",textContent:f,onclick:()=>{e.call(f),_s()}}));i.append(su(n),r,s("div",{className:"row"},s("label",{className:"pick"},"Season",a),s("label",{className:"pick"},"Weather",h),s("label",{className:"time"},"Time",d,l),u),s("div",{className:"row"},s("div",{className:"calls"},...m),s("span",{className:"key",textContent:"H hides this bar"})));function c(){let f=n.season==="now"&&n.weather==="now"&&n.hour==="now";a.value=n.season,h.value=n.weather,a.options[0].textContent=gn()?"Season: now":"Now",h.options[0].textContent=gn()?"Weather: now":"Now",(document.activeElement!==d||n.hour==="now")&&(d.value=n.h),l.textContent=n.hour==="now"?"Now":Ym(n.h),u.disabled=f;for(let x of h.options)x.disabled=x.value!=="now"&&!n.allowed(x.value);m.forEach((x,b)=>{x.disabled=!e.here(e.names[b]),x.title=x.disabled?"Not here in this season":"",x.ariaLabel=e.names[b]}),r.textContent=md(n)}n.onChange=c,c(),setInterval(c,5e3),i.append(gd());let v,p=!1,g=()=>{p||gn()||(i.classList.remove("off"),document.body.style.cursor="",clearTimeout(v),v=setTimeout(()=>{gn()||(!i.matches(":hover")&&!i.contains(document.activeElement)?(i.classList.add("off"),document.body.style.cursor="none"):g())},5e3))};addEventListener("pointermove",g),addEventListener("keydown",f=>{f.key.toLowerCase()==="h"&&!f.metaKey&&!f.ctrlKey&&!gn()&&(p=!p,i.classList.toggle("off",p)),g()}),i.addEventListener("click",f=>{f.target.tagName==="BUTTON"&&f.target.blur()});for(let f of[a,h,d])f.addEventListener("change",()=>f.blur());iu(i),g()}var{sin:xt,cos:ia,PI:jt,hypot:Zm,max:Ot,min:Sn,exp:Jm,abs:Ji,sqrt:ru,atan2:sT,asin:rT,round:jm,floor:qb,log10:Xb,pow:_l}=Math,ln=-1.42,Ki=-.12,bl=.127,Ii={worm:{name:"Soft worm",L:.15,sink:.16,vmax:1.5,tau:.11,soft:.16,hint:"The soft worm sinks slowly. Lift it a little, then let it sink. Bass often take it while it sinks.",next:"Lift the worm a little, then let it sink."},plug:{name:"Minnow plug",L:.09,sink:.02,vmax:.85,tau:.16,soft:.42,swims:!0,hint:"The minnow plug swims like a small fish. Keep it moving at an even speed.",next:"Keep the lure swimming."},popper:{name:"Popper",L:.062,sink:0,vmax:1.7,tau:.07,soft:.16,hint:"The popper floats. Give it a short pull, then wait until the rings are gone. Best in the evening.",next:"Give the popper a short pull, then wait."},jig:{name:"Ice jig",L:.046,sink:.42,vmax:1.3,tau:.07,soft:.16,hint:"Lift the jig a little, then let it sink. Fish are slow in cold water.",next:"Lift the jig a little, then let it sink."}},vd=(n,e=44,t=20,i=1,s=0)=>{let r=[],o=[],a=[],h=t+1;for(let d=0;d<=e;d++)for(let u=0;u<=t;u++){let m=d/e,c=u/t*2*jt,v=n(m);if(r.push(m-.5,v*ia(c),v*xt(c)*i),o.push(u/t,m),d<e&&u<t){let p=d*h+u;a.push(p,p+h,p+1,p+1,p+h,p+h+1)}}if(s){let d=n(1),u=r.length/3;for(let m=0;m<=5;m++)for(let c=0;c<=t;c++){let v=1-m/5,p=c/t*2*jt;if(r.push(.5-s*(1-v*v),d*v*ia(p),d*v*xt(p)*i),o.push(c/t,2),m<5&&c<t){let g=u+m*h+c;a.push(g,g+h,g+1,g+1,g+h,g+h+1)}}}let l=new Qe;return l.setAttribute("position",new Fe(r,3)),l.setAttribute("uv",new Fe(o,2)),l.setIndex(a),l.computeVertexNormals(),l},ta=(n,e)=>Kn(Array.from({length:n},(t,i)=>{let s=new Za(new as([[0,.002],[0,-.012],[6e-4,-.0175],[.004,-.0208],[.008,-.0185],[.0092,-.0125]].map(([r,o])=>re(r*e,o*e,0))),22,55e-5*e,6);return s.rotateY(i/n*2*jt+.5),s})),na=()=>Ye({bulk:!0,f:"alb=vec3(.045,.042,.038);gl=.95;sil=.35;"});function Yb(n){let e={},t=i=>{let s=new lt;return s.visible=!1,n.add(s),e[i]=s};{let i=t("worm"),s=r=>.0046*Sn(1,ru(r*9)*.8+.15,ru((1-r)*9)*.8+.15)*(Ji(r-.56)<.045?1.13:1);i.body=new zt(7,46,12,s,Ye({f:"float n=fbm(vec3(vUv*vec2(9.,60.),3.));alb=mix(vec3(.085,.094,.026),vec3(.046,.052,.017),n);alb=mix(alb,vec3(.008),step(.66,vn(vec3(vUv*vec2(14.,110.),9.))));gl=.55;tr=vec3(.030,.034,.010);"})),i.hook=new Ue(ta(1,1.25),na()),i.add(i.body,i.hook)}{let i=t("plug"),s=new Ue(vd(d=>.092*_l(Ot(0,xt(jt*_l(Sn(1,d*.985+.012),.88))),.72)+.004,48,22,.74),Ye({bulk:!0,f:`
      float y=vL.y,x=vL.x,back=smoothstep(.012,.058,y),bel=smoothstep(-.040,-.072,y),bars=smoothstep(.25,.75,.5+.5*sin(x*46.))*smoothstep(-.02,.03,y)*(1.-back)*step(x,.22);
      float sc=smoothstep(.35,.5,length(fract(vec2(x*46.+floor(y*70.)*.5,y*70.))-.5));
      alb=mix(vec3(.13,.13,.105)*(1.-.22*sc),vec3(.020,.034,.014),back);alb=mix(alb,vec3(.040,.055,.025),bars*.7);alb=mix(alb,vec3(.18,.080,.024),bel);sil=.42*(1.-back)*(1.-bel);gl=.95;
      float e=length(vL.xy-vec2(.335,.018));alb=mix(alb,vec3(.36,.29,.08),smoothstep(.027,.024,e));alb=mix(alb,vec3(.004),smoothstep(.016,.013,e));if(e<.027)sil=0.;
      float gi=abs(length(vL.xy-vec2(.36,.0))-.125);alb=mix(alb,vec3(.30,.035,.018),smoothstep(.010,.004,gi)*step(x,.27)*step(-.05,y)*step(y,.03));`})),r=new Ro(.105,20,-jt/2,jt);r.scale(1.25,1,1),r.rotateX(jt/2),r.rotateZ(-.72),r.translate(.455,-.022,0);let o=new Ue(r,Ye({f:"alb=vec3(.16,.16,.13);tr=vec3(.30,.30,.24);gl=1.;"})),a=new Ue(ta(3,.8/.09),na()),h=new Ue(ta(3,.8/.09),na());a.position.set(.1,-.088,0),h.position.set(-.5,-.01,0),h.rotation.z=-.9;let l=new lt;l.scale.setScalar(.09),l.add(s,o,a,h),i.add(l),i.h1=a,i.h2=h}{let i=t("popper"),s=new Ue(vd(d=>.165*_l(d,.55)*(1-.1*xt(jt*d))+.012,34,22,1,.12),Ye({bulk:!0,f:`
      float back=smoothstep(-.03,.05,vL.y);alb=mix(vec3(.105,.10,.055),vec3(.034,.060,.012),back);float s=vn(vL*17.+4.);alb=mix(alb,vec3(.012,.020,.008),smoothstep(.60,.68,s)*back);gl=.95;
      float e=length(vec2(vL.x-.24,vL.y-.075));alb=mix(alb,vec3(.22,.16,.02),smoothstep(.052,.046,e));alb=mix(alb,vec3(.004),smoothstep(.028,.022,e));if(vUv.y>1.5)alb=vec3(.42,.030,.018);`})),r=[];for(let d=0;d<16;d++){let u=new Jt(.72*z(.7,1.1),.035,8,1);u.translate(-.36,0,0);let m=u.attributes.position,c=z(6.28),v=z(.03,.22);for(let p=0;p<m.count;p++){let g=-m.getX(p);m.setY(p,m.getY(p)*xt(jt*Ee(g*1.2+.1,0,1))+ia(c)*v*g),m.setZ(p,xt(c)*v*g)}u.rotateX(c*.5),u.translate(-.47,0,0),u.computeVertexNormals(),r.push(u)}let o=new Ue(Kn(r),Ye({f:"float n=vn(vL*22.);alb=mix(vec3(.075,.07,.042),vec3(.018,.022,.008),step(.55,n)*.8);tr=alb*.5;"})),a=new Ue(ta(3,.75/.062),na()),h=new Ue(ta(3,.75/.062),na());a.position.set(.05,-.14,0),h.position.set(-.5,0,0),h.rotation.z=-1.1;let l=new lt;l.scale.setScalar(.062),l.add(s,o,a,h),i.add(l),i.h1=a,i.h2=h}{let i=t("jig"),s=new Ue(vd(a=>.118*_l(Ot(0,xt(jt*_l(Sn(1,a*.97+.02),1.35))),.8)+.01,40,20,.34),Ye({bulk:!0,f:"float h=fract(vL.x*6.+vL.y*1.5),e=smoothstep(.42,.5,abs(h-.5));alb=mix(vec3(.34,.33,.30),vec3(.42,.27,.07),smoothstep(.06,-.12,vL.x));alb*=mix(1.,.72,e*.5);sil=.75;gl=1.;alb=mix(alb,vec3(.36,.022,.014),smoothstep(-.33,-.38,vL.x));if(vL.x<-.36)sil=.05;"})),r=new Ue(ta(3,.62/.046),na());r.position.set(-.5,0,0),r.rotation.z=-jt/2;let o=new lt;o.scale.setScalar(.046),o.rotation.z=jt/2,o.add(s,r),i.add(o),i.spin=o,i.h1=r,i.h2=r}for(let i in e)bn(e[i],0,1);return e}function $b(n){let e=new lt,t={..._e,uT:{value:.3}},i=bt+"varying vec3 vW,vL,vN;void main(){vL=position;vN=mat3(modelMatrix)*normal;vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",s="vec3 up=uSkyCol/max(uPass,.04);",r=new Ue(new Ro(bl,48).rotateX(jt/2),new Xt({uniforms:t,side:Pt,transparent:!0,vertexShader:i,fragmentShader:bt+`varying vec3 vW,vL,vN;uniform float uT;
    void main(){if(uMir>.5)discard;${s}float a=atan(vL.z,vL.x),r=length(vL.xz)/${bl},lim=.965+.010*sin(a*3.+1.)+.005*sin(a*8.);if(r>lim+.02)discard;
      vec3 d=normalize(vW-cameraPosition);vec2 p=vL.xz,h=d.xz;float A=dot(h,h),B=dot(p,h),C=dot(p,p)-${bl}*${bl},k=(-B+sqrt(max(0.,B*B-A*C)))/max(A,1e-4),y=k*d.y,top=uT*.92;vec3 c;vec3 sun=uSunCol*max(uSunAir.y,0.)*.5;
      if(y>top){vec2 q=(p+h*(top/d.y))*9.;c=up*vec3(.95,1.,1.04)*(1.25+.25*sin(q.x*2.+uTime*1.7)*sin(q.y*2.3-uTime*1.3))+sun*.6;}
      else{float v=y/top;vec2 w=p+h*k;float an=atan(w.y,w.x);c=(up*.62+sun*.7)*mix(vec3(.16,.30,.28),vec3(.74,.90,.94),pow(v,.9))*(.88+.10*sin(y*330.+an)+.14*(vn(vec3(an*4.,y*26.,3.))-.5));c*=mix(.72,1.,smoothstep(.0,.10,v));}
      c*=1.-.35*smoothstep(lim-.09,lim,r);gl_FragColor=vec4(fog(c,vW),smoothstep(lim+.02,lim-.01,r));}`}));r.position.set(Ki,-.006,ln);let o=new Ue(new Tr(1,1,1,40,24,!0).translate(0,-.5,0),new Xt({uniforms:t,side:Pt,transparent:!0,depthWrite:!1,blending:Pr,vertexShader:bt+`varying vec3 vW,vN;varying float vD;void main(){float d=-position.y,D=d*1.7;vD=d;vec3 ax=normalize(mix(vec3(0.,1.,0.),uSun,.55*smoothstep(.02,.4,dot(uSunCol,vec3(.33))/max(dot(uSkyCol,vec3(.33))*4.,1e-3))));float r=${bl}*(.93+.95*d);vec3 P=vec3(${Ki},-.012,${ln})-ax*D+vec3(position.x*r,0.,position.z*r);vW=P;vN=vec3(position.x,0.,position.z);gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,fragmentShader:bt+`varying vec3 vW,vN;varying float vD;void main(){if(uMir>.5)discard;${s}vec3 V=normalize(cameraPosition-vW);vec2 v=normalize(V.xz),n=normalize(vN.xz);float f=abs(dot(v,n));vec3 c=(up+uSunCol*.55*max(uSunAir.y,0.))*exp(-uKd*vD*1.7*1.35)*vec3(.040,.034,.022)*pow(f,2.2)*(1.-smoothstep(.55,1.,vD))*(.85+.3*vn(vec3(vW.xz*7.,vW.y*2.-uTime*.05)));gl_FragColor=vec4(c*exp(-uC*length(cameraPosition-vW)*.6),1.);}`}));return e.add(r,o),bn(e,0),e.visible=!1,e.uT=t.uT,n.add(e),e}var Km=n=>{let e=jm(n*39.37*4);return(e>>2)+["","\xBC","\xBD","\xBE"][e&3]+" in"},Zb={bass:[-5.528,3.273],perch:[-5.122,3.136],sunfish:[-5.179,3.237]},Jb=(n,e,t)=>{let[i,s]=Zb[e],r=Ot(1,jm(10**(i+s*Xb(n*1e3))*t/28.35));return r<16?`${r} oz`:`${qb(r/16)} lb ${r%16} oz`},Kb={bass:"Largemouth bass",perch:"White perch",sunfish:"Pumpkinseed"};function Qm({scene:n,cam:e,life:t,world:i,change:s,canvas:r,fin:o}){let a=t.W,h=Yb(n),l={kind:"worm",pos:re(.35,-.02,ln),v:re(),want:re(.35,-.5,ln),act:0,still:0,swim:0,yaw:jt,pitch:0,roll:0,L:.15,in:!0,near:!1,get hidden(){return!this.in},set hidden(T){},set gone(T){},r:.01},d=$b(n),u=()=>i.env.iced,m=null,c="worm",v=0,p=null,g=null,f=0,x=0,b=0,y=0,A=0,S=0,R=1.5,_=new zt(4,26,5,T=>Ot(16e-5,_e.uPx.value*.62*R),Ye({f:"alb=vec3(.20,.21,.15);tr=alb;gl=.6;cov=.52;"}));bn(_,0,1),n.add(_);let M=re(),w=re(),C=re(),P=re(),k=re(),F=km();a.noTouch=!0;try{y=+localStorage.getItem("pond.fishing.longest")||0}catch{}let G=new Rr,V=new Ne,$=(T,I)=>{if(u())return l.want.set(Ki+Ee((T-Ki)*.12,-.07,.07),Ee(I,rt(Ki,ln)+.02,-.05),ln);l.want.set(Ee(T,-a.edge(ln,-.06),a.edge(ln,-.06)),Ee(I,rt(T,ln)+.02,-.012),ln)},B=Jr()?"your finger":"the mouse",te=null,Q=T=>{let I=T.pointerType==="touch";if(I&&(T.target!==r||te&&te.id!==T.pointerId))return;V.set(T.clientX/innerWidth*2-1,1-T.clientY/innerHeight*2),G.setFromCamera(V,e);let{origin:H,direction:q}=G.ray,K=(ln-H.z)/Sn(-.001,q.z),ce=H.x+q.x*K,me=H.y+q.y*K,ee=l.want;if(B=I?"your finger":"the mouse",!I)return $(ce,me);if(T.type==="pointerdown")!p&&l.in&&ee.copy(l.pos);else if(te)$(u()?Ki+(ee.x-Ki)/.12+ce-te.x:ee.x+ce-te.x,ee.y+me-te.y);else return;te={id:T.pointerId,x:ce,y:me}},Z=T=>{te?.id===T.pointerId&&(te=null,!p&&Ii[l.kind].sink>.1&&(l.want.y=rt(l.want.x,ln)+.02))};addEventListener("pointermove",Q),addEventListener("pointerdown",Q),addEventListener("pointerup",Z),addEventListener("pointercancel",Z);function ie(T){if(p||g)return p&&F("Land this fish first. Then you can change the lure.");l.kind=T,l.L=Ii[T].L,oe(l.want.x);for(let I of a.bass)I.wary=Sn(I.wary||0,3);F(Ii[T].hint,9)}function oe(T){u()&&(T=Ki),l.in=!0,l.pos.set(T,u()?-.06:-.02,ln),l.v.set(0,-.4,0),D(l.pos,.35,5)}function D(T,I=1,H=12){if(u())return a.fx.bubbles(re(T.x,Sn(-.05,T.y),T.z),H*.5|0,.03,.003);rn(T.x,T.z,I*1.5),a.fx.bubbles(re(T.x,Sn(-.03,T.y),T.z),H,.03+.05*I,.004)}function ue(T){let I=Ii[l.kind],H=l.pos,q=l.v,K=l.want;if(p){f+=((p.pull<.05?1:0)-f)*Ge(T,.15);return}if(g?.on){f+=(0-f)*Ge(T,.15);return}let ce=l.kind==="popper",me=K.x-H.x,ee=(ce?-.006:K.y)-H.y,Se=Zm(me,Ot(0,ee)),Pe=Sn(I.vmax,Se/I.soft),Ie=Se>.004?me/Se*Pe:0,Ce=ee>0?Se>.004?ee/Se*Pe:0:Ot(ee/.25,-Ot(.03,I.sink));l.kind==="plug"&&ee<=0&&(Ce=Ot(ee/.3,-.09-Ji(Ie)*.55)),ce&&(Ce=ee/.08),q.x+=(Ie-q.x)*Ge(T,I.tau),q.y+=(Ce-q.y)*Ge(T,I.tau),q.z+=((ln-H.z)*3-q.z)*Ge(T,.3),H.addScaledVector(q,T),ei(H,.01,k,-.004),H.add(k),ce||(H.y=Sn(H.y,-.02));let Oe=q.length();l.act+=(Oe-l.act)*Ge(T,.16),l.still=Oe<.1?l.still+T:0,l.swim=Ee(l.swim+(l.act>.13?T:-3*T),0,3),f+=((Se<.02||ee<-.03&&Ji(me)<.05?1:0)-f)*Ge(T,.25),ce&&Oe>.42&&(x-=T)<0&&(x=.3,rn(H.x,H.z,.9),a.fx.bubbles(re(H.x+(q.x>0?.03:-.03),-.03,H.z),7,.02,.0035)),!ce&&H.y<rt(H.x,H.z)+.03&&Oe>.12&&z()<T*9&&a.fx.silt(H,1,.035),Ji(q.x)>.06&&(l.yaw=q.x>0?0:jt)}let O=2.35,Y=(T,I=.14)=>{T.prey=l,T.bit=!1,T.tasted=!1,T.mood("coil",I)},ne=(T,I)=>{I&&!T.usual?(T.usual=[T.turn,T.tau,T.top],T.turn=12,T.tau=.04):!I&&T.usual&&([T.turn,T.tau,T.top]=T.usual,T.usual=null)};function xe(T,I,H){if(p?.f===T)return Ae(I);let q=T.prey===l&&(T.m==="coil"||T.m==="strike");if(ne(T,q),g?.f===T&&(g.on||T.hidden)){T.go=0;return}if(T.wary=Ot(0,(T.wary||0)-I),T.fresh&&Ji(T.pos.x)>a.edge(T.pos.z,.3)&&(T.fresh=!1,T.L=T===a.father?z(.31,.4):z(.23,.53),T.r=T.L*.15,T.wary=z(8,20)),q){if(T.top=T.pos.y<-.08?-2:T.usual[2],T.m==="strike"&&!T.bit){T.T=.6,T.t<.42&&(T.burst=.05);let me=T.mouth(w),ee=me.distanceTo(l.pos);T.aim.copy(l.pos).addScaledVector(l.v,Sn(.22,ee/Ot(.6,T.v))),ee<T.L*.42&&l.pos.lerp(me,Ge(I,.035))}if(H(I,a),T.bit&&!T.tasted){if(T.tasted=!0,z()<(l.kind==="popper"?.68:.82))return Ze(T);F("It missed the hook. "+Ii[l.kind].next),T.away.copy(T.pos).sub(l.pos),T.mood("give",1.1),T.wary=z(5,11)}else T.m==="swallow"&&(T.tasted||F("It missed the lure. "+Ii[l.kind].next),T.mood("give",1),T.wary=z(2,5));return}if(T.m==="lure")return be(T,I);if(H(I,a),T.wary>0||T.m==="give"||T.m==="strike"||T.m==="charge"||!l.in||p)return;let K=T.pos.distanceTo(l.pos);if(T.guards){l.pos.distanceTo(T.brood.at)<.6&&z()<I*1.6&&Y(T,.1);return}let ce=M.copy(l.pos).sub(T.pos).dot(T.heading(P))/Ot(K,.01);K<O&&ce>-.55?(T.see=(T.see||0)+I*(.07+.6*Sn(1,l.act*1.7))*pe(.22,1,a.act)*(1.35-K/O)*(a.dark>.7?.5:1)*(T.L<.3?.55:1)*(a.iced?.85:1),T.see>.7&&!a.bass.some(me=>me!==T&&me.m==="lure")&&(T.see=0,T.keen=0,T.mood("lure",z(13,22)),p||F("A bass has seen the lure."))):T.see=Ot(0,(T.see||0)-I*.1)}function be(T,I){let H=Oe=>{p||F(Oe)},q=Ii[l.kind],K=l.pos,ce=C.copy(K).sub(T.pos),me=ce.length();ce.divideScalar(Ot(me,.01));let ee=T.L*.5+.12+.04*xt(T.age*.7),Se=P.copy(K).addScaledVector(ce,-ee),Pe=me<ee+.24,Ie=l.act;if(Se.y-=.025,T.drift.multiplyScalar(Jm(-I*3)),T.finT=me<1?.95:.55,T.jawT=T.gillT=0,me>ee+.09){let Oe=T.toward(Se);T.go=Ee(Oe*2.6+(q.swims?Ot(0,l.v.dot(ce))/T.L:0),.3,q.swims?3.4:2)*pe(.5,1,a.act)}else T.dir.copy(ce),T.go=0,T.drift.addScaledVector(ce,(me-ee)*I*2.4);Pe&&!T.told&&(T.told=!0,H("It follows. "+q.next));let Ce;if(q.swims?(T.keen=Ot(0,T.keen+I*(l.swim>.3?Pe?.2+.3*Sn(1,Ie/.3):.05:l.still>.5?-.35:0)*pe(.45,1,a.act)),Ce=l.swim>1.8,Pe&&l.still>.9&&!T.nudged&&(T.nudged=!0,H("Do not stop. "+q.next)),l.still||(T.nudged=!1)):(T.keen+=I*(Pe?Ie>.035&&Ie<.8?.26+.5*Sn(1,Ie/.25):l.kind==="popper"&&l.still<4?.24:.05:Ie>.05?.05:0)*pe(.45,1,a.act),l.still>3&&(T.keen-=I*.15),Ce=l.still>.22&&l.still<(l.kind==="popper"?2.6:1.7)||l.kind!=="popper"&&l.v.y<-.05&&Ji(l.v.x)<.15),!p&&Pe&&T.keen>.5&&Ce&&z()<I*(q.swims?1.1:2.6)*T.keen)return T.told=!1,Y(T,q.swims?.06:.14);if(!p&&Ie>1.45&&me<ee+.35&&z()<I*5)return T.told=!1,T.away.copy(T.pos).sub(K),T.mood("give",1.8),T.wary=z(8,16),F("Too fast. The bass turned away.");(T.t>T.T||me>O+.5)&&(T.told=!1,T.wary=z(9,18),T.move(a),H("It lost interest."))}for(let T of a.bass){let I=T.think.bind(T);T.think=H=>xe(T,H,I)}for(let T of a.perch.fish)T.act=I=>{if(p?.f===T){Ae(I),T.busy=.05;return}if(g?.f===T&&g.on){T.go=0,T.busy=.05;return}if(T.chase>0){T.chase-=I,T.toward(l.pos),T.go=a.iced?1.7:3.1,T.busy=.05,T.jawT=0;let H=T.mouth(w).distanceTo(l.pos);H<.07&&(T.jawT=1),(H<.034||!l.in||p)&&(T.chase=0,!p&&l.in&&z()<.5?Ze(T):T.flee(l.pos,.4));return}!p&&l.in&&l.kind!=="popper"&&l.act>.05&&l.act<1.3&&T.pos.distanceTo(l.pos)<.8&&z()<I*(a.iced?.055:.035*a.act)&&(T.chase=1.8)};let ke=T=>a.bass.includes(T)?"bass":T===a.sunfish?"sunfish":"perch";function Ze(T){ne(T,!1),p={f:T,t:0,T:0,tired:0,slack:0,hand:0,strain:0,tip:l.want.clone(),up:0,air:0,pull:0,rest:!0,power:0,dir:re(0,-1,0)},T.turn0=T.turn,T.tau0=T.tau,T.alarm=T.burst=0,T.mood?.("hooked",99),T.nose=0,a.fry.scare(T.pos,.8),a.perch.scare(T.pos,.7),l.pos.y>-.12&&D(l.pos,1,16),F(ke(T)==="bass"?"A bass is on the line. Pull it up slowly.":"A white perch is on the line.",8)}function U(T){T.turn=T.turn0,T.tau=T.tau0,T.jawT=T.gillT=0,T.list=0,T.accel=T.accel0??T.accel}function Je(T){let I=p.f;p=null,U(I),l.v.set(0,0,0),I.away.copy(I.pos).sub(l.pos).add(M.set(0,-.3,-.4)),I.mood?(I.mood("give",2.2),I.wary=z(40,80)):(I.busy=0,I.flee(l.pos,.8)),F(T)}function Ae(T){let I=p.f,H=l.want,q=I.mouth(w),K=Ot(.35,I.L/.4);p.t+=T,p.T-=T;let ce=C.copy(H).sub(q);ce.y=Ot(0,ce.y);let me=ce.length();if(ce.divideScalar(Ot(me,.001)),p.pull=Ee((me-.07)/.62,0,1),p.T<0)if(p.rest=!p.rest&&p.t>1.6&&z()<.35+.55*p.tired,p.rest)p.T=z(.5,1.3)*(1+p.tired);else{p.T=z(.6,1.6)*(1-.45*p.tired),p.power=z(.65,1)*(1-.78*p.tired)*(a.iced?.72:1);let le=z()<.3&&I.pos.y>-1.15&&p.tired<.7;p.dir.set(-ce.x*z(.2,1)+z(-.8,.8),le?1.2:-z(.05,.85),z(-.75,.45)),Ji(I.pos.x)>a.edge(I.pos.z,-.45)&&(p.dir.x=-Math.sign(I.pos.x)*z(.5,1)),I.pos.z>-1.15&&(p.dir.z=-.6),I.pos.z<-2.2&&(p.dir.z=.6),I.pos.y<-1.55&&(p.dir.y=z(.1,.6)),p.dir.normalize()}let ee=p.rest?0:p.power;I.dir.copy(p.rest?ce:p.dir),I.go=p.rest?.5:(1.2+3.6*ee)*Sn(1.5,ru(.32/I.L)),I.turn=5.5,I.tau=.1,I.nose=0,I.coast=0,I.finT=.35+.5*(p.rest?1:0),I.jawT=.5+.25*ee*xt(p.t*21),I.gillT=.45+.3*xt(p.t*5),ee&&(I.lag=pe(I.lag,1*ee*xt(p.t*17),Ge(T,.04))),I.list=1.25*tt(p.tired,.62,1)*(p.rest?1:.3),I.pos.addScaledVector(ce,p.pull*(p.rest?1.05:.42)*(1+.5*p.tired)/ru(K)*T),p.tired=Sn(1,p.tired+T*(.018+.075*p.pull*(p.rest?.5:1.3))/K),p.hand=Sn(.9,p.hand*Jm(-T/.25)+Ot(0,P.copy(H).sub(p.tip).dot(ce))),p.tip.copy(H);let[Se,Pe,Ie,Ce]=a.iced?[.18,.42,2.4,.14]:[.3,.75,1.2,.22],Oe=ee&&p.t>.9?tt(p.hand,Se,Pe)*(.5+.5*ee):0;if(p.strain=Ee(p.strain+T*(Oe>0?Ie*Oe:-Ce),0,1.1),p.slack=p.pull<.03?p.slack+T:Ot(0,p.slack-T*2),l.pos.copy(q),l.act=0,l.still=0,p.strain>.45&&!p.warned&&(p.warned=p.t,F(`Too hard. Move ${B} slowly.`)),p.strain<.15&&(p.warned=0),p.slack>1.2&&!p.loose&&(p.loose=!0,F(`The line is loose. Move ${B} up.`)),p.slack||(p.loose=!1),p.air>0){p.air-=T,p.air<=0?(I.pos.y=-.14,I.v=I.L*2,I.pitch=-.7,p.dir.set(p.dir.x,-.9,p.dir.z).normalize(),p.T=.5,D(I.pos,1.7,34),I.hidden=!1):I.hidden=p.air<.52;return}if(!a.iced&&q.y>-.1&&ee>.35&&I.heading(P).y>.22&&I.v>I.L*1.7){p.air=.62,D(q,1.5,26),F("It jumps.");return}if(p.slack>3&&z()<T*.8)return Je("The line was loose, and the fish threw the hook.");if(p.strain>1&&p.t-p.warned>3)return Je("You pulled too hard. The hook came out.");let J=p.t>22;J&&(p.tired=1),p.up=p.tired>.6&&q.y>(J?-.7:-.27)&&H.y>(J?-.4:-.22)?p.up+T:Ot(0,p.up-T*.06),p.tired>.95&&I.pos.y<-.14&&(I.pos.y+=.14*T),p.tired>.62&&!p.said&&(p.said=!0,F("The fish is tired. Bring it to the surface.",6)),p.up>.45&&W(I)}let Re=qe("div",{id:"catch"});document.body.append(Re);function W(T){let I=ke(T),H=.92+.22*T.seed;U(T),D(T.pos,1.3,26),p=null,l.in=!1,b++,g={f:T,t:0,x:Ee(T.pos.x,-1,1),on:!u(),end:u()?4.2:5,from:T.pos.clone(),yaw:T.yaw,pitch:T.pitch,roll:T.roll,side:ia(T.yaw)<0?-1:1},g.on?g.at=e.getWorldDirection(re()).multiplyScalar(Ot(.44,T.L*1.5)).add(e.position).add(M.set(0,-.05*T.L,0)):T.hidden=!0;let q=T.L>y;if(q){y=T.L;try{localStorage.setItem("pond.fishing.longest",y.toFixed(4))}catch{}}Re.replaceChildren(qe("b",{textContent:Kb[I]}),qe("span",{textContent:`${Km(T.L)} \xB7 ${Jb(T.L,I,H)}${q&&b>1?" \xB7 your longest":""}`})),Re.className="on",F(""),E()}function ve(T){g.t+=T;let{f:I,x:H,side:q,end:K}=g,ce=g.t;if(g.on){let me=tt(ce,0,1.4);I.pos.lerpVectors(g.from,g.at,me),I.pos.x+=.012*xt(ce*1.3)*me,I.pos.y+=.008*xt(ce*.9)*me,I.yaw=g.yaw+xi((q>0?-.28:jt+.28)-g.yaw)*me+.09*xt(ce*.8)*me,I.pitch=pe(g.pitch,.2,me)+.03*xt(ce*1.1),I.roll=pe(g.roll,0,me)+.07*xt(ce*.63)*me,I.v=I.w=I.go=0,I.jawT=.4,I.gillT=.28+.26*xt(ce*4.2),I.finT=1,l.pos.copy(I.mouth(w)),l.v.set(0,0,0),ce>K&&(g.on=!1,U(I),I.v=I.L*.5,a.fx.bubbles(I.mouth(w),5,.02,.003),Re.append(qe("span",{textContent:"Released"})),I.mood?(I.away.set(q,-.22,-.95),I.mood("give",1.7),I.wary=60,I.fresh=!0):(I.busy=0,I.flee(M.copy(I.pos).add(P.set(-q*.3,.1,.3)),.8)))}else ce>K&&I.hidden&&(I.hidden=!1,I.pos.set(H,-.16,ln-.1),I.v=I.L*.4,I.pitch=-.4,I.roll=0,I.yaw=H>0?jt-.5:.5,D(I.pos,1.1,24),Re.append(qe("span",{textContent:"Released"})),I.mood?(I.away.set(H>0?-1:1,-.8,-.7),I.mood("give",1.7),I.wary=60,I.fresh=!0):(I.busy=0,I.flee(re(H,0,ln+.2),1)));ce>K+1.7&&I.mood&&I.m!=="move"&&I.fresh&&!g.gone&&(g.gone=!0,I.spot=I.spot||[-1.35,-1.02,-2.35,-.15],I.pace=.8,I.way=[re((H>0?-1:1)*a.edge(-2.7,.7),-1.1,-2.7),re(...I.spot.slice(0,3))],I.mood("move")),ce>K+2.8&&(Re.className="",g=null,oe(l.want.x))}function he(T){let I=p?p.f:g?.on?g.f:null;for(let Se in h)h[Se].visible=(l.in||!!I)&&Se===l.kind;let H=h[l.kind],q=l.pos,K=l.v,ce=K.length(),me=l.yaw===0?1:-1,ee=M.copy(q);if(l.kind==="worm"){let Se=H.body.pts,Pe=l.L/6,Ie=Ee(-K.y*3.2,-1,1),Ce=A*2*jt*2.3;if(I){let Oe=ia(I.yaw)*.005,J=-xt(I.yaw)*.005;for(let le=0;le<7;le++){let we=le-3,De=Ji(we)/3,Me=xt(A*2.1+we)*.004*De;Se[le].set(q.x+Oe+we*Pe*.17+Me,q.y-.008-l.L*.46*De*(.35+.65*De),q.z+J+.01*De+we*.002)}}else for(let Oe=0;Oe<7;Oe++){let J=Oe-3,le=Ji(J)/3;Se[Oe].set(q.x+J*Pe*(1-.22*le*le*Ji(Ie))-K.x*.035*le*le,q.y+le*le*.026*(Ie+.15)+.0045*le*xt(Ce+J*1.1)*(ce>.02?1:.25),q.z+.01*le*le*xt(Ce*.8+J))}H.body.update(),H.hook.position.set(q.x,q.y+.004,q.z),H.hook.rotation.set(0,me<0?jt:0,.2*xt(A*2)),ee.y+=.007}else if(l.kind==="jig")l.pitch+=(Ee(K.y*.55,-.9,.5)*(K.y<0?xt(A*23)*.5+.4:.25)-l.pitch)*Ge(T,.06),l.turn=(l.turn||0)+T*(1.1*xt(A*.7)+K.y*9),H.position.set(q.x,q.y-.022,q.z),H.rotation.set(0,l.turn,l.pitch,"YZX"),H.h1.rotation.x=.25*xt(A*5),ee.y+=.001,I&&(H.rotation.set(I.roll,I.yaw,I.pitch,"YZX"),ee.copy(q));else{let Se=l.kind==="popper",Pe=Sn(1,ce*1.6),Ie=A*2*jt*(4+5*Pe);l.pitch+=((Se?.42*(1-Pe):Ee(-.12-K.y*.3,-.6,.5)*Pe)-l.pitch)*Ge(T,.12),S+=((Se&&!I&&!u()?cr(q.x,q.z):0)-S)*Ge(T,I?.1:.03),ee.y+=S,H.position.copy(q),H.position.y+=S,H.rotation.set(Se?0:Pe*.42*xt(Ie),(me>0?0:jt)+(Se?0:Pe*.2*xt(Ie+1)),l.pitch,"YZX"),I&&H.rotation.set(I.roll,I.yaw,I.pitch,"YZX");for(let Ce of[H.h1,H.h2])Ce.rotation.x=.3*xt(Ie*.5+Ce.position.x*9);ee.x+=me*ia(l.pitch)*l.L*.5,ee.y+=xt(l.pitch)*l.L*.5,I&&I.heading(ee).multiplyScalar(l.L*.5).add(q)}if(_.visible=l.in||!!I,R+=((g?.on?Ot(.44,g.f.L*1.5):1.5)-R)*Ge(T,.3),_.visible){let Se=.012+(u()?0:Ji(cr(ee.x,ee.z))+.01),Pe=!p&&g?.on,Ie=Pe?ee.x+.16:l.want.x*.85+.55,Ce=1.7,Oe=Ee((Se-ee.y)/(Ce-ee.y),.001,1),J=pe(ee.x,Ie,Oe),le=Pe?ee.z-.04:pe(ee.z,ln+.5,Oe),we=p&&!p.rest?xt(A*90)*(.002*p.pull+.01*p.strain):0,De=f*Sn(.1,(Se-ee.y)*.16);if(u()){let Me=.004*xt(A*1.1)+we;for(let ge=0;ge<4;ge++){let Be=ge/3;_.pts[ge].set(pe(ee.x,Ki,Be)+Me*xt(jt*Be),pe(ee.y,0,Be),pe(ee.z,ln,Be))}return _.update()}_.pts[0].copy(ee),_.pts[1].set(pe(ee.x,J,.33)-De+we,pe(ee.y,Se,.33),pe(ee.z,le,.33)),_.pts[2].set(pe(ee.x,J,.67)-De*.7-we,pe(ee.y,Se,.67),pe(ee.z,le,.67)),_.pts[3].set(J,Se,le),_.update()}}let ye,ze;function Te(T){m=T,d.visible=T,p&&(U(p.f),p=null),!(!T&&l.kind!=="jig")&&(T&&l.kind!=="jig"&&(c=l.kind),l.kind=T?"jig":c,l.L=Ii[l.kind].L,g||oe(l.want.x),$(l.want.x,T?-1:-.5),ze?.mark(),F(Ii[l.kind].hint,9))}function N(T){if(v=Ee(v+T*(l.act>.04&&l.act<1?1:-.35),0,9),v<3||p||g)return;let I=a.perch;if(I.call>0){I.call-=T;return}if(I.call=z(16,30),I.way=[re(Ki+z(-.3,.3),Ee(l.pos.y-.06,-1.5,-.5),ln-.42),re(Ki+z(-.25,.25),Ee(l.pos.y,-1.5,-.5),ln-.3),re((z()<.5?-1:1)*a.edge(-2.6,.2),-1.35,-2.6)],Zm(I.at.x,I.at.z)>3.6){let H=I.at.x<0?-1:1,q=re(H*a.edge(-2.8,.4),-1.2,-2.8);I.fish.forEach(K=>K.pos.add(M.copy(q).sub(I.at))),I.goal.copy(q),I.at.copy(q)}}let E=()=>{ye&&(ye.textContent=`${b?`Caught: ${b}`:"No fish yet"}${y?` \xB7 Longest: ${Km(y)}`:""}`)};function j(T){ze=Um("Lure",Object.entries(Ii).map(([q,{name:K}])=>[q,K]),()=>l.kind,q=>{ie(q),_s()}),ye=qe("span"),E();let I=ze.mark,H=[...ze.querySelectorAll("button")];ze.mark=()=>{I(),H.forEach((q,K)=>{let ce=Object.keys(Ii)[K]==="jig";q.disabled=ce!==!!u(),q.title=q.disabled?ce?"For winter with ice":"Not through the ice":""})},ze.mark(),r.style.cursor="none",T.append(ze,...nu(i,s),ye),F(`${B[0].toUpperCase()+B.slice(1)} moves the lure. ${Ii[l.kind].next}`,12)}return{ui:j,lure:l,aim:$,choose:ie,get H(){return p},get held(){return g},get caught(){return b},start:{season:"summer",hour:17.6,weather:"partly"},barAt:"top",busy:()=>!!(p||g),step(T,I){if(A=I,!!u()!==m&&Te(!!u()),m&&(d.uT.value=Ot(.08,i.env.ice),N(T)),g&&ve(T),o.near.value+=((g?.on?0:1)-o.near.value)*Ge(T,.3),ue(T),he(T),F.step(T),l.in&&!p&&l.act<.5)for(let H of a.young||[])!H.off&&H.at.distanceTo(l.pos)<.75&&H.t>(H.look||0)&&z()<T*.5&&(H.look=H.t+z(8,16),H.next=H.t+5,H.to=re(l.pos.x+z(-.1,.1),Ee(l.pos.y-.05,-1.7,-.2),l.pos.z-.12))}}}var{sin:Di,cos:sa,PI:Kr,max:si,min:Ni,abs:lT,sqrt:wl,floor:ji,ceil:cT,hypot:jb}=Math;function e1(n=4096,e=512,t=5){let i=Fn(t),s=new Float32Array(n*e*4),r=new Float32Array(n*e*4),o=(p,g)=>p+(g-p)*i();for(let p=0;p<s.length;p+=4)s[p]=r[p]=.26,s[p+2]=r[p+2]=.5;let a=e-34,h=(p,g,f,x,b,y)=>{let A=f+p[g+3]*(1-f),S=f/A;p[g]+=(x-p[g])*S,p[g+1]+=(b-p[g+1])*S,p[g+2]+=(y-p[g+2])*S,p[g+3]=A},l=(p,g,f,x,b,y)=>{if(g<0||g>=e)return;let A=((e-1-g)*n+(p%n+n)%n)*4;h(s,A,f,x,b,y),b!==1&&h(r,A,f,x,b,y)},d=(p,g,f,x,b,y,A=.75)=>{x=si(0,Ni(1,x));let S=o(-.5,.5),R=sa(S),_=Di(S),M=f*o(.8,1.15),w=si(.5,f*A*o(.8,1.15)),C=f+1;for(let P=ji(g-C);P<=g+C;P++)for(let k=ji(p-C);k<=p+C;k++){let F=k+.5-p,G=P+.5-g,V=(F*R+G*_)/M,$=(G*R-F*_)/w,B=(1-wl(V*V+$*$))*Ni(M,w)+.5;B>0&&l(k,P,Ni(1,B),x,b,y)}},u=(p,g,f,x,b,y,A,S)=>{let R=f-p,_=x-g,M=R*R+_*_||1,w=b/2,C=w+1,P=Ni(1,b);for(let k=ji(Ni(g,x)-C);k<=si(g,x)+C;k++)for(let F=ji(Ni(p,f)-C);F<=si(p,f)+C;F++){let G=F+.5-p,V=k+.5-g,$=si(0,Ni(1,(G*R+V*_)/M)),B=si(w,.5)+.5-jb(G-R*$,V-_*$);B>0&&l(F,k,Ni(1,B)*P,y,A,S)}};function m(p,g,f,x,b,y){let A=o(-.025,.025),S=g-f,R=f*[o(.13,.18),o(.2,.27),o(.2,.25)][x],_=w=>p+A*(g-w)+(x===1?Di((g-w)/f*5+b*9)*f*.006:0);u(p,g,_(S+f*.5),S+f*.5,si(1.3,f*.017),.3*y,.5,b),u(_(S+f*.5),S+f*.5,_(S),S+f*.03,si(.8,f*.008),.3*y,.5,b);let M=[.05,o(.24,.4),.08][x];if(x===1)for(let w=g-f*M;w>S+f*.015;){let C=(w-S)/(f*(1-M)),P=_(w),k=Ni(1,.16+1.25*C)*(C>.8?1-(C-.8)*1.6:1);for(let F of[-1,1]){if(i()<.13*C+.03)continue;let G=R*k*o(.55,1.18),V=o(.02,.2)+.3*(1-C),$=si(5,ji(G/.85));for(let B=0;B<$;B++){let te=i()**.8,Q=P+F*G*te,Z=w-G*V*te*te-o(-.6,1)*(1.2+3.4*Di(te*Kr*.85)),ie=(.16+.2*te+.16*(1-C)+(F<0?.1:0)+.12*(i()-.35))*y;d(Q,Z,o(1.2,2.7),ie,0,b,.62)}i()<.5&&u(P,w,P+F*G*.55,w-G*V*.3,.8,.2*y,.5,b)}w-=f*o(.026,.058)*(.55+.6*C)}else for(let w=g-f*M;w>S;){let C=(w-S)/(f*(1-M)),P=_(w),k=C**.88*o(.74,1.1)+.02;for(let F of[-1,1]){let G=si(1.4,R*k*o(.72,1.14)),V=x?o(.08,.26):o(.14,.36),$=si(3,ji(G/1.25));for(let B=0;B<$;B++){let te=i()**.62,Q=P+F*G*te,Z=w+G*te*V+o(-1.6,1.8),ie=(.12+.22*te+.1*(1-C)+(F<0?.09:0)+.15*(i()-.4))*y;d(Q,Z,o(1,2.1),ie,0,b,.7)}}w-=o(1.7,3.4)}for(let w=0;w<5;w++)d(_(S)+o(-.6,.6),S+w*1.6,.8+.22*w,.36*y,0,b,1.5)}function c(p,g,f,x,b,y){let A=g-f,S=f*o(.24,.34),R=g-f*o(.22,.34),_=y?.82*b:.4*b,M=(P,k,F,G,V)=>{let $=P+sa(F)*G,B=k+Di(F)*G,te=P+sa(F)*G*.5+o(-1.4,1.4),Q=k+Di(F)*G*.5+o(-.8,.8),Z=(y?V>1.25?_:V>.8?.5*b:.33*b:_*(V<1?.86:1))*o(.85,1.12);if(u(P,k,te,Q,V,Z,.5,x),u(te,Q,$,B,V*.85,Z,.5,x),G>3.4){let ie=i()<.5?3:2;for(let oe=0;oe<ie;oe++)M($,B,F+o(-.62,.62),G*o(.58,.82),V*.64)}},w=p+o(-2,2);u(p,g,w,R,si(1.6,f*.022),_,.5,x);for(let P=0;P<3;P++)M(w,R+o(-3,6),-Kr/2+(P-1)*.42+o(-.15,.15),f*o(.145,.19),f*.013);let C=Array.from({length:19},()=>{let P=o(0,6.28),k=wl(i());return[p+sa(P)*k*S*.72,A+f*.36+Di(P)*k*f*.3,S*o(.28,.46)]}).sort((P,k)=>k[1]-P[1]);for(let[P,k,F]of C)for(let G=0,V=ji(F*F*.26)+12;G<V;G++){let $=o(0,6.28),B=wl(i()),te=sa($)*B,Q=Di($)*B,Z=(.3-.34*Q-.16*te+.1*(1-(k-A)/f))*b*o(.62,1.3);d(P+te*F,k+Q*F*.82,o(1.3,2.5),si(.05,Z),1,x,.85)}}for(let[p,g,f,x,b]of[[.74,150,170,330,14],[.92,130,130,300,6],[1.08,105,70,215,0]]){let y=Array.from({length:g},(A,S)=>{let R=(S+o(0,.9))/g*n,_=Di(R/n*2*Kr*3+1)+.7*Di(R/n*2*Kr*7+4)+o(-.9,.9);return{px:R,zone:_,h:o(f,x)*(.86+.16*Di(R/n*2*Kr*5+2)),t:o(.12,1),k:i()}}).sort((A,S)=>A.k-S.k);for(let A=0;A<n;A++)for(let S=ji(a-f*.24-3*i());S<a+4;S++)l(A,S,1,.1*p*o(.8,1.2),0,.5);for(let{px:A,zone:S,h:R}of y){let _=S>.45;for(let M=0;M<46;M++){let w=i(),C=R*(_?.22:.17)*(1.05-.75*w);d(A+o(-1,1)*C,a-b-R*(.05+(_?.3:.6)*w),R*o(.022,.04),o(.085,.15)*p,0,.5,.8)}}for(let{px:A,zone:S,h:R,t:_}of y)S>.75?c(A,a-b,R*.78,_,p,!1):S>.45?c(A,a-b,R*.72,_,p,i()<.6):m(A,a-b,R*(S<-.8?1.12:1),S<-.8?1:S<-.1?0:2,_,p)}for(let p=0;p<520;p++){let g=o(0,n),f=o(6,17),x=o(.12,1),b=i()<.7?1:0;for(let y=0;y<26;y++){let A=o(Kr,2*Kr),S=wl(i());d(g+sa(A)*S*f*1.5,a+3+Di(A)*S*f,o(1.4,2.8),(.2-.34*Di(A)*S)*o(.65,1.3),b,x,.8)}}for(let p=0;p<260;p++){let g=o(0,n),f=o(3,13)*(i()<.12?1.7:1),x=o(.4,.74),b=f*1.35,y=f*.62;for(let A=ji(a+5-y);A<a+5;A++)for(let S=ji(g-b);S<=g+b;S++){let R=(S+.5-g)/b,_=(A+.5-a-5)/y,M=(1-wl(R*R+_*_))*y+.5;M>0&&l(S,A,Ni(1,M),x*(_<-.55-.25*R?1:.6)*o(.92,1.08),0,.02)}}for(let p of[s,r]){let g=new Float32Array(n);for(let f=0;f<n;f++){let x=0;for(;x<a&&p[((e-1-x)*n+f)*4+3]<.55;)x++;g[f]=a-x}for(let f=0;f<n;f++){let x=0;for(let y=-14;y<=14;y+=2)x+=g[(f+y+n)%n]/15;let b=x*(.56+.16*i());for(let y=ji(a-b);y<a+5;y++){let A=((e-1-y)*n+f)*4,S=p[A+3],R=(1-S)*Ni(1,(y-a+b)/5);if(R>.004){let _=R/(S+R);p[A]+=(.1-p[A])*_,p[A+1]+=(0-p[A+1])*_,p[A+2]+=(.5-p[A+2])*_,p[A+3]=S+R}}}}let v=p=>{let g=new Uint8Array(n*e*4);for(let x=0;x<g.length;x++)g[x]=si(0,Ni(255,p[x]*255+.5));let f=new Si(g,n,e,sn);return f.wrapS=Tn,f.wrapT=ns,f.generateMipmaps=!0,f.minFilter=Ut,f.magFilter=Et,f.anisotropy=4,f.colorSpace=Xi,f.needsUpdate=!0,f};return{full:v(s),bare:v(r),line:1-(a+5)/e,aspect:n/e}}var Qb=`11 3.7 61 45 1.8 1;11 1.8 56 23 2.4 0;11 53.8 53 42 2.4 0;12 15.4 57 2 3.3 0;12 54 55 58 1.8 0;13 23.9 54 56 2.2 0;13 47.5 49 19 1.9 -1;2 31.8 89 16 2 0;14 50.7 74 9 2.1 1;15 20.7 71 50 3 0
0 40.5 56 32 2.2 1;0 9.2 59 9 2.3 0;0 56.7 60 43 2.5 -1;1 25.8 60 14 2.7 0;1 54.4 63 40 3.4 -1;20 41.4 45 17 1.3 0;20 22.2 40 15 2.2 0;20 46.2 33 58 2.5 1;19 45 45 8 2.9 -1;19 30.7 27 58 3.1 1
18 36.9 38 47 0 -1;18 50.1 33 22 3.5 -1;18 58.9 32 41 3.2 -1;19 50.8 8 52 .8 0;19 46.3 10 37 2.7 1;19 55.3 6 24 3.7 1;18 24.2 -34 23 1.9 -1;18 55.3 -26 18 2 -1;19 2.6 -29 53 2.6 0;18 21 -29 50 2.7 1;18 28 -25 25 2.8 1;18 45.7 -26 59 3.2 -1;18 5.8 -30 25 3 1;19 6.9 -27 40 3.3 1
16 29.4 -26 26 1 1;17 33.6 -37 6 1.6 -1;17 37.3 -43 0 1.9 0;16 .3 -22 37 2.3 -1;16 5.4 -19 48 2.6 -1;16 50.2 -34 18 2.3 1;17 42.5 -39 2 2.4 -1;15 58.9 -26 7 2.9 -1;16 21.2 -25 36 2.9 -1;16 35.9 -28 13 2.8 -1;17 30.8 -37 18 2.7 -1
15 17 -9 23 2.6 -1;14 50.9 -16 3 2.8 0;13 25.2 -11 10 1 -1;12 41.7 -1 27 2.7 0;13 2.2 10 58 2.8 1;14 15.7 19 11 0 1;14 45 27 4 2.4 1;13 54.7 18 24 2.7 0;14 32.1 38 19 3 0;15 1.9 40 23 3.5 1;15 34.7 26 43 2.2 0;16 30.2 21 29 2.8 1;16 41.3 31 36 2.8 0;17 15 36 49 3.2 1;16 42.9 38 55 3.5 1;17 .3 30 56 3.9 0
17 34.9 12 34 2.1 0;17 10.4 -15 43 2.4 0;16 37.2 -10 34 2.6 -1;16 14.3 -3 42 2.8 1;17 43.5 4 34 2.8 1;10 8.4 11 58 1.4 -1;11 49.1 14 34 2.1 0;10 20 19 51 2.1 1;11 14.1 20 31 2.6 0;11 14.2 15 26 3.3 0;9 45.9 23 46 3 0;7 45.3 28 2 1.1 1;7 34.6 31 53 1.6 0;6 37.7 16 24 1.9 0;6 22.9 22 31 2.9 1;6 43.9 25 8 3.1 1
7 39.3 5 13 .3 0;7 27.2 8 17 2.9 -1;6 45.1 -16 43 -1.5 -1;6 58.6 -28 58 1.5 -1;7 8.4 -26 24 1.8 0;6 22.7 -17 57 2 -1;7 24.1 -29 18 2.5 -1;5 14.5 -8 12 .1 -1;5 55.2 7 24 .5 1;5 25.1 6 21 1.6 -1;5 36.2 -1 12 1.7 -1;5 40.8 -1 57 1.8 -1;5 32 -0.3 0 2.2 -1;5 47.8 -9 40 2.1 -1;5 35.4 -5 55 2.8 -1
4 35.9 16 31 .9 1;5 26.3 28 36 1.7 -1;3 47.5 24 6 2.9 -1;3 44.9 24 7 3.7 -1;3 45.8 24 22 3.9 -1;3 49.2 24 3 3.6 -1;5 37.6 21 9 3 -1;5 16.7 46 0 .1 0;5 59.5 44 57 1.9 0;5 59.7 37 13 2.6 -1;4 57 33 10 2.7 1;3 24.3 49 52 1.8 0;3 8.2 40 57 2.1 -1;0 8.4 29 5 2.1 -1;1 9.7 35 37 2.1 1;2 3.9 42 20 2.3 1
23 4.8 15 12 2.5 -1;23 3.8 28 5 2.4 1;0 13.2 15 11 2.8 -1;21 44.2 9 53 2.4 1;2 7.2 23 28 2 1;1 54.6 20 48 2.6 0;0 43.6 -17 59 2 1;3 2.3 4 5 2.5 1;22 57.7 -29 37 1.2 0;21 31.6 -5 34 2.9 0;22 5.8 -0.3 0 3 0;21 47 -16 8 2.9 0;20 21 -14 47 3.1 1;9 27.6 -8 40 2 1
12 15.8 -17 33 2.6 -1;12 34.4 -23 24 2.7 0;12 29.9 -16 31 3 0;12 10.1 -22 37 3 1;17 56.6 51 29 2.2 1;17 30.4 52 18 2.8 0;21 18.6 62 35 2.5 0;12 56 38 19 2.9 0;5 32.7 -17 49 2.6 0;5 28.2 -20 46 2.8 0;5 39.6 -34 4 2.6 -1;8 3.6 -40 0 2.3 -1;20 37.5 14 36 3.6 0;20 39.6 15 55 3.8 -1;5 7.8 -5 5 2.8 0`,{sin:Qi,cos:ri,PI:ou,log10:ew,sqrt:tw,abs:t1,floor:fT}=Math,jr=ou/180,nw=[[192.859,27.128],[266.405,-28.936]].map(([n,e])=>new X(ri(e*jr)*ri(n*jr),ri(e*jr)*Qi(n*jr),Qi(e*jr)));function i1(){let n=Fn(8),e=[],t=[],i=(r,o,a)=>{e.push(r.x,r.y,r.z),t.push(o,a,n())};for(let r of Qb.split(/[;\n]/)){let[o,a,h,l,d,u]=r.trim().split(" ").map(Number),m=(o+a/60)*15*jr,c=h<0||Object.is(h,-0),v=(t1(h)+l/60)*(c?-1:1)*jr;i(new X(ri(v)*ri(m),ri(v)*Qi(m),Qi(v)),d,u)}for(let r=0;r<5200;r++){let o=2*n()-1,a=n()*2*ou,h=tw(1-o*o),l=new X(h*ri(a),h*Qi(a),o),d=t1(l.dot(nw[0]));n()>.42+.58*Math.exp(-((d/.22)**2))||i(l,6.2+ew(.003+.997*n())/.5*.92,n()<.25?1:n()<.3?-1:0)}let s=new Qe;return s.setAttribute("position",new Fe(e,3)),s.setAttribute("st",new Fe(t,3)),s}function s1(n,e,t,i){let s=(h,l)=>{let d=e-h,u=Qi(l),m=ri(l),c=Qi(t)*u+ri(t)*m*ri(d),v=Qi(d)*m,p=ri(d)*m*Qi(t)-u*ri(t);return[v*ri(i)-p*Qi(i),c,-(p*ri(i)+v*Qi(i))]},r=s(0,0),o=s(ou/2,0),a=s(0,ou/2);return n.set(r[0],o[0],a[0],r[1],o[1],a[1],r[2],o[2],a[2])}var xd=new X,n1=new X;function r1(n,e,t){return e?(xd.set(-t.z,0,t.x).normalize(),n1.crossVectors(xd,t),n.set(e.dot(xd),e.dot(n1)).normalize()):n}var{sin:en,cos:es,tan:ra,PI:fr,max:au,min:_d,abs:iw,exp:ET}=Math,yd=(n,e=1)=>Math.atan2(n,e),sw=.075,rw=-.1,ow=.025,o1=n=>`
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
  vec2 uv=vec2(az/2.0944+.185,${n.line.toFixed(5)}+(e-.0004)/.250);
  float up=uv.y-${n.line.toFixed(5)};uv.y=clamp(uv.y,${(n.line+.01).toFixed(5)},.985);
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
}`;function aw(){let n=[],e=(t,i,s,r,o,a,h=.003,l=.55)=>{for(let d=0;d<t;d++){let u=(d+a)/t*2*fr,m=[],c=[],v=[],p=7;for(let f=0;f<=p;f++){let x=f/p,b=r*en(fr*_d(1,.1+x*.9)**.85)**.75,y=i+l*x*x,A=.004+es(i+l*x*.5)*s*x,S=h+en(i+l*x*.45)*s*x;for(let R of[-1,0,1]){let _=.3*b*R*R;m.push(es(u)*(A-_*en(y))-en(u)*b*R,S+_*es(y),en(u)*(A-_*en(y))+es(u)*b*R),c.push(o,x)}if(f<p)for(let R=0;R<2;R++){let _=f*3+R;v.push(_,_+1,_+3,_+1,_+4,_+3)}}let g=new Qe;g.setAttribute("position",new Fe(m,3)),g.setAttribute("uv",new Fe(c,2)),g.setIndex(v),g.computeVertexNormals(),n.push(g)}};return e(4,.06,.06,.0125,4,.2,.001,.25),e(8,.2,.062,.0115,0,0),e(8,.48,.058,.011,1,.5),e(7,.78,.051,.01,2,.2),e(6,1.05,.043,.0085,3,.1),e(16,.85,.022,.0016,5,0,.006,.3),e(12,1.15,.024,.0014,5,.4,.006,.2),Kn(n)}function lw(){let n=[],e=[],t=[],i=(m,c,v,p,g=[0,0,0])=>{[m,c,v].forEach((f,x)=>{n.push(...f),e.push(...p),t.push(g[x])})},s=[.03,.02,.012],r=[.75,.74,.7],o=[.55,.36,.05];for(let m of[-1,1]){let c=[[.2,.04,.1],[.22,.02,.42],[.13,0,.86],[-.1,0,.84],[-.24,.02,.42],[-.22,.04,.1]].map(([p,g,f])=>[p,g,f*m]),v=[.1,.45,.9,.9,.45,.1];i(c[0],c[1],c[5],s,[v[0],v[1],v[5]]),i(c[1],c[4],c[5],s,[v[1],v[4],v[5]]),i(c[1],c[2],c[4],s,[v[1],v[2],v[4]]),i(c[2],c[3],c[4],s,[v[2],v[3],v[4]]);for(let p=0;p<5;p++){let g=.11-p*.048;i([g+.022,0,.85*m],[g-.026,0,.85*m],[g-.012-.018*p,.03,(1.1-.035*iw(p-1))*m],s,[.9,.9,1.15])}}let a=[[.46,.012,.5],[.4,.04,.5],[.3,.062,.5],[.1,.085,0],[-.15,.075,0],[-.32,.035,0]],h=7,l=([m,c],v)=>[m,.01+c*es(v/h*2*fr),c*.95*en(v/h*2*fr)];for(let m=0;m<5;m++)for(let c=0;c<h;c++){let v=m===0?o:m<2?r:s;i(l(a[m],c),l(a[m+1],c),l(a[m],c+1),v),i(l(a[m+1],c),l(a[m+1],c+1),l(a[m],c+1),v)}i([-.26,.02,.05],[-.26,.02,-.05],[-.56,.01,.15],r),i([-.26,.02,-.05],[-.56,.01,-.15],[-.56,.01,.15],r);let d=new Qe;d.setAttribute("position",new Fe(n,3)),d.setAttribute("color",new Fe(e,3)),d.setAttribute("aW",new Fe(t,1)),d.computeVertexNormals();let u=new Ue(d,new Xt({side:Pt,uniforms:{..._e,uBeat:{value:0}},vertexShader:"attribute vec3 color;attribute float aW;uniform float uBeat;varying vec3 vC,vN,vW;void main(){vec3 p=position;float s=sign(p.z);p.y+=uBeat*aW*aW*.62;p.z-=s*abs(uBeat)*aW*aW*.18;vC=color;vN=mat3(modelMatrix)*normalize(normal+vec3(0.,0.,-s*uBeat*aW*.8));vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:bt+"varying vec3 vC,vN,vW;void main(){vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec3 E=uSkyCol*(.75+.75*N.y)+uSunCol*.8*max(dot(N,uSunAir),0.);vec3 c=mix(vC*E,uSkyCol*vec3(.92,1.,1.06)*.8,.10);gl_FragColor=vec4(c,1.);}"}));return u.frustumCulled=!1,u}function lu({scene:n,cam:e,gl:t,post:i,life:s,world:r,change:o,canvas:a}){s.W.close=!0,_e.uPadLight.value=.45,r.low=[.25,Or+.36];let h=s.W,l=e1(),d={tShore:{value:l.full},tBare:{value:l.bare},uStar:{value:new st},uMilky:{value:0},uLod:{value:1.6},uAlt:{value:.5},uCover:{value:0},uFog:{value:0},uMoon:{value:.9},uLimb:{value:new Ne(1,0)},uSlab:{value:new Ne}},u=new nn(70,1,.05,400),m=new nn,c=new dt;u.layers.set(3),u.layers.enable(4),m.layers.set(3);let v=new Tt(4,4,{type:_n,samples:4,generateMipmaps:!0,minFilter:Ut,magFilter:Et}),p=new Tt(4,4,{type:_n,samples:2}),g=new Tt(4,4,{type:_n,depthBuffer:!1,minFilter:An,magFilter:An}),f={tLast:{value:g.texture},uKeep:{value:0},uSize:{value:new Ne(4,4)}},x=-1,b="uniform vec2 uSlab;float snowTop(vec2 p){float w=p.y+.7*sin(p.x*.41),a=.5+.24*sin(w*1.05+p.x*.33)+.14*sin(p.x*1.27-w*.62+2.1)+.09*sin(p.x*2.9+w*1.7+.6)+.035*sin(p.x*6.3-w*4.1);return uSlab.y*(.62+.72*a);}",y="varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",A={..._e,...d},S=new Ue(new os(300,300,300),new Xt({uniforms:A,side:hn,depthWrite:!1,vertexShader:y,fragmentShader:bt+o1(l)+"varying vec3 vW;void main(){gl_FragColor=vec4(view(normalize(vW-cameraPosition),1.,0.),1.);}"}));S.renderOrder=-10;let R=`vec2(atan(d.x,-d.z)/2.0944+.185,${l.line.toFixed(5)}+(asin(d.y)-.0004)/.250)`,_=new za(i1(),new Xt({uniforms:{...A,uPx:{value:1},uShow:{value:0}},transparent:!0,depthWrite:!1,blending:Pr,vertexShader:bt+"uniform sampler2D tShore,tBare;uniform mat3 uStar;uniform float uPx,uShow,uCover;attribute vec3 st;varying vec4 vC;varying float vS;void main(){vec3 d=uStar*position;float e=d.y;vec2 uv="+R+";float tree=uv.y<.98?(uLeaves>.5?textureLod(tShore,uv,1.).a:textureLod(tBare,uv,1.).a):0.,air=exp(-.16/max(e+.02,.02)),tw=1.+.35*smoothstep(.35,.05,e)*sin(uTime*(5.+4.*st.z)+st.z*60.);float b=pow(2.512,1.9-st.x)*air*tw*uShow*(1.-tree)*smoothstep(.0,.03,e);vC=vec4(st.y>.5?vec3(1.,.80,.60):st.y<-.5?vec3(.78,.88,1.):vec3(1.,.97,.93),b);vS=uPx*(1.9+2.1*smoothstep(3.4,-1.,st.x));gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+d*140.,1.);gl_PointSize=vS;if(b<.006||e<0.)gl_Position=vec4(2.,2.,2.,1.);}",fragmentShader:"varying vec4 vC;varying float vS;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vC.rgb*vC.a*exp(-r*r*3.2)*smoothstep(1.,.7,r),1.);}"}));_.renderOrder=-9;let M=new Qe,w=[],C=[],P=170,k=150;for(let Ae=0;Ae<=P;Ae++){let Re=.25*560**(Ae/P);for(let W=0;W<=k;W++){let ve=(W/k-.5)*2.7;if(w.push(en(ve)*Re,0,-es(ve)*Re),Ae<P&&W<k){let he=Ae*(k+1)+W;C.push(he,he+1,he+k+1,he+1,he+k+2,he+k+1)}}}M.setAttribute("position",new Fe(w,3)),M.setIndex(C);let F=new Ue(M,new Xt({uniforms:{...A,...f,tMir:{value:p.texture},uMirM:{value:c},uRip:_e.uRip},side:Pt,vertexShader:bt+Ei+b+"varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;float d=length(vW.xz);if(uIce<.5){float l;vW.y+=waves(vW.xz,vW.xz*.038,vec2(-vW.z,vW.x)*.018,l).x*smoothstep(26.,6.,d);}else vW.y+=snowTop(vW.xz);gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fragmentShader:bt+Ei+Rh+b+o1(l)+`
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
      }`}));for(let Ae of[S,F,_])Ae.frustumCulled=!1,Ae.layers.set(4),n.add(Ae);let G=n.children.find(Ae=>Ae.isGroup&&Ae.children.length===8),[,,V,,$,,,B]=G.children,te=Ae=>Ae.traverse(Re=>{Re.isMesh&&Re.layers.enable(3)});te(V),$.children.slice(0,2).forEach(te),te(B);for(let Ae of["loon","turtle","frog","beaver"])h[Ae].group&&te(h[Ae].group);let Q=vi(aw(),Ye({vd:Ei+"uniform float uBloom;",v:"vec3 o=M[3].xyz;float gs=smoothstep(0.,.16,uPads*1.16-.93);vec3 l=P-o;float bl=uv.x>3.5&&uv.x<4.5?1.:uBloom;l.xz*=mix(.30,1.,bl);l.y*=mix(1.35,1.,bl);N=normalize(mix(vec3(N.x,.3,N.z),N,bl));P=o+l*gs;P.y+=wave(o.xz).x+.003;if(gs<.02)P=vec3(0.,60.,0.);vX.xy=uv;",f:`
    float t=vX.y,k=vX.x;if(k<3.5){alb=mix(vec3(.60,.61,.52),vec3(.74,.74,.73),smoothstep(.0,.5,t));alb=mix(alb,vec3(.74,.60,.62),.18*smoothstep(1.5,.0,k)*smoothstep(.4,1.,t));tr=vec3(.46,.47,.42);gl=.12;ao=mix(.55,1.,t)*mix(1.,.86,k/4.);}
    else if(k<4.5){alb=mix(vec3(.10,.14,.04),vec3(.15,.09,.045),t);gl=.3;}else{alb=mix(vec3(.62,.34,.03),vec3(.80,.52,.05),t);tr=alb*.4;gl=.1;ao=.9;}`}),Qf.map((Ae,Re)=>({p:[Ae.x,0,Ae.z],r:[0,Ae.yaw,0],s:Ae.R*(1.02+.1*(Re%3))})),[3]);n.add(Q);let Z=new cn,ie=new yn(-1,1,1,-1,0,1),oe={...A,tA:{value:v.texture},uRes:{value:new Ne},uTan:{value:.7},uPD:{value:.6},uRot:{value:new st},uE:{value:new X},uFw:{value:new X(0,0,-1)},uExp:{value:1},uDa:{value:0},uGrain:{value:1},uFall:{value:new Ne}},D=new Qe;D.setAttribute("position",new Fe([-1,-1,0,3,-1,0,-1,3,0],3));let ue=new Ue(D,new Rt({uniforms:oe,depthTest:!1,depthWrite:!1,transparent:!0,vertexShader:"varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:bt+Ei+b+`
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
      }`}));ue.frustumCulled=!1,Z.add(ue);let O=lw(),Y={t:0,on:0,wait:25,b:0};O.layers.set(3),O.visible=!1,n.add(O);let ne=new cn;{let Ae=new Ue(D,new Xt({uniforms:{t:{value:v.texture}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 u;uniform sampler2D t;void main(){gl_FragColor=vec4(textureLod(t,u,0.).rgb,1.);}"}));Ae.frustumCulled=!1,ne.add(Ae)}let xe=new Ne,be=.6,ke=.5,Ze=()=>h.here.eagle&&h.dark<.6&&r.w.fog<.5&&r.w.rain<.5,U=O.position,Je=(Ae=Math.random()<.5?-1:1)=>{Ze()&&!Y.on&&(Y.on=1,Y.t=16,Y.s=Ae)};return{cut:{low:.64,mirror:[.28,.58],high:.38},targets:[v,p],start:{},barAt:"bottom",low(){if(_e.uIce.value>.5)return .64;let Ae=be*ra(e.fov*fr/360),Re=e.rotation.y,W=0;for(let ve=-8;ve<=8;ve++){let he=ve/8*Ae*e.aspect;W=au(W,cr(e.position.x-en(Re)*be+es(Re)*he,e.position.z-es(Re)*be-en(Re)*he))}return Math.ceil(50*(.625+.5*W/Ae))/50},A:d,stars:_,fly:Je,bright:()=>(r.alt??1)>-.05?oe.uExp.value*ke:0,ui(Ae){Ae.append(...nu(r,o),...zm(s,Re=>{Re==="Beaver"?h.beaver.call(r.env.iced?"cross":["surface","slap","carry"][Y.b++%3]):Re!=="Eagle"?s.call(Re):Je()},Re=>Re!=="Eagle"||Ze()))},step(Ae){if(h.eagle.want=!1,Y.t+=Ae,!Y.on){(Y.wait-=Ae)<0&&Ze()&&(Y.on=1,Y.t=0,Y.s=Math.random()<.5?-1:1),O.visible=!1;return}let Re=Y.s*(-88+2.05*Y.t),W=Y.s*Y.t*.46,ve=21,he=14.5+2.6*en(Y.t*.06)+1.1*en(Y.t*.21);if(Y.t>88){Y.on=0,Y.wait=90+200*Math.random();return}U.set(Re+ve*es(W),he,-54+ve*.8*en(W));let ye=yd(es(W)*Y.s*.8,-en(W)*Y.s)*-1;O.rotation.set(-.4*Y.s,ye,0,"YXZ"),O.visible=!0;let ze=Y.t%11,Te=tt(ze,0,.4)*(1-tt(ze,1.5,2.1));O.material.uniforms.uBeat.value=.1+.02*en(Y.t*1.7)+Te*.75*en(Y.t*2*fr*2.7)},camera(Ae,Re){let W=Ae.aspect<1?-.02:-.035;_e.uGlass.value=_e.uIce.value>.5?0:.62,Ae.position.set(.01*en(Re*.23),-.075,.01*en(Re*.17)),Ae.rotation.set(W,rw+.003*en(Re*.19),0,"YXZ"),Ae.updateMatrixWorld()},over(Ae,Re=!0,W=0){t.getDrawingBufferSize(xe),i.out&&xe.set(i.out.width,i.out.height),oe.uGrain.value=i.out?0:1;let ve=xe.x,he=xe.y;(v.width!==ve||v.height!==he)&&(v.setSize(ve,he),p.setSize(ve>>1,he>>1),g.setSize(ve,he),f.uSize.value.set(ve,he),x=-1);let ye=_e.uIce.value>.5?r.env.ice:0,ze=he*W*(ye?.3:1)|0;v.scissorTest=W>0,v.scissor.set(0,ze,ve,he-ze);let Te=e.fov*fr/360;be=ye?1.9:.62;let N=.1*ra(Te),E=sw+(ye?.02+.21*r.env.snow:0),j=-yd(E/be)-yd(N);u.fov=e.fov,u.aspect=e.aspect,u.updateProjectionMatrix(),u.position.set(e.position.x,E,e.position.z),u.rotation.set(j,e.rotation.y,.0022*en(Ae*.5),"YXZ"),u.updateMatrixWorld(),m.position.set(u.position.x,-u.position.y,u.position.z),m.rotation.set(-u.rotation.x,u.rotation.y,-u.rotation.z,"YXZ"),m.fov=u.fov,m.aspect=u.aspect,m.near=.05,m.far=400,m.updateProjectionMatrix(),m.updateMatrixWorld(),c.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse),d.uAlt.value=r.alt??.5,d.uCover.value=r.w.cloud,d.uFog.value=r.w.fog,d.uMoon.value=r.season==="now"?r.moon?.lit??.9:.95,r1(d.uLimb.value,r.sunDir,_e.uSunAir.value);let T=Ee(_e.uSunCol.value.y/.135,0,1)*_e.uNight.value,I=_.material.uniforms;oe.uDa.value=.34*T,s1(d.uStar.value,r.lst||0,43.98*fr/180,Or),d.uMilky.value=(1-tt(r.alt??0,-.3,-.2))*(1-.97*tt(T,.02,.5))*(1-r.w.fog),I.uShow.value=1.1*(1-tt(r.alt??0,-.26,-.08))*(1-.62*tt(T,.02,.6))*(1-tt(r.w.cloud,.15,.9))*(1-r.w.fog),I.uPx.value=he/900,_.visible=I.uShow.value>.002;let H=au(.0045,_e.uSkyCol.value.x*.3+_e.uSkyCol.value.y*.6+_e.uSkyCol.value.z*.1)/_e.uPass.value;ke=H,oe.uExp.value=_d(11,.92*(.87/H)**.7)*(ye?1-.3*r.env.snow:1),oe.uRes.value.set(ve,he),oe.uTan.value=ra(Te),d.uLod.value=Math.log2(2*ra(Te)/he/(.25/512)),oe.uPD.value=be,oe.uRot.value.setFromMatrix4(u.matrixWorld),oe.uE.value.copy(u.position),oe.uFw.value.set(-en(u.rotation.y),0,-es(u.rotation.y)),d.uSlab.value.set(au(.05,ye),.16*r.env.snow),oe.uFall.value.set(r.w.rain,r.w.snow);let q=_e.uPass.value;_e.uSkyCol.value.multiplyScalar(1/q);let K=_e.uMir.value;Re&&(_e.uMir.value=5,t.setRenderTarget(p),t.setClearColor(0,0),t.clear(),t.render(n,m));let ce=Ae-x;if(x=ye?-1:Ae,f.uKeep.value=ye||!(ce>0&&ce<.2)?0:Math.exp(-ce/ow),_e.uMir.value=4,t.setRenderTarget(v),t.clear(),t.render(n,u),!ye){let me=_d(he,he*(.5+.5*ra(-j)/ra(Te))+8|0);g.scissorTest=!0,g.scissor.set(0,ze,ve,au(1,me-ze)),t.setRenderTarget(g),t.render(ne,ie)}_e.uMir.value=K,t.setRenderTarget(i.out),t.render(Z,ie),_e.uSkyCol.value.multiplyScalar(q)}}}var{round:Ys,floor:h1,min:bs,max:Fi,abs:a1,cos:cw,sqrt:u1,PI:hw}=Math,hu=864e5,f1=Date.UTC(1940,0,1),d1=43.98,p1=-69.62,qn=(n,e,t)=>Ys((Date.UTC(n,e-1,t)-f1)/hu),eo=n=>new Date(f1+n*hu),la=n=>eo(n).toISOString().slice(0,10),Ml=n=>qn(...n.split("-").map(Number)),Qr=(n,e={month:"long",day:"numeric",year:"numeric"})=>eo(n).toLocaleDateString("en-US",{timeZone:"UTC",...e}),Xs=n=>`${Ys(n*9/5+32)} \xB0F`,oa=n=>`${Fi(1,Ys(n/.0254))} in`,dr=(n,e={},t)=>{let i=document.createElementNS("http://www.w3.org/2000/svg",n);for(let s in e)i.setAttribute(s,e[s]);return t?.append(i),i},He={n:0},m1=["hi","lo","mean","snow","rain","cloud","wind","water","ice","cover"],uw="temperature_2m_mean,temperature_2m_max,temperature_2m_min,snowfall_sum,precipitation_sum,cloud_cover_mean,wind_speed_10m_max",g1="https://archive-api.open-meteo.com/v1/archive",Td=()=>{let n=Os();return qn(n.year,n.month,n.day)};function fw(n){let e=atob(n),t=e.length/7,i=Fi(t,Td())+400;for(let s of m1)He[s]=new Float32Array(i);He.n=He.archive=t;for(let s=0;s<t;s++){let r=o=>e.charCodeAt(s*7+o);He.mean[s]=r(0)/2-45,He.hi[s]=r(1)/2-45,He.lo[s]=r(2)/2-45,He.snow[s]=r(3)/4,He.rain[s]=(r(4)/20)**2,He.cloud[s]=r(5)/100,He.wind[s]=r(6)}}function l1(n){let e=Ml(n.time[0]),t=n.temperature_2m_mean,i=t.findLastIndex(Number.isFinite);if(!(e>He.n))for(let s=Fi(0,He.archive-e);s<=i;s++){let r=e+s;if(He.n=Fi(He.n,r+1),!Number.isFinite(t[s])){for(let o of m1)He[o][r]=He[o][r-1];continue}He.mean[r]=t[s],He.hi[r]=n.temperature_2m_max[s],He.lo[r]=n.temperature_2m_min[s],He.snow[r]=n.snowfall_sum[s]||0,He.rain[r]=n.precipitation_sum[s]||0,He.cloud[r]=(n.cloud_cover_mean[s]??50)/100,He.wind[r]=n.wind_speed_10m_max[s]||10}}async function dw(n){if(!n?.cloud_cover_mean)return;let e=Ml(n.time[0]);e>He.n&&await fetch(`${g1}?latitude=${d1}&longitude=${p1}&start_date=${la(He.n)}&end_date=${la(e-1)}&daily=${uw}&timezone=America%2FNew_York`,{signal:AbortSignal.timeout(2e4),referrerPolicy:"no-referrer"}).then(t=>t.ok?t.json():null).then(t=>{t?.daily&&l1(t.daily)}).catch(()=>{}),l1(n),v1()}var Ad=n=>{let e=eo(n);return Ys((e-Date.UTC(e.getUTCFullYear(),0,1))/hu)+1};function v1(){Dh(Array.from({length:He.n},(n,e)=>({t:He.mean[e],snowfall:He.snow[e],rain:He.rain[e],doy:Ad(e)})),(n,e,t,i)=>{He.water[n]=e,He.ice[n]=t,He.cover[n]=i},.18)}var aa=new Map;function cu(n){if(!aa.has(n)){let e={v:null};aa.set(n,e),aa.size>40&&aa.delete(aa.keys().next().value);let t=`${n<Td()-60?g1:"https://api.open-meteo.com/v1/forecast"}?latitude=${d1}&longitude=${p1}&start_date=${la(n)}&end_date=${la(n+1)}&hourly=temperature_2m,cloud_cover,precipitation,snowfall,wind_speed_10m,wind_direction_10m&timezone=GMT&timeformat=unixtime`;fetch(t,{signal:AbortSignal.timeout(2e4),referrerPolicy:"no-referrer"}).then(i=>i.ok?i.json():null).then(i=>{let s=i?.hourly;s?.temperature_2m?.slice(0,29).every(Number.isFinite)&&(e.v=s)}).catch(()=>{})}return aa.get(n).v}var bd=n=>n>.08?Ee(.16+.42*u1(n/3),0,1):0,wd=n=>n>.05?Ee(.28+.6*u1(n/2),0,1):0,Md={fog:0,storm:0};function c1(n,e,t){let i=!t&&cu(n);if(i){let c=eo(n),v=Ee((Xf(c.getUTCFullYear(),Ad(n),e)/1e3-i.time[0])/3600,0,i.time.length-1.001),p=h1(v),g=v-p,f=R=>pe(i[R][p]??0,i[R][p+1]??0,g),x=f("snowfall"),b=f("precipitation"),y=i.wind_direction_10m,A=Number.isFinite(y?.[p])?y[p]+(((y[p+1]??y[p])-y[p]+540)%360-180)*g:void 0,S=Fi(wd(x),x>.05?0:bd(b));return{...Md,cloud:Fi(f("cloud_cover")/100,S>.2?.92:0),snow:wd(x),rain:x>.05?0:bd(b),wind:Ee(f("wind_speed_10m")/40,.04,1),air:f("temperature_2m"),kmh:f("wind_speed_10m"),from:A}}let s=He.rain[n],r=He.snow[n],o=He.wind[n]*.62,a=t?He.mean[n]:(He.hi[n]+He.lo[n])/2-(He.hi[n]-He.lo[n])/2*cw((e-3.5)/24*2*hw);if(t)return{...Md,cloud:He.cloud[n],rain:r>.4||s<1?0:Ee(s/26,.12,.85),snow:r>.4?Ee(r/14,.2,1):0,wind:Ee(o/40,.04,1),air:a,kmh:o};let h=s>.6,l=Ee(.12+s/18,0,1),d=(n*7.31+13.7)%24,u=bs(a1(e-d),24-a1(e-d)),m=h&&u<12*l?1:0;return{...Md,cloud:m?Fi(.9,He.cloud[n]):He.cloud[n],rain:m&&r<.4?bd(s/24/l):0,snow:m&&r>=.4?wd(r/24/l):0,wind:Ee(o/40,.04,1),air:a,kmh:o}}var pw=(n,e)=>(n.snow>.05?n.snow>.75?"heavy snow":"snow":n.rain>.05?n.rain>.72?"heavy rain":n.rain<.3?"light rain":"rain":n.cloud>.85?"cloudy":n.cloud>.3?e?"some clouds":"sun and clouds":e?"clear":"sun")+(n.kmh>38?", strong wind":"");function Sd(){let n=[];for(let e=1940;qn(e,11,1)<He.n;e++){let t=qn(e,7,1),i=bs(qn(e+1,7,1),He.n),s={y:e,seg:[],days:0,top:0,at:t},r=-1;for(let o=t;o<=i;o++){let a=o<i?He.ice[o]:0;a>.01?(r<0&&(r=o),s.days++,a>s.top&&(s.top=a,s.at=o)):r>=0&&(s.seg.push([r,o-1]),r=-1)}s.first=s.seg[0]?.[0],s.last=s.seg.at(-1)?.[1],s.open=s.last===He.n-1,s.now=qn(e+1,7,1)>He.n,n.push(s)}return n}function x1(n){let{world:e,life:t,fade:i,canvas:s,manual:r}=n;if(document.head.append(qe("style",{textContent:`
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
.phone #list{inset:0;bottom:0!important;width:auto;z-index:6;border-radius:0;font-size:15px;padding:max(0px,env(safe-area-inset-top)) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)}.phone #list td{padding:9px 8px}.phone #list th{padding:10px 8px;top:52px}.phone #list .close{display:block;position:sticky;top:0;width:100%;min-height:52px;background:#1d160d;font-size:16px;font-weight:600;text-align:left;padding:0 8px;z-index:1}`})),!window.WEATHER_DAYS)return document.body.append(qe("p",{id:"day",textContent:"The weather table (weather.js) is missing."})),{};fw(window.WEATHER_DAYS),v1();let o=lu(n),a=!0,h=w=>i(()=>{a=w,_e.uPadLight.value=w?.45:1});e.onSeason=null;let l={i:0,h:12,frac:0,live:!0,play:null,faded:-9,t:0},d=()=>bs(He.n-1,Td());l.i=d();let u=(w,C)=>{let P=Ee(w,0,He.n-1),k=Fi(0,P-1),F=He.ice[k]>0==He.ice[P]>0,G=F?C:C<.5?0:1,V=B=>pe(He[B][k],He[B][P],G),$=V("ice");return{water:V("water"),ice:$,snow:$>0?Ee(V("cover")/.12,0,.9):0,deep:V("cover"),doy:Ad(P)}},m=()=>{let w=eo(l.i),C=l.play==="year",P=C?l.frac:l.h/24,k=c1(l.i,l.h,C),F=u(l.i,P);F.air=k.air,e.past={year:w.getUTCFullYear(),doy:F.doy,frac:P,env:F,wx:k},e.hour=l.h,e.year()},c=w=>w.ice>.01;function v(w,C=l.h,P=null){l.i=Ee(w,1,He.n-1),l.h=C,l.frac=l.h/24,l.live=!1,l.play=P,l.faded=l.t,e.season=e.weather="now",cu(l.i),i(()=>{m(),t.season(e.env,!0)}),A()}function p(){l.live=!0,l.play=null,l.i=d(),l.faded=l.t,i(()=>{e.past=null,e.season=e.weather=e.hour="now",e.year(),t.season(e.env,!0)}),A()}function g(w){l.play===w?(l.play=null,w==="year"&&cu(l.i)):(l.live&&v(d(),e.h,w),l.play=w,l.frac=l.h/24,w==="year"&&(l.i>He.n-5&&v(l.i-365,12,w),l.h=12)),A()}let f=qe("b"),x=qe("p"),b=qe("p"),y=qe("div",{id:"day"},f,x,b);document.body.append(y);function A(){y.className=a?o.bright()>.46?"dark":"":"under";let w=e.dim>.6,C=e.env,P=l.i,k=l.live?null:e.past?.wx,F=e.env.iced?`Ice ${oa(C.ice)}${(e.past?.env.deep??0)>.02?`, snow on the ice ${oa(e.past.env.deep)}`:""}`:`Water ${Xs(C.water)}`,G=Os(),V=gn()?"short":"long";if(f.textContent=Qr(l.live?qn(G.year,G.month,G.day):P,{weekday:V,month:V,day:"numeric",year:"numeric"}),l.live)x.textContent=`${xl(e.h)}, now${e.live?`: ${e.live.name}, ${Xs(e.live.air)}`:""}`,b.textContent=F;else if(l.play==="year")x.textContent=`High ${Xs(He.hi[P])}, low ${Xs(He.lo[P])}`,b.textContent=F;else{let $=w&&e.moon?.alt>0&&k.cloud<.85?`, moon ${Ys(e.moon.lit*100)}% lit`:"";x.textContent=`${xl(l.h)}, ${pw(k,w)}, ${Xs(k.air)}${$}`,b.textContent=`High ${Xs(He.hi[P])}, low ${Xs(He.lo[P])}. ${F}`}S.show?.()}let S={};function R(w){w.classList.add("days");let C=Sd(),P=null,k=null,F=qe("input",{type:"date",min:"1940-01-02",ariaLabel:"Date"});F.addEventListener("change",()=>{F.value>=F.min&&F.value<=F.max&&v(Ml(F.value))});let G=(q,K,ce)=>qe("button",{type:"button",textContent:q,ariaLabel:ce||q,onclick:me=>{K(),me.currentTarget.blur()}}),V=q=>{let K=eo(l.i),ce=K.getUTCFullYear()+q,me=K.getUTCMonth(),ee=bs(K.getUTCDate(),new Date(Date.UTC(ce,me+1,0)).getUTCDate());v(qn(ce,me+1,ee))},$=qe("input",{type:"range",min:0,max:23.95,step:.05,ariaLabel:"Time",oninput:()=>{l.h=+$.value,l.play=null,l.live?v(d(),l.h):(m(),A())},onchange:()=>$.blur()}),B=qe("output"),te=G("Play the day",()=>{g("day"),l.play&&_s()}),Q=G("Play the year",()=>{g("year"),l.play&&_s()}),Z=G("Today",p),ie=(q,K=1)=>{let ce=1;for(let me=1;me<He.n;me++)He[q][me]*K>He[q][ce]*K&&(ce=me);return ce},oe=qe("select",{ariaLabel:"Records"}),D=[["Hottest day","hi",1,14,q=>Xs(q)],["Coldest day","lo",-1,7.5,q=>Xs(q)],["Most rain","rain",1,12,q=>`${(q/25.4).toFixed(1)} in`],["Most snow","snow",1,12,q=>`${Ys(q/2.54)} in`],["Strongest wind","wind",1,12,q=>`${Ys(q/1.609)} mph`],["Thickest ice","ice",1,12,q=>oa(q)]].map(([q,K,ce,me,ee])=>{let Se=ie(K,ce);return{i:Se,h:me,t:`${q}: ${ee(He[K][Se])}, ${Qr(Se)}`}});oe.append(qe("option",{textContent:"Records since 1940",value:""}),...D.map((q,K)=>qe("option",{textContent:q.t,value:K}))),oe.onchange=()=>{let q=D[oe.value];oe.value="",oe.blur(),q&&v(q.i,q.h)};let ue=qe("select",{ariaLabel:"View"},qe("option",{textContent:"At the waterline",value:"1"}),qe("option",{textContent:"Under the water",value:""}));ue.onchange=()=>{h(!!ue.value),ue.blur()};let O=qe("div",{id:"list",hidden:!0}),Y=G("Table",()=>{O.hidden=!O.hidden,O.style.bottom=w.offsetHeight+12+"px",Y.setAttribute("aria-pressed",!O.hidden)}),ne=dr("svg",{id:"ice",tabindex:0,role:"img","aria-label":"Ice on the pond in each winter since 1940. Use the arrow keys to move and Enter to open a day."}),xe=qe("div",{id:"tip",hidden:!0});w.append(F,qe("div",{className:"set",role:"group",ariaLabel:"Day"},G("\u2212",()=>v(l.i-1),"One day back"),qe("span",{textContent:"Day"}),G("+",()=>v(l.i+1),"One day on")),qe("div",{className:"set",role:"group",ariaLabel:"Year"},G("\u2212",()=>V(-1),"One year back"),qe("span",{textContent:"Year"}),G("+",()=>V(1),"One year on")),qe("label",{className:"time"},"Time",$,B),te,Q,ue,oe,Z,qe("div",{className:"head"},qe("b",{textContent:"Ice on the pond, every winter since 1940"}),qe("span",{textContent:`Calculated from the weather. ${Jr()?"Tap":"Click on"} a day to see it.`}),Y),ne),document.body.append(xe,O),w.append(qe("a",{className:"credit",href:"https://open-meteo.com/",target:"_blank",rel:"noreferrer",textContent:"Weather: ERA5, Copernicus Climate Change Service, by Open-Meteo"}));let be=4,ke=124,Ze=40,U=[11,12,1,2,3,4,5],Je={w:0,slot:0},Ae=["Nov","Dec","Jan","Feb","Mar","Apr"],Re,W,ve=[],he=(q,K)=>be+(K-qn(q.y,11,1))/181.25*ke,ye=q=>Ze+(q+.5)*Je.slot;function ze(){ne.replaceChildren();let q=ne.clientWidth||w.clientWidth-40;Je.w=q,Je.slot=(q-Ze-6)/C.length;let K=bs(24,Fi(2,Je.slot-Fi(2,Je.slot*.2)));U.forEach((ce,me)=>{let ee=be+(Date.UTC(ce>6?2001:2002,ce-1,1)-Date.UTC(2001,10,1))/hu/181.25*ke;dr("path",{d:`M${Ze} ${Ys(ee)+.5}H${q-6}`,stroke:"#f3ead8","stroke-opacity":.16},ne),me<6&&(dr("text",{x:0,y:ee+ke/12+4},ne).textContent=Ae[me])}),ve=C.map((ce,me)=>{let ee=dr("g",{fill:"#4f9fe0"},ne);for(let[Se,Pe]of ce.seg){let Ie=Fi(be,he(ce,Se)),Ce=bs(be+ke,he(ce,Pe+1));Ce>Ie&&dr("rect",{x:(ye(me)-K/2).toFixed(2),y:Ie.toFixed(1),width:K.toFixed(2),height:Fi(1.2,Ce-Ie).toFixed(1),rx:bs(3,K/3,(Ce-Ie)/2).toFixed(2)},ee)}return ce.y%10===0&&(dr("text",{x:ye(me),y:be+ke+17,"text-anchor":"middle"},ne).textContent=ce.y),ee}),W=dr("circle",{r:4,fill:"none",stroke:"#fff","stroke-width":1.5,visibility:"hidden"},ne),Re=dr("circle",{r:5,fill:"#d9930c",stroke:"#140f09","stroke-width":2},ne),N()}let Te=q=>{let K=eo(q);return K.getUTCFullYear()-(K.getUTCMonth()<6?1:0)-1940},N=()=>{let q=Ee(Te(l.i),0,C.length-1);Re.setAttribute("cx",ye(q)),Re.setAttribute("cy",Ee(he(C[q],l.i+l.frac),be-2,be+ke+3))},E=q=>`Winter ${q.y}\u2013${String(q.y+1).slice(2)}`,j=q=>q.seg.length?`Ice from ${Qr(q.first,{month:"long",day:"numeric"})} ${q.open?"until now":"to "+Qr(q.last,{month:"long",day:"numeric"})}`:q.now?"No ice yet":"No ice";function T(q,K,ce,me){if(P!==null&&ve[P]?.setAttribute("fill","#4f9fe0"),P=q,q===null){xe.hidden=!0,W.setAttribute("visibility","hidden");return}let ee=C[q];K=Ee(K,qn(ee.y,11,1),bs(He.n-1,qn(ee.y+1,5,1))),k=[q,K],ve[q].setAttribute("fill","#8cc4f2"),W.setAttribute("visibility","visible"),W.setAttribute("cx",ye(q)),W.setAttribute("cy",he(ee,K+.5)),xe.replaceChildren(qe("b",{textContent:`${Qr(K)}: ${He.ice[K]>.01?`ice ${oa(He.ice[K])}`:"no ice"}`}),qe("div",{textContent:`${E(ee)}. ${j(ee)}`}),...ee.seg.length?[qe("div",{textContent:`${ee.days} ${ee.days===1?"day":"days"} with ice, up to ${oa(ee.top)} thick`})]:[]),xe.hidden=!1;let Se=ne.getBoundingClientRect(),Pe=Se.left+(ce??ye(q)),Ie=xe.offsetWidth;xe.style.left=Ee(Pe-Ie/2,8,innerWidth-Ie-8)+"px",xe.style.top=Se.top-xe.offsetHeight-10+"px"}let I=q=>{let K=ne.getBoundingClientRect(),ce=Ee(h1((q.clientX-K.left-Ze)/Je.slot),0,C.length-1),me=qn(C[ce].y,11,1)+Ys((q.clientY-K.top-be)/ke*181.25-.5);return[ce,me]};ne.addEventListener("pointermove",q=>{let[K,ce]=I(q);T(K,ce)}),ne.addEventListener("pointerleave",()=>T(null)),ne.addEventListener("blur",()=>T(null)),ne.addEventListener("click",q=>{let[K,ce]=I(q);T(K,ce),v(k[1],l.live?12:l.h),Jr()&&T(null)}),ne.addEventListener("keydown",q=>{let K={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-7],ArrowDown:[0,7]}[q.key];if(q.key==="Enter"&&k)return v(k[1],l.live?12:l.h);if(!K)return;q.preventDefault();let ce=P??Ee(Te(l.i),0,C.length-1),me=Ee(ce+K[0],0,C.length-1),ee=(k?.[1]??C[ce].at)-qn(C[ce].y,11,1);T(me,qn(C[me].y,11,1)+ee+K[1])});let H=()=>{let q=K=>{let ce={month:"short",day:"numeric"};return qe("tr",{},qe("td",{},qe("button",{type:"button",textContent:`${K.y}\u2013${String(K.y+1).slice(2)}`,onclick:()=>{v(K.seg.length?K.at:bs(qn(K.y+1,1,20),He.n-1),12),gn()&&(Y.click(),_s())}})),...[K.seg.length?Qr(K.first,ce):K.now?"no ice yet":"no ice",K.seg.length?K.open?"until now":Qr(K.last,ce):"",K.days,K.seg.length?oa(K.top):""].map(me=>qe("td",{textContent:me})))};O.replaceChildren(qe("button",{type:"button",className:"close",textContent:"Close the table",onclick:()=>Y.click()}),qe("table",{},qe("thead",{},qe("tr",{},...["Winter","First ice","Last ice","Days with ice","Thickest ice"].map(K=>qe("th",{textContent:K})))),qe("tbody",{},...[...C].reverse().map(q))))};S.show=()=>{F.max=la(He.n-1),document.activeElement!==F&&(F.value=la(l.i)),(document.activeElement!==$||l.play)&&($.value=l.live?e.h:l.h),B.textContent=l.live?"Now":xl(l.h),te.setAttribute("aria-pressed",l.play==="day"),Q.setAttribute("aria-pressed",l.play==="year"),Z.disabled=l.live,Re&&N()},S.data=()=>{C=Sd(),ze(),H(),S.show()},addEventListener("resize",ze),S.data(),addEventListener("keydown",q=>{q.key==="Escape"&&!O.hidden&&Y.click()})}let _=async()=>{await dw(e.live?.daily),l.live&&(l.i=d()),S.data?.(),A()};e.loaded&&e.loaded.then(_),n.q?.has("day")&&setTimeout(()=>v(Ml(n.q.get("day")),+n.q.get("at")||12),50);let M=0;return{near:290,stay:2e4,open:!0,ui:R,view:h,camera:(w,C)=>{a&&o.camera(w,C)},over:w=>{a&&o.over(w)},A:o.A,stars:o.stars,go:(w,C,P)=>v(typeof w=="string"?Ml(w):w,C,P),live:p,play:g,S:l,D:He,winters:Sd,weatherAt:c1,step(w,C){if(o.step(w),l.t=C,l.play==="day"&&(l.h+=w*24/70,l.h>21&&cu(bs(He.n-1,l.i+1)),l.h>=24&&(l.i>=He.n-2?(l.h=23.9,l.play=null):(l.h-=24,l.i++))),l.play==="year")for(l.frac+=w*365/120;l.frac>=1;){if(l.frac--,l.i>=He.n-2){l.play=null;break}l.i++}if(!l.live){let P=u(l.i,l.play==="year"?l.frac:l.h/24);c(P)!==e.env.iced||t.jumps(P)&&C-l.faded>2.5?(l.faded=C,i(()=>{m(),t.season(e.env,!0)})):(m(),t.jumps(e.env)||t.season(e.env,!0))}(C-M>.2||C<M)&&(M=C,A())}}}var y1={fishing:Qm,days:x1,line:lu};var zi=new URLSearchParams(location.search),Zs=document.querySelector("canvas"),Gt=new bh({canvas:Zs,antialias:!1,powerPreference:"high-performance",stencil:!1});Gt.outputColorSpace=Ps;Gt.toneMapping=qi;Gt.autoClear=!1;var Vt=new nn(52,1,.06,60),to=new cn,b1=new Mh,w1=new Ah,_i=new nn,$s=new Tt(4,4,{type:_n,samples:2}),M1=new dt,Id=new Tt(1024,1024,{generateMipmaps:!0,minFilter:Ut,depthBuffer:!1});_e.tMask.value=Id.texture;var S1=new Si(new Uint8Array(4),1,1);S1.needsUpdate=!0;var El=new yn(-Vo/2,Vo/2,Vo/2,-Vo/2,.1,30);El.position.set(_e.uMaskC.value.x,12,_e.uMaskC.value.y);El.up.set(0,0,-1);El.lookAt(_e.uMaskC.value.x,0,_e.uMaskC.value.y);El.layers.set(2);Vt.layers.set(0);_i.layers.set(1);var vn=new kh(Gt,Vt);to.add(nm(),tm($s.texture,M1),cm(Gt),um());var mr=Nm(to,Vt,zi,Gt),pu=Math.min(devicePixelRatio||1,1.3),Ed=0,Tl=!0,pr={},T1=0,mu=0,Xn=pu,uu=0,Cd=0,Rd=15,Pd=!1,Js=!1,Pn=+(zi.get("t")||40),ha=zi.has("manual"),du=document.documentElement.dataset.idea,mw=y1[du],Ui=new Ih(zi,(n,e)=>queueMicrotask(()=>mr.season(n,e))),Al=vn.final.mat.uniforms;function ca(n){let e=Ui.step(n);Al.exposure.value=Ui.exposure,Al.night.value=Ui.night,Dt?.light?.(),mr.weather(e)}var _1=zi.has("clear")&&(()=>{_e.uC.value.setScalar(.02),_e.uKd.value.setScalar(.02),_e.uScat.value.setScalar(.004),Al.exposure.value=.62}),A1=n=>pr.low&&Math.min(1,(Dt.low?.()??pr.low)+Math.max(0,560-n)/1600);function vu(){let n=innerWidth,e=innerHeight;Gt.setPixelRatio(mu||Xn),Gt.setSize(n,e,!1),Vt.aspect=n/e,Vt.fov=n<e?84:70,T1=n<e?.13:0,Vt.updateProjectionMatrix(),_e.uPx.value=2*Math.tan(Vt.fov*Math.PI/360)/(e*Xn);let t=Math.round(n*Xn),i=Math.round(e*Xn);vn.size(t,i,A1(i)),vn.out=Xn<mu*.98?vn.small:null,vn.out&&vn.small.setSize(t,i),Al.grain.value=vn.out?0:1,$s.setSize(t>>1,i>>1);let[s,r]=pr.mirror||[0,1];$s.scissorTest=!!pr.mirror,$s.scissor.set(0,s*$s.height|0,$s.width,Math.ceil((r-s)*$s.height)),Tl=!0}addEventListener("resize",()=>{Js=!0});vu();Zs.addEventListener("webglcontextrestored",()=>location.reload());function no(){Js&&(Js=!1,vu());let n=!ws||Tl||Ed%2===0,e=!ws||Tl||Ed%2===1;if(Tl||Ed++,Tl=!1,_e.uTime.value=Pn,pr.low&&vn.part(A1(vn.h)),Dt?.draw)return Dt.draw(Pn);Vt.position.set(.012*Math.sin(Pn*.23),-1.12+.01*Math.sin(Pn*.31),.012*Math.sin(Pn*.17)),Vt.rotation.set(.25+.003*Math.sin(Pn*.27),T1+.004*Math.sin(Pn*.19),.003*Math.sin(Pn*.21),"XYZ"),Vt.updateMatrixWorld(),(zi.has("free")||zi.has("follow"))&&mr.freeCam?.(Vt),_e.uGlass.value=0,Dt?.camera?.(Vt,Pn),Dt?.before?.(),b1.render(Gt),w1.render(Gt),Gt.setClearColor(0,0),n&&(_e.uMir.value=2,_e.tMask.value=S1,Gt.setRenderTarget(Id),Gt.clear(),Gt.render(to,El),_e.tMask.value=Id.texture),_i.position.set(Vt.position.x,-Vt.position.y,Vt.position.z),_i.rotation.set(-Vt.rotation.x,Vt.rotation.y,-Vt.rotation.z,Vt.rotation.order),_i.fov=Vt.fov,_i.aspect=Vt.aspect,_i.near=.06,_i.far=30,_i.updateProjectionMatrix(),_i.updateMatrixWorld(),M1.multiplyMatrices(_i.projectionMatrix,_i.matrixWorldInverse),!Dt?.noMirror&&n&&(_e.uMir.value=1,Gt.setRenderTarget($s),Gt.clear(),Gt.render(to,_i)),_e.uMir.value=0,Gt.setRenderTarget(vn.main),Gt.clear(),Gt.render(to,Vt),vn.finish(vn.out),Dt?.over?.(Pn,e,pr.high),vn.out&&(vn.grow.mat.uniforms.t.value=vn.small.texture,vn.go(vn.grow,null))}var E1=n=>C1(()=>Ui.set("season",n));function C1(n){if(ha){n();for(let s=0;s<6;s++)ca(1);return}no();let e=document.querySelector(".old"),t=document.createElement("canvas"),i=t.getContext("2d");t.className="old",t.width=Zs.width,t.height=Zs.height,i.drawImage(Zs,0,0),e&&(i.globalAlpha=+getComputedStyle(e).opacity,i.drawImage(e,0,0,t.width,t.height),e.remove()),Zs.after(t),n();for(let s=0;s<6;s++)ca(1);requestAnimationFrame(()=>requestAnimationFrame(()=>{t.style.opacity=0,setTimeout(()=>t.remove(),1e3)}))}function gu(n){Pn+=n,_e.uTime.value=Pn,K0(n),ca(n),_1&&_1(),Dt?.step?.(n,Pn),mr.step(n,Pn),Dt?.after?.(n,Pn)}var R1=(n,e)=>{n==="season"?E1(e):Ui.set(n,e)},Dt=mw?.({scene:to,cam:Vt,mirCam:_i,gl:Gt,life:mr,world:Ui,post:vn,fin:Al,canvas:Zs,q:zi,change:R1,turn:E1,fade:C1,relight:ca,manual:ha,get t(){return Pn}});Dt?.cut&&(pr=Dt.cut,Js=!0);Dt?.sharp&&(pu=Xn=Math.min(devicePixelRatio||1,Dt.sharp),Js=!0);if(Dt?.start)for(let n in Dt.start)zi.has(n)||Ui.set(n,Dt.start[n]);if(!ha||zi.has("ui"))if(Dt?.ui){let n=document.getElementById("ui");n.className=Dt.barAt||"",Dt.ui(n);let e=document.createElement("output");e.id="status",n.prepend(su(Ui,du),...du==="line"?[e]:[]),du!=="days"&&n.append(gd());let t=()=>{e.textContent=md(Ui)};t(),setInterval(t,700);let i,s=!0,r=!0,o=l=>{clearTimeout(i),i=setTimeout(()=>{gn()||(s&&(n.matches(":hover")||n.contains(document.activeElement))?o(2500):n.classList.add("off"))},l)},a=l=>{n.classList.remove("off"),o(l)},h=l=>{if(gn())return;let d=s,u=n.classList.contains("off");s=n.contains(l.target)||!(u&&Dt.busy?.())&&(Dt.barAt==="top"?l.clientY<(u?56:n.offsetHeight+12):l.clientY>innerHeight-Math.max(Dt.near||130,u?0:n.offsetHeight+12)),s?a(6e3):d&&!n.classList.contains("off")&&(o(r?8e3:Dt.barAt==="top"?2500:5e3),r=!1)};addEventListener("pointermove",h),addEventListener("pointerdown",h),addEventListener("keydown",l=>{(l.key==="Tab"||n.contains(document.activeElement))&&(s=!0,a(6e3))}),a(Dt.stay||6e3),iu(n,Dt.open)}else $m({world:Ui,life:mr,change:R1});zi.has("call")&&setTimeout(()=>mr.call(zi.get("call")),2500);var Dd=0,Sl=0,fu=0,Nd=16,Ld=[innerWidth,innerHeight],ws=Jr()&&!ha&&Wm({gl:Gt,draw:no,size:(n,e)=>{Xn=n,mu=e,vu()}});function Fd(n){if(requestAnimationFrame(Fd),(innerWidth!==Ld[0]||innerHeight!==Ld[1])&&(Ld=[innerWidth,innerHeight],Js=!0),ws&&ws.skip())return;let e=n-Dd,t=Math.min(.05,e/1e3||.016);if(Dd=n,e>400&&(Sl=fu=uu=0),gu(t),no(),ws)return ws.seen(e,n);Sl+=t,fu++,Sl>2&&(Nd=Sl/fu*1e3,Sl=0,fu=0,Nd>21?(Cd=0,++uu>1&&(uu=0,Pd&&(Rd=Math.min(450,Rd*4)),Pd=!1,Xn>.6&&(Xn=Math.max(.6,Xn*.86),Js=!0))):(uu=0,++Cd>Rd&&Xn<pu&&(Cd=0,Pd=!0,Xn=Math.min(pu,Xn*1.1),Js=!0)))}window.pond={scene:to,gl:Gt,post:vn,mirRT:$s,caustics:b1,ripples:w1,draw:no,ready:!0,life:mr,world:Ui,cam:Vt,U:_e,mode:Dt,hand:ws,size(n,e){Xn=n,mu=e,vu()},recut(n){pr=n,Js=!0},sim(n){for(let e=0,t=Math.round(n*60);e<t;e++)gu(1/60);return no(),Pn},run(n,e){for(let t=0,i=Math.round(n*60);t<i&&e?.(t/60)!==!0;t++)gu(1/60);no()},stats:()=>({ms:Nd,scale:Xn,calls:Gt.info.render.calls})};if(!ha){Zs.style.opacity=0;let n=document.getElementById("wait"),e=async()=>{if(ws){for(let t=0;t<60;t++)gu(.05);await ws.start(),Dd=performance.now(),requestAnimationFrame(Fd)}n.remove(),Zs.style.opacity=1,dd()};Promise.race([Ui.loaded,new Promise(t=>setTimeout(t,3e3))]).then(()=>{for(let t=0;t<6;t++)ca(1);setTimeout(e,60)})}ha?queueMicrotask(()=>{for(let n=0;n<6;n++)ca(1);no(),document.getElementById("wait")?.remove(),dd()}):ws||requestAnimationFrame(Fd);})();
