(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Ju=0,rh=1,Ku=2;var oh=1,ju=2,wi=3,hi=0,en=1,Be=2,Wi=0,Is=1,ah=2,lh=3,ch=4,Ti=5,fs=100,Qu=101,tf=102,ef=103,nf=104,sf=200,Xi=201,rf=202,of=203,vr=204,_i=205,af=206,lf=207,cf=208,hf=209,uf=210,ff=211,df=212,pf=213,mf=214,nl=0,il=1,sl=2,Ls=3,rl=4,ol=5,al=6,ll=7,hh=0,gf=1,vf=2,ui=0,xf=1,yf=2,_f=3,bf=4,Mf=5,Sf=6,wf=7;var uh=300,zs=301,Bs=302,cl=303,hl=304,No=306,jn=1e3,us=1001,Pa=1002,Tn=1003,Tf=1004;var Fo=1005;var Ue=1006,ul=1007;var Xe=1008;var Qn=1009,fh=1010,dh=1011,Er=1012,fl=1013,Ai=1014,Xn=1015,ti=1016,dl=1017,pl=1018,Cr=1020,ph=35902,mh=35899,gh=1021,vh=1022,ln=1023,xr=1026,Rr=1027,Pr=1028,ml=1029,xh=1030,gl=1031;var vl=1033,Oo=33776,zo=33777,Bo=33778,ko=33779,xl=35840,yl=35841,_l=35842,bl=35843,Ml=36196,Sl=37492,wl=37496,Tl=37808,Al=37809,El=37810,Cl=37811,Rl=37812,Pl=37813,Il=37814,Ll=37815,Dl=37816,Ul=37817,Nl=37818,Fl=37819,Ol=37820,zl=37821,Bl=36492,kl=36494,Vl=36495,Gl=36283,Hl=36284,Wl=36285,Xl=36286;var ao=2300,Ia=2301,Ra=2302,Jc=2400,Kc=2401,jc=2402;var Af=3200,Ef=3201;var Cf=0,Rf=1,qi="",Vn="srgb",Vi="srgb-linear",lo="linear",_e="srgb";var Ps=7680;var Qc=519,Pf=512,If=513,Lf=514,yh=515,Df=516,Uf=517,Nf=518,Ff=519,La=35044,Ei=35048;var _h="300 es",ci=2e3,co=2001;var Gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Su=1234567,io=Math.PI/180,yr=180/Math.PI;function yi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function bh(i,t){return(i%t+t)%t}function bp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Mp(i,t,e){return i!==t?(e-i)/(t-i):0}function so(i,t,e){return(1-e)*i+e*t}function Sp(i,t,e,n){return so(i,t,1-Math.exp(-e*n))}function wp(i,t=1){return t-Math.abs(bh(i,t*2)-t)}function Tp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ap(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Ep(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Cp(i,t){return i+Math.random()*(t-i)}function Rp(i){return i*(.5-Math.random())}function Pp(i){i!==void 0&&(Su=i);let t=Su+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ip(i){return i*io}function Lp(i){return i*yr}function Dp(i){return(i&i-1)===0&&i!==0}function Up(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Np(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Fp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),f=o((t-n)/2),p=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*p,a*l);break;case"YXY":i.set(c*p,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*p,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function li(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ye(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var _n={DEG2RAD:io,RAD2DEG:yr,generateUUID:yi,clamp:ie,euclideanModulo:bh,mapLinear:bp,inverseLerp:Mp,lerp:so,damp:Sp,pingpong:wp,smoothstep:Tp,smootherstep:Ap,randInt:Ep,randFloat:Cp,randFloatSpread:Rp,seededRandom:Pp,degToRad:Ip,radToDeg:Lp,isPowerOfTwo:Dp,ceilPowerOfTwo:Up,floorPowerOfTwo:Np,setQuaternionFromProperEuler:Fp,normalize:ye,denormalize:li},Ct=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],p=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(h!==v||c!==f||l!==p||u!==g){let m=1-a,d=c*f+l*p+u*g+h*v,b=d>=0?1:-1,S=1-d*d;if(S>Number.EPSILON){let C=Math.sqrt(S),T=Math.atan2(C,d*b);m=Math.sin(m*T)/C,a=Math.sin(a*T)/C}let x=a*b;if(c=c*m+f*x,l=l*m+p*x,u=u*m+g*x,h=h*m+v*x,m===1-a){let C=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=C,l*=C,u*=C,h*=C}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+u*h+c*p-l*f,t[e+1]=c*g+u*f+l*h-a*p,t[e+2]=l*g+u*p+a*f-c*h,t[e+3]=u*g-a*h-c*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*p*g,this._y=l*p*h-f*u*g,this._z=l*u*g+f*p*h,this._w=l*u*h-f*p*g;break;case"YXZ":this._x=f*u*h+l*p*g,this._y=l*p*h-f*u*g,this._z=l*u*g-f*p*h,this._w=l*u*h+f*p*g;break;case"ZXY":this._x=f*u*h-l*p*g,this._y=l*p*h+f*u*g,this._z=l*u*g+f*p*h,this._w=l*u*h-f*p*g;break;case"ZYX":this._x=f*u*h-l*p*g,this._y=l*p*h+f*u*g,this._z=l*u*g-f*p*h,this._w=l*u*h+f*p*g;break;case"YZX":this._x=f*u*h+l*p*g,this._y=l*p*h+f*u*g,this._z=l*u*g-f*p*h,this._w=l*u*h-f*p*g;break;case"XZY":this._x=f*u*h-l*p*g,this._y=l*p*h-f*u*g,this._z=l*u*g+f*p*h,this._w=l*u*h+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>h){let p=2*Math.sqrt(1+n-a-h);this._w=(u-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>h){let p=2*Math.sqrt(1+a-n-h);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+h-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ac.copy(this).projectOnVector(t),this.sub(Ac)}reflect(t){return this.sub(Ac.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ac=new B,wu=new yn,Qt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],p=n[5],g=n[8],v=s[0],m=s[3],d=s[6],b=s[1],S=s[4],x=s[7],C=s[2],T=s[5],M=s[8];return r[0]=o*v+a*b+c*C,r[3]=o*m+a*S+c*T,r[6]=o*d+a*x+c*M,r[1]=l*v+u*b+h*C,r[4]=l*m+u*S+h*T,r[7]=l*d+u*x+h*M,r[2]=f*v+p*b+g*C,r[5]=f*m+p*S+g*T,r[8]=f*d+p*x+g*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,f=a*c-u*r,p=l*r-o*c,g=e*h+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=h*v,t[1]=(s*l-u*n)*v,t[2]=(a*n-s*o)*v,t[3]=f*v,t[4]=(u*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=p*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ec.makeScale(t,e)),this}rotate(t){return this.premultiply(Ec.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ec.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ec=new Qt;function Mh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ho(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Of(){let i=ho("canvas");return i.style.display="block",i}var Tu={};function _r(i){i in Tu||(Tu[i]=!0,console.warn(i))}function zf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Au=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Eu=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Op(){let i={enabled:!0,workingColorSpace:Vi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_e&&(s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_e&&(s.r=mr(s.r),s.g=mr(s.g),s.b=mr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qi?lo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return _r("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return _r("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vi]:{primaries:t,whitePoint:n,transfer:lo,toXYZ:Au,fromXYZ:Eu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Vn},outputColorSpaceConfig:{drawingBufferColorSpace:Vn}},[Vn]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:Au,fromXYZ:Eu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Vn}}}),i}var ue=Op();function ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function mr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var nr,Da=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{nr===void 0&&(nr=ho("canvas")),nr.width=t.width,nr.height=t.height;let s=nr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=nr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ho("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ki(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ki(e[n]/255)*255):e[n]=ki(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},zp=0,br=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=yi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Cc(s[o].image)):r.push(Cc(s[o]))}else r=Cc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Cc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Da.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Bp=0,Rc=new B,An=class i extends Gi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=us,s=us,r=Ue,o=Xe,a=ln,c=Qn,l=i.DEFAULT_ANISOTROPY,u=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=yi(),this.name="",this.source=new br(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Rc).x}get height(){return this.source.getSize(Rc).y}get depth(){return this.source.getSize(Rc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==uh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case jn:t.x=t.x-Math.floor(t.x);break;case us:t.x=t.x<0?0:1;break;case Pa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case jn:t.y=t.y-Math.floor(t.y);break;case us:t.y=t.y<0?0:1;break;case Pa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=uh;An.DEFAULT_ANISOTROPY=1;var Ae=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],p=c[5],g=c[9],v=c[2],m=c[6],d=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,x=(p+1)/2,C=(d+1)/2,T=(u+f)/4,M=(h+v)/4,A=(g+m)/4;return S>x&&S>C?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=T/n,r=M/n):x>C?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=T/s,r=A/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=M/r,s=A/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(h-v)/b,this.z=(f-u)/b,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ua=class extends Gi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ue,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new An(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Ue,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new br(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ne=class extends Ua{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},uo=class extends An{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Mr=class extends An{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bi=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ri):ri.fromBufferAttribute(r,o),ri.applyMatrix4(t.matrixWorld),this.expandByPoint(ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),aa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),aa.copy(n.boundingBox)),aa.applyMatrix4(t.matrixWorld),this.union(aa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ri),ri.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Jr),la.subVectors(this.max,Jr),ir.subVectors(t.a,Jr),sr.subVectors(t.b,Jr),rr.subVectors(t.c,Jr),ss.subVectors(sr,ir),rs.subVectors(rr,sr),As.subVectors(ir,rr);let e=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-As.z,As.y,ss.z,0,-ss.x,rs.z,0,-rs.x,As.z,0,-As.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-As.y,As.x,0];return!Pc(e,ir,sr,rr,la)||(e=[1,0,0,0,1,0,0,0,1],!Pc(e,ir,sr,rr,la))?!1:(ca.crossVectors(ss,rs),e=[ca.x,ca.y,ca.z],Pc(e,ir,sr,rr,la))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ni=[new B,new B,new B,new B,new B,new B,new B,new B],ri=new B,aa=new bi,ir=new B,sr=new B,rr=new B,ss=new B,rs=new B,As=new B,Jr=new B,la=new B,ca=new B,Es=new B;function Pc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Es.fromArray(i,r);let a=s.x*Math.abs(Es.x)+s.y*Math.abs(Es.y)+s.z*Math.abs(Es.z),c=t.dot(Es),l=e.dot(Es),u=n.dot(Es);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var kp=new bi,Kr=new B,Ic=new B,ds=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):kp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Kr.subVectors(t,this.center);let e=Kr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Kr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ic.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Kr.copy(t.center).add(Ic)),this.expandByPoint(Kr.copy(t.center).sub(Ic))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Fi=new B,Lc=new B,ha=new B,os=new B,Dc=new B,ua=new B,Uc=new B,fo=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fi.copy(this.origin).addScaledVector(this.direction,e),Fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Lc.copy(t).add(e).multiplyScalar(.5),ha.copy(e).sub(t).normalize(),os.copy(this.origin).sub(Lc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ha),a=os.dot(this.direction),c=-os.dot(ha),l=os.lengthSq(),u=Math.abs(1-o*o),h,f,p,g;if(u>0)if(h=o*c-a,f=o*a-c,g=r*u,h>=0)if(f>=-g)if(f<=g){let v=1/u;h*=v,f*=v,p=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Lc).addScaledVector(ha,f),p}intersectSphere(t,e){Fi.subVectors(t.center,this.origin);let n=Fi.dot(this.direction),s=Fi.dot(Fi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Fi)!==null}intersectTriangle(t,e,n,s,r){Dc.subVectors(e,t),ua.subVectors(n,t),Uc.crossVectors(Dc,ua);let o=this.direction.dot(Uc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;os.subVectors(this.origin,t);let c=a*this.direction.dot(ua.crossVectors(os,ua));if(c<0)return null;let l=a*this.direction.dot(Dc.cross(os));if(l<0||c+l>o)return null;let u=-a*os.dot(Uc);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ve=class i{constructor(t,e,n,s,r,o,a,c,l,u,h,f,p,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,h,f,p,g,v,m)}set(t,e,n,s,r,o,a,c,l,u,h,f,p,g,v,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=u,d[10]=h,d[14]=f,d[3]=p,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/or.setFromMatrixColumn(t,0).length(),r=1/or.setFromMatrixColumn(t,1).length(),o=1/or.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*u,p=o*h,g=a*u,v=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=p+g*l,e[5]=f-v*l,e[9]=-a*c,e[2]=v-f*l,e[6]=g+p*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*u,p=c*h,g=l*u,v=l*h;e[0]=f+v*a,e[4]=g*a-p,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=p*a-g,e[6]=v+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*u,p=c*h,g=l*u,v=l*h;e[0]=f-v*a,e[4]=-o*h,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*u,e[9]=v-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*u,p=o*h,g=a*u,v=a*h;e[0]=c*u,e[4]=g*l-p,e[8]=f*l+v,e[1]=c*h,e[5]=v*l+f,e[9]=p*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,p=o*l,g=a*c,v=a*l;e[0]=c*u,e[4]=v-f*h,e[8]=g*h+p,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=p*h+g,e[10]=f-v*h}else if(t.order==="XZY"){let f=o*c,p=o*l,g=a*c,v=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+v,e[5]=o*u,e[9]=p*h-g,e[2]=g*h-p,e[6]=a*u,e[10]=v*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vp,t,Gp)}lookAt(t,e,n){let s=this.elements;return Bn.subVectors(t,e),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),as.crossVectors(n,Bn),as.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),as.crossVectors(n,Bn)),as.normalize(),fa.crossVectors(Bn,as),s[0]=as.x,s[4]=fa.x,s[8]=Bn.x,s[1]=as.y,s[5]=fa.y,s[9]=Bn.y,s[2]=as.z,s[6]=fa.z,s[10]=Bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],p=n[13],g=n[2],v=n[6],m=n[10],d=n[14],b=n[3],S=n[7],x=n[11],C=n[15],T=s[0],M=s[4],A=s[8],_=s[12],y=s[1],R=s[5],N=s[9],X=s[13],F=s[2],H=s[6],z=s[10],O=s[14],U=s[3],K=s[7],Q=s[11],Z=s[15];return r[0]=o*T+a*y+c*F+l*U,r[4]=o*M+a*R+c*H+l*K,r[8]=o*A+a*N+c*z+l*Q,r[12]=o*_+a*X+c*O+l*Z,r[1]=u*T+h*y+f*F+p*U,r[5]=u*M+h*R+f*H+p*K,r[9]=u*A+h*N+f*z+p*Q,r[13]=u*_+h*X+f*O+p*Z,r[2]=g*T+v*y+m*F+d*U,r[6]=g*M+v*R+m*H+d*K,r[10]=g*A+v*N+m*z+d*Q,r[14]=g*_+v*X+m*O+d*Z,r[3]=b*T+S*y+x*F+C*U,r[7]=b*M+S*R+x*H+C*K,r[11]=b*A+S*N+x*z+C*Q,r[15]=b*_+S*X+x*O+C*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],p=t[14],g=t[3],v=t[7],m=t[11],d=t[15];return g*(+r*c*h-s*l*h-r*a*f+n*l*f+s*a*p-n*c*p)+v*(+e*c*p-e*l*f+r*o*f-s*o*p+s*l*u-r*c*u)+m*(+e*l*h-e*a*p-r*o*h+n*o*p+r*a*u-n*l*u)+d*(-s*a*u-e*c*h+e*a*f+s*o*h-n*o*f+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],p=t[11],g=t[12],v=t[13],m=t[14],d=t[15],b=h*m*l-v*f*l+v*c*p-a*m*p-h*c*d+a*f*d,S=g*f*l-u*m*l-g*c*p+o*m*p+u*c*d-o*f*d,x=u*v*l-g*h*l+g*a*p-o*v*p-u*a*d+o*h*d,C=g*h*c-u*v*c-g*a*f+o*v*f+u*a*m-o*h*m,T=e*b+n*S+s*x+r*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/T;return t[0]=b*M,t[1]=(v*f*r-h*m*r-v*s*p+n*m*p+h*s*d-n*f*d)*M,t[2]=(a*m*r-v*c*r+v*s*l-n*m*l-a*s*d+n*c*d)*M,t[3]=(h*c*r-a*f*r-h*s*l+n*f*l+a*s*p-n*c*p)*M,t[4]=S*M,t[5]=(u*m*r-g*f*r+g*s*p-e*m*p-u*s*d+e*f*d)*M,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*d-e*c*d)*M,t[7]=(o*f*r-u*c*r+u*s*l-e*f*l-o*s*p+e*c*p)*M,t[8]=x*M,t[9]=(g*h*r-u*v*r-g*n*p+e*v*p+u*n*d-e*h*d)*M,t[10]=(o*v*r-g*a*r+g*n*l-e*v*l-o*n*d+e*a*d)*M,t[11]=(u*a*r-o*h*r-u*n*l+e*h*l+o*n*p-e*a*p)*M,t[12]=C*M,t[13]=(u*v*s-g*h*s+g*n*f-e*v*f-u*n*m+e*h*m)*M,t[14]=(g*a*s-o*v*s-g*n*c+e*v*c+o*n*m-e*a*m)*M,t[15]=(o*h*s-u*a*s+u*n*c-e*h*c-o*n*f+e*a*f)*M,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,h=a+a,f=r*l,p=r*u,g=r*h,v=o*u,m=o*h,d=a*h,b=c*l,S=c*u,x=c*h,C=n.x,T=n.y,M=n.z;return s[0]=(1-(v+d))*C,s[1]=(p+x)*C,s[2]=(g-S)*C,s[3]=0,s[4]=(p-x)*T,s[5]=(1-(f+d))*T,s[6]=(m+b)*T,s[7]=0,s[8]=(g+S)*M,s[9]=(m-b)*M,s[10]=(1-(f+v))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=or.set(s[0],s[1],s[2]).length(),o=or.set(s[4],s[5],s[6]).length(),a=or.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],oi.copy(this);let l=1/r,u=1/o,h=1/a;return oi.elements[0]*=l,oi.elements[1]*=l,oi.elements[2]*=l,oi.elements[4]*=u,oi.elements[5]*=u,oi.elements[6]*=u,oi.elements[8]*=h,oi.elements[9]*=h,oi.elements[10]*=h,e.setFromRotationMatrix(oi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ci,c=!1){let l=this.elements,u=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),g,v;if(c)g=r/(o-r),v=o*r/(o-r);else if(a===ci)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===co)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ci,c=!1){let l=this.elements,u=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s),g,v;if(c)g=1/(o-r),v=o/(o-r);else if(a===ci)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===co)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},or=new B,oi=new ve,Vp=new B(0,0,0),Gp=new B(1,1,1),as=new B,fa=new B,Bn=new B,Cu=new ve,Ru=new yn,an=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Cu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ru.setFromEuler(this),this.setFromQuaternion(Ru,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};an.DEFAULT_ORDER="XYZ";var Sr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hp=0,Pu=new B,ar=new yn,Oi=new ve,da=new B,jr=new B,Wp=new B,Xp=new yn,Iu=new B(1,0,0),Lu=new B(0,1,0),Du=new B(0,0,1),Uu={type:"added"},qp={type:"removed"},lr={type:"childadded",child:null},Nc={type:"childremoved",child:null},ze=class i extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new an,n=new yn,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new Qt}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.multiply(ar),this}rotateOnWorldAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.premultiply(ar),this}rotateX(t){return this.rotateOnAxis(Iu,t)}rotateY(t){return this.rotateOnAxis(Lu,t)}rotateZ(t){return this.rotateOnAxis(Du,t)}translateOnAxis(t,e){return Pu.copy(t).applyQuaternion(this.quaternion),this.position.add(Pu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Iu,t)}translateY(t){return this.translateOnAxis(Lu,t)}translateZ(t){return this.translateOnAxis(Du,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?da.copy(t):da.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(jr,da,this.up):Oi.lookAt(da,jr,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),ar.setFromRotationMatrix(Oi),this.quaternion.premultiply(ar.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uu),lr.child=t,this.dispatchEvent(lr),lr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qp),Nc.child=t,this.dispatchEvent(Nc),Nc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uu),lr.child=t,this.dispatchEvent(lr),lr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,t,Wp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,Xp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ze.DEFAULT_UP=new B(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ai=new B,zi=new B,Fc=new B,Bi=new B,cr=new B,hr=new B,Nu=new B,Oc=new B,zc=new B,Bc=new B,kc=new Ae,Vc=new Ae,Gc=new Ae,hs=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ai.subVectors(t,e),s.cross(ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ai.subVectors(s,e),zi.subVectors(n,e),Fc.subVectors(t,e);let o=ai.dot(ai),a=ai.dot(zi),c=ai.dot(Fc),l=zi.dot(zi),u=zi.dot(Fc),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,p=(l*c-a*u)*f,g=(o*u-a*c)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bi.x),c.addScaledVector(o,Bi.y),c.addScaledVector(a,Bi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return kc.setScalar(0),Vc.setScalar(0),Gc.setScalar(0),kc.fromBufferAttribute(t,e),Vc.fromBufferAttribute(t,n),Gc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(kc,r.x),o.addScaledVector(Vc,r.y),o.addScaledVector(Gc,r.z),o}static isFrontFacing(t,e,n,s){return ai.subVectors(n,e),zi.subVectors(t,e),ai.cross(zi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ai.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),ai.cross(zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;cr.subVectors(s,n),hr.subVectors(r,n),Oc.subVectors(t,n);let c=cr.dot(Oc),l=hr.dot(Oc);if(c<=0&&l<=0)return e.copy(n);zc.subVectors(t,s);let u=cr.dot(zc),h=hr.dot(zc);if(u>=0&&h<=u)return e.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(cr,o);Bc.subVectors(t,r);let p=cr.dot(Bc),g=hr.dot(Bc);if(g>=0&&p<=g)return e.copy(r);let v=p*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(hr,a);let m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return Nu.subVectors(r,s),a=(h-u)/(h-u+(p-g)),e.copy(s).addScaledVector(Nu,a);let d=1/(m+v+f);return o=v*d,a=f*d,e.copy(n).addScaledVector(cr,o).addScaledVector(hr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},pa={h:0,s:0,l:0};function Hc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ce=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=bh(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Hc(o,r,t+1/3),this.g=Hc(o,r,t),this.b=Hc(o,r,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,e=Vn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Vn){let n=Bf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ki(t.r),this.g=ki(t.g),this.b=ki(t.b),this}copyLinearToSRGB(t){return this.r=mr(t.r),this.g=mr(t.g),this.b=mr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Vn){return ue.workingToColorSpace(on.copy(this),t),Math.round(ie(on.r*255,0,255))*65536+Math.round(ie(on.g*255,0,255))*256+Math.round(ie(on.b*255,0,255))}getHexString(t=Vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(on.copy(this),e);let n=on.r,s=on.g,r=on.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=Vn){ue.workingToColorSpace(on.copy(this),t);let e=on.r,n=on.g,s=on.b;return t!==Vn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ls),this.setHSL(ls.h+t,ls.s+e,ls.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ls),t.getHSL(pa);let n=so(ls.h,pa.h,e),s=so(ls.s,pa.s,e),r=so(ls.l,pa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new ce;ce.NAMES=Bf;var Yp=0,Ds=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=yi(),this.name="",this.type="Material",this.blending=Is,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vr,this.blendDst=_i,this.blendEquation=fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=Ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ps,this.stencilZFail=Ps,this.stencilZPass=Ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Is&&(n.blending=this.blending),this.side!==hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==vr&&(n.blendSrc=this.blendSrc),this.blendDst!==_i&&(n.blendDst=this.blendDst),this.blendEquation!==fs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ls&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ps&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ps&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ps&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},po=class extends Ds{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=hh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var He=new B,ma=new Ct,Zp=0,Ce=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=La,this.updateRanges=[],this.gpuType=Xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ma.fromBufferAttribute(this,e),ma.applyMatrix3(t),this.setXY(e,ma.x,ma.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=li(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ye(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=li(e,this.array)),e}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=li(e,this.array)),e}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=li(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=li(e,this.array)),e}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),s=ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),s=ye(s,this.array),r=ye(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==La&&(t.usage=this.usage),t}};var mo=class extends Ce{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var go=class extends Ce{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ft=class extends Ce{constructor(t,e,n){super(new Float32Array(t),e,n)}},$p=0,Kn=new ve,Wc=new ze,ur=new B,kn=new bi,Qr=new bi,$e=new B,he=class i extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mh(t)?go:mo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Kn.makeRotationFromQuaternion(t),this.applyMatrix4(Kn),this}rotateX(t){return Kn.makeRotationX(t),this.applyMatrix4(Kn),this}rotateY(t){return Kn.makeRotationY(t),this.applyMatrix4(Kn),this}rotateZ(t){return Kn.makeRotationZ(t),this.applyMatrix4(Kn),this}translate(t,e,n){return Kn.makeTranslation(t,e,n),this.applyMatrix4(Kn),this}scale(t,e,n){return Kn.makeScale(t,e,n),this.applyMatrix4(Kn),this}lookAt(t){return Wc.lookAt(t),Wc.updateMatrix(),this.applyMatrix4(Wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ft(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ds);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Qr.setFromBufferAttribute(a),this.morphTargetsRelative?($e.addVectors(kn.min,Qr.min),kn.expandByPoint($e),$e.addVectors(kn.max,Qr.max),kn.expandByPoint($e)):(kn.expandByPoint(Qr.min),kn.expandByPoint(Qr.max))}kn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)$e.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared($e));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)$e.fromBufferAttribute(a,l),c&&(ur.fromBufferAttribute(t,l),$e.add(ur)),s=Math.max(s,n.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ce(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new B,c[A]=new B;let l=new B,u=new B,h=new B,f=new Ct,p=new Ct,g=new Ct,v=new B,m=new B;function d(A,_,y){l.fromBufferAttribute(n,A),u.fromBufferAttribute(n,_),h.fromBufferAttribute(n,y),f.fromBufferAttribute(r,A),p.fromBufferAttribute(r,_),g.fromBufferAttribute(r,y),u.sub(l),h.sub(l),p.sub(f),g.sub(f);let R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(R),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(R),a[A].add(v),a[_].add(v),a[y].add(v),c[A].add(m),c[_].add(m),c[y].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let A=0,_=b.length;A<_;++A){let y=b[A],R=y.start,N=y.count;for(let X=R,F=R+N;X<F;X+=3)d(t.getX(X+0),t.getX(X+1),t.getX(X+2))}let S=new B,x=new B,C=new B,T=new B;function M(A){C.fromBufferAttribute(s,A),T.copy(C);let _=a[A];S.copy(_),S.sub(C.multiplyScalar(C.dot(_))).normalize(),x.crossVectors(T,_);let R=x.dot(c[A])<0?-1:1;o.setXYZW(A,S.x,S.y,S.z,R)}for(let A=0,_=b.length;A<_;++A){let y=b[A],R=y.start,N=y.count;for(let X=R,F=R+N;X<F;X+=3)M(t.getX(X+0)),M(t.getX(X+1)),M(t.getX(X+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ce(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new B,r=new B,o=new B,a=new B,c=new B,l=new B,u=new B,h=new B;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),p=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?p=c[v]*a.data.stride+a.offset:p=c[v]*u;for(let d=0;d<u;d++)f[g++]=l[p++]}return new Ce(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],p=t(f,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let p=l[h];u.push(p.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fu=new ve,Cs=new fo,ga=new ds,Ou=new B,va=new B,xa=new B,ya=new B,Xc=new B,_a=new B,zu=new B,ba=new B,Ot=class extends ze{constructor(t=new he,e=new po){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){_a.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Xc.fromBufferAttribute(h,t),o?_a.addScaledVector(Xc,u):_a.addScaledVector(Xc.sub(e),u))}e.add(_a)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(r),Cs.copy(t.ray).recast(t.near),!(ga.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(ga,Ou)===null||Cs.origin.distanceToSquared(Ou)>(t.far-t.near)**2))&&(Fu.copy(r).invert(),Cs.copy(t.ray).applyMatrix4(Fu),!(n.boundingBox!==null&&Cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Cs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],d=o[m.materialIndex],b=Math.max(m.start,p.start),S=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let x=b,C=S;x<C;x+=3){let T=a.getX(x),M=a.getX(x+1),A=a.getX(x+2);s=Ma(this,d,t,n,l,u,h,T,M,A),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){let b=a.getX(m),S=a.getX(m+1),x=a.getX(m+2);s=Ma(this,o,t,n,l,u,h,b,S,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],d=o[m.materialIndex],b=Math.max(m.start,p.start),S=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let x=b,C=S;x<C;x+=3){let T=x,M=x+1,A=x+2;s=Ma(this,d,t,n,l,u,h,T,M,A),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){let b=m,S=m+1,x=m+2;s=Ma(this,o,t,n,l,u,h,b,S,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Jp(i,t,e,n,s,r,o,a){let c;if(t.side===en?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===hi,a),c===null)return null;ba.copy(a),ba.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ba);return l<e.near||l>e.far?null:{distance:l,point:ba.clone(),object:i}}function Ma(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,va),i.getVertexPosition(c,xa),i.getVertexPosition(l,ya);let u=Jp(i,t,e,n,va,xa,ya,zu);if(u){let h=new B;hs.getBarycoord(zu,va,xa,ya,h),s&&(u.uv=hs.getInterpolatedAttribute(s,a,c,l,h,new Ct)),r&&(u.uv1=hs.getInterpolatedAttribute(r,a,c,l,h,new Ct)),o&&(u.normal=hs.getInterpolatedAttribute(o,a,c,l,h,new B),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new B,materialIndex:0};hs.getNormal(va,xa,ya,f.normal),u.face=f,u.barycoord=h}return u}var ps=class i extends he{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ft(l,3)),this.setAttribute("normal",new Ft(u,3)),this.setAttribute("uv",new Ft(h,2));function g(v,m,d,b,S,x,C,T,M,A,_){let y=x/M,R=C/A,N=x/2,X=C/2,F=T/2,H=M+1,z=A+1,O=0,U=0,K=new B;for(let Q=0;Q<z;Q++){let Z=Q*R-X;for(let J=0;J<H;J++){let rt=J*y-N;K[v]=rt*b,K[m]=Z*S,K[d]=F,l.push(K.x,K.y,K.z),K[v]=0,K[m]=0,K[d]=T>0?1:-1,u.push(K.x,K.y,K.z),h.push(J/M),h.push(1-Q/A),O+=1}}for(let Q=0;Q<A;Q++)for(let Z=0;Z<M;Z++){let J=f+Z+H*Q,rt=f+Z+H*(Q+1),I=f+(Z+1)+H*(Q+1),ut=f+(Z+1)+H*Q;c.push(J,rt,ut),c.push(rt,I,ut),U+=6}a.addGroup(p,U,_),p+=U,f+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ks(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function cn(i){let t={};for(let e=0;e<i.length;e++){let n=ks(i[e]);for(let s in n)t[s]=n[s]}return t}function Kp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Sh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var kf={clone:ks,merge:cn},jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,me=class extends Ds{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jp,this.fragmentShader=Qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ks(t.uniforms),this.uniformsGroups=Kp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},vo=class extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},cs=new B,Bu=new Ct,ku=new Ct,tn=class extends vo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=yr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(io*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return yr*2*Math.atan(Math.tan(io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(cs.x,cs.y).multiplyScalar(-t/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cs.x,cs.y).multiplyScalar(-t/cs.z)}getViewSize(t,e){return this.getViewBounds(t,Bu,ku),e.subVectors(ku,Bu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(io*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},fr=-90,dr=1,Na=class extends ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(fr,dr,t,e);s.layers=this.layers,this.add(s);let r=new tn(fr,dr,t,e);r.layers=this.layers,this.add(r);let o=new tn(fr,dr,t,e);o.layers=this.layers,this.add(o);let a=new tn(fr,dr,t,e);a.layers=this.layers,this.add(a);let c=new tn(fr,dr,t,e);c.layers=this.layers,this.add(c);let l=new tn(fr,dr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===co)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},xo=class extends An{constructor(t=[],e=zs,n,s,r,o,a,c,l,u){super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Fa=class extends Ne{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new xo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ps(5,5,5),r=new me({name:"CubemapFromEquirect",uniforms:ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Wi});r.uniforms.tEquirect.value=e;let o=new Ot(s,r),a=e.minFilter;return e.minFilter===Xe&&(e.minFilter=Ue),new Na(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},le=class extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},tm={type:"move"},wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),d=this._getHandJoint(l,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(tm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new le;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var En=class extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Oa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=La,this.updateRanges=[],this.version=0,this.uuid=yi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},xn=new B,yo=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=li(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ye(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=li(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=li(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=li(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=li(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),s=ye(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),s=ye(s,this.array),r=ye(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ce(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Mi=class extends An{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Tn,u=Tn,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cn=class extends Ce{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},pr=new ve,Vu=new ve,Sa=[],Gu=new bi,em=new ve,to=new Ot,eo=new ds,Gn=class extends Ot{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Cn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,em)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pr),Gu.copy(t.boundingBox).applyMatrix4(pr),this.boundingBox.union(Gu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ds),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pr),eo.copy(t.boundingSphere).applyMatrix4(pr),this.boundingSphere.union(eo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(to.geometry=this.geometry,to.material=this.material,to.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),eo.copy(this.boundingSphere),eo.applyMatrix4(n),t.ray.intersectsSphere(eo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,pr),Vu.multiplyMatrices(n,pr),to.matrixWorld=Vu,to.raycast(t,Sa);for(let o=0,a=Sa.length;o<a;o++){let c=Sa[o];c.instanceId=r,c.object=this,e.push(c)}Sa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Cn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Mi(new Float32Array(s*this.count),s,this.count,Pr,Xn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},qc=new B,nm=new B,im=new Qt,xi=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=qc.subVectors(n,e).cross(nm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(qc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||im.getNormalMatrix(t),s=this.coplanarPoint(qc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Rs=new ds,sm=new Ct(.5,.5),wa=new B,_o=class{constructor(t=new xi,e=new xi,n=new xi,s=new xi,r=new xi,o=new xi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ci,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],p=r[7],g=r[8],v=r[9],m=r[10],d=r[11],b=r[12],S=r[13],x=r[14],C=r[15];if(s[0].setComponents(l-o,p-u,d-g,C-b).normalize(),s[1].setComponents(l+o,p+u,d+g,C+b).normalize(),s[2].setComponents(l+a,p+h,d+v,C+S).normalize(),s[3].setComponents(l-a,p-h,d-v,C-S).normalize(),n)s[4].setComponents(c,f,m,x).normalize(),s[5].setComponents(l-c,p-f,d-m,C-x).normalize();else if(s[4].setComponents(l-c,p-f,d-m,C-x).normalize(),e===ci)s[5].setComponents(l+c,p+f,d+m,C+x).normalize();else if(e===co)s[5].setComponents(c,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(t){Rs.center.set(0,0,0);let e=sm.distanceTo(t.center);return Rs.radius=.7071067811865476+e,Rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(wa.x=s.normal.x>0?t.max.x:t.min.x,wa.y=s.normal.y>0?t.max.y:t.min.y,wa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(wa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Us=class extends An{constructor(t,e,n=Ai,s,r,o,a=Tn,c=Tn,l,u=xr,h=1){if(u!==xr&&u!==Rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new br(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},bo=class extends An{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Mo=class i extends he{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],p=[],g=0,v=[],m=n/2,d=0;b(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Ft(h,3)),this.setAttribute("normal",new Ft(f,3)),this.setAttribute("uv",new Ft(p,2));function b(){let x=new B,C=new B,T=0,M=(e-t)/n;for(let A=0;A<=r;A++){let _=[],y=A/r,R=y*(e-t)+t;for(let N=0;N<=s;N++){let X=N/s,F=X*c+a,H=Math.sin(F),z=Math.cos(F);C.x=R*H,C.y=-y*n+m,C.z=R*z,h.push(C.x,C.y,C.z),x.set(H,M,z).normalize(),f.push(x.x,x.y,x.z),p.push(X,1-y),_.push(g++)}v.push(_)}for(let A=0;A<s;A++)for(let _=0;_<r;_++){let y=v[_][A],R=v[_+1][A],N=v[_+1][A+1],X=v[_][A+1];(t>0||_!==0)&&(u.push(y,R,X),T+=3),(e>0||_!==r-1)&&(u.push(R,N,X),T+=3)}l.addGroup(d,T,0),d+=T}function S(x){let C=g,T=new Ct,M=new B,A=0,_=x===!0?t:e,y=x===!0?1:-1;for(let N=1;N<=s;N++)h.push(0,m*y,0),f.push(0,y,0),p.push(.5,.5),g++;let R=g;for(let N=0;N<=s;N++){let F=N/s*c+a,H=Math.cos(F),z=Math.sin(F);M.x=_*z,M.y=m*y,M.z=_*H,h.push(M.x,M.y,M.z),f.push(0,y,0),T.x=H*.5+.5,T.y=z*.5*y+.5,p.push(T.x,T.y),g++}for(let N=0;N<s;N++){let X=C+N,F=R+N;x===!0?u.push(F,F+1,X):u.push(F+1,F,X),A+=3}l.addGroup(d,A,x===!0?1:2),d+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var za=class i extends he{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new Ft(r,3)),this.setAttribute("normal",new Ft(r.slice(),3)),this.setAttribute("uv",new Ft(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let S=new B,x=new B,C=new B;for(let T=0;T<e.length;T+=3)p(e[T+0],S),p(e[T+1],x),p(e[T+2],C),c(S,x,C,b)}function c(b,S,x,C){let T=C+1,M=[];for(let A=0;A<=T;A++){M[A]=[];let _=b.clone().lerp(x,A/T),y=S.clone().lerp(x,A/T),R=T-A;for(let N=0;N<=R;N++)N===0&&A===T?M[A][N]=_:M[A][N]=_.clone().lerp(y,N/R)}for(let A=0;A<T;A++)for(let _=0;_<2*(T-A)-1;_++){let y=Math.floor(_/2);_%2===0?(f(M[A][y+1]),f(M[A+1][y]),f(M[A][y])):(f(M[A][y+1]),f(M[A+1][y+1]),f(M[A+1][y]))}}function l(b){let S=new B;for(let x=0;x<r.length;x+=3)S.x=r[x+0],S.y=r[x+1],S.z=r[x+2],S.normalize().multiplyScalar(b),r[x+0]=S.x,r[x+1]=S.y,r[x+2]=S.z}function u(){let b=new B;for(let S=0;S<r.length;S+=3){b.x=r[S+0],b.y=r[S+1],b.z=r[S+2];let x=m(b)/2/Math.PI+.5,C=d(b)/Math.PI+.5;o.push(x,1-C)}g(),h()}function h(){for(let b=0;b<o.length;b+=6){let S=o[b+0],x=o[b+2],C=o[b+4],T=Math.max(S,x,C),M=Math.min(S,x,C);T>.9&&M<.1&&(S<.2&&(o[b+0]+=1),x<.2&&(o[b+2]+=1),C<.2&&(o[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function p(b,S){let x=b*3;S.x=t[x+0],S.y=t[x+1],S.z=t[x+2]}function g(){let b=new B,S=new B,x=new B,C=new B,T=new Ct,M=new Ct,A=new Ct;for(let _=0,y=0;_<r.length;_+=9,y+=6){b.set(r[_+0],r[_+1],r[_+2]),S.set(r[_+3],r[_+4],r[_+5]),x.set(r[_+6],r[_+7],r[_+8]),T.set(o[y+0],o[y+1]),M.set(o[y+2],o[y+3]),A.set(o[y+4],o[y+5]),C.copy(b).add(S).add(x).divideScalar(3);let R=m(C);v(T,y+0,b,R),v(M,y+2,S,R),v(A,y+4,x,R)}}function v(b,S,x,C){C<0&&b.x===1&&(o[S]=b.x-1),x.x===0&&x.z===0&&(o[S]=C/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function d(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,p=(o-u)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Ct:new B);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new B,s=[],r=[],o=[],a=new B,c=new ve;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new B)}r[0]=new B,o[0]=new B;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ie(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ie(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Tr=class extends Hn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Ct){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*u-p*h+this.aX,l=f*h+p*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ba=class extends Tr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function wh(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,p*=u,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ta=new B,Yc=new wh,Zc=new wh,$c=new wh,ms=class extends Hn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Ta.subVectors(s[0],s[1]).add(s[0]),l=Ta);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Ta.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ta),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),p),v=Math.pow(h.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(u),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Yc.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,v,m),Zc.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,v,m),$c.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(Yc.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Zc.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),$c.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(Yc.calc(c),Zc.calc(c),$c.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Hu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function rm(i,t){let e=1-i;return e*e*t}function om(i,t){return 2*(1-i)*i*t}function am(i,t){return i*i*t}function ro(i,t,e,n){return rm(i,t)+om(i,e)+am(i,n)}function lm(i,t){let e=1-i;return e*e*e*t}function cm(i,t){let e=1-i;return 3*e*e*i*t}function hm(i,t){return 3*(1-i)*i*i*t}function um(i,t){return i*i*i*t}function oo(i,t,e,n,s){return lm(i,t)+cm(i,e)+hm(i,n)+um(i,s)}var So=class extends Hn{constructor(t=new Ct,e=new Ct,n=new Ct,s=new Ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ct){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(oo(t,s.x,r.x,o.x,a.x),oo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ka=class extends Hn{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(oo(t,s.x,r.x,o.x,a.x),oo(t,s.y,r.y,o.y,a.y),oo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wo=class extends Hn{constructor(t=new Ct,e=new Ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Va=class extends Hn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},To=class extends Hn{constructor(t=new Ct,e=new Ct,n=new Ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ct){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ro(t,s.x,r.x,o.x),ro(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ga=class extends Hn{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ro(t,s.x,r.x,o.x),ro(t,s.y,r.y,o.y),ro(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ao=class extends Hn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ct){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Hu(a,c.x,l.x,u.x,h.x),Hu(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ct().fromArray(s))}return this}},Wu=Object.freeze({__proto__:null,ArcCurve:Ba,CatmullRomCurve3:ms,CubicBezierCurve:So,CubicBezierCurve3:ka,EllipseCurve:Tr,LineCurve:wo,LineCurve3:Va,QuadraticBezierCurve:To,QuadraticBezierCurve3:Ga,SplineCurve:Ao}),Ha=class extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Wu[s.type]().fromJSON(s))}return this}},Eo=class extends Ha{constructor(t){super(),this.type="Path",this.currentPoint=new Ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new wo(this.currentPoint.clone(),new Ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new To(this.currentPoint.clone(),new Ct(t,e),new Ct(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new So(this.currentPoint.clone(),new Ct(t,e),new Ct(n,s),new Ct(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ao(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Tr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},gs=class extends Eo{constructor(t){super(t),this.uuid=yi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Eo().fromJSON(s))}return this}};function fm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Vf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=vm(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let f=e;f<s;f+=e){let p=i[f],g=i[f+1];p<a&&(a=p),g<c&&(c=g),p>u&&(u=p),g>h&&(h=g)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Co(r,o,e,a,c,l,0),o}function Vf(i,t,e,n,s){let r;if(s===Cm(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Xu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Xu(o/n|0,i[o],i[o+1],r);return r&&Ar(r,r.next)&&(Po(r),r=r.next),r}function Ns(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ar(e,e.next)||Ie(e.prev,e,e.next)===0)){if(Po(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Co(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Mm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?pm(i,n,s,r):dm(i)){t.push(c.i,i.i,l.i),Po(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=mm(Ns(i),t),Co(i,t,e,n,s,r,2)):o===2&&gm(i,t,e,n,s,r):Co(Ns(i),t,e,n,s,r,1);break}}}function dm(i){let t=i.prev,e=i,n=i.next;if(Ie(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=Math.min(s,r,o),h=Math.min(a,c,l),f=Math.max(s,r,o),p=Math.max(a,c,l),g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=p&&no(s,a,r,c,o,l,g.x,g.y)&&Ie(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function pm(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ie(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,f=o.y,p=Math.min(a,c,l),g=Math.min(u,h,f),v=Math.max(a,c,l),m=Math.max(u,h,f),d=th(p,g,t,e,n),b=th(v,m,t,e,n),S=i.prevZ,x=i.nextZ;for(;S&&S.z>=d&&x&&x.z<=b;){if(S.x>=p&&S.x<=v&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&no(a,u,c,h,l,f,S.x,S.y)&&Ie(S.prev,S,S.next)>=0||(S=S.prevZ,x.x>=p&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&no(a,u,c,h,l,f,x.x,x.y)&&Ie(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;S&&S.z>=d;){if(S.x>=p&&S.x<=v&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&no(a,u,c,h,l,f,S.x,S.y)&&Ie(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;x&&x.z<=b;){if(x.x>=p&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&no(a,u,c,h,l,f,x.x,x.y)&&Ie(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function mm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ar(n,s)&&Hf(n,e,e.next,s)&&Ro(n,s)&&Ro(s,n)&&(t.push(n.i,e.i,s.i),Po(e),Po(e.next),e=i=s),e=e.next}while(e!==i);return Ns(e)}function gm(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Tm(o,a)){let c=Wf(o,a);o=Ns(o,o.next),c=Ns(c,c.next),Co(o,t,e,n,s,r,0),Co(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function vm(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Vf(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(wm(l))}s.sort(xm);for(let r=0;r<s.length;r++)e=ym(s[r],e);return e}function xm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function ym(i,t){let e=_m(i,t);if(!e)return t;let n=Wf(e,i);return Ns(n,n.next),Ns(e,e.next)}function _m(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Ar(i,e))return e;do{if(Ar(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Gf(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);Ro(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&bm(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function bm(i,t){return Ie(i.prev,i,t.prev)<0&&Ie(t.next,i,i.next)<0}function Mm(i,t,e,n){let s=i;do s.z===0&&(s.z=th(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Sm(s)}function Sm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function th(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function wm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Gf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function no(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Gf(i,t,e,n,s,r,o,a)}function Tm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Am(i,t)&&(Ro(i,t)&&Ro(t,i)&&Em(i,t)&&(Ie(i.prev,i,t.prev)||Ie(i,t.prev,t))||Ar(i,t)&&Ie(i.prev,i,i.next)>0&&Ie(t.prev,t,t.next)>0)}function Ie(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ar(i,t){return i.x===t.x&&i.y===t.y}function Hf(i,t,e,n){let s=Ea(Ie(i,t,e)),r=Ea(Ie(i,t,n)),o=Ea(Ie(e,n,i)),a=Ea(Ie(e,n,t));return!!(s!==r&&o!==a||s===0&&Aa(i,e,t)||r===0&&Aa(i,n,t)||o===0&&Aa(e,i,n)||a===0&&Aa(e,t,n))}function Aa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ea(i){return i>0?1:i<0?-1:0}function Am(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Hf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ro(i,t){return Ie(i.prev,i,i.next)<0?Ie(i,t,i.next)>=0&&Ie(i,i.prev,t)>=0:Ie(i,t,i.prev)<0||Ie(i,i.next,t)<0}function Em(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Wf(i,t){let e=eh(i.i,i.x,i.y),n=eh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Xu(i,t,e,n){let s=eh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Po(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function eh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Cm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var nh=class{static triangulate(t,e,n=2){return fm(t,e,n)}},gr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];qu(t),Yu(n,t);let o=t.length;e.forEach(qu);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Yu(n,e[c]);let a=nh.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function qu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Yu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Io=class i extends za{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Fe=class i extends he{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=t/a,f=e/c,p=[],g=[],v=[],m=[];for(let d=0;d<u;d++){let b=d*f-o;for(let S=0;S<l;S++){let x=S*h-r;g.push(x,-b,0),v.push(0,0,1),m.push(S/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let b=0;b<a;b++){let S=b+l*d,x=b+l*(d+1),C=b+1+l*(d+1),T=b+1+l*d;p.push(S,x,T),p.push(x,C,T)}this.setIndex(p),this.setAttribute("position",new Ft(g,3)),this.setAttribute("normal",new Ft(v,3)),this.setAttribute("uv",new Ft(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Fs=class i extends he{constructor(t=new gs([new Ct(0,.5),new Ct(-.5,-.5),new Ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ft(s,3)),this.setAttribute("normal",new Ft(r,3)),this.setAttribute("uv",new Ft(o,2));function l(u){let h=s.length/3,f=u.extractPoints(e),p=f.shape,g=f.holes;gr.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,d=g.length;m<d;m++){let b=g[m];gr.isClockWise(b)===!0&&(g[m]=b.reverse())}let v=gr.triangulateShape(p,g);for(let m=0,d=g.length;m<d;m++){let b=g[m];p=p.concat(b)}for(let m=0,d=p.length;m<d;m++){let b=p[m];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let m=0,d=v.length;m<d;m++){let b=v[m],S=b[0]+h,x=b[1]+h,C=b[2]+h;n.push(S,x,C),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Rm(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Rm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Si=class i extends he{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new B,f=new B,p=[],g=[],v=[],m=[];for(let d=0;d<=n;d++){let b=[],S=d/n,x=0;d===0&&o===0?x=.5/e:d===n&&c===Math.PI&&(x=-.5/e);for(let C=0;C<=e;C++){let T=C/e;h.x=-t*Math.cos(s+T*r)*Math.sin(o+S*a),h.y=t*Math.cos(o+S*a),h.z=t*Math.sin(s+T*r)*Math.sin(o+S*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),m.push(T+x,1-S),b.push(l++)}u.push(b)}for(let d=0;d<n;d++)for(let b=0;b<e;b++){let S=u[d][b+1],x=u[d][b],C=u[d+1][b],T=u[d+1][b+1];(d!==0||o>0)&&p.push(S,x,T),(d!==n-1||c<Math.PI)&&p.push(x,C,T)}this.setIndex(p),this.setAttribute("position",new Ft(g,3)),this.setAttribute("normal",new Ft(v,3)),this.setAttribute("uv",new Ft(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Wa=class extends Ds{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Af,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xa=class extends Ds{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ca(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Pm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Os=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},qa=class extends Os{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jc,endingEnd:Jc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Kc:r=t,a=2*e-n;break;case jc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Kc:o=t,c=2*n-e;break;case jc:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,d=-f*m+2*f*v-f*g,b=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,S=(-1-p)*m+(1.5+p)*v+.5*g,x=p*m-p*v;for(let C=0;C!==a;++C)r[C]=d*o[u+C]+b*o[l+C]+S*o[c+C]+x*o[h+C];return r}},Ya=class extends Os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(s-e),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},Za=class extends Os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ca(e,this.TimeBufferType),this.values=Ca(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ca(t.times,Array),values:Ca(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new qa(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ao:e=this.InterpolantFactoryMethodDiscrete;break;case Ia:e=this.InterpolantFactoryMethodLinear;break;case Ra:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ao;case this.InterpolantFactoryMethodLinear:return Ia;case this.InterpolantFactoryMethodSmooth:return Ra}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Pm(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ra,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*n,f=h-n,p=h+n;for(let g=0;g!==n;++g){let v=e[h+g];if(v!==e[f+g]||v!==e[p+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[h+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=Ia;var vs=class extends Wn{constructor(t,e,n){super(t,e,n)}};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=ao;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}};$a.prototype.ValueTypeName="color";var Ja=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}};Ja.prototype.ValueTypeName="number";var Ka=class extends Os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)yn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Lo=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ka(this.times,this.values,this.getValueSize(),t)}};Lo.prototype.ValueTypeName="quaternion";Lo.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends Wn{constructor(t,e,n){super(t,e,n)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=ao;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends Wn{constructor(t,e,n,s){super(t,e,n,s)}};ja.prototype.ValueTypeName="vector";var Qa=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let p=l[h],g=l[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Xf=new Qa,tl=class{constructor(t){this.manager=t!==void 0?t:Xf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};tl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rn=class extends vo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Hi=class extends he{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var el=class extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Th="\\[\\]\\.:\\/",Im=new RegExp("["+Th+"]","g"),Ah="[^"+Th+"]",Lm="[^"+Th.replace("\\.","")+"]",Dm=/((?:WC+[\/:])*)/.source.replace("WC",Ah),Um=/(WCOD+)?/.source.replace("WCOD",Lm),Nm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ah),Fm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ah),Om=new RegExp("^"+Dm+Um+Nm+Fm+"$"),zm=["material","materials","bones","map"],ih=class{constructor(t,e,n){let s=n||Te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Te=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Im,"")}static parseTrackName(t){let e=Om.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);zm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=ih;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xy=new Float32Array(1);var Do=class extends Oa{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Zu=new ve,Uo=class{constructor(t,e,n=0,s=1/0){this.ray=new fo(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Sr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Zu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zu),this}intersectObject(t,e=!0,n=[]){return sh(t,this,n,e),n.sort($u),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)sh(t[s],this,n,e);return n.sort($u),n}};function $u(i,t){return i.distance-t.distance}function sh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)sh(r[o],t,e,!0)}}function Eh(i,t,e,n){let s=Bm(n);switch(e){case gh:return i*t;case Pr:return i*t/s.components*s.byteLength;case ml:return i*t/s.components*s.byteLength;case xh:return i*t*2/s.components*s.byteLength;case gl:return i*t*2/s.components*s.byteLength;case vh:return i*t*3/s.components*s.byteLength;case ln:return i*t*4/s.components*s.byteLength;case vl:return i*t*4/s.components*s.byteLength;case Oo:case zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Bo:case ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yl:case bl:return Math.max(i,16)*Math.max(t,8)/4;case xl:case _l:return Math.max(i,8)*Math.max(t,8)/2;case Ml:case Sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Al:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case El:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ol:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case zl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Bl:case kl:case Vl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Gl:case Hl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Wl:case Xl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Bm(i){switch(i){case Qn:case fh:return{byteLength:1,components:1};case Er:case dh:case ti:return{byteLength:2,components:1};case dl:case pl:return{byteLength:2,components:4};case Ai:case fl:case Xn:return{byteLength:4,components:1};case ph:case mh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function md(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Vm(i){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<h.length;p++){let g=h[f],v=h[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,h[f]=v)}h.length=f+1;for(let p=0,g=h.length;p<g;p++){let v=h[p];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Gm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hm=`#ifdef USE_ALPHAHASH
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
#endif`,Wm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ym=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zm=`#ifdef USE_AOMAP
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
#endif`,$m=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jm=`#ifdef USE_BATCHING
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
#endif`,Km=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,t0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,e0=`#ifdef USE_IRIDESCENCE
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
#endif`,n0=`#ifdef USE_BUMPMAP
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
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,a0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,l0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,c0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,h0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,u0=`#define PI 3.141592653589793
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
} // validated`,f0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,d0=`vec3 transformedNormal = objectNormal;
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
#endif`,p0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,m0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,g0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,v0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,x0="gl_FragColor = linearToOutputTexel( gl_FragColor );",y0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_0=`#ifdef USE_ENVMAP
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
#endif`,b0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,M0=`#ifdef USE_ENVMAP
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
#endif`,S0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,w0=`#ifdef USE_ENVMAP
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
#endif`,T0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,A0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,E0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,C0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,R0=`#ifdef USE_GRADIENTMAP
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
}`,P0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,I0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,L0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,D0=`uniform bool receiveShadow;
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
#endif`,U0=`#ifdef USE_ENVMAP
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
#endif`,N0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,F0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,O0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,B0=`PhysicalMaterial material;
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
#endif`,k0=`struct PhysicalMaterial {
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
}`,V0=`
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
#endif`,G0=`#if defined( RE_IndirectDiffuse )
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
#endif`,H0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,W0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,X0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Z0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,J0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,K0=`#if defined( USE_POINTS_UV )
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
#endif`,j0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Q0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,eg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ng=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ig=`#ifdef USE_MORPHTARGETS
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
#endif`,sg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,og=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hg=`#ifdef USE_NORMALMAP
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
#endif`,ug=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_g=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ag=`float getShadowMask() {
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
}`,Eg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cg=`#ifdef USE_SKINNING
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
#endif`,Rg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pg=`#ifdef USE_SKINNING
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
#endif`,Ig=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ug=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ng=`#ifdef USE_TRANSMISSION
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
#endif`,Fg=`#ifdef USE_TRANSMISSION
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gg=`uniform sampler2D t2D;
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yg=`#include <common>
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
}`,Zg=`#if DEPTH_PACKING == 3200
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
}`,$g=`#define DISTANCE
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
}`,Jg=`#define DISTANCE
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
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qg=`uniform float scale;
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
}`,tv=`uniform vec3 diffuse;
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
}`,ev=`#include <common>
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
}`,nv=`uniform vec3 diffuse;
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
}`,iv=`#define LAMBERT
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
}`,sv=`#define LAMBERT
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
}`,rv=`#define MATCAP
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
}`,ov=`#define MATCAP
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
}`,av=`#define NORMAL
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
}`,lv=`#define NORMAL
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
}`,cv=`#define PHONG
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
}`,hv=`#define PHONG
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
}`,uv=`#define STANDARD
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
}`,fv=`#define STANDARD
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
}`,dv=`#define TOON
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
}`,pv=`#define TOON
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
}`,mv=`uniform float size;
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
}`,gv=`uniform vec3 diffuse;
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
}`,vv=`#include <common>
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
}`,xv=`uniform vec3 color;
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
}`,yv=`uniform float rotation;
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
}`,_v=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:Gm,alphahash_pars_fragment:Hm,alphamap_fragment:Wm,alphamap_pars_fragment:Xm,alphatest_fragment:qm,alphatest_pars_fragment:Ym,aomap_fragment:Zm,aomap_pars_fragment:$m,batching_pars_vertex:Jm,batching_vertex:Km,begin_vertex:jm,beginnormal_vertex:Qm,bsdfs:t0,iridescence_fragment:e0,bumpmap_pars_fragment:n0,clipping_planes_fragment:i0,clipping_planes_pars_fragment:s0,clipping_planes_pars_vertex:r0,clipping_planes_vertex:o0,color_fragment:a0,color_pars_fragment:l0,color_pars_vertex:c0,color_vertex:h0,common:u0,cube_uv_reflection_fragment:f0,defaultnormal_vertex:d0,displacementmap_pars_vertex:p0,displacementmap_vertex:m0,emissivemap_fragment:g0,emissivemap_pars_fragment:v0,colorspace_fragment:x0,colorspace_pars_fragment:y0,envmap_fragment:_0,envmap_common_pars_fragment:b0,envmap_pars_fragment:M0,envmap_pars_vertex:S0,envmap_physical_pars_fragment:U0,envmap_vertex:w0,fog_vertex:T0,fog_pars_vertex:A0,fog_fragment:E0,fog_pars_fragment:C0,gradientmap_pars_fragment:R0,lightmap_pars_fragment:P0,lights_lambert_fragment:I0,lights_lambert_pars_fragment:L0,lights_pars_begin:D0,lights_toon_fragment:N0,lights_toon_pars_fragment:F0,lights_phong_fragment:O0,lights_phong_pars_fragment:z0,lights_physical_fragment:B0,lights_physical_pars_fragment:k0,lights_fragment_begin:V0,lights_fragment_maps:G0,lights_fragment_end:H0,logdepthbuf_fragment:W0,logdepthbuf_pars_fragment:X0,logdepthbuf_pars_vertex:q0,logdepthbuf_vertex:Y0,map_fragment:Z0,map_pars_fragment:$0,map_particle_fragment:J0,map_particle_pars_fragment:K0,metalnessmap_fragment:j0,metalnessmap_pars_fragment:Q0,morphinstance_vertex:tg,morphcolor_vertex:eg,morphnormal_vertex:ng,morphtarget_pars_vertex:ig,morphtarget_vertex:sg,normal_fragment_begin:rg,normal_fragment_maps:og,normal_pars_fragment:ag,normal_pars_vertex:lg,normal_vertex:cg,normalmap_pars_fragment:hg,clearcoat_normal_fragment_begin:ug,clearcoat_normal_fragment_maps:fg,clearcoat_pars_fragment:dg,iridescence_pars_fragment:pg,opaque_fragment:mg,packing:gg,premultiplied_alpha_fragment:vg,project_vertex:xg,dithering_fragment:yg,dithering_pars_fragment:_g,roughnessmap_fragment:bg,roughnessmap_pars_fragment:Mg,shadowmap_pars_fragment:Sg,shadowmap_pars_vertex:wg,shadowmap_vertex:Tg,shadowmask_pars_fragment:Ag,skinbase_vertex:Eg,skinning_pars_vertex:Cg,skinning_vertex:Rg,skinnormal_vertex:Pg,specularmap_fragment:Ig,specularmap_pars_fragment:Lg,tonemapping_fragment:Dg,tonemapping_pars_fragment:Ug,transmission_fragment:Ng,transmission_pars_fragment:Fg,uv_pars_fragment:Og,uv_pars_vertex:zg,uv_vertex:Bg,worldpos_vertex:kg,background_vert:Vg,background_frag:Gg,backgroundCube_vert:Hg,backgroundCube_frag:Wg,cube_vert:Xg,cube_frag:qg,depth_vert:Yg,depth_frag:Zg,distanceRGBA_vert:$g,distanceRGBA_frag:Jg,equirect_vert:Kg,equirect_frag:jg,linedashed_vert:Qg,linedashed_frag:tv,meshbasic_vert:ev,meshbasic_frag:nv,meshlambert_vert:iv,meshlambert_frag:sv,meshmatcap_vert:rv,meshmatcap_frag:ov,meshnormal_vert:av,meshnormal_frag:lv,meshphong_vert:cv,meshphong_frag:hv,meshphysical_vert:uv,meshphysical_frag:fv,meshtoon_vert:dv,meshtoon_frag:pv,points_vert:mv,points_frag:gv,shadow_vert:vv,shadow_frag:xv,sprite_vert:yv,sprite_frag:_v},Tt={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},Ci={basic:{uniforms:cn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:cn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new ce(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:cn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:cn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:cn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new ce(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:cn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:cn([Tt.points,Tt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:cn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:cn([Tt.common,Tt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:cn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:cn([Tt.sprite,Tt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:cn([Tt.common,Tt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:cn([Tt.lights,Tt.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Ci.physical={uniforms:cn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var ql={r:0,b:0,g:0},Vs=new an,bv=new ve;function Mv(i,t,e,n,s,r,o){let a=new ce(0),c=r===!0?0:1,l,u,h=null,f=0,p=null;function g(S){let x=S.isScene===!0?S.background:null;return x&&x.isTexture&&(x=(S.backgroundBlurriness>0?e:t).get(x)),x}function v(S){let x=!1,C=g(S);C===null?d(a,c):C&&C.isColor&&(d(C,1),x=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,x){let C=g(x);C&&(C.isCubeTexture||C.mapping===No)?(u===void 0&&(u=new Ot(new ps(1,1,1),new me({name:"BackgroundCubeMaterial",uniforms:ks(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,M,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Vs.copy(x.backgroundRotation),Vs.x*=-1,Vs.y*=-1,Vs.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Vs.y*=-1,Vs.z*=-1),u.material.uniforms.envMap.value=C,u.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(bv.makeRotationFromEuler(Vs)),u.material.toneMapped=ue.getTransfer(C.colorSpace)!==_e,(h!==C||f!==C.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,h=C,f=C.version,p=i.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new Ot(new Fe(2,2),new me({name:"BackgroundMaterial",uniforms:ks(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ue.getTransfer(C.colorSpace)!==_e,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(h!==C||f!==C.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=C,f=C.version,p=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function d(S,x){S.getRGB(ql,Sh(i)),n.buffers.color.setClear(ql.r,ql.g,ql.b,x,o)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,x=1){a.set(S),c=x,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,d(a,c)},render:v,addToRenderList:m,dispose:b}}function Sv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(y,R,N,X,F){let H=!1,z=h(X,N,R);r!==z&&(r=z,l(r.object)),H=p(y,X,N,F),H&&g(y,X,N,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,x(y,R,N,X),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function h(y,R,N){let X=N.wireframe===!0,F=n[y.id];F===void 0&&(F={},n[y.id]=F);let H=F[R.id];H===void 0&&(H={},F[R.id]=H);let z=H[X];return z===void 0&&(z=f(c()),H[X]=z),z}function f(y){let R=[],N=[],X=[];for(let F=0;F<e;F++)R[F]=0,N[F]=0,X[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:X,object:y,attributes:{},index:null}}function p(y,R,N,X){let F=r.attributes,H=R.attributes,z=0,O=N.getAttributes();for(let U in O)if(O[U].location>=0){let Q=F[U],Z=H[U];if(Z===void 0&&(U==="instanceMatrix"&&y.instanceMatrix&&(Z=y.instanceMatrix),U==="instanceColor"&&y.instanceColor&&(Z=y.instanceColor)),Q===void 0||Q.attribute!==Z||Z&&Q.data!==Z.data)return!0;z++}return r.attributesNum!==z||r.index!==X}function g(y,R,N,X){let F={},H=R.attributes,z=0,O=N.getAttributes();for(let U in O)if(O[U].location>=0){let Q=H[U];Q===void 0&&(U==="instanceMatrix"&&y.instanceMatrix&&(Q=y.instanceMatrix),U==="instanceColor"&&y.instanceColor&&(Q=y.instanceColor));let Z={};Z.attribute=Q,Q&&Q.data&&(Z.data=Q.data),F[U]=Z,z++}r.attributes=F,r.attributesNum=z,r.index=X}function v(){let y=r.newAttributes;for(let R=0,N=y.length;R<N;R++)y[R]=0}function m(y){d(y,0)}function d(y,R){let N=r.newAttributes,X=r.enabledAttributes,F=r.attributeDivisors;N[y]=1,X[y]===0&&(i.enableVertexAttribArray(y),X[y]=1),F[y]!==R&&(i.vertexAttribDivisor(y,R),F[y]=R)}function b(){let y=r.newAttributes,R=r.enabledAttributes;for(let N=0,X=R.length;N<X;N++)R[N]!==y[N]&&(i.disableVertexAttribArray(N),R[N]=0)}function S(y,R,N,X,F,H,z){z===!0?i.vertexAttribIPointer(y,R,N,F,H):i.vertexAttribPointer(y,R,N,X,F,H)}function x(y,R,N,X){v();let F=X.attributes,H=N.getAttributes(),z=R.defaultAttributeValues;for(let O in H){let U=H[O];if(U.location>=0){let K=F[O];if(K===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(K=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(K=y.instanceColor)),K!==void 0){let Q=K.normalized,Z=K.itemSize,J=t.get(K);if(J===void 0)continue;let rt=J.buffer,I=J.type,ut=J.bytesPerElement,G=I===i.INT||I===i.UNSIGNED_INT||K.gpuType===fl;if(K.isInterleavedBufferAttribute){let $=K.data,it=$.stride,yt=K.offset;if($.isInstancedInterleavedBuffer){for(let dt=0;dt<U.locationSize;dt++)d(U.location+dt,$.meshPerAttribute);y.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let dt=0;dt<U.locationSize;dt++)m(U.location+dt);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let dt=0;dt<U.locationSize;dt++)S(U.location+dt,Z/U.locationSize,I,Q,it*ut,(yt+Z/U.locationSize*dt)*ut,G)}else{if(K.isInstancedBufferAttribute){for(let $=0;$<U.locationSize;$++)d(U.location+$,K.meshPerAttribute);y.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let $=0;$<U.locationSize;$++)m(U.location+$);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let $=0;$<U.locationSize;$++)S(U.location+$,Z/U.locationSize,I,Q,Z*ut,Z/U.locationSize*$*ut,G)}}else if(z!==void 0){let Q=z[O];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(U.location,Q);break;case 3:i.vertexAttrib3fv(U.location,Q);break;case 4:i.vertexAttrib4fv(U.location,Q);break;default:i.vertexAttrib1fv(U.location,Q)}}}}b()}function C(){A();for(let y in n){let R=n[y];for(let N in R){let X=R[N];for(let F in X)u(X[F].object),delete X[F];delete R[N]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;let R=n[y.id];for(let N in R){let X=R[N];for(let F in X)u(X[F].object),delete X[F];delete R[N]}delete n[y.id]}function M(y){for(let R in n){let N=n[R];if(N[y.id]===void 0)continue;let X=N[y.id];for(let F in X)u(X[F].object),delete X[F];delete N[y.id]}}function A(){_(),o=!0,r!==s&&(r=s,l(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:_,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfProgram:M,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function wv(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];e.update(p,n,1)}function c(l,u,h,f){if(h===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*f[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Tv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(M){return!(M!==ln&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){let A=M===ti&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==Qn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==Xn&&!A)}function c(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:b,maxVaryings:S,maxFragmentUniforms:x,vertexTextures:C,maxSamples:T}}function Av(i){let t=this,e=null,n=0,s=!1,r=!1,o=new xi,a=new Qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||n!==0||s;return s=f,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,p){let g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,d=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let b=r?0:n,S=b*4,x=d.clippingState||null;c.value=x,x=u(g,f,S,p);for(let C=0;C!==S;++C)x[C]=e[C];d.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,p,g){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let d=p+v*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<d)&&(m=new Float32Array(d));for(let S=0,x=p;S!==v;++S,x+=4)o.copy(h[S]).applyMatrix4(b,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Ev(i){let t=new WeakMap;function e(o,a){return a===cl?o.mapping=zs:a===hl&&(o.mapping=Bs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===cl||a===hl)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Fa(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Lr=4,qf=[.125,.215,.35,.446,.526,.582],Ws=20,Ch=new Rn,Yf=new ce,Rh=null,Ph=0,Ih=0,Lh=!1,Hs=(1+Math.sqrt(5))/2,Ir=1/Hs,Zf=[new B(-Hs,Ir,0),new B(Hs,Ir,0),new B(-Ir,0,Hs),new B(Ir,0,Hs),new B(0,Hs,-Ir),new B(0,Hs,Ir),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Cv=new B,$l=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Cv}=r;Rh=this._renderer.getRenderTarget(),Ph=this._renderer.getActiveCubeFace(),Ih=this._renderer.getActiveMipmapLevel(),Lh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Rh,Ph,Ih),this._renderer.xr.enabled=Lh,t.scissorTest=!1,Yl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===zs||t.mapping===Bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Rh=this._renderer.getRenderTarget(),Ph=this._renderer.getActiveCubeFace(),Ih=this._renderer.getActiveMipmapLevel(),Lh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ue,minFilter:Ue,generateMipmaps:!1,type:ti,format:ln,colorSpace:Vi,depthBuffer:!1},s=$f(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$f(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Rv(r)),this._blurMaterial=Pv(r,t,e)}return s}_compileMaterial(t){let e=new Ot(this._lodPlanes[0],t);this._renderer.compile(e,Ch)}_sceneToCubeUV(t,e,n,s,r){let c=new tn(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,p=h.toneMapping;h.getClearColor(Yf),h.toneMapping=ui,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let v=new po({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),m=new Ot(new ps,v),d=!1,b=t.background;b?b.isColor&&(v.color.copy(b),t.background=null,d=!0):(v.color.copy(Yf),d=!0);for(let S=0;S<6;S++){let x=S%3;x===0?(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[S],r.y,r.z)):x===1?(c.up.set(0,0,l[S]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[S],r.z)):(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[S]));let C=this._cubeSize;Yl(s,x*C,S>2?C:0,C,C),h.setRenderTarget(s),d&&h.render(m,c),h.render(t,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=p,h.autoClear=f,t.background=b}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===zs||t.mapping===Bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ot(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Yl(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Ch)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Zf[(s-r-1)%Zf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ot(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ws-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):Ws;m>Ws&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ws}`);let d=[],b=0;for(let M=0;M<Ws;++M){let A=M/v,_=Math.exp(-A*A/2);d.push(_),M===0?b+=_:M<m&&(b+=2*_)}for(let M=0;M<d.length;M++)d[M]=d[M]/b;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-n;let x=this._sizeLods[s],C=3*x*(s>S-Lr?s-S+Lr:0),T=4*(this._cubeSize-x);Yl(e,C,T,3*x,2*x),c.setRenderTarget(e),c.render(h,Ch)}};function Rv(i){let t=[],e=[],n=[],s=i,r=i-Lr+1+qf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Lr?c=qf[o-i+Lr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,v=3,m=2,d=1,b=new Float32Array(v*g*p),S=new Float32Array(m*g*p),x=new Float32Array(d*g*p);for(let T=0;T<p;T++){let M=T%3*2/3-1,A=T>2?0:-1,_=[M,A,0,M+2/3,A,0,M+2/3,A+1,0,M,A,0,M+2/3,A+1,0,M,A+1,0];b.set(_,v*g*T),S.set(f,m*g*T);let y=[T,T,T,T,T,T];x.set(y,d*g*T)}let C=new he;C.setAttribute("position",new Ce(b,v)),C.setAttribute("uv",new Ce(S,m)),C.setAttribute("faceIndex",new Ce(x,d)),t.push(C),s>Lr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function $f(i,t,e){let n=new Ne(i,t,e);return n.texture.mapping=No,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Yl(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Pv(i,t,e){let n=new Float32Array(Ws),s=new B(0,1,0);return new me({name:"SphericalGaussianBlur",defines:{n:Ws,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Gh(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function Jf(){return new me({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gh(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function Kf(){return new me({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function Gh(){return`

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
	`}function Iv(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===cl||c===hl,u=c===zs||c===Bs;if(l||u){let h=t.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new $l(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let p=a.image;return l&&p&&p.height>0||u&&p&&s(p)?(e===null&&(e=new $l(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Lv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&_r("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Dv(i,t,e,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(h){let f=h.attributes;for(let p in f)t.update(f[p],i.ARRAY_BUFFER)}function l(h){let f=[],p=h.index,g=h.attributes.position,v=0;if(p!==null){let b=p.array;v=p.version;for(let S=0,x=b.length;S<x;S+=3){let C=b[S+0],T=b[S+1],M=b[S+2];f.push(C,T,T,M,M,C)}}else if(g!==void 0){let b=g.array;v=g.version;for(let S=0,x=b.length/3-1;S<x;S+=3){let C=S+0,T=S+1,M=S+2;f.push(C,T,T,M,M,C)}}else return;let m=new(Mh(f)?go:mo)(f,1);m.version=v;let d=r.get(h);d&&t.remove(d),r.set(h,m)}function u(h){let f=r.get(h);if(f){let p=h.index;p!==null&&f.version<p.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Uv(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,p){i.drawElements(n,p,r,f*o),e.update(p,n,1)}function l(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*o,g),e.update(p,n,g))}function u(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,n,1)}function h(f,p,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)l(f[d]/o,p[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,v,0,g);let d=0;for(let b=0;b<g;b++)d+=p[b]*v[b];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Nv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Fv(i,t,e){let n=new WeakMap,s=new Ae;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let _=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",_)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],S=0;p===!0&&(S=1),g===!0&&(S=2),v===!0&&(S=3);let x=a.attributes.position.count*S,C=1;x>t.maxTextureSize&&(C=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let T=new Float32Array(x*C*4*h),M=new uo(T,x,C,h);M.type=Xn,M.needsUpdate=!0;let A=S*4;for(let y=0;y<h;y++){let R=m[y],N=d[y],X=b[y],F=x*C*4*y;for(let H=0;H<R.count;H++){let z=H*A;p===!0&&(s.fromBufferAttribute(R,H),T[F+z+0]=s.x,T[F+z+1]=s.y,T[F+z+2]=s.z,T[F+z+3]=0),g===!0&&(s.fromBufferAttribute(N,H),T[F+z+4]=s.x,T[F+z+5]=s.y,T[F+z+6]=s.z,T[F+z+7]=0),v===!0&&(s.fromBufferAttribute(X,H),T[F+z+8]=s.x,T[F+z+9]=s.y,T[F+z+10]=s.z,T[F+z+11]=X.itemSize===4?s.w:1)}}f={count:h,texture:M,size:new Ct(x,C)},n.set(a,f),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Ov(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var gd=new An,jf=new Us(1,1),vd=new uo,xd=new Mr,yd=new xo,Qf=[],td=[],ed=new Float32Array(16),nd=new Float32Array(9),id=new Float32Array(4);function Ur(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Qf[s];if(r===void 0&&(r=new Float32Array(s),Qf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Kl(i,t){let e=td[t];e===void 0&&(e=new Int32Array(t),td[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function zv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Bv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2fv(this.addr,t),Ye(e,t)}}function kv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;i.uniform3fv(this.addr,t),Ye(e,t)}}function Vv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4fv(this.addr,t),Ye(e,t)}}function Gv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;id.set(n),i.uniformMatrix2fv(this.addr,!1,id),Ye(e,n)}}function Hv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;nd.set(n),i.uniformMatrix3fv(this.addr,!1,nd),Ye(e,n)}}function Wv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;ed.set(n),i.uniformMatrix4fv(this.addr,!1,ed),Ye(e,n)}}function Xv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function qv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2iv(this.addr,t),Ye(e,t)}}function Yv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3iv(this.addr,t),Ye(e,t)}}function Zv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4iv(this.addr,t),Ye(e,t)}}function $v(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Jv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2uiv(this.addr,t),Ye(e,t)}}function Kv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3uiv(this.addr,t),Ye(e,t)}}function jv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4uiv(this.addr,t),Ye(e,t)}}function Qv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(jf.compareFunction=yh,r=jf):r=gd,e.setTexture2D(t||r,s)}function tx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||xd,s)}function ex(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||yd,s)}function nx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||vd,s)}function ix(i){switch(i){case 5126:return zv;case 35664:return Bv;case 35665:return kv;case 35666:return Vv;case 35674:return Gv;case 35675:return Hv;case 35676:return Wv;case 5124:case 35670:return Xv;case 35667:case 35671:return qv;case 35668:case 35672:return Yv;case 35669:case 35673:return Zv;case 5125:return $v;case 36294:return Jv;case 36295:return Kv;case 36296:return jv;case 35678:case 36198:case 36298:case 36306:case 35682:return Qv;case 35679:case 36299:case 36307:return tx;case 35680:case 36300:case 36308:case 36293:return ex;case 36289:case 36303:case 36311:case 36292:return nx}}function sx(i,t){i.uniform1fv(this.addr,t)}function rx(i,t){let e=Ur(t,this.size,2);i.uniform2fv(this.addr,e)}function ox(i,t){let e=Ur(t,this.size,3);i.uniform3fv(this.addr,e)}function ax(i,t){let e=Ur(t,this.size,4);i.uniform4fv(this.addr,e)}function lx(i,t){let e=Ur(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function cx(i,t){let e=Ur(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function hx(i,t){let e=Ur(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ux(i,t){i.uniform1iv(this.addr,t)}function fx(i,t){i.uniform2iv(this.addr,t)}function dx(i,t){i.uniform3iv(this.addr,t)}function px(i,t){i.uniform4iv(this.addr,t)}function mx(i,t){i.uniform1uiv(this.addr,t)}function gx(i,t){i.uniform2uiv(this.addr,t)}function vx(i,t){i.uniform3uiv(this.addr,t)}function xx(i,t){i.uniform4uiv(this.addr,t)}function yx(i,t,e){let n=this.cache,s=t.length,r=Kl(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||gd,r[o])}function _x(i,t,e){let n=this.cache,s=t.length,r=Kl(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||xd,r[o])}function bx(i,t,e){let n=this.cache,s=t.length,r=Kl(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||yd,r[o])}function Mx(i,t,e){let n=this.cache,s=t.length,r=Kl(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||vd,r[o])}function Sx(i){switch(i){case 5126:return sx;case 35664:return rx;case 35665:return ox;case 35666:return ax;case 35674:return lx;case 35675:return cx;case 35676:return hx;case 5124:case 35670:return ux;case 35667:case 35671:return fx;case 35668:case 35672:return dx;case 35669:case 35673:return px;case 5125:return mx;case 36294:return gx;case 36295:return vx;case 36296:return xx;case 35678:case 36198:case 36298:case 36306:case 35682:return yx;case 35679:case 36299:case 36307:return _x;case 35680:case 36300:case 36308:case 36293:return bx;case 36289:case 36303:case 36311:case 36292:return Mx}}var Uh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ix(e.type)}},Nh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sx(e.type)}},Fh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Dh=/(\w+)(\])?(\[|\.)?/g;function sd(i,t){i.seq.push(t),i.map[t.id]=t}function wx(i,t,e){let n=i.name,s=n.length;for(Dh.lastIndex=0;;){let r=Dh.exec(n),o=Dh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){sd(e,l===void 0?new Uh(a,i,t):new Nh(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Fh(a),sd(e,h)),e=h}}}var Dr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);wx(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function rd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Tx=37297,Ax=0;function Ex(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var od=new Qt;function Cx(i){ue._getMatrix(od,ue.workingColorSpace,i);let t=`mat3( ${od.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case lo:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ad(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Ex(i.getShaderSource(t),a)}else return r}function Rx(i,t){let e=Cx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Px(i,t){let e;switch(t){case xf:e="Linear";break;case yf:e="Reinhard";break;case _f:e="Cineon";break;case bf:e="ACESFilmic";break;case Sf:e="AgX";break;case wf:e="Neutral";break;case Mf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Zl=new B;function Ix(){ue.getLuminanceCoefficients(Zl);let i=Zl.x.toFixed(4),t=Zl.y.toFixed(4),e=Zl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vo).join(`
`)}function Dx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ux(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Vo(i){return i!==""}function ld(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function cd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Nx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oh(i){return i.replace(Nx,Ox)}var Fx=new Map;function Ox(i,t){let e=te[t];if(e===void 0){let n=Fx.get(t);if(n!==void 0)e=te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Oh(e)}var zx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hd(i){return i.replace(zx,Bx)}function Bx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ud(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function kx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===oh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ju?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wi&&(t="SHADOWMAP_TYPE_VSM"),t}function Vx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case zs:case Bs:t="ENVMAP_TYPE_CUBE";break;case No:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Gx(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Bs:t="ENVMAP_MODE_REFRACTION";break}return t}function Hx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case hh:t="ENVMAP_BLENDING_MULTIPLY";break;case gf:t="ENVMAP_BLENDING_MIX";break;case vf:t="ENVMAP_BLENDING_ADD";break}return t}function Wx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Xx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=kx(e),l=Vx(e),u=Gx(e),h=Hx(e),f=Wx(e),p=Lx(e),g=Dx(r),v=s.createProgram(),m,d,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Vo).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Vo).join(`
`),d.length>0&&(d+=`
`)):(m=[ud(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vo).join(`
`),d=[ud(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ui?"#define TONE_MAPPING":"",e.toneMapping!==ui?te.tonemapping_pars_fragment:"",e.toneMapping!==ui?Px("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,Rx("linearToOutputTexel",e.outputColorSpace),Ix(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Vo).join(`
`)),o=Oh(o),o=ld(o,e),o=cd(o,e),a=Oh(a),a=ld(a,e),a=cd(a,e),o=hd(o),a=hd(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===_h?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let S=b+m+o,x=b+d+a,C=rd(s,s.VERTEX_SHADER,S),T=rd(s,s.FRAGMENT_SHADER,x);s.attachShader(v,C),s.attachShader(v,T),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function M(R){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(v)||"",X=s.getShaderInfoLog(C)||"",F=s.getShaderInfoLog(T)||"",H=N.trim(),z=X.trim(),O=F.trim(),U=!0,K=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,C,T);else{let Q=ad(s,C,"vertex"),Z=ad(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+H+`
`+Q+`
`+Z)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(z===""||O==="")&&(K=!1);K&&(R.diagnostics={runnable:U,programLog:H,vertexShader:{log:z,prefix:m},fragmentShader:{log:O,prefix:d}})}s.deleteShader(C),s.deleteShader(T),A=new Dr(s,v),_=Ux(s,v)}let A;this.getUniforms=function(){return A===void 0&&M(this),A};let _;this.getAttributes=function(){return _===void 0&&M(this),_};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,Tx)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ax++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=T,this}var qx=0,zh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Bh(t),e.set(t,n)),n}},Bh=class{constructor(t){this.id=qx++,this.code=t,this.usedTimes=0}};function Yx(i,t,e,n,s,r,o){let a=new Sr,c=new zh,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,y,R,N,X){let F=N.fog,H=X.geometry,z=_.isMeshStandardMaterial?N.environment:null,O=(_.isMeshStandardMaterial?e:t).get(_.envMap||z),U=O&&O.mapping===No?O.image.height:null,K=g[_.type];_.precision!==null&&(p=s.getMaxPrecision(_.precision),p!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",p,"instead."));let Q=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Z=Q!==void 0?Q.length:0,J=0;H.morphAttributes.position!==void 0&&(J=1),H.morphAttributes.normal!==void 0&&(J=2),H.morphAttributes.color!==void 0&&(J=3);let rt,I,ut,G;if(K){let de=Ci[K];rt=de.vertexShader,I=de.fragmentShader}else rt=_.vertexShader,I=_.fragmentShader,c.update(_),ut=c.getVertexShaderID(_),G=c.getFragmentShaderID(_);let $=i.getRenderTarget(),it=i.state.buffers.depth.getReversed(),yt=X.isInstancedMesh===!0,dt=X.isBatchedMesh===!0,Bt=!!_.map,ee=!!_.matcap,D=!!O,re=!!_.aoMap,Wt=!!_.lightMap,Vt=!!_.bumpMap,k=!!_.normalMap,xt=!!_.displacementMap,lt=!!_.emissiveMap,vt=!!_.metalnessMap,kt=!!_.roughnessMap,_t=_.anisotropy>0,P=_.clearcoat>0,w=_.dispersion>0,W=_.iridescence>0,j=_.sheen>0,ot=_.transmission>0,tt=_t&&!!_.anisotropyMap,Et=P&&!!_.clearcoatMap,mt=P&&!!_.clearcoatNormalMap,Pt=P&&!!_.clearcoatRoughnessMap,It=W&&!!_.iridescenceMap,pt=W&&!!_.iridescenceThicknessMap,wt=j&&!!_.sheenColorMap,Ut=j&&!!_.sheenRoughnessMap,zt=!!_.specularMap,Mt=!!_.specularColorMap,Kt=!!_.specularIntensityMap,L=ot&&!!_.transmissionMap,ct=ot&&!!_.thicknessMap,gt=!!_.gradientMap,St=!!_.alphaMap,ft=_.alphaTest>0,at=!!_.alphaHash,Lt=!!_.extensions,Zt=ui;_.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Zt=i.toneMapping);let ne={shaderID:K,shaderType:_.type,shaderName:_.name,vertexShader:rt,fragmentShader:I,defines:_.defines,customVertexShaderID:ut,customFragmentShaderID:G,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:p,batching:dt,batchingColor:dt&&X._colorsTexture!==null,instancing:yt,instancingColor:yt&&X.instanceColor!==null,instancingMorph:yt&&X.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Vi,alphaToCoverage:!!_.alphaToCoverage,map:Bt,matcap:ee,envMap:D,envMapMode:D&&O.mapping,envMapCubeUVHeight:U,aoMap:re,lightMap:Wt,bumpMap:Vt,normalMap:k,displacementMap:f&&xt,emissiveMap:lt,normalMapObjectSpace:k&&_.normalMapType===Rf,normalMapTangentSpace:k&&_.normalMapType===Cf,metalnessMap:vt,roughnessMap:kt,anisotropy:_t,anisotropyMap:tt,clearcoat:P,clearcoatMap:Et,clearcoatNormalMap:mt,clearcoatRoughnessMap:Pt,dispersion:w,iridescence:W,iridescenceMap:It,iridescenceThicknessMap:pt,sheen:j,sheenColorMap:wt,sheenRoughnessMap:Ut,specularMap:zt,specularColorMap:Mt,specularIntensityMap:Kt,transmission:ot,transmissionMap:L,thicknessMap:ct,gradientMap:gt,opaque:_.transparent===!1&&_.blending===Is&&_.alphaToCoverage===!1,alphaMap:St,alphaTest:ft,alphaHash:at,combine:_.combine,mapUv:Bt&&v(_.map.channel),aoMapUv:re&&v(_.aoMap.channel),lightMapUv:Wt&&v(_.lightMap.channel),bumpMapUv:Vt&&v(_.bumpMap.channel),normalMapUv:k&&v(_.normalMap.channel),displacementMapUv:xt&&v(_.displacementMap.channel),emissiveMapUv:lt&&v(_.emissiveMap.channel),metalnessMapUv:vt&&v(_.metalnessMap.channel),roughnessMapUv:kt&&v(_.roughnessMap.channel),anisotropyMapUv:tt&&v(_.anisotropyMap.channel),clearcoatMapUv:Et&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:mt&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pt&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&v(_.sheenRoughnessMap.channel),specularMapUv:zt&&v(_.specularMap.channel),specularColorMapUv:Mt&&v(_.specularColorMap.channel),specularIntensityMapUv:Kt&&v(_.specularIntensityMap.channel),transmissionMapUv:L&&v(_.transmissionMap.channel),thicknessMapUv:ct&&v(_.thicknessMap.channel),alphaMapUv:St&&v(_.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(k||_t),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!H.attributes.uv&&(Bt||St),fog:!!F,useFog:_.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:it,skinning:X.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:J,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Zt,decodeVideoTexture:Bt&&_.map.isVideoTexture===!0&&ue.getTransfer(_.map.colorSpace)===_e,decodeVideoTextureEmissive:lt&&_.emissiveMap.isVideoTexture===!0&&ue.getTransfer(_.emissiveMap.colorSpace)===_e,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Be,flipSided:_.side===en,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Lt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&_.extensions.multiDraw===!0||dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ne.vertexUv1s=l.has(1),ne.vertexUv2s=l.has(2),ne.vertexUv3s=l.has(3),l.clear(),ne}function d(_){let y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)y.push(R),y.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(b(y,_),S(y,_),y.push(i.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function b(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function S(_,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),_.push(a.mask)}function x(_){let y=g[_.type],R;if(y){let N=Ci[y];R=kf.clone(N.uniforms)}else R=_.uniforms;return R}function C(_,y){let R;for(let N=0,X=u.length;N<X;N++){let F=u[N];if(F.cacheKey===y){R=F,++R.usedTimes;break}}return R===void 0&&(R=new Xx(i,y,_,r),u.push(R)),R}function T(_){if(--_.usedTimes===0){let y=u.indexOf(_);u[y]=u[u.length-1],u.pop(),_.destroy()}}function M(_){c.remove(_)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:x,acquireProgram:C,releaseProgram:T,releaseShaderCache:M,programs:u,dispose:A}}function Zx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function $x(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function fd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function dd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,f,p,g,v,m){let d=i[t];return d===void 0?(d={id:h.id,object:h,geometry:f,material:p,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},i[t]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=v,d.group=m),t++,d}function a(h,f,p,g,v,m){let d=o(h,f,p,g,v,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function c(h,f,p,g,v,m){let d=o(h,f,p,g,v,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function l(h,f){e.length>1&&e.sort(h||$x),n.length>1&&n.sort(f||fd),s.length>1&&s.sort(f||fd)}function u(){for(let h=t,f=i.length;h<f;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function Jx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new dd,i.set(n,[o])):s>=r.length?(o=new dd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Kx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new ce};break;case"SpotLight":e={position:new B,direction:new B,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new ce,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":e={color:new ce,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function jx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Qx=0;function t1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function e1(i){let t=new Kx,e=jx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new B);let s=new B,r=new ve,o=new ve;function a(l){let u=0,h=0,f=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let p=0,g=0,v=0,m=0,d=0,b=0,S=0,x=0,C=0,T=0,M=0;l.sort(t1);for(let _=0,y=l.length;_<y;_++){let R=l[_],N=R.color,X=R.intensity,F=R.distance,H=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=N.r*X,h+=N.g*X,f+=N.b*X;else if(R.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(R.sh.coefficients[z],X);M++}else if(R.isDirectionalLight){let z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let O=R.shadow,U=e.get(R);U.shadowIntensity=O.intensity,U.shadowBias=O.bias,U.shadowNormalBias=O.normalBias,U.shadowRadius=O.radius,U.shadowMapSize=O.mapSize,n.directionalShadow[p]=U,n.directionalShadowMap[p]=H,n.directionalShadowMatrix[p]=R.shadow.matrix,b++}n.directional[p]=z,p++}else if(R.isSpotLight){let z=t.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(N).multiplyScalar(X),z.distance=F,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,n.spot[v]=z;let O=R.shadow;if(R.map&&(n.spotLightMap[C]=R.map,C++,O.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[v]=O.matrix,R.castShadow){let U=e.get(R);U.shadowIntensity=O.intensity,U.shadowBias=O.bias,U.shadowNormalBias=O.normalBias,U.shadowRadius=O.radius,U.shadowMapSize=O.mapSize,n.spotShadow[v]=U,n.spotShadowMap[v]=H,x++}v++}else if(R.isRectAreaLight){let z=t.get(R);z.color.copy(N).multiplyScalar(X),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=z,m++}else if(R.isPointLight){let z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){let O=R.shadow,U=e.get(R);U.shadowIntensity=O.intensity,U.shadowBias=O.bias,U.shadowNormalBias=O.normalBias,U.shadowRadius=O.radius,U.shadowMapSize=O.mapSize,U.shadowCameraNear=O.camera.near,U.shadowCameraFar=O.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=R.shadow.matrix,S++}n.point[g]=z,g++}else if(R.isHemisphereLight){let z=t.get(R);z.skyColor.copy(R.color).multiplyScalar(X),z.groundColor.copy(R.groundColor).multiplyScalar(X),n.hemi[d]=z,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let A=n.hash;(A.directionalLength!==p||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==m||A.hemiLength!==d||A.numDirectionalShadows!==b||A.numPointShadows!==S||A.numSpotShadows!==x||A.numSpotMaps!==C||A.numLightProbes!==M)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=x+C-T,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=M,A.directionalLength=p,A.pointLength=g,A.spotLength=v,A.rectAreaLength=m,A.hemiLength=d,A.numDirectionalShadows=b,A.numPointShadows=S,A.numSpotShadows=x,A.numSpotMaps=C,A.numLightProbes=M,n.version=Qx++)}function c(l,u){let h=0,f=0,p=0,g=0,v=0,m=u.matrixWorldInverse;for(let d=0,b=l.length;d<b;d++){let S=l[d];if(S.isDirectionalLight){let x=n.directional[h];x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),h++}else if(S.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(S.width*.5,0,0),x.halfHeight.set(0,S.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(S.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function pd(i){let t=new e1(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function n1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new pd(i),t.set(s,[a])):r>=o.length?(a=new pd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var i1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,s1=`uniform sampler2D shadow_pass;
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
}`;function r1(i,t,e){let n=new _o,s=new Ct,r=new Ct,o=new Ae,a=new Wa({depthPacking:Ef}),c=new Xa,l={},u=e.maxTextureSize,h={[hi]:en,[en]:hi,[Be]:Be},f=new me({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:i1,fragmentShader:s1}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new he;g.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ot(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oh;let d=this.type;this.render=function(T,M,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let _=i.getRenderTarget(),y=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Wi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let X=d!==wi&&this.type===wi,F=d===wi&&this.type!==wi;for(let H=0,z=T.length;H<z;H++){let O=T[H],U=O.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let K=U.getFrameExtents();if(s.multiply(K),r.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/K.x),s.x=r.x*K.x,U.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/K.y),s.y=r.y*K.y,U.mapSize.y=r.y)),U.map===null||X===!0||F===!0){let Z=this.type!==wi?{minFilter:Tn,magFilter:Tn}:{};U.map!==null&&U.map.dispose(),U.map=new Ne(s.x,s.y,Z),U.map.texture.name=O.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();let Q=U.getViewportCount();for(let Z=0;Z<Q;Z++){let J=U.getViewport(Z);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),N.viewport(o),U.updateMatrices(O,Z),n=U.getFrustum(),x(M,A,U.camera,O,this.type)}U.isPointLightShadow!==!0&&this.type===wi&&b(U,A),U.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(_,y,R)};function b(T,M){let A=t.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ne(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(M,null,A,f,v,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(M,null,A,p,v,null)}function S(T,M,A,_){let y=null,R=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)y=R;else if(y=A.isPointLight===!0?c:a,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let N=y.uuid,X=M.uuid,F=l[N];F===void 0&&(F={},l[N]=F);let H=F[X];H===void 0&&(H=y.clone(),F[X]=H,M.addEventListener("dispose",C)),y=H}if(y.visible=M.visible,y.wireframe=M.wireframe,_===wi?y.side=M.shadowSide!==null?M.shadowSide:M.side:y.side=M.shadowSide!==null?M.shadowSide:h[M.side],y.alphaMap=M.alphaMap,y.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,y.map=M.map,y.clipShadows=M.clipShadows,y.clippingPlanes=M.clippingPlanes,y.clipIntersection=M.clipIntersection,y.displacementMap=M.displacementMap,y.displacementScale=M.displacementScale,y.displacementBias=M.displacementBias,y.wireframeLinewidth=M.wireframeLinewidth,y.linewidth=M.linewidth,A.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let N=i.properties.get(y);N.light=A}return y}function x(T,M,A,_,y){if(T.visible===!1)return;if(T.layers.test(M.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===wi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);let X=t.update(T),F=T.material;if(Array.isArray(F)){let H=X.groups;for(let z=0,O=H.length;z<O;z++){let U=H[z],K=F[U.materialIndex];if(K&&K.visible){let Q=S(T,K,_,y);T.onBeforeShadow(i,T,M,A,X,Q,U),i.renderBufferDirect(A,null,X,Q,T,U),T.onAfterShadow(i,T,M,A,X,Q,U)}}}else if(F.visible){let H=S(T,F,_,y);T.onBeforeShadow(i,T,M,A,X,H,null),i.renderBufferDirect(A,null,X,H,T,null),T.onAfterShadow(i,T,M,A,X,H,null)}}let N=T.children;for(let X=0,F=N.length;X<F;X++)x(N[X],M,A,_,y)}function C(T){T.target.removeEventListener("dispose",C);for(let A in l){let _=l[A],y=T.target.uuid;y in _&&(_[y].dispose(),delete _[y])}}}var o1={[nl]:il,[sl]:al,[rl]:ll,[Ls]:ol,[il]:nl,[al]:sl,[ll]:rl,[ol]:Ls};function a1(i,t){function e(){let L=!1,ct=new Ae,gt=null,St=new Ae(0,0,0,0);return{setMask:function(ft){gt!==ft&&!L&&(i.colorMask(ft,ft,ft,ft),gt=ft)},setLocked:function(ft){L=ft},setClear:function(ft,at,Lt,Zt,ne){ne===!0&&(ft*=Zt,at*=Zt,Lt*=Zt),ct.set(ft,at,Lt,Zt),St.equals(ct)===!1&&(i.clearColor(ft,at,Lt,Zt),St.copy(ct))},reset:function(){L=!1,gt=null,St.set(-1,0,0,0)}}}function n(){let L=!1,ct=!1,gt=null,St=null,ft=null;return{setReversed:function(at){if(ct!==at){let Lt=t.get("EXT_clip_control");at?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),ct=at;let Zt=ft;ft=null,this.setClear(Zt)}},getReversed:function(){return ct},setTest:function(at){at?$(i.DEPTH_TEST):it(i.DEPTH_TEST)},setMask:function(at){gt!==at&&!L&&(i.depthMask(at),gt=at)},setFunc:function(at){if(ct&&(at=o1[at]),St!==at){switch(at){case nl:i.depthFunc(i.NEVER);break;case il:i.depthFunc(i.ALWAYS);break;case sl:i.depthFunc(i.LESS);break;case Ls:i.depthFunc(i.LEQUAL);break;case rl:i.depthFunc(i.EQUAL);break;case ol:i.depthFunc(i.GEQUAL);break;case al:i.depthFunc(i.GREATER);break;case ll:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}St=at}},setLocked:function(at){L=at},setClear:function(at){ft!==at&&(ct&&(at=1-at),i.clearDepth(at),ft=at)},reset:function(){L=!1,gt=null,St=null,ft=null,ct=!1}}}function s(){let L=!1,ct=null,gt=null,St=null,ft=null,at=null,Lt=null,Zt=null,ne=null;return{setTest:function(de){L||(de?$(i.STENCIL_TEST):it(i.STENCIL_TEST))},setMask:function(de){ct!==de&&!L&&(i.stencilMask(de),ct=de)},setFunc:function(de,Zn,Fn){(gt!==de||St!==Zn||ft!==Fn)&&(i.stencilFunc(de,Zn,Fn),gt=de,St=Zn,ft=Fn)},setOp:function(de,Zn,Fn){(at!==de||Lt!==Zn||Zt!==Fn)&&(i.stencilOp(de,Zn,Fn),at=de,Lt=Zn,Zt=Fn)},setLocked:function(de){L=de},setClear:function(de){ne!==de&&(i.clearStencil(de),ne=de)},reset:function(){L=!1,ct=null,gt=null,St=null,ft=null,at=null,Lt=null,Zt=null,ne=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,p=[],g=null,v=!1,m=null,d=null,b=null,S=null,x=null,C=null,T=null,M=new ce(0,0,0),A=0,_=!1,y=null,R=null,N=null,X=null,F=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,O=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(U)[1]),z=O>=1):U.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),z=O>=2);let K=null,Q={},Z=i.getParameter(i.SCISSOR_BOX),J=i.getParameter(i.VIEWPORT),rt=new Ae().fromArray(Z),I=new Ae().fromArray(J);function ut(L,ct,gt,St){let ft=new Uint8Array(4),at=i.createTexture();i.bindTexture(L,at),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Lt=0;Lt<gt;Lt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(ct,0,i.RGBA,1,1,St,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(ct+Lt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return at}let G={};G[i.TEXTURE_2D]=ut(i.TEXTURE_2D,i.TEXTURE_2D,1),G[i.TEXTURE_CUBE_MAP]=ut(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[i.TEXTURE_2D_ARRAY]=ut(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),G[i.TEXTURE_3D]=ut(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(i.DEPTH_TEST),o.setFunc(Ls),Vt(!1),k(rh),$(i.CULL_FACE),re(Wi);function $(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function it(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function yt(L,ct){return h[L]!==ct?(i.bindFramebuffer(L,ct),h[L]=ct,L===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ct),L===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ct),!0):!1}function dt(L,ct){let gt=p,St=!1;if(L){gt=f.get(ct),gt===void 0&&(gt=[],f.set(ct,gt));let ft=L.textures;if(gt.length!==ft.length||gt[0]!==i.COLOR_ATTACHMENT0){for(let at=0,Lt=ft.length;at<Lt;at++)gt[at]=i.COLOR_ATTACHMENT0+at;gt.length=ft.length,St=!0}}else gt[0]!==i.BACK&&(gt[0]=i.BACK,St=!0);St&&i.drawBuffers(gt)}function Bt(L){return g!==L?(i.useProgram(L),g=L,!0):!1}let ee={[fs]:i.FUNC_ADD,[Qu]:i.FUNC_SUBTRACT,[tf]:i.FUNC_REVERSE_SUBTRACT};ee[ef]=i.MIN,ee[nf]=i.MAX;let D={[sf]:i.ZERO,[Xi]:i.ONE,[rf]:i.SRC_COLOR,[vr]:i.SRC_ALPHA,[uf]:i.SRC_ALPHA_SATURATE,[cf]:i.DST_COLOR,[af]:i.DST_ALPHA,[of]:i.ONE_MINUS_SRC_COLOR,[_i]:i.ONE_MINUS_SRC_ALPHA,[hf]:i.ONE_MINUS_DST_COLOR,[lf]:i.ONE_MINUS_DST_ALPHA,[ff]:i.CONSTANT_COLOR,[df]:i.ONE_MINUS_CONSTANT_COLOR,[pf]:i.CONSTANT_ALPHA,[mf]:i.ONE_MINUS_CONSTANT_ALPHA};function re(L,ct,gt,St,ft,at,Lt,Zt,ne,de){if(L===Wi){v===!0&&(it(i.BLEND),v=!1);return}if(v===!1&&($(i.BLEND),v=!0),L!==Ti){if(L!==m||de!==_){if((d!==fs||x!==fs)&&(i.blendEquation(i.FUNC_ADD),d=fs,x=fs),de)switch(L){case Is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ah:i.blendFunc(i.ONE,i.ONE);break;case lh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ch:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ah:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case lh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ch:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}b=null,S=null,C=null,T=null,M.set(0,0,0),A=0,m=L,_=de}return}ft=ft||ct,at=at||gt,Lt=Lt||St,(ct!==d||ft!==x)&&(i.blendEquationSeparate(ee[ct],ee[ft]),d=ct,x=ft),(gt!==b||St!==S||at!==C||Lt!==T)&&(i.blendFuncSeparate(D[gt],D[St],D[at],D[Lt]),b=gt,S=St,C=at,T=Lt),(Zt.equals(M)===!1||ne!==A)&&(i.blendColor(Zt.r,Zt.g,Zt.b,ne),M.copy(Zt),A=ne),m=L,_=!1}function Wt(L,ct){L.side===Be?it(i.CULL_FACE):$(i.CULL_FACE);let gt=L.side===en;ct&&(gt=!gt),Vt(gt),L.blending===Is&&L.transparent===!1?re(Wi):re(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let St=L.stencilWrite;a.setTest(St),St&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),lt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):it(i.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(L){y!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),y=L)}function k(L){L!==Ju?($(i.CULL_FACE),L!==R&&(L===rh?i.cullFace(i.BACK):L===Ku?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):it(i.CULL_FACE),R=L}function xt(L){L!==N&&(z&&i.lineWidth(L),N=L)}function lt(L,ct,gt){L?($(i.POLYGON_OFFSET_FILL),(X!==ct||F!==gt)&&(i.polygonOffset(ct,gt),X=ct,F=gt)):it(i.POLYGON_OFFSET_FILL)}function vt(L){L?$(i.SCISSOR_TEST):it(i.SCISSOR_TEST)}function kt(L){L===void 0&&(L=i.TEXTURE0+H-1),K!==L&&(i.activeTexture(L),K=L)}function _t(L,ct,gt){gt===void 0&&(K===null?gt=i.TEXTURE0+H-1:gt=K);let St=Q[gt];St===void 0&&(St={type:void 0,texture:void 0},Q[gt]=St),(St.type!==L||St.texture!==ct)&&(K!==gt&&(i.activeTexture(gt),K=gt),i.bindTexture(L,ct||G[L]),St.type=L,St.texture=ct)}function P(){let L=Q[K];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function W(){try{i.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function j(){try{i.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ot(){try{i.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function tt(){try{i.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Et(){try{i.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function mt(){try{i.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Pt(){try{i.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function It(){try{i.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function pt(){try{i.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function wt(L){rt.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),rt.copy(L))}function Ut(L){I.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),I.copy(L))}function zt(L,ct){let gt=l.get(ct);gt===void 0&&(gt=new WeakMap,l.set(ct,gt));let St=gt.get(L);St===void 0&&(St=i.getUniformBlockIndex(ct,L.name),gt.set(L,St))}function Mt(L,ct){let St=l.get(ct).get(L);c.get(ct)!==St&&(i.uniformBlockBinding(ct,St,L.__bindingPointIndex),c.set(ct,St))}function Kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},K=null,Q={},h={},f=new WeakMap,p=[],g=null,v=!1,m=null,d=null,b=null,S=null,x=null,C=null,T=null,M=new ce(0,0,0),A=0,_=!1,y=null,R=null,N=null,X=null,F=null,rt.set(0,0,i.canvas.width,i.canvas.height),I.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:it,bindFramebuffer:yt,drawBuffers:dt,useProgram:Bt,setBlending:re,setMaterial:Wt,setFlipSided:Vt,setCullFace:k,setLineWidth:xt,setPolygonOffset:lt,setScissorTest:vt,activeTexture:kt,bindTexture:_t,unbindTexture:P,compressedTexImage2D:w,compressedTexImage3D:W,texImage2D:It,texImage3D:pt,updateUBOMapping:zt,uniformBlockBinding:Mt,texStorage2D:mt,texStorage3D:Pt,texSubImage2D:j,texSubImage3D:ot,compressedTexSubImage2D:tt,compressedTexSubImage3D:Et,scissor:wt,viewport:Ut,reset:Kt}}function l1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ct,u=new WeakMap,h,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,w){return p?new OffscreenCanvas(P,w):ho("canvas")}function v(P,w,W){let j=1,ot=_t(P);if((ot.width>W||ot.height>W)&&(j=W/Math.max(ot.width,ot.height)),j<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let tt=Math.floor(j*ot.width),Et=Math.floor(j*ot.height);h===void 0&&(h=g(tt,Et));let mt=w?g(tt,Et):h;return mt.width=tt,mt.height=Et,mt.getContext("2d").drawImage(P,0,0,tt,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+tt+"x"+Et+")."),mt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),P;return P}function m(P){return P.generateMipmaps}function d(P){i.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(P,w,W,j,ot=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let tt=w;if(w===i.RED&&(W===i.FLOAT&&(tt=i.R32F),W===i.HALF_FLOAT&&(tt=i.R16F),W===i.UNSIGNED_BYTE&&(tt=i.R8)),w===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.R8UI),W===i.UNSIGNED_SHORT&&(tt=i.R16UI),W===i.UNSIGNED_INT&&(tt=i.R32UI),W===i.BYTE&&(tt=i.R8I),W===i.SHORT&&(tt=i.R16I),W===i.INT&&(tt=i.R32I)),w===i.RG&&(W===i.FLOAT&&(tt=i.RG32F),W===i.HALF_FLOAT&&(tt=i.RG16F),W===i.UNSIGNED_BYTE&&(tt=i.RG8)),w===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.RG8UI),W===i.UNSIGNED_SHORT&&(tt=i.RG16UI),W===i.UNSIGNED_INT&&(tt=i.RG32UI),W===i.BYTE&&(tt=i.RG8I),W===i.SHORT&&(tt=i.RG16I),W===i.INT&&(tt=i.RG32I)),w===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),W===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),W===i.UNSIGNED_INT&&(tt=i.RGB32UI),W===i.BYTE&&(tt=i.RGB8I),W===i.SHORT&&(tt=i.RGB16I),W===i.INT&&(tt=i.RGB32I)),w===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),W===i.UNSIGNED_INT&&(tt=i.RGBA32UI),W===i.BYTE&&(tt=i.RGBA8I),W===i.SHORT&&(tt=i.RGBA16I),W===i.INT&&(tt=i.RGBA32I)),w===i.RGB&&(W===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),w===i.RGBA){let Et=ot?lo:ue.getTransfer(j);W===i.FLOAT&&(tt=i.RGBA32F),W===i.HALF_FLOAT&&(tt=i.RGBA16F),W===i.UNSIGNED_BYTE&&(tt=Et===_e?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function x(P,w){let W;return P?w===null||w===Ai||w===Cr?W=i.DEPTH24_STENCIL8:w===Xn?W=i.DEPTH32F_STENCIL8:w===Er&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ai||w===Cr?W=i.DEPTH_COMPONENT24:w===Xn?W=i.DEPTH_COMPONENT32F:w===Er&&(W=i.DEPTH_COMPONENT16),W}function C(P,w){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Tn&&P.minFilter!==Ue?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function T(P){let w=P.target;w.removeEventListener("dispose",T),A(w),w.isVideoTexture&&u.delete(w)}function M(P){let w=P.target;w.removeEventListener("dispose",M),y(w)}function A(P){let w=n.get(P);if(w.__webglInit===void 0)return;let W=P.source,j=f.get(W);if(j){let ot=j[w.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&_(P),Object.keys(j).length===0&&f.delete(W)}n.remove(P)}function _(P){let w=n.get(P);i.deleteTexture(w.__webglTexture);let W=P.source,j=f.get(W);delete j[w.__cacheKey],o.memory.textures--}function y(P){let w=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(w.__webglFramebuffer[j]))for(let ot=0;ot<w.__webglFramebuffer[j].length;ot++)i.deleteFramebuffer(w.__webglFramebuffer[j][ot]);else i.deleteFramebuffer(w.__webglFramebuffer[j]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[j])}else{if(Array.isArray(w.__webglFramebuffer))for(let j=0;j<w.__webglFramebuffer.length;j++)i.deleteFramebuffer(w.__webglFramebuffer[j]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let j=0;j<w.__webglColorRenderbuffer.length;j++)w.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[j]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let W=P.textures;for(let j=0,ot=W.length;j<ot;j++){let tt=n.get(W[j]);tt.__webglTexture&&(i.deleteTexture(tt.__webglTexture),o.memory.textures--),n.remove(W[j])}n.remove(P)}let R=0;function N(){R=0}function X(){let P=R;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),R+=1,P}function F(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function H(P,w){let W=n.get(P);if(P.isVideoTexture&&vt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&W.__version!==P.version){let j=P.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(W,P,w);return}}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+w)}function z(P,w){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){G(W,P,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+w)}function O(P,w){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){G(W,P,w);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+w)}function U(P,w){let W=n.get(P);if(P.version>0&&W.__version!==P.version){$(W,P,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+w)}let K={[jn]:i.REPEAT,[us]:i.CLAMP_TO_EDGE,[Pa]:i.MIRRORED_REPEAT},Q={[Tn]:i.NEAREST,[Tf]:i.NEAREST_MIPMAP_NEAREST,[Fo]:i.NEAREST_MIPMAP_LINEAR,[Ue]:i.LINEAR,[ul]:i.LINEAR_MIPMAP_NEAREST,[Xe]:i.LINEAR_MIPMAP_LINEAR},Z={[Pf]:i.NEVER,[Ff]:i.ALWAYS,[If]:i.LESS,[yh]:i.LEQUAL,[Lf]:i.EQUAL,[Nf]:i.GEQUAL,[Df]:i.GREATER,[Uf]:i.NOTEQUAL};function J(P,w){if(w.type===Xn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Ue||w.magFilter===ul||w.magFilter===Fo||w.magFilter===Xe||w.minFilter===Ue||w.minFilter===ul||w.minFilter===Fo||w.minFilter===Xe)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,K[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,K[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,K[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Q[w.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Q[w.minFilter]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Z[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Tn||w.minFilter!==Fo&&w.minFilter!==Xe||w.type===Xn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function rt(P,w){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",T));let j=w.source,ot=f.get(j);ot===void 0&&(ot={},f.set(j,ot));let tt=F(w);if(tt!==P.__cacheKey){ot[tt]===void 0&&(ot[tt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ot[tt].usedTimes++;let Et=ot[P.__cacheKey];Et!==void 0&&(ot[P.__cacheKey].usedTimes--,Et.usedTimes===0&&_(w)),P.__cacheKey=tt,P.__webglTexture=ot[tt].texture}return W}function I(P,w,W){return Math.floor(Math.floor(P/W)/w)}function ut(P,w,W,j){let tt=P.updateRanges;if(tt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,W,j,w.data);else{tt.sort((pt,wt)=>pt.start-wt.start);let Et=0;for(let pt=1;pt<tt.length;pt++){let wt=tt[Et],Ut=tt[pt],zt=wt.start+wt.count,Mt=I(Ut.start,w.width,4),Kt=I(wt.start,w.width,4);Ut.start<=zt+1&&Mt===Kt&&I(Ut.start+Ut.count-1,w.width,4)===Mt?wt.count=Math.max(wt.count,Ut.start+Ut.count-wt.start):(++Et,tt[Et]=Ut)}tt.length=Et+1;let mt=i.getParameter(i.UNPACK_ROW_LENGTH),Pt=i.getParameter(i.UNPACK_SKIP_PIXELS),It=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let pt=0,wt=tt.length;pt<wt;pt++){let Ut=tt[pt],zt=Math.floor(Ut.start/4),Mt=Math.ceil(Ut.count/4),Kt=zt%w.width,L=Math.floor(zt/w.width),ct=Mt,gt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Kt),i.pixelStorei(i.UNPACK_SKIP_ROWS,L),e.texSubImage2D(i.TEXTURE_2D,0,Kt,L,ct,gt,W,j,w.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,mt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Pt),i.pixelStorei(i.UNPACK_SKIP_ROWS,It)}}function G(P,w,W){let j=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(j=i.TEXTURE_3D);let ot=rt(P,w),tt=w.source;e.bindTexture(j,P.__webglTexture,i.TEXTURE0+W);let Et=n.get(tt);if(tt.version!==Et.__version||ot===!0){e.activeTexture(i.TEXTURE0+W);let mt=ue.getPrimaries(ue.workingColorSpace),Pt=w.colorSpace===qi?null:ue.getPrimaries(w.colorSpace),It=w.colorSpace===qi||mt===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let pt=v(w.image,!1,s.maxTextureSize);pt=kt(w,pt);let wt=r.convert(w.format,w.colorSpace),Ut=r.convert(w.type),zt=S(w.internalFormat,wt,Ut,w.colorSpace,w.isVideoTexture);J(j,w);let Mt,Kt=w.mipmaps,L=w.isVideoTexture!==!0,ct=Et.__version===void 0||ot===!0,gt=tt.dataReady,St=C(w,pt);if(w.isDepthTexture)zt=x(w.format===Rr,w.type),ct&&(L?e.texStorage2D(i.TEXTURE_2D,1,zt,pt.width,pt.height):e.texImage2D(i.TEXTURE_2D,0,zt,pt.width,pt.height,0,wt,Ut,null));else if(w.isDataTexture)if(Kt.length>0){L&&ct&&e.texStorage2D(i.TEXTURE_2D,St,zt,Kt[0].width,Kt[0].height);for(let ft=0,at=Kt.length;ft<at;ft++)Mt=Kt[ft],L?gt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,Mt.width,Mt.height,wt,Ut,Mt.data):e.texImage2D(i.TEXTURE_2D,ft,zt,Mt.width,Mt.height,0,wt,Ut,Mt.data);w.generateMipmaps=!1}else L?(ct&&e.texStorage2D(i.TEXTURE_2D,St,zt,pt.width,pt.height),gt&&ut(w,pt,wt,Ut)):e.texImage2D(i.TEXTURE_2D,0,zt,pt.width,pt.height,0,wt,Ut,pt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){L&&ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,zt,Kt[0].width,Kt[0].height,pt.depth);for(let ft=0,at=Kt.length;ft<at;ft++)if(Mt=Kt[ft],w.format!==ln)if(wt!==null)if(L){if(gt)if(w.layerUpdates.size>0){let Lt=Eh(Mt.width,Mt.height,w.format,w.type);for(let Zt of w.layerUpdates){let ne=Mt.data.subarray(Zt*Lt/Mt.data.BYTES_PER_ELEMENT,(Zt+1)*Lt/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,Zt,Mt.width,Mt.height,1,wt,ne)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,Mt.width,Mt.height,pt.depth,wt,Mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,zt,Mt.width,Mt.height,pt.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,Mt.width,Mt.height,pt.depth,wt,Ut,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,zt,Mt.width,Mt.height,pt.depth,0,wt,Ut,Mt.data)}else{L&&ct&&e.texStorage2D(i.TEXTURE_2D,St,zt,Kt[0].width,Kt[0].height);for(let ft=0,at=Kt.length;ft<at;ft++)Mt=Kt[ft],w.format!==ln?wt!==null?L?gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,Mt.width,Mt.height,wt,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,zt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?gt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,Mt.width,Mt.height,wt,Ut,Mt.data):e.texImage2D(i.TEXTURE_2D,ft,zt,Mt.width,Mt.height,0,wt,Ut,Mt.data)}else if(w.isDataArrayTexture)if(L){if(ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,zt,pt.width,pt.height,pt.depth),gt)if(w.layerUpdates.size>0){let ft=Eh(pt.width,pt.height,w.format,w.type);for(let at of w.layerUpdates){let Lt=pt.data.subarray(at*ft/pt.data.BYTES_PER_ELEMENT,(at+1)*ft/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,at,pt.width,pt.height,1,wt,Ut,Lt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,wt,Ut,pt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,zt,pt.width,pt.height,pt.depth,0,wt,Ut,pt.data);else if(w.isData3DTexture)L?(ct&&e.texStorage3D(i.TEXTURE_3D,St,zt,pt.width,pt.height,pt.depth),gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,wt,Ut,pt.data)):e.texImage3D(i.TEXTURE_3D,0,zt,pt.width,pt.height,pt.depth,0,wt,Ut,pt.data);else if(w.isFramebufferTexture){if(ct)if(L)e.texStorage2D(i.TEXTURE_2D,St,zt,pt.width,pt.height);else{let ft=pt.width,at=pt.height;for(let Lt=0;Lt<St;Lt++)e.texImage2D(i.TEXTURE_2D,Lt,zt,ft,at,0,wt,Ut,null),ft>>=1,at>>=1}}else if(Kt.length>0){if(L&&ct){let ft=_t(Kt[0]);e.texStorage2D(i.TEXTURE_2D,St,zt,ft.width,ft.height)}for(let ft=0,at=Kt.length;ft<at;ft++)Mt=Kt[ft],L?gt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,wt,Ut,Mt):e.texImage2D(i.TEXTURE_2D,ft,zt,wt,Ut,Mt);w.generateMipmaps=!1}else if(L){if(ct){let ft=_t(pt);e.texStorage2D(i.TEXTURE_2D,St,zt,ft.width,ft.height)}gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,wt,Ut,pt)}else e.texImage2D(i.TEXTURE_2D,0,zt,wt,Ut,pt);m(w)&&d(j),Et.__version=tt.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function $(P,w,W){if(w.image.length!==6)return;let j=rt(P,w),ot=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+W);let tt=n.get(ot);if(ot.version!==tt.__version||j===!0){e.activeTexture(i.TEXTURE0+W);let Et=ue.getPrimaries(ue.workingColorSpace),mt=w.colorSpace===qi?null:ue.getPrimaries(w.colorSpace),Pt=w.colorSpace===qi||Et===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let It=w.isCompressedTexture||w.image[0].isCompressedTexture,pt=w.image[0]&&w.image[0].isDataTexture,wt=[];for(let at=0;at<6;at++)!It&&!pt?wt[at]=v(w.image[at],!0,s.maxCubemapSize):wt[at]=pt?w.image[at].image:w.image[at],wt[at]=kt(w,wt[at]);let Ut=wt[0],zt=r.convert(w.format,w.colorSpace),Mt=r.convert(w.type),Kt=S(w.internalFormat,zt,Mt,w.colorSpace),L=w.isVideoTexture!==!0,ct=tt.__version===void 0||j===!0,gt=ot.dataReady,St=C(w,Ut);J(i.TEXTURE_CUBE_MAP,w);let ft;if(It){L&&ct&&e.texStorage2D(i.TEXTURE_CUBE_MAP,St,Kt,Ut.width,Ut.height);for(let at=0;at<6;at++){ft=wt[at].mipmaps;for(let Lt=0;Lt<ft.length;Lt++){let Zt=ft[Lt];w.format!==ln?zt!==null?L?gt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Lt,0,0,Zt.width,Zt.height,zt,Zt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Lt,Kt,Zt.width,Zt.height,0,Zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Lt,0,0,Zt.width,Zt.height,zt,Mt,Zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Lt,Kt,Zt.width,Zt.height,0,zt,Mt,Zt.data)}}}else{if(ft=w.mipmaps,L&&ct){ft.length>0&&St++;let at=_t(wt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,St,Kt,at.width,at.height)}for(let at=0;at<6;at++)if(pt){L?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,wt[at].width,wt[at].height,zt,Mt,wt[at].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Kt,wt[at].width,wt[at].height,0,zt,Mt,wt[at].data);for(let Lt=0;Lt<ft.length;Lt++){let ne=ft[Lt].image[at].image;L?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Lt+1,0,0,ne.width,ne.height,zt,Mt,ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Lt+1,Kt,ne.width,ne.height,0,zt,Mt,ne.data)}}else{L?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,zt,Mt,wt[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Kt,zt,Mt,wt[at]);for(let Lt=0;Lt<ft.length;Lt++){let Zt=ft[Lt];L?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Lt+1,0,0,zt,Mt,Zt.image[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Lt+1,Kt,zt,Mt,Zt.image[at])}}}m(w)&&d(i.TEXTURE_CUBE_MAP),tt.__version=ot.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function it(P,w,W,j,ot,tt){let Et=r.convert(W.format,W.colorSpace),mt=r.convert(W.type),Pt=S(W.internalFormat,Et,mt,W.colorSpace),It=n.get(w),pt=n.get(W);if(pt.__renderTarget=w,!It.__hasExternalTextures){let wt=Math.max(1,w.width>>tt),Ut=Math.max(1,w.height>>tt);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,tt,Pt,wt,Ut,w.depth,0,Et,mt,null):e.texImage2D(ot,tt,Pt,wt,Ut,0,Et,mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),lt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,ot,pt.__webglTexture,0,xt(w)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,ot,pt.__webglTexture,tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function yt(P,w,W){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){let j=w.depthTexture,ot=j&&j.isDepthTexture?j.type:null,tt=x(w.stencilBuffer,ot),Et=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=xt(w);lt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,tt,w.width,w.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,tt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,tt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,P)}else{let j=w.textures;for(let ot=0;ot<j.length;ot++){let tt=j[ot],Et=r.convert(tt.format,tt.colorSpace),mt=r.convert(tt.type),Pt=S(tt.internalFormat,Et,mt,tt.colorSpace),It=xt(w);W&&lt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,It,Pt,w.width,w.height):lt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It,Pt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Pt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dt(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(w.depthTexture);j.__renderTarget=w,(!j.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),H(w.depthTexture,0);let ot=j.__webglTexture,tt=xt(w);if(w.depthTexture.format===xr)lt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0);else if(w.depthTexture.format===Rr)lt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function Bt(P){let w=n.get(P),W=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let j=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),j){let ot=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,j.removeEventListener("dispose",ot)};j.addEventListener("dispose",ot),w.__depthDisposeCallback=ot}w.__boundDepthTexture=j}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let j=P.texture.mipmaps;j&&j.length>0?dt(w.__webglFramebuffer[0],P):dt(w.__webglFramebuffer,P)}else if(W){w.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[j]),w.__webglDepthbuffer[j]===void 0)w.__webglDepthbuffer[j]=i.createRenderbuffer(),yt(w.__webglDepthbuffer[j],P,!1);else{let ot=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=w.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,tt)}}else{let j=P.texture.mipmaps;if(j&&j.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),yt(w.__webglDepthbuffer,P,!1);else{let ot=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,tt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(P,w,W){let j=n.get(P);w!==void 0&&it(j.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Bt(P)}function D(P){let w=P.texture,W=n.get(P),j=n.get(w);P.addEventListener("dispose",M);let ot=P.textures,tt=P.isWebGLCubeRenderTarget===!0,Et=ot.length>1;if(Et||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=w.version,o.memory.textures++),tt){W.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer[mt]=[];for(let Pt=0;Pt<w.mipmaps.length;Pt++)W.__webglFramebuffer[mt][Pt]=i.createFramebuffer()}else W.__webglFramebuffer[mt]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer=[];for(let mt=0;mt<w.mipmaps.length;mt++)W.__webglFramebuffer[mt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Et)for(let mt=0,Pt=ot.length;mt<Pt;mt++){let It=n.get(ot[mt]);It.__webglTexture===void 0&&(It.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&lt(P)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let mt=0;mt<ot.length;mt++){let Pt=ot[mt];W.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[mt]);let It=r.convert(Pt.format,Pt.colorSpace),pt=r.convert(Pt.type),wt=S(Pt.internalFormat,It,pt,Pt.colorSpace,P.isXRRenderTarget===!0),Ut=xt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,wt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,W.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),yt(W.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(tt){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),J(i.TEXTURE_CUBE_MAP,w);for(let mt=0;mt<6;mt++)if(w.mipmaps&&w.mipmaps.length>0)for(let Pt=0;Pt<w.mipmaps.length;Pt++)it(W.__webglFramebuffer[mt][Pt],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Pt);else it(W.__webglFramebuffer[mt],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);m(w)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let mt=0,Pt=ot.length;mt<Pt;mt++){let It=ot[mt],pt=n.get(It),wt=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(wt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(wt,pt.__webglTexture),J(wt,It),it(W.__webglFramebuffer,P,It,i.COLOR_ATTACHMENT0+mt,wt,0),m(It)&&d(wt)}e.unbindTexture()}else{let mt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(mt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,j.__webglTexture),J(mt,w),w.mipmaps&&w.mipmaps.length>0)for(let Pt=0;Pt<w.mipmaps.length;Pt++)it(W.__webglFramebuffer[Pt],P,w,i.COLOR_ATTACHMENT0,mt,Pt);else it(W.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,mt,0);m(w)&&d(mt),e.unbindTexture()}P.depthBuffer&&Bt(P)}function re(P){let w=P.textures;for(let W=0,j=w.length;W<j;W++){let ot=w[W];if(m(ot)){let tt=b(P),Et=n.get(ot).__webglTexture;e.bindTexture(tt,Et),d(tt),e.unbindTexture()}}}let Wt=[],Vt=[];function k(P){if(P.samples>0){if(lt(P)===!1){let w=P.textures,W=P.width,j=P.height,ot=i.COLOR_BUFFER_BIT,tt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(P),mt=w.length>1;if(mt)for(let It=0;It<w.length;It++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer);let Pt=P.texture.mipmaps;Pt&&Pt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let It=0;It<w.length;It++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[It]);let pt=n.get(w[It]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,pt,0)}i.blitFramebuffer(0,0,W,j,0,0,W,j,ot,i.NEAREST),c===!0&&(Wt.length=0,Vt.length=0,Wt.push(i.COLOR_ATTACHMENT0+It),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Wt.push(tt),Vt.push(tt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Vt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Wt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let It=0;It<w.length;It++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,Et.__webglColorRenderbuffer[It]);let pt=n.get(w[It]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,pt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function xt(P){return Math.min(s.maxSamples,P.samples)}function lt(P){let w=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function vt(P){let w=o.render.frame;u.get(P)!==w&&(u.set(P,w),P.update())}function kt(P,w){let W=P.colorSpace,j=P.format,ot=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==Vi&&W!==qi&&(ue.getTransfer(W)===_e?(j!==ln||ot!==Qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),w}function _t(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=X,this.resetTextureUnits=N,this.setTexture2D=H,this.setTexture2DArray=z,this.setTexture3D=O,this.setTextureCube=U,this.rebindTextures=ee,this.setupRenderTarget=D,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=k,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=it,this.useMultisampledRTT=lt}function c1(i,t){function e(n,s=qi){let r,o=ue.getTransfer(s);if(n===Qn)return i.UNSIGNED_BYTE;if(n===dl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ph)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===mh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===fh)return i.BYTE;if(n===dh)return i.SHORT;if(n===Er)return i.UNSIGNED_SHORT;if(n===fl)return i.INT;if(n===Ai)return i.UNSIGNED_INT;if(n===Xn)return i.FLOAT;if(n===ti)return i.HALF_FLOAT;if(n===gh)return i.ALPHA;if(n===vh)return i.RGB;if(n===ln)return i.RGBA;if(n===xr)return i.DEPTH_COMPONENT;if(n===Rr)return i.DEPTH_STENCIL;if(n===Pr)return i.RED;if(n===ml)return i.RED_INTEGER;if(n===xh)return i.RG;if(n===gl)return i.RG_INTEGER;if(n===vl)return i.RGBA_INTEGER;if(n===Oo||n===zo||n===Bo||n===ko)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xl||n===yl||n===_l||n===bl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ml||n===Sl||n===wl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ml||n===Sl)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Tl||n===Al||n===El||n===Cl||n===Rl||n===Pl||n===Il||n===Ll||n===Dl||n===Ul||n===Nl||n===Fl||n===Ol||n===zl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Tl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Al)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===El)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Il)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ll)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Dl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ul)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Nl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ol)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bl||n===kl||n===Vl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Bl)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gl||n===Hl||n===Wl||n===Xl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Gl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var h1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u1=`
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

}`,kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new bo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new me({vertexShader:h1,fragmentShader:u1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ot(new Fe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vh=class extends Gi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,p=null,g=null,v=typeof XRWebGLBinding<"u",m=new kh,d={},b=e.getContextAttributes(),S=null,x=null,C=[],T=[],M=new Ct,A=null,_=new tn;_.viewport=new Ae;let y=new tn;y.viewport=new Ae;let R=[_,y],N=new el,X=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let $=C[G];return $===void 0&&($=new wr,C[G]=$),$.getTargetRaySpace()},this.getControllerGrip=function(G){let $=C[G];return $===void 0&&($=new wr,C[G]=$),$.getGripSpace()},this.getHand=function(G){let $=C[G];return $===void 0&&($=new wr,C[G]=$),$.getHandSpace()};function H(G){let $=T.indexOf(G.inputSource);if($===-1)return;let it=C[$];it!==void 0&&(it.update(G.inputSource,G.frame,l||o),it.dispatchEvent({type:G.type,data:G.inputSource}))}function z(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",O);for(let G=0;G<C.length;G++){let $=T[G];$!==null&&(T[G]=null,C[G].disconnect($))}X=null,F=null,m.reset();for(let G in d)delete d[G];t.setRenderTarget(S),p=null,f=null,h=null,s=null,x=null,ut.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",z),s.addEventListener("inputsourceschange",O),b.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(M),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let it=null,yt=null,dt=null;b.depth&&(dt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=b.stencil?Rr:xr,yt=b.stencil?Cr:Ai);let Bt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Bt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new Ne(f.textureWidth,f.textureHeight,{format:ln,type:Qn,depthTexture:new Us(f.textureWidth,f.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let it={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Ne(p.framebufferWidth,p.framebufferHeight,{format:ln,type:Qn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ut.setContext(s),ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function O(G){for(let $=0;$<G.removed.length;$++){let it=G.removed[$],yt=T.indexOf(it);yt>=0&&(T[yt]=null,C[yt].disconnect(it))}for(let $=0;$<G.added.length;$++){let it=G.added[$],yt=T.indexOf(it);if(yt===-1){for(let Bt=0;Bt<C.length;Bt++)if(Bt>=T.length){T.push(it),yt=Bt;break}else if(T[Bt]===null){T[Bt]=it,yt=Bt;break}if(yt===-1)break}let dt=C[yt];dt&&dt.connect(it)}}let U=new B,K=new B;function Q(G,$,it){U.setFromMatrixPosition($.matrixWorld),K.setFromMatrixPosition(it.matrixWorld);let yt=U.distanceTo(K),dt=$.projectionMatrix.elements,Bt=it.projectionMatrix.elements,ee=dt[14]/(dt[10]-1),D=dt[14]/(dt[10]+1),re=(dt[9]+1)/dt[5],Wt=(dt[9]-1)/dt[5],Vt=(dt[8]-1)/dt[0],k=(Bt[8]+1)/Bt[0],xt=ee*Vt,lt=ee*k,vt=yt/(-Vt+k),kt=vt*-Vt;if($.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(kt),G.translateZ(vt),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),dt[10]===-1)G.projectionMatrix.copy($.projectionMatrix),G.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let _t=ee+vt,P=D+vt,w=xt-kt,W=lt+(yt-kt),j=re*D/P*_t,ot=Wt*D/P*_t;G.projectionMatrix.makePerspective(w,W,j,ot,_t,P),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function Z(G,$){$===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices($.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let $=G.near,it=G.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(it=m.depthFar)),N.near=y.near=_.near=$,N.far=y.far=_.far=it,(X!==N.near||F!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),X=N.near,F=N.far),N.layers.mask=G.layers.mask|6,_.layers.mask=N.layers.mask&3,y.layers.mask=N.layers.mask&5;let yt=G.parent,dt=N.cameras;Z(N,yt);for(let Bt=0;Bt<dt.length;Bt++)Z(dt[Bt],yt);dt.length===2?Q(N,_,y):N.projectionMatrix.copy(_.projectionMatrix),J(G,N,yt)};function J(G,$,it){it===null?G.matrix.copy($.matrixWorld):(G.matrix.copy(it.matrixWorld),G.matrix.invert(),G.matrix.multiply($.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy($.projectionMatrix),G.projectionMatrixInverse.copy($.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=yr*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(G){c=G,f!==null&&(f.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(G){return d[G]};let rt=null;function I(G,$){if(u=$.getViewerPose(l||o),g=$,u!==null){let it=u.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let yt=!1;it.length!==N.cameras.length&&(N.cameras.length=0,yt=!0);for(let D=0;D<it.length;D++){let re=it[D],Wt=null;if(p!==null)Wt=p.getViewport(re);else{let k=h.getViewSubImage(f,re);Wt=k.viewport,D===0&&(t.setRenderTargetTextures(x,k.colorTexture,k.depthStencilTexture),t.setRenderTarget(x))}let Vt=R[D];Vt===void 0&&(Vt=new tn,Vt.layers.enable(D),Vt.viewport=new Ae,R[D]=Vt),Vt.matrix.fromArray(re.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(re.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),D===0&&(N.matrix.copy(Vt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),yt===!0&&N.cameras.push(Vt)}let dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let D=h.getDepthInformation(it[0]);D&&D.isValid&&D.texture&&m.init(D,s.renderState)}if(dt&&dt.includes("camera-access")&&v){t.state.unbindTexture(),h=n.getBinding();for(let D=0;D<it.length;D++){let re=it[D].camera;if(re){let Wt=d[re];Wt||(Wt=new bo,d[re]=Wt);let Vt=h.getCameraImage(re);Wt.sourceTexture=Vt}}}}for(let it=0;it<C.length;it++){let yt=T[it],dt=C[it];yt!==null&&dt!==void 0&&dt.update(yt,$,l||o)}rt&&rt(G,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),g=null}let ut=new md;ut.setAnimationLoop(I),this.setAnimationLoop=function(G){rt=G},this.dispose=function(){}}},Gs=new an,f1=new ve;function d1(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Sh(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,b,S,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),h(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,x)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,b,S):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===en&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===en&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let b=t.get(d),S=b.envMap,x=b.envMapRotation;S&&(m.envMap.value=S,Gs.copy(x),Gs.x*=-1,Gs.y*=-1,Gs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Gs.y*=-1,Gs.z*=-1),m.envMapRotation.value.setFromMatrix4(f1.makeRotationFromEuler(Gs)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,b,S){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*b,m.scale.value=S*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,b){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===en&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){let b=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function p1(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,S){let x=S.program;n.uniformBlockBinding(b,x)}function l(b,S){let x=s[b.id];x===void 0&&(g(b),x=u(b),s[b.id]=x,b.addEventListener("dispose",m));let C=S.program;n.updateUBOMapping(b,C);let T=t.render.frame;r[b.id]!==T&&(f(b),r[b.id]=T)}function u(b){let S=h();b.__bindingPointIndex=S;let x=i.createBuffer(),C=b.__size,T=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,C,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,x),x}function h(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let S=s[b.id],x=b.uniforms,C=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let T=0,M=x.length;T<M;T++){let A=Array.isArray(x[T])?x[T]:[x[T]];for(let _=0,y=A.length;_<y;_++){let R=A[_];if(p(R,T,_,C)===!0){let N=R.__offset,X=Array.isArray(R.value)?R.value:[R.value],F=0;for(let H=0;H<X.length;H++){let z=X[H],O=v(z);typeof z=="number"||typeof z=="boolean"?(R.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,N+F,R.__data)):z.isMatrix3?(R.__data[0]=z.elements[0],R.__data[1]=z.elements[1],R.__data[2]=z.elements[2],R.__data[3]=0,R.__data[4]=z.elements[3],R.__data[5]=z.elements[4],R.__data[6]=z.elements[5],R.__data[7]=0,R.__data[8]=z.elements[6],R.__data[9]=z.elements[7],R.__data[10]=z.elements[8],R.__data[11]=0):(z.toArray(R.__data,F),F+=O.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,S,x,C){let T=b.value,M=S+"_"+x;if(C[M]===void 0)return typeof T=="number"||typeof T=="boolean"?C[M]=T:C[M]=T.clone(),!0;{let A=C[M];if(typeof T=="number"||typeof T=="boolean"){if(A!==T)return C[M]=T,!0}else if(A.equals(T)===!1)return A.copy(T),!0}return!1}function g(b){let S=b.uniforms,x=0,C=16;for(let M=0,A=S.length;M<A;M++){let _=Array.isArray(S[M])?S[M]:[S[M]];for(let y=0,R=_.length;y<R;y++){let N=_[y],X=Array.isArray(N.value)?N.value:[N.value];for(let F=0,H=X.length;F<H;F++){let z=X[F],O=v(z),U=x%C,K=U%O.boundary,Q=U+K;x+=K,Q!==0&&C-Q<O.storage&&(x+=C-Q),N.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=O.storage}}}let T=x%C;return T>0&&(x+=C-T),b.__size=x,b.__cache={},this}function v(b){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=48,S.storage=48):b.isMatrix4?(S.boundary=64,S.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),S}function m(b){let S=b.target;S.removeEventListener("dispose",m);let x=o.indexOf(S.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function d(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var Jl=class{constructor(t={}){let{canvas:e=Of(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,d=null,b=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,C=!1;this._outputColorSpace=Vn;let T=0,M=0,A=null,_=-1,y=null,R=new Ae,N=new Ae,X=null,F=new ce(0),H=0,z=e.width,O=e.height,U=1,K=null,Q=null,Z=new Ae(0,0,z,O),J=new Ae(0,0,z,O),rt=!1,I=new _o,ut=!1,G=!1,$=new ve,it=new B,yt=new Ae,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bt=!1;function ee(){return A===null?U:1}let D=n;function re(E,q){return e.getContext(E,q)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",ft,!1),D===null){let q="webgl2";if(D=re(q,E),D===null)throw re(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Wt,Vt,k,xt,lt,vt,kt,_t,P,w,W,j,ot,tt,Et,mt,Pt,It,pt,wt,Ut,zt,Mt,Kt;function L(){Wt=new Lv(D),Wt.init(),zt=new c1(D,Wt),Vt=new Tv(D,Wt,t,zt),k=new a1(D,Wt),Vt.reversedDepthBuffer&&f&&k.buffers.depth.setReversed(!0),xt=new Nv(D),lt=new Zx,vt=new l1(D,Wt,k,lt,Vt,zt,xt),kt=new Ev(x),_t=new Iv(x),P=new Vm(D),Mt=new Sv(D,P),w=new Dv(D,P,xt,Mt),W=new Ov(D,w,P,xt),pt=new Fv(D,Vt,vt),mt=new Av(lt),j=new Yx(x,kt,_t,Wt,Vt,Mt,mt),ot=new d1(x,lt),tt=new Jx,Et=new n1(Wt),It=new Mv(x,kt,_t,k,W,p,c),Pt=new r1(x,W,Vt),Kt=new p1(D,xt,Vt,k),wt=new wv(D,Wt,xt),Ut=new Uv(D,Wt,xt),xt.programs=j.programs,x.capabilities=Vt,x.extensions=Wt,x.properties=lt,x.renderLists=tt,x.shadowMap=Pt,x.state=k,x.info=xt}L();let ct=new Vh(x,D);this.xr=ct,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let E=Wt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Wt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(E){E!==void 0&&(U=E,this.setSize(z,O,!1))},this.getSize=function(E){return E.set(z,O)},this.setSize=function(E,q,et=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=E,O=q,e.width=Math.floor(E*U),e.height=Math.floor(q*U),et===!0&&(e.style.width=E+"px",e.style.height=q+"px"),this.setViewport(0,0,E,q)},this.getDrawingBufferSize=function(E){return E.set(z*U,O*U).floor()},this.setDrawingBufferSize=function(E,q,et){z=E,O=q,U=et,e.width=Math.floor(E*et),e.height=Math.floor(q*et),this.setViewport(0,0,E,q)},this.getCurrentViewport=function(E){return E.copy(R)},this.getViewport=function(E){return E.copy(Z)},this.setViewport=function(E,q,et,nt){E.isVector4?Z.set(E.x,E.y,E.z,E.w):Z.set(E,q,et,nt),k.viewport(R.copy(Z).multiplyScalar(U).round())},this.getScissor=function(E){return E.copy(J)},this.setScissor=function(E,q,et,nt){E.isVector4?J.set(E.x,E.y,E.z,E.w):J.set(E,q,et,nt),k.scissor(N.copy(J).multiplyScalar(U).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(E){k.setScissorTest(rt=E)},this.setOpaqueSort=function(E){K=E},this.setTransparentSort=function(E){Q=E},this.getClearColor=function(E){return E.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(E=!0,q=!0,et=!0){let nt=0;if(E){let Y=!1;if(A!==null){let bt=A.texture.format;Y=bt===vl||bt===gl||bt===ml}if(Y){let bt=A.texture.type,Rt=bt===Qn||bt===Ai||bt===Er||bt===Cr||bt===dl||bt===pl,Nt=It.getClearColor(),Dt=It.getClearAlpha(),Yt=Nt.r,$t=Nt.g,Gt=Nt.b;Rt?(g[0]=Yt,g[1]=$t,g[2]=Gt,g[3]=Dt,D.clearBufferuiv(D.COLOR,0,g)):(v[0]=Yt,v[1]=$t,v[2]=Gt,v[3]=Dt,D.clearBufferiv(D.COLOR,0,v))}else nt|=D.COLOR_BUFFER_BIT}q&&(nt|=D.DEPTH_BUFFER_BIT),et&&(nt|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),It.dispose(),tt.dispose(),Et.dispose(),lt.dispose(),kt.dispose(),_t.dispose(),W.dispose(),Mt.dispose(),Kt.dispose(),j.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Fn),ct.removeEventListener("sessionend",sa),Ui.stop()};function gt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let E=xt.autoReset,q=Pt.enabled,et=Pt.autoUpdate,nt=Pt.needsUpdate,Y=Pt.type;L(),xt.autoReset=E,Pt.enabled=q,Pt.autoUpdate=et,Pt.needsUpdate=nt,Pt.type=Y}function ft(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function at(E){let q=E.target;q.removeEventListener("dispose",at),Lt(q)}function Lt(E){Zt(E),lt.remove(E)}function Zt(E){let q=lt.get(E).programs;q!==void 0&&(q.forEach(function(et){j.releaseProgram(et)}),E.isShaderMaterial&&j.releaseShaderCache(E))}this.renderBufferDirect=function(E,q,et,nt,Y,bt){q===null&&(q=dt);let Rt=Y.isMesh&&Y.matrixWorld.determinant()<0,Nt=mp(E,q,et,nt,Y);k.setMaterial(nt,Rt);let Dt=et.index,Yt=1;if(nt.wireframe===!0){if(Dt=w.getWireframeAttribute(et),Dt===void 0)return;Yt=2}let $t=et.drawRange,Gt=et.attributes.position,ae=$t.start*Yt,be=($t.start+$t.count)*Yt;bt!==null&&(ae=Math.max(ae,bt.start*Yt),be=Math.min(be,(bt.start+bt.count)*Yt)),Dt!==null?(ae=Math.max(ae,0),be=Math.min(be,Dt.count)):Gt!=null&&(ae=Math.max(ae,0),be=Math.min(be,Gt.count));let De=be-ae;if(De<0||De===1/0)return;Mt.setup(Y,nt,Nt,et,Dt);let we,Me=wt;if(Dt!==null&&(we=P.get(Dt),Me=Ut,Me.setIndex(we)),Y.isMesh)nt.wireframe===!0?(k.setLineWidth(nt.wireframeLinewidth*ee()),Me.setMode(D.LINES)):Me.setMode(D.TRIANGLES);else if(Y.isLine){let qt=nt.linewidth;qt===void 0&&(qt=1),k.setLineWidth(qt*ee()),Y.isLineSegments?Me.setMode(D.LINES):Y.isLineLoop?Me.setMode(D.LINE_LOOP):Me.setMode(D.LINE_STRIP)}else Y.isPoints?Me.setMode(D.POINTS):Y.isSprite&&Me.setMode(D.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)_r("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Me.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(Wt.get("WEBGL_multi_draw"))Me.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let qt=Y._multiDrawStarts,Re=Y._multiDrawCounts,pe=Y._multiDrawCount,On=Dt?P.get(Dt).bytesPerElement:1,er=lt.get(nt).currentProgram.getUniforms();for(let zn=0;zn<pe;zn++)er.setValue(D,"_gl_DrawID",zn),Me.render(qt[zn]/On,Re[zn])}else if(Y.isInstancedMesh)Me.renderInstances(ae,De,Y.count);else if(et.isInstancedBufferGeometry){let qt=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Re=Math.min(et.instanceCount,qt);Me.renderInstances(ae,De,Re)}else Me.render(ae,De)};function ne(E,q,et){E.transparent===!0&&E.side===Be&&E.forceSinglePass===!1?(E.side=en,E.needsUpdate=!0,oa(E,q,et),E.side=hi,E.needsUpdate=!0,oa(E,q,et),E.side=Be):oa(E,q,et)}this.compile=function(E,q,et=null){et===null&&(et=E),d=Et.get(et),d.init(q),S.push(d),et.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(d.pushLight(Y),Y.castShadow&&d.pushShadow(Y))}),E!==et&&E.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(d.pushLight(Y),Y.castShadow&&d.pushShadow(Y))}),d.setupLights();let nt=new Set;return E.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let bt=Y.material;if(bt)if(Array.isArray(bt))for(let Rt=0;Rt<bt.length;Rt++){let Nt=bt[Rt];ne(Nt,et,Y),nt.add(Nt)}else ne(bt,et,Y),nt.add(bt)}),d=S.pop(),nt},this.compileAsync=function(E,q,et=null){let nt=this.compile(E,q,et);return new Promise(Y=>{function bt(){if(nt.forEach(function(Rt){lt.get(Rt).currentProgram.isReady()&&nt.delete(Rt)}),nt.size===0){Y(E);return}setTimeout(bt,10)}Wt.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let de=null;function Zn(E){de&&de(E)}function Fn(){Ui.stop()}function sa(){Ui.start()}let Ui=new md;Ui.setAnimationLoop(Zn),typeof self<"u"&&Ui.setContext(self),this.setAnimationLoop=function(E){de=E,ct.setAnimationLoop(E),E===null?Ui.stop():Ui.start()},ct.addEventListener("sessionstart",Fn),ct.addEventListener("sessionend",sa),this.render=function(E,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(q),q=ct.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,q,A),d=Et.get(E,S.length),d.init(q),S.push(d),$.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),I.setFromProjectionMatrix($,ci,q.reversedDepth),G=this.localClippingEnabled,ut=mt.init(this.clippingPlanes,G),m=tt.get(E,b.length),m.init(),b.push(m),ct.enabled===!0&&ct.isPresenting===!0){let bt=x.xr.getDepthSensingMesh();bt!==null&&wc(bt,q,-1/0,x.sortObjects)}wc(E,q,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(K,Q),Bt=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Bt&&It.addToRenderList(m,E),this.info.render.frame++,ut===!0&&mt.beginShadows();let et=d.state.shadowsArray;Pt.render(et,E,q),ut===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();let nt=m.opaque,Y=m.transmissive;if(d.setupLights(),q.isArrayCamera){let bt=q.cameras;if(Y.length>0)for(let Rt=0,Nt=bt.length;Rt<Nt;Rt++){let Dt=bt[Rt];yu(nt,Y,E,Dt)}Bt&&It.render(E);for(let Rt=0,Nt=bt.length;Rt<Nt;Rt++){let Dt=bt[Rt];xu(m,E,Dt,Dt.viewport)}}else Y.length>0&&yu(nt,Y,E,q),Bt&&It.render(E),xu(m,E,q);A!==null&&M===0&&(vt.updateMultisampleRenderTarget(A),vt.updateRenderTargetMipmap(A)),E.isScene===!0&&E.onAfterRender(x,E,q),Mt.resetDefaultState(),_=-1,y=null,S.pop(),S.length>0?(d=S[S.length-1],ut===!0&&mt.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function wc(E,q,et,nt){if(E.visible===!1)return;if(E.layers.test(q.layers)){if(E.isGroup)et=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(q);else if(E.isLight)d.pushLight(E),E.castShadow&&d.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||I.intersectsSprite(E)){nt&&yt.setFromMatrixPosition(E.matrixWorld).applyMatrix4($);let Rt=W.update(E),Nt=E.material;Nt.visible&&m.push(E,Rt,Nt,et,yt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||I.intersectsObject(E))){let Rt=W.update(E),Nt=E.material;if(nt&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),yt.copy(E.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),yt.copy(Rt.boundingSphere.center)),yt.applyMatrix4(E.matrixWorld).applyMatrix4($)),Array.isArray(Nt)){let Dt=Rt.groups;for(let Yt=0,$t=Dt.length;Yt<$t;Yt++){let Gt=Dt[Yt],ae=Nt[Gt.materialIndex];ae&&ae.visible&&m.push(E,Rt,ae,et,yt.z,Gt)}}else Nt.visible&&m.push(E,Rt,Nt,et,yt.z,null)}}let bt=E.children;for(let Rt=0,Nt=bt.length;Rt<Nt;Rt++)wc(bt[Rt],q,et,nt)}function xu(E,q,et,nt){let Y=E.opaque,bt=E.transmissive,Rt=E.transparent;d.setupLightsView(et),ut===!0&&mt.setGlobalState(x.clippingPlanes,et),nt&&k.viewport(R.copy(nt)),Y.length>0&&ra(Y,q,et),bt.length>0&&ra(bt,q,et),Rt.length>0&&ra(Rt,q,et),k.buffers.depth.setTest(!0),k.buffers.depth.setMask(!0),k.buffers.color.setMask(!0),k.setPolygonOffset(!1)}function yu(E,q,et,nt){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[nt.id]===void 0&&(d.state.transmissionRenderTarget[nt.id]=new Ne(1,1,{generateMipmaps:!0,type:Wt.has("EXT_color_buffer_half_float")||Wt.has("EXT_color_buffer_float")?ti:Qn,minFilter:Xe,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));let bt=d.state.transmissionRenderTarget[nt.id],Rt=nt.viewport||R;bt.setSize(Rt.z*x.transmissionResolutionScale,Rt.w*x.transmissionResolutionScale);let Nt=x.getRenderTarget(),Dt=x.getActiveCubeFace(),Yt=x.getActiveMipmapLevel();x.setRenderTarget(bt),x.getClearColor(F),H=x.getClearAlpha(),H<1&&x.setClearColor(16777215,.5),x.clear(),Bt&&It.render(et);let $t=x.toneMapping;x.toneMapping=ui;let Gt=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),d.setupLightsView(nt),ut===!0&&mt.setGlobalState(x.clippingPlanes,nt),ra(E,et,nt),vt.updateMultisampleRenderTarget(bt),vt.updateRenderTargetMipmap(bt),Wt.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let be=0,De=q.length;be<De;be++){let we=q[be],Me=we.object,qt=we.geometry,Re=we.material,pe=we.group;if(Re.side===Be&&Me.layers.test(nt.layers)){let On=Re.side;Re.side=en,Re.needsUpdate=!0,_u(Me,et,nt,qt,Re,pe),Re.side=On,Re.needsUpdate=!0,ae=!0}}ae===!0&&(vt.updateMultisampleRenderTarget(bt),vt.updateRenderTargetMipmap(bt))}x.setRenderTarget(Nt,Dt,Yt),x.setClearColor(F,H),Gt!==void 0&&(nt.viewport=Gt),x.toneMapping=$t}function ra(E,q,et){let nt=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,bt=E.length;Y<bt;Y++){let Rt=E[Y],Nt=Rt.object,Dt=Rt.geometry,Yt=Rt.group,$t=Rt.material;$t.allowOverride===!0&&nt!==null&&($t=nt),Nt.layers.test(et.layers)&&_u(Nt,q,et,Dt,$t,Yt)}}function _u(E,q,et,nt,Y,bt){E.onBeforeRender(x,q,et,nt,Y,bt),E.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Y.onBeforeRender(x,q,et,nt,E,bt),Y.transparent===!0&&Y.side===Be&&Y.forceSinglePass===!1?(Y.side=en,Y.needsUpdate=!0,x.renderBufferDirect(et,q,nt,Y,E,bt),Y.side=hi,Y.needsUpdate=!0,x.renderBufferDirect(et,q,nt,Y,E,bt),Y.side=Be):x.renderBufferDirect(et,q,nt,Y,E,bt),E.onAfterRender(x,q,et,nt,Y,bt)}function oa(E,q,et){q.isScene!==!0&&(q=dt);let nt=lt.get(E),Y=d.state.lights,bt=d.state.shadowsArray,Rt=Y.state.version,Nt=j.getParameters(E,Y.state,bt,q,et),Dt=j.getProgramCacheKey(Nt),Yt=nt.programs;nt.environment=E.isMeshStandardMaterial?q.environment:null,nt.fog=q.fog,nt.envMap=(E.isMeshStandardMaterial?_t:kt).get(E.envMap||nt.environment),nt.envMapRotation=nt.environment!==null&&E.envMap===null?q.environmentRotation:E.envMapRotation,Yt===void 0&&(E.addEventListener("dispose",at),Yt=new Map,nt.programs=Yt);let $t=Yt.get(Dt);if($t!==void 0){if(nt.currentProgram===$t&&nt.lightsStateVersion===Rt)return Mu(E,Nt),$t}else Nt.uniforms=j.getUniforms(E),E.onBeforeCompile(Nt,x),$t=j.acquireProgram(Nt,Dt),Yt.set(Dt,$t),nt.uniforms=Nt.uniforms;let Gt=nt.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Gt.clippingPlanes=mt.uniform),Mu(E,Nt),nt.needsLights=vp(E),nt.lightsStateVersion=Rt,nt.needsLights&&(Gt.ambientLightColor.value=Y.state.ambient,Gt.lightProbe.value=Y.state.probe,Gt.directionalLights.value=Y.state.directional,Gt.directionalLightShadows.value=Y.state.directionalShadow,Gt.spotLights.value=Y.state.spot,Gt.spotLightShadows.value=Y.state.spotShadow,Gt.rectAreaLights.value=Y.state.rectArea,Gt.ltc_1.value=Y.state.rectAreaLTC1,Gt.ltc_2.value=Y.state.rectAreaLTC2,Gt.pointLights.value=Y.state.point,Gt.pointLightShadows.value=Y.state.pointShadow,Gt.hemisphereLights.value=Y.state.hemi,Gt.directionalShadowMap.value=Y.state.directionalShadowMap,Gt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Gt.spotShadowMap.value=Y.state.spotShadowMap,Gt.spotLightMatrix.value=Y.state.spotLightMatrix,Gt.spotLightMap.value=Y.state.spotLightMap,Gt.pointShadowMap.value=Y.state.pointShadowMap,Gt.pointShadowMatrix.value=Y.state.pointShadowMatrix),nt.currentProgram=$t,nt.uniformsList=null,$t}function bu(E){if(E.uniformsList===null){let q=E.currentProgram.getUniforms();E.uniformsList=Dr.seqWithValue(q.seq,E.uniforms)}return E.uniformsList}function Mu(E,q){let et=lt.get(E);et.outputColorSpace=q.outputColorSpace,et.batching=q.batching,et.batchingColor=q.batchingColor,et.instancing=q.instancing,et.instancingColor=q.instancingColor,et.instancingMorph=q.instancingMorph,et.skinning=q.skinning,et.morphTargets=q.morphTargets,et.morphNormals=q.morphNormals,et.morphColors=q.morphColors,et.morphTargetsCount=q.morphTargetsCount,et.numClippingPlanes=q.numClippingPlanes,et.numIntersection=q.numClipIntersection,et.vertexAlphas=q.vertexAlphas,et.vertexTangents=q.vertexTangents,et.toneMapping=q.toneMapping}function mp(E,q,et,nt,Y){q.isScene!==!0&&(q=dt),vt.resetTextureUnits();let bt=q.fog,Rt=nt.isMeshStandardMaterial?q.environment:null,Nt=A===null?x.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Vi,Dt=(nt.isMeshStandardMaterial?_t:kt).get(nt.envMap||Rt),Yt=nt.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,$t=!!et.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Gt=!!et.morphAttributes.position,ae=!!et.morphAttributes.normal,be=!!et.morphAttributes.color,De=ui;nt.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(De=x.toneMapping);let we=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Me=we!==void 0?we.length:0,qt=lt.get(nt),Re=d.state.lights;if(ut===!0&&(G===!0||E!==y)){let vn=E===y&&nt.id===_;mt.setState(nt,E,vn)}let pe=!1;nt.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==Re.state.version||qt.outputColorSpace!==Nt||Y.isBatchedMesh&&qt.batching===!1||!Y.isBatchedMesh&&qt.batching===!0||Y.isBatchedMesh&&qt.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&qt.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&qt.instancing===!1||!Y.isInstancedMesh&&qt.instancing===!0||Y.isSkinnedMesh&&qt.skinning===!1||!Y.isSkinnedMesh&&qt.skinning===!0||Y.isInstancedMesh&&qt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&qt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&qt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&qt.instancingMorph===!1&&Y.morphTexture!==null||qt.envMap!==Dt||nt.fog===!0&&qt.fog!==bt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==mt.numPlanes||qt.numIntersection!==mt.numIntersection)||qt.vertexAlphas!==Yt||qt.vertexTangents!==$t||qt.morphTargets!==Gt||qt.morphNormals!==ae||qt.morphColors!==be||qt.toneMapping!==De||qt.morphTargetsCount!==Me)&&(pe=!0):(pe=!0,qt.__version=nt.version);let On=qt.currentProgram;pe===!0&&(On=oa(nt,q,Y));let er=!1,zn=!1,$r=!1,Pe=On.getUniforms(),$n=qt.uniforms;if(k.useProgram(On.program)&&(er=!0,zn=!0,$r=!0),nt.id!==_&&(_=nt.id,zn=!0),er||y!==E){k.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Pe.setValue(D,"projectionMatrix",E.projectionMatrix),Pe.setValue(D,"viewMatrix",E.matrixWorldInverse);let wn=Pe.map.cameraPosition;wn!==void 0&&wn.setValue(D,it.setFromMatrixPosition(E.matrixWorld)),Vt.logarithmicDepthBuffer&&Pe.setValue(D,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&Pe.setValue(D,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,zn=!0,$r=!0)}if(Y.isSkinnedMesh){Pe.setOptional(D,Y,"bindMatrix"),Pe.setOptional(D,Y,"bindMatrixInverse");let vn=Y.skeleton;vn&&(vn.boneTexture===null&&vn.computeBoneTexture(),Pe.setValue(D,"boneTexture",vn.boneTexture,vt))}Y.isBatchedMesh&&(Pe.setOptional(D,Y,"batchingTexture"),Pe.setValue(D,"batchingTexture",Y._matricesTexture,vt),Pe.setOptional(D,Y,"batchingIdTexture"),Pe.setValue(D,"batchingIdTexture",Y._indirectTexture,vt),Pe.setOptional(D,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Pe.setValue(D,"batchingColorTexture",Y._colorsTexture,vt));let Jn=et.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&pt.update(Y,et,On),(zn||qt.receiveShadow!==Y.receiveShadow)&&(qt.receiveShadow=Y.receiveShadow,Pe.setValue(D,"receiveShadow",Y.receiveShadow)),nt.isMeshGouraudMaterial&&nt.envMap!==null&&($n.envMap.value=Dt,$n.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),nt.isMeshStandardMaterial&&nt.envMap===null&&q.environment!==null&&($n.envMapIntensity.value=q.environmentIntensity),zn&&(Pe.setValue(D,"toneMappingExposure",x.toneMappingExposure),qt.needsLights&&gp($n,$r),bt&&nt.fog===!0&&ot.refreshFogUniforms($n,bt),ot.refreshMaterialUniforms($n,nt,U,O,d.state.transmissionRenderTarget[E.id]),Dr.upload(D,bu(qt),$n,vt)),nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(Dr.upload(D,bu(qt),$n,vt),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&Pe.setValue(D,"center",Y.center),Pe.setValue(D,"modelViewMatrix",Y.modelViewMatrix),Pe.setValue(D,"normalMatrix",Y.normalMatrix),Pe.setValue(D,"modelMatrix",Y.matrixWorld),nt.isShaderMaterial||nt.isRawShaderMaterial){let vn=nt.uniformsGroups;for(let wn=0,Tc=vn.length;wn<Tc;wn++){let Ts=vn[wn];Kt.update(Ts,On),Kt.bind(Ts,On)}}return On}function gp(E,q){E.ambientLightColor.needsUpdate=q,E.lightProbe.needsUpdate=q,E.directionalLights.needsUpdate=q,E.directionalLightShadows.needsUpdate=q,E.pointLights.needsUpdate=q,E.pointLightShadows.needsUpdate=q,E.spotLights.needsUpdate=q,E.spotLightShadows.needsUpdate=q,E.rectAreaLights.needsUpdate=q,E.hemisphereLights.needsUpdate=q}function vp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(E,q,et){let nt=lt.get(E);nt.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,nt.__autoAllocateDepthBuffer===!1&&(nt.__useRenderToTexture=!1),lt.get(E.texture).__webglTexture=q,lt.get(E.depthTexture).__webglTexture=nt.__autoAllocateDepthBuffer?void 0:et,nt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,q){let et=lt.get(E);et.__webglFramebuffer=q,et.__useDefaultFramebuffer=q===void 0};let xp=D.createFramebuffer();this.setRenderTarget=function(E,q=0,et=0){A=E,T=q,M=et;let nt=!0,Y=null,bt=!1,Rt=!1;if(E){let Dt=lt.get(E);if(Dt.__useDefaultFramebuffer!==void 0)k.bindFramebuffer(D.FRAMEBUFFER,null),nt=!1;else if(Dt.__webglFramebuffer===void 0)vt.setupRenderTarget(E);else if(Dt.__hasExternalTextures)vt.rebindTextures(E,lt.get(E.texture).__webglTexture,lt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Gt=E.depthTexture;if(Dt.__boundDepthTexture!==Gt){if(Gt!==null&&lt.has(Gt)&&(E.width!==Gt.image.width||E.height!==Gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");vt.setupDepthRenderbuffer(E)}}let Yt=E.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Rt=!0);let $t=lt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray($t[q])?Y=$t[q][et]:Y=$t[q],bt=!0):E.samples>0&&vt.useMultisampledRTT(E)===!1?Y=lt.get(E).__webglMultisampledFramebuffer:Array.isArray($t)?Y=$t[et]:Y=$t,R.copy(E.viewport),N.copy(E.scissor),X=E.scissorTest}else R.copy(Z).multiplyScalar(U).floor(),N.copy(J).multiplyScalar(U).floor(),X=rt;if(et!==0&&(Y=xp),k.bindFramebuffer(D.FRAMEBUFFER,Y)&&nt&&k.drawBuffers(E,Y),k.viewport(R),k.scissor(N),k.setScissorTest(X),bt){let Dt=lt.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+q,Dt.__webglTexture,et)}else if(Rt){let Dt=q;for(let Yt=0;Yt<E.textures.length;Yt++){let $t=lt.get(E.textures[Yt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Yt,$t.__webglTexture,et,Dt)}}else if(E!==null&&et!==0){let Dt=lt.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Dt.__webglTexture,et)}_=-1},this.readRenderTargetPixels=function(E,q,et,nt,Y,bt,Rt,Nt=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=lt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Rt!==void 0&&(Dt=Dt[Rt]),Dt){k.bindFramebuffer(D.FRAMEBUFFER,Dt);try{let Yt=E.textures[Nt],$t=Yt.format,Gt=Yt.type;if(!Vt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=E.width-nt&&et>=0&&et<=E.height-Y&&(E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Nt),D.readPixels(q,et,nt,Y,zt.convert($t),zt.convert(Gt),bt))}finally{let Yt=A!==null?lt.get(A).__webglFramebuffer:null;k.bindFramebuffer(D.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(E,q,et,nt,Y,bt,Rt,Nt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=lt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Rt!==void 0&&(Dt=Dt[Rt]),Dt)if(q>=0&&q<=E.width-nt&&et>=0&&et<=E.height-Y){k.bindFramebuffer(D.FRAMEBUFFER,Dt);let Yt=E.textures[Nt],$t=Yt.format,Gt=Yt.type;if(!Vt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ae=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ae),D.bufferData(D.PIXEL_PACK_BUFFER,bt.byteLength,D.STREAM_READ),E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Nt),D.readPixels(q,et,nt,Y,zt.convert($t),zt.convert(Gt),0);let be=A!==null?lt.get(A).__webglFramebuffer:null;k.bindFramebuffer(D.FRAMEBUFFER,be);let De=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await zf(D,De,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ae),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,bt),D.deleteBuffer(ae),D.deleteSync(De),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,q=null,et=0){let nt=Math.pow(2,-et),Y=Math.floor(E.image.width*nt),bt=Math.floor(E.image.height*nt),Rt=q!==null?q.x:0,Nt=q!==null?q.y:0;vt.setTexture2D(E,0),D.copyTexSubImage2D(D.TEXTURE_2D,et,0,0,Rt,Nt,Y,bt),k.unbindTexture()};let yp=D.createFramebuffer(),_p=D.createFramebuffer();this.copyTextureToTexture=function(E,q,et=null,nt=null,Y=0,bt=null){bt===null&&(Y!==0?(_r("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),bt=Y,Y=0):bt=0);let Rt,Nt,Dt,Yt,$t,Gt,ae,be,De,we=E.isCompressedTexture?E.mipmaps[bt]:E.image;if(et!==null)Rt=et.max.x-et.min.x,Nt=et.max.y-et.min.y,Dt=et.isBox3?et.max.z-et.min.z:1,Yt=et.min.x,$t=et.min.y,Gt=et.isBox3?et.min.z:0;else{let Jn=Math.pow(2,-Y);Rt=Math.floor(we.width*Jn),Nt=Math.floor(we.height*Jn),E.isDataArrayTexture?Dt=we.depth:E.isData3DTexture?Dt=Math.floor(we.depth*Jn):Dt=1,Yt=0,$t=0,Gt=0}nt!==null?(ae=nt.x,be=nt.y,De=nt.z):(ae=0,be=0,De=0);let Me=zt.convert(q.format),qt=zt.convert(q.type),Re;q.isData3DTexture?(vt.setTexture3D(q,0),Re=D.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(vt.setTexture2DArray(q,0),Re=D.TEXTURE_2D_ARRAY):(vt.setTexture2D(q,0),Re=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,q.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,q.unpackAlignment);let pe=D.getParameter(D.UNPACK_ROW_LENGTH),On=D.getParameter(D.UNPACK_IMAGE_HEIGHT),er=D.getParameter(D.UNPACK_SKIP_PIXELS),zn=D.getParameter(D.UNPACK_SKIP_ROWS),$r=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,we.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,we.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Yt),D.pixelStorei(D.UNPACK_SKIP_ROWS,$t),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Gt);let Pe=E.isDataArrayTexture||E.isData3DTexture,$n=q.isDataArrayTexture||q.isData3DTexture;if(E.isDepthTexture){let Jn=lt.get(E),vn=lt.get(q),wn=lt.get(Jn.__renderTarget),Tc=lt.get(vn.__renderTarget);k.bindFramebuffer(D.READ_FRAMEBUFFER,wn.__webglFramebuffer),k.bindFramebuffer(D.DRAW_FRAMEBUFFER,Tc.__webglFramebuffer);for(let Ts=0;Ts<Dt;Ts++)Pe&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,lt.get(E).__webglTexture,Y,Gt+Ts),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,lt.get(q).__webglTexture,bt,De+Ts)),D.blitFramebuffer(Yt,$t,Rt,Nt,ae,be,Rt,Nt,D.DEPTH_BUFFER_BIT,D.NEAREST);k.bindFramebuffer(D.READ_FRAMEBUFFER,null),k.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(Y!==0||E.isRenderTargetTexture||lt.has(E)){let Jn=lt.get(E),vn=lt.get(q);k.bindFramebuffer(D.READ_FRAMEBUFFER,yp),k.bindFramebuffer(D.DRAW_FRAMEBUFFER,_p);for(let wn=0;wn<Dt;wn++)Pe?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Jn.__webglTexture,Y,Gt+wn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Jn.__webglTexture,Y),$n?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,vn.__webglTexture,bt,De+wn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,vn.__webglTexture,bt),Y!==0?D.blitFramebuffer(Yt,$t,Rt,Nt,ae,be,Rt,Nt,D.COLOR_BUFFER_BIT,D.NEAREST):$n?D.copyTexSubImage3D(Re,bt,ae,be,De+wn,Yt,$t,Rt,Nt):D.copyTexSubImage2D(Re,bt,ae,be,Yt,$t,Rt,Nt);k.bindFramebuffer(D.READ_FRAMEBUFFER,null),k.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else $n?E.isDataTexture||E.isData3DTexture?D.texSubImage3D(Re,bt,ae,be,De,Rt,Nt,Dt,Me,qt,we.data):q.isCompressedArrayTexture?D.compressedTexSubImage3D(Re,bt,ae,be,De,Rt,Nt,Dt,Me,we.data):D.texSubImage3D(Re,bt,ae,be,De,Rt,Nt,Dt,Me,qt,we):E.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,bt,ae,be,Rt,Nt,Me,qt,we.data):E.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,bt,ae,be,we.width,we.height,Me,we.data):D.texSubImage2D(D.TEXTURE_2D,bt,ae,be,Rt,Nt,Me,qt,we);D.pixelStorei(D.UNPACK_ROW_LENGTH,pe),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,On),D.pixelStorei(D.UNPACK_SKIP_PIXELS,er),D.pixelStorei(D.UNPACK_SKIP_ROWS,zn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,$r),bt===0&&q.generateMipmaps&&D.generateMipmap(Re),k.unbindTexture()},this.initRenderTarget=function(E){lt.get(E).__webglFramebuffer===void 0&&vt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?vt.setTextureCube(E,0):E.isData3DTexture?vt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?vt.setTexture2DArray(E,0):vt.setTexture2D(E,0),k.unbindTexture()},this.resetState=function(){T=0,M=0,A=null,k.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};var Hh=-2.05,Zi=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};function m1(i){let e=new Uint8Array(262144);for(let s=0;s<4;s++){let r=new Float32Array(65536);for(let o=8,a=1;o<=256;o*=2,a*=.55){let c=Float32Array.from({length:o*o},()=>i()-.5);for(let l=0;l<256;l++)for(let u=0;u<256;u++){let h=u*o/256,f=l*o/256,p=h|0,g=f|0,v=h-p,m=f-g;v=v*v*(3-2*v),m=m*m*(3-2*m);let d=(b,S)=>c[S%o*o+b%o];r[l*256+u]+=a*((1-m)*((1-v)*d(p,g)+v*d(p+1,g))+m*((1-v)*d(p,g+1)+v*d(p+1,g+1)))}}for(let o=0;o<r.length;o++)e[4*o+s]=Math.max(0,Math.min(255,128+r[o]*170))}let n=new Mi(e,256,256);return n.wrapS=n.wrapT=jn,n.generateMipmaps=!0,n.minFilter=Xe,n.magFilter=Ue,n.needsUpdate=!0,n}function g1(i){let e=new Mr(Uint8Array.from({length:32768},()=>i()*256),32,32,32);return e.format=Pr,e.type=Qn,e.minFilter=e.magFilter=Ue,e.wrapS=e.wrapT=e.wrapR=jn,e.unpackAlignment=1,e.needsUpdate=!0,e}var Fr=14,Nr=3.2,Yi=(i,t,e)=>new B(i,t,e),At={uTime:{value:0},uMir:{value:0},uSun:{value:Yi(.2,1,.1).normalize()},uSunAir:{value:Yi(.2,1,.1).normalize()},uSunCol:{value:Yi(3,2.85,2.5)},uSkyCol:{value:Yi(.8,.95,1.05)},uKd:{value:Yi(.27,.405,.98)},uC:{value:Yi(.31,.437,1)},uScat:{value:Yi(.0066,.0064,.0056)},tCau:{value:null},tMask:{value:null},tNoise:{value:m1(Zi(7))},tVol:{value:g1(Zi(12))},uMaskC:{value:new Ct(0,-3.5)},uOcc:{value:Array.from({length:10},()=>new Ae(0,50,0,.1))},uIce:{value:0},uSnow:{value:0},uPass:{value:1},uPads:{value:1},uPadAge:{value:0},uWeed:{value:1},uWeedAge:{value:0},uFloat:{value:0},uLitter:{value:.2},uTree:{value:Yi(.035,.07,.022)},uLeaves:{value:1},uCloud:{value:0},uNight:{value:0},uRain:{value:0},uSnowfall:{value:0},uWind:{value:.2},uWave:{value:1},uDrift:{value:0},uNest:{value:Yi(0,0,0)},uPx:{value:.0014},uBloom:{value:0},uCamY:{value:-1.1},uRip:{value:Array.from({length:8},()=>new Ae(0,0,-99,0))}},sn=`
uniform float uTime,uMir,uIce,uSnow,uPass,uPads,uPadAge,uWeed,uWeedAge,uFloat,uLitter,uLeaves,uCloud,uNight,uRain,uSnowfall,uWind,uDrift;
uniform vec3 uTree,uNest;
uniform vec3 uSun,uSunAir,uSunCol,uSkyCol,uKd,uC,uScat;
uniform sampler2D tCau,tMask,tNoise;
uniform highp sampler3D tVol;
uniform vec2 uMaskC;
uniform vec4 uOcc[10];
const float MASK=${Fr.toFixed(1)},CAU=${Nr.toFixed(1)},PI=3.14159265;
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
`,_d=[];{let i=Zi(41);for(let[t,e,n]of[[2,1,.009],[3,-1,.011],[4,3,.013],[6,1,.017],[7,-4,.018],[9,3,.021],[8,8,.017],[12,-2,.02],[11,7,.018],[15,4,.017],[14,-9,.015],[18,3,.013],[-5,9,.012],[4,13,.012],[-3,-7,.008]]){let s=2*Math.PI*Math.hypot(t,e)/Nr;_d.push({kx:2*Math.PI*t/Nr,ky:2*Math.PI*e/Nr,a:n/s,w:Math.sqrt(9.81*s+73e-6*s**3),p:i()*6.28})}}var Xs=`
uniform float uWave;
vec3 wave(vec2 p,float t){ // height, slope x, slope z
  vec3 r=vec3(0.);float a;
  ${_d.map(i=>`a=dot(p,vec2(${i.kx.toFixed(5)},${i.ky.toFixed(5)}))-${i.w.toFixed(5)}*t+${i.p.toFixed(4)};r+=vec3(${i.a.toFixed(6)}*sin(a),vec2(${(i.a*i.kx).toFixed(6)},${(i.a*i.ky).toFixed(6)})*cos(a));`).join(`
  `)}
  return r*uWave;
}`,jl=class{constructor(t=512,e=220){this.rt=new Ne(t,t,{type:ti,format:ln,depthBuffer:!1,generateMipmaps:!0,minFilter:Xe,magFilter:Ue,wrapS:jn,wrapT:jn}),At.tCau.value=this.rt.texture;let n=new Fe(1.24,1.24,e,e);this.scene=new En,this.cam=new Rn(-.5,.5,.5,-.5,-1,1);let s=new Ot(n,new me({uniforms:{uTime:At.uTime,uSun:At.uSun,uWave:At.uWave},depthTest:!1,depthWrite:!1,blending:Ti,blendSrc:Xi,blendDst:Xi,vertexShader:`uniform float uTime;uniform vec3 uSun;varying vec2 a,b;${Xs}
        void main(){vec2 q=position.xy*${Nr.toFixed(1)};vec3 w=wave(q,uTime);
        vec2 off=w.yz*.25*1.25*1.9;a=q;b=q+off;gl_Position=vec4(b/${Nr.toFixed(1)}*2.,0.,1.);}`,fragmentShader:"varying vec2 a,b;void main(){float A=length(cross(vec3(dFdx(a),0.),vec3(dFdy(a),0.))),B=length(cross(vec3(dFdx(b),0.),vec3(dFdy(b),0.)));gl_FragColor=vec4(vec3(min(A/max(B,1e-9),9.)),1.);}"}));s.frustumCulled=!1,this.scene.add(s)}render(t){t.setRenderTarget(this.rt),t.setClearColor(0,1),t.clear(),t.render(this.scene,this.cam),t.setRenderTarget(null)}},hn=(i,t,e=1)=>{let n=At.uRip.value;n.unshift(n.pop()),n[0].set(i,t,At.uTime.value,e)};var Go=43.98,wd=-69.62,un=Math.PI/180,{sin:Je,cos:fn,PI:Td,max:fi,min:bd,abs:Ab,exp:Md,pow:v1}=Math,qn=_n.smoothstep,qh=_n.lerp,Ho=_n.clamp,x1=15*6e4,y1=(i,t)=>{for(let e=1;e<i.length;e++)if(t<=i[e][0]){let[n,s]=i[e-1],[r,o]=i[e],a=(t-n)/(r-n);return Array.isArray(s)?s.map((c,l)=>qh(c,o[l],a)):qh(s,o,a)}return i.at(-1)[1]},_1={pads:[[0,0],[118,0],[135,.34],[150,.66],[170,1],[235,1],[262,.8],[285,.5],[305,.12],[320,0],[366,0]],padAge:[[0,-1],[140,-1],[156,-.4],[172,0],[235,.1],[270,.7],[292,1],[366,1]],weed:[[0,.2],[100,.14],[140,.46],[170,.9],[190,1],[250,1],[285,.7],[315,.34],[340,.24],[366,.2]],weedAge:[[0,1],[95,.8],[115,0],[245,0],[292,.9],[320,1],[366,1]],floating:[[0,0],[262,0],[275,.4],[288,1],[305,.8],[325,.15],[340,0],[366,0]],litter:[[0,.8],[100,.6],[180,.2],[262,.2],[290,.8],[310,1],[366,.8]],tree:[[0,[.06,.05,.044]],[122,[.065,.055,.042]],[136,[.095,.13,.035]],[160,[.04,.08,.024]],[255,[.045,.075,.022]],[276,[.24,.13,.022]],[288,[.33,.105,.018]],[305,[.14,.075,.03]],[318,[.06,.05,.044]],[366,[.06,.05,.044]]],leaves:[[0,.25],[122,.3],[145,.85],[160,1],[280,1],[300,.6],[318,.25],[366,.25]],murk:[[0,.88],[80,.95],[105,1.08],[150,1.02],[190,1],[260,.97],[320,.9],[366,.88]],growth:[[0,1.8],[150,1.9],[166,.8],[184,1],[244,1.45],[285,1.7],[366,1.8]]},Wo={spring:{name:"Spring",doy:144,water:16,air:15},summer:{name:"Summer",doy:184,water:24,air:24},autumn:{name:"Autumn",doy:285,water:13,air:11},openwinter:{name:"Winter without ice",doy:350,water:3,air:0},winter:{name:"Winter with ice",doy:24,water:2,air:-6,ice:.28,snow:.55}},$i={cloud:.06,rain:0,snow:0,wind:.2,fog:0,storm:0},ys={sun:{name:"Sun",...$i},partly:{name:"Sun and clouds",...$i,cloud:.5,wind:.35},clouds:{name:"Clouds",...$i,cloud:1,wind:.3},rain:{name:"Rain",...$i,cloud:1,rain:.6,wind:.42},storm:{name:"Thunderstorm",...$i,cloud:1,rain:1,wind:.95,storm:1,warm:!0},wind:{name:"Wind",...$i,cloud:.3,wind:1},fog:{name:"Fog",...$i,cloud:.9,fog:1,wind:.04},snow:{name:"Snow",...$i,cloud:1,snow:.8,wind:.3,cold:!0}},b1=new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric"});function Or(i=Date.now()){let t={};for(let{type:n,value:s}of b1.formatToParts(i))t[n]=+s;let e=Date.UTC(t.year,t.month-1,t.day,t.hour,t.minute,t.second);return{...t,h:t.hour+t.minute/60+t.second/3600,doy:Math.round((Date.UTC(t.year,t.month-1,t.day)-Date.UTC(t.year,0,1))/864e5)+1,offset:Math.round((e-i)/36e5*4)/4}}var M1=(i,t,e)=>{let n=Date.UTC(i,0,t)+e*36e5+162e5;return n-4.5*36e5-Or(n).offset*36e5};function S1(i){let t=i/864e5-10957.5,e=23.439*un,n=(18.697374558+24.06570982441908*t)*15*un,s=(357.528+.9856003*t)*un,r=(280.46+.9856474*t)*un+(1.915*Je(s)+.02*Je(2*s))*un,o=(134.963+13.064993*t)*un,a=(93.272+13.22935*t)*un,c=(218.316+13.176396*t)*un+6.289*un*Je(o),l=5.128*un*Je(a),u=(h,f)=>{let p=Math.asin(Je(f)*fn(e)+fn(f)*Je(e)*Je(h)),g=Math.atan2(Je(h)*fn(e)-Math.tan(f)*Je(e),fn(h)),v=n+wd*un-g;return{alt:Math.asin(Je(Go*un)*Je(p)+fn(Go*un)*fn(p)*fn(v)),az:Math.atan2(Je(v),fn(v)*Je(Go*un)-Math.tan(p)*fn(Go*un))}};return{sun:u(r,0),moon:{...u(c,l),lit:(1-fn(c-r)*fn(l))/2}}}function Ad(i){let t=fi(1,i.slice(0,7).reduce((s,r)=>s+r.t,0)/7+2),e=0,n=0;for(let{t:s,snowfall:r=0,doy:o}of i){let a=s+3+2*fn((o-172)/365*2*Td);e>0?(n=fi(0,n+r/100-fi(0,s)*.004),a<0?e+=-a*86400*2.2/(306e6*(e+.06+6*n)):e-=a*.0045,t=1.5,e<=0&&(e=n=0,t=.5)):(t+=(a-t)/(t<4&&a<t?3.5:6),t<0&&(t=1,e=.012))}return{water:t,ice:e,snow:n}}var Wh=i=>({t:7.7+12.8*fn((i-206)/365*2*Td),doy:i,snowfall:0});async function w1(){let i=`https://api.open-meteo.com/v1/forecast?latitude=${Go}&longitude=${wd}&current=temperature_2m,weather_code,cloud_cover,precipitation,snow_depth,wind_speed_10m&daily=temperature_2m_mean,snowfall_sum&past_days=90&forecast_days=1&timezone=America%2FNew_York`,t=await fetch(i,{signal:AbortSignal.timeout(15e3),referrerPolicy:"no-referrer"});if(!t.ok)throw new Error("weather "+t.status);let{current:e,daily:n}=await t.json(),s=e.weather_code,r=n.time.map((p,g)=>({t:n.temperature_2m_mean[g],snowfall:n.snowfall_sum[g]||0,doy:Math.round((Date.parse(p)-Date.parse(p.slice(0,4)+"-01-01"))/864e5)+1})).filter(p=>Number.isFinite(p.t)),o=s>=71&&s<=77||s===85||s===86,a=s>=95,c=a||s>=51&&s<=67||s>=80&&s<=82,l=s===45||s===48,u=[65,67,82,97,99].includes(s)?1:[63,66,81,95,96].includes(s)?.65:s>=51&&s<=57?.2:.4,h={cloud:Ho(e.cloud_cover/100,0,1),rain:c?u:0,snow:o?Ho(.35+e.precipitation*.4,.35,1):0,wind:Ho(e.wind_speed_10m/40,.04,1),fog:l?1:0,storm:a?1:0},f=a?"thunderstorm":o?"snow":l?"fog":c?u<.3?"light rain":"rain":h.cloud>.85?"cloudy":h.cloud>.3?"sun and clouds":"clear";return{wx:h,name:f,air:e.temperature_2m,...Ad(r.slice(0,-1)),snowOnIce:e.snow_depth||0}}var qs=new B,Ed=58*un,Xh=(i,t)=>{let e=fi(i,.05),n=t-Ed;qs.set(Je(n)*fn(e),Je(e),-fn(n)*fn(e)),At.uSunAir.value.copy(qs),At.uSun.value.set(qs.x/1.333,Math.sqrt(1-(1-qs.y**2)/1.777),qs.z/1.333).normalize()},Sd=i=>i.x*.3+i.y*.6+i.z*.1,Ql=class{constructor(t,e){let n=(r,o)=>t.has(r)?o?o[t.get(r)]?t.get(r):"now":+t.get(r):"now",s=t.has("manual");this.season=n("season",Wo),this.weather=n("weather",ys),this.hour=n("hour"),s&&!t.has("real")&&(this.season==="now"&&(this.season="summer"),this.weather==="now"&&(this.weather="sun"),this.hour==="now"&&(this.hour=18.4)),this.onSeason=e,this.live=null,this.failed=!1,this.w={...$i},this.t=0,this.flash=0,this.nextFlash=6,this.quiet=matchMedia("(prefers-reduced-motion: reduce)").matches,this.base={kd:At.uKd.value.clone(),c:At.uC.value.clone()},this.year(),Object.assign(this.w,this.sky()),(!s||t.has("real"))&&(this.loaded=this.load(),setInterval(()=>this.load(),x1))}async load(){try{this.live=await w1(),this.failed=!1}catch{this.failed=!this.live}this.season==="now"&&this.year(),this.onChange?.()}year(){let t=Wo[this.season],e=Or(),n=t?t.doy:e.doy,s=t?{water:t.water,ice:t.ice||0,snow:t.snow||0,air:t.air}:null;if(!s){let a=this.live||{...Ad(Array.from({length:120},(c,l)=>Wh(n-119+l))),air:Wh(n).t,snowOnIce:.1};s={water:a.water,ice:a.ice,air:a.air,snow:a.ice>0?Ho(fi(a.snow,a.snowOnIce)/.12,0,.9):0}}let r=Object.fromEntries(Object.entries(_1).map(([a,c])=>[a,y1(c,n)])),o=this.env;this.env={...s,...r,doy:n,iced:s.ice>.01},At.uIce.value=this.env.iced?1:0,At.uSnow.value=s.snow,At.uPads.value=r.pads,At.uPadAge.value=r.padAge,At.uWeed.value=r.weed,At.uWeedAge.value=r.weedAge,At.uFloat.value=r.floating*(this.env.iced?0:1),At.uLitter.value=r.litter,At.uTree.value.set(...r.tree),At.uLeaves.value=r.leaves,(!o||o.doy!==n||o.iced!==this.env.iced)&&this.onSeason?.(this.env,!!o&&this.season==="now"&&this.was==="now"),this.was=this.season}sky(){let t=this.weather==="now"?this.live?.wx||ys.partly:ys[this.weather],e=this.env.air<2.5,n={cloud:t.cloud,rain:t.rain,snow:t.snow,wind:t.wind,fog:t.fog,storm:t.storm};return n.snow&&!e&&this.season!=="now"&&(n.rain=fi(n.rain,n.snow*.6),n.snow=0),n}set(t,e){this[t]=e,t==="season"&&(this.year(),ys[this.weather]&&!this.allowed(this.weather)&&(this.weather="clouds")),this.onChange?.()}allowed(t){let e=ys[t],n=Wh(this.env.doy).t;return!(e.cold&&bd(this.env.air,n)>4)&&!(e.warm&&fi(this.env.air,n)<5)}get h(){return this.hour==="now"?Or().h:this.hour}step(t){this.t+=t;let e=this.sky(),n=1-Md(-t/1.1);for(let s in e)this.w[s]+=(e[s]-this.w[s])*n;return this.nextFlash-=t,this.nextFlash<0&&(this.nextFlash=9+18*Math.random(),this.w.storm>.6&&!this.quiet&&(this.flash=1)),this.flash*=Md(-t/.22),this.light()}light(){let{w:t,env:e,t:n}=this,s=Or(),r=this.season==="now"&&this.hour==="now",o=r?Date.now():M1(s.year,e.doy,this.h),a=S1(o),{alt:c,az:l}=a.sun,u=qn(c,-.035,.42),h=qn(c,-.17,.2),f=1-qn(c,.02,.5),p=.5+.3*Je(n*.071)+.17*Je(n*.163+2)+.08*Je(n*.39+1),g=Ho(fi(qn(t.cloud-p,-.1,.14),qn(t.cloud,.82,1)),0,1),v=fi(g,t.fog),m=1-.975*v,d=(1-.26*t.rain)*(1-.28*t.storm)*(1-.22*t.snow);Xh(c,l),At.uSunCol.value.set(3.1,2.95-1.15*f,2.6-1.9*f).multiplyScalar(u*m);let b=At.uSkyCol.value.set(.72+.1*f,.88-.08*f,1.02-.1*f).multiplyScalar(h*(.35+.65*u));qs.set(.95,.96,.95).multiplyScalar(h*(.3+.75*u)),b.lerp(qs,.9*v).multiplyScalar(d);let S=a.moon,x=this.season!=="now",C=x?.95:S.lit,T=x?1:qn(S.alt,-.04,.35),M=qn(1-h,.5,1)*T*C**1.4;h<.5&&(x?Xh(.95,Ed+.55):Xh(S.alt,S.az),At.uSunCol.value.set(.125,.135,.145).multiplyScalar(M*m));let A=(1-h)*(.03+T*C**1.4*.04*(1-.35*t.cloud));b.x+=A*.82,b.y+=A,b.z+=A*1.2,b.addScalar(this.flash*.55*(1-.5*qn(h,0,1)));let _=e.iced?qh(.62,.1,qn(e.snow,0,.95)):1;At.uPass.value=_,b.multiplyScalar(_),At.uCloud.value=fi(t.cloud*.55,v),At.uRain.value=e.iced?0:t.rain,At.uSnowfall.value=e.iced?0:t.snow,At.uWind.value=e.iced?0:t.wind,At.uWave.value=e.iced?0:.3+2*t.wind**1.25,At.uDrift.value+=e.iced?0:t.wind*9e-4;let y=e.murk*(1+.16*t.rain*t.rain);At.uKd.value.copy(this.base.kd).multiplyScalar(y),At.uC.value.copy(this.base.c).multiplyScalar(y),this.dim=At.uNight.value=1-h;let R=Sd(At.uSkyCol.value)*1.9+Sd(At.uSunCol.value)*(e.iced?.55:1),N=qn(At.uSun.value.z,-.25,.3)*u*m;return this.exposure=bd(40,2.75*v1(4.6/fi(R,.001),.55)*(1+1.5*this.dim)*(e.iced?1.25:1))*(1+.4*N)*(1+.15*this.flash),this.night=1-h,At.uBloom.value=qn(this.h,6.5,9)*(1-qn(this.h,14.5,17))*(1-.8*qn(t.rain,.2,.8)),{...e,...t,day:h,s:u*m,dark:1-h*(.3+.7*u)*(1-.3*v)*(.45+.55*_)}}};function Cd(i,t){let e=new Fe(44,40,1,1);e.rotateX(Math.PI/2),e.translate(0,0,-12);let n=new Ot(e,new me({uniforms:{...At,tMir:{value:i},uMirM:{value:t}},side:Be,vertexShader:"varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fragmentShader:sn+Xs+`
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
      }`}));return n.frustumCulled=!1,n.renderOrder=-1,n}function Rd(){let i=new Ot(new ps(60,60,60),new me({uniforms:At,side:en,depthWrite:!1,vertexShader:"varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fragmentShader:sn+"varying vec3 vW;void main(){vec3 d=normalize(vW-cameraPosition);d.y=min(d.y,.55);gl_FragColor=vec4(far(cameraPosition,d),1.);}"}));return i.frustumCulled=!1,i.renderOrder=-10,i}var{exp:Ib,floor:Pd}=Math,Yh=(i,t,e)=>i+(t-i)*e,Zh=_n.smoothstep,T1=Zi(99),A1=Float32Array.from({length:4096},()=>T1()),ei=(i,t)=>{let e=Pd(i),n=Pd(t),s=i-e,r=t-n;s=s*s*(3-2*s),r=r*r*(3-2*r);let o=(a,c)=>A1[((c&63)<<6)+(a&63)];return Yh(Yh(o(e,n),o(e+1,n),s),Yh(o(e,n+1),o(e+1,n+1),s),r)},se=(i,t)=>{let e=Zh(-t,2,9),n=Hh-.95*e+.16*Zh(-i,1.2,4)+.1*Zh(i,2.2,5);return n+=.2*(ei(i*.55+9,t*.55)-.5)+.085*(ei(i*1.9,t*1.9+5)-.5)+.02*(ei(i*7,t*7)-.5),n},Le={a:new B(.05,-2.02,-3.55),b:new B(3.35,.12,-2.15),r:.125},Ys=[[-2.15,-3.55,.52,.8],[-1.42,-3.95,.3,.7],[1.05,-1.92,.15,.62],[-.62,-4.9,.36,.6]];function Xt({v:i="",vd:t="",f:e="",fd:n="",post:s="",uniforms:r={},side:o=Be,transparent:a=!1,a2c:c=!1,depthWrite:l=!0,solid:u=!1,bulk:h=!1,...f}){return new me({uniforms:{...At,...r},side:o,transparent:a,alphaToCoverage:c,depthWrite:l,...f,vertexShader:sn+`
      varying vec3 vW,vN,vL;varying vec2 vUv;varying vec4 vX;
      ${t}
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
      }`,fragmentShader:sn+`
      varying vec3 vW,vN,vL;varying vec2 vUv;varying vec4 vX;
      ${n}
      void main(){
        cut(vW);
        vec3 N=normalize(vN),V=normalize(cameraPosition-vW);
        ${u?"if(uMir>.5&&uMir<1.5&&dot(N,V)<0.)discard;":""} // no view into a floating body from above
        ${h?"N=normalize(N+V*max(0.,.04-dot(N,V)));":"if(dot(N,V)<0.)N=-N;"}
        vec3 alb=vec3(.2),tr=vec3(0.);float gl=.1,sil=0.,ao=1.,alpha=1.,cov=1.;
        ${e}
        vec3 c=lit(vW,N,V,alb,gl,sil,tr,ao);
        ${s}
        c=fog(c,vW);if(cov<1.)c=mix(far(cameraPosition,-V),c,max(cov,0.)); // a thread thinner than a pixel lets the water behind it through
        gl_FragColor=vec4(c,alpha);
      }`})}var Se=`
vec3 bump(vec3 N,vec3 P,float h,float k){
  vec3 dx=dFdx(P),dy=dFdy(P);float hx=dFdx(h),hy=dFdy(h);
  vec3 r1=cross(dy,N),r2=cross(N,dx);float det=dot(dx,r1);
  vec3 g=sign(det)*(hx*r1+hy*r2);
  return normalize(abs(det)*N-k*g);
}`,di=(i,t,e,n=[0,1])=>{let s=new Gn(i,t,e.length),r=new ze;return e.forEach((o,a)=>{r.position.set(...o.p),r.rotation.set(...o.r||[0,0,0],"YXZ"),r.scale.set(...Array.isArray(o.s)?o.s:[o.s??1,o.s??1,o.s??1]),r.updateMatrix(),s.setMatrixAt(a,r.matrix)}),s.frustumCulled=!1,s.layers.disableAll(),n.forEach(o=>s.layers.enable(o)),s},dn=(i,t,e,n)=>i.setAttribute(t,new Cn(new Float32Array(n),e)),Pn=(i,...t)=>(i.traverse(e=>{e.layers.disableAll(),t.forEach(n=>e.layers.enable(n)),e.frustumCulled=!1}),i);function Ji(i){let t=new he,e=Object.keys(i[0].attributes),n=[],s=0;for(let r of e){let o=i[0].attributes[r].itemSize,a=new Float32Array(i.reduce((l,u)=>l+u.attributes[r].count*o,0)),c=0;for(let l of i)a.set(l.attributes[r].array,c),c+=l.attributes[r].array.length;t.setAttribute(r,new Ce(a,o))}for(let r of i){for(let o of r.index.array)n.push(o+s);s+=r.attributes.position.count}return t.setIndex(n),t}var{sin:In,cos:Ki,PI:Zs,hypot:E1,max:Xo,min:ec,exp:zr,sqrt:Id,abs:$h}=Math,bn=(i,t,e)=>i+(t-i)*e,C1=_n.smoothstep,Ke=(...i)=>new B(...i),Jh=Ke(0,1,0);function tc(i,t,e,n,{stiff:s=.5,torn:r=0,ph:o=0}={}){let a=new ms(i,!1,"catmullrom",s),c=a.computeFrenetFrames(e),l=[],u=[],h=[],f=[],p=a.getLength(),g=Ke(),v=Ke(),m=Ke(),d=Ke(),b=[];for(let C=-2;C<=e+2;C++){let T=ec(e,Xo(0,C)),M=T/e,A=c.tangents[T];a.getPointAt(M,g),d.crossVectors(A,$h(A.y)>.95?Ke(1,0,0):Jh).normalize(),m.crossVectors(d,A).normalize(),b.push(l.length/3);for(let _=0;_<=n;_++){let y=_/n*2*Zs,[R,N]=t(M,y),X=C<0?C===-2?.02:.72:C>e?C===e+2?.02:.72:1;v.copy(m).multiplyScalar(Ki(y)).addScaledVector(d,In(y));let F=C<1?-1:C>e-1?1:0,H=F>0?r*R*(2.6*ei(y*2.3+o,3.1+X*2)+(X<1?-1.1:0)):0;l.push(g.x+v.x*R*X+A.x*H,g.y+v.y*R*X+A.y*H,g.z+v.z*R*X+A.z*H),u.push(_/n,M*p),h.push(N,R)}if(b.length>1)for(let _=0;_<n;_++){let y=b.at(-2)+_,R=b.at(-1)+_;f.push(y,y+1,R,y+1,R+1,R)}}let S=new he;S.setAttribute("position",new Ft(l,3)),S.setAttribute("uv",new Ft(u,2)),S.setAttribute("ext",new Ft(h,2)),S.setIndex(f),S.computeVertexNormals();let x=S.attributes.normal;for(let C of b){let T=Ke().fromBufferAttribute(x,C).add(Ke().fromBufferAttribute(x,C+n)).normalize();x.setXYZ(C,T.x,T.y,T.z),x.setXYZ(C+n,T.x,T.y,T.z)}return S}function Ld(i){let t=new le,{a:e,b:n}=Le,s=n.clone().sub(e).normalize(),r=s.clone().cross(Jh).normalize(),o=r.clone().cross(s).normalize(),a=(F=1)=>(i()-.5)*2*F,c=F=>{let H=e.clone().lerp(n,F);return H.y+=.1*In(F*Zs)-.02+.018*In(F*11),H.z+=.06*In(F*5)+.015*In(F*13+1),H},l=[.16,.33,.485,.625,.755,.875],u=[],h=[];l.forEach((F,H)=>{let z=4+H%2,O=i()*6.28;for(let U=0;U<z;U++){let K=F+a(.012),Q=O+U/z*2*Zs+a(.3),Z=o.clone().multiplyScalar(Ki(Q)).addScaledVector(r,In(Q)),J=Z.clone().addScaledVector(s,.28+a(.12)).normalize(),rt=c(K),I=Z.y<-.25,ut=rt.z+J.z>-2,G=i()<.42&&!I?bn(.42,.95,i())*bn(1.1,.75,K):bn(.05,.24,i()**1.6);ut&&(G=ec(G,Xo(.08,(-2.05-rt.z)/Xo(.05,J.z))));let $=bn(.013,.027,i())*bn(1.15,.8,K)*(G>.4?1.1:1);u.push([K,Q,$]),h.push([rt.addScaledVector(Z,Le.r*bn(1,.6,K)*.55),J,G,$])}});let f=(F,H)=>{let z=Ki(H),O=In(H),U=ei(z*1.6+5,O*1.6+F*5)-.5,K=$h(ei(z*4.2+O*3.1+9,F*3.2+O*2.3)-.5)*2,Q=C1(ei(z*1.5+21,O*1.5+F*9)+.12*(ei(z*5,O*5+F*24)-.5),.54,.7),Z=Le.r*bn(1.12,.7,ec(1,F))*(1+.5*zr(-F*24)+.15*U-.075*zr(-((K/.3)**2))+.055*Q),J=0;for(let[rt,I,ut]of u){let G=$h(H-I)%(2*Zs);G=ec(G,2*Zs-G);let $=E1((F-rt)*4.3,G*Le.r)/(ut*1.9);$<2.4&&(Z+=ut*.55*zr(-$*$),J=Xo(J,zr(-$*$)))}return[Z,Q-.55*zr(-((K/.22)**2))+(J>.4,0)]},p=tc(Array.from({length:15},(F,H)=>c(H/14*1.12)),(F,H)=>f(F*1.12,H),300,88,{stiff:.5}),g=[],v=(F,H,z,O,U)=>{let K=U?4:6,Q=[F.clone()],Z=[],J=H.clone(),rt=i()*40,I=z<.3||i()<(U?.3:.55),ut=z<.3?.72:I?.42:.12,G=F.clone();for(let it=0;it<K;it++)J.add(Ke(a(),a()+.1,a()).multiplyScalar(z<.3?.1:.24+.1*U)).normalize(),G=G.clone().addScaledVector(J,z/K*(.75+.5*i())),Q.push(G),Z.push(J.clone());let $=it=>O*bn(1,ut,it**.85)*(1+(U?.25:.7)*zr(-it*z*34))*(1+.1*In(it*z*60+rt));if(g.push(tc(Q,(it,yt)=>{let dt=ei(Ki(yt)*1.7+rt,In(yt)*1.7+it*z*14)-.5;return[$(it)*(1+.3*dt),dt>.16?.5:-.2*(dt<-.2)]},[30,14,8][U],[14,8,6][U],{stiff:.22,torn:I?1.3:0,ph:rt})),U<2&&z>.3){for(let it=1;it<K;it++)if(i()<(U?.5:.8)){let yt=Ke(a(),a(),a()).cross(Z[it]).normalize(),dt=bn(.6,1.05,i());v(Q[it],Z[it].clone().multiplyScalar(Ki(dt)).addScaledVector(yt,In(dt)).normalize(),z*bn(.22,.52,i())*(1.1-it/(K+2)),$(it/K)*bn(.4,.62,i()),U+1)}}};for(let[F,H,z,O]of h)v(F,H,z,O,0);for(let F=0;F<34;F++){let H=-1.15-3.6*i(),z=a(.5)*(2.6-H),O=i()*6.28,U=bn(.07,.34,i()**2),K=5,Q=bn(.0018,.0052,i())*(U>.2?1.25:1),Z=i()*30,J=[];for(let rt=0;rt<=K;rt++){let I=z+Ki(O)*U*rt/K+a(.008),ut=H+In(O)*U*rt/K+a(.008);J.push(Ke(I,se(I,ut)+Q*.7+.01*i(),ut))}if(g.push(tc(J,rt=>[Q*bn(1.15,.5,rt),0],12,6,{stiff:.3,ph:Z})),U>.16){let rt=J[2],I=rt.x+Ki(O+.7)*U*.4,ut=rt.z+In(O+.7)*U*.4;g.push(tc([rt,Ke((rt.x+I)/2,se(I,ut)+.012,(rt.z+ut)/2+.006),Ke(I,se(I,ut)+.006,ut)],G=>[Q*bn(.6,.22,G),0],8,5,{ph:Z}))}}let m=F=>Xt({bulk:!0,vd:"attribute vec2 ext;",v:"vX=vec4(ext,0.,0.);",fd:Se,f:`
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
    N=bump(N,vW,hh,1.);gl=.10*(1.-film);ao=mix(.42,1.,smoothstep(-.9,.35,N.y))*(1.-.55*hole)*mix(.6,1.,under(vW));`});t.add(new Ot(p,m(!1)),new Ot(Ji(g),m(!0)));let d=10,b=30,S=190,x=[],C=[],T=[],M=[],A=Ke(),_=Ke();for(let F=0;F<=S;F++)for(let H=0;H<=b;H++){let z=F/S*.985+.004,O=(H/b-.5)*3.5,U=.004,K=(J,rt)=>{let I=c(J),ut=c(J+.002).sub(c(J-.002)).normalize(),G=Ke().crossVectors(ut,Jh).normalize(),$=Ke().crossVectors(G,ut),it=f(J,(rt+2*Zs)%(2*Zs))[0];return I.addScaledVector($,Ki(rt)*it).addScaledVector(G,In(rt)*it)},Q=K(z,O),Z=Ke().crossVectors(A.copy(K(z,O+.05)).sub(Q),_.copy(K(z+U,O)).sub(Q)).normalize();if(x.push(...Q),C.push(...Z),T.push(O*Le.r,z*4.2),F<S&&H<b){let J=F*(b+1)+H,rt=J+b+1;M.push(J,J+1,rt,J+1,rt+1,rt)}}let y=new he;y.setAttribute("position",new Ft(x,3)),y.setAttribute("normal",new Ft(C,3)),y.setAttribute("uv",new Ft(T,2)),y.setIndex(M),dn(y,"sh",1,Array.from({length:d},(F,H)=>(H+1)/d)),t.add(di(y,Xt({a2c:!0,vd:"attribute float sh;",v:`
      float m=smoothstep(.40,.66,fbm(P*3.1)*.45+fbm(P*17.)*.55+.06),ln=mix(.004,.026,m*m)*smoothstep(-.35,.45,N.y);
      vec3 wv=vec3(sin(uTime*.7+P.x*5.+P.z*3.),0.,cos(uTime*.55+P.x*4.));P+=N*ln*sh+(wv*.35+vec3(0.,-.25,0.))*ln*sh*sh;vX=vec4(sh,m,ln,0.);`,f:`float s=vX.x,fw=length(fwidth(vUv))*1.;
      float a1=vn(vec3(vUv*210.,1.)),a2=vn(vec3(vUv*520.,4.)),far1=smoothstep(.002,.006,fw),d=mix(a1*.55+a2*.45,.5+.22*(vn(vec3(vUv*90.,2.))-.5),far1);
      float dens=mix(.20,.92,s)-.26*vX.y+.10;alpha=smoothstep(dens-.10,dens+.10,d)*smoothstep(.02,.35,vX.y)*mix(1.,.5,far1*s);if(alpha<.04)discard;
      alb=mix(vec3(.030,.027,.014),mix(vec3(.082,.075,.030),vec3(.118,.092,.050),fbm(vW*9.)),s)*mix(.75,1.2,d);tr=alb*.5;gl=0.;N=normalize(mix(N,vec3(0.,1.,0.),.35));ao=mix(.45,1.,s)*under(vW);`}),Array.from({length:d},()=>({p:[0,0,0]}))));let R=new Fe(1,1,1,3);R.translate(0,.5,0);let N=[],X=[];for(let[F,H,z]of Ys)for(let O=0;O<620*z/.4;O++){let U=i()*6.28,K=Id(i())*.84,Q=Id(Xo(0,1-K*K));N.push({p:[F+Ki(U)*K*z,se(F,H)-.06*z+Q*z*.74,H+In(U)*K*z],r:[a(.8),i()*6.28,a(.8)],s:[.0022,.008+.022*i()**2,1]}),X.push(i(),i())}return dn(R,"sd",2,X),t.add(di(R,Xt({vd:"attribute vec2 sd;",v:"float h=uv.y;P.x+=h*h*.010*sin(uTime*.8+sd.x*30.+P.x*3.);P.z+=h*h*.008*cos(uTime*.63+sd.y*30.);vX=vec4(sd,h,0.);",f:"alb=mix(vec3(.036,.033,.015),vec3(.090,.076,.036),vX.x)*mix(.5,1.1,vX.z);tr=alb*.6;gl=.0;N=normalize(mix(N,vec3(0.,1.,0.),.6));"}),N)),Pn(t,0,1)}var{sin:R1,cos:P1,max:I1}=Math,pn=(i,t,e)=>i+(t-i)*e,ni=2.6,L1=[.05,.037,.023],D1=[.098,.075,.049],U1=[.02,.014,.009];function Dd(i,t=2048){let e=Zi(77),n=[],s=(O,U,K)=>O.map((Q,Z)=>pn(Q,U[Z],K)),r=0,o=1,a=2,c=3,l=(O,U,K,Q,Z,J,rt,I,ut,G=0)=>{let $=I1(K,Q)*1.1,it=e();for(let yt of[-ni,0,ni])for(let dt of[-ni,0,ni]){let Bt=O+yt,ee=U+dt;Bt>-$&&ee>-$&&Bt<ni+$&&ee<ni+$&&n.push(Bt,ee,K,Q,Z,J+G*.1,rt,I,...ut,it)}},u=()=>e()*ni,h=()=>e()*6.2832,f=(O,U,K,Q)=>{for(let Z=0;Z<O;Z++){let J=pn(U,K,e()),rt=e()<.5;l(u(),u(),J,J*pn(.5,1,e()),h(),r,Q*pn(.4,1,e()),rt?.55:.28,rt?D1:U1)}},p=()=>s(s([.018,.012,.008],[.15,.088,.042],e()**1.7),[.19,.152,.1],e()<.14?e():0),g=(O,U,K,Q,Z)=>{for(let J=0;J<O;J++){let rt=pn(U,K,e()**2.2);l(u(),u(),rt,rt*pn(.45,.95,e()),h(),o,pn(Q,Z,e()),pn(.42,.64,e()),p())}},v=(O,U)=>{for(let K=0;K<O;K++){let Q=pn(.024,.056,e()),Z=Q*pn(.7,1.05,e()),J=u(),rt=u(),I=h(),ut=[0,0,1,2,3][e()*5|0],G=pn(.45,1,e())*(1-.45*U),$=s(p(),e()<.4?[.03,.02,.013]:[.205,.122,.058],e()*.75);l(J+.0022,rt+.0026,Q,Z,I,a,.55*G,.36,[.01,.007,.004],ut),l(J,rt,Q,Z,I,a,G,pn(.55,.75,e()),$,ut)}};f(280,.06,.32,.5),g(9e3,.0014,.01,.3,.85),v(240,1),f(320,.03,.14,.55),g(4500,.0014,.008,.35,.9);for(let O=0;O<560;O++){let U=e()<.3?5:1,K=pn(.025,.052,e()),Q=u(),Z=u(),J=h(),rt=s([.05,.027,.014],[.215,.12,.05],e()),I=pn(.4,1,e());for(let ut=0;ut<U;ut++){let G=J+(ut?(e()-.5)*.5:0);l(Q+P1(G)*K,Z+R1(G)*K,K,.0042,G,c,I,.7,rt)}}v(130,0),f(220,.012,.06,.45);for(let O=0;O<44;O++){let U=pn(.025,.11,e()**1.6),K=h(),Q=u(),Z=u(),J=pn(.008,.021,e());l(Q+.003,Z+.0035,U,J*1.3,K,c,.6,.3,[.009,.006,.004],1),l(Q,Z,U,J,K,c,.95,.92,s([.024,.016,.01],[.105,.078,.05],e()),1)}g(4200,.001,.005,.35,.9);let m=new Hi,d=new Float32Array(n),b=d.length/12,S=new Do(d,12);m.setAttribute("position",new Ft([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),m.setIndex([0,1,2,0,2,3]),m.instanceCount=b;for(let[O,U]of[["a",0],["b",4],["c",8]])m.setAttribute(O,new yo(S,4,U));let x="float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}",C=new me({uniforms:{rel:{value:0}},depthTest:!1,depthWrite:!1,side:Be,transparent:!0,blending:Ti,blendSrc:vr,blendDst:_i,vertexShader:`attribute vec4 a,b,c;varying vec2 p;varying vec4 B,C;varying vec2 S;void main(){p=position.xy;B=b;C=c;S=a.zw;vec2 q=p*a.zw,o=vec2(cos(b.x),sin(b.x));gl_Position=vec4((a.xy+vec2(q.x*o.x-q.y*o.y,q.x*o.y+q.y*o.x))/${ni.toFixed(1)}*2.-1.,0.,1.);}`,fragmentShader:x+`varying vec2 p;varying vec4 B,C;varying vec2 S;uniform float rel;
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
        gl_FragColor=vec4(rel>.5?vec3(h):sqrt(col),al*B.z);}`}),T=new En,M=new Ot(m,C),A=new Rn(-1,1,1,-1,0,1);M.frustumCulled=!1,T.add(M);let _=()=>new Ne(t,t,{depthBuffer:!1}),y=_(),R=_(),N=new ce,X=i.getClearAlpha();i.getClearColor(N),i.setClearColor(new ce(...L1.map(Math.sqrt)),1),i.setRenderTarget(y),i.clear(),i.render(T,A),C.uniforms.rel.value=1,i.setClearColor(new ce(.4,.4,.4),1),i.setRenderTarget(R),i.clear(),i.render(T,A);let F=new Ne(t,t,{depthBuffer:!1,generateMipmaps:!0,minFilter:Xe,magFilter:Ue,wrapS:jn,wrapT:jn,anisotropy:12}),H=new Ot(new Fe(2,2),new me({uniforms:{A:{value:y.texture},B:{value:R.texture}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:x+"varying vec2 u;uniform sampler2D A,B;void main(){vec2 g=floor(gl_FragCoord.xy);float n=h2(g),k=h2(g+71.);gl_FragColor=vec4(texture2D(A,u).rgb*(.86+.28*n),texture2D(B,u).r+.05*(k-.5));}"})),z=new En;return H.frustumCulled=!1,z.add(H),i.setRenderTarget(F),i.render(z,A),i.setRenderTarget(null),i.setClearColor(N,X),y.dispose(),R.dispose(),m.dispose(),C.dispose(),F.texture}var{sin:xe,cos:We,PI:je,hypot:Ri,max:Ud,min:Kh,exp:ic,atan2:nc,sqrt:jh,abs:N1,floor:Xb}=Math,ke=(i,t,e)=>i+(t-i)*e,F1=_n.smoothstep;function O1(i){let t=new Fe(20,15,260,220);t.rotateX(-je/2),t.translate(0,0,-5.4);let e=t.attributes.position,n=new Float32Array(e.count),s=new B,r=Le.b.clone().sub(Le.a),o=r.lengthSq();for(let c=0;c<e.count;c++){let l=e.getX(c),u=e.getZ(c),h=se(l,u);e.setY(c,h),s.set(l,h,u).sub(Le.a);let f=_n.clamp(s.dot(r)/o,0,1),p=s.addScaledVector(r,-f).length(),g=1-.72*ic(-(((p-.06)/.19)**2));for(let[v,m,d]of Ys)g*=1-.7*ic(-((Ud(0,Ri(l-v,u-m)-d*.82)/(.3*d))**2));n[c]=g}t.setAttribute("ao",new Ce(n,1)),t.computeVertexNormals();let a=new Ot(t,Xt({uniforms:{tLit:{value:Dd(i)}},vd:"attribute float ao;",v:"vX.x=ao;",fd:Se+"uniform sampler2D tLit;",f:`
      vec2 q=vW.xz;float dist=length(cameraPosition-vW);
      float big=texture2D(tNoise,q*.21).r,mid=texture2D(tNoise,q*.83).g,small=texture2D(tNoise,q*3.1).b;
      // Two copies of the painted bottom, turned against each other, so that no pattern repeats.
      vec2 a=q/${ni.toFixed(1)},b=vec2(q.x*.819-q.y*.574,q.x*.574+q.y*.819)/${ni.toFixed(1)}*1.13+.37;
      float mx=smoothstep(.44,.56,big*.7+small*.3);vec4 la=texture2D(tLit,a),lb=texture2D(tLit,b),l=mix(la,lb,mx);
      float e=.0016+.0009*dist;vec2 A=vec2(e,0.)/${ni.toFixed(1)},B=A.yx;
      float hx=mix(texture2D(tLit,a+A).a,texture2D(tLit,b+vec2(A.x*.819,A.x*.574)*1.13).a,mx),hz=mix(texture2D(tLit,a+B).a,texture2D(tLit,b+vec2(-A.x*.574,A.x*.819)*1.13).a,mx);
      vec3 mud=l.rgb*l.rgb*mix(.72,1.22,smoothstep(.32,.68,mid*.55+big*.45));
      mud=mix(mud,vec3(.040,.041,.017)*(.6+l.a),smoothstep(.54,.72,big*.6+small*.4)*.45); // thin green film
      float rough=.0042;
      if(uNest.z>.01){vec2 o=q-uNest.xy;float rr=length(o)+.035*(mid-.5)+.02*(small-.5),in1=smoothstep(.31,.24,rr)*uNest.z,rim=smoothstep(.06,.0,abs(rr-.33))*uNest.z;
        float peb=texture2D(tNoise,q*7.3).r,gr=fbm(vec3(q*58.,3.));vec3 sand=mix(vec3(.105,.082,.050),vec3(.215,.175,.112),smoothstep(.35,.65,peb*.5+gr*.5));sand=mix(sand,vec3(.055,.043,.028),smoothstep(.56,.68,gr)*.75);
        vec2 eg=q*230.;float egg=smoothstep(.36,.20,length(fract(eg)-.5))*step(hash(floor(eg)+2.),.62*smoothstep(.17,.04,rr));sand=mix(sand,vec3(.36,.28,.12),egg*.7);
        mud=mix(mud,sand,in1);mud*=1.-.25*rim;rough*=1.-.7*in1;N=bump(N,vW,.018*gr*in1,.5);}
      N=normalize(N+vec3(l.a-hx,0.,l.a-hz)*rough/e*exp(-dist*.10));
      alb=mud;gl=.02;ao=vX.x*under(vW)*mix(.62,1.08,smoothstep(.22,.62,l.a));`}));return Pn(a,0,1)}function Nd(i){let t=new gs,e=[];if(i===0)for(let c=0;c<=28;c++){let l=c/28,u=(.17+.1*xe(l*je*9+1))*xe(je*l**.8)+.008;e.push([u,l-.5])}else if(i===2)for(let c=0;c<=20;c++){let l=c/20,u=.3*xe(je*l**.62)*(1-.25*l)+.012*(c%2);e.push([u,l*.9-.45])}if(i===1){let c=[[0,.55],[.1,.25],[.18,.28],[.17,.17],[.5,.28],[.38,.1],[.42,.02],[.22,-.06],[.36,-.24],[.12,-.22],[.02,-.26]];c.forEach(([l,u],h)=>h?t.lineTo(l,u):t.moveTo(l,u)),t.lineTo(.012,-.5),[...c].reverse().forEach(([l,u])=>t.lineTo(-l,u))}else t.moveTo(e[0][0],e[0][1]),e.forEach(([c,l])=>t.lineTo(c,l)),t.lineTo(.008,.64),[...e].reverse().forEach(([c,l])=>t.lineTo(-c,l));let n=new Fs(t);n.rotateX(-je/2);let s=n.toNonIndexed(),r=[],o=s.attributes.position.array;for(let c=0;c<o.length;c+=9){let l=[0,3,6].map(h=>[o[c+h],0,o[c+h+2]]),u=[0,1,2].map(h=>l[h].map((f,p)=>(f+l[(h+1)%3][p])/2));for(let h of[[l[0],u[0],u[2]],[u[0],l[1],u[1]],[u[2],u[1],l[2]],[u[0],u[1],u[2]]])h.forEach(f=>r.push(...f))}for(let c=0;c<r.length;c+=3)r[c+1]=.5*r[c]**2+.22*r[c+2]**2+.03*xe(r[c+2]*14+i);let a=new he;return a.setAttribute("position",new Ce(new Float32Array(r),3)),a.setAttribute("uv",new Ce(new Float32Array(r.length/3*2),2)),a.computeVertexNormals(),a}function z1(i){let t=new le,e=Xt({fd:Se,vd:"attribute vec3 tint;attribute float ls;varying vec3 vT;",v:"vT=tint;if(ls>uLitter||uNest.z>.5&&distance(M[3].xz,uNest.xy)<.33)P=M[3].xyz;float fresh=smoothstep(.35,.9,uLitter)*step(.30,ls);vT=mix(vT,vT.x*mix(vec3(1.25,.50,.10),vec3(1.35,.95,.14),fract(ls*17.)),fresh*.75);",f:`
    float vein=smoothstep(.02,.0,abs(vL.x))+.55*smoothstep(.12,.0,abs(fract((abs(vL.x)*.8+vL.z)*8.)-.5)*.9);
    float rot=fbm(vec3(vL.xz*9.,vT.x*40.));
    alb=vT*mix(.55,1.2,rot);alb=mix(alb,vec3(.10,.075,.04),smoothstep(.45,.75,texture2D(tNoise,vW.xz*2.3).g)*.55);alb*=1.-.25*vein;
    tr=alb*.25;gl=.08;ao=under(vW)*mix(.55,1.,smoothstep(-.02,.07,vL.y));`});e.fragmentShader=e.fragmentShader.replace(Se,"varying vec3 vT;"+Se);for(let n=0;n<3;n++){let s=[],r=[],o=[];for(let c=0;c<230;c++){o.push(c<95?0:(c-95)/135*.78+.21);let l=-.9-5*i()**1.3,u=(i()-.5)*(3-l*1.6),h=se(u,l),f=.075+.06*i(),p=.05,g=(se(u+p,l)-se(u-p,l))/(2*p),v=(se(u,l+p)-se(u,l-p))/(2*p),m=i()*6.28;s.push({p:[u,h+.003+.006*i(),l],s:f,r:[v*.8*We(m)+(i()-.5)*.5,m,(i()-.5)*.5]});let d=i(),b=.45+.6*i();r.push(ke(.13,.21,d)*b,ke(.075,.112,d)*b,ke(.034,.042,d)*b)}let a=Nd(n);dn(a,"tint",3,r),dn(a,"ls",1,o),t.add(di(a,e,s))}return t}function B1(i){let t=Ys.map(([e,n,s,r],o)=>{let a=new Io(1,22),c=a.attributes.position,l=new Map,u=[],h=[];for(let p=0;p<c.count;p++){let g=new B().fromBufferAttribute(c,p),v=g.toArray().map(m=>m.toFixed(4)).join();if(!l.has(v)){l.set(v,u.length/3);let m=(b,S)=>ei(g.x*b+S+g.z*b*.7,g.y*b+S*1.7-g.z*b*.6)-.5,d=1+.42*m(1.3,o*7+3)+.16*m(3.1,o+11)+.05*m(8,5);u.push(e+g.x*d*s,se(e,n)-.08*s+g.y*d*s*r,n+g.z*d*s*.9)}h.push(l.get(v))}let f=new he;return f.setAttribute("position",new Ft(u,3)),f.setAttribute("uv",new Ft(u.length/3*2,2)),f.setIndex(h),f.computeVertexNormals(),f});return Pn(new Ot(Ji(t),Xt({bulk:!0,fd:Se,f:`
    float g=fbm(vW*70.),b=fbm(vW*7.),s=fbm(vW*24.);
    alb=mix(vec3(.070,.064,.054),vec3(.165,.150,.128),smoothstep(.3,.7,g));
    float silt=smoothstep(-.05,.7,N.y+.35*(b-.5));
    alb=mix(alb,mix(vec3(.050,.042,.020),vec3(.108,.086,.048),s),silt*.92);
    N=bump(N,vW,.020*s+.006*g,.8);gl=.04;ao=mix(.38,1.,smoothstep(-.55,.45,N.y))*mix(.6,1.,s*1.4)*under(vW);`})),0,1)}function k1(i){let n=[],s=[],r=[],o=i?.4:.1;for(let c=0;c<=9;c++)for(let l=0;l<=72;l++){let u=l/72,h=o+u*(2*je-2*o),f=c/9,p=f*(i?1+.13*We(h-je)+.1*ic(-((((u<.5?u:1-u)-.06)/.07)**2)):1+.05*ic(-(((u<.5?u:1-u)/.03)**2))),g=We(h)*p*(i?1.12:1),v=xe(h)*p*(i?.88:1);if(n.push(g,.012*f*f*xe(h*5+i)+.02*f**6,v),s.push(h,f),c<9&&l<72){let m=c*73+l,d=m+72+1;r.push(m,m+1,d,m+1,d+1,d)}}let a=new he;return a.setAttribute("position",new Ft(n,3)),a.setAttribute("uv",new Ft(s,2)),a.setIndex(r),a.computeVertexNormals(),a}function V1(){let i=[],t=[],e=[],n=[],s=(o,a,c,l,u)=>{let h=i.length/3,f=9;for(let p=0;p<=f;p++)for(let g of[-1,-.5,0,.5,1]){let v=p/f,m=c*xe(je*(.05+.95*v)**.72)**.8,d=.003+a*v;i.push(d*We(o)-g*m*xe(o),l+.0012*(1-g*g)*-1+.001*v,d*xe(o)+g*m*We(o)),t.push(g,v),e.push(u,o)}for(let p=0;p<f;p++)for(let g=0;g<4;g++){let v=h+p*5+g;n.push(v,v+1,v+5,v+1,v+6,v+5)}};for(let o=0;o<8;o++)s((o+.5)*je/4,.041,.0092,-.003,2);for(let o=0;o<8;o++)s(o*je/4+.1,.052,.01,-.0045,1);for(let o=0;o<4;o++)s(o*je/2+.45,.05,.012,-.0062,0);let r=new he;return r.setAttribute("position",new Ft(i,3)),r.setAttribute("uv",new Ft(t,2)),r.setAttribute("ext",new Ft(e,2)),r.setIndex(n),r.computeVertexNormals(),r}var Br=[];function G1(i){let t=new le,e=[[-2.15,-2.35,1.35,1.25,44],[-3.7,-4.6,1.6,1.6,24],[2.95,-3.9,1.3,1.3,26],[.3,.75,2.3,.85,26],[-.75,-5.9,1.3,.8,12],[1.55,-1.15,.5,.45,4]],n=[];for(let[u,h,f,p,g]of e){let v=Array.from({length:Math.ceil(g/6)},()=>{let m=i()*6.28,d=jh(i())*.85;return[u+We(m)*d*f,h+xe(m)*d*p,.8+.4*i()]});n.push(...v);for(let m=0,d=0;m<g&&d<900;d++){let b=i()*6.28,S=jh(i()),x=u+We(b)*S*f,C=h+xe(b)*S*p,T=.068+.068*i();if(Br.some(A=>Ri(A.x-x,A.z-C)<(A.R+T)*.82)||Ri(x,C+2.5)<.75)continue;let M=v.reduce((A,_)=>Ri(_[0]-x,_[1]-C)*_[2]<Ri(A[0]-x,A[1]-C)*A[2]?_:A);Br.push({x,z:C,R:T,yaw:i()*6.28,kind:i()<.3?1:0,s:i(),young:i()<.12,bx:M[0]+(i()-.5)*.12,bz:M[1]+(i()-.5)*.12}),m++}}let s=Xt({fd:"",vd:Xs+"attribute vec4 sd;",v:`
      vec2 c=M[3].xz;vec3 w=wave(c,uTime);
      c=vec2(.012*sin(uTime*.31+sd.x*40.),.012*cos(uTime*.27+sd.y*40.));P.xz+=c;
      vec3 wp=wave(P.xz,uTime);P.y+=mix(w.x,wp.x,.7)-.0015;N=normalize(N-vec3(wp.y,0.,wp.z)*.7);vX=sd;
      float gs=smoothstep(0.,.16,uPads*1.16-sd.x);vec3 o=vec3(M[3].x+c.x,P.y,M[3].z+c.y);P=o+(P-o)*gs*mix(1.,.72,clamp(-uPadAge,0.,1.))+vec3(0.,-.55*(1.-gs),0.);`,f:`
      if(uMir>1.5){gl_FragColor=vec4(.94);return;}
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
      gl=.35;ao=.9;N=vec3(N.x,-abs(N.y),N.z);`});for(let u of[0,1]){let h=Br.filter(p=>p.kind===u),f=k1(u);dn(f,"sd",4,h.flatMap(p=>[p.s,p.s*7.13%1,u,p.young?1:0])),t.add(di(f,s,h.map(p=>({p:[p.x,0,p.z],r:[0,p.yaw,0],s:p.R})),[0,2]))}let r=[[-.95,-2.05],[-2.25,-2.95],[2.35,-3.15],[-1.7,-1.8],[-3.2,-4.3],[-.5,-5.4]].map(([u,h],f)=>{for(let p=0;;p++){let g=u+We(p*2.4)*.011*p,v=h+xe(p*2.4)*.011*p;if(p>300||Br.every(m=>Ri(m.x-g,m.z-v)>m.R+.05)){let m=n.reduce((d,b)=>Ri(b[0]-g,b[1]-v)<Ri(d[0]-g,d[1]-v)?b:d);return{x:g,z:v,R:.85+.25*i(),yaw:i()*6.28,kind:0,s:.9+.02*f%.08,bx:m[0],bz:m[1]}}}});t.add(di(V1(),Xt({vd:Xs+"uniform float uBloom;attribute vec2 ext;",v:`
      float gs=smoothstep(0.,.16,uPads*1.16-.93),cl=mix(.26,1.,uBloom)*gs;vec2 c=M[3].xz;vec3 w=wave(c,uTime),o=vec3(M[3].x,w.x,M[3].z);c=vec2(.012*sin(uTime*.31+M[3].x*4.),.012*cos(uTime*.27+M[3].z*4.));o.xz+=c;
      P=o+(P-vec3(M[3].x,0.,M[3].z))*vec3(cl,1.,cl);if(gs<.01)P=vec3(0.,9.,0.);vX=vec4(ext,uBloom,0.);`,f:`if(uMir>1.5){gl_FragColor=vec4(.8);return;}
      float line=abs(fract(vUv.x*4.+.5)-.5),vein=smoothstep(.16,.02,line)*.5,t=vUv.y;
      if(vX.x<.5){alb=mix(vec3(.052,.066,.022),vec3(.090,.045,.024),smoothstep(.55,1.,abs(vUv.x)));tr=mix(vec3(.090,.115,.022),vec3(.12,.060,.020),smoothstep(.5,1.,abs(vUv.x)))*(1.-.4*vein);}
      else{alb=vec3(.42,.42,.37)*(1.-.12*vein);tr=vec3(.56,.57,.47)*mix(.62,1.,t)*(1.-.18*vein)*mix(.8,1.,step(1.5,vX.x));}
      gl=.2;ao=.95;N=vec3(N.x,-abs(N.y),N.z);`}),r.map(u=>({p:[u.x,0,u.z],r:[0,u.yaw,0],s:u.R})),[0,2]));let o=new Mo(1,1,1,7,26,!0);o.translate(0,.5,0);let a=[],c=[],l=[];for(let u of[...Br,...r])a.push(u.bx,se(u.bx,u.bz)-.02,u.bz),c.push(u.x,-.004,u.z),l.push(u.s,.0021+.0013*u.s+u.kind*.0012,u.s*3.7%1,u.kind);return dn(o,"sa",3,a),dn(o,"sb",3,c),dn(o,"sd",4,l),t.add(di(o,Xt({vd:"attribute vec3 sa,sb;attribute vec4 sd;uniform float uPx;varying float vA;",fd:"varying float vA;",v:`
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
      alb=mix(alb,vec3(.070,.056,.032),smoothstep(.38,.66,gg)*smoothstep(1.,.15,vX.y));tr=alb*.35;gl=.22;cov=vA;`}),[...Br,...r].map(()=>({p:[0,0,0]})))),t}function H1(i,t,e){let n=[],s=[],r=[],o=[],a=[],c=new B(0,1,0),l=(f=1)=>(i()-.5)*2*f,u=(f,p)=>{let{n:g,L:v,W:m,id:d}=p,b=f.clone(),S=n.length/3,x=p.across||[-1,0,1],C=i(),T=p.hd;for(let M=0;M<=g;M++){let A=M/g,_=p.el-p.arch*A**(p.pow||1.3),y=new B(We(T),0,xe(T)),R=y.clone().multiplyScalar(We(_)).addScaledVector(c,xe(_)),N=new B(-xe(T),0,We(T)),X=(p.twist||0)*A,F=R.clone().cross(N).negate();N.multiplyScalar(We(X)).addScaledVector(F,xe(X)),F.crossVectors(N,R);let H=m*p.shape(A);for(let z of x){let O=N.clone().multiplyScalar(z*H).addScaledVector(F,N1(z)*H*(p.fold||0)+(p.wavy||0)*m*z*z*xe(A*v*190+z*2+C*9));n.push(b.x+O.x,b.y+O.y,b.z+O.z),o.push(O.x,O.y,O.z,H),s.push(z,A),r.push(p.y,d,p.age,C)}if(b.addScaledVector(R,v/g),T+=(p.curl||0)/g,M<g)for(let z=0;z<x.length-1;z++){let O=S+M*x.length+z,U=O+x.length;a.push(O,U,O+1,O+1,U,U+1)}}};if(e===0){let f=i()*9,p=v=>new B(.05*t*xe(v/t*3+f)-.05*t*xe(f),v,.05*t*We(v/t*2.6+f)-.05*t*We(f)),g=i()*6.28;for(let v=.09*t+.03;v<t;v+=ke(.05,.026,v/t)*ke(.8,1.25,i())){g+=je+l(.75);let m=v/t,d=F1(m,.86,1),b=(.055+.08*xe(je*Kh(1,.12+.86*m))**.8)*ke(.8,1.15,i())*(1-.35*d);u(p(v),{hd:g,el:ke(.55,1.25,d)+l(.25),arch:ke(1.7,.8,d)*ke(.7,1.25,i()),pow:1.2,L:b,W:b*ke(.135,.19,i()),n:11,id:0,y:m,age:_n.clamp(1-m*1.25+l(.3),0,1),across:[-1,-.55,0,.55,1],fold:ke(.25,.8,i()),wavy:.13,curl:l(.5),twist:l(.5),shape:S=>S<.07?.1:xe(je*((S-.07)/.93)**.82)**.78+.02})}for(let v=0;v<20;v++)for(let m of[0,je/2]){let d=p(t*v/20),b=p(t*(v+1)/20).sub(d);if(u(d,{hd:nc(b.z,b.x),el:nc(b.y,Ri(b.x,b.z)),arch:0,twist:0,L:b.length(),W:ke(.0021,.0012,v/20),n:1,id:2,y:v/20,age:.5,shape:()=>1}),m)break}}else if(e===1)for(let f=0;f<11;f++){let p=i()*6.28,g=t*ke(.38,1.05,i());u(new B(.014*We(p),0,.014*xe(p)),{hd:p+l(.5),el:1.5-.35*i(),arch:ke(.15,2,i()**1.6),pow:1.9,L:g,W:ke(.0021,.0036,i()),n:18,id:1,y:.5,age:i()**2,fold:.12,twist:l(1.6),curl:l(1.1),shape:v=>(1-v**6*.9)*(.75+.25*Kh(1,v*8))})}else if(e===3)for(let f=0;f<15;f++){let p=f/15*6.28+l(.2),g=t*ke(.6,1.1,i());u(new B(.004*We(p),0,.004*xe(p)),{hd:p,el:ke(.5,1.25,i()),arch:ke(.5,1.3,i()),L:g,W:.0026,n:7,id:1,y:.5,age:.25+.6*i(),fold:.3,shape:v=>1-v**1.6*.95})}else{let f=p=>new B(t*(p-.5),.05*xe(p*5),.07*xe(p*6.5));for(let p=0;p<84;p++){let g=p/84,v=f(g),m=(.02*xe(je*Kh(1,.1+g*.9))**.5+.004)*ke(.8,1.2,i());for(let d=0;d<7;d++){let b=je/2*(d%2?1:-1)+l(.9),S=l(1.4),x={hd:b,el:S,arch:.5*i(),L:m,W:32e-5,n:3,id:3,y:g,age:i(),curl:l(.8),shape:T=>1-.6*T};u(v,x);let C=v.clone().add(new B(We(b)*We(S),xe(S),xe(b)*We(S)).multiplyScalar(m*.45));u(C,{...x,hd:b+.7,L:m*.6,n:2}),u(C,{...x,el:S+.7,L:m*.55,n:2}),i()<.18&&u(C,{hd:i()*6.28,el:-1.2,arch:0,L:.0026,W:.001,n:3,id:4,y:g,age:i(),shape:T=>xe(je*(.1+.85*T))})}}for(let p=0;p<28;p++){let g=f(p/28),v=f((p+1)/28).sub(g);u(g,{hd:nc(v.z,v.x),el:nc(v.y,Ri(v.x,v.z)),arch:0,L:v.length(),W:.001,n:1,id:2,y:p/28,age:.3,shape:()=>1})}}let h=new he;return h.setAttribute("position",new Ft(n,3)),h.setAttribute("uv",new Ft(s,2)),h.setAttribute("ext",new Ft(r,4)),h.setAttribute("off",new Ft(o,4)),h.setIndex(a),h.computeVertexNormals(),h}function W1(i){let t=new le,e=Xt({vd:"attribute vec4 ext,sd;attribute vec4 off;uniform float uPx;varying vec2 vA;",v:`
      // Threads thinner than a pixel are drawn one pixel wide and fainter, so that they do not break up into dots.
      vec3 O=mat3(M)*off.xyz;float wd=max(1e-6,off.w*length(M[0].xyz)),need=uPx*.70*distance(P,cameraPosition),k=ext.y<.5?1.:max(1.,need/wd);P+=O*(k-1.);vA=vec2(ext.y<.5?1.:clamp(wd/need*1.7,.16,1.),ext.z);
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
      else if(kd<3.5){alb=mix(vec3(.052,.058,.020),vec3(.060,.040,.018),age);tr=alb*1.1;}
      else{alb=vec3(.060,.052,.026);tr=vec3(.075,.050,.020);}
      cov=vA.x;ao=mix(.55,1.,smoothstep(0.,.35,vX.y))*mix(.8,1.,.5+.5*up);`}),n=(r,o,a,c=1)=>{for(let l=0;l<c;l++){let u=a.filter((f,p)=>p%c===l);if(!u.length)continue;let h=H1(i,o*ke(.9,1.1,i()),r);dn(h,"sd",4,u.flatMap(()=>[i(),i(),r===3?2:i(),r===2?1:0])),t.add(di(h,e,u))}},s=(r,o,a,c,l=0)=>Array.from({length:c},()=>{let u=i()*6.28,h=jh(i())*a,f=r+We(u)*h,p=o+xe(u)*h;return{p:[f,se(f,p)-.01+l,p],r:[0,i()*6.28,0],s:.75+.45*i()}});n(0,1.15,[...s(-1.75,-2.25,.46,8),...s(2.5,-4.1,.7,6)],4),n(0,.8,[...s(-1.3,-1.85,.26,4),...s(-2.7,-2.9,.6,9),...s(1.9,-3.7,.5,6),...s(-.2,-5.6,.9,7)],4),n(0,.5,[...s(1.62,-1.52,.16,3),...s(-1,-2.6,.3,5)],2),n(1,.75,[...s(.35,-3,.5,12),...s(-1.05,-3.3,.5,11),...s(1.55,-2.6,.35,9)],4),n(1,.42,[...s(-.55,-1.85,.3,7),...s(.75,-1.7,.22,5),...s(.1,-2.4,.4,7)],3),n(2,.42,[{p:[-1.12,-.16,-2.3],r:[0,.5,.06]},{p:[-1.85,-.12,-2.75],r:[.1,1.6,-.05]},{p:[2.05,-.2,-2.9],r:[0,-.4,-.1],s:1.1},{p:[-.62,-.1,-2.75],r:[0,.9,.04]},{p:[-2.6,-.24,-3.3],r:[0,.2,.1],s:1.2}],2);{let r=[];for(let o=0;o<64;o++){let a=X1(i)*1.7,c=-1.2-1.9*i();r.push({p:[a,se(a,c)-.003,c],r:[0,i()*6,0],s:ke(.7,1.25,i())})}n(3,.058,r,3)}return t}var X1=i=>(i()-.5)*2;function q1(i){let t=new Si(1,28,18),e=t.attributes.position;for(let s=0;s<e.count;s++){let r=e.getX(s),o=e.getY(s),a=e.getZ(s);e.setXYZ(s,r*.05*(1+.16*o),o*.028+.006*r,a*.0165*(1-.25*r)*(1-.35*Ud(0,o)))}t.computeVertexNormals();let n=[[-.38,-1.62],[-.28,-1.75],[.52,-2.05],[.18,-1.98],[-.78,-2.2],[.95,-2.35],[-.1,-2.7],[.42,-2.62]].map(([s,r])=>({p:[s,se(s,r)+.012,r],r:[(i()-.5)*.4,i()*6.28,.75+.3*i()],s:.8+.4*i()}));return Pn(di(t,Xt({bulk:!0,fd:Se,f:"float d=length(vL.xy*vec2(1.,1.8)-vec2(-.028,.012));float ring=sin(d*980.+5.*fbm(vL*70.)),band=fbm(vec3(d*90.,2.,1.));alb=mix(vec3(.020,.016,.010),vec3(.050,.036,.018),band)*(1.+.10*ring);alb=mix(alb,vec3(.078,.060,.036),smoothstep(.42,.72,fbm(vW*46.)+.25*N.y)*.8);N=bump(N,vW,.00022*ring,1.);gl=.25;ao=mix(.45,1.,smoothstep(-.02,.02,vL.y+vL.x*.5));"}),n),0,1)}function Y1(i){let t=new le,e=Xt({solid:!1,vd:Xs+"attribute vec4 sd;varying vec3 vT;",v:`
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
      vT=sd.z<.34?vec3(.62,.10,.02):sd.z<.62?vec3(.72,.34,.03):sd.z<.84?vec3(.74,.55,.05):vec3(.30,.17,.05);vX=sd;`,f:`if(uMir>1.5){gl_FragColor=vec4(.9);return;}
      float vein=smoothstep(.02,.0,abs(vL.x))+.55*smoothstep(.12,.0,abs(fract((abs(vL.x)*.8+vL.z)*8.)-.5)*.9),sp=fbm(vec3(vL.xz*11.,vX.y*40.));
      alb=vT*.30*mix(.6,1.1,sp);tr=vT*(1.-.5*vein)*mix(.55,1.1,sp);tr=mix(tr,vec3(.10,.05,.015),smoothstep(.60,.72,sp)*.8);gl=.2;`});e.fragmentShader=e.fragmentShader.replace("void main(){","varying vec3 vT;void main(){");for(let n=0;n<3;n++){let s=[],r=[];for(let c=0;c<40;c++){let l=c>33;s.push({p:l?[(i()-.5)*2.6,0,-1.2-1.6*i()]:[(i()-.5)*14,0,.4-6.4*i()],r:[0,i()*6.28,0],s:.07+.055*i()}),r.push(l?.3+.1*i():i()*.98+.01,i(),i(),l?1:0)}let o=Nd(n);dn(o,"sd",4,r);let a=di(o,e,s,[0,1,2]);a.frustumCulled=!1,t.add(a)}return t}function Fd(i){let t=Zi(20260724),e=new le;return e.add(O1(i),z1(t),Ld(t),B1(t),G1(t),W1(t),q1(t),Y1(t)),e}var Qh=new Rn(-1,1,1,-1,0,1),Od=new he;Od.setAttribute("position",new Ft([-1,-1,0,3,-1,0,-1,3,0],3));var sc=(i,t)=>{let e=new En,n=new Ot(Od,new me({uniforms:i,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;
`+t}));return n.frustumCulled=!1,e.add(n),e.mat=n.material,e},$s=(i={})=>new Ne(4,4,{type:ti,depthBuffer:!1,minFilter:Ue,magFilter:Ue,...i}),rc=class{constructor(t,e){this.gl=t,this.cam=e,this.main=$s({depthBuffer:!0,samples:4,generateMipmaps:!0,minFilter:Xe}),this.main.depthTexture=new Us(4,4,Ai),this.ray=$s(),this.ray2=$s(),this.q=$s(),this.q2=$s(),this.e=$s(),this.e2=$s();let n=e.near.toFixed(3),s=e.far.toFixed(1),r=`float lin(float d){float z=d*2.-1.;return 2.*${n}*${s}/(${s}+${n}-z*(${s}-${n}));}`;this.shafts=sc({...At,tD:{value:this.main.depthTexture},uInv:{value:new ve},uF:{value:0}},sn+r+`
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
      }`),this.blur=sc({t:{value:null},s:{value:new Ct},k:{value:0}},`uniform sampler2D t;uniform vec2 s;uniform float k;
      void main(){vec4 c=vec4(0.);float w=0.,d0=texture2D(t,u).a;for(int i=-5;i<=5;i++){float f=float(i);vec4 x=texture2D(t,u+s*f);float g=exp(-f*f*.09)*mix(1.,exp(-abs(x.a-d0)*1.6),k);c+=x*g;w+=g;}gl_FragColor=vec4(c.rgb/w,k>.5?d0:1.);}`),this.copy=sc({t:{value:this.main.texture},l:{value:2}},"uniform sampler2D t;uniform float l;void main(){gl_FragColor=vec4(min(textureLod(t,u,l).rgb,vec3(14.)),1.);}"),this.final=sc({t:{value:this.main.texture},tD:{value:this.main.depthTexture},tR:{value:this.ray.texture},tQ:{value:this.q.texture},tE:{value:this.e.texture},px:{value:new Ct},exposure:{value:1},time:At.uTime,focusD:{value:1.6},night:{value:0}},r+`
      uniform sampler2D t,tD,tR,tQ,tE;uniform vec2 px;uniform float exposure,time,focusD,night;
      vec3 curve(vec3 x){x*=.72;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
      void main(){
        float d=lin(texture2D(tD,u).r);
        // Water softens distant things. Close to the lens the focus falls off.
        float soft=smoothstep(2.0,6.,d)*2.6+smoothstep(.62,.22,d)*7.;
        vec3 c=vec3(0.);float w=0.;
        for(int i=0;i<9;i++){float a=float(i)*2.39996,r=sqrt(float(i)/9.)*soft;vec2 o=vec2(cos(a),sin(a))*r*px;
          float dd=lin(texture2D(tD,u+o).r);float k=i==0?1.:smoothstep(-.35,.0,dd-d+.12);c+=textureLod(t,u+o,min(soft*.28,2.)).rgb*k;w+=k;}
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
        float l=dot(c,vec3(.3,.6,.1));c=mix(vec3(l),c,mix(mix(.80,.92,smoothstep(.0,.45,l)),.55,night));
        c=curve(c);
        c=mix(c,c*c*(3.-2.*c),.58);
        c=pow(c,vec3(1./2.2));
        float g=fract(sin(dot(gl_FragCoord.xy+fract(time)*61.,vec2(12.9898,78.233)))*43758.5453);
        c+=(g-.5)*.020*(1.-.5*min(l,1.));
        gl_FragColor=vec4(c,1.);
      }`),this.f=0}size(t,e){this.w=t,this.h=e,this.main.setSize(t,e);let n=(s,r,o)=>{for(let a of[s,r])a.setSize(Math.max(2,Math.ceil(t/o)),Math.max(2,Math.ceil(e/o)))};n(this.ray,this.ray2,3),n(this.q,this.q2,4),n(this.e,this.e2,16),this.final.mat.uniforms.px.value.set(1/t*e/900,1/e*e/900)}go(t,e){this.gl.setRenderTarget(e),this.gl.render(t,Qh)}soften(t,e,n,s=1){let r=this.blur.mat.uniforms;r.k.value=n,r.t.value=t.texture,r.s.value.set(s/t.width,0),this.go(this.blur,e),r.t.value=e.texture,r.s.value.set(0,s/t.height),this.go(this.blur,t)}finish(t=null){let e=this.cam,n=this.shafts.mat.uniforms;n.uInv.value.multiplyMatrices(e.matrixWorld,e.projectionMatrixInverse),n.uF.value=this.f++%8,Qh.position.copy(e.position),Qh.updateMatrixWorld(),this.go(this.shafts,this.ray),this.soften(this.ray,this.ray2,1),this.copy.mat.uniforms.t.value=this.main.texture,this.copy.mat.uniforms.l.value=2,this.go(this.copy,this.q),this.soften(this.q,this.q2,0),this.copy.mat.uniforms.t.value=this.q.texture,this.copy.mat.uniforms.l.value=0,this.go(this.copy,this.e),this.soften(this.e,this.e2,0,1.2),this.go(this.final,t)}};function zd(i=6500){let t=new Hi;t.setAttribute("position",new Ft([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]);let e=3,n=()=>(e=e*16807%2147483647)/2147483647;t.setAttribute("sd",new Cn(Float32Array.from({length:i*4},n),4)),t.instanceCount=i;let s=new Ot(t,new me({uniforms:At,transparent:!0,depthWrite:!1,blending:Ti,blendSrc:Xi,blendDst:_i,vertexShader:sn+`attribute vec4 sd;varying vec2 q;varying vec4 c;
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
      }`,fragmentShader:"varying vec2 q;varying vec4 c;void main(){float r=dot(q,q);float a=exp(-r*3.6)*(1.-smoothstep(.7,1.,r));gl_FragColor=c*a;}"}));return s.frustumCulled=!1,s.renderOrder=20,s}var{sin:oc,cos:tu,PI:ac,abs:Pi,sign:Bd,max:Ii,min:Js,pow:Mn,sqrt:lc}=Math,ji=i=>i.trim().split(/\s+/).map(t=>t.split(":").map(Number)),Z1={bass:{top:ji("0:0 .03:.022 .07:.041 .12:.060 .18:.083 .25:.106 .32:.122 .4:.128 .5:.121 .6:.099 .7:.069 .78:.052 .83:.049 .88:.054"),bot:ji("0:-.022 .03:-.054 .07:-.074 .12:-.089 .18:-.103 .25:-.115 .35:-.126 .45:-.121 .55:-.104 .65:-.078 .75:-.054 .81:-.047 .88:-.052"),wid:ji("0:.020 .03:.040 .07:.053 .12:.062 .18:.071 .25:.077 .35:.076 .5:.064 .6:.049 .7:.032 .8:.017 .88:.0025"),eye:[.098,.021,.0155],mouth:[.132,-.046,-.006],op:.272,fins:[["d1",.33,.52,[.03,.054,.058,.054,.046,.034,.022],10],["d2",.525,.715,[.056,.083,.086,.078,.06,.036],0],["an",.585,.715,[.036,.066,.074,.066,.04],0]],tail:[.845,.118,.022,.05],pel:[.305,-.112,.024,.1,.046],pec:[.292,-.018,.062,.112,.062]},wperch:{top:ji("0:0 .03:.021 .08:.047 .14:.078 .2:.109 .27:.137 .34:.149 .42:.145 .52:.121 .62:.091 .7:.063 .76:.049 .81:.046 .87:.052"),bot:ji("0:-.014 .03:-.034 .08:-.058 .14:-.080 .2:-.098 .28:-.115 .36:-.122 .46:-.118 .55:-.100 .63:-.075 .7:-.055 .76:-.046 .81:-.044 .87:-.050"),wid:ji("0:.009 .03:.023 .08:.038 .15:.050 .25:.058 .38:.057 .5:.047 .62:.033 .72:.020 .8:.012 .87:.002"),eye:[.076,.02,.0165],mouth:[.064,-.025,-.005],op:.238,fins:[["d1",.272,.468,[.045,.092,.115,.108,.09,.062,.03],9],["d2",.478,.668,[.088,.094,.08,.062,.046,.036],0],["an",.565,.69,[.05,.088,.08,.058,.04],0]],tail:[.835,.125,.058,.03],pel:[.278,-.11,.02,.118,.04],pec:[.25,-.034,.048,.14,.046]},sunfish:{top:ji("0:0 .03:.034 .07:.068 .12:.106 .18:.147 .26:.187 .35:.205 .45:.199 .55:.167 .64:.120 .72:.075 .78:.058 .82:.058 .88:.064"),bot:ji("0:-.016 .03:-.046 .07:-.078 .12:-.110 .18:-.140 .27:-.170 .37:-.182 .48:-.172 .57:-.140 .65:-.100 .72:-.066 .78:-.054 .82:-.054 .88:-.060"),wid:ji("0:.010 .03:.027 .08:.044 .15:.056 .28:.064 .42:.057 .55:.041 .68:.024 .78:.013 .88:.002"),eye:[.096,.026,.0205],mouth:[.056,-.02,-.005],op:.262,fins:[["d1",.29,.495,[.052,.078,.086,.088,.086,.084,.084],10],["d2",.497,.685,[.092,.118,.126,.112,.078,.044],0],["an",.545,.69,[.066,.104,.116,.1,.056],0]],tail:[.845,.124,.028,.05],pel:[.312,-.172,.022,.146,.048],pec:[.288,-.036,.058,.2,.056]}};function eu(i){let t=i.length,e=[],n=[];for(let s=0;s<t-1;s++)e.push((i[s+1][1]-i[s][1])/(i[s+1][0]-i[s][0]));for(let s=0;s<t;s++)n.push(s===0?e[0]:s===t-1?e[t-2]:e[s-1]*e[s]<=0?0:2*e[s-1]*e[s]/(e[s-1]+e[s]));return s=>{if(s<=i[0][0])return i[0][1];if(s>=i[t-1][0])return i[t-1][1];let r=0;for(;s>i[r+1][0];)r++;let o=i[r+1][0]-i[r][0],a=(s-i[r][0])/o,c=a*a,l=c*a;return(2*l-3*c+1)*i[r][1]+(l-2*c+a)*o*n[r]+(3*c-2*l)*i[r+1][1]+(l-c)*o*n[r+1]}}var $1=(i,t)=>{let e=Ii(0,Js(1,t))*(i.length-1),n=Js(i.length-2,e|0);return i[n]+(i[n+1]-i[n])*(e-n)},kr=.4;function kd(i,t=1){let e=Z1[i],n=eu(e.top),s=eu(e.bot),r=eu(e.wid),[o,a,c]=e.mouth,l=e.top.at(-1)[0],u=Z=>c+(a-c)*Mn(Js(1,Z/o),1.15),h=()=>({p:[],n:[],uv:[],d:[],h:[],i:[]}),f=(Z,J,rt,I,ut,G,$,it,yt,dt=0,Bt=0,ee=0)=>{Z.p.push(kr-J,rt,I),Z.uv.push(ut,G),Z.d.push($,J,it,yt),Z.h.push(kr-dt,Bt,ee)},p=h(),g=h(),v=Ii(16,Math.round(40*t)),m=(Z,J,rt,I,ut,G,$,it=0)=>{for(let yt=0;yt<v;yt++){let dt=yt/v*2*ac,Bt=tu(dt),ee=oc(dt),D=.92,re=Bt>0?$+(rt-$)*Mn(Bt,D):$-($-I)*Mn(-Bt,D),Wt=ut*Bd(ee)*Mn(Pi(ee),D),Vt=re;it&&Bt*it>0&&(Vt=$+(re-$)*.25-it*.55*(rt-I)*(1-(Wt/ut)**2)*Pi(Bt)),f(Z,J,Vt,Wt,J,1-Pi(dt/ac-1),it&&Bt*it>.25?3:G,0,0,o,a,0)}},d=(Z,J,rt)=>{for(let I=0;I<rt-1;I++)for(let ut=0;ut<v;ut++){let G=J+I*v+ut,$=J+I*v+(ut+1)%v;Z.i.push(G,G+v,$,$,G+v,$+v)}},b=Math.round(104*t),S=[];for(let Z=0;Z<=b;Z++){let J=Z/b;S.push(l*(J*.55+.45*J*J))}S[0]=5e-4;let x=0;for(let Z of S){let J=Ii(0,Js(1,(Z-o)/.02)),rt=Z<o,I=n(Z),ut=s(Z),G=rt?u(Z)-.002:u(o)+(ut-u(o))*lc(J),$=lc(Js(1,Z/.018+.02)),it=r(Z)*1*(.35+.65*$),yt=rt?G+(I-G)*.22:(I+G)/2*(.35+.65*J)+(G+(I-G)*.22)*.65*(1-J),dt=1+.045*Ii(0,1-Pi((Z-e.op+.035)/.06));m(p,Z,rt?G+(I-G)*(.55+.45*$):I,G,it*dt,0,yt)}d(p,x,S.length),p.p.push(kr+6e-4,(n(0)+c)/2,0),p.uv.push(0,.4),p.d.push(0,0,0,0),p.h.push(kr-o,a,0);{let Z=p.p.length/3-1;for(let J=0;J<v;J++)p.i.push(Z,J,(J+1)%v)}let C=Math.round(20*t),T=p.p.length/3,M=-.006;for(let Z=0;Z<=C;Z++){let J=Z/C,rt=M+(o+.035-M)*J,I=Ii(0,rt),ut=lc(Js(1,J*5+.03)),G=u(I)-.001-.01*Ii(0,J-.72),$=s(I)*(1-.04*J),it=G+($-G)*(.35+.65*ut);m(p,rt,G,it,r(Ii(.006,I))*.97*(.3+.7*ut)*(1-.12*J),1,G-(G-it)*.18,1)}d(p,T,C+1);{let Z=p.p.length/3;f(p,M-.001,c-.008,0,0,.9,1,0,0,o,a,0);for(let J=0;J<v;J++)p.i.push(Z,T+J,T+(J+1)%v)}let[A,_,y]=e.eye,R=n(A),N=A<o?u(A):s(A),X=A<o?N+(R-N)*.22:(R+N)/2,F=Mn(Ii(0,(_-X)/(R-X)),1/.92),H=r(A)*Mn(lc(Ii(0,1-F*F)),.92);for(let Z of[-1,1]){let J=p.p.length/3,rt=Math.round(20*t),I=7;for(let ut=0;ut<=I;ut++)for(let G=0;G<=rt;G++){let $=ut/I*1.45,it=G/rt*2*ac,yt=oc($)*y;f(p,A+tu(it)*yt,_+oc(it)*yt,Z*(H-y*.42+tu($)*y*.72),0,0,2,ut/I,it)}for(let ut=0;ut<I;ut++)for(let G=0;G<rt;G++){let $=J+ut*(rt+1)+G,it=$+rt+1;Z<0?p.i.push($,$+1,it,$+1,it+1,it):p.i.push($,it,$+1,$+1,it,it+1)}}let z=(Z,J,rt,I,ut)=>{let G=g.p.length/3;for(let $=0;$<=J;$++)for(let it=0;it<=rt;it++){let yt=$/J,dt=it/rt,[Bt,ee,D]=I(yt,dt),re=ut?ut(yt):[I(yt,0)[0],I(yt,0)[1],0];f(g,Bt,ee,D,yt,dt,Z,dt,yt,...re)}for(let $=0;$<J;$++)for(let it=0;it<rt;it++){let yt=G+$*(rt+1)+it,dt=yt+rt+1;g.i.push(yt,dt,yt+1,yt+1,dt,dt+1)}},O=t>.7?1:.5;for(let[Z,J,rt,I,ut]of e.fins){let G=Z==="an",$=G?s:n,it=G?-1:1,yt=G?.55:ut?.28:.55;z({d1:4,d2:5,an:7}[Z],ut?ut*6:Math.round(26*O),Math.round(8*O),(dt,Bt)=>{let ee=J+(rt-J)*dt,D=$1(I,dt);if(ut){let Wt=Pi(dt*ut-Math.round(dt*ut))*2;D*=1-.2*Mn(Wt,1.4)}else D*=Mn(Ii(0,1-Mn(Pi(dt*2-1),9)),.5)*.5+.5;let re=$(ee)-it*.01;return[ee+Bt*D*yt*(.6+.55*dt),re+it*Bt*(D+.01),0]})}{let[Z,J,rt,I]=e.tail,ut=n(Z),G=s(Z);z(6,Math.round(36*O),Math.round(12*O),($,it)=>{let yt=$*2-1,dt=(ut+G)/2+(ut-G)/2*yt*.92,Bt=1-rt*(1-Mn(Pi(yt),1.5))-I*Mn(Pi(yt),7),ee=J*Bd(yt)*Mn(Pi(yt),.92),D=Mn(it,.85);return[Z-.012+(Bt-Z+.012)*it,dt+(ee-dt)*(D*.75+.25*it*it),0]},$=>[Z,0,0])}for(let Z of[-1,1]){let[J,rt,I,ut,G]=e.pel,[$,it,yt,dt,Bt]=e.pec;z(8,Math.round(12*O),Math.round(8*O),(ee,D)=>{let re=ut*(1-.45*Mn(ee,1.6));return[J+re*D,rt+G*(.1+.55*D)*-ee*1+.002,Z*(I+.01*D)]},()=>[J,rt,Z*I]),z(9,Math.round(14*O),Math.round(9*O),(ee,D)=>{let re=dt*(1-.55*Mn(Pi(ee-.32)/.68,2)),Wt=Bt*(.24+.76*oc(Js(1,D*.78+.06)*ac*.62));return[$+re*D,it+Wt*(.5-ee),Z*(yt+.002)]},()=>[$,it,Z*(yt-.004)])}let U=Z=>{let J=new he;return J.setAttribute("position",new Ft(Z.p,3)),J.setAttribute("uv",new Ft(Z.uv,2)),J.setAttribute("aD",new Ft(Z.d,4)),J.setAttribute("aH",new Ft(Z.h,3)),J.setIndex(Z.i),J.computeVertexNormals(),J},K=new Float32Array(512*4);for(let Z=0;Z<512;Z++){let J=Z/511*l;K.set([n(J),s(J),r(J),J<o?u(J):9],Z*4)}let Q=new Mi(K,512,1,ln,Xn);return Q.needsUpdate=!0,{body:U(p),fins:U(g),prof:Q,end:l,spec:e}}var Hd={bass:0,wperch:1,sunfish:5,fry:6},J1={bass:[64,26],wperch:[48,20],sunfish:[40,24],fry:[50,20]},K1=`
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
}`;function j1(i,t,e){let n=e.spec,s=new En,r=new Rn(-1,1,1,-1,0,1),o=new me({vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:K1,depthTest:!1,uniforms:{prof:{value:e.prof},end:{value:e.end},opx:{value:n.op},pass:{value:0},sp:{value:Hd[t]},eye:{value:new B(...n.eye)},scl:{value:new Ct(...J1[t])},hinge:{value:new Ct(n.mouth[0],n.mouth[1])},tNoise:At.tNoise}});s.add(new Ot(new Fe(2,2),o));let a=t==="fry"?256:2048,c=t==="fry"?64:640;return[0,1].map(l=>{let u=new Ne(a,c,{depthBuffer:!1,generateMipmaps:!0,minFilter:Xe,magFilter:Ue,anisotropy:8});return o.uniforms.pass.value=l,i.setRenderTarget(u),i.render(s,r),i.setRenderTarget(null),u.texture})}var Vd=`
attribute vec4 aD;attribute vec3 aH;
attribute vec4 iA; // tail phase, stroke size, bend, tail lag
attribute vec4 iB; // jaw, gill, pectoral phase, fin spread
attribute vec4 iC; // seed, pectoral stroke, pectoral angle, tone
uniform float uLen,uHinge,uWaves;
varying vec3 vW,vN,vS;varying vec4 vD,vC;varying vec2 vUv;
mat3 ry(float a){float s=sin(a),c=cos(a);return mat3(c,0.,-s,0.,1.,0.,s,0.,c);}
mat3 rx(float a){float s=sin(a),c=cos(a);return mat3(1.,0.,0.,0.,c,s,0.,-s,c);}
mat3 rz(float a){float s=sin(a),c=cos(a);return mat3(c,s,0.,-s,c,0.,0.,0.,1.);}
void main(){
  vec3 p=position,n=normal;vD=aD;if(aD.x>2.5&&aD.x<3.5)vD.w=iB.x;vC=iC;vUv=uv;float part=aD.x,s=aD.y;
  if(part<1.5&&part>.5||part>2.5&&part<3.5){ // lower jaw
    vec3 q=p-aH;float a=-iB.x*.72;p=aH+rz(a)*q;n=rz(a)*n;
  }else if(part<2.5&&s<uHinge+.03){ // the skull lifts a little when the mouth opens
    vec3 h=vec3(${kr.toFixed(2)}-uHinge-.05,0.,0.);float a=iB.x*.10*smoothstep(uHinge+.03,uHinge-.02,s);p=h+rz(a)*(p-h);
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
  vW=(M*vec4(p,1.)).xyz;vN=normalize(mat3(M)*n);vS=normalize(mat3(M)*vec3(-sin(th),0.,cos(th)));
  gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);
}`,Gd=`
varying vec3 vW,vN,vS;varying vec4 vD,vC;varying vec2 vUv;uniform sampler2D tSkin,tForm;uniform float uSp,uEnd,uLen;uniform vec3 uFin,uRay;uniform float uPale;
${Se}
vec3 wet(vec3 N,vec3 V,vec3 alb,float gl,float sil,float ao,vec3 tr){
  vec3 c=lit(vW,N,V,alb,gl,0.,tr,ao);
  // Guanine plates stand upright in the skin and mirror the water at eye level.
  vec3 Q=normalize(mix(N,vS*sign(dot(vS,N)),.55));
  vec3 e=around(vW,reflect(-V,Q))*2.4+sunAt(vW)*.10*pow(max(dot(normalize(uSun+V),Q),0.),9.);
  return mix(c,e*mix(vec3(.75),alb*3.2,.55)*ao,sil);
}`;function Wd(i,t,e){let[n,s]=j1(i,t,e),r={bass:[[.13,.125,.055],[.07,.07,.028]],wperch:[[.17,.165,.125],[.08,.08,.055]],sunfish:[[.16,.135,.045],[.075,.065,.02]],fry:[[.15,.14,.075],[.08,.075,.04]]}[t],o={...At,tSkin:{value:n},tForm:{value:s},uSp:{value:Hd[t]},uEnd:{value:e.end},uLen:{value:1},uHinge:{value:e.spec.mouth[0]},uWaves:{value:t==="pickerel"?.92:t==="sunfish"?1.15:1},uFin:{value:new B(...r[0])},uRay:{value:new B(...r[1])},uPale:{value:0}},a=new me({uniforms:o,side:Be,vertexShader:sn+Vd,fragmentShader:sn+Gd+`
    void main(){
      cut(vW);vec3 N=normalize(vN),V=normalize(cameraPosition-vW);float part=vD.x;
      N=normalize(N+V*max(0.,.12-dot(N,V)));
      vec3 c;
      if(part>1.5&&part<2.5){ // eye
        float r=vD.z,a=vD.w;vec2 q=r*vec2(cos(a),sin(a));
        float pup=length((q-vec2(-.07,0.))*vec2(.93,1.));
        vec3 iris=uSp<.5||uSp>5.5?vec3(.33,.20,.045):uSp<1.5?vec3(.42,.38,.24):uSp<2.5?vec3(.40,.34,.10):uSp<3.5?vec3(.46,.36,.10):uSp<4.5?vec3(.26,.20,.10):vec3(.42,.16,.05);
        iris*=.62+.55*fbm(vec3(q*9.,2.))+.35*smoothstep(.62,.50,pup);
        vec3 k=mix(vec3(.004),iris,smoothstep(.43,.50,pup));k=mix(k,vec3(.03,.03,.018),smoothstep(.84,.95,r));
        c=lit(vW,N,V,k,.55,0.,vec3(0.),.8);
        c+=around(vW,reflect(-V,N))*(.05+.35*pow(1.-max(dot(N,V),0.),4.));
      }else if(part>2.5&&part<3.5){ // inside the mouth
        float op=smoothstep(.10,.45,vD.w);c=lit(vW,N,V,mix(vec3(.050,.046,.024),vec3(.40,.31,.235),op),.3,0.,vec3(0.),mix(.7,.42,op));
      }else{
        vec2 t=vec2(vUv.x/uEnd,vUv.y);vec4 a=texture2D(tSkin,t),f=texture2D(tForm,t);
        float near=1.-smoothstep(.6,2.6,length(cameraPosition-vW));
        N=bump(N,vW,f.r*.0034*instScale(),near);
        vec3 alb=a.rgb*a.rgb*mix(.78,1.22,vC.w);
        c=wet(N,V,alb,f.g,a.a*mix(1.,.72,f.a),f.b,vec3(0.));
      }
      gl_FragColor=vec4(fog(c,vW),1.);
    }`.replace("instScale()","uLen")}),c=new me({uniforms:o,side:Be,transparent:!0,depthWrite:!0,vertexShader:sn+Vd,fragmentShader:sn+Gd+`
    void main(){
      cut(vW);vec3 N=normalize(vN),V=normalize(cameraPosition-vW);if(dot(N,V)<0.)N=-N;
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
      vec3 c=lit(vW,N,V,alb,.35,0.,alb*(1.-.55*ray)*(1.-sk)*.95,.92);
      gl_FragColor=vec4(fog(c,vW),alpha);
    }`});return{body:a,fins:c}}var{sin:su,cos:Xd,PI:fc,hypot:Q1,max:cc,min:hc,exp:qd,abs:nM,sqrt:iM,atan2:sM,asin:rM}=Math,st=(i=0,t=0,e=0)=>new B(i,t,e),Jt=(i,t,e)=>cc(t,hc(e,i)),ht=(i,t,e)=>i+(t-i)*e,oe=_n.smoothstep,Qi=i=>i-2*fc*Math.round(i/(2*fc)),Ht=(i,t)=>1-qd(-i/t),nu=11,V=(i=1,t)=>{nu=nu*16807%2147483647;let e=nu/2147483647;return t===void 0?e*i:i+(t-i)*e},Ks=i=>i[Math.floor(V()*i.length)],iu=Le.b.clone().sub(Le.a),ty=iu.lengthSq(),Ln=st(),uc=st();function ts(i,t,e,n=.05){e.set(0,0,0);let s=se(i.x,i.z)+t-i.y;s>0&&(e.y+=s);let r=i.y+n+t*.5;r>0&&(e.y-=r);let o=Jt(Ln.copy(i).sub(Le.a).dot(iu)/ty,0,1);uc.copy(Le.a).addScaledVector(iu,o),uc.y+=.1*su(o*fc),Ln.copy(i).sub(uc);let a=Ln.length(),c=Le.r+t-a;c>0&&e.addScaledVector(Ln,c/cc(a,.01));for(let[l,u,h,f]of Ys)Ln.set(i.x-l,(i.y-se(l,u))/f,i.z-u),a=Ln.length(),c=h+t-a,c>0&&e.addScaledVector(Ln,c/cc(a,.01));return Ln.set(i.x,i.y+1.12,i.z),a=Ln.length(),c=.42+t-a,c>0&&e.addScaledVector(Ln,c/cc(a,.01)),e}var Oe=class extends Ot{constructor(t,e,n,s,r,o=1){let a=new he,c=(e+1)*(n+1),l=[],u=new Float32Array(c*2);for(let h of["position","normal"])a.setAttribute(h,new Ce(new Float32Array(c*3),3).setUsage(Ei));for(let h=0;h<=e;h++)for(let f=0;f<=n;f++)if(u.set([f/n,h/e],(h*(n+1)+f)*2),h<e&&f<n){let p=h*(n+1)+f,g=p+n+1;l.push(p,p+1,g,g,p+1,g+1)}a.setAttribute("uv",new Ce(u,2)),a.setIndex(l),super(a,r),Object.assign(this,{pts:Array.from({length:t},()=>st()),seg:e,ring:n,rad:s,flat:o,up:st(0,1,0),frustumCulled:!1}),this.curve=new ms(this.pts,!1,"centripetal")}update(){let t=this.geometry.attributes.position,e=this.geometry.attributes.normal,{seg:n,ring:s,rad:r,flat:o}=this;for(let a=0;a<=n;a++){let c=a/n;this.curve.getPoint(c,Ln);let l=this.curve.getTangent(c,uc),u=l.y*this.up.z-l.z*this.up.y,h=l.z*this.up.x-l.x*this.up.z,f=l.x*this.up.y-l.y*this.up.x,p=Q1(u,h,f)||1,g=[u/p,h/p,f/p],v=[g[1]*l.z-g[2]*l.y,g[2]*l.x-g[0]*l.z,g[0]*l.y-g[1]*l.x],m=r(c),d=a*(s+1),b=typeof o=="function"?o(c):o;for(let S=0;S<=s;S++){let x=S/s*2*fc,C=Xd(x),T=su(x);t.setXYZ(d+S,Ln.x+m*(g[0]*T*b+v[0]*C),Ln.y+m*(g[1]*T*b+v[1]*C),Ln.z+m*(g[2]*T*b+v[2]*C)),e.setXYZ(d+S,g[0]*T/b+v[0]*C,g[1]*T/b+v[1]*C,g[2]*T/b+v[2]*C)}}t.needsUpdate=e.needsUpdate=!0}},dc=class extends Ot{constructor(t=260){let e=new Hi;e.setAttribute("position",new Ft([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),e.instanceCount=t;let n=new Cn(new Float32Array(t*4),4).setUsage(Ei),s=new Cn(new Float32Array(t*2),2).setUsage(Ei);e.setAttribute("pa",n),e.setAttribute("pb",s),super(e,new me({uniforms:At,transparent:!0,depthWrite:!1,blending:Ti,blendSrc:Xi,blendDst:_i,vertexShader:sn+"attribute vec4 pa;attribute vec2 pb;varying vec2 q;varying vec3 vW;varying vec2 k;void main(){q=position.xy;k=pb;vW=pa.xyz;gl_Position=projectionMatrix*(viewMatrix*vec4(pa.xyz,1.)+vec4(position.xy*pa.w*vec2(1.,pb.x<.5?.84:1.),0.,0.));}",fragmentShader:sn+`varying vec2 q;varying vec3 vW;varying vec2 k;void main(){
        float r=length(q);if(r>1.||k.y<=0.)discard;vec3 V=normalize(cameraPosition-vW);
        if(k.x<.5){ // bubble: a bright rim that mirrors the light from above
          vec3 N=normalize(vec3(q,sqrt(1.-r*r)));vec3 w=(vec4(N,0.)*viewMatrix).xyz;
          vec3 c=around(vW,reflect(-V,w));float f=.10+.9*pow(r,3.5);c=c*f*2.2+sunAt(vW)*pow(max(dot(w,uSun),0.),40.)*1.6;
          float a=(.12+.62*pow(r,4.))*k.y*smoothstep(1.,.93,r);gl_FragColor=vec4(fog(c,vW)*a,a);
        }else{ float n=fbm(vec3(q*2.+k.x*7.,k.x*3.));float a=smoothstep(1.,.1,r+.7*(n-.5))*k.y*.5;
          vec3 c=vec3(.21,.155,.085)*(sunAt(vW)*.45+uSkyCol*down(vW.y)*.9);gl_FragColor=vec4(fog(c,vW)*a,a);}
      }`})),Object.assign(this,{a:n,b:s,n:t,k:0,frustumCulled:!1,renderOrder:12,P:Array.from({length:t},()=>({life:0}))})}add(t,e,n,s,r){let o=this.P[this.k++%this.n];Object.assign(o,{x:t.x,y:t.y,z:t.z,vx:e.x,vy:e.y,vz:e.z,size:n,life:s,age:0,kind:r,s:V()})}bubbles(t,e,n=.03,s=.004){for(let r=0;r<e;r++)this.add(st(t.x+V(-1,1)*n,t.y+V(-1,1)*n,t.z+V(-1,1)*n),st(V(-.04,.04),.1,V(-.04,.04)),s*V(.4,1.5),12,0)}silt(t,e,n=.05){for(let s=0;s<e;s++)this.add(st(t.x+V(-1,1)*n*.6,t.y+V(0,.5)*n,t.z+V(-1,1)*n*.6),st(V(-.03,.03),V(.005,.03),V(-.03,.03)),n*V(.6,1.2),V(3,6),1+V())}step(t){this.P.forEach((e,n)=>{if(e.life>0)if(e.age+=t,e.life-=t,e.kind<1){let s=hc(.34,.12+e.size*26);e.vy+=(s-e.vy)*Ht(t,.12),e.x+=(e.vx+.03*su(e.age*15+e.s*9))*t,e.z+=(e.vz+.03*Xd(e.age*13+e.s*7))*t,e.y+=e.vy*t,e.y>-.004&&(e.life=0),this.a.setXYZW(n,e.x,e.y,e.z,e.size),this.b.setXY(n,0,1)}else{let s=qd(-t*1.3);e.vx*=s,e.vy*=s,e.vz*=s,e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t,this.a.setXYZW(n,e.x,e.y,e.z,e.size*(1+e.age*.5)),this.b.setXY(n,e.kind,hc(1,e.age*5)*hc(1,e.life/2)/(1+e.age*.45))}e.life<=0&&this.b.setXY(n,0,0)}),this.a.needsUpdate=this.b.needsUpdate=!0}};var{sin:Ee,cos:_s,PI:bs,hypot:lM,max:Dn,min:Li,exp:Zd,abs:$d,sqrt:ru,atan2:lu,asin:ey}=Math,qo=new ze,pi=st(),ou=st(),mn=st(),es=class{constructor(t){Object.assign(this,{L:.3,pos:st(),yaw:0,pitch:0,roll:0,v:0,w:0,phase:V(9),amp:.1,bend:0,lag:0,jaw:0,gill:0,pecP:V(9),pecA:.6,pecW:.6,fin:.8,tone:V(),seed:V(),dir:st(1,0,0),go:0,turn:1.6,tau:.22,accel:.5,stride:.62,breath:1,nose:0,burst:0,coast:0,drift:st(),jawT:0,gillT:0,finT:.8,push:st(),alarm:0,away:st(),top:.05,hidden:!1,glide:!1,age:V(20),rowing:0},t),this.r=this.r||this.L*.16,this.home=this.pos.clone(),this.t=0,this.wait=0}heading(t=pi){return t.set(_s(this.yaw)*_s(this.pitch),Ee(this.pitch),-Ee(this.yaw)*_s(this.pitch))}toward(t){this.dir.copy(t).sub(this.pos);let e=this.dir.length();return e>1e-5&&this.dir.divideScalar(e),e}flee(t,e=1){this.alarm>.35||(this.alarm=e*V(.7,1.1),this.away.copy(this.pos).sub(t),this.away.y*=.5,this.away.x+=V(-.1,.1),this.away.normalize(),this.burst=V(.1,.22),this.lag=0)}step(t){this.age+=t,this.t+=t;let e=this.go,n=this.turn,s=this.tau,r=this.dir;this.alarm>0&&(this.alarm-=t,r=this.away,e=Dn(e,5.5*Li(2.4,ru(.2/this.L))*oe(this.alarm,0,.5)+1),n=14,s=.05,this.finT=.1),this.burst>0&&(this.burst-=t,e=Dn(e,7*Li(2.2,Dn(1,ru(.2/this.L))))),ts(this.pos,this.r,this.push,this.top);let o=this.heading(ou);mn.copy(this.pos).addScaledVector(o,this.L*(.5+this.v/this.L*.35));let a=ts(mn,this.r*1.3,st(),this.top),c=pi.copy(r).addScaledVector(a,9/Dn(this.L,.12)).addScaledVector(this.push,6/Dn(this.L,.12));c.normalize();let l=lu(-c.z,c.x),u=Jt(ey(Jt(c.y,-1,1)),-.95,.8)*Li(1,.25+this.v/this.L)+this.nose,h=Qi(l-this.yaw),f=this.v/this.L<.15,p=n*(f?.55:1),v=(Jt(h*(n>8?12:2.6),-p,p)-this.w)*Ht(t,s);this.w+=v,this.yaw+=this.w*t,this.pitch+=(u-this.pitch)*Ht(t,n>8?.08:.45),this.roll+=(Jt(-this.w*.16*Li(1.5,this.v/this.L),-.5,.5)-this.roll)*Ht(t,.25);let m=e;this.glide&&this.alarm<=0&&(this.coast-=t,this.coast<-this.on&&(this.coast=V(.4,1.3),this.on=V(.35,.9)),m*=this.coast>0?.62:1.45),this.on??(this.on=.6),m*=Dn(.35,1-$d(h)*.35);let d=m*this.L,S=d>this.v?e>4?.06:this.accel:e<.05?.55:.9,x=this.v;this.v+=(d-this.v)*Ht(t,S),this.pos.addScaledVector(this.heading(ou),this.v*t).addScaledVector(this.drift,t).addScaledVector(this.push,Li(1,t*7));let C=this.v/this.L,T=Jt((this.v-x)/t/this.L*.5,-.3,1.6),M=this.glide&&this.coast>0&&this.alarm<=0,A=C/this.stride*(1-this.rowing*.6)+.35+(this.fan||0)*1.1,_=M?.1:(this.fan||0)+Jt(.1+C*.55+T*.8,.08,1.5)*(1-this.rowing*.75);this.phase+=2*bs*Li(A,14)*t,this.amp+=(_-this.amp)*Ht(t,.1),this.bend+=(Jt(-this.w*(n>8?.16:.36),-1.15,1.15)-this.bend)*Ht(t,.06),this.lag+=(Jt(v/t*.035,-.9,.9)-this.lag)*Ht(t,.07);let y=1-oe(C,.3,1.3);this.pecP+=t*2*bs*ht(.7,1.15+this.rowing*1.1,y)*(1+.3*Ee(this.age*.7)),this.pecA+=(ht(.06,.72+this.rowing*.35,y)-this.pecA)*Ht(t,.3),this.pecW+=(ht(.1,.72,y)-this.pecW)*Ht(t,.3),this.fin+=(this.finT-this.fin)*Ht(t,.18);let R=this.age*2*bs*this.breath*(1+C*.15),N=.5+.5*Ee(R);this.jaw+=(Dn(this.jawT,.045+.06*N)-this.jaw)*Ht(t,this.jawT>.3?.022:.07),this.gill+=(Dn(this.gillT,.25*(.5+.5*Ee(R-1.3)))-this.gill)*Ht(t,.05)}write(t,e){qo.position.copy(this.pos),qo.rotation.set(this.roll,this.yaw,this.pitch,"YZX"),qo.scale.setScalar(this.hidden?0:this.L),qo.updateMatrix(),t.set(e,qo.matrix,[this.phase,this.amp,this.bend,this.lag],[this.jaw,this.gill,this.pecP,this.fin],[this.seed,this.pecA,this.pecW,this.tone])}mouth(t=st()){return this.heading(t).multiplyScalar(this.L*.4).add(this.pos)}};function Yo(i,t,e,n,s=1){i.go=0;let r=i.seed*40,o=i.age;pi.copy(e).sub(i.pos);let a=pi.length();i.drift.lerp(pi.multiplyScalar(Li(.5,.05/Dn(a,.02))).add(ou.set(Ee(o*.37+r)*.01,Ee(o*.52+r*2)*.008,_s(o*.31+r)*.01).multiplyScalar(s)),Ht(t,.8)),a>i.L*.8?(i.toward(e),i.go=.35):n!==void 0&&i.dir.set(_s(n+.22*Ee(o*.21+r)),.04*Ee(o*.3+r),-Ee(n+.22*Ee(o*.21+r)))}var au=[[-1.35,-1.02,-2.35,-.15],[.95,-1.42,-2.55,2.9],[-.55,-1.38,-2.75,.2],[2,-.72,-2.55,2.75],[-2.25,-.75,-2.9,-.2],[.35,-1.55,-2.2,3.3],[-.95,-.62,-1.75,-.35]],ny=[[.62,-1.78,-2.45,2.9],[.15,-1.72,-2.75,.3],[-.75,-1.74,-2.55,-.1],[1.35,-1.66,-2.75,2.7],[-1.45,-1.72,-2.9,.2]],Yd=i=>i.act<.4?ny:au,js=class extends es{constructor(t,e){super({L:t,pos:st(...au[e*3%7]),turn:1.5,breath:.75,tone:.35+.3*V(),r:t*.15}),this.i=e,this.spot=au[e*3%7],this.mood("hold",V(6,18)),this.hunger=V(.3,1)}mood(t,e=9){this.m=t,this.T=e,this.t=0,this.jawT=this.gillT=0,this.nose=0,this.finT=.85}settle(t){let e=Yd(t);this.spot=e[(this.i*2+1)%e.length],this.pos.set(this.spot[0],this.spot[1],this.spot[2]),this.yaw=this.spot[3],this.v=0,this.hunger=V(.1,.6)*t.act,this.mood("hold",V(6,18)/t.act)}think(t,e){this.hunger=Li(1.3,this.hunger+t/650*e.act**1.5*(1+.5*e.gloom));let n=e.bass.find(s=>s!==this&&!s.guards&&s.L>this.L*1.12&&s.pos.distanceTo(this.pos)<s.L*1.05&&s.m!=="strike");switch(n&&this.m!=="give"&&(this.away.copy(this.pos).sub(n.pos),this.mood("give",V(1.4,2.4))),this.m!=="hold"&&this.drift.multiplyScalar(Zd(-t*3)),this.m){case"hold":{Yo(this,t,mn.set(this.spot[0],this.spot[1],this.spot[2]),this.spot[3],1),this.finT=.8+.2*Ee(this.age*.4);let s=this.hunger>.55&&e.dark<.8&&e.prey(this,this.L*3.4);if(s&&V()<t*.6){this.prey=s,this.mood("stalk",8);break}if(this.t>this.T){let r=V();r<.16?this.mood("yawn",1.9):r<.3&&this.pos.z>-3?this.mood("look",V(5,9)):this.move(e)}break}case"yawn":{Yo(this,t,this.pos,void 0);let s=Ee(bs*Jt(this.t/this.T,0,1))**1.6;this.jawT=s*.95,this.gillT=s*.9,this.nose=.1*s,this.finT=.6+.4*s,this.t>this.T&&this.mood("hold",V(10,25));break}case"look":{mn.set(.1*Ee(this.seed*9),-1.12+.1*Ee(this.age*.5),-.62-this.L*.5);let s=this.toward(mn);this.go=s>.25?.55:.02,s<.25&&(this.dir.set(-this.pos.x,.02,.6-this.pos.z).normalize(),Yo(this,t,mn)),this.t>this.T&&this.move(e);break}case"move":{let s=this.toward(this.way[0]);this.go=this.pace*(.85+.15*Ee(this.age*.8)),this.finT=.45,s<this.L*.7&&(this.way.shift(),this.way.length||this.mood("hold",V(14,40)/e.act));let r=this.hunger>.8&&e.dark<.8&&e.prey(this,this.L*2.6);r&&V()<t*.8&&(this.prey=r,this.mood("stalk",7)),this.t>40&&this.mood("hold",12);break}case"stalk":{if(!this.prey||this.prey.hidden||this.t>this.T){this.hunger-=.3,this.move(e);break}let s=this.toward(this.prey.pos);this.finT=.12,this.go=s>this.L*1.5?.75:.32,this.nose=0,s<this.L*(.95+.25*this.seed)&&$d(Qi(lu(-this.dir.z,this.dir.x)-this.yaw))<.5&&this.mood("coil",.16);break}case"coil":{this.toward(this.prey.pos),this.go=0,this.finT=0,this.lag=ht(this.lag,this.seed>.5?1.2:-1.2,Ht(t,.05)),this.t>this.T&&(this.aim=this.prey.pos.clone(),this.mood("strike",.42));break}case"strike":{this.finT=0,this.t<.16&&this.aim.lerp(this.prey.pos,.3),this.toward(this.aim),this.t<.2&&(this.burst=.05);let s=this.mouth(),r=s.distanceTo(this.prey.pos);this.jawT=r<this.L*.55&&!this.bit||this.t>.1&&this.t<.24?1:0,this.gillT=this.t>.16&&this.t<.36?1:0,!this.bit&&this.prey.near&&e.scare(this.pos,this.L*2.2,this),!this.bit&&r<this.L*.24&&(this.bit=!0,V()<.45&&e.eat(this.prey,this),this.hunger=V(0,.3),s.y>-.09&&(hn(s.x,s.z,1.6),e.fx.bubbles(s,14,.05))),this.t>this.T&&(this.bit=!1,this.mood("swallow",2.2));break}case"swallow":{this.go=.25,this.dir.y*=.9;let s=this.t;this.jawT=s<1.4?.32*Dn(0,Ee(s*9)):0,this.gillT=this.jawT*1.6,this.t>this.T&&(this.hunger>.5?this.mood("hold",8):this.move(e));break}case"give":{this.dir.copy(this.away).normalize(),this.dir.y*=.3,this.go=1.3*(1-this.t/this.T)+.3,this.finT=.2,this.t>this.T&&this.move(e);break}}}move(t){let e=Yd(t).filter(r=>r!==this.spot&&!t.bass.some(o=>o!==this&&o.spot===r));this.spot=Ks(e),this.pace=V(.35,.75)*ht(.42,1,t.act);let n=st(this.spot[0],this.spot[1],this.spot[2]),s=this.pos;if(this.way=[],t.act<.4)return this.way.push(n),this.mood("move");if(V()<.5)this.way.push(st(V(-.9,.9),V(-1.3,-.8),V(-1.2,-1.9)));else if(V()<.4){let r=V()<.5?-1:1;this.way.push(st(r*V(2.6,3.4),V(-1.2,-.7),V(-1.8,-3)))}s.x*n.x<0&&this.way.push(st((s.x+n.x)/2,-1,-2-.4*V())),this.way.push(n),this.mood("move")}},pc=class extends js{constructor(t,e,n){super(t,e),this.brood=n,this.spot=null,this.pos.copy(n.at).add(st(.4,-.05,.1)),this.ph=V(6),this.side=1,this.rest=6,this.mood("guard")}get guards(){return this.family}settle(t){if(!this.family)return super.settle(t);this.pos.copy(this.brood.at).add(st(.3,.02,.08)),this.v=0,this.mood("guard")}think(t,e){if(this.fan=0,!this.family)return super.think(t,e);let n=this.family==="nest",s=this.brood.at;if(this.drift.multiplyScalar(Zd(-t*2)),this.rest-=t,this.m!=="charge"&&(this.calm=(this.calm??5)-t,this.calm<0)){let o=(c,l)=>!c.hidden&&c.pos.distanceTo(s)<l,a=e.bass.find(c=>c!==this&&o(c,.72))||e.perch.fish.find(c=>o(c,.55))||[e.sunfish,e.turtle].find(c=>o(c,.55));a&&(this.foe=a,this.mood("charge",1.3))}if(this.m==="charge"){let o=this.toward(this.foe.pos);if(this.go=4.2,this.finT=1,this.gillT=.75,this.jawT=o<this.L?.35:0,this.brood.panic=Dn(this.brood.panic,.8),o<this.L*.75){let a=this.foe;a instanceof js&&(a.away.copy(a.pos).sub(this.pos),a.mood("give",2.4)),a.flee?.(this.pos,.8),e.perch.fish.includes(a)&&e.perch.scare(this.pos,.5),this.mood("guard"),this.calm=V(7,18)}else(this.t>this.T||this.pos.distanceTo(s)>1.15)&&(this.mood("guard"),this.calm=V(7,18));return}this.rest<-V(6,30)&&(this.rest=V(5,14)),V()<t*.04&&(this.side*=-1),this.rest<0&&(this.ph+=t*.42*this.side),mn.set(s.x+.38*_s(this.ph),s.y-.05+.06*Ee(this.age*.3),s.z+.3*Ee(this.ph)),mn.y=Dn(mn.y,se(mn.x,mn.z)+this.L*.24),n&&(mn.set(s.x+.13*_s(this.ph),s.y+.06+.02*Ee(this.age*.4),s.z+.11*Ee(this.ph)),this.finT=1,this.nose=-.1,this.fan=this.rest>0?.55+.25*Ee(this.age*.6):.1);let r=mn.distanceTo(this.pos);this.finT=.95,this.rest>0&&r<.3?Yo(this,t,mn,lu(-(this.pos.z-s.z),this.pos.x-s.x)+1.1*this.side,.8):(this.toward(mn),this.go=Jt(r*2.6,.18,1.6))}},Zo=class{constructor(t,e,n){Object.assign(this,{sep:1,align:1,hold:1,speed:1.1,feed:.02,spread:.5},n),this.fish=Array.from({length:t},(s,r)=>e(r)),this.at=this.fish[0].pos.clone(),this.goal=this.at.clone(),this.t=0,this.panic=0,this.way=[]}step(t,e){if(this.off)return;this.base??(this.base=this.speed),this.speed=this.base*ht(.4,1,e.act),this.t+=t,this.panic=Dn(0,this.panic-t*.35),this.brain(t,e,this);let n=this.fish,s=this.mid??(this.mid=st()),r=st();s.set(0,0,0);let o=0;for(let a of n)!a.hidden&&a.pos.distanceTo(this.goal)<2.2&&(s.add(a.pos),o++);o||(s.copy(this.goal),o=1),s.divideScalar(o),this.at.copy(s),n.forEach((a,c)=>{if(a.hidden){if(a.out)return;if((a.gone-=t)<0){let v=Jt(this.goal.z,-3.2,-1.8),m=(this.goal.x<0?-1:1)*e.edge(v,.35);a.hidden=!1,a.pos.set(m,this.goal.y,v),a.v=0,a.busy=0,a.yaw=m>0?bs:0}return}let l=st(),u=st(),h=0,f=a.L*3.2;for(let v of n){if(v===a||v.hidden)continue;let m=a.pos.x-v.pos.x,d=a.pos.y-v.pos.y,b=a.pos.z-v.pos.z,S=ru(m*m+d*d*1.6+b*b);if(S<f){let x=a.L*1.15*this.sep*(1-.4*this.panic);if(S<x){let C=(x-S)/x/Dn(S,.01);l.x+=m*C,l.y+=d*C,l.z+=b*C}v.heading(pi),u.add(pi),h++}}let p=mn.set(Ee(a.seed*50+this.t*.11),.45*Ee(a.seed*90+this.t*.13),_s(a.seed*70+this.t*.09)).multiplyScalar(this.spread*(1-.55*this.panic)*(.5+a.seed*.5));r.copy(this.goal).add(p).sub(a.pos);let g=r.length();if(r.normalize(),a.act?.(t,e,this),a.busy>0){a.busy-=t,a.step(t);return}a.dir.copy(r).multiplyScalar(this.hold*Li(1.2,g/this.spread*.8)).addScaledVector(l,2.2),h&&a.dir.addScaledVector(u,this.align*.9/h),a.dir.y*=.3,a.heading(pi),a.dir.addScaledVector(pi,.55),a.dir.normalize(),a.go=this.speed*(1+this.panic*1.6)*Jt(.55+g/this.spread*.5,.5,1.7)*(.88+.24*a.seed),a.finT=this.panic>.3?.15:.45+.3*Ee(a.age*.3+a.seed*9),a.jawT=0,a.nose=0,V()<t*this.feed*e.act&&(a.snap=.01),a.snap&&(a.snap+=t,a.dir.y+=a.up??(a.up=V(-.5,.9)),a.go*=1.35,a.jawT=a.snap>.3&&a.snap<.4?.8:0,a.gillT=a.snap>.38&&a.snap<.5?.7:0,a.snap>.6&&(a.snap=0,a.up=void 0)),a.step(t)})}scare(t,e){if(this.off)return;let n=!1;for(let s of this.fish)!s.hidden&&s.pos.distanceTo(t)<e+s.L&&(s.flee(t),n=!0);return n&&(this.panic=1),n}},Jd=(i,t)=>function(e,n,s){s.way.length||(s.way=i().map(a=>st(...a)),s.goal.copy(s.at));let r=s.way[0],o=pi.copy(r).sub(s.goal).length();s.goal.addScaledVector(pi.normalize(),Li(o,s.speed*s.fish[0].L*(1+s.panic*1.5)*e*(s.goal.distanceTo(s.at)>.9?.3:1.05))),o<(t||.25)&&s.way.shift()},mc=class extends es{constructor(t){super({L:t,pos:st(7,-1,-3),turn:2.2,breath:1.1,rowing:1,r:t*.24,away1:V(3600,10800),m:"out"})}call(){this.m==="out"&&(this.away1=0)}think(t,e){if(this.m==="out"){if(this.pos.set(7,-1,-3),this.go=0,e.here.sunfish&&(this.away1-=t)<0){let n=this.s=V()<.5?-1:1;this.pos.set(n*e.edge(-1.8,.3),-1.1,-1.8),this.yaw=n>0?bs:0,this.way=[st(n*.85,-1.15,-1.7),st(-.2*n,-1,-1.25),st(-.55,-1.25,-1.6),st(.45,-1.35,-1.5),st(-.75,-.8,-1.6),st(-n*e.edge(-2,.5),-1,-2)],this.m="go"}return}if(this.finT=.95,this.m==="go"){let n=this.toward(this.way[0]);this.go=1,n<.1&&(this.way.shift(),this.t=0,this.way.length?(this.m="pick",this.T=V(5,11),this.at=this.pos.clone(),this.face=V(-bs,bs)):(this.m="out",this.away1=V(5400,14400)))}else{Yo(this,t,this.at,this.face,1.2);let n=this.t%3.4;n>2.6?(this.go=.5,this.jawT=n>2.95&&n<3.08?.9:0,this.gillT=n>3.05&&n<3.2?.8:0):this.jawT=this.gillT=0,this.t>this.T&&(this.m="go")}}};var{sin:Ze,cos:ns,PI:mi,max:Kd,min:$o,abs:jd,atan2:iy,asin:sy}=Math,Sn=st(),Jo=st(),gc=st(),Un=24,Yn=-.82,Vr=.44;function Qd(i){let t=Array.from({length:Un},(k,xt)=>st(ht(Yn,Vr,xt/(Un-1)),0,0)),e=Array.from({length:Un},()=>new Ct),n={uP:{value:t},uA:{value:e},uAir:{value:1},uPh:{value:new Ct}},s=`uniform vec3 uP[${Un}];uniform vec2 uA[${Un}];`,r=`
    float k=clamp((q.x-(${Yn}))/${(Vr-Yn).toFixed(3)},0.,1.)*${(Un-1).toFixed(1)};int i=int(min(k,${(Un-2).toFixed(1)}));float w=k-float(i);
    vec2 a=mix(uA[i],uA[i+1],w);vec2 c=cos(a),s=sin(a);vec3 e=vec3(-q.y*s.x,q.y*c.x,q.z);e=vec3(e.x*c.y+e.z*s.y,e.y,-e.x*s.y+e.z*c.y)+mix(uP[i],uP[i+1],w);
    vec3 m=vec3(n.x*c.x-n.y*s.x,n.x*s.x+n.y*c.x,n.z);m=vec3(m.x*c.y+m.z*s.y,m.y,-m.x*s.y+m.z*c.y);P=(M*vec4(e,1.)).xyz;N=mat3(M)*m;`,o=new le,a=new le,c=new le;a.add(c),o.add(a);let l=Se+`uniform float uAir;varying vec3 vT;
    float kk(float f,float fw){return clamp(1.5-fw*f*1.25,0.,1.);}
    // Hair height at a point of the skin (metres along and across the hair), 0.5 where a pixel holds many hairs
    float hairs(float lay,float rg,float sg,float fw){float a=vn(vec3(lay*36.,rg*190.,sg)),b=vn(vec3(lay*58.,rg*520.,sg+3.)),c=vn(vec3(lay*90.,rg*1250.,sg+9.));
      return .5+(a-.5)*.42*kk(190.,fw)+(b-.5)*.62*kk(520.,fw)+(c-.5)*.60*kk(1250.,fw);}`,u=`vec3 T1=normalize(vT+N*(.10+.30*(hair-.5))),T2=normalize(vT-N*(.12+.30*(hair-.5)));float th1=dot(T1,H1),th2=dot(T2,H1);
      vec3 S1=sunAt(vW)*max(dot(N,uSun)+.25,0.),K1=uSkyCol*down(vW.y)*skyVis(vW);float up=pow(max(N.y,0.),2.);
      float ax=dot(vT,normalize(V+vec3(0.,1.,0.))),k1=pow(1.-min(th1*th1,1.),42.),k2=pow(1.-min(th2*th2,1.),11.),k3=pow(1.-min(ax*ax,1.),9.);
      c+=vX.x*ao*(S1*(k1*.035+k2*.32*alb)+K1*up*k3*(.030+.030*uAir+.50*alb));`,h=14,f=Nn([[-.5,0,.02,.018,.034],[-.468,.002,.034,.032,.048],[-.425,.005,.06,.056,.078],[-.37,.008,.086,.08,.106],[-.3,.009,.107,.1,.128],[-.21,.008,.12,.114,.138],[-.11,.005,.122,.12,.138],[-.01,.001,.115,.119,.129],[.08,-.002,.102,.11,.116],[.15,-.003,.089,.099,.103],[.21,0,.081,.09,.096],[.26,.004,.077,.085,.092],[.3,.003,.071,.08,.085],[.335,-.002,.06,.072,.072],[.365,-.008,.048,.064,.059],[.385,-.012,.041,.057,.051],[.398,-.014,.034,.049,.044],[.405,-.016,.023,.036,.032],[.4085,-.017,.011,.019,.017],[.4095,-.0175,3e-4,3e-4,3e-4]],60,8,.94);{let k=f.attributes.position,xt=f.attributes.normal,lt=[[-.275,-.04,.105,.105,.07,.06,.021],[-.165,-.07,.11,.03,.06,.05,-.007],[.085,-.05,.095,.06,.06,.05,.01],[.165,.07,.03,.035,.05,.09,-.007],[.285,-.036,.075,.042,.042,.04,.012],[.332,.042,.042,.02,.014,.022,.005],[.343,.024,.062,.012,.01,.02,-.0045],[.374,.022,.045,.024,.018,.02,-.007],[.396,-.022,.032,.016,.018,.022,.006],[.402,-.04,0,.014,.02,.006,-.005],[.38,-.066,0,.024,.016,.03,-.005]];for(let vt=0;vt<k.count;vt++){let kt=k.getX(vt),_t=k.getY(vt),P=jd(k.getZ(vt)),w=0;for(let[W,j,ot,tt,Et,mt,Pt]of lt)w+=Pt*Math.exp(-(((kt-W)/tt)**2+((_t-j)/Et)**2+((P-ot)/mt)**2));k.setXYZ(vt,kt+xt.getX(vt)*w,_t+xt.getY(vt)*w,k.getZ(vt)+xt.getZ(vt)*w)}f.computeVertexNormals()}let p=(k,xt)=>{let lt=f.attributes.position,vt=st(),kt=9;for(let _t=0;_t<lt.count;_t++)if(lt.getZ(_t)>0){let P=(lt.getX(_t)-k)**2+(lt.getY(_t)-xt)**2;P<kt&&(kt=P,vt.set(lt.getX(_t),lt.getY(_t),lt.getZ(_t)))}return vt},g=(k,xt)=>dn(k,"sh",1,Array.from({length:xt},(lt,vt)=>1-vt/(xt-1))),v=k=>{let xt=new ve;for(let lt=0;lt<k.count;lt++)k.setMatrixAt(lt,xt);return k.frustumCulled=!1,k};g(f,h);let m=v(new Gn(f,Xt({uniforms:n,a2c:!0,side:hi,vd:s+"uniform vec2 uPh;varying vec3 vT;attribute float sh;",fd:l,v:`vec3 q=p;float len=mix(.0125,.0030,smoothstep(.19,.35,p.x))*smoothstep(-.505,-.43,p.x)*mix(1.,1.35,smoothstep(.5,.9,uv.y));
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
      N=bump(N,vW,.0012*hair+.0013*lock_,1.);gl=.08;ao=mix(.52,1.,sh);sil=(.015+.075*uAir)*(1.-.7*face)*smoothstep(.2,.9,hair*.5+lock_*.5);vec3 H1=normalize(uSun+V);`,post:u}),h));a.add(m);let d=new Ot(Nn([[-.812,0,.0012,.0012,.006],[-.8,0,.0035,.0035,.034],[-.765,0,.0055,.0055,.056],[-.7,0,.008,.0075,.066],[-.63,0,.0105,.0095,.063],[-.565,0,.014,.012,.053],[-.515,0,.018,.0155,.042],[-.47,0,.024,.021,.038]],48,8,.8),Xt({uniforms:n,vd:s,v:`vec3 q=p;${r}`,fd:Se,f:`vec2 h=vec2(vL.x*165.,vL.z*205.);h.y+=.5*mod(floor(h.x),2.);vec2 ce=fract(h)-.5;float fa=clamp(1.3-1.1*max(fwidth(h.x),fwidth(h.y)),0.,1.),sc=mix(.7,smoothstep(.54,.32,max(abs(ce.x),abs(ce.y)*1.05)),fa);
      float n=fbm(vL*38.);alb=mix(vec3(.026,.023,.021),vec3(.052,.046,.041),sc)*(.65+.7*n);alb=mix(alb,vec3(.080,.047,.026),smoothstep(-.540,-.485,vL.x+.020*fbm(vec3(vL.x*50.,vL.z*260.,vL.y*90.))));N=bump(N,vW,.0010*sc*fa+.0022*n,1.);gl=.50;`}));a.add(d);let b=.28,S=(k,xt,lt,vt)=>(k.position.set(xt-b,lt,vt),c.add(k),k),x=(k,xt,lt,vt,kt,_t,P)=>{let w=S(new Ot(new Si(.5,20,14),k),xt,lt,vt);return w.scale.set(kt,_t,P),w},C=Hr("vec3(.020,.010,.005)","r-.80"),T=Xt({fd:Se,f:"float n=fbm(vL*26.),w=vn(vL*34.);alb=vec3(.020,.017,.016)*(.7+.7*n);N=bump(N,vW,.0007*w,1.);gl=.75;"}),M=Xt({f:"alb=vec3(.003);gl=.2;"}),A=Xt({f:"alb=vec3(.10,.085,.07);gl=.4;"}),_=Xt({fd:Se,f:"float h=vn(vL*vec3(24.,9.,24.));alb=mix(vec3(.030,.020,.015),vec3(.075,.045,.026),h)*smoothstep(-.15,.5,vL.y+.35);N=bump(N,vW,.0012*h,1.);gl=.12;"});x(T,.401,.004,0,.03,.028,.036),x(T,.4075,-.008,0,.013,.024,.015);for(let k of[-1,1]){x(T,.403,0,k*.0135,.023,.022,.02),x(M,.4128,5e-4,k*.0125,.008,.007,.0085);let xt=p(.34,.0245),lt=S(Wr(.0084,C),.34,.0245,k*(xt.z-.0018));lt.rotation.y=k<0?mi-.4:.4;let vt=p(.268,.066),kt=S(new Ot(new Si(.5,22,14),_),.264,vt.y+.003,k*(vt.z+.001));kt.scale.set(.031,.037,.013),kt.rotation.set(k*.5,k*-.6,.4);for(let P=0;P<9;P++){let w=P%3,W=P/3|0,j=p(.392-.006*W,-.018-.008*w),ot=new Oe(3,8,4,Et=>ht(95e-5,3e-4,Et),A),tt=.04+.012*W;ot.pts[0].set(j.x-b,j.y,k*(j.z-.001)),ot.pts[1].set(j.x-b-tt*.35,j.y-.004-.004*w,k*(j.z+tt*.55)),ot.pts[2].set(j.x-b-tt*1.05,j.y-.01-.01*w,k*(j.z+tt*.85)),ot.update(),c.add(ot)}let _t=x(Xt({f:"alb=mix(vec3(.46,.17,.030),vec3(.60,.33,.10),smoothstep(-.4,.4,vL.y));gl=.6;"}),.3985,-.048,k*.0036,.006,.019,.0068);_t.rotation.z=-.1}let y=(k,xt,lt,vt,kt)=>{let _t=new Oe(k,xt,20,lt,null);g(_t.geometry,7);let P={uK:{value:st(vt,kt[0],kt[1])}},w=v(new Gn(_t.geometry,Xt({uniforms:{...n,...P},a2c:!0,vd:"uniform vec3 uK;varying vec3 vT;attribute float sh;",fd:l+"uniform vec3 uK;",v:"float len=uK.x*mix(1.,.25,uv.y);P=(M*vec4(p+n*len*sh,1.)).xyz;vX=vec4(sh,len,0.,0.);vT=normalize(cross(N,vec3(0.,0.,1.))+vec3(-.2,-.3,0.));",f:`float sh=vX.x,ring=vUv.x*uK.z,fw=min(fwidth(ring),.02),lay=vUv.y*uK.y+sh*vX.y*1.4,hair=hairs(lay,ring+.004*vn(vec3(lay*20.,ring*60.,1.)),2.,fw);alpha=sh<.01?1.:smoothstep(-.10,.13,(hair-.5)*1.5+.56-sh*.86);if(alpha<.04)discard;
        alb=mix(vec3(.040,.025,.016),mix(vec3(.092,.054,.030),vec3(.036,.026,.021),smoothstep(.45,.95,vUv.y)),smoothstep(.05,.85,sh))*(.80+.42*hair);N=bump(N,vW,.0010*hair,1.);gl=.10;ao=mix(.55,1.,sh);vec3 H1=normalize(uSun+V);`,post:u}),7));return o.add(w),_t},R=Xt({fd:Se,f:"float n=fbm(vW*0.+vL*vec3(150.,150.,150.)),w=sin(vL.x*900.)*clamp(1.4-fwidth(vL.x)*700.,0.,1.);alb=vec3(.030,.024,.021)*(.65+.8*n);N=bump(N,vW,.0005*n+.00016*w,1.);gl=.42;"}),N=Xt({f:"float k=abs(fract(vUv.x+.5)-.5);alb=mix(vec3(.030,.024,.021),vec3(.052,.040,.034),smoothstep(.1,.4,k));tr=vec3(.050,.026,.016)*smoothstep(.12,.4,k);gl=.35;"}),X=(k,xt,lt,vt,kt,_t,P)=>{let w=[],W=new le,j=tt=>k*(1-.13*tt*tt)*(tt<-.6?.9:1);for(let tt=0;tt<5;tt++){let Et=tt/2-1,mt=Et*xt,Pt=j(Et),It=new Oe(6,22,10,pt=>pt<.86?ht(vt,vt*.66,pt/.86)*(1+.13*Ze(pt*20)):vt*.5*(1-(pt-.86)/.14)+4e-4,null,.92);It.pts.forEach((pt,wt)=>{let Ut=wt/5*(1+kt);pt.set(ns(mt)*Pt*Ut,-lt*k*Ut*Ut+(Ut<.95?vt*.35:0),Ze(mt)*Pt*Ut)}),It.update(),w.push(It.geometry)}let ot=Nn(P.map(([tt,Et,mt,Pt,It])=>[tt*k,Et*k,mt*k,Pt*k,It*k]),20,4);return W.toes=new Ot(Ji([...w,ot]),R),W.web=new Ot(Qs(5,k*.97,xt,lt,_t),N),W.add(W.toes,W.web),o.add(W),W},F=[-1,1].map(k=>({s:k,leg:y(4,18,xt=>ht(.05,.0165,oe(xt,0,.8)),.007,[.18,.15]),foot:X(.158,.48,.12,.0098,.1,.13,[[-.1,.02,.02,.02,.03],[-.05,.02,.085,.075,.095],[.08,.02,.085,.07,.125],[.26,.01,.06,.05,.15],[.42,-.01,.03,.03,.12],[.5,-.02,.008,.008,.06]])})),H=[-1,1].map(k=>({s:k,leg:y(4,16,xt=>ht(.026,.0115,oe(xt,0,.85)),.006,[.12,.1]),foot:X(.043,.55,.62,.004,.26,.7,[[-.16,.02,.04,.04,.06],[-.08,.02,.15,.14,.19],[.12,0,.14,.12,.25],[.34,-.06,.1,.09,.22],[.44,-.1,.02,.02,.1]])})),z=new le,O=Xt({fd:Se,f:"float n=fbm(vec3(vUv.x*5.,vL.x*60.,vL.z*60.));alb=mix(vec3(.075,.062,.045),vec3(.17,.15,.115),n);float cut_=smoothstep(.030,.018,vUv.y)*step(.5,vX.x+1.);alb=mix(alb,vec3(.52,.40,.22),cut_);N=bump(N,vW,.0016*n,1.);gl=.15;"}),U=Xt({f:"alb=vec3(.060,.040,.028);gl=.2;"}),K=new Oe(6,60,12,k=>ht(.0125,.0035,k)*(k<.03?ht(.35,1,k/.03):1),O);[[0,0,0],[-.17,.01,.028],[-.35,-.004,.044],[-.53,.02,.078],[-.72,.03,.088],[-.92,.062,.12]].forEach((k,xt)=>K.pts[xt].set(...k)),K.update(),z.add(K);let Q=[];for(let k=0;k<9;k++){let xt=.3+.075*k,lt=k*2.4,vt=K.curve.getPoint(xt,st()),kt=ht(.26,.12,(xt-.3)/.7),_t=new Oe(3,14,6,w=>ht(.003,.0011,w),U),P=st(-.8,.5*Ze(lt)+.12,.5*ns(lt)).normalize();_t.pts[0].copy(vt),_t.pts[1].copy(vt).addScaledVector(P,kt*.5).add(st(-.02,.01,0)),_t.pts[2].copy(vt).addScaledVector(P,kt).add(st(-.05,.012,0)),_t.update(),z.add(_t);for(let w=0;w<5;w++){let W=new Fe(1,1,6,4),j=W.attributes.position,ot=V(.04,.062);for(let Et=0;Et<j.count;Et++){let mt=j.getX(Et)+.5,Pt=j.getY(Et)*2,It=.36*ot*Math.pow(Ze(mi*$o(1,.04+mt*.95)),.72);j.setXYZ(Et,mt*ot,.1*ot*Pt*Pt-.16*ot*mt*mt,Pt*It)}let tt=new ve().makeRotationFromEuler(new an(V(-.7,.7),mi+V(-1,1),V(-.4,.4),"YZX")).setPosition(_t.curve.getPoint(.28+.18*w,st()));W.applyMatrix4(tt),W.computeVertexNormals(),Q.push(W)}}let Z={uLeaf:{value:st(.05,.092,.018)}},J=new Ot(Ji(Q),Xt({uniforms:Z,fd:"uniform vec3 uLeaf;",vd:"",v:"vec3 q=p;q.y+=.006*sin(uTime*5.+p.x*30.);P=(M*vec4(q,1.)).xyz;",f:"float r=abs(vUv.y-.5);alb=uLeaf*(.75+.5*fbm(vL*60.));alb=mix(alb,uLeaf*1.7,smoothstep(.05,.01,r)*.5);tr=uLeaf*.55;gl=.25;"}));z.add(J),z.position.set(.386-b,-.046,0),c.add(z),z.visible=!1;let rt=new Oe(6,48,16,k=>(.0165+.0016*Ze(k*31)+.0012*Ze(k*53+1))*(k<.08?.45+.55*Math.sqrt(k/.08):k>.88?.25+.75*Math.sqrt((1-k)/.12):1),Xt({fd:Se,f:"vec2 h=vec2(vUv.x*5.,vUv.y*11.);h.x+=.5*mod(floor(h.y),2.);float n=fbm(vL*55.),d=length((fract(h)-.5)*vec2(1.,1.5))+.25*(n-.5),sc=smoothstep(.30,.20,d);alb=mix(vec3(.095,.062,.034),vec3(.045,.030,.018),sc)*(.55+.9*n);N=bump(N,vW,.0022*n-.0016*sc,1.);gl=.15;"}));[[.01,-.004,-.115],[.012,.002,-.06],[0,0,0],[-.008,-.007,.055],[-.004,-.002,.105],[-.022,.01,.15]].forEach((k,xt)=>rt.pts[xt].set(...k));for(let k=0;k<11;k++){let xt=rt.curve.getPoint(.1+.078*k,st()),lt=V(.035,.085),vt=new Oe(4,10,5,_t=>ht(.0013,4e-4,_t),U),kt=V(-.7,.7);vt.pts.forEach((_t,P)=>_t.set(xt.x-lt*P/3*.8,xt.y-.012-lt*(P/3)**1.4*.55,xt.z+kt*lt*P/3)),vt.update(),rt.add(vt)}rt.update(),rt.position.set(.398-b,-.046,0),c.add(rt),rt.visible=!1,Pn(o,0,1),m.layers.enable(2),d.layers.enable(2),o.visible=!1;let I={L:.55,group:o,hidden:!0,pos:st(9,-1,-3),yaw:0,pitch:0,roll:0,v:0,w:0,pv:0,m:"away",t:0,stroke:0,air:1,plan:[],n:0,hp:0,hy:0,wag:0,tp:0,tw:0,arch:0,dig:0,top:0,fold:1,kick:0,scareT:0,rear:{L:.5,pos:st(0,50,0),hidden:!0}},ut={cross:k=>[["swim",st(k*.75,-1.1,-1.72)],["swim",st(-k*.1,-1.32,-1.58)],["swim",st(-k*.9,-1.02,-1.85)]],carry:k=>[["swim",st(k*.7,-.92,-1.8)],["swim",st(-k*.25,-1.06,-1.62)],["swim",st(-k*1,-1.12,-1.95)]],dig:k=>{let xt=i.here.nest?.85:k*.42;return[["swim",st(xt+k*.8,-1.35,-2.45)],["swim",st(xt,0,-2.72)],["dig",V(7,10)],["swim",st(xt-k*.95,-1.15,-1.95)]]},surface:k=>[["float",st(k*.3,0,-1.72)],["dive"],["swim",st(-k*.5,-1.05,-1.72)]],slap:k=>[["float",st(k*.22,0,-1.78)],["slap"],["swim",st(-k*.45,-1.1,-1.8)]]},G=()=>i.iced?{carry:.6,cross:.25,dig:.15}:i.autumn?{carry:.6,surface:.15,dig:.15,cross:.1}:{surface:.3,dig:.3,cross:.25,carry:.11,slap:.04},$=()=>{let k=Math.random();for(let[xt,lt]of Object.entries(G()))if((k-=lt)<0)return xt;return"cross"},it=()=>{let k=I.plan.shift();if(I.t=0,!k){I.m="leave";return}I.m=k[0],k[1]?.isVector3?I.to=k[1]:I.T=k[1]},yt=k=>{let xt=I.s=k==="dig"&&i.here.nest||Math.random()<.5?1:-1,lt=ut[k](xt),vt=lt[0][1].z-.12,kt=lt[0][0]==="float";I.kind=k,I.plan=lt,I.pos.set(xt*i.edge(vt,.55),kt?-.075:lt[0][1].y-.05,vt),I.yaw=xt>0?mi:0,I.pitch=I.roll=I.w=I.pv=0,I.v=.5,I.air=kt?1:.45,I.top=kt?1:0,I.fast=0,I.hidden=!1,o.visible=!0,z.visible=k==="carry",z.scale.z=xt>0?-1:1,J.visible=i.leafy,Z.uLeaf.value.set(...i.autumn?[.2,.125,.02]:[.05,.092,.018]),rt.visible=!1,it()},dt=()=>{I.m="away",I.hidden=!0,o.visible=!1,I.pos.set(9,-1,-3)};I.away=dt,I.call=k=>{if(I.m!=="away")return;let xt=Object.keys(G());yt(k||xt[I.n++%xt.length])},I.startle=()=>{I.m==="float"?(I.plan=[["swim",st(-I.s*.45,-1.1,-1.8)]],I.m="slap",I.t=0,I.fast=1):["away","slap","dive","leave"].includes(I.m)||(I.fast=1,I.plan=[],it())};let Bt=st(),ee=new Ct,D=(k,xt,lt,vt)=>{let kt=Jt((k-Yn)/(Vr-Yn),0,1)*(Un-1),_t=$o(Un-2,kt|0),P=kt-_t,w=ht(e[_t].x,e[_t+1].x,P),W=ht(e[_t].y,e[_t+1].y,P),j=-xt*Ze(w),ot=xt*ns(w);return vt.set(j*ns(W)+lt*Ze(W),ot,-j*Ze(W)+lt*ns(W)).add(Bt.copy(t[_t]).lerp(t[_t+1],P))};function re(k,xt){let lt=(Vr-Yn)/(Un-1),vt=Math.round(-Yn/lt),kt=_t=>{let P=e[_t].x,w=e[_t].y;return Bt.set(ns(P)*ns(w),Ze(P),-ns(P)*Ze(w))};for(let _t=0;_t<Un;_t++){let P=Yn+_t*lt;e[_t].set(k(P),xt(P))}t[vt].set(Yn+vt*lt,0,0);for(let _t=vt+1;_t<Un;_t++)t[_t].copy(t[_t-1]).addScaledVector(kt(_t).add(kt(_t-1).clone()).normalize(),lt);for(let _t=vt-1;_t>=0;_t--)t[_t].copy(t[_t+1]).addScaledVector(kt(_t).add(kt(_t+1).clone()).normalize(),-lt)}I.step=k=>{if(I.m==="away"){Math.random()<k/3600*ht(1/10,1/3,oe(i.dark,.3,.7))*(i.iced?.5:1)&&yt($());return}I.t+=k;let xt=null,lt=.64,vt=null,kt=1.05,_t=0,P=0,w=0,W=0,j=0,ot=.95,tt=.35;if(I.fast&&(lt=1.25,kt=2.1,ot=1.8),I.m==="float")j=1,lt=I.fast?.9:.46,kt=1.25,xt=I.to,vt=.02,_t=.26,w=.04,(I.pos.x-I.to.x)*I.s<0&&it();else if(I.m==="slap"){if(j=1,lt=.3,vt=.02,_t=.2,w=I.t<.42?1.25*oe(I.t,0,.34):-.45,tt=.05,I.t>.47&&!I.hit){I.hit=1;let L=D(-.66,0,0,Sn).applyMatrix4(a.matrixWorld);hn(L.x,L.z,5),hn(L.x+.1,L.z-.05,3);for(let ct=0;ct<110;ct++){let gt=V();i.fx.add(st(L.x+V(-.16,.16),-.03-.34*gt*gt,L.z+V(-.1,.1)),st(V(-.3,.3),V(-1.3,-.2),V(-.2,.2)),.0062*V(.3,1.5),12,0)}i.scare(st(L.x,-.1,L.z),1.9)}I.t>.62&&(I.hit=0,I.m="dive",I.t=0,I.fast=1)}else if(I.m==="dive")lt=I.fast?1.3:.85,kt=1.7,vt=-.95*(1-.35*oe(I.t,.9,1.5)),_t=-.35*(1-oe(I.t,.5,1.2)),w=.25*(1-oe(I.t,.3,1)),I.dove||(I.dove=1,hn(I.pos.x,I.pos.z,2.6),i.fx.bubbles(st(I.pos.x,-.08,I.pos.z),34,.15,.005)),I.t>1.5&&(I.dove=0,it());else if(I.m==="swim")xt=I.to,I.plan[0]?.[0]==="dig"&&(xt.y=se(xt.x,xt.z)+.3,I.pos.distanceTo(xt)<.45&&(lt=.34)),(I.pos.distanceTo(xt)<.24||(I.pos.x-xt.x)*I.s<-.05||I.t>14)&&it();else if(I.m==="dig"){lt=0,W=1,kt=.55,vt=-.52,_t=-.34+.07*Ze(I.t*5.2),P=.22*Ze(I.t*1.7),w=.2;let L=D(.43,-.02,0,Sn).applyMatrix4(a.matrixWorld),ct=se(L.x,L.z);I.pos.y+=Jt(ct+.012-L.y,-.4,.4)*Ht(k,.5),I.t>.8&&V()<k*13&&i.fx.silt(st(L.x+V(-.08,.08),ct+.02,L.z+V(-.05,.08)),1,.095),V()<k*1.2&&i.fx.bubbles(L,2,.02,.002),I.t>I.T-1.2&&!rt.visible&&!z.visible&&(rt.visible=!0,i.fx.silt(st(L.x,ct+.02,L.z),7,.07)),I.t>I.T&&it()}else if(xt=gc.set(-I.s*i.edge(-2.3,1.6),I.kind==="dig"?-.8:-1,-2.3).clone(),jd(I.pos.x)>i.edge(I.pos.z,.95)||I.t>25)return dt();let Et=I.yaw,mt=vt??0;xt&&(Sn.copy(xt).sub(I.pos),Et=iy(-Sn.z,Sn.x),vt===null&&(mt=Jt(sy(Jt(Sn.y/Kd(.05,Sn.length()),-1,1)),-.7,.6)));let Pt=Jt(Qi(Et-I.yaw)*1.7,-ot,ot);I.w+=(Pt-I.w)*Ht(k,.35),I.yaw+=I.w*k,I.pv+=((mt-I.pitch)*3-I.pv)*Ht(k,.18),I.pitch+=I.pv*k,I.roll+=(Jt(-I.w*.3,-.45,.45)*(1-j)-I.roll)*Ht(k,.4);let It=j||I.fast?1:0;I.alt=ht(I.alt??It,It,Ht(k,.3)),I.stroke+=kt*k;let pt=I.stroke%1,wt=pt<.36?Ze(pt/.36*mi):0;I.v+=(lt*(I.alt>.5?1:.72+1.15*wt)-I.v)*Ht(k,.24),Gr(I.yaw,I.pitch,Jo),I.pos.addScaledVector(Jo,I.v*k),I.top+=(j-I.top)*Ht(k,.2),j?I.pos.y+=(-.075+.005*Ze(I.t*2.1)-I.pos.y)*Ht(k,.3):(ts(I.pos,W?.08:.15,gc,I.m==="dive"?-.12:.02),I.pos.addScaledVector(gc,$o(1,k*5)));let Ut=(L,ct,gt)=>I[L]+=(ct-I[L])*Ht(k,gt);Ut("hp",_t+Jt(I.pv*.25,-.3,.3),.25),Ut("hy",P+Jt(I.w*.35,-.4,.4)+(W?0:.07*Ze(I.t*1.1+I.s)),.3),Ut("tp",w+Jt(I.pv*.5,-.4,.4),$o(tt,.12)),Ut("wag",j||W?.03:.17*$o(1,I.v/.6),.5),Ut("tw",Jt(-I.w*.55,-.6,.6),.25),Ut("arch",(j?.06:.13)+(1-I.alt)*.13*wt+W*.26,.15),Ut("dig",W,.4),re(L=>L>0?I.hp*oe(L,.08,.25):I.arch*oe(-L,.02,.4)-I.tp*oe(-L,.44,.6)+.22*I.tp*oe(-L,.6,.82)+I.wag*oe(-L,.4,.74)*Ze(I.stroke*2*mi+.4-5*(-L-.42)),L=>L>0?I.hy*oe(L,.06,.25):I.tw*.55*oe(-L,0,.42)+I.tw*oe(-L,.45,.8)),Ko(a,I.pos,I.yaw,I.pitch,I.roll),D(b,0,0,c.position);let zt=(b-Yn)/(Vr-Yn)*(Un-1)|0;c.rotation.set(0,e[zt].y,e[zt].x,"YZX"),a.updateMatrixWorld();let Mt=(L,ct,gt,St)=>D(ct,gt,St,L).applyMatrix4(a.matrixWorld),Kt=(L,ct,gt,St,ft)=>{let at=Jt((ct-Yn)/(Vr-Yn),0,1)*(Un-1)|0;L.quaternion.copy(a.quaternion).multiply(Wt.setFromEuler(Vt.set(0,e[at].y,e[at].x,"YZX"))).multiply(Wt.setFromEuler(Vt.set(ft,gt,St,"YZX")))};for(let{s:L,leg:ct,foot:gt}of F){let St=(I.stroke+(L>0?.5*I.alt:0))%1,ft=St<.36,at=ft?St/.36:St<.58?1:1-oe(St,.58,1),Lt=ft?.5-.5*ns(at*mi):at,Zt=W?.35:1,ne=ht(.55,Lt,Zt),de=ft?1:St<.58?.62:.34,Zn=ft?Ze(at*mi):0,Fn=ht(-.225,-.475,ne),sa=ht(-.15,-.07,ne)-.03*I.top*(1-ne),Ui=L*(ht(.1,.092,ne)+.042*Zn);Mt(ct.pts[0],-.265,-.03,L*.058),Mt(ct.pts[1],ht(-.232,-.305,ne),ht(-.078,-.062,ne),L*.08),Mt(ct.pts[2],ht(-.232,-.385,ne),ht(-.118,-.072,ne),L*(.096+.02*Zn)),Mt(ct.pts[3],Fn,sa,Ui),ct.up.set(0,1,0).applyQuaternion(a.quaternion),ct.update(),gt.position.copy(ct.pts[3]),Kt(gt,Fn,mi+L*.16,ht(ft?-1.35:-.7,.06,ne),L*(ft?.2:.55)),gt.scale.set(1,1,de),Ut("kick",wt,.1)}for(let{s:L,leg:ct,foot:gt}of H){let St=I.dig,ft=.5+.5*Ze(I.t*12+(L>0?mi:0)),at=rt.visible&&!W?1:0,Lt=ht(ht(.238,.3,at),ht(.31,.4,ft),St),Zt=ht(ht(-.099,-.094,at),ht(-.15,-.1,ft),St),ne=L*ht(ht(.029,.042,at),.038,St);Mt(ct.pts[0],.075,-.045,L*.062),Mt(ct.pts[1],ht(.105,.12,St),ht(-.07,-.1,St),L*.072),Mt(ct.pts[2],ht(.18,.22,St),ht(-.092,-.138,St),L*ht(.056,.058,St)),Mt(ct.pts[3],Lt,Zt,ne),ct.update(),gt.position.copy(ct.pts[3]),Kt(gt,Lt,L*.15,ht(-.1,-.9,St),0),gt.scale.set(1,1,ht(.62,1,St))}if(I.rear.pos.copy(Mt(gc,-.38,0,0)),I.rear.hidden=!1,j?I.air=1:(I.air=Kd(.05,I.air-k*.055),V()<k*(2+34*I.air*I.air)&&(Mt(Sn,V(-.42,.3),V(.05,.1),V(-.09,.09)),i.fx.add(Sn,st(Jo.x*.15,.1,Jo.z*.15),V(9e-4,.003),9,0)),I.t%5.5<k&&I.m!=="dig"&&i.fx.bubbles(Mt(Sn,.43,0,0),5,.012,.003)),n.uAir.value=I.air,n.uPh.value.x=(n.uPh.value.x+k*(4+9*I.v))%(2*mi),n.uPh.value.y=.001+.0022*I.kick,j&&V()<k*2.2&&hn(I.pos.x+Jo.x*V(-.4,.35),I.pos.z,.9),(I.scareT-=k)<0){I.scareT=.35,Mt(Sn,.3,0,0),(!W||I.t<1)&&(i.fry.scare(Sn,.42),i.perch.scare(Sn,.5));for(let L of i.bass)L.pos.distanceTo(Sn)<.5&&!(L.shy>i.t)&&(L.shy=i.t+4,L.flee(Sn,.4))}};let Wt=new yn,Vt=new an;return I}var{sin:jt,cos:Qe,PI:fe,hypot:vc,max:Xr,min:Di,exp:ry,abs:is,sqrt:TM,atan2:qr,pow:jo,sign:tp}=Math,ge=st(),gn=st(),ii=st();function Nn(i,t=36,e=6,n=1){let s=[],r=[],o=[],a=[],c=(u,h,f,p,g)=>.5*(2*h+(f-u)*g+(2*u-5*h+4*f-p)*g*g+(3*h-u-3*f+p)*g**3);for(let u=0;u<i.length-1;u++)for(let h=0;h<e;h++)a.push(i[0].map((f,p)=>c(i[Xr(0,u-1)][p],i[u][p],i[u+1][p],i[Di(i.length-1,u+2)][p],h/e)));a.push(i.at(-1)),a.forEach(([u,h,f,p,g],v)=>{for(let m=0;m<t;m++){let d=m/t*2*fe,b=Qe(d),S=jt(d);s.push(u,h+(b>0?f*jo(b,n):-p*jo(-b,n)),Xr(g,0)*tp(S)*jo(is(S),n)),r.push(v/(a.length-1),1-is(d/fe-1))}if(v)for(let m=0;m<t;m++){let d=(v-1)*t+m,b=(v-1)*t+(m+1)%t;o.push(d,b,d+t,b,b+t,d+t)}});let l=new he;return l.setAttribute("position",new Ft(s,3)),l.setAttribute("uv",new Ft(r,2)),l.setIndex(o),l.computeVertexNormals(),l}function Qs(i,t,e,n=.15,s=.22){let r=[],o=[],a=[],c=(i-1)*8,l=6;for(let h=0;h<=c;h++)for(let f=0;f<=l;f++){let p=h/c*2-1,g=f/l,v=is(h/8%1-.5)*2,m=t*(1-.12*p*p)*(1-s*(1-v*v)),d=p*e;r.push(Qe(d)*m*g,-n*t*g*g,jt(d)*m*g),o.push(h/8,g)}for(let h=0;h<c;h++)for(let f=0;f<l;f++){let p=h*(l+1)+f,g=p+l+1;a.push(p,g,p+1,g,g+1,p+1)}let u=new he;return u.setAttribute("position",new Ft(r,3)),u.setAttribute("uv",new Ft(o,2)),u.setIndex(a),u.computeVertexNormals(),u}var cu=(i,t,e)=>`float k=abs(fract(vUv.x+.5)-.5);float t=1.-smoothstep(.07,.17,k);alb=mix(${i},${t},t);tr=${e}*(1.-t);gl=.3;`,Ko=(i,t,e,n,s=0)=>{i.position.copy(t),i.rotation.set(s,e,n,"YZX")},Gr=(i,t,e)=>e.set(Qe(i)*Qe(t),jt(t),-jt(i)*Qe(t)),Hr=(i,t)=>Xt({f:`float r=length(vL.xy)/.5;float h=${t};vec3 i=${i};alb=mix(vec3(.003),i,smoothstep(.0,.08,h));alb=mix(alb,vec3(.01),smoothstep(.86,.95,r));gl=.9;sil=0.;`}),Wr=(i,t)=>{let e=new Ot(new Si(.5,20,14),t);return e.scale.setScalar(i*2),e};function oy(i){let t=new le,e=new le,n=`
    float fine=fbm(vec3(vL.x*190.,vL.y*60.,vL.z*60.));`,s=Xt({solid:!0,fd:Se,f:n+`
    float up=vUv.y; // 0 back, 1 belly
    float belly=smoothstep(.60,.67,up+.02*sin(vL.x*60.));
    vec3 black=vec3(.012,.013,.014),white=vec3(.70,.69,.63);ao=mix(.7,1.25,smoothstep(-.005,-.09,vW.y));
    alb=mix(black,white,belly);
    // White squares in rows on the back, fine dots on the flanks
    vec2 q=vec2(vL.x*46.,up*30.);q.x+=.5*mod(floor(q.y),2.);vec2 sqc=abs(fract(q)-.5);
    float zone=smoothstep(-.17,-.10,vL.x)*smoothstep(.20,.12,vL.x)*smoothstep(.40,.34,up);
    float sq=smoothstep(.36,.28,max(sqc.x*1.15,sqc.y))*zone;
    vec2 d=vec2(vL.x*85.,up*52.);d.x+=.5*mod(floor(d.y),2.);float dot1=smoothstep(.20,.12,length(fract(d)-.5))*(1.-zone)*(1.-belly)*smoothstep(-.24,-.18,vL.x)*smoothstep(.24,.18,vL.x);
    alb=mix(alb,white,max(sq,dot1*.8));
    float ch=smoothstep(.17,.22,vL.x)*smoothstep(.42,.60,up)*(1.-smoothstep(.72,.8,up));alb=mix(alb,mix(white,black,step(.5,fract(up*26.))),ch);
    alb*=.8+.35*fine;N=bump(N,vW,.0011*fine,.8);gl=.45;sil=.10*belly;`});e.add(new Ot(Nn([[-.33,.012,.004,.004,.018],[-.29,.008,.014,.016,.05],[-.22,0,.052,.044,.078],[-.12,0,.078,.072,.102],[0,0,.086,.088,.112],[.11,0,.08,.084,.102],[.19,.006,.064,.064,.078],[.245,.016,.044,.044,.05],[.27,.022,.03,.03,.034]],44,7),s));for(let g of[-1,1]){let v=new Ot(Nn([[-.26,.04,.006,.006,.01],[-.16,.036,.034,.03,.016],[0,.026,.048,.044,.018],[.12,.022,.042,.038,.016],[.18,.02,.016,.016,.008]],24,6),s);v.position.z=g*.088,v.rotation.x=-g*.3,e.add(v)}let r=Xt({fd:Se,f:n.replace(/vL/g,"vW")+`
    vec3 black=vec3(.010,.016,.014),white=vec3(.74,.73,.68);alb=black;
    float a=vUv.x,t=vUv.y;float ring=step(.5,fract(a*34.));
    float col=smoothstep(.40,.43,t)*smoothstep(.62,.59,t)*smoothstep(.06,.12,abs(a-.0))*smoothstep(.06,.12,1.-a);alb=mix(alb,mix(black,white,ring),col);
    float thr=smoothstep(.76,.78,t)*smoothstep(.84,.82,t)*smoothstep(.36,.40,a)*smoothstep(.64,.60,a);alb=mix(alb,mix(black,white,ring),thr);
    float base=smoothstep(.16,.0,t);alb=mix(alb,mix(black,white,step(.5,fract(a*40.))),base*smoothstep(.2,.3,a)*smoothstep(.8,.7,a));
    gl=.6;sil=.05;`}),o=new Oe(5,30,20,g=>ht(.052,.03,oe(g,0,.55))+.004*oe(g,.8,1),r),a=new le;a.add(new Ot(Nn([[-.05,0,.012,.012,.012],[-.04,.002,.03,.026,.025],[-.012,.005,.036,.031,.029],[.018,.003,.031,.026,.024],[.04,-.002,.018,.017,.014],[.05,-.004,.012,.012,.009]],28,5),Xt({f:"alb=vec3(.010,.017,.014);gl=.7;"}))),a.add(new Ot(Nn([[.036,-.004,.015,.014,.01],[.065,-.005,.011,.01,.0072],[.095,-.006,.0066,.007,.0045],[.118,-.007,.0026,.0034,.002],[.126,-.0074,4e-4,6e-4,4e-4]],18,4),Xt({f:"alb=vec3(.016,.017,.018);alb=mix(alb,vec3(.002),smoothstep(.0012,.0,abs(vL.y+.006)));gl=.6;"})));let c=Hr("vec3(.42,.018,.010)","r-.42");for(let g of[-1,1]){let v=Wr(.0062,c);v.position.set(.018,.008,g*.0215),g<0&&(v.rotation.y=fe),a.add(v)}let l=Xt({f:cu("vec3(.05,.05,.045)","vec3(.022,.024,.024)","vec3(.10,.085,.06)")}),u=Xt({f:"alb=vec3(.03,.032,.03);gl=.3;"}),h=[-1,1].map(g=>{let v=new Oe(4,14,10,d=>ht(.013,.0062,d),u,.45),m=new Ot(Qs(3,.105,.52),l);return t.add(v,m),{s:g,leg:v,foot:m}});t.add(e,o,a),Pn(t,0,1),e.children[0].layers.enable(2),t.visible=!1;let f={L:.75,group:t,hidden:!0,pos:st(9,0,-3),yaw:0,pitch:0,roll:0,v:0,w:0,m:"away",t:0,T:V(45,90),stroke:0,face:0,look:0,reach:0,near:!1},p=(g,v=9)=>{f.m=g,f.T=v,f.t=0};return f.call=()=>{f.m==="away"&&(f.T=0)},f.step=g=>{f.t+=g;let v=0,m=f.yaw,d=0,b=0,S=0,x=0,C=.035,T=1;if(f.m==="away"){if(f.hidden=!0,t.visible=!1,i.here.loon&&f.t>f.T&&i.dark<.75){f.s=V()<.5?-1:1;let K=V(-1.55,-2);f.pos.set(f.s*i.edge(K,.6),.035,K),f.yaw=f.s>0?fe:0,f.pitch=0,f.stop=f.s*V(.15,.7),f.peeks=1+(V()*2|0),p("swim",40),t.visible=!0,f.hidden=!1,f.under=!1}return}if(f.m==="swim")v=.34,b=1,m=f.s>0?fe:0,m+=.12*jt(f.t*.8),(f.pos.x-f.stop)*f.s<0&&p("peer",V(3.5,5.5));else if(f.m==="peer")v=.05,b=.35,S=oe(f.t,0,.5)*oe(f.T,f.t,f.t+.5>f.T?f.T-.5:f.T),S=Di(oe(f.t,0,.5),1-oe(f.t,f.T-.5,f.T)),x=.9*jt(f.t*2.1),f.t>f.T&&(--f.peeks>0?(f.stop-=f.s*.35,p("swim")):p("dive",1.1));else if(f.m==="dive")v=ht(.3,1.35,oe(f.t,.1,.9)),b=1.8,d=-.95*oe(f.t,0,.35)*(1-.55*oe(f.t,.7,1.1)),f.under=!0,f.dove||(f.dove=1,hn(f.pos.x,f.pos.z,2.2),i.fx.bubbles(f.pos.clone().setY(-.05),26,.1,.005)),f.t>f.T&&(f.dove=0,f.way=0,p("hunt",V(9,14)),i.scare(f.pos,1.5,f));else if(f.m==="hunt"){if(b=1.8,T=2.6,!f.prey||f.prey.hidden){let Z=[...i.perch.fish].filter(J=>!J.hidden&&J.pos.distanceTo(f.pos)<3.2&&is(J.pos.x)<2.6);f.prey=Z.sort((J,rt)=>J.pos.distanceTo(f.pos)-rt.pos.distanceTo(f.pos))[0]}let K=f.prey&&f.t>.8?ge.copy(f.prey.pos):ge.set(-f.s*(.2+.9*jt(f.t*.7)),-1.15-.35*jt(f.t*.5),-2-.5*jt(f.t*.9));K.sub(f.pos);let Q=K.length();m=qr(-K.z,K.x),d=Jt(Math.asin(K.y/Xr(Q,.01)),-.8,.7),v=1.35,f.reach+=((Q<.6&&f.prey?1:0)-f.reach)*Ht(g,.08),f.prey&&Q<.42&&(!f.miss&&V()<.45?(i.eat(f.prey),f.fed=1):f.miss=1,i.scare(f.pos,.9,f),Q<.28&&(f.prey=null,f.miss=0)),(f.t>f.T||f.fed&&f.t>5)&&(f.fed=0,f.prey=null,p("leave",9))}else if(f.m==="leave"){b=1.8,v=1.25;let K=ge.set(-f.s*i.edge(-4,1.5),-.7,-4).sub(f.pos);m=qr(-K.z,K.x),d=.06,T=2,(is(f.pos.x)>i.edge(f.pos.z,.8)||f.t>f.T)&&(p("away",V(150,330)),f.under=!1)}let M=Qi(m-f.yaw),A=Jt(M*2.4,-T,T);f.w+=(A-f.w)*Ht(g,.22),f.yaw+=f.w*g,f.pitch+=(d-f.pitch)*Ht(g,.28),f.roll+=(Jt(-f.w*.28,-.8,.8)*(f.under?1:0)-f.roll)*Ht(g,.3),f.stroke+=b*g;let _=f.stroke%1,y=_<.38?jt(_/.38*fe):0;f.v+=(v*(.8+.75*y*(f.under?1:.4))-f.v)*Ht(g,.2),Gr(f.yaw,f.pitch,gn),f.pos.addScaledVector(gn,f.v*g),f.under?(ts(f.pos,.13,ii,-.05),f.pos.addScaledVector(ii,Di(1,g*8)),V()<g*(5+14*y)&&i.fx.add(ge.copy(f.pos).add(ii.set(V(-.15,.1),V(.02,.08),V(-.07,.07))),st(gn.x*.3,.1,gn.z*.3),V(.0012,.0042),9,0)):f.pos.y+=(C+.004*jt(f.t*2.2)-f.pos.y)*Ht(g,.25),f.v>.9&&f.under&&i.fry.scare(f.pos,.6),!f.under&&b&&V()<g*1.4&&hn(f.pos.x-gn.x*.1,f.pos.z,.7),Ko(e,f.pos,f.yaw,f.pitch,f.roll),e.updateMatrixWorld(),f.face+=(S-f.face)*Ht(g,.1),f.look+=(x-f.look)*Ht(g,.15);let R=f.under?0:1,N=f.face,X=f.under?1:0,F=.012*jt(f.stroke*2*fe-.6)*X,H=(K,Q,Z,J)=>K.set(Q,Z,J).applyMatrix4(e.matrixWorld),z=[ht(ht(.27,.4,N),.5+F+.05*f.reach,X),ht(ht(.235,-.055,N),.012,X)],O=[ht(ht(.29,.355,N),.385,X),ht(ht(.12,.085,N),.03,X)],U=f.look*N;H(o.pts[0],.2,.012,0),H(o.pts[1],.275,ht(.036,.024,X),0),H(o.pts[2],O[0],O[1],.01*U),H(o.pts[3],ht(z[0]-.01,z[0]-.045,Xr(X,0)),z[1]+ht(-.028+.075*N,0,X),.02*U),H(o.pts[4],z[0],z[1],.03*U),o.up.set(0,1,0).applyQuaternion(e.quaternion),o.update(),a.position.copy(o.pts[4]),a.rotation.set(f.roll,f.yaw-U*.8,f.pitch*X+ht(0,-.55,N*(1-X)),"YZX");for(let{s:K,leg:Q,foot:Z}of h){let J=(f.stroke+(f.under||K>0?0:.5))%1,rt=J<.38,I=rt?J/.38:1-(J-.38)/.62,ut=.5-.5*Qe(I*fe),G=f.under?1:.45,$=rt?1:.32,it=ht(-.17,-.3,ut),yt=K*(.075+G*.095*jt(I*fe)+.02),dt=ht(-.085,-.02,f.under?.8:0)-(f.under?0:.05);H(Q.pts[0],-.2,-.02,K*.055),H(Q.pts[1],-.235,-.04,K*.085),H(Q.pts[2],ht(-.22,it,.5),dt*.7-.01,yt*.9),H(Q.pts[3],it,dt,yt),Q.update(),Z.position.copy(Q.pts[3]),Z.quaternion.copy(e.quaternion).multiply(new yn().setFromEuler(new an(K*ht(.2,1.25,G),-K*.45*G,fe+ht(1,-.15,ut)*(f.under?.7:1)*-1,"YXZ"))),Z.scale.set(1,1,$)}},f}function ay(i){let t=new le,e=new le,n=1,s=Xt({solid:!0,fd:Se,f:`
    vec2 q=vL.xz*vec2(1.,1.);float r=vUv.y;
    // Scutes: a row down the middle, a row on each side and small plates along the rim
    float x=q.x*34.,z=q.y;float lane=smoothstep(.0225,.0240,abs(z));
    float a=abs(fract(x+.5*lane)-.5)*2.;float seam=max(smoothstep(.90,.96,a),smoothstep(.0022,.0010,abs(abs(z)-.0232)));
    float rim=smoothstep(.40,.42,r);float an=atan(q.y,q.x)*12./3.1416;seam=mix(seam,max(smoothstep(.88,.95,abs(fract(an)-.5)*2.),smoothstep(.02,.008,abs(r-.415))),rim);
    alb=mix(vec3(.030,.034,.018),vec3(.055,.056,.026),fbm(vL*70.));alb=mix(alb,vec3(.20,.17,.055),seam*(1.-rim)*.55);
    float arc=smoothstep(.10,.05,abs(length(vec2(fract(an)-.5,(r-.50)*5.))-.30));alb=mix(alb,vec3(.23,.030,.013),rim*arc);alb=mix(alb,vec3(.22,.030,.013),smoothstep(.0016,.0006,abs(z))*(1.-rim)*.6);
    N=bump(N,vW,-.0012*seam,1.);gl=.5;`}),r=Nn([[-.076,.002,.003,.002,.018],[-.068,.002,.013,.004,.04],[-.045,.002,.027,.006,.055],[-.01,.002,.034,.008,.06],[.03,.002,.029,.008,.054],[.058,.002,.017,.006,.039],[.072,.002,.004,.003,.018]],48,6),o=Nn([[-.066,0,.003,.003,.022],[-.05,-.004,.004,.007,.038],[0,-.005,.005,.009,.042],[.045,-.004,.004,.007,.036],[.063,-.001,.003,.003,.02]],30,5);e.add(new Ot(r,s));let a=new Ot(o,Xt({f:"float s=max(smoothstep(.0012,.0004,abs(vL.z)),smoothstep(.93,.97,abs(fract(vL.x*30.)-.5)*2.));alb=mix(vec3(.55,.36,.055),vec3(.30,.10,.02),fbm(vL*30.)*.5);alb*=1.-.45*s;gl=.4;"}));a.position.y=-.008,e.add(a);let c=S=>Xt({f:`alb=vec3(.026,.030,.017)*(.8+.5*fbm(vW*120.));${S}gl=.35;`}),l="float k=abs(fract(vUv.x*7.)-.5);alb=mix(alb,vec3(.55,.42,.045),smoothstep(.13,.07,k)*.9);",u=new Oe(4,18,14,S=>ht(.0135,.0105,S),c(l)),h=new le;h.add(new Ot(Nn([[-.012,0,.009,.009,.0095],[0,.001,.0112,.0095,.0112],[.012,.001,.0095,.0085,.0095],[.021,-5e-4,.006,.0065,.0062],[.0255,-.001,.002,.003,.0025]],22,5),Xt({f:"alb=vec3(.026,.030,.017);float s=smoothstep(.0016,.0008,abs(vL.y+.0008-.12*vL.x))+smoothstep(.0014,.0006,abs(vL.y+.0052));alb=mix(alb,vec3(.58,.44,.05),clamp(s,0.,1.)*step(vL.x,.013));vec2 q=(vL.xy-vec2(-.004,.0045))/vec2(.0055,.0025);alb=mix(alb,vec3(.62,.46,.05),smoothstep(1.1,.8,length(q)));gl=.5;"})));let f=Hr("vec3(.50,.40,.06)","max(r-.40,abs(vL.y)*2.-.9*step(.86,abs(vL.x)*2.))");for(let S of[-1,1]){let x=Wr(.0029,f);x.position.set(.0115,.0036,S*.0082),S<0&&(x.rotation.y=fe),h.add(x)}let p=c("float k=smoothstep(.10,.05,abs(vUv.x-.25));alb=mix(alb,vec3(.24,.034,.014),k*.8);"),g=Xt({f:cu("vec3(.045,.045,.024)","vec3(.028,.032,.018)","vec3(.10,.07,.03)")}),v=[[.046,.036,1,0,.034],[.046,-.036,1,.5,.034],[-.046,.034,0,.5,.036],[-.046,-.034,0,0,.036]].map(([S,x,C,T,M])=>{let A=new Oe(3,10,12,y=>ht(C?.0125:.0135,.0085,y),p,.8),_=new Ot(Qs(5,C?.024:.032,.62,.1,.12),g);return t.add(A,_),{x:S,z:x,s:tp(x),front:C,ph:T,len:M,t:A,f:_}}),m=new Ot(Nn([[-.105,-.004,6e-4,6e-4,6e-4],[-.09,-.003,.0024,.0024,.0024],[-.066,0,.006,.006,.006]],12,4),p);e.add(m),t.add(e,u,h),Pn(t,0,1),e.children[0].layers.enable(2),t.visible=!1,t.scale.setScalar(n);let d={L:.17,group:t,hidden:!0,pos:st(9,-1,-3),yaw:0,pitch:0,roll:0,v:0,w:0,m:"away",t:0,T:V(20,45),p:0,ext:1,hy:0};d.call=()=>{d.m==="away"&&(d.T=0)};let b=(S,x=20)=>{d.m=S,d.T=x,d.t=0};return d.sleep=()=>{d.m="sleep",d.t=0,d.pos.set(.98,0,-1.72),d.pos.y=se(d.pos.x,d.pos.z)+.01,d.yaw=2.5,d.pitch=-.05,d.v=0,d.hidden=!1,t.visible=!0},d.step=S=>{if(d.m==="sleep"&&d.still)return;d.still=d.m==="sleep"&&d.t>2,d.t+=S;let x=0,C=.25,T=.25,M=null,A=null,_=0,y=0;if(d.m==="away"){if(d.hidden=!0,t.visible=!1,i.here.turtle&&d.t>d.T&&i.dark<.8){let O=d.s=V()<.5?-1:1,U=V(-1.5,-2);d.pos.set(O*i.edge(U,.15),V(-1.3,-.9),U),d.yaw=O>0?fe:0,d.way=[st(O*.75,-1,-1.65),st(O*.1,-.55,-1.35)],d.plan=["breathe","down","walk","go","exit"],b("go"),t.visible=!0,d.hidden=!1}return}if(d.m==="sleep")C=0,T=0,A=-.05;else if(d.m==="go"){if(M=d.way[0],x=.22,C=1.15,T=1,d.pos.distanceTo(M)<.12||d.t>22){if(d.way.shift(),d.t=0,!d.way.length){let O=d.plan.shift();if(O==="breathe")d.way=[st(d.pos.x-d.s*.12,-.05,d.pos.z-.1)],b("rise");else if(O==="down"){let U=V(-.7,.7),K=V(-1.5,-1.9);d.way=[st(U,se(U,K)+.07,K)],b("go")}else O==="walk"?b("walk",V(12,22)):O==="go"?(d.way=[st(-d.s*.6,-1.2,-1.7)],b("go")):(d.way=[st(-d.s*i.edge(-2.2,.4),-1,-2.2)],d.end=1,b("go"));if(O==="exit")d.last=1;else if(d.last){d.last=0,d.way=null,b("away",V(90,220));return}}if(d.last&&!d.way?.length){d.last=0,b("away",V(90,220));return}}if(d.last&&is(d.pos.x)>i.edge(d.pos.z,.2)){d.last=0,b("away",V(90,220));return}}else if(d.m==="rise")M=d.way[0],x=.16,C=.9,T=.8,(d.pos.y>-.075||d.t>15)&&(hn(d.pos.x,d.pos.z,.7),b("breathe",V(6,11)));else if(d.m==="breathe")A=.42,C=.28,T=.3,_=1,d.pos.y+=(-.052-d.pos.y)*Ht(S,.5),d.t>d.T&&(i.fx.bubbles(d.pos.clone().addScaledVector(Gr(d.yaw,.4,st()),.1),5,.012,.0022),d.way=[st(d.pos.x-d.s*.3,-.6,d.pos.z-.1)],b("go"));else if(d.m==="walk"){let O=se(d.pos.x,d.pos.z);d.pos.y+=(O+.036-d.pos.y)*Ht(S,.4),A=-.04;let U=jt(d.t*.7)>.35;x=U?0:.045,C=U?0:.8,T=.55,y=-.6,M=st(d.pos.x-d.s*.4,d.pos.y,d.pos.z+.15*jt(d.t*.4)),!U&&V()<S*1.3&&i.fx.silt(st(d.pos.x,O+.005,d.pos.z),1,.022),d.t>d.T&&(d.way=[st(d.pos.x-d.s*.4,-1.2,-1.6)],b("go"))}let R=d.yaw,N=0;M&&(ge.copy(M).sub(d.pos),R=qr(-ge.z,ge.x),N=Jt(Math.asin(ge.y/Xr(.01,ge.length())),-.6,.7)),A!==null&&(N=A);let X=Jt(Qi(R-d.yaw)*1.8,-1,1);d.w+=(X-d.w)*Ht(S,.4),d.yaw+=d.w*S,d.pitch+=(N-d.pitch)*Ht(S,.6),d.roll+=(Jt(-d.w*.25,-.4,.4)+.05*jt(d.p*2*fe)-d.roll)*Ht(S,.3),d.v+=(x-d.v)*Ht(S,.5),d.p+=C*S,Gr(d.yaw,d.pitch,gn),d.pos.addScaledVector(gn,d.v*S),d.m!=="walk"&&d.m!=="sleep"&&(ts(d.pos,.06,ii,-.03),d.pos.addScaledVector(ii,Di(1,S*6))),d.m!=="sleep"&&(d.pos.y+=.006*jt(d.p*4*fe)*S),Ko(e,d.pos,d.yaw,d.pitch,d.roll),e.updateMatrixWorld();let F=(O,U,K,Q)=>O.set(U,K,Q).applyMatrix4(e.matrixWorld);d.hy+=(.035*_+y*.02-d.hy)*Ht(S,.4);let H=.01*jt(d.age=(d.age||0)+S*.9),z=d.m==="sleep"?.03:0;F(u.pts[0],.05-z,0,0),F(u.pts[1],.07-z,.002+d.hy*.3,H*.4),F(u.pts[2],.08-z,.003+d.hy*.7,H*.8),F(u.pts[3],.09-z,.003+d.hy,H),u.up.set(0,1,0).applyQuaternion(e.quaternion),u.update(),h.position.copy(u.pts[3]),h.rotation.set(d.roll,d.yaw-H*8,d.pitch+d.hy*5,"YZX");for(let O of v){let U=(d.p+O.ph)%1,K=U<.45?U/.45:1-(U-.45)/.55,Q=.5-.5*Qe(K*fe),Z=U<.45,J=T,rt=O.front?ht(.9,-.75,Q)*J+.15*(1-J):ht(.25,-1.25,Q)*J-.5*(1-J),I=O.x+jt(rt)*O.len,ut=O.z+O.s*Qe(rt)*O.len,G=(Z?-.012:.004)*J-.008;F(O.t.pts[0],O.x*.8,-.002,O.z*.82),F(O.t.pts[1],ht(O.x,I,.55),G*.3,ht(O.z,ut,.62)),F(O.t.pts[2],I,G,ut),O.t.update(),O.f.position.copy(O.t.pts[2]),O.f.quaternion.copy(e.quaternion).multiply(new yn().setFromEuler(new an(Z?O.s*1.1*J:O.s*.15,-O.s*(fe/2-rt*.8)+(O.front?0:-O.s*.5),0,"YXZ"))),O.f.scale.set(1,1,Z?1:.5)}},d}function ly(i){let t=new le,e=new le,n=.062,s="float n=fbm(vL*60.);float up=vUv.y;vec3 back=mix(vec3(.055,.075,.018),vec3(.10,.13,.03),n),belly=mix(vec3(.56,.52,.34),vec3(.26,.25,.13),smoothstep(.45,.65,fbm(vL*42.)));alb=mix(back,belly,smoothstep(.52,.72,up+.08*(n-.5)));";e.add(new Ot(Nn([[-.066,.002,.006,.006,.01],[-.05,.004,.018,.016,.026],[-.015,.003,.024,.024,.036],[.018,.002,.022,.021,.035],[.044,.001,.017,.012,.029],[.06,-.001,.009,.007,.017],[.067,-.002,.002,.003,.005]],32,6),Xt({solid:!0,fd:Se,f:s+"float ear=length((vL.xy-vec2(.021,.009))/vec2(.0085,.0085));alb=mix(alb,vec3(.085,.075,.026),smoothstep(1.,.86,ear)*step(.02,abs(vL.z)));alb*=1.-.4*smoothstep(.10,.03,abs(ear-1.));N=bump(N,vW,.0012*n,.8);gl=.6;"})));let r=Hr("vec3(.50,.36,.07)*(.7+.5*fbm(vL*20.))","max(abs(vL.x)*1.1,abs(vL.y)*1.9)-.22");for(let p of[-1,1]){let g=Wr(.0082,r);g.position.set(.034,.019,p*.0195),g.rotation.y=p<0?fe:0,e.add(g)}let o=Xt({solid:!0,f:"float n=fbm(vW*70.);alb=mix(vec3(.06,.08,.02),vec3(.12,.14,.04),n);float bar=smoothstep(.62,.75,sin(vUv.y*24.));alb=mix(alb,vec3(.025,.032,.010),bar*.7*step(abs(vUv.x-.5),.42)+0.);alb=mix(alb,vec3(.42,.38,.20),smoothstep(.36,.46,abs(vUv.x-.5))*.0+.06);alb*=.72;gl=.5;"}),a=Xt({f:cu("vec3(.10,.10,.035)","vec3(.07,.08,.022)","vec3(.24,.18,.05)")}),c=[-1,1].map(p=>{let g=new Oe(6,34,12,m=>m<.42?ht(.0125,.0105,is(m-.15)/.27)+.003*jt(m/.42*fe):m<.78?ht(.0078,.0044,(m-.42)/.36)+.0032*jt((m-.42)/.36*fe):.004,o),v=new Ot(Qs(5,.052,.55,.08,.16),a);return t.add(g,v),{s:p,t:g,f:v}}),l=[-1,1].map(p=>{let g=new Oe(4,14,10,m=>ht(.0065,.0038,m),o),v=new Ot(Qs(4,.017,.8,.1,.7),a);return t.add(g,v),{s:p,t:g,f:v}});t.add(e),Pn(t,0,1);let u=[[-.6,-1.55,.5],[-1.35,-1.95,-.4],[1.18,-1.75,2.4],[-.15,-1.95,1.2]],h={L:.13,group:t,pos:st(u[0][0],-.012,u[0][1]),yaw:u[0][2],pitch:.5,roll:0,v:0,w:0,m:"float",t:0,T:V(25,45),k:1,spot:u[0],kick:9},f=(p,g=20)=>{h.m=p,h.T=g,h.t=0};return h.call=()=>{(h.m==="float"||h.m==="hide")&&(h.T=0)},h.flee=()=>{h.m==="float"&&(h.fast=1,f("dive",12),h.way=[st(V(-.5,.5),-1.2,V(-1.6,-2)),st(V(-1.1,1.1),0,V(-2,-2.5))],h.way[1].y=se(h.way[1].x,h.way[1].z)+.035)},h.step=p=>{h.t+=p,h.kick+=p;let g=null,v=0,m=0;if(h.m==="float"){v=1,m=.55+.05*jt(h.t*.6);let T=ge.set(h.spot[0],-.018,h.spot[1]);h.pos.lerp(T,Ht(p,.7)),h.pos.y+=.0018*jt(At.uTime.value*1.6)*p*8,h.yaw+=.02*jt(h.t*.23)*p,V()<p*.06&&(h.kick=.32),h.t>h.T&&(V()<.5?h.flee():(h.spot=Ks(u.filter(M=>M!==h.spot)),h.way=[st((h.pos.x+h.spot[0])/2,-.45,-1.65),st(h.spot[0],-.05,h.spot[1])],f("swim",14)))}else if(h.m==="sleep"){v=.8,m=.06;let T=se(h.pos.x,h.pos.z)+.022;h.pos.y+=(T-h.pos.y)*Ht(p,.3)}else if(h.m==="hide"){v=.8,m=.1;let T=se(h.pos.x,h.pos.z)+.03;h.pos.y+=(T-h.pos.y)*Ht(p,.3),h.t>h.T&&(h.spot=Ks(u),h.way=[st(h.spot[0]*.8,-.7,-1.6),st(h.spot[0],-.05,h.spot[1])],i.fx.silt(h.pos,3,.03),f("swim",16))}else{if(g=h.way[0],(h.pos.distanceTo(g)<.11||h.t>h.T)&&(h.way.shift(),!h.way.length)){h.m==="swim"?(hn(h.pos.x,h.pos.z,.8),f("float",V(30,80))):(i.fx.silt(h.pos,8,.05),f("hide",V(14,35)));return}let T=h.fast?.55:.95;h.kick>T&&(h.kick=0,h.t>1.5&&(h.fast=0))}let d=h.kick,b=d<.2?1:0;if(g){ge.copy(g).sub(h.pos);let T=qr(-ge.z,ge.x),M=Jt(Math.asin(ge.y/Xr(.01,ge.length())),-1.1,1);h.w+=(Jt(Qi(T-h.yaw)*4,-3,3)-h.w)*Ht(p,.2),h.yaw+=h.w*p,h.pitch+=(M-h.pitch)*Ht(p,.25)}else h.w=0,h.pitch+=(m-h.pitch)*Ht(p,.6);h.v+=((g&&b?.95:0)-h.v)*Ht(p,b?.1:.75),Gr(h.yaw,h.pitch,gn),v||(h.pos.addScaledVector(gn,h.v*p),ts(h.pos,.03,ii,-.03),h.pos.addScaledVector(ii,Di(1,p*6)));let S=v?0:d<.2?oe(d,0,.2):d<.55?1:1-oe(d,.55,.92);h.e=ht(h.e??0,S,Ht(p,.03)),h.rest=ht(h.rest??1,v,Ht(p,.3)),Ko(e,h.pos,h.yaw,h.pitch),e.updateMatrixWorld();let x=(T,M,A,_)=>T.set(M,A,_).applyMatrix4(e.matrixWorld),C=h.m==="hide"||h.m==="sleep"?1:0;h.low=ht(h.low??0,C,Ht(p,.3));for(let{s:T,t:M,f:A}of c){let _=h.e,y=h.rest*(1-h.low),R=.006*jt(h.t*.8+T)*y+(d<.8&&v?.02*jt(d*4):0),N=[ht(ht(-.02,-.098,_),-.075,y),ht(-.004,-.026,y),T*ht(ht(.052,.026,_),.046,y)],X=[ht(ht(-.062,-.148,_),-.118,y)-R,ht(-.005,-.02,y)+R,T*ht(ht(.022,.022,_),.072,y)],F=[ht(ht(-.055,-.178,_),-.146,y)-R,ht(-.007,-.036,y)+R,T*ht(ht(.045,.026,_),.06,y)],H=M.pts;x(H[0],-.048,0,T*.012),x(H[1],ht(-.048,N[0],.5),N[1]*.4+.002,ht(T*.016,N[2],.55)),x(H[2],...N),x(H[3],(N[0]+X[0])/2,(N[1]+X[1])/2,(N[2]+X[2])/2),x(H[4],...X),x(H[5],...F),M.update(),A.position.copy(H[5]);let z=ii.copy(H[5]).sub(H[4]).normalize();A.quaternion.setFromUnitVectors(st(1,0,0),z).multiply(new yn().setFromAxisAngle(st(1,0,0),T*(b&&!v?1.2:.5))),A.scale.set(1,1,v?.75:d<.22?1.15:.45)}for(let{s:T,t:M,f:A}of l){let _=h.rest,y=M.pts;x(y[0],.022,-.008,T*.022),x(y[1],ht(.008,.022,_),-.016,T*ht(.032,.046,_)),x(y[2],ht(-.012,.034,_),-.02-.01*_,T*ht(.032,.052,_)),x(y[3],ht(-.026,.046,_),-.02-.018*_,T*ht(.028,.046,_)),M.update(),A.position.copy(y[3]),A.quaternion.setFromUnitVectors(st(1,0,0),ii.copy(y[3]).sub(y[2]).normalize()),A.scale.set(1,1,ht(.4,1,_))}},h}function cy(i){let n=Xt({fd:Se,f:"float a=abs(vUv.x-.5)*2.;float up=1.-a;alb=mix(vec3(.040,.040,.018),vec3(.42,.36,.15),smoothstep(.52,.80,1.-abs(vUv.x*2.-1.)));alb*=.85+.3*fbm(vW*50.);gl=.75;sil=.07;"}),s=new Oe(22,70,16,f=>.019*jo(jt(fe*Di(1,.075+f*.95)),.55)*(1-.45*f)+.0015,n,f=>1-.55*oe(f,.35,1)),r=new le,o=new Fe(1,1,60,1),a=new Ot(o,Xt({f:"alb=mix(vec3(.05,.048,.02),vec3(.16,.13,.05),abs(vUv.y-.5)*2.);tr=alb*.8;gl=.3;"})),c=Hr("vec3(.40,.32,.12)","r-.45"),l=[-1,1].map(f=>{let p=Wr(.0042,c);return p.s=f,r.add(p),p}),u=[-1,1].map(f=>{let p=new Ot(Qs(4,.024,.6,.1,.05),a.material);return p.s=f,r.add(p),p});r.add(s,a),Pn(r,0,1),r.visible=!1;let h=new es({L:.62,pos:st(8,-1.9,-3),turn:1.4,r:.03,top:.4});return Object.assign(h,{group:r,m:"away",T:V(90,300),hidden:!0,ph:0,trail:[]}),h.call=()=>{h.m==="away"&&(h.T=0,h.forced=!0)},h.go2=f=>{if(h.t+=f*0,h.clock=(h.clock||0)+f,h.m==="away"){if(r.visible=!1,h.hidden=!0,h.clock>h.T&&i.here.eel&&(i.dark>.62||h.forced)){h.forced=!1;let T=h.s=V()<.5?-1:1,M=V(-1.5,-1.9);h.pos.set(T*i.edge(M,.4),0,M),h.pos.y=se(h.pos.x,M)+.05,h.yaw=T>0?fe:0,h.v=0,h.trail=[];for(let A=0;A<200;A++)h.trail.push(st(h.pos.x+T*A*.006,h.pos.y,M));h.way=[1.1,.5,-.1,-.7,-1.3].map(A=>st(T*A,0,M+V(-.3,.25))),h.way.push(st(-T*i.edge(M-.4,.9),0,M-.4)),h.m="go",h.clock=0,r.visible=!0,h.hidden=!1}return}let p=h.way[0],g=se(h.pos.x,h.pos.z);h.toward(p),h.dir.y=Jt((g+.045-h.pos.y)*5,-.4,.4);let v=jt(h.clock*.55)>.72;if(h.go=v?.06:.42,h.nose=v?-.22:0,vc(p.x-h.pos.x,p.z-h.pos.z)<.14&&(h.way.shift(),!h.way.length)){h.m="away",h.clock=0,h.T=V(400,1200);return}h.step(f),h.trail[0].distanceTo(h.pos)>.006&&(h.trail.unshift(h.pos.clone()),h.trail.length=200),h.ph+=f*2*fe*(.35+1.7*h.v/.62);let d=s.pts,b=T=>{let M=T/.006,A=Di(198,M|0);return ge.copy(h.trail[A]).lerp(h.trail[A+1],M-A)};for(let T=0;T<22;T++){let M=T/21,A=M*.62,_=b(A).clone(),y=b(A+.02);gn.copy(_).sub(y).normalize();let R=(.006+.04*M)*Jt(.35+2.2*h.v/.62,.3,1),N=R*jt(h.ph-M*2*fe*1.35);d[T].set(_.x-gn.z*-N,_.y,_.z+gn.x*-N)}s.update();let S=o.attributes.position;for(let T=0;T<=60;T++){let M=T/60,A=.3+.7*M;s.curve.getPoint(A,ge);let _=s.rad(A)*(1+.75*oe(M,0,.15))+.008*oe(M,.85,1)*(1-oe(M,.97,1)*.9),y=A>.42?_:s.rad(A)*.8;S.setXYZ(T,ge.x,ge.y+_,ge.z),S.setXYZ(61+T,ge.x,ge.y-y,ge.z)}S.needsUpdate=!0,o.computeVertexNormals(),s.curve.getPoint(.028,ge),s.curve.getPoint(0,gn),ii.copy(gn).sub(ge).normalize();let x=-ii.z,C=ii.x;for(let T of l)T.position.set(ge.x+x*T.s*.0085,ge.y+.006,ge.z+C*T.s*.0085),T.lookAt(gn.set(T.position.x+x*T.s,T.position.y,T.position.z+C*T.s));s.curve.getPoint(.14,ge),s.curve.getPoint(.2,gn);for(let T of u)T.position.set(ge.x+x*T.s*.014,ge.y-.002,ge.z+C*T.s*.014),T.rotation.set(0,h.yaw+fe-T.s*(.5+.3*jt(h.clock*5+T.s)),.2,"YXZ"),T.scale.set(1,1,.8);v&&V()<f*1.5&&i.fx.silt(st(h.pos.x,g+.01,h.pos.z),1,.025)},h}function hy(i,t){let n=Nn([[.5,0,.02,.02,.03],[.44,0,.1,.1,.13],[.28,0,.15,.16,.19],[.1,0,.13,.13,.15],[0,.01,.07,.07,.06],[-.12,.01,.05,.05,.025],[-.35,.01,.03,.03,.01],[-.6,.01,.008,.008,.003]],20,4),s=new Fe(.62,1,20,2),r=s.attributes.position;for(let g=0;g<r.count;g++){let v=r.getX(g),m=(.31-v)/.62,d=r.getY(g)*2*.12*jo(jt(fe*Di(1,.06+m*.94)),.7);r.setXYZ(g,.02-m*.64,.01+d,0)}s.computeVertexNormals();let o=Ji([n,s]),a=Array.from({length:9},()=>[V(),0,0,0]);dn(o,"sd",4,a.flat());let c=o.attributes.sd;c.setUsage(Ei);let l=Xt({vd:"attribute vec4 sd;",v:"float s=max(0.,.12-position.x);float a=.55*s*sd.y*sin(sd.z-s*7.);vec3 q=position;q.z+=a;P=(M*vec4(q,1.)).xyz;vX=sd;",f:"float n=fbm(vL*26.);float up=vUv.y;alb=mix(vec3(.075,.080,.030),vec3(.34,.31,.18),smoothstep(.55,.85,up)*step(-.05,vL.x));alb*=.7+.6*n;alb=mix(alb,vec3(.018),smoothstep(.62,.70,fbm(vL*60.))*.8);if(vL.x<-.02){tr=vec3(.20,.17,.07);}float e=length((vL.xy-vec2(.34,.065))/vec2(.035));alb=mix(alb,vec3(.30,.22,.05),smoothstep(1.1,.9,e)*step(.09,abs(vL.z)));alb=mix(alb,vec3(.004),smoothstep(.75,.6,e)*step(.09,abs(vL.z)));gl=.4;"}),u=new Gn(o,l,9),h=new ze;u.frustumCulled=!1,u.layers.enable(1),t.add(u);let f=Le.b.clone().sub(Le.a),p=Array.from({length:9},(g,v)=>{let m={L:V(.055,.085),i:v,log:v<6,u:V(.14,.5),th:V(-.6,.7),yaw:V(6.28),go:0,wait:V(2,9),ph:0,amp:0,pos:st(),hidden:!1};return m.log||(m.x=V(-.6,.6),m.z=V(-1.5,-2)),m});return{list:p,step(g){p.forEach((v,m)=>{v.wait-=g,v.wait<0&&(v.go=V(.25,.7),v.wait=V(3,14)/i.act,v.yaw+=V(-1.4,1.4),v.sp=V(.5,1.6)),v.go>0&&(v.go-=g);let d=v.go>0?1:0;v.amp+=(d-v.amp)*Ht(g,.07),v.ph+=g*(6+46*v.amp);let b=v.amp*v.L*2.6*g;if(v.log){v.u=Jt(v.u+Qe(v.yaw)*b/3.9,.12,.55),v.th=Jt(v.th+jt(v.yaw)*b/Le.r,-.9,1);let S=h.position.copy(Le.a).addScaledVector(f,v.u);S.y+=.1*jt(v.u*fe)-.02+Qe(v.th)*Le.r*1.12+.004,S.z+=.06*jt(v.u*5)+jt(v.th)*Le.r*1.16,h.rotation.set(-v.th*0,qr(-f.z,f.x)-v.yaw*.25,.55*Qe(v.yaw*.25),"YZX")}else v.x=Jt(v.x+Qe(v.yaw)*b,-1.2,1.2),v.z=Jt(v.z-jt(v.yaw)*b,-2.4,-1.35),h.position.set(v.x,se(v.x,v.z)+v.L*.16+.004,v.z),h.rotation.set(0,v.yaw,-.1);v.pos.copy(h.position),h.scale.setScalar(v.L),h.updateMatrix(),u.setMatrixAt(m,h.matrix),c.setXYZW(m,a[m][0],v.amp*.8,v.ph,0)}),u.instanceMatrix.needsUpdate=!0,c.needsUpdate=!0}}}function uy(i,t){let e=new gs,n=[[.42,0],[.36,.07],[.2,.1],[.22,.35],[.16,.72],[.05,1],[-.02,1.04],[-.08,.98],[-.06,.9],[-.13,.88],[-.11,.78],[-.17,.72],[-.15,.4],[-.12,.12],[-.38,.17],[-.44,0]];n.forEach(([f,p],g)=>g?e.lineTo(f,p):e.moveTo(f,p)),[...n].reverse().slice(1,-1).forEach(([f,p])=>e.lineTo(f,-p));let s=new Ot(new Fs(e).rotateX(-fe/2),new me({side:Be,vertexShader:"void main(){gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}",fragmentShader:"void main(){gl_FragColor=vec4(.92);}"}));s.layers.set(2),s.frustumCulled=!1,s.visible=!1,t.add(s);let r=new le,o=Xt({fd:Se,f:"float r=sin(vUv.y*150.);alb=vec3(.62,.40,.045)*(.8+.3*fbm(vW*90.));N=bump(N,vW,.0006*r,1.);gl=.4;"}),a=Xt({f:"alb=vec3(.012);gl=.8;"}),c=Xt({fd:Se,f:"float n=fbm(vec3(vUv.x*24.,vUv.y*7.,2.));alb=vec3(.045,.028,.014)*(.6+.9*n);N=bump(N,vW,.004*n,1.);gl=.1;"}),l=[-1,1].map(f=>{let p=new le,g=new Oe(3,12,14,m=>ht(.0125,.0115,m),o);g.pts[0].set(-.03,.17,0),g.pts[1].set(-.012,.08,0),g.pts[2].set(0,0,0),g.update();let v=new Oe(3,14,18,m=>ht(.052,.018,m),c);return v.pts[0].set(-.11,.34,0),v.pts[1].set(-.065,.23,0),v.pts[2].set(-.026,.145,0),v.update(),p.add(g,v),p.toes=[[0,1],[.62,.92],[-.62,.92],[fe,.72]].map(([m,d])=>{let b=new Oe(4,16,10,x=>ht(.0098,.0062,x),o),S=new Oe(3,10,8,x=>ht(.0056,4e-4,x),a);return p.add(b,S),{a:m,l:d,t:b,c:S}}),p.position.z=f*.055,r.add(p),p});r.visible=!1,Pn(r,0,1),t.add(r);let u={L:.5,pos:st(0,9,0),hidden:!0,t:0,T:V(120,240),m:"away"},h=f=>{for(let p of l)for(let{a:g,l:v,t:m,c:d}of p.toes){let b=.062*v,S=[Qe(g),jt(g)],x=(T,M,A)=>T.set(S[0]*M,A,S[1]*M);x(m.pts[0],0,0),x(m.pts[1],b*.4,-.004-.006*f),x(m.pts[2],b*ht(.75,.62,f),ht(-.004,-.03,f)),x(m.pts[3],b*ht(1,.6,f),ht(-.012,-.054,f)),m.update();let C=m.pts[3];d.pts[0].copy(C),x(d.pts[1],b*ht(1.18,.46,f),C.y-.016),x(d.pts[2],b*ht(1.22,.26,f),C.y-ht(.034,.02,f)),d.update()}};return h(0),u.call=f=>{u.m==="away"&&(u.T=0,u.want=f)},u.step=f=>{if(u.t+=f,u.m==="away"){if(i.here.eagle&&u.t>u.T&&i.dark<.6){u.m="pass",u.t=0;let p=u.a=V(-.5,.5)+(V()<.5?fe:0);s.rotation.y=p,u.strike=!i.iced&&(u.want??V()<.35),u.want=void 0;let g=u.strike&&[...i.perch.fish].filter(v=>!v.hidden&&is(v.pos.x)<1.6&&v.pos.z>-3).sort((v,m)=>m.pos.y-v.pos.y)[0];u.fish=g||null,u.c=g?st(g.pos.x,0,g.pos.z):st(V(-.6,.6),0,V(-1.7,-2.4)),u.strike&&(u.c.z=Jt(u.c.z,-1.85,-1.4)),s.visible=!0}return}if(u.m==="pass"){let p=-4.5+u.t*8;s.position.set(u.c.x+Qe(u.a)*p,0,u.c.z-jt(u.a)*p),!u.scared&&!u.strike&&p>-1.2&&(u.scared=1,i.perch.scare(s.position.clone().setY(-.3),1.5),i.fry.scare(s.position.clone().setY(-.1),1.4),i.frog?.flee()),p>4.8&&(s.visible=!1,u.scared=0,u.strike?(u.m="gap",u.t=0,u.fish&&!u.fish.hidden&&(u.lure=u.fish)):(u.m="away",u.t=0,u.T=V(260,620)))}else if(u.m==="gap"){let p=u.lure;p&&!p.hidden&&(p.busy=.2,p.dir.set(u.c.x-p.pos.x,-.17-p.pos.y,u.c.z-p.pos.z).normalize(),p.go=1.6),u.t>2.4&&(u.m="grab",u.t=0,u.b=V()<.5?0:fe,p&&!p.hidden&&vc(p.pos.x-u.c.x,p.pos.z-u.c.z)<.7?(u.c.set(p.pos.x,0,p.pos.z),u.catch=p):u.catch=null,r.visible=!0,s.visible=!0)}else if(u.m==="grab"){let p=u.t/.62,g=-.3*jt(fe*Jt(p,0,1))+.1*(1-2*Di(1,is(p-.5)*2)),v=(p-.5)*.85,m=st(Qe(u.b),0,-jt(u.b));if(r.rotation.set(0,u.b,ht(.75,-.55,p),"YZX"),r.position.set(u.c.x+m.x*v,Di(.22,.2+g*1.35),u.c.z+m.z*v),h(oe(p,.42,.56)),s.position.set(u.c.x+m.x*v*1.3,0,u.c.z+m.z*v*1.3),s.rotation.y=u.b,!u.hit&&p>.16&&(u.hit=1,hn(r.position.x,r.position.z,4),i.fx.bubbles(r.position.clone().setY(-.06),90,.11,.0075),i.scare(r.position,1.7),i.frog?.flee()),p>.2&&p<.8&&V()<.7&&i.fx.bubbles(r.position,5,.06,.005),u.catch&&p>.5){let d=u.catch;d.busy=.3,d.go=0,d.pos.copy(r.position).y-=.055,d.yaw=u.b,d.pitch=.1,d.amp=1.2,d.phase+=f*60}p>1.15&&(u.catch&&i.eat(u.catch),hn(r.position.x,r.position.z,3),r.visible=s.visible=!1,u.hit=u.scared=0,u.m="away",u.t=0,u.T=V(300,700))}},u}function fy(i){let e=Array.from({length:7},()=>({x:V(-1.4,1.2),z:V(-1.2,-2.6),a:V(6.28),v:0,w:V(3),s:V(.8,1.2)})),n=new he,s=[],r=(c,l,u,h,f)=>{let p=vc(u-c,h-l),g=-(h-l)/p*f,v=(u-c)/p*f;s.push(c-g,0,l-v,u-g,0,h-v,u+g,0,h+v,c-g,0,l-v,u+g,0,h+v,c+g,0,l+v)};r(-.006,0,.006,0,.0012);for(let c of[-1,1]){r(.001,0,.01,c*.013,3e-4),r(-.002,0,-.014,c*.012,3e-4),r(.004,0,.01,c*.004,3e-4);for(let[l,u]of[[.01,.013],[-.014,.012],[.01,.004]])for(let h=0;h<6;h++){let f=h/6*2*fe,p=(h+1)/6*2*fe,g=.0022;s.push(l,0,c*u,l+Qe(f)*g,0,c*u+jt(f)*g,l+Qe(p)*g,0,c*u+jt(p)*g)}}n.setAttribute("position",new Ft(s,3)),n.setAttribute("normal",new Ft(s.map((c,l)=>l%3===1?-1:0),3)),n.setAttribute("uv",new Ft(new Float32Array(s.length/3*2),2));let o=new Gn(n,Xt({f:"if(uMir>1.5){gl_FragColor=vec4(.8);return;}alb=vec3(.02,.016,.010);gl=.1;"}),7),a=new ze;return o.frustumCulled=!1,o.layers.enable(2),i.add(o),{mesh:o,step(c){o.visible&&(e.forEach((l,u)=>{l.w-=c,l.w<0&&(l.w=V(.5,3.5),l.v=V(.25,.6),l.a+=V(-.9,.9),vc(l.x,l.z+1.9)>1.3&&(l.a=qr(-(-1.9-l.z),-l.x)),hn(l.x,l.z,.16)),l.v*=ry(-c*4.5),l.x+=Qe(l.a)*l.v*c,l.z-=jt(l.a)*l.v*c,a.position.set(l.x,-.0015,l.z),a.rotation.y=l.a,a.scale.setScalar(l.s),a.updateMatrix(),o.setMatrixAt(u,a.matrix)}),o.instanceMatrix.needsUpdate=!0)}}}function ep(i,t){let e=t.loon=oy(t),n=t.turtle=ay(t),s=t.frog=ly(t),r=t.eel=cy(t),o=t.eagle=uy(t,i),a=t.beaver=Qd(t),c=hy(t,i),l=fy(i);for(let u of[e,n,s,r,a])i.add(u.group);return{calls:{Loon:()=>t.here.loon&&e.call(),"Painted turtle":()=>t.here.turtle&&n.call(),Bullfrog:()=>t.here.frog&&s.call(),Eagle:()=>t.here.eagle&&o.call(!0),"Eel (night)":()=>t.here.eel&&r.call(),Beaver:()=>a.call()},bodies:()=>[e,n,r,a,a.hidden?a:a.rear],season(u){let h=t.here,f=p=>{p.m="away",p.t=0,p.hidden=!0,p.group.visible=!1};l.mesh.visible=h.striders,h.loon||(f(e),e.under=!1),h.turtle?n.m==="sleep"&&(f(n),n.T=V(8,30)):u.water<=8?n.sleep():f(n),h.frog?s.m==="sleep"&&(s.m="float",s.t=0,s.T=V(25,45),s.pos.set(s.spot[0],-.018,s.spot[1])):(s.m="sleep",s.t=0,s.v=0,s.pos.set(-.62,se(-.62,-1.42)+.022,-1.42),s.yaw=.4),a.away(),!h.eel&&r.m!=="away"&&(r.m="away",r.clock=0)},step(u,h){e.step(u),n.step(u),s.step(u),r.go2(u),o.step(u),a.step(u),c.step(u),l.step(u)}}}var{sin:xc,cos:yc,PI:dy,hypot:np,max:py,min:NM,tan:my,abs:ip}=Math,tr=class{constructor(t,e,n,s=1,r=e,o=.3){let a=kd(e,s),c=Wd(t,r,a);c.body.uniforms.uLen.value=o,this.n=n,this.A=[4,4,4].map(l=>new Cn(new Float32Array(n*l),l).setUsage(Ei)),this.group=new le,this.meshes=[a.body,a.fins].map((l,u)=>{["iA","iB","iC"].forEach((f,p)=>l.setAttribute(f,this.A[p]));let h=new Gn(l,u?c.fins:c.body,n);return h.frustumCulled=!1,h.renderOrder=u?5:0,h.layers.enable(1),u?h.instanceMatrix=this.im:this.im=h.instanceMatrix,this.group.add(h),h}),this.im.setUsage(Ei),this.mats=c}set(t,e,n,s,r){this.meshes[0].setMatrixAt(t,e),this.A[0].setXYZW(t,...n),this.A[1].setXYZW(t,...s),this.A[2].setXYZW(t,...r)}flush(){this.im.needsUpdate=!0;for(let t of this.A)t.needsUpdate=!0}};function gy(i,t,e,n){let s=new tr(t,n==="fry"?"bass":n,1,1,n),r=new ze,o=+(e.get("len")||.5);return s.mats.body.uniforms.uLen.value=o,i.add(s.group),{season(){},weather(){},names:[],here:()=>!0,call(){},step(a,c){r.position.set(+(e.get("x")||0),+(e.get("y")||-1),+(e.get("z")||-.62)),r.rotation.set(0,+(e.get("yaw")||0),0),r.scale.setScalar(o),r.updateMatrix(),s.set(0,r.matrix,[c*4,+(e.get("amp")||.3),+(e.get("bend")||0),0],[+(e.get("jaw")||0),+(e.get("gill")||0),c*6,+(e.get("fin")||1)],[.3,.8,+(e.get("pec")||.7),.5]),s.flush()}}}function sp(i,t,e,n){if(e.get("model")&&!e.get("model").startsWith("_"))return gy(i,n,e,e.get("model"));let s=new dc;i.add(s);let r=[new js(.47,0),null,new js(.23,2)],o={bass:r,fx:s,dark:0,act:1,gloom:0,iced:!1,here:{},t:0,edge:(M,A=.5)=>ip(M)*my(t.fov*dy/360)*t.aspect+A};o.perch=new Zo(16,M=>new es({L:V(.165,.235),pos:st(-4.5+V(-.4,.4),-1.1+V(-.2,.2),-3.2+V(-.4,.4)),glide:!0,turn:2.4,tau:.18,breath:1.4,stride:.68,tone:.3+.5*V()}),{sep:1.05,spread:.55,speed:1.35,feed:.035,align:1.1,brain:Jd(()=>{let M=V()<.5?1:-1,A=V()<.45?-1.9:-2.7,_=o.perch.depth||0;return[[M*-o.edge(-3.4,.4),-1,-3.4],[M*-.9,V(-1.35,-.8),A-.3],[M*.6,V(-1.3,-.7),A],...V()<.4?[[M*1.1,-1.1,-3.4],[M*-.5,-1.3,-3.2],[M*.8,-.9,-2.6]]:[],[M*o.edge(-3,.9),-1.1,-3.2],...V()<.35?[[M*o.edge(-4.2,.8),-1.4,-4.6]]:[]].map(([y,R,N])=>[y,R+_,N])})});let a=[[[-1,-.5,-1.95],[-1.45,-.38,-2.3],[-.65,-.62,-1.7],[-1.9,-.6,-2.6],[-.3,-.45,-2.1]],[[1.5,-.55,-2.9],[1.05,-.75,-2.3],[.4,-.45,-2.4],[1.9,-.5,-2.6]],[[-.45,-1.25,-1.6],[-1.05,-1.15,-2.1],[.3,-1.38,-1.7],[-3.1,-1.25,-2.7],[-.2,-1.05,-2.3]]],c=[[[-.35,-1.74,-2.5],[-.6,-1.76,-2.3]],[[.95,-1.7,-2.55],[1.15,-1.66,-2.7]]],l=a.map((M,A)=>new Zo([42,36,90][A],()=>Object.assign(new es({L:A<2?V(.03,.046):V(.022,.03),pos:st(...M[0]).add(st(V(-.2,.2),V(-.1,.1),V(-.2,.2))),turn:5,tau:.09,breath:2.4,stride:.7,accel:.15,glide:!0,top:.03}),{near:!0}),{sep:A<2?1:.85,spread:A<2?.24:.17,speed:A<2?1.6:2.6,feed:.12,align:A<2?.8:.3,brain(_,y,R){(!R.next||R.t>R.next)&&(R.next=R.t+(A<2?V(12,34):V(28,60)),R.to=st(...Ks(R.deep&&A<2?c[A]:M))),R.goal.lerp(h.copy(R.to).add(st(.12*xc(R.t*.4),.05*xc(R.t*.3),.1*yc(R.t*.35))),1-Math.exp(-_*(R.panic>.3?2:A<2?.22:.1)))}})),u=o.brood=l[2];r[1]=o.father=new pc(.36,1,u),o.fry={fish:l.flatMap(M=>M.fish),scare:(M,A)=>l.forEach(_=>_.scare(M,A)),step:(M,A)=>l.forEach(_=>_.step(M,A))};let h=st();o.sunfish=new mc(.155);let f=[[new tr(n,"bass",3,1,"bass",.4),r],[new tr(n,"wperch",16,.75,"wperch",.2),o.perch.fish],[new tr(n,"bass",168,.32,"fry",.04),o.fry.fish],[new tr(n,"sunfish",1,1,"sunfish",.16),[o.sunfish]]];f.forEach(([M])=>i.add(M.group)),o.prey=(M,A,_=M.L*.34)=>{let y,R=A,N=M.heading(st());for(let X of[...o.fry.fish,...o.perch.fish,...o.extra||[]]){if(X.hidden||X.L>_)continue;let F=X.pos.distanceTo(M.pos);F<R&&h.copy(X.pos).sub(M.pos).dot(N)>F*.1&&(R=F,y=X)}return y},o.eat=M=>{M.hidden=!0,M.gone=V(60,140),M.eaten?.()},o.scare=(M,A,_)=>{if(o.fry.scare(M,A),(!_||_.L>.3)&&o.perch.scare(M,A),!_)for(let y of[...r,o.sunfish])y.pos.distanceTo(M)<A*.75&&y.flee(M,.7)};let p=ep(i,o,e),g=[...r],v=()=>f.flatMap(M=>M[1]),m=new Uo,d=new Ct(9,9),b={x:0,y:0,t:0,v:0};addEventListener("pointermove",M=>{let A=performance.now(),_=np(M.clientX-b.x,M.clientY-b.y)/py(8,A-b.t);b.v=b.v*.6+_*.4,Object.assign(b,{x:M.clientX,y:M.clientY,t:A}),d.set(M.clientX/innerWidth*2-1,1-M.clientY/innerHeight*2)});let S=()=>{if(b.v<.9||performance.now()-b.t>120){b.v*=.9;return}m.setFromCamera(d,t);let M=st();for(let A of v()){if(A.hidden)continue;m.ray.closestPointToPoint(A.pos,M);let _=M.distanceTo(A.pos),y=M.distanceTo(t.position);_<.1+A.L*.55&&y<3.6&&A.flee(M,.55)}o.beaver.hidden||(m.ray.closestPointToPoint(o.beaver.pos,M),M.distanceTo(o.beaver.pos)<.3&&o.beaver.startle())},x={"Largemouth bass":()=>{let M=r[0];M.way=[st(-.7,-1,-1.7),st(.5,-1.15,-1.45)],M.pace=.7,M.spot=M.spot,M.mood("move"),M.way.push(st(M.spot[0],M.spot[1],M.spot[2]))},"White perch":()=>{let M=o.perch,A=M.at.x<0?-1:1;if(np(M.at.x,M.at.z)>3.6){let _=st(A*o.edge(-3,.5),-1.1,-3);M.fish.forEach(y=>y.pos.add(h.copy(_).sub(M.at))),M.goal.copy(_),M.at.copy(_)}M.way=[st(A*.9,-1.05,-2.3),st(-A*.5,-.95,-1.95),st(-A*o.edge(-3,1.2),-1.1,-3.2)]},Pumpkinseed:()=>{o.here.sunfish&&o.sunfish.call()},"Father bass":()=>{if(o.here.nest){let y=o.father;y.settle(o),y.rest=-1,y.calm=0;return}if(!o.here.brood)return;let M=u,A=M.at.x<0?-1:1,_=o.edge(-2,.15);if(ip(M.at.x)>_){let y=st(A*_,-1.2,-2.1).sub(M.at);M.fish.forEach(R=>R.pos.add(y)),M.at.add(y),M.goal.copy(M.at),o.father.pos.add(y)}M.to=st(-.25,-1.15,-1.45),M.next=M.t+45},"Bass hunts":()=>{if(!o.here.hunt)return;let M=r[0];M.hunger=1.3;let A=o.fry.fish.filter(_=>!_.hidden).sort((_,y)=>_.pos.distanceTo(M.pos)-y.pos.distanceTo(M.pos))[0];A&&(M.prey=A,M.mood("stalk",14))},...p.calls},C={Pumpkinseed:"sunfish","Father bass":"father","Bass hunts":"hunt",Loon:"loon","Painted turtle":"turtle",Bullfrog:"frog",Eagle:"eagle","Eel (night)":"eel"},T=At.uOcc.value;return{W:o,calls:x,names:Object.keys(x),call:M=>x[M]?.(),here:M=>o.here[C[M]]!==!1,weather(M){o.dark=M.dark,o.gloom=Jt(M.cloud*.6+M.rain*.6,0,1)*(1-o.dark),o.rain=M.rain},season(M,A){let _=M.doy,y=(O,U)=>_>=O&&_<=U,R=o.here;o.iced=M.iced,o.autumn=y(258,334),o.leafy=y(135,300),o.act=Jt((M.water-2)/16,.16,1),R.loon=y(102,305)&&!M.iced,R.turtle=y(92,296)&&M.water>8,R.frog=y(116,288)&&M.water>9.5,R.striders=y(110,300)&&!M.iced,R.sunfish=M.water>14,R.eel=M.water>7,R.nest=y(136,164),R.brood=y(165,197),R.father=R.nest||R.brood,R.hunt=o.act>.3,R.eagle=!M.iced||M.snow<.7;let N=JSON.stringify([R,M.iced,o.act<.4,y(165,262),y(263,318)]);if(A&&N===o.key)return;o.key=N;let X=[-.42,-2.62];At.uNest.value.set(...X,R.nest?1:0),o.father.family=R.nest?"nest":R.brood?"brood":null,u.off=!R.brood,R.nest?u.at.set(X[0],se(...X)+.13,X[1]):R.brood&&(u.goal.set(-.45,-1.25,-1.6),u.at.copy(u.goal),u.next=0);let F=u.at.clone(),H=y(165,262)?1:y(263,318)?.5:_>318||_<100?.22:.14,z=o.act<.4;l.forEach((O,U)=>{O.off=U===2&&!R.brood,O.deep=z,O.next=0,O.fish.forEach((Q,Z)=>{Q.L0??(Q.L0=Q.L),Q.L=Q.L0*(U<2?M.growth:1),Q.r=Q.L*.16,Q.out=O.off||U<2&&Z>=Math.ceil(O.fish.length*H),Q.hidden=Q.out,Q.gone=0,Q.alarm=0;let J=U<2&&z?c[U][0]:a[U][0];Q.pos.set(J[0]+V(-.2,.2),J[1]+V(-.08,.08),J[2]+V(-.2,.2))});let K=U<2&&z?c[U][0]:a[U][0];U<2&&(O.goal.set(...K),O.at.copy(O.goal))}),u.at.copy(F),u.goal.copy(F),o.perch.depth=z?-.42:0,o.perch.way=[];for(let O of r)O.settle(o);p.season(M)},freeCam(M){if(e.has("follow")){let X={...o,bass:r[0],perch:o.perch.fish[0],fry:o.fry.fish[0]}[e.get("follow")],F=+(e.get("d")||.8),H=+(e.get("a")||1.57)+(e.has("rel")?X.yaw:0),z=+(e.get("e")||-.2);M.position.set(X.pos.x+F*yc(H)*yc(z),X.pos.y+F*xc(z),X.pos.z+F*xc(H)*yc(z)),M.lookAt(X.pos),M.updateMatrixWorld();return}let[A,_,y,R,N]=e.get("free").split(",").map(Number);M.position.set(A,_,y),M.rotation.set(N||0,R||0,0,"YXZ"),M.updateMatrixWorld()},step(M,A){o.t=A,S();for(let y of g)y.think(M,o),y.step(M);if(o.sunfish.think(M,o),o.sunfish.step(M),o.rain>.25&&!o.iced&&V()<o.rain*M*45){let y=-.7-2.6*V(),R=V(-1,1)*o.edge(y,0);s.add(st(R,-.02-.03*V(),y),st(0,-.16,0),V(6e-4,.0019),5,0)}o.perch.step(M,o),o.fry.step(M,o),p.step(M,A),s.step(M);for(let y of r)!y.brood&&y.v/y.L>1.6&&o.fry.scare(y.pos,y.L*.9);for(let[y,R]of f)R.forEach((N,X)=>N.write(y,X)),y.flush();let _=[...g,...p.bodies()];for(let y=0;y<10;y++){let R=_[y];R&&!R.hidden?T[y].set(R.pos.x,R.pos.y,R.pos.z,R.L*.3):T[y].set(0,50,0,.1)}}}}function rp({world:i,life:t,change:e}){let n=document.getElementById("ui");if(!t.names.length)return;let s=(x,C={},...T)=>{let M=Object.assign(document.createElement(x),C);return M.append(...T),M},r=x=>{let C=Math.round(x*60)%1440,T=Math.floor(C/60);return`${T%12||12}:${String(C%60).padStart(2,"0")} ${T<12?"am":"pm"}`},o=x=>Math.round(x*9/5+32)+" \xB0F",a=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],c=s("output",{id:"status"}),l=(x,C)=>{let T=s("select",{onchange:()=>e(x,T.value)},s("option",{value:"now",textContent:"Now"}),...Object.entries(C).map(([M,{name:A}])=>s("option",{value:M,textContent:A})));return T},u=l("season",Wo),h=l("weather",ys),f=s("output"),p=s("input",{type:"range",min:0,max:24,step:.05,oninput:()=>{e("hour",+p.value),m()}}),g=s("button",{type:"button",textContent:"Everything now",onclick:()=>{e("hour","now"),e("weather","now"),i.season!=="now"&&e("season","now")}}),v=t.names.map(x=>s("button",{type:"button",textContent:x,onclick:()=>t.call(x)}));n.append(c,s("div",{className:"row"},s("label",{},"Season",u),s("label",{},"Weather",h),s("label",{},"Time",p,f),g),s("div",{className:"row"},...v,s("span",{textContent:"H hides this bar"})));function m(){let x=Or(),C=i.live,T=i.season==="now"&&i.weather==="now"&&i.hour==="now",M=i.env;u.value=i.season,h.value=i.weather,(document.activeElement!==p||i.hour==="now")&&(p.value=i.h),f.textContent=i.hour==="now"?"Now":r(i.h),g.disabled=T;for(let _ of h.options)_.disabled=_.value!=="now"&&!i.allowed(_.value);v.forEach((_,y)=>{_.disabled=!t.here(t.names[y]),_.title=_.disabled?"Not here in this season":"",_.ariaLabel=t.names[y]});let A=M.iced?`ice ${Math.max(1,Math.round(M.ice*39.4))} in`:`water ${o(M.water)}`;c.textContent=[T?"Now at Lily Pond":i.season==="now"?"Lily Pond":Wo[i.season].name,`${i.season==="now"?`${a[x.month-1]} ${x.day}, `:""}${r(i.h)}`,i.weather!=="now"?ys[i.weather].name.toLowerCase():C?`${C.name}${i.season==="now"?", "+o(C.air):""}`:i.failed?"no weather data, typical weather":"weather loads",A].join(" \xB7 ")}i.onChange=m,m(),setInterval(m,5e3),n.append(s("a",{href:"https://open-meteo.com/",target:"_blank",rel:"noreferrer",textContent:"Weather data: Open-Meteo"}));let d,b=!1,S=()=>{b||(n.classList.remove("off"),document.body.style.cursor="",clearTimeout(d),d=setTimeout(()=>{!n.matches(":hover")&&!n.contains(document.activeElement)?(n.classList.add("off"),document.body.style.cursor="none"):S()},5e3))};addEventListener("pointermove",S),addEventListener("keydown",x=>{x.key.toLowerCase()==="h"&&!x.metaKey&&!x.ctrlKey&&(b=!b,n.classList.toggle("off",b)),S()}),n.addEventListener("click",x=>{x.target.tagName==="BUTTON"&&x.target.blur()});for(let x of[u,h,p])x.addEventListener("change",()=>x.blur());S()}var ws=new URLSearchParams(location.search),Ms=document.querySelector("canvas"),Ge=new Jl({canvas:Ms,antialias:!1,powerPreference:"high-performance",stencil:!1});Ge.outputColorSpace=Vi;Ge.toneMapping=ui;Ge.autoClear=!1;var Ve=new tn(52,1,.06,60),Yr=new En,lp=new jl,si=new tn,Mc=new Ne(4,4,{type:ti,samples:2}),cp=new ve,du=new Ne(1024,1024,{generateMipmaps:!0,minFilter:Xe,depthBuffer:!1});At.tMask.value=du.texture;var hp=new Mi(new Uint8Array(4),1,1);hp.needsUpdate=!0;var ia=new Rn(-Fr/2,Fr/2,Fr/2,-Fr/2,.1,30);ia.position.set(At.uMaskC.value.x,12,At.uMaskC.value.y);ia.up.set(0,0,-1);ia.lookAt(At.uMaskC.value.x,0,At.uMaskC.value.y);ia.layers.set(2);Ve.layers.set(0);si.layers.set(1);var ta=new rc(Ge,Ve);Yr.add(Rd(),Cd(Mc.texture,cp),Fd(Ge),zd());var Zr=sp(Yr,Ve,ws,Ge),pu=Math.min(devicePixelRatio||1,1.3),up=0,vi=pu,_c=0,hu=0,uu=15,fu=!1,ea=!1,gi=+(ws.get("t")||40),vu=ws.has("manual"),Ss=new Ql(ws,(i,t)=>queueMicrotask(()=>Zr.season(i,t))),mu=ta.final.mat.uniforms;function Sc(i){let t=Ss.step(i);mu.exposure.value=Ss.exposure,mu.night.value=Ss.night,Zr.weather(t)}var op=ws.has("clear")&&(()=>{At.uC.value.setScalar(.02),At.uKd.value.setScalar(.02),At.uScat.value.setScalar(.004),mu.exposure.value=.62});function fp(){let i=innerWidth,t=innerHeight;Ge.setPixelRatio(vi),Ge.setSize(i,t,!1),Ve.aspect=i/t,Ve.fov=i<t?84:70,up=i<t?.13:0,Ve.updateProjectionMatrix(),At.uPx.value=2*Math.tan(Ve.fov*Math.PI/360)/(t*vi);let e=Math.round(i*vi),n=Math.round(t*vi);ta.size(e,n),Mc.setSize(e>>1,n>>1)}addEventListener("resize",()=>{ea=!0});fp();Ms.addEventListener("webglcontextrestored",()=>location.reload());function na(){ea&&(ea=!1,fp()),At.uTime.value=gi,Ve.position.set(.012*Math.sin(gi*.23),-1.12+.01*Math.sin(gi*.31),.012*Math.sin(gi*.17)),Ve.rotation.set(.25+.003*Math.sin(gi*.27),up+.004*Math.sin(gi*.19),.003*Math.sin(gi*.21)),Ve.updateMatrixWorld(),(ws.has("free")||ws.has("follow"))&&Zr.freeCam?.(Ve),lp.render(Ge),Ge.setClearColor(0,0),At.uMir.value=2,At.tMask.value=hp,Ge.setRenderTarget(du),Ge.clear(),Ge.render(Yr,ia),At.tMask.value=du.texture,si.position.set(Ve.position.x,-Ve.position.y,Ve.position.z),si.rotation.set(-Ve.rotation.x,Ve.rotation.y,-Ve.rotation.z),si.fov=Ve.fov,si.aspect=Ve.aspect,si.near=.06,si.far=30,si.updateProjectionMatrix(),si.updateMatrixWorld(),cp.multiplyMatrices(si.projectionMatrix,si.matrixWorldInverse),At.uMir.value=1,Ge.setRenderTarget(Mc),Ge.clear(),Ge.render(Yr,si),At.uMir.value=0,Ge.setRenderTarget(ta.main),Ge.clear(),Ge.render(Yr,Ve),ta.finish(null)}function vy(i){na();let t=document.querySelector(".old"),e=document.createElement("canvas"),n=e.getContext("2d");e.className="old",e.width=Ms.width,e.height=Ms.height,n.drawImage(Ms,0,0),t&&(n.globalAlpha=+getComputedStyle(t).opacity,n.drawImage(t,0,0,e.width,e.height),t.remove()),Ms.after(e),Ss.set("season",i);for(let s=0;s<6;s++)Sc(1);requestAnimationFrame(()=>requestAnimationFrame(()=>{e.style.opacity=0,setTimeout(()=>e.remove(),1e3)}))}function dp(i){gi+=i,At.uTime.value=gi,Sc(i),op&&op(),Zr.step(i,gi)}(!vu||ws.has("ui"))&&rp({world:Ss,life:Zr,change(i,t){i==="season"?vy(t):Ss.set(i,t)}});var ap=0,Qo=0,bc=0,gu=16;function pp(i){requestAnimationFrame(pp);let t=i-ap,e=Math.min(.05,t/1e3||.016);ap=i,t>400&&(Qo=bc=_c=0),dp(e),na(),Qo+=e,bc++,Qo>2&&(gu=Qo/bc*1e3,Qo=0,bc=0,gu>21?(hu=0,++_c>1&&(_c=0,fu&&(uu=Math.min(450,uu*4)),fu=!1,vi>.6&&(vi=Math.max(.6,vi*.86),ea=!0))):(_c=0,++hu>uu&&vi<pu&&(hu=0,fu=!0,vi=Math.min(pu,vi*1.1),ea=!0)))}window.pond={scene:Yr,gl:Ge,post:ta,mirRT:Mc,caustics:lp,draw:na,ready:!0,life:Zr,world:Ss,cam:Ve,U:At,sim(i){for(let t=0,e=Math.round(i*60);t<e;t++)dp(1/60);return na(),gi},stats:()=>({ms:gu,scale:vi,calls:Ge.info.render.calls})};if(!vu){Ms.style.opacity=0;let i=()=>{Ms.style.opacity=1};Promise.race([Ss.loaded,new Promise(t=>setTimeout(t,3e3))]).then(()=>{for(let t=0;t<6;t++)Sc(1);setTimeout(i,60)})}vu?queueMicrotask(()=>{for(let i=0;i<6;i++)Sc(1);na()}):requestAnimationFrame(pp);})();
