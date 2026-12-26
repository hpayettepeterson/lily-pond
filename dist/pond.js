(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Zd=0,zu=1,Jd=2;var ku=1,Kd=2,ss=3,Gi=0,on=1,At=2,Ps=0,mr=1,Mr=2,Ou=3,Bu=4,rs=5,er=100,jd=101,Qd=102,ep=103,tp=104,np=200,Ls=201,ip=202,sp=203,po=204,Qi=205,rp=206,op=207,ap=208,lp=209,cp=210,hp=211,up=212,fp=213,dp=214,gc=0,vc=1,xc=2,gr=3,yc=4,_c=5,bc=6,wc=7,Vu=0,pp=1,mp=2,Hi=0,gp=1,vp=2,xp=3,yp=4,_p=5,bp=6,wp=7;var Gu=300,Sr=301,Tr=302,Mc=303,Sc=304,Ga=306,Wn=1e3,Ki=1001,Wl=1002,qn=1003,Mp=1004;var Ha=1005;var Ct=1006,Tc=1007;var Wt=1008;var Ti=1009,Hu=1010,Wu=1011,Ao=1012,Ac=1013,os=1014,fi=1015,zn=1016,Ec=1017,Cc=1018,Eo=1020,qu=35902,Xu=35899,Yu=1021,$u=1022,mn=1023,mo=1026,Co=1027,Ro=1028,Rc=1029,Zu=1030,Pc=1031;var Lc=1033,Wa=33776,qa=33777,Xa=33778,Ya=33779,Ic=35840,Dc=35841,Nc=35842,Fc=35843,Uc=36196,zc=37492,kc=37496,Oc=37808,Bc=37809,Vc=37810,Gc=37811,Hc=37812,Wc=37813,qc=37814,Xc=37815,Yc=37816,$c=37817,Zc=37818,Jc=37819,Kc=37820,jc=37821,Qc=36492,eh=36494,th=36495,nh=36283,ih=36284,sh=36285,rh=36286;var ma=2300,ql=2301,Hl=2302,Au=2400,Eu=2401,Cu=2402;var Sp=3200,Tp=3201;var Ap=0,Ep=1,Wi="",li="srgb",As="srgb-linear",ga="linear",wt="srgb";var pr=7680;var Ru=519,Cp=512,Rp=513,Pp=514,Ju=515,Lp=516,Ip=517,Dp=518,Np=519,Xl=35044,as=35048;var Ku="300 es",Vi=2e3,va=2001;var Es=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bd=1234567,ua=Math.PI/180,go=180/Math.PI;function ji(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[t&63|128]+An[t>>8&255]+"-"+An[t>>16&255]+An[t>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function ju(i,e){return(i%e+e)%e}function i1(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function s1(i,e,t){return i!==e?(t-i)/(e-i):0}function fa(i,e,t){return(1-t)*i+t*e}function r1(i,e,t,n){return fa(i,e,1-Math.exp(-t*n))}function o1(i,e=1){return e-Math.abs(ju(i,e*2)-e)}function a1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function l1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function c1(i,e){return i+Math.floor(Math.random()*(e-i+1))}function h1(i,e){return i+Math.random()*(e-i)}function u1(i){return i*(.5-Math.random())}function f1(i){i!==void 0&&(bd=i);let e=bd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function d1(i){return i*ua}function p1(i){return i*go}function m1(i){return(i&i-1)===0&&i!==0}function g1(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function v1(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function x1(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),u=o(t/2),l=r((e+n)/2),d=o((e+n)/2),h=r((e-n)/2),p=o((e-n)/2),c=r((n-e)/2),v=o((n-e)/2);switch(s){case"XYX":i.set(a*d,u*h,u*p,a*l);break;case"YZY":i.set(u*p,a*d,u*h,a*l);break;case"ZXZ":i.set(u*h,u*p,a*d,a*l);break;case"XZX":i.set(a*d,u*v,u*c,a*l);break;case"YXY":i.set(u*c,a*d,u*v,a*l);break;case"ZYZ":i.set(u*v,u*c,a*d,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Bi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function bt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var kn={DEG2RAD:ua,RAD2DEG:go,generateUUID:ji,clamp:ht,euclideanModulo:ju,mapLinear:i1,inverseLerp:s1,lerp:fa,damp:r1,pingpong:o1,smoothstep:a1,smootherstep:l1,randInt:c1,randFloat:h1,randFloatSpread:u1,seededRandom:f1,degToRad:d1,radToDeg:p1,isPowerOfTwo:m1,ceilPowerOfTwo:g1,floorPowerOfTwo:v1,setQuaternionFromProperEuler:x1,normalize:bt,denormalize:Bi},De=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Un=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let u=n[s+0],l=n[s+1],d=n[s+2],h=n[s+3],p=r[o+0],c=r[o+1],v=r[o+2],m=r[o+3];if(a===0){e[t+0]=u,e[t+1]=l,e[t+2]=d,e[t+3]=h;return}if(a===1){e[t+0]=p,e[t+1]=c,e[t+2]=v,e[t+3]=m;return}if(h!==m||u!==p||l!==c||d!==v){let g=1-a,f=u*p+l*c+d*v+h*m,x=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){let A=Math.sqrt(_),T=Math.atan2(A,f*x);g=Math.sin(g*T)/A,a=Math.sin(a*T)/A}let y=a*x;if(u=u*g+p*y,l=l*g+c*y,d=d*g+v*y,h=h*g+m*y,g===1-a){let A=1/Math.sqrt(u*u+l*l+d*d+h*h);u*=A,l*=A,d*=A,h*=A}}e[t]=u,e[t+1]=l,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],u=n[s+1],l=n[s+2],d=n[s+3],h=r[o],p=r[o+1],c=r[o+2],v=r[o+3];return e[t]=a*v+d*h+u*c-l*p,e[t+1]=u*v+d*p+l*h-a*c,e[t+2]=l*v+d*c+a*p-u*h,e[t+3]=d*v-a*h-u*p-l*c,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,u=Math.sin,l=a(n/2),d=a(s/2),h=a(r/2),p=u(n/2),c=u(s/2),v=u(r/2);switch(o){case"XYZ":this._x=p*d*h+l*c*v,this._y=l*c*h-p*d*v,this._z=l*d*v+p*c*h,this._w=l*d*h-p*c*v;break;case"YXZ":this._x=p*d*h+l*c*v,this._y=l*c*h-p*d*v,this._z=l*d*v-p*c*h,this._w=l*d*h+p*c*v;break;case"ZXY":this._x=p*d*h-l*c*v,this._y=l*c*h+p*d*v,this._z=l*d*v+p*c*h,this._w=l*d*h-p*c*v;break;case"ZYX":this._x=p*d*h-l*c*v,this._y=l*c*h+p*d*v,this._z=l*d*v-p*c*h,this._w=l*d*h+p*c*v;break;case"YZX":this._x=p*d*h+l*c*v,this._y=l*c*h+p*d*v,this._z=l*d*v-p*c*h,this._w=l*d*h-p*c*v;break;case"XZY":this._x=p*d*h-l*c*v,this._y=l*c*h-p*d*v,this._z=l*d*v+p*c*h,this._w=l*d*h+p*c*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],u=t[9],l=t[2],d=t[6],h=t[10],p=n+a+h;if(p>0){let c=.5/Math.sqrt(p+1);this._w=.25/c,this._x=(d-u)*c,this._y=(r-l)*c,this._z=(o-s)*c}else if(n>a&&n>h){let c=2*Math.sqrt(1+n-a-h);this._w=(d-u)/c,this._x=.25*c,this._y=(s+o)/c,this._z=(r+l)/c}else if(a>h){let c=2*Math.sqrt(1+a-n-h);this._w=(r-l)/c,this._x=(s+o)/c,this._y=.25*c,this._z=(u+d)/c}else{let c=2*Math.sqrt(1+h-n-a);this._w=(o-s)/c,this._x=(r+l)/c,this._y=(u+d)/c,this._z=.25*c}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,u=t._y,l=t._z,d=t._w;return this._x=n*d+o*a+s*l-r*u,this._y=s*d+o*u+r*a-n*l,this._z=r*d+o*l+n*u-s*a,this._w=o*d-n*a-s*u-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let u=1-a*a;if(u<=Number.EPSILON){let c=1-t;return this._w=c*o+t*this._w,this._x=c*n+t*this._x,this._y=c*s+t*this._y,this._z=c*r+t*this._z,this.normalize(),this}let l=Math.sqrt(u),d=Math.atan2(l,a),h=Math.sin((1-t)*d)/l,p=Math.sin(t*d)/l;return this._w=o*h+this._w*p,this._x=n*h+this._x*p,this._y=s*h+this._y*p,this._z=r*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,u=e.w,l=2*(o*s-a*n),d=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+u*l+o*h-a*d,this.y=n+u*d+a*l-r*h,this.z=s+u*h+r*d-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,u=t.z;return this.x=s*u-r*a,this.y=r*o-n*u,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return nu.copy(this).projectOnVector(e),this.sub(nu)}reflect(e){return this.sub(nu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nu=new H,wd=new Un,st=class i{constructor(e,t,n,s,r,o,a,u,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,u,l)}set(e,t,n,s,r,o,a,u,l){let d=this.elements;return d[0]=e,d[1]=s,d[2]=a,d[3]=t,d[4]=r,d[5]=u,d[6]=n,d[7]=o,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],u=n[6],l=n[1],d=n[4],h=n[7],p=n[2],c=n[5],v=n[8],m=s[0],g=s[3],f=s[6],x=s[1],_=s[4],y=s[7],A=s[2],T=s[5],E=s[8];return r[0]=o*m+a*x+u*A,r[3]=o*g+a*_+u*T,r[6]=o*f+a*y+u*E,r[1]=l*m+d*x+h*A,r[4]=l*g+d*_+h*T,r[7]=l*f+d*y+h*E,r[2]=p*m+c*x+v*A,r[5]=p*g+c*_+v*T,r[8]=p*f+c*y+v*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],u=e[6],l=e[7],d=e[8];return t*o*d-t*a*l-n*r*d+n*a*u+s*r*l-s*o*u}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],u=e[6],l=e[7],d=e[8],h=d*o-a*l,p=a*u-d*r,c=l*r-o*u,v=t*h+n*p+s*c;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/v;return e[0]=h*m,e[1]=(s*l-d*n)*m,e[2]=(a*n-s*o)*m,e[3]=p*m,e[4]=(d*t-s*u)*m,e[5]=(s*r-a*t)*m,e[6]=c*m,e[7]=(n*u-l*t)*m,e[8]=(o*t-n*r)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let u=Math.cos(r),l=Math.sin(r);return this.set(n*u,n*l,-n*(u*o+l*a)+o+e,-s*l,s*u,-s*(-l*o+u*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(iu.makeScale(e,t)),this}rotate(e){return this.premultiply(iu.makeRotation(-e)),this}translate(e,t){return this.premultiply(iu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},iu=new st;function Qu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function xa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Fp(){let i=xa("canvas");return i.style.display="block",i}var Md={};function vo(i){i in Md||(Md[i]=!0,console.warn(i))}function Up(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Sd=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Td=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function y1(){let i={enabled:!0,workingColorSpace:As,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===wt&&(s.r=Ts(s.r),s.g=Ts(s.g),s.b=Ts(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===wt&&(s.r=uo(s.r),s.g=uo(s.g),s.b=uo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wi?ga:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return vo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return vo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[As]:{primaries:e,whitePoint:n,transfer:ga,toXYZ:Sd,fromXYZ:Td,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:li},outputColorSpaceConfig:{drawingBufferColorSpace:li}},[li]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:Sd,fromXYZ:Td,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:li}}}),i}var mt=y1();function Ts(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function uo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var jr,Yl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{jr===void 0&&(jr=xa("canvas")),jr.width=e.width,jr.height=e.height;let s=jr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=jr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ts(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ts(t[n]/255)*255):t[n]=Ts(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_1=0,xo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_1++}),this.uuid=ji(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(su(s[o].image)):r.push(su(s[o]))}else r=su(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function su(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var b1=0,ru=new H,Xn=class i extends Es{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ki,s=Ki,r=Ct,o=Wt,a=mn,u=Ti,l=i.DEFAULT_ANISOTROPY,d=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:b1++}),this.uuid=ji(),this.name="",this.source=new xo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=u,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ru).x}get height(){return this.source.getSize(ru).y}get depth(){return this.source.getSize(ru).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wn:e.x=e.x-Math.floor(e.x);break;case Ki:e.x=e.x<0?0:1;break;case Wl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wn:e.y=e.y-Math.floor(e.y);break;case Ki:e.y=e.y<0?0:1;break;case Wl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=Gu;Xn.DEFAULT_ANISOTROPY=1;var Dt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,u=e.elements,l=u[0],d=u[4],h=u[8],p=u[1],c=u[5],v=u[9],m=u[2],g=u[6],f=u[10];if(Math.abs(d-p)<.01&&Math.abs(h-m)<.01&&Math.abs(v-g)<.01){if(Math.abs(d+p)<.1&&Math.abs(h+m)<.1&&Math.abs(v+g)<.1&&Math.abs(l+c+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,y=(c+1)/2,A=(f+1)/2,T=(d+p)/4,E=(h+m)/4,b=(v+g)/4;return _>y&&_>A?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=T/n,r=E/n):y>A?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=b/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=E/r,s=b/r),this.set(n,s,r,t),this}let x=Math.sqrt((g-v)*(g-v)+(h-m)*(h-m)+(p-d)*(p-d));return Math.abs(x)<.001&&(x=1),this.x=(g-v)/x,this.y=(h-m)/x,this.z=(p-d)/x,this.w=Math.acos((l+c+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$l=class extends Es{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ct,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Xn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Ct,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new xo(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rt=class extends $l{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ya=class extends Xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=qn,this.minFilter=qn,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var yo=class extends Xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=qn,this.minFilter=qn,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var es=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=zi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,zi):zi.fromBufferAttribute(r,o),zi.applyMatrix4(e.matrixWorld),this.expandByPoint(zi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yl.copy(n.boundingBox)),yl.applyMatrix4(e.matrixWorld),this.union(yl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zi),zi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(sa),_l.subVectors(this.max,sa),Qr.subVectors(e.a,sa),eo.subVectors(e.b,sa),to.subVectors(e.c,sa),Ys.subVectors(eo,Qr),$s.subVectors(to,eo),hr.subVectors(Qr,to);let t=[0,-Ys.z,Ys.y,0,-$s.z,$s.y,0,-hr.z,hr.y,Ys.z,0,-Ys.x,$s.z,0,-$s.x,hr.z,0,-hr.x,-Ys.y,Ys.x,0,-$s.y,$s.x,0,-hr.y,hr.x,0];return!ou(t,Qr,eo,to,_l)||(t=[1,0,0,0,1,0,0,0,1],!ou(t,Qr,eo,to,_l))?!1:(bl.crossVectors(Ys,$s),t=[bl.x,bl.y,bl.z],ou(t,Qr,eo,to,_l))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_s[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_s[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_s[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_s[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_s[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_s[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_s[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_s[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_s),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_s=[new H,new H,new H,new H,new H,new H,new H,new H],zi=new H,yl=new es,Qr=new H,eo=new H,to=new H,Ys=new H,$s=new H,hr=new H,sa=new H,_l=new H,bl=new H,ur=new H;function ou(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ur.fromArray(i,r);let a=s.x*Math.abs(ur.x)+s.y*Math.abs(ur.y)+s.z*Math.abs(ur.z),u=e.dot(ur),l=t.dot(ur),d=n.dot(ur);if(Math.max(-Math.max(u,l,d),Math.min(u,l,d))>a)return!1}return!0}var w1=new es,ra=new H,au=new H,Cs=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):w1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ra.subVectors(e,this.center);let t=ra.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ra,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(au.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ra.copy(e.center).add(au)),this.expandByPoint(ra.copy(e.center).sub(au))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},bs=new H,lu=new H,wl=new H,Zs=new H,cu=new H,Ml=new H,hu=new H,_o=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bs.copy(this.origin).addScaledVector(this.direction,t),bs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){lu.copy(e).add(t).multiplyScalar(.5),wl.copy(t).sub(e).normalize(),Zs.copy(this.origin).sub(lu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(wl),a=Zs.dot(this.direction),u=-Zs.dot(wl),l=Zs.lengthSq(),d=Math.abs(1-o*o),h,p,c,v;if(d>0)if(h=o*u-a,p=o*a-u,v=r*d,h>=0)if(p>=-v)if(p<=v){let m=1/d;h*=m,p*=m,c=h*(h+o*p+2*a)+p*(o*h+p+2*u)+l}else p=r,h=Math.max(0,-(o*p+a)),c=-h*h+p*(p+2*u)+l;else p=-r,h=Math.max(0,-(o*p+a)),c=-h*h+p*(p+2*u)+l;else p<=-v?(h=Math.max(0,-(-o*r+a)),p=h>0?-r:Math.min(Math.max(-r,-u),r),c=-h*h+p*(p+2*u)+l):p<=v?(h=0,p=Math.min(Math.max(-r,-u),r),c=p*(p+2*u)+l):(h=Math.max(0,-(o*r+a)),p=h>0?r:Math.min(Math.max(-r,-u),r),c=-h*h+p*(p+2*u)+l);else p=o>0?-r:r,h=Math.max(0,-(o*p+a)),c=-h*h+p*(p+2*u)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(lu).addScaledVector(wl,p),c}intersectSphere(e,t){bs.subVectors(e.center,this.origin);let n=bs.dot(this.direction),s=bs.dot(bs)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,u=n+o;return u<0?null:a<0?this.at(u,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,u,l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,p=this.origin;return l>=0?(n=(e.min.x-p.x)*l,s=(e.max.x-p.x)*l):(n=(e.max.x-p.x)*l,s=(e.min.x-p.x)*l),d>=0?(r=(e.min.y-p.y)*d,o=(e.max.y-p.y)*d):(r=(e.max.y-p.y)*d,o=(e.min.y-p.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-p.z)*h,u=(e.max.z-p.z)*h):(a=(e.max.z-p.z)*h,u=(e.min.z-p.z)*h),n>u||a>s)||((a>n||n!==n)&&(n=a),(u<s||s!==s)&&(s=u),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,bs)!==null}intersectTriangle(e,t,n,s,r){cu.subVectors(t,e),Ml.subVectors(n,e),hu.crossVectors(cu,Ml);let o=this.direction.dot(hu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Zs.subVectors(this.origin,e);let u=a*this.direction.dot(Ml.crossVectors(Zs,Ml));if(u<0)return null;let l=a*this.direction.dot(cu.cross(Zs));if(l<0||u+l>o)return null;let d=-a*Zs.dot(hu);return d<0?null:this.at(d/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},dt=class i{constructor(e,t,n,s,r,o,a,u,l,d,h,p,c,v,m,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,u,l,d,h,p,c,v,m,g)}set(e,t,n,s,r,o,a,u,l,d,h,p,c,v,m,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=u,f[2]=l,f[6]=d,f[10]=h,f[14]=p,f[3]=c,f[7]=v,f[11]=m,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/no.setFromMatrixColumn(e,0).length(),r=1/no.setFromMatrixColumn(e,1).length(),o=1/no.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),u=Math.cos(s),l=Math.sin(s),d=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let p=o*d,c=o*h,v=a*d,m=a*h;t[0]=u*d,t[4]=-u*h,t[8]=l,t[1]=c+v*l,t[5]=p-m*l,t[9]=-a*u,t[2]=m-p*l,t[6]=v+c*l,t[10]=o*u}else if(e.order==="YXZ"){let p=u*d,c=u*h,v=l*d,m=l*h;t[0]=p+m*a,t[4]=v*a-c,t[8]=o*l,t[1]=o*h,t[5]=o*d,t[9]=-a,t[2]=c*a-v,t[6]=m+p*a,t[10]=o*u}else if(e.order==="ZXY"){let p=u*d,c=u*h,v=l*d,m=l*h;t[0]=p-m*a,t[4]=-o*h,t[8]=v+c*a,t[1]=c+v*a,t[5]=o*d,t[9]=m-p*a,t[2]=-o*l,t[6]=a,t[10]=o*u}else if(e.order==="ZYX"){let p=o*d,c=o*h,v=a*d,m=a*h;t[0]=u*d,t[4]=v*l-c,t[8]=p*l+m,t[1]=u*h,t[5]=m*l+p,t[9]=c*l-v,t[2]=-l,t[6]=a*u,t[10]=o*u}else if(e.order==="YZX"){let p=o*u,c=o*l,v=a*u,m=a*l;t[0]=u*d,t[4]=m-p*h,t[8]=v*h+c,t[1]=h,t[5]=o*d,t[9]=-a*d,t[2]=-l*d,t[6]=c*h+v,t[10]=p-m*h}else if(e.order==="XZY"){let p=o*u,c=o*l,v=a*u,m=a*l;t[0]=u*d,t[4]=-h,t[8]=l*d,t[1]=p*h+m,t[5]=o*d,t[9]=c*h-v,t[2]=v*h-c,t[6]=a*d,t[10]=m*h+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(M1,e,S1)}lookAt(e,t,n){let s=this.elements;return oi.subVectors(e,t),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Js.crossVectors(n,oi),Js.lengthSq()===0&&(Math.abs(n.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Js.crossVectors(n,oi)),Js.normalize(),Sl.crossVectors(oi,Js),s[0]=Js.x,s[4]=Sl.x,s[8]=oi.x,s[1]=Js.y,s[5]=Sl.y,s[9]=oi.y,s[2]=Js.z,s[6]=Sl.z,s[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],u=n[8],l=n[12],d=n[1],h=n[5],p=n[9],c=n[13],v=n[2],m=n[6],g=n[10],f=n[14],x=n[3],_=n[7],y=n[11],A=n[15],T=s[0],E=s[4],b=s[8],S=s[12],w=s[1],R=s[5],D=s[9],B=s[13],U=s[2],G=s[6],k=s[10],Y=s[14],V=s[3],$=s[7],ee=s[11],K=s[15];return r[0]=o*T+a*w+u*U+l*V,r[4]=o*E+a*R+u*G+l*$,r[8]=o*b+a*D+u*k+l*ee,r[12]=o*S+a*B+u*Y+l*K,r[1]=d*T+h*w+p*U+c*V,r[5]=d*E+h*R+p*G+c*$,r[9]=d*b+h*D+p*k+c*ee,r[13]=d*S+h*B+p*Y+c*K,r[2]=v*T+m*w+g*U+f*V,r[6]=v*E+m*R+g*G+f*$,r[10]=v*b+m*D+g*k+f*ee,r[14]=v*S+m*B+g*Y+f*K,r[3]=x*T+_*w+y*U+A*V,r[7]=x*E+_*R+y*G+A*$,r[11]=x*b+_*D+y*k+A*ee,r[15]=x*S+_*B+y*Y+A*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],u=e[9],l=e[13],d=e[2],h=e[6],p=e[10],c=e[14],v=e[3],m=e[7],g=e[11],f=e[15];return v*(+r*u*h-s*l*h-r*a*p+n*l*p+s*a*c-n*u*c)+m*(+t*u*c-t*l*p+r*o*p-s*o*c+s*l*d-r*u*d)+g*(+t*l*h-t*a*c-r*o*h+n*o*c+r*a*d-n*l*d)+f*(-s*a*d-t*u*h+t*a*p+s*o*h-n*o*p+n*u*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],u=e[6],l=e[7],d=e[8],h=e[9],p=e[10],c=e[11],v=e[12],m=e[13],g=e[14],f=e[15],x=h*g*l-m*p*l+m*u*c-a*g*c-h*u*f+a*p*f,_=v*p*l-d*g*l-v*u*c+o*g*c+d*u*f-o*p*f,y=d*m*l-v*h*l+v*a*c-o*m*c-d*a*f+o*h*f,A=v*h*u-d*m*u-v*a*p+o*m*p+d*a*g-o*h*g,T=t*x+n*_+s*y+r*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/T;return e[0]=x*E,e[1]=(m*p*r-h*g*r-m*s*c+n*g*c+h*s*f-n*p*f)*E,e[2]=(a*g*r-m*u*r+m*s*l-n*g*l-a*s*f+n*u*f)*E,e[3]=(h*u*r-a*p*r-h*s*l+n*p*l+a*s*c-n*u*c)*E,e[4]=_*E,e[5]=(d*g*r-v*p*r+v*s*c-t*g*c-d*s*f+t*p*f)*E,e[6]=(v*u*r-o*g*r-v*s*l+t*g*l+o*s*f-t*u*f)*E,e[7]=(o*p*r-d*u*r+d*s*l-t*p*l-o*s*c+t*u*c)*E,e[8]=y*E,e[9]=(v*h*r-d*m*r-v*n*c+t*m*c+d*n*f-t*h*f)*E,e[10]=(o*m*r-v*a*r+v*n*l-t*m*l-o*n*f+t*a*f)*E,e[11]=(d*a*r-o*h*r-d*n*l+t*h*l+o*n*c-t*a*c)*E,e[12]=A*E,e[13]=(d*m*s-v*h*s+v*n*p-t*m*p-d*n*g+t*h*g)*E,e[14]=(v*a*s-o*m*s-v*n*u+t*m*u+o*n*g-t*a*g)*E,e[15]=(o*h*s-d*a*s+d*n*u-t*h*u-o*n*p+t*a*p)*E,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,u=e.z,l=r*o,d=r*a;return this.set(l*o+n,l*a-s*u,l*u+s*a,0,l*a+s*u,d*a+n,d*u-s*o,0,l*u-s*a,d*u+s*o,r*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,u=t._w,l=r+r,d=o+o,h=a+a,p=r*l,c=r*d,v=r*h,m=o*d,g=o*h,f=a*h,x=u*l,_=u*d,y=u*h,A=n.x,T=n.y,E=n.z;return s[0]=(1-(m+f))*A,s[1]=(c+y)*A,s[2]=(v-_)*A,s[3]=0,s[4]=(c-y)*T,s[5]=(1-(p+f))*T,s[6]=(g+x)*T,s[7]=0,s[8]=(v+_)*E,s[9]=(g-x)*E,s[10]=(1-(p+m))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=no.set(s[0],s[1],s[2]).length(),o=no.set(s[4],s[5],s[6]).length(),a=no.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ki.copy(this);let l=1/r,d=1/o,h=1/a;return ki.elements[0]*=l,ki.elements[1]*=l,ki.elements[2]*=l,ki.elements[4]*=d,ki.elements[5]*=d,ki.elements[6]*=d,ki.elements[8]*=h,ki.elements[9]*=h,ki.elements[10]*=h,t.setFromRotationMatrix(ki),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Vi,u=!1){let l=this.elements,d=2*r/(t-e),h=2*r/(n-s),p=(t+e)/(t-e),c=(n+s)/(n-s),v,m;if(u)v=r/(o-r),m=o*r/(o-r);else if(a===Vi)v=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===va)v=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=d,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=h,l[9]=c,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Vi,u=!1){let l=this.elements,d=2/(t-e),h=2/(n-s),p=-(t+e)/(t-e),c=-(n+s)/(n-s),v,m;if(u)v=1/(o-r),m=o/(o-r);else if(a===Vi)v=-2/(o-r),m=-(o+r)/(o-r);else if(a===va)v=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=d,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=h,l[9]=0,l[13]=c,l[2]=0,l[6]=0,l[10]=v,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},no=new H,ki=new dt,M1=new H(0,0,0),S1=new H(1,1,1),Js=new H,Sl=new H,oi=new H,Ad=new dt,Ed=new Un,pn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],u=s[1],l=s[5],d=s[9],h=s[2],p=s[6],c=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,c),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,c),this._z=Math.atan2(u,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,c),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(u,r));break;case"ZYX":this._y=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,c),this._z=Math.atan2(u,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ht(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,c));break;case"XZY":this._z=Math.asin(-ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,c),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ad.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ad,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ed.setFromEuler(this),this.setFromQuaternion(Ed,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pn.DEFAULT_ORDER="XYZ";var bo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},T1=0,Cd=new H,io=new Un,ws=new dt,Tl=new H,oa=new H,A1=new H,E1=new Un,Rd=new H(1,0,0),Pd=new H(0,1,0),Ld=new H(0,0,1),Id={type:"added"},C1={type:"removed"},so={type:"childadded",child:null},uu={type:"childremoved",child:null},$t=class i extends Es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:T1++}),this.uuid=ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new pn,n=new Un,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new dt},normalMatrix:{value:new st}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return io.setFromAxisAngle(e,t),this.quaternion.multiply(io),this}rotateOnWorldAxis(e,t){return io.setFromAxisAngle(e,t),this.quaternion.premultiply(io),this}rotateX(e){return this.rotateOnAxis(Rd,e)}rotateY(e){return this.rotateOnAxis(Pd,e)}rotateZ(e){return this.rotateOnAxis(Ld,e)}translateOnAxis(e,t){return Cd.copy(e).applyQuaternion(this.quaternion),this.position.add(Cd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rd,e)}translateY(e){return this.translateOnAxis(Pd,e)}translateZ(e){return this.translateOnAxis(Ld,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ws.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Tl.copy(e):Tl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),oa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ws.lookAt(oa,Tl,this.up):ws.lookAt(Tl,oa,this.up),this.quaternion.setFromRotationMatrix(ws),s&&(ws.extractRotation(s.matrixWorld),io.setFromRotationMatrix(ws),this.quaternion.premultiply(io.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Id),so.child=e,this.dispatchEvent(so),so.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(C1),uu.child=e,this.dispatchEvent(uu),uu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ws.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ws.multiply(e.parent.matrixWorld)),e.applyMatrix4(ws),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Id),so.child=e,this.dispatchEvent(so),so.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,e,A1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,E1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,u){return a[u.uuid]===void 0&&(a[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let u=a.shapes;if(Array.isArray(u))for(let l=0,d=u.length;l<d;l++){let h=u[l];r(e.shapes,h)}else r(e.shapes,u)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let u=0,l=this.material.length;u<l;u++)a.push(r(e.materials,this.material[u]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let u=this.animations[a];s.animations.push(r(e.animations,u))}}if(t){let a=o(e.geometries),u=o(e.materials),l=o(e.textures),d=o(e.images),h=o(e.shapes),p=o(e.skeletons),c=o(e.animations),v=o(e.nodes);a.length>0&&(n.geometries=a),u.length>0&&(n.materials=u),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),p.length>0&&(n.skeletons=p),c.length>0&&(n.animations=c),v.length>0&&(n.nodes=v)}return n.object=s,n;function o(a){let u=[];for(let l in a){let d=a[l];delete d.metadata,u.push(d)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};$t.DEFAULT_UP=new H(0,1,0);$t.DEFAULT_MATRIX_AUTO_UPDATE=!0;$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Oi=new H,Ms=new H,fu=new H,Ss=new H,ro=new H,oo=new H,Dd=new H,du=new H,pu=new H,mu=new H,gu=new Dt,vu=new Dt,xu=new Dt,Qs=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Oi.subVectors(e,t),s.cross(Oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Oi.subVectors(s,t),Ms.subVectors(n,t),fu.subVectors(e,t);let o=Oi.dot(Oi),a=Oi.dot(Ms),u=Oi.dot(fu),l=Ms.dot(Ms),d=Ms.dot(fu),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let p=1/h,c=(l*u-a*d)*p,v=(o*d-a*u)*p;return r.set(1-c-v,v,c)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ss)===null?!1:Ss.x>=0&&Ss.y>=0&&Ss.x+Ss.y<=1}static getInterpolation(e,t,n,s,r,o,a,u){return this.getBarycoord(e,t,n,s,Ss)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(r,Ss.x),u.addScaledVector(o,Ss.y),u.addScaledVector(a,Ss.z),u)}static getInterpolatedAttribute(e,t,n,s,r,o){return gu.setScalar(0),vu.setScalar(0),xu.setScalar(0),gu.fromBufferAttribute(e,t),vu.fromBufferAttribute(e,n),xu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(gu,r.x),o.addScaledVector(vu,r.y),o.addScaledVector(xu,r.z),o}static isFrontFacing(e,t,n,s){return Oi.subVectors(n,t),Ms.subVectors(e,t),Oi.cross(Ms).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Oi.subVectors(this.c,this.b),Ms.subVectors(this.a,this.b),Oi.cross(Ms).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;ro.subVectors(s,n),oo.subVectors(r,n),du.subVectors(e,n);let u=ro.dot(du),l=oo.dot(du);if(u<=0&&l<=0)return t.copy(n);pu.subVectors(e,s);let d=ro.dot(pu),h=oo.dot(pu);if(d>=0&&h<=d)return t.copy(s);let p=u*h-d*l;if(p<=0&&u>=0&&d<=0)return o=u/(u-d),t.copy(n).addScaledVector(ro,o);mu.subVectors(e,r);let c=ro.dot(mu),v=oo.dot(mu);if(v>=0&&c<=v)return t.copy(r);let m=c*l-u*v;if(m<=0&&l>=0&&v<=0)return a=l/(l-v),t.copy(n).addScaledVector(oo,a);let g=d*v-c*h;if(g<=0&&h-d>=0&&c-v>=0)return Dd.subVectors(r,s),a=(h-d)/(h-d+(c-v)),t.copy(s).addScaledVector(Dd,a);let f=1/(g+m+p);return o=m*f,a=p*f,t.copy(n).addScaledVector(ro,o).addScaledVector(oo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ks={h:0,s:0,l:0},Al={h:0,s:0,l:0};function yu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ft=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=li){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=mt.workingColorSpace){if(e=ju(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=yu(o,r,e+1/3),this.g=yu(o,r,e),this.b=yu(o,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=li){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=li){let n=zp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ts(e.r),this.g=Ts(e.g),this.b=Ts(e.b),this}copyLinearToSRGB(e){return this.r=uo(e.r),this.g=uo(e.g),this.b=uo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=li){return mt.workingToColorSpace(En.copy(this),e),Math.round(ht(En.r*255,0,255))*65536+Math.round(ht(En.g*255,0,255))*256+Math.round(ht(En.b*255,0,255))}getHexString(e=li){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(En.copy(this),t);let n=En.r,s=En.g,r=En.b,o=Math.max(n,s,r),a=Math.min(n,s,r),u,l,d=(a+o)/2;if(a===o)u=0,l=0;else{let h=o-a;switch(l=d<=.5?h/(o+a):h/(2-o-a),o){case n:u=(s-r)/h+(s<r?6:0);break;case s:u=(r-n)/h+2;break;case r:u=(n-s)/h+4;break}u/=6}return e.h=u,e.s=l,e.l=d,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=li){mt.workingToColorSpace(En.copy(this),e);let t=En.r,n=En.g,s=En.b;return e!==li?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ks),this.setHSL(Ks.h+e,Ks.s+t,Ks.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ks),e.getHSL(Al);let n=fa(Ks.h,Al.h,t),s=fa(Ks.s,Al.s,t),r=fa(Ks.l,Al.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new ft;ft.NAMES=zp;var R1=0,tr=class extends Es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:R1++}),this.uuid=ji(),this.name="",this.type="Material",this.blending=mr,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=po,this.blendDst=Qi,this.blendEquation=er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ru,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pr,this.stencilZFail=pr,this.stencilZPass=pr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==mr&&(n.blending=this.blending),this.side!==Gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==po&&(n.blendSrc=this.blendSrc),this.blendDst!==Qi&&(n.blendDst=this.blendDst),this.blendEquation!==er&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==gr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ru&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==pr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==pr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==pr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let u=r[a];delete u.metadata,o.push(u)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},_a=class extends tr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=Vu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Qt=new H,El=new De,P1=0,zt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:P1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Xl,this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)El.fromBufferAttribute(this,t),El.applyMatrix3(e),this.setXY(t,El.x,El.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Bi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Bi(t,this.array)),t}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Bi(t,this.array)),t}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Bi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Bi(t,this.array)),t}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),s=bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),s=bt(s,this.array),r=bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Xl&&(e.usage=this.usage),e}};var ba=class extends zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var wa=class extends zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ne=class extends zt{constructor(e,t,n){super(new Float32Array(e),t,n)}},L1=0,Mi=new dt,_u=new $t,ao=new H,ai=new es,aa=new es,dn=new H,it=class i extends Es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:L1++}),this.uuid=ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qu(e)?wa:ba)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mi.makeRotationFromQuaternion(e),this.applyMatrix4(Mi),this}rotateX(e){return Mi.makeRotationX(e),this.applyMatrix4(Mi),this}rotateY(e){return Mi.makeRotationY(e),this.applyMatrix4(Mi),this}rotateZ(e){return Mi.makeRotationZ(e),this.applyMatrix4(Mi),this}translate(e,t,n){return Mi.makeTranslation(e,t,n),this.applyMatrix4(Mi),this}scale(e,t,n){return Mi.makeScale(e,t,n),this.applyMatrix4(Mi),this}lookAt(e){return _u.lookAt(e),_u.updateMatrix(),this.applyMatrix4(_u.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ao).negate(),this.translate(ao.x,ao.y,ao.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ne(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new es);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(ai.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];aa.setFromBufferAttribute(a),this.morphTargetsRelative?(dn.addVectors(ai.min,aa.min),ai.expandByPoint(dn),dn.addVectors(ai.max,aa.max),ai.expandByPoint(dn)):(ai.expandByPoint(aa.min),ai.expandByPoint(aa.max))}ai.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)dn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(dn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],u=this.morphTargetsRelative;for(let l=0,d=a.count;l<d;l++)dn.fromBufferAttribute(a,l),u&&(ao.fromBufferAttribute(e,l),dn.add(ao)),s=Math.max(s,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new zt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],u=[];for(let b=0;b<n.count;b++)a[b]=new H,u[b]=new H;let l=new H,d=new H,h=new H,p=new De,c=new De,v=new De,m=new H,g=new H;function f(b,S,w){l.fromBufferAttribute(n,b),d.fromBufferAttribute(n,S),h.fromBufferAttribute(n,w),p.fromBufferAttribute(r,b),c.fromBufferAttribute(r,S),v.fromBufferAttribute(r,w),d.sub(l),h.sub(l),c.sub(p),v.sub(p);let R=1/(c.x*v.y-v.x*c.y);isFinite(R)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(h,-c.y).multiplyScalar(R),g.copy(h).multiplyScalar(c.x).addScaledVector(d,-v.x).multiplyScalar(R),a[b].add(m),a[S].add(m),a[w].add(m),u[b].add(g),u[S].add(g),u[w].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let b=0,S=x.length;b<S;++b){let w=x[b],R=w.start,D=w.count;for(let B=R,U=R+D;B<U;B+=3)f(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let _=new H,y=new H,A=new H,T=new H;function E(b){A.fromBufferAttribute(s,b),T.copy(A);let S=a[b];_.copy(S),_.sub(A.multiplyScalar(A.dot(S))).normalize(),y.crossVectors(T,S);let R=y.dot(u[b])<0?-1:1;o.setXYZW(b,_.x,_.y,_.z,R)}for(let b=0,S=x.length;b<S;++b){let w=x[b],R=w.start,D=w.count;for(let B=R,U=R+D;B<U;B+=3)E(e.getX(B+0)),E(e.getX(B+1)),E(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,c=n.count;p<c;p++)n.setXYZ(p,0,0,0);let s=new H,r=new H,o=new H,a=new H,u=new H,l=new H,d=new H,h=new H;if(e)for(let p=0,c=e.count;p<c;p+=3){let v=e.getX(p+0),m=e.getX(p+1),g=e.getX(p+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,m),o.fromBufferAttribute(t,g),d.subVectors(o,r),h.subVectors(s,r),d.cross(h),a.fromBufferAttribute(n,v),u.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),a.add(d),u.add(d),l.add(d),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(m,u.x,u.y,u.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let p=0,c=t.count;p<c;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),d.subVectors(o,r),h.subVectors(s,r),d.cross(h),n.setXYZ(p+0,d.x,d.y,d.z),n.setXYZ(p+1,d.x,d.y,d.z),n.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)dn.fromBufferAttribute(e,t),dn.normalize(),e.setXYZ(t,dn.x,dn.y,dn.z)}toNonIndexed(){function e(a,u){let l=a.array,d=a.itemSize,h=a.normalized,p=new l.constructor(u.length*d),c=0,v=0;for(let m=0,g=u.length;m<g;m++){a.isInterleavedBufferAttribute?c=u[m]*a.data.stride+a.offset:c=u[m]*d;for(let f=0;f<d;f++)p[v++]=l[c++]}return new zt(p,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let u=s[a],l=e(u,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let u=[],l=r[a];for(let d=0,h=l.length;d<h;d++){let p=l[d],c=e(p,n);u.push(c)}t.morphAttributes[a]=u}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,u=o.length;a<u;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let u=this.parameters;for(let l in u)u[l]!==void 0&&(e[l]=u[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let u in n){let l=n[u];e.data.attributes[u]=l.toJSON(e.data)}let s={},r=!1;for(let u in this.morphAttributes){let l=this.morphAttributes[u],d=[];for(let h=0,p=l.length;h<p;h++){let c=l[h];d.push(c.toJSON(e.data))}d.length>0&&(s[u]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let d=s[l];this.setAttribute(l,d.clone(t))}let r=e.morphAttributes;for(let l in r){let d=[],h=r[l];for(let p=0,c=h.length;p<c;p++)d.push(h[p].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,d=o.length;l<d;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nd=new dt,fr=new _o,Cl=new Cs,Fd=new H,Rl=new H,Pl=new H,Ll=new H,bu=new H,Il=new H,Ud=new H,Dl=new H,Fe=class extends $t{constructor(e=new it,t=new _a){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Il.set(0,0,0);for(let u=0,l=r.length;u<l;u++){let d=a[u],h=r[u];d!==0&&(bu.fromBufferAttribute(h,e),o?Il.addScaledVector(bu,d):Il.addScaledVector(bu.sub(t),d))}t.add(Il)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cl.copy(n.boundingSphere),Cl.applyMatrix4(r),fr.copy(e.ray).recast(e.near),!(Cl.containsPoint(fr.origin)===!1&&(fr.intersectSphere(Cl,Fd)===null||fr.origin.distanceToSquared(Fd)>(e.far-e.near)**2))&&(Nd.copy(r).invert(),fr.copy(e.ray).applyMatrix4(Nd),!(n.boundingBox!==null&&fr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,u=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,p=r.groups,c=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,m=p.length;v<m;v++){let g=p[v],f=o[g.materialIndex],x=Math.max(g.start,c.start),_=Math.min(a.count,Math.min(g.start+g.count,c.start+c.count));for(let y=x,A=_;y<A;y+=3){let T=a.getX(y),E=a.getX(y+1),b=a.getX(y+2);s=Nl(this,f,e,n,l,d,h,T,E,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let v=Math.max(0,c.start),m=Math.min(a.count,c.start+c.count);for(let g=v,f=m;g<f;g+=3){let x=a.getX(g),_=a.getX(g+1),y=a.getX(g+2);s=Nl(this,o,e,n,l,d,h,x,_,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(u!==void 0)if(Array.isArray(o))for(let v=0,m=p.length;v<m;v++){let g=p[v],f=o[g.materialIndex],x=Math.max(g.start,c.start),_=Math.min(u.count,Math.min(g.start+g.count,c.start+c.count));for(let y=x,A=_;y<A;y+=3){let T=y,E=y+1,b=y+2;s=Nl(this,f,e,n,l,d,h,T,E,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let v=Math.max(0,c.start),m=Math.min(u.count,c.start+c.count);for(let g=v,f=m;g<f;g+=3){let x=g,_=g+1,y=g+2;s=Nl(this,o,e,n,l,d,h,x,_,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function I1(i,e,t,n,s,r,o,a){let u;if(e.side===on?u=n.intersectTriangle(o,r,s,!0,a):u=n.intersectTriangle(s,r,o,e.side===Gi,a),u===null)return null;Dl.copy(a),Dl.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Dl);return l<t.near||l>t.far?null:{distance:l,point:Dl.clone(),object:i}}function Nl(i,e,t,n,s,r,o,a,u,l){i.getVertexPosition(a,Rl),i.getVertexPosition(u,Pl),i.getVertexPosition(l,Ll);let d=I1(i,e,t,n,Rl,Pl,Ll,Ud);if(d){let h=new H;Qs.getBarycoord(Ud,Rl,Pl,Ll,h),s&&(d.uv=Qs.getInterpolatedAttribute(s,a,u,l,h,new De)),r&&(d.uv1=Qs.getInterpolatedAttribute(r,a,u,l,h,new De)),o&&(d.normal=Qs.getInterpolatedAttribute(o,a,u,l,h,new H),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let p={a,b:u,c:l,normal:new H,materialIndex:0};Qs.getNormal(Rl,Pl,Ll,p.normal),d.face=p,d.barycoord=h}return d}var ts=class i extends it{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let u=[],l=[],d=[],h=[],p=0,c=0;v("z","y","x",-1,-1,n,t,e,o,r,0),v("z","y","x",1,-1,n,t,-e,o,r,1),v("x","z","y",1,1,e,n,t,s,o,2),v("x","z","y",1,-1,e,n,-t,s,o,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(u),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(d,3)),this.setAttribute("uv",new Ne(h,2));function v(m,g,f,x,_,y,A,T,E,b,S){let w=y/E,R=A/b,D=y/2,B=A/2,U=T/2,G=E+1,k=b+1,Y=0,V=0,$=new H;for(let ee=0;ee<k;ee++){let K=ee*R-B;for(let te=0;te<G;te++){let oe=te*w-D;$[m]=oe*x,$[g]=K*_,$[f]=U,l.push($.x,$.y,$.z),$[m]=0,$[g]=0,$[f]=T>0?1:-1,d.push($.x,$.y,$.z),h.push(te/E),h.push(1-ee/b),Y+=1}}for(let ee=0;ee<b;ee++)for(let K=0;K<E;K++){let te=p+K+G*ee,oe=p+K+G*(ee+1),L=p+(K+1)+G*(ee+1),le=p+(K+1)+G*ee;u.push(te,oe,le),u.push(oe,L,le),V+=6}a.addGroup(c,V,S),c+=V,p+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ar(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Pn(i){let e={};for(let t=0;t<i.length;t++){let n=Ar(i[t]);for(let s in n)e[s]=n[s]}return e}function D1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ef(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var kp={clone:Ar,merge:Pn},N1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,F1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nt=class extends tr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=N1,this.fragmentShader=F1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ar(e.uniforms),this.uniformsGroups=D1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ma=class extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=Vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},js=new H,zd=new De,kd=new De,en=class extends Ma{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=go*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ua*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return go*2*Math.atan(Math.tan(ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){js.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(js.x,js.y).multiplyScalar(-e/js.z),js.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(js.x,js.y).multiplyScalar(-e/js.z)}getViewSize(e,t){return this.getViewBounds(e,zd,kd),t.subVectors(kd,zd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ua*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let u=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/u,t-=o.offsetY*n/l,s*=o.width/u,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},lo=-90,co=1,Zl=class extends $t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(lo,co,e,t);s.layers=this.layers,this.add(s);let r=new en(lo,co,e,t);r.layers=this.layers,this.add(r);let o=new en(lo,co,e,t);o.layers=this.layers,this.add(o);let a=new en(lo,co,e,t);a.layers=this.layers,this.add(a);let u=new en(lo,co,e,t);u.layers=this.layers,this.add(u);let l=new en(lo,co,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,u]=t;for(let l of t)this.remove(l);if(e===Vi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===va)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,u,l,d]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),c=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,u),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,s),e.render(t,d),e.setRenderTarget(h,p,c),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Sa=class extends Xn{constructor(e=[],t=Sr,n,s,r,o,a,u,l,d){super(e,t,n,s,r,o,a,u,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Jl=class extends Rt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Sa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ts(5,5,5),r=new Nt({name:"CubemapFromEquirect",uniforms:Ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:Ps});r.uniforms.tEquirect.value=t;let o=new Fe(s,r),a=t.minFilter;return t.minFilter===Wt&&(t.minFilter=Ct),new Zl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},at=class extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}},U1={type:"move"},wo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new at,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new at,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new at,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,u=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let m of e.hand.values()){let g=t.getJointPose(m,n),f=this._getHandJoint(l,m);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],p=d.position.distanceTo(h.position),c=.02,v=.005;l.inputState.pinching&&p>c+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=c-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(u.matrix.fromArray(r.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,r.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(r.linearVelocity)):u.hasLinearVelocity=!1,r.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(r.angularVelocity)):u.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(U1)))}return a!==null&&(a.visible=s!==null),u!==null&&(u.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new at;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Cn=class extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Kl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Xl,this.updateRanges=[],this.version=0,this.uuid=ji()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ji()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ji()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Fn=new H,Ta=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix4(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyNormalMatrix(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.transformDirection(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Bi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Bi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Bi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Bi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Bi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),s=bt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),s=bt(s,this.array),r=bt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new zt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Si=class extends Xn{constructor(e=null,t=1,n=1,s,r,o,a,u,l=qn,d=qn,h,p){super(null,o,a,u,l,d,s,r,h,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yn=class extends zt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ho=new dt,Od=new dt,Fl=[],Bd=new es,z1=new dt,la=new Fe,ca=new Cs,ci=class extends Fe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,z1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new es),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ho),Bd.copy(e.boundingBox).applyMatrix4(ho),this.boundingBox.union(Bd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ho),ca.copy(e.boundingSphere).applyMatrix4(ho),this.boundingSphere.union(ca)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(la.geometry=this.geometry,la.material=this.material,la.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ca.copy(this.boundingSphere),ca.applyMatrix4(n),e.ray.intersectsSphere(ca)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ho),Od.multiplyMatrices(n,ho),la.matrixWorld=Od,la.raycast(e,Fl);for(let o=0,a=Fl.length;o<a;o++){let u=Fl[o];u.instanceId=r,u.object=this,t.push(u)}Fl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Yn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Si(new Float32Array(s*this.count),s,this.count,Ro,fi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,u=s*e;r[u]=a,r.set(n,u+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},wu=new H,k1=new H,O1=new st,Ji=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=wu.subVectors(n,t).cross(k1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(wu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||O1.getNormalMatrix(e),s=this.coplanarPoint(wu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},dr=new Cs,B1=new De(.5,.5),Ul=new H,Aa=class{constructor(e=new Ji,t=new Ji,n=new Ji,s=new Ji,r=new Ji,o=new Ji){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Vi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],u=r[2],l=r[3],d=r[4],h=r[5],p=r[6],c=r[7],v=r[8],m=r[9],g=r[10],f=r[11],x=r[12],_=r[13],y=r[14],A=r[15];if(s[0].setComponents(l-o,c-d,f-v,A-x).normalize(),s[1].setComponents(l+o,c+d,f+v,A+x).normalize(),s[2].setComponents(l+a,c+h,f+m,A+_).normalize(),s[3].setComponents(l-a,c-h,f-m,A-_).normalize(),n)s[4].setComponents(u,p,g,y).normalize(),s[5].setComponents(l-u,c-p,f-g,A-y).normalize();else if(s[4].setComponents(l-u,c-p,f-g,A-y).normalize(),t===Vi)s[5].setComponents(l+u,c+p,f+g,A+y).normalize();else if(t===va)s[5].setComponents(u,p,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),dr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),dr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(dr)}intersectsSprite(e){dr.center.set(0,0,0);let t=B1.distanceTo(e.center);return dr.radius=.7071067811865476+t,dr.applyMatrix4(e.matrixWorld),this.intersectsSphere(dr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ul.x=s.normal.x>0?e.max.x:e.min.x,Ul.y=s.normal.y>0?e.max.y:e.min.y,Ul.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ul)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var jl=class extends tr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vd=new dt,Pu=new _o,zl=new Cs,kl=new H,Ea=class extends $t{constructor(e=new it,t=new jl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zl.copy(n.boundingSphere),zl.applyMatrix4(s),zl.radius+=r,e.ray.intersectsSphere(zl)===!1)return;Vd.copy(s).invert(),Pu.copy(e.ray).applyMatrix4(Vd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),u=a*a,l=n.index,h=n.attributes.position;if(l!==null){let p=Math.max(0,o.start),c=Math.min(l.count,o.start+o.count);for(let v=p,m=c;v<m;v++){let g=l.getX(v);kl.fromBufferAttribute(h,g),Gd(kl,g,u,s,e,t,this)}}else{let p=Math.max(0,o.start),c=Math.min(h.count,o.start+o.count);for(let v=p,m=c;v<m;v++)kl.fromBufferAttribute(h,v),Gd(kl,v,u,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Gd(i,e,t,n,s,r,o){let a=Pu.distanceSqToPoint(i);if(a<t){let u=new H;Pu.closestPointToPoint(i,u),u.applyMatrix4(n);let l=s.ray.origin.distanceTo(u);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:u,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var vr=class extends Xn{constructor(e,t,n=os,s,r,o,a=qn,u=qn,l,d=mo,h=1){if(d!==mo&&d!==Co)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:h};super(p,s,r,o,a,u,d,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ca=class extends Xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Mo=class i extends it{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],u=[],l=new H,d=new De;o.push(0,0,0),a.push(0,0,1),u.push(.5,.5);for(let h=0,p=3;h<=t;h++,p+=3){let c=n+h/t*s;l.x=e*Math.cos(c),l.y=e*Math.sin(c),o.push(l.x,l.y,l.z),a.push(0,0,1),d.x=(o[p]/e+1)/2,d.y=(o[p+1]/e+1)/2,u.push(d.x,d.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ne(o,3)),this.setAttribute("normal",new Ne(a,3)),this.setAttribute("uv",new Ne(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},xr=class i extends it{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:u};let l=this;s=Math.floor(s),r=Math.floor(r);let d=[],h=[],p=[],c=[],v=0,m=[],g=n/2,f=0;x(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(d),this.setAttribute("position",new Ne(h,3)),this.setAttribute("normal",new Ne(p,3)),this.setAttribute("uv",new Ne(c,2));function x(){let y=new H,A=new H,T=0,E=(t-e)/n;for(let b=0;b<=r;b++){let S=[],w=b/r,R=w*(t-e)+e;for(let D=0;D<=s;D++){let B=D/s,U=B*u+a,G=Math.sin(U),k=Math.cos(U);A.x=R*G,A.y=-w*n+g,A.z=R*k,h.push(A.x,A.y,A.z),y.set(G,E,k).normalize(),p.push(y.x,y.y,y.z),c.push(B,1-w),S.push(v++)}m.push(S)}for(let b=0;b<s;b++)for(let S=0;S<r;S++){let w=m[S][b],R=m[S+1][b],D=m[S+1][b+1],B=m[S][b+1];(e>0||S!==0)&&(d.push(w,R,B),T+=3),(t>0||S!==r-1)&&(d.push(R,D,B),T+=3)}l.addGroup(f,T,0),f+=T}function _(y){let A=v,T=new De,E=new H,b=0,S=y===!0?e:t,w=y===!0?1:-1;for(let D=1;D<=s;D++)h.push(0,g*w,0),p.push(0,w,0),c.push(.5,.5),v++;let R=v;for(let D=0;D<=s;D++){let U=D/s*u+a,G=Math.cos(U),k=Math.sin(U);E.x=S*k,E.y=g*w,E.z=S*G,h.push(E.x,E.y,E.z),p.push(0,w,0),T.x=G*.5+.5,T.y=k*.5*w+.5,c.push(T.x,T.y),v++}for(let D=0;D<s;D++){let B=A+D,U=R+D;y===!0?d.push(U,U+1,B):d.push(U+1,U,B),b+=3}l.addGroup(f,b,y===!0?1:2),f+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ql=class i extends it{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),d(),this.setAttribute("position",new Ne(r,3)),this.setAttribute("normal",new Ne(r.slice(),3)),this.setAttribute("uv",new Ne(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let _=new H,y=new H,A=new H;for(let T=0;T<t.length;T+=3)c(t[T+0],_),c(t[T+1],y),c(t[T+2],A),u(_,y,A,x)}function u(x,_,y,A){let T=A+1,E=[];for(let b=0;b<=T;b++){E[b]=[];let S=x.clone().lerp(y,b/T),w=_.clone().lerp(y,b/T),R=T-b;for(let D=0;D<=R;D++)D===0&&b===T?E[b][D]=S:E[b][D]=S.clone().lerp(w,D/R)}for(let b=0;b<T;b++)for(let S=0;S<2*(T-b)-1;S++){let w=Math.floor(S/2);S%2===0?(p(E[b][w+1]),p(E[b+1][w]),p(E[b][w])):(p(E[b][w+1]),p(E[b+1][w+1]),p(E[b+1][w]))}}function l(x){let _=new H;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(x),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function d(){let x=new H;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];let y=g(x)/2/Math.PI+.5,A=f(x)/Math.PI+.5;o.push(y,1-A)}v(),h()}function h(){for(let x=0;x<o.length;x+=6){let _=o[x+0],y=o[x+2],A=o[x+4],T=Math.max(_,y,A),E=Math.min(_,y,A);T>.9&&E<.1&&(_<.2&&(o[x+0]+=1),y<.2&&(o[x+2]+=1),A<.2&&(o[x+4]+=1))}}function p(x){r.push(x.x,x.y,x.z)}function c(x,_){let y=x*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function v(){let x=new H,_=new H,y=new H,A=new H,T=new De,E=new De,b=new De;for(let S=0,w=0;S<r.length;S+=9,w+=6){x.set(r[S+0],r[S+1],r[S+2]),_.set(r[S+3],r[S+4],r[S+5]),y.set(r[S+6],r[S+7],r[S+8]),T.set(o[w+0],o[w+1]),E.set(o[w+2],o[w+3]),b.set(o[w+4],o[w+5]),A.copy(x).add(_).add(y).divideScalar(3);let R=g(A);m(T,w+0,x,R),m(E,w+2,_,R),m(b,w+4,y,R)}}function m(x,_,y,A){A<0&&x.x===1&&(o[_]=x.x-1),y.x===0&&y.z===0&&(o[_]=A/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function f(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var hi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,u=r-1,l;for(;a<=u;)if(s=Math.floor(a+(u-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)u=s-1;else{u=s;break}if(s=u,n[s]===o)return s/(r-1);let d=n[s],p=n[s+1]-d,c=(o-d)/p;return(s+c)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),u=t||(o.isVector2?new De:new H);return u.copy(a).sub(o).normalize(),u}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,s=[],r=[],o=[],a=new H,u=new dt;for(let c=0;c<=e;c++){let v=c/e;s[c]=this.getTangentAt(v,new H)}r[0]=new H,o[0]=new H;let l=Number.MAX_VALUE,d=Math.abs(s[0].x),h=Math.abs(s[0].y),p=Math.abs(s[0].z);d<=l&&(l=d,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let c=1;c<=e;c++){if(r[c]=r[c-1].clone(),o[c]=o[c-1].clone(),a.crossVectors(s[c-1],s[c]),a.length()>Number.EPSILON){a.normalize();let v=Math.acos(ht(s[c-1].dot(s[c]),-1,1));r[c].applyMatrix4(u.makeRotationAxis(a,v))}o[c].crossVectors(s[c],r[c])}if(t===!0){let c=Math.acos(ht(r[0].dot(r[e]),-1,1));c/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(c=-c);for(let v=1;v<=e;v++)r[v].applyMatrix4(u.makeRotationAxis(s[v],c*v)),o[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},So=class extends hi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=u}getPoint(e,t=new De){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,u=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),p=u-this.aX,c=l-this.aY;u=p*d-c*h+this.aX,l=p*h+c*d+this.aY}return n.set(u,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ec=class extends So{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function tf(){let i=0,e=0,t=0,n=0;function s(r,o,a,u){i=r,e=a,t=-3*r+3*o-2*a-u,n=2*r-2*o+a+u}return{initCatmullRom:function(r,o,a,u,l){s(o,a,l*(a-r),l*(u-o))},initNonuniformCatmullRom:function(r,o,a,u,l,d,h){let p=(o-r)/l-(a-r)/(l+d)+(a-o)/d,c=(a-o)/d-(u-o)/(d+h)+(u-a)/h;p*=d,c*=d,s(o,a,p,c)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Ol=new H,Mu=new tf,Su=new tf,Tu=new tf,ns=class extends hi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new H){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),u=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:u===0&&a===r-1&&(a=r-2,u=1);let l,d;this.closed||a>0?l=s[(a-1)%r]:(Ol.subVectors(s[0],s[1]).add(s[0]),l=Ol);let h=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?d=s[(a+2)%r]:(Ol.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Ol),this.curveType==="centripetal"||this.curveType==="chordal"){let c=this.curveType==="chordal"?.5:.25,v=Math.pow(l.distanceToSquared(h),c),m=Math.pow(h.distanceToSquared(p),c),g=Math.pow(p.distanceToSquared(d),c);m<1e-4&&(m=1),v<1e-4&&(v=m),g<1e-4&&(g=m),Mu.initNonuniformCatmullRom(l.x,h.x,p.x,d.x,v,m,g),Su.initNonuniformCatmullRom(l.y,h.y,p.y,d.y,v,m,g),Tu.initNonuniformCatmullRom(l.z,h.z,p.z,d.z,v,m,g)}else this.curveType==="catmullrom"&&(Mu.initCatmullRom(l.x,h.x,p.x,d.x,this.tension),Su.initCatmullRom(l.y,h.y,p.y,d.y,this.tension),Tu.initCatmullRom(l.z,h.z,p.z,d.z,this.tension));return n.set(Mu.calc(u),Su.calc(u),Tu.calc(u)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Hd(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,u=i*a;return(2*t-2*n+r+o)*u+(-3*t+3*n-2*r-o)*a+r*i+t}function V1(i,e){let t=1-i;return t*t*e}function G1(i,e){return 2*(1-i)*i*e}function H1(i,e){return i*i*e}function da(i,e,t,n){return V1(i,e)+G1(i,t)+H1(i,n)}function W1(i,e){let t=1-i;return t*t*t*e}function q1(i,e){let t=1-i;return 3*t*t*i*e}function X1(i,e){return 3*(1-i)*i*i*e}function Y1(i,e){return i*i*i*e}function pa(i,e,t,n,s){return W1(i,e)+q1(i,t)+X1(i,n)+Y1(i,s)}var Ra=class extends hi{constructor(e=new De,t=new De,n=new De,s=new De){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new De){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(pa(e,s.x,r.x,o.x,a.x),pa(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},tc=class extends hi{constructor(e=new H,t=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(pa(e,s.x,r.x,o.x,a.x),pa(e,s.y,r.y,o.y,a.y),pa(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Pa=class extends hi{constructor(e=new De,t=new De){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new De){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new De){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nc=class extends hi{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},La=class extends hi{constructor(e=new De,t=new De,n=new De){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new De){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(da(e,s.x,r.x,o.x),da(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ia=class extends hi{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(da(e,s.x,r.x,o.x),da(e,s.y,r.y,o.y),da(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Da=class extends hi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new De){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,u=s[o===0?o:o-1],l=s[o],d=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Hd(a,u.x,l.x,d.x,h.x),Hd(a,u.y,l.y,d.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new De().fromArray(s))}return this}},Lu=Object.freeze({__proto__:null,ArcCurve:ec,CatmullRomCurve3:ns,CubicBezierCurve:Ra,CubicBezierCurve3:tc,EllipseCurve:So,LineCurve:Pa,LineCurve3:nc,QuadraticBezierCurve:La,QuadraticBezierCurve3:Ia,SplineCurve:Da}),ic=class extends hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Lu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],u=a.getLength(),l=u===0?0:1-o/u;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,u=o.getPoints(a);for(let l=0;l<u.length;l++){let d=u[l];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Lu[s.type]().fromJSON(s))}return this}},Na=class extends ic{constructor(e){super(),this.type="Path",this.currentPoint=new De,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Pa(this.currentPoint.clone(),new De(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new La(this.currentPoint.clone(),new De(e,t),new De(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Ra(this.currentPoint.clone(),new De(e,t),new De(n,s),new De(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Da(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,u=this.currentPoint.y;return this.absarc(e+a,t+u,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,u){let l=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+l,t+d,n,s,r,o,a,u),this}absellipse(e,t,n,s,r,o,a,u){let l=new So(e,t,n,s,r,o,a,u);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let d=l.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},nr=class extends Na{constructor(e){super(e),this.uuid=ji(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Na().fromJSON(s))}return this}};function $1(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Op(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,u,l;if(n&&(r=Q1(i,e,r,t)),i.length>80*t){a=1/0,u=1/0;let d=-1/0,h=-1/0;for(let p=t;p<s;p+=t){let c=i[p],v=i[p+1];c<a&&(a=c),v<u&&(u=v),c>d&&(d=c),v>h&&(h=v)}l=Math.max(d-a,h-u),l=l!==0?32767/l:0}return Fa(r,o,t,a,u,l,0),o}function Op(i,e,t,n,s){let r;if(s===hg(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Wd(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Wd(o/n|0,i[o],i[o+1],r);return r&&To(r,r.next)&&(za(r),r=r.next),r}function yr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(To(t,t.next)||Ht(t.prev,t,t.next)===0)){if(za(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Fa(i,e,t,n,s,r,o){if(!i)return;!o&&r&&sg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let u=i.prev,l=i.next;if(r?J1(i,n,s,r):Z1(i)){e.push(u.i,i.i,l.i),za(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=K1(yr(i),e),Fa(i,e,t,n,s,r,2)):o===2&&j1(i,e,t,n,s,r):Fa(yr(i),e,t,n,s,r,1);break}}}function Z1(i){let e=i.prev,t=i,n=i.next;if(Ht(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,u=t.y,l=n.y,d=Math.min(s,r,o),h=Math.min(a,u,l),p=Math.max(s,r,o),c=Math.max(a,u,l),v=n.next;for(;v!==e;){if(v.x>=d&&v.x<=p&&v.y>=h&&v.y<=c&&ha(s,a,r,u,o,l,v.x,v.y)&&Ht(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function J1(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Ht(s,r,o)>=0)return!1;let a=s.x,u=r.x,l=o.x,d=s.y,h=r.y,p=o.y,c=Math.min(a,u,l),v=Math.min(d,h,p),m=Math.max(a,u,l),g=Math.max(d,h,p),f=Iu(c,v,e,t,n),x=Iu(m,g,e,t,n),_=i.prevZ,y=i.nextZ;for(;_&&_.z>=f&&y&&y.z<=x;){if(_.x>=c&&_.x<=m&&_.y>=v&&_.y<=g&&_!==s&&_!==o&&ha(a,d,u,h,l,p,_.x,_.y)&&Ht(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=c&&y.x<=m&&y.y>=v&&y.y<=g&&y!==s&&y!==o&&ha(a,d,u,h,l,p,y.x,y.y)&&Ht(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=f;){if(_.x>=c&&_.x<=m&&_.y>=v&&_.y<=g&&_!==s&&_!==o&&ha(a,d,u,h,l,p,_.x,_.y)&&Ht(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=x;){if(y.x>=c&&y.x<=m&&y.y>=v&&y.y<=g&&y!==s&&y!==o&&ha(a,d,u,h,l,p,y.x,y.y)&&Ht(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function K1(i,e){let t=i;do{let n=t.prev,s=t.next.next;!To(n,s)&&Vp(n,t,t.next,s)&&Ua(n,s)&&Ua(s,n)&&(e.push(n.i,t.i,s.i),za(t),za(t.next),t=i=s),t=t.next}while(t!==i);return yr(t)}function j1(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ag(o,a)){let u=Gp(o,a);o=yr(o,o.next),u=yr(u,u.next),Fa(o,e,t,n,s,r,0),Fa(u,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Q1(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,u=r<o-1?e[r+1]*n:i.length,l=Op(i,a,u,n,!1);l===l.next&&(l.steiner=!0),s.push(og(l))}s.sort(eg);for(let r=0;r<s.length;r++)t=tg(s[r],t);return t}function eg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function tg(i,e){let t=ng(i,e);if(!t)return e;let n=Gp(t,i);return yr(n,n.next),yr(t,t.next)}function ng(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(To(i,t))return t;do{if(To(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,u=o.x,l=o.y,d=1/0;t=o;do{if(n>=t.x&&t.x>=u&&n!==t.x&&Bp(s<l?n:r,s,u,l,s<l?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);Ua(t,i)&&(h<d||h===d&&(t.x>o.x||t.x===o.x&&ig(o,t)))&&(o=t,d=h)}t=t.next}while(t!==a);return o}function ig(i,e){return Ht(i.prev,i,e.prev)<0&&Ht(e.next,i,i.next)<0}function sg(i,e,t,n){let s=i;do s.z===0&&(s.z=Iu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,rg(s)}function rg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let u=t;for(;a>0||u>0&&o;)a!==0&&(u===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,u--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Iu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function og(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Bp(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function ha(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Bp(i,e,t,n,s,r,o,a)}function ag(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!lg(i,e)&&(Ua(i,e)&&Ua(e,i)&&cg(i,e)&&(Ht(i.prev,i,e.prev)||Ht(i,e.prev,e))||To(i,e)&&Ht(i.prev,i,i.next)>0&&Ht(e.prev,e,e.next)>0)}function Ht(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function To(i,e){return i.x===e.x&&i.y===e.y}function Vp(i,e,t,n){let s=Vl(Ht(i,e,t)),r=Vl(Ht(i,e,n)),o=Vl(Ht(t,n,i)),a=Vl(Ht(t,n,e));return!!(s!==r&&o!==a||s===0&&Bl(i,t,e)||r===0&&Bl(i,n,e)||o===0&&Bl(t,i,n)||a===0&&Bl(t,e,n))}function Bl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Vl(i){return i>0?1:i<0?-1:0}function lg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Vp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ua(i,e){return Ht(i.prev,i,i.next)<0?Ht(i,e,i.next)>=0&&Ht(i,i.prev,e)>=0:Ht(i,e,i.prev)<0||Ht(i,i.next,e)<0}function cg(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Gp(i,e){let t=Du(i.i,i.x,i.y),n=Du(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Wd(i,e,t,n){let s=Du(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function za(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Du(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hg(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Nu=class{static triangulate(e,t,n=2){return $1(e,t,n)}},fo=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];qd(e),Xd(n,e);let o=e.length;t.forEach(qd);for(let u=0;u<t.length;u++)s.push(o),o+=t[u].length,Xd(n,t[u]);let a=Nu.triangulate(n,s);for(let u=0;u<a.length;u+=3)r.push(a.slice(u,u+3));return r}};function qd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Xd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ka=class i extends Ql{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var kt=class i extends it{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),u=Math.floor(s),l=a+1,d=u+1,h=e/a,p=t/u,c=[],v=[],m=[],g=[];for(let f=0;f<d;f++){let x=f*p-o;for(let _=0;_<l;_++){let y=_*h-r;v.push(y,-x,0),m.push(0,0,1),g.push(_/a),g.push(1-f/u)}}for(let f=0;f<u;f++)for(let x=0;x<a;x++){let _=x+l*f,y=x+l*(f+1),A=x+1+l*(f+1),T=x+1+l*f;c.push(_,y,T),c.push(y,A,T)}this.setIndex(c),this.setAttribute("position",new Ne(v,3)),this.setAttribute("normal",new Ne(m,3)),this.setAttribute("uv",new Ne(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var _r=class i extends it{constructor(e=new nr([new De(0,.5),new De(-.5,-.5),new De(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,u=0;if(Array.isArray(e)===!1)l(e);else for(let d=0;d<e.length;d++)l(e[d]),this.addGroup(a,u,d),a+=u,u=0;this.setIndex(n),this.setAttribute("position",new Ne(s,3)),this.setAttribute("normal",new Ne(r,3)),this.setAttribute("uv",new Ne(o,2));function l(d){let h=s.length/3,p=d.extractPoints(t),c=p.shape,v=p.holes;fo.isClockWise(c)===!1&&(c=c.reverse());for(let g=0,f=v.length;g<f;g++){let x=v[g];fo.isClockWise(x)===!0&&(v[g]=x.reverse())}let m=fo.triangulateShape(c,v);for(let g=0,f=v.length;g<f;g++){let x=v[g];c=c.concat(x)}for(let g=0,f=c.length;g<f;g++){let x=c[g];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let g=0,f=m.length;g<f;g++){let x=m[g],_=x[0]+h,y=x[1]+h,A=x[2]+h;n.push(_,y,A),u+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return ug(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function ug(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var is=class i extends it{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let u=Math.min(o+a,Math.PI),l=0,d=[],h=new H,p=new H,c=[],v=[],m=[],g=[];for(let f=0;f<=n;f++){let x=[],_=f/n,y=0;f===0&&o===0?y=.5/t:f===n&&u===Math.PI&&(y=-.5/t);for(let A=0;A<=t;A++){let T=A/t;h.x=-e*Math.cos(s+T*r)*Math.sin(o+_*a),h.y=e*Math.cos(o+_*a),h.z=e*Math.sin(s+T*r)*Math.sin(o+_*a),v.push(h.x,h.y,h.z),p.copy(h).normalize(),m.push(p.x,p.y,p.z),g.push(T+y,1-_),x.push(l++)}d.push(x)}for(let f=0;f<n;f++)for(let x=0;x<t;x++){let _=d[f][x+1],y=d[f][x],A=d[f+1][x],T=d[f+1][x+1];(f!==0||o>0)&&c.push(_,y,T),(f!==n-1||u<Math.PI)&&c.push(y,A,T)}this.setIndex(c),this.setAttribute("position",new Ne(v,3)),this.setAttribute("normal",new Ne(m,3)),this.setAttribute("uv",new Ne(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Oa=class i extends it{constructor(e=new Ia(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new H,u=new H,l=new De,d=new H,h=[],p=[],c=[],v=[];m(),this.setIndex(v),this.setAttribute("position",new Ne(h,3)),this.setAttribute("normal",new Ne(p,3)),this.setAttribute("uv",new Ne(c,2));function m(){for(let _=0;_<t;_++)g(_);g(r===!1?t:0),x(),f()}function g(_){d=e.getPointAt(_/t,d);let y=o.normals[_],A=o.binormals[_];for(let T=0;T<=s;T++){let E=T/s*Math.PI*2,b=Math.sin(E),S=-Math.cos(E);u.x=S*y.x+b*A.x,u.y=S*y.y+b*A.y,u.z=S*y.z+b*A.z,u.normalize(),p.push(u.x,u.y,u.z),a.x=d.x+n*u.x,a.y=d.y+n*u.y,a.z=d.z+n*u.z,h.push(a.x,a.y,a.z)}}function f(){for(let _=1;_<=t;_++)for(let y=1;y<=s;y++){let A=(s+1)*(_-1)+(y-1),T=(s+1)*_+(y-1),E=(s+1)*_+y,b=(s+1)*(_-1)+y;v.push(A,T,b),v.push(T,E,b)}}function x(){for(let _=0;_<=t;_++)for(let y=0;y<=s;y++)l.x=_/t,l.y=y/s,c.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Lu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var sc=class extends tr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},rc=class extends tr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Gl(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function fg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var br=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let u=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},oc=class extends br{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Au,endingEnd:Au}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],u=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Eu:r=e,a=2*t-n;break;case Cu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(u===void 0)switch(this.getSettings_().endingEnd){case Eu:o=e,u=2*n-t;break;case Cu:o=1,u=n+s[1]-s[0];break;default:o=e-1,u=t}let l=(n-t)*.5,d=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(u-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,u=e*a,l=u-a,d=this._offsetPrev,h=this._offsetNext,p=this._weightPrev,c=this._weightNext,v=(n-t)/(s-t),m=v*v,g=m*v,f=-p*g+2*p*m-p*v,x=(1+p)*g+(-1.5-2*p)*m+(-.5+p)*v+1,_=(-1-c)*g+(1.5+c)*m+.5*v,y=c*g-c*m;for(let A=0;A!==a;++A)r[A]=f*o[d+A]+x*o[l+A]+_*o[u+A]+y*o[h+A];return r}},ac=class extends br{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,u=e*a,l=u-a,d=(n-t)/(s-t),h=1-d;for(let p=0;p!==a;++p)r[p]=o[l+p]*h+o[u+p]*d;return r}},lc=class extends br{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ui=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gl(t,this.TimeBufferType),this.values=Gl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Gl(e.times,Array),values:Gl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new oc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ma:t=this.InterpolantFactoryMethodDiscrete;break;case ql:t=this.InterpolantFactoryMethodLinear;break;case Hl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ma;case this.InterpolantFactoryMethodLinear:return ql;case this.InterpolantFactoryMethodSmooth:return Hl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let u=n[a];if(typeof u=="number"&&isNaN(u)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,u),e=!1;break}if(o!==null&&o>u){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,u,o),e=!1;break}o=u}if(s!==void 0&&fg(s))for(let a=0,u=s.length;a!==u;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Hl,r=e.length-1,o=1;for(let a=1;a<r;++a){let u=!1,l=e[a],d=e[a+1];if(l!==d&&(a!==1||l!==e[0]))if(s)u=!0;else{let h=a*n,p=h-n,c=h+n;for(let v=0;v!==n;++v){let m=t[h+v];if(m!==t[p+v]||m!==t[c+v]){u=!0;break}}}if(u){if(a!==o){e[o]=e[a];let h=a*n,p=o*n;for(let c=0;c!==n;++c)t[p+c]=t[h+c]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,u=o*n,l=0;l!==n;++l)t[u+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ui.prototype.ValueTypeName="";ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=ql;var ir=class extends ui{constructor(e,t,n){super(e,t,n)}};ir.prototype.ValueTypeName="bool";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=ma;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;var cc=class extends ui{constructor(e,t,n,s){super(e,t,n,s)}};cc.prototype.ValueTypeName="color";var hc=class extends ui{constructor(e,t,n,s){super(e,t,n,s)}};hc.prototype.ValueTypeName="number";var uc=class extends br{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,u=(n-t)/(s-t),l=e*a;for(let d=l+a;l!==d;l+=4)Un.slerpFlat(r,0,o,l-a,o,l,u);return r}},Ba=class extends ui{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new uc(this.times,this.values,this.getValueSize(),e)}};Ba.prototype.ValueTypeName="quaternion";Ba.prototype.InterpolantFactoryMethodSmooth=void 0;var sr=class extends ui{constructor(e,t,n){super(e,t,n)}};sr.prototype.ValueTypeName="string";sr.prototype.ValueBufferType=Array;sr.prototype.DefaultInterpolation=ma;sr.prototype.InterpolantFactoryMethodLinear=void 0;sr.prototype.InterpolantFactoryMethodSmooth=void 0;var fc=class extends ui{constructor(e,t,n,s){super(e,t,n,s)}};fc.prototype.ValueTypeName="vector";var dc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,u,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return u?u(d):d},this.setURLModifier=function(d){return u=d,this},this.addHandler=function(d,h){return l.push(d,h),this},this.removeHandler=function(d){let h=l.indexOf(d);return h!==-1&&l.splice(h,2),this},this.getHandler=function(d){for(let h=0,p=l.length;h<p;h+=2){let c=l[h],v=l[h+1];if(c.global&&(c.lastIndex=0),c.test(d))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Hp=new dc,pc=class{constructor(e){this.manager=e!==void 0?e:Hp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};pc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rn=class extends Ma{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,u=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=d*this.view.offsetY,u=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Rs=class extends it{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var mc=class extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var nf="\\[\\]\\.:\\/",dg=new RegExp("["+nf+"]","g"),sf="[^"+nf+"]",pg="[^"+nf.replace("\\.","")+"]",mg=/((?:WC+[\/:])*)/.source.replace("WC",sf),gg=/(WCOD+)?/.source.replace("WCOD",pg),vg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sf),xg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sf),yg=new RegExp("^"+mg+gg+vg+xg+"$"),_g=["material","materials","bones","map"],Fu=class{constructor(e,t,n){let s=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},It=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(dg,"")}static parseTrackName(e){let t=yg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_g.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let u=n(a.children);if(u)return u}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===l){l=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}u=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(u=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=Fu;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fb=new Float32Array(1);var Va=class extends Kl{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var Yd=new dt,wr=class{constructor(e,t,n=0,s=1/0){this.ray=new _o(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new bo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Yd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yd),this}intersectObject(e,t=!0,n=[]){return Uu(e,this,n,t),n.sort($d),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Uu(e[s],this,n,t);return n.sort($d),n}};function $d(i,e){return i.distance-e.distance}function Uu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Uu(r[o],e,t,!0)}}function rf(i,e,t,n){let s=bg(n);switch(t){case Yu:return i*e;case Ro:return i*e/s.components*s.byteLength;case Rc:return i*e/s.components*s.byteLength;case Zu:return i*e*2/s.components*s.byteLength;case Pc:return i*e*2/s.components*s.byteLength;case $u:return i*e*3/s.components*s.byteLength;case mn:return i*e*4/s.components*s.byteLength;case Lc:return i*e*4/s.components*s.byteLength;case Wa:case qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xa:case Ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dc:case Fc:return Math.max(i,16)*Math.max(e,8)/4;case Ic:case Nc:return Math.max(i,8)*Math.max(e,8)/2;case Uc:case zc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case kc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Vc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Wc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case qc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Xc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Yc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case $c:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Zc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Jc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Kc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case jc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Qc:case eh:case th:return Math.ceil(i/4)*Math.ceil(e/4)*16;case nh:case ih:return Math.ceil(i/4)*Math.ceil(e/4)*8;case sh:case rh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bg(i){switch(i){case Ti:case Hu:return{byteLength:1,components:1};case Ao:case Wu:case zn:return{byteLength:2,components:1};case Ec:case Cc:return{byteLength:2,components:4};case os:case Ac:case fi:return{byteLength:4,components:1};case qu:case Xu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function d0(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Mg(i){let e=new WeakMap;function t(a,u){let l=a.array,d=a.usage,h=l.byteLength,p=i.createBuffer();i.bindBuffer(u,p),i.bufferData(u,l,d),a.onUploadCallback();let c;if(l instanceof Float32Array)c=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)c=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?c=i.HALF_FLOAT:c=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)c=i.SHORT;else if(l instanceof Uint32Array)c=i.UNSIGNED_INT;else if(l instanceof Int32Array)c=i.INT;else if(l instanceof Int8Array)c=i.BYTE;else if(l instanceof Uint8Array)c=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)c=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:c,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,u,l){let d=u.array,h=u.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,d);else{h.sort((c,v)=>c.start-v.start);let p=0;for(let c=1;c<h.length;c++){let v=h[p],m=h[c];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++p,h[p]=m)}h.length=p+1;for(let c=0,v=h.length;c<v;c++){let m=h[c];i.bufferSubData(l,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let u=e.get(a);u&&(i.deleteBuffer(u.buffer),e.delete(a))}function o(a,u){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,u));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,u),l.version=a.version}}return{get:s,remove:r,update:o}}var Sg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tg=`#ifdef USE_ALPHAHASH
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
#endif`,Ag=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Eg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pg=`#ifdef USE_AOMAP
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
#endif`,Lg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ig=`#ifdef USE_BATCHING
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
#endif`,Dg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ng=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ug=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zg=`#ifdef USE_IRIDESCENCE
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
#endif`,kg=`#ifdef USE_BUMPMAP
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
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Yg=`#define PI 3.141592653589793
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
} // validated`,$g=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zg=`vec3 transformedNormal = objectNormal;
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
#endif`,Jg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ev="gl_FragColor = linearToOutputTexel( gl_FragColor );",tv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nv=`#ifdef USE_ENVMAP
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
#endif`,iv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sv=`#ifdef USE_ENVMAP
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
#endif`,rv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ov=`#ifdef USE_ENVMAP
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
#endif`,av=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uv=`#ifdef USE_GRADIENTMAP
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
}`,fv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mv=`uniform bool receiveShadow;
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
#endif`,gv=`#ifdef USE_ENVMAP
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
#endif`,vv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_v=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bv=`PhysicalMaterial material;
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
#endif`,wv=`struct PhysicalMaterial {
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
}`,Mv=`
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
#endif`,Sv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Av=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ev=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Iv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dv=`#if defined( USE_POINTS_UV )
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
#endif`,Nv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Uv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ov=`#ifdef USE_MORPHTARGETS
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
#endif`,Bv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xv=`#ifdef USE_NORMALMAP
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
#endif`,Yv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$v=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ex=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ix=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ox=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ax=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lx=`float getShadowMask() {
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
}`,cx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hx=`#ifdef USE_SKINNING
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
#endif`,ux=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fx=`#ifdef USE_SKINNING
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
#endif`,dx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,px=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vx=`#ifdef USE_TRANSMISSION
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
#endif`,xx=`#ifdef USE_TRANSMISSION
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
#endif`,yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sx=`uniform sampler2D t2D;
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
}`,Tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ax=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rx=`#include <common>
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
}`,Px=`#if DEPTH_PACKING == 3200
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
}`,Lx=`#define DISTANCE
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
}`,Ix=`#define DISTANCE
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
}`,Dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fx=`uniform float scale;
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
}`,Ux=`uniform vec3 diffuse;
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
}`,zx=`#include <common>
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
}`,kx=`uniform vec3 diffuse;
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
}`,Ox=`#define LAMBERT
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
}`,Bx=`#define LAMBERT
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
}`,Vx=`#define MATCAP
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
}`,Gx=`#define MATCAP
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
}`,Hx=`#define NORMAL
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
}`,Wx=`#define NORMAL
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
}`,qx=`#define PHONG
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
}`,Xx=`#define PHONG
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
}`,Yx=`#define STANDARD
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
}`,$x=`#define STANDARD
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
}`,Zx=`#define TOON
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
}`,Jx=`#define TOON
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
}`,Kx=`uniform float size;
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
}`,jx=`uniform vec3 diffuse;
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
}`,Qx=`#include <common>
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
}`,ey=`uniform vec3 color;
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
}`,ty=`uniform float rotation;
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
}`,ny=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:Sg,alphahash_pars_fragment:Tg,alphamap_fragment:Ag,alphamap_pars_fragment:Eg,alphatest_fragment:Cg,alphatest_pars_fragment:Rg,aomap_fragment:Pg,aomap_pars_fragment:Lg,batching_pars_vertex:Ig,batching_vertex:Dg,begin_vertex:Ng,beginnormal_vertex:Fg,bsdfs:Ug,iridescence_fragment:zg,bumpmap_pars_fragment:kg,clipping_planes_fragment:Og,clipping_planes_pars_fragment:Bg,clipping_planes_pars_vertex:Vg,clipping_planes_vertex:Gg,color_fragment:Hg,color_pars_fragment:Wg,color_pars_vertex:qg,color_vertex:Xg,common:Yg,cube_uv_reflection_fragment:$g,defaultnormal_vertex:Zg,displacementmap_pars_vertex:Jg,displacementmap_vertex:Kg,emissivemap_fragment:jg,emissivemap_pars_fragment:Qg,colorspace_fragment:ev,colorspace_pars_fragment:tv,envmap_fragment:nv,envmap_common_pars_fragment:iv,envmap_pars_fragment:sv,envmap_pars_vertex:rv,envmap_physical_pars_fragment:gv,envmap_vertex:ov,fog_vertex:av,fog_pars_vertex:lv,fog_fragment:cv,fog_pars_fragment:hv,gradientmap_pars_fragment:uv,lightmap_pars_fragment:fv,lights_lambert_fragment:dv,lights_lambert_pars_fragment:pv,lights_pars_begin:mv,lights_toon_fragment:vv,lights_toon_pars_fragment:xv,lights_phong_fragment:yv,lights_phong_pars_fragment:_v,lights_physical_fragment:bv,lights_physical_pars_fragment:wv,lights_fragment_begin:Mv,lights_fragment_maps:Sv,lights_fragment_end:Tv,logdepthbuf_fragment:Av,logdepthbuf_pars_fragment:Ev,logdepthbuf_pars_vertex:Cv,logdepthbuf_vertex:Rv,map_fragment:Pv,map_pars_fragment:Lv,map_particle_fragment:Iv,map_particle_pars_fragment:Dv,metalnessmap_fragment:Nv,metalnessmap_pars_fragment:Fv,morphinstance_vertex:Uv,morphcolor_vertex:zv,morphnormal_vertex:kv,morphtarget_pars_vertex:Ov,morphtarget_vertex:Bv,normal_fragment_begin:Vv,normal_fragment_maps:Gv,normal_pars_fragment:Hv,normal_pars_vertex:Wv,normal_vertex:qv,normalmap_pars_fragment:Xv,clearcoat_normal_fragment_begin:Yv,clearcoat_normal_fragment_maps:$v,clearcoat_pars_fragment:Zv,iridescence_pars_fragment:Jv,opaque_fragment:Kv,packing:jv,premultiplied_alpha_fragment:Qv,project_vertex:ex,dithering_fragment:tx,dithering_pars_fragment:nx,roughnessmap_fragment:ix,roughnessmap_pars_fragment:sx,shadowmap_pars_fragment:rx,shadowmap_pars_vertex:ox,shadowmap_vertex:ax,shadowmask_pars_fragment:lx,skinbase_vertex:cx,skinning_pars_vertex:hx,skinning_vertex:ux,skinnormal_vertex:fx,specularmap_fragment:dx,specularmap_pars_fragment:px,tonemapping_fragment:mx,tonemapping_pars_fragment:gx,transmission_fragment:vx,transmission_pars_fragment:xx,uv_pars_fragment:yx,uv_pars_vertex:_x,uv_vertex:bx,worldpos_vertex:wx,background_vert:Mx,background_frag:Sx,backgroundCube_vert:Tx,backgroundCube_frag:Ax,cube_vert:Ex,cube_frag:Cx,depth_vert:Rx,depth_frag:Px,distanceRGBA_vert:Lx,distanceRGBA_frag:Ix,equirect_vert:Dx,equirect_frag:Nx,linedashed_vert:Fx,linedashed_frag:Ux,meshbasic_vert:zx,meshbasic_frag:kx,meshlambert_vert:Ox,meshlambert_frag:Bx,meshmatcap_vert:Vx,meshmatcap_frag:Gx,meshnormal_vert:Hx,meshnormal_frag:Wx,meshphong_vert:qx,meshphong_frag:Xx,meshphysical_vert:Yx,meshphysical_frag:$x,meshtoon_vert:Zx,meshtoon_frag:Jx,points_vert:Kx,points_frag:jx,shadow_vert:Qx,shadow_frag:ey,sprite_vert:ty,sprite_frag:ny},Oe={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},ls={basic:{uniforms:Pn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:Pn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new ft(0)}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:Pn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:Pn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:Pn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new ft(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:Pn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:Pn([Oe.points,Oe.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:Pn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:Pn([Oe.common,Oe.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:Pn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:Pn([Oe.sprite,Oe.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distanceRGBA:{uniforms:Pn([Oe.common,Oe.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distanceRGBA_vert,fragmentShader:lt.distanceRGBA_frag},shadow:{uniforms:Pn([Oe.lights,Oe.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};ls.physical={uniforms:Pn([ls.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var oh={r:0,b:0,g:0},Er=new pn,iy=new dt;function sy(i,e,t,n,s,r,o){let a=new ft(0),u=r===!0?0:1,l,d,h=null,p=0,c=null;function v(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?t:e).get(y)),y}function m(_){let y=!1,A=v(_);A===null?f(a,u):A&&A.isColor&&(f(A,1),y=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,y){let A=v(y);A&&(A.isCubeTexture||A.mapping===Ga)?(d===void 0&&(d=new Fe(new ts(1,1,1),new Nt({name:"BackgroundCubeMaterial",uniforms:Ar(ls.backgroundCube.uniforms),vertexShader:ls.backgroundCube.vertexShader,fragmentShader:ls.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(T,E,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Er.copy(y.backgroundRotation),Er.x*=-1,Er.y*=-1,Er.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Er.y*=-1,Er.z*=-1),d.material.uniforms.envMap.value=A,d.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(iy.makeRotationFromEuler(Er)),d.material.toneMapped=mt.getTransfer(A.colorSpace)!==wt,(h!==A||p!==A.version||c!==i.toneMapping)&&(d.material.needsUpdate=!0,h=A,p=A.version,c=i.toneMapping),d.layers.enableAll(),_.unshift(d,d.geometry,d.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Fe(new kt(2,2),new Nt({name:"BackgroundMaterial",uniforms:Ar(ls.background.uniforms),vertexShader:ls.background.vertexShader,fragmentShader:ls.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=mt.getTransfer(A.colorSpace)!==wt,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||p!==A.version||c!==i.toneMapping)&&(l.material.needsUpdate=!0,h=A,p=A.version,c=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function f(_,y){_.getRGB(oh,ef(i)),n.buffers.color.setClear(oh.r,oh.g,oh.b,y,o)}function x(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),u=y,f(a,u)},getClearAlpha:function(){return u},setClearAlpha:function(_){u=_,f(a,u)},render:m,addToRenderList:g,dispose:x}}function ry(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(w,R,D,B,U){let G=!1,k=h(B,D,R);r!==k&&(r=k,l(r.object)),G=c(w,B,D,U),G&&v(w,B,D,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,y(w,R,D,B),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function u(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function d(w){return i.deleteVertexArray(w)}function h(w,R,D){let B=D.wireframe===!0,U=n[w.id];U===void 0&&(U={},n[w.id]=U);let G=U[R.id];G===void 0&&(G={},U[R.id]=G);let k=G[B];return k===void 0&&(k=p(u()),G[B]=k),k}function p(w){let R=[],D=[],B=[];for(let U=0;U<t;U++)R[U]=0,D[U]=0,B[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:B,object:w,attributes:{},index:null}}function c(w,R,D,B){let U=r.attributes,G=R.attributes,k=0,Y=D.getAttributes();for(let V in Y)if(Y[V].location>=0){let ee=U[V],K=G[V];if(K===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(K=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(K=w.instanceColor)),ee===void 0||ee.attribute!==K||K&&ee.data!==K.data)return!0;k++}return r.attributesNum!==k||r.index!==B}function v(w,R,D,B){let U={},G=R.attributes,k=0,Y=D.getAttributes();for(let V in Y)if(Y[V].location>=0){let ee=G[V];ee===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(ee=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(ee=w.instanceColor));let K={};K.attribute=ee,ee&&ee.data&&(K.data=ee.data),U[V]=K,k++}r.attributes=U,r.attributesNum=k,r.index=B}function m(){let w=r.newAttributes;for(let R=0,D=w.length;R<D;R++)w[R]=0}function g(w){f(w,0)}function f(w,R){let D=r.newAttributes,B=r.enabledAttributes,U=r.attributeDivisors;D[w]=1,B[w]===0&&(i.enableVertexAttribArray(w),B[w]=1),U[w]!==R&&(i.vertexAttribDivisor(w,R),U[w]=R)}function x(){let w=r.newAttributes,R=r.enabledAttributes;for(let D=0,B=R.length;D<B;D++)R[D]!==w[D]&&(i.disableVertexAttribArray(D),R[D]=0)}function _(w,R,D,B,U,G,k){k===!0?i.vertexAttribIPointer(w,R,D,U,G):i.vertexAttribPointer(w,R,D,B,U,G)}function y(w,R,D,B){m();let U=B.attributes,G=D.getAttributes(),k=R.defaultAttributeValues;for(let Y in G){let V=G[Y];if(V.location>=0){let $=U[Y];if($===void 0&&(Y==="instanceMatrix"&&w.instanceMatrix&&($=w.instanceMatrix),Y==="instanceColor"&&w.instanceColor&&($=w.instanceColor)),$!==void 0){let ee=$.normalized,K=$.itemSize,te=e.get($);if(te===void 0)continue;let oe=te.buffer,L=te.type,le=te.bytesPerElement,q=L===i.INT||L===i.UNSIGNED_INT||$.gpuType===Ac;if($.isInterleavedBufferAttribute){let j=$.data,ne=j.stride,_e=$.offset;if(j.isInstancedInterleavedBuffer){for(let xe=0;xe<V.locationSize;xe++)f(V.location+xe,j.meshPerAttribute);w.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let xe=0;xe<V.locationSize;xe++)g(V.location+xe);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let xe=0;xe<V.locationSize;xe++)_(V.location+xe,K/V.locationSize,L,ee,ne*le,(_e+K/V.locationSize*xe)*le,q)}else{if($.isInstancedBufferAttribute){for(let j=0;j<V.locationSize;j++)f(V.location+j,$.meshPerAttribute);w.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let j=0;j<V.locationSize;j++)g(V.location+j);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let j=0;j<V.locationSize;j++)_(V.location+j,K/V.locationSize,L,ee,K*le,K/V.locationSize*j*le,q)}}else if(k!==void 0){let ee=k[Y];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(V.location,ee);break;case 3:i.vertexAttrib3fv(V.location,ee);break;case 4:i.vertexAttrib4fv(V.location,ee);break;default:i.vertexAttrib1fv(V.location,ee)}}}}x()}function A(){b();for(let w in n){let R=n[w];for(let D in R){let B=R[D];for(let U in B)d(B[U].object),delete B[U];delete R[D]}delete n[w]}}function T(w){if(n[w.id]===void 0)return;let R=n[w.id];for(let D in R){let B=R[D];for(let U in B)d(B[U].object),delete B[U];delete R[D]}delete n[w.id]}function E(w){for(let R in n){let D=n[R];if(D[w.id]===void 0)continue;let B=D[w.id];for(let U in B)d(B[U].object),delete B[U];delete D[w.id]}}function b(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:b,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:m,enableAttribute:g,disableUnusedAttributes:x}}function oy(i,e,t){let n;function s(l){n=l}function r(l,d){i.drawArrays(n,l,d),t.update(d,n,1)}function o(l,d,h){h!==0&&(i.drawArraysInstanced(n,l,d,h),t.update(d,n,h))}function a(l,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,h);let c=0;for(let v=0;v<h;v++)c+=d[v];t.update(c,n,1)}function u(l,d,h,p){if(h===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let v=0;v<l.length;v++)o(l[v],d[v],p[v]);else{c.multiDrawArraysInstancedWEBGL(n,l,0,d,0,p,0,h);let v=0;for(let m=0;m<h;m++)v+=d[m]*p[m];t.update(v,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=u}function ay(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==mn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let b=E===zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Ti&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==fi&&!b)}function u(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",d=u(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);let h=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=v>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:u,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:c,maxVertexTextures:v,maxTextureSize:m,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:A,maxSamples:T}}function ly(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Ji,a=new st,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){let c=h.length!==0||p||n!==0||s;return s=p,n=h.length,c},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,p){t=d(h,p,0)},this.setState=function(h,p,c){let v=h.clippingPlanes,m=h.clipIntersection,g=h.clipShadows,f=i.get(h);if(!s||v===null||v.length===0||r&&!g)r?d(null):l();else{let x=r?0:n,_=x*4,y=f.clippingState||null;u.value=y,y=d(v,p,_,c);for(let A=0;A!==_;++A)y[A]=t[A];f.clippingState=y,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=x}};function l(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,p,c,v){let m=h!==null?h.length:0,g=null;if(m!==0){if(g=u.value,v!==!0||g===null){let f=c+m*4,x=p.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<f)&&(g=new Float32Array(f));for(let _=0,y=c;_!==m;++_,y+=4)o.copy(h[_]).applyMatrix4(x,a),o.normal.toArray(g,y),g[y+3]=o.constant}u.value=g,u.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,g}}function cy(i){let e=new WeakMap;function t(o,a){return a===Mc?o.mapping=Sr:a===Sc&&(o.mapping=Tr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Mc||a===Sc)if(e.has(o)){let u=e.get(o).texture;return t(u,o.mapping)}else{let u=o.image;if(u&&u.height>0){let l=new Jl(u.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let u=e.get(a);u!==void 0&&(e.delete(a),u.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Lo=4,Wp=[.125,.215,.35,.446,.526,.582],Pr=20,of=new Rn,qp=new ft,af=null,lf=0,cf=0,hf=!1,Rr=(1+Math.sqrt(5))/2,Po=1/Rr,Xp=[new H(-Rr,Po,0),new H(Rr,Po,0),new H(-Po,0,Rr),new H(Po,0,Rr),new H(0,Rr,-Po),new H(0,Rr,Po),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],hy=new H,ch=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=hy}=r;af=this._renderer.getRenderTarget(),lf=this._renderer.getActiveCubeFace(),cf=this._renderer.getActiveMipmapLevel(),hf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(e,n,s,u,a),t>0&&this._blur(u,0,0,t),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$p(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(af,lf,cf),this._renderer.xr.enabled=hf,e.scissorTest=!1,ah(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Sr||e.mapping===Tr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),af=this._renderer.getRenderTarget(),lf=this._renderer.getActiveCubeFace(),cf=this._renderer.getActiveMipmapLevel(),hf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ct,minFilter:Ct,generateMipmaps:!1,type:zn,format:mn,colorSpace:As,depthBuffer:!1},s=Yp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=uy(r)),this._blurMaterial=fy(r,e,t)}return s}_compileMaterial(e){let t=new Fe(this._lodPlanes[0],e);this._renderer.compile(t,of)}_sceneToCubeUV(e,t,n,s,r){let u=new en(90,1,t,n),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,c=h.toneMapping;h.getClearColor(qp),h.toneMapping=Hi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let m=new _a({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),g=new Fe(new ts,m),f=!1,x=e.background;x?x.isColor&&(m.color.copy(x),e.background=null,f=!0):(m.color.copy(qp),f=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(u.up.set(0,l[_],0),u.position.set(r.x,r.y,r.z),u.lookAt(r.x+d[_],r.y,r.z)):y===1?(u.up.set(0,0,l[_]),u.position.set(r.x,r.y,r.z),u.lookAt(r.x,r.y+d[_],r.z)):(u.up.set(0,l[_],0),u.position.set(r.x,r.y,r.z),u.lookAt(r.x,r.y,r.z+d[_]));let A=this._cubeSize;ah(s,y*A,_>2?A:0,A,A),h.setRenderTarget(s),f&&h.render(g,u),h.render(e,u)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=c,h.autoClear=p,e.background=x}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Sr||e.mapping===Tr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$p());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Fe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let u=this._cubeSize;ah(t,0,0,3*u,2*u),n.setRenderTarget(t),n.render(o,of)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Xp[(s-r-1)%Xp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let u=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,h=new Fe(this._lodPlanes[s],l),p=l.uniforms,c=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*c):2*Math.PI/(2*Pr-1),m=r/v,g=isFinite(r)?1+Math.floor(d*m):Pr;g>Pr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Pr}`);let f=[],x=0;for(let E=0;E<Pr;++E){let b=E/m,S=Math.exp(-b*b/2);f.push(S),E===0?x+=S:E<g&&(x+=2*S)}for(let E=0;E<f.length;E++)f[E]=f[E]/x;p.envMap.value=e.texture,p.samples.value=g,p.weights.value=f,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:_}=this;p.dTheta.value=v,p.mipInt.value=_-n;let y=this._sizeLods[s],A=3*y*(s>_-Lo?s-_+Lo:0),T=4*(this._cubeSize-y);ah(t,A,T,3*y,2*y),u.setRenderTarget(t),u.render(h,of)}};function uy(i){let e=[],t=[],n=[],s=i,r=i-Lo+1+Wp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let u=1/a;o>i-Lo?u=Wp[o-i+Lo-1]:o===0&&(u=0),n.push(u);let l=1/(a-2),d=-l,h=1+l,p=[d,d,h,d,h,h,d,d,h,h,d,h],c=6,v=6,m=3,g=2,f=1,x=new Float32Array(m*v*c),_=new Float32Array(g*v*c),y=new Float32Array(f*v*c);for(let T=0;T<c;T++){let E=T%3*2/3-1,b=T>2?0:-1,S=[E,b,0,E+2/3,b,0,E+2/3,b+1,0,E,b,0,E+2/3,b+1,0,E,b+1,0];x.set(S,m*v*T),_.set(p,g*v*T);let w=[T,T,T,T,T,T];y.set(w,f*v*T)}let A=new it;A.setAttribute("position",new zt(x,m)),A.setAttribute("uv",new zt(_,g)),A.setAttribute("faceIndex",new zt(y,f)),e.push(A),s>Lo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Yp(i,e,t){let n=new Rt(i,e,t);return n.texture.mapping=Ga,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ah(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function fy(i,e,t){let n=new Float32Array(Pr),s=new H(0,1,0);return new Nt({name:"SphericalGaussianBlur",defines:{n:Pr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:_f(),fragmentShader:`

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
		`,blending:Ps,depthTest:!1,depthWrite:!1})}function $p(){return new Nt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_f(),fragmentShader:`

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
		`,blending:Ps,depthTest:!1,depthWrite:!1})}function Zp(){return new Nt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_f(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ps,depthTest:!1,depthWrite:!1})}function _f(){return`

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
	`}function dy(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let u=a.mapping,l=u===Mc||u===Sc,d=u===Sr||u===Tr;if(l||d){let h=e.get(a),p=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new ch(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let c=a.image;return l&&c&&c.height>0||d&&c&&s(c)?(t===null&&(t=new ch(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let u=0,l=6;for(let d=0;d<l;d++)a[d]!==void 0&&u++;return u===l}function r(a){let u=a.target;u.removeEventListener("dispose",r);let l=e.get(u);l!==void 0&&(e.delete(u),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function py(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&vo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function my(i,e,t,n){let s={},r=new WeakMap;function o(h){let p=h.target;p.index!==null&&e.remove(p.index);for(let v in p.attributes)e.remove(p.attributes[v]);p.removeEventListener("dispose",o),delete s[p.id];let c=r.get(p);c&&(e.remove(c),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(h,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,t.memory.geometries++),p}function u(h){let p=h.attributes;for(let c in p)e.update(p[c],i.ARRAY_BUFFER)}function l(h){let p=[],c=h.index,v=h.attributes.position,m=0;if(c!==null){let x=c.array;m=c.version;for(let _=0,y=x.length;_<y;_+=3){let A=x[_+0],T=x[_+1],E=x[_+2];p.push(A,T,T,E,E,A)}}else if(v!==void 0){let x=v.array;m=v.version;for(let _=0,y=x.length/3-1;_<y;_+=3){let A=_+0,T=_+1,E=_+2;p.push(A,T,T,E,E,A)}}else return;let g=new(Qu(p)?wa:ba)(p,1);g.version=m;let f=r.get(h);f&&e.remove(f),r.set(h,g)}function d(h){let p=r.get(h);if(p){let c=h.index;c!==null&&p.version<c.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:u,getWireframeAttribute:d}}function gy(i,e,t){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function u(p,c){i.drawElements(n,c,r,p*o),t.update(c,n,1)}function l(p,c,v){v!==0&&(i.drawElementsInstanced(n,c,r,p*o,v),t.update(c,n,v))}function d(p,c,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,c,0,r,p,0,v);let g=0;for(let f=0;f<v;f++)g+=c[f];t.update(g,n,1)}function h(p,c,v,m){if(v===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<p.length;f++)l(p[f]/o,c[f],m[f]);else{g.multiDrawElementsInstancedWEBGL(n,c,0,r,p,0,m,0,v);let f=0;for(let x=0;x<v;x++)f+=c[x]*m[x];t.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=u,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function vy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function xy(i,e,t){let n=new WeakMap,s=new Dt;function r(o,a,u){let l=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0,p=n.get(a);if(p===void 0||p.count!==h){let S=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",S)};p!==void 0&&p.texture.dispose();let c=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],_=0;c===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let y=a.attributes.position.count*_,A=1;y>e.maxTextureSize&&(A=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*A*4*h),E=new ya(T,y,A,h);E.type=fi,E.needsUpdate=!0;let b=_*4;for(let w=0;w<h;w++){let R=g[w],D=f[w],B=x[w],U=y*A*4*w;for(let G=0;G<R.count;G++){let k=G*b;c===!0&&(s.fromBufferAttribute(R,G),T[U+k+0]=s.x,T[U+k+1]=s.y,T[U+k+2]=s.z,T[U+k+3]=0),v===!0&&(s.fromBufferAttribute(D,G),T[U+k+4]=s.x,T[U+k+5]=s.y,T[U+k+6]=s.z,T[U+k+7]=0),m===!0&&(s.fromBufferAttribute(B,G),T[U+k+8]=s.x,T[U+k+9]=s.y,T[U+k+10]=s.z,T[U+k+11]=B.itemSize===4?s.w:1)}}p={count:h,texture:E,size:new De(y,A)},n.set(a,p),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let c=0;for(let m=0;m<l.length;m++)c+=l[m];let v=a.morphTargetsRelative?1:1-c;u.getUniforms().setValue(i,"morphTargetBaseInfluence",v),u.getUniforms().setValue(i,"morphTargetInfluences",l)}u.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function yy(i,e,t,n){let s=new WeakMap;function r(u){let l=n.render.frame,d=u.geometry,h=e.get(u,d);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),u.isInstancedMesh&&(u.hasEventListener("dispose",a)===!1&&u.addEventListener("dispose",a),s.get(u)!==l&&(t.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,i.ARRAY_BUFFER),s.set(u,l))),u.isSkinnedMesh){let p=u.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return h}function o(){s=new WeakMap}function a(u){let l=u.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var p0=new Xn,Jp=new vr(1,1),m0=new ya,g0=new yo,v0=new Sa,Kp=[],jp=[],Qp=new Float32Array(16),e0=new Float32Array(9),t0=new Float32Array(4);function Do(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Kp[s];if(r===void 0&&(r=new Float32Array(s),Kp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function an(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ln(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function uh(i,e){let t=jp[e];t===void 0&&(t=new Int32Array(e),jp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function _y(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function by(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2fv(this.addr,e),ln(t,e)}}function wy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;i.uniform3fv(this.addr,e),ln(t,e)}}function My(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4fv(this.addr,e),ln(t,e)}}function Sy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(an(t,n))return;t0.set(n),i.uniformMatrix2fv(this.addr,!1,t0),ln(t,n)}}function Ty(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(an(t,n))return;e0.set(n),i.uniformMatrix3fv(this.addr,!1,e0),ln(t,n)}}function Ay(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(an(t,n))return;Qp.set(n),i.uniformMatrix4fv(this.addr,!1,Qp),ln(t,n)}}function Ey(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Cy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2iv(this.addr,e),ln(t,e)}}function Ry(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3iv(this.addr,e),ln(t,e)}}function Py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4iv(this.addr,e),ln(t,e)}}function Ly(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Iy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2uiv(this.addr,e),ln(t,e)}}function Dy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3uiv(this.addr,e),ln(t,e)}}function Ny(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4uiv(this.addr,e),ln(t,e)}}function Fy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Jp.compareFunction=Ju,r=Jp):r=p0,t.setTexture2D(e||r,s)}function Uy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||g0,s)}function zy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||v0,s)}function ky(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||m0,s)}function Oy(i){switch(i){case 5126:return _y;case 35664:return by;case 35665:return wy;case 35666:return My;case 35674:return Sy;case 35675:return Ty;case 35676:return Ay;case 5124:case 35670:return Ey;case 35667:case 35671:return Cy;case 35668:case 35672:return Ry;case 35669:case 35673:return Py;case 5125:return Ly;case 36294:return Iy;case 36295:return Dy;case 36296:return Ny;case 35678:case 36198:case 36298:case 36306:case 35682:return Fy;case 35679:case 36299:case 36307:return Uy;case 35680:case 36300:case 36308:case 36293:return zy;case 36289:case 36303:case 36311:case 36292:return ky}}function By(i,e){i.uniform1fv(this.addr,e)}function Vy(i,e){let t=Do(e,this.size,2);i.uniform2fv(this.addr,t)}function Gy(i,e){let t=Do(e,this.size,3);i.uniform3fv(this.addr,t)}function Hy(i,e){let t=Do(e,this.size,4);i.uniform4fv(this.addr,t)}function Wy(i,e){let t=Do(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function qy(i,e){let t=Do(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Xy(i,e){let t=Do(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Yy(i,e){i.uniform1iv(this.addr,e)}function $y(i,e){i.uniform2iv(this.addr,e)}function Zy(i,e){i.uniform3iv(this.addr,e)}function Jy(i,e){i.uniform4iv(this.addr,e)}function Ky(i,e){i.uniform1uiv(this.addr,e)}function jy(i,e){i.uniform2uiv(this.addr,e)}function Qy(i,e){i.uniform3uiv(this.addr,e)}function e2(i,e){i.uniform4uiv(this.addr,e)}function t2(i,e,t){let n=this.cache,s=e.length,r=uh(t,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||p0,r[o])}function n2(i,e,t){let n=this.cache,s=e.length,r=uh(t,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||g0,r[o])}function i2(i,e,t){let n=this.cache,s=e.length,r=uh(t,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||v0,r[o])}function s2(i,e,t){let n=this.cache,s=e.length,r=uh(t,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||m0,r[o])}function r2(i){switch(i){case 5126:return By;case 35664:return Vy;case 35665:return Gy;case 35666:return Hy;case 35674:return Wy;case 35675:return qy;case 35676:return Xy;case 5124:case 35670:return Yy;case 35667:case 35671:return $y;case 35668:case 35672:return Zy;case 35669:case 35673:return Jy;case 5125:return Ky;case 36294:return jy;case 36295:return Qy;case 36296:return e2;case 35678:case 36198:case 36298:case 36306:case 35682:return t2;case 35679:case 36299:case 36307:return n2;case 35680:case 36300:case 36308:case 36293:return i2;case 36289:case 36303:case 36311:case 36292:return s2}}var ff=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Oy(t.type)}},df=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=r2(t.type)}},pf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},uf=/(\w+)(\])?(\[|\.)?/g;function n0(i,e){i.seq.push(e),i.map[e.id]=e}function o2(i,e,t){let n=i.name,s=n.length;for(uf.lastIndex=0;;){let r=uf.exec(n),o=uf.lastIndex,a=r[1],u=r[2]==="]",l=r[3];if(u&&(a=a|0),l===void 0||l==="["&&o+2===s){n0(t,l===void 0?new ff(a,i,e):new df(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new pf(a),n0(t,h)),t=h}}}var Io=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);o2(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],u=n[a.id];u.needsUpdate!==!1&&a.setValue(e,u.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function i0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var a2=37297,l2=0;function c2(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var s0=new st;function h2(i){mt._getMatrix(s0,mt.workingColorSpace,i);let e=`mat3( ${s0.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case ga:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function r0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+c2(i.getShaderSource(e),a)}else return r}function u2(i,e){let t=h2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function f2(i,e){let t;switch(e){case gp:t="Linear";break;case vp:t="Reinhard";break;case xp:t="Cineon";break;case yp:t="ACESFilmic";break;case bp:t="AgX";break;case wp:t="Neutral";break;case _p:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var lh=new H;function d2(){mt.getLuminanceCoefficients(lh);let i=lh.x.toFixed(4),e=lh.y.toFixed(4),t=lh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function p2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($a).join(`
`)}function m2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function g2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function $a(i){return i!==""}function o0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function a0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var v2=/^[ \t]*#include +<([\w\d./]+)>/gm;function mf(i){return i.replace(v2,y2)}var x2=new Map;function y2(i,e){let t=lt[e];if(t===void 0){let n=x2.get(e);if(n!==void 0)t=lt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return mf(t)}var _2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function l0(i){return i.replace(_2,b2)}function b2(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function c0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function w2(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ku?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Kd?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ss&&(e="SHADOWMAP_TYPE_VSM"),e}function M2(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Sr:case Tr:e="ENVMAP_TYPE_CUBE";break;case Ga:e="ENVMAP_TYPE_CUBE_UV";break}return e}function S2(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Tr:e="ENVMAP_MODE_REFRACTION";break}return e}function T2(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Vu:e="ENVMAP_BLENDING_MULTIPLY";break;case pp:e="ENVMAP_BLENDING_MIX";break;case mp:e="ENVMAP_BLENDING_ADD";break}return e}function A2(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function E2(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,u=w2(t),l=M2(t),d=S2(t),h=T2(t),p=A2(t),c=p2(t),v=m2(r),m=s.createProgram(),g,f,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter($a).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter($a).join(`
`),f.length>0&&(f+=`
`)):(g=[c0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($a).join(`
`),f=[c0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hi?"#define TONE_MAPPING":"",t.toneMapping!==Hi?lt.tonemapping_pars_fragment:"",t.toneMapping!==Hi?f2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,u2("linearToOutputTexel",t.outputColorSpace),d2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($a).join(`
`)),o=mf(o),o=o0(o,t),o=a0(o,t),a=mf(a),a=o0(a,t),a=a0(a,t),o=l0(o),a=l0(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",t.glslVersion===Ku?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ku?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=x+g+o,y=x+f+a,A=i0(s,s.VERTEX_SHADER,_),T=i0(s,s.FRAGMENT_SHADER,y);s.attachShader(m,A),s.attachShader(m,T),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function E(R){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(m)||"",B=s.getShaderInfoLog(A)||"",U=s.getShaderInfoLog(T)||"",G=D.trim(),k=B.trim(),Y=U.trim(),V=!0,$=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,A,T);else{let ee=r0(s,A,"vertex"),K=r0(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+G+`
`+ee+`
`+K)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(k===""||Y==="")&&($=!1);$&&(R.diagnostics={runnable:V,programLog:G,vertexShader:{log:k,prefix:g},fragmentShader:{log:Y,prefix:f}})}s.deleteShader(A),s.deleteShader(T),b=new Io(s,m),S=g2(s,m)}let b;this.getUniforms=function(){return b===void 0&&E(this),b};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(m,a2)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=l2++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=A,this.fragmentShader=T,this}var C2=0,gf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vf(e),t.set(e,n)),n}},vf=class{constructor(e){this.id=C2++,this.code=e,this.usedTimes=0}};function R2(i,e,t,n,s,r,o){let a=new bo,u=new gf,l=new Set,d=[],h=s.logarithmicDepthBuffer,p=s.vertexTextures,c=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,w,R,D,B){let U=D.fog,G=B.geometry,k=S.isMeshStandardMaterial?D.environment:null,Y=(S.isMeshStandardMaterial?t:e).get(S.envMap||k),V=Y&&Y.mapping===Ga?Y.image.height:null,$=v[S.type];S.precision!==null&&(c=s.getMaxPrecision(S.precision),c!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",c,"instead."));let ee=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,K=ee!==void 0?ee.length:0,te=0;G.morphAttributes.position!==void 0&&(te=1),G.morphAttributes.normal!==void 0&&(te=2),G.morphAttributes.color!==void 0&&(te=3);let oe,L,le,q;if($){let vt=ls[$];oe=vt.vertexShader,L=vt.fragmentShader}else oe=S.vertexShader,L=S.fragmentShader,u.update(S),le=u.getVertexShaderID(S),q=u.getFragmentShaderID(S);let j=i.getRenderTarget(),ne=i.state.buffers.depth.getReversed(),_e=B.isInstancedMesh===!0,xe=B.isBatchedMesh===!0,ze=!!S.map,Re=!!S.matcap,F=!!Y,He=!!S.aoMap,ke=!!S.lightMap,Ue=!!S.bumpMap,X=!!S.normalMap,be=!!S.displacementMap,pe=!!S.emissiveMap,ve=!!S.metalnessMap,We=!!S.roughnessMap,Ae=S.anisotropy>0,N=S.clearcoat>0,C=S.dispersion>0,M=S.iridescence>0,P=S.sheen>0,J=S.transmission>0,W=Ae&&!!S.anisotropyMap,Q=N&&!!S.clearcoatMap,Z=N&&!!S.clearcoatNormalMap,ce=N&&!!S.clearcoatRoughnessMap,ae=M&&!!S.iridescenceMap,he=M&&!!S.iridescenceThicknessMap,we=P&&!!S.sheenColorMap,Pe=P&&!!S.sheenRoughnessMap,Ie=!!S.specularMap,ye=!!S.specularColorMap,Je=!!S.specularIntensityMap,z=J&&!!S.transmissionMap,me=J&&!!S.thicknessMap,Se=!!S.gradientMap,Le=!!S.alphaMap,Me=S.alphaTest>0,ge=!!S.alphaHash,Xe=!!S.extensions,tt=Hi;S.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(tt=i.toneMapping);let ct={shaderID:$,shaderType:S.type,shaderName:S.name,vertexShader:oe,fragmentShader:L,defines:S.defines,customVertexShaderID:le,customFragmentShaderID:q,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:c,batching:xe,batchingColor:xe&&B._colorsTexture!==null,instancing:_e,instancingColor:_e&&B.instanceColor!==null,instancingMorph:_e&&B.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:As,alphaToCoverage:!!S.alphaToCoverage,map:ze,matcap:Re,envMap:F,envMapMode:F&&Y.mapping,envMapCubeUVHeight:V,aoMap:He,lightMap:ke,bumpMap:Ue,normalMap:X,displacementMap:p&&be,emissiveMap:pe,normalMapObjectSpace:X&&S.normalMapType===Ep,normalMapTangentSpace:X&&S.normalMapType===Ap,metalnessMap:ve,roughnessMap:We,anisotropy:Ae,anisotropyMap:W,clearcoat:N,clearcoatMap:Q,clearcoatNormalMap:Z,clearcoatRoughnessMap:ce,dispersion:C,iridescence:M,iridescenceMap:ae,iridescenceThicknessMap:he,sheen:P,sheenColorMap:we,sheenRoughnessMap:Pe,specularMap:Ie,specularColorMap:ye,specularIntensityMap:Je,transmission:J,transmissionMap:z,thicknessMap:me,gradientMap:Se,opaque:S.transparent===!1&&S.blending===mr&&S.alphaToCoverage===!1,alphaMap:Le,alphaTest:Me,alphaHash:ge,combine:S.combine,mapUv:ze&&m(S.map.channel),aoMapUv:He&&m(S.aoMap.channel),lightMapUv:ke&&m(S.lightMap.channel),bumpMapUv:Ue&&m(S.bumpMap.channel),normalMapUv:X&&m(S.normalMap.channel),displacementMapUv:be&&m(S.displacementMap.channel),emissiveMapUv:pe&&m(S.emissiveMap.channel),metalnessMapUv:ve&&m(S.metalnessMap.channel),roughnessMapUv:We&&m(S.roughnessMap.channel),anisotropyMapUv:W&&m(S.anisotropyMap.channel),clearcoatMapUv:Q&&m(S.clearcoatMap.channel),clearcoatNormalMapUv:Z&&m(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&m(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ae&&m(S.iridescenceMap.channel),iridescenceThicknessMapUv:he&&m(S.iridescenceThicknessMap.channel),sheenColorMapUv:we&&m(S.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&m(S.sheenRoughnessMap.channel),specularMapUv:Ie&&m(S.specularMap.channel),specularColorMapUv:ye&&m(S.specularColorMap.channel),specularIntensityMapUv:Je&&m(S.specularIntensityMap.channel),transmissionMapUv:z&&m(S.transmissionMap.channel),thicknessMapUv:me&&m(S.thicknessMap.channel),alphaMapUv:Le&&m(S.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(X||Ae),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!G.attributes.uv&&(ze||Le),fog:!!U,useFog:S.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ne,skinning:B.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:te,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:tt,decodeVideoTexture:ze&&S.map.isVideoTexture===!0&&mt.getTransfer(S.map.colorSpace)===wt,decodeVideoTextureEmissive:pe&&S.emissiveMap.isVideoTexture===!0&&mt.getTransfer(S.emissiveMap.colorSpace)===wt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===At,flipSided:S.side===on,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Xe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&S.extensions.multiDraw===!0||xe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ct.vertexUv1s=l.has(1),ct.vertexUv2s=l.has(2),ct.vertexUv3s=l.has(3),l.clear(),ct}function f(S){let w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(let R in S.defines)w.push(R),w.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(x(w,S),_(w,S),w.push(i.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function x(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function _(S,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){let w=v[S.type],R;if(w){let D=ls[w];R=kp.clone(D.uniforms)}else R=S.uniforms;return R}function A(S,w){let R;for(let D=0,B=d.length;D<B;D++){let U=d[D];if(U.cacheKey===w){R=U,++R.usedTimes;break}}return R===void 0&&(R=new E2(i,w,S,r),d.push(R)),R}function T(S){if(--S.usedTimes===0){let w=d.indexOf(S);d[w]=d[d.length-1],d.pop(),S.destroy()}}function E(S){u.remove(S)}function b(){u.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:y,acquireProgram:A,releaseProgram:T,releaseShaderCache:E,programs:d,dispose:b}}function P2(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,u){i.get(o)[a]=u}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function L2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function h0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function u0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,p,c,v,m,g){let f=i[e];return f===void 0?(f={id:h.id,object:h,geometry:p,material:c,groupOrder:v,renderOrder:h.renderOrder,z:m,group:g},i[e]=f):(f.id=h.id,f.object=h,f.geometry=p,f.material=c,f.groupOrder=v,f.renderOrder=h.renderOrder,f.z=m,f.group=g),e++,f}function a(h,p,c,v,m,g){let f=o(h,p,c,v,m,g);c.transmission>0?n.push(f):c.transparent===!0?s.push(f):t.push(f)}function u(h,p,c,v,m,g){let f=o(h,p,c,v,m,g);c.transmission>0?n.unshift(f):c.transparent===!0?s.unshift(f):t.unshift(f)}function l(h,p){t.length>1&&t.sort(h||L2),n.length>1&&n.sort(p||h0),s.length>1&&s.sort(p||h0)}function d(){for(let h=e,p=i.length;h<p;h++){let c=i[h];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:u,finish:d,sort:l}}function I2(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new u0,i.set(n,[o])):s>=r.length?(o=new u0,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function D2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new ft};break;case"SpotLight":t={position:new H,direction:new H,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new ft,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":t={color:new ft,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function N2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var F2=0;function U2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function z2(i){let e=new D2,t=N2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new H);let s=new H,r=new dt,o=new dt;function a(l){let d=0,h=0,p=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let c=0,v=0,m=0,g=0,f=0,x=0,_=0,y=0,A=0,T=0,E=0;l.sort(U2);for(let S=0,w=l.length;S<w;S++){let R=l[S],D=R.color,B=R.intensity,U=R.distance,G=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)d+=D.r*B,h+=D.g*B,p+=D.b*B;else if(R.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(R.sh.coefficients[k],B);E++}else if(R.isDirectionalLight){let k=e.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Y=R.shadow,V=t.get(R);V.shadowIntensity=Y.intensity,V.shadowBias=Y.bias,V.shadowNormalBias=Y.normalBias,V.shadowRadius=Y.radius,V.shadowMapSize=Y.mapSize,n.directionalShadow[c]=V,n.directionalShadowMap[c]=G,n.directionalShadowMatrix[c]=R.shadow.matrix,x++}n.directional[c]=k,c++}else if(R.isSpotLight){let k=e.get(R);k.position.setFromMatrixPosition(R.matrixWorld),k.color.copy(D).multiplyScalar(B),k.distance=U,k.coneCos=Math.cos(R.angle),k.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),k.decay=R.decay,n.spot[m]=k;let Y=R.shadow;if(R.map&&(n.spotLightMap[A]=R.map,A++,Y.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[m]=Y.matrix,R.castShadow){let V=t.get(R);V.shadowIntensity=Y.intensity,V.shadowBias=Y.bias,V.shadowNormalBias=Y.normalBias,V.shadowRadius=Y.radius,V.shadowMapSize=Y.mapSize,n.spotShadow[m]=V,n.spotShadowMap[m]=G,y++}m++}else if(R.isRectAreaLight){let k=e.get(R);k.color.copy(D).multiplyScalar(B),k.halfWidth.set(R.width*.5,0,0),k.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=k,g++}else if(R.isPointLight){let k=e.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),k.distance=R.distance,k.decay=R.decay,R.castShadow){let Y=R.shadow,V=t.get(R);V.shadowIntensity=Y.intensity,V.shadowBias=Y.bias,V.shadowNormalBias=Y.normalBias,V.shadowRadius=Y.radius,V.shadowMapSize=Y.mapSize,V.shadowCameraNear=Y.camera.near,V.shadowCameraFar=Y.camera.far,n.pointShadow[v]=V,n.pointShadowMap[v]=G,n.pointShadowMatrix[v]=R.shadow.matrix,_++}n.point[v]=k,v++}else if(R.isHemisphereLight){let k=e.get(R);k.skyColor.copy(R.color).multiplyScalar(B),k.groundColor.copy(R.groundColor).multiplyScalar(B),n.hemi[f]=k,f++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=p;let b=n.hash;(b.directionalLength!==c||b.pointLength!==v||b.spotLength!==m||b.rectAreaLength!==g||b.hemiLength!==f||b.numDirectionalShadows!==x||b.numPointShadows!==_||b.numSpotShadows!==y||b.numSpotMaps!==A||b.numLightProbes!==E)&&(n.directional.length=c,n.spot.length=m,n.rectArea.length=g,n.point.length=v,n.hemi.length=f,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+A-T,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=E,b.directionalLength=c,b.pointLength=v,b.spotLength=m,b.rectAreaLength=g,b.hemiLength=f,b.numDirectionalShadows=x,b.numPointShadows=_,b.numSpotShadows=y,b.numSpotMaps=A,b.numLightProbes=E,n.version=F2++)}function u(l,d){let h=0,p=0,c=0,v=0,m=0,g=d.matrixWorldInverse;for(let f=0,x=l.length;f<x;f++){let _=l[f];if(_.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),h++}else if(_.isSpotLight){let y=n.spot[c];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),c++}else if(_.isRectAreaLight){let y=n.rectArea[v];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),v++}else if(_.isPointLight){let y=n.point[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),p++}else if(_.isHemisphereLight){let y=n.hemi[m];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(g),m++}}}return{setup:a,setupView:u,state:n}}function f0(i){let e=new z2(i),t=[],n=[];function s(d){l.camera=d,t.length=0,n.length=0}function r(d){t.push(d)}function o(d){n.push(d)}function a(){e.setup(t)}function u(d){e.setupView(t,d)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:u,pushLight:r,pushShadow:o}}function k2(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new f0(i),e.set(s,[a])):r>=o.length?(a=new f0(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var O2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,B2=`uniform sampler2D shadow_pass;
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
}`;function V2(i,e,t){let n=new Aa,s=new De,r=new De,o=new Dt,a=new sc({depthPacking:Tp}),u=new rc,l={},d=t.maxTextureSize,h={[Gi]:on,[on]:Gi,[At]:At},p=new Nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:O2,fragmentShader:B2}),c=p.clone();c.defines.HORIZONTAL_PASS=1;let v=new it;v.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new Fe(v,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ku;let f=this.type;this.render=function(T,E,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let S=i.getRenderTarget(),w=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Ps),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let B=f!==ss&&this.type===ss,U=f===ss&&this.type!==ss;for(let G=0,k=T.length;G<k;G++){let Y=T[G],V=Y.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let $=V.getFrameExtents();if(s.multiply($),r.copy(V.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/$.x),s.x=r.x*$.x,V.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/$.y),s.y=r.y*$.y,V.mapSize.y=r.y)),V.map===null||B===!0||U===!0){let K=this.type!==ss?{minFilter:qn,magFilter:qn}:{};V.map!==null&&V.map.dispose(),V.map=new Rt(s.x,s.y,K),V.map.texture.name=Y.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let ee=V.getViewportCount();for(let K=0;K<ee;K++){let te=V.getViewport(K);o.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),D.viewport(o),V.updateMatrices(Y,K),n=V.getFrustum(),y(E,b,V.camera,Y,this.type)}V.isPointLightShadow!==!0&&this.type===ss&&x(V,b),V.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(S,w,R)};function x(T,E){let b=e.update(m);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,c.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,c.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Rt(s.x,s.y)),p.uniforms.shadow_pass.value=T.map.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(E,null,b,p,m,null),c.uniforms.shadow_pass.value=T.mapPass.texture,c.uniforms.resolution.value=T.mapSize,c.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(E,null,b,c,m,null)}function _(T,E,b,S){let w=null,R=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)w=R;else if(w=b.isPointLight===!0?u:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let D=w.uuid,B=E.uuid,U=l[D];U===void 0&&(U={},l[D]=U);let G=U[B];G===void 0&&(G=w.clone(),U[B]=G,E.addEventListener("dispose",A)),w=G}if(w.visible=E.visible,w.wireframe=E.wireframe,S===ss?w.side=E.shadowSide!==null?E.shadowSide:E.side:w.side=E.shadowSide!==null?E.shadowSide:h[E.side],w.alphaMap=E.alphaMap,w.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,w.map=E.map,w.clipShadows=E.clipShadows,w.clippingPlanes=E.clippingPlanes,w.clipIntersection=E.clipIntersection,w.displacementMap=E.displacementMap,w.displacementScale=E.displacementScale,w.displacementBias=E.displacementBias,w.wireframeLinewidth=E.wireframeLinewidth,w.linewidth=E.linewidth,b.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let D=i.properties.get(w);D.light=b}return w}function y(T,E,b,S,w){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&w===ss)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let B=e.update(T),U=T.material;if(Array.isArray(U)){let G=B.groups;for(let k=0,Y=G.length;k<Y;k++){let V=G[k],$=U[V.materialIndex];if($&&$.visible){let ee=_(T,$,S,w);T.onBeforeShadow(i,T,E,b,B,ee,V),i.renderBufferDirect(b,null,B,ee,T,V),T.onAfterShadow(i,T,E,b,B,ee,V)}}}else if(U.visible){let G=_(T,U,S,w);T.onBeforeShadow(i,T,E,b,B,G,null),i.renderBufferDirect(b,null,B,G,T,null),T.onAfterShadow(i,T,E,b,B,G,null)}}let D=T.children;for(let B=0,U=D.length;B<U;B++)y(D[B],E,b,S,w)}function A(T){T.target.removeEventListener("dispose",A);for(let b in l){let S=l[b],w=T.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}var G2={[gc]:vc,[xc]:bc,[yc]:wc,[gr]:_c,[vc]:gc,[bc]:xc,[wc]:yc,[_c]:gr};function H2(i,e){function t(){let z=!1,me=new Dt,Se=null,Le=new Dt(0,0,0,0);return{setMask:function(Me){Se!==Me&&!z&&(i.colorMask(Me,Me,Me,Me),Se=Me)},setLocked:function(Me){z=Me},setClear:function(Me,ge,Xe,tt,ct){ct===!0&&(Me*=tt,ge*=tt,Xe*=tt),me.set(Me,ge,Xe,tt),Le.equals(me)===!1&&(i.clearColor(Me,ge,Xe,tt),Le.copy(me))},reset:function(){z=!1,Se=null,Le.set(-1,0,0,0)}}}function n(){let z=!1,me=!1,Se=null,Le=null,Me=null;return{setReversed:function(ge){if(me!==ge){let Xe=e.get("EXT_clip_control");ge?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),me=ge;let tt=Me;Me=null,this.setClear(tt)}},getReversed:function(){return me},setTest:function(ge){ge?j(i.DEPTH_TEST):ne(i.DEPTH_TEST)},setMask:function(ge){Se!==ge&&!z&&(i.depthMask(ge),Se=ge)},setFunc:function(ge){if(me&&(ge=G2[ge]),Le!==ge){switch(ge){case gc:i.depthFunc(i.NEVER);break;case vc:i.depthFunc(i.ALWAYS);break;case xc:i.depthFunc(i.LESS);break;case gr:i.depthFunc(i.LEQUAL);break;case yc:i.depthFunc(i.EQUAL);break;case _c:i.depthFunc(i.GEQUAL);break;case bc:i.depthFunc(i.GREATER);break;case wc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Le=ge}},setLocked:function(ge){z=ge},setClear:function(ge){Me!==ge&&(me&&(ge=1-ge),i.clearDepth(ge),Me=ge)},reset:function(){z=!1,Se=null,Le=null,Me=null,me=!1}}}function s(){let z=!1,me=null,Se=null,Le=null,Me=null,ge=null,Xe=null,tt=null,ct=null;return{setTest:function(vt){z||(vt?j(i.STENCIL_TEST):ne(i.STENCIL_TEST))},setMask:function(vt){me!==vt&&!z&&(i.stencilMask(vt),me=vt)},setFunc:function(vt,_i,ii){(Se!==vt||Le!==_i||Me!==ii)&&(i.stencilFunc(vt,_i,ii),Se=vt,Le=_i,Me=ii)},setOp:function(vt,_i,ii){(ge!==vt||Xe!==_i||tt!==ii)&&(i.stencilOp(vt,_i,ii),ge=vt,Xe=_i,tt=ii)},setLocked:function(vt){z=vt},setClear:function(vt){ct!==vt&&(i.clearStencil(vt),ct=vt)},reset:function(){z=!1,me=null,Se=null,Le=null,Me=null,ge=null,Xe=null,tt=null,ct=null}}}let r=new t,o=new n,a=new s,u=new WeakMap,l=new WeakMap,d={},h={},p=new WeakMap,c=[],v=null,m=!1,g=null,f=null,x=null,_=null,y=null,A=null,T=null,E=new ft(0,0,0),b=0,S=!1,w=null,R=null,D=null,B=null,U=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Y=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(V)[1]),k=Y>=1):V.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),k=Y>=2);let $=null,ee={},K=i.getParameter(i.SCISSOR_BOX),te=i.getParameter(i.VIEWPORT),oe=new Dt().fromArray(K),L=new Dt().fromArray(te);function le(z,me,Se,Le){let Me=new Uint8Array(4),ge=i.createTexture();i.bindTexture(z,ge),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xe=0;Xe<Se;Xe++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,Le,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(me+Xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return ge}let q={};q[i.TEXTURE_2D]=le(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(gr),Ue(!1),X(zu),j(i.CULL_FACE),He(Ps);function j(z){d[z]!==!0&&(i.enable(z),d[z]=!0)}function ne(z){d[z]!==!1&&(i.disable(z),d[z]=!1)}function _e(z,me){return h[z]!==me?(i.bindFramebuffer(z,me),h[z]=me,z===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=me),z===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=me),!0):!1}function xe(z,me){let Se=c,Le=!1;if(z){Se=p.get(me),Se===void 0&&(Se=[],p.set(me,Se));let Me=z.textures;if(Se.length!==Me.length||Se[0]!==i.COLOR_ATTACHMENT0){for(let ge=0,Xe=Me.length;ge<Xe;ge++)Se[ge]=i.COLOR_ATTACHMENT0+ge;Se.length=Me.length,Le=!0}}else Se[0]!==i.BACK&&(Se[0]=i.BACK,Le=!0);Le&&i.drawBuffers(Se)}function ze(z){return v!==z?(i.useProgram(z),v=z,!0):!1}let Re={[er]:i.FUNC_ADD,[jd]:i.FUNC_SUBTRACT,[Qd]:i.FUNC_REVERSE_SUBTRACT};Re[ep]=i.MIN,Re[tp]=i.MAX;let F={[np]:i.ZERO,[Ls]:i.ONE,[ip]:i.SRC_COLOR,[po]:i.SRC_ALPHA,[cp]:i.SRC_ALPHA_SATURATE,[ap]:i.DST_COLOR,[rp]:i.DST_ALPHA,[sp]:i.ONE_MINUS_SRC_COLOR,[Qi]:i.ONE_MINUS_SRC_ALPHA,[lp]:i.ONE_MINUS_DST_COLOR,[op]:i.ONE_MINUS_DST_ALPHA,[hp]:i.CONSTANT_COLOR,[up]:i.ONE_MINUS_CONSTANT_COLOR,[fp]:i.CONSTANT_ALPHA,[dp]:i.ONE_MINUS_CONSTANT_ALPHA};function He(z,me,Se,Le,Me,ge,Xe,tt,ct,vt){if(z===Ps){m===!0&&(ne(i.BLEND),m=!1);return}if(m===!1&&(j(i.BLEND),m=!0),z!==rs){if(z!==g||vt!==S){if((f!==er||y!==er)&&(i.blendEquation(i.FUNC_ADD),f=er,y=er),vt)switch(z){case mr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mr:i.blendFunc(i.ONE,i.ONE);break;case Ou:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case mr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ou:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}x=null,_=null,A=null,T=null,E.set(0,0,0),b=0,g=z,S=vt}return}Me=Me||me,ge=ge||Se,Xe=Xe||Le,(me!==f||Me!==y)&&(i.blendEquationSeparate(Re[me],Re[Me]),f=me,y=Me),(Se!==x||Le!==_||ge!==A||Xe!==T)&&(i.blendFuncSeparate(F[Se],F[Le],F[ge],F[Xe]),x=Se,_=Le,A=ge,T=Xe),(tt.equals(E)===!1||ct!==b)&&(i.blendColor(tt.r,tt.g,tt.b,ct),E.copy(tt),b=ct),g=z,S=!1}function ke(z,me){z.side===At?ne(i.CULL_FACE):j(i.CULL_FACE);let Se=z.side===on;me&&(Se=!Se),Ue(Se),z.blending===mr&&z.transparent===!1?He(Ps):He(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let Le=z.stencilWrite;a.setTest(Le),Le&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),pe(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(z){w!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),w=z)}function X(z){z!==Zd?(j(i.CULL_FACE),z!==R&&(z===zu?i.cullFace(i.BACK):z===Jd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ne(i.CULL_FACE),R=z}function be(z){z!==D&&(k&&i.lineWidth(z),D=z)}function pe(z,me,Se){z?(j(i.POLYGON_OFFSET_FILL),(B!==me||U!==Se)&&(i.polygonOffset(me,Se),B=me,U=Se)):ne(i.POLYGON_OFFSET_FILL)}function ve(z){z?j(i.SCISSOR_TEST):ne(i.SCISSOR_TEST)}function We(z){z===void 0&&(z=i.TEXTURE0+G-1),$!==z&&(i.activeTexture(z),$=z)}function Ae(z,me,Se){Se===void 0&&($===null?Se=i.TEXTURE0+G-1:Se=$);let Le=ee[Se];Le===void 0&&(Le={type:void 0,texture:void 0},ee[Se]=Le),(Le.type!==z||Le.texture!==me)&&($!==Se&&(i.activeTexture(Se),$=Se),i.bindTexture(z,me||q[z]),Le.type=z,Le.texture=me)}function N(){let z=ee[$];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function C(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function M(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function P(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function J(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function W(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Q(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Z(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ce(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ae(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function he(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function we(z){oe.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),oe.copy(z))}function Pe(z){L.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),L.copy(z))}function Ie(z,me){let Se=l.get(me);Se===void 0&&(Se=new WeakMap,l.set(me,Se));let Le=Se.get(z);Le===void 0&&(Le=i.getUniformBlockIndex(me,z.name),Se.set(z,Le))}function ye(z,me){let Le=l.get(me).get(z);u.get(me)!==Le&&(i.uniformBlockBinding(me,Le,z.__bindingPointIndex),u.set(me,Le))}function Je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},$=null,ee={},h={},p=new WeakMap,c=[],v=null,m=!1,g=null,f=null,x=null,_=null,y=null,A=null,T=null,E=new ft(0,0,0),b=0,S=!1,w=null,R=null,D=null,B=null,U=null,oe.set(0,0,i.canvas.width,i.canvas.height),L.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:ne,bindFramebuffer:_e,drawBuffers:xe,useProgram:ze,setBlending:He,setMaterial:ke,setFlipSided:Ue,setCullFace:X,setLineWidth:be,setPolygonOffset:pe,setScissorTest:ve,activeTexture:We,bindTexture:Ae,unbindTexture:N,compressedTexImage2D:C,compressedTexImage3D:M,texImage2D:ae,texImage3D:he,updateUBOMapping:Ie,uniformBlockBinding:ye,texStorage2D:Z,texStorage3D:ce,texSubImage2D:P,texSubImage3D:J,compressedTexSubImage2D:W,compressedTexSubImage3D:Q,scissor:we,viewport:Pe,reset:Je}}function W2(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new De,d=new WeakMap,h,p=new WeakMap,c=!1;try{c=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(N,C){return c?new OffscreenCanvas(N,C):xa("canvas")}function m(N,C,M){let P=1,J=Ae(N);if((J.width>M||J.height>M)&&(P=M/Math.max(J.width,J.height)),P<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let W=Math.floor(P*J.width),Q=Math.floor(P*J.height);h===void 0&&(h=v(W,Q));let Z=C?v(W,Q):h;return Z.width=W,Z.height=Q,Z.getContext("2d").drawImage(N,0,0,W,Q),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+W+"x"+Q+")."),Z}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),N;return N}function g(N){return N.generateMipmaps}function f(N){i.generateMipmap(N)}function x(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(N,C,M,P,J=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let W=C;if(C===i.RED&&(M===i.FLOAT&&(W=i.R32F),M===i.HALF_FLOAT&&(W=i.R16F),M===i.UNSIGNED_BYTE&&(W=i.R8)),C===i.RED_INTEGER&&(M===i.UNSIGNED_BYTE&&(W=i.R8UI),M===i.UNSIGNED_SHORT&&(W=i.R16UI),M===i.UNSIGNED_INT&&(W=i.R32UI),M===i.BYTE&&(W=i.R8I),M===i.SHORT&&(W=i.R16I),M===i.INT&&(W=i.R32I)),C===i.RG&&(M===i.FLOAT&&(W=i.RG32F),M===i.HALF_FLOAT&&(W=i.RG16F),M===i.UNSIGNED_BYTE&&(W=i.RG8)),C===i.RG_INTEGER&&(M===i.UNSIGNED_BYTE&&(W=i.RG8UI),M===i.UNSIGNED_SHORT&&(W=i.RG16UI),M===i.UNSIGNED_INT&&(W=i.RG32UI),M===i.BYTE&&(W=i.RG8I),M===i.SHORT&&(W=i.RG16I),M===i.INT&&(W=i.RG32I)),C===i.RGB_INTEGER&&(M===i.UNSIGNED_BYTE&&(W=i.RGB8UI),M===i.UNSIGNED_SHORT&&(W=i.RGB16UI),M===i.UNSIGNED_INT&&(W=i.RGB32UI),M===i.BYTE&&(W=i.RGB8I),M===i.SHORT&&(W=i.RGB16I),M===i.INT&&(W=i.RGB32I)),C===i.RGBA_INTEGER&&(M===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),M===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),M===i.UNSIGNED_INT&&(W=i.RGBA32UI),M===i.BYTE&&(W=i.RGBA8I),M===i.SHORT&&(W=i.RGBA16I),M===i.INT&&(W=i.RGBA32I)),C===i.RGB&&(M===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),M===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),C===i.RGBA){let Q=J?ga:mt.getTransfer(P);M===i.FLOAT&&(W=i.RGBA32F),M===i.HALF_FLOAT&&(W=i.RGBA16F),M===i.UNSIGNED_BYTE&&(W=Q===wt?i.SRGB8_ALPHA8:i.RGBA8),M===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),M===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function y(N,C){let M;return N?C===null||C===os||C===Eo?M=i.DEPTH24_STENCIL8:C===fi?M=i.DEPTH32F_STENCIL8:C===Ao&&(M=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===os||C===Eo?M=i.DEPTH_COMPONENT24:C===fi?M=i.DEPTH_COMPONENT32F:C===Ao&&(M=i.DEPTH_COMPONENT16),M}function A(N,C){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==qn&&N.minFilter!==Ct?Math.log2(Math.max(C.width,C.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?C.mipmaps.length:1}function T(N){let C=N.target;C.removeEventListener("dispose",T),b(C),C.isVideoTexture&&d.delete(C)}function E(N){let C=N.target;C.removeEventListener("dispose",E),w(C)}function b(N){let C=n.get(N);if(C.__webglInit===void 0)return;let M=N.source,P=p.get(M);if(P){let J=P[C.__cacheKey];J.usedTimes--,J.usedTimes===0&&S(N),Object.keys(P).length===0&&p.delete(M)}n.remove(N)}function S(N){let C=n.get(N);i.deleteTexture(C.__webglTexture);let M=N.source,P=p.get(M);delete P[C.__cacheKey],o.memory.textures--}function w(N){let C=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let P=0;P<6;P++){if(Array.isArray(C.__webglFramebuffer[P]))for(let J=0;J<C.__webglFramebuffer[P].length;J++)i.deleteFramebuffer(C.__webglFramebuffer[P][J]);else i.deleteFramebuffer(C.__webglFramebuffer[P]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[P])}else{if(Array.isArray(C.__webglFramebuffer))for(let P=0;P<C.__webglFramebuffer.length;P++)i.deleteFramebuffer(C.__webglFramebuffer[P]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let P=0;P<C.__webglColorRenderbuffer.length;P++)C.__webglColorRenderbuffer[P]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[P]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let M=N.textures;for(let P=0,J=M.length;P<J;P++){let W=n.get(M[P]);W.__webglTexture&&(i.deleteTexture(W.__webglTexture),o.memory.textures--),n.remove(M[P])}n.remove(N)}let R=0;function D(){R=0}function B(){let N=R;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),R+=1,N}function U(N){let C=[];return C.push(N.wrapS),C.push(N.wrapT),C.push(N.wrapR||0),C.push(N.magFilter),C.push(N.minFilter),C.push(N.anisotropy),C.push(N.internalFormat),C.push(N.format),C.push(N.type),C.push(N.generateMipmaps),C.push(N.premultiplyAlpha),C.push(N.flipY),C.push(N.unpackAlignment),C.push(N.colorSpace),C.join()}function G(N,C){let M=n.get(N);if(N.isVideoTexture&&ve(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&M.__version!==N.version){let P=N.image;if(P===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(P.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(M,N,C);return}}else N.isExternalTexture&&(M.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,M.__webglTexture,i.TEXTURE0+C)}function k(N,C){let M=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&M.__version!==N.version){q(M,N,C);return}t.bindTexture(i.TEXTURE_2D_ARRAY,M.__webglTexture,i.TEXTURE0+C)}function Y(N,C){let M=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&M.__version!==N.version){q(M,N,C);return}t.bindTexture(i.TEXTURE_3D,M.__webglTexture,i.TEXTURE0+C)}function V(N,C){let M=n.get(N);if(N.version>0&&M.__version!==N.version){j(M,N,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,M.__webglTexture,i.TEXTURE0+C)}let $={[Wn]:i.REPEAT,[Ki]:i.CLAMP_TO_EDGE,[Wl]:i.MIRRORED_REPEAT},ee={[qn]:i.NEAREST,[Mp]:i.NEAREST_MIPMAP_NEAREST,[Ha]:i.NEAREST_MIPMAP_LINEAR,[Ct]:i.LINEAR,[Tc]:i.LINEAR_MIPMAP_NEAREST,[Wt]:i.LINEAR_MIPMAP_LINEAR},K={[Cp]:i.NEVER,[Np]:i.ALWAYS,[Rp]:i.LESS,[Ju]:i.LEQUAL,[Pp]:i.EQUAL,[Dp]:i.GEQUAL,[Lp]:i.GREATER,[Ip]:i.NOTEQUAL};function te(N,C){if(C.type===fi&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Ct||C.magFilter===Tc||C.magFilter===Ha||C.magFilter===Wt||C.minFilter===Ct||C.minFilter===Tc||C.minFilter===Ha||C.minFilter===Wt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,$[C.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,$[C.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,$[C.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,ee[C.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,ee[C.minFilter]),C.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,K[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===qn||C.minFilter!==Ha&&C.minFilter!==Wt||C.type===fi&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let M=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,M.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function oe(N,C){let M=!1;N.__webglInit===void 0&&(N.__webglInit=!0,C.addEventListener("dispose",T));let P=C.source,J=p.get(P);J===void 0&&(J={},p.set(P,J));let W=U(C);if(W!==N.__cacheKey){J[W]===void 0&&(J[W]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,M=!0),J[W].usedTimes++;let Q=J[N.__cacheKey];Q!==void 0&&(J[N.__cacheKey].usedTimes--,Q.usedTimes===0&&S(C)),N.__cacheKey=W,N.__webglTexture=J[W].texture}return M}function L(N,C,M){return Math.floor(Math.floor(N/M)/C)}function le(N,C,M,P){let W=N.updateRanges;if(W.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,M,P,C.data);else{W.sort((he,we)=>he.start-we.start);let Q=0;for(let he=1;he<W.length;he++){let we=W[Q],Pe=W[he],Ie=we.start+we.count,ye=L(Pe.start,C.width,4),Je=L(we.start,C.width,4);Pe.start<=Ie+1&&ye===Je&&L(Pe.start+Pe.count-1,C.width,4)===ye?we.count=Math.max(we.count,Pe.start+Pe.count-we.start):(++Q,W[Q]=Pe)}W.length=Q+1;let Z=i.getParameter(i.UNPACK_ROW_LENGTH),ce=i.getParameter(i.UNPACK_SKIP_PIXELS),ae=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let he=0,we=W.length;he<we;he++){let Pe=W[he],Ie=Math.floor(Pe.start/4),ye=Math.ceil(Pe.count/4),Je=Ie%C.width,z=Math.floor(Ie/C.width),me=ye,Se=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Je),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),t.texSubImage2D(i.TEXTURE_2D,0,Je,z,me,Se,M,P,C.data)}N.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Z),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),i.pixelStorei(i.UNPACK_SKIP_ROWS,ae)}}function q(N,C,M){let P=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(P=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(P=i.TEXTURE_3D);let J=oe(N,C),W=C.source;t.bindTexture(P,N.__webglTexture,i.TEXTURE0+M);let Q=n.get(W);if(W.version!==Q.__version||J===!0){t.activeTexture(i.TEXTURE0+M);let Z=mt.getPrimaries(mt.workingColorSpace),ce=C.colorSpace===Wi?null:mt.getPrimaries(C.colorSpace),ae=C.colorSpace===Wi||Z===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let he=m(C.image,!1,s.maxTextureSize);he=We(C,he);let we=r.convert(C.format,C.colorSpace),Pe=r.convert(C.type),Ie=_(C.internalFormat,we,Pe,C.colorSpace,C.isVideoTexture);te(P,C);let ye,Je=C.mipmaps,z=C.isVideoTexture!==!0,me=Q.__version===void 0||J===!0,Se=W.dataReady,Le=A(C,he);if(C.isDepthTexture)Ie=y(C.format===Co,C.type),me&&(z?t.texStorage2D(i.TEXTURE_2D,1,Ie,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,Ie,he.width,he.height,0,we,Pe,null));else if(C.isDataTexture)if(Je.length>0){z&&me&&t.texStorage2D(i.TEXTURE_2D,Le,Ie,Je[0].width,Je[0].height);for(let Me=0,ge=Je.length;Me<ge;Me++)ye=Je[Me],z?Se&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,ye.width,ye.height,we,Pe,ye.data):t.texImage2D(i.TEXTURE_2D,Me,Ie,ye.width,ye.height,0,we,Pe,ye.data);C.generateMipmaps=!1}else z?(me&&t.texStorage2D(i.TEXTURE_2D,Le,Ie,he.width,he.height),Se&&le(C,he,we,Pe)):t.texImage2D(i.TEXTURE_2D,0,Ie,he.width,he.height,0,we,Pe,he.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){z&&me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,Ie,Je[0].width,Je[0].height,he.depth);for(let Me=0,ge=Je.length;Me<ge;Me++)if(ye=Je[Me],C.format!==mn)if(we!==null)if(z){if(Se)if(C.layerUpdates.size>0){let Xe=rf(ye.width,ye.height,C.format,C.type);for(let tt of C.layerUpdates){let ct=ye.data.subarray(tt*Xe/ye.data.BYTES_PER_ELEMENT,(tt+1)*Xe/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,tt,ye.width,ye.height,1,we,ct)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,ye.width,ye.height,he.depth,we,ye.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,Ie,ye.width,ye.height,he.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?Se&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,ye.width,ye.height,he.depth,we,Pe,ye.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,Ie,ye.width,ye.height,he.depth,0,we,Pe,ye.data)}else{z&&me&&t.texStorage2D(i.TEXTURE_2D,Le,Ie,Je[0].width,Je[0].height);for(let Me=0,ge=Je.length;Me<ge;Me++)ye=Je[Me],C.format!==mn?we!==null?z?Se&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,ye.width,ye.height,we,ye.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,Ie,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?Se&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,ye.width,ye.height,we,Pe,ye.data):t.texImage2D(i.TEXTURE_2D,Me,Ie,ye.width,ye.height,0,we,Pe,ye.data)}else if(C.isDataArrayTexture)if(z){if(me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,Ie,he.width,he.height,he.depth),Se)if(C.layerUpdates.size>0){let Me=rf(he.width,he.height,C.format,C.type);for(let ge of C.layerUpdates){let Xe=he.data.subarray(ge*Me/he.data.BYTES_PER_ELEMENT,(ge+1)*Me/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ge,he.width,he.height,1,we,Pe,Xe)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,we,Pe,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ie,he.width,he.height,he.depth,0,we,Pe,he.data);else if(C.isData3DTexture)z?(me&&t.texStorage3D(i.TEXTURE_3D,Le,Ie,he.width,he.height,he.depth),Se&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,we,Pe,he.data)):t.texImage3D(i.TEXTURE_3D,0,Ie,he.width,he.height,he.depth,0,we,Pe,he.data);else if(C.isFramebufferTexture){if(me)if(z)t.texStorage2D(i.TEXTURE_2D,Le,Ie,he.width,he.height);else{let Me=he.width,ge=he.height;for(let Xe=0;Xe<Le;Xe++)t.texImage2D(i.TEXTURE_2D,Xe,Ie,Me,ge,0,we,Pe,null),Me>>=1,ge>>=1}}else if(Je.length>0){if(z&&me){let Me=Ae(Je[0]);t.texStorage2D(i.TEXTURE_2D,Le,Ie,Me.width,Me.height)}for(let Me=0,ge=Je.length;Me<ge;Me++)ye=Je[Me],z?Se&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,we,Pe,ye):t.texImage2D(i.TEXTURE_2D,Me,Ie,we,Pe,ye);C.generateMipmaps=!1}else if(z){if(me){let Me=Ae(he);t.texStorage2D(i.TEXTURE_2D,Le,Ie,Me.width,Me.height)}Se&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,Pe,he)}else t.texImage2D(i.TEXTURE_2D,0,Ie,we,Pe,he);g(C)&&f(P),Q.__version=W.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function j(N,C,M){if(C.image.length!==6)return;let P=oe(N,C),J=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+M);let W=n.get(J);if(J.version!==W.__version||P===!0){t.activeTexture(i.TEXTURE0+M);let Q=mt.getPrimaries(mt.workingColorSpace),Z=C.colorSpace===Wi?null:mt.getPrimaries(C.colorSpace),ce=C.colorSpace===Wi||Q===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let ae=C.isCompressedTexture||C.image[0].isCompressedTexture,he=C.image[0]&&C.image[0].isDataTexture,we=[];for(let ge=0;ge<6;ge++)!ae&&!he?we[ge]=m(C.image[ge],!0,s.maxCubemapSize):we[ge]=he?C.image[ge].image:C.image[ge],we[ge]=We(C,we[ge]);let Pe=we[0],Ie=r.convert(C.format,C.colorSpace),ye=r.convert(C.type),Je=_(C.internalFormat,Ie,ye,C.colorSpace),z=C.isVideoTexture!==!0,me=W.__version===void 0||P===!0,Se=J.dataReady,Le=A(C,Pe);te(i.TEXTURE_CUBE_MAP,C);let Me;if(ae){z&&me&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,Je,Pe.width,Pe.height);for(let ge=0;ge<6;ge++){Me=we[ge].mipmaps;for(let Xe=0;Xe<Me.length;Xe++){let tt=Me[Xe];C.format!==mn?Ie!==null?z?Se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe,0,0,tt.width,tt.height,Ie,tt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe,Je,tt.width,tt.height,0,tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe,0,0,tt.width,tt.height,Ie,ye,tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe,Je,tt.width,tt.height,0,Ie,ye,tt.data)}}}else{if(Me=C.mipmaps,z&&me){Me.length>0&&Le++;let ge=Ae(we[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,Je,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(he){z?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,we[ge].width,we[ge].height,Ie,ye,we[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,Je,we[ge].width,we[ge].height,0,Ie,ye,we[ge].data);for(let Xe=0;Xe<Me.length;Xe++){let ct=Me[Xe].image[ge].image;z?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe+1,0,0,ct.width,ct.height,Ie,ye,ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe+1,Je,ct.width,ct.height,0,Ie,ye,ct.data)}}else{z?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Ie,ye,we[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,Je,Ie,ye,we[ge]);for(let Xe=0;Xe<Me.length;Xe++){let tt=Me[Xe];z?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe+1,0,0,Ie,ye,tt.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe+1,Je,Ie,ye,tt.image[ge])}}}g(C)&&f(i.TEXTURE_CUBE_MAP),W.__version=J.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function ne(N,C,M,P,J,W){let Q=r.convert(M.format,M.colorSpace),Z=r.convert(M.type),ce=_(M.internalFormat,Q,Z,M.colorSpace),ae=n.get(C),he=n.get(M);if(he.__renderTarget=C,!ae.__hasExternalTextures){let we=Math.max(1,C.width>>W),Pe=Math.max(1,C.height>>W);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,W,ce,we,Pe,C.depth,0,Q,Z,null):t.texImage2D(J,W,ce,we,Pe,0,Q,Z,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),pe(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,P,J,he.__webglTexture,0,be(C)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,P,J,he.__webglTexture,W),t.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(N,C,M){if(i.bindRenderbuffer(i.RENDERBUFFER,N),C.depthBuffer){let P=C.depthTexture,J=P&&P.isDepthTexture?P.type:null,W=y(C.stencilBuffer,J),Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=be(C);pe(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Z,W,C.width,C.height):M?i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,W,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,W,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,N)}else{let P=C.textures;for(let J=0;J<P.length;J++){let W=P[J],Q=r.convert(W.format,W.colorSpace),Z=r.convert(W.type),ce=_(W.internalFormat,Q,Z,W.colorSpace),ae=be(C);M&&pe(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,ce,C.width,C.height):pe(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,ce,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,ce,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xe(N,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let P=n.get(C.depthTexture);P.__renderTarget=C,(!P.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),G(C.depthTexture,0);let J=P.__webglTexture,W=be(C);if(C.depthTexture.format===mo)pe(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(C.depthTexture.format===Co)pe(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function ze(N){let C=n.get(N),M=N.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==N.depthTexture){let P=N.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),P){let J=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,P.removeEventListener("dispose",J)};P.addEventListener("dispose",J),C.__depthDisposeCallback=J}C.__boundDepthTexture=P}if(N.depthTexture&&!C.__autoAllocateDepthBuffer){if(M)throw new Error("target.depthTexture not supported in Cube render targets");let P=N.texture.mipmaps;P&&P.length>0?xe(C.__webglFramebuffer[0],N):xe(C.__webglFramebuffer,N)}else if(M){C.__webglDepthbuffer=[];for(let P=0;P<6;P++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[P]),C.__webglDepthbuffer[P]===void 0)C.__webglDepthbuffer[P]=i.createRenderbuffer(),_e(C.__webglDepthbuffer[P],N,!1);else{let J=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=C.__webglDepthbuffer[P];i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,W)}}else{let P=N.texture.mipmaps;if(P&&P.length>0?t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),_e(C.__webglDepthbuffer,N,!1);else{let J=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,W)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(N,C,M){let P=n.get(N);C!==void 0&&ne(P.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),M!==void 0&&ze(N)}function F(N){let C=N.texture,M=n.get(N),P=n.get(C);N.addEventListener("dispose",E);let J=N.textures,W=N.isWebGLCubeRenderTarget===!0,Q=J.length>1;if(Q||(P.__webglTexture===void 0&&(P.__webglTexture=i.createTexture()),P.__version=C.version,o.memory.textures++),W){M.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(C.mipmaps&&C.mipmaps.length>0){M.__webglFramebuffer[Z]=[];for(let ce=0;ce<C.mipmaps.length;ce++)M.__webglFramebuffer[Z][ce]=i.createFramebuffer()}else M.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){M.__webglFramebuffer=[];for(let Z=0;Z<C.mipmaps.length;Z++)M.__webglFramebuffer[Z]=i.createFramebuffer()}else M.__webglFramebuffer=i.createFramebuffer();if(Q)for(let Z=0,ce=J.length;Z<ce;Z++){let ae=n.get(J[Z]);ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&pe(N)===!1){M.__webglMultisampledFramebuffer=i.createFramebuffer(),M.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,M.__webglMultisampledFramebuffer);for(let Z=0;Z<J.length;Z++){let ce=J[Z];M.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,M.__webglColorRenderbuffer[Z]);let ae=r.convert(ce.format,ce.colorSpace),he=r.convert(ce.type),we=_(ce.internalFormat,ae,he,ce.colorSpace,N.isXRRenderTarget===!0),Pe=be(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,we,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,M.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(M.__webglDepthRenderbuffer=i.createRenderbuffer(),_e(M.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(W){t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture),te(i.TEXTURE_CUBE_MAP,C);for(let Z=0;Z<6;Z++)if(C.mipmaps&&C.mipmaps.length>0)for(let ce=0;ce<C.mipmaps.length;ce++)ne(M.__webglFramebuffer[Z][ce],N,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ce);else ne(M.__webglFramebuffer[Z],N,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);g(C)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Q){for(let Z=0,ce=J.length;Z<ce;Z++){let ae=J[Z],he=n.get(ae),we=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(we=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(we,he.__webglTexture),te(we,ae),ne(M.__webglFramebuffer,N,ae,i.COLOR_ATTACHMENT0+Z,we,0),g(ae)&&f(we)}t.unbindTexture()}else{let Z=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Z=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,P.__webglTexture),te(Z,C),C.mipmaps&&C.mipmaps.length>0)for(let ce=0;ce<C.mipmaps.length;ce++)ne(M.__webglFramebuffer[ce],N,C,i.COLOR_ATTACHMENT0,Z,ce);else ne(M.__webglFramebuffer,N,C,i.COLOR_ATTACHMENT0,Z,0);g(C)&&f(Z),t.unbindTexture()}N.depthBuffer&&ze(N)}function He(N){let C=N.textures;for(let M=0,P=C.length;M<P;M++){let J=C[M];if(g(J)){let W=x(N),Q=n.get(J).__webglTexture;t.bindTexture(W,Q),f(W),t.unbindTexture()}}}let ke=[],Ue=[];function X(N){if(N.samples>0){if(pe(N)===!1){let C=N.textures,M=N.width,P=N.height,J=i.COLOR_BUFFER_BIT,W=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=n.get(N),Z=C.length>1;if(Z)for(let ae=0;ae<C.length;ae++)t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Q.__webglMultisampledFramebuffer);let ce=N.texture.mipmaps;ce&&ce.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Q.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Q.__webglFramebuffer);for(let ae=0;ae<C.length;ae++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Q.__webglColorRenderbuffer[ae]);let he=n.get(C[ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,he,0)}i.blitFramebuffer(0,0,M,P,0,0,M,P,J,i.NEAREST),u===!0&&(ke.length=0,Ue.length=0,ke.push(i.COLOR_ATTACHMENT0+ae),N.depthBuffer&&N.resolveDepthBuffer===!1&&(ke.push(W),Ue.push(W),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ue)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ke))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let ae=0;ae<C.length;ae++){t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,Q.__webglColorRenderbuffer[ae]);let he=n.get(C[ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,he,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Q.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&u){let C=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function be(N){return Math.min(s.maxSamples,N.samples)}function pe(N){let C=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function ve(N){let C=o.render.frame;d.get(N)!==C&&(d.set(N,C),N.update())}function We(N,C){let M=N.colorSpace,P=N.format,J=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||M!==As&&M!==Wi&&(mt.getTransfer(M)===wt?(P!==mn||J!==Ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",M)),C}function Ae(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=D,this.setTexture2D=G,this.setTexture2DArray=k,this.setTexture3D=Y,this.setTextureCube=V,this.rebindTextures=Re,this.setupRenderTarget=F,this.updateRenderTargetMipmap=He,this.updateMultisampleRenderTarget=X,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=pe}function q2(i,e){function t(n,s=Wi){let r,o=mt.getTransfer(s);if(n===Ti)return i.UNSIGNED_BYTE;if(n===Ec)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Cc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===qu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hu)return i.BYTE;if(n===Wu)return i.SHORT;if(n===Ao)return i.UNSIGNED_SHORT;if(n===Ac)return i.INT;if(n===os)return i.UNSIGNED_INT;if(n===fi)return i.FLOAT;if(n===zn)return i.HALF_FLOAT;if(n===Yu)return i.ALPHA;if(n===$u)return i.RGB;if(n===mn)return i.RGBA;if(n===mo)return i.DEPTH_COMPONENT;if(n===Co)return i.DEPTH_STENCIL;if(n===Ro)return i.RED;if(n===Rc)return i.RED_INTEGER;if(n===Zu)return i.RG;if(n===Pc)return i.RG_INTEGER;if(n===Lc)return i.RGBA_INTEGER;if(n===Wa||n===qa||n===Xa||n===Ya)if(o===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ic||n===Dc||n===Nc||n===Fc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ic)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Dc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Nc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Uc||n===zc||n===kc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Uc||n===zc)return o===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===kc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Oc||n===Bc||n===Vc||n===Gc||n===Hc||n===Wc||n===qc||n===Xc||n===Yc||n===$c||n===Zc||n===Jc||n===Kc||n===jc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Oc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Hc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$c)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qc||n===eh||n===th)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Qc)return o===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===eh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===th)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nh||n===ih||n===sh||n===rh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===nh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ih)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Eo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var X2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Y2=`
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

}`,xf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ca(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Nt({vertexShader:X2,fragmentShader:Y2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Fe(new kt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yf=class extends Es{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",u=1,l=null,d=null,h=null,p=null,c=null,v=null,m=typeof XRWebGLBinding<"u",g=new xf,f={},x=t.getContextAttributes(),_=null,y=null,A=[],T=[],E=new De,b=null,S=new en;S.viewport=new Dt;let w=new en;w.viewport=new Dt;let R=[S,w],D=new mc,B=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let j=A[q];return j===void 0&&(j=new wo,A[q]=j),j.getTargetRaySpace()},this.getControllerGrip=function(q){let j=A[q];return j===void 0&&(j=new wo,A[q]=j),j.getGripSpace()},this.getHand=function(q){let j=A[q];return j===void 0&&(j=new wo,A[q]=j),j.getHandSpace()};function G(q){let j=T.indexOf(q.inputSource);if(j===-1)return;let ne=A[j];ne!==void 0&&(ne.update(q.inputSource,q.frame,l||o),ne.dispatchEvent({type:q.type,data:q.inputSource}))}function k(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",Y);for(let q=0;q<A.length;q++){let j=T[q];j!==null&&(T[q]=null,A[q].disconnect(j))}B=null,U=null,g.reset();for(let q in f)delete f[q];e.setRenderTarget(_),c=null,p=null,h=null,s=null,y=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return p!==null?p:c},this.getBinding=function(){return h===null&&m&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",k),s.addEventListener("inputsourceschange",Y),x.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(E),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,_e=null,xe=null;x.depth&&(xe=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=x.stencil?Co:mo,_e=x.stencil?Eo:os);let ze={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};h=this.getBinding(),p=h.createProjectionLayer(ze),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),y=new Rt(p.textureWidth,p.textureHeight,{format:mn,type:Ti,depthTexture:new vr(p.textureWidth,p.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let ne={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};c=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:c}),e.setPixelRatio(1),e.setSize(c.framebufferWidth,c.framebufferHeight,!1),y=new Rt(c.framebufferWidth,c.framebufferHeight,{format:mn,type:Ti,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(u),l=null,o=await s.requestReferenceSpace(a),le.setContext(s),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y(q){for(let j=0;j<q.removed.length;j++){let ne=q.removed[j],_e=T.indexOf(ne);_e>=0&&(T[_e]=null,A[_e].disconnect(ne))}for(let j=0;j<q.added.length;j++){let ne=q.added[j],_e=T.indexOf(ne);if(_e===-1){for(let ze=0;ze<A.length;ze++)if(ze>=T.length){T.push(ne),_e=ze;break}else if(T[ze]===null){T[ze]=ne,_e=ze;break}if(_e===-1)break}let xe=A[_e];xe&&xe.connect(ne)}}let V=new H,$=new H;function ee(q,j,ne){V.setFromMatrixPosition(j.matrixWorld),$.setFromMatrixPosition(ne.matrixWorld);let _e=V.distanceTo($),xe=j.projectionMatrix.elements,ze=ne.projectionMatrix.elements,Re=xe[14]/(xe[10]-1),F=xe[14]/(xe[10]+1),He=(xe[9]+1)/xe[5],ke=(xe[9]-1)/xe[5],Ue=(xe[8]-1)/xe[0],X=(ze[8]+1)/ze[0],be=Re*Ue,pe=Re*X,ve=_e/(-Ue+X),We=ve*-Ue;if(j.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(We),q.translateZ(ve),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),xe[10]===-1)q.projectionMatrix.copy(j.projectionMatrix),q.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let Ae=Re+ve,N=F+ve,C=be-We,M=pe+(_e-We),P=He*F/N*Ae,J=ke*F/N*Ae;q.projectionMatrix.makePerspective(C,M,P,J,Ae,N),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function K(q,j){j===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(j.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let j=q.near,ne=q.far;g.texture!==null&&(g.depthNear>0&&(j=g.depthNear),g.depthFar>0&&(ne=g.depthFar)),D.near=w.near=S.near=j,D.far=w.far=S.far=ne,(B!==D.near||U!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),B=D.near,U=D.far),D.layers.mask=q.layers.mask|6,S.layers.mask=D.layers.mask&3,w.layers.mask=D.layers.mask&5;let _e=q.parent,xe=D.cameras;K(D,_e);for(let ze=0;ze<xe.length;ze++)K(xe[ze],_e);xe.length===2?ee(D,S,w):D.projectionMatrix.copy(S.projectionMatrix),te(q,D,_e)};function te(q,j,ne){ne===null?q.matrix.copy(j.matrixWorld):(q.matrix.copy(ne.matrixWorld),q.matrix.invert(),q.matrix.multiply(j.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(j.projectionMatrix),q.projectionMatrixInverse.copy(j.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=go*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(p===null&&c===null))return u},this.setFoveation=function(q){u=q,p!==null&&(p.fixedFoveation=q),c!==null&&c.fixedFoveation!==void 0&&(c.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(q){return f[q]};let oe=null;function L(q,j){if(d=j.getViewerPose(l||o),v=j,d!==null){let ne=d.views;c!==null&&(e.setRenderTargetFramebuffer(y,c.framebuffer),e.setRenderTarget(y));let _e=!1;ne.length!==D.cameras.length&&(D.cameras.length=0,_e=!0);for(let F=0;F<ne.length;F++){let He=ne[F],ke=null;if(c!==null)ke=c.getViewport(He);else{let X=h.getViewSubImage(p,He);ke=X.viewport,F===0&&(e.setRenderTargetTextures(y,X.colorTexture,X.depthStencilTexture),e.setRenderTarget(y))}let Ue=R[F];Ue===void 0&&(Ue=new en,Ue.layers.enable(F),Ue.viewport=new Dt,R[F]=Ue),Ue.matrix.fromArray(He.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(He.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(ke.x,ke.y,ke.width,ke.height),F===0&&(D.matrix.copy(Ue.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),_e===!0&&D.cameras.push(Ue)}let xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){h=n.getBinding();let F=h.getDepthInformation(ne[0]);F&&F.isValid&&F.texture&&g.init(F,s.renderState)}if(xe&&xe.includes("camera-access")&&m){e.state.unbindTexture(),h=n.getBinding();for(let F=0;F<ne.length;F++){let He=ne[F].camera;if(He){let ke=f[He];ke||(ke=new Ca,f[He]=ke);let Ue=h.getCameraImage(He);ke.sourceTexture=Ue}}}}for(let ne=0;ne<A.length;ne++){let _e=T[ne],xe=A[ne];_e!==null&&xe!==void 0&&xe.update(_e,j,l||o)}oe&&oe(q,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),v=null}let le=new d0;le.setAnimationLoop(L),this.setAnimationLoop=function(q){oe=q},this.dispose=function(){}}},Cr=new pn,$2=new dt;function Z2(i,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,ef(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,x,_,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),h(g,f)):f.isMeshPhongMaterial?(r(g,f),d(g,f)):f.isMeshStandardMaterial?(r(g,f),p(g,f),f.isMeshPhysicalMaterial&&c(g,f,y)):f.isMeshMatcapMaterial?(r(g,f),v(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),m(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?u(g,f,x,_):f.isSpriteMaterial?l(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===on&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===on&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let x=e.get(f),_=x.envMap,y=x.envMapRotation;_&&(g.envMap.value=_,Cr.copy(y),Cr.x*=-1,Cr.y*=-1,Cr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Cr.y*=-1,Cr.z*=-1),g.envMapRotation.value.setFromMatrix4($2.makeRotationFromEuler(Cr)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function u(g,f,x,_){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*x,g.scale.value=_*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function l(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function d(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function h(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function p(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function c(g,f,x){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===on&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,f){f.matcap&&(g.matcap.value=f.matcap)}function m(g,f){let x=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function J2(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function u(x,_){let y=_.program;n.uniformBlockBinding(x,y)}function l(x,_){let y=s[x.id];y===void 0&&(v(x),y=d(x),s[x.id]=y,x.addEventListener("dispose",g));let A=_.program;n.updateUBOMapping(x,A);let T=e.render.frame;r[x.id]!==T&&(p(x),r[x.id]=T)}function d(x){let _=h();x.__bindingPointIndex=_;let y=i.createBuffer(),A=x.__size,T=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,A,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function h(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(x){let _=s[x.id],y=x.uniforms,A=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let T=0,E=y.length;T<E;T++){let b=Array.isArray(y[T])?y[T]:[y[T]];for(let S=0,w=b.length;S<w;S++){let R=b[S];if(c(R,T,S,A)===!0){let D=R.__offset,B=Array.isArray(R.value)?R.value:[R.value],U=0;for(let G=0;G<B.length;G++){let k=B[G],Y=m(k);typeof k=="number"||typeof k=="boolean"?(R.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,D+U,R.__data)):k.isMatrix3?(R.__data[0]=k.elements[0],R.__data[1]=k.elements[1],R.__data[2]=k.elements[2],R.__data[3]=0,R.__data[4]=k.elements[3],R.__data[5]=k.elements[4],R.__data[6]=k.elements[5],R.__data[7]=0,R.__data[8]=k.elements[6],R.__data[9]=k.elements[7],R.__data[10]=k.elements[8],R.__data[11]=0):(k.toArray(R.__data,U),U+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(x,_,y,A){let T=x.value,E=_+"_"+y;if(A[E]===void 0)return typeof T=="number"||typeof T=="boolean"?A[E]=T:A[E]=T.clone(),!0;{let b=A[E];if(typeof T=="number"||typeof T=="boolean"){if(b!==T)return A[E]=T,!0}else if(b.equals(T)===!1)return b.copy(T),!0}return!1}function v(x){let _=x.uniforms,y=0,A=16;for(let E=0,b=_.length;E<b;E++){let S=Array.isArray(_[E])?_[E]:[_[E]];for(let w=0,R=S.length;w<R;w++){let D=S[w],B=Array.isArray(D.value)?D.value:[D.value];for(let U=0,G=B.length;U<G;U++){let k=B[U],Y=m(k),V=y%A,$=V%Y.boundary,ee=V+$;y+=$,ee!==0&&A-ee<Y.storage&&(y+=A-ee),D.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=y,y+=Y.storage}}}let T=y%A;return T>0&&(y+=A-T),x.__size=y,x.__cache={},this}function m(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function g(x){let _=x.target;_.removeEventListener("dispose",g);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function f(){for(let x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:u,update:l,dispose:f}}var hh=class{constructor(e={}){let{canvas:t=Fp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let c;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");c=n.getContextAttributes().alpha}else c=o;let v=new Uint32Array(4),m=new Int32Array(4),g=null,f=null,x=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,A=!1;this._outputColorSpace=li;let T=0,E=0,b=null,S=-1,w=null,R=new Dt,D=new Dt,B=null,U=new ft(0),G=0,k=t.width,Y=t.height,V=1,$=null,ee=null,K=new Dt(0,0,k,Y),te=new Dt(0,0,k,Y),oe=!1,L=new Aa,le=!1,q=!1,j=new dt,ne=new H,_e=new Dt,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ze=!1;function Re(){return b===null?V:1}let F=n;function He(I,ie){return t.getContext(I,ie)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:u,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",Me,!1),F===null){let ie="webgl2";if(F=He(ie,I),F===null)throw He(ie)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let ke,Ue,X,be,pe,ve,We,Ae,N,C,M,P,J,W,Q,Z,ce,ae,he,we,Pe,Ie,ye,Je;function z(){ke=new py(F),ke.init(),Ie=new q2(F,ke),Ue=new ay(F,ke,e,Ie),X=new H2(F,ke),Ue.reversedDepthBuffer&&p&&X.buffers.depth.setReversed(!0),be=new vy(F),pe=new P2,ve=new W2(F,ke,X,pe,Ue,Ie,be),We=new cy(y),Ae=new dy(y),N=new Mg(F),ye=new ry(F,N),C=new my(F,N,be,ye),M=new yy(F,C,N,be),he=new xy(F,Ue,ve),Z=new ly(pe),P=new R2(y,We,Ae,ke,Ue,ye,Z),J=new Z2(y,pe),W=new I2,Q=new k2(ke),ae=new sy(y,We,Ae,X,M,c,u),ce=new V2(y,M,Ue),Je=new J2(F,be,Ue,X),we=new oy(F,ke,be),Pe=new gy(F,ke,be),be.programs=P.programs,y.capabilities=Ue,y.extensions=ke,y.properties=pe,y.renderLists=W,y.shadowMap=ce,y.state=X,y.info=be}z();let me=new yf(y,F);this.xr=me,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let I=ke.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=ke.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(I){I!==void 0&&(V=I,this.setSize(k,Y,!1))},this.getSize=function(I){return I.set(k,Y)},this.setSize=function(I,ie,ue=!0){if(me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=I,Y=ie,t.width=Math.floor(I*V),t.height=Math.floor(ie*V),ue===!0&&(t.style.width=I+"px",t.style.height=ie+"px"),this.setViewport(0,0,I,ie)},this.getDrawingBufferSize=function(I){return I.set(k*V,Y*V).floor()},this.setDrawingBufferSize=function(I,ie,ue){k=I,Y=ie,V=ue,t.width=Math.floor(I*ue),t.height=Math.floor(ie*ue),this.setViewport(0,0,I,ie)},this.getCurrentViewport=function(I){return I.copy(R)},this.getViewport=function(I){return I.copy(K)},this.setViewport=function(I,ie,ue,fe){I.isVector4?K.set(I.x,I.y,I.z,I.w):K.set(I,ie,ue,fe),X.viewport(R.copy(K).multiplyScalar(V).round())},this.getScissor=function(I){return I.copy(te)},this.setScissor=function(I,ie,ue,fe){I.isVector4?te.set(I.x,I.y,I.z,I.w):te.set(I,ie,ue,fe),X.scissor(D.copy(te).multiplyScalar(V).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(I){X.setScissorTest(oe=I)},this.setOpaqueSort=function(I){$=I},this.setTransparentSort=function(I){ee=I},this.getClearColor=function(I){return I.copy(ae.getClearColor())},this.setClearColor=function(){ae.setClearColor(...arguments)},this.getClearAlpha=function(){return ae.getClearAlpha()},this.setClearAlpha=function(){ae.setClearAlpha(...arguments)},this.clear=function(I=!0,ie=!0,ue=!0){let fe=0;if(I){let re=!1;if(b!==null){let Ce=b.texture.format;re=Ce===Lc||Ce===Pc||Ce===Rc}if(re){let Ce=b.texture.type,Ve=Ce===Ti||Ce===os||Ce===Ao||Ce===Eo||Ce===Ec||Ce===Cc,Ze=ae.getClearColor(),Ye=ae.getClearAlpha(),Qe=Ze.r,nt=Ze.g,Ke=Ze.b;Ve?(v[0]=Qe,v[1]=nt,v[2]=Ke,v[3]=Ye,F.clearBufferuiv(F.COLOR,0,v)):(m[0]=Qe,m[1]=nt,m[2]=Ke,m[3]=Ye,F.clearBufferiv(F.COLOR,0,m))}else fe|=F.COLOR_BUFFER_BIT}ie&&(fe|=F.DEPTH_BUFFER_BIT),ue&&(fe|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(fe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),ae.dispose(),W.dispose(),Q.dispose(),pe.dispose(),We.dispose(),Ae.dispose(),M.dispose(),ye.dispose(),Je.dispose(),P.dispose(),me.dispose(),me.removeEventListener("sessionstart",ii),me.removeEventListener("sessionend",gl),ys.stop()};function Se(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let I=be.autoReset,ie=ce.enabled,ue=ce.autoUpdate,fe=ce.needsUpdate,re=ce.type;z(),be.autoReset=I,ce.enabled=ie,ce.autoUpdate=ue,ce.needsUpdate=fe,ce.type=re}function Me(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function ge(I){let ie=I.target;ie.removeEventListener("dispose",ge),Xe(ie)}function Xe(I){tt(I),pe.remove(I)}function tt(I){let ie=pe.get(I).programs;ie!==void 0&&(ie.forEach(function(ue){P.releaseProgram(ue)}),I.isShaderMaterial&&P.releaseShaderCache(I))}this.renderBufferDirect=function(I,ie,ue,fe,re,Ce){ie===null&&(ie=xe);let Ve=re.isMesh&&re.matrixWorld.determinant()<0,Ze=Km(I,ie,ue,fe,re);X.setMaterial(fe,Ve);let Ye=ue.index,Qe=1;if(fe.wireframe===!0){if(Ye=C.getWireframeAttribute(ue),Ye===void 0)return;Qe=2}let nt=ue.drawRange,Ke=ue.attributes.position,ut=nt.start*Qe,St=(nt.start+nt.count)*Qe;Ce!==null&&(ut=Math.max(ut,Ce.start*Qe),St=Math.min(St,(Ce.start+Ce.count)*Qe)),Ye!==null?(ut=Math.max(ut,0),St=Math.min(St,Ye.count)):Ke!=null&&(ut=Math.max(ut,0),St=Math.min(St,Ke.count));let Yt=St-ut;if(Yt<0||Yt===1/0)return;ye.setup(re,fe,Ze,ue,Ye);let Lt,Tt=we;if(Ye!==null&&(Lt=N.get(Ye),Tt=Pe,Tt.setIndex(Lt)),re.isMesh)fe.wireframe===!0?(X.setLineWidth(fe.wireframeLinewidth*Re()),Tt.setMode(F.LINES)):Tt.setMode(F.TRIANGLES);else if(re.isLine){let je=fe.linewidth;je===void 0&&(je=1),X.setLineWidth(je*Re()),re.isLineSegments?Tt.setMode(F.LINES):re.isLineLoop?Tt.setMode(F.LINE_LOOP):Tt.setMode(F.LINE_STRIP)}else re.isPoints?Tt.setMode(F.POINTS):re.isSprite&&Tt.setMode(F.TRIANGLES);if(re.isBatchedMesh)if(re._multiDrawInstances!==null)vo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Tt.renderMultiDrawInstances(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount,re._multiDrawInstances);else if(ke.get("WEBGL_multi_draw"))Tt.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{let je=re._multiDrawStarts,Vt=re._multiDrawCounts,xt=re._multiDrawCount,si=Ye?N.get(Ye).bytesPerElement:1,Kr=pe.get(fe).currentProgram.getUniforms();for(let ri=0;ri<xt;ri++)Kr.setValue(F,"_gl_DrawID",ri),Tt.render(je[ri]/si,Vt[ri])}else if(re.isInstancedMesh)Tt.renderInstances(ut,Yt,re.count);else if(ue.isInstancedBufferGeometry){let je=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,Vt=Math.min(ue.instanceCount,je);Tt.renderInstances(ut,Yt,Vt)}else Tt.render(ut,Yt)};function ct(I,ie,ue){I.transparent===!0&&I.side===At&&I.forceSinglePass===!1?(I.side=on,I.needsUpdate=!0,xl(I,ie,ue),I.side=Gi,I.needsUpdate=!0,xl(I,ie,ue),I.side=At):xl(I,ie,ue)}this.compile=function(I,ie,ue=null){ue===null&&(ue=I),f=Q.get(ue),f.init(ie),_.push(f),ue.traverseVisible(function(re){re.isLight&&re.layers.test(ie.layers)&&(f.pushLight(re),re.castShadow&&f.pushShadow(re))}),I!==ue&&I.traverseVisible(function(re){re.isLight&&re.layers.test(ie.layers)&&(f.pushLight(re),re.castShadow&&f.pushShadow(re))}),f.setupLights();let fe=new Set;return I.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;let Ce=re.material;if(Ce)if(Array.isArray(Ce))for(let Ve=0;Ve<Ce.length;Ve++){let Ze=Ce[Ve];ct(Ze,ue,re),fe.add(Ze)}else ct(Ce,ue,re),fe.add(Ce)}),f=_.pop(),fe},this.compileAsync=function(I,ie,ue=null){let fe=this.compile(I,ie,ue);return new Promise(re=>{function Ce(){if(fe.forEach(function(Ve){pe.get(Ve).currentProgram.isReady()&&fe.delete(Ve)}),fe.size===0){re(I);return}setTimeout(Ce,10)}ke.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let vt=null;function _i(I){vt&&vt(I)}function ii(){ys.stop()}function gl(){ys.start()}let ys=new d0;ys.setAnimationLoop(_i),typeof self<"u"&&ys.setContext(self),this.setAnimationLoop=function(I){vt=I,me.setAnimationLoop(I),I===null?ys.stop():ys.start()},me.addEventListener("sessionstart",ii),me.addEventListener("sessionend",gl),this.render=function(I,ie){if(ie!==void 0&&ie.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ie.parent===null&&ie.matrixWorldAutoUpdate===!0&&ie.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(me.cameraAutoUpdate===!0&&me.updateCamera(ie),ie=me.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,ie,b),f=Q.get(I,_.length),f.init(ie),_.push(f),j.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),L.setFromProjectionMatrix(j,Vi,ie.reversedDepth),q=this.localClippingEnabled,le=Z.init(this.clippingPlanes,q),g=W.get(I,x.length),g.init(),x.push(g),me.enabled===!0&&me.isPresenting===!0){let Ce=y.xr.getDepthSensingMesh();Ce!==null&&eu(Ce,ie,-1/0,y.sortObjects)}eu(I,ie,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort($,ee),ze=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,ze&&ae.addToRenderList(g,I),this.info.render.frame++,le===!0&&Z.beginShadows();let ue=f.state.shadowsArray;ce.render(ue,I,ie),le===!0&&Z.endShadows(),this.info.autoReset===!0&&this.info.reset();let fe=g.opaque,re=g.transmissive;if(f.setupLights(),ie.isArrayCamera){let Ce=ie.cameras;if(re.length>0)for(let Ve=0,Ze=Ce.length;Ve<Ze;Ve++){let Ye=Ce[Ve];vd(fe,re,I,Ye)}ze&&ae.render(I);for(let Ve=0,Ze=Ce.length;Ve<Ze;Ve++){let Ye=Ce[Ve];gd(g,I,Ye,Ye.viewport)}}else re.length>0&&vd(fe,re,I,ie),ze&&ae.render(I),gd(g,I,ie);b!==null&&E===0&&(ve.updateMultisampleRenderTarget(b),ve.updateRenderTargetMipmap(b)),I.isScene===!0&&I.onAfterRender(y,I,ie),ye.resetDefaultState(),S=-1,w=null,_.pop(),_.length>0?(f=_[_.length-1],le===!0&&Z.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function eu(I,ie,ue,fe){if(I.visible===!1)return;if(I.layers.test(ie.layers)){if(I.isGroup)ue=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(ie);else if(I.isLight)f.pushLight(I),I.castShadow&&f.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||L.intersectsSprite(I)){fe&&_e.setFromMatrixPosition(I.matrixWorld).applyMatrix4(j);let Ve=M.update(I),Ze=I.material;Ze.visible&&g.push(I,Ve,Ze,ue,_e.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||L.intersectsObject(I))){let Ve=M.update(I),Ze=I.material;if(fe&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),_e.copy(I.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),_e.copy(Ve.boundingSphere.center)),_e.applyMatrix4(I.matrixWorld).applyMatrix4(j)),Array.isArray(Ze)){let Ye=Ve.groups;for(let Qe=0,nt=Ye.length;Qe<nt;Qe++){let Ke=Ye[Qe],ut=Ze[Ke.materialIndex];ut&&ut.visible&&g.push(I,Ve,ut,ue,_e.z,Ke)}}else Ze.visible&&g.push(I,Ve,Ze,ue,_e.z,null)}}let Ce=I.children;for(let Ve=0,Ze=Ce.length;Ve<Ze;Ve++)eu(Ce[Ve],ie,ue,fe)}function gd(I,ie,ue,fe){let re=I.opaque,Ce=I.transmissive,Ve=I.transparent;f.setupLightsView(ue),le===!0&&Z.setGlobalState(y.clippingPlanes,ue),fe&&X.viewport(R.copy(fe)),re.length>0&&vl(re,ie,ue),Ce.length>0&&vl(Ce,ie,ue),Ve.length>0&&vl(Ve,ie,ue),X.buffers.depth.setTest(!0),X.buffers.depth.setMask(!0),X.buffers.color.setMask(!0),X.setPolygonOffset(!1)}function vd(I,ie,ue,fe){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[fe.id]===void 0&&(f.state.transmissionRenderTarget[fe.id]=new Rt(1,1,{generateMipmaps:!0,type:ke.has("EXT_color_buffer_half_float")||ke.has("EXT_color_buffer_float")?zn:Ti,minFilter:Wt,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));let Ce=f.state.transmissionRenderTarget[fe.id],Ve=fe.viewport||R;Ce.setSize(Ve.z*y.transmissionResolutionScale,Ve.w*y.transmissionResolutionScale);let Ze=y.getRenderTarget(),Ye=y.getActiveCubeFace(),Qe=y.getActiveMipmapLevel();y.setRenderTarget(Ce),y.getClearColor(U),G=y.getClearAlpha(),G<1&&y.setClearColor(16777215,.5),y.clear(),ze&&ae.render(ue);let nt=y.toneMapping;y.toneMapping=Hi;let Ke=fe.viewport;if(fe.viewport!==void 0&&(fe.viewport=void 0),f.setupLightsView(fe),le===!0&&Z.setGlobalState(y.clippingPlanes,fe),vl(I,ue,fe),ve.updateMultisampleRenderTarget(Ce),ve.updateRenderTargetMipmap(Ce),ke.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let St=0,Yt=ie.length;St<Yt;St++){let Lt=ie[St],Tt=Lt.object,je=Lt.geometry,Vt=Lt.material,xt=Lt.group;if(Vt.side===At&&Tt.layers.test(fe.layers)){let si=Vt.side;Vt.side=on,Vt.needsUpdate=!0,xd(Tt,ue,fe,je,Vt,xt),Vt.side=si,Vt.needsUpdate=!0,ut=!0}}ut===!0&&(ve.updateMultisampleRenderTarget(Ce),ve.updateRenderTargetMipmap(Ce))}y.setRenderTarget(Ze,Ye,Qe),y.setClearColor(U,G),Ke!==void 0&&(fe.viewport=Ke),y.toneMapping=nt}function vl(I,ie,ue){let fe=ie.isScene===!0?ie.overrideMaterial:null;for(let re=0,Ce=I.length;re<Ce;re++){let Ve=I[re],Ze=Ve.object,Ye=Ve.geometry,Qe=Ve.group,nt=Ve.material;nt.allowOverride===!0&&fe!==null&&(nt=fe),Ze.layers.test(ue.layers)&&xd(Ze,ie,ue,Ye,nt,Qe)}}function xd(I,ie,ue,fe,re,Ce){I.onBeforeRender(y,ie,ue,fe,re,Ce),I.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),re.onBeforeRender(y,ie,ue,fe,I,Ce),re.transparent===!0&&re.side===At&&re.forceSinglePass===!1?(re.side=on,re.needsUpdate=!0,y.renderBufferDirect(ue,ie,fe,re,I,Ce),re.side=Gi,re.needsUpdate=!0,y.renderBufferDirect(ue,ie,fe,re,I,Ce),re.side=At):y.renderBufferDirect(ue,ie,fe,re,I,Ce),I.onAfterRender(y,ie,ue,fe,re,Ce)}function xl(I,ie,ue){ie.isScene!==!0&&(ie=xe);let fe=pe.get(I),re=f.state.lights,Ce=f.state.shadowsArray,Ve=re.state.version,Ze=P.getParameters(I,re.state,Ce,ie,ue),Ye=P.getProgramCacheKey(Ze),Qe=fe.programs;fe.environment=I.isMeshStandardMaterial?ie.environment:null,fe.fog=ie.fog,fe.envMap=(I.isMeshStandardMaterial?Ae:We).get(I.envMap||fe.environment),fe.envMapRotation=fe.environment!==null&&I.envMap===null?ie.environmentRotation:I.envMapRotation,Qe===void 0&&(I.addEventListener("dispose",ge),Qe=new Map,fe.programs=Qe);let nt=Qe.get(Ye);if(nt!==void 0){if(fe.currentProgram===nt&&fe.lightsStateVersion===Ve)return _d(I,Ze),nt}else Ze.uniforms=P.getUniforms(I),I.onBeforeCompile(Ze,y),nt=P.acquireProgram(Ze,Ye),Qe.set(Ye,nt),fe.uniforms=Ze.uniforms;let Ke=fe.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ke.clippingPlanes=Z.uniform),_d(I,Ze),fe.needsLights=Qm(I),fe.lightsStateVersion=Ve,fe.needsLights&&(Ke.ambientLightColor.value=re.state.ambient,Ke.lightProbe.value=re.state.probe,Ke.directionalLights.value=re.state.directional,Ke.directionalLightShadows.value=re.state.directionalShadow,Ke.spotLights.value=re.state.spot,Ke.spotLightShadows.value=re.state.spotShadow,Ke.rectAreaLights.value=re.state.rectArea,Ke.ltc_1.value=re.state.rectAreaLTC1,Ke.ltc_2.value=re.state.rectAreaLTC2,Ke.pointLights.value=re.state.point,Ke.pointLightShadows.value=re.state.pointShadow,Ke.hemisphereLights.value=re.state.hemi,Ke.directionalShadowMap.value=re.state.directionalShadowMap,Ke.directionalShadowMatrix.value=re.state.directionalShadowMatrix,Ke.spotShadowMap.value=re.state.spotShadowMap,Ke.spotLightMatrix.value=re.state.spotLightMatrix,Ke.spotLightMap.value=re.state.spotLightMap,Ke.pointShadowMap.value=re.state.pointShadowMap,Ke.pointShadowMatrix.value=re.state.pointShadowMatrix),fe.currentProgram=nt,fe.uniformsList=null,nt}function yd(I){if(I.uniformsList===null){let ie=I.currentProgram.getUniforms();I.uniformsList=Io.seqWithValue(ie.seq,I.uniforms)}return I.uniformsList}function _d(I,ie){let ue=pe.get(I);ue.outputColorSpace=ie.outputColorSpace,ue.batching=ie.batching,ue.batchingColor=ie.batchingColor,ue.instancing=ie.instancing,ue.instancingColor=ie.instancingColor,ue.instancingMorph=ie.instancingMorph,ue.skinning=ie.skinning,ue.morphTargets=ie.morphTargets,ue.morphNormals=ie.morphNormals,ue.morphColors=ie.morphColors,ue.morphTargetsCount=ie.morphTargetsCount,ue.numClippingPlanes=ie.numClippingPlanes,ue.numIntersection=ie.numClipIntersection,ue.vertexAlphas=ie.vertexAlphas,ue.vertexTangents=ie.vertexTangents,ue.toneMapping=ie.toneMapping}function Km(I,ie,ue,fe,re){ie.isScene!==!0&&(ie=xe),ve.resetTextureUnits();let Ce=ie.fog,Ve=fe.isMeshStandardMaterial?ie.environment:null,Ze=b===null?y.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:As,Ye=(fe.isMeshStandardMaterial?Ae:We).get(fe.envMap||Ve),Qe=fe.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,nt=!!ue.attributes.tangent&&(!!fe.normalMap||fe.anisotropy>0),Ke=!!ue.morphAttributes.position,ut=!!ue.morphAttributes.normal,St=!!ue.morphAttributes.color,Yt=Hi;fe.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(Yt=y.toneMapping);let Lt=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,Tt=Lt!==void 0?Lt.length:0,je=pe.get(fe),Vt=f.state.lights;if(le===!0&&(q===!0||I!==w)){let Nn=I===w&&fe.id===S;Z.setState(fe,I,Nn)}let xt=!1;fe.version===je.__version?(je.needsLights&&je.lightsStateVersion!==Vt.state.version||je.outputColorSpace!==Ze||re.isBatchedMesh&&je.batching===!1||!re.isBatchedMesh&&je.batching===!0||re.isBatchedMesh&&je.batchingColor===!0&&re.colorTexture===null||re.isBatchedMesh&&je.batchingColor===!1&&re.colorTexture!==null||re.isInstancedMesh&&je.instancing===!1||!re.isInstancedMesh&&je.instancing===!0||re.isSkinnedMesh&&je.skinning===!1||!re.isSkinnedMesh&&je.skinning===!0||re.isInstancedMesh&&je.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&je.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&je.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&je.instancingMorph===!1&&re.morphTexture!==null||je.envMap!==Ye||fe.fog===!0&&je.fog!==Ce||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==Z.numPlanes||je.numIntersection!==Z.numIntersection)||je.vertexAlphas!==Qe||je.vertexTangents!==nt||je.morphTargets!==Ke||je.morphNormals!==ut||je.morphColors!==St||je.toneMapping!==Yt||je.morphTargetsCount!==Tt)&&(xt=!0):(xt=!0,je.__version=fe.version);let si=je.currentProgram;xt===!0&&(si=xl(fe,ie,re));let Kr=!1,ri=!1,ia=!1,Gt=si.getUniforms(),bi=je.uniforms;if(X.useProgram(si.program)&&(Kr=!0,ri=!0,ia=!0),fe.id!==S&&(S=fe.id,ri=!0),Kr||w!==I){X.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Gt.setValue(F,"projectionMatrix",I.projectionMatrix),Gt.setValue(F,"viewMatrix",I.matrixWorldInverse);let Hn=Gt.map.cameraPosition;Hn!==void 0&&Hn.setValue(F,ne.setFromMatrixPosition(I.matrixWorld)),Ue.logarithmicDepthBuffer&&Gt.setValue(F,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(fe.isMeshPhongMaterial||fe.isMeshToonMaterial||fe.isMeshLambertMaterial||fe.isMeshBasicMaterial||fe.isMeshStandardMaterial||fe.isShaderMaterial)&&Gt.setValue(F,"isOrthographic",I.isOrthographicCamera===!0),w!==I&&(w=I,ri=!0,ia=!0)}if(re.isSkinnedMesh){Gt.setOptional(F,re,"bindMatrix"),Gt.setOptional(F,re,"bindMatrixInverse");let Nn=re.skeleton;Nn&&(Nn.boneTexture===null&&Nn.computeBoneTexture(),Gt.setValue(F,"boneTexture",Nn.boneTexture,ve))}re.isBatchedMesh&&(Gt.setOptional(F,re,"batchingTexture"),Gt.setValue(F,"batchingTexture",re._matricesTexture,ve),Gt.setOptional(F,re,"batchingIdTexture"),Gt.setValue(F,"batchingIdTexture",re._indirectTexture,ve),Gt.setOptional(F,re,"batchingColorTexture"),re._colorsTexture!==null&&Gt.setValue(F,"batchingColorTexture",re._colorsTexture,ve));let wi=ue.morphAttributes;if((wi.position!==void 0||wi.normal!==void 0||wi.color!==void 0)&&he.update(re,ue,si),(ri||je.receiveShadow!==re.receiveShadow)&&(je.receiveShadow=re.receiveShadow,Gt.setValue(F,"receiveShadow",re.receiveShadow)),fe.isMeshGouraudMaterial&&fe.envMap!==null&&(bi.envMap.value=Ye,bi.flipEnvMap.value=Ye.isCubeTexture&&Ye.isRenderTargetTexture===!1?-1:1),fe.isMeshStandardMaterial&&fe.envMap===null&&ie.environment!==null&&(bi.envMapIntensity.value=ie.environmentIntensity),ri&&(Gt.setValue(F,"toneMappingExposure",y.toneMappingExposure),je.needsLights&&jm(bi,ia),Ce&&fe.fog===!0&&J.refreshFogUniforms(bi,Ce),J.refreshMaterialUniforms(bi,fe,V,Y,f.state.transmissionRenderTarget[I.id]),Io.upload(F,yd(je),bi,ve)),fe.isShaderMaterial&&fe.uniformsNeedUpdate===!0&&(Io.upload(F,yd(je),bi,ve),fe.uniformsNeedUpdate=!1),fe.isSpriteMaterial&&Gt.setValue(F,"center",re.center),Gt.setValue(F,"modelViewMatrix",re.modelViewMatrix),Gt.setValue(F,"normalMatrix",re.normalMatrix),Gt.setValue(F,"modelMatrix",re.matrixWorld),fe.isShaderMaterial||fe.isRawShaderMaterial){let Nn=fe.uniformsGroups;for(let Hn=0,tu=Nn.length;Hn<tu;Hn++){let cr=Nn[Hn];Je.update(cr,si),Je.bind(cr,si)}}return si}function jm(I,ie){I.ambientLightColor.needsUpdate=ie,I.lightProbe.needsUpdate=ie,I.directionalLights.needsUpdate=ie,I.directionalLightShadows.needsUpdate=ie,I.pointLights.needsUpdate=ie,I.pointLightShadows.needsUpdate=ie,I.spotLights.needsUpdate=ie,I.spotLightShadows.needsUpdate=ie,I.rectAreaLights.needsUpdate=ie,I.hemisphereLights.needsUpdate=ie}function Qm(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(I,ie,ue){let fe=pe.get(I);fe.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,fe.__autoAllocateDepthBuffer===!1&&(fe.__useRenderToTexture=!1),pe.get(I.texture).__webglTexture=ie,pe.get(I.depthTexture).__webglTexture=fe.__autoAllocateDepthBuffer?void 0:ue,fe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,ie){let ue=pe.get(I);ue.__webglFramebuffer=ie,ue.__useDefaultFramebuffer=ie===void 0};let e1=F.createFramebuffer();this.setRenderTarget=function(I,ie=0,ue=0){b=I,T=ie,E=ue;let fe=!0,re=null,Ce=!1,Ve=!1;if(I){let Ye=pe.get(I);if(Ye.__useDefaultFramebuffer!==void 0)X.bindFramebuffer(F.FRAMEBUFFER,null),fe=!1;else if(Ye.__webglFramebuffer===void 0)ve.setupRenderTarget(I);else if(Ye.__hasExternalTextures)ve.rebindTextures(I,pe.get(I.texture).__webglTexture,pe.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Ke=I.depthTexture;if(Ye.__boundDepthTexture!==Ke){if(Ke!==null&&pe.has(Ke)&&(I.width!==Ke.image.width||I.height!==Ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ve.setupDepthRenderbuffer(I)}}let Qe=I.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(Ve=!0);let nt=pe.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(nt[ie])?re=nt[ie][ue]:re=nt[ie],Ce=!0):I.samples>0&&ve.useMultisampledRTT(I)===!1?re=pe.get(I).__webglMultisampledFramebuffer:Array.isArray(nt)?re=nt[ue]:re=nt,R.copy(I.viewport),D.copy(I.scissor),B=I.scissorTest}else R.copy(K).multiplyScalar(V).floor(),D.copy(te).multiplyScalar(V).floor(),B=oe;if(ue!==0&&(re=e1),X.bindFramebuffer(F.FRAMEBUFFER,re)&&fe&&X.drawBuffers(I,re),X.viewport(R),X.scissor(D),X.setScissorTest(B),Ce){let Ye=pe.get(I.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ye.__webglTexture,ue)}else if(Ve){let Ye=ie;for(let Qe=0;Qe<I.textures.length;Qe++){let nt=pe.get(I.textures[Qe]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Qe,nt.__webglTexture,ue,Ye)}}else if(I!==null&&ue!==0){let Ye=pe.get(I.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ye.__webglTexture,ue)}S=-1},this.readRenderTargetPixels=function(I,ie,ue,fe,re,Ce,Ve,Ze=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=pe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ve!==void 0&&(Ye=Ye[Ve]),Ye){X.bindFramebuffer(F.FRAMEBUFFER,Ye);try{let Qe=I.textures[Ze],nt=Qe.format,Ke=Qe.type;if(!Ue.textureFormatReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ue.textureTypeReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ie>=0&&ie<=I.width-fe&&ue>=0&&ue<=I.height-re&&(I.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ze),F.readPixels(ie,ue,fe,re,Ie.convert(nt),Ie.convert(Ke),Ce))}finally{let Qe=b!==null?pe.get(b).__webglFramebuffer:null;X.bindFramebuffer(F.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(I,ie,ue,fe,re,Ce,Ve,Ze=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=pe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ve!==void 0&&(Ye=Ye[Ve]),Ye)if(ie>=0&&ie<=I.width-fe&&ue>=0&&ue<=I.height-re){X.bindFramebuffer(F.FRAMEBUFFER,Ye);let Qe=I.textures[Ze],nt=Qe.format,Ke=Qe.type;if(!Ue.textureFormatReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ue.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ut),F.bufferData(F.PIXEL_PACK_BUFFER,Ce.byteLength,F.STREAM_READ),I.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ze),F.readPixels(ie,ue,fe,re,Ie.convert(nt),Ie.convert(Ke),0);let St=b!==null?pe.get(b).__webglFramebuffer:null;X.bindFramebuffer(F.FRAMEBUFFER,St);let Yt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Up(F,Yt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ut),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Ce),F.deleteBuffer(ut),F.deleteSync(Yt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,ie=null,ue=0){let fe=Math.pow(2,-ue),re=Math.floor(I.image.width*fe),Ce=Math.floor(I.image.height*fe),Ve=ie!==null?ie.x:0,Ze=ie!==null?ie.y:0;ve.setTexture2D(I,0),F.copyTexSubImage2D(F.TEXTURE_2D,ue,0,0,Ve,Ze,re,Ce),X.unbindTexture()};let t1=F.createFramebuffer(),n1=F.createFramebuffer();this.copyTextureToTexture=function(I,ie,ue=null,fe=null,re=0,Ce=null){Ce===null&&(re!==0?(vo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ce=re,re=0):Ce=0);let Ve,Ze,Ye,Qe,nt,Ke,ut,St,Yt,Lt=I.isCompressedTexture?I.mipmaps[Ce]:I.image;if(ue!==null)Ve=ue.max.x-ue.min.x,Ze=ue.max.y-ue.min.y,Ye=ue.isBox3?ue.max.z-ue.min.z:1,Qe=ue.min.x,nt=ue.min.y,Ke=ue.isBox3?ue.min.z:0;else{let wi=Math.pow(2,-re);Ve=Math.floor(Lt.width*wi),Ze=Math.floor(Lt.height*wi),I.isDataArrayTexture?Ye=Lt.depth:I.isData3DTexture?Ye=Math.floor(Lt.depth*wi):Ye=1,Qe=0,nt=0,Ke=0}fe!==null?(ut=fe.x,St=fe.y,Yt=fe.z):(ut=0,St=0,Yt=0);let Tt=Ie.convert(ie.format),je=Ie.convert(ie.type),Vt;ie.isData3DTexture?(ve.setTexture3D(ie,0),Vt=F.TEXTURE_3D):ie.isDataArrayTexture||ie.isCompressedArrayTexture?(ve.setTexture2DArray(ie,0),Vt=F.TEXTURE_2D_ARRAY):(ve.setTexture2D(ie,0),Vt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,ie.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ie.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,ie.unpackAlignment);let xt=F.getParameter(F.UNPACK_ROW_LENGTH),si=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Kr=F.getParameter(F.UNPACK_SKIP_PIXELS),ri=F.getParameter(F.UNPACK_SKIP_ROWS),ia=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Lt.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Lt.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Qe),F.pixelStorei(F.UNPACK_SKIP_ROWS,nt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ke);let Gt=I.isDataArrayTexture||I.isData3DTexture,bi=ie.isDataArrayTexture||ie.isData3DTexture;if(I.isDepthTexture){let wi=pe.get(I),Nn=pe.get(ie),Hn=pe.get(wi.__renderTarget),tu=pe.get(Nn.__renderTarget);X.bindFramebuffer(F.READ_FRAMEBUFFER,Hn.__webglFramebuffer),X.bindFramebuffer(F.DRAW_FRAMEBUFFER,tu.__webglFramebuffer);for(let cr=0;cr<Ye;cr++)Gt&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,pe.get(I).__webglTexture,re,Ke+cr),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,pe.get(ie).__webglTexture,Ce,Yt+cr)),F.blitFramebuffer(Qe,nt,Ve,Ze,ut,St,Ve,Ze,F.DEPTH_BUFFER_BIT,F.NEAREST);X.bindFramebuffer(F.READ_FRAMEBUFFER,null),X.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(re!==0||I.isRenderTargetTexture||pe.has(I)){let wi=pe.get(I),Nn=pe.get(ie);X.bindFramebuffer(F.READ_FRAMEBUFFER,t1),X.bindFramebuffer(F.DRAW_FRAMEBUFFER,n1);for(let Hn=0;Hn<Ye;Hn++)Gt?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,wi.__webglTexture,re,Ke+Hn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,wi.__webglTexture,re),bi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Nn.__webglTexture,Ce,Yt+Hn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Nn.__webglTexture,Ce),re!==0?F.blitFramebuffer(Qe,nt,Ve,Ze,ut,St,Ve,Ze,F.COLOR_BUFFER_BIT,F.NEAREST):bi?F.copyTexSubImage3D(Vt,Ce,ut,St,Yt+Hn,Qe,nt,Ve,Ze):F.copyTexSubImage2D(Vt,Ce,ut,St,Qe,nt,Ve,Ze);X.bindFramebuffer(F.READ_FRAMEBUFFER,null),X.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else bi?I.isDataTexture||I.isData3DTexture?F.texSubImage3D(Vt,Ce,ut,St,Yt,Ve,Ze,Ye,Tt,je,Lt.data):ie.isCompressedArrayTexture?F.compressedTexSubImage3D(Vt,Ce,ut,St,Yt,Ve,Ze,Ye,Tt,Lt.data):F.texSubImage3D(Vt,Ce,ut,St,Yt,Ve,Ze,Ye,Tt,je,Lt):I.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Ce,ut,St,Ve,Ze,Tt,je,Lt.data):I.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Ce,ut,St,Lt.width,Lt.height,Tt,Lt.data):F.texSubImage2D(F.TEXTURE_2D,Ce,ut,St,Ve,Ze,Tt,je,Lt);F.pixelStorei(F.UNPACK_ROW_LENGTH,xt),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,si),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Kr),F.pixelStorei(F.UNPACK_SKIP_ROWS,ri),F.pixelStorei(F.UNPACK_SKIP_IMAGES,ia),Ce===0&&ie.generateMipmaps&&F.generateMipmap(Vt),X.unbindTexture()},this.initRenderTarget=function(I){pe.get(I).__webglFramebuffer===void 0&&ve.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?ve.setTextureCube(I,0):I.isData3DTexture?ve.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?ve.setTexture2DArray(I,0):ve.setTexture2D(I,0),X.unbindTexture()},this.resetState=function(){T=0,E=0,b=null,X.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var bf=-2.05,di=i=>()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};function K2(i){let t=new Uint8Array(262144);for(let s=0;s<4;s++){let r=new Float32Array(65536);for(let o=8,a=1;o<=256;o*=2,a*=.55){let u=Float32Array.from({length:o*o},()=>i()-.5);for(let l=0;l<256;l++)for(let d=0;d<256;d++){let h=d*o/256,p=l*o/256,c=h|0,v=p|0,m=h-c,g=p-v;m=m*m*(3-2*m),g=g*g*(3-2*g);let f=(x,_)=>u[_%o*o+x%o];r[l*256+d]+=a*((1-g)*((1-m)*f(c,v)+m*f(c+1,v))+g*((1-m)*f(c,v+1)+m*f(c+1,v+1)))}}for(let o=0;o<r.length;o++)t[4*o+s]=Math.max(0,Math.min(255,128+r[o]*170))}let n=new Si(t,256,256);return n.wrapS=n.wrapT=Wn,n.generateMipmaps=!0,n.minFilter=Wt,n.magFilter=Ct,n.needsUpdate=!0,n}function j2(i){let t=new yo(Uint8Array.from({length:32768},()=>i()*256),32,32,32);return t.format=Ro,t.type=Ti,t.minFilter=t.magFilter=Ct,t.wrapS=t.wrapT=t.wrapR=Wn,t.unpackAlignment=1,t.needsUpdate=!0,t}var Fo=14,No=3.2,Is=(i,e,t)=>new H(i,e,t),Te={uTime:{value:0},uMir:{value:0},uSun:{value:Is(.2,1,.1).normalize()},uSunAir:{value:Is(.2,1,.1).normalize()},uSunCol:{value:Is(3,2.85,2.5)},uSkyCol:{value:Is(.8,.95,1.05)},uKd:{value:Is(.27,.405,.98)},uC:{value:Is(.31,.437,1)},uScat:{value:Is(.0066,.0064,.0056)},tCau:{value:null},tMask:{value:null},tNoise:{value:K2(di(7))},tVol:{value:j2(di(12))},uMaskC:{value:new De(0,-3.5)},uOcc:{value:Array.from({length:10},()=>new Dt(0,50,0,.1))},uIce:{value:0},uSnow:{value:0},uPass:{value:1},uPads:{value:1},uPadAge:{value:0},uPadLight:{value:1},uWeed:{value:1},uWeedAge:{value:0},uFloat:{value:0},uLitter:{value:.2},uTree:{value:Is(.035,.07,.022)},uLeaves:{value:1},uCloud:{value:0},uNight:{value:0},uRain:{value:0},uSnowfall:{value:0},uWind:{value:.2},uWave:{value:1},uDrift:{value:0},uNest:{value:Is(0,0,0)},uPx:{value:.0014},uBloom:{value:0},uCamY:{value:-1.1},uRip:{value:Array.from({length:8},()=>new Dt(0,0,-99,0))}},Mt=`
uniform float uTime,uMir,uIce,uSnow,uPass,uPads,uPadAge,uPadLight,uWeed,uWeedAge,uFloat,uLitter,uLeaves,uCloud,uNight,uRain,uSnowfall,uWind,uDrift;
uniform vec3 uTree,uNest;
uniform vec3 uSun,uSunAir,uSunCol,uSkyCol,uKd,uC,uScat;
uniform sampler2D tCau,tMask,tNoise;
uniform highp sampler3D tVol;
uniform vec2 uMaskC;
uniform vec4 uOcc[10];
const float MASK=${Fo.toFixed(1)},CAU=${No.toFixed(1)},PI=3.14159265;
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
  float c=textureLod(tCau,toSurf(p)/CAU,abs(dep-1.2)*1.5).r;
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
`,x0=`
vec3 dry(vec3 p,vec3 N,vec3 V,vec3 alb,float gl,float sil,vec3 tr,float ao){
  float nl=dot(N,uSunAir),nv=max(dot(N,V),0.);
  vec3 up=uSkyCol*1.45,dn=(uSkyCol*.42+uSunCol*.05)*vec3(.40,.42,.28),E=mix(dn,up,smoothstep(-1.,1.,N.y))*ao;
  vec3 c=alb*(uSunCol*max(nl,0.)*.9+E)+tr*(uSunCol*max(-nl,0.)*.8+up*.4*ao);
  float fr=.04+.96*pow(1.-nv,5.),pw=mix(14.,220.,gl);vec3 H=normalize(uSunAir+V),R=reflect(-V,N);
  c+=uSunCol*pow(max(dot(N,H),0.),pw)*(pw+8.)/25.*fr*gl;
  vec3 env=mix(dn*.8,uSkyCol*mix(1.5,.9,R.y),smoothstep(-.08,.25,R.y));c+=env*fr*gl*.7;
  return mix(c,env*mix(vec3(1.),alb*2.,.6),sil*.6);
}`,Q2=(i,e,t)=>i.replace(/void\s+main\s*\(\s*\)/,"void draw()")+`
void main(){draw();`+(t?"uvec4 b=floatBitsToUint(gl_FragColor)&0x7f800000u;if(b.x==0x7f800000u||b.y==0x7f800000u||b.z==0x7f800000u||b.w==0x7f800000u)discard;":"")+`gl_FragColor=min(max(gl_FragColor,0.),vec4(vec3(${e.toFixed(1)}),1.))*float(dot(gl_FragColor.rgb,vec3(1.))<1e4);}`,Zt=class extends Nt{constructor({top:e=90,exact:t=!1,...n}={}){super(n.fragmentShader?{...n,fragmentShader:Q2(n.fragmentShader,e,t)}:void 0)}},wf=[];{let i=di(41);for(let[e,t,n]of[[2,1,.009],[3,-1,.011],[4,3,.013],[6,1,.017],[7,-4,.018],[9,3,.021],[8,8,.017],[12,-2,.02],[11,7,.018],[15,4,.017],[14,-9,.015],[18,3,.013],[-5,9,.012],[4,13,.012],[-3,-7,.008]]){let s=2*Math.PI*Math.hypot(e,t)/No;wf.push({kx:2*Math.PI*e/No,ky:2*Math.PI*t/No,a:n/s,w:Math.sqrt(9.81*s+73e-6*s**3),p:i()*6.28})}}var y0=(i,e,t)=>Te.uWave.value*wf.reduce((n,s)=>n+s.a*Math.sin(s.kx*i+s.ky*e-s.w*t+s.p),0),Ai=`
uniform float uWave;
vec3 wave(vec2 p,float t){ // height, slope x, slope z
  vec3 r=vec3(0.);float a;
  ${wf.map(i=>`a=dot(p,vec2(${i.kx.toFixed(5)},${i.ky.toFixed(5)}))-${i.w.toFixed(5)}*t+${i.p.toFixed(4)};r+=vec3(${i.a.toFixed(6)}*sin(a),vec2(${(i.a*i.kx).toFixed(6)},${(i.a*i.ky).toFixed(6)})*cos(a));`).join(`
  `)}
  return r*uWave;
}`,fh=class{constructor(e=512,t=220){this.rt=new Rt(e,e,{type:zn,format:mn,depthBuffer:!1,generateMipmaps:!0,minFilter:Wt,magFilter:Ct,wrapS:Wn,wrapT:Wn}),Te.tCau.value=this.rt.texture;let n=new kt(1.24,1.24,t,t);this.scene=new Cn,this.cam=new Rn(-.5,.5,.5,-.5,-1,1);let s=new Fe(n,new Nt({uniforms:{uTime:Te.uTime,uSun:Te.uSun,uWave:Te.uWave},depthTest:!1,depthWrite:!1,blending:rs,blendSrc:Ls,blendDst:Ls,vertexShader:`uniform float uTime;uniform vec3 uSun;varying vec2 a,b;${Ai}
        void main(){vec2 q=position.xy*${No.toFixed(1)};vec3 w=wave(q,uTime);
        vec2 off=w.yz*.25*1.25*1.9;a=q;b=q+off;gl_Position=vec4(b/${No.toFixed(1)}*2.,0.,1.);}`,fragmentShader:"varying vec2 a,b;void main(){float A=length(cross(vec3(dFdx(a),0.),vec3(dFdy(a),0.))),B=length(cross(vec3(dFdx(b),0.),vec3(dFdy(b),0.)));gl_FragColor=vec4(vec3(clamp(A/max(B,1e-9),0.,9.)),1.);}"}));s.frustumCulled=!1,this.scene.add(s)}render(e){e.setRenderTarget(this.rt),e.setClearColor(0,1),e.clear(),e.render(this.scene,this.cam),e.setRenderTarget(null)}},tn=(i,e,t=1)=>{let n=Te.uRip.value;n.unshift(n.pop()),n[0].set(i,e,Te.uTime.value,t)};var Za=43.98,Sf=-69.62,bn=Math.PI/180,{sin:nn,cos:cn,PI:w0,max:$n,min:ph,abs:OM,exp:_0,pow:e_}=Math,pi=kn.smoothstep,Tf=kn.lerp,Ja=kn.clamp,t_=15*6e4,n_=(i,e)=>{for(let t=1;t<i.length;t++)if(e<=i[t][0]){let[n,s]=i[t-1],[r,o]=i[t],a=(e-n)/(r-n);return Array.isArray(s)?s.map((u,l)=>Tf(u,o[l],a)):Tf(s,o,a)}return i.at(-1)[1]},i_={pads:[[0,0],[118,0],[135,.34],[150,.66],[170,1],[235,1],[262,.8],[285,.5],[305,.12],[320,0],[366,0]],padAge:[[0,-1],[140,-1],[156,-.4],[172,0],[235,.1],[270,.7],[292,1],[366,1]],weed:[[0,.2],[100,.14],[140,.46],[170,.9],[190,1],[250,1],[285,.7],[315,.34],[340,.24],[366,.2]],weedAge:[[0,1],[95,.8],[115,0],[245,0],[292,.9],[320,1],[366,1]],floating:[[0,0],[262,0],[275,.4],[288,1],[305,.8],[325,.15],[340,0],[366,0]],litter:[[0,.8],[100,.6],[180,.2],[262,.2],[290,.8],[310,1],[366,.8]],tree:[[0,[.06,.05,.044]],[122,[.065,.055,.042]],[136,[.095,.13,.035]],[160,[.04,.08,.024]],[255,[.045,.075,.022]],[276,[.24,.13,.022]],[288,[.33,.105,.018]],[305,[.14,.075,.03]],[318,[.06,.05,.044]],[366,[.06,.05,.044]]],leaves:[[0,.25],[122,.3],[145,.85],[160,1],[280,1],[300,.6],[318,.25],[366,.25]],murk:[[0,.88],[80,.95],[105,1.08],[150,1.02],[190,1],[260,.97],[320,.9],[366,.88]],growth:[[0,1.8],[150,1.9],[166,.8],[184,1],[244,1.45],[285,1.7],[366,1.8]]},Dr={spring:{name:"Spring",doy:144,water:16,air:15},summer:{name:"Summer",doy:184,water:24,air:24},autumn:{name:"Autumn",doy:285,water:13,air:11},openwinter:{name:"Winter without ice",doy:350,water:3,air:0},winter:{name:"Winter with ice",doy:24,water:2,air:-6,ice:.28,snow:.55}},Ds={cloud:.06,rain:0,snow:0,wind:.2,fog:0,storm:0},cs={sun:{name:"Sun",...Ds},partly:{name:"Sun and clouds",...Ds,cloud:.5,wind:.35},clouds:{name:"Clouds",...Ds,cloud:1,wind:.3},rain:{name:"Rain",...Ds,cloud:1,rain:.6,wind:.42},storm:{name:"Thunderstorm",...Ds,cloud:1,rain:1,wind:.95,storm:1,warm:!0},wind:{name:"Wind",...Ds,cloud:.3,wind:1},fog:{name:"Fog",...Ds,cloud:.9,fog:1,wind:.04},snow:{name:"Snow",...Ds,cloud:1,snow:.8,wind:.3,cold:!0}},s_=new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric"});function Ns(i=Date.now()){let e={};for(let{type:n,value:s}of s_.formatToParts(i))e[n]=+s;let t=Date.UTC(e.year,e.month-1,e.day,e.hour,e.minute,e.second);return{...e,h:e.hour+e.minute/60+e.second/3600,doy:Math.round((Date.UTC(e.year,e.month-1,e.day)-Date.UTC(e.year,0,1))/864e5)+1,offset:Math.round((t-i)/36e5*4)/4}}var Af=(i,e,t)=>{let n=Date.UTC(i,0,e)+t*36e5+162e5;return n-4.5*36e5-Ns(n).offset*36e5};function r_(i){let e=i/864e5-10957.5,t=23.439*bn,n=(18.697374558+24.06570982441908*e)*15*bn,s=(357.528+.9856003*e)*bn,r=(280.46+.9856474*e)*bn+(1.915*nn(s)+.02*nn(2*s))*bn,o=(134.963+13.064993*e)*bn,a=(93.272+13.22935*e)*bn,u=(218.316+13.176396*e)*bn+6.289*bn*nn(o),l=5.128*bn*nn(a),d=(h,p)=>{let c=Math.asin(nn(p)*cn(t)+cn(p)*nn(t)*nn(h)),v=Math.atan2(nn(h)*cn(t)-Math.tan(p)*nn(t),cn(h)),m=n+Sf*bn-v;return{alt:Math.asin(nn(Za*bn)*nn(c)+cn(Za*bn)*cn(c)*cn(m)),az:Math.atan2(nn(m),cn(m)*nn(Za*bn)-Math.tan(c)*cn(Za*bn))}};return{sun:d(r,0),moon:{...d(u,l),lit:(1-cn(u-r)*cn(l))/2},lst:n+Sf*bn}}function gh(i,e,t){let n=$n(1,i.slice(0,7).reduce((u,l)=>u+l.t,0)/7+2),s=t||0,r=0,o=0,a=0;for(let{t:u,snowfall:l=0,rain:d=0,doy:h}of i){let p=cn((h-172)/365*2*w0),c=u+3+2*p;if(s>0){let v=l/100;o+=v*.1,r=o>0?$n(r*.93+v,o/.45):0;let m=ph(o,$n(0,u)*.003+(u>1?d*3e-4:0));if(o>0&&(r*=1-m/o),o-=m,o<.001&&(o=r=0),u<-.5){let f=$n(0,o-.083*s);if(f>0){let x=ph(f,.03);s+=x,o-=x*.3,r=$n(0,r-x)}s+=-(u+.5)*86400*2.2/(306e6*(s+.08+5*r))}let g=o<.004?1:.25;s-=$n(0,u+2*(1+p)*g)*.005*g,n=1.5,s<=0&&(s=r=o=0,n=.8)}else n+=(c-n)/(n<4&&c<n?3.5:6),n<0&&(n=1,s=.012);e?.(a++,n,s,r)}return{water:n,ice:s,snow:r}}var Mf=i=>({t:7.7+12.8*cn((i-206)/365*2*w0),doy:i,snowfall:0});async function o_(){let i=`https://api.open-meteo.com/v1/forecast?latitude=${Za}&longitude=${Sf}&current=temperature_2m,weather_code,cloud_cover,precipitation,snow_depth,wind_speed_10m&daily=temperature_2m_mean,snowfall_sum,precipitation_sum${document.documentElement.dataset.idea==="days"?",temperature_2m_max,temperature_2m_min,weather_code,cloud_cover_mean,wind_speed_10m_max":""}&past_days=90&forecast_days=1&timezone=America%2FNew_York`,e=await fetch(i,{signal:AbortSignal.timeout(15e3),referrerPolicy:"no-referrer"});if(!e.ok)throw new Error("weather "+e.status);let{current:t,daily:n}=await e.json(),s=t.weather_code,r=n.time.map((c,v)=>({t:n.temperature_2m_mean[v],snowfall:n.snowfall_sum[v]||0,rain:n.precipitation_sum[v]||0,doy:Math.round((Date.parse(c)-Date.parse(c.slice(0,4)+"-01-01"))/864e5)+1})).filter(c=>Number.isFinite(c.t)),o=s>=71&&s<=77||s===85||s===86,a=s>=95,u=a||s>=51&&s<=67||s>=80&&s<=82,l=s===45||s===48,d=[65,67,82,97,99].includes(s)?1:[63,66,81,95,96].includes(s)?.65:s>=51&&s<=57?.2:.4,h={cloud:Ja(t.cloud_cover/100,0,1),rain:u?d:0,snow:o?Ja(.35+t.precipitation*.4,.35,1):0,wind:Ja(t.wind_speed_10m/40,.04,1),fog:l?1:0,storm:a?1:0},p=a?"thunderstorm":o?"snow":l?"fog":u?d<.3?"light rain":"rain":h.cloud>.85?"cloudy":h.cloud>.3?"sun and clouds":"clear";return{wx:h,name:p,air:t.temperature_2m,...gh(r.slice(0,-1)),snowOnIce:t.snow_depth||0,daily:n}}var Lr=new H,Ir=58*bn,dh=(i,e)=>{let t=$n(i,.05),n=e-Ir;Lr.set(nn(n)*cn(t),nn(t),-cn(n)*cn(t)),Te.uSunAir.value.copy(Lr),Te.uSun.value.set(Lr.x/1.333,Math.sqrt(1-(1-Lr.y**2)/1.777),Lr.z/1.333).normalize()},b0=i=>i.x*.3+i.y*.6+i.z*.1,mh=class{constructor(e,t){let n=(r,o)=>e.has(r)?o?o[e.get(r)]?e.get(r):"now":+e.get(r):"now",s=e.has("manual");this.season=n("season",Dr),this.weather=n("weather",cs),this.hour=n("hour"),s&&!e.has("real")&&(this.season==="now"&&(this.season="summer"),this.weather==="now"&&(this.weather="sun"),this.hour==="now"&&(this.hour=18.4)),this.onSeason=t,this.live=null,this.failed=!1,this.w={...Ds},this.t=0,this.flash=0,this.nextFlash=6,this.quiet=matchMedia("(prefers-reduced-motion: reduce)").matches,this.base={kd:Te.uKd.value.clone(),c:Te.uC.value.clone()},this.year(),Object.assign(this.w,this.sky()),(!s||e.has("real"))&&(this.loaded=this.load(),setInterval(()=>this.load(),t_))}async load(){try{this.live=await o_(),this.failed=!1}catch{this.failed=!this.live}this.season==="now"&&this.year(),this.onChange?.()}year(){let e=Dr[this.season],t=this.past||Ns(),n=e?e.doy:t.doy,s=n+(this.past?.frac||0),r=e?{water:e.water,ice:e.ice||0,snow:e.snow||0,air:e.air}:this.past?.env||null;if(!r){let u=this.live||{...gh(Array.from({length:120},(l,d)=>Mf(n-119+d))),air:Mf(n).t,snowOnIce:.1};r={water:u.water,ice:u.ice,air:u.air,snow:u.ice>0?Ja($n(u.snow,u.snowOnIce)/.12,0,.9):0}}let o=Object.fromEntries(Object.entries(i_).map(([u,l])=>[u,n_(l,s)])),a=this.env;this.env={...r,...o,doy:n,iced:r.ice>.01},Te.uIce.value=this.env.iced?1:0,Te.uSnow.value=r.snow,Te.uPads.value=o.pads,Te.uPadAge.value=o.padAge,Te.uWeed.value=o.weed,Te.uWeedAge.value=o.weedAge,Te.uFloat.value=o.floating*(this.env.iced?0:1),Te.uLitter.value=o.litter,Te.uTree.value.set(...o.tree),Te.uLeaves.value=o.leaves,(!a||a.doy!==n||a.iced!==this.env.iced)&&this.onSeason?.(this.env,!!a&&this.season==="now"&&this.was==="now"),this.was=this.season}sky(){let e=this.weather==="now"?this.past?.wx||this.live?.wx||cs.partly:cs[this.weather],t=this.env.air<2.5,n={cloud:e.cloud,rain:e.rain,snow:e.snow,wind:e.wind,fog:e.fog,storm:e.storm};return n.snow&&!t&&this.season!=="now"&&(n.rain=$n(n.rain,n.snow*.6),n.snow=0),n}set(e,t){this[e]=t,e==="season"&&(this.year(),cs[this.weather]&&!this.allowed(this.weather)&&(this.weather="clouds")),this.onChange?.()}allowed(e){let t=cs[e],n=Mf(this.env.doy).t;return!(t.cold&&ph(this.env.air,n)>4)&&!(t.warm&&$n(this.env.air,n)<5)}get h(){return this.hour==="now"?Ns().h:this.hour}step(e){this.env.iced||(Te.uDrift.value+=e*this.w.wind*.004),this.t+=e;let t=this.sky(),n=1-_0(-e/1.1);for(let s in t)this.w[s]+=(t[s]-this.w[s])*n;return this.nextFlash-=e,this.nextFlash<0&&(this.nextFlash=9+18*Math.random(),this.w.storm>.6&&!this.quiet&&(this.flash=1)),this.flash*=_0(-e/.22),this.light()}light(){let{w:e,env:t,t:n}=this,s=this.past||Ns(),r=!this.past&&this.season==="now"&&this.hour==="now",o=r?Date.now():Af(s.year,t.doy,this.h),a=r_(o),{alt:u,az:l}=a.sun;this.alt=u,this.moon=a.moon,this.lst=a.lst,(this.sunDir??(this.sunDir=new H)).set(nn(l-Ir)*cn(u),nn(u),-cn(l-Ir)*cn(u));let d=pi(u,-.035,.42),h=pi(u,-.17,.2),p=1-pi(u,.02,.5),c=.5+.3*nn(n*.071)+.17*nn(n*.163+2)+.08*nn(n*.39+1),v=Ja($n(pi(e.cloud-c,-.1,.14),pi(e.cloud,.82,1)),0,1),m=$n(v,e.fog),g=1-.975*m,f=(1-.26*e.rain)*(1-.28*e.storm)*(1-.22*e.snow);dh(u,l),Te.uSunCol.value.set(3.1,2.95-1.15*p,2.6-1.9*p).multiplyScalar(d*g);let x=Te.uSkyCol.value.set(.72+.1*p,.88-.08*p,1.02-.1*p).multiplyScalar(h*(.35+.65*d));Lr.set(.95,.96,.95).multiplyScalar(h*(.3+.75*d)),x.lerp(Lr,.9*m).multiplyScalar(f);let _=a.moon,y=this.season!=="now",A=y?.95:_.lit,T=y?1:pi(_.alt,-.04,.35),E=pi(1-h,.5,1)*T*A**1.4;h<.5&&(y?this.low?dh(...this.low):dh(.95,Ir+.55):dh(_.alt,_.az),Te.uSunCol.value.set(.125,.135,.145).multiplyScalar(E*g));let b=(1-h)*(.03+T*A**1.4*.04*(1-.35*e.cloud));x.x+=b*.82,x.y+=b,x.z+=b*1.2,x.addScalar(this.flash*.55*(1-.5*pi(h,0,1)));let S=t.iced?Tf(.62,.1,pi(t.snow,0,.95)):1;Te.uPass.value=S,x.multiplyScalar(S),Te.uCloud.value=$n(e.cloud*.55,m),Te.uRain.value=t.iced?0:e.rain,Te.uSnowfall.value=t.iced?0:e.snow,Te.uWind.value=t.iced?0:e.wind,Te.uWave.value=t.iced?0:.3+2*e.wind**1.25;let w=t.murk*(1+.16*e.rain*e.rain);Te.uKd.value.copy(this.base.kd).multiplyScalar(w),Te.uC.value.copy(this.base.c).multiplyScalar(w),this.dim=Te.uNight.value=1-h;let R=b0(Te.uSkyCol.value)*1.9+b0(Te.uSunCol.value)*(t.iced?.55:1),D=pi(Te.uSun.value.z,-.25,.3)*d*g;return this.exposure=ph(40,2.75*e_(4.6/$n(R,.001),.55)*(1+1.5*this.dim)*(t.iced?1.25:1))*(1+.4*D)*(1+.15*this.flash),this.night=1-h,Te.uBloom.value=pi(this.h,6.5,9)*(1-pi(this.h,14.5,17))*(1-.8*pi(e.rain,.2,.8)),{...t,...e,day:h,s:d*g,dark:1-h*(.3+.7*d)*(1-.3*m)*(.45+.55*S)}}};function M0(i,e){let t=new kt(44,40,1,1);t.rotateX(Math.PI/2),t.translate(0,0,-12);let n=new Fe(t,new Zt({uniforms:{...Te,tMir:{value:i},uMirM:{value:e}},side:At,vertexShader:"varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fragmentShader:Mt+Ai+`
      varying vec3 vW;uniform sampler2D tMir;uniform mat4 uMirM;uniform vec4 uRip[8];
      vec3 sky(vec3 d){
        float e=d.y;
        vec3 c=mix(vec3(1.12,1.12,1.05),vec3(.34,.60,1.),smoothstep(.0,.9,e))*uSkyCol*1.55;
        float mu=max(dot(d,uSunAir),0.);
        c+=uSunCol*(.35*pow(mu,10.)+1.1*pow(mu,90.)+26.*smoothstep(.9994,.9999,mu));
        float cl=texture2D(tNoise,d.xz/(d.y+.25)*.11+uTime*.0004).r;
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
        vec3 w=wave(vW.xz,uTime);
        vec2 sl=w.yz;
        // Capillary detail fades with distance so that it does not shimmer.
        float fine=exp(-d*.45);
        vec2 q=vW.xz*2.3;
        sl+=fine*.05*(texture2D(tNoise,q+vec2(uTime*.05,uTime*.031)).rg-.5+texture2D(tNoise,q*1.9-vec2(uTime*.06,-uTime*.043)).ba-.5);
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
        vec4 pr=uMirM*vec4(vW+vec3(sl.x,0.,sl.y)*.9,1.);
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
        gl_FragColor=vec4(fog(c,vW),1.);
      }`}));return n.frustumCulled=!1,n.renderOrder=-1,n}function S0(){let i=new Fe(new ts(60,60,60),new Zt({uniforms:Te,side:on,depthWrite:!1,vertexShader:"varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fragmentShader:Mt+"varying vec3 vW;void main(){vec3 d=normalize(vW-cameraPosition);d.y=min(d.y,.55);gl_FragColor=vec4(far(cameraPosition,d),1.);}"}));return i.frustumCulled=!1,i.renderOrder=-10,i}var{exp:WM,floor:T0}=Math,Ef=(i,e,t)=>i+(e-i)*t,Cf=kn.smoothstep,a_=di(99),l_=Float32Array.from({length:4096},()=>a_()),Ei=(i,e)=>{let t=T0(i),n=T0(e),s=i-t,r=e-n;s=s*s*(3-2*s),r=r*r*(3-2*r);let o=(a,u)=>l_[((u&63)<<6)+(a&63)];return Ef(Ef(o(t,n),o(t+1,n),s),Ef(o(t,n+1),o(t+1,n+1),s),r)},rt=(i,e)=>{let t=Cf(-e,2,9),n=bf-.95*t+.16*Cf(-i,1.2,4)+.1*Cf(i,2.2,5);return n+=.2*(Ei(i*.55+9,e*.55)-.5)+.085*(Ei(i*1.9,e*1.9+5)-.5)+.02*(Ei(i*7,e*7)-.5),n},qt={a:new H(.05,-2.02,-3.55),b:new H(3.35,.12,-2.15),r:.125},Nr=[[-2.15,-3.55,.52,.8],[-1.42,-3.95,.3,.7],[1.05,-1.92,.15,.62],[-.62,-4.9,.36,.6]];function $e({v:i="",vd:e="",f:t="",fd:n="",post:s="",uniforms:r={},side:o=At,transparent:a=!1,a2c:u=!1,depthWrite:l=!0,solid:d=!1,bulk:h=!1,...p}){return new Zt({top:12,uniforms:{...Te,...r},side:o,transparent:a,alphaToCoverage:u,depthWrite:l,...p,vertexShader:Mt+`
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
      }`,fragmentShader:Mt+x0+`
      varying vec3 vW,vN,vL;varying vec2 vUv;varying vec4 vX;
      ${n}
      void main(){
        cut(vW);
        vec3 N=normalize(vN),V=normalize(cameraPosition-vW);
        ${d?"if(uMir>.5&&uMir<1.5&&dot(N,V)<0.)discard;":""} // no view into a floating body from above
        ${h?(h===2?"if(!gl_FrontFacing&&dot(N,V)<0.)N=-N;":"")+"N=normalize(N+V*max(0.,.04-dot(N,V)));":"if(dot(N,V)<0.)N=-N;"} // round bodies: no flip of the light at the edge; 2 = open at the ends
        vec3 alb=vec3(.2),tr=vec3(0.);float gl=.1,sil=0.,ao=1.,alpha=1.,cov=1.;
        ${t}
        if(uMir>3.5){if(alpha<.5||cov<.18||uMir>4.5&&vW.y<.0)discard;gl_FragColor=vec4(dry(vW,N,V,alb,gl,sil,tr,ao),1.);return;} // seen from the air, or its mirror image on the water
        vec3 c=lit(vW,N,V,alb,gl,sil,tr,ao);
        ${s}
        c=fog(c,vW);if(cov<1.)c=mix(far(cameraPosition,-V),c,max(cov,0.)); // a thread thinner than a pixel lets the water behind it through
        gl_FragColor=vec4(c,alpha);
      }`})}var Et=`
vec3 bump(vec3 N,vec3 P,float h,float k){
  vec3 dx=dFdx(P),dy=dFdy(P);float hx=dFdx(h),hy=dFdy(h);
  vec3 r1=cross(dy,N),r2=cross(N,dx);float det=dot(dx,r1);
  vec3 g=sign(det)*(hx*r1+hy*r2);
  return normalize(abs(det)*N-k*g);
}`,mi=(i,e,t,n=[0,1])=>{let s=new ci(i,e,t.length),r=new $t;return t.forEach((o,a)=>{r.position.set(...o.p),r.rotation.set(...o.r||[0,0,0],"YXZ"),r.scale.set(...Array.isArray(o.s)?o.s:[o.s??1,o.s??1,o.s??1]),r.updateMatrix(),s.setMatrixAt(a,r.matrix)}),s.frustumCulled=!1,s.layers.disableAll(),n.forEach(o=>s.layers.enable(o)),s},Ln=(i,e,t,n)=>i.setAttribute(e,new Yn(new Float32Array(n),t)),gn=(i,...e)=>(i.traverse(t=>{t.layers.disableAll(),e.forEach(n=>t.layers.enable(n)),t.frustumCulled=!1}),i);function Zn(i){let e=new it,t=Object.keys(i[0].attributes),n=[],s=0;for(let r of t){let o=i[0].attributes[r].itemSize,a=new Float32Array(i.reduce((l,d)=>l+d.attributes[r].count*o,0)),u=0;for(let l of i)a.set(l.attributes[r].array,u),u+=l.attributes[r].array.length;e.setAttribute(r,new zt(a,o))}for(let r of i){for(let o of r.index.array)n.push(o+s);s+=r.attributes.position.count}return e.setIndex(n),e}var{sin:Jn,cos:Fs,PI:Fr,hypot:c_,max:Ka,min:xh,exp:Uo,sqrt:A0,abs:Rf}=Math,On=(i,e,t)=>i+(e-i)*t,h_=kn.smoothstep,vn=(...i)=>new H(...i),Pf=vn(0,1,0);function vh(i,e,t,n,{stiff:s=.5,torn:r=0,ph:o=0}={}){let a=new ns(i,!1,"catmullrom",s),u=a.computeFrenetFrames(t),l=[],d=[],h=[],p=[],c=a.getLength(),v=vn(),m=vn(),g=vn(),f=vn(),x=[];for(let A=-2;A<=t+2;A++){let T=xh(t,Ka(0,A)),E=T/t,b=u.tangents[T];a.getPointAt(E,v),f.crossVectors(b,Rf(b.y)>.95?vn(1,0,0):Pf).normalize(),g.crossVectors(f,b).normalize(),x.push(l.length/3);for(let S=0;S<=n;S++){let w=S/n*2*Fr,[R,D]=e(E,w),B=A<0?A===-2?.02:.72:A>t?A===t+2?.02:.72:1;m.copy(g).multiplyScalar(Fs(w)).addScaledVector(f,Jn(w));let U=A<1?-1:A>t-1?1:0,G=U>0?r*R*(2.6*Ei(w*2.3+o,3.1+B*2)+(B<1?-1.1:0)):0;l.push(v.x+m.x*R*B+b.x*G,v.y+m.y*R*B+b.y*G,v.z+m.z*R*B+b.z*G),d.push(S/n,E*c),h.push(D,R)}if(x.length>1)for(let S=0;S<n;S++){let w=x.at(-2)+S,R=x.at(-1)+S;p.push(w,w+1,R,w+1,R+1,R)}}let _=new it;_.setAttribute("position",new Ne(l,3)),_.setAttribute("uv",new Ne(d,2)),_.setAttribute("ext",new Ne(h,2)),_.setIndex(p),_.computeVertexNormals();let y=_.attributes.normal;for(let A of x){let T=vn().fromBufferAttribute(y,A).add(vn().fromBufferAttribute(y,A+n)).normalize();y.setXYZ(A,T.x,T.y,T.z),y.setXYZ(A+n,T.x,T.y,T.z)}return _}function E0(i){let e=new at,{a:t,b:n}=qt,s=n.clone().sub(t).normalize(),r=s.clone().cross(Pf).normalize(),o=r.clone().cross(s).normalize(),a=(U=1)=>(i()-.5)*2*U,u=U=>{let G=t.clone().lerp(n,U);return G.y+=.1*Jn(U*Fr)-.02+.018*Jn(U*11),G.z+=.06*Jn(U*5)+.015*Jn(U*13+1),G},l=[.16,.33,.485,.625,.755,.875],d=[],h=[];l.forEach((U,G)=>{let k=4+G%2,Y=i()*6.28;for(let V=0;V<k;V++){let $=U+a(.012),ee=Y+V/k*2*Fr+a(.3),K=o.clone().multiplyScalar(Fs(ee)).addScaledVector(r,Jn(ee)),te=K.clone().addScaledVector(s,.28+a(.12)).normalize(),oe=u($),L=K.y<-.25,le=oe.z+te.z>-2,q=i()<.42&&!L?On(.42,.95,i())*On(1.1,.75,$):On(.05,.24,i()**1.6);le&&(q=xh(q,Ka(.08,(-2.05-oe.z)/Ka(.05,te.z))));let j=On(.013,.027,i())*On(1.15,.8,$)*(q>.4?1.1:1);d.push([$,ee,j]),h.push([oe.addScaledVector(K,qt.r*On(1,.6,$)*.55),te,q,j])}});let p=(U,G)=>{let k=Fs(G),Y=Jn(G),V=Ei(k*1.6+5,Y*1.6+U*5)-.5,$=Rf(Ei(k*4.2+Y*3.1+9,U*3.2+Y*2.3)-.5)*2,ee=h_(Ei(k*1.5+21,Y*1.5+U*9)+.12*(Ei(k*5,Y*5+U*24)-.5),.54,.7),K=qt.r*On(1.12,.7,xh(1,U))*(1+.5*Uo(-U*24)+.15*V-.075*Uo(-(($/.3)**2))+.055*ee),te=0;for(let[oe,L,le]of d){let q=Rf(G-L)%(2*Fr);q=xh(q,2*Fr-q);let j=c_((U-oe)*4.3,q*qt.r)/(le*1.9);j<2.4&&(K+=le*.55*Uo(-j*j),te=Ka(te,Uo(-j*j)))}return[K,ee-.55*Uo(-(($/.22)**2))+(te>.4,0)]},c=vh(Array.from({length:15},(U,G)=>u(G/14*1.12)),(U,G)=>p(U*1.12,G),300,88,{stiff:.5}),v=[],m=(U,G,k,Y,V)=>{let $=V?4:6,ee=[U.clone()],K=[],te=G.clone(),oe=i()*40,L=k<.3||i()<(V?.3:.55),le=k<.3?.72:L?.42:.12,q=U.clone();for(let ne=0;ne<$;ne++)te.add(vn(a(),a()+.1,a()).multiplyScalar(k<.3?.1:.24+.1*V)).normalize(),q=q.clone().addScaledVector(te,k/$*(.75+.5*i())),ee.push(q),K.push(te.clone());let j=ne=>Y*On(1,le,ne**.85)*(1+(V?.25:.7)*Uo(-ne*k*34))*(1+.1*Jn(ne*k*60+oe));if(v.push(vh(ee,(ne,_e)=>{let xe=Ei(Fs(_e)*1.7+oe,Jn(_e)*1.7+ne*k*14)-.5;return[j(ne)*(1+.3*xe),xe>.16?.5:-.2*(xe<-.2)]},[30,14,8][V],[14,8,6][V],{stiff:.22,torn:L?1.3:0,ph:oe})),V<2&&k>.3){for(let ne=1;ne<$;ne++)if(i()<(V?.5:.8)){let _e=vn(a(),a(),a()).cross(K[ne]).normalize(),xe=On(.6,1.05,i());m(ee[ne],K[ne].clone().multiplyScalar(Fs(xe)).addScaledVector(_e,Jn(xe)).normalize(),k*On(.22,.52,i())*(1.1-ne/($+2)),j(ne/$)*On(.4,.62,i()),V+1)}}};for(let[U,G,k,Y]of h)m(U,G,k,Y,0);for(let U=0;U<34;U++){let G=-1.15-3.6*i(),k=a(.5)*(2.6-G),Y=i()*6.28,V=On(.07,.34,i()**2),$=5,ee=On(.0018,.0052,i())*(V>.2?1.25:1),K=i()*30,te=[];for(let oe=0;oe<=$;oe++){let L=k+Fs(Y)*V*oe/$+a(.008),le=G+Jn(Y)*V*oe/$+a(.008);te.push(vn(L,rt(L,le)+ee*.7+.01*i(),le))}if(v.push(vh(te,oe=>[ee*On(1.15,.5,oe),0],12,6,{stiff:.3,ph:K})),V>.16){let oe=te[2],L=oe.x+Fs(Y+.7)*V*.4,le=oe.z+Jn(Y+.7)*V*.4;v.push(vh([oe,vn((oe.x+L)/2,rt(L,le)+.012,(oe.z+le)/2+.006),vn(L,rt(L,le)+.006,le)],q=>[ee*On(.6,.22,q),0],8,5,{ph:K}))}}let g=U=>$e({bulk:!0,vd:"attribute vec2 ext;",v:"vX=vec4(ext,0.,0.);",fd:Et,f:`
    float R=vX.y,ar=vUv.x*6.2832*R,al=vUv.y,bark=smoothstep(.25,.75,vX.x),hole=smoothstep(-.15,-.85,vX.x);
    vec2 g=vec2(cos(vUv.x*6.2832),sin(vUv.x*6.2832))*R;
    float fw=max(length(fwidth(g)),1e-5),k1=1.-smoothstep(.15,.5,fw*${U?"420.":"190."}),k2=1.-smoothstep(.15,.5,fw*${U?"900.":"520."}),k3=1.-smoothstep(.10,.38,fw*${U?"160.":"62."}),k4=1.-smoothstep(.3,.8,length(fwidth(vW))*150.);
    float grain=mix(.5,vn(vec3(g*${U?"420.":"190."},al*7.)),k1),fine=mix(.5,vn(vec3(g*${U?"900.":"520."},al*21.)),k2),sw=max(.16,fw*${U?"160.":"62."}*1.9),split=k3*min(1.,.20/sw)*smoothstep(sw,.0,abs(vn(vec3(g*${U?"160.":"62."},al*3.1+7.))-.5)),big=fbm(vW*3.1),spot=fbm(vW*17.);
    vec3 wd=mix(vec3(.082,.062,.043),vec3(.165,.134,.098),grain*.6+fine*.4);wd=mix(wd,vec3(.074,.050,.031),smoothstep(.45,.7,big)*.6);wd*=1.-.72*split;
    float pl=fbm(vec3(g*70.,al*13.)),fv=max(.11,fw*48.*1.9),fis=min(1.,.14/fv)*smoothstep(fv,.0,abs(vn(vec3(g*48.,al*11.))-.5));vec3 bk=mix(vec3(.050,.034,.023),vec3(.115,.076,.050),pl)*(1.-.75*fis);
    alb=mix(wd,bk,bark*${U?".55":"1."})*(1.-.7*hole);
    float up=smoothstep(-.25,.85,N.y+.35*(spot-.5)),fuzz=mix(.5,vn(vW*150.)*.6+vn(vW*330.)*.4,k4),film=up*smoothstep(.30,.58,big*.45+spot*.55+.10);
    alb=mix(alb,mix(vec3(.044,.039,.020),vec3(.110,.092,.050),fuzz)*mix(.8,1.15,spot),film*.88);
    float hh=mix(.0022*grain+.0010*fine-.0050*split,.0060*pl-.0085*fis,bark)*${U?".35":"1."}+.0030*fuzz*film*k4;
    N=bump(N,vW,hh,1.);gl=.10*(1.-film);ao=mix(.42,1.,smoothstep(-.9,.35,N.y))*(1.-.55*hole)*mix(.6,1.,under(vW));`});e.add(new Fe(c,g(!1)),new Fe(Zn(v),g(!0)));let f=10,x=30,_=190,y=[],A=[],T=[],E=[],b=vn(),S=vn();for(let U=0;U<=_;U++)for(let G=0;G<=x;G++){let k=U/_*.985+.004,Y=(G/x-.5)*3.5,V=.004,$=(te,oe)=>{let L=u(te),le=u(te+.002).sub(u(te-.002)).normalize(),q=vn().crossVectors(le,Pf).normalize(),j=vn().crossVectors(q,le),ne=p(te,(oe+2*Fr)%(2*Fr))[0];return L.addScaledVector(j,Fs(oe)*ne).addScaledVector(q,Jn(oe)*ne)},ee=$(k,Y),K=vn().crossVectors(b.copy($(k,Y+.05)).sub(ee),S.copy($(k+V,Y)).sub(ee)).normalize();if(y.push(...ee),A.push(...K),T.push(Y*qt.r,k*4.2),U<_&&G<x){let te=U*(x+1)+G,oe=te+x+1;E.push(te,te+1,oe,te+1,oe+1,oe)}}let w=new it;w.setAttribute("position",new Ne(y,3)),w.setAttribute("normal",new Ne(A,3)),w.setAttribute("uv",new Ne(T,2)),w.setIndex(E),Ln(w,"sh",1,Array.from({length:f},(U,G)=>(G+1)/f)),e.add(mi(w,$e({a2c:!0,vd:"attribute float sh;",v:`
      float m=smoothstep(.40,.66,fbm(P*3.1)*.45+fbm(P*17.)*.55+.06),ln=mix(.004,.026,m*m)*smoothstep(-.35,.45,N.y);
      vec3 wv=vec3(sin(uTime*.7+P.x*5.+P.z*3.),0.,cos(uTime*.55+P.x*4.));P+=N*ln*sh+(wv*.35+vec3(0.,-.25,0.))*ln*sh*sh;vX=vec4(sh,m,ln,0.);`,f:`float s=vX.x,fw=length(fwidth(vUv))*1.;
      float a1=vn(vec3(vUv*210.,1.)),a2=vn(vec3(vUv*520.,4.)),far1=smoothstep(.002,.006,fw),d=mix(a1*.55+a2*.45,.5+.22*(vn(vec3(vUv*90.,2.))-.5),far1);
      float dens=mix(.20,.92,s)-.26*vX.y+.10;alpha=smoothstep(dens-.10,dens+.10,d)*smoothstep(.02,.35,vX.y)*mix(1.,.5,far1*s);if(alpha<.04)discard;
      alb=mix(vec3(.030,.027,.014),mix(vec3(.082,.075,.030),vec3(.118,.092,.050),fbm(vW*9.)),s)*mix(.75,1.2,d);tr=alb*.5;gl=0.;N=normalize(mix(N,vec3(0.,1.,0.),.35));ao=mix(.45,1.,s)*under(vW);`}),Array.from({length:f},()=>({p:[0,0,0]}))));let R=new kt(1,1,1,3);R.translate(0,.5,0);let D=[],B=[];for(let[U,G,k]of Nr)for(let Y=0;Y<620*k/.4;Y++){let V=i()*6.28,$=A0(i())*.84,ee=A0(Ka(0,1-$*$));D.push({p:[U+Fs(V)*$*k,rt(U,G)-.06*k+ee*k*.74,G+Jn(V)*$*k],r:[a(.8),i()*6.28,a(.8)],s:[.0022,.008+.022*i()**2,1]}),B.push(i(),i())}return Ln(R,"sd",2,B),e.add(mi(R,$e({vd:"attribute vec2 sd;",v:"float h=uv.y;P.x+=h*h*.010*sin(uTime*.8+sd.x*30.+P.x*3.);P.z+=h*h*.008*cos(uTime*.63+sd.y*30.);vX=vec4(sd,h,0.);",f:"alb=mix(vec3(.036,.033,.015),vec3(.090,.076,.036),vX.x)*mix(.5,1.1,vX.z);tr=alb*.6;gl=.0;N=normalize(mix(N,vec3(0.,1.,0.),.6));"}),D)),gn(e,0,1)}var{sin:u_,cos:f_,max:d_}=Math,In=(i,e,t)=>i+(e-i)*t,Ci=2.6,p_=[.05,.037,.023],m_=[.098,.075,.049],g_=[.02,.014,.009];function C0(i,e=2048){let t=di(77),n=[],s=(Y,V,$)=>Y.map((ee,K)=>In(ee,V[K],$)),r=0,o=1,a=2,u=3,l=(Y,V,$,ee,K,te,oe,L,le,q=0)=>{let j=d_($,ee)*1.1,ne=t();for(let _e of[-Ci,0,Ci])for(let xe of[-Ci,0,Ci]){let ze=Y+_e,Re=V+xe;ze>-j&&Re>-j&&ze<Ci+j&&Re<Ci+j&&n.push(ze,Re,$,ee,K,te+q*.1,oe,L,...le,ne)}},d=()=>t()*Ci,h=()=>t()*6.2832,p=(Y,V,$,ee)=>{for(let K=0;K<Y;K++){let te=In(V,$,t()),oe=t()<.5;l(d(),d(),te,te*In(.5,1,t()),h(),r,ee*In(.4,1,t()),oe?.55:.28,oe?m_:g_)}},c=()=>s(s([.018,.012,.008],[.15,.088,.042],t()**1.7),[.19,.152,.1],t()<.14?t():0),v=(Y,V,$,ee,K)=>{for(let te=0;te<Y;te++){let oe=In(V,$,t()**2.2);l(d(),d(),oe,oe*In(.45,.95,t()),h(),o,In(ee,K,t()),In(.42,.64,t()),c())}},m=(Y,V)=>{for(let $=0;$<Y;$++){let ee=In(.024,.056,t()),K=ee*In(.7,1.05,t()),te=d(),oe=d(),L=h(),le=[0,0,1,2,3][t()*5|0],q=In(.45,1,t())*(1-.45*V),j=s(c(),t()<.4?[.03,.02,.013]:[.205,.122,.058],t()*.75);l(te+.0022,oe+.0026,ee,K,L,a,.55*q,.36,[.01,.007,.004],le),l(te,oe,ee,K,L,a,q,In(.55,.75,t()),j,le)}};p(280,.06,.32,.5),v(9e3,.0014,.01,.3,.85),m(240,1),p(320,.03,.14,.55),v(4500,.0014,.008,.35,.9);for(let Y=0;Y<560;Y++){let V=t()<.3?5:1,$=In(.025,.052,t()),ee=d(),K=d(),te=h(),oe=s([.05,.027,.014],[.215,.12,.05],t()),L=In(.4,1,t());for(let le=0;le<V;le++){let q=te+(le?(t()-.5)*.5:0);l(ee+f_(q)*$,K+u_(q)*$,$,.0042,q,u,L,.7,oe)}}m(130,0),p(220,.012,.06,.45);for(let Y=0;Y<44;Y++){let V=In(.025,.11,t()**1.6),$=h(),ee=d(),K=d(),te=In(.008,.021,t());l(ee+.003,K+.0035,V,te*1.3,$,u,.6,.3,[.009,.006,.004],1),l(ee,K,V,te,$,u,.95,.92,s([.024,.016,.01],[.105,.078,.05],t()),1)}v(4200,.001,.005,.35,.9);let g=new Rs,f=new Float32Array(n),x=f.length/12,_=new Va(f,12);g.setAttribute("position",new Ne([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),g.setIndex([0,1,2,0,2,3]),g.instanceCount=x;for(let[Y,V]of[["a",0],["b",4],["c",8]])g.setAttribute(Y,new Ta(_,4,V));let y="float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}",A=new Nt({uniforms:{rel:{value:0}},depthTest:!1,depthWrite:!1,side:At,transparent:!0,blending:rs,blendSrc:po,blendDst:Qi,vertexShader:`attribute vec4 a,b,c;varying vec2 p;varying vec4 B,C;varying vec2 S;void main(){p=position.xy;B=b;C=c;S=a.zw;vec2 q=p*a.zw,o=vec2(cos(b.x),sin(b.x));gl_Position=vec4((a.xy+vec2(q.x*o.x-q.y*o.y,q.x*o.y+q.y*o.x))/${Ci.toFixed(1)}*2.-1.,0.,1.);}`,fragmentShader:y+`varying vec2 p;varying vec4 B,C;varying vec2 S;uniform float rel;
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
        gl_FragColor=vec4(rel>.5?vec3(h):sqrt(col),al*B.z);}`}),T=new Cn,E=new Fe(g,A),b=new Rn(-1,1,1,-1,0,1);E.frustumCulled=!1,T.add(E);let S=()=>new Rt(e,e,{depthBuffer:!1}),w=S(),R=S(),D=new ft,B=i.getClearAlpha();i.getClearColor(D),i.setClearColor(new ft(...p_.map(Math.sqrt)),1),i.setRenderTarget(w),i.clear(),i.render(T,b),A.uniforms.rel.value=1,i.setClearColor(new ft(.4,.4,.4),1),i.setRenderTarget(R),i.clear(),i.render(T,b);let U=new Rt(e,e,{depthBuffer:!1,generateMipmaps:!0,minFilter:Wt,magFilter:Ct,wrapS:Wn,wrapT:Wn,anisotropy:12}),G=new Fe(new kt(2,2),new Nt({uniforms:{A:{value:w.texture},B:{value:R.texture}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:y+"varying vec2 u;uniform sampler2D A,B;void main(){vec2 g=floor(gl_FragCoord.xy);float n=h2(g),k=h2(g+71.);gl_FragColor=vec4(texture2D(A,u).rgb*(.86+.28*n),texture2D(B,u).r+.05*(k-.5));}"})),k=new Cn;return G.frustumCulled=!1,k.add(G),i.setRenderTarget(U),i.render(k,b),i.setRenderTarget(null),i.setClearColor(D,B),w.dispose(),R.dispose(),g.dispose(),A.dispose(),U.texture}var{sin:_t,cos:sn,PI:xn,hypot:hs,max:R0,min:Lf,exp:_h,atan2:yh,sqrt:If,abs:v_,floor:sS}=Math,jt=(i,e,t)=>i+(e-i)*t,x_=kn.smoothstep;function y_(i){let e=new kt(20,15,260,220);e.rotateX(-xn/2),e.translate(0,0,-5.4);let t=e.attributes.position,n=new Float32Array(t.count),s=new H,r=qt.b.clone().sub(qt.a),o=r.lengthSq();for(let u=0;u<t.count;u++){let l=t.getX(u),d=t.getZ(u),h=rt(l,d);t.setY(u,h),s.set(l,h,d).sub(qt.a);let p=kn.clamp(s.dot(r)/o,0,1),c=s.addScaledVector(r,-p).length(),v=1-.72*_h(-(((c-.06)/.19)**2));for(let[m,g,f]of Nr)v*=1-.7*_h(-((R0(0,hs(l-m,d-g)-f*.82)/(.3*f))**2));n[u]=v}e.setAttribute("ao",new zt(n,1)),e.computeVertexNormals();let a=new Fe(e,$e({uniforms:{tLit:{value:C0(i)}},vd:"attribute float ao;",v:"vX.x=ao;",fd:Et+"uniform sampler2D tLit;",f:`
      vec2 q=vW.xz;float dist=length(cameraPosition-vW);
      float big=texture2D(tNoise,q*.21).r,mid=texture2D(tNoise,q*.83).g,small=texture2D(tNoise,q*3.1).b;
      // Two copies of the painted bottom, turned against each other, so that no pattern repeats.
      vec2 a=q/${Ci.toFixed(1)},b=vec2(q.x*.819-q.y*.574,q.x*.574+q.y*.819)/${Ci.toFixed(1)}*1.13+.37;
      float mx=smoothstep(.44,.56,big*.7+small*.3);vec4 la=texture2D(tLit,a),lb=texture2D(tLit,b),l=mix(la,lb,mx);
      float e=.0016+.0009*dist;vec2 A=vec2(e,0.)/${Ci.toFixed(1)},B=A.yx;
      float hx=mix(texture2D(tLit,a+A).a,texture2D(tLit,b+vec2(A.x*.819,A.x*.574)*1.13).a,mx),hz=mix(texture2D(tLit,a+B).a,texture2D(tLit,b+vec2(-A.x*.574,A.x*.819)*1.13).a,mx);
      vec3 mud=l.rgb*l.rgb*mix(.72,1.22,smoothstep(.32,.68,mid*.55+big*.45));
      mud=mix(mud,vec3(.040,.041,.017)*(.6+l.a),smoothstep(.54,.72,big*.6+small*.4)*.45); // thin green film
      float rough=.0042;
      if(uNest.z>.01){vec2 o=q-uNest.xy;float rr=length(o)+.035*(mid-.5)+.02*(small-.5),in1=smoothstep(.31,.24,rr)*uNest.z,rim=smoothstep(.06,.0,abs(rr-.33))*uNest.z;
        float peb=texture2D(tNoise,q*7.3).r,gr=fbm(vec3(q*58.,3.));vec3 sand=mix(vec3(.105,.082,.050),vec3(.215,.175,.112),smoothstep(.35,.65,peb*.5+gr*.5));sand=mix(sand,vec3(.055,.043,.028),smoothstep(.56,.68,gr)*.75);
        vec2 eg=q*230.;float egg=smoothstep(.36,.20,length(fract(eg)-.5))*step(hash(floor(eg)+2.),.62*smoothstep(.17,.04,rr));sand=mix(sand,vec3(.36,.28,.12),egg*.7);
        mud=mix(mud,sand,in1);mud*=1.-.25*rim;rough*=1.-.7*in1;N=bump(N,vW,.018*gr*in1,.5);}
      N=normalize(N+vec3(l.a-hx,0.,l.a-hz)*rough/e*exp(-dist*.10));
      alb=mud;gl=.02;ao=vX.x*under(vW)*mix(.62,1.08,smoothstep(.22,.62,l.a));`}));return gn(a,0,1)}function P0(i){let e=new nr,t=[];if(i===0)for(let u=0;u<=28;u++){let l=u/28,d=(.17+.1*_t(l*xn*9+1))*_t(xn*l**.8)+.008;t.push([d,l-.5])}else if(i===2)for(let u=0;u<=20;u++){let l=u/20,d=.3*_t(xn*l**.62)*(1-.25*l)+.012*(u%2);t.push([d,l*.9-.45])}if(i===1){let u=[[0,.55],[.1,.25],[.18,.28],[.17,.17],[.5,.28],[.38,.1],[.42,.02],[.22,-.06],[.36,-.24],[.12,-.22],[.02,-.26]];u.forEach(([l,d],h)=>h?e.lineTo(l,d):e.moveTo(l,d)),e.lineTo(.012,-.5),[...u].reverse().forEach(([l,d])=>e.lineTo(-l,d))}else e.moveTo(t[0][0],t[0][1]),t.forEach(([u,l])=>e.lineTo(u,l)),e.lineTo(.008,.64),[...t].reverse().forEach(([u,l])=>e.lineTo(-u,l));let n=new _r(e);n.rotateX(-xn/2);let s=n.toNonIndexed(),r=[],o=s.attributes.position.array;for(let u=0;u<o.length;u+=9){let l=[0,3,6].map(h=>[o[u+h],0,o[u+h+2]]),d=[0,1,2].map(h=>l[h].map((p,c)=>(p+l[(h+1)%3][c])/2));for(let h of[[l[0],d[0],d[2]],[d[0],l[1],d[1]],[d[2],d[1],l[2]],[d[0],d[1],d[2]]])h.forEach(p=>r.push(...p))}for(let u=0;u<r.length;u+=3)r[u+1]=.5*r[u]**2+.22*r[u+2]**2+.03*_t(r[u+2]*14+i);let a=new it;return a.setAttribute("position",new zt(new Float32Array(r),3)),a.setAttribute("uv",new zt(new Float32Array(r.length/3*2),2)),a.computeVertexNormals(),a}function __(i){let e=new at,t=$e({fd:Et,vd:"attribute vec3 tint;attribute float ls;varying vec3 vT;",v:"vT=tint;if(ls>uLitter||uNest.z>.5&&distance(M[3].xz,uNest.xy)<.33)P=M[3].xyz;float fresh=smoothstep(.35,.9,uLitter)*step(.30,ls);vT=mix(vT,vT.x*mix(vec3(1.25,.50,.10),vec3(1.35,.95,.14),fract(ls*17.)),fresh*.75);",f:`
    float vein=smoothstep(.02,.0,abs(vL.x))+.55*smoothstep(.12,.0,abs(fract((abs(vL.x)*.8+vL.z)*8.)-.5)*.9);
    float rot=fbm(vec3(vL.xz*9.,vT.x*40.));
    alb=vT*mix(.55,1.2,rot);alb=mix(alb,vec3(.10,.075,.04),smoothstep(.45,.75,texture2D(tNoise,vW.xz*2.3).g)*.55);alb*=1.-.25*vein;
    tr=alb*.25;gl=.08;ao=under(vW)*mix(.55,1.,smoothstep(-.02,.07,vL.y));`});t.fragmentShader=t.fragmentShader.replace(Et,"varying vec3 vT;"+Et);for(let n=0;n<3;n++){let s=[],r=[],o=[];for(let u=0;u<230;u++){o.push(u<95?0:(u-95)/135*.78+.21);let l=-.9-5*i()**1.3,d=(i()-.5)*(3-l*1.6),h=rt(d,l),p=.075+.06*i(),c=.05,v=(rt(d+c,l)-rt(d-c,l))/(2*c),m=(rt(d,l+c)-rt(d,l-c))/(2*c),g=i()*6.28;s.push({p:[d,h+.003+.006*i(),l],s:p,r:[m*.8*sn(g)+(i()-.5)*.5,g,(i()-.5)*.5]});let f=i(),x=.45+.6*i();r.push(jt(.13,.21,f)*x,jt(.075,.112,f)*x,jt(.034,.042,f)*x)}let a=P0(n);Ln(a,"tint",3,r),Ln(a,"ls",1,o),e.add(mi(a,t,s))}return e}function b_(i){let e=Nr.map(([t,n,s,r],o)=>{let a=new ka(1,22),u=a.attributes.position,l=new Map,d=[],h=[];for(let c=0;c<u.count;c++){let v=new H().fromBufferAttribute(u,c),m=v.toArray().map(g=>g.toFixed(4)).join();if(!l.has(m)){l.set(m,d.length/3);let g=(x,_)=>Ei(v.x*x+_+v.z*x*.7,v.y*x+_*1.7-v.z*x*.6)-.5,f=1+.42*g(1.3,o*7+3)+.16*g(3.1,o+11)+.05*g(8,5);d.push(t+v.x*f*s,rt(t,n)-.08*s+v.y*f*s*r,n+v.z*f*s*.9)}h.push(l.get(m))}let p=new it;return p.setAttribute("position",new Ne(d,3)),p.setAttribute("uv",new Ne(d.length/3*2,2)),p.setIndex(h),p.computeVertexNormals(),p});return gn(new Fe(Zn(e),$e({bulk:!0,fd:Et,f:`
    float g=fbm(vW*70.),b=fbm(vW*7.),s=fbm(vW*24.);
    alb=mix(vec3(.070,.064,.054),vec3(.165,.150,.128),smoothstep(.3,.7,g));
    float silt=smoothstep(-.05,.7,N.y+.35*(b-.5));
    alb=mix(alb,mix(vec3(.050,.042,.020),vec3(.108,.086,.048),s),silt*.92);
    N=bump(N,vW,.020*s+.006*g,.8);gl=.04;ao=mix(.38,1.,smoothstep(-.55,.45,N.y))*mix(.6,1.,s*1.4)*under(vW);`})),0,1)}function w_(i){let n=[],s=[],r=[],o=i?.4:.1;for(let u=0;u<=9;u++)for(let l=0;l<=72;l++){let d=l/72,h=o+d*(2*xn-2*o),p=u/9,c=p*(i?1+.13*sn(h-xn)+.1*_h(-((((d<.5?d:1-d)-.06)/.07)**2)):1+.05*_h(-(((d<.5?d:1-d)/.03)**2))),v=sn(h)*c*(i?1.12:1),m=_t(h)*c*(i?.88:1);if(n.push(v,.012*p*p*_t(h*5+i)+.02*p**6,m),s.push(h,p),u<9&&l<72){let g=u*73+l,f=g+72+1;r.push(g,g+1,f,g+1,f+1,f)}}let a=new it;return a.setAttribute("position",new Ne(n,3)),a.setAttribute("uv",new Ne(s,2)),a.setIndex(r),a.computeVertexNormals(),a}function M_(){let i=[],e=[],t=[],n=[],s=(o,a,u,l,d)=>{let h=i.length/3,p=9;for(let c=0;c<=p;c++)for(let v of[-1,-.5,0,.5,1]){let m=c/p,g=u*_t(xn*(.05+.95*m)**.72)**.8,f=.003+a*m;i.push(f*sn(o)-v*g*_t(o),l+.0012*(1-v*v)*-1+.001*m,f*_t(o)+v*g*sn(o)),e.push(v,m),t.push(d,o)}for(let c=0;c<p;c++)for(let v=0;v<4;v++){let m=h+c*5+v;n.push(m,m+1,m+5,m+1,m+6,m+5)}};for(let o=0;o<8;o++)s((o+.5)*xn/4,.041,.0092,-.003,2);for(let o=0;o<8;o++)s(o*xn/4+.1,.052,.01,-.0045,1);for(let o=0;o<4;o++)s(o*xn/2+.45,.05,.012,-.0062,0);let r=new it;return r.setAttribute("position",new Ne(i,3)),r.setAttribute("uv",new Ne(e,2)),r.setAttribute("ext",new Ne(t,2)),r.setIndex(n),r.computeVertexNormals(),r}var zo=[],Df=[];function S_(i){let e=new at,t=[[-2.15,-2.35,1.35,1.25,44],[-3.7,-4.6,1.6,1.6,24],[2.95,-3.9,1.3,1.3,26],[.3,.75,2.3,.85,26],[-.75,-5.9,1.3,.8,12],[1.55,-1.15,.5,.45,4],.../line|days/.test(document.documentElement.dataset.idea)||/idea=(line|days)/.test(location.search)?[[-.62,-1.12,.46,.26,6],[.62,-1.75,.42,.3,5]]:[]],n=[];for(let[d,h,p,c,v]of t){let m=Array.from({length:Math.ceil(v/6)},()=>{let g=i()*6.28,f=If(i())*.85;return[d+sn(g)*f*p,h+_t(g)*f*c,.8+.4*i()]});n.push(...m);for(let g=0,f=0;g<v&&f<900;f++){let x=i()*6.28,_=If(i()),y=d+sn(x)*_*p,A=h+_t(x)*_*c,T=.068+.068*i();if(zo.some(b=>hs(b.x-y,b.z-A)<(b.R+T)*.82)||hs(y,A+2.5)<.75)continue;let E=m.reduce((b,S)=>hs(S[0]-y,S[1]-A)*S[2]<hs(b[0]-y,b[1]-A)*b[2]?S:b);zo.push({x:y,z:A,R:T,yaw:i()*6.28,kind:i()<.3?1:0,s:i(),young:i()<.12,bx:E[0]+(i()-.5)*.12,bz:E[1]+(i()-.5)*.12}),g++}}let s=$e({fd:"",vd:Ai+"attribute vec4 sd;",v:`
      vec2 c=M[3].xz;vec3 w=wave(c,uTime);
      c=vec2(.012*sin(uTime*.31+sd.x*40.),.012*cos(uTime*.27+sd.y*40.));P.xz+=c;
      vec3 wp=wave(P.xz,uTime);P.y+=mix(w.x,wp.x,.7)-.0015+(uMir>3.5?.0055+.009*uv.y*uv.y*uv.y*step(.62,sd.y)*sin(uv.x*3.+sd.x*20.):0.);N=normalize(N-vec3(wp.y,0.,wp.z)*.7);vX=sd;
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
        if(vX.w>.5)alb=vec3(.085,.038,.022);alb=mix(alb,vec3(.26,.17,.05),old);alb=mix(alb,mix(vec3(.21,.145,.030),vec3(.115,.055,.024),vX.y)*(.7+.6*net),aut*.88);alb=mix(alb,vec3(.18,.06,.03),spr*.8);tr=vec3(0.);gl=mix(.55,.16,max(aut,old));ao=1.;}`});for(let d of[0,1]){let h=zo.filter(c=>c.kind===d),p=w_(d);Ln(p,"sd",4,h.flatMap(c=>[c.s,c.s*7.13%1,d,c.young?1:0])),e.add(mi(p,s,h.map(c=>({p:[c.x,0,c.z],r:[0,c.yaw,0],s:c.R})),[0,2]))}let r=[[-.95,-2.05],[-2.25,-2.95],[2.35,-3.15],[-1.7,-1.8],[-3.2,-4.3],[-.5,-5.4],...t.length>6?[[-.4,-1],[.6,-1.7],[-1.35,-1.75]]:[]].map(([d,h],p)=>{for(let c=0;;c++){let v=d+sn(c*2.4)*.011*c,m=h+_t(c*2.4)*.011*c;if(c>300||zo.every(g=>hs(g.x-v,g.z-m)>g.R+.05)){let g=n.reduce((f,x)=>hs(x[0]-v,x[1]-m)<hs(f[0]-v,f[1]-m)?x:f);return{x:v,z:m,R:.85+.25*i(),yaw:i()*6.28,kind:0,s:.9+.02*p%.08,bx:g[0],bz:g[1]}}}});Df.push(...r),e.add(mi(M_(),$e({vd:Ai+"uniform float uBloom;attribute vec2 ext;",v:`
      float gs=smoothstep(0.,.16,uPads*1.16-.93),cl=mix(.26,1.,uBloom)*gs;vec2 c=M[3].xz;vec3 w=wave(c,uTime),o=vec3(M[3].x,w.x,M[3].z);c=vec2(.012*sin(uTime*.31+M[3].x*4.),.012*cos(uTime*.27+M[3].z*4.));o.xz+=c;
      P=o+(P-vec3(M[3].x,0.,M[3].z))*vec3(cl,1.,cl);if(gs<.01)P=vec3(0.,9.,0.);vX=vec4(ext,uBloom,0.);`,f:`if(uMir==2.){gl_FragColor=vec4(.8);return;}
      float line=abs(fract(vUv.x*4.+.5)-.5),vein=smoothstep(.16,.02,line)*.5,t=vUv.y;
      if(vX.x<.5){alb=mix(vec3(.052,.066,.022),vec3(.090,.045,.024),smoothstep(.55,1.,abs(vUv.x)));tr=mix(vec3(.090,.115,.022),vec3(.12,.060,.020),smoothstep(.5,1.,abs(vUv.x)))*(1.-.4*vein);}
      else{alb=vec3(.42,.42,.37)*(1.-.12*vein);tr=vec3(.56,.57,.47)*mix(.62,1.,t)*(1.-.18*vein)*mix(.8,1.,step(1.5,vX.x));}
      gl=.2;ao=.95;N=vec3(N.x,-abs(N.y),N.z);`}),r.map(d=>({p:[d.x,0,d.z],r:[0,d.yaw,0],s:d.R})),[0,2]));let o=new xr(1,1,1,7,26,!0);o.translate(0,.5,0);let a=[],u=[],l=[];for(let d of[...zo,...r])a.push(d.bx,rt(d.bx,d.bz)-.02,d.bz),u.push(d.x,-.004,d.z),l.push(d.s,.0021+.0013*d.s+d.kind*.0012,d.s*3.7%1,d.kind);return Ln(o,"sa",3,a),Ln(o,"sb",3,u),Ln(o,"sd",4,l),e.add(mi(o,$e({vd:"attribute vec3 sa,sb;attribute vec4 sd;uniform float uPx;varying float vA;",fd:"varying float vA;",v:`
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
      alb=mix(alb,vec3(.070,.056,.032),smoothstep(.38,.66,gg)*smoothstep(1.,.15,vX.y));tr=alb*.35;gl=.22;cov=vA;`}),[...zo,...r].map(()=>({p:[0,0,0]})))),e}function T_(i,e,t){let n=[],s=[],r=[],o=[],a=[],u=new H(0,1,0),l=(p=1)=>(i()-.5)*2*p,d=(p,c)=>{let{n:v,L:m,W:g,id:f}=c,x=p.clone(),_=n.length/3,y=c.across||[-1,0,1],A=i(),T=c.hd;for(let E=0;E<=v;E++){let b=E/v,S=c.el-c.arch*b**(c.pow||1.3),w=new H(sn(T),0,_t(T)),R=w.clone().multiplyScalar(sn(S)).addScaledVector(u,_t(S)),D=new H(-_t(T),0,sn(T)),B=(c.twist||0)*b,U=R.clone().cross(D).negate();D.multiplyScalar(sn(B)).addScaledVector(U,_t(B)),U.crossVectors(D,R);let G=g*c.shape(b);for(let k of y){let Y=D.clone().multiplyScalar(k*G).addScaledVector(U,v_(k)*G*(c.fold||0)+(c.wavy||0)*g*k*k*_t(b*m*190+k*2+A*9));n.push(x.x+Y.x,x.y+Y.y,x.z+Y.z),o.push(Y.x,Y.y,Y.z,G),s.push(k,b),r.push(c.y,f,c.age,A)}if(x.addScaledVector(R,m/v),T+=(c.curl||0)/v,E<v)for(let k=0;k<y.length-1;k++){let Y=_+E*y.length+k,V=Y+y.length;a.push(Y,V,Y+1,Y+1,V,V+1)}}};if(t===0){let p=i()*9,c=m=>new H(.05*e*_t(m/e*3+p)-.05*e*_t(p),m,.05*e*sn(m/e*2.6+p)-.05*e*sn(p)),v=i()*6.28;for(let m=.09*e+.03;m<e;m+=jt(.05,.026,m/e)*jt(.8,1.25,i())){v+=xn+l(.75);let g=m/e,f=x_(g,.86,1),x=(.055+.08*_t(xn*Lf(1,.12+.86*g))**.8)*jt(.8,1.15,i())*(1-.35*f);d(c(m),{hd:v,el:jt(.55,1.25,f)+l(.25),arch:jt(1.7,.8,f)*jt(.7,1.25,i()),pow:1.2,L:x,W:x*jt(.135,.19,i()),n:11,id:0,y:g,age:kn.clamp(1-g*1.25+l(.3),0,1),across:[-1,-.55,0,.55,1],fold:jt(.25,.8,i()),wavy:.13,curl:l(.5),twist:l(.5),shape:_=>_<.07?.1:_t(xn*((_-.07)/.93)**.82)**.78+.02})}for(let m=0;m<20;m++)for(let g of[0,xn/2]){let f=c(e*m/20),x=c(e*(m+1)/20).sub(f);if(d(f,{hd:yh(x.z,x.x),el:yh(x.y,hs(x.x,x.z)),arch:0,twist:0,L:x.length(),W:jt(.0021,.0012,m/20),n:1,id:2,y:m/20,age:.5,shape:()=>1}),g)break}}else if(t===1)for(let p=0;p<11;p++){let c=i()*6.28,v=e*jt(.38,1.05,i());d(new H(.014*sn(c),0,.014*_t(c)),{hd:c+l(.5),el:1.5-.35*i(),arch:jt(.15,2,i()**1.6),pow:1.9,L:v,W:jt(.0021,.0036,i()),n:18,id:1,y:.5,age:i()**2,fold:.12,twist:l(1.6),curl:l(1.1),shape:m=>(1-m**6*.9)*(.75+.25*Lf(1,m*8))})}else if(t===3)for(let p=0;p<15;p++){let c=p/15*6.28+l(.2),v=e*jt(.6,1.1,i());d(new H(.004*sn(c),0,.004*_t(c)),{hd:c,el:jt(.5,1.25,i()),arch:jt(.5,1.3,i()),L:v,W:.0026,n:7,id:1,y:.5,age:.25+.6*i(),fold:.3,shape:m=>1-m**1.6*.95})}else{let p=c=>new H(e*(c-.5),.05*_t(c*5),.07*_t(c*6.5));for(let c=0;c<84;c++){let v=c/84,m=p(v),g=(.02*_t(xn*Lf(1,.1+v*.9))**.5+.004)*jt(.8,1.2,i());for(let f=0;f<4;f++){let x=xn/2*(f%2?1:-1)+l(.9),_=l(1.4),y={across:[-1,1],hd:x,el:_,arch:.5*i(),L:g,W:32e-5,n:2,id:3,y:v,age:i(),curl:l(.8),shape:T=>1-.6*T};d(m,y);let A=m.clone().add(new H(sn(x)*sn(_),_t(_),_t(x)*sn(_)).multiplyScalar(g*.45));d(A,{...y,hd:x+.7,L:g*.6,n:1}),d(A,{...y,el:_+.7,L:g*.55,n:1}),i()<.3&&d(A,{hd:i()*6.28,el:-1.2,arch:0,L:.0026,W:.001,n:3,id:4,y:v,age:i(),shape:T=>_t(xn*(.1+.85*T))})}}for(let c=0;c<28;c++){let v=p(c/28),m=p((c+1)/28).sub(v);d(v,{hd:yh(m.z,m.x),el:yh(m.y,hs(m.x,m.z)),arch:0,L:m.length(),W:.001,n:1,id:2,y:c/28,age:.3,shape:()=>1})}}let h=new it;return h.setAttribute("position",new Ne(n,3)),h.setAttribute("uv",new Ne(s,2)),h.setAttribute("ext",new Ne(r,4)),h.setAttribute("off",new Ne(o,4)),h.setIndex(a),h.computeVertexNormals(),h}function A_(i){let e=new at,[t,n]=[!1,!0].map(o=>$e({transparent:o,depthWrite:!o,vd:"attribute vec4 ext,sd;attribute vec4 off;uniform float uPx;varying vec2 vA;",v:`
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
      ${o?"alpha=min(1.,vA.x*(kd>2.5&&kd<3.5?mix(3.4,1.25,t)*mix(.55,1.15,vX.y)*mix(.6,1.3,fract(sd*7.)):1.5));if(kd<2.5)alb*=.55;":"cov=vA.x;ao=mix(.55,1.,smoothstep(0.,.35,vX.y))*mix(.8,1.,.5+.5*up);"}`})),s=(o,a,u,l=1)=>{for(let d=0;d<l;d++){let h=u.filter((c,v)=>v%l===d);if(!h.length)continue;let p=T_(i,a*jt(.9,1.1,i()),o);Ln(p,"sd",4,h.flatMap(()=>[i(),i(),o===3?2:i(),o===2?1:0])),e.add(mi(p,o===2?n:t,h))}},r=(o,a,u,l,d=0)=>Array.from({length:l},()=>{let h=i()*6.28,p=If(i())*u,c=o+sn(h)*p,v=a+_t(h)*p;return{p:[c,rt(c,v)-.01+d,v],r:[0,i()*6.28,0],s:.75+.45*i()}});s(0,1.15,[...r(-1.75,-2.25,.46,8),...r(2.5,-4.1,.7,6)],4),s(0,.8,[...r(-1.3,-1.85,.26,4),...r(-2.7,-2.9,.6,9),...r(1.9,-3.7,.5,6),...r(-.2,-5.6,.9,7)],4),s(0,.5,[...r(1.62,-1.52,.16,3),...r(-1,-2.6,.3,5)],2),s(1,.75,[...r(.35,-3,.5,12),...r(-1.05,-3.3,.5,11),...r(1.55,-2.6,.35,9)],4),s(1,.42,[...r(-.55,-1.85,.3,7),...r(.75,-1.7,.22,5),...r(.1,-2.4,.4,7)],3),s(2,.42,[{p:[-1.12,-.16,-2.3],r:[0,.5,.06]},{p:[-1.85,-.12,-2.75],r:[.1,1.6,-.05]},{p:[2.05,-.2,-2.9],r:[0,-.4,-.1],s:1.1},{p:[-.62,-.1,-2.75],r:[0,.9,.04]},{p:[-2.6,-.24,-3.3],r:[0,.2,.1],s:1.2}],2);{let o=[];for(let a=0;a<64;a++){let u=E_(i)*1.7,l=-1.2-1.9*i();o.push({p:[u,rt(u,l)-.003,l],r:[0,i()*6,0],s:jt(.7,1.25,i())})}s(3,.058,o,3)}return e}var E_=i=>(i()-.5)*2;function C_(i){let e=new is(1,28,18),t=e.attributes.position;for(let s=0;s<t.count;s++){let r=t.getX(s),o=t.getY(s),a=t.getZ(s);t.setXYZ(s,r*.05*(1+.16*o),o*.028+.006*r,a*.0165*(1-.25*r)*(1-.35*R0(0,o)))}e.computeVertexNormals();let n=[[-.38,-1.62],[-.28,-1.75],[.52,-2.05],[.18,-1.98],[-.78,-2.2],[.95,-2.35],[-.1,-2.7],[.42,-2.62]].map(([s,r])=>({p:[s,rt(s,r)+.012,r],r:[(i()-.5)*.4,i()*6.28,.75+.3*i()],s:.8+.4*i()}));return gn(mi(e,$e({bulk:!0,fd:Et,f:"float d=length(vL.xy*vec2(1.,1.8)-vec2(-.028,.012));float ring=sin(d*980.+5.*fbm(vL*70.)),band=fbm(vec3(d*90.,2.,1.));alb=mix(vec3(.020,.016,.010),vec3(.050,.036,.018),band)*(1.+.10*ring);alb=mix(alb,vec3(.078,.060,.036),smoothstep(.42,.72,fbm(vW*46.)+.25*N.y)*.8);N=bump(N,vW,.00022*ring,1.);gl=.25;ao=mix(.45,1.,smoothstep(-.02,.02,vL.y+vL.x*.5));"}),n),0,1)}function R_(i){let e=new at,t=$e({solid:!1,vd:Ai+"attribute vec4 sd;varying vec3 vT;",fd:"varying vec3 vT;",v:`
      float on=step(sd.x,uFloat);vec3 o=M[3].xyz;vec3 l=P-o;
      if(sd.w<.5){ // afloat, pushed by the wind
        o.x=mod(o.x+uDrift*(.7+.6*sd.y)*40.+7.,14.)-7.;o.xz+=.03*vec2(sin(uTime*.23+sd.y*40.),cos(uTime*.19+sd.z*40.));vec3 w=wave(o.xz,uTime);
        P=o+l*vec3(1.,.35,1.)+vec3(0.,w.x-.004,0.);N=normalize(vec3(-w.y,1.,-w.z)+(N-vec3(0.,1.,0.))*.4);
      }else{ // sinking: it slides from side to side and turns
        float k=fract(uTime*.011+sd.y),a=uTime*(.8+.5*sd.z)+sd.x*30.,ca=cos(.75*sin(a)),sa=sin(.75*sin(a)),y=a*.35,cy=cos(y),sy=sin(y);
        l=vec3(l.x*cy-l.z*sy,l.y,l.x*sy+l.z*cy);l=vec3(l.x*ca-l.y*sa,l.x*sa+l.y*ca,l.z);N=vec3(-sa,ca,0.);
        o.y=-2.1*k;o.x+=.16*sin(a)+.25*k;P=o+l;on*=step(k,.93);
      }
      if(on<.5)P=vec3(0.,9.,0.);
      vT=sd.z<.34?vec3(.62,.10,.02):sd.z<.62?vec3(.72,.34,.03):sd.z<.84?vec3(.74,.55,.05):vec3(.30,.17,.05);vX=sd;`,f:`if(uMir==2.){gl_FragColor=vec4(.9);return;}
      float vein=smoothstep(.02,.0,abs(vL.x))+.55*smoothstep(.12,.0,abs(fract((abs(vL.x)*.8+vL.z)*8.)-.5)*.9),sp=fbm(vec3(vL.xz*11.,vX.y*40.));
      alb=vT*.30*mix(.6,1.1,sp);tr=vT*(1.-.5*vein)*mix(.55,1.1,sp);tr=mix(tr,vec3(.10,.05,.015),smoothstep(.60,.72,sp)*.8);gl=.2;`});for(let n=0;n<3;n++){let s=[],r=[];for(let u=0;u<40;u++){let l=u>33;s.push({p:l?[(i()-.5)*2.6,0,-1.2-1.6*i()]:[(i()-.5)*14,0,.4-6.4*i()],r:[0,i()*6.28,0],s:.07+.055*i()}),r.push(l?.3+.1*i():i()*.98+.01,i(),i(),l?1:0)}let o=P0(n);Ln(o,"sd",4,r);let a=mi(o,t,s,[0,1,2]);a.frustumCulled=!1,e.add(a)}return e}function L0(i){let e=di(20260724),t=new at;return t.add(y_(i),__(e),E0(e),b_(e),S_(e),A_(e),C_(e),R_(e)),t}var Nf=new Rn(-1,1,1,-1,0,1),I0=new it;I0.setAttribute("position",new Ne([-1,-1,0,3,-1,0,-1,3,0],3));var ja=(i,e)=>{let t=new Cn,n=new Fe(I0,new Nt({uniforms:i,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;
`+e}));return n.frustumCulled=!1,t.add(n),t.mat=n.material,t},Ur=(i={})=>new Rt(4,4,{type:zn,depthBuffer:!1,minFilter:Ct,magFilter:Ct,...i}),bh=class{constructor(e,t){this.gl=e,this.cam=t,this.main=Ur({depthBuffer:!0,samples:4,generateMipmaps:!0,minFilter:Wt}),this.main.depthTexture=new vr(4,4,os),this.ray=Ur(),this.ray2=Ur(),this.q=Ur(),this.q2=Ur(),this.e=Ur(),this.e2=Ur();let n=t.near.toFixed(3),s=t.far.toFixed(1),r=`float lin(float d){float z=d*2.-1.;return 2.*${n}*${s}/(${s}+${n}-z*(${s}-${n}));}`;this.shafts=ja({...Te,tD:{value:this.main.depthTexture},uInv:{value:new dt},uF:{value:0}},Mt+r+`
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
      }`),this.blur=ja({t:{value:null},s:{value:new De},k:{value:0}},`uniform sampler2D t;uniform vec2 s;uniform float k;
      void main(){vec4 c=vec4(0.);float w=0.,d0=texture2D(t,u).a;for(int i=-5;i<=5;i++){float f=float(i);vec4 x=texture2D(t,u+s*f);float g=exp(-f*f*.09)*mix(1.,exp(-abs(x.a-d0)*1.6),k);c+=x*g;w+=g;}gl_FragColor=vec4(c.rgb/w,k>.5?d0:1.);}`),this.copy=ja({t:{value:this.main.texture},l:{value:2}},"uniform sampler2D t;uniform float l;void main(){gl_FragColor=vec4(clamp(textureLod(t,u,l).rgb,0.,14.),1.);}"),this.final=ja({t:{value:this.main.texture},tD:{value:this.main.depthTexture},tR:{value:this.ray.texture},tQ:{value:this.q.texture},tE:{value:this.e.texture},px:{value:new De},exposure:{value:1},time:Te.uTime,near:{value:1},night:{value:0},grain:{value:1}},r+`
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
      }`),this.grow=ja({t:{value:null},time:Te.uTime},`uniform sampler2D t;uniform float time;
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
      }`),this.small=new Rt(4,4,{depthBuffer:!1}),this.out=null,this.f=0}size(e,t,n=1){this.w=e,this.h=t,this.cut=n,this.main.setSize(e,t);let s=(r,o,a)=>{for(let u of[r,o])u.setSize(Math.max(2,Math.ceil(e/a)),Math.max(2,Math.ceil(t/a)))};s(this.ray,this.ray2,3),s(this.q,this.q2,4),s(this.e,this.e2,16);for(let r of[this.main,this.ray,this.ray2,this.q,this.q2,this.e,this.e2])r.scissorTest=n<1,r.scissor.set(0,0,r.width,Math.ceil(r.height*n));this.final.mat.uniforms.px.value.set(1/e*t/900,1/t*t/900)}go(e,t){this.gl.setRenderTarget(t),this.gl.render(e,Nf)}soften(e,t,n,s=1){let r=this.blur.mat.uniforms;r.k.value=n,r.t.value=e.texture,r.s.value.set(s/e.width,0),this.go(this.blur,t),r.t.value=t.texture,r.s.value.set(0,s/e.height),this.go(this.blur,e)}finish(e=null){let t=this.cam,n=this.shafts.mat.uniforms;n.uInv.value.multiplyMatrices(t.matrixWorld,t.projectionMatrixInverse),n.uF.value=this.f++%8,Nf.position.copy(t.position),Nf.updateMatrixWorld(),this.go(this.shafts,this.ray),this.soften(this.ray,this.ray2,1),this.copy.mat.uniforms.t.value=this.main.texture,this.copy.mat.uniforms.l.value=2,this.go(this.copy,this.q),this.soften(this.q,this.q2,0),this.copy.mat.uniforms.t.value=this.q.texture,this.copy.mat.uniforms.l.value=0,this.go(this.copy,this.e),this.soften(this.e,this.e2,0,1.2),this.go(this.final,e)}};function D0(i=6500){let e=new Rs;e.setAttribute("position",new Ne([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);let t=3,n=()=>(t=t*16807%2147483647)/2147483647;e.setAttribute("sd",new Yn(Float32Array.from({length:i*4},n),4)),e.instanceCount=i;let s=new Fe(e,new Zt({top:12,uniforms:Te,transparent:!0,depthWrite:!1,blending:rs,blendSrc:Ls,blendDst:Qi,vertexShader:Mt+`attribute vec4 sd;varying vec2 q;varying vec4 c;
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
      }`,fragmentShader:"varying vec2 q;varying vec4 c;void main(){float r=dot(q,q);float a=exp(-r*3.6)*(1.-smoothstep(.7,1.,r));gl_FragColor=c*a;}"}));return s.frustumCulled=!1,s.renderOrder=20,s}var{sin:wh,cos:Ff,PI:Mh,abs:us,sign:N0,max:fs,min:zr,pow:Bn,sqrt:Sh}=Math,Us=i=>i.trim().split(/\s+/).map(e=>e.split(":").map(Number)),P_={bass:{top:Us("0:0 .03:.022 .07:.041 .12:.060 .18:.083 .25:.106 .32:.122 .4:.128 .5:.121 .6:.099 .7:.069 .78:.052 .83:.049 .88:.054"),bot:Us("0:-.022 .03:-.054 .07:-.074 .12:-.089 .18:-.103 .25:-.115 .35:-.126 .45:-.121 .55:-.104 .65:-.078 .75:-.054 .81:-.047 .88:-.052"),wid:Us("0:.020 .03:.040 .07:.053 .12:.062 .18:.071 .25:.077 .35:.076 .5:.064 .6:.049 .7:.032 .8:.017 .88:.0025"),eye:[.098,.021,.0155],mouth:[.132,-.046,-.006],op:.272,fins:[["d1",.33,.52,[.03,.054,.058,.054,.046,.034,.022],10],["d2",.525,.715,[.056,.083,.086,.078,.06,.036],0],["an",.585,.715,[.036,.066,.074,.066,.04],0]],tail:[.845,.118,.022,.05],pel:[.305,-.112,.024,.1,.046],pec:[.292,-.018,.062,.112,.062]},wperch:{top:Us("0:0 .03:.021 .08:.047 .14:.078 .2:.109 .27:.137 .34:.149 .42:.145 .52:.121 .62:.091 .7:.063 .76:.049 .81:.046 .87:.052"),bot:Us("0:-.014 .03:-.034 .08:-.058 .14:-.080 .2:-.098 .28:-.115 .36:-.122 .46:-.118 .55:-.100 .63:-.075 .7:-.055 .76:-.046 .81:-.044 .87:-.050"),wid:Us("0:.009 .03:.023 .08:.038 .15:.050 .25:.058 .38:.057 .5:.047 .62:.033 .72:.020 .8:.012 .87:.002"),eye:[.076,.02,.0165],mouth:[.064,-.025,-.005],op:.238,fins:[["d1",.272,.468,[.045,.092,.115,.108,.09,.062,.03],9],["d2",.478,.668,[.088,.094,.08,.062,.046,.036],0],["an",.565,.69,[.05,.088,.08,.058,.04],0]],tail:[.835,.125,.058,.03],pel:[.278,-.11,.02,.118,.04],pec:[.25,-.034,.048,.14,.046]},sunfish:{top:Us("0:0 .03:.034 .07:.068 .12:.106 .18:.147 .26:.187 .35:.205 .45:.199 .55:.167 .64:.120 .72:.075 .78:.058 .82:.058 .88:.064"),bot:Us("0:-.016 .03:-.046 .07:-.078 .12:-.110 .18:-.140 .27:-.170 .37:-.182 .48:-.172 .57:-.140 .65:-.100 .72:-.066 .78:-.054 .82:-.054 .88:-.060"),wid:Us("0:.010 .03:.027 .08:.044 .15:.056 .28:.064 .42:.057 .55:.041 .68:.024 .78:.013 .88:.002"),eye:[.096,.026,.0205],mouth:[.056,-.02,-.005],op:.262,fins:[["d1",.29,.495,[.052,.078,.086,.088,.086,.084,.084],10],["d2",.497,.685,[.092,.118,.126,.112,.078,.044],0],["an",.545,.69,[.066,.104,.116,.1,.056],0]],tail:[.845,.124,.028,.05],pel:[.312,-.172,.022,.146,.048],pec:[.288,-.036,.058,.2,.056]}};function Uf(i){let e=i.length,t=[],n=[];for(let s=0;s<e-1;s++)t.push((i[s+1][1]-i[s][1])/(i[s+1][0]-i[s][0]));for(let s=0;s<e;s++)n.push(s===0?t[0]:s===e-1?t[e-2]:t[s-1]*t[s]<=0?0:2*t[s-1]*t[s]/(t[s-1]+t[s]));return s=>{if(s<=i[0][0])return i[0][1];if(s>=i[e-1][0])return i[e-1][1];let r=0;for(;s>i[r+1][0];)r++;let o=i[r+1][0]-i[r][0],a=(s-i[r][0])/o,u=a*a,l=u*a;return(2*l-3*u+1)*i[r][1]+(l-2*u+a)*o*n[r]+(3*u-2*l)*i[r+1][1]+(l-u)*o*n[r+1]}}var L_=(i,e)=>{let t=fs(0,zr(1,e))*(i.length-1),n=zr(i.length-2,t|0);return i[n]+(i[n+1]-i[n])*(t-n)},ko=.4;function F0(i,e=1){let t=P_[i],n=Uf(t.top),s=Uf(t.bot),r=Uf(t.wid),[o,a,u]=t.mouth,l=t.top.at(-1)[0],d=K=>u+(a-u)*Bn(zr(1,K/o),1.15),h=()=>({p:[],n:[],uv:[],d:[],h:[],i:[]}),p=(K,te,oe,L,le,q,j,ne,_e,xe=0,ze=0,Re=0)=>{K.p.push(ko-te,oe,L),K.uv.push(le,q),K.d.push(j,te,ne,_e),K.h.push(ko-xe,ze,Re)},c=h(),v=h(),m=fs(16,Math.round(40*e)),g=(K,te,oe,L,le,q,j,ne=0)=>{for(let _e=0;_e<m;_e++){let xe=_e/m*2*Mh,ze=Ff(xe),Re=wh(xe),F=.92,He=ze>0?j+(oe-j)*Bn(ze,F):j-(j-L)*Bn(-ze,F),ke=le*N0(Re)*Bn(us(Re),F),Ue=He;ne&&ze*ne>0&&(Ue=j+(He-j)*.25-ne*.55*(oe-L)*(1-(ke/le)**2)*us(ze)),p(K,te,Ue,ke,te,1-us(xe/Mh-1),ne&&ze*ne>.25?3:q,0,0,o,a,0)}},f=(K,te,oe)=>{for(let L=0;L<oe-1;L++)for(let le=0;le<m;le++){let q=te+L*m+le,j=te+L*m+(le+1)%m;K.i.push(q,q+m,j,j,q+m,j+m)}},x=Math.round(104*e),_=[];for(let K=0;K<=x;K++){let te=K/x;_.push(l*(te*.55+.45*te*te))}_[0]=5e-4;let y=0;for(let K of _){let te=fs(0,zr(1,(K-o)/.02)),oe=K<o,L=n(K),le=s(K),q=oe?d(K)-.002:d(o)+(le-d(o))*Sh(te),j=Sh(zr(1,K/.018+.02)),ne=r(K)*1*(.35+.65*j),_e=oe?q+(L-q)*.22:(L+q)/2*(.35+.65*te)+(q+(L-q)*.22)*.65*(1-te),xe=1+.045*fs(0,1-us((K-t.op+.035)/.06));g(c,K,oe?q+(L-q)*(.55+.45*j):L,q,ne*xe,0,_e)}f(c,y,_.length),c.p.push(ko+6e-4,(n(0)+u)/2,0),c.uv.push(0,.4),c.d.push(0,0,0,0),c.h.push(ko-o,a,0);{let K=c.p.length/3-1;for(let te=0;te<m;te++)c.i.push(K,te,(te+1)%m)}let A=Math.round(20*e),T=c.p.length/3,E=-.006;for(let K=0;K<=A;K++){let te=K/A,oe=E+(o+.035-E)*te,L=fs(0,oe),le=Sh(zr(1,te*5+.03)),q=d(L)-.001-.01*fs(0,te-.72),j=s(L)*(1-.04*te),ne=q+(j-q)*(.35+.65*le);g(c,oe,q,ne,r(fs(.006,L))*.97*(.3+.7*le)*(1-.12*te),1,q-(q-ne)*.18,1)}f(c,T,A+1);{let K=c.p.length/3;p(c,E-.001,u-.008,0,0,.9,1,0,0,o,a,0);for(let te=0;te<m;te++)c.i.push(K,T+te,T+(te+1)%m)}let[b,S,w]=t.eye,R=n(b),D=b<o?d(b):s(b),B=b<o?D+(R-D)*.22:(R+D)/2,U=Bn(fs(0,(S-B)/(R-B)),1/.92),G=r(b)*Bn(Sh(fs(0,1-U*U)),.92);for(let K of[-1,1]){let te=c.p.length/3,oe=Math.round(20*e),L=7;for(let le=0;le<=L;le++)for(let q=0;q<=oe;q++){let j=le/L*1.45,ne=q/oe*2*Mh,_e=wh(j)*w;p(c,b+Ff(ne)*_e,S+wh(ne)*_e,K*(G-w*.42+Ff(j)*w*.72),0,0,2,le/L,ne)}for(let le=0;le<L;le++)for(let q=0;q<oe;q++){let j=te+le*(oe+1)+q,ne=j+oe+1;K<0?c.i.push(j,j+1,ne,j+1,ne+1,ne):c.i.push(j,ne,j+1,j+1,ne,ne+1)}}let k=(K,te,oe,L,le)=>{let q=v.p.length/3;for(let j=0;j<=te;j++)for(let ne=0;ne<=oe;ne++){let _e=j/te,xe=ne/oe,[ze,Re,F]=L(_e,xe),He=le?le(_e):[L(_e,0)[0],L(_e,0)[1],0];p(v,ze,Re,F,_e,xe,K,xe,_e,...He)}for(let j=0;j<te;j++)for(let ne=0;ne<oe;ne++){let _e=q+j*(oe+1)+ne,xe=_e+oe+1;v.i.push(_e,xe,_e+1,_e+1,xe,xe+1)}},Y=e>.7?1:.5;for(let[K,te,oe,L,le]of t.fins){let q=K==="an",j=q?s:n,ne=q?-1:1,_e=q?.55:le?.28:.55;k({d1:4,d2:5,an:7}[K],le?le*6:Math.round(26*Y),Math.round(8*Y),(xe,ze)=>{let Re=te+(oe-te)*xe,F=L_(L,xe);if(le){let ke=us(xe*le-Math.round(xe*le))*2;F*=1-.2*Bn(ke,1.4)}else F*=Bn(fs(0,1-Bn(us(xe*2-1),9)),.5)*.5+.5;let He=j(Re)-ne*.01;return[Re+ze*F*_e*(.6+.55*xe),He+ne*ze*(F+.01),0]})}{let[K,te,oe,L]=t.tail,le=n(K),q=s(K);k(6,Math.round(36*Y),Math.round(12*Y),(j,ne)=>{let _e=j*2-1,xe=(le+q)/2+(le-q)/2*_e*.92,ze=1-oe*(1-Bn(us(_e),1.5))-L*Bn(us(_e),7),Re=te*N0(_e)*Bn(us(_e),.92),F=Bn(ne,.85);return[K-.012+(ze-K+.012)*ne,xe+(Re-xe)*(F*.75+.25*ne*ne),0]},j=>[K,0,0])}for(let K of[-1,1]){let[te,oe,L,le,q]=t.pel,[j,ne,_e,xe,ze]=t.pec;k(8,Math.round(12*Y),Math.round(8*Y),(Re,F)=>{let He=le*(1-.45*Bn(Re,1.6));return[te+He*F,oe+q*(.1+.55*F)*-Re*1+.002,K*(L+.01*F)]},()=>[te,oe,K*L]),k(9,Math.round(14*Y),Math.round(9*Y),(Re,F)=>{let He=xe*(1-.55*Bn(us(Re-.32)/.68,2)),ke=ze*(.24+.76*wh(zr(1,F*.78+.06)*Mh*.62));return[j+He*F,ne+ke*(.5-Re),K*(_e+.002)]},()=>[j,ne,K*(_e-.004)])}let V=K=>{let te=new it;return te.setAttribute("position",new Ne(K.p,3)),te.setAttribute("uv",new Ne(K.uv,2)),te.setAttribute("aD",new Ne(K.d,4)),te.setAttribute("aH",new Ne(K.h,3)),te.setIndex(K.i),te.computeVertexNormals(),te},$=new Float32Array(512*4);for(let K=0;K<512;K++){let te=K/511*l;$.set([n(te),s(te),r(te),te<o?d(te):9],K*4)}let ee=new Si($,512,1,mn,fi);return ee.needsUpdate=!0,{body:V(c),fins:V(v),prof:ee,end:l,spec:t}}var k0={bass:0,wperch:1,sunfish:5,fry:6},I_={bass:[64,26],wperch:[48,20],sunfish:[40,24],fry:[50,20]},D_=`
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
}`;function N_(i,e,t){let n=t.spec,s=new Cn,r=new Rn(-1,1,1,-1,0,1),o=new Nt({vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:D_,depthTest:!1,uniforms:{prof:{value:t.prof},end:{value:t.end},opx:{value:n.op},pass:{value:0},sp:{value:k0[e]},eye:{value:new H(...n.eye)},scl:{value:new De(...I_[e])},hinge:{value:new De(n.mouth[0],n.mouth[1])},tNoise:Te.tNoise}});s.add(new Fe(new kt(2,2),o));let a=e==="fry"?256:2048,u=e==="fry"?64:640;return[0,1].map(l=>{let d=new Rt(a,u,{depthBuffer:!1,generateMipmaps:!0,minFilter:Wt,magFilter:Ct,anisotropy:8});return o.uniforms.pass.value=l,i.setRenderTarget(d),i.render(s,r),i.setRenderTarget(null),d.texture})}var U0=`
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
    vec3 h=vec3(${ko.toFixed(2)}-uHinge-.05,0.,0.);float a=iB.x*.10*smoothstep(uHinge+.03,uHinge-.02,s);p=h+rz(a)*(p-h);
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
}`,z0=`
varying vec3 vW;centroid varying vec3 vP,vN,vS;centroid varying vec4 vD,vC;centroid varying vec2 vUv;uniform sampler2D tSkin,tForm;uniform float uSp,uEnd,uLen;uniform vec3 uFin,uRay;uniform float uPale;
${Et}
vec3 wet(vec3 N,vec3 V,vec3 alb,float gl,float sil,float ao,vec3 tr){
  vec3 c=lit(vP,N,V,alb,gl,0.,tr,ao);
  // Guanine plates stand upright in the skin and mirror the water at eye level.
  vec3 Q=normalize(mix(N,vS*sign(dot(vS,N)),.55));sil*=smoothstep(.0,.22,dot(Q,V)); // a plate that looks away mirrors nothing
  vec3 e=around(vP,reflect(-V,Q))*2.4+sunAt(vP)*.10*pow(max(dot(normalize(uSun+V),Q),0.),9.);
  return mix(c,e*mix(vec3(.75),alb*3.2,.55)*ao,sil);
}`;function O0(i,e,t){let[n,s]=N_(i,e,t),r={bass:[[.13,.125,.055],[.07,.07,.028]],wperch:[[.17,.165,.125],[.08,.08,.055]],sunfish:[[.16,.135,.045],[.075,.065,.02]],fry:[[.15,.14,.075],[.08,.075,.04]]}[e],o={...Te,tSkin:{value:n},tForm:{value:s},uSp:{value:k0[e]},uEnd:{value:t.end},uLen:{value:1},uHinge:{value:t.spec.mouth[0]},uWaves:{value:e==="pickerel"?.92:e==="sunfish"?1.15:1},uFin:{value:new H(...r[0])},uRay:{value:new H(...r[1])},uPale:{value:0}},a=new Zt({top:3,exact:!0,uniforms:o,side:At,vertexShader:Mt+U0,fragmentShader:Mt+z0+`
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
    }`.replace("instScale()","uLen")}),u=new Zt({top:3,exact:!0,uniforms:o,side:At,transparent:!0,depthWrite:!0,vertexShader:Mt+U0,fragmentShader:Mt+z0+`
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
    }`});return{body:a,fins:u}}var{sin:Of,cos:V0,PI:Ch,hypot:F_,max:Th,min:Ah,exp:G0,abs:mS,sqrt:gS,atan2:vS,asin:xS}=Math,se=(i=0,e=0,t=0)=>new H(i,e,t),Ee=(i,e,t)=>Th(e,Ah(t,i)),de=(i,e,t)=>i+(e-i)*t,et=kn.smoothstep,gi=i=>i-2*Ch*Math.round(i/(2*Ch)),Ge=(i,e)=>1-G0(-i/e),zf=11,O=(i=1,e)=>{zf=zf*16807%2147483647;let t=zf/2147483647;return e===void 0?t*i:i+(e-i)*t},kr=i=>i[Math.floor(O()*i.length)],kf=qt.b.clone().sub(qt.a),U_=kf.lengthSq(),Kn=se(),Eh=se();function jn(i,e,t,n=.05){t.set(0,0,0);let s=rt(i.x,i.z)+e-i.y;s>0&&(t.y+=s);let r=i.y+n+e*.5;r>0&&(t.y-=r);let o=Ee(Kn.copy(i).sub(qt.a).dot(kf)/U_,0,1);Eh.copy(qt.a).addScaledVector(kf,o),Eh.y+=.1*Of(o*Ch),Kn.copy(i).sub(Eh);let a=Kn.length(),u=qt.r+e-a;u>0&&t.addScaledVector(Kn,u/Th(a,.01));for(let[l,d,h,p]of Nr)Kn.set(i.x-l,(i.y-rt(l,d))/p,i.z-d),a=Kn.length(),u=h+e-a,u>0&&t.addScaledVector(Kn,u/Th(a,.01));return Kn.set(i.x,i.y+1.12,i.z),a=Kn.length(),u=.42+e-a,u>0&&t.addScaledVector(Kn,u/Th(a,.01)),t}var z_=se(),B0=se();function Oo(i,e,t,n,s,r,o){jn(i,s,r,o);for(let a of[n,t])jn(z_.copy(i).addScaledVector(e,a),s*.7,B0,-9).lengthSq()>r.lengthSq()&&r.copy(B0);return r}var Ft=class extends Fe{constructor(e,t,n,s,r,o=1){let a=new it,u=(t+1)*(n+1),l=[],d=new Float32Array(u*2);for(let h of["position","normal"])a.setAttribute(h,new zt(new Float32Array(u*3),3).setUsage(as));for(let h=0;h<=t;h++)for(let p=0;p<=n;p++)if(d.set([p/n,h/t],(h*(n+1)+p)*2),h<t&&p<n){let c=h*(n+1)+p,v=c+n+1;l.push(c,c+1,v,v,c+1,v+1)}a.setAttribute("uv",new zt(d,2)),a.setIndex(l),super(a,r),Object.assign(this,{pts:Array.from({length:e},()=>se()),seg:t,ring:n,rad:s,flat:o,up:se(0,1,0),frustumCulled:!1}),this.curve=new ns(this.pts,!1,"centripetal")}update(){let e=this.geometry.attributes.position,t=this.geometry.attributes.normal,{seg:n,ring:s,rad:r,flat:o}=this;for(let a=0;a<=n;a++){let u=a/n;this.curve.getPoint(u,Kn);let l=this.curve.getTangent(u,Eh),d=this.side,h=d?d.dot(l):0,p=d?d.x-l.x*h:l.y*this.up.z-l.z*this.up.y,c=d?d.y-l.y*h:l.z*this.up.x-l.x*this.up.z,v=d?d.z-l.z*h:l.x*this.up.y-l.y*this.up.x,m=F_(p,c,v)||1,g=[p/m,c/m,v/m],f=[g[1]*l.z-g[2]*l.y,g[2]*l.x-g[0]*l.z,g[0]*l.y-g[1]*l.x],x=r(u),_=a*(s+1),y=typeof o=="function"?o(u):o;for(let A=0;A<=s;A++){let T=A/s*2*Ch,E=V0(T),b=Of(T);e.setXYZ(_+A,Kn.x+x*(g[0]*b*y+f[0]*E),Kn.y+x*(g[1]*b*y+f[1]*E),Kn.z+x*(g[2]*b*y+f[2]*E)),t.setXYZ(_+A,g[0]*b/y+f[0]*E,g[1]*b/y+f[1]*E,g[2]*b/y+f[2]*E)}}e.needsUpdate=t.needsUpdate=!0}},Rh=class extends Fe{constructor(e=260){let t=new Rs;t.setAttribute("position",new Ne([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),t.instanceCount=e;let n=new Yn(new Float32Array(e*4),4).setUsage(as),s=new Yn(new Float32Array(e*2),2).setUsage(as);t.setAttribute("pa",n),t.setAttribute("pb",s),super(t,new Zt({top:12,uniforms:Te,transparent:!0,depthWrite:!1,blending:rs,blendSrc:Ls,blendDst:Qi,vertexShader:Mt+"attribute vec4 pa;attribute vec2 pb;varying vec2 q;varying vec3 vW;varying vec2 k;void main(){q=position.xy;k=pb;vW=pa.xyz;gl_Position=projectionMatrix*(viewMatrix*vec4(pa.xyz,1.)+vec4(position.xy*pa.w*vec2(1.,pb.x<.5?.84:1.),0.,0.));}",fragmentShader:Mt+`varying vec2 q;varying vec3 vW;varying vec2 k;void main(){
        float r=length(q);if(r>1.||k.y<=0.)discard;vec3 V=normalize(cameraPosition-vW);
        if(k.x<.5){ // bubble: a bright rim that mirrors the light from above
          vec3 N=normalize(vec3(q,sqrt(1.-r*r)));vec3 w=(vec4(N,0.)*viewMatrix).xyz;
          vec3 c=around(vW,reflect(-V,w));float f=.10+.9*pow(r,3.5);c=c*f*2.2+sunAt(vW)*pow(max(dot(w,uSun),0.),40.)*1.6;
          float a=(.12+.62*pow(r,4.))*k.y*smoothstep(1.,.93,r);gl_FragColor=vec4(fog(c,vW)*a,a);
        }else{ float n=fbm(vec3(q*2.+k.x*7.,k.x*3.));float a=smoothstep(1.,.1,r+.7*(n-.5))*k.y*.5;
          vec3 c=vec3(.21,.155,.085)*(sunAt(vW)*.45+uSkyCol*down(vW.y)*.9);gl_FragColor=vec4(fog(c,vW)*a,a);}
      }`})),Object.assign(this,{a:n,b:s,n:e,k:0,frustumCulled:!1,renderOrder:12,P:Array.from({length:e},()=>({life:0}))})}add(e,t,n,s,r){let o=this.P[this.k++%this.n];Object.assign(o,{x:e.x,y:e.y,z:e.z,vx:t.x,vy:t.y,vz:t.z,size:n,life:s,age:0,kind:r,s:O()})}bubbles(e,t,n=.03,s=.004){for(let r=0;r<t;r++)this.add(se(e.x+O(-1,1)*n,e.y+O(-1,1)*n,e.z+O(-1,1)*n),se(O(-.04,.04),.1,O(-.04,.04)),s*O(.4,1.5),12,0)}silt(e,t,n=.05){for(let s=0;s<t;s++)this.add(se(e.x+O(-1,1)*n*.6,e.y+O(0,.5)*n,e.z+O(-1,1)*n*.6),se(O(-.03,.03),O(.005,.03),O(-.03,.03)),n*O(.6,1.2),O(3,6),1+O())}step(e){this.P.forEach((t,n)=>{if(t.life>0)if(t.age+=e,t.life-=e,t.kind<1){let s=Ah(.34,.12+t.size*26);t.vy+=(s-t.vy)*Ge(e,.12),t.x+=(t.vx+.03*Of(t.age*15+t.s*9))*e,t.z+=(t.vz+.03*V0(t.age*13+t.s*7))*e,t.y+=t.vy*e,t.y>-.004&&(t.life=0),this.a.setXYZW(n,t.x,t.y,t.z,t.size),this.b.setXY(n,0,1)}else{let s=G0(-e*1.3);t.vx*=s,t.vy*=s,t.vz*=s,t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e,this.a.setXYZW(n,t.x,t.y,t.z,t.size*(1+t.age*.5)),this.b.setXY(n,t.kind,Ah(1,t.age*5)*Ah(1,t.life/2)/(1+t.age*.45))}t.life<=0&&this.b.setXY(n,0,0)}),this.a.needsUpdate=this.b.needsUpdate=!0}};var{sin:Ut,cos:rr,PI:or,hypot:k_,max:wn,min:Ri,exp:W0,abs:Bf,sqrt:Ph,atan2:Lh,asin:O_}=Math,Qa=new $t,qi=se(),Vf=se(),Dn=se(),zs=class{constructor(e){Object.assign(this,{L:.3,pos:se(),yaw:0,pitch:0,roll:0,v:0,w:0,phase:O(9),amp:.1,bend:0,lag:0,jaw:0,gill:0,pecP:O(9),pecA:.6,pecW:.6,fin:.8,tone:O(),seed:O(),dir:se(1,0,0),go:0,turn:1.6,tau:.22,accel:.5,stride:.62,breath:1,nose:0,burst:0,coast:0,drift:se(),jawT:0,gillT:0,finT:.8,push:se(),alarm:0,away:se(),top:.05,hidden:!1,glide:!1,age:O(20),rowing:0},e),this.r=this.r||this.L*.16,this.home=this.pos.clone(),this.t=0,this.wait=0}heading(e=qi){return e.set(rr(this.yaw)*rr(this.pitch),Ut(this.pitch),-Ut(this.yaw)*rr(this.pitch))}toward(e){this.dir.copy(e).sub(this.pos);let t=this.dir.length();return t>1e-5&&this.dir.divideScalar(t),t}flee(e,t=1){this.alarm>.35||(this.alarm=t*O(.7,1.1),this.away.copy(this.pos).sub(e),this.away.y*=.5,this.away.x+=O(-.1,.1),this.pos.z>-1.1&&this.away.z>0&&(this.away.x=(this.away.x<0?-1:1)*wn(Bf(this.away.x),this.away.z),this.away.z=0),this.away.normalize(),this.burst=O(.1,.22),this.lag=0)}step(e){this.age+=e,this.t+=e;let t=this.go,n=this.turn,s=this.tau,r=this.dir;this.alarm>0&&(this.alarm-=e,r=this.away,t=wn(t,5.5*Ri(2.4,Ph(.2/this.L))*et(this.alarm,0,.5)+1),n=14,s=.05,this.finT=.1),this.burst>0&&(this.burst-=e,t=wn(t,7*Ri(2.2,wn(1,Ph(.2/this.L)))));let o=this.heed,a=o&&this.m!=="strike"&&this.m!=="coil"&&this.m!=="hooked"?o.length():0;a>.06&&(t=wn(t,Ri(1.7,.25+1.5*a)*Ri(1.6,Ph(.4/this.L))));let u=this.heading(Vf);this.L>.12?Oo(this.pos,u,-.38*this.L,.38*this.L,this.r,this.push,this.top):jn(this.pos,this.r,this.push,this.top),Dn.copy(this.pos).addScaledVector(u,this.L*(.5+this.v/this.L*.35));let l=jn(Dn,this.r*1.3,se(),this.top),d=qi.copy(r).addScaledVector(l,9/wn(this.L,.12)).addScaledVector(this.push,6/wn(this.L,.12));a>.06&&d.addScaledVector(o,2.6),d.normalize();let h=Lh(-d.z,d.x),p=Ee(O_(Ee(d.y,-1,1)),-.95,.8)*Ri(1,.25+this.v/this.L)+this.nose,c=gi(h-this.yaw),v=this.v/this.L<.15,m=n*(v?.55:1),f=(Ee(c*(n>8?12:2.6),-m,m)-this.w)*Ge(e,s);this.w+=f,this.yaw+=this.w*e,this.pitch+=(p-this.pitch)*Ge(e,n>8?.08:.45),this.roll+=(Ee(-this.w*.16*Ri(1.5,this.v/this.L),-.5,.5)+(this.list||0)-this.roll)*Ge(e,.25);let x=t;this.glide&&this.alarm<=0&&(this.coast-=e,this.coast<-this.on&&(this.coast=O(.4,1.3),this.on=O(.35,.9)),x*=this.coast>0?.62:1.45),this.on??(this.on=.6),x*=wn(.35,1-Bf(c)*.35);let _=x*this.L,A=_>this.v?t>4?.06:this.accel:t<.05?.55:.9,T=this.v;this.v+=(_-this.v)*Ge(e,A),this.pos.addScaledVector(this.heading(Vf),this.v*e).addScaledVector(this.drift,e).addScaledVector(this.push,Ri(1,e*7));let E=this.v/this.L,b=Ee((this.v-T)/e/this.L*.5,-.3,1.6),S=this.glide&&this.coast>0&&this.alarm<=0,w=E/this.stride*(1-this.rowing*.6)+.35+(this.fan||0)*1.1,R=S?.1:(this.fan||0)+Ee(.1+E*.55+b*.8,.08,1.5)*(1-this.rowing*.75);this.phase+=2*or*Ri(w,14)*e,this.amp+=(R-this.amp)*Ge(e,.1),this.bend+=(Ee(-this.w*(n>8?.16:.36),-1.15,1.15)-this.bend)*Ge(e,.06),this.lag+=(Ee(f/e*.035,-.9,.9)-this.lag)*Ge(e,.07);let D=1-et(E,.3,1.3);this.pecP+=e*2*or*de(.7,1.15+this.rowing*1.1,D)*(1+.3*Ut(this.age*.7)),this.pecA+=(de(.06,.72+this.rowing*.35,D)-this.pecA)*Ge(e,.3),this.pecW+=(de(.1,.72,D)-this.pecW)*Ge(e,.3),this.fin+=(this.finT-this.fin)*Ge(e,.18);let B=this.age*2*or*this.breath*(1+E*.15),U=.5+.5*Ut(B);this.jaw+=(wn(this.jawT,.045+.06*U)-this.jaw)*Ge(e,this.jawT>.3?.022:.07),this.gill+=(wn(this.gillT,.25*(.5+.5*Ut(B-1.3)))-this.gill)*Ge(e,.05)}write(e,t){Qa.position.copy(this.pos),Qa.rotation.set(this.roll,this.yaw,this.pitch,"YZX"),Qa.scale.setScalar(this.hidden?0:this.L),Qa.updateMatrix(),e.set(t,Qa.matrix,[this.phase,this.amp,this.bend,this.lag],[this.jaw,this.gill,this.pecP,this.fin],[this.seed,this.pecA,this.pecW,this.tone])}mouth(e=se()){return this.heading(e).multiplyScalar(this.L*.4).add(this.pos)}};function el(i,e,t,n,s=1){i.go=0;let r=i.seed*40,o=i.age;qi.copy(t).sub(i.pos);let a=qi.length();i.drift.lerp(qi.multiplyScalar(Ri(.5,.05/wn(a,.02))).add(Vf.set(Ut(o*.37+r)*.01,Ut(o*.52+r*2)*.008,rr(o*.31+r)*.01).multiplyScalar(s)),Ge(e,.8)),a>i.L*.8?(i.toward(t),i.go=.35):n!==void 0&&i.dir.set(rr(n+.22*Ut(o*.21+r)),.04*Ut(o*.3+r),-Ut(n+.22*Ut(o*.21+r)))}var Gf=[[-1.35,-1.02,-2.35,-.15],[.95,-1.42,-2.55,2.9],[-.55,-1.38,-2.75,.2],[2,-.72,-2.55,2.75],[-2.25,-.75,-2.9,-.2],[.35,-1.55,-2.2,3.3],[-.95,-.62,-1.75,-.35]],B_=[[.62,-1.78,-2.45,2.9],[.15,-1.72,-2.75,.3],[-.75,-1.74,-2.55,-.1],[1.35,-1.66,-2.75,2.7],[-1.45,-1.72,-2.9,.2]],H0=i=>i.act<.4?B_:Gf,Or=class extends zs{constructor(e,t){super({L:e,pos:se(...Gf[t*3%7]),turn:1.5,breath:.75,tone:.35+.3*O(),r:e*.15}),this.i=t,this.spot=Gf[t*3%7],this.mood("hold",O(6,18)),this.hunger=O(.3,1)}mood(e,t=9){this.m=e,this.T=t,this.t=0,this.jawT=this.gillT=0,this.nose=0,this.finT=.85}settle(e){let t=H0(e);this.spot=t[(this.i*2+1)%t.length],this.pos.set(this.spot[0],this.spot[1],this.spot[2]),this.yaw=this.spot[3],this.v=0,this.hunger=O(.1,.6)*e.act,this.mood("hold",O(6,18)/e.act)}think(e,t){this.hunger=Ri(1.3,this.hunger+e/650*t.act**1.5*(1+.5*t.gloom));let n=t.bass.find(s=>s!==this&&!s.guards&&s.L>this.L*1.12&&s.pos.distanceTo(this.pos)<s.L*1.05&&s.m!=="strike");switch(n&&this.m!=="give"&&(this.away.copy(this.pos).sub(n.pos),this.mood("give",O(1.4,2.4))),this.m!=="hold"&&this.drift.multiplyScalar(W0(-e*3)),this.m){case"hold":{el(this,e,Dn.set(this.spot[0],this.spot[1],this.spot[2]),this.spot[3],1),this.finT=.8+.2*Ut(this.age*.4);let s=this.hunger>.55&&t.dark<.8&&t.prey(this,this.L*3.4);if(s&&O()<e*.6){this.prey=s,this.mood("stalk",8);break}if(this.t>this.T){let r=O();r<.16?this.mood("yawn",1.9):r<.3&&this.pos.z>-3?this.mood("look",t.close&&t.act<.4?O(20,30):O(5,9)):this.move(t)}break}case"yawn":{el(this,e,this.pos,void 0);let s=Ut(or*Ee(this.t/this.T,0,1))**1.6;this.jawT=s*.95,this.gillT=s*.9,this.nose=.1*s,this.finT=.6+.4*s,this.t>this.T&&this.mood("hold",O(10,25));break}case"look":{Dn.set(.1*Ut(this.seed*9),-1.12+.1*Ut(this.age*.5),-.62-this.L*.5);let s=this.toward(Dn);this.go=s>.25?.55:.02,s<.25&&(this.dir.set(-this.pos.x,.02,.6-this.pos.z).normalize(),el(this,e,Dn)),this.t>this.T&&this.move(t);break}case"move":{let s=this.toward(this.way[0]);this.go=this.pace*(.85+.15*Ut(this.age*.8)),this.finT=.45,s<this.L*.7&&(this.way.shift(),this.way.length||this.mood("hold",O(14,40)/t.act));let r=this.hunger>.8&&t.dark<.8&&t.prey(this,this.L*2.6);r&&O()<e*.8&&(this.prey=r,this.mood("stalk",7)),this.t>40&&this.mood("hold",12);break}case"stalk":{if(!this.prey||this.prey.hidden||this.t>this.T){this.hunger-=.3,this.move(t);break}let s=this.toward(this.prey.pos);this.finT=.12,this.go=s>this.L*1.5?.75:.32,this.nose=0,s<this.L*(.95+.25*this.seed)&&Bf(gi(Lh(-this.dir.z,this.dir.x)-this.yaw))<.5&&this.mood("coil",.16);break}case"coil":{this.toward(this.prey.pos),this.go=0,this.finT=0,this.lag=de(this.lag,this.seed>.5?1.2:-1.2,Ge(e,.05)),this.t>this.T&&(this.aim=this.prey.pos.clone(),this.mood("strike",.42));break}case"strike":{this.finT=0,this.t<.16&&this.aim.lerp(this.prey.pos,.3),this.toward(this.aim),this.t<.2&&(this.burst=.05);let s=this.mouth(),r=s.distanceTo(this.prey.pos);this.jawT=r<this.L*.55&&!this.bit||this.t>.1&&this.t<.24?1:0,this.gillT=this.t>.16&&this.t<.36?1:0,!this.bit&&this.prey.near&&t.scare(this.pos,this.L*2.2,this),!this.bit&&r<this.L*.24&&(this.bit=!0,O()<.45&&t.eat(this.prey,this),this.hunger=O(0,.3),s.y>-.09&&(tn(s.x,s.z,1.6),t.fx.bubbles(s,14,.05))),this.t>this.T&&(this.bit=!1,this.mood("swallow",2.2));break}case"swallow":{this.go=.25,this.dir.y*=.9;let s=this.t;this.jawT=s<1.4?.32*wn(0,Ut(s*9)):0,this.gillT=this.jawT*1.6,this.t>this.T&&(this.hunger>.5?this.mood("hold",8):this.move(t));break}case"give":{this.dir.copy(this.away).normalize(),this.dir.y*=.3,this.go=1.3*(1-this.t/this.T)+.3,this.finT=.2,this.t>this.T&&this.move(t);break}}}move(e){let t=H0(e).filter(a=>a!==this.spot&&!e.bass.some(u=>u!==this&&u.spot===a)),n=e.room.who(this,["loon","beaver"],3),s=n&&t.filter(a=>k_(a[0]-n.pos.x,a[2]-n.pos.z)>1.3);s?.length&&(t=s),this.spot=kr(t),this.pace=O(.35,.75)*de(.42,1,e.act);let r=se(this.spot[0],this.spot[1],this.spot[2]),o=this.pos;if(this.way=[],e.act<.4)return e.close&&O()<.35&&this.way.push(se(O(-.7,.7),O(-.75,-.5),O(-1.3,-1))),this.way.push(r),this.mood("move");if(O()<.5)this.way.push(se(O(-.9,.9),O(-1.3,-.8),O(-1.2,-1.9)));else if(O()<.4){let a=O()<.5?-1:1;this.way.push(se(a*O(2.6,3.4),O(-1.2,-.7),O(-1.8,-3)))}o.x*r.x<0&&this.way.push(se((o.x+r.x)/2,-1,-2-.4*O())),this.way.push(r),this.mood("move")}},Ih=class extends Or{constructor(e,t,n){super(e,t),this.brood=n,this.spot=null,this.pos.copy(n.at).add(se(.4,-.05,.1)),this.ph=O(6),this.side=1,this.rest=6,this.mood("guard")}get guards(){return this.family}back(e){this.mood("guard"),this.calm=O(7,18),this.ph=Lh((this.pos.z-e.z)/.3,(this.pos.x-e.x)/.38)}settle(e){if(!this.family)return super.settle(e);this.pos.copy(this.brood.at).add(se(.3,.02,.08)),this.v=0,this.mood("guard")}think(e,t){if(this.fan=0,!this.family)return super.think(e,t);let n=this.family==="nest",s=this.brood.at;if(this.drift.multiplyScalar(W0(-e*2)),this.rest-=e,this.m!=="charge"&&(this.calm=(this.calm??5)-e,this.calm<0)){let o=(u,l)=>!u.hidden&&u.pos.distanceTo(s)<l,a=t.bass.find(u=>u!==this&&o(u,.72))||t.perch.fish.find(u=>o(u,.55))||[t.sunfish,t.turtle].find(u=>o(u,.55));a&&(this.foe=a,this.mood("charge",1.3))}if(this.m==="charge"){let o=this.toward(this.foe.pos);if(this.go=4.2,this.finT=1,this.gillT=.75,this.jawT=o<this.L?.35:0,this.brood.panic=wn(this.brood.panic,.8),o<this.L*.75){let a=this.foe;a instanceof Or&&(a.away.copy(a.pos).sub(this.pos),a.mood("give",2.4)),a.flee?.(this.pos,.8),t.perch.fish.includes(a)&&t.perch.scare(this.pos,.5),this.back(s)}else(this.t>this.T||this.pos.distanceTo(s)>1.15)&&this.back(s);return}this.rest<-O(6,30)&&(this.rest=O(5,14)),O()<e*.04&&(this.side*=-1),this.rest<0&&(this.ph+=e*.42*this.side),Dn.set(s.x+.38*rr(this.ph),s.y-.05+.06*Ut(this.age*.3),s.z+.3*Ut(this.ph)),Dn.y=wn(Dn.y,rt(Dn.x,Dn.z)+this.L*.24),n&&(Dn.set(s.x+.13*rr(this.ph),s.y+.06+.02*Ut(this.age*.4),s.z+.11*Ut(this.ph)),this.finT=1,this.nose=-.1,this.fan=this.rest>0?.55+.25*Ut(this.age*.6):.1);let r=Dn.distanceTo(this.pos);this.finT=.95,this.rest>0&&r<.3?el(this,e,Dn,Lh(-(this.pos.z-s.z),this.pos.x-s.x)+1.1*this.side,.8):(this.toward(Dn),this.go=Ee(r*2.6,.18,1.6))}},tl=class{constructor(e,t,n){Object.assign(this,{sep:1,align:1,hold:1,speed:1.1,feed:.02,spread:.5},n),this.fish=Array.from({length:e},(s,r)=>t(r)),this.at=this.fish[0].pos.clone(),this.goal=this.at.clone(),this.t=0,this.panic=0,this.way=[]}step(e,t){if(this.off)return;this.base??(this.base=this.speed),this.speed=this.base*de(.4,1,t.act),this.t+=e,this.panic=wn(0,this.panic-e*.35),this.brain(e,t,this);let n=this.fish,s=this.mid??(this.mid=se()),r=se();s.set(0,0,0);let o=0;for(let u of n)!u.hidden&&u.pos.distanceTo(this.goal)<2.2&&(s.add(u.pos),o++);o||(s.copy(this.goal),o=1),s.divideScalar(o),this.at.copy(s);let a=t.room.around(this.at,this.spread*2.2+1);n.forEach((u,l)=>{if(u.hidden){if(u.out)return;if((u.gone-=e)<0){let g=Ee(this.goal.z,-3.2,-1.8),f=(this.goal.x<0?-1:1)*t.edge(g,.35);u.hidden=!1,u.pos.set(f,this.goal.y,g),u.v=0,u.busy=0,u.yaw=f>0?or:0}return}let d=se(),h=se(),p=0,c=u.L*3.2;for(let g of n){if(g===u||g.hidden)continue;let f=u.pos.x-g.pos.x,x=u.pos.y-g.pos.y,_=u.pos.z-g.pos.z,y=Ph(f*f+x*x*1.6+_*_);if(y<c){let A=u.L*1.15*this.sep*(1-.4*this.panic);if(y<A){let T=(A-y)/A/wn(y,.01);d.x+=f*T,d.y+=x*T,d.z+=_*T}g.heading(qi),h.add(qi),p++}}let v=Dn.set(Ut(u.seed*50+this.t*.11),.45*Ut(u.seed*90+this.t*.13),rr(u.seed*70+this.t*.09)).multiplyScalar(this.spread*(1-.55*this.panic)*(.5+u.seed*.5));r.copy(this.goal).add(v).sub(u.pos);let m=r.length();if(r.normalize(),u.act?.(e,t,this),u.busy>0){u.busy-=e,u.step(e);return}if(u.dir.copy(r).multiplyScalar(this.hold*Ri(1.2,m/this.spread*.8)).addScaledVector(d,2.2),p&&u.dir.addScaledVector(h,this.align*.9/p),u.dir.y*=.3,u.heading(qi),u.dir.addScaledVector(qi,.55),u.dir.normalize(),u.go=this.speed*(1+this.panic*1.6)*Ee(.55+m/this.spread*.5,.5,1.7)*(.88+.24*u.seed),u.finT=this.panic>.3?.15:.45+.3*Ut(u.age*.3+u.seed*9),u.jawT=0,u.nose=0,a.length){let g=t.room.part(u,a,e);g>.04&&(u.go*=1+g,u.snap=0,g>.5&&(u.finT=.15,this.panic=wn(this.panic,.35*g)))}O()<e*this.feed*t.act&&(u.snap=.01),u.snap&&(u.snap+=e,u.dir.y+=u.up??(u.up=O(-.5,.9)),u.go*=1.35,u.jawT=u.snap>.3&&u.snap<.4?.8:0,u.gillT=u.snap>.38&&u.snap<.5?.7:0,u.snap>.6&&(u.snap=0,u.up=void 0)),u.step(e)})}scare(e,t){if(this.off)return;let n=!1;for(let s of this.fish)!s.hidden&&s.pos.distanceTo(e)<t+s.L&&(s.flee(e),n=!0);return n&&(this.panic=1),n}},q0=(i,e)=>function(t,n,s){s.way.length||(s.way=i().map(a=>se(...a)),s.goal.copy(s.at));let r=s.way[0],o=qi.copy(r).sub(s.goal).length();s.goal.addScaledVector(qi.normalize(),Ri(o,s.speed*s.fish[0].L*(1+s.panic*1.5)*t*(s.goal.distanceTo(s.at)>.9?.3:1.05))),o<(e||.25)&&s.way.shift()},Dh=class extends zs{constructor(e){super({L:e,pos:se(7,-1,-3),turn:2.2,breath:1.1,rowing:1,r:e*.24,away1:O(3600,10800),m:"out"})}call(){this.m==="out"&&(this.away1=0)}think(e,t){if(this.m==="out"){if(this.pos.set(7,-1,-3),this.go=0,t.here.sunfish&&(this.away1-=e)<0){let n=this.s=O()<.5?-1:1;this.pos.set(n*t.edge(-1.8,.3),-1.1,-1.8),this.yaw=n>0?or:0,this.way=[se(n*.85,-1.15,-1.7),se(-.2*n,-1,-1.25),se(-.55,-1.25,-1.6),se(.45,-1.35,-1.5),se(-.75,-.8,-1.6),se(-n*t.edge(-2,.5),-1,-2)],this.m="go"}return}if(this.finT=.95,this.m==="go"){let n=this.toward(this.way[0]);this.go=1,n<.1&&(this.way.shift(),this.t=0,this.way.length?(this.m="pick",this.T=O(5,11),this.at=this.pos.clone(),this.face=O(-or,or)):(this.m="out",this.away1=O(5400,14400)))}else{el(this,e,this.at,this.face,1.2);let n=this.t%3.4;n>2.6?(this.go=.5,this.jawT=n>2.95&&n<3.08?.9:0,this.gillT=n>3.05&&n<3.2?.8:0):this.jawT=this.gillT=0,this.t>this.T&&(this.m="go")}}};var{sin:hn,cos:ds,PI:Xi,max:X0,min:nl,abs:Y0,atan2:V_,asin:G_,hypot:H_}=Math,ps=se(),Bo=se(),il=se(),Qn=24,vi=-.82,Vo=.44;function $0(i){let e=Array.from({length:Qn},(X,be)=>se(de(vi,Vo,be/(Qn-1)),0,0)),t=Array.from({length:Qn},()=>new De),n={uP:{value:e},uA:{value:t},uAir:{value:1},uPh:{value:new De}},s=`uniform vec3 uP[${Qn}];uniform vec2 uA[${Qn}];`,r=`
    float k=clamp((q.x-(${vi}))/${(Vo-vi).toFixed(3)},0.,1.)*${(Qn-1).toFixed(1)};int i=int(min(k,${(Qn-2).toFixed(1)}));float w=k-float(i);
    vec2 a=mix(uA[i],uA[i+1],w);vec2 c=cos(a),s=sin(a);vec3 e=vec3(-q.y*s.x,q.y*c.x,q.z);e=vec3(e.x*c.y+e.z*s.y,e.y,-e.x*s.y+e.z*c.y)+mix(uP[i],uP[i+1],w);
    vec3 m=vec3(n.x*c.x-n.y*s.x,n.x*s.x+n.y*c.x,n.z);m=vec3(m.x*c.y+m.z*s.y,m.y,-m.x*s.y+m.z*c.y);P=(M*vec4(e,1.)).xyz;N=mat3(M)*m;`,o=new at,a=new at,u=new at;a.add(u),o.add(a);let l=Et+`uniform float uAir;varying vec3 vT;
    float kk(float f,float fw){return clamp(1.5-fw*f*1.25,0.,1.);}
    // Hair height at a point of the skin (metres along and across the hair), 0.5 where a pixel holds many hairs
    float hairs(float lay,float rg,float sg,float fw){float a=vn(vec3(lay*36.,rg*190.,sg)),b=vn(vec3(lay*58.,rg*520.,sg+3.)),c=vn(vec3(lay*90.,rg*1250.,sg+9.));
      return .5+(a-.5)*.42*kk(190.,fw)+(b-.5)*.62*kk(520.,fw)+(c-.5)*.60*kk(1250.,fw);}`,d=`vec3 T1=normalize(vT+N*(.10+.30*(hair-.5))),T2=normalize(vT-N*(.12+.30*(hair-.5)));float th1=dot(T1,H1),th2=dot(T2,H1);
      vec3 S1=sunAt(vW)*max(dot(N,uSun)+.25,0.),K1=uSkyCol*down(vW.y)*skyVis(vW);float up=pow(max(N.y,0.),2.);
      float ax=dot(vT,normalize(V+vec3(0.,1.,0.))),k1=pow(1.-min(th1*th1,1.),42.),k2=pow(1.-min(th2*th2,1.),11.),k3=pow(1.-min(ax*ax,1.),9.);
      c+=vX.x*ao*(S1*(k1*.035+k2*.32*alb)+K1*up*k3*(.030+.030*uAir+.50*alb));`,h=14,p=ei([[-.5,0,.02,.018,.034],[-.468,.002,.034,.032,.048],[-.425,.005,.06,.056,.078],[-.37,.008,.086,.08,.106],[-.3,.009,.107,.1,.128],[-.21,.008,.12,.114,.138],[-.11,.005,.122,.12,.138],[-.01,.001,.115,.119,.129],[.08,-.002,.102,.11,.116],[.15,-.003,.089,.099,.103],[.21,0,.081,.09,.096],[.26,.004,.077,.085,.092],[.3,.003,.071,.08,.085],[.335,-.002,.06,.072,.072],[.365,-.008,.048,.064,.059],[.385,-.012,.041,.057,.051],[.398,-.014,.034,.049,.044],[.405,-.016,.023,.036,.032],[.4085,-.017,.011,.019,.017],[.4095,-.0175,3e-4,3e-4,3e-4]],60,8,.94);{let X=p.attributes.position,be=p.attributes.normal,pe=[[-.275,-.04,.105,.105,.07,.06,.021],[-.165,-.07,.11,.03,.06,.05,-.007],[.085,-.05,.095,.06,.06,.05,.01],[.165,.07,.03,.035,.05,.09,-.007],[.285,-.036,.075,.042,.042,.04,.012],[.332,.042,.042,.02,.014,.022,.005],[.343,.024,.062,.012,.01,.02,-.0045],[.374,.022,.045,.024,.018,.02,-.007],[.396,-.022,.032,.016,.018,.022,.006],[.402,-.04,0,.014,.02,.006,-.005],[.38,-.066,0,.024,.016,.03,-.005]];for(let ve=0;ve<X.count;ve++){let We=X.getX(ve),Ae=X.getY(ve),N=Y0(X.getZ(ve)),C=0;for(let[M,P,J,W,Q,Z,ce]of pe)C+=ce*Math.exp(-(((We-M)/W)**2+((Ae-P)/Q)**2+((N-J)/Z)**2));X.setXYZ(ve,We+be.getX(ve)*C,Ae+be.getY(ve)*C,X.getZ(ve)+be.getZ(ve)*C)}p.computeVertexNormals()}let c=(X,be)=>{let pe=p.attributes.position,ve=se(),We=9;for(let Ae=0;Ae<pe.count;Ae++)if(pe.getZ(Ae)>0){let N=(pe.getX(Ae)-X)**2+(pe.getY(Ae)-be)**2;N<We&&(We=N,ve.set(pe.getX(Ae),pe.getY(Ae),pe.getZ(Ae)))}return ve},v=(X,be)=>Ln(X,"sh",1,Array.from({length:be},(pe,ve)=>1-ve/(be-1))),m=X=>{let be=new dt;for(let pe=0;pe<X.count;pe++)X.setMatrixAt(pe,be);return X.frustumCulled=!1,X};v(p,h);let g=m(new ci(p,$e({uniforms:n,a2c:!0,side:Gi,vd:s+"uniform vec2 uPh;varying vec3 vT;attribute float sh;",fd:l,v:`vec3 q=p;float len=mix(.0125,.0030,smoothstep(.19,.35,p.x))*smoothstep(-.505,-.43,p.x)*mix(1.,1.35,smoothstep(.5,.9,uv.y));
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
      N=bump(N,vW,.0012*hair+.0013*lock_,1.);gl=.08;ao=mix(.52,1.,sh);sil=(.015+.075*uAir)*(1.-.7*face)*smoothstep(.2,.9,hair*.5+lock_*.5);vec3 H1=normalize(uSun+V);`,post:d}),h));a.add(g);let f=new Fe(ei([[-.812,0,.0012,.0012,.006],[-.8,0,.0035,.0035,.034],[-.765,0,.0055,.0055,.056],[-.7,0,.008,.0075,.066],[-.63,0,.0105,.0095,.063],[-.565,0,.014,.012,.053],[-.515,0,.018,.0155,.042],[-.47,0,.024,.021,.038]],48,8,.8),$e({uniforms:n,bulk:2,vd:s,v:`vec3 q=p;${r}`,fd:Et,f:`vec2 h=vec2(vL.x*165.,vL.z*205.);h.y+=.5*mod(floor(h.x),2.);vec2 ce=fract(h)-.5;float fa=clamp(1.3-1.1*max(fwidth(h.x),fwidth(h.y)),0.,1.),sc=mix(.7,smoothstep(.54,.32,max(abs(ce.x),abs(ce.y)*1.05)),fa);
      float n=fbm(vL*38.);alb=mix(vec3(.026,.023,.021),vec3(.052,.046,.041),sc)*(.65+.7*n);alb=mix(alb,vec3(.080,.047,.026),smoothstep(-.540,-.485,vL.x+.020*fbm(vec3(vL.x*50.,vL.z*260.,vL.y*90.))));N=bump(N,vW,.0010*sc*fa+.0022*n,1.);gl=.50;`}));a.add(f);let x=.28,_=(X,be,pe,ve)=>(X.position.set(be-x,pe,ve),u.add(X),X),y=(X,be,pe,ve,We,Ae,N)=>{let C=_(new Fe(new is(.5,20,14),X),be,pe,ve);return C.scale.set(We,Ae,N),C},A=Ho("vec3(.020,.010,.005)","r-.80"),T=$e({bulk:2,fd:Et,f:"float n=fbm(vL*26.),w=vn(vL*34.);alb=vec3(.020,.017,.016)*(.7+.7*n);N=bump(N,vW,.0007*w,1.);gl=.75;"}),E=$e({f:"alb=vec3(.003);gl=.2;"}),b=$e({f:"alb=vec3(.10,.085,.07);gl=.4;"}),S=$e({fd:Et,f:"float h=vn(vL*vec3(24.,9.,24.));alb=mix(vec3(.030,.020,.015),vec3(.075,.045,.026),h)*smoothstep(-.15,.5,vL.y+.35);N=bump(N,vW,.0012*h,1.);gl=.12;"});y(T,.401,.004,0,.03,.028,.036),y(T,.4075,-.008,0,.013,.024,.015);for(let X of[-1,1]){y(T,.403,0,X*.0135,.023,.022,.02),y(E,.4128,5e-4,X*.0125,.008,.007,.0085);let be=c(.34,.0245),pe=_(Wo(.0084,A),.34,.0245,X*(be.z-.0018));pe.rotation.y=X<0?Xi-.4:.4;let ve=c(.268,.066),We=_(new Fe(new is(.5,22,14),S),.264,ve.y+.003,X*(ve.z+.001));We.scale.set(.031,.037,.013),We.rotation.set(X*.5,X*-.6,.4);for(let N=0;N<9;N++){let C=N%3,M=N/3|0,P=c(.392-.006*M,-.018-.008*C),J=new Ft(3,8,4,Q=>de(95e-5,3e-4,Q),b),W=.04+.012*M;J.pts[0].set(P.x-x,P.y,X*(P.z-.001)),J.pts[1].set(P.x-x-W*.35,P.y-.004-.004*C,X*(P.z+W*.55)),J.pts[2].set(P.x-x-W*1.05,P.y-.01-.01*C,X*(P.z+W*.85)),J.update(),u.add(J)}let Ae=y($e({f:"alb=mix(vec3(.46,.17,.030),vec3(.60,.33,.10),smoothstep(-.4,.4,vL.y));gl=.6;"}),.3985,-.048,X*.0036,.006,.019,.0068);Ae.rotation.z=-.1}let w=(X,be,pe,ve,We)=>{let Ae=new Ft(X,be,20,pe,null);v(Ae.geometry,7);let N={uK:{value:se(ve,We[0],We[1])}},C=m(new ci(Ae.geometry,$e({uniforms:{...n,...N},a2c:!0,vd:"uniform vec3 uK;varying vec3 vT;attribute float sh;",fd:l+"uniform vec3 uK;",v:"float len=uK.x*mix(1.,.25,uv.y);P=(M*vec4(p+n*len*sh,1.)).xyz;vX=vec4(sh,len,0.,0.);vT=normalize(cross(N,vec3(0.,0.,1.))+vec3(-.2,-.3,0.));",f:`float sh=vX.x,ring=vUv.x*uK.z,fw=min(fwidth(ring),.02),lay=vUv.y*uK.y+sh*vX.y*1.4,hair=hairs(lay,ring+.004*vn(vec3(lay*20.,ring*60.,1.)),2.,fw);alpha=sh<.01?1.:smoothstep(-.10,.13,(hair-.5)*1.5+.56-sh*.86);if(alpha<.04)discard;
        alb=mix(vec3(.040,.025,.016),mix(vec3(.092,.054,.030),vec3(.036,.026,.021),smoothstep(.45,.95,vUv.y)),smoothstep(.05,.85,sh))*(.80+.42*hair);N=bump(N,vW,.0010*hair,1.);gl=.10;ao=mix(.55,1.,sh);vec3 H1=normalize(uSun+V);`,post:d}),7));return o.add(C),Ae},R=$e({bulk:2,fd:Et,f:"float n=fbm(vW*0.+vL*vec3(150.,150.,150.)),w=sin(vL.x*900.)*clamp(1.4-fwidth(vL.x)*700.,0.,1.);alb=vec3(.030,.024,.021)*(.65+.8*n);N=bump(N,vW,.0005*n+.00016*w,1.);gl=.42;"}),D=$e({f:"float k=abs(fract(vUv.x+.5)-.5);alb=mix(vec3(.030,.024,.021),vec3(.052,.040,.034),smoothstep(.1,.4,k));tr=vec3(.050,.026,.016)*smoothstep(.12,.4,k);gl=.35;"}),B=(X,be,pe,ve,We,Ae,N)=>{let C=[],M=new at,P=W=>X*(1-.13*W*W)*(W<-.6?.9:1);for(let W=0;W<5;W++){let Q=W/2-1,Z=Q*be,ce=P(Q),ae=new Ft(6,22,10,he=>he<.86?de(ve,ve*.66,he/.86)*(1+.13*hn(he*20)):ve*.5*(1-(he-.86)/.14)+4e-4,null,.92);ae.pts.forEach((he,we)=>{let Pe=we/5*(1+We);he.set(ds(Z)*ce*Pe,-pe*X*Pe*Pe+(Pe<.95?ve*.35:0),hn(Z)*ce*Pe)}),ae.update(),C.push(ae.geometry)}let J=ei(N.map(([W,Q,Z,ce,ae])=>[W*X,Q*X,Z*X,ce*X,ae*X]),20,4);return M.toes=new Fe(Zn([...C,J]),R),M.web=new Fe(Br(5,X*.97,be,pe,Ae),D),M.add(M.toes,M.web),o.add(M),M},U=[-1,1].map(X=>({s:X,leg:w(4,18,be=>de(.05,.0165,et(be,0,.8)),.007,[.18,.15]),foot:B(.158,.48,.12,.0098,.1,.13,[[-.1,.02,.02,.02,.03],[-.05,.02,.085,.075,.095],[.08,.02,.085,.07,.125],[.26,.01,.06,.05,.15],[.42,-.01,.03,.03,.12],[.5,-.02,.008,.008,.06]])})),G=[-1,1].map(X=>({s:X,leg:w(4,16,be=>de(.026,.0115,et(be,0,.85)),.006,[.12,.1]),foot:B(.043,.55,.62,.004,.26,.7,[[-.16,.02,.04,.04,.06],[-.08,.02,.15,.14,.19],[.12,0,.14,.12,.25],[.34,-.06,.1,.09,.22],[.44,-.1,.02,.02,.1]])})),k=new at,Y=$e({fd:Et,f:"float n=fbm(vec3(vUv.x*5.,vL.x*60.,vL.z*60.));alb=mix(vec3(.075,.062,.045),vec3(.17,.15,.115),n);float cut_=smoothstep(.030,.018,vUv.y)*step(.5,vX.x+1.);alb=mix(alb,vec3(.52,.40,.22),cut_);N=bump(N,vW,.0016*n,1.);gl=.15;"}),V=$e({f:"alb=vec3(.060,.040,.028);gl=.2;"}),$=new Ft(6,60,12,X=>de(.0125,.0035,X)*(X<.03?de(.35,1,X/.03):1),Y);[[0,0,0],[-.17,.01,.028],[-.35,-.004,.044],[-.53,.02,.078],[-.72,.03,.088],[-.92,.062,.12]].forEach((X,be)=>$.pts[be].set(...X)),$.update(),k.add($);let ee=[];for(let X=0;X<9;X++){let be=.3+.075*X,pe=X*2.4,ve=$.curve.getPoint(be,se()),We=de(.26,.12,(be-.3)/.7),Ae=new Ft(3,14,6,C=>de(.003,.0011,C),V),N=se(-.8,.5*hn(pe)+.12,.5*ds(pe)).normalize();Ae.pts[0].copy(ve),Ae.pts[1].copy(ve).addScaledVector(N,We*.5).add(se(-.02,.01,0)),Ae.pts[2].copy(ve).addScaledVector(N,We).add(se(-.05,.012,0)),Ae.update(),k.add(Ae);for(let C=0;C<5;C++){let M=new kt(1,1,6,4),P=M.attributes.position,J=O(.04,.062);for(let Q=0;Q<P.count;Q++){let Z=P.getX(Q)+.5,ce=P.getY(Q)*2,ae=.36*J*Math.pow(hn(Xi*nl(1,.04+Z*.95)),.72);P.setXYZ(Q,Z*J,.1*J*ce*ce-.16*J*Z*Z,ce*ae)}let W=new dt().makeRotationFromEuler(new pn(O(-.7,.7),Xi+O(-1,1),O(-.4,.4),"YZX")).setPosition(Ae.curve.getPoint(.28+.18*C,se()));M.applyMatrix4(W),M.computeVertexNormals(),ee.push(M)}}let K={uLeaf:{value:se(.05,.092,.018)}},te=new Fe(Zn(ee),$e({uniforms:K,fd:"uniform vec3 uLeaf;",vd:"",v:"vec3 q=p;q.y+=.006*sin(uTime*5.+p.x*30.);P=(M*vec4(q,1.)).xyz;",f:"float r=abs(vUv.y-.5);alb=uLeaf*(.75+.5*fbm(vL*60.));alb=mix(alb,uLeaf*1.7,smoothstep(.05,.01,r)*.5);tr=uLeaf*.55;gl=.25;"}));k.add(te),k.position.set(.386-x,-.046,0),u.add(k),k.visible=!1;let oe=new Ft(6,48,16,X=>(.0165+.0016*hn(X*31)+.0012*hn(X*53+1))*(X<.08?.45+.55*Math.sqrt(X/.08):X>.88?.25+.75*Math.sqrt((1-X)/.12):1),$e({fd:Et,f:"vec2 h=vec2(vUv.x*5.,vUv.y*11.);h.x+=.5*mod(floor(h.y),2.);float n=fbm(vL*55.),d=length((fract(h)-.5)*vec2(1.,1.5))+.25*(n-.5),sc=smoothstep(.30,.20,d);alb=mix(vec3(.095,.062,.034),vec3(.045,.030,.018),sc)*(.55+.9*n);N=bump(N,vW,.0022*n-.0016*sc,1.);gl=.15;"}));[[.01,-.004,-.115],[.012,.002,-.06],[0,0,0],[-.008,-.007,.055],[-.004,-.002,.105],[-.022,.01,.15]].forEach((X,be)=>oe.pts[be].set(...X));for(let X=0;X<11;X++){let be=oe.curve.getPoint(.1+.078*X,se()),pe=O(.035,.085),ve=new Ft(4,10,5,Ae=>de(.0013,4e-4,Ae),V),We=O(-.7,.7);ve.pts.forEach((Ae,N)=>Ae.set(be.x-pe*N/3*.8,be.y-.012-pe*(N/3)**1.4*.55,be.z+We*pe*N/3)),ve.update(),oe.add(ve)}oe.update(),oe.position.set(.398-x,-.046,0),u.add(oe),oe.visible=!1,gn(o,0,1),g.layers.enable(2),f.layers.enable(2),o.visible=!1;let L={L:.55,group:o,hidden:!0,pos:se(9,-1,-3),yaw:0,pitch:0,roll:0,v:0,w:0,pv:0,m:"away",t:0,stroke:0,air:1,plan:[],n:0,hp:0,hy:0,wag:0,tp:0,tw:0,arch:0,dig:0,top:0,fold:1,kick:0,scareT:0,rear:{L:.5,pos:se(0,50,0),hidden:!0}},le={cross:X=>[["swim",se(X*.75,-1.1,-1.72)],["swim",se(-X*.1,-1.32,-1.58)],["swim",se(-X*.9,-1.02,-1.85)]],carry:X=>[["swim",se(X*.7,-.92,-1.8)],["swim",se(-X*.25,-1.06,-1.62)],["swim",se(-X*1,-1.12,-1.95)]],dig:X=>{let be=i.here.nest?.85:X*.42;return[["swim",se(be+X*.8,-1.35,-2.45)],["swim",se(be,0,-2.72)],["dig",O(7,10)],["swim",se(be-X*.95,-1.15,-1.95)]]},surface:X=>[["float",se(X*.3,0,-1.72)],["dive"],["swim",se(-X*.5,-1.05,-1.72)]],slap:X=>[["float",se(X*.22,0,-1.78)],["slap"],["swim",se(-X*.45,-1.1,-1.8)]]},q=()=>i.iced?{carry:.6,cross:.25,dig:.15}:i.autumn?{carry:.6,surface:.15,dig:.15,cross:.1}:{surface:.3,dig:.3,cross:.25,carry:.11,slap:.04},j=()=>{let X=Math.random();for(let[be,pe]of Object.entries(q()))if((X-=pe)<0)return be;return"cross"},ne=()=>{let X=L.plan.shift();if(L.t=0,!X){L.m="leave";return}L.m=X[0],X[1]?.isVector3?L.to=X[1]:L.T=X[1]},_e=X=>{let be=i.loon,pe=L.due?L.s:X==="dig"&&i.here.nest?1:be.hidden?Math.random()<.5?1:-1:be.pos.x>0?-1:1,ve=le[X](pe),We=ve[0][1].z-.12,Ae=ve[0][0]==="float";return L.s=pe,!be.hidden&&(be.m!=="leave"||ds(be.yaw)*pe>-.2||H_(be.pos.x-pe*i.edge(We,.55),be.pos.z-We)<2.6)?(be.makeWay(pe*9),!1):(L.kind=X,L.plan=ve,L.pos.set(pe*i.edge(We,.55),Ae?-.075:ve[0][1].y-.05,We),L.yaw=pe>0?Xi:0,L.pitch=L.roll=L.w=L.pv=0,L.v=.5,L.air=Ae?1:.45,L.top=Ae?1:0,L.fast=0,L.hidden=!1,o.visible=!0,k.visible=X==="carry",k.scale.z=pe>0?-1:1,te.visible=i.leafy,K.uLeaf.value.set(...i.autumn?[.2,.125,.02]:[.05,.092,.018]),oe.visible=!1,ne(),!0)},xe=()=>{L.due=null,L.m="away",L.hidden=!0,o.visible=!1,L.pos.set(9,-1,-3)};L.away=xe,L.call=X=>{if(L.m!=="away"||L.due)return;let be=Object.keys(q());X||(X=be[L.n++%be.length]),_e(X)||(L.due=X)},L.makeWay=()=>{L.due=null,L.m==="float"?(L.plan=[["dive"]],ne()):L.m==="swim"||L.m==="dig"?(L.plan=[],ne()):(L.m==="dive"||L.m==="slap")&&(L.plan=[])},L.startle=()=>{L.m==="float"?(L.plan=[["swim",se(-L.s*.45,-1.1,-1.8)]],L.m="slap",L.t=0,L.fast=1):["away","slap","dive","leave"].includes(L.m)||(L.fast=1,L.plan=[],ne())};let ze=se(),Re=new De,F=(X,be,pe,ve)=>{let We=Ee((X-vi)/(Vo-vi),0,1)*(Qn-1),Ae=nl(Qn-2,We|0),N=We-Ae,C=de(t[Ae].x,t[Ae+1].x,N),M=de(t[Ae].y,t[Ae+1].y,N),P=-be*hn(C),J=be*ds(C);return ve.set(P*ds(M)+pe*hn(M),J,-P*hn(M)+pe*ds(M)).add(ze.copy(e[Ae]).lerp(e[Ae+1],N))};function He(X,be){let pe=(Vo-vi)/(Qn-1),ve=Math.round(-vi/pe),We=Ae=>{let N=t[Ae].x,C=t[Ae].y;return ze.set(ds(N)*ds(C),hn(N),-ds(N)*hn(C))};for(let Ae=0;Ae<Qn;Ae++){let N=vi+Ae*pe;t[Ae].set(X(N),be(N))}e[ve].set(vi+ve*pe,0,0);for(let Ae=ve+1;Ae<Qn;Ae++)e[Ae].copy(e[Ae-1]).addScaledVector(We(Ae).add(We(Ae-1).clone()).normalize(),pe);for(let Ae=ve-1;Ae>=0;Ae--)e[Ae].copy(e[Ae+1]).addScaledVector(We(Ae).add(We(Ae+1).clone()).normalize(),-pe)}L.step=X=>{if(L.m==="away"){if(L.due){if(!_e(L.due))return;L.due=null}else if(!(i.loon.hidden&&Math.random()<X/3600*de(1/10,1/3,et(i.dark,.3,.7))*(i.iced?.5:1)&&_e(j())))return}L.t+=X;let be=null,pe=.64,ve=null,We=1.05,Ae=0,N=0,C=0,M=0,P=0,J=.95,W=.35;if(L.fast&&(pe=1.25,We=2.1,J=1.8),L.m==="float")P=1,pe=L.fast?.9:.46,We=1.25,be=L.to,ve=.02,Ae=.26,C=.04,(L.pos.x-L.to.x)*L.s<0&&ne();else if(L.m==="slap"){if(P=1,pe=.3,ve=.02,Ae=.2,C=L.t<.42?1.25*et(L.t,0,.34):-.45,W=.05,L.t>.47&&!L.hit){L.hit=1;let z=F(-.66,0,0,ps).applyMatrix4(a.matrixWorld);tn(z.x,z.z,5),tn(z.x+.1,z.z-.05,3);for(let me=0;me<110;me++){let Se=O();i.fx.add(se(z.x+O(-.16,.16),-.03-.34*Se*Se,z.z+O(-.1,.1)),se(O(-.3,.3),O(-1.3,-.2),O(-.2,.2)),.0062*O(.3,1.5),12,0)}i.scare(se(z.x,-.1,z.z),1.9)}L.t>.62&&(L.hit=0,L.m="dive",L.t=0,L.fast=1)}else if(L.m==="dive")pe=L.fast?1.3:.85,We=1.7,ve=-.95*(1-.35*et(L.t,.9,1.5)),Ae=-.35*(1-et(L.t,.5,1.2)),C=.25*(1-et(L.t,.3,1)),L.dove||(L.dove=1,tn(L.pos.x,L.pos.z,2.6),i.fx.bubbles(se(L.pos.x,-.08,L.pos.z),34,.15,.005)),L.t>1.5&&(L.dove=0,ne());else if(L.m==="swim")be=L.to,L.plan[0]?.[0]==="dig"&&(be.y=rt(be.x,be.z)+.3,L.pos.distanceTo(be)<.45&&(pe=.34)),(L.pos.distanceTo(be)<.24||(L.pos.x-be.x)*L.s<-.05||L.t>14)&&ne();else if(L.m==="dig"){pe=0,M=1,We=.55,ve=-.52,Ae=-.34+.07*hn(L.t*5.2),N=.22*hn(L.t*1.7),C=.2;let z=F(.43,-.02,0,ps).applyMatrix4(a.matrixWorld),me=rt(z.x,z.z);L.pos.y+=Ee(me+.012-z.y,-.4,.4)*Ge(X,.5),L.t>.8&&O()<X*13&&i.fx.silt(se(z.x+O(-.08,.08),me+.02,z.z+O(-.05,.08)),1,.095),O()<X*1.2&&i.fx.bubbles(z,2,.02,.002),L.t>L.T-1.2&&!oe.visible&&!k.visible&&(oe.visible=!0,i.fx.silt(se(z.x,me+.02,z.z),7,.07)),L.t>L.T&&ne()}else if(be=il.set(-L.s*i.edge(-2.3,1.6),L.kind==="dig"?-.8:-1,-2.3).clone(),Y0(L.pos.x)>i.edge(L.pos.z,.95)||L.t>25)return xe();let Q=L.yaw,Z=ve??0;if(be&&(ps.copy(be).sub(L.pos),Q=V_(-ps.z,ps.x),ve===null&&(Z=Ee(G_(Ee(ps.y/X0(.05,ps.length()),-1,1)),-.7,.6))),!M){let[z,me]=i.room.steer(L,Q,Z,1.5,P||L.m==="dive"?0:.75);Q=z,ve===null&&(Z=Ee(me,-.7,.6))}let ce=Ee(gi(Q-L.yaw)*1.7,-J,J);L.w+=(ce-L.w)*Ge(X,.35),L.yaw+=L.w*X,L.pv+=((Z-L.pitch)*3-L.pv)*Ge(X,.18),L.pitch+=L.pv*X,L.roll+=(Ee(-L.w*.3,-.45,.45)*(1-P)-L.roll)*Ge(X,.4);let ae=P||L.fast?1:0;L.alt=de(L.alt??ae,ae,Ge(X,.3)),L.stroke+=We*X;let he=L.stroke%1,we=he<.36?hn(he/.36*Xi):0;L.v+=(pe*(L.alt>.5?1:.72+1.15*we)-L.v)*Ge(X,.24),Go(L.yaw,L.pitch,Bo),L.pos.addScaledVector(Bo,L.v*X),L.top+=(P-L.top)*Ge(X,.2),P?L.pos.y+=(-.075+.005*hn(L.t*2.1)-L.pos.y)*Ge(X,.3):(M?jn(L.pos,.08,il,.02):Oo(L.pos,Bo,-.62,.3,.15,il,L.m==="dive"?-.12:.02),L.pos.addScaledVector(il,nl(1,X*5)));let Pe=(z,me,Se)=>L[z]+=(me-L[z])*Ge(X,Se);Pe("hp",Ae+Ee(L.pv*.25,-.3,.3),.25),Pe("hy",N+Ee(L.w*.35,-.4,.4)+(M?0:.07*hn(L.t*1.1+L.s)),.3),Pe("tp",C+Ee(L.pv*.5,-.4,.4),nl(W,.12)),Pe("wag",P||M?.03:.17*nl(1,L.v/.6),.5),Pe("tw",Ee(-L.w*.55,-.6,.6),.25),Pe("arch",(P?.06:.13)+(1-L.alt)*.13*we+M*.26,.15),Pe("dig",M,.4),He(z=>z>0?L.hp*et(z,.08,.25):L.arch*et(-z,.02,.4)-L.tp*et(-z,.44,.6)+.22*L.tp*et(-z,.6,.82)+L.wag*et(-z,.4,.74)*hn(L.stroke*2*Xi+.4-5*(-z-.42)),z=>z>0?L.hy*et(z,.06,.25):L.tw*.55*et(-z,0,.42)+L.tw*et(-z,.45,.8)),sl(a,L.pos,L.yaw,L.pitch,L.roll),F(x,0,0,u.position);let Ie=(x-vi)/(Vo-vi)*(Qn-1)|0;u.rotation.set(0,t[Ie].y,t[Ie].x,"YZX"),a.updateMatrixWorld();let ye=(z,me,Se,Le)=>F(me,Se,Le,z).applyMatrix4(a.matrixWorld),Je=(z,me,Se,Le,Me)=>{let ge=Ee((me-vi)/(Vo-vi),0,1)*(Qn-1)|0;z.quaternion.copy(a.quaternion).multiply(ke.setFromEuler(Ue.set(0,t[ge].y,t[ge].x,"YZX"))).multiply(ke.setFromEuler(Ue.set(Me,Se,Le,"YZX")))};for(let{s:z,leg:me,foot:Se}of U){let Le=(L.stroke+(z>0?.5*L.alt:0))%1,Me=Le<.36,ge=Me?Le/.36:Le<.58?1:1-et(Le,.58,1),Xe=Me?.5-.5*ds(ge*Xi):ge,tt=M?.35:1,ct=de(.55,Xe,tt),vt=Me?1:Le<.58?.62:.34,_i=Me?hn(ge*Xi):0,ii=de(-.225,-.475,ct),gl=de(-.15,-.07,ct)-.03*L.top*(1-ct),ys=z*(de(.1,.092,ct)+.042*_i);ye(me.pts[0],-.265,-.03,z*.058),ye(me.pts[1],de(-.232,-.305,ct),de(-.078,-.062,ct),z*.08),ye(me.pts[2],de(-.232,-.385,ct),de(-.118,-.072,ct),z*(.096+.02*_i)),ye(me.pts[3],ii,gl,ys),me.up.set(0,1,0).applyQuaternion(a.quaternion),me.update(),Se.position.copy(me.pts[3]),Je(Se,ii,Xi+z*.16,de(Me?-1.35:-.7,.06,ct),z*(Me?.2:.55)),Se.scale.set(1,1,vt),Pe("kick",we,.1)}for(let{s:z,leg:me,foot:Se}of G){let Le=L.dig,Me=.5+.5*hn(L.t*12+(z>0?Xi:0)),ge=oe.visible&&!M?1:0,Xe=de(de(.238,.3,ge),de(.31,.4,Me),Le),tt=de(de(-.099,-.094,ge),de(-.15,-.1,Me),Le),ct=z*de(de(.029,.042,ge),.038,Le);ye(me.pts[0],.075,-.045,z*.062),ye(me.pts[1],de(.105,.12,Le),de(-.07,-.1,Le),z*.072),ye(me.pts[2],de(.18,.22,Le),de(-.092,-.138,Le),z*de(.056,.058,Le)),ye(me.pts[3],Xe,tt,ct),me.update(),Se.position.copy(me.pts[3]),Je(Se,Xe,z*.15,de(-.1,-.9,Le),0),Se.scale.set(1,1,de(.62,1,Le))}L.rear.pos.copy(ye(il,-.38,0,0)),L.rear.hidden=!1,P?L.air=1:(L.air=X0(.05,L.air-X*.055),O()<X*(2+34*L.air*L.air)&&(ye(ps,O(-.42,.3),O(.05,.1),O(-.09,.09)),i.fx.add(ps,se(Bo.x*.15,.1,Bo.z*.15),O(9e-4,.003),9,0)),L.t%5.5<X&&L.m!=="dig"&&i.fx.bubbles(ye(ps,.43,0,0),5,.012,.003)),n.uAir.value=L.air,n.uPh.value.x=(n.uPh.value.x+X*(4+9*L.v))%(2*Xi),n.uPh.value.y=.001+.0022*L.kick,P&&O()<X*2.2&&tn(L.pos.x+Bo.x*O(-.4,.35),L.pos.z,.9)};let ke=new Un,Ue=new pn;return L}var{sin:ot,cos:yn,PI:pt,hypot:qo,max:Os,min:xi,exp:W_,abs:Bs,sqrt:zS,atan2:ks,pow:rl,sign:Hf}=Math,gt=se(),Mn=se(),Pi=se();function ei(i,e=36,t=6,n=1){let s=[],r=[],o=[],a=[],u=(d,h,p,c,v)=>.5*(2*h+(p-d)*v+(2*d-5*h+4*p-c)*v*v+(3*h-d-3*p+c)*v**3);for(let d=0;d<i.length-1;d++)for(let h=0;h<t;h++)a.push(i[0].map((p,c)=>u(i[Os(0,d-1)][c],i[d][c],i[d+1][c],i[xi(i.length-1,d+2)][c],h/t)));a.push(i.at(-1)),a.forEach(([d,h,p,c,v],m)=>{for(let g=0;g<e;g++){let f=g/e*2*pt,x=yn(f),_=ot(f);s.push(d,h+(x>0?p*rl(x,n):-c*rl(-x,n)),Os(v,0)*Hf(_)*rl(Bs(_),n)),r.push(m/(a.length-1),1-Bs(f/pt-1))}if(m)for(let g=0;g<e;g++){let f=(m-1)*e+g,x=(m-1)*e+(g+1)%e;o.push(f,x,f+e,x,x+e,f+e)}});let l=new it;return l.setAttribute("position",new Ne(s,3)),l.setAttribute("uv",new Ne(r,2)),l.setIndex(o),l.computeVertexNormals(),l}function Br(i,e,t,n=.15,s=.22){let r=[],o=[],a=[],u=(i-1)*8,l=6;for(let h=0;h<=u;h++)for(let p=0;p<=l;p++){let c=h/u*2-1,v=p/l,m=Bs(h/8%1-.5)*2,g=e*(1-.12*c*c)*(1-s*(1-m*m)),f=c*t;r.push(yn(f)*g*v,-n*e*v*v,ot(f)*g*v),o.push(h/8,v)}for(let h=0;h<u;h++)for(let p=0;p<l;p++){let c=h*(l+1)+p,v=c+l+1;a.push(c,v,c+1,v,v+1,c+1)}let d=new it;return d.setAttribute("position",new Ne(r,3)),d.setAttribute("uv",new Ne(o,2)),d.setIndex(a),d.computeVertexNormals(),d}var Wf=(i,e,t)=>`float k=abs(fract(vUv.x+.5)-.5);float t=1.-smoothstep(.07,.17,k);alb=mix(${i},${e},t);tr=${t}*(1.-t);gl=.3;`,sl=(i,e,t,n,s=0)=>{i.position.copy(e),i.rotation.set(s,t,n,"YZX")},Go=(i,e,t)=>t.set(yn(i)*yn(e),ot(e),-ot(i)*yn(e)),Ho=(i,e)=>$e({bulk:2,f:`float r=length(vL.xy)/.5;float h=${e};vec3 i=${i};alb=mix(vec3(.003),i,smoothstep(.0,.08,h));alb=mix(alb,vec3(.01),smoothstep(.86,.95,r));gl=.9;sil=0.;`}),Wo=(i,e)=>{let t=new Fe(new is(.5,20,14),e);return t.scale.setScalar(i*2),t};function q_(i){let e="float stripe(float x,float fw){float w=max(.06,fw);return mix(smoothstep(.5-w,.5+w,abs(fract(x)-.5)*2.),.5,smoothstep(.45,1.1,w));}",t=new at,n=new at,s=`
    float fine=fbm(vec3(vL.x*190.,vL.y*60.,vL.z*60.));`,r=$e({solid:!0,bulk:2,fd:Et+e,f:s+`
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
    alb*=.8+.35*fine;N=bump(N,vW,.0011*fine,.8);gl=.45;sil=.10*belly;`});n.add(new Fe(ei([[-.33,.012,.004,.004,.018],[-.29,.008,.014,.016,.05],[-.22,0,.052,.044,.078],[-.12,0,.078,.072,.102],[0,0,.086,.088,.112],[.11,0,.08,.084,.102],[.19,.006,.064,.064,.078],[.245,.016,.044,.044,.05],[.27,.022,.03,.03,.034]],44,7),r));for(let m of[-1,1]){let g=new Fe(ei([[-.26,.04,.006,.006,.01],[-.16,.036,.034,.03,.016],[0,.026,.048,.044,.018],[.12,.022,.042,.038,.016],[.18,.02,.016,.016,.008]],24,6),r);g.position.z=m*.088,g.rotation.x=-m*.3,n.add(g)}let o=$e({bulk:2,fd:Et+e,f:s.replace(/vL/g,"vW")+`
    vec3 black=vec3(.010,.016,.014),white=vec3(.74,.73,.68);alb=black;
    float a=vUv.x,t=vUv.y;float ring=stripe(a*34.,min(fwidth(a*34.),.5));
    float col=smoothstep(.40,.43,t)*smoothstep(.62,.59,t)*smoothstep(.06,.12,abs(a-.0))*smoothstep(.06,.12,1.-a);alb=mix(alb,mix(black,white,ring),col);
    float thr=smoothstep(.76,.78,t)*smoothstep(.84,.82,t)*smoothstep(.36,.40,a)*smoothstep(.64,.60,a);alb=mix(alb,mix(black,white,ring),thr);
    float base=smoothstep(.16,.0,t);alb=mix(alb,mix(black,white,stripe(a*40.,min(fwidth(a*40.),.5))),base*smoothstep(.2,.3,a)*smoothstep(.8,.7,a));
    gl=.6;sil=.05;`}),a=new Ft(5,30,20,m=>de(.052,.03,et(m,0,.55))+.004*et(m,.8,1),o),u=new at;u.add(new Fe(ei([[-.05,0,.012,.012,.012],[-.04,.002,.03,.026,.025],[-.012,.005,.036,.031,.029],[.018,.003,.031,.026,.024],[.04,-.002,.018,.017,.014],[.05,-.004,.012,.012,.009]],28,5),$e({bulk:2,f:"alb=vec3(.010,.017,.014);gl=.7;"}))),u.add(new Fe(ei([[.036,-.004,.015,.014,.01],[.065,-.005,.011,.01,.0072],[.095,-.006,.0066,.007,.0045],[.118,-.007,.0026,.0034,.002],[.126,-.0074,4e-4,6e-4,4e-4]],18,4),$e({bulk:2,f:"alb=vec3(.016,.017,.018);alb=mix(alb,vec3(.002),smoothstep(.0012,.0,abs(vL.y+.006)));gl=.6;"})));let l=Ho("vec3(.42,.018,.010)","r-.42");for(let m of[-1,1]){let g=Wo(.0062,l);g.position.set(.018,.008,m*.0215),m<0&&(g.rotation.y=pt),u.add(g)}let d=$e({f:Wf("vec3(.05,.05,.045)","vec3(.022,.024,.024)","vec3(.10,.085,.06)")}),h=$e({bulk:2,f:"alb=vec3(.03,.032,.03);gl=.3;"}),p=[-1,1].map(m=>{let g=new Ft(4,14,10,x=>de(.013,.0062,x),h,.45),f=new Fe(Br(3,.105,.52),d);return t.add(g,f),{s:m,leg:g,foot:f}});t.add(n,a,u),gn(t,0,1),n.children[0].layers.enable(2),t.visible=!1;let c={L:.75,group:t,hidden:!0,pos:se(9,0,-3),yaw:0,pitch:0,roll:0,v:0,w:0,m:"away",t:0,T:O(45,90),stroke:0,face:0,look:0,reach:0,near:!1,tall:0,eye:0},v=(m,g=9)=>{c.m=m,c.T=g,c.t=0};return c.call=()=>{c.m==="away"&&(c.T=0,i.beaver.makeWay())},c.flee=()=>{(c.m==="swim"||c.m==="peer")&&v("dive",1.1)},c.makeWay=(m=c.pos.x+c.s)=>{c.m==="away"||c.flight||(c.flight=1,c.s=m<c.pos.x?-1:1,c.m!=="dive"&&(c.under?v("leave",9):v("alert",i.room.gap(c,i.beaver)<1.6?.15:O(1,1.5))))},c.step=m=>{c.t+=m;let g=0,f=c.yaw,x=0,_=0,y=0,A=0,T=.035,E=1,b=i.beaver;if(c.m==="away"){if(c.hidden=!0,t.visible=!1,!i.here.loon||c.t<c.T||i.dark>.75||b.due)return;let L=O(-1.55,-2),le=b.hidden?O()<.5?-1:1:b.s,q=le*i.edge(L,.6);if(!b.hidden&&(b.m!=="leave"||b.pos.x*le>-.2||qo(b.pos.x-q,b.pos.z-L)<2.6)||!i.room.free(q,0,L,.7))return;c.s=le,c.pos.set(q,.035,L),c.yaw=le>0?pt:0,c.pitch=0,c.stop=le*O(.15,.7),c.peeks=1+(O()*2|0),v("swim",40),t.visible=!0,c.hidden=!1,c.under=!1,c.flight=0,c.v=.3,c.w=0}!c.flight&&!b.hidden&&i.room.gap(c,b)<(b.m==="leave"?1.6:c.under?2:2.8)&&c.makeWay(b.pos.x);let S=0,w=0;if(c.m==="swim")g=.34,_=1,f=c.s>0?pt:0,f+=.12*ot(c.t*.8),(c.pos.x-c.stop)*c.s<0&&v("peer",O(3.5,5.5));else if(c.m==="peer")g=.05,_=.35,y=et(c.t,0,.5)*et(c.T,c.t,c.t+.5>c.T?c.T-.5:c.T),y=xi(et(c.t,0,.5),1-et(c.t,c.T-.5,c.T)),A=.9*ot(c.t*2.1),c.t>c.T&&(--c.peeks>0?(c.stop-=c.s*.35,v("swim")):v("dive",1.1));else if(c.m==="alert"){let L=c.pos.x-b.pos.x,le=c.pos.z-b.pos.z;S=1,g=.26,_=1.1,E=1.7,f=b.hidden?c.s>0?2.6:.5:ks(-le,L),w=Ee(b.hidden?gi((c.s>0?0:pt)-c.yaw):gi(ks(le,-L)-c.yaw),-1.5,1.5),c.t>c.T&&v("dive",1.1)}else if(c.m==="dive")g=de(.3,1.35,et(c.t,.1,.9)),_=1.8,x=-.95*et(c.t,0,.35)*(1-.55*et(c.t,.7,1.1)),c.under=!0,c.flight&&(f=c.s>0?2.5:.6,E=2.6),c.dove||(c.dove=1,tn(c.pos.x,c.pos.z,2.2),i.fx.bubbles(c.pos.clone().setY(-.05),26,.1,.005)),c.t>c.T&&(c.dove=0,c.way=0,c.flight?v("leave",9):v("hunt",O(9,14)),i.scare(c.pos,1.5,c));else if(c.m==="hunt"){_=1.8,E=2.6;let L=(j,ne=0)=>!j.hidden&&Bs(j.pos.x)<2.6+ne&&j.pos.z<-.8+ne*.5&&j.pos.z>-4.4-ne;if(c.prey&&!L(c.prey,.7)&&(c.prey=null,c.miss=0),!c.prey){let j=[...i.perch.fish].filter(ne=>L(ne)&&ne.pos.distanceTo(c.pos)<3.2);c.prey=j.sort((ne,_e)=>ne.pos.distanceTo(c.pos)-_e.pos.distanceTo(c.pos))[0]}let le=c.prey&&c.t>.8?gt.copy(c.prey.pos):gt.set(-c.s*(.2+.9*ot(c.t*.7)),-1.15-.35*ot(c.t*.5),-2-.5*ot(c.t*.9));le.z=xi(le.z,-.85),le.sub(c.pos);let q=le.length();f=ks(-le.z,le.x),x=Ee(Math.asin(le.y/Os(q,.01)),-.8,.7),g=1.35,c.reach+=((q<.6&&c.prey?1:0)-c.reach)*Ge(m,.08),c.prey&&q<.42&&(!c.miss&&O()<.45?(i.eat(c.prey),c.fed=1):c.miss=1,i.scare(c.pos,.9,c),q<.28&&(c.prey=null,c.miss=0)),(c.t>c.T||c.fed&&c.t>5)&&(c.fed=0,c.prey=null,v("leave",9))}else if(c.m==="leave"){_=1.8,g=1.25;let L=gt.set(-c.s*i.edge(-4,1.5),-.7,-4).sub(c.pos);f=ks(-L.z,L.x),x=.06,E=2,(Bs(c.pos.x)>i.edge(c.pos.z,.8)||c.t>c.T)&&(v("away",O(150,330)),c.under=!1)}[f,x]=i.room.steer(c,f,x,1.9,c.under&&c.m!=="dive"?.75:0);let R=gi(f-c.yaw),D=Ee(R*2.4,-E,E);c.w+=(D-c.w)*Ge(m,.22),c.yaw+=c.w*m,c.pitch+=(x-c.pitch)*Ge(m,.28),c.roll+=(Ee(-c.w*.28,-.8,.8)*(c.under?1:0)-c.roll)*Ge(m,.3),c.stroke+=_*m;let B=c.stroke%1,U=B<.38?ot(B/.38*pt):0;c.v+=(g*(.8+.75*U*(c.under?1:.4))-c.v)*Ge(m,.2),Go(c.yaw,c.pitch,Mn),c.pos.addScaledVector(Mn,c.v*m),c.under?(Oo(c.pos,Mn,-.26,.46,.13,Pi,-.05),c.pos.addScaledVector(Pi,xi(1,m*8)),O()<m*(5+14*U)&&i.fx.add(gt.copy(c.pos).add(Pi.set(O(-.15,.1),O(.02,.08),O(-.07,.07))),se(Mn.x*.3,.1,Mn.z*.3),O(.0012,.0042),9,0)):c.pos.y+=(T+.004*ot(c.t*2.2)-c.pos.y)*Ge(m,.25),c.v>.9&&c.under&&i.fry.scare(c.pos,.6),!c.under&&_&&O()<m*1.4&&tn(c.pos.x-Mn.x*.1,c.pos.z,.7),sl(n,c.pos,c.yaw,c.pitch,c.roll),n.updateMatrixWorld(),c.face+=(y-c.face)*Ge(m,.1),c.look+=(A-c.look)*Ge(m,.15),c.tall+=(S-c.tall)*Ge(m,.15),c.eye+=(w-c.eye)*Ge(m,.12);let G=c.under?0:1,k=c.face,Y=c.under?1:0,V=.012*ot(c.stroke*2*pt-.6)*Y,$=(L,le,q,j)=>L.set(le,q,j).applyMatrix4(n.matrixWorld),ee=[de(de(.27,.4,k),.5+V+.05*c.reach,Y),de(de(.235,-.055,k),.012,Y)],K=[de(de(.29,.355,k),.385,Y),de(de(.12,.085,k),.03,Y)],te=c.look*k,oe=.035*c.tall*(1-Y)*(1-k);ee[1]+=oe,K[1]+=oe*.5,$(a.pts[0],.2,.012,0),$(a.pts[1],.275,de(.036,.024,Y),0),$(a.pts[2],K[0],K[1],.01*te),$(a.pts[3],de(ee[0]-.01,ee[0]-.045,Os(Y,0)),ee[1]+de(-.028+.075*k,0,Y),.02*te),$(a.pts[4],ee[0],ee[1],.03*te),(a.side||(a.side=se())).set(0,0,1).applyQuaternion(n.quaternion),a.update(),u.position.copy(a.pts[4]),u.rotation.set(c.roll,c.yaw-te*.8+c.eye*(1-Y),c.pitch*Y+de(0,-.55,k*(1-Y)),"YZX");for(let{s:L,leg:le,foot:q}of p){let j=(c.stroke+(c.under||L>0?0:.5))%1,ne=j<.38,_e=ne?j/.38:1-(j-.38)/.62,xe=.5-.5*yn(_e*pt),ze=c.under?1:.45,Re=ne?1:.32,F=de(-.17,-.3,xe),He=L*(.075+ze*.095*ot(_e*pt)+.02),ke=de(-.085,-.02,c.under?.8:0)-(c.under?0:.05);$(le.pts[0],-.2,-.02,L*.055),$(le.pts[1],-.235,-.04,L*.085),$(le.pts[2],de(-.22,F,.5),ke*.7-.01,He*.9),$(le.pts[3],F,ke,He),le.update(),q.position.copy(le.pts[3]),q.quaternion.copy(n.quaternion).multiply(new Un().setFromEuler(new pn(L*de(.2,1.25,ze),-L*.45*ze,pt+de(1,-.15,xe)*(c.under?.7:1)*-1,"YXZ"))),q.scale.set(1,1,Re)}},c}function X_(i){let e=new at,t=new at,n=1,s=$e({solid:!0,bulk:2,fd:Et,f:`
    vec2 q=vL.xz*vec2(1.,1.);float r=vUv.y;
    // Scutes: a row down the middle, a row on each side and small plates along the rim
    float x=q.x*34.,z=q.y;float lane=smoothstep(.0225,.0240,abs(z));
    float a=abs(fract(x+.5*lane)-.5)*2.;float seam=max(smoothstep(.90,.96,a),smoothstep(.0022,.0010,abs(abs(z)-.0232)));
    float rim=smoothstep(.40,.42,r);float an=atan(q.y,q.x)*12./3.1416;seam=mix(seam,max(smoothstep(.88,.95,abs(fract(an)-.5)*2.),smoothstep(.02,.008,abs(r-.415))),rim);
    alb=mix(vec3(.030,.034,.018),vec3(.055,.056,.026),fbm(vL*70.));alb=mix(alb,vec3(.20,.17,.055),seam*(1.-rim)*.55);
    float arc=smoothstep(.10,.05,abs(length(vec2(fract(an)-.5,(r-.50)*5.))-.30));alb=mix(alb,vec3(.23,.030,.013),rim*arc);alb=mix(alb,vec3(.22,.030,.013),smoothstep(.0016,.0006,abs(z))*(1.-rim)*.6);
    N=bump(N,vW,-.0012*seam,1.);gl=.5;`}),r=ei([[-.076,.002,.003,.002,.018],[-.068,.002,.013,.004,.04],[-.045,.002,.027,.006,.055],[-.01,.002,.034,.008,.06],[.03,.002,.029,.008,.054],[.058,.002,.017,.006,.039],[.072,.002,.004,.003,.018]],48,6),o=ei([[-.066,0,.003,.003,.022],[-.05,-.004,.004,.007,.038],[0,-.005,.005,.009,.042],[.045,-.004,.004,.007,.036],[.063,-.001,.003,.003,.02]],30,5);t.add(new Fe(r,s));let a=new Fe(o,$e({bulk:2,f:"float s=max(smoothstep(.0012,.0004,abs(vL.z)),smoothstep(.93,.97,abs(fract(vL.x*30.)-.5)*2.));alb=mix(vec3(.55,.36,.055),vec3(.30,.10,.02),fbm(vL*30.)*.5);alb*=1.-.45*s;gl=.4;"}));a.position.y=-.008,t.add(a);let u=_=>$e({bulk:2,f:`alb=vec3(.026,.030,.017)*(.8+.5*fbm(vW*120.));${_}gl=.35;`}),l="float k=abs(fract(vUv.x*7.)-.5);alb=mix(alb,vec3(.55,.42,.045),smoothstep(.13,.07,k)*.9);",d=new Ft(4,18,14,_=>de(.0135,.0105,_),u(l)),h=new at;h.add(new Fe(ei([[-.012,0,.009,.009,.0095],[0,.001,.0112,.0095,.0112],[.012,.001,.0095,.0085,.0095],[.021,-5e-4,.006,.0065,.0062],[.0255,-.001,.002,.003,.0025]],22,5),$e({bulk:2,f:"alb=vec3(.026,.030,.017);float s=smoothstep(.0016,.0008,abs(vL.y+.0008-.12*vL.x))+smoothstep(.0014,.0006,abs(vL.y+.0052));alb=mix(alb,vec3(.58,.44,.05),clamp(s,0.,1.)*step(vL.x,.013));vec2 q=(vL.xy-vec2(-.004,.0045))/vec2(.0055,.0025);alb=mix(alb,vec3(.62,.46,.05),smoothstep(1.1,.8,length(q)));gl=.5;"})));let p=Ho("vec3(.50,.40,.06)","max(r-.40,abs(vL.y)*2.-.9*step(.86,abs(vL.x)*2.))");for(let _ of[-1,1]){let y=Wo(.0029,p);y.position.set(.0115,.0036,_*.0082),_<0&&(y.rotation.y=pt),h.add(y)}let c=u("float k=smoothstep(.10,.05,abs(vUv.x-.25));alb=mix(alb,vec3(.24,.034,.014),k*.8);"),v=$e({f:Wf("vec3(.045,.045,.024)","vec3(.028,.032,.018)","vec3(.10,.07,.03)")}),m=[[.046,.036,1,0,.034],[.046,-.036,1,.5,.034],[-.046,.034,0,.5,.036],[-.046,-.034,0,0,.036]].map(([_,y,A,T,E])=>{let b=new Ft(3,10,12,w=>de(A?.0125:.0135,.0085,w),c,.8),S=new Fe(Br(5,A?.024:.032,.62,.1,.12),v);return e.add(b,S),{x:_,z:y,s:Hf(y),front:A,ph:T,len:E,t:b,f:S}}),g=new Fe(ei([[-.105,-.004,6e-4,6e-4,6e-4],[-.09,-.003,.0024,.0024,.0024],[-.066,0,.006,.006,.006]],12,4),c);t.add(g),e.add(t,d,h),gn(e,0,1),t.children[0].layers.enable(2),e.visible=!1,e.scale.setScalar(n);let f={L:.17,group:e,hidden:!0,pos:se(9,-1,-3),yaw:0,pitch:0,roll:0,v:0,w:0,m:"away",t:0,T:O(20,45),p:0,ext:1,hy:0,tuck:0};f.call=()=>{f.m==="away"&&(f.T=0)};let x=(_,y=20)=>{f.m=_,f.T=y,f.t=0};return f.flee=()=>{(f.m==="breathe"||f.m==="rise"||f.m==="go"&&f.pos.y>-.45&&!f.rush)&&(f.rush=3,f.way=[se(f.pos.x-(f.s||1)*.45,-1.15,f.pos.z-.15)],x("go"))},f.sleep=()=>{f.m="sleep",f.t=0,f.pos.set(.98,0,-1.72),f.pos.y=rt(f.pos.x,f.pos.z)+.01,f.yaw=2.5,f.pitch=-.05,f.v=0,f.hidden=!1,e.visible=!0},f.step=_=>{if(f.m==="sleep"&&f.still)return;f.still=f.m==="sleep"&&f.t>2,f.t+=_;let y=0,A=.25,T=.25,E=null,b=null,S=0,w=0;if(f.m==="away")if(f.hidden=!0,e.visible=!1,i.here.turtle&&f.t>f.T&&i.dark<.8){let $=O()<.5?-1:1,ee=O(-1.5,-2),K=$*i.edge(ee,.25);if(!i.room.free(K,-1.1,ee,1.1))return;f.s=$,f.pos.set(K,O(-1.3,-.9),ee),f.yaw=$>0?pt:0,f.way=[se($*.75,-1,-1.65),se($*.1,-.55,-1.35)],f.plan=["breathe","down","walk","go","exit"],f.v=.2,f.w=0,x("go"),e.visible=!0,f.hidden=!1}else return;let R=f.m!=="sleep"&&i.room.who(f,["loon","beaver"],1.3),D=R&&f.m==="walk"&&i.room.gap(f,R)<.9?1:0;if(R&&f.flee(),f.tuck+=(D-f.tuck)*Ge(_,D?.1:.9),f.m==="sleep")A=0,T=0,b=-.05;else if(f.m==="go"){E=f.way[0],y=.22,A=1.15,T=1,f.rush>0?(f.rush-=_,y=.5,A=2.3):f.rush=0;let $=f.heed.length();if($>.1&&(y=Os(y,.22+.25*$),A=Os(A,1.15+$)),f.pos.distanceTo(E)<.12||f.t>22){if(f.way.shift(),f.t=0,!f.way.length){let ee=f.plan.shift();if(ee==="breathe")f.way=[se(f.pos.x-f.s*.12,-.05,f.pos.z-.1)],x("rise");else if(ee==="down"){let K=O(-.7,.7),te=O(-1.5,-1.9);f.way=[se(K,rt(K,te)+.07,te)],x("go")}else ee==="walk"?x("walk",O(12,22)):ee==="go"?(f.way=[se(-f.s*.6,-1.2,-1.7)],x("go")):(f.way=[se(-f.s*i.edge(-2.2,.4),-1,-2.2)],f.end=1,x("go"));if(ee==="exit")f.last=1;else if(f.last){f.last=0,f.way=null,x("away",O(90,220));return}}if(f.last&&!f.way?.length){f.last=0,x("away",O(90,220));return}}if(f.last&&Bs(f.pos.x)>i.edge(f.pos.z,.2)){f.last=0,x("away",O(90,220));return}}else if(f.m==="rise")E=f.way[0],y=.16,A=.9,T=.8,(f.pos.y>-.075||f.t>15)&&(tn(f.pos.x,f.pos.z,.7),x("breathe",O(6,11)));else if(f.m==="breathe")b=.42,A=.28,T=.3,S=1,f.pos.y+=(-.052-f.pos.y)*Ge(_,.5),f.t>f.T&&(i.fx.bubbles(f.pos.clone().addScaledVector(Go(f.yaw,.4,se()),.1),5,.012,.0022),f.way=[se(f.pos.x-f.s*.3,-.6,f.pos.z-.1)],x("go"));else if(f.m==="walk"){let $=rt(f.pos.x,f.pos.z);f.pos.y+=($+.036-f.pos.y)*Ge(_,.4),b=-.04;let ee=ot(f.t*.7)>.35||f.tuck>.1;f.tuck>.1&&(f.t-=_*.8),y=ee?0:.045,A=ee?0:.8,T=.55,w=-.6,E=se(f.pos.x-f.s*.4,f.pos.y,f.pos.z+.15*ot(f.t*.4)),!ee&&O()<_*1.3&&i.fx.silt(se(f.pos.x,$+.005,f.pos.z),1,.022),f.t>f.T&&(f.way=[se(f.pos.x-f.s*.4,-1.2,-1.6)],x("go"))}let B=f.yaw,U=0;if(E&&(gt.copy(E).sub(f.pos),B=ks(-gt.z,gt.x),U=Ee(Math.asin(gt.y/Os(.01,gt.length())),-.6,.7)),b!==null&&(U=b),f.m!=="sleep"&&f.tuck<.1){let[$,ee]=i.room.steer(f,B,U);B=$,b===null&&(U=Ee(ee,-.9,.7))}let G=Ee(gi(B-f.yaw)*1.8,-1.2,1.2);f.w+=(G-f.w)*Ge(_,.4),f.yaw+=f.w*_,f.pitch+=(U-f.pitch)*Ge(_,.6),f.roll+=(Ee(-f.w*.25,-.4,.4)+.05*ot(f.p*2*pt)-f.roll)*Ge(_,.3),f.v+=(y-f.v)*Ge(_,.5),f.p+=A*_,Go(f.yaw,f.pitch,Mn),f.pos.addScaledVector(Mn,f.v*_),f.m!=="walk"&&f.m!=="sleep"&&(jn(f.pos,.06,Pi,-.03),f.pos.addScaledVector(Pi,xi(1,_*6))),f.m!=="sleep"&&(f.pos.y+=.006*ot(f.p*4*pt)*_),sl(t,f.pos,f.yaw,f.pitch,f.roll),t.updateMatrixWorld();let k=($,ee,K,te)=>$.set(ee,K,te).applyMatrix4(t.matrixWorld);f.hy+=(.035*S+w*.02-f.hy)*Ge(_,.4);let Y=.01*ot(f.age=(f.age||0)+_*.9),V=f.m==="sleep"?.03:.03*f.tuck;T*=1-.8*f.tuck,k(d.pts[0],.05-V,0,0),k(d.pts[1],.07-V,.002+f.hy*.3,Y*.4),k(d.pts[2],.08-V,.003+f.hy*.7,Y*.8),k(d.pts[3],.09-V,.003+f.hy,Y),d.up.set(0,1,0).applyQuaternion(t.quaternion),d.update(),h.position.copy(d.pts[3]),h.rotation.set(f.roll,f.yaw-Y*8,f.pitch+f.hy*5,"YZX");for(let $ of m){let ee=(f.p+$.ph)%1,K=ee<.45?ee/.45:1-(ee-.45)/.55,te=.5-.5*yn(K*pt),oe=ee<.45,L=T,le=$.front?de(.9,-.75,te)*L+.15*(1-L):de(.25,-1.25,te)*L-.5*(1-L),q=$.x+ot(le)*$.len,j=$.z+$.s*yn(le)*$.len,ne=(oe?-.012:.004)*L-.008;k($.t.pts[0],$.x*.8,-.002,$.z*.82),k($.t.pts[1],de($.x,q,.55),ne*.3,de($.z,j,.62)),k($.t.pts[2],q,ne,j),$.t.update(),$.f.position.copy($.t.pts[2]),$.f.quaternion.copy(t.quaternion).multiply(new Un().setFromEuler(new pn(oe?$.s*1.1*L:$.s*.15,-$.s*(pt/2-le*.8)+($.front?0:-$.s*.5),0,"YXZ"))),$.f.scale.set(1,1,oe?1:.5)}},f}function Y_(i){let e=new at,t=new at,n=.062,s="float n=fbm(vL*60.);float up=vUv.y;vec3 back=mix(vec3(.055,.075,.018),vec3(.10,.13,.03),n),belly=mix(vec3(.56,.52,.34),vec3(.26,.25,.13),smoothstep(.45,.65,fbm(vL*42.)));alb=mix(back,belly,smoothstep(.52,.72,up+.08*(n-.5)));";t.add(new Fe(ei([[-.066,.002,.006,.006,.01],[-.05,.004,.018,.016,.026],[-.015,.003,.024,.024,.036],[.018,.002,.022,.021,.035],[.044,.001,.017,.012,.029],[.06,-.001,.009,.007,.017],[.067,-.002,.002,.003,.005]],32,6),$e({solid:!0,bulk:2,fd:Et,f:s+"float ear=length((vL.xy-vec2(.021,.009))/vec2(.0085,.0085));alb=mix(alb,vec3(.085,.075,.026),smoothstep(1.,.86,ear)*step(.02,abs(vL.z)));alb*=1.-.4*smoothstep(.10,.03,abs(ear-1.));N=bump(N,vW,.0012*n,.8);gl=.6;"})));let r=Ho("vec3(.50,.36,.07)*(.7+.5*fbm(vL*20.))","max(abs(vL.x)*1.1,abs(vL.y)*1.9)-.22");for(let c of[-1,1]){let v=Wo(.0082,r);v.position.set(.034,.019,c*.0195),v.rotation.y=c<0?pt:0,t.add(v)}let o=$e({solid:!0,bulk:2,f:"float n=fbm(vW*70.);alb=mix(vec3(.06,.08,.02),vec3(.12,.14,.04),n);float bar=smoothstep(.62,.75,sin(vUv.y*24.));alb=mix(alb,vec3(.025,.032,.010),bar*.7*step(abs(vUv.x-.5),.42)+0.);alb=mix(alb,vec3(.42,.38,.20),smoothstep(.36,.46,abs(vUv.x-.5))*.0+.06);alb*=.72;gl=.5;"}),a=$e({f:Wf("vec3(.10,.10,.035)","vec3(.07,.08,.022)","vec3(.24,.18,.05)")}),u=[-1,1].map(c=>{let v=new Ft(6,34,12,g=>g<.42?de(.0125,.0105,Bs(g-.15)/.27)+.003*ot(g/.42*pt):g<.78?de(.0078,.0044,(g-.42)/.36)+.0032*ot((g-.42)/.36*pt):.004,o),m=new Fe(Br(5,.052,.55,.08,.16),a);return e.add(v,m),{s:c,t:v,f:m}}),l=[-1,1].map(c=>{let v=new Ft(4,14,10,g=>de(.0065,.0038,g),o),m=new Fe(Br(4,.017,.8,.1,.7),a);return e.add(v,m),{s:c,t:v,f:m}});e.add(t),gn(e,0,1);let d=[[-.6,-1.55,.5],[-1.35,-1.95,-.4],[1.18,-1.75,2.4],[-.15,-1.95,1.2]],h={L:.13,group:e,pos:se(d[0][0],-.012,d[0][1]),yaw:d[0][2],pitch:.5,roll:0,v:0,w:0,m:"float",t:0,T:O(25,45),k:1,spot:d[0],kick:9},p=(c,v=20)=>{h.m=c,h.T=v,h.t=0};return h.call=()=>{(h.m==="float"||h.m==="hide")&&(h.T=0)},h.flee=c=>{if(h.m==="float"||h.m==="swim"&&h.pos.y>-.5){let v=c?Hf(h.pos.x-c.x)||1:0,m=c?Ee(h.pos.x+v*O(.4,.7),-1.5,1.4):O(-.5,.5),g=c?Ee(m+v*O(0,.4),-1.6,1.5):O(-1.1,1.1);h.fast=1,p("dive",12),h.way=[se(m,-1.2,O(-1.6,-2)),se(g,0,O(-2,-2.5))],h.way[1].y=rt(h.way[1].x,h.way[1].z)+.035}},h.step=c=>{h.t+=c,h.kick+=c;let v=null,m=0,g=0,f=h.m!=="sleep"&&i.room.who(h,["loon","beaver"],1.2);if(f&&(h.m==="hide"?h.T=Os(h.T,h.t+6):h.fast||h.flee(f.pos)),h.m==="float"){m=1,g=.55+.05*ot(h.t*.6);let E=gt.set(h.spot[0],-.018,h.spot[1]);h.pos.lerp(E,Ge(c,.7)),h.pos.y+=.0018*ot(Te.uTime.value*1.6)*c*8,h.yaw+=.02*ot(h.t*.23)*c,O()<c*.06&&(h.kick=.32),h.t>h.T&&(O()<.5?h.flee():(h.spot=kr(d.filter(b=>b!==h.spot)),h.way=[se((h.pos.x+h.spot[0])/2,-.45,-1.65),se(h.spot[0],-.05,h.spot[1])],p("swim",14)))}else if(h.m==="sleep"){m=.8,g=.06;let E=rt(h.pos.x,h.pos.z)+.022;h.pos.y+=(E-h.pos.y)*Ge(c,.3)}else if(h.m==="hide"){m=.8,g=.1;let E=rt(h.pos.x,h.pos.z)+.03;h.pos.y+=(E-h.pos.y)*Ge(c,.3),h.t>h.T&&(h.spot=kr(d),h.way=[se(h.spot[0]*.8,-.7,-1.6),se(h.spot[0],-.05,h.spot[1])],i.fx.silt(h.pos,3,.03),p("swim",16))}else{v=h.way[0];let E=h.pos.distanceTo(v);if((E<.11||h.m==="dive"&&h.way.length>1&&h.pos.y<v.y+.3||h.t>h.T&&E<.22||h.t>40)&&(h.way.shift(),!h.way.length)){h.m==="swim"?(tn(h.pos.x,h.pos.z,.8),p("float",O(30,80))):(i.fx.silt(h.pos,8,.05),p("hide",O(14,35)));return}let b=h.fast?.55:.95;h.kick>b&&(h.kick=0,h.t>1.5&&(h.fast=0))}let x=h.kick,_=x<.2?1:0;if(v){gt.copy(v).sub(h.pos);let E=ks(-gt.z,gt.x),b=Ee(Math.asin(gt.y/Os(.01,gt.length())),-1.1,1),[S,w]=i.room.steer(h,E,b);h.w+=(Ee(gi(S-h.yaw)*4,-3,3)-h.w)*Ge(c,.2),h.yaw+=h.w*c,h.pitch+=(w-h.pitch)*Ge(c,.25)}else h.w=0,h.pitch+=(g-h.pitch)*Ge(c,.6);h.v+=((v&&_?.95:0)-h.v)*Ge(c,_?.1:.75),Go(h.yaw,h.pitch,Mn),m||(h.pos.addScaledVector(Mn,h.v*c),jn(h.pos,.03,Pi,-.03),h.pos.addScaledVector(Pi,xi(1,c*6)));let y=m?0:x<.2?et(x,0,.2):x<.55?1:1-et(x,.55,.92);h.e=de(h.e??0,y,Ge(c,.03)),h.rest=de(h.rest??1,m,Ge(c,.3)),sl(t,h.pos,h.yaw,h.pitch),t.updateMatrixWorld();let A=(E,b,S,w)=>E.set(b,S,w).applyMatrix4(t.matrixWorld),T=h.m==="hide"||h.m==="sleep"?1:0;h.low=de(h.low??0,T,Ge(c,.3));for(let{s:E,t:b,f:S}of u){let w=h.e,R=h.rest*(1-h.low),D=.006*ot(h.t*.8+E)*R+(x<.8&&m?.02*ot(x*4):0),B=[de(de(-.02,-.098,w),-.075,R),de(-.004,-.026,R),E*de(de(.052,.026,w),.046,R)],U=[de(de(-.062,-.148,w),-.118,R)-D,de(-.005,-.02,R)+D,E*de(de(.022,.022,w),.072,R)],G=[de(de(-.055,-.178,w),-.146,R)-D,de(-.007,-.036,R)+D,E*de(de(.045,.026,w),.06,R)],k=b.pts;A(k[0],-.048,0,E*.012),A(k[1],de(-.048,B[0],.5),B[1]*.4+.002,de(E*.016,B[2],.55)),A(k[2],...B),A(k[3],(B[0]+U[0])/2,(B[1]+U[1])/2,(B[2]+U[2])/2),A(k[4],...U),A(k[5],...G),b.update(),S.position.copy(k[5]);let Y=Pi.copy(k[5]).sub(k[4]).normalize();S.quaternion.setFromUnitVectors(se(1,0,0),Y).multiply(new Un().setFromAxisAngle(se(1,0,0),E*(_&&!m?1.2:.5))),S.scale.set(1,1,m?.75:x<.22?1.15:.45)}for(let{s:E,t:b,f:S}of l){let w=h.rest,R=b.pts;A(R[0],.022,-.008,E*.022),A(R[1],de(.008,.022,w),-.016,E*de(.032,.046,w)),A(R[2],de(-.012,.034,w),-.02-.01*w,E*de(.032,.052,w)),A(R[3],de(-.026,.046,w),-.02-.018*w,E*de(.028,.046,w)),b.update(),S.position.copy(R[3]),S.quaternion.setFromUnitVectors(se(1,0,0),Pi.copy(R[3]).sub(R[2]).normalize()),S.scale.set(1,1,de(.4,1,w))}},h}function $_(i){let n=$e({bulk:2,fd:Et,f:"float a=abs(vUv.x-.5)*2.;float up=1.-a;alb=mix(vec3(.040,.040,.018),vec3(.42,.36,.15),smoothstep(.52,.80,1.-abs(vUv.x*2.-1.)));alb*=.85+.3*fbm(vW*50.);gl=.75;sil=.07;"}),s=new Ft(22,70,16,p=>.019*rl(ot(pt*xi(1,.075+p*.95)),.55)*(1-.45*p)+.0015,n,p=>1-.55*et(p,.35,1)),r=new at,o=new kt(1,1,60,1),a=new Fe(o,$e({f:"alb=mix(vec3(.05,.048,.02),vec3(.16,.13,.05),abs(vUv.y-.5)*2.);tr=alb*.8;gl=.3;"})),u=Ho("vec3(.40,.32,.12)","r-.45"),l=[-1,1].map(p=>{let c=Wo(.0042,u);return c.s=p,r.add(c),c}),d=[-1,1].map(p=>{let c=new Fe(Br(4,.024,.6,.1,.05),a.material);return c.s=p,r.add(c),c});r.add(s,a),gn(r,0,1),r.visible=!1;let h=new zs({L:.7,pos:se(8,-1.9,-3),turn:1.4,r:.03,top:.4});return Object.assign(h,{group:r,m:"away",T:O(90,300),hidden:!0,ph:0,trail:[]}),h.call=()=>{h.m==="away"&&(h.T=0,h.forced=!0)},h.go2=p=>{if(h.t+=p*0,h.clock=(h.clock||0)+p,h.m==="away")if(r.visible=!1,h.hidden=!0,h.clock>h.T&&i.here.eel&&(i.dark>.62||h.forced)){let T=O()<.5?-1:1,E=O(-1.5,-1.9);if(!i.room.free(T*i.edge(E,.4),rt(T*i.edge(E,.4),E),E,.9))return;h.forced=!1,h.s=T,h.pos.set(T*i.edge(E,.4),0,E),h.pos.y=rt(h.pos.x,E)+.05,h.yaw=T>0?pt:0,h.v=0,h.trail=[];for(let b=0;b<200;b++)h.trail.push(se(h.pos.x+T*b*.006,h.pos.y,E));h.way=[1.1,.5,-.1,-.7,-1.3].map(b=>se(T*b,0,E+O(-.3,.25))),h.way.push(se(-T*i.edge(E-.4,.9),0,E-.4)),h.m="go",h.clock=0,r.visible=!0,h.hidden=!1}else return;let c=h.way[0],v=rt(h.pos.x,h.pos.z);h.toward(c),h.dir.y=Ee((v+.045-h.pos.y)*5,-.4,.4);let m=ot(h.clock*.55)>.72;if(h.go=m?.06:.42,h.nose=m?-.22:0,qo(c.x-h.pos.x,c.z-h.pos.z)<.14&&(h.way.shift(),!h.way.length)){h.m="away",h.clock=0,h.T=O(400,1200);return}h.step(p);let g=0;for(;(g=h.trail[0].distanceTo(h.pos))>.006;){let T=h.trail.pop();h.trail.unshift(T.copy(h.trail[0]).lerp(h.pos,.006/g))}h.ph+=p*2*pt*(.35+1.7*h.v/.7);let f=s.pts,x=T=>{if(T<g)return gt.copy(h.pos).lerp(h.trail[0],T/g);let E=(T-g)/.006,b=xi(198,E|0);return gt.copy(h.trail[b]).lerp(h.trail[b+1],E-b)};for(let T=0;T<22;T++){let E=T/21,b=E*.7,S=x(b).clone(),w=x(b+.02);Mn.copy(S).sub(w).normalize();let R=(.006+.04*E)*Ee(.35+2.2*h.v/.7,.3,1),D=R*ot(h.ph-E*2*pt*1.35);f[T].set(S.x-Mn.z*-D,S.y,S.z+Mn.x*-D)}s.update();let _=o.attributes.position;for(let T=0;T<=60;T++){let E=T/60,b=.3+.7*E;s.curve.getPoint(b,gt);let S=s.rad(b)*(1+.75*et(E,0,.15))+.008*et(E,.85,1)*(1-et(E,.97,1)*.9),w=b>.42?S:s.rad(b)*.8;_.setXYZ(T,gt.x,gt.y+S,gt.z),_.setXYZ(61+T,gt.x,gt.y-w,gt.z)}_.needsUpdate=!0,o.computeVertexNormals(),s.curve.getPoint(.028,gt),s.curve.getPoint(0,Mn),Pi.copy(Mn).sub(gt).normalize();let y=-Pi.z,A=Pi.x;for(let T of l)T.position.set(gt.x+y*T.s*.0085,gt.y+.006,gt.z+A*T.s*.0085),T.lookAt(Mn.set(T.position.x+y*T.s,T.position.y,T.position.z+A*T.s));s.curve.getPoint(.14,gt),s.curve.getPoint(.2,Mn);for(let T of d)T.position.set(gt.x+y*T.s*.014,gt.y-.002,gt.z+A*T.s*.014),T.rotation.set(0,h.yaw+pt-T.s*(.5+.3*ot(h.clock*5+T.s)),.2,"YXZ"),T.scale.set(1,1,.8);m&&O()<p*1.5&&i.fx.silt(se(h.pos.x,v+.01,h.pos.z),1,.025)},h}function Z_(i,e){let n=ei([[.5,0,.02,.02,.03],[.44,0,.1,.1,.13],[.28,0,.15,.16,.19],[.1,0,.13,.13,.15],[0,.01,.07,.07,.06],[-.12,.01,.05,.05,.025],[-.35,.01,.03,.03,.01],[-.6,.01,.008,.008,.003]],20,4),s=new kt(.62,1,20,2),r=s.attributes.position;for(let v=0;v<r.count;v++){let m=r.getX(v),g=(.31-m)/.62,f=r.getY(v)*2*.12*rl(ot(pt*xi(1,.06+g*.94)),.7);r.setXYZ(v,.02-g*.64,.01+f,0)}s.computeVertexNormals();let o=Zn([n,s]),a=Array.from({length:9},()=>[O(),0,0,0]);Ln(o,"sd",4,a.flat());let u=o.attributes.sd;u.setUsage(as);let l=$e({vd:"attribute vec4 sd;",v:"float s=max(0.,.12-position.x);float a=.55*s*sd.y*sin(sd.z-s*7.);vec3 q=position;q.z+=a;P=(M*vec4(q,1.)).xyz;vX=sd;",f:"float n=fbm(vL*26.);float up=vUv.y;alb=mix(vec3(.075,.080,.030),vec3(.34,.31,.18),smoothstep(.55,.85,up)*step(-.05,vL.x));alb*=.7+.6*n;alb=mix(alb,vec3(.018),smoothstep(.62,.70,fbm(vL*60.))*.8);if(vL.x<-.02){tr=vec3(.20,.17,.07);}float e=length((vL.xy-vec2(.34,.065))/vec2(.035));alb=mix(alb,vec3(.30,.22,.05),smoothstep(1.1,.9,e)*step(.09,abs(vL.z)));alb=mix(alb,vec3(.004),smoothstep(.75,.6,e)*step(.09,abs(vL.z)));gl=.4;"}),d=new ci(o,l,9),h=new $t;d.frustumCulled=!1,d.layers.enable(1),e.add(d);let p=qt.b.clone().sub(qt.a),c=Array.from({length:9},(v,m)=>{let g={L:O(.055,.085),i:m,log:m<6,u:O(.14,.5),th:O(-.6,.7),yaw:O(6.28),go:0,wait:O(2,9),ph:0,amp:0,pos:se(),hidden:!1};return g.log||(g.x=O(-.6,.6),g.z=O(-1.5,-2)),g});return{list:c,step(v){c.forEach((m,g)=>{if((m.shy=(m.shy||0)-v)<0){m.shy=.3;for(let{o:_,here:y,ends:A,r:T}of i.room.all)y&&m.go<=0&&_.pos.distanceTo(m.pos)<1&&xi(A[0].distanceTo(m.pos),A[1].distanceTo(m.pos),_.pos.distanceTo(m.pos))<.13+T&&(m.wait=0,m.shy=1)}m.wait-=v,m.wait<0&&(m.go=O(.25,.7),m.wait=O(3,14)/i.act,m.yaw+=O(-1.4,1.4),m.sp=O(.5,1.6)),m.go>0&&(m.go-=v);let f=m.go>0?1:0;m.amp+=(f-m.amp)*Ge(v,.07),m.ph+=v*(6+46*m.amp);let x=m.amp*m.L*2.6*v;if(m.log){m.u=Ee(m.u+yn(m.yaw)*x/3.9,.12,.55),m.th=Ee(m.th+ot(m.yaw)*x/qt.r,-.9,1);let _=h.position.copy(qt.a).addScaledVector(p,m.u);_.y+=.1*ot(m.u*pt)-.02+yn(m.th)*qt.r*1.12+.004,_.z+=.06*ot(m.u*5)+ot(m.th)*qt.r*1.16,h.rotation.set(-m.th*0,ks(-p.z,p.x)-m.yaw*.25,.55*yn(m.yaw*.25),"YZX")}else m.x=Ee(m.x+yn(m.yaw)*x,-1.2,1.2),m.z=Ee(m.z-ot(m.yaw)*x,-2.4,-1.35),h.position.set(m.x,rt(m.x,m.z)+m.L*.16+.004,m.z),h.rotation.set(0,m.yaw,-.1);m.pos.copy(h.position),h.scale.setScalar(m.L),h.updateMatrix(),d.setMatrixAt(g,h.matrix),u.setXYZW(g,a[g][0],m.amp*.8,m.ph,0)}),d.instanceMatrix.needsUpdate=!0,u.needsUpdate=!0}}}function J_(i,e){let t=new nr,n=[[.42,0],[.36,.07],[.2,.1],[.22,.35],[.16,.72],[.05,1],[-.02,1.04],[-.08,.98],[-.06,.9],[-.13,.88],[-.11,.78],[-.17,.72],[-.15,.4],[-.12,.12],[-.38,.17],[-.44,0]];n.forEach(([p,c],v)=>v?t.lineTo(p,c):t.moveTo(p,c)),[...n].reverse().slice(1,-1).forEach(([p,c])=>t.lineTo(p,-c));let s=new Fe(new _r(t).rotateX(-pt/2),new Nt({side:At,vertexShader:"void main(){gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}",fragmentShader:"void main(){gl_FragColor=vec4(.92);}"}));s.layers.set(2),s.frustumCulled=!1,s.visible=!1,e.add(s);let r=new at,o=$e({fd:Et,f:"float r=sin(vUv.y*150.);alb=vec3(.62,.40,.045)*(.8+.3*fbm(vW*90.));N=bump(N,vW,.0006*r,1.);gl=.4;"}),a=$e({f:"alb=vec3(.012);gl=.8;"}),u=$e({fd:Et,f:"float n=fbm(vec3(vUv.x*24.,vUv.y*7.,2.));alb=vec3(.045,.028,.014)*(.6+.9*n);N=bump(N,vW,.004*n,1.);gl=.1;"}),l=[-1,1].map(p=>{let c=new at,v=new Ft(3,12,14,g=>de(.0125,.0115,g),o);v.pts[0].set(-.03,.17,0),v.pts[1].set(-.012,.08,0),v.pts[2].set(0,0,0),v.update();let m=new Ft(3,14,18,g=>de(.052,.018,g),u);return m.pts[0].set(-.11,.34,0),m.pts[1].set(-.065,.23,0),m.pts[2].set(-.026,.145,0),m.update(),c.add(v,m),c.toes=[[0,1],[.62,.92],[-.62,.92],[pt,.72]].map(([g,f])=>{let x=new Ft(4,16,10,y=>de(.0098,.0062,y),o),_=new Ft(3,10,8,y=>de(.0056,4e-4,y),a);return c.add(x,_),{a:g,l:f,t:x,c:_}}),c.position.z=p*.055,r.add(c),c});r.visible=!1,gn(r,0,1),e.add(r);let d={L:.5,pos:se(0,9,0),hidden:!0,t:0,T:O(120,240),m:"away"},h=p=>{for(let c of l)for(let{a:v,l:m,t:g,c:f}of c.toes){let x=.062*m,_=[yn(v),ot(v)],y=(T,E,b)=>T.set(_[0]*E,b,_[1]*E);y(g.pts[0],0,0),y(g.pts[1],x*.4,-.004-.006*p),y(g.pts[2],x*de(.75,.62,p),de(-.004,-.03,p)),y(g.pts[3],x*de(1,.6,p),de(-.012,-.054,p)),g.update();let A=g.pts[3];f.pts[0].copy(A),y(f.pts[1],x*de(1.18,.46,p),A.y-.016),y(f.pts[2],x*de(1.22,.26,p),A.y-de(.034,.02,p)),f.update()}};return h(0),d.call=p=>{d.m==="away"&&(d.T=0,d.want=p)},d.step=p=>{if(d.t+=p,d.m==="away"){if(i.here.eagle&&d.t>d.T&&i.dark<.6){d.m="pass",d.t=0;let c=d.a=O(-.5,.5)+(O()<.5?pt:0);s.rotation.y=c,d.strike=!i.iced&&(d.want??O()<.35)&&i.loon.hidden&&i.beaver.hidden,d.want=void 0;let v=d.strike&&[...i.perch.fish].filter(m=>!m.hidden&&Bs(m.pos.x)<1.6&&m.pos.z>-3).sort((m,g)=>g.pos.y-m.pos.y)[0];d.fish=v||null,d.c=v?se(v.pos.x,0,v.pos.z):se(O(-.6,.6),0,O(-1.7,-2.4)),d.strike&&(d.c.z=Ee(d.c.z,-1.85,-1.4)),s.visible=!0}return}if(d.m==="pass"){let c=-4.5+d.t*8;s.position.set(d.c.x+yn(d.a)*c,0,d.c.z-ot(d.a)*c),!d.scared&&!d.strike&&c>-1.2&&(d.scared=1,i.perch.scare(s.position.clone().setY(-.3),1.5),i.fry.scare(s.position.clone().setY(-.1),1.4),i.frog?.flee(),i.turtle.flee(),O()<.6&&i.loon.flee()),c>4.8&&(s.visible=!1,d.scared=0,d.strike?(d.m="gap",d.t=0,d.fish&&!d.fish.hidden&&(d.lure=d.fish)):(d.m="away",d.t=0,d.T=O(260,620)))}else if(d.m==="gap"){let c=d.lure;if(c&&!c.hidden&&(c.busy=.2,c.dir.set(d.c.x-c.pos.x,-.17-c.pos.y,d.c.z-c.pos.z).normalize(),c.go=1.6),d.t>2.4&&!(i.loon.hidden&&i.beaver.hidden&&i.room.free(d.c.x,0,d.c.z,.7))){s.visible=!1,d.m="away",d.t=0,d.T=O(120,300);return}d.t>2.4&&(d.m="grab",d.t=0,d.b=O()<.5?0:pt,c&&!c.hidden&&qo(c.pos.x-d.c.x,c.pos.z-d.c.z)<.7?(d.c.set(c.pos.x,0,c.pos.z),d.catch=c):d.catch=null,r.visible=!0,s.visible=!0)}else if(d.m==="grab"){let c=d.t/.62,v=-.3*ot(pt*Ee(c,0,1))+.1*(1-2*xi(1,Bs(c-.5)*2)),m=(c-.5)*.85,g=se(yn(d.b),0,-ot(d.b));if(r.rotation.set(0,d.b,de(.75,-.55,c),"YZX"),r.position.set(d.c.x+g.x*m,xi(.22,.2+v*1.35),d.c.z+g.z*m),h(et(c,.42,.56)),s.position.set(d.c.x+g.x*m*1.3,0,d.c.z+g.z*m*1.3),s.rotation.y=d.b,!d.hit&&c>.16&&(d.hit=1,tn(r.position.x,r.position.z,4),i.fx.bubbles(r.position.clone().setY(-.06),90,.11,.0075),i.scare(r.position,1.7),i.frog?.flee()),c>.2&&c<.8&&O()<.7&&i.fx.bubbles(r.position,5,.06,.005),d.catch&&c>.5){let f=d.catch;f.busy=.3,f.go=0,f.pos.copy(r.position).y-=.055,f.yaw=d.b,f.pitch=.1,f.amp=1.2,f.phase+=p*60}c>1.15&&(d.catch&&i.eat(d.catch),tn(r.position.x,r.position.z,3),r.visible=s.visible=!1,d.hit=d.scared=0,d.m="away",d.t=0,d.T=O(300,700))}},d}function K_(i,e){let n=Array.from({length:7},()=>({x:O(-1.4,1.2),z:O(-1.2,-2.6),a:O(6.28),v:0,w:O(3),s:O(.8,1.2),f:0})),s=new it,r=[],o=(h,p,c,v,m)=>{let g=qo(c-h,v-p),f=-(v-p)/g*m,x=(c-h)/g*m;r.push(h-f,0,p-x,c-f,0,v-x,c+f,0,v+x,h-f,0,p-x,c+f,0,v+x,h+f,0,p+x)};o(-.006,0,.006,0,.0012);for(let h of[-1,1]){o(.001,0,.01,h*.013,3e-4),o(-.002,0,-.014,h*.012,3e-4),o(.004,0,.01,h*.004,3e-4);for(let[p,c]of[[.01,.013],[-.014,.012],[.01,.004]])for(let v=0;v<6;v++){let m=v/6*2*pt,g=(v+1)/6*2*pt,f=.0022;r.push(p,0,h*c,p+yn(m)*f,0,h*c+ot(m)*f,p+yn(g)*f,0,h*c+ot(g)*f)}}s.setAttribute("position",new Ne(r,3)),s.setAttribute("normal",new Ne(r.map((h,p)=>p%3===1?-1:0),3)),s.setAttribute("uv",new Ne(new Float32Array(r.length/3*2),2));let a=new ci(s,$e({f:"if(uMir==2.){gl_FragColor=vec4(.8);return;}alb=vec3(.02,.016,.010);gl=.1;"}),7),u=new $t;a.frustumCulled=!1,a.layers.enable(2),i.add(a);let l=0,d=h=>{let p=0;for(let c of e.room.all)if(c.here&&c.o.pos.y>-.22)for(let v=1;v<c.ends.length;v++){let m=c.ends[v-1],g=c.ends[v].x-m.x,f=c.ends[v].z-m.z,x=Ee(((h.x-m.x)*g+(h.z-m.z)*f)/(g*g+f*f+1e-9),0,1),_=h.x-m.x-g*x,y=h.z-m.z-f*x,A=1-(qo(_,y)-c.r)/(.2+.4*(c.o.v||0));A>p&&(p=A,l=ks(-y,_))}return xi(p,1)};return{mesh:a,L:n,step(h){a.visible&&(n.forEach((p,c)=>{p.w-=h,p.f-=h;let v=d(p);v>0&&p.f<0&&(p.a=l+O(-.35,.35),p.v=.55+.7*v,p.f=O(.1,.22),p.w=O(.5,1.6),tn(p.x,p.z,.2)),p.w<0&&(p.w=O(.5,3.5),p.v=O(.25,.6),p.a+=O(-.9,.9),qo(p.x,p.z+1.9)>1.3&&(p.a=ks(-(-1.9-p.z),-p.x)),tn(p.x,p.z,.16)),p.v*=W_(-h*4.5),p.x+=yn(p.a)*p.v*h,p.z-=ot(p.a)*p.v*h,u.position.set(p.x,-.0015,p.z),u.rotation.y=p.a,u.scale.setScalar(p.s),u.updateMatrix(),a.setMatrixAt(c,u.matrix)}),a.instanceMatrix.needsUpdate=!0)}}}function Z0(i,e){let t=e.loon=q_(e),n=e.turtle=X_(e),s=e.frog=Y_(e),r=e.eel=$_(e),o=e.eagle=J_(e,i),a=e.beaver=$0(e),u=Z_(e,i),l=e.striders=K_(i,e);for(let d of[t,n,s,r,a])i.add(d.group);return{calls:{Loon:()=>e.here.loon&&t.call(),"Painted turtle":()=>e.here.turtle&&n.call(),Bullfrog:()=>e.here.frog&&s.call(),Eagle:()=>e.here.eagle&&o.call(!0),"Eel (night)":()=>e.here.eel&&r.call(),Beaver:()=>a.call()},bodies:()=>[t,n,r,a,a.hidden?a:a.rear],season(d){let h=e.here,p=c=>{c.m="away",c.t=0,c.hidden=!0,c.group.visible=!1};l.mesh.visible=h.striders,h.loon||(p(t),t.under=!1),h.turtle?n.m==="sleep"&&(p(n),n.T=O(8,30)):d.water<=8?n.sleep():p(n),h.frog?s.m==="sleep"&&(s.m="float",s.t=0,s.T=O(25,45),s.pos.set(s.spot[0],-.018,s.spot[1])):(s.m="sleep",s.t=0,s.v=0,s.pos.set(-.62,rt(-.62,-1.42)+.022,-1.42),s.yaw=.4),a.away(),!h.eel&&r.m!=="away"&&(r.m="away",r.clock=0)},step(d,h){t.step(d),n.step(d),s.step(d),r.go2(d),o.step(d),a.step(d),u.step(d),l.step(d)}}}var{sin:Nh,cos:Xo,max:Fh,min:Yo,hypot:J0,sqrt:BS}=Math,K0=2.4,j_={loon:i=>i.under?[-.3,.56,.085]:[-.3,.36,.1],beaver:()=>[-.76,.37,.125],turtle:()=>[-.08,.09,.06],frog:()=>[-.12,.045,.034],bass:i=>[-.42*i.L,.42*i.L,.115*i.L],sunfish:i=>[-.4*i.L,.4*i.L,.18*i.L]},Uh={beaver:9,loon:6,bass:4,turtle:2.5,eel:2.5,sunfish:1.5,frog:1},Q_={beaver:.6,loon:.95,turtle:.14,frog:.1,eel:.14,sunfish:.1},eb=i=>i.kind==="bass"?.05+.55*i.o.L:Q_[i.kind],tb=(i,e)=>i.kind==="loon"?e.kind==="beaver"?2.2:.28:i.kind==="beaver"?e.kind==="loon"?1.7:.25:eb(e),nb=(i,e)=>{let t=e.o,n=i.L<.1;return e.kind==="bass"?t.guards&&i.near?.06+.12*t.v:((n?.09:.13)+.26*t.L+.32*Yo(1.2,t.v))*(t.m==="stalk"?.55:1):{loon:n?.55:.95,beaver:n?.42:.6,turtle:.13+.12*t.v,frog:.11+.14*t.v,eel:.12,sunfish:.1}[e.kind]};function ib(i,e,t,n,s,r,o){let a=e.x-i.x,u=e.y-i.y,l=e.z-i.z,d=n.x-t.x,h=n.y-t.y,p=n.z-t.z,c=i.x-t.x-s.x*r,v=i.y-t.y-s.y*r,m=i.z-t.z-s.z*r,g=a*a+u*u+l*l,f=d*d+h*h+p*p,x=d*c+h*v+p*m,_=a*c+u*v+l*m,y=a*d+u*h+l*p,A=g*f-y*y,T=A>1e-9?Ee((y*x-_*f)/A,0,1):.5,E=(y*T+x)/f;return E<0?(E=0,T=Ee(-_/g,0,1)):E>1&&(E=1,T=Ee((y-_)/g,0,1)),o.set(c+a*T-d*E,v+u*T-h*E,m+l*T-p*E),o.length()}function j0(){let i=[],e=se(),t=se(),n=se(),s=se(),r=[],o=(h,p)=>{let c=p==="eel"?3:1;h.heed=se(),i.push(h.body={o:h,kind:p,i:i.length,here:!1,ends:Array.from({length:c+1},()=>se()),r:.02,h:se(1,0,0),vel:se(),sum:se()}),r.push([])},a=(h,p,c,v)=>{let m=99;for(let g=1;g<h.ends.length;g++)for(let f=1;f<p.ends.length;f++){let x=ib(h.ends[g-1],h.ends[g],p.ends[f-1],p.ends[f],s,c,t);x<m&&(m=x,v.copy(t))}return m-h.r-p.r},u=h=>h.o.pos.y>-.1;function l(h,p,c,v,m,g){let f=h.o,x=tb(h,p);if(v>=x||f.prey===p.o||f.foe===p.o&&f.m==="charge")return;f.dir&&h.kind!=="eel"&&p.o.v>.5&&v<.15&&m<.7&&!(f.alarm>0)&&Uh[p.kind]>Uh[h.kind]&&f.flee(p.o.pos,.6),n.copy(c).multiplyScalar(g);let _=Ee(1-v/x,0,1.2)*(1-.5*m/K0);if(f.v>.04){let A=n.dot(h.h);A<0&&n.addScaledVector(h.h,-.8*A),n.length()<.3&&n.add(t.set(-h.h.z,0,h.h.x).multiplyScalar(.5))}u(h)&&(n.y=0);let y=n.length();y>1e-4&&h.sum.addScaledVector(n,_/y)}let d={all:i,add:o,gap:(h,p)=>h.body.here&&p.body.here?r[Yo(h.body.i,p.body.i)][Fh(h.body.i,p.body.i)]??99:99,free:(h,p,c,v,m)=>i.every(g=>!g.here||g.o===m||J0(g.o.pos.x-h,g.o.pos.y-p,g.o.pos.z-c)>v),who(h,p,c){let v=null,m=c;for(let g of i)if(g.here&&g.o!==h&&p.includes(g.kind)){let f=d.gap(h,g.o);f<m&&(m=f,v=g.o)}return v},steer(h,p,c,v=1.9,m=0){let g=t.copy(h.heed).multiplyScalar(v);if(m&&g.addScaledVector(jn(n.copy(h.pos).addScaledVector(h.body.h,m),.2,e,-9),5),g.lengthSq()<.01)return[p,c];let f=Xo(p)*Xo(c)+g.x,x=Nh(c)+g.y,_=-Nh(p)*Xo(c)+g.z;return[Math.atan2(-_,f),u(h.body)?c:Ee(Math.atan2(x,J0(f,_)),-1.1,.9)]},step(h){for(let p of i){let c=p.o;if(p.here=!c.hidden&&c.m!=="away"&&c.m!=="out",p.sum.set(0,0,0),!p.here){c.heed.set(0,0,0);continue}if(p.h.set(Xo(c.yaw)*Xo(c.pitch),Nh(c.pitch),-Nh(c.yaw)*Xo(c.pitch)),p.vel.copy(p.h).multiplyScalar(c.v||0),p.kind==="eel"){for(let v=0;v<4;v++)p.ends[v].copy(c.trail[v*38]||c.pos);p.r=.02}else{let[v,m,g]=j_[p.kind](c);p.ends[0].copy(c.pos).addScaledVector(p.h,v),p.ends[1].copy(c.pos).addScaledVector(p.h,m),p.r=g}}for(let p=0;p<i.length;p++)for(let c=p+1;c<i.length;c++){let v=i[p],m=i[c];if(r[p][c]=99,!v.here||!m.here)continue;let g=m.o.pos.x-v.o.pos.x,f=m.o.pos.y-v.o.pos.y,x=m.o.pos.z-v.o.pos.z;if(g*g+f*f+x*x>25)continue;s.copy(m.vel).sub(v.vel);let _=s.lengthSq(),y=_>1e-4?Ee(-(g*s.x+f*s.y+x*s.z)/_,0,K0):0,A=r[p][c]=a(v,m,0,e);if(A<0){let E=e.length()||1,b=v.o.still?99:Uh[v.kind],S=m.o.still?99:Uh[m.kind],w=-A*Yo(1,h*9)/E;v.o.m!=="hooked"&&v.o.pos.addScaledVector(e,w*S/(b+S)),m.o.m!=="hooked"&&m.o.pos.addScaledVector(e,-w*b/(b+S))}let T=y>.05?a(v,m,y,e):A;e.normalize(),l(v,m,e,T,y,1),l(m,v,e,T,y,-1)}for(let p of i)p.here&&p.o.heed.lerp(p.sum.clampLength(0,1.4),Ge(h,.14))},around:(h,p)=>i.filter(c=>c.here&&c.o.pos.distanceTo(h)<p+(c.kind==="beaver"||c.kind==="loon"?.8:.3)),part(h,p,c){let v=0;for(let m of p){let g=m.o;if(g.prey===h&&g.m!=="stalk")continue;let f=99;for(let T=1;T<m.ends.length;T++){let E=m.ends[T-1],b=m.ends[T],S=b.x-E.x,w=b.y-E.y,R=b.z-E.z,D=Ee(((h.pos.x-E.x)*S+(h.pos.y-E.y)*w+(h.pos.z-E.z)*R)/(S*S+w*w+R*R),0,1);t.set(h.pos.x-E.x-S*D,h.pos.y-E.y-w*D,h.pos.z-E.z-R*D);let B=t.length();B<f&&(f=B,e.copy(t))}e.divideScalar(Fh(f,.001));let x=f-m.r-h.L*.13,_=nb(h,m);if(x>_)continue;x<0&&h.pos.addScaledVector(e,Yo(1.6*c,-x*Yo(1,c*24)));let y=1-Fh(0,x)/_,A=e.dot(m.h);A>0&&e.addScaledVector(m.h,-.7*A).normalize(),h.dir.addScaledVector(e,2.8*y),v=Fh(v,y*(.5+Yo(1.4,g.v)*1.6)),g.v>.8&&x<_*.75&&!(h.alarm>0)&&h.flee(t.copy(h.pos).sub(e),.6)}return v}};return d}var{sin:zh,cos:kh,PI:sb,hypot:Q0,max:rb,min:KS,tan:ob,abs:em}=Math,Vr=class{constructor(e,t,n,s=1,r=t,o=.3){let a=F0(t,s),u=O0(e,r,a);u.body.uniforms.uLen.value=o,this.n=n,this.A=[4,4,4].map(l=>new Yn(new Float32Array(n*l),l).setUsage(as)),this.group=new at,this.meshes=[a.body,a.fins].map((l,d)=>{["iA","iB","iC"].forEach((p,c)=>l.setAttribute(p,this.A[c]));let h=new ci(l,d?u.fins:u.body,n);return h.frustumCulled=!1,h.renderOrder=d?5:0,h.layers.enable(1),d?h.instanceMatrix=this.im:this.im=h.instanceMatrix,this.group.add(h),h}),this.im.setUsage(as),this.mats=u}set(e,t,n,s,r){this.meshes[0].setMatrixAt(e,t),this.A[0].setXYZW(e,...n),this.A[1].setXYZW(e,...s),this.A[2].setXYZW(e,...r)}flush(){this.im.needsUpdate=!0;for(let e of this.A)e.needsUpdate=!0}};function ab(i,e,t,n){let s=new Vr(e,n==="fry"?"bass":n,1,1,n),r=new $t,o=+(t.get("len")||.5);return s.mats.body.uniforms.uLen.value=o,i.add(s.group),{season(){},weather(){},names:[],here:()=>!0,call(){},step(a,u){r.position.set(+(t.get("x")||0),+(t.get("y")||-1),+(t.get("z")||-.62)),r.rotation.set(0,+(t.get("yaw")||0),0),r.scale.setScalar(o),r.updateMatrix(),s.set(0,r.matrix,[u*4,+(t.get("amp")||.3),+(t.get("bend")||0),0],[+(t.get("jaw")||0),+(t.get("gill")||0),u*6,+(t.get("fin")||1)],[.3,.8,+(t.get("pec")||.7),.5]),s.flush()}}}function tm(i,e,t,n){if(t.get("model")&&!t.get("model").startsWith("_"))return ab(i,n,t,t.get("model"));let s=new Rh;i.add(s);let r=[new Or(.47,0),null,new Or(.23,2)],o={bass:r,fx:s,dark:0,act:1,gloom:0,iced:!1,here:{},t:0,edge:(b,S=.5)=>em(b)*ob(e.fov*sb/360)*e.aspect+S};o.perch=new tl(16,b=>new zs({L:O(.165,.235),pos:se(-4.5+O(-.4,.4),-1.1+O(-.2,.2),-3.2+O(-.4,.4)),glide:!0,turn:2.4,tau:.18,breath:1.4,stride:.68,tone:.3+.5*O()}),{sep:1.05,spread:.55,speed:1.35,feed:.035,align:1.1,brain:q0(()=>{let b=O()<.5?1:-1,S=O()<.45?-1.9:-2.7,w=o.perch.depth||0;return o.close&&o.act<.4&&O()<.7?[[b*-o.edge(-2.7,.5),-1.2,-2.7],[b*-.8,O(-1,-.75),-1.8],[b*.4,O(-.8,-.5),O(-1.5,-1.2)],[b*o.edge(-2.2,.9),-1,-2.2],[b*o.edge(-4,.8),-1.4,-4.4]]:[[b*-o.edge(-3.4,.4),-1,-3.4],[b*-.9,O(-1.35,-.8),S-.3],[b*.6,O(-1.3,-.7),S],...O()<.4?[[b*1.1,-1.1,-3.4],[b*-.5,-1.3,-3.2],[b*.8,-.9,-2.6]]:[],[b*o.edge(-3,.9),-1.1,-3.2],...O()<.35?[[b*o.edge(-4.2,.8),-1.4,-4.6]]:[]].map(([R,D,B])=>[R,D+w,B])})});let a=[[[-1,-.5,-1.95],[-1.45,-.38,-2.3],[-.65,-.62,-1.7],[-1.9,-.6,-2.6],[-.3,-.45,-2.1]],[[1.5,-.55,-2.9],[1.05,-.75,-2.3],[.4,-.45,-2.4],[1.9,-.5,-2.6]],[[-.45,-1.25,-1.6],[-1.05,-1.15,-2.1],[.3,-1.38,-1.7],[-3.1,-1.25,-2.7],[-.2,-1.05,-2.3]]],u=[[[-.35,-1.74,-2.5],[-.6,-1.76,-2.3]],[[.95,-1.7,-2.55],[1.15,-1.66,-2.7]]],l=a.map((b,S)=>new tl([42,36,90][S],()=>Object.assign(new zs({L:S<2?O(.03,.046):O(.022,.03),pos:se(...b[0]).add(se(O(-.2,.2),O(-.1,.1),O(-.2,.2))),turn:5,tau:.09,breath:2.4,stride:.7,accel:.15,glide:!0,top:.03}),{near:!0}),{sep:S<2?1:.85,spread:S<2?.24:.17,speed:S<2?1.6:2.6,feed:.12,align:S<2?.8:.3,brain(w,R,D){(!D.next||D.t>D.next)&&(D.next=D.t+(S<2?O(12,34):O(28,60)),D.to=se(...kr(D.deep&&S<2?u[S]:b))),D.goal.lerp(h.copy(D.to).add(se(.12*zh(D.t*.4),.05*zh(D.t*.3),.1*kh(D.t*.35))),1-Math.exp(-w*(D.panic>.3?2:S<2?.22:.1)))}})),d=o.brood=l[2];o.young=l,r[1]=o.father=new Ih(.36,1,d),o.fry={fish:l.flatMap(b=>b.fish),scare:(b,S)=>l.forEach(w=>w.scare(b,S)),step:(b,S)=>l.forEach(w=>w.step(b,S))};let h=se();o.sunfish=new Dh(.155);let p=[[new Vr(n,"bass",3,1,"bass",.4),r],[new Vr(n,"wperch",16,.75,"wperch",.2),o.perch.fish],[new Vr(n,"bass",168,.32,"fry",.04),o.fry.fish],[new Vr(n,"sunfish",1,1,"sunfish",.16),[o.sunfish]]];p.forEach(([b])=>i.add(b.group)),o.prey=(b,S,w=b.L*.34)=>{let R,D=S,B=b.heading(se());for(let U of[...o.fry.fish,...o.perch.fish,...o.extra||[]]){if(U.hidden||U.L>w)continue;let G=U.pos.distanceTo(b.pos);G<D&&h.copy(U.pos).sub(b.pos).dot(B)>G*.1&&(D=G,R=U)}return R},o.eat=b=>{b.hidden=!0,b.gone=O(60,140),b.eaten?.()},o.scare=(b,S,w)=>{if(o.fry.scare(b,S),(!w||w.L>.3)&&o.perch.scare(b,S),!w)for(let R of[...r,o.sunfish])R.pos.distanceTo(b)<S*.75&&R.flee(b,.7)},o.room=j0();let c=Z0(i,o,t);for(let b of r)o.room.add(b,"bass");o.room.add(o.sunfish,"sunfish");for(let b of["loon","beaver","turtle","frog","eel"])o.room.add(o[b],b);let v=[...r],m=()=>p.flatMap(b=>b[1]),g=new wr,f=new De(9,9),x={x:0,y:0,t:0,v:0};addEventListener("pointermove",b=>{let S=performance.now(),w=Q0(b.clientX-x.x,b.clientY-x.y)/rb(8,S-x.t);x.v=x.v*.6+w*.4,Object.assign(x,{x:b.clientX,y:b.clientY,t:S}),f.set(b.clientX/innerWidth*2-1,1-b.clientY/innerHeight*2)}),addEventListener("pointerdown",b=>{b.pointerType==="touch"&&Object.assign(x,{x:b.clientX,y:b.clientY,t:performance.now(),v:0})});let _=()=>{if(o.noTouch)return;if(x.v<.9||performance.now()-x.t>120){x.v*=.9;return}g.setFromCamera(f,e);let b=se();for(let S of m()){if(S.hidden)continue;g.ray.closestPointToPoint(S.pos,b);let w=b.distanceTo(S.pos),R=b.distanceTo(e.position);w<.1+S.L*.55&&R<3.6&&S.flee(b,.55)}o.beaver.hidden||(g.ray.closestPointToPoint(o.beaver.pos,b),b.distanceTo(o.beaver.pos)<.3&&o.beaver.startle())},y={"Largemouth bass":()=>{let b=r[0];b.way=[se(-.7,-1,-1.7),se(.5,-1.15,-1.45)],b.pace=.7,b.spot=b.spot,b.mood("move"),b.way.push(se(b.spot[0],b.spot[1],b.spot[2]))},"White perch":()=>{let b=o.perch,S=b.at.x<0?-1:1;if(Q0(b.at.x,b.at.z)>3.6){let w=se(S*o.edge(-3,.5),-1.1,-3);b.fish.forEach(R=>R.pos.add(h.copy(w).sub(b.at))),b.goal.copy(w),b.at.copy(w)}b.way=[se(S*.9,-1.05,-2.3),se(-S*.5,-.95,-1.95),se(-S*o.edge(-3,1.2),-1.1,-3.2)]},Pumpkinseed:()=>{o.here.sunfish&&o.sunfish.call()},"Father bass":()=>{if(o.here.nest){let R=o.father;R.pos.distanceTo(d.at)>2.5&&R.settle(o),R.rest=-1,R.calm=0;return}if(!o.here.brood)return;let b=d,S=b.at.x<0?-1:1,w=o.edge(-2,.15);if(em(b.at.x)>w){let R=se(S*w,-1.2,-2.1).sub(b.at);b.fish.forEach(D=>D.pos.add(R)),b.at.add(R),b.goal.copy(b.at),o.father.pos.add(R)}b.to=se(-.25,-1.15,-1.45),b.next=b.t+45},"Bass hunts":()=>{if(!o.here.hunt)return;let b=r[0];b.hunger=1.3;let S=o.fry.fish.filter(w=>!w.hidden).sort((w,R)=>w.pos.distanceTo(b.pos)-R.pos.distanceTo(b.pos))[0];S&&(b.prey=S,b.mood("stalk",14))},...c.calls},A=b=>{let S=b.doy,w=(B,U)=>S>=B&&S<=U,R=Ee((b.water-2)/16,.16,1),D={};return D.loon=w(102,305)&&!b.iced,D.turtle=w(92,296)&&b.water>8,D.frog=w(116,288)&&b.water>9.5,D.striders=w(110,300)&&!b.iced,D.sunfish=b.water>14,D.eel=b.water>7,D.nest=w(136,164),D.brood=w(165,197),D.father=D.nest||D.brood,D.hunt=R>.3,D.eagle=!b.iced||b.snow<.7,{d:S,on:w,act:R,h:D,key:JSON.stringify([D,b.iced,R<.4,w(165,262),w(263,318)])}},T={Pumpkinseed:"sunfish","Father bass":"father","Bass hunts":"hunt",Loon:"loon","Painted turtle":"turtle",Bullfrog:"frog",Eagle:"eagle","Eel (night)":"eel"},E=Te.uOcc.value;return{W:o,calls:y,names:Object.keys(y),call:b=>y[b]?.(),here:b=>o.here[T[b]]!==!1,weather(b){o.dark=b.dark,o.gloom=Ee(b.cloud*.6+b.rain*.6,0,1)*(1-o.dark),o.rain=b.rain},jumps:b=>A(b).key!==o.key,season(b,S){let{d:w,on:R,act:D,h:B,key:U}=A(b),G=Object.assign(o.here,B);if(o.iced=b.iced,o.autumn=R(258,334),o.leafy=R(135,300),o.act=D,S&&U===o.key)return;o.key=U;let k=[-.42,-2.62];Te.uNest.value.set(...k,G.nest?1:0),o.father.family=G.nest?"nest":G.brood?"brood":null,d.off=!G.brood,G.nest?d.at.set(k[0],rt(...k)+.13,k[1]):G.brood&&(d.goal.set(-.45,-1.25,-1.6),d.at.copy(d.goal),d.next=0);let Y=d.at.clone(),V=R(165,262)?1:R(263,318)?.5:w>318||w<100?.22:.14,$=o.act<.4;l.forEach((ee,K)=>{ee.off=K===2&&!G.brood,ee.deep=$,ee.next=0,ee.fish.forEach((oe,L)=>{oe.L0??(oe.L0=oe.L),oe.L=oe.L0*(K<2?b.growth:1),oe.r=oe.L*.16,oe.out=ee.off||K<2&&L>=Math.ceil(ee.fish.length*V),oe.hidden=oe.out,oe.gone=0,oe.alarm=0;let le=K<2&&$?u[K][0]:a[K][0];oe.pos.set(le[0]+O(-.2,.2),le[1]+O(-.08,.08),le[2]+O(-.2,.2))});let te=K<2&&$?u[K][0]:a[K][0];K<2&&(ee.goal.set(...te),ee.at.copy(ee.goal))}),d.at.copy(Y),d.goal.copy(Y),o.perch.depth=$?-.42:0,o.perch.way=[];for(let ee of r)ee.settle(o);c.season(b)},freeCam(b){if(t.has("follow")){let U={...o,bass:r[0],perch:o.perch.fish[0],fry:o.fry.fish[0]}[t.get("follow")],G=+(t.get("d")||.8),k=+(t.get("a")||1.57)+(t.has("rel")?U.yaw:0),Y=+(t.get("e")||-.2);b.position.set(U.pos.x+G*kh(k)*kh(Y),U.pos.y+G*zh(Y),U.pos.z+G*zh(k)*kh(Y)),b.lookAt(U.pos),b.updateMatrixWorld();return}let[S,w,R,D,B]=t.get("free").split(",").map(Number);b.position.set(S,w,R),b.rotation.set(B||0,D||0,0,"YXZ"),b.updateMatrixWorld()},step(b,S){o.t=S,_(),o.room.step(b);for(let R of v)R.think(b,o),R.step(b);if(o.sunfish.think(b,o),o.sunfish.step(b),o.rain>.25&&!o.iced&&O()<o.rain*b*45){let R=-.7-2.6*O(),D=O(-1,1)*o.edge(R,0);s.add(se(D,-.02-.03*O(),R),se(0,-.16,0),O(6e-4,.0019),5,0)}o.perch.step(b,o),o.fry.step(b,o),c.step(b,S),s.step(b);for(let R of r)!R.brood&&R.v/R.L>1.6&&o.fry.scare(R.pos,R.L*.9);for(let[R,D]of p)D.forEach((B,U)=>B.write(R,U)),R.flush();let w=[...v,...c.bodies()];for(let R=0;R<10;R++){let D=w[R];D&&!D.hidden?E[R].set(D.pos.x,D.pos.y,D.pos.z,D.L*.3):E[R].set(0,50,0,.1)}}}}var qe=(i,e={},...t)=>{let n=Object.assign(document.createElement(i),e);return n.append(...t),n},ol=i=>{let e=Math.round(i*60)%1440,t=Math.floor(e/60);return`${t%12||12}:${String(e%60).padStart(2,"0")} ${t<12?"am":"pm"}`},im=(i,e,t,n)=>{let s=e.map(([a,u])=>qe("button",{type:"button",textContent:u,onclick:()=>{n(a),r()}})),r=()=>s.forEach((a,u)=>a.setAttribute("aria-pressed",e[u][0]===t()));r();let o=qe("div",{className:"set picks",role:"group",ariaLabel:i},qe("span",{textContent:i}),...s);return o.mark=r,o},nm=(i,e,t,n)=>{let s=qe("select",{onchange:()=>{n(s.value),s.blur()}},...Object.entries(e).map(([o,a])=>qe("option",{value:o,textContent:a.name||a})));s.value=t();let r=qe("label",{className:"pick"},i,s);return r.show=()=>(s.value=t(),s.options[0].textContent=un()?`${i}: now`:"Now",s),r};function Oh(i,e){let t={now:"Now"},n=nm("Season",{...t,...Dr},()=>i.season,l=>{e("season",l),a()}),s=nm("Weather",{...t,...cs},()=>i.weather,l=>{e("weather",l),a()}),r=qe("output"),o=qe("input",{type:"range",min:0,max:24,step:.05,oninput:()=>{e("hour",+o.value),a()},onchange:()=>o.blur()}),a=()=>{n.show();for(let l of s.show().options)l.disabled=l.value!=="now"&&!i.allowed(l.value);document.activeElement!==o&&(o.value=i.h),r.textContent=i.hour==="now"?"Now":ol(i.h),u.disabled=i.season==="now"&&i.weather==="now"&&i.hour==="now"},u=qe("button",{type:"button",className:"now",textContent:"Everything now",onclick:()=>{e("hour","now"),e("weather","now"),i.season!=="now"&&e("season","now"),a(),u.blur()}});return a(),setInterval(a,1500),[n,s,qe("label",{className:"time"},"Time",o,r),u]}function sm(i,e=n=>i.call(n),t=()=>!0){let n=i.names.filter(r=>!/night|hunts/i.test(r)).map(r=>qe("button",{type:"button",textContent:r,onclick:o=>{e(r),o.target.blur(),ms()}})),s=()=>n.forEach(r=>{r.disabled=!i.here(r.textContent)||!t(r.textContent),r.title=r.disabled?"Not here at this time":""});return s(),setInterval(s,700),[qe("div",{className:"calls"},...n)]}function rm(){let i=qe("p",{id:"words"});document.body.append(i);let e=0,t=(n,s=5)=>{n&&(i.textContent=n),i.className=n?"on":"",e=s};return t.step=n=>{e>0&&(e-=n)<=0&&(i.className="")},t}var om=matchMedia("(max-width: 760px), (max-height: 480px)"),Xf=matchMedia("(pointer: coarse)"),Gr=()=>Xf.matches,un=()=>Xf.matches||om.matches,am=()=>{},qf=()=>{},Yf=()=>qf(),ms=()=>am();function Bh(i,e=!1){let t=qe("button",{id:"show",type:"button"}),n=document.querySelector("canvas"),s,r=()=>{t.className="",clearTimeout(s),s=setTimeout(()=>{t.className=e?"":"rest"},6e3)},o=l=>{e=l,i.classList.toggle("shut",!l),t.textContent=l?"Hide controls":"Show controls",t.setAttribute("aria-expanded",l),r()},a=()=>{let l=un();document.documentElement.classList.toggle("phone",l),l&&(i.classList.remove("off"),document.body.style.cursor="")};t.setAttribute("aria-controls","ui"),t.onclick=()=>o(!e),document.body.append(t);let u=e;o(!1),qf=()=>{qf=()=>{},u&&un()&&innerHeight>innerWidth&&o(!0)},n.addEventListener("pointerdown",()=>{un()&&o(!1)}),addEventListener("pointerdown",r),addEventListener("keydown",l=>{l.key==="Escape"&&un()&&o(!1)}),am=()=>{un()&&o(!1)},om.addEventListener("change",a),Xf.addEventListener("change",a),a()}var{min:hm,max:al,sqrt:lm,round:lb}=Math,cm=(i,e,t)=>al(e,hm(t,i)),cb=.66,$f=.5;function um({gl:i,draw:e,size:t}){let n=i.getContext(),s=new Uint8Array(4),r={rate:60,every:1,iv:16.7,scale:1,top:1,picks:[]},o=()=>{i.setRenderTarget(null),n.readPixels(0,0,1,1,n.RGBA,n.UNSIGNED_BYTE,s)},a=x=>{o();let _=performance.now();for(let y=0;y<x;y++)e();return o(),(performance.now()-_)/x},u=x=>t(r.scale=x,r.top),l=()=>{r.every=al(1,lb(1e3/r.iv/r.rate))},d=0,h=0,p=0,c=0,v=0,m=!1,g=()=>{r.top=hm(devicePixelRatio||1,2,lm(26e5/(innerWidth*innerHeight))),u(r.top),a(1);let x=a(3),_=0;if(x>250)r.rate=20,u(r.top*$f);else{u(r.top*.6),a(1),_=a(3);let y=al(.001,(x-_)/(r.top*r.top*.64)),A=al(0,x-y*r.top*r.top),T=E=>lm(al(0,cb*1e3/E-A)/y)/r.top;r.rate=T(60)>=.62?60:T(30)>=$f?30:20,u(r.top*cm(T(r.rate),$f,1))}r.picks.push([+x.toFixed(1),+_.toFixed(1),+r.scale.toFixed(2),r.rate]),r.picks.length>6&&r.picks.shift(),l(),e(),v=performance.now(),h=p=c=0},f=()=>new Promise(x=>{let _=[],y=0,A=T=>{y&&_.push(T-y),y=T,_.length<13?requestAnimationFrame(A):(_.sort((E,b)=>E-b),r.iv=cm(_[6],3,50),l(),x())};requestAnimationFrame(A)});return{P:r,async start(){g(),await f()},skip:()=>++d%r.every,seen(x,_){if(x>400){h=p=0;return}if(h+=x,p++,h<3e3)return;let y=h/p,A=r.every*r.iv;h=p=0,c=y>A*1.35?c+1:0,y<A*.7?(r.iv=y/r.every,l()):c>1&&_-v>2e4?a(2)>A*.8?g():(r.iv=y/r.every,l(),c=0,v=_):!m&&_-v>2e4&&(r.rate<60||r.scale<r.top*.9)&&(m=!0,g())}}}var fm=[["pond","Underwater","./"],["line","Waterline","line.html"],["days","Any day since 1940","days.html"],["fishing","Fishing","fishing.html"],["ice","Ice fishing","fishing.html?season=winter&hour=12&weather=sun"]];function Vh(i,e="pond"){let t=fm.map(([,r])=>qe("a",{textContent:r})),n=r=>r==="pond"||r==="line",s=()=>{let r=e==="fishing"&&i.env?.iced?"ice":e,o=new URLSearchParams;if(n(e))for(let a of["season","weather","hour"])i[a]!=="now"&&o.set(a,a==="hour"?(+i.hour).toFixed(2):i[a]);fm.forEach(([a,,u],l)=>{t[l].href=n(a)&&String(o)?u+"?"+o:u,a===r?t[l].setAttribute("aria-current","page"):t[l].removeAttribute("aria-current")})};return s(),setInterval(s,400),qe("nav",{className:"views",ariaLabel:"View"},...t)}var dm=i=>Math.round(i*9/5+32)+"\xA0\xB0F",hb=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],pm=i=>{let e=Math.round(i*60)%1440,t=Math.floor(e/60);return`${t%12||12}:${String(e%60).padStart(2,"0")} ${t<12?"am":"pm"}`};function Zf(i){let e=Ns(),t=i.live,n=i.season==="now"&&i.weather==="now"&&i.hour==="now",s=i.env,r=s.iced?`ice ${Math.max(1,Math.round(s.ice*39.4))} in`:`water ${dm(s.water)}`;return[n?"Now at Lily Pond":i.season==="now"?"Lily Pond":Dr[i.season].name,`${i.season==="now"?`${hb[e.month-1]} ${e.day}, `:""}${pm(i.h)}`,i.weather!=="now"?cs[i.weather].name.toLowerCase():t?`${t.name}${i.season==="now"?", "+dm(t.air):""}`:i.failed?"no weather data, typical weather":"weather loads",r].join(" \xB7 ")}var Jf=()=>Object.assign(document.createElement("a"),{className:"credit",href:"https://open-meteo.com/",target:"_blank",rel:"noreferrer",textContent:"Weather data: Open-Meteo"});function mm({world:i,life:e,change:t}){let n=document.getElementById("ui");if(!e.names.length)return;let s=(f,x={},..._)=>{let y=Object.assign(document.createElement(f),x);return y.append(..._),y},r=s("output",{id:"status"}),o=(f,x)=>{let _=s("select",{onchange:()=>t(f,_.value)},s("option",{value:"now",textContent:"Now"}),...Object.entries(x).map(([y,{name:A}])=>s("option",{value:y,textContent:A})));return _},a=o("season",Dr),u=o("weather",cs),l=s("output"),d=s("input",{type:"range",min:0,max:24,step:.05,oninput:()=>{t("hour",+d.value),c()}}),h=s("button",{type:"button",className:"now",textContent:"Everything now",onclick:()=>{t("hour","now"),t("weather","now"),i.season!=="now"&&t("season","now")}}),p=e.names.map(f=>s("button",{type:"button",textContent:f,onclick:()=>{e.call(f),ms()}}));n.append(Vh(i),r,s("div",{className:"row"},s("label",{className:"pick"},"Season",a),s("label",{className:"pick"},"Weather",u),s("label",{className:"time"},"Time",d,l),h),s("div",{className:"row"},s("div",{className:"calls"},...p),s("span",{className:"key",textContent:"H hides this bar"})));function c(){let f=i.season==="now"&&i.weather==="now"&&i.hour==="now";a.value=i.season,u.value=i.weather,a.options[0].textContent=un()?"Season: now":"Now",u.options[0].textContent=un()?"Weather: now":"Now",(document.activeElement!==d||i.hour==="now")&&(d.value=i.h),l.textContent=i.hour==="now"?"Now":pm(i.h),h.disabled=f;for(let x of u.options)x.disabled=x.value!=="now"&&!i.allowed(x.value);p.forEach((x,_)=>{x.disabled=!e.here(e.names[_]),x.title=x.disabled?"Not here in this season":"",x.ariaLabel=e.names[_]}),r.textContent=Zf(i)}i.onChange=c,c(),setInterval(c,5e3),n.append(Jf());let v,m=!1,g=()=>{m||un()||(n.classList.remove("off"),document.body.style.cursor="",clearTimeout(v),v=setTimeout(()=>{un()||(!n.matches(":hover")&&!n.contains(document.activeElement)?(n.classList.add("off"),document.body.style.cursor="none"):g())},5e3))};addEventListener("pointermove",g),addEventListener("keydown",f=>{f.key.toLowerCase()==="h"&&!f.metaKey&&!f.ctrlKey&&!un()&&(m=!m,n.classList.toggle("off",m)),g()}),n.addEventListener("click",f=>{f.target.tagName==="BUTTON"&&f.target.blur()});for(let f of[a,u,d])f.addEventListener("change",()=>f.blur());Bh(n),g()}var{sin:yt,cos:Jo,PI:Jt,hypot:gm,max:Ot,min:_n,exp:vm,abs:gs,sqrt:Gh,atan2:gT,asin:vT,round:ym,floor:ub,log10:fb,pow:ll}=Math,rn=-1.42,Yi=-.12,cl=.127,Li={worm:{name:"Soft worm",L:.15,sink:.16,vmax:1.5,tau:.11,soft:.16,hint:"The soft worm sinks slowly. Lift it a little, then let it sink. Bass often take it while it sinks.",next:"Lift the worm a little, then let it sink."},plug:{name:"Minnow plug",L:.09,sink:.02,vmax:.85,tau:.16,soft:.42,swims:!0,hint:"The minnow plug swims like a small fish. Keep it moving at an even speed.",next:"Keep the lure swimming."},popper:{name:"Popper",L:.062,sink:0,vmax:1.7,tau:.07,soft:.16,hint:"The popper floats. Give it a short pull, then wait until the rings are gone. Best in the evening.",next:"Give the popper a short pull, then wait."},jig:{name:"Ice jig",L:.046,sink:.42,vmax:1.3,tau:.07,soft:.16,hint:"Lift the jig a little, then let it sink. Fish are slow in cold water.",next:"Lift the jig a little, then let it sink."}},Kf=(i,e=44,t=20,n=1,s=0)=>{let r=[],o=[],a=[],u=t+1;for(let d=0;d<=e;d++)for(let h=0;h<=t;h++){let p=d/e,c=h/t*2*Jt,v=i(p);if(r.push(p-.5,v*Jo(c),v*yt(c)*n),o.push(h/t,p),d<e&&h<t){let m=d*u+h;a.push(m,m+u,m+1,m+1,m+u,m+u+1)}}if(s){let d=i(1),h=r.length/3;for(let p=0;p<=5;p++)for(let c=0;c<=t;c++){let v=1-p/5,m=c/t*2*Jt;if(r.push(.5-s*(1-v*v),d*v*Jo(m),d*v*yt(m)*n),o.push(c/t,2),p<5&&c<t){let g=h+p*u+c;a.push(g,g+u,g+1,g+1,g+u,g+u+1)}}}let l=new it;return l.setAttribute("position",new Ne(r,3)),l.setAttribute("uv",new Ne(o,2)),l.setIndex(a),l.computeVertexNormals(),l},$o=(i,e)=>Zn(Array.from({length:i},(t,n)=>{let s=new Oa(new ns([[0,.002],[0,-.012],[6e-4,-.0175],[.004,-.0208],[.008,-.0185],[.0092,-.0125]].map(([r,o])=>se(r*e,o*e,0))),22,55e-5*e,6);return s.rotateY(n/i*2*Jt+.5),s})),Zo=()=>$e({bulk:!0,f:"alb=vec3(.045,.042,.038);gl=.95;sil=.35;"});function db(i){let e={},t=n=>{let s=new at;return s.visible=!1,i.add(s),e[n]=s};{let n=t("worm"),s=r=>.0046*_n(1,Gh(r*9)*.8+.15,Gh((1-r)*9)*.8+.15)*(gs(r-.56)<.045?1.13:1);n.body=new Ft(7,46,12,s,$e({f:"float n=fbm(vec3(vUv*vec2(9.,60.),3.));alb=mix(vec3(.085,.094,.026),vec3(.046,.052,.017),n);alb=mix(alb,vec3(.008),step(.66,vn(vec3(vUv*vec2(14.,110.),9.))));gl=.55;tr=vec3(.030,.034,.010);"})),n.hook=new Fe($o(1,1.25),Zo()),n.add(n.body,n.hook)}{let n=t("plug"),s=new Fe(Kf(d=>.092*ll(Ot(0,yt(Jt*ll(_n(1,d*.985+.012),.88))),.72)+.004,48,22,.74),$e({bulk:!0,f:`
      float y=vL.y,x=vL.x,back=smoothstep(.012,.058,y),bel=smoothstep(-.040,-.072,y),bars=smoothstep(.25,.75,.5+.5*sin(x*46.))*smoothstep(-.02,.03,y)*(1.-back)*step(x,.22);
      float sc=smoothstep(.35,.5,length(fract(vec2(x*46.+floor(y*70.)*.5,y*70.))-.5));
      alb=mix(vec3(.13,.13,.105)*(1.-.22*sc),vec3(.020,.034,.014),back);alb=mix(alb,vec3(.040,.055,.025),bars*.7);alb=mix(alb,vec3(.18,.080,.024),bel);sil=.42*(1.-back)*(1.-bel);gl=.95;
      float e=length(vL.xy-vec2(.335,.018));alb=mix(alb,vec3(.36,.29,.08),smoothstep(.027,.024,e));alb=mix(alb,vec3(.004),smoothstep(.016,.013,e));if(e<.027)sil=0.;
      float gi=abs(length(vL.xy-vec2(.36,.0))-.125);alb=mix(alb,vec3(.30,.035,.018),smoothstep(.010,.004,gi)*step(x,.27)*step(-.05,y)*step(y,.03));`})),r=new Mo(.105,20,-Jt/2,Jt);r.scale(1.25,1,1),r.rotateX(Jt/2),r.rotateZ(-.72),r.translate(.455,-.022,0);let o=new Fe(r,$e({f:"alb=vec3(.16,.16,.13);tr=vec3(.30,.30,.24);gl=1.;"})),a=new Fe($o(3,.8/.09),Zo()),u=new Fe($o(3,.8/.09),Zo());a.position.set(.1,-.088,0),u.position.set(-.5,-.01,0),u.rotation.z=-.9;let l=new at;l.scale.setScalar(.09),l.add(s,o,a,u),n.add(l),n.h1=a,n.h2=u}{let n=t("popper"),s=new Fe(Kf(d=>.165*ll(d,.55)*(1-.1*yt(Jt*d))+.012,34,22,1,.12),$e({bulk:!0,f:`
      float back=smoothstep(-.03,.05,vL.y);alb=mix(vec3(.105,.10,.055),vec3(.034,.060,.012),back);float s=vn(vL*17.+4.);alb=mix(alb,vec3(.012,.020,.008),smoothstep(.60,.68,s)*back);gl=.95;
      float e=length(vec2(vL.x-.24,vL.y-.075));alb=mix(alb,vec3(.22,.16,.02),smoothstep(.052,.046,e));alb=mix(alb,vec3(.004),smoothstep(.028,.022,e));if(vUv.y>1.5)alb=vec3(.42,.030,.018);`})),r=[];for(let d=0;d<16;d++){let h=new kt(.72*O(.7,1.1),.035,8,1);h.translate(-.36,0,0);let p=h.attributes.position,c=O(6.28),v=O(.03,.22);for(let m=0;m<p.count;m++){let g=-p.getX(m);p.setY(m,p.getY(m)*yt(Jt*Ee(g*1.2+.1,0,1))+Jo(c)*v*g),p.setZ(m,yt(c)*v*g)}h.rotateX(c*.5),h.translate(-.47,0,0),h.computeVertexNormals(),r.push(h)}let o=new Fe(Zn(r),$e({f:"float n=vn(vL*22.);alb=mix(vec3(.075,.07,.042),vec3(.018,.022,.008),step(.55,n)*.8);tr=alb*.5;"})),a=new Fe($o(3,.75/.062),Zo()),u=new Fe($o(3,.75/.062),Zo());a.position.set(.05,-.14,0),u.position.set(-.5,0,0),u.rotation.z=-1.1;let l=new at;l.scale.setScalar(.062),l.add(s,o,a,u),n.add(l),n.h1=a,n.h2=u}{let n=t("jig"),s=new Fe(Kf(a=>.118*ll(Ot(0,yt(Jt*ll(_n(1,a*.97+.02),1.35))),.8)+.01,40,20,.34),$e({bulk:!0,f:"float h=fract(vL.x*6.+vL.y*1.5),e=smoothstep(.42,.5,abs(h-.5));alb=mix(vec3(.34,.33,.30),vec3(.42,.27,.07),smoothstep(.06,-.12,vL.x));alb*=mix(1.,.72,e*.5);sil=.75;gl=1.;alb=mix(alb,vec3(.36,.022,.014),smoothstep(-.33,-.38,vL.x));if(vL.x<-.36)sil=.05;"})),r=new Fe($o(3,.62/.046),Zo());r.position.set(-.5,0,0),r.rotation.z=-Jt/2;let o=new at;o.scale.setScalar(.046),o.rotation.z=Jt/2,o.add(s,r),n.add(o),n.spin=o,n.h1=r,n.h2=r}for(let n in e)gn(e[n],0,1);return e}function pb(i){let e=new at,t={...Te,uT:{value:.3}},n=Mt+"varying vec3 vW,vL,vN;void main(){vL=position;vN=mat3(modelMatrix)*normal;vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",s="vec3 up=uSkyCol/max(uPass,.04);",r=new Fe(new Mo(cl,48).rotateX(Jt/2),new Zt({uniforms:t,side:At,transparent:!0,vertexShader:n,fragmentShader:Mt+`varying vec3 vW,vL,vN;uniform float uT;
    void main(){if(uMir>.5)discard;${s}float a=atan(vL.z,vL.x),r=length(vL.xz)/${cl},lim=.965+.010*sin(a*3.+1.)+.005*sin(a*8.);if(r>lim+.02)discard;
      vec3 d=normalize(vW-cameraPosition);vec2 p=vL.xz,h=d.xz;float A=dot(h,h),B=dot(p,h),C=dot(p,p)-${cl}*${cl},k=(-B+sqrt(max(0.,B*B-A*C)))/max(A,1e-4),y=k*d.y,top=uT*.92;vec3 c;vec3 sun=uSunCol*max(uSunAir.y,0.)*.5;
      if(y>top){vec2 q=(p+h*(top/d.y))*9.;c=up*vec3(.95,1.,1.04)*(1.25+.25*sin(q.x*2.+uTime*1.7)*sin(q.y*2.3-uTime*1.3))+sun*.6;}
      else{float v=y/top;vec2 w=p+h*k;float an=atan(w.y,w.x);c=(up*.62+sun*.7)*mix(vec3(.16,.30,.28),vec3(.74,.90,.94),pow(v,.9))*(.88+.10*sin(y*330.+an)+.14*(vn(vec3(an*4.,y*26.,3.))-.5));c*=mix(.72,1.,smoothstep(.0,.10,v));}
      c*=1.-.35*smoothstep(lim-.09,lim,r);gl_FragColor=vec4(fog(c,vW),smoothstep(lim+.02,lim-.01,r));}`}));r.position.set(Yi,-.006,rn);let o=new Fe(new xr(1,1,1,40,24,!0).translate(0,-.5,0),new Zt({uniforms:t,side:At,transparent:!0,depthWrite:!1,blending:Mr,vertexShader:Mt+`varying vec3 vW,vN;varying float vD;void main(){float d=-position.y,D=d*1.7;vD=d;vec3 ax=normalize(mix(vec3(0.,1.,0.),uSun,.55*smoothstep(.02,.4,dot(uSunCol,vec3(.33))/max(dot(uSkyCol,vec3(.33))*4.,1e-3))));float r=${cl}*(.93+.95*d);vec3 P=vec3(${Yi},-.012,${rn})-ax*D+vec3(position.x*r,0.,position.z*r);vW=P;vN=vec3(position.x,0.,position.z);gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,fragmentShader:Mt+`varying vec3 vW,vN;varying float vD;void main(){if(uMir>.5)discard;${s}vec3 V=normalize(cameraPosition-vW);vec2 v=normalize(V.xz),n=normalize(vN.xz);float f=abs(dot(v,n));vec3 c=(up+uSunCol*.55*max(uSunAir.y,0.))*exp(-uKd*vD*1.7*1.35)*vec3(.040,.034,.022)*pow(f,2.2)*(1.-smoothstep(.55,1.,vD))*(.85+.3*vn(vec3(vW.xz*7.,vW.y*2.-uTime*.05)));gl_FragColor=vec4(c*exp(-uC*length(cameraPosition-vW)*.6),1.);}`}));return e.add(r,o),gn(e,0),e.visible=!1,e.uT=t.uT,i.add(e),e}var xm=i=>{let e=ym(i*39.37*4);return(e>>2)+["","\xBC","\xBD","\xBE"][e&3]+" in"},mb={bass:[-5.528,3.273],perch:[-5.122,3.136],sunfish:[-5.179,3.237]},gb=(i,e,t)=>{let[n,s]=mb[e],r=Ot(1,ym(10**(n+s*fb(i*1e3))*t/28.35));return r<16?`${r} oz`:`${ub(r/16)} lb ${r%16} oz`},vb={bass:"Largemouth bass",perch:"White perch",sunfish:"Pumpkinseed"};function _m({scene:i,cam:e,life:t,world:n,change:s,canvas:r,fin:o}){let a=t.W,u=db(i),l={kind:"worm",pos:se(.35,-.02,rn),v:se(),want:se(.35,-.5,rn),act:0,still:0,swim:0,yaw:Jt,pitch:0,roll:0,L:.15,in:!0,near:!1,get hidden(){return!this.in},set hidden(M){},set gone(M){},r:.01},d=pb(i),h=()=>n.env.iced,p=null,c="worm",v=0,m=null,g=null,f=0,x=0,_=0,y=0,A=0,T=1.5,E=new Ft(4,26,5,M=>Ot(16e-5,Te.uPx.value*.62*T),$e({f:"alb=vec3(.20,.21,.15);tr=alb;gl=.6;cov=.52;"}));gn(E,0,1),i.add(E);let b=se(),S=se(),w=se(),R=se(),D=se(),B=rm();a.noTouch=!0;try{y=+localStorage.getItem("pond.fishing.longest")||0}catch{}let U=new wr,G=new De,k=(M,P)=>{if(h())return l.want.set(Yi+Ee((M-Yi)*.12,-.07,.07),Ee(P,rt(Yi,rn)+.02,-.05),rn);l.want.set(Ee(M,-a.edge(rn,-.06),a.edge(rn,-.06)),Ee(P,rt(M,rn)+.02,-.012),rn)},Y=Gr()?"your finger":"the mouse",V=null,$=M=>{let P=M.pointerType==="touch";if(P&&(M.target!==r||V&&V.id!==M.pointerId))return;G.set(M.clientX/innerWidth*2-1,1-M.clientY/innerHeight*2),U.setFromCamera(G,e);let{origin:J,direction:W}=U.ray,Q=(rn-J.z)/_n(-.001,W.z),Z=J.x+W.x*Q,ce=J.y+W.y*Q,ae=l.want;if(Y=P?"your finger":"the mouse",!P)return k(Z,ce);if(M.type==="pointerdown")!m&&l.in&&ae.copy(l.pos);else if(V)k(h()?Yi+(ae.x-Yi)/.12+Z-V.x:ae.x+Z-V.x,ae.y+ce-V.y);else return;V={id:M.pointerId,x:Z,y:ce}},ee=M=>{V?.id===M.pointerId&&(V=null,!m&&Li[l.kind].sink>.1&&(l.want.y=rt(l.want.x,rn)+.02))};addEventListener("pointermove",$),addEventListener("pointerdown",$),addEventListener("pointerup",ee),addEventListener("pointercancel",ee);function K(M){if(m||g)return m&&B("Land this fish first. Then you can change the lure.");l.kind=M,l.L=Li[M].L,te(l.want.x);for(let P of a.bass)P.wary=_n(P.wary||0,3);B(Li[M].hint,9)}function te(M){h()&&(M=Yi),l.in=!0,l.pos.set(M,h()?-.06:-.02,rn),l.v.set(0,-.4,0),oe(l.pos,.35,5)}function oe(M,P=1,J=12){if(h())return a.fx.bubbles(se(M.x,_n(-.05,M.y),M.z),J*.5|0,.03,.003);tn(M.x,M.z,P*1.5),a.fx.bubbles(se(M.x,_n(-.03,M.y),M.z),J,.03+.05*P,.004)}function L(M){let P=Li[l.kind],J=l.pos,W=l.v,Q=l.want;if(m){f+=((m.pull<.05?1:0)-f)*Ge(M,.15);return}if(g?.on){f+=(0-f)*Ge(M,.15);return}let Z=l.kind==="popper",ce=Q.x-J.x,ae=(Z?-.006:Q.y)-J.y,he=gm(ce,Ot(0,ae)),we=_n(P.vmax,he/P.soft),Pe=he>.004?ce/he*we:0,Ie=ae>0?he>.004?ae/he*we:0:Ot(ae/.25,-Ot(.03,P.sink));l.kind==="plug"&&ae<=0&&(Ie=Ot(ae/.3,-.09-gs(Pe)*.55)),Z&&(Ie=ae/.08),W.x+=(Pe-W.x)*Ge(M,P.tau),W.y+=(Ie-W.y)*Ge(M,P.tau),W.z+=((rn-J.z)*3-W.z)*Ge(M,.3),J.addScaledVector(W,M),jn(J,.01,D,-.004),J.add(D),Z||(J.y=_n(J.y,-.02));let ye=W.length();l.act+=(ye-l.act)*Ge(M,.16),l.still=ye<.1?l.still+M:0,l.swim=Ee(l.swim+(l.act>.13?M:-3*M),0,3),f+=((he<.02||ae<-.03&&gs(ce)<.05?1:0)-f)*Ge(M,.25),Z&&ye>.42&&(x-=M)<0&&(x=.3,tn(J.x,J.z,.9),a.fx.bubbles(se(J.x+(W.x>0?.03:-.03),-.03,J.z),7,.02,.0035)),!Z&&J.y<rt(J.x,J.z)+.03&&ye>.12&&O()<M*9&&a.fx.silt(J,1,.035),gs(W.x)>.06&&(l.yaw=W.x>0?0:Jt)}let le=2.35,q=(M,P=.14)=>{M.prey=l,M.bit=!1,M.tasted=!1,M.mood("coil",P)},j=(M,P)=>{P&&!M.usual?(M.usual=[M.turn,M.tau,M.top],M.turn=12,M.tau=.04):!P&&M.usual&&([M.turn,M.tau,M.top]=M.usual,M.usual=null)};function ne(M,P,J){if(m?.f===M)return He(P);let W=M.prey===l&&(M.m==="coil"||M.m==="strike");if(j(M,W),g?.f===M&&(g.on||M.hidden)){M.go=0;return}if(M.wary=Ot(0,(M.wary||0)-P),M.fresh&&gs(M.pos.x)>a.edge(M.pos.z,.3)&&(M.fresh=!1,M.L=M===a.father?O(.31,.4):O(.23,.53),M.r=M.L*.15,M.wary=O(8,20)),W){if(M.top=M.pos.y<-.08?-2:M.usual[2],M.m==="strike"&&!M.bit){M.T=.6,M.t<.42&&(M.burst=.05);let ce=M.mouth(S),ae=ce.distanceTo(l.pos);M.aim.copy(l.pos).addScaledVector(l.v,_n(.22,ae/Ot(.6,M.v))),ae<M.L*.42&&l.pos.lerp(ce,Ge(P,.035))}if(J(P,a),M.bit&&!M.tasted){if(M.tasted=!0,O()<(l.kind==="popper"?.68:.82))return ze(M);B("It missed the hook. "+Li[l.kind].next),M.away.copy(M.pos).sub(l.pos),M.mood("give",1.1),M.wary=O(5,11)}else M.m==="swallow"&&(M.tasted||B("It missed the lure. "+Li[l.kind].next),M.mood("give",1),M.wary=O(2,5));return}if(M.m==="lure")return _e(M,P);if(J(P,a),M.wary>0||M.m==="give"||M.m==="strike"||M.m==="charge"||!l.in||m)return;let Q=M.pos.distanceTo(l.pos);if(M.guards){l.pos.distanceTo(M.brood.at)<.6&&O()<P*1.6&&q(M,.1);return}let Z=b.copy(l.pos).sub(M.pos).dot(M.heading(R))/Ot(Q,.01);Q<le&&Z>-.55?(M.see=(M.see||0)+P*(.07+.6*_n(1,l.act*1.7))*de(.22,1,a.act)*(1.35-Q/le)*(a.dark>.7?.5:1)*(M.L<.3?.55:1)*(a.iced?.85:1),M.see>.7&&!a.bass.some(ce=>ce!==M&&ce.m==="lure")&&(M.see=0,M.keen=0,M.mood("lure",O(13,22)),m||B("A bass has seen the lure."))):M.see=Ot(0,(M.see||0)-P*.1)}function _e(M,P){let J=ye=>{m||B(ye)},W=Li[l.kind],Q=l.pos,Z=w.copy(Q).sub(M.pos),ce=Z.length();Z.divideScalar(Ot(ce,.01));let ae=M.L*.5+.12+.04*yt(M.age*.7),he=R.copy(Q).addScaledVector(Z,-ae),we=ce<ae+.24,Pe=l.act;if(he.y-=.025,M.drift.multiplyScalar(vm(-P*3)),M.finT=ce<1?.95:.55,M.jawT=M.gillT=0,ce>ae+.09){let ye=M.toward(he);M.go=Ee(ye*2.6+(W.swims?Ot(0,l.v.dot(Z))/M.L:0),.3,W.swims?3.4:2)*de(.5,1,a.act)}else M.dir.copy(Z),M.go=0,M.drift.addScaledVector(Z,(ce-ae)*P*2.4);we&&!M.told&&(M.told=!0,J("It follows. "+W.next));let Ie;if(W.swims?(M.keen=Ot(0,M.keen+P*(l.swim>.3?we?.2+.3*_n(1,Pe/.3):.05:l.still>.5?-.35:0)*de(.45,1,a.act)),Ie=l.swim>1.8,we&&l.still>.9&&!M.nudged&&(M.nudged=!0,J("Do not stop. "+W.next)),l.still||(M.nudged=!1)):(M.keen+=P*(we?Pe>.035&&Pe<.8?.26+.5*_n(1,Pe/.25):l.kind==="popper"&&l.still<4?.24:.05:Pe>.05?.05:0)*de(.45,1,a.act),l.still>3&&(M.keen-=P*.15),Ie=l.still>.22&&l.still<(l.kind==="popper"?2.6:1.7)||l.kind!=="popper"&&l.v.y<-.05&&gs(l.v.x)<.15),!m&&we&&M.keen>.5&&Ie&&O()<P*(W.swims?1.1:2.6)*M.keen)return M.told=!1,q(M,W.swims?.06:.14);if(!m&&Pe>1.45&&ce<ae+.35&&O()<P*5)return M.told=!1,M.away.copy(M.pos).sub(Q),M.mood("give",1.8),M.wary=O(8,16),B("Too fast. The bass turned away.");(M.t>M.T||ce>le+.5)&&(M.told=!1,M.wary=O(9,18),M.move(a),J("It lost interest."))}for(let M of a.bass){let P=M.think.bind(M);M.think=J=>ne(M,J,P)}for(let M of a.perch.fish)M.act=P=>{if(m?.f===M){He(P),M.busy=.05;return}if(g?.f===M&&g.on){M.go=0,M.busy=.05;return}if(M.chase>0){M.chase-=P,M.toward(l.pos),M.go=a.iced?1.7:3.1,M.busy=.05,M.jawT=0;let J=M.mouth(S).distanceTo(l.pos);J<.07&&(M.jawT=1),(J<.034||!l.in||m)&&(M.chase=0,!m&&l.in&&O()<.5?ze(M):M.flee(l.pos,.4));return}!m&&l.in&&l.kind!=="popper"&&l.act>.05&&l.act<1.3&&M.pos.distanceTo(l.pos)<.8&&O()<P*(a.iced?.055:.035*a.act)&&(M.chase=1.8)};let xe=M=>a.bass.includes(M)?"bass":M===a.sunfish?"sunfish":"perch";function ze(M){j(M,!1),m={f:M,t:0,T:0,tired:0,slack:0,hand:0,strain:0,tip:l.want.clone(),up:0,air:0,pull:0,rest:!0,power:0,dir:se(0,-1,0)},M.turn0=M.turn,M.tau0=M.tau,M.alarm=M.burst=0,M.mood?.("hooked",99),M.nose=0,a.fry.scare(M.pos,.8),a.perch.scare(M.pos,.7),l.pos.y>-.12&&oe(l.pos,1,16),B(xe(M)==="bass"?"A bass is on the line. Pull it up slowly.":"A white perch is on the line.",8)}function Re(M){M.turn=M.turn0,M.tau=M.tau0,M.jawT=M.gillT=0,M.list=0,M.accel=M.accel0??M.accel}function F(M){let P=m.f;m=null,Re(P),l.v.set(0,0,0),P.away.copy(P.pos).sub(l.pos).add(b.set(0,-.3,-.4)),P.mood?(P.mood("give",2.2),P.wary=O(40,80)):(P.busy=0,P.flee(l.pos,.8)),B(M)}function He(M){let P=m.f,J=l.want,W=P.mouth(S),Q=Ot(.35,P.L/.4);m.t+=M,m.T-=M;let Z=w.copy(J).sub(W);Z.y=Ot(0,Z.y);let ce=Z.length();if(Z.divideScalar(Ot(ce,.001)),m.pull=Ee((ce-.07)/.62,0,1),m.T<0)if(m.rest=!m.rest&&m.t>1.6&&O()<.35+.55*m.tired,m.rest)m.T=O(.5,1.3)*(1+m.tired);else{m.T=O(.6,1.6)*(1-.45*m.tired),m.power=O(.65,1)*(1-.78*m.tired)*(a.iced?.72:1);let z=O()<.3&&P.pos.y>-1.15&&m.tired<.7;m.dir.set(-Z.x*O(.2,1)+O(-.8,.8),z?1.2:-O(.05,.85),O(-.75,.45)),gs(P.pos.x)>a.edge(P.pos.z,-.45)&&(m.dir.x=-Math.sign(P.pos.x)*O(.5,1)),P.pos.z>-1.15&&(m.dir.z=-.6),P.pos.z<-2.2&&(m.dir.z=.6),P.pos.y<-1.55&&(m.dir.y=O(.1,.6)),m.dir.normalize()}let ae=m.rest?0:m.power;P.dir.copy(m.rest?Z:m.dir),P.go=m.rest?.5:(1.2+3.6*ae)*_n(1.5,Gh(.32/P.L)),P.turn=5.5,P.tau=.1,P.nose=0,P.coast=0,P.finT=.35+.5*(m.rest?1:0),P.jawT=.5+.25*ae*yt(m.t*21),P.gillT=.45+.3*yt(m.t*5),ae&&(P.lag=de(P.lag,1*ae*yt(m.t*17),Ge(M,.04))),P.list=1.25*et(m.tired,.62,1)*(m.rest?1:.3),P.pos.addScaledVector(Z,m.pull*(m.rest?1.05:.42)*(1+.5*m.tired)/Gh(Q)*M),m.tired=_n(1,m.tired+M*(.018+.075*m.pull*(m.rest?.5:1.3))/Q),m.hand=_n(.9,m.hand*vm(-M/.25)+Ot(0,R.copy(J).sub(m.tip).dot(Z))),m.tip.copy(J);let[he,we,Pe,Ie]=a.iced?[.18,.42,2.4,.14]:[.3,.75,1.2,.22],ye=ae&&m.t>.9?et(m.hand,he,we)*(.5+.5*ae):0;if(m.strain=Ee(m.strain+M*(ye>0?Pe*ye:-Ie),0,1.1),m.slack=m.pull<.03?m.slack+M:Ot(0,m.slack-M*2),l.pos.copy(W),l.act=0,l.still=0,m.strain>.45&&!m.warned&&(m.warned=m.t,B(`Too hard. Move ${Y} slowly.`)),m.strain<.15&&(m.warned=0),m.slack>1.2&&!m.loose&&(m.loose=!0,B(`The line is loose. Move ${Y} up.`)),m.slack||(m.loose=!1),m.air>0){m.air-=M,m.air<=0?(P.pos.y=-.14,P.v=P.L*2,P.pitch=-.7,m.dir.set(m.dir.x,-.9,m.dir.z).normalize(),m.T=.5,oe(P.pos,1.7,34),P.hidden=!1):P.hidden=m.air<.52;return}if(!a.iced&&W.y>-.1&&ae>.35&&P.heading(R).y>.22&&P.v>P.L*1.7){m.air=.62,oe(W,1.5,26),B("It jumps.");return}if(m.slack>3&&O()<M*.8)return F("The line was loose, and the fish threw the hook.");if(m.strain>1&&m.t-m.warned>3)return F("You pulled too hard. The hook came out.");let Je=m.t>22;Je&&(m.tired=1),m.up=m.tired>.6&&W.y>(Je?-.7:-.27)&&J.y>(Je?-.4:-.22)?m.up+M:Ot(0,m.up-M*.06),m.tired>.95&&P.pos.y<-.14&&(P.pos.y+=.14*M),m.tired>.62&&!m.said&&(m.said=!0,B("The fish is tired. Bring it to the surface.",6)),m.up>.45&&Ue(P)}let ke=qe("div",{id:"catch"});document.body.append(ke);function Ue(M){let P=xe(M),J=.92+.22*M.seed;Re(M),oe(M.pos,1.3,26),m=null,l.in=!1,_++,g={f:M,t:0,x:Ee(M.pos.x,-1,1),on:!h(),end:h()?4.2:5,from:M.pos.clone(),yaw:M.yaw,pitch:M.pitch,roll:M.roll,side:Jo(M.yaw)<0?-1:1},g.on?g.at=e.getWorldDirection(se()).multiplyScalar(Ot(.44,M.L*1.5)).add(e.position).add(b.set(0,-.05*M.L,0)):M.hidden=!0;let W=M.L>y;if(W){y=M.L;try{localStorage.setItem("pond.fishing.longest",y.toFixed(4))}catch{}}ke.replaceChildren(qe("b",{textContent:vb[P]}),qe("span",{textContent:`${xm(M.L)} \xB7 ${gb(M.L,P,J)}${W&&_>1?" \xB7 your longest":""}`})),ke.className="on",B(""),N()}function X(M){g.t+=M;let{f:P,x:J,side:W,end:Q}=g,Z=g.t;if(g.on){let ce=et(Z,0,1.4);P.pos.lerpVectors(g.from,g.at,ce),P.pos.x+=.012*yt(Z*1.3)*ce,P.pos.y+=.008*yt(Z*.9)*ce,P.yaw=g.yaw+gi((W>0?-.28:Jt+.28)-g.yaw)*ce+.09*yt(Z*.8)*ce,P.pitch=de(g.pitch,.2,ce)+.03*yt(Z*1.1),P.roll=de(g.roll,0,ce)+.07*yt(Z*.63)*ce,P.v=P.w=P.go=0,P.jawT=.4,P.gillT=.28+.26*yt(Z*4.2),P.finT=1,l.pos.copy(P.mouth(S)),l.v.set(0,0,0),Z>Q&&(g.on=!1,Re(P),P.v=P.L*.5,a.fx.bubbles(P.mouth(S),5,.02,.003),ke.append(qe("span",{textContent:"Released"})),P.mood?(P.away.set(W,-.22,-.95),P.mood("give",1.7),P.wary=60,P.fresh=!0):(P.busy=0,P.flee(b.copy(P.pos).add(R.set(-W*.3,.1,.3)),.8)))}else Z>Q&&P.hidden&&(P.hidden=!1,P.pos.set(J,-.16,rn-.1),P.v=P.L*.4,P.pitch=-.4,P.roll=0,P.yaw=J>0?Jt-.5:.5,oe(P.pos,1.1,24),ke.append(qe("span",{textContent:"Released"})),P.mood?(P.away.set(J>0?-1:1,-.8,-.7),P.mood("give",1.7),P.wary=60,P.fresh=!0):(P.busy=0,P.flee(se(J,0,rn+.2),1)));Z>Q+1.7&&P.mood&&P.m!=="move"&&P.fresh&&!g.gone&&(g.gone=!0,P.spot=P.spot||[-1.35,-1.02,-2.35,-.15],P.pace=.8,P.way=[se((J>0?-1:1)*a.edge(-2.7,.7),-1.1,-2.7),se(...P.spot.slice(0,3))],P.mood("move")),Z>Q+2.8&&(ke.className="",g=null,te(l.want.x))}function be(M){let P=m?m.f:g?.on?g.f:null;for(let he in u)u[he].visible=(l.in||!!P)&&he===l.kind;let J=u[l.kind],W=l.pos,Q=l.v,Z=Q.length(),ce=l.yaw===0?1:-1,ae=b.copy(W);if(l.kind==="worm"){let he=J.body.pts,we=l.L/6,Pe=Ee(-Q.y*3.2,-1,1),Ie=A*2*Jt*2.3;if(P){let ye=Jo(P.yaw)*.005,Je=-yt(P.yaw)*.005;for(let z=0;z<7;z++){let me=z-3,Se=gs(me)/3,Le=yt(A*2.1+me)*.004*Se;he[z].set(W.x+ye+me*we*.17+Le,W.y-.008-l.L*.46*Se*(.35+.65*Se),W.z+Je+.01*Se+me*.002)}}else for(let ye=0;ye<7;ye++){let Je=ye-3,z=gs(Je)/3;he[ye].set(W.x+Je*we*(1-.22*z*z*gs(Pe))-Q.x*.035*z*z,W.y+z*z*.026*(Pe+.15)+.0045*z*yt(Ie+Je*1.1)*(Z>.02?1:.25),W.z+.01*z*z*yt(Ie*.8+Je))}J.body.update(),J.hook.position.set(W.x,W.y+.004,W.z),J.hook.rotation.set(0,ce<0?Jt:0,.2*yt(A*2)),ae.y+=.007}else if(l.kind==="jig")l.pitch+=(Ee(Q.y*.55,-.9,.5)*(Q.y<0?yt(A*23)*.5+.4:.25)-l.pitch)*Ge(M,.06),l.turn=(l.turn||0)+M*(1.1*yt(A*.7)+Q.y*9),J.position.set(W.x,W.y-.022,W.z),J.rotation.set(0,l.turn,l.pitch,"YZX"),J.h1.rotation.x=.25*yt(A*5),ae.y+=.001,P&&(J.rotation.set(P.roll,P.yaw,P.pitch,"YZX"),ae.copy(W));else{let he=l.kind==="popper",we=_n(1,Z*1.6),Pe=A*2*Jt*(4+5*we);l.pitch+=((he?.42*(1-we):Ee(-.12-Q.y*.3,-.6,.5)*we)-l.pitch)*Ge(M,.12),J.position.copy(W),J.rotation.set(he?0:we*.42*yt(Pe),(ce>0?0:Jt)+(he?0:we*.2*yt(Pe+1)),l.pitch,"YZX"),P&&J.rotation.set(P.roll,P.yaw,P.pitch,"YZX");for(let Ie of[J.h1,J.h2])Ie.rotation.x=.3*yt(Pe*.5+Ie.position.x*9);ae.x+=ce*Jo(l.pitch)*l.L*.5,ae.y+=yt(l.pitch)*l.L*.5,P&&P.heading(ae).multiplyScalar(l.L*.5).add(W)}if(E.visible=l.in||!!P,T+=((g?.on?Ot(.44,g.f.L*1.5):1.5)-T)*Ge(M,.3),E.visible){let we=!m&&g?.on,Pe=we?ae.x+.16:l.want.x*.85+.55,Ie=1.7,ye=Ee((.012-ae.y)/(Ie-ae.y),.001,1),Je=de(ae.x,Pe,ye),z=we?ae.z-.04:de(ae.z,rn+.5,ye),me=m&&!m.rest?yt(A*90)*(.002*m.pull+.01*m.strain):0,Se=f*_n(.1,(.012-ae.y)*.16);if(h()){let Le=.004*yt(A*1.1)+me;for(let Me=0;Me<4;Me++){let ge=Me/3;E.pts[Me].set(de(ae.x,Yi,ge)+Le*yt(Jt*ge),de(ae.y,0,ge),de(ae.z,rn,ge))}return E.update()}E.pts[0].copy(ae),E.pts[1].set(de(ae.x,Je,.33)-Se+me,de(ae.y,.012,.33),de(ae.z,z,.33)),E.pts[2].set(de(ae.x,Je,.67)-Se*.7-me,de(ae.y,.012,.67),de(ae.z,z,.67)),E.pts[3].set(Je,.012,z),E.update()}}let pe,ve;function We(M){p=M,d.visible=M,m&&(Re(m.f),m=null),!(!M&&l.kind!=="jig")&&(M&&l.kind!=="jig"&&(c=l.kind),l.kind=M?"jig":c,l.L=Li[l.kind].L,g||te(l.want.x),k(l.want.x,M?-1:-.5),ve?.mark(),B(Li[l.kind].hint,9))}function Ae(M){if(v=Ee(v+M*(l.act>.04&&l.act<1?1:-.35),0,9),v<3||m||g)return;let P=a.perch;if(P.call>0){P.call-=M;return}if(P.call=O(16,30),P.way=[se(Yi+O(-.3,.3),Ee(l.pos.y-.06,-1.5,-.5),rn-.42),se(Yi+O(-.25,.25),Ee(l.pos.y,-1.5,-.5),rn-.3),se((O()<.5?-1:1)*a.edge(-2.6,.2),-1.35,-2.6)],gm(P.at.x,P.at.z)>3.6){let J=P.at.x<0?-1:1,W=se(J*a.edge(-2.8,.4),-1.2,-2.8);P.fish.forEach(Q=>Q.pos.add(b.copy(W).sub(P.at))),P.goal.copy(W),P.at.copy(W)}}let N=()=>{pe&&(pe.textContent=`${_?`Caught: ${_}`:"No fish yet"}${y?` \xB7 Longest: ${xm(y)}`:""}`)};function C(M){ve=im("Lure",Object.entries(Li).map(([W,{name:Q}])=>[W,Q]),()=>l.kind,W=>{K(W),ms()}),pe=qe("span"),N();let P=ve.mark,J=[...ve.querySelectorAll("button")];ve.mark=()=>{P(),J.forEach((W,Q)=>{let Z=Object.keys(Li)[Q]==="jig";W.disabled=Z!==!!h(),W.title=W.disabled?Z?"For winter with ice":"Not through the ice":""})},ve.mark(),r.style.cursor="none",M.append(ve,...Oh(n,s),pe),B(`${Y[0].toUpperCase()+Y.slice(1)} moves the lure. ${Li[l.kind].next}`,12)}return{ui:C,lure:l,aim:k,choose:K,get H(){return m},get held(){return g},get caught(){return _},start:{season:"summer",hour:17.6,weather:"partly"},barAt:"top",busy:()=>!!(m||g),step(M,P){if(A=P,!!h()!==p&&We(!!h()),p&&(d.uT.value=Ot(.08,n.env.ice),Ae(M)),g&&X(M),o.near.value+=((g?.on?0:1)-o.near.value)*Ge(M,.3),L(M),be(M),B.step(M),l.in&&!m&&l.act<.5)for(let J of a.young||[])!J.off&&J.at.distanceTo(l.pos)<.75&&J.t>(J.look||0)&&O()<M*.5&&(J.look=J.t+O(8,16),J.next=J.t+5,J.to=se(l.pos.x+O(-.1,.1),Ee(l.pos.y-.05,-1.7,-.2),l.pos.z-.12))}}}var{sin:Ii,cos:Ko,PI:Hr,max:ti,min:Di,abs:_T,sqrt:hl,floor:$i,ceil:bT,hypot:xb}=Math;function bm(i=4096,e=512,t=5){let n=di(t),s=new Float32Array(i*e*4),r=new Float32Array(i*e*4),o=(m,g)=>m+(g-m)*n();for(let m=0;m<s.length;m+=4)s[m]=r[m]=.26,s[m+2]=r[m+2]=.5;let a=e-34,u=(m,g,f,x,_,y)=>{let A=f+m[g+3]*(1-f),T=f/A;m[g]+=(x-m[g])*T,m[g+1]+=(_-m[g+1])*T,m[g+2]+=(y-m[g+2])*T,m[g+3]=A},l=(m,g,f,x,_,y)=>{if(g<0||g>=e)return;let A=((e-1-g)*i+(m%i+i)%i)*4;u(s,A,f,x,_,y),_!==1&&u(r,A,f,x,_,y)},d=(m,g,f,x,_,y,A=.75)=>{x=ti(0,Di(1,x));let T=o(-.5,.5),E=Ko(T),b=Ii(T),S=f*o(.8,1.15),w=ti(.5,f*A*o(.8,1.15)),R=f+1;for(let D=$i(g-R);D<=g+R;D++)for(let B=$i(m-R);B<=m+R;B++){let U=B+.5-m,G=D+.5-g,k=(U*E+G*b)/S,Y=(G*E-U*b)/w,V=(1-hl(k*k+Y*Y))*Di(S,w)+.5;V>0&&l(B,D,Di(1,V),x,_,y)}},h=(m,g,f,x,_,y,A,T)=>{let E=f-m,b=x-g,S=E*E+b*b||1,w=_/2,R=w+1,D=Di(1,_);for(let B=$i(Di(g,x)-R);B<=ti(g,x)+R;B++)for(let U=$i(Di(m,f)-R);U<=ti(m,f)+R;U++){let G=U+.5-m,k=B+.5-g,Y=ti(0,Di(1,(G*E+k*b)/S)),V=ti(w,.5)+.5-xb(G-E*Y,k-b*Y);V>0&&l(U,B,Di(1,V)*D,y,A,T)}};function p(m,g,f,x,_,y){let A=o(-.025,.025),T=g-f,E=f*[o(.13,.18),o(.2,.27),o(.2,.25)][x],b=w=>m+A*(g-w)+(x===1?Ii((g-w)/f*5+_*9)*f*.006:0);h(m,g,b(T+f*.5),T+f*.5,ti(1.3,f*.017),.3*y,.5,_),h(b(T+f*.5),T+f*.5,b(T),T+f*.03,ti(.8,f*.008),.3*y,.5,_);let S=[.05,o(.24,.4),.08][x];if(x===1)for(let w=g-f*S;w>T+f*.015;){let R=(w-T)/(f*(1-S)),D=b(w),B=Di(1,.16+1.25*R)*(R>.8?1-(R-.8)*1.6:1);for(let U of[-1,1]){if(n()<.13*R+.03)continue;let G=E*B*o(.55,1.18),k=o(.02,.2)+.3*(1-R),Y=ti(5,$i(G/.85));for(let V=0;V<Y;V++){let $=n()**.8,ee=D+U*G*$,K=w-G*k*$*$-o(-.6,1)*(1.2+3.4*Ii($*Hr*.85)),te=(.16+.2*$+.16*(1-R)+(U<0?.1:0)+.12*(n()-.35))*y;d(ee,K,o(1.2,2.7),te,0,_,.62)}n()<.5&&h(D,w,D+U*G*.55,w-G*k*.3,.8,.2*y,.5,_)}w-=f*o(.026,.058)*(.55+.6*R)}else for(let w=g-f*S;w>T;){let R=(w-T)/(f*(1-S)),D=b(w),B=R**.88*o(.74,1.1)+.02;for(let U of[-1,1]){let G=ti(1.4,E*B*o(.72,1.14)),k=x?o(.08,.26):o(.14,.36),Y=ti(3,$i(G/1.25));for(let V=0;V<Y;V++){let $=n()**.62,ee=D+U*G*$,K=w+G*$*k+o(-1.6,1.8),te=(.12+.22*$+.1*(1-R)+(U<0?.09:0)+.15*(n()-.4))*y;d(ee,K,o(1,2.1),te,0,_,.7)}}w-=o(1.7,3.4)}for(let w=0;w<5;w++)d(b(T)+o(-.6,.6),T+w*1.6,.8+.22*w,.36*y,0,_,1.5)}function c(m,g,f,x,_,y){let A=g-f,T=f*o(.24,.34),E=g-f*o(.22,.34),b=y?.82*_:.4*_,S=(D,B,U,G,k)=>{let Y=D+Ko(U)*G,V=B+Ii(U)*G,$=D+Ko(U)*G*.5+o(-1.4,1.4),ee=B+Ii(U)*G*.5+o(-.8,.8),K=(y?k>1.25?b:k>.8?.5*_:.33*_:b*(k<1?.86:1))*o(.85,1.12);if(h(D,B,$,ee,k,K,.5,x),h($,ee,Y,V,k*.85,K,.5,x),G>3.4){let te=n()<.5?3:2;for(let oe=0;oe<te;oe++)S(Y,V,U+o(-.62,.62),G*o(.58,.82),k*.64)}},w=m+o(-2,2);h(m,g,w,E,ti(1.6,f*.022),b,.5,x);for(let D=0;D<3;D++)S(w,E+o(-3,6),-Hr/2+(D-1)*.42+o(-.15,.15),f*o(.145,.19),f*.013);let R=Array.from({length:19},()=>{let D=o(0,6.28),B=hl(n());return[m+Ko(D)*B*T*.72,A+f*.36+Ii(D)*B*f*.3,T*o(.28,.46)]}).sort((D,B)=>B[1]-D[1]);for(let[D,B,U]of R)for(let G=0,k=$i(U*U*.26)+12;G<k;G++){let Y=o(0,6.28),V=hl(n()),$=Ko(Y)*V,ee=Ii(Y)*V,K=(.3-.34*ee-.16*$+.1*(1-(B-A)/f))*_*o(.62,1.3);d(D+$*U,B+ee*U*.82,o(1.3,2.5),ti(.05,K),1,x,.85)}}for(let[m,g,f,x,_]of[[.74,150,170,330,14],[.92,130,130,300,6],[1.08,105,70,215,0]]){let y=Array.from({length:g},(A,T)=>{let E=(T+o(0,.9))/g*i,b=Ii(E/i*2*Hr*3+1)+.7*Ii(E/i*2*Hr*7+4)+o(-.9,.9);return{px:E,zone:b,h:o(f,x)*(.86+.16*Ii(E/i*2*Hr*5+2)),t:o(.12,1),k:n()}}).sort((A,T)=>A.k-T.k);for(let A=0;A<i;A++)for(let T=$i(a-f*.24-3*n());T<a+4;T++)l(A,T,1,.1*m*o(.8,1.2),0,.5);for(let{px:A,zone:T,h:E}of y){let b=T>.45;for(let S=0;S<46;S++){let w=n(),R=E*(b?.22:.17)*(1.05-.75*w);d(A+o(-1,1)*R,a-_-E*(.05+(b?.3:.6)*w),E*o(.022,.04),o(.085,.15)*m,0,.5,.8)}}for(let{px:A,zone:T,h:E,t:b}of y)T>.75?c(A,a-_,E*.78,b,m,!1):T>.45?c(A,a-_,E*.72,b,m,n()<.6):p(A,a-_,E*(T<-.8?1.12:1),T<-.8?1:T<-.1?0:2,b,m)}for(let m=0;m<520;m++){let g=o(0,i),f=o(6,17),x=o(.12,1),_=n()<.7?1:0;for(let y=0;y<26;y++){let A=o(Hr,2*Hr),T=hl(n());d(g+Ko(A)*T*f*1.5,a+3+Ii(A)*T*f,o(1.4,2.8),(.2-.34*Ii(A)*T)*o(.65,1.3),_,x,.8)}}for(let m=0;m<260;m++){let g=o(0,i),f=o(3,13)*(n()<.12?1.7:1),x=o(.4,.74),_=f*1.35,y=f*.62;for(let A=$i(a+5-y);A<a+5;A++)for(let T=$i(g-_);T<=g+_;T++){let E=(T+.5-g)/_,b=(A+.5-a-5)/y,S=(1-hl(E*E+b*b))*y+.5;S>0&&l(T,A,Di(1,S),x*(b<-.55-.25*E?1:.6)*o(.92,1.08),0,.02)}}for(let m of[s,r]){let g=new Float32Array(i);for(let f=0;f<i;f++){let x=0;for(;x<a&&m[((e-1-x)*i+f)*4+3]<.55;)x++;g[f]=a-x}for(let f=0;f<i;f++){let x=0;for(let y=-14;y<=14;y+=2)x+=g[(f+y+i)%i]/15;let _=x*(.56+.16*n());for(let y=$i(a-_);y<a+5;y++){let A=((e-1-y)*i+f)*4,T=m[A+3],E=(1-T)*Di(1,(y-a+_)/5);if(E>.004){let b=E/(T+E);m[A]+=(.1-m[A])*b,m[A+1]+=(0-m[A+1])*b,m[A+2]+=(.5-m[A+2])*b,m[A+3]=T+E}}}}let v=m=>{let g=new Uint8Array(i*e*4);for(let x=0;x<g.length;x++)g[x]=ti(0,Di(255,m[x]*255+.5));let f=new Si(g,i,e,mn);return f.wrapS=Wn,f.wrapT=Ki,f.generateMipmaps=!0,f.minFilter=Wt,f.magFilter=Ct,f.anisotropy=4,f.colorSpace=Wi,f.needsUpdate=!0,f};return{full:v(s),bare:v(r),line:1-(a+5)/e,aspect:i/e}}var yb=`11 3.7 61 45 1.8 1;11 1.8 56 23 2.4 0;11 53.8 53 42 2.4 0;12 15.4 57 2 3.3 0;12 54 55 58 1.8 0;13 23.9 54 56 2.2 0;13 47.5 49 19 1.9 -1;2 31.8 89 16 2 0;14 50.7 74 9 2.1 1;15 20.7 71 50 3 0
0 40.5 56 32 2.2 1;0 9.2 59 9 2.3 0;0 56.7 60 43 2.5 -1;1 25.8 60 14 2.7 0;1 54.4 63 40 3.4 -1;20 41.4 45 17 1.3 0;20 22.2 40 15 2.2 0;20 46.2 33 58 2.5 1;19 45 45 8 2.9 -1;19 30.7 27 58 3.1 1
18 36.9 38 47 0 -1;18 50.1 33 22 3.5 -1;18 58.9 32 41 3.2 -1;19 50.8 8 52 .8 0;19 46.3 10 37 2.7 1;19 55.3 6 24 3.7 1;18 24.2 -34 23 1.9 -1;18 55.3 -26 18 2 -1;19 2.6 -29 53 2.6 0;18 21 -29 50 2.7 1;18 28 -25 25 2.8 1;18 45.7 -26 59 3.2 -1;18 5.8 -30 25 3 1;19 6.9 -27 40 3.3 1
16 29.4 -26 26 1 1;17 33.6 -37 6 1.6 -1;17 37.3 -43 0 1.9 0;16 .3 -22 37 2.3 -1;16 5.4 -19 48 2.6 -1;16 50.2 -34 18 2.3 1;17 42.5 -39 2 2.4 -1;15 58.9 -26 7 2.9 -1;16 21.2 -25 36 2.9 -1;16 35.9 -28 13 2.8 -1;17 30.8 -37 18 2.7 -1
15 17 -9 23 2.6 -1;14 50.9 -16 3 2.8 0;13 25.2 -11 10 1 -1;12 41.7 -1 27 2.7 0;13 2.2 10 58 2.8 1;14 15.7 19 11 0 1;14 45 27 4 2.4 1;13 54.7 18 24 2.7 0;14 32.1 38 19 3 0;15 1.9 40 23 3.5 1;15 34.7 26 43 2.2 0;16 30.2 21 29 2.8 1;16 41.3 31 36 2.8 0;17 15 36 49 3.2 1;16 42.9 38 55 3.5 1;17 .3 30 56 3.9 0
17 34.9 12 34 2.1 0;17 10.4 -15 43 2.4 0;16 37.2 -10 34 2.6 -1;16 14.3 -3 42 2.8 1;17 43.5 4 34 2.8 1;10 8.4 11 58 1.4 -1;11 49.1 14 34 2.1 0;10 20 19 51 2.1 1;11 14.1 20 31 2.6 0;11 14.2 15 26 3.3 0;9 45.9 23 46 3 0;7 45.3 28 2 1.1 1;7 34.6 31 53 1.6 0;6 37.7 16 24 1.9 0;6 22.9 22 31 2.9 1;6 43.9 25 8 3.1 1
7 39.3 5 13 .3 0;7 27.2 8 17 2.9 -1;6 45.1 -16 43 -1.5 -1;6 58.6 -28 58 1.5 -1;7 8.4 -26 24 1.8 0;6 22.7 -17 57 2 -1;7 24.1 -29 18 2.5 -1;5 14.5 -8 12 .1 -1;5 55.2 7 24 .5 1;5 25.1 6 21 1.6 -1;5 36.2 -1 12 1.7 -1;5 40.8 -1 57 1.8 -1;5 32 -0.3 0 2.2 -1;5 47.8 -9 40 2.1 -1;5 35.4 -5 55 2.8 -1
4 35.9 16 31 .9 1;5 26.3 28 36 1.7 -1;3 47.5 24 6 2.9 -1;3 44.9 24 7 3.7 -1;3 45.8 24 22 3.9 -1;3 49.2 24 3 3.6 -1;5 37.6 21 9 3 -1;5 16.7 46 0 .1 0;5 59.5 44 57 1.9 0;5 59.7 37 13 2.6 -1;4 57 33 10 2.7 1;3 24.3 49 52 1.8 0;3 8.2 40 57 2.1 -1;0 8.4 29 5 2.1 -1;1 9.7 35 37 2.1 1;2 3.9 42 20 2.3 1
23 4.8 15 12 2.5 -1;23 3.8 28 5 2.4 1;0 13.2 15 11 2.8 -1;21 44.2 9 53 2.4 1;2 7.2 23 28 2 1;1 54.6 20 48 2.6 0;0 43.6 -17 59 2 1;3 2.3 4 5 2.5 1;22 57.7 -29 37 1.2 0;21 31.6 -5 34 2.9 0;22 5.8 -0.3 0 3 0;21 47 -16 8 2.9 0;20 21 -14 47 3.1 1;9 27.6 -8 40 2 1
12 15.8 -17 33 2.6 -1;12 34.4 -23 24 2.7 0;12 29.9 -16 31 3 0;12 10.1 -22 37 3 1;17 56.6 51 29 2.2 1;17 30.4 52 18 2.8 0;21 18.6 62 35 2.5 0;12 56 38 19 2.9 0;5 32.7 -17 49 2.6 0;5 28.2 -20 46 2.8 0;5 39.6 -34 4 2.6 -1;8 3.6 -40 0 2.3 -1;20 37.5 14 36 3.6 0;20 39.6 15 55 3.8 -1;5 7.8 -5 5 2.8 0`,{sin:Zi,cos:ni,PI:Hh,log10:_b,sqrt:bb,abs:wm,floor:ST}=Math,Wr=Hh/180,wb=[[192.859,27.128],[266.405,-28.936]].map(([i,e])=>new H(ni(e*Wr)*ni(i*Wr),ni(e*Wr)*Zi(i*Wr),Zi(e*Wr)));function Sm(){let i=di(8),e=[],t=[],n=(r,o,a)=>{e.push(r.x,r.y,r.z),t.push(o,a,i())};for(let r of yb.split(/[;\n]/)){let[o,a,u,l,d,h]=r.trim().split(" ").map(Number),p=(o+a/60)*15*Wr,c=u<0||Object.is(u,-0),v=(wm(u)+l/60)*(c?-1:1)*Wr;n(new H(ni(v)*ni(p),ni(v)*Zi(p),Zi(v)),d,h)}for(let r=0;r<5200;r++){let o=2*i()-1,a=i()*2*Hh,u=bb(1-o*o),l=new H(u*ni(a),u*Zi(a),o),d=wm(l.dot(wb[0]));i()>.42+.58*Math.exp(-((d/.22)**2))||n(l,6.2+_b(.003+.997*i())/.5*.92,i()<.25?1:i()<.3?-1:0)}let s=new it;return s.setAttribute("position",new Ne(e,3)),s.setAttribute("st",new Ne(t,3)),s}function Tm(i,e,t,n){let s=(u,l)=>{let d=e-u,h=Zi(l),p=ni(l),c=Zi(t)*h+ni(t)*p*ni(d),v=Zi(d)*p,m=ni(d)*p*Zi(t)-h*ni(t);return[v*ni(n)-m*Zi(n),c,-(m*ni(n)+v*Zi(n))]},r=s(0,0),o=s(Hh/2,0),a=s(0,Hh/2);return i.set(r[0],o[0],a[0],r[1],o[1],a[1],r[2],o[2],a[2])}var jf=new H,Mm=new H;function Am(i,e,t){return e?(jf.set(-t.z,0,t.x).normalize(),Mm.crossVectors(jf,t),i.set(e.dot(jf),e.dot(Mm)).normalize()):i}var{sin:fn,cos:Vs,tan:Qf,PI:qr,max:Em,min:Rm,abs:Mb,exp:kT}=Math,ed=(i,e=1)=>Math.atan2(i,e),Sb=.075,Tb=-.1,Cm=i=>`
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
  vec2 q=d.xz/(e+.10)*vec2(.62,.62)+vec2(uTime*.0032,uTime*.0011);float a=cloud(q),b=cloud(q+sh*.16);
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
  float lod=max(0.,uLod+blur);vec4 s=textureLod(tShore,uv,lod),bare=textureLod(tBare,uv,lod);vec2 nq=uv*vec2(38.,5.);float n3=textureLod(tNoise,nq,0.).r,n4=textureLod(tNoise,nq*5.,0.).g,tone=s.b;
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
}`;function Ab(){let i=[],e=(t,n,s,r,o,a,u=.003,l=.55)=>{for(let d=0;d<t;d++){let h=(d+a)/t*2*qr,p=[],c=[],v=[],m=7;for(let f=0;f<=m;f++){let x=f/m,_=r*fn(qr*Rm(1,.1+x*.9)**.85)**.75,y=n+l*x*x,A=.004+Vs(n+l*x*.5)*s*x,T=u+fn(n+l*x*.45)*s*x;for(let E of[-1,0,1]){let b=.3*_*E*E;p.push(Vs(h)*(A-b*fn(y))-fn(h)*_*E,T+b*Vs(y),fn(h)*(A-b*fn(y))+Vs(h)*_*E),c.push(o,x)}if(f<m)for(let E=0;E<2;E++){let b=f*3+E;v.push(b,b+1,b+3,b+1,b+4,b+3)}}let g=new it;g.setAttribute("position",new Ne(p,3)),g.setAttribute("uv",new Ne(c,2)),g.setIndex(v),g.computeVertexNormals(),i.push(g)}};return e(4,.06,.06,.0125,4,.2,.001,.25),e(8,.2,.062,.0115,0,0),e(8,.48,.058,.011,1,.5),e(7,.78,.051,.01,2,.2),e(6,1.05,.043,.0085,3,.1),e(16,.85,.022,.0016,5,0,.006,.3),e(12,1.15,.024,.0014,5,.4,.006,.2),Zn(i)}function Eb(){let i=[],e=[],t=[],n=(p,c,v,m,g=[0,0,0])=>{[p,c,v].forEach((f,x)=>{i.push(...f),e.push(...m),t.push(g[x])})},s=[.03,.02,.012],r=[.75,.74,.7],o=[.55,.36,.05];for(let p of[-1,1]){let c=[[.2,.04,.1],[.22,.02,.42],[.13,0,.86],[-.1,0,.84],[-.24,.02,.42],[-.22,.04,.1]].map(([m,g,f])=>[m,g,f*p]),v=[.1,.45,.9,.9,.45,.1];n(c[0],c[1],c[5],s,[v[0],v[1],v[5]]),n(c[1],c[4],c[5],s,[v[1],v[4],v[5]]),n(c[1],c[2],c[4],s,[v[1],v[2],v[4]]),n(c[2],c[3],c[4],s,[v[2],v[3],v[4]]);for(let m=0;m<5;m++){let g=.11-m*.048;n([g+.022,0,.85*p],[g-.026,0,.85*p],[g-.012-.018*m,.03,(1.1-.035*Mb(m-1))*p],s,[.9,.9,1.15])}}let a=[[.46,.012,.5],[.4,.04,.5],[.3,.062,.5],[.1,.085,0],[-.15,.075,0],[-.32,.035,0]],u=7,l=([p,c],v)=>[p,.01+c*Vs(v/u*2*qr),c*.95*fn(v/u*2*qr)];for(let p=0;p<5;p++)for(let c=0;c<u;c++){let v=p===0?o:p<2?r:s;n(l(a[p],c),l(a[p+1],c),l(a[p],c+1),v),n(l(a[p+1],c),l(a[p+1],c+1),l(a[p],c+1),v)}n([-.26,.02,.05],[-.26,.02,-.05],[-.56,.01,.15],r),n([-.26,.02,-.05],[-.56,.01,-.15],[-.56,.01,.15],r);let d=new it;d.setAttribute("position",new Ne(i,3)),d.setAttribute("color",new Ne(e,3)),d.setAttribute("aW",new Ne(t,1)),d.computeVertexNormals();let h=new Fe(d,new Zt({side:At,uniforms:{...Te,uBeat:{value:0}},vertexShader:"attribute vec3 color;attribute float aW;uniform float uBeat;varying vec3 vC,vN,vW;void main(){vec3 p=position;float s=sign(p.z);p.y+=uBeat*aW*aW*.62;p.z-=s*abs(uBeat)*aW*aW*.18;vC=color;vN=mat3(modelMatrix)*normalize(normal+vec3(0.,0.,-s*uBeat*aW*.8));vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:Mt+"varying vec3 vC,vN,vW;void main(){vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec3 E=uSkyCol*(.75+.75*N.y)+uSunCol*.8*max(dot(N,uSunAir),0.);vec3 c=mix(vC*E,uSkyCol*vec3(.92,1.,1.06)*.8,.10);gl_FragColor=vec4(c,1.);}"}));return h.frustumCulled=!1,h}function Wh({scene:i,cam:e,gl:t,post:n,life:s,world:r,change:o,canvas:a}){s.W.close=!0,Te.uPadLight.value=.45,r.low=[.25,Ir+.36];let u=s.W,l=bm(),d={tShore:{value:l.full},tBare:{value:l.bare},uStar:{value:new st},uMilky:{value:0},uLod:{value:1.6},uAlt:{value:.5},uCover:{value:0},uFog:{value:0},uMoon:{value:.9},uLimb:{value:new De(1,0)},uSlab:{value:new De}},h=new en(70,1,.05,400),p=new en,c=new dt;h.layers.set(3),h.layers.enable(4),p.layers.set(3);let v=new Rt(4,4,{type:zn,samples:4,generateMipmaps:!0,minFilter:Wt,magFilter:Ct}),m=new Rt(4,4,{type:zn,samples:2}),g="uniform vec2 uSlab;float snowTop(vec2 p){float w=p.y+.7*sin(p.x*.41),a=.5+.24*sin(w*1.05+p.x*.33)+.14*sin(p.x*1.27-w*.62+2.1)+.09*sin(p.x*2.9+w*1.7+.6)+.035*sin(p.x*6.3-w*4.1);return uSlab.y*(.62+.72*a);}",f="varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",x={...Te,...d},_=new Fe(new ts(300,300,300),new Zt({uniforms:x,side:on,depthWrite:!1,vertexShader:f,fragmentShader:Mt+Cm(l)+"varying vec3 vW;void main(){gl_FragColor=vec4(view(normalize(vW-cameraPosition),1.,0.),1.);}"}));_.renderOrder=-10;let y=`vec2(atan(d.x,-d.z)/2.0944+.185,${l.line.toFixed(5)}+(asin(d.y)-.0004)/.250)`,A=new Ea(Sm(),new Zt({uniforms:{...x,uPx:{value:1},uShow:{value:0}},transparent:!0,depthWrite:!1,blending:Mr,vertexShader:Mt+"uniform sampler2D tShore,tBare;uniform mat3 uStar;uniform float uPx,uShow,uCover;attribute vec3 st;varying vec4 vC;varying float vS;void main(){vec3 d=uStar*position;float e=d.y;vec2 uv="+y+";float tree=uv.y<.98?(uLeaves>.5?textureLod(tShore,uv,1.).a:textureLod(tBare,uv,1.).a):0.,air=exp(-.16/max(e+.02,.02)),tw=1.+.35*smoothstep(.35,.05,e)*sin(uTime*(5.+4.*st.z)+st.z*60.);float b=pow(2.512,1.9-st.x)*air*tw*uShow*(1.-tree)*smoothstep(.0,.03,e);vC=vec4(st.y>.5?vec3(1.,.80,.60):st.y<-.5?vec3(.78,.88,1.):vec3(1.,.97,.93),b);vS=uPx*(1.9+2.1*smoothstep(3.4,-1.,st.x));gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+d*140.,1.);gl_PointSize=vS;if(b<.006||e<0.)gl_Position=vec4(2.,2.,2.,1.);}",fragmentShader:"varying vec4 vC;varying float vS;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vC.rgb*vC.a*exp(-r*r*3.2)*smoothstep(1.,.7,r),1.);}"}));A.renderOrder=-9;let T=new it,E=[],b=[],S=170,w=150;for(let Re=0;Re<=S;Re++){let F=.25*560**(Re/S);for(let He=0;He<=w;He++){let ke=(He/w-.5)*2.7;if(E.push(fn(ke)*F,0,-Vs(ke)*F),Re<S&&He<w){let Ue=Re*(w+1)+He;b.push(Ue,Ue+1,Ue+w+1,Ue+1,Ue+w+2,Ue+w+1)}}}T.setAttribute("position",new Ne(E,3)),T.setIndex(b);let R=new Fe(T,new Zt({uniforms:{...x,tMir:{value:m.texture},uMirM:{value:c},uRip:Te.uRip},side:At,vertexShader:Mt+Ai+g+"varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;float d=length(vW.xz);if(uIce<.5)vW.y+=wave(vW.xz,uTime).x*smoothstep(26.,6.,d);else vW.y+=snowTop(vW.xz);gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fragmentShader:Mt+Ai+g+Cm(l)+`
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
        vec3 w=wave(q,uTime);vec2 sl=w.yz;float fine=exp(-d*.40);
        sl+=fine*(.045+.05*uWind)*(texture2D(tNoise,q*2.3+vec2(uTime*.05,uTime*.031)).rg-.5+texture2D(tNoise,q*4.4-vec2(uTime*.06,-uTime*.043)).ba-.5);
        // wind darkens the water in patches
        float gust=smoothstep(.42,.70,texture2D(tNoise,q*vec2(.012,.030)+uTime*.0022).r+uWind*.32-.12);sl+=(.02+.075*uWind)*gust*(texture2D(tNoise,q*vec2(.55,.9)+uTime*.07).rg-.5)*smoothstep(1.,5.,d);
        if(uRain>.01&&d<7.)sl+=rings(q,uTime)*.42*exp(-d*.25);
        for(int i=0;i<8;i++){float age=uTime-uRip[i].z;if(age<0.||age>7.)continue;vec2 o=q-uRip[i].xy;float r=length(o),front=age*.34,b=exp(-pow((r-front)/(.05+.05*age),2.));sl+=o/max(r,.01)*b*sin((r-front)*52.)*uRip[i].w*.24*exp(-age*.6)/(1.+r*1.5);}
        float far=smoothstep(2.,16.,d),sg=(.030+.055*uWind+.03*uRain)*far;sl*=mix(1.,.10,smoothstep(1.5,18.,d))*(1.-.92*smoothstep(12.,40.,d));
        vec3 N=normalize(vec3(-sl.x,1.,-sl.y));float ci=max(dot(-ray,N),.012),F=.02+.98*pow(1.-ci,5.);F*=mix(1.,.80,smoothstep(3.,40.,d)*min(1.,uWind*1.5+.2));
        vec3 R=reflect(ray,N);R.y=abs(R.y)+.0025;R=normalize(R);
        float bl=.7+1.6*far;vec3 re=view(R,0.,bl);if(far>.01){vec3 a=view(normalize(vec3(R.x,R.y+sg*.8,R.z)),0.,bl),b=view(normalize(vec3(R.x,R.y+sg*2.1,R.z)),0.,bl+.5);re=mix(re,re*.40+a*.36+b*.24,far);}
        vec4 pr=uMirM*vec4(vW.x+sl.x*.30,vW.y*0.,vW.z+sl.y*.30,1.);vec2 mu=pr.xy/pr.w*.5+.5;vec4 m=vec4(0.);for(int i=-1;i<=1;i++)m+=texture2D(tMir,clamp(mu+vec2(0.,float(i)*.0022),.002,.998))/3.;re=mix(re,m.rgb,clamp(m.a,0.,1.));
        {vec3 H=normalize(uSunAir-ray);vec2 hs=H.xz/max(H.y,.08);float s2=.0010+.0065*uWind,g2=dot(hs+sl*.8,hs+sl*.8),D=exp(-g2/(2.*s2))/(6.283*s2),sp=textureLod(tNoise,q*vec2(1.9,1.1)/(1.+d*.05)+uTime*vec2(.11,.07),0.).r*textureLod(tNoise,q.yx*vec2(1.3,2.3)/(1.+d*.05)-uTime*vec2(.09,.05),0.).g;
          sp=mix(smoothstep(.22,.42,sp)*2.4,1.,smoothstep(8.,40.,d));re+=uSunCol*min(D*.010,3.)*sp*smoothstep(.0,.05,uSunAir.y);}
        vec3 T=refract(ray,N,.75),body=(uSkyCol*1.5+uSunCol*.62*max(uSunAir.y,0.))*vec3(.026,.0155,.0055)*(1.+.8*max(dot(T,-uSun),0.));
        vec3 c=mix(body,re,F);
        float hz=1.-exp(-d*.030);c=mix(c,uSkyCol*1.18,hz*uFog*.96);
        if(uSnowfall>.01)c+=uSkyCol*.0;
        gl_FragColor=vec4(c,1.);
      }`}));for(let Re of[_,R,A])Re.frustumCulled=!1,Re.layers.set(4),i.add(Re);let D=i.children.find(Re=>Re.isGroup&&Re.children.length===8),[,,B,,U,,,G]=D.children,k=Re=>Re.traverse(F=>{F.isMesh&&F.layers.enable(3)});k(B),U.children.slice(0,2).forEach(k),k(G);for(let Re of["loon","turtle","frog","beaver"])u[Re].group&&k(u[Re].group);let Y=mi(Ab(),$e({vd:Ai+"uniform float uBloom;",v:"vec3 o=M[3].xyz;float gs=smoothstep(0.,.16,uPads*1.16-.93);vec3 l=P-o;float bl=uv.x>3.5&&uv.x<4.5?1.:uBloom;l.xz*=mix(.30,1.,bl);l.y*=mix(1.35,1.,bl);N=normalize(mix(vec3(N.x,.3,N.z),N,bl));P=o+l*gs;P.y+=wave(o.xz,uTime).x+.003;if(gs<.02)P=vec3(0.,60.,0.);vX.xy=uv;",f:`
    float t=vX.y,k=vX.x;if(k<3.5){alb=mix(vec3(.60,.61,.52),vec3(.74,.74,.73),smoothstep(.0,.5,t));alb=mix(alb,vec3(.74,.60,.62),.18*smoothstep(1.5,.0,k)*smoothstep(.4,1.,t));tr=vec3(.46,.47,.42);gl=.12;ao=mix(.55,1.,t)*mix(1.,.86,k/4.);}
    else if(k<4.5){alb=mix(vec3(.10,.14,.04),vec3(.15,.09,.045),t);gl=.3;}else{alb=mix(vec3(.62,.34,.03),vec3(.80,.52,.05),t);tr=alb*.4;gl=.1;ao=.9;}`}),Df.map((Re,F)=>({p:[Re.x,0,Re.z],r:[0,Re.yaw,0],s:Re.R*(1.02+.1*(F%3))})),[3]);i.add(Y);let V=new Cn,$=new Rn(-1,1,1,-1,0,1),ee={...x,tA:{value:v.texture},uRes:{value:new De},uTan:{value:.7},uPD:{value:.6},uRot:{value:new st},uE:{value:new H},uFw:{value:new H(0,0,-1)},uExp:{value:1},uDa:{value:0},uGrain:{value:1},uFall:{value:new De}},K=new it;K.setAttribute("position",new Ne([-1,-1,0,3,-1,0,-1,3,0],3));let te=new Fe(K,new Nt({uniforms:ee,depthTest:!1,depthWrite:!1,transparent:!0,vertexShader:"varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Mt+Ai+g+`
      varying vec2 u;uniform float uDa,uGrain;uniform sampler2D tA;uniform vec2 uRes,uFall;uniform float uTan,uPD,uExp;uniform mat3 uRot;uniform vec3 uE,uFw;
      vec3 curve(vec3 x){x*=.72;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
      vec3 grade(vec3 c){c*=uExp;vec2 v=(u-.5)*vec2(1.,.82);c*=1.-.62*dot(v,v)*1.1;c=curve(c);c=mix(c,c*c*(3.-2.*c),.42);return pow(c,vec3(1./2.2));}
      vec3 at(vec2 p){return textureLod(tA,p,0.).rgb+max(textureLod(tA,p,5.).rgb-1.4,0.)*.10+max(textureLod(tA,p,7.).rgb-1.2,0.)*.08;}
      void main(){
        vec3 d=uRot*vec3((u*2.-1.)*vec2(uRes.x/uRes.y,1.)*uTan,-1.),P=uE+d*(uPD/max(dot(d,uFw),.05));
        float px=uPD*2.*uTan/uRes.y*1.2,x=dot(P.xz,vec2(-uFw.z,uFw.x)),h=P.y;vec3 c;float a=1.;
        if(uIce<.5){
          // the water climbs a little on the glass, and its edge bends the light
          h-=wave(P.xz,uTime).x+.0011*sin(x*31.+uTime*.7)*sin(x*13.-uTime*.43);
          if(h<-.0075){if(uDa<.01)discard;gl_FragColor=vec4(0.,0.,0.,uDa);return;}
          float f=.0062,b=1.-smoothstep(0.,f,h);vec2 q=u;q.y+=b*b*.055;q.x+=.010*b*sin(x*60.+uTime*.8);
          c=at(q);c*=mix(1.,.40,b*smoothstep(-.001,.0012,h))*mix(1.,.72,smoothstep(.0022,.0,abs(h-.0060)));
          vec3 rim=at(vec2(u.x,min(.98,u.y+.20)))*1.05;c=mix(c,rim,smoothstep(.0014+px,.0002,abs(h+.0006))*.85);
          c=grade(c);a=h>0.?1.:smoothstep(-.0070,-.0004,h)*mix(.30,1.,smoothstep(-.0016,.0,h));
        }else{
          // a cut through snow and ice: snow, then white ice with fine bubbles, then clear dark ice with threads of bubbles
          float sn=snowTop(P.xz),I=uSlab.x+.006*sin(x*5.+1.)+.004*sin(x*17.),n=fbm(vec3(x*3.2,h*9.,1.)),g=fbm(vec3(x*160.,h*160.,4.));vec3 L=uSkyCol*1.0+uSunCol*.26*max(uSunAir.y,0.);
          float edge=smoothstep(-px*.8,px*.8,h-sn);if(edge>=1.){c=at(u);a=1.;}
          else if(h>0.){c=L*mix(vec3(.50,.58,.70),vec3(.80,.84,.90),smoothstep(0.,sn,h))*(.88+.24*g);}
          else if(h>-I){float t=-h/I,mk=smoothstep(.40,.14,t+.22*(n-.5));vec3 clear=mix(vec3(.150,.190,.180),vec3(.046,.064,.054),smoothstep(.1,1.,t))*(.72+.56*n);
            vec2 q=vec2(x/.030,h/.050);float col=floor(q.x),ch=hash(vec2(col,1.7)),cx=(ch-.5)*.6;q.y+=ch*13.;float row=floor(q.y),rh=hash(vec2(col,row)),len=.05+.22*pow(hash(vec2(row,col+5.)),2.);vec2 o=vec2(fract(q.x)-.5-cx+.05*sin(h*60.+ch*20.),fract(q.y)-.5);
            float thread=step(.80,ch)*step(rh,.62)*smoothstep(.085,.02,abs(o.x))*smoothstep(len,len*.6,abs(o.y));
            vec2 f=vec2(x,h)/.013,fi=floor(f);float fine=step(.86,hash(fi))*smoothstep(.24,.10,length(fract(f)-.5-.5*(vec2(hash(fi+3.),hash(fi+7.))-.5)));
            c=L*mix(clear,vec3(.56,.62,.66)*(.80+.40*g),mk*.80);c+=L*(.16*thread*(1.-mk)+.10*fine*mix(.25,1.,mk));
            float cc=floor(x/.46),kh=hash(vec2(cc,9.)),kx=(cc+.2+.6*kh)*.46+(kh-.5)*.9*h+.012*vn(vec3(h*30.,cc,2.));c+=L*.13*step(.45,kh)*smoothstep(.0045,.0,abs(x-kx))*smoothstep(1.,.55,t)*vn(vec3(h*70.,cc,6.));c*=mix(1.,.60,smoothstep(.90,1.,t));}
          else{if(uDa<.01)discard;gl_FragColor=vec4(0.,0.,0.,uDa);return;}
          if(edge>0.&&edge<1.)c=mix(c,at(u),edge);
          c=grade(c);a=smoothstep(-I-px,-I+px,h);
        }
        if(h>0.){ // rain and snow in the air
          vec2 q=u*uRes/uRes.y;float r=0.;
          if(uFall.x>.02)for(int i=0;i<3;i++){float f=float(i),z=26.+17.*f;vec2 g=vec2(q.x+q.y*(.05+.10*uWind),q.y+uTime*(1.9-.35*f))*vec2(z*2.4,z*.16);g.y+=hash(vec2(floor(g.x),f))*17.;vec2 id=floor(g);vec2 o=fract(g)-.5;r+=step(hash(id+f*9.),uFall.x*.42)*smoothstep(.09,.0,abs(o.x+.2*(hash(id+4.)-.5)))*smoothstep(.5,.1,abs(o.y))*(.26-.06*f);}
          c=mix(c,vec3(.80,.84,.86)*clamp(uExp*uSkyCol*.8,.12,1.),min(r,.5)*.55);
          float s1=0.;if(uFall.y>.02)for(int i=0;i<5;i++){float f=float(i),z=7.+6.*f;vec2 g=vec2(q.x+.06*sin(uTime*.6+f*2.+q.y*3.)+uTime*uWind*.12,q.y+uTime*(.34-.045*f))*z+f*5.;vec2 id=floor(g),o=fract(g)-.5-.55*(vec2(hash(id+2.),hash(id+6.))-.5);float R=(.07+.05*hash(id))*(1.+.4*f*.25);s1+=step(hash(id+f*7.),uFall.y*.62)*smoothstep(R,R*.35,length(o));}
          c=mix(c,vec3(clamp(dot(uSkyCol,vec3(.3,.6,.1))*uExp*1.10,0.,.93))*vec3(.985,.99,1.),min(s1,1.)*.80);
        }
        c+=(fract(sin(dot(gl_FragCoord.xy+fract(uTime)*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*.014*uGrain;
        float da=uDa,A=1.-(1.-a)*(1.-da);gl_FragColor=vec4(c*a/max(A,1e-3),A);
      }`}));te.frustumCulled=!1,V.add(te);let oe=Eb(),L={t:0,on:0,wait:25,b:0};oe.layers.set(3),oe.visible=!1,i.add(oe);let le=new De,q=new pn(0,0,0,"YXZ"),j=.6,ne=.5,_e=()=>u.here.eagle&&u.dark<.6&&r.w.fog<.5&&r.w.rain<.5,xe=oe.position,ze=(Re=Math.random()<.5?-1:1)=>{_e()&&!L.on&&(L.on=1,L.t=16,L.s=Re)};return{cut:{low:.64,mirror:[.28,.58],high:.38},targets:[v,m],start:{},barAt:"bottom",A:d,stars:A,fly:ze,bright:()=>(r.alt??1)>-.05?ee.uExp.value*ne:0,ui(Re){Re.append(...Oh(r,o),...sm(s,F=>{F==="Beaver"?u.beaver.call(r.env.iced?"cross":["surface","slap","carry"][L.b++%3]):F!=="Eagle"?s.call(F):ze()},F=>F!=="Eagle"||_e()))},step(Re){if(u.eagle.want=!1,L.t+=Re,!L.on){(L.wait-=Re)<0&&_e()&&(L.on=1,L.t=0,L.s=Math.random()<.5?-1:1),oe.visible=!1;return}let F=L.s*(-88+2.05*L.t),He=L.s*L.t*.46,ke=21,Ue=14.5+2.6*fn(L.t*.06)+1.1*fn(L.t*.21);if(L.t>88){L.on=0,L.wait=90+200*Math.random();return}xe.set(F+ke*Vs(He),Ue,-54+ke*.8*fn(He));let X=ed(Vs(He)*L.s*.8,-fn(He)*L.s)*-1;oe.rotation.set(-.4*L.s,X,0,"YXZ"),oe.visible=!0;let be=L.t%11,pe=et(be,0,.4)*(1-et(be,1.5,2.1));oe.material.uniforms.uBeat.value=.1+.02*fn(L.t*1.7)+pe*.75*fn(L.t*2*qr*2.7)},camera(Re,F){let He=Re.aspect<1?-.02:-.035;Re.position.set(.01*fn(F*.23),-.075,.01*fn(F*.17)),Re.rotation.set(He,Tb+.003*fn(F*.19),0,"YXZ"),Re.updateMatrixWorld()},over(Re,F=!0,He=0){t.getDrawingBufferSize(le),n.out&&le.set(n.out.width,n.out.height),ee.uGrain.value=n.out?0:1;let ke=le.x,Ue=le.y;(v.width!==ke||v.height!==Ue)&&(v.setSize(ke,Ue),m.setSize(ke>>1,Ue>>1));let X=Te.uIce.value>.5?r.env.ice:0,be=Ue*He*(X?.3:1)|0;v.scissorTest=He>0,v.scissor.set(0,be,ke,Ue-be);let pe=e.fov*qr/360;j=X?1.9:.62;let ve=.1*Qf(pe),We=Sb+(X?.02+.21*r.env.snow:0),Ae=-ed(We/j)-ed(ve);h.fov=e.fov,h.aspect=e.aspect,h.updateProjectionMatrix(),h.position.set(e.position.x,We+(X?0:.35*y0(0,-.3,Re)),e.position.z),h.rotation.set(Ae,e.rotation.y,.0022*fn(Re*.5),"YXZ"),h.updateMatrixWorld(),p.position.set(h.position.x,-h.position.y,h.position.z),p.rotation.set(-h.rotation.x,h.rotation.y,-h.rotation.z,"YXZ"),p.fov=h.fov,p.aspect=h.aspect,p.near=.05,p.far=400,p.updateProjectionMatrix(),p.updateMatrixWorld(),c.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse),d.uAlt.value=r.alt??.5,d.uCover.value=r.w.cloud,d.uFog.value=r.w.fog,d.uMoon.value=r.season==="now"?r.moon?.lit??.9:.95,Am(d.uLimb.value,r.sunDir,Te.uSunAir.value);let N=Ee(Te.uSunCol.value.y/.135,0,1)*Te.uNight.value,C=A.material.uniforms;ee.uDa.value=.34*N,Tm(d.uStar.value,r.lst||0,43.98*qr/180,Ir),d.uMilky.value=(1-et(r.alt??0,-.3,-.2))*(1-.97*et(N,.02,.5))*(1-r.w.fog),C.uShow.value=1.1*(1-et(r.alt??0,-.26,-.08))*(1-.62*et(N,.02,.6))*(1-et(r.w.cloud,.15,.9))*(1-r.w.fog),C.uPx.value=Ue/900,A.visible=C.uShow.value>.002;let M=Em(.0045,Te.uSkyCol.value.x*.3+Te.uSkyCol.value.y*.6+Te.uSkyCol.value.z*.1)/Te.uPass.value;ne=M,ee.uExp.value=Rm(11,.92*(.87/M)**.7)*(X?1-.3*r.env.snow:1),ee.uRes.value.set(ke,Ue),ee.uTan.value=Qf(pe),d.uLod.value=Math.log2(2*Qf(pe)/Ue/(.25/512)),ee.uPD.value=j,ee.uRot.value.setFromMatrix4(h.matrixWorld),ee.uE.value.copy(h.position),ee.uFw.value.set(-fn(h.rotation.y),0,-Vs(h.rotation.y)),d.uSlab.value.set(Em(.05,X),.16*r.env.snow),ee.uFall.value.set(r.w.rain,r.w.snow);let P=Te.uPass.value;Te.uSkyCol.value.multiplyScalar(1/P);let J=Te.uMir.value;F&&(Te.uMir.value=5,t.setRenderTarget(m),t.setClearColor(0,0),t.clear(),t.render(i,p)),Te.uMir.value=4,t.setRenderTarget(v),t.clear(),t.render(i,h),Te.uMir.value=J,t.setRenderTarget(n.out),t.render(V,$),Te.uSkyCol.value.multiplyScalar(P)}}}var{round:Hs,floor:Dm,min:vs,max:Ni,abs:Pm,cos:Cb,sqrt:Nm,PI:Rb}=Math,Xh=864e5,Fm=Date.UTC(1940,0,1),Um=43.98,zm=-69.62,Vn=(i,e,t)=>Hs((Date.UTC(i,e-1,t)-Fm)/Xh),Yr=i=>new Date(Fm+i*Xh),ea=i=>Yr(i).toISOString().slice(0,10),ul=i=>Vn(...i.split("-").map(Number)),Xr=(i,e={month:"long",day:"numeric",year:"numeric"})=>Yr(i).toLocaleDateString("en-US",{timeZone:"UTC",...e}),Gs=i=>`${Hs(i*9/5+32)} \xB0F`,jo=i=>`${Ni(1,Hs(i/.0254))} in`,ar=(i,e={},t)=>{let n=document.createElementNS("http://www.w3.org/2000/svg",i);for(let s in e)n.setAttribute(s,e[s]);return t?.append(n),n},Be={n:0},km=["hi","lo","mean","snow","rain","cloud","wind","water","ice","cover"],Pb="temperature_2m_mean,temperature_2m_max,temperature_2m_min,snowfall_sum,precipitation_sum,cloud_cover_mean,wind_speed_10m_max",Om="https://archive-api.open-meteo.com/v1/archive",rd=()=>{let i=Ns();return Vn(i.year,i.month,i.day)};function Lb(i){let e=atob(i),t=e.length/7,n=Ni(t,rd())+400;for(let s of km)Be[s]=new Float32Array(n);Be.n=Be.archive=t;for(let s=0;s<t;s++){let r=o=>e.charCodeAt(s*7+o);Be.mean[s]=r(0)/2-45,Be.hi[s]=r(1)/2-45,Be.lo[s]=r(2)/2-45,Be.snow[s]=r(3)/4,Be.rain[s]=(r(4)/20)**2,Be.cloud[s]=r(5)/100,Be.wind[s]=r(6)}}function Lm(i){let e=ul(i.time[0]),t=i.temperature_2m_mean,n=t.findLastIndex(Number.isFinite);if(!(e>Be.n))for(let s=Ni(0,Be.archive-e);s<=n;s++){let r=e+s;if(Be.n=Ni(Be.n,r+1),!Number.isFinite(t[s])){for(let o of km)Be[o][r]=Be[o][r-1];continue}Be.mean[r]=t[s],Be.hi[r]=i.temperature_2m_max[s],Be.lo[r]=i.temperature_2m_min[s],Be.snow[r]=i.snowfall_sum[s]||0,Be.rain[r]=i.precipitation_sum[s]||0,Be.cloud[r]=(i.cloud_cover_mean[s]??50)/100,Be.wind[r]=i.wind_speed_10m_max[s]||10}}async function Ib(i){if(!i?.cloud_cover_mean)return;let e=ul(i.time[0]);e>Be.n&&await fetch(`${Om}?latitude=${Um}&longitude=${zm}&start_date=${ea(Be.n)}&end_date=${ea(e-1)}&daily=${Pb}&timezone=America%2FNew_York`,{signal:AbortSignal.timeout(2e4),referrerPolicy:"no-referrer"}).then(t=>t.ok?t.json():null).then(t=>{t?.daily&&Lm(t.daily)}).catch(()=>{}),Lm(i),Bm()}var od=i=>{let e=Yr(i);return Hs((e-Date.UTC(e.getUTCFullYear(),0,1))/Xh)+1};function Bm(){gh(Array.from({length:Be.n},(i,e)=>({t:Be.mean[e],snowfall:Be.snow[e],rain:Be.rain[e],doy:od(e)})),(i,e,t,n)=>{Be.water[i]=e,Be.ice[i]=t,Be.cover[i]=n},.18)}var Qo=new Map;function qh(i){if(!Qo.has(i)){let e={v:null};Qo.set(i,e),Qo.size>40&&Qo.delete(Qo.keys().next().value);let t=`${i<rd()-60?Om:"https://api.open-meteo.com/v1/forecast"}?latitude=${Um}&longitude=${zm}&start_date=${ea(i)}&end_date=${ea(i+1)}&hourly=temperature_2m,cloud_cover,precipitation,snowfall,wind_speed_10m&timezone=GMT&timeformat=unixtime`;fetch(t,{signal:AbortSignal.timeout(2e4),referrerPolicy:"no-referrer"}).then(n=>n.ok?n.json():null).then(n=>{let s=n?.hourly;s?.temperature_2m?.slice(0,29).every(Number.isFinite)&&(e.v=s)}).catch(()=>{})}return Qo.get(i).v}var td=i=>i>.08?Ee(.16+.42*Nm(i/3),0,1):0,nd=i=>i>.05?Ee(.28+.6*Nm(i/2),0,1):0,id={fog:0,storm:0};function Im(i,e,t){let n=!t&&qh(i);if(n){let c=Yr(i),v=Ee((Af(c.getUTCFullYear(),od(i),e)/1e3-n.time[0])/3600,0,n.time.length-1.001),m=Dm(v),g=v-m,f=A=>de(n[A][m]??0,n[A][m+1]??0,g),x=f("snowfall"),_=f("precipitation"),y=Ni(nd(x),x>.05?0:td(_));return{...id,cloud:Ni(f("cloud_cover")/100,y>.2?.92:0),snow:nd(x),rain:x>.05?0:td(_),wind:Ee(f("wind_speed_10m")/40,.04,1),air:f("temperature_2m"),kmh:f("wind_speed_10m")}}let s=Be.rain[i],r=Be.snow[i],o=Be.wind[i]*.62,a=t?Be.mean[i]:(Be.hi[i]+Be.lo[i])/2-(Be.hi[i]-Be.lo[i])/2*Cb((e-3.5)/24*2*Rb);if(t)return{...id,cloud:Be.cloud[i],rain:r>.4||s<1?0:Ee(s/26,.12,.85),snow:r>.4?Ee(r/14,.2,1):0,wind:Ee(o/40,.04,1),air:a,kmh:o};let u=s>.6,l=Ee(.12+s/18,0,1),d=(i*7.31+13.7)%24,h=vs(Pm(e-d),24-Pm(e-d)),p=u&&h<12*l?1:0;return{...id,cloud:p?Ni(.9,Be.cloud[i]):Be.cloud[i],rain:p&&r<.4?td(s/24/l):0,snow:p&&r>=.4?nd(r/24/l):0,wind:Ee(o/40,.04,1),air:a,kmh:o}}var Db=(i,e)=>(i.snow>.05?i.snow>.75?"heavy snow":"snow":i.rain>.05?i.rain>.72?"heavy rain":i.rain<.3?"light rain":"rain":i.cloud>.85?"cloudy":i.cloud>.3?e?"some clouds":"sun and clouds":e?"clear":"sun")+(i.kmh>38?", strong wind":"");function sd(){let i=[];for(let e=1940;Vn(e,11,1)<Be.n;e++){let t=Vn(e,7,1),n=vs(Vn(e+1,7,1),Be.n),s={y:e,seg:[],days:0,top:0,at:t},r=-1;for(let o=t;o<=n;o++){let a=o<n?Be.ice[o]:0;a>.01?(r<0&&(r=o),s.days++,a>s.top&&(s.top=a,s.at=o)):r>=0&&(s.seg.push([r,o-1]),r=-1)}s.first=s.seg[0]?.[0],s.last=s.seg.at(-1)?.[1],s.open=s.last===Be.n-1,s.now=Vn(e+1,7,1)>Be.n,i.push(s)}return i}function Vm(i){let{world:e,life:t,fade:n,canvas:s,manual:r}=i;if(document.head.append(qe("style",{textContent:`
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
.phone #list{inset:0;bottom:0!important;width:auto;z-index:6;border-radius:0;font-size:15px;padding:max(0px,env(safe-area-inset-top)) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)}.phone #list td{padding:9px 8px}.phone #list th{padding:10px 8px;top:52px}.phone #list .close{display:block;position:sticky;top:0;width:100%;min-height:52px;background:#1d160d;font-size:16px;font-weight:600;text-align:left;padding:0 8px;z-index:1}`})),!window.WEATHER_DAYS)return document.body.append(qe("p",{id:"day",textContent:"The weather table (weather.js) is missing."})),{};Lb(window.WEATHER_DAYS),Bm();let o=Wh(i),a=!0,u=w=>n(()=>{a=w,Te.uPadLight.value=w?.45:1});e.onSeason=null;let l={i:0,h:12,frac:0,live:!0,play:null,faded:-9,t:0},d=()=>vs(Be.n-1,rd());l.i=d();let h=(w,R)=>{let D=Ee(w,0,Be.n-1),B=Ni(0,D-1),U=Be.ice[B]>0==Be.ice[D]>0,G=U?R:R<.5?0:1,k=V=>de(Be[V][B],Be[V][D],G),Y=k("ice");return{water:k("water"),ice:Y,snow:Y>0?Ee(k("cover")/.12,0,.9):0,deep:k("cover"),doy:od(D)}},p=()=>{let w=Yr(l.i),R=l.play==="year",D=R?l.frac:l.h/24,B=Im(l.i,l.h,R),U=h(l.i,D);U.air=B.air,e.past={year:w.getUTCFullYear(),doy:U.doy,frac:D,env:U,wx:B},e.hour=l.h,e.year()},c=w=>w.ice>.01;function v(w,R=l.h,D=null){l.i=Ee(w,1,Be.n-1),l.h=R,l.frac=l.h/24,l.live=!1,l.play=D,l.faded=l.t,e.season=e.weather="now",qh(l.i),n(()=>{p(),t.season(e.env,!0)}),A()}function m(){l.live=!0,l.play=null,l.i=d(),l.faded=l.t,n(()=>{e.past=null,e.season=e.weather=e.hour="now",e.year(),t.season(e.env,!0)}),A()}function g(w){l.play===w?(l.play=null,w==="year"&&qh(l.i)):(l.live&&v(d(),e.h,w),l.play=w,l.frac=l.h/24,w==="year"&&(l.i>Be.n-5&&v(l.i-365,12,w),l.h=12)),A()}let f=qe("b"),x=qe("p"),_=qe("p"),y=qe("div",{id:"day"},f,x,_);document.body.append(y);function A(){y.className=a?o.bright()>.46?"dark":"":"under";let w=e.dim>.6,R=e.env,D=l.i,B=l.live?null:e.past?.wx,U=e.env.iced?`Ice ${jo(R.ice)}${(e.past?.env.deep??0)>.02?`, snow on the ice ${jo(e.past.env.deep)}`:""}`:`Water ${Gs(R.water)}`,G=Ns(),k=un()?"short":"long";if(f.textContent=Xr(l.live?Vn(G.year,G.month,G.day):D,{weekday:k,month:k,day:"numeric",year:"numeric"}),l.live)x.textContent=`${ol(e.h)}, now${e.live?`: ${e.live.name}, ${Gs(e.live.air)}`:""}`,_.textContent=U;else if(l.play==="year")x.textContent=`High ${Gs(Be.hi[D])}, low ${Gs(Be.lo[D])}`,_.textContent=U;else{let Y=w&&e.moon?.alt>0&&B.cloud<.85?`, moon ${Hs(e.moon.lit*100)}% lit`:"";x.textContent=`${ol(l.h)}, ${Db(B,w)}, ${Gs(B.air)}${Y}`,_.textContent=`High ${Gs(Be.hi[D])}, low ${Gs(Be.lo[D])}. ${U}`}T.show?.()}let T={};function E(w){w.classList.add("days");let R=sd(),D=null,B=null,U=qe("input",{type:"date",min:"1940-01-02",ariaLabel:"Date"});U.addEventListener("change",()=>{U.value>=U.min&&U.value<=U.max&&v(ul(U.value))});let G=(Q,Z,ce)=>qe("button",{type:"button",textContent:Q,ariaLabel:ce||Q,onclick:ae=>{Z(),ae.currentTarget.blur()}}),k=Q=>{let Z=Yr(l.i),ce=Z.getUTCFullYear()+Q,ae=Z.getUTCMonth(),he=vs(Z.getUTCDate(),new Date(Date.UTC(ce,ae+1,0)).getUTCDate());v(Vn(ce,ae+1,he))},Y=qe("input",{type:"range",min:0,max:23.95,step:.05,ariaLabel:"Time",oninput:()=>{l.h=+Y.value,l.play=null,l.live?v(d(),l.h):(p(),A())},onchange:()=>Y.blur()}),V=qe("output"),$=G("Play the day",()=>{g("day"),l.play&&ms()}),ee=G("Play the year",()=>{g("year"),l.play&&ms()}),K=G("Today",m),te=(Q,Z=1)=>{let ce=1;for(let ae=1;ae<Be.n;ae++)Be[Q][ae]*Z>Be[Q][ce]*Z&&(ce=ae);return ce},oe=qe("select",{ariaLabel:"Records"}),L=[["Hottest day","hi",1,14,Q=>Gs(Q)],["Coldest day","lo",-1,7.5,Q=>Gs(Q)],["Most rain","rain",1,12,Q=>`${(Q/25.4).toFixed(1)} in`],["Most snow","snow",1,12,Q=>`${Hs(Q/2.54)} in`],["Strongest wind","wind",1,12,Q=>`${Hs(Q/1.609)} mph`],["Thickest ice","ice",1,12,Q=>jo(Q)]].map(([Q,Z,ce,ae,he])=>{let we=te(Z,ce);return{i:we,h:ae,t:`${Q}: ${he(Be[Z][we])}, ${Xr(we)}`}});oe.append(qe("option",{textContent:"Records since 1940",value:""}),...L.map((Q,Z)=>qe("option",{textContent:Q.t,value:Z}))),oe.onchange=()=>{let Q=L[oe.value];oe.value="",oe.blur(),Q&&v(Q.i,Q.h)};let le=qe("select",{ariaLabel:"View"},qe("option",{textContent:"At the waterline",value:"1"}),qe("option",{textContent:"Under the water",value:""}));le.onchange=()=>{u(!!le.value),le.blur()};let q=qe("div",{id:"list",hidden:!0}),j=G("Table",()=>{q.hidden=!q.hidden,q.style.bottom=w.offsetHeight+12+"px",j.setAttribute("aria-pressed",!q.hidden)}),ne=ar("svg",{id:"ice",tabindex:0,role:"img","aria-label":"Ice on the pond in each winter since 1940. Use the arrow keys to move and Enter to open a day."}),_e=qe("div",{id:"tip",hidden:!0});w.append(U,qe("div",{className:"set",role:"group",ariaLabel:"Day"},G("\u2212",()=>v(l.i-1),"One day back"),qe("span",{textContent:"Day"}),G("+",()=>v(l.i+1),"One day on")),qe("div",{className:"set",role:"group",ariaLabel:"Year"},G("\u2212",()=>k(-1),"One year back"),qe("span",{textContent:"Year"}),G("+",()=>k(1),"One year on")),qe("label",{className:"time"},"Time",Y,V),$,ee,le,oe,K,qe("div",{className:"head"},qe("b",{textContent:"Ice on the pond, every winter since 1940"}),qe("span",{textContent:`Calculated from the weather. ${Gr()?"Tap":"Click on"} a day to see it.`}),j),ne),document.body.append(_e,q),w.append(qe("a",{className:"credit",href:"https://open-meteo.com/",target:"_blank",rel:"noreferrer",textContent:"Weather: ERA5, Copernicus Climate Change Service, by Open-Meteo"}));let xe=4,ze=124,Re=40,F=[11,12,1,2,3,4,5],He={w:0,slot:0},ke=["Nov","Dec","Jan","Feb","Mar","Apr"],Ue,X,be=[],pe=(Q,Z)=>xe+(Z-Vn(Q.y,11,1))/181.25*ze,ve=Q=>Re+(Q+.5)*He.slot;function We(){ne.replaceChildren();let Q=ne.clientWidth||w.clientWidth-40;He.w=Q,He.slot=(Q-Re-6)/R.length;let Z=vs(24,Ni(2,He.slot-Ni(2,He.slot*.2)));F.forEach((ce,ae)=>{let he=xe+(Date.UTC(ce>6?2001:2002,ce-1,1)-Date.UTC(2001,10,1))/Xh/181.25*ze;ar("path",{d:`M${Re} ${Hs(he)+.5}H${Q-6}`,stroke:"#f3ead8","stroke-opacity":.16},ne),ae<6&&(ar("text",{x:0,y:he+ze/12+4},ne).textContent=ke[ae])}),be=R.map((ce,ae)=>{let he=ar("g",{fill:"#4f9fe0"},ne);for(let[we,Pe]of ce.seg){let Ie=Ni(xe,pe(ce,we)),ye=vs(xe+ze,pe(ce,Pe+1));ye>Ie&&ar("rect",{x:(ve(ae)-Z/2).toFixed(2),y:Ie.toFixed(1),width:Z.toFixed(2),height:Ni(1.2,ye-Ie).toFixed(1),rx:vs(3,Z/3,(ye-Ie)/2).toFixed(2)},he)}return ce.y%10===0&&(ar("text",{x:ve(ae),y:xe+ze+17,"text-anchor":"middle"},ne).textContent=ce.y),he}),X=ar("circle",{r:4,fill:"none",stroke:"#fff","stroke-width":1.5,visibility:"hidden"},ne),Ue=ar("circle",{r:5,fill:"#d9930c",stroke:"#140f09","stroke-width":2},ne),N()}let Ae=Q=>{let Z=Yr(Q);return Z.getUTCFullYear()-(Z.getUTCMonth()<6?1:0)-1940},N=()=>{let Q=Ee(Ae(l.i),0,R.length-1);Ue.setAttribute("cx",ve(Q)),Ue.setAttribute("cy",Ee(pe(R[Q],l.i+l.frac),xe-2,xe+ze+3))},C=Q=>`Winter ${Q.y}\u2013${String(Q.y+1).slice(2)}`,M=Q=>Q.seg.length?`Ice from ${Xr(Q.first,{month:"long",day:"numeric"})} ${Q.open?"until now":"to "+Xr(Q.last,{month:"long",day:"numeric"})}`:Q.now?"No ice yet":"No ice";function P(Q,Z,ce,ae){if(D!==null&&be[D]?.setAttribute("fill","#4f9fe0"),D=Q,Q===null){_e.hidden=!0,X.setAttribute("visibility","hidden");return}let he=R[Q];Z=Ee(Z,Vn(he.y,11,1),vs(Be.n-1,Vn(he.y+1,5,1))),B=[Q,Z],be[Q].setAttribute("fill","#8cc4f2"),X.setAttribute("visibility","visible"),X.setAttribute("cx",ve(Q)),X.setAttribute("cy",pe(he,Z+.5)),_e.replaceChildren(qe("b",{textContent:`${Xr(Z)}: ${Be.ice[Z]>.01?`ice ${jo(Be.ice[Z])}`:"no ice"}`}),qe("div",{textContent:`${C(he)}. ${M(he)}`}),...he.seg.length?[qe("div",{textContent:`${he.days} ${he.days===1?"day":"days"} with ice, up to ${jo(he.top)} thick`})]:[]),_e.hidden=!1;let we=ne.getBoundingClientRect(),Pe=we.left+(ce??ve(Q)),Ie=_e.offsetWidth;_e.style.left=Ee(Pe-Ie/2,8,innerWidth-Ie-8)+"px",_e.style.top=we.top-_e.offsetHeight-10+"px"}let J=Q=>{let Z=ne.getBoundingClientRect(),ce=Ee(Dm((Q.clientX-Z.left-Re)/He.slot),0,R.length-1),ae=Vn(R[ce].y,11,1)+Hs((Q.clientY-Z.top-xe)/ze*181.25-.5);return[ce,ae]};ne.addEventListener("pointermove",Q=>{let[Z,ce]=J(Q);P(Z,ce)}),ne.addEventListener("pointerleave",()=>P(null)),ne.addEventListener("blur",()=>P(null)),ne.addEventListener("click",Q=>{let[Z,ce]=J(Q);P(Z,ce),v(B[1],l.live?12:l.h),Gr()&&P(null)}),ne.addEventListener("keydown",Q=>{let Z={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-7],ArrowDown:[0,7]}[Q.key];if(Q.key==="Enter"&&B)return v(B[1],l.live?12:l.h);if(!Z)return;Q.preventDefault();let ce=D??Ee(Ae(l.i),0,R.length-1),ae=Ee(ce+Z[0],0,R.length-1),he=(B?.[1]??R[ce].at)-Vn(R[ce].y,11,1);P(ae,Vn(R[ae].y,11,1)+he+Z[1])});let W=()=>{let Q=Z=>{let ce={month:"short",day:"numeric"};return qe("tr",{},qe("td",{},qe("button",{type:"button",textContent:`${Z.y}\u2013${String(Z.y+1).slice(2)}`,onclick:()=>{v(Z.seg.length?Z.at:vs(Vn(Z.y+1,1,20),Be.n-1),12),un()&&(j.click(),ms())}})),...[Z.seg.length?Xr(Z.first,ce):Z.now?"no ice yet":"no ice",Z.seg.length?Z.open?"until now":Xr(Z.last,ce):"",Z.days,Z.seg.length?jo(Z.top):""].map(ae=>qe("td",{textContent:ae})))};q.replaceChildren(qe("button",{type:"button",className:"close",textContent:"Close the table",onclick:()=>j.click()}),qe("table",{},qe("thead",{},qe("tr",{},...["Winter","First ice","Last ice","Days with ice","Thickest ice"].map(Z=>qe("th",{textContent:Z})))),qe("tbody",{},...[...R].reverse().map(Q))))};T.show=()=>{U.max=ea(Be.n-1),document.activeElement!==U&&(U.value=ea(l.i)),(document.activeElement!==Y||l.play)&&(Y.value=l.live?e.h:l.h),V.textContent=l.live?"Now":ol(l.h),$.setAttribute("aria-pressed",l.play==="day"),ee.setAttribute("aria-pressed",l.play==="year"),K.disabled=l.live,Ue&&N()},T.data=()=>{R=sd(),We(),W(),T.show()},addEventListener("resize",We),T.data(),addEventListener("keydown",Q=>{Q.key==="Escape"&&!q.hidden&&j.click()})}let b=async()=>{await Ib(e.live?.daily),l.live&&(l.i=d()),T.data?.(),A()};e.loaded&&e.loaded.then(b),i.q?.has("day")&&setTimeout(()=>v(ul(i.q.get("day")),+i.q.get("at")||12),50);let S=0;return{near:290,stay:2e4,open:!0,ui:E,view:u,camera:(w,R)=>{a&&o.camera(w,R)},over:w=>{a&&o.over(w)},A:o.A,stars:o.stars,go:(w,R,D)=>v(typeof w=="string"?ul(w):w,R,D),live:m,play:g,S:l,D:Be,winters:sd,weatherAt:Im,step(w,R){if(o.step(w),l.t=R,l.play==="day"&&(l.h+=w*24/70,l.h>21&&qh(vs(Be.n-1,l.i+1)),l.h>=24&&(l.i>=Be.n-2?(l.h=23.9,l.play=null):(l.h-=24,l.i++))),l.play==="year")for(l.frac+=w*365/120;l.frac>=1;){if(l.frac--,l.i>=Be.n-2){l.play=null;break}l.i++}if(!l.live){let D=h(l.i,l.play==="year"?l.frac:l.h/24);c(D)!==e.env.iced||t.jumps(D)&&R-l.faded>2.5?(l.faded=R,n(()=>{p(),t.season(e.env,!0)})):(p(),t.jumps(e.env)||t.season(e.env,!0))}(R-S>.2||R<S)&&(S=R,A())}}}var Gm={fishing:_m,days:Vm,line:Wh};var Ui=new URLSearchParams(location.search),qs=document.querySelector("canvas"),Xt=new hh({canvas:qs,antialias:!1,powerPreference:"high-performance",stencil:!1});Xt.outputColorSpace=As;Xt.toneMapping=Hi;Xt.autoClear=!1;var Bt=new en(52,1,.06,60),Zr=new Cn,Wm=new fh,yi=new en,Ws=new Rt(4,4,{type:zn,samples:2}),qm=new dt,fd=new Rt(1024,1024,{generateMipmaps:!0,minFilter:Wt,depthBuffer:!1});Te.tMask.value=fd.texture;var Xm=new Si(new Uint8Array(4),1,1);Xm.needsUpdate=!0;var ml=new Rn(-Fo/2,Fo/2,Fo/2,-Fo/2,.1,30);ml.position.set(Te.uMaskC.value.x,12,Te.uMaskC.value.y);ml.up.set(0,0,-1);ml.lookAt(Te.uMaskC.value.x,0,Te.uMaskC.value.y);ml.layers.set(2);Bt.layers.set(0);yi.layers.set(1);var Tn=new bh(Xt,Bt);Zr.add(S0(),M0(Ws.texture,qm),L0(Xt),D0());var lr=tm(Zr,Bt,Ui,Xt),Jh=Math.min(devicePixelRatio||1,1.3),ad=0,dl=!0,$r={},Ym=0,Kh=0,Gn=Jh,Yh=0,ld=0,cd=15,hd=!1,Xs=!1,Sn=+(Ui.get("t")||40),na=Ui.has("manual"),Zh=document.documentElement.dataset.idea,Nb=Gm[Zh],Fi=new mh(Ui,(i,e)=>queueMicrotask(()=>lr.season(i,e))),pl=Tn.final.mat.uniforms;function ta(i){let e=Fi.step(i);pl.exposure.value=Fi.exposure,pl.night.value=Fi.night,Pt?.light?.(),lr.weather(e)}var Hm=Ui.has("clear")&&(()=>{Te.uC.value.setScalar(.02),Te.uKd.value.setScalar(.02),Te.uScat.value.setScalar(.004),pl.exposure.value=.62});function Qh(){let i=innerWidth,e=innerHeight;Xt.setPixelRatio(Kh||Gn),Xt.setSize(i,e,!1),Bt.aspect=i/e,Bt.fov=i<e?84:70,Ym=i<e?.13:0,Bt.updateProjectionMatrix(),Te.uPx.value=2*Math.tan(Bt.fov*Math.PI/360)/(e*Gn);let t=Math.round(i*Gn),n=Math.round(e*Gn);Tn.size(t,n,$r.low&&Math.min(1,$r.low+Math.max(0,560-n)/1600)),Tn.out=Gn<Kh*.98?Tn.small:null,Tn.out&&Tn.small.setSize(t,n),pl.grain.value=Tn.out?0:1,Ws.setSize(t>>1,n>>1);let[s,r]=$r.mirror||[0,1];Ws.scissorTest=!!$r.mirror,Ws.scissor.set(0,s*Ws.height|0,Ws.width,Math.ceil((r-s)*Ws.height)),dl=!0}addEventListener("resize",()=>{Xs=!0});Qh();qs.addEventListener("webglcontextrestored",()=>location.reload());function Jr(){Xs&&(Xs=!1,Qh());let i=!xs||dl||ad%2===0,e=!xs||dl||ad%2===1;if(dl||ad++,dl=!1,Te.uTime.value=Sn,Pt?.draw)return Pt.draw(Sn);Bt.position.set(.012*Math.sin(Sn*.23),-1.12+.01*Math.sin(Sn*.31),.012*Math.sin(Sn*.17)),Bt.rotation.set(.25+.003*Math.sin(Sn*.27),Ym+.004*Math.sin(Sn*.19),.003*Math.sin(Sn*.21),"XYZ"),Bt.updateMatrixWorld(),(Ui.has("free")||Ui.has("follow"))&&lr.freeCam?.(Bt),Pt?.camera?.(Bt,Sn),Pt?.before?.(),Wm.render(Xt),Xt.setClearColor(0,0),i&&(Te.uMir.value=2,Te.tMask.value=Xm,Xt.setRenderTarget(fd),Xt.clear(),Xt.render(Zr,ml),Te.tMask.value=fd.texture),yi.position.set(Bt.position.x,-Bt.position.y,Bt.position.z),yi.rotation.set(-Bt.rotation.x,Bt.rotation.y,-Bt.rotation.z,Bt.rotation.order),yi.fov=Bt.fov,yi.aspect=Bt.aspect,yi.near=.06,yi.far=30,yi.updateProjectionMatrix(),yi.updateMatrixWorld(),qm.multiplyMatrices(yi.projectionMatrix,yi.matrixWorldInverse),!Pt?.noMirror&&i&&(Te.uMir.value=1,Xt.setRenderTarget(Ws),Xt.clear(),Xt.render(Zr,yi)),Te.uMir.value=0,Xt.setRenderTarget(Tn.main),Xt.clear(),Xt.render(Zr,Bt),Tn.finish(Tn.out),Pt?.over?.(Sn,e,$r.high),Tn.out&&(Tn.grow.mat.uniforms.t.value=Tn.small.texture,Tn.go(Tn.grow,null))}var $m=i=>Zm(()=>Fi.set("season",i));function Zm(i){if(na){i();for(let s=0;s<6;s++)ta(1);return}Jr();let e=document.querySelector(".old"),t=document.createElement("canvas"),n=t.getContext("2d");t.className="old",t.width=qs.width,t.height=qs.height,n.drawImage(qs,0,0),e&&(n.globalAlpha=+getComputedStyle(e).opacity,n.drawImage(e,0,0,t.width,t.height),e.remove()),qs.after(t),i();for(let s=0;s<6;s++)ta(1);requestAnimationFrame(()=>requestAnimationFrame(()=>{t.style.opacity=0,setTimeout(()=>t.remove(),1e3)}))}function jh(i){Sn+=i,Te.uTime.value=Sn,ta(i),Hm&&Hm(),Pt?.step?.(i,Sn),lr.step(i,Sn),Pt?.after?.(i,Sn)}var Jm=(i,e)=>{i==="season"?$m(e):Fi.set(i,e)},Pt=Nb?.({scene:Zr,cam:Bt,mirCam:yi,gl:Xt,life:lr,world:Fi,post:Tn,fin:pl,canvas:qs,q:Ui,change:Jm,turn:$m,fade:Zm,relight:ta,manual:na,get t(){return Sn}});Pt?.cut&&($r=Pt.cut,Xs=!0);Pt?.sharp&&(Jh=Gn=Math.min(devicePixelRatio||1,Pt.sharp),Xs=!0);if(Pt?.start)for(let i in Pt.start)Ui.has(i)||Fi.set(i,Pt.start[i]);if(!na||Ui.has("ui"))if(Pt?.ui){let i=document.getElementById("ui");i.className=Pt.barAt||"",Pt.ui(i);let e=document.createElement("output");e.id="status",i.prepend(Vh(Fi,Zh),...Zh==="line"?[e]:[]),Zh!=="days"&&i.append(Jf());let t=()=>{e.textContent=Zf(Fi)};t(),setInterval(t,700);let n,s=!0,r=!0,o=l=>{clearTimeout(n),n=setTimeout(()=>{un()||(s&&(i.matches(":hover")||i.contains(document.activeElement))?o(2500):i.classList.add("off"))},l)},a=l=>{i.classList.remove("off"),o(l)},u=l=>{if(un())return;let d=s,h=i.classList.contains("off");s=i.contains(l.target)||!(h&&Pt.busy?.())&&(Pt.barAt==="top"?l.clientY<(h?56:i.offsetHeight+12):l.clientY>innerHeight-Math.max(Pt.near||130,h?0:i.offsetHeight+12)),s?a(6e3):d&&!i.classList.contains("off")&&(o(r?8e3:Pt.barAt==="top"?2500:5e3),r=!1)};addEventListener("pointermove",u),addEventListener("pointerdown",u),addEventListener("keydown",l=>{(l.key==="Tab"||i.contains(document.activeElement))&&(s=!0,a(6e3))}),a(Pt.stay||6e3),Bh(i,Pt.open)}else mm({world:Fi,life:lr,change:Jm});Ui.has("call")&&setTimeout(()=>lr.call(Ui.get("call")),2500);var dd=0,fl=0,$h=0,pd=16,ud=[innerWidth,innerHeight],xs=Gr()&&!na&&um({gl:Xt,draw:Jr,size:(i,e)=>{Gn=i,Kh=e,Qh()}});function md(i){if(requestAnimationFrame(md),(innerWidth!==ud[0]||innerHeight!==ud[1])&&(ud=[innerWidth,innerHeight],Xs=!0),xs&&xs.skip())return;let e=i-dd,t=Math.min(.05,e/1e3||.016);if(dd=i,e>400&&(fl=$h=Yh=0),jh(t),Jr(),xs)return xs.seen(e,i);fl+=t,$h++,fl>2&&(pd=fl/$h*1e3,fl=0,$h=0,pd>21?(ld=0,++Yh>1&&(Yh=0,hd&&(cd=Math.min(450,cd*4)),hd=!1,Gn>.6&&(Gn=Math.max(.6,Gn*.86),Xs=!0))):(Yh=0,++ld>cd&&Gn<Jh&&(ld=0,hd=!0,Gn=Math.min(Jh,Gn*1.1),Xs=!0)))}window.pond={scene:Zr,gl:Xt,post:Tn,mirRT:Ws,caustics:Wm,draw:Jr,ready:!0,life:lr,world:Fi,cam:Bt,U:Te,mode:Pt,hand:xs,size(i,e){Gn=i,Kh=e,Qh()},recut(i){$r=i,Xs=!0},sim(i){for(let e=0,t=Math.round(i*60);e<t;e++)jh(1/60);return Jr(),Sn},run(i,e){for(let t=0,n=Math.round(i*60);t<n&&e?.(t/60)!==!0;t++)jh(1/60);Jr()},stats:()=>({ms:pd,scale:Gn,calls:Xt.info.render.calls})};if(!na){qs.style.opacity=0;let i=document.getElementById("wait"),e=async()=>{if(xs){for(let t=0;t<60;t++)jh(.05);await xs.start(),dd=performance.now(),requestAnimationFrame(md)}i.remove(),qs.style.opacity=1,Yf()};Promise.race([Fi.loaded,new Promise(t=>setTimeout(t,3e3))]).then(()=>{for(let t=0;t<6;t++)ta(1);setTimeout(e,60)})}na?queueMicrotask(()=>{for(let i=0;i<6;i++)ta(1);Jr(),document.getElementById("wait")?.remove(),Yf()}):xs||requestAnimationFrame(md);})();
