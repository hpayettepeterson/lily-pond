(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var bd=0,vu=1,wd=2;var xu=1,Md=2,ji=3,Fi=0,tn=1,Et=2,bs=0,rr=1,dr=2,yu=3,_u=4,Qi=5,Ws=100,Sd=101,Td=102,Ad=103,Ed=104,Cd=200,ws=201,Rd=202,Pd=203,eo=204,Yi=205,Id=206,Ld=207,Dd=208,Nd=209,Fd=210,Ud=211,zd=212,kd=213,Od=214,ec=0,tc=1,nc=2,or=3,ic=4,sc=5,rc=6,oc=7,bu=0,Bd=1,Vd=2,Ui=0,Gd=1,Hd=2,Wd=3,Xd=4,qd=5,Yd=6,$d=7;var wu=300,pr=301,mr=302,ac=303,lc=304,Ca=306,Bn=1e3,Xi=1001,Cl=1002,Vn=1003,Zd=1004;var Ra=1005;var Rt=1006,cc=1007;var Gt=1008;var yi=1009,Mu=1010,Su=1011,fo=1012,hc=1013,es=1014,li=1015,Dn=1016,uc=1017,fc=1018,po=1020,Tu=35902,Au=35899,Eu=1021,Cu=1022,un=1023,to=1026,mo=1027,go=1028,dc=1029,Ru=1030,pc=1031;var mc=1033,Pa=33776,Ia=33777,La=33778,Da=33779,gc=35840,vc=35841,xc=35842,yc=35843,_c=36196,bc=37492,wc=37496,Mc=37808,Sc=37809,Tc=37810,Ac=37811,Ec=37812,Cc=37813,Rc=37814,Pc=37815,Ic=37816,Lc=37817,Dc=37818,Nc=37819,Fc=37820,Uc=37821,zc=36492,kc=36494,Oc=36495,Bc=36283,Vc=36284,Gc=36285,Hc=36286;var ta=2300,Rl=2301,El=2302,ou=2400,au=2401,lu=2402;var Jd=3200,Kd=3201;var jd=0,Qd=1,zi="",si="srgb",vs="srgb-linear",na="linear",Mt="srgb";var sr=7680;var cu=519,ep=512,tp=513,np=514,Pu=515,ip=516,sp=517,rp=518,op=519,Pl=35044,ts=35048;var Iu="300 es",Ni=2e3,ia=2001;var xs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yf=1234567,Ko=Math.PI/180,no=180/Math.PI;function qi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[e&255]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[t&63|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function Lu(i,e){return(i%e+e)%e}function wm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Mm(i,e,t){return i!==e?(t-i)/(e-i):0}function jo(i,e,t){return(1-t)*i+t*e}function Sm(i,e,t,n){return jo(i,e,1-Math.exp(-t*n))}function Tm(i,e=1){return e-Math.abs(Lu(i,e*2)-e)}function Am(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Em(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Cm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Rm(i,e){return i+Math.random()*(e-i)}function Pm(i){return i*(.5-Math.random())}function Im(i){i!==void 0&&(Yf=i);let e=Yf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Lm(i){return i*Ko}function Dm(i){return i*no}function Nm(i){return(i&i-1)===0&&i!==0}function Fm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Um(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function zm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),h=o(t/2),l=r((e+n)/2),u=o((e+n)/2),f=r((e-n)/2),m=o((e-n)/2),c=r((n-e)/2),v=o((n-e)/2);switch(s){case"XYX":i.set(a*u,h*f,h*m,a*l);break;case"YZY":i.set(h*m,a*u,h*f,a*l);break;case"ZXZ":i.set(h*f,h*m,a*u,a*l);break;case"XZX":i.set(a*u,h*v,h*c,a*l);break;case"YXY":i.set(h*c,a*u,h*v,a*l);break;case"ZYZ":i.set(h*v,h*c,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Di(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function wt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Nn={DEG2RAD:Ko,RAD2DEG:no,generateUUID:qi,clamp:ut,euclideanModulo:Lu,mapLinear:wm,inverseLerp:Mm,lerp:jo,damp:Sm,pingpong:Tm,smoothstep:Am,smootherstep:Em,randInt:Cm,randFloat:Rm,randFloatSpread:Pm,seededRandom:Im,degToRad:Lm,radToDeg:Dm,isPowerOfTwo:Nm,ceilPowerOfTwo:Fm,floorPowerOfTwo:Um,setQuaternionFromProperEuler:zm,normalize:wt,denormalize:Di},De=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ln=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let h=n[s+0],l=n[s+1],u=n[s+2],f=n[s+3],m=r[o+0],c=r[o+1],v=r[o+2],p=r[o+3];if(a===0){e[t+0]=h,e[t+1]=l,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=m,e[t+1]=c,e[t+2]=v,e[t+3]=p;return}if(f!==p||h!==m||l!==c||u!==v){let g=1-a,d=h*m+l*c+u*v+f*p,_=d>=0?1:-1,b=1-d*d;if(b>Number.EPSILON){let A=Math.sqrt(b),T=Math.atan2(A,d*_);g=Math.sin(g*T)/A,a=Math.sin(a*T)/A}let x=a*_;if(h=h*g+m*x,l=l*g+c*x,u=u*g+v*x,f=f*g+p*x,g===1-a){let A=1/Math.sqrt(h*h+l*l+u*u+f*f);h*=A,l*=A,u*=A,f*=A}}e[t]=h,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],h=n[s+1],l=n[s+2],u=n[s+3],f=r[o],m=r[o+1],c=r[o+2],v=r[o+3];return e[t]=a*v+u*f+h*c-l*m,e[t+1]=h*v+u*m+l*f-a*c,e[t+2]=l*v+u*c+a*m-h*f,e[t+3]=u*v-a*f-h*m-l*c,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,h=Math.sin,l=a(n/2),u=a(s/2),f=a(r/2),m=h(n/2),c=h(s/2),v=h(r/2);switch(o){case"XYZ":this._x=m*u*f+l*c*v,this._y=l*c*f-m*u*v,this._z=l*u*v+m*c*f,this._w=l*u*f-m*c*v;break;case"YXZ":this._x=m*u*f+l*c*v,this._y=l*c*f-m*u*v,this._z=l*u*v-m*c*f,this._w=l*u*f+m*c*v;break;case"ZXY":this._x=m*u*f-l*c*v,this._y=l*c*f+m*u*v,this._z=l*u*v+m*c*f,this._w=l*u*f-m*c*v;break;case"ZYX":this._x=m*u*f-l*c*v,this._y=l*c*f+m*u*v,this._z=l*u*v-m*c*f,this._w=l*u*f+m*c*v;break;case"YZX":this._x=m*u*f+l*c*v,this._y=l*c*f+m*u*v,this._z=l*u*v-m*c*f,this._w=l*u*f-m*c*v;break;case"XZY":this._x=m*u*f-l*c*v,this._y=l*c*f-m*u*v,this._z=l*u*v+m*c*f,this._w=l*u*f+m*c*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],h=t[9],l=t[2],u=t[6],f=t[10],m=n+a+f;if(m>0){let c=.5/Math.sqrt(m+1);this._w=.25/c,this._x=(u-h)*c,this._y=(r-l)*c,this._z=(o-s)*c}else if(n>a&&n>f){let c=2*Math.sqrt(1+n-a-f);this._w=(u-h)/c,this._x=.25*c,this._y=(s+o)/c,this._z=(r+l)/c}else if(a>f){let c=2*Math.sqrt(1+a-n-f);this._w=(r-l)/c,this._x=(s+o)/c,this._y=.25*c,this._z=(h+u)/c}else{let c=2*Math.sqrt(1+f-n-a);this._w=(o-s)/c,this._x=(r+l)/c,this._y=(h+u)/c,this._z=.25*c}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,h=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*h,this._y=s*u+o*h+r*a-n*l,this._z=r*u+o*l+n*h-s*a,this._w=o*u-n*a-s*h-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let h=1-a*a;if(h<=Number.EPSILON){let c=1-t;return this._w=c*o+t*this._w,this._x=c*n+t*this._x,this._y=c*s+t*this._y,this._z=c*r+t*this._z,this.normalize(),this}let l=Math.sqrt(h),u=Math.atan2(l,a),f=Math.sin((1-t)*u)/l,m=Math.sin(t*u)/l;return this._w=o*f+this._w*m,this._x=n*f+this._x*m,this._y=s*f+this._y*m,this._z=r*f+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($f.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($f.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,h=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+h*l+o*f-a*u,this.y=n+h*u+a*l-r*f,this.z=s+h*f+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,h=t.z;return this.x=s*h-r*a,this.y=r*o-n*h,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Uh.copy(this).projectOnVector(e),this.sub(Uh)}reflect(e){return this.sub(Uh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Uh=new X,$f=new Ln,st=class i{constructor(e,t,n,s,r,o,a,h,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,h,l)}set(e,t,n,s,r,o,a,h,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=h,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],h=n[6],l=n[1],u=n[4],f=n[7],m=n[2],c=n[5],v=n[8],p=s[0],g=s[3],d=s[6],_=s[1],b=s[4],x=s[7],A=s[2],T=s[5],R=s[8];return r[0]=o*p+a*_+h*A,r[3]=o*g+a*b+h*T,r[6]=o*d+a*x+h*R,r[1]=l*p+u*_+f*A,r[4]=l*g+u*b+f*T,r[7]=l*d+u*x+f*R,r[2]=m*p+c*_+v*A,r[5]=m*g+c*b+v*T,r[8]=m*d+c*x+v*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*h+s*r*l-s*o*h}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],l=e[7],u=e[8],f=u*o-a*l,m=a*h-u*r,c=l*r-o*h,v=t*f+n*m+s*c;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/v;return e[0]=f*p,e[1]=(s*l-u*n)*p,e[2]=(a*n-s*o)*p,e[3]=m*p,e[4]=(u*t-s*h)*p,e[5]=(s*r-a*t)*p,e[6]=c*p,e[7]=(n*h-l*t)*p,e[8]=(o*t-n*r)*p,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let h=Math.cos(r),l=Math.sin(r);return this.set(n*h,n*l,-n*(h*o+l*a)+o+e,-s*l,s*h,-s*(-l*o+h*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(zh.makeScale(e,t)),this}rotate(e){return this.premultiply(zh.makeRotation(-e)),this}translate(e,t){return this.premultiply(zh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},zh=new st;function Du(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function sa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ap(){let i=sa("canvas");return i.style.display="block",i}var Zf={};function io(i){i in Zf||(Zf[i]=!0,console.warn(i))}function lp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Jf=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kf=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function km(){let i={enabled:!0,workingColorSpace:vs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Mt&&(s.r=gs(s.r),s.g=gs(s.g),s.b=gs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(s.r=jr(s.r),s.g=jr(s.g),s.b=jr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?na:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return io("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return io("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[vs]:{primaries:e,whitePoint:n,transfer:na,toXYZ:Jf,fromXYZ:Kf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:si},outputColorSpaceConfig:{drawingBufferColorSpace:si}},[si]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:Jf,fromXYZ:Kf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:si}}}),i}var mt=km();function gs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function jr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Or,Il=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Or===void 0&&(Or=sa("canvas")),Or.width=e.width,Or.height=e.height;let s=Or.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Or}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=gs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(gs(t[n]/255)*255):t[n]=gs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Om=0,so=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=qi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(kh(s[o].image)):r.push(kh(s[o]))}else r=kh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function kh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Il.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Bm=0,Oh=new X,Gn=class i extends xs{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Xi,s=Xi,r=Rt,o=Gt,a=un,h=yi,l=i.DEFAULT_ANISOTROPY,u=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=qi(),this.name="",this.source=new so(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=h,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Oh).x}get height(){return this.source.getSize(Oh).y}get depth(){return this.source.getSize(Oh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Bn:e.x=e.x-Math.floor(e.x);break;case Xi:e.x=e.x<0?0:1;break;case Cl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Bn:e.y=e.y-Math.floor(e.y);break;case Xi:e.y=e.y<0?0:1;break;case Cl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=wu;Gn.DEFAULT_ANISOTROPY=1;var Lt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,h=e.elements,l=h[0],u=h[4],f=h[8],m=h[1],c=h[5],v=h[9],p=h[2],g=h[6],d=h[10];if(Math.abs(u-m)<.01&&Math.abs(f-p)<.01&&Math.abs(v-g)<.01){if(Math.abs(u+m)<.1&&Math.abs(f+p)<.1&&Math.abs(v+g)<.1&&Math.abs(l+c+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,x=(c+1)/2,A=(d+1)/2,T=(u+m)/4,R=(f+p)/4,w=(v+g)/4;return b>x&&b>A?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=T/n,r=R/n):x>A?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=T/s,r=w/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=R/r,s=w/r),this.set(n,s,r,t),this}let _=Math.sqrt((g-v)*(g-v)+(f-p)*(f-p)+(m-u)*(m-u));return Math.abs(_)<.001&&(_=1),this.x=(g-v)/_,this.y=(f-p)/_,this.z=(m-u)/_,this.w=Math.acos((l+c+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ll=class extends xs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Gn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Rt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new so(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dt=class extends Ll{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ra=class extends Gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ro=class extends Gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $i=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Pi):Pi.fromBufferAttribute(r,o),Pi.applyMatrix4(e.matrixWorld),this.expandByPoint(Pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),il.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),il.copy(n.boundingBox)),il.applyMatrix4(e.matrixWorld),this.union(il)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pi),Pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Wo),sl.subVectors(this.max,Wo),Br.subVectors(e.a,Wo),Vr.subVectors(e.b,Wo),Gr.subVectors(e.c,Wo),zs.subVectors(Vr,Br),ks.subVectors(Gr,Vr),er.subVectors(Br,Gr);let t=[0,-zs.z,zs.y,0,-ks.z,ks.y,0,-er.z,er.y,zs.z,0,-zs.x,ks.z,0,-ks.x,er.z,0,-er.x,-zs.y,zs.x,0,-ks.y,ks.x,0,-er.y,er.x,0];return!Bh(t,Br,Vr,Gr,sl)||(t=[1,0,0,0,1,0,0,0,1],!Bh(t,Br,Vr,Gr,sl))?!1:(rl.crossVectors(zs,ks),t=[rl.x,rl.y,rl.z],Bh(t,Br,Vr,Gr,sl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(us[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),us[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),us[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),us[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),us[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),us[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),us[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),us[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(us),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},us=[new X,new X,new X,new X,new X,new X,new X,new X],Pi=new X,il=new $i,Br=new X,Vr=new X,Gr=new X,zs=new X,ks=new X,er=new X,Wo=new X,sl=new X,rl=new X,tr=new X;function Bh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){tr.fromArray(i,r);let a=s.x*Math.abs(tr.x)+s.y*Math.abs(tr.y)+s.z*Math.abs(tr.z),h=e.dot(tr),l=t.dot(tr),u=n.dot(tr);if(Math.max(-Math.max(h,l,u),Math.min(h,l,u))>a)return!1}return!0}var Vm=new $i,Xo=new X,Vh=new X,ys=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Vm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xo.subVectors(e,this.center);let t=Xo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Xo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xo.copy(e.center).add(Vh)),this.expandByPoint(Xo.copy(e.center).sub(Vh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},fs=new X,Gh=new X,ol=new X,Os=new X,Hh=new X,al=new X,Wh=new X,oo=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fs.copy(this.origin).addScaledVector(this.direction,t),fs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Gh.copy(e).add(t).multiplyScalar(.5),ol.copy(t).sub(e).normalize(),Os.copy(this.origin).sub(Gh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ol),a=Os.dot(this.direction),h=-Os.dot(ol),l=Os.lengthSq(),u=Math.abs(1-o*o),f,m,c,v;if(u>0)if(f=o*h-a,m=o*a-h,v=r*u,f>=0)if(m>=-v)if(m<=v){let p=1/u;f*=p,m*=p,c=f*(f+o*m+2*a)+m*(o*f+m+2*h)+l}else m=r,f=Math.max(0,-(o*m+a)),c=-f*f+m*(m+2*h)+l;else m=-r,f=Math.max(0,-(o*m+a)),c=-f*f+m*(m+2*h)+l;else m<=-v?(f=Math.max(0,-(-o*r+a)),m=f>0?-r:Math.min(Math.max(-r,-h),r),c=-f*f+m*(m+2*h)+l):m<=v?(f=0,m=Math.min(Math.max(-r,-h),r),c=m*(m+2*h)+l):(f=Math.max(0,-(o*r+a)),m=f>0?r:Math.min(Math.max(-r,-h),r),c=-f*f+m*(m+2*h)+l);else m=o>0?-r:r,f=Math.max(0,-(o*m+a)),c=-f*f+m*(m+2*h)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Gh).addScaledVector(ol,m),c}intersectSphere(e,t){fs.subVectors(e.center,this.origin);let n=fs.dot(this.direction),s=fs.dot(fs)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,h=n+o;return h<0?null:a<0?this.at(h,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,h,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,m=this.origin;return l>=0?(n=(e.min.x-m.x)*l,s=(e.max.x-m.x)*l):(n=(e.max.x-m.x)*l,s=(e.min.x-m.x)*l),u>=0?(r=(e.min.y-m.y)*u,o=(e.max.y-m.y)*u):(r=(e.max.y-m.y)*u,o=(e.min.y-m.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-m.z)*f,h=(e.max.z-m.z)*f):(a=(e.max.z-m.z)*f,h=(e.min.z-m.z)*f),n>h||a>s)||((a>n||n!==n)&&(n=a),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,fs)!==null}intersectTriangle(e,t,n,s,r){Hh.subVectors(t,e),al.subVectors(n,e),Wh.crossVectors(Hh,al);let o=this.direction.dot(Wh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Os.subVectors(this.origin,e);let h=a*this.direction.dot(al.crossVectors(Os,al));if(h<0)return null;let l=a*this.direction.dot(Hh.cross(Os));if(l<0||h+l>o)return null;let u=-a*Os.dot(Wh);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pt=class i{constructor(e,t,n,s,r,o,a,h,l,u,f,m,c,v,p,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,h,l,u,f,m,c,v,p,g)}set(e,t,n,s,r,o,a,h,l,u,f,m,c,v,p,g){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=h,d[2]=l,d[6]=u,d[10]=f,d[14]=m,d[3]=c,d[7]=v,d[11]=p,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Hr.setFromMatrixColumn(e,0).length(),r=1/Hr.setFromMatrixColumn(e,1).length(),o=1/Hr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),h=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let m=o*u,c=o*f,v=a*u,p=a*f;t[0]=h*u,t[4]=-h*f,t[8]=l,t[1]=c+v*l,t[5]=m-p*l,t[9]=-a*h,t[2]=p-m*l,t[6]=v+c*l,t[10]=o*h}else if(e.order==="YXZ"){let m=h*u,c=h*f,v=l*u,p=l*f;t[0]=m+p*a,t[4]=v*a-c,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=c*a-v,t[6]=p+m*a,t[10]=o*h}else if(e.order==="ZXY"){let m=h*u,c=h*f,v=l*u,p=l*f;t[0]=m-p*a,t[4]=-o*f,t[8]=v+c*a,t[1]=c+v*a,t[5]=o*u,t[9]=p-m*a,t[2]=-o*l,t[6]=a,t[10]=o*h}else if(e.order==="ZYX"){let m=o*u,c=o*f,v=a*u,p=a*f;t[0]=h*u,t[4]=v*l-c,t[8]=m*l+p,t[1]=h*f,t[5]=p*l+m,t[9]=c*l-v,t[2]=-l,t[6]=a*h,t[10]=o*h}else if(e.order==="YZX"){let m=o*h,c=o*l,v=a*h,p=a*l;t[0]=h*u,t[4]=p-m*f,t[8]=v*f+c,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=c*f+v,t[10]=m-p*f}else if(e.order==="XZY"){let m=o*h,c=o*l,v=a*h,p=a*l;t[0]=h*u,t[4]=-f,t[8]=l*u,t[1]=m*f+p,t[5]=o*u,t[9]=c*f-v,t[2]=v*f-c,t[6]=a*u,t[10]=p*f+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gm,e,Hm)}lookAt(e,t,n){let s=this.elements;return ni.subVectors(e,t),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),Bs.crossVectors(n,ni),Bs.lengthSq()===0&&(Math.abs(n.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),Bs.crossVectors(n,ni)),Bs.normalize(),ll.crossVectors(ni,Bs),s[0]=Bs.x,s[4]=ll.x,s[8]=ni.x,s[1]=Bs.y,s[5]=ll.y,s[9]=ni.y,s[2]=Bs.z,s[6]=ll.z,s[10]=ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],h=n[8],l=n[12],u=n[1],f=n[5],m=n[9],c=n[13],v=n[2],p=n[6],g=n[10],d=n[14],_=n[3],b=n[7],x=n[11],A=n[15],T=s[0],R=s[4],w=s[8],M=s[12],y=s[1],C=s[5],L=s[9],B=s[13],D=s[2],O=s[6],k=s[10],V=s[14],H=s[3],j=s[7],se=s[11],Z=s[15];return r[0]=o*T+a*y+h*D+l*H,r[4]=o*R+a*C+h*O+l*j,r[8]=o*w+a*L+h*k+l*se,r[12]=o*M+a*B+h*V+l*Z,r[1]=u*T+f*y+m*D+c*H,r[5]=u*R+f*C+m*O+c*j,r[9]=u*w+f*L+m*k+c*se,r[13]=u*M+f*B+m*V+c*Z,r[2]=v*T+p*y+g*D+d*H,r[6]=v*R+p*C+g*O+d*j,r[10]=v*w+p*L+g*k+d*se,r[14]=v*M+p*B+g*V+d*Z,r[3]=_*T+b*y+x*D+A*H,r[7]=_*R+b*C+x*O+A*j,r[11]=_*w+b*L+x*k+A*se,r[15]=_*M+b*B+x*V+A*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],h=e[9],l=e[13],u=e[2],f=e[6],m=e[10],c=e[14],v=e[3],p=e[7],g=e[11],d=e[15];return v*(+r*h*f-s*l*f-r*a*m+n*l*m+s*a*c-n*h*c)+p*(+t*h*c-t*l*m+r*o*m-s*o*c+s*l*u-r*h*u)+g*(+t*l*f-t*a*c-r*o*f+n*o*c+r*a*u-n*l*u)+d*(-s*a*u-t*h*f+t*a*m+s*o*f-n*o*m+n*h*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],h=e[6],l=e[7],u=e[8],f=e[9],m=e[10],c=e[11],v=e[12],p=e[13],g=e[14],d=e[15],_=f*g*l-p*m*l+p*h*c-a*g*c-f*h*d+a*m*d,b=v*m*l-u*g*l-v*h*c+o*g*c+u*h*d-o*m*d,x=u*p*l-v*f*l+v*a*c-o*p*c-u*a*d+o*f*d,A=v*f*h-u*p*h-v*a*m+o*p*m+u*a*g-o*f*g,T=t*_+n*b+s*x+r*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/T;return e[0]=_*R,e[1]=(p*m*r-f*g*r-p*s*c+n*g*c+f*s*d-n*m*d)*R,e[2]=(a*g*r-p*h*r+p*s*l-n*g*l-a*s*d+n*h*d)*R,e[3]=(f*h*r-a*m*r-f*s*l+n*m*l+a*s*c-n*h*c)*R,e[4]=b*R,e[5]=(u*g*r-v*m*r+v*s*c-t*g*c-u*s*d+t*m*d)*R,e[6]=(v*h*r-o*g*r-v*s*l+t*g*l+o*s*d-t*h*d)*R,e[7]=(o*m*r-u*h*r+u*s*l-t*m*l-o*s*c+t*h*c)*R,e[8]=x*R,e[9]=(v*f*r-u*p*r-v*n*c+t*p*c+u*n*d-t*f*d)*R,e[10]=(o*p*r-v*a*r+v*n*l-t*p*l-o*n*d+t*a*d)*R,e[11]=(u*a*r-o*f*r-u*n*l+t*f*l+o*n*c-t*a*c)*R,e[12]=A*R,e[13]=(u*p*s-v*f*s+v*n*m-t*p*m-u*n*g+t*f*g)*R,e[14]=(v*a*s-o*p*s-v*n*h+t*p*h+o*n*g-t*a*g)*R,e[15]=(o*f*s-u*a*s+u*n*h-t*f*h-o*n*m+t*a*m)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,h=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*h,l*h+s*a,0,l*a+s*h,u*a+n,u*h-s*o,0,l*h-s*a,u*h+s*o,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,h=t._w,l=r+r,u=o+o,f=a+a,m=r*l,c=r*u,v=r*f,p=o*u,g=o*f,d=a*f,_=h*l,b=h*u,x=h*f,A=n.x,T=n.y,R=n.z;return s[0]=(1-(p+d))*A,s[1]=(c+x)*A,s[2]=(v-b)*A,s[3]=0,s[4]=(c-x)*T,s[5]=(1-(m+d))*T,s[6]=(g+_)*T,s[7]=0,s[8]=(v+b)*R,s[9]=(g-_)*R,s[10]=(1-(m+p))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Hr.set(s[0],s[1],s[2]).length(),o=Hr.set(s[4],s[5],s[6]).length(),a=Hr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ii.copy(this);let l=1/r,u=1/o,f=1/a;return Ii.elements[0]*=l,Ii.elements[1]*=l,Ii.elements[2]*=l,Ii.elements[4]*=u,Ii.elements[5]*=u,Ii.elements[6]*=u,Ii.elements[8]*=f,Ii.elements[9]*=f,Ii.elements[10]*=f,t.setFromRotationMatrix(Ii),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Ni,h=!1){let l=this.elements,u=2*r/(t-e),f=2*r/(n-s),m=(t+e)/(t-e),c=(n+s)/(n-s),v,p;if(h)v=r/(o-r),p=o*r/(o-r);else if(a===Ni)v=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===ia)v=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=m,l[12]=0,l[1]=0,l[5]=f,l[9]=c,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Ni,h=!1){let l=this.elements,u=2/(t-e),f=2/(n-s),m=-(t+e)/(t-e),c=-(n+s)/(n-s),v,p;if(h)v=1/(o-r),p=o/(o-r);else if(a===Ni)v=-2/(o-r),p=-(o+r)/(o-r);else if(a===ia)v=-1/(o-r),p=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=m,l[1]=0,l[5]=f,l[9]=0,l[13]=c,l[2]=0,l[6]=0,l[10]=v,l[14]=p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Hr=new X,Ii=new pt,Gm=new X(0,0,0),Hm=new X(1,1,1),Bs=new X,ll=new X,ni=new X,jf=new pt,Qf=new Ln,hn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],h=s[1],l=s[5],u=s[9],f=s[2],m=s[6],c=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,c),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,c),this._z=Math.atan2(h,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-f,c),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-ut(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(m,c),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ut(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,c));break;case"XZY":this._z=Math.asin(-ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,c),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return jf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(jf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qf.setFromEuler(this),this.setFromQuaternion(Qf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var ao=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Wm=0,ed=new X,Wr=new Ln,ds=new pt,cl=new X,qo=new X,Xm=new X,qm=new Ln,td=new X(1,0,0),nd=new X(0,1,0),id=new X(0,0,1),sd={type:"added"},Ym={type:"removed"},Xr={type:"childadded",child:null},Xh={type:"childremoved",child:null},qt=class i extends xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new X,t=new hn,n=new Ln,s=new X(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new st}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wr.setFromAxisAngle(e,t),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(e,t){return Wr.setFromAxisAngle(e,t),this.quaternion.premultiply(Wr),this}rotateX(e){return this.rotateOnAxis(td,e)}rotateY(e){return this.rotateOnAxis(nd,e)}rotateZ(e){return this.rotateOnAxis(id,e)}translateOnAxis(e,t){return ed.copy(e).applyQuaternion(this.quaternion),this.position.add(ed.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(td,e)}translateY(e){return this.translateOnAxis(nd,e)}translateZ(e){return this.translateOnAxis(id,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ds.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?cl.copy(e):cl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),qo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ds.lookAt(qo,cl,this.up):ds.lookAt(cl,qo,this.up),this.quaternion.setFromRotationMatrix(ds),s&&(ds.extractRotation(s.matrixWorld),Wr.setFromRotationMatrix(ds),this.quaternion.premultiply(Wr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sd),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ym),Xh.child=e,this.dispatchEvent(Xh),Xh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ds.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ds.multiply(e.parent.matrixWorld)),e.applyMatrix4(ds),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sd),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,e,Xm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,qm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let h=a.shapes;if(Array.isArray(h))for(let l=0,u=h.length;l<u;l++){let f=h[l];r(e.shapes,f)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let h=0,l=this.material.length;h<l;h++)a.push(r(e.materials,this.material[h]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let h=this.animations[a];s.animations.push(r(e.animations,h))}}if(t){let a=o(e.geometries),h=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),m=o(e.skeletons),c=o(e.animations),v=o(e.nodes);a.length>0&&(n.geometries=a),h.length>0&&(n.materials=h),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),m.length>0&&(n.skeletons=m),c.length>0&&(n.animations=c),v.length>0&&(n.nodes=v)}return n.object=s,n;function o(a){let h=[];for(let l in a){let u=a[l];delete u.metadata,h.push(u)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};qt.DEFAULT_UP=new X(0,1,0);qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Li=new X,ps=new X,qh=new X,ms=new X,qr=new X,Yr=new X,rd=new X,Yh=new X,$h=new X,Zh=new X,Jh=new Lt,Kh=new Lt,jh=new Lt,Hs=class i{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Li.subVectors(e,t),s.cross(Li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Li.subVectors(s,t),ps.subVectors(n,t),qh.subVectors(e,t);let o=Li.dot(Li),a=Li.dot(ps),h=Li.dot(qh),l=ps.dot(ps),u=ps.dot(qh),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let m=1/f,c=(l*h-a*u)*m,v=(o*u-a*h)*m;return r.set(1-c-v,v,c)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ms)===null?!1:ms.x>=0&&ms.y>=0&&ms.x+ms.y<=1}static getInterpolation(e,t,n,s,r,o,a,h){return this.getBarycoord(e,t,n,s,ms)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,ms.x),h.addScaledVector(o,ms.y),h.addScaledVector(a,ms.z),h)}static getInterpolatedAttribute(e,t,n,s,r,o){return Jh.setScalar(0),Kh.setScalar(0),jh.setScalar(0),Jh.fromBufferAttribute(e,t),Kh.fromBufferAttribute(e,n),jh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Jh,r.x),o.addScaledVector(Kh,r.y),o.addScaledVector(jh,r.z),o}static isFrontFacing(e,t,n,s){return Li.subVectors(n,t),ps.subVectors(e,t),Li.cross(ps).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Li.subVectors(this.c,this.b),ps.subVectors(this.a,this.b),Li.cross(ps).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;qr.subVectors(s,n),Yr.subVectors(r,n),Yh.subVectors(e,n);let h=qr.dot(Yh),l=Yr.dot(Yh);if(h<=0&&l<=0)return t.copy(n);$h.subVectors(e,s);let u=qr.dot($h),f=Yr.dot($h);if(u>=0&&f<=u)return t.copy(s);let m=h*f-u*l;if(m<=0&&h>=0&&u<=0)return o=h/(h-u),t.copy(n).addScaledVector(qr,o);Zh.subVectors(e,r);let c=qr.dot(Zh),v=Yr.dot(Zh);if(v>=0&&c<=v)return t.copy(r);let p=c*l-h*v;if(p<=0&&l>=0&&v<=0)return a=l/(l-v),t.copy(n).addScaledVector(Yr,a);let g=u*v-c*f;if(g<=0&&f-u>=0&&c-v>=0)return rd.subVectors(r,s),a=(f-u)/(f-u+(c-v)),t.copy(s).addScaledVector(rd,a);let d=1/(g+p+m);return o=p*d,a=m*d,t.copy(n).addScaledVector(qr,o).addScaledVector(Yr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vs={h:0,s:0,l:0},hl={h:0,s:0,l:0};function Qh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var dt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=si){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=mt.workingColorSpace){if(e=Lu(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Qh(o,r,e+1/3),this.g=Qh(o,r,e),this.b=Qh(o,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=si){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=si){let n=cp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gs(e.r),this.g=gs(e.g),this.b=gs(e.b),this}copyLinearToSRGB(e){return this.r=jr(e.r),this.g=jr(e.g),this.b=jr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=si){return mt.workingToColorSpace(_n.copy(this),e),Math.round(ut(_n.r*255,0,255))*65536+Math.round(ut(_n.g*255,0,255))*256+Math.round(ut(_n.b*255,0,255))}getHexString(e=si){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(_n.copy(this),t);let n=_n.r,s=_n.g,r=_n.b,o=Math.max(n,s,r),a=Math.min(n,s,r),h,l,u=(a+o)/2;if(a===o)h=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:h=(s-r)/f+(s<r?6:0);break;case s:h=(r-n)/f+2;break;case r:h=(n-s)/f+4;break}h/=6}return e.h=h,e.s=l,e.l=u,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=si){mt.workingToColorSpace(_n.copy(this),e);let t=_n.r,n=_n.g,s=_n.b;return e!==si?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Vs),this.setHSL(Vs.h+e,Vs.s+t,Vs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Vs),e.getHSL(hl);let n=jo(Vs.h,hl.h,t),s=jo(Vs.s,hl.s,t),r=jo(Vs.l,hl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new dt;dt.NAMES=cp;var $m=0,Xs=class extends xs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=qi(),this.name="",this.type="Material",this.blending=rr,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=eo,this.blendDst=Yi,this.blendEquation=Ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new dt(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sr,this.stencilZFail=sr,this.stencilZPass=sr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==rr&&(n.blending=this.blending),this.side!==Fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==eo&&(n.blendSrc=this.blendSrc),this.blendDst!==Yi&&(n.blendDst=this.blendDst),this.blendEquation!==Ws&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==or&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==sr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==sr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==sr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let h=r[a];delete h.metadata,o.push(h)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},oa=class extends Xs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=bu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var jt=new X,ul=new De,Zm=0,Ut=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Pl,this.updateRanges=[],this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ul.fromBufferAttribute(this,t),ul.applyMatrix3(e),this.setXY(t,ul.x,ul.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Di(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Di(t,this.array)),t}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Di(t,this.array)),t}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Di(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Di(t,this.array)),t}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array),r=wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Pl&&(e.usage=this.usage),e}};var aa=class extends Ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var la=class extends Ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ne=class extends Ut{constructor(e,t,n){super(new Float32Array(e),t,n)}},Jm=0,vi=new pt,eu=new qt,$r=new X,ii=new $i,Yo=new $i,cn=new X,it=class i extends xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Du(e)?la:aa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return vi.makeRotationFromQuaternion(e),this.applyMatrix4(vi),this}rotateX(e){return vi.makeRotationX(e),this.applyMatrix4(vi),this}rotateY(e){return vi.makeRotationY(e),this.applyMatrix4(vi),this}rotateZ(e){return vi.makeRotationZ(e),this.applyMatrix4(vi),this}translate(e,t,n){return vi.makeTranslation(e,t,n),this.applyMatrix4(vi),this}scale(e,t,n){return vi.makeScale(e,t,n),this.applyMatrix4(vi),this}lookAt(e){return eu.lookAt(e),eu.updateMatrix(),this.applyMatrix4(eu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($r).negate(),this.translate($r.x,$r.y,$r.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ne(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ii.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ys);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let n=this.boundingSphere.center;if(ii.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Yo.setFromBufferAttribute(a),this.morphTargetsRelative?(cn.addVectors(ii.min,Yo.min),ii.expandByPoint(cn),cn.addVectors(ii.max,Yo.max),ii.expandByPoint(cn)):(ii.expandByPoint(Yo.min),ii.expandByPoint(Yo.max))}ii.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)cn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(cn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],h=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)cn.fromBufferAttribute(a,l),h&&($r.fromBufferAttribute(e,l),cn.add($r)),s=Math.max(s,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ut(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],h=[];for(let w=0;w<n.count;w++)a[w]=new X,h[w]=new X;let l=new X,u=new X,f=new X,m=new De,c=new De,v=new De,p=new X,g=new X;function d(w,M,y){l.fromBufferAttribute(n,w),u.fromBufferAttribute(n,M),f.fromBufferAttribute(n,y),m.fromBufferAttribute(r,w),c.fromBufferAttribute(r,M),v.fromBufferAttribute(r,y),u.sub(l),f.sub(l),c.sub(m),v.sub(m);let C=1/(c.x*v.y-v.x*c.y);isFinite(C)&&(p.copy(u).multiplyScalar(v.y).addScaledVector(f,-c.y).multiplyScalar(C),g.copy(f).multiplyScalar(c.x).addScaledVector(u,-v.x).multiplyScalar(C),a[w].add(p),a[M].add(p),a[y].add(p),h[w].add(g),h[M].add(g),h[y].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let w=0,M=_.length;w<M;++w){let y=_[w],C=y.start,L=y.count;for(let B=C,D=C+L;B<D;B+=3)d(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let b=new X,x=new X,A=new X,T=new X;function R(w){A.fromBufferAttribute(s,w),T.copy(A);let M=a[w];b.copy(M),b.sub(A.multiplyScalar(A.dot(M))).normalize(),x.crossVectors(T,M);let C=x.dot(h[w])<0?-1:1;o.setXYZW(w,b.x,b.y,b.z,C)}for(let w=0,M=_.length;w<M;++w){let y=_[w],C=y.start,L=y.count;for(let B=C,D=C+L;B<D;B+=3)R(e.getX(B+0)),R(e.getX(B+1)),R(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,c=n.count;m<c;m++)n.setXYZ(m,0,0,0);let s=new X,r=new X,o=new X,a=new X,h=new X,l=new X,u=new X,f=new X;if(e)for(let m=0,c=e.count;m<c;m+=3){let v=e.getX(m+0),p=e.getX(m+1),g=e.getX(m+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,p),o.fromBufferAttribute(t,g),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,v),h.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),a.add(u),h.add(u),l.add(u),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(p,h.x,h.y,h.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let m=0,c=t.count;m<c;m+=3)s.fromBufferAttribute(t,m+0),r.fromBufferAttribute(t,m+1),o.fromBufferAttribute(t,m+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(m+0,u.x,u.y,u.z),n.setXYZ(m+1,u.x,u.y,u.z),n.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)cn.fromBufferAttribute(e,t),cn.normalize(),e.setXYZ(t,cn.x,cn.y,cn.z)}toNonIndexed(){function e(a,h){let l=a.array,u=a.itemSize,f=a.normalized,m=new l.constructor(h.length*u),c=0,v=0;for(let p=0,g=h.length;p<g;p++){a.isInterleavedBufferAttribute?c=h[p]*a.data.stride+a.offset:c=h[p]*u;for(let d=0;d<u;d++)m[v++]=l[c++]}return new Ut(m,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let h=s[a],l=e(h,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let h=[],l=r[a];for(let u=0,f=l.length;u<f;u++){let m=l[u],c=e(m,n);h.push(c)}t.morphAttributes[a]=h}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,h=o.length;a<h;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let l in h)h[l]!==void 0&&(e[l]=h[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let h in n){let l=n[h];e.data.attributes[h]=l.toJSON(e.data)}let s={},r=!1;for(let h in this.morphAttributes){let l=this.morphAttributes[h],u=[];for(let f=0,m=l.length;f<m;f++){let c=l[f];u.push(c.toJSON(e.data))}u.length>0&&(s[h]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],f=r[l];for(let m=0,c=f.length;m<c;m++)u.push(f[m].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},od=new pt,nr=new oo,fl=new ys,ad=new X,dl=new X,pl=new X,ml=new X,tu=new X,gl=new X,ld=new X,vl=new X,Fe=class extends qt{constructor(e=new it,t=new oa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){gl.set(0,0,0);for(let h=0,l=r.length;h<l;h++){let u=a[h],f=r[h];u!==0&&(tu.fromBufferAttribute(f,e),o?gl.addScaledVector(tu,u):gl.addScaledVector(tu.sub(t),u))}t.add(gl)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fl.copy(n.boundingSphere),fl.applyMatrix4(r),nr.copy(e.ray).recast(e.near),!(fl.containsPoint(nr.origin)===!1&&(nr.intersectSphere(fl,ad)===null||nr.origin.distanceToSquared(ad)>(e.far-e.near)**2))&&(od.copy(r).invert(),nr.copy(e.ray).applyMatrix4(od),!(n.boundingBox!==null&&nr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,nr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,h=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,m=r.groups,c=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,p=m.length;v<p;v++){let g=m[v],d=o[g.materialIndex],_=Math.max(g.start,c.start),b=Math.min(a.count,Math.min(g.start+g.count,c.start+c.count));for(let x=_,A=b;x<A;x+=3){let T=a.getX(x),R=a.getX(x+1),w=a.getX(x+2);s=xl(this,d,e,n,l,u,f,T,R,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let v=Math.max(0,c.start),p=Math.min(a.count,c.start+c.count);for(let g=v,d=p;g<d;g+=3){let _=a.getX(g),b=a.getX(g+1),x=a.getX(g+2);s=xl(this,o,e,n,l,u,f,_,b,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let v=0,p=m.length;v<p;v++){let g=m[v],d=o[g.materialIndex],_=Math.max(g.start,c.start),b=Math.min(h.count,Math.min(g.start+g.count,c.start+c.count));for(let x=_,A=b;x<A;x+=3){let T=x,R=x+1,w=x+2;s=xl(this,d,e,n,l,u,f,T,R,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let v=Math.max(0,c.start),p=Math.min(h.count,c.start+c.count);for(let g=v,d=p;g<d;g+=3){let _=g,b=g+1,x=g+2;s=xl(this,o,e,n,l,u,f,_,b,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Km(i,e,t,n,s,r,o,a){let h;if(e.side===tn?h=n.intersectTriangle(o,r,s,!0,a):h=n.intersectTriangle(s,r,o,e.side===Fi,a),h===null)return null;vl.copy(a),vl.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(vl);return l<t.near||l>t.far?null:{distance:l,point:vl.clone(),object:i}}function xl(i,e,t,n,s,r,o,a,h,l){i.getVertexPosition(a,dl),i.getVertexPosition(h,pl),i.getVertexPosition(l,ml);let u=Km(i,e,t,n,dl,pl,ml,ld);if(u){let f=new X;Hs.getBarycoord(ld,dl,pl,ml,f),s&&(u.uv=Hs.getInterpolatedAttribute(s,a,h,l,f,new De)),r&&(u.uv1=Hs.getInterpolatedAttribute(r,a,h,l,f,new De)),o&&(u.normal=Hs.getInterpolatedAttribute(o,a,h,l,f,new X),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let m={a,b:h,c:l,normal:new X,materialIndex:0};Hs.getNormal(dl,pl,ml,m.normal),u.face=m,u.barycoord=f}return u}var Zi=class i extends it{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let h=[],l=[],u=[],f=[],m=0,c=0;v("z","y","x",-1,-1,n,t,e,o,r,0),v("z","y","x",1,-1,n,t,-e,o,r,1),v("x","z","y",1,1,e,n,t,s,o,2),v("x","z","y",1,-1,e,n,-t,s,o,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(u,3)),this.setAttribute("uv",new Ne(f,2));function v(p,g,d,_,b,x,A,T,R,w,M){let y=x/R,C=A/w,L=x/2,B=A/2,D=T/2,O=R+1,k=w+1,V=0,H=0,j=new X;for(let se=0;se<k;se++){let Z=se*C-B;for(let Q=0;Q<O;Q++){let K=Q*y-L;j[p]=K*_,j[g]=Z*b,j[d]=D,l.push(j.x,j.y,j.z),j[p]=0,j[g]=0,j[d]=T>0?1:-1,u.push(j.x,j.y,j.z),f.push(Q/R),f.push(1-se/w),V+=1}}for(let se=0;se<w;se++)for(let Z=0;Z<R;Z++){let Q=m+Z+O*se,K=m+Z+O*(se+1),N=m+(Z+1)+O*(se+1),ve=m+(Z+1)+O*se;h.push(Q,K,ve),h.push(K,N,ve),H+=6}a.addGroup(c,H,M),c+=H,m+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function gr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Mn(i){let e={};for(let t=0;t<i.length;t++){let n=gr(i[t]);for(let s in n)e[s]=n[s]}return e}function jm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Nu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var hp={clone:gr,merge:Mn},Qm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,eg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,lt=class extends Xs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qm,this.fragmentShader=eg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gr(e.uniforms),this.uniformsGroups=jm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ca=class extends qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=Ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gs=new X,cd=new De,hd=new De,Qt=class extends ca{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=no*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ko*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return no*2*Math.atan(Math.tan(Ko*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gs.x,Gs.y).multiplyScalar(-e/Gs.z),Gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gs.x,Gs.y).multiplyScalar(-e/Gs.z)}getViewSize(e,t){return this.getViewBounds(e,cd,hd),t.subVectors(hd,cd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ko*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let h=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/h,t-=o.offsetY*n/l,s*=o.width/h,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zr=-90,Jr=1,Dl=class extends qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qt(Zr,Jr,e,t);s.layers=this.layers,this.add(s);let r=new Qt(Zr,Jr,e,t);r.layers=this.layers,this.add(r);let o=new Qt(Zr,Jr,e,t);o.layers=this.layers,this.add(o);let a=new Qt(Zr,Jr,e,t);a.layers=this.layers,this.add(a);let h=new Qt(Zr,Jr,e,t);h.layers=this.layers,this.add(h);let l=new Qt(Zr,Jr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,h]=t;for(let l of t)this.remove(l);if(e===Ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===ia)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,h,l,u]=this.children,f=e.getRenderTarget(),m=e.getActiveCubeFace(),c=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let p=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,h),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=p,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(f,m,c),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},ha=class extends Gn{constructor(e=[],t=pr,n,s,r,o,a,h,l,u){super(e,t,n,s,r,o,a,h,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Nl=class extends Dt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ha(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zi(5,5,5),r=new lt({name:"CubemapFromEquirect",uniforms:gr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:bs});r.uniforms.tEquirect.value=t;let o=new Fe(s,r),a=t.minFilter;return t.minFilter===Gt&&(t.minFilter=Rt),new Dl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},at=class extends qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},tg={type:"move"},lo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new at,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new at,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new at,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,h=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let p of e.hand.values()){let g=t.getJointPose(p,n),d=this._getHandJoint(l,p);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],m=u.position.distanceTo(f.position),c=.02,v=.005;l.inputState.pinching&&m>c+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&m<=c-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(tg)))}return a!==null&&(a.visible=s!==null),h!==null&&(h.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new at;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var bn=class extends qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Pl,this.updateRanges=[],this.version=0,this.uuid=qi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},In=new X,ua=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Di(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Di(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Di(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Di(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Di(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array),r=wt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var xi=class extends Gn{constructor(e=null,t=1,n=1,s,r,o,a,h,l=Vn,u=Vn,f,m){super(null,o,a,h,l,u,s,r,f,m),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hn=class extends Ut{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Kr=new pt,ud=new pt,yl=[],fd=new $i,ng=new pt,$o=new Fe,Zo=new ys,ri=class extends Fe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ng)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new $i),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Kr),fd.copy(e.boundingBox).applyMatrix4(Kr),this.boundingBox.union(fd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ys),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Kr),Zo.copy(e.boundingSphere).applyMatrix4(Kr),this.boundingSphere.union(Zo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if($o.geometry=this.geometry,$o.material=this.material,$o.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zo.copy(this.boundingSphere),Zo.applyMatrix4(n),e.ray.intersectsSphere(Zo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Kr),ud.multiplyMatrices(n,Kr),$o.matrixWorld=ud,$o.raycast(e,yl);for(let o=0,a=yl.length;o<a;o++){let h=yl[o];h.instanceId=r,h.object=this,t.push(h)}yl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Hn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new xi(new Float32Array(s*this.count),s,this.count,go,li));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,h=s*e;r[h]=a,r.set(n,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},nu=new X,ig=new X,sg=new st,Wi=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=nu.subVectors(n,t).cross(ig.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(nu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||sg.getNormalMatrix(e),s=this.coplanarPoint(nu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ir=new ys,rg=new De(.5,.5),_l=new X,fa=class{constructor(e=new Wi,t=new Wi,n=new Wi,s=new Wi,r=new Wi,o=new Wi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ni,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],h=r[2],l=r[3],u=r[4],f=r[5],m=r[6],c=r[7],v=r[8],p=r[9],g=r[10],d=r[11],_=r[12],b=r[13],x=r[14],A=r[15];if(s[0].setComponents(l-o,c-u,d-v,A-_).normalize(),s[1].setComponents(l+o,c+u,d+v,A+_).normalize(),s[2].setComponents(l+a,c+f,d+p,A+b).normalize(),s[3].setComponents(l-a,c-f,d-p,A-b).normalize(),n)s[4].setComponents(h,m,g,x).normalize(),s[5].setComponents(l-h,c-m,d-g,A-x).normalize();else if(s[4].setComponents(l-h,c-m,d-g,A-x).normalize(),t===Ni)s[5].setComponents(l+h,c+m,d+g,A+x).normalize();else if(t===ia)s[5].setComponents(h,m,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ir.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ir.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(e){ir.center.set(0,0,0);let t=rg.distanceTo(e.center);return ir.radius=.7071067811865476+t,ir.applyMatrix4(e.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(_l.x=s.normal.x>0?e.max.x:e.min.x,_l.y=s.normal.y>0?e.max.y:e.min.y,_l.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(_l)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ul=class extends Xs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},dd=new pt,hu=new oo,bl=new ys,wl=new X,da=class extends qt{constructor(e=new it,t=new Ul){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bl.copy(n.boundingSphere),bl.applyMatrix4(s),bl.radius+=r,e.ray.intersectsSphere(bl)===!1)return;dd.copy(s).invert(),hu.copy(e.ray).applyMatrix4(dd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,l=n.index,f=n.attributes.position;if(l!==null){let m=Math.max(0,o.start),c=Math.min(l.count,o.start+o.count);for(let v=m,p=c;v<p;v++){let g=l.getX(v);wl.fromBufferAttribute(f,g),pd(wl,g,h,s,e,t,this)}}else{let m=Math.max(0,o.start),c=Math.min(f.count,o.start+o.count);for(let v=m,p=c;v<p;v++)wl.fromBufferAttribute(f,v),pd(wl,v,h,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function pd(i,e,t,n,s,r,o){let a=hu.distanceSqToPoint(i);if(a<t){let h=new X;hu.closestPointToPoint(i,h),h.applyMatrix4(n);let l=s.ray.origin.distanceTo(h);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ar=class extends Gn{constructor(e,t,n=es,s,r,o,a=Vn,h=Vn,l,u=to,f=1){if(u!==to&&u!==mo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:e,height:t,depth:f};super(m,s,r,o,a,h,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new so(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},pa=class extends Gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var co=class i extends it{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],h=[],l=new X,u=new De;o.push(0,0,0),a.push(0,0,1),h.push(.5,.5);for(let f=0,m=3;f<=t;f++,m+=3){let c=n+f/t*s;l.x=e*Math.cos(c),l.y=e*Math.sin(c),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[m]/e+1)/2,u.y=(o[m+1]/e+1)/2,h.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ne(o,3)),this.setAttribute("normal",new Ne(a,3)),this.setAttribute("uv",new Ne(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},lr=class i extends it{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:h};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],m=[],c=[],v=0,p=[],g=n/2,d=0;_(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Ne(f,3)),this.setAttribute("normal",new Ne(m,3)),this.setAttribute("uv",new Ne(c,2));function _(){let x=new X,A=new X,T=0,R=(t-e)/n;for(let w=0;w<=r;w++){let M=[],y=w/r,C=y*(t-e)+e;for(let L=0;L<=s;L++){let B=L/s,D=B*h+a,O=Math.sin(D),k=Math.cos(D);A.x=C*O,A.y=-y*n+g,A.z=C*k,f.push(A.x,A.y,A.z),x.set(O,R,k).normalize(),m.push(x.x,x.y,x.z),c.push(B,1-y),M.push(v++)}p.push(M)}for(let w=0;w<s;w++)for(let M=0;M<r;M++){let y=p[M][w],C=p[M+1][w],L=p[M+1][w+1],B=p[M][w+1];(e>0||M!==0)&&(u.push(y,C,B),T+=3),(t>0||M!==r-1)&&(u.push(C,L,B),T+=3)}l.addGroup(d,T,0),d+=T}function b(x){let A=v,T=new De,R=new X,w=0,M=x===!0?e:t,y=x===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,g*y,0),m.push(0,y,0),c.push(.5,.5),v++;let C=v;for(let L=0;L<=s;L++){let D=L/s*h+a,O=Math.cos(D),k=Math.sin(D);R.x=M*k,R.y=g*y,R.z=M*O,f.push(R.x,R.y,R.z),m.push(0,y,0),T.x=O*.5+.5,T.y=k*.5*y+.5,c.push(T.x,T.y),v++}for(let L=0;L<s;L++){let B=A+L,D=C+L;x===!0?u.push(D,D+1,B):u.push(D+1,D,B),w+=3}l.addGroup(d,w,x===!0?1:2),d+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var zl=class i extends it{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new Ne(r,3)),this.setAttribute("normal",new Ne(r.slice(),3)),this.setAttribute("uv",new Ne(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let b=new X,x=new X,A=new X;for(let T=0;T<t.length;T+=3)c(t[T+0],b),c(t[T+1],x),c(t[T+2],A),h(b,x,A,_)}function h(_,b,x,A){let T=A+1,R=[];for(let w=0;w<=T;w++){R[w]=[];let M=_.clone().lerp(x,w/T),y=b.clone().lerp(x,w/T),C=T-w;for(let L=0;L<=C;L++)L===0&&w===T?R[w][L]=M:R[w][L]=M.clone().lerp(y,L/C)}for(let w=0;w<T;w++)for(let M=0;M<2*(T-w)-1;M++){let y=Math.floor(M/2);M%2===0?(m(R[w][y+1]),m(R[w+1][y]),m(R[w][y])):(m(R[w][y+1]),m(R[w+1][y+1]),m(R[w+1][y]))}}function l(_){let b=new X;for(let x=0;x<r.length;x+=3)b.x=r[x+0],b.y=r[x+1],b.z=r[x+2],b.normalize().multiplyScalar(_),r[x+0]=b.x,r[x+1]=b.y,r[x+2]=b.z}function u(){let _=new X;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];let x=g(_)/2/Math.PI+.5,A=d(_)/Math.PI+.5;o.push(x,1-A)}v(),f()}function f(){for(let _=0;_<o.length;_+=6){let b=o[_+0],x=o[_+2],A=o[_+4],T=Math.max(b,x,A),R=Math.min(b,x,A);T>.9&&R<.1&&(b<.2&&(o[_+0]+=1),x<.2&&(o[_+2]+=1),A<.2&&(o[_+4]+=1))}}function m(_){r.push(_.x,_.y,_.z)}function c(_,b){let x=_*3;b.x=e[x+0],b.y=e[x+1],b.z=e[x+2]}function v(){let _=new X,b=new X,x=new X,A=new X,T=new De,R=new De,w=new De;for(let M=0,y=0;M<r.length;M+=9,y+=6){_.set(r[M+0],r[M+1],r[M+2]),b.set(r[M+3],r[M+4],r[M+5]),x.set(r[M+6],r[M+7],r[M+8]),T.set(o[y+0],o[y+1]),R.set(o[y+2],o[y+3]),w.set(o[y+4],o[y+5]),A.copy(_).add(b).add(x).divideScalar(3);let C=g(A);p(T,y+0,_,C),p(R,y+2,b,C),p(w,y+4,x,C)}}function p(_,b,x,A){A<0&&_.x===1&&(o[b]=_.x-1),x.x===0&&x.z===0&&(o[b]=A/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function d(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,h=r-1,l;for(;a<=h;)if(s=Math.floor(a+(h-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)h=s-1;else{h=s;break}if(s=h,n[s]===o)return s/(r-1);let u=n[s],m=n[s+1]-u,c=(o-u)/m;return(s+c)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),h=t||(o.isVector2?new De:new X);return h.copy(a).sub(o).normalize(),h}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new X,s=[],r=[],o=[],a=new X,h=new pt;for(let c=0;c<=e;c++){let v=c/e;s[c]=this.getTangentAt(v,new X)}r[0]=new X,o[0]=new X;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),m=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),m<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let c=1;c<=e;c++){if(r[c]=r[c-1].clone(),o[c]=o[c-1].clone(),a.crossVectors(s[c-1],s[c]),a.length()>Number.EPSILON){a.normalize();let v=Math.acos(ut(s[c-1].dot(s[c]),-1,1));r[c].applyMatrix4(h.makeRotationAxis(a,v))}o[c].crossVectors(s[c],r[c])}if(t===!0){let c=Math.acos(ut(r[0].dot(r[e]),-1,1));c/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(c=-c);for(let v=1;v<=e;v++)r[v].applyMatrix4(h.makeRotationAxis(s[v],c*v)),o[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ho=class extends oi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=h}getPoint(e,t=new De){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,h=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),m=h-this.aX,c=l-this.aY;h=m*u-c*f+this.aX,l=m*f+c*u+this.aY}return n.set(h,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},kl=class extends ho{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Fu(){let i=0,e=0,t=0,n=0;function s(r,o,a,h){i=r,e=a,t=-3*r+3*o-2*a-h,n=2*r-2*o+a+h}return{initCatmullRom:function(r,o,a,h,l){s(o,a,l*(a-r),l*(h-o))},initNonuniformCatmullRom:function(r,o,a,h,l,u,f){let m=(o-r)/l-(a-r)/(l+u)+(a-o)/u,c=(a-o)/u-(h-o)/(u+f)+(h-a)/f;m*=u,c*=u,s(o,a,m,c)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Ml=new X,iu=new Fu,su=new Fu,ru=new Fu,Ji=class extends oi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new X){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),h=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:h===0&&a===r-1&&(a=r-2,h=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Ml.subVectors(s[0],s[1]).add(s[0]),l=Ml);let f=s[a%r],m=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Ml.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ml),this.curveType==="centripetal"||this.curveType==="chordal"){let c=this.curveType==="chordal"?.5:.25,v=Math.pow(l.distanceToSquared(f),c),p=Math.pow(f.distanceToSquared(m),c),g=Math.pow(m.distanceToSquared(u),c);p<1e-4&&(p=1),v<1e-4&&(v=p),g<1e-4&&(g=p),iu.initNonuniformCatmullRom(l.x,f.x,m.x,u.x,v,p,g),su.initNonuniformCatmullRom(l.y,f.y,m.y,u.y,v,p,g),ru.initNonuniformCatmullRom(l.z,f.z,m.z,u.z,v,p,g)}else this.curveType==="catmullrom"&&(iu.initCatmullRom(l.x,f.x,m.x,u.x,this.tension),su.initCatmullRom(l.y,f.y,m.y,u.y,this.tension),ru.initCatmullRom(l.z,f.z,m.z,u.z,this.tension));return n.set(iu.calc(h),su.calc(h),ru.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new X().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function md(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,h=i*a;return(2*t-2*n+r+o)*h+(-3*t+3*n-2*r-o)*a+r*i+t}function og(i,e){let t=1-i;return t*t*e}function ag(i,e){return 2*(1-i)*i*e}function lg(i,e){return i*i*e}function Qo(i,e,t,n){return og(i,e)+ag(i,t)+lg(i,n)}function cg(i,e){let t=1-i;return t*t*t*e}function hg(i,e){let t=1-i;return 3*t*t*i*e}function ug(i,e){return 3*(1-i)*i*i*e}function fg(i,e){return i*i*i*e}function ea(i,e,t,n,s){return cg(i,e)+hg(i,t)+ug(i,n)+fg(i,s)}var ma=class extends oi{constructor(e=new De,t=new De,n=new De,s=new De){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new De){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ea(e,s.x,r.x,o.x,a.x),ea(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ol=class extends oi{constructor(e=new X,t=new X,n=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new X){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ea(e,s.x,r.x,o.x,a.x),ea(e,s.y,r.y,o.y,a.y),ea(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ga=class extends oi{constructor(e=new De,t=new De){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new De){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new De){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bl=class extends oi{constructor(e=new X,t=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new X){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new X){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},va=class extends oi{constructor(e=new De,t=new De,n=new De){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new De){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Qo(e,s.x,r.x,o.x),Qo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends oi{constructor(e=new X,t=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new X){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Qo(e,s.x,r.x,o.x),Qo(e,s.y,r.y,o.y),Qo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ya=class extends oi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new De){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,h=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(md(a,h.x,l.x,u.x,f.x),md(a,h.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new De().fromArray(s))}return this}},uu=Object.freeze({__proto__:null,ArcCurve:kl,CatmullRomCurve3:Ji,CubicBezierCurve:ma,CubicBezierCurve3:Ol,EllipseCurve:ho,LineCurve:ga,LineCurve3:Bl,QuadraticBezierCurve:va,QuadraticBezierCurve3:xa,SplineCurve:ya}),Vl=class extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new uu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],h=a.getLength(),l=h===0?0:1-o/h;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,h=o.getPoints(a);for(let l=0;l<h.length;l++){let u=h[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new uu[s.type]().fromJSON(s))}return this}},_a=class extends Vl{constructor(e){super(),this.type="Path",this.currentPoint=new De,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ga(this.currentPoint.clone(),new De(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new va(this.currentPoint.clone(),new De(e,t),new De(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new ma(this.currentPoint.clone(),new De(e,t),new De(n,s),new De(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ya(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(e+a,t+h,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,h){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,o,a,h),this}absellipse(e,t,n,s,r,o,a,h){let l=new ho(e,t,n,s,r,o,a,h);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},qs=class extends _a{constructor(e){super(e),this.uuid=qi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new _a().fromJSON(s))}return this}};function dg(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=up(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,h,l;if(n&&(r=xg(i,e,r,t)),i.length>80*t){a=1/0,h=1/0;let u=-1/0,f=-1/0;for(let m=t;m<s;m+=t){let c=i[m],v=i[m+1];c<a&&(a=c),v<h&&(h=v),c>u&&(u=c),v>f&&(f=v)}l=Math.max(u-a,f-h),l=l!==0?32767/l:0}return ba(r,o,t,a,h,l,0),o}function up(i,e,t,n,s){let r;if(s===Rg(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=gd(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=gd(o/n|0,i[o],i[o+1],r);return r&&uo(r,r.next)&&(Ma(r),r=r.next),r}function cr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(uo(t,t.next)||Vt(t.prev,t,t.next)===0)){if(Ma(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ba(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Mg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let h=i.prev,l=i.next;if(r?mg(i,n,s,r):pg(i)){e.push(h.i,i.i,l.i),Ma(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=gg(cr(i),e),ba(i,e,t,n,s,r,2)):o===2&&vg(i,e,t,n,s,r):ba(cr(i),e,t,n,s,r,1);break}}}function pg(i){let e=i.prev,t=i,n=i.next;if(Vt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,h=t.y,l=n.y,u=Math.min(s,r,o),f=Math.min(a,h,l),m=Math.max(s,r,o),c=Math.max(a,h,l),v=n.next;for(;v!==e;){if(v.x>=u&&v.x<=m&&v.y>=f&&v.y<=c&&Jo(s,a,r,h,o,l,v.x,v.y)&&Vt(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function mg(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Vt(s,r,o)>=0)return!1;let a=s.x,h=r.x,l=o.x,u=s.y,f=r.y,m=o.y,c=Math.min(a,h,l),v=Math.min(u,f,m),p=Math.max(a,h,l),g=Math.max(u,f,m),d=fu(c,v,e,t,n),_=fu(p,g,e,t,n),b=i.prevZ,x=i.nextZ;for(;b&&b.z>=d&&x&&x.z<=_;){if(b.x>=c&&b.x<=p&&b.y>=v&&b.y<=g&&b!==s&&b!==o&&Jo(a,u,h,f,l,m,b.x,b.y)&&Vt(b.prev,b,b.next)>=0||(b=b.prevZ,x.x>=c&&x.x<=p&&x.y>=v&&x.y<=g&&x!==s&&x!==o&&Jo(a,u,h,f,l,m,x.x,x.y)&&Vt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;b&&b.z>=d;){if(b.x>=c&&b.x<=p&&b.y>=v&&b.y<=g&&b!==s&&b!==o&&Jo(a,u,h,f,l,m,b.x,b.y)&&Vt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;x&&x.z<=_;){if(x.x>=c&&x.x<=p&&x.y>=v&&x.y<=g&&x!==s&&x!==o&&Jo(a,u,h,f,l,m,x.x,x.y)&&Vt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function gg(i,e){let t=i;do{let n=t.prev,s=t.next.next;!uo(n,s)&&dp(n,t,t.next,s)&&wa(n,s)&&wa(s,n)&&(e.push(n.i,t.i,s.i),Ma(t),Ma(t.next),t=i=s),t=t.next}while(t!==i);return cr(t)}function vg(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ag(o,a)){let h=pp(o,a);o=cr(o,o.next),h=cr(h,h.next),ba(o,e,t,n,s,r,0),ba(h,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function xg(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,h=r<o-1?e[r+1]*n:i.length,l=up(i,a,h,n,!1);l===l.next&&(l.steiner=!0),s.push(Tg(l))}s.sort(yg);for(let r=0;r<s.length;r++)t=_g(s[r],t);return t}function yg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function _g(i,e){let t=bg(i,e);if(!t)return e;let n=pp(t,i);return cr(n,n.next),cr(t,t.next)}function bg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(uo(i,t))return t;do{if(uo(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,h=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=h&&n!==t.x&&fp(s<l?n:r,s,h,l,s<l?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);wa(t,i)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&wg(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function wg(i,e){return Vt(i.prev,i,e.prev)<0&&Vt(e.next,i,i.next)<0}function Mg(i,e,t,n){let s=i;do s.z===0&&(s.z=fu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Sg(s)}function Sg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let h=t;for(;a>0||h>0&&o;)a!==0&&(h===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,h--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function fu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Tg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function fp(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Jo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&fp(i,e,t,n,s,r,o,a)}function Ag(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Eg(i,e)&&(wa(i,e)&&wa(e,i)&&Cg(i,e)&&(Vt(i.prev,i,e.prev)||Vt(i,e.prev,e))||uo(i,e)&&Vt(i.prev,i,i.next)>0&&Vt(e.prev,e,e.next)>0)}function Vt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function uo(i,e){return i.x===e.x&&i.y===e.y}function dp(i,e,t,n){let s=Tl(Vt(i,e,t)),r=Tl(Vt(i,e,n)),o=Tl(Vt(t,n,i)),a=Tl(Vt(t,n,e));return!!(s!==r&&o!==a||s===0&&Sl(i,t,e)||r===0&&Sl(i,n,e)||o===0&&Sl(t,i,n)||a===0&&Sl(t,e,n))}function Sl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Tl(i){return i>0?1:i<0?-1:0}function Eg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&dp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function wa(i,e){return Vt(i.prev,i,i.next)<0?Vt(i,e,i.next)>=0&&Vt(i,i.prev,e)>=0:Vt(i,e,i.prev)<0||Vt(i,i.next,e)<0}function Cg(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function pp(i,e){let t=du(i.i,i.x,i.y),n=du(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function gd(i,e,t,n){let s=du(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ma(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function du(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Rg(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var pu=class{static triangulate(e,t,n=2){return dg(e,t,n)}},Qr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];vd(e),xd(n,e);let o=e.length;t.forEach(vd);for(let h=0;h<t.length;h++)s.push(o),o+=t[h].length,xd(n,t[h]);let a=pu.triangulate(n,s);for(let h=0;h<a.length;h+=3)r.push(a.slice(h,h+3));return r}};function vd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function xd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Sa=class i extends zl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var zt=class i extends it{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),h=Math.floor(s),l=a+1,u=h+1,f=e/a,m=t/h,c=[],v=[],p=[],g=[];for(let d=0;d<u;d++){let _=d*m-o;for(let b=0;b<l;b++){let x=b*f-r;v.push(x,-_,0),p.push(0,0,1),g.push(b/a),g.push(1-d/h)}}for(let d=0;d<h;d++)for(let _=0;_<a;_++){let b=_+l*d,x=_+l*(d+1),A=_+1+l*(d+1),T=_+1+l*d;c.push(b,x,T),c.push(x,A,T)}this.setIndex(c),this.setAttribute("position",new Ne(v,3)),this.setAttribute("normal",new Ne(p,3)),this.setAttribute("uv",new Ne(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var hr=class i extends it{constructor(e=new qs([new De(0,.5),new De(-.5,-.5),new De(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,h=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,h,u),a+=h,h=0;this.setIndex(n),this.setAttribute("position",new Ne(s,3)),this.setAttribute("normal",new Ne(r,3)),this.setAttribute("uv",new Ne(o,2));function l(u){let f=s.length/3,m=u.extractPoints(t),c=m.shape,v=m.holes;Qr.isClockWise(c)===!1&&(c=c.reverse());for(let g=0,d=v.length;g<d;g++){let _=v[g];Qr.isClockWise(_)===!0&&(v[g]=_.reverse())}let p=Qr.triangulateShape(c,v);for(let g=0,d=v.length;g<d;g++){let _=v[g];c=c.concat(_)}for(let g=0,d=c.length;g<d;g++){let _=c[g];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let g=0,d=p.length;g<d;g++){let _=p[g],b=_[0]+f,x=_[1]+f,A=_[2]+f;n.push(b,x,A),h+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Pg(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function Pg(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Ki=class i extends it{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let h=Math.min(o+a,Math.PI),l=0,u=[],f=new X,m=new X,c=[],v=[],p=[],g=[];for(let d=0;d<=n;d++){let _=[],b=d/n,x=0;d===0&&o===0?x=.5/t:d===n&&h===Math.PI&&(x=-.5/t);for(let A=0;A<=t;A++){let T=A/t;f.x=-e*Math.cos(s+T*r)*Math.sin(o+b*a),f.y=e*Math.cos(o+b*a),f.z=e*Math.sin(s+T*r)*Math.sin(o+b*a),v.push(f.x,f.y,f.z),m.copy(f).normalize(),p.push(m.x,m.y,m.z),g.push(T+x,1-b),_.push(l++)}u.push(_)}for(let d=0;d<n;d++)for(let _=0;_<t;_++){let b=u[d][_+1],x=u[d][_],A=u[d+1][_],T=u[d+1][_+1];(d!==0||o>0)&&c.push(b,x,T),(d!==n-1||h<Math.PI)&&c.push(x,A,T)}this.setIndex(c),this.setAttribute("position",new Ne(v,3)),this.setAttribute("normal",new Ne(p,3)),this.setAttribute("uv",new Ne(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ta=class i extends it{constructor(e=new xa(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new X,h=new X,l=new De,u=new X,f=[],m=[],c=[],v=[];p(),this.setIndex(v),this.setAttribute("position",new Ne(f,3)),this.setAttribute("normal",new Ne(m,3)),this.setAttribute("uv",new Ne(c,2));function p(){for(let b=0;b<t;b++)g(b);g(r===!1?t:0),_(),d()}function g(b){u=e.getPointAt(b/t,u);let x=o.normals[b],A=o.binormals[b];for(let T=0;T<=s;T++){let R=T/s*Math.PI*2,w=Math.sin(R),M=-Math.cos(R);h.x=M*x.x+w*A.x,h.y=M*x.y+w*A.y,h.z=M*x.z+w*A.z,h.normalize(),m.push(h.x,h.y,h.z),a.x=u.x+n*h.x,a.y=u.y+n*h.y,a.z=u.z+n*h.z,f.push(a.x,a.y,a.z)}}function d(){for(let b=1;b<=t;b++)for(let x=1;x<=s;x++){let A=(s+1)*(b-1)+(x-1),T=(s+1)*b+(x-1),R=(s+1)*b+x,w=(s+1)*(b-1)+x;v.push(A,T,w),v.push(T,R,w)}}function _(){for(let b=0;b<=t;b++)for(let x=0;x<=s;x++)l.x=b/t,l.y=x/s,c.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new uu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Gl=class extends Xs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Hl=class extends Xs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Al(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ig(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ur=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Wl=class extends ur{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ou,endingEnd:ou}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],h=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case au:r=e,a=2*t-n;break;case lu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(h===void 0)switch(this.getSettings_().endingEnd){case au:o=e,h=2*n-t;break;case lu:o=1,h=n+s[1]-s[0];break;default:o=e-1,h=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(h-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,l=h-a,u=this._offsetPrev,f=this._offsetNext,m=this._weightPrev,c=this._weightNext,v=(n-t)/(s-t),p=v*v,g=p*v,d=-m*g+2*m*p-m*v,_=(1+m)*g+(-1.5-2*m)*p+(-.5+m)*v+1,b=(-1-c)*g+(1.5+c)*p+.5*v,x=c*g-c*p;for(let A=0;A!==a;++A)r[A]=d*o[u+A]+_*o[l+A]+b*o[h+A]+x*o[f+A];return r}},Xl=class extends ur{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,l=h-a,u=(n-t)/(s-t),f=1-u;for(let m=0;m!==a;++m)r[m]=o[l+m]*f+o[h+m]*u;return r}},ql=class extends ur{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ai=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Al(t,this.TimeBufferType),this.values=Al(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Al(e.times,Array),values:Al(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ta:t=this.InterpolantFactoryMethodDiscrete;break;case Rl:t=this.InterpolantFactoryMethodLinear;break;case El:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ta;case this.InterpolantFactoryMethodLinear:return Rl;case this.InterpolantFactoryMethodSmooth:return El}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let h=n[a];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,h),e=!1;break}if(o!==null&&o>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,h,o),e=!1;break}o=h}if(s!==void 0&&Ig(s))for(let a=0,h=s.length;a!==h;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===El,r=e.length-1,o=1;for(let a=1;a<r;++a){let h=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)h=!0;else{let f=a*n,m=f-n,c=f+n;for(let v=0;v!==n;++v){let p=t[f+v];if(p!==t[m+v]||p!==t[c+v]){h=!0;break}}}if(h){if(a!==o){e[o]=e[a];let f=a*n,m=o*n;for(let c=0;c!==n;++c)t[m+c]=t[f+c]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,h=o*n,l=0;l!==n;++l)t[h+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=Rl;var Ys=class extends ai{constructor(e,t,n){super(e,t,n)}};Ys.prototype.ValueTypeName="bool";Ys.prototype.ValueBufferType=Array;Ys.prototype.DefaultInterpolation=ta;Ys.prototype.InterpolantFactoryMethodLinear=void 0;Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Yl=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}};Yl.prototype.ValueTypeName="color";var $l=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}};$l.prototype.ValueTypeName="number";var Zl=class extends ur{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)Ln.slerpFlat(r,0,o,l-a,o,l,h);return r}},Aa=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Zl(this.times,this.values,this.getValueSize(),e)}};Aa.prototype.ValueTypeName="quaternion";Aa.prototype.InterpolantFactoryMethodSmooth=void 0;var $s=class extends ai{constructor(e,t,n){super(e,t,n)}};$s.prototype.ValueTypeName="string";$s.prototype.ValueBufferType=Array;$s.prototype.DefaultInterpolation=ta;$s.prototype.InterpolantFactoryMethodLinear=void 0;$s.prototype.InterpolantFactoryMethodSmooth=void 0;var Jl=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}};Jl.prototype.ValueTypeName="vector";var Kl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,h,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return h?h(u):u},this.setURLModifier=function(u){return h=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,m=l.length;f<m;f+=2){let c=l[f],v=l[f+1];if(c.global&&(c.lastIndex=0),c.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},mp=new Kl,jl=class{constructor(e){this.manager=e!==void 0?e:mp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};jl.DEFAULT_MATERIAL_NAME="__DEFAULT";var wn=class extends ca{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,h=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,h=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var _s=class extends it{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ql=class extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Uu="\\[\\]\\.:\\/",Lg=new RegExp("["+Uu+"]","g"),zu="[^"+Uu+"]",Dg="[^"+Uu.replace("\\.","")+"]",Ng=/((?:WC+[\/:])*)/.source.replace("WC",zu),Fg=/(WCOD+)?/.source.replace("WCOD",Dg),Ug=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zu),zg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zu),kg=new RegExp("^"+Ng+Fg+Ug+zg+"$"),Og=["material","materials","bones","map"],mu=class{constructor(e,t,n){let s=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},It=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Lg,"")}static parseTrackName(e){let t=kg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Og.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let h=n(a.children);if(h)return h}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=mu;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var G_=new Float32Array(1);var Ea=class extends Fl{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var yd=new pt,fr=class{constructor(e,t,n=0,s=1/0){this.ray=new oo(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ao,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return yd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yd),this}intersectObject(e,t=!0,n=[]){return gu(e,this,n,t),n.sort(_d),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)gu(e[s],this,n,t);return n.sort(_d),n}};function _d(i,e){return i.distance-e.distance}function gu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)gu(r[o],e,t,!0)}}function ku(i,e,t,n){let s=Bg(n);switch(t){case Eu:return i*e;case go:return i*e/s.components*s.byteLength;case dc:return i*e/s.components*s.byteLength;case Ru:return i*e*2/s.components*s.byteLength;case pc:return i*e*2/s.components*s.byteLength;case Cu:return i*e*3/s.components*s.byteLength;case un:return i*e*4/s.components*s.byteLength;case mc:return i*e*4/s.components*s.byteLength;case Pa:case Ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case La:case Da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vc:case yc:return Math.max(i,16)*Math.max(e,8)/4;case gc:case xc:return Math.max(i,8)*Math.max(e,8)/2;case _c:case bc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Tc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Cc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Fc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Uc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case zc:case kc:case Oc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Bc:case Vc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Gc:case Hc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Bg(i){switch(i){case yi:case Mu:return{byteLength:1,components:1};case fo:case Su:case Dn:return{byteLength:2,components:1};case uc:case fc:return{byteLength:2,components:4};case es:case hc:case li:return{byteLength:4,components:1};case Tu:case Au:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Op(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Gg(i){let e=new WeakMap;function t(a,h){let l=a.array,u=a.usage,f=l.byteLength,m=i.createBuffer();i.bindBuffer(h,m),i.bufferData(h,l,u),a.onUploadCallback();let c;if(l instanceof Float32Array)c=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)c=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?c=i.HALF_FLOAT:c=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)c=i.SHORT;else if(l instanceof Uint32Array)c=i.UNSIGNED_INT;else if(l instanceof Int32Array)c=i.INT;else if(l instanceof Int8Array)c=i.BYTE;else if(l instanceof Uint8Array)c=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)c=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:m,type:c,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,h,l){let u=h.array,f=h.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,u);else{f.sort((c,v)=>c.start-v.start);let m=0;for(let c=1;c<f.length;c++){let v=f[m],p=f[c];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++m,f[m]=p)}f.length=m+1;for(let c=0,v=f.length;c<v;c++){let p=f[c];i.bufferSubData(l,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let h=e.get(a);h&&(i.deleteBuffer(h.buffer),e.delete(a))}function o(a,h){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,h));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,h),l.version=a.version}}return{get:s,remove:r,update:o}}var Hg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wg=`#ifdef USE_ALPHAHASH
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
#endif`,Xg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$g=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zg=`#ifdef USE_AOMAP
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
#endif`,Jg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kg=`#ifdef USE_BATCHING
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
#endif`,jg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,e1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,t1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,n1=`#ifdef USE_IRIDESCENCE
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
#endif`,i1=`#ifdef USE_BUMPMAP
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
#endif`,s1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,r1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,o1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,a1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,l1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,c1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,h1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,u1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,f1=`#define PI 3.141592653589793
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
} // validated`,d1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,p1=`vec3 transformedNormal = objectNormal;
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
#endif`,m1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,g1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,v1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,x1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,y1="gl_FragColor = linearToOutputTexel( gl_FragColor );",_1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,b1=`#ifdef USE_ENVMAP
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
#endif`,w1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,M1=`#ifdef USE_ENVMAP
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
#endif`,S1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,T1=`#ifdef USE_ENVMAP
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
#endif`,A1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,E1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,C1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,R1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,P1=`#ifdef USE_GRADIENTMAP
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
}`,I1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,L1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,D1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,N1=`uniform bool receiveShadow;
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
#endif`,F1=`#ifdef USE_ENVMAP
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
#endif`,U1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,z1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,k1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,O1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,B1=`PhysicalMaterial material;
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
#endif`,V1=`struct PhysicalMaterial {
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
}`,G1=`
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
#endif`,H1=`#if defined( RE_IndirectDiffuse )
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
#endif`,W1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,X1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,q1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Z1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,J1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,K1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,j1=`#if defined( USE_POINTS_UV )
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
#endif`,Q1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ev=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,iv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sv=`#ifdef USE_MORPHTARGETS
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
#endif`,rv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ov=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,av=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,uv=`#ifdef USE_NORMALMAP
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
#endif`,fv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_v=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Av=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ev=`float getShadowMask() {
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
}`,Cv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rv=`#ifdef USE_SKINNING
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
#endif`,Pv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Iv=`#ifdef USE_SKINNING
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
#endif`,Lv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Uv=`#ifdef USE_TRANSMISSION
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
#endif`,zv=`#ifdef USE_TRANSMISSION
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
#endif`,kv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hv=`uniform sampler2D t2D;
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
}`,Wv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,qv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$v=`#include <common>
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
}`,Zv=`#if DEPTH_PACKING == 3200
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
}`,Jv=`#define DISTANCE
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
}`,Kv=`#define DISTANCE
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
}`,jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ex=`uniform float scale;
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
}`,tx=`uniform vec3 diffuse;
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
}`,nx=`#include <common>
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
}`,ix=`uniform vec3 diffuse;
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
}`,sx=`#define LAMBERT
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
}`,rx=`#define LAMBERT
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
}`,ox=`#define MATCAP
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
}`,ax=`#define MATCAP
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
}`,lx=`#define NORMAL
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
}`,cx=`#define NORMAL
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
}`,hx=`#define PHONG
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
}`,ux=`#define PHONG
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
}`,fx=`#define STANDARD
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
}`,dx=`#define STANDARD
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
}`,px=`#define TOON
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
}`,mx=`#define TOON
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
}`,gx=`uniform float size;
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
}`,vx=`uniform vec3 diffuse;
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
}`,xx=`#include <common>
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
}`,yx=`uniform vec3 color;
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
}`,_x=`uniform float rotation;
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
}`,bx=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:Hg,alphahash_pars_fragment:Wg,alphamap_fragment:Xg,alphamap_pars_fragment:qg,alphatest_fragment:Yg,alphatest_pars_fragment:$g,aomap_fragment:Zg,aomap_pars_fragment:Jg,batching_pars_vertex:Kg,batching_vertex:jg,begin_vertex:Qg,beginnormal_vertex:e1,bsdfs:t1,iridescence_fragment:n1,bumpmap_pars_fragment:i1,clipping_planes_fragment:s1,clipping_planes_pars_fragment:r1,clipping_planes_pars_vertex:o1,clipping_planes_vertex:a1,color_fragment:l1,color_pars_fragment:c1,color_pars_vertex:h1,color_vertex:u1,common:f1,cube_uv_reflection_fragment:d1,defaultnormal_vertex:p1,displacementmap_pars_vertex:m1,displacementmap_vertex:g1,emissivemap_fragment:v1,emissivemap_pars_fragment:x1,colorspace_fragment:y1,colorspace_pars_fragment:_1,envmap_fragment:b1,envmap_common_pars_fragment:w1,envmap_pars_fragment:M1,envmap_pars_vertex:S1,envmap_physical_pars_fragment:F1,envmap_vertex:T1,fog_vertex:A1,fog_pars_vertex:E1,fog_fragment:C1,fog_pars_fragment:R1,gradientmap_pars_fragment:P1,lightmap_pars_fragment:I1,lights_lambert_fragment:L1,lights_lambert_pars_fragment:D1,lights_pars_begin:N1,lights_toon_fragment:U1,lights_toon_pars_fragment:z1,lights_phong_fragment:k1,lights_phong_pars_fragment:O1,lights_physical_fragment:B1,lights_physical_pars_fragment:V1,lights_fragment_begin:G1,lights_fragment_maps:H1,lights_fragment_end:W1,logdepthbuf_fragment:X1,logdepthbuf_pars_fragment:q1,logdepthbuf_pars_vertex:Y1,logdepthbuf_vertex:$1,map_fragment:Z1,map_pars_fragment:J1,map_particle_fragment:K1,map_particle_pars_fragment:j1,metalnessmap_fragment:Q1,metalnessmap_pars_fragment:ev,morphinstance_vertex:tv,morphcolor_vertex:nv,morphnormal_vertex:iv,morphtarget_pars_vertex:sv,morphtarget_vertex:rv,normal_fragment_begin:ov,normal_fragment_maps:av,normal_pars_fragment:lv,normal_pars_vertex:cv,normal_vertex:hv,normalmap_pars_fragment:uv,clearcoat_normal_fragment_begin:fv,clearcoat_normal_fragment_maps:dv,clearcoat_pars_fragment:pv,iridescence_pars_fragment:mv,opaque_fragment:gv,packing:vv,premultiplied_alpha_fragment:xv,project_vertex:yv,dithering_fragment:_v,dithering_pars_fragment:bv,roughnessmap_fragment:wv,roughnessmap_pars_fragment:Mv,shadowmap_pars_fragment:Sv,shadowmap_pars_vertex:Tv,shadowmap_vertex:Av,shadowmask_pars_fragment:Ev,skinbase_vertex:Cv,skinning_pars_vertex:Rv,skinning_vertex:Pv,skinnormal_vertex:Iv,specularmap_fragment:Lv,specularmap_pars_fragment:Dv,tonemapping_fragment:Nv,tonemapping_pars_fragment:Fv,transmission_fragment:Uv,transmission_pars_fragment:zv,uv_pars_fragment:kv,uv_pars_vertex:Ov,uv_vertex:Bv,worldpos_vertex:Vv,background_vert:Gv,background_frag:Hv,backgroundCube_vert:Wv,backgroundCube_frag:Xv,cube_vert:qv,cube_frag:Yv,depth_vert:$v,depth_frag:Zv,distanceRGBA_vert:Jv,distanceRGBA_frag:Kv,equirect_vert:jv,equirect_frag:Qv,linedashed_vert:ex,linedashed_frag:tx,meshbasic_vert:nx,meshbasic_frag:ix,meshlambert_vert:sx,meshlambert_frag:rx,meshmatcap_vert:ox,meshmatcap_frag:ax,meshnormal_vert:lx,meshnormal_frag:cx,meshphong_vert:hx,meshphong_frag:ux,meshphysical_vert:fx,meshphysical_frag:dx,meshtoon_vert:px,meshtoon_frag:mx,points_vert:gx,points_frag:vx,shadow_vert:xx,shadow_frag:yx,sprite_vert:_x,sprite_frag:bx},ze={common:{diffuse:{value:new dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new dt(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},ns={basic:{uniforms:Mn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:Mn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new dt(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:Mn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new dt(0)},specular:{value:new dt(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:Mn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:Mn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new dt(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:Mn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:Mn([ze.points,ze.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:Mn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:Mn([ze.common,ze.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:Mn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:Mn([ze.sprite,ze.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:Mn([ze.common,ze.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:Mn([ze.lights,ze.fog,{color:{value:new dt(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};ns.physical={uniforms:Mn([ns.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new dt(0)},specularColor:{value:new dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var Wc={r:0,b:0,g:0},vr=new hn,wx=new pt;function Mx(i,e,t,n,s,r,o){let a=new dt(0),h=r===!0?0:1,l,u,f=null,m=0,c=null;function v(b){let x=b.isScene===!0?b.background:null;return x&&x.isTexture&&(x=(b.backgroundBlurriness>0?t:e).get(x)),x}function p(b){let x=!1,A=v(b);A===null?d(a,h):A&&A.isColor&&(d(A,1),x=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(b,x){let A=v(x);A&&(A.isCubeTexture||A.mapping===Ca)?(u===void 0&&(u=new Fe(new Zi(1,1,1),new lt({name:"BackgroundCubeMaterial",uniforms:gr(ns.backgroundCube.uniforms),vertexShader:ns.backgroundCube.vertexShader,fragmentShader:ns.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,R,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),vr.copy(x.backgroundRotation),vr.x*=-1,vr.y*=-1,vr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(vr.y*=-1,vr.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(wx.makeRotationFromEuler(vr)),u.material.toneMapped=mt.getTransfer(A.colorSpace)!==Mt,(f!==A||m!==A.version||c!==i.toneMapping)&&(u.material.needsUpdate=!0,f=A,m=A.version,c=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Fe(new zt(2,2),new lt({name:"BackgroundMaterial",uniforms:gr(ns.background.uniforms),vertexShader:ns.background.vertexShader,fragmentShader:ns.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=mt.getTransfer(A.colorSpace)!==Mt,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(f!==A||m!==A.version||c!==i.toneMapping)&&(l.material.needsUpdate=!0,f=A,m=A.version,c=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function d(b,x){b.getRGB(Wc,Nu(i)),n.buffers.color.setClear(Wc.r,Wc.g,Wc.b,x,o)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,x=1){a.set(b),h=x,d(a,h)},getClearAlpha:function(){return h},setClearAlpha:function(b){h=b,d(a,h)},render:p,addToRenderList:g,dispose:_}}function Sx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,o=!1;function a(y,C,L,B,D){let O=!1,k=f(B,L,C);r!==k&&(r=k,l(r.object)),O=c(y,B,L,D),O&&v(y,B,L,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,x(y,C,L,B),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function h(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function f(y,C,L){let B=L.wireframe===!0,D=n[y.id];D===void 0&&(D={},n[y.id]=D);let O=D[C.id];O===void 0&&(O={},D[C.id]=O);let k=O[B];return k===void 0&&(k=m(h()),O[B]=k),k}function m(y){let C=[],L=[],B=[];for(let D=0;D<t;D++)C[D]=0,L[D]=0,B[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:B,object:y,attributes:{},index:null}}function c(y,C,L,B){let D=r.attributes,O=C.attributes,k=0,V=L.getAttributes();for(let H in V)if(V[H].location>=0){let se=D[H],Z=O[H];if(Z===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(Z=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(Z=y.instanceColor)),se===void 0||se.attribute!==Z||Z&&se.data!==Z.data)return!0;k++}return r.attributesNum!==k||r.index!==B}function v(y,C,L,B){let D={},O=C.attributes,k=0,V=L.getAttributes();for(let H in V)if(V[H].location>=0){let se=O[H];se===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(se=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(se=y.instanceColor));let Z={};Z.attribute=se,se&&se.data&&(Z.data=se.data),D[H]=Z,k++}r.attributes=D,r.attributesNum=k,r.index=B}function p(){let y=r.newAttributes;for(let C=0,L=y.length;C<L;C++)y[C]=0}function g(y){d(y,0)}function d(y,C){let L=r.newAttributes,B=r.enabledAttributes,D=r.attributeDivisors;L[y]=1,B[y]===0&&(i.enableVertexAttribArray(y),B[y]=1),D[y]!==C&&(i.vertexAttribDivisor(y,C),D[y]=C)}function _(){let y=r.newAttributes,C=r.enabledAttributes;for(let L=0,B=C.length;L<B;L++)C[L]!==y[L]&&(i.disableVertexAttribArray(L),C[L]=0)}function b(y,C,L,B,D,O,k){k===!0?i.vertexAttribIPointer(y,C,L,D,O):i.vertexAttribPointer(y,C,L,B,D,O)}function x(y,C,L,B){p();let D=B.attributes,O=L.getAttributes(),k=C.defaultAttributeValues;for(let V in O){let H=O[V];if(H.location>=0){let j=D[V];if(j===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(j=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(j=y.instanceColor)),j!==void 0){let se=j.normalized,Z=j.itemSize,Q=e.get(j);if(Q===void 0)continue;let K=Q.buffer,N=Q.type,ve=Q.bytesPerElement,Y=N===i.INT||N===i.UNSIGNED_INT||j.gpuType===hc;if(j.isInterleavedBufferAttribute){let ee=j.data,oe=ee.stride,we=j.offset;if(ee.isInstancedInterleavedBuffer){for(let ye=0;ye<H.locationSize;ye++)d(H.location+ye,ee.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ye=0;ye<H.locationSize;ye++)g(H.location+ye);i.bindBuffer(i.ARRAY_BUFFER,K);for(let ye=0;ye<H.locationSize;ye++)b(H.location+ye,Z/H.locationSize,N,se,oe*ve,(we+Z/H.locationSize*ye)*ve,Y)}else{if(j.isInstancedBufferAttribute){for(let ee=0;ee<H.locationSize;ee++)d(H.location+ee,j.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ee=0;ee<H.locationSize;ee++)g(H.location+ee);i.bindBuffer(i.ARRAY_BUFFER,K);for(let ee=0;ee<H.locationSize;ee++)b(H.location+ee,Z/H.locationSize,N,se,Z*ve,Z/H.locationSize*ee*ve,Y)}}else if(k!==void 0){let se=k[V];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(H.location,se);break;case 3:i.vertexAttrib3fv(H.location,se);break;case 4:i.vertexAttrib4fv(H.location,se);break;default:i.vertexAttrib1fv(H.location,se)}}}}_()}function A(){w();for(let y in n){let C=n[y];for(let L in C){let B=C[L];for(let D in B)u(B[D].object),delete B[D];delete C[L]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;let C=n[y.id];for(let L in C){let B=C[L];for(let D in B)u(B[D].object),delete B[D];delete C[L]}delete n[y.id]}function R(y){for(let C in n){let L=n[C];if(L[y.id]===void 0)continue;let B=L[y.id];for(let D in B)u(B[D].object),delete B[D];delete L[y.id]}}function w(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:p,enableAttribute:g,disableUnusedAttributes:_}}function Tx(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,f){f!==0&&(i.drawArraysInstanced(n,l,u,f),t.update(u,n,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let c=0;for(let v=0;v<f;v++)c+=u[v];t.update(c,n,1)}function h(l,u,f,m){if(f===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let v=0;v<l.length;v++)o(l[v],u[v],m[v]);else{c.multiDrawArraysInstancedWEBGL(n,l,0,u,0,m,0,f);let v=0;for(let p=0;p<f;p++)v+=u[p]*m[p];t.update(v,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=h}function Ax(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==un&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let w=R===Dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==yi&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==li&&!w)}function h(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=h(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.logarithmicDepthBuffer===!0,m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=v>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:m,maxTextures:c,maxVertexTextures:v,maxTextureSize:p,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:x,vertexTextures:A,maxSamples:T}}function Ex(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Wi,a=new st,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(f,m){let c=f.length!==0||m||n!==0||s;return s=m,n=f.length,c},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,m){t=u(f,m,0)},this.setState=function(f,m,c){let v=f.clippingPlanes,p=f.clipIntersection,g=f.clipShadows,d=i.get(f);if(!s||v===null||v.length===0||r&&!g)r?u(null):l();else{let _=r?0:n,b=_*4,x=d.clippingState||null;h.value=x,x=u(v,m,b,c);for(let A=0;A!==b;++A)x[A]=t[A];d.clippingState=x,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=_}};function l(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,m,c,v){let p=f!==null?f.length:0,g=null;if(p!==0){if(g=h.value,v!==!0||g===null){let d=c+p*4,_=m.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<d)&&(g=new Float32Array(d));for(let b=0,x=c;b!==p;++b,x+=4)o.copy(f[b]).applyMatrix4(_,a),o.normal.toArray(g,x),g[x+3]=o.constant}h.value=g,h.needsUpdate=!0}return e.numPlanes=p,e.numIntersection=0,g}}function Cx(i){let e=new WeakMap;function t(o,a){return a===ac?o.mapping=pr:a===lc&&(o.mapping=mr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ac||a===lc)if(e.has(o)){let h=e.get(o).texture;return t(h,o.mapping)}else{let h=o.image;if(h&&h.height>0){let l=new Nl(h.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let h=e.get(a);h!==void 0&&(e.delete(a),h.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var xo=4,gp=[.125,.215,.35,.446,.526,.582],_r=20,Ou=new wn,vp=new dt,Bu=null,Vu=0,Gu=0,Hu=!1,yr=(1+Math.sqrt(5))/2,vo=1/yr,xp=[new X(-yr,vo,0),new X(yr,vo,0),new X(-vo,0,yr),new X(vo,0,yr),new X(0,yr,-vo),new X(0,yr,vo),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],Rx=new X,Yc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Rx}=r;Bu=this._renderer.getRenderTarget(),Vu=this._renderer.getActiveCubeFace(),Gu=this._renderer.getActiveMipmapLevel(),Hu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,n,s,h,a),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_p(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Bu,Vu,Gu),this._renderer.xr.enabled=Hu,e.scissorTest=!1,Xc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===pr||e.mapping===mr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Bu=this._renderer.getRenderTarget(),Vu=this._renderer.getActiveCubeFace(),Gu=this._renderer.getActiveMipmapLevel(),Hu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Rt,minFilter:Rt,generateMipmaps:!1,type:Dn,format:un,colorSpace:vs,depthBuffer:!1},s=yp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Px(r)),this._blurMaterial=Ix(r,e,t)}return s}_compileMaterial(e){let t=new Fe(this._lodPlanes[0],e);this._renderer.compile(t,Ou)}_sceneToCubeUV(e,t,n,s,r){let h=new Qt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,m=f.autoClear,c=f.toneMapping;f.getClearColor(vp),f.toneMapping=Ui,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let p=new oa({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),g=new Fe(new Zi,p),d=!1,_=e.background;_?_.isColor&&(p.color.copy(_),e.background=null,d=!0):(p.color.copy(vp),d=!0);for(let b=0;b<6;b++){let x=b%3;x===0?(h.up.set(0,l[b],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x+u[b],r.y,r.z)):x===1?(h.up.set(0,0,l[b]),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y+u[b],r.z)):(h.up.set(0,l[b],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y,r.z+u[b]));let A=this._cubeSize;Xc(s,x*A,b>2?A:0,A,A),f.setRenderTarget(s),d&&f.render(g,h),f.render(e,h)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=c,f.autoClear=m,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===pr||e.mapping===mr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=bp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_p());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Fe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let h=this._cubeSize;Xc(t,0,0,3*h,2*h),n.setRenderTarget(t),n.render(o,Ou)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=xp[(s-r-1)%xp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let h=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Fe(this._lodPlanes[s],l),m=l.uniforms,c=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*c):2*Math.PI/(2*_r-1),p=r/v,g=isFinite(r)?1+Math.floor(u*p):_r;g>_r&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${_r}`);let d=[],_=0;for(let R=0;R<_r;++R){let w=R/p,M=Math.exp(-w*w/2);d.push(M),R===0?_+=M:R<g&&(_+=2*M)}for(let R=0;R<d.length;R++)d[R]=d[R]/_;m.envMap.value=e.texture,m.samples.value=g,m.weights.value=d,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);let{_lodMax:b}=this;m.dTheta.value=v,m.mipInt.value=b-n;let x=this._sizeLods[s],A=3*x*(s>b-xo?s-b+xo:0),T=4*(this._cubeSize-x);Xc(t,A,T,3*x,2*x),h.setRenderTarget(t),h.render(f,Ou)}};function Px(i){let e=[],t=[],n=[],s=i,r=i-xo+1+gp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let h=1/a;o>i-xo?h=gp[o-i+xo-1]:o===0&&(h=0),n.push(h);let l=1/(a-2),u=-l,f=1+l,m=[u,u,f,u,f,f,u,u,f,f,u,f],c=6,v=6,p=3,g=2,d=1,_=new Float32Array(p*v*c),b=new Float32Array(g*v*c),x=new Float32Array(d*v*c);for(let T=0;T<c;T++){let R=T%3*2/3-1,w=T>2?0:-1,M=[R,w,0,R+2/3,w,0,R+2/3,w+1,0,R,w,0,R+2/3,w+1,0,R,w+1,0];_.set(M,p*v*T),b.set(m,g*v*T);let y=[T,T,T,T,T,T];x.set(y,d*v*T)}let A=new it;A.setAttribute("position",new Ut(_,p)),A.setAttribute("uv",new Ut(b,g)),A.setAttribute("faceIndex",new Ut(x,d)),e.push(A),s>xo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function yp(i,e,t){let n=new Dt(i,e,t);return n.texture.mapping=Ca,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Ix(i,e,t){let n=new Float32Array(_r),s=new X(0,1,0);return new lt({name:"SphericalGaussianBlur",defines:{n:_r,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qu(),fragmentShader:`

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
		`,blending:bs,depthTest:!1,depthWrite:!1})}function _p(){return new lt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qu(),fragmentShader:`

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
		`,blending:bs,depthTest:!1,depthWrite:!1})}function bp(){return new lt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bs,depthTest:!1,depthWrite:!1})}function Qu(){return`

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
	`}function Lx(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let h=a.mapping,l=h===ac||h===lc,u=h===pr||h===mr;if(l||u){let f=e.get(a),m=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return t===null&&(t=new Yc(i)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let c=a.image;return l&&c&&c.height>0||u&&c&&s(c)?(t===null&&(t=new Yc(i)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let h=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&h++;return h===l}function r(a){let h=a.target;h.removeEventListener("dispose",r);let l=e.get(h);l!==void 0&&(e.delete(h),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Dx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&io("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Nx(i,e,t,n){let s={},r=new WeakMap;function o(f){let m=f.target;m.index!==null&&e.remove(m.index);for(let v in m.attributes)e.remove(m.attributes[v]);m.removeEventListener("dispose",o),delete s[m.id];let c=r.get(m);c&&(e.remove(c),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function a(f,m){return s[m.id]===!0||(m.addEventListener("dispose",o),s[m.id]=!0,t.memory.geometries++),m}function h(f){let m=f.attributes;for(let c in m)e.update(m[c],i.ARRAY_BUFFER)}function l(f){let m=[],c=f.index,v=f.attributes.position,p=0;if(c!==null){let _=c.array;p=c.version;for(let b=0,x=_.length;b<x;b+=3){let A=_[b+0],T=_[b+1],R=_[b+2];m.push(A,T,T,R,R,A)}}else if(v!==void 0){let _=v.array;p=v.version;for(let b=0,x=_.length/3-1;b<x;b+=3){let A=b+0,T=b+1,R=b+2;m.push(A,T,T,R,R,A)}}else return;let g=new(Du(m)?la:aa)(m,1);g.version=p;let d=r.get(f);d&&e.remove(d),r.set(f,g)}function u(f){let m=r.get(f);if(m){let c=f.index;c!==null&&m.version<c.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:h,getWireframeAttribute:u}}function Fx(i,e,t){let n;function s(m){n=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function h(m,c){i.drawElements(n,c,r,m*o),t.update(c,n,1)}function l(m,c,v){v!==0&&(i.drawElementsInstanced(n,c,r,m*o,v),t.update(c,n,v))}function u(m,c,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,c,0,r,m,0,v);let g=0;for(let d=0;d<v;d++)g+=c[d];t.update(g,n,1)}function f(m,c,v,p){if(v===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<m.length;d++)l(m[d]/o,c[d],p[d]);else{g.multiDrawElementsInstancedWEBGL(n,c,0,r,m,0,p,0,v);let d=0;for(let _=0;_<v;_++)d+=c[_]*p[_];t.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=h,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Ux(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function zx(i,e,t){let n=new WeakMap,s=new Lt;function r(o,a,h){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,m=n.get(a);if(m===void 0||m.count!==f){let M=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",M)};m!==void 0&&m.texture.dispose();let c=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],b=0;c===!0&&(b=1),v===!0&&(b=2),p===!0&&(b=3);let x=a.attributes.position.count*b,A=1;x>e.maxTextureSize&&(A=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let T=new Float32Array(x*A*4*f),R=new ra(T,x,A,f);R.type=li,R.needsUpdate=!0;let w=b*4;for(let y=0;y<f;y++){let C=g[y],L=d[y],B=_[y],D=x*A*4*y;for(let O=0;O<C.count;O++){let k=O*w;c===!0&&(s.fromBufferAttribute(C,O),T[D+k+0]=s.x,T[D+k+1]=s.y,T[D+k+2]=s.z,T[D+k+3]=0),v===!0&&(s.fromBufferAttribute(L,O),T[D+k+4]=s.x,T[D+k+5]=s.y,T[D+k+6]=s.z,T[D+k+7]=0),p===!0&&(s.fromBufferAttribute(B,O),T[D+k+8]=s.x,T[D+k+9]=s.y,T[D+k+10]=s.z,T[D+k+11]=B.itemSize===4?s.w:1)}}m={count:f,texture:R,size:new De(x,A)},n.set(a,m),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let c=0;for(let p=0;p<l.length;p++)c+=l[p];let v=a.morphTargetsRelative?1:1-c;h.getUniforms().setValue(i,"morphTargetBaseInfluence",v),h.getUniforms().setValue(i,"morphTargetInfluences",l)}h.getUniforms().setValue(i,"morphTargetsTexture",m.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function kx(i,e,t,n){let s=new WeakMap;function r(h){let l=n.render.frame,u=h.geometry,f=e.get(h,u);if(s.get(f)!==l&&(e.update(f),s.set(f,l)),h.isInstancedMesh&&(h.hasEventListener("dispose",a)===!1&&h.addEventListener("dispose",a),s.get(h)!==l&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),s.set(h,l))),h.isSkinnedMesh){let m=h.skeleton;s.get(m)!==l&&(m.update(),s.set(m,l))}return f}function o(){s=new WeakMap}function a(h){let l=h.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Bp=new Gn,wp=new ar(1,1),Vp=new ra,Gp=new ro,Hp=new ha,Mp=[],Sp=[],Tp=new Float32Array(16),Ap=new Float32Array(9),Ep=new Float32Array(4);function _o(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Mp[s];if(r===void 0&&(r=new Float32Array(s),Mp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function nn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function sn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Zc(i,e){let t=Sp[e];t===void 0&&(t=new Int32Array(e),Sp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ox(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2fv(this.addr,e),sn(t,e)}}function Vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;i.uniform3fv(this.addr,e),sn(t,e)}}function Gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4fv(this.addr,e),sn(t,e)}}function Hx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;Ep.set(n),i.uniformMatrix2fv(this.addr,!1,Ep),sn(t,n)}}function Wx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;Ap.set(n),i.uniformMatrix3fv(this.addr,!1,Ap),sn(t,n)}}function Xx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;Tp.set(n),i.uniformMatrix4fv(this.addr,!1,Tp),sn(t,n)}}function qx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2iv(this.addr,e),sn(t,e)}}function $x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3iv(this.addr,e),sn(t,e)}}function Zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4iv(this.addr,e),sn(t,e)}}function Jx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2uiv(this.addr,e),sn(t,e)}}function jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3uiv(this.addr,e),sn(t,e)}}function Qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4uiv(this.addr,e),sn(t,e)}}function ey(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(wp.compareFunction=Pu,r=wp):r=Bp,t.setTexture2D(e||r,s)}function ty(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Gp,s)}function ny(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Hp,s)}function iy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Vp,s)}function sy(i){switch(i){case 5126:return Ox;case 35664:return Bx;case 35665:return Vx;case 35666:return Gx;case 35674:return Hx;case 35675:return Wx;case 35676:return Xx;case 5124:case 35670:return qx;case 35667:case 35671:return Yx;case 35668:case 35672:return $x;case 35669:case 35673:return Zx;case 5125:return Jx;case 36294:return Kx;case 36295:return jx;case 36296:return Qx;case 35678:case 36198:case 36298:case 36306:case 35682:return ey;case 35679:case 36299:case 36307:return ty;case 35680:case 36300:case 36308:case 36293:return ny;case 36289:case 36303:case 36311:case 36292:return iy}}function ry(i,e){i.uniform1fv(this.addr,e)}function oy(i,e){let t=_o(e,this.size,2);i.uniform2fv(this.addr,t)}function ay(i,e){let t=_o(e,this.size,3);i.uniform3fv(this.addr,t)}function ly(i,e){let t=_o(e,this.size,4);i.uniform4fv(this.addr,t)}function cy(i,e){let t=_o(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function hy(i,e){let t=_o(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function uy(i,e){let t=_o(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function fy(i,e){i.uniform1iv(this.addr,e)}function dy(i,e){i.uniform2iv(this.addr,e)}function py(i,e){i.uniform3iv(this.addr,e)}function my(i,e){i.uniform4iv(this.addr,e)}function gy(i,e){i.uniform1uiv(this.addr,e)}function vy(i,e){i.uniform2uiv(this.addr,e)}function xy(i,e){i.uniform3uiv(this.addr,e)}function yy(i,e){i.uniform4uiv(this.addr,e)}function _y(i,e,t){let n=this.cache,s=e.length,r=Zc(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Bp,r[o])}function by(i,e,t){let n=this.cache,s=e.length,r=Zc(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Gp,r[o])}function wy(i,e,t){let n=this.cache,s=e.length,r=Zc(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Hp,r[o])}function My(i,e,t){let n=this.cache,s=e.length,r=Zc(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Vp,r[o])}function Sy(i){switch(i){case 5126:return ry;case 35664:return oy;case 35665:return ay;case 35666:return ly;case 35674:return cy;case 35675:return hy;case 35676:return uy;case 5124:case 35670:return fy;case 35667:case 35671:return dy;case 35668:case 35672:return py;case 35669:case 35673:return my;case 5125:return gy;case 36294:return vy;case 36295:return xy;case 36296:return yy;case 35678:case 36198:case 36298:case 36306:case 35682:return _y;case 35679:case 36299:case 36307:return by;case 35680:case 36300:case 36308:case 36293:return wy;case 36289:case 36303:case 36311:case 36292:return My}}var Xu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=sy(t.type)}},qu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Sy(t.type)}},Yu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Wu=/(\w+)(\])?(\[|\.)?/g;function Cp(i,e){i.seq.push(e),i.map[e.id]=e}function Ty(i,e,t){let n=i.name,s=n.length;for(Wu.lastIndex=0;;){let r=Wu.exec(n),o=Wu.lastIndex,a=r[1],h=r[2]==="]",l=r[3];if(h&&(a=a|0),l===void 0||l==="["&&o+2===s){Cp(t,l===void 0?new Xu(a,i,e):new qu(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Yu(a),Cp(t,f)),t=f}}}var yo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Ty(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],h=n[a.id];h.needsUpdate!==!1&&a.setValue(e,h.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Rp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ay=37297,Ey=0;function Cy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Pp=new st;function Ry(i){mt._getMatrix(Pp,mt.workingColorSpace,i);let e=`mat3( ${Pp.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case na:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ip(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Cy(i.getShaderSource(e),a)}else return r}function Py(i,e){let t=Ry(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Iy(i,e){let t;switch(e){case Gd:t="Linear";break;case Hd:t="Reinhard";break;case Wd:t="Cineon";break;case Xd:t="ACESFilmic";break;case Yd:t="AgX";break;case $d:t="Neutral";break;case qd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var qc=new X;function Ly(){mt.getLuminanceCoefficients(qc);let i=qc.x.toFixed(4),e=qc.y.toFixed(4),t=qc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Na).join(`
`)}function Ny(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Fy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Na(i){return i!==""}function Lp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Dp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Uy=/^[ \t]*#include +<([\w\d./]+)>/gm;function $u(i){return i.replace(Uy,ky)}var zy=new Map;function ky(i,e){let t=ct[e];if(t===void 0){let n=zy.get(e);if(n!==void 0)t=ct[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return $u(t)}var Oy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Np(i){return i.replace(Oy,By)}function By(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Vy(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===xu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Md?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ji&&(e="SHADOWMAP_TYPE_VSM"),e}function Gy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case pr:case mr:e="ENVMAP_TYPE_CUBE";break;case Ca:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Hy(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case mr:e="ENVMAP_MODE_REFRACTION";break}return e}function Wy(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case bu:e="ENVMAP_BLENDING_MULTIPLY";break;case Bd:e="ENVMAP_BLENDING_MIX";break;case Vd:e="ENVMAP_BLENDING_ADD";break}return e}function Xy(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function qy(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,h=Vy(t),l=Gy(t),u=Hy(t),f=Wy(t),m=Xy(t),c=Dy(t),v=Ny(r),p=s.createProgram(),g,d,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Na).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Na).join(`
`),d.length>0&&(d+=`
`)):(g=[Fp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Na).join(`
`),d=[Fp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ui?"#define TONE_MAPPING":"",t.toneMapping!==Ui?ct.tonemapping_pars_fragment:"",t.toneMapping!==Ui?Iy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,Py("linearToOutputTexel",t.outputColorSpace),Ly(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Na).join(`
`)),o=$u(o),o=Lp(o,t),o=Dp(o,t),a=$u(a),a=Lp(a,t),a=Dp(a,t),o=Np(o),a=Np(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",t.glslVersion===Iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let b=_+g+o,x=_+d+a,A=Rp(s,s.VERTEX_SHADER,b),T=Rp(s,s.FRAGMENT_SHADER,x);s.attachShader(p,A),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function R(C){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",B=s.getShaderInfoLog(A)||"",D=s.getShaderInfoLog(T)||"",O=L.trim(),k=B.trim(),V=D.trim(),H=!0,j=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,A,T);else{let se=Ip(s,A,"vertex"),Z=Ip(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+se+`
`+Z)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(k===""||V==="")&&(j=!1);j&&(C.diagnostics={runnable:H,programLog:O,vertexShader:{log:k,prefix:g},fragmentShader:{log:V,prefix:d}})}s.deleteShader(A),s.deleteShader(T),w=new yo(s,p),M=Fy(s,p)}let w;this.getUniforms=function(){return w===void 0&&R(this),w};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(p,Ay)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ey++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=A,this.fragmentShader=T,this}var Yy=0,Zu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ju(e),t.set(e,n)),n}},Ju=class{constructor(e){this.id=Yy++,this.code=e,this.usedTimes=0}};function $y(i,e,t,n,s,r,o){let a=new ao,h=new Zu,l=new Set,u=[],f=s.logarithmicDepthBuffer,m=s.vertexTextures,c=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,y,C,L,B){let D=L.fog,O=B.geometry,k=M.isMeshStandardMaterial?L.environment:null,V=(M.isMeshStandardMaterial?t:e).get(M.envMap||k),H=V&&V.mapping===Ca?V.image.height:null,j=v[M.type];M.precision!==null&&(c=s.getMaxPrecision(M.precision),c!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",c,"instead."));let se=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Z=se!==void 0?se.length:0,Q=0;O.morphAttributes.position!==void 0&&(Q=1),O.morphAttributes.normal!==void 0&&(Q=2),O.morphAttributes.color!==void 0&&(Q=3);let K,N,ve,Y;if(j){let vt=ns[j];K=vt.vertexShader,N=vt.fragmentShader}else K=M.vertexShader,N=M.fragmentShader,h.update(M),ve=h.getVertexShaderID(M),Y=h.getFragmentShaderID(M);let ee=i.getRenderTarget(),oe=i.state.buffers.depth.getReversed(),we=B.isInstancedMesh===!0,ye=B.isBatchedMesh===!0,xe=!!M.map,Ve=!!M.matcap,U=!!V,Ze=!!M.aoMap,Oe=!!M.lightMap,Ge=!!M.bumpMap,q=!!M.normalMap,Me=!!M.displacementMap,de=!!M.emissiveMap,be=!!M.metalnessMap,I=!!M.roughnessMap,F=M.anisotropy>0,E=M.clearcoat>0,S=M.dispersion>0,W=M.iridescence>0,$=M.sheen>0,le=M.transmission>0,J=F&&!!M.anisotropyMap,ne=E&&!!M.clearcoatMap,te=E&&!!M.clearcoatNormalMap,pe=E&&!!M.clearcoatRoughnessMap,_e=W&&!!M.iridescenceMap,he=W&&!!M.iridescenceThicknessMap,Ae=$&&!!M.sheenColorMap,Pe=$&&!!M.sheenRoughnessMap,Ue=!!M.specularMap,Ee=!!M.specularColorMap,et=!!M.specularIntensityMap,z=le&&!!M.transmissionMap,me=le&&!!M.thicknessMap,Ce=!!M.gradientMap,Le=!!M.alphaMap,Se=M.alphaTest>0,ge=!!M.alphaHash,We=!!M.extensions,tt=Ui;M.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(tt=i.toneMapping);let ht={shaderID:j,shaderType:M.type,shaderName:M.name,vertexShader:K,fragmentShader:N,defines:M.defines,customVertexShaderID:ve,customFragmentShaderID:Y,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:c,batching:ye,batchingColor:ye&&B._colorsTexture!==null,instancing:we,instancingColor:we&&B.instanceColor!==null,instancingMorph:we&&B.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:ee===null?i.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:vs,alphaToCoverage:!!M.alphaToCoverage,map:xe,matcap:Ve,envMap:U,envMapMode:U&&V.mapping,envMapCubeUVHeight:H,aoMap:Ze,lightMap:Oe,bumpMap:Ge,normalMap:q,displacementMap:m&&Me,emissiveMap:de,normalMapObjectSpace:q&&M.normalMapType===Qd,normalMapTangentSpace:q&&M.normalMapType===jd,metalnessMap:be,roughnessMap:I,anisotropy:F,anisotropyMap:J,clearcoat:E,clearcoatMap:ne,clearcoatNormalMap:te,clearcoatRoughnessMap:pe,dispersion:S,iridescence:W,iridescenceMap:_e,iridescenceThicknessMap:he,sheen:$,sheenColorMap:Ae,sheenRoughnessMap:Pe,specularMap:Ue,specularColorMap:Ee,specularIntensityMap:et,transmission:le,transmissionMap:z,thicknessMap:me,gradientMap:Ce,opaque:M.transparent===!1&&M.blending===rr&&M.alphaToCoverage===!1,alphaMap:Le,alphaTest:Se,alphaHash:ge,combine:M.combine,mapUv:xe&&p(M.map.channel),aoMapUv:Ze&&p(M.aoMap.channel),lightMapUv:Oe&&p(M.lightMap.channel),bumpMapUv:Ge&&p(M.bumpMap.channel),normalMapUv:q&&p(M.normalMap.channel),displacementMapUv:Me&&p(M.displacementMap.channel),emissiveMapUv:de&&p(M.emissiveMap.channel),metalnessMapUv:be&&p(M.metalnessMap.channel),roughnessMapUv:I&&p(M.roughnessMap.channel),anisotropyMapUv:J&&p(M.anisotropyMap.channel),clearcoatMapUv:ne&&p(M.clearcoatMap.channel),clearcoatNormalMapUv:te&&p(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&p(M.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&p(M.iridescenceMap.channel),iridescenceThicknessMapUv:he&&p(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&p(M.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&p(M.sheenRoughnessMap.channel),specularMapUv:Ue&&p(M.specularMap.channel),specularColorMapUv:Ee&&p(M.specularColorMap.channel),specularIntensityMapUv:et&&p(M.specularIntensityMap.channel),transmissionMapUv:z&&p(M.transmissionMap.channel),thicknessMapUv:me&&p(M.thicknessMap.channel),alphaMapUv:Le&&p(M.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(q||F),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!O.attributes.uv&&(xe||Le),fog:!!D,useFog:M.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:oe,skinning:B.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:Q,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:tt,decodeVideoTexture:xe&&M.map.isVideoTexture===!0&&mt.getTransfer(M.map.colorSpace)===Mt,decodeVideoTextureEmissive:de&&M.emissiveMap.isVideoTexture===!0&&mt.getTransfer(M.emissiveMap.colorSpace)===Mt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Et,flipSided:M.side===tn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:We&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&M.extensions.multiDraw===!0||ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ht.vertexUv1s=l.has(1),ht.vertexUv2s=l.has(2),ht.vertexUv3s=l.has(3),l.clear(),ht}function d(M){let y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(let C in M.defines)y.push(C),y.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(_(y,M),b(y,M),y.push(i.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function _(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function b(M,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),M.push(a.mask)}function x(M){let y=v[M.type],C;if(y){let L=ns[y];C=hp.clone(L.uniforms)}else C=M.uniforms;return C}function A(M,y){let C;for(let L=0,B=u.length;L<B;L++){let D=u[L];if(D.cacheKey===y){C=D,++C.usedTimes;break}}return C===void 0&&(C=new qy(i,y,M,r),u.push(C)),C}function T(M){if(--M.usedTimes===0){let y=u.indexOf(M);u[y]=u[u.length-1],u.pop(),M.destroy()}}function R(M){h.remove(M)}function w(){h.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:x,acquireProgram:A,releaseProgram:T,releaseShaderCache:R,programs:u,dispose:w}}function Zy(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,h){i.get(o)[a]=h}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Jy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Up(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function zp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f,m,c,v,p,g){let d=i[e];return d===void 0?(d={id:f.id,object:f,geometry:m,material:c,groupOrder:v,renderOrder:f.renderOrder,z:p,group:g},i[e]=d):(d.id=f.id,d.object=f,d.geometry=m,d.material=c,d.groupOrder=v,d.renderOrder=f.renderOrder,d.z=p,d.group=g),e++,d}function a(f,m,c,v,p,g){let d=o(f,m,c,v,p,g);c.transmission>0?n.push(d):c.transparent===!0?s.push(d):t.push(d)}function h(f,m,c,v,p,g){let d=o(f,m,c,v,p,g);c.transmission>0?n.unshift(d):c.transparent===!0?s.unshift(d):t.unshift(d)}function l(f,m){t.length>1&&t.sort(f||Jy),n.length>1&&n.sort(m||Up),s.length>1&&s.sort(m||Up)}function u(){for(let f=e,m=i.length;f<m;f++){let c=i[f];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:h,finish:u,sort:l}}function Ky(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new zp,i.set(n,[o])):s>=r.length?(o=new zp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function jy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new X,color:new dt};break;case"SpotLight":t={position:new X,direction:new X,color:new dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new dt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new dt,groundColor:new dt};break;case"RectAreaLight":t={color:new dt,position:new X,halfWidth:new X,halfHeight:new X};break}return i[e.id]=t,t}}}function Qy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var e2=0;function t2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function n2(i){let e=new jy,t=Qy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new X);let s=new X,r=new pt,o=new pt;function a(l){let u=0,f=0,m=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let c=0,v=0,p=0,g=0,d=0,_=0,b=0,x=0,A=0,T=0,R=0;l.sort(t2);for(let M=0,y=l.length;M<y;M++){let C=l[M],L=C.color,B=C.intensity,D=C.distance,O=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=L.r*B,f+=L.g*B,m+=L.b*B;else if(C.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(C.sh.coefficients[k],B);R++}else if(C.isDirectionalLight){let k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let V=C.shadow,H=t.get(C);H.shadowIntensity=V.intensity,H.shadowBias=V.bias,H.shadowNormalBias=V.normalBias,H.shadowRadius=V.radius,H.shadowMapSize=V.mapSize,n.directionalShadow[c]=H,n.directionalShadowMap[c]=O,n.directionalShadowMatrix[c]=C.shadow.matrix,_++}n.directional[c]=k,c++}else if(C.isSpotLight){let k=e.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(L).multiplyScalar(B),k.distance=D,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,n.spot[p]=k;let V=C.shadow;if(C.map&&(n.spotLightMap[A]=C.map,A++,V.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[p]=V.matrix,C.castShadow){let H=t.get(C);H.shadowIntensity=V.intensity,H.shadowBias=V.bias,H.shadowNormalBias=V.normalBias,H.shadowRadius=V.radius,H.shadowMapSize=V.mapSize,n.spotShadow[p]=H,n.spotShadowMap[p]=O,x++}p++}else if(C.isRectAreaLight){let k=e.get(C);k.color.copy(L).multiplyScalar(B),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=k,g++}else if(C.isPointLight){let k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){let V=C.shadow,H=t.get(C);H.shadowIntensity=V.intensity,H.shadowBias=V.bias,H.shadowNormalBias=V.normalBias,H.shadowRadius=V.radius,H.shadowMapSize=V.mapSize,H.shadowCameraNear=V.camera.near,H.shadowCameraFar=V.camera.far,n.pointShadow[v]=H,n.pointShadowMap[v]=O,n.pointShadowMatrix[v]=C.shadow.matrix,b++}n.point[v]=k,v++}else if(C.isHemisphereLight){let k=e.get(C);k.skyColor.copy(C.color).multiplyScalar(B),k.groundColor.copy(C.groundColor).multiplyScalar(B),n.hemi[d]=k,d++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=m;let w=n.hash;(w.directionalLength!==c||w.pointLength!==v||w.spotLength!==p||w.rectAreaLength!==g||w.hemiLength!==d||w.numDirectionalShadows!==_||w.numPointShadows!==b||w.numSpotShadows!==x||w.numSpotMaps!==A||w.numLightProbes!==R)&&(n.directional.length=c,n.spot.length=p,n.rectArea.length=g,n.point.length=v,n.hemi.length=d,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=x+A-T,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,w.directionalLength=c,w.pointLength=v,w.spotLength=p,w.rectAreaLength=g,w.hemiLength=d,w.numDirectionalShadows=_,w.numPointShadows=b,w.numSpotShadows=x,w.numSpotMaps=A,w.numLightProbes=R,n.version=e2++)}function h(l,u){let f=0,m=0,c=0,v=0,p=0,g=u.matrixWorldInverse;for(let d=0,_=l.length;d<_;d++){let b=l[d];if(b.isDirectionalLight){let x=n.directional[f];x.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),f++}else if(b.isSpotLight){let x=n.spot[c];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),c++}else if(b.isRectAreaLight){let x=n.rectArea[v];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(b.width*.5,0,0),x.halfHeight.set(0,b.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),v++}else if(b.isPointLight){let x=n.point[m];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(g),m++}else if(b.isHemisphereLight){let x=n.hemi[p];x.direction.setFromMatrixPosition(b.matrixWorld),x.direction.transformDirection(g),p++}}}return{setup:a,setupView:h,state:n}}function kp(i){let e=new n2(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function h(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:h,pushLight:r,pushShadow:o}}function i2(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new kp(i),e.set(s,[a])):r>=o.length?(a=new kp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var s2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,r2=`uniform sampler2D shadow_pass;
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
}`;function o2(i,e,t){let n=new fa,s=new De,r=new De,o=new Lt,a=new Gl({depthPacking:Kd}),h=new Hl,l={},u=t.maxTextureSize,f={[Fi]:tn,[tn]:Fi,[Et]:Et},m=new lt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:s2,fragmentShader:r2}),c=m.clone();c.defines.HORIZONTAL_PASS=1;let v=new it;v.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let p=new Fe(v,m),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xu;let d=this.type;this.render=function(T,R,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let M=i.getRenderTarget(),y=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),L=i.state;L.setBlending(bs),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let B=d!==ji&&this.type===ji,D=d===ji&&this.type!==ji;for(let O=0,k=T.length;O<k;O++){let V=T[O],H=V.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let j=H.getFrameExtents();if(s.multiply(j),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/j.x),s.x=r.x*j.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/j.y),s.y=r.y*j.y,H.mapSize.y=r.y)),H.map===null||B===!0||D===!0){let Z=this.type!==ji?{minFilter:Vn,magFilter:Vn}:{};H.map!==null&&H.map.dispose(),H.map=new Dt(s.x,s.y,Z),H.map.texture.name=V.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let se=H.getViewportCount();for(let Z=0;Z<se;Z++){let Q=H.getViewport(Z);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),L.viewport(o),H.updateMatrices(V,Z),n=H.getFrustum(),x(R,w,H.camera,V,this.type)}H.isPointLightShadow!==!0&&this.type===ji&&_(H,w),H.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(M,y,C)};function _(T,R){let w=e.update(p);m.defines.VSM_SAMPLES!==T.blurSamples&&(m.defines.VSM_SAMPLES=T.blurSamples,c.defines.VSM_SAMPLES=T.blurSamples,m.needsUpdate=!0,c.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Dt(s.x,s.y)),m.uniforms.shadow_pass.value=T.map.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(R,null,w,m,p,null),c.uniforms.shadow_pass.value=T.mapPass.texture,c.uniforms.resolution.value=T.mapSize,c.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(R,null,w,c,p,null)}function b(T,R,w,M){let y=null,C=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)y=C;else if(y=w.isPointLight===!0?h:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let L=y.uuid,B=R.uuid,D=l[L];D===void 0&&(D={},l[L]=D);let O=D[B];O===void 0&&(O=y.clone(),D[B]=O,R.addEventListener("dispose",A)),y=O}if(y.visible=R.visible,y.wireframe=R.wireframe,M===ji?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:f[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,w.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let L=i.properties.get(y);L.light=w}return y}function x(T,R,w,M,y){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===ji)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let B=e.update(T),D=T.material;if(Array.isArray(D)){let O=B.groups;for(let k=0,V=O.length;k<V;k++){let H=O[k],j=D[H.materialIndex];if(j&&j.visible){let se=b(T,j,M,y);T.onBeforeShadow(i,T,R,w,B,se,H),i.renderBufferDirect(w,null,B,se,T,H),T.onAfterShadow(i,T,R,w,B,se,H)}}}else if(D.visible){let O=b(T,D,M,y);T.onBeforeShadow(i,T,R,w,B,O,null),i.renderBufferDirect(w,null,B,O,T,null),T.onAfterShadow(i,T,R,w,B,O,null)}}let L=T.children;for(let B=0,D=L.length;B<D;B++)x(L[B],R,w,M,y)}function A(T){T.target.removeEventListener("dispose",A);for(let w in l){let M=l[w],y=T.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}var a2={[ec]:tc,[nc]:rc,[ic]:oc,[or]:sc,[tc]:ec,[rc]:nc,[oc]:ic,[sc]:or};function l2(i,e){function t(){let z=!1,me=new Lt,Ce=null,Le=new Lt(0,0,0,0);return{setMask:function(Se){Ce!==Se&&!z&&(i.colorMask(Se,Se,Se,Se),Ce=Se)},setLocked:function(Se){z=Se},setClear:function(Se,ge,We,tt,ht){ht===!0&&(Se*=tt,ge*=tt,We*=tt),me.set(Se,ge,We,tt),Le.equals(me)===!1&&(i.clearColor(Se,ge,We,tt),Le.copy(me))},reset:function(){z=!1,Ce=null,Le.set(-1,0,0,0)}}}function n(){let z=!1,me=!1,Ce=null,Le=null,Se=null;return{setReversed:function(ge){if(me!==ge){let We=e.get("EXT_clip_control");ge?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),me=ge;let tt=Se;Se=null,this.setClear(tt)}},getReversed:function(){return me},setTest:function(ge){ge?ee(i.DEPTH_TEST):oe(i.DEPTH_TEST)},setMask:function(ge){Ce!==ge&&!z&&(i.depthMask(ge),Ce=ge)},setFunc:function(ge){if(me&&(ge=a2[ge]),Le!==ge){switch(ge){case ec:i.depthFunc(i.NEVER);break;case tc:i.depthFunc(i.ALWAYS);break;case nc:i.depthFunc(i.LESS);break;case or:i.depthFunc(i.LEQUAL);break;case ic:i.depthFunc(i.EQUAL);break;case sc:i.depthFunc(i.GEQUAL);break;case rc:i.depthFunc(i.GREATER);break;case oc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Le=ge}},setLocked:function(ge){z=ge},setClear:function(ge){Se!==ge&&(me&&(ge=1-ge),i.clearDepth(ge),Se=ge)},reset:function(){z=!1,Ce=null,Le=null,Se=null,me=!1}}}function s(){let z=!1,me=null,Ce=null,Le=null,Se=null,ge=null,We=null,tt=null,ht=null;return{setTest:function(vt){z||(vt?ee(i.STENCIL_TEST):oe(i.STENCIL_TEST))},setMask:function(vt){me!==vt&&!z&&(i.stencilMask(vt),me=vt)},setFunc:function(vt,pi,Qn){(Ce!==vt||Le!==pi||Se!==Qn)&&(i.stencilFunc(vt,pi,Qn),Ce=vt,Le=pi,Se=Qn)},setOp:function(vt,pi,Qn){(ge!==vt||We!==pi||tt!==Qn)&&(i.stencilOp(vt,pi,Qn),ge=vt,We=pi,tt=Qn)},setLocked:function(vt){z=vt},setClear:function(vt){ht!==vt&&(i.clearStencil(vt),ht=vt)},reset:function(){z=!1,me=null,Ce=null,Le=null,Se=null,ge=null,We=null,tt=null,ht=null}}}let r=new t,o=new n,a=new s,h=new WeakMap,l=new WeakMap,u={},f={},m=new WeakMap,c=[],v=null,p=!1,g=null,d=null,_=null,b=null,x=null,A=null,T=null,R=new dt(0,0,0),w=0,M=!1,y=null,C=null,L=null,B=null,D=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,V=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(H)[1]),k=V>=1):H.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),k=V>=2);let j=null,se={},Z=i.getParameter(i.SCISSOR_BOX),Q=i.getParameter(i.VIEWPORT),K=new Lt().fromArray(Z),N=new Lt().fromArray(Q);function ve(z,me,Ce,Le){let Se=new Uint8Array(4),ge=i.createTexture();i.bindTexture(z,ge),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let We=0;We<Ce;We++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,Le,0,i.RGBA,i.UNSIGNED_BYTE,Se):i.texImage2D(me+We,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Se);return ge}let Y={};Y[i.TEXTURE_2D]=ve(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=ve(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=ve(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=ve(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ee(i.DEPTH_TEST),o.setFunc(or),Ge(!1),q(vu),ee(i.CULL_FACE),Ze(bs);function ee(z){u[z]!==!0&&(i.enable(z),u[z]=!0)}function oe(z){u[z]!==!1&&(i.disable(z),u[z]=!1)}function we(z,me){return f[z]!==me?(i.bindFramebuffer(z,me),f[z]=me,z===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=me),z===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=me),!0):!1}function ye(z,me){let Ce=c,Le=!1;if(z){Ce=m.get(me),Ce===void 0&&(Ce=[],m.set(me,Ce));let Se=z.textures;if(Ce.length!==Se.length||Ce[0]!==i.COLOR_ATTACHMENT0){for(let ge=0,We=Se.length;ge<We;ge++)Ce[ge]=i.COLOR_ATTACHMENT0+ge;Ce.length=Se.length,Le=!0}}else Ce[0]!==i.BACK&&(Ce[0]=i.BACK,Le=!0);Le&&i.drawBuffers(Ce)}function xe(z){return v!==z?(i.useProgram(z),v=z,!0):!1}let Ve={[Ws]:i.FUNC_ADD,[Sd]:i.FUNC_SUBTRACT,[Td]:i.FUNC_REVERSE_SUBTRACT};Ve[Ad]=i.MIN,Ve[Ed]=i.MAX;let U={[Cd]:i.ZERO,[ws]:i.ONE,[Rd]:i.SRC_COLOR,[eo]:i.SRC_ALPHA,[Fd]:i.SRC_ALPHA_SATURATE,[Dd]:i.DST_COLOR,[Id]:i.DST_ALPHA,[Pd]:i.ONE_MINUS_SRC_COLOR,[Yi]:i.ONE_MINUS_SRC_ALPHA,[Nd]:i.ONE_MINUS_DST_COLOR,[Ld]:i.ONE_MINUS_DST_ALPHA,[Ud]:i.CONSTANT_COLOR,[zd]:i.ONE_MINUS_CONSTANT_COLOR,[kd]:i.CONSTANT_ALPHA,[Od]:i.ONE_MINUS_CONSTANT_ALPHA};function Ze(z,me,Ce,Le,Se,ge,We,tt,ht,vt){if(z===bs){p===!0&&(oe(i.BLEND),p=!1);return}if(p===!1&&(ee(i.BLEND),p=!0),z!==Qi){if(z!==g||vt!==M){if((d!==Ws||x!==Ws)&&(i.blendEquation(i.FUNC_ADD),d=Ws,x=Ws),vt)switch(z){case rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dr:i.blendFunc(i.ONE,i.ONE);break;case yu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _u:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case yu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _u:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}_=null,b=null,A=null,T=null,R.set(0,0,0),w=0,g=z,M=vt}return}Se=Se||me,ge=ge||Ce,We=We||Le,(me!==d||Se!==x)&&(i.blendEquationSeparate(Ve[me],Ve[Se]),d=me,x=Se),(Ce!==_||Le!==b||ge!==A||We!==T)&&(i.blendFuncSeparate(U[Ce],U[Le],U[ge],U[We]),_=Ce,b=Le,A=ge,T=We),(tt.equals(R)===!1||ht!==w)&&(i.blendColor(tt.r,tt.g,tt.b,ht),R.copy(tt),w=ht),g=z,M=!1}function Oe(z,me){z.side===Et?oe(i.CULL_FACE):ee(i.CULL_FACE);let Ce=z.side===tn;me&&(Ce=!Ce),Ge(Ce),z.blending===rr&&z.transparent===!1?Ze(bs):Ze(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let Le=z.stencilWrite;a.setTest(Le),Le&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),de(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(z){y!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),y=z)}function q(z){z!==bd?(ee(i.CULL_FACE),z!==C&&(z===vu?i.cullFace(i.BACK):z===wd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):oe(i.CULL_FACE),C=z}function Me(z){z!==L&&(k&&i.lineWidth(z),L=z)}function de(z,me,Ce){z?(ee(i.POLYGON_OFFSET_FILL),(B!==me||D!==Ce)&&(i.polygonOffset(me,Ce),B=me,D=Ce)):oe(i.POLYGON_OFFSET_FILL)}function be(z){z?ee(i.SCISSOR_TEST):oe(i.SCISSOR_TEST)}function I(z){z===void 0&&(z=i.TEXTURE0+O-1),j!==z&&(i.activeTexture(z),j=z)}function F(z,me,Ce){Ce===void 0&&(j===null?Ce=i.TEXTURE0+O-1:Ce=j);let Le=se[Ce];Le===void 0&&(Le={type:void 0,texture:void 0},se[Ce]=Le),(Le.type!==z||Le.texture!==me)&&(j!==Ce&&(i.activeTexture(Ce),j=Ce),i.bindTexture(z,me||Y[z]),Le.type=z,Le.texture=me)}function E(){let z=se[j];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function W(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function $(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function le(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ne(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function te(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pe(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function _e(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function he(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ae(z){K.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),K.copy(z))}function Pe(z){N.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),N.copy(z))}function Ue(z,me){let Ce=l.get(me);Ce===void 0&&(Ce=new WeakMap,l.set(me,Ce));let Le=Ce.get(z);Le===void 0&&(Le=i.getUniformBlockIndex(me,z.name),Ce.set(z,Le))}function Ee(z,me){let Le=l.get(me).get(z);h.get(me)!==Le&&(i.uniformBlockBinding(me,Le,z.__bindingPointIndex),h.set(me,Le))}function et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},j=null,se={},f={},m=new WeakMap,c=[],v=null,p=!1,g=null,d=null,_=null,b=null,x=null,A=null,T=null,R=new dt(0,0,0),w=0,M=!1,y=null,C=null,L=null,B=null,D=null,K.set(0,0,i.canvas.width,i.canvas.height),N.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ee,disable:oe,bindFramebuffer:we,drawBuffers:ye,useProgram:xe,setBlending:Ze,setMaterial:Oe,setFlipSided:Ge,setCullFace:q,setLineWidth:Me,setPolygonOffset:de,setScissorTest:be,activeTexture:I,bindTexture:F,unbindTexture:E,compressedTexImage2D:S,compressedTexImage3D:W,texImage2D:_e,texImage3D:he,updateUBOMapping:Ue,uniformBlockBinding:Ee,texStorage2D:te,texStorage3D:pe,texSubImage2D:$,texSubImage3D:le,compressedTexSubImage2D:J,compressedTexSubImage3D:ne,scissor:Ae,viewport:Pe,reset:et}}function c2(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new De,u=new WeakMap,f,m=new WeakMap,c=!1;try{c=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(E,S){return c?new OffscreenCanvas(E,S):sa("canvas")}function p(E,S,W){let $=1,le=F(E);if((le.width>W||le.height>W)&&($=W/Math.max(le.width,le.height)),$<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let J=Math.floor($*le.width),ne=Math.floor($*le.height);f===void 0&&(f=v(J,ne));let te=S?v(J,ne):f;return te.width=J,te.height=ne,te.getContext("2d").drawImage(E,0,0,J,ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+J+"x"+ne+")."),te}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),E;return E}function g(E){return E.generateMipmaps}function d(E){i.generateMipmap(E)}function _(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(E,S,W,$,le=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let J=S;if(S===i.RED&&(W===i.FLOAT&&(J=i.R32F),W===i.HALF_FLOAT&&(J=i.R16F),W===i.UNSIGNED_BYTE&&(J=i.R8)),S===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.R8UI),W===i.UNSIGNED_SHORT&&(J=i.R16UI),W===i.UNSIGNED_INT&&(J=i.R32UI),W===i.BYTE&&(J=i.R8I),W===i.SHORT&&(J=i.R16I),W===i.INT&&(J=i.R32I)),S===i.RG&&(W===i.FLOAT&&(J=i.RG32F),W===i.HALF_FLOAT&&(J=i.RG16F),W===i.UNSIGNED_BYTE&&(J=i.RG8)),S===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RG8UI),W===i.UNSIGNED_SHORT&&(J=i.RG16UI),W===i.UNSIGNED_INT&&(J=i.RG32UI),W===i.BYTE&&(J=i.RG8I),W===i.SHORT&&(J=i.RG16I),W===i.INT&&(J=i.RG32I)),S===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RGB8UI),W===i.UNSIGNED_SHORT&&(J=i.RGB16UI),W===i.UNSIGNED_INT&&(J=i.RGB32UI),W===i.BYTE&&(J=i.RGB8I),W===i.SHORT&&(J=i.RGB16I),W===i.INT&&(J=i.RGB32I)),S===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),W===i.UNSIGNED_INT&&(J=i.RGBA32UI),W===i.BYTE&&(J=i.RGBA8I),W===i.SHORT&&(J=i.RGBA16I),W===i.INT&&(J=i.RGBA32I)),S===i.RGB&&(W===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),S===i.RGBA){let ne=le?na:mt.getTransfer($);W===i.FLOAT&&(J=i.RGBA32F),W===i.HALF_FLOAT&&(J=i.RGBA16F),W===i.UNSIGNED_BYTE&&(J=ne===Mt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function x(E,S){let W;return E?S===null||S===es||S===po?W=i.DEPTH24_STENCIL8:S===li?W=i.DEPTH32F_STENCIL8:S===fo&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===es||S===po?W=i.DEPTH_COMPONENT24:S===li?W=i.DEPTH_COMPONENT32F:S===fo&&(W=i.DEPTH_COMPONENT16),W}function A(E,S){return g(E)===!0||E.isFramebufferTexture&&E.minFilter!==Vn&&E.minFilter!==Rt?Math.log2(Math.max(S.width,S.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?S.mipmaps.length:1}function T(E){let S=E.target;S.removeEventListener("dispose",T),w(S),S.isVideoTexture&&u.delete(S)}function R(E){let S=E.target;S.removeEventListener("dispose",R),y(S)}function w(E){let S=n.get(E);if(S.__webglInit===void 0)return;let W=E.source,$=m.get(W);if($){let le=$[S.__cacheKey];le.usedTimes--,le.usedTimes===0&&M(E),Object.keys($).length===0&&m.delete(W)}n.remove(E)}function M(E){let S=n.get(E);i.deleteTexture(S.__webglTexture);let W=E.source,$=m.get(W);delete $[S.__cacheKey],o.memory.textures--}function y(E){let S=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(S.__webglFramebuffer[$]))for(let le=0;le<S.__webglFramebuffer[$].length;le++)i.deleteFramebuffer(S.__webglFramebuffer[$][le]);else i.deleteFramebuffer(S.__webglFramebuffer[$]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[$])}else{if(Array.isArray(S.__webglFramebuffer))for(let $=0;$<S.__webglFramebuffer.length;$++)i.deleteFramebuffer(S.__webglFramebuffer[$]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let $=0;$<S.__webglColorRenderbuffer.length;$++)S.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[$]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let W=E.textures;for(let $=0,le=W.length;$<le;$++){let J=n.get(W[$]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(W[$])}n.remove(E)}let C=0;function L(){C=0}function B(){let E=C;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),C+=1,E}function D(E){let S=[];return S.push(E.wrapS),S.push(E.wrapT),S.push(E.wrapR||0),S.push(E.magFilter),S.push(E.minFilter),S.push(E.anisotropy),S.push(E.internalFormat),S.push(E.format),S.push(E.type),S.push(E.generateMipmaps),S.push(E.premultiplyAlpha),S.push(E.flipY),S.push(E.unpackAlignment),S.push(E.colorSpace),S.join()}function O(E,S){let W=n.get(E);if(E.isVideoTexture&&be(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&W.__version!==E.version){let $=E.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(W,E,S);return}}else E.isExternalTexture&&(W.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+S)}function k(E,S){let W=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&W.__version!==E.version){Y(W,E,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+S)}function V(E,S){let W=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&W.__version!==E.version){Y(W,E,S);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+S)}function H(E,S){let W=n.get(E);if(E.version>0&&W.__version!==E.version){ee(W,E,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+S)}let j={[Bn]:i.REPEAT,[Xi]:i.CLAMP_TO_EDGE,[Cl]:i.MIRRORED_REPEAT},se={[Vn]:i.NEAREST,[Zd]:i.NEAREST_MIPMAP_NEAREST,[Ra]:i.NEAREST_MIPMAP_LINEAR,[Rt]:i.LINEAR,[cc]:i.LINEAR_MIPMAP_NEAREST,[Gt]:i.LINEAR_MIPMAP_LINEAR},Z={[ep]:i.NEVER,[op]:i.ALWAYS,[tp]:i.LESS,[Pu]:i.LEQUAL,[np]:i.EQUAL,[rp]:i.GEQUAL,[ip]:i.GREATER,[sp]:i.NOTEQUAL};function Q(E,S){if(S.type===li&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Rt||S.magFilter===cc||S.magFilter===Ra||S.magFilter===Gt||S.minFilter===Rt||S.minFilter===cc||S.minFilter===Ra||S.minFilter===Gt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,j[S.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,j[S.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,j[S.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,se[S.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,se[S.minFilter]),S.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Z[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Vn||S.minFilter!==Ra&&S.minFilter!==Gt||S.type===li&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function K(E,S){let W=!1;E.__webglInit===void 0&&(E.__webglInit=!0,S.addEventListener("dispose",T));let $=S.source,le=m.get($);le===void 0&&(le={},m.set($,le));let J=D(S);if(J!==E.__cacheKey){le[J]===void 0&&(le[J]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),le[J].usedTimes++;let ne=le[E.__cacheKey];ne!==void 0&&(le[E.__cacheKey].usedTimes--,ne.usedTimes===0&&M(S)),E.__cacheKey=J,E.__webglTexture=le[J].texture}return W}function N(E,S,W){return Math.floor(Math.floor(E/W)/S)}function ve(E,S,W,$){let J=E.updateRanges;if(J.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,W,$,S.data);else{J.sort((he,Ae)=>he.start-Ae.start);let ne=0;for(let he=1;he<J.length;he++){let Ae=J[ne],Pe=J[he],Ue=Ae.start+Ae.count,Ee=N(Pe.start,S.width,4),et=N(Ae.start,S.width,4);Pe.start<=Ue+1&&Ee===et&&N(Pe.start+Pe.count-1,S.width,4)===Ee?Ae.count=Math.max(Ae.count,Pe.start+Pe.count-Ae.start):(++ne,J[ne]=Pe)}J.length=ne+1;let te=i.getParameter(i.UNPACK_ROW_LENGTH),pe=i.getParameter(i.UNPACK_SKIP_PIXELS),_e=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let he=0,Ae=J.length;he<Ae;he++){let Pe=J[he],Ue=Math.floor(Pe.start/4),Ee=Math.ceil(Pe.count/4),et=Ue%S.width,z=Math.floor(Ue/S.width),me=Ee,Ce=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,et),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),t.texSubImage2D(i.TEXTURE_2D,0,et,z,me,Ce,W,$,S.data)}E.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,te),i.pixelStorei(i.UNPACK_SKIP_PIXELS,pe),i.pixelStorei(i.UNPACK_SKIP_ROWS,_e)}}function Y(E,S,W){let $=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&($=i.TEXTURE_3D);let le=K(E,S),J=S.source;t.bindTexture($,E.__webglTexture,i.TEXTURE0+W);let ne=n.get(J);if(J.version!==ne.__version||le===!0){t.activeTexture(i.TEXTURE0+W);let te=mt.getPrimaries(mt.workingColorSpace),pe=S.colorSpace===zi?null:mt.getPrimaries(S.colorSpace),_e=S.colorSpace===zi||te===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let he=p(S.image,!1,s.maxTextureSize);he=I(S,he);let Ae=r.convert(S.format,S.colorSpace),Pe=r.convert(S.type),Ue=b(S.internalFormat,Ae,Pe,S.colorSpace,S.isVideoTexture);Q($,S);let Ee,et=S.mipmaps,z=S.isVideoTexture!==!0,me=ne.__version===void 0||le===!0,Ce=J.dataReady,Le=A(S,he);if(S.isDepthTexture)Ue=x(S.format===mo,S.type),me&&(z?t.texStorage2D(i.TEXTURE_2D,1,Ue,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,Ue,he.width,he.height,0,Ae,Pe,null));else if(S.isDataTexture)if(et.length>0){z&&me&&t.texStorage2D(i.TEXTURE_2D,Le,Ue,et[0].width,et[0].height);for(let Se=0,ge=et.length;Se<ge;Se++)Ee=et[Se],z?Ce&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,Ee.width,Ee.height,Ae,Pe,Ee.data):t.texImage2D(i.TEXTURE_2D,Se,Ue,Ee.width,Ee.height,0,Ae,Pe,Ee.data);S.generateMipmaps=!1}else z?(me&&t.texStorage2D(i.TEXTURE_2D,Le,Ue,he.width,he.height),Ce&&ve(S,he,Ae,Pe)):t.texImage2D(i.TEXTURE_2D,0,Ue,he.width,he.height,0,Ae,Pe,he.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){z&&me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,Ue,et[0].width,et[0].height,he.depth);for(let Se=0,ge=et.length;Se<ge;Se++)if(Ee=et[Se],S.format!==un)if(Ae!==null)if(z){if(Ce)if(S.layerUpdates.size>0){let We=ku(Ee.width,Ee.height,S.format,S.type);for(let tt of S.layerUpdates){let ht=Ee.data.subarray(tt*We/Ee.data.BYTES_PER_ELEMENT,(tt+1)*We/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,tt,Ee.width,Ee.height,1,Ae,ht)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,Ee.width,Ee.height,he.depth,Ae,Ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Se,Ue,Ee.width,Ee.height,he.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?Ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,Ee.width,Ee.height,he.depth,Ae,Pe,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Se,Ue,Ee.width,Ee.height,he.depth,0,Ae,Pe,Ee.data)}else{z&&me&&t.texStorage2D(i.TEXTURE_2D,Le,Ue,et[0].width,et[0].height);for(let Se=0,ge=et.length;Se<ge;Se++)Ee=et[Se],S.format!==un?Ae!==null?z?Ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,Se,0,0,Ee.width,Ee.height,Ae,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,Se,Ue,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?Ce&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,Ee.width,Ee.height,Ae,Pe,Ee.data):t.texImage2D(i.TEXTURE_2D,Se,Ue,Ee.width,Ee.height,0,Ae,Pe,Ee.data)}else if(S.isDataArrayTexture)if(z){if(me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,Ue,he.width,he.height,he.depth),Ce)if(S.layerUpdates.size>0){let Se=ku(he.width,he.height,S.format,S.type);for(let ge of S.layerUpdates){let We=he.data.subarray(ge*Se/he.data.BYTES_PER_ELEMENT,(ge+1)*Se/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ge,he.width,he.height,1,Ae,Pe,We)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Ae,Pe,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ue,he.width,he.height,he.depth,0,Ae,Pe,he.data);else if(S.isData3DTexture)z?(me&&t.texStorage3D(i.TEXTURE_3D,Le,Ue,he.width,he.height,he.depth),Ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Ae,Pe,he.data)):t.texImage3D(i.TEXTURE_3D,0,Ue,he.width,he.height,he.depth,0,Ae,Pe,he.data);else if(S.isFramebufferTexture){if(me)if(z)t.texStorage2D(i.TEXTURE_2D,Le,Ue,he.width,he.height);else{let Se=he.width,ge=he.height;for(let We=0;We<Le;We++)t.texImage2D(i.TEXTURE_2D,We,Ue,Se,ge,0,Ae,Pe,null),Se>>=1,ge>>=1}}else if(et.length>0){if(z&&me){let Se=F(et[0]);t.texStorage2D(i.TEXTURE_2D,Le,Ue,Se.width,Se.height)}for(let Se=0,ge=et.length;Se<ge;Se++)Ee=et[Se],z?Ce&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,Ae,Pe,Ee):t.texImage2D(i.TEXTURE_2D,Se,Ue,Ae,Pe,Ee);S.generateMipmaps=!1}else if(z){if(me){let Se=F(he);t.texStorage2D(i.TEXTURE_2D,Le,Ue,Se.width,Se.height)}Ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,Pe,he)}else t.texImage2D(i.TEXTURE_2D,0,Ue,Ae,Pe,he);g(S)&&d($),ne.__version=J.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function ee(E,S,W){if(S.image.length!==6)return;let $=K(E,S),le=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+W);let J=n.get(le);if(le.version!==J.__version||$===!0){t.activeTexture(i.TEXTURE0+W);let ne=mt.getPrimaries(mt.workingColorSpace),te=S.colorSpace===zi?null:mt.getPrimaries(S.colorSpace),pe=S.colorSpace===zi||ne===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let _e=S.isCompressedTexture||S.image[0].isCompressedTexture,he=S.image[0]&&S.image[0].isDataTexture,Ae=[];for(let ge=0;ge<6;ge++)!_e&&!he?Ae[ge]=p(S.image[ge],!0,s.maxCubemapSize):Ae[ge]=he?S.image[ge].image:S.image[ge],Ae[ge]=I(S,Ae[ge]);let Pe=Ae[0],Ue=r.convert(S.format,S.colorSpace),Ee=r.convert(S.type),et=b(S.internalFormat,Ue,Ee,S.colorSpace),z=S.isVideoTexture!==!0,me=J.__version===void 0||$===!0,Ce=le.dataReady,Le=A(S,Pe);Q(i.TEXTURE_CUBE_MAP,S);let Se;if(_e){z&&me&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,et,Pe.width,Pe.height);for(let ge=0;ge<6;ge++){Se=Ae[ge].mipmaps;for(let We=0;We<Se.length;We++){let tt=Se[We];S.format!==un?Ue!==null?z?Ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,We,0,0,tt.width,tt.height,Ue,tt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,We,et,tt.width,tt.height,0,tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,We,0,0,tt.width,tt.height,Ue,Ee,tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,We,et,tt.width,tt.height,0,Ue,Ee,tt.data)}}}else{if(Se=S.mipmaps,z&&me){Se.length>0&&Le++;let ge=F(Ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,et,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(he){z?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Ae[ge].width,Ae[ge].height,Ue,Ee,Ae[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,et,Ae[ge].width,Ae[ge].height,0,Ue,Ee,Ae[ge].data);for(let We=0;We<Se.length;We++){let ht=Se[We].image[ge].image;z?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,We+1,0,0,ht.width,ht.height,Ue,Ee,ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,We+1,et,ht.width,ht.height,0,Ue,Ee,ht.data)}}else{z?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Ue,Ee,Ae[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,et,Ue,Ee,Ae[ge]);for(let We=0;We<Se.length;We++){let tt=Se[We];z?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,We+1,0,0,Ue,Ee,tt.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,We+1,et,Ue,Ee,tt.image[ge])}}}g(S)&&d(i.TEXTURE_CUBE_MAP),J.__version=le.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function oe(E,S,W,$,le,J){let ne=r.convert(W.format,W.colorSpace),te=r.convert(W.type),pe=b(W.internalFormat,ne,te,W.colorSpace),_e=n.get(S),he=n.get(W);if(he.__renderTarget=S,!_e.__hasExternalTextures){let Ae=Math.max(1,S.width>>J),Pe=Math.max(1,S.height>>J);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,J,pe,Ae,Pe,S.depth,0,ne,te,null):t.texImage2D(le,J,pe,Ae,Pe,0,ne,te,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),de(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,le,he.__webglTexture,0,Me(S)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,le,he.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function we(E,S,W){if(i.bindRenderbuffer(i.RENDERBUFFER,E),S.depthBuffer){let $=S.depthTexture,le=$&&$.isDepthTexture?$.type:null,J=x(S.stencilBuffer,le),ne=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=Me(S);de(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te,J,S.width,S.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,te,J,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,J,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,E)}else{let $=S.textures;for(let le=0;le<$.length;le++){let J=$[le],ne=r.convert(J.format,J.colorSpace),te=r.convert(J.type),pe=b(J.internalFormat,ne,te,J.colorSpace),_e=Me(S);W&&de(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,pe,S.width,S.height):de(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e,pe,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,pe,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ye(E,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(S.depthTexture);$.__renderTarget=S,(!$.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),O(S.depthTexture,0);let le=$.__webglTexture,J=Me(S);if(S.depthTexture.format===to)de(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0);else if(S.depthTexture.format===mo)de(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function xe(E){let S=n.get(E),W=E.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==E.depthTexture){let $=E.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),$){let le=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,$.removeEventListener("dispose",le)};$.addEventListener("dispose",le),S.__depthDisposeCallback=le}S.__boundDepthTexture=$}if(E.depthTexture&&!S.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let $=E.texture.mipmaps;$&&$.length>0?ye(S.__webglFramebuffer[0],E):ye(S.__webglFramebuffer,E)}else if(W){S.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[$]),S.__webglDepthbuffer[$]===void 0)S.__webglDepthbuffer[$]=i.createRenderbuffer(),we(S.__webglDepthbuffer[$],E,!1);else{let le=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,J)}}else{let $=E.texture.mipmaps;if($&&$.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),we(S.__webglDepthbuffer,E,!1);else{let le=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,J)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(E,S,W){let $=n.get(E);S!==void 0&&oe($.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&xe(E)}function U(E){let S=E.texture,W=n.get(E),$=n.get(S);E.addEventListener("dispose",R);let le=E.textures,J=E.isWebGLCubeRenderTarget===!0,ne=le.length>1;if(ne||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=S.version,o.memory.textures++),J){W.__webglFramebuffer=[];for(let te=0;te<6;te++)if(S.mipmaps&&S.mipmaps.length>0){W.__webglFramebuffer[te]=[];for(let pe=0;pe<S.mipmaps.length;pe++)W.__webglFramebuffer[te][pe]=i.createFramebuffer()}else W.__webglFramebuffer[te]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){W.__webglFramebuffer=[];for(let te=0;te<S.mipmaps.length;te++)W.__webglFramebuffer[te]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(ne)for(let te=0,pe=le.length;te<pe;te++){let _e=n.get(le[te]);_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&de(E)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let te=0;te<le.length;te++){let pe=le[te];W.__webglColorRenderbuffer[te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[te]);let _e=r.convert(pe.format,pe.colorSpace),he=r.convert(pe.type),Ae=b(pe.internalFormat,_e,he,pe.colorSpace,E.isXRRenderTarget===!0),Pe=Me(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,Ae,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,W.__webglColorRenderbuffer[te])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),we(W.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Q(i.TEXTURE_CUBE_MAP,S);for(let te=0;te<6;te++)if(S.mipmaps&&S.mipmaps.length>0)for(let pe=0;pe<S.mipmaps.length;pe++)oe(W.__webglFramebuffer[te][pe],E,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,pe);else oe(W.__webglFramebuffer[te],E,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);g(S)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ne){for(let te=0,pe=le.length;te<pe;te++){let _e=le[te],he=n.get(_e),Ae=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Ae=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ae,he.__webglTexture),Q(Ae,_e),oe(W.__webglFramebuffer,E,_e,i.COLOR_ATTACHMENT0+te,Ae,0),g(_e)&&d(Ae)}t.unbindTexture()}else{let te=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(te=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,$.__webglTexture),Q(te,S),S.mipmaps&&S.mipmaps.length>0)for(let pe=0;pe<S.mipmaps.length;pe++)oe(W.__webglFramebuffer[pe],E,S,i.COLOR_ATTACHMENT0,te,pe);else oe(W.__webglFramebuffer,E,S,i.COLOR_ATTACHMENT0,te,0);g(S)&&d(te),t.unbindTexture()}E.depthBuffer&&xe(E)}function Ze(E){let S=E.textures;for(let W=0,$=S.length;W<$;W++){let le=S[W];if(g(le)){let J=_(E),ne=n.get(le).__webglTexture;t.bindTexture(J,ne),d(J),t.unbindTexture()}}}let Oe=[],Ge=[];function q(E){if(E.samples>0){if(de(E)===!1){let S=E.textures,W=E.width,$=E.height,le=i.COLOR_BUFFER_BIT,J=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=n.get(E),te=S.length>1;if(te)for(let _e=0;_e<S.length;_e++)t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ne.__webglMultisampledFramebuffer);let pe=E.texture.mipmaps;pe&&pe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglFramebuffer);for(let _e=0;_e<S.length;_e++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ne.__webglColorRenderbuffer[_e]);let he=n.get(S[_e]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,he,0)}i.blitFramebuffer(0,0,W,$,0,0,W,$,le,i.NEAREST),h===!0&&(Oe.length=0,Ge.length=0,Oe.push(i.COLOR_ATTACHMENT0+_e),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Oe.push(J),Ge.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ge)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Oe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),te)for(let _e=0;_e<S.length;_e++){t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,ne.__webglColorRenderbuffer[_e]);let he=n.get(S[_e]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,he,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&h){let S=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Me(E){return Math.min(s.maxSamples,E.samples)}function de(E){let S=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function be(E){let S=o.render.frame;u.get(E)!==S&&(u.set(E,S),E.update())}function I(E,S){let W=E.colorSpace,$=E.format,le=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||W!==vs&&W!==zi&&(mt.getTransfer(W)===Mt?($!==un||le!==yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),S}function F(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=L,this.setTexture2D=O,this.setTexture2DArray=k,this.setTexture3D=V,this.setTextureCube=H,this.rebindTextures=Ve,this.setupRenderTarget=U,this.updateRenderTargetMipmap=Ze,this.updateMultisampleRenderTarget=q,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=de}function h2(i,e){function t(n,s=zi){let r,o=mt.getTransfer(s);if(n===yi)return i.UNSIGNED_BYTE;if(n===uc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Tu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Au)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mu)return i.BYTE;if(n===Su)return i.SHORT;if(n===fo)return i.UNSIGNED_SHORT;if(n===hc)return i.INT;if(n===es)return i.UNSIGNED_INT;if(n===li)return i.FLOAT;if(n===Dn)return i.HALF_FLOAT;if(n===Eu)return i.ALPHA;if(n===Cu)return i.RGB;if(n===un)return i.RGBA;if(n===to)return i.DEPTH_COMPONENT;if(n===mo)return i.DEPTH_STENCIL;if(n===go)return i.RED;if(n===dc)return i.RED_INTEGER;if(n===Ru)return i.RG;if(n===pc)return i.RG_INTEGER;if(n===mc)return i.RGBA_INTEGER;if(n===Pa||n===Ia||n===La||n===Da)if(o===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gc||n===vc||n===xc||n===yc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_c||n===bc||n===wc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_c||n===bc)return o===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Mc||n===Sc||n===Tc||n===Ac||n===Ec||n===Cc||n===Rc||n===Pc||n===Ic||n===Lc||n===Dc||n===Nc||n===Fc||n===Uc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Mc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ac)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ec)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Cc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ic)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Lc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Dc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Uc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zc||n===kc||n===Oc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===zc)return o===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bc||n===Vc||n===Gc||n===Hc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===po?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var u2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,f2=`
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

}`,Ku=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new pa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new lt({vertexShader:u2,fragmentShader:f2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Fe(new zt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ju=class extends xs{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",h=1,l=null,u=null,f=null,m=null,c=null,v=null,p=typeof XRWebGLBinding<"u",g=new Ku,d={},_=t.getContextAttributes(),b=null,x=null,A=[],T=[],R=new De,w=null,M=new Qt;M.viewport=new Lt;let y=new Qt;y.viewport=new Lt;let C=[M,y],L=new Ql,B=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ee=A[Y];return ee===void 0&&(ee=new lo,A[Y]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(Y){let ee=A[Y];return ee===void 0&&(ee=new lo,A[Y]=ee),ee.getGripSpace()},this.getHand=function(Y){let ee=A[Y];return ee===void 0&&(ee=new lo,A[Y]=ee),ee.getHandSpace()};function O(Y){let ee=T.indexOf(Y.inputSource);if(ee===-1)return;let oe=A[ee];oe!==void 0&&(oe.update(Y.inputSource,Y.frame,l||o),oe.dispatchEvent({type:Y.type,data:Y.inputSource}))}function k(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",V);for(let Y=0;Y<A.length;Y++){let ee=T[Y];ee!==null&&(T[Y]=null,A[Y].disconnect(ee))}B=null,D=null,g.reset();for(let Y in d)delete d[Y];e.setRenderTarget(b),c=null,m=null,f=null,s=null,x=null,ve.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return m!==null?m:c},this.getBinding=function(){return f===null&&p&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",k),s.addEventListener("inputsourceschange",V),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(R),p&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,we=null,ye=null;_.depth&&(ye=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=_.stencil?mo:to,we=_.stencil?po:es);let xe={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};f=this.getBinding(),m=f.createProjectionLayer(xe),s.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),x=new Dt(m.textureWidth,m.textureHeight,{format:un,type:yi,depthTexture:new ar(m.textureWidth,m.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{let oe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};c=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:c}),e.setPixelRatio(1),e.setSize(c.framebufferWidth,c.framebufferHeight,!1),x=new Dt(c.framebufferWidth,c.framebufferHeight,{format:un,type:yi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(h),l=null,o=await s.requestReferenceSpace(a),ve.setContext(s),ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(Y){for(let ee=0;ee<Y.removed.length;ee++){let oe=Y.removed[ee],we=T.indexOf(oe);we>=0&&(T[we]=null,A[we].disconnect(oe))}for(let ee=0;ee<Y.added.length;ee++){let oe=Y.added[ee],we=T.indexOf(oe);if(we===-1){for(let xe=0;xe<A.length;xe++)if(xe>=T.length){T.push(oe),we=xe;break}else if(T[xe]===null){T[xe]=oe,we=xe;break}if(we===-1)break}let ye=A[we];ye&&ye.connect(oe)}}let H=new X,j=new X;function se(Y,ee,oe){H.setFromMatrixPosition(ee.matrixWorld),j.setFromMatrixPosition(oe.matrixWorld);let we=H.distanceTo(j),ye=ee.projectionMatrix.elements,xe=oe.projectionMatrix.elements,Ve=ye[14]/(ye[10]-1),U=ye[14]/(ye[10]+1),Ze=(ye[9]+1)/ye[5],Oe=(ye[9]-1)/ye[5],Ge=(ye[8]-1)/ye[0],q=(xe[8]+1)/xe[0],Me=Ve*Ge,de=Ve*q,be=we/(-Ge+q),I=be*-Ge;if(ee.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(I),Y.translateZ(be),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),ye[10]===-1)Y.projectionMatrix.copy(ee.projectionMatrix),Y.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let F=Ve+be,E=U+be,S=Me-I,W=de+(we-I),$=Ze*U/E*F,le=Oe*U/E*F;Y.projectionMatrix.makePerspective(S,W,$,le,F,E),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function Z(Y,ee){ee===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ee.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ee=Y.near,oe=Y.far;g.texture!==null&&(g.depthNear>0&&(ee=g.depthNear),g.depthFar>0&&(oe=g.depthFar)),L.near=y.near=M.near=ee,L.far=y.far=M.far=oe,(B!==L.near||D!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),B=L.near,D=L.far),L.layers.mask=Y.layers.mask|6,M.layers.mask=L.layers.mask&3,y.layers.mask=L.layers.mask&5;let we=Y.parent,ye=L.cameras;Z(L,we);for(let xe=0;xe<ye.length;xe++)Z(ye[xe],we);ye.length===2?se(L,M,y):L.projectionMatrix.copy(M.projectionMatrix),Q(Y,L,we)};function Q(Y,ee,oe){oe===null?Y.matrix.copy(ee.matrixWorld):(Y.matrix.copy(oe.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ee.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ee.projectionMatrix),Y.projectionMatrixInverse.copy(ee.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=no*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(m===null&&c===null))return h},this.setFoveation=function(Y){h=Y,m!==null&&(m.fixedFoveation=Y),c!==null&&c.fixedFoveation!==void 0&&(c.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(Y){return d[Y]};let K=null;function N(Y,ee){if(u=ee.getViewerPose(l||o),v=ee,u!==null){let oe=u.views;c!==null&&(e.setRenderTargetFramebuffer(x,c.framebuffer),e.setRenderTarget(x));let we=!1;oe.length!==L.cameras.length&&(L.cameras.length=0,we=!0);for(let U=0;U<oe.length;U++){let Ze=oe[U],Oe=null;if(c!==null)Oe=c.getViewport(Ze);else{let q=f.getViewSubImage(m,Ze);Oe=q.viewport,U===0&&(e.setRenderTargetTextures(x,q.colorTexture,q.depthStencilTexture),e.setRenderTarget(x))}let Ge=C[U];Ge===void 0&&(Ge=new Qt,Ge.layers.enable(U),Ge.viewport=new Lt,C[U]=Ge),Ge.matrix.fromArray(Ze.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(Ze.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),U===0&&(L.matrix.copy(Ge.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),we===!0&&L.cameras.push(Ge)}let ye=s.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&p){f=n.getBinding();let U=f.getDepthInformation(oe[0]);U&&U.isValid&&U.texture&&g.init(U,s.renderState)}if(ye&&ye.includes("camera-access")&&p){e.state.unbindTexture(),f=n.getBinding();for(let U=0;U<oe.length;U++){let Ze=oe[U].camera;if(Ze){let Oe=d[Ze];Oe||(Oe=new pa,d[Ze]=Oe);let Ge=f.getCameraImage(Ze);Oe.sourceTexture=Ge}}}}for(let oe=0;oe<A.length;oe++){let we=T[oe],ye=A[oe];we!==null&&ye!==void 0&&ye.update(we,ee,l||o)}K&&K(Y,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),v=null}let ve=new Op;ve.setAnimationLoop(N),this.setAnimationLoop=function(Y){K=Y},this.dispose=function(){}}},xr=new hn,d2=new pt;function p2(i,e){function t(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,Nu(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,_,b,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),f(g,d)):d.isMeshPhongMaterial?(r(g,d),u(g,d)):d.isMeshStandardMaterial?(r(g,d),m(g,d),d.isMeshPhysicalMaterial&&c(g,d,x)):d.isMeshMatcapMaterial?(r(g,d),v(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),p(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?h(g,d,_,b):d.isSpriteMaterial?l(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,t(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===tn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,t(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===tn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,t(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,t(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let _=e.get(d),b=_.envMap,x=_.envMapRotation;b&&(g.envMap.value=b,xr.copy(x),xr.x*=-1,xr.y*=-1,xr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(xr.y*=-1,xr.z*=-1),g.envMapRotation.value.setFromMatrix4(d2.makeRotationFromEuler(xr)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function h(g,d,_,b){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*_,g.scale.value=b*.5,d.map&&(g.map.value=d.map,t(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function l(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function u(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function f(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function m(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function c(g,d,_){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===tn&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,d){d.matcap&&(g.matcap.value=d.matcap)}function p(g,d){let _=e.get(d).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function m2(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(_,b){let x=b.program;n.uniformBlockBinding(_,x)}function l(_,b){let x=s[_.id];x===void 0&&(v(_),x=u(_),s[_.id]=x,_.addEventListener("dispose",g));let A=b.program;n.updateUBOMapping(_,A);let T=e.render.frame;r[_.id]!==T&&(m(_),r[_.id]=T)}function u(_){let b=f();_.__bindingPointIndex=b;let x=i.createBuffer(),A=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,A,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,x),x}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(_){let b=s[_.id],x=_.uniforms,A=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let T=0,R=x.length;T<R;T++){let w=Array.isArray(x[T])?x[T]:[x[T]];for(let M=0,y=w.length;M<y;M++){let C=w[M];if(c(C,T,M,A)===!0){let L=C.__offset,B=Array.isArray(C.value)?C.value:[C.value],D=0;for(let O=0;O<B.length;O++){let k=B[O],V=p(k);typeof k=="number"||typeof k=="boolean"?(C.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,L+D,C.__data)):k.isMatrix3?(C.__data[0]=k.elements[0],C.__data[1]=k.elements[1],C.__data[2]=k.elements[2],C.__data[3]=0,C.__data[4]=k.elements[3],C.__data[5]=k.elements[4],C.__data[6]=k.elements[5],C.__data[7]=0,C.__data[8]=k.elements[6],C.__data[9]=k.elements[7],C.__data[10]=k.elements[8],C.__data[11]=0):(k.toArray(C.__data,D),D+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(_,b,x,A){let T=_.value,R=b+"_"+x;if(A[R]===void 0)return typeof T=="number"||typeof T=="boolean"?A[R]=T:A[R]=T.clone(),!0;{let w=A[R];if(typeof T=="number"||typeof T=="boolean"){if(w!==T)return A[R]=T,!0}else if(w.equals(T)===!1)return w.copy(T),!0}return!1}function v(_){let b=_.uniforms,x=0,A=16;for(let R=0,w=b.length;R<w;R++){let M=Array.isArray(b[R])?b[R]:[b[R]];for(let y=0,C=M.length;y<C;y++){let L=M[y],B=Array.isArray(L.value)?L.value:[L.value];for(let D=0,O=B.length;D<O;D++){let k=B[D],V=p(k),H=x%A,j=H%V.boundary,se=H+j;x+=j,se!==0&&A-se<V.storage&&(x+=A-se),L.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=x,x+=V.storage}}}let T=x%A;return T>0&&(x+=A-T),_.__size=x,_.__cache={},this}function p(_){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),b}function g(_){let b=_.target;b.removeEventListener("dispose",g);let x=o.indexOf(b.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function d(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:h,update:l,dispose:d}}var $c=class{constructor(e={}){let{canvas:t=ap(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let c;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");c=n.getContextAttributes().alpha}else c=o;let v=new Uint32Array(4),p=new Int32Array(4),g=null,d=null,_=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,A=!1;this._outputColorSpace=si;let T=0,R=0,w=null,M=-1,y=null,C=new Lt,L=new Lt,B=null,D=new dt(0),O=0,k=t.width,V=t.height,H=1,j=null,se=null,Z=new Lt(0,0,k,V),Q=new Lt(0,0,k,V),K=!1,N=new fa,ve=!1,Y=!1,ee=new pt,oe=new X,we=new Lt,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function Ve(){return w===null?H:1}let U=n;function Ze(P,ie){return t.getContext(P,ie)}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:h,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",Se,!1),U===null){let ie="webgl2";if(U=Ze(ie,P),U===null)throw Ze(ie)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Oe,Ge,q,Me,de,be,I,F,E,S,W,$,le,J,ne,te,pe,_e,he,Ae,Pe,Ue,Ee,et;function z(){Oe=new Dx(U),Oe.init(),Ue=new h2(U,Oe),Ge=new Ax(U,Oe,e,Ue),q=new l2(U,Oe),Ge.reversedDepthBuffer&&m&&q.buffers.depth.setReversed(!0),Me=new Ux(U),de=new Zy,be=new c2(U,Oe,q,de,Ge,Ue,Me),I=new Cx(x),F=new Lx(x),E=new Gg(U),Ee=new Sx(U,E),S=new Nx(U,E,Me,Ee),W=new kx(U,S,E,Me),he=new zx(U,Ge,be),te=new Ex(de),$=new $y(x,I,F,Oe,Ge,Ee,te),le=new p2(x,de),J=new Ky,ne=new i2(Oe),_e=new Mx(x,I,F,q,W,c,h),pe=new o2(x,W,Ge),et=new m2(U,Me,Ge,q),Ae=new Tx(U,Oe,Me),Pe=new Fx(U,Oe,Me),Me.programs=$.programs,x.capabilities=Ge,x.extensions=Oe,x.properties=de,x.renderLists=J,x.shadowMap=pe,x.state=q,x.info=Me}z();let me=new ju(x,U);this.xr=me,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let P=Oe.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Oe.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(P){P!==void 0&&(H=P,this.setSize(k,V,!1))},this.getSize=function(P){return P.set(k,V)},this.setSize=function(P,ie,ce=!0){if(me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=P,V=ie,t.width=Math.floor(P*H),t.height=Math.floor(ie*H),ce===!0&&(t.style.width=P+"px",t.style.height=ie+"px"),this.setViewport(0,0,P,ie)},this.getDrawingBufferSize=function(P){return P.set(k*H,V*H).floor()},this.setDrawingBufferSize=function(P,ie,ce){k=P,V=ie,H=ce,t.width=Math.floor(P*ce),t.height=Math.floor(ie*ce),this.setViewport(0,0,P,ie)},this.getCurrentViewport=function(P){return P.copy(C)},this.getViewport=function(P){return P.copy(Z)},this.setViewport=function(P,ie,ce,ue){P.isVector4?Z.set(P.x,P.y,P.z,P.w):Z.set(P,ie,ce,ue),q.viewport(C.copy(Z).multiplyScalar(H).round())},this.getScissor=function(P){return P.copy(Q)},this.setScissor=function(P,ie,ce,ue){P.isVector4?Q.set(P.x,P.y,P.z,P.w):Q.set(P,ie,ce,ue),q.scissor(L.copy(Q).multiplyScalar(H).round())},this.getScissorTest=function(){return K},this.setScissorTest=function(P){q.setScissorTest(K=P)},this.setOpaqueSort=function(P){j=P},this.setTransparentSort=function(P){se=P},this.getClearColor=function(P){return P.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor(...arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha(...arguments)},this.clear=function(P=!0,ie=!0,ce=!0){let ue=0;if(P){let re=!1;if(w!==null){let Re=w.texture.format;re=Re===mc||Re===pc||Re===dc}if(re){let Re=w.texture.type,Be=Re===yi||Re===es||Re===fo||Re===po||Re===uc||Re===fc,$e=_e.getClearColor(),Xe=_e.getClearAlpha(),je=$e.r,nt=$e.g,Je=$e.b;Be?(v[0]=je,v[1]=nt,v[2]=Je,v[3]=Xe,U.clearBufferuiv(U.COLOR,0,v)):(p[0]=je,p[1]=nt,p[2]=Je,p[3]=Xe,U.clearBufferiv(U.COLOR,0,p))}else ue|=U.COLOR_BUFFER_BIT}ie&&(ue|=U.DEPTH_BUFFER_BIT),ce&&(ue|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),_e.dispose(),J.dispose(),ne.dispose(),de.dispose(),I.dispose(),F.dispose(),W.dispose(),Ee.dispose(),et.dispose(),$.dispose(),me.dispose(),me.removeEventListener("sessionstart",Qn),me.removeEventListener("sessionend",el),hs.stop()};function Ce(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let P=Me.autoReset,ie=pe.enabled,ce=pe.autoUpdate,ue=pe.needsUpdate,re=pe.type;z(),Me.autoReset=P,pe.enabled=ie,pe.autoUpdate=ce,pe.needsUpdate=ue,pe.type=re}function Se(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ge(P){let ie=P.target;ie.removeEventListener("dispose",ge),We(ie)}function We(P){tt(P),de.remove(P)}function tt(P){let ie=de.get(P).programs;ie!==void 0&&(ie.forEach(function(ce){$.releaseProgram(ce)}),P.isShaderMaterial&&$.releaseShaderCache(P))}this.renderBufferDirect=function(P,ie,ce,ue,re,Re){ie===null&&(ie=ye);let Be=re.isMesh&&re.matrixWorld.determinant()<0,$e=gm(P,ie,ce,ue,re);q.setMaterial(ue,Be);let Xe=ce.index,je=1;if(ue.wireframe===!0){if(Xe=S.getWireframeAttribute(ce),Xe===void 0)return;je=2}let nt=ce.drawRange,Je=ce.attributes.position,ft=nt.start*je,Tt=(nt.start+nt.count)*je;Re!==null&&(ft=Math.max(ft,Re.start*je),Tt=Math.min(Tt,(Re.start+Re.count)*je)),Xe!==null?(ft=Math.max(ft,0),Tt=Math.min(Tt,Xe.count)):Je!=null&&(ft=Math.max(ft,0),Tt=Math.min(Tt,Je.count));let Xt=Tt-ft;if(Xt<0||Xt===1/0)return;Ee.setup(re,ue,$e,ce,Xe);let Pt,At=Ae;if(Xe!==null&&(Pt=E.get(Xe),At=Pe,At.setIndex(Pt)),re.isMesh)ue.wireframe===!0?(q.setLineWidth(ue.wireframeLinewidth*Ve()),At.setMode(U.LINES)):At.setMode(U.TRIANGLES);else if(re.isLine){let Ke=ue.linewidth;Ke===void 0&&(Ke=1),q.setLineWidth(Ke*Ve()),re.isLineSegments?At.setMode(U.LINES):re.isLineLoop?At.setMode(U.LINE_LOOP):At.setMode(U.LINE_STRIP)}else re.isPoints?At.setMode(U.POINTS):re.isSprite&&At.setMode(U.TRIANGLES);if(re.isBatchedMesh)if(re._multiDrawInstances!==null)io("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),At.renderMultiDrawInstances(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount,re._multiDrawInstances);else if(Oe.get("WEBGL_multi_draw"))At.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{let Ke=re._multiDrawStarts,Ot=re._multiDrawCounts,xt=re._multiDrawCount,ei=Xe?E.get(Xe).bytesPerElement:1,kr=de.get(ue).currentProgram.getUniforms();for(let ti=0;ti<xt;ti++)kr.setValue(U,"_gl_DrawID",ti),At.render(Ke[ti]/ei,Ot[ti])}else if(re.isInstancedMesh)At.renderInstances(ft,Xt,re.count);else if(ce.isInstancedBufferGeometry){let Ke=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,Ot=Math.min(ce.instanceCount,Ke);At.renderInstances(ft,Xt,Ot)}else At.render(ft,Xt)};function ht(P,ie,ce){P.transparent===!0&&P.side===Et&&P.forceSinglePass===!1?(P.side=tn,P.needsUpdate=!0,nl(P,ie,ce),P.side=Fi,P.needsUpdate=!0,nl(P,ie,ce),P.side=Et):nl(P,ie,ce)}this.compile=function(P,ie,ce=null){ce===null&&(ce=P),d=ne.get(ce),d.init(ie),b.push(d),ce.traverseVisible(function(re){re.isLight&&re.layers.test(ie.layers)&&(d.pushLight(re),re.castShadow&&d.pushShadow(re))}),P!==ce&&P.traverseVisible(function(re){re.isLight&&re.layers.test(ie.layers)&&(d.pushLight(re),re.castShadow&&d.pushShadow(re))}),d.setupLights();let ue=new Set;return P.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;let Re=re.material;if(Re)if(Array.isArray(Re))for(let Be=0;Be<Re.length;Be++){let $e=Re[Be];ht($e,ce,re),ue.add($e)}else ht(Re,ce,re),ue.add(Re)}),d=b.pop(),ue},this.compileAsync=function(P,ie,ce=null){let ue=this.compile(P,ie,ce);return new Promise(re=>{function Re(){if(ue.forEach(function(Be){de.get(Be).currentProgram.isReady()&&ue.delete(Be)}),ue.size===0){re(P);return}setTimeout(Re,10)}Oe.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let vt=null;function pi(P){vt&&vt(P)}function Qn(){hs.stop()}function el(){hs.start()}let hs=new Op;hs.setAnimationLoop(pi),typeof self<"u"&&hs.setContext(self),this.setAnimationLoop=function(P){vt=P,me.setAnimationLoop(P),P===null?hs.stop():hs.start()},me.addEventListener("sessionstart",Qn),me.addEventListener("sessionend",el),this.render=function(P,ie){if(ie!==void 0&&ie.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),ie.parent===null&&ie.matrixWorldAutoUpdate===!0&&ie.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(me.cameraAutoUpdate===!0&&me.updateCamera(ie),ie=me.getCamera()),P.isScene===!0&&P.onBeforeRender(x,P,ie,w),d=ne.get(P,b.length),d.init(ie),b.push(d),ee.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),N.setFromProjectionMatrix(ee,Ni,ie.reversedDepth),Y=this.localClippingEnabled,ve=te.init(this.clippingPlanes,Y),g=J.get(P,_.length),g.init(),_.push(g),me.enabled===!0&&me.isPresenting===!0){let Re=x.xr.getDepthSensingMesh();Re!==null&&Nh(Re,ie,-1/0,x.sortObjects)}Nh(P,ie,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(j,se),xe=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,xe&&_e.addToRenderList(g,P),this.info.render.frame++,ve===!0&&te.beginShadows();let ce=d.state.shadowsArray;pe.render(ce,P,ie),ve===!0&&te.endShadows(),this.info.autoReset===!0&&this.info.reset();let ue=g.opaque,re=g.transmissive;if(d.setupLights(),ie.isArrayCamera){let Re=ie.cameras;if(re.length>0)for(let Be=0,$e=Re.length;Be<$e;Be++){let Xe=Re[Be];Hf(ue,re,P,Xe)}xe&&_e.render(P);for(let Be=0,$e=Re.length;Be<$e;Be++){let Xe=Re[Be];Gf(g,P,Xe,Xe.viewport)}}else re.length>0&&Hf(ue,re,P,ie),xe&&_e.render(P),Gf(g,P,ie);w!==null&&R===0&&(be.updateMultisampleRenderTarget(w),be.updateRenderTargetMipmap(w)),P.isScene===!0&&P.onAfterRender(x,P,ie),Ee.resetDefaultState(),M=-1,y=null,b.pop(),b.length>0?(d=b[b.length-1],ve===!0&&te.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Nh(P,ie,ce,ue){if(P.visible===!1)return;if(P.layers.test(ie.layers)){if(P.isGroup)ce=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(ie);else if(P.isLight)d.pushLight(P),P.castShadow&&d.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||N.intersectsSprite(P)){ue&&we.setFromMatrixPosition(P.matrixWorld).applyMatrix4(ee);let Be=W.update(P),$e=P.material;$e.visible&&g.push(P,Be,$e,ce,we.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||N.intersectsObject(P))){let Be=W.update(P),$e=P.material;if(ue&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),we.copy(P.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),we.copy(Be.boundingSphere.center)),we.applyMatrix4(P.matrixWorld).applyMatrix4(ee)),Array.isArray($e)){let Xe=Be.groups;for(let je=0,nt=Xe.length;je<nt;je++){let Je=Xe[je],ft=$e[Je.materialIndex];ft&&ft.visible&&g.push(P,Be,ft,ce,we.z,Je)}}else $e.visible&&g.push(P,Be,$e,ce,we.z,null)}}let Re=P.children;for(let Be=0,$e=Re.length;Be<$e;Be++)Nh(Re[Be],ie,ce,ue)}function Gf(P,ie,ce,ue){let re=P.opaque,Re=P.transmissive,Be=P.transparent;d.setupLightsView(ce),ve===!0&&te.setGlobalState(x.clippingPlanes,ce),ue&&q.viewport(C.copy(ue)),re.length>0&&tl(re,ie,ce),Re.length>0&&tl(Re,ie,ce),Be.length>0&&tl(Be,ie,ce),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function Hf(P,ie,ce,ue){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[ue.id]===void 0&&(d.state.transmissionRenderTarget[ue.id]=new Dt(1,1,{generateMipmaps:!0,type:Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float")?Dn:yi,minFilter:Gt,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));let Re=d.state.transmissionRenderTarget[ue.id],Be=ue.viewport||C;Re.setSize(Be.z*x.transmissionResolutionScale,Be.w*x.transmissionResolutionScale);let $e=x.getRenderTarget(),Xe=x.getActiveCubeFace(),je=x.getActiveMipmapLevel();x.setRenderTarget(Re),x.getClearColor(D),O=x.getClearAlpha(),O<1&&x.setClearColor(16777215,.5),x.clear(),xe&&_e.render(ce);let nt=x.toneMapping;x.toneMapping=Ui;let Je=ue.viewport;if(ue.viewport!==void 0&&(ue.viewport=void 0),d.setupLightsView(ue),ve===!0&&te.setGlobalState(x.clippingPlanes,ue),tl(P,ce,ue),be.updateMultisampleRenderTarget(Re),be.updateRenderTargetMipmap(Re),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let ft=!1;for(let Tt=0,Xt=ie.length;Tt<Xt;Tt++){let Pt=ie[Tt],At=Pt.object,Ke=Pt.geometry,Ot=Pt.material,xt=Pt.group;if(Ot.side===Et&&At.layers.test(ue.layers)){let ei=Ot.side;Ot.side=tn,Ot.needsUpdate=!0,Wf(At,ce,ue,Ke,Ot,xt),Ot.side=ei,Ot.needsUpdate=!0,ft=!0}}ft===!0&&(be.updateMultisampleRenderTarget(Re),be.updateRenderTargetMipmap(Re))}x.setRenderTarget($e,Xe,je),x.setClearColor(D,O),Je!==void 0&&(ue.viewport=Je),x.toneMapping=nt}function tl(P,ie,ce){let ue=ie.isScene===!0?ie.overrideMaterial:null;for(let re=0,Re=P.length;re<Re;re++){let Be=P[re],$e=Be.object,Xe=Be.geometry,je=Be.group,nt=Be.material;nt.allowOverride===!0&&ue!==null&&(nt=ue),$e.layers.test(ce.layers)&&Wf($e,ie,ce,Xe,nt,je)}}function Wf(P,ie,ce,ue,re,Re){P.onBeforeRender(x,ie,ce,ue,re,Re),P.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),re.onBeforeRender(x,ie,ce,ue,P,Re),re.transparent===!0&&re.side===Et&&re.forceSinglePass===!1?(re.side=tn,re.needsUpdate=!0,x.renderBufferDirect(ce,ie,ue,re,P,Re),re.side=Fi,re.needsUpdate=!0,x.renderBufferDirect(ce,ie,ue,re,P,Re),re.side=Et):x.renderBufferDirect(ce,ie,ue,re,P,Re),P.onAfterRender(x,ie,ce,ue,re,Re)}function nl(P,ie,ce){ie.isScene!==!0&&(ie=ye);let ue=de.get(P),re=d.state.lights,Re=d.state.shadowsArray,Be=re.state.version,$e=$.getParameters(P,re.state,Re,ie,ce),Xe=$.getProgramCacheKey($e),je=ue.programs;ue.environment=P.isMeshStandardMaterial?ie.environment:null,ue.fog=ie.fog,ue.envMap=(P.isMeshStandardMaterial?F:I).get(P.envMap||ue.environment),ue.envMapRotation=ue.environment!==null&&P.envMap===null?ie.environmentRotation:P.envMapRotation,je===void 0&&(P.addEventListener("dispose",ge),je=new Map,ue.programs=je);let nt=je.get(Xe);if(nt!==void 0){if(ue.currentProgram===nt&&ue.lightsStateVersion===Be)return qf(P,$e),nt}else $e.uniforms=$.getUniforms(P),P.onBeforeCompile($e,x),nt=$.acquireProgram($e,Xe),je.set(Xe,nt),ue.uniforms=$e.uniforms;let Je=ue.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Je.clippingPlanes=te.uniform),qf(P,$e),ue.needsLights=xm(P),ue.lightsStateVersion=Be,ue.needsLights&&(Je.ambientLightColor.value=re.state.ambient,Je.lightProbe.value=re.state.probe,Je.directionalLights.value=re.state.directional,Je.directionalLightShadows.value=re.state.directionalShadow,Je.spotLights.value=re.state.spot,Je.spotLightShadows.value=re.state.spotShadow,Je.rectAreaLights.value=re.state.rectArea,Je.ltc_1.value=re.state.rectAreaLTC1,Je.ltc_2.value=re.state.rectAreaLTC2,Je.pointLights.value=re.state.point,Je.pointLightShadows.value=re.state.pointShadow,Je.hemisphereLights.value=re.state.hemi,Je.directionalShadowMap.value=re.state.directionalShadowMap,Je.directionalShadowMatrix.value=re.state.directionalShadowMatrix,Je.spotShadowMap.value=re.state.spotShadowMap,Je.spotLightMatrix.value=re.state.spotLightMatrix,Je.spotLightMap.value=re.state.spotLightMap,Je.pointShadowMap.value=re.state.pointShadowMap,Je.pointShadowMatrix.value=re.state.pointShadowMatrix),ue.currentProgram=nt,ue.uniformsList=null,nt}function Xf(P){if(P.uniformsList===null){let ie=P.currentProgram.getUniforms();P.uniformsList=yo.seqWithValue(ie.seq,P.uniforms)}return P.uniformsList}function qf(P,ie){let ce=de.get(P);ce.outputColorSpace=ie.outputColorSpace,ce.batching=ie.batching,ce.batchingColor=ie.batchingColor,ce.instancing=ie.instancing,ce.instancingColor=ie.instancingColor,ce.instancingMorph=ie.instancingMorph,ce.skinning=ie.skinning,ce.morphTargets=ie.morphTargets,ce.morphNormals=ie.morphNormals,ce.morphColors=ie.morphColors,ce.morphTargetsCount=ie.morphTargetsCount,ce.numClippingPlanes=ie.numClippingPlanes,ce.numIntersection=ie.numClipIntersection,ce.vertexAlphas=ie.vertexAlphas,ce.vertexTangents=ie.vertexTangents,ce.toneMapping=ie.toneMapping}function gm(P,ie,ce,ue,re){ie.isScene!==!0&&(ie=ye),be.resetTextureUnits();let Re=ie.fog,Be=ue.isMeshStandardMaterial?ie.environment:null,$e=w===null?x.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:vs,Xe=(ue.isMeshStandardMaterial?F:I).get(ue.envMap||Be),je=ue.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,nt=!!ce.attributes.tangent&&(!!ue.normalMap||ue.anisotropy>0),Je=!!ce.morphAttributes.position,ft=!!ce.morphAttributes.normal,Tt=!!ce.morphAttributes.color,Xt=Ui;ue.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Xt=x.toneMapping);let Pt=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,At=Pt!==void 0?Pt.length:0,Ke=de.get(ue),Ot=d.state.lights;if(ve===!0&&(Y===!0||P!==y)){let Pn=P===y&&ue.id===M;te.setState(ue,P,Pn)}let xt=!1;ue.version===Ke.__version?(Ke.needsLights&&Ke.lightsStateVersion!==Ot.state.version||Ke.outputColorSpace!==$e||re.isBatchedMesh&&Ke.batching===!1||!re.isBatchedMesh&&Ke.batching===!0||re.isBatchedMesh&&Ke.batchingColor===!0&&re.colorTexture===null||re.isBatchedMesh&&Ke.batchingColor===!1&&re.colorTexture!==null||re.isInstancedMesh&&Ke.instancing===!1||!re.isInstancedMesh&&Ke.instancing===!0||re.isSkinnedMesh&&Ke.skinning===!1||!re.isSkinnedMesh&&Ke.skinning===!0||re.isInstancedMesh&&Ke.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&Ke.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&Ke.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&Ke.instancingMorph===!1&&re.morphTexture!==null||Ke.envMap!==Xe||ue.fog===!0&&Ke.fog!==Re||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==te.numPlanes||Ke.numIntersection!==te.numIntersection)||Ke.vertexAlphas!==je||Ke.vertexTangents!==nt||Ke.morphTargets!==Je||Ke.morphNormals!==ft||Ke.morphColors!==Tt||Ke.toneMapping!==Xt||Ke.morphTargetsCount!==At)&&(xt=!0):(xt=!0,Ke.__version=ue.version);let ei=Ke.currentProgram;xt===!0&&(ei=nl(ue,ie,re));let kr=!1,ti=!1,Ho=!1,Bt=ei.getUniforms(),mi=Ke.uniforms;if(q.useProgram(ei.program)&&(kr=!0,ti=!0,Ho=!0),ue.id!==M&&(M=ue.id,ti=!0),kr||y!==P){q.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Bt.setValue(U,"projectionMatrix",P.projectionMatrix),Bt.setValue(U,"viewMatrix",P.matrixWorldInverse);let On=Bt.map.cameraPosition;On!==void 0&&On.setValue(U,oe.setFromMatrixPosition(P.matrixWorld)),Ge.logarithmicDepthBuffer&&Bt.setValue(U,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&Bt.setValue(U,"isOrthographic",P.isOrthographicCamera===!0),y!==P&&(y=P,ti=!0,Ho=!0)}if(re.isSkinnedMesh){Bt.setOptional(U,re,"bindMatrix"),Bt.setOptional(U,re,"bindMatrixInverse");let Pn=re.skeleton;Pn&&(Pn.boneTexture===null&&Pn.computeBoneTexture(),Bt.setValue(U,"boneTexture",Pn.boneTexture,be))}re.isBatchedMesh&&(Bt.setOptional(U,re,"batchingTexture"),Bt.setValue(U,"batchingTexture",re._matricesTexture,be),Bt.setOptional(U,re,"batchingIdTexture"),Bt.setValue(U,"batchingIdTexture",re._indirectTexture,be),Bt.setOptional(U,re,"batchingColorTexture"),re._colorsTexture!==null&&Bt.setValue(U,"batchingColorTexture",re._colorsTexture,be));let gi=ce.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&he.update(re,ce,ei),(ti||Ke.receiveShadow!==re.receiveShadow)&&(Ke.receiveShadow=re.receiveShadow,Bt.setValue(U,"receiveShadow",re.receiveShadow)),ue.isMeshGouraudMaterial&&ue.envMap!==null&&(mi.envMap.value=Xe,mi.flipEnvMap.value=Xe.isCubeTexture&&Xe.isRenderTargetTexture===!1?-1:1),ue.isMeshStandardMaterial&&ue.envMap===null&&ie.environment!==null&&(mi.envMapIntensity.value=ie.environmentIntensity),ti&&(Bt.setValue(U,"toneMappingExposure",x.toneMappingExposure),Ke.needsLights&&vm(mi,Ho),Re&&ue.fog===!0&&le.refreshFogUniforms(mi,Re),le.refreshMaterialUniforms(mi,ue,H,V,d.state.transmissionRenderTarget[P.id]),yo.upload(U,Xf(Ke),mi,be)),ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&(yo.upload(U,Xf(Ke),mi,be),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&Bt.setValue(U,"center",re.center),Bt.setValue(U,"modelViewMatrix",re.modelViewMatrix),Bt.setValue(U,"normalMatrix",re.normalMatrix),Bt.setValue(U,"modelMatrix",re.matrixWorld),ue.isShaderMaterial||ue.isRawShaderMaterial){let Pn=ue.uniformsGroups;for(let On=0,Fh=Pn.length;On<Fh;On++){let Qs=Pn[On];et.update(Qs,ei),et.bind(Qs,ei)}}return ei}function vm(P,ie){P.ambientLightColor.needsUpdate=ie,P.lightProbe.needsUpdate=ie,P.directionalLights.needsUpdate=ie,P.directionalLightShadows.needsUpdate=ie,P.pointLights.needsUpdate=ie,P.pointLightShadows.needsUpdate=ie,P.spotLights.needsUpdate=ie,P.spotLightShadows.needsUpdate=ie,P.rectAreaLights.needsUpdate=ie,P.hemisphereLights.needsUpdate=ie}function xm(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(P,ie,ce){let ue=de.get(P);ue.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,ue.__autoAllocateDepthBuffer===!1&&(ue.__useRenderToTexture=!1),de.get(P.texture).__webglTexture=ie,de.get(P.depthTexture).__webglTexture=ue.__autoAllocateDepthBuffer?void 0:ce,ue.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,ie){let ce=de.get(P);ce.__webglFramebuffer=ie,ce.__useDefaultFramebuffer=ie===void 0};let ym=U.createFramebuffer();this.setRenderTarget=function(P,ie=0,ce=0){w=P,T=ie,R=ce;let ue=!0,re=null,Re=!1,Be=!1;if(P){let Xe=de.get(P);if(Xe.__useDefaultFramebuffer!==void 0)q.bindFramebuffer(U.FRAMEBUFFER,null),ue=!1;else if(Xe.__webglFramebuffer===void 0)be.setupRenderTarget(P);else if(Xe.__hasExternalTextures)be.rebindTextures(P,de.get(P.texture).__webglTexture,de.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Je=P.depthTexture;if(Xe.__boundDepthTexture!==Je){if(Je!==null&&de.has(Je)&&(P.width!==Je.image.width||P.height!==Je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");be.setupDepthRenderbuffer(P)}}let je=P.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(Be=!0);let nt=de.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(nt[ie])?re=nt[ie][ce]:re=nt[ie],Re=!0):P.samples>0&&be.useMultisampledRTT(P)===!1?re=de.get(P).__webglMultisampledFramebuffer:Array.isArray(nt)?re=nt[ce]:re=nt,C.copy(P.viewport),L.copy(P.scissor),B=P.scissorTest}else C.copy(Z).multiplyScalar(H).floor(),L.copy(Q).multiplyScalar(H).floor(),B=K;if(ce!==0&&(re=ym),q.bindFramebuffer(U.FRAMEBUFFER,re)&&ue&&q.drawBuffers(P,re),q.viewport(C),q.scissor(L),q.setScissorTest(B),Re){let Xe=de.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Xe.__webglTexture,ce)}else if(Be){let Xe=ie;for(let je=0;je<P.textures.length;je++){let nt=de.get(P.textures[je]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+je,nt.__webglTexture,ce,Xe)}}else if(P!==null&&ce!==0){let Xe=de.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Xe.__webglTexture,ce)}M=-1},this.readRenderTargetPixels=function(P,ie,ce,ue,re,Re,Be,$e=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=de.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Be!==void 0&&(Xe=Xe[Be]),Xe){q.bindFramebuffer(U.FRAMEBUFFER,Xe);try{let je=P.textures[$e],nt=je.format,Je=je.type;if(!Ge.textureFormatReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ge.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ie>=0&&ie<=P.width-ue&&ce>=0&&ce<=P.height-re&&(P.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+$e),U.readPixels(ie,ce,ue,re,Ue.convert(nt),Ue.convert(Je),Re))}finally{let je=w!==null?de.get(w).__webglFramebuffer:null;q.bindFramebuffer(U.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(P,ie,ce,ue,re,Re,Be,$e=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=de.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Be!==void 0&&(Xe=Xe[Be]),Xe)if(ie>=0&&ie<=P.width-ue&&ce>=0&&ce<=P.height-re){q.bindFramebuffer(U.FRAMEBUFFER,Xe);let je=P.textures[$e],nt=je.format,Je=je.type;if(!Ge.textureFormatReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ge.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ft=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ft),U.bufferData(U.PIXEL_PACK_BUFFER,Re.byteLength,U.STREAM_READ),P.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+$e),U.readPixels(ie,ce,ue,re,Ue.convert(nt),Ue.convert(Je),0);let Tt=w!==null?de.get(w).__webglFramebuffer:null;q.bindFramebuffer(U.FRAMEBUFFER,Tt);let Xt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await lp(U,Xt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ft),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Re),U.deleteBuffer(ft),U.deleteSync(Xt),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,ie=null,ce=0){let ue=Math.pow(2,-ce),re=Math.floor(P.image.width*ue),Re=Math.floor(P.image.height*ue),Be=ie!==null?ie.x:0,$e=ie!==null?ie.y:0;be.setTexture2D(P,0),U.copyTexSubImage2D(U.TEXTURE_2D,ce,0,0,Be,$e,re,Re),q.unbindTexture()};let _m=U.createFramebuffer(),bm=U.createFramebuffer();this.copyTextureToTexture=function(P,ie,ce=null,ue=null,re=0,Re=null){Re===null&&(re!==0?(io("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Re=re,re=0):Re=0);let Be,$e,Xe,je,nt,Je,ft,Tt,Xt,Pt=P.isCompressedTexture?P.mipmaps[Re]:P.image;if(ce!==null)Be=ce.max.x-ce.min.x,$e=ce.max.y-ce.min.y,Xe=ce.isBox3?ce.max.z-ce.min.z:1,je=ce.min.x,nt=ce.min.y,Je=ce.isBox3?ce.min.z:0;else{let gi=Math.pow(2,-re);Be=Math.floor(Pt.width*gi),$e=Math.floor(Pt.height*gi),P.isDataArrayTexture?Xe=Pt.depth:P.isData3DTexture?Xe=Math.floor(Pt.depth*gi):Xe=1,je=0,nt=0,Je=0}ue!==null?(ft=ue.x,Tt=ue.y,Xt=ue.z):(ft=0,Tt=0,Xt=0);let At=Ue.convert(ie.format),Ke=Ue.convert(ie.type),Ot;ie.isData3DTexture?(be.setTexture3D(ie,0),Ot=U.TEXTURE_3D):ie.isDataArrayTexture||ie.isCompressedArrayTexture?(be.setTexture2DArray(ie,0),Ot=U.TEXTURE_2D_ARRAY):(be.setTexture2D(ie,0),Ot=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,ie.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ie.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,ie.unpackAlignment);let xt=U.getParameter(U.UNPACK_ROW_LENGTH),ei=U.getParameter(U.UNPACK_IMAGE_HEIGHT),kr=U.getParameter(U.UNPACK_SKIP_PIXELS),ti=U.getParameter(U.UNPACK_SKIP_ROWS),Ho=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Pt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Pt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,je),U.pixelStorei(U.UNPACK_SKIP_ROWS,nt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Je);let Bt=P.isDataArrayTexture||P.isData3DTexture,mi=ie.isDataArrayTexture||ie.isData3DTexture;if(P.isDepthTexture){let gi=de.get(P),Pn=de.get(ie),On=de.get(gi.__renderTarget),Fh=de.get(Pn.__renderTarget);q.bindFramebuffer(U.READ_FRAMEBUFFER,On.__webglFramebuffer),q.bindFramebuffer(U.DRAW_FRAMEBUFFER,Fh.__webglFramebuffer);for(let Qs=0;Qs<Xe;Qs++)Bt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,de.get(P).__webglTexture,re,Je+Qs),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,de.get(ie).__webglTexture,Re,Xt+Qs)),U.blitFramebuffer(je,nt,Be,$e,ft,Tt,Be,$e,U.DEPTH_BUFFER_BIT,U.NEAREST);q.bindFramebuffer(U.READ_FRAMEBUFFER,null),q.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(re!==0||P.isRenderTargetTexture||de.has(P)){let gi=de.get(P),Pn=de.get(ie);q.bindFramebuffer(U.READ_FRAMEBUFFER,_m),q.bindFramebuffer(U.DRAW_FRAMEBUFFER,bm);for(let On=0;On<Xe;On++)Bt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,gi.__webglTexture,re,Je+On):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,gi.__webglTexture,re),mi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pn.__webglTexture,Re,Xt+On):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Pn.__webglTexture,Re),re!==0?U.blitFramebuffer(je,nt,Be,$e,ft,Tt,Be,$e,U.COLOR_BUFFER_BIT,U.NEAREST):mi?U.copyTexSubImage3D(Ot,Re,ft,Tt,Xt+On,je,nt,Be,$e):U.copyTexSubImage2D(Ot,Re,ft,Tt,je,nt,Be,$e);q.bindFramebuffer(U.READ_FRAMEBUFFER,null),q.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else mi?P.isDataTexture||P.isData3DTexture?U.texSubImage3D(Ot,Re,ft,Tt,Xt,Be,$e,Xe,At,Ke,Pt.data):ie.isCompressedArrayTexture?U.compressedTexSubImage3D(Ot,Re,ft,Tt,Xt,Be,$e,Xe,At,Pt.data):U.texSubImage3D(Ot,Re,ft,Tt,Xt,Be,$e,Xe,At,Ke,Pt):P.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Re,ft,Tt,Be,$e,At,Ke,Pt.data):P.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Re,ft,Tt,Pt.width,Pt.height,At,Pt.data):U.texSubImage2D(U.TEXTURE_2D,Re,ft,Tt,Be,$e,At,Ke,Pt);U.pixelStorei(U.UNPACK_ROW_LENGTH,xt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ei),U.pixelStorei(U.UNPACK_SKIP_PIXELS,kr),U.pixelStorei(U.UNPACK_SKIP_ROWS,ti),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ho),Re===0&&ie.generateMipmaps&&U.generateMipmap(Ot),q.unbindTexture()},this.initRenderTarget=function(P){de.get(P).__webglFramebuffer===void 0&&be.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?be.setTextureCube(P,0):P.isData3DTexture?be.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?be.setTexture2DArray(P,0):be.setTexture2D(P,0),q.unbindTexture()},this.resetState=function(){T=0,R=0,w=null,q.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var ef=-2.05,ci=i=>()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};function g2(i){let t=new Uint8Array(262144);for(let s=0;s<4;s++){let r=new Float32Array(65536);for(let o=8,a=1;o<=256;o*=2,a*=.55){let h=Float32Array.from({length:o*o},()=>i()-.5);for(let l=0;l<256;l++)for(let u=0;u<256;u++){let f=u*o/256,m=l*o/256,c=f|0,v=m|0,p=f-c,g=m-v;p=p*p*(3-2*p),g=g*g*(3-2*g);let d=(_,b)=>h[b%o*o+_%o];r[l*256+u]+=a*((1-g)*((1-p)*d(c,v)+p*d(c+1,v))+g*((1-p)*d(c,v+1)+p*d(c+1,v+1)))}}for(let o=0;o<r.length;o++)t[4*o+s]=Math.max(0,Math.min(255,128+r[o]*170))}let n=new xi(t,256,256);return n.wrapS=n.wrapT=Bn,n.generateMipmaps=!0,n.minFilter=Gt,n.magFilter=Rt,n.needsUpdate=!0,n}function v2(i){let t=new ro(Uint8Array.from({length:32768},()=>i()*256),32,32,32);return t.format=go,t.type=yi,t.minFilter=t.magFilter=Rt,t.wrapS=t.wrapT=t.wrapR=Bn,t.unpackAlignment=1,t.needsUpdate=!0,t}var wo=14,bo=3.2,Ms=(i,e,t)=>new X(i,e,t),Te={uTime:{value:0},uMir:{value:0},uSun:{value:Ms(.2,1,.1).normalize()},uSunAir:{value:Ms(.2,1,.1).normalize()},uSunCol:{value:Ms(3,2.85,2.5)},uSkyCol:{value:Ms(.8,.95,1.05)},uKd:{value:Ms(.27,.405,.98)},uC:{value:Ms(.31,.437,1)},uScat:{value:Ms(.0066,.0064,.0056)},tCau:{value:null},tMask:{value:null},tNoise:{value:g2(ci(7))},tVol:{value:v2(ci(12))},uMaskC:{value:new De(0,-3.5)},uOcc:{value:Array.from({length:10},()=>new Lt(0,50,0,.1))},uIce:{value:0},uSnow:{value:0},uPass:{value:1},uPads:{value:1},uPadAge:{value:0},uPadLight:{value:1},uWeed:{value:1},uWeedAge:{value:0},uFloat:{value:0},uLitter:{value:.2},uTree:{value:Ms(.035,.07,.022)},uLeaves:{value:1},uCloud:{value:0},uNight:{value:0},uRain:{value:0},uSnowfall:{value:0},uWind:{value:.2},uWave:{value:1},uDrift:{value:0},uNest:{value:Ms(0,0,0)},uPx:{value:.0014},uBloom:{value:0},uCamY:{value:-1.1},uRip:{value:Array.from({length:8},()=>new Lt(0,0,-99,0))}},St=`
uniform float uTime,uMir,uIce,uSnow,uPass,uPads,uPadAge,uPadLight,uWeed,uWeedAge,uFloat,uLitter,uLeaves,uCloud,uNight,uRain,uSnowfall,uWind,uDrift;
uniform vec3 uTree,uNest;
uniform vec3 uSun,uSunAir,uSunCol,uSkyCol,uKd,uC,uScat;
uniform sampler2D tCau,tMask,tNoise;
uniform highp sampler3D tVol;
uniform vec2 uMaskC;
uniform vec4 uOcc[10];
const float MASK=${wo.toFixed(1)},CAU=${bo.toFixed(1)},PI=3.14159265;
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
`,Wp=`
vec3 dry(vec3 p,vec3 N,vec3 V,vec3 alb,float gl,float sil,vec3 tr,float ao){
  float nl=dot(N,uSunAir),nv=max(dot(N,V),0.);
  vec3 up=uSkyCol*1.45,dn=(uSkyCol*.42+uSunCol*.05)*vec3(.40,.42,.28),E=mix(dn,up,smoothstep(-1.,1.,N.y))*ao;
  vec3 c=alb*(uSunCol*max(nl,0.)*.9+E)+tr*(uSunCol*max(-nl,0.)*.8+up*.4*ao);
  float fr=.04+.96*pow(1.-nv,5.),pw=mix(14.,220.,gl);vec3 H=normalize(uSunAir+V),R=reflect(-V,N);
  c+=uSunCol*pow(max(dot(N,H),0.),pw)*(pw+8.)/25.*fr*gl;
  vec3 env=mix(dn*.8,uSkyCol*mix(1.5,.9,R.y),smoothstep(-.08,.25,R.y));c+=env*fr*gl*.7;
  return mix(c,env*mix(vec3(1.),alb*2.,.6),sil*.6);
}`,tf=[];{let i=ci(41);for(let[e,t,n]of[[2,1,.009],[3,-1,.011],[4,3,.013],[6,1,.017],[7,-4,.018],[9,3,.021],[8,8,.017],[12,-2,.02],[11,7,.018],[15,4,.017],[14,-9,.015],[18,3,.013],[-5,9,.012],[4,13,.012],[-3,-7,.008]]){let s=2*Math.PI*Math.hypot(e,t)/bo;tf.push({kx:2*Math.PI*e/bo,ky:2*Math.PI*t/bo,a:n/s,w:Math.sqrt(9.81*s+73e-6*s**3),p:i()*6.28})}}var Xp=(i,e,t)=>Te.uWave.value*tf.reduce((n,s)=>n+s.a*Math.sin(s.kx*i+s.ky*e-s.w*t+s.p),0),_i=`
uniform float uWave;
vec3 wave(vec2 p,float t){ // height, slope x, slope z
  vec3 r=vec3(0.);float a;
  ${tf.map(i=>`a=dot(p,vec2(${i.kx.toFixed(5)},${i.ky.toFixed(5)}))-${i.w.toFixed(5)}*t+${i.p.toFixed(4)};r+=vec3(${i.a.toFixed(6)}*sin(a),vec2(${(i.a*i.kx).toFixed(6)},${(i.a*i.ky).toFixed(6)})*cos(a));`).join(`
  `)}
  return r*uWave;
}`,Jc=class{constructor(e=512,t=220){this.rt=new Dt(e,e,{type:Dn,format:un,depthBuffer:!1,generateMipmaps:!0,minFilter:Gt,magFilter:Rt,wrapS:Bn,wrapT:Bn}),Te.tCau.value=this.rt.texture;let n=new zt(1.24,1.24,t,t);this.scene=new bn,this.cam=new wn(-.5,.5,.5,-.5,-1,1);let s=new Fe(n,new lt({uniforms:{uTime:Te.uTime,uSun:Te.uSun,uWave:Te.uWave},depthTest:!1,depthWrite:!1,blending:Qi,blendSrc:ws,blendDst:ws,vertexShader:`uniform float uTime;uniform vec3 uSun;varying vec2 a,b;${_i}
        void main(){vec2 q=position.xy*${bo.toFixed(1)};vec3 w=wave(q,uTime);
        vec2 off=w.yz*.25*1.25*1.9;a=q;b=q+off;gl_Position=vec4(b/${bo.toFixed(1)}*2.,0.,1.);}`,fragmentShader:"varying vec2 a,b;void main(){float A=length(cross(vec3(dFdx(a),0.),vec3(dFdy(a),0.))),B=length(cross(vec3(dFdx(b),0.),vec3(dFdy(b),0.)));gl_FragColor=vec4(vec3(min(A/max(B,1e-9),9.)),1.);}"}));s.frustumCulled=!1,this.scene.add(s)}render(e){e.setRenderTarget(this.rt),e.setClearColor(0,1),e.clear(),e.render(this.scene,this.cam),e.setRenderTarget(null)}},rn=(i,e,t=1)=>{let n=Te.uRip.value;n.unshift(n.pop()),n[0].set(i,e,Te.uTime.value,t)};var Fa=43.98,sf=-69.62,vn=Math.PI/180,{sin:fn,cos:Sn,PI:$p,max:Wn,min:jc,abs:qM,exp:qp,pow:x2}=Math,hi=Nn.smoothstep,rf=Nn.lerp,Ua=Nn.clamp,y2=15*6e4,_2=(i,e)=>{for(let t=1;t<i.length;t++)if(e<=i[t][0]){let[n,s]=i[t-1],[r,o]=i[t],a=(e-n)/(r-n);return Array.isArray(s)?s.map((h,l)=>rf(h,o[l],a)):rf(s,o,a)}return i.at(-1)[1]},b2={pads:[[0,0],[118,0],[135,.34],[150,.66],[170,1],[235,1],[262,.8],[285,.5],[305,.12],[320,0],[366,0]],padAge:[[0,-1],[140,-1],[156,-.4],[172,0],[235,.1],[270,.7],[292,1],[366,1]],weed:[[0,.2],[100,.14],[140,.46],[170,.9],[190,1],[250,1],[285,.7],[315,.34],[340,.24],[366,.2]],weedAge:[[0,1],[95,.8],[115,0],[245,0],[292,.9],[320,1],[366,1]],floating:[[0,0],[262,0],[275,.4],[288,1],[305,.8],[325,.15],[340,0],[366,0]],litter:[[0,.8],[100,.6],[180,.2],[262,.2],[290,.8],[310,1],[366,.8]],tree:[[0,[.06,.05,.044]],[122,[.065,.055,.042]],[136,[.095,.13,.035]],[160,[.04,.08,.024]],[255,[.045,.075,.022]],[276,[.24,.13,.022]],[288,[.33,.105,.018]],[305,[.14,.075,.03]],[318,[.06,.05,.044]],[366,[.06,.05,.044]]],leaves:[[0,.25],[122,.3],[145,.85],[160,1],[280,1],[300,.6],[318,.25],[366,.25]],murk:[[0,.88],[80,.95],[105,1.08],[150,1.02],[190,1],[260,.97],[320,.9],[366,.88]],growth:[[0,1.8],[150,1.9],[166,.8],[184,1],[244,1.45],[285,1.7],[366,1.8]]},wr={spring:{name:"Spring",doy:144,water:16,air:15},summer:{name:"Summer",doy:184,water:24,air:24},autumn:{name:"Autumn",doy:285,water:13,air:11},openwinter:{name:"Winter without ice",doy:350,water:3,air:0},winter:{name:"Winter with ice",doy:24,water:2,air:-6,ice:.28,snow:.55}},Ss={cloud:.06,rain:0,snow:0,wind:.2,fog:0,storm:0},is={sun:{name:"Sun",...Ss},partly:{name:"Sun and clouds",...Ss,cloud:.5,wind:.35},clouds:{name:"Clouds",...Ss,cloud:1,wind:.3},rain:{name:"Rain",...Ss,cloud:1,rain:.6,wind:.42},storm:{name:"Thunderstorm",...Ss,cloud:1,rain:1,wind:.95,storm:1,warm:!0},wind:{name:"Wind",...Ss,cloud:.3,wind:1},fog:{name:"Fog",...Ss,cloud:.9,fog:1,wind:.04},snow:{name:"Snow",...Ss,cloud:1,snow:.8,wind:.3,cold:!0}},w2=new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric"});function Ts(i=Date.now()){let e={};for(let{type:n,value:s}of w2.formatToParts(i))e[n]=+s;let t=Date.UTC(e.year,e.month-1,e.day,e.hour,e.minute,e.second);return{...e,h:e.hour+e.minute/60+e.second/3600,doy:Math.round((Date.UTC(e.year,e.month-1,e.day)-Date.UTC(e.year,0,1))/864e5)+1,offset:Math.round((t-i)/36e5*4)/4}}var of=(i,e,t)=>{let n=Date.UTC(i,0,e)+t*36e5+162e5;return n-4.5*36e5-Ts(n).offset*36e5};function M2(i){let e=i/864e5-10957.5,t=23.439*vn,n=(18.697374558+24.06570982441908*e)*15*vn,s=(357.528+.9856003*e)*vn,r=(280.46+.9856474*e)*vn+(1.915*fn(s)+.02*fn(2*s))*vn,o=(134.963+13.064993*e)*vn,a=(93.272+13.22935*e)*vn,h=(218.316+13.176396*e)*vn+6.289*vn*fn(o),l=5.128*vn*fn(a),u=(f,m)=>{let c=Math.asin(fn(m)*Sn(t)+Sn(m)*fn(t)*fn(f)),v=Math.atan2(fn(f)*Sn(t)-Math.tan(m)*fn(t),Sn(f)),p=n+sf*vn-v;return{alt:Math.asin(fn(Fa*vn)*fn(c)+Sn(Fa*vn)*Sn(c)*Sn(p)),az:Math.atan2(fn(p),Sn(p)*fn(Fa*vn)-Math.tan(c)*Sn(Fa*vn))}};return{sun:u(r,0),moon:{...u(h,l),lit:(1-Sn(h-r)*Sn(l))/2},lst:n+sf*vn}}function eh(i,e,t){let n=Wn(1,i.slice(0,7).reduce((h,l)=>h+l.t,0)/7+2),s=t||0,r=0,o=0,a=0;for(let{t:h,snowfall:l=0,rain:u=0,doy:f}of i){let m=Sn((f-172)/365*2*$p),c=h+3+2*m;if(s>0){let v=l/100;o+=v*.1,r=o>0?Wn(r*.93+v,o/.45):0;let p=jc(o,Wn(0,h)*.003+(h>1?u*3e-4:0));if(o>0&&(r*=1-p/o),o-=p,o<.001&&(o=r=0),h<-.5){let d=Wn(0,o-.083*s);if(d>0){let _=jc(d,.03);s+=_,o-=_*.3,r=Wn(0,r-_)}s+=-(h+.5)*86400*2.2/(306e6*(s+.08+5*r))}let g=o<.004?1:.25;s-=Wn(0,h+2*(1+m)*g)*.005*g,n=1.5,s<=0&&(s=r=o=0,n=.8)}else n+=(c-n)/(n<4&&c<n?3.5:6),n<0&&(n=1,s=.012);e?.(a++,n,s,r)}return{water:n,ice:s,snow:r}}var nf=i=>({t:7.7+12.8*Sn((i-206)/365*2*$p),doy:i,snowfall:0});async function S2(){let i=`https://api.open-meteo.com/v1/forecast?latitude=${Fa}&longitude=${sf}&current=temperature_2m,weather_code,cloud_cover,precipitation,snow_depth,wind_speed_10m&daily=temperature_2m_mean,snowfall_sum,precipitation_sum${document.documentElement.dataset.idea==="days"?",temperature_2m_max,temperature_2m_min,weather_code,cloud_cover_mean,wind_speed_10m_max":""}&past_days=90&forecast_days=1&timezone=America%2FNew_York`,e=await fetch(i,{signal:AbortSignal.timeout(15e3),referrerPolicy:"no-referrer"});if(!e.ok)throw new Error("weather "+e.status);let{current:t,daily:n}=await e.json(),s=t.weather_code,r=n.time.map((c,v)=>({t:n.temperature_2m_mean[v],snowfall:n.snowfall_sum[v]||0,rain:n.precipitation_sum[v]||0,doy:Math.round((Date.parse(c)-Date.parse(c.slice(0,4)+"-01-01"))/864e5)+1})).filter(c=>Number.isFinite(c.t)),o=s>=71&&s<=77||s===85||s===86,a=s>=95,h=a||s>=51&&s<=67||s>=80&&s<=82,l=s===45||s===48,u=[65,67,82,97,99].includes(s)?1:[63,66,81,95,96].includes(s)?.65:s>=51&&s<=57?.2:.4,f={cloud:Ua(t.cloud_cover/100,0,1),rain:h?u:0,snow:o?Ua(.35+t.precipitation*.4,.35,1):0,wind:Ua(t.wind_speed_10m/40,.04,1),fog:l?1:0,storm:a?1:0},m=a?"thunderstorm":o?"snow":l?"fog":h?u<.3?"light rain":"rain":f.cloud>.85?"cloudy":f.cloud>.3?"sun and clouds":"clear";return{wx:f,name:m,air:t.temperature_2m,...eh(r.slice(0,-1)),snowOnIce:t.snow_depth||0,daily:n}}var br=new X,za=58*vn,Kc=(i,e)=>{let t=Wn(i,.05),n=e-za;br.set(fn(n)*Sn(t),fn(t),-Sn(n)*Sn(t)),Te.uSunAir.value.copy(br),Te.uSun.value.set(br.x/1.333,Math.sqrt(1-(1-br.y**2)/1.777),br.z/1.333).normalize()},Yp=i=>i.x*.3+i.y*.6+i.z*.1,Qc=class{constructor(e,t){let n=(r,o)=>e.has(r)?o?o[e.get(r)]?e.get(r):"now":+e.get(r):"now",s=e.has("manual");this.season=n("season",wr),this.weather=n("weather",is),this.hour=n("hour"),s&&!e.has("real")&&(this.season==="now"&&(this.season="summer"),this.weather==="now"&&(this.weather="sun"),this.hour==="now"&&(this.hour=18.4)),this.onSeason=t,this.live=null,this.failed=!1,this.w={...Ss},this.t=0,this.flash=0,this.nextFlash=6,this.quiet=matchMedia("(prefers-reduced-motion: reduce)").matches,this.base={kd:Te.uKd.value.clone(),c:Te.uC.value.clone()},this.year(),Object.assign(this.w,this.sky()),(!s||e.has("real"))&&(this.loaded=this.load(),setInterval(()=>this.load(),y2))}async load(){try{this.live=await S2(),this.failed=!1}catch{this.failed=!this.live}this.season==="now"&&this.year(),this.onChange?.()}year(){let e=wr[this.season],t=this.past||Ts(),n=e?e.doy:t.doy,s=n+(this.past?.frac||0),r=e?{water:e.water,ice:e.ice||0,snow:e.snow||0,air:e.air}:this.past?.env||null;if(!r){let h=this.live||{...eh(Array.from({length:120},(l,u)=>nf(n-119+u))),air:nf(n).t,snowOnIce:.1};r={water:h.water,ice:h.ice,air:h.air,snow:h.ice>0?Ua(Wn(h.snow,h.snowOnIce)/.12,0,.9):0}}let o=Object.fromEntries(Object.entries(b2).map(([h,l])=>[h,_2(l,s)])),a=this.env;this.env={...r,...o,doy:n,iced:r.ice>.01},Te.uIce.value=this.env.iced?1:0,Te.uSnow.value=r.snow,Te.uPads.value=o.pads,Te.uPadAge.value=o.padAge,Te.uWeed.value=o.weed,Te.uWeedAge.value=o.weedAge,Te.uFloat.value=o.floating*(this.env.iced?0:1),Te.uLitter.value=o.litter,Te.uTree.value.set(...o.tree),Te.uLeaves.value=o.leaves,(!a||a.doy!==n||a.iced!==this.env.iced)&&this.onSeason?.(this.env,!!a&&this.season==="now"&&this.was==="now"),this.was=this.season}sky(){let e=this.weather==="now"?this.past?.wx||this.live?.wx||is.partly:is[this.weather],t=this.env.air<2.5,n={cloud:e.cloud,rain:e.rain,snow:e.snow,wind:e.wind,fog:e.fog,storm:e.storm};return n.snow&&!t&&this.season!=="now"&&(n.rain=Wn(n.rain,n.snow*.6),n.snow=0),n}set(e,t){this[e]=t,e==="season"&&(this.year(),is[this.weather]&&!this.allowed(this.weather)&&(this.weather="clouds")),this.onChange?.()}allowed(e){let t=is[e],n=nf(this.env.doy).t;return!(t.cold&&jc(this.env.air,n)>4)&&!(t.warm&&Wn(this.env.air,n)<5)}get h(){return this.hour==="now"?Ts().h:this.hour}step(e){this.t+=e;let t=this.sky(),n=1-qp(-e/1.1);for(let s in t)this.w[s]+=(t[s]-this.w[s])*n;return this.nextFlash-=e,this.nextFlash<0&&(this.nextFlash=9+18*Math.random(),this.w.storm>.6&&!this.quiet&&(this.flash=1)),this.flash*=qp(-e/.22),this.light()}light(){let{w:e,env:t,t:n}=this,s=this.past||Ts(),r=!this.past&&this.season==="now"&&this.hour==="now",o=r?Date.now():of(s.year,t.doy,this.h),a=M2(o),{alt:h,az:l}=a.sun;this.alt=h,this.moon=a.moon,this.lst=a.lst;let u=hi(h,-.035,.42),f=hi(h,-.17,.2),m=1-hi(h,.02,.5),c=.5+.3*fn(n*.071)+.17*fn(n*.163+2)+.08*fn(n*.39+1),v=Ua(Wn(hi(e.cloud-c,-.1,.14),hi(e.cloud,.82,1)),0,1),p=Wn(v,e.fog),g=1-.975*p,d=(1-.26*e.rain)*(1-.28*e.storm)*(1-.22*e.snow);Kc(h,l),Te.uSunCol.value.set(3.1,2.95-1.15*m,2.6-1.9*m).multiplyScalar(u*g);let _=Te.uSkyCol.value.set(.72+.1*m,.88-.08*m,1.02-.1*m).multiplyScalar(f*(.35+.65*u));br.set(.95,.96,.95).multiplyScalar(f*(.3+.75*u)),_.lerp(br,.9*p).multiplyScalar(d);let b=a.moon,x=this.season!=="now",A=x?.95:b.lit,T=x?1:hi(b.alt,-.04,.35),R=hi(1-f,.5,1)*T*A**1.4;f<.5&&(x?this.low?Kc(...this.low):Kc(.95,za+.55):Kc(b.alt,b.az),Te.uSunCol.value.set(.125,.135,.145).multiplyScalar(R*g));let w=(1-f)*(.03+T*A**1.4*.04*(1-.35*e.cloud));_.x+=w*.82,_.y+=w,_.z+=w*1.2,_.addScalar(this.flash*.55*(1-.5*hi(f,0,1)));let M=t.iced?rf(.62,.1,hi(t.snow,0,.95)):1;Te.uPass.value=M,_.multiplyScalar(M),Te.uCloud.value=Wn(e.cloud*.55,p),Te.uRain.value=t.iced?0:e.rain,Te.uSnowfall.value=t.iced?0:e.snow,Te.uWind.value=t.iced?0:e.wind,Te.uWave.value=t.iced?0:.3+2*e.wind**1.25,Te.uDrift.value+=t.iced?0:e.wind*9e-4;let y=t.murk*(1+.16*e.rain*e.rain);Te.uKd.value.copy(this.base.kd).multiplyScalar(y),Te.uC.value.copy(this.base.c).multiplyScalar(y),this.dim=Te.uNight.value=1-f;let C=Yp(Te.uSkyCol.value)*1.9+Yp(Te.uSunCol.value)*(t.iced?.55:1),L=hi(Te.uSun.value.z,-.25,.3)*u*g;return this.exposure=jc(40,2.75*x2(4.6/Wn(C,.001),.55)*(1+1.5*this.dim)*(t.iced?1.25:1))*(1+.4*L)*(1+.15*this.flash),this.night=1-f,Te.uBloom.value=hi(this.h,6.5,9)*(1-hi(this.h,14.5,17))*(1-.8*hi(e.rain,.2,.8)),{...t,...e,day:f,s:u*g,dark:1-f*(.3+.7*u)*(1-.3*p)*(.45+.55*M)}}};function Zp(i,e){let t=new zt(44,40,1,1);t.rotateX(Math.PI/2),t.translate(0,0,-12);let n=new Fe(t,new lt({uniforms:{...Te,tMir:{value:i},uMirM:{value:e}},side:Et,vertexShader:"varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fragmentShader:St+_i+`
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
      }`}));return n.frustumCulled=!1,n.renderOrder=-1,n}function Jp(){let i=new Fe(new Zi(60,60,60),new lt({uniforms:Te,side:tn,depthWrite:!1,vertexShader:"varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fragmentShader:St+"varying vec3 vW;void main(){vec3 d=normalize(vW-cameraPosition);d.y=min(d.y,.55);gl_FragColor=vec4(far(cameraPosition,d),1.);}"}));return i.frustumCulled=!1,i.renderOrder=-10,i}var{exp:KM,floor:Kp}=Math,af=(i,e,t)=>i+(e-i)*t,lf=Nn.smoothstep,T2=ci(99),A2=Float32Array.from({length:4096},()=>T2()),bi=(i,e)=>{let t=Kp(i),n=Kp(e),s=i-t,r=e-n;s=s*s*(3-2*s),r=r*r*(3-2*r);let o=(a,h)=>A2[((h&63)<<6)+(a&63)];return af(af(o(t,n),o(t+1,n),s),af(o(t,n+1),o(t+1,n+1),s),r)},ot=(i,e)=>{let t=lf(-e,2,9),n=ef-.95*t+.16*lf(-i,1.2,4)+.1*lf(i,2.2,5);return n+=.2*(bi(i*.55+9,e*.55)-.5)+.085*(bi(i*1.9,e*1.9+5)-.5)+.02*(bi(i*7,e*7)-.5),n},Ht={a:new X(.05,-2.02,-3.55),b:new X(3.35,.12,-2.15),r:.125},Mr=[[-2.15,-3.55,.52,.8],[-1.42,-3.95,.3,.7],[1.05,-1.92,.15,.62],[-.62,-4.9,.36,.6]];function qe({v:i="",vd:e="",f:t="",fd:n="",post:s="",uniforms:r={},side:o=Et,transparent:a=!1,a2c:h=!1,depthWrite:l=!0,solid:u=!1,bulk:f=!1,...m}){return new lt({uniforms:{...Te,...r},side:o,transparent:a,alphaToCoverage:h,depthWrite:l,...m,vertexShader:St+`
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
      }`,fragmentShader:St+Wp+`
      varying vec3 vW,vN,vL;varying vec2 vUv;varying vec4 vX;
      ${n}
      void main(){
        cut(vW);
        vec3 N=normalize(vN),V=normalize(cameraPosition-vW);
        ${u?"if(uMir>.5&&uMir<1.5&&dot(N,V)<0.)discard;":""} // no view into a floating body from above
        ${f?(f===2?"if(!gl_FrontFacing&&dot(N,V)<0.)N=-N;":"")+"N=normalize(N+V*max(0.,.04-dot(N,V)));":"if(dot(N,V)<0.)N=-N;"} // round bodies: no flip of the light at the edge; 2 = open at the ends
        vec3 alb=vec3(.2),tr=vec3(0.);float gl=.1,sil=0.,ao=1.,alpha=1.,cov=1.;
        ${t}
        if(uMir>3.5){if(alpha<.5||cov<.18||uMir>4.5&&vW.y<.0)discard;gl_FragColor=vec4(dry(vW,N,V,alb,gl,sil,tr,ao),1.);return;} // seen from the air, or its mirror image on the water
        vec3 c=lit(vW,N,V,alb,gl,sil,tr,ao);
        ${s}
        c=fog(c,vW);if(cov<1.)c=mix(far(cameraPosition,-V),c,max(cov,0.)); // a thread thinner than a pixel lets the water behind it through
        gl_FragColor=vec4(c,alpha);
      }`})}var Ct=`
vec3 bump(vec3 N,vec3 P,float h,float k){
  vec3 dx=dFdx(P),dy=dFdy(P);float hx=dFdx(h),hy=dFdy(h);
  vec3 r1=cross(dy,N),r2=cross(N,dx);float det=dot(dx,r1);
  vec3 g=sign(det)*(hx*r1+hy*r2);
  return normalize(abs(det)*N-k*g);
}`,ui=(i,e,t,n=[0,1])=>{let s=new ri(i,e,t.length),r=new qt;return t.forEach((o,a)=>{r.position.set(...o.p),r.rotation.set(...o.r||[0,0,0],"YXZ"),r.scale.set(...Array.isArray(o.s)?o.s:[o.s??1,o.s??1,o.s??1]),r.updateMatrix(),s.setMatrixAt(a,r.matrix)}),s.frustumCulled=!1,s.layers.disableAll(),n.forEach(o=>s.layers.enable(o)),s},Tn=(i,e,t,n)=>i.setAttribute(e,new Hn(new Float32Array(n),t)),dn=(i,...e)=>(i.traverse(t=>{t.layers.disableAll(),e.forEach(n=>t.layers.enable(n)),t.frustumCulled=!1}),i);function Xn(i){let e=new it,t=Object.keys(i[0].attributes),n=[],s=0;for(let r of t){let o=i[0].attributes[r].itemSize,a=new Float32Array(i.reduce((l,u)=>l+u.attributes[r].count*o,0)),h=0;for(let l of i)a.set(l.attributes[r].array,h),h+=l.attributes[r].array.length;e.setAttribute(r,new Ut(a,o))}for(let r of i){for(let o of r.index.array)n.push(o+s);s+=r.attributes.position.count}return e.setIndex(n),e}var{sin:qn,cos:As,PI:Sr,hypot:E2,max:ka,min:nh,exp:Mo,sqrt:jp,abs:cf}=Math,Fn=(i,e,t)=>i+(e-i)*t,C2=Nn.smoothstep,pn=(...i)=>new X(...i),hf=pn(0,1,0);function th(i,e,t,n,{stiff:s=.5,torn:r=0,ph:o=0}={}){let a=new Ji(i,!1,"catmullrom",s),h=a.computeFrenetFrames(t),l=[],u=[],f=[],m=[],c=a.getLength(),v=pn(),p=pn(),g=pn(),d=pn(),_=[];for(let A=-2;A<=t+2;A++){let T=nh(t,ka(0,A)),R=T/t,w=h.tangents[T];a.getPointAt(R,v),d.crossVectors(w,cf(w.y)>.95?pn(1,0,0):hf).normalize(),g.crossVectors(d,w).normalize(),_.push(l.length/3);for(let M=0;M<=n;M++){let y=M/n*2*Sr,[C,L]=e(R,y),B=A<0?A===-2?.02:.72:A>t?A===t+2?.02:.72:1;p.copy(g).multiplyScalar(As(y)).addScaledVector(d,qn(y));let D=A<1?-1:A>t-1?1:0,O=D>0?r*C*(2.6*bi(y*2.3+o,3.1+B*2)+(B<1?-1.1:0)):0;l.push(v.x+p.x*C*B+w.x*O,v.y+p.y*C*B+w.y*O,v.z+p.z*C*B+w.z*O),u.push(M/n,R*c),f.push(L,C)}if(_.length>1)for(let M=0;M<n;M++){let y=_.at(-2)+M,C=_.at(-1)+M;m.push(y,y+1,C,y+1,C+1,C)}}let b=new it;b.setAttribute("position",new Ne(l,3)),b.setAttribute("uv",new Ne(u,2)),b.setAttribute("ext",new Ne(f,2)),b.setIndex(m),b.computeVertexNormals();let x=b.attributes.normal;for(let A of _){let T=pn().fromBufferAttribute(x,A).add(pn().fromBufferAttribute(x,A+n)).normalize();x.setXYZ(A,T.x,T.y,T.z),x.setXYZ(A+n,T.x,T.y,T.z)}return b}function Qp(i){let e=new at,{a:t,b:n}=Ht,s=n.clone().sub(t).normalize(),r=s.clone().cross(hf).normalize(),o=r.clone().cross(s).normalize(),a=(D=1)=>(i()-.5)*2*D,h=D=>{let O=t.clone().lerp(n,D);return O.y+=.1*qn(D*Sr)-.02+.018*qn(D*11),O.z+=.06*qn(D*5)+.015*qn(D*13+1),O},l=[.16,.33,.485,.625,.755,.875],u=[],f=[];l.forEach((D,O)=>{let k=4+O%2,V=i()*6.28;for(let H=0;H<k;H++){let j=D+a(.012),se=V+H/k*2*Sr+a(.3),Z=o.clone().multiplyScalar(As(se)).addScaledVector(r,qn(se)),Q=Z.clone().addScaledVector(s,.28+a(.12)).normalize(),K=h(j),N=Z.y<-.25,ve=K.z+Q.z>-2,Y=i()<.42&&!N?Fn(.42,.95,i())*Fn(1.1,.75,j):Fn(.05,.24,i()**1.6);ve&&(Y=nh(Y,ka(.08,(-2.05-K.z)/ka(.05,Q.z))));let ee=Fn(.013,.027,i())*Fn(1.15,.8,j)*(Y>.4?1.1:1);u.push([j,se,ee]),f.push([K.addScaledVector(Z,Ht.r*Fn(1,.6,j)*.55),Q,Y,ee])}});let m=(D,O)=>{let k=As(O),V=qn(O),H=bi(k*1.6+5,V*1.6+D*5)-.5,j=cf(bi(k*4.2+V*3.1+9,D*3.2+V*2.3)-.5)*2,se=C2(bi(k*1.5+21,V*1.5+D*9)+.12*(bi(k*5,V*5+D*24)-.5),.54,.7),Z=Ht.r*Fn(1.12,.7,nh(1,D))*(1+.5*Mo(-D*24)+.15*H-.075*Mo(-((j/.3)**2))+.055*se),Q=0;for(let[K,N,ve]of u){let Y=cf(O-N)%(2*Sr);Y=nh(Y,2*Sr-Y);let ee=E2((D-K)*4.3,Y*Ht.r)/(ve*1.9);ee<2.4&&(Z+=ve*.55*Mo(-ee*ee),Q=ka(Q,Mo(-ee*ee)))}return[Z,se-.55*Mo(-((j/.22)**2))+(Q>.4,0)]},c=th(Array.from({length:15},(D,O)=>h(O/14*1.12)),(D,O)=>m(D*1.12,O),300,88,{stiff:.5}),v=[],p=(D,O,k,V,H)=>{let j=H?4:6,se=[D.clone()],Z=[],Q=O.clone(),K=i()*40,N=k<.3||i()<(H?.3:.55),ve=k<.3?.72:N?.42:.12,Y=D.clone();for(let oe=0;oe<j;oe++)Q.add(pn(a(),a()+.1,a()).multiplyScalar(k<.3?.1:.24+.1*H)).normalize(),Y=Y.clone().addScaledVector(Q,k/j*(.75+.5*i())),se.push(Y),Z.push(Q.clone());let ee=oe=>V*Fn(1,ve,oe**.85)*(1+(H?.25:.7)*Mo(-oe*k*34))*(1+.1*qn(oe*k*60+K));if(v.push(th(se,(oe,we)=>{let ye=bi(As(we)*1.7+K,qn(we)*1.7+oe*k*14)-.5;return[ee(oe)*(1+.3*ye),ye>.16?.5:-.2*(ye<-.2)]},[30,14,8][H],[14,8,6][H],{stiff:.22,torn:N?1.3:0,ph:K})),H<2&&k>.3){for(let oe=1;oe<j;oe++)if(i()<(H?.5:.8)){let we=pn(a(),a(),a()).cross(Z[oe]).normalize(),ye=Fn(.6,1.05,i());p(se[oe],Z[oe].clone().multiplyScalar(As(ye)).addScaledVector(we,qn(ye)).normalize(),k*Fn(.22,.52,i())*(1.1-oe/(j+2)),ee(oe/j)*Fn(.4,.62,i()),H+1)}}};for(let[D,O,k,V]of f)p(D,O,k,V,0);for(let D=0;D<34;D++){let O=-1.15-3.6*i(),k=a(.5)*(2.6-O),V=i()*6.28,H=Fn(.07,.34,i()**2),j=5,se=Fn(.0018,.0052,i())*(H>.2?1.25:1),Z=i()*30,Q=[];for(let K=0;K<=j;K++){let N=k+As(V)*H*K/j+a(.008),ve=O+qn(V)*H*K/j+a(.008);Q.push(pn(N,ot(N,ve)+se*.7+.01*i(),ve))}if(v.push(th(Q,K=>[se*Fn(1.15,.5,K),0],12,6,{stiff:.3,ph:Z})),H>.16){let K=Q[2],N=K.x+As(V+.7)*H*.4,ve=K.z+qn(V+.7)*H*.4;v.push(th([K,pn((K.x+N)/2,ot(N,ve)+.012,(K.z+ve)/2+.006),pn(N,ot(N,ve)+.006,ve)],Y=>[se*Fn(.6,.22,Y),0],8,5,{ph:Z}))}}let g=D=>qe({bulk:!0,vd:"attribute vec2 ext;",v:"vX=vec4(ext,0.,0.);",fd:Ct,f:`
    float R=vX.y,ar=vUv.x*6.2832*R,al=vUv.y,bark=smoothstep(.25,.75,vX.x),hole=smoothstep(-.15,-.85,vX.x);
    vec2 g=vec2(cos(vUv.x*6.2832),sin(vUv.x*6.2832))*R;
    float fw=max(length(fwidth(g)),1e-5),k1=1.-smoothstep(.15,.5,fw*${D?"420.":"190."}),k2=1.-smoothstep(.15,.5,fw*${D?"900.":"520."}),k3=1.-smoothstep(.10,.38,fw*${D?"160.":"62."}),k4=1.-smoothstep(.3,.8,length(fwidth(vW))*150.);
    float grain=mix(.5,vn(vec3(g*${D?"420.":"190."},al*7.)),k1),fine=mix(.5,vn(vec3(g*${D?"900.":"520."},al*21.)),k2),sw=max(.16,fw*${D?"160.":"62."}*1.9),split=k3*min(1.,.20/sw)*smoothstep(sw,.0,abs(vn(vec3(g*${D?"160.":"62."},al*3.1+7.))-.5)),big=fbm(vW*3.1),spot=fbm(vW*17.);
    vec3 wd=mix(vec3(.082,.062,.043),vec3(.165,.134,.098),grain*.6+fine*.4);wd=mix(wd,vec3(.074,.050,.031),smoothstep(.45,.7,big)*.6);wd*=1.-.72*split;
    float pl=fbm(vec3(g*70.,al*13.)),fv=max(.11,fw*48.*1.9),fis=min(1.,.14/fv)*smoothstep(fv,.0,abs(vn(vec3(g*48.,al*11.))-.5));vec3 bk=mix(vec3(.050,.034,.023),vec3(.115,.076,.050),pl)*(1.-.75*fis);
    alb=mix(wd,bk,bark*${D?".55":"1."})*(1.-.7*hole);
    float up=smoothstep(-.25,.85,N.y+.35*(spot-.5)),fuzz=mix(.5,vn(vW*150.)*.6+vn(vW*330.)*.4,k4),film=up*smoothstep(.30,.58,big*.45+spot*.55+.10);
    alb=mix(alb,mix(vec3(.044,.039,.020),vec3(.110,.092,.050),fuzz)*mix(.8,1.15,spot),film*.88);
    float hh=mix(.0022*grain+.0010*fine-.0050*split,.0060*pl-.0085*fis,bark)*${D?".35":"1."}+.0030*fuzz*film*k4;
    N=bump(N,vW,hh,1.);gl=.10*(1.-film);ao=mix(.42,1.,smoothstep(-.9,.35,N.y))*(1.-.55*hole)*mix(.6,1.,under(vW));`});e.add(new Fe(c,g(!1)),new Fe(Xn(v),g(!0)));let d=10,_=30,b=190,x=[],A=[],T=[],R=[],w=pn(),M=pn();for(let D=0;D<=b;D++)for(let O=0;O<=_;O++){let k=D/b*.985+.004,V=(O/_-.5)*3.5,H=.004,j=(Q,K)=>{let N=h(Q),ve=h(Q+.002).sub(h(Q-.002)).normalize(),Y=pn().crossVectors(ve,hf).normalize(),ee=pn().crossVectors(Y,ve),oe=m(Q,(K+2*Sr)%(2*Sr))[0];return N.addScaledVector(ee,As(K)*oe).addScaledVector(Y,qn(K)*oe)},se=j(k,V),Z=pn().crossVectors(w.copy(j(k,V+.05)).sub(se),M.copy(j(k+H,V)).sub(se)).normalize();if(x.push(...se),A.push(...Z),T.push(V*Ht.r,k*4.2),D<b&&O<_){let Q=D*(_+1)+O,K=Q+_+1;R.push(Q,Q+1,K,Q+1,K+1,K)}}let y=new it;y.setAttribute("position",new Ne(x,3)),y.setAttribute("normal",new Ne(A,3)),y.setAttribute("uv",new Ne(T,2)),y.setIndex(R),Tn(y,"sh",1,Array.from({length:d},(D,O)=>(O+1)/d)),e.add(ui(y,qe({a2c:!0,vd:"attribute float sh;",v:`
      float m=smoothstep(.40,.66,fbm(P*3.1)*.45+fbm(P*17.)*.55+.06),ln=mix(.004,.026,m*m)*smoothstep(-.35,.45,N.y);
      vec3 wv=vec3(sin(uTime*.7+P.x*5.+P.z*3.),0.,cos(uTime*.55+P.x*4.));P+=N*ln*sh+(wv*.35+vec3(0.,-.25,0.))*ln*sh*sh;vX=vec4(sh,m,ln,0.);`,f:`float s=vX.x,fw=length(fwidth(vUv))*1.;
      float a1=vn(vec3(vUv*210.,1.)),a2=vn(vec3(vUv*520.,4.)),far1=smoothstep(.002,.006,fw),d=mix(a1*.55+a2*.45,.5+.22*(vn(vec3(vUv*90.,2.))-.5),far1);
      float dens=mix(.20,.92,s)-.26*vX.y+.10;alpha=smoothstep(dens-.10,dens+.10,d)*smoothstep(.02,.35,vX.y)*mix(1.,.5,far1*s);if(alpha<.04)discard;
      alb=mix(vec3(.030,.027,.014),mix(vec3(.082,.075,.030),vec3(.118,.092,.050),fbm(vW*9.)),s)*mix(.75,1.2,d);tr=alb*.5;gl=0.;N=normalize(mix(N,vec3(0.,1.,0.),.35));ao=mix(.45,1.,s)*under(vW);`}),Array.from({length:d},()=>({p:[0,0,0]}))));let C=new zt(1,1,1,3);C.translate(0,.5,0);let L=[],B=[];for(let[D,O,k]of Mr)for(let V=0;V<620*k/.4;V++){let H=i()*6.28,j=jp(i())*.84,se=jp(ka(0,1-j*j));L.push({p:[D+As(H)*j*k,ot(D,O)-.06*k+se*k*.74,O+qn(H)*j*k],r:[a(.8),i()*6.28,a(.8)],s:[.0022,.008+.022*i()**2,1]}),B.push(i(),i())}return Tn(C,"sd",2,B),e.add(ui(C,qe({vd:"attribute vec2 sd;",v:"float h=uv.y;P.x+=h*h*.010*sin(uTime*.8+sd.x*30.+P.x*3.);P.z+=h*h*.008*cos(uTime*.63+sd.y*30.);vX=vec4(sd,h,0.);",f:"alb=mix(vec3(.036,.033,.015),vec3(.090,.076,.036),vX.x)*mix(.5,1.1,vX.z);tr=alb*.6;gl=.0;N=normalize(mix(N,vec3(0.,1.,0.),.6));"}),L)),dn(e,0,1)}var{sin:R2,cos:P2,max:I2}=Math,An=(i,e,t)=>i+(e-i)*t,wi=2.6,L2=[.05,.037,.023],D2=[.098,.075,.049],N2=[.02,.014,.009];function e0(i,e=2048){let t=ci(77),n=[],s=(V,H,j)=>V.map((se,Z)=>An(se,H[Z],j)),r=0,o=1,a=2,h=3,l=(V,H,j,se,Z,Q,K,N,ve,Y=0)=>{let ee=I2(j,se)*1.1,oe=t();for(let we of[-wi,0,wi])for(let ye of[-wi,0,wi]){let xe=V+we,Ve=H+ye;xe>-ee&&Ve>-ee&&xe<wi+ee&&Ve<wi+ee&&n.push(xe,Ve,j,se,Z,Q+Y*.1,K,N,...ve,oe)}},u=()=>t()*wi,f=()=>t()*6.2832,m=(V,H,j,se)=>{for(let Z=0;Z<V;Z++){let Q=An(H,j,t()),K=t()<.5;l(u(),u(),Q,Q*An(.5,1,t()),f(),r,se*An(.4,1,t()),K?.55:.28,K?D2:N2)}},c=()=>s(s([.018,.012,.008],[.15,.088,.042],t()**1.7),[.19,.152,.1],t()<.14?t():0),v=(V,H,j,se,Z)=>{for(let Q=0;Q<V;Q++){let K=An(H,j,t()**2.2);l(u(),u(),K,K*An(.45,.95,t()),f(),o,An(se,Z,t()),An(.42,.64,t()),c())}},p=(V,H)=>{for(let j=0;j<V;j++){let se=An(.024,.056,t()),Z=se*An(.7,1.05,t()),Q=u(),K=u(),N=f(),ve=[0,0,1,2,3][t()*5|0],Y=An(.45,1,t())*(1-.45*H),ee=s(c(),t()<.4?[.03,.02,.013]:[.205,.122,.058],t()*.75);l(Q+.0022,K+.0026,se,Z,N,a,.55*Y,.36,[.01,.007,.004],ve),l(Q,K,se,Z,N,a,Y,An(.55,.75,t()),ee,ve)}};m(280,.06,.32,.5),v(9e3,.0014,.01,.3,.85),p(240,1),m(320,.03,.14,.55),v(4500,.0014,.008,.35,.9);for(let V=0;V<560;V++){let H=t()<.3?5:1,j=An(.025,.052,t()),se=u(),Z=u(),Q=f(),K=s([.05,.027,.014],[.215,.12,.05],t()),N=An(.4,1,t());for(let ve=0;ve<H;ve++){let Y=Q+(ve?(t()-.5)*.5:0);l(se+P2(Y)*j,Z+R2(Y)*j,j,.0042,Y,h,N,.7,K)}}p(130,0),m(220,.012,.06,.45);for(let V=0;V<44;V++){let H=An(.025,.11,t()**1.6),j=f(),se=u(),Z=u(),Q=An(.008,.021,t());l(se+.003,Z+.0035,H,Q*1.3,j,h,.6,.3,[.009,.006,.004],1),l(se,Z,H,Q,j,h,.95,.92,s([.024,.016,.01],[.105,.078,.05],t()),1)}v(4200,.001,.005,.35,.9);let g=new _s,d=new Float32Array(n),_=d.length/12,b=new Ea(d,12);g.setAttribute("position",new Ne([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),g.setIndex([0,1,2,0,2,3]),g.instanceCount=_;for(let[V,H]of[["a",0],["b",4],["c",8]])g.setAttribute(V,new ua(b,4,H));let x="float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}",A=new lt({uniforms:{rel:{value:0}},depthTest:!1,depthWrite:!1,side:Et,transparent:!0,blending:Qi,blendSrc:eo,blendDst:Yi,vertexShader:`attribute vec4 a,b,c;varying vec2 p;varying vec4 B,C;varying vec2 S;void main(){p=position.xy;B=b;C=c;S=a.zw;vec2 q=p*a.zw,o=vec2(cos(b.x),sin(b.x));gl_Position=vec4((a.xy+vec2(q.x*o.x-q.y*o.y,q.x*o.y+q.y*o.x))/${wi.toFixed(1)}*2.-1.,0.,1.);}`,fragmentShader:x+`varying vec2 p;varying vec4 B,C;varying vec2 S;uniform float rel;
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
        gl_FragColor=vec4(rel>.5?vec3(h):sqrt(col),al*B.z);}`}),T=new bn,R=new Fe(g,A),w=new wn(-1,1,1,-1,0,1);R.frustumCulled=!1,T.add(R);let M=()=>new Dt(e,e,{depthBuffer:!1}),y=M(),C=M(),L=new dt,B=i.getClearAlpha();i.getClearColor(L),i.setClearColor(new dt(...L2.map(Math.sqrt)),1),i.setRenderTarget(y),i.clear(),i.render(T,w),A.uniforms.rel.value=1,i.setClearColor(new dt(.4,.4,.4),1),i.setRenderTarget(C),i.clear(),i.render(T,w);let D=new Dt(e,e,{depthBuffer:!1,generateMipmaps:!0,minFilter:Gt,magFilter:Rt,wrapS:Bn,wrapT:Bn,anisotropy:12}),O=new Fe(new zt(2,2),new lt({uniforms:{A:{value:y.texture},B:{value:C.texture}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:x+"varying vec2 u;uniform sampler2D A,B;void main(){vec2 g=floor(gl_FragCoord.xy);float n=h2(g),k=h2(g+71.);gl_FragColor=vec4(texture2D(A,u).rgb*(.86+.28*n),texture2D(B,u).r+.05*(k-.5));}"})),k=new bn;return O.frustumCulled=!1,k.add(O),i.setRenderTarget(D),i.render(k,w),i.setRenderTarget(null),i.setClearColor(L,B),y.dispose(),C.dispose(),g.dispose(),A.dispose(),D.texture}var{sin:bt,cos:en,PI:mn,hypot:ss,max:t0,min:uf,exp:sh,atan2:ih,sqrt:ff,abs:F2,floor:u3}=Math,Jt=(i,e,t)=>i+(e-i)*t,U2=Nn.smoothstep;function z2(i){let e=new zt(20,15,260,220);e.rotateX(-mn/2),e.translate(0,0,-5.4);let t=e.attributes.position,n=new Float32Array(t.count),s=new X,r=Ht.b.clone().sub(Ht.a),o=r.lengthSq();for(let h=0;h<t.count;h++){let l=t.getX(h),u=t.getZ(h),f=ot(l,u);t.setY(h,f),s.set(l,f,u).sub(Ht.a);let m=Nn.clamp(s.dot(r)/o,0,1),c=s.addScaledVector(r,-m).length(),v=1-.72*sh(-(((c-.06)/.19)**2));for(let[p,g,d]of Mr)v*=1-.7*sh(-((t0(0,ss(l-p,u-g)-d*.82)/(.3*d))**2));n[h]=v}e.setAttribute("ao",new Ut(n,1)),e.computeVertexNormals();let a=new Fe(e,qe({uniforms:{tLit:{value:e0(i)}},vd:"attribute float ao;",v:"vX.x=ao;",fd:Ct+"uniform sampler2D tLit;",f:`
      vec2 q=vW.xz;float dist=length(cameraPosition-vW);
      float big=texture2D(tNoise,q*.21).r,mid=texture2D(tNoise,q*.83).g,small=texture2D(tNoise,q*3.1).b;
      // Two copies of the painted bottom, turned against each other, so that no pattern repeats.
      vec2 a=q/${wi.toFixed(1)},b=vec2(q.x*.819-q.y*.574,q.x*.574+q.y*.819)/${wi.toFixed(1)}*1.13+.37;
      float mx=smoothstep(.44,.56,big*.7+small*.3);vec4 la=texture2D(tLit,a),lb=texture2D(tLit,b),l=mix(la,lb,mx);
      float e=.0016+.0009*dist;vec2 A=vec2(e,0.)/${wi.toFixed(1)},B=A.yx;
      float hx=mix(texture2D(tLit,a+A).a,texture2D(tLit,b+vec2(A.x*.819,A.x*.574)*1.13).a,mx),hz=mix(texture2D(tLit,a+B).a,texture2D(tLit,b+vec2(-A.x*.574,A.x*.819)*1.13).a,mx);
      vec3 mud=l.rgb*l.rgb*mix(.72,1.22,smoothstep(.32,.68,mid*.55+big*.45));
      mud=mix(mud,vec3(.040,.041,.017)*(.6+l.a),smoothstep(.54,.72,big*.6+small*.4)*.45); // thin green film
      float rough=.0042;
      if(uNest.z>.01){vec2 o=q-uNest.xy;float rr=length(o)+.035*(mid-.5)+.02*(small-.5),in1=smoothstep(.31,.24,rr)*uNest.z,rim=smoothstep(.06,.0,abs(rr-.33))*uNest.z;
        float peb=texture2D(tNoise,q*7.3).r,gr=fbm(vec3(q*58.,3.));vec3 sand=mix(vec3(.105,.082,.050),vec3(.215,.175,.112),smoothstep(.35,.65,peb*.5+gr*.5));sand=mix(sand,vec3(.055,.043,.028),smoothstep(.56,.68,gr)*.75);
        vec2 eg=q*230.;float egg=smoothstep(.36,.20,length(fract(eg)-.5))*step(hash(floor(eg)+2.),.62*smoothstep(.17,.04,rr));sand=mix(sand,vec3(.36,.28,.12),egg*.7);
        mud=mix(mud,sand,in1);mud*=1.-.25*rim;rough*=1.-.7*in1;N=bump(N,vW,.018*gr*in1,.5);}
      N=normalize(N+vec3(l.a-hx,0.,l.a-hz)*rough/e*exp(-dist*.10));
      alb=mud;gl=.02;ao=vX.x*under(vW)*mix(.62,1.08,smoothstep(.22,.62,l.a));`}));return dn(a,0,1)}function n0(i){let e=new qs,t=[];if(i===0)for(let h=0;h<=28;h++){let l=h/28,u=(.17+.1*bt(l*mn*9+1))*bt(mn*l**.8)+.008;t.push([u,l-.5])}else if(i===2)for(let h=0;h<=20;h++){let l=h/20,u=.3*bt(mn*l**.62)*(1-.25*l)+.012*(h%2);t.push([u,l*.9-.45])}if(i===1){let h=[[0,.55],[.1,.25],[.18,.28],[.17,.17],[.5,.28],[.38,.1],[.42,.02],[.22,-.06],[.36,-.24],[.12,-.22],[.02,-.26]];h.forEach(([l,u],f)=>f?e.lineTo(l,u):e.moveTo(l,u)),e.lineTo(.012,-.5),[...h].reverse().forEach(([l,u])=>e.lineTo(-l,u))}else e.moveTo(t[0][0],t[0][1]),t.forEach(([h,l])=>e.lineTo(h,l)),e.lineTo(.008,.64),[...t].reverse().forEach(([h,l])=>e.lineTo(-h,l));let n=new hr(e);n.rotateX(-mn/2);let s=n.toNonIndexed(),r=[],o=s.attributes.position.array;for(let h=0;h<o.length;h+=9){let l=[0,3,6].map(f=>[o[h+f],0,o[h+f+2]]),u=[0,1,2].map(f=>l[f].map((m,c)=>(m+l[(f+1)%3][c])/2));for(let f of[[l[0],u[0],u[2]],[u[0],l[1],u[1]],[u[2],u[1],l[2]],[u[0],u[1],u[2]]])f.forEach(m=>r.push(...m))}for(let h=0;h<r.length;h+=3)r[h+1]=.5*r[h]**2+.22*r[h+2]**2+.03*bt(r[h+2]*14+i);let a=new it;return a.setAttribute("position",new Ut(new Float32Array(r),3)),a.setAttribute("uv",new Ut(new Float32Array(r.length/3*2),2)),a.computeVertexNormals(),a}function k2(i){let e=new at,t=qe({fd:Ct,vd:"attribute vec3 tint;attribute float ls;varying vec3 vT;",v:"vT=tint;if(ls>uLitter||uNest.z>.5&&distance(M[3].xz,uNest.xy)<.33)P=M[3].xyz;float fresh=smoothstep(.35,.9,uLitter)*step(.30,ls);vT=mix(vT,vT.x*mix(vec3(1.25,.50,.10),vec3(1.35,.95,.14),fract(ls*17.)),fresh*.75);",f:`
    float vein=smoothstep(.02,.0,abs(vL.x))+.55*smoothstep(.12,.0,abs(fract((abs(vL.x)*.8+vL.z)*8.)-.5)*.9);
    float rot=fbm(vec3(vL.xz*9.,vT.x*40.));
    alb=vT*mix(.55,1.2,rot);alb=mix(alb,vec3(.10,.075,.04),smoothstep(.45,.75,texture2D(tNoise,vW.xz*2.3).g)*.55);alb*=1.-.25*vein;
    tr=alb*.25;gl=.08;ao=under(vW)*mix(.55,1.,smoothstep(-.02,.07,vL.y));`});t.fragmentShader=t.fragmentShader.replace(Ct,"varying vec3 vT;"+Ct);for(let n=0;n<3;n++){let s=[],r=[],o=[];for(let h=0;h<230;h++){o.push(h<95?0:(h-95)/135*.78+.21);let l=-.9-5*i()**1.3,u=(i()-.5)*(3-l*1.6),f=ot(u,l),m=.075+.06*i(),c=.05,v=(ot(u+c,l)-ot(u-c,l))/(2*c),p=(ot(u,l+c)-ot(u,l-c))/(2*c),g=i()*6.28;s.push({p:[u,f+.003+.006*i(),l],s:m,r:[p*.8*en(g)+(i()-.5)*.5,g,(i()-.5)*.5]});let d=i(),_=.45+.6*i();r.push(Jt(.13,.21,d)*_,Jt(.075,.112,d)*_,Jt(.034,.042,d)*_)}let a=n0(n);Tn(a,"tint",3,r),Tn(a,"ls",1,o),e.add(ui(a,t,s))}return e}function O2(i){let e=Mr.map(([t,n,s,r],o)=>{let a=new Sa(1,22),h=a.attributes.position,l=new Map,u=[],f=[];for(let c=0;c<h.count;c++){let v=new X().fromBufferAttribute(h,c),p=v.toArray().map(g=>g.toFixed(4)).join();if(!l.has(p)){l.set(p,u.length/3);let g=(_,b)=>bi(v.x*_+b+v.z*_*.7,v.y*_+b*1.7-v.z*_*.6)-.5,d=1+.42*g(1.3,o*7+3)+.16*g(3.1,o+11)+.05*g(8,5);u.push(t+v.x*d*s,ot(t,n)-.08*s+v.y*d*s*r,n+v.z*d*s*.9)}f.push(l.get(p))}let m=new it;return m.setAttribute("position",new Ne(u,3)),m.setAttribute("uv",new Ne(u.length/3*2,2)),m.setIndex(f),m.computeVertexNormals(),m});return dn(new Fe(Xn(e),qe({bulk:!0,fd:Ct,f:`
    float g=fbm(vW*70.),b=fbm(vW*7.),s=fbm(vW*24.);
    alb=mix(vec3(.070,.064,.054),vec3(.165,.150,.128),smoothstep(.3,.7,g));
    float silt=smoothstep(-.05,.7,N.y+.35*(b-.5));
    alb=mix(alb,mix(vec3(.050,.042,.020),vec3(.108,.086,.048),s),silt*.92);
    N=bump(N,vW,.020*s+.006*g,.8);gl=.04;ao=mix(.38,1.,smoothstep(-.55,.45,N.y))*mix(.6,1.,s*1.4)*under(vW);`})),0,1)}function B2(i){let n=[],s=[],r=[],o=i?.4:.1;for(let h=0;h<=9;h++)for(let l=0;l<=72;l++){let u=l/72,f=o+u*(2*mn-2*o),m=h/9,c=m*(i?1+.13*en(f-mn)+.1*sh(-((((u<.5?u:1-u)-.06)/.07)**2)):1+.05*sh(-(((u<.5?u:1-u)/.03)**2))),v=en(f)*c*(i?1.12:1),p=bt(f)*c*(i?.88:1);if(n.push(v,.012*m*m*bt(f*5+i)+.02*m**6,p),s.push(f,m),h<9&&l<72){let g=h*73+l,d=g+72+1;r.push(g,g+1,d,g+1,d+1,d)}}let a=new it;return a.setAttribute("position",new Ne(n,3)),a.setAttribute("uv",new Ne(s,2)),a.setIndex(r),a.computeVertexNormals(),a}function V2(){let i=[],e=[],t=[],n=[],s=(o,a,h,l,u)=>{let f=i.length/3,m=9;for(let c=0;c<=m;c++)for(let v of[-1,-.5,0,.5,1]){let p=c/m,g=h*bt(mn*(.05+.95*p)**.72)**.8,d=.003+a*p;i.push(d*en(o)-v*g*bt(o),l+.0012*(1-v*v)*-1+.001*p,d*bt(o)+v*g*en(o)),e.push(v,p),t.push(u,o)}for(let c=0;c<m;c++)for(let v=0;v<4;v++){let p=f+c*5+v;n.push(p,p+1,p+5,p+1,p+6,p+5)}};for(let o=0;o<8;o++)s((o+.5)*mn/4,.041,.0092,-.003,2);for(let o=0;o<8;o++)s(o*mn/4+.1,.052,.01,-.0045,1);for(let o=0;o<4;o++)s(o*mn/2+.45,.05,.012,-.0062,0);let r=new it;return r.setAttribute("position",new Ne(i,3)),r.setAttribute("uv",new Ne(e,2)),r.setAttribute("ext",new Ne(t,2)),r.setIndex(n),r.computeVertexNormals(),r}var So=[],df=[];function G2(i){let e=new at,t=[[-2.15,-2.35,1.35,1.25,44],[-3.7,-4.6,1.6,1.6,24],[2.95,-3.9,1.3,1.3,26],[.3,.75,2.3,.85,26],[-.75,-5.9,1.3,.8,12],[1.55,-1.15,.5,.45,4],.../line|days/.test(document.documentElement.dataset.idea)||/idea=(line|days)/.test(location.search)?[[-.62,-1.12,.46,.26,6],[.62,-1.75,.42,.3,5]]:[]],n=[];for(let[u,f,m,c,v]of t){let p=Array.from({length:Math.ceil(v/6)},()=>{let g=i()*6.28,d=ff(i())*.85;return[u+en(g)*d*m,f+bt(g)*d*c,.8+.4*i()]});n.push(...p);for(let g=0,d=0;g<v&&d<900;d++){let _=i()*6.28,b=ff(i()),x=u+en(_)*b*m,A=f+bt(_)*b*c,T=.068+.068*i();if(So.some(w=>ss(w.x-x,w.z-A)<(w.R+T)*.82)||ss(x,A+2.5)<.75)continue;let R=p.reduce((w,M)=>ss(M[0]-x,M[1]-A)*M[2]<ss(w[0]-x,w[1]-A)*w[2]?M:w);So.push({x,z:A,R:T,yaw:i()*6.28,kind:i()<.3?1:0,s:i(),young:i()<.12,bx:R[0]+(i()-.5)*.12,bz:R[1]+(i()-.5)*.12}),g++}}let s=qe({fd:"",vd:_i+"attribute vec4 sd;",v:`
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
        if(vX.w>.5)alb=vec3(.085,.038,.022);alb=mix(alb,vec3(.26,.17,.05),old);alb=mix(alb,mix(vec3(.21,.145,.030),vec3(.115,.055,.024),vX.y)*(.7+.6*net),aut*.88);alb=mix(alb,vec3(.18,.06,.03),spr*.8);tr=vec3(0.);gl=mix(.55,.16,max(aut,old));ao=1.;}`});for(let u of[0,1]){let f=So.filter(c=>c.kind===u),m=B2(u);Tn(m,"sd",4,f.flatMap(c=>[c.s,c.s*7.13%1,u,c.young?1:0])),e.add(ui(m,s,f.map(c=>({p:[c.x,0,c.z],r:[0,c.yaw,0],s:c.R})),[0,2]))}let r=[[-.95,-2.05],[-2.25,-2.95],[2.35,-3.15],[-1.7,-1.8],[-3.2,-4.3],[-.5,-5.4],...t.length>6?[[-.4,-1],[.6,-1.7],[-1.35,-1.75]]:[]].map(([u,f],m)=>{for(let c=0;;c++){let v=u+en(c*2.4)*.011*c,p=f+bt(c*2.4)*.011*c;if(c>300||So.every(g=>ss(g.x-v,g.z-p)>g.R+.05)){let g=n.reduce((d,_)=>ss(_[0]-v,_[1]-p)<ss(d[0]-v,d[1]-p)?_:d);return{x:v,z:p,R:.85+.25*i(),yaw:i()*6.28,kind:0,s:.9+.02*m%.08,bx:g[0],bz:g[1]}}}});df.push(...r),e.add(ui(V2(),qe({vd:_i+"uniform float uBloom;attribute vec2 ext;",v:`
      float gs=smoothstep(0.,.16,uPads*1.16-.93),cl=mix(.26,1.,uBloom)*gs;vec2 c=M[3].xz;vec3 w=wave(c,uTime),o=vec3(M[3].x,w.x,M[3].z);c=vec2(.012*sin(uTime*.31+M[3].x*4.),.012*cos(uTime*.27+M[3].z*4.));o.xz+=c;
      P=o+(P-vec3(M[3].x,0.,M[3].z))*vec3(cl,1.,cl);if(gs<.01)P=vec3(0.,9.,0.);vX=vec4(ext,uBloom,0.);`,f:`if(uMir==2.){gl_FragColor=vec4(.8);return;}
      float line=abs(fract(vUv.x*4.+.5)-.5),vein=smoothstep(.16,.02,line)*.5,t=vUv.y;
      if(vX.x<.5){alb=mix(vec3(.052,.066,.022),vec3(.090,.045,.024),smoothstep(.55,1.,abs(vUv.x)));tr=mix(vec3(.090,.115,.022),vec3(.12,.060,.020),smoothstep(.5,1.,abs(vUv.x)))*(1.-.4*vein);}
      else{alb=vec3(.42,.42,.37)*(1.-.12*vein);tr=vec3(.56,.57,.47)*mix(.62,1.,t)*(1.-.18*vein)*mix(.8,1.,step(1.5,vX.x));}
      gl=.2;ao=.95;N=vec3(N.x,-abs(N.y),N.z);`}),r.map(u=>({p:[u.x,0,u.z],r:[0,u.yaw,0],s:u.R})),[0,2]));let o=new lr(1,1,1,7,26,!0);o.translate(0,.5,0);let a=[],h=[],l=[];for(let u of[...So,...r])a.push(u.bx,ot(u.bx,u.bz)-.02,u.bz),h.push(u.x,-.004,u.z),l.push(u.s,.0021+.0013*u.s+u.kind*.0012,u.s*3.7%1,u.kind);return Tn(o,"sa",3,a),Tn(o,"sb",3,h),Tn(o,"sd",4,l),e.add(ui(o,qe({vd:"attribute vec3 sa,sb;attribute vec4 sd;uniform float uPx;varying float vA;",fd:"varying float vA;",v:`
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
      alb=mix(alb,vec3(.070,.056,.032),smoothstep(.38,.66,gg)*smoothstep(1.,.15,vX.y));tr=alb*.35;gl=.22;cov=vA;`}),[...So,...r].map(()=>({p:[0,0,0]})))),e}function H2(i,e,t){let n=[],s=[],r=[],o=[],a=[],h=new X(0,1,0),l=(m=1)=>(i()-.5)*2*m,u=(m,c)=>{let{n:v,L:p,W:g,id:d}=c,_=m.clone(),b=n.length/3,x=c.across||[-1,0,1],A=i(),T=c.hd;for(let R=0;R<=v;R++){let w=R/v,M=c.el-c.arch*w**(c.pow||1.3),y=new X(en(T),0,bt(T)),C=y.clone().multiplyScalar(en(M)).addScaledVector(h,bt(M)),L=new X(-bt(T),0,en(T)),B=(c.twist||0)*w,D=C.clone().cross(L).negate();L.multiplyScalar(en(B)).addScaledVector(D,bt(B)),D.crossVectors(L,C);let O=g*c.shape(w);for(let k of x){let V=L.clone().multiplyScalar(k*O).addScaledVector(D,F2(k)*O*(c.fold||0)+(c.wavy||0)*g*k*k*bt(w*p*190+k*2+A*9));n.push(_.x+V.x,_.y+V.y,_.z+V.z),o.push(V.x,V.y,V.z,O),s.push(k,w),r.push(c.y,d,c.age,A)}if(_.addScaledVector(C,p/v),T+=(c.curl||0)/v,R<v)for(let k=0;k<x.length-1;k++){let V=b+R*x.length+k,H=V+x.length;a.push(V,H,V+1,V+1,H,H+1)}}};if(t===0){let m=i()*9,c=p=>new X(.05*e*bt(p/e*3+m)-.05*e*bt(m),p,.05*e*en(p/e*2.6+m)-.05*e*en(m)),v=i()*6.28;for(let p=.09*e+.03;p<e;p+=Jt(.05,.026,p/e)*Jt(.8,1.25,i())){v+=mn+l(.75);let g=p/e,d=U2(g,.86,1),_=(.055+.08*bt(mn*uf(1,.12+.86*g))**.8)*Jt(.8,1.15,i())*(1-.35*d);u(c(p),{hd:v,el:Jt(.55,1.25,d)+l(.25),arch:Jt(1.7,.8,d)*Jt(.7,1.25,i()),pow:1.2,L:_,W:_*Jt(.135,.19,i()),n:11,id:0,y:g,age:Nn.clamp(1-g*1.25+l(.3),0,1),across:[-1,-.55,0,.55,1],fold:Jt(.25,.8,i()),wavy:.13,curl:l(.5),twist:l(.5),shape:b=>b<.07?.1:bt(mn*((b-.07)/.93)**.82)**.78+.02})}for(let p=0;p<20;p++)for(let g of[0,mn/2]){let d=c(e*p/20),_=c(e*(p+1)/20).sub(d);if(u(d,{hd:ih(_.z,_.x),el:ih(_.y,ss(_.x,_.z)),arch:0,twist:0,L:_.length(),W:Jt(.0021,.0012,p/20),n:1,id:2,y:p/20,age:.5,shape:()=>1}),g)break}}else if(t===1)for(let m=0;m<11;m++){let c=i()*6.28,v=e*Jt(.38,1.05,i());u(new X(.014*en(c),0,.014*bt(c)),{hd:c+l(.5),el:1.5-.35*i(),arch:Jt(.15,2,i()**1.6),pow:1.9,L:v,W:Jt(.0021,.0036,i()),n:18,id:1,y:.5,age:i()**2,fold:.12,twist:l(1.6),curl:l(1.1),shape:p=>(1-p**6*.9)*(.75+.25*uf(1,p*8))})}else if(t===3)for(let m=0;m<15;m++){let c=m/15*6.28+l(.2),v=e*Jt(.6,1.1,i());u(new X(.004*en(c),0,.004*bt(c)),{hd:c,el:Jt(.5,1.25,i()),arch:Jt(.5,1.3,i()),L:v,W:.0026,n:7,id:1,y:.5,age:.25+.6*i(),fold:.3,shape:p=>1-p**1.6*.95})}else{let m=c=>new X(e*(c-.5),.05*bt(c*5),.07*bt(c*6.5));for(let c=0;c<84;c++){let v=c/84,p=m(v),g=(.02*bt(mn*uf(1,.1+v*.9))**.5+.004)*Jt(.8,1.2,i());for(let d=0;d<4;d++){let _=mn/2*(d%2?1:-1)+l(.9),b=l(1.4),x={across:[-1,1],hd:_,el:b,arch:.5*i(),L:g,W:32e-5,n:2,id:3,y:v,age:i(),curl:l(.8),shape:T=>1-.6*T};u(p,x);let A=p.clone().add(new X(en(_)*en(b),bt(b),bt(_)*en(b)).multiplyScalar(g*.45));u(A,{...x,hd:_+.7,L:g*.6,n:1}),u(A,{...x,el:b+.7,L:g*.55,n:1}),i()<.3&&u(A,{hd:i()*6.28,el:-1.2,arch:0,L:.0026,W:.001,n:3,id:4,y:v,age:i(),shape:T=>bt(mn*(.1+.85*T))})}}for(let c=0;c<28;c++){let v=m(c/28),p=m((c+1)/28).sub(v);u(v,{hd:ih(p.z,p.x),el:ih(p.y,ss(p.x,p.z)),arch:0,L:p.length(),W:.001,n:1,id:2,y:c/28,age:.3,shape:()=>1})}}let f=new it;return f.setAttribute("position",new Ne(n,3)),f.setAttribute("uv",new Ne(s,2)),f.setAttribute("ext",new Ne(r,4)),f.setAttribute("off",new Ne(o,4)),f.setIndex(a),f.computeVertexNormals(),f}function W2(i){let e=new at,[t,n]=[!1,!0].map(o=>qe({transparent:o,depthWrite:!o,vd:"attribute vec4 ext,sd;attribute vec4 off;uniform float uPx;varying vec2 vA;",v:`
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
      ${o?"alpha=min(1.,vA.x*(kd>2.5&&kd<3.5?mix(3.4,1.25,t)*mix(.55,1.15,vX.y)*mix(.6,1.3,fract(sd*7.)):1.5));if(kd<2.5)alb*=.55;":"cov=vA.x;ao=mix(.55,1.,smoothstep(0.,.35,vX.y))*mix(.8,1.,.5+.5*up);"}`})),s=(o,a,h,l=1)=>{for(let u=0;u<l;u++){let f=h.filter((c,v)=>v%l===u);if(!f.length)continue;let m=H2(i,a*Jt(.9,1.1,i()),o);Tn(m,"sd",4,f.flatMap(()=>[i(),i(),o===3?2:i(),o===2?1:0])),e.add(ui(m,o===2?n:t,f))}},r=(o,a,h,l,u=0)=>Array.from({length:l},()=>{let f=i()*6.28,m=ff(i())*h,c=o+en(f)*m,v=a+bt(f)*m;return{p:[c,ot(c,v)-.01+u,v],r:[0,i()*6.28,0],s:.75+.45*i()}});s(0,1.15,[...r(-1.75,-2.25,.46,8),...r(2.5,-4.1,.7,6)],4),s(0,.8,[...r(-1.3,-1.85,.26,4),...r(-2.7,-2.9,.6,9),...r(1.9,-3.7,.5,6),...r(-.2,-5.6,.9,7)],4),s(0,.5,[...r(1.62,-1.52,.16,3),...r(-1,-2.6,.3,5)],2),s(1,.75,[...r(.35,-3,.5,12),...r(-1.05,-3.3,.5,11),...r(1.55,-2.6,.35,9)],4),s(1,.42,[...r(-.55,-1.85,.3,7),...r(.75,-1.7,.22,5),...r(.1,-2.4,.4,7)],3),s(2,.42,[{p:[-1.12,-.16,-2.3],r:[0,.5,.06]},{p:[-1.85,-.12,-2.75],r:[.1,1.6,-.05]},{p:[2.05,-.2,-2.9],r:[0,-.4,-.1],s:1.1},{p:[-.62,-.1,-2.75],r:[0,.9,.04]},{p:[-2.6,-.24,-3.3],r:[0,.2,.1],s:1.2}],2);{let o=[];for(let a=0;a<64;a++){let h=X2(i)*1.7,l=-1.2-1.9*i();o.push({p:[h,ot(h,l)-.003,l],r:[0,i()*6,0],s:Jt(.7,1.25,i())})}s(3,.058,o,3)}return e}var X2=i=>(i()-.5)*2;function q2(i){let e=new Ki(1,28,18),t=e.attributes.position;for(let s=0;s<t.count;s++){let r=t.getX(s),o=t.getY(s),a=t.getZ(s);t.setXYZ(s,r*.05*(1+.16*o),o*.028+.006*r,a*.0165*(1-.25*r)*(1-.35*t0(0,o)))}e.computeVertexNormals();let n=[[-.38,-1.62],[-.28,-1.75],[.52,-2.05],[.18,-1.98],[-.78,-2.2],[.95,-2.35],[-.1,-2.7],[.42,-2.62]].map(([s,r])=>({p:[s,ot(s,r)+.012,r],r:[(i()-.5)*.4,i()*6.28,.75+.3*i()],s:.8+.4*i()}));return dn(ui(e,qe({bulk:!0,fd:Ct,f:"float d=length(vL.xy*vec2(1.,1.8)-vec2(-.028,.012));float ring=sin(d*980.+5.*fbm(vL*70.)),band=fbm(vec3(d*90.,2.,1.));alb=mix(vec3(.020,.016,.010),vec3(.050,.036,.018),band)*(1.+.10*ring);alb=mix(alb,vec3(.078,.060,.036),smoothstep(.42,.72,fbm(vW*46.)+.25*N.y)*.8);N=bump(N,vW,.00022*ring,1.);gl=.25;ao=mix(.45,1.,smoothstep(-.02,.02,vL.y+vL.x*.5));"}),n),0,1)}function Y2(i){let e=new at,t=qe({solid:!1,vd:_i+"attribute vec4 sd;varying vec3 vT;",v:`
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
      alb=vT*.30*mix(.6,1.1,sp);tr=vT*(1.-.5*vein)*mix(.55,1.1,sp);tr=mix(tr,vec3(.10,.05,.015),smoothstep(.60,.72,sp)*.8);gl=.2;`});t.fragmentShader=t.fragmentShader.replace("void main(){","varying vec3 vT;void main(){");for(let n=0;n<3;n++){let s=[],r=[];for(let h=0;h<40;h++){let l=h>33;s.push({p:l?[(i()-.5)*2.6,0,-1.2-1.6*i()]:[(i()-.5)*14,0,.4-6.4*i()],r:[0,i()*6.28,0],s:.07+.055*i()}),r.push(l?.3+.1*i():i()*.98+.01,i(),i(),l?1:0)}let o=n0(n);Tn(o,"sd",4,r);let a=ui(o,t,s,[0,1,2]);a.frustumCulled=!1,e.add(a)}return e}function i0(i){let e=ci(20260724),t=new at;return t.add(z2(i),k2(e),Qp(e),O2(e),G2(e),W2(e),q2(e),Y2(e)),t}var pf=new wn(-1,1,1,-1,0,1),s0=new it;s0.setAttribute("position",new Ne([-1,-1,0,3,-1,0,-1,3,0],3));var rh=(i,e)=>{let t=new bn,n=new Fe(s0,new lt({uniforms:i,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;
`+e}));return n.frustumCulled=!1,t.add(n),t.mat=n.material,t},Tr=(i={})=>new Dt(4,4,{type:Dn,depthBuffer:!1,minFilter:Rt,magFilter:Rt,...i}),oh=class{constructor(e,t){this.gl=e,this.cam=t,this.main=Tr({depthBuffer:!0,samples:4,generateMipmaps:!0,minFilter:Gt}),this.main.depthTexture=new ar(4,4,es),this.ray=Tr(),this.ray2=Tr(),this.q=Tr(),this.q2=Tr(),this.e=Tr(),this.e2=Tr();let n=t.near.toFixed(3),s=t.far.toFixed(1),r=`float lin(float d){float z=d*2.-1.;return 2.*${n}*${s}/(${s}+${n}-z*(${s}-${n}));}`;this.shafts=rh({...Te,tD:{value:this.main.depthTexture},uInv:{value:new pt},uF:{value:0}},St+r+`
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
      }`),this.blur=rh({t:{value:null},s:{value:new De},k:{value:0}},`uniform sampler2D t;uniform vec2 s;uniform float k;
      void main(){vec4 c=vec4(0.);float w=0.,d0=texture2D(t,u).a;for(int i=-5;i<=5;i++){float f=float(i);vec4 x=texture2D(t,u+s*f);float g=exp(-f*f*.09)*mix(1.,exp(-abs(x.a-d0)*1.6),k);c+=x*g;w+=g;}gl_FragColor=vec4(c.rgb/w,k>.5?d0:1.);}`),this.copy=rh({t:{value:this.main.texture},l:{value:2}},"uniform sampler2D t;uniform float l;void main(){gl_FragColor=vec4(min(textureLod(t,u,l).rgb,vec3(14.)),1.);}"),this.final=rh({t:{value:this.main.texture},tD:{value:this.main.depthTexture},tR:{value:this.ray.texture},tQ:{value:this.q.texture},tE:{value:this.e.texture},px:{value:new De},exposure:{value:1},time:Te.uTime,near:{value:1},night:{value:0}},r+`
      uniform sampler2D t,tD,tR,tQ,tE;uniform vec2 px;uniform float exposure,time,near,night;
      vec3 curve(vec3 x){x*=.72;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
      void main(){
        float d=lin(texture2D(tD,u).r);
        // Water softens distant things. Close to the lens the focus falls off.
        float soft=smoothstep(2.0,6.,d)*2.6+smoothstep(.62,.22,d)*7.*near;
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
        float l=dot(c,vec3(.3,.6,.1));c=max(mix(vec3(l),c,mix(mix(.80,.92,smoothstep(.0,.45,l)),.55,night)),0.);
        c=curve(c);
        c=mix(c,c*c*(3.-2.*c),.58);
        c=pow(c,vec3(1./2.2));
        float g=fract(sin(dot(gl_FragCoord.xy+fract(time)*61.,vec2(12.9898,78.233)))*43758.5453);
        c+=(g-.5)*.020*(1.-.5*min(l,1.));
        gl_FragColor=vec4(c,1.);
      }`),this.f=0}size(e,t){this.w=e,this.h=t,this.main.setSize(e,t);let n=(s,r,o)=>{for(let a of[s,r])a.setSize(Math.max(2,Math.ceil(e/o)),Math.max(2,Math.ceil(t/o)))};n(this.ray,this.ray2,3),n(this.q,this.q2,4),n(this.e,this.e2,16),this.final.mat.uniforms.px.value.set(1/e*t/900,1/t*t/900)}go(e,t){this.gl.setRenderTarget(t),this.gl.render(e,pf)}soften(e,t,n,s=1){let r=this.blur.mat.uniforms;r.k.value=n,r.t.value=e.texture,r.s.value.set(s/e.width,0),this.go(this.blur,t),r.t.value=t.texture,r.s.value.set(0,s/e.height),this.go(this.blur,e)}finish(e=null){let t=this.cam,n=this.shafts.mat.uniforms;n.uInv.value.multiplyMatrices(t.matrixWorld,t.projectionMatrixInverse),n.uF.value=this.f++%8,pf.position.copy(t.position),pf.updateMatrixWorld(),this.go(this.shafts,this.ray),this.soften(this.ray,this.ray2,1),this.copy.mat.uniforms.t.value=this.main.texture,this.copy.mat.uniforms.l.value=2,this.go(this.copy,this.q),this.soften(this.q,this.q2,0),this.copy.mat.uniforms.t.value=this.q.texture,this.copy.mat.uniforms.l.value=0,this.go(this.copy,this.e),this.soften(this.e,this.e2,0,1.2),this.go(this.final,e)}};function r0(i=6500){let e=new _s;e.setAttribute("position",new Ne([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);let t=3,n=()=>(t=t*16807%2147483647)/2147483647;e.setAttribute("sd",new Hn(Float32Array.from({length:i*4},n),4)),e.instanceCount=i;let s=new Fe(e,new lt({uniforms:Te,transparent:!0,depthWrite:!1,blending:Qi,blendSrc:ws,blendDst:Yi,vertexShader:St+`attribute vec4 sd;varying vec2 q;varying vec4 c;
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
      }`,fragmentShader:"varying vec2 q;varying vec4 c;void main(){float r=dot(q,q);float a=exp(-r*3.6)*(1.-smoothstep(.7,1.,r));gl_FragColor=c*a;}"}));return s.frustumCulled=!1,s.renderOrder=20,s}var{sin:ah,cos:mf,PI:lh,abs:rs,sign:o0,max:os,min:Ar,pow:Un,sqrt:ch}=Math,Es=i=>i.trim().split(/\s+/).map(e=>e.split(":").map(Number)),$2={bass:{top:Es("0:0 .03:.022 .07:.041 .12:.060 .18:.083 .25:.106 .32:.122 .4:.128 .5:.121 .6:.099 .7:.069 .78:.052 .83:.049 .88:.054"),bot:Es("0:-.022 .03:-.054 .07:-.074 .12:-.089 .18:-.103 .25:-.115 .35:-.126 .45:-.121 .55:-.104 .65:-.078 .75:-.054 .81:-.047 .88:-.052"),wid:Es("0:.020 .03:.040 .07:.053 .12:.062 .18:.071 .25:.077 .35:.076 .5:.064 .6:.049 .7:.032 .8:.017 .88:.0025"),eye:[.098,.021,.0155],mouth:[.132,-.046,-.006],op:.272,fins:[["d1",.33,.52,[.03,.054,.058,.054,.046,.034,.022],10],["d2",.525,.715,[.056,.083,.086,.078,.06,.036],0],["an",.585,.715,[.036,.066,.074,.066,.04],0]],tail:[.845,.118,.022,.05],pel:[.305,-.112,.024,.1,.046],pec:[.292,-.018,.062,.112,.062]},wperch:{top:Es("0:0 .03:.021 .08:.047 .14:.078 .2:.109 .27:.137 .34:.149 .42:.145 .52:.121 .62:.091 .7:.063 .76:.049 .81:.046 .87:.052"),bot:Es("0:-.014 .03:-.034 .08:-.058 .14:-.080 .2:-.098 .28:-.115 .36:-.122 .46:-.118 .55:-.100 .63:-.075 .7:-.055 .76:-.046 .81:-.044 .87:-.050"),wid:Es("0:.009 .03:.023 .08:.038 .15:.050 .25:.058 .38:.057 .5:.047 .62:.033 .72:.020 .8:.012 .87:.002"),eye:[.076,.02,.0165],mouth:[.064,-.025,-.005],op:.238,fins:[["d1",.272,.468,[.045,.092,.115,.108,.09,.062,.03],9],["d2",.478,.668,[.088,.094,.08,.062,.046,.036],0],["an",.565,.69,[.05,.088,.08,.058,.04],0]],tail:[.835,.125,.058,.03],pel:[.278,-.11,.02,.118,.04],pec:[.25,-.034,.048,.14,.046]},sunfish:{top:Es("0:0 .03:.034 .07:.068 .12:.106 .18:.147 .26:.187 .35:.205 .45:.199 .55:.167 .64:.120 .72:.075 .78:.058 .82:.058 .88:.064"),bot:Es("0:-.016 .03:-.046 .07:-.078 .12:-.110 .18:-.140 .27:-.170 .37:-.182 .48:-.172 .57:-.140 .65:-.100 .72:-.066 .78:-.054 .82:-.054 .88:-.060"),wid:Es("0:.010 .03:.027 .08:.044 .15:.056 .28:.064 .42:.057 .55:.041 .68:.024 .78:.013 .88:.002"),eye:[.096,.026,.0205],mouth:[.056,-.02,-.005],op:.262,fins:[["d1",.29,.495,[.052,.078,.086,.088,.086,.084,.084],10],["d2",.497,.685,[.092,.118,.126,.112,.078,.044],0],["an",.545,.69,[.066,.104,.116,.1,.056],0]],tail:[.845,.124,.028,.05],pel:[.312,-.172,.022,.146,.048],pec:[.288,-.036,.058,.2,.056]}};function gf(i){let e=i.length,t=[],n=[];for(let s=0;s<e-1;s++)t.push((i[s+1][1]-i[s][1])/(i[s+1][0]-i[s][0]));for(let s=0;s<e;s++)n.push(s===0?t[0]:s===e-1?t[e-2]:t[s-1]*t[s]<=0?0:2*t[s-1]*t[s]/(t[s-1]+t[s]));return s=>{if(s<=i[0][0])return i[0][1];if(s>=i[e-1][0])return i[e-1][1];let r=0;for(;s>i[r+1][0];)r++;let o=i[r+1][0]-i[r][0],a=(s-i[r][0])/o,h=a*a,l=h*a;return(2*l-3*h+1)*i[r][1]+(l-2*h+a)*o*n[r]+(3*h-2*l)*i[r+1][1]+(l-h)*o*n[r+1]}}var Z2=(i,e)=>{let t=os(0,Ar(1,e))*(i.length-1),n=Ar(i.length-2,t|0);return i[n]+(i[n+1]-i[n])*(t-n)},To=.4;function a0(i,e=1){let t=$2[i],n=gf(t.top),s=gf(t.bot),r=gf(t.wid),[o,a,h]=t.mouth,l=t.top.at(-1)[0],u=Z=>h+(a-h)*Un(Ar(1,Z/o),1.15),f=()=>({p:[],n:[],uv:[],d:[],h:[],i:[]}),m=(Z,Q,K,N,ve,Y,ee,oe,we,ye=0,xe=0,Ve=0)=>{Z.p.push(To-Q,K,N),Z.uv.push(ve,Y),Z.d.push(ee,Q,oe,we),Z.h.push(To-ye,xe,Ve)},c=f(),v=f(),p=os(16,Math.round(40*e)),g=(Z,Q,K,N,ve,Y,ee,oe=0)=>{for(let we=0;we<p;we++){let ye=we/p*2*lh,xe=mf(ye),Ve=ah(ye),U=.92,Ze=xe>0?ee+(K-ee)*Un(xe,U):ee-(ee-N)*Un(-xe,U),Oe=ve*o0(Ve)*Un(rs(Ve),U),Ge=Ze;oe&&xe*oe>0&&(Ge=ee+(Ze-ee)*.25-oe*.55*(K-N)*(1-(Oe/ve)**2)*rs(xe)),m(Z,Q,Ge,Oe,Q,1-rs(ye/lh-1),oe&&xe*oe>.25?3:Y,0,0,o,a,0)}},d=(Z,Q,K)=>{for(let N=0;N<K-1;N++)for(let ve=0;ve<p;ve++){let Y=Q+N*p+ve,ee=Q+N*p+(ve+1)%p;Z.i.push(Y,Y+p,ee,ee,Y+p,ee+p)}},_=Math.round(104*e),b=[];for(let Z=0;Z<=_;Z++){let Q=Z/_;b.push(l*(Q*.55+.45*Q*Q))}b[0]=5e-4;let x=0;for(let Z of b){let Q=os(0,Ar(1,(Z-o)/.02)),K=Z<o,N=n(Z),ve=s(Z),Y=K?u(Z)-.002:u(o)+(ve-u(o))*ch(Q),ee=ch(Ar(1,Z/.018+.02)),oe=r(Z)*1*(.35+.65*ee),we=K?Y+(N-Y)*.22:(N+Y)/2*(.35+.65*Q)+(Y+(N-Y)*.22)*.65*(1-Q),ye=1+.045*os(0,1-rs((Z-t.op+.035)/.06));g(c,Z,K?Y+(N-Y)*(.55+.45*ee):N,Y,oe*ye,0,we)}d(c,x,b.length),c.p.push(To+6e-4,(n(0)+h)/2,0),c.uv.push(0,.4),c.d.push(0,0,0,0),c.h.push(To-o,a,0);{let Z=c.p.length/3-1;for(let Q=0;Q<p;Q++)c.i.push(Z,Q,(Q+1)%p)}let A=Math.round(20*e),T=c.p.length/3,R=-.006;for(let Z=0;Z<=A;Z++){let Q=Z/A,K=R+(o+.035-R)*Q,N=os(0,K),ve=ch(Ar(1,Q*5+.03)),Y=u(N)-.001-.01*os(0,Q-.72),ee=s(N)*(1-.04*Q),oe=Y+(ee-Y)*(.35+.65*ve);g(c,K,Y,oe,r(os(.006,N))*.97*(.3+.7*ve)*(1-.12*Q),1,Y-(Y-oe)*.18,1)}d(c,T,A+1);{let Z=c.p.length/3;m(c,R-.001,h-.008,0,0,.9,1,0,0,o,a,0);for(let Q=0;Q<p;Q++)c.i.push(Z,T+Q,T+(Q+1)%p)}let[w,M,y]=t.eye,C=n(w),L=w<o?u(w):s(w),B=w<o?L+(C-L)*.22:(C+L)/2,D=Un(os(0,(M-B)/(C-B)),1/.92),O=r(w)*Un(ch(os(0,1-D*D)),.92);for(let Z of[-1,1]){let Q=c.p.length/3,K=Math.round(20*e),N=7;for(let ve=0;ve<=N;ve++)for(let Y=0;Y<=K;Y++){let ee=ve/N*1.45,oe=Y/K*2*lh,we=ah(ee)*y;m(c,w+mf(oe)*we,M+ah(oe)*we,Z*(O-y*.42+mf(ee)*y*.72),0,0,2,ve/N,oe)}for(let ve=0;ve<N;ve++)for(let Y=0;Y<K;Y++){let ee=Q+ve*(K+1)+Y,oe=ee+K+1;Z<0?c.i.push(ee,ee+1,oe,ee+1,oe+1,oe):c.i.push(ee,oe,ee+1,ee+1,oe,oe+1)}}let k=(Z,Q,K,N,ve)=>{let Y=v.p.length/3;for(let ee=0;ee<=Q;ee++)for(let oe=0;oe<=K;oe++){let we=ee/Q,ye=oe/K,[xe,Ve,U]=N(we,ye),Ze=ve?ve(we):[N(we,0)[0],N(we,0)[1],0];m(v,xe,Ve,U,we,ye,Z,ye,we,...Ze)}for(let ee=0;ee<Q;ee++)for(let oe=0;oe<K;oe++){let we=Y+ee*(K+1)+oe,ye=we+K+1;v.i.push(we,ye,we+1,we+1,ye,ye+1)}},V=e>.7?1:.5;for(let[Z,Q,K,N,ve]of t.fins){let Y=Z==="an",ee=Y?s:n,oe=Y?-1:1,we=Y?.55:ve?.28:.55;k({d1:4,d2:5,an:7}[Z],ve?ve*6:Math.round(26*V),Math.round(8*V),(ye,xe)=>{let Ve=Q+(K-Q)*ye,U=Z2(N,ye);if(ve){let Oe=rs(ye*ve-Math.round(ye*ve))*2;U*=1-.2*Un(Oe,1.4)}else U*=Un(os(0,1-Un(rs(ye*2-1),9)),.5)*.5+.5;let Ze=ee(Ve)-oe*.01;return[Ve+xe*U*we*(.6+.55*ye),Ze+oe*xe*(U+.01),0]})}{let[Z,Q,K,N]=t.tail,ve=n(Z),Y=s(Z);k(6,Math.round(36*V),Math.round(12*V),(ee,oe)=>{let we=ee*2-1,ye=(ve+Y)/2+(ve-Y)/2*we*.92,xe=1-K*(1-Un(rs(we),1.5))-N*Un(rs(we),7),Ve=Q*o0(we)*Un(rs(we),.92),U=Un(oe,.85);return[Z-.012+(xe-Z+.012)*oe,ye+(Ve-ye)*(U*.75+.25*oe*oe),0]},ee=>[Z,0,0])}for(let Z of[-1,1]){let[Q,K,N,ve,Y]=t.pel,[ee,oe,we,ye,xe]=t.pec;k(8,Math.round(12*V),Math.round(8*V),(Ve,U)=>{let Ze=ve*(1-.45*Un(Ve,1.6));return[Q+Ze*U,K+Y*(.1+.55*U)*-Ve*1+.002,Z*(N+.01*U)]},()=>[Q,K,Z*N]),k(9,Math.round(14*V),Math.round(9*V),(Ve,U)=>{let Ze=ye*(1-.55*Un(rs(Ve-.32)/.68,2)),Oe=xe*(.24+.76*ah(Ar(1,U*.78+.06)*lh*.62));return[ee+Ze*U,oe+Oe*(.5-Ve),Z*(we+.002)]},()=>[ee,oe,Z*(we-.004)])}let H=Z=>{let Q=new it;return Q.setAttribute("position",new Ne(Z.p,3)),Q.setAttribute("uv",new Ne(Z.uv,2)),Q.setAttribute("aD",new Ne(Z.d,4)),Q.setAttribute("aH",new Ne(Z.h,3)),Q.setIndex(Z.i),Q.computeVertexNormals(),Q},j=new Float32Array(512*4);for(let Z=0;Z<512;Z++){let Q=Z/511*l;j.set([n(Q),s(Q),r(Q),Q<o?u(Q):9],Z*4)}let se=new xi(j,512,1,un,li);return se.needsUpdate=!0,{body:H(c),fins:H(v),prof:se,end:l,spec:t}}var h0={bass:0,wperch:1,sunfish:5,fry:6},J2={bass:[64,26],wperch:[48,20],sunfish:[40,24],fry:[50,20]},K2=`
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
}`;function j2(i,e,t){let n=t.spec,s=new bn,r=new wn(-1,1,1,-1,0,1),o=new lt({vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:K2,depthTest:!1,uniforms:{prof:{value:t.prof},end:{value:t.end},opx:{value:n.op},pass:{value:0},sp:{value:h0[e]},eye:{value:new X(...n.eye)},scl:{value:new De(...J2[e])},hinge:{value:new De(n.mouth[0],n.mouth[1])},tNoise:Te.tNoise}});s.add(new Fe(new zt(2,2),o));let a=e==="fry"?256:2048,h=e==="fry"?64:640;return[0,1].map(l=>{let u=new Dt(a,h,{depthBuffer:!1,generateMipmaps:!0,minFilter:Gt,magFilter:Rt,anisotropy:8});return o.uniforms.pass.value=l,i.setRenderTarget(u),i.render(s,r),i.setRenderTarget(null),u.texture})}var l0=`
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
    vec3 h=vec3(${To.toFixed(2)}-uHinge-.05,0.,0.);float a=iB.x*.10*smoothstep(uHinge+.03,uHinge-.02,s);p=h+rz(a)*(p-h);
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
}`,c0=`
varying vec3 vW,vN,vS;varying vec4 vD,vC;varying vec2 vUv;uniform sampler2D tSkin,tForm;uniform float uSp,uEnd,uLen;uniform vec3 uFin,uRay;uniform float uPale;
${Ct}
vec3 wet(vec3 N,vec3 V,vec3 alb,float gl,float sil,float ao,vec3 tr){
  vec3 c=lit(vW,N,V,alb,gl,0.,tr,ao);
  // Guanine plates stand upright in the skin and mirror the water at eye level.
  vec3 Q=normalize(mix(N,vS*sign(dot(vS,N)),.55));sil*=smoothstep(.0,.22,dot(Q,V)); // a plate that looks away mirrors nothing
  vec3 e=around(vW,reflect(-V,Q))*2.4+sunAt(vW)*.10*pow(max(dot(normalize(uSun+V),Q),0.),9.);
  return mix(c,e*mix(vec3(.75),alb*3.2,.55)*ao,sil);
}`;function u0(i,e,t){let[n,s]=j2(i,e,t),r={bass:[[.13,.125,.055],[.07,.07,.028]],wperch:[[.17,.165,.125],[.08,.08,.055]],sunfish:[[.16,.135,.045],[.075,.065,.02]],fry:[[.15,.14,.075],[.08,.075,.04]]}[e],o={...Te,tSkin:{value:n},tForm:{value:s},uSp:{value:h0[e]},uEnd:{value:t.end},uLen:{value:1},uHinge:{value:t.spec.mouth[0]},uWaves:{value:e==="pickerel"?.92:e==="sunfish"?1.15:1},uFin:{value:new X(...r[0])},uRay:{value:new X(...r[1])},uPale:{value:0}},a=new lt({uniforms:o,side:Et,vertexShader:St+l0,fragmentShader:St+c0+`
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
    }`.replace("instScale()","uLen")}),h=new lt({uniforms:o,side:Et,transparent:!0,depthWrite:!0,vertexShader:St+l0,fragmentShader:St+c0+`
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
    }`});return{body:a,fins:h}}var{sin:yf,cos:f0,PI:dh,hypot:Q2,max:hh,min:uh,exp:d0,abs:w3,sqrt:M3,atan2:S3,asin:T3}=Math,ae=(i=0,e=0,t=0)=>new X(i,e,t),Ie=(i,e,t)=>hh(e,uh(t,i)),fe=(i,e,t)=>i+(e-i)*t,Qe=Nn.smoothstep,ki=i=>i-2*dh*Math.round(i/(2*dh)),He=(i,e)=>1-d0(-i/e),vf=11,G=(i=1,e)=>{vf=vf*16807%2147483647;let t=vf/2147483647;return e===void 0?t*i:i+(e-i)*t},Er=i=>i[Math.floor(G()*i.length)],xf=Ht.b.clone().sub(Ht.a),e_=xf.lengthSq(),Yn=ae(),fh=ae();function Oi(i,e,t,n=.05){t.set(0,0,0);let s=ot(i.x,i.z)+e-i.y;s>0&&(t.y+=s);let r=i.y+n+e*.5;r>0&&(t.y-=r);let o=Ie(Yn.copy(i).sub(Ht.a).dot(xf)/e_,0,1);fh.copy(Ht.a).addScaledVector(xf,o),fh.y+=.1*yf(o*dh),Yn.copy(i).sub(fh);let a=Yn.length(),h=Ht.r+e-a;h>0&&t.addScaledVector(Yn,h/hh(a,.01));for(let[l,u,f,m]of Mr)Yn.set(i.x-l,(i.y-ot(l,u))/m,i.z-u),a=Yn.length(),h=f+e-a,h>0&&t.addScaledVector(Yn,h/hh(a,.01));return Yn.set(i.x,i.y+1.12,i.z),a=Yn.length(),h=.42+e-a,h>0&&t.addScaledVector(Yn,h/hh(a,.01)),t}var Nt=class extends Fe{constructor(e,t,n,s,r,o=1){let a=new it,h=(t+1)*(n+1),l=[],u=new Float32Array(h*2);for(let f of["position","normal"])a.setAttribute(f,new Ut(new Float32Array(h*3),3).setUsage(ts));for(let f=0;f<=t;f++)for(let m=0;m<=n;m++)if(u.set([m/n,f/t],(f*(n+1)+m)*2),f<t&&m<n){let c=f*(n+1)+m,v=c+n+1;l.push(c,c+1,v,v,c+1,v+1)}a.setAttribute("uv",new Ut(u,2)),a.setIndex(l),super(a,r),Object.assign(this,{pts:Array.from({length:e},()=>ae()),seg:t,ring:n,rad:s,flat:o,up:ae(0,1,0),frustumCulled:!1}),this.curve=new Ji(this.pts,!1,"centripetal")}update(){let e=this.geometry.attributes.position,t=this.geometry.attributes.normal,{seg:n,ring:s,rad:r,flat:o}=this;for(let a=0;a<=n;a++){let h=a/n;this.curve.getPoint(h,Yn);let l=this.curve.getTangent(h,fh),u=this.side,f=u?u.dot(l):0,m=u?u.x-l.x*f:l.y*this.up.z-l.z*this.up.y,c=u?u.y-l.y*f:l.z*this.up.x-l.x*this.up.z,v=u?u.z-l.z*f:l.x*this.up.y-l.y*this.up.x,p=Q2(m,c,v)||1,g=[m/p,c/p,v/p],d=[g[1]*l.z-g[2]*l.y,g[2]*l.x-g[0]*l.z,g[0]*l.y-g[1]*l.x],_=r(h),b=a*(s+1),x=typeof o=="function"?o(h):o;for(let A=0;A<=s;A++){let T=A/s*2*dh,R=f0(T),w=yf(T);e.setXYZ(b+A,Yn.x+_*(g[0]*w*x+d[0]*R),Yn.y+_*(g[1]*w*x+d[1]*R),Yn.z+_*(g[2]*w*x+d[2]*R)),t.setXYZ(b+A,g[0]*w/x+d[0]*R,g[1]*w/x+d[1]*R,g[2]*w/x+d[2]*R)}}e.needsUpdate=t.needsUpdate=!0}},ph=class extends Fe{constructor(e=260){let t=new _s;t.setAttribute("position",new Ne([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),t.instanceCount=e;let n=new Hn(new Float32Array(e*4),4).setUsage(ts),s=new Hn(new Float32Array(e*2),2).setUsage(ts);t.setAttribute("pa",n),t.setAttribute("pb",s),super(t,new lt({uniforms:Te,transparent:!0,depthWrite:!1,blending:Qi,blendSrc:ws,blendDst:Yi,vertexShader:St+"attribute vec4 pa;attribute vec2 pb;varying vec2 q;varying vec3 vW;varying vec2 k;void main(){q=position.xy;k=pb;vW=pa.xyz;gl_Position=projectionMatrix*(viewMatrix*vec4(pa.xyz,1.)+vec4(position.xy*pa.w*vec2(1.,pb.x<.5?.84:1.),0.,0.));}",fragmentShader:St+`varying vec2 q;varying vec3 vW;varying vec2 k;void main(){
        float r=length(q);if(r>1.||k.y<=0.)discard;vec3 V=normalize(cameraPosition-vW);
        if(k.x<.5){ // bubble: a bright rim that mirrors the light from above
          vec3 N=normalize(vec3(q,sqrt(1.-r*r)));vec3 w=(vec4(N,0.)*viewMatrix).xyz;
          vec3 c=around(vW,reflect(-V,w));float f=.10+.9*pow(r,3.5);c=c*f*2.2+sunAt(vW)*pow(max(dot(w,uSun),0.),40.)*1.6;
          float a=(.12+.62*pow(r,4.))*k.y*smoothstep(1.,.93,r);gl_FragColor=vec4(fog(c,vW)*a,a);
        }else{ float n=fbm(vec3(q*2.+k.x*7.,k.x*3.));float a=smoothstep(1.,.1,r+.7*(n-.5))*k.y*.5;
          vec3 c=vec3(.21,.155,.085)*(sunAt(vW)*.45+uSkyCol*down(vW.y)*.9);gl_FragColor=vec4(fog(c,vW)*a,a);}
      }`})),Object.assign(this,{a:n,b:s,n:e,k:0,frustumCulled:!1,renderOrder:12,P:Array.from({length:e},()=>({life:0}))})}add(e,t,n,s,r){let o=this.P[this.k++%this.n];Object.assign(o,{x:e.x,y:e.y,z:e.z,vx:t.x,vy:t.y,vz:t.z,size:n,life:s,age:0,kind:r,s:G()})}bubbles(e,t,n=.03,s=.004){for(let r=0;r<t;r++)this.add(ae(e.x+G(-1,1)*n,e.y+G(-1,1)*n,e.z+G(-1,1)*n),ae(G(-.04,.04),.1,G(-.04,.04)),s*G(.4,1.5),12,0)}silt(e,t,n=.05){for(let s=0;s<t;s++)this.add(ae(e.x+G(-1,1)*n*.6,e.y+G(0,.5)*n,e.z+G(-1,1)*n*.6),ae(G(-.03,.03),G(.005,.03),G(-.03,.03)),n*G(.6,1.2),G(3,6),1+G())}step(e){this.P.forEach((t,n)=>{if(t.life>0)if(t.age+=e,t.life-=e,t.kind<1){let s=uh(.34,.12+t.size*26);t.vy+=(s-t.vy)*He(e,.12),t.x+=(t.vx+.03*yf(t.age*15+t.s*9))*e,t.z+=(t.vz+.03*f0(t.age*13+t.s*7))*e,t.y+=t.vy*e,t.y>-.004&&(t.life=0),this.a.setXYZW(n,t.x,t.y,t.z,t.size),this.b.setXY(n,0,1)}else{let s=d0(-e*1.3);t.vx*=s,t.vy*=s,t.vz*=s,t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e,this.a.setXYZW(n,t.x,t.y,t.z,t.size*(1+t.age*.5)),this.b.setXY(n,t.kind,uh(1,t.age*5)*uh(1,t.life/2)/(1+t.age*.45))}t.life<=0&&this.b.setXY(n,0,0)}),this.a.needsUpdate=this.b.needsUpdate=!0}};var{sin:Ft,cos:Zs,PI:Js,hypot:C3,max:$n,min:as,exp:m0,abs:g0,sqrt:_f,atan2:Mf,asin:t_}=Math,Oa=new qt,Bi=ae(),bf=ae(),En=ae(),Cs=class{constructor(e){Object.assign(this,{L:.3,pos:ae(),yaw:0,pitch:0,roll:0,v:0,w:0,phase:G(9),amp:.1,bend:0,lag:0,jaw:0,gill:0,pecP:G(9),pecA:.6,pecW:.6,fin:.8,tone:G(),seed:G(),dir:ae(1,0,0),go:0,turn:1.6,tau:.22,accel:.5,stride:.62,breath:1,nose:0,burst:0,coast:0,drift:ae(),jawT:0,gillT:0,finT:.8,push:ae(),alarm:0,away:ae(),top:.05,hidden:!1,glide:!1,age:G(20),rowing:0},e),this.r=this.r||this.L*.16,this.home=this.pos.clone(),this.t=0,this.wait=0}heading(e=Bi){return e.set(Zs(this.yaw)*Zs(this.pitch),Ft(this.pitch),-Ft(this.yaw)*Zs(this.pitch))}toward(e){this.dir.copy(e).sub(this.pos);let t=this.dir.length();return t>1e-5&&this.dir.divideScalar(t),t}flee(e,t=1){this.alarm>.35||(this.alarm=t*G(.7,1.1),this.away.copy(this.pos).sub(e),this.away.y*=.5,this.away.x+=G(-.1,.1),this.away.normalize(),this.burst=G(.1,.22),this.lag=0)}step(e){this.age+=e,this.t+=e;let t=this.go,n=this.turn,s=this.tau,r=this.dir;this.alarm>0&&(this.alarm-=e,r=this.away,t=$n(t,5.5*as(2.4,_f(.2/this.L))*Qe(this.alarm,0,.5)+1),n=14,s=.05,this.finT=.1),this.burst>0&&(this.burst-=e,t=$n(t,7*as(2.2,$n(1,_f(.2/this.L))))),Oi(this.pos,this.r,this.push,this.top);let o=this.heading(bf);En.copy(this.pos).addScaledVector(o,this.L*(.5+this.v/this.L*.35));let a=Oi(En,this.r*1.3,ae(),this.top),h=Bi.copy(r).addScaledVector(a,9/$n(this.L,.12)).addScaledVector(this.push,6/$n(this.L,.12));h.normalize();let l=Mf(-h.z,h.x),u=Ie(t_(Ie(h.y,-1,1)),-.95,.8)*as(1,.25+this.v/this.L)+this.nose,f=ki(l-this.yaw),m=this.v/this.L<.15,c=n*(m?.55:1),p=(Ie(f*(n>8?12:2.6),-c,c)-this.w)*He(e,s);this.w+=p,this.yaw+=this.w*e,this.pitch+=(u-this.pitch)*He(e,n>8?.08:.45),this.roll+=(Ie(-this.w*.16*as(1.5,this.v/this.L),-.5,.5)+(this.list||0)-this.roll)*He(e,.25);let g=t;this.glide&&this.alarm<=0&&(this.coast-=e,this.coast<-this.on&&(this.coast=G(.4,1.3),this.on=G(.35,.9)),g*=this.coast>0?.62:1.45),this.on??(this.on=.6),g*=$n(.35,1-g0(f)*.35);let d=g*this.L,b=d>this.v?t>4?.06:this.accel:t<.05?.55:.9,x=this.v;this.v+=(d-this.v)*He(e,b),this.pos.addScaledVector(this.heading(bf),this.v*e).addScaledVector(this.drift,e).addScaledVector(this.push,as(1,e*7));let A=this.v/this.L,T=Ie((this.v-x)/e/this.L*.5,-.3,1.6),R=this.glide&&this.coast>0&&this.alarm<=0,w=A/this.stride*(1-this.rowing*.6)+.35+(this.fan||0)*1.1,M=R?.1:(this.fan||0)+Ie(.1+A*.55+T*.8,.08,1.5)*(1-this.rowing*.75);this.phase+=2*Js*as(w,14)*e,this.amp+=(M-this.amp)*He(e,.1),this.bend+=(Ie(-this.w*(n>8?.16:.36),-1.15,1.15)-this.bend)*He(e,.06),this.lag+=(Ie(p/e*.035,-.9,.9)-this.lag)*He(e,.07);let y=1-Qe(A,.3,1.3);this.pecP+=e*2*Js*fe(.7,1.15+this.rowing*1.1,y)*(1+.3*Ft(this.age*.7)),this.pecA+=(fe(.06,.72+this.rowing*.35,y)-this.pecA)*He(e,.3),this.pecW+=(fe(.1,.72,y)-this.pecW)*He(e,.3),this.fin+=(this.finT-this.fin)*He(e,.18);let C=this.age*2*Js*this.breath*(1+A*.15),L=.5+.5*Ft(C);this.jaw+=($n(this.jawT,.045+.06*L)-this.jaw)*He(e,this.jawT>.3?.022:.07),this.gill+=($n(this.gillT,.25*(.5+.5*Ft(C-1.3)))-this.gill)*He(e,.05)}write(e,t){Oa.position.copy(this.pos),Oa.rotation.set(this.roll,this.yaw,this.pitch,"YZX"),Oa.scale.setScalar(this.hidden?0:this.L),Oa.updateMatrix(),e.set(t,Oa.matrix,[this.phase,this.amp,this.bend,this.lag],[this.jaw,this.gill,this.pecP,this.fin],[this.seed,this.pecA,this.pecW,this.tone])}mouth(e=ae()){return this.heading(e).multiplyScalar(this.L*.4).add(this.pos)}};function Ba(i,e,t,n,s=1){i.go=0;let r=i.seed*40,o=i.age;Bi.copy(t).sub(i.pos);let a=Bi.length();i.drift.lerp(Bi.multiplyScalar(as(.5,.05/$n(a,.02))).add(bf.set(Ft(o*.37+r)*.01,Ft(o*.52+r*2)*.008,Zs(o*.31+r)*.01).multiplyScalar(s)),He(e,.8)),a>i.L*.8?(i.toward(t),i.go=.35):n!==void 0&&i.dir.set(Zs(n+.22*Ft(o*.21+r)),.04*Ft(o*.3+r),-Ft(n+.22*Ft(o*.21+r)))}var wf=[[-1.35,-1.02,-2.35,-.15],[.95,-1.42,-2.55,2.9],[-.55,-1.38,-2.75,.2],[2,-.72,-2.55,2.75],[-2.25,-.75,-2.9,-.2],[.35,-1.55,-2.2,3.3],[-.95,-.62,-1.75,-.35]],n_=[[.62,-1.78,-2.45,2.9],[.15,-1.72,-2.75,.3],[-.75,-1.74,-2.55,-.1],[1.35,-1.66,-2.75,2.7],[-1.45,-1.72,-2.9,.2]],p0=i=>i.act<.4?n_:wf,Cr=class extends Cs{constructor(e,t){super({L:e,pos:ae(...wf[t*3%7]),turn:1.5,breath:.75,tone:.35+.3*G(),r:e*.15}),this.i=t,this.spot=wf[t*3%7],this.mood("hold",G(6,18)),this.hunger=G(.3,1)}mood(e,t=9){this.m=e,this.T=t,this.t=0,this.jawT=this.gillT=0,this.nose=0,this.finT=.85}settle(e){let t=p0(e);this.spot=t[(this.i*2+1)%t.length],this.pos.set(this.spot[0],this.spot[1],this.spot[2]),this.yaw=this.spot[3],this.v=0,this.hunger=G(.1,.6)*e.act,this.mood("hold",G(6,18)/e.act)}think(e,t){this.hunger=as(1.3,this.hunger+e/650*t.act**1.5*(1+.5*t.gloom));let n=t.bass.find(s=>s!==this&&!s.guards&&s.L>this.L*1.12&&s.pos.distanceTo(this.pos)<s.L*1.05&&s.m!=="strike");switch(n&&this.m!=="give"&&(this.away.copy(this.pos).sub(n.pos),this.mood("give",G(1.4,2.4))),this.m!=="hold"&&this.drift.multiplyScalar(m0(-e*3)),this.m){case"hold":{Ba(this,e,En.set(this.spot[0],this.spot[1],this.spot[2]),this.spot[3],1),this.finT=.8+.2*Ft(this.age*.4);let s=this.hunger>.55&&t.dark<.8&&t.prey(this,this.L*3.4);if(s&&G()<e*.6){this.prey=s,this.mood("stalk",8);break}if(this.t>this.T){let r=G();r<.16?this.mood("yawn",1.9):r<.3&&this.pos.z>-3?this.mood("look",G(5,9)):this.move(t)}break}case"yawn":{Ba(this,e,this.pos,void 0);let s=Ft(Js*Ie(this.t/this.T,0,1))**1.6;this.jawT=s*.95,this.gillT=s*.9,this.nose=.1*s,this.finT=.6+.4*s,this.t>this.T&&this.mood("hold",G(10,25));break}case"look":{En.set(.1*Ft(this.seed*9),-1.12+.1*Ft(this.age*.5),-.62-this.L*.5);let s=this.toward(En);this.go=s>.25?.55:.02,s<.25&&(this.dir.set(-this.pos.x,.02,.6-this.pos.z).normalize(),Ba(this,e,En)),this.t>this.T&&this.move(t);break}case"move":{let s=this.toward(this.way[0]);this.go=this.pace*(.85+.15*Ft(this.age*.8)),this.finT=.45,s<this.L*.7&&(this.way.shift(),this.way.length||this.mood("hold",G(14,40)/t.act));let r=this.hunger>.8&&t.dark<.8&&t.prey(this,this.L*2.6);r&&G()<e*.8&&(this.prey=r,this.mood("stalk",7)),this.t>40&&this.mood("hold",12);break}case"stalk":{if(!this.prey||this.prey.hidden||this.t>this.T){this.hunger-=.3,this.move(t);break}let s=this.toward(this.prey.pos);this.finT=.12,this.go=s>this.L*1.5?.75:.32,this.nose=0,s<this.L*(.95+.25*this.seed)&&g0(ki(Mf(-this.dir.z,this.dir.x)-this.yaw))<.5&&this.mood("coil",.16);break}case"coil":{this.toward(this.prey.pos),this.go=0,this.finT=0,this.lag=fe(this.lag,this.seed>.5?1.2:-1.2,He(e,.05)),this.t>this.T&&(this.aim=this.prey.pos.clone(),this.mood("strike",.42));break}case"strike":{this.finT=0,this.t<.16&&this.aim.lerp(this.prey.pos,.3),this.toward(this.aim),this.t<.2&&(this.burst=.05);let s=this.mouth(),r=s.distanceTo(this.prey.pos);this.jawT=r<this.L*.55&&!this.bit||this.t>.1&&this.t<.24?1:0,this.gillT=this.t>.16&&this.t<.36?1:0,!this.bit&&this.prey.near&&t.scare(this.pos,this.L*2.2,this),!this.bit&&r<this.L*.24&&(this.bit=!0,G()<.45&&t.eat(this.prey,this),this.hunger=G(0,.3),s.y>-.09&&(rn(s.x,s.z,1.6),t.fx.bubbles(s,14,.05))),this.t>this.T&&(this.bit=!1,this.mood("swallow",2.2));break}case"swallow":{this.go=.25,this.dir.y*=.9;let s=this.t;this.jawT=s<1.4?.32*$n(0,Ft(s*9)):0,this.gillT=this.jawT*1.6,this.t>this.T&&(this.hunger>.5?this.mood("hold",8):this.move(t));break}case"give":{this.dir.copy(this.away).normalize(),this.dir.y*=.3,this.go=1.3*(1-this.t/this.T)+.3,this.finT=.2,this.t>this.T&&this.move(t);break}}}move(e){let t=p0(e).filter(r=>r!==this.spot&&!e.bass.some(o=>o!==this&&o.spot===r));this.spot=Er(t),this.pace=G(.35,.75)*fe(.42,1,e.act);let n=ae(this.spot[0],this.spot[1],this.spot[2]),s=this.pos;if(this.way=[],e.act<.4)return this.way.push(n),this.mood("move");if(G()<.5)this.way.push(ae(G(-.9,.9),G(-1.3,-.8),G(-1.2,-1.9)));else if(G()<.4){let r=G()<.5?-1:1;this.way.push(ae(r*G(2.6,3.4),G(-1.2,-.7),G(-1.8,-3)))}s.x*n.x<0&&this.way.push(ae((s.x+n.x)/2,-1,-2-.4*G())),this.way.push(n),this.mood("move")}},mh=class extends Cr{constructor(e,t,n){super(e,t),this.brood=n,this.spot=null,this.pos.copy(n.at).add(ae(.4,-.05,.1)),this.ph=G(6),this.side=1,this.rest=6,this.mood("guard")}get guards(){return this.family}settle(e){if(!this.family)return super.settle(e);this.pos.copy(this.brood.at).add(ae(.3,.02,.08)),this.v=0,this.mood("guard")}think(e,t){if(this.fan=0,!this.family)return super.think(e,t);let n=this.family==="nest",s=this.brood.at;if(this.drift.multiplyScalar(m0(-e*2)),this.rest-=e,this.m!=="charge"&&(this.calm=(this.calm??5)-e,this.calm<0)){let o=(h,l)=>!h.hidden&&h.pos.distanceTo(s)<l,a=t.bass.find(h=>h!==this&&o(h,.72))||t.perch.fish.find(h=>o(h,.55))||[t.sunfish,t.turtle].find(h=>o(h,.55));a&&(this.foe=a,this.mood("charge",1.3))}if(this.m==="charge"){let o=this.toward(this.foe.pos);if(this.go=4.2,this.finT=1,this.gillT=.75,this.jawT=o<this.L?.35:0,this.brood.panic=$n(this.brood.panic,.8),o<this.L*.75){let a=this.foe;a instanceof Cr&&(a.away.copy(a.pos).sub(this.pos),a.mood("give",2.4)),a.flee?.(this.pos,.8),t.perch.fish.includes(a)&&t.perch.scare(this.pos,.5),this.mood("guard"),this.calm=G(7,18)}else(this.t>this.T||this.pos.distanceTo(s)>1.15)&&(this.mood("guard"),this.calm=G(7,18));return}this.rest<-G(6,30)&&(this.rest=G(5,14)),G()<e*.04&&(this.side*=-1),this.rest<0&&(this.ph+=e*.42*this.side),En.set(s.x+.38*Zs(this.ph),s.y-.05+.06*Ft(this.age*.3),s.z+.3*Ft(this.ph)),En.y=$n(En.y,ot(En.x,En.z)+this.L*.24),n&&(En.set(s.x+.13*Zs(this.ph),s.y+.06+.02*Ft(this.age*.4),s.z+.11*Ft(this.ph)),this.finT=1,this.nose=-.1,this.fan=this.rest>0?.55+.25*Ft(this.age*.6):.1);let r=En.distanceTo(this.pos);this.finT=.95,this.rest>0&&r<.3?Ba(this,e,En,Mf(-(this.pos.z-s.z),this.pos.x-s.x)+1.1*this.side,.8):(this.toward(En),this.go=Ie(r*2.6,.18,1.6))}},Va=class{constructor(e,t,n){Object.assign(this,{sep:1,align:1,hold:1,speed:1.1,feed:.02,spread:.5},n),this.fish=Array.from({length:e},(s,r)=>t(r)),this.at=this.fish[0].pos.clone(),this.goal=this.at.clone(),this.t=0,this.panic=0,this.way=[]}step(e,t){if(this.off)return;this.base??(this.base=this.speed),this.speed=this.base*fe(.4,1,t.act),this.t+=e,this.panic=$n(0,this.panic-e*.35),this.brain(e,t,this);let n=this.fish,s=this.mid??(this.mid=ae()),r=ae();s.set(0,0,0);let o=0;for(let a of n)!a.hidden&&a.pos.distanceTo(this.goal)<2.2&&(s.add(a.pos),o++);o||(s.copy(this.goal),o=1),s.divideScalar(o),this.at.copy(s),n.forEach((a,h)=>{if(a.hidden){if(a.out)return;if((a.gone-=e)<0){let p=Ie(this.goal.z,-3.2,-1.8),g=(this.goal.x<0?-1:1)*t.edge(p,.35);a.hidden=!1,a.pos.set(g,this.goal.y,p),a.v=0,a.busy=0,a.yaw=g>0?Js:0}return}let l=ae(),u=ae(),f=0,m=a.L*3.2;for(let p of n){if(p===a||p.hidden)continue;let g=a.pos.x-p.pos.x,d=a.pos.y-p.pos.y,_=a.pos.z-p.pos.z,b=_f(g*g+d*d*1.6+_*_);if(b<m){let x=a.L*1.15*this.sep*(1-.4*this.panic);if(b<x){let A=(x-b)/x/$n(b,.01);l.x+=g*A,l.y+=d*A,l.z+=_*A}p.heading(Bi),u.add(Bi),f++}}let c=En.set(Ft(a.seed*50+this.t*.11),.45*Ft(a.seed*90+this.t*.13),Zs(a.seed*70+this.t*.09)).multiplyScalar(this.spread*(1-.55*this.panic)*(.5+a.seed*.5));r.copy(this.goal).add(c).sub(a.pos);let v=r.length();if(r.normalize(),a.act?.(e,t,this),a.busy>0){a.busy-=e,a.step(e);return}a.dir.copy(r).multiplyScalar(this.hold*as(1.2,v/this.spread*.8)).addScaledVector(l,2.2),f&&a.dir.addScaledVector(u,this.align*.9/f),a.dir.y*=.3,a.heading(Bi),a.dir.addScaledVector(Bi,.55),a.dir.normalize(),a.go=this.speed*(1+this.panic*1.6)*Ie(.55+v/this.spread*.5,.5,1.7)*(.88+.24*a.seed),a.finT=this.panic>.3?.15:.45+.3*Ft(a.age*.3+a.seed*9),a.jawT=0,a.nose=0,G()<e*this.feed*t.act&&(a.snap=.01),a.snap&&(a.snap+=e,a.dir.y+=a.up??(a.up=G(-.5,.9)),a.go*=1.35,a.jawT=a.snap>.3&&a.snap<.4?.8:0,a.gillT=a.snap>.38&&a.snap<.5?.7:0,a.snap>.6&&(a.snap=0,a.up=void 0)),a.step(e)})}scare(e,t){if(this.off)return;let n=!1;for(let s of this.fish)!s.hidden&&s.pos.distanceTo(e)<t+s.L&&(s.flee(e),n=!0);return n&&(this.panic=1),n}},v0=(i,e)=>function(t,n,s){s.way.length||(s.way=i().map(a=>ae(...a)),s.goal.copy(s.at));let r=s.way[0],o=Bi.copy(r).sub(s.goal).length();s.goal.addScaledVector(Bi.normalize(),as(o,s.speed*s.fish[0].L*(1+s.panic*1.5)*t*(s.goal.distanceTo(s.at)>.9?.3:1.05))),o<(e||.25)&&s.way.shift()},gh=class extends Cs{constructor(e){super({L:e,pos:ae(7,-1,-3),turn:2.2,breath:1.1,rowing:1,r:e*.24,away1:G(3600,10800),m:"out"})}call(){this.m==="out"&&(this.away1=0)}think(e,t){if(this.m==="out"){if(this.pos.set(7,-1,-3),this.go=0,t.here.sunfish&&(this.away1-=e)<0){let n=this.s=G()<.5?-1:1;this.pos.set(n*t.edge(-1.8,.3),-1.1,-1.8),this.yaw=n>0?Js:0,this.way=[ae(n*.85,-1.15,-1.7),ae(-.2*n,-1,-1.25),ae(-.55,-1.25,-1.6),ae(.45,-1.35,-1.5),ae(-.75,-.8,-1.6),ae(-n*t.edge(-2,.5),-1,-2)],this.m="go"}return}if(this.finT=.95,this.m==="go"){let n=this.toward(this.way[0]);this.go=1,n<.1&&(this.way.shift(),this.t=0,this.way.length?(this.m="pick",this.T=G(5,11),this.at=this.pos.clone(),this.face=G(-Js,Js)):(this.m="out",this.away1=G(5400,14400)))}else{Ba(this,e,this.at,this.face,1.2);let n=this.t%3.4;n>2.6?(this.go=.5,this.jawT=n>2.95&&n<3.08?.9:0,this.gillT=n>3.05&&n<3.2?.8:0):this.jawT=this.gillT=0,this.t>this.T&&(this.m="go")}}};var{sin:on,cos:Rs,PI:Vi,max:x0,min:Ga,abs:y0,atan2:i_,asin:s_}=Math,zn=ae(),Ha=ae(),vh=ae(),Zn=24,fi=-.82,Ao=.44;function _0(i){let e=Array.from({length:Zn},(q,Me)=>ae(fe(fi,Ao,Me/(Zn-1)),0,0)),t=Array.from({length:Zn},()=>new De),n={uP:{value:e},uA:{value:t},uAir:{value:1},uPh:{value:new De}},s=`uniform vec3 uP[${Zn}];uniform vec2 uA[${Zn}];`,r=`
    float k=clamp((q.x-(${fi}))/${(Ao-fi).toFixed(3)},0.,1.)*${(Zn-1).toFixed(1)};int i=int(min(k,${(Zn-2).toFixed(1)}));float w=k-float(i);
    vec2 a=mix(uA[i],uA[i+1],w);vec2 c=cos(a),s=sin(a);vec3 e=vec3(-q.y*s.x,q.y*c.x,q.z);e=vec3(e.x*c.y+e.z*s.y,e.y,-e.x*s.y+e.z*c.y)+mix(uP[i],uP[i+1],w);
    vec3 m=vec3(n.x*c.x-n.y*s.x,n.x*s.x+n.y*c.x,n.z);m=vec3(m.x*c.y+m.z*s.y,m.y,-m.x*s.y+m.z*c.y);P=(M*vec4(e,1.)).xyz;N=mat3(M)*m;`,o=new at,a=new at,h=new at;a.add(h),o.add(a);let l=Ct+`uniform float uAir;varying vec3 vT;
    float kk(float f,float fw){return clamp(1.5-fw*f*1.25,0.,1.);}
    // Hair height at a point of the skin (metres along and across the hair), 0.5 where a pixel holds many hairs
    float hairs(float lay,float rg,float sg,float fw){float a=vn(vec3(lay*36.,rg*190.,sg)),b=vn(vec3(lay*58.,rg*520.,sg+3.)),c=vn(vec3(lay*90.,rg*1250.,sg+9.));
      return .5+(a-.5)*.42*kk(190.,fw)+(b-.5)*.62*kk(520.,fw)+(c-.5)*.60*kk(1250.,fw);}`,u=`vec3 T1=normalize(vT+N*(.10+.30*(hair-.5))),T2=normalize(vT-N*(.12+.30*(hair-.5)));float th1=dot(T1,H1),th2=dot(T2,H1);
      vec3 S1=sunAt(vW)*max(dot(N,uSun)+.25,0.),K1=uSkyCol*down(vW.y)*skyVis(vW);float up=pow(max(N.y,0.),2.);
      float ax=dot(vT,normalize(V+vec3(0.,1.,0.))),k1=pow(1.-min(th1*th1,1.),42.),k2=pow(1.-min(th2*th2,1.),11.),k3=pow(1.-min(ax*ax,1.),9.);
      c+=vX.x*ao*(S1*(k1*.035+k2*.32*alb)+K1*up*k3*(.030+.030*uAir+.50*alb));`,f=14,m=Jn([[-.5,0,.02,.018,.034],[-.468,.002,.034,.032,.048],[-.425,.005,.06,.056,.078],[-.37,.008,.086,.08,.106],[-.3,.009,.107,.1,.128],[-.21,.008,.12,.114,.138],[-.11,.005,.122,.12,.138],[-.01,.001,.115,.119,.129],[.08,-.002,.102,.11,.116],[.15,-.003,.089,.099,.103],[.21,0,.081,.09,.096],[.26,.004,.077,.085,.092],[.3,.003,.071,.08,.085],[.335,-.002,.06,.072,.072],[.365,-.008,.048,.064,.059],[.385,-.012,.041,.057,.051],[.398,-.014,.034,.049,.044],[.405,-.016,.023,.036,.032],[.4085,-.017,.011,.019,.017],[.4095,-.0175,3e-4,3e-4,3e-4]],60,8,.94);{let q=m.attributes.position,Me=m.attributes.normal,de=[[-.275,-.04,.105,.105,.07,.06,.021],[-.165,-.07,.11,.03,.06,.05,-.007],[.085,-.05,.095,.06,.06,.05,.01],[.165,.07,.03,.035,.05,.09,-.007],[.285,-.036,.075,.042,.042,.04,.012],[.332,.042,.042,.02,.014,.022,.005],[.343,.024,.062,.012,.01,.02,-.0045],[.374,.022,.045,.024,.018,.02,-.007],[.396,-.022,.032,.016,.018,.022,.006],[.402,-.04,0,.014,.02,.006,-.005],[.38,-.066,0,.024,.016,.03,-.005]];for(let be=0;be<q.count;be++){let I=q.getX(be),F=q.getY(be),E=y0(q.getZ(be)),S=0;for(let[W,$,le,J,ne,te,pe]of de)S+=pe*Math.exp(-(((I-W)/J)**2+((F-$)/ne)**2+((E-le)/te)**2));q.setXYZ(be,I+Me.getX(be)*S,F+Me.getY(be)*S,q.getZ(be)+Me.getZ(be)*S)}m.computeVertexNormals()}let c=(q,Me)=>{let de=m.attributes.position,be=ae(),I=9;for(let F=0;F<de.count;F++)if(de.getZ(F)>0){let E=(de.getX(F)-q)**2+(de.getY(F)-Me)**2;E<I&&(I=E,be.set(de.getX(F),de.getY(F),de.getZ(F)))}return be},v=(q,Me)=>Tn(q,"sh",1,Array.from({length:Me},(de,be)=>1-be/(Me-1))),p=q=>{let Me=new pt;for(let de=0;de<q.count;de++)q.setMatrixAt(de,Me);return q.frustumCulled=!1,q};v(m,f);let g=p(new ri(m,qe({uniforms:n,a2c:!0,side:Fi,vd:s+"uniform vec2 uPh;varying vec3 vT;attribute float sh;",fd:l,v:`vec3 q=p;float len=mix(.0125,.0030,smoothstep(.19,.35,p.x))*smoothstep(-.505,-.43,p.x)*mix(1.,1.35,smoothstep(.5,.9,uv.y));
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
      N=bump(N,vW,.0012*hair+.0013*lock_,1.);gl=.08;ao=mix(.52,1.,sh);sil=(.015+.075*uAir)*(1.-.7*face)*smoothstep(.2,.9,hair*.5+lock_*.5);vec3 H1=normalize(uSun+V);`,post:u}),f));a.add(g);let d=new Fe(Jn([[-.812,0,.0012,.0012,.006],[-.8,0,.0035,.0035,.034],[-.765,0,.0055,.0055,.056],[-.7,0,.008,.0075,.066],[-.63,0,.0105,.0095,.063],[-.565,0,.014,.012,.053],[-.515,0,.018,.0155,.042],[-.47,0,.024,.021,.038]],48,8,.8),qe({uniforms:n,bulk:2,vd:s,v:`vec3 q=p;${r}`,fd:Ct,f:`vec2 h=vec2(vL.x*165.,vL.z*205.);h.y+=.5*mod(floor(h.x),2.);vec2 ce=fract(h)-.5;float fa=clamp(1.3-1.1*max(fwidth(h.x),fwidth(h.y)),0.,1.),sc=mix(.7,smoothstep(.54,.32,max(abs(ce.x),abs(ce.y)*1.05)),fa);
      float n=fbm(vL*38.);alb=mix(vec3(.026,.023,.021),vec3(.052,.046,.041),sc)*(.65+.7*n);alb=mix(alb,vec3(.080,.047,.026),smoothstep(-.540,-.485,vL.x+.020*fbm(vec3(vL.x*50.,vL.z*260.,vL.y*90.))));N=bump(N,vW,.0010*sc*fa+.0022*n,1.);gl=.50;`}));a.add(d);let _=.28,b=(q,Me,de,be)=>(q.position.set(Me-_,de,be),h.add(q),q),x=(q,Me,de,be,I,F,E)=>{let S=b(new Fe(new Ki(.5,20,14),q),Me,de,be);return S.scale.set(I,F,E),S},A=Co("vec3(.020,.010,.005)","r-.80"),T=qe({bulk:2,fd:Ct,f:"float n=fbm(vL*26.),w=vn(vL*34.);alb=vec3(.020,.017,.016)*(.7+.7*n);N=bump(N,vW,.0007*w,1.);gl=.75;"}),R=qe({f:"alb=vec3(.003);gl=.2;"}),w=qe({f:"alb=vec3(.10,.085,.07);gl=.4;"}),M=qe({fd:Ct,f:"float h=vn(vL*vec3(24.,9.,24.));alb=mix(vec3(.030,.020,.015),vec3(.075,.045,.026),h)*smoothstep(-.15,.5,vL.y+.35);N=bump(N,vW,.0012*h,1.);gl=.12;"});x(T,.401,.004,0,.03,.028,.036),x(T,.4075,-.008,0,.013,.024,.015);for(let q of[-1,1]){x(T,.403,0,q*.0135,.023,.022,.02),x(R,.4128,5e-4,q*.0125,.008,.007,.0085);let Me=c(.34,.0245),de=b(Ro(.0084,A),.34,.0245,q*(Me.z-.0018));de.rotation.y=q<0?Vi-.4:.4;let be=c(.268,.066),I=b(new Fe(new Ki(.5,22,14),M),.264,be.y+.003,q*(be.z+.001));I.scale.set(.031,.037,.013),I.rotation.set(q*.5,q*-.6,.4);for(let E=0;E<9;E++){let S=E%3,W=E/3|0,$=c(.392-.006*W,-.018-.008*S),le=new Nt(3,8,4,ne=>fe(95e-5,3e-4,ne),w),J=.04+.012*W;le.pts[0].set($.x-_,$.y,q*($.z-.001)),le.pts[1].set($.x-_-J*.35,$.y-.004-.004*S,q*($.z+J*.55)),le.pts[2].set($.x-_-J*1.05,$.y-.01-.01*S,q*($.z+J*.85)),le.update(),h.add(le)}let F=x(qe({f:"alb=mix(vec3(.46,.17,.030),vec3(.60,.33,.10),smoothstep(-.4,.4,vL.y));gl=.6;"}),.3985,-.048,q*.0036,.006,.019,.0068);F.rotation.z=-.1}let y=(q,Me,de,be,I)=>{let F=new Nt(q,Me,20,de,null);v(F.geometry,7);let E={uK:{value:ae(be,I[0],I[1])}},S=p(new ri(F.geometry,qe({uniforms:{...n,...E},a2c:!0,vd:"uniform vec3 uK;varying vec3 vT;attribute float sh;",fd:l+"uniform vec3 uK;",v:"float len=uK.x*mix(1.,.25,uv.y);P=(M*vec4(p+n*len*sh,1.)).xyz;vX=vec4(sh,len,0.,0.);vT=normalize(cross(N,vec3(0.,0.,1.))+vec3(-.2,-.3,0.));",f:`float sh=vX.x,ring=vUv.x*uK.z,fw=min(fwidth(ring),.02),lay=vUv.y*uK.y+sh*vX.y*1.4,hair=hairs(lay,ring+.004*vn(vec3(lay*20.,ring*60.,1.)),2.,fw);alpha=sh<.01?1.:smoothstep(-.10,.13,(hair-.5)*1.5+.56-sh*.86);if(alpha<.04)discard;
        alb=mix(vec3(.040,.025,.016),mix(vec3(.092,.054,.030),vec3(.036,.026,.021),smoothstep(.45,.95,vUv.y)),smoothstep(.05,.85,sh))*(.80+.42*hair);N=bump(N,vW,.0010*hair,1.);gl=.10;ao=mix(.55,1.,sh);vec3 H1=normalize(uSun+V);`,post:u}),7));return o.add(S),F},C=qe({bulk:2,fd:Ct,f:"float n=fbm(vW*0.+vL*vec3(150.,150.,150.)),w=sin(vL.x*900.)*clamp(1.4-fwidth(vL.x)*700.,0.,1.);alb=vec3(.030,.024,.021)*(.65+.8*n);N=bump(N,vW,.0005*n+.00016*w,1.);gl=.42;"}),L=qe({f:"float k=abs(fract(vUv.x+.5)-.5);alb=mix(vec3(.030,.024,.021),vec3(.052,.040,.034),smoothstep(.1,.4,k));tr=vec3(.050,.026,.016)*smoothstep(.12,.4,k);gl=.35;"}),B=(q,Me,de,be,I,F,E)=>{let S=[],W=new at,$=J=>q*(1-.13*J*J)*(J<-.6?.9:1);for(let J=0;J<5;J++){let ne=J/2-1,te=ne*Me,pe=$(ne),_e=new Nt(6,22,10,he=>he<.86?fe(be,be*.66,he/.86)*(1+.13*on(he*20)):be*.5*(1-(he-.86)/.14)+4e-4,null,.92);_e.pts.forEach((he,Ae)=>{let Pe=Ae/5*(1+I);he.set(Rs(te)*pe*Pe,-de*q*Pe*Pe+(Pe<.95?be*.35:0),on(te)*pe*Pe)}),_e.update(),S.push(_e.geometry)}let le=Jn(E.map(([J,ne,te,pe,_e])=>[J*q,ne*q,te*q,pe*q,_e*q]),20,4);return W.toes=new Fe(Xn([...S,le]),C),W.web=new Fe(Rr(5,q*.97,Me,de,F),L),W.add(W.toes,W.web),o.add(W),W},D=[-1,1].map(q=>({s:q,leg:y(4,18,Me=>fe(.05,.0165,Qe(Me,0,.8)),.007,[.18,.15]),foot:B(.158,.48,.12,.0098,.1,.13,[[-.1,.02,.02,.02,.03],[-.05,.02,.085,.075,.095],[.08,.02,.085,.07,.125],[.26,.01,.06,.05,.15],[.42,-.01,.03,.03,.12],[.5,-.02,.008,.008,.06]])})),O=[-1,1].map(q=>({s:q,leg:y(4,16,Me=>fe(.026,.0115,Qe(Me,0,.85)),.006,[.12,.1]),foot:B(.043,.55,.62,.004,.26,.7,[[-.16,.02,.04,.04,.06],[-.08,.02,.15,.14,.19],[.12,0,.14,.12,.25],[.34,-.06,.1,.09,.22],[.44,-.1,.02,.02,.1]])})),k=new at,V=qe({fd:Ct,f:"float n=fbm(vec3(vUv.x*5.,vL.x*60.,vL.z*60.));alb=mix(vec3(.075,.062,.045),vec3(.17,.15,.115),n);float cut_=smoothstep(.030,.018,vUv.y)*step(.5,vX.x+1.);alb=mix(alb,vec3(.52,.40,.22),cut_);N=bump(N,vW,.0016*n,1.);gl=.15;"}),H=qe({f:"alb=vec3(.060,.040,.028);gl=.2;"}),j=new Nt(6,60,12,q=>fe(.0125,.0035,q)*(q<.03?fe(.35,1,q/.03):1),V);[[0,0,0],[-.17,.01,.028],[-.35,-.004,.044],[-.53,.02,.078],[-.72,.03,.088],[-.92,.062,.12]].forEach((q,Me)=>j.pts[Me].set(...q)),j.update(),k.add(j);let se=[];for(let q=0;q<9;q++){let Me=.3+.075*q,de=q*2.4,be=j.curve.getPoint(Me,ae()),I=fe(.26,.12,(Me-.3)/.7),F=new Nt(3,14,6,S=>fe(.003,.0011,S),H),E=ae(-.8,.5*on(de)+.12,.5*Rs(de)).normalize();F.pts[0].copy(be),F.pts[1].copy(be).addScaledVector(E,I*.5).add(ae(-.02,.01,0)),F.pts[2].copy(be).addScaledVector(E,I).add(ae(-.05,.012,0)),F.update(),k.add(F);for(let S=0;S<5;S++){let W=new zt(1,1,6,4),$=W.attributes.position,le=G(.04,.062);for(let ne=0;ne<$.count;ne++){let te=$.getX(ne)+.5,pe=$.getY(ne)*2,_e=.36*le*Math.pow(on(Vi*Ga(1,.04+te*.95)),.72);$.setXYZ(ne,te*le,.1*le*pe*pe-.16*le*te*te,pe*_e)}let J=new pt().makeRotationFromEuler(new hn(G(-.7,.7),Vi+G(-1,1),G(-.4,.4),"YZX")).setPosition(F.curve.getPoint(.28+.18*S,ae()));W.applyMatrix4(J),W.computeVertexNormals(),se.push(W)}}let Z={uLeaf:{value:ae(.05,.092,.018)}},Q=new Fe(Xn(se),qe({uniforms:Z,fd:"uniform vec3 uLeaf;",vd:"",v:"vec3 q=p;q.y+=.006*sin(uTime*5.+p.x*30.);P=(M*vec4(q,1.)).xyz;",f:"float r=abs(vUv.y-.5);alb=uLeaf*(.75+.5*fbm(vL*60.));alb=mix(alb,uLeaf*1.7,smoothstep(.05,.01,r)*.5);tr=uLeaf*.55;gl=.25;"}));k.add(Q),k.position.set(.386-_,-.046,0),h.add(k),k.visible=!1;let K=new Nt(6,48,16,q=>(.0165+.0016*on(q*31)+.0012*on(q*53+1))*(q<.08?.45+.55*Math.sqrt(q/.08):q>.88?.25+.75*Math.sqrt((1-q)/.12):1),qe({fd:Ct,f:"vec2 h=vec2(vUv.x*5.,vUv.y*11.);h.x+=.5*mod(floor(h.y),2.);float n=fbm(vL*55.),d=length((fract(h)-.5)*vec2(1.,1.5))+.25*(n-.5),sc=smoothstep(.30,.20,d);alb=mix(vec3(.095,.062,.034),vec3(.045,.030,.018),sc)*(.55+.9*n);N=bump(N,vW,.0022*n-.0016*sc,1.);gl=.15;"}));[[.01,-.004,-.115],[.012,.002,-.06],[0,0,0],[-.008,-.007,.055],[-.004,-.002,.105],[-.022,.01,.15]].forEach((q,Me)=>K.pts[Me].set(...q));for(let q=0;q<11;q++){let Me=K.curve.getPoint(.1+.078*q,ae()),de=G(.035,.085),be=new Nt(4,10,5,F=>fe(.0013,4e-4,F),H),I=G(-.7,.7);be.pts.forEach((F,E)=>F.set(Me.x-de*E/3*.8,Me.y-.012-de*(E/3)**1.4*.55,Me.z+I*de*E/3)),be.update(),K.add(be)}K.update(),K.position.set(.398-_,-.046,0),h.add(K),K.visible=!1,dn(o,0,1),g.layers.enable(2),d.layers.enable(2),o.visible=!1;let N={L:.55,group:o,hidden:!0,pos:ae(9,-1,-3),yaw:0,pitch:0,roll:0,v:0,w:0,pv:0,m:"away",t:0,stroke:0,air:1,plan:[],n:0,hp:0,hy:0,wag:0,tp:0,tw:0,arch:0,dig:0,top:0,fold:1,kick:0,scareT:0,rear:{L:.5,pos:ae(0,50,0),hidden:!0}},ve={cross:q=>[["swim",ae(q*.75,-1.1,-1.72)],["swim",ae(-q*.1,-1.32,-1.58)],["swim",ae(-q*.9,-1.02,-1.85)]],carry:q=>[["swim",ae(q*.7,-.92,-1.8)],["swim",ae(-q*.25,-1.06,-1.62)],["swim",ae(-q*1,-1.12,-1.95)]],dig:q=>{let Me=i.here.nest?.85:q*.42;return[["swim",ae(Me+q*.8,-1.35,-2.45)],["swim",ae(Me,0,-2.72)],["dig",G(7,10)],["swim",ae(Me-q*.95,-1.15,-1.95)]]},surface:q=>[["float",ae(q*.3,0,-1.72)],["dive"],["swim",ae(-q*.5,-1.05,-1.72)]],slap:q=>[["float",ae(q*.22,0,-1.78)],["slap"],["swim",ae(-q*.45,-1.1,-1.8)]]},Y=()=>i.iced?{carry:.6,cross:.25,dig:.15}:i.autumn?{carry:.6,surface:.15,dig:.15,cross:.1}:{surface:.3,dig:.3,cross:.25,carry:.11,slap:.04},ee=()=>{let q=Math.random();for(let[Me,de]of Object.entries(Y()))if((q-=de)<0)return Me;return"cross"},oe=()=>{let q=N.plan.shift();if(N.t=0,!q){N.m="leave";return}N.m=q[0],q[1]?.isVector3?N.to=q[1]:N.T=q[1]},we=q=>{let Me=N.s=q==="dig"&&i.here.nest||Math.random()<.5?1:-1,de=ve[q](Me),be=de[0][1].z-.12,I=de[0][0]==="float";N.kind=q,N.plan=de,N.pos.set(Me*i.edge(be,.55),I?-.075:de[0][1].y-.05,be),N.yaw=Me>0?Vi:0,N.pitch=N.roll=N.w=N.pv=0,N.v=.5,N.air=I?1:.45,N.top=I?1:0,N.fast=0,N.hidden=!1,o.visible=!0,k.visible=q==="carry",k.scale.z=Me>0?-1:1,Q.visible=i.leafy,Z.uLeaf.value.set(...i.autumn?[.2,.125,.02]:[.05,.092,.018]),K.visible=!1,oe()},ye=()=>{N.m="away",N.hidden=!0,o.visible=!1,N.pos.set(9,-1,-3)};N.away=ye,N.call=q=>{if(N.m!=="away")return;let Me=Object.keys(Y());we(q||Me[N.n++%Me.length])},N.startle=()=>{N.m==="float"?(N.plan=[["swim",ae(-N.s*.45,-1.1,-1.8)]],N.m="slap",N.t=0,N.fast=1):["away","slap","dive","leave"].includes(N.m)||(N.fast=1,N.plan=[],oe())};let xe=ae(),Ve=new De,U=(q,Me,de,be)=>{let I=Ie((q-fi)/(Ao-fi),0,1)*(Zn-1),F=Ga(Zn-2,I|0),E=I-F,S=fe(t[F].x,t[F+1].x,E),W=fe(t[F].y,t[F+1].y,E),$=-Me*on(S),le=Me*Rs(S);return be.set($*Rs(W)+de*on(W),le,-$*on(W)+de*Rs(W)).add(xe.copy(e[F]).lerp(e[F+1],E))};function Ze(q,Me){let de=(Ao-fi)/(Zn-1),be=Math.round(-fi/de),I=F=>{let E=t[F].x,S=t[F].y;return xe.set(Rs(E)*Rs(S),on(E),-Rs(E)*on(S))};for(let F=0;F<Zn;F++){let E=fi+F*de;t[F].set(q(E),Me(E))}e[be].set(fi+be*de,0,0);for(let F=be+1;F<Zn;F++)e[F].copy(e[F-1]).addScaledVector(I(F).add(I(F-1).clone()).normalize(),de);for(let F=be-1;F>=0;F--)e[F].copy(e[F+1]).addScaledVector(I(F).add(I(F+1).clone()).normalize(),-de)}N.step=q=>{if(N.m==="away"){Math.random()<q/3600*fe(1/10,1/3,Qe(i.dark,.3,.7))*(i.iced?.5:1)&&we(ee());return}N.t+=q;let Me=null,de=.64,be=null,I=1.05,F=0,E=0,S=0,W=0,$=0,le=.95,J=.35;if(N.fast&&(de=1.25,I=2.1,le=1.8),N.m==="float")$=1,de=N.fast?.9:.46,I=1.25,Me=N.to,be=.02,F=.26,S=.04,(N.pos.x-N.to.x)*N.s<0&&oe();else if(N.m==="slap"){if($=1,de=.3,be=.02,F=.2,S=N.t<.42?1.25*Qe(N.t,0,.34):-.45,J=.05,N.t>.47&&!N.hit){N.hit=1;let z=U(-.66,0,0,zn).applyMatrix4(a.matrixWorld);rn(z.x,z.z,5),rn(z.x+.1,z.z-.05,3);for(let me=0;me<110;me++){let Ce=G();i.fx.add(ae(z.x+G(-.16,.16),-.03-.34*Ce*Ce,z.z+G(-.1,.1)),ae(G(-.3,.3),G(-1.3,-.2),G(-.2,.2)),.0062*G(.3,1.5),12,0)}i.scare(ae(z.x,-.1,z.z),1.9)}N.t>.62&&(N.hit=0,N.m="dive",N.t=0,N.fast=1)}else if(N.m==="dive")de=N.fast?1.3:.85,I=1.7,be=-.95*(1-.35*Qe(N.t,.9,1.5)),F=-.35*(1-Qe(N.t,.5,1.2)),S=.25*(1-Qe(N.t,.3,1)),N.dove||(N.dove=1,rn(N.pos.x,N.pos.z,2.6),i.fx.bubbles(ae(N.pos.x,-.08,N.pos.z),34,.15,.005)),N.t>1.5&&(N.dove=0,oe());else if(N.m==="swim")Me=N.to,N.plan[0]?.[0]==="dig"&&(Me.y=ot(Me.x,Me.z)+.3,N.pos.distanceTo(Me)<.45&&(de=.34)),(N.pos.distanceTo(Me)<.24||(N.pos.x-Me.x)*N.s<-.05||N.t>14)&&oe();else if(N.m==="dig"){de=0,W=1,I=.55,be=-.52,F=-.34+.07*on(N.t*5.2),E=.22*on(N.t*1.7),S=.2;let z=U(.43,-.02,0,zn).applyMatrix4(a.matrixWorld),me=ot(z.x,z.z);N.pos.y+=Ie(me+.012-z.y,-.4,.4)*He(q,.5),N.t>.8&&G()<q*13&&i.fx.silt(ae(z.x+G(-.08,.08),me+.02,z.z+G(-.05,.08)),1,.095),G()<q*1.2&&i.fx.bubbles(z,2,.02,.002),N.t>N.T-1.2&&!K.visible&&!k.visible&&(K.visible=!0,i.fx.silt(ae(z.x,me+.02,z.z),7,.07)),N.t>N.T&&oe()}else if(Me=vh.set(-N.s*i.edge(-2.3,1.6),N.kind==="dig"?-.8:-1,-2.3).clone(),y0(N.pos.x)>i.edge(N.pos.z,.95)||N.t>25)return ye();let ne=N.yaw,te=be??0;Me&&(zn.copy(Me).sub(N.pos),ne=i_(-zn.z,zn.x),be===null&&(te=Ie(s_(Ie(zn.y/x0(.05,zn.length()),-1,1)),-.7,.6)));let pe=Ie(ki(ne-N.yaw)*1.7,-le,le);N.w+=(pe-N.w)*He(q,.35),N.yaw+=N.w*q,N.pv+=((te-N.pitch)*3-N.pv)*He(q,.18),N.pitch+=N.pv*q,N.roll+=(Ie(-N.w*.3,-.45,.45)*(1-$)-N.roll)*He(q,.4);let _e=$||N.fast?1:0;N.alt=fe(N.alt??_e,_e,He(q,.3)),N.stroke+=I*q;let he=N.stroke%1,Ae=he<.36?on(he/.36*Vi):0;N.v+=(de*(N.alt>.5?1:.72+1.15*Ae)-N.v)*He(q,.24),Eo(N.yaw,N.pitch,Ha),N.pos.addScaledVector(Ha,N.v*q),N.top+=($-N.top)*He(q,.2),$?N.pos.y+=(-.075+.005*on(N.t*2.1)-N.pos.y)*He(q,.3):(Oi(N.pos,W?.08:.15,vh,N.m==="dive"?-.12:.02),N.pos.addScaledVector(vh,Ga(1,q*5)));let Pe=(z,me,Ce)=>N[z]+=(me-N[z])*He(q,Ce);Pe("hp",F+Ie(N.pv*.25,-.3,.3),.25),Pe("hy",E+Ie(N.w*.35,-.4,.4)+(W?0:.07*on(N.t*1.1+N.s)),.3),Pe("tp",S+Ie(N.pv*.5,-.4,.4),Ga(J,.12)),Pe("wag",$||W?.03:.17*Ga(1,N.v/.6),.5),Pe("tw",Ie(-N.w*.55,-.6,.6),.25),Pe("arch",($?.06:.13)+(1-N.alt)*.13*Ae+W*.26,.15),Pe("dig",W,.4),Ze(z=>z>0?N.hp*Qe(z,.08,.25):N.arch*Qe(-z,.02,.4)-N.tp*Qe(-z,.44,.6)+.22*N.tp*Qe(-z,.6,.82)+N.wag*Qe(-z,.4,.74)*on(N.stroke*2*Vi+.4-5*(-z-.42)),z=>z>0?N.hy*Qe(z,.06,.25):N.tw*.55*Qe(-z,0,.42)+N.tw*Qe(-z,.45,.8)),Wa(a,N.pos,N.yaw,N.pitch,N.roll),U(_,0,0,h.position);let Ue=(_-fi)/(Ao-fi)*(Zn-1)|0;h.rotation.set(0,t[Ue].y,t[Ue].x,"YZX"),a.updateMatrixWorld();let Ee=(z,me,Ce,Le)=>U(me,Ce,Le,z).applyMatrix4(a.matrixWorld),et=(z,me,Ce,Le,Se)=>{let ge=Ie((me-fi)/(Ao-fi),0,1)*(Zn-1)|0;z.quaternion.copy(a.quaternion).multiply(Oe.setFromEuler(Ge.set(0,t[ge].y,t[ge].x,"YZX"))).multiply(Oe.setFromEuler(Ge.set(Se,Ce,Le,"YZX")))};for(let{s:z,leg:me,foot:Ce}of D){let Le=(N.stroke+(z>0?.5*N.alt:0))%1,Se=Le<.36,ge=Se?Le/.36:Le<.58?1:1-Qe(Le,.58,1),We=Se?.5-.5*Rs(ge*Vi):ge,tt=W?.35:1,ht=fe(.55,We,tt),vt=Se?1:Le<.58?.62:.34,pi=Se?on(ge*Vi):0,Qn=fe(-.225,-.475,ht),el=fe(-.15,-.07,ht)-.03*N.top*(1-ht),hs=z*(fe(.1,.092,ht)+.042*pi);Ee(me.pts[0],-.265,-.03,z*.058),Ee(me.pts[1],fe(-.232,-.305,ht),fe(-.078,-.062,ht),z*.08),Ee(me.pts[2],fe(-.232,-.385,ht),fe(-.118,-.072,ht),z*(.096+.02*pi)),Ee(me.pts[3],Qn,el,hs),me.up.set(0,1,0).applyQuaternion(a.quaternion),me.update(),Ce.position.copy(me.pts[3]),et(Ce,Qn,Vi+z*.16,fe(Se?-1.35:-.7,.06,ht),z*(Se?.2:.55)),Ce.scale.set(1,1,vt),Pe("kick",Ae,.1)}for(let{s:z,leg:me,foot:Ce}of O){let Le=N.dig,Se=.5+.5*on(N.t*12+(z>0?Vi:0)),ge=K.visible&&!W?1:0,We=fe(fe(.238,.3,ge),fe(.31,.4,Se),Le),tt=fe(fe(-.099,-.094,ge),fe(-.15,-.1,Se),Le),ht=z*fe(fe(.029,.042,ge),.038,Le);Ee(me.pts[0],.075,-.045,z*.062),Ee(me.pts[1],fe(.105,.12,Le),fe(-.07,-.1,Le),z*.072),Ee(me.pts[2],fe(.18,.22,Le),fe(-.092,-.138,Le),z*fe(.056,.058,Le)),Ee(me.pts[3],We,tt,ht),me.update(),Ce.position.copy(me.pts[3]),et(Ce,We,z*.15,fe(-.1,-.9,Le),0),Ce.scale.set(1,1,fe(.62,1,Le))}if(N.rear.pos.copy(Ee(vh,-.38,0,0)),N.rear.hidden=!1,$?N.air=1:(N.air=x0(.05,N.air-q*.055),G()<q*(2+34*N.air*N.air)&&(Ee(zn,G(-.42,.3),G(.05,.1),G(-.09,.09)),i.fx.add(zn,ae(Ha.x*.15,.1,Ha.z*.15),G(9e-4,.003),9,0)),N.t%5.5<q&&N.m!=="dig"&&i.fx.bubbles(Ee(zn,.43,0,0),5,.012,.003)),n.uAir.value=N.air,n.uPh.value.x=(n.uPh.value.x+q*(4+9*N.v))%(2*Vi),n.uPh.value.y=.001+.0022*N.kick,$&&G()<q*2.2&&rn(N.pos.x+Ha.x*G(-.4,.35),N.pos.z,.9),(N.scareT-=q)<0){N.scareT=.35,Ee(zn,.3,0,0),(!W||N.t<1)&&(i.fry.scare(zn,.42),i.perch.scare(zn,.5));for(let z of i.bass)z.pos.distanceTo(zn)<.5&&!(z.shy>i.t)&&(z.shy=i.t+4,z.flee(zn,.4))}};let Oe=new Ln,Ge=new hn;return N}var{sin:rt,cos:gn,PI:gt,hypot:xh,max:Po,min:ls,exp:r_,abs:Ps,sqrt:X3,atan2:Io,pow:Xa,sign:b0}=Math,yt=ae(),Cn=ae(),Mi=ae();function Jn(i,e=36,t=6,n=1){let s=[],r=[],o=[],a=[],h=(u,f,m,c,v)=>.5*(2*f+(m-u)*v+(2*u-5*f+4*m-c)*v*v+(3*f-u-3*m+c)*v**3);for(let u=0;u<i.length-1;u++)for(let f=0;f<t;f++)a.push(i[0].map((m,c)=>h(i[Po(0,u-1)][c],i[u][c],i[u+1][c],i[ls(i.length-1,u+2)][c],f/t)));a.push(i.at(-1)),a.forEach(([u,f,m,c,v],p)=>{for(let g=0;g<e;g++){let d=g/e*2*gt,_=gn(d),b=rt(d);s.push(u,f+(_>0?m*Xa(_,n):-c*Xa(-_,n)),Po(v,0)*b0(b)*Xa(Ps(b),n)),r.push(p/(a.length-1),1-Ps(d/gt-1))}if(p)for(let g=0;g<e;g++){let d=(p-1)*e+g,_=(p-1)*e+(g+1)%e;o.push(d,_,d+e,_,_+e,d+e)}});let l=new it;return l.setAttribute("position",new Ne(s,3)),l.setAttribute("uv",new Ne(r,2)),l.setIndex(o),l.computeVertexNormals(),l}function Rr(i,e,t,n=.15,s=.22){let r=[],o=[],a=[],h=(i-1)*8,l=6;for(let f=0;f<=h;f++)for(let m=0;m<=l;m++){let c=f/h*2-1,v=m/l,p=Ps(f/8%1-.5)*2,g=e*(1-.12*c*c)*(1-s*(1-p*p)),d=c*t;r.push(gn(d)*g*v,-n*e*v*v,rt(d)*g*v),o.push(f/8,v)}for(let f=0;f<h;f++)for(let m=0;m<l;m++){let c=f*(l+1)+m,v=c+l+1;a.push(c,v,c+1,v,v+1,c+1)}let u=new it;return u.setAttribute("position",new Ne(r,3)),u.setAttribute("uv",new Ne(o,2)),u.setIndex(a),u.computeVertexNormals(),u}var Sf=(i,e,t)=>`float k=abs(fract(vUv.x+.5)-.5);float t=1.-smoothstep(.07,.17,k);alb=mix(${i},${e},t);tr=${t}*(1.-t);gl=.3;`,Wa=(i,e,t,n,s=0)=>{i.position.copy(e),i.rotation.set(s,t,n,"YZX")},Eo=(i,e,t)=>t.set(gn(i)*gn(e),rt(e),-rt(i)*gn(e)),Co=(i,e)=>qe({bulk:2,f:`float r=length(vL.xy)/.5;float h=${e};vec3 i=${i};alb=mix(vec3(.003),i,smoothstep(.0,.08,h));alb=mix(alb,vec3(.01),smoothstep(.86,.95,r));gl=.9;sil=0.;`}),Ro=(i,e)=>{let t=new Fe(new Ki(.5,20,14),e);return t.scale.setScalar(i*2),t};function o_(i){let e="float stripe(float x,float fw){float w=max(.06,fw);return mix(smoothstep(.5-w,.5+w,abs(fract(x)-.5)*2.),.5,smoothstep(.45,1.1,w));}",t=new at,n=new at,s=`
    float fine=fbm(vec3(vL.x*190.,vL.y*60.,vL.z*60.));`,r=qe({solid:!0,bulk:2,fd:Ct+e,f:s+`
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
    alb*=.8+.35*fine;N=bump(N,vW,.0011*fine,.8);gl=.45;sil=.10*belly;`});n.add(new Fe(Jn([[-.33,.012,.004,.004,.018],[-.29,.008,.014,.016,.05],[-.22,0,.052,.044,.078],[-.12,0,.078,.072,.102],[0,0,.086,.088,.112],[.11,0,.08,.084,.102],[.19,.006,.064,.064,.078],[.245,.016,.044,.044,.05],[.27,.022,.03,.03,.034]],44,7),r));for(let p of[-1,1]){let g=new Fe(Jn([[-.26,.04,.006,.006,.01],[-.16,.036,.034,.03,.016],[0,.026,.048,.044,.018],[.12,.022,.042,.038,.016],[.18,.02,.016,.016,.008]],24,6),r);g.position.z=p*.088,g.rotation.x=-p*.3,n.add(g)}let o=qe({bulk:2,fd:Ct+e,f:s.replace(/vL/g,"vW")+`
    vec3 black=vec3(.010,.016,.014),white=vec3(.74,.73,.68);alb=black;
    float a=vUv.x,t=vUv.y;float ring=stripe(a*34.,min(fwidth(a*34.),.5));
    float col=smoothstep(.40,.43,t)*smoothstep(.62,.59,t)*smoothstep(.06,.12,abs(a-.0))*smoothstep(.06,.12,1.-a);alb=mix(alb,mix(black,white,ring),col);
    float thr=smoothstep(.76,.78,t)*smoothstep(.84,.82,t)*smoothstep(.36,.40,a)*smoothstep(.64,.60,a);alb=mix(alb,mix(black,white,ring),thr);
    float base=smoothstep(.16,.0,t);alb=mix(alb,mix(black,white,stripe(a*40.,min(fwidth(a*40.),.5))),base*smoothstep(.2,.3,a)*smoothstep(.8,.7,a));
    gl=.6;sil=.05;`}),a=new Nt(5,30,20,p=>fe(.052,.03,Qe(p,0,.55))+.004*Qe(p,.8,1),o),h=new at;h.add(new Fe(Jn([[-.05,0,.012,.012,.012],[-.04,.002,.03,.026,.025],[-.012,.005,.036,.031,.029],[.018,.003,.031,.026,.024],[.04,-.002,.018,.017,.014],[.05,-.004,.012,.012,.009]],28,5),qe({bulk:2,f:"alb=vec3(.010,.017,.014);gl=.7;"}))),h.add(new Fe(Jn([[.036,-.004,.015,.014,.01],[.065,-.005,.011,.01,.0072],[.095,-.006,.0066,.007,.0045],[.118,-.007,.0026,.0034,.002],[.126,-.0074,4e-4,6e-4,4e-4]],18,4),qe({bulk:2,f:"alb=vec3(.016,.017,.018);alb=mix(alb,vec3(.002),smoothstep(.0012,.0,abs(vL.y+.006)));gl=.6;"})));let l=Co("vec3(.42,.018,.010)","r-.42");for(let p of[-1,1]){let g=Ro(.0062,l);g.position.set(.018,.008,p*.0215),p<0&&(g.rotation.y=gt),h.add(g)}let u=qe({f:Sf("vec3(.05,.05,.045)","vec3(.022,.024,.024)","vec3(.10,.085,.06)")}),f=qe({bulk:2,f:"alb=vec3(.03,.032,.03);gl=.3;"}),m=[-1,1].map(p=>{let g=new Nt(4,14,10,_=>fe(.013,.0062,_),f,.45),d=new Fe(Rr(3,.105,.52),u);return t.add(g,d),{s:p,leg:g,foot:d}});t.add(n,a,h),dn(t,0,1),n.children[0].layers.enable(2),t.visible=!1;let c={L:.75,group:t,hidden:!0,pos:ae(9,0,-3),yaw:0,pitch:0,roll:0,v:0,w:0,m:"away",t:0,T:G(45,90),stroke:0,face:0,look:0,reach:0,near:!1},v=(p,g=9)=>{c.m=p,c.T=g,c.t=0};return c.call=()=>{c.m==="away"&&(c.T=0)},c.step=p=>{c.t+=p;let g=0,d=c.yaw,_=0,b=0,x=0,A=0,T=.035,R=1;if(c.m==="away"){if(c.hidden=!0,t.visible=!1,i.here.loon&&c.t>c.T&&i.dark<.75){c.s=G()<.5?-1:1;let se=G(-1.55,-2);c.pos.set(c.s*i.edge(se,.6),.035,se),c.yaw=c.s>0?gt:0,c.pitch=0,c.stop=c.s*G(.15,.7),c.peeks=1+(G()*2|0),v("swim",40),t.visible=!0,c.hidden=!1,c.under=!1}return}if(c.m==="swim")g=.34,b=1,d=c.s>0?gt:0,d+=.12*rt(c.t*.8),(c.pos.x-c.stop)*c.s<0&&v("peer",G(3.5,5.5));else if(c.m==="peer")g=.05,b=.35,x=Qe(c.t,0,.5)*Qe(c.T,c.t,c.t+.5>c.T?c.T-.5:c.T),x=ls(Qe(c.t,0,.5),1-Qe(c.t,c.T-.5,c.T)),A=.9*rt(c.t*2.1),c.t>c.T&&(--c.peeks>0?(c.stop-=c.s*.35,v("swim")):v("dive",1.1));else if(c.m==="dive")g=fe(.3,1.35,Qe(c.t,.1,.9)),b=1.8,_=-.95*Qe(c.t,0,.35)*(1-.55*Qe(c.t,.7,1.1)),c.under=!0,c.dove||(c.dove=1,rn(c.pos.x,c.pos.z,2.2),i.fx.bubbles(c.pos.clone().setY(-.05),26,.1,.005)),c.t>c.T&&(c.dove=0,c.way=0,v("hunt",G(9,14)),i.scare(c.pos,1.5,c));else if(c.m==="hunt"){if(b=1.8,R=2.6,!c.prey||c.prey.hidden){let Q=[...i.perch.fish].filter(K=>!K.hidden&&K.pos.distanceTo(c.pos)<3.2&&Ps(K.pos.x)<2.6);c.prey=Q.sort((K,N)=>K.pos.distanceTo(c.pos)-N.pos.distanceTo(c.pos))[0]}let se=c.prey&&c.t>.8?yt.copy(c.prey.pos):yt.set(-c.s*(.2+.9*rt(c.t*.7)),-1.15-.35*rt(c.t*.5),-2-.5*rt(c.t*.9));se.sub(c.pos);let Z=se.length();d=Io(-se.z,se.x),_=Ie(Math.asin(se.y/Po(Z,.01)),-.8,.7),g=1.35,c.reach+=((Z<.6&&c.prey?1:0)-c.reach)*He(p,.08),c.prey&&Z<.42&&(!c.miss&&G()<.45?(i.eat(c.prey),c.fed=1):c.miss=1,i.scare(c.pos,.9,c),Z<.28&&(c.prey=null,c.miss=0)),(c.t>c.T||c.fed&&c.t>5)&&(c.fed=0,c.prey=null,v("leave",9))}else if(c.m==="leave"){b=1.8,g=1.25;let se=yt.set(-c.s*i.edge(-4,1.5),-.7,-4).sub(c.pos);d=Io(-se.z,se.x),_=.06,R=2,(Ps(c.pos.x)>i.edge(c.pos.z,.8)||c.t>c.T)&&(v("away",G(150,330)),c.under=!1)}let w=ki(d-c.yaw),M=Ie(w*2.4,-R,R);c.w+=(M-c.w)*He(p,.22),c.yaw+=c.w*p,c.pitch+=(_-c.pitch)*He(p,.28),c.roll+=(Ie(-c.w*.28,-.8,.8)*(c.under?1:0)-c.roll)*He(p,.3),c.stroke+=b*p;let y=c.stroke%1,C=y<.38?rt(y/.38*gt):0;c.v+=(g*(.8+.75*C*(c.under?1:.4))-c.v)*He(p,.2),Eo(c.yaw,c.pitch,Cn),c.pos.addScaledVector(Cn,c.v*p),c.under?(Oi(c.pos,.13,Mi,-.05),c.pos.addScaledVector(Mi,ls(1,p*8)),G()<p*(5+14*C)&&i.fx.add(yt.copy(c.pos).add(Mi.set(G(-.15,.1),G(.02,.08),G(-.07,.07))),ae(Cn.x*.3,.1,Cn.z*.3),G(.0012,.0042),9,0)):c.pos.y+=(T+.004*rt(c.t*2.2)-c.pos.y)*He(p,.25),c.v>.9&&c.under&&i.fry.scare(c.pos,.6),!c.under&&b&&G()<p*1.4&&rn(c.pos.x-Cn.x*.1,c.pos.z,.7),Wa(n,c.pos,c.yaw,c.pitch,c.roll),n.updateMatrixWorld(),c.face+=(x-c.face)*He(p,.1),c.look+=(A-c.look)*He(p,.15);let L=c.under?0:1,B=c.face,D=c.under?1:0,O=.012*rt(c.stroke*2*gt-.6)*D,k=(se,Z,Q,K)=>se.set(Z,Q,K).applyMatrix4(n.matrixWorld),V=[fe(fe(.27,.4,B),.5+O+.05*c.reach,D),fe(fe(.235,-.055,B),.012,D)],H=[fe(fe(.29,.355,B),.385,D),fe(fe(.12,.085,B),.03,D)],j=c.look*B;k(a.pts[0],.2,.012,0),k(a.pts[1],.275,fe(.036,.024,D),0),k(a.pts[2],H[0],H[1],.01*j),k(a.pts[3],fe(V[0]-.01,V[0]-.045,Po(D,0)),V[1]+fe(-.028+.075*B,0,D),.02*j),k(a.pts[4],V[0],V[1],.03*j),(a.side||(a.side=ae())).set(0,0,1).applyQuaternion(n.quaternion),a.update(),h.position.copy(a.pts[4]),h.rotation.set(c.roll,c.yaw-j*.8,c.pitch*D+fe(0,-.55,B*(1-D)),"YZX");for(let{s:se,leg:Z,foot:Q}of m){let K=(c.stroke+(c.under||se>0?0:.5))%1,N=K<.38,ve=N?K/.38:1-(K-.38)/.62,Y=.5-.5*gn(ve*gt),ee=c.under?1:.45,oe=N?1:.32,we=fe(-.17,-.3,Y),ye=se*(.075+ee*.095*rt(ve*gt)+.02),xe=fe(-.085,-.02,c.under?.8:0)-(c.under?0:.05);k(Z.pts[0],-.2,-.02,se*.055),k(Z.pts[1],-.235,-.04,se*.085),k(Z.pts[2],fe(-.22,we,.5),xe*.7-.01,ye*.9),k(Z.pts[3],we,xe,ye),Z.update(),Q.position.copy(Z.pts[3]),Q.quaternion.copy(n.quaternion).multiply(new Ln().setFromEuler(new hn(se*fe(.2,1.25,ee),-se*.45*ee,gt+fe(1,-.15,Y)*(c.under?.7:1)*-1,"YXZ"))),Q.scale.set(1,1,oe)}},c}function a_(i){let e=new at,t=new at,n=1,s=qe({solid:!0,bulk:2,fd:Ct,f:`
    vec2 q=vL.xz*vec2(1.,1.);float r=vUv.y;
    // Scutes: a row down the middle, a row on each side and small plates along the rim
    float x=q.x*34.,z=q.y;float lane=smoothstep(.0225,.0240,abs(z));
    float a=abs(fract(x+.5*lane)-.5)*2.;float seam=max(smoothstep(.90,.96,a),smoothstep(.0022,.0010,abs(abs(z)-.0232)));
    float rim=smoothstep(.40,.42,r);float an=atan(q.y,q.x)*12./3.1416;seam=mix(seam,max(smoothstep(.88,.95,abs(fract(an)-.5)*2.),smoothstep(.02,.008,abs(r-.415))),rim);
    alb=mix(vec3(.030,.034,.018),vec3(.055,.056,.026),fbm(vL*70.));alb=mix(alb,vec3(.20,.17,.055),seam*(1.-rim)*.55);
    float arc=smoothstep(.10,.05,abs(length(vec2(fract(an)-.5,(r-.50)*5.))-.30));alb=mix(alb,vec3(.23,.030,.013),rim*arc);alb=mix(alb,vec3(.22,.030,.013),smoothstep(.0016,.0006,abs(z))*(1.-rim)*.6);
    N=bump(N,vW,-.0012*seam,1.);gl=.5;`}),r=Jn([[-.076,.002,.003,.002,.018],[-.068,.002,.013,.004,.04],[-.045,.002,.027,.006,.055],[-.01,.002,.034,.008,.06],[.03,.002,.029,.008,.054],[.058,.002,.017,.006,.039],[.072,.002,.004,.003,.018]],48,6),o=Jn([[-.066,0,.003,.003,.022],[-.05,-.004,.004,.007,.038],[0,-.005,.005,.009,.042],[.045,-.004,.004,.007,.036],[.063,-.001,.003,.003,.02]],30,5);t.add(new Fe(r,s));let a=new Fe(o,qe({bulk:2,f:"float s=max(smoothstep(.0012,.0004,abs(vL.z)),smoothstep(.93,.97,abs(fract(vL.x*30.)-.5)*2.));alb=mix(vec3(.55,.36,.055),vec3(.30,.10,.02),fbm(vL*30.)*.5);alb*=1.-.45*s;gl=.4;"}));a.position.y=-.008,t.add(a);let h=b=>qe({bulk:2,f:`alb=vec3(.026,.030,.017)*(.8+.5*fbm(vW*120.));${b}gl=.35;`}),l="float k=abs(fract(vUv.x*7.)-.5);alb=mix(alb,vec3(.55,.42,.045),smoothstep(.13,.07,k)*.9);",u=new Nt(4,18,14,b=>fe(.0135,.0105,b),h(l)),f=new at;f.add(new Fe(Jn([[-.012,0,.009,.009,.0095],[0,.001,.0112,.0095,.0112],[.012,.001,.0095,.0085,.0095],[.021,-5e-4,.006,.0065,.0062],[.0255,-.001,.002,.003,.0025]],22,5),qe({bulk:2,f:"alb=vec3(.026,.030,.017);float s=smoothstep(.0016,.0008,abs(vL.y+.0008-.12*vL.x))+smoothstep(.0014,.0006,abs(vL.y+.0052));alb=mix(alb,vec3(.58,.44,.05),clamp(s,0.,1.)*step(vL.x,.013));vec2 q=(vL.xy-vec2(-.004,.0045))/vec2(.0055,.0025);alb=mix(alb,vec3(.62,.46,.05),smoothstep(1.1,.8,length(q)));gl=.5;"})));let m=Co("vec3(.50,.40,.06)","max(r-.40,abs(vL.y)*2.-.9*step(.86,abs(vL.x)*2.))");for(let b of[-1,1]){let x=Ro(.0029,m);x.position.set(.0115,.0036,b*.0082),b<0&&(x.rotation.y=gt),f.add(x)}let c=h("float k=smoothstep(.10,.05,abs(vUv.x-.25));alb=mix(alb,vec3(.24,.034,.014),k*.8);"),v=qe({f:Sf("vec3(.045,.045,.024)","vec3(.028,.032,.018)","vec3(.10,.07,.03)")}),p=[[.046,.036,1,0,.034],[.046,-.036,1,.5,.034],[-.046,.034,0,.5,.036],[-.046,-.034,0,0,.036]].map(([b,x,A,T,R])=>{let w=new Nt(3,10,12,y=>fe(A?.0125:.0135,.0085,y),c,.8),M=new Fe(Rr(5,A?.024:.032,.62,.1,.12),v);return e.add(w,M),{x:b,z:x,s:b0(x),front:A,ph:T,len:R,t:w,f:M}}),g=new Fe(Jn([[-.105,-.004,6e-4,6e-4,6e-4],[-.09,-.003,.0024,.0024,.0024],[-.066,0,.006,.006,.006]],12,4),c);t.add(g),e.add(t,u,f),dn(e,0,1),t.children[0].layers.enable(2),e.visible=!1,e.scale.setScalar(n);let d={L:.17,group:e,hidden:!0,pos:ae(9,-1,-3),yaw:0,pitch:0,roll:0,v:0,w:0,m:"away",t:0,T:G(20,45),p:0,ext:1,hy:0};d.call=()=>{d.m==="away"&&(d.T=0)};let _=(b,x=20)=>{d.m=b,d.T=x,d.t=0};return d.sleep=()=>{d.m="sleep",d.t=0,d.pos.set(.98,0,-1.72),d.pos.y=ot(d.pos.x,d.pos.z)+.01,d.yaw=2.5,d.pitch=-.05,d.v=0,d.hidden=!1,e.visible=!0},d.step=b=>{if(d.m==="sleep"&&d.still)return;d.still=d.m==="sleep"&&d.t>2,d.t+=b;let x=0,A=.25,T=.25,R=null,w=null,M=0,y=0;if(d.m==="away"){if(d.hidden=!0,e.visible=!1,i.here.turtle&&d.t>d.T&&i.dark<.8){let V=d.s=G()<.5?-1:1,H=G(-1.5,-2);d.pos.set(V*i.edge(H,.15),G(-1.3,-.9),H),d.yaw=V>0?gt:0,d.way=[ae(V*.75,-1,-1.65),ae(V*.1,-.55,-1.35)],d.plan=["breathe","down","walk","go","exit"],_("go"),e.visible=!0,d.hidden=!1}return}if(d.m==="sleep")A=0,T=0,w=-.05;else if(d.m==="go"){if(R=d.way[0],x=.22,A=1.15,T=1,d.pos.distanceTo(R)<.12||d.t>22){if(d.way.shift(),d.t=0,!d.way.length){let V=d.plan.shift();if(V==="breathe")d.way=[ae(d.pos.x-d.s*.12,-.05,d.pos.z-.1)],_("rise");else if(V==="down"){let H=G(-.7,.7),j=G(-1.5,-1.9);d.way=[ae(H,ot(H,j)+.07,j)],_("go")}else V==="walk"?_("walk",G(12,22)):V==="go"?(d.way=[ae(-d.s*.6,-1.2,-1.7)],_("go")):(d.way=[ae(-d.s*i.edge(-2.2,.4),-1,-2.2)],d.end=1,_("go"));if(V==="exit")d.last=1;else if(d.last){d.last=0,d.way=null,_("away",G(90,220));return}}if(d.last&&!d.way?.length){d.last=0,_("away",G(90,220));return}}if(d.last&&Ps(d.pos.x)>i.edge(d.pos.z,.2)){d.last=0,_("away",G(90,220));return}}else if(d.m==="rise")R=d.way[0],x=.16,A=.9,T=.8,(d.pos.y>-.075||d.t>15)&&(rn(d.pos.x,d.pos.z,.7),_("breathe",G(6,11)));else if(d.m==="breathe")w=.42,A=.28,T=.3,M=1,d.pos.y+=(-.052-d.pos.y)*He(b,.5),d.t>d.T&&(i.fx.bubbles(d.pos.clone().addScaledVector(Eo(d.yaw,.4,ae()),.1),5,.012,.0022),d.way=[ae(d.pos.x-d.s*.3,-.6,d.pos.z-.1)],_("go"));else if(d.m==="walk"){let V=ot(d.pos.x,d.pos.z);d.pos.y+=(V+.036-d.pos.y)*He(b,.4),w=-.04;let H=rt(d.t*.7)>.35;x=H?0:.045,A=H?0:.8,T=.55,y=-.6,R=ae(d.pos.x-d.s*.4,d.pos.y,d.pos.z+.15*rt(d.t*.4)),!H&&G()<b*1.3&&i.fx.silt(ae(d.pos.x,V+.005,d.pos.z),1,.022),d.t>d.T&&(d.way=[ae(d.pos.x-d.s*.4,-1.2,-1.6)],_("go"))}let C=d.yaw,L=0;R&&(yt.copy(R).sub(d.pos),C=Io(-yt.z,yt.x),L=Ie(Math.asin(yt.y/Po(.01,yt.length())),-.6,.7)),w!==null&&(L=w);let B=Ie(ki(C-d.yaw)*1.8,-1,1);d.w+=(B-d.w)*He(b,.4),d.yaw+=d.w*b,d.pitch+=(L-d.pitch)*He(b,.6),d.roll+=(Ie(-d.w*.25,-.4,.4)+.05*rt(d.p*2*gt)-d.roll)*He(b,.3),d.v+=(x-d.v)*He(b,.5),d.p+=A*b,Eo(d.yaw,d.pitch,Cn),d.pos.addScaledVector(Cn,d.v*b),d.m!=="walk"&&d.m!=="sleep"&&(Oi(d.pos,.06,Mi,-.03),d.pos.addScaledVector(Mi,ls(1,b*6))),d.m!=="sleep"&&(d.pos.y+=.006*rt(d.p*4*gt)*b),Wa(t,d.pos,d.yaw,d.pitch,d.roll),t.updateMatrixWorld();let D=(V,H,j,se)=>V.set(H,j,se).applyMatrix4(t.matrixWorld);d.hy+=(.035*M+y*.02-d.hy)*He(b,.4);let O=.01*rt(d.age=(d.age||0)+b*.9),k=d.m==="sleep"?.03:0;D(u.pts[0],.05-k,0,0),D(u.pts[1],.07-k,.002+d.hy*.3,O*.4),D(u.pts[2],.08-k,.003+d.hy*.7,O*.8),D(u.pts[3],.09-k,.003+d.hy,O),u.up.set(0,1,0).applyQuaternion(t.quaternion),u.update(),f.position.copy(u.pts[3]),f.rotation.set(d.roll,d.yaw-O*8,d.pitch+d.hy*5,"YZX");for(let V of p){let H=(d.p+V.ph)%1,j=H<.45?H/.45:1-(H-.45)/.55,se=.5-.5*gn(j*gt),Z=H<.45,Q=T,K=V.front?fe(.9,-.75,se)*Q+.15*(1-Q):fe(.25,-1.25,se)*Q-.5*(1-Q),N=V.x+rt(K)*V.len,ve=V.z+V.s*gn(K)*V.len,Y=(Z?-.012:.004)*Q-.008;D(V.t.pts[0],V.x*.8,-.002,V.z*.82),D(V.t.pts[1],fe(V.x,N,.55),Y*.3,fe(V.z,ve,.62)),D(V.t.pts[2],N,Y,ve),V.t.update(),V.f.position.copy(V.t.pts[2]),V.f.quaternion.copy(t.quaternion).multiply(new Ln().setFromEuler(new hn(Z?V.s*1.1*Q:V.s*.15,-V.s*(gt/2-K*.8)+(V.front?0:-V.s*.5),0,"YXZ"))),V.f.scale.set(1,1,Z?1:.5)}},d}function l_(i){let e=new at,t=new at,n=.062,s="float n=fbm(vL*60.);float up=vUv.y;vec3 back=mix(vec3(.055,.075,.018),vec3(.10,.13,.03),n),belly=mix(vec3(.56,.52,.34),vec3(.26,.25,.13),smoothstep(.45,.65,fbm(vL*42.)));alb=mix(back,belly,smoothstep(.52,.72,up+.08*(n-.5)));";t.add(new Fe(Jn([[-.066,.002,.006,.006,.01],[-.05,.004,.018,.016,.026],[-.015,.003,.024,.024,.036],[.018,.002,.022,.021,.035],[.044,.001,.017,.012,.029],[.06,-.001,.009,.007,.017],[.067,-.002,.002,.003,.005]],32,6),qe({solid:!0,bulk:2,fd:Ct,f:s+"float ear=length((vL.xy-vec2(.021,.009))/vec2(.0085,.0085));alb=mix(alb,vec3(.085,.075,.026),smoothstep(1.,.86,ear)*step(.02,abs(vL.z)));alb*=1.-.4*smoothstep(.10,.03,abs(ear-1.));N=bump(N,vW,.0012*n,.8);gl=.6;"})));let r=Co("vec3(.50,.36,.07)*(.7+.5*fbm(vL*20.))","max(abs(vL.x)*1.1,abs(vL.y)*1.9)-.22");for(let c of[-1,1]){let v=Ro(.0082,r);v.position.set(.034,.019,c*.0195),v.rotation.y=c<0?gt:0,t.add(v)}let o=qe({solid:!0,bulk:2,f:"float n=fbm(vW*70.);alb=mix(vec3(.06,.08,.02),vec3(.12,.14,.04),n);float bar=smoothstep(.62,.75,sin(vUv.y*24.));alb=mix(alb,vec3(.025,.032,.010),bar*.7*step(abs(vUv.x-.5),.42)+0.);alb=mix(alb,vec3(.42,.38,.20),smoothstep(.36,.46,abs(vUv.x-.5))*.0+.06);alb*=.72;gl=.5;"}),a=qe({f:Sf("vec3(.10,.10,.035)","vec3(.07,.08,.022)","vec3(.24,.18,.05)")}),h=[-1,1].map(c=>{let v=new Nt(6,34,12,g=>g<.42?fe(.0125,.0105,Ps(g-.15)/.27)+.003*rt(g/.42*gt):g<.78?fe(.0078,.0044,(g-.42)/.36)+.0032*rt((g-.42)/.36*gt):.004,o),p=new Fe(Rr(5,.052,.55,.08,.16),a);return e.add(v,p),{s:c,t:v,f:p}}),l=[-1,1].map(c=>{let v=new Nt(4,14,10,g=>fe(.0065,.0038,g),o),p=new Fe(Rr(4,.017,.8,.1,.7),a);return e.add(v,p),{s:c,t:v,f:p}});e.add(t),dn(e,0,1);let u=[[-.6,-1.55,.5],[-1.35,-1.95,-.4],[1.18,-1.75,2.4],[-.15,-1.95,1.2]],f={L:.13,group:e,pos:ae(u[0][0],-.012,u[0][1]),yaw:u[0][2],pitch:.5,roll:0,v:0,w:0,m:"float",t:0,T:G(25,45),k:1,spot:u[0],kick:9},m=(c,v=20)=>{f.m=c,f.T=v,f.t=0};return f.call=()=>{(f.m==="float"||f.m==="hide")&&(f.T=0)},f.flee=()=>{f.m==="float"&&(f.fast=1,m("dive",12),f.way=[ae(G(-.5,.5),-1.2,G(-1.6,-2)),ae(G(-1.1,1.1),0,G(-2,-2.5))],f.way[1].y=ot(f.way[1].x,f.way[1].z)+.035)},f.step=c=>{f.t+=c,f.kick+=c;let v=null,p=0,g=0;if(f.m==="float"){p=1,g=.55+.05*rt(f.t*.6);let T=yt.set(f.spot[0],-.018,f.spot[1]);f.pos.lerp(T,He(c,.7)),f.pos.y+=.0018*rt(Te.uTime.value*1.6)*c*8,f.yaw+=.02*rt(f.t*.23)*c,G()<c*.06&&(f.kick=.32),f.t>f.T&&(G()<.5?f.flee():(f.spot=Er(u.filter(R=>R!==f.spot)),f.way=[ae((f.pos.x+f.spot[0])/2,-.45,-1.65),ae(f.spot[0],-.05,f.spot[1])],m("swim",14)))}else if(f.m==="sleep"){p=.8,g=.06;let T=ot(f.pos.x,f.pos.z)+.022;f.pos.y+=(T-f.pos.y)*He(c,.3)}else if(f.m==="hide"){p=.8,g=.1;let T=ot(f.pos.x,f.pos.z)+.03;f.pos.y+=(T-f.pos.y)*He(c,.3),f.t>f.T&&(f.spot=Er(u),f.way=[ae(f.spot[0]*.8,-.7,-1.6),ae(f.spot[0],-.05,f.spot[1])],i.fx.silt(f.pos,3,.03),m("swim",16))}else{if(v=f.way[0],(f.pos.distanceTo(v)<.11||f.t>f.T)&&(f.way.shift(),!f.way.length)){f.m==="swim"?(rn(f.pos.x,f.pos.z,.8),m("float",G(30,80))):(i.fx.silt(f.pos,8,.05),m("hide",G(14,35)));return}let T=f.fast?.55:.95;f.kick>T&&(f.kick=0,f.t>1.5&&(f.fast=0))}let d=f.kick,_=d<.2?1:0;if(v){yt.copy(v).sub(f.pos);let T=Io(-yt.z,yt.x),R=Ie(Math.asin(yt.y/Po(.01,yt.length())),-1.1,1);f.w+=(Ie(ki(T-f.yaw)*4,-3,3)-f.w)*He(c,.2),f.yaw+=f.w*c,f.pitch+=(R-f.pitch)*He(c,.25)}else f.w=0,f.pitch+=(g-f.pitch)*He(c,.6);f.v+=((v&&_?.95:0)-f.v)*He(c,_?.1:.75),Eo(f.yaw,f.pitch,Cn),p||(f.pos.addScaledVector(Cn,f.v*c),Oi(f.pos,.03,Mi,-.03),f.pos.addScaledVector(Mi,ls(1,c*6)));let b=p?0:d<.2?Qe(d,0,.2):d<.55?1:1-Qe(d,.55,.92);f.e=fe(f.e??0,b,He(c,.03)),f.rest=fe(f.rest??1,p,He(c,.3)),Wa(t,f.pos,f.yaw,f.pitch),t.updateMatrixWorld();let x=(T,R,w,M)=>T.set(R,w,M).applyMatrix4(t.matrixWorld),A=f.m==="hide"||f.m==="sleep"?1:0;f.low=fe(f.low??0,A,He(c,.3));for(let{s:T,t:R,f:w}of h){let M=f.e,y=f.rest*(1-f.low),C=.006*rt(f.t*.8+T)*y+(d<.8&&p?.02*rt(d*4):0),L=[fe(fe(-.02,-.098,M),-.075,y),fe(-.004,-.026,y),T*fe(fe(.052,.026,M),.046,y)],B=[fe(fe(-.062,-.148,M),-.118,y)-C,fe(-.005,-.02,y)+C,T*fe(fe(.022,.022,M),.072,y)],D=[fe(fe(-.055,-.178,M),-.146,y)-C,fe(-.007,-.036,y)+C,T*fe(fe(.045,.026,M),.06,y)],O=R.pts;x(O[0],-.048,0,T*.012),x(O[1],fe(-.048,L[0],.5),L[1]*.4+.002,fe(T*.016,L[2],.55)),x(O[2],...L),x(O[3],(L[0]+B[0])/2,(L[1]+B[1])/2,(L[2]+B[2])/2),x(O[4],...B),x(O[5],...D),R.update(),w.position.copy(O[5]);let k=Mi.copy(O[5]).sub(O[4]).normalize();w.quaternion.setFromUnitVectors(ae(1,0,0),k).multiply(new Ln().setFromAxisAngle(ae(1,0,0),T*(_&&!p?1.2:.5))),w.scale.set(1,1,p?.75:d<.22?1.15:.45)}for(let{s:T,t:R,f:w}of l){let M=f.rest,y=R.pts;x(y[0],.022,-.008,T*.022),x(y[1],fe(.008,.022,M),-.016,T*fe(.032,.046,M)),x(y[2],fe(-.012,.034,M),-.02-.01*M,T*fe(.032,.052,M)),x(y[3],fe(-.026,.046,M),-.02-.018*M,T*fe(.028,.046,M)),R.update(),w.position.copy(y[3]),w.quaternion.setFromUnitVectors(ae(1,0,0),Mi.copy(y[3]).sub(y[2]).normalize()),w.scale.set(1,1,fe(.4,1,M))}},f}function c_(i){let n=qe({bulk:2,fd:Ct,f:"float a=abs(vUv.x-.5)*2.;float up=1.-a;alb=mix(vec3(.040,.040,.018),vec3(.42,.36,.15),smoothstep(.52,.80,1.-abs(vUv.x*2.-1.)));alb*=.85+.3*fbm(vW*50.);gl=.75;sil=.07;"}),s=new Nt(22,70,16,m=>.019*Xa(rt(gt*ls(1,.075+m*.95)),.55)*(1-.45*m)+.0015,n,m=>1-.55*Qe(m,.35,1)),r=new at,o=new zt(1,1,60,1),a=new Fe(o,qe({f:"alb=mix(vec3(.05,.048,.02),vec3(.16,.13,.05),abs(vUv.y-.5)*2.);tr=alb*.8;gl=.3;"})),h=Co("vec3(.40,.32,.12)","r-.45"),l=[-1,1].map(m=>{let c=Ro(.0042,h);return c.s=m,r.add(c),c}),u=[-1,1].map(m=>{let c=new Fe(Rr(4,.024,.6,.1,.05),a.material);return c.s=m,r.add(c),c});r.add(s,a),dn(r,0,1),r.visible=!1;let f=new Cs({L:.62,pos:ae(8,-1.9,-3),turn:1.4,r:.03,top:.4});return Object.assign(f,{group:r,m:"away",T:G(90,300),hidden:!0,ph:0,trail:[]}),f.call=()=>{f.m==="away"&&(f.T=0,f.forced=!0)},f.go2=m=>{if(f.t+=m*0,f.clock=(f.clock||0)+m,f.m==="away"){if(r.visible=!1,f.hidden=!0,f.clock>f.T&&i.here.eel&&(i.dark>.62||f.forced)){f.forced=!1;let T=f.s=G()<.5?-1:1,R=G(-1.5,-1.9);f.pos.set(T*i.edge(R,.4),0,R),f.pos.y=ot(f.pos.x,R)+.05,f.yaw=T>0?gt:0,f.v=0,f.trail=[];for(let w=0;w<200;w++)f.trail.push(ae(f.pos.x+T*w*.006,f.pos.y,R));f.way=[1.1,.5,-.1,-.7,-1.3].map(w=>ae(T*w,0,R+G(-.3,.25))),f.way.push(ae(-T*i.edge(R-.4,.9),0,R-.4)),f.m="go",f.clock=0,r.visible=!0,f.hidden=!1}return}let c=f.way[0],v=ot(f.pos.x,f.pos.z);f.toward(c),f.dir.y=Ie((v+.045-f.pos.y)*5,-.4,.4);let p=rt(f.clock*.55)>.72;if(f.go=p?.06:.42,f.nose=p?-.22:0,xh(c.x-f.pos.x,c.z-f.pos.z)<.14&&(f.way.shift(),!f.way.length)){f.m="away",f.clock=0,f.T=G(400,1200);return}f.step(m),f.trail[0].distanceTo(f.pos)>.006&&(f.trail.unshift(f.pos.clone()),f.trail.length=200),f.ph+=m*2*gt*(.35+1.7*f.v/.62);let d=s.pts,_=T=>{let R=T/.006,w=ls(198,R|0);return yt.copy(f.trail[w]).lerp(f.trail[w+1],R-w)};for(let T=0;T<22;T++){let R=T/21,w=R*.62,M=_(w).clone(),y=_(w+.02);Cn.copy(M).sub(y).normalize();let C=(.006+.04*R)*Ie(.35+2.2*f.v/.62,.3,1),L=C*rt(f.ph-R*2*gt*1.35);d[T].set(M.x-Cn.z*-L,M.y,M.z+Cn.x*-L)}s.update();let b=o.attributes.position;for(let T=0;T<=60;T++){let R=T/60,w=.3+.7*R;s.curve.getPoint(w,yt);let M=s.rad(w)*(1+.75*Qe(R,0,.15))+.008*Qe(R,.85,1)*(1-Qe(R,.97,1)*.9),y=w>.42?M:s.rad(w)*.8;b.setXYZ(T,yt.x,yt.y+M,yt.z),b.setXYZ(61+T,yt.x,yt.y-y,yt.z)}b.needsUpdate=!0,o.computeVertexNormals(),s.curve.getPoint(.028,yt),s.curve.getPoint(0,Cn),Mi.copy(Cn).sub(yt).normalize();let x=-Mi.z,A=Mi.x;for(let T of l)T.position.set(yt.x+x*T.s*.0085,yt.y+.006,yt.z+A*T.s*.0085),T.lookAt(Cn.set(T.position.x+x*T.s,T.position.y,T.position.z+A*T.s));s.curve.getPoint(.14,yt),s.curve.getPoint(.2,Cn);for(let T of u)T.position.set(yt.x+x*T.s*.014,yt.y-.002,yt.z+A*T.s*.014),T.rotation.set(0,f.yaw+gt-T.s*(.5+.3*rt(f.clock*5+T.s)),.2,"YXZ"),T.scale.set(1,1,.8);p&&G()<m*1.5&&i.fx.silt(ae(f.pos.x,v+.01,f.pos.z),1,.025)},f}function h_(i,e){let n=Jn([[.5,0,.02,.02,.03],[.44,0,.1,.1,.13],[.28,0,.15,.16,.19],[.1,0,.13,.13,.15],[0,.01,.07,.07,.06],[-.12,.01,.05,.05,.025],[-.35,.01,.03,.03,.01],[-.6,.01,.008,.008,.003]],20,4),s=new zt(.62,1,20,2),r=s.attributes.position;for(let v=0;v<r.count;v++){let p=r.getX(v),g=(.31-p)/.62,d=r.getY(v)*2*.12*Xa(rt(gt*ls(1,.06+g*.94)),.7);r.setXYZ(v,.02-g*.64,.01+d,0)}s.computeVertexNormals();let o=Xn([n,s]),a=Array.from({length:9},()=>[G(),0,0,0]);Tn(o,"sd",4,a.flat());let h=o.attributes.sd;h.setUsage(ts);let l=qe({vd:"attribute vec4 sd;",v:"float s=max(0.,.12-position.x);float a=.55*s*sd.y*sin(sd.z-s*7.);vec3 q=position;q.z+=a;P=(M*vec4(q,1.)).xyz;vX=sd;",f:"float n=fbm(vL*26.);float up=vUv.y;alb=mix(vec3(.075,.080,.030),vec3(.34,.31,.18),smoothstep(.55,.85,up)*step(-.05,vL.x));alb*=.7+.6*n;alb=mix(alb,vec3(.018),smoothstep(.62,.70,fbm(vL*60.))*.8);if(vL.x<-.02){tr=vec3(.20,.17,.07);}float e=length((vL.xy-vec2(.34,.065))/vec2(.035));alb=mix(alb,vec3(.30,.22,.05),smoothstep(1.1,.9,e)*step(.09,abs(vL.z)));alb=mix(alb,vec3(.004),smoothstep(.75,.6,e)*step(.09,abs(vL.z)));gl=.4;"}),u=new ri(o,l,9),f=new qt;u.frustumCulled=!1,u.layers.enable(1),e.add(u);let m=Ht.b.clone().sub(Ht.a),c=Array.from({length:9},(v,p)=>{let g={L:G(.055,.085),i:p,log:p<6,u:G(.14,.5),th:G(-.6,.7),yaw:G(6.28),go:0,wait:G(2,9),ph:0,amp:0,pos:ae(),hidden:!1};return g.log||(g.x=G(-.6,.6),g.z=G(-1.5,-2)),g});return{list:c,step(v){c.forEach((p,g)=>{p.wait-=v,p.wait<0&&(p.go=G(.25,.7),p.wait=G(3,14)/i.act,p.yaw+=G(-1.4,1.4),p.sp=G(.5,1.6)),p.go>0&&(p.go-=v);let d=p.go>0?1:0;p.amp+=(d-p.amp)*He(v,.07),p.ph+=v*(6+46*p.amp);let _=p.amp*p.L*2.6*v;if(p.log){p.u=Ie(p.u+gn(p.yaw)*_/3.9,.12,.55),p.th=Ie(p.th+rt(p.yaw)*_/Ht.r,-.9,1);let b=f.position.copy(Ht.a).addScaledVector(m,p.u);b.y+=.1*rt(p.u*gt)-.02+gn(p.th)*Ht.r*1.12+.004,b.z+=.06*rt(p.u*5)+rt(p.th)*Ht.r*1.16,f.rotation.set(-p.th*0,Io(-m.z,m.x)-p.yaw*.25,.55*gn(p.yaw*.25),"YZX")}else p.x=Ie(p.x+gn(p.yaw)*_,-1.2,1.2),p.z=Ie(p.z-rt(p.yaw)*_,-2.4,-1.35),f.position.set(p.x,ot(p.x,p.z)+p.L*.16+.004,p.z),f.rotation.set(0,p.yaw,-.1);p.pos.copy(f.position),f.scale.setScalar(p.L),f.updateMatrix(),u.setMatrixAt(g,f.matrix),h.setXYZW(g,a[g][0],p.amp*.8,p.ph,0)}),u.instanceMatrix.needsUpdate=!0,h.needsUpdate=!0}}}function u_(i,e){let t=new qs,n=[[.42,0],[.36,.07],[.2,.1],[.22,.35],[.16,.72],[.05,1],[-.02,1.04],[-.08,.98],[-.06,.9],[-.13,.88],[-.11,.78],[-.17,.72],[-.15,.4],[-.12,.12],[-.38,.17],[-.44,0]];n.forEach(([m,c],v)=>v?t.lineTo(m,c):t.moveTo(m,c)),[...n].reverse().slice(1,-1).forEach(([m,c])=>t.lineTo(m,-c));let s=new Fe(new hr(t).rotateX(-gt/2),new lt({side:Et,vertexShader:"void main(){gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}",fragmentShader:"void main(){gl_FragColor=vec4(.92);}"}));s.layers.set(2),s.frustumCulled=!1,s.visible=!1,e.add(s);let r=new at,o=qe({fd:Ct,f:"float r=sin(vUv.y*150.);alb=vec3(.62,.40,.045)*(.8+.3*fbm(vW*90.));N=bump(N,vW,.0006*r,1.);gl=.4;"}),a=qe({f:"alb=vec3(.012);gl=.8;"}),h=qe({fd:Ct,f:"float n=fbm(vec3(vUv.x*24.,vUv.y*7.,2.));alb=vec3(.045,.028,.014)*(.6+.9*n);N=bump(N,vW,.004*n,1.);gl=.1;"}),l=[-1,1].map(m=>{let c=new at,v=new Nt(3,12,14,g=>fe(.0125,.0115,g),o);v.pts[0].set(-.03,.17,0),v.pts[1].set(-.012,.08,0),v.pts[2].set(0,0,0),v.update();let p=new Nt(3,14,18,g=>fe(.052,.018,g),h);return p.pts[0].set(-.11,.34,0),p.pts[1].set(-.065,.23,0),p.pts[2].set(-.026,.145,0),p.update(),c.add(v,p),c.toes=[[0,1],[.62,.92],[-.62,.92],[gt,.72]].map(([g,d])=>{let _=new Nt(4,16,10,x=>fe(.0098,.0062,x),o),b=new Nt(3,10,8,x=>fe(.0056,4e-4,x),a);return c.add(_,b),{a:g,l:d,t:_,c:b}}),c.position.z=m*.055,r.add(c),c});r.visible=!1,dn(r,0,1),e.add(r);let u={L:.5,pos:ae(0,9,0),hidden:!0,t:0,T:G(120,240),m:"away"},f=m=>{for(let c of l)for(let{a:v,l:p,t:g,c:d}of c.toes){let _=.062*p,b=[gn(v),rt(v)],x=(T,R,w)=>T.set(b[0]*R,w,b[1]*R);x(g.pts[0],0,0),x(g.pts[1],_*.4,-.004-.006*m),x(g.pts[2],_*fe(.75,.62,m),fe(-.004,-.03,m)),x(g.pts[3],_*fe(1,.6,m),fe(-.012,-.054,m)),g.update();let A=g.pts[3];d.pts[0].copy(A),x(d.pts[1],_*fe(1.18,.46,m),A.y-.016),x(d.pts[2],_*fe(1.22,.26,m),A.y-fe(.034,.02,m)),d.update()}};return f(0),u.call=m=>{u.m==="away"&&(u.T=0,u.want=m)},u.step=m=>{if(u.t+=m,u.m==="away"){if(i.here.eagle&&u.t>u.T&&i.dark<.6){u.m="pass",u.t=0;let c=u.a=G(-.5,.5)+(G()<.5?gt:0);s.rotation.y=c,u.strike=!i.iced&&(u.want??G()<.35),u.want=void 0;let v=u.strike&&[...i.perch.fish].filter(p=>!p.hidden&&Ps(p.pos.x)<1.6&&p.pos.z>-3).sort((p,g)=>g.pos.y-p.pos.y)[0];u.fish=v||null,u.c=v?ae(v.pos.x,0,v.pos.z):ae(G(-.6,.6),0,G(-1.7,-2.4)),u.strike&&(u.c.z=Ie(u.c.z,-1.85,-1.4)),s.visible=!0}return}if(u.m==="pass"){let c=-4.5+u.t*8;s.position.set(u.c.x+gn(u.a)*c,0,u.c.z-rt(u.a)*c),!u.scared&&!u.strike&&c>-1.2&&(u.scared=1,i.perch.scare(s.position.clone().setY(-.3),1.5),i.fry.scare(s.position.clone().setY(-.1),1.4),i.frog?.flee()),c>4.8&&(s.visible=!1,u.scared=0,u.strike?(u.m="gap",u.t=0,u.fish&&!u.fish.hidden&&(u.lure=u.fish)):(u.m="away",u.t=0,u.T=G(260,620)))}else if(u.m==="gap"){let c=u.lure;c&&!c.hidden&&(c.busy=.2,c.dir.set(u.c.x-c.pos.x,-.17-c.pos.y,u.c.z-c.pos.z).normalize(),c.go=1.6),u.t>2.4&&(u.m="grab",u.t=0,u.b=G()<.5?0:gt,c&&!c.hidden&&xh(c.pos.x-u.c.x,c.pos.z-u.c.z)<.7?(u.c.set(c.pos.x,0,c.pos.z),u.catch=c):u.catch=null,r.visible=!0,s.visible=!0)}else if(u.m==="grab"){let c=u.t/.62,v=-.3*rt(gt*Ie(c,0,1))+.1*(1-2*ls(1,Ps(c-.5)*2)),p=(c-.5)*.85,g=ae(gn(u.b),0,-rt(u.b));if(r.rotation.set(0,u.b,fe(.75,-.55,c),"YZX"),r.position.set(u.c.x+g.x*p,ls(.22,.2+v*1.35),u.c.z+g.z*p),f(Qe(c,.42,.56)),s.position.set(u.c.x+g.x*p*1.3,0,u.c.z+g.z*p*1.3),s.rotation.y=u.b,!u.hit&&c>.16&&(u.hit=1,rn(r.position.x,r.position.z,4),i.fx.bubbles(r.position.clone().setY(-.06),90,.11,.0075),i.scare(r.position,1.7),i.frog?.flee()),c>.2&&c<.8&&G()<.7&&i.fx.bubbles(r.position,5,.06,.005),u.catch&&c>.5){let d=u.catch;d.busy=.3,d.go=0,d.pos.copy(r.position).y-=.055,d.yaw=u.b,d.pitch=.1,d.amp=1.2,d.phase+=m*60}c>1.15&&(u.catch&&i.eat(u.catch),rn(r.position.x,r.position.z,3),r.visible=s.visible=!1,u.hit=u.scared=0,u.m="away",u.t=0,u.T=G(300,700))}},u}function f_(i){let t=Array.from({length:7},()=>({x:G(-1.4,1.2),z:G(-1.2,-2.6),a:G(6.28),v:0,w:G(3),s:G(.8,1.2)})),n=new it,s=[],r=(h,l,u,f,m)=>{let c=xh(u-h,f-l),v=-(f-l)/c*m,p=(u-h)/c*m;s.push(h-v,0,l-p,u-v,0,f-p,u+v,0,f+p,h-v,0,l-p,u+v,0,f+p,h+v,0,l+p)};r(-.006,0,.006,0,.0012);for(let h of[-1,1]){r(.001,0,.01,h*.013,3e-4),r(-.002,0,-.014,h*.012,3e-4),r(.004,0,.01,h*.004,3e-4);for(let[l,u]of[[.01,.013],[-.014,.012],[.01,.004]])for(let f=0;f<6;f++){let m=f/6*2*gt,c=(f+1)/6*2*gt,v=.0022;s.push(l,0,h*u,l+gn(m)*v,0,h*u+rt(m)*v,l+gn(c)*v,0,h*u+rt(c)*v)}}n.setAttribute("position",new Ne(s,3)),n.setAttribute("normal",new Ne(s.map((h,l)=>l%3===1?-1:0),3)),n.setAttribute("uv",new Ne(new Float32Array(s.length/3*2),2));let o=new ri(n,qe({f:"if(uMir==2.){gl_FragColor=vec4(.8);return;}alb=vec3(.02,.016,.010);gl=.1;"}),7),a=new qt;return o.frustumCulled=!1,o.layers.enable(2),i.add(o),{mesh:o,step(h){o.visible&&(t.forEach((l,u)=>{l.w-=h,l.w<0&&(l.w=G(.5,3.5),l.v=G(.25,.6),l.a+=G(-.9,.9),xh(l.x,l.z+1.9)>1.3&&(l.a=Io(-(-1.9-l.z),-l.x)),rn(l.x,l.z,.16)),l.v*=r_(-h*4.5),l.x+=gn(l.a)*l.v*h,l.z-=rt(l.a)*l.v*h,a.position.set(l.x,-.0015,l.z),a.rotation.y=l.a,a.scale.setScalar(l.s),a.updateMatrix(),o.setMatrixAt(u,a.matrix)}),o.instanceMatrix.needsUpdate=!0)}}}function w0(i,e){let t=e.loon=o_(e),n=e.turtle=a_(e),s=e.frog=l_(e),r=e.eel=c_(e),o=e.eagle=u_(e,i),a=e.beaver=_0(e),h=h_(e,i),l=f_(i);for(let u of[t,n,s,r,a])i.add(u.group);return{calls:{Loon:()=>e.here.loon&&t.call(),"Painted turtle":()=>e.here.turtle&&n.call(),Bullfrog:()=>e.here.frog&&s.call(),Eagle:()=>e.here.eagle&&o.call(!0),"Eel (night)":()=>e.here.eel&&r.call(),Beaver:()=>a.call()},bodies:()=>[t,n,r,a,a.hidden?a:a.rear],season(u){let f=e.here,m=c=>{c.m="away",c.t=0,c.hidden=!0,c.group.visible=!1};l.mesh.visible=f.striders,f.loon||(m(t),t.under=!1),f.turtle?n.m==="sleep"&&(m(n),n.T=G(8,30)):u.water<=8?n.sleep():m(n),f.frog?s.m==="sleep"&&(s.m="float",s.t=0,s.T=G(25,45),s.pos.set(s.spot[0],-.018,s.spot[1])):(s.m="sleep",s.t=0,s.v=0,s.pos.set(-.62,ot(-.62,-1.42)+.022,-1.42),s.yaw=.4),a.away(),!f.eel&&r.m!=="away"&&(r.m="away",r.clock=0)},step(u,f){t.step(u),n.step(u),s.step(u),r.go2(u),o.step(u),a.step(u),h.step(u),l.step(u)}}}var{sin:yh,cos:_h,PI:d_,hypot:M0,max:p_,min:tS,tan:m_,abs:S0}=Math,Pr=class{constructor(e,t,n,s=1,r=t,o=.3){let a=a0(t,s),h=u0(e,r,a);h.body.uniforms.uLen.value=o,this.n=n,this.A=[4,4,4].map(l=>new Hn(new Float32Array(n*l),l).setUsage(ts)),this.group=new at,this.meshes=[a.body,a.fins].map((l,u)=>{["iA","iB","iC"].forEach((m,c)=>l.setAttribute(m,this.A[c]));let f=new ri(l,u?h.fins:h.body,n);return f.frustumCulled=!1,f.renderOrder=u?5:0,f.layers.enable(1),u?f.instanceMatrix=this.im:this.im=f.instanceMatrix,this.group.add(f),f}),this.im.setUsage(ts),this.mats=h}set(e,t,n,s,r){this.meshes[0].setMatrixAt(e,t),this.A[0].setXYZW(e,...n),this.A[1].setXYZW(e,...s),this.A[2].setXYZW(e,...r)}flush(){this.im.needsUpdate=!0;for(let e of this.A)e.needsUpdate=!0}};function g_(i,e,t,n){let s=new Pr(e,n==="fry"?"bass":n,1,1,n),r=new qt,o=+(t.get("len")||.5);return s.mats.body.uniforms.uLen.value=o,i.add(s.group),{season(){},weather(){},names:[],here:()=>!0,call(){},step(a,h){r.position.set(+(t.get("x")||0),+(t.get("y")||-1),+(t.get("z")||-.62)),r.rotation.set(0,+(t.get("yaw")||0),0),r.scale.setScalar(o),r.updateMatrix(),s.set(0,r.matrix,[h*4,+(t.get("amp")||.3),+(t.get("bend")||0),0],[+(t.get("jaw")||0),+(t.get("gill")||0),h*6,+(t.get("fin")||1)],[.3,.8,+(t.get("pec")||.7),.5]),s.flush()}}}function T0(i,e,t,n){if(t.get("model")&&!t.get("model").startsWith("_"))return g_(i,n,t,t.get("model"));let s=new ph;i.add(s);let r=[new Cr(.47,0),null,new Cr(.23,2)],o={bass:r,fx:s,dark:0,act:1,gloom:0,iced:!1,here:{},t:0,edge:(w,M=.5)=>S0(w)*m_(e.fov*d_/360)*e.aspect+M};o.perch=new Va(16,w=>new Cs({L:G(.165,.235),pos:ae(-4.5+G(-.4,.4),-1.1+G(-.2,.2),-3.2+G(-.4,.4)),glide:!0,turn:2.4,tau:.18,breath:1.4,stride:.68,tone:.3+.5*G()}),{sep:1.05,spread:.55,speed:1.35,feed:.035,align:1.1,brain:v0(()=>{let w=G()<.5?1:-1,M=G()<.45?-1.9:-2.7,y=o.perch.depth||0;return[[w*-o.edge(-3.4,.4),-1,-3.4],[w*-.9,G(-1.35,-.8),M-.3],[w*.6,G(-1.3,-.7),M],...G()<.4?[[w*1.1,-1.1,-3.4],[w*-.5,-1.3,-3.2],[w*.8,-.9,-2.6]]:[],[w*o.edge(-3,.9),-1.1,-3.2],...G()<.35?[[w*o.edge(-4.2,.8),-1.4,-4.6]]:[]].map(([C,L,B])=>[C,L+y,B])})});let a=[[[-1,-.5,-1.95],[-1.45,-.38,-2.3],[-.65,-.62,-1.7],[-1.9,-.6,-2.6],[-.3,-.45,-2.1]],[[1.5,-.55,-2.9],[1.05,-.75,-2.3],[.4,-.45,-2.4],[1.9,-.5,-2.6]],[[-.45,-1.25,-1.6],[-1.05,-1.15,-2.1],[.3,-1.38,-1.7],[-3.1,-1.25,-2.7],[-.2,-1.05,-2.3]]],h=[[[-.35,-1.74,-2.5],[-.6,-1.76,-2.3]],[[.95,-1.7,-2.55],[1.15,-1.66,-2.7]]],l=a.map((w,M)=>new Va([42,36,90][M],()=>Object.assign(new Cs({L:M<2?G(.03,.046):G(.022,.03),pos:ae(...w[0]).add(ae(G(-.2,.2),G(-.1,.1),G(-.2,.2))),turn:5,tau:.09,breath:2.4,stride:.7,accel:.15,glide:!0,top:.03}),{near:!0}),{sep:M<2?1:.85,spread:M<2?.24:.17,speed:M<2?1.6:2.6,feed:.12,align:M<2?.8:.3,brain(y,C,L){(!L.next||L.t>L.next)&&(L.next=L.t+(M<2?G(12,34):G(28,60)),L.to=ae(...Er(L.deep&&M<2?h[M]:w))),L.goal.lerp(f.copy(L.to).add(ae(.12*yh(L.t*.4),.05*yh(L.t*.3),.1*_h(L.t*.35))),1-Math.exp(-y*(L.panic>.3?2:M<2?.22:.1)))}})),u=o.brood=l[2];o.young=l,r[1]=o.father=new mh(.36,1,u),o.fry={fish:l.flatMap(w=>w.fish),scare:(w,M)=>l.forEach(y=>y.scare(w,M)),step:(w,M)=>l.forEach(y=>y.step(w,M))};let f=ae();o.sunfish=new gh(.155);let m=[[new Pr(n,"bass",3,1,"bass",.4),r],[new Pr(n,"wperch",16,.75,"wperch",.2),o.perch.fish],[new Pr(n,"bass",168,.32,"fry",.04),o.fry.fish],[new Pr(n,"sunfish",1,1,"sunfish",.16),[o.sunfish]]];m.forEach(([w])=>i.add(w.group)),o.prey=(w,M,y=w.L*.34)=>{let C,L=M,B=w.heading(ae());for(let D of[...o.fry.fish,...o.perch.fish,...o.extra||[]]){if(D.hidden||D.L>y)continue;let O=D.pos.distanceTo(w.pos);O<L&&f.copy(D.pos).sub(w.pos).dot(B)>O*.1&&(L=O,C=D)}return C},o.eat=w=>{w.hidden=!0,w.gone=G(60,140),w.eaten?.()},o.scare=(w,M,y)=>{if(o.fry.scare(w,M),(!y||y.L>.3)&&o.perch.scare(w,M),!y)for(let C of[...r,o.sunfish])C.pos.distanceTo(w)<M*.75&&C.flee(w,.7)};let c=w0(i,o,t),v=[...r],p=()=>m.flatMap(w=>w[1]),g=new fr,d=new De(9,9),_={x:0,y:0,t:0,v:0};addEventListener("pointermove",w=>{let M=performance.now(),y=M0(w.clientX-_.x,w.clientY-_.y)/p_(8,M-_.t);_.v=_.v*.6+y*.4,Object.assign(_,{x:w.clientX,y:w.clientY,t:M}),d.set(w.clientX/innerWidth*2-1,1-w.clientY/innerHeight*2)});let b=()=>{if(o.noTouch)return;if(_.v<.9||performance.now()-_.t>120){_.v*=.9;return}g.setFromCamera(d,e);let w=ae();for(let M of p()){if(M.hidden)continue;g.ray.closestPointToPoint(M.pos,w);let y=w.distanceTo(M.pos),C=w.distanceTo(e.position);y<.1+M.L*.55&&C<3.6&&M.flee(w,.55)}o.beaver.hidden||(g.ray.closestPointToPoint(o.beaver.pos,w),w.distanceTo(o.beaver.pos)<.3&&o.beaver.startle())},x={"Largemouth bass":()=>{let w=r[0];w.way=[ae(-.7,-1,-1.7),ae(.5,-1.15,-1.45)],w.pace=.7,w.spot=w.spot,w.mood("move"),w.way.push(ae(w.spot[0],w.spot[1],w.spot[2]))},"White perch":()=>{let w=o.perch,M=w.at.x<0?-1:1;if(M0(w.at.x,w.at.z)>3.6){let y=ae(M*o.edge(-3,.5),-1.1,-3);w.fish.forEach(C=>C.pos.add(f.copy(y).sub(w.at))),w.goal.copy(y),w.at.copy(y)}w.way=[ae(M*.9,-1.05,-2.3),ae(-M*.5,-.95,-1.95),ae(-M*o.edge(-3,1.2),-1.1,-3.2)]},Pumpkinseed:()=>{o.here.sunfish&&o.sunfish.call()},"Father bass":()=>{if(o.here.nest){let C=o.father;C.settle(o),C.rest=-1,C.calm=0;return}if(!o.here.brood)return;let w=u,M=w.at.x<0?-1:1,y=o.edge(-2,.15);if(S0(w.at.x)>y){let C=ae(M*y,-1.2,-2.1).sub(w.at);w.fish.forEach(L=>L.pos.add(C)),w.at.add(C),w.goal.copy(w.at),o.father.pos.add(C)}w.to=ae(-.25,-1.15,-1.45),w.next=w.t+45},"Bass hunts":()=>{if(!o.here.hunt)return;let w=r[0];w.hunger=1.3;let M=o.fry.fish.filter(y=>!y.hidden).sort((y,C)=>y.pos.distanceTo(w.pos)-C.pos.distanceTo(w.pos))[0];M&&(w.prey=M,w.mood("stalk",14))},...c.calls},A=w=>{let M=w.doy,y=(B,D)=>M>=B&&M<=D,C=Ie((w.water-2)/16,.16,1),L={};return L.loon=y(102,305)&&!w.iced,L.turtle=y(92,296)&&w.water>8,L.frog=y(116,288)&&w.water>9.5,L.striders=y(110,300)&&!w.iced,L.sunfish=w.water>14,L.eel=w.water>7,L.nest=y(136,164),L.brood=y(165,197),L.father=L.nest||L.brood,L.hunt=C>.3,L.eagle=!w.iced||w.snow<.7,{d:M,on:y,act:C,h:L,key:JSON.stringify([L,w.iced,C<.4,y(165,262),y(263,318)])}},T={Pumpkinseed:"sunfish","Father bass":"father","Bass hunts":"hunt",Loon:"loon","Painted turtle":"turtle",Bullfrog:"frog",Eagle:"eagle","Eel (night)":"eel"},R=Te.uOcc.value;return{W:o,calls:x,names:Object.keys(x),call:w=>x[w]?.(),here:w=>o.here[T[w]]!==!1,weather(w){o.dark=w.dark,o.gloom=Ie(w.cloud*.6+w.rain*.6,0,1)*(1-o.dark),o.rain=w.rain},jumps:w=>A(w).key!==o.key,season(w,M){let{d:y,on:C,act:L,h:B,key:D}=A(w),O=Object.assign(o.here,B);if(o.iced=w.iced,o.autumn=C(258,334),o.leafy=C(135,300),o.act=L,M&&D===o.key)return;o.key=D;let k=[-.42,-2.62];Te.uNest.value.set(...k,O.nest?1:0),o.father.family=O.nest?"nest":O.brood?"brood":null,u.off=!O.brood,O.nest?u.at.set(k[0],ot(...k)+.13,k[1]):O.brood&&(u.goal.set(-.45,-1.25,-1.6),u.at.copy(u.goal),u.next=0);let V=u.at.clone(),H=C(165,262)?1:C(263,318)?.5:y>318||y<100?.22:.14,j=o.act<.4;l.forEach((se,Z)=>{se.off=Z===2&&!O.brood,se.deep=j,se.next=0,se.fish.forEach((K,N)=>{K.L0??(K.L0=K.L),K.L=K.L0*(Z<2?w.growth:1),K.r=K.L*.16,K.out=se.off||Z<2&&N>=Math.ceil(se.fish.length*H),K.hidden=K.out,K.gone=0,K.alarm=0;let ve=Z<2&&j?h[Z][0]:a[Z][0];K.pos.set(ve[0]+G(-.2,.2),ve[1]+G(-.08,.08),ve[2]+G(-.2,.2))});let Q=Z<2&&j?h[Z][0]:a[Z][0];Z<2&&(se.goal.set(...Q),se.at.copy(se.goal))}),u.at.copy(V),u.goal.copy(V),o.perch.depth=j?-.42:0,o.perch.way=[];for(let se of r)se.settle(o);c.season(w)},freeCam(w){if(t.has("follow")){let D={...o,bass:r[0],perch:o.perch.fish[0],fry:o.fry.fish[0]}[t.get("follow")],O=+(t.get("d")||.8),k=+(t.get("a")||1.57)+(t.has("rel")?D.yaw:0),V=+(t.get("e")||-.2);w.position.set(D.pos.x+O*_h(k)*_h(V),D.pos.y+O*yh(V),D.pos.z+O*yh(k)*_h(V)),w.lookAt(D.pos),w.updateMatrixWorld();return}let[M,y,C,L,B]=t.get("free").split(",").map(Number);w.position.set(M,y,C),w.rotation.set(B||0,L||0,0,"YXZ"),w.updateMatrixWorld()},step(w,M){o.t=M,b();for(let C of v)C.think(w,o),C.step(w);if(o.sunfish.think(w,o),o.sunfish.step(w),o.rain>.25&&!o.iced&&G()<o.rain*w*45){let C=-.7-2.6*G(),L=G(-1,1)*o.edge(C,0);s.add(ae(L,-.02-.03*G(),C),ae(0,-.16,0),G(6e-4,.0019),5,0)}o.perch.step(w,o),o.fry.step(w,o),c.step(w,M),s.step(w);for(let C of r)!C.brood&&C.v/C.L>1.6&&o.fry.scare(C.pos,C.L*.9);for(let[C,L]of m)L.forEach((B,D)=>B.write(C,D)),C.flush();let y=[...v,...c.bodies()];for(let C=0;C<10;C++){let L=y[C];L&&!L.hidden?R[C].set(L.pos.x,L.pos.y,L.pos.z,L.L*.3):R[C].set(0,50,0,.1)}}}}var Ye=(i,e={},...t)=>{let n=Object.assign(document.createElement(i),e);return n.append(...t),n},qa=i=>{let e=Math.round(i*60)%1440,t=Math.floor(e/60);return`${t%12||12}:${String(e%60).padStart(2,"0")} ${t<12?"am":"pm"}`},E0=(i,e,t,n)=>{let s=e.map(([a,h])=>Ye("button",{type:"button",textContent:h,onclick:()=>{n(a),r()}})),r=()=>s.forEach((a,h)=>a.setAttribute("aria-pressed",e[h][0]===t()));r();let o=Ye("div",{className:"set",role:"group",ariaLabel:i},Ye("span",{textContent:i}),...s);return o.mark=r,o},A0=(i,e,t,n)=>{let s=Ye("select",{onchange:()=>{n(s.value),s.blur()}},...Object.entries(e).map(([o,a])=>Ye("option",{value:o,textContent:a.name||a})));s.value=t();let r=Ye("label",{},i,s);return r.show=()=>(s.value=t(),s),r};function bh(i,e){let t={now:"Now"},n=A0("Season",{...t,...wr},()=>i.season,l=>{e("season",l),a()}),s=A0("Weather",{...t,...is},()=>i.weather,l=>{e("weather",l),a()}),r=Ye("output"),o=Ye("input",{type:"range",min:0,max:24,step:.05,oninput:()=>{e("hour",+o.value),a()},onchange:()=>o.blur()}),a=()=>{n.show();for(let l of s.show().options)l.disabled=l.value!=="now"&&!i.allowed(l.value);document.activeElement!==o&&(o.value=i.h),r.textContent=i.hour==="now"?"Now":qa(i.h),h.disabled=i.season==="now"&&i.weather==="now"&&i.hour==="now"},h=Ye("button",{type:"button",textContent:"Everything now",onclick:()=>{e("hour","now"),e("weather","now"),i.season!=="now"&&e("season","now"),a(),h.blur()}});return a(),setInterval(a,1500),[n,s,Ye("label",{},"Time",o,r),h]}function C0(i,e=n=>i.call(n),t=()=>!0){let n=i.names.filter(r=>!/night|hunts/i.test(r)).map(r=>Ye("button",{type:"button",textContent:r,onclick:o=>{e(r),o.target.blur()}})),s=()=>n.forEach(r=>{r.disabled=!i.here(r.textContent)||!t(r.textContent),r.title=r.disabled?"Not here at this time":""});return s(),setInterval(s,700),n}function R0(){let i=Ye("p",{id:"words"});document.body.append(i);let e=0,t=(n,s=5)=>{n&&(i.textContent=n),i.className=n?"on":"",e=s};return t.step=n=>{e>0&&(e-=n)<=0&&(i.className="")},t}var P0=[["pond","Underwater","./"],["line","Waterline","line.html"],["days","Any day since 1940","days.html"],["fishing","Fishing","fishing.html"],["ice","Ice fishing","fishing.html?season=winter&hour=12&weather=sun"]];function wh(i,e="pond"){let t=P0.map(([,r])=>Ye("a",{textContent:r})),n=r=>r==="pond"||r==="line",s=()=>{let r=e==="fishing"&&i.env?.iced?"ice":e,o=new URLSearchParams;if(n(e))for(let a of["season","weather","hour"])i[a]!=="now"&&o.set(a,a==="hour"?(+i.hour).toFixed(2):i[a]);P0.forEach(([a,,h],l)=>{t[l].href=n(a)&&String(o)?h+"?"+o:h,a===r?t[l].setAttribute("aria-current","page"):t[l].removeAttribute("aria-current")})};return s(),setInterval(s,400),Ye("nav",{className:"views",ariaLabel:"View"},...t)}var I0=i=>Math.round(i*9/5+32)+" \xB0F",v_=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],L0=i=>{let e=Math.round(i*60)%1440,t=Math.floor(e/60);return`${t%12||12}:${String(e%60).padStart(2,"0")} ${t<12?"am":"pm"}`};function Tf(i){let e=Ts(),t=i.live,n=i.season==="now"&&i.weather==="now"&&i.hour==="now",s=i.env,r=s.iced?`ice ${Math.max(1,Math.round(s.ice*39.4))} in`:`water ${I0(s.water)}`;return[n?"Now at Lily Pond":i.season==="now"?"Lily Pond":wr[i.season].name,`${i.season==="now"?`${v_[e.month-1]} ${e.day}, `:""}${L0(i.h)}`,i.weather!=="now"?is[i.weather].name.toLowerCase():t?`${t.name}${i.season==="now"?", "+I0(t.air):""}`:i.failed?"no weather data, typical weather":"weather loads",r].join(" \xB7 ")}var Af=()=>Object.assign(document.createElement("a"),{href:"https://open-meteo.com/",target:"_blank",rel:"noreferrer",textContent:"Weather data: Open-Meteo"});function D0({world:i,life:e,change:t}){let n=document.getElementById("ui");if(!e.names.length)return;let s=(d,_={},...b)=>{let x=Object.assign(document.createElement(d),_);return x.append(...b),x},r=s("output",{id:"status"}),o=(d,_)=>{let b=s("select",{onchange:()=>t(d,b.value)},s("option",{value:"now",textContent:"Now"}),...Object.entries(_).map(([x,{name:A}])=>s("option",{value:x,textContent:A})));return b},a=o("season",wr),h=o("weather",is),l=s("output"),u=s("input",{type:"range",min:0,max:24,step:.05,oninput:()=>{t("hour",+u.value),c()}}),f=s("button",{type:"button",textContent:"Everything now",onclick:()=>{t("hour","now"),t("weather","now"),i.season!=="now"&&t("season","now")}}),m=e.names.map(d=>s("button",{type:"button",textContent:d,onclick:()=>e.call(d)}));n.append(wh(i),r,s("div",{className:"row"},s("label",{},"Season",a),s("label",{},"Weather",h),s("label",{},"Time",u,l),f),s("div",{className:"row"},...m,s("span",{textContent:"H hides this bar"})));function c(){let d=i.season==="now"&&i.weather==="now"&&i.hour==="now";a.value=i.season,h.value=i.weather,(document.activeElement!==u||i.hour==="now")&&(u.value=i.h),l.textContent=i.hour==="now"?"Now":L0(i.h),f.disabled=d;for(let _ of h.options)_.disabled=_.value!=="now"&&!i.allowed(_.value);m.forEach((_,b)=>{_.disabled=!e.here(e.names[b]),_.title=_.disabled?"Not here in this season":"",_.ariaLabel=e.names[b]}),r.textContent=Tf(i)}i.onChange=c,c(),setInterval(c,5e3),n.append(Af());let v,p=!1,g=()=>{p||(n.classList.remove("off"),document.body.style.cursor="",clearTimeout(v),v=setTimeout(()=>{!n.matches(":hover")&&!n.contains(document.activeElement)?(n.classList.add("off"),document.body.style.cursor="none"):g()},5e3))};addEventListener("pointermove",g),addEventListener("keydown",d=>{d.key.toLowerCase()==="h"&&!d.metaKey&&!d.ctrlKey&&(p=!p,n.classList.toggle("off",p)),g()}),n.addEventListener("click",d=>{d.target.tagName==="BUTTON"&&d.target.blur()});for(let d of[a,h,u])d.addEventListener("change",()=>d.blur());g()}var{sin:_t,cos:No,PI:Yt,hypot:N0,max:Kt,min:Rn,exp:F0,abs:Is,sqrt:Mh,atan2:pS,asin:mS,round:z0,floor:x_,log10:y_,pow:Ya}=Math,an=-1.42,Ls=-.12,$a=.127,Ir={worm:{name:"Soft worm",L:.15,sink:.16,vmax:1.5,tau:.11,hint:"The soft worm sinks slowly. Lift it a little, then let it sink. Bass often take it while it sinks."},plug:{name:"Minnow plug",L:.09,sink:.09,vmax:2.1,tau:.08,hint:"The minnow plug swims when you pull it. Pull, stop, pull again. The strike often comes in the pause."},popper:{name:"Popper",L:.062,sink:0,vmax:1.7,tau:.07,hint:"The popper floats. Give it a short pull, then wait until the rings are gone. Best in the evening."},jig:{name:"Ice jig",L:.046,sink:.42,vmax:1.3,tau:.07,hint:"Lift the jig a little, then let it sink. Fish are slow in cold water."}},Ef=(i,e=44,t=20,n=1,s=0)=>{let r=[],o=[],a=[],h=t+1;for(let u=0;u<=e;u++)for(let f=0;f<=t;f++){let m=u/e,c=f/t*2*Yt,v=i(m);if(r.push(m-.5,v*No(c),v*_t(c)*n),o.push(f/t,m),u<e&&f<t){let p=u*h+f;a.push(p,p+h,p+1,p+1,p+h,p+h+1)}}if(s){let u=i(1),f=r.length/3;for(let m=0;m<=5;m++)for(let c=0;c<=t;c++){let v=1-m/5,p=c/t*2*Yt;if(r.push(.5-s*(1-v*v),u*v*No(p),u*v*_t(p)*n),o.push(c/t,2),m<5&&c<t){let g=f+m*h+c;a.push(g,g+h,g+1,g+1,g+h,g+h+1)}}}let l=new it;return l.setAttribute("position",new Ne(r,3)),l.setAttribute("uv",new Ne(o,2)),l.setIndex(a),l.computeVertexNormals(),l},Lo=(i,e)=>Xn(Array.from({length:i},(t,n)=>{let s=new Ta(new Ji([[0,.002],[0,-.012],[6e-4,-.0175],[.004,-.0208],[.008,-.0185],[.0092,-.0125]].map(([r,o])=>ae(r*e,o*e,0))),22,55e-5*e,6);return s.rotateY(n/i*2*Yt+.5),s})),Do=()=>qe({bulk:!0,f:"alb=vec3(.045,.042,.038);gl=.95;sil=.35;"});function __(i){let e={},t=n=>{let s=new at;return s.visible=!1,i.add(s),e[n]=s};{let n=t("worm"),s=r=>.0046*Rn(1,Mh(r*9)*.8+.15,Mh((1-r)*9)*.8+.15)*(Is(r-.56)<.045?1.13:1);n.body=new Nt(7,46,12,s,qe({f:"float n=fbm(vec3(vUv*vec2(9.,60.),3.));alb=mix(vec3(.085,.094,.026),vec3(.046,.052,.017),n);alb=mix(alb,vec3(.008),step(.66,vn(vec3(vUv*vec2(14.,110.),9.))));gl=.55;tr=vec3(.030,.034,.010);"})),n.hook=new Fe(Lo(1,1.25),Do()),n.add(n.body,n.hook)}{let n=t("plug"),s=new Fe(Ef(u=>.092*Ya(Kt(0,_t(Yt*Ya(Rn(1,u*.985+.012),.88))),.72)+.004,48,22,.74),qe({bulk:!0,f:`
      float y=vL.y,x=vL.x,back=smoothstep(.012,.058,y),bel=smoothstep(-.040,-.072,y),bars=smoothstep(.25,.75,.5+.5*sin(x*46.))*smoothstep(-.02,.03,y)*(1.-back)*step(x,.22);
      float sc=smoothstep(.35,.5,length(fract(vec2(x*46.+floor(y*70.)*.5,y*70.))-.5));
      alb=mix(vec3(.13,.13,.105)*(1.-.22*sc),vec3(.020,.034,.014),back);alb=mix(alb,vec3(.040,.055,.025),bars*.7);alb=mix(alb,vec3(.18,.080,.024),bel);sil=.42*(1.-back)*(1.-bel);gl=.95;
      float e=length(vL.xy-vec2(.335,.018));alb=mix(alb,vec3(.36,.29,.08),smoothstep(.027,.024,e));alb=mix(alb,vec3(.004),smoothstep(.016,.013,e));if(e<.027)sil=0.;
      float gi=abs(length(vL.xy-vec2(.36,.0))-.125);alb=mix(alb,vec3(.30,.035,.018),smoothstep(.010,.004,gi)*step(x,.27)*step(-.05,y)*step(y,.03));`})),r=new co(.105,20,-Yt/2,Yt);r.scale(1.25,1,1),r.rotateX(Yt/2),r.rotateZ(-.72),r.translate(.455,-.022,0);let o=new Fe(r,qe({f:"alb=vec3(.16,.16,.13);tr=vec3(.30,.30,.24);gl=1.;"})),a=new Fe(Lo(3,.8/.09),Do()),h=new Fe(Lo(3,.8/.09),Do());a.position.set(.1,-.088,0),h.position.set(-.5,-.01,0),h.rotation.z=-.9;let l=new at;l.scale.setScalar(.09),l.add(s,o,a,h),n.add(l),n.h1=a,n.h2=h}{let n=t("popper"),s=new Fe(Ef(u=>.165*Ya(u,.55)*(1-.1*_t(Yt*u))+.012,34,22,1,.12),qe({bulk:!0,f:`
      float back=smoothstep(-.03,.05,vL.y);alb=mix(vec3(.105,.10,.055),vec3(.034,.060,.012),back);float s=vn(vL*17.+4.);alb=mix(alb,vec3(.012,.020,.008),smoothstep(.60,.68,s)*back);gl=.95;
      float e=length(vec2(vL.x-.24,vL.y-.075));alb=mix(alb,vec3(.22,.16,.02),smoothstep(.052,.046,e));alb=mix(alb,vec3(.004),smoothstep(.028,.022,e));if(vUv.y>1.5)alb=vec3(.42,.030,.018);`})),r=[];for(let u=0;u<16;u++){let f=new zt(.72*G(.7,1.1),.035,8,1);f.translate(-.36,0,0);let m=f.attributes.position,c=G(6.28),v=G(.03,.22);for(let p=0;p<m.count;p++){let g=-m.getX(p);m.setY(p,m.getY(p)*_t(Yt*Ie(g*1.2+.1,0,1))+No(c)*v*g),m.setZ(p,_t(c)*v*g)}f.rotateX(c*.5),f.translate(-.47,0,0),f.computeVertexNormals(),r.push(f)}let o=new Fe(Xn(r),qe({f:"float n=vn(vL*22.);alb=mix(vec3(.075,.07,.042),vec3(.018,.022,.008),step(.55,n)*.8);tr=alb*.5;"})),a=new Fe(Lo(3,.75/.062),Do()),h=new Fe(Lo(3,.75/.062),Do());a.position.set(.05,-.14,0),h.position.set(-.5,0,0),h.rotation.z=-1.1;let l=new at;l.scale.setScalar(.062),l.add(s,o,a,h),n.add(l),n.h1=a,n.h2=h}{let n=t("jig"),s=new Fe(Ef(a=>.118*Ya(Kt(0,_t(Yt*Ya(Rn(1,a*.97+.02),1.35))),.8)+.01,40,20,.34),qe({bulk:!0,f:"float h=fract(vL.x*6.+vL.y*1.5),e=smoothstep(.42,.5,abs(h-.5));alb=mix(vec3(.34,.33,.30),vec3(.42,.27,.07),smoothstep(.06,-.12,vL.x));alb*=mix(1.,.72,e*.5);sil=.75;gl=1.;alb=mix(alb,vec3(.36,.022,.014),smoothstep(-.33,-.38,vL.x));if(vL.x<-.36)sil=.05;"})),r=new Fe(Lo(3,.62/.046),Do());r.position.set(-.5,0,0),r.rotation.z=-Yt/2;let o=new at;o.scale.setScalar(.046),o.rotation.z=Yt/2,o.add(s,r),n.add(o),n.spin=o,n.h1=r,n.h2=r}for(let n in e)dn(e[n],0,1);return e}function b_(i){let e=new at,t={...Te,uT:{value:.3}},n=St+"varying vec3 vW,vL,vN;void main(){vL=position;vN=mat3(modelMatrix)*normal;vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",s="vec3 up=uSkyCol/max(uPass,.04);",r=new Fe(new co($a,48).rotateX(Yt/2),new lt({uniforms:t,side:Et,transparent:!0,vertexShader:n,fragmentShader:St+`varying vec3 vW,vL,vN;uniform float uT;
    void main(){if(uMir>.5)discard;${s}float a=atan(vL.z,vL.x),r=length(vL.xz)/${$a},lim=.965+.010*sin(a*3.+1.)+.005*sin(a*8.);if(r>lim+.02)discard;
      vec3 d=normalize(vW-cameraPosition);vec2 p=vL.xz,h=d.xz;float A=dot(h,h),B=dot(p,h),C=dot(p,p)-${$a}*${$a},k=(-B+sqrt(max(0.,B*B-A*C)))/max(A,1e-4),y=k*d.y,top=uT*.92;vec3 c;vec3 sun=uSunCol*max(uSunAir.y,0.)*.5;
      if(y>top){vec2 q=(p+h*(top/d.y))*9.;c=up*vec3(.95,1.,1.04)*(1.25+.25*sin(q.x*2.+uTime*1.7)*sin(q.y*2.3-uTime*1.3))+sun*.6;}
      else{float v=y/top;vec2 w=p+h*k;float an=atan(w.y,w.x);c=(up*.62+sun*.7)*mix(vec3(.16,.30,.28),vec3(.74,.90,.94),pow(v,.9))*(.88+.10*sin(y*330.+an)+.14*(vn(vec3(an*4.,y*26.,3.))-.5));c*=mix(.72,1.,smoothstep(.0,.10,v));}
      c*=1.-.35*smoothstep(lim-.09,lim,r);gl_FragColor=vec4(fog(c,vW),smoothstep(lim+.02,lim-.01,r));}`}));r.position.set(Ls,-.006,an);let o=new Fe(new lr(1,1,1,40,24,!0).translate(0,-.5,0),new lt({uniforms:t,side:Et,transparent:!0,depthWrite:!1,blending:dr,vertexShader:St+`varying vec3 vW,vN;varying float vD;void main(){float d=-position.y,D=d*1.7;vD=d;vec3 ax=normalize(mix(vec3(0.,1.,0.),uSun,.55*smoothstep(.02,.4,dot(uSunCol,vec3(.33))/max(dot(uSkyCol,vec3(.33))*4.,1e-3))));float r=${$a}*(.93+.95*d);vec3 P=vec3(${Ls},-.012,${an})-ax*D+vec3(position.x*r,0.,position.z*r);vW=P;vN=vec3(position.x,0.,position.z);gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,fragmentShader:St+`varying vec3 vW,vN;varying float vD;void main(){if(uMir>.5)discard;${s}vec3 V=normalize(cameraPosition-vW);vec2 v=normalize(V.xz),n=normalize(vN.xz);float f=abs(dot(v,n));vec3 c=(up+uSunCol*.55*max(uSunAir.y,0.))*exp(-uKd*vD*1.7*1.35)*vec3(.040,.034,.022)*pow(f,2.2)*(1.-smoothstep(.55,1.,vD))*(.85+.3*vn(vec3(vW.xz*7.,vW.y*2.-uTime*.05)));gl_FragColor=vec4(c*exp(-uC*length(cameraPosition-vW)*.6),1.);}`}));return e.add(r,o),dn(e,0),e.visible=!1,e.uT=t.uT,i.add(e),e}var U0=i=>{let e=z0(i*39.37*4);return(e>>2)+["","\xBC","\xBD","\xBE"][e&3]+" in"},w_={bass:[-5.528,3.273],perch:[-5.122,3.136],sunfish:[-5.179,3.237]},M_=(i,e,t)=>{let[n,s]=w_[e],r=Kt(1,z0(10**(n+s*y_(i*1e3))*t/28.35));return r<16?`${r} oz`:`${x_(r/16)} lb ${r%16} oz`},S_={bass:"Largemouth bass",perch:"White perch",sunfish:"Pumpkinseed"};function k0({scene:i,cam:e,life:t,world:n,change:s,canvas:r,fin:o}){let a=t.W,h=__(i),l={kind:"worm",pos:ae(.35,-.02,an),v:ae(),want:ae(.35,-.5,an),act:0,still:0,yaw:Yt,pitch:0,roll:0,L:.15,in:!0,near:!1,get hidden(){return!this.in},set hidden(I){},set gone(I){},r:.01},u=b_(i),f=()=>n.env.iced,m=null,c="worm",v=0,p=null,g=null,d=0,_=0,b=0,x=0,A=0,T=1.5,R=new Nt(4,26,5,I=>Kt(16e-5,Te.uPx.value*.62*T),qe({f:"alb=vec3(.20,.21,.15);tr=alb;gl=.6;cov=.52;"}));dn(R,0,1),i.add(R);let w=ae(),M=ae(),y=ae(),C=ae(),L=ae(),B=R0();a.noTouch=!0;try{x=+localStorage.getItem("pond.fishing.longest")||0}catch{}let D=new fr,O=new De,k=(I,F)=>{if(f())return l.want.set(Ls+Ie((I-Ls)*.12,-.07,.07),Ie(F,ot(Ls,an)+.02,-.05),an);l.want.set(Ie(I,-a.edge(an,-.06),a.edge(an,-.06)),Ie(F,ot(I,an)+.02,-.012),an)},V=I=>{O.set(I.clientX/innerWidth*2-1,1-I.clientY/innerHeight*2),D.setFromCamera(O,e);let{origin:F,direction:E}=D.ray,S=(an-F.z)/Rn(-.001,E.z);k(F.x+E.x*S,F.y+E.y*S)};addEventListener("pointermove",V),addEventListener("pointerdown",V);function H(I){if(!(p||g)){l.kind=I,l.L=Ir[I].L,j(l.want.x);for(let F of a.bass)F.wary=Rn(F.wary||0,3);B(Ir[I].hint,9)}}function j(I){f()&&(I=Ls),l.in=!0,l.pos.set(I,f()?-.06:-.02,an),l.v.set(0,-.4,0),se(l.pos,.35,5)}function se(I,F=1,E=12){if(f())return a.fx.bubbles(ae(I.x,Rn(-.05,I.y),I.z),E*.5|0,.03,.003);rn(I.x,I.z,F*1.5),a.fx.bubbles(ae(I.x,Rn(-.03,I.y),I.z),E,.03+.05*F,.004)}function Z(I){let F=Ir[l.kind],E=l.pos,S=l.v,W=l.want;if(p){d+=((p.pull<.05?1:0)-d)*He(I,.15);return}if(g?.on){d+=(0-d)*He(I,.15);return}let $=l.kind==="popper",le=W.x-E.x,J=($?-.006:W.y)-E.y,ne=N0(le,Kt(0,J)),te=Rn(F.vmax,ne/.16),pe=ne>.004?le/ne*te:0,_e=J>0?ne>.004?J/ne*te:0:Kt(J/.25,-Kt(.03,F.sink));l.kind==="plug"&&J<=0&&(_e=Kt(J/.3,-.09-Is(pe)*.55)),$&&(_e=J/.08),S.x+=(pe-S.x)*He(I,F.tau),S.y+=(_e-S.y)*He(I,F.tau),S.z+=((an-E.z)*3-S.z)*He(I,.3),E.addScaledVector(S,I),Oi(E,.01,L,-.004),E.add(L),$||(E.y=Rn(E.y,-.02));let he=S.length();l.act+=(he-l.act)*He(I,.16),l.still=he<.1?l.still+I:0,d+=((ne<.02||J<-.03&&Is(le)<.05?1:0)-d)*He(I,.25),$&&he>.42&&(_-=I)<0&&(_=.3,rn(E.x,E.z,.9),a.fx.bubbles(ae(E.x+(S.x>0?.03:-.03),-.03,E.z),7,.02,.0035)),!$&&E.y<ot(E.x,E.z)+.03&&he>.12&&G()<I*9&&a.fx.silt(E,1,.035),Is(S.x)>.06&&(l.yaw=S.x>0?0:Yt)}let Q=2.35,K=(I,F=.14)=>{I.prey=l,I.bit=!1,I.tasted=!1,I.mood("coil",F)};function N(I,F,E){if(p?.f===I)return ye(F);if(g?.f===I&&(g.on||I.hidden)){I.go=0;return}if(I.wary=Kt(0,(I.wary||0)-F),I.fresh&&Is(I.pos.x)>a.edge(I.pos.z,.3)&&(I.fresh=!1,I.L=I===a.father?G(.31,.4):G(.23,.53),I.r=I.L*.15,I.wary=G(8,20)),I.prey===l&&(I.m==="coil"||I.m==="strike")){if(I.m==="strike"&&!I.bit){I.T=.6;let $=I.mouth(M);$.distanceTo(l.pos)<I.L*.42&&l.pos.lerp($,He(F,.035))}if(E(F,a),I.bit&&!I.tasted){if(I.tasted=!0,G()<(l.kind==="popper"?.68:.82))return ee(I);B("It missed the hook. Leave the lure near this place."),I.away.copy(I.pos).sub(l.pos),I.mood("give",1.1),I.wary=G(5,11)}else I.m==="swallow"&&(I.mood("give",1),I.wary=G(4,9));return}if(I.m==="lure")return ve(I,F);if(E(F,a),I.wary>0||I.m==="give"||I.m==="strike"||I.m==="charge"||!l.in||p)return;let S=I.pos.distanceTo(l.pos);if(I.guards){l.pos.distanceTo(I.brood.at)<.6&&G()<F*1.6&&K(I,.1);return}let W=w.copy(l.pos).sub(I.pos).dot(I.heading(C))/Kt(S,.01);S<Q&&W>-.55?(I.see=(I.see||0)+F*(.07+.6*Rn(1,l.act*1.7))*fe(.22,1,a.act)*(1.35-S/Q)*(a.dark>.7?.5:1)*(I.L<.3?.55:1)*(a.iced?.85:1),I.see>.7&&!a.bass.some($=>$!==I&&$.m==="lure")&&(I.see=0,I.keen=0,I.mood("lure",G(13,22)),B("A bass has seen the lure."))):I.see=Kt(0,(I.see||0)-F*.1)}function ve(I,F){let E=l.pos,S=y.copy(E).sub(I.pos),W=S.length();S.divideScalar(Kt(W,.01));let $=I.L*.5+.12+.04*_t(I.age*.7),le=C.copy(E).addScaledVector(S,-$),J=W<$+.24,ne=l.act;if(le.y-=.025,I.drift.multiplyScalar(F0(-F*3)),I.finT=W<1?.95:.55,I.jawT=I.gillT=0,W>$+.09){let pe=I.toward(le);I.go=Ie(pe*2.6,.3,2)*fe(.5,1,a.act)}else I.dir.copy(S),I.go=0,I.drift.addScaledVector(S,(W-$)*F*2.4);I.keen+=F*(J?ne>.035&&ne<.8?.26+.5*Rn(1,ne/.25):l.kind==="popper"&&l.still<4?.24:.05:ne>.05?.05:0)*fe(.45,1,a.act),l.still>3&&(I.keen-=F*.15),J&&!I.told&&(I.told=!0,B("It follows. Move the lure a little, then stop."));let te=l.still>.22&&l.still<1.7||l.v.dot(S)>.16&&ne<1;if(J&&I.keen>.5&&te&&G()<F*2.6*I.keen)return I.told=!1,K(I);if(ne>1.45&&W<$+.35&&G()<F*5)return I.told=!1,I.away.copy(I.pos).sub(E),I.mood("give",1.8),I.wary=G(8,16),B("Too fast. The bass turned away.");(I.t>I.T||W>Q+.5)&&(I.told=!1,I.wary=G(9,18),I.move(a),B("It lost interest."))}for(let I of a.bass){let F=I.think.bind(I);I.think=E=>N(I,E,F)}for(let I of a.perch.fish)I.act=F=>{if(p?.f===I){ye(F),I.busy=.05;return}if(g?.f===I&&g.on){I.go=0,I.busy=.05;return}if(I.chase>0){I.chase-=F,I.toward(l.pos),I.go=a.iced?1.7:3.1,I.busy=.05,I.jawT=0;let E=I.mouth(M).distanceTo(l.pos);E<.07&&(I.jawT=1),(E<.034||!l.in||p)&&(I.chase=0,!p&&l.in&&G()<.5?ee(I):I.flee(l.pos,.4));return}!p&&l.in&&l.kind!=="popper"&&l.act>.05&&l.act<1.3&&I.pos.distanceTo(l.pos)<.8&&G()<F*(a.iced?.055:.035*a.act)&&(I.chase=1.8)};let Y=I=>a.bass.includes(I)?"bass":I===a.sunfish?"sunfish":"perch";function ee(I){p={f:I,t:0,T:0,tired:0,slack:0,hand:0,strain:0,tip:l.want.clone(),up:0,air:0,pull:0,rest:!0,power:0,dir:ae(0,-1,0)},I.turn0=I.turn,I.tau0=I.tau,I.alarm=I.burst=0,I.mood?.("hooked",99),I.nose=0,a.fry.scare(I.pos,.8),a.perch.scare(I.pos,.7),l.pos.y>-.12&&se(l.pos,1,16),B(Y(I)==="bass"?"A bass is on the line. Pull it up slowly.":"A white perch is on the line.",8)}function oe(I){I.turn=I.turn0,I.tau=I.tau0,I.jawT=I.gillT=0,I.list=0,I.accel=I.accel0??I.accel}function we(I){let F=p.f;p=null,oe(F),l.v.set(0,0,0),F.away.copy(F.pos).sub(l.pos).add(w.set(0,-.3,-.4)),F.mood?(F.mood("give",2.2),F.wary=G(40,80)):(F.busy=0,F.flee(l.pos,.8)),B(I)}function ye(I){let F=p.f,E=l.want,S=F.mouth(M),W=Kt(.35,F.L/.4);p.t+=I,p.T-=I;let $=y.copy(E).sub(S);$.y=Kt(0,$.y);let le=$.length();if($.divideScalar(Kt(le,.001)),p.pull=Ie((le-.07)/.62,0,1),p.T<0)if(p.rest=!p.rest&&p.t>1.6&&G()<.35+.55*p.tired,p.rest)p.T=G(.5,1.3)*(1+p.tired);else{p.T=G(.6,1.6)*(1-.45*p.tired),p.power=G(.65,1)*(1-.78*p.tired)*(a.iced?.72:1);let Ae=G()<.3&&F.pos.y>-1.15&&p.tired<.7;p.dir.set(-$.x*G(.2,1)+G(-.8,.8),Ae?1.2:-G(.05,.85),G(-.75,.45)),Is(F.pos.x)>a.edge(F.pos.z,-.45)&&(p.dir.x=-Math.sign(F.pos.x)*G(.5,1)),F.pos.z>-1.15&&(p.dir.z=-.6),F.pos.z<-2.2&&(p.dir.z=.6),F.pos.y<-1.55&&(p.dir.y=G(.1,.6)),p.dir.normalize()}let J=p.rest?0:p.power;F.dir.copy(p.rest?$:p.dir),F.go=p.rest?.5:(1.2+3.6*J)*Rn(1.5,Mh(.32/F.L)),F.turn=5.5,F.tau=.1,F.nose=0,F.coast=0,F.finT=.35+.5*(p.rest?1:0),F.jawT=.5+.25*J*_t(p.t*21),F.gillT=.45+.3*_t(p.t*5),J&&(F.lag=fe(F.lag,1*J*_t(p.t*17),He(I,.04))),F.list=1.25*Qe(p.tired,.62,1)*(p.rest?1:.3),F.pos.addScaledVector($,p.pull*(p.rest?1.05:.42)*(1+.5*p.tired)/Mh(W)*I),p.tired=Rn(1,p.tired+I*(.018+.075*p.pull*(p.rest?.5:1.3))/W),p.hand=Rn(.9,p.hand*F0(-I/.25)+Kt(0,C.copy(E).sub(p.tip).dot($))),p.tip.copy(E);let[ne,te,pe,_e]=a.iced?[.18,.42,2.4,.14]:[.3,.75,1.2,.22],he=J&&p.t>.9?Qe(p.hand,ne,te)*(.5+.5*J):0;if(p.strain=Ie(p.strain+I*(he>0?pe*he:-_e),0,1.1),p.slack=p.pull<.03?p.slack+I:Kt(0,p.slack-I*2),l.pos.copy(S),l.act=0,l.still=0,p.strain>.45&&!p.warned&&(p.warned=p.t,B("Too hard. Move the mouse slowly.")),p.strain<.15&&(p.warned=0),p.slack>1.2&&!p.loose&&(p.loose=!0,B("The line is loose. Move the mouse up.")),p.slack||(p.loose=!1),p.air>0){p.air-=I,p.air<=0?(F.pos.y=-.14,F.v=F.L*2,F.pitch=-.7,p.dir.set(p.dir.x,-.9,p.dir.z).normalize(),p.T=.5,se(F.pos,1.7,34),F.hidden=!1):F.hidden=p.air<.52;return}if(!a.iced&&S.y>-.1&&J>.35&&F.heading(C).y>.22&&F.v>F.L*1.7){p.air=.62,se(S,1.5,26),B("It jumps.");return}if(p.slack>3&&G()<I*.8)return we("The line was loose, and the fish threw the hook.");if(p.strain>1&&p.t-p.warned>3)return we("You pulled too hard. The hook came out.");p.up=p.tired>.6&&S.y>-.27&&E.y>-.22?p.up+I:Kt(0,p.up-I*.06),p.tired>.95&&F.pos.y<-.14&&(F.pos.y+=.14*I),p.tired>.62&&!p.said&&(p.said=!0,B("The fish is tired. Bring it to the surface.",6)),p.up>.45&&Ve(F)}let xe=Ye("div",{id:"catch"});document.body.append(xe);function Ve(I){let F=Y(I),E=.92+.22*I.seed;oe(I),se(I.pos,1.3,26),p=null,l.in=!1,b++,g={f:I,t:0,x:Ie(I.pos.x,-1,1),on:!f(),end:f()?4.2:5,from:I.pos.clone(),yaw:I.yaw,pitch:I.pitch,roll:I.roll,side:No(I.yaw)<0?-1:1},g.on?g.at=e.getWorldDirection(ae()).multiplyScalar(Kt(.44,I.L*1.5)).add(e.position).add(w.set(0,-.05*I.L,0)):I.hidden=!0;let S=I.L>x;if(S){x=I.L;try{localStorage.setItem("pond.fishing.longest",x.toFixed(4))}catch{}}xe.replaceChildren(Ye("b",{textContent:S_[F]}),Ye("span",{textContent:`${U0(I.L)} \xB7 ${M_(I.L,F,E)}${S&&b>1?" \xB7 your longest":""}`})),xe.className="on",B(""),de()}function U(I){g.t+=I;let{f:F,x:E,side:S,end:W}=g,$=g.t;if(g.on){let le=Qe($,0,1.4);F.pos.lerpVectors(g.from,g.at,le),F.pos.x+=.012*_t($*1.3)*le,F.pos.y+=.008*_t($*.9)*le,F.yaw=g.yaw+ki((S>0?-.28:Yt+.28)-g.yaw)*le+.09*_t($*.8)*le,F.pitch=fe(g.pitch,.2,le)+.03*_t($*1.1),F.roll=fe(g.roll,0,le)+.07*_t($*.63)*le,F.v=F.w=F.go=0,F.jawT=.4,F.gillT=.28+.26*_t($*4.2),F.finT=1,l.pos.copy(F.mouth(M)),l.v.set(0,0,0),$>W&&(g.on=!1,oe(F),F.v=F.L*.5,a.fx.bubbles(F.mouth(M),5,.02,.003),xe.append(Ye("span",{textContent:"Released"})),F.mood?(F.away.set(S,-.22,-.95),F.mood("give",1.7),F.wary=60,F.fresh=!0):(F.busy=0,F.flee(w.copy(F.pos).add(C.set(-S*.3,.1,.3)),.8)))}else $>W&&F.hidden&&(F.hidden=!1,F.pos.set(E,-.16,an-.1),F.v=F.L*.4,F.pitch=-.4,F.roll=0,F.yaw=E>0?Yt-.5:.5,se(F.pos,1.1,24),xe.append(Ye("span",{textContent:"Released"})),F.mood?(F.away.set(E>0?-1:1,-.8,-.7),F.mood("give",1.7),F.wary=60,F.fresh=!0):(F.busy=0,F.flee(ae(E,0,an+.2),1)));$>W+1.7&&F.mood&&F.m!=="move"&&F.fresh&&!g.gone&&(g.gone=!0,F.spot=F.spot||[-1.35,-1.02,-2.35,-.15],F.pace=.8,F.way=[ae((E>0?-1:1)*a.edge(-2.7,.7),-1.1,-2.7),ae(...F.spot.slice(0,3))],F.mood("move")),$>W+2.8&&(xe.className="",g=null,j(l.want.x))}function Ze(I){let F=p?p.f:g?.on?g.f:null;for(let ne in h)h[ne].visible=(l.in||!!F)&&ne===l.kind;let E=h[l.kind],S=l.pos,W=l.v,$=W.length(),le=l.yaw===0?1:-1,J=w.copy(S);if(l.kind==="worm"){let ne=E.body.pts,te=l.L/6,pe=Ie(-W.y*3.2,-1,1),_e=A*2*Yt*2.3;if(F){let he=No(F.yaw)*.005,Ae=-_t(F.yaw)*.005;for(let Pe=0;Pe<7;Pe++){let Ue=Pe-3,Ee=Is(Ue)/3,et=_t(A*2.1+Ue)*.004*Ee;ne[Pe].set(S.x+he+Ue*te*.17+et,S.y-.008-l.L*.46*Ee*(.35+.65*Ee),S.z+Ae+.01*Ee+Ue*.002)}}else for(let he=0;he<7;he++){let Ae=he-3,Pe=Is(Ae)/3;ne[he].set(S.x+Ae*te*(1-.22*Pe*Pe*Is(pe))-W.x*.035*Pe*Pe,S.y+Pe*Pe*.026*(pe+.15)+.0045*Pe*_t(_e+Ae*1.1)*($>.02?1:.25),S.z+.01*Pe*Pe*_t(_e*.8+Ae))}E.body.update(),E.hook.position.set(S.x,S.y+.004,S.z),E.hook.rotation.set(0,le<0?Yt:0,.2*_t(A*2)),J.y+=.007}else if(l.kind==="jig")l.pitch+=(Ie(W.y*.55,-.9,.5)*(W.y<0?_t(A*23)*.5+.4:.25)-l.pitch)*He(I,.06),l.turn=(l.turn||0)+I*(1.1*_t(A*.7)+W.y*9),E.position.set(S.x,S.y-.022,S.z),E.rotation.set(0,l.turn,l.pitch,"YZX"),E.h1.rotation.x=.25*_t(A*5),J.y+=.001,F&&(E.rotation.set(F.roll,F.yaw,F.pitch,"YZX"),J.copy(S));else{let ne=l.kind==="popper",te=Rn(1,$*1.6),pe=A*2*Yt*(4+5*te);l.pitch+=((ne?.42*(1-te):Ie(-.12-W.y*.3,-.6,.5)*te)-l.pitch)*He(I,.12),E.position.copy(S),E.rotation.set(ne?0:te*.42*_t(pe),(le>0?0:Yt)+(ne?0:te*.2*_t(pe+1)),l.pitch,"YZX"),F&&E.rotation.set(F.roll,F.yaw,F.pitch,"YZX");for(let _e of[E.h1,E.h2])_e.rotation.x=.3*_t(pe*.5+_e.position.x*9);J.x+=le*No(l.pitch)*l.L*.5,J.y+=_t(l.pitch)*l.L*.5,F&&F.heading(J).multiplyScalar(l.L*.5).add(S)}if(R.visible=l.in||!!F,T+=((g?.on?Kt(.44,g.f.L*1.5):1.5)-T)*He(I,.3),R.visible){let te=!p&&g?.on,pe=te?J.x+.16:l.want.x*.85+.55,_e=1.7,he=Ie((.012-J.y)/(_e-J.y),.001,1),Ae=fe(J.x,pe,he),Pe=te?J.z-.04:fe(J.z,an+.5,he),Ue=p&&!p.rest?_t(A*90)*(.002*p.pull+.01*p.strain):0,Ee=d*Rn(.1,(.012-J.y)*.16);if(f()){let et=.004*_t(A*1.1)+Ue;for(let z=0;z<4;z++){let me=z/3;R.pts[z].set(fe(J.x,Ls,me)+et*_t(Yt*me),fe(J.y,0,me),fe(J.z,an,me))}return R.update()}R.pts[0].copy(J),R.pts[1].set(fe(J.x,Ae,.33)-Ee+Ue,fe(J.y,.012,.33),fe(J.z,Pe,.33)),R.pts[2].set(fe(J.x,Ae,.67)-Ee*.7-Ue,fe(J.y,.012,.67),fe(J.z,Pe,.67)),R.pts[3].set(Ae,.012,Pe),R.update()}}let Oe,Ge;function q(I){m=I,u.visible=I,p&&(oe(p.f),p=null),!(!I&&l.kind!=="jig")&&(I&&l.kind!=="jig"&&(c=l.kind),l.kind=I?"jig":c,l.L=Ir[l.kind].L,g||j(l.want.x),k(l.want.x,I?-1:-.5),Ge?.mark(),B(Ir[l.kind].hint,9))}function Me(I){if(v=Ie(v+I*(l.act>.04&&l.act<1?1:-.35),0,9),v<3||p||g)return;let F=a.perch;if(F.call>0){F.call-=I;return}if(F.call=G(16,30),F.way=[ae(Ls+G(-.3,.3),Ie(l.pos.y-.06,-1.5,-.5),an-.42),ae(Ls+G(-.25,.25),Ie(l.pos.y,-1.5,-.5),an-.3),ae((G()<.5?-1:1)*a.edge(-2.6,.2),-1.35,-2.6)],N0(F.at.x,F.at.z)>3.6){let E=F.at.x<0?-1:1,S=ae(E*a.edge(-2.8,.4),-1.2,-2.8);F.fish.forEach(W=>W.pos.add(w.copy(S).sub(F.at))),F.goal.copy(S),F.at.copy(S)}}let de=()=>{Oe&&(Oe.textContent=`${b?`Caught: ${b}`:"No fish yet"}${x?` \xB7 Longest: ${U0(x)}`:""}`)};function be(I){Ge=E0("Lure",Object.entries(Ir).map(([S,{name:W}])=>[S,W]),()=>l.kind,H),Oe=Ye("span"),de();let F=Ge.mark,E=[...Ge.querySelectorAll("button")];Ge.mark=()=>{F(),E.forEach((S,W)=>{let $=Object.keys(Ir)[W]==="jig";S.disabled=$!==!!f(),S.title=S.disabled?$?"For winter with ice":"Not through the ice":""})},Ge.mark(),r.style.cursor="none",I.append(Ge,...bh(n,s),Oe),B("Move the mouse to move the lure. Slow moves and pauses work best.",12)}return{ui:be,lure:l,aim:k,choose:H,get H(){return p},get held(){return g},get caught(){return b},start:{season:"summer",hour:17.6,weather:"partly"},barAt:"top",busy:()=>!!(p||g),step(I,F){if(A=F,!!f()!==m&&q(!!f()),m&&(u.uT.value=Kt(.08,n.env.ice),Me(I)),g&&U(I),o.near.value+=((g?.on?0:1)-o.near.value)*He(I,.3),Z(I),Ze(I),B.step(I),l.in&&!p&&l.act<.5)for(let E of a.young||[])!E.off&&E.at.distanceTo(l.pos)<.75&&E.t>(E.look||0)&&G()<I*.5&&(E.look=E.t+G(8,16),E.next=E.t+5,E.to=ae(l.pos.x+G(-.1,.1),Ie(l.pos.y-.05,-1.7,-.2),l.pos.z-.12))}}}var{sin:Si,cos:Fo,PI:Lr,max:Kn,min:Ti,abs:xS,sqrt:Za,floor:Gi,ceil:yS,hypot:T_}=Math;function O0(i=4096,e=512,t=5){let n=ci(t),s=new Float32Array(i*e*4),r=new Float32Array(i*e*4),o=(p,g)=>p+(g-p)*n();for(let p=0;p<s.length;p+=4)s[p]=r[p]=.26,s[p+2]=r[p+2]=.5;let a=e-34,h=(p,g,d,_,b,x)=>{let A=d+p[g+3]*(1-d),T=d/A;p[g]+=(_-p[g])*T,p[g+1]+=(b-p[g+1])*T,p[g+2]+=(x-p[g+2])*T,p[g+3]=A},l=(p,g,d,_,b,x)=>{if(g<0||g>=e)return;let A=((e-1-g)*i+(p%i+i)%i)*4;h(s,A,d,_,b,x),b!==1&&h(r,A,d,_,b,x)},u=(p,g,d,_,b,x,A=.75)=>{_=Kn(0,Ti(1,_));let T=o(-.5,.5),R=Fo(T),w=Si(T),M=d*o(.8,1.15),y=Kn(.5,d*A*o(.8,1.15)),C=d+1;for(let L=Gi(g-C);L<=g+C;L++)for(let B=Gi(p-C);B<=p+C;B++){let D=B+.5-p,O=L+.5-g,k=(D*R+O*w)/M,V=(O*R-D*w)/y,H=(1-Za(k*k+V*V))*Ti(M,y)+.5;H>0&&l(B,L,Ti(1,H),_,b,x)}},f=(p,g,d,_,b,x,A,T)=>{let R=d-p,w=_-g,M=R*R+w*w||1,y=b/2,C=y+1,L=Ti(1,b);for(let B=Gi(Ti(g,_)-C);B<=Kn(g,_)+C;B++)for(let D=Gi(Ti(p,d)-C);D<=Kn(p,d)+C;D++){let O=D+.5-p,k=B+.5-g,V=Kn(0,Ti(1,(O*R+k*w)/M)),H=Kn(y,.5)+.5-T_(O-R*V,k-w*V);H>0&&l(D,B,Ti(1,H)*L,x,A,T)}};function m(p,g,d,_,b,x){let A=o(-.025,.025),T=g-d,R=d*[o(.13,.18),o(.2,.27),o(.2,.25)][_],w=y=>p+A*(g-y)+(_===1?Si((g-y)/d*5+b*9)*d*.006:0);f(p,g,w(T+d*.5),T+d*.5,Kn(1.3,d*.017),.3*x,.5,b),f(w(T+d*.5),T+d*.5,w(T),T+d*.03,Kn(.8,d*.008),.3*x,.5,b);let M=[.05,o(.24,.4),.08][_];if(_===1)for(let y=g-d*M;y>T+d*.015;){let C=(y-T)/(d*(1-M)),L=w(y),B=Ti(1,.16+1.25*C)*(C>.8?1-(C-.8)*1.6:1);for(let D of[-1,1]){if(n()<.13*C+.03)continue;let O=R*B*o(.55,1.18),k=o(.02,.2)+.3*(1-C),V=Kn(5,Gi(O/.85));for(let H=0;H<V;H++){let j=n()**.8,se=L+D*O*j,Z=y-O*k*j*j-o(-.6,1)*(1.2+3.4*Si(j*Lr*.85)),Q=(.16+.2*j+.16*(1-C)+(D<0?.1:0)+.12*(n()-.35))*x;u(se,Z,o(1.2,2.7),Q,0,b,.62)}n()<.5&&f(L,y,L+D*O*.55,y-O*k*.3,.8,.2*x,.5,b)}y-=d*o(.026,.058)*(.55+.6*C)}else for(let y=g-d*M;y>T;){let C=(y-T)/(d*(1-M)),L=w(y),B=C**.88*o(.74,1.1)+.02;for(let D of[-1,1]){let O=Kn(1.4,R*B*o(.72,1.14)),k=_?o(.08,.26):o(.14,.36),V=Kn(3,Gi(O/1.25));for(let H=0;H<V;H++){let j=n()**.62,se=L+D*O*j,Z=y+O*j*k+o(-1.6,1.8),Q=(.12+.22*j+.1*(1-C)+(D<0?.09:0)+.15*(n()-.4))*x;u(se,Z,o(1,2.1),Q,0,b,.7)}}y-=o(1.7,3.4)}for(let y=0;y<5;y++)u(w(T)+o(-.6,.6),T+y*1.6,.8+.22*y,.36*x,0,b,1.5)}function c(p,g,d,_,b,x){let A=g-d,T=d*o(.24,.34),R=g-d*o(.22,.34),w=x?.82*b:.4*b,M=(L,B,D,O,k)=>{let V=L+Fo(D)*O,H=B+Si(D)*O,j=L+Fo(D)*O*.5+o(-1.4,1.4),se=B+Si(D)*O*.5+o(-.8,.8),Z=(x?k>1.25?w:k>.8?.5*b:.33*b:w*(k<1?.86:1))*o(.85,1.12);if(f(L,B,j,se,k,Z,.5,_),f(j,se,V,H,k*.85,Z,.5,_),O>3.4){let Q=n()<.5?3:2;for(let K=0;K<Q;K++)M(V,H,D+o(-.62,.62),O*o(.58,.82),k*.64)}},y=p+o(-2,2);f(p,g,y,R,Kn(1.6,d*.022),w,.5,_);for(let L=0;L<3;L++)M(y,R+o(-3,6),-Lr/2+(L-1)*.42+o(-.15,.15),d*o(.145,.19),d*.013);let C=Array.from({length:19},()=>{let L=o(0,6.28),B=Za(n());return[p+Fo(L)*B*T*.72,A+d*.36+Si(L)*B*d*.3,T*o(.28,.46)]}).sort((L,B)=>B[1]-L[1]);for(let[L,B,D]of C)for(let O=0,k=Gi(D*D*.26)+12;O<k;O++){let V=o(0,6.28),H=Za(n()),j=Fo(V)*H,se=Si(V)*H,Z=(.3-.34*se-.16*j+.1*(1-(B-A)/d))*b*o(.62,1.3);u(L+j*D,B+se*D*.82,o(1.3,2.5),Kn(.05,Z),1,_,.85)}}for(let[p,g,d,_,b]of[[.74,150,170,330,14],[.92,130,130,300,6],[1.08,105,70,215,0]]){let x=Array.from({length:g},(A,T)=>{let R=(T+o(0,.9))/g*i,w=Si(R/i*2*Lr*3+1)+.7*Si(R/i*2*Lr*7+4)+o(-.9,.9);return{px:R,zone:w,h:o(d,_)*(.86+.16*Si(R/i*2*Lr*5+2)),t:o(.12,1),k:n()}}).sort((A,T)=>A.k-T.k);for(let A=0;A<i;A++)for(let T=Gi(a-d*.24-3*n());T<a+4;T++)l(A,T,1,.1*p*o(.8,1.2),0,.5);for(let{px:A,zone:T,h:R}of x){let w=T>.45;for(let M=0;M<46;M++){let y=n(),C=R*(w?.22:.17)*(1.05-.75*y);u(A+o(-1,1)*C,a-b-R*(.05+(w?.3:.6)*y),R*o(.022,.04),o(.085,.15)*p,0,.5,.8)}}for(let{px:A,zone:T,h:R,t:w}of x)T>.75?c(A,a-b,R*.78,w,p,!1):T>.45?c(A,a-b,R*.72,w,p,n()<.6):m(A,a-b,R*(T<-.8?1.12:1),T<-.8?1:T<-.1?0:2,w,p)}for(let p=0;p<520;p++){let g=o(0,i),d=o(6,17),_=o(.12,1),b=n()<.7?1:0;for(let x=0;x<26;x++){let A=o(Lr,2*Lr),T=Za(n());u(g+Fo(A)*T*d*1.5,a+3+Si(A)*T*d,o(1.4,2.8),(.2-.34*Si(A)*T)*o(.65,1.3),b,_,.8)}}for(let p=0;p<260;p++){let g=o(0,i),d=o(3,13)*(n()<.12?1.7:1),_=o(.4,.74),b=d*1.35,x=d*.62;for(let A=Gi(a+5-x);A<a+5;A++)for(let T=Gi(g-b);T<=g+b;T++){let R=(T+.5-g)/b,w=(A+.5-a-5)/x,M=(1-Za(R*R+w*w))*x+.5;M>0&&l(T,A,Ti(1,M),_*(w<-.55-.25*R?1:.6)*o(.92,1.08),0,.02)}}for(let p of[s,r]){let g=new Float32Array(i);for(let d=0;d<i;d++){let _=0;for(;_<a&&p[((e-1-_)*i+d)*4+3]<.55;)_++;g[d]=a-_}for(let d=0;d<i;d++){let _=0;for(let x=-14;x<=14;x+=2)_+=g[(d+x+i)%i]/15;let b=_*(.56+.16*n());for(let x=Gi(a-b);x<a+5;x++){let A=((e-1-x)*i+d)*4,T=p[A+3],R=(1-T)*Ti(1,(x-a+b)/5);if(R>.004){let w=R/(T+R);p[A]+=(.1-p[A])*w,p[A+1]+=(0-p[A+1])*w,p[A+2]+=(.5-p[A+2])*w,p[A+3]=T+R}}}}let v=p=>{let g=new Uint8Array(i*e*4);for(let _=0;_<g.length;_++)g[_]=Kn(0,Ti(255,p[_]*255+.5));let d=new xi(g,i,e,un);return d.wrapS=Bn,d.wrapT=Xi,d.generateMipmaps=!0,d.minFilter=Gt,d.magFilter=Rt,d.anisotropy=4,d.colorSpace=zi,d.needsUpdate=!0,d};return{full:v(s),bare:v(r),line:1-(a+5)/e,aspect:i/e}}var A_=`11 3.7 61 45 1.8 1;11 1.8 56 23 2.4 0;11 53.8 53 42 2.4 0;12 15.4 57 2 3.3 0;12 54 55 58 1.8 0;13 23.9 54 56 2.2 0;13 47.5 49 19 1.9 -1;2 31.8 89 16 2 0;14 50.7 74 9 2.1 1;15 20.7 71 50 3 0
0 40.5 56 32 2.2 1;0 9.2 59 9 2.3 0;0 56.7 60 43 2.5 -1;1 25.8 60 14 2.7 0;1 54.4 63 40 3.4 -1;20 41.4 45 17 1.3 0;20 22.2 40 15 2.2 0;20 46.2 33 58 2.5 1;19 45 45 8 2.9 -1;19 30.7 27 58 3.1 1
18 36.9 38 47 0 -1;18 50.1 33 22 3.5 -1;18 58.9 32 41 3.2 -1;19 50.8 8 52 .8 0;19 46.3 10 37 2.7 1;19 55.3 6 24 3.7 1;18 24.2 -34 23 1.9 -1;18 55.3 -26 18 2 -1;19 2.6 -29 53 2.6 0;18 21 -29 50 2.7 1;18 28 -25 25 2.8 1;18 45.7 -26 59 3.2 -1;18 5.8 -30 25 3 1;19 6.9 -27 40 3.3 1
16 29.4 -26 26 1 1;17 33.6 -37 6 1.6 -1;17 37.3 -43 0 1.9 0;16 .3 -22 37 2.3 -1;16 5.4 -19 48 2.6 -1;16 50.2 -34 18 2.3 1;17 42.5 -39 2 2.4 -1;15 58.9 -26 7 2.9 -1;16 21.2 -25 36 2.9 -1;16 35.9 -28 13 2.8 -1;17 30.8 -37 18 2.7 -1
15 17 -9 23 2.6 -1;14 50.9 -16 3 2.8 0;13 25.2 -11 10 1 -1;12 41.7 -1 27 2.7 0;13 2.2 10 58 2.8 1;14 15.7 19 11 0 1;14 45 27 4 2.4 1;13 54.7 18 24 2.7 0;14 32.1 38 19 3 0;15 1.9 40 23 3.5 1;15 34.7 26 43 2.2 0;16 30.2 21 29 2.8 1;16 41.3 31 36 2.8 0;17 15 36 49 3.2 1;16 42.9 38 55 3.5 1;17 .3 30 56 3.9 0
17 34.9 12 34 2.1 0;17 10.4 -15 43 2.4 0;16 37.2 -10 34 2.6 -1;16 14.3 -3 42 2.8 1;17 43.5 4 34 2.8 1;10 8.4 11 58 1.4 -1;11 49.1 14 34 2.1 0;10 20 19 51 2.1 1;11 14.1 20 31 2.6 0;11 14.2 15 26 3.3 0;9 45.9 23 46 3 0;7 45.3 28 2 1.1 1;7 34.6 31 53 1.6 0;6 37.7 16 24 1.9 0;6 22.9 22 31 2.9 1;6 43.9 25 8 3.1 1
7 39.3 5 13 .3 0;7 27.2 8 17 2.9 -1;6 45.1 -16 43 -1.5 -1;6 58.6 -28 58 1.5 -1;7 8.4 -26 24 1.8 0;6 22.7 -17 57 2 -1;7 24.1 -29 18 2.5 -1;5 14.5 -8 12 .1 -1;5 55.2 7 24 .5 1;5 25.1 6 21 1.6 -1;5 36.2 -1 12 1.7 -1;5 40.8 -1 57 1.8 -1;5 32 -0.3 0 2.2 -1;5 47.8 -9 40 2.1 -1;5 35.4 -5 55 2.8 -1
4 35.9 16 31 .9 1;5 26.3 28 36 1.7 -1;3 47.5 24 6 2.9 -1;3 44.9 24 7 3.7 -1;3 45.8 24 22 3.9 -1;3 49.2 24 3 3.6 -1;5 37.6 21 9 3 -1;5 16.7 46 0 .1 0;5 59.5 44 57 1.9 0;5 59.7 37 13 2.6 -1;4 57 33 10 2.7 1;3 24.3 49 52 1.8 0;3 8.2 40 57 2.1 -1;0 8.4 29 5 2.1 -1;1 9.7 35 37 2.1 1;2 3.9 42 20 2.3 1
23 4.8 15 12 2.5 -1;23 3.8 28 5 2.4 1;0 13.2 15 11 2.8 -1;21 44.2 9 53 2.4 1;2 7.2 23 28 2 1;1 54.6 20 48 2.6 0;0 43.6 -17 59 2 1;3 2.3 4 5 2.5 1;22 57.7 -29 37 1.2 0;21 31.6 -5 34 2.9 0;22 5.8 -0.3 0 3 0;21 47 -16 8 2.9 0;20 21 -14 47 3.1 1;9 27.6 -8 40 2 1
12 15.8 -17 33 2.6 -1;12 34.4 -23 24 2.7 0;12 29.9 -16 31 3 0;12 10.1 -22 37 3 1;17 56.6 51 29 2.2 1;17 30.4 52 18 2.8 0;21 18.6 62 35 2.5 0;12 56 38 19 2.9 0;5 32.7 -17 49 2.6 0;5 28.2 -20 46 2.8 0;5 39.6 -34 4 2.6 -1;8 3.6 -40 0 2.3 -1;20 37.5 14 36 3.6 0;20 39.6 15 55 3.8 -1;5 7.8 -5 5 2.8 0`,{sin:Hi,cos:jn,PI:Sh,log10:E_,sqrt:C_,abs:B0,floor:wS}=Math,Dr=Sh/180,R_=[[192.859,27.128],[266.405,-28.936]].map(([i,e])=>new X(jn(e*Dr)*jn(i*Dr),jn(e*Dr)*Hi(i*Dr),Hi(e*Dr)));function V0(){let i=ci(8),e=[],t=[],n=(r,o,a)=>{e.push(r.x,r.y,r.z),t.push(o,a,i())};for(let r of A_.split(/[;\n]/)){let[o,a,h,l,u,f]=r.trim().split(" ").map(Number),m=(o+a/60)*15*Dr,c=h<0||Object.is(h,-0),v=(B0(h)+l/60)*(c?-1:1)*Dr;n(new X(jn(v)*jn(m),jn(v)*Hi(m),Hi(v)),u,f)}for(let r=0;r<5200;r++){let o=2*i()-1,a=i()*2*Sh,h=C_(1-o*o),l=new X(h*jn(a),h*Hi(a),o),u=B0(l.dot(R_[0]));i()>.42+.58*Math.exp(-((u/.22)**2))||n(l,6.2+E_(.003+.997*i())/.5*.92,i()<.25?1:i()<.3?-1:0)}let s=new it;return s.setAttribute("position",new Ne(e,3)),s.setAttribute("st",new Ne(t,3)),s}function G0(i,e,t,n){let s=(h,l)=>{let u=e-h,f=Hi(l),m=jn(l),c=Hi(t)*f+jn(t)*m*jn(u),v=Hi(u)*m,p=jn(u)*m*Hi(t)-f*jn(t);return[v*jn(n)-p*Hi(n),c,-(p*jn(n)+v*Hi(n))]},r=s(0,0),o=s(Sh/2,0),a=s(0,Sh/2);return i.set(r[0],o[0],a[0],r[1],o[1],a[1],r[2],o[2],a[2])}var{sin:ln,cos:Ds,tan:Cf,PI:Nr,max:H0,min:X0,abs:P_,exp:US}=Math,Rf=(i,e=1)=>Math.atan2(i,e),I_=.075,L_=-.1,W0=i=>`
uniform sampler2D tShore,tBare;uniform float uAlt,uCover,uFog,uMoon,uMilky,uLod;uniform mat3 uStar;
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
    vec3 X=normalize(cross(uSunAir,vec3(0.,1.,0.))),Y=cross(X,uSunAir);vec2 m=vec2(dot(d,X),dot(d,Y))/.0076;float rr=length(m);
    if(mu>0.&&rr<1.3){float z=sqrt(max(0.,1.-rr*rr)),ph=acos(clamp(2.*uMoon-1.,-1.,1.)),l=smoothstep(-.05,.12,m.x*sin(ph)+z*cos(ph));c+=smoothstep(1.02,.95,rr)*vec3(1.,.97,.88)*(l*.95+.02)*(.75+.35*vn(vec3(m*3.,2.)))*open*1.5;}}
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
}`;function D_(){let i=[],e=(t,n,s,r,o,a,h=.003,l=.55)=>{for(let u=0;u<t;u++){let f=(u+a)/t*2*Nr,m=[],c=[],v=[],p=7;for(let d=0;d<=p;d++){let _=d/p,b=r*ln(Nr*X0(1,.1+_*.9)**.85)**.75,x=n+l*_*_,A=.004+Ds(n+l*_*.5)*s*_,T=h+ln(n+l*_*.45)*s*_;for(let R of[-1,0,1]){let w=.3*b*R*R;m.push(Ds(f)*(A-w*ln(x))-ln(f)*b*R,T+w*Ds(x),ln(f)*(A-w*ln(x))+Ds(f)*b*R),c.push(o,_)}if(d<p)for(let R=0;R<2;R++){let w=d*3+R;v.push(w,w+1,w+3,w+1,w+4,w+3)}}let g=new it;g.setAttribute("position",new Ne(m,3)),g.setAttribute("uv",new Ne(c,2)),g.setIndex(v),g.computeVertexNormals(),i.push(g)}};return e(4,.06,.06,.0125,4,.2,.001,.25),e(8,.2,.062,.0115,0,0),e(8,.48,.058,.011,1,.5),e(7,.78,.051,.01,2,.2),e(6,1.05,.043,.0085,3,.1),e(16,.85,.022,.0016,5,0,.006,.3),e(12,1.15,.024,.0014,5,.4,.006,.2),Xn(i)}function N_(){let i=[],e=[],t=[],n=(m,c,v,p,g=[0,0,0])=>{[m,c,v].forEach((d,_)=>{i.push(...d),e.push(...p),t.push(g[_])})},s=[.03,.02,.012],r=[.75,.74,.7],o=[.55,.36,.05];for(let m of[-1,1]){let c=[[.2,.04,.1],[.22,.02,.42],[.13,0,.86],[-.1,0,.84],[-.24,.02,.42],[-.22,.04,.1]].map(([p,g,d])=>[p,g,d*m]),v=[.1,.45,.9,.9,.45,.1];n(c[0],c[1],c[5],s,[v[0],v[1],v[5]]),n(c[1],c[4],c[5],s,[v[1],v[4],v[5]]),n(c[1],c[2],c[4],s,[v[1],v[2],v[4]]),n(c[2],c[3],c[4],s,[v[2],v[3],v[4]]);for(let p=0;p<5;p++){let g=.11-p*.048;n([g+.022,0,.85*m],[g-.026,0,.85*m],[g-.012-.018*p,.03,(1.1-.035*P_(p-1))*m],s,[.9,.9,1.15])}}let a=[[.46,.012,.5],[.4,.04,.5],[.3,.062,.5],[.1,.085,0],[-.15,.075,0],[-.32,.035,0]],h=7,l=([m,c],v)=>[m,.01+c*Ds(v/h*2*Nr),c*.95*ln(v/h*2*Nr)];for(let m=0;m<5;m++)for(let c=0;c<h;c++){let v=m===0?o:m<2?r:s;n(l(a[m],c),l(a[m+1],c),l(a[m],c+1),v),n(l(a[m+1],c),l(a[m+1],c+1),l(a[m],c+1),v)}n([-.26,.02,.05],[-.26,.02,-.05],[-.56,.01,.15],r),n([-.26,.02,-.05],[-.56,.01,-.15],[-.56,.01,.15],r);let u=new it;u.setAttribute("position",new Ne(i,3)),u.setAttribute("color",new Ne(e,3)),u.setAttribute("aW",new Ne(t,1)),u.computeVertexNormals();let f=new Fe(u,new lt({side:Et,uniforms:{...Te,uBeat:{value:0}},vertexShader:"attribute vec3 color;attribute float aW;uniform float uBeat;varying vec3 vC,vN,vW;void main(){vec3 p=position;float s=sign(p.z);p.y+=uBeat*aW*aW*.62;p.z-=s*abs(uBeat)*aW*aW*.18;vC=color;vN=mat3(modelMatrix)*normalize(normal+vec3(0.,0.,-s*uBeat*aW*.8));vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:St+"varying vec3 vC,vN,vW;void main(){vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec3 E=uSkyCol*(.75+.75*N.y)+uSunCol*.8*max(dot(N,uSunAir),0.);vec3 c=mix(vC*E,uSkyCol*vec3(.92,1.,1.06)*.8,.10);gl_FragColor=vec4(c,1.);}"}));return f.frustumCulled=!1,f}function Th({scene:i,cam:e,gl:t,life:n,world:s,change:r,canvas:o}){Te.uPadLight.value=.45,s.low=[.25,za+.36];let a=n.W,h=O0(),l={tShore:{value:h.full},tBare:{value:h.bare},uStar:{value:new st},uMilky:{value:0},uLod:{value:1.6},uAlt:{value:.5},uCover:{value:0},uFog:{value:0},uMoon:{value:.9},uSlab:{value:new De}},u=new Qt(70,1,.05,400),f=new Qt,m=new pt;u.layers.set(3),u.layers.enable(4),f.layers.set(3);let c=new Dt(4,4,{type:Dn,samples:4,generateMipmaps:!0,minFilter:Gt,magFilter:Rt}),v=new Dt(4,4,{type:Dn,samples:2}),p="uniform vec2 uSlab;float snowTop(vec2 p){float w=p.y+.7*sin(p.x*.41),a=.5+.24*sin(w*1.05+p.x*.33)+.14*sin(p.x*1.27-w*.62+2.1)+.09*sin(p.x*2.9+w*1.7+.6)+.035*sin(p.x*6.3-w*4.1);return uSlab.y*(.62+.72*a);}",g="varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",d={...Te,...l},_=new Fe(new Zi(300,300,300),new lt({uniforms:d,side:tn,depthWrite:!1,vertexShader:g,fragmentShader:St+W0(h)+"varying vec3 vW;void main(){gl_FragColor=vec4(view(normalize(vW-cameraPosition),1.,0.),1.);}"}));_.renderOrder=-10;let b=`vec2(atan(d.x,-d.z)/2.0944+.185,${h.line.toFixed(5)}+(asin(d.y)-.0004)/.250)`,x=new da(V0(),new lt({uniforms:{...d,uPx:{value:1},uShow:{value:0}},transparent:!0,depthWrite:!1,blending:dr,vertexShader:St+"uniform sampler2D tShore,tBare;uniform mat3 uStar;uniform float uPx,uShow,uCover;attribute vec3 st;varying vec4 vC;varying float vS;void main(){vec3 d=uStar*position;float e=d.y;vec2 uv="+b+";float tree=uv.y<.98?(uLeaves>.5?textureLod(tShore,uv,1.).a:textureLod(tBare,uv,1.).a):0.,air=exp(-.16/max(e+.02,.02)),tw=1.+.35*smoothstep(.35,.05,e)*sin(uTime*(5.+4.*st.z)+st.z*60.);float b=pow(2.512,1.9-st.x)*air*tw*uShow*(1.-tree)*smoothstep(.0,.03,e);vC=vec4(st.y>.5?vec3(1.,.80,.60):st.y<-.5?vec3(.78,.88,1.):vec3(1.,.97,.93),b);vS=uPx*(1.9+2.1*smoothstep(3.4,-1.,st.x));gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+d*140.,1.);gl_PointSize=vS;if(b<.006||e<0.)gl_Position=vec4(2.,2.,2.,1.);}",fragmentShader:"varying vec4 vC;varying float vS;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vC.rgb*vC.a*exp(-r*r*3.2)*smoothstep(1.,.7,r),1.);}"}));x.renderOrder=-9;let A=new it,T=[],R=[],w=170,M=150;for(let xe=0;xe<=w;xe++){let Ve=.25*560**(xe/w);for(let U=0;U<=M;U++){let Ze=(U/M-.5)*2.7;if(T.push(ln(Ze)*Ve,0,-Ds(Ze)*Ve),xe<w&&U<M){let Oe=xe*(M+1)+U;R.push(Oe,Oe+1,Oe+M+1,Oe+1,Oe+M+2,Oe+M+1)}}}A.setAttribute("position",new Ne(T,3)),A.setIndex(R);let y=new Fe(A,new lt({uniforms:{...d,tMir:{value:v.texture},uMirM:{value:m},uRip:Te.uRip},side:Et,vertexShader:St+_i+p+"varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;float d=length(vW.xz);if(uIce<.5)vW.y+=wave(vW.xz,uTime).x*smoothstep(26.,6.,d);else vW.y+=snowTop(vW.xz);gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fragmentShader:St+_i+p+W0(h)+`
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
      }`}));for(let xe of[_,y,x])xe.frustumCulled=!1,xe.layers.set(4),i.add(xe);let C=i.children.find(xe=>xe.isGroup&&xe.children.length===8),[,,L,,B,,,D]=C.children,O=xe=>xe.traverse(Ve=>{Ve.isMesh&&Ve.layers.enable(3)});O(L),B.children.slice(0,2).forEach(O),O(D);for(let xe of["loon","turtle","frog","beaver"])a[xe].group&&O(a[xe].group);let k=ui(D_(),qe({vd:_i+"uniform float uBloom;",v:"vec3 o=M[3].xyz;float gs=smoothstep(0.,.16,uPads*1.16-.93);vec3 l=P-o;float bl=uv.x>3.5&&uv.x<4.5?1.:uBloom;l.xz*=mix(.30,1.,bl);l.y*=mix(1.35,1.,bl);N=normalize(mix(vec3(N.x,.3,N.z),N,bl));P=o+l*gs;P.y+=wave(o.xz,uTime).x+.003;if(gs<.02)P=vec3(0.,60.,0.);vX.xy=uv;",f:`
    float t=vX.y,k=vX.x;if(k<3.5){alb=mix(vec3(.60,.61,.52),vec3(.74,.74,.73),smoothstep(.0,.5,t));alb=mix(alb,vec3(.74,.60,.62),.18*smoothstep(1.5,.0,k)*smoothstep(.4,1.,t));tr=vec3(.46,.47,.42);gl=.12;ao=mix(.55,1.,t)*mix(1.,.86,k/4.);}
    else if(k<4.5){alb=mix(vec3(.10,.14,.04),vec3(.15,.09,.045),t);gl=.3;}else{alb=mix(vec3(.62,.34,.03),vec3(.80,.52,.05),t);tr=alb*.4;gl=.1;ao=.9;}`}),df.map((xe,Ve)=>({p:[xe.x,0,xe.z],r:[0,xe.yaw,0],s:xe.R*(1.02+.1*(Ve%3))})),[3]);i.add(k);let V=new bn,H=new wn(-1,1,1,-1,0,1),j={...d,tA:{value:c.texture},uRes:{value:new De},uTan:{value:.7},uPD:{value:.6},uRot:{value:new st},uE:{value:new X},uFw:{value:new X(0,0,-1)},uExp:{value:1},uDa:{value:0},uFall:{value:new De}},se=new it;se.setAttribute("position",new Ne([-1,-1,0,3,-1,0,-1,3,0],3));let Z=new Fe(se,new lt({uniforms:j,depthTest:!1,depthWrite:!1,transparent:!0,vertexShader:"varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:St+_i+p+`
      varying vec2 u;uniform float uDa;uniform sampler2D tA;uniform vec2 uRes,uFall;uniform float uTan,uPD,uExp;uniform mat3 uRot;uniform vec3 uE,uFw;
      vec3 curve(vec3 x){x*=.72;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
      vec3 grade(vec3 c){c*=uExp;vec2 v=(u-.5)*vec2(1.,.82);c*=1.-.62*dot(v,v)*1.1;c=curve(c);c=mix(c,c*c*(3.-2.*c),.42);return pow(c,vec3(1./2.2));}
      vec3 at(vec2 p){return texture2D(tA,p).rgb+max(textureLod(tA,p,5.).rgb-1.4,0.)*.10+max(textureLod(tA,p,7.).rgb-1.2,0.)*.08;}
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
        c+=(fract(sin(dot(gl_FragCoord.xy+fract(uTime)*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*.014;
        float da=uDa,A=1.-(1.-a)*(1.-da);gl_FragColor=vec4(c*a/max(A,1e-3),A);
      }`}));Z.frustumCulled=!1,V.add(Z);let Q=N_(),K={t:0,on:0,wait:25,b:0};Q.layers.set(3),Q.visible=!1,i.add(Q);let N=new De,ve=new hn(0,0,0,"YXZ"),Y=.6,ee=.5,oe=()=>a.here.eagle&&a.dark<.6&&s.w.fog<.5&&s.w.rain<.5,we=Q.position,ye=(xe=Math.random()<.5?-1:1)=>{oe()&&!K.on&&(K.on=1,K.t=16,K.s=xe)};return{start:{},barAt:"bottom",A:l,stars:x,fly:ye,bright:()=>(s.alt??1)>-.05?j.uExp.value*ee:0,ui(xe){xe.append(...bh(s,r),...C0(n,Ve=>{Ve==="Beaver"?a.beaver.call(s.env.iced?"cross":["surface","slap","carry"][K.b++%3]):Ve!=="Eagle"?n.call(Ve):ye()},Ve=>Ve!=="Eagle"||oe()))},step(xe){if(a.eagle.want=!1,K.t+=xe,!K.on){(K.wait-=xe)<0&&oe()&&(K.on=1,K.t=0,K.s=Math.random()<.5?-1:1),Q.visible=!1;return}let Ve=K.s*(-88+2.05*K.t),U=K.s*K.t*.46,Ze=21,Oe=14.5+2.6*ln(K.t*.06)+1.1*ln(K.t*.21);if(K.t>88){K.on=0,K.wait=90+200*Math.random();return}we.set(Ve+Ze*Ds(U),Oe,-54+Ze*.8*ln(U));let Ge=Rf(Ds(U)*K.s*.8,-ln(U)*K.s)*-1;Q.rotation.set(-.4*K.s,Ge,0,"YXZ"),Q.visible=!0;let q=K.t%11,Me=Qe(q,0,.4)*(1-Qe(q,1.5,2.1));Q.material.uniforms.uBeat.value=.1+.02*ln(K.t*1.7)+Me*.75*ln(K.t*2*Nr*2.7)},camera(xe,Ve){let U=xe.aspect<1?-.02:-.035;xe.position.set(.01*ln(Ve*.23),-.075,.01*ln(Ve*.17)),xe.rotation.set(U,L_+.003*ln(Ve*.19),0,"YXZ"),xe.updateMatrixWorld()},over(xe){t.getDrawingBufferSize(N);let Ve=N.x,U=N.y;(c.width!==Ve||c.height!==U)&&(c.setSize(Ve,U),v.setSize(Ve>>1,U>>1));let Ze=Te.uIce.value>.5?s.env.ice:0,Oe=e.fov*Nr/360;Y=Ze?1.9:.62;let Ge=.1*Cf(Oe),q=I_+(Ze?.02+.21*s.env.snow:0),Me=-Rf(q/Y)-Rf(Ge);u.fov=e.fov,u.aspect=e.aspect,u.updateProjectionMatrix(),u.position.set(e.position.x,q+(Ze?0:.35*Xp(0,-.3,xe)),e.position.z),u.rotation.set(Me,e.rotation.y,.0022*ln(xe*.5),"YXZ"),u.updateMatrixWorld(),f.position.set(u.position.x,-u.position.y,u.position.z),f.rotation.set(-u.rotation.x,u.rotation.y,-u.rotation.z,"YXZ"),f.fov=u.fov,f.aspect=u.aspect,f.near=.05,f.far=400,f.updateProjectionMatrix(),f.updateMatrixWorld(),m.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),l.uAlt.value=s.alt??.5,l.uCover.value=s.w.cloud,l.uFog.value=s.w.fog,l.uMoon.value=s.season==="now"?s.moon?.lit??.9:.95;let de=Ie(Te.uSunCol.value.y/.135,0,1)*Te.uNight.value,be=x.material.uniforms;j.uDa.value=.34*de,G0(l.uStar.value,s.lst||0,43.98*Nr/180,za),l.uMilky.value=(1-Qe(s.alt??0,-.3,-.2))*(1-.97*Qe(de,.02,.5))*(1-s.w.fog),be.uShow.value=1.1*(1-Qe(s.alt??0,-.26,-.08))*(1-.62*Qe(de,.02,.6))*(1-Qe(s.w.cloud,.15,.9))*(1-s.w.fog),be.uPx.value=U/900,x.visible=be.uShow.value>.002;let I=H0(.0045,Te.uSkyCol.value.x*.3+Te.uSkyCol.value.y*.6+Te.uSkyCol.value.z*.1)/Te.uPass.value;ee=I,j.uExp.value=X0(11,.92*(.87/I)**.7)*(Ze?1-.3*s.env.snow:1),j.uRes.value.set(Ve,U),j.uTan.value=Cf(Oe),l.uLod.value=Math.log2(2*Cf(Oe)/U/(.25/512)),j.uPD.value=Y,j.uRot.value.setFromMatrix4(u.matrixWorld),j.uE.value.copy(u.position),j.uFw.value.set(-ln(u.rotation.y),0,-Ds(u.rotation.y)),l.uSlab.value.set(H0(.05,Ze),.16*s.env.snow),j.uFall.value.set(s.w.rain,s.w.snow);let F=Te.uPass.value;Te.uSkyCol.value.multiplyScalar(1/F);let E=Te.uMir.value;Te.uMir.value=5,t.setRenderTarget(v),t.setClearColor(0,0),t.clear(),t.render(i,f),Te.uMir.value=4,t.setRenderTarget(c),t.clear(),t.render(i,u),Te.uMir.value=E,t.setRenderTarget(null),t.render(V,H),Te.uSkyCol.value.multiplyScalar(F)}}}var{round:Fs,floor:Z0,min:cs,max:Ai,abs:q0,cos:F_,sqrt:J0,PI:U_}=Math,Eh=864e5,K0=Date.UTC(1940,0,1),j0=43.98,Q0=-69.62,kn=(i,e,t)=>Fs((Date.UTC(i,e-1,t)-K0)/Eh),Ur=i=>new Date(K0+i*Eh),ko=i=>Ur(i).toISOString().slice(0,10),Ja=i=>kn(...i.split("-").map(Number)),Fr=(i,e={month:"long",day:"numeric",year:"numeric"})=>Ur(i).toLocaleDateString("en-US",{timeZone:"UTC",...e}),Ns=i=>`${Fs(i*9/5+32)} \xB0F`,Uo=i=>`${Ai(1,Fs(i/.0254))} in`,Ks=(i,e={},t)=>{let n=document.createElementNS("http://www.w3.org/2000/svg",i);for(let s in e)n.setAttribute(s,e[s]);return t?.append(n),n},ke={n:0},em=["hi","lo","mean","snow","rain","cloud","wind","water","ice","cover"],z_="temperature_2m_mean,temperature_2m_max,temperature_2m_min,snowfall_sum,precipitation_sum,cloud_cover_mean,wind_speed_10m_max",tm="https://archive-api.open-meteo.com/v1/archive",Nf=()=>{let i=Ts();return kn(i.year,i.month,i.day)};function k_(i){let e=atob(i),t=e.length/7,n=Ai(t,Nf())+400;for(let s of em)ke[s]=new Float32Array(n);ke.n=ke.archive=t;for(let s=0;s<t;s++){let r=o=>e.charCodeAt(s*7+o);ke.mean[s]=r(0)/2-45,ke.hi[s]=r(1)/2-45,ke.lo[s]=r(2)/2-45,ke.snow[s]=r(3)/4,ke.rain[s]=(r(4)/20)**2,ke.cloud[s]=r(5)/100,ke.wind[s]=r(6)}}function Y0(i){let e=Ja(i.time[0]),t=i.temperature_2m_mean,n=t.findLastIndex(Number.isFinite);if(!(e>ke.n))for(let s=Ai(0,ke.archive-e);s<=n;s++){let r=e+s;if(ke.n=Ai(ke.n,r+1),!Number.isFinite(t[s])){for(let o of em)ke[o][r]=ke[o][r-1];continue}ke.mean[r]=t[s],ke.hi[r]=i.temperature_2m_max[s],ke.lo[r]=i.temperature_2m_min[s],ke.snow[r]=i.snowfall_sum[s]||0,ke.rain[r]=i.precipitation_sum[s]||0,ke.cloud[r]=(i.cloud_cover_mean[s]??50)/100,ke.wind[r]=i.wind_speed_10m_max[s]||10}}async function O_(i){if(!i?.cloud_cover_mean)return;let e=Ja(i.time[0]);e>ke.n&&await fetch(`${tm}?latitude=${j0}&longitude=${Q0}&start_date=${ko(ke.n)}&end_date=${ko(e-1)}&daily=${z_}&timezone=America%2FNew_York`,{signal:AbortSignal.timeout(2e4),referrerPolicy:"no-referrer"}).then(t=>t.ok?t.json():null).then(t=>{t?.daily&&Y0(t.daily)}).catch(()=>{}),Y0(i),nm()}var Ff=i=>{let e=Ur(i);return Fs((e-Date.UTC(e.getUTCFullYear(),0,1))/Eh)+1};function nm(){eh(Array.from({length:ke.n},(i,e)=>({t:ke.mean[e],snowfall:ke.snow[e],rain:ke.rain[e],doy:Ff(e)})),(i,e,t,n)=>{ke.water[i]=e,ke.ice[i]=t,ke.cover[i]=n},.18)}var zo=new Map;function Ah(i){if(!zo.has(i)){let e={v:null};zo.set(i,e),zo.size>40&&zo.delete(zo.keys().next().value);let t=`${i<Nf()-60?tm:"https://api.open-meteo.com/v1/forecast"}?latitude=${j0}&longitude=${Q0}&start_date=${ko(i)}&end_date=${ko(i+1)}&hourly=temperature_2m,cloud_cover,precipitation,snowfall,wind_speed_10m&timezone=GMT&timeformat=unixtime`;fetch(t,{signal:AbortSignal.timeout(2e4),referrerPolicy:"no-referrer"}).then(n=>n.ok?n.json():null).then(n=>{let s=n?.hourly;s?.temperature_2m?.slice(0,29).every(Number.isFinite)&&(e.v=s)}).catch(()=>{})}return zo.get(i).v}var Pf=i=>i>.08?Ie(.16+.42*J0(i/3),0,1):0,If=i=>i>.05?Ie(.28+.6*J0(i/2),0,1):0,Lf={fog:0,storm:0};function $0(i,e,t){let n=!t&&Ah(i);if(n){let c=Ur(i),v=Ie((of(c.getUTCFullYear(),Ff(i),e)/1e3-n.time[0])/3600,0,n.time.length-1.001),p=Z0(v),g=v-p,d=A=>fe(n[A][p]??0,n[A][p+1]??0,g),_=d("snowfall"),b=d("precipitation"),x=Ai(If(_),_>.05?0:Pf(b));return{...Lf,cloud:Ai(d("cloud_cover")/100,x>.2?.92:0),snow:If(_),rain:_>.05?0:Pf(b),wind:Ie(d("wind_speed_10m")/40,.04,1),air:d("temperature_2m"),kmh:d("wind_speed_10m")}}let s=ke.rain[i],r=ke.snow[i],o=ke.wind[i]*.62,a=t?ke.mean[i]:(ke.hi[i]+ke.lo[i])/2-(ke.hi[i]-ke.lo[i])/2*F_((e-3.5)/24*2*U_);if(t)return{...Lf,cloud:ke.cloud[i],rain:r>.4||s<1?0:Ie(s/26,.12,.85),snow:r>.4?Ie(r/14,.2,1):0,wind:Ie(o/40,.04,1),air:a,kmh:o};let h=s>.6,l=Ie(.12+s/18,0,1),u=(i*7.31+13.7)%24,f=cs(q0(e-u),24-q0(e-u)),m=h&&f<12*l?1:0;return{...Lf,cloud:m?Ai(.9,ke.cloud[i]):ke.cloud[i],rain:m&&r<.4?Pf(s/24/l):0,snow:m&&r>=.4?If(r/24/l):0,wind:Ie(o/40,.04,1),air:a,kmh:o}}var B_=(i,e)=>(i.snow>.05?i.snow>.75?"heavy snow":"snow":i.rain>.05?i.rain>.72?"heavy rain":i.rain<.3?"light rain":"rain":i.cloud>.85?"cloudy":i.cloud>.3?e?"some clouds":"sun and clouds":e?"clear":"sun")+(i.kmh>38?", strong wind":"");function Df(){let i=[];for(let e=1940;kn(e,11,1)<ke.n;e++){let t=kn(e,7,1),n=cs(kn(e+1,7,1),ke.n),s={y:e,seg:[],days:0,top:0,at:t},r=-1;for(let o=t;o<=n;o++){let a=o<n?ke.ice[o]:0;a>.01?(r<0&&(r=o),s.days++,a>s.top&&(s.top=a,s.at=o)):r>=0&&(s.seg.push([r,o-1]),r=-1)}s.first=s.seg[0]?.[0],s.last=s.seg.at(-1)?.[1],s.open=s.last===ke.n-1,s.now=kn(e+1,7,1)>ke.n,i.push(s)}return i}function im(i){let{world:e,life:t,fade:n,canvas:s,manual:r}=i;if(document.head.append(Ye("style",{textContent:`
#day{position:fixed;left:0;top:0;padding:20px 110px 46px 26px;color:#fbf6ea;font:17px/1.45 system-ui,sans-serif;text-shadow:0 1px 10px rgba(0,0,0,.6),0 0 2px rgba(0,0,0,.45);pointer-events:none}#day.dark{color:#0f1c26;text-shadow:0 0 14px rgba(255,255,255,.45)}#day.under{background:radial-gradient(100% 100% at 0 0,rgba(16,11,5,.72),rgba(16,11,5,.5) 48%,rgba(16,11,5,0) 100%)}
#day b{display:block;font-size:34px;line-height:1.15;font-weight:650;letter-spacing:-.01em}#day p{margin:2px 0 0}
#ui.days{background:rgba(20,15,9,.84);padding:14px 20px 12px;gap:10px 10px}#ui.days input[type=date]{width:auto;font:inherit;color:inherit;background:#3b2f1d;border:0;border-radius:4px;padding:5px 7px;color-scheme:dark}#ui.days input[type=range]{width:170px}
#ui.days .set{margin-right:6px}#ui.days .head{display:flex;gap:14px;align-items:baseline;width:100%;margin-top:2px}#ui.days .head b{font-size:14px;font-weight:600}#ui.days .head button{margin-left:auto}
#ice{width:100%;height:150px;outline:none;cursor:pointer;overflow:visible}#ice text{fill:#f3ead8;opacity:.78;font:12px system-ui,sans-serif}#ice:focus-visible{outline:2px solid #d9a648;outline-offset:3px}
#tip{position:fixed;z-index:3;padding:8px 11px;border-radius:6px;background:#0f0b06;color:#f3ead8;font:13px/1.45 system-ui,sans-serif;pointer-events:none;white-space:nowrap;box-shadow:0 2px 14px rgba(0,0,0,.5)}#tip b{display:block;font-size:14px}#tip[hidden]{display:none}
#list{position:fixed;z-index:2;right:20px;top:20px;bottom:264px;width:min(560px,calc(100vw - 40px));overflow:auto;background:rgba(20,15,9,.95);color:#f3ead8;font:13px/1.3 system-ui,sans-serif;border-radius:8px}#list[hidden]{display:none}#list table{border-collapse:collapse;width:100%;font-variant-numeric:tabular-nums}#list th{position:sticky;top:0;background:#1d160d;text-align:left;font-weight:600;padding:9px 12px}#list td{padding:5px 12px}#list tr:nth-child(even) td{background:rgba(255,240,210,.05)}#list button{font:inherit;color:inherit;background:none;border:0;padding:0;text-decoration:underline;cursor:pointer}`})),!window.WEATHER_DAYS)return document.body.append(Ye("p",{id:"day",textContent:"The weather table (weather.js) is missing."})),{};k_(window.WEATHER_DAYS),nm();let o=Th(i),a=!0,h=y=>n(()=>{a=y,Te.uPadLight.value=y?.45:1});e.onSeason=null;let l={i:0,h:12,frac:0,live:!0,play:null,faded:-9,t:0},u=()=>cs(ke.n-1,Nf());l.i=u();let f=(y,C)=>{let L=Ie(y,0,ke.n-1),B=Ai(0,L-1),D=ke.ice[B]>0==ke.ice[L]>0,O=D?C:C<.5?0:1,k=H=>fe(ke[H][B],ke[H][L],O),V=k("ice");return{water:k("water"),ice:V,snow:V>0?Ie(k("cover")/.12,0,.9):0,deep:k("cover"),doy:Ff(L)}},m=()=>{let y=Ur(l.i),C=l.play==="year",L=C?l.frac:l.h/24,B=$0(l.i,l.h,C),D=f(l.i,L);D.air=B.air,e.past={year:y.getUTCFullYear(),doy:D.doy,frac:L,env:D,wx:B},e.hour=l.h,e.year()},c=y=>y.ice>.01;function v(y,C=l.h,L=null){l.i=Ie(y,1,ke.n-1),l.h=C,l.frac=l.h/24,l.live=!1,l.play=L,l.faded=l.t,e.season=e.weather="now",Ah(l.i),n(()=>{m(),t.season(e.env,!0)}),A()}function p(){l.live=!0,l.play=null,l.i=u(),l.faded=l.t,n(()=>{e.past=null,e.season=e.weather=e.hour="now",e.year(),t.season(e.env,!0)}),A()}function g(y){l.play===y?(l.play=null,y==="year"&&Ah(l.i)):(l.live&&v(u(),e.h,y),l.play=y,l.frac=l.h/24,y==="year"&&(l.i>ke.n-5&&v(l.i-365,12,y),l.h=12)),A()}let d=Ye("b"),_=Ye("p"),b=Ye("p"),x=Ye("div",{id:"day"},d,_,b);document.body.append(x);function A(){x.className=a?o.bright()>.46?"dark":"":"under";let y=e.dim>.6,C=e.env,L=l.i,B=l.live?null:e.past?.wx,D=e.env.iced?`Ice ${Uo(C.ice)}${(e.past?.env.deep??0)>.02?`, snow on the ice ${Uo(e.past.env.deep)}`:""}`:`Water ${Ns(C.water)}`,O=Ts();if(d.textContent=Fr(l.live?kn(O.year,O.month,O.day):L,{weekday:"long",month:"long",day:"numeric",year:"numeric"}),l.live)_.textContent=`${qa(e.h)}, now${e.live?`: ${e.live.name}, ${Ns(e.live.air)}`:""}`,b.textContent=D;else if(l.play==="year")_.textContent=`High ${Ns(ke.hi[L])}, low ${Ns(ke.lo[L])}`,b.textContent=D;else{let k=y&&e.moon?.alt>0&&B.cloud<.85?`, moon ${Fs(e.moon.lit*100)}% lit`:"";_.textContent=`${qa(l.h)}, ${B_(B,y)}, ${Ns(B.air)}${k}`,b.textContent=`High ${Ns(ke.hi[L])}, low ${Ns(ke.lo[L])}. ${D}`}T.show?.()}let T={};function R(y){y.classList.add("days");let C=Df(),L=null,B=null,D=Ye("input",{type:"date",min:"1940-01-02",ariaLabel:"Date"});D.addEventListener("change",()=>{D.value>=D.min&&D.value<=D.max&&v(Ja(D.value))});let O=(ne,te,pe)=>Ye("button",{type:"button",textContent:ne,ariaLabel:pe||ne,onclick:_e=>{te(),_e.currentTarget.blur()}}),k=ne=>{let te=Ur(l.i),pe=te.getUTCFullYear()+ne,_e=te.getUTCMonth(),he=cs(te.getUTCDate(),new Date(Date.UTC(pe,_e+1,0)).getUTCDate());v(kn(pe,_e+1,he))},V=Ye("input",{type:"range",min:0,max:23.95,step:.05,ariaLabel:"Time",oninput:()=>{l.h=+V.value,l.play=null,l.live?v(u(),l.h):(m(),A())},onchange:()=>V.blur()}),H=Ye("output"),j=O("Play the day",()=>g("day")),se=O("Play the year",()=>g("year")),Z=O("Today",p),Q=(ne,te=1)=>{let pe=1;for(let _e=1;_e<ke.n;_e++)ke[ne][_e]*te>ke[ne][pe]*te&&(pe=_e);return pe},K=Ye("select",{ariaLabel:"Records"}),N=[["Hottest day","hi",1,14,ne=>Ns(ne)],["Coldest day","lo",-1,7.5,ne=>Ns(ne)],["Most rain","rain",1,12,ne=>`${(ne/25.4).toFixed(1)} in`],["Most snow","snow",1,12,ne=>`${Fs(ne/2.54)} in`],["Strongest wind","wind",1,12,ne=>`${Fs(ne/1.609)} mph`],["Thickest ice","ice",1,12,ne=>Uo(ne)]].map(([ne,te,pe,_e,he])=>{let Ae=Q(te,pe);return{i:Ae,h:_e,t:`${ne}: ${he(ke[te][Ae])}, ${Fr(Ae)}`}});K.append(Ye("option",{textContent:"Records since 1940",value:""}),...N.map((ne,te)=>Ye("option",{textContent:ne.t,value:te}))),K.onchange=()=>{let ne=N[K.value];K.value="",K.blur(),ne&&v(ne.i,ne.h)};let ve=Ye("select",{ariaLabel:"View"},Ye("option",{textContent:"At the waterline",value:"1"}),Ye("option",{textContent:"Under the water",value:""}));ve.onchange=()=>{h(!!ve.value),ve.blur()};let Y=Ye("div",{id:"list",hidden:!0}),ee=O("Table",()=>{Y.hidden=!Y.hidden,Y.style.bottom=y.offsetHeight+12+"px",ee.setAttribute("aria-pressed",!Y.hidden)}),oe=Ks("svg",{id:"ice",tabindex:0,role:"img","aria-label":"Ice on the pond in each winter since 1940. Use the arrow keys to move and Enter to open a day."}),we=Ye("div",{id:"tip",hidden:!0});y.append(D,Ye("div",{className:"set",role:"group",ariaLabel:"Day"},O("\u2212",()=>v(l.i-1),"One day back"),Ye("span",{textContent:"Day"}),O("+",()=>v(l.i+1),"One day on")),Ye("div",{className:"set",role:"group",ariaLabel:"Year"},O("\u2212",()=>k(-1),"One year back"),Ye("span",{textContent:"Year"}),O("+",()=>k(1),"One year on")),Ye("label",{},"Time",V,H),j,se,ve,K,Z,Ye("div",{className:"head"},Ye("b",{textContent:"Ice on the pond, every winter since 1940"}),Ye("span",{textContent:"Calculated from the weather. Click on a day to see it."}),ee),oe),document.body.append(we,Y),y.append(Ye("a",{href:"https://open-meteo.com/",target:"_blank",rel:"noreferrer",textContent:"Weather: ERA5, Copernicus Climate Change Service, by Open-Meteo"}));let ye=4,xe=124,Ve=40,U=[11,12,1,2,3,4,5],Ze={w:0,slot:0},Oe=["Nov","Dec","Jan","Feb","Mar","Apr"],Ge,q,Me=[],de=(ne,te)=>ye+(te-kn(ne.y,11,1))/181.25*xe,be=ne=>Ve+(ne+.5)*Ze.slot;function I(){oe.replaceChildren();let ne=oe.clientWidth||y.clientWidth-40;Ze.w=ne,Ze.slot=(ne-Ve-6)/C.length;let te=cs(24,Ai(2,Ze.slot-Ai(2,Ze.slot*.2)));U.forEach((pe,_e)=>{let he=ye+(Date.UTC(pe>6?2001:2002,pe-1,1)-Date.UTC(2001,10,1))/Eh/181.25*xe;Ks("path",{d:`M${Ve} ${Fs(he)+.5}H${ne-6}`,stroke:"#f3ead8","stroke-opacity":.16},oe),_e<6&&(Ks("text",{x:0,y:he+xe/12+4},oe).textContent=Oe[_e])}),Me=C.map((pe,_e)=>{let he=Ks("g",{fill:"#4f9fe0"},oe);for(let[Ae,Pe]of pe.seg){let Ue=Ai(ye,de(pe,Ae)),Ee=cs(ye+xe,de(pe,Pe+1));Ee>Ue&&Ks("rect",{x:(be(_e)-te/2).toFixed(2),y:Ue.toFixed(1),width:te.toFixed(2),height:Ai(1.2,Ee-Ue).toFixed(1),rx:cs(3,te/3,(Ee-Ue)/2).toFixed(2)},he)}return pe.y%10===0&&(Ks("text",{x:be(_e),y:ye+xe+17,"text-anchor":"middle"},oe).textContent=pe.y),he}),q=Ks("circle",{r:4,fill:"none",stroke:"#fff","stroke-width":1.5,visibility:"hidden"},oe),Ge=Ks("circle",{r:5,fill:"#d9930c",stroke:"#140f09","stroke-width":2},oe),E()}let F=ne=>{let te=Ur(ne);return te.getUTCFullYear()-(te.getUTCMonth()<6?1:0)-1940},E=()=>{let ne=Ie(F(l.i),0,C.length-1);Ge.setAttribute("cx",be(ne)),Ge.setAttribute("cy",Ie(de(C[ne],l.i+l.frac),ye-2,ye+xe+3))},S=ne=>`Winter ${ne.y}\u2013${String(ne.y+1).slice(2)}`,W=ne=>ne.seg.length?`Ice from ${Fr(ne.first,{month:"long",day:"numeric"})} ${ne.open?"until now":"to "+Fr(ne.last,{month:"long",day:"numeric"})}`:ne.now?"No ice yet":"No ice";function $(ne,te,pe,_e){if(L!==null&&Me[L]?.setAttribute("fill","#4f9fe0"),L=ne,ne===null){we.hidden=!0,q.setAttribute("visibility","hidden");return}let he=C[ne];te=Ie(te,kn(he.y,11,1),cs(ke.n-1,kn(he.y+1,5,1))),B=[ne,te],Me[ne].setAttribute("fill","#8cc4f2"),q.setAttribute("visibility","visible"),q.setAttribute("cx",be(ne)),q.setAttribute("cy",de(he,te+.5)),we.replaceChildren(Ye("b",{textContent:`${Fr(te)}: ${ke.ice[te]>.01?`ice ${Uo(ke.ice[te])}`:"no ice"}`}),Ye("div",{textContent:`${S(he)}. ${W(he)}`}),...he.seg.length?[Ye("div",{textContent:`${he.days} ${he.days===1?"day":"days"} with ice, up to ${Uo(he.top)} thick`})]:[]),we.hidden=!1;let Ae=oe.getBoundingClientRect(),Pe=Ae.left+(pe??be(ne)),Ue=we.offsetWidth;we.style.left=Ie(Pe-Ue/2,8,innerWidth-Ue-8)+"px",we.style.top=Ae.top-we.offsetHeight-10+"px"}let le=ne=>{let te=oe.getBoundingClientRect(),pe=Ie(Z0((ne.clientX-te.left-Ve)/Ze.slot),0,C.length-1),_e=kn(C[pe].y,11,1)+Fs((ne.clientY-te.top-ye)/xe*181.25-.5);return[pe,_e]};oe.addEventListener("pointermove",ne=>{let[te,pe]=le(ne);$(te,pe)}),oe.addEventListener("pointerleave",()=>$(null)),oe.addEventListener("blur",()=>$(null)),oe.addEventListener("click",ne=>{let[te,pe]=le(ne);$(te,pe),v(B[1],l.live?12:l.h)}),oe.addEventListener("keydown",ne=>{let te={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-7],ArrowDown:[0,7]}[ne.key];if(ne.key==="Enter"&&B)return v(B[1],l.live?12:l.h);if(!te)return;ne.preventDefault();let pe=L??Ie(F(l.i),0,C.length-1),_e=Ie(pe+te[0],0,C.length-1),he=(B?.[1]??C[pe].at)-kn(C[pe].y,11,1);$(_e,kn(C[_e].y,11,1)+he+te[1])});let J=()=>{let ne=te=>{let pe={month:"short",day:"numeric"};return Ye("tr",{},Ye("td",{},Ye("button",{type:"button",textContent:`${te.y}\u2013${String(te.y+1).slice(2)}`,onclick:()=>v(te.seg.length?te.at:cs(kn(te.y+1,1,20),ke.n-1),12)})),...[te.seg.length?Fr(te.first,pe):te.now?"no ice yet":"no ice",te.seg.length?te.open?"until now":Fr(te.last,pe):"",te.days,te.seg.length?Uo(te.top):""].map(_e=>Ye("td",{textContent:_e})))};Y.replaceChildren(Ye("table",{},Ye("thead",{},Ye("tr",{},...["Winter","First ice","Last ice","Days with ice","Thickest ice"].map(te=>Ye("th",{textContent:te})))),Ye("tbody",{},...[...C].reverse().map(ne))))};T.show=()=>{D.max=ko(ke.n-1),document.activeElement!==D&&(D.value=ko(l.i)),(document.activeElement!==V||l.play)&&(V.value=l.live?e.h:l.h),H.textContent=l.live?"Now":qa(l.h),j.setAttribute("aria-pressed",l.play==="day"),se.setAttribute("aria-pressed",l.play==="year"),Z.disabled=l.live,Ge&&E()},T.data=()=>{C=Df(),I(),J(),T.show()},addEventListener("resize",I),T.data(),addEventListener("keydown",ne=>{ne.key==="Escape"&&!Y.hidden&&ee.click()})}let w=async()=>{await O_(e.live?.daily),l.live&&(l.i=u()),T.data?.(),A()};e.loaded&&e.loaded.then(w),i.q?.has("day")&&setTimeout(()=>v(Ja(i.q.get("day")),+i.q.get("at")||12),50);let M=0;return{near:290,stay:2e4,ui:R,view:h,camera:(y,C)=>{a&&o.camera(y,C)},over:y=>{a&&o.over(y)},A:o.A,stars:o.stars,go:(y,C,L)=>v(typeof y=="string"?Ja(y):y,C,L),live:p,play:g,S:l,D:ke,winters:Df,weatherAt:$0,step(y,C){if(o.step(y),l.t=C,l.play==="day"&&(l.h+=y*24/70,l.h>21&&Ah(cs(ke.n-1,l.i+1)),l.h>=24&&(l.i>=ke.n-2?(l.h=23.9,l.play=null):(l.h-=24,l.i++))),l.play==="year")for(l.frac+=y*365/120;l.frac>=1;){if(l.frac--,l.i>=ke.n-2){l.play=null;break}l.i++}if(!l.live){let L=f(l.i,l.play==="year"?l.frac:l.h/24);c(L)!==e.env.iced||t.jumps(L)&&C-l.faded>2.5?(l.faded=C,n(()=>{m(),t.season(e.env,!0)})):(m(),t.jumps(e.env)||t.season(e.env,!0))}(C-M>.2||C<M)&&(M=C,A())}}}var sm={fishing:k0,days:im,line:Th};var Ri=new URLSearchParams(location.search),Us=document.querySelector("canvas"),$t=new $c({canvas:Us,antialias:!1,powerPreference:"high-performance",stencil:!1});$t.outputColorSpace=vs;$t.toneMapping=Ui;$t.autoClear=!1;var kt=new Qt(52,1,.06,60),zr=new bn,am=new Jc,di=new Qt,Dh=new Dt(4,4,{type:Dn,samples:2}),lm=new pt,Of=new Dt(1024,1024,{generateMipmaps:!0,minFilter:Gt,depthBuffer:!1});Te.tMask.value=Of.texture;var cm=new xi(new Uint8Array(4),1,1);cm.needsUpdate=!0;var ja=new wn(-wo/2,wo/2,wo/2,-wo/2,.1,30);ja.position.set(Te.uMaskC.value.x,12,Te.uMaskC.value.y);ja.up.set(0,0,-1);ja.lookAt(Te.uMaskC.value.x,0,Te.uMaskC.value.y);ja.layers.set(2);kt.layers.set(0);di.layers.set(1);var Bo=new oh($t,kt);zr.add(Jp(),Zp(Dh.texture,lm),i0($t),r0());var js=T0(zr,kt,Ri,$t),Ih=Math.min(devicePixelRatio||1,1.3),hm=0,Ei=Ih,Ch=0,Uf=0,zf=15,kf=!1,Vo=!1,xn=+(Ri.get("t")||40),Qa=Ri.has("manual"),Ph=document.documentElement.dataset.idea,V_=sm[Ph],Ci=new Qc(Ri,(i,e)=>queueMicrotask(()=>js.season(i,e))),Lh=Bo.final.mat.uniforms;function Go(i){let e=Ci.step(i);Lh.exposure.value=Ci.exposure,Lh.night.value=Ci.night,Wt?.light?.(),js.weather(e)}var rm=Ri.has("clear")&&(()=>{Te.uC.value.setScalar(.02),Te.uKd.value.setScalar(.02),Te.uScat.value.setScalar(.004),Lh.exposure.value=.62});function um(){let i=innerWidth,e=innerHeight;$t.setPixelRatio(Ei),$t.setSize(i,e,!1),kt.aspect=i/e,kt.fov=i<e?84:70,hm=i<e?.13:0,kt.updateProjectionMatrix(),Te.uPx.value=2*Math.tan(kt.fov*Math.PI/360)/(e*Ei);let t=Math.round(i*Ei),n=Math.round(e*Ei);Bo.size(t,n),Dh.setSize(t>>1,n>>1)}addEventListener("resize",()=>{Vo=!0});um();Us.addEventListener("webglcontextrestored",()=>location.reload());function Oo(){if(Vo&&(Vo=!1,um()),Te.uTime.value=xn,Wt?.draw)return Wt.draw(xn);kt.position.set(.012*Math.sin(xn*.23),-1.12+.01*Math.sin(xn*.31),.012*Math.sin(xn*.17)),kt.rotation.set(.25+.003*Math.sin(xn*.27),hm+.004*Math.sin(xn*.19),.003*Math.sin(xn*.21),"XYZ"),kt.updateMatrixWorld(),(Ri.has("free")||Ri.has("follow"))&&js.freeCam?.(kt),Wt?.camera?.(kt,xn),Wt?.before?.(),am.render($t),$t.setClearColor(0,0),Te.uMir.value=2,Te.tMask.value=cm,$t.setRenderTarget(Of),$t.clear(),$t.render(zr,ja),Te.tMask.value=Of.texture,di.position.set(kt.position.x,-kt.position.y,kt.position.z),di.rotation.set(-kt.rotation.x,kt.rotation.y,-kt.rotation.z,kt.rotation.order),di.fov=kt.fov,di.aspect=kt.aspect,di.near=.06,di.far=30,di.updateProjectionMatrix(),di.updateMatrixWorld(),lm.multiplyMatrices(di.projectionMatrix,di.matrixWorldInverse),Wt?.noMirror||(Te.uMir.value=1,$t.setRenderTarget(Dh),$t.clear(),$t.render(zr,di)),Te.uMir.value=0,$t.setRenderTarget(Bo.main),$t.clear(),$t.render(zr,kt),Bo.finish(null),Wt?.over?.(xn)}var fm=i=>dm(()=>Ci.set("season",i));function dm(i){if(Qa){i();for(let s=0;s<6;s++)Go(1);return}Oo();let e=document.querySelector(".old"),t=document.createElement("canvas"),n=t.getContext("2d");t.className="old",t.width=Us.width,t.height=Us.height,n.drawImage(Us,0,0),e&&(n.globalAlpha=+getComputedStyle(e).opacity,n.drawImage(e,0,0,t.width,t.height),e.remove()),Us.after(t),i();for(let s=0;s<6;s++)Go(1);requestAnimationFrame(()=>requestAnimationFrame(()=>{t.style.opacity=0,setTimeout(()=>t.remove(),1e3)}))}function Bf(i){xn+=i,Te.uTime.value=xn,Go(i),rm&&rm(),Wt?.step?.(i,xn),js.step(i,xn),Wt?.after?.(i,xn)}var pm=(i,e)=>{i==="season"?fm(e):Ci.set(i,e)},Wt=V_?.({scene:zr,cam:kt,mirCam:di,gl:$t,life:js,world:Ci,post:Bo,fin:Lh,canvas:Us,q:Ri,change:pm,turn:fm,fade:dm,relight:Go,manual:Qa,get t(){return xn}});Wt?.sharp&&(Ih=Ei=Math.min(devicePixelRatio||1,Wt.sharp),Vo=!0);if(Wt?.start)for(let i in Wt.start)Ri.has(i)||Ci.set(i,Wt.start[i]);if(!Qa||Ri.has("ui"))if(Wt?.ui){let i=document.getElementById("ui");i.className=Wt.barAt||"",Wt.ui(i);let e=document.createElement("output");e.id="status",i.prepend(wh(Ci,Ph),...Ph==="line"?[e]:[]),Ph!=="days"&&i.append(Af());let t=()=>{e.textContent=Tf(Ci)};t(),setInterval(t,700);let n,s=!0,r=!0,o=l=>{clearTimeout(n),n=setTimeout(()=>{s&&(i.matches(":hover")||i.contains(document.activeElement))?o(2500):i.classList.add("off")},l)},a=l=>{i.classList.remove("off"),o(l)},h=l=>{let u=s,f=i.classList.contains("off");s=i.contains(l.target)||!(f&&Wt.busy?.())&&(Wt.barAt==="top"?l.clientY<(f?56:i.offsetHeight+12):l.clientY>innerHeight-Math.max(Wt.near||130,f?0:i.offsetHeight+12)),s?a(6e3):u&&!i.classList.contains("off")&&(o(r?8e3:Wt.barAt==="top"?2500:5e3),r=!1)};addEventListener("pointermove",h),addEventListener("pointerdown",h),addEventListener("keydown",l=>{(l.key==="Tab"||i.contains(document.activeElement))&&(s=!0,a(6e3))}),a(Wt.stay||6e3)}else D0({world:Ci,life:js,change:pm});Ri.has("call")&&setTimeout(()=>js.call(Ri.get("call")),2500);var om=0,Ka=0,Rh=0,Vf=16;function mm(i){requestAnimationFrame(mm);let e=i-om,t=Math.min(.05,e/1e3||.016);om=i,e>400&&(Ka=Rh=Ch=0),Bf(t),Oo(),Ka+=t,Rh++,Ka>2&&(Vf=Ka/Rh*1e3,Ka=0,Rh=0,Vf>21?(Uf=0,++Ch>1&&(Ch=0,kf&&(zf=Math.min(450,zf*4)),kf=!1,Ei>.6&&(Ei=Math.max(.6,Ei*.86),Vo=!0))):(Ch=0,++Uf>zf&&Ei<Ih&&(Uf=0,kf=!0,Ei=Math.min(Ih,Ei*1.1),Vo=!0)))}window.pond={scene:zr,gl:$t,post:Bo,mirRT:Dh,caustics:am,draw:Oo,ready:!0,life:js,world:Ci,cam:kt,U:Te,mode:Wt,sim(i){for(let e=0,t=Math.round(i*60);e<t;e++)Bf(1/60);return Oo(),xn},run(i,e){for(let t=0,n=Math.round(i*60);t<n&&e?.(t/60)!==!0;t++)Bf(1/60);Oo()},stats:()=>({ms:Vf,scale:Ei,calls:$t.info.render.calls})};if(!Qa){Us.style.opacity=0;let i=()=>{Us.style.opacity=1};Promise.race([Ci.loaded,new Promise(e=>setTimeout(e,3e3))]).then(()=>{for(let e=0;e<6;e++)Go(1);setTimeout(i,60)})}Qa?queueMicrotask(()=>{for(let i=0;i<6;i++)Go(1);Oo()}):requestAnimationFrame(mm);})();
