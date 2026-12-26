(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Od=0,Cu=1,Bd=2;var Ru=1,Vd=2,ns=3,ki=0,nn=1,Et=2,Cs=0,fr=1,_r=2,Pu=3,Iu=4,is=5,Ks=100,Gd=101,Hd=102,Wd=103,Xd=104,qd=200,Rs=201,Yd=202,$d=203,lo=204,Ki=205,Zd=206,Jd=207,Kd=208,jd=209,Qd=210,ep=211,tp=212,np=213,ip=214,hc=0,uc=1,fc=2,dr=3,dc=4,pc=5,mc=6,gc=7,Lu=0,sp=1,rp=2,Oi=0,op=1,ap=2,lp=3,cp=4,hp=5,up=6,fp=7;var Du=300,br=301,wr=302,vc=303,xc=304,Fa=306,Hn=1e3,Zi=1001,kl=1002,Wn=1003,dp=1004;var Ua=1005;var Rt=1006,yc=1007;var Wt=1008;var wi=1009,Nu=1010,Fu=1011,bo=1012,_c=1013,ss=1014,ui=1015,Fn=1016,bc=1017,wc=1018,wo=1020,Uu=35902,zu=35899,ku=1021,Ou=1022,fn=1023,co=1026,Mo=1027,So=1028,Mc=1029,Bu=1030,Sc=1031;var Tc=1033,za=33776,ka=33777,Oa=33778,Ba=33779,Ac=35840,Ec=35841,Cc=35842,Rc=35843,Pc=36196,Ic=37492,Lc=37496,Dc=37808,Nc=37809,Fc=37810,Uc=37811,zc=37812,kc=37813,Oc=37814,Bc=37815,Vc=37816,Gc=37817,Hc=37818,Wc=37819,Xc=37820,qc=37821,Yc=36492,$c=36494,Zc=36495,Jc=36283,Kc=36284,jc=36285,Qc=36286;var la=2300,Ol=2301,zl=2302,vu=2400,xu=2401,yu=2402;var pp=3200,mp=3201;var gp=0,vp=1,Bi="",ai="srgb",Ss="srgb-linear",ca="linear",Mt="srgb";var ur=7680;var _u=519,xp=512,yp=513,_p=514,Vu=515,bp=516,wp=517,Mp=518,Sp=519,Bl=35044,rs=35048;var Gu="300 es",zi=2e3,ha=2001;var Ts=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ud=1234567,sa=Math.PI/180,ho=180/Math.PI;function Ji(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[t&63|128]+wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function Hu(i,e){return(i%e+e)%e}function Hm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Wm(i,e,t){return i!==e?(t-i)/(e-i):0}function ra(i,e,t){return(1-t)*i+t*e}function Xm(i,e,t,n){return ra(i,e,1-Math.exp(-t*n))}function qm(i,e=1){return e-Math.abs(Hu(i,e*2)-e)}function Ym(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function $m(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Zm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Jm(i,e){return i+Math.random()*(e-i)}function Km(i){return i*(.5-Math.random())}function jm(i){i!==void 0&&(ud=i);let e=ud+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Qm(i){return i*sa}function eg(i){return i*ho}function tg(i){return(i&i-1)===0&&i!==0}function ng(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ig(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function sg(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),f=o((e+n)/2),u=r((e-n)/2),m=o((e-n)/2),h=r((n-e)/2),v=o((n-e)/2);switch(s){case"XYX":i.set(a*f,c*u,c*m,a*l);break;case"YZY":i.set(c*m,a*f,c*u,a*l);break;case"ZXZ":i.set(c*u,c*m,a*f,a*l);break;case"XZX":i.set(a*f,c*v,c*h,a*l);break;case"YXY":i.set(c*h,a*f,c*v,a*l);break;case"ZYZ":i.set(c*v,c*h,a*f,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ui(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function wt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Un={DEG2RAD:sa,RAD2DEG:ho,generateUUID:Ji,clamp:ut,euclideanModulo:Hu,mapLinear:Hm,inverseLerp:Wm,lerp:ra,damp:Xm,pingpong:qm,smoothstep:Ym,smootherstep:$m,randInt:Zm,randFloat:Jm,randFloatSpread:Km,seededRandom:jm,degToRad:Qm,radToDeg:eg,isPowerOfTwo:tg,ceilPowerOfTwo:ng,floorPowerOfTwo:ig,setQuaternionFromProperEuler:sg,normalize:wt,denormalize:Ui},De=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],f=n[s+2],u=n[s+3],m=r[o+0],h=r[o+1],v=r[o+2],p=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=f,e[t+3]=u;return}if(a===1){e[t+0]=m,e[t+1]=h,e[t+2]=v,e[t+3]=p;return}if(u!==p||c!==m||l!==h||f!==v){let g=1-a,d=c*m+l*h+f*v+u*p,y=d>=0?1:-1,b=1-d*d;if(b>Number.EPSILON){let A=Math.sqrt(b),T=Math.atan2(A,d*y);g=Math.sin(g*T)/A,a=Math.sin(a*T)/A}let x=a*y;if(c=c*g+m*x,l=l*g+h*x,f=f*g+v*x,u=u*g+p*x,g===1-a){let A=1/Math.sqrt(c*c+l*l+f*f+u*u);c*=A,l*=A,f*=A,u*=A}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],f=n[s+3],u=r[o],m=r[o+1],h=r[o+2],v=r[o+3];return e[t]=a*v+f*u+c*h-l*m,e[t+1]=c*v+f*m+l*u-a*h,e[t+2]=l*v+f*h+a*m-c*u,e[t+3]=f*v-a*u-c*m-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),f=a(s/2),u=a(r/2),m=c(n/2),h=c(s/2),v=c(r/2);switch(o){case"XYZ":this._x=m*f*u+l*h*v,this._y=l*h*u-m*f*v,this._z=l*f*v+m*h*u,this._w=l*f*u-m*h*v;break;case"YXZ":this._x=m*f*u+l*h*v,this._y=l*h*u-m*f*v,this._z=l*f*v-m*h*u,this._w=l*f*u+m*h*v;break;case"ZXY":this._x=m*f*u-l*h*v,this._y=l*h*u+m*f*v,this._z=l*f*v+m*h*u,this._w=l*f*u-m*h*v;break;case"ZYX":this._x=m*f*u-l*h*v,this._y=l*h*u+m*f*v,this._z=l*f*v-m*h*u,this._w=l*f*u+m*h*v;break;case"YZX":this._x=m*f*u+l*h*v,this._y=l*h*u+m*f*v,this._z=l*f*v-m*h*u,this._w=l*f*u-m*h*v;break;case"XZY":this._x=m*f*u-l*h*v,this._y=l*h*u-m*f*v,this._z=l*f*v+m*h*u,this._w=l*f*u+m*h*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],f=t[6],u=t[10],m=n+a+u;if(m>0){let h=.5/Math.sqrt(m+1);this._w=.25/h,this._x=(f-c)*h,this._y=(r-l)*h,this._z=(o-s)*h}else if(n>a&&n>u){let h=2*Math.sqrt(1+n-a-u);this._w=(f-c)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+l)/h}else if(a>u){let h=2*Math.sqrt(1+a-n-u);this._w=(r-l)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(c+f)/h}else{let h=2*Math.sqrt(1+u-n-a);this._w=(o-s)/h,this._x=(r+l)/h,this._y=(c+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,f=t._w;return this._x=n*f+o*a+s*l-r*c,this._y=s*f+o*c+r*a-n*l,this._z=r*f+o*l+n*c-s*a,this._w=o*f-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let h=1-t;return this._w=h*o+t*this._w,this._x=h*n+t*this._x,this._y=h*s+t*this._y,this._z=h*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),f=Math.atan2(l,a),u=Math.sin((1-t)*f)/l,m=Math.sin(t*f)/l;return this._w=o*u+this._w*m,this._x=n*u+this._x*m,this._y=s*u+this._y*m,this._z=r*u+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),f=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*f,this.y=n+c*f+a*l-r*u,this.z=s+c*u+r*f-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Yh.copy(this).projectOnVector(e),this.sub(Yh)}reflect(e){return this.sub(Yh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yh=new W,fd=new Nn,st=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let f=this.elements;return f[0]=e,f[1]=s,f[2]=a,f[3]=t,f[4]=r,f[5]=c,f[6]=n,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],f=n[4],u=n[7],m=n[2],h=n[5],v=n[8],p=s[0],g=s[3],d=s[6],y=s[1],b=s[4],x=s[7],A=s[2],T=s[5],R=s[8];return r[0]=o*p+a*y+c*A,r[3]=o*g+a*b+c*T,r[6]=o*d+a*x+c*R,r[1]=l*p+f*y+u*A,r[4]=l*g+f*b+u*T,r[7]=l*d+f*x+u*R,r[2]=m*p+h*y+v*A,r[5]=m*g+h*b+v*T,r[8]=m*d+h*x+v*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8];return t*o*f-t*a*l-n*r*f+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],u=f*o-a*l,m=a*c-f*r,h=l*r-o*c,v=t*u+n*m+s*h;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/v;return e[0]=u*p,e[1]=(s*l-f*n)*p,e[2]=(a*n-s*o)*p,e[3]=m*p,e[4]=(f*t-s*c)*p,e[5]=(s*r-a*t)*p,e[6]=h*p,e[7]=(n*c-l*t)*p,e[8]=(o*t-n*r)*p,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply($h.makeScale(e,t)),this}rotate(e){return this.premultiply($h.makeRotation(-e)),this}translate(e,t){return this.premultiply($h.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},$h=new st;function Wu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ua(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Tp(){let i=ua("canvas");return i.style.display="block",i}var dd={};function uo(i){i in dd||(dd[i]=!0,console.warn(i))}function Ap(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var pd=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),md=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rg(){let i={enabled:!0,workingColorSpace:Ss,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Mt&&(s.r=Ms(s.r),s.g=Ms(s.g),s.b=Ms(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(s.r=oo(s.r),s.g=oo(s.g),s.b=oo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bi?ca:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return uo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return uo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ss]:{primaries:e,whitePoint:n,transfer:ca,toXYZ:pd,fromXYZ:md,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ai},outputColorSpaceConfig:{drawingBufferColorSpace:ai}},[ai]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:pd,fromXYZ:md,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ai}}}),i}var mt=rg();function Ms(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function oo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Yr,Vl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Yr===void 0&&(Yr=ua("canvas")),Yr.width=e.width,Yr.height=e.height;let s=Yr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Yr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ua("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ms(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ms(t[n]/255)*255):t[n]=Ms(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},og=0,fo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=Ji(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Zh(s[o].image)):r.push(Zh(s[o]))}else r=Zh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Zh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Vl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ag=0,Jh=new W,Xn=class i extends Ts{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Zi,s=Zi,r=Rt,o=Wt,a=fn,c=wi,l=i.DEFAULT_ANISOTROPY,f=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=Ji(),this.name="",this.source=new fo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Jh).x}get height(){return this.source.getSize(Jh).y}get depth(){return this.source.getSize(Jh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Du)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hn:e.x=e.x-Math.floor(e.x);break;case Zi:e.x=e.x<0?0:1;break;case kl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hn:e.y=e.y-Math.floor(e.y);break;case Zi:e.y=e.y<0?0:1;break;case kl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=Du;Xn.DEFAULT_ANISOTROPY=1;var Nt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],f=c[4],u=c[8],m=c[1],h=c[5],v=c[9],p=c[2],g=c[6],d=c[10];if(Math.abs(f-m)<.01&&Math.abs(u-p)<.01&&Math.abs(v-g)<.01){if(Math.abs(f+m)<.1&&Math.abs(u+p)<.1&&Math.abs(v+g)<.1&&Math.abs(l+h+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,x=(h+1)/2,A=(d+1)/2,T=(f+m)/4,R=(u+p)/4,w=(v+g)/4;return b>x&&b>A?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=T/n,r=R/n):x>A?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=T/s,r=w/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=R/r,s=w/r),this.set(n,s,r,t),this}let y=Math.sqrt((g-v)*(g-v)+(u-p)*(u-p)+(m-f)*(m-f));return Math.abs(y)<.001&&(y=1),this.x=(g-v)/y,this.y=(u-p)/y,this.z=(m-f)/y,this.w=Math.acos((l+h+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gl=class extends Ts{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Xn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Rt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new fo(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pt=class extends Gl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fa=class extends Xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var po=class extends Xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ji=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Di):Di.fromBufferAttribute(r,o),Di.applyMatrix4(e.matrixWorld),this.expandByPoint(Di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),dl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),dl.copy(n.boundingBox)),dl.applyMatrix4(e.matrixWorld),this.union(dl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Di),Di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ko),pl.subVectors(this.max,Ko),$r.subVectors(e.a,Ko),Zr.subVectors(e.b,Ko),Jr.subVectors(e.c,Ko),Ws.subVectors(Zr,$r),Xs.subVectors(Jr,Zr),ar.subVectors($r,Jr);let t=[0,-Ws.z,Ws.y,0,-Xs.z,Xs.y,0,-ar.z,ar.y,Ws.z,0,-Ws.x,Xs.z,0,-Xs.x,ar.z,0,-ar.x,-Ws.y,Ws.x,0,-Xs.y,Xs.x,0,-ar.y,ar.x,0];return!Kh(t,$r,Zr,Jr,pl)||(t=[1,0,0,0,1,0,0,0,1],!Kh(t,$r,Zr,Jr,pl))?!1:(ml.crossVectors(Ws,Xs),t=[ml.x,ml.y,ml.z],Kh(t,$r,Zr,Jr,pl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xs=[new W,new W,new W,new W,new W,new W,new W,new W],Di=new W,dl=new ji,$r=new W,Zr=new W,Jr=new W,Ws=new W,Xs=new W,ar=new W,Ko=new W,pl=new W,ml=new W,lr=new W;function Kh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){lr.fromArray(i,r);let a=s.x*Math.abs(lr.x)+s.y*Math.abs(lr.y)+s.z*Math.abs(lr.z),c=e.dot(lr),l=t.dot(lr),f=n.dot(lr);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}var lg=new ji,jo=new W,jh=new W,As=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):lg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;jo.subVectors(e,this.center);let t=jo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(jo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(jo.copy(e.center).add(jh)),this.expandByPoint(jo.copy(e.center).sub(jh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ys=new W,Qh=new W,gl=new W,qs=new W,eu=new W,vl=new W,tu=new W,mo=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ys)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ys.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ys.copy(this.origin).addScaledVector(this.direction,t),ys.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Qh.copy(e).add(t).multiplyScalar(.5),gl.copy(t).sub(e).normalize(),qs.copy(this.origin).sub(Qh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(gl),a=qs.dot(this.direction),c=-qs.dot(gl),l=qs.lengthSq(),f=Math.abs(1-o*o),u,m,h,v;if(f>0)if(u=o*c-a,m=o*a-c,v=r*f,u>=0)if(m>=-v)if(m<=v){let p=1/f;u*=p,m*=p,h=u*(u+o*m+2*a)+m*(o*u+m+2*c)+l}else m=r,u=Math.max(0,-(o*m+a)),h=-u*u+m*(m+2*c)+l;else m=-r,u=Math.max(0,-(o*m+a)),h=-u*u+m*(m+2*c)+l;else m<=-v?(u=Math.max(0,-(-o*r+a)),m=u>0?-r:Math.min(Math.max(-r,-c),r),h=-u*u+m*(m+2*c)+l):m<=v?(u=0,m=Math.min(Math.max(-r,-c),r),h=m*(m+2*c)+l):(u=Math.max(0,-(o*r+a)),m=u>0?r:Math.min(Math.max(-r,-c),r),h=-u*u+m*(m+2*c)+l);else m=o>0?-r:r,u=Math.max(0,-(o*m+a)),h=-u*u+m*(m+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Qh).addScaledVector(gl,m),h}intersectSphere(e,t){ys.subVectors(e.center,this.origin);let n=ys.dot(this.direction),s=ys.dot(ys)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,m=this.origin;return l>=0?(n=(e.min.x-m.x)*l,s=(e.max.x-m.x)*l):(n=(e.max.x-m.x)*l,s=(e.min.x-m.x)*l),f>=0?(r=(e.min.y-m.y)*f,o=(e.max.y-m.y)*f):(r=(e.max.y-m.y)*f,o=(e.min.y-m.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-m.z)*u,c=(e.max.z-m.z)*u):(a=(e.max.z-m.z)*u,c=(e.min.z-m.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ys)!==null}intersectTriangle(e,t,n,s,r){eu.subVectors(t,e),vl.subVectors(n,e),tu.crossVectors(eu,vl);let o=this.direction.dot(tu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;qs.subVectors(this.origin,e);let c=a*this.direction.dot(vl.crossVectors(qs,vl));if(c<0)return null;let l=a*this.direction.dot(eu.cross(qs));if(l<0||c+l>o)return null;let f=-a*qs.dot(tu);return f<0?null:this.at(f/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pt=class i{constructor(e,t,n,s,r,o,a,c,l,f,u,m,h,v,p,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,f,u,m,h,v,p,g)}set(e,t,n,s,r,o,a,c,l,f,u,m,h,v,p,g){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=f,d[10]=u,d[14]=m,d[3]=h,d[7]=v,d[11]=p,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Kr.setFromMatrixColumn(e,0).length(),r=1/Kr.setFromMatrixColumn(e,1).length(),o=1/Kr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let m=o*f,h=o*u,v=a*f,p=a*u;t[0]=c*f,t[4]=-c*u,t[8]=l,t[1]=h+v*l,t[5]=m-p*l,t[9]=-a*c,t[2]=p-m*l,t[6]=v+h*l,t[10]=o*c}else if(e.order==="YXZ"){let m=c*f,h=c*u,v=l*f,p=l*u;t[0]=m+p*a,t[4]=v*a-h,t[8]=o*l,t[1]=o*u,t[5]=o*f,t[9]=-a,t[2]=h*a-v,t[6]=p+m*a,t[10]=o*c}else if(e.order==="ZXY"){let m=c*f,h=c*u,v=l*f,p=l*u;t[0]=m-p*a,t[4]=-o*u,t[8]=v+h*a,t[1]=h+v*a,t[5]=o*f,t[9]=p-m*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let m=o*f,h=o*u,v=a*f,p=a*u;t[0]=c*f,t[4]=v*l-h,t[8]=m*l+p,t[1]=c*u,t[5]=p*l+m,t[9]=h*l-v,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let m=o*c,h=o*l,v=a*c,p=a*l;t[0]=c*f,t[4]=p-m*u,t[8]=v*u+h,t[1]=u,t[5]=o*f,t[9]=-a*f,t[2]=-l*f,t[6]=h*u+v,t[10]=m-p*u}else if(e.order==="XZY"){let m=o*c,h=o*l,v=a*c,p=a*l;t[0]=c*f,t[4]=-u,t[8]=l*f,t[1]=m*u+p,t[5]=o*f,t[9]=h*u-v,t[2]=v*u-h,t[6]=a*f,t[10]=p*u+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cg,e,hg)}lookAt(e,t,n){let s=this.elements;return ri.subVectors(e,t),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),Ys.crossVectors(n,ri),Ys.lengthSq()===0&&(Math.abs(n.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),Ys.crossVectors(n,ri)),Ys.normalize(),xl.crossVectors(ri,Ys),s[0]=Ys.x,s[4]=xl.x,s[8]=ri.x,s[1]=Ys.y,s[5]=xl.y,s[9]=ri.y,s[2]=Ys.z,s[6]=xl.z,s[10]=ri.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],f=n[1],u=n[5],m=n[9],h=n[13],v=n[2],p=n[6],g=n[10],d=n[14],y=n[3],b=n[7],x=n[11],A=n[15],T=s[0],R=s[4],w=s[8],S=s[12],_=s[1],C=s[5],L=s[9],V=s[13],F=s[2],H=s[6],k=s[10],G=s[14],B=s[3],ie=s[7],Q=s[11],J=s[15];return r[0]=o*T+a*_+c*F+l*B,r[4]=o*R+a*C+c*H+l*ie,r[8]=o*w+a*L+c*k+l*Q,r[12]=o*S+a*V+c*G+l*J,r[1]=f*T+u*_+m*F+h*B,r[5]=f*R+u*C+m*H+h*ie,r[9]=f*w+u*L+m*k+h*Q,r[13]=f*S+u*V+m*G+h*J,r[2]=v*T+p*_+g*F+d*B,r[6]=v*R+p*C+g*H+d*ie,r[10]=v*w+p*L+g*k+d*Q,r[14]=v*S+p*V+g*G+d*J,r[3]=y*T+b*_+x*F+A*B,r[7]=y*R+b*C+x*H+A*ie,r[11]=y*w+b*L+x*k+A*Q,r[15]=y*S+b*V+x*G+A*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],f=e[2],u=e[6],m=e[10],h=e[14],v=e[3],p=e[7],g=e[11],d=e[15];return v*(+r*c*u-s*l*u-r*a*m+n*l*m+s*a*h-n*c*h)+p*(+t*c*h-t*l*m+r*o*m-s*o*h+s*l*f-r*c*f)+g*(+t*l*u-t*a*h-r*o*u+n*o*h+r*a*f-n*l*f)+d*(-s*a*f-t*c*u+t*a*m+s*o*u-n*o*m+n*c*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],u=e[9],m=e[10],h=e[11],v=e[12],p=e[13],g=e[14],d=e[15],y=u*g*l-p*m*l+p*c*h-a*g*h-u*c*d+a*m*d,b=v*m*l-f*g*l-v*c*h+o*g*h+f*c*d-o*m*d,x=f*p*l-v*u*l+v*a*h-o*p*h-f*a*d+o*u*d,A=v*u*c-f*p*c-v*a*m+o*p*m+f*a*g-o*u*g,T=t*y+n*b+s*x+r*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/T;return e[0]=y*R,e[1]=(p*m*r-u*g*r-p*s*h+n*g*h+u*s*d-n*m*d)*R,e[2]=(a*g*r-p*c*r+p*s*l-n*g*l-a*s*d+n*c*d)*R,e[3]=(u*c*r-a*m*r-u*s*l+n*m*l+a*s*h-n*c*h)*R,e[4]=b*R,e[5]=(f*g*r-v*m*r+v*s*h-t*g*h-f*s*d+t*m*d)*R,e[6]=(v*c*r-o*g*r-v*s*l+t*g*l+o*s*d-t*c*d)*R,e[7]=(o*m*r-f*c*r+f*s*l-t*m*l-o*s*h+t*c*h)*R,e[8]=x*R,e[9]=(v*u*r-f*p*r-v*n*h+t*p*h+f*n*d-t*u*d)*R,e[10]=(o*p*r-v*a*r+v*n*l-t*p*l-o*n*d+t*a*d)*R,e[11]=(f*a*r-o*u*r-f*n*l+t*u*l+o*n*h-t*a*h)*R,e[12]=A*R,e[13]=(f*p*s-v*u*s+v*n*m-t*p*m-f*n*g+t*u*g)*R,e[14]=(v*a*s-o*p*s-v*n*c+t*p*c+o*n*g-t*a*g)*R,e[15]=(o*u*s-f*a*s+f*n*c-t*u*c-o*n*m+t*a*m)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,f=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,f*a+n,f*c-s*o,0,l*c-s*a,f*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,f=o+o,u=a+a,m=r*l,h=r*f,v=r*u,p=o*f,g=o*u,d=a*u,y=c*l,b=c*f,x=c*u,A=n.x,T=n.y,R=n.z;return s[0]=(1-(p+d))*A,s[1]=(h+x)*A,s[2]=(v-b)*A,s[3]=0,s[4]=(h-x)*T,s[5]=(1-(m+d))*T,s[6]=(g+y)*T,s[7]=0,s[8]=(v+b)*R,s[9]=(g-y)*R,s[10]=(1-(m+p))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Kr.set(s[0],s[1],s[2]).length(),o=Kr.set(s[4],s[5],s[6]).length(),a=Kr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ni.copy(this);let l=1/r,f=1/o,u=1/a;return Ni.elements[0]*=l,Ni.elements[1]*=l,Ni.elements[2]*=l,Ni.elements[4]*=f,Ni.elements[5]*=f,Ni.elements[6]*=f,Ni.elements[8]*=u,Ni.elements[9]*=u,Ni.elements[10]*=u,t.setFromRotationMatrix(Ni),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=zi,c=!1){let l=this.elements,f=2*r/(t-e),u=2*r/(n-s),m=(t+e)/(t-e),h=(n+s)/(n-s),v,p;if(c)v=r/(o-r),p=o*r/(o-r);else if(a===zi)v=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===ha)v=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=m,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=zi,c=!1){let l=this.elements,f=2/(t-e),u=2/(n-s),m=-(t+e)/(t-e),h=-(n+s)/(n-s),v,p;if(c)v=1/(o-r),p=o/(o-r);else if(a===zi)v=-2/(o-r),p=-(o+r)/(o-r);else if(a===ha)v=-1/(o-r),p=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=0,l[12]=m,l[1]=0,l[5]=u,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=v,l[14]=p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Kr=new W,Ni=new pt,cg=new W(0,0,0),hg=new W(1,1,1),Ys=new W,xl=new W,ri=new W,gd=new pt,vd=new Nn,un=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],f=s[9],u=s[2],m=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-u,h),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(m,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vd.setFromEuler(this),this.setFromQuaternion(vd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var go=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ug=0,xd=new W,jr=new Nn,_s=new pt,yl=new W,Qo=new W,fg=new W,dg=new Nn,yd=new W(1,0,0),_d=new W(0,1,0),bd=new W(0,0,1),wd={type:"added"},pg={type:"removed"},Qr={type:"childadded",child:null},nu={type:"childremoved",child:null},$t=class i extends Ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new W,t=new un,n=new Nn,s=new W(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new st}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return jr.setFromAxisAngle(e,t),this.quaternion.multiply(jr),this}rotateOnWorldAxis(e,t){return jr.setFromAxisAngle(e,t),this.quaternion.premultiply(jr),this}rotateX(e){return this.rotateOnAxis(yd,e)}rotateY(e){return this.rotateOnAxis(_d,e)}rotateZ(e){return this.rotateOnAxis(bd,e)}translateOnAxis(e,t){return xd.copy(e).applyQuaternion(this.quaternion),this.position.add(xd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yd,e)}translateY(e){return this.translateOnAxis(_d,e)}translateZ(e){return this.translateOnAxis(bd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_s.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?yl.copy(e):yl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Qo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_s.lookAt(Qo,yl,this.up):_s.lookAt(yl,Qo,this.up),this.quaternion.setFromRotationMatrix(_s),s&&(_s.extractRotation(s.matrixWorld),jr.setFromRotationMatrix(_s),this.quaternion.premultiply(jr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wd),Qr.child=e,this.dispatchEvent(Qr),Qr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pg),nu.child=e,this.dispatchEvent(nu),nu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_s.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_s.multiply(e.parent.matrixWorld)),e.applyMatrix4(_s),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wd),Qr.child=e,this.dispatchEvent(Qr),Qr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qo,e,fg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qo,dg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),f=o(e.images),u=o(e.shapes),m=o(e.skeletons),h=o(e.animations),v=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),m.length>0&&(n.skeletons=m),h.length>0&&(n.animations=h),v.length>0&&(n.nodes=v)}return n.object=s,n;function o(a){let c=[];for(let l in a){let f=a[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};$t.DEFAULT_UP=new W(0,1,0);$t.DEFAULT_MATRIX_AUTO_UPDATE=!0;$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fi=new W,bs=new W,iu=new W,ws=new W,eo=new W,to=new W,Md=new W,su=new W,ru=new W,ou=new W,au=new Nt,lu=new Nt,cu=new Nt,Js=class i{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Fi.subVectors(e,t),s.cross(Fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Fi.subVectors(s,t),bs.subVectors(n,t),iu.subVectors(e,t);let o=Fi.dot(Fi),a=Fi.dot(bs),c=Fi.dot(iu),l=bs.dot(bs),f=bs.dot(iu),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let m=1/u,h=(l*c-a*f)*m,v=(o*f-a*c)*m;return r.set(1-h-v,v,h)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ws)===null?!1:ws.x>=0&&ws.y>=0&&ws.x+ws.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,ws)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ws.x),c.addScaledVector(o,ws.y),c.addScaledVector(a,ws.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return au.setScalar(0),lu.setScalar(0),cu.setScalar(0),au.fromBufferAttribute(e,t),lu.fromBufferAttribute(e,n),cu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(au,r.x),o.addScaledVector(lu,r.y),o.addScaledVector(cu,r.z),o}static isFrontFacing(e,t,n,s){return Fi.subVectors(n,t),bs.subVectors(e,t),Fi.cross(bs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fi.subVectors(this.c,this.b),bs.subVectors(this.a,this.b),Fi.cross(bs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;eo.subVectors(s,n),to.subVectors(r,n),su.subVectors(e,n);let c=eo.dot(su),l=to.dot(su);if(c<=0&&l<=0)return t.copy(n);ru.subVectors(e,s);let f=eo.dot(ru),u=to.dot(ru);if(f>=0&&u<=f)return t.copy(s);let m=c*u-f*l;if(m<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(eo,o);ou.subVectors(e,r);let h=eo.dot(ou),v=to.dot(ou);if(v>=0&&h<=v)return t.copy(r);let p=h*l-c*v;if(p<=0&&l>=0&&v<=0)return a=l/(l-v),t.copy(n).addScaledVector(to,a);let g=f*v-h*u;if(g<=0&&u-f>=0&&h-v>=0)return Md.subVectors(r,s),a=(u-f)/(u-f+(h-v)),t.copy(s).addScaledVector(Md,a);let d=1/(g+p+m);return o=p*d,a=m*d,t.copy(n).addScaledVector(eo,o).addScaledVector(to,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ep={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$s={h:0,s:0,l:0},_l={h:0,s:0,l:0};function hu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var dt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ai){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=mt.workingColorSpace){if(e=Hu(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=hu(o,r,e+1/3),this.g=hu(o,r,e),this.b=hu(o,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=ai){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ai){let n=Ep[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ms(e.r),this.g=Ms(e.g),this.b=Ms(e.b),this}copyLinearToSRGB(e){return this.r=oo(e.r),this.g=oo(e.g),this.b=oo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ai){return mt.workingToColorSpace(Mn.copy(this),e),Math.round(ut(Mn.r*255,0,255))*65536+Math.round(ut(Mn.g*255,0,255))*256+Math.round(ut(Mn.b*255,0,255))}getHexString(e=ai){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(Mn.copy(this),t);let n=Mn.r,s=Mn.g,r=Mn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,f=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=f<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=ai){mt.workingToColorSpace(Mn.copy(this),e);let t=Mn.r,n=Mn.g,s=Mn.b;return e!==ai?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL($s),this.setHSL($s.h+e,$s.s+t,$s.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($s),e.getHSL(_l);let n=ra($s.h,_l.h,t),s=ra($s.s,_l.s,t),r=ra($s.l,_l.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new dt;dt.NAMES=Ep;var mg=0,js=class extends Ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=Ji(),this.name="",this.type="Material",this.blending=fr,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lo,this.blendDst=Ki,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new dt(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_u,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ur,this.stencilZFail=ur,this.stencilZPass=ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==fr&&(n.blending=this.blending),this.side!==ki&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==lo&&(n.blendSrc=this.blendSrc),this.blendDst!==Ki&&(n.blendDst=this.blendDst),this.blendEquation!==Ks&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==dr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_u&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ur&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ur&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ur&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},da=class extends js{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=Lu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var jt=new W,bl=new De,gg=0,zt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Bl,this.updateRanges=[],this.gpuType=ui,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)bl.fromBufferAttribute(this,t),bl.applyMatrix3(e),this.setXY(t,bl.x,bl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ui(t,this.array)),t}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ui(t,this.array)),t}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ui(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ui(t,this.array)),t}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array),r=wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Bl&&(e.usage=this.usage),e}};var pa=class extends zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ma=class extends zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ne=class extends zt{constructor(e,t,n){super(new Float32Array(e),t,n)}},vg=0,_i=new pt,uu=new $t,no=new W,oi=new ji,ea=new ji,hn=new W,it=class i extends Ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wu(e)?ma:pa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _i.makeRotationFromQuaternion(e),this.applyMatrix4(_i),this}rotateX(e){return _i.makeRotationX(e),this.applyMatrix4(_i),this}rotateY(e){return _i.makeRotationY(e),this.applyMatrix4(_i),this}rotateZ(e){return _i.makeRotationZ(e),this.applyMatrix4(_i),this}translate(e,t,n){return _i.makeTranslation(e,t,n),this.applyMatrix4(_i),this}scale(e,t,n){return _i.makeScale(e,t,n),this.applyMatrix4(_i),this}lookAt(e){return uu.lookAt(e),uu.updateMatrix(),this.applyMatrix4(uu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(no).negate(),this.translate(no.x,no.y,no.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ne(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];oi.setFromBufferAttribute(r),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,oi.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new As);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let n=this.boundingSphere.center;if(oi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ea.setFromBufferAttribute(a),this.morphTargetsRelative?(hn.addVectors(oi.min,ea.min),oi.expandByPoint(hn),hn.addVectors(oi.max,ea.max),oi.expandByPoint(hn)):(oi.expandByPoint(ea.min),oi.expandByPoint(ea.max))}oi.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)hn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(hn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)hn.fromBufferAttribute(a,l),c&&(no.fromBufferAttribute(e,l),hn.add(no)),s=Math.max(s,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new zt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let w=0;w<n.count;w++)a[w]=new W,c[w]=new W;let l=new W,f=new W,u=new W,m=new De,h=new De,v=new De,p=new W,g=new W;function d(w,S,_){l.fromBufferAttribute(n,w),f.fromBufferAttribute(n,S),u.fromBufferAttribute(n,_),m.fromBufferAttribute(r,w),h.fromBufferAttribute(r,S),v.fromBufferAttribute(r,_),f.sub(l),u.sub(l),h.sub(m),v.sub(m);let C=1/(h.x*v.y-v.x*h.y);isFinite(C)&&(p.copy(f).multiplyScalar(v.y).addScaledVector(u,-h.y).multiplyScalar(C),g.copy(u).multiplyScalar(h.x).addScaledVector(f,-v.x).multiplyScalar(C),a[w].add(p),a[S].add(p),a[_].add(p),c[w].add(g),c[S].add(g),c[_].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let w=0,S=y.length;w<S;++w){let _=y[w],C=_.start,L=_.count;for(let V=C,F=C+L;V<F;V+=3)d(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let b=new W,x=new W,A=new W,T=new W;function R(w){A.fromBufferAttribute(s,w),T.copy(A);let S=a[w];b.copy(S),b.sub(A.multiplyScalar(A.dot(S))).normalize(),x.crossVectors(T,S);let C=x.dot(c[w])<0?-1:1;o.setXYZW(w,b.x,b.y,b.z,C)}for(let w=0,S=y.length;w<S;++w){let _=y[w],C=_.start,L=_.count;for(let V=C,F=C+L;V<F;V+=3)R(e.getX(V+0)),R(e.getX(V+1)),R(e.getX(V+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,h=n.count;m<h;m++)n.setXYZ(m,0,0,0);let s=new W,r=new W,o=new W,a=new W,c=new W,l=new W,f=new W,u=new W;if(e)for(let m=0,h=e.count;m<h;m+=3){let v=e.getX(m+0),p=e.getX(m+1),g=e.getX(m+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,p),o.fromBufferAttribute(t,g),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),a.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),a.add(f),c.add(f),l.add(f),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(p,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let m=0,h=t.count;m<h;m+=3)s.fromBufferAttribute(t,m+0),r.fromBufferAttribute(t,m+1),o.fromBufferAttribute(t,m+2),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),n.setXYZ(m+0,f.x,f.y,f.z),n.setXYZ(m+1,f.x,f.y,f.z),n.setXYZ(m+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function e(a,c){let l=a.array,f=a.itemSize,u=a.normalized,m=new l.constructor(c.length*f),h=0,v=0;for(let p=0,g=c.length;p<g;p++){a.isInterleavedBufferAttribute?h=c[p]*a.data.stride+a.offset:h=c[p]*f;for(let d=0;d<f;d++)m[v++]=l[h++]}return new zt(m,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let f=0,u=l.length;f<u;f++){let m=l[f],h=e(m,n);c.push(h)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let u=0,m=l.length;u<m;u++){let h=l[u];f.push(h.toJSON(e.data))}f.length>0&&(s[c]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(t))}let r=e.morphAttributes;for(let l in r){let f=[],u=r[l];for(let m=0,h=u.length;m<h;m++)f.push(u[m].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,f=o.length;l<f;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sd=new pt,cr=new mo,wl=new As,Td=new W,Ml=new W,Sl=new W,Tl=new W,fu=new W,Al=new W,Ad=new W,El=new W,Fe=class extends $t{constructor(e=new it,t=new da){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Al.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let f=a[c],u=r[c];f!==0&&(fu.fromBufferAttribute(u,e),o?Al.addScaledVector(fu,f):Al.addScaledVector(fu.sub(t),f))}t.add(Al)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wl.copy(n.boundingSphere),wl.applyMatrix4(r),cr.copy(e.ray).recast(e.near),!(wl.containsPoint(cr.origin)===!1&&(cr.intersectSphere(wl,Td)===null||cr.origin.distanceToSquared(Td)>(e.far-e.near)**2))&&(Sd.copy(r).invert(),cr.copy(e.ray).applyMatrix4(Sd),!(n.boundingBox!==null&&cr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,cr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,m=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,p=m.length;v<p;v++){let g=m[v],d=o[g.materialIndex],y=Math.max(g.start,h.start),b=Math.min(a.count,Math.min(g.start+g.count,h.start+h.count));for(let x=y,A=b;x<A;x+=3){let T=a.getX(x),R=a.getX(x+1),w=a.getX(x+2);s=Cl(this,d,e,n,l,f,u,T,R,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let v=Math.max(0,h.start),p=Math.min(a.count,h.start+h.count);for(let g=v,d=p;g<d;g+=3){let y=a.getX(g),b=a.getX(g+1),x=a.getX(g+2);s=Cl(this,o,e,n,l,f,u,y,b,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let v=0,p=m.length;v<p;v++){let g=m[v],d=o[g.materialIndex],y=Math.max(g.start,h.start),b=Math.min(c.count,Math.min(g.start+g.count,h.start+h.count));for(let x=y,A=b;x<A;x+=3){let T=x,R=x+1,w=x+2;s=Cl(this,d,e,n,l,f,u,T,R,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let v=Math.max(0,h.start),p=Math.min(c.count,h.start+h.count);for(let g=v,d=p;g<d;g+=3){let y=g,b=g+1,x=g+2;s=Cl(this,o,e,n,l,f,u,y,b,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function xg(i,e,t,n,s,r,o,a){let c;if(e.side===nn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===ki,a),c===null)return null;El.copy(a),El.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(El);return l<t.near||l>t.far?null:{distance:l,point:El.clone(),object:i}}function Cl(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Ml),i.getVertexPosition(c,Sl),i.getVertexPosition(l,Tl);let f=xg(i,e,t,n,Ml,Sl,Tl,Ad);if(f){let u=new W;Js.getBarycoord(Ad,Ml,Sl,Tl,u),s&&(f.uv=Js.getInterpolatedAttribute(s,a,c,l,u,new De)),r&&(f.uv1=Js.getInterpolatedAttribute(r,a,c,l,u,new De)),o&&(f.normal=Js.getInterpolatedAttribute(o,a,c,l,u,new W),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let m={a,b:c,c:l,normal:new W,materialIndex:0};Js.getNormal(Ml,Sl,Tl,m.normal),f.face=m,f.barycoord=u}return f}var Qi=class i extends it{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],f=[],u=[],m=0,h=0;v("z","y","x",-1,-1,n,t,e,o,r,0),v("z","y","x",1,-1,n,t,-e,o,r,1),v("x","z","y",1,1,e,n,t,s,o,2),v("x","z","y",1,-1,e,n,-t,s,o,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(f,3)),this.setAttribute("uv",new Ne(u,2));function v(p,g,d,y,b,x,A,T,R,w,S){let _=x/R,C=A/w,L=x/2,V=A/2,F=T/2,H=R+1,k=w+1,G=0,B=0,ie=new W;for(let Q=0;Q<k;Q++){let J=Q*C-V;for(let ee=0;ee<H;ee++){let te=ee*_-L;ie[p]=te*y,ie[g]=J*b,ie[d]=F,l.push(ie.x,ie.y,ie.z),ie[p]=0,ie[g]=0,ie[d]=T>0?1:-1,f.push(ie.x,ie.y,ie.z),u.push(ee/R),u.push(1-Q/w),G+=1}}for(let Q=0;Q<w;Q++)for(let J=0;J<R;J++){let ee=m+J+H*Q,te=m+J+H*(Q+1),N=m+(J+1)+H*(Q+1),ge=m+(J+1)+H*Q;c.push(ee,te,ge),c.push(te,N,ge),B+=6}a.addGroup(h,B,S),h+=B,m+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Mr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function An(i){let e={};for(let t=0;t<i.length;t++){let n=Mr(i[t]);for(let s in n)e[s]=n[s]}return e}function yg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Xu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var Cp={clone:Mr,merge:An},_g=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,lt=class extends js{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_g,this.fragmentShader=bg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Mr(e.uniforms),this.uniformsGroups=yg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ga=class extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Zs=new W,Ed=new De,Cd=new De,Qt=class extends ga{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ho*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(sa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ho*2*Math.atan(Math.tan(sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Zs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zs.x,Zs.y).multiplyScalar(-e/Zs.z),Zs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zs.x,Zs.y).multiplyScalar(-e/Zs.z)}getViewSize(e,t){return this.getViewBounds(e,Ed,Cd),t.subVectors(Cd,Ed)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(sa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},io=-90,so=1,Hl=class extends $t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qt(io,so,e,t);s.layers=this.layers,this.add(s);let r=new Qt(io,so,e,t);r.layers=this.layers,this.add(r);let o=new Qt(io,so,e,t);o.layers=this.layers,this.add(o);let a=new Qt(io,so,e,t);a.layers=this.layers,this.add(a);let c=new Qt(io,so,e,t);c.layers=this.layers,this.add(c);let l=new Qt(io,so,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===zi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ha)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,f]=this.children,u=e.getRenderTarget(),m=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let p=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=p,e.setRenderTarget(n,5,s),e.render(t,f),e.setRenderTarget(u,m,h),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},va=class extends Xn{constructor(e=[],t=br,n,s,r,o,a,c,l,f){super(e,t,n,s,r,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wl=class extends Pt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new va(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qi(5,5,5),r=new lt({name:"CubemapFromEquirect",uniforms:Mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:Cs});r.uniforms.tEquirect.value=t;let o=new Fe(s,r),a=t.minFilter;return t.minFilter===Wt&&(t.minFilter=Rt),new Hl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},at=class extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}},wg={type:"move"},vo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new at,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new at,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new at,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let p of e.hand.values()){let g=t.getJointPose(p,n),d=this._getHandJoint(l,p);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let f=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],m=f.position.distanceTo(u.position),h=.02,v=.005;l.inputState.pinching&&m>h+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&m<=h-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(wg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new at;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Sn=class extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Xl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Bl,this.updateRanges=[],this.version=0,this.uuid=Ji()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ji()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ji()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Dn=new W,xa=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyMatrix4(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyNormalMatrix(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.transformDirection(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ui(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ui(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ui(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ui(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array),r=wt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new zt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var bi=class extends Xn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Wn,f=Wn,u,m){super(null,o,a,c,l,f,s,r,u,m),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qn=class extends zt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ro=new pt,Rd=new pt,Rl=[],Pd=new ji,Mg=new pt,ta=new Fe,na=new As,li=class extends Fe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Mg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ji),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ro),Pd.copy(e.boundingBox).applyMatrix4(ro),this.boundingBox.union(Pd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new As),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ro),na.copy(e.boundingSphere).applyMatrix4(ro),this.boundingSphere.union(na)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ta.geometry=this.geometry,ta.material=this.material,ta.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),na.copy(this.boundingSphere),na.applyMatrix4(n),e.ray.intersectsSphere(na)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ro),Rd.multiplyMatrices(n,ro),ta.matrixWorld=Rd,ta.raycast(e,Rl);for(let o=0,a=Rl.length;o<a;o++){let c=Rl[o];c.instanceId=r,c.object=this,t.push(c)}Rl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new qn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new bi(new Float32Array(s*this.count),s,this.count,So,ui));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},du=new W,Sg=new W,Tg=new st,$i=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=du.subVectors(n,t).cross(Sg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(du),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Tg.getNormalMatrix(e),s=this.coplanarPoint(du).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},hr=new As,Ag=new De(.5,.5),Pl=new W,ya=class{constructor(e=new $i,t=new $i,n=new $i,s=new $i,r=new $i,o=new $i){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=zi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],f=r[4],u=r[5],m=r[6],h=r[7],v=r[8],p=r[9],g=r[10],d=r[11],y=r[12],b=r[13],x=r[14],A=r[15];if(s[0].setComponents(l-o,h-f,d-v,A-y).normalize(),s[1].setComponents(l+o,h+f,d+v,A+y).normalize(),s[2].setComponents(l+a,h+u,d+p,A+b).normalize(),s[3].setComponents(l-a,h-u,d-p,A-b).normalize(),n)s[4].setComponents(c,m,g,x).normalize(),s[5].setComponents(l-c,h-m,d-g,A-x).normalize();else if(s[4].setComponents(l-c,h-m,d-g,A-x).normalize(),t===zi)s[5].setComponents(l+c,h+m,d+g,A+x).normalize();else if(t===ha)s[5].setComponents(c,m,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hr)}intersectsSprite(e){hr.center.set(0,0,0);let t=Ag.distanceTo(e.center);return hr.radius=.7071067811865476+t,hr.applyMatrix4(e.matrixWorld),this.intersectsSphere(hr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Pl.x=s.normal.x>0?e.max.x:e.min.x,Pl.y=s.normal.y>0?e.max.y:e.min.y,Pl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Pl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ql=class extends js{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Id=new pt,bu=new mo,Il=new As,Ll=new W,_a=class extends $t{constructor(e=new it,t=new ql){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Il.copy(n.boundingSphere),Il.applyMatrix4(s),Il.radius+=r,e.ray.intersectsSphere(Il)===!1)return;Id.copy(s).invert(),bu.copy(e.ray).applyMatrix4(Id);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let m=Math.max(0,o.start),h=Math.min(l.count,o.start+o.count);for(let v=m,p=h;v<p;v++){let g=l.getX(v);Ll.fromBufferAttribute(u,g),Ld(Ll,g,c,s,e,t,this)}}else{let m=Math.max(0,o.start),h=Math.min(u.count,o.start+o.count);for(let v=m,p=h;v<p;v++)Ll.fromBufferAttribute(u,v),Ld(Ll,v,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ld(i,e,t,n,s,r,o){let a=bu.distanceSqToPoint(i);if(a<t){let c=new W;bu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var pr=class extends Xn{constructor(e,t,n=ss,s,r,o,a=Wn,c=Wn,l,f=co,u=1){if(f!==co&&f!==Mo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:e,height:t,depth:u};super(m,s,r,o,a,c,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ba=class extends Xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var xo=class i extends it{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new W,f=new De;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,m=3;u<=t;u++,m+=3){let h=n+u/t*s;l.x=e*Math.cos(h),l.y=e*Math.sin(h),o.push(l.x,l.y,l.z),a.push(0,0,1),f.x=(o[m]/e+1)/2,f.y=(o[m+1]/e+1)/2,c.push(f.x,f.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ne(o,3)),this.setAttribute("normal",new Ne(a,3)),this.setAttribute("uv",new Ne(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},mr=class i extends it{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let f=[],u=[],m=[],h=[],v=0,p=[],g=n/2,d=0;y(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(f),this.setAttribute("position",new Ne(u,3)),this.setAttribute("normal",new Ne(m,3)),this.setAttribute("uv",new Ne(h,2));function y(){let x=new W,A=new W,T=0,R=(t-e)/n;for(let w=0;w<=r;w++){let S=[],_=w/r,C=_*(t-e)+e;for(let L=0;L<=s;L++){let V=L/s,F=V*c+a,H=Math.sin(F),k=Math.cos(F);A.x=C*H,A.y=-_*n+g,A.z=C*k,u.push(A.x,A.y,A.z),x.set(H,R,k).normalize(),m.push(x.x,x.y,x.z),h.push(V,1-_),S.push(v++)}p.push(S)}for(let w=0;w<s;w++)for(let S=0;S<r;S++){let _=p[S][w],C=p[S+1][w],L=p[S+1][w+1],V=p[S][w+1];(e>0||S!==0)&&(f.push(_,C,V),T+=3),(t>0||S!==r-1)&&(f.push(C,L,V),T+=3)}l.addGroup(d,T,0),d+=T}function b(x){let A=v,T=new De,R=new W,w=0,S=x===!0?e:t,_=x===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,g*_,0),m.push(0,_,0),h.push(.5,.5),v++;let C=v;for(let L=0;L<=s;L++){let F=L/s*c+a,H=Math.cos(F),k=Math.sin(F);R.x=S*k,R.y=g*_,R.z=S*H,u.push(R.x,R.y,R.z),m.push(0,_,0),T.x=H*.5+.5,T.y=k*.5*_+.5,h.push(T.x,T.y),v++}for(let L=0;L<s;L++){let V=A+L,F=C+L;x===!0?f.push(F,F+1,V):f.push(F+1,F,V),w+=3}l.addGroup(d,w,x===!0?1:2),d+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Yl=class i extends it{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),f(),this.setAttribute("position",new Ne(r,3)),this.setAttribute("normal",new Ne(r.slice(),3)),this.setAttribute("uv",new Ne(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let b=new W,x=new W,A=new W;for(let T=0;T<t.length;T+=3)h(t[T+0],b),h(t[T+1],x),h(t[T+2],A),c(b,x,A,y)}function c(y,b,x,A){let T=A+1,R=[];for(let w=0;w<=T;w++){R[w]=[];let S=y.clone().lerp(x,w/T),_=b.clone().lerp(x,w/T),C=T-w;for(let L=0;L<=C;L++)L===0&&w===T?R[w][L]=S:R[w][L]=S.clone().lerp(_,L/C)}for(let w=0;w<T;w++)for(let S=0;S<2*(T-w)-1;S++){let _=Math.floor(S/2);S%2===0?(m(R[w][_+1]),m(R[w+1][_]),m(R[w][_])):(m(R[w][_+1]),m(R[w+1][_+1]),m(R[w+1][_]))}}function l(y){let b=new W;for(let x=0;x<r.length;x+=3)b.x=r[x+0],b.y=r[x+1],b.z=r[x+2],b.normalize().multiplyScalar(y),r[x+0]=b.x,r[x+1]=b.y,r[x+2]=b.z}function f(){let y=new W;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let x=g(y)/2/Math.PI+.5,A=d(y)/Math.PI+.5;o.push(x,1-A)}v(),u()}function u(){for(let y=0;y<o.length;y+=6){let b=o[y+0],x=o[y+2],A=o[y+4],T=Math.max(b,x,A),R=Math.min(b,x,A);T>.9&&R<.1&&(b<.2&&(o[y+0]+=1),x<.2&&(o[y+2]+=1),A<.2&&(o[y+4]+=1))}}function m(y){r.push(y.x,y.y,y.z)}function h(y,b){let x=y*3;b.x=e[x+0],b.y=e[x+1],b.z=e[x+2]}function v(){let y=new W,b=new W,x=new W,A=new W,T=new De,R=new De,w=new De;for(let S=0,_=0;S<r.length;S+=9,_+=6){y.set(r[S+0],r[S+1],r[S+2]),b.set(r[S+3],r[S+4],r[S+5]),x.set(r[S+6],r[S+7],r[S+8]),T.set(o[_+0],o[_+1]),R.set(o[_+2],o[_+3]),w.set(o[_+4],o[_+5]),A.copy(y).add(b).add(x).divideScalar(3);let C=g(A);p(T,_+0,y,C),p(R,_+2,b,C),p(w,_+4,x,C)}}function p(y,b,x,A){A<0&&y.x===1&&(o[b]=y.x-1),x.x===0&&x.z===0&&(o[b]=A/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let f=n[s],m=n[s+1]-f,h=(o-f)/m;return(s+h)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new De:new W);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,s=[],r=[],o=[],a=new W,c=new pt;for(let h=0;h<=e;h++){let v=h/e;s[h]=this.getTangentAt(v,new W)}r[0]=new W,o[0]=new W;let l=Number.MAX_VALUE,f=Math.abs(s[0].x),u=Math.abs(s[0].y),m=Math.abs(s[0].z);f<=l&&(l=f,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),m<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();let v=Math.acos(ut(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(c.makeRotationAxis(a,v))}o[h].crossVectors(s[h],r[h])}if(t===!0){let h=Math.acos(ut(r[0].dot(r[e]),-1,1));h/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(h=-h);for(let v=1;v<=e;v++)r[v].applyMatrix4(c.makeRotationAxis(s[v],h*v)),o[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},yo=class extends ci{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new De){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),m=c-this.aX,h=l-this.aY;c=m*f-h*u+this.aX,l=m*u+h*f+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},$l=class extends yo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function qu(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,f,u){let m=(o-r)/l-(a-r)/(l+f)+(a-o)/f,h=(a-o)/f-(c-o)/(f+u)+(c-a)/u;m*=f,h*=f,s(o,a,m,h)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Dl=new W,pu=new qu,mu=new qu,gu=new qu,es=class extends ci{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new W){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,f;this.closed||a>0?l=s[(a-1)%r]:(Dl.subVectors(s[0],s[1]).add(s[0]),l=Dl);let u=s[a%r],m=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(Dl.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Dl),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,v=Math.pow(l.distanceToSquared(u),h),p=Math.pow(u.distanceToSquared(m),h),g=Math.pow(m.distanceToSquared(f),h);p<1e-4&&(p=1),v<1e-4&&(v=p),g<1e-4&&(g=p),pu.initNonuniformCatmullRom(l.x,u.x,m.x,f.x,v,p,g),mu.initNonuniformCatmullRom(l.y,u.y,m.y,f.y,v,p,g),gu.initNonuniformCatmullRom(l.z,u.z,m.z,f.z,v,p,g)}else this.curveType==="catmullrom"&&(pu.initCatmullRom(l.x,u.x,m.x,f.x,this.tension),mu.initCatmullRom(l.y,u.y,m.y,f.y,this.tension),gu.initCatmullRom(l.z,u.z,m.z,f.z,this.tension));return n.set(pu.calc(c),mu.calc(c),gu.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new W().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Dd(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Eg(i,e){let t=1-i;return t*t*e}function Cg(i,e){return 2*(1-i)*i*e}function Rg(i,e){return i*i*e}function oa(i,e,t,n){return Eg(i,e)+Cg(i,t)+Rg(i,n)}function Pg(i,e){let t=1-i;return t*t*t*e}function Ig(i,e){let t=1-i;return 3*t*t*i*e}function Lg(i,e){return 3*(1-i)*i*i*e}function Dg(i,e){return i*i*i*e}function aa(i,e,t,n,s){return Pg(i,e)+Ig(i,t)+Lg(i,n)+Dg(i,s)}var wa=class extends ci{constructor(e=new De,t=new De,n=new De,s=new De){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new De){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(aa(e,s.x,r.x,o.x,a.x),aa(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zl=class extends ci{constructor(e=new W,t=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new W){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(aa(e,s.x,r.x,o.x,a.x),aa(e,s.y,r.y,o.y,a.y),aa(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ma=class extends ci{constructor(e=new De,t=new De){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new De){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new De){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jl=class extends ci{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends ci{constructor(e=new De,t=new De,n=new De){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new De){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(oa(e,s.x,r.x,o.x),oa(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ta=class extends ci{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(oa(e,s.x,r.x,o.x),oa(e,s.y,r.y,o.y),oa(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Aa=class extends ci{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new De){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],f=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Dd(a,c.x,l.x,f.x,u.x),Dd(a,c.y,l.y,f.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new De().fromArray(s))}return this}},wu=Object.freeze({__proto__:null,ArcCurve:$l,CatmullRomCurve3:es,CubicBezierCurve:wa,CubicBezierCurve3:Zl,EllipseCurve:yo,LineCurve:Ma,LineCurve3:Jl,QuadraticBezierCurve:Sa,QuadraticBezierCurve3:Ta,SplineCurve:Aa}),Kl=class extends ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let f=c[l];n&&n.equals(f)||(t.push(f),n=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new wu[s.type]().fromJSON(s))}return this}},Ea=class extends Kl{constructor(e){super(),this.type="Path",this.currentPoint=new De,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ma(this.currentPoint.clone(),new De(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Sa(this.currentPoint.clone(),new De(e,t),new De(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new wa(this.currentPoint.clone(),new De(e,t),new De(n,s),new De(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Aa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+l,t+f,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new yo(e,t,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let f=l.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Qs=class extends Ea{constructor(e){super(e),this.uuid=Ji(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ea().fromJSON(s))}return this}};function Ng(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Rp(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Og(i,e,r,t)),i.length>80*t){a=1/0,c=1/0;let f=-1/0,u=-1/0;for(let m=t;m<s;m+=t){let h=i[m],v=i[m+1];h<a&&(a=h),v<c&&(c=v),h>f&&(f=h),v>u&&(u=v)}l=Math.max(f-a,u-c),l=l!==0?32767/l:0}return Ca(r,o,t,a,c,l,0),o}function Rp(i,e,t,n,s){let r;if(s===Jg(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Nd(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Nd(o/n|0,i[o],i[o+1],r);return r&&_o(r,r.next)&&(Pa(r),r=r.next),r}function gr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(_o(t,t.next)||Ht(t.prev,t,t.next)===0)){if(Pa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ca(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Wg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Ug(i,n,s,r):Fg(i)){e.push(c.i,i.i,l.i),Pa(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=zg(gr(i),e),Ca(i,e,t,n,s,r,2)):o===2&&kg(i,e,t,n,s,r):Ca(gr(i),e,t,n,s,r,1);break}}}function Fg(i){let e=i.prev,t=i,n=i.next;if(Ht(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,f=Math.min(s,r,o),u=Math.min(a,c,l),m=Math.max(s,r,o),h=Math.max(a,c,l),v=n.next;for(;v!==e;){if(v.x>=f&&v.x<=m&&v.y>=u&&v.y<=h&&ia(s,a,r,c,o,l,v.x,v.y)&&Ht(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Ug(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Ht(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,f=s.y,u=r.y,m=o.y,h=Math.min(a,c,l),v=Math.min(f,u,m),p=Math.max(a,c,l),g=Math.max(f,u,m),d=Mu(h,v,e,t,n),y=Mu(p,g,e,t,n),b=i.prevZ,x=i.nextZ;for(;b&&b.z>=d&&x&&x.z<=y;){if(b.x>=h&&b.x<=p&&b.y>=v&&b.y<=g&&b!==s&&b!==o&&ia(a,f,c,u,l,m,b.x,b.y)&&Ht(b.prev,b,b.next)>=0||(b=b.prevZ,x.x>=h&&x.x<=p&&x.y>=v&&x.y<=g&&x!==s&&x!==o&&ia(a,f,c,u,l,m,x.x,x.y)&&Ht(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;b&&b.z>=d;){if(b.x>=h&&b.x<=p&&b.y>=v&&b.y<=g&&b!==s&&b!==o&&ia(a,f,c,u,l,m,b.x,b.y)&&Ht(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;x&&x.z<=y;){if(x.x>=h&&x.x<=p&&x.y>=v&&x.y<=g&&x!==s&&x!==o&&ia(a,f,c,u,l,m,x.x,x.y)&&Ht(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function zg(i,e){let t=i;do{let n=t.prev,s=t.next.next;!_o(n,s)&&Ip(n,t,t.next,s)&&Ra(n,s)&&Ra(s,n)&&(e.push(n.i,t.i,s.i),Pa(t),Pa(t.next),t=i=s),t=t.next}while(t!==i);return gr(t)}function kg(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Yg(o,a)){let c=Lp(o,a);o=gr(o,o.next),c=gr(c,c.next),Ca(o,e,t,n,s,r,0),Ca(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Og(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Rp(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(qg(l))}s.sort(Bg);for(let r=0;r<s.length;r++)t=Vg(s[r],t);return t}function Bg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Vg(i,e){let t=Gg(i,e);if(!t)return e;let n=Lp(t,i);return gr(n,n.next),gr(t,t.next)}function Gg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(_o(i,t))return t;do{if(_o(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,f=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Pp(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Ra(t,i)&&(u<f||u===f&&(t.x>o.x||t.x===o.x&&Hg(o,t)))&&(o=t,f=u)}t=t.next}while(t!==a);return o}function Hg(i,e){return Ht(i.prev,i,e.prev)<0&&Ht(e.next,i,i.next)<0}function Wg(i,e,t,n){let s=i;do s.z===0&&(s.z=Mu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Xg(s)}function Xg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Mu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function qg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Pp(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function ia(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Pp(i,e,t,n,s,r,o,a)}function Yg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!$g(i,e)&&(Ra(i,e)&&Ra(e,i)&&Zg(i,e)&&(Ht(i.prev,i,e.prev)||Ht(i,e.prev,e))||_o(i,e)&&Ht(i.prev,i,i.next)>0&&Ht(e.prev,e,e.next)>0)}function Ht(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function _o(i,e){return i.x===e.x&&i.y===e.y}function Ip(i,e,t,n){let s=Fl(Ht(i,e,t)),r=Fl(Ht(i,e,n)),o=Fl(Ht(t,n,i)),a=Fl(Ht(t,n,e));return!!(s!==r&&o!==a||s===0&&Nl(i,t,e)||r===0&&Nl(i,n,e)||o===0&&Nl(t,i,n)||a===0&&Nl(t,e,n))}function Nl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Fl(i){return i>0?1:i<0?-1:0}function $g(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ip(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ra(i,e){return Ht(i.prev,i,i.next)<0?Ht(i,e,i.next)>=0&&Ht(i,i.prev,e)>=0:Ht(i,e,i.prev)<0||Ht(i,i.next,e)<0}function Zg(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Lp(i,e){let t=Su(i.i,i.x,i.y),n=Su(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Nd(i,e,t,n){let s=Su(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Pa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Su(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Jg(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Tu=class{static triangulate(e,t,n=2){return Ng(e,t,n)}},ao=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Fd(e),Ud(n,e);let o=e.length;t.forEach(Fd);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Ud(n,t[c]);let a=Tu.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Fd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ud(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ia=class i extends Yl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var kt=class i extends it{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,f=c+1,u=e/a,m=t/c,h=[],v=[],p=[],g=[];for(let d=0;d<f;d++){let y=d*m-o;for(let b=0;b<l;b++){let x=b*u-r;v.push(x,-y,0),p.push(0,0,1),g.push(b/a),g.push(1-d/c)}}for(let d=0;d<c;d++)for(let y=0;y<a;y++){let b=y+l*d,x=y+l*(d+1),A=y+1+l*(d+1),T=y+1+l*d;h.push(b,x,T),h.push(x,A,T)}this.setIndex(h),this.setAttribute("position",new Ne(v,3)),this.setAttribute("normal",new Ne(p,3)),this.setAttribute("uv",new Ne(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var vr=class i extends it{constructor(e=new Qs([new De(0,.5),new De(-.5,-.5),new De(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let f=0;f<e.length;f++)l(e[f]),this.addGroup(a,c,f),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ne(s,3)),this.setAttribute("normal",new Ne(r,3)),this.setAttribute("uv",new Ne(o,2));function l(f){let u=s.length/3,m=f.extractPoints(t),h=m.shape,v=m.holes;ao.isClockWise(h)===!1&&(h=h.reverse());for(let g=0,d=v.length;g<d;g++){let y=v[g];ao.isClockWise(y)===!0&&(v[g]=y.reverse())}let p=ao.triangulateShape(h,v);for(let g=0,d=v.length;g<d;g++){let y=v[g];h=h.concat(y)}for(let g=0,d=h.length;g<d;g++){let y=h[g];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let g=0,d=p.length;g<d;g++){let y=p[g],b=y[0]+u,x=y[1]+u,A=y[2]+u;n.push(b,x,A),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Kg(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function Kg(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var ts=class i extends it{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,f=[],u=new W,m=new W,h=[],v=[],p=[],g=[];for(let d=0;d<=n;d++){let y=[],b=d/n,x=0;d===0&&o===0?x=.5/t:d===n&&c===Math.PI&&(x=-.5/t);for(let A=0;A<=t;A++){let T=A/t;u.x=-e*Math.cos(s+T*r)*Math.sin(o+b*a),u.y=e*Math.cos(o+b*a),u.z=e*Math.sin(s+T*r)*Math.sin(o+b*a),v.push(u.x,u.y,u.z),m.copy(u).normalize(),p.push(m.x,m.y,m.z),g.push(T+x,1-b),y.push(l++)}f.push(y)}for(let d=0;d<n;d++)for(let y=0;y<t;y++){let b=f[d][y+1],x=f[d][y],A=f[d+1][y],T=f[d+1][y+1];(d!==0||o>0)&&h.push(b,x,T),(d!==n-1||c<Math.PI)&&h.push(x,A,T)}this.setIndex(h),this.setAttribute("position",new Ne(v,3)),this.setAttribute("normal",new Ne(p,3)),this.setAttribute("uv",new Ne(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var La=class i extends it{constructor(e=new Ta(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new W,c=new W,l=new De,f=new W,u=[],m=[],h=[],v=[];p(),this.setIndex(v),this.setAttribute("position",new Ne(u,3)),this.setAttribute("normal",new Ne(m,3)),this.setAttribute("uv",new Ne(h,2));function p(){for(let b=0;b<t;b++)g(b);g(r===!1?t:0),y(),d()}function g(b){f=e.getPointAt(b/t,f);let x=o.normals[b],A=o.binormals[b];for(let T=0;T<=s;T++){let R=T/s*Math.PI*2,w=Math.sin(R),S=-Math.cos(R);c.x=S*x.x+w*A.x,c.y=S*x.y+w*A.y,c.z=S*x.z+w*A.z,c.normalize(),m.push(c.x,c.y,c.z),a.x=f.x+n*c.x,a.y=f.y+n*c.y,a.z=f.z+n*c.z,u.push(a.x,a.y,a.z)}}function d(){for(let b=1;b<=t;b++)for(let x=1;x<=s;x++){let A=(s+1)*(b-1)+(x-1),T=(s+1)*b+(x-1),R=(s+1)*b+x,w=(s+1)*(b-1)+x;v.push(A,T,w),v.push(T,R,w)}}function y(){for(let b=0;b<=t;b++)for(let x=0;x<=s;x++)l.x=b/t,l.y=x/s,h.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new wu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var jl=class extends js{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ql=class extends js{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ul(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function jg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var xr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ec=class extends xr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vu,endingEnd:vu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case xu:r=e,a=2*t-n;break;case yu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case xu:o=e,c=2*n-t;break;case yu:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,f=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,f=this._offsetPrev,u=this._offsetNext,m=this._weightPrev,h=this._weightNext,v=(n-t)/(s-t),p=v*v,g=p*v,d=-m*g+2*m*p-m*v,y=(1+m)*g+(-1.5-2*m)*p+(-.5+m)*v+1,b=(-1-h)*g+(1.5+h)*p+.5*v,x=h*g-h*p;for(let A=0;A!==a;++A)r[A]=d*o[f+A]+y*o[l+A]+b*o[c+A]+x*o[u+A];return r}},tc=class extends xr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,f=(n-t)/(s-t),u=1-f;for(let m=0;m!==a;++m)r[m]=o[l+m]*u+o[c+m]*f;return r}},nc=class extends xr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},hi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ul(t,this.TimeBufferType),this.values=Ul(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ul(e.times,Array),values:Ul(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new nc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ec(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case la:t=this.InterpolantFactoryMethodDiscrete;break;case Ol:t=this.InterpolantFactoryMethodLinear;break;case zl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return la;case this.InterpolantFactoryMethodLinear:return Ol;case this.InterpolantFactoryMethodSmooth:return zl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&jg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===zl,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],f=e[a+1];if(l!==f&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,m=u-n,h=u+n;for(let v=0;v!==n;++v){let p=t[u+v];if(p!==t[m+v]||p!==t[h+v]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,m=o*n;for(let h=0;h!==n;++h)t[m+h]=t[u+h]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};hi.prototype.ValueTypeName="";hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=Ol;var er=class extends hi{constructor(e,t,n){super(e,t,n)}};er.prototype.ValueTypeName="bool";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=la;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var ic=class extends hi{constructor(e,t,n,s){super(e,t,n,s)}};ic.prototype.ValueTypeName="color";var sc=class extends hi{constructor(e,t,n,s){super(e,t,n,s)}};sc.prototype.ValueTypeName="number";var rc=class extends xr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let f=l+a;l!==f;l+=4)Nn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Da=class extends hi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new rc(this.times,this.values,this.getValueSize(),e)}};Da.prototype.ValueTypeName="quaternion";Da.prototype.InterpolantFactoryMethodSmooth=void 0;var tr=class extends hi{constructor(e,t,n){super(e,t,n)}};tr.prototype.ValueTypeName="string";tr.prototype.ValueBufferType=Array;tr.prototype.DefaultInterpolation=la;tr.prototype.InterpolantFactoryMethodLinear=void 0;tr.prototype.InterpolantFactoryMethodSmooth=void 0;var oc=class extends hi{constructor(e,t,n,s){super(e,t,n,s)}};oc.prototype.ValueTypeName="vector";var ac=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,u){return l.push(f,u),this},this.removeHandler=function(f){let u=l.indexOf(f);return u!==-1&&l.splice(u,2),this},this.getHandler=function(f){for(let u=0,m=l.length;u<m;u+=2){let h=l[u],v=l[u+1];if(h.global&&(h.lastIndex=0),h.test(f))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Dp=new ac,lc=class{constructor(e){this.manager=e!==void 0?e:Dp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};lc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Tn=class extends ga{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Es=class extends it{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var cc=class extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Yu="\\[\\]\\.:\\/",Qg=new RegExp("["+Yu+"]","g"),$u="[^"+Yu+"]",e1="[^"+Yu.replace("\\.","")+"]",t1=/((?:WC+[\/:])*)/.source.replace("WC",$u),n1=/(WCOD+)?/.source.replace("WCOD",e1),i1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$u),s1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$u),r1=new RegExp("^"+t1+n1+i1+s1+"$"),o1=["material","materials","bones","map"],Au=class{constructor(e,t,n){let s=n||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Dt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Qg,"")}static parseTrackName(e){let t=r1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);o1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===l){l=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=Au;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ub=new Float32Array(1);var Na=class extends Xl{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var zd=new pt,yr=class{constructor(e,t,n=0,s=1/0){this.ray=new mo(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new go,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return zd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zd),this}intersectObject(e,t=!0,n=[]){return Eu(e,this,n,t),n.sort(kd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Eu(e[s],this,n,t);return n.sort(kd),n}};function kd(i,e){return i.distance-e.distance}function Eu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Eu(r[o],e,t,!0)}}function Zu(i,e,t,n){let s=a1(n);switch(t){case ku:return i*e;case So:return i*e/s.components*s.byteLength;case Mc:return i*e/s.components*s.byteLength;case Bu:return i*e*2/s.components*s.byteLength;case Sc:return i*e*2/s.components*s.byteLength;case Ou:return i*e*3/s.components*s.byteLength;case fn:return i*e*4/s.components*s.byteLength;case Tc:return i*e*4/s.components*s.byteLength;case za:case ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Oa:case Ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ec:case Rc:return Math.max(i,16)*Math.max(e,8)/4;case Ac:case Cc:return Math.max(i,8)*Math.max(e,8)/2;case Pc:case Ic:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Nc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Fc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case zc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case kc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Bc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Hc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Xc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case qc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Yc:case $c:case Zc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Jc:case Kc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case jc:case Qc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function a1(i){switch(i){case wi:case Nu:return{byteLength:1,components:1};case bo:case Fu:case Fn:return{byteLength:2,components:1};case bc:case wc:return{byteLength:2,components:4};case ss:case _c:case ui:return{byteLength:4,components:1};case Uu:case zu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function i0(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function c1(i){let e=new WeakMap;function t(a,c){let l=a.array,f=a.usage,u=l.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,l,f),a.onUploadCallback();let h;if(l instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=i.SHORT;else if(l instanceof Uint32Array)h=i.UNSIGNED_INT;else if(l instanceof Int32Array)h=i.INT;else if(l instanceof Int8Array)h=i.BYTE;else if(l instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:m,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let f=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,f);else{u.sort((h,v)=>h.start-v.start);let m=0;for(let h=1;h<u.length;h++){let v=u[m],p=u[h];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++m,u[m]=p)}u.length=m+1;for(let h=0,v=u.length;h<v;h++){let p=u[h];i.bufferSubData(l,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var h1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,u1=`#ifdef USE_ALPHAHASH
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
#endif`,f1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,d1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,p1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,m1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,g1=`#ifdef USE_AOMAP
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
#endif`,v1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,x1=`#ifdef USE_BATCHING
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
#endif`,y1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,b1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,w1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,M1=`#ifdef USE_IRIDESCENCE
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
#endif`,S1=`#ifdef USE_BUMPMAP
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
#endif`,T1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,A1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,E1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,C1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,R1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,P1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,I1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,L1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,D1=`#define PI 3.141592653589793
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
} // validated`,N1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,F1=`vec3 transformedNormal = objectNormal;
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
#endif`,U1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,k1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,O1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,B1="gl_FragColor = linearToOutputTexel( gl_FragColor );",V1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,G1=`#ifdef USE_ENVMAP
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
#endif`,H1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,W1=`#ifdef USE_ENVMAP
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
#endif`,X1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,q1=`#ifdef USE_ENVMAP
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
#endif`,Y1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Z1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,J1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,K1=`#ifdef USE_GRADIENTMAP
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
}`,j1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Q1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ev=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tv=`uniform bool receiveShadow;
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
#endif`,nv=`#ifdef USE_ENVMAP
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
#endif`,iv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ov=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,av=`PhysicalMaterial material;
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
#endif`,lv=`struct PhysicalMaterial {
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
}`,cv=`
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
#endif`,hv=`#if defined( RE_IndirectDiffuse )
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
#endif`,uv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yv=`#if defined( USE_POINTS_UV )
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
#endif`,_v=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tv=`#ifdef USE_MORPHTARGETS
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
#endif`,Av=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ev=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Iv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lv=`#ifdef USE_NORMALMAP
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
#endif`,Dv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Uv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ov=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$v=`float getShadowMask() {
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
}`,Zv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jv=`#ifdef USE_SKINNING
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
#endif`,Kv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jv=`#ifdef USE_SKINNING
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
#endif`,Qv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ex=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ix=`#ifdef USE_TRANSMISSION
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
#endif`,sx=`#ifdef USE_TRANSMISSION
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
#endif`,rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hx=`uniform sampler2D t2D;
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
}`,ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,px=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mx=`#include <common>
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
}`,gx=`#if DEPTH_PACKING == 3200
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
}`,vx=`#define DISTANCE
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
}`,xx=`#define DISTANCE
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
}`,yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_x=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bx=`uniform float scale;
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
}`,wx=`uniform vec3 diffuse;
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
}`,Mx=`#include <common>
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
}`,Sx=`uniform vec3 diffuse;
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
}`,Tx=`#define LAMBERT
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
}`,Ax=`#define LAMBERT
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
}`,Ex=`#define MATCAP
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
}`,Cx=`#define MATCAP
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
}`,Rx=`#define NORMAL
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
}`,Px=`#define NORMAL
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
}`,Ix=`#define PHONG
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
}`,Lx=`#define PHONG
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
}`,Dx=`#define STANDARD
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
}`,Nx=`#define STANDARD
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
}`,Fx=`#define TOON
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
}`,Ux=`#define TOON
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
}`,zx=`uniform float size;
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
}`,kx=`uniform vec3 diffuse;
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
}`,Ox=`#include <common>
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
}`,Bx=`uniform vec3 color;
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
}`,Vx=`uniform float rotation;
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
}`,Gx=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:h1,alphahash_pars_fragment:u1,alphamap_fragment:f1,alphamap_pars_fragment:d1,alphatest_fragment:p1,alphatest_pars_fragment:m1,aomap_fragment:g1,aomap_pars_fragment:v1,batching_pars_vertex:x1,batching_vertex:y1,begin_vertex:_1,beginnormal_vertex:b1,bsdfs:w1,iridescence_fragment:M1,bumpmap_pars_fragment:S1,clipping_planes_fragment:T1,clipping_planes_pars_fragment:A1,clipping_planes_pars_vertex:E1,clipping_planes_vertex:C1,color_fragment:R1,color_pars_fragment:P1,color_pars_vertex:I1,color_vertex:L1,common:D1,cube_uv_reflection_fragment:N1,defaultnormal_vertex:F1,displacementmap_pars_vertex:U1,displacementmap_vertex:z1,emissivemap_fragment:k1,emissivemap_pars_fragment:O1,colorspace_fragment:B1,colorspace_pars_fragment:V1,envmap_fragment:G1,envmap_common_pars_fragment:H1,envmap_pars_fragment:W1,envmap_pars_vertex:X1,envmap_physical_pars_fragment:nv,envmap_vertex:q1,fog_vertex:Y1,fog_pars_vertex:$1,fog_fragment:Z1,fog_pars_fragment:J1,gradientmap_pars_fragment:K1,lightmap_pars_fragment:j1,lights_lambert_fragment:Q1,lights_lambert_pars_fragment:ev,lights_pars_begin:tv,lights_toon_fragment:iv,lights_toon_pars_fragment:sv,lights_phong_fragment:rv,lights_phong_pars_fragment:ov,lights_physical_fragment:av,lights_physical_pars_fragment:lv,lights_fragment_begin:cv,lights_fragment_maps:hv,lights_fragment_end:uv,logdepthbuf_fragment:fv,logdepthbuf_pars_fragment:dv,logdepthbuf_pars_vertex:pv,logdepthbuf_vertex:mv,map_fragment:gv,map_pars_fragment:vv,map_particle_fragment:xv,map_particle_pars_fragment:yv,metalnessmap_fragment:_v,metalnessmap_pars_fragment:bv,morphinstance_vertex:wv,morphcolor_vertex:Mv,morphnormal_vertex:Sv,morphtarget_pars_vertex:Tv,morphtarget_vertex:Av,normal_fragment_begin:Ev,normal_fragment_maps:Cv,normal_pars_fragment:Rv,normal_pars_vertex:Pv,normal_vertex:Iv,normalmap_pars_fragment:Lv,clearcoat_normal_fragment_begin:Dv,clearcoat_normal_fragment_maps:Nv,clearcoat_pars_fragment:Fv,iridescence_pars_fragment:Uv,opaque_fragment:zv,packing:kv,premultiplied_alpha_fragment:Ov,project_vertex:Bv,dithering_fragment:Vv,dithering_pars_fragment:Gv,roughnessmap_fragment:Hv,roughnessmap_pars_fragment:Wv,shadowmap_pars_fragment:Xv,shadowmap_pars_vertex:qv,shadowmap_vertex:Yv,shadowmask_pars_fragment:$v,skinbase_vertex:Zv,skinning_pars_vertex:Jv,skinning_vertex:Kv,skinnormal_vertex:jv,specularmap_fragment:Qv,specularmap_pars_fragment:ex,tonemapping_fragment:tx,tonemapping_pars_fragment:nx,transmission_fragment:ix,transmission_pars_fragment:sx,uv_pars_fragment:rx,uv_pars_vertex:ox,uv_vertex:ax,worldpos_vertex:lx,background_vert:cx,background_frag:hx,backgroundCube_vert:ux,backgroundCube_frag:fx,cube_vert:dx,cube_frag:px,depth_vert:mx,depth_frag:gx,distanceRGBA_vert:vx,distanceRGBA_frag:xx,equirect_vert:yx,equirect_frag:_x,linedashed_vert:bx,linedashed_frag:wx,meshbasic_vert:Mx,meshbasic_frag:Sx,meshlambert_vert:Tx,meshlambert_frag:Ax,meshmatcap_vert:Ex,meshmatcap_frag:Cx,meshnormal_vert:Rx,meshnormal_frag:Px,meshphong_vert:Ix,meshphong_frag:Lx,meshphysical_vert:Dx,meshphysical_frag:Nx,meshtoon_vert:Fx,meshtoon_frag:Ux,points_vert:zx,points_frag:kx,shadow_vert:Ox,shadow_frag:Bx,sprite_vert:Vx,sprite_frag:Gx},ke={common:{diffuse:{value:new dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new dt(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},os={basic:{uniforms:An([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:An([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new dt(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:An([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new dt(0)},specular:{value:new dt(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:An([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:An([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new dt(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:An([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:An([ke.points,ke.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:An([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:An([ke.common,ke.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:An([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:An([ke.sprite,ke.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:An([ke.common,ke.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:An([ke.lights,ke.fog,{color:{value:new dt(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};os.physical={uniforms:An([os.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new dt(0)},specularColor:{value:new dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var eh={r:0,b:0,g:0},Sr=new un,Hx=new pt;function Wx(i,e,t,n,s,r,o){let a=new dt(0),c=r===!0?0:1,l,f,u=null,m=0,h=null;function v(b){let x=b.isScene===!0?b.background:null;return x&&x.isTexture&&(x=(b.backgroundBlurriness>0?t:e).get(x)),x}function p(b){let x=!1,A=v(b);A===null?d(a,c):A&&A.isColor&&(d(A,1),x=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(b,x){let A=v(x);A&&(A.isCubeTexture||A.mapping===Fa)?(f===void 0&&(f=new Fe(new Qi(1,1,1),new lt({name:"BackgroundCubeMaterial",uniforms:Mr(os.backgroundCube.uniforms),vertexShader:os.backgroundCube.vertexShader,fragmentShader:os.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(T,R,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),Sr.copy(x.backgroundRotation),Sr.x*=-1,Sr.y*=-1,Sr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Sr.y*=-1,Sr.z*=-1),f.material.uniforms.envMap.value=A,f.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Hx.makeRotationFromEuler(Sr)),f.material.toneMapped=mt.getTransfer(A.colorSpace)!==Mt,(u!==A||m!==A.version||h!==i.toneMapping)&&(f.material.needsUpdate=!0,u=A,m=A.version,h=i.toneMapping),f.layers.enableAll(),b.unshift(f,f.geometry,f.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Fe(new kt(2,2),new lt({name:"BackgroundMaterial",uniforms:Mr(os.background.uniforms),vertexShader:os.background.vertexShader,fragmentShader:os.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=mt.getTransfer(A.colorSpace)!==Mt,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||m!==A.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=A,m=A.version,h=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function d(b,x){b.getRGB(eh,Xu(i)),n.buffers.color.setClear(eh.r,eh.g,eh.b,x,o)}function y(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,x=1){a.set(b),c=x,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,d(a,c)},render:p,addToRenderList:g,dispose:y}}function Xx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,o=!1;function a(_,C,L,V,F){let H=!1,k=u(V,L,C);r!==k&&(r=k,l(r.object)),H=h(_,V,L,F),H&&v(_,V,L,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,x(_,C,L,V),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function f(_){return i.deleteVertexArray(_)}function u(_,C,L){let V=L.wireframe===!0,F=n[_.id];F===void 0&&(F={},n[_.id]=F);let H=F[C.id];H===void 0&&(H={},F[C.id]=H);let k=H[V];return k===void 0&&(k=m(c()),H[V]=k),k}function m(_){let C=[],L=[],V=[];for(let F=0;F<t;F++)C[F]=0,L[F]=0,V[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:V,object:_,attributes:{},index:null}}function h(_,C,L,V){let F=r.attributes,H=C.attributes,k=0,G=L.getAttributes();for(let B in G)if(G[B].location>=0){let Q=F[B],J=H[B];if(J===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(J=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(J=_.instanceColor)),Q===void 0||Q.attribute!==J||J&&Q.data!==J.data)return!0;k++}return r.attributesNum!==k||r.index!==V}function v(_,C,L,V){let F={},H=C.attributes,k=0,G=L.getAttributes();for(let B in G)if(G[B].location>=0){let Q=H[B];Q===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(Q=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(Q=_.instanceColor));let J={};J.attribute=Q,Q&&Q.data&&(J.data=Q.data),F[B]=J,k++}r.attributes=F,r.attributesNum=k,r.index=V}function p(){let _=r.newAttributes;for(let C=0,L=_.length;C<L;C++)_[C]=0}function g(_){d(_,0)}function d(_,C){let L=r.newAttributes,V=r.enabledAttributes,F=r.attributeDivisors;L[_]=1,V[_]===0&&(i.enableVertexAttribArray(_),V[_]=1),F[_]!==C&&(i.vertexAttribDivisor(_,C),F[_]=C)}function y(){let _=r.newAttributes,C=r.enabledAttributes;for(let L=0,V=C.length;L<V;L++)C[L]!==_[L]&&(i.disableVertexAttribArray(L),C[L]=0)}function b(_,C,L,V,F,H,k){k===!0?i.vertexAttribIPointer(_,C,L,F,H):i.vertexAttribPointer(_,C,L,V,F,H)}function x(_,C,L,V){p();let F=V.attributes,H=L.getAttributes(),k=C.defaultAttributeValues;for(let G in H){let B=H[G];if(B.location>=0){let ie=F[G];if(ie===void 0&&(G==="instanceMatrix"&&_.instanceMatrix&&(ie=_.instanceMatrix),G==="instanceColor"&&_.instanceColor&&(ie=_.instanceColor)),ie!==void 0){let Q=ie.normalized,J=ie.itemSize,ee=e.get(ie);if(ee===void 0)continue;let te=ee.buffer,N=ee.type,ge=ee.bytesPerElement,$=N===i.INT||N===i.UNSIGNED_INT||ie.gpuType===_c;if(ie.isInterleavedBufferAttribute){let j=ie.data,oe=j.stride,we=ie.offset;if(j.isInstancedInterleavedBuffer){for(let ve=0;ve<B.locationSize;ve++)d(B.location+ve,j.meshPerAttribute);_.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ve=0;ve<B.locationSize;ve++)g(B.location+ve);i.bindBuffer(i.ARRAY_BUFFER,te);for(let ve=0;ve<B.locationSize;ve++)b(B.location+ve,J/B.locationSize,N,Q,oe*ge,(we+J/B.locationSize*ve)*ge,$)}else{if(ie.isInstancedBufferAttribute){for(let j=0;j<B.locationSize;j++)d(B.location+j,ie.meshPerAttribute);_.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let j=0;j<B.locationSize;j++)g(B.location+j);i.bindBuffer(i.ARRAY_BUFFER,te);for(let j=0;j<B.locationSize;j++)b(B.location+j,J/B.locationSize,N,Q,J*ge,J/B.locationSize*j*ge,$)}}else if(k!==void 0){let Q=k[G];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(B.location,Q);break;case 3:i.vertexAttrib3fv(B.location,Q);break;case 4:i.vertexAttrib4fv(B.location,Q);break;default:i.vertexAttrib1fv(B.location,Q)}}}}y()}function A(){w();for(let _ in n){let C=n[_];for(let L in C){let V=C[L];for(let F in V)f(V[F].object),delete V[F];delete C[L]}delete n[_]}}function T(_){if(n[_.id]===void 0)return;let C=n[_.id];for(let L in C){let V=C[L];for(let F in V)f(V[F].object),delete V[F];delete C[L]}delete n[_.id]}function R(_){for(let C in n){let L=n[C];if(L[_.id]===void 0)continue;let V=L[_.id];for(let F in V)f(V[F].object),delete V[F];delete L[_.id]}}function w(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:p,enableAttribute:g,disableUnusedAttributes:y}}function qx(i,e,t){let n;function s(l){n=l}function r(l,f){i.drawArrays(n,l,f),t.update(f,n,1)}function o(l,f,u){u!==0&&(i.drawArraysInstanced(n,l,f,u),t.update(f,n,u))}function a(l,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,f,0,u);let h=0;for(let v=0;v<u;v++)h+=f[v];t.update(h,n,1)}function c(l,f,u,m){if(u===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let v=0;v<l.length;v++)o(l[v],f[v],m[v]);else{h.multiDrawArraysInstancedWEBGL(n,l,0,f,0,m,0,u);let v=0;for(let p=0;p<u;p++)v+=f[p]*m[p];t.update(v,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Yx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==fn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let w=R===Fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==wi&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==ui&&!w)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let u=t.logarithmicDepthBuffer===!0,m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=v>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:m,maxTextures:h,maxVertexTextures:v,maxTextureSize:p,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:x,vertexTextures:A,maxSamples:T}}function $x(i){let e=this,t=null,n=0,s=!1,r=!1,o=new $i,a=new st,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,m){let h=u.length!==0||m||n!==0||s;return s=m,n=u.length,h},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,m){t=f(u,m,0)},this.setState=function(u,m,h){let v=u.clippingPlanes,p=u.clipIntersection,g=u.clipShadows,d=i.get(u);if(!s||v===null||v.length===0||r&&!g)r?f(null):l();else{let y=r?0:n,b=y*4,x=d.clippingState||null;c.value=x,x=f(v,m,b,h);for(let A=0;A!==b;++A)x[A]=t[A];d.clippingState=x,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(u,m,h,v){let p=u!==null?u.length:0,g=null;if(p!==0){if(g=c.value,v!==!0||g===null){let d=h+p*4,y=m.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<d)&&(g=new Float32Array(d));for(let b=0,x=h;b!==p;++b,x+=4)o.copy(u[b]).applyMatrix4(y,a),o.normal.toArray(g,x),g[x+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=p,e.numIntersection=0,g}}function Zx(i){let e=new WeakMap;function t(o,a){return a===vc?o.mapping=br:a===xc&&(o.mapping=wr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===vc||a===xc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Wl(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ao=4,Np=[.125,.215,.35,.446,.526,.582],Er=20,Ju=new Tn,Fp=new dt,Ku=null,ju=0,Qu=0,ef=!1,Ar=(1+Math.sqrt(5))/2,To=1/Ar,Up=[new W(-Ar,To,0),new W(Ar,To,0),new W(-To,0,Ar),new W(To,0,Ar),new W(0,Ar,-To),new W(0,Ar,To),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],Jx=new W,ih=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Jx}=r;Ku=this._renderer.getRenderTarget(),ju=this._renderer.getActiveCubeFace(),Qu=this._renderer.getActiveMipmapLevel(),ef=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Op(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ku,ju,Qu),this._renderer.xr.enabled=ef,e.scissorTest=!1,th(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===br||e.mapping===wr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ku=this._renderer.getRenderTarget(),ju=this._renderer.getActiveCubeFace(),Qu=this._renderer.getActiveMipmapLevel(),ef=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Rt,minFilter:Rt,generateMipmaps:!1,type:Fn,format:fn,colorSpace:Ss,depthBuffer:!1},s=zp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kx(r)),this._blurMaterial=jx(r,e,t)}return s}_compileMaterial(e){let t=new Fe(this._lodPlanes[0],e);this._renderer.compile(t,Ju)}_sceneToCubeUV(e,t,n,s,r){let c=new Qt(90,1,t,n),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,m=u.autoClear,h=u.toneMapping;u.getClearColor(Fp),u.toneMapping=Oi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let p=new da({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),g=new Fe(new Qi,p),d=!1,y=e.background;y?y.isColor&&(p.color.copy(y),e.background=null,d=!0):(p.color.copy(Fp),d=!0);for(let b=0;b<6;b++){let x=b%3;x===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+f[b],r.y,r.z)):x===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+f[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+f[b]));let A=this._cubeSize;th(s,x*A,b>2?A:0,A,A),u.setRenderTarget(s),d&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=h,u.autoClear=m,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===br||e.mapping===wr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Op()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Fe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;th(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Ju)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Up[(s-r-1)%Up.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,u=new Fe(this._lodPlanes[s],l),m=l.uniforms,h=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*Er-1),p=r/v,g=isFinite(r)?1+Math.floor(f*p):Er;g>Er&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Er}`);let d=[],y=0;for(let R=0;R<Er;++R){let w=R/p,S=Math.exp(-w*w/2);d.push(S),R===0?y+=S:R<g&&(y+=2*S)}for(let R=0;R<d.length;R++)d[R]=d[R]/y;m.envMap.value=e.texture,m.samples.value=g,m.weights.value=d,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);let{_lodMax:b}=this;m.dTheta.value=v,m.mipInt.value=b-n;let x=this._sizeLods[s],A=3*x*(s>b-Ao?s-b+Ao:0),T=4*(this._cubeSize-x);th(t,A,T,3*x,2*x),c.setRenderTarget(t),c.render(u,Ju)}};function Kx(i){let e=[],t=[],n=[],s=i,r=i-Ao+1+Np.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Ao?c=Np[o-i+Ao-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),f=-l,u=1+l,m=[f,f,u,f,u,u,f,f,u,u,f,u],h=6,v=6,p=3,g=2,d=1,y=new Float32Array(p*v*h),b=new Float32Array(g*v*h),x=new Float32Array(d*v*h);for(let T=0;T<h;T++){let R=T%3*2/3-1,w=T>2?0:-1,S=[R,w,0,R+2/3,w,0,R+2/3,w+1,0,R,w,0,R+2/3,w+1,0,R,w+1,0];y.set(S,p*v*T),b.set(m,g*v*T);let _=[T,T,T,T,T,T];x.set(_,d*v*T)}let A=new it;A.setAttribute("position",new zt(y,p)),A.setAttribute("uv",new zt(b,g)),A.setAttribute("faceIndex",new zt(x,d)),e.push(A),s>Ao&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function zp(i,e,t){let n=new Pt(i,e,t);return n.texture.mapping=Fa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function th(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function jx(i,e,t){let n=new Float32Array(Er),s=new W(0,1,0);return new lt({name:"SphericalGaussianBlur",defines:{n:Er,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:uf(),fragmentShader:`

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
		`,blending:Cs,depthTest:!1,depthWrite:!1})}function kp(){return new lt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uf(),fragmentShader:`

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
		`,blending:Cs,depthTest:!1,depthWrite:!1})}function Op(){return new lt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Cs,depthTest:!1,depthWrite:!1})}function uf(){return`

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
	`}function Qx(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===vc||c===xc,f=c===br||c===wr;if(l||f){let u=e.get(a),m=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return t===null&&(t=new ih(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let h=a.image;return l&&h&&h.height>0||f&&h&&s(h)?(t===null&&(t=new ih(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function ey(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&uo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ty(i,e,t,n){let s={},r=new WeakMap;function o(u){let m=u.target;m.index!==null&&e.remove(m.index);for(let v in m.attributes)e.remove(m.attributes[v]);m.removeEventListener("dispose",o),delete s[m.id];let h=r.get(m);h&&(e.remove(h),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function a(u,m){return s[m.id]===!0||(m.addEventListener("dispose",o),s[m.id]=!0,t.memory.geometries++),m}function c(u){let m=u.attributes;for(let h in m)e.update(m[h],i.ARRAY_BUFFER)}function l(u){let m=[],h=u.index,v=u.attributes.position,p=0;if(h!==null){let y=h.array;p=h.version;for(let b=0,x=y.length;b<x;b+=3){let A=y[b+0],T=y[b+1],R=y[b+2];m.push(A,T,T,R,R,A)}}else if(v!==void 0){let y=v.array;p=v.version;for(let b=0,x=y.length/3-1;b<x;b+=3){let A=b+0,T=b+1,R=b+2;m.push(A,T,T,R,R,A)}}else return;let g=new(Wu(m)?ma:pa)(m,1);g.version=p;let d=r.get(u);d&&e.remove(d),r.set(u,g)}function f(u){let m=r.get(u);if(m){let h=u.index;h!==null&&m.version<h.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:f}}function ny(i,e,t){let n;function s(m){n=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function c(m,h){i.drawElements(n,h,r,m*o),t.update(h,n,1)}function l(m,h,v){v!==0&&(i.drawElementsInstanced(n,h,r,m*o,v),t.update(h,n,v))}function f(m,h,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,m,0,v);let g=0;for(let d=0;d<v;d++)g+=h[d];t.update(g,n,1)}function u(m,h,v,p){if(v===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<m.length;d++)l(m[d]/o,h[d],p[d]);else{g.multiDrawElementsInstancedWEBGL(n,h,0,r,m,0,p,0,v);let d=0;for(let y=0;y<v;y++)d+=h[y]*p[y];t.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function iy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function sy(i,e,t){let n=new WeakMap,s=new Nt;function r(o,a,c){let l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0,m=n.get(a);if(m===void 0||m.count!==u){let S=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",S)};m!==void 0&&m.texture.dispose();let h=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],b=0;h===!0&&(b=1),v===!0&&(b=2),p===!0&&(b=3);let x=a.attributes.position.count*b,A=1;x>e.maxTextureSize&&(A=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let T=new Float32Array(x*A*4*u),R=new fa(T,x,A,u);R.type=ui,R.needsUpdate=!0;let w=b*4;for(let _=0;_<u;_++){let C=g[_],L=d[_],V=y[_],F=x*A*4*_;for(let H=0;H<C.count;H++){let k=H*w;h===!0&&(s.fromBufferAttribute(C,H),T[F+k+0]=s.x,T[F+k+1]=s.y,T[F+k+2]=s.z,T[F+k+3]=0),v===!0&&(s.fromBufferAttribute(L,H),T[F+k+4]=s.x,T[F+k+5]=s.y,T[F+k+6]=s.z,T[F+k+7]=0),p===!0&&(s.fromBufferAttribute(V,H),T[F+k+8]=s.x,T[F+k+9]=s.y,T[F+k+10]=s.z,T[F+k+11]=V.itemSize===4?s.w:1)}}m={count:u,texture:R,size:new De(x,A)},n.set(a,m),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let h=0;for(let p=0;p<l.length;p++)h+=l[p];let v=a.morphTargetsRelative?1:1-h;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",m.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function ry(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,f=c.geometry,u=e.get(c,f);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let m=c.skeleton;s.get(m)!==l&&(m.update(),s.set(m,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var s0=new Xn,Bp=new pr(1,1),r0=new fa,o0=new po,a0=new va,Vp=[],Gp=[],Hp=new Float32Array(16),Wp=new Float32Array(9),Xp=new Float32Array(4);function Co(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Vp[s];if(r===void 0&&(r=new Float32Array(s),Vp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function sn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function rn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function rh(i,e){let t=Gp[e];t===void 0&&(t=new Int32Array(e),Gp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function oy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ay(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2fv(this.addr,e),rn(t,e)}}function ly(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;i.uniform3fv(this.addr,e),rn(t,e)}}function cy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4fv(this.addr,e),rn(t,e)}}function hy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;Xp.set(n),i.uniformMatrix2fv(this.addr,!1,Xp),rn(t,n)}}function uy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;Wp.set(n),i.uniformMatrix3fv(this.addr,!1,Wp),rn(t,n)}}function fy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;Hp.set(n),i.uniformMatrix4fv(this.addr,!1,Hp),rn(t,n)}}function dy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2iv(this.addr,e),rn(t,e)}}function my(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3iv(this.addr,e),rn(t,e)}}function gy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4iv(this.addr,e),rn(t,e)}}function vy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function xy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2uiv(this.addr,e),rn(t,e)}}function yy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3uiv(this.addr,e),rn(t,e)}}function _y(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4uiv(this.addr,e),rn(t,e)}}function by(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Bp.compareFunction=Vu,r=Bp):r=s0,t.setTexture2D(e||r,s)}function wy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||o0,s)}function My(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||a0,s)}function Sy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||r0,s)}function Ty(i){switch(i){case 5126:return oy;case 35664:return ay;case 35665:return ly;case 35666:return cy;case 35674:return hy;case 35675:return uy;case 35676:return fy;case 5124:case 35670:return dy;case 35667:case 35671:return py;case 35668:case 35672:return my;case 35669:case 35673:return gy;case 5125:return vy;case 36294:return xy;case 36295:return yy;case 36296:return _y;case 35678:case 36198:case 36298:case 36306:case 35682:return by;case 35679:case 36299:case 36307:return wy;case 35680:case 36300:case 36308:case 36293:return My;case 36289:case 36303:case 36311:case 36292:return Sy}}function Ay(i,e){i.uniform1fv(this.addr,e)}function Ey(i,e){let t=Co(e,this.size,2);i.uniform2fv(this.addr,t)}function Cy(i,e){let t=Co(e,this.size,3);i.uniform3fv(this.addr,t)}function Ry(i,e){let t=Co(e,this.size,4);i.uniform4fv(this.addr,t)}function Py(i,e){let t=Co(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Iy(i,e){let t=Co(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ly(i,e){let t=Co(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Dy(i,e){i.uniform1iv(this.addr,e)}function Ny(i,e){i.uniform2iv(this.addr,e)}function Fy(i,e){i.uniform3iv(this.addr,e)}function Uy(i,e){i.uniform4iv(this.addr,e)}function zy(i,e){i.uniform1uiv(this.addr,e)}function ky(i,e){i.uniform2uiv(this.addr,e)}function Oy(i,e){i.uniform3uiv(this.addr,e)}function By(i,e){i.uniform4uiv(this.addr,e)}function Vy(i,e,t){let n=this.cache,s=e.length,r=rh(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||s0,r[o])}function Gy(i,e,t){let n=this.cache,s=e.length,r=rh(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||o0,r[o])}function Hy(i,e,t){let n=this.cache,s=e.length,r=rh(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a0,r[o])}function Wy(i,e,t){let n=this.cache,s=e.length,r=rh(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||r0,r[o])}function Xy(i){switch(i){case 5126:return Ay;case 35664:return Ey;case 35665:return Cy;case 35666:return Ry;case 35674:return Py;case 35675:return Iy;case 35676:return Ly;case 5124:case 35670:return Dy;case 35667:case 35671:return Ny;case 35668:case 35672:return Fy;case 35669:case 35673:return Uy;case 5125:return zy;case 36294:return ky;case 36295:return Oy;case 36296:return By;case 35678:case 36198:case 36298:case 36306:case 35682:return Vy;case 35679:case 36299:case 36307:return Gy;case 35680:case 36300:case 36308:case 36293:return Hy;case 36289:case 36303:case 36311:case 36292:return Wy}}var nf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ty(t.type)}},sf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Xy(t.type)}},rf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},tf=/(\w+)(\])?(\[|\.)?/g;function qp(i,e){i.seq.push(e),i.map[e.id]=e}function qy(i,e,t){let n=i.name,s=n.length;for(tf.lastIndex=0;;){let r=tf.exec(n),o=tf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){qp(t,l===void 0?new nf(a,i,e):new sf(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new rf(a),qp(t,u)),t=u}}}var Eo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);qy(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Yp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Yy=37297,$y=0;function Zy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var $p=new st;function Jy(i){mt._getMatrix($p,mt.workingColorSpace,i);let e=`mat3( ${$p.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case ca:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Zp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Zy(i.getShaderSource(e),a)}else return r}function Ky(i,e){let t=Jy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function jy(i,e){let t;switch(e){case op:t="Linear";break;case ap:t="Reinhard";break;case lp:t="Cineon";break;case cp:t="ACESFilmic";break;case up:t="AgX";break;case fp:t="Neutral";break;case hp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var nh=new W;function Qy(){mt.getLuminanceCoefficients(nh);let i=nh.x.toFixed(4),e=nh.y.toFixed(4),t=nh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Va).join(`
`)}function t2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function n2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Va(i){return i!==""}function Jp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Kp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var i2=/^[ \t]*#include +<([\w\d./]+)>/gm;function of(i){return i.replace(i2,r2)}var s2=new Map;function r2(i,e){let t=ct[e];if(t===void 0){let n=s2.get(e);if(n!==void 0)t=ct[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return of(t)}var o2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jp(i){return i.replace(o2,a2)}function a2(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function l2(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ru?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Vd?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ns&&(e="SHADOWMAP_TYPE_VSM"),e}function c2(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case br:case wr:e="ENVMAP_TYPE_CUBE";break;case Fa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function h2(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case wr:e="ENVMAP_MODE_REFRACTION";break}return e}function u2(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Lu:e="ENVMAP_BLENDING_MULTIPLY";break;case sp:e="ENVMAP_BLENDING_MIX";break;case rp:e="ENVMAP_BLENDING_ADD";break}return e}function f2(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function d2(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=l2(t),l=c2(t),f=h2(t),u=u2(t),m=f2(t),h=e2(t),v=t2(r),p=s.createProgram(),g,d,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Va).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Va).join(`
`),d.length>0&&(d+=`
`)):(g=[Qp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Va).join(`
`),d=[Qp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Oi?"#define TONE_MAPPING":"",t.toneMapping!==Oi?ct.tonemapping_pars_fragment:"",t.toneMapping!==Oi?jy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,Ky("linearToOutputTexel",t.outputColorSpace),Qy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Va).join(`
`)),o=of(o),o=Jp(o,t),o=Kp(o,t),a=of(a),a=Jp(a,t),a=Kp(a,t),o=jp(o),a=jp(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",t.glslVersion===Gu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let b=y+g+o,x=y+d+a,A=Yp(s,s.VERTEX_SHADER,b),T=Yp(s,s.FRAGMENT_SHADER,x);s.attachShader(p,A),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function R(C){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",V=s.getShaderInfoLog(A)||"",F=s.getShaderInfoLog(T)||"",H=L.trim(),k=V.trim(),G=F.trim(),B=!0,ie=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,A,T);else{let Q=Zp(s,A,"vertex"),J=Zp(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+H+`
`+Q+`
`+J)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(k===""||G==="")&&(ie=!1);ie&&(C.diagnostics={runnable:B,programLog:H,vertexShader:{log:k,prefix:g},fragmentShader:{log:G,prefix:d}})}s.deleteShader(A),s.deleteShader(T),w=new Eo(s,p),S=n2(s,p)}let w;this.getUniforms=function(){return w===void 0&&R(this),w};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(p,Yy)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$y++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=A,this.fragmentShader=T,this}var p2=0,af=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new lf(e),t.set(e,n)),n}},lf=class{constructor(e){this.id=p2++,this.code=e,this.usedTimes=0}};function m2(i,e,t,n,s,r,o){let a=new go,c=new af,l=new Set,f=[],u=s.logarithmicDepthBuffer,m=s.vertexTextures,h=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,_,C,L,V){let F=L.fog,H=V.geometry,k=S.isMeshStandardMaterial?L.environment:null,G=(S.isMeshStandardMaterial?t:e).get(S.envMap||k),B=G&&G.mapping===Fa?G.image.height:null,ie=v[S.type];S.precision!==null&&(h=s.getMaxPrecision(S.precision),h!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",h,"instead."));let Q=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,J=Q!==void 0?Q.length:0,ee=0;H.morphAttributes.position!==void 0&&(ee=1),H.morphAttributes.normal!==void 0&&(ee=2),H.morphAttributes.color!==void 0&&(ee=3);let te,N,ge,$;if(ie){let vt=os[ie];te=vt.vertexShader,N=vt.fragmentShader}else te=S.vertexShader,N=S.fragmentShader,c.update(S),ge=c.getVertexShaderID(S),$=c.getFragmentShaderID(S);let j=i.getRenderTarget(),oe=i.state.buffers.depth.getReversed(),we=V.isInstancedMesh===!0,ve=V.isBatchedMesh===!0,ze=!!S.map,Pe=!!S.matcap,U=!!G,Ye=!!S.aoMap,Oe=!!S.lightMap,Ue=!!S.bumpMap,q=!!S.normalMap,Me=!!S.displacementMap,de=!!S.emissiveMap,ye=!!S.metalnessMap,We=!!S.roughnessMap,Ae=S.anisotropy>0,D=S.clearcoat>0,E=S.dispersion>0,M=S.iridescence>0,P=S.sheen>0,Z=S.transmission>0,X=Ae&&!!S.anisotropyMap,K=D&&!!S.clearcoatMap,Y=D&&!!S.clearcoatNormalMap,le=D&&!!S.clearcoatRoughnessMap,ae=M&&!!S.iridescenceMap,ce=M&&!!S.iridescenceThicknessMap,_e=P&&!!S.sheenColorMap,Ce=P&&!!S.sheenRoughnessMap,Le=!!S.specularMap,xe=!!S.specularColorMap,Je=!!S.specularIntensityMap,z=Z&&!!S.transmissionMap,pe=Z&&!!S.thicknessMap,Se=!!S.gradientMap,Re=!!S.alphaMap,be=S.alphaTest>0,me=!!S.alphaHash,Xe=!!S.extensions,tt=Oi;S.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(tt=i.toneMapping);let ht={shaderID:ie,shaderType:S.type,shaderName:S.name,vertexShader:te,fragmentShader:N,defines:S.defines,customVertexShaderID:ge,customFragmentShaderID:$,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:h,batching:ve,batchingColor:ve&&V._colorsTexture!==null,instancing:we,instancingColor:we&&V.instanceColor!==null,instancingMorph:we&&V.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ss,alphaToCoverage:!!S.alphaToCoverage,map:ze,matcap:Pe,envMap:U,envMapMode:U&&G.mapping,envMapCubeUVHeight:B,aoMap:Ye,lightMap:Oe,bumpMap:Ue,normalMap:q,displacementMap:m&&Me,emissiveMap:de,normalMapObjectSpace:q&&S.normalMapType===vp,normalMapTangentSpace:q&&S.normalMapType===gp,metalnessMap:ye,roughnessMap:We,anisotropy:Ae,anisotropyMap:X,clearcoat:D,clearcoatMap:K,clearcoatNormalMap:Y,clearcoatRoughnessMap:le,dispersion:E,iridescence:M,iridescenceMap:ae,iridescenceThicknessMap:ce,sheen:P,sheenColorMap:_e,sheenRoughnessMap:Ce,specularMap:Le,specularColorMap:xe,specularIntensityMap:Je,transmission:Z,transmissionMap:z,thicknessMap:pe,gradientMap:Se,opaque:S.transparent===!1&&S.blending===fr&&S.alphaToCoverage===!1,alphaMap:Re,alphaTest:be,alphaHash:me,combine:S.combine,mapUv:ze&&p(S.map.channel),aoMapUv:Ye&&p(S.aoMap.channel),lightMapUv:Oe&&p(S.lightMap.channel),bumpMapUv:Ue&&p(S.bumpMap.channel),normalMapUv:q&&p(S.normalMap.channel),displacementMapUv:Me&&p(S.displacementMap.channel),emissiveMapUv:de&&p(S.emissiveMap.channel),metalnessMapUv:ye&&p(S.metalnessMap.channel),roughnessMapUv:We&&p(S.roughnessMap.channel),anisotropyMapUv:X&&p(S.anisotropyMap.channel),clearcoatMapUv:K&&p(S.clearcoatMap.channel),clearcoatNormalMapUv:Y&&p(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&p(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ae&&p(S.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&p(S.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&p(S.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&p(S.sheenRoughnessMap.channel),specularMapUv:Le&&p(S.specularMap.channel),specularColorMapUv:xe&&p(S.specularColorMap.channel),specularIntensityMapUv:Je&&p(S.specularIntensityMap.channel),transmissionMapUv:z&&p(S.transmissionMap.channel),thicknessMapUv:pe&&p(S.thicknessMap.channel),alphaMapUv:Re&&p(S.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(q||Ae),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!H.attributes.uv&&(ze||Re),fog:!!F,useFog:S.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:oe,skinning:V.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:ee,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:tt,decodeVideoTexture:ze&&S.map.isVideoTexture===!0&&mt.getTransfer(S.map.colorSpace)===Mt,decodeVideoTextureEmissive:de&&S.emissiveMap.isVideoTexture===!0&&mt.getTransfer(S.emissiveMap.colorSpace)===Mt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Et,flipSided:S.side===nn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Xe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&S.extensions.multiDraw===!0||ve)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ht.vertexUv1s=l.has(1),ht.vertexUv2s=l.has(2),ht.vertexUv3s=l.has(3),l.clear(),ht}function d(S){let _=[];if(S.shaderID?_.push(S.shaderID):(_.push(S.customVertexShaderID),_.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)_.push(C),_.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(y(_,S),b(_,S),_.push(i.outputColorSpace)),_.push(S.customProgramCacheKey),_.join()}function y(S,_){S.push(_.precision),S.push(_.outputColorSpace),S.push(_.envMapMode),S.push(_.envMapCubeUVHeight),S.push(_.mapUv),S.push(_.alphaMapUv),S.push(_.lightMapUv),S.push(_.aoMapUv),S.push(_.bumpMapUv),S.push(_.normalMapUv),S.push(_.displacementMapUv),S.push(_.emissiveMapUv),S.push(_.metalnessMapUv),S.push(_.roughnessMapUv),S.push(_.anisotropyMapUv),S.push(_.clearcoatMapUv),S.push(_.clearcoatNormalMapUv),S.push(_.clearcoatRoughnessMapUv),S.push(_.iridescenceMapUv),S.push(_.iridescenceThicknessMapUv),S.push(_.sheenColorMapUv),S.push(_.sheenRoughnessMapUv),S.push(_.specularMapUv),S.push(_.specularColorMapUv),S.push(_.specularIntensityMapUv),S.push(_.transmissionMapUv),S.push(_.thicknessMapUv),S.push(_.combine),S.push(_.fogExp2),S.push(_.sizeAttenuation),S.push(_.morphTargetsCount),S.push(_.morphAttributeCount),S.push(_.numDirLights),S.push(_.numPointLights),S.push(_.numSpotLights),S.push(_.numSpotLightMaps),S.push(_.numHemiLights),S.push(_.numRectAreaLights),S.push(_.numDirLightShadows),S.push(_.numPointLightShadows),S.push(_.numSpotLightShadows),S.push(_.numSpotLightShadowsWithMaps),S.push(_.numLightProbes),S.push(_.shadowMapType),S.push(_.toneMapping),S.push(_.numClippingPlanes),S.push(_.numClipIntersection),S.push(_.depthPacking)}function b(S,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){let _=v[S.type],C;if(_){let L=os[_];C=Cp.clone(L.uniforms)}else C=S.uniforms;return C}function A(S,_){let C;for(let L=0,V=f.length;L<V;L++){let F=f[L];if(F.cacheKey===_){C=F,++C.usedTimes;break}}return C===void 0&&(C=new d2(i,_,S,r),f.push(C)),C}function T(S){if(--S.usedTimes===0){let _=f.indexOf(S);f[_]=f[f.length-1],f.pop(),S.destroy()}}function R(S){c.remove(S)}function w(){c.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:x,acquireProgram:A,releaseProgram:T,releaseShaderCache:R,programs:f,dispose:w}}function g2(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function v2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function e0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function t0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,m,h,v,p,g){let d=i[e];return d===void 0?(d={id:u.id,object:u,geometry:m,material:h,groupOrder:v,renderOrder:u.renderOrder,z:p,group:g},i[e]=d):(d.id=u.id,d.object=u,d.geometry=m,d.material=h,d.groupOrder=v,d.renderOrder=u.renderOrder,d.z=p,d.group=g),e++,d}function a(u,m,h,v,p,g){let d=o(u,m,h,v,p,g);h.transmission>0?n.push(d):h.transparent===!0?s.push(d):t.push(d)}function c(u,m,h,v,p,g){let d=o(u,m,h,v,p,g);h.transmission>0?n.unshift(d):h.transparent===!0?s.unshift(d):t.unshift(d)}function l(u,m){t.length>1&&t.sort(u||v2),n.length>1&&n.sort(m||e0),s.length>1&&s.sort(m||e0)}function f(){for(let u=e,m=i.length;u<m;u++){let h=i[u];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:f,sort:l}}function x2(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new t0,i.set(n,[o])):s>=r.length?(o=new t0,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function y2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new W,color:new dt};break;case"SpotLight":t={position:new W,direction:new W,color:new dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new dt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new dt,groundColor:new dt};break;case"RectAreaLight":t={color:new dt,position:new W,halfWidth:new W,halfHeight:new W};break}return i[e.id]=t,t}}}function _2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var b2=0;function w2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function M2(i){let e=new y2,t=_2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new W);let s=new W,r=new pt,o=new pt;function a(l){let f=0,u=0,m=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let h=0,v=0,p=0,g=0,d=0,y=0,b=0,x=0,A=0,T=0,R=0;l.sort(w2);for(let S=0,_=l.length;S<_;S++){let C=l[S],L=C.color,V=C.intensity,F=C.distance,H=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)f+=L.r*V,u+=L.g*V,m+=L.b*V;else if(C.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(C.sh.coefficients[k],V);R++}else if(C.isDirectionalLight){let k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,B=t.get(C);B.shadowIntensity=G.intensity,B.shadowBias=G.bias,B.shadowNormalBias=G.normalBias,B.shadowRadius=G.radius,B.shadowMapSize=G.mapSize,n.directionalShadow[h]=B,n.directionalShadowMap[h]=H,n.directionalShadowMatrix[h]=C.shadow.matrix,y++}n.directional[h]=k,h++}else if(C.isSpotLight){let k=e.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(L).multiplyScalar(V),k.distance=F,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,n.spot[p]=k;let G=C.shadow;if(C.map&&(n.spotLightMap[A]=C.map,A++,G.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[p]=G.matrix,C.castShadow){let B=t.get(C);B.shadowIntensity=G.intensity,B.shadowBias=G.bias,B.shadowNormalBias=G.normalBias,B.shadowRadius=G.radius,B.shadowMapSize=G.mapSize,n.spotShadow[p]=B,n.spotShadowMap[p]=H,x++}p++}else if(C.isRectAreaLight){let k=e.get(C);k.color.copy(L).multiplyScalar(V),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=k,g++}else if(C.isPointLight){let k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){let G=C.shadow,B=t.get(C);B.shadowIntensity=G.intensity,B.shadowBias=G.bias,B.shadowNormalBias=G.normalBias,B.shadowRadius=G.radius,B.shadowMapSize=G.mapSize,B.shadowCameraNear=G.camera.near,B.shadowCameraFar=G.camera.far,n.pointShadow[v]=B,n.pointShadowMap[v]=H,n.pointShadowMatrix[v]=C.shadow.matrix,b++}n.point[v]=k,v++}else if(C.isHemisphereLight){let k=e.get(C);k.skyColor.copy(C.color).multiplyScalar(V),k.groundColor.copy(C.groundColor).multiplyScalar(V),n.hemi[d]=k,d++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ke.LTC_FLOAT_1,n.rectAreaLTC2=ke.LTC_FLOAT_2):(n.rectAreaLTC1=ke.LTC_HALF_1,n.rectAreaLTC2=ke.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=m;let w=n.hash;(w.directionalLength!==h||w.pointLength!==v||w.spotLength!==p||w.rectAreaLength!==g||w.hemiLength!==d||w.numDirectionalShadows!==y||w.numPointShadows!==b||w.numSpotShadows!==x||w.numSpotMaps!==A||w.numLightProbes!==R)&&(n.directional.length=h,n.spot.length=p,n.rectArea.length=g,n.point.length=v,n.hemi.length=d,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=x+A-T,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,w.directionalLength=h,w.pointLength=v,w.spotLength=p,w.rectAreaLength=g,w.hemiLength=d,w.numDirectionalShadows=y,w.numPointShadows=b,w.numSpotShadows=x,w.numSpotMaps=A,w.numLightProbes=R,n.version=b2++)}function c(l,f){let u=0,m=0,h=0,v=0,p=0,g=f.matrixWorldInverse;for(let d=0,y=l.length;d<y;d++){let b=l[d];if(b.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),u++}else if(b.isSpotLight){let x=n.spot[h];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),h++}else if(b.isRectAreaLight){let x=n.rectArea[v];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(b.width*.5,0,0),x.halfHeight.set(0,b.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),v++}else if(b.isPointLight){let x=n.point[m];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(g),m++}else if(b.isHemisphereLight){let x=n.hemi[p];x.direction.setFromMatrixPosition(b.matrixWorld),x.direction.transformDirection(g),p++}}}return{setup:a,setupView:c,state:n}}function n0(i){let e=new M2(i),t=[],n=[];function s(f){l.camera=f,t.length=0,n.length=0}function r(f){t.push(f)}function o(f){n.push(f)}function a(){e.setup(t)}function c(f){e.setupView(t,f)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function S2(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new n0(i),e.set(s,[a])):r>=o.length?(a=new n0(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var T2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A2=`uniform sampler2D shadow_pass;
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
}`;function E2(i,e,t){let n=new ya,s=new De,r=new De,o=new Nt,a=new jl({depthPacking:mp}),c=new Ql,l={},f=t.maxTextureSize,u={[ki]:nn,[nn]:ki,[Et]:Et},m=new lt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:T2,fragmentShader:A2}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let v=new it;v.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let p=new Fe(v,m),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ru;let d=this.type;this.render=function(T,R,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let S=i.getRenderTarget(),_=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Cs),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let V=d!==ns&&this.type===ns,F=d===ns&&this.type!==ns;for(let H=0,k=T.length;H<k;H++){let G=T[H],B=G.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let ie=B.getFrameExtents();if(s.multiply(ie),r.copy(B.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/ie.x),s.x=r.x*ie.x,B.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/ie.y),s.y=r.y*ie.y,B.mapSize.y=r.y)),B.map===null||V===!0||F===!0){let J=this.type!==ns?{minFilter:Wn,magFilter:Wn}:{};B.map!==null&&B.map.dispose(),B.map=new Pt(s.x,s.y,J),B.map.texture.name=G.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let Q=B.getViewportCount();for(let J=0;J<Q;J++){let ee=B.getViewport(J);o.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),L.viewport(o),B.updateMatrices(G,J),n=B.getFrustum(),x(R,w,B.camera,G,this.type)}B.isPointLightShadow!==!0&&this.type===ns&&y(B,w),B.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(S,_,C)};function y(T,R){let w=e.update(p);m.defines.VSM_SAMPLES!==T.blurSamples&&(m.defines.VSM_SAMPLES=T.blurSamples,h.defines.VSM_SAMPLES=T.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Pt(s.x,s.y)),m.uniforms.shadow_pass.value=T.map.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(R,null,w,m,p,null),h.uniforms.shadow_pass.value=T.mapPass.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(R,null,w,h,p,null)}function b(T,R,w,S){let _=null,C=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)_=C;else if(_=w.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let L=_.uuid,V=R.uuid,F=l[L];F===void 0&&(F={},l[L]=F);let H=F[V];H===void 0&&(H=_.clone(),F[V]=H,R.addEventListener("dispose",A)),_=H}if(_.visible=R.visible,_.wireframe=R.wireframe,S===ns?_.side=R.shadowSide!==null?R.shadowSide:R.side:_.side=R.shadowSide!==null?R.shadowSide:u[R.side],_.alphaMap=R.alphaMap,_.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,_.map=R.map,_.clipShadows=R.clipShadows,_.clippingPlanes=R.clippingPlanes,_.clipIntersection=R.clipIntersection,_.displacementMap=R.displacementMap,_.displacementScale=R.displacementScale,_.displacementBias=R.displacementBias,_.wireframeLinewidth=R.wireframeLinewidth,_.linewidth=R.linewidth,w.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let L=i.properties.get(_);L.light=w}return _}function x(T,R,w,S,_){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&_===ns)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let V=e.update(T),F=T.material;if(Array.isArray(F)){let H=V.groups;for(let k=0,G=H.length;k<G;k++){let B=H[k],ie=F[B.materialIndex];if(ie&&ie.visible){let Q=b(T,ie,S,_);T.onBeforeShadow(i,T,R,w,V,Q,B),i.renderBufferDirect(w,null,V,Q,T,B),T.onAfterShadow(i,T,R,w,V,Q,B)}}}else if(F.visible){let H=b(T,F,S,_);T.onBeforeShadow(i,T,R,w,V,H,null),i.renderBufferDirect(w,null,V,H,T,null),T.onAfterShadow(i,T,R,w,V,H,null)}}let L=T.children;for(let V=0,F=L.length;V<F;V++)x(L[V],R,w,S,_)}function A(T){T.target.removeEventListener("dispose",A);for(let w in l){let S=l[w],_=T.target.uuid;_ in S&&(S[_].dispose(),delete S[_])}}}var C2={[hc]:uc,[fc]:mc,[dc]:gc,[dr]:pc,[uc]:hc,[mc]:fc,[gc]:dc,[pc]:dr};function R2(i,e){function t(){let z=!1,pe=new Nt,Se=null,Re=new Nt(0,0,0,0);return{setMask:function(be){Se!==be&&!z&&(i.colorMask(be,be,be,be),Se=be)},setLocked:function(be){z=be},setClear:function(be,me,Xe,tt,ht){ht===!0&&(be*=tt,me*=tt,Xe*=tt),pe.set(be,me,Xe,tt),Re.equals(pe)===!1&&(i.clearColor(be,me,Xe,tt),Re.copy(pe))},reset:function(){z=!1,Se=null,Re.set(-1,0,0,0)}}}function n(){let z=!1,pe=!1,Se=null,Re=null,be=null;return{setReversed:function(me){if(pe!==me){let Xe=e.get("EXT_clip_control");me?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),pe=me;let tt=be;be=null,this.setClear(tt)}},getReversed:function(){return pe},setTest:function(me){me?j(i.DEPTH_TEST):oe(i.DEPTH_TEST)},setMask:function(me){Se!==me&&!z&&(i.depthMask(me),Se=me)},setFunc:function(me){if(pe&&(me=C2[me]),Re!==me){switch(me){case hc:i.depthFunc(i.NEVER);break;case uc:i.depthFunc(i.ALWAYS);break;case fc:i.depthFunc(i.LESS);break;case dr:i.depthFunc(i.LEQUAL);break;case dc:i.depthFunc(i.EQUAL);break;case pc:i.depthFunc(i.GEQUAL);break;case mc:i.depthFunc(i.GREATER);break;case gc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=me}},setLocked:function(me){z=me},setClear:function(me){be!==me&&(pe&&(me=1-me),i.clearDepth(me),be=me)},reset:function(){z=!1,Se=null,Re=null,be=null,pe=!1}}}function s(){let z=!1,pe=null,Se=null,Re=null,be=null,me=null,Xe=null,tt=null,ht=null;return{setTest:function(vt){z||(vt?j(i.STENCIL_TEST):oe(i.STENCIL_TEST))},setMask:function(vt){pe!==vt&&!z&&(i.stencilMask(vt),pe=vt)},setFunc:function(vt,vi,ni){(Se!==vt||Re!==vi||be!==ni)&&(i.stencilFunc(vt,vi,ni),Se=vt,Re=vi,be=ni)},setOp:function(vt,vi,ni){(me!==vt||Xe!==vi||tt!==ni)&&(i.stencilOp(vt,vi,ni),me=vt,Xe=vi,tt=ni)},setLocked:function(vt){z=vt},setClear:function(vt){ht!==vt&&(i.clearStencil(vt),ht=vt)},reset:function(){z=!1,pe=null,Se=null,Re=null,be=null,me=null,Xe=null,tt=null,ht=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,f={},u={},m=new WeakMap,h=[],v=null,p=!1,g=null,d=null,y=null,b=null,x=null,A=null,T=null,R=new dt(0,0,0),w=0,S=!1,_=null,C=null,L=null,V=null,F=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,G=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(B)[1]),k=G>=1):B.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),k=G>=2);let ie=null,Q={},J=i.getParameter(i.SCISSOR_BOX),ee=i.getParameter(i.VIEWPORT),te=new Nt().fromArray(J),N=new Nt().fromArray(ee);function ge(z,pe,Se,Re){let be=new Uint8Array(4),me=i.createTexture();i.bindTexture(z,me),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xe=0;Xe<Se;Xe++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,be):i.texImage2D(pe+Xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,be);return me}let $={};$[i.TEXTURE_2D]=ge(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(dr),Ue(!1),q(Cu),j(i.CULL_FACE),Ye(Cs);function j(z){f[z]!==!0&&(i.enable(z),f[z]=!0)}function oe(z){f[z]!==!1&&(i.disable(z),f[z]=!1)}function we(z,pe){return u[z]!==pe?(i.bindFramebuffer(z,pe),u[z]=pe,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=pe),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=pe),!0):!1}function ve(z,pe){let Se=h,Re=!1;if(z){Se=m.get(pe),Se===void 0&&(Se=[],m.set(pe,Se));let be=z.textures;if(Se.length!==be.length||Se[0]!==i.COLOR_ATTACHMENT0){for(let me=0,Xe=be.length;me<Xe;me++)Se[me]=i.COLOR_ATTACHMENT0+me;Se.length=be.length,Re=!0}}else Se[0]!==i.BACK&&(Se[0]=i.BACK,Re=!0);Re&&i.drawBuffers(Se)}function ze(z){return v!==z?(i.useProgram(z),v=z,!0):!1}let Pe={[Ks]:i.FUNC_ADD,[Gd]:i.FUNC_SUBTRACT,[Hd]:i.FUNC_REVERSE_SUBTRACT};Pe[Wd]=i.MIN,Pe[Xd]=i.MAX;let U={[qd]:i.ZERO,[Rs]:i.ONE,[Yd]:i.SRC_COLOR,[lo]:i.SRC_ALPHA,[Qd]:i.SRC_ALPHA_SATURATE,[Kd]:i.DST_COLOR,[Zd]:i.DST_ALPHA,[$d]:i.ONE_MINUS_SRC_COLOR,[Ki]:i.ONE_MINUS_SRC_ALPHA,[jd]:i.ONE_MINUS_DST_COLOR,[Jd]:i.ONE_MINUS_DST_ALPHA,[ep]:i.CONSTANT_COLOR,[tp]:i.ONE_MINUS_CONSTANT_COLOR,[np]:i.CONSTANT_ALPHA,[ip]:i.ONE_MINUS_CONSTANT_ALPHA};function Ye(z,pe,Se,Re,be,me,Xe,tt,ht,vt){if(z===Cs){p===!0&&(oe(i.BLEND),p=!1);return}if(p===!1&&(j(i.BLEND),p=!0),z!==is){if(z!==g||vt!==S){if((d!==Ks||x!==Ks)&&(i.blendEquation(i.FUNC_ADD),d=Ks,x=Ks),vt)switch(z){case fr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _r:i.blendFunc(i.ONE,i.ONE);break;case Pu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Iu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Pu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Iu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}y=null,b=null,A=null,T=null,R.set(0,0,0),w=0,g=z,S=vt}return}be=be||pe,me=me||Se,Xe=Xe||Re,(pe!==d||be!==x)&&(i.blendEquationSeparate(Pe[pe],Pe[be]),d=pe,x=be),(Se!==y||Re!==b||me!==A||Xe!==T)&&(i.blendFuncSeparate(U[Se],U[Re],U[me],U[Xe]),y=Se,b=Re,A=me,T=Xe),(tt.equals(R)===!1||ht!==w)&&(i.blendColor(tt.r,tt.g,tt.b,ht),R.copy(tt),w=ht),g=z,S=!1}function Oe(z,pe){z.side===Et?oe(i.CULL_FACE):j(i.CULL_FACE);let Se=z.side===nn;pe&&(Se=!Se),Ue(Se),z.blending===fr&&z.transparent===!1?Ye(Cs):Ye(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let Re=z.stencilWrite;a.setTest(Re),Re&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),de(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(z){_!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),_=z)}function q(z){z!==Od?(j(i.CULL_FACE),z!==C&&(z===Cu?i.cullFace(i.BACK):z===Bd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):oe(i.CULL_FACE),C=z}function Me(z){z!==L&&(k&&i.lineWidth(z),L=z)}function de(z,pe,Se){z?(j(i.POLYGON_OFFSET_FILL),(V!==pe||F!==Se)&&(i.polygonOffset(pe,Se),V=pe,F=Se)):oe(i.POLYGON_OFFSET_FILL)}function ye(z){z?j(i.SCISSOR_TEST):oe(i.SCISSOR_TEST)}function We(z){z===void 0&&(z=i.TEXTURE0+H-1),ie!==z&&(i.activeTexture(z),ie=z)}function Ae(z,pe,Se){Se===void 0&&(ie===null?Se=i.TEXTURE0+H-1:Se=ie);let Re=Q[Se];Re===void 0&&(Re={type:void 0,texture:void 0},Q[Se]=Re),(Re.type!==z||Re.texture!==pe)&&(ie!==Se&&(i.activeTexture(Se),ie=Se),i.bindTexture(z,pe||$[z]),Re.type=z,Re.texture=pe)}function D(){let z=Q[ie];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function M(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function P(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Z(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function K(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Y(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function le(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ae(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ce(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function _e(z){te.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),te.copy(z))}function Ce(z){N.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),N.copy(z))}function Le(z,pe){let Se=l.get(pe);Se===void 0&&(Se=new WeakMap,l.set(pe,Se));let Re=Se.get(z);Re===void 0&&(Re=i.getUniformBlockIndex(pe,z.name),Se.set(z,Re))}function xe(z,pe){let Re=l.get(pe).get(z);c.get(pe)!==Re&&(i.uniformBlockBinding(pe,Re,z.__bindingPointIndex),c.set(pe,Re))}function Je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},ie=null,Q={},u={},m=new WeakMap,h=[],v=null,p=!1,g=null,d=null,y=null,b=null,x=null,A=null,T=null,R=new dt(0,0,0),w=0,S=!1,_=null,C=null,L=null,V=null,F=null,te.set(0,0,i.canvas.width,i.canvas.height),N.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:oe,bindFramebuffer:we,drawBuffers:ve,useProgram:ze,setBlending:Ye,setMaterial:Oe,setFlipSided:Ue,setCullFace:q,setLineWidth:Me,setPolygonOffset:de,setScissorTest:ye,activeTexture:We,bindTexture:Ae,unbindTexture:D,compressedTexImage2D:E,compressedTexImage3D:M,texImage2D:ae,texImage3D:ce,updateUBOMapping:Le,uniformBlockBinding:xe,texStorage2D:Y,texStorage3D:le,texSubImage2D:P,texSubImage3D:Z,compressedTexSubImage2D:X,compressedTexSubImage3D:K,scissor:_e,viewport:Ce,reset:Je}}function P2(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new De,f=new WeakMap,u,m=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(D,E){return h?new OffscreenCanvas(D,E):ua("canvas")}function p(D,E,M){let P=1,Z=Ae(D);if((Z.width>M||Z.height>M)&&(P=M/Math.max(Z.width,Z.height)),P<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let X=Math.floor(P*Z.width),K=Math.floor(P*Z.height);u===void 0&&(u=v(X,K));let Y=E?v(X,K):u;return Y.width=X,Y.height=K,Y.getContext("2d").drawImage(D,0,0,X,K),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+X+"x"+K+")."),Y}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),D;return D}function g(D){return D.generateMipmaps}function d(D){i.generateMipmap(D)}function y(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(D,E,M,P,Z=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let X=E;if(E===i.RED&&(M===i.FLOAT&&(X=i.R32F),M===i.HALF_FLOAT&&(X=i.R16F),M===i.UNSIGNED_BYTE&&(X=i.R8)),E===i.RED_INTEGER&&(M===i.UNSIGNED_BYTE&&(X=i.R8UI),M===i.UNSIGNED_SHORT&&(X=i.R16UI),M===i.UNSIGNED_INT&&(X=i.R32UI),M===i.BYTE&&(X=i.R8I),M===i.SHORT&&(X=i.R16I),M===i.INT&&(X=i.R32I)),E===i.RG&&(M===i.FLOAT&&(X=i.RG32F),M===i.HALF_FLOAT&&(X=i.RG16F),M===i.UNSIGNED_BYTE&&(X=i.RG8)),E===i.RG_INTEGER&&(M===i.UNSIGNED_BYTE&&(X=i.RG8UI),M===i.UNSIGNED_SHORT&&(X=i.RG16UI),M===i.UNSIGNED_INT&&(X=i.RG32UI),M===i.BYTE&&(X=i.RG8I),M===i.SHORT&&(X=i.RG16I),M===i.INT&&(X=i.RG32I)),E===i.RGB_INTEGER&&(M===i.UNSIGNED_BYTE&&(X=i.RGB8UI),M===i.UNSIGNED_SHORT&&(X=i.RGB16UI),M===i.UNSIGNED_INT&&(X=i.RGB32UI),M===i.BYTE&&(X=i.RGB8I),M===i.SHORT&&(X=i.RGB16I),M===i.INT&&(X=i.RGB32I)),E===i.RGBA_INTEGER&&(M===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),M===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),M===i.UNSIGNED_INT&&(X=i.RGBA32UI),M===i.BYTE&&(X=i.RGBA8I),M===i.SHORT&&(X=i.RGBA16I),M===i.INT&&(X=i.RGBA32I)),E===i.RGB&&(M===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),M===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),E===i.RGBA){let K=Z?ca:mt.getTransfer(P);M===i.FLOAT&&(X=i.RGBA32F),M===i.HALF_FLOAT&&(X=i.RGBA16F),M===i.UNSIGNED_BYTE&&(X=K===Mt?i.SRGB8_ALPHA8:i.RGBA8),M===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),M===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function x(D,E){let M;return D?E===null||E===ss||E===wo?M=i.DEPTH24_STENCIL8:E===ui?M=i.DEPTH32F_STENCIL8:E===bo&&(M=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ss||E===wo?M=i.DEPTH_COMPONENT24:E===ui?M=i.DEPTH_COMPONENT32F:E===bo&&(M=i.DEPTH_COMPONENT16),M}function A(D,E){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==Wn&&D.minFilter!==Rt?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function T(D){let E=D.target;E.removeEventListener("dispose",T),w(E),E.isVideoTexture&&f.delete(E)}function R(D){let E=D.target;E.removeEventListener("dispose",R),_(E)}function w(D){let E=n.get(D);if(E.__webglInit===void 0)return;let M=D.source,P=m.get(M);if(P){let Z=P[E.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&S(D),Object.keys(P).length===0&&m.delete(M)}n.remove(D)}function S(D){let E=n.get(D);i.deleteTexture(E.__webglTexture);let M=D.source,P=m.get(M);delete P[E.__cacheKey],o.memory.textures--}function _(D){let E=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let P=0;P<6;P++){if(Array.isArray(E.__webglFramebuffer[P]))for(let Z=0;Z<E.__webglFramebuffer[P].length;Z++)i.deleteFramebuffer(E.__webglFramebuffer[P][Z]);else i.deleteFramebuffer(E.__webglFramebuffer[P]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[P])}else{if(Array.isArray(E.__webglFramebuffer))for(let P=0;P<E.__webglFramebuffer.length;P++)i.deleteFramebuffer(E.__webglFramebuffer[P]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let P=0;P<E.__webglColorRenderbuffer.length;P++)E.__webglColorRenderbuffer[P]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[P]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let M=D.textures;for(let P=0,Z=M.length;P<Z;P++){let X=n.get(M[P]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),o.memory.textures--),n.remove(M[P])}n.remove(D)}let C=0;function L(){C=0}function V(){let D=C;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),C+=1,D}function F(D){let E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function H(D,E){let M=n.get(D);if(D.isVideoTexture&&ye(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&M.__version!==D.version){let P=D.image;if(P===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(P.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(M,D,E);return}}else D.isExternalTexture&&(M.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,M.__webglTexture,i.TEXTURE0+E)}function k(D,E){let M=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&M.__version!==D.version){$(M,D,E);return}t.bindTexture(i.TEXTURE_2D_ARRAY,M.__webglTexture,i.TEXTURE0+E)}function G(D,E){let M=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&M.__version!==D.version){$(M,D,E);return}t.bindTexture(i.TEXTURE_3D,M.__webglTexture,i.TEXTURE0+E)}function B(D,E){let M=n.get(D);if(D.version>0&&M.__version!==D.version){j(M,D,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,M.__webglTexture,i.TEXTURE0+E)}let ie={[Hn]:i.REPEAT,[Zi]:i.CLAMP_TO_EDGE,[kl]:i.MIRRORED_REPEAT},Q={[Wn]:i.NEAREST,[dp]:i.NEAREST_MIPMAP_NEAREST,[Ua]:i.NEAREST_MIPMAP_LINEAR,[Rt]:i.LINEAR,[yc]:i.LINEAR_MIPMAP_NEAREST,[Wt]:i.LINEAR_MIPMAP_LINEAR},J={[xp]:i.NEVER,[Sp]:i.ALWAYS,[yp]:i.LESS,[Vu]:i.LEQUAL,[_p]:i.EQUAL,[Mp]:i.GEQUAL,[bp]:i.GREATER,[wp]:i.NOTEQUAL};function ee(D,E){if(E.type===ui&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Rt||E.magFilter===yc||E.magFilter===Ua||E.magFilter===Wt||E.minFilter===Rt||E.minFilter===yc||E.minFilter===Ua||E.minFilter===Wt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,ie[E.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,ie[E.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,ie[E.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Q[E.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Q[E.minFilter]),E.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,J[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Wn||E.minFilter!==Ua&&E.minFilter!==Wt||E.type===ui&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let M=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,M.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function te(D,E){let M=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",T));let P=E.source,Z=m.get(P);Z===void 0&&(Z={},m.set(P,Z));let X=F(E);if(X!==D.__cacheKey){Z[X]===void 0&&(Z[X]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,M=!0),Z[X].usedTimes++;let K=Z[D.__cacheKey];K!==void 0&&(Z[D.__cacheKey].usedTimes--,K.usedTimes===0&&S(E)),D.__cacheKey=X,D.__webglTexture=Z[X].texture}return M}function N(D,E,M){return Math.floor(Math.floor(D/M)/E)}function ge(D,E,M,P){let X=D.updateRanges;if(X.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,M,P,E.data);else{X.sort((ce,_e)=>ce.start-_e.start);let K=0;for(let ce=1;ce<X.length;ce++){let _e=X[K],Ce=X[ce],Le=_e.start+_e.count,xe=N(Ce.start,E.width,4),Je=N(_e.start,E.width,4);Ce.start<=Le+1&&xe===Je&&N(Ce.start+Ce.count-1,E.width,4)===xe?_e.count=Math.max(_e.count,Ce.start+Ce.count-_e.start):(++K,X[K]=Ce)}X.length=K+1;let Y=i.getParameter(i.UNPACK_ROW_LENGTH),le=i.getParameter(i.UNPACK_SKIP_PIXELS),ae=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let ce=0,_e=X.length;ce<_e;ce++){let Ce=X[ce],Le=Math.floor(Ce.start/4),xe=Math.ceil(Ce.count/4),Je=Le%E.width,z=Math.floor(Le/E.width),pe=xe,Se=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Je),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),t.texSubImage2D(i.TEXTURE_2D,0,Je,z,pe,Se,M,P,E.data)}D.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Y),i.pixelStorei(i.UNPACK_SKIP_PIXELS,le),i.pixelStorei(i.UNPACK_SKIP_ROWS,ae)}}function $(D,E,M){let P=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(P=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(P=i.TEXTURE_3D);let Z=te(D,E),X=E.source;t.bindTexture(P,D.__webglTexture,i.TEXTURE0+M);let K=n.get(X);if(X.version!==K.__version||Z===!0){t.activeTexture(i.TEXTURE0+M);let Y=mt.getPrimaries(mt.workingColorSpace),le=E.colorSpace===Bi?null:mt.getPrimaries(E.colorSpace),ae=E.colorSpace===Bi||Y===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let ce=p(E.image,!1,s.maxTextureSize);ce=We(E,ce);let _e=r.convert(E.format,E.colorSpace),Ce=r.convert(E.type),Le=b(E.internalFormat,_e,Ce,E.colorSpace,E.isVideoTexture);ee(P,E);let xe,Je=E.mipmaps,z=E.isVideoTexture!==!0,pe=K.__version===void 0||Z===!0,Se=X.dataReady,Re=A(E,ce);if(E.isDepthTexture)Le=x(E.format===Mo,E.type),pe&&(z?t.texStorage2D(i.TEXTURE_2D,1,Le,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,Le,ce.width,ce.height,0,_e,Ce,null));else if(E.isDataTexture)if(Je.length>0){z&&pe&&t.texStorage2D(i.TEXTURE_2D,Re,Le,Je[0].width,Je[0].height);for(let be=0,me=Je.length;be<me;be++)xe=Je[be],z?Se&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,xe.width,xe.height,_e,Ce,xe.data):t.texImage2D(i.TEXTURE_2D,be,Le,xe.width,xe.height,0,_e,Ce,xe.data);E.generateMipmaps=!1}else z?(pe&&t.texStorage2D(i.TEXTURE_2D,Re,Le,ce.width,ce.height),Se&&ge(E,ce,_e,Ce)):t.texImage2D(i.TEXTURE_2D,0,Le,ce.width,ce.height,0,_e,Ce,ce.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){z&&pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,Le,Je[0].width,Je[0].height,ce.depth);for(let be=0,me=Je.length;be<me;be++)if(xe=Je[be],E.format!==fn)if(_e!==null)if(z){if(Se)if(E.layerUpdates.size>0){let Xe=Zu(xe.width,xe.height,E.format,E.type);for(let tt of E.layerUpdates){let ht=xe.data.subarray(tt*Xe/xe.data.BYTES_PER_ELEMENT,(tt+1)*Xe/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,tt,xe.width,xe.height,1,_e,ht)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,xe.width,xe.height,ce.depth,_e,xe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,be,Le,xe.width,xe.height,ce.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?Se&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,xe.width,xe.height,ce.depth,_e,Ce,xe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,be,Le,xe.width,xe.height,ce.depth,0,_e,Ce,xe.data)}else{z&&pe&&t.texStorage2D(i.TEXTURE_2D,Re,Le,Je[0].width,Je[0].height);for(let be=0,me=Je.length;be<me;be++)xe=Je[be],E.format!==fn?_e!==null?z?Se&&t.compressedTexSubImage2D(i.TEXTURE_2D,be,0,0,xe.width,xe.height,_e,xe.data):t.compressedTexImage2D(i.TEXTURE_2D,be,Le,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?Se&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,xe.width,xe.height,_e,Ce,xe.data):t.texImage2D(i.TEXTURE_2D,be,Le,xe.width,xe.height,0,_e,Ce,xe.data)}else if(E.isDataArrayTexture)if(z){if(pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,Le,ce.width,ce.height,ce.depth),Se)if(E.layerUpdates.size>0){let be=Zu(ce.width,ce.height,E.format,E.type);for(let me of E.layerUpdates){let Xe=ce.data.subarray(me*be/ce.data.BYTES_PER_ELEMENT,(me+1)*be/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,me,ce.width,ce.height,1,_e,Ce,Xe)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,_e,Ce,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Le,ce.width,ce.height,ce.depth,0,_e,Ce,ce.data);else if(E.isData3DTexture)z?(pe&&t.texStorage3D(i.TEXTURE_3D,Re,Le,ce.width,ce.height,ce.depth),Se&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,_e,Ce,ce.data)):t.texImage3D(i.TEXTURE_3D,0,Le,ce.width,ce.height,ce.depth,0,_e,Ce,ce.data);else if(E.isFramebufferTexture){if(pe)if(z)t.texStorage2D(i.TEXTURE_2D,Re,Le,ce.width,ce.height);else{let be=ce.width,me=ce.height;for(let Xe=0;Xe<Re;Xe++)t.texImage2D(i.TEXTURE_2D,Xe,Le,be,me,0,_e,Ce,null),be>>=1,me>>=1}}else if(Je.length>0){if(z&&pe){let be=Ae(Je[0]);t.texStorage2D(i.TEXTURE_2D,Re,Le,be.width,be.height)}for(let be=0,me=Je.length;be<me;be++)xe=Je[be],z?Se&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,_e,Ce,xe):t.texImage2D(i.TEXTURE_2D,be,Le,_e,Ce,xe);E.generateMipmaps=!1}else if(z){if(pe){let be=Ae(ce);t.texStorage2D(i.TEXTURE_2D,Re,Le,be.width,be.height)}Se&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e,Ce,ce)}else t.texImage2D(i.TEXTURE_2D,0,Le,_e,Ce,ce);g(E)&&d(P),K.__version=X.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function j(D,E,M){if(E.image.length!==6)return;let P=te(D,E),Z=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+M);let X=n.get(Z);if(Z.version!==X.__version||P===!0){t.activeTexture(i.TEXTURE0+M);let K=mt.getPrimaries(mt.workingColorSpace),Y=E.colorSpace===Bi?null:mt.getPrimaries(E.colorSpace),le=E.colorSpace===Bi||K===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let ae=E.isCompressedTexture||E.image[0].isCompressedTexture,ce=E.image[0]&&E.image[0].isDataTexture,_e=[];for(let me=0;me<6;me++)!ae&&!ce?_e[me]=p(E.image[me],!0,s.maxCubemapSize):_e[me]=ce?E.image[me].image:E.image[me],_e[me]=We(E,_e[me]);let Ce=_e[0],Le=r.convert(E.format,E.colorSpace),xe=r.convert(E.type),Je=b(E.internalFormat,Le,xe,E.colorSpace),z=E.isVideoTexture!==!0,pe=X.__version===void 0||P===!0,Se=Z.dataReady,Re=A(E,Ce);ee(i.TEXTURE_CUBE_MAP,E);let be;if(ae){z&&pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,Je,Ce.width,Ce.height);for(let me=0;me<6;me++){be=_e[me].mipmaps;for(let Xe=0;Xe<be.length;Xe++){let tt=be[Xe];E.format!==fn?Le!==null?z?Se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe,0,0,tt.width,tt.height,Le,tt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe,Je,tt.width,tt.height,0,tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe,0,0,tt.width,tt.height,Le,xe,tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe,Je,tt.width,tt.height,0,Le,xe,tt.data)}}}else{if(be=E.mipmaps,z&&pe){be.length>0&&Re++;let me=Ae(_e[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,Je,me.width,me.height)}for(let me=0;me<6;me++)if(ce){z?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,_e[me].width,_e[me].height,Le,xe,_e[me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,Je,_e[me].width,_e[me].height,0,Le,xe,_e[me].data);for(let Xe=0;Xe<be.length;Xe++){let ht=be[Xe].image[me].image;z?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe+1,0,0,ht.width,ht.height,Le,xe,ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe+1,Je,ht.width,ht.height,0,Le,xe,ht.data)}}else{z?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Le,xe,_e[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,Je,Le,xe,_e[me]);for(let Xe=0;Xe<be.length;Xe++){let tt=be[Xe];z?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe+1,0,0,Le,xe,tt.image[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe+1,Je,Le,xe,tt.image[me])}}}g(E)&&d(i.TEXTURE_CUBE_MAP),X.__version=Z.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function oe(D,E,M,P,Z,X){let K=r.convert(M.format,M.colorSpace),Y=r.convert(M.type),le=b(M.internalFormat,K,Y,M.colorSpace),ae=n.get(E),ce=n.get(M);if(ce.__renderTarget=E,!ae.__hasExternalTextures){let _e=Math.max(1,E.width>>X),Ce=Math.max(1,E.height>>X);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?t.texImage3D(Z,X,le,_e,Ce,E.depth,0,K,Y,null):t.texImage2D(Z,X,le,_e,Ce,0,K,Y,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),de(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,P,Z,ce.__webglTexture,0,Me(E)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,P,Z,ce.__webglTexture,X),t.bindFramebuffer(i.FRAMEBUFFER,null)}function we(D,E,M){if(i.bindRenderbuffer(i.RENDERBUFFER,D),E.depthBuffer){let P=E.depthTexture,Z=P&&P.isDepthTexture?P.type:null,X=x(E.stencilBuffer,Z),K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=Me(E);de(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Y,X,E.width,E.height):M?i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,X,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,X,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,D)}else{let P=E.textures;for(let Z=0;Z<P.length;Z++){let X=P[Z],K=r.convert(X.format,X.colorSpace),Y=r.convert(X.type),le=b(X.internalFormat,K,Y,X.colorSpace),ae=Me(E);M&&de(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,le,E.width,E.height):de(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,le,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,le,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ve(D,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let P=n.get(E.depthTexture);P.__renderTarget=E,(!P.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),H(E.depthTexture,0);let Z=P.__webglTexture,X=Me(E);if(E.depthTexture.format===co)de(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0);else if(E.depthTexture.format===Mo)de(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function ze(D){let E=n.get(D),M=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){let P=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),P){let Z=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,P.removeEventListener("dispose",Z)};P.addEventListener("dispose",Z),E.__depthDisposeCallback=Z}E.__boundDepthTexture=P}if(D.depthTexture&&!E.__autoAllocateDepthBuffer){if(M)throw new Error("target.depthTexture not supported in Cube render targets");let P=D.texture.mipmaps;P&&P.length>0?ve(E.__webglFramebuffer[0],D):ve(E.__webglFramebuffer,D)}else if(M){E.__webglDepthbuffer=[];for(let P=0;P<6;P++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[P]),E.__webglDepthbuffer[P]===void 0)E.__webglDepthbuffer[P]=i.createRenderbuffer(),we(E.__webglDepthbuffer[P],D,!1);else{let Z=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=E.__webglDepthbuffer[P];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,X)}}else{let P=D.texture.mipmaps;if(P&&P.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),we(E.__webglDepthbuffer,D,!1);else{let Z=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,X)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pe(D,E,M){let P=n.get(D);E!==void 0&&oe(P.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),M!==void 0&&ze(D)}function U(D){let E=D.texture,M=n.get(D),P=n.get(E);D.addEventListener("dispose",R);let Z=D.textures,X=D.isWebGLCubeRenderTarget===!0,K=Z.length>1;if(K||(P.__webglTexture===void 0&&(P.__webglTexture=i.createTexture()),P.__version=E.version,o.memory.textures++),X){M.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(E.mipmaps&&E.mipmaps.length>0){M.__webglFramebuffer[Y]=[];for(let le=0;le<E.mipmaps.length;le++)M.__webglFramebuffer[Y][le]=i.createFramebuffer()}else M.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){M.__webglFramebuffer=[];for(let Y=0;Y<E.mipmaps.length;Y++)M.__webglFramebuffer[Y]=i.createFramebuffer()}else M.__webglFramebuffer=i.createFramebuffer();if(K)for(let Y=0,le=Z.length;Y<le;Y++){let ae=n.get(Z[Y]);ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&de(D)===!1){M.__webglMultisampledFramebuffer=i.createFramebuffer(),M.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,M.__webglMultisampledFramebuffer);for(let Y=0;Y<Z.length;Y++){let le=Z[Y];M.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,M.__webglColorRenderbuffer[Y]);let ae=r.convert(le.format,le.colorSpace),ce=r.convert(le.type),_e=b(le.internalFormat,ae,ce,le.colorSpace,D.isXRRenderTarget===!0),Ce=Me(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce,_e,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,M.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(M.__webglDepthRenderbuffer=i.createRenderbuffer(),we(M.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture),ee(i.TEXTURE_CUBE_MAP,E);for(let Y=0;Y<6;Y++)if(E.mipmaps&&E.mipmaps.length>0)for(let le=0;le<E.mipmaps.length;le++)oe(M.__webglFramebuffer[Y][le],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,le);else oe(M.__webglFramebuffer[Y],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);g(E)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(K){for(let Y=0,le=Z.length;Y<le;Y++){let ae=Z[Y],ce=n.get(ae),_e=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(_e=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(_e,ce.__webglTexture),ee(_e,ae),oe(M.__webglFramebuffer,D,ae,i.COLOR_ATTACHMENT0+Y,_e,0),g(ae)&&d(_e)}t.unbindTexture()}else{let Y=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Y=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Y,P.__webglTexture),ee(Y,E),E.mipmaps&&E.mipmaps.length>0)for(let le=0;le<E.mipmaps.length;le++)oe(M.__webglFramebuffer[le],D,E,i.COLOR_ATTACHMENT0,Y,le);else oe(M.__webglFramebuffer,D,E,i.COLOR_ATTACHMENT0,Y,0);g(E)&&d(Y),t.unbindTexture()}D.depthBuffer&&ze(D)}function Ye(D){let E=D.textures;for(let M=0,P=E.length;M<P;M++){let Z=E[M];if(g(Z)){let X=y(D),K=n.get(Z).__webglTexture;t.bindTexture(X,K),d(X),t.unbindTexture()}}}let Oe=[],Ue=[];function q(D){if(D.samples>0){if(de(D)===!1){let E=D.textures,M=D.width,P=D.height,Z=i.COLOR_BUFFER_BIT,X=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=n.get(D),Y=E.length>1;if(Y)for(let ae=0;ae<E.length;ae++)t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,K.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,K.__webglMultisampledFramebuffer);let le=D.texture.mipmaps;le&&le.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,K.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,K.__webglFramebuffer);for(let ae=0;ae<E.length;ae++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,K.__webglColorRenderbuffer[ae]);let ce=n.get(E[ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ce,0)}i.blitFramebuffer(0,0,M,P,0,0,M,P,Z,i.NEAREST),c===!0&&(Oe.length=0,Ue.length=0,Oe.push(i.COLOR_ATTACHMENT0+ae),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Oe.push(X),Ue.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ue)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Oe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let ae=0;ae<E.length;ae++){t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,K.__webglColorRenderbuffer[ae]);let ce=n.get(E[ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,K.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,ce,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,K.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){let E=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Me(D){return Math.min(s.maxSamples,D.samples)}function de(D){let E=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ye(D){let E=o.render.frame;f.get(D)!==E&&(f.set(D,E),D.update())}function We(D,E){let M=D.colorSpace,P=D.format,Z=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||M!==Ss&&M!==Bi&&(mt.getTransfer(M)===Mt?(P!==fn||Z!==wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",M)),E}function Ae(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=L,this.setTexture2D=H,this.setTexture2DArray=k,this.setTexture3D=G,this.setTextureCube=B,this.rebindTextures=Pe,this.setupRenderTarget=U,this.updateRenderTargetMipmap=Ye,this.updateMultisampleRenderTarget=q,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=de}function I2(i,e){function t(n,s=Bi){let r,o=mt.getTransfer(s);if(n===wi)return i.UNSIGNED_BYTE;if(n===bc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Uu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nu)return i.BYTE;if(n===Fu)return i.SHORT;if(n===bo)return i.UNSIGNED_SHORT;if(n===_c)return i.INT;if(n===ss)return i.UNSIGNED_INT;if(n===ui)return i.FLOAT;if(n===Fn)return i.HALF_FLOAT;if(n===ku)return i.ALPHA;if(n===Ou)return i.RGB;if(n===fn)return i.RGBA;if(n===co)return i.DEPTH_COMPONENT;if(n===Mo)return i.DEPTH_STENCIL;if(n===So)return i.RED;if(n===Mc)return i.RED_INTEGER;if(n===Bu)return i.RG;if(n===Sc)return i.RG_INTEGER;if(n===Tc)return i.RGBA_INTEGER;if(n===za||n===ka||n===Oa||n===Ba)if(o===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ac||n===Ec||n===Cc||n===Rc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ac)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Cc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pc||n===Ic||n===Lc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pc||n===Ic)return o===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Lc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Dc||n===Nc||n===Fc||n===Uc||n===zc||n===kc||n===Oc||n===Bc||n===Vc||n===Gc||n===Hc||n===Wc||n===Xc||n===qc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Dc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Nc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Uc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Gc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Hc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yc||n===$c||n===Zc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Yc)return o===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jc||n===Kc||n===jc||n===Qc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Jc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===wo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var L2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,D2=`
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

}`,cf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ba(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new lt({vertexShader:L2,fragmentShader:D2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Fe(new kt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hf=class extends Ts{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,f=null,u=null,m=null,h=null,v=null,p=typeof XRWebGLBinding<"u",g=new cf,d={},y=t.getContextAttributes(),b=null,x=null,A=[],T=[],R=new De,w=null,S=new Qt;S.viewport=new Nt;let _=new Qt;_.viewport=new Nt;let C=[S,_],L=new cc,V=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let j=A[$];return j===void 0&&(j=new vo,A[$]=j),j.getTargetRaySpace()},this.getControllerGrip=function($){let j=A[$];return j===void 0&&(j=new vo,A[$]=j),j.getGripSpace()},this.getHand=function($){let j=A[$];return j===void 0&&(j=new vo,A[$]=j),j.getHandSpace()};function H($){let j=T.indexOf($.inputSource);if(j===-1)return;let oe=A[j];oe!==void 0&&(oe.update($.inputSource,$.frame,l||o),oe.dispatchEvent({type:$.type,data:$.inputSource}))}function k(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",G);for(let $=0;$<A.length;$++){let j=T[$];j!==null&&(T[$]=null,A[$].disconnect(j))}V=null,F=null,g.reset();for(let $ in d)delete d[$];e.setRenderTarget(b),h=null,m=null,u=null,s=null,x=null,ge.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return m!==null?m:h},this.getBinding=function(){return u===null&&p&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",k),s.addEventListener("inputsourceschange",G),y.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(R),p&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,we=null,ve=null;y.depth&&(ve=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=y.stencil?Mo:co,we=y.stencil?wo:ss);let ze={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};u=this.getBinding(),m=u.createProjectionLayer(ze),s.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),x=new Pt(m.textureWidth,m.textureHeight,{format:fn,type:wi,depthTexture:new pr(m.textureWidth,m.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{let oe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),x=new Pt(h.framebufferWidth,h.framebufferHeight,{format:fn,type:wi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ge.setContext(s),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G($){for(let j=0;j<$.removed.length;j++){let oe=$.removed[j],we=T.indexOf(oe);we>=0&&(T[we]=null,A[we].disconnect(oe))}for(let j=0;j<$.added.length;j++){let oe=$.added[j],we=T.indexOf(oe);if(we===-1){for(let ze=0;ze<A.length;ze++)if(ze>=T.length){T.push(oe),we=ze;break}else if(T[ze]===null){T[ze]=oe,we=ze;break}if(we===-1)break}let ve=A[we];ve&&ve.connect(oe)}}let B=new W,ie=new W;function Q($,j,oe){B.setFromMatrixPosition(j.matrixWorld),ie.setFromMatrixPosition(oe.matrixWorld);let we=B.distanceTo(ie),ve=j.projectionMatrix.elements,ze=oe.projectionMatrix.elements,Pe=ve[14]/(ve[10]-1),U=ve[14]/(ve[10]+1),Ye=(ve[9]+1)/ve[5],Oe=(ve[9]-1)/ve[5],Ue=(ve[8]-1)/ve[0],q=(ze[8]+1)/ze[0],Me=Pe*Ue,de=Pe*q,ye=we/(-Ue+q),We=ye*-Ue;if(j.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(We),$.translateZ(ye),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),ve[10]===-1)$.projectionMatrix.copy(j.projectionMatrix),$.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let Ae=Pe+ye,D=U+ye,E=Me-We,M=de+(we-We),P=Ye*U/D*Ae,Z=Oe*U/D*Ae;$.projectionMatrix.makePerspective(E,M,P,Z,Ae,D),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function J($,j){j===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(j.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let j=$.near,oe=$.far;g.texture!==null&&(g.depthNear>0&&(j=g.depthNear),g.depthFar>0&&(oe=g.depthFar)),L.near=_.near=S.near=j,L.far=_.far=S.far=oe,(V!==L.near||F!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),V=L.near,F=L.far),L.layers.mask=$.layers.mask|6,S.layers.mask=L.layers.mask&3,_.layers.mask=L.layers.mask&5;let we=$.parent,ve=L.cameras;J(L,we);for(let ze=0;ze<ve.length;ze++)J(ve[ze],we);ve.length===2?Q(L,S,_):L.projectionMatrix.copy(S.projectionMatrix),ee($,L,we)};function ee($,j,oe){oe===null?$.matrix.copy(j.matrixWorld):($.matrix.copy(oe.matrixWorld),$.matrix.invert(),$.matrix.multiply(j.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(j.projectionMatrix),$.projectionMatrixInverse.copy(j.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ho*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(m===null&&h===null))return c},this.setFoveation=function($){c=$,m!==null&&(m.fixedFoveation=$),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function($){return d[$]};let te=null;function N($,j){if(f=j.getViewerPose(l||o),v=j,f!==null){let oe=f.views;h!==null&&(e.setRenderTargetFramebuffer(x,h.framebuffer),e.setRenderTarget(x));let we=!1;oe.length!==L.cameras.length&&(L.cameras.length=0,we=!0);for(let U=0;U<oe.length;U++){let Ye=oe[U],Oe=null;if(h!==null)Oe=h.getViewport(Ye);else{let q=u.getViewSubImage(m,Ye);Oe=q.viewport,U===0&&(e.setRenderTargetTextures(x,q.colorTexture,q.depthStencilTexture),e.setRenderTarget(x))}let Ue=C[U];Ue===void 0&&(Ue=new Qt,Ue.layers.enable(U),Ue.viewport=new Nt,C[U]=Ue),Ue.matrix.fromArray(Ye.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(Ye.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),U===0&&(L.matrix.copy(Ue.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),we===!0&&L.cameras.push(Ue)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&p){u=n.getBinding();let U=u.getDepthInformation(oe[0]);U&&U.isValid&&U.texture&&g.init(U,s.renderState)}if(ve&&ve.includes("camera-access")&&p){e.state.unbindTexture(),u=n.getBinding();for(let U=0;U<oe.length;U++){let Ye=oe[U].camera;if(Ye){let Oe=d[Ye];Oe||(Oe=new ba,d[Ye]=Oe);let Ue=u.getCameraImage(Ye);Oe.sourceTexture=Ue}}}}for(let oe=0;oe<A.length;oe++){let we=T[oe],ve=A[oe];we!==null&&ve!==void 0&&ve.update(we,j,l||o)}te&&te($,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),v=null}let ge=new i0;ge.setAnimationLoop(N),this.setAnimationLoop=function($){te=$},this.dispose=function(){}}},Tr=new un,N2=new pt;function F2(i,e){function t(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,Xu(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,y,b,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),u(g,d)):d.isMeshPhongMaterial?(r(g,d),f(g,d)):d.isMeshStandardMaterial?(r(g,d),m(g,d),d.isMeshPhysicalMaterial&&h(g,d,x)):d.isMeshMatcapMaterial?(r(g,d),v(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),p(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?c(g,d,y,b):d.isSpriteMaterial?l(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,t(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===nn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,t(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===nn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,t(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,t(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let y=e.get(d),b=y.envMap,x=y.envMapRotation;b&&(g.envMap.value=b,Tr.copy(x),Tr.x*=-1,Tr.y*=-1,Tr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Tr.y*=-1,Tr.z*=-1),g.envMapRotation.value.setFromMatrix4(N2.makeRotationFromEuler(Tr)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function c(g,d,y,b){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*y,g.scale.value=b*.5,d.map&&(g.map.value=d.map,t(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function l(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function f(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function u(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function m(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function h(g,d,y){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===nn&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,d){d.matcap&&(g.matcap.value=d.matcap)}function p(g,d){let y=e.get(d).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function U2(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,b){let x=b.program;n.uniformBlockBinding(y,x)}function l(y,b){let x=s[y.id];x===void 0&&(v(y),x=f(y),s[y.id]=x,y.addEventListener("dispose",g));let A=b.program;n.updateUBOMapping(y,A);let T=e.render.frame;r[y.id]!==T&&(m(y),r[y.id]=T)}function f(y){let b=u();y.__bindingPointIndex=b;let x=i.createBuffer(),A=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,A,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,x),x}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(y){let b=s[y.id],x=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let T=0,R=x.length;T<R;T++){let w=Array.isArray(x[T])?x[T]:[x[T]];for(let S=0,_=w.length;S<_;S++){let C=w[S];if(h(C,T,S,A)===!0){let L=C.__offset,V=Array.isArray(C.value)?C.value:[C.value],F=0;for(let H=0;H<V.length;H++){let k=V[H],G=p(k);typeof k=="number"||typeof k=="boolean"?(C.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,L+F,C.__data)):k.isMatrix3?(C.__data[0]=k.elements[0],C.__data[1]=k.elements[1],C.__data[2]=k.elements[2],C.__data[3]=0,C.__data[4]=k.elements[3],C.__data[5]=k.elements[4],C.__data[6]=k.elements[5],C.__data[7]=0,C.__data[8]=k.elements[6],C.__data[9]=k.elements[7],C.__data[10]=k.elements[8],C.__data[11]=0):(k.toArray(C.__data,F),F+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,b,x,A){let T=y.value,R=b+"_"+x;if(A[R]===void 0)return typeof T=="number"||typeof T=="boolean"?A[R]=T:A[R]=T.clone(),!0;{let w=A[R];if(typeof T=="number"||typeof T=="boolean"){if(w!==T)return A[R]=T,!0}else if(w.equals(T)===!1)return w.copy(T),!0}return!1}function v(y){let b=y.uniforms,x=0,A=16;for(let R=0,w=b.length;R<w;R++){let S=Array.isArray(b[R])?b[R]:[b[R]];for(let _=0,C=S.length;_<C;_++){let L=S[_],V=Array.isArray(L.value)?L.value:[L.value];for(let F=0,H=V.length;F<H;F++){let k=V[F],G=p(k),B=x%A,ie=B%G.boundary,Q=B+ie;x+=ie,Q!==0&&A-Q<G.storage&&(x+=A-Q),L.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=x,x+=G.storage}}}let T=x%A;return T>0&&(x+=A-T),y.__size=x,y.__cache={},this}function p(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function g(y){let b=y.target;b.removeEventListener("dispose",g);let x=o.indexOf(b.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function d(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var sh=class{constructor(e={}){let{canvas:t=Tp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;let v=new Uint32Array(4),p=new Int32Array(4),g=null,d=null,y=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,A=!1;this._outputColorSpace=ai;let T=0,R=0,w=null,S=-1,_=null,C=new Nt,L=new Nt,V=null,F=new dt(0),H=0,k=t.width,G=t.height,B=1,ie=null,Q=null,J=new Nt(0,0,k,G),ee=new Nt(0,0,k,G),te=!1,N=new ya,ge=!1,$=!1,j=new pt,oe=new W,we=new Nt,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ze=!1;function Pe(){return w===null?B:1}let U=n;function Ye(I,ne){return t.getContext(I,ne)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",be,!1),U===null){let ne="webgl2";if(U=Ye(ne,I),U===null)throw Ye(ne)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Oe,Ue,q,Me,de,ye,We,Ae,D,E,M,P,Z,X,K,Y,le,ae,ce,_e,Ce,Le,xe,Je;function z(){Oe=new ey(U),Oe.init(),Le=new I2(U,Oe),Ue=new Yx(U,Oe,e,Le),q=new R2(U,Oe),Ue.reversedDepthBuffer&&m&&q.buffers.depth.setReversed(!0),Me=new iy(U),de=new g2,ye=new P2(U,Oe,q,de,Ue,Le,Me),We=new Zx(x),Ae=new Qx(x),D=new c1(U),xe=new Xx(U,D),E=new ty(U,D,Me,xe),M=new ry(U,E,D,Me),ce=new sy(U,Ue,ye),Y=new $x(de),P=new m2(x,We,Ae,Oe,Ue,xe,Y),Z=new F2(x,de),X=new x2,K=new S2(Oe),ae=new Wx(x,We,Ae,q,M,h,c),le=new E2(x,M,Ue),Je=new U2(U,Me,Ue,q),_e=new qx(U,Oe,Me),Ce=new ny(U,Oe,Me),Me.programs=P.programs,x.capabilities=Ue,x.extensions=Oe,x.properties=de,x.renderLists=X,x.shadowMap=le,x.state=q,x.info=Me}z();let pe=new hf(x,U);this.xr=pe,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let I=Oe.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Oe.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(I){I!==void 0&&(B=I,this.setSize(k,G,!1))},this.getSize=function(I){return I.set(k,G)},this.setSize=function(I,ne,he=!0){if(pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=I,G=ne,t.width=Math.floor(I*B),t.height=Math.floor(ne*B),he===!0&&(t.style.width=I+"px",t.style.height=ne+"px"),this.setViewport(0,0,I,ne)},this.getDrawingBufferSize=function(I){return I.set(k*B,G*B).floor()},this.setDrawingBufferSize=function(I,ne,he){k=I,G=ne,B=he,t.width=Math.floor(I*he),t.height=Math.floor(ne*he),this.setViewport(0,0,I,ne)},this.getCurrentViewport=function(I){return I.copy(C)},this.getViewport=function(I){return I.copy(J)},this.setViewport=function(I,ne,he,ue){I.isVector4?J.set(I.x,I.y,I.z,I.w):J.set(I,ne,he,ue),q.viewport(C.copy(J).multiplyScalar(B).round())},this.getScissor=function(I){return I.copy(ee)},this.setScissor=function(I,ne,he,ue){I.isVector4?ee.set(I.x,I.y,I.z,I.w):ee.set(I,ne,he,ue),q.scissor(L.copy(ee).multiplyScalar(B).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(I){q.setScissorTest(te=I)},this.setOpaqueSort=function(I){ie=I},this.setTransparentSort=function(I){Q=I},this.getClearColor=function(I){return I.copy(ae.getClearColor())},this.setClearColor=function(){ae.setClearColor(...arguments)},this.getClearAlpha=function(){return ae.getClearAlpha()},this.setClearAlpha=function(){ae.setClearAlpha(...arguments)},this.clear=function(I=!0,ne=!0,he=!0){let ue=0;if(I){let se=!1;if(w!==null){let Ee=w.texture.format;se=Ee===Tc||Ee===Sc||Ee===Mc}if(se){let Ee=w.texture.type,Ve=Ee===wi||Ee===ss||Ee===bo||Ee===wo||Ee===bc||Ee===wc,Ze=ae.getClearColor(),qe=ae.getClearAlpha(),Qe=Ze.r,nt=Ze.g,Ke=Ze.b;Ve?(v[0]=Qe,v[1]=nt,v[2]=Ke,v[3]=qe,U.clearBufferuiv(U.COLOR,0,v)):(p[0]=Qe,p[1]=nt,p[2]=Ke,p[3]=qe,U.clearBufferiv(U.COLOR,0,p))}else ue|=U.COLOR_BUFFER_BIT}ne&&(ue|=U.DEPTH_BUFFER_BIT),he&&(ue|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",be,!1),ae.dispose(),X.dispose(),K.dispose(),de.dispose(),We.dispose(),Ae.dispose(),M.dispose(),xe.dispose(),Je.dispose(),P.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",ni),pe.removeEventListener("sessionend",hl),vs.stop()};function Se(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let I=Me.autoReset,ne=le.enabled,he=le.autoUpdate,ue=le.needsUpdate,se=le.type;z(),Me.autoReset=I,le.enabled=ne,le.autoUpdate=he,le.needsUpdate=ue,le.type=se}function be(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function me(I){let ne=I.target;ne.removeEventListener("dispose",me),Xe(ne)}function Xe(I){tt(I),de.remove(I)}function tt(I){let ne=de.get(I).programs;ne!==void 0&&(ne.forEach(function(he){P.releaseProgram(he)}),I.isShaderMaterial&&P.releaseShaderCache(I))}this.renderBufferDirect=function(I,ne,he,ue,se,Ee){ne===null&&(ne=ve);let Ve=se.isMesh&&se.matrixWorld.determinant()<0,Ze=zm(I,ne,he,ue,se);q.setMaterial(ue,Ve);let qe=he.index,Qe=1;if(ue.wireframe===!0){if(qe=E.getWireframeAttribute(he),qe===void 0)return;Qe=2}let nt=he.drawRange,Ke=he.attributes.position,ft=nt.start*Qe,Tt=(nt.start+nt.count)*Qe;Ee!==null&&(ft=Math.max(ft,Ee.start*Qe),Tt=Math.min(Tt,(Ee.start+Ee.count)*Qe)),qe!==null?(ft=Math.max(ft,0),Tt=Math.min(Tt,qe.count)):Ke!=null&&(ft=Math.max(ft,0),Tt=Math.min(Tt,Ke.count));let Yt=Tt-ft;if(Yt<0||Yt===1/0)return;xe.setup(se,ue,Ze,he,qe);let Lt,At=_e;if(qe!==null&&(Lt=D.get(qe),At=Ce,At.setIndex(Lt)),se.isMesh)ue.wireframe===!0?(q.setLineWidth(ue.wireframeLinewidth*Pe()),At.setMode(U.LINES)):At.setMode(U.TRIANGLES);else if(se.isLine){let je=ue.linewidth;je===void 0&&(je=1),q.setLineWidth(je*Pe()),se.isLineSegments?At.setMode(U.LINES):se.isLineLoop?At.setMode(U.LINE_LOOP):At.setMode(U.LINE_STRIP)}else se.isPoints?At.setMode(U.POINTS):se.isSprite&&At.setMode(U.TRIANGLES);if(se.isBatchedMesh)if(se._multiDrawInstances!==null)uo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),At.renderMultiDrawInstances(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount,se._multiDrawInstances);else if(Oe.get("WEBGL_multi_draw"))At.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{let je=se._multiDrawStarts,Vt=se._multiDrawCounts,xt=se._multiDrawCount,ii=qe?D.get(qe).bytesPerElement:1,qr=de.get(ue).currentProgram.getUniforms();for(let si=0;si<xt;si++)qr.setValue(U,"_gl_DrawID",si),At.render(je[si]/ii,Vt[si])}else if(se.isInstancedMesh)At.renderInstances(ft,Yt,se.count);else if(he.isInstancedBufferGeometry){let je=he._maxInstanceCount!==void 0?he._maxInstanceCount:1/0,Vt=Math.min(he.instanceCount,je);At.renderInstances(ft,Yt,Vt)}else At.render(ft,Yt)};function ht(I,ne,he){I.transparent===!0&&I.side===Et&&I.forceSinglePass===!1?(I.side=nn,I.needsUpdate=!0,fl(I,ne,he),I.side=ki,I.needsUpdate=!0,fl(I,ne,he),I.side=Et):fl(I,ne,he)}this.compile=function(I,ne,he=null){he===null&&(he=I),d=K.get(he),d.init(ne),b.push(d),he.traverseVisible(function(se){se.isLight&&se.layers.test(ne.layers)&&(d.pushLight(se),se.castShadow&&d.pushShadow(se))}),I!==he&&I.traverseVisible(function(se){se.isLight&&se.layers.test(ne.layers)&&(d.pushLight(se),se.castShadow&&d.pushShadow(se))}),d.setupLights();let ue=new Set;return I.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;let Ee=se.material;if(Ee)if(Array.isArray(Ee))for(let Ve=0;Ve<Ee.length;Ve++){let Ze=Ee[Ve];ht(Ze,he,se),ue.add(Ze)}else ht(Ee,he,se),ue.add(Ee)}),d=b.pop(),ue},this.compileAsync=function(I,ne,he=null){let ue=this.compile(I,ne,he);return new Promise(se=>{function Ee(){if(ue.forEach(function(Ve){de.get(Ve).currentProgram.isReady()&&ue.delete(Ve)}),ue.size===0){se(I);return}setTimeout(Ee,10)}Oe.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let vt=null;function vi(I){vt&&vt(I)}function ni(){vs.stop()}function hl(){vs.start()}let vs=new i0;vs.setAnimationLoop(vi),typeof self<"u"&&vs.setContext(self),this.setAnimationLoop=function(I){vt=I,pe.setAnimationLoop(I),I===null?vs.stop():vs.start()},pe.addEventListener("sessionstart",ni),pe.addEventListener("sessionend",hl),this.render=function(I,ne){if(ne!==void 0&&ne.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ne.parent===null&&ne.matrixWorldAutoUpdate===!0&&ne.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(ne),ne=pe.getCamera()),I.isScene===!0&&I.onBeforeRender(x,I,ne,w),d=K.get(I,b.length),d.init(ne),b.push(d),j.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),N.setFromProjectionMatrix(j,zi,ne.reversedDepth),$=this.localClippingEnabled,ge=Y.init(this.clippingPlanes,$),g=X.get(I,y.length),g.init(),y.push(g),pe.enabled===!0&&pe.isPresenting===!0){let Ee=x.xr.getDepthSensingMesh();Ee!==null&&Xh(Ee,ne,-1/0,x.sortObjects)}Xh(I,ne,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(ie,Q),ze=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,ze&&ae.addToRenderList(g,I),this.info.render.frame++,ge===!0&&Y.beginShadows();let he=d.state.shadowsArray;le.render(he,I,ne),ge===!0&&Y.endShadows(),this.info.autoReset===!0&&this.info.reset();let ue=g.opaque,se=g.transmissive;if(d.setupLights(),ne.isArrayCamera){let Ee=ne.cameras;if(se.length>0)for(let Ve=0,Ze=Ee.length;Ve<Ze;Ve++){let qe=Ee[Ve];ad(ue,se,I,qe)}ze&&ae.render(I);for(let Ve=0,Ze=Ee.length;Ve<Ze;Ve++){let qe=Ee[Ve];od(g,I,qe,qe.viewport)}}else se.length>0&&ad(ue,se,I,ne),ze&&ae.render(I),od(g,I,ne);w!==null&&R===0&&(ye.updateMultisampleRenderTarget(w),ye.updateRenderTargetMipmap(w)),I.isScene===!0&&I.onAfterRender(x,I,ne),xe.resetDefaultState(),S=-1,_=null,b.pop(),b.length>0?(d=b[b.length-1],ge===!0&&Y.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Xh(I,ne,he,ue){if(I.visible===!1)return;if(I.layers.test(ne.layers)){if(I.isGroup)he=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(ne);else if(I.isLight)d.pushLight(I),I.castShadow&&d.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||N.intersectsSprite(I)){ue&&we.setFromMatrixPosition(I.matrixWorld).applyMatrix4(j);let Ve=M.update(I),Ze=I.material;Ze.visible&&g.push(I,Ve,Ze,he,we.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||N.intersectsObject(I))){let Ve=M.update(I),Ze=I.material;if(ue&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),we.copy(I.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),we.copy(Ve.boundingSphere.center)),we.applyMatrix4(I.matrixWorld).applyMatrix4(j)),Array.isArray(Ze)){let qe=Ve.groups;for(let Qe=0,nt=qe.length;Qe<nt;Qe++){let Ke=qe[Qe],ft=Ze[Ke.materialIndex];ft&&ft.visible&&g.push(I,Ve,ft,he,we.z,Ke)}}else Ze.visible&&g.push(I,Ve,Ze,he,we.z,null)}}let Ee=I.children;for(let Ve=0,Ze=Ee.length;Ve<Ze;Ve++)Xh(Ee[Ve],ne,he,ue)}function od(I,ne,he,ue){let se=I.opaque,Ee=I.transmissive,Ve=I.transparent;d.setupLightsView(he),ge===!0&&Y.setGlobalState(x.clippingPlanes,he),ue&&q.viewport(C.copy(ue)),se.length>0&&ul(se,ne,he),Ee.length>0&&ul(Ee,ne,he),Ve.length>0&&ul(Ve,ne,he),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function ad(I,ne,he,ue){if((he.isScene===!0?he.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[ue.id]===void 0&&(d.state.transmissionRenderTarget[ue.id]=new Pt(1,1,{generateMipmaps:!0,type:Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float")?Fn:wi,minFilter:Wt,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));let Ee=d.state.transmissionRenderTarget[ue.id],Ve=ue.viewport||C;Ee.setSize(Ve.z*x.transmissionResolutionScale,Ve.w*x.transmissionResolutionScale);let Ze=x.getRenderTarget(),qe=x.getActiveCubeFace(),Qe=x.getActiveMipmapLevel();x.setRenderTarget(Ee),x.getClearColor(F),H=x.getClearAlpha(),H<1&&x.setClearColor(16777215,.5),x.clear(),ze&&ae.render(he);let nt=x.toneMapping;x.toneMapping=Oi;let Ke=ue.viewport;if(ue.viewport!==void 0&&(ue.viewport=void 0),d.setupLightsView(ue),ge===!0&&Y.setGlobalState(x.clippingPlanes,ue),ul(I,he,ue),ye.updateMultisampleRenderTarget(Ee),ye.updateRenderTargetMipmap(Ee),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let ft=!1;for(let Tt=0,Yt=ne.length;Tt<Yt;Tt++){let Lt=ne[Tt],At=Lt.object,je=Lt.geometry,Vt=Lt.material,xt=Lt.group;if(Vt.side===Et&&At.layers.test(ue.layers)){let ii=Vt.side;Vt.side=nn,Vt.needsUpdate=!0,ld(At,he,ue,je,Vt,xt),Vt.side=ii,Vt.needsUpdate=!0,ft=!0}}ft===!0&&(ye.updateMultisampleRenderTarget(Ee),ye.updateRenderTargetMipmap(Ee))}x.setRenderTarget(Ze,qe,Qe),x.setClearColor(F,H),Ke!==void 0&&(ue.viewport=Ke),x.toneMapping=nt}function ul(I,ne,he){let ue=ne.isScene===!0?ne.overrideMaterial:null;for(let se=0,Ee=I.length;se<Ee;se++){let Ve=I[se],Ze=Ve.object,qe=Ve.geometry,Qe=Ve.group,nt=Ve.material;nt.allowOverride===!0&&ue!==null&&(nt=ue),Ze.layers.test(he.layers)&&ld(Ze,ne,he,qe,nt,Qe)}}function ld(I,ne,he,ue,se,Ee){I.onBeforeRender(x,ne,he,ue,se,Ee),I.modelViewMatrix.multiplyMatrices(he.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),se.onBeforeRender(x,ne,he,ue,I,Ee),se.transparent===!0&&se.side===Et&&se.forceSinglePass===!1?(se.side=nn,se.needsUpdate=!0,x.renderBufferDirect(he,ne,ue,se,I,Ee),se.side=ki,se.needsUpdate=!0,x.renderBufferDirect(he,ne,ue,se,I,Ee),se.side=Et):x.renderBufferDirect(he,ne,ue,se,I,Ee),I.onAfterRender(x,ne,he,ue,se,Ee)}function fl(I,ne,he){ne.isScene!==!0&&(ne=ve);let ue=de.get(I),se=d.state.lights,Ee=d.state.shadowsArray,Ve=se.state.version,Ze=P.getParameters(I,se.state,Ee,ne,he),qe=P.getProgramCacheKey(Ze),Qe=ue.programs;ue.environment=I.isMeshStandardMaterial?ne.environment:null,ue.fog=ne.fog,ue.envMap=(I.isMeshStandardMaterial?Ae:We).get(I.envMap||ue.environment),ue.envMapRotation=ue.environment!==null&&I.envMap===null?ne.environmentRotation:I.envMapRotation,Qe===void 0&&(I.addEventListener("dispose",me),Qe=new Map,ue.programs=Qe);let nt=Qe.get(qe);if(nt!==void 0){if(ue.currentProgram===nt&&ue.lightsStateVersion===Ve)return hd(I,Ze),nt}else Ze.uniforms=P.getUniforms(I),I.onBeforeCompile(Ze,x),nt=P.acquireProgram(Ze,qe),Qe.set(qe,nt),ue.uniforms=Ze.uniforms;let Ke=ue.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ke.clippingPlanes=Y.uniform),hd(I,Ze),ue.needsLights=Om(I),ue.lightsStateVersion=Ve,ue.needsLights&&(Ke.ambientLightColor.value=se.state.ambient,Ke.lightProbe.value=se.state.probe,Ke.directionalLights.value=se.state.directional,Ke.directionalLightShadows.value=se.state.directionalShadow,Ke.spotLights.value=se.state.spot,Ke.spotLightShadows.value=se.state.spotShadow,Ke.rectAreaLights.value=se.state.rectArea,Ke.ltc_1.value=se.state.rectAreaLTC1,Ke.ltc_2.value=se.state.rectAreaLTC2,Ke.pointLights.value=se.state.point,Ke.pointLightShadows.value=se.state.pointShadow,Ke.hemisphereLights.value=se.state.hemi,Ke.directionalShadowMap.value=se.state.directionalShadowMap,Ke.directionalShadowMatrix.value=se.state.directionalShadowMatrix,Ke.spotShadowMap.value=se.state.spotShadowMap,Ke.spotLightMatrix.value=se.state.spotLightMatrix,Ke.spotLightMap.value=se.state.spotLightMap,Ke.pointShadowMap.value=se.state.pointShadowMap,Ke.pointShadowMatrix.value=se.state.pointShadowMatrix),ue.currentProgram=nt,ue.uniformsList=null,nt}function cd(I){if(I.uniformsList===null){let ne=I.currentProgram.getUniforms();I.uniformsList=Eo.seqWithValue(ne.seq,I.uniforms)}return I.uniformsList}function hd(I,ne){let he=de.get(I);he.outputColorSpace=ne.outputColorSpace,he.batching=ne.batching,he.batchingColor=ne.batchingColor,he.instancing=ne.instancing,he.instancingColor=ne.instancingColor,he.instancingMorph=ne.instancingMorph,he.skinning=ne.skinning,he.morphTargets=ne.morphTargets,he.morphNormals=ne.morphNormals,he.morphColors=ne.morphColors,he.morphTargetsCount=ne.morphTargetsCount,he.numClippingPlanes=ne.numClippingPlanes,he.numIntersection=ne.numClipIntersection,he.vertexAlphas=ne.vertexAlphas,he.vertexTangents=ne.vertexTangents,he.toneMapping=ne.toneMapping}function zm(I,ne,he,ue,se){ne.isScene!==!0&&(ne=ve),ye.resetTextureUnits();let Ee=ne.fog,Ve=ue.isMeshStandardMaterial?ne.environment:null,Ze=w===null?x.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Ss,qe=(ue.isMeshStandardMaterial?Ae:We).get(ue.envMap||Ve),Qe=ue.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,nt=!!he.attributes.tangent&&(!!ue.normalMap||ue.anisotropy>0),Ke=!!he.morphAttributes.position,ft=!!he.morphAttributes.normal,Tt=!!he.morphAttributes.color,Yt=Oi;ue.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Yt=x.toneMapping);let Lt=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,At=Lt!==void 0?Lt.length:0,je=de.get(ue),Vt=d.state.lights;if(ge===!0&&($===!0||I!==_)){let Ln=I===_&&ue.id===S;Y.setState(ue,I,Ln)}let xt=!1;ue.version===je.__version?(je.needsLights&&je.lightsStateVersion!==Vt.state.version||je.outputColorSpace!==Ze||se.isBatchedMesh&&je.batching===!1||!se.isBatchedMesh&&je.batching===!0||se.isBatchedMesh&&je.batchingColor===!0&&se.colorTexture===null||se.isBatchedMesh&&je.batchingColor===!1&&se.colorTexture!==null||se.isInstancedMesh&&je.instancing===!1||!se.isInstancedMesh&&je.instancing===!0||se.isSkinnedMesh&&je.skinning===!1||!se.isSkinnedMesh&&je.skinning===!0||se.isInstancedMesh&&je.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&je.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&je.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&je.instancingMorph===!1&&se.morphTexture!==null||je.envMap!==qe||ue.fog===!0&&je.fog!==Ee||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==Y.numPlanes||je.numIntersection!==Y.numIntersection)||je.vertexAlphas!==Qe||je.vertexTangents!==nt||je.morphTargets!==Ke||je.morphNormals!==ft||je.morphColors!==Tt||je.toneMapping!==Yt||je.morphTargetsCount!==At)&&(xt=!0):(xt=!0,je.__version=ue.version);let ii=je.currentProgram;xt===!0&&(ii=fl(ue,ne,se));let qr=!1,si=!1,Jo=!1,Gt=ii.getUniforms(),xi=je.uniforms;if(q.useProgram(ii.program)&&(qr=!0,si=!0,Jo=!0),ue.id!==S&&(S=ue.id,si=!0),qr||_!==I){q.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Gt.setValue(U,"projectionMatrix",I.projectionMatrix),Gt.setValue(U,"viewMatrix",I.matrixWorldInverse);let Gn=Gt.map.cameraPosition;Gn!==void 0&&Gn.setValue(U,oe.setFromMatrixPosition(I.matrixWorld)),Ue.logarithmicDepthBuffer&&Gt.setValue(U,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&Gt.setValue(U,"isOrthographic",I.isOrthographicCamera===!0),_!==I&&(_=I,si=!0,Jo=!0)}if(se.isSkinnedMesh){Gt.setOptional(U,se,"bindMatrix"),Gt.setOptional(U,se,"bindMatrixInverse");let Ln=se.skeleton;Ln&&(Ln.boneTexture===null&&Ln.computeBoneTexture(),Gt.setValue(U,"boneTexture",Ln.boneTexture,ye))}se.isBatchedMesh&&(Gt.setOptional(U,se,"batchingTexture"),Gt.setValue(U,"batchingTexture",se._matricesTexture,ye),Gt.setOptional(U,se,"batchingIdTexture"),Gt.setValue(U,"batchingIdTexture",se._indirectTexture,ye),Gt.setOptional(U,se,"batchingColorTexture"),se._colorsTexture!==null&&Gt.setValue(U,"batchingColorTexture",se._colorsTexture,ye));let yi=he.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&ce.update(se,he,ii),(si||je.receiveShadow!==se.receiveShadow)&&(je.receiveShadow=se.receiveShadow,Gt.setValue(U,"receiveShadow",se.receiveShadow)),ue.isMeshGouraudMaterial&&ue.envMap!==null&&(xi.envMap.value=qe,xi.flipEnvMap.value=qe.isCubeTexture&&qe.isRenderTargetTexture===!1?-1:1),ue.isMeshStandardMaterial&&ue.envMap===null&&ne.environment!==null&&(xi.envMapIntensity.value=ne.environmentIntensity),si&&(Gt.setValue(U,"toneMappingExposure",x.toneMappingExposure),je.needsLights&&km(xi,Jo),Ee&&ue.fog===!0&&Z.refreshFogUniforms(xi,Ee),Z.refreshMaterialUniforms(xi,ue,B,G,d.state.transmissionRenderTarget[I.id]),Eo.upload(U,cd(je),xi,ye)),ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&(Eo.upload(U,cd(je),xi,ye),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&Gt.setValue(U,"center",se.center),Gt.setValue(U,"modelViewMatrix",se.modelViewMatrix),Gt.setValue(U,"normalMatrix",se.normalMatrix),Gt.setValue(U,"modelMatrix",se.matrixWorld),ue.isShaderMaterial||ue.isRawShaderMaterial){let Ln=ue.uniformsGroups;for(let Gn=0,qh=Ln.length;Gn<qh;Gn++){let or=Ln[Gn];Je.update(or,ii),Je.bind(or,ii)}}return ii}function km(I,ne){I.ambientLightColor.needsUpdate=ne,I.lightProbe.needsUpdate=ne,I.directionalLights.needsUpdate=ne,I.directionalLightShadows.needsUpdate=ne,I.pointLights.needsUpdate=ne,I.pointLightShadows.needsUpdate=ne,I.spotLights.needsUpdate=ne,I.spotLightShadows.needsUpdate=ne,I.rectAreaLights.needsUpdate=ne,I.hemisphereLights.needsUpdate=ne}function Om(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(I,ne,he){let ue=de.get(I);ue.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,ue.__autoAllocateDepthBuffer===!1&&(ue.__useRenderToTexture=!1),de.get(I.texture).__webglTexture=ne,de.get(I.depthTexture).__webglTexture=ue.__autoAllocateDepthBuffer?void 0:he,ue.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,ne){let he=de.get(I);he.__webglFramebuffer=ne,he.__useDefaultFramebuffer=ne===void 0};let Bm=U.createFramebuffer();this.setRenderTarget=function(I,ne=0,he=0){w=I,T=ne,R=he;let ue=!0,se=null,Ee=!1,Ve=!1;if(I){let qe=de.get(I);if(qe.__useDefaultFramebuffer!==void 0)q.bindFramebuffer(U.FRAMEBUFFER,null),ue=!1;else if(qe.__webglFramebuffer===void 0)ye.setupRenderTarget(I);else if(qe.__hasExternalTextures)ye.rebindTextures(I,de.get(I.texture).__webglTexture,de.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Ke=I.depthTexture;if(qe.__boundDepthTexture!==Ke){if(Ke!==null&&de.has(Ke)&&(I.width!==Ke.image.width||I.height!==Ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ye.setupDepthRenderbuffer(I)}}let Qe=I.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(Ve=!0);let nt=de.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(nt[ne])?se=nt[ne][he]:se=nt[ne],Ee=!0):I.samples>0&&ye.useMultisampledRTT(I)===!1?se=de.get(I).__webglMultisampledFramebuffer:Array.isArray(nt)?se=nt[he]:se=nt,C.copy(I.viewport),L.copy(I.scissor),V=I.scissorTest}else C.copy(J).multiplyScalar(B).floor(),L.copy(ee).multiplyScalar(B).floor(),V=te;if(he!==0&&(se=Bm),q.bindFramebuffer(U.FRAMEBUFFER,se)&&ue&&q.drawBuffers(I,se),q.viewport(C),q.scissor(L),q.setScissorTest(V),Ee){let qe=de.get(I.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+ne,qe.__webglTexture,he)}else if(Ve){let qe=ne;for(let Qe=0;Qe<I.textures.length;Qe++){let nt=de.get(I.textures[Qe]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Qe,nt.__webglTexture,he,qe)}}else if(I!==null&&he!==0){let qe=de.get(I.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,qe.__webglTexture,he)}S=-1},this.readRenderTargetPixels=function(I,ne,he,ue,se,Ee,Ve,Ze=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=de.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ve!==void 0&&(qe=qe[Ve]),qe){q.bindFramebuffer(U.FRAMEBUFFER,qe);try{let Qe=I.textures[Ze],nt=Qe.format,Ke=Qe.type;if(!Ue.textureFormatReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ue.textureTypeReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ne>=0&&ne<=I.width-ue&&he>=0&&he<=I.height-se&&(I.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ze),U.readPixels(ne,he,ue,se,Le.convert(nt),Le.convert(Ke),Ee))}finally{let Qe=w!==null?de.get(w).__webglFramebuffer:null;q.bindFramebuffer(U.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(I,ne,he,ue,se,Ee,Ve,Ze=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=de.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ve!==void 0&&(qe=qe[Ve]),qe)if(ne>=0&&ne<=I.width-ue&&he>=0&&he<=I.height-se){q.bindFramebuffer(U.FRAMEBUFFER,qe);let Qe=I.textures[Ze],nt=Qe.format,Ke=Qe.type;if(!Ue.textureFormatReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ue.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ft=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ft),U.bufferData(U.PIXEL_PACK_BUFFER,Ee.byteLength,U.STREAM_READ),I.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ze),U.readPixels(ne,he,ue,se,Le.convert(nt),Le.convert(Ke),0);let Tt=w!==null?de.get(w).__webglFramebuffer:null;q.bindFramebuffer(U.FRAMEBUFFER,Tt);let Yt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Ap(U,Yt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ft),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Ee),U.deleteBuffer(ft),U.deleteSync(Yt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,ne=null,he=0){let ue=Math.pow(2,-he),se=Math.floor(I.image.width*ue),Ee=Math.floor(I.image.height*ue),Ve=ne!==null?ne.x:0,Ze=ne!==null?ne.y:0;ye.setTexture2D(I,0),U.copyTexSubImage2D(U.TEXTURE_2D,he,0,0,Ve,Ze,se,Ee),q.unbindTexture()};let Vm=U.createFramebuffer(),Gm=U.createFramebuffer();this.copyTextureToTexture=function(I,ne,he=null,ue=null,se=0,Ee=null){Ee===null&&(se!==0?(uo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ee=se,se=0):Ee=0);let Ve,Ze,qe,Qe,nt,Ke,ft,Tt,Yt,Lt=I.isCompressedTexture?I.mipmaps[Ee]:I.image;if(he!==null)Ve=he.max.x-he.min.x,Ze=he.max.y-he.min.y,qe=he.isBox3?he.max.z-he.min.z:1,Qe=he.min.x,nt=he.min.y,Ke=he.isBox3?he.min.z:0;else{let yi=Math.pow(2,-se);Ve=Math.floor(Lt.width*yi),Ze=Math.floor(Lt.height*yi),I.isDataArrayTexture?qe=Lt.depth:I.isData3DTexture?qe=Math.floor(Lt.depth*yi):qe=1,Qe=0,nt=0,Ke=0}ue!==null?(ft=ue.x,Tt=ue.y,Yt=ue.z):(ft=0,Tt=0,Yt=0);let At=Le.convert(ne.format),je=Le.convert(ne.type),Vt;ne.isData3DTexture?(ye.setTexture3D(ne,0),Vt=U.TEXTURE_3D):ne.isDataArrayTexture||ne.isCompressedArrayTexture?(ye.setTexture2DArray(ne,0),Vt=U.TEXTURE_2D_ARRAY):(ye.setTexture2D(ne,0),Vt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,ne.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ne.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,ne.unpackAlignment);let xt=U.getParameter(U.UNPACK_ROW_LENGTH),ii=U.getParameter(U.UNPACK_IMAGE_HEIGHT),qr=U.getParameter(U.UNPACK_SKIP_PIXELS),si=U.getParameter(U.UNPACK_SKIP_ROWS),Jo=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Lt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Lt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Qe),U.pixelStorei(U.UNPACK_SKIP_ROWS,nt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ke);let Gt=I.isDataArrayTexture||I.isData3DTexture,xi=ne.isDataArrayTexture||ne.isData3DTexture;if(I.isDepthTexture){let yi=de.get(I),Ln=de.get(ne),Gn=de.get(yi.__renderTarget),qh=de.get(Ln.__renderTarget);q.bindFramebuffer(U.READ_FRAMEBUFFER,Gn.__webglFramebuffer),q.bindFramebuffer(U.DRAW_FRAMEBUFFER,qh.__webglFramebuffer);for(let or=0;or<qe;or++)Gt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,de.get(I).__webglTexture,se,Ke+or),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,de.get(ne).__webglTexture,Ee,Yt+or)),U.blitFramebuffer(Qe,nt,Ve,Ze,ft,Tt,Ve,Ze,U.DEPTH_BUFFER_BIT,U.NEAREST);q.bindFramebuffer(U.READ_FRAMEBUFFER,null),q.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(se!==0||I.isRenderTargetTexture||de.has(I)){let yi=de.get(I),Ln=de.get(ne);q.bindFramebuffer(U.READ_FRAMEBUFFER,Vm),q.bindFramebuffer(U.DRAW_FRAMEBUFFER,Gm);for(let Gn=0;Gn<qe;Gn++)Gt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,yi.__webglTexture,se,Ke+Gn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,yi.__webglTexture,se),xi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ln.__webglTexture,Ee,Yt+Gn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ln.__webglTexture,Ee),se!==0?U.blitFramebuffer(Qe,nt,Ve,Ze,ft,Tt,Ve,Ze,U.COLOR_BUFFER_BIT,U.NEAREST):xi?U.copyTexSubImage3D(Vt,Ee,ft,Tt,Yt+Gn,Qe,nt,Ve,Ze):U.copyTexSubImage2D(Vt,Ee,ft,Tt,Qe,nt,Ve,Ze);q.bindFramebuffer(U.READ_FRAMEBUFFER,null),q.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else xi?I.isDataTexture||I.isData3DTexture?U.texSubImage3D(Vt,Ee,ft,Tt,Yt,Ve,Ze,qe,At,je,Lt.data):ne.isCompressedArrayTexture?U.compressedTexSubImage3D(Vt,Ee,ft,Tt,Yt,Ve,Ze,qe,At,Lt.data):U.texSubImage3D(Vt,Ee,ft,Tt,Yt,Ve,Ze,qe,At,je,Lt):I.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Ee,ft,Tt,Ve,Ze,At,je,Lt.data):I.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Ee,ft,Tt,Lt.width,Lt.height,At,Lt.data):U.texSubImage2D(U.TEXTURE_2D,Ee,ft,Tt,Ve,Ze,At,je,Lt);U.pixelStorei(U.UNPACK_ROW_LENGTH,xt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ii),U.pixelStorei(U.UNPACK_SKIP_PIXELS,qr),U.pixelStorei(U.UNPACK_SKIP_ROWS,si),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Jo),Ee===0&&ne.generateMipmaps&&U.generateMipmap(Vt),q.unbindTexture()},this.initRenderTarget=function(I){de.get(I).__webglFramebuffer===void 0&&ye.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?ye.setTextureCube(I,0):I.isData3DTexture?ye.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?ye.setTexture2DArray(I,0):ye.setTexture2D(I,0),q.unbindTexture()},this.resetState=function(){T=0,R=0,w=null,q.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var ff=-2.05,fi=i=>()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};function z2(i){let t=new Uint8Array(262144);for(let s=0;s<4;s++){let r=new Float32Array(65536);for(let o=8,a=1;o<=256;o*=2,a*=.55){let c=Float32Array.from({length:o*o},()=>i()-.5);for(let l=0;l<256;l++)for(let f=0;f<256;f++){let u=f*o/256,m=l*o/256,h=u|0,v=m|0,p=u-h,g=m-v;p=p*p*(3-2*p),g=g*g*(3-2*g);let d=(y,b)=>c[b%o*o+y%o];r[l*256+f]+=a*((1-g)*((1-p)*d(h,v)+p*d(h+1,v))+g*((1-p)*d(h,v+1)+p*d(h+1,v+1)))}}for(let o=0;o<r.length;o++)t[4*o+s]=Math.max(0,Math.min(255,128+r[o]*170))}let n=new bi(t,256,256);return n.wrapS=n.wrapT=Hn,n.generateMipmaps=!0,n.minFilter=Wt,n.magFilter=Rt,n.needsUpdate=!0,n}function k2(i){let t=new po(Uint8Array.from({length:32768},()=>i()*256),32,32,32);return t.format=So,t.type=wi,t.minFilter=t.magFilter=Rt,t.wrapS=t.wrapT=t.wrapR=Hn,t.unpackAlignment=1,t.needsUpdate=!0,t}var Po=14,Ro=3.2,Ps=(i,e,t)=>new W(i,e,t),Te={uTime:{value:0},uMir:{value:0},uSun:{value:Ps(.2,1,.1).normalize()},uSunAir:{value:Ps(.2,1,.1).normalize()},uSunCol:{value:Ps(3,2.85,2.5)},uSkyCol:{value:Ps(.8,.95,1.05)},uKd:{value:Ps(.27,.405,.98)},uC:{value:Ps(.31,.437,1)},uScat:{value:Ps(.0066,.0064,.0056)},tCau:{value:null},tMask:{value:null},tNoise:{value:z2(fi(7))},tVol:{value:k2(fi(12))},uMaskC:{value:new De(0,-3.5)},uOcc:{value:Array.from({length:10},()=>new Nt(0,50,0,.1))},uIce:{value:0},uSnow:{value:0},uPass:{value:1},uPads:{value:1},uPadAge:{value:0},uPadLight:{value:1},uWeed:{value:1},uWeedAge:{value:0},uFloat:{value:0},uLitter:{value:.2},uTree:{value:Ps(.035,.07,.022)},uLeaves:{value:1},uCloud:{value:0},uNight:{value:0},uRain:{value:0},uSnowfall:{value:0},uWind:{value:.2},uWave:{value:1},uDrift:{value:0},uNest:{value:Ps(0,0,0)},uPx:{value:.0014},uBloom:{value:0},uCamY:{value:-1.1},uRip:{value:Array.from({length:8},()=>new Nt(0,0,-99,0))}},St=`
uniform float uTime,uMir,uIce,uSnow,uPass,uPads,uPadAge,uPadLight,uWeed,uWeedAge,uFloat,uLitter,uLeaves,uCloud,uNight,uRain,uSnowfall,uWind,uDrift;
uniform vec3 uTree,uNest;
uniform vec3 uSun,uSunAir,uSunCol,uSkyCol,uKd,uC,uScat;
uniform sampler2D tCau,tMask,tNoise;
uniform highp sampler3D tVol;
uniform vec2 uMaskC;
uniform vec4 uOcc[10];
const float MASK=${Po.toFixed(1)},CAU=${Ro.toFixed(1)},PI=3.14159265;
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
`,l0=`
vec3 dry(vec3 p,vec3 N,vec3 V,vec3 alb,float gl,float sil,vec3 tr,float ao){
  float nl=dot(N,uSunAir),nv=max(dot(N,V),0.);
  vec3 up=uSkyCol*1.45,dn=(uSkyCol*.42+uSunCol*.05)*vec3(.40,.42,.28),E=mix(dn,up,smoothstep(-1.,1.,N.y))*ao;
  vec3 c=alb*(uSunCol*max(nl,0.)*.9+E)+tr*(uSunCol*max(-nl,0.)*.8+up*.4*ao);
  float fr=.04+.96*pow(1.-nv,5.),pw=mix(14.,220.,gl);vec3 H=normalize(uSunAir+V),R=reflect(-V,N);
  c+=uSunCol*pow(max(dot(N,H),0.),pw)*(pw+8.)/25.*fr*gl;
  vec3 env=mix(dn*.8,uSkyCol*mix(1.5,.9,R.y),smoothstep(-.08,.25,R.y));c+=env*fr*gl*.7;
  return mix(c,env*mix(vec3(1.),alb*2.,.6),sil*.6);
}`,df=[];{let i=fi(41);for(let[e,t,n]of[[2,1,.009],[3,-1,.011],[4,3,.013],[6,1,.017],[7,-4,.018],[9,3,.021],[8,8,.017],[12,-2,.02],[11,7,.018],[15,4,.017],[14,-9,.015],[18,3,.013],[-5,9,.012],[4,13,.012],[-3,-7,.008]]){let s=2*Math.PI*Math.hypot(e,t)/Ro;df.push({kx:2*Math.PI*e/Ro,ky:2*Math.PI*t/Ro,a:n/s,w:Math.sqrt(9.81*s+73e-6*s**3),p:i()*6.28})}}var c0=(i,e,t)=>Te.uWave.value*df.reduce((n,s)=>n+s.a*Math.sin(s.kx*i+s.ky*e-s.w*t+s.p),0),Mi=`
uniform float uWave;
vec3 wave(vec2 p,float t){ // height, slope x, slope z
  vec3 r=vec3(0.);float a;
  ${df.map(i=>`a=dot(p,vec2(${i.kx.toFixed(5)},${i.ky.toFixed(5)}))-${i.w.toFixed(5)}*t+${i.p.toFixed(4)};r+=vec3(${i.a.toFixed(6)}*sin(a),vec2(${(i.a*i.kx).toFixed(6)},${(i.a*i.ky).toFixed(6)})*cos(a));`).join(`
  `)}
  return r*uWave;
}`,oh=class{constructor(e=512,t=220){this.rt=new Pt(e,e,{type:Fn,format:fn,depthBuffer:!1,generateMipmaps:!0,minFilter:Wt,magFilter:Rt,wrapS:Hn,wrapT:Hn}),Te.tCau.value=this.rt.texture;let n=new kt(1.24,1.24,t,t);this.scene=new Sn,this.cam=new Tn(-.5,.5,.5,-.5,-1,1);let s=new Fe(n,new lt({uniforms:{uTime:Te.uTime,uSun:Te.uSun,uWave:Te.uWave},depthTest:!1,depthWrite:!1,blending:is,blendSrc:Rs,blendDst:Rs,vertexShader:`uniform float uTime;uniform vec3 uSun;varying vec2 a,b;${Mi}
        void main(){vec2 q=position.xy*${Ro.toFixed(1)};vec3 w=wave(q,uTime);
        vec2 off=w.yz*.25*1.25*1.9;a=q;b=q+off;gl_Position=vec4(b/${Ro.toFixed(1)}*2.,0.,1.);}`,fragmentShader:"varying vec2 a,b;void main(){float A=length(cross(vec3(dFdx(a),0.),vec3(dFdy(a),0.))),B=length(cross(vec3(dFdx(b),0.),vec3(dFdy(b),0.)));gl_FragColor=vec4(vec3(min(A/max(B,1e-9),9.)),1.);}"}));s.frustumCulled=!1,this.scene.add(s)}render(e){e.setRenderTarget(this.rt),e.setClearColor(0,1),e.clear(),e.render(this.scene,this.cam),e.setRenderTarget(null)}},on=(i,e,t=1)=>{let n=Te.uRip.value;n.unshift(n.pop()),n[0].set(i,e,Te.uTime.value,t)};var Ga=43.98,mf=-69.62,yn=Math.PI/180,{sin:dn,cos:En,PI:f0,max:Yn,min:lh,abs:mM,exp:h0,pow:O2}=Math,di=Un.smoothstep,gf=Un.lerp,Ha=Un.clamp,B2=15*6e4,V2=(i,e)=>{for(let t=1;t<i.length;t++)if(e<=i[t][0]){let[n,s]=i[t-1],[r,o]=i[t],a=(e-n)/(r-n);return Array.isArray(s)?s.map((c,l)=>gf(c,o[l],a)):gf(s,o,a)}return i.at(-1)[1]},G2={pads:[[0,0],[118,0],[135,.34],[150,.66],[170,1],[235,1],[262,.8],[285,.5],[305,.12],[320,0],[366,0]],padAge:[[0,-1],[140,-1],[156,-.4],[172,0],[235,.1],[270,.7],[292,1],[366,1]],weed:[[0,.2],[100,.14],[140,.46],[170,.9],[190,1],[250,1],[285,.7],[315,.34],[340,.24],[366,.2]],weedAge:[[0,1],[95,.8],[115,0],[245,0],[292,.9],[320,1],[366,1]],floating:[[0,0],[262,0],[275,.4],[288,1],[305,.8],[325,.15],[340,0],[366,0]],litter:[[0,.8],[100,.6],[180,.2],[262,.2],[290,.8],[310,1],[366,.8]],tree:[[0,[.06,.05,.044]],[122,[.065,.055,.042]],[136,[.095,.13,.035]],[160,[.04,.08,.024]],[255,[.045,.075,.022]],[276,[.24,.13,.022]],[288,[.33,.105,.018]],[305,[.14,.075,.03]],[318,[.06,.05,.044]],[366,[.06,.05,.044]]],leaves:[[0,.25],[122,.3],[145,.85],[160,1],[280,1],[300,.6],[318,.25],[366,.25]],murk:[[0,.88],[80,.95],[105,1.08],[150,1.02],[190,1],[260,.97],[320,.9],[366,.88]],growth:[[0,1.8],[150,1.9],[166,.8],[184,1],[244,1.45],[285,1.7],[366,1.8]]},Rr={spring:{name:"Spring",doy:144,water:16,air:15},summer:{name:"Summer",doy:184,water:24,air:24},autumn:{name:"Autumn",doy:285,water:13,air:11},openwinter:{name:"Winter without ice",doy:350,water:3,air:0},winter:{name:"Winter with ice",doy:24,water:2,air:-6,ice:.28,snow:.55}},Is={cloud:.06,rain:0,snow:0,wind:.2,fog:0,storm:0},as={sun:{name:"Sun",...Is},partly:{name:"Sun and clouds",...Is,cloud:.5,wind:.35},clouds:{name:"Clouds",...Is,cloud:1,wind:.3},rain:{name:"Rain",...Is,cloud:1,rain:.6,wind:.42},storm:{name:"Thunderstorm",...Is,cloud:1,rain:1,wind:.95,storm:1,warm:!0},wind:{name:"Wind",...Is,cloud:.3,wind:1},fog:{name:"Fog",...Is,cloud:.9,fog:1,wind:.04},snow:{name:"Snow",...Is,cloud:1,snow:.8,wind:.3,cold:!0}},H2=new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric"});function Ls(i=Date.now()){let e={};for(let{type:n,value:s}of H2.formatToParts(i))e[n]=+s;let t=Date.UTC(e.year,e.month-1,e.day,e.hour,e.minute,e.second);return{...e,h:e.hour+e.minute/60+e.second/3600,doy:Math.round((Date.UTC(e.year,e.month-1,e.day)-Date.UTC(e.year,0,1))/864e5)+1,offset:Math.round((t-i)/36e5*4)/4}}var vf=(i,e,t)=>{let n=Date.UTC(i,0,e)+t*36e5+162e5;return n-4.5*36e5-Ls(n).offset*36e5};function W2(i){let e=i/864e5-10957.5,t=23.439*yn,n=(18.697374558+24.06570982441908*e)*15*yn,s=(357.528+.9856003*e)*yn,r=(280.46+.9856474*e)*yn+(1.915*dn(s)+.02*dn(2*s))*yn,o=(134.963+13.064993*e)*yn,a=(93.272+13.22935*e)*yn,c=(218.316+13.176396*e)*yn+6.289*yn*dn(o),l=5.128*yn*dn(a),f=(u,m)=>{let h=Math.asin(dn(m)*En(t)+En(m)*dn(t)*dn(u)),v=Math.atan2(dn(u)*En(t)-Math.tan(m)*dn(t),En(u)),p=n+mf*yn-v;return{alt:Math.asin(dn(Ga*yn)*dn(h)+En(Ga*yn)*En(h)*En(p)),az:Math.atan2(dn(p),En(p)*dn(Ga*yn)-Math.tan(h)*En(Ga*yn))}};return{sun:f(r,0),moon:{...f(c,l),lit:(1-En(c-r)*En(l))/2},lst:n+mf*yn}}function hh(i,e,t){let n=Yn(1,i.slice(0,7).reduce((c,l)=>c+l.t,0)/7+2),s=t||0,r=0,o=0,a=0;for(let{t:c,snowfall:l=0,rain:f=0,doy:u}of i){let m=En((u-172)/365*2*f0),h=c+3+2*m;if(s>0){let v=l/100;o+=v*.1,r=o>0?Yn(r*.93+v,o/.45):0;let p=lh(o,Yn(0,c)*.003+(c>1?f*3e-4:0));if(o>0&&(r*=1-p/o),o-=p,o<.001&&(o=r=0),c<-.5){let d=Yn(0,o-.083*s);if(d>0){let y=lh(d,.03);s+=y,o-=y*.3,r=Yn(0,r-y)}s+=-(c+.5)*86400*2.2/(306e6*(s+.08+5*r))}let g=o<.004?1:.25;s-=Yn(0,c+2*(1+m)*g)*.005*g,n=1.5,s<=0&&(s=r=o=0,n=.8)}else n+=(h-n)/(n<4&&h<n?3.5:6),n<0&&(n=1,s=.012);e?.(a++,n,s,r)}return{water:n,ice:s,snow:r}}var pf=i=>({t:7.7+12.8*En((i-206)/365*2*f0),doy:i,snowfall:0});async function X2(){let i=`https://api.open-meteo.com/v1/forecast?latitude=${Ga}&longitude=${mf}&current=temperature_2m,weather_code,cloud_cover,precipitation,snow_depth,wind_speed_10m&daily=temperature_2m_mean,snowfall_sum,precipitation_sum${document.documentElement.dataset.idea==="days"?",temperature_2m_max,temperature_2m_min,weather_code,cloud_cover_mean,wind_speed_10m_max":""}&past_days=90&forecast_days=1&timezone=America%2FNew_York`,e=await fetch(i,{signal:AbortSignal.timeout(15e3),referrerPolicy:"no-referrer"});if(!e.ok)throw new Error("weather "+e.status);let{current:t,daily:n}=await e.json(),s=t.weather_code,r=n.time.map((h,v)=>({t:n.temperature_2m_mean[v],snowfall:n.snowfall_sum[v]||0,rain:n.precipitation_sum[v]||0,doy:Math.round((Date.parse(h)-Date.parse(h.slice(0,4)+"-01-01"))/864e5)+1})).filter(h=>Number.isFinite(h.t)),o=s>=71&&s<=77||s===85||s===86,a=s>=95,c=a||s>=51&&s<=67||s>=80&&s<=82,l=s===45||s===48,f=[65,67,82,97,99].includes(s)?1:[63,66,81,95,96].includes(s)?.65:s>=51&&s<=57?.2:.4,u={cloud:Ha(t.cloud_cover/100,0,1),rain:c?f:0,snow:o?Ha(.35+t.precipitation*.4,.35,1):0,wind:Ha(t.wind_speed_10m/40,.04,1),fog:l?1:0,storm:a?1:0},m=a?"thunderstorm":o?"snow":l?"fog":c?f<.3?"light rain":"rain":u.cloud>.85?"cloudy":u.cloud>.3?"sun and clouds":"clear";return{wx:u,name:m,air:t.temperature_2m,...hh(r.slice(0,-1)),snowOnIce:t.snow_depth||0,daily:n}}var Cr=new W,Wa=58*yn,ah=(i,e)=>{let t=Yn(i,.05),n=e-Wa;Cr.set(dn(n)*En(t),dn(t),-En(n)*En(t)),Te.uSunAir.value.copy(Cr),Te.uSun.value.set(Cr.x/1.333,Math.sqrt(1-(1-Cr.y**2)/1.777),Cr.z/1.333).normalize()},u0=i=>i.x*.3+i.y*.6+i.z*.1,ch=class{constructor(e,t){let n=(r,o)=>e.has(r)?o?o[e.get(r)]?e.get(r):"now":+e.get(r):"now",s=e.has("manual");this.season=n("season",Rr),this.weather=n("weather",as),this.hour=n("hour"),s&&!e.has("real")&&(this.season==="now"&&(this.season="summer"),this.weather==="now"&&(this.weather="sun"),this.hour==="now"&&(this.hour=18.4)),this.onSeason=t,this.live=null,this.failed=!1,this.w={...Is},this.t=0,this.flash=0,this.nextFlash=6,this.quiet=matchMedia("(prefers-reduced-motion: reduce)").matches,this.base={kd:Te.uKd.value.clone(),c:Te.uC.value.clone()},this.year(),Object.assign(this.w,this.sky()),(!s||e.has("real"))&&(this.loaded=this.load(),setInterval(()=>this.load(),B2))}async load(){try{this.live=await X2(),this.failed=!1}catch{this.failed=!this.live}this.season==="now"&&this.year(),this.onChange?.()}year(){let e=Rr[this.season],t=this.past||Ls(),n=e?e.doy:t.doy,s=n+(this.past?.frac||0),r=e?{water:e.water,ice:e.ice||0,snow:e.snow||0,air:e.air}:this.past?.env||null;if(!r){let c=this.live||{...hh(Array.from({length:120},(l,f)=>pf(n-119+f))),air:pf(n).t,snowOnIce:.1};r={water:c.water,ice:c.ice,air:c.air,snow:c.ice>0?Ha(Yn(c.snow,c.snowOnIce)/.12,0,.9):0}}let o=Object.fromEntries(Object.entries(G2).map(([c,l])=>[c,V2(l,s)])),a=this.env;this.env={...r,...o,doy:n,iced:r.ice>.01},Te.uIce.value=this.env.iced?1:0,Te.uSnow.value=r.snow,Te.uPads.value=o.pads,Te.uPadAge.value=o.padAge,Te.uWeed.value=o.weed,Te.uWeedAge.value=o.weedAge,Te.uFloat.value=o.floating*(this.env.iced?0:1),Te.uLitter.value=o.litter,Te.uTree.value.set(...o.tree),Te.uLeaves.value=o.leaves,(!a||a.doy!==n||a.iced!==this.env.iced)&&this.onSeason?.(this.env,!!a&&this.season==="now"&&this.was==="now"),this.was=this.season}sky(){let e=this.weather==="now"?this.past?.wx||this.live?.wx||as.partly:as[this.weather],t=this.env.air<2.5,n={cloud:e.cloud,rain:e.rain,snow:e.snow,wind:e.wind,fog:e.fog,storm:e.storm};return n.snow&&!t&&this.season!=="now"&&(n.rain=Yn(n.rain,n.snow*.6),n.snow=0),n}set(e,t){this[e]=t,e==="season"&&(this.year(),as[this.weather]&&!this.allowed(this.weather)&&(this.weather="clouds")),this.onChange?.()}allowed(e){let t=as[e],n=pf(this.env.doy).t;return!(t.cold&&lh(this.env.air,n)>4)&&!(t.warm&&Yn(this.env.air,n)<5)}get h(){return this.hour==="now"?Ls().h:this.hour}step(e){this.env.iced||(Te.uDrift.value+=e*this.w.wind*.004),this.t+=e;let t=this.sky(),n=1-h0(-e/1.1);for(let s in t)this.w[s]+=(t[s]-this.w[s])*n;return this.nextFlash-=e,this.nextFlash<0&&(this.nextFlash=9+18*Math.random(),this.w.storm>.6&&!this.quiet&&(this.flash=1)),this.flash*=h0(-e/.22),this.light()}light(){let{w:e,env:t,t:n}=this,s=this.past||Ls(),r=!this.past&&this.season==="now"&&this.hour==="now",o=r?Date.now():vf(s.year,t.doy,this.h),a=W2(o),{alt:c,az:l}=a.sun;this.alt=c,this.moon=a.moon,this.lst=a.lst;let f=di(c,-.035,.42),u=di(c,-.17,.2),m=1-di(c,.02,.5),h=.5+.3*dn(n*.071)+.17*dn(n*.163+2)+.08*dn(n*.39+1),v=Ha(Yn(di(e.cloud-h,-.1,.14),di(e.cloud,.82,1)),0,1),p=Yn(v,e.fog),g=1-.975*p,d=(1-.26*e.rain)*(1-.28*e.storm)*(1-.22*e.snow);ah(c,l),Te.uSunCol.value.set(3.1,2.95-1.15*m,2.6-1.9*m).multiplyScalar(f*g);let y=Te.uSkyCol.value.set(.72+.1*m,.88-.08*m,1.02-.1*m).multiplyScalar(u*(.35+.65*f));Cr.set(.95,.96,.95).multiplyScalar(u*(.3+.75*f)),y.lerp(Cr,.9*p).multiplyScalar(d);let b=a.moon,x=this.season!=="now",A=x?.95:b.lit,T=x?1:di(b.alt,-.04,.35),R=di(1-u,.5,1)*T*A**1.4;u<.5&&(x?this.low?ah(...this.low):ah(.95,Wa+.55):ah(b.alt,b.az),Te.uSunCol.value.set(.125,.135,.145).multiplyScalar(R*g));let w=(1-u)*(.03+T*A**1.4*.04*(1-.35*e.cloud));y.x+=w*.82,y.y+=w,y.z+=w*1.2,y.addScalar(this.flash*.55*(1-.5*di(u,0,1)));let S=t.iced?gf(.62,.1,di(t.snow,0,.95)):1;Te.uPass.value=S,y.multiplyScalar(S),Te.uCloud.value=Yn(e.cloud*.55,p),Te.uRain.value=t.iced?0:e.rain,Te.uSnowfall.value=t.iced?0:e.snow,Te.uWind.value=t.iced?0:e.wind,Te.uWave.value=t.iced?0:.3+2*e.wind**1.25;let _=t.murk*(1+.16*e.rain*e.rain);Te.uKd.value.copy(this.base.kd).multiplyScalar(_),Te.uC.value.copy(this.base.c).multiplyScalar(_),this.dim=Te.uNight.value=1-u;let C=u0(Te.uSkyCol.value)*1.9+u0(Te.uSunCol.value)*(t.iced?.55:1),L=di(Te.uSun.value.z,-.25,.3)*f*g;return this.exposure=lh(40,2.75*O2(4.6/Yn(C,.001),.55)*(1+1.5*this.dim)*(t.iced?1.25:1))*(1+.4*L)*(1+.15*this.flash),this.night=1-u,Te.uBloom.value=di(this.h,6.5,9)*(1-di(this.h,14.5,17))*(1-.8*di(e.rain,.2,.8)),{...t,...e,day:u,s:f*g,dark:1-u*(.3+.7*f)*(1-.3*p)*(.45+.55*S)}}};function d0(i,e){let t=new kt(44,40,1,1);t.rotateX(Math.PI/2),t.translate(0,0,-12);let n=new Fe(t,new lt({uniforms:{...Te,tMir:{value:i},uMirM:{value:e}},side:Et,vertexShader:"varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fragmentShader:St+Mi+`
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
      }`}));return n.frustumCulled=!1,n.renderOrder=-1,n}function p0(){let i=new Fe(new Qi(60,60,60),new lt({uniforms:Te,side:nn,depthWrite:!1,vertexShader:"varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fragmentShader:St+"varying vec3 vW;void main(){vec3 d=normalize(vW-cameraPosition);d.y=min(d.y,.55);gl_FragColor=vec4(far(cameraPosition,d),1.);}"}));return i.frustumCulled=!1,i.renderOrder=-10,i}var{exp:_M,floor:m0}=Math,xf=(i,e,t)=>i+(e-i)*t,yf=Un.smoothstep,q2=fi(99),Y2=Float32Array.from({length:4096},()=>q2()),Si=(i,e)=>{let t=m0(i),n=m0(e),s=i-t,r=e-n;s=s*s*(3-2*s),r=r*r*(3-2*r);let o=(a,c)=>Y2[((c&63)<<6)+(a&63)];return xf(xf(o(t,n),o(t+1,n),s),xf(o(t,n+1),o(t+1,n+1),s),r)},rt=(i,e)=>{let t=yf(-e,2,9),n=ff-.95*t+.16*yf(-i,1.2,4)+.1*yf(i,2.2,5);return n+=.2*(Si(i*.55+9,e*.55)-.5)+.085*(Si(i*1.9,e*1.9+5)-.5)+.02*(Si(i*7,e*7)-.5),n},Xt={a:new W(.05,-2.02,-3.55),b:new W(3.35,.12,-2.15),r:.125},Pr=[[-2.15,-3.55,.52,.8],[-1.42,-3.95,.3,.7],[1.05,-1.92,.15,.62],[-.62,-4.9,.36,.6]];function $e({v:i="",vd:e="",f:t="",fd:n="",post:s="",uniforms:r={},side:o=Et,transparent:a=!1,a2c:c=!1,depthWrite:l=!0,solid:f=!1,bulk:u=!1,...m}){return new lt({uniforms:{...Te,...r},side:o,transparent:a,alphaToCoverage:c,depthWrite:l,...m,vertexShader:St+`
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
      }`,fragmentShader:St+l0+`
      varying vec3 vW,vN,vL;varying vec2 vUv;varying vec4 vX;
      ${n}
      void main(){
        cut(vW);
        vec3 N=normalize(vN),V=normalize(cameraPosition-vW);
        ${f?"if(uMir>.5&&uMir<1.5&&dot(N,V)<0.)discard;":""} // no view into a floating body from above
        ${u?(u===2?"if(!gl_FrontFacing&&dot(N,V)<0.)N=-N;":"")+"N=normalize(N+V*max(0.,.04-dot(N,V)));":"if(dot(N,V)<0.)N=-N;"} // round bodies: no flip of the light at the edge; 2 = open at the ends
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
}`,pi=(i,e,t,n=[0,1])=>{let s=new li(i,e,t.length),r=new $t;return t.forEach((o,a)=>{r.position.set(...o.p),r.rotation.set(...o.r||[0,0,0],"YXZ"),r.scale.set(...Array.isArray(o.s)?o.s:[o.s??1,o.s??1,o.s??1]),r.updateMatrix(),s.setMatrixAt(a,r.matrix)}),s.frustumCulled=!1,s.layers.disableAll(),n.forEach(o=>s.layers.enable(o)),s},Cn=(i,e,t,n)=>i.setAttribute(e,new qn(new Float32Array(n),t)),pn=(i,...e)=>(i.traverse(t=>{t.layers.disableAll(),e.forEach(n=>t.layers.enable(n)),t.frustumCulled=!1}),i);function $n(i){let e=new it,t=Object.keys(i[0].attributes),n=[],s=0;for(let r of t){let o=i[0].attributes[r].itemSize,a=new Float32Array(i.reduce((l,f)=>l+f.attributes[r].count*o,0)),c=0;for(let l of i)a.set(l.attributes[r].array,c),c+=l.attributes[r].array.length;e.setAttribute(r,new zt(a,o))}for(let r of i){for(let o of r.index.array)n.push(o+s);s+=r.attributes.position.count}return e.setIndex(n),e}var{sin:Zn,cos:Ds,PI:Ir,hypot:$2,max:Xa,min:fh,exp:Io,sqrt:g0,abs:_f}=Math,zn=(i,e,t)=>i+(e-i)*t,Z2=Un.smoothstep,mn=(...i)=>new W(...i),bf=mn(0,1,0);function uh(i,e,t,n,{stiff:s=.5,torn:r=0,ph:o=0}={}){let a=new es(i,!1,"catmullrom",s),c=a.computeFrenetFrames(t),l=[],f=[],u=[],m=[],h=a.getLength(),v=mn(),p=mn(),g=mn(),d=mn(),y=[];for(let A=-2;A<=t+2;A++){let T=fh(t,Xa(0,A)),R=T/t,w=c.tangents[T];a.getPointAt(R,v),d.crossVectors(w,_f(w.y)>.95?mn(1,0,0):bf).normalize(),g.crossVectors(d,w).normalize(),y.push(l.length/3);for(let S=0;S<=n;S++){let _=S/n*2*Ir,[C,L]=e(R,_),V=A<0?A===-2?.02:.72:A>t?A===t+2?.02:.72:1;p.copy(g).multiplyScalar(Ds(_)).addScaledVector(d,Zn(_));let F=A<1?-1:A>t-1?1:0,H=F>0?r*C*(2.6*Si(_*2.3+o,3.1+V*2)+(V<1?-1.1:0)):0;l.push(v.x+p.x*C*V+w.x*H,v.y+p.y*C*V+w.y*H,v.z+p.z*C*V+w.z*H),f.push(S/n,R*h),u.push(L,C)}if(y.length>1)for(let S=0;S<n;S++){let _=y.at(-2)+S,C=y.at(-1)+S;m.push(_,_+1,C,_+1,C+1,C)}}let b=new it;b.setAttribute("position",new Ne(l,3)),b.setAttribute("uv",new Ne(f,2)),b.setAttribute("ext",new Ne(u,2)),b.setIndex(m),b.computeVertexNormals();let x=b.attributes.normal;for(let A of y){let T=mn().fromBufferAttribute(x,A).add(mn().fromBufferAttribute(x,A+n)).normalize();x.setXYZ(A,T.x,T.y,T.z),x.setXYZ(A+n,T.x,T.y,T.z)}return b}function v0(i){let e=new at,{a:t,b:n}=Xt,s=n.clone().sub(t).normalize(),r=s.clone().cross(bf).normalize(),o=r.clone().cross(s).normalize(),a=(F=1)=>(i()-.5)*2*F,c=F=>{let H=t.clone().lerp(n,F);return H.y+=.1*Zn(F*Ir)-.02+.018*Zn(F*11),H.z+=.06*Zn(F*5)+.015*Zn(F*13+1),H},l=[.16,.33,.485,.625,.755,.875],f=[],u=[];l.forEach((F,H)=>{let k=4+H%2,G=i()*6.28;for(let B=0;B<k;B++){let ie=F+a(.012),Q=G+B/k*2*Ir+a(.3),J=o.clone().multiplyScalar(Ds(Q)).addScaledVector(r,Zn(Q)),ee=J.clone().addScaledVector(s,.28+a(.12)).normalize(),te=c(ie),N=J.y<-.25,ge=te.z+ee.z>-2,$=i()<.42&&!N?zn(.42,.95,i())*zn(1.1,.75,ie):zn(.05,.24,i()**1.6);ge&&($=fh($,Xa(.08,(-2.05-te.z)/Xa(.05,ee.z))));let j=zn(.013,.027,i())*zn(1.15,.8,ie)*($>.4?1.1:1);f.push([ie,Q,j]),u.push([te.addScaledVector(J,Xt.r*zn(1,.6,ie)*.55),ee,$,j])}});let m=(F,H)=>{let k=Ds(H),G=Zn(H),B=Si(k*1.6+5,G*1.6+F*5)-.5,ie=_f(Si(k*4.2+G*3.1+9,F*3.2+G*2.3)-.5)*2,Q=Z2(Si(k*1.5+21,G*1.5+F*9)+.12*(Si(k*5,G*5+F*24)-.5),.54,.7),J=Xt.r*zn(1.12,.7,fh(1,F))*(1+.5*Io(-F*24)+.15*B-.075*Io(-((ie/.3)**2))+.055*Q),ee=0;for(let[te,N,ge]of f){let $=_f(H-N)%(2*Ir);$=fh($,2*Ir-$);let j=$2((F-te)*4.3,$*Xt.r)/(ge*1.9);j<2.4&&(J+=ge*.55*Io(-j*j),ee=Xa(ee,Io(-j*j)))}return[J,Q-.55*Io(-((ie/.22)**2))+(ee>.4,0)]},h=uh(Array.from({length:15},(F,H)=>c(H/14*1.12)),(F,H)=>m(F*1.12,H),300,88,{stiff:.5}),v=[],p=(F,H,k,G,B)=>{let ie=B?4:6,Q=[F.clone()],J=[],ee=H.clone(),te=i()*40,N=k<.3||i()<(B?.3:.55),ge=k<.3?.72:N?.42:.12,$=F.clone();for(let oe=0;oe<ie;oe++)ee.add(mn(a(),a()+.1,a()).multiplyScalar(k<.3?.1:.24+.1*B)).normalize(),$=$.clone().addScaledVector(ee,k/ie*(.75+.5*i())),Q.push($),J.push(ee.clone());let j=oe=>G*zn(1,ge,oe**.85)*(1+(B?.25:.7)*Io(-oe*k*34))*(1+.1*Zn(oe*k*60+te));if(v.push(uh(Q,(oe,we)=>{let ve=Si(Ds(we)*1.7+te,Zn(we)*1.7+oe*k*14)-.5;return[j(oe)*(1+.3*ve),ve>.16?.5:-.2*(ve<-.2)]},[30,14,8][B],[14,8,6][B],{stiff:.22,torn:N?1.3:0,ph:te})),B<2&&k>.3){for(let oe=1;oe<ie;oe++)if(i()<(B?.5:.8)){let we=mn(a(),a(),a()).cross(J[oe]).normalize(),ve=zn(.6,1.05,i());p(Q[oe],J[oe].clone().multiplyScalar(Ds(ve)).addScaledVector(we,Zn(ve)).normalize(),k*zn(.22,.52,i())*(1.1-oe/(ie+2)),j(oe/ie)*zn(.4,.62,i()),B+1)}}};for(let[F,H,k,G]of u)p(F,H,k,G,0);for(let F=0;F<34;F++){let H=-1.15-3.6*i(),k=a(.5)*(2.6-H),G=i()*6.28,B=zn(.07,.34,i()**2),ie=5,Q=zn(.0018,.0052,i())*(B>.2?1.25:1),J=i()*30,ee=[];for(let te=0;te<=ie;te++){let N=k+Ds(G)*B*te/ie+a(.008),ge=H+Zn(G)*B*te/ie+a(.008);ee.push(mn(N,rt(N,ge)+Q*.7+.01*i(),ge))}if(v.push(uh(ee,te=>[Q*zn(1.15,.5,te),0],12,6,{stiff:.3,ph:J})),B>.16){let te=ee[2],N=te.x+Ds(G+.7)*B*.4,ge=te.z+Zn(G+.7)*B*.4;v.push(uh([te,mn((te.x+N)/2,rt(N,ge)+.012,(te.z+ge)/2+.006),mn(N,rt(N,ge)+.006,ge)],$=>[Q*zn(.6,.22,$),0],8,5,{ph:J}))}}let g=F=>$e({bulk:!0,vd:"attribute vec2 ext;",v:"vX=vec4(ext,0.,0.);",fd:Ct,f:`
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
    N=bump(N,vW,hh,1.);gl=.10*(1.-film);ao=mix(.42,1.,smoothstep(-.9,.35,N.y))*(1.-.55*hole)*mix(.6,1.,under(vW));`});e.add(new Fe(h,g(!1)),new Fe($n(v),g(!0)));let d=10,y=30,b=190,x=[],A=[],T=[],R=[],w=mn(),S=mn();for(let F=0;F<=b;F++)for(let H=0;H<=y;H++){let k=F/b*.985+.004,G=(H/y-.5)*3.5,B=.004,ie=(ee,te)=>{let N=c(ee),ge=c(ee+.002).sub(c(ee-.002)).normalize(),$=mn().crossVectors(ge,bf).normalize(),j=mn().crossVectors($,ge),oe=m(ee,(te+2*Ir)%(2*Ir))[0];return N.addScaledVector(j,Ds(te)*oe).addScaledVector($,Zn(te)*oe)},Q=ie(k,G),J=mn().crossVectors(w.copy(ie(k,G+.05)).sub(Q),S.copy(ie(k+B,G)).sub(Q)).normalize();if(x.push(...Q),A.push(...J),T.push(G*Xt.r,k*4.2),F<b&&H<y){let ee=F*(y+1)+H,te=ee+y+1;R.push(ee,ee+1,te,ee+1,te+1,te)}}let _=new it;_.setAttribute("position",new Ne(x,3)),_.setAttribute("normal",new Ne(A,3)),_.setAttribute("uv",new Ne(T,2)),_.setIndex(R),Cn(_,"sh",1,Array.from({length:d},(F,H)=>(H+1)/d)),e.add(pi(_,$e({a2c:!0,vd:"attribute float sh;",v:`
      float m=smoothstep(.40,.66,fbm(P*3.1)*.45+fbm(P*17.)*.55+.06),ln=mix(.004,.026,m*m)*smoothstep(-.35,.45,N.y);
      vec3 wv=vec3(sin(uTime*.7+P.x*5.+P.z*3.),0.,cos(uTime*.55+P.x*4.));P+=N*ln*sh+(wv*.35+vec3(0.,-.25,0.))*ln*sh*sh;vX=vec4(sh,m,ln,0.);`,f:`float s=vX.x,fw=length(fwidth(vUv))*1.;
      float a1=vn(vec3(vUv*210.,1.)),a2=vn(vec3(vUv*520.,4.)),far1=smoothstep(.002,.006,fw),d=mix(a1*.55+a2*.45,.5+.22*(vn(vec3(vUv*90.,2.))-.5),far1);
      float dens=mix(.20,.92,s)-.26*vX.y+.10;alpha=smoothstep(dens-.10,dens+.10,d)*smoothstep(.02,.35,vX.y)*mix(1.,.5,far1*s);if(alpha<.04)discard;
      alb=mix(vec3(.030,.027,.014),mix(vec3(.082,.075,.030),vec3(.118,.092,.050),fbm(vW*9.)),s)*mix(.75,1.2,d);tr=alb*.5;gl=0.;N=normalize(mix(N,vec3(0.,1.,0.),.35));ao=mix(.45,1.,s)*under(vW);`}),Array.from({length:d},()=>({p:[0,0,0]}))));let C=new kt(1,1,1,3);C.translate(0,.5,0);let L=[],V=[];for(let[F,H,k]of Pr)for(let G=0;G<620*k/.4;G++){let B=i()*6.28,ie=g0(i())*.84,Q=g0(Xa(0,1-ie*ie));L.push({p:[F+Ds(B)*ie*k,rt(F,H)-.06*k+Q*k*.74,H+Zn(B)*ie*k],r:[a(.8),i()*6.28,a(.8)],s:[.0022,.008+.022*i()**2,1]}),V.push(i(),i())}return Cn(C,"sd",2,V),e.add(pi(C,$e({vd:"attribute vec2 sd;",v:"float h=uv.y;P.x+=h*h*.010*sin(uTime*.8+sd.x*30.+P.x*3.);P.z+=h*h*.008*cos(uTime*.63+sd.y*30.);vX=vec4(sd,h,0.);",f:"alb=mix(vec3(.036,.033,.015),vec3(.090,.076,.036),vX.x)*mix(.5,1.1,vX.z);tr=alb*.6;gl=.0;N=normalize(mix(N,vec3(0.,1.,0.),.6));"}),L)),pn(e,0,1)}var{sin:J2,cos:K2,max:j2}=Math,Rn=(i,e,t)=>i+(e-i)*t,Ti=2.6,Q2=[.05,.037,.023],e_=[.098,.075,.049],t_=[.02,.014,.009];function x0(i,e=2048){let t=fi(77),n=[],s=(G,B,ie)=>G.map((Q,J)=>Rn(Q,B[J],ie)),r=0,o=1,a=2,c=3,l=(G,B,ie,Q,J,ee,te,N,ge,$=0)=>{let j=j2(ie,Q)*1.1,oe=t();for(let we of[-Ti,0,Ti])for(let ve of[-Ti,0,Ti]){let ze=G+we,Pe=B+ve;ze>-j&&Pe>-j&&ze<Ti+j&&Pe<Ti+j&&n.push(ze,Pe,ie,Q,J,ee+$*.1,te,N,...ge,oe)}},f=()=>t()*Ti,u=()=>t()*6.2832,m=(G,B,ie,Q)=>{for(let J=0;J<G;J++){let ee=Rn(B,ie,t()),te=t()<.5;l(f(),f(),ee,ee*Rn(.5,1,t()),u(),r,Q*Rn(.4,1,t()),te?.55:.28,te?e_:t_)}},h=()=>s(s([.018,.012,.008],[.15,.088,.042],t()**1.7),[.19,.152,.1],t()<.14?t():0),v=(G,B,ie,Q,J)=>{for(let ee=0;ee<G;ee++){let te=Rn(B,ie,t()**2.2);l(f(),f(),te,te*Rn(.45,.95,t()),u(),o,Rn(Q,J,t()),Rn(.42,.64,t()),h())}},p=(G,B)=>{for(let ie=0;ie<G;ie++){let Q=Rn(.024,.056,t()),J=Q*Rn(.7,1.05,t()),ee=f(),te=f(),N=u(),ge=[0,0,1,2,3][t()*5|0],$=Rn(.45,1,t())*(1-.45*B),j=s(h(),t()<.4?[.03,.02,.013]:[.205,.122,.058],t()*.75);l(ee+.0022,te+.0026,Q,J,N,a,.55*$,.36,[.01,.007,.004],ge),l(ee,te,Q,J,N,a,$,Rn(.55,.75,t()),j,ge)}};m(280,.06,.32,.5),v(9e3,.0014,.01,.3,.85),p(240,1),m(320,.03,.14,.55),v(4500,.0014,.008,.35,.9);for(let G=0;G<560;G++){let B=t()<.3?5:1,ie=Rn(.025,.052,t()),Q=f(),J=f(),ee=u(),te=s([.05,.027,.014],[.215,.12,.05],t()),N=Rn(.4,1,t());for(let ge=0;ge<B;ge++){let $=ee+(ge?(t()-.5)*.5:0);l(Q+K2($)*ie,J+J2($)*ie,ie,.0042,$,c,N,.7,te)}}p(130,0),m(220,.012,.06,.45);for(let G=0;G<44;G++){let B=Rn(.025,.11,t()**1.6),ie=u(),Q=f(),J=f(),ee=Rn(.008,.021,t());l(Q+.003,J+.0035,B,ee*1.3,ie,c,.6,.3,[.009,.006,.004],1),l(Q,J,B,ee,ie,c,.95,.92,s([.024,.016,.01],[.105,.078,.05],t()),1)}v(4200,.001,.005,.35,.9);let g=new Es,d=new Float32Array(n),y=d.length/12,b=new Na(d,12);g.setAttribute("position",new Ne([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),g.setIndex([0,1,2,0,2,3]),g.instanceCount=y;for(let[G,B]of[["a",0],["b",4],["c",8]])g.setAttribute(G,new xa(b,4,B));let x="float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}",A=new lt({uniforms:{rel:{value:0}},depthTest:!1,depthWrite:!1,side:Et,transparent:!0,blending:is,blendSrc:lo,blendDst:Ki,vertexShader:`attribute vec4 a,b,c;varying vec2 p;varying vec4 B,C;varying vec2 S;void main(){p=position.xy;B=b;C=c;S=a.zw;vec2 q=p*a.zw,o=vec2(cos(b.x),sin(b.x));gl_Position=vec4((a.xy+vec2(q.x*o.x-q.y*o.y,q.x*o.y+q.y*o.x))/${Ti.toFixed(1)}*2.-1.,0.,1.);}`,fragmentShader:x+`varying vec2 p;varying vec4 B,C;varying vec2 S;uniform float rel;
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
        gl_FragColor=vec4(rel>.5?vec3(h):sqrt(col),al*B.z);}`}),T=new Sn,R=new Fe(g,A),w=new Tn(-1,1,1,-1,0,1);R.frustumCulled=!1,T.add(R);let S=()=>new Pt(e,e,{depthBuffer:!1}),_=S(),C=S(),L=new dt,V=i.getClearAlpha();i.getClearColor(L),i.setClearColor(new dt(...Q2.map(Math.sqrt)),1),i.setRenderTarget(_),i.clear(),i.render(T,w),A.uniforms.rel.value=1,i.setClearColor(new dt(.4,.4,.4),1),i.setRenderTarget(C),i.clear(),i.render(T,w);let F=new Pt(e,e,{depthBuffer:!1,generateMipmaps:!0,minFilter:Wt,magFilter:Rt,wrapS:Hn,wrapT:Hn,anisotropy:12}),H=new Fe(new kt(2,2),new lt({uniforms:{A:{value:_.texture},B:{value:C.texture}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:x+"varying vec2 u;uniform sampler2D A,B;void main(){vec2 g=floor(gl_FragCoord.xy);float n=h2(g),k=h2(g+71.);gl_FragColor=vec4(texture2D(A,u).rgb*(.86+.28*n),texture2D(B,u).r+.05*(k-.5));}"})),k=new Sn;return H.frustumCulled=!1,k.add(H),i.setRenderTarget(F),i.render(k,w),i.setRenderTarget(null),i.setClearColor(L,V),_.dispose(),C.dispose(),g.dispose(),A.dispose(),F.texture}var{sin:bt,cos:en,PI:gn,hypot:ls,max:y0,min:wf,exp:ph,atan2:dh,sqrt:Mf,abs:n_,floor:NM}=Math,Kt=(i,e,t)=>i+(e-i)*t,i_=Un.smoothstep;function s_(i){let e=new kt(20,15,260,220);e.rotateX(-gn/2),e.translate(0,0,-5.4);let t=e.attributes.position,n=new Float32Array(t.count),s=new W,r=Xt.b.clone().sub(Xt.a),o=r.lengthSq();for(let c=0;c<t.count;c++){let l=t.getX(c),f=t.getZ(c),u=rt(l,f);t.setY(c,u),s.set(l,u,f).sub(Xt.a);let m=Un.clamp(s.dot(r)/o,0,1),h=s.addScaledVector(r,-m).length(),v=1-.72*ph(-(((h-.06)/.19)**2));for(let[p,g,d]of Pr)v*=1-.7*ph(-((y0(0,ls(l-p,f-g)-d*.82)/(.3*d))**2));n[c]=v}e.setAttribute("ao",new zt(n,1)),e.computeVertexNormals();let a=new Fe(e,$e({uniforms:{tLit:{value:x0(i)}},vd:"attribute float ao;",v:"vX.x=ao;",fd:Ct+"uniform sampler2D tLit;",f:`
      vec2 q=vW.xz;float dist=length(cameraPosition-vW);
      float big=texture2D(tNoise,q*.21).r,mid=texture2D(tNoise,q*.83).g,small=texture2D(tNoise,q*3.1).b;
      // Two copies of the painted bottom, turned against each other, so that no pattern repeats.
      vec2 a=q/${Ti.toFixed(1)},b=vec2(q.x*.819-q.y*.574,q.x*.574+q.y*.819)/${Ti.toFixed(1)}*1.13+.37;
      float mx=smoothstep(.44,.56,big*.7+small*.3);vec4 la=texture2D(tLit,a),lb=texture2D(tLit,b),l=mix(la,lb,mx);
      float e=.0016+.0009*dist;vec2 A=vec2(e,0.)/${Ti.toFixed(1)},B=A.yx;
      float hx=mix(texture2D(tLit,a+A).a,texture2D(tLit,b+vec2(A.x*.819,A.x*.574)*1.13).a,mx),hz=mix(texture2D(tLit,a+B).a,texture2D(tLit,b+vec2(-A.x*.574,A.x*.819)*1.13).a,mx);
      vec3 mud=l.rgb*l.rgb*mix(.72,1.22,smoothstep(.32,.68,mid*.55+big*.45));
      mud=mix(mud,vec3(.040,.041,.017)*(.6+l.a),smoothstep(.54,.72,big*.6+small*.4)*.45); // thin green film
      float rough=.0042;
      if(uNest.z>.01){vec2 o=q-uNest.xy;float rr=length(o)+.035*(mid-.5)+.02*(small-.5),in1=smoothstep(.31,.24,rr)*uNest.z,rim=smoothstep(.06,.0,abs(rr-.33))*uNest.z;
        float peb=texture2D(tNoise,q*7.3).r,gr=fbm(vec3(q*58.,3.));vec3 sand=mix(vec3(.105,.082,.050),vec3(.215,.175,.112),smoothstep(.35,.65,peb*.5+gr*.5));sand=mix(sand,vec3(.055,.043,.028),smoothstep(.56,.68,gr)*.75);
        vec2 eg=q*230.;float egg=smoothstep(.36,.20,length(fract(eg)-.5))*step(hash(floor(eg)+2.),.62*smoothstep(.17,.04,rr));sand=mix(sand,vec3(.36,.28,.12),egg*.7);
        mud=mix(mud,sand,in1);mud*=1.-.25*rim;rough*=1.-.7*in1;N=bump(N,vW,.018*gr*in1,.5);}
      N=normalize(N+vec3(l.a-hx,0.,l.a-hz)*rough/e*exp(-dist*.10));
      alb=mud;gl=.02;ao=vX.x*under(vW)*mix(.62,1.08,smoothstep(.22,.62,l.a));`}));return pn(a,0,1)}function _0(i){let e=new Qs,t=[];if(i===0)for(let c=0;c<=28;c++){let l=c/28,f=(.17+.1*bt(l*gn*9+1))*bt(gn*l**.8)+.008;t.push([f,l-.5])}else if(i===2)for(let c=0;c<=20;c++){let l=c/20,f=.3*bt(gn*l**.62)*(1-.25*l)+.012*(c%2);t.push([f,l*.9-.45])}if(i===1){let c=[[0,.55],[.1,.25],[.18,.28],[.17,.17],[.5,.28],[.38,.1],[.42,.02],[.22,-.06],[.36,-.24],[.12,-.22],[.02,-.26]];c.forEach(([l,f],u)=>u?e.lineTo(l,f):e.moveTo(l,f)),e.lineTo(.012,-.5),[...c].reverse().forEach(([l,f])=>e.lineTo(-l,f))}else e.moveTo(t[0][0],t[0][1]),t.forEach(([c,l])=>e.lineTo(c,l)),e.lineTo(.008,.64),[...t].reverse().forEach(([c,l])=>e.lineTo(-c,l));let n=new vr(e);n.rotateX(-gn/2);let s=n.toNonIndexed(),r=[],o=s.attributes.position.array;for(let c=0;c<o.length;c+=9){let l=[0,3,6].map(u=>[o[c+u],0,o[c+u+2]]),f=[0,1,2].map(u=>l[u].map((m,h)=>(m+l[(u+1)%3][h])/2));for(let u of[[l[0],f[0],f[2]],[f[0],l[1],f[1]],[f[2],f[1],l[2]],[f[0],f[1],f[2]]])u.forEach(m=>r.push(...m))}for(let c=0;c<r.length;c+=3)r[c+1]=.5*r[c]**2+.22*r[c+2]**2+.03*bt(r[c+2]*14+i);let a=new it;return a.setAttribute("position",new zt(new Float32Array(r),3)),a.setAttribute("uv",new zt(new Float32Array(r.length/3*2),2)),a.computeVertexNormals(),a}function r_(i){let e=new at,t=$e({fd:Ct,vd:"attribute vec3 tint;attribute float ls;varying vec3 vT;",v:"vT=tint;if(ls>uLitter||uNest.z>.5&&distance(M[3].xz,uNest.xy)<.33)P=M[3].xyz;float fresh=smoothstep(.35,.9,uLitter)*step(.30,ls);vT=mix(vT,vT.x*mix(vec3(1.25,.50,.10),vec3(1.35,.95,.14),fract(ls*17.)),fresh*.75);",f:`
    float vein=smoothstep(.02,.0,abs(vL.x))+.55*smoothstep(.12,.0,abs(fract((abs(vL.x)*.8+vL.z)*8.)-.5)*.9);
    float rot=fbm(vec3(vL.xz*9.,vT.x*40.));
    alb=vT*mix(.55,1.2,rot);alb=mix(alb,vec3(.10,.075,.04),smoothstep(.45,.75,texture2D(tNoise,vW.xz*2.3).g)*.55);alb*=1.-.25*vein;
    tr=alb*.25;gl=.08;ao=under(vW)*mix(.55,1.,smoothstep(-.02,.07,vL.y));`});t.fragmentShader=t.fragmentShader.replace(Ct,"varying vec3 vT;"+Ct);for(let n=0;n<3;n++){let s=[],r=[],o=[];for(let c=0;c<230;c++){o.push(c<95?0:(c-95)/135*.78+.21);let l=-.9-5*i()**1.3,f=(i()-.5)*(3-l*1.6),u=rt(f,l),m=.075+.06*i(),h=.05,v=(rt(f+h,l)-rt(f-h,l))/(2*h),p=(rt(f,l+h)-rt(f,l-h))/(2*h),g=i()*6.28;s.push({p:[f,u+.003+.006*i(),l],s:m,r:[p*.8*en(g)+(i()-.5)*.5,g,(i()-.5)*.5]});let d=i(),y=.45+.6*i();r.push(Kt(.13,.21,d)*y,Kt(.075,.112,d)*y,Kt(.034,.042,d)*y)}let a=_0(n);Cn(a,"tint",3,r),Cn(a,"ls",1,o),e.add(pi(a,t,s))}return e}function o_(i){let e=Pr.map(([t,n,s,r],o)=>{let a=new Ia(1,22),c=a.attributes.position,l=new Map,f=[],u=[];for(let h=0;h<c.count;h++){let v=new W().fromBufferAttribute(c,h),p=v.toArray().map(g=>g.toFixed(4)).join();if(!l.has(p)){l.set(p,f.length/3);let g=(y,b)=>Si(v.x*y+b+v.z*y*.7,v.y*y+b*1.7-v.z*y*.6)-.5,d=1+.42*g(1.3,o*7+3)+.16*g(3.1,o+11)+.05*g(8,5);f.push(t+v.x*d*s,rt(t,n)-.08*s+v.y*d*s*r,n+v.z*d*s*.9)}u.push(l.get(p))}let m=new it;return m.setAttribute("position",new Ne(f,3)),m.setAttribute("uv",new Ne(f.length/3*2,2)),m.setIndex(u),m.computeVertexNormals(),m});return pn(new Fe($n(e),$e({bulk:!0,fd:Ct,f:`
    float g=fbm(vW*70.),b=fbm(vW*7.),s=fbm(vW*24.);
    alb=mix(vec3(.070,.064,.054),vec3(.165,.150,.128),smoothstep(.3,.7,g));
    float silt=smoothstep(-.05,.7,N.y+.35*(b-.5));
    alb=mix(alb,mix(vec3(.050,.042,.020),vec3(.108,.086,.048),s),silt*.92);
    N=bump(N,vW,.020*s+.006*g,.8);gl=.04;ao=mix(.38,1.,smoothstep(-.55,.45,N.y))*mix(.6,1.,s*1.4)*under(vW);`})),0,1)}function a_(i){let n=[],s=[],r=[],o=i?.4:.1;for(let c=0;c<=9;c++)for(let l=0;l<=72;l++){let f=l/72,u=o+f*(2*gn-2*o),m=c/9,h=m*(i?1+.13*en(u-gn)+.1*ph(-((((f<.5?f:1-f)-.06)/.07)**2)):1+.05*ph(-(((f<.5?f:1-f)/.03)**2))),v=en(u)*h*(i?1.12:1),p=bt(u)*h*(i?.88:1);if(n.push(v,.012*m*m*bt(u*5+i)+.02*m**6,p),s.push(u,m),c<9&&l<72){let g=c*73+l,d=g+72+1;r.push(g,g+1,d,g+1,d+1,d)}}let a=new it;return a.setAttribute("position",new Ne(n,3)),a.setAttribute("uv",new Ne(s,2)),a.setIndex(r),a.computeVertexNormals(),a}function l_(){let i=[],e=[],t=[],n=[],s=(o,a,c,l,f)=>{let u=i.length/3,m=9;for(let h=0;h<=m;h++)for(let v of[-1,-.5,0,.5,1]){let p=h/m,g=c*bt(gn*(.05+.95*p)**.72)**.8,d=.003+a*p;i.push(d*en(o)-v*g*bt(o),l+.0012*(1-v*v)*-1+.001*p,d*bt(o)+v*g*en(o)),e.push(v,p),t.push(f,o)}for(let h=0;h<m;h++)for(let v=0;v<4;v++){let p=u+h*5+v;n.push(p,p+1,p+5,p+1,p+6,p+5)}};for(let o=0;o<8;o++)s((o+.5)*gn/4,.041,.0092,-.003,2);for(let o=0;o<8;o++)s(o*gn/4+.1,.052,.01,-.0045,1);for(let o=0;o<4;o++)s(o*gn/2+.45,.05,.012,-.0062,0);let r=new it;return r.setAttribute("position",new Ne(i,3)),r.setAttribute("uv",new Ne(e,2)),r.setAttribute("ext",new Ne(t,2)),r.setIndex(n),r.computeVertexNormals(),r}var Lo=[],Sf=[];function c_(i){let e=new at,t=[[-2.15,-2.35,1.35,1.25,44],[-3.7,-4.6,1.6,1.6,24],[2.95,-3.9,1.3,1.3,26],[.3,.75,2.3,.85,26],[-.75,-5.9,1.3,.8,12],[1.55,-1.15,.5,.45,4],.../line|days/.test(document.documentElement.dataset.idea)||/idea=(line|days)/.test(location.search)?[[-.62,-1.12,.46,.26,6],[.62,-1.75,.42,.3,5]]:[]],n=[];for(let[f,u,m,h,v]of t){let p=Array.from({length:Math.ceil(v/6)},()=>{let g=i()*6.28,d=Mf(i())*.85;return[f+en(g)*d*m,u+bt(g)*d*h,.8+.4*i()]});n.push(...p);for(let g=0,d=0;g<v&&d<900;d++){let y=i()*6.28,b=Mf(i()),x=f+en(y)*b*m,A=u+bt(y)*b*h,T=.068+.068*i();if(Lo.some(w=>ls(w.x-x,w.z-A)<(w.R+T)*.82)||ls(x,A+2.5)<.75)continue;let R=p.reduce((w,S)=>ls(S[0]-x,S[1]-A)*S[2]<ls(w[0]-x,w[1]-A)*w[2]?S:w);Lo.push({x,z:A,R:T,yaw:i()*6.28,kind:i()<.3?1:0,s:i(),young:i()<.12,bx:R[0]+(i()-.5)*.12,bz:R[1]+(i()-.5)*.12}),g++}}let s=$e({fd:"",vd:Mi+"attribute vec4 sd;",v:`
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
        if(vX.w>.5)alb=vec3(.085,.038,.022);alb=mix(alb,vec3(.26,.17,.05),old);alb=mix(alb,mix(vec3(.21,.145,.030),vec3(.115,.055,.024),vX.y)*(.7+.6*net),aut*.88);alb=mix(alb,vec3(.18,.06,.03),spr*.8);tr=vec3(0.);gl=mix(.55,.16,max(aut,old));ao=1.;}`});for(let f of[0,1]){let u=Lo.filter(h=>h.kind===f),m=a_(f);Cn(m,"sd",4,u.flatMap(h=>[h.s,h.s*7.13%1,f,h.young?1:0])),e.add(pi(m,s,u.map(h=>({p:[h.x,0,h.z],r:[0,h.yaw,0],s:h.R})),[0,2]))}let r=[[-.95,-2.05],[-2.25,-2.95],[2.35,-3.15],[-1.7,-1.8],[-3.2,-4.3],[-.5,-5.4],...t.length>6?[[-.4,-1],[.6,-1.7],[-1.35,-1.75]]:[]].map(([f,u],m)=>{for(let h=0;;h++){let v=f+en(h*2.4)*.011*h,p=u+bt(h*2.4)*.011*h;if(h>300||Lo.every(g=>ls(g.x-v,g.z-p)>g.R+.05)){let g=n.reduce((d,y)=>ls(y[0]-v,y[1]-p)<ls(d[0]-v,d[1]-p)?y:d);return{x:v,z:p,R:.85+.25*i(),yaw:i()*6.28,kind:0,s:.9+.02*m%.08,bx:g[0],bz:g[1]}}}});Sf.push(...r),e.add(pi(l_(),$e({vd:Mi+"uniform float uBloom;attribute vec2 ext;",v:`
      float gs=smoothstep(0.,.16,uPads*1.16-.93),cl=mix(.26,1.,uBloom)*gs;vec2 c=M[3].xz;vec3 w=wave(c,uTime),o=vec3(M[3].x,w.x,M[3].z);c=vec2(.012*sin(uTime*.31+M[3].x*4.),.012*cos(uTime*.27+M[3].z*4.));o.xz+=c;
      P=o+(P-vec3(M[3].x,0.,M[3].z))*vec3(cl,1.,cl);if(gs<.01)P=vec3(0.,9.,0.);vX=vec4(ext,uBloom,0.);`,f:`if(uMir==2.){gl_FragColor=vec4(.8);return;}
      float line=abs(fract(vUv.x*4.+.5)-.5),vein=smoothstep(.16,.02,line)*.5,t=vUv.y;
      if(vX.x<.5){alb=mix(vec3(.052,.066,.022),vec3(.090,.045,.024),smoothstep(.55,1.,abs(vUv.x)));tr=mix(vec3(.090,.115,.022),vec3(.12,.060,.020),smoothstep(.5,1.,abs(vUv.x)))*(1.-.4*vein);}
      else{alb=vec3(.42,.42,.37)*(1.-.12*vein);tr=vec3(.56,.57,.47)*mix(.62,1.,t)*(1.-.18*vein)*mix(.8,1.,step(1.5,vX.x));}
      gl=.2;ao=.95;N=vec3(N.x,-abs(N.y),N.z);`}),r.map(f=>({p:[f.x,0,f.z],r:[0,f.yaw,0],s:f.R})),[0,2]));let o=new mr(1,1,1,7,26,!0);o.translate(0,.5,0);let a=[],c=[],l=[];for(let f of[...Lo,...r])a.push(f.bx,rt(f.bx,f.bz)-.02,f.bz),c.push(f.x,-.004,f.z),l.push(f.s,.0021+.0013*f.s+f.kind*.0012,f.s*3.7%1,f.kind);return Cn(o,"sa",3,a),Cn(o,"sb",3,c),Cn(o,"sd",4,l),e.add(pi(o,$e({vd:"attribute vec3 sa,sb;attribute vec4 sd;uniform float uPx;varying float vA;",fd:"varying float vA;",v:`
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
      alb=mix(alb,vec3(.070,.056,.032),smoothstep(.38,.66,gg)*smoothstep(1.,.15,vX.y));tr=alb*.35;gl=.22;cov=vA;`}),[...Lo,...r].map(()=>({p:[0,0,0]})))),e}function h_(i,e,t){let n=[],s=[],r=[],o=[],a=[],c=new W(0,1,0),l=(m=1)=>(i()-.5)*2*m,f=(m,h)=>{let{n:v,L:p,W:g,id:d}=h,y=m.clone(),b=n.length/3,x=h.across||[-1,0,1],A=i(),T=h.hd;for(let R=0;R<=v;R++){let w=R/v,S=h.el-h.arch*w**(h.pow||1.3),_=new W(en(T),0,bt(T)),C=_.clone().multiplyScalar(en(S)).addScaledVector(c,bt(S)),L=new W(-bt(T),0,en(T)),V=(h.twist||0)*w,F=C.clone().cross(L).negate();L.multiplyScalar(en(V)).addScaledVector(F,bt(V)),F.crossVectors(L,C);let H=g*h.shape(w);for(let k of x){let G=L.clone().multiplyScalar(k*H).addScaledVector(F,n_(k)*H*(h.fold||0)+(h.wavy||0)*g*k*k*bt(w*p*190+k*2+A*9));n.push(y.x+G.x,y.y+G.y,y.z+G.z),o.push(G.x,G.y,G.z,H),s.push(k,w),r.push(h.y,d,h.age,A)}if(y.addScaledVector(C,p/v),T+=(h.curl||0)/v,R<v)for(let k=0;k<x.length-1;k++){let G=b+R*x.length+k,B=G+x.length;a.push(G,B,G+1,G+1,B,B+1)}}};if(t===0){let m=i()*9,h=p=>new W(.05*e*bt(p/e*3+m)-.05*e*bt(m),p,.05*e*en(p/e*2.6+m)-.05*e*en(m)),v=i()*6.28;for(let p=.09*e+.03;p<e;p+=Kt(.05,.026,p/e)*Kt(.8,1.25,i())){v+=gn+l(.75);let g=p/e,d=i_(g,.86,1),y=(.055+.08*bt(gn*wf(1,.12+.86*g))**.8)*Kt(.8,1.15,i())*(1-.35*d);f(h(p),{hd:v,el:Kt(.55,1.25,d)+l(.25),arch:Kt(1.7,.8,d)*Kt(.7,1.25,i()),pow:1.2,L:y,W:y*Kt(.135,.19,i()),n:11,id:0,y:g,age:Un.clamp(1-g*1.25+l(.3),0,1),across:[-1,-.55,0,.55,1],fold:Kt(.25,.8,i()),wavy:.13,curl:l(.5),twist:l(.5),shape:b=>b<.07?.1:bt(gn*((b-.07)/.93)**.82)**.78+.02})}for(let p=0;p<20;p++)for(let g of[0,gn/2]){let d=h(e*p/20),y=h(e*(p+1)/20).sub(d);if(f(d,{hd:dh(y.z,y.x),el:dh(y.y,ls(y.x,y.z)),arch:0,twist:0,L:y.length(),W:Kt(.0021,.0012,p/20),n:1,id:2,y:p/20,age:.5,shape:()=>1}),g)break}}else if(t===1)for(let m=0;m<11;m++){let h=i()*6.28,v=e*Kt(.38,1.05,i());f(new W(.014*en(h),0,.014*bt(h)),{hd:h+l(.5),el:1.5-.35*i(),arch:Kt(.15,2,i()**1.6),pow:1.9,L:v,W:Kt(.0021,.0036,i()),n:18,id:1,y:.5,age:i()**2,fold:.12,twist:l(1.6),curl:l(1.1),shape:p=>(1-p**6*.9)*(.75+.25*wf(1,p*8))})}else if(t===3)for(let m=0;m<15;m++){let h=m/15*6.28+l(.2),v=e*Kt(.6,1.1,i());f(new W(.004*en(h),0,.004*bt(h)),{hd:h,el:Kt(.5,1.25,i()),arch:Kt(.5,1.3,i()),L:v,W:.0026,n:7,id:1,y:.5,age:.25+.6*i(),fold:.3,shape:p=>1-p**1.6*.95})}else{let m=h=>new W(e*(h-.5),.05*bt(h*5),.07*bt(h*6.5));for(let h=0;h<84;h++){let v=h/84,p=m(v),g=(.02*bt(gn*wf(1,.1+v*.9))**.5+.004)*Kt(.8,1.2,i());for(let d=0;d<4;d++){let y=gn/2*(d%2?1:-1)+l(.9),b=l(1.4),x={across:[-1,1],hd:y,el:b,arch:.5*i(),L:g,W:32e-5,n:2,id:3,y:v,age:i(),curl:l(.8),shape:T=>1-.6*T};f(p,x);let A=p.clone().add(new W(en(y)*en(b),bt(b),bt(y)*en(b)).multiplyScalar(g*.45));f(A,{...x,hd:y+.7,L:g*.6,n:1}),f(A,{...x,el:b+.7,L:g*.55,n:1}),i()<.3&&f(A,{hd:i()*6.28,el:-1.2,arch:0,L:.0026,W:.001,n:3,id:4,y:v,age:i(),shape:T=>bt(gn*(.1+.85*T))})}}for(let h=0;h<28;h++){let v=m(h/28),p=m((h+1)/28).sub(v);f(v,{hd:dh(p.z,p.x),el:dh(p.y,ls(p.x,p.z)),arch:0,L:p.length(),W:.001,n:1,id:2,y:h/28,age:.3,shape:()=>1})}}let u=new it;return u.setAttribute("position",new Ne(n,3)),u.setAttribute("uv",new Ne(s,2)),u.setAttribute("ext",new Ne(r,4)),u.setAttribute("off",new Ne(o,4)),u.setIndex(a),u.computeVertexNormals(),u}function u_(i){let e=new at,[t,n]=[!1,!0].map(o=>$e({transparent:o,depthWrite:!o,vd:"attribute vec4 ext,sd;attribute vec4 off;uniform float uPx;varying vec2 vA;",v:`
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
      ${o?"alpha=min(1.,vA.x*(kd>2.5&&kd<3.5?mix(3.4,1.25,t)*mix(.55,1.15,vX.y)*mix(.6,1.3,fract(sd*7.)):1.5));if(kd<2.5)alb*=.55;":"cov=vA.x;ao=mix(.55,1.,smoothstep(0.,.35,vX.y))*mix(.8,1.,.5+.5*up);"}`})),s=(o,a,c,l=1)=>{for(let f=0;f<l;f++){let u=c.filter((h,v)=>v%l===f);if(!u.length)continue;let m=h_(i,a*Kt(.9,1.1,i()),o);Cn(m,"sd",4,u.flatMap(()=>[i(),i(),o===3?2:i(),o===2?1:0])),e.add(pi(m,o===2?n:t,u))}},r=(o,a,c,l,f=0)=>Array.from({length:l},()=>{let u=i()*6.28,m=Mf(i())*c,h=o+en(u)*m,v=a+bt(u)*m;return{p:[h,rt(h,v)-.01+f,v],r:[0,i()*6.28,0],s:.75+.45*i()}});s(0,1.15,[...r(-1.75,-2.25,.46,8),...r(2.5,-4.1,.7,6)],4),s(0,.8,[...r(-1.3,-1.85,.26,4),...r(-2.7,-2.9,.6,9),...r(1.9,-3.7,.5,6),...r(-.2,-5.6,.9,7)],4),s(0,.5,[...r(1.62,-1.52,.16,3),...r(-1,-2.6,.3,5)],2),s(1,.75,[...r(.35,-3,.5,12),...r(-1.05,-3.3,.5,11),...r(1.55,-2.6,.35,9)],4),s(1,.42,[...r(-.55,-1.85,.3,7),...r(.75,-1.7,.22,5),...r(.1,-2.4,.4,7)],3),s(2,.42,[{p:[-1.12,-.16,-2.3],r:[0,.5,.06]},{p:[-1.85,-.12,-2.75],r:[.1,1.6,-.05]},{p:[2.05,-.2,-2.9],r:[0,-.4,-.1],s:1.1},{p:[-.62,-.1,-2.75],r:[0,.9,.04]},{p:[-2.6,-.24,-3.3],r:[0,.2,.1],s:1.2}],2);{let o=[];for(let a=0;a<64;a++){let c=f_(i)*1.7,l=-1.2-1.9*i();o.push({p:[c,rt(c,l)-.003,l],r:[0,i()*6,0],s:Kt(.7,1.25,i())})}s(3,.058,o,3)}return e}var f_=i=>(i()-.5)*2;function d_(i){let e=new ts(1,28,18),t=e.attributes.position;for(let s=0;s<t.count;s++){let r=t.getX(s),o=t.getY(s),a=t.getZ(s);t.setXYZ(s,r*.05*(1+.16*o),o*.028+.006*r,a*.0165*(1-.25*r)*(1-.35*y0(0,o)))}e.computeVertexNormals();let n=[[-.38,-1.62],[-.28,-1.75],[.52,-2.05],[.18,-1.98],[-.78,-2.2],[.95,-2.35],[-.1,-2.7],[.42,-2.62]].map(([s,r])=>({p:[s,rt(s,r)+.012,r],r:[(i()-.5)*.4,i()*6.28,.75+.3*i()],s:.8+.4*i()}));return pn(pi(e,$e({bulk:!0,fd:Ct,f:"float d=length(vL.xy*vec2(1.,1.8)-vec2(-.028,.012));float ring=sin(d*980.+5.*fbm(vL*70.)),band=fbm(vec3(d*90.,2.,1.));alb=mix(vec3(.020,.016,.010),vec3(.050,.036,.018),band)*(1.+.10*ring);alb=mix(alb,vec3(.078,.060,.036),smoothstep(.42,.72,fbm(vW*46.)+.25*N.y)*.8);N=bump(N,vW,.00022*ring,1.);gl=.25;ao=mix(.45,1.,smoothstep(-.02,.02,vL.y+vL.x*.5));"}),n),0,1)}function p_(i){let e=new at,t=$e({solid:!1,vd:Mi+"attribute vec4 sd;varying vec3 vT;",v:`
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
      alb=vT*.30*mix(.6,1.1,sp);tr=vT*(1.-.5*vein)*mix(.55,1.1,sp);tr=mix(tr,vec3(.10,.05,.015),smoothstep(.60,.72,sp)*.8);gl=.2;`});t.fragmentShader=t.fragmentShader.replace("void main(){","varying vec3 vT;void main(){");for(let n=0;n<3;n++){let s=[],r=[];for(let c=0;c<40;c++){let l=c>33;s.push({p:l?[(i()-.5)*2.6,0,-1.2-1.6*i()]:[(i()-.5)*14,0,.4-6.4*i()],r:[0,i()*6.28,0],s:.07+.055*i()}),r.push(l?.3+.1*i():i()*.98+.01,i(),i(),l?1:0)}let o=_0(n);Cn(o,"sd",4,r);let a=pi(o,t,s,[0,1,2]);a.frustumCulled=!1,e.add(a)}return e}function b0(i){let e=fi(20260724),t=new at;return t.add(s_(i),r_(e),v0(e),o_(e),c_(e),u_(e),d_(e),p_(e)),t}var Tf=new Tn(-1,1,1,-1,0,1),w0=new it;w0.setAttribute("position",new Ne([-1,-1,0,3,-1,0,-1,3,0],3));var qa=(i,e)=>{let t=new Sn,n=new Fe(w0,new lt({uniforms:i,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;
`+e}));return n.frustumCulled=!1,t.add(n),t.mat=n.material,t},Lr=(i={})=>new Pt(4,4,{type:Fn,depthBuffer:!1,minFilter:Rt,magFilter:Rt,...i}),mh=class{constructor(e,t){this.gl=e,this.cam=t,this.main=Lr({depthBuffer:!0,samples:4,generateMipmaps:!0,minFilter:Wt}),this.main.depthTexture=new pr(4,4,ss),this.ray=Lr(),this.ray2=Lr(),this.q=Lr(),this.q2=Lr(),this.e=Lr(),this.e2=Lr();let n=t.near.toFixed(3),s=t.far.toFixed(1),r=`float lin(float d){float z=d*2.-1.;return 2.*${n}*${s}/(${s}+${n}-z*(${s}-${n}));}`;this.shafts=qa({...Te,tD:{value:this.main.depthTexture},uInv:{value:new pt},uF:{value:0}},St+r+`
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
      }`),this.blur=qa({t:{value:null},s:{value:new De},k:{value:0}},`uniform sampler2D t;uniform vec2 s;uniform float k;
      void main(){vec4 c=vec4(0.);float w=0.,d0=texture2D(t,u).a;for(int i=-5;i<=5;i++){float f=float(i);vec4 x=texture2D(t,u+s*f);float g=exp(-f*f*.09)*mix(1.,exp(-abs(x.a-d0)*1.6),k);c+=x*g;w+=g;}gl_FragColor=vec4(c.rgb/w,k>.5?d0:1.);}`),this.copy=qa({t:{value:this.main.texture},l:{value:2}},"uniform sampler2D t;uniform float l;void main(){gl_FragColor=vec4(min(textureLod(t,u,l).rgb,vec3(14.)),1.);}"),this.final=qa({t:{value:this.main.texture},tD:{value:this.main.depthTexture},tR:{value:this.ray.texture},tQ:{value:this.q.texture},tE:{value:this.e.texture},px:{value:new De},exposure:{value:1},time:Te.uTime,near:{value:1},night:{value:0},grain:{value:1}},r+`
      uniform sampler2D t,tD,tR,tQ,tE;uniform vec2 px;uniform float exposure,time,near,night,grain;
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
        c+=(g-.5)*.020*grain*(1.-.5*min(l,1.));
        gl_FragColor=vec4(c,1.);
      }`),this.grow=qa({t:{value:null},time:Te.uTime},`uniform sampler2D t;uniform float time;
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
      }`),this.small=new Pt(4,4,{depthBuffer:!1}),this.out=null,this.f=0}size(e,t,n=1){this.w=e,this.h=t,this.cut=n,this.main.setSize(e,t);let s=(r,o,a)=>{for(let c of[r,o])c.setSize(Math.max(2,Math.ceil(e/a)),Math.max(2,Math.ceil(t/a)))};s(this.ray,this.ray2,3),s(this.q,this.q2,4),s(this.e,this.e2,16);for(let r of[this.main,this.ray,this.ray2,this.q,this.q2,this.e,this.e2])r.scissorTest=n<1,r.scissor.set(0,0,r.width,Math.ceil(r.height*n));this.final.mat.uniforms.px.value.set(1/e*t/900,1/t*t/900)}go(e,t){this.gl.setRenderTarget(t),this.gl.render(e,Tf)}soften(e,t,n,s=1){let r=this.blur.mat.uniforms;r.k.value=n,r.t.value=e.texture,r.s.value.set(s/e.width,0),this.go(this.blur,t),r.t.value=t.texture,r.s.value.set(0,s/e.height),this.go(this.blur,e)}finish(e=null){let t=this.cam,n=this.shafts.mat.uniforms;n.uInv.value.multiplyMatrices(t.matrixWorld,t.projectionMatrixInverse),n.uF.value=this.f++%8,Tf.position.copy(t.position),Tf.updateMatrixWorld(),this.go(this.shafts,this.ray),this.soften(this.ray,this.ray2,1),this.copy.mat.uniforms.t.value=this.main.texture,this.copy.mat.uniforms.l.value=2,this.go(this.copy,this.q),this.soften(this.q,this.q2,0),this.copy.mat.uniforms.t.value=this.q.texture,this.copy.mat.uniforms.l.value=0,this.go(this.copy,this.e),this.soften(this.e,this.e2,0,1.2),this.go(this.final,e)}};function M0(i=6500){let e=new Es;e.setAttribute("position",new Ne([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);let t=3,n=()=>(t=t*16807%2147483647)/2147483647;e.setAttribute("sd",new qn(Float32Array.from({length:i*4},n),4)),e.instanceCount=i;let s=new Fe(e,new lt({uniforms:Te,transparent:!0,depthWrite:!1,blending:is,blendSrc:Rs,blendDst:Ki,vertexShader:St+`attribute vec4 sd;varying vec2 q;varying vec4 c;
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
      }`,fragmentShader:"varying vec2 q;varying vec4 c;void main(){float r=dot(q,q);float a=exp(-r*3.6)*(1.-smoothstep(.7,1.,r));gl_FragColor=c*a;}"}));return s.frustumCulled=!1,s.renderOrder=20,s}var{sin:gh,cos:Af,PI:vh,abs:cs,sign:S0,max:hs,min:Dr,pow:kn,sqrt:xh}=Math,Ns=i=>i.trim().split(/\s+/).map(e=>e.split(":").map(Number)),m_={bass:{top:Ns("0:0 .03:.022 .07:.041 .12:.060 .18:.083 .25:.106 .32:.122 .4:.128 .5:.121 .6:.099 .7:.069 .78:.052 .83:.049 .88:.054"),bot:Ns("0:-.022 .03:-.054 .07:-.074 .12:-.089 .18:-.103 .25:-.115 .35:-.126 .45:-.121 .55:-.104 .65:-.078 .75:-.054 .81:-.047 .88:-.052"),wid:Ns("0:.020 .03:.040 .07:.053 .12:.062 .18:.071 .25:.077 .35:.076 .5:.064 .6:.049 .7:.032 .8:.017 .88:.0025"),eye:[.098,.021,.0155],mouth:[.132,-.046,-.006],op:.272,fins:[["d1",.33,.52,[.03,.054,.058,.054,.046,.034,.022],10],["d2",.525,.715,[.056,.083,.086,.078,.06,.036],0],["an",.585,.715,[.036,.066,.074,.066,.04],0]],tail:[.845,.118,.022,.05],pel:[.305,-.112,.024,.1,.046],pec:[.292,-.018,.062,.112,.062]},wperch:{top:Ns("0:0 .03:.021 .08:.047 .14:.078 .2:.109 .27:.137 .34:.149 .42:.145 .52:.121 .62:.091 .7:.063 .76:.049 .81:.046 .87:.052"),bot:Ns("0:-.014 .03:-.034 .08:-.058 .14:-.080 .2:-.098 .28:-.115 .36:-.122 .46:-.118 .55:-.100 .63:-.075 .7:-.055 .76:-.046 .81:-.044 .87:-.050"),wid:Ns("0:.009 .03:.023 .08:.038 .15:.050 .25:.058 .38:.057 .5:.047 .62:.033 .72:.020 .8:.012 .87:.002"),eye:[.076,.02,.0165],mouth:[.064,-.025,-.005],op:.238,fins:[["d1",.272,.468,[.045,.092,.115,.108,.09,.062,.03],9],["d2",.478,.668,[.088,.094,.08,.062,.046,.036],0],["an",.565,.69,[.05,.088,.08,.058,.04],0]],tail:[.835,.125,.058,.03],pel:[.278,-.11,.02,.118,.04],pec:[.25,-.034,.048,.14,.046]},sunfish:{top:Ns("0:0 .03:.034 .07:.068 .12:.106 .18:.147 .26:.187 .35:.205 .45:.199 .55:.167 .64:.120 .72:.075 .78:.058 .82:.058 .88:.064"),bot:Ns("0:-.016 .03:-.046 .07:-.078 .12:-.110 .18:-.140 .27:-.170 .37:-.182 .48:-.172 .57:-.140 .65:-.100 .72:-.066 .78:-.054 .82:-.054 .88:-.060"),wid:Ns("0:.010 .03:.027 .08:.044 .15:.056 .28:.064 .42:.057 .55:.041 .68:.024 .78:.013 .88:.002"),eye:[.096,.026,.0205],mouth:[.056,-.02,-.005],op:.262,fins:[["d1",.29,.495,[.052,.078,.086,.088,.086,.084,.084],10],["d2",.497,.685,[.092,.118,.126,.112,.078,.044],0],["an",.545,.69,[.066,.104,.116,.1,.056],0]],tail:[.845,.124,.028,.05],pel:[.312,-.172,.022,.146,.048],pec:[.288,-.036,.058,.2,.056]}};function Ef(i){let e=i.length,t=[],n=[];for(let s=0;s<e-1;s++)t.push((i[s+1][1]-i[s][1])/(i[s+1][0]-i[s][0]));for(let s=0;s<e;s++)n.push(s===0?t[0]:s===e-1?t[e-2]:t[s-1]*t[s]<=0?0:2*t[s-1]*t[s]/(t[s-1]+t[s]));return s=>{if(s<=i[0][0])return i[0][1];if(s>=i[e-1][0])return i[e-1][1];let r=0;for(;s>i[r+1][0];)r++;let o=i[r+1][0]-i[r][0],a=(s-i[r][0])/o,c=a*a,l=c*a;return(2*l-3*c+1)*i[r][1]+(l-2*c+a)*o*n[r]+(3*c-2*l)*i[r+1][1]+(l-c)*o*n[r+1]}}var g_=(i,e)=>{let t=hs(0,Dr(1,e))*(i.length-1),n=Dr(i.length-2,t|0);return i[n]+(i[n+1]-i[n])*(t-n)},Do=.4;function T0(i,e=1){let t=m_[i],n=Ef(t.top),s=Ef(t.bot),r=Ef(t.wid),[o,a,c]=t.mouth,l=t.top.at(-1)[0],f=J=>c+(a-c)*kn(Dr(1,J/o),1.15),u=()=>({p:[],n:[],uv:[],d:[],h:[],i:[]}),m=(J,ee,te,N,ge,$,j,oe,we,ve=0,ze=0,Pe=0)=>{J.p.push(Do-ee,te,N),J.uv.push(ge,$),J.d.push(j,ee,oe,we),J.h.push(Do-ve,ze,Pe)},h=u(),v=u(),p=hs(16,Math.round(40*e)),g=(J,ee,te,N,ge,$,j,oe=0)=>{for(let we=0;we<p;we++){let ve=we/p*2*vh,ze=Af(ve),Pe=gh(ve),U=.92,Ye=ze>0?j+(te-j)*kn(ze,U):j-(j-N)*kn(-ze,U),Oe=ge*S0(Pe)*kn(cs(Pe),U),Ue=Ye;oe&&ze*oe>0&&(Ue=j+(Ye-j)*.25-oe*.55*(te-N)*(1-(Oe/ge)**2)*cs(ze)),m(J,ee,Ue,Oe,ee,1-cs(ve/vh-1),oe&&ze*oe>.25?3:$,0,0,o,a,0)}},d=(J,ee,te)=>{for(let N=0;N<te-1;N++)for(let ge=0;ge<p;ge++){let $=ee+N*p+ge,j=ee+N*p+(ge+1)%p;J.i.push($,$+p,j,j,$+p,j+p)}},y=Math.round(104*e),b=[];for(let J=0;J<=y;J++){let ee=J/y;b.push(l*(ee*.55+.45*ee*ee))}b[0]=5e-4;let x=0;for(let J of b){let ee=hs(0,Dr(1,(J-o)/.02)),te=J<o,N=n(J),ge=s(J),$=te?f(J)-.002:f(o)+(ge-f(o))*xh(ee),j=xh(Dr(1,J/.018+.02)),oe=r(J)*1*(.35+.65*j),we=te?$+(N-$)*.22:(N+$)/2*(.35+.65*ee)+($+(N-$)*.22)*.65*(1-ee),ve=1+.045*hs(0,1-cs((J-t.op+.035)/.06));g(h,J,te?$+(N-$)*(.55+.45*j):N,$,oe*ve,0,we)}d(h,x,b.length),h.p.push(Do+6e-4,(n(0)+c)/2,0),h.uv.push(0,.4),h.d.push(0,0,0,0),h.h.push(Do-o,a,0);{let J=h.p.length/3-1;for(let ee=0;ee<p;ee++)h.i.push(J,ee,(ee+1)%p)}let A=Math.round(20*e),T=h.p.length/3,R=-.006;for(let J=0;J<=A;J++){let ee=J/A,te=R+(o+.035-R)*ee,N=hs(0,te),ge=xh(Dr(1,ee*5+.03)),$=f(N)-.001-.01*hs(0,ee-.72),j=s(N)*(1-.04*ee),oe=$+(j-$)*(.35+.65*ge);g(h,te,$,oe,r(hs(.006,N))*.97*(.3+.7*ge)*(1-.12*ee),1,$-($-oe)*.18,1)}d(h,T,A+1);{let J=h.p.length/3;m(h,R-.001,c-.008,0,0,.9,1,0,0,o,a,0);for(let ee=0;ee<p;ee++)h.i.push(J,T+ee,T+(ee+1)%p)}let[w,S,_]=t.eye,C=n(w),L=w<o?f(w):s(w),V=w<o?L+(C-L)*.22:(C+L)/2,F=kn(hs(0,(S-V)/(C-V)),1/.92),H=r(w)*kn(xh(hs(0,1-F*F)),.92);for(let J of[-1,1]){let ee=h.p.length/3,te=Math.round(20*e),N=7;for(let ge=0;ge<=N;ge++)for(let $=0;$<=te;$++){let j=ge/N*1.45,oe=$/te*2*vh,we=gh(j)*_;m(h,w+Af(oe)*we,S+gh(oe)*we,J*(H-_*.42+Af(j)*_*.72),0,0,2,ge/N,oe)}for(let ge=0;ge<N;ge++)for(let $=0;$<te;$++){let j=ee+ge*(te+1)+$,oe=j+te+1;J<0?h.i.push(j,j+1,oe,j+1,oe+1,oe):h.i.push(j,oe,j+1,j+1,oe,oe+1)}}let k=(J,ee,te,N,ge)=>{let $=v.p.length/3;for(let j=0;j<=ee;j++)for(let oe=0;oe<=te;oe++){let we=j/ee,ve=oe/te,[ze,Pe,U]=N(we,ve),Ye=ge?ge(we):[N(we,0)[0],N(we,0)[1],0];m(v,ze,Pe,U,we,ve,J,ve,we,...Ye)}for(let j=0;j<ee;j++)for(let oe=0;oe<te;oe++){let we=$+j*(te+1)+oe,ve=we+te+1;v.i.push(we,ve,we+1,we+1,ve,ve+1)}},G=e>.7?1:.5;for(let[J,ee,te,N,ge]of t.fins){let $=J==="an",j=$?s:n,oe=$?-1:1,we=$?.55:ge?.28:.55;k({d1:4,d2:5,an:7}[J],ge?ge*6:Math.round(26*G),Math.round(8*G),(ve,ze)=>{let Pe=ee+(te-ee)*ve,U=g_(N,ve);if(ge){let Oe=cs(ve*ge-Math.round(ve*ge))*2;U*=1-.2*kn(Oe,1.4)}else U*=kn(hs(0,1-kn(cs(ve*2-1),9)),.5)*.5+.5;let Ye=j(Pe)-oe*.01;return[Pe+ze*U*we*(.6+.55*ve),Ye+oe*ze*(U+.01),0]})}{let[J,ee,te,N]=t.tail,ge=n(J),$=s(J);k(6,Math.round(36*G),Math.round(12*G),(j,oe)=>{let we=j*2-1,ve=(ge+$)/2+(ge-$)/2*we*.92,ze=1-te*(1-kn(cs(we),1.5))-N*kn(cs(we),7),Pe=ee*S0(we)*kn(cs(we),.92),U=kn(oe,.85);return[J-.012+(ze-J+.012)*oe,ve+(Pe-ve)*(U*.75+.25*oe*oe),0]},j=>[J,0,0])}for(let J of[-1,1]){let[ee,te,N,ge,$]=t.pel,[j,oe,we,ve,ze]=t.pec;k(8,Math.round(12*G),Math.round(8*G),(Pe,U)=>{let Ye=ge*(1-.45*kn(Pe,1.6));return[ee+Ye*U,te+$*(.1+.55*U)*-Pe*1+.002,J*(N+.01*U)]},()=>[ee,te,J*N]),k(9,Math.round(14*G),Math.round(9*G),(Pe,U)=>{let Ye=ve*(1-.55*kn(cs(Pe-.32)/.68,2)),Oe=ze*(.24+.76*gh(Dr(1,U*.78+.06)*vh*.62));return[j+Ye*U,oe+Oe*(.5-Pe),J*(we+.002)]},()=>[j,oe,J*(we-.004)])}let B=J=>{let ee=new it;return ee.setAttribute("position",new Ne(J.p,3)),ee.setAttribute("uv",new Ne(J.uv,2)),ee.setAttribute("aD",new Ne(J.d,4)),ee.setAttribute("aH",new Ne(J.h,3)),ee.setIndex(J.i),ee.computeVertexNormals(),ee},ie=new Float32Array(512*4);for(let J=0;J<512;J++){let ee=J/511*l;ie.set([n(ee),s(ee),r(ee),ee<o?f(ee):9],J*4)}let Q=new bi(ie,512,1,fn,ui);return Q.needsUpdate=!0,{body:B(h),fins:B(v),prof:Q,end:l,spec:t}}var C0={bass:0,wperch:1,sunfish:5,fry:6},v_={bass:[64,26],wperch:[48,20],sunfish:[40,24],fry:[50,20]},x_=`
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
}`;function y_(i,e,t){let n=t.spec,s=new Sn,r=new Tn(-1,1,1,-1,0,1),o=new lt({vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:x_,depthTest:!1,uniforms:{prof:{value:t.prof},end:{value:t.end},opx:{value:n.op},pass:{value:0},sp:{value:C0[e]},eye:{value:new W(...n.eye)},scl:{value:new De(...v_[e])},hinge:{value:new De(n.mouth[0],n.mouth[1])},tNoise:Te.tNoise}});s.add(new Fe(new kt(2,2),o));let a=e==="fry"?256:2048,c=e==="fry"?64:640;return[0,1].map(l=>{let f=new Pt(a,c,{depthBuffer:!1,generateMipmaps:!0,minFilter:Wt,magFilter:Rt,anisotropy:8});return o.uniforms.pass.value=l,i.setRenderTarget(f),i.render(s,r),i.setRenderTarget(null),f.texture})}var A0=`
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
    vec3 h=vec3(${Do.toFixed(2)}-uHinge-.05,0.,0.);float a=iB.x*.10*smoothstep(uHinge+.03,uHinge-.02,s);p=h+rz(a)*(p-h);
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
}`,E0=`
varying vec3 vW,vN,vS;varying vec4 vD,vC;varying vec2 vUv;uniform sampler2D tSkin,tForm;uniform float uSp,uEnd,uLen;uniform vec3 uFin,uRay;uniform float uPale;
${Ct}
vec3 wet(vec3 N,vec3 V,vec3 alb,float gl,float sil,float ao,vec3 tr){
  vec3 c=lit(vW,N,V,alb,gl,0.,tr,ao);
  // Guanine plates stand upright in the skin and mirror the water at eye level.
  vec3 Q=normalize(mix(N,vS*sign(dot(vS,N)),.55));sil*=smoothstep(.0,.22,dot(Q,V)); // a plate that looks away mirrors nothing
  vec3 e=around(vW,reflect(-V,Q))*2.4+sunAt(vW)*.10*pow(max(dot(normalize(uSun+V),Q),0.),9.);
  return mix(c,e*mix(vec3(.75),alb*3.2,.55)*ao,sil);
}`;function R0(i,e,t){let[n,s]=y_(i,e,t),r={bass:[[.13,.125,.055],[.07,.07,.028]],wperch:[[.17,.165,.125],[.08,.08,.055]],sunfish:[[.16,.135,.045],[.075,.065,.02]],fry:[[.15,.14,.075],[.08,.075,.04]]}[e],o={...Te,tSkin:{value:n},tForm:{value:s},uSp:{value:C0[e]},uEnd:{value:t.end},uLen:{value:1},uHinge:{value:t.spec.mouth[0]},uWaves:{value:e==="pickerel"?.92:e==="sunfish"?1.15:1},uFin:{value:new W(...r[0])},uRay:{value:new W(...r[1])},uPale:{value:0}},a=new lt({uniforms:o,side:Et,vertexShader:St+A0,fragmentShader:St+E0+`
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
    }`.replace("instScale()","uLen")}),c=new lt({uniforms:o,side:Et,transparent:!0,depthWrite:!0,vertexShader:St+A0,fragmentShader:St+E0+`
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
    }`});return{body:a,fins:c}}var{sin:Pf,cos:P0,PI:wh,hypot:__,max:yh,min:_h,exp:I0,abs:XM,sqrt:qM,atan2:YM,asin:$M}=Math,re=(i=0,e=0,t=0)=>new W(i,e,t),Ie=(i,e,t)=>yh(e,_h(t,i)),fe=(i,e,t)=>i+(e-i)*t,et=Un.smoothstep,Vi=i=>i-2*wh*Math.round(i/(2*wh)),Ge=(i,e)=>1-I0(-i/e),Cf=11,O=(i=1,e)=>{Cf=Cf*16807%2147483647;let t=Cf/2147483647;return e===void 0?t*i:i+(e-i)*t},Nr=i=>i[Math.floor(O()*i.length)],Rf=Xt.b.clone().sub(Xt.a),b_=Rf.lengthSq(),Jn=re(),bh=re();function Gi(i,e,t,n=.05){t.set(0,0,0);let s=rt(i.x,i.z)+e-i.y;s>0&&(t.y+=s);let r=i.y+n+e*.5;r>0&&(t.y-=r);let o=Ie(Jn.copy(i).sub(Xt.a).dot(Rf)/b_,0,1);bh.copy(Xt.a).addScaledVector(Rf,o),bh.y+=.1*Pf(o*wh),Jn.copy(i).sub(bh);let a=Jn.length(),c=Xt.r+e-a;c>0&&t.addScaledVector(Jn,c/yh(a,.01));for(let[l,f,u,m]of Pr)Jn.set(i.x-l,(i.y-rt(l,f))/m,i.z-f),a=Jn.length(),c=u+e-a,c>0&&t.addScaledVector(Jn,c/yh(a,.01));return Jn.set(i.x,i.y+1.12,i.z),a=Jn.length(),c=.42+e-a,c>0&&t.addScaledVector(Jn,c/yh(a,.01)),t}var Ft=class extends Fe{constructor(e,t,n,s,r,o=1){let a=new it,c=(t+1)*(n+1),l=[],f=new Float32Array(c*2);for(let u of["position","normal"])a.setAttribute(u,new zt(new Float32Array(c*3),3).setUsage(rs));for(let u=0;u<=t;u++)for(let m=0;m<=n;m++)if(f.set([m/n,u/t],(u*(n+1)+m)*2),u<t&&m<n){let h=u*(n+1)+m,v=h+n+1;l.push(h,h+1,v,v,h+1,v+1)}a.setAttribute("uv",new zt(f,2)),a.setIndex(l),super(a,r),Object.assign(this,{pts:Array.from({length:e},()=>re()),seg:t,ring:n,rad:s,flat:o,up:re(0,1,0),frustumCulled:!1}),this.curve=new es(this.pts,!1,"centripetal")}update(){let e=this.geometry.attributes.position,t=this.geometry.attributes.normal,{seg:n,ring:s,rad:r,flat:o}=this;for(let a=0;a<=n;a++){let c=a/n;this.curve.getPoint(c,Jn);let l=this.curve.getTangent(c,bh),f=this.side,u=f?f.dot(l):0,m=f?f.x-l.x*u:l.y*this.up.z-l.z*this.up.y,h=f?f.y-l.y*u:l.z*this.up.x-l.x*this.up.z,v=f?f.z-l.z*u:l.x*this.up.y-l.y*this.up.x,p=__(m,h,v)||1,g=[m/p,h/p,v/p],d=[g[1]*l.z-g[2]*l.y,g[2]*l.x-g[0]*l.z,g[0]*l.y-g[1]*l.x],y=r(c),b=a*(s+1),x=typeof o=="function"?o(c):o;for(let A=0;A<=s;A++){let T=A/s*2*wh,R=P0(T),w=Pf(T);e.setXYZ(b+A,Jn.x+y*(g[0]*w*x+d[0]*R),Jn.y+y*(g[1]*w*x+d[1]*R),Jn.z+y*(g[2]*w*x+d[2]*R)),t.setXYZ(b+A,g[0]*w/x+d[0]*R,g[1]*w/x+d[1]*R,g[2]*w/x+d[2]*R)}}e.needsUpdate=t.needsUpdate=!0}},Mh=class extends Fe{constructor(e=260){let t=new Es;t.setAttribute("position",new Ne([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),t.instanceCount=e;let n=new qn(new Float32Array(e*4),4).setUsage(rs),s=new qn(new Float32Array(e*2),2).setUsage(rs);t.setAttribute("pa",n),t.setAttribute("pb",s),super(t,new lt({uniforms:Te,transparent:!0,depthWrite:!1,blending:is,blendSrc:Rs,blendDst:Ki,vertexShader:St+"attribute vec4 pa;attribute vec2 pb;varying vec2 q;varying vec3 vW;varying vec2 k;void main(){q=position.xy;k=pb;vW=pa.xyz;gl_Position=projectionMatrix*(viewMatrix*vec4(pa.xyz,1.)+vec4(position.xy*pa.w*vec2(1.,pb.x<.5?.84:1.),0.,0.));}",fragmentShader:St+`varying vec2 q;varying vec3 vW;varying vec2 k;void main(){
        float r=length(q);if(r>1.||k.y<=0.)discard;vec3 V=normalize(cameraPosition-vW);
        if(k.x<.5){ // bubble: a bright rim that mirrors the light from above
          vec3 N=normalize(vec3(q,sqrt(1.-r*r)));vec3 w=(vec4(N,0.)*viewMatrix).xyz;
          vec3 c=around(vW,reflect(-V,w));float f=.10+.9*pow(r,3.5);c=c*f*2.2+sunAt(vW)*pow(max(dot(w,uSun),0.),40.)*1.6;
          float a=(.12+.62*pow(r,4.))*k.y*smoothstep(1.,.93,r);gl_FragColor=vec4(fog(c,vW)*a,a);
        }else{ float n=fbm(vec3(q*2.+k.x*7.,k.x*3.));float a=smoothstep(1.,.1,r+.7*(n-.5))*k.y*.5;
          vec3 c=vec3(.21,.155,.085)*(sunAt(vW)*.45+uSkyCol*down(vW.y)*.9);gl_FragColor=vec4(fog(c,vW)*a,a);}
      }`})),Object.assign(this,{a:n,b:s,n:e,k:0,frustumCulled:!1,renderOrder:12,P:Array.from({length:e},()=>({life:0}))})}add(e,t,n,s,r){let o=this.P[this.k++%this.n];Object.assign(o,{x:e.x,y:e.y,z:e.z,vx:t.x,vy:t.y,vz:t.z,size:n,life:s,age:0,kind:r,s:O()})}bubbles(e,t,n=.03,s=.004){for(let r=0;r<t;r++)this.add(re(e.x+O(-1,1)*n,e.y+O(-1,1)*n,e.z+O(-1,1)*n),re(O(-.04,.04),.1,O(-.04,.04)),s*O(.4,1.5),12,0)}silt(e,t,n=.05){for(let s=0;s<t;s++)this.add(re(e.x+O(-1,1)*n*.6,e.y+O(0,.5)*n,e.z+O(-1,1)*n*.6),re(O(-.03,.03),O(.005,.03),O(-.03,.03)),n*O(.6,1.2),O(3,6),1+O())}step(e){this.P.forEach((t,n)=>{if(t.life>0)if(t.age+=e,t.life-=e,t.kind<1){let s=_h(.34,.12+t.size*26);t.vy+=(s-t.vy)*Ge(e,.12),t.x+=(t.vx+.03*Pf(t.age*15+t.s*9))*e,t.z+=(t.vz+.03*P0(t.age*13+t.s*7))*e,t.y+=t.vy*e,t.y>-.004&&(t.life=0),this.a.setXYZW(n,t.x,t.y,t.z,t.size),this.b.setXY(n,0,1)}else{let s=I0(-e*1.3);t.vx*=s,t.vy*=s,t.vz*=s,t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e,this.a.setXYZW(n,t.x,t.y,t.z,t.size*(1+t.age*.5)),this.b.setXY(n,t.kind,_h(1,t.age*5)*_h(1,t.life/2)/(1+t.age*.45))}t.life<=0&&this.b.setXY(n,0,0)}),this.a.needsUpdate=this.b.needsUpdate=!0}};var{sin:Ut,cos:nr,PI:ir,hypot:KM,max:Kn,min:us,exp:D0,abs:N0,sqrt:If,atan2:Nf,asin:w_}=Math,Ya=new $t,Hi=re(),Lf=re(),Pn=re(),Fs=class{constructor(e){Object.assign(this,{L:.3,pos:re(),yaw:0,pitch:0,roll:0,v:0,w:0,phase:O(9),amp:.1,bend:0,lag:0,jaw:0,gill:0,pecP:O(9),pecA:.6,pecW:.6,fin:.8,tone:O(),seed:O(),dir:re(1,0,0),go:0,turn:1.6,tau:.22,accel:.5,stride:.62,breath:1,nose:0,burst:0,coast:0,drift:re(),jawT:0,gillT:0,finT:.8,push:re(),alarm:0,away:re(),top:.05,hidden:!1,glide:!1,age:O(20),rowing:0},e),this.r=this.r||this.L*.16,this.home=this.pos.clone(),this.t=0,this.wait=0}heading(e=Hi){return e.set(nr(this.yaw)*nr(this.pitch),Ut(this.pitch),-Ut(this.yaw)*nr(this.pitch))}toward(e){this.dir.copy(e).sub(this.pos);let t=this.dir.length();return t>1e-5&&this.dir.divideScalar(t),t}flee(e,t=1){this.alarm>.35||(this.alarm=t*O(.7,1.1),this.away.copy(this.pos).sub(e),this.away.y*=.5,this.away.x+=O(-.1,.1),this.away.normalize(),this.burst=O(.1,.22),this.lag=0)}step(e){this.age+=e,this.t+=e;let t=this.go,n=this.turn,s=this.tau,r=this.dir;this.alarm>0&&(this.alarm-=e,r=this.away,t=Kn(t,5.5*us(2.4,If(.2/this.L))*et(this.alarm,0,.5)+1),n=14,s=.05,this.finT=.1),this.burst>0&&(this.burst-=e,t=Kn(t,7*us(2.2,Kn(1,If(.2/this.L))))),Gi(this.pos,this.r,this.push,this.top);let o=this.heading(Lf);Pn.copy(this.pos).addScaledVector(o,this.L*(.5+this.v/this.L*.35));let a=Gi(Pn,this.r*1.3,re(),this.top),c=Hi.copy(r).addScaledVector(a,9/Kn(this.L,.12)).addScaledVector(this.push,6/Kn(this.L,.12));c.normalize();let l=Nf(-c.z,c.x),f=Ie(w_(Ie(c.y,-1,1)),-.95,.8)*us(1,.25+this.v/this.L)+this.nose,u=Vi(l-this.yaw),m=this.v/this.L<.15,h=n*(m?.55:1),p=(Ie(u*(n>8?12:2.6),-h,h)-this.w)*Ge(e,s);this.w+=p,this.yaw+=this.w*e,this.pitch+=(f-this.pitch)*Ge(e,n>8?.08:.45),this.roll+=(Ie(-this.w*.16*us(1.5,this.v/this.L),-.5,.5)+(this.list||0)-this.roll)*Ge(e,.25);let g=t;this.glide&&this.alarm<=0&&(this.coast-=e,this.coast<-this.on&&(this.coast=O(.4,1.3),this.on=O(.35,.9)),g*=this.coast>0?.62:1.45),this.on??(this.on=.6),g*=Kn(.35,1-N0(u)*.35);let d=g*this.L,b=d>this.v?t>4?.06:this.accel:t<.05?.55:.9,x=this.v;this.v+=(d-this.v)*Ge(e,b),this.pos.addScaledVector(this.heading(Lf),this.v*e).addScaledVector(this.drift,e).addScaledVector(this.push,us(1,e*7));let A=this.v/this.L,T=Ie((this.v-x)/e/this.L*.5,-.3,1.6),R=this.glide&&this.coast>0&&this.alarm<=0,w=A/this.stride*(1-this.rowing*.6)+.35+(this.fan||0)*1.1,S=R?.1:(this.fan||0)+Ie(.1+A*.55+T*.8,.08,1.5)*(1-this.rowing*.75);this.phase+=2*ir*us(w,14)*e,this.amp+=(S-this.amp)*Ge(e,.1),this.bend+=(Ie(-this.w*(n>8?.16:.36),-1.15,1.15)-this.bend)*Ge(e,.06),this.lag+=(Ie(p/e*.035,-.9,.9)-this.lag)*Ge(e,.07);let _=1-et(A,.3,1.3);this.pecP+=e*2*ir*fe(.7,1.15+this.rowing*1.1,_)*(1+.3*Ut(this.age*.7)),this.pecA+=(fe(.06,.72+this.rowing*.35,_)-this.pecA)*Ge(e,.3),this.pecW+=(fe(.1,.72,_)-this.pecW)*Ge(e,.3),this.fin+=(this.finT-this.fin)*Ge(e,.18);let C=this.age*2*ir*this.breath*(1+A*.15),L=.5+.5*Ut(C);this.jaw+=(Kn(this.jawT,.045+.06*L)-this.jaw)*Ge(e,this.jawT>.3?.022:.07),this.gill+=(Kn(this.gillT,.25*(.5+.5*Ut(C-1.3)))-this.gill)*Ge(e,.05)}write(e,t){Ya.position.copy(this.pos),Ya.rotation.set(this.roll,this.yaw,this.pitch,"YZX"),Ya.scale.setScalar(this.hidden?0:this.L),Ya.updateMatrix(),e.set(t,Ya.matrix,[this.phase,this.amp,this.bend,this.lag],[this.jaw,this.gill,this.pecP,this.fin],[this.seed,this.pecA,this.pecW,this.tone])}mouth(e=re()){return this.heading(e).multiplyScalar(this.L*.4).add(this.pos)}};function $a(i,e,t,n,s=1){i.go=0;let r=i.seed*40,o=i.age;Hi.copy(t).sub(i.pos);let a=Hi.length();i.drift.lerp(Hi.multiplyScalar(us(.5,.05/Kn(a,.02))).add(Lf.set(Ut(o*.37+r)*.01,Ut(o*.52+r*2)*.008,nr(o*.31+r)*.01).multiplyScalar(s)),Ge(e,.8)),a>i.L*.8?(i.toward(t),i.go=.35):n!==void 0&&i.dir.set(nr(n+.22*Ut(o*.21+r)),.04*Ut(o*.3+r),-Ut(n+.22*Ut(o*.21+r)))}var Df=[[-1.35,-1.02,-2.35,-.15],[.95,-1.42,-2.55,2.9],[-.55,-1.38,-2.75,.2],[2,-.72,-2.55,2.75],[-2.25,-.75,-2.9,-.2],[.35,-1.55,-2.2,3.3],[-.95,-.62,-1.75,-.35]],M_=[[.62,-1.78,-2.45,2.9],[.15,-1.72,-2.75,.3],[-.75,-1.74,-2.55,-.1],[1.35,-1.66,-2.75,2.7],[-1.45,-1.72,-2.9,.2]],L0=i=>i.act<.4?M_:Df,Fr=class extends Fs{constructor(e,t){super({L:e,pos:re(...Df[t*3%7]),turn:1.5,breath:.75,tone:.35+.3*O(),r:e*.15}),this.i=t,this.spot=Df[t*3%7],this.mood("hold",O(6,18)),this.hunger=O(.3,1)}mood(e,t=9){this.m=e,this.T=t,this.t=0,this.jawT=this.gillT=0,this.nose=0,this.finT=.85}settle(e){let t=L0(e);this.spot=t[(this.i*2+1)%t.length],this.pos.set(this.spot[0],this.spot[1],this.spot[2]),this.yaw=this.spot[3],this.v=0,this.hunger=O(.1,.6)*e.act,this.mood("hold",O(6,18)/e.act)}think(e,t){this.hunger=us(1.3,this.hunger+e/650*t.act**1.5*(1+.5*t.gloom));let n=t.bass.find(s=>s!==this&&!s.guards&&s.L>this.L*1.12&&s.pos.distanceTo(this.pos)<s.L*1.05&&s.m!=="strike");switch(n&&this.m!=="give"&&(this.away.copy(this.pos).sub(n.pos),this.mood("give",O(1.4,2.4))),this.m!=="hold"&&this.drift.multiplyScalar(D0(-e*3)),this.m){case"hold":{$a(this,e,Pn.set(this.spot[0],this.spot[1],this.spot[2]),this.spot[3],1),this.finT=.8+.2*Ut(this.age*.4);let s=this.hunger>.55&&t.dark<.8&&t.prey(this,this.L*3.4);if(s&&O()<e*.6){this.prey=s,this.mood("stalk",8);break}if(this.t>this.T){let r=O();r<.16?this.mood("yawn",1.9):r<.3&&this.pos.z>-3?this.mood("look",t.close&&t.act<.4?O(20,30):O(5,9)):this.move(t)}break}case"yawn":{$a(this,e,this.pos,void 0);let s=Ut(ir*Ie(this.t/this.T,0,1))**1.6;this.jawT=s*.95,this.gillT=s*.9,this.nose=.1*s,this.finT=.6+.4*s,this.t>this.T&&this.mood("hold",O(10,25));break}case"look":{Pn.set(.1*Ut(this.seed*9),-1.12+.1*Ut(this.age*.5),-.62-this.L*.5);let s=this.toward(Pn);this.go=s>.25?.55:.02,s<.25&&(this.dir.set(-this.pos.x,.02,.6-this.pos.z).normalize(),$a(this,e,Pn)),this.t>this.T&&this.move(t);break}case"move":{let s=this.toward(this.way[0]);this.go=this.pace*(.85+.15*Ut(this.age*.8)),this.finT=.45,s<this.L*.7&&(this.way.shift(),this.way.length||this.mood("hold",O(14,40)/t.act));let r=this.hunger>.8&&t.dark<.8&&t.prey(this,this.L*2.6);r&&O()<e*.8&&(this.prey=r,this.mood("stalk",7)),this.t>40&&this.mood("hold",12);break}case"stalk":{if(!this.prey||this.prey.hidden||this.t>this.T){this.hunger-=.3,this.move(t);break}let s=this.toward(this.prey.pos);this.finT=.12,this.go=s>this.L*1.5?.75:.32,this.nose=0,s<this.L*(.95+.25*this.seed)&&N0(Vi(Nf(-this.dir.z,this.dir.x)-this.yaw))<.5&&this.mood("coil",.16);break}case"coil":{this.toward(this.prey.pos),this.go=0,this.finT=0,this.lag=fe(this.lag,this.seed>.5?1.2:-1.2,Ge(e,.05)),this.t>this.T&&(this.aim=this.prey.pos.clone(),this.mood("strike",.42));break}case"strike":{this.finT=0,this.t<.16&&this.aim.lerp(this.prey.pos,.3),this.toward(this.aim),this.t<.2&&(this.burst=.05);let s=this.mouth(),r=s.distanceTo(this.prey.pos);this.jawT=r<this.L*.55&&!this.bit||this.t>.1&&this.t<.24?1:0,this.gillT=this.t>.16&&this.t<.36?1:0,!this.bit&&this.prey.near&&t.scare(this.pos,this.L*2.2,this),!this.bit&&r<this.L*.24&&(this.bit=!0,O()<.45&&t.eat(this.prey,this),this.hunger=O(0,.3),s.y>-.09&&(on(s.x,s.z,1.6),t.fx.bubbles(s,14,.05))),this.t>this.T&&(this.bit=!1,this.mood("swallow",2.2));break}case"swallow":{this.go=.25,this.dir.y*=.9;let s=this.t;this.jawT=s<1.4?.32*Kn(0,Ut(s*9)):0,this.gillT=this.jawT*1.6,this.t>this.T&&(this.hunger>.5?this.mood("hold",8):this.move(t));break}case"give":{this.dir.copy(this.away).normalize(),this.dir.y*=.3,this.go=1.3*(1-this.t/this.T)+.3,this.finT=.2,this.t>this.T&&this.move(t);break}}}move(e){let t=L0(e).filter(r=>r!==this.spot&&!e.bass.some(o=>o!==this&&o.spot===r));this.spot=Nr(t),this.pace=O(.35,.75)*fe(.42,1,e.act);let n=re(this.spot[0],this.spot[1],this.spot[2]),s=this.pos;if(this.way=[],e.act<.4)return e.close&&O()<.35&&this.way.push(re(O(-.7,.7),O(-.75,-.5),O(-1.3,-1))),this.way.push(n),this.mood("move");if(O()<.5)this.way.push(re(O(-.9,.9),O(-1.3,-.8),O(-1.2,-1.9)));else if(O()<.4){let r=O()<.5?-1:1;this.way.push(re(r*O(2.6,3.4),O(-1.2,-.7),O(-1.8,-3)))}s.x*n.x<0&&this.way.push(re((s.x+n.x)/2,-1,-2-.4*O())),this.way.push(n),this.mood("move")}},Sh=class extends Fr{constructor(e,t,n){super(e,t),this.brood=n,this.spot=null,this.pos.copy(n.at).add(re(.4,-.05,.1)),this.ph=O(6),this.side=1,this.rest=6,this.mood("guard")}get guards(){return this.family}settle(e){if(!this.family)return super.settle(e);this.pos.copy(this.brood.at).add(re(.3,.02,.08)),this.v=0,this.mood("guard")}think(e,t){if(this.fan=0,!this.family)return super.think(e,t);let n=this.family==="nest",s=this.brood.at;if(this.drift.multiplyScalar(D0(-e*2)),this.rest-=e,this.m!=="charge"&&(this.calm=(this.calm??5)-e,this.calm<0)){let o=(c,l)=>!c.hidden&&c.pos.distanceTo(s)<l,a=t.bass.find(c=>c!==this&&o(c,.72))||t.perch.fish.find(c=>o(c,.55))||[t.sunfish,t.turtle].find(c=>o(c,.55));a&&(this.foe=a,this.mood("charge",1.3))}if(this.m==="charge"){let o=this.toward(this.foe.pos);if(this.go=4.2,this.finT=1,this.gillT=.75,this.jawT=o<this.L?.35:0,this.brood.panic=Kn(this.brood.panic,.8),o<this.L*.75){let a=this.foe;a instanceof Fr&&(a.away.copy(a.pos).sub(this.pos),a.mood("give",2.4)),a.flee?.(this.pos,.8),t.perch.fish.includes(a)&&t.perch.scare(this.pos,.5),this.mood("guard"),this.calm=O(7,18)}else(this.t>this.T||this.pos.distanceTo(s)>1.15)&&(this.mood("guard"),this.calm=O(7,18));return}this.rest<-O(6,30)&&(this.rest=O(5,14)),O()<e*.04&&(this.side*=-1),this.rest<0&&(this.ph+=e*.42*this.side),Pn.set(s.x+.38*nr(this.ph),s.y-.05+.06*Ut(this.age*.3),s.z+.3*Ut(this.ph)),Pn.y=Kn(Pn.y,rt(Pn.x,Pn.z)+this.L*.24),n&&(Pn.set(s.x+.13*nr(this.ph),s.y+.06+.02*Ut(this.age*.4),s.z+.11*Ut(this.ph)),this.finT=1,this.nose=-.1,this.fan=this.rest>0?.55+.25*Ut(this.age*.6):.1);let r=Pn.distanceTo(this.pos);this.finT=.95,this.rest>0&&r<.3?$a(this,e,Pn,Nf(-(this.pos.z-s.z),this.pos.x-s.x)+1.1*this.side,.8):(this.toward(Pn),this.go=Ie(r*2.6,.18,1.6))}},Za=class{constructor(e,t,n){Object.assign(this,{sep:1,align:1,hold:1,speed:1.1,feed:.02,spread:.5},n),this.fish=Array.from({length:e},(s,r)=>t(r)),this.at=this.fish[0].pos.clone(),this.goal=this.at.clone(),this.t=0,this.panic=0,this.way=[]}step(e,t){if(this.off)return;this.base??(this.base=this.speed),this.speed=this.base*fe(.4,1,t.act),this.t+=e,this.panic=Kn(0,this.panic-e*.35),this.brain(e,t,this);let n=this.fish,s=this.mid??(this.mid=re()),r=re();s.set(0,0,0);let o=0;for(let a of n)!a.hidden&&a.pos.distanceTo(this.goal)<2.2&&(s.add(a.pos),o++);o||(s.copy(this.goal),o=1),s.divideScalar(o),this.at.copy(s),n.forEach((a,c)=>{if(a.hidden){if(a.out)return;if((a.gone-=e)<0){let p=Ie(this.goal.z,-3.2,-1.8),g=(this.goal.x<0?-1:1)*t.edge(p,.35);a.hidden=!1,a.pos.set(g,this.goal.y,p),a.v=0,a.busy=0,a.yaw=g>0?ir:0}return}let l=re(),f=re(),u=0,m=a.L*3.2;for(let p of n){if(p===a||p.hidden)continue;let g=a.pos.x-p.pos.x,d=a.pos.y-p.pos.y,y=a.pos.z-p.pos.z,b=If(g*g+d*d*1.6+y*y);if(b<m){let x=a.L*1.15*this.sep*(1-.4*this.panic);if(b<x){let A=(x-b)/x/Kn(b,.01);l.x+=g*A,l.y+=d*A,l.z+=y*A}p.heading(Hi),f.add(Hi),u++}}let h=Pn.set(Ut(a.seed*50+this.t*.11),.45*Ut(a.seed*90+this.t*.13),nr(a.seed*70+this.t*.09)).multiplyScalar(this.spread*(1-.55*this.panic)*(.5+a.seed*.5));r.copy(this.goal).add(h).sub(a.pos);let v=r.length();if(r.normalize(),a.act?.(e,t,this),a.busy>0){a.busy-=e,a.step(e);return}a.dir.copy(r).multiplyScalar(this.hold*us(1.2,v/this.spread*.8)).addScaledVector(l,2.2),u&&a.dir.addScaledVector(f,this.align*.9/u),a.dir.y*=.3,a.heading(Hi),a.dir.addScaledVector(Hi,.55),a.dir.normalize(),a.go=this.speed*(1+this.panic*1.6)*Ie(.55+v/this.spread*.5,.5,1.7)*(.88+.24*a.seed),a.finT=this.panic>.3?.15:.45+.3*Ut(a.age*.3+a.seed*9),a.jawT=0,a.nose=0,O()<e*this.feed*t.act&&(a.snap=.01),a.snap&&(a.snap+=e,a.dir.y+=a.up??(a.up=O(-.5,.9)),a.go*=1.35,a.jawT=a.snap>.3&&a.snap<.4?.8:0,a.gillT=a.snap>.38&&a.snap<.5?.7:0,a.snap>.6&&(a.snap=0,a.up=void 0)),a.step(e)})}scare(e,t){if(this.off)return;let n=!1;for(let s of this.fish)!s.hidden&&s.pos.distanceTo(e)<t+s.L&&(s.flee(e),n=!0);return n&&(this.panic=1),n}},F0=(i,e)=>function(t,n,s){s.way.length||(s.way=i().map(a=>re(...a)),s.goal.copy(s.at));let r=s.way[0],o=Hi.copy(r).sub(s.goal).length();s.goal.addScaledVector(Hi.normalize(),us(o,s.speed*s.fish[0].L*(1+s.panic*1.5)*t*(s.goal.distanceTo(s.at)>.9?.3:1.05))),o<(e||.25)&&s.way.shift()},Th=class extends Fs{constructor(e){super({L:e,pos:re(7,-1,-3),turn:2.2,breath:1.1,rowing:1,r:e*.24,away1:O(3600,10800),m:"out"})}call(){this.m==="out"&&(this.away1=0)}think(e,t){if(this.m==="out"){if(this.pos.set(7,-1,-3),this.go=0,t.here.sunfish&&(this.away1-=e)<0){let n=this.s=O()<.5?-1:1;this.pos.set(n*t.edge(-1.8,.3),-1.1,-1.8),this.yaw=n>0?ir:0,this.way=[re(n*.85,-1.15,-1.7),re(-.2*n,-1,-1.25),re(-.55,-1.25,-1.6),re(.45,-1.35,-1.5),re(-.75,-.8,-1.6),re(-n*t.edge(-2,.5),-1,-2)],this.m="go"}return}if(this.finT=.95,this.m==="go"){let n=this.toward(this.way[0]);this.go=1,n<.1&&(this.way.shift(),this.t=0,this.way.length?(this.m="pick",this.T=O(5,11),this.at=this.pos.clone(),this.face=O(-ir,ir)):(this.m="out",this.away1=O(5400,14400)))}else{$a(this,e,this.at,this.face,1.2);let n=this.t%3.4;n>2.6?(this.go=.5,this.jawT=n>2.95&&n<3.08?.9:0,this.gillT=n>3.05&&n<3.2?.8:0):this.jawT=this.gillT=0,this.t>this.T&&(this.m="go")}}};var{sin:an,cos:Us,PI:Wi,max:U0,min:Ja,abs:z0,atan2:S_,asin:T_}=Math,On=re(),Ka=re(),Ah=re(),jn=24,mi=-.82,No=.44;function k0(i){let e=Array.from({length:jn},(q,Me)=>re(fe(mi,No,Me/(jn-1)),0,0)),t=Array.from({length:jn},()=>new De),n={uP:{value:e},uA:{value:t},uAir:{value:1},uPh:{value:new De}},s=`uniform vec3 uP[${jn}];uniform vec2 uA[${jn}];`,r=`
    float k=clamp((q.x-(${mi}))/${(No-mi).toFixed(3)},0.,1.)*${(jn-1).toFixed(1)};int i=int(min(k,${(jn-2).toFixed(1)}));float w=k-float(i);
    vec2 a=mix(uA[i],uA[i+1],w);vec2 c=cos(a),s=sin(a);vec3 e=vec3(-q.y*s.x,q.y*c.x,q.z);e=vec3(e.x*c.y+e.z*s.y,e.y,-e.x*s.y+e.z*c.y)+mix(uP[i],uP[i+1],w);
    vec3 m=vec3(n.x*c.x-n.y*s.x,n.x*s.x+n.y*c.x,n.z);m=vec3(m.x*c.y+m.z*s.y,m.y,-m.x*s.y+m.z*c.y);P=(M*vec4(e,1.)).xyz;N=mat3(M)*m;`,o=new at,a=new at,c=new at;a.add(c),o.add(a);let l=Ct+`uniform float uAir;varying vec3 vT;
    float kk(float f,float fw){return clamp(1.5-fw*f*1.25,0.,1.);}
    // Hair height at a point of the skin (metres along and across the hair), 0.5 where a pixel holds many hairs
    float hairs(float lay,float rg,float sg,float fw){float a=vn(vec3(lay*36.,rg*190.,sg)),b=vn(vec3(lay*58.,rg*520.,sg+3.)),c=vn(vec3(lay*90.,rg*1250.,sg+9.));
      return .5+(a-.5)*.42*kk(190.,fw)+(b-.5)*.62*kk(520.,fw)+(c-.5)*.60*kk(1250.,fw);}`,f=`vec3 T1=normalize(vT+N*(.10+.30*(hair-.5))),T2=normalize(vT-N*(.12+.30*(hair-.5)));float th1=dot(T1,H1),th2=dot(T2,H1);
      vec3 S1=sunAt(vW)*max(dot(N,uSun)+.25,0.),K1=uSkyCol*down(vW.y)*skyVis(vW);float up=pow(max(N.y,0.),2.);
      float ax=dot(vT,normalize(V+vec3(0.,1.,0.))),k1=pow(1.-min(th1*th1,1.),42.),k2=pow(1.-min(th2*th2,1.),11.),k3=pow(1.-min(ax*ax,1.),9.);
      c+=vX.x*ao*(S1*(k1*.035+k2*.32*alb)+K1*up*k3*(.030+.030*uAir+.50*alb));`,u=14,m=Qn([[-.5,0,.02,.018,.034],[-.468,.002,.034,.032,.048],[-.425,.005,.06,.056,.078],[-.37,.008,.086,.08,.106],[-.3,.009,.107,.1,.128],[-.21,.008,.12,.114,.138],[-.11,.005,.122,.12,.138],[-.01,.001,.115,.119,.129],[.08,-.002,.102,.11,.116],[.15,-.003,.089,.099,.103],[.21,0,.081,.09,.096],[.26,.004,.077,.085,.092],[.3,.003,.071,.08,.085],[.335,-.002,.06,.072,.072],[.365,-.008,.048,.064,.059],[.385,-.012,.041,.057,.051],[.398,-.014,.034,.049,.044],[.405,-.016,.023,.036,.032],[.4085,-.017,.011,.019,.017],[.4095,-.0175,3e-4,3e-4,3e-4]],60,8,.94);{let q=m.attributes.position,Me=m.attributes.normal,de=[[-.275,-.04,.105,.105,.07,.06,.021],[-.165,-.07,.11,.03,.06,.05,-.007],[.085,-.05,.095,.06,.06,.05,.01],[.165,.07,.03,.035,.05,.09,-.007],[.285,-.036,.075,.042,.042,.04,.012],[.332,.042,.042,.02,.014,.022,.005],[.343,.024,.062,.012,.01,.02,-.0045],[.374,.022,.045,.024,.018,.02,-.007],[.396,-.022,.032,.016,.018,.022,.006],[.402,-.04,0,.014,.02,.006,-.005],[.38,-.066,0,.024,.016,.03,-.005]];for(let ye=0;ye<q.count;ye++){let We=q.getX(ye),Ae=q.getY(ye),D=z0(q.getZ(ye)),E=0;for(let[M,P,Z,X,K,Y,le]of de)E+=le*Math.exp(-(((We-M)/X)**2+((Ae-P)/K)**2+((D-Z)/Y)**2));q.setXYZ(ye,We+Me.getX(ye)*E,Ae+Me.getY(ye)*E,q.getZ(ye)+Me.getZ(ye)*E)}m.computeVertexNormals()}let h=(q,Me)=>{let de=m.attributes.position,ye=re(),We=9;for(let Ae=0;Ae<de.count;Ae++)if(de.getZ(Ae)>0){let D=(de.getX(Ae)-q)**2+(de.getY(Ae)-Me)**2;D<We&&(We=D,ye.set(de.getX(Ae),de.getY(Ae),de.getZ(Ae)))}return ye},v=(q,Me)=>Cn(q,"sh",1,Array.from({length:Me},(de,ye)=>1-ye/(Me-1))),p=q=>{let Me=new pt;for(let de=0;de<q.count;de++)q.setMatrixAt(de,Me);return q.frustumCulled=!1,q};v(m,u);let g=p(new li(m,$e({uniforms:n,a2c:!0,side:ki,vd:s+"uniform vec2 uPh;varying vec3 vT;attribute float sh;",fd:l,v:`vec3 q=p;float len=mix(.0125,.0030,smoothstep(.19,.35,p.x))*smoothstep(-.505,-.43,p.x)*mix(1.,1.35,smoothstep(.5,.9,uv.y));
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
      N=bump(N,vW,.0012*hair+.0013*lock_,1.);gl=.08;ao=mix(.52,1.,sh);sil=(.015+.075*uAir)*(1.-.7*face)*smoothstep(.2,.9,hair*.5+lock_*.5);vec3 H1=normalize(uSun+V);`,post:f}),u));a.add(g);let d=new Fe(Qn([[-.812,0,.0012,.0012,.006],[-.8,0,.0035,.0035,.034],[-.765,0,.0055,.0055,.056],[-.7,0,.008,.0075,.066],[-.63,0,.0105,.0095,.063],[-.565,0,.014,.012,.053],[-.515,0,.018,.0155,.042],[-.47,0,.024,.021,.038]],48,8,.8),$e({uniforms:n,bulk:2,vd:s,v:`vec3 q=p;${r}`,fd:Ct,f:`vec2 h=vec2(vL.x*165.,vL.z*205.);h.y+=.5*mod(floor(h.x),2.);vec2 ce=fract(h)-.5;float fa=clamp(1.3-1.1*max(fwidth(h.x),fwidth(h.y)),0.,1.),sc=mix(.7,smoothstep(.54,.32,max(abs(ce.x),abs(ce.y)*1.05)),fa);
      float n=fbm(vL*38.);alb=mix(vec3(.026,.023,.021),vec3(.052,.046,.041),sc)*(.65+.7*n);alb=mix(alb,vec3(.080,.047,.026),smoothstep(-.540,-.485,vL.x+.020*fbm(vec3(vL.x*50.,vL.z*260.,vL.y*90.))));N=bump(N,vW,.0010*sc*fa+.0022*n,1.);gl=.50;`}));a.add(d);let y=.28,b=(q,Me,de,ye)=>(q.position.set(Me-y,de,ye),c.add(q),q),x=(q,Me,de,ye,We,Ae,D)=>{let E=b(new Fe(new ts(.5,20,14),q),Me,de,ye);return E.scale.set(We,Ae,D),E},A=Uo("vec3(.020,.010,.005)","r-.80"),T=$e({bulk:2,fd:Ct,f:"float n=fbm(vL*26.),w=vn(vL*34.);alb=vec3(.020,.017,.016)*(.7+.7*n);N=bump(N,vW,.0007*w,1.);gl=.75;"}),R=$e({f:"alb=vec3(.003);gl=.2;"}),w=$e({f:"alb=vec3(.10,.085,.07);gl=.4;"}),S=$e({fd:Ct,f:"float h=vn(vL*vec3(24.,9.,24.));alb=mix(vec3(.030,.020,.015),vec3(.075,.045,.026),h)*smoothstep(-.15,.5,vL.y+.35);N=bump(N,vW,.0012*h,1.);gl=.12;"});x(T,.401,.004,0,.03,.028,.036),x(T,.4075,-.008,0,.013,.024,.015);for(let q of[-1,1]){x(T,.403,0,q*.0135,.023,.022,.02),x(R,.4128,5e-4,q*.0125,.008,.007,.0085);let Me=h(.34,.0245),de=b(zo(.0084,A),.34,.0245,q*(Me.z-.0018));de.rotation.y=q<0?Wi-.4:.4;let ye=h(.268,.066),We=b(new Fe(new ts(.5,22,14),S),.264,ye.y+.003,q*(ye.z+.001));We.scale.set(.031,.037,.013),We.rotation.set(q*.5,q*-.6,.4);for(let D=0;D<9;D++){let E=D%3,M=D/3|0,P=h(.392-.006*M,-.018-.008*E),Z=new Ft(3,8,4,K=>fe(95e-5,3e-4,K),w),X=.04+.012*M;Z.pts[0].set(P.x-y,P.y,q*(P.z-.001)),Z.pts[1].set(P.x-y-X*.35,P.y-.004-.004*E,q*(P.z+X*.55)),Z.pts[2].set(P.x-y-X*1.05,P.y-.01-.01*E,q*(P.z+X*.85)),Z.update(),c.add(Z)}let Ae=x($e({f:"alb=mix(vec3(.46,.17,.030),vec3(.60,.33,.10),smoothstep(-.4,.4,vL.y));gl=.6;"}),.3985,-.048,q*.0036,.006,.019,.0068);Ae.rotation.z=-.1}let _=(q,Me,de,ye,We)=>{let Ae=new Ft(q,Me,20,de,null);v(Ae.geometry,7);let D={uK:{value:re(ye,We[0],We[1])}},E=p(new li(Ae.geometry,$e({uniforms:{...n,...D},a2c:!0,vd:"uniform vec3 uK;varying vec3 vT;attribute float sh;",fd:l+"uniform vec3 uK;",v:"float len=uK.x*mix(1.,.25,uv.y);P=(M*vec4(p+n*len*sh,1.)).xyz;vX=vec4(sh,len,0.,0.);vT=normalize(cross(N,vec3(0.,0.,1.))+vec3(-.2,-.3,0.));",f:`float sh=vX.x,ring=vUv.x*uK.z,fw=min(fwidth(ring),.02),lay=vUv.y*uK.y+sh*vX.y*1.4,hair=hairs(lay,ring+.004*vn(vec3(lay*20.,ring*60.,1.)),2.,fw);alpha=sh<.01?1.:smoothstep(-.10,.13,(hair-.5)*1.5+.56-sh*.86);if(alpha<.04)discard;
        alb=mix(vec3(.040,.025,.016),mix(vec3(.092,.054,.030),vec3(.036,.026,.021),smoothstep(.45,.95,vUv.y)),smoothstep(.05,.85,sh))*(.80+.42*hair);N=bump(N,vW,.0010*hair,1.);gl=.10;ao=mix(.55,1.,sh);vec3 H1=normalize(uSun+V);`,post:f}),7));return o.add(E),Ae},C=$e({bulk:2,fd:Ct,f:"float n=fbm(vW*0.+vL*vec3(150.,150.,150.)),w=sin(vL.x*900.)*clamp(1.4-fwidth(vL.x)*700.,0.,1.);alb=vec3(.030,.024,.021)*(.65+.8*n);N=bump(N,vW,.0005*n+.00016*w,1.);gl=.42;"}),L=$e({f:"float k=abs(fract(vUv.x+.5)-.5);alb=mix(vec3(.030,.024,.021),vec3(.052,.040,.034),smoothstep(.1,.4,k));tr=vec3(.050,.026,.016)*smoothstep(.12,.4,k);gl=.35;"}),V=(q,Me,de,ye,We,Ae,D)=>{let E=[],M=new at,P=X=>q*(1-.13*X*X)*(X<-.6?.9:1);for(let X=0;X<5;X++){let K=X/2-1,Y=K*Me,le=P(K),ae=new Ft(6,22,10,ce=>ce<.86?fe(ye,ye*.66,ce/.86)*(1+.13*an(ce*20)):ye*.5*(1-(ce-.86)/.14)+4e-4,null,.92);ae.pts.forEach((ce,_e)=>{let Ce=_e/5*(1+We);ce.set(Us(Y)*le*Ce,-de*q*Ce*Ce+(Ce<.95?ye*.35:0),an(Y)*le*Ce)}),ae.update(),E.push(ae.geometry)}let Z=Qn(D.map(([X,K,Y,le,ae])=>[X*q,K*q,Y*q,le*q,ae*q]),20,4);return M.toes=new Fe($n([...E,Z]),C),M.web=new Fe(Ur(5,q*.97,Me,de,Ae),L),M.add(M.toes,M.web),o.add(M),M},F=[-1,1].map(q=>({s:q,leg:_(4,18,Me=>fe(.05,.0165,et(Me,0,.8)),.007,[.18,.15]),foot:V(.158,.48,.12,.0098,.1,.13,[[-.1,.02,.02,.02,.03],[-.05,.02,.085,.075,.095],[.08,.02,.085,.07,.125],[.26,.01,.06,.05,.15],[.42,-.01,.03,.03,.12],[.5,-.02,.008,.008,.06]])})),H=[-1,1].map(q=>({s:q,leg:_(4,16,Me=>fe(.026,.0115,et(Me,0,.85)),.006,[.12,.1]),foot:V(.043,.55,.62,.004,.26,.7,[[-.16,.02,.04,.04,.06],[-.08,.02,.15,.14,.19],[.12,0,.14,.12,.25],[.34,-.06,.1,.09,.22],[.44,-.1,.02,.02,.1]])})),k=new at,G=$e({fd:Ct,f:"float n=fbm(vec3(vUv.x*5.,vL.x*60.,vL.z*60.));alb=mix(vec3(.075,.062,.045),vec3(.17,.15,.115),n);float cut_=smoothstep(.030,.018,vUv.y)*step(.5,vX.x+1.);alb=mix(alb,vec3(.52,.40,.22),cut_);N=bump(N,vW,.0016*n,1.);gl=.15;"}),B=$e({f:"alb=vec3(.060,.040,.028);gl=.2;"}),ie=new Ft(6,60,12,q=>fe(.0125,.0035,q)*(q<.03?fe(.35,1,q/.03):1),G);[[0,0,0],[-.17,.01,.028],[-.35,-.004,.044],[-.53,.02,.078],[-.72,.03,.088],[-.92,.062,.12]].forEach((q,Me)=>ie.pts[Me].set(...q)),ie.update(),k.add(ie);let Q=[];for(let q=0;q<9;q++){let Me=.3+.075*q,de=q*2.4,ye=ie.curve.getPoint(Me,re()),We=fe(.26,.12,(Me-.3)/.7),Ae=new Ft(3,14,6,E=>fe(.003,.0011,E),B),D=re(-.8,.5*an(de)+.12,.5*Us(de)).normalize();Ae.pts[0].copy(ye),Ae.pts[1].copy(ye).addScaledVector(D,We*.5).add(re(-.02,.01,0)),Ae.pts[2].copy(ye).addScaledVector(D,We).add(re(-.05,.012,0)),Ae.update(),k.add(Ae);for(let E=0;E<5;E++){let M=new kt(1,1,6,4),P=M.attributes.position,Z=O(.04,.062);for(let K=0;K<P.count;K++){let Y=P.getX(K)+.5,le=P.getY(K)*2,ae=.36*Z*Math.pow(an(Wi*Ja(1,.04+Y*.95)),.72);P.setXYZ(K,Y*Z,.1*Z*le*le-.16*Z*Y*Y,le*ae)}let X=new pt().makeRotationFromEuler(new un(O(-.7,.7),Wi+O(-1,1),O(-.4,.4),"YZX")).setPosition(Ae.curve.getPoint(.28+.18*E,re()));M.applyMatrix4(X),M.computeVertexNormals(),Q.push(M)}}let J={uLeaf:{value:re(.05,.092,.018)}},ee=new Fe($n(Q),$e({uniforms:J,fd:"uniform vec3 uLeaf;",vd:"",v:"vec3 q=p;q.y+=.006*sin(uTime*5.+p.x*30.);P=(M*vec4(q,1.)).xyz;",f:"float r=abs(vUv.y-.5);alb=uLeaf*(.75+.5*fbm(vL*60.));alb=mix(alb,uLeaf*1.7,smoothstep(.05,.01,r)*.5);tr=uLeaf*.55;gl=.25;"}));k.add(ee),k.position.set(.386-y,-.046,0),c.add(k),k.visible=!1;let te=new Ft(6,48,16,q=>(.0165+.0016*an(q*31)+.0012*an(q*53+1))*(q<.08?.45+.55*Math.sqrt(q/.08):q>.88?.25+.75*Math.sqrt((1-q)/.12):1),$e({fd:Ct,f:"vec2 h=vec2(vUv.x*5.,vUv.y*11.);h.x+=.5*mod(floor(h.y),2.);float n=fbm(vL*55.),d=length((fract(h)-.5)*vec2(1.,1.5))+.25*(n-.5),sc=smoothstep(.30,.20,d);alb=mix(vec3(.095,.062,.034),vec3(.045,.030,.018),sc)*(.55+.9*n);N=bump(N,vW,.0022*n-.0016*sc,1.);gl=.15;"}));[[.01,-.004,-.115],[.012,.002,-.06],[0,0,0],[-.008,-.007,.055],[-.004,-.002,.105],[-.022,.01,.15]].forEach((q,Me)=>te.pts[Me].set(...q));for(let q=0;q<11;q++){let Me=te.curve.getPoint(.1+.078*q,re()),de=O(.035,.085),ye=new Ft(4,10,5,Ae=>fe(.0013,4e-4,Ae),B),We=O(-.7,.7);ye.pts.forEach((Ae,D)=>Ae.set(Me.x-de*D/3*.8,Me.y-.012-de*(D/3)**1.4*.55,Me.z+We*de*D/3)),ye.update(),te.add(ye)}te.update(),te.position.set(.398-y,-.046,0),c.add(te),te.visible=!1,pn(o,0,1),g.layers.enable(2),d.layers.enable(2),o.visible=!1;let N={L:.55,group:o,hidden:!0,pos:re(9,-1,-3),yaw:0,pitch:0,roll:0,v:0,w:0,pv:0,m:"away",t:0,stroke:0,air:1,plan:[],n:0,hp:0,hy:0,wag:0,tp:0,tw:0,arch:0,dig:0,top:0,fold:1,kick:0,scareT:0,rear:{L:.5,pos:re(0,50,0),hidden:!0}},ge={cross:q=>[["swim",re(q*.75,-1.1,-1.72)],["swim",re(-q*.1,-1.32,-1.58)],["swim",re(-q*.9,-1.02,-1.85)]],carry:q=>[["swim",re(q*.7,-.92,-1.8)],["swim",re(-q*.25,-1.06,-1.62)],["swim",re(-q*1,-1.12,-1.95)]],dig:q=>{let Me=i.here.nest?.85:q*.42;return[["swim",re(Me+q*.8,-1.35,-2.45)],["swim",re(Me,0,-2.72)],["dig",O(7,10)],["swim",re(Me-q*.95,-1.15,-1.95)]]},surface:q=>[["float",re(q*.3,0,-1.72)],["dive"],["swim",re(-q*.5,-1.05,-1.72)]],slap:q=>[["float",re(q*.22,0,-1.78)],["slap"],["swim",re(-q*.45,-1.1,-1.8)]]},$=()=>i.iced?{carry:.6,cross:.25,dig:.15}:i.autumn?{carry:.6,surface:.15,dig:.15,cross:.1}:{surface:.3,dig:.3,cross:.25,carry:.11,slap:.04},j=()=>{let q=Math.random();for(let[Me,de]of Object.entries($()))if((q-=de)<0)return Me;return"cross"},oe=()=>{let q=N.plan.shift();if(N.t=0,!q){N.m="leave";return}N.m=q[0],q[1]?.isVector3?N.to=q[1]:N.T=q[1]},we=q=>{let Me=N.s=q==="dig"&&i.here.nest||Math.random()<.5?1:-1,de=ge[q](Me),ye=de[0][1].z-.12,We=de[0][0]==="float";N.kind=q,N.plan=de,N.pos.set(Me*i.edge(ye,.55),We?-.075:de[0][1].y-.05,ye),N.yaw=Me>0?Wi:0,N.pitch=N.roll=N.w=N.pv=0,N.v=.5,N.air=We?1:.45,N.top=We?1:0,N.fast=0,N.hidden=!1,o.visible=!0,k.visible=q==="carry",k.scale.z=Me>0?-1:1,ee.visible=i.leafy,J.uLeaf.value.set(...i.autumn?[.2,.125,.02]:[.05,.092,.018]),te.visible=!1,oe()},ve=()=>{N.m="away",N.hidden=!0,o.visible=!1,N.pos.set(9,-1,-3)};N.away=ve,N.call=q=>{if(N.m!=="away")return;let Me=Object.keys($());we(q||Me[N.n++%Me.length])},N.startle=()=>{N.m==="float"?(N.plan=[["swim",re(-N.s*.45,-1.1,-1.8)]],N.m="slap",N.t=0,N.fast=1):["away","slap","dive","leave"].includes(N.m)||(N.fast=1,N.plan=[],oe())};let ze=re(),Pe=new De,U=(q,Me,de,ye)=>{let We=Ie((q-mi)/(No-mi),0,1)*(jn-1),Ae=Ja(jn-2,We|0),D=We-Ae,E=fe(t[Ae].x,t[Ae+1].x,D),M=fe(t[Ae].y,t[Ae+1].y,D),P=-Me*an(E),Z=Me*Us(E);return ye.set(P*Us(M)+de*an(M),Z,-P*an(M)+de*Us(M)).add(ze.copy(e[Ae]).lerp(e[Ae+1],D))};function Ye(q,Me){let de=(No-mi)/(jn-1),ye=Math.round(-mi/de),We=Ae=>{let D=t[Ae].x,E=t[Ae].y;return ze.set(Us(D)*Us(E),an(D),-Us(D)*an(E))};for(let Ae=0;Ae<jn;Ae++){let D=mi+Ae*de;t[Ae].set(q(D),Me(D))}e[ye].set(mi+ye*de,0,0);for(let Ae=ye+1;Ae<jn;Ae++)e[Ae].copy(e[Ae-1]).addScaledVector(We(Ae).add(We(Ae-1).clone()).normalize(),de);for(let Ae=ye-1;Ae>=0;Ae--)e[Ae].copy(e[Ae+1]).addScaledVector(We(Ae).add(We(Ae+1).clone()).normalize(),-de)}N.step=q=>{if(N.m==="away"){Math.random()<q/3600*fe(1/10,1/3,et(i.dark,.3,.7))*(i.iced?.5:1)&&we(j());return}N.t+=q;let Me=null,de=.64,ye=null,We=1.05,Ae=0,D=0,E=0,M=0,P=0,Z=.95,X=.35;if(N.fast&&(de=1.25,We=2.1,Z=1.8),N.m==="float")P=1,de=N.fast?.9:.46,We=1.25,Me=N.to,ye=.02,Ae=.26,E=.04,(N.pos.x-N.to.x)*N.s<0&&oe();else if(N.m==="slap"){if(P=1,de=.3,ye=.02,Ae=.2,E=N.t<.42?1.25*et(N.t,0,.34):-.45,X=.05,N.t>.47&&!N.hit){N.hit=1;let z=U(-.66,0,0,On).applyMatrix4(a.matrixWorld);on(z.x,z.z,5),on(z.x+.1,z.z-.05,3);for(let pe=0;pe<110;pe++){let Se=O();i.fx.add(re(z.x+O(-.16,.16),-.03-.34*Se*Se,z.z+O(-.1,.1)),re(O(-.3,.3),O(-1.3,-.2),O(-.2,.2)),.0062*O(.3,1.5),12,0)}i.scare(re(z.x,-.1,z.z),1.9)}N.t>.62&&(N.hit=0,N.m="dive",N.t=0,N.fast=1)}else if(N.m==="dive")de=N.fast?1.3:.85,We=1.7,ye=-.95*(1-.35*et(N.t,.9,1.5)),Ae=-.35*(1-et(N.t,.5,1.2)),E=.25*(1-et(N.t,.3,1)),N.dove||(N.dove=1,on(N.pos.x,N.pos.z,2.6),i.fx.bubbles(re(N.pos.x,-.08,N.pos.z),34,.15,.005)),N.t>1.5&&(N.dove=0,oe());else if(N.m==="swim")Me=N.to,N.plan[0]?.[0]==="dig"&&(Me.y=rt(Me.x,Me.z)+.3,N.pos.distanceTo(Me)<.45&&(de=.34)),(N.pos.distanceTo(Me)<.24||(N.pos.x-Me.x)*N.s<-.05||N.t>14)&&oe();else if(N.m==="dig"){de=0,M=1,We=.55,ye=-.52,Ae=-.34+.07*an(N.t*5.2),D=.22*an(N.t*1.7),E=.2;let z=U(.43,-.02,0,On).applyMatrix4(a.matrixWorld),pe=rt(z.x,z.z);N.pos.y+=Ie(pe+.012-z.y,-.4,.4)*Ge(q,.5),N.t>.8&&O()<q*13&&i.fx.silt(re(z.x+O(-.08,.08),pe+.02,z.z+O(-.05,.08)),1,.095),O()<q*1.2&&i.fx.bubbles(z,2,.02,.002),N.t>N.T-1.2&&!te.visible&&!k.visible&&(te.visible=!0,i.fx.silt(re(z.x,pe+.02,z.z),7,.07)),N.t>N.T&&oe()}else if(Me=Ah.set(-N.s*i.edge(-2.3,1.6),N.kind==="dig"?-.8:-1,-2.3).clone(),z0(N.pos.x)>i.edge(N.pos.z,.95)||N.t>25)return ve();let K=N.yaw,Y=ye??0;Me&&(On.copy(Me).sub(N.pos),K=S_(-On.z,On.x),ye===null&&(Y=Ie(T_(Ie(On.y/U0(.05,On.length()),-1,1)),-.7,.6)));let le=Ie(Vi(K-N.yaw)*1.7,-Z,Z);N.w+=(le-N.w)*Ge(q,.35),N.yaw+=N.w*q,N.pv+=((Y-N.pitch)*3-N.pv)*Ge(q,.18),N.pitch+=N.pv*q,N.roll+=(Ie(-N.w*.3,-.45,.45)*(1-P)-N.roll)*Ge(q,.4);let ae=P||N.fast?1:0;N.alt=fe(N.alt??ae,ae,Ge(q,.3)),N.stroke+=We*q;let ce=N.stroke%1,_e=ce<.36?an(ce/.36*Wi):0;N.v+=(de*(N.alt>.5?1:.72+1.15*_e)-N.v)*Ge(q,.24),Fo(N.yaw,N.pitch,Ka),N.pos.addScaledVector(Ka,N.v*q),N.top+=(P-N.top)*Ge(q,.2),P?N.pos.y+=(-.075+.005*an(N.t*2.1)-N.pos.y)*Ge(q,.3):(Gi(N.pos,M?.08:.15,Ah,N.m==="dive"?-.12:.02),N.pos.addScaledVector(Ah,Ja(1,q*5)));let Ce=(z,pe,Se)=>N[z]+=(pe-N[z])*Ge(q,Se);Ce("hp",Ae+Ie(N.pv*.25,-.3,.3),.25),Ce("hy",D+Ie(N.w*.35,-.4,.4)+(M?0:.07*an(N.t*1.1+N.s)),.3),Ce("tp",E+Ie(N.pv*.5,-.4,.4),Ja(X,.12)),Ce("wag",P||M?.03:.17*Ja(1,N.v/.6),.5),Ce("tw",Ie(-N.w*.55,-.6,.6),.25),Ce("arch",(P?.06:.13)+(1-N.alt)*.13*_e+M*.26,.15),Ce("dig",M,.4),Ye(z=>z>0?N.hp*et(z,.08,.25):N.arch*et(-z,.02,.4)-N.tp*et(-z,.44,.6)+.22*N.tp*et(-z,.6,.82)+N.wag*et(-z,.4,.74)*an(N.stroke*2*Wi+.4-5*(-z-.42)),z=>z>0?N.hy*et(z,.06,.25):N.tw*.55*et(-z,0,.42)+N.tw*et(-z,.45,.8)),ja(a,N.pos,N.yaw,N.pitch,N.roll),U(y,0,0,c.position);let Le=(y-mi)/(No-mi)*(jn-1)|0;c.rotation.set(0,t[Le].y,t[Le].x,"YZX"),a.updateMatrixWorld();let xe=(z,pe,Se,Re)=>U(pe,Se,Re,z).applyMatrix4(a.matrixWorld),Je=(z,pe,Se,Re,be)=>{let me=Ie((pe-mi)/(No-mi),0,1)*(jn-1)|0;z.quaternion.copy(a.quaternion).multiply(Oe.setFromEuler(Ue.set(0,t[me].y,t[me].x,"YZX"))).multiply(Oe.setFromEuler(Ue.set(be,Se,Re,"YZX")))};for(let{s:z,leg:pe,foot:Se}of F){let Re=(N.stroke+(z>0?.5*N.alt:0))%1,be=Re<.36,me=be?Re/.36:Re<.58?1:1-et(Re,.58,1),Xe=be?.5-.5*Us(me*Wi):me,tt=M?.35:1,ht=fe(.55,Xe,tt),vt=be?1:Re<.58?.62:.34,vi=be?an(me*Wi):0,ni=fe(-.225,-.475,ht),hl=fe(-.15,-.07,ht)-.03*N.top*(1-ht),vs=z*(fe(.1,.092,ht)+.042*vi);xe(pe.pts[0],-.265,-.03,z*.058),xe(pe.pts[1],fe(-.232,-.305,ht),fe(-.078,-.062,ht),z*.08),xe(pe.pts[2],fe(-.232,-.385,ht),fe(-.118,-.072,ht),z*(.096+.02*vi)),xe(pe.pts[3],ni,hl,vs),pe.up.set(0,1,0).applyQuaternion(a.quaternion),pe.update(),Se.position.copy(pe.pts[3]),Je(Se,ni,Wi+z*.16,fe(be?-1.35:-.7,.06,ht),z*(be?.2:.55)),Se.scale.set(1,1,vt),Ce("kick",_e,.1)}for(let{s:z,leg:pe,foot:Se}of H){let Re=N.dig,be=.5+.5*an(N.t*12+(z>0?Wi:0)),me=te.visible&&!M?1:0,Xe=fe(fe(.238,.3,me),fe(.31,.4,be),Re),tt=fe(fe(-.099,-.094,me),fe(-.15,-.1,be),Re),ht=z*fe(fe(.029,.042,me),.038,Re);xe(pe.pts[0],.075,-.045,z*.062),xe(pe.pts[1],fe(.105,.12,Re),fe(-.07,-.1,Re),z*.072),xe(pe.pts[2],fe(.18,.22,Re),fe(-.092,-.138,Re),z*fe(.056,.058,Re)),xe(pe.pts[3],Xe,tt,ht),pe.update(),Se.position.copy(pe.pts[3]),Je(Se,Xe,z*.15,fe(-.1,-.9,Re),0),Se.scale.set(1,1,fe(.62,1,Re))}if(N.rear.pos.copy(xe(Ah,-.38,0,0)),N.rear.hidden=!1,P?N.air=1:(N.air=U0(.05,N.air-q*.055),O()<q*(2+34*N.air*N.air)&&(xe(On,O(-.42,.3),O(.05,.1),O(-.09,.09)),i.fx.add(On,re(Ka.x*.15,.1,Ka.z*.15),O(9e-4,.003),9,0)),N.t%5.5<q&&N.m!=="dig"&&i.fx.bubbles(xe(On,.43,0,0),5,.012,.003)),n.uAir.value=N.air,n.uPh.value.x=(n.uPh.value.x+q*(4+9*N.v))%(2*Wi),n.uPh.value.y=.001+.0022*N.kick,P&&O()<q*2.2&&on(N.pos.x+Ka.x*O(-.4,.35),N.pos.z,.9),(N.scareT-=q)<0){N.scareT=.35,xe(On,.3,0,0),(!M||N.t<1)&&(i.fry.scare(On,.42),i.perch.scare(On,.5));for(let z of i.bass)z.pos.distanceTo(On)<.5&&!(z.shy>i.t)&&(z.shy=i.t+4,z.flee(On,.4))}};let Oe=new Nn,Ue=new un;return N}var{sin:ot,cos:vn,PI:gt,hypot:Eh,max:ko,min:fs,exp:A_,abs:zs,sqrt:pS,atan2:Oo,pow:Qa,sign:O0}=Math,yt=re(),In=re(),Ai=re();function Qn(i,e=36,t=6,n=1){let s=[],r=[],o=[],a=[],c=(f,u,m,h,v)=>.5*(2*u+(m-f)*v+(2*f-5*u+4*m-h)*v*v+(3*u-f-3*m+h)*v**3);for(let f=0;f<i.length-1;f++)for(let u=0;u<t;u++)a.push(i[0].map((m,h)=>c(i[ko(0,f-1)][h],i[f][h],i[f+1][h],i[fs(i.length-1,f+2)][h],u/t)));a.push(i.at(-1)),a.forEach(([f,u,m,h,v],p)=>{for(let g=0;g<e;g++){let d=g/e*2*gt,y=vn(d),b=ot(d);s.push(f,u+(y>0?m*Qa(y,n):-h*Qa(-y,n)),ko(v,0)*O0(b)*Qa(zs(b),n)),r.push(p/(a.length-1),1-zs(d/gt-1))}if(p)for(let g=0;g<e;g++){let d=(p-1)*e+g,y=(p-1)*e+(g+1)%e;o.push(d,y,d+e,y,y+e,d+e)}});let l=new it;return l.setAttribute("position",new Ne(s,3)),l.setAttribute("uv",new Ne(r,2)),l.setIndex(o),l.computeVertexNormals(),l}function Ur(i,e,t,n=.15,s=.22){let r=[],o=[],a=[],c=(i-1)*8,l=6;for(let u=0;u<=c;u++)for(let m=0;m<=l;m++){let h=u/c*2-1,v=m/l,p=zs(u/8%1-.5)*2,g=e*(1-.12*h*h)*(1-s*(1-p*p)),d=h*t;r.push(vn(d)*g*v,-n*e*v*v,ot(d)*g*v),o.push(u/8,v)}for(let u=0;u<c;u++)for(let m=0;m<l;m++){let h=u*(l+1)+m,v=h+l+1;a.push(h,v,h+1,v,v+1,h+1)}let f=new it;return f.setAttribute("position",new Ne(r,3)),f.setAttribute("uv",new Ne(o,2)),f.setIndex(a),f.computeVertexNormals(),f}var Ff=(i,e,t)=>`float k=abs(fract(vUv.x+.5)-.5);float t=1.-smoothstep(.07,.17,k);alb=mix(${i},${e},t);tr=${t}*(1.-t);gl=.3;`,ja=(i,e,t,n,s=0)=>{i.position.copy(e),i.rotation.set(s,t,n,"YZX")},Fo=(i,e,t)=>t.set(vn(i)*vn(e),ot(e),-ot(i)*vn(e)),Uo=(i,e)=>$e({bulk:2,f:`float r=length(vL.xy)/.5;float h=${e};vec3 i=${i};alb=mix(vec3(.003),i,smoothstep(.0,.08,h));alb=mix(alb,vec3(.01),smoothstep(.86,.95,r));gl=.9;sil=0.;`}),zo=(i,e)=>{let t=new Fe(new ts(.5,20,14),e);return t.scale.setScalar(i*2),t};function E_(i){let e="float stripe(float x,float fw){float w=max(.06,fw);return mix(smoothstep(.5-w,.5+w,abs(fract(x)-.5)*2.),.5,smoothstep(.45,1.1,w));}",t=new at,n=new at,s=`
    float fine=fbm(vec3(vL.x*190.,vL.y*60.,vL.z*60.));`,r=$e({solid:!0,bulk:2,fd:Ct+e,f:s+`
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
    alb*=.8+.35*fine;N=bump(N,vW,.0011*fine,.8);gl=.45;sil=.10*belly;`});n.add(new Fe(Qn([[-.33,.012,.004,.004,.018],[-.29,.008,.014,.016,.05],[-.22,0,.052,.044,.078],[-.12,0,.078,.072,.102],[0,0,.086,.088,.112],[.11,0,.08,.084,.102],[.19,.006,.064,.064,.078],[.245,.016,.044,.044,.05],[.27,.022,.03,.03,.034]],44,7),r));for(let p of[-1,1]){let g=new Fe(Qn([[-.26,.04,.006,.006,.01],[-.16,.036,.034,.03,.016],[0,.026,.048,.044,.018],[.12,.022,.042,.038,.016],[.18,.02,.016,.016,.008]],24,6),r);g.position.z=p*.088,g.rotation.x=-p*.3,n.add(g)}let o=$e({bulk:2,fd:Ct+e,f:s.replace(/vL/g,"vW")+`
    vec3 black=vec3(.010,.016,.014),white=vec3(.74,.73,.68);alb=black;
    float a=vUv.x,t=vUv.y;float ring=stripe(a*34.,min(fwidth(a*34.),.5));
    float col=smoothstep(.40,.43,t)*smoothstep(.62,.59,t)*smoothstep(.06,.12,abs(a-.0))*smoothstep(.06,.12,1.-a);alb=mix(alb,mix(black,white,ring),col);
    float thr=smoothstep(.76,.78,t)*smoothstep(.84,.82,t)*smoothstep(.36,.40,a)*smoothstep(.64,.60,a);alb=mix(alb,mix(black,white,ring),thr);
    float base=smoothstep(.16,.0,t);alb=mix(alb,mix(black,white,stripe(a*40.,min(fwidth(a*40.),.5))),base*smoothstep(.2,.3,a)*smoothstep(.8,.7,a));
    gl=.6;sil=.05;`}),a=new Ft(5,30,20,p=>fe(.052,.03,et(p,0,.55))+.004*et(p,.8,1),o),c=new at;c.add(new Fe(Qn([[-.05,0,.012,.012,.012],[-.04,.002,.03,.026,.025],[-.012,.005,.036,.031,.029],[.018,.003,.031,.026,.024],[.04,-.002,.018,.017,.014],[.05,-.004,.012,.012,.009]],28,5),$e({bulk:2,f:"alb=vec3(.010,.017,.014);gl=.7;"}))),c.add(new Fe(Qn([[.036,-.004,.015,.014,.01],[.065,-.005,.011,.01,.0072],[.095,-.006,.0066,.007,.0045],[.118,-.007,.0026,.0034,.002],[.126,-.0074,4e-4,6e-4,4e-4]],18,4),$e({bulk:2,f:"alb=vec3(.016,.017,.018);alb=mix(alb,vec3(.002),smoothstep(.0012,.0,abs(vL.y+.006)));gl=.6;"})));let l=Uo("vec3(.42,.018,.010)","r-.42");for(let p of[-1,1]){let g=zo(.0062,l);g.position.set(.018,.008,p*.0215),p<0&&(g.rotation.y=gt),c.add(g)}let f=$e({f:Ff("vec3(.05,.05,.045)","vec3(.022,.024,.024)","vec3(.10,.085,.06)")}),u=$e({bulk:2,f:"alb=vec3(.03,.032,.03);gl=.3;"}),m=[-1,1].map(p=>{let g=new Ft(4,14,10,y=>fe(.013,.0062,y),u,.45),d=new Fe(Ur(3,.105,.52),f);return t.add(g,d),{s:p,leg:g,foot:d}});t.add(n,a,c),pn(t,0,1),n.children[0].layers.enable(2),t.visible=!1;let h={L:.75,group:t,hidden:!0,pos:re(9,0,-3),yaw:0,pitch:0,roll:0,v:0,w:0,m:"away",t:0,T:O(45,90),stroke:0,face:0,look:0,reach:0,near:!1},v=(p,g=9)=>{h.m=p,h.T=g,h.t=0};return h.call=()=>{h.m==="away"&&(h.T=0)},h.step=p=>{h.t+=p;let g=0,d=h.yaw,y=0,b=0,x=0,A=0,T=.035,R=1;if(h.m==="away"){if(h.hidden=!0,t.visible=!1,i.here.loon&&h.t>h.T&&i.dark<.75){h.s=O()<.5?-1:1;let Q=O(-1.55,-2);h.pos.set(h.s*i.edge(Q,.6),.035,Q),h.yaw=h.s>0?gt:0,h.pitch=0,h.stop=h.s*O(.15,.7),h.peeks=1+(O()*2|0),v("swim",40),t.visible=!0,h.hidden=!1,h.under=!1}return}if(h.m==="swim")g=.34,b=1,d=h.s>0?gt:0,d+=.12*ot(h.t*.8),(h.pos.x-h.stop)*h.s<0&&v("peer",O(3.5,5.5));else if(h.m==="peer")g=.05,b=.35,x=et(h.t,0,.5)*et(h.T,h.t,h.t+.5>h.T?h.T-.5:h.T),x=fs(et(h.t,0,.5),1-et(h.t,h.T-.5,h.T)),A=.9*ot(h.t*2.1),h.t>h.T&&(--h.peeks>0?(h.stop-=h.s*.35,v("swim")):v("dive",1.1));else if(h.m==="dive")g=fe(.3,1.35,et(h.t,.1,.9)),b=1.8,y=-.95*et(h.t,0,.35)*(1-.55*et(h.t,.7,1.1)),h.under=!0,h.dove||(h.dove=1,on(h.pos.x,h.pos.z,2.2),i.fx.bubbles(h.pos.clone().setY(-.05),26,.1,.005)),h.t>h.T&&(h.dove=0,h.way=0,v("hunt",O(9,14)),i.scare(h.pos,1.5,h));else if(h.m==="hunt"){if(b=1.8,R=2.6,!h.prey||h.prey.hidden){let ee=[...i.perch.fish].filter(te=>!te.hidden&&te.pos.distanceTo(h.pos)<3.2&&zs(te.pos.x)<2.6);h.prey=ee.sort((te,N)=>te.pos.distanceTo(h.pos)-N.pos.distanceTo(h.pos))[0]}let Q=h.prey&&h.t>.8?yt.copy(h.prey.pos):yt.set(-h.s*(.2+.9*ot(h.t*.7)),-1.15-.35*ot(h.t*.5),-2-.5*ot(h.t*.9));Q.sub(h.pos);let J=Q.length();d=Oo(-Q.z,Q.x),y=Ie(Math.asin(Q.y/ko(J,.01)),-.8,.7),g=1.35,h.reach+=((J<.6&&h.prey?1:0)-h.reach)*Ge(p,.08),h.prey&&J<.42&&(!h.miss&&O()<.45?(i.eat(h.prey),h.fed=1):h.miss=1,i.scare(h.pos,.9,h),J<.28&&(h.prey=null,h.miss=0)),(h.t>h.T||h.fed&&h.t>5)&&(h.fed=0,h.prey=null,v("leave",9))}else if(h.m==="leave"){b=1.8,g=1.25;let Q=yt.set(-h.s*i.edge(-4,1.5),-.7,-4).sub(h.pos);d=Oo(-Q.z,Q.x),y=.06,R=2,(zs(h.pos.x)>i.edge(h.pos.z,.8)||h.t>h.T)&&(v("away",O(150,330)),h.under=!1)}let w=Vi(d-h.yaw),S=Ie(w*2.4,-R,R);h.w+=(S-h.w)*Ge(p,.22),h.yaw+=h.w*p,h.pitch+=(y-h.pitch)*Ge(p,.28),h.roll+=(Ie(-h.w*.28,-.8,.8)*(h.under?1:0)-h.roll)*Ge(p,.3),h.stroke+=b*p;let _=h.stroke%1,C=_<.38?ot(_/.38*gt):0;h.v+=(g*(.8+.75*C*(h.under?1:.4))-h.v)*Ge(p,.2),Fo(h.yaw,h.pitch,In),h.pos.addScaledVector(In,h.v*p),h.under?(Gi(h.pos,.13,Ai,-.05),h.pos.addScaledVector(Ai,fs(1,p*8)),O()<p*(5+14*C)&&i.fx.add(yt.copy(h.pos).add(Ai.set(O(-.15,.1),O(.02,.08),O(-.07,.07))),re(In.x*.3,.1,In.z*.3),O(.0012,.0042),9,0)):h.pos.y+=(T+.004*ot(h.t*2.2)-h.pos.y)*Ge(p,.25),h.v>.9&&h.under&&i.fry.scare(h.pos,.6),!h.under&&b&&O()<p*1.4&&on(h.pos.x-In.x*.1,h.pos.z,.7),ja(n,h.pos,h.yaw,h.pitch,h.roll),n.updateMatrixWorld(),h.face+=(x-h.face)*Ge(p,.1),h.look+=(A-h.look)*Ge(p,.15);let L=h.under?0:1,V=h.face,F=h.under?1:0,H=.012*ot(h.stroke*2*gt-.6)*F,k=(Q,J,ee,te)=>Q.set(J,ee,te).applyMatrix4(n.matrixWorld),G=[fe(fe(.27,.4,V),.5+H+.05*h.reach,F),fe(fe(.235,-.055,V),.012,F)],B=[fe(fe(.29,.355,V),.385,F),fe(fe(.12,.085,V),.03,F)],ie=h.look*V;k(a.pts[0],.2,.012,0),k(a.pts[1],.275,fe(.036,.024,F),0),k(a.pts[2],B[0],B[1],.01*ie),k(a.pts[3],fe(G[0]-.01,G[0]-.045,ko(F,0)),G[1]+fe(-.028+.075*V,0,F),.02*ie),k(a.pts[4],G[0],G[1],.03*ie),(a.side||(a.side=re())).set(0,0,1).applyQuaternion(n.quaternion),a.update(),c.position.copy(a.pts[4]),c.rotation.set(h.roll,h.yaw-ie*.8,h.pitch*F+fe(0,-.55,V*(1-F)),"YZX");for(let{s:Q,leg:J,foot:ee}of m){let te=(h.stroke+(h.under||Q>0?0:.5))%1,N=te<.38,ge=N?te/.38:1-(te-.38)/.62,$=.5-.5*vn(ge*gt),j=h.under?1:.45,oe=N?1:.32,we=fe(-.17,-.3,$),ve=Q*(.075+j*.095*ot(ge*gt)+.02),ze=fe(-.085,-.02,h.under?.8:0)-(h.under?0:.05);k(J.pts[0],-.2,-.02,Q*.055),k(J.pts[1],-.235,-.04,Q*.085),k(J.pts[2],fe(-.22,we,.5),ze*.7-.01,ve*.9),k(J.pts[3],we,ze,ve),J.update(),ee.position.copy(J.pts[3]),ee.quaternion.copy(n.quaternion).multiply(new Nn().setFromEuler(new un(Q*fe(.2,1.25,j),-Q*.45*j,gt+fe(1,-.15,$)*(h.under?.7:1)*-1,"YXZ"))),ee.scale.set(1,1,oe)}},h}function C_(i){let e=new at,t=new at,n=1,s=$e({solid:!0,bulk:2,fd:Ct,f:`
    vec2 q=vL.xz*vec2(1.,1.);float r=vUv.y;
    // Scutes: a row down the middle, a row on each side and small plates along the rim
    float x=q.x*34.,z=q.y;float lane=smoothstep(.0225,.0240,abs(z));
    float a=abs(fract(x+.5*lane)-.5)*2.;float seam=max(smoothstep(.90,.96,a),smoothstep(.0022,.0010,abs(abs(z)-.0232)));
    float rim=smoothstep(.40,.42,r);float an=atan(q.y,q.x)*12./3.1416;seam=mix(seam,max(smoothstep(.88,.95,abs(fract(an)-.5)*2.),smoothstep(.02,.008,abs(r-.415))),rim);
    alb=mix(vec3(.030,.034,.018),vec3(.055,.056,.026),fbm(vL*70.));alb=mix(alb,vec3(.20,.17,.055),seam*(1.-rim)*.55);
    float arc=smoothstep(.10,.05,abs(length(vec2(fract(an)-.5,(r-.50)*5.))-.30));alb=mix(alb,vec3(.23,.030,.013),rim*arc);alb=mix(alb,vec3(.22,.030,.013),smoothstep(.0016,.0006,abs(z))*(1.-rim)*.6);
    N=bump(N,vW,-.0012*seam,1.);gl=.5;`}),r=Qn([[-.076,.002,.003,.002,.018],[-.068,.002,.013,.004,.04],[-.045,.002,.027,.006,.055],[-.01,.002,.034,.008,.06],[.03,.002,.029,.008,.054],[.058,.002,.017,.006,.039],[.072,.002,.004,.003,.018]],48,6),o=Qn([[-.066,0,.003,.003,.022],[-.05,-.004,.004,.007,.038],[0,-.005,.005,.009,.042],[.045,-.004,.004,.007,.036],[.063,-.001,.003,.003,.02]],30,5);t.add(new Fe(r,s));let a=new Fe(o,$e({bulk:2,f:"float s=max(smoothstep(.0012,.0004,abs(vL.z)),smoothstep(.93,.97,abs(fract(vL.x*30.)-.5)*2.));alb=mix(vec3(.55,.36,.055),vec3(.30,.10,.02),fbm(vL*30.)*.5);alb*=1.-.45*s;gl=.4;"}));a.position.y=-.008,t.add(a);let c=b=>$e({bulk:2,f:`alb=vec3(.026,.030,.017)*(.8+.5*fbm(vW*120.));${b}gl=.35;`}),l="float k=abs(fract(vUv.x*7.)-.5);alb=mix(alb,vec3(.55,.42,.045),smoothstep(.13,.07,k)*.9);",f=new Ft(4,18,14,b=>fe(.0135,.0105,b),c(l)),u=new at;u.add(new Fe(Qn([[-.012,0,.009,.009,.0095],[0,.001,.0112,.0095,.0112],[.012,.001,.0095,.0085,.0095],[.021,-5e-4,.006,.0065,.0062],[.0255,-.001,.002,.003,.0025]],22,5),$e({bulk:2,f:"alb=vec3(.026,.030,.017);float s=smoothstep(.0016,.0008,abs(vL.y+.0008-.12*vL.x))+smoothstep(.0014,.0006,abs(vL.y+.0052));alb=mix(alb,vec3(.58,.44,.05),clamp(s,0.,1.)*step(vL.x,.013));vec2 q=(vL.xy-vec2(-.004,.0045))/vec2(.0055,.0025);alb=mix(alb,vec3(.62,.46,.05),smoothstep(1.1,.8,length(q)));gl=.5;"})));let m=Uo("vec3(.50,.40,.06)","max(r-.40,abs(vL.y)*2.-.9*step(.86,abs(vL.x)*2.))");for(let b of[-1,1]){let x=zo(.0029,m);x.position.set(.0115,.0036,b*.0082),b<0&&(x.rotation.y=gt),u.add(x)}let h=c("float k=smoothstep(.10,.05,abs(vUv.x-.25));alb=mix(alb,vec3(.24,.034,.014),k*.8);"),v=$e({f:Ff("vec3(.045,.045,.024)","vec3(.028,.032,.018)","vec3(.10,.07,.03)")}),p=[[.046,.036,1,0,.034],[.046,-.036,1,.5,.034],[-.046,.034,0,.5,.036],[-.046,-.034,0,0,.036]].map(([b,x,A,T,R])=>{let w=new Ft(3,10,12,_=>fe(A?.0125:.0135,.0085,_),h,.8),S=new Fe(Ur(5,A?.024:.032,.62,.1,.12),v);return e.add(w,S),{x:b,z:x,s:O0(x),front:A,ph:T,len:R,t:w,f:S}}),g=new Fe(Qn([[-.105,-.004,6e-4,6e-4,6e-4],[-.09,-.003,.0024,.0024,.0024],[-.066,0,.006,.006,.006]],12,4),h);t.add(g),e.add(t,f,u),pn(e,0,1),t.children[0].layers.enable(2),e.visible=!1,e.scale.setScalar(n);let d={L:.17,group:e,hidden:!0,pos:re(9,-1,-3),yaw:0,pitch:0,roll:0,v:0,w:0,m:"away",t:0,T:O(20,45),p:0,ext:1,hy:0};d.call=()=>{d.m==="away"&&(d.T=0)};let y=(b,x=20)=>{d.m=b,d.T=x,d.t=0};return d.sleep=()=>{d.m="sleep",d.t=0,d.pos.set(.98,0,-1.72),d.pos.y=rt(d.pos.x,d.pos.z)+.01,d.yaw=2.5,d.pitch=-.05,d.v=0,d.hidden=!1,e.visible=!0},d.step=b=>{if(d.m==="sleep"&&d.still)return;d.still=d.m==="sleep"&&d.t>2,d.t+=b;let x=0,A=.25,T=.25,R=null,w=null,S=0,_=0;if(d.m==="away"){if(d.hidden=!0,e.visible=!1,i.here.turtle&&d.t>d.T&&i.dark<.8){let G=d.s=O()<.5?-1:1,B=O(-1.5,-2);d.pos.set(G*i.edge(B,.15),O(-1.3,-.9),B),d.yaw=G>0?gt:0,d.way=[re(G*.75,-1,-1.65),re(G*.1,-.55,-1.35)],d.plan=["breathe","down","walk","go","exit"],y("go"),e.visible=!0,d.hidden=!1}return}if(d.m==="sleep")A=0,T=0,w=-.05;else if(d.m==="go"){if(R=d.way[0],x=.22,A=1.15,T=1,d.pos.distanceTo(R)<.12||d.t>22){if(d.way.shift(),d.t=0,!d.way.length){let G=d.plan.shift();if(G==="breathe")d.way=[re(d.pos.x-d.s*.12,-.05,d.pos.z-.1)],y("rise");else if(G==="down"){let B=O(-.7,.7),ie=O(-1.5,-1.9);d.way=[re(B,rt(B,ie)+.07,ie)],y("go")}else G==="walk"?y("walk",O(12,22)):G==="go"?(d.way=[re(-d.s*.6,-1.2,-1.7)],y("go")):(d.way=[re(-d.s*i.edge(-2.2,.4),-1,-2.2)],d.end=1,y("go"));if(G==="exit")d.last=1;else if(d.last){d.last=0,d.way=null,y("away",O(90,220));return}}if(d.last&&!d.way?.length){d.last=0,y("away",O(90,220));return}}if(d.last&&zs(d.pos.x)>i.edge(d.pos.z,.2)){d.last=0,y("away",O(90,220));return}}else if(d.m==="rise")R=d.way[0],x=.16,A=.9,T=.8,(d.pos.y>-.075||d.t>15)&&(on(d.pos.x,d.pos.z,.7),y("breathe",O(6,11)));else if(d.m==="breathe")w=.42,A=.28,T=.3,S=1,d.pos.y+=(-.052-d.pos.y)*Ge(b,.5),d.t>d.T&&(i.fx.bubbles(d.pos.clone().addScaledVector(Fo(d.yaw,.4,re()),.1),5,.012,.0022),d.way=[re(d.pos.x-d.s*.3,-.6,d.pos.z-.1)],y("go"));else if(d.m==="walk"){let G=rt(d.pos.x,d.pos.z);d.pos.y+=(G+.036-d.pos.y)*Ge(b,.4),w=-.04;let B=ot(d.t*.7)>.35;x=B?0:.045,A=B?0:.8,T=.55,_=-.6,R=re(d.pos.x-d.s*.4,d.pos.y,d.pos.z+.15*ot(d.t*.4)),!B&&O()<b*1.3&&i.fx.silt(re(d.pos.x,G+.005,d.pos.z),1,.022),d.t>d.T&&(d.way=[re(d.pos.x-d.s*.4,-1.2,-1.6)],y("go"))}let C=d.yaw,L=0;R&&(yt.copy(R).sub(d.pos),C=Oo(-yt.z,yt.x),L=Ie(Math.asin(yt.y/ko(.01,yt.length())),-.6,.7)),w!==null&&(L=w);let V=Ie(Vi(C-d.yaw)*1.8,-1,1);d.w+=(V-d.w)*Ge(b,.4),d.yaw+=d.w*b,d.pitch+=(L-d.pitch)*Ge(b,.6),d.roll+=(Ie(-d.w*.25,-.4,.4)+.05*ot(d.p*2*gt)-d.roll)*Ge(b,.3),d.v+=(x-d.v)*Ge(b,.5),d.p+=A*b,Fo(d.yaw,d.pitch,In),d.pos.addScaledVector(In,d.v*b),d.m!=="walk"&&d.m!=="sleep"&&(Gi(d.pos,.06,Ai,-.03),d.pos.addScaledVector(Ai,fs(1,b*6))),d.m!=="sleep"&&(d.pos.y+=.006*ot(d.p*4*gt)*b),ja(t,d.pos,d.yaw,d.pitch,d.roll),t.updateMatrixWorld();let F=(G,B,ie,Q)=>G.set(B,ie,Q).applyMatrix4(t.matrixWorld);d.hy+=(.035*S+_*.02-d.hy)*Ge(b,.4);let H=.01*ot(d.age=(d.age||0)+b*.9),k=d.m==="sleep"?.03:0;F(f.pts[0],.05-k,0,0),F(f.pts[1],.07-k,.002+d.hy*.3,H*.4),F(f.pts[2],.08-k,.003+d.hy*.7,H*.8),F(f.pts[3],.09-k,.003+d.hy,H),f.up.set(0,1,0).applyQuaternion(t.quaternion),f.update(),u.position.copy(f.pts[3]),u.rotation.set(d.roll,d.yaw-H*8,d.pitch+d.hy*5,"YZX");for(let G of p){let B=(d.p+G.ph)%1,ie=B<.45?B/.45:1-(B-.45)/.55,Q=.5-.5*vn(ie*gt),J=B<.45,ee=T,te=G.front?fe(.9,-.75,Q)*ee+.15*(1-ee):fe(.25,-1.25,Q)*ee-.5*(1-ee),N=G.x+ot(te)*G.len,ge=G.z+G.s*vn(te)*G.len,$=(J?-.012:.004)*ee-.008;F(G.t.pts[0],G.x*.8,-.002,G.z*.82),F(G.t.pts[1],fe(G.x,N,.55),$*.3,fe(G.z,ge,.62)),F(G.t.pts[2],N,$,ge),G.t.update(),G.f.position.copy(G.t.pts[2]),G.f.quaternion.copy(t.quaternion).multiply(new Nn().setFromEuler(new un(J?G.s*1.1*ee:G.s*.15,-G.s*(gt/2-te*.8)+(G.front?0:-G.s*.5),0,"YXZ"))),G.f.scale.set(1,1,J?1:.5)}},d}function R_(i){let e=new at,t=new at,n=.062,s="float n=fbm(vL*60.);float up=vUv.y;vec3 back=mix(vec3(.055,.075,.018),vec3(.10,.13,.03),n),belly=mix(vec3(.56,.52,.34),vec3(.26,.25,.13),smoothstep(.45,.65,fbm(vL*42.)));alb=mix(back,belly,smoothstep(.52,.72,up+.08*(n-.5)));";t.add(new Fe(Qn([[-.066,.002,.006,.006,.01],[-.05,.004,.018,.016,.026],[-.015,.003,.024,.024,.036],[.018,.002,.022,.021,.035],[.044,.001,.017,.012,.029],[.06,-.001,.009,.007,.017],[.067,-.002,.002,.003,.005]],32,6),$e({solid:!0,bulk:2,fd:Ct,f:s+"float ear=length((vL.xy-vec2(.021,.009))/vec2(.0085,.0085));alb=mix(alb,vec3(.085,.075,.026),smoothstep(1.,.86,ear)*step(.02,abs(vL.z)));alb*=1.-.4*smoothstep(.10,.03,abs(ear-1.));N=bump(N,vW,.0012*n,.8);gl=.6;"})));let r=Uo("vec3(.50,.36,.07)*(.7+.5*fbm(vL*20.))","max(abs(vL.x)*1.1,abs(vL.y)*1.9)-.22");for(let h of[-1,1]){let v=zo(.0082,r);v.position.set(.034,.019,h*.0195),v.rotation.y=h<0?gt:0,t.add(v)}let o=$e({solid:!0,bulk:2,f:"float n=fbm(vW*70.);alb=mix(vec3(.06,.08,.02),vec3(.12,.14,.04),n);float bar=smoothstep(.62,.75,sin(vUv.y*24.));alb=mix(alb,vec3(.025,.032,.010),bar*.7*step(abs(vUv.x-.5),.42)+0.);alb=mix(alb,vec3(.42,.38,.20),smoothstep(.36,.46,abs(vUv.x-.5))*.0+.06);alb*=.72;gl=.5;"}),a=$e({f:Ff("vec3(.10,.10,.035)","vec3(.07,.08,.022)","vec3(.24,.18,.05)")}),c=[-1,1].map(h=>{let v=new Ft(6,34,12,g=>g<.42?fe(.0125,.0105,zs(g-.15)/.27)+.003*ot(g/.42*gt):g<.78?fe(.0078,.0044,(g-.42)/.36)+.0032*ot((g-.42)/.36*gt):.004,o),p=new Fe(Ur(5,.052,.55,.08,.16),a);return e.add(v,p),{s:h,t:v,f:p}}),l=[-1,1].map(h=>{let v=new Ft(4,14,10,g=>fe(.0065,.0038,g),o),p=new Fe(Ur(4,.017,.8,.1,.7),a);return e.add(v,p),{s:h,t:v,f:p}});e.add(t),pn(e,0,1);let f=[[-.6,-1.55,.5],[-1.35,-1.95,-.4],[1.18,-1.75,2.4],[-.15,-1.95,1.2]],u={L:.13,group:e,pos:re(f[0][0],-.012,f[0][1]),yaw:f[0][2],pitch:.5,roll:0,v:0,w:0,m:"float",t:0,T:O(25,45),k:1,spot:f[0],kick:9},m=(h,v=20)=>{u.m=h,u.T=v,u.t=0};return u.call=()=>{(u.m==="float"||u.m==="hide")&&(u.T=0)},u.flee=()=>{u.m==="float"&&(u.fast=1,m("dive",12),u.way=[re(O(-.5,.5),-1.2,O(-1.6,-2)),re(O(-1.1,1.1),0,O(-2,-2.5))],u.way[1].y=rt(u.way[1].x,u.way[1].z)+.035)},u.step=h=>{u.t+=h,u.kick+=h;let v=null,p=0,g=0;if(u.m==="float"){p=1,g=.55+.05*ot(u.t*.6);let T=yt.set(u.spot[0],-.018,u.spot[1]);u.pos.lerp(T,Ge(h,.7)),u.pos.y+=.0018*ot(Te.uTime.value*1.6)*h*8,u.yaw+=.02*ot(u.t*.23)*h,O()<h*.06&&(u.kick=.32),u.t>u.T&&(O()<.5?u.flee():(u.spot=Nr(f.filter(R=>R!==u.spot)),u.way=[re((u.pos.x+u.spot[0])/2,-.45,-1.65),re(u.spot[0],-.05,u.spot[1])],m("swim",14)))}else if(u.m==="sleep"){p=.8,g=.06;let T=rt(u.pos.x,u.pos.z)+.022;u.pos.y+=(T-u.pos.y)*Ge(h,.3)}else if(u.m==="hide"){p=.8,g=.1;let T=rt(u.pos.x,u.pos.z)+.03;u.pos.y+=(T-u.pos.y)*Ge(h,.3),u.t>u.T&&(u.spot=Nr(f),u.way=[re(u.spot[0]*.8,-.7,-1.6),re(u.spot[0],-.05,u.spot[1])],i.fx.silt(u.pos,3,.03),m("swim",16))}else{if(v=u.way[0],(u.pos.distanceTo(v)<.11||u.t>u.T)&&(u.way.shift(),!u.way.length)){u.m==="swim"?(on(u.pos.x,u.pos.z,.8),m("float",O(30,80))):(i.fx.silt(u.pos,8,.05),m("hide",O(14,35)));return}let T=u.fast?.55:.95;u.kick>T&&(u.kick=0,u.t>1.5&&(u.fast=0))}let d=u.kick,y=d<.2?1:0;if(v){yt.copy(v).sub(u.pos);let T=Oo(-yt.z,yt.x),R=Ie(Math.asin(yt.y/ko(.01,yt.length())),-1.1,1);u.w+=(Ie(Vi(T-u.yaw)*4,-3,3)-u.w)*Ge(h,.2),u.yaw+=u.w*h,u.pitch+=(R-u.pitch)*Ge(h,.25)}else u.w=0,u.pitch+=(g-u.pitch)*Ge(h,.6);u.v+=((v&&y?.95:0)-u.v)*Ge(h,y?.1:.75),Fo(u.yaw,u.pitch,In),p||(u.pos.addScaledVector(In,u.v*h),Gi(u.pos,.03,Ai,-.03),u.pos.addScaledVector(Ai,fs(1,h*6)));let b=p?0:d<.2?et(d,0,.2):d<.55?1:1-et(d,.55,.92);u.e=fe(u.e??0,b,Ge(h,.03)),u.rest=fe(u.rest??1,p,Ge(h,.3)),ja(t,u.pos,u.yaw,u.pitch),t.updateMatrixWorld();let x=(T,R,w,S)=>T.set(R,w,S).applyMatrix4(t.matrixWorld),A=u.m==="hide"||u.m==="sleep"?1:0;u.low=fe(u.low??0,A,Ge(h,.3));for(let{s:T,t:R,f:w}of c){let S=u.e,_=u.rest*(1-u.low),C=.006*ot(u.t*.8+T)*_+(d<.8&&p?.02*ot(d*4):0),L=[fe(fe(-.02,-.098,S),-.075,_),fe(-.004,-.026,_),T*fe(fe(.052,.026,S),.046,_)],V=[fe(fe(-.062,-.148,S),-.118,_)-C,fe(-.005,-.02,_)+C,T*fe(fe(.022,.022,S),.072,_)],F=[fe(fe(-.055,-.178,S),-.146,_)-C,fe(-.007,-.036,_)+C,T*fe(fe(.045,.026,S),.06,_)],H=R.pts;x(H[0],-.048,0,T*.012),x(H[1],fe(-.048,L[0],.5),L[1]*.4+.002,fe(T*.016,L[2],.55)),x(H[2],...L),x(H[3],(L[0]+V[0])/2,(L[1]+V[1])/2,(L[2]+V[2])/2),x(H[4],...V),x(H[5],...F),R.update(),w.position.copy(H[5]);let k=Ai.copy(H[5]).sub(H[4]).normalize();w.quaternion.setFromUnitVectors(re(1,0,0),k).multiply(new Nn().setFromAxisAngle(re(1,0,0),T*(y&&!p?1.2:.5))),w.scale.set(1,1,p?.75:d<.22?1.15:.45)}for(let{s:T,t:R,f:w}of l){let S=u.rest,_=R.pts;x(_[0],.022,-.008,T*.022),x(_[1],fe(.008,.022,S),-.016,T*fe(.032,.046,S)),x(_[2],fe(-.012,.034,S),-.02-.01*S,T*fe(.032,.052,S)),x(_[3],fe(-.026,.046,S),-.02-.018*S,T*fe(.028,.046,S)),R.update(),w.position.copy(_[3]),w.quaternion.setFromUnitVectors(re(1,0,0),Ai.copy(_[3]).sub(_[2]).normalize()),w.scale.set(1,1,fe(.4,1,S))}},u}function P_(i){let n=$e({bulk:2,fd:Ct,f:"float a=abs(vUv.x-.5)*2.;float up=1.-a;alb=mix(vec3(.040,.040,.018),vec3(.42,.36,.15),smoothstep(.52,.80,1.-abs(vUv.x*2.-1.)));alb*=.85+.3*fbm(vW*50.);gl=.75;sil=.07;"}),s=new Ft(22,70,16,m=>.019*Qa(ot(gt*fs(1,.075+m*.95)),.55)*(1-.45*m)+.0015,n,m=>1-.55*et(m,.35,1)),r=new at,o=new kt(1,1,60,1),a=new Fe(o,$e({f:"alb=mix(vec3(.05,.048,.02),vec3(.16,.13,.05),abs(vUv.y-.5)*2.);tr=alb*.8;gl=.3;"})),c=Uo("vec3(.40,.32,.12)","r-.45"),l=[-1,1].map(m=>{let h=zo(.0042,c);return h.s=m,r.add(h),h}),f=[-1,1].map(m=>{let h=new Fe(Ur(4,.024,.6,.1,.05),a.material);return h.s=m,r.add(h),h});r.add(s,a),pn(r,0,1),r.visible=!1;let u=new Fs({L:.62,pos:re(8,-1.9,-3),turn:1.4,r:.03,top:.4});return Object.assign(u,{group:r,m:"away",T:O(90,300),hidden:!0,ph:0,trail:[]}),u.call=()=>{u.m==="away"&&(u.T=0,u.forced=!0)},u.go2=m=>{if(u.t+=m*0,u.clock=(u.clock||0)+m,u.m==="away"){if(r.visible=!1,u.hidden=!0,u.clock>u.T&&i.here.eel&&(i.dark>.62||u.forced)){u.forced=!1;let T=u.s=O()<.5?-1:1,R=O(-1.5,-1.9);u.pos.set(T*i.edge(R,.4),0,R),u.pos.y=rt(u.pos.x,R)+.05,u.yaw=T>0?gt:0,u.v=0,u.trail=[];for(let w=0;w<200;w++)u.trail.push(re(u.pos.x+T*w*.006,u.pos.y,R));u.way=[1.1,.5,-.1,-.7,-1.3].map(w=>re(T*w,0,R+O(-.3,.25))),u.way.push(re(-T*i.edge(R-.4,.9),0,R-.4)),u.m="go",u.clock=0,r.visible=!0,u.hidden=!1}return}let h=u.way[0],v=rt(u.pos.x,u.pos.z);u.toward(h),u.dir.y=Ie((v+.045-u.pos.y)*5,-.4,.4);let p=ot(u.clock*.55)>.72;if(u.go=p?.06:.42,u.nose=p?-.22:0,Eh(h.x-u.pos.x,h.z-u.pos.z)<.14&&(u.way.shift(),!u.way.length)){u.m="away",u.clock=0,u.T=O(400,1200);return}u.step(m),u.trail[0].distanceTo(u.pos)>.006&&(u.trail.unshift(u.pos.clone()),u.trail.length=200),u.ph+=m*2*gt*(.35+1.7*u.v/.62);let d=s.pts,y=T=>{let R=T/.006,w=fs(198,R|0);return yt.copy(u.trail[w]).lerp(u.trail[w+1],R-w)};for(let T=0;T<22;T++){let R=T/21,w=R*.62,S=y(w).clone(),_=y(w+.02);In.copy(S).sub(_).normalize();let C=(.006+.04*R)*Ie(.35+2.2*u.v/.62,.3,1),L=C*ot(u.ph-R*2*gt*1.35);d[T].set(S.x-In.z*-L,S.y,S.z+In.x*-L)}s.update();let b=o.attributes.position;for(let T=0;T<=60;T++){let R=T/60,w=.3+.7*R;s.curve.getPoint(w,yt);let S=s.rad(w)*(1+.75*et(R,0,.15))+.008*et(R,.85,1)*(1-et(R,.97,1)*.9),_=w>.42?S:s.rad(w)*.8;b.setXYZ(T,yt.x,yt.y+S,yt.z),b.setXYZ(61+T,yt.x,yt.y-_,yt.z)}b.needsUpdate=!0,o.computeVertexNormals(),s.curve.getPoint(.028,yt),s.curve.getPoint(0,In),Ai.copy(In).sub(yt).normalize();let x=-Ai.z,A=Ai.x;for(let T of l)T.position.set(yt.x+x*T.s*.0085,yt.y+.006,yt.z+A*T.s*.0085),T.lookAt(In.set(T.position.x+x*T.s,T.position.y,T.position.z+A*T.s));s.curve.getPoint(.14,yt),s.curve.getPoint(.2,In);for(let T of f)T.position.set(yt.x+x*T.s*.014,yt.y-.002,yt.z+A*T.s*.014),T.rotation.set(0,u.yaw+gt-T.s*(.5+.3*ot(u.clock*5+T.s)),.2,"YXZ"),T.scale.set(1,1,.8);p&&O()<m*1.5&&i.fx.silt(re(u.pos.x,v+.01,u.pos.z),1,.025)},u}function I_(i,e){let n=Qn([[.5,0,.02,.02,.03],[.44,0,.1,.1,.13],[.28,0,.15,.16,.19],[.1,0,.13,.13,.15],[0,.01,.07,.07,.06],[-.12,.01,.05,.05,.025],[-.35,.01,.03,.03,.01],[-.6,.01,.008,.008,.003]],20,4),s=new kt(.62,1,20,2),r=s.attributes.position;for(let v=0;v<r.count;v++){let p=r.getX(v),g=(.31-p)/.62,d=r.getY(v)*2*.12*Qa(ot(gt*fs(1,.06+g*.94)),.7);r.setXYZ(v,.02-g*.64,.01+d,0)}s.computeVertexNormals();let o=$n([n,s]),a=Array.from({length:9},()=>[O(),0,0,0]);Cn(o,"sd",4,a.flat());let c=o.attributes.sd;c.setUsage(rs);let l=$e({vd:"attribute vec4 sd;",v:"float s=max(0.,.12-position.x);float a=.55*s*sd.y*sin(sd.z-s*7.);vec3 q=position;q.z+=a;P=(M*vec4(q,1.)).xyz;vX=sd;",f:"float n=fbm(vL*26.);float up=vUv.y;alb=mix(vec3(.075,.080,.030),vec3(.34,.31,.18),smoothstep(.55,.85,up)*step(-.05,vL.x));alb*=.7+.6*n;alb=mix(alb,vec3(.018),smoothstep(.62,.70,fbm(vL*60.))*.8);if(vL.x<-.02){tr=vec3(.20,.17,.07);}float e=length((vL.xy-vec2(.34,.065))/vec2(.035));alb=mix(alb,vec3(.30,.22,.05),smoothstep(1.1,.9,e)*step(.09,abs(vL.z)));alb=mix(alb,vec3(.004),smoothstep(.75,.6,e)*step(.09,abs(vL.z)));gl=.4;"}),f=new li(o,l,9),u=new $t;f.frustumCulled=!1,f.layers.enable(1),e.add(f);let m=Xt.b.clone().sub(Xt.a),h=Array.from({length:9},(v,p)=>{let g={L:O(.055,.085),i:p,log:p<6,u:O(.14,.5),th:O(-.6,.7),yaw:O(6.28),go:0,wait:O(2,9),ph:0,amp:0,pos:re(),hidden:!1};return g.log||(g.x=O(-.6,.6),g.z=O(-1.5,-2)),g});return{list:h,step(v){h.forEach((p,g)=>{p.wait-=v,p.wait<0&&(p.go=O(.25,.7),p.wait=O(3,14)/i.act,p.yaw+=O(-1.4,1.4),p.sp=O(.5,1.6)),p.go>0&&(p.go-=v);let d=p.go>0?1:0;p.amp+=(d-p.amp)*Ge(v,.07),p.ph+=v*(6+46*p.amp);let y=p.amp*p.L*2.6*v;if(p.log){p.u=Ie(p.u+vn(p.yaw)*y/3.9,.12,.55),p.th=Ie(p.th+ot(p.yaw)*y/Xt.r,-.9,1);let b=u.position.copy(Xt.a).addScaledVector(m,p.u);b.y+=.1*ot(p.u*gt)-.02+vn(p.th)*Xt.r*1.12+.004,b.z+=.06*ot(p.u*5)+ot(p.th)*Xt.r*1.16,u.rotation.set(-p.th*0,Oo(-m.z,m.x)-p.yaw*.25,.55*vn(p.yaw*.25),"YZX")}else p.x=Ie(p.x+vn(p.yaw)*y,-1.2,1.2),p.z=Ie(p.z-ot(p.yaw)*y,-2.4,-1.35),u.position.set(p.x,rt(p.x,p.z)+p.L*.16+.004,p.z),u.rotation.set(0,p.yaw,-.1);p.pos.copy(u.position),u.scale.setScalar(p.L),u.updateMatrix(),f.setMatrixAt(g,u.matrix),c.setXYZW(g,a[g][0],p.amp*.8,p.ph,0)}),f.instanceMatrix.needsUpdate=!0,c.needsUpdate=!0}}}function L_(i,e){let t=new Qs,n=[[.42,0],[.36,.07],[.2,.1],[.22,.35],[.16,.72],[.05,1],[-.02,1.04],[-.08,.98],[-.06,.9],[-.13,.88],[-.11,.78],[-.17,.72],[-.15,.4],[-.12,.12],[-.38,.17],[-.44,0]];n.forEach(([m,h],v)=>v?t.lineTo(m,h):t.moveTo(m,h)),[...n].reverse().slice(1,-1).forEach(([m,h])=>t.lineTo(m,-h));let s=new Fe(new vr(t).rotateX(-gt/2),new lt({side:Et,vertexShader:"void main(){gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}",fragmentShader:"void main(){gl_FragColor=vec4(.92);}"}));s.layers.set(2),s.frustumCulled=!1,s.visible=!1,e.add(s);let r=new at,o=$e({fd:Ct,f:"float r=sin(vUv.y*150.);alb=vec3(.62,.40,.045)*(.8+.3*fbm(vW*90.));N=bump(N,vW,.0006*r,1.);gl=.4;"}),a=$e({f:"alb=vec3(.012);gl=.8;"}),c=$e({fd:Ct,f:"float n=fbm(vec3(vUv.x*24.,vUv.y*7.,2.));alb=vec3(.045,.028,.014)*(.6+.9*n);N=bump(N,vW,.004*n,1.);gl=.1;"}),l=[-1,1].map(m=>{let h=new at,v=new Ft(3,12,14,g=>fe(.0125,.0115,g),o);v.pts[0].set(-.03,.17,0),v.pts[1].set(-.012,.08,0),v.pts[2].set(0,0,0),v.update();let p=new Ft(3,14,18,g=>fe(.052,.018,g),c);return p.pts[0].set(-.11,.34,0),p.pts[1].set(-.065,.23,0),p.pts[2].set(-.026,.145,0),p.update(),h.add(v,p),h.toes=[[0,1],[.62,.92],[-.62,.92],[gt,.72]].map(([g,d])=>{let y=new Ft(4,16,10,x=>fe(.0098,.0062,x),o),b=new Ft(3,10,8,x=>fe(.0056,4e-4,x),a);return h.add(y,b),{a:g,l:d,t:y,c:b}}),h.position.z=m*.055,r.add(h),h});r.visible=!1,pn(r,0,1),e.add(r);let f={L:.5,pos:re(0,9,0),hidden:!0,t:0,T:O(120,240),m:"away"},u=m=>{for(let h of l)for(let{a:v,l:p,t:g,c:d}of h.toes){let y=.062*p,b=[vn(v),ot(v)],x=(T,R,w)=>T.set(b[0]*R,w,b[1]*R);x(g.pts[0],0,0),x(g.pts[1],y*.4,-.004-.006*m),x(g.pts[2],y*fe(.75,.62,m),fe(-.004,-.03,m)),x(g.pts[3],y*fe(1,.6,m),fe(-.012,-.054,m)),g.update();let A=g.pts[3];d.pts[0].copy(A),x(d.pts[1],y*fe(1.18,.46,m),A.y-.016),x(d.pts[2],y*fe(1.22,.26,m),A.y-fe(.034,.02,m)),d.update()}};return u(0),f.call=m=>{f.m==="away"&&(f.T=0,f.want=m)},f.step=m=>{if(f.t+=m,f.m==="away"){if(i.here.eagle&&f.t>f.T&&i.dark<.6){f.m="pass",f.t=0;let h=f.a=O(-.5,.5)+(O()<.5?gt:0);s.rotation.y=h,f.strike=!i.iced&&(f.want??O()<.35),f.want=void 0;let v=f.strike&&[...i.perch.fish].filter(p=>!p.hidden&&zs(p.pos.x)<1.6&&p.pos.z>-3).sort((p,g)=>g.pos.y-p.pos.y)[0];f.fish=v||null,f.c=v?re(v.pos.x,0,v.pos.z):re(O(-.6,.6),0,O(-1.7,-2.4)),f.strike&&(f.c.z=Ie(f.c.z,-1.85,-1.4)),s.visible=!0}return}if(f.m==="pass"){let h=-4.5+f.t*8;s.position.set(f.c.x+vn(f.a)*h,0,f.c.z-ot(f.a)*h),!f.scared&&!f.strike&&h>-1.2&&(f.scared=1,i.perch.scare(s.position.clone().setY(-.3),1.5),i.fry.scare(s.position.clone().setY(-.1),1.4),i.frog?.flee()),h>4.8&&(s.visible=!1,f.scared=0,f.strike?(f.m="gap",f.t=0,f.fish&&!f.fish.hidden&&(f.lure=f.fish)):(f.m="away",f.t=0,f.T=O(260,620)))}else if(f.m==="gap"){let h=f.lure;h&&!h.hidden&&(h.busy=.2,h.dir.set(f.c.x-h.pos.x,-.17-h.pos.y,f.c.z-h.pos.z).normalize(),h.go=1.6),f.t>2.4&&(f.m="grab",f.t=0,f.b=O()<.5?0:gt,h&&!h.hidden&&Eh(h.pos.x-f.c.x,h.pos.z-f.c.z)<.7?(f.c.set(h.pos.x,0,h.pos.z),f.catch=h):f.catch=null,r.visible=!0,s.visible=!0)}else if(f.m==="grab"){let h=f.t/.62,v=-.3*ot(gt*Ie(h,0,1))+.1*(1-2*fs(1,zs(h-.5)*2)),p=(h-.5)*.85,g=re(vn(f.b),0,-ot(f.b));if(r.rotation.set(0,f.b,fe(.75,-.55,h),"YZX"),r.position.set(f.c.x+g.x*p,fs(.22,.2+v*1.35),f.c.z+g.z*p),u(et(h,.42,.56)),s.position.set(f.c.x+g.x*p*1.3,0,f.c.z+g.z*p*1.3),s.rotation.y=f.b,!f.hit&&h>.16&&(f.hit=1,on(r.position.x,r.position.z,4),i.fx.bubbles(r.position.clone().setY(-.06),90,.11,.0075),i.scare(r.position,1.7),i.frog?.flee()),h>.2&&h<.8&&O()<.7&&i.fx.bubbles(r.position,5,.06,.005),f.catch&&h>.5){let d=f.catch;d.busy=.3,d.go=0,d.pos.copy(r.position).y-=.055,d.yaw=f.b,d.pitch=.1,d.amp=1.2,d.phase+=m*60}h>1.15&&(f.catch&&i.eat(f.catch),on(r.position.x,r.position.z,3),r.visible=s.visible=!1,f.hit=f.scared=0,f.m="away",f.t=0,f.T=O(300,700))}},f}function D_(i){let t=Array.from({length:7},()=>({x:O(-1.4,1.2),z:O(-1.2,-2.6),a:O(6.28),v:0,w:O(3),s:O(.8,1.2)})),n=new it,s=[],r=(c,l,f,u,m)=>{let h=Eh(f-c,u-l),v=-(u-l)/h*m,p=(f-c)/h*m;s.push(c-v,0,l-p,f-v,0,u-p,f+v,0,u+p,c-v,0,l-p,f+v,0,u+p,c+v,0,l+p)};r(-.006,0,.006,0,.0012);for(let c of[-1,1]){r(.001,0,.01,c*.013,3e-4),r(-.002,0,-.014,c*.012,3e-4),r(.004,0,.01,c*.004,3e-4);for(let[l,f]of[[.01,.013],[-.014,.012],[.01,.004]])for(let u=0;u<6;u++){let m=u/6*2*gt,h=(u+1)/6*2*gt,v=.0022;s.push(l,0,c*f,l+vn(m)*v,0,c*f+ot(m)*v,l+vn(h)*v,0,c*f+ot(h)*v)}}n.setAttribute("position",new Ne(s,3)),n.setAttribute("normal",new Ne(s.map((c,l)=>l%3===1?-1:0),3)),n.setAttribute("uv",new Ne(new Float32Array(s.length/3*2),2));let o=new li(n,$e({f:"if(uMir==2.){gl_FragColor=vec4(.8);return;}alb=vec3(.02,.016,.010);gl=.1;"}),7),a=new $t;return o.frustumCulled=!1,o.layers.enable(2),i.add(o),{mesh:o,step(c){o.visible&&(t.forEach((l,f)=>{l.w-=c,l.w<0&&(l.w=O(.5,3.5),l.v=O(.25,.6),l.a+=O(-.9,.9),Eh(l.x,l.z+1.9)>1.3&&(l.a=Oo(-(-1.9-l.z),-l.x)),on(l.x,l.z,.16)),l.v*=A_(-c*4.5),l.x+=vn(l.a)*l.v*c,l.z-=ot(l.a)*l.v*c,a.position.set(l.x,-.0015,l.z),a.rotation.y=l.a,a.scale.setScalar(l.s),a.updateMatrix(),o.setMatrixAt(f,a.matrix)}),o.instanceMatrix.needsUpdate=!0)}}}function B0(i,e){let t=e.loon=E_(e),n=e.turtle=C_(e),s=e.frog=R_(e),r=e.eel=P_(e),o=e.eagle=L_(e,i),a=e.beaver=k0(e),c=I_(e,i),l=D_(i);for(let f of[t,n,s,r,a])i.add(f.group);return{calls:{Loon:()=>e.here.loon&&t.call(),"Painted turtle":()=>e.here.turtle&&n.call(),Bullfrog:()=>e.here.frog&&s.call(),Eagle:()=>e.here.eagle&&o.call(!0),"Eel (night)":()=>e.here.eel&&r.call(),Beaver:()=>a.call()},bodies:()=>[t,n,r,a,a.hidden?a:a.rear],season(f){let u=e.here,m=h=>{h.m="away",h.t=0,h.hidden=!0,h.group.visible=!1};l.mesh.visible=u.striders,u.loon||(m(t),t.under=!1),u.turtle?n.m==="sleep"&&(m(n),n.T=O(8,30)):f.water<=8?n.sleep():m(n),u.frog?s.m==="sleep"&&(s.m="float",s.t=0,s.T=O(25,45),s.pos.set(s.spot[0],-.018,s.spot[1])):(s.m="sleep",s.t=0,s.v=0,s.pos.set(-.62,rt(-.62,-1.42)+.022,-1.42),s.yaw=.4),a.away(),!u.eel&&r.m!=="away"&&(r.m="away",r.clock=0)},step(f,u){t.step(f),n.step(f),s.step(f),r.go2(f),o.step(f),a.step(f),c.step(f),l.step(f)}}}var{sin:Ch,cos:Rh,PI:N_,hypot:V0,max:F_,min:SS,tan:U_,abs:G0}=Math,zr=class{constructor(e,t,n,s=1,r=t,o=.3){let a=T0(t,s),c=R0(e,r,a);c.body.uniforms.uLen.value=o,this.n=n,this.A=[4,4,4].map(l=>new qn(new Float32Array(n*l),l).setUsage(rs)),this.group=new at,this.meshes=[a.body,a.fins].map((l,f)=>{["iA","iB","iC"].forEach((m,h)=>l.setAttribute(m,this.A[h]));let u=new li(l,f?c.fins:c.body,n);return u.frustumCulled=!1,u.renderOrder=f?5:0,u.layers.enable(1),f?u.instanceMatrix=this.im:this.im=u.instanceMatrix,this.group.add(u),u}),this.im.setUsage(rs),this.mats=c}set(e,t,n,s,r){this.meshes[0].setMatrixAt(e,t),this.A[0].setXYZW(e,...n),this.A[1].setXYZW(e,...s),this.A[2].setXYZW(e,...r)}flush(){this.im.needsUpdate=!0;for(let e of this.A)e.needsUpdate=!0}};function z_(i,e,t,n){let s=new zr(e,n==="fry"?"bass":n,1,1,n),r=new $t,o=+(t.get("len")||.5);return s.mats.body.uniforms.uLen.value=o,i.add(s.group),{season(){},weather(){},names:[],here:()=>!0,call(){},step(a,c){r.position.set(+(t.get("x")||0),+(t.get("y")||-1),+(t.get("z")||-.62)),r.rotation.set(0,+(t.get("yaw")||0),0),r.scale.setScalar(o),r.updateMatrix(),s.set(0,r.matrix,[c*4,+(t.get("amp")||.3),+(t.get("bend")||0),0],[+(t.get("jaw")||0),+(t.get("gill")||0),c*6,+(t.get("fin")||1)],[.3,.8,+(t.get("pec")||.7),.5]),s.flush()}}}function H0(i,e,t,n){if(t.get("model")&&!t.get("model").startsWith("_"))return z_(i,n,t,t.get("model"));let s=new Mh;i.add(s);let r=[new Fr(.47,0),null,new Fr(.23,2)],o={bass:r,fx:s,dark:0,act:1,gloom:0,iced:!1,here:{},t:0,edge:(w,S=.5)=>G0(w)*U_(e.fov*N_/360)*e.aspect+S};o.perch=new Za(16,w=>new Fs({L:O(.165,.235),pos:re(-4.5+O(-.4,.4),-1.1+O(-.2,.2),-3.2+O(-.4,.4)),glide:!0,turn:2.4,tau:.18,breath:1.4,stride:.68,tone:.3+.5*O()}),{sep:1.05,spread:.55,speed:1.35,feed:.035,align:1.1,brain:F0(()=>{let w=O()<.5?1:-1,S=O()<.45?-1.9:-2.7,_=o.perch.depth||0;return o.close&&o.act<.4&&O()<.7?[[w*-o.edge(-2.7,.5),-1.2,-2.7],[w*-.8,O(-1,-.75),-1.8],[w*.4,O(-.8,-.5),O(-1.5,-1.2)],[w*o.edge(-2.2,.9),-1,-2.2],[w*o.edge(-4,.8),-1.4,-4.4]]:[[w*-o.edge(-3.4,.4),-1,-3.4],[w*-.9,O(-1.35,-.8),S-.3],[w*.6,O(-1.3,-.7),S],...O()<.4?[[w*1.1,-1.1,-3.4],[w*-.5,-1.3,-3.2],[w*.8,-.9,-2.6]]:[],[w*o.edge(-3,.9),-1.1,-3.2],...O()<.35?[[w*o.edge(-4.2,.8),-1.4,-4.6]]:[]].map(([C,L,V])=>[C,L+_,V])})});let a=[[[-1,-.5,-1.95],[-1.45,-.38,-2.3],[-.65,-.62,-1.7],[-1.9,-.6,-2.6],[-.3,-.45,-2.1]],[[1.5,-.55,-2.9],[1.05,-.75,-2.3],[.4,-.45,-2.4],[1.9,-.5,-2.6]],[[-.45,-1.25,-1.6],[-1.05,-1.15,-2.1],[.3,-1.38,-1.7],[-3.1,-1.25,-2.7],[-.2,-1.05,-2.3]]],c=[[[-.35,-1.74,-2.5],[-.6,-1.76,-2.3]],[[.95,-1.7,-2.55],[1.15,-1.66,-2.7]]],l=a.map((w,S)=>new Za([42,36,90][S],()=>Object.assign(new Fs({L:S<2?O(.03,.046):O(.022,.03),pos:re(...w[0]).add(re(O(-.2,.2),O(-.1,.1),O(-.2,.2))),turn:5,tau:.09,breath:2.4,stride:.7,accel:.15,glide:!0,top:.03}),{near:!0}),{sep:S<2?1:.85,spread:S<2?.24:.17,speed:S<2?1.6:2.6,feed:.12,align:S<2?.8:.3,brain(_,C,L){(!L.next||L.t>L.next)&&(L.next=L.t+(S<2?O(12,34):O(28,60)),L.to=re(...Nr(L.deep&&S<2?c[S]:w))),L.goal.lerp(u.copy(L.to).add(re(.12*Ch(L.t*.4),.05*Ch(L.t*.3),.1*Rh(L.t*.35))),1-Math.exp(-_*(L.panic>.3?2:S<2?.22:.1)))}})),f=o.brood=l[2];o.young=l,r[1]=o.father=new Sh(.36,1,f),o.fry={fish:l.flatMap(w=>w.fish),scare:(w,S)=>l.forEach(_=>_.scare(w,S)),step:(w,S)=>l.forEach(_=>_.step(w,S))};let u=re();o.sunfish=new Th(.155);let m=[[new zr(n,"bass",3,1,"bass",.4),r],[new zr(n,"wperch",16,.75,"wperch",.2),o.perch.fish],[new zr(n,"bass",168,.32,"fry",.04),o.fry.fish],[new zr(n,"sunfish",1,1,"sunfish",.16),[o.sunfish]]];m.forEach(([w])=>i.add(w.group)),o.prey=(w,S,_=w.L*.34)=>{let C,L=S,V=w.heading(re());for(let F of[...o.fry.fish,...o.perch.fish,...o.extra||[]]){if(F.hidden||F.L>_)continue;let H=F.pos.distanceTo(w.pos);H<L&&u.copy(F.pos).sub(w.pos).dot(V)>H*.1&&(L=H,C=F)}return C},o.eat=w=>{w.hidden=!0,w.gone=O(60,140),w.eaten?.()},o.scare=(w,S,_)=>{if(o.fry.scare(w,S),(!_||_.L>.3)&&o.perch.scare(w,S),!_)for(let C of[...r,o.sunfish])C.pos.distanceTo(w)<S*.75&&C.flee(w,.7)};let h=B0(i,o,t),v=[...r],p=()=>m.flatMap(w=>w[1]),g=new yr,d=new De(9,9),y={x:0,y:0,t:0,v:0};addEventListener("pointermove",w=>{let S=performance.now(),_=V0(w.clientX-y.x,w.clientY-y.y)/F_(8,S-y.t);y.v=y.v*.6+_*.4,Object.assign(y,{x:w.clientX,y:w.clientY,t:S}),d.set(w.clientX/innerWidth*2-1,1-w.clientY/innerHeight*2)}),addEventListener("pointerdown",w=>{w.pointerType==="touch"&&Object.assign(y,{x:w.clientX,y:w.clientY,t:performance.now(),v:0})});let b=()=>{if(o.noTouch)return;if(y.v<.9||performance.now()-y.t>120){y.v*=.9;return}g.setFromCamera(d,e);let w=re();for(let S of p()){if(S.hidden)continue;g.ray.closestPointToPoint(S.pos,w);let _=w.distanceTo(S.pos),C=w.distanceTo(e.position);_<.1+S.L*.55&&C<3.6&&S.flee(w,.55)}o.beaver.hidden||(g.ray.closestPointToPoint(o.beaver.pos,w),w.distanceTo(o.beaver.pos)<.3&&o.beaver.startle())},x={"Largemouth bass":()=>{let w=r[0];w.way=[re(-.7,-1,-1.7),re(.5,-1.15,-1.45)],w.pace=.7,w.spot=w.spot,w.mood("move"),w.way.push(re(w.spot[0],w.spot[1],w.spot[2]))},"White perch":()=>{let w=o.perch,S=w.at.x<0?-1:1;if(V0(w.at.x,w.at.z)>3.6){let _=re(S*o.edge(-3,.5),-1.1,-3);w.fish.forEach(C=>C.pos.add(u.copy(_).sub(w.at))),w.goal.copy(_),w.at.copy(_)}w.way=[re(S*.9,-1.05,-2.3),re(-S*.5,-.95,-1.95),re(-S*o.edge(-3,1.2),-1.1,-3.2)]},Pumpkinseed:()=>{o.here.sunfish&&o.sunfish.call()},"Father bass":()=>{if(o.here.nest){let C=o.father;C.settle(o),C.rest=-1,C.calm=0;return}if(!o.here.brood)return;let w=f,S=w.at.x<0?-1:1,_=o.edge(-2,.15);if(G0(w.at.x)>_){let C=re(S*_,-1.2,-2.1).sub(w.at);w.fish.forEach(L=>L.pos.add(C)),w.at.add(C),w.goal.copy(w.at),o.father.pos.add(C)}w.to=re(-.25,-1.15,-1.45),w.next=w.t+45},"Bass hunts":()=>{if(!o.here.hunt)return;let w=r[0];w.hunger=1.3;let S=o.fry.fish.filter(_=>!_.hidden).sort((_,C)=>_.pos.distanceTo(w.pos)-C.pos.distanceTo(w.pos))[0];S&&(w.prey=S,w.mood("stalk",14))},...h.calls},A=w=>{let S=w.doy,_=(V,F)=>S>=V&&S<=F,C=Ie((w.water-2)/16,.16,1),L={};return L.loon=_(102,305)&&!w.iced,L.turtle=_(92,296)&&w.water>8,L.frog=_(116,288)&&w.water>9.5,L.striders=_(110,300)&&!w.iced,L.sunfish=w.water>14,L.eel=w.water>7,L.nest=_(136,164),L.brood=_(165,197),L.father=L.nest||L.brood,L.hunt=C>.3,L.eagle=!w.iced||w.snow<.7,{d:S,on:_,act:C,h:L,key:JSON.stringify([L,w.iced,C<.4,_(165,262),_(263,318)])}},T={Pumpkinseed:"sunfish","Father bass":"father","Bass hunts":"hunt",Loon:"loon","Painted turtle":"turtle",Bullfrog:"frog",Eagle:"eagle","Eel (night)":"eel"},R=Te.uOcc.value;return{W:o,calls:x,names:Object.keys(x),call:w=>x[w]?.(),here:w=>o.here[T[w]]!==!1,weather(w){o.dark=w.dark,o.gloom=Ie(w.cloud*.6+w.rain*.6,0,1)*(1-o.dark),o.rain=w.rain},jumps:w=>A(w).key!==o.key,season(w,S){let{d:_,on:C,act:L,h:V,key:F}=A(w),H=Object.assign(o.here,V);if(o.iced=w.iced,o.autumn=C(258,334),o.leafy=C(135,300),o.act=L,S&&F===o.key)return;o.key=F;let k=[-.42,-2.62];Te.uNest.value.set(...k,H.nest?1:0),o.father.family=H.nest?"nest":H.brood?"brood":null,f.off=!H.brood,H.nest?f.at.set(k[0],rt(...k)+.13,k[1]):H.brood&&(f.goal.set(-.45,-1.25,-1.6),f.at.copy(f.goal),f.next=0);let G=f.at.clone(),B=C(165,262)?1:C(263,318)?.5:_>318||_<100?.22:.14,ie=o.act<.4;l.forEach((Q,J)=>{Q.off=J===2&&!H.brood,Q.deep=ie,Q.next=0,Q.fish.forEach((te,N)=>{te.L0??(te.L0=te.L),te.L=te.L0*(J<2?w.growth:1),te.r=te.L*.16,te.out=Q.off||J<2&&N>=Math.ceil(Q.fish.length*B),te.hidden=te.out,te.gone=0,te.alarm=0;let ge=J<2&&ie?c[J][0]:a[J][0];te.pos.set(ge[0]+O(-.2,.2),ge[1]+O(-.08,.08),ge[2]+O(-.2,.2))});let ee=J<2&&ie?c[J][0]:a[J][0];J<2&&(Q.goal.set(...ee),Q.at.copy(Q.goal))}),f.at.copy(G),f.goal.copy(G),o.perch.depth=ie?-.42:0,o.perch.way=[];for(let Q of r)Q.settle(o);h.season(w)},freeCam(w){if(t.has("follow")){let F={...o,bass:r[0],perch:o.perch.fish[0],fry:o.fry.fish[0]}[t.get("follow")],H=+(t.get("d")||.8),k=+(t.get("a")||1.57)+(t.has("rel")?F.yaw:0),G=+(t.get("e")||-.2);w.position.set(F.pos.x+H*Rh(k)*Rh(G),F.pos.y+H*Ch(G),F.pos.z+H*Ch(k)*Rh(G)),w.lookAt(F.pos),w.updateMatrixWorld();return}let[S,_,C,L,V]=t.get("free").split(",").map(Number);w.position.set(S,_,C),w.rotation.set(V||0,L||0,0,"YXZ"),w.updateMatrixWorld()},step(w,S){o.t=S,b();for(let C of v)C.think(w,o),C.step(w);if(o.sunfish.think(w,o),o.sunfish.step(w),o.rain>.25&&!o.iced&&O()<o.rain*w*45){let C=-.7-2.6*O(),L=O(-1,1)*o.edge(C,0);s.add(re(L,-.02-.03*O(),C),re(0,-.16,0),O(6e-4,.0019),5,0)}o.perch.step(w,o),o.fry.step(w,o),h.step(w,S),s.step(w);for(let C of r)!C.brood&&C.v/C.L>1.6&&o.fry.scare(C.pos,C.L*.9);for(let[C,L]of m)L.forEach((V,F)=>V.write(C,F)),C.flush();let _=[...v,...h.bodies()];for(let C=0;C<10;C++){let L=_[C];L&&!L.hidden?R[C].set(L.pos.x,L.pos.y,L.pos.z,L.L*.3):R[C].set(0,50,0,.1)}}}}var He=(i,e={},...t)=>{let n=Object.assign(document.createElement(i),e);return n.append(...t),n},el=i=>{let e=Math.round(i*60)%1440,t=Math.floor(e/60);return`${t%12||12}:${String(e%60).padStart(2,"0")} ${t<12?"am":"pm"}`},X0=(i,e,t,n)=>{let s=e.map(([a,c])=>He("button",{type:"button",textContent:c,onclick:()=>{n(a),r()}})),r=()=>s.forEach((a,c)=>a.setAttribute("aria-pressed",e[c][0]===t()));r();let o=He("div",{className:"set picks",role:"group",ariaLabel:i},He("span",{textContent:i}),...s);return o.mark=r,o},W0=(i,e,t,n)=>{let s=He("select",{onchange:()=>{n(s.value),s.blur()}},...Object.entries(e).map(([o,a])=>He("option",{value:o,textContent:a.name||a})));s.value=t();let r=He("label",{className:"pick"},i,s);return r.show=()=>(s.value=t(),s.options[0].textContent=ln()?`${i}: now`:"Now",s),r};function Ph(i,e){let t={now:"Now"},n=W0("Season",{...t,...Rr},()=>i.season,l=>{e("season",l),a()}),s=W0("Weather",{...t,...as},()=>i.weather,l=>{e("weather",l),a()}),r=He("output"),o=He("input",{type:"range",min:0,max:24,step:.05,oninput:()=>{e("hour",+o.value),a()},onchange:()=>o.blur()}),a=()=>{n.show();for(let l of s.show().options)l.disabled=l.value!=="now"&&!i.allowed(l.value);document.activeElement!==o&&(o.value=i.h),r.textContent=i.hour==="now"?"Now":el(i.h),c.disabled=i.season==="now"&&i.weather==="now"&&i.hour==="now"},c=He("button",{type:"button",className:"now",textContent:"Everything now",onclick:()=>{e("hour","now"),e("weather","now"),i.season!=="now"&&e("season","now"),a(),c.blur()}});return a(),setInterval(a,1500),[n,s,He("label",{className:"time"},"Time",o,r),c]}function q0(i,e=n=>i.call(n),t=()=>!0){let n=i.names.filter(r=>!/night|hunts/i.test(r)).map(r=>He("button",{type:"button",textContent:r,onclick:o=>{e(r),o.target.blur(),ds()}})),s=()=>n.forEach(r=>{r.disabled=!i.here(r.textContent)||!t(r.textContent),r.title=r.disabled?"Not here at this time":""});return s(),setInterval(s,700),[He("div",{className:"calls"},...n)]}function Y0(){let i=He("p",{id:"words"});document.body.append(i);let e=0,t=(n,s=5)=>{n&&(i.textContent=n),i.className=n?"on":"",e=s};return t.step=n=>{e>0&&(e-=n)<=0&&(i.className="")},t}var $0=matchMedia("(max-width: 760px), (max-height: 480px)"),zf=matchMedia("(pointer: coarse)"),kr=()=>zf.matches,ln=()=>zf.matches||$0.matches,Z0=()=>{},Uf=()=>{},kf=()=>Uf(),ds=()=>Z0();function Ih(i,e=!1){let t=He("button",{id:"show",type:"button"}),n=document.querySelector("canvas"),s,r=()=>{t.className="",clearTimeout(s),s=setTimeout(()=>{t.className=e?"":"rest"},6e3)},o=l=>{e=l,i.classList.toggle("shut",!l),t.textContent=l?"Hide controls":"Show controls",t.setAttribute("aria-expanded",l),r()},a=()=>{let l=ln();document.documentElement.classList.toggle("phone",l),l&&(i.classList.remove("off"),document.body.style.cursor="")};t.setAttribute("aria-controls","ui"),t.onclick=()=>o(!e),document.body.append(t);let c=e;o(!1),Uf=()=>{Uf=()=>{},c&&ln()&&innerHeight>innerWidth&&o(!0)},n.addEventListener("pointerdown",()=>{ln()&&o(!1)}),addEventListener("pointerdown",r),addEventListener("keydown",l=>{l.key==="Escape"&&ln()&&o(!1)}),Z0=()=>{ln()&&o(!1)},$0.addEventListener("change",a),zf.addEventListener("change",a),a()}var{min:j0,max:tl,sqrt:J0,round:k_}=Math,K0=(i,e,t)=>tl(e,j0(t,i)),O_=.66,Of=.5;function Q0({gl:i,draw:e,size:t}){let n=i.getContext(),s=new Uint8Array(4),r={rate:60,every:1,iv:16.7,scale:1,top:1,picks:[]},o=()=>{i.setRenderTarget(null),n.readPixels(0,0,1,1,n.RGBA,n.UNSIGNED_BYTE,s)},a=y=>{o();let b=performance.now();for(let x=0;x<y;x++)e();return o(),(performance.now()-b)/y},c=y=>t(r.scale=y,r.top),l=()=>{r.every=tl(1,k_(1e3/r.iv/r.rate))},f=0,u=0,m=0,h=0,v=0,p=!1,g=()=>{r.top=j0(devicePixelRatio||1,2,J0(26e5/(innerWidth*innerHeight))),c(r.top),a(1);let y=a(3),b=0;if(y>250)r.rate=20,c(r.top*Of);else{c(r.top*.6),a(1),b=a(3);let x=tl(.001,(y-b)/(r.top*r.top*.64)),A=tl(0,y-x*r.top*r.top),T=R=>J0(tl(0,O_*1e3/R-A)/x)/r.top;r.rate=T(60)>=.62?60:T(30)>=Of?30:20,c(r.top*K0(T(r.rate),Of,1))}r.picks.push([+y.toFixed(1),+b.toFixed(1),+r.scale.toFixed(2),r.rate]),r.picks.length>6&&r.picks.shift(),l(),e(),v=performance.now(),u=m=h=0},d=()=>new Promise(y=>{let b=[],x=0,A=T=>{x&&b.push(T-x),x=T,b.length<13?requestAnimationFrame(A):(b.sort((R,w)=>R-w),r.iv=K0(b[6],3,50),l(),y())};requestAnimationFrame(A)});return{P:r,async start(){g(),await d()},skip:()=>++f%r.every,seen(y,b){if(y>400){u=m=0;return}if(u+=y,m++,u<3e3)return;let x=u/m,A=r.every*r.iv;u=m=0,h=x>A*1.35?h+1:0,x<A*.7?(r.iv=x/r.every,l()):h>1&&b-v>2e4?a(2)>A*.8?g():(r.iv=x/r.every,l(),h=0,v=b):!p&&b-v>2e4&&r.scale<r.top*.9&&(p=!0,g())}}}var em=[["pond","Underwater","./"],["line","Waterline","line.html"],["days","Any day since 1940","days.html"],["fishing","Fishing","fishing.html"],["ice","Ice fishing","fishing.html?season=winter&hour=12&weather=sun"]];function Lh(i,e="pond"){let t=em.map(([,r])=>He("a",{textContent:r})),n=r=>r==="pond"||r==="line",s=()=>{let r=e==="fishing"&&i.env?.iced?"ice":e,o=new URLSearchParams;if(n(e))for(let a of["season","weather","hour"])i[a]!=="now"&&o.set(a,a==="hour"?(+i.hour).toFixed(2):i[a]);em.forEach(([a,,c],l)=>{t[l].href=n(a)&&String(o)?c+"?"+o:c,a===r?t[l].setAttribute("aria-current","page"):t[l].removeAttribute("aria-current")})};return s(),setInterval(s,400),He("nav",{className:"views",ariaLabel:"View"},...t)}var tm=i=>Math.round(i*9/5+32)+"\xA0\xB0F",B_=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],nm=i=>{let e=Math.round(i*60)%1440,t=Math.floor(e/60);return`${t%12||12}:${String(e%60).padStart(2,"0")} ${t<12?"am":"pm"}`};function Bf(i){let e=Ls(),t=i.live,n=i.season==="now"&&i.weather==="now"&&i.hour==="now",s=i.env,r=s.iced?`ice ${Math.max(1,Math.round(s.ice*39.4))} in`:`water ${tm(s.water)}`;return[n?"Now at Lily Pond":i.season==="now"?"Lily Pond":Rr[i.season].name,`${i.season==="now"?`${B_[e.month-1]} ${e.day}, `:""}${nm(i.h)}`,i.weather!=="now"?as[i.weather].name.toLowerCase():t?`${t.name}${i.season==="now"?", "+tm(t.air):""}`:i.failed?"no weather data, typical weather":"weather loads",r].join(" \xB7 ")}var Vf=()=>Object.assign(document.createElement("a"),{className:"credit",href:"https://open-meteo.com/",target:"_blank",rel:"noreferrer",textContent:"Weather data: Open-Meteo"});function im({world:i,life:e,change:t}){let n=document.getElementById("ui");if(!e.names.length)return;let s=(d,y={},...b)=>{let x=Object.assign(document.createElement(d),y);return x.append(...b),x},r=s("output",{id:"status"}),o=(d,y)=>{let b=s("select",{onchange:()=>t(d,b.value)},s("option",{value:"now",textContent:"Now"}),...Object.entries(y).map(([x,{name:A}])=>s("option",{value:x,textContent:A})));return b},a=o("season",Rr),c=o("weather",as),l=s("output"),f=s("input",{type:"range",min:0,max:24,step:.05,oninput:()=>{t("hour",+f.value),h()}}),u=s("button",{type:"button",className:"now",textContent:"Everything now",onclick:()=>{t("hour","now"),t("weather","now"),i.season!=="now"&&t("season","now")}}),m=e.names.map(d=>s("button",{type:"button",textContent:d,onclick:()=>{e.call(d),ds()}}));n.append(Lh(i),r,s("div",{className:"row"},s("label",{className:"pick"},"Season",a),s("label",{className:"pick"},"Weather",c),s("label",{className:"time"},"Time",f,l),u),s("div",{className:"row"},s("div",{className:"calls"},...m),s("span",{className:"key",textContent:"H hides this bar"})));function h(){let d=i.season==="now"&&i.weather==="now"&&i.hour==="now";a.value=i.season,c.value=i.weather,a.options[0].textContent=ln()?"Season: now":"Now",c.options[0].textContent=ln()?"Weather: now":"Now",(document.activeElement!==f||i.hour==="now")&&(f.value=i.h),l.textContent=i.hour==="now"?"Now":nm(i.h),u.disabled=d;for(let y of c.options)y.disabled=y.value!=="now"&&!i.allowed(y.value);m.forEach((y,b)=>{y.disabled=!e.here(e.names[b]),y.title=y.disabled?"Not here in this season":"",y.ariaLabel=e.names[b]}),r.textContent=Bf(i)}i.onChange=h,h(),setInterval(h,5e3),n.append(Vf());let v,p=!1,g=()=>{p||ln()||(n.classList.remove("off"),document.body.style.cursor="",clearTimeout(v),v=setTimeout(()=>{ln()||(!n.matches(":hover")&&!n.contains(document.activeElement)?(n.classList.add("off"),document.body.style.cursor="none"):g())},5e3))};addEventListener("pointermove",g),addEventListener("keydown",d=>{d.key.toLowerCase()==="h"&&!d.metaKey&&!d.ctrlKey&&!ln()&&(p=!p,n.classList.toggle("off",p)),g()}),n.addEventListener("click",d=>{d.target.tagName==="BUTTON"&&d.target.blur()});for(let d of[a,c,f])d.addEventListener("change",()=>d.blur());Ih(n),g()}var{sin:_t,cos:Go,PI:Zt,hypot:sm,max:Ot,min:xn,exp:rm,abs:ps,sqrt:Dh,atan2:HS,asin:WS,round:am,floor:V_,log10:G_,pow:nl}=Math,tn=-1.42,Xi=-.12,il=.127,Ei={worm:{name:"Soft worm",L:.15,sink:.16,vmax:1.5,tau:.11,soft:.16,hint:"The soft worm sinks slowly. Lift it a little, then let it sink. Bass often take it while it sinks.",next:"Lift the worm a little, then let it sink."},plug:{name:"Minnow plug",L:.09,sink:.02,vmax:.85,tau:.16,soft:.42,swims:!0,hint:"The minnow plug swims like a small fish. Keep it moving at an even speed.",next:"Keep the lure swimming."},popper:{name:"Popper",L:.062,sink:0,vmax:1.7,tau:.07,soft:.16,hint:"The popper floats. Give it a short pull, then wait until the rings are gone. Best in the evening.",next:"Give the popper a short pull, then wait."},jig:{name:"Ice jig",L:.046,sink:.42,vmax:1.3,tau:.07,soft:.16,hint:"Lift the jig a little, then let it sink. Fish are slow in cold water.",next:"Lift the jig a little, then let it sink."}},Gf=(i,e=44,t=20,n=1,s=0)=>{let r=[],o=[],a=[],c=t+1;for(let f=0;f<=e;f++)for(let u=0;u<=t;u++){let m=f/e,h=u/t*2*Zt,v=i(m);if(r.push(m-.5,v*Go(h),v*_t(h)*n),o.push(u/t,m),f<e&&u<t){let p=f*c+u;a.push(p,p+c,p+1,p+1,p+c,p+c+1)}}if(s){let f=i(1),u=r.length/3;for(let m=0;m<=5;m++)for(let h=0;h<=t;h++){let v=1-m/5,p=h/t*2*Zt;if(r.push(.5-s*(1-v*v),f*v*Go(p),f*v*_t(p)*n),o.push(h/t,2),m<5&&h<t){let g=u+m*c+h;a.push(g,g+c,g+1,g+1,g+c,g+c+1)}}}let l=new it;return l.setAttribute("position",new Ne(r,3)),l.setAttribute("uv",new Ne(o,2)),l.setIndex(a),l.computeVertexNormals(),l},Bo=(i,e)=>$n(Array.from({length:i},(t,n)=>{let s=new La(new es([[0,.002],[0,-.012],[6e-4,-.0175],[.004,-.0208],[.008,-.0185],[.0092,-.0125]].map(([r,o])=>re(r*e,o*e,0))),22,55e-5*e,6);return s.rotateY(n/i*2*Zt+.5),s})),Vo=()=>$e({bulk:!0,f:"alb=vec3(.045,.042,.038);gl=.95;sil=.35;"});function H_(i){let e={},t=n=>{let s=new at;return s.visible=!1,i.add(s),e[n]=s};{let n=t("worm"),s=r=>.0046*xn(1,Dh(r*9)*.8+.15,Dh((1-r)*9)*.8+.15)*(ps(r-.56)<.045?1.13:1);n.body=new Ft(7,46,12,s,$e({f:"float n=fbm(vec3(vUv*vec2(9.,60.),3.));alb=mix(vec3(.085,.094,.026),vec3(.046,.052,.017),n);alb=mix(alb,vec3(.008),step(.66,vn(vec3(vUv*vec2(14.,110.),9.))));gl=.55;tr=vec3(.030,.034,.010);"})),n.hook=new Fe(Bo(1,1.25),Vo()),n.add(n.body,n.hook)}{let n=t("plug"),s=new Fe(Gf(f=>.092*nl(Ot(0,_t(Zt*nl(xn(1,f*.985+.012),.88))),.72)+.004,48,22,.74),$e({bulk:!0,f:`
      float y=vL.y,x=vL.x,back=smoothstep(.012,.058,y),bel=smoothstep(-.040,-.072,y),bars=smoothstep(.25,.75,.5+.5*sin(x*46.))*smoothstep(-.02,.03,y)*(1.-back)*step(x,.22);
      float sc=smoothstep(.35,.5,length(fract(vec2(x*46.+floor(y*70.)*.5,y*70.))-.5));
      alb=mix(vec3(.13,.13,.105)*(1.-.22*sc),vec3(.020,.034,.014),back);alb=mix(alb,vec3(.040,.055,.025),bars*.7);alb=mix(alb,vec3(.18,.080,.024),bel);sil=.42*(1.-back)*(1.-bel);gl=.95;
      float e=length(vL.xy-vec2(.335,.018));alb=mix(alb,vec3(.36,.29,.08),smoothstep(.027,.024,e));alb=mix(alb,vec3(.004),smoothstep(.016,.013,e));if(e<.027)sil=0.;
      float gi=abs(length(vL.xy-vec2(.36,.0))-.125);alb=mix(alb,vec3(.30,.035,.018),smoothstep(.010,.004,gi)*step(x,.27)*step(-.05,y)*step(y,.03));`})),r=new xo(.105,20,-Zt/2,Zt);r.scale(1.25,1,1),r.rotateX(Zt/2),r.rotateZ(-.72),r.translate(.455,-.022,0);let o=new Fe(r,$e({f:"alb=vec3(.16,.16,.13);tr=vec3(.30,.30,.24);gl=1.;"})),a=new Fe(Bo(3,.8/.09),Vo()),c=new Fe(Bo(3,.8/.09),Vo());a.position.set(.1,-.088,0),c.position.set(-.5,-.01,0),c.rotation.z=-.9;let l=new at;l.scale.setScalar(.09),l.add(s,o,a,c),n.add(l),n.h1=a,n.h2=c}{let n=t("popper"),s=new Fe(Gf(f=>.165*nl(f,.55)*(1-.1*_t(Zt*f))+.012,34,22,1,.12),$e({bulk:!0,f:`
      float back=smoothstep(-.03,.05,vL.y);alb=mix(vec3(.105,.10,.055),vec3(.034,.060,.012),back);float s=vn(vL*17.+4.);alb=mix(alb,vec3(.012,.020,.008),smoothstep(.60,.68,s)*back);gl=.95;
      float e=length(vec2(vL.x-.24,vL.y-.075));alb=mix(alb,vec3(.22,.16,.02),smoothstep(.052,.046,e));alb=mix(alb,vec3(.004),smoothstep(.028,.022,e));if(vUv.y>1.5)alb=vec3(.42,.030,.018);`})),r=[];for(let f=0;f<16;f++){let u=new kt(.72*O(.7,1.1),.035,8,1);u.translate(-.36,0,0);let m=u.attributes.position,h=O(6.28),v=O(.03,.22);for(let p=0;p<m.count;p++){let g=-m.getX(p);m.setY(p,m.getY(p)*_t(Zt*Ie(g*1.2+.1,0,1))+Go(h)*v*g),m.setZ(p,_t(h)*v*g)}u.rotateX(h*.5),u.translate(-.47,0,0),u.computeVertexNormals(),r.push(u)}let o=new Fe($n(r),$e({f:"float n=vn(vL*22.);alb=mix(vec3(.075,.07,.042),vec3(.018,.022,.008),step(.55,n)*.8);tr=alb*.5;"})),a=new Fe(Bo(3,.75/.062),Vo()),c=new Fe(Bo(3,.75/.062),Vo());a.position.set(.05,-.14,0),c.position.set(-.5,0,0),c.rotation.z=-1.1;let l=new at;l.scale.setScalar(.062),l.add(s,o,a,c),n.add(l),n.h1=a,n.h2=c}{let n=t("jig"),s=new Fe(Gf(a=>.118*nl(Ot(0,_t(Zt*nl(xn(1,a*.97+.02),1.35))),.8)+.01,40,20,.34),$e({bulk:!0,f:"float h=fract(vL.x*6.+vL.y*1.5),e=smoothstep(.42,.5,abs(h-.5));alb=mix(vec3(.34,.33,.30),vec3(.42,.27,.07),smoothstep(.06,-.12,vL.x));alb*=mix(1.,.72,e*.5);sil=.75;gl=1.;alb=mix(alb,vec3(.36,.022,.014),smoothstep(-.33,-.38,vL.x));if(vL.x<-.36)sil=.05;"})),r=new Fe(Bo(3,.62/.046),Vo());r.position.set(-.5,0,0),r.rotation.z=-Zt/2;let o=new at;o.scale.setScalar(.046),o.rotation.z=Zt/2,o.add(s,r),n.add(o),n.spin=o,n.h1=r,n.h2=r}for(let n in e)pn(e[n],0,1);return e}function W_(i){let e=new at,t={...Te,uT:{value:.3}},n=St+"varying vec3 vW,vL,vN;void main(){vL=position;vN=mat3(modelMatrix)*normal;vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",s="vec3 up=uSkyCol/max(uPass,.04);",r=new Fe(new xo(il,48).rotateX(Zt/2),new lt({uniforms:t,side:Et,transparent:!0,vertexShader:n,fragmentShader:St+`varying vec3 vW,vL,vN;uniform float uT;
    void main(){if(uMir>.5)discard;${s}float a=atan(vL.z,vL.x),r=length(vL.xz)/${il},lim=.965+.010*sin(a*3.+1.)+.005*sin(a*8.);if(r>lim+.02)discard;
      vec3 d=normalize(vW-cameraPosition);vec2 p=vL.xz,h=d.xz;float A=dot(h,h),B=dot(p,h),C=dot(p,p)-${il}*${il},k=(-B+sqrt(max(0.,B*B-A*C)))/max(A,1e-4),y=k*d.y,top=uT*.92;vec3 c;vec3 sun=uSunCol*max(uSunAir.y,0.)*.5;
      if(y>top){vec2 q=(p+h*(top/d.y))*9.;c=up*vec3(.95,1.,1.04)*(1.25+.25*sin(q.x*2.+uTime*1.7)*sin(q.y*2.3-uTime*1.3))+sun*.6;}
      else{float v=y/top;vec2 w=p+h*k;float an=atan(w.y,w.x);c=(up*.62+sun*.7)*mix(vec3(.16,.30,.28),vec3(.74,.90,.94),pow(v,.9))*(.88+.10*sin(y*330.+an)+.14*(vn(vec3(an*4.,y*26.,3.))-.5));c*=mix(.72,1.,smoothstep(.0,.10,v));}
      c*=1.-.35*smoothstep(lim-.09,lim,r);gl_FragColor=vec4(fog(c,vW),smoothstep(lim+.02,lim-.01,r));}`}));r.position.set(Xi,-.006,tn);let o=new Fe(new mr(1,1,1,40,24,!0).translate(0,-.5,0),new lt({uniforms:t,side:Et,transparent:!0,depthWrite:!1,blending:_r,vertexShader:St+`varying vec3 vW,vN;varying float vD;void main(){float d=-position.y,D=d*1.7;vD=d;vec3 ax=normalize(mix(vec3(0.,1.,0.),uSun,.55*smoothstep(.02,.4,dot(uSunCol,vec3(.33))/max(dot(uSkyCol,vec3(.33))*4.,1e-3))));float r=${il}*(.93+.95*d);vec3 P=vec3(${Xi},-.012,${tn})-ax*D+vec3(position.x*r,0.,position.z*r);vW=P;vN=vec3(position.x,0.,position.z);gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,fragmentShader:St+`varying vec3 vW,vN;varying float vD;void main(){if(uMir>.5)discard;${s}vec3 V=normalize(cameraPosition-vW);vec2 v=normalize(V.xz),n=normalize(vN.xz);float f=abs(dot(v,n));vec3 c=(up+uSunCol*.55*max(uSunAir.y,0.))*exp(-uKd*vD*1.7*1.35)*vec3(.040,.034,.022)*pow(f,2.2)*(1.-smoothstep(.55,1.,vD))*(.85+.3*vn(vec3(vW.xz*7.,vW.y*2.-uTime*.05)));gl_FragColor=vec4(c*exp(-uC*length(cameraPosition-vW)*.6),1.);}`}));return e.add(r,o),pn(e,0),e.visible=!1,e.uT=t.uT,i.add(e),e}var om=i=>{let e=am(i*39.37*4);return(e>>2)+["","\xBC","\xBD","\xBE"][e&3]+" in"},X_={bass:[-5.528,3.273],perch:[-5.122,3.136],sunfish:[-5.179,3.237]},q_=(i,e,t)=>{let[n,s]=X_[e],r=Ot(1,am(10**(n+s*G_(i*1e3))*t/28.35));return r<16?`${r} oz`:`${V_(r/16)} lb ${r%16} oz`},Y_={bass:"Largemouth bass",perch:"White perch",sunfish:"Pumpkinseed"};function lm({scene:i,cam:e,life:t,world:n,change:s,canvas:r,fin:o}){let a=t.W,c=H_(i),l={kind:"worm",pos:re(.35,-.02,tn),v:re(),want:re(.35,-.5,tn),act:0,still:0,swim:0,yaw:Zt,pitch:0,roll:0,L:.15,in:!0,near:!1,get hidden(){return!this.in},set hidden(M){},set gone(M){},r:.01},f=W_(i),u=()=>n.env.iced,m=null,h="worm",v=0,p=null,g=null,d=0,y=0,b=0,x=0,A=0,T=1.5,R=new Ft(4,26,5,M=>Ot(16e-5,Te.uPx.value*.62*T),$e({f:"alb=vec3(.20,.21,.15);tr=alb;gl=.6;cov=.52;"}));pn(R,0,1),i.add(R);let w=re(),S=re(),_=re(),C=re(),L=re(),V=Y0();a.noTouch=!0;try{x=+localStorage.getItem("pond.fishing.longest")||0}catch{}let F=new yr,H=new De,k=(M,P)=>{if(u())return l.want.set(Xi+Ie((M-Xi)*.12,-.07,.07),Ie(P,rt(Xi,tn)+.02,-.05),tn);l.want.set(Ie(M,-a.edge(tn,-.06),a.edge(tn,-.06)),Ie(P,rt(M,tn)+.02,-.012),tn)},G=kr()?"your finger":"the mouse",B=null,ie=M=>{let P=M.pointerType==="touch";if(P&&(M.target!==r||B&&B.id!==M.pointerId))return;H.set(M.clientX/innerWidth*2-1,1-M.clientY/innerHeight*2),F.setFromCamera(H,e);let{origin:Z,direction:X}=F.ray,K=(tn-Z.z)/xn(-.001,X.z),Y=Z.x+X.x*K,le=Z.y+X.y*K,ae=l.want;if(G=P?"your finger":"the mouse",!P)return k(Y,le);if(M.type==="pointerdown")!p&&l.in&&ae.copy(l.pos);else if(B)k(u()?Xi+(ae.x-Xi)/.12+Y-B.x:ae.x+Y-B.x,ae.y+le-B.y);else return;B={id:M.pointerId,x:Y,y:le}},Q=M=>{B?.id===M.pointerId&&(B=null,!p&&Ei[l.kind].sink>.1&&(l.want.y=rt(l.want.x,tn)+.02))};addEventListener("pointermove",ie),addEventListener("pointerdown",ie),addEventListener("pointerup",Q),addEventListener("pointercancel",Q);function J(M){if(!(p||g)){l.kind=M,l.L=Ei[M].L,ee(l.want.x);for(let P of a.bass)P.wary=xn(P.wary||0,3);V(Ei[M].hint,9)}}function ee(M){u()&&(M=Xi),l.in=!0,l.pos.set(M,u()?-.06:-.02,tn),l.v.set(0,-.4,0),te(l.pos,.35,5)}function te(M,P=1,Z=12){if(u())return a.fx.bubbles(re(M.x,xn(-.05,M.y),M.z),Z*.5|0,.03,.003);on(M.x,M.z,P*1.5),a.fx.bubbles(re(M.x,xn(-.03,M.y),M.z),Z,.03+.05*P,.004)}function N(M){let P=Ei[l.kind],Z=l.pos,X=l.v,K=l.want;if(p){d+=((p.pull<.05?1:0)-d)*Ge(M,.15);return}if(g?.on){d+=(0-d)*Ge(M,.15);return}let Y=l.kind==="popper",le=K.x-Z.x,ae=(Y?-.006:K.y)-Z.y,ce=sm(le,Ot(0,ae)),_e=xn(P.vmax,ce/P.soft),Ce=ce>.004?le/ce*_e:0,Le=ae>0?ce>.004?ae/ce*_e:0:Ot(ae/.25,-Ot(.03,P.sink));l.kind==="plug"&&ae<=0&&(Le=Ot(ae/.3,-.09-ps(Ce)*.55)),Y&&(Le=ae/.08),X.x+=(Ce-X.x)*Ge(M,P.tau),X.y+=(Le-X.y)*Ge(M,P.tau),X.z+=((tn-Z.z)*3-X.z)*Ge(M,.3),Z.addScaledVector(X,M),Gi(Z,.01,L,-.004),Z.add(L),Y||(Z.y=xn(Z.y,-.02));let xe=X.length();l.act+=(xe-l.act)*Ge(M,.16),l.still=xe<.1?l.still+M:0,l.swim=Ie(l.swim+(l.act>.13?M:-3*M),0,3),d+=((ce<.02||ae<-.03&&ps(le)<.05?1:0)-d)*Ge(M,.25),Y&&xe>.42&&(y-=M)<0&&(y=.3,on(Z.x,Z.z,.9),a.fx.bubbles(re(Z.x+(X.x>0?.03:-.03),-.03,Z.z),7,.02,.0035)),!Y&&Z.y<rt(Z.x,Z.z)+.03&&xe>.12&&O()<M*9&&a.fx.silt(Z,1,.035),ps(X.x)>.06&&(l.yaw=X.x>0?0:Zt)}let ge=2.35,$=(M,P=.14)=>{M.prey=l,M.bit=!1,M.tasted=!1,M.mood("coil",P)},j=(M,P)=>{P&&!M.usual?(M.usual=[M.turn,M.tau,M.top],M.turn=12,M.tau=.04):!P&&M.usual&&([M.turn,M.tau,M.top]=M.usual,M.usual=null)};function oe(M,P,Z){if(p?.f===M)return Ye(P);let X=M.prey===l&&(M.m==="coil"||M.m==="strike");if(j(M,X),g?.f===M&&(g.on||M.hidden)){M.go=0;return}if(M.wary=Ot(0,(M.wary||0)-P),M.fresh&&ps(M.pos.x)>a.edge(M.pos.z,.3)&&(M.fresh=!1,M.L=M===a.father?O(.31,.4):O(.23,.53),M.r=M.L*.15,M.wary=O(8,20)),X){if(M.top=M.pos.y<-.08?-2:M.usual[2],M.m==="strike"&&!M.bit){M.T=.6,M.t<.42&&(M.burst=.05);let le=M.mouth(S),ae=le.distanceTo(l.pos);M.aim.copy(l.pos).addScaledVector(l.v,xn(.22,ae/Ot(.6,M.v))),ae<M.L*.42&&l.pos.lerp(le,Ge(P,.035))}if(Z(P,a),M.bit&&!M.tasted){if(M.tasted=!0,O()<(l.kind==="popper"?.68:.82))return ze(M);V("It missed the hook. "+Ei[l.kind].next),M.away.copy(M.pos).sub(l.pos),M.mood("give",1.1),M.wary=O(5,11)}else M.m==="swallow"&&(M.tasted||V("It missed the lure. "+Ei[l.kind].next),M.mood("give",1),M.wary=O(2,5));return}if(M.m==="lure")return we(M,P);if(Z(P,a),M.wary>0||M.m==="give"||M.m==="strike"||M.m==="charge"||!l.in||p)return;let K=M.pos.distanceTo(l.pos);if(M.guards){l.pos.distanceTo(M.brood.at)<.6&&O()<P*1.6&&$(M,.1);return}let Y=w.copy(l.pos).sub(M.pos).dot(M.heading(C))/Ot(K,.01);K<ge&&Y>-.55?(M.see=(M.see||0)+P*(.07+.6*xn(1,l.act*1.7))*fe(.22,1,a.act)*(1.35-K/ge)*(a.dark>.7?.5:1)*(M.L<.3?.55:1)*(a.iced?.85:1),M.see>.7&&!a.bass.some(le=>le!==M&&le.m==="lure")&&(M.see=0,M.keen=0,M.mood("lure",O(13,22)),p||V("A bass has seen the lure."))):M.see=Ot(0,(M.see||0)-P*.1)}function we(M,P){let Z=xe=>{p||V(xe)},X=Ei[l.kind],K=l.pos,Y=_.copy(K).sub(M.pos),le=Y.length();Y.divideScalar(Ot(le,.01));let ae=M.L*.5+.12+.04*_t(M.age*.7),ce=C.copy(K).addScaledVector(Y,-ae),_e=le<ae+.24,Ce=l.act;if(ce.y-=.025,M.drift.multiplyScalar(rm(-P*3)),M.finT=le<1?.95:.55,M.jawT=M.gillT=0,le>ae+.09){let xe=M.toward(ce);M.go=Ie(xe*2.6+(X.swims?Ot(0,l.v.dot(Y))/M.L:0),.3,X.swims?3.4:2)*fe(.5,1,a.act)}else M.dir.copy(Y),M.go=0,M.drift.addScaledVector(Y,(le-ae)*P*2.4);_e&&!M.told&&(M.told=!0,Z("It follows. "+X.next));let Le;if(X.swims?(M.keen=Ot(0,M.keen+P*(l.swim>.3?_e?.2+.3*xn(1,Ce/.3):.05:l.still>.5?-.35:0)*fe(.45,1,a.act)),Le=l.swim>1.8,_e&&l.still>.9&&!M.nudged&&(M.nudged=!0,Z("Do not stop. "+X.next)),l.still||(M.nudged=!1)):(M.keen+=P*(_e?Ce>.035&&Ce<.8?.26+.5*xn(1,Ce/.25):l.kind==="popper"&&l.still<4?.24:.05:Ce>.05?.05:0)*fe(.45,1,a.act),l.still>3&&(M.keen-=P*.15),Le=l.still>.22&&l.still<(l.kind==="popper"?2.6:1.7)||l.kind!=="popper"&&l.v.y<-.05&&ps(l.v.x)<.15),!p&&_e&&M.keen>.5&&Le&&O()<P*(X.swims?1.1:2.6)*M.keen)return M.told=!1,$(M,X.swims?.06:.14);if(!p&&Ce>1.45&&le<ae+.35&&O()<P*5)return M.told=!1,M.away.copy(M.pos).sub(K),M.mood("give",1.8),M.wary=O(8,16),V("Too fast. The bass turned away.");(M.t>M.T||le>ge+.5)&&(M.told=!1,M.wary=O(9,18),M.move(a),Z("It lost interest."))}for(let M of a.bass){let P=M.think.bind(M);M.think=Z=>oe(M,Z,P)}for(let M of a.perch.fish)M.act=P=>{if(p?.f===M){Ye(P),M.busy=.05;return}if(g?.f===M&&g.on){M.go=0,M.busy=.05;return}if(M.chase>0){M.chase-=P,M.toward(l.pos),M.go=a.iced?1.7:3.1,M.busy=.05,M.jawT=0;let Z=M.mouth(S).distanceTo(l.pos);Z<.07&&(M.jawT=1),(Z<.034||!l.in||p)&&(M.chase=0,!p&&l.in&&O()<.5?ze(M):M.flee(l.pos,.4));return}!p&&l.in&&l.kind!=="popper"&&l.act>.05&&l.act<1.3&&M.pos.distanceTo(l.pos)<.8&&O()<P*(a.iced?.055:.035*a.act)&&(M.chase=1.8)};let ve=M=>a.bass.includes(M)?"bass":M===a.sunfish?"sunfish":"perch";function ze(M){j(M,!1),p={f:M,t:0,T:0,tired:0,slack:0,hand:0,strain:0,tip:l.want.clone(),up:0,air:0,pull:0,rest:!0,power:0,dir:re(0,-1,0)},M.turn0=M.turn,M.tau0=M.tau,M.alarm=M.burst=0,M.mood?.("hooked",99),M.nose=0,a.fry.scare(M.pos,.8),a.perch.scare(M.pos,.7),l.pos.y>-.12&&te(l.pos,1,16),V(ve(M)==="bass"?"A bass is on the line. Pull it up slowly.":"A white perch is on the line.",8)}function Pe(M){M.turn=M.turn0,M.tau=M.tau0,M.jawT=M.gillT=0,M.list=0,M.accel=M.accel0??M.accel}function U(M){let P=p.f;p=null,Pe(P),l.v.set(0,0,0),P.away.copy(P.pos).sub(l.pos).add(w.set(0,-.3,-.4)),P.mood?(P.mood("give",2.2),P.wary=O(40,80)):(P.busy=0,P.flee(l.pos,.8)),V(M)}function Ye(M){let P=p.f,Z=l.want,X=P.mouth(S),K=Ot(.35,P.L/.4);p.t+=M,p.T-=M;let Y=_.copy(Z).sub(X);Y.y=Ot(0,Y.y);let le=Y.length();if(Y.divideScalar(Ot(le,.001)),p.pull=Ie((le-.07)/.62,0,1),p.T<0)if(p.rest=!p.rest&&p.t>1.6&&O()<.35+.55*p.tired,p.rest)p.T=O(.5,1.3)*(1+p.tired);else{p.T=O(.6,1.6)*(1-.45*p.tired),p.power=O(.65,1)*(1-.78*p.tired)*(a.iced?.72:1);let z=O()<.3&&P.pos.y>-1.15&&p.tired<.7;p.dir.set(-Y.x*O(.2,1)+O(-.8,.8),z?1.2:-O(.05,.85),O(-.75,.45)),ps(P.pos.x)>a.edge(P.pos.z,-.45)&&(p.dir.x=-Math.sign(P.pos.x)*O(.5,1)),P.pos.z>-1.15&&(p.dir.z=-.6),P.pos.z<-2.2&&(p.dir.z=.6),P.pos.y<-1.55&&(p.dir.y=O(.1,.6)),p.dir.normalize()}let ae=p.rest?0:p.power;P.dir.copy(p.rest?Y:p.dir),P.go=p.rest?.5:(1.2+3.6*ae)*xn(1.5,Dh(.32/P.L)),P.turn=5.5,P.tau=.1,P.nose=0,P.coast=0,P.finT=.35+.5*(p.rest?1:0),P.jawT=.5+.25*ae*_t(p.t*21),P.gillT=.45+.3*_t(p.t*5),ae&&(P.lag=fe(P.lag,1*ae*_t(p.t*17),Ge(M,.04))),P.list=1.25*et(p.tired,.62,1)*(p.rest?1:.3),P.pos.addScaledVector(Y,p.pull*(p.rest?1.05:.42)*(1+.5*p.tired)/Dh(K)*M),p.tired=xn(1,p.tired+M*(.018+.075*p.pull*(p.rest?.5:1.3))/K),p.hand=xn(.9,p.hand*rm(-M/.25)+Ot(0,C.copy(Z).sub(p.tip).dot(Y))),p.tip.copy(Z);let[ce,_e,Ce,Le]=a.iced?[.18,.42,2.4,.14]:[.3,.75,1.2,.22],xe=ae&&p.t>.9?et(p.hand,ce,_e)*(.5+.5*ae):0;if(p.strain=Ie(p.strain+M*(xe>0?Ce*xe:-Le),0,1.1),p.slack=p.pull<.03?p.slack+M:Ot(0,p.slack-M*2),l.pos.copy(X),l.act=0,l.still=0,p.strain>.45&&!p.warned&&(p.warned=p.t,V(`Too hard. Move ${G} slowly.`)),p.strain<.15&&(p.warned=0),p.slack>1.2&&!p.loose&&(p.loose=!0,V(`The line is loose. Move ${G} up.`)),p.slack||(p.loose=!1),p.air>0){p.air-=M,p.air<=0?(P.pos.y=-.14,P.v=P.L*2,P.pitch=-.7,p.dir.set(p.dir.x,-.9,p.dir.z).normalize(),p.T=.5,te(P.pos,1.7,34),P.hidden=!1):P.hidden=p.air<.52;return}if(!a.iced&&X.y>-.1&&ae>.35&&P.heading(C).y>.22&&P.v>P.L*1.7){p.air=.62,te(X,1.5,26),V("It jumps.");return}if(p.slack>3&&O()<M*.8)return U("The line was loose, and the fish threw the hook.");if(p.strain>1&&p.t-p.warned>3)return U("You pulled too hard. The hook came out.");let Je=p.t>22;Je&&(p.tired=1),p.up=p.tired>.6&&X.y>(Je?-.7:-.27)&&Z.y>(Je?-.4:-.22)?p.up+M:Ot(0,p.up-M*.06),p.tired>.95&&P.pos.y<-.14&&(P.pos.y+=.14*M),p.tired>.62&&!p.said&&(p.said=!0,V("The fish is tired. Bring it to the surface.",6)),p.up>.45&&Ue(P)}let Oe=He("div",{id:"catch"});document.body.append(Oe);function Ue(M){let P=ve(M),Z=.92+.22*M.seed;Pe(M),te(M.pos,1.3,26),p=null,l.in=!1,b++,g={f:M,t:0,x:Ie(M.pos.x,-1,1),on:!u(),end:u()?4.2:5,from:M.pos.clone(),yaw:M.yaw,pitch:M.pitch,roll:M.roll,side:Go(M.yaw)<0?-1:1},g.on?g.at=e.getWorldDirection(re()).multiplyScalar(Ot(.44,M.L*1.5)).add(e.position).add(w.set(0,-.05*M.L,0)):M.hidden=!0;let X=M.L>x;if(X){x=M.L;try{localStorage.setItem("pond.fishing.longest",x.toFixed(4))}catch{}}Oe.replaceChildren(He("b",{textContent:Y_[P]}),He("span",{textContent:`${om(M.L)} \xB7 ${q_(M.L,P,Z)}${X&&b>1?" \xB7 your longest":""}`})),Oe.className="on",V(""),D()}function q(M){g.t+=M;let{f:P,x:Z,side:X,end:K}=g,Y=g.t;if(g.on){let le=et(Y,0,1.4);P.pos.lerpVectors(g.from,g.at,le),P.pos.x+=.012*_t(Y*1.3)*le,P.pos.y+=.008*_t(Y*.9)*le,P.yaw=g.yaw+Vi((X>0?-.28:Zt+.28)-g.yaw)*le+.09*_t(Y*.8)*le,P.pitch=fe(g.pitch,.2,le)+.03*_t(Y*1.1),P.roll=fe(g.roll,0,le)+.07*_t(Y*.63)*le,P.v=P.w=P.go=0,P.jawT=.4,P.gillT=.28+.26*_t(Y*4.2),P.finT=1,l.pos.copy(P.mouth(S)),l.v.set(0,0,0),Y>K&&(g.on=!1,Pe(P),P.v=P.L*.5,a.fx.bubbles(P.mouth(S),5,.02,.003),Oe.append(He("span",{textContent:"Released"})),P.mood?(P.away.set(X,-.22,-.95),P.mood("give",1.7),P.wary=60,P.fresh=!0):(P.busy=0,P.flee(w.copy(P.pos).add(C.set(-X*.3,.1,.3)),.8)))}else Y>K&&P.hidden&&(P.hidden=!1,P.pos.set(Z,-.16,tn-.1),P.v=P.L*.4,P.pitch=-.4,P.roll=0,P.yaw=Z>0?Zt-.5:.5,te(P.pos,1.1,24),Oe.append(He("span",{textContent:"Released"})),P.mood?(P.away.set(Z>0?-1:1,-.8,-.7),P.mood("give",1.7),P.wary=60,P.fresh=!0):(P.busy=0,P.flee(re(Z,0,tn+.2),1)));Y>K+1.7&&P.mood&&P.m!=="move"&&P.fresh&&!g.gone&&(g.gone=!0,P.spot=P.spot||[-1.35,-1.02,-2.35,-.15],P.pace=.8,P.way=[re((Z>0?-1:1)*a.edge(-2.7,.7),-1.1,-2.7),re(...P.spot.slice(0,3))],P.mood("move")),Y>K+2.8&&(Oe.className="",g=null,ee(l.want.x))}function Me(M){let P=p?p.f:g?.on?g.f:null;for(let ce in c)c[ce].visible=(l.in||!!P)&&ce===l.kind;let Z=c[l.kind],X=l.pos,K=l.v,Y=K.length(),le=l.yaw===0?1:-1,ae=w.copy(X);if(l.kind==="worm"){let ce=Z.body.pts,_e=l.L/6,Ce=Ie(-K.y*3.2,-1,1),Le=A*2*Zt*2.3;if(P){let xe=Go(P.yaw)*.005,Je=-_t(P.yaw)*.005;for(let z=0;z<7;z++){let pe=z-3,Se=ps(pe)/3,Re=_t(A*2.1+pe)*.004*Se;ce[z].set(X.x+xe+pe*_e*.17+Re,X.y-.008-l.L*.46*Se*(.35+.65*Se),X.z+Je+.01*Se+pe*.002)}}else for(let xe=0;xe<7;xe++){let Je=xe-3,z=ps(Je)/3;ce[xe].set(X.x+Je*_e*(1-.22*z*z*ps(Ce))-K.x*.035*z*z,X.y+z*z*.026*(Ce+.15)+.0045*z*_t(Le+Je*1.1)*(Y>.02?1:.25),X.z+.01*z*z*_t(Le*.8+Je))}Z.body.update(),Z.hook.position.set(X.x,X.y+.004,X.z),Z.hook.rotation.set(0,le<0?Zt:0,.2*_t(A*2)),ae.y+=.007}else if(l.kind==="jig")l.pitch+=(Ie(K.y*.55,-.9,.5)*(K.y<0?_t(A*23)*.5+.4:.25)-l.pitch)*Ge(M,.06),l.turn=(l.turn||0)+M*(1.1*_t(A*.7)+K.y*9),Z.position.set(X.x,X.y-.022,X.z),Z.rotation.set(0,l.turn,l.pitch,"YZX"),Z.h1.rotation.x=.25*_t(A*5),ae.y+=.001,P&&(Z.rotation.set(P.roll,P.yaw,P.pitch,"YZX"),ae.copy(X));else{let ce=l.kind==="popper",_e=xn(1,Y*1.6),Ce=A*2*Zt*(4+5*_e);l.pitch+=((ce?.42*(1-_e):Ie(-.12-K.y*.3,-.6,.5)*_e)-l.pitch)*Ge(M,.12),Z.position.copy(X),Z.rotation.set(ce?0:_e*.42*_t(Ce),(le>0?0:Zt)+(ce?0:_e*.2*_t(Ce+1)),l.pitch,"YZX"),P&&Z.rotation.set(P.roll,P.yaw,P.pitch,"YZX");for(let Le of[Z.h1,Z.h2])Le.rotation.x=.3*_t(Ce*.5+Le.position.x*9);ae.x+=le*Go(l.pitch)*l.L*.5,ae.y+=_t(l.pitch)*l.L*.5,P&&P.heading(ae).multiplyScalar(l.L*.5).add(X)}if(R.visible=l.in||!!P,T+=((g?.on?Ot(.44,g.f.L*1.5):1.5)-T)*Ge(M,.3),R.visible){let _e=!p&&g?.on,Ce=_e?ae.x+.16:l.want.x*.85+.55,Le=1.7,xe=Ie((.012-ae.y)/(Le-ae.y),.001,1),Je=fe(ae.x,Ce,xe),z=_e?ae.z-.04:fe(ae.z,tn+.5,xe),pe=p&&!p.rest?_t(A*90)*(.002*p.pull+.01*p.strain):0,Se=d*xn(.1,(.012-ae.y)*.16);if(u()){let Re=.004*_t(A*1.1)+pe;for(let be=0;be<4;be++){let me=be/3;R.pts[be].set(fe(ae.x,Xi,me)+Re*_t(Zt*me),fe(ae.y,0,me),fe(ae.z,tn,me))}return R.update()}R.pts[0].copy(ae),R.pts[1].set(fe(ae.x,Je,.33)-Se+pe,fe(ae.y,.012,.33),fe(ae.z,z,.33)),R.pts[2].set(fe(ae.x,Je,.67)-Se*.7-pe,fe(ae.y,.012,.67),fe(ae.z,z,.67)),R.pts[3].set(Je,.012,z),R.update()}}let de,ye;function We(M){m=M,f.visible=M,p&&(Pe(p.f),p=null),!(!M&&l.kind!=="jig")&&(M&&l.kind!=="jig"&&(h=l.kind),l.kind=M?"jig":h,l.L=Ei[l.kind].L,g||ee(l.want.x),k(l.want.x,M?-1:-.5),ye?.mark(),V(Ei[l.kind].hint,9))}function Ae(M){if(v=Ie(v+M*(l.act>.04&&l.act<1?1:-.35),0,9),v<3||p||g)return;let P=a.perch;if(P.call>0){P.call-=M;return}if(P.call=O(16,30),P.way=[re(Xi+O(-.3,.3),Ie(l.pos.y-.06,-1.5,-.5),tn-.42),re(Xi+O(-.25,.25),Ie(l.pos.y,-1.5,-.5),tn-.3),re((O()<.5?-1:1)*a.edge(-2.6,.2),-1.35,-2.6)],sm(P.at.x,P.at.z)>3.6){let Z=P.at.x<0?-1:1,X=re(Z*a.edge(-2.8,.4),-1.2,-2.8);P.fish.forEach(K=>K.pos.add(w.copy(X).sub(P.at))),P.goal.copy(X),P.at.copy(X)}}let D=()=>{de&&(de.textContent=`${b?`Caught: ${b}`:"No fish yet"}${x?` \xB7 Longest: ${om(x)}`:""}`)};function E(M){ye=X0("Lure",Object.entries(Ei).map(([X,{name:K}])=>[X,K]),()=>l.kind,X=>{J(X),ds()}),de=He("span"),D();let P=ye.mark,Z=[...ye.querySelectorAll("button")];ye.mark=()=>{P(),Z.forEach((X,K)=>{let Y=Object.keys(Ei)[K]==="jig";X.disabled=Y!==!!u(),X.title=X.disabled?Y?"For winter with ice":"Not through the ice":""})},ye.mark(),r.style.cursor="none",M.append(ye,...Ph(n,s),de),V(`${G[0].toUpperCase()+G.slice(1)} moves the lure. ${Ei[l.kind].next}`,12)}return{ui:E,lure:l,aim:k,choose:J,get H(){return p},get held(){return g},get caught(){return b},start:{season:"summer",hour:17.6,weather:"partly"},barAt:"top",busy:()=>!!(p||g),step(M,P){if(A=P,!!u()!==m&&We(!!u()),m&&(f.uT.value=Ot(.08,n.env.ice),Ae(M)),g&&q(M),o.near.value+=((g?.on?0:1)-o.near.value)*Ge(M,.3),N(M),Me(M),V.step(M),l.in&&!p&&l.act<.5)for(let Z of a.young||[])!Z.off&&Z.at.distanceTo(l.pos)<.75&&Z.t>(Z.look||0)&&O()<M*.5&&(Z.look=Z.t+O(8,16),Z.next=Z.t+5,Z.to=re(l.pos.x+O(-.1,.1),Ie(l.pos.y-.05,-1.7,-.2),l.pos.z-.12))}}}var{sin:Ci,cos:Ho,PI:Or,max:ei,min:Ri,abs:YS,sqrt:sl,floor:qi,ceil:$S,hypot:$_}=Math;function cm(i=4096,e=512,t=5){let n=fi(t),s=new Float32Array(i*e*4),r=new Float32Array(i*e*4),o=(p,g)=>p+(g-p)*n();for(let p=0;p<s.length;p+=4)s[p]=r[p]=.26,s[p+2]=r[p+2]=.5;let a=e-34,c=(p,g,d,y,b,x)=>{let A=d+p[g+3]*(1-d),T=d/A;p[g]+=(y-p[g])*T,p[g+1]+=(b-p[g+1])*T,p[g+2]+=(x-p[g+2])*T,p[g+3]=A},l=(p,g,d,y,b,x)=>{if(g<0||g>=e)return;let A=((e-1-g)*i+(p%i+i)%i)*4;c(s,A,d,y,b,x),b!==1&&c(r,A,d,y,b,x)},f=(p,g,d,y,b,x,A=.75)=>{y=ei(0,Ri(1,y));let T=o(-.5,.5),R=Ho(T),w=Ci(T),S=d*o(.8,1.15),_=ei(.5,d*A*o(.8,1.15)),C=d+1;for(let L=qi(g-C);L<=g+C;L++)for(let V=qi(p-C);V<=p+C;V++){let F=V+.5-p,H=L+.5-g,k=(F*R+H*w)/S,G=(H*R-F*w)/_,B=(1-sl(k*k+G*G))*Ri(S,_)+.5;B>0&&l(V,L,Ri(1,B),y,b,x)}},u=(p,g,d,y,b,x,A,T)=>{let R=d-p,w=y-g,S=R*R+w*w||1,_=b/2,C=_+1,L=Ri(1,b);for(let V=qi(Ri(g,y)-C);V<=ei(g,y)+C;V++)for(let F=qi(Ri(p,d)-C);F<=ei(p,d)+C;F++){let H=F+.5-p,k=V+.5-g,G=ei(0,Ri(1,(H*R+k*w)/S)),B=ei(_,.5)+.5-$_(H-R*G,k-w*G);B>0&&l(F,V,Ri(1,B)*L,x,A,T)}};function m(p,g,d,y,b,x){let A=o(-.025,.025),T=g-d,R=d*[o(.13,.18),o(.2,.27),o(.2,.25)][y],w=_=>p+A*(g-_)+(y===1?Ci((g-_)/d*5+b*9)*d*.006:0);u(p,g,w(T+d*.5),T+d*.5,ei(1.3,d*.017),.3*x,.5,b),u(w(T+d*.5),T+d*.5,w(T),T+d*.03,ei(.8,d*.008),.3*x,.5,b);let S=[.05,o(.24,.4),.08][y];if(y===1)for(let _=g-d*S;_>T+d*.015;){let C=(_-T)/(d*(1-S)),L=w(_),V=Ri(1,.16+1.25*C)*(C>.8?1-(C-.8)*1.6:1);for(let F of[-1,1]){if(n()<.13*C+.03)continue;let H=R*V*o(.55,1.18),k=o(.02,.2)+.3*(1-C),G=ei(5,qi(H/.85));for(let B=0;B<G;B++){let ie=n()**.8,Q=L+F*H*ie,J=_-H*k*ie*ie-o(-.6,1)*(1.2+3.4*Ci(ie*Or*.85)),ee=(.16+.2*ie+.16*(1-C)+(F<0?.1:0)+.12*(n()-.35))*x;f(Q,J,o(1.2,2.7),ee,0,b,.62)}n()<.5&&u(L,_,L+F*H*.55,_-H*k*.3,.8,.2*x,.5,b)}_-=d*o(.026,.058)*(.55+.6*C)}else for(let _=g-d*S;_>T;){let C=(_-T)/(d*(1-S)),L=w(_),V=C**.88*o(.74,1.1)+.02;for(let F of[-1,1]){let H=ei(1.4,R*V*o(.72,1.14)),k=y?o(.08,.26):o(.14,.36),G=ei(3,qi(H/1.25));for(let B=0;B<G;B++){let ie=n()**.62,Q=L+F*H*ie,J=_+H*ie*k+o(-1.6,1.8),ee=(.12+.22*ie+.1*(1-C)+(F<0?.09:0)+.15*(n()-.4))*x;f(Q,J,o(1,2.1),ee,0,b,.7)}}_-=o(1.7,3.4)}for(let _=0;_<5;_++)f(w(T)+o(-.6,.6),T+_*1.6,.8+.22*_,.36*x,0,b,1.5)}function h(p,g,d,y,b,x){let A=g-d,T=d*o(.24,.34),R=g-d*o(.22,.34),w=x?.82*b:.4*b,S=(L,V,F,H,k)=>{let G=L+Ho(F)*H,B=V+Ci(F)*H,ie=L+Ho(F)*H*.5+o(-1.4,1.4),Q=V+Ci(F)*H*.5+o(-.8,.8),J=(x?k>1.25?w:k>.8?.5*b:.33*b:w*(k<1?.86:1))*o(.85,1.12);if(u(L,V,ie,Q,k,J,.5,y),u(ie,Q,G,B,k*.85,J,.5,y),H>3.4){let ee=n()<.5?3:2;for(let te=0;te<ee;te++)S(G,B,F+o(-.62,.62),H*o(.58,.82),k*.64)}},_=p+o(-2,2);u(p,g,_,R,ei(1.6,d*.022),w,.5,y);for(let L=0;L<3;L++)S(_,R+o(-3,6),-Or/2+(L-1)*.42+o(-.15,.15),d*o(.145,.19),d*.013);let C=Array.from({length:19},()=>{let L=o(0,6.28),V=sl(n());return[p+Ho(L)*V*T*.72,A+d*.36+Ci(L)*V*d*.3,T*o(.28,.46)]}).sort((L,V)=>V[1]-L[1]);for(let[L,V,F]of C)for(let H=0,k=qi(F*F*.26)+12;H<k;H++){let G=o(0,6.28),B=sl(n()),ie=Ho(G)*B,Q=Ci(G)*B,J=(.3-.34*Q-.16*ie+.1*(1-(V-A)/d))*b*o(.62,1.3);f(L+ie*F,V+Q*F*.82,o(1.3,2.5),ei(.05,J),1,y,.85)}}for(let[p,g,d,y,b]of[[.74,150,170,330,14],[.92,130,130,300,6],[1.08,105,70,215,0]]){let x=Array.from({length:g},(A,T)=>{let R=(T+o(0,.9))/g*i,w=Ci(R/i*2*Or*3+1)+.7*Ci(R/i*2*Or*7+4)+o(-.9,.9);return{px:R,zone:w,h:o(d,y)*(.86+.16*Ci(R/i*2*Or*5+2)),t:o(.12,1),k:n()}}).sort((A,T)=>A.k-T.k);for(let A=0;A<i;A++)for(let T=qi(a-d*.24-3*n());T<a+4;T++)l(A,T,1,.1*p*o(.8,1.2),0,.5);for(let{px:A,zone:T,h:R}of x){let w=T>.45;for(let S=0;S<46;S++){let _=n(),C=R*(w?.22:.17)*(1.05-.75*_);f(A+o(-1,1)*C,a-b-R*(.05+(w?.3:.6)*_),R*o(.022,.04),o(.085,.15)*p,0,.5,.8)}}for(let{px:A,zone:T,h:R,t:w}of x)T>.75?h(A,a-b,R*.78,w,p,!1):T>.45?h(A,a-b,R*.72,w,p,n()<.6):m(A,a-b,R*(T<-.8?1.12:1),T<-.8?1:T<-.1?0:2,w,p)}for(let p=0;p<520;p++){let g=o(0,i),d=o(6,17),y=o(.12,1),b=n()<.7?1:0;for(let x=0;x<26;x++){let A=o(Or,2*Or),T=sl(n());f(g+Ho(A)*T*d*1.5,a+3+Ci(A)*T*d,o(1.4,2.8),(.2-.34*Ci(A)*T)*o(.65,1.3),b,y,.8)}}for(let p=0;p<260;p++){let g=o(0,i),d=o(3,13)*(n()<.12?1.7:1),y=o(.4,.74),b=d*1.35,x=d*.62;for(let A=qi(a+5-x);A<a+5;A++)for(let T=qi(g-b);T<=g+b;T++){let R=(T+.5-g)/b,w=(A+.5-a-5)/x,S=(1-sl(R*R+w*w))*x+.5;S>0&&l(T,A,Ri(1,S),y*(w<-.55-.25*R?1:.6)*o(.92,1.08),0,.02)}}for(let p of[s,r]){let g=new Float32Array(i);for(let d=0;d<i;d++){let y=0;for(;y<a&&p[((e-1-y)*i+d)*4+3]<.55;)y++;g[d]=a-y}for(let d=0;d<i;d++){let y=0;for(let x=-14;x<=14;x+=2)y+=g[(d+x+i)%i]/15;let b=y*(.56+.16*n());for(let x=qi(a-b);x<a+5;x++){let A=((e-1-x)*i+d)*4,T=p[A+3],R=(1-T)*Ri(1,(x-a+b)/5);if(R>.004){let w=R/(T+R);p[A]+=(.1-p[A])*w,p[A+1]+=(0-p[A+1])*w,p[A+2]+=(.5-p[A+2])*w,p[A+3]=T+R}}}}let v=p=>{let g=new Uint8Array(i*e*4);for(let y=0;y<g.length;y++)g[y]=ei(0,Ri(255,p[y]*255+.5));let d=new bi(g,i,e,fn);return d.wrapS=Hn,d.wrapT=Zi,d.generateMipmaps=!0,d.minFilter=Wt,d.magFilter=Rt,d.anisotropy=4,d.colorSpace=Bi,d.needsUpdate=!0,d};return{full:v(s),bare:v(r),line:1-(a+5)/e,aspect:i/e}}var Z_=`11 3.7 61 45 1.8 1;11 1.8 56 23 2.4 0;11 53.8 53 42 2.4 0;12 15.4 57 2 3.3 0;12 54 55 58 1.8 0;13 23.9 54 56 2.2 0;13 47.5 49 19 1.9 -1;2 31.8 89 16 2 0;14 50.7 74 9 2.1 1;15 20.7 71 50 3 0
0 40.5 56 32 2.2 1;0 9.2 59 9 2.3 0;0 56.7 60 43 2.5 -1;1 25.8 60 14 2.7 0;1 54.4 63 40 3.4 -1;20 41.4 45 17 1.3 0;20 22.2 40 15 2.2 0;20 46.2 33 58 2.5 1;19 45 45 8 2.9 -1;19 30.7 27 58 3.1 1
18 36.9 38 47 0 -1;18 50.1 33 22 3.5 -1;18 58.9 32 41 3.2 -1;19 50.8 8 52 .8 0;19 46.3 10 37 2.7 1;19 55.3 6 24 3.7 1;18 24.2 -34 23 1.9 -1;18 55.3 -26 18 2 -1;19 2.6 -29 53 2.6 0;18 21 -29 50 2.7 1;18 28 -25 25 2.8 1;18 45.7 -26 59 3.2 -1;18 5.8 -30 25 3 1;19 6.9 -27 40 3.3 1
16 29.4 -26 26 1 1;17 33.6 -37 6 1.6 -1;17 37.3 -43 0 1.9 0;16 .3 -22 37 2.3 -1;16 5.4 -19 48 2.6 -1;16 50.2 -34 18 2.3 1;17 42.5 -39 2 2.4 -1;15 58.9 -26 7 2.9 -1;16 21.2 -25 36 2.9 -1;16 35.9 -28 13 2.8 -1;17 30.8 -37 18 2.7 -1
15 17 -9 23 2.6 -1;14 50.9 -16 3 2.8 0;13 25.2 -11 10 1 -1;12 41.7 -1 27 2.7 0;13 2.2 10 58 2.8 1;14 15.7 19 11 0 1;14 45 27 4 2.4 1;13 54.7 18 24 2.7 0;14 32.1 38 19 3 0;15 1.9 40 23 3.5 1;15 34.7 26 43 2.2 0;16 30.2 21 29 2.8 1;16 41.3 31 36 2.8 0;17 15 36 49 3.2 1;16 42.9 38 55 3.5 1;17 .3 30 56 3.9 0
17 34.9 12 34 2.1 0;17 10.4 -15 43 2.4 0;16 37.2 -10 34 2.6 -1;16 14.3 -3 42 2.8 1;17 43.5 4 34 2.8 1;10 8.4 11 58 1.4 -1;11 49.1 14 34 2.1 0;10 20 19 51 2.1 1;11 14.1 20 31 2.6 0;11 14.2 15 26 3.3 0;9 45.9 23 46 3 0;7 45.3 28 2 1.1 1;7 34.6 31 53 1.6 0;6 37.7 16 24 1.9 0;6 22.9 22 31 2.9 1;6 43.9 25 8 3.1 1
7 39.3 5 13 .3 0;7 27.2 8 17 2.9 -1;6 45.1 -16 43 -1.5 -1;6 58.6 -28 58 1.5 -1;7 8.4 -26 24 1.8 0;6 22.7 -17 57 2 -1;7 24.1 -29 18 2.5 -1;5 14.5 -8 12 .1 -1;5 55.2 7 24 .5 1;5 25.1 6 21 1.6 -1;5 36.2 -1 12 1.7 -1;5 40.8 -1 57 1.8 -1;5 32 -0.3 0 2.2 -1;5 47.8 -9 40 2.1 -1;5 35.4 -5 55 2.8 -1
4 35.9 16 31 .9 1;5 26.3 28 36 1.7 -1;3 47.5 24 6 2.9 -1;3 44.9 24 7 3.7 -1;3 45.8 24 22 3.9 -1;3 49.2 24 3 3.6 -1;5 37.6 21 9 3 -1;5 16.7 46 0 .1 0;5 59.5 44 57 1.9 0;5 59.7 37 13 2.6 -1;4 57 33 10 2.7 1;3 24.3 49 52 1.8 0;3 8.2 40 57 2.1 -1;0 8.4 29 5 2.1 -1;1 9.7 35 37 2.1 1;2 3.9 42 20 2.3 1
23 4.8 15 12 2.5 -1;23 3.8 28 5 2.4 1;0 13.2 15 11 2.8 -1;21 44.2 9 53 2.4 1;2 7.2 23 28 2 1;1 54.6 20 48 2.6 0;0 43.6 -17 59 2 1;3 2.3 4 5 2.5 1;22 57.7 -29 37 1.2 0;21 31.6 -5 34 2.9 0;22 5.8 -0.3 0 3 0;21 47 -16 8 2.9 0;20 21 -14 47 3.1 1;9 27.6 -8 40 2 1
12 15.8 -17 33 2.6 -1;12 34.4 -23 24 2.7 0;12 29.9 -16 31 3 0;12 10.1 -22 37 3 1;17 56.6 51 29 2.2 1;17 30.4 52 18 2.8 0;21 18.6 62 35 2.5 0;12 56 38 19 2.9 0;5 32.7 -17 49 2.6 0;5 28.2 -20 46 2.8 0;5 39.6 -34 4 2.6 -1;8 3.6 -40 0 2.3 -1;20 37.5 14 36 3.6 0;20 39.6 15 55 3.8 -1;5 7.8 -5 5 2.8 0`,{sin:Yi,cos:ti,PI:Nh,log10:J_,sqrt:K_,abs:hm,floor:KS}=Math,Br=Nh/180,j_=[[192.859,27.128],[266.405,-28.936]].map(([i,e])=>new W(ti(e*Br)*ti(i*Br),ti(e*Br)*Yi(i*Br),Yi(e*Br)));function um(){let i=fi(8),e=[],t=[],n=(r,o,a)=>{e.push(r.x,r.y,r.z),t.push(o,a,i())};for(let r of Z_.split(/[;\n]/)){let[o,a,c,l,f,u]=r.trim().split(" ").map(Number),m=(o+a/60)*15*Br,h=c<0||Object.is(c,-0),v=(hm(c)+l/60)*(h?-1:1)*Br;n(new W(ti(v)*ti(m),ti(v)*Yi(m),Yi(v)),f,u)}for(let r=0;r<5200;r++){let o=2*i()-1,a=i()*2*Nh,c=K_(1-o*o),l=new W(c*ti(a),c*Yi(a),o),f=hm(l.dot(j_[0]));i()>.42+.58*Math.exp(-((f/.22)**2))||n(l,6.2+J_(.003+.997*i())/.5*.92,i()<.25?1:i()<.3?-1:0)}let s=new it;return s.setAttribute("position",new Ne(e,3)),s.setAttribute("st",new Ne(t,3)),s}function fm(i,e,t,n){let s=(c,l)=>{let f=e-c,u=Yi(l),m=ti(l),h=Yi(t)*u+ti(t)*m*ti(f),v=Yi(f)*m,p=ti(f)*m*Yi(t)-u*ti(t);return[v*ti(n)-p*Yi(n),h,-(p*ti(n)+v*Yi(n))]},r=s(0,0),o=s(Nh/2,0),a=s(0,Nh/2);return i.set(r[0],o[0],a[0],r[1],o[1],a[1],r[2],o[2],a[2])}var{sin:cn,cos:ks,tan:Hf,PI:Vr,max:dm,min:mm,abs:Q_,exp:uT}=Math,Wf=(i,e=1)=>Math.atan2(i,e),eb=.075,tb=-.1,pm=i=>`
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
}`;function nb(){let i=[],e=(t,n,s,r,o,a,c=.003,l=.55)=>{for(let f=0;f<t;f++){let u=(f+a)/t*2*Vr,m=[],h=[],v=[],p=7;for(let d=0;d<=p;d++){let y=d/p,b=r*cn(Vr*mm(1,.1+y*.9)**.85)**.75,x=n+l*y*y,A=.004+ks(n+l*y*.5)*s*y,T=c+cn(n+l*y*.45)*s*y;for(let R of[-1,0,1]){let w=.3*b*R*R;m.push(ks(u)*(A-w*cn(x))-cn(u)*b*R,T+w*ks(x),cn(u)*(A-w*cn(x))+ks(u)*b*R),h.push(o,y)}if(d<p)for(let R=0;R<2;R++){let w=d*3+R;v.push(w,w+1,w+3,w+1,w+4,w+3)}}let g=new it;g.setAttribute("position",new Ne(m,3)),g.setAttribute("uv",new Ne(h,2)),g.setIndex(v),g.computeVertexNormals(),i.push(g)}};return e(4,.06,.06,.0125,4,.2,.001,.25),e(8,.2,.062,.0115,0,0),e(8,.48,.058,.011,1,.5),e(7,.78,.051,.01,2,.2),e(6,1.05,.043,.0085,3,.1),e(16,.85,.022,.0016,5,0,.006,.3),e(12,1.15,.024,.0014,5,.4,.006,.2),$n(i)}function ib(){let i=[],e=[],t=[],n=(m,h,v,p,g=[0,0,0])=>{[m,h,v].forEach((d,y)=>{i.push(...d),e.push(...p),t.push(g[y])})},s=[.03,.02,.012],r=[.75,.74,.7],o=[.55,.36,.05];for(let m of[-1,1]){let h=[[.2,.04,.1],[.22,.02,.42],[.13,0,.86],[-.1,0,.84],[-.24,.02,.42],[-.22,.04,.1]].map(([p,g,d])=>[p,g,d*m]),v=[.1,.45,.9,.9,.45,.1];n(h[0],h[1],h[5],s,[v[0],v[1],v[5]]),n(h[1],h[4],h[5],s,[v[1],v[4],v[5]]),n(h[1],h[2],h[4],s,[v[1],v[2],v[4]]),n(h[2],h[3],h[4],s,[v[2],v[3],v[4]]);for(let p=0;p<5;p++){let g=.11-p*.048;n([g+.022,0,.85*m],[g-.026,0,.85*m],[g-.012-.018*p,.03,(1.1-.035*Q_(p-1))*m],s,[.9,.9,1.15])}}let a=[[.46,.012,.5],[.4,.04,.5],[.3,.062,.5],[.1,.085,0],[-.15,.075,0],[-.32,.035,0]],c=7,l=([m,h],v)=>[m,.01+h*ks(v/c*2*Vr),h*.95*cn(v/c*2*Vr)];for(let m=0;m<5;m++)for(let h=0;h<c;h++){let v=m===0?o:m<2?r:s;n(l(a[m],h),l(a[m+1],h),l(a[m],h+1),v),n(l(a[m+1],h),l(a[m+1],h+1),l(a[m],h+1),v)}n([-.26,.02,.05],[-.26,.02,-.05],[-.56,.01,.15],r),n([-.26,.02,-.05],[-.56,.01,-.15],[-.56,.01,.15],r);let f=new it;f.setAttribute("position",new Ne(i,3)),f.setAttribute("color",new Ne(e,3)),f.setAttribute("aW",new Ne(t,1)),f.computeVertexNormals();let u=new Fe(f,new lt({side:Et,uniforms:{...Te,uBeat:{value:0}},vertexShader:"attribute vec3 color;attribute float aW;uniform float uBeat;varying vec3 vC,vN,vW;void main(){vec3 p=position;float s=sign(p.z);p.y+=uBeat*aW*aW*.62;p.z-=s*abs(uBeat)*aW*aW*.18;vC=color;vN=mat3(modelMatrix)*normalize(normal+vec3(0.,0.,-s*uBeat*aW*.8));vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:St+"varying vec3 vC,vN,vW;void main(){vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec3 E=uSkyCol*(.75+.75*N.y)+uSunCol*.8*max(dot(N,uSunAir),0.);vec3 c=mix(vC*E,uSkyCol*vec3(.92,1.,1.06)*.8,.10);gl_FragColor=vec4(c,1.);}"}));return u.frustumCulled=!1,u}function Fh({scene:i,cam:e,gl:t,post:n,life:s,world:r,change:o,canvas:a}){s.W.close=!0,Te.uPadLight.value=.45,r.low=[.25,Wa+.36];let c=s.W,l=cm(),f={tShore:{value:l.full},tBare:{value:l.bare},uStar:{value:new st},uMilky:{value:0},uLod:{value:1.6},uAlt:{value:.5},uCover:{value:0},uFog:{value:0},uMoon:{value:.9},uSlab:{value:new De}},u=new Qt(70,1,.05,400),m=new Qt,h=new pt;u.layers.set(3),u.layers.enable(4),m.layers.set(3);let v=new Pt(4,4,{type:Fn,samples:4,generateMipmaps:!0,minFilter:Wt,magFilter:Rt}),p=new Pt(4,4,{type:Fn,samples:2}),g="uniform vec2 uSlab;float snowTop(vec2 p){float w=p.y+.7*sin(p.x*.41),a=.5+.24*sin(w*1.05+p.x*.33)+.14*sin(p.x*1.27-w*.62+2.1)+.09*sin(p.x*2.9+w*1.7+.6)+.035*sin(p.x*6.3-w*4.1);return uSlab.y*(.62+.72*a);}",d="varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",y={...Te,...f},b=new Fe(new Qi(300,300,300),new lt({uniforms:y,side:nn,depthWrite:!1,vertexShader:d,fragmentShader:St+pm(l)+"varying vec3 vW;void main(){gl_FragColor=vec4(view(normalize(vW-cameraPosition),1.,0.),1.);}"}));b.renderOrder=-10;let x=`vec2(atan(d.x,-d.z)/2.0944+.185,${l.line.toFixed(5)}+(asin(d.y)-.0004)/.250)`,A=new _a(um(),new lt({uniforms:{...y,uPx:{value:1},uShow:{value:0}},transparent:!0,depthWrite:!1,blending:_r,vertexShader:St+"uniform sampler2D tShore,tBare;uniform mat3 uStar;uniform float uPx,uShow,uCover;attribute vec3 st;varying vec4 vC;varying float vS;void main(){vec3 d=uStar*position;float e=d.y;vec2 uv="+x+";float tree=uv.y<.98?(uLeaves>.5?textureLod(tShore,uv,1.).a:textureLod(tBare,uv,1.).a):0.,air=exp(-.16/max(e+.02,.02)),tw=1.+.35*smoothstep(.35,.05,e)*sin(uTime*(5.+4.*st.z)+st.z*60.);float b=pow(2.512,1.9-st.x)*air*tw*uShow*(1.-tree)*smoothstep(.0,.03,e);vC=vec4(st.y>.5?vec3(1.,.80,.60):st.y<-.5?vec3(.78,.88,1.):vec3(1.,.97,.93),b);vS=uPx*(1.9+2.1*smoothstep(3.4,-1.,st.x));gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+d*140.,1.);gl_PointSize=vS;if(b<.006||e<0.)gl_Position=vec4(2.,2.,2.,1.);}",fragmentShader:"varying vec4 vC;varying float vS;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vC.rgb*vC.a*exp(-r*r*3.2)*smoothstep(1.,.7,r),1.);}"}));A.renderOrder=-9;let T=new it,R=[],w=[],S=170,_=150;for(let Pe=0;Pe<=S;Pe++){let U=.25*560**(Pe/S);for(let Ye=0;Ye<=_;Ye++){let Oe=(Ye/_-.5)*2.7;if(R.push(cn(Oe)*U,0,-ks(Oe)*U),Pe<S&&Ye<_){let Ue=Pe*(_+1)+Ye;w.push(Ue,Ue+1,Ue+_+1,Ue+1,Ue+_+2,Ue+_+1)}}}T.setAttribute("position",new Ne(R,3)),T.setIndex(w);let C=new Fe(T,new lt({uniforms:{...y,tMir:{value:p.texture},uMirM:{value:h},uRip:Te.uRip},side:Et,vertexShader:St+Mi+g+"varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;float d=length(vW.xz);if(uIce<.5)vW.y+=wave(vW.xz,uTime).x*smoothstep(26.,6.,d);else vW.y+=snowTop(vW.xz);gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fragmentShader:St+Mi+g+pm(l)+`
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
      }`}));for(let Pe of[b,C,A])Pe.frustumCulled=!1,Pe.layers.set(4),i.add(Pe);let L=i.children.find(Pe=>Pe.isGroup&&Pe.children.length===8),[,,V,,F,,,H]=L.children,k=Pe=>Pe.traverse(U=>{U.isMesh&&U.layers.enable(3)});k(V),F.children.slice(0,2).forEach(k),k(H);for(let Pe of["loon","turtle","frog","beaver"])c[Pe].group&&k(c[Pe].group);let G=pi(nb(),$e({vd:Mi+"uniform float uBloom;",v:"vec3 o=M[3].xyz;float gs=smoothstep(0.,.16,uPads*1.16-.93);vec3 l=P-o;float bl=uv.x>3.5&&uv.x<4.5?1.:uBloom;l.xz*=mix(.30,1.,bl);l.y*=mix(1.35,1.,bl);N=normalize(mix(vec3(N.x,.3,N.z),N,bl));P=o+l*gs;P.y+=wave(o.xz,uTime).x+.003;if(gs<.02)P=vec3(0.,60.,0.);vX.xy=uv;",f:`
    float t=vX.y,k=vX.x;if(k<3.5){alb=mix(vec3(.60,.61,.52),vec3(.74,.74,.73),smoothstep(.0,.5,t));alb=mix(alb,vec3(.74,.60,.62),.18*smoothstep(1.5,.0,k)*smoothstep(.4,1.,t));tr=vec3(.46,.47,.42);gl=.12;ao=mix(.55,1.,t)*mix(1.,.86,k/4.);}
    else if(k<4.5){alb=mix(vec3(.10,.14,.04),vec3(.15,.09,.045),t);gl=.3;}else{alb=mix(vec3(.62,.34,.03),vec3(.80,.52,.05),t);tr=alb*.4;gl=.1;ao=.9;}`}),Sf.map((Pe,U)=>({p:[Pe.x,0,Pe.z],r:[0,Pe.yaw,0],s:Pe.R*(1.02+.1*(U%3))})),[3]);i.add(G);let B=new Sn,ie=new Tn(-1,1,1,-1,0,1),Q={...y,tA:{value:v.texture},uRes:{value:new De},uTan:{value:.7},uPD:{value:.6},uRot:{value:new st},uE:{value:new W},uFw:{value:new W(0,0,-1)},uExp:{value:1},uDa:{value:0},uGrain:{value:1},uFall:{value:new De}},J=new it;J.setAttribute("position",new Ne([-1,-1,0,3,-1,0,-1,3,0],3));let ee=new Fe(J,new lt({uniforms:Q,depthTest:!1,depthWrite:!1,transparent:!0,vertexShader:"varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:St+Mi+g+`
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
      }`}));ee.frustumCulled=!1,B.add(ee);let te=ib(),N={t:0,on:0,wait:25,b:0};te.layers.set(3),te.visible=!1,i.add(te);let ge=new De,$=new un(0,0,0,"YXZ"),j=.6,oe=.5,we=()=>c.here.eagle&&c.dark<.6&&r.w.fog<.5&&r.w.rain<.5,ve=te.position,ze=(Pe=Math.random()<.5?-1:1)=>{we()&&!N.on&&(N.on=1,N.t=16,N.s=Pe)};return{cut:{low:.64,mirror:[.28,.58],high:.38},targets:[v,p],start:{},barAt:"bottom",A:f,stars:A,fly:ze,bright:()=>(r.alt??1)>-.05?Q.uExp.value*oe:0,ui(Pe){Pe.append(...Ph(r,o),...q0(s,U=>{U==="Beaver"?c.beaver.call(r.env.iced?"cross":["surface","slap","carry"][N.b++%3]):U!=="Eagle"?s.call(U):ze()},U=>U!=="Eagle"||we()))},step(Pe){if(c.eagle.want=!1,N.t+=Pe,!N.on){(N.wait-=Pe)<0&&we()&&(N.on=1,N.t=0,N.s=Math.random()<.5?-1:1),te.visible=!1;return}let U=N.s*(-88+2.05*N.t),Ye=N.s*N.t*.46,Oe=21,Ue=14.5+2.6*cn(N.t*.06)+1.1*cn(N.t*.21);if(N.t>88){N.on=0,N.wait=90+200*Math.random();return}ve.set(U+Oe*ks(Ye),Ue,-54+Oe*.8*cn(Ye));let q=Wf(ks(Ye)*N.s*.8,-cn(Ye)*N.s)*-1;te.rotation.set(-.4*N.s,q,0,"YXZ"),te.visible=!0;let Me=N.t%11,de=et(Me,0,.4)*(1-et(Me,1.5,2.1));te.material.uniforms.uBeat.value=.1+.02*cn(N.t*1.7)+de*.75*cn(N.t*2*Vr*2.7)},camera(Pe,U){let Ye=Pe.aspect<1?-.02:-.035;Pe.position.set(.01*cn(U*.23),-.075,.01*cn(U*.17)),Pe.rotation.set(Ye,tb+.003*cn(U*.19),0,"YXZ"),Pe.updateMatrixWorld()},over(Pe,U=!0,Ye=0){t.getDrawingBufferSize(ge),n.out&&ge.set(n.out.width,n.out.height),Q.uGrain.value=n.out?0:1;let Oe=ge.x,Ue=ge.y;(v.width!==Oe||v.height!==Ue)&&(v.setSize(Oe,Ue),p.setSize(Oe>>1,Ue>>1));let q=Te.uIce.value>.5?r.env.ice:0,Me=Ue*Ye*(q?.3:1)|0;v.scissorTest=Ye>0,v.scissor.set(0,Me,Oe,Ue-Me);let de=e.fov*Vr/360;j=q?1.9:.62;let ye=.1*Hf(de),We=eb+(q?.02+.21*r.env.snow:0),Ae=-Wf(We/j)-Wf(ye);u.fov=e.fov,u.aspect=e.aspect,u.updateProjectionMatrix(),u.position.set(e.position.x,We+(q?0:.35*c0(0,-.3,Pe)),e.position.z),u.rotation.set(Ae,e.rotation.y,.0022*cn(Pe*.5),"YXZ"),u.updateMatrixWorld(),m.position.set(u.position.x,-u.position.y,u.position.z),m.rotation.set(-u.rotation.x,u.rotation.y,-u.rotation.z,"YXZ"),m.fov=u.fov,m.aspect=u.aspect,m.near=.05,m.far=400,m.updateProjectionMatrix(),m.updateMatrixWorld(),h.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse),f.uAlt.value=r.alt??.5,f.uCover.value=r.w.cloud,f.uFog.value=r.w.fog,f.uMoon.value=r.season==="now"?r.moon?.lit??.9:.95;let D=Ie(Te.uSunCol.value.y/.135,0,1)*Te.uNight.value,E=A.material.uniforms;Q.uDa.value=.34*D,fm(f.uStar.value,r.lst||0,43.98*Vr/180,Wa),f.uMilky.value=(1-et(r.alt??0,-.3,-.2))*(1-.97*et(D,.02,.5))*(1-r.w.fog),E.uShow.value=1.1*(1-et(r.alt??0,-.26,-.08))*(1-.62*et(D,.02,.6))*(1-et(r.w.cloud,.15,.9))*(1-r.w.fog),E.uPx.value=Ue/900,A.visible=E.uShow.value>.002;let M=dm(.0045,Te.uSkyCol.value.x*.3+Te.uSkyCol.value.y*.6+Te.uSkyCol.value.z*.1)/Te.uPass.value;oe=M,Q.uExp.value=mm(11,.92*(.87/M)**.7)*(q?1-.3*r.env.snow:1),Q.uRes.value.set(Oe,Ue),Q.uTan.value=Hf(de),f.uLod.value=Math.log2(2*Hf(de)/Ue/(.25/512)),Q.uPD.value=j,Q.uRot.value.setFromMatrix4(u.matrixWorld),Q.uE.value.copy(u.position),Q.uFw.value.set(-cn(u.rotation.y),0,-ks(u.rotation.y)),f.uSlab.value.set(dm(.05,q),.16*r.env.snow),Q.uFall.value.set(r.w.rain,r.w.snow);let P=Te.uPass.value;Te.uSkyCol.value.multiplyScalar(1/P);let Z=Te.uMir.value;U&&(Te.uMir.value=5,t.setRenderTarget(p),t.setClearColor(0,0),t.clear(),t.render(i,m)),Te.uMir.value=4,t.setRenderTarget(v),t.clear(),t.render(i,u),Te.uMir.value=Z,t.setRenderTarget(n.out),t.render(B,ie),Te.uSkyCol.value.multiplyScalar(P)}}}var{round:Bs,floor:ym,min:ms,max:Pi,abs:gm,cos:sb,sqrt:_m,PI:rb}=Math,zh=864e5,bm=Date.UTC(1940,0,1),wm=43.98,Mm=-69.62,Bn=(i,e,t)=>Bs((Date.UTC(i,e-1,t)-bm)/zh),Hr=i=>new Date(bm+i*zh),qo=i=>Hr(i).toISOString().slice(0,10),rl=i=>Bn(...i.split("-").map(Number)),Gr=(i,e={month:"long",day:"numeric",year:"numeric"})=>Hr(i).toLocaleDateString("en-US",{timeZone:"UTC",...e}),Os=i=>`${Bs(i*9/5+32)} \xB0F`,Wo=i=>`${Pi(1,Bs(i/.0254))} in`,sr=(i,e={},t)=>{let n=document.createElementNS("http://www.w3.org/2000/svg",i);for(let s in e)n.setAttribute(s,e[s]);return t?.append(n),n},Be={n:0},Sm=["hi","lo","mean","snow","rain","cloud","wind","water","ice","cover"],ob="temperature_2m_mean,temperature_2m_max,temperature_2m_min,snowfall_sum,precipitation_sum,cloud_cover_mean,wind_speed_10m_max",Tm="https://archive-api.open-meteo.com/v1/archive",Zf=()=>{let i=Ls();return Bn(i.year,i.month,i.day)};function ab(i){let e=atob(i),t=e.length/7,n=Pi(t,Zf())+400;for(let s of Sm)Be[s]=new Float32Array(n);Be.n=Be.archive=t;for(let s=0;s<t;s++){let r=o=>e.charCodeAt(s*7+o);Be.mean[s]=r(0)/2-45,Be.hi[s]=r(1)/2-45,Be.lo[s]=r(2)/2-45,Be.snow[s]=r(3)/4,Be.rain[s]=(r(4)/20)**2,Be.cloud[s]=r(5)/100,Be.wind[s]=r(6)}}function vm(i){let e=rl(i.time[0]),t=i.temperature_2m_mean,n=t.findLastIndex(Number.isFinite);if(!(e>Be.n))for(let s=Pi(0,Be.archive-e);s<=n;s++){let r=e+s;if(Be.n=Pi(Be.n,r+1),!Number.isFinite(t[s])){for(let o of Sm)Be[o][r]=Be[o][r-1];continue}Be.mean[r]=t[s],Be.hi[r]=i.temperature_2m_max[s],Be.lo[r]=i.temperature_2m_min[s],Be.snow[r]=i.snowfall_sum[s]||0,Be.rain[r]=i.precipitation_sum[s]||0,Be.cloud[r]=(i.cloud_cover_mean[s]??50)/100,Be.wind[r]=i.wind_speed_10m_max[s]||10}}async function lb(i){if(!i?.cloud_cover_mean)return;let e=rl(i.time[0]);e>Be.n&&await fetch(`${Tm}?latitude=${wm}&longitude=${Mm}&start_date=${qo(Be.n)}&end_date=${qo(e-1)}&daily=${ob}&timezone=America%2FNew_York`,{signal:AbortSignal.timeout(2e4),referrerPolicy:"no-referrer"}).then(t=>t.ok?t.json():null).then(t=>{t?.daily&&vm(t.daily)}).catch(()=>{}),vm(i),Am()}var Jf=i=>{let e=Hr(i);return Bs((e-Date.UTC(e.getUTCFullYear(),0,1))/zh)+1};function Am(){hh(Array.from({length:Be.n},(i,e)=>({t:Be.mean[e],snowfall:Be.snow[e],rain:Be.rain[e],doy:Jf(e)})),(i,e,t,n)=>{Be.water[i]=e,Be.ice[i]=t,Be.cover[i]=n},.18)}var Xo=new Map;function Uh(i){if(!Xo.has(i)){let e={v:null};Xo.set(i,e),Xo.size>40&&Xo.delete(Xo.keys().next().value);let t=`${i<Zf()-60?Tm:"https://api.open-meteo.com/v1/forecast"}?latitude=${wm}&longitude=${Mm}&start_date=${qo(i)}&end_date=${qo(i+1)}&hourly=temperature_2m,cloud_cover,precipitation,snowfall,wind_speed_10m&timezone=GMT&timeformat=unixtime`;fetch(t,{signal:AbortSignal.timeout(2e4),referrerPolicy:"no-referrer"}).then(n=>n.ok?n.json():null).then(n=>{let s=n?.hourly;s?.temperature_2m?.slice(0,29).every(Number.isFinite)&&(e.v=s)}).catch(()=>{})}return Xo.get(i).v}var Xf=i=>i>.08?Ie(.16+.42*_m(i/3),0,1):0,qf=i=>i>.05?Ie(.28+.6*_m(i/2),0,1):0,Yf={fog:0,storm:0};function xm(i,e,t){let n=!t&&Uh(i);if(n){let h=Hr(i),v=Ie((vf(h.getUTCFullYear(),Jf(i),e)/1e3-n.time[0])/3600,0,n.time.length-1.001),p=ym(v),g=v-p,d=A=>fe(n[A][p]??0,n[A][p+1]??0,g),y=d("snowfall"),b=d("precipitation"),x=Pi(qf(y),y>.05?0:Xf(b));return{...Yf,cloud:Pi(d("cloud_cover")/100,x>.2?.92:0),snow:qf(y),rain:y>.05?0:Xf(b),wind:Ie(d("wind_speed_10m")/40,.04,1),air:d("temperature_2m"),kmh:d("wind_speed_10m")}}let s=Be.rain[i],r=Be.snow[i],o=Be.wind[i]*.62,a=t?Be.mean[i]:(Be.hi[i]+Be.lo[i])/2-(Be.hi[i]-Be.lo[i])/2*sb((e-3.5)/24*2*rb);if(t)return{...Yf,cloud:Be.cloud[i],rain:r>.4||s<1?0:Ie(s/26,.12,.85),snow:r>.4?Ie(r/14,.2,1):0,wind:Ie(o/40,.04,1),air:a,kmh:o};let c=s>.6,l=Ie(.12+s/18,0,1),f=(i*7.31+13.7)%24,u=ms(gm(e-f),24-gm(e-f)),m=c&&u<12*l?1:0;return{...Yf,cloud:m?Pi(.9,Be.cloud[i]):Be.cloud[i],rain:m&&r<.4?Xf(s/24/l):0,snow:m&&r>=.4?qf(r/24/l):0,wind:Ie(o/40,.04,1),air:a,kmh:o}}var cb=(i,e)=>(i.snow>.05?i.snow>.75?"heavy snow":"snow":i.rain>.05?i.rain>.72?"heavy rain":i.rain<.3?"light rain":"rain":i.cloud>.85?"cloudy":i.cloud>.3?e?"some clouds":"sun and clouds":e?"clear":"sun")+(i.kmh>38?", strong wind":"");function $f(){let i=[];for(let e=1940;Bn(e,11,1)<Be.n;e++){let t=Bn(e,7,1),n=ms(Bn(e+1,7,1),Be.n),s={y:e,seg:[],days:0,top:0,at:t},r=-1;for(let o=t;o<=n;o++){let a=o<n?Be.ice[o]:0;a>.01?(r<0&&(r=o),s.days++,a>s.top&&(s.top=a,s.at=o)):r>=0&&(s.seg.push([r,o-1]),r=-1)}s.first=s.seg[0]?.[0],s.last=s.seg.at(-1)?.[1],s.open=s.last===Be.n-1,s.now=Bn(e+1,7,1)>Be.n,i.push(s)}return i}function Em(i){let{world:e,life:t,fade:n,canvas:s,manual:r}=i;if(document.head.append(He("style",{textContent:`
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
.phone #list{inset:0;bottom:0!important;width:auto;z-index:6;border-radius:0;font-size:15px;padding:max(0px,env(safe-area-inset-top)) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)}.phone #list td{padding:9px 8px}.phone #list th{padding:10px 8px;top:52px}.phone #list .close{display:block;position:sticky;top:0;width:100%;min-height:52px;background:#1d160d;font-size:16px;font-weight:600;text-align:left;padding:0 8px;z-index:1}`})),!window.WEATHER_DAYS)return document.body.append(He("p",{id:"day",textContent:"The weather table (weather.js) is missing."})),{};ab(window.WEATHER_DAYS),Am();let o=Fh(i),a=!0,c=_=>n(()=>{a=_,Te.uPadLight.value=_?.45:1});e.onSeason=null;let l={i:0,h:12,frac:0,live:!0,play:null,faded:-9,t:0},f=()=>ms(Be.n-1,Zf());l.i=f();let u=(_,C)=>{let L=Ie(_,0,Be.n-1),V=Pi(0,L-1),F=Be.ice[V]>0==Be.ice[L]>0,H=F?C:C<.5?0:1,k=B=>fe(Be[B][V],Be[B][L],H),G=k("ice");return{water:k("water"),ice:G,snow:G>0?Ie(k("cover")/.12,0,.9):0,deep:k("cover"),doy:Jf(L)}},m=()=>{let _=Hr(l.i),C=l.play==="year",L=C?l.frac:l.h/24,V=xm(l.i,l.h,C),F=u(l.i,L);F.air=V.air,e.past={year:_.getUTCFullYear(),doy:F.doy,frac:L,env:F,wx:V},e.hour=l.h,e.year()},h=_=>_.ice>.01;function v(_,C=l.h,L=null){l.i=Ie(_,1,Be.n-1),l.h=C,l.frac=l.h/24,l.live=!1,l.play=L,l.faded=l.t,e.season=e.weather="now",Uh(l.i),n(()=>{m(),t.season(e.env,!0)}),A()}function p(){l.live=!0,l.play=null,l.i=f(),l.faded=l.t,n(()=>{e.past=null,e.season=e.weather=e.hour="now",e.year(),t.season(e.env,!0)}),A()}function g(_){l.play===_?(l.play=null,_==="year"&&Uh(l.i)):(l.live&&v(f(),e.h,_),l.play=_,l.frac=l.h/24,_==="year"&&(l.i>Be.n-5&&v(l.i-365,12,_),l.h=12)),A()}let d=He("b"),y=He("p"),b=He("p"),x=He("div",{id:"day"},d,y,b);document.body.append(x);function A(){x.className=a?o.bright()>.46?"dark":"":"under";let _=e.dim>.6,C=e.env,L=l.i,V=l.live?null:e.past?.wx,F=e.env.iced?`Ice ${Wo(C.ice)}${(e.past?.env.deep??0)>.02?`, snow on the ice ${Wo(e.past.env.deep)}`:""}`:`Water ${Os(C.water)}`,H=Ls(),k=ln()?"short":"long";if(d.textContent=Gr(l.live?Bn(H.year,H.month,H.day):L,{weekday:k,month:k,day:"numeric",year:"numeric"}),l.live)y.textContent=`${el(e.h)}, now${e.live?`: ${e.live.name}, ${Os(e.live.air)}`:""}`,b.textContent=F;else if(l.play==="year")y.textContent=`High ${Os(Be.hi[L])}, low ${Os(Be.lo[L])}`,b.textContent=F;else{let G=_&&e.moon?.alt>0&&V.cloud<.85?`, moon ${Bs(e.moon.lit*100)}% lit`:"";y.textContent=`${el(l.h)}, ${cb(V,_)}, ${Os(V.air)}${G}`,b.textContent=`High ${Os(Be.hi[L])}, low ${Os(Be.lo[L])}. ${F}`}T.show?.()}let T={};function R(_){_.classList.add("days");let C=$f(),L=null,V=null,F=He("input",{type:"date",min:"1940-01-02",ariaLabel:"Date"});F.addEventListener("change",()=>{F.value>=F.min&&F.value<=F.max&&v(rl(F.value))});let H=(K,Y,le)=>He("button",{type:"button",textContent:K,ariaLabel:le||K,onclick:ae=>{Y(),ae.currentTarget.blur()}}),k=K=>{let Y=Hr(l.i),le=Y.getUTCFullYear()+K,ae=Y.getUTCMonth(),ce=ms(Y.getUTCDate(),new Date(Date.UTC(le,ae+1,0)).getUTCDate());v(Bn(le,ae+1,ce))},G=He("input",{type:"range",min:0,max:23.95,step:.05,ariaLabel:"Time",oninput:()=>{l.h=+G.value,l.play=null,l.live?v(f(),l.h):(m(),A())},onchange:()=>G.blur()}),B=He("output"),ie=H("Play the day",()=>{g("day"),l.play&&ds()}),Q=H("Play the year",()=>{g("year"),l.play&&ds()}),J=H("Today",p),ee=(K,Y=1)=>{let le=1;for(let ae=1;ae<Be.n;ae++)Be[K][ae]*Y>Be[K][le]*Y&&(le=ae);return le},te=He("select",{ariaLabel:"Records"}),N=[["Hottest day","hi",1,14,K=>Os(K)],["Coldest day","lo",-1,7.5,K=>Os(K)],["Most rain","rain",1,12,K=>`${(K/25.4).toFixed(1)} in`],["Most snow","snow",1,12,K=>`${Bs(K/2.54)} in`],["Strongest wind","wind",1,12,K=>`${Bs(K/1.609)} mph`],["Thickest ice","ice",1,12,K=>Wo(K)]].map(([K,Y,le,ae,ce])=>{let _e=ee(Y,le);return{i:_e,h:ae,t:`${K}: ${ce(Be[Y][_e])}, ${Gr(_e)}`}});te.append(He("option",{textContent:"Records since 1940",value:""}),...N.map((K,Y)=>He("option",{textContent:K.t,value:Y}))),te.onchange=()=>{let K=N[te.value];te.value="",te.blur(),K&&v(K.i,K.h)};let ge=He("select",{ariaLabel:"View"},He("option",{textContent:"At the waterline",value:"1"}),He("option",{textContent:"Under the water",value:""}));ge.onchange=()=>{c(!!ge.value),ge.blur()};let $=He("div",{id:"list",hidden:!0}),j=H("Table",()=>{$.hidden=!$.hidden,$.style.bottom=_.offsetHeight+12+"px",j.setAttribute("aria-pressed",!$.hidden)}),oe=sr("svg",{id:"ice",tabindex:0,role:"img","aria-label":"Ice on the pond in each winter since 1940. Use the arrow keys to move and Enter to open a day."}),we=He("div",{id:"tip",hidden:!0});_.append(F,He("div",{className:"set",role:"group",ariaLabel:"Day"},H("\u2212",()=>v(l.i-1),"One day back"),He("span",{textContent:"Day"}),H("+",()=>v(l.i+1),"One day on")),He("div",{className:"set",role:"group",ariaLabel:"Year"},H("\u2212",()=>k(-1),"One year back"),He("span",{textContent:"Year"}),H("+",()=>k(1),"One year on")),He("label",{className:"time"},"Time",G,B),ie,Q,ge,te,J,He("div",{className:"head"},He("b",{textContent:"Ice on the pond, every winter since 1940"}),He("span",{textContent:`Calculated from the weather. ${kr()?"Tap":"Click on"} a day to see it.`}),j),oe),document.body.append(we,$),_.append(He("a",{className:"credit",href:"https://open-meteo.com/",target:"_blank",rel:"noreferrer",textContent:"Weather: ERA5, Copernicus Climate Change Service, by Open-Meteo"}));let ve=4,ze=124,Pe=40,U=[11,12,1,2,3,4,5],Ye={w:0,slot:0},Oe=["Nov","Dec","Jan","Feb","Mar","Apr"],Ue,q,Me=[],de=(K,Y)=>ve+(Y-Bn(K.y,11,1))/181.25*ze,ye=K=>Pe+(K+.5)*Ye.slot;function We(){oe.replaceChildren();let K=oe.clientWidth||_.clientWidth-40;Ye.w=K,Ye.slot=(K-Pe-6)/C.length;let Y=ms(24,Pi(2,Ye.slot-Pi(2,Ye.slot*.2)));U.forEach((le,ae)=>{let ce=ve+(Date.UTC(le>6?2001:2002,le-1,1)-Date.UTC(2001,10,1))/zh/181.25*ze;sr("path",{d:`M${Pe} ${Bs(ce)+.5}H${K-6}`,stroke:"#f3ead8","stroke-opacity":.16},oe),ae<6&&(sr("text",{x:0,y:ce+ze/12+4},oe).textContent=Oe[ae])}),Me=C.map((le,ae)=>{let ce=sr("g",{fill:"#4f9fe0"},oe);for(let[_e,Ce]of le.seg){let Le=Pi(ve,de(le,_e)),xe=ms(ve+ze,de(le,Ce+1));xe>Le&&sr("rect",{x:(ye(ae)-Y/2).toFixed(2),y:Le.toFixed(1),width:Y.toFixed(2),height:Pi(1.2,xe-Le).toFixed(1),rx:ms(3,Y/3,(xe-Le)/2).toFixed(2)},ce)}return le.y%10===0&&(sr("text",{x:ye(ae),y:ve+ze+17,"text-anchor":"middle"},oe).textContent=le.y),ce}),q=sr("circle",{r:4,fill:"none",stroke:"#fff","stroke-width":1.5,visibility:"hidden"},oe),Ue=sr("circle",{r:5,fill:"#d9930c",stroke:"#140f09","stroke-width":2},oe),D()}let Ae=K=>{let Y=Hr(K);return Y.getUTCFullYear()-(Y.getUTCMonth()<6?1:0)-1940},D=()=>{let K=Ie(Ae(l.i),0,C.length-1);Ue.setAttribute("cx",ye(K)),Ue.setAttribute("cy",Ie(de(C[K],l.i+l.frac),ve-2,ve+ze+3))},E=K=>`Winter ${K.y}\u2013${String(K.y+1).slice(2)}`,M=K=>K.seg.length?`Ice from ${Gr(K.first,{month:"long",day:"numeric"})} ${K.open?"until now":"to "+Gr(K.last,{month:"long",day:"numeric"})}`:K.now?"No ice yet":"No ice";function P(K,Y,le,ae){if(L!==null&&Me[L]?.setAttribute("fill","#4f9fe0"),L=K,K===null){we.hidden=!0,q.setAttribute("visibility","hidden");return}let ce=C[K];Y=Ie(Y,Bn(ce.y,11,1),ms(Be.n-1,Bn(ce.y+1,5,1))),V=[K,Y],Me[K].setAttribute("fill","#8cc4f2"),q.setAttribute("visibility","visible"),q.setAttribute("cx",ye(K)),q.setAttribute("cy",de(ce,Y+.5)),we.replaceChildren(He("b",{textContent:`${Gr(Y)}: ${Be.ice[Y]>.01?`ice ${Wo(Be.ice[Y])}`:"no ice"}`}),He("div",{textContent:`${E(ce)}. ${M(ce)}`}),...ce.seg.length?[He("div",{textContent:`${ce.days} ${ce.days===1?"day":"days"} with ice, up to ${Wo(ce.top)} thick`})]:[]),we.hidden=!1;let _e=oe.getBoundingClientRect(),Ce=_e.left+(le??ye(K)),Le=we.offsetWidth;we.style.left=Ie(Ce-Le/2,8,innerWidth-Le-8)+"px",we.style.top=_e.top-we.offsetHeight-10+"px"}let Z=K=>{let Y=oe.getBoundingClientRect(),le=Ie(ym((K.clientX-Y.left-Pe)/Ye.slot),0,C.length-1),ae=Bn(C[le].y,11,1)+Bs((K.clientY-Y.top-ve)/ze*181.25-.5);return[le,ae]};oe.addEventListener("pointermove",K=>{let[Y,le]=Z(K);P(Y,le)}),oe.addEventListener("pointerleave",()=>P(null)),oe.addEventListener("blur",()=>P(null)),oe.addEventListener("click",K=>{let[Y,le]=Z(K);P(Y,le),v(V[1],l.live?12:l.h),kr()&&P(null)}),oe.addEventListener("keydown",K=>{let Y={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-7],ArrowDown:[0,7]}[K.key];if(K.key==="Enter"&&V)return v(V[1],l.live?12:l.h);if(!Y)return;K.preventDefault();let le=L??Ie(Ae(l.i),0,C.length-1),ae=Ie(le+Y[0],0,C.length-1),ce=(V?.[1]??C[le].at)-Bn(C[le].y,11,1);P(ae,Bn(C[ae].y,11,1)+ce+Y[1])});let X=()=>{let K=Y=>{let le={month:"short",day:"numeric"};return He("tr",{},He("td",{},He("button",{type:"button",textContent:`${Y.y}\u2013${String(Y.y+1).slice(2)}`,onclick:()=>{v(Y.seg.length?Y.at:ms(Bn(Y.y+1,1,20),Be.n-1),12),ln()&&(j.click(),ds())}})),...[Y.seg.length?Gr(Y.first,le):Y.now?"no ice yet":"no ice",Y.seg.length?Y.open?"until now":Gr(Y.last,le):"",Y.days,Y.seg.length?Wo(Y.top):""].map(ae=>He("td",{textContent:ae})))};$.replaceChildren(He("button",{type:"button",className:"close",textContent:"Close the table",onclick:()=>j.click()}),He("table",{},He("thead",{},He("tr",{},...["Winter","First ice","Last ice","Days with ice","Thickest ice"].map(Y=>He("th",{textContent:Y})))),He("tbody",{},...[...C].reverse().map(K))))};T.show=()=>{F.max=qo(Be.n-1),document.activeElement!==F&&(F.value=qo(l.i)),(document.activeElement!==G||l.play)&&(G.value=l.live?e.h:l.h),B.textContent=l.live?"Now":el(l.h),ie.setAttribute("aria-pressed",l.play==="day"),Q.setAttribute("aria-pressed",l.play==="year"),J.disabled=l.live,Ue&&D()},T.data=()=>{C=$f(),We(),X(),T.show()},addEventListener("resize",We),T.data(),addEventListener("keydown",K=>{K.key==="Escape"&&!$.hidden&&j.click()})}let w=async()=>{await lb(e.live?.daily),l.live&&(l.i=f()),T.data?.(),A()};e.loaded&&e.loaded.then(w),i.q?.has("day")&&setTimeout(()=>v(rl(i.q.get("day")),+i.q.get("at")||12),50);let S=0;return{near:290,stay:2e4,open:!0,ui:R,view:c,camera:(_,C)=>{a&&o.camera(_,C)},over:_=>{a&&o.over(_)},A:o.A,stars:o.stars,go:(_,C,L)=>v(typeof _=="string"?rl(_):_,C,L),live:p,play:g,S:l,D:Be,winters:$f,weatherAt:xm,step(_,C){if(o.step(_),l.t=C,l.play==="day"&&(l.h+=_*24/70,l.h>21&&Uh(ms(Be.n-1,l.i+1)),l.h>=24&&(l.i>=Be.n-2?(l.h=23.9,l.play=null):(l.h-=24,l.i++))),l.play==="year")for(l.frac+=_*365/120;l.frac>=1;){if(l.frac--,l.i>=Be.n-2){l.play=null;break}l.i++}if(!l.live){let L=u(l.i,l.play==="year"?l.frac:l.h/24);h(L)!==e.env.iced||t.jumps(L)&&C-l.faded>2.5?(l.faded=C,n(()=>{m(),t.season(e.env,!0)})):(m(),t.jumps(e.env)||t.season(e.env,!0))}(C-S>.2||C<S)&&(S=C,A())}}}var Cm={fishing:lm,days:Em,line:Fh};var Li=new URLSearchParams(location.search),Gs=document.querySelector("canvas"),qt=new sh({canvas:Gs,antialias:!1,powerPreference:"high-performance",stencil:!1});qt.outputColorSpace=Ss;qt.toneMapping=Oi;qt.autoClear=!1;var Bt=new Qt(52,1,.06,60),Wr=new Sn,Pm=new oh,gi=new Qt,Vs=new Pt(4,4,{type:Fn,samples:2}),Im=new pt,nd=new Pt(1024,1024,{generateMipmaps:!0,minFilter:Wt,depthBuffer:!1});Te.tMask.value=nd.texture;var Lm=new bi(new Uint8Array(4),1,1);Lm.needsUpdate=!0;var cl=new Tn(-Po/2,Po/2,Po/2,-Po/2,.1,30);cl.position.set(Te.uMaskC.value.x,12,Te.uMaskC.value.y);cl.up.set(0,0,-1);cl.lookAt(Te.uMaskC.value.x,0,Te.uMaskC.value.y);cl.layers.set(2);Bt.layers.set(0);gi.layers.set(1);var bn=new mh(qt,Bt);Wr.add(p0(),d0(Vs.texture,Im),b0(qt),M0());var rr=H0(Wr,Bt,Li,qt),Vh=Math.min(devicePixelRatio||1,1.3),Kf=0,al=!0,Yo={},Dm=0,Gh=0,Vn=Vh,kh=0,jf=0,Qf=15,ed=!1,Hs=!1,_n=+(Li.get("t")||40),Zo=Li.has("manual"),Bh=document.documentElement.dataset.idea,hb=Cm[Bh],Ii=new ch(Li,(i,e)=>queueMicrotask(()=>rr.season(i,e))),ll=bn.final.mat.uniforms;function $o(i){let e=Ii.step(i);ll.exposure.value=Ii.exposure,ll.night.value=Ii.night,It?.light?.(),rr.weather(e)}var Rm=Li.has("clear")&&(()=>{Te.uC.value.setScalar(.02),Te.uKd.value.setScalar(.02),Te.uScat.value.setScalar(.004),ll.exposure.value=.62});function Wh(){let i=innerWidth,e=innerHeight;qt.setPixelRatio(Gh||Vn),qt.setSize(i,e,!1),Bt.aspect=i/e,Bt.fov=i<e?84:70,Dm=i<e?.13:0,Bt.updateProjectionMatrix(),Te.uPx.value=2*Math.tan(Bt.fov*Math.PI/360)/(e*Vn);let t=Math.round(i*Vn),n=Math.round(e*Vn);bn.size(t,n,Yo.low),bn.out=Vn<Gh*.98?bn.small:null,bn.out&&bn.small.setSize(t,n),ll.grain.value=bn.out?0:1,Vs.setSize(t>>1,n>>1);let[s,r]=Yo.mirror||[0,1];Vs.scissorTest=!!Yo.mirror,Vs.scissor.set(0,s*Vs.height|0,Vs.width,Math.ceil((r-s)*Vs.height)),al=!0}addEventListener("resize",()=>{Hs=!0});Wh();Gs.addEventListener("webglcontextrestored",()=>location.reload());function Xr(){Hs&&(Hs=!1,Wh());let i=!gs||al||Kf%2===0,e=!gs||al||Kf%2===1;if(al||Kf++,al=!1,Te.uTime.value=_n,It?.draw)return It.draw(_n);Bt.position.set(.012*Math.sin(_n*.23),-1.12+.01*Math.sin(_n*.31),.012*Math.sin(_n*.17)),Bt.rotation.set(.25+.003*Math.sin(_n*.27),Dm+.004*Math.sin(_n*.19),.003*Math.sin(_n*.21),"XYZ"),Bt.updateMatrixWorld(),(Li.has("free")||Li.has("follow"))&&rr.freeCam?.(Bt),It?.camera?.(Bt,_n),It?.before?.(),Pm.render(qt),qt.setClearColor(0,0),i&&(Te.uMir.value=2,Te.tMask.value=Lm,qt.setRenderTarget(nd),qt.clear(),qt.render(Wr,cl),Te.tMask.value=nd.texture),gi.position.set(Bt.position.x,-Bt.position.y,Bt.position.z),gi.rotation.set(-Bt.rotation.x,Bt.rotation.y,-Bt.rotation.z,Bt.rotation.order),gi.fov=Bt.fov,gi.aspect=Bt.aspect,gi.near=.06,gi.far=30,gi.updateProjectionMatrix(),gi.updateMatrixWorld(),Im.multiplyMatrices(gi.projectionMatrix,gi.matrixWorldInverse),!It?.noMirror&&i&&(Te.uMir.value=1,qt.setRenderTarget(Vs),qt.clear(),qt.render(Wr,gi)),Te.uMir.value=0,qt.setRenderTarget(bn.main),qt.clear(),qt.render(Wr,Bt),bn.finish(bn.out),It?.over?.(_n,e,Yo.high),bn.out&&(bn.grow.mat.uniforms.t.value=bn.small.texture,bn.go(bn.grow,null))}var Nm=i=>Fm(()=>Ii.set("season",i));function Fm(i){if(Zo){i();for(let s=0;s<6;s++)$o(1);return}Xr();let e=document.querySelector(".old"),t=document.createElement("canvas"),n=t.getContext("2d");t.className="old",t.width=Gs.width,t.height=Gs.height,n.drawImage(Gs,0,0),e&&(n.globalAlpha=+getComputedStyle(e).opacity,n.drawImage(e,0,0,t.width,t.height),e.remove()),Gs.after(t),i();for(let s=0;s<6;s++)$o(1);requestAnimationFrame(()=>requestAnimationFrame(()=>{t.style.opacity=0,setTimeout(()=>t.remove(),1e3)}))}function Hh(i){_n+=i,Te.uTime.value=_n,$o(i),Rm&&Rm(),It?.step?.(i,_n),rr.step(i,_n),It?.after?.(i,_n)}var Um=(i,e)=>{i==="season"?Nm(e):Ii.set(i,e)},It=hb?.({scene:Wr,cam:Bt,mirCam:gi,gl:qt,life:rr,world:Ii,post:bn,fin:ll,canvas:Gs,q:Li,change:Um,turn:Nm,fade:Fm,relight:$o,manual:Zo,get t(){return _n}});It?.cut&&(Yo=It.cut,Hs=!0);It?.sharp&&(Vh=Vn=Math.min(devicePixelRatio||1,It.sharp),Hs=!0);if(It?.start)for(let i in It.start)Li.has(i)||Ii.set(i,It.start[i]);if(!Zo||Li.has("ui"))if(It?.ui){let i=document.getElementById("ui");i.className=It.barAt||"",It.ui(i);let e=document.createElement("output");e.id="status",i.prepend(Lh(Ii,Bh),...Bh==="line"?[e]:[]),Bh!=="days"&&i.append(Vf());let t=()=>{e.textContent=Bf(Ii)};t(),setInterval(t,700);let n,s=!0,r=!0,o=l=>{clearTimeout(n),n=setTimeout(()=>{ln()||(s&&(i.matches(":hover")||i.contains(document.activeElement))?o(2500):i.classList.add("off"))},l)},a=l=>{i.classList.remove("off"),o(l)},c=l=>{if(ln())return;let f=s,u=i.classList.contains("off");s=i.contains(l.target)||!(u&&It.busy?.())&&(It.barAt==="top"?l.clientY<(u?56:i.offsetHeight+12):l.clientY>innerHeight-Math.max(It.near||130,u?0:i.offsetHeight+12)),s?a(6e3):f&&!i.classList.contains("off")&&(o(r?8e3:It.barAt==="top"?2500:5e3),r=!1)};addEventListener("pointermove",c),addEventListener("pointerdown",c),addEventListener("keydown",l=>{(l.key==="Tab"||i.contains(document.activeElement))&&(s=!0,a(6e3))}),a(It.stay||6e3),Ih(i,It.open)}else im({world:Ii,life:rr,change:Um});Li.has("call")&&setTimeout(()=>rr.call(Li.get("call")),2500);var id=0,ol=0,Oh=0,sd=16,td=[innerWidth,innerHeight],gs=kr()&&!Zo&&Q0({gl:qt,draw:Xr,size:(i,e)=>{Vn=i,Gh=e,Wh()}});function rd(i){if(requestAnimationFrame(rd),(innerWidth!==td[0]||innerHeight!==td[1])&&(td=[innerWidth,innerHeight],Hs=!0),gs&&gs.skip())return;let e=i-id,t=Math.min(.05,e/1e3||.016);if(id=i,e>400&&(ol=Oh=kh=0),Hh(t),Xr(),gs)return gs.seen(e,i);ol+=t,Oh++,ol>2&&(sd=ol/Oh*1e3,ol=0,Oh=0,sd>21?(jf=0,++kh>1&&(kh=0,ed&&(Qf=Math.min(450,Qf*4)),ed=!1,Vn>.6&&(Vn=Math.max(.6,Vn*.86),Hs=!0))):(kh=0,++jf>Qf&&Vn<Vh&&(jf=0,ed=!0,Vn=Math.min(Vh,Vn*1.1),Hs=!0)))}window.pond={scene:Wr,gl:qt,post:bn,mirRT:Vs,caustics:Pm,draw:Xr,ready:!0,life:rr,world:Ii,cam:Bt,U:Te,mode:It,hand:gs,size(i,e){Vn=i,Gh=e,Wh()},recut(i){Yo=i,Hs=!0},sim(i){for(let e=0,t=Math.round(i*60);e<t;e++)Hh(1/60);return Xr(),_n},run(i,e){for(let t=0,n=Math.round(i*60);t<n&&e?.(t/60)!==!0;t++)Hh(1/60);Xr()},stats:()=>({ms:sd,scale:Vn,calls:qt.info.render.calls})};if(!Zo){Gs.style.opacity=0;let i=document.getElementById("wait"),e=async()=>{if(gs){for(let t=0;t<60;t++)Hh(.05);await gs.start(),id=performance.now(),requestAnimationFrame(rd)}i.remove(),Gs.style.opacity=1,kf()};Promise.race([Ii.loaded,new Promise(t=>setTimeout(t,3e3))]).then(()=>{for(let t=0;t<6;t++)$o(1);setTimeout(e,60)})}Zo?queueMicrotask(()=>{for(let i=0;i<6;i++)$o(1);Xr(),document.getElementById("wait")?.remove(),kf()}):gs||requestAnimationFrame(rd);})();
