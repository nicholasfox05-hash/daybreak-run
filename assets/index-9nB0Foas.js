function Hp(i,e){for(var t=0;t<e.length;t++){const n=e[t];if(typeof n!="string"&&!Array.isArray(n)){for(const r in n)if(r!=="default"&&!(r in i)){const s=Object.getOwnPropertyDescriptor(n,r);s&&Object.defineProperty(i,r,s.get?s:{enumerable:!0,get:()=>n[r]})}}}return Object.freeze(Object.defineProperty(i,Symbol.toStringTag,{value:"Module"}))}(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const $0="180",Gp=0,ku=1,Wp=2,j0=1,Xp=2,Ei=3,Ki=0,Jt=1,an=2,$i=0,Es=1,ic=2,Bu=3,zu=4,$p=5,xr=100,jp=101,qp=102,Yp=103,Jp=104,Kp=200,Zp=201,Qp=202,em=203,Il=204,Dl=205,tm=206,nm=207,im=208,rm=209,sm=210,om=211,am=212,cm=213,lm=214,Ll=0,Ul=1,Nl=2,Ps=3,Fl=4,Ol=5,kl=6,Bl=7,q0=0,um=1,fm=2,ji=0,hm=1,dm=2,pm=3,mm=4,gm=5,_m=6,vm=7,Vu="attached",xm="detached",wh=300,Is=301,Ds=302,zl=303,Vl=304,mc=306,Hl=1e3,Mr=1001,Gl=1002,xn=1003,ym=1004,Jo=1005,jn=1006,wc=1007,Sr=1008,hi=1009,Rh=1010,Ph=1011,Ao=1012,Y0=1013,Ar=1014,qn=1015,Go=1016,J0=1017,K0=1018,wo=1020,Ih=35902,Dh=35899,Lh=1021,Uh=1022,Ln=1023,Ro=1026,Po=1027,Z0=1028,Q0=1029,Nh=1030,eu=1031,tu=1033,Oa=33776,ka=33777,Ba=33778,za=33779,Wl=35840,Xl=35841,$l=35842,jl=35843,ql=36196,Yl=37492,Jl=37496,Kl=37808,Zl=37809,Ql=37810,e0=37811,t0=37812,n0=37813,i0=37814,r0=37815,s0=37816,o0=37817,a0=37818,c0=37819,l0=37820,u0=37821,f0=36492,h0=36494,d0=36495,p0=36283,m0=36284,g0=36285,_0=36286,Mm=3200,Sm=3201,nu=0,bm=1,Gi="",Yt="srgb",Ls="srgb-linear",rc="linear",lt="srgb",Vr=7680,Hu=519,Em=512,Tm=513,Cm=514,Fh=515,Am=516,wm=517,Rm=518,Pm=519,v0=35044,vs=35048,Gu="300 es",fi=2e3,sc=2001;class Bs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Wu=1234567;const bo=Math.PI/180,Io=180/Math.PI;function Kn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kt[i&255]+kt[i>>8&255]+kt[i>>16&255]+kt[i>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[t&63|128]+kt[t>>8&255]+"-"+kt[t>>16&255]+kt[t>>24&255]+kt[n&255]+kt[n>>8&255]+kt[n>>16&255]+kt[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function iu(i,e){return(i%e+e)%e}function Im(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Dm(i,e,t){return i!==e?(t-i)/(e-i):0}function Eo(i,e,t){return(1-t)*i+t*e}function Lm(i,e,t,n){return Eo(i,e,1-Math.exp(-t*n))}function Um(i,e=1){return e-Math.abs(iu(i,e*2)-e)}function Nm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Fm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Om(i,e){return i+Math.floor(Math.random()*(e-i+1))}function km(i,e){return i+Math.random()*(e-i)}function Bm(i){return i*(.5-Math.random())}function zm(i){i!==void 0&&(Wu=i);let e=Wu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Vm(i){return i*bo}function Hm(i){return i*Io}function Gm(i){return(i&i-1)===0&&i!==0}function Wm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Xm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function $m(i,e,t,n,r){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),u=o((e+n)/2),f=s((e-n)/2),d=o((e-n)/2),h=s((n-e)/2),v=o((n-e)/2);switch(r){case"XYX":i.set(a*u,l*f,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*f,a*c);break;case"ZXZ":i.set(l*f,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*v,l*h,a*c);break;case"YXY":i.set(l*h,a*u,l*v,a*c);break;case"ZYZ":i.set(l*v,l*h,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function $n(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ot(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const gc={DEG2RAD:bo,RAD2DEG:Io,generateUUID:Kn,clamp:Ze,euclideanModulo:iu,mapLinear:Im,inverseLerp:Dm,lerp:Eo,damp:Lm,pingpong:Um,smoothstep:Nm,smootherstep:Fm,randInt:Om,randFloat:km,randFloatSpread:Bm,seededRandom:zm,degToRad:Vm,radToDeg:Hm,isPowerOfTwo:Gm,ceilPowerOfTwo:Wm,floorPowerOfTwo:Xm,setQuaternionFromProperEuler:$m,normalize:ot,denormalize:$n};class _e{constructor(e=0,t=0){_e.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class wt{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],f=n[r+3];const d=s[o+0],h=s[o+1],v=s[o+2],p=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=h,e[t+2]=v,e[t+3]=p;return}if(f!==p||l!==d||c!==h||u!==v){let g=1-a;const m=l*d+c*h+u*v+f*p,w=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){const A=Math.sqrt(y),I=Math.atan2(A,m*w);g=Math.sin(g*I)/A,a=Math.sin(a*I)/A}const b=a*w;if(l=l*g+d*b,c=c*g+h*b,u=u*g+v*b,f=f*g+p*b,g===1-a){const A=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=A,c*=A,u*=A,f*=A}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,o){const a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],f=s[o],d=s[o+1],h=s[o+2],v=s[o+3];return e[t]=a*v+u*f+l*h-c*d,e[t+1]=l*v+u*d+c*f-a*h,e[t+2]=c*v+u*h+a*d-l*f,e[t+3]=u*v-a*f-l*d-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),f=a(s/2),d=l(n/2),h=l(r/2),v=l(s/2);switch(o){case"XYZ":this._x=d*u*f+c*h*v,this._y=c*h*f-d*u*v,this._z=c*u*v+d*h*f,this._w=c*u*f-d*h*v;break;case"YXZ":this._x=d*u*f+c*h*v,this._y=c*h*f-d*u*v,this._z=c*u*v-d*h*f,this._w=c*u*f+d*h*v;break;case"ZXY":this._x=d*u*f-c*h*v,this._y=c*h*f+d*u*v,this._z=c*u*v+d*h*f,this._w=c*u*f-d*h*v;break;case"ZYX":this._x=d*u*f-c*h*v,this._y=c*h*f+d*u*v,this._z=c*u*v-d*h*f,this._w=c*u*f+d*h*v;break;case"YZX":this._x=d*u*f+c*h*v,this._y=c*h*f+d*u*v,this._z=c*u*v-d*h*f,this._w=c*u*f-d*h*v;break;case"XZY":this._x=d*u*f-c*h*v,this._y=c*h*f-d*u*v,this._z=c*u*v+d*h*f,this._w=c*u*f+d*h*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],d=n+a+f;if(d>0){const h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(o-r)*h}else if(n>a&&n>f){const h=2*Math.sqrt(1+n-a-f);this._w=(u-l)/h,this._x=.25*h,this._y=(r+o)/h,this._z=(s+c)/h}else if(a>f){const h=2*Math.sqrt(1+a-n-f);this._w=(s-c)/h,this._x=(r+o)/h,this._y=.25*h,this._z=(l+u)/h}else{const h=2*Math.sqrt(1+f-n-a);this._w=(o-r)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const h=1-t;return this._w=h*o+t*this._w,this._x=h*n+t*this._x,this._y=h*r+t*this._y,this._z=h*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(e=0,t=0,n=0){z.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),f=2*(s*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Rc.copy(this).projectOnVector(e),this.sub(Rc)}reflect(e){return this.sub(Rc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Rc=new z,Xu=new wt;class Je{constructor(e,t,n,r,s,o,a,l,c){Je.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],d=n[2],h=n[5],v=n[8],p=r[0],g=r[3],m=r[6],w=r[1],y=r[4],b=r[7],A=r[2],I=r[5],x=r[8];return s[0]=o*p+a*w+l*A,s[3]=o*g+a*y+l*I,s[6]=o*m+a*b+l*x,s[1]=c*p+u*w+f*A,s[4]=c*g+u*y+f*I,s[7]=c*m+u*b+f*x,s[2]=d*p+h*w+v*A,s[5]=d*g+h*y+v*I,s[8]=d*m+h*b+v*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,d=a*l-u*s,h=c*s-o*l,v=t*f+n*d+r*h;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const p=1/v;return e[0]=f*p,e[1]=(r*c-u*n)*p,e[2]=(a*n-r*o)*p,e[3]=d*p,e[4]=(u*t-r*l)*p,e[5]=(r*s-a*t)*p,e[6]=h*p,e[7]=(n*l-c*t)*p,e[8]=(o*t-n*s)*p,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Pc.makeScale(e,t)),this}rotate(e){return this.premultiply(Pc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Pc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Pc=new Je;function Oh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function oc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jm(){const i=oc("canvas");return i.style.display="block",i}const $u={};function Do(i){i in $u||($u[i]=!0,console.warn(i))}function qm(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const ju=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qu=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ym(){const i={enabled:!0,workingColorSpace:Ls,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===lt&&(r.r=wi(r.r),r.g=wi(r.g),r.b=wi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===lt&&(r.r=Ts(r.r),r.g=Ts(r.g),r.b=Ts(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Gi?rc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Do("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Do("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ls]:{primaries:e,whitePoint:n,transfer:rc,toXYZ:ju,fromXYZ:qu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Yt},outputColorSpaceConfig:{drawingBufferColorSpace:Yt}},[Yt]:{primaries:e,whitePoint:n,transfer:lt,toXYZ:ju,fromXYZ:qu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Yt}}}),i}const nt=Ym();function wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ts(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Hr;class Jm{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Hr===void 0&&(Hr=oc("canvas")),Hr.width=e.width,Hr.height=e.height;const r=Hr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Hr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=oc("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=wi(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(wi(t[n]/255)*255):t[n]=wi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Km=0;class ru{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=Kn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ic(r[o].image)):s.push(Ic(r[o]))}else s=Ic(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function Ic(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Jm.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Zm=0;const Dc=new z;class Vt extends Bs{constructor(e=Vt.DEFAULT_IMAGE,t=Vt.DEFAULT_MAPPING,n=Mr,r=Mr,s=jn,o=Sr,a=Ln,l=hi,c=Vt.DEFAULT_ANISOTROPY,u=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=Kn(),this.name="",this.source=new ru(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Dc).x}get height(){return this.source.getSize(Dc).y}get depth(){return this.source.getSize(Dc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hl:e.x=e.x-Math.floor(e.x);break;case Mr:e.x=e.x<0?0:1;break;case Gl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hl:e.y=e.y-Math.floor(e.y);break;case Mr:e.y=e.y<0?0:1;break;case Gl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=wh;Vt.DEFAULT_ANISOTROPY=1;class mt{constructor(e=0,t=0,n=0,r=1){mt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],h=l[5],v=l[9],p=l[2],g=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-p)<.01&&Math.abs(v-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+p)<.1&&Math.abs(v+g)<.1&&Math.abs(c+h+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,b=(h+1)/2,A=(m+1)/2,I=(u+d)/4,x=(f+p)/4,C=(v+g)/4;return y>b&&y>A?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=I/n,s=x/n):b>A?b<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),n=I/r,s=C/r):A<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),n=x/s,r=C/s),this.set(n,r,s,t),this}let w=Math.sqrt((g-v)*(g-v)+(f-p)*(f-p)+(d-u)*(d-u));return Math.abs(w)<.001&&(w=1),this.x=(g-v)/w,this.y=(f-p)/w,this.z=(d-u)/w,this.w=Math.acos((c+h+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Qm extends Bs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);const r={width:e,height:t,depth:n.depth},s=new Vt(r);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:jn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new ru(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wr extends Qm{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class kh extends Vt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=xn,this.minFilter=xn,this.wrapR=Mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class eg extends Vt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=xn,this.minFilter=xn,this.wrapR=Mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class er{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Fn):Fn.fromBufferAttribute(s,o),Fn.applyMatrix4(e.matrixWorld),this.expandByPoint(Fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ko.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ko.copy(n.boundingBox)),Ko.applyMatrix4(e.matrixWorld),this.union(Ko)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fn),Fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($s),Zo.subVectors(this.max,$s),Gr.subVectors(e.a,$s),Wr.subVectors(e.b,$s),Xr.subVectors(e.c,$s),Pi.subVectors(Wr,Gr),Ii.subVectors(Xr,Wr),sr.subVectors(Gr,Xr);let t=[0,-Pi.z,Pi.y,0,-Ii.z,Ii.y,0,-sr.z,sr.y,Pi.z,0,-Pi.x,Ii.z,0,-Ii.x,sr.z,0,-sr.x,-Pi.y,Pi.x,0,-Ii.y,Ii.x,0,-sr.y,sr.x,0];return!Lc(t,Gr,Wr,Xr,Zo)||(t=[1,0,0,0,1,0,0,0,1],!Lc(t,Gr,Wr,Xr,Zo))?!1:(Qo.crossVectors(Pi,Ii),t=[Qo.x,Qo.y,Qo.z],Lc(t,Gr,Wr,Xr,Zo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const gi=[new z,new z,new z,new z,new z,new z,new z,new z],Fn=new z,Ko=new er,Gr=new z,Wr=new z,Xr=new z,Pi=new z,Ii=new z,sr=new z,$s=new z,Zo=new z,Qo=new z,or=new z;function Lc(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){or.fromArray(i,s);const a=r.x*Math.abs(or.x)+r.y*Math.abs(or.y)+r.z*Math.abs(or.z),l=e.dot(or),c=t.dot(or),u=n.dot(or);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const tg=new er,js=new z,Uc=new z;class Nn{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):tg.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;js.subVectors(e,this.center);const t=js.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(js,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(js.copy(e.center).add(Uc)),this.expandByPoint(js.copy(e.center).sub(Uc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const _i=new z,Nc=new z,ea=new z,Di=new z,Fc=new z,ta=new z,Oc=new z;class su{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=_i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_i.copy(this.origin).addScaledVector(this.direction,t),_i.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Nc.copy(e).add(t).multiplyScalar(.5),ea.copy(t).sub(e).normalize(),Di.copy(this.origin).sub(Nc);const s=e.distanceTo(t)*.5,o=-this.direction.dot(ea),a=Di.dot(this.direction),l=-Di.dot(ea),c=Di.lengthSq(),u=Math.abs(1-o*o);let f,d,h,v;if(u>0)if(f=o*l-a,d=o*a-l,v=s*u,f>=0)if(d>=-v)if(d<=v){const p=1/u;f*=p,d*=p,h=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d<=-v?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),h=-f*f+d*(d+2*l)+c):d<=v?(f=0,d=Math.min(Math.max(-s,-l),s),h=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),h=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Nc).addScaledVector(ea,d),h}intersectSphere(e,t){_i.subVectors(e.center,this.origin);const n=_i.dot(this.direction),r=_i.dot(_i)-n*n,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,_i)!==null}intersectTriangle(e,t,n,r,s){Fc.subVectors(t,e),ta.subVectors(n,e),Oc.crossVectors(Fc,ta);let o=this.direction.dot(Oc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Di.subVectors(this.origin,e);const l=a*this.direction.dot(ta.crossVectors(Di,ta));if(l<0)return null;const c=a*this.direction.dot(Fc.cross(Di));if(c<0||l+c>o)return null;const u=-a*Di.dot(Oc);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $e{constructor(e,t,n,r,s,o,a,l,c,u,f,d,h,v,p,g){$e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,f,d,h,v,p,g)}set(e,t,n,r,s,o,a,l,c,u,f,d,h,v,p,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=f,m[14]=d,m[3]=h,m[7]=v,m[11]=p,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $e().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/$r.setFromMatrixColumn(e,0).length(),s=1/$r.setFromMatrixColumn(e,1).length(),o=1/$r.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const d=o*u,h=o*f,v=a*u,p=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=h+v*c,t[5]=d-p*c,t[9]=-a*l,t[2]=p-d*c,t[6]=v+h*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*u,h=l*f,v=c*u,p=c*f;t[0]=d+p*a,t[4]=v*a-h,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=h*a-v,t[6]=p+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*u,h=l*f,v=c*u,p=c*f;t[0]=d-p*a,t[4]=-o*f,t[8]=v+h*a,t[1]=h+v*a,t[5]=o*u,t[9]=p-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*u,h=o*f,v=a*u,p=a*f;t[0]=l*u,t[4]=v*c-h,t[8]=d*c+p,t[1]=l*f,t[5]=p*c+d,t[9]=h*c-v,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,h=o*c,v=a*l,p=a*c;t[0]=l*u,t[4]=p-d*f,t[8]=v*f+h,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=h*f+v,t[10]=d-p*f}else if(e.order==="XZY"){const d=o*l,h=o*c,v=a*l,p=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=d*f+p,t[5]=o*u,t[9]=h*f-v,t[2]=v*f-h,t[6]=a*u,t[10]=p*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ng,e,ig)}lookAt(e,t,n){const r=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),Li.crossVectors(n,fn),Li.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),Li.crossVectors(n,fn)),Li.normalize(),na.crossVectors(fn,Li),r[0]=Li.x,r[4]=na.x,r[8]=fn.x,r[1]=Li.y,r[5]=na.y,r[9]=fn.y,r[2]=Li.z,r[6]=na.z,r[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],d=n[9],h=n[13],v=n[2],p=n[6],g=n[10],m=n[14],w=n[3],y=n[7],b=n[11],A=n[15],I=r[0],x=r[4],C=r[8],M=r[12],S=r[1],R=r[5],_=r[9],E=r[13],P=r[2],U=r[6],T=r[10],D=r[14],N=r[3],k=r[7],W=r[11],G=r[15];return s[0]=o*I+a*S+l*P+c*N,s[4]=o*x+a*R+l*U+c*k,s[8]=o*C+a*_+l*T+c*W,s[12]=o*M+a*E+l*D+c*G,s[1]=u*I+f*S+d*P+h*N,s[5]=u*x+f*R+d*U+h*k,s[9]=u*C+f*_+d*T+h*W,s[13]=u*M+f*E+d*D+h*G,s[2]=v*I+p*S+g*P+m*N,s[6]=v*x+p*R+g*U+m*k,s[10]=v*C+p*_+g*T+m*W,s[14]=v*M+p*E+g*D+m*G,s[3]=w*I+y*S+b*P+A*N,s[7]=w*x+y*R+b*U+A*k,s[11]=w*C+y*_+b*T+A*W,s[15]=w*M+y*E+b*D+A*G,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],h=e[14],v=e[3],p=e[7],g=e[11],m=e[15];return v*(+s*l*f-r*c*f-s*a*d+n*c*d+r*a*h-n*l*h)+p*(+t*l*h-t*c*d+s*o*d-r*o*h+r*c*u-s*l*u)+g*(+t*c*f-t*a*h-s*o*f+n*o*h+s*a*u-n*c*u)+m*(-r*a*u-t*l*f+t*a*d+r*o*f-n*o*d+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],h=e[11],v=e[12],p=e[13],g=e[14],m=e[15],w=f*g*c-p*d*c+p*l*h-a*g*h-f*l*m+a*d*m,y=v*d*c-u*g*c-v*l*h+o*g*h+u*l*m-o*d*m,b=u*p*c-v*f*c+v*a*h-o*p*h-u*a*m+o*f*m,A=v*f*l-u*p*l-v*a*d+o*p*d+u*a*g-o*f*g,I=t*w+n*y+r*b+s*A;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const x=1/I;return e[0]=w*x,e[1]=(p*d*s-f*g*s-p*r*h+n*g*h+f*r*m-n*d*m)*x,e[2]=(a*g*s-p*l*s+p*r*c-n*g*c-a*r*m+n*l*m)*x,e[3]=(f*l*s-a*d*s-f*r*c+n*d*c+a*r*h-n*l*h)*x,e[4]=y*x,e[5]=(u*g*s-v*d*s+v*r*h-t*g*h-u*r*m+t*d*m)*x,e[6]=(v*l*s-o*g*s-v*r*c+t*g*c+o*r*m-t*l*m)*x,e[7]=(o*d*s-u*l*s+u*r*c-t*d*c-o*r*h+t*l*h)*x,e[8]=b*x,e[9]=(v*f*s-u*p*s-v*n*h+t*p*h+u*n*m-t*f*m)*x,e[10]=(o*p*s-v*a*s+v*n*c-t*p*c-o*n*m+t*a*m)*x,e[11]=(u*a*s-o*f*s-u*n*c+t*f*c+o*n*h-t*a*h)*x,e[12]=A*x,e[13]=(u*p*r-v*f*r+v*n*d-t*p*d-u*n*g+t*f*g)*x,e[14]=(v*a*r-o*p*r-v*n*l+t*p*l+o*n*g-t*a*g)*x,e[15]=(o*f*r-u*a*r+u*n*l-t*f*l-o*n*d+t*a*d)*x,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,d=s*c,h=s*u,v=s*f,p=o*u,g=o*f,m=a*f,w=l*c,y=l*u,b=l*f,A=n.x,I=n.y,x=n.z;return r[0]=(1-(p+m))*A,r[1]=(h+b)*A,r[2]=(v-y)*A,r[3]=0,r[4]=(h-b)*I,r[5]=(1-(d+m))*I,r[6]=(g+w)*I,r[7]=0,r[8]=(v+y)*x,r[9]=(g-w)*x,r[10]=(1-(d+p))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=$r.set(r[0],r[1],r[2]).length();const o=$r.set(r[4],r[5],r[6]).length(),a=$r.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],On.copy(this);const c=1/s,u=1/o,f=1/a;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=u,On.elements[5]*=u,On.elements[6]*=u,On.elements[8]*=f,On.elements[9]*=f,On.elements[10]*=f,t.setFromRotationMatrix(On),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=fi,l=!1){const c=this.elements,u=2*s/(t-e),f=2*s/(n-r),d=(t+e)/(t-e),h=(n+r)/(n-r);let v,p;if(l)v=s/(o-s),p=o*s/(o-s);else if(a===fi)v=-(o+s)/(o-s),p=-2*o*s/(o-s);else if(a===sc)v=-o/(o-s),p=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=fi,l=!1){const c=this.elements,u=2/(t-e),f=2/(n-r),d=-(t+e)/(t-e),h=-(n+r)/(n-r);let v,p;if(l)v=1/(o-s),p=o/(o-s);else if(a===fi)v=-2/(o-s),p=-(o+s)/(o-s);else if(a===sc)v=-1/(o-s),p=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=v,c[14]=p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const $r=new z,On=new $e,ng=new z(0,0,0),ig=new z(1,1,1),Li=new z,na=new z,fn=new z,Yu=new $e,Ju=new wt;class Ot{constructor(e=0,t=0,n=0,r=Ot.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],d=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ze(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Yu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ju.setFromEuler(this),this.setFromQuaternion(Ju,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ot.DEFAULT_ORDER="XYZ";class Bh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let rg=0;const Ku=new z,jr=new wt,vi=new $e,ia=new z,qs=new z,sg=new z,og=new wt,Zu=new z(1,0,0),Qu=new z(0,1,0),ef=new z(0,0,1),tf={type:"added"},ag={type:"removed"},qr={type:"childadded",child:null},kc={type:"childremoved",child:null};class Et extends Bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=Kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Et.DEFAULT_UP.clone();const e=new z,t=new Ot,n=new wt,r=new z(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new $e},normalMatrix:{value:new Je}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=Et.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return jr.setFromAxisAngle(e,t),this.quaternion.multiply(jr),this}rotateOnWorldAxis(e,t){return jr.setFromAxisAngle(e,t),this.quaternion.premultiply(jr),this}rotateX(e){return this.rotateOnAxis(Zu,e)}rotateY(e){return this.rotateOnAxis(Qu,e)}rotateZ(e){return this.rotateOnAxis(ef,e)}translateOnAxis(e,t){return Ku.copy(e).applyQuaternion(this.quaternion),this.position.add(Ku.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zu,e)}translateY(e){return this.translateOnAxis(Qu,e)}translateZ(e){return this.translateOnAxis(ef,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ia.copy(e):ia.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(qs,ia,this.up):vi.lookAt(ia,qs,this.up),this.quaternion.setFromRotationMatrix(vi),r&&(vi.extractRotation(r.matrixWorld),jr.setFromRotationMatrix(vi),this.quaternion.premultiply(jr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tf),qr.child=e,this.dispatchEvent(qr),qr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ag),kc.child=e,this.dispatchEvent(kc),kc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tf),qr.child=e,this.dispatchEvent(qr),qr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,e,sg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,og,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),d=o(e.skeletons),h=o(e.animations),v=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),v.length>0&&(n.nodes=v)}return n.object=r,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}Et.DEFAULT_UP=new z(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const kn=new z,xi=new z,Bc=new z,yi=new z,Yr=new z,Jr=new z,nf=new z,zc=new z,Vc=new z,Hc=new z,Gc=new mt,Wc=new mt,Xc=new mt;class In{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),kn.subVectors(e,t),r.cross(kn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){kn.subVectors(r,t),xi.subVectors(n,t),Bc.subVectors(e,t);const o=kn.dot(kn),a=kn.dot(xi),l=kn.dot(Bc),c=xi.dot(xi),u=xi.dot(Bc),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;const d=1/f,h=(c*l-a*u)*d,v=(o*u-a*l)*d;return s.set(1-h-v,v,h)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,yi.x),l.addScaledVector(o,yi.y),l.addScaledVector(a,yi.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return Gc.setScalar(0),Wc.setScalar(0),Xc.setScalar(0),Gc.fromBufferAttribute(e,t),Wc.fromBufferAttribute(e,n),Xc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Gc,s.x),o.addScaledVector(Wc,s.y),o.addScaledVector(Xc,s.z),o}static isFrontFacing(e,t,n,r){return kn.subVectors(n,t),xi.subVectors(e,t),kn.cross(xi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return kn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),kn.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return In.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return In.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return In.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return In.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return In.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let o,a;Yr.subVectors(r,n),Jr.subVectors(s,n),zc.subVectors(e,n);const l=Yr.dot(zc),c=Jr.dot(zc);if(l<=0&&c<=0)return t.copy(n);Vc.subVectors(e,r);const u=Yr.dot(Vc),f=Jr.dot(Vc);if(u>=0&&f<=u)return t.copy(r);const d=l*f-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Yr,o);Hc.subVectors(e,s);const h=Yr.dot(Hc),v=Jr.dot(Hc);if(v>=0&&h<=v)return t.copy(s);const p=h*c-l*v;if(p<=0&&c>=0&&v<=0)return a=c/(c-v),t.copy(n).addScaledVector(Jr,a);const g=u*v-h*f;if(g<=0&&f-u>=0&&h-v>=0)return nf.subVectors(s,r),a=(f-u)/(f-u+(h-v)),t.copy(r).addScaledVector(nf,a);const m=1/(g+p+d);return o=p*m,a=d*m,t.copy(n).addScaledVector(Yr,o).addScaledVector(Jr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const zh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},ra={h:0,s:0,l:0};function $c(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ie{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=nt.workingColorSpace){if(e=iu(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=$c(o,s,e+1/3),this.g=$c(o,s,e),this.b=$c(o,s,e-1/3)}return nt.colorSpaceToWorking(this,r),this}setStyle(e,t=Yt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yt){const n=zh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wi(e.r),this.g=wi(e.g),this.b=wi(e.b),this}copyLinearToSRGB(e){return this.r=Ts(e.r),this.g=Ts(e.g),this.b=Ts(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return nt.workingToColorSpace(Bt.copy(this),e),Math.round(Ze(Bt.r*255,0,255))*65536+Math.round(Ze(Bt.g*255,0,255))*256+Math.round(Ze(Bt.b*255,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(Bt.copy(this),t);const n=Bt.r,r=Bt.g,s=Bt.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-n)/f+2;break;case s:l=(n-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(Bt.copy(this),t),e.r=Bt.r,e.g=Bt.g,e.b=Bt.b,e}getStyle(e=Yt){nt.workingToColorSpace(Bt.copy(this),e);const t=Bt.r,n=Bt.g,r=Bt.b;return e!==Yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Ui),this.setHSL(Ui.h+e,Ui.s+t,Ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ui),e.getHSL(ra);const n=Eo(Ui.h,ra.h,t),r=Eo(Ui.s,ra.s,t),s=Eo(Ui.l,ra.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bt=new Ie;Ie.NAMES=zh;let cg=0;class tr extends Bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=Kn(),this.name="",this.type="Material",this.blending=Es,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Il,this.blendDst=Dl,this.blendEquation=xr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vr,this.stencilZFail=Vr,this.stencilZPass=Vr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Es&&(n.blending=this.blending),this.side!==Ki&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Il&&(n.blendSrc=this.blendSrc),this.blendDst!==Dl&&(n.blendDst=this.blendDst),this.blendEquation!==xr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Vr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Vr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ur extends tr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ot,this.combine=q0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ct=new z,sa=new _e;let lg=0;class Kt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=v0,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)sa.fromBufferAttribute(this,t),sa.applyMatrix3(e),this.setXY(t,sa.x,sa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=$n(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ot(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=$n(t,this.array)),t}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=$n(t,this.array)),t}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=$n(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=$n(t,this.array)),t}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),r=ot(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),r=ot(r,this.array),s=ot(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==v0&&(e.usage=this.usage),e}}class zs extends Kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Vh extends Kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class we extends Kt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let ug=0;const Cn=new $e,jc=new Et,Kr=new z,hn=new er,Ys=new er,Lt=new z;class et extends Bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=Kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Oh(e)?Vh:zs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,t,n){return Cn.makeTranslation(e,t,n),this.applyMatrix4(Cn),this}scale(e,t,n){return Cn.makeScale(e,t,n),this.applyMatrix4(Cn),this}lookAt(e){return jc.lookAt(e),jc.updateMatrix(),this.applyMatrix4(jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kr).negate(),this.translate(Kr.x,Kr.y,Kr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new we(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new er);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];hn.setFromBufferAttribute(s),this.morphTargetsRelative?(Lt.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Lt),Lt.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Lt)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const n=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Ys.setFromBufferAttribute(a),this.morphTargetsRelative?(Lt.addVectors(hn.min,Ys.min),hn.expandByPoint(Lt),Lt.addVectors(hn.max,Ys.max),hn.expandByPoint(Lt)):(hn.expandByPoint(Ys.min),hn.expandByPoint(Ys.max))}hn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Lt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Lt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Lt.fromBufferAttribute(a,c),l&&(Kr.fromBufferAttribute(e,c),Lt.add(Kr)),r=Math.max(r,n.distanceToSquared(Lt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new z,l[C]=new z;const c=new z,u=new z,f=new z,d=new _e,h=new _e,v=new _e,p=new z,g=new z;function m(C,M,S){c.fromBufferAttribute(n,C),u.fromBufferAttribute(n,M),f.fromBufferAttribute(n,S),d.fromBufferAttribute(s,C),h.fromBufferAttribute(s,M),v.fromBufferAttribute(s,S),u.sub(c),f.sub(c),h.sub(d),v.sub(d);const R=1/(h.x*v.y-v.x*h.y);isFinite(R)&&(p.copy(u).multiplyScalar(v.y).addScaledVector(f,-h.y).multiplyScalar(R),g.copy(f).multiplyScalar(h.x).addScaledVector(u,-v.x).multiplyScalar(R),a[C].add(p),a[M].add(p),a[S].add(p),l[C].add(g),l[M].add(g),l[S].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let C=0,M=w.length;C<M;++C){const S=w[C],R=S.start,_=S.count;for(let E=R,P=R+_;E<P;E+=3)m(e.getX(E+0),e.getX(E+1),e.getX(E+2))}const y=new z,b=new z,A=new z,I=new z;function x(C){A.fromBufferAttribute(r,C),I.copy(A);const M=a[C];y.copy(M),y.sub(A.multiplyScalar(A.dot(M))).normalize(),b.crossVectors(I,M);const R=b.dot(l[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,R)}for(let C=0,M=w.length;C<M;++C){const S=w[C],R=S.start,_=S.count;for(let E=R,P=R+_;E<P;E+=3)x(e.getX(E+0)),x(e.getX(E+1)),x(e.getX(E+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);const r=new z,s=new z,o=new z,a=new z,l=new z,c=new z,u=new z,f=new z;if(e)for(let d=0,h=e.count;d<h;d+=3){const v=e.getX(d+0),p=e.getX(d+1),g=e.getX(d+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,p),o.fromBufferAttribute(t,g),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,h=t.count;d<h;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Lt.fromBufferAttribute(e,t),Lt.normalize(),e.setXYZ(t,Lt.x,Lt.y,Lt.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,f=a.normalized,d=new c.constructor(l.length*u);let h=0,v=0;for(let p=0,g=l.length;p<g;p++){a.isInterleavedBufferAttribute?h=l[p]*a.data.stride+a.offset:h=l[p]*u;for(let m=0;m<u;m++)d[v++]=c[h++]}return new Kt(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new et,n=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,n);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){const d=c[u],h=e(d,n);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){const h=c[f];u.push(h.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],f=s[c];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const rf=new $e,ar=new su,oa=new Nn,sf=new z,aa=new z,ca=new z,la=new z,qc=new z,ua=new z,of=new z,fa=new z;class gt extends Et{constructor(e=new et,t=new Ur){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){ua.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],f=s[l];u!==0&&(qc.fromBufferAttribute(f,e),o?ua.addScaledVector(qc,u):ua.addScaledVector(qc.sub(t),u))}t.add(ua)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(s),ar.copy(e.ray).recast(e.near),!(oa.containsPoint(ar.origin)===!1&&(ar.intersectSphere(oa,sf)===null||ar.origin.distanceToSquared(sf)>(e.far-e.near)**2))&&(rf.copy(s).invert(),ar.copy(e.ray).applyMatrix4(rf),!(n.boundingBox!==null&&ar.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ar)))}_computeIntersections(e,t,n){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,p=d.length;v<p;v++){const g=d[v],m=o[g.materialIndex],w=Math.max(g.start,h.start),y=Math.min(a.count,Math.min(g.start+g.count,h.start+h.count));for(let b=w,A=y;b<A;b+=3){const I=a.getX(b),x=a.getX(b+1),C=a.getX(b+2);r=ha(this,m,e,n,c,u,f,I,x,C),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const v=Math.max(0,h.start),p=Math.min(a.count,h.start+h.count);for(let g=v,m=p;g<m;g+=3){const w=a.getX(g),y=a.getX(g+1),b=a.getX(g+2);r=ha(this,o,e,n,c,u,f,w,y,b),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,p=d.length;v<p;v++){const g=d[v],m=o[g.materialIndex],w=Math.max(g.start,h.start),y=Math.min(l.count,Math.min(g.start+g.count,h.start+h.count));for(let b=w,A=y;b<A;b+=3){const I=b,x=b+1,C=b+2;r=ha(this,m,e,n,c,u,f,I,x,C),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const v=Math.max(0,h.start),p=Math.min(l.count,h.start+h.count);for(let g=v,m=p;g<m;g+=3){const w=g,y=g+1,b=g+2;r=ha(this,o,e,n,c,u,f,w,y,b),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function fg(i,e,t,n,r,s,o,a){let l;if(e.side===Jt?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===Ki,a),l===null)return null;fa.copy(a),fa.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(fa);return c<t.near||c>t.far?null:{distance:c,point:fa.clone(),object:i}}function ha(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,aa),i.getVertexPosition(l,ca),i.getVertexPosition(c,la);const u=fg(i,e,t,n,aa,ca,la,of);if(u){const f=new z;In.getBarycoord(of,aa,ca,la,f),r&&(u.uv=In.getInterpolatedAttribute(r,a,l,c,f,new _e)),s&&(u.uv1=In.getInterpolatedAttribute(s,a,l,c,f,new _e)),o&&(u.normal=In.getInterpolatedAttribute(o,a,l,c,f,new z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new z,materialIndex:0};In.getNormal(aa,ca,la,d.normal),u.face=d,u.barycoord=f}return u}class Nr extends et{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],f=[];let d=0,h=0;v("z","y","x",-1,-1,n,t,e,o,s,0),v("z","y","x",1,-1,n,t,-e,o,s,1),v("x","z","y",1,1,e,n,t,r,o,2),v("x","z","y",1,-1,e,n,-t,r,o,3),v("x","y","z",1,-1,e,t,n,r,s,4),v("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(u,3)),this.setAttribute("uv",new we(f,2));function v(p,g,m,w,y,b,A,I,x,C,M){const S=b/x,R=A/C,_=b/2,E=A/2,P=I/2,U=x+1,T=C+1;let D=0,N=0;const k=new z;for(let W=0;W<T;W++){const G=W*R-E;for(let K=0;K<U;K++){const V=K*S-_;k[p]=V*w,k[g]=G*y,k[m]=P,c.push(k.x,k.y,k.z),k[p]=0,k[g]=0,k[m]=I>0?1:-1,u.push(k.x,k.y,k.z),f.push(K/x),f.push(1-W/C),D+=1}}for(let W=0;W<C;W++)for(let G=0;G<x;G++){const K=d+G+U*W,V=d+G+U*(W+1),Y=d+(G+1)+U*(W+1),te=d+(G+1)+U*W;l.push(K,V,te),l.push(V,Y,te),N+=6}a.addGroup(h,N,M),h+=N,d+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Us(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function qt(i){const e={};for(let t=0;t<i.length;t++){const n=Us(i[t]);for(const r in n)e[r]=n[r]}return e}function hg(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Hh(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}const dg={clone:Us,merge:qt};var pg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ht extends tr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pg,this.fragmentShader=mg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Us(e.uniforms),this.uniformsGroups=hg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Gh extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ni=new z,af=new _e,cf=new _e;class _n extends Gh{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Io*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(bo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Io*2*Math.atan(Math.tan(bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z)}getViewSize(e,t){return this.getViewBounds(e,af,cf),t.subVectors(cf,af)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(bo*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Zr=-90,Qr=1;class gg extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new _n(Zr,Qr,e,t);r.layers=this.layers,this.add(r);const s=new _n(Zr,Qr,e,t);s.layers=this.layers,this.add(s);const o=new _n(Zr,Qr,e,t);o.layers=this.layers,this.add(o);const a=new _n(Zr,Qr,e,t);a.layers=this.layers,this.add(a);const l=new _n(Zr,Qr,e,t);l.layers=this.layers,this.add(l);const c=new _n(Zr,Qr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===fi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===sc)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const p=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=p,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(f,d,h),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class Wh extends Vt{constructor(e=[],t=Is,n,r,s,o,a,l,c,u){super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class _g extends wr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Wh(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Nr(5,5,5),s=new Ht({name:"CubemapFromEquirect",uniforms:Us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:$i});s.uniforms.tEquirect.value=t;const o=new gt(r,s),a=t.minFilter;return t.minFilter===Sr&&(t.minFilter=jn),new gg(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}}class cn extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}}const vg={type:"move"};class Yc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const p of e.hand.values()){const g=t.getJointPose(p,n),m=this._getHandJoint(c,p);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,v=.005;c.inputState.pinching&&d>h+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=h-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vg)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new cn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class ou{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ie(e),this.density=t}clone(){return new ou(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class lf extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ot,this.environmentIntensity=1,this.environmentRotation=new Ot,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Xh{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=v0,this.updateRanges=[],this.version=0,this.uuid=Kn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const $t=new z;class Lo{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=$n(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ot(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=$n(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=$n(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=$n(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=$n(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),r=ot(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),r=ot(r,this.array),s=ot(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Kt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Lo(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class $h extends tr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let es;const Js=new z,ts=new z,ns=new z,is=new _e,Ks=new _e,jh=new $e,da=new z,Zs=new z,pa=new z,uf=new _e,Jc=new _e,ff=new _e;class xg extends Et{constructor(e=new $h){if(super(),this.isSprite=!0,this.type="Sprite",es===void 0){es=new et;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Xh(t,5);es.setIndex([0,1,2,0,2,3]),es.setAttribute("position",new Lo(n,3,0,!1)),es.setAttribute("uv",new Lo(n,2,3,!1))}this.geometry=es,this.material=e,this.center=new _e(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ts.setFromMatrixScale(this.matrixWorld),jh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ns.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ts.multiplyScalar(-ns.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const o=this.center;ma(da.set(-.5,-.5,0),ns,o,ts,r,s),ma(Zs.set(.5,-.5,0),ns,o,ts,r,s),ma(pa.set(.5,.5,0),ns,o,ts,r,s),uf.set(0,0),Jc.set(1,0),ff.set(1,1);let a=e.ray.intersectTriangle(da,Zs,pa,!1,Js);if(a===null&&(ma(Zs.set(-.5,.5,0),ns,o,ts,r,s),Jc.set(0,1),a=e.ray.intersectTriangle(da,pa,Zs,!1,Js),a===null))return;const l=e.ray.origin.distanceTo(Js);l<e.near||l>e.far||t.push({distance:l,point:Js.clone(),uv:In.getInterpolation(Js,da,Zs,pa,uf,Jc,ff,new _e),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function ma(i,e,t,n,r,s){is.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(Ks.x=s*is.x-r*is.y,Ks.y=r*is.x+s*is.y):Ks.copy(is),i.copy(e),i.x+=Ks.x,i.y+=Ks.y,i.applyMatrix4(jh)}const hf=new z,df=new mt,pf=new mt,yg=new z,mf=new $e,ga=new z,Kc=new Nn,gf=new $e,Zc=new su;class _c extends gt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Vu,this.bindMatrix=new $e,this.bindMatrixInverse=new $e,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new er),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ga),this.boundingBox.expandByPoint(ga)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Nn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ga),this.boundingSphere.expandByPoint(ga)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kc.copy(this.boundingSphere),Kc.applyMatrix4(r),e.ray.intersectsSphere(Kc)!==!1&&(gf.copy(r).invert(),Zc.copy(e.ray).applyMatrix4(gf),!(this.boundingBox!==null&&Zc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Zc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new mt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Vu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===xm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,r=this.geometry;df.fromBufferAttribute(r.attributes.skinIndex,e),pf.fromBufferAttribute(r.attributes.skinWeight,e),hf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const o=pf.getComponent(s);if(o!==0){const a=df.getComponent(s);mf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(yg.copy(hf).applyMatrix4(mf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Wo extends Et{constructor(){super(),this.isBone=!0,this.type="Bone"}}class qh extends Vt{constructor(e=null,t=1,n=1,r,s,o,a,l,c=xn,u=xn,f,d){super(null,o,a,l,c,u,r,s,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const _f=new $e,Mg=new $e;class Vs{constructor(e=[],t=[]){this.uuid=Kn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new $e)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new $e;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){const a=e[s]?e[s].matrixWorld:Mg;_f.multiplyMatrices(a,t[s]),_f.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new Vs(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new qh(t,e,e,Ln,qn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){const s=e.bones[n];let o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Wo),this.bones.push(o),this.boneInverses.push(new $e().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){const o=t[r];e.bones.push(o.uuid);const a=n[r];e.boneInverses.push(a.toArray())}return e}}class Uo extends Kt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const rs=new $e,vf=new $e,_a=[],xf=new er,Sg=new $e,Qs=new gt,eo=new Nn;class No extends gt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Uo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Sg)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new er),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rs),xf.copy(e.boundingBox).applyMatrix4(rs),this.boundingBox.union(xf)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rs),eo.copy(e.boundingSphere).applyMatrix4(rs),this.boundingSphere.union(eo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(Qs.geometry=this.geometry,Qs.material=this.material,Qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),eo.copy(this.boundingSphere),eo.applyMatrix4(n),e.ray.intersectsSphere(eo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,rs),vf.multiplyMatrices(n,rs),Qs.matrixWorld=vf,Qs.raycast(e,_a);for(let o=0,a=_a.length;o<a;o++){const l=_a[o];l.instanceId=s,l.object=this,t.push(l)}_a.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Uo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new qh(new Float32Array(r*this.count),r,this.count,Z0,qn));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Qc=new z,bg=new z,Eg=new Je;class _r{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Qc.subVectors(n,t).cross(bg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Qc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Eg.getNormalMatrix(e),r=this.coplanarPoint(Qc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const cr=new Nn,Tg=new _e(.5,.5),va=new z;class au{constructor(e=new _r,t=new _r,n=new _r,r=new _r,s=new _r,o=new _r){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fi,n=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],f=s[5],d=s[6],h=s[7],v=s[8],p=s[9],g=s[10],m=s[11],w=s[12],y=s[13],b=s[14],A=s[15];if(r[0].setComponents(c-o,h-u,m-v,A-w).normalize(),r[1].setComponents(c+o,h+u,m+v,A+w).normalize(),r[2].setComponents(c+a,h+f,m+p,A+y).normalize(),r[3].setComponents(c-a,h-f,m-p,A-y).normalize(),n)r[4].setComponents(l,d,g,b).normalize(),r[5].setComponents(c-l,h-d,m-g,A-b).normalize();else if(r[4].setComponents(c-l,h-d,m-g,A-b).normalize(),t===fi)r[5].setComponents(c+l,h+d,m+g,A+b).normalize();else if(t===sc)r[5].setComponents(l,d,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cr)}intersectsSprite(e){cr.center.set(0,0,0);const t=Tg.distanceTo(e.center);return cr.radius=.7071067811865476+t,cr.applyMatrix4(e.matrixWorld),this.intersectsSphere(cr)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(va.x=r.normal.x>0?e.max.x:e.min.x,va.y=r.normal.y>0?e.max.y:e.min.y,va.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(va)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Yh extends tr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ac=new z,cc=new z,yf=new $e,to=new su,xa=new Nn,el=new z,Mf=new z;class Cg extends Et{constructor(e=new et,t=new Yh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)ac.fromBufferAttribute(t,r-1),cc.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=ac.distanceTo(cc);e.setAttribute("lineDistance",new we(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(r),xa.radius+=s,e.ray.intersectsSphere(xa)===!1)return;yf.copy(r).invert(),to.copy(e.ray).applyMatrix4(yf);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const h=Math.max(0,o.start),v=Math.min(u.count,o.start+o.count);for(let p=h,g=v-1;p<g;p+=c){const m=u.getX(p),w=u.getX(p+1),y=ya(this,e,to,l,m,w,p);y&&t.push(y)}if(this.isLineLoop){const p=u.getX(v-1),g=u.getX(h),m=ya(this,e,to,l,p,g,v-1);m&&t.push(m)}}else{const h=Math.max(0,o.start),v=Math.min(d.count,o.start+o.count);for(let p=h,g=v-1;p<g;p+=c){const m=ya(this,e,to,l,p,p+1,p);m&&t.push(m)}if(this.isLineLoop){const p=ya(this,e,to,l,v-1,h,v-1);p&&t.push(p)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function ya(i,e,t,n,r,s,o){const a=i.geometry.attributes.position;if(ac.fromBufferAttribute(a,r),cc.fromBufferAttribute(a,s),t.distanceSqToSegment(ac,cc,el,Mf)>n)return;el.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(el);if(!(c<e.near||c>e.far))return{distance:c,point:Mf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}class cu extends Vt{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Jh extends Vt{constructor(e,t,n=Ar,r,s,o,a=xn,l=xn,c,u=Ro,f=1){if(u!==Ro&&u!==Po)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:f};super(d,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ru(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Kh extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class lu extends et{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],c=new z,u=new _e;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){const h=n+f/t*r;c.x=e*Math.cos(h),c.y=e*Math.sin(h),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new we(o,3)),this.setAttribute("normal",new we(a,3)),this.setAttribute("uv",new we(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lu(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class di extends et{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],f=[],d=[],h=[];let v=0;const p=[],g=n/2;let m=0;w(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new we(f,3)),this.setAttribute("normal",new we(d,3)),this.setAttribute("uv",new we(h,2));function w(){const b=new z,A=new z;let I=0;const x=(t-e)/n;for(let C=0;C<=s;C++){const M=[],S=C/s,R=S*(t-e)+e;for(let _=0;_<=r;_++){const E=_/r,P=E*l+a,U=Math.sin(P),T=Math.cos(P);A.x=R*U,A.y=-S*n+g,A.z=R*T,f.push(A.x,A.y,A.z),b.set(U,x,T).normalize(),d.push(b.x,b.y,b.z),h.push(E,1-S),M.push(v++)}p.push(M)}for(let C=0;C<r;C++)for(let M=0;M<s;M++){const S=p[M][C],R=p[M+1][C],_=p[M+1][C+1],E=p[M][C+1];(e>0||M!==0)&&(u.push(S,R,E),I+=3),(t>0||M!==s-1)&&(u.push(R,_,E),I+=3)}c.addGroup(m,I,0),m+=I}function y(b){const A=v,I=new _e,x=new z;let C=0;const M=b===!0?e:t,S=b===!0?1:-1;for(let _=1;_<=r;_++)f.push(0,g*S,0),d.push(0,S,0),h.push(.5,.5),v++;const R=v;for(let _=0;_<=r;_++){const P=_/r*l+a,U=Math.cos(P),T=Math.sin(P);x.x=M*T,x.y=g*S,x.z=M*U,f.push(x.x,x.y,x.z),d.push(0,S,0),I.x=U*.5+.5,I.y=T*.5*S+.5,h.push(I.x,I.y),v++}for(let _=0;_<r;_++){const E=A+_,P=R+_;b===!0?u.push(P,P+1,E):u.push(P+1,P,E),C+=3}c.addGroup(m,C,b===!0?1:2),m+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new di(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class vc extends et{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};const s=[],o=[];a(r),c(n),u(),this.setAttribute("position",new we(s,3)),this.setAttribute("normal",new we(s.slice(),3)),this.setAttribute("uv",new we(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(w){const y=new z,b=new z,A=new z;for(let I=0;I<t.length;I+=3)h(t[I+0],y),h(t[I+1],b),h(t[I+2],A),l(y,b,A,w)}function l(w,y,b,A){const I=A+1,x=[];for(let C=0;C<=I;C++){x[C]=[];const M=w.clone().lerp(b,C/I),S=y.clone().lerp(b,C/I),R=I-C;for(let _=0;_<=R;_++)_===0&&C===I?x[C][_]=M:x[C][_]=M.clone().lerp(S,_/R)}for(let C=0;C<I;C++)for(let M=0;M<2*(I-C)-1;M++){const S=Math.floor(M/2);M%2===0?(d(x[C][S+1]),d(x[C+1][S]),d(x[C][S])):(d(x[C][S+1]),d(x[C+1][S+1]),d(x[C+1][S]))}}function c(w){const y=new z;for(let b=0;b<s.length;b+=3)y.x=s[b+0],y.y=s[b+1],y.z=s[b+2],y.normalize().multiplyScalar(w),s[b+0]=y.x,s[b+1]=y.y,s[b+2]=y.z}function u(){const w=new z;for(let y=0;y<s.length;y+=3){w.x=s[y+0],w.y=s[y+1],w.z=s[y+2];const b=g(w)/2/Math.PI+.5,A=m(w)/Math.PI+.5;o.push(b,1-A)}v(),f()}function f(){for(let w=0;w<o.length;w+=6){const y=o[w+0],b=o[w+2],A=o[w+4],I=Math.max(y,b,A),x=Math.min(y,b,A);I>.9&&x<.1&&(y<.2&&(o[w+0]+=1),b<.2&&(o[w+2]+=1),A<.2&&(o[w+4]+=1))}}function d(w){s.push(w.x,w.y,w.z)}function h(w,y){const b=w*3;y.x=e[b+0],y.y=e[b+1],y.z=e[b+2]}function v(){const w=new z,y=new z,b=new z,A=new z,I=new _e,x=new _e,C=new _e;for(let M=0,S=0;M<s.length;M+=9,S+=6){w.set(s[M+0],s[M+1],s[M+2]),y.set(s[M+3],s[M+4],s[M+5]),b.set(s[M+6],s[M+7],s[M+8]),I.set(o[S+0],o[S+1]),x.set(o[S+2],o[S+3]),C.set(o[S+4],o[S+5]),A.copy(w).add(y).add(b).divideScalar(3);const R=g(A);p(I,S+0,w,R),p(x,S+2,y,R),p(C,S+4,b,R)}}function p(w,y,b,A){A<0&&w.x===1&&(o[y]=w.x-1),b.x===0&&b.z===0&&(o[y]=A/2/Math.PI+.5)}function g(w){return Math.atan2(w.z,-w.x)}function m(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vc(e.vertices,e.indices,e.radius,e.details)}}class pi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let r=0;const s=n.length;let o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);const u=n[r],d=n[r+1]-u,h=(o-u)/d;return(r+h)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new _e:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new z,r=[],s=[],o=[],a=new z,l=new $e;for(let h=0;h<=e;h++){const v=h/e;r[h]=this.getTangentAt(v,new z)}s[0]=new z,o[0]=new z;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),f=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(r[h-1],r[h]),a.length()>Number.EPSILON){a.normalize();const v=Math.acos(Ze(r[h-1].dot(r[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(a,v))}o[h].crossVectors(r[h],s[h])}if(t===!0){let h=Math.acos(Ze(s[0].dot(s[e]),-1,1));h/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(h=-h);for(let v=1;v<=e;v++)s[v].applyMatrix4(l.makeRotationAxis(r[v],h*v)),o[v].crossVectors(r[v],s[v])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class uu extends pi{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new _e){const n=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,h=c-this.aY;l=d*u-h*f+this.aX,c=d*f+h*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Ag extends uu{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function fu(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let d=(o-s)/c-(a-s)/(c+u)+(a-o)/u,h=(a-o)/u-(l-o)/(u+f)+(l-a)/f;d*=u,h*=u,r(o,a,d,h)},calc:function(s){const o=s*s,a=o*s;return i+e*s+t*o+n*a}}}const Ma=new z,tl=new fu,nl=new fu,il=new fu;class hu extends pi{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new z){const n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(Ma.subVectors(r[0],r[1]).add(r[0]),c=Ma);const f=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Ma.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Ma),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(f),h),p=Math.pow(f.distanceToSquared(d),h),g=Math.pow(d.distanceToSquared(u),h);p<1e-4&&(p=1),v<1e-4&&(v=p),g<1e-4&&(g=p),tl.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,v,p,g),nl.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,v,p,g),il.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,v,p,g)}else this.curveType==="catmullrom"&&(tl.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),nl.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),il.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return n.set(tl.calc(l),nl.calc(l),il.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new z().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Sf(i,e,t,n,r){const s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function wg(i,e){const t=1-i;return t*t*e}function Rg(i,e){return 2*(1-i)*i*e}function Pg(i,e){return i*i*e}function To(i,e,t,n){return wg(i,e)+Rg(i,t)+Pg(i,n)}function Ig(i,e){const t=1-i;return t*t*t*e}function Dg(i,e){const t=1-i;return 3*t*t*i*e}function Lg(i,e){return 3*(1-i)*i*i*e}function Ug(i,e){return i*i*i*e}function Co(i,e,t,n,r){return Ig(i,e)+Dg(i,t)+Lg(i,n)+Ug(i,r)}class Zh extends pi{constructor(e=new _e,t=new _e,n=new _e,r=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new _e){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Co(e,r.x,s.x,o.x,a.x),Co(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ng extends pi{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Co(e,r.x,s.x,o.x,a.x),Co(e,r.y,s.y,o.y,a.y),Co(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Qh extends pi{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Fg extends pi{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ed extends pi{constructor(e=new _e,t=new _e,n=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new _e){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(To(e,r.x,s.x,o.x),To(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class td extends pi{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(To(e,r.x,s.x,o.x),To(e,r.y,s.y,o.y),To(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class nd extends pi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){const n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return n.set(Sf(a,l.x,c.x,u.x,f.x),Sf(a,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new _e().fromArray(r))}return this}}var lc=Object.freeze({__proto__:null,ArcCurve:Ag,CatmullRomCurve3:hu,CubicBezierCurve:Zh,CubicBezierCurve3:Ng,EllipseCurve:uu,LineCurve:Qh,LineCurve3:Fg,QuadraticBezierCurve:ed,QuadraticBezierCurve3:td,SplineCurve:nd});class Og extends pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lc[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(new lc[r.type]().fromJSON(r))}return this}}class bf extends Og{constructor(e){super(),this.type="Path",this.currentPoint=new _e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Qh(this.currentPoint.clone(),new _e(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){const s=new ed(this.currentPoint.clone(),new _e(e,t),new _e(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){const a=new Zh(this.currentPoint.clone(),new _e(e,t),new _e(n,r),new _e(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new nd(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){const c=new uu(e,t,n,r,s,o,a,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class du extends bf{constructor(e){super(e),this.uuid=Kn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(new bf().fromJSON(r))}return this}}function kg(i,e,t=2){const n=e&&e.length,r=n?e[0]*t:i.length;let s=id(i,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=Gg(i,e,s,t)),i.length>80*t){a=1/0,l=1/0;let u=-1/0,f=-1/0;for(let d=t;d<r;d+=t){const h=i[d],v=i[d+1];h<a&&(a=h),v<l&&(l=v),h>u&&(u=h),v>f&&(f=v)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return Fo(s,o,t,a,l,c,0),o}function id(i,e,t,n,r){let s;if(r===e1(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=Ef(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Ef(o/n|0,i[o],i[o+1],s);return s&&Ns(s,s.next)&&(ko(s),s=s.next),s}function Rr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ns(t,t.next)||yt(t.prev,t,t.next)===0)){if(ko(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Fo(i,e,t,n,r,s,o){if(!i)return;!o&&s&&qg(i,n,r,s);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(s?zg(i,n,r,s):Bg(i)){e.push(l.i,i.i,c.i),ko(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Vg(Rr(i),e),Fo(i,e,t,n,r,s,2)):o===2&&Hg(i,e,t,n,r,s):Fo(Rr(i),e,t,n,r,s,1);break}}}function Bg(i){const e=i.prev,t=i,n=i.next;if(yt(e,t,n)>=0)return!1;const r=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(r,s,o),f=Math.min(a,l,c),d=Math.max(r,s,o),h=Math.max(a,l,c);let v=n.next;for(;v!==e;){if(v.x>=u&&v.x<=d&&v.y>=f&&v.y<=h&&go(r,a,s,l,o,c,v.x,v.y)&&yt(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function zg(i,e,t,n){const r=i.prev,s=i,o=i.next;if(yt(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,u=r.y,f=s.y,d=o.y,h=Math.min(a,l,c),v=Math.min(u,f,d),p=Math.max(a,l,c),g=Math.max(u,f,d),m=x0(h,v,e,t,n),w=x0(p,g,e,t,n);let y=i.prevZ,b=i.nextZ;for(;y&&y.z>=m&&b&&b.z<=w;){if(y.x>=h&&y.x<=p&&y.y>=v&&y.y<=g&&y!==r&&y!==o&&go(a,u,l,f,c,d,y.x,y.y)&&yt(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=h&&b.x<=p&&b.y>=v&&b.y<=g&&b!==r&&b!==o&&go(a,u,l,f,c,d,b.x,b.y)&&yt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=m;){if(y.x>=h&&y.x<=p&&y.y>=v&&y.y<=g&&y!==r&&y!==o&&go(a,u,l,f,c,d,y.x,y.y)&&yt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=w;){if(b.x>=h&&b.x<=p&&b.y>=v&&b.y<=g&&b!==r&&b!==o&&go(a,u,l,f,c,d,b.x,b.y)&&yt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Vg(i,e){let t=i;do{const n=t.prev,r=t.next.next;!Ns(n,r)&&sd(n,t,t.next,r)&&Oo(n,r)&&Oo(r,n)&&(e.push(n.i,t.i,r.i),ko(t),ko(t.next),t=i=r),t=t.next}while(t!==i);return Rr(t)}function Hg(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Kg(o,a)){let l=od(o,a);o=Rr(o,o.next),l=Rr(l,l.next),Fo(o,e,t,n,r,s,0),Fo(l,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function Gg(i,e,t,n){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*n,l=s<o-1?e[s+1]*n:i.length,c=id(i,a,l,n,!1);c===c.next&&(c.steiner=!0),r.push(Jg(c))}r.sort(Wg);for(let s=0;s<r.length;s++)t=Xg(r[s],t);return t}function Wg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Xg(i,e){const t=$g(i,e);if(!t)return e;const n=od(t,i);return Rr(n,n.next),Rr(t,t.next)}function $g(i,e){let t=e;const n=i.x,r=i.y;let s=-1/0,o;if(Ns(i,t))return t;do{if(Ns(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&rd(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){const f=Math.abs(r-t.y)/(n-t.x);Oo(t,i)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&jg(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function jg(i,e){return yt(i.prev,i,e.prev)<0&&yt(e.next,i,i.next)<0}function qg(i,e,t,n){let r=i;do r.z===0&&(r.z=x0(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Yg(r)}function Yg(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function x0(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Jg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function rd(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function go(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&rd(i,e,t,n,r,s,o,a)}function Kg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Zg(i,e)&&(Oo(i,e)&&Oo(e,i)&&Qg(i,e)&&(yt(i.prev,i,e.prev)||yt(i,e.prev,e))||Ns(i,e)&&yt(i.prev,i,i.next)>0&&yt(e.prev,e,e.next)>0)}function yt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ns(i,e){return i.x===e.x&&i.y===e.y}function sd(i,e,t,n){const r=ba(yt(i,e,t)),s=ba(yt(i,e,n)),o=ba(yt(t,n,i)),a=ba(yt(t,n,e));return!!(r!==s&&o!==a||r===0&&Sa(i,t,e)||s===0&&Sa(i,n,e)||o===0&&Sa(t,i,n)||a===0&&Sa(t,e,n))}function Sa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ba(i){return i>0?1:i<0?-1:0}function Zg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&sd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Oo(i,e){return yt(i.prev,i,i.next)<0?yt(i,e,i.next)>=0&&yt(i,i.prev,e)>=0:yt(i,e,i.prev)<0||yt(i,i.next,e)<0}function Qg(i,e){let t=i,n=!1;const r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function od(i,e){const t=y0(i.i,i.x,i.y),n=y0(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Ef(i,e,t,n){const r=y0(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function ko(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function y0(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function e1(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class t1{static triangulate(e,t,n=2){return kg(e,t,n)}}class xs{static area(e){const t=e.length;let n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return xs.area(e)<0}static triangulateShape(e,t){const n=[],r=[],s=[];Tf(e),Cf(n,e);let o=e.length;t.forEach(Tf);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Cf(n,t[l]);const a=t1.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Tf(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Cf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class xc extends et{constructor(e=new du([new _e(.5,.5),new _e(-.5,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new we(r,3)),this.setAttribute("uv",new we(s,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:h-.1,p=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:n1;let y,b=!1,A,I,x,C;m&&(y=m.getSpacedPoints(u),b=!0,d=!1,A=m.computeFrenetFrames(u,!1),I=new z,x=new z,C=new z),d||(g=0,h=0,v=0,p=0);const M=a.extractPoints(c);let S=M.shape;const R=M.holes;if(!xs.isClockWise(S)){S=S.reverse();for(let ce=0,ae=R.length;ce<ae;ce++){const re=R[ce];xs.isClockWise(re)&&(R[ce]=re.reverse())}}function E(ce){const re=10000000000000001e-36;let se=ce[0];for(let ye=1;ye<=ce.length;ye++){const fe=ye%ce.length,Me=ce[fe],je=Me.x-se.x,Xe=Me.y-se.y,O=je*je+Xe*Xe,L=Math.max(Math.abs(Me.x),Math.abs(Me.y),Math.abs(se.x),Math.abs(se.y)),J=re*L*L;if(O<=J){ce.splice(fe,1),ye--;continue}se=Me}}E(S),R.forEach(E);const P=R.length,U=S;for(let ce=0;ce<P;ce++){const ae=R[ce];S=S.concat(ae)}function T(ce,ae,re){return ae||console.error("THREE.ExtrudeGeometry: vec does not exist"),ce.clone().addScaledVector(ae,re)}const D=S.length;function N(ce,ae,re){let se,ye,fe;const Me=ce.x-ae.x,je=ce.y-ae.y,Xe=re.x-ce.x,O=re.y-ce.y,L=Me*Me+je*je,J=Me*O-je*Xe;if(Math.abs(J)>Number.EPSILON){const ne=Math.sqrt(L),ue=Math.sqrt(Xe*Xe+O*O),ie=ae.x-je/ne,Oe=ae.y+Me/ne,ve=re.x-O/ue,Ue=re.y+Xe/ue,Ne=((ve-ie)*O-(Ue-Oe)*Xe)/(Me*O-je*Xe);se=ie+Me*Ne-ce.x,ye=Oe+je*Ne-ce.y;const he=se*se+ye*ye;if(he<=2)return new _e(se,ye);fe=Math.sqrt(he/2)}else{let ne=!1;Me>Number.EPSILON?Xe>Number.EPSILON&&(ne=!0):Me<-Number.EPSILON?Xe<-Number.EPSILON&&(ne=!0):Math.sign(je)===Math.sign(O)&&(ne=!0),ne?(se=-je,ye=Me,fe=Math.sqrt(L)):(se=Me,ye=je,fe=Math.sqrt(L/2))}return new _e(se/fe,ye/fe)}const k=[];for(let ce=0,ae=U.length,re=ae-1,se=ce+1;ce<ae;ce++,re++,se++)re===ae&&(re=0),se===ae&&(se=0),k[ce]=N(U[ce],U[re],U[se]);const W=[];let G,K=k.concat();for(let ce=0,ae=P;ce<ae;ce++){const re=R[ce];G=[];for(let se=0,ye=re.length,fe=ye-1,Me=se+1;se<ye;se++,fe++,Me++)fe===ye&&(fe=0),Me===ye&&(Me=0),G[se]=N(re[se],re[fe],re[Me]);W.push(G),K=K.concat(G)}let V;if(g===0)V=xs.triangulateShape(U,R);else{const ce=[],ae=[];for(let re=0;re<g;re++){const se=re/g,ye=h*Math.cos(se*Math.PI/2),fe=v*Math.sin(se*Math.PI/2)+p;for(let Me=0,je=U.length;Me<je;Me++){const Xe=T(U[Me],k[Me],fe);pe(Xe.x,Xe.y,-ye),se===0&&ce.push(Xe)}for(let Me=0,je=P;Me<je;Me++){const Xe=R[Me];G=W[Me];const O=[];for(let L=0,J=Xe.length;L<J;L++){const ne=T(Xe[L],G[L],fe);pe(ne.x,ne.y,-ye),se===0&&O.push(ne)}se===0&&ae.push(O)}}V=xs.triangulateShape(ce,ae)}const Y=V.length,te=v+p;for(let ce=0;ce<D;ce++){const ae=d?T(S[ce],K[ce],te):S[ce];b?(x.copy(A.normals[0]).multiplyScalar(ae.x),I.copy(A.binormals[0]).multiplyScalar(ae.y),C.copy(y[0]).add(x).add(I),pe(C.x,C.y,C.z)):pe(ae.x,ae.y,0)}for(let ce=1;ce<=u;ce++)for(let ae=0;ae<D;ae++){const re=d?T(S[ae],K[ae],te):S[ae];b?(x.copy(A.normals[ce]).multiplyScalar(re.x),I.copy(A.binormals[ce]).multiplyScalar(re.y),C.copy(y[ce]).add(x).add(I),pe(C.x,C.y,C.z)):pe(re.x,re.y,f/u*ce)}for(let ce=g-1;ce>=0;ce--){const ae=ce/g,re=h*Math.cos(ae*Math.PI/2),se=v*Math.sin(ae*Math.PI/2)+p;for(let ye=0,fe=U.length;ye<fe;ye++){const Me=T(U[ye],k[ye],se);pe(Me.x,Me.y,f+re)}for(let ye=0,fe=R.length;ye<fe;ye++){const Me=R[ye];G=W[ye];for(let je=0,Xe=Me.length;je<Xe;je++){const O=T(Me[je],G[je],se);b?pe(O.x,O.y+y[u-1].y,y[u-1].x+re):pe(O.x,O.y,f+re)}}}$(),H();function $(){const ce=r.length/3;if(d){let ae=0,re=D*ae;for(let se=0;se<Y;se++){const ye=V[se];xe(ye[2]+re,ye[1]+re,ye[0]+re)}ae=u+g*2,re=D*ae;for(let se=0;se<Y;se++){const ye=V[se];xe(ye[0]+re,ye[1]+re,ye[2]+re)}}else{for(let ae=0;ae<Y;ae++){const re=V[ae];xe(re[2],re[1],re[0])}for(let ae=0;ae<Y;ae++){const re=V[ae];xe(re[0]+D*u,re[1]+D*u,re[2]+D*u)}}n.addGroup(ce,r.length/3-ce,0)}function H(){const ce=r.length/3;let ae=0;Z(U,ae),ae+=U.length;for(let re=0,se=R.length;re<se;re++){const ye=R[re];Z(ye,ae),ae+=ye.length}n.addGroup(ce,r.length/3-ce,1)}function Z(ce,ae){let re=ce.length;for(;--re>=0;){const se=re;let ye=re-1;ye<0&&(ye=ce.length-1);for(let fe=0,Me=u+g*2;fe<Me;fe++){const je=D*fe,Xe=D*(fe+1),O=ae+se+je,L=ae+ye+je,J=ae+ye+Xe,ne=ae+se+Xe;De(O,L,J,ne)}}}function pe(ce,ae,re){l.push(ce),l.push(ae),l.push(re)}function xe(ce,ae,re){We(ce),We(ae),We(re);const se=r.length/3,ye=w.generateTopUV(n,r,se-3,se-2,se-1);B(ye[0]),B(ye[1]),B(ye[2])}function De(ce,ae,re,se){We(ce),We(ae),We(se),We(ae),We(re),We(se);const ye=r.length/3,fe=w.generateSideWallUV(n,r,ye-6,ye-3,ye-2,ye-1);B(fe[0]),B(fe[1]),B(fe[3]),B(fe[1]),B(fe[2]),B(fe[3])}function We(ce){r.push(l[ce*3+0]),r.push(l[ce*3+1]),r.push(l[ce*3+2])}function B(ce){s.push(ce.x),s.push(ce.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return i1(t,n,e)}static fromJSON(e,t){const n=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];n.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new lc[r.type]().fromJSON(r)),new xc(n,e.options)}}const n1={generateTopUV:function(i,e,t,n,r){const s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[r*3],u=e[r*3+1];return[new _e(s,o),new _e(a,l),new _e(c,u)]},generateSideWallUV:function(i,e,t,n,r,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],f=e[n*3+2],d=e[r*3],h=e[r*3+1],v=e[r*3+2],p=e[s*3],g=e[s*3+1],m=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new _e(o,1-l),new _e(c,1-f),new _e(d,1-v),new _e(p,1-m)]:[new _e(a,1-l),new _e(u,1-f),new _e(h,1-v),new _e(g,1-m)]}};function i1(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Hs extends vc{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Hs(e.radius,e.detail)}}class yc extends vc{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new yc(e.radius,e.detail)}}class Zn extends et{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,f=e/a,d=t/l,h=[],v=[],p=[],g=[];for(let m=0;m<u;m++){const w=m*d-o;for(let y=0;y<c;y++){const b=y*f-s;v.push(b,-w,0),p.push(0,0,1),g.push(y/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let w=0;w<a;w++){const y=w+c*m,b=w+c*(m+1),A=w+1+c*(m+1),I=w+1+c*m;h.push(y,b,I),h.push(b,A,I)}this.setIndex(h),this.setAttribute("position",new we(v,3)),this.setAttribute("normal",new we(p,3)),this.setAttribute("uv",new we(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zn(e.width,e.height,e.widthSegments,e.heightSegments)}}class pu extends et{constructor(e=.5,t=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);const a=[],l=[],c=[],u=[];let f=e;const d=(t-e)/r,h=new z,v=new _e;for(let p=0;p<=r;p++){for(let g=0;g<=n;g++){const m=s+g/n*o;h.x=f*Math.cos(m),h.y=f*Math.sin(m),l.push(h.x,h.y,h.z),c.push(0,0,1),v.x=(h.x/t+1)/2,v.y=(h.y/t+1)/2,u.push(v.x,v.y)}f+=d}for(let p=0;p<r;p++){const g=p*(n+1);for(let m=0;m<n;m++){const w=m+g,y=w,b=w+n+1,A=w+n+2,I=w+1;a.push(y,b,I),a.push(b,A,I)}}this.setIndex(a),this.setAttribute("position",new we(l,3)),this.setAttribute("normal",new we(c,3)),this.setAttribute("uv",new we(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pu(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Fr extends et{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],f=new z,d=new z,h=[],v=[],p=[],g=[];for(let m=0;m<=n;m++){const w=[],y=m/n;let b=0;m===0&&o===0?b=.5/t:m===n&&l===Math.PI&&(b=-.5/t);for(let A=0;A<=t;A++){const I=A/t;f.x=-e*Math.cos(r+I*s)*Math.sin(o+y*a),f.y=e*Math.cos(o+y*a),f.z=e*Math.sin(r+I*s)*Math.sin(o+y*a),v.push(f.x,f.y,f.z),d.copy(f).normalize(),p.push(d.x,d.y,d.z),g.push(I+b,1-y),w.push(c++)}u.push(w)}for(let m=0;m<n;m++)for(let w=0;w<t;w++){const y=u[m][w+1],b=u[m][w],A=u[m+1][w],I=u[m+1][w+1];(m!==0||o>0)&&h.push(y,b,I),(m!==n-1||l<Math.PI)&&h.push(b,A,I)}this.setIndex(h),this.setAttribute("position",new we(v,3)),this.setAttribute("normal",new we(p,3)),this.setAttribute("uv",new we(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Zi extends et{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const o=[],a=[],l=[],c=[],u=new z,f=new z,d=new z;for(let h=0;h<=n;h++)for(let v=0;v<=r;v++){const p=v/r*s,g=h/n*Math.PI*2;f.x=(e+t*Math.cos(g))*Math.cos(p),f.y=(e+t*Math.cos(g))*Math.sin(p),f.z=t*Math.sin(g),a.push(f.x,f.y,f.z),u.x=e*Math.cos(p),u.y=e*Math.sin(p),d.subVectors(f,u).normalize(),l.push(d.x,d.y,d.z),c.push(v/r),c.push(h/n)}for(let h=1;h<=n;h++)for(let v=1;v<=r;v++){const p=(r+1)*h+v-1,g=(r+1)*(h-1)+v-1,m=(r+1)*(h-1)+v,w=(r+1)*h+v;o.push(p,g,w),o.push(g,m,w)}this.setIndex(o),this.setAttribute("position",new we(a,3)),this.setAttribute("normal",new we(l,3)),this.setAttribute("uv",new we(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Mc extends et{constructor(e=new td(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new z,l=new z,c=new _e;let u=new z;const f=[],d=[],h=[],v=[];p(),this.setIndex(v),this.setAttribute("position",new we(f,3)),this.setAttribute("normal",new we(d,3)),this.setAttribute("uv",new we(h,2));function p(){for(let y=0;y<t;y++)g(y);g(s===!1?t:0),w(),m()}function g(y){u=e.getPointAt(y/t,u);const b=o.normals[y],A=o.binormals[y];for(let I=0;I<=r;I++){const x=I/r*Math.PI*2,C=Math.sin(x),M=-Math.cos(x);l.x=M*b.x+C*A.x,l.y=M*b.y+C*A.y,l.z=M*b.z+C*A.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,f.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=t;y++)for(let b=1;b<=r;b++){const A=(r+1)*(y-1)+(b-1),I=(r+1)*y+(b-1),x=(r+1)*y+b,C=(r+1)*(y-1)+b;v.push(A,I,C),v.push(I,x,C)}}function w(){for(let y=0;y<=t;y++)for(let b=0;b<=r;b++)c.x=y/t,c.y=b/r,h.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Mc(new lc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Gs extends tr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nu,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ot,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Sc extends tr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nu,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ot,this.combine=q0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class r1 extends tr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class s1 extends tr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class ad extends Et{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class cd extends ad{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const rl=new $e,Af=new z,wf=new z;class o1{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.mapType=hi,this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new au,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Af.setFromMatrixPosition(e.matrixWorld),t.position.copy(Af),wf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wf),t.updateMatrixWorld(),rl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(rl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class ld extends Gh{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class a1 extends o1{constructor(){super(new ld(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ud extends ad{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new a1}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class c1 extends et{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class l1 extends _n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function Rf(i,e,t,n){const r=u1(n);switch(t){case Lh:return i*e;case Z0:return i*e/r.components*r.byteLength;case Q0:return i*e/r.components*r.byteLength;case Nh:return i*e*2/r.components*r.byteLength;case eu:return i*e*2/r.components*r.byteLength;case Uh:return i*e*3/r.components*r.byteLength;case Ln:return i*e*4/r.components*r.byteLength;case tu:return i*e*4/r.components*r.byteLength;case Oa:case ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ba:case za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xl:case jl:return Math.max(i,16)*Math.max(e,8)/4;case Wl:case $l:return Math.max(i,8)*Math.max(e,8)/2;case ql:case Yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ql:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case e0:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case t0:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case n0:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case i0:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case r0:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case s0:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case o0:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case a0:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case c0:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case l0:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case u0:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case f0:case h0:case d0:return Math.ceil(i/4)*Math.ceil(e/4)*16;case p0:case m0:return Math.ceil(i/4)*Math.ceil(e/4)*8;case g0:case _0:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function u1(i){switch(i){case hi:case Rh:return{byteLength:1,components:1};case Ao:case Ph:case Go:return{byteLength:2,components:1};case J0:case K0:return{byteLength:2,components:4};case Ar:case Y0:case qn:return{byteLength:4,components:1};case Ih:case Dh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$0}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$0);function fd(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function f1(i){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let h;if(c instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=i.SHORT;else if(c instanceof Uint32Array)h=i.UNSIGNED_INT;else if(c instanceof Int32Array)h=i.INT;else if(c instanceof Int8Array)h=i.BYTE;else if(c instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){const u=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,u);else{f.sort((h,v)=>h.start-v.start);let d=0;for(let h=1;h<f.length;h++){const v=f[d],p=f[h];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++d,f[d]=p)}f.length=d+1;for(let h=0,v=f.length;h<v;h++){const p=f[h];i.bufferSubData(c,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var h1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,d1=`#ifdef USE_ALPHAHASH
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
#endif`,p1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,m1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,g1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,v1=`#ifdef USE_AOMAP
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
#endif`,x1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,y1=`#ifdef USE_BATCHING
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
#endif`,M1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,S1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,b1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,E1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,T1=`#ifdef USE_IRIDESCENCE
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
#endif`,C1=`#ifdef USE_BUMPMAP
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
#endif`,A1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,w1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,R1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,P1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,I1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,D1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,L1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,U1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,N1=`#define PI 3.141592653589793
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
} // validated`,F1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,O1=`vec3 transformedNormal = objectNormal;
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
#endif`,k1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,B1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,z1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,V1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,H1="gl_FragColor = linearToOutputTexel( gl_FragColor );",G1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,W1=`#ifdef USE_ENVMAP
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
#endif`,X1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$1=`#ifdef USE_ENVMAP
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
#endif`,j1=`#ifdef USE_ENVMAP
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
#endif`,J1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,K1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Z1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Q1=`#ifdef USE_GRADIENTMAP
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
}`,e_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i_=`uniform bool receiveShadow;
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
#endif`,r_=`#ifdef USE_ENVMAP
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
#endif`,s_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,a_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l_=`PhysicalMaterial material;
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
#endif`,u_=`struct PhysicalMaterial {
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
}`,f_=`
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
#endif`,h_=`#if defined( RE_IndirectDiffuse )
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
#endif`,d_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,m_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,__=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,x_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,M_=`#if defined( USE_POINTS_UV )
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
#endif`,S_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,b_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,E_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,C_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A_=`#ifdef USE_MORPHTARGETS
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
#endif`,w_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,P_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,I_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,U_=`#ifdef USE_NORMALMAP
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
#endif`,N_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,F_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,O_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,H_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,W_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,j_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J_=`float getShadowMask() {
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
}`,K_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Z_=`#ifdef USE_SKINNING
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
#endif`,Q_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ev=`#ifdef USE_SKINNING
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
#endif`,tv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,iv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sv=`#ifdef USE_TRANSMISSION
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
#endif`,ov=`#ifdef USE_TRANSMISSION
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
#endif`,av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const fv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hv=`uniform sampler2D t2D;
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
}`,dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_v=`#include <common>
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
}`,vv=`#if DEPTH_PACKING == 3200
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
}`,xv=`#define DISTANCE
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
}`,yv=`#define DISTANCE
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
}`,Mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bv=`uniform float scale;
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
}`,Ev=`uniform vec3 diffuse;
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
}`,Tv=`#include <common>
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
}`,Cv=`uniform vec3 diffuse;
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
}`,Av=`#define LAMBERT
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
}`,wv=`#define LAMBERT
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
}`,Rv=`#define MATCAP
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
}`,Pv=`#define MATCAP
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
}`,Iv=`#define NORMAL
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
}`,Dv=`#define NORMAL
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
}`,Lv=`#define PHONG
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
}`,Uv=`#define PHONG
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
}`,Nv=`#define STANDARD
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
}`,Fv=`#define STANDARD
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
}`,Ov=`#define TOON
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
}`,kv=`#define TOON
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
}`,Bv=`uniform float size;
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
}`,zv=`uniform vec3 diffuse;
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
}`,Vv=`#include <common>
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
}`,Hv=`uniform vec3 color;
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
}`,Gv=`uniform float rotation;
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
}`,Wv=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:h1,alphahash_pars_fragment:d1,alphamap_fragment:p1,alphamap_pars_fragment:m1,alphatest_fragment:g1,alphatest_pars_fragment:_1,aomap_fragment:v1,aomap_pars_fragment:x1,batching_pars_vertex:y1,batching_vertex:M1,begin_vertex:S1,beginnormal_vertex:b1,bsdfs:E1,iridescence_fragment:T1,bumpmap_pars_fragment:C1,clipping_planes_fragment:A1,clipping_planes_pars_fragment:w1,clipping_planes_pars_vertex:R1,clipping_planes_vertex:P1,color_fragment:I1,color_pars_fragment:D1,color_pars_vertex:L1,color_vertex:U1,common:N1,cube_uv_reflection_fragment:F1,defaultnormal_vertex:O1,displacementmap_pars_vertex:k1,displacementmap_vertex:B1,emissivemap_fragment:z1,emissivemap_pars_fragment:V1,colorspace_fragment:H1,colorspace_pars_fragment:G1,envmap_fragment:W1,envmap_common_pars_fragment:X1,envmap_pars_fragment:$1,envmap_pars_vertex:j1,envmap_physical_pars_fragment:r_,envmap_vertex:q1,fog_vertex:Y1,fog_pars_vertex:J1,fog_fragment:K1,fog_pars_fragment:Z1,gradientmap_pars_fragment:Q1,lightmap_pars_fragment:e_,lights_lambert_fragment:t_,lights_lambert_pars_fragment:n_,lights_pars_begin:i_,lights_toon_fragment:s_,lights_toon_pars_fragment:o_,lights_phong_fragment:a_,lights_phong_pars_fragment:c_,lights_physical_fragment:l_,lights_physical_pars_fragment:u_,lights_fragment_begin:f_,lights_fragment_maps:h_,lights_fragment_end:d_,logdepthbuf_fragment:p_,logdepthbuf_pars_fragment:m_,logdepthbuf_pars_vertex:g_,logdepthbuf_vertex:__,map_fragment:v_,map_pars_fragment:x_,map_particle_fragment:y_,map_particle_pars_fragment:M_,metalnessmap_fragment:S_,metalnessmap_pars_fragment:b_,morphinstance_vertex:E_,morphcolor_vertex:T_,morphnormal_vertex:C_,morphtarget_pars_vertex:A_,morphtarget_vertex:w_,normal_fragment_begin:R_,normal_fragment_maps:P_,normal_pars_fragment:I_,normal_pars_vertex:D_,normal_vertex:L_,normalmap_pars_fragment:U_,clearcoat_normal_fragment_begin:N_,clearcoat_normal_fragment_maps:F_,clearcoat_pars_fragment:O_,iridescence_pars_fragment:k_,opaque_fragment:B_,packing:z_,premultiplied_alpha_fragment:V_,project_vertex:H_,dithering_fragment:G_,dithering_pars_fragment:W_,roughnessmap_fragment:X_,roughnessmap_pars_fragment:$_,shadowmap_pars_fragment:j_,shadowmap_pars_vertex:q_,shadowmap_vertex:Y_,shadowmask_pars_fragment:J_,skinbase_vertex:K_,skinning_pars_vertex:Z_,skinning_vertex:Q_,skinnormal_vertex:ev,specularmap_fragment:tv,specularmap_pars_fragment:nv,tonemapping_fragment:iv,tonemapping_pars_fragment:rv,transmission_fragment:sv,transmission_pars_fragment:ov,uv_pars_fragment:av,uv_pars_vertex:cv,uv_vertex:lv,worldpos_vertex:uv,background_vert:fv,background_frag:hv,backgroundCube_vert:dv,backgroundCube_frag:pv,cube_vert:mv,cube_frag:gv,depth_vert:_v,depth_frag:vv,distanceRGBA_vert:xv,distanceRGBA_frag:yv,equirect_vert:Mv,equirect_frag:Sv,linedashed_vert:bv,linedashed_frag:Ev,meshbasic_vert:Tv,meshbasic_frag:Cv,meshlambert_vert:Av,meshlambert_frag:wv,meshmatcap_vert:Rv,meshmatcap_frag:Pv,meshnormal_vert:Iv,meshnormal_frag:Dv,meshphong_vert:Lv,meshphong_frag:Uv,meshphysical_vert:Nv,meshphysical_frag:Fv,meshtoon_vert:Ov,meshtoon_frag:kv,points_vert:Bv,points_frag:zv,shadow_vert:Vv,shadow_frag:Hv,sprite_vert:Gv,sprite_frag:Wv},be={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},li={basic:{uniforms:qt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:qt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ie(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:qt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:qt([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:qt([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Ie(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:qt([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:qt([be.points,be.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:qt([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:qt([be.common,be.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:qt([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:qt([be.sprite,be.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:qt([be.common,be.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:qt([be.lights,be.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};li.physical={uniforms:qt([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const Ea={r:0,b:0,g:0},lr=new Ot,Xv=new $e;function $v(i,e,t,n,r,s,o){const a=new Ie(0);let l=s===!0?0:1,c,u,f=null,d=0,h=null;function v(y){let b=y.isScene===!0?y.background:null;return b&&b.isTexture&&(b=(y.backgroundBlurriness>0?t:e).get(b)),b}function p(y){let b=!1;const A=v(y);A===null?m(a,l):A&&A.isColor&&(m(A,1),b=!0);const I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,b){const A=v(b);A&&(A.isCubeTexture||A.mapping===mc)?(u===void 0&&(u=new gt(new Nr(1,1,1),new Ht({name:"BackgroundCubeMaterial",uniforms:Us(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(I,x,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),lr.copy(b.backgroundRotation),lr.x*=-1,lr.y*=-1,lr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(lr.y*=-1,lr.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Xv.makeRotationFromEuler(lr)),u.material.toneMapped=nt.getTransfer(A.colorSpace)!==lt,(f!==A||d!==A.version||h!==i.toneMapping)&&(u.material.needsUpdate=!0,f=A,d=A.version,h=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new gt(new Zn(2,2),new Ht({name:"BackgroundMaterial",uniforms:Us(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=nt.getTransfer(A.colorSpace)!==lt,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(f!==A||d!==A.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,f=A,d=A.version,h=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,b){y.getRGB(Ea,Hh(i)),n.buffers.color.setClear(Ea.r,Ea.g,Ea.b,b,o)}function w(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,b=1){a.set(y),l=b,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(a,l)},render:p,addToRenderList:g,dispose:w}}function jv(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null);let s=r,o=!1;function a(S,R,_,E,P){let U=!1;const T=f(E,_,R);s!==T&&(s=T,c(s.object)),U=h(S,E,_,P),U&&v(S,E,_,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,b(S,R,_,E),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function f(S,R,_){const E=_.wireframe===!0;let P=n[S.id];P===void 0&&(P={},n[S.id]=P);let U=P[R.id];U===void 0&&(U={},P[R.id]=U);let T=U[E];return T===void 0&&(T=d(l()),U[E]=T),T}function d(S){const R=[],_=[],E=[];for(let P=0;P<t;P++)R[P]=0,_[P]=0,E[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:_,attributeDivisors:E,object:S,attributes:{},index:null}}function h(S,R,_,E){const P=s.attributes,U=R.attributes;let T=0;const D=_.getAttributes();for(const N in D)if(D[N].location>=0){const W=P[N];let G=U[N];if(G===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&(G=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&(G=S.instanceColor)),W===void 0||W.attribute!==G||G&&W.data!==G.data)return!0;T++}return s.attributesNum!==T||s.index!==E}function v(S,R,_,E){const P={},U=R.attributes;let T=0;const D=_.getAttributes();for(const N in D)if(D[N].location>=0){let W=U[N];W===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&(W=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&(W=S.instanceColor));const G={};G.attribute=W,W&&W.data&&(G.data=W.data),P[N]=G,T++}s.attributes=P,s.attributesNum=T,s.index=E}function p(){const S=s.newAttributes;for(let R=0,_=S.length;R<_;R++)S[R]=0}function g(S){m(S,0)}function m(S,R){const _=s.newAttributes,E=s.enabledAttributes,P=s.attributeDivisors;_[S]=1,E[S]===0&&(i.enableVertexAttribArray(S),E[S]=1),P[S]!==R&&(i.vertexAttribDivisor(S,R),P[S]=R)}function w(){const S=s.newAttributes,R=s.enabledAttributes;for(let _=0,E=R.length;_<E;_++)R[_]!==S[_]&&(i.disableVertexAttribArray(_),R[_]=0)}function y(S,R,_,E,P,U,T){T===!0?i.vertexAttribIPointer(S,R,_,P,U):i.vertexAttribPointer(S,R,_,E,P,U)}function b(S,R,_,E){p();const P=E.attributes,U=_.getAttributes(),T=R.defaultAttributeValues;for(const D in U){const N=U[D];if(N.location>=0){let k=P[D];if(k===void 0&&(D==="instanceMatrix"&&S.instanceMatrix&&(k=S.instanceMatrix),D==="instanceColor"&&S.instanceColor&&(k=S.instanceColor)),k!==void 0){const W=k.normalized,G=k.itemSize,K=e.get(k);if(K===void 0)continue;const V=K.buffer,Y=K.type,te=K.bytesPerElement,$=Y===i.INT||Y===i.UNSIGNED_INT||k.gpuType===Y0;if(k.isInterleavedBufferAttribute){const H=k.data,Z=H.stride,pe=k.offset;if(H.isInstancedInterleavedBuffer){for(let xe=0;xe<N.locationSize;xe++)m(N.location+xe,H.meshPerAttribute);S.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let xe=0;xe<N.locationSize;xe++)g(N.location+xe);i.bindBuffer(i.ARRAY_BUFFER,V);for(let xe=0;xe<N.locationSize;xe++)y(N.location+xe,G/N.locationSize,Y,W,Z*te,(pe+G/N.locationSize*xe)*te,$)}else{if(k.isInstancedBufferAttribute){for(let H=0;H<N.locationSize;H++)m(N.location+H,k.meshPerAttribute);S.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let H=0;H<N.locationSize;H++)g(N.location+H);i.bindBuffer(i.ARRAY_BUFFER,V);for(let H=0;H<N.locationSize;H++)y(N.location+H,G/N.locationSize,Y,W,G*te,G/N.locationSize*H*te,$)}}else if(T!==void 0){const W=T[D];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(N.location,W);break;case 3:i.vertexAttrib3fv(N.location,W);break;case 4:i.vertexAttrib4fv(N.location,W);break;default:i.vertexAttrib1fv(N.location,W)}}}}w()}function A(){C();for(const S in n){const R=n[S];for(const _ in R){const E=R[_];for(const P in E)u(E[P].object),delete E[P];delete R[_]}delete n[S]}}function I(S){if(n[S.id]===void 0)return;const R=n[S.id];for(const _ in R){const E=R[_];for(const P in E)u(E[P].object),delete E[P];delete R[_]}delete n[S.id]}function x(S){for(const R in n){const _=n[R];if(_[S.id]===void 0)continue;const E=_[S.id];for(const P in E)u(E[P].object),delete E[P];delete _[S.id]}}function C(){M(),o=!0,s!==r&&(s=r,c(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:I,releaseStatesOfProgram:x,initAttributes:p,enableAttribute:g,disableUnusedAttributes:w}}function qv(i,e,t){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),t.update(u,n,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let h=0;for(let v=0;v<f;v++)h+=u[v];t.update(h,n,1)}function l(c,u,f,d){if(f===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let v=0;v<c.length;v++)o(c[v],u[v],d[v]);else{h.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,f);let v=0;for(let p=0;p<f;p++)v+=u[p]*d[p];t.update(v,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Yv(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(x){return!(x!==Ln&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){const C=x===Go&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==hi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&x!==qn&&!C)}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=v>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:v,maxTextureSize:p,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:w,maxVaryings:y,maxFragmentUniforms:b,vertexTextures:A,maxSamples:I}}function Jv(i){const e=this;let t=null,n=0,r=!1,s=!1;const o=new _r,a=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const h=f.length!==0||d||n!==0||r;return r=d,n=f.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,h){const v=f.clippingPlanes,p=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!r||v===null||v.length===0||s&&!g)s?u(null):c();else{const w=s?0:n,y=w*4;let b=m.clippingState||null;l.value=b,b=u(v,d,y,h);for(let A=0;A!==y;++A)b[A]=t[A];m.clippingState=b,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,d,h,v){const p=f!==null?f.length:0;let g=null;if(p!==0){if(g=l.value,v!==!0||g===null){const m=h+p*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,b=h;y!==p;++y,b+=4)o.copy(f[y]).applyMatrix4(w,a),o.normal.toArray(g,b),g[b+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=p,e.numIntersection=0,g}}function Kv(i){let e=new WeakMap;function t(o,a){return a===zl?o.mapping=Is:a===Vl&&(o.mapping=Ds),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===zl||a===Vl)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new _g(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const ys=4,Pf=[.125,.215,.35,.446,.526,.582],yr=20,sl=new ld,If=new Ie;let ol=null,al=0,cl=0,ll=!1;const vr=(1+Math.sqrt(5))/2,ss=1/vr,Df=[new z(-vr,ss,0),new z(vr,ss,0),new z(-ss,0,vr),new z(ss,0,vr),new z(0,vr,-ss),new z(0,vr,ss),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],Zv=new z;class Lf{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){const{size:o=256,position:a=Zv}=s;ol=this._renderer.getRenderTarget(),al=this._renderer.getActiveCubeFace(),cl=this._renderer.getActiveMipmapLevel(),ll=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ff(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ol,al,cl),this._renderer.xr.enabled=ll,e.scissorTest=!1,Ta(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Is||e.mapping===Ds?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ol=this._renderer.getRenderTarget(),al=this._renderer.getActiveCubeFace(),cl=this._renderer.getActiveMipmapLevel(),ll=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:jn,minFilter:jn,generateMipmaps:!1,type:Go,format:Ln,colorSpace:Ls,depthBuffer:!1},r=Uf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uf(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qv(s)),this._blurMaterial=ex(s,e,t)}return r}_compileMaterial(e){const t=new gt(this._lodPlanes[0],e);this._renderer.compile(t,sl)}_sceneToCubeUV(e,t,n,r,s){const l=new _n(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,h=f.toneMapping;f.getClearColor(If),f.toneMapping=ji,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));const p=new Ur({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1}),g=new gt(new Nr,p);let m=!1;const w=e.background;w?w.isColor&&(p.color.copy(w),e.background=null,m=!0):(p.color.copy(If),m=!0);for(let y=0;y<6;y++){const b=y%3;b===0?(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[y],s.y,s.z)):b===1?(l.up.set(0,0,c[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[y],s.z)):(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[y]));const A=this._cubeSize;Ta(r,b*A,y>2?A:0,A,A),f.setRenderTarget(r),m&&f.render(g,l),f.render(e,l)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=h,f.autoClear=d,e.background=w}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===Is||e.mapping===Ds;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ff()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nf());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new gt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;Ta(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,sl)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Df[(r-s-1)%Df.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new gt(this._lodPlanes[r],c),d=c.uniforms,h=this._sizeLods[n]-1,v=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*yr-1),p=s/v,g=isFinite(s)?1+Math.floor(u*p):yr;g>yr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${yr}`);const m=[];let w=0;for(let x=0;x<yr;++x){const C=x/p,M=Math.exp(-C*C/2);m.push(M),x===0?w+=M:x<g&&(w+=2*M)}for(let x=0;x<m.length;x++)m[x]=m[x]/w;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=v,d.mipInt.value=y-n;const b=this._sizeLods[r],A=3*b*(r>y-ys?r-y+ys:0),I=4*(this._cubeSize-b);Ta(t,A,I,3*b,2*b),l.setRenderTarget(t),l.render(f,sl)}}function Qv(i){const e=[],t=[],n=[];let r=i;const s=i-ys+1+Pf.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let l=1/a;o>i-ys?l=Pf[o-i+ys-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,v=6,p=3,g=2,m=1,w=new Float32Array(p*v*h),y=new Float32Array(g*v*h),b=new Float32Array(m*v*h);for(let I=0;I<h;I++){const x=I%3*2/3-1,C=I>2?0:-1,M=[x,C,0,x+2/3,C,0,x+2/3,C+1,0,x,C,0,x+2/3,C+1,0,x,C+1,0];w.set(M,p*v*I),y.set(d,g*v*I);const S=[I,I,I,I,I,I];b.set(S,m*v*I)}const A=new et;A.setAttribute("position",new Kt(w,p)),A.setAttribute("uv",new Kt(y,g)),A.setAttribute("faceIndex",new Kt(b,m)),e.push(A),r>ys&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Uf(i,e,t){const n=new wr(i,e,t);return n.texture.mapping=mc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ta(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function ex(i,e,t){const n=new Float32Array(yr),r=new z(0,1,0);return new Ht({name:"SphericalGaussianBlur",defines:{n:yr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:mu(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Nf(){return new Ht({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mu(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Ff(){return new Ht({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$i,depthTest:!1,depthWrite:!1})}function mu(){return`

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
	`}function tx(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===zl||l===Vl,u=l===Is||l===Ds;if(c||u){let f=e.get(a);const d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Lf(i)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const h=a.image;return c&&h&&h.height>0||u&&h&&r(h)?(t===null&&(t=new Lf(i)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function nx(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Do("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function ix(i,e,t,n){const r={},s=new WeakMap;function o(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const v in d.attributes)e.remove(d.attributes[v]);d.removeEventListener("dispose",o),delete r[d.id];const h=s.get(d);h&&(e.remove(h),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function l(f){const d=f.attributes;for(const h in d)e.update(d[h],i.ARRAY_BUFFER)}function c(f){const d=[],h=f.index,v=f.attributes.position;let p=0;if(h!==null){const w=h.array;p=h.version;for(let y=0,b=w.length;y<b;y+=3){const A=w[y+0],I=w[y+1],x=w[y+2];d.push(A,I,I,x,x,A)}}else if(v!==void 0){const w=v.array;p=v.version;for(let y=0,b=w.length/3-1;y<b;y+=3){const A=y+0,I=y+1,x=y+2;d.push(A,I,I,x,x,A)}}else return;const g=new(Oh(d)?Vh:zs)(d,1);g.version=p;const m=s.get(f);m&&e.remove(m),s.set(f,g)}function u(f){const d=s.get(f);if(d){const h=f.index;h!==null&&d.version<h.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function rx(i,e,t){let n;function r(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,h){i.drawElements(n,h,s,d*o),t.update(h,n,1)}function c(d,h,v){v!==0&&(i.drawElementsInstanced(n,h,s,d*o,v),t.update(h,n,v))}function u(d,h,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,d,0,v);let g=0;for(let m=0;m<v;m++)g+=h[m];t.update(g,n,1)}function f(d,h,v,p){if(v===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/o,h[m],p[m]);else{g.multiDrawElementsInstancedWEBGL(n,h,0,s,d,0,p,0,v);let m=0;for(let w=0;w<v;w++)m+=h[w]*p[w];t.update(m,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function sx(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function ox(i,e,t){const n=new WeakMap,r=new mt;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==f){let S=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var h=S;d!==void 0&&d.texture.dispose();const v=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],w=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let b=0;v===!0&&(b=1),p===!0&&(b=2),g===!0&&(b=3);let A=a.attributes.position.count*b,I=1;A>e.maxTextureSize&&(I=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const x=new Float32Array(A*I*4*f),C=new kh(x,A,I,f);C.type=qn,C.needsUpdate=!0;const M=b*4;for(let R=0;R<f;R++){const _=m[R],E=w[R],P=y[R],U=A*I*4*R;for(let T=0;T<_.count;T++){const D=T*M;v===!0&&(r.fromBufferAttribute(_,T),x[U+D+0]=r.x,x[U+D+1]=r.y,x[U+D+2]=r.z,x[U+D+3]=0),p===!0&&(r.fromBufferAttribute(E,T),x[U+D+4]=r.x,x[U+D+5]=r.y,x[U+D+6]=r.z,x[U+D+7]=0),g===!0&&(r.fromBufferAttribute(P,T),x[U+D+8]=r.x,x[U+D+9]=r.y,x[U+D+10]=r.z,x[U+D+11]=P.itemSize===4?r.w:1)}}d={count:f,texture:C,size:new _e(A,I)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let v=0;for(let g=0;g<c.length;g++)v+=c[g];const p=a.morphTargetsRelative?1:1-v;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function ax(i,e,t,n){let r=new WeakMap;function s(l){const c=n.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}const hd=new Vt,Of=new Jh(1,1),dd=new kh,pd=new eg,md=new Wh,kf=[],Bf=[],zf=new Float32Array(16),Vf=new Float32Array(9),Hf=new Float32Array(4);function Ws(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=kf[r];if(s===void 0&&(s=new Float32Array(r),kf[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function It(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Dt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function bc(i,e){let t=Bf[e];t===void 0&&(t=new Int32Array(e),Bf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function cx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function lx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2fv(this.addr,e),Dt(t,e)}}function ux(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;i.uniform3fv(this.addr,e),Dt(t,e)}}function fx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4fv(this.addr,e),Dt(t,e)}}function hx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(It(t,n))return;Hf.set(n),i.uniformMatrix2fv(this.addr,!1,Hf),Dt(t,n)}}function dx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(It(t,n))return;Vf.set(n),i.uniformMatrix3fv(this.addr,!1,Vf),Dt(t,n)}}function px(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(It(t,n))return;zf.set(n),i.uniformMatrix4fv(this.addr,!1,zf),Dt(t,n)}}function mx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function gx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2iv(this.addr,e),Dt(t,e)}}function _x(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;i.uniform3iv(this.addr,e),Dt(t,e)}}function vx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4iv(this.addr,e),Dt(t,e)}}function xx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function yx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2uiv(this.addr,e),Dt(t,e)}}function Mx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;i.uniform3uiv(this.addr,e),Dt(t,e)}}function Sx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4uiv(this.addr,e),Dt(t,e)}}function bx(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Of.compareFunction=Fh,s=Of):s=hd,t.setTexture2D(e||s,r)}function Ex(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||pd,r)}function Tx(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||md,r)}function Cx(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||dd,r)}function Ax(i){switch(i){case 5126:return cx;case 35664:return lx;case 35665:return ux;case 35666:return fx;case 35674:return hx;case 35675:return dx;case 35676:return px;case 5124:case 35670:return mx;case 35667:case 35671:return gx;case 35668:case 35672:return _x;case 35669:case 35673:return vx;case 5125:return xx;case 36294:return yx;case 36295:return Mx;case 36296:return Sx;case 35678:case 36198:case 36298:case 36306:case 35682:return bx;case 35679:case 36299:case 36307:return Ex;case 35680:case 36300:case 36308:case 36293:return Tx;case 36289:case 36303:case 36311:case 36292:return Cx}}function wx(i,e){i.uniform1fv(this.addr,e)}function Rx(i,e){const t=Ws(e,this.size,2);i.uniform2fv(this.addr,t)}function Px(i,e){const t=Ws(e,this.size,3);i.uniform3fv(this.addr,t)}function Ix(i,e){const t=Ws(e,this.size,4);i.uniform4fv(this.addr,t)}function Dx(i,e){const t=Ws(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Lx(i,e){const t=Ws(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ux(i,e){const t=Ws(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Nx(i,e){i.uniform1iv(this.addr,e)}function Fx(i,e){i.uniform2iv(this.addr,e)}function Ox(i,e){i.uniform3iv(this.addr,e)}function kx(i,e){i.uniform4iv(this.addr,e)}function Bx(i,e){i.uniform1uiv(this.addr,e)}function zx(i,e){i.uniform2uiv(this.addr,e)}function Vx(i,e){i.uniform3uiv(this.addr,e)}function Hx(i,e){i.uniform4uiv(this.addr,e)}function Gx(i,e,t){const n=this.cache,r=e.length,s=bc(t,r);It(n,s)||(i.uniform1iv(this.addr,s),Dt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||hd,s[o])}function Wx(i,e,t){const n=this.cache,r=e.length,s=bc(t,r);It(n,s)||(i.uniform1iv(this.addr,s),Dt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||pd,s[o])}function Xx(i,e,t){const n=this.cache,r=e.length,s=bc(t,r);It(n,s)||(i.uniform1iv(this.addr,s),Dt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||md,s[o])}function $x(i,e,t){const n=this.cache,r=e.length,s=bc(t,r);It(n,s)||(i.uniform1iv(this.addr,s),Dt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||dd,s[o])}function jx(i){switch(i){case 5126:return wx;case 35664:return Rx;case 35665:return Px;case 35666:return Ix;case 35674:return Dx;case 35675:return Lx;case 35676:return Ux;case 5124:case 35670:return Nx;case 35667:case 35671:return Fx;case 35668:case 35672:return Ox;case 35669:case 35673:return kx;case 5125:return Bx;case 36294:return zx;case 36295:return Vx;case 36296:return Hx;case 35678:case 36198:case 36298:case 36306:case 35682:return Gx;case 35679:case 36299:case 36307:return Wx;case 35680:case 36300:case 36308:case 36293:return Xx;case 36289:case 36303:case 36311:case 36292:return $x}}class qx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ax(t.type)}}class Yx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jx(t.type)}}class Jx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],n)}}}const ul=/(\w+)(\])?(\[|\.)?/g;function Gf(i,e){i.seq.push(e),i.map[e.id]=e}function Kx(i,e,t){const n=i.name,r=n.length;for(ul.lastIndex=0;;){const s=ul.exec(n),o=ul.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Gf(t,c===void 0?new qx(a,i,e):new Yx(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Jx(a),Gf(t,f)),t=f}}}class Va{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Kx(s,o,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&n.push(o)}return n}}function Wf(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Zx=37297;let Qx=0;function ey(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Xf=new Je;function ty(i){nt._getMatrix(Xf,nt.workingColorSpace,i);const e=`mat3( ${Xf.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case rc:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function $f(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+ey(i.getShaderSource(e),a)}else return s}function ny(i,e){const t=ty(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function iy(i,e){let t;switch(e){case hm:t="Linear";break;case dm:t="Reinhard";break;case pm:t="Cineon";break;case mm:t="ACESFilmic";break;case _m:t="AgX";break;case vm:t="Neutral";break;case gm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ca=new z;function ry(){nt.getLuminanceCoefficients(Ca);const i=Ca.x.toFixed(4),e=Ca.y.toFixed(4),t=Ca.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_o).join(`
`)}function oy(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ay(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function _o(i){return i!==""}function jf(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function qf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const cy=/^[ \t]*#include +<([\w\d./]+)>/gm;function M0(i){return i.replace(cy,uy)}const ly=new Map;function uy(i,e){let t=Ke[e];if(t===void 0){const n=ly.get(e);if(n!==void 0)t=Ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return M0(t)}const fy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yf(i){return i.replace(fy,hy)}function hy(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Jf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function dy(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===j0?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Xp?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ei&&(e="SHADOWMAP_TYPE_VSM"),e}function py(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Is:case Ds:e="ENVMAP_TYPE_CUBE";break;case mc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function my(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ds&&(e="ENVMAP_MODE_REFRACTION"),e}function gy(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case q0:e="ENVMAP_BLENDING_MULTIPLY";break;case um:e="ENVMAP_BLENDING_MIX";break;case fm:e="ENVMAP_BLENDING_ADD";break}return e}function _y(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function vy(i,e,t,n){const r=i.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=dy(t),c=py(t),u=my(t),f=gy(t),d=_y(t),h=sy(t),v=oy(s),p=r.createProgram();let g,m,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(_o).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(_o).join(`
`),m.length>0&&(m+=`
`)):(g=[Jf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_o).join(`
`),m=[Jf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ji?"#define TONE_MAPPING":"",t.toneMapping!==ji?Ke.tonemapping_pars_fragment:"",t.toneMapping!==ji?iy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,ny("linearToOutputTexel",t.outputColorSpace),ry(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_o).join(`
`)),o=M0(o),o=jf(o,t),o=qf(o,t),a=M0(a),a=jf(a,t),a=qf(a,t),o=Yf(o),a=Yf(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Gu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=w+g+o,b=w+m+a,A=Wf(r,r.VERTEX_SHADER,y),I=Wf(r,r.FRAGMENT_SHADER,b);r.attachShader(p,A),r.attachShader(p,I),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function x(R){if(i.debug.checkShaderErrors){const _=r.getProgramInfoLog(p)||"",E=r.getShaderInfoLog(A)||"",P=r.getShaderInfoLog(I)||"",U=_.trim(),T=E.trim(),D=P.trim();let N=!0,k=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,p,A,I);else{const W=$f(r,A,"vertex"),G=$f(r,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+W+`
`+G)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(T===""||D==="")&&(k=!1);k&&(R.diagnostics={runnable:N,programLog:U,vertexShader:{log:T,prefix:g},fragmentShader:{log:D,prefix:m}})}r.deleteShader(A),r.deleteShader(I),C=new Va(r,p),M=ay(r,p)}let C;this.getUniforms=function(){return C===void 0&&x(this),C};let M;this.getAttributes=function(){return M===void 0&&x(this),M};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(p,Zx)),S},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Qx++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=A,this.fragmentShader=I,this}let xy=0;class yy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new My(e),t.set(e,n)),n}}class My{constructor(e){this.id=xy++,this.code=e,this.usedTimes=0}}function Sy(i,e,t,n,r,s,o){const a=new Bh,l=new yy,c=new Set,u=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures;let h=r.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,S,R,_,E){const P=_.fog,U=E.geometry,T=M.isMeshStandardMaterial?_.environment:null,D=(M.isMeshStandardMaterial?t:e).get(M.envMap||T),N=D&&D.mapping===mc?D.image.height:null,k=v[M.type];M.precision!==null&&(h=r.getMaxPrecision(M.precision),h!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",h,"instead."));const W=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,G=W!==void 0?W.length:0;let K=0;U.morphAttributes.position!==void 0&&(K=1),U.morphAttributes.normal!==void 0&&(K=2),U.morphAttributes.color!==void 0&&(K=3);let V,Y,te,$;if(k){const rt=li[k];V=rt.vertexShader,Y=rt.fragmentShader}else V=M.vertexShader,Y=M.fragmentShader,l.update(M),te=l.getVertexShaderID(M),$=l.getFragmentShaderID(M);const H=i.getRenderTarget(),Z=i.state.buffers.depth.getReversed(),pe=E.isInstancedMesh===!0,xe=E.isBatchedMesh===!0,De=!!M.map,We=!!M.matcap,B=!!D,ce=!!M.aoMap,ae=!!M.lightMap,re=!!M.bumpMap,se=!!M.normalMap,ye=!!M.displacementMap,fe=!!M.emissiveMap,Me=!!M.metalnessMap,je=!!M.roughnessMap,Xe=M.anisotropy>0,O=M.clearcoat>0,L=M.dispersion>0,J=M.iridescence>0,ne=M.sheen>0,ue=M.transmission>0,ie=Xe&&!!M.anisotropyMap,Oe=O&&!!M.clearcoatMap,ve=O&&!!M.clearcoatNormalMap,Ue=O&&!!M.clearcoatRoughnessMap,Ne=J&&!!M.iridescenceMap,he=J&&!!M.iridescenceThicknessMap,Ce=ne&&!!M.sheenColorMap,He=ne&&!!M.sheenRoughnessMap,ke=!!M.specularMap,Ee=!!M.specularColorMap,Ye=!!M.specularIntensityMap,X=ue&&!!M.transmissionMap,ge=ue&&!!M.thicknessMap,Se=!!M.gradientMap,Re=!!M.alphaMap,de=M.alphaTest>0,le=!!M.alphaHash,Fe=!!M.extensions;let qe=ji;M.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(qe=i.toneMapping);const ft={shaderID:k,shaderType:M.type,shaderName:M.name,vertexShader:V,fragmentShader:Y,defines:M.defines,customVertexShaderID:te,customFragmentShaderID:$,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:h,batching:xe,batchingColor:xe&&E._colorsTexture!==null,instancing:pe,instancingColor:pe&&E.instanceColor!==null,instancingMorph:pe&&E.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:H===null?i.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Ls,alphaToCoverage:!!M.alphaToCoverage,map:De,matcap:We,envMap:B,envMapMode:B&&D.mapping,envMapCubeUVHeight:N,aoMap:ce,lightMap:ae,bumpMap:re,normalMap:se,displacementMap:d&&ye,emissiveMap:fe,normalMapObjectSpace:se&&M.normalMapType===bm,normalMapTangentSpace:se&&M.normalMapType===nu,metalnessMap:Me,roughnessMap:je,anisotropy:Xe,anisotropyMap:ie,clearcoat:O,clearcoatMap:Oe,clearcoatNormalMap:ve,clearcoatRoughnessMap:Ue,dispersion:L,iridescence:J,iridescenceMap:Ne,iridescenceThicknessMap:he,sheen:ne,sheenColorMap:Ce,sheenRoughnessMap:He,specularMap:ke,specularColorMap:Ee,specularIntensityMap:Ye,transmission:ue,transmissionMap:X,thicknessMap:ge,gradientMap:Se,opaque:M.transparent===!1&&M.blending===Es&&M.alphaToCoverage===!1,alphaMap:Re,alphaTest:de,alphaHash:le,combine:M.combine,mapUv:De&&p(M.map.channel),aoMapUv:ce&&p(M.aoMap.channel),lightMapUv:ae&&p(M.lightMap.channel),bumpMapUv:re&&p(M.bumpMap.channel),normalMapUv:se&&p(M.normalMap.channel),displacementMapUv:ye&&p(M.displacementMap.channel),emissiveMapUv:fe&&p(M.emissiveMap.channel),metalnessMapUv:Me&&p(M.metalnessMap.channel),roughnessMapUv:je&&p(M.roughnessMap.channel),anisotropyMapUv:ie&&p(M.anisotropyMap.channel),clearcoatMapUv:Oe&&p(M.clearcoatMap.channel),clearcoatNormalMapUv:ve&&p(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ue&&p(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&p(M.iridescenceMap.channel),iridescenceThicknessMapUv:he&&p(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&p(M.sheenColorMap.channel),sheenRoughnessMapUv:He&&p(M.sheenRoughnessMap.channel),specularMapUv:ke&&p(M.specularMap.channel),specularColorMapUv:Ee&&p(M.specularColorMap.channel),specularIntensityMapUv:Ye&&p(M.specularIntensityMap.channel),transmissionMapUv:X&&p(M.transmissionMap.channel),thicknessMapUv:ge&&p(M.thicknessMap.channel),alphaMapUv:Re&&p(M.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(se||Xe),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!U.attributes.uv&&(De||Re),fog:!!P,useFog:M.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Z,skinning:E.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:K,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:qe,decodeVideoTexture:De&&M.map.isVideoTexture===!0&&nt.getTransfer(M.map.colorSpace)===lt,decodeVideoTextureEmissive:fe&&M.emissiveMap.isVideoTexture===!0&&nt.getTransfer(M.emissiveMap.colorSpace)===lt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===an,flipSided:M.side===Jt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Fe&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&M.extensions.multiDraw===!0||xe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft}function m(M){const S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(const R in M.defines)S.push(R),S.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(w(S,M),y(S,M),S.push(i.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function w(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function y(M,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function b(M){const S=v[M.type];let R;if(S){const _=li[S];R=dg.clone(_.uniforms)}else R=M.uniforms;return R}function A(M,S){let R;for(let _=0,E=u.length;_<E;_++){const P=u[_];if(P.cacheKey===S){R=P,++R.usedTimes;break}}return R===void 0&&(R=new vy(i,S,M,s),u.push(R)),R}function I(M){if(--M.usedTimes===0){const S=u.indexOf(M);u[S]=u[u.length-1],u.pop(),M.destroy()}}function x(M){l.remove(M)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:b,acquireProgram:A,releaseProgram:I,releaseShaderCache:x,programs:u,dispose:C}}function by(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Ey(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Kf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Zf(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(f,d,h,v,p,g){let m=i[e];return m===void 0?(m={id:f.id,object:f,geometry:d,material:h,groupOrder:v,renderOrder:f.renderOrder,z:p,group:g},i[e]=m):(m.id=f.id,m.object=f,m.geometry=d,m.material=h,m.groupOrder=v,m.renderOrder=f.renderOrder,m.z=p,m.group=g),e++,m}function a(f,d,h,v,p,g){const m=o(f,d,h,v,p,g);h.transmission>0?n.push(m):h.transparent===!0?r.push(m):t.push(m)}function l(f,d,h,v,p,g){const m=o(f,d,h,v,p,g);h.transmission>0?n.unshift(m):h.transparent===!0?r.unshift(m):t.unshift(m)}function c(f,d){t.length>1&&t.sort(f||Ey),n.length>1&&n.sort(d||Kf),r.length>1&&r.sort(d||Kf)}function u(){for(let f=e,d=i.length;f<d;f++){const h=i[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function Ty(){let i=new WeakMap;function e(n,r){const s=i.get(n);let o;return s===void 0?(o=new Zf,i.set(n,[o])):r>=s.length?(o=new Zf,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Cy(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new Ie};break;case"SpotLight":t={position:new z,direction:new z,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function Ay(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let wy=0;function Ry(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Py(i){const e=new Cy,t=Ay(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);const r=new z,s=new $e,o=new $e;function a(c){let u=0,f=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let h=0,v=0,p=0,g=0,m=0,w=0,y=0,b=0,A=0,I=0,x=0;c.sort(Ry);for(let M=0,S=c.length;M<S;M++){const R=c[M],_=R.color,E=R.intensity,P=R.distance,U=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=_.r*E,f+=_.g*E,d+=_.b*E;else if(R.isLightProbe){for(let T=0;T<9;T++)n.probe[T].addScaledVector(R.sh.coefficients[T],E);x++}else if(R.isDirectionalLight){const T=e.get(R);if(T.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const D=R.shadow,N=t.get(R);N.shadowIntensity=D.intensity,N.shadowBias=D.bias,N.shadowNormalBias=D.normalBias,N.shadowRadius=D.radius,N.shadowMapSize=D.mapSize,n.directionalShadow[h]=N,n.directionalShadowMap[h]=U,n.directionalShadowMatrix[h]=R.shadow.matrix,w++}n.directional[h]=T,h++}else if(R.isSpotLight){const T=e.get(R);T.position.setFromMatrixPosition(R.matrixWorld),T.color.copy(_).multiplyScalar(E),T.distance=P,T.coneCos=Math.cos(R.angle),T.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),T.decay=R.decay,n.spot[p]=T;const D=R.shadow;if(R.map&&(n.spotLightMap[A]=R.map,A++,D.updateMatrices(R),R.castShadow&&I++),n.spotLightMatrix[p]=D.matrix,R.castShadow){const N=t.get(R);N.shadowIntensity=D.intensity,N.shadowBias=D.bias,N.shadowNormalBias=D.normalBias,N.shadowRadius=D.radius,N.shadowMapSize=D.mapSize,n.spotShadow[p]=N,n.spotShadowMap[p]=U,b++}p++}else if(R.isRectAreaLight){const T=e.get(R);T.color.copy(_).multiplyScalar(E),T.halfWidth.set(R.width*.5,0,0),T.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=T,g++}else if(R.isPointLight){const T=e.get(R);if(T.color.copy(R.color).multiplyScalar(R.intensity),T.distance=R.distance,T.decay=R.decay,R.castShadow){const D=R.shadow,N=t.get(R);N.shadowIntensity=D.intensity,N.shadowBias=D.bias,N.shadowNormalBias=D.normalBias,N.shadowRadius=D.radius,N.shadowMapSize=D.mapSize,N.shadowCameraNear=D.camera.near,N.shadowCameraFar=D.camera.far,n.pointShadow[v]=N,n.pointShadowMap[v]=U,n.pointShadowMatrix[v]=R.shadow.matrix,y++}n.point[v]=T,v++}else if(R.isHemisphereLight){const T=e.get(R);T.skyColor.copy(R.color).multiplyScalar(E),T.groundColor.copy(R.groundColor).multiplyScalar(E),n.hemi[m]=T,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;const C=n.hash;(C.directionalLength!==h||C.pointLength!==v||C.spotLength!==p||C.rectAreaLength!==g||C.hemiLength!==m||C.numDirectionalShadows!==w||C.numPointShadows!==y||C.numSpotShadows!==b||C.numSpotMaps!==A||C.numLightProbes!==x)&&(n.directional.length=h,n.spot.length=p,n.rectArea.length=g,n.point.length=v,n.hemi.length=m,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=b+A-I,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=x,C.directionalLength=h,C.pointLength=v,C.spotLength=p,C.rectAreaLength=g,C.hemiLength=m,C.numDirectionalShadows=w,C.numPointShadows=y,C.numSpotShadows=b,C.numSpotMaps=A,C.numLightProbes=x,n.version=wy++)}function l(c,u){let f=0,d=0,h=0,v=0,p=0;const g=u.matrixWorldInverse;for(let m=0,w=c.length;m<w;m++){const y=c[m];if(y.isDirectionalLight){const b=n.directional[f];b.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(g),f++}else if(y.isSpotLight){const b=n.spot[h];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(g),h++}else if(y.isRectAreaLight){const b=n.rectArea[v];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),o.identity(),s.copy(y.matrixWorld),s.premultiply(g),o.extractRotation(s),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){const b=n.point[d];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){const b=n.hemi[p];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:n}}function Qf(i){const e=new Py(i),t=[],n=[];function r(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Iy(i){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Qf(i),e.set(r,[a])):s>=o.length?(a=new Qf(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Dy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ly=`uniform sampler2D shadow_pass;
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
}`;function Uy(i,e,t){let n=new au;const r=new _e,s=new _e,o=new mt,a=new r1({depthPacking:Sm}),l=new s1,c={},u=t.maxTextureSize,f={[Ki]:Jt,[Jt]:Ki,[an]:an},d=new Ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:Dy,fragmentShader:Ly}),h=d.clone();h.defines.HORIZONTAL_PASS=1;const v=new et;v.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const p=new gt(v,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=j0;let m=this.type;this.render=function(I,x,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||I.length===0)return;const M=i.getRenderTarget(),S=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),_=i.state;_.setBlending($i),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);const E=m!==Ei&&this.type===Ei,P=m===Ei&&this.type!==Ei;for(let U=0,T=I.length;U<T;U++){const D=I[U],N=D.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",D,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);const k=N.getFrameExtents();if(r.multiply(k),s.copy(N.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/k.x),r.x=s.x*k.x,N.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/k.y),r.y=s.y*k.y,N.mapSize.y=s.y)),N.map===null||E===!0||P===!0){const G=this.type!==Ei?{minFilter:xn,magFilter:xn}:{};N.map!==null&&N.map.dispose(),N.map=new wr(r.x,r.y,G),N.map.texture.name=D.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();const W=N.getViewportCount();for(let G=0;G<W;G++){const K=N.getViewport(G);o.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),_.viewport(o),N.updateMatrices(D,G),n=N.getFrustum(),b(x,C,N.camera,D,this.type)}N.isPointLightShadow!==!0&&this.type===Ei&&w(N,C),N.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(M,S,R)};function w(I,x){const C=e.update(p);d.defines.VSM_SAMPLES!==I.blurSamples&&(d.defines.VSM_SAMPLES=I.blurSamples,h.defines.VSM_SAMPLES=I.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new wr(r.x,r.y)),d.uniforms.shadow_pass.value=I.map.texture,d.uniforms.resolution.value=I.mapSize,d.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(x,null,C,d,p,null),h.uniforms.shadow_pass.value=I.mapPass.texture,h.uniforms.resolution.value=I.mapSize,h.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(x,null,C,h,p,null)}function y(I,x,C,M){let S=null;const R=C.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(R!==void 0)S=R;else if(S=C.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const _=S.uuid,E=x.uuid;let P=c[_];P===void 0&&(P={},c[_]=P);let U=P[E];U===void 0&&(U=S.clone(),P[E]=U,x.addEventListener("dispose",A)),S=U}if(S.visible=x.visible,S.wireframe=x.wireframe,M===Ei?S.side=x.shadowSide!==null?x.shadowSide:x.side:S.side=x.shadowSide!==null?x.shadowSide:f[x.side],S.alphaMap=x.alphaMap,S.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,S.map=x.map,S.clipShadows=x.clipShadows,S.clippingPlanes=x.clippingPlanes,S.clipIntersection=x.clipIntersection,S.displacementMap=x.displacementMap,S.displacementScale=x.displacementScale,S.displacementBias=x.displacementBias,S.wireframeLinewidth=x.wireframeLinewidth,S.linewidth=x.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const _=i.properties.get(S);_.light=C}return S}function b(I,x,C,M,S){if(I.visible===!1)return;if(I.layers.test(x.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&S===Ei)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,I.matrixWorld);const E=e.update(I),P=I.material;if(Array.isArray(P)){const U=E.groups;for(let T=0,D=U.length;T<D;T++){const N=U[T],k=P[N.materialIndex];if(k&&k.visible){const W=y(I,k,M,S);I.onBeforeShadow(i,I,x,C,E,W,N),i.renderBufferDirect(C,null,E,W,I,N),I.onAfterShadow(i,I,x,C,E,W,N)}}}else if(P.visible){const U=y(I,P,M,S);I.onBeforeShadow(i,I,x,C,E,U,null),i.renderBufferDirect(C,null,E,U,I,null),I.onAfterShadow(i,I,x,C,E,U,null)}}const _=I.children;for(let E=0,P=_.length;E<P;E++)b(_[E],x,C,M,S)}function A(I){I.target.removeEventListener("dispose",A);for(const C in c){const M=c[C],S=I.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}const Ny={[Ll]:Ul,[Nl]:kl,[Fl]:Bl,[Ps]:Ol,[Ul]:Ll,[kl]:Nl,[Bl]:Fl,[Ol]:Ps};function Fy(i,e){function t(){let X=!1;const ge=new mt;let Se=null;const Re=new mt(0,0,0,0);return{setMask:function(de){Se!==de&&!X&&(i.colorMask(de,de,de,de),Se=de)},setLocked:function(de){X=de},setClear:function(de,le,Fe,qe,ft){ft===!0&&(de*=qe,le*=qe,Fe*=qe),ge.set(de,le,Fe,qe),Re.equals(ge)===!1&&(i.clearColor(de,le,Fe,qe),Re.copy(ge))},reset:function(){X=!1,Se=null,Re.set(-1,0,0,0)}}}function n(){let X=!1,ge=!1,Se=null,Re=null,de=null;return{setReversed:function(le){if(ge!==le){const Fe=e.get("EXT_clip_control");le?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),ge=le;const qe=de;de=null,this.setClear(qe)}},getReversed:function(){return ge},setTest:function(le){le?H(i.DEPTH_TEST):Z(i.DEPTH_TEST)},setMask:function(le){Se!==le&&!X&&(i.depthMask(le),Se=le)},setFunc:function(le){if(ge&&(le=Ny[le]),Re!==le){switch(le){case Ll:i.depthFunc(i.NEVER);break;case Ul:i.depthFunc(i.ALWAYS);break;case Nl:i.depthFunc(i.LESS);break;case Ps:i.depthFunc(i.LEQUAL);break;case Fl:i.depthFunc(i.EQUAL);break;case Ol:i.depthFunc(i.GEQUAL);break;case kl:i.depthFunc(i.GREATER);break;case Bl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=le}},setLocked:function(le){X=le},setClear:function(le){de!==le&&(ge&&(le=1-le),i.clearDepth(le),de=le)},reset:function(){X=!1,Se=null,Re=null,de=null,ge=!1}}}function r(){let X=!1,ge=null,Se=null,Re=null,de=null,le=null,Fe=null,qe=null,ft=null;return{setTest:function(rt){X||(rt?H(i.STENCIL_TEST):Z(i.STENCIL_TEST))},setMask:function(rt){ge!==rt&&!X&&(i.stencilMask(rt),ge=rt)},setFunc:function(rt,mi,ei){(Se!==rt||Re!==mi||de!==ei)&&(i.stencilFunc(rt,mi,ei),Se=rt,Re=mi,de=ei)},setOp:function(rt,mi,ei){(le!==rt||Fe!==mi||qe!==ei)&&(i.stencilOp(rt,mi,ei),le=rt,Fe=mi,qe=ei)},setLocked:function(rt){X=rt},setClear:function(rt){ft!==rt&&(i.clearStencil(rt),ft=rt)},reset:function(){X=!1,ge=null,Se=null,Re=null,de=null,le=null,Fe=null,qe=null,ft=null}}}const s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap;let u={},f={},d=new WeakMap,h=[],v=null,p=!1,g=null,m=null,w=null,y=null,b=null,A=null,I=null,x=new Ie(0,0,0),C=0,M=!1,S=null,R=null,_=null,E=null,P=null;const U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let T=!1,D=0;const N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(N)[1]),T=D>=1):N.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),T=D>=2);let k=null,W={};const G=i.getParameter(i.SCISSOR_BOX),K=i.getParameter(i.VIEWPORT),V=new mt().fromArray(G),Y=new mt().fromArray(K);function te(X,ge,Se,Re){const de=new Uint8Array(4),le=i.createTexture();i.bindTexture(X,le),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<Se;Fe++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(ge,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(ge+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return le}const $={};$[i.TEXTURE_2D]=te(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),H(i.DEPTH_TEST),o.setFunc(Ps),re(!1),se(ku),H(i.CULL_FACE),ce($i);function H(X){u[X]!==!0&&(i.enable(X),u[X]=!0)}function Z(X){u[X]!==!1&&(i.disable(X),u[X]=!1)}function pe(X,ge){return f[X]!==ge?(i.bindFramebuffer(X,ge),f[X]=ge,X===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ge),X===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ge),!0):!1}function xe(X,ge){let Se=h,Re=!1;if(X){Se=d.get(ge),Se===void 0&&(Se=[],d.set(ge,Se));const de=X.textures;if(Se.length!==de.length||Se[0]!==i.COLOR_ATTACHMENT0){for(let le=0,Fe=de.length;le<Fe;le++)Se[le]=i.COLOR_ATTACHMENT0+le;Se.length=de.length,Re=!0}}else Se[0]!==i.BACK&&(Se[0]=i.BACK,Re=!0);Re&&i.drawBuffers(Se)}function De(X){return v!==X?(i.useProgram(X),v=X,!0):!1}const We={[xr]:i.FUNC_ADD,[jp]:i.FUNC_SUBTRACT,[qp]:i.FUNC_REVERSE_SUBTRACT};We[Yp]=i.MIN,We[Jp]=i.MAX;const B={[Kp]:i.ZERO,[Zp]:i.ONE,[Qp]:i.SRC_COLOR,[Il]:i.SRC_ALPHA,[sm]:i.SRC_ALPHA_SATURATE,[im]:i.DST_COLOR,[tm]:i.DST_ALPHA,[em]:i.ONE_MINUS_SRC_COLOR,[Dl]:i.ONE_MINUS_SRC_ALPHA,[rm]:i.ONE_MINUS_DST_COLOR,[nm]:i.ONE_MINUS_DST_ALPHA,[om]:i.CONSTANT_COLOR,[am]:i.ONE_MINUS_CONSTANT_COLOR,[cm]:i.CONSTANT_ALPHA,[lm]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(X,ge,Se,Re,de,le,Fe,qe,ft,rt){if(X===$i){p===!0&&(Z(i.BLEND),p=!1);return}if(p===!1&&(H(i.BLEND),p=!0),X!==$p){if(X!==g||rt!==M){if((m!==xr||b!==xr)&&(i.blendEquation(i.FUNC_ADD),m=xr,b=xr),rt)switch(X){case Es:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ic:i.blendFunc(i.ONE,i.ONE);break;case Bu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ic:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Bu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}w=null,y=null,A=null,I=null,x.set(0,0,0),C=0,g=X,M=rt}return}de=de||ge,le=le||Se,Fe=Fe||Re,(ge!==m||de!==b)&&(i.blendEquationSeparate(We[ge],We[de]),m=ge,b=de),(Se!==w||Re!==y||le!==A||Fe!==I)&&(i.blendFuncSeparate(B[Se],B[Re],B[le],B[Fe]),w=Se,y=Re,A=le,I=Fe),(qe.equals(x)===!1||ft!==C)&&(i.blendColor(qe.r,qe.g,qe.b,ft),x.copy(qe),C=ft),g=X,M=!1}function ae(X,ge){X.side===an?Z(i.CULL_FACE):H(i.CULL_FACE);let Se=X.side===Jt;ge&&(Se=!Se),re(Se),X.blending===Es&&X.transparent===!1?ce($i):ce(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),s.setMask(X.colorWrite);const Re=X.stencilWrite;a.setTest(Re),Re&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),fe(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?H(i.SAMPLE_ALPHA_TO_COVERAGE):Z(i.SAMPLE_ALPHA_TO_COVERAGE)}function re(X){S!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),S=X)}function se(X){X!==Gp?(H(i.CULL_FACE),X!==R&&(X===ku?i.cullFace(i.BACK):X===Wp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Z(i.CULL_FACE),R=X}function ye(X){X!==_&&(T&&i.lineWidth(X),_=X)}function fe(X,ge,Se){X?(H(i.POLYGON_OFFSET_FILL),(E!==ge||P!==Se)&&(i.polygonOffset(ge,Se),E=ge,P=Se)):Z(i.POLYGON_OFFSET_FILL)}function Me(X){X?H(i.SCISSOR_TEST):Z(i.SCISSOR_TEST)}function je(X){X===void 0&&(X=i.TEXTURE0+U-1),k!==X&&(i.activeTexture(X),k=X)}function Xe(X,ge,Se){Se===void 0&&(k===null?Se=i.TEXTURE0+U-1:Se=k);let Re=W[Se];Re===void 0&&(Re={type:void 0,texture:void 0},W[Se]=Re),(Re.type!==X||Re.texture!==ge)&&(k!==Se&&(i.activeTexture(Se),k=Se),i.bindTexture(X,ge||$[X]),Re.type=X,Re.texture=ge)}function O(){const X=W[k];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function L(){try{i.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function J(){try{i.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ne(){try{i.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ue(){try{i.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ie(){try{i.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Oe(){try{i.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ve(){try{i.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ue(){try{i.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ne(){try{i.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function he(){try{i.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ce(X){V.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),V.copy(X))}function He(X){Y.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),Y.copy(X))}function ke(X,ge){let Se=c.get(ge);Se===void 0&&(Se=new WeakMap,c.set(ge,Se));let Re=Se.get(X);Re===void 0&&(Re=i.getUniformBlockIndex(ge,X.name),Se.set(X,Re))}function Ee(X,ge){const Re=c.get(ge).get(X);l.get(ge)!==Re&&(i.uniformBlockBinding(ge,Re,X.__bindingPointIndex),l.set(ge,Re))}function Ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},k=null,W={},f={},d=new WeakMap,h=[],v=null,p=!1,g=null,m=null,w=null,y=null,b=null,A=null,I=null,x=new Ie(0,0,0),C=0,M=!1,S=null,R=null,_=null,E=null,P=null,V.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:H,disable:Z,bindFramebuffer:pe,drawBuffers:xe,useProgram:De,setBlending:ce,setMaterial:ae,setFlipSided:re,setCullFace:se,setLineWidth:ye,setPolygonOffset:fe,setScissorTest:Me,activeTexture:je,bindTexture:Xe,unbindTexture:O,compressedTexImage2D:L,compressedTexImage3D:J,texImage2D:Ne,texImage3D:he,updateUBOMapping:ke,uniformBlockBinding:Ee,texStorage2D:ve,texStorage3D:Ue,texSubImage2D:ne,texSubImage3D:ue,compressedTexSubImage2D:ie,compressedTexSubImage3D:Oe,scissor:Ce,viewport:He,reset:Ye}}function Oy(i,e,t,n,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _e,u=new WeakMap;let f;const d=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(O,L){return h?new OffscreenCanvas(O,L):oc("canvas")}function p(O,L,J){let ne=1;const ue=Xe(O);if((ue.width>J||ue.height>J)&&(ne=J/Math.max(ue.width,ue.height)),ne<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const ie=Math.floor(ne*ue.width),Oe=Math.floor(ne*ue.height);f===void 0&&(f=v(ie,Oe));const ve=L?v(ie,Oe):f;return ve.width=ie,ve.height=Oe,ve.getContext("2d").drawImage(O,0,0,ie,Oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+ie+"x"+Oe+")."),ve}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),O;return O}function g(O){return O.generateMipmaps}function m(O){i.generateMipmap(O)}function w(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(O,L,J,ne,ue=!1){if(O!==null){if(i[O]!==void 0)return i[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let ie=L;if(L===i.RED&&(J===i.FLOAT&&(ie=i.R32F),J===i.HALF_FLOAT&&(ie=i.R16F),J===i.UNSIGNED_BYTE&&(ie=i.R8)),L===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(ie=i.R8UI),J===i.UNSIGNED_SHORT&&(ie=i.R16UI),J===i.UNSIGNED_INT&&(ie=i.R32UI),J===i.BYTE&&(ie=i.R8I),J===i.SHORT&&(ie=i.R16I),J===i.INT&&(ie=i.R32I)),L===i.RG&&(J===i.FLOAT&&(ie=i.RG32F),J===i.HALF_FLOAT&&(ie=i.RG16F),J===i.UNSIGNED_BYTE&&(ie=i.RG8)),L===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(ie=i.RG8UI),J===i.UNSIGNED_SHORT&&(ie=i.RG16UI),J===i.UNSIGNED_INT&&(ie=i.RG32UI),J===i.BYTE&&(ie=i.RG8I),J===i.SHORT&&(ie=i.RG16I),J===i.INT&&(ie=i.RG32I)),L===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),J===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),J===i.UNSIGNED_INT&&(ie=i.RGB32UI),J===i.BYTE&&(ie=i.RGB8I),J===i.SHORT&&(ie=i.RGB16I),J===i.INT&&(ie=i.RGB32I)),L===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),J===i.UNSIGNED_INT&&(ie=i.RGBA32UI),J===i.BYTE&&(ie=i.RGBA8I),J===i.SHORT&&(ie=i.RGBA16I),J===i.INT&&(ie=i.RGBA32I)),L===i.RGB&&(J===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),L===i.RGBA){const Oe=ue?rc:nt.getTransfer(ne);J===i.FLOAT&&(ie=i.RGBA32F),J===i.HALF_FLOAT&&(ie=i.RGBA16F),J===i.UNSIGNED_BYTE&&(ie=Oe===lt?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function b(O,L){let J;return O?L===null||L===Ar||L===wo?J=i.DEPTH24_STENCIL8:L===qn?J=i.DEPTH32F_STENCIL8:L===Ao&&(J=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===Ar||L===wo?J=i.DEPTH_COMPONENT24:L===qn?J=i.DEPTH_COMPONENT32F:L===Ao&&(J=i.DEPTH_COMPONENT16),J}function A(O,L){return g(O)===!0||O.isFramebufferTexture&&O.minFilter!==xn&&O.minFilter!==jn?Math.log2(Math.max(L.width,L.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?L.mipmaps.length:1}function I(O){const L=O.target;L.removeEventListener("dispose",I),C(L),L.isVideoTexture&&u.delete(L)}function x(O){const L=O.target;L.removeEventListener("dispose",x),S(L)}function C(O){const L=n.get(O);if(L.__webglInit===void 0)return;const J=O.source,ne=d.get(J);if(ne){const ue=ne[L.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&M(O),Object.keys(ne).length===0&&d.delete(J)}n.remove(O)}function M(O){const L=n.get(O);i.deleteTexture(L.__webglTexture);const J=O.source,ne=d.get(J);delete ne[L.__cacheKey],o.memory.textures--}function S(O){const L=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(L.__webglFramebuffer[ne]))for(let ue=0;ue<L.__webglFramebuffer[ne].length;ue++)i.deleteFramebuffer(L.__webglFramebuffer[ne][ue]);else i.deleteFramebuffer(L.__webglFramebuffer[ne]);L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer[ne])}else{if(Array.isArray(L.__webglFramebuffer))for(let ne=0;ne<L.__webglFramebuffer.length;ne++)i.deleteFramebuffer(L.__webglFramebuffer[ne]);else i.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&i.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let ne=0;ne<L.__webglColorRenderbuffer.length;ne++)L.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(L.__webglColorRenderbuffer[ne]);L.__webglDepthRenderbuffer&&i.deleteRenderbuffer(L.__webglDepthRenderbuffer)}const J=O.textures;for(let ne=0,ue=J.length;ne<ue;ne++){const ie=n.get(J[ne]);ie.__webglTexture&&(i.deleteTexture(ie.__webglTexture),o.memory.textures--),n.remove(J[ne])}n.remove(O)}let R=0;function _(){R=0}function E(){const O=R;return O>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+r.maxTextures),R+=1,O}function P(O){const L=[];return L.push(O.wrapS),L.push(O.wrapT),L.push(O.wrapR||0),L.push(O.magFilter),L.push(O.minFilter),L.push(O.anisotropy),L.push(O.internalFormat),L.push(O.format),L.push(O.type),L.push(O.generateMipmaps),L.push(O.premultiplyAlpha),L.push(O.flipY),L.push(O.unpackAlignment),L.push(O.colorSpace),L.join()}function U(O,L){const J=n.get(O);if(O.isVideoTexture&&Me(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&J.__version!==O.version){const ne=O.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(J,O,L);return}}else O.isExternalTexture&&(J.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+L)}function T(O,L){const J=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&J.__version!==O.version){$(J,O,L);return}t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+L)}function D(O,L){const J=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&J.__version!==O.version){$(J,O,L);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+L)}function N(O,L){const J=n.get(O);if(O.version>0&&J.__version!==O.version){H(J,O,L);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+L)}const k={[Hl]:i.REPEAT,[Mr]:i.CLAMP_TO_EDGE,[Gl]:i.MIRRORED_REPEAT},W={[xn]:i.NEAREST,[ym]:i.NEAREST_MIPMAP_NEAREST,[Jo]:i.NEAREST_MIPMAP_LINEAR,[jn]:i.LINEAR,[wc]:i.LINEAR_MIPMAP_NEAREST,[Sr]:i.LINEAR_MIPMAP_LINEAR},G={[Em]:i.NEVER,[Pm]:i.ALWAYS,[Tm]:i.LESS,[Fh]:i.LEQUAL,[Cm]:i.EQUAL,[Rm]:i.GEQUAL,[Am]:i.GREATER,[wm]:i.NOTEQUAL};function K(O,L){if(L.type===qn&&e.has("OES_texture_float_linear")===!1&&(L.magFilter===jn||L.magFilter===wc||L.magFilter===Jo||L.magFilter===Sr||L.minFilter===jn||L.minFilter===wc||L.minFilter===Jo||L.minFilter===Sr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(O,i.TEXTURE_WRAP_S,k[L.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,k[L.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,k[L.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,W[L.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,W[L.minFilter]),L.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,G[L.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===xn||L.minFilter!==Jo&&L.minFilter!==Sr||L.type===qn&&e.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||n.get(L).__currentAnisotropy){const J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(O,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,r.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy}}}function V(O,L){let J=!1;O.__webglInit===void 0&&(O.__webglInit=!0,L.addEventListener("dispose",I));const ne=L.source;let ue=d.get(ne);ue===void 0&&(ue={},d.set(ne,ue));const ie=P(L);if(ie!==O.__cacheKey){ue[ie]===void 0&&(ue[ie]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,J=!0),ue[ie].usedTimes++;const Oe=ue[O.__cacheKey];Oe!==void 0&&(ue[O.__cacheKey].usedTimes--,Oe.usedTimes===0&&M(L)),O.__cacheKey=ie,O.__webglTexture=ue[ie].texture}return J}function Y(O,L,J){return Math.floor(Math.floor(O/J)/L)}function te(O,L,J,ne){const ie=O.updateRanges;if(ie.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,L.width,L.height,J,ne,L.data);else{ie.sort((he,Ce)=>he.start-Ce.start);let Oe=0;for(let he=1;he<ie.length;he++){const Ce=ie[Oe],He=ie[he],ke=Ce.start+Ce.count,Ee=Y(He.start,L.width,4),Ye=Y(Ce.start,L.width,4);He.start<=ke+1&&Ee===Ye&&Y(He.start+He.count-1,L.width,4)===Ee?Ce.count=Math.max(Ce.count,He.start+He.count-Ce.start):(++Oe,ie[Oe]=He)}ie.length=Oe+1;const ve=i.getParameter(i.UNPACK_ROW_LENGTH),Ue=i.getParameter(i.UNPACK_SKIP_PIXELS),Ne=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,L.width);for(let he=0,Ce=ie.length;he<Ce;he++){const He=ie[he],ke=Math.floor(He.start/4),Ee=Math.ceil(He.count/4),Ye=ke%L.width,X=Math.floor(ke/L.width),ge=Ee,Se=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ye),i.pixelStorei(i.UNPACK_SKIP_ROWS,X),t.texSubImage2D(i.TEXTURE_2D,0,Ye,X,ge,Se,J,ne,L.data)}O.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ve),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ue),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ne)}}function $(O,L,J){let ne=i.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),L.isData3DTexture&&(ne=i.TEXTURE_3D);const ue=V(O,L),ie=L.source;t.bindTexture(ne,O.__webglTexture,i.TEXTURE0+J);const Oe=n.get(ie);if(ie.version!==Oe.__version||ue===!0){t.activeTexture(i.TEXTURE0+J);const ve=nt.getPrimaries(nt.workingColorSpace),Ue=L.colorSpace===Gi?null:nt.getPrimaries(L.colorSpace),Ne=L.colorSpace===Gi||ve===Ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let he=p(L.image,!1,r.maxTextureSize);he=je(L,he);const Ce=s.convert(L.format,L.colorSpace),He=s.convert(L.type);let ke=y(L.internalFormat,Ce,He,L.colorSpace,L.isVideoTexture);K(ne,L);let Ee;const Ye=L.mipmaps,X=L.isVideoTexture!==!0,ge=Oe.__version===void 0||ue===!0,Se=ie.dataReady,Re=A(L,he);if(L.isDepthTexture)ke=b(L.format===Po,L.type),ge&&(X?t.texStorage2D(i.TEXTURE_2D,1,ke,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,ke,he.width,he.height,0,Ce,He,null));else if(L.isDataTexture)if(Ye.length>0){X&&ge&&t.texStorage2D(i.TEXTURE_2D,Re,ke,Ye[0].width,Ye[0].height);for(let de=0,le=Ye.length;de<le;de++)Ee=Ye[de],X?Se&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Ee.width,Ee.height,Ce,He,Ee.data):t.texImage2D(i.TEXTURE_2D,de,ke,Ee.width,Ee.height,0,Ce,He,Ee.data);L.generateMipmaps=!1}else X?(ge&&t.texStorage2D(i.TEXTURE_2D,Re,ke,he.width,he.height),Se&&te(L,he,Ce,He)):t.texImage2D(i.TEXTURE_2D,0,ke,he.width,he.height,0,Ce,He,he.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){X&&ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,ke,Ye[0].width,Ye[0].height,he.depth);for(let de=0,le=Ye.length;de<le;de++)if(Ee=Ye[de],L.format!==Ln)if(Ce!==null)if(X){if(Se)if(L.layerUpdates.size>0){const Fe=Rf(Ee.width,Ee.height,L.format,L.type);for(const qe of L.layerUpdates){const ft=Ee.data.subarray(qe*Fe/Ee.data.BYTES_PER_ELEMENT,(qe+1)*Fe/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,qe,Ee.width,Ee.height,1,Ce,ft)}L.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,Ee.width,Ee.height,he.depth,Ce,Ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,ke,Ee.width,Ee.height,he.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?Se&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,Ee.width,Ee.height,he.depth,Ce,He,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,ke,Ee.width,Ee.height,he.depth,0,Ce,He,Ee.data)}else{X&&ge&&t.texStorage2D(i.TEXTURE_2D,Re,ke,Ye[0].width,Ye[0].height);for(let de=0,le=Ye.length;de<le;de++)Ee=Ye[de],L.format!==Ln?Ce!==null?X?Se&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,Ee.width,Ee.height,Ce,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,de,ke,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?Se&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Ee.width,Ee.height,Ce,He,Ee.data):t.texImage2D(i.TEXTURE_2D,de,ke,Ee.width,Ee.height,0,Ce,He,Ee.data)}else if(L.isDataArrayTexture)if(X){if(ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,ke,he.width,he.height,he.depth),Se)if(L.layerUpdates.size>0){const de=Rf(he.width,he.height,L.format,L.type);for(const le of L.layerUpdates){const Fe=he.data.subarray(le*de/he.data.BYTES_PER_ELEMENT,(le+1)*de/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,le,he.width,he.height,1,Ce,He,Fe)}L.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Ce,He,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ke,he.width,he.height,he.depth,0,Ce,He,he.data);else if(L.isData3DTexture)X?(ge&&t.texStorage3D(i.TEXTURE_3D,Re,ke,he.width,he.height,he.depth),Se&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Ce,He,he.data)):t.texImage3D(i.TEXTURE_3D,0,ke,he.width,he.height,he.depth,0,Ce,He,he.data);else if(L.isFramebufferTexture){if(ge)if(X)t.texStorage2D(i.TEXTURE_2D,Re,ke,he.width,he.height);else{let de=he.width,le=he.height;for(let Fe=0;Fe<Re;Fe++)t.texImage2D(i.TEXTURE_2D,Fe,ke,de,le,0,Ce,He,null),de>>=1,le>>=1}}else if(Ye.length>0){if(X&&ge){const de=Xe(Ye[0]);t.texStorage2D(i.TEXTURE_2D,Re,ke,de.width,de.height)}for(let de=0,le=Ye.length;de<le;de++)Ee=Ye[de],X?Se&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Ce,He,Ee):t.texImage2D(i.TEXTURE_2D,de,ke,Ce,He,Ee);L.generateMipmaps=!1}else if(X){if(ge){const de=Xe(he);t.texStorage2D(i.TEXTURE_2D,Re,ke,de.width,de.height)}Se&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ce,He,he)}else t.texImage2D(i.TEXTURE_2D,0,ke,Ce,He,he);g(L)&&m(ne),Oe.__version=ie.version,L.onUpdate&&L.onUpdate(L)}O.__version=L.version}function H(O,L,J){if(L.image.length!==6)return;const ne=V(O,L),ue=L.source;t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+J);const ie=n.get(ue);if(ue.version!==ie.__version||ne===!0){t.activeTexture(i.TEXTURE0+J);const Oe=nt.getPrimaries(nt.workingColorSpace),ve=L.colorSpace===Gi?null:nt.getPrimaries(L.colorSpace),Ue=L.colorSpace===Gi||Oe===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);const Ne=L.isCompressedTexture||L.image[0].isCompressedTexture,he=L.image[0]&&L.image[0].isDataTexture,Ce=[];for(let le=0;le<6;le++)!Ne&&!he?Ce[le]=p(L.image[le],!0,r.maxCubemapSize):Ce[le]=he?L.image[le].image:L.image[le],Ce[le]=je(L,Ce[le]);const He=Ce[0],ke=s.convert(L.format,L.colorSpace),Ee=s.convert(L.type),Ye=y(L.internalFormat,ke,Ee,L.colorSpace),X=L.isVideoTexture!==!0,ge=ie.__version===void 0||ne===!0,Se=ue.dataReady;let Re=A(L,He);K(i.TEXTURE_CUBE_MAP,L);let de;if(Ne){X&&ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,Ye,He.width,He.height);for(let le=0;le<6;le++){de=Ce[le].mipmaps;for(let Fe=0;Fe<de.length;Fe++){const qe=de[Fe];L.format!==Ln?ke!==null?X?Se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Fe,0,0,qe.width,qe.height,ke,qe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Fe,Ye,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Fe,0,0,qe.width,qe.height,ke,Ee,qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Fe,Ye,qe.width,qe.height,0,ke,Ee,qe.data)}}}else{if(de=L.mipmaps,X&&ge){de.length>0&&Re++;const le=Xe(Ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,Ye,le.width,le.height)}for(let le=0;le<6;le++)if(he){X?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Ce[le].width,Ce[le].height,ke,Ee,Ce[le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Ye,Ce[le].width,Ce[le].height,0,ke,Ee,Ce[le].data);for(let Fe=0;Fe<de.length;Fe++){const ft=de[Fe].image[le].image;X?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Fe+1,0,0,ft.width,ft.height,ke,Ee,ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Fe+1,Ye,ft.width,ft.height,0,ke,Ee,ft.data)}}else{X?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,ke,Ee,Ce[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Ye,ke,Ee,Ce[le]);for(let Fe=0;Fe<de.length;Fe++){const qe=de[Fe];X?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Fe+1,0,0,ke,Ee,qe.image[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Fe+1,Ye,ke,Ee,qe.image[le])}}}g(L)&&m(i.TEXTURE_CUBE_MAP),ie.__version=ue.version,L.onUpdate&&L.onUpdate(L)}O.__version=L.version}function Z(O,L,J,ne,ue,ie){const Oe=s.convert(J.format,J.colorSpace),ve=s.convert(J.type),Ue=y(J.internalFormat,Oe,ve,J.colorSpace),Ne=n.get(L),he=n.get(J);if(he.__renderTarget=L,!Ne.__hasExternalTextures){const Ce=Math.max(1,L.width>>ie),He=Math.max(1,L.height>>ie);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,ie,Ue,Ce,He,L.depth,0,Oe,ve,null):t.texImage2D(ue,ie,Ue,Ce,He,0,Oe,ve,null)}t.bindFramebuffer(i.FRAMEBUFFER,O),fe(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,ue,he.__webglTexture,0,ye(L)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,ue,he.__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(O,L,J){if(i.bindRenderbuffer(i.RENDERBUFFER,O),L.depthBuffer){const ne=L.depthTexture,ue=ne&&ne.isDepthTexture?ne.type:null,ie=b(L.stencilBuffer,ue),Oe=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=ye(L);fe(L)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve,ie,L.width,L.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,ie,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,ie,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Oe,i.RENDERBUFFER,O)}else{const ne=L.textures;for(let ue=0;ue<ne.length;ue++){const ie=ne[ue],Oe=s.convert(ie.format,ie.colorSpace),ve=s.convert(ie.type),Ue=y(ie.internalFormat,Oe,ve,ie.colorSpace),Ne=ye(L);J&&fe(L)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,Ue,L.width,L.height):fe(L)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ne,Ue,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,Ue,L.width,L.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xe(O,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,O),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ne=n.get(L.depthTexture);ne.__renderTarget=L,(!ne.__webglTexture||L.depthTexture.image.width!==L.width||L.depthTexture.image.height!==L.height)&&(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),U(L.depthTexture,0);const ue=ne.__webglTexture,ie=ye(L);if(L.depthTexture.format===Ro)fe(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0);else if(L.depthTexture.format===Po)fe(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function De(O){const L=n.get(O),J=O.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==O.depthTexture){const ne=O.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),ne){const ue=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,ne.removeEventListener("dispose",ue)};ne.addEventListener("dispose",ue),L.__depthDisposeCallback=ue}L.__boundDepthTexture=ne}if(O.depthTexture&&!L.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");const ne=O.texture.mipmaps;ne&&ne.length>0?xe(L.__webglFramebuffer[0],O):xe(L.__webglFramebuffer,O)}else if(J){L.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[ne]),L.__webglDepthbuffer[ne]===void 0)L.__webglDepthbuffer[ne]=i.createRenderbuffer(),pe(L.__webglDepthbuffer[ne],O,!1);else{const ue=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=L.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,ie)}}else{const ne=O.texture.mipmaps;if(ne&&ne.length>0?t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=i.createRenderbuffer(),pe(L.__webglDepthbuffer,O,!1);else{const ue=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=L.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,ie)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function We(O,L,J){const ne=n.get(O);L!==void 0&&Z(ne.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&De(O)}function B(O){const L=O.texture,J=n.get(O),ne=n.get(L);O.addEventListener("dispose",x);const ue=O.textures,ie=O.isWebGLCubeRenderTarget===!0,Oe=ue.length>1;if(Oe||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=L.version,o.memory.textures++),ie){J.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(L.mipmaps&&L.mipmaps.length>0){J.__webglFramebuffer[ve]=[];for(let Ue=0;Ue<L.mipmaps.length;Ue++)J.__webglFramebuffer[ve][Ue]=i.createFramebuffer()}else J.__webglFramebuffer[ve]=i.createFramebuffer()}else{if(L.mipmaps&&L.mipmaps.length>0){J.__webglFramebuffer=[];for(let ve=0;ve<L.mipmaps.length;ve++)J.__webglFramebuffer[ve]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Oe)for(let ve=0,Ue=ue.length;ve<Ue;ve++){const Ne=n.get(ue[ve]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=i.createTexture(),o.memory.textures++)}if(O.samples>0&&fe(O)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ve=0;ve<ue.length;ve++){const Ue=ue[ve];J.__webglColorRenderbuffer[ve]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[ve]);const Ne=s.convert(Ue.format,Ue.colorSpace),he=s.convert(Ue.type),Ce=y(Ue.internalFormat,Ne,he,Ue.colorSpace,O.isXRRenderTarget===!0),He=ye(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,He,Ce,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,J.__webglColorRenderbuffer[ve])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),pe(J.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),K(i.TEXTURE_CUBE_MAP,L);for(let ve=0;ve<6;ve++)if(L.mipmaps&&L.mipmaps.length>0)for(let Ue=0;Ue<L.mipmaps.length;Ue++)Z(J.__webglFramebuffer[ve][Ue],O,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ue);else Z(J.__webglFramebuffer[ve],O,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);g(L)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Oe){for(let ve=0,Ue=ue.length;ve<Ue;ve++){const Ne=ue[ve],he=n.get(Ne);let Ce=i.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Ce=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ce,he.__webglTexture),K(Ce,Ne),Z(J.__webglFramebuffer,O,Ne,i.COLOR_ATTACHMENT0+ve,Ce,0),g(Ne)&&m(Ce)}t.unbindTexture()}else{let ve=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(ve=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,ne.__webglTexture),K(ve,L),L.mipmaps&&L.mipmaps.length>0)for(let Ue=0;Ue<L.mipmaps.length;Ue++)Z(J.__webglFramebuffer[Ue],O,L,i.COLOR_ATTACHMENT0,ve,Ue);else Z(J.__webglFramebuffer,O,L,i.COLOR_ATTACHMENT0,ve,0);g(L)&&m(ve),t.unbindTexture()}O.depthBuffer&&De(O)}function ce(O){const L=O.textures;for(let J=0,ne=L.length;J<ne;J++){const ue=L[J];if(g(ue)){const ie=w(O),Oe=n.get(ue).__webglTexture;t.bindTexture(ie,Oe),m(ie),t.unbindTexture()}}}const ae=[],re=[];function se(O){if(O.samples>0){if(fe(O)===!1){const L=O.textures,J=O.width,ne=O.height;let ue=i.COLOR_BUFFER_BIT;const ie=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Oe=n.get(O),ve=L.length>1;if(ve)for(let Ne=0;Ne<L.length;Ne++)t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer);const Ue=O.texture.mipmaps;Ue&&Ue.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Ne=0;Ne<L.length;Ne++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),ve){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ne]);const he=n.get(L[Ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,he,0)}i.blitFramebuffer(0,0,J,ne,0,0,J,ne,ue,i.NEAREST),l===!0&&(ae.length=0,re.length=0,ae.push(i.COLOR_ATTACHMENT0+Ne),O.depthBuffer&&O.resolveDepthBuffer===!1&&(ae.push(ie),re.push(ie),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,re)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ae))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ve)for(let Ne=0;Ne<L.length;Ne++){t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ne]);const he=n.get(L[Ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,he,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&l){const L=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[L])}}}function ye(O){return Math.min(r.maxSamples,O.samples)}function fe(O){const L=n.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function Me(O){const L=o.render.frame;u.get(O)!==L&&(u.set(O,L),O.update())}function je(O,L){const J=O.colorSpace,ne=O.format,ue=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||J!==Ls&&J!==Gi&&(nt.getTransfer(J)===lt?(ne!==Ln||ue!==hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),L}function Xe(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=E,this.resetTextureUnits=_,this.setTexture2D=U,this.setTexture2DArray=T,this.setTexture3D=D,this.setTextureCube=N,this.rebindTextures=We,this.setupRenderTarget=B,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=fe}function ky(i,e){function t(n,r=Gi){let s;const o=nt.getTransfer(r);if(n===hi)return i.UNSIGNED_BYTE;if(n===J0)return i.UNSIGNED_SHORT_4_4_4_4;if(n===K0)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ih)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Dh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rh)return i.BYTE;if(n===Ph)return i.SHORT;if(n===Ao)return i.UNSIGNED_SHORT;if(n===Y0)return i.INT;if(n===Ar)return i.UNSIGNED_INT;if(n===qn)return i.FLOAT;if(n===Go)return i.HALF_FLOAT;if(n===Lh)return i.ALPHA;if(n===Uh)return i.RGB;if(n===Ln)return i.RGBA;if(n===Ro)return i.DEPTH_COMPONENT;if(n===Po)return i.DEPTH_STENCIL;if(n===Z0)return i.RED;if(n===Q0)return i.RED_INTEGER;if(n===Nh)return i.RG;if(n===eu)return i.RG_INTEGER;if(n===tu)return i.RGBA_INTEGER;if(n===Oa||n===ka||n===Ba||n===za)if(o===lt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Oa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ka)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ba)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===za)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Oa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ka)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ba)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===za)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wl||n===Xl||n===$l||n===jl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Wl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$l)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ql||n===Yl||n===Jl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ql||n===Yl)return o===lt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Jl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Kl||n===Zl||n===Ql||n===e0||n===t0||n===n0||n===i0||n===r0||n===s0||n===o0||n===a0||n===c0||n===l0||n===u0)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Kl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ql)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===e0)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===t0)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===n0)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===i0)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===r0)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===s0)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===o0)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===a0)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===c0)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===l0)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===u0)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===f0||n===h0||n===d0)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===f0)return o===lt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===h0)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===d0)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===p0||n===m0||n===g0||n===_0)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===p0)return s.COMPRESSED_RED_RGTC1_EXT;if(n===m0)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===g0)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_0)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===wo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const By=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zy=`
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

}`;class Vy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Kh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ht({vertexShader:By,fragmentShader:zy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gt(new Zn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Hy extends Bs{constructor(e,t){super();const n=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,d=null,h=null,v=null;const p=typeof XRWebGLBinding<"u",g=new Vy,m={},w=t.getContextAttributes();let y=null,b=null;const A=[],I=[],x=new _e;let C=null;const M=new _n;M.viewport=new mt;const S=new _n;S.viewport=new mt;const R=[M,S],_=new l1;let E=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let H=A[$];return H===void 0&&(H=new Yc,A[$]=H),H.getTargetRaySpace()},this.getControllerGrip=function($){let H=A[$];return H===void 0&&(H=new Yc,A[$]=H),H.getGripSpace()},this.getHand=function($){let H=A[$];return H===void 0&&(H=new Yc,A[$]=H),H.getHandSpace()};function U($){const H=I.indexOf($.inputSource);if(H===-1)return;const Z=A[H];Z!==void 0&&(Z.update($.inputSource,$.frame,c||o),Z.dispatchEvent({type:$.type,data:$.inputSource}))}function T(){r.removeEventListener("select",U),r.removeEventListener("selectstart",U),r.removeEventListener("selectend",U),r.removeEventListener("squeeze",U),r.removeEventListener("squeezestart",U),r.removeEventListener("squeezeend",U),r.removeEventListener("end",T),r.removeEventListener("inputsourceschange",D);for(let $=0;$<A.length;$++){const H=I[$];H!==null&&(I[$]=null,A[$].disconnect(H))}E=null,P=null,g.reset();for(const $ in m)delete m[$];e.setRenderTarget(y),h=null,d=null,f=null,r=null,b=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(x.width,x.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&p&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("squeeze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",T),r.addEventListener("inputsourceschange",D),w.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(x),p&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,pe=null,xe=null;w.depth&&(xe=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=w.stencil?Po:Ro,pe=w.stencil?wo:Ar);const De={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(De),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new wr(d.textureWidth,d.textureHeight,{format:Ln,type:hi,depthTexture:new Jh(d.textureWidth,d.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const Z={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,Z),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),b=new wr(h.framebufferWidth,h.framebufferHeight,{format:Ln,type:hi,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),te.setContext(r),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function D($){for(let H=0;H<$.removed.length;H++){const Z=$.removed[H],pe=I.indexOf(Z);pe>=0&&(I[pe]=null,A[pe].disconnect(Z))}for(let H=0;H<$.added.length;H++){const Z=$.added[H];let pe=I.indexOf(Z);if(pe===-1){for(let De=0;De<A.length;De++)if(De>=I.length){I.push(Z),pe=De;break}else if(I[De]===null){I[De]=Z,pe=De;break}if(pe===-1)break}const xe=A[pe];xe&&xe.connect(Z)}}const N=new z,k=new z;function W($,H,Z){N.setFromMatrixPosition(H.matrixWorld),k.setFromMatrixPosition(Z.matrixWorld);const pe=N.distanceTo(k),xe=H.projectionMatrix.elements,De=Z.projectionMatrix.elements,We=xe[14]/(xe[10]-1),B=xe[14]/(xe[10]+1),ce=(xe[9]+1)/xe[5],ae=(xe[9]-1)/xe[5],re=(xe[8]-1)/xe[0],se=(De[8]+1)/De[0],ye=We*re,fe=We*se,Me=pe/(-re+se),je=Me*-re;if(H.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(je),$.translateZ(Me),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),xe[10]===-1)$.projectionMatrix.copy(H.projectionMatrix),$.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{const Xe=We+Me,O=B+Me,L=ye-je,J=fe+(pe-je),ne=ce*B/O*Xe,ue=ae*B/O*Xe;$.projectionMatrix.makePerspective(L,J,ne,ue,Xe,O),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function G($,H){H===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(H.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let H=$.near,Z=$.far;g.texture!==null&&(g.depthNear>0&&(H=g.depthNear),g.depthFar>0&&(Z=g.depthFar)),_.near=S.near=M.near=H,_.far=S.far=M.far=Z,(E!==_.near||P!==_.far)&&(r.updateRenderState({depthNear:_.near,depthFar:_.far}),E=_.near,P=_.far),_.layers.mask=$.layers.mask|6,M.layers.mask=_.layers.mask&3,S.layers.mask=_.layers.mask&5;const pe=$.parent,xe=_.cameras;G(_,pe);for(let De=0;De<xe.length;De++)G(xe[De],pe);xe.length===2?W(_,M,S):_.projectionMatrix.copy(M.projectionMatrix),K($,_,pe)};function K($,H,Z){Z===null?$.matrix.copy(H.matrixWorld):($.matrix.copy(Z.matrixWorld),$.matrix.invert(),$.matrix.multiply(H.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(H.projectionMatrix),$.projectionMatrixInverse.copy(H.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Io*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(_)},this.getCameraTexture=function($){return m[$]};let V=null;function Y($,H){if(u=H.getViewerPose(c||o),v=H,u!==null){const Z=u.views;h!==null&&(e.setRenderTargetFramebuffer(b,h.framebuffer),e.setRenderTarget(b));let pe=!1;Z.length!==_.cameras.length&&(_.cameras.length=0,pe=!0);for(let B=0;B<Z.length;B++){const ce=Z[B];let ae=null;if(h!==null)ae=h.getViewport(ce);else{const se=f.getViewSubImage(d,ce);ae=se.viewport,B===0&&(e.setRenderTargetTextures(b,se.colorTexture,se.depthStencilTexture),e.setRenderTarget(b))}let re=R[B];re===void 0&&(re=new _n,re.layers.enable(B),re.viewport=new mt,R[B]=re),re.matrix.fromArray(ce.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(ce.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(ae.x,ae.y,ae.width,ae.height),B===0&&(_.matrix.copy(re.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),pe===!0&&_.cameras.push(re)}const xe=r.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&p){f=n.getBinding();const B=f.getDepthInformation(Z[0]);B&&B.isValid&&B.texture&&g.init(B,r.renderState)}if(xe&&xe.includes("camera-access")&&p){e.state.unbindTexture(),f=n.getBinding();for(let B=0;B<Z.length;B++){const ce=Z[B].camera;if(ce){let ae=m[ce];ae||(ae=new Kh,m[ce]=ae);const re=f.getCameraImage(ce);ae.sourceTexture=re}}}}for(let Z=0;Z<A.length;Z++){const pe=I[Z],xe=A[Z];pe!==null&&xe!==void 0&&xe.update(pe,H,c||o)}V&&V($,H),H.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:H}),v=null}const te=new fd;te.setAnimationLoop(Y),this.setAnimationLoop=function($){V=$},this.dispose=function(){}}}const ur=new Ot,Gy=new $e;function Wy(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Hh(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function r(g,m,w,y,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(g,m):m.isMeshToonMaterial?(s(g,m),f(g,m)):m.isMeshPhongMaterial?(s(g,m),u(g,m)):m.isMeshStandardMaterial?(s(g,m),d(g,m),m.isMeshPhysicalMaterial&&h(g,m,b)):m.isMeshMatcapMaterial?(s(g,m),v(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),p(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,w,y):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Jt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Jt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const w=e.get(m),y=w.envMap,b=w.envMapRotation;y&&(g.envMap.value=y,ur.copy(b),ur.x*=-1,ur.y*=-1,ur.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ur.y*=-1,ur.z*=-1),g.envMapRotation.value.setFromMatrix4(Gy.makeRotationFromEuler(ur)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,w,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*w,g.scale.value=y*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function h(g,m,w){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Jt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,m){m.matcap&&(g.matcap.value=m.matcap)}function p(g,m){const w=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Xy(i,e,t,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,y){const b=y.program;n.uniformBlockBinding(w,b)}function c(w,y){let b=r[w.id];b===void 0&&(v(w),b=u(w),r[w.id]=b,w.addEventListener("dispose",g));const A=y.program;n.updateUBOMapping(w,A);const I=e.render.frame;s[w.id]!==I&&(d(w),s[w.id]=I)}function u(w){const y=f();w.__bindingPointIndex=y;const b=i.createBuffer(),A=w.__size,I=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,A,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,b),b}function f(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){const y=r[w.id],b=w.uniforms,A=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let I=0,x=b.length;I<x;I++){const C=Array.isArray(b[I])?b[I]:[b[I]];for(let M=0,S=C.length;M<S;M++){const R=C[M];if(h(R,I,M,A)===!0){const _=R.__offset,E=Array.isArray(R.value)?R.value:[R.value];let P=0;for(let U=0;U<E.length;U++){const T=E[U],D=p(T);typeof T=="number"||typeof T=="boolean"?(R.__data[0]=T,i.bufferSubData(i.UNIFORM_BUFFER,_+P,R.__data)):T.isMatrix3?(R.__data[0]=T.elements[0],R.__data[1]=T.elements[1],R.__data[2]=T.elements[2],R.__data[3]=0,R.__data[4]=T.elements[3],R.__data[5]=T.elements[4],R.__data[6]=T.elements[5],R.__data[7]=0,R.__data[8]=T.elements[6],R.__data[9]=T.elements[7],R.__data[10]=T.elements[8],R.__data[11]=0):(T.toArray(R.__data,P),P+=D.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,_,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(w,y,b,A){const I=w.value,x=y+"_"+b;if(A[x]===void 0)return typeof I=="number"||typeof I=="boolean"?A[x]=I:A[x]=I.clone(),!0;{const C=A[x];if(typeof I=="number"||typeof I=="boolean"){if(C!==I)return A[x]=I,!0}else if(C.equals(I)===!1)return C.copy(I),!0}return!1}function v(w){const y=w.uniforms;let b=0;const A=16;for(let x=0,C=y.length;x<C;x++){const M=Array.isArray(y[x])?y[x]:[y[x]];for(let S=0,R=M.length;S<R;S++){const _=M[S],E=Array.isArray(_.value)?_.value:[_.value];for(let P=0,U=E.length;P<U;P++){const T=E[P],D=p(T),N=b%A,k=N%D.boundary,W=N+k;b+=k,W!==0&&A-W<D.storage&&(b+=A-W),_.__data=new Float32Array(D.storage/Float32Array.BYTES_PER_ELEMENT),_.__offset=b,b+=D.storage}}}const I=b%A;return I>0&&(b+=A-I),w.__size=b,w.__cache={},this}function p(w){const y={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(y.boundary=4,y.storage=4):w.isVector2?(y.boundary=8,y.storage=8):w.isVector3||w.isColor?(y.boundary=16,y.storage=12):w.isVector4?(y.boundary=16,y.storage=16):w.isMatrix3?(y.boundary=48,y.storage=48):w.isMatrix4?(y.boundary=64,y.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),y}function g(w){const y=w.target;y.removeEventListener("dispose",g);const b=o.indexOf(y.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function m(){for(const w in r)i.deleteBuffer(r[w]);o=[],r={},s={}}return{bind:l,update:c,dispose:m}}class $y{constructor(e={}){const{canvas:t=jm(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;const v=new Uint32Array(4),p=new Int32Array(4);let g=null,m=null;const w=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let A=!1;this._outputColorSpace=Yt;let I=0,x=0,C=null,M=-1,S=null;const R=new mt,_=new mt;let E=null;const P=new Ie(0);let U=0,T=t.width,D=t.height,N=1,k=null,W=null;const G=new mt(0,0,T,D),K=new mt(0,0,T,D);let V=!1;const Y=new au;let te=!1,$=!1;const H=new $e,Z=new z,pe=new mt,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let De=!1;function We(){return C===null?N:1}let B=n;function ce(F,j){return t.getContext(F,j)}try{const F={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${$0}`),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",de,!1),B===null){const j="webgl2";if(B=ce(j,F),B===null)throw ce(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let ae,re,se,ye,fe,Me,je,Xe,O,L,J,ne,ue,ie,Oe,ve,Ue,Ne,he,Ce,He,ke,Ee,Ye;function X(){ae=new nx(B),ae.init(),ke=new ky(B,ae),re=new Yv(B,ae,e,ke),se=new Fy(B,ae),re.reversedDepthBuffer&&d&&se.buffers.depth.setReversed(!0),ye=new sx(B),fe=new by,Me=new Oy(B,ae,se,fe,re,ke,ye),je=new Kv(b),Xe=new tx(b),O=new f1(B),Ee=new jv(B,O),L=new ix(B,O,ye,Ee),J=new ax(B,L,O,ye),he=new ox(B,re,Me),ve=new Jv(fe),ne=new Sy(b,je,Xe,ae,re,Ee,ve),ue=new Wy(b,fe),ie=new Ty,Oe=new Iy(ae),Ne=new $v(b,je,Xe,se,J,h,l),Ue=new Uy(b,J,re),Ye=new Xy(B,ye,re,se),Ce=new qv(B,ae,ye),He=new rx(B,ae,ye),ye.programs=ne.programs,b.capabilities=re,b.extensions=ae,b.properties=fe,b.renderLists=ie,b.shadowMap=Ue,b.state=se,b.info=ye}X();const ge=new Hy(b,B);this.xr=ge,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const F=ae.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){const F=ae.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(F){F!==void 0&&(N=F,this.setSize(T,D,!1))},this.getSize=function(F){return F.set(T,D)},this.setSize=function(F,j,Q=!0){if(ge.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}T=F,D=j,t.width=Math.floor(F*N),t.height=Math.floor(j*N),Q===!0&&(t.style.width=F+"px",t.style.height=j+"px"),this.setViewport(0,0,F,j)},this.getDrawingBufferSize=function(F){return F.set(T*N,D*N).floor()},this.setDrawingBufferSize=function(F,j,Q){T=F,D=j,N=Q,t.width=Math.floor(F*Q),t.height=Math.floor(j*Q),this.setViewport(0,0,F,j)},this.getCurrentViewport=function(F){return F.copy(R)},this.getViewport=function(F){return F.copy(G)},this.setViewport=function(F,j,Q,ee){F.isVector4?G.set(F.x,F.y,F.z,F.w):G.set(F,j,Q,ee),se.viewport(R.copy(G).multiplyScalar(N).round())},this.getScissor=function(F){return F.copy(K)},this.setScissor=function(F,j,Q,ee){F.isVector4?K.set(F.x,F.y,F.z,F.w):K.set(F,j,Q,ee),se.scissor(_.copy(K).multiplyScalar(N).round())},this.getScissorTest=function(){return V},this.setScissorTest=function(F){se.setScissorTest(V=F)},this.setOpaqueSort=function(F){k=F},this.setTransparentSort=function(F){W=F},this.getClearColor=function(F){return F.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(F=!0,j=!0,Q=!0){let ee=0;if(F){let q=!1;if(C!==null){const me=C.texture.format;q=me===tu||me===eu||me===Q0}if(q){const me=C.texture.type,Te=me===hi||me===Ar||me===Ao||me===wo||me===J0||me===K0,Le=Ne.getClearColor(),Ae=Ne.getClearAlpha(),Ve=Le.r,Ge=Le.g,Be=Le.b;Te?(v[0]=Ve,v[1]=Ge,v[2]=Be,v[3]=Ae,B.clearBufferuiv(B.COLOR,0,v)):(p[0]=Ve,p[1]=Ge,p[2]=Be,p[3]=Ae,B.clearBufferiv(B.COLOR,0,p))}else ee|=B.COLOR_BUFFER_BIT}j&&(ee|=B.DEPTH_BUFFER_BIT),Q&&(ee|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",de,!1),Ne.dispose(),ie.dispose(),Oe.dispose(),fe.dispose(),je.dispose(),Xe.dispose(),J.dispose(),Ee.dispose(),Ye.dispose(),ne.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",ei),ge.removeEventListener("sessionend",Du),ir.stop()};function Se(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const F=ye.autoReset,j=Ue.enabled,Q=Ue.autoUpdate,ee=Ue.needsUpdate,q=Ue.type;X(),ye.autoReset=F,Ue.enabled=j,Ue.autoUpdate=Q,Ue.needsUpdate=ee,Ue.type=q}function de(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function le(F){const j=F.target;j.removeEventListener("dispose",le),Fe(j)}function Fe(F){qe(F),fe.remove(F)}function qe(F){const j=fe.get(F).programs;j!==void 0&&(j.forEach(function(Q){ne.releaseProgram(Q)}),F.isShaderMaterial&&ne.releaseShaderCache(F))}this.renderBufferDirect=function(F,j,Q,ee,q,me){j===null&&(j=xe);const Te=q.isMesh&&q.matrixWorld.determinant()<0,Le=Fp(F,j,Q,ee,q);se.setMaterial(ee,Te);let Ae=Q.index,Ve=1;if(ee.wireframe===!0){if(Ae=L.getWireframeAttribute(Q),Ae===void 0)return;Ve=2}const Ge=Q.drawRange,Be=Q.attributes.position;let Qe=Ge.start*Ve,ct=(Ge.start+Ge.count)*Ve;me!==null&&(Qe=Math.max(Qe,me.start*Ve),ct=Math.min(ct,(me.start+me.count)*Ve)),Ae!==null?(Qe=Math.max(Qe,0),ct=Math.min(ct,Ae.count)):Be!=null&&(Qe=Math.max(Qe,0),ct=Math.min(ct,Be.count));const St=ct-Qe;if(St<0||St===1/0)return;Ee.setup(q,ee,Le,Q,Ae);let ht,ut=Ce;if(Ae!==null&&(ht=O.get(Ae),ut=He,ut.setIndex(ht)),q.isMesh)ee.wireframe===!0?(se.setLineWidth(ee.wireframeLinewidth*We()),ut.setMode(B.LINES)):ut.setMode(B.TRIANGLES);else if(q.isLine){let ze=ee.linewidth;ze===void 0&&(ze=1),se.setLineWidth(ze*We()),q.isLineSegments?ut.setMode(B.LINES):q.isLineLoop?ut.setMode(B.LINE_LOOP):ut.setMode(B.LINE_STRIP)}else q.isPoints?ut.setMode(B.POINTS):q.isSprite&&ut.setMode(B.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Do("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ut.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))ut.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const ze=q._multiDrawStarts,vt=q._multiDrawCounts,tt=q._multiDrawCount,ln=Ae?O.get(Ae).bytesPerElement:1,zr=fe.get(ee).currentProgram.getUniforms();for(let un=0;un<tt;un++)zr.setValue(B,"_gl_DrawID",un),ut.render(ze[un]/ln,vt[un])}else if(q.isInstancedMesh)ut.renderInstances(Qe,St,q.count);else if(Q.isInstancedBufferGeometry){const ze=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,vt=Math.min(Q.instanceCount,ze);ut.renderInstances(Qe,St,vt)}else ut.render(Qe,St)};function ft(F,j,Q){F.transparent===!0&&F.side===an&&F.forceSinglePass===!1?(F.side=Jt,F.needsUpdate=!0,Yo(F,j,Q),F.side=Ki,F.needsUpdate=!0,Yo(F,j,Q),F.side=an):Yo(F,j,Q)}this.compile=function(F,j,Q=null){Q===null&&(Q=F),m=Oe.get(Q),m.init(j),y.push(m),Q.traverseVisible(function(q){q.isLight&&q.layers.test(j.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),F!==Q&&F.traverseVisible(function(q){q.isLight&&q.layers.test(j.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),m.setupLights();const ee=new Set;return F.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const me=q.material;if(me)if(Array.isArray(me))for(let Te=0;Te<me.length;Te++){const Le=me[Te];ft(Le,Q,q),ee.add(Le)}else ft(me,Q,q),ee.add(me)}),m=y.pop(),ee},this.compileAsync=function(F,j,Q=null){const ee=this.compile(F,j,Q);return new Promise(q=>{function me(){if(ee.forEach(function(Te){fe.get(Te).currentProgram.isReady()&&ee.delete(Te)}),ee.size===0){q(F);return}setTimeout(me,10)}ae.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let rt=null;function mi(F){rt&&rt(F)}function ei(){ir.stop()}function Du(){ir.start()}const ir=new fd;ir.setAnimationLoop(mi),typeof self<"u"&&ir.setContext(self),this.setAnimationLoop=function(F){rt=F,ge.setAnimationLoop(F),F===null?ir.stop():ir.start()},ge.addEventListener("sessionstart",ei),ge.addEventListener("sessionend",Du),this.render=function(F,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(j),j=ge.getCamera()),F.isScene===!0&&F.onBeforeRender(b,F,j,C),m=Oe.get(F,y.length),m.init(j),y.push(m),H.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),Y.setFromProjectionMatrix(H,fi,j.reversedDepth),$=this.localClippingEnabled,te=ve.init(this.clippingPlanes,$),g=ie.get(F,w.length),g.init(),w.push(g),ge.enabled===!0&&ge.isPresenting===!0){const me=b.xr.getDepthSensingMesh();me!==null&&Cc(me,j,-1/0,b.sortObjects)}Cc(F,j,0,b.sortObjects),g.finish(),b.sortObjects===!0&&g.sort(k,W),De=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,De&&Ne.addToRenderList(g,F),this.info.render.frame++,te===!0&&ve.beginShadows();const Q=m.state.shadowsArray;Ue.render(Q,F,j),te===!0&&ve.endShadows(),this.info.autoReset===!0&&this.info.reset();const ee=g.opaque,q=g.transmissive;if(m.setupLights(),j.isArrayCamera){const me=j.cameras;if(q.length>0)for(let Te=0,Le=me.length;Te<Le;Te++){const Ae=me[Te];Uu(ee,q,F,Ae)}De&&Ne.render(F);for(let Te=0,Le=me.length;Te<Le;Te++){const Ae=me[Te];Lu(g,F,Ae,Ae.viewport)}}else q.length>0&&Uu(ee,q,F,j),De&&Ne.render(F),Lu(g,F,j);C!==null&&x===0&&(Me.updateMultisampleRenderTarget(C),Me.updateRenderTargetMipmap(C)),F.isScene===!0&&F.onAfterRender(b,F,j),Ee.resetDefaultState(),M=-1,S=null,y.pop(),y.length>0?(m=y[y.length-1],te===!0&&ve.setGlobalState(b.clippingPlanes,m.state.camera)):m=null,w.pop(),w.length>0?g=w[w.length-1]:g=null};function Cc(F,j,Q,ee){if(F.visible===!1)return;if(F.layers.test(j.layers)){if(F.isGroup)Q=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(j);else if(F.isLight)m.pushLight(F),F.castShadow&&m.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||Y.intersectsSprite(F)){ee&&pe.setFromMatrixPosition(F.matrixWorld).applyMatrix4(H);const Te=J.update(F),Le=F.material;Le.visible&&g.push(F,Te,Le,Q,pe.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||Y.intersectsObject(F))){const Te=J.update(F),Le=F.material;if(ee&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),pe.copy(F.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),pe.copy(Te.boundingSphere.center)),pe.applyMatrix4(F.matrixWorld).applyMatrix4(H)),Array.isArray(Le)){const Ae=Te.groups;for(let Ve=0,Ge=Ae.length;Ve<Ge;Ve++){const Be=Ae[Ve],Qe=Le[Be.materialIndex];Qe&&Qe.visible&&g.push(F,Te,Qe,Q,pe.z,Be)}}else Le.visible&&g.push(F,Te,Le,Q,pe.z,null)}}const me=F.children;for(let Te=0,Le=me.length;Te<Le;Te++)Cc(me[Te],j,Q,ee)}function Lu(F,j,Q,ee){const q=F.opaque,me=F.transmissive,Te=F.transparent;m.setupLightsView(Q),te===!0&&ve.setGlobalState(b.clippingPlanes,Q),ee&&se.viewport(R.copy(ee)),q.length>0&&qo(q,j,Q),me.length>0&&qo(me,j,Q),Te.length>0&&qo(Te,j,Q),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function Uu(F,j,Q,ee){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ee.id]===void 0&&(m.state.transmissionRenderTarget[ee.id]=new wr(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?Go:hi,minFilter:Sr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));const me=m.state.transmissionRenderTarget[ee.id],Te=ee.viewport||R;me.setSize(Te.z*b.transmissionResolutionScale,Te.w*b.transmissionResolutionScale);const Le=b.getRenderTarget(),Ae=b.getActiveCubeFace(),Ve=b.getActiveMipmapLevel();b.setRenderTarget(me),b.getClearColor(P),U=b.getClearAlpha(),U<1&&b.setClearColor(16777215,.5),b.clear(),De&&Ne.render(Q);const Ge=b.toneMapping;b.toneMapping=ji;const Be=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),m.setupLightsView(ee),te===!0&&ve.setGlobalState(b.clippingPlanes,ee),qo(F,Q,ee),Me.updateMultisampleRenderTarget(me),Me.updateRenderTargetMipmap(me),ae.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let ct=0,St=j.length;ct<St;ct++){const ht=j[ct],ut=ht.object,ze=ht.geometry,vt=ht.material,tt=ht.group;if(vt.side===an&&ut.layers.test(ee.layers)){const ln=vt.side;vt.side=Jt,vt.needsUpdate=!0,Nu(ut,Q,ee,ze,vt,tt),vt.side=ln,vt.needsUpdate=!0,Qe=!0}}Qe===!0&&(Me.updateMultisampleRenderTarget(me),Me.updateRenderTargetMipmap(me))}b.setRenderTarget(Le,Ae,Ve),b.setClearColor(P,U),Be!==void 0&&(ee.viewport=Be),b.toneMapping=Ge}function qo(F,j,Q){const ee=j.isScene===!0?j.overrideMaterial:null;for(let q=0,me=F.length;q<me;q++){const Te=F[q],Le=Te.object,Ae=Te.geometry,Ve=Te.group;let Ge=Te.material;Ge.allowOverride===!0&&ee!==null&&(Ge=ee),Le.layers.test(Q.layers)&&Nu(Le,j,Q,Ae,Ge,Ve)}}function Nu(F,j,Q,ee,q,me){F.onBeforeRender(b,j,Q,ee,q,me),F.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),q.onBeforeRender(b,j,Q,ee,F,me),q.transparent===!0&&q.side===an&&q.forceSinglePass===!1?(q.side=Jt,q.needsUpdate=!0,b.renderBufferDirect(Q,j,ee,q,F,me),q.side=Ki,q.needsUpdate=!0,b.renderBufferDirect(Q,j,ee,q,F,me),q.side=an):b.renderBufferDirect(Q,j,ee,q,F,me),F.onAfterRender(b,j,Q,ee,q,me)}function Yo(F,j,Q){j.isScene!==!0&&(j=xe);const ee=fe.get(F),q=m.state.lights,me=m.state.shadowsArray,Te=q.state.version,Le=ne.getParameters(F,q.state,me,j,Q),Ae=ne.getProgramCacheKey(Le);let Ve=ee.programs;ee.environment=F.isMeshStandardMaterial?j.environment:null,ee.fog=j.fog,ee.envMap=(F.isMeshStandardMaterial?Xe:je).get(F.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&F.envMap===null?j.environmentRotation:F.envMapRotation,Ve===void 0&&(F.addEventListener("dispose",le),Ve=new Map,ee.programs=Ve);let Ge=Ve.get(Ae);if(Ge!==void 0){if(ee.currentProgram===Ge&&ee.lightsStateVersion===Te)return Ou(F,Le),Ge}else Le.uniforms=ne.getUniforms(F),F.onBeforeCompile(Le,b),Ge=ne.acquireProgram(Le,Ae),Ve.set(Ae,Ge),ee.uniforms=Le.uniforms;const Be=ee.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(Be.clippingPlanes=ve.uniform),Ou(F,Le),ee.needsLights=kp(F),ee.lightsStateVersion=Te,ee.needsLights&&(Be.ambientLightColor.value=q.state.ambient,Be.lightProbe.value=q.state.probe,Be.directionalLights.value=q.state.directional,Be.directionalLightShadows.value=q.state.directionalShadow,Be.spotLights.value=q.state.spot,Be.spotLightShadows.value=q.state.spotShadow,Be.rectAreaLights.value=q.state.rectArea,Be.ltc_1.value=q.state.rectAreaLTC1,Be.ltc_2.value=q.state.rectAreaLTC2,Be.pointLights.value=q.state.point,Be.pointLightShadows.value=q.state.pointShadow,Be.hemisphereLights.value=q.state.hemi,Be.directionalShadowMap.value=q.state.directionalShadowMap,Be.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Be.spotShadowMap.value=q.state.spotShadowMap,Be.spotLightMatrix.value=q.state.spotLightMatrix,Be.spotLightMap.value=q.state.spotLightMap,Be.pointShadowMap.value=q.state.pointShadowMap,Be.pointShadowMatrix.value=q.state.pointShadowMatrix),ee.currentProgram=Ge,ee.uniformsList=null,Ge}function Fu(F){if(F.uniformsList===null){const j=F.currentProgram.getUniforms();F.uniformsList=Va.seqWithValue(j.seq,F.uniforms)}return F.uniformsList}function Ou(F,j){const Q=fe.get(F);Q.outputColorSpace=j.outputColorSpace,Q.batching=j.batching,Q.batchingColor=j.batchingColor,Q.instancing=j.instancing,Q.instancingColor=j.instancingColor,Q.instancingMorph=j.instancingMorph,Q.skinning=j.skinning,Q.morphTargets=j.morphTargets,Q.morphNormals=j.morphNormals,Q.morphColors=j.morphColors,Q.morphTargetsCount=j.morphTargetsCount,Q.numClippingPlanes=j.numClippingPlanes,Q.numIntersection=j.numClipIntersection,Q.vertexAlphas=j.vertexAlphas,Q.vertexTangents=j.vertexTangents,Q.toneMapping=j.toneMapping}function Fp(F,j,Q,ee,q){j.isScene!==!0&&(j=xe),Me.resetTextureUnits();const me=j.fog,Te=ee.isMeshStandardMaterial?j.environment:null,Le=C===null?b.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ls,Ae=(ee.isMeshStandardMaterial?Xe:je).get(ee.envMap||Te),Ve=ee.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Ge=!!Q.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Be=!!Q.morphAttributes.position,Qe=!!Q.morphAttributes.normal,ct=!!Q.morphAttributes.color;let St=ji;ee.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(St=b.toneMapping);const ht=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,ut=ht!==void 0?ht.length:0,ze=fe.get(ee),vt=m.state.lights;if(te===!0&&($===!0||F!==S)){const Xt=F===S&&ee.id===M;ve.setState(ee,F,Xt)}let tt=!1;ee.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==vt.state.version||ze.outputColorSpace!==Le||q.isBatchedMesh&&ze.batching===!1||!q.isBatchedMesh&&ze.batching===!0||q.isBatchedMesh&&ze.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&ze.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&ze.instancing===!1||!q.isInstancedMesh&&ze.instancing===!0||q.isSkinnedMesh&&ze.skinning===!1||!q.isSkinnedMesh&&ze.skinning===!0||q.isInstancedMesh&&ze.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&ze.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&ze.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&ze.instancingMorph===!1&&q.morphTexture!==null||ze.envMap!==Ae||ee.fog===!0&&ze.fog!==me||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ve.numPlanes||ze.numIntersection!==ve.numIntersection)||ze.vertexAlphas!==Ve||ze.vertexTangents!==Ge||ze.morphTargets!==Be||ze.morphNormals!==Qe||ze.morphColors!==ct||ze.toneMapping!==St||ze.morphTargetsCount!==ut)&&(tt=!0):(tt=!0,ze.__version=ee.version);let ln=ze.currentProgram;tt===!0&&(ln=Yo(ee,j,q));let zr=!1,un=!1,Xs=!1;const xt=ln.getUniforms(),En=ze.uniforms;if(se.useProgram(ln.program)&&(zr=!0,un=!0,Xs=!0),ee.id!==M&&(M=ee.id,un=!0),zr||S!==F){se.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),xt.setValue(B,"projectionMatrix",F.projectionMatrix),xt.setValue(B,"viewMatrix",F.matrixWorldInverse);const Qt=xt.map.cameraPosition;Qt!==void 0&&Qt.setValue(B,Z.setFromMatrixPosition(F.matrixWorld)),re.logarithmicDepthBuffer&&xt.setValue(B,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&xt.setValue(B,"isOrthographic",F.isOrthographicCamera===!0),S!==F&&(S=F,un=!0,Xs=!0)}if(q.isSkinnedMesh){xt.setOptional(B,q,"bindMatrix"),xt.setOptional(B,q,"bindMatrixInverse");const Xt=q.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),xt.setValue(B,"boneTexture",Xt.boneTexture,Me))}q.isBatchedMesh&&(xt.setOptional(B,q,"batchingTexture"),xt.setValue(B,"batchingTexture",q._matricesTexture,Me),xt.setOptional(B,q,"batchingIdTexture"),xt.setValue(B,"batchingIdTexture",q._indirectTexture,Me),xt.setOptional(B,q,"batchingColorTexture"),q._colorsTexture!==null&&xt.setValue(B,"batchingColorTexture",q._colorsTexture,Me));const Tn=Q.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&he.update(q,Q,ln),(un||ze.receiveShadow!==q.receiveShadow)&&(ze.receiveShadow=q.receiveShadow,xt.setValue(B,"receiveShadow",q.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(En.envMap.value=Ae,En.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&j.environment!==null&&(En.envMapIntensity.value=j.environmentIntensity),un&&(xt.setValue(B,"toneMappingExposure",b.toneMappingExposure),ze.needsLights&&Op(En,Xs),me&&ee.fog===!0&&ue.refreshFogUniforms(En,me),ue.refreshMaterialUniforms(En,ee,N,D,m.state.transmissionRenderTarget[F.id]),Va.upload(B,Fu(ze),En,Me)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Va.upload(B,Fu(ze),En,Me),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&xt.setValue(B,"center",q.center),xt.setValue(B,"modelViewMatrix",q.modelViewMatrix),xt.setValue(B,"normalMatrix",q.normalMatrix),xt.setValue(B,"modelMatrix",q.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){const Xt=ee.uniformsGroups;for(let Qt=0,Ac=Xt.length;Qt<Ac;Qt++){const rr=Xt[Qt];Ye.update(rr,ln),Ye.bind(rr,ln)}}return ln}function Op(F,j){F.ambientLightColor.needsUpdate=j,F.lightProbe.needsUpdate=j,F.directionalLights.needsUpdate=j,F.directionalLightShadows.needsUpdate=j,F.pointLights.needsUpdate=j,F.pointLightShadows.needsUpdate=j,F.spotLights.needsUpdate=j,F.spotLightShadows.needsUpdate=j,F.rectAreaLights.needsUpdate=j,F.hemisphereLights.needsUpdate=j}function kp(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return x},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(F,j,Q){const ee=fe.get(F);ee.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),fe.get(F.texture).__webglTexture=j,fe.get(F.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:Q,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,j){const Q=fe.get(F);Q.__webglFramebuffer=j,Q.__useDefaultFramebuffer=j===void 0};const Bp=B.createFramebuffer();this.setRenderTarget=function(F,j=0,Q=0){C=F,I=j,x=Q;let ee=!0,q=null,me=!1,Te=!1;if(F){const Ae=fe.get(F);if(Ae.__useDefaultFramebuffer!==void 0)se.bindFramebuffer(B.FRAMEBUFFER,null),ee=!1;else if(Ae.__webglFramebuffer===void 0)Me.setupRenderTarget(F);else if(Ae.__hasExternalTextures)Me.rebindTextures(F,fe.get(F.texture).__webglTexture,fe.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){const Be=F.depthTexture;if(Ae.__boundDepthTexture!==Be){if(Be!==null&&fe.has(Be)&&(F.width!==Be.image.width||F.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Me.setupDepthRenderbuffer(F)}}const Ve=F.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Te=!0);const Ge=fe.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(Ge[j])?q=Ge[j][Q]:q=Ge[j],me=!0):F.samples>0&&Me.useMultisampledRTT(F)===!1?q=fe.get(F).__webglMultisampledFramebuffer:Array.isArray(Ge)?q=Ge[Q]:q=Ge,R.copy(F.viewport),_.copy(F.scissor),E=F.scissorTest}else R.copy(G).multiplyScalar(N).floor(),_.copy(K).multiplyScalar(N).floor(),E=V;if(Q!==0&&(q=Bp),se.bindFramebuffer(B.FRAMEBUFFER,q)&&ee&&se.drawBuffers(F,q),se.viewport(R),se.scissor(_),se.setScissorTest(E),me){const Ae=fe.get(F.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ae.__webglTexture,Q)}else if(Te){const Ae=j;for(let Ve=0;Ve<F.textures.length;Ve++){const Ge=fe.get(F.textures[Ve]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ve,Ge.__webglTexture,Q,Ae)}}else if(F!==null&&Q!==0){const Ae=fe.get(F.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ae.__webglTexture,Q)}M=-1},this.readRenderTargetPixels=function(F,j,Q,ee,q,me,Te,Le=0){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=fe.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Te!==void 0&&(Ae=Ae[Te]),Ae){se.bindFramebuffer(B.FRAMEBUFFER,Ae);try{const Ve=F.textures[Le],Ge=Ve.format,Be=Ve.type;if(!re.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!re.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=F.width-ee&&Q>=0&&Q<=F.height-q&&(F.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Le),B.readPixels(j,Q,ee,q,ke.convert(Ge),ke.convert(Be),me))}finally{const Ve=C!==null?fe.get(C).__webglFramebuffer:null;se.bindFramebuffer(B.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(F,j,Q,ee,q,me,Te,Le=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=fe.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Te!==void 0&&(Ae=Ae[Te]),Ae)if(j>=0&&j<=F.width-ee&&Q>=0&&Q<=F.height-q){se.bindFramebuffer(B.FRAMEBUFFER,Ae);const Ve=F.textures[Le],Ge=Ve.format,Be=Ve.type;if(!re.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!re.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qe=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Qe),B.bufferData(B.PIXEL_PACK_BUFFER,me.byteLength,B.STREAM_READ),F.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Le),B.readPixels(j,Q,ee,q,ke.convert(Ge),ke.convert(Be),0);const ct=C!==null?fe.get(C).__webglFramebuffer:null;se.bindFramebuffer(B.FRAMEBUFFER,ct);const St=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await qm(B,St,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Qe),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,me),B.deleteBuffer(Qe),B.deleteSync(St),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,j=null,Q=0){const ee=Math.pow(2,-Q),q=Math.floor(F.image.width*ee),me=Math.floor(F.image.height*ee),Te=j!==null?j.x:0,Le=j!==null?j.y:0;Me.setTexture2D(F,0),B.copyTexSubImage2D(B.TEXTURE_2D,Q,0,0,Te,Le,q,me),se.unbindTexture()};const zp=B.createFramebuffer(),Vp=B.createFramebuffer();this.copyTextureToTexture=function(F,j,Q=null,ee=null,q=0,me=null){me===null&&(q!==0?(Do("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),me=q,q=0):me=0);let Te,Le,Ae,Ve,Ge,Be,Qe,ct,St;const ht=F.isCompressedTexture?F.mipmaps[me]:F.image;if(Q!==null)Te=Q.max.x-Q.min.x,Le=Q.max.y-Q.min.y,Ae=Q.isBox3?Q.max.z-Q.min.z:1,Ve=Q.min.x,Ge=Q.min.y,Be=Q.isBox3?Q.min.z:0;else{const Tn=Math.pow(2,-q);Te=Math.floor(ht.width*Tn),Le=Math.floor(ht.height*Tn),F.isDataArrayTexture?Ae=ht.depth:F.isData3DTexture?Ae=Math.floor(ht.depth*Tn):Ae=1,Ve=0,Ge=0,Be=0}ee!==null?(Qe=ee.x,ct=ee.y,St=ee.z):(Qe=0,ct=0,St=0);const ut=ke.convert(j.format),ze=ke.convert(j.type);let vt;j.isData3DTexture?(Me.setTexture3D(j,0),vt=B.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(Me.setTexture2DArray(j,0),vt=B.TEXTURE_2D_ARRAY):(Me.setTexture2D(j,0),vt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,j.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,j.unpackAlignment);const tt=B.getParameter(B.UNPACK_ROW_LENGTH),ln=B.getParameter(B.UNPACK_IMAGE_HEIGHT),zr=B.getParameter(B.UNPACK_SKIP_PIXELS),un=B.getParameter(B.UNPACK_SKIP_ROWS),Xs=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,ht.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ht.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Ve),B.pixelStorei(B.UNPACK_SKIP_ROWS,Ge),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Be);const xt=F.isDataArrayTexture||F.isData3DTexture,En=j.isDataArrayTexture||j.isData3DTexture;if(F.isDepthTexture){const Tn=fe.get(F),Xt=fe.get(j),Qt=fe.get(Tn.__renderTarget),Ac=fe.get(Xt.__renderTarget);se.bindFramebuffer(B.READ_FRAMEBUFFER,Qt.__webglFramebuffer),se.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ac.__webglFramebuffer);for(let rr=0;rr<Ae;rr++)xt&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,fe.get(F).__webglTexture,q,Be+rr),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,fe.get(j).__webglTexture,me,St+rr)),B.blitFramebuffer(Ve,Ge,Te,Le,Qe,ct,Te,Le,B.DEPTH_BUFFER_BIT,B.NEAREST);se.bindFramebuffer(B.READ_FRAMEBUFFER,null),se.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(q!==0||F.isRenderTargetTexture||fe.has(F)){const Tn=fe.get(F),Xt=fe.get(j);se.bindFramebuffer(B.READ_FRAMEBUFFER,zp),se.bindFramebuffer(B.DRAW_FRAMEBUFFER,Vp);for(let Qt=0;Qt<Ae;Qt++)xt?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Tn.__webglTexture,q,Be+Qt):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Tn.__webglTexture,q),En?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Xt.__webglTexture,me,St+Qt):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Xt.__webglTexture,me),q!==0?B.blitFramebuffer(Ve,Ge,Te,Le,Qe,ct,Te,Le,B.COLOR_BUFFER_BIT,B.NEAREST):En?B.copyTexSubImage3D(vt,me,Qe,ct,St+Qt,Ve,Ge,Te,Le):B.copyTexSubImage2D(vt,me,Qe,ct,Ve,Ge,Te,Le);se.bindFramebuffer(B.READ_FRAMEBUFFER,null),se.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else En?F.isDataTexture||F.isData3DTexture?B.texSubImage3D(vt,me,Qe,ct,St,Te,Le,Ae,ut,ze,ht.data):j.isCompressedArrayTexture?B.compressedTexSubImage3D(vt,me,Qe,ct,St,Te,Le,Ae,ut,ht.data):B.texSubImage3D(vt,me,Qe,ct,St,Te,Le,Ae,ut,ze,ht):F.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,me,Qe,ct,Te,Le,ut,ze,ht.data):F.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,me,Qe,ct,ht.width,ht.height,ut,ht.data):B.texSubImage2D(B.TEXTURE_2D,me,Qe,ct,Te,Le,ut,ze,ht);B.pixelStorei(B.UNPACK_ROW_LENGTH,tt),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ln),B.pixelStorei(B.UNPACK_SKIP_PIXELS,zr),B.pixelStorei(B.UNPACK_SKIP_ROWS,un),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Xs),me===0&&j.generateMipmaps&&B.generateMipmap(vt),se.unbindTexture()},this.initRenderTarget=function(F){fe.get(F).__webglFramebuffer===void 0&&Me.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?Me.setTextureCube(F,0):F.isData3DTexture?Me.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?Me.setTexture2DArray(F,0):Me.setTexture2D(F,0),se.unbindTexture()},this.resetState=function(){I=0,x=0,C=null,se.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}}const Rt=(i=0,e=0,t=0)=>new z(i,e,t),Vi=(i,e,t)=>Rt(Math.sin(i)*e,t,Math.cos(i)*e),Fs=Math.PI*2;function S0(i){return()=>((i=Math.imul(i,1664525)+1013904223|0)>>>0)/4294967296}function jy(){const i=[],e=[],t=[];function n(o,a,l,c,u=null){const f=a.clone().sub(o).cross(l.clone().sub(o)).normalize();u&&f.dot(o.clone().sub(u))<0&&([a,l]=[l,a],f.negate());for(const d of[o,a,l])i.push(d.x,d.y,d.z),e.push(c.r,c.g,c.b),t.push(f.x,f.y,f.z)}function r(o,a,l,c){let u;const f=o.at(-1).clone().sub(o[0]).normalize(),d=f.clone().cross(Math.abs(f.x)<.9?Rt(1,0,0):Rt(0,0,1)).normalize(),h=f.clone().cross(d),v=Array.from({length:l},(p,g)=>d.clone().multiplyScalar(Math.cos(Fs*g/l)).addScaledVector(h,Math.sin(Fs*g/l)));for(let p=0;p<o.length;p++){const g=v.map(m=>o[p].clone().addScaledVector(m,a[p]));if(p)for(let m=0;m<l;m++){const w=(m+1)%l,y=c.clone().multiplyScalar((m%3===1?.82:1)*(p===1?.76:1));n(u[m],u[w],g[m],y),n(g[m],u[w],g[w],y)}u=g}}function s(){const o=new et;return o.setAttribute("position",new we(i,3)),o.setAttribute("normal",new we(t,3)),o.setAttribute("color",new we(e,3)),o.computeBoundingSphere(),o}return{face:n,stem:r,geometry:s}}const gd=[[5469765,9612628],[4679494,8624209],[5732684,10727264],[7241546,11713385],[4612169,9217635],[5533242,9940293],[2637622,5731145],[3493441,7571544],[4546616,9611850],[4544049,8229702]],b0=new Hs(1,0),qy=Array.from({length:b0.attributes.position.count},(i,e)=>Rt().fromBufferAttribute(b0.attributes.position,e));b0.dispose();function Yy(i,e){const{face:t,stem:n,geometry:r}=jy(),s=S0(i*2481+124),o=S0(i*373+14916),[a,l]=gd[i].map(d=>new Ie(d)),c=new Ie(i>=8?9794387:6771006),u=i>=6&&i<8;function f(d,h,v,p,g){const m=a.clone().lerp(l,g),w=s()*Fs,y=qy.map(b=>b.clone().applyAxisAngle(Rt(0,1,0),w).multiply(Rt(h,v,p)).multiplyScalar(1+.12*Math.sin(23*b.x+39*b.y+5*b.z+w)).add(d));for(let b=0;b<y.length;b+=3){const A=y[b],I=y[b+1],x=y[b+2],C=((A.y+I.y+x.y)/3-d.y)/v,M=m.clone().lerp(l,Math.max(C,0)*.45).multiplyScalar((.88+s()*.16)*(.98+C*.28));if(t(A,I,x,M,d),e&&o()<.47&&C>-.55){const S=A.clone().lerp(I,.5).lerp(x,.23),R=S.clone().sub(d).multiplyScalar(.37),_=S.clone().add(R),E=Rt(h*(o()-.5),v*.29,p*(o()-.5)),P=S.clone().sub(E),U=S.clone().add(E),T=M.clone().lerp(l,.27);t(P,U,_,T,d)}}}if(i>=8){const d=i===8?.26:-.14,h=m=>Rt(d*m*m,m,.06*Math.sin(m*4)),v=e?14:3,p=Array.from({length:v+1},(m,w)=>h(.92*w/v-.014));n(p,p.map((m,w)=>w===0?.112:.074-.027*w/v+w%2*.007),e?7:4,c);const g=h(.898);for(let m=0;m<15;m++){const w=m*2.4,y=(1-.46*m/15)*(.92+s()*.21),b=.13+m/15*.09,A=.32-.24*m/15,I=a.clone().lerp(l,(m+s())/16);let x=g,C=g,M=g;const S=e?7:3;for(let R=1;R<=S;R++){const _=R/S,E=g.clone().add(Vi(w,y*_,b*_-A*_*_)),P=.185*Math.sin(_*Math.PI)**.72,U=Vi(w+Math.PI/2,P,0),T=E.clone().sub(U),D=E.clone().add(U);T.y-=P*.15,D.y-=P*.19;const N=I.clone().multiplyScalar(.64+.54*_);e?(R>1&&(t(x,M,T,N,g),t(M,C,D,N,g)),R<S&&(t(M,E,T,N,g),t(M,D,E,N,g))):(R>1&&t(x,C,T,N,g),R<S&&t(C,D,T,N,g)),x=T,C=D,M=E}}}else if(u){const d=i===6?.36:.48,h=Rt(.032,.79,-.02);n([Rt(0,-.035),h],[.073,.024],5,c);for(let v=0;v<6;v++){const p=d*[.82,1,.95,.85,.66,.38][v];f(Vi(v*1.4,.04,.308+v*.108),p,v===5?.166:.19,p*.93,.1+.087*v)}if(e)for(let v=0;v<14;v++){const p=v/14;f(Vi(v*2.4,d*.73*(1-.48*p),.26+.57*p),d*.49,.116,d*.44,.15+.44*p)}}else{const d=Vi(s()*Fs,.105,.365);e?n([Rt(0,-.04),Rt(0,.045),d.clone().multiplyScalar(.53),d,Rt(.01,.69,0)],[.166,.107,.082,.078,.03],7,c):n([Rt(0,-.035),Rt(.02,.65,0)],[.108,.046],5,c);const h=[],v=[1,.93,.95,1.05,.82,1.07][i];for(let p=0;p<6;p++){const g=p*2.4+.18*s(),m=Vi(g,(.39+s()*.25)*v,.52+.16*s());if(e){const w=d.clone().lerp(m,.52);w.y-=.012+.08*s(),n([d,w,m],[.052,.036,.018],4,c)}else s();h.push([m,(.43+s()*.16)*v,.154+s()*.066,(.4+s()*.13)*v,.1+s()*.34])}h.push([Rt(0,.72,0),.64*v,.261,.68*v,.58]);for(const p of h)f(...p);if(e)for(let p=0;p<16;p++){const g=p*2.4,m=v*(.45+s()*.38),w=.52+s()*.33;f(Vi(g,m*(w>.753?.7:1),w),.19+s()*.16,.075+s()*.08,.25+s()*.09,.15+(w-.51)*1.9)}}return r()}function Jy(){const i=[0,0,0],e=[1,1,1,.59],t=[];for(let r=0;r<2;r++)for(let s=0;s<10;s++){const o=Vi(s*Fs/10,r?1:.24,0);i.push(o.x,0,o.z),e.push(1,1,1,r?0:.25);const a=1+s,l=1+(s+1)%10;r?t.push(a,a+10,l,l,a+10,l+10):t.push(0,a,l)}const n=new et;return n.setAttribute("position",new we(i,3)),n.setAttribute("color",new we(e,4)),n.setIndex(t),n}function Ky(i,e,t){const n=new Sc({vertexColors:!0,side:an});n.onBeforeCompile=c=>{c.vertexShader=`varying vec3 branchWS;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
branchWS=(instanceMatrix*vec4(position,1.)).xyz;`),c.fragmentShader=`varying vec3 branchWS;
`+c.fragmentShader.replace("#include <color_fragment>",`
     #include <color_fragment>
     vec3 p=branchWS;
     vec3 cell=floor(p*vec3(10.,13.,10.));
     vec3 v=fract(cell*vec3(.1031,.1030,.0973));
     v+=dot(v,v.zyx+33.33);
     float speck=fract((v.x+v.y)*v.z);
     float fade=1.-smoothstep(15.,53.,distance(p,cameraPosition));
     if(diffuseColor.g>diffuseColor.r){
       float shade=sin(p.x*6.+p.z*3.)*sin(p.z*4.+p.y*6.);
       diffuseColor.rgb*=1.+fade*((speck-.5)*.39+.21*shade);
     }else diffuseColor.rgb*=1.+fade*(sin(p.x*93.+p.z*72.+sin(p.y*3.1))*.093+.21*(speck-.5));
    `)};const r=gd.map(()=>[]),s=Rt(0,1,0),o=new No(Jy(),new Ur({color:1516825,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexColors:!0}),Math.max(1,e.length));o.frustumCulled=!1,o.name="Tree contact shade";for(const[c,u,f,d,h]of e){if(![c,u,f,d,h].every(Number.isFinite)||h<=0||d<=0)continue;const v=-u;if(Math.hypot(c-44.95,v-202.13)<.4||Math.hypot(c-37.45,v-236.63)<.4)continue;const p=S0(Math.imul(Math.round(c*100),83492791)^Math.imul(Math.round(v*100),19349663)),g=p(),m=c>16&&c<184&&(v>180&&v<210||v>268&&v<294)?Math.floor(p()*6):d>8&&g<.068?8+(p()>.5?1:0):d>5&&g<.264?6+(p()>.5?1:0):Math.floor(p()*6),w=new wt().setFromAxisAngle(s,p()*Fs),y=m<6&&d>7.5?h*1.12:h,b=new $e().compose(Rt(c,f,v),w,Rt(y,d,y*(.89+p()*.18))),A=Math.min(h*.53,1.3),I=new $e().makeScale(A,1,A);if(t){const C=(M,S)=>gc.clamp((t(c+M,v+S)-t(c-M,v-S))*.5||0,-.2,.2);I.elements[1]=C(A,0),I.elements[9]=C(0,A)}I.setPosition(c,f+.052,v);const x=new Ie().setRGB(.86+p()*.29,.87+p()*.26,.77+p()*.34);r[m].push({x:c,z:v,matrix:b,shadow:I,tint:x,near:!1})}const a=[];for(const[c,u]of r.entries()){if(!u.length)continue;const f=[!1,!0].map(d=>{const h=new No(Yy(c,d),n,u.length);return h.name="Danville grove "+c+(d?" near":" far"),h.castShadow=h.receiveShadow=!0,h.instanceMatrix.setUsage(vs),h.frustumCulled=!1,i.add(h),h});a.push({rows:u,meshes:f})}i.add(o);function l(c,u){o.count=0;for(const{rows:f,meshes:d}of a){for(const h of d)h.count=0;for(const h of f){const v=(h.x-c)**2+(h.z-u)**2;if(v>262**2)continue;h.near=v<(h.near?66:59)**2;const p=d[h.near?1:0];p.setMatrixAt(p.count,h.matrix),p.setColorAt(p.count++,h.tint),v<95**2&&o.setMatrixAt(o.count++,h.shadow)}for(const h of d)h.visible=h.count>0,h.visible&&(h.instanceMatrix.needsUpdate=!0,h.instanceColor.needsUpdate=!0)}o.instanceMatrix.needsUpdate=!0}return l(0,0),l}function Zy(i,e){const t=new Gs({color:2769721,metalness:.28,roughness:.58}),n=new Map,r=new Map;function s(l,c,u,f,d,h=t){const v=f+":"+d;n.has(v)||n.set(v,new di(f*.88,f,d,10));const p=new gt(n.get(v),h);p.position.set(l,c+d/2,u),p.castShadow=!0,i.add(p)}function o(l,c,u,f,d){if(!r.has(d)){const v=document.createElement("canvas");v.width=512,v.height=96;const p=v.getContext("2d");p.fillStyle="#195642",p.fillRect(0,0,512,96),p.lineWidth=5,p.strokeStyle="#ede9d9",p.strokeRect(5,5,502,86),p.fillStyle="#fffdf0",p.textAlign="center",p.font="bold 65px Arial",p.fillText(d,256,71,471);const g=new cu(v);g.colorSpace=Yt,g.anisotropy=4,r.set(d,new Ur({map:g}))}const h=new gt(a,r.get(d));h.rotation.y=f,h.position.set(l+.053*Math.sin(f),c,u+.053*Math.cos(f)),i.add(h)}const a=new Zn(1.47,.276);for(const[l,c,u,f]of[[30.3,188.25,"Provence Rd","Café Ct"],[121.85,184.9,"Provence Rd","Lyon Ct"],[193.3,185.5,"Provence Rd","Shelterwood Ct"],[22.4,288.8,"Shelterwood Ln","Shelterwood Pl"],[101,287.7,"Shelterwood Ln","Ogawa Ct"],[192.7,286.2,"Shelterwood Ln","Shelterwood Dr"]]){const d=e(l,c);s(l,d-.24,c,.053,3.37),s(l,d-.18,c,.13,.43),s(l,d+3.1,c,.082,.074);for(const h of[0,Math.PI])o(l,d+2.965,c,h,u),o(l,d+2.67,c,h+Math.PI/2,f)}}function Qy(i,e){const t=[],n=[];let r=491573;function s(){return r=Math.imul(r,1664525)+1013904223>>>0,r/4294967296}const o=(p,g,m)=>new z(p,g,m);function a(p,g,m,w){for(const y of[p,g,m])t.push(y.x,y.y,y.z),n.push(w.r,w.g,w.b)}function l(p,g,m,w,y,b=4){const A=g.clone().sub(p).normalize(),I=A.clone().cross(Math.abs(A.x)>.9?o(0,1,0):o(1,0,0)).normalize(),x=A.clone().cross(I);function C(M){return I.clone().multiplyScalar(Math.sin(M*6.283/b)).addScaledVector(x,Math.cos(M*6.283/b))}for(let M=0;M<b;M++){const S=C(M),R=C(M+1),_=p.clone().addScaledVector(S,m),E=p.clone().addScaledVector(R,m),P=g.clone().addScaledVector(S,w),U=g.clone().addScaledVector(R,w);a(_,E,P,y),a(P,E,U,y)}}function c(p,g,m,w,y){const b=o((s()-.5)*.28,.085,(s()-.5)*.28),A=p.clone().addScaledVector(g,m);if(l(p,A,w,w*.68,new Ie(y>4?7496788:5326139),y>3?6:3),y<1)return;const I=s()*Math.PI*2;for(let x=0;x<(y>3?3:2);x++){const C=I+x*2.555,M=o(Math.cos(C),.14+s()*.52,Math.sin(C)),S=g.clone().addScaledVector(M,x===0?.22:.65+s()*.53).add(b).normalize();c(A,S,m*(x===0?.84:.58+s()*.21),w*(x===0?.67:.49),y-1)}}const u=43.47,f=203.96;c(o(u,e(u,f)-.19,f),o(-.145,1,.02),2.24,.205,7),c(o(u-.318,e(u,f)+2.01,f),o(-.78,.79,.074),1.85,.107,6);const d=new Hs(1,0);for(const[p,g,m]of[[21.65,231,15.78],[24.3,232.8,17.61],[25.88,232.5,18.66],[33.5,234,20.84],[35.87,236.63,21.03],[38.29,234,20.35],[40.45,234,20.95],[42.96,233,18.84],[50,232,15.71]]){const w=e(p,g);l(o(p,w-.2,g),o(p,w+m,g),.27,.023,new Ie(5522228),6);for(let y=0;y<132;y++){const b=y*2.39,A=(1-y/187)*1.68*(.53+.69*s()),I=Math.cos(b),x=Math.sin(b),C=o(p,w+m*(.21+.00598*y),g),M=C.clone().add(o(I*A,A*(s()-.38),x*A));l(C,M,.052,.023,new Ie(4602410),3);const S=.46+s()*.67,R=Array.from({length:60},(E,P)=>new z().fromBufferAttribute(d.attributes.position,P).multiply(o(.28+A*.28,.52+s()*.29,.23+A*.23)).multiplyScalar(S).add(M)),_=new Ie(1522738).lerp(new Ie(5401667),.14+s()*.68);for(let E=0;E<60;E+=3)a(R[E],R[E+1],R[E+2],_.clone().multiplyScalar(.82+s()*.31))}}d.dispose();const h=new et;h.setAttribute("position",new we(t,3)),h.setAttribute("color",new we(n,3)),h.computeVertexNormals();const v=new gt(h,new Sc({side:an,vertexColors:!0}));v.castShadow=v.receiveShadow=!0,i.add(v)}const eM=[{name:"Casablanca Court",x:-136,z:-128,yaw:1.045},{name:"Shelterwood Lane",x:18,z:281.5,yaw:-1.58},{name:"Provence Road",x:35.55,z:193.37,yaw:3.234,pitch:.087,fov:45.5},{name:"Freesia Court",x:-189.5,z:-262,yaw:.21},{name:"Lily Court",x:-120,z:-303,yaw:-1.56},{name:"Campus plaza",x:117,z:-319,yaw:2.25,roam:!0}],eh=gc.clamp,tM=(...i)=>new z(...i),fl=Array.from({length:256},(i,e)=>Math.round(255*(e<11?e/255/12.92:((e/255+.055)/1.055)**2.4)));async function nM(i,e,t){const n=await fetch("./valley.dat?v=2.1");if(!n.ok)throw Error("Map unavailable");const r=new Uint8Array(await new Response(n.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),s=new DataView(r.buffer).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(r.subarray(4,4+s)));let a=4+s;function l(M){const S=r.subarray(a,a+M);return a+=M,S}const c=new Int16Array(l(505*739*2).slice().buffer),u=l(2016*2952/8).slice();function f(M,S){const R=eh(M+252,0,503.999),_=eh(369-S,0,737.999),E=R|0,P=_|0,U=R-E,T=_-P,D=E+P*505;return((c[D]*(1-U)+c[D+1]*U)*(1-T)+(c[D+505]*(1-U)+c[D+506]*U)*T)/1e3}function d(M,S){if(Math.abs(M+.0118*S)>245||Math.abs(S-.0118*M)>363)return!0;const R=Math.floor((M+252)*4)+2016*Math.floor((369-S)*4);return!!(u[R>>3]&128>>(R&7))}function h(M,S,R,_){const E=Math.hypot(R-M,_-S),P=Math.ceil(E*4);for(let U=1;U<=P;U++)if(d(M+(R-M)*U/P,S+(_-S)*U/P))return!1;return!0}const v=[],p=iM(i),g=new Sc({vertexColors:!0,side:an,flatShading:!0});g.onBeforeCompile=M=>{M.vertexShader=`varying vec3 positionWS;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
positionWS = position;`),M.fragmentShader=`varying vec3 positionWS;
`+M.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec3 p = positionWS;
   vec3 hashPoint = fract(floor(vec3(gl_FragCoord.xy,10.)) * vec3(.1031,.1030,.0973));
   hashPoint += dot(hashPoint, hashPoint.yzx + 33.33);
   float grain = fract((hashPoint.x+hashPoint.y)*hashPoint.z);
   float fade = 1.-smoothstep(14.,49.,distance(cameraPosition,p));
   vec3 paint=diffuseColor.rgb;
   vec3 N=normalize(cross(dFdx(p),dFdy(p)));
   float slope=abs(N.y);
   vec2 block=vec2(p.x+p.z*.012,p.z-p.x*.012);
   if(slope>.92 && distance(paint,vec3(.133,.129,.129))<.006){
     // Asphalt aggregate, patches and slight fading along the street edge.
     float crossStreet= p.z>244.?281.54-.01178*(p.x-15.):p.x>114.?192.+.009*(p.x-114.):195.69-.0366*(p.x-23.);
     float kerb=abs(p.z-crossStreet);
     float strip=1.-smoothstep(.1,.48,abs(kerb-4.22));
     float wear=1.-smoothstep(.03,.4,abs(abs(kerb-2.12)-.74));
     float corridor=smoothstep(16.,26.,p.x)*(1.-smoothstep(189.,196.,p.x));
     diffuseColor.rgb*=vec3(.875,.94,1.01)*(.96+.08*sin(p.x*.5+sin(p.z*.8))*sin(p.z*.6)+fade*(grain-.5)*.31+(.22*strip-.056*wear)*corridor);
   }
   if(slope>.92&&(distance(paint,vec3(.592,.545,.447))<.016||distance(paint,vec3(.52,.497,.431))<.009)){
     float u=p.z>155.&&p.z<302.&&p.x>-33.&&p.x<204.?block.x:block.y;
     float join=abs(fract(u/1.54)-.5)*1.54;
     diffuseColor.rgb*=1.-fade*.31*(1.-smoothstep(.003,.009+fwidth(u)*.62,join));
   }
   if(slope<.15&&paint.b>paint.r*1.42&&paint.b>paint.g*1.08&&paint.r<.128){
     // Cool window reflections with a brighter upper sky and a tree line.
     vec3 refl=reflect(normalize(p-cameraPosition),N);
     float horizon=smoothstep(.03,.51,refl.y+.054*sin(31.*refl.x+26.*refl.z));
     diffuseColor.rgb*=.63+.67*horizon;
     diffuseColor.rgb+=vec3(.08,.135,.195)*horizon+vec3(.009,.028,.043);
   }
   if(slope>.63&&slope<.982&&((paint.r>paint.g*1.24&&paint.b<paint.g*.96)||distance(paint,vec3(.08,.083,.094))<.013)){
     vec2 along=normalize(N.xz);
     float row=dot(p.xz,along)*3.35;
     float ridge=dot(p.xz,vec2(-along.y,along.x))*34.;
     diffuseColor.rgb*=1.+fade*(.124*cos(ridge)-.23*smoothstep(.89,1.,fract(row)));
   }
   float soil = sin(p.z*.53+p.x*.28)*sin(p.x*.87+p.z*.14);
   diffuseColor.rgb *= 1. + (grain-.5)*.048*fade+soil*.025;
   if(diffuseColor.g > diffuseColor.r*1.18 && diffuseColor.b < diffuseColor.g*.42){
    diffuseColor.rgb *= vec3(.90,.98,.81)*(1. + soil*.11 + sin(p.x*.38)*sin(p.z*.14)*.095 + (grain-.5)*.17*fade);
    if(slope>.95){
      vec2 lawn=p.xz+sin(p.zx*.91)*.15;
      float clumps=sin(lawn.x*7.5+.3*sin(p.z*5.))*cos(lawn.y*6.6+.8*cos(p.x*4.));
      float edges=sin(lawn.x*23.8+lawn.y*7.)*sin(lawn.y*27.2+sin(p.x*10.));
      diffuseColor.rgb*=.98+fade*(clumps*.064+edges*.043+(grain-.5)*.39);
    }
   }
   if(slope>.98 && paint.r>.41 && abs(paint.r-paint.g)<.092 && paint.r-paint.b<.17)
     diffuseColor.rgb*=1.+fade*(.17*(grain-.5)+.06*sin(p.x*3.+cos(p.z))*sin(p.z*2.));
   if(slope<.18 && paint.r>.78 && paint.b>.52)
     diffuseColor.rgb*=1.+(grain-.5)*.075*fade;
   `)};let m=0;for(const[M,S,R,_,E,P]of o.tiles){const U=l(18*E),T=new Int16Array(U.buffer,U.byteOffset%2?0:U.byteOffset,U.byteOffset%2?0:9*E),D=T.length?T:new Int16Array(U.slice().buffer),N=l(E*3),k=new Float32Array(E*9),W=new Uint8Array(E*9);let G=0,K=0,V=0;const Y=_/1e3,te=E*3;for(let Z=0;Z<te;Z++){G=G+D[Z]<<16>>16,K=K+D[te+Z]<<16>>16,V=V+D[2*te+Z]<<16>>16,k[3*Z]=M+G*Y,k[3*Z+1]=R+V*Y,k[3*Z+2]=-S-K*Y;const pe=Z-Z%3;W[3*Z]=fl[N[pe]],W[3*Z+1]=fl[N[pe+1]],W[3*Z+2]=fl[N[pe+2]]}const $=new et;$.setAttribute("position",new Kt(k,3)),$.setAttribute("color",new Kt(W,3,!0)),$.computeVertexNormals(),$.computeBoundingSphere();const H=new gt($,g);H.castShadow=!!P,H.receiveShadow=!0,v.push(H),i.add(H),++m%100===0&&t(m/o.tiles.length)}const w=Ky(i,o.trees,f);Zy(i,f),Qy(i,f);const y=new ud(16772306,2.25),b=new cd(16775665,11846366,1.63);i.add(b,y,y.target),e.shadowMap.enabled=!0,e.shadowMap.type=j0,e.shadowMap.autoUpdate=!1,y.castShadow=!0;const A=y.shadow;A.mapSize.setScalar(innerWidth<700?1024:2048),Object.assign(A.camera,{left:-45,right:45,top:45,bottom:-45,near:1,far:215}),A.camera.updateProjectionMatrix(),A.bias=-39e-5,A.normalBias=.022;let I=1e8,x=1e8;function C(M,S){const{x:R,z:_}=M;if(p.position.copy(M),!(!S&&(I-R)**2+(x-_)**2<11**2)){I=R,x=_,w(R,_);for(const E of v){const P=E.geometry.boundingSphere;E.visible=P.center.distanceTo(M)-P.radius<238}y.target.position.set(R,f(R,_),_),y.position.copy(y.target.position).add(tM(52,76,-48)),e.shadowMap.needsUpdate=!0}}return{floor:f,blocked:d,clear:h,update:C,roads:o.roads,tiles:v}}function iM(i){i.fog=new ou(13165038,.0083);const e=new gt(new Fr(440,40,22),new Ht({side:Jt,depthWrite:!1,vertexShader:"varying vec3 v; void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;
   float hash(vec2 p){return fract(sin(dot(p,vec2(41.43,289.03)))*4375.545);}
   float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
   float fbm(vec2 p){return noise(p)*.5+noise(p*2.1)*.26+noise(p*4.3)*.14+noise(p*9.)*.07+noise(p*17.)*.03;}
   void main(){
    vec3 d=normalize(v);float h=max(0.,d.y);
    vec3 col=mix(vec3(.83,.893,.92),vec3(.041,.352,.851),pow(smoothstep(0.,.82,h),.415));
    vec2 uv=d.xz/(h+.047);float n=fbm(uv*1.45+vec2(3.,-2.));
    float sun=clamp(dot(d,normalize(vec3(.55,.55,-.63))),0.,1.);
    col=mix(col,vec3(1.,.984,.92),smoothstep(.568,.74,n)*smoothstep(.025,.22,h)*.71);
    col+=vec3(1.,.8,.55)*(.20*pow(sun,12.)+.8*pow(sun,180.));
    float m=fbm(d.xz*6.+1.);float ridge=.025+m*.138;
    col=mix(col,vec3(.44,.57,.60)+m*.09,1.-smoothstep(ridge-.002,ridge+.001,d.y));
    float nearRidge=fbm(d.xz*10.)*.098;
    col=mix(col,vec3(.29,.413,.368)+nearRidge,1.-smoothstep(nearRidge-.001,nearRidge+.001,d.y));
    gl_FragColor=vec4(col,1.);
    #include <colorspace_fragment>
   }`}));e.renderOrder=-10,i.add(e);const t=new gt(new Zn(1600,1600),new Sc({color:9543267}));return t.rotation.x=-Math.PI/2,t.position.y=-1,i.add(t),e}const Ha=55,Hi=.75,E0=Math.ceil(Ha/Hi)+2,on=E0*2+1,Bn=on*on,Aa=[1,on,-1,-on,on+1,on-1,-on-1,1-on],hs=(i,e)=>i*i+e*e,hl=(i,e)=>hs(i.x-e.x,i.z-e.z),dl=(i,e)=>i>21&&e<-216;function _d(i,e){if(!e||e.roam||dl(e.x,e.z))throw new Error("Choose a residential arena");const t={x:e.x,z:e.z},n=(_,E)=>hs(_-t.x,E-t.z)<=Ha**2&&!dl(_,E),r=(_,E)=>!n(_,E)||i.blocked(_,E);function s(_,E,P,U){if(!n(_,E)||!n(P,U))return!1;if(Math.max(_,P)>21&&Math.min(E,U)<-216){const T=Math.ceil(Math.hypot(P-_,U-E)*4);for(let D=1;D<T;D++)if(dl(_+(P-_)*D/T,E+(U-E)*D/T))return!1}return i.clear(_,E,P,U)}const o=(Math.floor(t.x*4)+.5)/4-E0*Hi,a=(Math.floor(t.z*4)+.5)/4-E0*Hi,l=new Float64Array(Bn),c=new Float64Array(Bn),u=new Uint8Array(Bn),f=new Uint8Array(Bn);let d=-1,h=1/0;for(let _=0;_<Bn;_++){const E=l[_]=o+_%on*Hi,P=c[_]=a+Math.floor(_/on)*Hi;if(r(E,P))continue;u[_]=1;const U=hs(E-t.x,P-t.z);U<h&&(d=_,h=U)}if(d<0)throw new Error("No walkable ground at starting location");for(let _=0;_<Bn;_++)if(u[_])for(let E=0;E<2;E++){const P=_+Aa[E];!u[P]||!s(l[_],c[_],l[P],c[P])||(f[_]|=1<<E,f[P]|=1<<E+2)}for(let _=0;_<Bn;_++)for(let E=0;E<2;E++){const P=_+Aa[E+4],U=3<<E,T=E===0?12:9;(f[_]&U)!==U||(f[P]&T)!==T||s(l[_],c[_],l[P],c[P])&&(f[_]|=1<<E+4,f[P]|=1<<E+6)}const v=new Int32Array(Bn);function p(_,E,P){E.fill(-1),E[_]=_,v[0]=_;let U=1;for(let T=0;T<U;T++){const D=v[T];let N=f[D];for(;N;){const k=N&-N;N^=k;const W=D+Aa[31-Math.clz32(k)];E[W]===-1&&(E[W]=D,P&&(P[W]=P[D]+1),v[U++]=W)}}return U}const g=new Int32Array(Bn),m=new Uint16Array(Bn),w=p(d,g,m),y=v.slice(0,w),b=[];for(const _ of y){const E=l[_],P=c[_],U=Math.sqrt(hs(E-t.x,P-t.z));U>Ha-6||U<12||m[_]*Hi>64||f[_]!==255||Aa.some(T=>f[_+T]!==255)||b.push({x:E,z:P,yaw:Math.atan2(E-t.x,P-t.z)})}b.length||b.push({x:l[d],z:c[d],yaw:e.yaw||0});const A=[];for(;A.length<16&&b.length>0;){let _=-1,E=-1;for(let P=0;P<b.length;P++){const U=b[P];let T=hl(U,t);for(const D of A)T=Math.min(T,hl(U,D));T>_&&(_=T,E=P)}if(A.length&&_<9**2)break;A.push(b[E]),b.splice(E,1)}function I(_=[]){let E=-1,P=A[0];for(const U of A){let T=1/0;for(const D of _)T=Math.min(T,hl(U,D));T>E&&(E=T,P=U)}return{...P}}const x=new Map;function C(_){if(x.has(_))return x.get(_);let E;if(x.size<10)E=new Int32Array(Bn);else{const P=x.keys().next().value;E=x.get(P),x.delete(P)}return p(_,E),x.set(_,E),E}function M(_){const E=Math.round((_.x-o)/Hi),P=Math.round((_.z-a)/Hi),U=P*on+E;if(g[U]>=0&&s(_.x,_.z,l[U],c[U]))return U;let T=-1,D=1/0;for(let N=Math.max(0,P-3);N<=Math.min(on-1,P+3);N++)for(let k=Math.max(0,E-3);k<=Math.min(on-1,E+3);k++){const W=N*on+k;if(g[W]<0)continue;const G=hs(l[W]-_.x,c[W]-_.z);G<D&&s(_.x,_.z,l[W],c[W])&&(D=G,T=W)}if(T>=0)return T;for(const N of y){const k=hs(l[N]-_.x,c[N]-_.z);k<D&&(D=k,T=N)}return T}function S(_,E){const P=Math.hypot(_,E);return P<1e-6?{x:0,z:0}:{x:_/P,z:E/P}}function R(_,E){if(s(_.x,_.z,E.x,E.z))return S(E.x-_.x,E.z-_.z);const P=M(_),U=M(E);if(P<0||U<0)return{x:0,z:0};const T=C(U);let D=P,N=P;for(let k=0;k<12&&N!==U&&(N=T[N],s(_.x,_.z,l[N],c[N]));k++)D=N;return S(l[D]-_.x,c[D]-_.z)}return{spawns:A,spawn:I,steer:R,contains:n,center:t,radius:Ha,world:{floor:i.floor,blocked:r,clear:s}}}const no=new z;function An(i,e,t,n,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;no.copy(e),no[n]=0,no.normalize();const c=.5*o/(o+a),u=1-no.angleTo(i)/l;return Math.sign(no[t])===1?u*c:a/(o+a)+c+c*(1-u)}class gu extends Nr{constructor(e=1,t=1,n=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new z,c=new z,u=new z(e,t,n).divideScalar(2).subScalar(s),f=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,v=f.length/6,p=new z,g=.5/o;for(let m=0,w=0;m<f.length;m+=3,w+=2)switch(l.fromArray(f,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),f[m+0]=u.x*Math.sign(l.x)+c.x*s,f[m+1]=u.y*Math.sign(l.y)+c.y*s,f[m+2]=u.z*Math.sign(l.z)+c.z*s,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/v)){case 0:p.set(1,0,0),h[w+0]=An(p,c,"z","y",s,n),h[w+1]=1-An(p,c,"y","z",s,t);break;case 1:p.set(-1,0,0),h[w+0]=1-An(p,c,"z","y",s,n),h[w+1]=1-An(p,c,"y","z",s,t);break;case 2:p.set(0,1,0),h[w+0]=1-An(p,c,"x","z",s,e),h[w+1]=An(p,c,"z","x",s,n);break;case 3:p.set(0,-1,0),h[w+0]=1-An(p,c,"x","z",s,e),h[w+1]=1-An(p,c,"z","x",s,n);break;case 4:p.set(0,0,1),h[w+0]=1-An(p,c,"x","y",s,e),h[w+1]=1-An(p,c,"y","x",s,t);break;case 5:p.set(0,0,-1),h[w+0]=An(p,c,"x","y",s,e),h[w+1]=1-An(p,c,"y","x",s,t);break}}static fromJSON(e){return new gu(e.width,e.height,e.depth,e.segments,e.radius)}}const{cos:br,sin:mn,PI:vd}=Math,Ms=(...i)=>new z(...i),io=vd*2,Ga=i=>Math.max(0,Math.min(1,i)),th=Ms(0,1,0),Mi=2367786,wa=1381405,Ra=1052179,rM=4534838,Si=15574881,Pa=16763017,dn=16772304,wn=2631992,Ia=3749703,ti=1513253,bi=16011530,ni=16741644,nh=12004105,ro=16776693;let ih;function sM(){const i=[],e=[],t=[],n=[],r=[],s=[],o=[];function a(_,E,P,U,T){const D=new Wo;return D.name=_,D.position.set(P,U,T),E&&E.add(D),D.userData.slot=o.length,o.push(D),D}function l(_,E,P,U,T){T&&E.applyQuaternion(T.isQuaternion?T:new wt().setFromEuler(new Ot(...T))),E.translate(...U),E.getAttribute("normal")||E.computeVertexNormals();const D=E.getAttribute("position"),N=E.getAttribute("normal"),k=new Ie;typeof P!="function"&&k.set(P);const W=i.length/3;for(let G=0;G<D.count;G++)i.push(D.getX(G),D.getY(G),D.getZ(G)),e.push(N.getX(G),N.getY(G),N.getZ(G)),typeof P=="function"&&k.copy(P(D.getY(G))),t.push(k.r,k.g,k.b),n.push(_.userData.slot,0,0,0),r.push(1,0,0,0);for(let G=0;G<(E.index?.count??D.count);G++)s.push(W+(E.index?E.index.getX(G):G));E.dispose()}function c(_,E,P,U,T,D,N,k,W,G=12){l(_,new Fr(1,G,Math.max(5,Math.round(G*.64))).scale(D,N,k),E,[P,U,T],W)}function u(_,E,P,U,T,D=T,N=10){const k=Ms(...P),W=Ms(...U),G=W.clone().sub(k);l(_,new di(D,T,G.length(),N),E,k.lerp(W,.5).toArray(),new wt().setFromUnitVectors(th,G.normalize()))}function f(_,E,P,U,T){u(_,E,[0,P-T/2,0],[0,P+T/2,0],U,U,14)}function d(_,E,P,U=16){const T=[],D=[];P.forEach(([W,G,K,V=0],Y)=>{for(let te=0;te<U;te++){const $=io*te/U;if(T.push(G*mn($),W,K*br($)+V),Y){const H=(Y-1)*U+te,Z=(Y-1)*U+(te+1)%U;D.push(H,Z,H+U,H+U,Z,Z+U)}}});const N=(P.length-1)*U;for(let W=1;W<U-1;W++)D.push(0,W+1,W,N,N+W,N+W+1);const k=new et;k.setAttribute("position",new we(T,3)),k.setIndex(D),k.computeVertexNormals(),l(_,k,E,[0,0,0])}function h(_,E,P,U,T,D,N,k,W=.012,G){l(_,new gu(D,N,k,1,W),E,[P,U,T],G)}const v=a("hips",null,0,.84,0),p=a("chest",v,0,.071,0),g=a("head",p,0,.722,.045),m=a("tail",v,0,.01,-.126),w=a("tailtip",m,0,-.085,-.232);u(m,Mi,[0,0,0],[0,-.085,-.232],.046,.034),c(w,Mi,0,0,0,.034,.034,.034),u(w,Mi,[0,0,0],[0,.026,-.122],.033,.026),u(w,dn,[0,.026,-.122],[0,.097,-.182],.026,.009),c(w,dn,0,.097,-.182,.01,.012,.011),d(v,wn,[[-.112,.168,.101],[-.046,.204,.124],[.052,.184,.113],[.089,.149,.109]]),d(p,dn,[[-.047,.151,.106],[.146,.146,.121],[.303,.173,.131],[.412,.174,.134],[.47,.128,.112],[.557,.101,.09,.021]]),d(p,Mi,[[.385,.154,.115,-.018],[.512,.133,.108,-.013],[.636,.137,.13,.017],[.72,.147,.112,.033]]),c(p,dn,0,.54,.089,.102,.176,.068,[.25,0,0]),h(p,ti,0,.245,-.167,.412,.518,.137,.045),h(p,bi,0,.248,-.275,.444,.536,.242,.049),h(p,nh,0,.25,-.328,.449,.536,.027,.011),h(p,ni,0,.248,-.385,.401,.477,.058,.026),h(p,ro,0,.211,-.287,.448,.042,.262,.014),h(p,wn,0,.541,-.238,.174,.035,.046);for(const _ of[-1,1]){h(p,wn,.076*_,.524,-.238,.033,.048,.046);for(const E of[.063,.411])h(p,wn,0,E,-.286,.456,.049,.268),h(p,ni,.232*_,E,-.29,.021,.069,.071,.009),h(p,ti,.243*_,E,-.29,.009,.037,.05,.004),h(p,ni,.138*_,E,-.425,.086,.065,.014,.006),h(p,ti,.138*_,E,-.434,.057,.038,.007,.002)}const y=[[-.061,.207,.151,.326],[.07,.191,.144,.31],[.235,.183,.148,.316],[.342,.218,.166,.348],[.442,.227,.161,.446],[.492,.184,.144,.563],[.539,.209,.158,.764]];function b(_,[E,P,U,T],D){const N=T+D*(vd-T);return[_*P*mn(N),E,U*br(N)]}function A(_){const E=[],P=[];y.forEach((T,D)=>{for(let N=0;N<=17;N++)if(E.push(...b(_,T,N/17)),D&&N){const k=(D-1)*18+N-1;_===1?P.push(k,k+1,k+18,k+18,k+1,k+19):P.push(k,k+18,k+1,k+18,k+19,k+1)}D&&(u(p,ti,b(_,y[D-1],0),b(_,T,0),.008),u(p,ni,b(_,y[D-1],.013),b(_,T,.013),.007))});for(const T of[y[0],y.at(-1)])for(let D=0;D<17;D++)u(p,ni,b(_,T,D/17),b(_,T,(D+1)/17),.008,.008,6);const U=new et;U.setAttribute("position",new we(E,3)),U.setIndex(P),l(p,U,bi,[0,0,0])}for(const _ of[-1,1]){A(_);const E=_*.39;h(p,ro,_*.115,.281,.129,.099,.026,.016,.004,[0,E,_*.155]),h(p,nh,_*.128,.076,.126,.135,.163,.073,.019,[0,E,0]),h(p,bi,_*.134,.077,.143,.128,.153,.067,.014,[0,E,0]),h(p,ti,_*.144,.069,.173,.069,.083,.014,.005,[0,E,0]),h(p,ni,_*.148,.067,.182,.031,.057,.01,.004,[0,E,0]),h(p,bi,_*.144,.14,.171,.138,.052,.027,.008,[-.217,E,0]),_<0&&h(p,ro,_*.151,.14,.184,.108,.016,.006,.003,[0,E,0]);const P=[[_*.137,.463,-.182],[_*.17,.495,-.033],[_*.17,.453,.116],[_*.167,.363,.127],[_*.176,.236,.094],[_*.195,.126,-.009],[_*.157,.056,-.167]];for(let U=1;U<P.length;U++){const T=Ms(...P[U-1]),D=Ms(...P[U]),N=D.clone().sub(T);h(p,wn,...T.lerp(D,.5).toArray(),.055,N.length()+.025,.031,.009,new wt().setFromUnitVectors(th,N.normalize()))}for(const[U,T]of[[.414,.141],[.275,.123]])h(p,ni,_*.169,U,T,.068,.05,.017,.006),h(p,ti,_*.169,U,T+.009,.045,.029,.007,.003);h(p,ti,_*.101,.214,.115,.184,.039,.027,.006,[0,_*.36,0])}h(p,ni,0,.214,.153,.089,.053,.029,.009),h(p,bi,0,.214,.166,.043,.048,.013,.004),u(p,ni,[.107,.349,.128],[.113,.349,.155],.05,.05,6),u(p,ti,[.113,.349,.154],[.114,.349,.158],.044,.044,6),u(p,dn,[.114,.349,.158],[.115,.349,.161],.028,.028,6);for(let _=0;_<3;_++)u(p,wn,[.115,.349,.162],[.115+.027*mn(_*io/3),.349-.027*br(_*io/3),.162],.002,.002,5);c(g,Mi,0,.028,-.004,.224,.212,.194,null,26),c(g,Mi,0,-.047,.013,.205,.163,.188,null,22),c(g,dn,0,-.126,.081,.152,.091,.134,null,18);for(const _ of[-1,1]){c(g,Si,_*.123,-.065,.099,.084,.087,.078,[0,_*.307,_*.317],18),c(g,Pa,_*.099,-.085,.135,.074,.065,.068,[0,_*.251,_*.37],16),c(g,wa,_*.096,.018,.138,.081,.075,.055,[0,_*.42,_*.135],18),c(g,Ra,_*.095,.021,.168,.068,.054,.036,[0,_*.46,_*.147],18),c(g,dn,_*.095,.02,.174,.063,.047,.034,[0,_*.46,_*.15],20);const E=_*.095+.009,P=.189-_*.007;c(g,Ra,E,.021,P,.048,.048,.028,[0,_*.45,0],20),c(g,7684387,E+.002,.017,P+.005,.041,.041,.028,[0,_*.45,0],18),c(g,Ra,E+.005,.023,P+.011,.031,.034,.029,[0,_*.41,0],16),c(g,ro,E-.005,.04,P+.037,.012,.01,.005,null,10),c(g,ro,E+.012,.037,P+.037,.004,.004,.004,null,8),c(g,Si,_*.083,.106+_*.008,.159,.05,.032,.019,[-.37,_*.452,_*.34],16),c(g,Pa,_*.076,.112+_*.008,.17,.032,.022,.008,[-.37,_*.45,_*.34],12)}c(g,dn,0,-.123,.2,.096,.045,.065,null,18),c(g,rM,0,-.108,.212,.117,.026,.062,null,20),c(g,dn,0,-.054,.186,.07,.072,.083,null,18);for(const _ of[-1,1]){c(g,dn,_*.047,-.082,.214,.079,.045,.073,[.068,_*.1,-_*.087],20);for(let E=0;E<3;E++)c(g,11239526,_*(.073+.014*(E%2)),-.076-.012*E,.28-.008*(E%2),.003,.003,.003,null,6)}c(g,wa,0,-.06,.277,.065,.045,.043,null,20),c(g,wa,0,-.08,.281,.044,.035,.034,null,16);for(const _ of[-1,1])c(g,Ra,_*.029,-.063,.314,.014,.011,.006,[0,_*.3,_*.19],12);c(g,6379098,-.012,-.034,.31,.023,.005,.004,[-.42,0,0],12);function I(_,E,P){const U=[],T=[];P.forEach(([k,W,G,K,V],Y)=>{for(let te=0;te<14;te++)if(U.push(k+K*mn(io*te/14),W,G+V*br(io*te/14)),Y){const $=(Y-1)*14+te,H=(Y-1)*14+(te+1)%14;T.push($,H,$+14,$+14,H,H+14)}});const N=new et;N.setAttribute("position",new we(U,3)),N.setIndex(T),l(_,N,E,[0,0,0])}const x=a("ear1",g,.151,.066,-.007);I(x,Mi,[[.019,-.072,0,.019,.012],[.058,-.037,0,.08,.037],[.073,.029,0,.096,.052],[.111,.108,0,.094,.04],[.159,.164,0,.068,.03],[.222,.204,0,.019,.012],[.23,.208,0,.001,.001]]),I(x,Si,[[.063,-.018,.041,.009,.006],[.084,.023,.044,.055,.021],[.118,.085,.039,.07,.018],[.159,.135,.031,.05,.014],[.209,.18,.016,.001,.001]]),I(x,14977904,[[.076,.012,.064,.006,.003],[.097,.034,.06,.024,.009],[.124,.078,.053,.044,.009],[.16,.122,.045,.017,.004],[.193,.16,.027,.001,.001]]);const C=a("ear-1",g,-.135,.106,-.016);c(C,Mi,-.043,.028,.016,.093,.094,.065,[.1,0,.53]),I(C,wa,[[-.185,-.171,.062,.001,.001],[-.177,-.165,.064,.023,.015],[-.147,-.121,.077,.053,.032],[-.121,-.024,.077,.088,.047],[-.09,.033,.066,.084,.052],[-.051,.096,.041,.058,.036],[-.025,.115,.031,.001,.001]]);const M=_=>new Ie(Mi).lerp(new Ie(Si),Ga((-_-.083)*9));for(const _ of[-1,1]){const E=a("arm"+_,p,_*.221,.387,.002);c(E,M,_*.009,-.037,0,.092,.111,.101),c(E,M,_*.017,-.128,0,.084,.162,.084,[.017,0,_*.065],16),u(E,Si,[_*.023,-.21,.003],[_*.029,-.31,0],.068,.055);const P=a("elbow"+_,E,_*.029,-.304,.001);c(P,Si,0,-.021,0,.065,.092,.064),u(P,Si,[0,-.043,0],[0,-.25,.005],.064,.045),c(P,Pa,-_*.008,-.125,.022,.046,.108,.036,[.01,0,-_*.051]),f(P,ti,-.217,.061,.064),f(P,bi,-.215,.062,.033);const U=a("paw"+_,P,0,-.246,.007);c(U,wn,0,-.047,.003,.066,.084,.074),h(U,Ia,.054*_,-.054,.002,.026,.079,.095),h(U,bi,.067*_,-.05,.002,.008,.026,.081,.004);for(let k=0;k<3;k++)c(U,dn,-_*.018,-.104,-.034+.039*k,.043,.033,.026,[0,0,-_*.235],10);c(U,wn,-_*.034,-.05,.058,.034,.055,.032,[.23,0,-_*.47],12);const T=a("hip"+_,v,.104*_,-.01,0);u(T,wn,[0,.014,0],[0,-.239,0],.112,.11,16),f(T,Ia,-.225,.114,.024),h(T,Ia,_*.082,-.132,.063,.118,.132,.072,.013,[0,_*.692,0]),h(T,wn,_*.096,-.097,.079,.125,.054,.065,.013,[0,_*.692,0]),h(T,ni,_*.112,-.132,.099,.032,.042,.016,.004,[0,_*.692,0]),u(T,Si,[0,-.221,0],[0,-.364,.013],.089,.067);const D=a("knee"+_,T,0,-.361,.012);c(D,Pa,0,-.007,.01,.073,.084,.069),u(D,Si,[0,-.012,0],[0,-.257,-.012],.068,.046),u(D,wn,[0,-.173,-.007],[0,-.331,-.014],.059,.052),u(D,bi,[0,-.175,-.007],[0,-.192,-.007],.06,.06);const N=a("foot"+_,D,0,-.345,-.015);c(N,wn,0,-.027,.024,.089,.087,.155),c(N,Ia,0,-.046,.122,.088,.059,.113),c(N,bi,0,-.066,.083,.094,.034,.161),c(N,dn,0,-.084,.082,.096,.033,.168),c(N,ti,0,-.107,.087,.092,.019,.157);for(let k=0;k<3;k++)u(N,dn,[-.046,.034-.013*k,.057+k*.035],[.046,.032-.013*k,.061+k*.035],.006,.006,6)}const S=new et;S.setAttribute("position",new we(i,3)),S.setAttribute("normal",new we(e,3)),S.setAttribute("color",new we(t,3)),S.setAttribute("skinIndex",new zs(n,4)),S.setAttribute("skinWeight",new we(r,4)),S.setIndex(s);const R=new Gs({vertexColors:!0,roughness:.69,metalness:.021});return{g:S,material:R,rig:v,order:o.map(_=>_.name),users:0}}function oM(){const i=ih??=sM(),e=new cn,t=i.rig.clone(),n=d=>t.getObjectByName(d),r=n("chest"),s=n("head"),o=n("tail"),a=n("tailtip"),l=[-1,1].map(d=>({s:d,ear:n("ear"+d),arm:n("arm"+d),elbow:n("elbow"+d),paw:n("paw"+d),hip:n("hip"+d),knee:n("knee"+d),foot:n("foot"+d)})),c=new Vs(i.order.map(n),i.order.map(()=>new $e)),u=new _c(i.g,i.material);u.name="Cargo Dog",u.add(t),u.bind(c,new $e),u.boundingSphere=new Nn(Ms(0,.923,0),1.42),u.castShadow=u.receiveShadow=!0,e.name="Cargo Dog",e.add(u),i.users++;let f=!1;return e.userData.dispose=()=>{f||(f=!0,c.dispose(),e.remove(u),--i.users===0&&(i.g.dispose(),i.material.dispose(),ih=void 0))},e.userData.update=(d,h=0,v=0,p=!1,g=0,m=!1)=>{const w=m?0:Ga(v),y=m?0:Ga(h)*(1-w),b=p&&!m?1:0,A=Ga(g),I=d*12.8,x=mn(d*2.53),C=mn(I),M=m?-.16:y*.114*C;t.position.y=.84-.363*w-.057*b+y*(.026*C*C-.035),r.position.y=.071+.006*x,r.rotation.set(.038+.274*y-.424*w+.112*b,M,.042*y*br(I)),s.rotation.set(-.057-.226*y+.326*w-.081*b+.024*x,m?-.125+.055*mn(d*1.26):-M*.88+.088*mn(d*1.26),m?.005+.018*mn(d*1.74+.7):.029*C*y);const S=d*(m?5.24:7.78);o.rotation.set(.17+.18*x-.35*b,.641*mn(S),.16*mn(S+.51)),a.rotation.set(.185*x,.326*mn(S-.88),0);for(const{s:R,ear:_,arm:E,elbow:P,paw:U,hip:T,knee:D,foot:N}of l){const k=R*C*y;_.rotation.set(.15*y*br(2*I+.49)+.2*b,R*.088*x,R*(.018+.045*x+.122*y*mn(I+.23)+.237*b));const W=w*(R>0?1.37:1.53)+(1-w)*(b?R>0?1.09:.26:.122+.731*k),G=w*(R>0?.284:1.957)+(1-w)*(b?1.11:.222+.915*y*Math.max(0,-R*br(I)));if(T.rotation.set(-W,R*.094,R*(.14+.051*w)),D.rotation.x=G,N.rotation.set((W-G)*.781-.09*y-.236*w,R*.051,0),m){R<0?(E.rotation.set(-.36,.13,-.15),P.rotation.set(-2.622+.015*x,0,.33),U.rotation.set(.32,.3,.03)):(E.rotation.set(.16,-.22,.35),P.rotation.set(-.702,0,-.81),U.rotation.set(.32,0,.028));continue}const K=R>0?A:0;let V=.08+.811*k,Y=-.447-.861*y;b&&(V=R>0?.671:-.23,Y=-.856);const te=.104+.038*y+.482*w+.67*b;E.rotation.set(V-.978*K+.31*w,R*-.16,R*te),P.rotation.set(Y-.381*w-.074*x+.191*K,R*.106,-R*.214),U.rotation.set(-.154-.123*K,0,R*.056)}},e.userData.update(0),e}const{PI:xd,sin:_t,cos:ai,abs:ds,sign:aM,pow:Wa,max:cM}=Math,yd=2*xd,ps=(...i)=>new z(...i),ii=(i=0,e=0,t=0)=>new Ot(e,t,i),nn=(i,e,t)=>i+(e-i)*t,Pn=i=>Math.max(0,Math.min(1,i)),zn=15706496,pl=13996402,lM=13138278,uM=9717302,so=4271397,oo=2694685,fM=5980211,Fi=1645346,os=3159102,Da=10202785,ml=8558470,gl=16777215,_l=3074815;let rh;function bt(i,e=.87,t=16,n=0){const r=[],s=[],o=c=>aM(c)*Wa(ds(c),e);for(const[c,u,f,d=0,h=0]of i)for(let v=0;v<t;v++){const p=yd*v/t,g=1+n*(_t(p*9+c*4)+.5*_t(p*14-c*7));r.push(h+u*o(_t(p))*g,c,d+f*o(ai(p))*g)}for(let c=1;c<i.length;c++)for(let u=0;u<t;u++){const f=(c-1)*t+u,d=(c-1)*t+(u+1)%t;s.push(f,d,d+t,f,d+t,f+t)}const a=(i.length-1)*t;for(let c=1;c<t-1;c++)s.push(0,c+1,c,a,a+c,a+c+1);const l=new et;return l.setAttribute("position",new we(r,3)),l.setIndex(s),l.computeVertexNormals(),l}function hM(){const i=[],e=[],t=[],n=[],r=[],s=[],o=[],a=[];let l;function c(T,D,N,k,W=0){const G=new Wo;return G.name=T,G.position.set(N,k,W),D&&D.add(G),l=i.push(G)-1,G}function u(T,D,N=[0,0,0],k,W=0){k&&T.applyQuaternion(k.isQuaternion?k:new wt().setFromEuler(k)),T.translate(...N);const G=T.attributes.position,K=T.attributes.normal,V=new Ie(D),Y=e.length/3;for(let te=0;te<G.count;te++)e.push(G.getX(te),G.getY(te),G.getZ(te)),t.push(K.getX(te),K.getY(te),K.getZ(te)),n.push(V.r,V.g,V.b),r.push(D===Da?-1:W),s.push(l,0,0,0),o.push(1,0,0,0);if(T.index)for(const te of T.index.array)a.push(Y+te);else for(let te=0;te<G.count;te++)a.push(Y+te)}function f(T,D,N,k,W,G,K,V,Y=0,te=12){u(new Fr(1,te,Math.round(te*.64)).scale(W,G,K),T,[D,N,k],V,Y)}function d(T,D,N,k,W=k,G=0){const K=ps(...D),V=ps(...N),Y=V.clone().sub(K);u(new di(W,k,Y.length(),8),T,K.lerp(V,.5).toArray(),new wt().setFromUnitVectors(ps(0,1,0),Y.normalize()),G)}function h(T,D,N,k=0){const W=new hu(D.map(G=>ps(...G)));u(new Mc(W,Math.max(8,D.length*3),N,5),T,void 0,null,k)}const v=c("pelvis",null,0,.928);u(bt([[-.103,.149,.091],[-.042,.188,.117],[.045,.179,.111],[.072,.162,.107]]),Fi);const p=c("chest",v,0,.072),g=e.length/3;u(bt([[-.132,.225,.155],[-.11,.226,.155],[-.034,.216,.15],[.095,.189,.123],[.23,.21,.131],[.312,.224,.14],[.39,.23,.129],[.435,.208,.109],[.475,.145,.098],[.499,.093,.083]],.8,36,.015),Da),u(bt([[-.126,.226,.156],[-.122,.227,.157]],.8,36,.015),ml);const m=e.length/3;u(bt([[.44,.08,.072],[.509,.076,.072],[.58,.063,.068],[.68,.067,.065]]),pl),u(bt([[.47,.126,.1],[.486,.114,.098],[.507,.084,.08]],1,24),ml),u(bt([[.477,.119,.101],[.486,.114,.099],[.509,.086,.079]],1,24),Da);const w=[];for(let T=0;T<=32;T++){const D=(T-16)/16;w.push([D*.086,.303+ds(D)**1.59*.187,.145-.062*D*D+.013*_t(ds(D)*xd)])}h(7832204,w,.0037,.09);for(let T=1;T<w.length;T++)d(T%2?13951723:16579838,w[T-1],w[T],.0035,.0035,.52);for(const T of[-1,1])h(14214383,[[T*.086,.49,.083],[T*.085,.498,.009],[T*.069,.491,-.062],[0,.486,-.083]],.0031,.44);c("head",p,0,.696,.009);const y=[[-.161,.033,.053,.048],[-.155,.055,.068,.04],[-.144,.073,.08,.031],[-.126,.087,.088,.024],[-.109,.098,.092,.022],[-.092,.102,.098,.02],[-.072,.106,.103,.017],[-.052,.109,.108,.014],[-.032,.114,.114,.01],[-.016,.116,.12,.005],[.001,.115,.119,.003],[.022,.113,.122,.002],[.048,.115,.124,.001],[.08,.118,.12],[.104,.115,.114],[.134,.096,.095],[.153,.055,.06]],b=e.length/3;u(bt(y,.87,52),zn);const A=new Ie(5522233),I=new Ie(15177092);for(let T=b;T<e.length/3;T++){const D=ds(e[3*T]),N=e[3*T+1],k=e[3*T+2],W=-.136+.104*Wa(D/.114,2.15),G=Pn((W-N+.016)*32),K=new Ie(zn),V=Pn(1-((D-.063)/.046)**2-((N+.035)/.044)**2)*Pn(k*12);K.lerp(I,V*.44).lerp(A,G*(.36+.15*_t(T*17.37))),n.splice(3*T,3,K.r,K.g,K.b)}function x(T,D){const N=Math.max(1,y.findIndex(Y=>Y[0]>=D)),k=y[N-1],W=y[N],G=Pn((D-k[0])/(W[0]-k[0])),K=nn(k[1],W[1],G),V=nn(k[2],W[2],G);return nn(k[3]||0,W[3]||0,G)+V*Wa(Pn(1-Wa(ds(T)/K,2/.87)),.87/2)}for(let T=0;T<270;T++){const D=.19*(T*.618033989%1-.5),N=-.154+T*.758031%1*.105;if(N>-.122+.092*(D/.114)**2||D*D/.088**2+(N+.111)**2/.053**2>1.02)continue;const k=x(D,N),W=[9397587,12224880,10516062][T%3];d(W,[D,N,k],[D*.995,N+.002+.001*_t(T),k+.001],69e-5,33e-5)}for(const T of[-1,1]){f(pl,T*.113,-.032,-.003,.019,.034,.022,ii(-T*.16)),f(lM,T*.123,-.029,.011,.01,.022,.009,ii(-T*.2)),f(zn,T*.119,-.035,.018,.007,.011,.005);const D=T*.33,N=ii(-T*.05,0,D);f(13011570,T*.052,.004,.113,.035,.017,.005,N),f(16773347,T*.052,.003,.116,.031,.012,.006,N,0,18),f(6439720,T*.05,.004,.121,.0118,.0115,.005,N),f(2366236,T*.05,.005,.124,.0073,.0086,.003,N),f(gl,T*.05-.003,.008,.127,.0028,.0028,.0018,null,.68,7),h(oo,[[T*.021,.004,.124],[T*.049,.014,.122],[T*.082,.001,.104]],.0023),h(13338995,[[T*.025,.015,.123],[T*.051,.021,.119],[T*.075,.012,.11]],.0016),h(so,[[T*.024,.031,.125],[T*.046,.039,.121],[T*.07,.038,.107]],.0066),d(so,[T*.067,.039,.109],[T*.092,.026,.088],.0066,.0018),f(pl,T*.017,-.052,.13,.012,.009,.01),f(uM,T*.014,-.056,.138,.005,.0026,.002),h(11762524,[[T*.005,-.067,.124],[T*.027,-.069,.122],[T*.047,-.078,.115]],.0042);for(let k=0;k<9;k++){const W=T*(.005+k*.0048),G=-.063-k*k*173e-6;d(8542535,[W,G,x(W,G)+.004],[W+T*.0028,G-.006,x(W,G)+.005],89e-5,37e-5)}f(12478812,T*.021,-.084,.119,.024,.0055,.0045,ii(-T*.05,0,T*.13)),h(8470075,[[0,-.088,.123],[T*.023,-.088,.122],[T*.045,-.083,.114]],.0019)}f(13728362,0,-.093,.117,.031,.007,.0055),u(bt([[-.058,.012,.009,.134],[-.051,.018,.019,.134],[-.037,.015,.022,.131],[-.014,.011,.017,.122],[.018,.008,.01,.118]],.94,18),zn);for(const[T,D,N]of[[.045,-.061,.0031],[.066,-.085,.002],[-.082,-.045,.0017],[-.047,-.022,.0013]])f(7750710,T,D,x(T,D)+7e-4,N,N,.0018,ii(0,0,T*6),0,9);f(oo,0,.039,-.052,.122,.13,.097,null,0,20),u(bt([[.079,.125,.114,-.009],[.106,.135,.131,-.005],[.14,.125,.13,-.007],[.151,.098,.102,-.015],[.157,.047,.069,-.017]],.83,24),oo);for(const T of[-1,1]){for(let D=0;D<5;D++){const N=T*(.108-D*.007),k=.053-D*.012,W=.028-D*.032;f(D%2?so:oo,N,k,W,.022,.07,.03,ii(-T*.09,-.19))}u(bt([[-.017,.006,.012,.03],[.03,.013,.042,.029],[.102,.017,.069,.008],[.132,.016,.05,.004]],.96,12),so,[T*.112,0,0])}function C(T,D,N,k,W,G,K,V){u(bt([[0,W*.54,W*.6],[.24*G,W,W*.8,V*.11,K*.09],[.54*G,W*.98,W*.92,V*.39,K*.29],[.8*G,W*.58,W*.64,V*.8,K*.62],[G,W*.052,W*.047,V,K]],.93,9),T,[D,N,k])}for(let T=0;T<4;T++)for(let D=0;D<11;D++){const N=(D-5)*.021+.003*_t(T*4+D),k=.093+.017*_t(T*.82)-.018*(N/.1)**2+.006*ai(D*1.83+T),W=.107-T*.045-N*N*3.3,G=.027+.006*ai(D*1.53+T),K=.079+.011*_t(D*3.49+T*47),V=.033*_t(D*.31-.36)+.019*_t(D*4.39-T);C([so,oo,4797742,3680546][(D+T)%4],N,k,W,G,K,V,-.018+.026*_t(D*1.43)),T===0&&C(D%3?4730918:fM,N-.006,k+.004,W+.019,.012,K*.86,V*.98,.012*ai(D*3.14))}for(const T of[-1,1]){const D=c("arm"+T,p,T*.23,.39);u(bt([[-.304,.054,.056],[-.227,.058,.062],[-.159,.068,.066],[-.094,.066,.062]]),zn),u(bt([[-.174,.093,.103],[-.154,.095,.106],[-.108,.088,.102],[-.029,.095,.109],[.033,.078,.083,0,-T*.021],[.064,.041,.071,0,-T*.043]],.94,24,.023),Da),u(bt([[-.168,.094,.104],[-.165,.095,.105]],.94,24,.023),ml);const N=c("elbow"+T,D,0,-.302);if(f(zn,0,0,0,.055,.06,.057),u(bt([[-.258,.034,.036],[-.215,.037,.042],[-.14,.047,.05],[-.069,.057,.061,.005],[-.017,.053,.054]]),zn),T>0){u(bt([[-.25,.04,.046],[-.213,.044,.048]]),Fi);for(let G=0;G<10;G++){const K=G*.628;d(os,[.043*ai(K),-.247,.046*_t(K)],[.045*ai(K),-.216,.048*_t(K)],.0024)}d(6713722,[.034,-.23,0],[.049,-.23,0],.031,.031),d(1450029,[.049,-.23,0],[.051,-.23,0],.026,.026),u(new Zi(.024,.0015,5,28),6853280,[.051,-.23,0],ii(0,0,1.571),.38),d(9890811,[.052,-.23,0],[.052,-.215,.008],.0015,.001,.6),d(9890811,[.052,-.23,0],[.052,-.24,.006],.0015,.001,.6)}c("hand"+T,N,0,-.249),f(zn,0,-.048,0,.032,.067,.051);for(let G=0;G<4;G++){const K=.034-G*.022,V=.037+(G===1?.009:G===3?-.009:0),Y=T>0&&G<2;f(zn,-T*.004,-.092,K,.012,V,.013,ii(-T*.21)),f(zn,-T*(Y?.016:.026),-.087-V-(Y?.015:0),K+(Y?.004:0),.012,.026,.011,ii(-T*(Y?.36:1.1)))}f(zn,-T*.029,-.051,.045,.018,.044,.021,ii(-T*.63));const k=c("hip"+T,v,T*.101,-.012);u(bt([[-.417,.071,.077],[-.389,.076,.082],[-.359,.073,.081],[-.332,.081,.086],[-.315,.077,.084],[-.275,.085,.096],[-.144,.101,.115],[-.082,.104,.118],[-.05,.106,.112],[.024,.09,.099]],.85,22,.019),Fi),h(os,[[T*.099,-.053,.033],[T*.101,-.136,.032],[T*.075,-.353,.023],[T*.07,-.408,.021]],.0022),h(6313040,[[-T*.029,-.067,.115],[T*.052,-.11,.106],[T*.095,-.11,.056]],.0029),f(11835762,T*.073,-.108,.087,.004,.004,.004);for(let G=0;G<3;G++)d(os,[T*.043,-.316-G*.028,.067],[-T*.024,-.341-G*.024,.078],.0028,.001);const W=c("knee"+T,k,0,-.407);f(Fi,0,0,0,.072,.074,.078),u(bt([[-.402,.061,.074],[-.37,.065,.075],[-.348,.058,.066],[-.329,.064,.069],[-.309,.059,.065],[-.232,.062,.067,-.003],[-.137,.072,.079,-.01],[-.082,.074,.082,-.007],[-.039,.07,.075],[-.012,.074,.078]],.85,22,.022),Fi),u(bt([[-.405,.064,.075],[-.374,.067,.077]],.84,20,.02),os),h(os,[[T*.067,-.01,.021],[T*.071,-.12,.014],[T*.06,-.265,.014],[T*.061,-.388,.015]],.0025),c("shoe"+T,W,0,-.39),u(bt([[-.115,.077,.147,.064],[-.105,.082,.157,.064],[-.086,.084,.158,.064]],.64),Fi),u(bt([[-.103,.083,.159,.064],[-.076,.085,.159,.064],[-.064,.08,.147,.057]],.61),gl),u(bt([[-.074,.079,.151,.059],[-.042,.077,.142,.054],[-.019,.07,.11,.022],[.013,.064,.076,-.006],[.026,.055,.06,-.006]],.69),os),f(Fi,0,-.046,.137,.074,.037,.071);for(let G=0;G<4;G++)d(gl,[-.046,-.006-.008*G,.063+G*.02],[.046,-.006-.008*G,.065+G*.02],.004);d(_l,[T*.08,-.058,.074],[T*.066,-.008,-.049],.006,.01,.53),d(Fi,[-.034,-.046,-.086],[.034,-.046,-.086],.014)}c("card",v.getObjectByName("hand1"),0,-.205,0);const M=465718,S=15050810;function R(T,D,N,k,W,G,K,V,Y=0){const te=new du,$=T*.5,H=D*.5;te.moveTo(-$+k,-H),te.lineTo($-k,-H),te.quadraticCurveTo($,-H,$,-H+k),te.lineTo($,H-k),te.quadraticCurveTo($,H,$-k,H),te.lineTo(-$+k,H),te.quadraticCurveTo(-$,H,-$,H-k),te.lineTo(-$,-H+k),te.quadraticCurveTo(-$,-H,-$+k,-H),u(new xc(te,{depth:N,bevelEnabled:!1,curveSegments:4}),W,[G,K,V-N*.5],null,Y)}R(.18,.111,.005,.012,_l,0,0,0,.98),R(.176,.107,.006,.01,M,0,0,0,.32);for(const T of[-1,1]){const D=.0036*T;for(let N=0;N<3;N++){const k=.026+N*.025,W=new et;W.setAttribute("position",new we([k-.09,-.053,D,k-.077,-.053,D,.087,.053-k*.7,D,.087,.044-k*.7,D],3)),W.setIndex(T>0?[0,1,3,3,1,2]:[0,3,1,3,2,1]),W.computeVertexNormals(),u(W,[1401735,_l,1154493][N],void 0,null,.9)}R(.03,.022,.0017,.003,S,-.053,.004,D,.73);for(const N of[-1,1])d(10445596,[-.053+N*.006,-.007,D*1.3],[-.053+N*.006,.015,D*1.3],65e-5),d(10445596,[-.053+N*.006,.004,D*1.3],[-.053+N*.015,.004,D*1.3],65e-5);R(.011,.009,.0018,.0016,16768387,-.053,.004,D*1.31,.76),f(16237649,.061,.033,D,.0074,.0074,.001,null,.93,11);for(let N=0;N<10;N++){const k=N*yd/10;d(S,[.061+ai(k)*.009,.033+_t(k)*.009,D],[.061+ai(k)*.012,.033+_t(k)*.012,D],73e-5,52e-5,.94)}}v.updateMatrixWorld(!0);const _=i.map(T=>T.getWorldPosition(ps())),E=[-1,1].map(T=>i.findIndex(D=>D.name==="hip"+T));for(let T=0;T<e.length/3;T++){const D=T*3,N=T*4,k=_[s[N]];if(T>=g&&T<m){const W=e[D],G=e[D+1],K=Pn((.09-G)/.12),V=K*Pn((-.01-G)/.09)*Pn(ds(W)*22);s[N+1]=0,s[N+2]=E[+(W>0)],o[N]=1-K,o[N+1]=K-V,o[N+2]=V}e[D]+=k.x,e[D+1]+=k.y,e[D+2]+=k.z}const P=new et;P.setAttribute("position",new we(e,3)),P.setAttribute("normal",new we(t,3)),P.setAttribute("color",new we(n,3)),P.setAttribute("glow",new we(r,1)),P.setAttribute("skinIndex",new zs(s,4)),P.setAttribute("skinWeight",new we(o,4)),P.setIndex(a);const U=new Gs({vertexColors:!0,roughness:.81});return U.onBeforeCompile=T=>{T.vertexShader=`attribute float glow; varying float lum;
`+T.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 lum=glow;`),T.fragmentShader=`varying float lum;
`+T.fragmentShader.replace("#include <opaque_fragment>",`if(lum<-.5){
           vec2 grain=fract(gl_FragCoord.xy*vec2(.231,.121));
           float yarn=fract(34.267*(grain.x+grain.y)*(grain.y+.47*grain.x));
           outgoingLight*=.962+.076*yarn;
         }else{outgoingLight=mix(outgoingLight,diffuseColor.rgb,lum);}
         #include <opaque_fragment>`)},{geo:P,mat:U,rig:v,order:i.map(T=>T.name),uses:0}}function dM(){const i=rh??=hM();i.uses++;const e=new cn;e.name="Andrew";const t=i.rig.clone(),n=v=>t.getObjectByName(v),r=i.order.map(n);t.updateMatrixWorld(!0);const s=new Vs(r),o=new _c(i.geo,i.mat);o.name="Andrew",o.add(t),o.bind(s,new $e),o.boundingSphere=new Nn(ps(0,.94,0),1.45),o.castShadow=o.receiveShadow=!0,e.add(o);const a=n("chest"),l=n("head"),c=n("card"),u=new wt,f=new Ot,d=[-1,1].map(v=>({s:v,arm:n("arm"+v),elbow:n("elbow"+v),hand:n("hand"+v),hip:n("hip"+v),knee:n("knee"+v),shoe:n("shoe"+v)}));let h=!1;return e.userData.dispose=()=>{h||(h=!0,s.dispose(),--i.uses===0&&(i.geo.dispose(),i.mat.dispose(),rh=null),e.clear())},e.userData.update=(v,p=0,g=0,m=!1,w=0,y=!1,b=1)=>{const A=y?0:Pn(g),I=y?0:Pn(p)*(1-A),x=!y&&m,C=Pn(w),M=v*11.7+.72,S=_t(v*2.3);t.position.y=.928-.031*I+.012*_t(M)**2*I-.415*A-(x?.076:0);const R=y?-.24+.038*_t(v):.14*_t(M)*I;a.position.y=.072+S*.006,a.rotation.set(.019+I*.287-A*.408+(x?.154:0),R,y?.028:-.04*ai(M)*I),l.rotation.set(-.01-I*.212+A*.34-.026*S,-R*.91+.056*_t(v*1.35),y?-.07+.037*_t(v*1.4):0);for(const{s:K,arm:V,elbow:Y,hand:te,hip:$,knee:H,shoe:Z}of d){const pe=K*_t(M)*I;let xe=.1+.62*pe,De=.21+.84*I*cM(0,-K*ai(M));y&&(xe=K>0?.22:.02,De=K>0?.18:.1),x&&(xe=K>0?1.09:.18,De=K>0?.95:1.07),xe=nn(xe,K>0?1.31:1.5,A),De=nn(De,K>0?.28:1.9,A),$.rotation.set(-xe,K*.1,K*(y?.155:.073+A*.067)),H.rotation.x=De,Z.rotation.set((xe-De)*.88-.12*I-(K>0?.53:.15)*A,K*.061,0);let We=.136+pe*.86,B=-.27-I*.92,ce=.144;y&&(We=K>0?-.37+.052*S:.21,B=K>0?-2.29-.082*S:-.48,ce=K>0?.45:.14),x&&(We=K>0?.83:-.35,B=-.79,ce=.85),V.rotation.set(nn(We,.2,A)-C*.34,K*(y?.38:-.09),K*nn(ce,.56,A)),Y.rotation.set(nn(B,-1.03,A)-C*.48,K*.07,-K*.064),te.rotation.set(K>0&&y?.18:.1,K>0?.43:0,K>0&&y?.06:K*.12)}const _=Pn(b),E=(K,V)=>gc.smoothstep(_,K,V),P=E(0,.14)*(1-E(.14,.29)),U=E(.14,.31)*(1-E(.42,.94)),T=E(.21,.315)*(1-E(.35,.64));a.rotation.y+=.4*P-.44*U,a.rotation.x+=.092*U,l.rotation.y+=-.33*P+.33*U;const{arm:D,elbow:N,hand:k}=d[1],W=P+U;D.rotation.x=nn(D.rotation.x,.29,P),D.rotation.x=nn(D.rotation.x,-1.49,U),D.rotation.z=nn(D.rotation.z,.78,P),D.rotation.z=nn(D.rotation.z,.21,U),D.rotation.y+=.38*P-.07*U,N.rotation.x=nn(nn(N.rotation.x,-2.1,P),-.37,U),k.rotation.z+=.54*P-.79*T,k.rotation.x+=-.4*P+.79*T,k.rotation.y+=T*.42,d[0].arm.rotation.x+=.27*U-.22*P;const G=y?1:0;c.position.set(-.024,-.196-G*.049-.005*S,.038),c.scale.setScalar((_<.3?1:Math.max(1e-4,E(.79,1)))*(y?1.04:.86)),u.copy(a.quaternion).multiply(D.quaternion).multiply(N.quaternion).multiply(k.quaternion).invert(),f.set(-.08+P*.49+T*1.37,.12+_t(v*1.54)*.14+W*.42,.2+.04*S-.6*P+.75*T),c.quaternion.setFromEuler(f).premultiply(u)},e.userData.update(0),e}const pM=5.35,mM=9.2,gM=1.35,sh=22,_M=8.8,vM=8.05,xM=.74,yM=1.05,MM=.105,SM=.14,bM=Array.from({length:16},(i,e)=>{const t=e*Math.PI/8;return[Math.cos(t),Math.sin(t)]});function ao(i,e,t,n){return!(e>21&&t<-216)&&!i.blocked(e,t)&&i.floor(e,t)-n<=.39}function EM(i,e,t){const{x:n,y:r,z:s,vx:o,vz:a}=i,l=o*t,c=a*t;if(ao(e,n+l,s+c,r)){i.x+=l,i.z+=c;return}let u=0,f=0,d=0,h=0;for(const[g,m]of bM)ao(e,n+g*.315,s+m*.315,r)||(d+=g,h+=m);const v=d*d+h*h,p=o*d+a*h;if(v>.1&&p>0){const g=o-d*p/v,m=a-h*p/v;ao(e,n+g*t,s+m*t,r)&&(u=g,f=m)}o*o>u*u+f*f&&ao(e,n+l,s,r)&&(u=o,f=0),a*a>u*u+f*f&&ao(e,n,s+c,r)&&(u=0,f=a),i.vx=u,i.vz=f,i.x+=u*t,i.z+=f*t}function vl(i,e){i.vy=e?vM:_M,i.grounded=!1,i.sliding=0,i.jumpBuffer=0,i.coyote=0,i.airJump=!e,i.jumpKind=e?"thrust":"jump"}function TM(i,e,t,n,r){if(i.sliding>0){const c=i.vx*t-i.vz*e,u=Math.max(-1,Math.min(1,c/Math.max(i.speed,.1)))*1.9*r,f=Math.cos(u),d=Math.sin(u),h=Math.max(0,1-7.6*r/Math.max(i.speed,.1)),v=i.vx;i.vx=(v*f-i.vz*d)*h,i.vz=(v*d+i.vz*f)*h;return}if(!i.grounded){const c=Math.exp(-.24*r);if(i.vx*=c,i.vz*=c,!(e||t))return;n=Math.max(n,i.speed*c)}const s=n*e-i.vx,o=n*t-i.vz,a=Math.hypot(s,o),l=i.grounded?e||t?52:69:19;a<=l*r?(i.vx=n*e,i.vz=n*t):(i.vx+=s*l*r/a,i.vz+=o*l*r/a)}function CM(i,e,t,n){i.x??=0,i.z??=0,i.yaw=e.yaw??i.yaw??0;const r=t.floor(i.x,i.z);if(i.y??=r,i.vx??=0,i.vz??=0,i.vy??=0,i.speed=Math.hypot(i.vx,i.vz),i.grounded??=i.y<=r+.001&&i.vy<=0,i.airJump??=!0,i.sliding??=0,i.slideCooldown??=0,i.coyote??=0,i.jumpBuffer??=0,i.jumpKind="",i.landed=!1,e.jump&&(i.jumpBuffer=SM),!Number.isFinite(n)||n<=0)return i;const s=e.forward||0,o=e.right||0,a=Math.cos(i.yaw),l=Math.sin(i.yaw),c=Math.max(1,Math.hypot(s,o)),u=(a*o-l*s)/c,f=(-l*o-a*s)/c,d=(e.sprint?mM:pM)*(e.boost?gM:1),h=Math.min(n,.25),v=Math.ceil(h*120),p=h/v;for(let g=0;g<v;g++){if(i.grounded&&(i.coyote=MM,i.airJump=!0),g===0&&e.slide&&i.grounded&&!i.slideCooldown&&i.speed>=4){const w=e.boost?16.75:13.25,y=Math.min(w,i.speed+4.25)/i.speed;i.vx*=y,i.vz*=y,i.speed*=y,i.sliding=xM,i.slideCooldown=yM}i.jumpBuffer>0&&(i.grounded||i.coyote>0?vl(i,!1):i.airJump&&(i.vy>=0||i.y-t.floor(i.x,i.z)>.25)&&vl(i,!0)),TM(i,u,f,d,p),EM(i,t,p),i.speed=Math.hypot(i.vx,i.vz);const m=t.floor(i.x,i.z);i.grounded&&i.y-m<=.26?(i.y=m,i.vy=0):(i.grounded=!1,i.y+=i.vy*p-.5*sh*p*p,i.vy-=sh*p,i.y<=m&&i.vy<=0&&(i.landed=!0,i.grounded=!0,i.airJump=!0,i.y=m,i.vy=0,i.jumpBuffer>0&&vl(i,!1))),(!i.grounded||i.speed<3.2)&&(i.sliding=0),i.sliding=Math.max(0,i.sliding-p),i.slideCooldown=Math.max(0,i.slideCooldown-p),i.jumpBuffer=Math.max(0,i.jumpBuffer-p),i.coyote=Math.max(0,i.coyote-p)}return i}const Mt=[{name:"Cargo Dog",color:"#ff652b",power:"Express Delivery",info:"Run 35% faster for 4 seconds.",duration:4,cool:16},{name:"Andrew",color:"#48e3ff",power:"On My Card",info:"Throw a credit card for up to 67 damage.",duration:.6,cool:12},{name:"Roof Dog",color:"#ffcf48",power:"Skybound",info:"Launch into a giant leap. Jump again for a second boost.",duration:1.55,cool:12},{name:"Keston",color:"#b4f45c",power:"Stink attack",info:"Q drops a poison cloud. G throws a stink grenade.",duration:4.5,cool:16}],Nt=[["Spark","#ff8149","Steady pulse",34,.225,12,45],["Ripple","#4addff","Rapid stream",17,.092,27,39],["Fork","#f2df64","Twin arcs",28,.36,8,34,"fork"],["Flare","#ff4764","Fan of sparks",23,.57,6,23,"fan"],["Nova","#ce83ff","Heavy pulse",63,.59,5,60],["Rush","#74ffdb","Three-pulse burst",25,.47,6,41,"burst"],["Comet","#ff984d","Long arc",80,.78,4,80],["Prism","#9685ff","Split wave",36,.49,6,30,"split"],["Circuit","#53deff","Fast light beam",12,.065,20,28],["Ember","#ff6460","Wide sunburst",26,.79,4,19,"flare"],["Solstice","#fcdf78","Two-charge core",55,.355,2,54],["Eclipse","#f0a3ff","One charge · one hit",100,1,1,65]].map(([i,e,t,n,r,s,o,a="pulse"],l)=>({name:i,color:e,description:t,damage:n,delay:r,capacity:s,range:o,pattern:a,refill:l===11?1.48:1.08})),ui=["Sky","Mint","Lilac","Gold","Dash","Kite","Flux"],Oi=i=>i.y+(i.sliding>0?.89:1.59),Md=i=>[...i].sort((e,t)=>t.score-e.score||e.deaths-t.deaths||e.id-t.id),gn=(i,e,t)=>Math.max(e,Math.min(t,i)),La=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),fr=Math.sin,ki=Math.cos,AM={pulse:[[0,0]],burst:[[0,0]],fork:[[-.009,0],[.009,0]],split:[[-.023,0],[0,0],[.023,0]],fan:[[0,0],[-.032,0],[.032,0],[0,.031],[0,-.031],[-.022,-.02],[.022,-.02]],flare:[[0,0],[.038,.024],[-.038,.024],[.038,-.024],[-.038,-.024],[0,.052],[0,-.052],[-.068,0],[.068,0]]};function Sd(i){const e=(t,n)=>Number.isFinite(t)?gn(t,-n,n):0;return{forward:e(i.forward,1),right:e(i.right,1),sprint:!!i.sprint,jump:!!i.jump,slide:!!i.slide,ability:!!i.ability,throwGas:!!i.throwGas,reload:!!i.reload,fire:!!i.fire,zoom:!!i.zoom,yaw:e(i.yaw,1e5),pitch:e(i.pitch,1.45)}}function _u(i,e,t,n){CM(i,{...e,boost:i.hero===0&&i.active>0},t.world,n),i.pitch=e.pitch||0}const T0=.18,wM=32,xl=30;function RM(i,e,t=0){const n=e.map(({id:x,hero:C})=>({id:x,hero:C,bot:!1}));for(let x=0;x<t;x++){const C=Mt.findIndex((M,S)=>n.every(R=>R.hero!==S));n.push({id:4+x,hero:C>=0?C:x%Mt.length,bot:!0})}const r={players:n,clock:-3,winner:-1,events:[],time:0,clouds:[],orbs:[],cards:[]};let s=0;function o(x){x.safe=0,x.lastFire=r.clock,r.cards.push({id:++s,owner:x.id,release:r.clock+T0,distance:0,x:x.x,y:Oi(x),z:x.z,dx:-fr(x.yaw)*ki(x.pitch),dy:fr(x.pitch),dz:-ki(x.yaw)*ki(x.pitch)})}function a(x){r.cards.length&&(r.cards=r.cards.filter(C=>{const M=n.find(_=>_.id===C.owner);if(!M)return!1;if(!C.distance){if(!M.hp)return!1;C.x=M.x,C.y=Oi(M),C.z=M.z}if(r.clock<=C.release)return!0;const S=Math.min(xl-C.distance,wM*Math.min(x,r.clock-C.release)),R=Math.ceil(S/.12);for(let _=0;_<R;_++){const E=C.x+C.dx*S/R,P=C.y+C.dy*S/R,U=C.z+C.dz*S/R,T=i.world.blocked(E,U)||P<=i.world.floor(E,U)||!i.world.clear(C.x,C.z,E,U);T||(C.x=E,C.y=P,C.z=U);const D=!T&&n.find(N=>N!==M&&N.hp>0&&!N.safe&&P>=N.y-.06&&P<=N.y+(N.sliding?1.18:1.93)&&(E-N.x)**2+(U-N.z)**2<=.56**2&&i.world.clear(E,U,N.x,N.z));if(D||T){const N=D?Math.min(67,Math.max(0,D.hp-1)):0;return D&&(D.hp-=N,D.hurt=4.2),h("receipt",{id:C.owner,at:[C.x,C.y,C.z],target:D?D.id:null,damage:N}),!1}}return C.distance+=S,C.distance<xl}))}function l(x,C,M,S){r.clouds.push({owner:x,id:++s,x:C,y:i.world.floor(C,M),z:M,r:S,ttl:4.5})}function c(x){const C=gn(12+x.pitch*10,4,19);let M=x.x,S=x.z;for(let R=.2;R<=C;R+=.2){const _=x.x-fr(x.yaw)*R,E=x.z-ki(x.yaw)*R;if(i.world.blocked(_,E))break;M=_,S=E}r.orbs.push({id:++s,owner:x.id,ex:M,ez:S,x:x.x,y:Oi(x),z:x.z,sx:x.x,sy:Oi(x),sz:x.z,f:0}),x.gasCool=11,x.safe=0,h("lob",{id:x.id})}function u(x){for(const C of r.orbs){C.f=Math.min(1,C.f+x/.7);const M=C.f;C.x=C.sx+(C.ex-C.sx)*M,C.z=C.sz+(C.ez-C.sz)*M,C.y=C.sy*(1-M)+i.world.floor(C.ex,C.ez)*M+10*M*(1-M),M>=1&&l(C.owner,C.ex,C.ez,4.4)}r.orbs=r.orbs.filter(C=>C.f<1),r.clouds=r.clouds.filter(C=>(C.ttl-=x)>0);for(const C of d()){if(C.safe>0)continue;const M=r.clouds.some(S=>S.owner!==C.id&&La(S,C)<S.r&&Math.abs(S.y-C.y)<2.9&&i.world.clear(S.x,S.z,C.x,C.z));M&&(C.poison=2),C.poison>0&&(C.hurt=4.2,C.hp=Math.max(Math.min(1,C.hp),C.hp-x*(M?17:6)))}}let f=0;const d=()=>n.filter(x=>x.hp>0);function h(x,C){r.events.push({type:x,n:++f,...C})}function v(x){x.stage=Math.min(Nt.length-1,x.score),x.ammo=Nt[x.stage].capacity,x.reload=0,x.delay=0,x.burst=0,x.next=0}function p(x,C){const M=d().filter(R=>R!==x),S=i.spawn(M);Object.assign(x,S,{y:i.world.floor(S.x,S.z),pitch:0,airJump:!0,sliding:0,speed:0,vx:0,vy:0,vz:0,grounded:!0,slideCooldown:0,coyote:0,jumpBuffer:0,hp:100,dead:0,safe:C?0:1.65,active:0,hurt:0,poison:0,think:0,life:(x.life||0)+1,lastFire:-5}),v(x)}for(const x of n)Object.assign(x,{score:0,deaths:0,cool:0,gasCool:0}),p(x,!0);function g(x){const C=d().filter(R=>R!==x),M=R=>i.world.clear(x.x,x.z,R.x,R.z),S=R=>R.reduce((_,E)=>!_||La(x,E)<La(x,_)?E:_,null);return S(C.filter(M))||S(C)}const m=new Map;function w(x,C){let M=m.get(x.id);if(!M||x.think<=0||!M.target?.hp){const D=g(x),N=M&&M.target===D;M={target:D,dir:D?i.steer(x,D):{x:0,z:0},wait:N?M.wait:.54+Math.random()*.49},m.set(x.id,M),x.think=.155}if(x.think-=C,!M.target)return{yaw:x.yaw,pitch:0};const S=M.target,R=La(x,S),_=Nt[x.stage],E=i.world.clear(x.x,x.z,S.x,S.z);let P=Math.atan2(-M.dir.x,-M.dir.z),U=0;const T=E&&R<_.range*.94;if(T){const D=(.15+Math.random()*1.11)*(.66+Math.min(R*.021,.8));P=Math.atan2(x.x-S.x,x.z-S.z)+D*fr(8*r.clock+x.id*1.4)/Math.max(R,1),U=Math.atan2(S.y+(S.sliding?.56:1.14)-Oi(x)+D*ki(r.clock*5.7),Math.max(R,.1)),M.wait-=C}else M.wait=Math.max(M.wait,.44);return{yaw:P,pitch:U,forward:T?R>Math.min(13,_.range*.45)?1:R<4?-.4:0:1,right:T?.61*fr(r.clock*1.7+x.id):0,sprint:!T,fire:T&&M.wait<=0&&S.safe<=0,ability:x.hero===2?T&&x.grounded:x.hero===0?!T:x.hero===3?R<5:T&&!S.safe&&R<xl,throwGas:x.hero===3&&T&&R<16&&R>7,jump:T&&Math.random()<C*.088,slide:!T&&Math.random()<C*.1}}function y(x,C,M,S){const R=-fr(C)*ki(M),_=fr(M),E=-ki(C)*ki(M);let P=null,U=S;for(const T of n){if(T===x||T.hp<=0||T.safe>0)continue;const D=T.x-x.x,N=T.z-x.z,k=T.sliding>0?1.11:1.86;for(const W of[.21,.5,.805]){const G=T.y+k*W-Oi(x),K=D*R+G*_+N*E;if(K<0||K>U)continue;const V=(D-R*K)**2+(G-_*K)**2+(N-E*K)**2,Y=(W>.8?.36:.405)+(x.bot?0:Math.min(.16,.005*K));V<=Y**2&&i.world.clear(x.x,x.z,T.x,T.z)&&(P=T,U=K)}}return{q:P,end:[x.x+U*R,Oi(x)+U*_,x.z+U*E]}}function b(x,C,M){const S=new Map,R=[],_=M?.68:1;for(const[E,P]of AM[C.pattern]){const{q:U,end:T}=y(x,x.yaw+E*_,x.pitch+P*_,C.range);U&&S.set(U,(S.get(U)||0)+C.damage),R.push(T)}h("cast",{id:x.id,stage:x.stage,at:[x.x,Oi(x)-.25,x.z],ends:R,hit:[...S.keys()].map(E=>E.id)}),x.lastFire=r.clock,x.safe=0;for(const[E,P]of S)if(E.hp=Math.max(0,E.hp-P),E.hurt=4.2,!(E.hp>0)){if(E.dead=2.75,E.deaths++,E.active=0,E.by=x.id,x.score++,h("point",{id:x.id,out:E.id,stage:x.stage}),x.score===Nt.length){r.winner=x.id;return}v(x),x.delay=.33;break}}function A(x,C,M){const S=Mt[x.hero],R=Nt[x.stage];if(C.ability&&!x.cool&&(x.cool=S.cool,x.active=S.duration,x.hero===1&&o(x),x.hero===2&&Object.assign(x,{vy:15.6,grounded:!1,airJump:!0,sliding:0,coyote:0,jumpBuffer:0,jumpKind:"launch"}),x.hero===3&&(l(x.id,x.x,x.z,5.8),x.safe=0),h("power",{id:x.id})),C.throwGas&&x.hero===3&&!x.gasCool&&c(x),x.hurt||(x.hp=Math.min(100,x.hp+M*14)),x.reload>0){x.reload=Math.max(0,x.reload-M),x.reload||(x.ammo=R.capacity);return}if(x.burst>0){x.next<=0&&(x.burst--,x.next=.083,b(x,R,C.zoom));return}if(!x.ammo||C.reload&&x.ammo<R.capacity){x.reload=R.refill;return}!C.fire||x.delay>0||(x.ammo--,x.delay=R.delay,R.pattern==="burst"&&(x.burst=2,x.next=.083),b(x,R,C.zoom))}function I(x,C){if(!(r.winner>=0)){r.clock+=C,r.time++,r.clock>=0&&(u(C),a(C));for(const M of n){if(r.clock<0){x[M.id]&&(M.yaw=x[M.id].yaw,M.pitch=x[M.id].pitch);continue}for(const _ of["safe","hurt","active","cool","delay","next","gasCool","poison"])M[_]=Math.max(0,M[_]-C);if(!M.hp){M.dead=Math.max(0,M.dead-C),M.dead||p(M,!1);continue}const S=M.bot?w(M,C):x[M.id]||{yaw:M.yaw,pitch:M.pitch},R=M.sliding>0;if(_u(M,S,i,C),M.hero===1&&!M.bot&&(M.jumpKind==="thrust"?h("quip",{id:M.id,line:"up"}):!R&&M.sliding&&h("quip",{id:M.id,line:"down"})),A(M,S,C),r.winner>=0)break}}}return{state:r,tick:I,remove(x){const C=n.findIndex(M=>M.id===x);C>=0&&n.splice(C,1),r.cards=r.cards.filter(M=>M.owner!==x),n.length===1&&r.winner<0&&(r.winner=n[0].id)}}}function PM(){const i=document.createElement("canvas");i.width=512,i.height=320;const e=i.getContext("2d");e.beginPath(),e.roundRect(5,5,502,310,29),e.clip();const t=e.createLinearGradient(0,0,400,320);t.addColorStop(0,"#174461"),t.addColorStop(.58,"#041528"),t.addColorStop(1,"#0c496b"),e.fillStyle=t,e.fillRect(0,0,512,320),e.lineWidth=14,e.strokeStyle="#66f6ff",e.stroke();for(const[s,o,a]of[[308,54,"#0090bb"],[352,15,"#45f6ff"],[374,6,"#cefaff"]])e.fillStyle=a,e.beginPath(),e.moveTo(15,s),e.lineTo(520,s-190),e.lineTo(520,s-190+o),e.lineTo(15,s+o),e.fill();const n=e.createLinearGradient(62,125,154,192);n.addColorStop(0,"#fff4bd"),n.addColorStop(.5,"#edb852"),n.addColorStop(1,"#fef8c5"),e.fillStyle=n,e.beginPath(),e.roundRect(57,115,100,76,14),e.fill(),e.beginPath(),e.roundRect(87,131,38,44,8),e.moveTo(57,153),e.lineTo(87,153),e.moveTo(125,153),e.lineTo(157,153),e.moveTo(69,116),e.lineTo(89,134),e.moveTo(124,172),e.lineTo(144,191),e.lineWidth=3,e.strokeStyle="#966736",e.stroke(),e.beginPath(),e.arc(435,69,28,Math.PI,Math.PI*2),e.fill(),e.fillRect(400,74,70,6),e.fillRect(410,85,50,5);const r=new cu(i);return r.colorSpace=Yt,r}function IM(i,e){const t=PM(),n=new Ur({map:t,side:an,transparent:!0,alphaTest:.2}),r=new Zn(1,.625),s=p=>{const g=new gt(r,n);return g.visible=!1,p.add(g),g},o=s(e),a=new Yh({color:6486783,transparent:!0,opacity:.8,depthWrite:!1}),l=[];function c(){const p=new Cg(new et().setAttribute("position",new Kt(new Float32Array(30),3)),a);return p.frustumCulled=!1,i.add(p),{mesh:s(i),trail:p}}const u=new z,f=new z,d=new z(0,0,-1);function h(p,g,m){const y=Mt[1].duration-g.active;if(o.visible=g.hp>0&&g.hero===1&&y<T0,o.visible){const A=gn(y/T0,0,1),I=1-(1-A)**2,x=Math.min(1,m*.94);o.position.set((-.31+.25*I)*x,-.28+.24*I,-.62-.38*A*A*A),o.rotation.set(-.22+.28*I,.33-.38*I,.48-A*1.2),o.scale.setScalar(.21*x)}let b=0;for(const A of p.cards){if(!A.distance)continue;b===l.length&&l.push(c());const{mesh:I,trail:x}=l[b++],C=A.distance;u.set(A.dx,A.dy,A.dz),f.set(A.dz,-.48,-A.dx).multiplyScalar(.26),I.visible=x.visible=!0,I.position.set(A.x,A.y,A.z).addScaledVector(f,Math.max(0,1-C/4)),I.quaternion.setFromUnitVectors(d,u),I.rotateZ(-.64-C*.72),I.rotateY(.44*Math.sin(C*.67)),I.scale.setScalar(.24+.35*Math.min(1,C/5));const M=x.geometry.attributes.position,S=Math.max(.01,Math.min(C-.12,3.6));for(let R=0;R<10;R++){const _=S*R/9,E=C-_,P=.135*Math.sin(Math.PI*R/10);M.setXYZ(R,I.position.x-A.dx*_+P*Math.sin(E*1.6),I.position.y-A.dy*_+P*Math.cos(E*1.6),I.position.z-A.dz*_+P*Math.cos(E*1.6))}M.needsUpdate=!0}for(let A=b;A<l.length;A++)l[A].mesh.visible=l[A].trail.visible=!1}function v(){e.remove(o);for(const{mesh:p,trail:g}of l)i.remove(p,g),g.geometry.dispose();r.dispose(),t.dispose(),n.dispose(),a.dispose()}return{frame:h,dispose:v}}const{cos:Xa,sin:oi,PI:bd}=Math,uc=(...i)=>new z(...i),DM=bd*2,yl=i=>Math.max(0,Math.min(1,i)),LM=uc(0,1,0),ri=15770677,en=16763224,Bi=16768137,co=16771257,lo=13333279,oh=12345371,UM=8996121,NM=5714462,as=1515049,hr=725275,cs=3426395,FM=4675695,OM=16413824,Rn=16761664,Ml=16776172,kM=16772497;let ah;function BM(){const i=[],e=[],t=[],n=[],r=[],s=[],o=[];function a(A,I,x,C,M){const S=new Wo;return S.name=A,S.position.set(x,C,M),I&&I.add(S),S.userData.slot=o.length,o.push(S),S}function l(A,I,x,C,M){M&&I.applyQuaternion(M.isQuaternion?M:new wt().setFromEuler(new Ot(...M))),I.translate(...C),I.getAttribute("normal")||I.computeVertexNormals();const S=I.getAttribute("position"),R=I.getAttribute("normal"),_=new Ie(x),E=i.length/3;for(let P=0;P<S.count;P++)i.push(S.getX(P),S.getY(P),S.getZ(P)),e.push(R.getX(P),R.getY(P),R.getZ(P)),t.push(_.r,_.g,_.b),n.push(A.userData.slot,0,0,0),r.push(1,0,0,0);for(let P=0;P<(I.index?.count??S.count);P++)s.push(E+(I.index?I.index.getX(P):P));I.dispose()}function c(A,I,x,C,M,S,R,_,E,P=12){l(A,new Fr(1,P,Math.max(5,Math.round(P*.64))).scale(S,R,_),I,[x,C,M],E)}function u(A,I,x,C,M,S=M,R=10){const _=uc(...x),E=uc(...C),P=E.clone().sub(_);l(A,new di(S,M,P.length(),R),I,_.lerp(E,.5).toArray(),new wt().setFromUnitVectors(LM,P.normalize()))}function f(A,I,x,C,M){u(A,I,[0,x-M/2,0],[0,x+M/2,0],C,C,14)}function d(A,I,x,C,M){u(A,I,x,C,M,.002,6)}function h(A,I,x,C=16){const M=[],S=[];x.forEach(([E,P,U,T=0],D)=>{for(let N=0;N<C;N++){const k=DM*N/C;if(M.push(P*oi(k),E,U*Xa(k)+T),D){const W=(D-1)*C+N,G=(D-1)*C+(N+1)%C;S.push(W,G,W+C,W+C,G,G+C)}}});const R=(x.length-1)*C;for(let E=1;E<C-1;E++)S.push(0,E+1,E,R,R+E,R+E+1);const _=new et;_.setAttribute("position",new we(M,3)),_.setIndex(S),_.computeVertexNormals(),l(A,_,I,[0,0,0])}const v=a("hips",null,0,.841,0),p=a("chest",v,0,.071,0),g=a("head",p,0,.735,.035),m=a("tail",v,0,.013,-.131),w=a("tailtip",m,0,.035,-.245);c(v,hr,0,0,0,.225,.151,.154),f(v,as,.059,.186,.092),c(v,Rn,0,.057,.156,.083,.044,.019),c(v,hr,0,.057,.171,.057,.028,.008),c(m,ri,0,.019,-.138,.062,.073,.164,[-.17,0,0]),c(w,en,0,.079,-.107,.067,.087,.15,[.58,0,0]),d(w,Bi,[0,.123,-.166],[0,.249,-.229],.063);for(let A=0;A<5;A++)d(w,A%2?ri:en,[0,.029+A*.022,-.035-A*.033],[0,-.081+A*.041,-.084-A*.04],.038);h(p,as,[[-.04,.166,.121],[.094,.172,.124],[.19,.209,.141],[.334,.288,.168,.013],[.439,.293,.145],[.5,.191,.119]]);for(let A=0;A<3;A++){const I=.158+A*.014;c(p,A===2?cs:hr,0,.103+A*.057,.129+A*.008,I,.042,.029)}for(const A of[-1,1]){const I=A;c(p,2831684,I*.133,.339,.112,.154,.112,.092,[0,-I*.215,I*.1]),u(p,Rn,[I*.182,.063,.021],[I*.255,.282,.084],.013,.02),u(p,15903785,[I*.192,.478,.114],[I*.271,.329,.111],.028,.015),u(p,Rn,[I*.258,.336,.168],[I*.153,.283,.203],.013,.012),u(p,Rn,[I*.153,.283,.203],[I*.079,.266,.189],.012,.011),u(p,hr,[I*.193,.471,.117],[I*.105,.329,.204],.027),u(p,cs,[I*.18,.485,-.091],[I*.19,.207,-.123],.044,.027),u(p,Rn,[I*.18,.471,-.122],[I*.187,.227,-.151],.01)}c(p,en,0,.494,.018,.209,.154,.149),c(p,co,0,.465,.134,.152,.13,.072);for(let A=-3;A<=3;A++){const I=A*.046;d(p,Math.abs(A)>1?Bi:co,[I,.465,.156],[I*1.25,.291+.041*Math.abs(A),.211-.011*Math.abs(A)],.045)}c(p,10176808,0,.502,.051,.184,.05,.163),u(p,Rn,[0,.413,.19],[0,.413,.229],.053,.053,7),u(p,as,[0,.413,.224],[0,.413,.232],.039,.038,7),c(p,Rn,0,.404,.236,.019,.013,.005,null,8);for(let A=-1;A<=1;A++)c(p,kM,A*.018,.423-.005*Math.abs(A),.236,.006,.009,.004,null,8);c(g,ri,0,-.014,0,.208,.216,.185,null,24),c(g,en,0,.044,.043,.204,.17,.157,null,20),c(g,Bi,0,-.048,.107,.175,.118,.103,null,18),c(g,co,0,-.141,.158,.134,.082,.112,null,17),c(g,5054756,0,-.118,.199,.139,.074,.104,null,18),c(g,OM,0,-.175,.273,.059,.061,.039,[-.27,0,0],15),u(g,12536923,[0,-.156,.312],[0,-.206,.304],.0032,.0018,6),c(g,Bi,0,-.01,.176,.075,.105,.081);for(const A of[-1,1]){c(g,en,A*.128,-.056,.089,.085,.112,.087,[0,0,A*.41]);for(let x=0;x<3;x++)d(g,x===1?Bi:en,[A*.151,-.062-x*.034,.061],[A*(.23-x*.017),-.118-x*.046,.071],.041);const I=a("ear"+A,g,A*.168,.118,-.016);c(I,lo,A*.045,-.084,.012,.071,.131,.092,[.08,0,A*.36],16),c(I,oh,A*.068,-.151,.024,.069,.139,.089,[.146,0,-A*.057],16),c(I,lo,A*.068,-.174,.063,.061,.097,.059,[.11,0,-A*.163]);for(let x=0;x<3;x++){const C=x-1;d(I,C===0?lo:oh,[A*(.063+C*.019),-.185,.053-C*.034],[A*(.082+C*.038),-.292+.021*C,.04-C*.041],.032)}c(g,UM,A*.091,.041,.173,.048,.056,.025,[0,A*.324,-A*.139],16),c(g,co,A*.091,.036,.18,.044,.05,.023,[0,A*.31,-A*.138],16),c(g,NM,A*.087,.036,.194,.034,.045,.019,[0,A*.29,0],18),c(g,hr,A*.085,.038,.2,.026,.036,.018,[0,A*.32,0],16),c(g,Ml,A*.086-.007,.054,.217,.0104,.0124,.006,null,9),c(g,Ml,A*.089+.006,.025,.217,.004,.004,.002,null,7),c(g,lo,A*.092,.118,.157,.05,.016,.014,[0,A*.375,A*.183]),c(g,co,A*.054,-.074,.231,.089,.067,.084,[0,-A*.08,-A*.211],18);for(let x=0;x<3;x++)c(g,13867096,A*(.073+x*.015),-.083+.018*(x%2),.307-.008*x,.0042,.0042,.003,null,7)}c(g,2629152,0,-.021,.291,.072,.048,.041,null,18),c(g,4273717,0,-.007,.305,.061,.027,.027,null,16);for(const A of[-1,1])c(g,1052179,A*.039,-.027,.321,.014,.012,.009,[0,0,A*.35]);c(g,9339257,-.018,.005,.33,.017,.006,.004,null,8);for(let A=-2;A<=2;A++){const I=.265-.016*Math.abs(A);d(g,A%2?Bi:en,[A*.044,.163,.026],[A*.045-.039,I,.005],.05)}d(g,en,[.012,.199,.026],[.083,.263,-.014],.035);for(const A of[-1,1]){const I=a("arm"+A,p,A*.292,.393,.011);c(I,ri,A*.048,-.037,.003,.151,.154,.153,[0,0,A*.28],16),c(I,en,A*.067,-.04,.039,.126,.137,.124,[0,0,A*.33],16),c(I,lo,A*.061,-.176,-.056,.108,.175,.097,[.16,0,A*.1]),c(I,ri,A*.073,-.192,.029,.119,.181,.117,[-.099,0,A*.05],16),c(I,en,A*.056,-.195,.069,.094,.139,.103,[.03,0,A*.05],16);for(let _=0;_<3;_++)d(I,_%2?ri:en,[A*.144,-.077-_*.04,.011],[A*.211,-.155-_*.042,.021-_*.024],.043);const x=a("elbow"+A,I,A*.073,-.334,.01);c(x,ri,0,.006,0,.088,.102,.095),c(x,en,0,-.12,.021,.104,.168,.111,[.09,0,-A*.056],14);for(let _=0;_<3;_++)d(x,Bi,[A*.068,-.047*_-.05,-.023],[A*.116,-.119-_*.036,-.071],.039);f(x,hr,-.222,.096,.089),f(x,Rn,-.192,.098,.019),f(x,cs,-.235,.097,.027);const C=a("paw"+A,x,0,-.265,.012);c(C,ri,0,-.047,.019,.08,.097,.084);for(let _=0;_<4;_++){const E=-.107-.008*oi(_*bd/3),P=-.038+_*.04;c(C,Bi,A*.008,E,P,.055,.046,.031,[0,0,A*.4],10)}c(C,en,-A*.048,-.061,.068,.042,.068,.044,[0,0,-A*.58]);const M=a("hip"+A,v,.115*A,-.01,0);c(M,cs,0,-.117,.008,.118,.176,.121,[0,0,A*.06]),u(M,as,[0,-.046,0],[0,-.267,0],.131,.113,14),u(M,Rn,[A*.116,-.034,.047],[A*.107,-.272,.033],.019,.016),f(M,Rn,-.259,.118,.022),u(M,ri,[0,-.261,0],[0,-.356,.013],.101,.083);const S=a("knee"+A,M,0,-.361,.012);c(S,en,0,-.018,.012,.089,.098,.087),c(S,ri,0,-.144,-.033,.083,.158,.091,[-.12,0,0]),f(S,as,-.233,.072,.187),f(S,Rn,-.149,.084,.032),f(S,cs,-.18,.082,.019);const R=a("foot"+A,S,0,-.345,-.015);c(R,as,0,-.028,.041,.096,.091,.169),c(R,cs,0,-.041,.116,.099,.07,.132),c(R,hr,0,-.075,.074,.107,.049,.185),c(R,Rn,0,-.083,.082,.109,.03,.191),c(R,FM,0,-.108,.085,.103,.018,.182);for(let _=0;_<3;_++)u(R,Ml,[-.046,.038-.013*_,.058+_*.035],[.046,.034-.013*_,.063+_*.035],.0065,.0065,6)}const y=new et;y.setAttribute("position",new we(i,3)),y.setAttribute("normal",new we(e,3)),y.setAttribute("color",new we(t,3)),y.setAttribute("skinIndex",new zs(n,4)),y.setAttribute("skinWeight",new we(r,4)),y.setIndex(s);const b=new Gs({vertexColors:!0,roughness:.69,metalness:.021});return{g:y,material:b,rig:v,order:o.map(A=>A.name),users:0}}function zM(){const i=ah??=BM(),e=new cn,t=i.rig.clone(),n=d=>t.getObjectByName(d),r=n("chest"),s=n("head"),o=n("tail"),a=n("tailtip"),l=[-1,1].map(d=>({s:d,ear:n("ear"+d),arm:n("arm"+d),elbow:n("elbow"+d),paw:n("paw"+d),hip:n("hip"+d),knee:n("knee"+d),foot:n("foot"+d)})),c=new Vs(i.order.map(n),i.order.map(()=>new $e)),u=new _c(i.g,i.material);u.name="Golden retriever",u.add(t),u.bind(c,new $e),u.boundingSphere=new Nn(uc(0,.923,0),1.42),u.castShadow=u.receiveShadow=!0,e.name="Roof Dog",e.add(u),i.users++;let f=!1;return e.userData.dispose=()=>{f||(f=!0,c.dispose(),e.remove(u),--i.users===0&&(i.g.dispose(),i.material.dispose(),ah=void 0))},e.userData.update=(d,h=0,v=0,p=!1,g=0,m=!1)=>{const w=m?0:yl(v),y=m?0:yl(h)*(1-w),b=p&&!m?1:0,A=yl(g),I=d*12.8,x=oi(d*2.53),C=oi(I),M=m?.11:y*.114*C;t.position.y=.84-.363*w-.057*b+y*(.026*C*C-.035),r.position.y=.071+.006*x,r.rotation.set(.038+.274*y-.424*w+.112*b,M,.042*y*Xa(I)),s.rotation.set(-.057-.226*y+.326*w-.081*b+.024*x,-M*.88+.088*oi(d*1.26),m?.086*oi(d*1.74+.7):.029*C*y);const S=d*(m?5.24:7.78);o.rotation.set(.17+.18*x-.35*b,.641*oi(S),.16*oi(S+.51)),a.rotation.set(.185*x,.326*oi(S-.88),0);for(const{s:R,ear:_,arm:E,elbow:P,paw:U,hip:T,knee:D,foot:N}of l){const k=R*C*y;_.rotation.set(.15*y*Xa(2*I+.49)+.2*b,R*.088*x,R*(.079+.09*x+.164*y*oi(I+.23)+.5*b));const W=w*(R>0?1.37:1.53)+(1-w)*(b?R>0?1.09:.26:.122+.731*k),G=w*(R>0?.284:1.957)+(1-w)*(b?1.11:.222+.915*y*Math.max(0,-R*Xa(I)));T.rotation.set(-W,R*.094,R*(.14+.051*w)),D.rotation.x=G,N.rotation.set((W-G)*.781-.09*y-.236*w,R*.051,0);const K=R>0?A:0;let V=m?R>0?.083:.28:.08+.811*k,Y=m?R>0?-1.203:-.68:-.447-.861*y;b&&(V=R>0?.671:-.23,Y=-.856);const te=m?.246+.018*x:.104+.038*y+.482*w+.67*b;E.rotation.set(V-.978*K+.31*w,R*(m?-.441:-.16),R*te),P.rotation.set(Y-.381*w-.074*x+.191*K,R*.106,-R*.214),U.rotation.set(-.154-.123*K,0,R*.056)}},e.userData.update(0),e}const{PI:VM,sin:Ut,cos:Gn,abs:Ed,sign:HM,pow:GM,max:WM}=Math,Td=2*VM,ms=(...i)=>new z(...i),tn=(i=0,e=0,t=0)=>new Ot(e,t,i),uo=(i,e,t)=>i+(e-i)*t,Cs=i=>Math.max(0,Math.min(1,i)),pn=15971727,Sl=14586993,XM=12876648,ch=9653310,Ua=5517608,Na=3481886,$M=7422511,jM=3750468,dr=1316385,pr=2961465,fo=16184559,ho=14474464,qM=16777215,mr=11927346,bl=16318379;let lh;function dt(i,e=.87,t=16,n=0){const r=[],s=[],o=c=>HM(c)*GM(Ed(c),e);for(const[c,u,f,d=0,h=0]of i)for(let v=0;v<t;v++){const p=Td*v/t,g=1+n*(Ut(p*9+c*4)+.5*Ut(p*14-c*7));r.push(h+u*o(Ut(p))*g,c,d+f*o(Gn(p))*g)}for(let c=1;c<i.length;c++)for(let u=0;u<t;u++){const f=(c-1)*t+u,d=(c-1)*t+(u+1)%t;s.push(f,d,d+t,f,d+t,f+t)}const a=(i.length-1)*t;for(let c=1;c<t-1;c++)s.push(0,c+1,c,a,a+c,a+c+1);const l=new et;return l.setAttribute("position",new we(r,3)),l.setIndex(s),l.computeVertexNormals(),l}function YM(){const i=[],e=[],t=[],n=[],r=[],s=[],o=[],a=[];let l;function c(_,E,P,U,T=0){const D=new Wo;return D.name=_,D.position.set(P,U,T),E&&E.add(D),l=i.push(D)-1,D}function u(_,E,P=[0,0,0],U,T=0){U&&_.applyQuaternion(U.isQuaternion?U:new wt().setFromEuler(U)),_.translate(...P);const D=_.attributes.position,N=_.attributes.normal,k=new Ie(E),W=e.length/3;for(let G=0;G<D.count;G++)e.push(D.getX(G),D.getY(G),D.getZ(G)),t.push(N.getX(G),N.getY(G),N.getZ(G)),n.push(k.r,k.g,k.b),r.push(T),s.push(l,0,0,0),o.push(1,0,0,0);if(_.index)for(const G of _.index.array)a.push(W+G);else for(let G=0;G<D.count;G++)a.push(W+G)}function f(_,E,P,U,T,D,N,k,W=0,G=12){u(new Fr(1,G,Math.round(G*.64)).scale(T,D,N),_,[E,P,U],k,W)}function d(_,E,P,U,T=U,D=0){const N=ms(...E),k=ms(...P),W=k.clone().sub(N);u(new di(T,U,W.length(),8),_,N.lerp(k,.5).toArray(),new wt().setFromUnitVectors(ms(0,1,0),W.normalize()),D)}function h(_,E,P,U=0){const T=new hu(E.map(D=>ms(...D)));u(new Mc(T,Math.max(8,E.length*3),P,5),_,void 0,null,U)}const v=c("pelvis",null,0,.928);u(dt([[-.103,.149,.091],[-.042,.188,.117],[.045,.179,.111],[.072,.162,.107]]),dr);const p=c("chest",v,0,.072),g=e.length/3;u(dt([[-.132,.225,.155],[-.11,.226,.155],[-.034,.216,.15],[.095,.189,.123],[.23,.19,.131],[.312,.213,.14],[.39,.219,.129],[.435,.208,.109],[.475,.145,.098],[.499,.093,.083]],.8,36,.015),fo),u(dt([[-.126,.226,.156],[-.122,.227,.157]],.8,36,.015),ho);const m=e.length/3;u(dt([[.44,.08,.072],[.509,.076,.072],[.58,.063,.068],[.68,.067,.065]]),Sl),u(dt([[.47,.126,.1],[.486,.114,.098],[.507,.084,.08]],1,24),ho),u(dt([[.477,.119,.101],[.486,.114,.099],[.509,.086,.079]],1,24),fo);const w=1595973,y=14240049,b=16103248;f(y,.002,.309,.143,.056,.055,.005,null,.11,24),f(b,.002,.309,.148,.042,.042,.003,null,.1,20);const A=[[-.048,.235,.145],[-.053,.265,.15],[-.006,.272,.153],[.053,.295,.154],[.054,.339,.153],[.014,.357,.154],[-.029,.335,.154],[-.035,.307,.154]];h(1587254,A,.014),h(w,A.map(([_,E,P])=>[_,E,P+.005]),.011);for(let _=0;_<9;_++){const E=-.75+_*.39;d(_%2?y:b,[.012+.05*Gn(E),.318+.042*Ut(E),.151],[.012+.066*Gn(E+.1),.318+.06*Ut(E+.1),.15],.008,5e-4)}f(w,-.041,.308,.16,.026,.012,.009,tn(.28)),f(bl,-.047,.314,.169,.004,.003,.002,null,.7,7),d(b,[-.028,.309,.163],[-.039,.341,.162],.004,7e-4),d(y,[-.058,.301,.161],[-.072,.287,.161],.003,6e-4);for(const _ of[-1,1]){for(let E=0;E<3;E++)d(E===1?w:2109996,[_*.074,.298+E*.008,.14],[_*(E===1?.144:.126),.298+E*.008,.12],.0026,.002);f(y,_*.093,.335,.137,.004,.004,.003)}for(let _=0;_<3;_++)u(new Zi(.016,.004,5,16),_===1?y:w,[(_-1)*.023,.387-.02*(_%2),-.134]);c("head",p,0,.698,.007),u(dt([[-.158,.027,.04,.058],[-.147,.051,.066,.042],[-.116,.082,.089,.024],[-.076,.097,.107,.01],[-.018,.113,.119,.003],[.033,.114,.123],[.089,.109,.112],[.125,.084,.094],[.142,.036,.041]],.86,28),pn),f(Na,0,.036,-.042,.12,.113,.103,null,0,18);for(const _ of[-1,1]){f(Sl,_*.111,-.029,-.004,.022,.037,.021,tn(-_*.17)),f(XM,_*.123,-.029,.009,.011,.024,.008,tn(-_*.24)),f(pn,_*.12,-.037,.016,.007,.012,.005);for(let P=0;P<4;P++)f(P%2?Na:Ua,_*(.107-P*.008),.032-P*.012,.022-P*.033,.02,.05,.027,tn(_*.17,-.18));const E=_*.31;f(13271395,_*.047,.002,.113,.034,.017,.006,tn(_*.02,0,E)),f(16772576,_*.047,.001,.118,.029,.012,.006,tn(_*.03,0,E)),f(4609624,_*.045,.002,.122,.0115,.012,.005,tn(0,0,E)),f(2300962,_*.045,.003,.126,.0076,.009,.003,tn(0,0,E)),f(qM,_*.045-.003,.007,.129,.0028,.0028,.0018,null,.8,8),h(Na,[[_*.018,.004,.125],[_*.046,.013,.124],[_*.075,.003,.112]],.0023),h(Ua,[[_*.019,.026,.123],[_*.046,.035,.119],[_*.076,.029,.105]],.0058),d(Ua,[_*.076,.029,.105],[_*.086,.021,.096],.0055,.001),f(Sl,_*.013,-.046,.125,.012,.008,.008),f(ch,_*.012,-.049,.132,.005,.002,.002),f(12024152,_*.022,-.0675,.118,.024,.006,.004,tn(-_*.23,0,_*.19)),h(ch,[[0,-.081,.119],[_*.021,-.08,.118],[_*.038,-.076,.113]],.002);for(let P=0;P<5;P++)d(10053449,[_*(.006+P*.0067),-.063-P*.0018,.121-P*9e-4],[_*(.012+P*.007),-.071-P*.0018,.121-P*.0011],.0013,5e-4)}f(13732469,0,-.086,.115,.026,.005,.004),u(dt([[-.05,.012,.008,.13],[-.043,.017,.014,.132],[-.029,.011,.021,.122],[.011,.008,.01,.119]],.89,14),pn);for(let _=0;_<11;_++){const E=(_-5)*.019;f([Ua,Na,$M][_%3],E,.053+.004*Ut(_*2),.115-E*E*5.75,.015,.021+.006*Gn(_*3),.011,tn(.55*Gn(_*.5),-.12,E*5))}u(dt([[.045,.127,.139,-.01],[.059,.128,.14,-.01],[.118,.12,.136,-.007],[.159,.095,.108,-.01],[.178,.055,.073,-.014],[.186,.014,.02,-.01]],.92,26),jM),u(dt([[.045,.128,.14,-.01],[.052,.129,.141,-.01]],.92,26),pr),f(pr,0,.187,-.011,.015,.007,.015);for(let _=0;_<6;_++){const E=Td*_/6;h(5263451,[[0,.186,-.01],[.093*Ut(E),.159,.11*Gn(E)-.01],[.121*Ut(E),.118,.137*Gn(E)-.007],[.129*Ut(E),.049,.141*Gn(E)-.01]],.0016)}const I=new Nr(2,2,2,28,1,6),x=I.attributes.position;for(let _=0;_<x.count;_++){const E=x.getX(_),P=x.getY(_),U=(x.getZ(_)+1)*.5;x.setXYZ(_,E*(.127-.008*U),.074-.041*E*E-.013*U+P*.005,.048+U*(.177-.09*E**4))}I.computeVertexNormals(),u(I,pr),h(6908532,Array.from({length:17},(_,E)=>{const P=E/8-1;return[.119*P,.06-.041*P*P,.225-.09*P**4]}),.002);for(let _=0;_<3;_++){const E=.023+.014*_,P=.089+.004*_;d(14894395,[E-.005,P,.131-E*E*4],[E+.004,P+.014,.13-E*E*4],.0026,.0035,.13),d(13116967,[E+.004,P+.014,.13-E*E*4],[E+.013,P-.001,.128-E*E*4],.003,.002,.13)}for(const _ of[-1,1]){const E=c("arm"+_,p,_*.224,.39);u(dt([[-.304,.054,.056],[-.227,.058,.062],[-.159,.068,.066],[-.094,.066,.062]]),pn),u(dt([[-.225,.093,.103],[-.203,.095,.106],[-.108,.088,.102],[-.029,.095,.109],[.033,.078,.083,0,-_*.021],[.064,.041,.071,0,-_*.043]],.94,24,.023),fo),u(dt([[-.219,.094,.104],[-.215,.095,.105]],.94,24,.023),ho);const P=c("elbow"+_,E,0,-.302);f(pn,0,0,0,.055,.06,.057),u(dt([[-.258,.034,.036],[-.215,.037,.042],[-.14,.047,.05],[-.069,.057,.061,.005],[-.017,.053,.054]]),pn),_>0&&(u(dt([[-.249,.041,.046],[-.212,.044,.047]]),dr),u(dt([[-.237,.043,.048],[-.228,.045,.049]]),mr,void 0,null,.84),f(pr,.04,-.23,0,.012,.031,.027),f(mr,.05,-.23,0,.006,.018,.016,null,.95)),c("hand"+_,P,0,-.249),f(pn,0,-.048,0,.032,.067,.051);for(let D=0;D<4;D++){const N=.034-D*.022,k=.037+(D===1?.009:D===3?-.009:0);f(pn,-_*.004,-.092,N,.012,k,.013,tn(-_*.21)),f(pn,-_*.026,-.087-k,N,.012,.026,.011,tn(-_*1.1))}f(pn,-_*.029,-.051,.045,.018,.044,.021,tn(-_*.63));const U=c("hip"+_,v,_*.101,-.012);if(u(dt([[-.406,.064,.071],[-.334,.073,.079],[-.226,.084,.086]]),pn),u(dt([[-.302,.097,.119],[-.269,.1,.123],[-.143,.101,.123],[-.056,.103,.114],[.024,.09,.1]],.81,24,.021),dr),u(dt([[-.297,.098,.12],[-.29,.099,.121]],.81,24,.021),pr),h(pr,[[_*.082,0,.057],[_*.102,-.104,.041],[_*.102,-.287,.033]],.004),_>0)for(let D=0;D<3;D++)d(D===1?mr:ho,[.031+.014*D,-.266,.118-.004*D],[.048+.014*D,-.236,.114-.006*D],.004);const T=c("knee"+_,U,0,-.407);f(pn,0,0,0,.065,.071,.072),u(dt([[-.389,.042,.05],[-.263,.046,.053,-.006],[-.155,.063,.07,-.011],[-.105,.068,.074,-.012],[-.031,.062,.065]]),pn),u(dt([[-.386,.049,.053],[-.243,.056,.062,-.005],[-.228,.054,.061,-.005]]),fo);for(let D=0;D<2;D++)u(dt([[-.263-D*.013,.057,.063,-.005],[-.257-D*.013,.057,.063,-.005]]),dr);c("shoe"+_,T,0,-.39),u(dt([[-.115,.077,.147,.064],[-.105,.082,.157,.064],[-.086,.084,.158,.064]],.64),dr),u(dt([[-.103,.083,.159,.064],[-.076,.085,.159,.064],[-.064,.08,.147,.057]],.61),fo),u(dt([[-.074,.079,.151,.059],[-.042,.077,.142,.054],[-.019,.07,.11,.022],[.013,.064,.076,-.006],[.026,.055,.06,-.006]],.69),pr),f(dr,0,-.046,.137,.074,.037,.071);for(let D=0;D<4;D++)d(ho,[-.046,-.006-.008*D,.063+D*.02],[.046,-.006-.008*D,.065+D*.02],.004);d(mr,[_*.08,-.058,.074],[_*.066,-.008,-.049],.006,.01,.53),d(dr,[-.034,-.046,-.086],[.034,-.046,-.086],.014)}c("core",v.getObjectByName("hand1"),-.116,-.104,0),f(mr,0,0,0,.081,.081,.081,null,.64,16),f(bl,0,.018,.013,.075,.074,.075,null,.99,16);for(let _=0;_<3;_++)u(new Zi(.105+_*.012,.0045,5,24,4.46),_===1?bl:mr,void 0,tn(_*1.29,.3+_*.79,.2),1);for(let _=0;_<7;_++)f(mr,.133*Ut(_),.138*Gn(_),.056*Ut(_*4),.009,.009,.009,null,1,6);v.updateMatrixWorld(!0);const C=i.map(_=>_.getWorldPosition(ms())),M=[-1,1].map(_=>i.findIndex(E=>E.name==="hip"+_));for(let _=0;_<e.length/3;_++){const E=_*3,P=_*4,U=C[s[P]];if(_>=g&&_<m){const T=e[E],D=e[E+1],N=Cs((.09-D)/.12),k=N*Cs((-.01-D)/.09)*Cs(Ed(T)*22);s[P+1]=0,s[P+2]=M[+(T>0)],o[P]=1-N,o[P+1]=N-k,o[P+2]=k}e[E]+=U.x,e[E+1]+=U.y,e[E+2]+=U.z}const S=new et;S.setAttribute("position",new we(e,3)),S.setAttribute("normal",new we(t,3)),S.setAttribute("color",new we(n,3)),S.setAttribute("glow",new we(r,1)),S.setAttribute("skinIndex",new zs(s,4)),S.setAttribute("skinWeight",new we(o,4)),S.setIndex(a);const R=new Gs({vertexColors:!0,roughness:.81});return R.onBeforeCompile=_=>{_.vertexShader=`attribute float glow; varying float lum;
`+_.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 lum=glow;`),_.fragmentShader=`varying float lum;
`+_.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,diffuseColor.rgb,lum);
#include <opaque_fragment>`)},{geo:S,mat:R,rig:v,order:i.map(_=>_.name),uses:0}}function JM(){const i=new c1,e=new Zn(1,1);i.setIndex(e.index),i.setAttribute("position",e.attributes.position),i.setAttribute("uv",e.attributes.uv);const t=13;i.instanceCount=t,i.setAttribute("seed",new Uo(Float32Array.from({length:t},(s,o)=>o/t),1));const n=new Ht({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:{value:0},charge:{value:0}},vertexShader:`
      attribute float seed;uniform float time,charge;varying vec2 st;varying float opacity;
      void main(){
        float u=fract(seed+time*.96);
        float theta=seed*46.2+time*2.3;
        vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);
        float size=.16+.08*sin(seed*14.)+.05*u;
        vec3 off=vec3(cos(theta)*(.057+u*.052)+u*.066,.016+u*.22,.082*sin(theta));
        opacity=sin(u*3.14)*.29;
        if(seed==0.){off=vec3(0.,0.,.02);size=.42;opacity=.36;}
        p.xyz+=(off+position*size)*charge;
        st=uv;gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      varying vec2 st;varying float opacity;
      void main(){
        float radial=length(st-.5);
        float f=1.-smoothstep(.05,.5,radial);
        gl_FragColor=vec4(.46+f*.12,.99,.014,f*opacity);
        #include <colorspace_fragment>
      }`}),r=new gt(i,n);return r.frustumCulled=!1,r}function KM(){const i=lh??=YM();i.uses++;const e=new cn;e.name="Keston";const t=i.rig.clone(),n=h=>t.getObjectByName(h),r=i.order.map(n);t.updateMatrixWorld(!0);const s=new Vs(r),o=new _c(i.geo,i.mat);o.name="Keston",o.add(t),o.bind(s,new $e),o.boundingSphere=new Nn(ms(0,.94,0),1.45),o.castShadow=o.receiveShadow=!0,e.add(o);const a=n("chest"),l=n("head"),c=n("core"),u=JM();c.add(u);const f=[-1,1].map(h=>({s:h,arm:n("arm"+h),elbow:n("elbow"+h),hand:n("hand"+h),hip:n("hip"+h),knee:n("knee"+h),shoe:n("shoe"+h)}));let d=!1;return e.userData.dispose=()=>{d||(d=!0,s.dispose(),u.geometry.dispose(),u.material.dispose(),--i.uses===0&&(i.geo.dispose(),i.mat.dispose(),lh=null),e.clear())},e.userData.update=(h,v=0,p=0,g=!1,m=0,w=!1)=>{const y=w?0:Cs(p),b=w?0:Cs(v)*(1-y),A=!w&&g,I=Cs(m),x=h*11.7+.72,C=Ut(h*2.3);t.position.y=.928-.031*b+.012*Ut(x)**2*b-.415*y-(A?.076:0);const M=w?-.24+.038*Ut(h):.14*Ut(x)*b;a.position.y=.072+C*.006,a.rotation.set(.019+b*.287-y*.408+(A?.154:0),M,w?.028:-.04*Gn(x)*b),l.rotation.set(-.01-b*.212+y*.34-.026*C,-M*.91+.056*Ut(h*1.35),w?-.07+.037*Ut(h*1.4):0);for(const{s:R,arm:_,elbow:E,hand:P,hip:U,knee:T,shoe:D}of f){const N=R*Ut(x)*b;let k=.1+.62*N,W=.21+.84*b*WM(0,-R*Gn(x));w&&(k=R>0?.22:.02,W=R>0?.18:.1),A&&(k=R>0?1.09:.18,W=R>0?.95:1.07),k=uo(k,R>0?1.31:1.5,y),W=uo(W,R>0?.28:1.9,y),U.rotation.set(-k,R*.1,R*(w?.155:.073+y*.067)),T.rotation.x=W,D.rotation.set((k-W)*.88-.12*b-(R>0?.53:.15)*y,R*.061,0);let G=.136+N*.86,K=-.27-b*.92,V=.144;w&&(G=R>0?-.22+.052*C:.21,K=R>0?-1.72-.082*C:-.48,V=R>0?.41:.14),A&&(G=R>0?.83:-.35,K=-.79,V=.85),_.rotation.set(uo(G,.2,y)-I*.34,R*(w?.34:-.09),R*uo(V,.56,y)),E.rotation.set(uo(K,-1.03,y)-I*.48,R*.07,-R*.064),P.rotation.set(R>0&&w?.18:.1,R>0?1.43:0,R>0&&w?.06:R*.12)}const S=(w?.99+.045*C:.27)+I*.67;c.position.set(-.025-S*(.108+.016*C),-.09-.021*S,-.013),c.scale.setScalar(S),c.rotation.set(h*.84,h*1.39,h*1.07),u.material.uniforms.time.value=h,u.material.uniforms.charge.value=S,u.visible=S>.29},e.userData.update(0),e}const C0=[["Spark",16744777,16772505,15659758],["Ripple",4906495,9936383,3375011],["Fork",15916900,10289071,16311136],["Flare",16729956,16759889,14823261],["Nova",13534207,16750007,16248831],["Rush",7667675,16121743,1420445],["Comet",16750669,6543359,15766071],["Prism",9864703,4913144,6902457],["Circuit",5496575,11730803,1223131],["Ember",16737376,16764502,11089474],["Solstice",16572280,16759631,16049346],["Eclipse",15770623,8624127,5980559]],Er=Math.PI*2,{sin:Wn,cos:A0,PI:Hn}=Math,uh=8951725,gr=1581358,ls=527896,us=3425369,si=16120063,w0=(...i)=>new z(...i),ZM=w0(0,1,0),st=(i,e,t=0)=>[e*A0(i),e*Wn(i),t];function QM(i,e){const t=[[],[]];function n(u,f,d,h,v=!1){h&&u.applyQuaternion(h.isQuaternion?h:new wt().setFromEuler(new Ot(...h))),u.translate(...d),u.getAttribute("normal")||u.computeVertexNormals();const p=new Ie(f),g=u.getAttribute("position"),m=u.getAttribute("normal"),w=t[v?1:0];for(let y=0;y<(u.index?.count??g.count);y++){const b=u.index?u.index.getX(y):y;w.push(g.getX(b),g.getY(b),g.getZ(b),m.getX(b),m.getY(b),m.getZ(b),p.r,p.g,p.b)}u.dispose()}function r(u,f,d,h,v,p=!1,g=10){const m=w0(...u),w=w0(...f),y=w.clone().sub(m),b=new di(h,d,y.length(),g,1);n(b,v,m.lerp(w,.5).toArray(),new wt().setFromUnitVectors(ZM,y.normalize()),p)}function s(u,f,d,h,v,p,g=!1){const m=f/2,w=d/2,y=Math.min(f,d)*.188,b=new du;[[-m+y,-w],[m-y,-w],[m,-w+y],[m,w-y],[m-y,w],[-m+y,w],[-m,w-y],[-m,-w+y]].forEach(([x,C],M)=>M?b.lineTo(x,C):b.moveTo(x,C)),b.closePath();const A=Math.min(y*.4,h*.17),I=new xc(b,{depth:h-2*A,bevelEnabled:!0,bevelSize:A,bevelThickness:A,bevelSegments:1,steps:1});n(I.translate(0,0,-h/2+A),v,u,p,g)}function o(u,f,d,h=!1,v=0){n(new Hs(f,v),d,u,null,h)}function a(u,f,d,h=[0,0,0],v=!1,p=Er,g=[0,0,0],m=36){n(new Zi(u,f,6,m,p),d,g,h,v)}function l(u,f,d,h,v=[0,0,0],p=!1){n(new yc(1).scale(f,d,f),h,u,v,p)}function c(u){const f=new cn;return f.name=u,t.forEach((d,h)=>{if(!d.length)return;const v=new et,p=new Xh(new Float32Array(d),9);for(const[g,m]of[["position",0],["normal",3],["color",6]])v.setAttribute(g,new Lo(p,3,m));f.add(new gt(v,h?e:i))}),f}return{part:n,link:r,pad:s,ball:o,rim:a,gem:l,finish:c}}function eS(i,e,t,n,r){const{pad:s,link:o,rim:a,part:l,ball:c}=i,u=h=>[.045*(h-.145),-.154-.136*(h-.145),h],f=(h,v,p,g,m,w=!1)=>o(u(h),u(v),p,g,m,w,14);f(.058,.528,.061,.092,ls),f(.145,.199,.071,.076,us),f(.195,.397,.079,.096,gr),f(.212,.229,.085,.086,r),f(.232,.24,.085,.086,t,!0);for(let h=0;h<4;h++)f(.098+h*.011,.105+h*.011,.064,.065,gr);f(.082,.105,.071,.071,uh),f(.086,.099,.072,.072,ls),f(.089,.095,.073,.073,t,!0);for(let h=-2;h<=2;h++){const v=.73*h,p=Math.sin(v),g=Math.cos(v),m=(w,y)=>[p*w+.045*(y-.145),u(y)[1]+w*g,y];s(m(.079,.282),.061,.021,.172,h===0?r:us,[.135,.03,-v]),s(m(.091,.295),.035,.005,.103,gr,[.135,.03,-v]),s(m(.095,.294),.015,.004,.078,t,[.135,.03,-v],!0)}s([0,-.084,.163],.117,.046,.098,r,[.14,0,0]),s([0,-.056,.162],.101,.015,.081,ls,[.14,0,0]),s([0,-.045,.165],.086,.007,.066,us,[.14,0,0]);for(let h=0;h<12;h++){const v=(h%6-2.5)*.0127,p=.151+Math.floor(h/6)*.024;s([v,-.039-(p-.162)*.14,p],.0072,.004,.018,h<=e?t:gr,[.14,0,0],h<=e)}for(const h of[-1,1])s([h*.067,-.124,.167],.031,.069,.087,r,[.13,0,-h*.35]),s([h*.081,-.117,.173],.008,.03,.046,ls,[.13,0,-h*.35]),o([h*.077,-.12,.17],[h*.085,-.118,.17],.012,.012,uh);s([0,-.153,.023],.136,.072,.146,ls,[.01,0,0]),s([.002,-.18,.02],.136,.041,.135,r,[.028,0,0]),s([0,-.122,.014],.122,.03,.113,us),o([0,-.115,0],[0,-.096,0],.046,.042,gr),o([0,-.095,0],[0,-.093,0],.031,.031,t,!0),a(.041,.0032,n,[-Hn*.5,0,0],!0,Er,[0,-.093,0]);for(let h=0;h<4;h++){const v=(h-1.5)*.032,p=[.002,.011,.002,-.016][h],g=[v,-.148,-.036],m=[v*1.29,-.12,-.092-p],w=[v*1.43,-.07,-.105-p],y=[v*1.43,-.042-p,-.093-p];o(g,m,.019,.016,ls),o(m,w,.016,.014,r),o(w,y,.014,.0125,us);for(const b of[m,w])c(b,.016,gr,!1,1);c(y,.013,r,!1,1),s([y[0],y[1]+.004,y[2]+.01],.012,.012,.004,n,[.4,0,0],!0)}const d=[[-.038,-.145,.047],[-.078,-.119,.051],[-.105,-.078,.033],[-.103,-.046,.014]];for(let h=0;h<3;h++){const v=.024-h*.003;o(d[h],d[h+1],v,v-.002,h===1?r:us),c(d[h],v,gr,!1,1)}c(d[3],.017,r,!1,1),s([-.11,-.072,.048],.018,.026,.006,t,[.6,0,.22],!0);for(let h=0;h<3;h++)a(.026-h*.004,.0016,t,[Hn/2,0,0],!0,Er,[0,-.083+h*.011,0],18);return i.finish("Arc glove")}function tS(i,e,t,n,r){const{link:s,rim:o,gem:a,pad:l,ball:c,part:u}=e,f=(p,g)=>{for(let m=0;m<p;m++)g(m*Er/p,m)},d=(p,g,m,w=t,y=.004,b=!0,A=0)=>o(g,y,w,[0,0,p],b,m,[0,0,A],20),h=(p,g,m,w,y=0,b=Hn/2)=>f(p,A=>s(st(A+b,g,y),st(A+b+Er/p,g,y),w,w,m,!0,6)),v=(p,g,m,w,y=t,b=0)=>a(st(p,g,b),m,w,y,[0,0,p-Hn/2],!0);switch(i){case 0:f(3,p=>{d(p,.074,1.55,r,.009,!1),d(p+.04,.075,1.39,t,.004,!0,.0075),v(p+1.76,.081,.009,.022,n),c(st(p,.065,.013),.005,si,!0)});break;case 1:for(let p=0;p<3;p++){const g=.058+.017*p;for(const m of[p*.7,p*.7+Hn])d(m,g,2.36,p===1?n:t,.0035,!0,(p-1)*.008),c(st(m,g,(p-1)*.008),.0057,si,!0)}break;case 2:f(3,p=>{const g=st(p,.068,.01);s(st(p,.036),g,.007,.01,r);for(const m of[-1,1])s(g,st(p+m*.26,.084),.007,.005,t,!0),s(st(p+m*.26,.084),st(p+m*.18,.114),.005,5e-4,n,!0)}),h(3,.068,n,.0018,.012,0);break;case 3:f(6,(p,g)=>{v(p,.074,.014,g%2?.021:.042,g%2?n:t),d(p-.45,.067,.7,r,.006,!1,-.01),v(p+.12,.071,.004,.021,si,.011)});break;case 4:h(5,.095,t,.0038,.005),f(5,p=>{s(st(p+Hn/2,.095),st(p+Hn/2+Er*2/5,.095),.002,.002,n,!0,6),a(st(p+Hn/2,.095),.008,.014,si,[0,0,p],!0)});break;case 5:f(4,p=>{d(p,.083,1.04,r,.009,!1);for(let g=0;g<3;g++)d(p+.08*g,.078+g*.008,1.15-.19*g,g===2?n:t,.0026,!0,.008);s(st(p+1.04,.083,.002),st(p+1.38,.053,.029),.009,.001,n,!0)});break;case 6:f(2,(p,g)=>{const m=g?t:n,w=st(p,.081);c(w,.022,m,!0,1),c(st(p,.081,.017),.009,si,!0);for(let y=0;y<11;y++){const b=p-.19-y*.159;c(st(b,.082-.0011*y,.003*y),.0115*(1-y/12),m,!0)}});break;case 7:for(const p of[-1,1]){const g=p>0?t:n;h(3,.094,g,.003,-p*.031,p*Hn/2),f(3,m=>{const w=st(m+p*Hn/2,.094,-p*.031);s(w,[0,0,p*.082],.003,.001,g,!0,6),c(w,.008,si,!0)})}break;case 8:h(6,.063,t,.0035),f(6,(p,g)=>{const m=p+Hn/2,w=g%2?.006:-.006,y=st(m,.085,w),b=g%2?n:t;s(st(m,.063),y,.003,.003,b,!0,6),s(y,st(m+.23,.097,w),.003,.003,b,!0,6),l(st(m+.23,.097,w),.015,.017,.015,b,[0,0,m],!0)});break;case 9:f(14,(p,g)=>{const m=.061+.025*Wn(g*6.7)**2,w=st(p,m,.025*Wn(g*13));a(w,.012,.022,4335663,[g*.22,0,p-.75]),a(st(p,m,w[2]+.008),.007,.018,g%2?t:n,[g*.22,0,p-.75],!0)});break;case 10:o(.065,.007,13340221),o(.076,.0025,n,[0,0,0],!0),f(16,(p,g)=>{v(p,.088,g%2?.004:.008,g%2?.009:.025,g%2?t:n),c(st(p,.066,.007),.0038,si,!0)});break;case 11:f(2,(p,g)=>{d(p,.079,2.53,g?n:t,.008),d(p+.069,.092,1.73,g?t:n,.002),v(p+2.78,.084,.01,.021,si)}),u(new Zi(.07,.003,6,34),si,[0,0,0],[.23,1.15,.73],!0);break}return e.finish(C0[i][0]+" orbit")}function nS(i=0){const e=Number.isInteger(i)&&i>=0&&i<C0.length?i:0,[t,n,r,s]=C0[e],o=new cn,a=new cn,l=new cn;o.name=t,o.add(a);const c=new Gs({vertexColors:!0,roughness:.42,metalness:.29}),u=new Ur({vertexColors:!0,toneMapped:!1}),f=()=>QM(c,u),d=eS(f(),e,n,r,s),h=tS(e,f(),n,r,s);a.add(d,l),l.add(h);const v={time:{value:0},power:{value:0},primary:{value:new Ie(n)},secondary:{value:new Ie(r)},eclipse:{value:e===11?1:0}},p=new Ht({uniforms:v,vertexShader:`
      varying vec3 n;
      varying vec3 v;
      varying vec3 w;
      void main(){
        vec4 mv=modelViewMatrix*vec4(position,1.);
        n=normalMatrix*normal;
        v=-mv.xyz;
        w=normalize(position);
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`
      uniform float time,power,eclipse;
      uniform vec3 primary, secondary;
      varying vec3 n; varying vec3 v; varying vec3 w;
      void main(){
        float f=1.-abs(dot(normalize(n),normalize(v)));
        float ripples=sin(w.y*8.+w.x*4.+2.1*sin(w.z*5.+time)+time*1.7);
        vec3 base=mix(primary,secondary,.33+.31*ripples);
        float band=pow(max(0.,ripples),10.);
        vec3 c=base*(.57+.33*(1.-f)) + .45*band + .7*pow(f,2.);
        c=mix(c,vec3(.009,.004,.024)+primary*pow(f,2.)*2.7,eclipse);
        gl_FragColor=vec4(mix(c,vec3(1.),power*.95),1.);
        #include <colorspace_fragment>
      }`}),g=new gt(new Hs(e===11?.053:.044,e===7?0:3),p);l.add(g);const m=f();for(let S=0;S<15;S++){const R=S*2.39996;m.ball(st(R,.092+.025*Wn(S*12.49),.047*Wn(S*3.4)),.0016+.0016*A0(S*4.83)**2,S%2?n:r,!0)}const w=m.finish("Ion motes");l.add(w);const y=new Ht({uniforms:v,transparent:!0,depthWrite:!1,blending:ic,vertexShader:"varying vec2 p;void main(){p=uv*2.-1.;vec4 origin=modelViewMatrix*vec4(0.,0.,0.,1.);origin.xy+=position.xy;gl_Position=projectionMatrix*origin;}",fragmentShader:`
      varying vec2 p;
      uniform vec3 primary;
      uniform float power;
      void main(){
        float a=max(0.,1.-dot(p,p));
        float s=.32+1.15*power;
        gl_FragColor=vec4(primary,s*a*a*a);
      }`}),b=new gt(new Zn(.384,.384),y);b.position.z=-.035,l.add(b);const A=f();A.rim(.071,.0032,r,[0,0,0],!0);for(let S=0;S<8;S++){const R=S*Er/8;A.link(st(R,.05),st(R,.073+S%2*.021,-.021),.004,35e-5,si,!0,5)}const I=A.finish("Release");l.add(I);const x=new Et;x.name="origin",x.position.set(0,0,-.024),l.add(x);let C=1,M=!1;return o.userData.fire=()=>{C=0,I.scale.setScalar(.63),I.position.z=0,I.visible=!0,v.power.value=1},o.userData.update=(S,R=1/60,_=0,E=16/9)=>{if(M)return;C+=Math.max(0,R);const P=Math.exp(-C*19),U=Math.max(0,Math.sin(C*23))*Math.exp(-C*12),T=Math.min(1,Math.max(0,_)),D=gc.smoothstep(E,.42,1.48),N=(.72+.28*D)*(1-.09*T),k=Math.min(.252,.171*E);a.position.set(k*(1-.356*T),-.134-.043*(1-D)-.043*T,-.623+.054*U),a.scale.setScalar(N),a.rotation.set(.081+.13*U,.228+.11*D,-.18-.04*Wn(S*1.56)),d.rotation.x=.03*Wn(S*2.58)+.08*U,l.position.set(0,.007+.009*Wn(S*3.04),-.012),l.scale.setScalar(1+.025*Wn(S*3.5)-.12*U),h.rotation.set(-.16+.19*Wn(S*1.74+e),-.39-.19*D+.22*A0(S*1.23+e),S*(e%2?-1:1)*(.59+e%4*.26)+P*.18),g.rotation.set(S*.42,S*.74,S*.21),g.scale.setScalar(1+.042*Wn(S*6.2)+.34*P),w.rotation.set(S*.31,-S*.18,-S*.97),I.visible=C<.15,I.scale.setScalar(.55+C*4),I.position.z=-C*1.06,v.time.value=S,v.power.value=P},o.userData.dispose=()=>{if(!M){M=!0,o.traverse(S=>S.geometry?.dispose());for(const S of[c,u,p,y])S.dispose();o.clear()}},o.userData.update(0,0,0,16/9),o}const iS=[oM,dM,zM,KM],rS=i=>iS[i](),sn=(...i)=>new z(...i),{PI:Ci,sin:Ti,cos:$a,exp:Cd,random:fs}=Math,fh=sn(0,1,0),Vn=(i,e,t,n)=>i+(e-i)*(1-Cd(-t*n)),vo=new Ie(16777215),sS=new Ie(13037055),oS=new Ie(926516),xo=Mt.map(i=>new Ie(i.color)),R0=Nt.map(i=>new Ie(i.color));function aS(i){const e=new cn,t=new Et,n=sn(),r=new Ie,s=[];i.add(e);function o(_,E,P={}){const U=new Ur({toneMapped:!1,...P}),T=new No(_,U,E);return T.instanceMatrix.setUsage(vs),T.frustumCulled=!1,T.count=0,e.add(T),s.push(T),(D,N,k,W,G,K)=>{T.count>=E||(t.position.copy(D),N?t.quaternion.copy(N):t.quaternion.identity(),t.scale.set(k,W,G),t.updateMatrix(),T.setMatrixAt(T.count,t.matrix),T.setColorAt(T.count++,K))}}const a=o(new di(1,1,1,6,1,!0),220),l=o(new di(1,1,1,6,1,!0),110,{transparent:!0,depthWrite:!1,blending:ic,opacity:.27}),c=o(new Zi(1,.018,4,42),70,{transparent:!0,depthWrite:!1,opacity:.87}),u=o(new yc(1),340),f=o(new lu(1,22),24,{depthWrite:!1,transparent:!0,opacity:.26}),d=new wt().setFromAxisAngle(sn(1,0,0),-Ci/2),h=new wt,v=sn(),p=sn(),g=sn(),m=sn(),w=[],y=[],b=[];function A(_,E,P,U,T=!1){n.subVectors(E,_);const D=n.length();D<.001||(h.setFromUnitVectors(fh,n.multiplyScalar(1/D)),v.lerpVectors(_,E,.5),a(v,h,P,D,P,U),T&&l(v,h,P*3.6,D,P*3.6,U))}function I(_,E,P,U){for(let T=0;T<U;T++){const D=sn(fs()-.5,fs()-.25,fs()-.5).normalize().multiplyScalar(P*(.4+fs()));y.push({at:_.clone(),v:D,age:0,c:T%4?E:vo,life:.2+fs()*.32,size:.018+fs()*.037})}y.length>280&&y.splice(0,y.length-280)}function x(_,E,P,U,T=d){b.push({at:_.clone(),c:E,r:P,life:U,rotation:T,age:0}),b.length>48&&b.shift()}function C(_,E,P,U){const T=R0[P],D=[.019,.012,.018,.013,.042,.018,.031,.019,.011,.014,.032,.053][P],N=[.121,.081,.13,.135,.186,.098,.162,.157,.092,.14,.174,.225][P];w.push({start:_,end:E,tint:T,width:D,time:N,age:0,stage:P}),w.length>48&&w.shift(),U&&I(E,T,2.6,6)}function M(_){for(const E of s)E.count=0;for(let E=w.length-1;E>=0;E--){const P=w[E],U=P.age/P.time;if(U>=1){w.splice(E,1);continue}const T=P.width*(1-U);p.lerpVectors(P.start,P.end,U*U*.95),g.copy(P.end),A(p,g,T,P.tint,!0);const D=.5+.35*U;if(m.lerpVectors(p,g,D),A(m,g,T*.53,vo),[2,4,6,7,10,11].includes(P.stage)){h.setFromUnitVectors(sn(0,0,1),n);const N=.083+U*P.width*2;c(m,h,N,N,N,P.tint),u(m,h,T*2,T*2,T*4,vo)}P.age+=_}for(let E=y.length-1;E>=0;E--){const P=y[E],U=P.age/P.life;if(U>=1){y.splice(E,1);continue}m.copy(P.at).addScaledVector(P.v,P.age*(1-U*.43)),m.y-=3*P.age*P.age,h.setFromUnitVectors(fh,n.copy(P.v).normalize());const T=P.size*(1-U);u(m,h,T,T*2.42,T,P.c),P.age+=_}for(let E=b.length-1;E>=0;E--){const P=b[E],U=P.age/P.life;if(U>=1){b.splice(E,1);continue}const T=.1+P.r*U*(2-U);m.copy(P.at),m.y+=U*.24,r.copy(P.c).lerp(vo,.39*U),c(m,P.rotation,T,T,T*(1-U),r),P.age+=_}}function S(_,E,P,U){const T=_.position,D=xo[E.hero],k=.48/(1+Math.max(0,T.y-U)*.31);m.set(T.x,U+.11,T.z),f(m,d,k,k*.76,1,oS);const W=E.safe>0,G=W?sS:D;if(!(!W&&!(E.active>0))){for(let K=0;K<2;K++){const V=(P*1.67+K*.5)%1;m.copy(T),m.y+=.08+V*(W?1.8:1.15);const Y=W?.46+.153*Ti(V*Ci):.32+.13*Ti(V*Ci);c(m,d,Y,Y,Y,G)}if(E.hero===0&&E.active>0)for(const K of[-1,1])p.set(.17*K,1.29,-.13).applyQuaternion(_.quaternion).add(T),g.copy(p),g.x-=(E.vx||0)*.119,g.z-=(E.vz||0)*.119,g.y-=.14,A(p,g,.012,G,!0)}}function R(){for(const _ of s)_.visible=_.count>0,_.visible&&(_.instanceMatrix.needsUpdate=!0,_.instanceColor.needsUpdate=!0)}return{cast:C,pop:I,ripple:x,runner:S,update:M,commit:R,dispose(){i.remove(e);for(const _ of s)_.geometry.dispose(),_.material.dispose(),_.dispose()}}}function cS(i){const{center:e,radius:t,world:n}=i,r=[],s=[],o=[],a=432;for(let c=0;c<=a;c++){const u=c*Ci*2/a,f=e.x+t*$a(u),d=e.z+t*Ti(u),h=n.floor(f,d);r.push(f,h-.1,d,f,h+3.1,d),s.push(c/a,0,c/a,1),c<a&&o.push(c*2,c*2+1,c*2+2,c*2+2,c*2+1,c*2+3)}const l=new et;return l.setAttribute("position",new we(r,3)),l.setAttribute("uv",new we(s,2)),l.setIndex(o),new gt(l,new Ht({transparent:!0,depthWrite:!1,side:an,uniforms:{time:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float time;
    void main(){
      float post=1.-smoothstep(.025,.045,abs(fract(v.x*60.)-.5));
      float stripe=step(.57,fract(v.x*180.-v.y*1.8+time*.42));
      float a=.15*pow(1.-v.y,3.)+.55*post*pow(1.-v.y,2.);
      a+=.7*step(.061,v.y)*step(v.y,.086);
      a+=.34*stripe*step(.103,v.y)*step(v.y,.172);
      gl_FragColor=vec4(.09,.8,1.,a);
      #include <colorspace_fragment>
    }`}))}function lS(i,e){const t=rS(i.hero);t.traverse(u=>{u.castShadow=!1});const n=document.createElement("canvas");n.width=320,n.height=80;const r=n.getContext("2d"),s=new cu(n);s.colorSpace=Yt,s.generateMipmaps=!1,s.minFilter=jn;const o=new xg(new $h({map:s,depthWrite:!1,transparent:!0})),a=Mt[i.hero].color;let l="";function c(u,f){const d=Math.ceil(gn(u,0,100)),h=d+"-"+f;l!==h&&(l=h,r.clearRect(0,0,320,80),r.fillStyle="rgba(8,15,31,.84)",r.fillRect(16,4,288,68),r.fillStyle=a,r.fillRect(16,4,7,68),r.font="900 34px system-ui, sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillStyle="#f7faff",r.fillText((ui[i.id]||Mt[i.hero].name).toUpperCase()+(f?"  ◇":""),160,29,243),r.fillStyle="#455366",r.fillRect(35,53,251,9),r.fillStyle=f?"#baf6ff":d<33?"#ff6559":a,r.fillRect(35,53,Math.max(1,251*d/100),9),s.needsUpdate=!0)}return e.add(t,o),{body:t,tag:o,label:c,life:-1,slide:0,speed:0,hp:100,dispose(){e.remove(t,o),t.userData.dispose(),s.dispose(),o.material.dispose()}}}async function uS(i,e=()=>{}){const t=new $y({canvas:i,antialias:!0,powerPreference:"high-performance"});t.autoClear=!1;const n=new lf,r=new _n(66,1,.052,500),s=new lf,o=new _n(65,1,.015,8),a=new ud(16772565,2.3);a.position.set(3,6,2),s.add(a,new cd(16776959,10205388,2));let l=0,c=0,u=1,f=0,d=0;function h(V=!1){const Y=i.clientWidth||innerWidth,te=i.clientHeight||innerHeight;if(!V&&Y===l&&te===c)return;l=Y,c=te;const $=Math.min(devicePixelRatio||1,2,Math.sqrt(214e4/(Y*te)));t.setPixelRatio($*u),t.setSize(Y,te,!1),r.aspect=o.aspect=Y/te,r.updateProjectionMatrix(),o.updateProjectionMatrix()}h();const v=await nM(n,t,e),p=new Map;let g,m,w,y,b,A,I=-1,x=-1,C=0,M=0,S=0,R=0,_=0,E=0,P=0,U=0,T=0;function D(){for(const V of p.values())V.dispose();p.clear(),w&&(n.remove(w),w.geometry.dispose(),w.material.dispose()),b&&(s.remove(b),b.userData.dispose()),y?.dispose(),m?.dispose(),m=null,w=y=g=b=A=null,x=I=-1}function N(V,Y){D(),g=V,y=aS(n),m=IM(n,s),w=cS(g),n.add(w),C=f=d=R=T=0,r.rotation.set(Y?.pitch||0,Y?.yaw||0,0,"YXZ"),h()}function k(V,Y,te){const $=V.life!==x;$&&(x=V.life,P=V.y,M=S=_=E=U=0,r.fov=66);const H=gn(V.speed/9.2,0,1),Z=gn((V.speed-5.35)/3.85,0,1.38);U=Vn(U,V.hp>0?0:1,4.7,Y),M=Vn(M,V.sliding>0?1:0,17,Y),S=Vn(S,te&&V.hp>0?1:0,17,Y),_=Vn(_,V.grounded&&V.hp>0?H*(1-M):0,11,Y),R+=Y*(5+H*7.6);const pe=(V.vx*$a(V.yaw)-V.vz*Ti(V.yaw))/9.2;E=Vn(E,(-pe*.027-M*.051)*(1-S*.8),9,Y),P=V.grounded?Vn(P,V.y,24,Y):V.y;const xe=P+1.59-M*.7-U*.72+Ti(2*R)*.021*_*(1-S);r.position.set(V.x,xe,V.z),r.rotation.set(V.pitch,V.yaw,E+U*.17,"YXZ"),r.fov=Vn(r.fov,66+7*Z*(1-S)-S*22+M*2,11,Y),r.updateProjectionMatrix(),v.update(r.position,$),I!==V.stage&&(b&&(s.remove(b),b.userData.dispose()),I=V.stage,b=nS(I),s.add(b),A=b.getObjectByName("origin"),T=$?0:1),T=Vn(T,0,12,Y);const De=gn(V.reload/Nt[I].refill,0,1),We=Ti(De*Ci),B=_*(1-S*.85);b.position.set(.018*B*Ti(R)-We*.02,-.012*B*$a(2*R)-T*.23-We*.112-.043*M,.058*We),b.rotation.set(T*-.24+We*.074,We*.2,-E+Ti(R)*B*.035+We*.34),b.userData.update(C,Y,S,r.aspect)}function W(V,Y,te){const $=2*Math.tan(r.fov*Ci/360)/c;for(const[H,Z]of p)V.players.some(pe=>pe.id===H)||(Z.dispose(),p.delete(H));for(const H of V.players){if(H.id===Y.id)continue;let Z=p.get(H.id);Z||(Z=lS(H,n),p.set(H.id,Z));const{body:pe,tag:xe}=Z;if(pe.visible=xe.visible=H.hp>0,!pe.visible)continue;const De=pe.position,We=H.life===Z.life?1-Cd(-25*te):1;De.x+=(H.x-De.x)*We,De.y+=(H.y-De.y)*We,De.z+=(H.z-De.z)*We;const B=H.yaw+Ci-pe.rotation.y;pe.rotation.y+=Math.atan2(Ti(B),$a(B))*We,Z.speed=Vn(Z.speed,gn(H.speed/8.3,0,1),13,te),Z.slide=Vn(Z.slide,H.sliding>0?1:0,16,te),Z.hp=H.life===Z.life?Vn(Z.hp,H.hp,17,te):H.hp,Z.life=H.life;const ce=gn(1-(V.clock-H.lastFire)*5,0,1),ae=H.hero===1?1-H.active/Mt[1].duration:1;pe.userData.update(C+H.id*.593,Z.speed,Z.slide,!H.grounded,ce,!1,ae),y.runner(pe,H,C,v.floor(De.x,De.z));const re=De.distanceTo(r.position);if(xe.visible=re<63&&g.world.clear(Y.x,Y.z,H.x,H.z),xe.visible){Z.label(Z.hp,H.safe>0);const se=gn(110-re*1.2,57,104)*re*$;xe.position.set(De.x,De.y+2.025-.68*Z.slide+se*.126,De.z),xe.scale.set(se,se*.25,1),xe.material.opacity=gn((63-re)/13,0,1)}}}function G(V,Y,te){const $=V.id===te.id;if(V.type==="cast"){const H=sn(...V.at);if($){b.userData.fire(),A.getWorldPosition(H);const Z=Math.tan(r.fov*Ci/360)/Math.tan(o.fov*Ci/360);H.x*=Z,H.y*=Z,H.applyQuaternion(r.quaternion).add(r.position)}for(const Z of V.ends){const pe=sn(...Z),xe=Math.ceil(H.distanceTo(pe)*3);for(let De=1;De<xe;De++){const We=De/xe,B=H.x+(pe.x-H.x)*We,ce=H.z+(pe.z-H.z)*We,ae=H.y+(pe.y-H.y)*We;if(ae<v.floor(B,ce)||g.world.blocked(B,ce)){pe.set(B,ae,ce),V.hit.length||y.pop(pe,R0[V.stage],1.26,3);break}}y.cast(H,pe,V.stage,V.hit.length>0)}}else if(V.type==="point"){const H=Y.players.find(pe=>pe.id===V.out);if(!H)return;const Z=sn(H.x,H.y+.1,H.z);y.ripple(Z,R0[V.stage],1.72,.43),Z.y+=H.sliding?.53:.96,y.pop(Z,xo[H.hero],4.4,47),y.pop(Z,vo,3.1,12)}else if(V.type==="receipt"){const H=sn(...V.at);y.pop(H,xo[1],2.5,V.target===null?8:26),y.ripple(H,xo[1],.86,.24)}else if(V.type==="power"){const H=$?te:Y.players.find(xe=>xe.id===V.id);if(!H)return;const Z=sn(H.x,H.y+.16,H.z),pe=xo[H.hero];if(H.hero===1)return;y.ripple(Z,pe,2.25,.46),y.pop(Z,pe,H.hero===2?5.3:2.5,19)}}function K(V,Y,te,$=!1,H=[]){if(!(!g||!Y)){if(te=gn(te,0,.1),C+=te,C>1&&te>0&&(d+=te,f++),d>2){const Z=f/d,pe=gn(u+(Z<39?-.14:Z>57?.07:0),.6,1);f=d=0,pe!==u&&(u=pe,h(!0))}h(),k(Y,te,$),w.material.uniforms.time.value=C;for(const Z of H)G(Z,V,Y);y.update(te),W(V,Y,te),m.frame(V,Y,r.aspect),y.commit(),t.clear(),t.render(n,r),Y.hp>0&&(t.clearDepth(),t.render(s,o))}}return{world:v,scene:n,camera:r,begin:N,frame:K,stop:D}}const El={Space:"jump",KeyC:"slide",ControlLeft:"slide",ControlRight:"slide",KeyQ:"ability",KeyG:"throwGas",KeyR:"reload"},fS=new Set(["KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight","KeyF","Tab","ArrowLeft","ArrowRight","ArrowDown","ArrowUp","Escape","KeyP"]),zi=(i,e,t)=>Math.min(t,Math.max(e,i));function hS(i,e){const t=i.ownerDocument,n=t.defaultView,r=V=>t.getElementById(V),s=e.active,o=new Set,a=new Set,l=new Map,c=r("stick"),u=c?.firstElementChild,f=new AbortController,d=(V,Y,te)=>V?.addEventListener(Y,te,{signal:f.signal});let h=0,v=0,p=1,g=0,m=0,w=!1,y=!1,b=!1,A=!1,I=!1,x=!1,C=0,M=!1;const S=V=>{for(const Y of l.values())if(Y.kind===V)return!0;return!1},R=()=>y||S("aim"),_=()=>{const V=o.has("Tab")||S("board");b!==V&&(b=V,e.board?.(V))},E=()=>{g=m=0,u&&(u.style.transform="none")};function P(){C++,o.clear(),a.clear(),y=w=A=I=x=!1;const V=Array.from(l);l.clear();for(const[Y,{node:te}]of V)te.hasPointerCapture?.(Y)&&te.releasePointerCapture(Y);E(),_(),t.pointerLockElement===i&&t.exitPointerLock?.()}function U(){!s()||M||(M=!0,P(),e.pause?.())}function T(){if(M=!1,n.matchMedia("(pointer: coarse)").matches)return;if(t.pointerLockElement===i){x=!0;return}if(!i.requestPointerLock){A=!0;return}if(I)return;const V=++C;A=!1,I=!0;const Y=()=>{V!==C||x||(I=!1,A=!0)};try{i.requestPointerLock()?.then(()=>{V===C&&t.pointerLockElement===i&&(x=!0,I=A=!1)},Y)}catch{Y()}}d(t,"pointerlockchange",()=>{if(t.pointerLockElement===i){if(!s()||M||!I&&!x){t.exitPointerLock?.();return}x=!0,I=A=!1}else x&&(x=!1,U())}),d(t,"pointerlockerror",()=>{I&&!x&&(A=!0,I=!1)}),d(n,"blur",U),d(t,"visibilitychange",()=>{t.hidden&&U()}),d(r("pause"),"click",U);function D(V){V==="jump"&&!a.has(V)&&e.sound?.("jump"),a.add(V)}d(n,"keydown",V=>{if(!s()||M||V.altKey||V.metaKey)return;const Y=V.code;if(!(!fS.has(Y)&&!El[Y])&&(V.preventDefault(),!(V.repeat||o.has(Y)))){if(Y==="Escape"||Y==="KeyP"){U();return}o.add(Y),Y==="Tab"&&_(),Y==="KeyF"&&a.add("fire"),El[Y]&&D(El[Y])}}),d(n,"keyup",V=>{o.delete(V.code),V.code==="Tab"&&_()});function N(V,Y,te){const $=(te?.0047:.00208)*p*(R()?.53:1);h-=V*$,v=zi(v-Y*$,-1.45,1.45)}d(t,"mousemove",V=>{s()&&!M&&(t.pointerLockElement===i||A&&V.target===i)&&N(V.movementX,V.movementY,!1)}),d(i,"contextmenu",V=>{s()&&V.preventDefault()}),d(i,"pointerdown",V=>{!s()||M||V.pointerType!=="mouse"||(V.button===0&&(w=!0,a.add("fire")),V.button===2&&(y=!0),A&&T())}),d(n,"mousedown",V=>{!s()||M||V.target!==i||(V.button===0&&(w=!0,a.add("fire")),V.button===2&&(y=!0))}),d(n,"mouseup",V=>{V.button===0&&(w=!1),V.button===2&&(y=!1)});function k(V,Y){const te=(V.clientX-Y.x)/Y.radius,$=(V.clientY-Y.y)/Y.radius,H=Math.hypot(te,$),Z=zi((H-.095)/.905,0,1)/Math.max(.001,H);g=te*Z,m=$*Z,u&&(u.style.transform="translate("+g*Y.radius*.79+"px,"+m*Y.radius*.79+"px)")}function W(V){const Y=l.get(V.pointerId);Y&&(l.delete(V.pointerId),Y.kind==="stick"&&E(),Y.kind==="board"&&_())}function G(V,Y,te){d(V,"pointerdown",$=>{if(!s()||M||Y==="look"&&$.pointerType==="mouse"||S(Y))return;$.preventDefault();const H={node:V,kind:Y,x:$.clientX,y:$.clientY};if(l.set($.pointerId,H),V.setPointerCapture?.($.pointerId),Y==="stick"){const Z=V.getBoundingClientRect();H.x=Z.x+Z.width/2,H.y=Z.y+Z.height/2,H.radius=Math.max(1,Math.min(Z.width,Z.height)*.38),k($,H)}Y==="board"&&_(),te&&D(te)}),d(V,"pointermove",$=>{if(!s()||M)return;const H=l.get($.pointerId);!H||H.node!==V||(Y==="stick"&&k($,H),(Y==="look"||Y==="fire"||Y==="aim")&&(N($.clientX-H.x,$.clientY-H.y,!0),H.x=$.clientX,H.y=$.clientY))}),d(V,"lostpointercapture",W)}d(n,"pointerup",W),d(n,"pointercancel",V=>{V.pointerType==="mouse"&&(w=y=!1),W(V)}),G(i,"look"),G(c,"stick");for(const[V,Y]of Object.entries({slide:"slide",fire:"fire",boost:"jump",aim:null,reload:"reload",skill:"ability",throwGas:"throwGas",board:null}))G(r(V),V,Y);function K(V=0){const Y=s()&&!M,te=Z=>+(Y&&o.has(Z)),$=Z=>Y&&a.has(Z);if(Y){const Z=zi(V,0,.1)*p*(R()?.53:1);h+=(te("ArrowLeft")-te("ArrowRight"))*2.35*Z,v=zi(v+(te("ArrowUp")-te("ArrowDown"))*1.68*Z,-1.45,1.45)}const H={forward:Y?zi(te("KeyW")-te("KeyS")-m,-1,1):0,right:Y?zi(te("KeyD")-te("KeyA")+g,-1,1):0,sprint:Y&&!!(te("ShiftLeft")||te("ShiftRight")||Math.hypot(g,m)>.88),jump:$("jump"),slide:$("slide"),ability:$("ability"),throwGas:$("throwGas"),reload:$("reload"),fire:Y&&!!(w||te("KeyF")||$("fire")||S("fire")),zoom:Y&&R(),yaw:h,pitch:v};return a.clear(),H}return{grab:T,reset:P,sample:K,setLook(V,Y=0){h=V,v=zi(Y,-1.45,1.45)},get zoom(){return s()&&!M&&R()},get sensitivity(){return p},set sensitivity(V){Number.isFinite(Number(V))&&(p=zi(Number(V),.1,4))},dispose(){P(),f.abort()}}}const dS=Math.PI*2,po=i=>Math.max(0,Math.min(1,i)),Tl=640,Cl=i=>i&&Number.isFinite(i.x)&&Number.isFinite(i.y)&&Number.isFinite(i.z);function pS(i){const e=new cn;e.name="Stink clouds";let t=0,n=0;const r=new Map,s=new Zn(1,1),o=new Uo(new Float32Array(Tl*4),4).setUsage(vs);s.setAttribute("params",o);const a=new Ht({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{seconds:{value:0}},vertexShader:`
      attribute vec4 params;
      varying vec2 v;
      varying vec4 info;
      varying float fade;
      void main(){
        vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
        c.xy+=position.xy*vec2(instanceMatrix[0].x,instanceMatrix[1].y);
        fade=smoothstep(.15,1.15,-c.z);
        info=params;v=uv*2.-1.;gl_Position=projectionMatrix*c;
      }`,fragmentShader:`
      uniform float seconds;
      varying vec2 v;
      varying vec4 info;
      varying float fade;
      void main(){
        float r=length(v),a=info.y*fade;
        if(r>=1. || a<.002)discard;
        vec3 color;
        if(info.x<.5){
          float t=seconds*1.6+info.z;
          vec2 d=v+.087*sin(v.yx*4.5+vec2(t,-t))+.044*sin(v.yx*8.-t);
          float curl=sin(d.x*4.+t)*cos(d.y*5.-t);
          color=mix(vec3(.07,.36,.01),vec3(.73,1.,.105),clamp(.48+.26*curl+v.y*.45+info.w,0.,1.));
          a*= (1.-smoothstep(.1,1.,length(d)))*(1.-smoothstep(.68,1.,r))*(.85+.15*curl);
        } else if(info.x<1.5) {
          float rim=smoothstep(.56,.92,r);
          float glint=1.-smoothstep(.045,.22,length(v-vec2(-.34,.51)));
          color=mix(vec3(.34,.90,.02),vec3(.93,1.,.57),rim*.65+glint);
          a*=(.18+rim*.69+glint*.7)*(1.-smoothstep(.89,1.,r));
        } else {
          float core=1.-smoothstep(.25,.37,r);
          color=mix(vec3(.35,1.,.008),vec3(.92,1.,.25),core);
          a*=core+.45*pow(1.-r,2.);
        }
        gl_FragColor=vec4(color,clamp(a,0.,1.));
        #include <colorspace_fragment>
      }`}),l=new No(s,a,Tl);l.instanceMatrix.setUsage(vs),l.frustumCulled=!1,l.count=0,l.renderOrder=3,e.add(l);const c=new pu(.978,1,80);c.rotateX(-Math.PI/2);const u=new Uo(new Float32Array(12),1).setUsage(vs);c.setAttribute("opacity",u);const f=new No(c,new Ht({transparent:!0,depthWrite:!1,vertexShader:`
      attribute float opacity;
      varying float alpha;
      varying vec2 p;
      void main(){
        p=position.xz;alpha=opacity;
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying float alpha;
      varying vec2 p;
      void main(){
        float band=fract(atan(p.x,p.y)*5.092958);
        gl_FragColor=vec4(.49,1.,.09,alpha*smoothstep(.08,.2,band));
        #include <colorspace_fragment>
      }`}),12);f.instanceMatrix.setUsage(vs),f.count=0,f.frustumCulled=!1,e.add(f);const d=new gt(new Zn(2,2),new Ht({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{strength:{value:0}},vertexShader:"varying vec2 v;void main(){v=position.xy; gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform float strength; varying vec2 v; void main(){
      float border=smoothstep(.37,1.35,length(v));
      gl_FragColor=vec4(.37,.86,.055,strength*(.035+border*.39));
      #include <colorspace_fragment>
    }`}));d.frustumCulled=!1,d.renderOrder=100,e.add(d);const h=new $e;function v(m,w,y,b,A,I,x,C=0,M=0){l.count>=Tl||x<.005||(h.makeScale(A,I,1).setPosition(w,y,b),l.setMatrixAt(l.count,h),o.setXYZW(l.count++,m,x,C,M))}function p(m,w,y){t+=Math.min(.1,Math.max(0,y||0)),e.parent||i.add(e),l.count=f.count=0;const b=typeof w=="number"?m.players?.find(C=>C.id===w):w,A=po((b?.poison||0)*1.6);let I=0;for(const C of m.clouds||[]){if(!Cl(C)||!(C.r>0&&C.r<10)||!(C.ttl>0)||f.count>=12)continue;const M=Math.max(0,4.5-C.ttl),S=po(M*8+.23)*po(C.ttl*1.8),R=C.r*(1-.76*Math.exp(-M*10));if(Cl(b)&&b.hp>0){const _=Math.hypot(C.x-b.x,C.z-b.z),E=po((R+1.3-_)/2.65)*po((3.8-Math.abs(C.y-b.y))/1.8);I=Math.max(I,E*S*(b.id===C.owner?.24:.52))}h.makeScale(R,R,R).setPosition(C.x,C.y+.094,C.z),f.setMatrixAt(f.count,h),u.setX(f.count++,.58*S);for(let _=0;_<23;_++){const E=_*2.39996+M*(.43+.02*(_%7)),P=R*(.2+.58*Math.sqrt(_/23))*(1+.07*Math.sin(M*2+_)),U=R*(.66+.14*Math.cos(E*4)),T=C.y+.36+_%4*.34+.22*Math.sin(E+M*2.4);v(0,C.x+Math.cos(E)*P,T,C.z+Math.sin(E)*P,U,1.6+U*.25,S*(_%4===0?.38:.29),_*3.4,-(_%3)*.048)}for(let _=0;_<26;_++){const E=(M*(.49+_%4*.075)+_*.618)%1,P=_*2.71+M*.8+E*.8,U=R*(.33+.57*(_*.531%1))*(1-.13*E),T=(.095+.092*(_%3))*(.8+.35*E);v(1,C.x+Math.cos(P)*U,C.y+.15+E*2.42,C.z+Math.sin(P)*U,T,T,.92*S*Math.sin(Math.PI*E))}}for(const C of m.orbs||[]){if(!Cl(C))continue;let M=r.get(C.id);M||(M=[],r.set(C.id,M));const S=M[0];(!S||Math.hypot(S.x-C.x,S.y-C.y,S.z-C.z)>.08)&&(M.unshift({x:C.x,y:C.y,z:C.z}),M.length>9&&M.pop());for(let R=M.length-1;R>=0;R--){const _=1-R/10,E=M[R];v(2,E.x,E.y,E.z,.85*_,.85*_,R?.68*_:1)}v(1,C.x,C.y,C.z,.41,.41,.94);for(let R=0;R<3;R++){const _=t*9+R*dS/3;v(2,C.x+.19*Math.cos(_),C.y+.19*Math.sin(_),C.z+.15*Math.sin(_+.35),.14,.14,.94)}}for(const C of r.keys())m.orbs?.some(M=>M.id===C)||r.delete(C);a.uniforms.seconds.value=t;const x=b?.hp>0?Math.max(I,A):0;n+=(x-n)*(1-Math.exp(-y*9)),d.visible=n>.005,d.material.uniforms.strength.value=n*(.94+.06*Math.sin(t*5)),l.visible=l.count>0,f.visible=f.count>0,l.visible&&(l.instanceMatrix.needsUpdate=o.needsUpdate=!0),f.visible&&(f.instanceMatrix.needsUpdate=u.needsUpdate=!0)}function g(){e.removeFromParent(),r.clear(),t=n=0;for(const m of e.children)m.geometry.dispose(),m.material.dispose(),m.isInstancedMesh&&m.dispose()}return{frame:p,stop:g}}class mS{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){const e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){const e=[];for(const t of this._parts)e.push(t);return gS(e).buffer}}function gS(i){let e=0;for(const r of i)e+=r.byteLength;const t=new Uint8Array(e);let n=0;for(const r of i){const s=new Uint8Array(r.buffer,r.byteOffset,r.byteLength);t.set(s,n),n+=r.byteLength}return t}function Ad(i){return new _S(i).unpack()}function wd(i){const e=new vS,t=e.pack(i);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}class _S{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){const e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){const e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){const e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){const e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){const e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){const e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){const e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){const e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){const e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);const t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){const t=this.read(e);let n=0,r="",s,o;for(;n<e;)s=t[n],s<160?(o=s,n++):(s^192)<32?(o=(s&31)<<6|t[n+1]&63,n+=2):(s^224)<16?(o=(s&15)<<12|(t[n+1]&63)<<6|t[n+2]&63,n+=3):(o=(s&7)<<18|(t[n+1]&63)<<12|(t[n+2]&63)<<6|t[n+3]&63,n+=4),r+=String.fromCodePoint(o);return this.index+=e,r}unpack_array(e){const t=new Array(e);for(let n=0;n<e;n++)t[n]=this.unpack();return t}unpack_map(e){const t={};for(let n=0;n<e;n++){const r=this.unpack();t[r]=this.unpack()}return t}unpack_float(){const e=this.unpack_uint32(),t=e>>31,n=(e>>23&255)-127,r=e&8388607|8388608;return(t===0?1:-1)*r*2**(n-23)}unpack_double(){const e=this.unpack_uint32(),t=this.unpack_uint32(),n=e>>31,r=(e>>20&2047)-1023,o=(e&1048575|1048576)*2**(r-20)+t*2**(r-52);return(n===0?1:-1)*o}read(e){const t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}}class vS{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{const t=e.constructor;if(e instanceof Array){const n=this.pack_array(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){const n=e;this.pack_bin(new Uint8Array(n.buffer,n.byteOffset,n.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(n=>{this.pack_bin(new Uint8Array(n)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){const n=this.pack_object(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){const t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){const t=this._textEncoder.encode(e),n=t.length;if(n<=15)this.pack_uint8(176+n);else if(n<=65535)this._bufferBuilder.append(216),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(n);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){const t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");const n=r=>{if(r<t){const s=this.pack(e[r]);return s instanceof Promise?s.then(()=>n(r+1)):n(r+1)}};return n(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);const n=Math.floor(Math.log(e)/Math.LN2),r=e/2**n-1,s=Math.floor(r*2**52),o=2**32,a=t<<31|n+1023<<20|s/o&1048575,l=s%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(l)}pack_object(e){const t=Object.keys(e),n=t.length;if(n<=15)this.pack_uint8(128+n);else if(n<=65535)this._bufferBuilder.append(222),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(n);else throw new Error("Invalid length");const r=s=>{if(s<t.length){const o=t[s];if(e.hasOwnProperty(o)){this.pack(o);const a=this.pack(e[o]);if(a instanceof Promise)return a.then(()=>r(s+1))}return r(s+1)}};return r(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){const t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){const t=e/4294967296,n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){const t=Math.floor(e/4294967296),n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}constructor(){this._bufferBuilder=new mS,this._textEncoder=new TextEncoder}}let Rd=!0,Pd=!0;function yo(i,e,t){const n=i.match(e);return n&&n.length>=t&&parseFloat(n[t],10)}function Or(i,e,t){if(!i.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){vu("Unable to polyfill events");return}const r=i.RTCPeerConnection.prototype,s=r.addEventListener;r.addEventListener=function(a,l){if(a!==e)return s.apply(this,arguments);const c=u=>{const f=t(u);f&&(l.handleEvent?l.handleEvent(f):l(f))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(l,c),s.apply(this,[a,c])};const o=r.removeEventListener;r.removeEventListener=function(a,l){if(a!==e||!this._eventMap||!this._eventMap[e])return o.apply(this,arguments);if(!this._eventMap[e].has(l))return o.apply(this,arguments);const c=this._eventMap[e].get(l);return this._eventMap[e].delete(l),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,c])},Object.defineProperty(r,"on"+e,{get(){return this["_on"+e]},set(a){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),a&&this.addEventListener(e,this["_on"+e]=a)},enumerable:!0,configurable:!0})}function xS(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(Rd=i,i?"adapter.js logging disabled":"adapter.js logging enabled")}function yS(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(Pd=!i,"adapter.js deprecation warnings "+(i?"disabled":"enabled"))}function vu(){if(typeof window=="object"){if(Rd)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function xu(i,e){Pd&&console.warn(i+" is deprecated, please use "+e+" instead.")}function MS(i){const e={browser:null,version:null};if(typeof i>"u"||!i.navigator||!i.navigator.userAgent)return e.browser="Not a browser.",e;const{navigator:t}=i;if(t.userAgentData&&t.userAgentData.brands){const n=t.userAgentData.brands.find(r=>r.brand==="Chromium");if(n){const r=parseInt(n.version,10);if(r>=90)return{browser:"chrome",version:r}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(yo(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||i.isSecureContext===!1&&i.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(yo(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(i.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(yo(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=i.RTCRtpTransceiver&&"currentDirection"in i.RTCRtpTransceiver.prototype,e._safariVersion=yo(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function hh(i){return Object.prototype.toString.call(i)==="[object Object]"}function Id(i){return hh(i)?Object.keys(i).reduce(function(e,t){const n=hh(i[t]),r=n?Id(i[t]):i[t],s=n&&!Object.keys(r).length;return r===void 0||s?e:Object.assign(e,{[t]:r})},{}):i}function P0(i,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(n=>{n.endsWith("Id")?P0(i,i.get(e[n]),t):n.endsWith("Ids")&&e[n].forEach(r=>{P0(i,i.get(r),t)})}))}function dh(i,e,t){const n=t?"outbound-rtp":"inbound-rtp",r=new Map;if(e===null)return r;const s=[];return i.forEach(o=>{o.type==="track"&&o.trackIdentifier===e.id&&s.push(o)}),s.forEach(o=>{i.forEach(a=>{a.type===n&&a.trackId===o.id&&P0(i,a,r)})}),r}const ph=vu;function Dd(i,e){if(e.version>=64)return;const t=i&&i.navigator;if(!t.mediaDevices)return;const n=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;const l={};return Object.keys(a).forEach(c=>{if(c==="require"||c==="advanced"||c==="mediaSource")return;const u=typeof a[c]=="object"?a[c]:{ideal:a[c]};u.exact!==void 0&&typeof u.exact=="number"&&(u.min=u.max=u.exact);const f=function(d,h){return d?d+h.charAt(0).toUpperCase()+h.slice(1):h==="deviceId"?"sourceId":h};if(u.ideal!==void 0){l.optional=l.optional||[];let d={};typeof u.ideal=="number"?(d[f("min",c)]=u.ideal,l.optional.push(d),d={},d[f("max",c)]=u.ideal,l.optional.push(d)):(d[f("",c)]=u.ideal,l.optional.push(d))}u.exact!==void 0&&typeof u.exact!="number"?(l.mandatory=l.mandatory||{},l.mandatory[f("",c)]=u.exact):["min","max"].forEach(d=>{u[d]!==void 0&&(l.mandatory=l.mandatory||{},l.mandatory[f(d,c)]=u[d])})}),a.advanced&&(l.optional=(l.optional||[]).concat(a.advanced)),l},r=function(a,l){if(e.version>=61)return l(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){const c=function(u,f,d){f in u&&!(d in u)&&(u[d]=u[f],delete u[f])};a=JSON.parse(JSON.stringify(a)),c(a.audio,"autoGainControl","googAutoGainControl"),c(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=n(a.audio)}if(a&&typeof a.video=="object"){let c=a.video.facingMode;c=c&&(typeof c=="object"?c:{ideal:c});const u=e.version<66;if(c&&(c.exact==="user"||c.exact==="environment"||c.ideal==="user"||c.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!u)){delete a.video.facingMode;let f;if(c.exact==="environment"||c.ideal==="environment"?f=["back","rear"]:(c.exact==="user"||c.ideal==="user")&&(f=["front"]),f)return t.mediaDevices.enumerateDevices().then(d=>{d=d.filter(v=>v.kind==="videoinput");let h=d.find(v=>f.some(p=>v.label.toLowerCase().includes(p)));return!h&&d.length&&f.includes("back")&&(h=d[d.length-1]),h&&(a.video.deviceId=c.exact?{exact:h.deviceId}:{ideal:h.deviceId}),a.video=n(a.video),ph("chrome: "+JSON.stringify(a)),l(a)})}a.video=n(a.video)}return ph("chrome: "+JSON.stringify(a)),l(a)},s=function(a){return e.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,l,c){r(a,u=>{t.webkitGetUserMedia(u,l,f=>{c&&c(s(f))})})};if(t.getUserMedia=o.bind(t),t.mediaDevices.getUserMedia){const a=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(l){return r(l,c=>a(c).then(u=>{if(c.audio&&!u.getAudioTracks().length||c.video&&!u.getVideoTracks().length)throw u.getTracks().forEach(f=>{f.stop()}),new DOMException("","NotFoundError");return u},u=>Promise.reject(s(u))))}}}function Ld(i){i.MediaStream=i.MediaStream||i.webkitMediaStream}function Ud(i,e){if(!(e.version>102))if(typeof i=="object"&&i.RTCPeerConnection&&!("ontrack"in i.RTCPeerConnection.prototype)){Object.defineProperty(i.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(n){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=n)},enumerable:!0,configurable:!0});const t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=r=>{r.stream.addEventListener("addtrack",s=>{let o;i.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(l=>l.track&&l.track.id===s.track.id):o={track:s.track};const a=new Event("track");a.track=s.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[r.stream],this.dispatchEvent(a)}),r.stream.getTracks().forEach(s=>{let o;i.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(l=>l.track&&l.track.id===s.id):o={track:s};const a=new Event("track");a.track=s,a.receiver=o,a.transceiver={receiver:o},a.streams=[r.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else Or(i,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function Nd(i){if(typeof i=="object"&&i.RTCPeerConnection&&!("getSenders"in i.RTCPeerConnection.prototype)&&"createDTMFSender"in i.RTCPeerConnection.prototype){const e=function(r,s){return{track:s,get dtmf(){return this._dtmf===void 0&&(s.kind==="audio"?this._dtmf=r.createDTMFSender(s):this._dtmf=null),this._dtmf},_pc:r}};if(!i.RTCPeerConnection.prototype.getSenders){i.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};const r=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(a,l){let c=r.apply(this,arguments);return c||(c=e(this,a),this._senders.push(c)),c};const s=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(a){s.apply(this,arguments);const l=this._senders.indexOf(a);l!==-1&&this._senders.splice(l,1)}}const t=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(s){this._senders=this._senders||[],t.apply(this,[s]),s.getTracks().forEach(o=>{this._senders.push(e(this,o))})};const n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(s){this._senders=this._senders||[],n.apply(this,[s]),s.getTracks().forEach(o=>{const a=this._senders.find(l=>l.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof i=="object"&&i.RTCPeerConnection&&"getSenders"in i.RTCPeerConnection.prototype&&"createDTMFSender"in i.RTCPeerConnection.prototype&&i.RTCRtpSender&&!("dtmf"in i.RTCRtpSender.prototype)){const e=i.RTCPeerConnection.prototype.getSenders;i.RTCPeerConnection.prototype.getSenders=function(){const n=e.apply(this,[]);return n.forEach(r=>r._pc=this),n},Object.defineProperty(i.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function Fd(i,e){if(e.version>=67||!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender&&i.RTCRtpReceiver))return;if(!("getStats"in i.RTCRtpSender.prototype)){const n=i.RTCPeerConnection.prototype.getSenders;n&&(i.RTCPeerConnection.prototype.getSenders=function(){const o=n.apply(this,[]);return o.forEach(a=>a._pc=this),o});const r=i.RTCPeerConnection.prototype.addTrack;r&&(i.RTCPeerConnection.prototype.addTrack=function(){const o=r.apply(this,arguments);return o._pc=this,o}),i.RTCRtpSender.prototype.getStats=function(){const o=this;return this._pc.getStats().then(a=>dh(a,o.track,!0))}}if(!("getStats"in i.RTCRtpReceiver.prototype)){const n=i.RTCPeerConnection.prototype.getReceivers;n&&(i.RTCPeerConnection.prototype.getReceivers=function(){const s=n.apply(this,[]);return s.forEach(o=>o._pc=this),s}),Or(i,"track",r=>(r.receiver._pc=r.srcElement,r)),i.RTCRtpReceiver.prototype.getStats=function(){const s=this;return this._pc.getStats().then(o=>dh(o,s.track,!1))}}if(!("getStats"in i.RTCRtpSender.prototype&&"getStats"in i.RTCRtpReceiver.prototype))return;const t=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof i.MediaStreamTrack){const r=arguments[0];let s,o,a;return this.getSenders().forEach(l=>{l.track===r&&(s?a=!0:s=l)}),this.getReceivers().forEach(l=>(l.track===r&&(o?a=!0:o=l),l.track===r)),a||s&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):s?s.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function Od(i){i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};const e=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};const l=e.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(l)===-1&&this._shimmedLocalStreams[a.id].push(l):this._shimmedLocalStreams[a.id]=[a,l],l};const t=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(c=>{if(this.getSenders().find(f=>f.track===c))throw new DOMException("Track already exists.","InvalidAccessError")});const a=this.getSenders();t.apply(this,arguments);const l=this.getSenders().filter(c=>a.indexOf(c)===-1);this._shimmedLocalStreams[o.id]=[o].concat(l)};const n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],n.apply(this,arguments)};const r=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{const l=this._shimmedLocalStreams[a].indexOf(o);l!==-1&&this._shimmedLocalStreams[a].splice(l,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),r.apply(this,arguments)}}function kd(i,e){if(!i.RTCPeerConnection)return;if(i.RTCPeerConnection.prototype.addTrack&&e.version>=65)return Od(i);const t=i.RTCPeerConnection.prototype.getLocalStreams;i.RTCPeerConnection.prototype.getLocalStreams=function(){const u=t.apply(this);return this._reverseStreams=this._reverseStreams||{},u.map(f=>this._reverseStreams[f.id])};const n=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(u){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},u.getTracks().forEach(f=>{if(this.getSenders().find(h=>h.track===f))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[u.id]){const f=new i.MediaStream(u.getTracks());this._streams[u.id]=f,this._reverseStreams[f.id]=u,u=f}n.apply(this,[u])};const r=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(u){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},r.apply(this,[this._streams[u.id]||u]),delete this._reverseStreams[this._streams[u.id]?this._streams[u.id].id:u.id],delete this._streams[u.id]},i.RTCPeerConnection.prototype.addTrack=function(u,f){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");const d=[].slice.call(arguments,1);if(d.length!==1||!d[0].getTracks().find(p=>p===u))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(p=>p.track===u))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};const v=this._streams[f.id];if(v)v.addTrack(u),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{const p=new i.MediaStream([u]);this._streams[f.id]=p,this._reverseStreams[p.id]=f,this.addStream(p)}return this.getSenders().find(p=>p.track===u)};function s(c,u){let f=u.sdp;return Object.keys(c._reverseStreams||[]).forEach(d=>{const h=c._reverseStreams[d],v=c._streams[h.id];f=f.replace(new RegExp(v.id,"g"),h.id)}),new RTCSessionDescription({type:u.type,sdp:f})}function o(c,u){let f=u.sdp;return Object.keys(c._reverseStreams||[]).forEach(d=>{const h=c._reverseStreams[d],v=c._streams[h.id];f=f.replace(new RegExp(h.id,"g"),v.id)}),new RTCSessionDescription({type:u.type,sdp:f})}["createOffer","createAnswer"].forEach(function(c){const u=i.RTCPeerConnection.prototype[c],f={[c](){const d=arguments;return arguments.length&&typeof arguments[0]=="function"?u.apply(this,[v=>{const p=s(this,v);d[0].apply(null,[p])},v=>{d[1]&&d[1].apply(null,v)},arguments[2]]):u.apply(this,arguments).then(v=>s(this,v))}};i.RTCPeerConnection.prototype[c]=f[c]});const a=i.RTCPeerConnection.prototype.setLocalDescription;i.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};const l=Object.getOwnPropertyDescriptor(i.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(i.RTCPeerConnection.prototype,"localDescription",{get(){const c=l.get.apply(this);return c.type===""?c:s(this,c)}}),i.RTCPeerConnection.prototype.removeTrack=function(u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!u._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(u._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let d;Object.keys(this._streams).forEach(h=>{this._streams[h].getTracks().find(p=>u.track===p)&&(d=this._streams[h])}),d&&(d.getTracks().length===1?this.removeStream(this._reverseStreams[d.id]):d.removeTrack(u.track),this.dispatchEvent(new Event("negotiationneeded")))}}function I0(i,e){!i.RTCPeerConnection&&i.webkitRTCPeerConnection&&(i.RTCPeerConnection=i.webkitRTCPeerConnection),i.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){const n=i.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[t]=r[t]})}function Bd(i,e){e.version>102||Or(i,"negotiationneeded",t=>{const n=t.target;if(!((e.version<72||n.getConfiguration&&n.getConfiguration().sdpSemantics==="plan-b")&&n.signalingState!=="stable"))return t})}const mh=Object.freeze(Object.defineProperty({__proto__:null,fixNegotiationNeeded:Bd,shimAddTrackRemoveTrack:kd,shimAddTrackRemoveTrackWithNative:Od,shimGetSendersWithDtmf:Nd,shimGetUserMedia:Dd,shimMediaStream:Ld,shimOnTrack:Ud,shimPeerConnection:I0,shimSenderReceiverGetStats:Fd},Symbol.toStringTag,{value:"Module"}));function zd(i,e){const t=i&&i.navigator;if(!t.mediaDevices)return;const n=i&&i.MediaStreamTrack;if(t.getUserMedia=function(r,s,o){xu("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(r).then(s,o)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){const r=function(o,a,l){a in o&&!(l in o)&&(o[l]=o[a],delete o[a])},s=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),r(o.audio,"autoGainControl","mozAutoGainControl"),r(o.audio,"noiseSuppression","mozNoiseSuppression")),s(o)},n&&n.prototype.getSettings){const o=n.prototype.getSettings;n.prototype.getSettings=function(){const a=o.apply(this,arguments);return r(a,"mozAutoGainControl","autoGainControl"),r(a,"mozNoiseSuppression","noiseSuppression"),a}}if(n&&n.prototype.applyConstraints){const o=n.prototype.applyConstraints;n.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),r(a,"autoGainControl","mozAutoGainControl"),r(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function SS(i,e){i.navigator.mediaDevices&&(i.navigator.mediaDevices&&"getDisplayMedia"in i.navigator.mediaDevices||(i.navigator.mediaDevices.getDisplayMedia=function(n){if(!(n&&n.video)){const r=new DOMException("getDisplayMedia without video constraints is undefined");return r.name="NotFoundError",r.code=8,Promise.reject(r)}return n.video===!0?n.video={mediaSource:e}:n.video.mediaSource=e,i.navigator.mediaDevices.getUserMedia(n)}))}function Vd(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function D0(i,e){typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||(!i.RTCPeerConnection&&i.mozRTCPeerConnection&&(i.RTCPeerConnection=i.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){const n=i.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[t]=r[t]}))}function Hd(i,e){if(typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||e.version>=151)return;const t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},n=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){const[s,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):n.apply(this,[s||null]).then(l=>{if(e.version<53&&!o)try{l.forEach(c=>{c.type=t[c.type]||c.type})}catch(c){if(c.name!=="TypeError")throw c;l.forEach((u,f)=>{l.set(f,Object.assign({},u,{type:t[u.type]||u.type}))})}return l}).then(o,a)}}function Gd(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpSender.prototype)return;const e=i.RTCPeerConnection.prototype.getSenders;e&&(i.RTCPeerConnection.prototype.getSenders=function(){const r=e.apply(this,[]);return r.forEach(s=>s._pc=this),r});const t=i.RTCPeerConnection.prototype.addTrack;t&&(i.RTCPeerConnection.prototype.addTrack=function(){const r=t.apply(this,arguments);return r._pc=this,r}),i.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function Wd(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpReceiver.prototype)return;const e=i.RTCPeerConnection.prototype.getReceivers;e&&(i.RTCPeerConnection.prototype.getReceivers=function(){const n=e.apply(this,[]);return n.forEach(r=>r._pc=this),n}),Or(i,"track",t=>(t.receiver._pc=t.srcElement,t)),i.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function Xd(i){!i.RTCPeerConnection||"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(t){xu("removeStream","removeTrack"),this.getSenders().forEach(n=>{n.track&&t.getTracks().includes(n.track)&&this.removeTrack(n)})})}function $d(i){i.DataChannel&&!i.RTCDataChannel&&(i.RTCDataChannel=i.DataChannel)}function jd(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;const t=i.RTCPeerConnection.prototype.addTransceiver;t&&(i.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let r=arguments[1]&&arguments[1].sendEncodings;r===void 0&&(r=[]),r=[...r];const s=r.length>0;s&&r.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});const o=t.apply(this,arguments);if(s){const{sender:a}=o,l=a.getParameters();(!("encodings"in l)||l.encodings.length===1&&Object.keys(l.encodings[0]).length===0)&&(l.encodings=r,a.sendEncodings=r,this.setParametersPromises.push(a.setParameters(l).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function qd(i,e){if(!(typeof i=="object"&&i.RTCRtpSender)||e.version>=110)return;const t=i.RTCRtpSender.prototype.getParameters;t&&(i.RTCRtpSender.prototype.getParameters=function(){const r=t.apply(this,arguments);return"encodings"in r||(r.encodings=[].concat(this.sendEncodings||[{}])),r})}function Yd(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;const t=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function Jd(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;const t=i.RTCPeerConnection.prototype.createAnswer;i.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}const gh=Object.freeze(Object.defineProperty({__proto__:null,shimAddTransceiver:jd,shimCreateAnswer:Jd,shimCreateOffer:Yd,shimGetDisplayMedia:SS,shimGetParameters:qd,shimGetStats:Hd,shimGetUserMedia:zd,shimOnTrack:Vd,shimPeerConnection:D0,shimRTCDataChannel:$d,shimReceiverGetStats:Wd,shimRemoveStream:Xd,shimSenderGetStats:Gd},Symbol.toStringTag,{value:"Module"}));function Kd(i){if(!(typeof i!="object"||!i.RTCPeerConnection)){if("getLocalStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in i.RTCPeerConnection.prototype)){const e=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addStream=function(n){this._localStreams||(this._localStreams=[]),this._localStreams.includes(n)||this._localStreams.push(n),n.getAudioTracks().forEach(r=>e.call(this,r,n)),n.getVideoTracks().forEach(r=>e.call(this,r,n))},i.RTCPeerConnection.prototype.addTrack=function(n,...r){return r&&r.forEach(s=>{this._localStreams?this._localStreams.includes(s)||this._localStreams.push(s):this._localStreams=[s]}),e.apply(this,arguments)}}"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);const n=this._localStreams.indexOf(t);if(n===-1)return;this._localStreams.splice(n,1);const r=t.getTracks();this.getSenders().forEach(s=>{r.includes(s.track)&&this.removeTrack(s)})})}}function Zd(i){if(!(typeof i!="object"||!i.RTCPeerConnection)&&("getRemoteStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in i.RTCPeerConnection.prototype))){Object.defineProperty(i.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=n=>{n.streams.forEach(r=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(r))return;this._remoteStreams.push(r);const s=new Event("addstream");s.stream=r,this.dispatchEvent(s)})})}});const e=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){const n=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(r){r.streams.forEach(s=>{if(n._remoteStreams||(n._remoteStreams=[]),n._remoteStreams.indexOf(s)>=0)return;n._remoteStreams.push(s);const o=new Event("addstream");o.stream=s,n.dispatchEvent(o)})}),e.apply(n,arguments)}}}function Qd(i){if(typeof i!="object"||!i.RTCPeerConnection)return;const e=i.RTCPeerConnection.prototype,t=e.createOffer,n=e.createAnswer,r=e.setLocalDescription,s=e.setRemoteDescription,o=e.addIceCandidate;e.createOffer=function(c,u){const f=arguments.length>=2?arguments[2]:arguments[0],d=t.apply(this,[f]);return u?(d.then(c,u),Promise.resolve()):d},e.createAnswer=function(c,u){const f=arguments.length>=2?arguments[2]:arguments[0],d=n.apply(this,[f]);return u?(d.then(c,u),Promise.resolve()):d};let a=function(l,c,u){const f=r.apply(this,[l]);return u?(f.then(c,u),Promise.resolve()):f};e.setLocalDescription=a,a=function(l,c,u){const f=s.apply(this,[l]);return u?(f.then(c,u),Promise.resolve()):f},e.setRemoteDescription=a,a=function(l,c,u){const f=o.apply(this,[l]);return u?(f.then(c,u),Promise.resolve()):f},e.addIceCandidate=a}function ep(i){const e=i&&i.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){const t=e.mediaDevices,n=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=r=>n(tp(r))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=(function(n,r,s){e.mediaDevices.getUserMedia(n).then(r,s)}).bind(e))}function tp(i){return i&&i.video!==void 0?Object.assign({},i,{video:Id(i.video)}):i}function np(i){if(!i.RTCPeerConnection)return;const e=i.RTCPeerConnection;i.RTCPeerConnection=function(n,r){if(n&&n.iceServers){const s=[];for(let o=0;o<n.iceServers.length;o++){let a=n.iceServers[o];a.urls===void 0&&a.url?(xu("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,s.push(a)):s.push(n.iceServers[o])}n.iceServers=s}return new e(n,r)},i.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(i.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function ip(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function rp(i){const e=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(n){if(n){typeof n.offerToReceiveAudio<"u"&&(n.offerToReceiveAudio=!!n.offerToReceiveAudio);const r=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");n.offerToReceiveAudio===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):n.offerToReceiveAudio===!0&&!r&&this.addTransceiver("audio",{direction:"recvonly"}),typeof n.offerToReceiveVideo<"u"&&(n.offerToReceiveVideo=!!n.offerToReceiveVideo);const s=this.getTransceivers().find(o=>o.receiver.track.kind==="video");n.offerToReceiveVideo===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):n.offerToReceiveVideo===!0&&!s&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function sp(i){typeof i!="object"||i.AudioContext||(i.AudioContext=i.webkitAudioContext)}const _h=Object.freeze(Object.defineProperty({__proto__:null,shimAudioContext:sp,shimCallbacksAPI:Qd,shimConstraints:tp,shimCreateOfferLegacy:rp,shimGetUserMedia:ep,shimLocalStreamsAPI:Kd,shimRTCIceServerUrls:np,shimRemoteStreamsAPI:Zd,shimTrackEventTransceiver:ip},Symbol.toStringTag,{value:"Module"}));function bS(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var Al={exports:{}},vh;function ES(){return vh||(vh=1,(function(i){const e={};e.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)},e.localCName=e.generateIdentifier(),e.splitLines=function(t){return t.trim().split(`
`).map(n=>n.trim())},e.splitSections=function(t){return t.split(`
m=`).map((r,s)=>(s>0?"m="+r:r).trim()+`\r
`)},e.getDescription=function(t){const n=e.splitSections(t);return n&&n[0]},e.getMediaSections=function(t){const n=e.splitSections(t);return n.shift(),n},e.matchPrefix=function(t,n){return e.splitLines(t).filter(r=>r.indexOf(n)===0)},e.parseCandidate=function(t){let n;t.indexOf("a=candidate:")===0?n=t.substring(12).split(" "):n=t.substring(10).split(" ");const r={foundation:n[0],component:{1:"rtp",2:"rtcp"}[n[1]]||n[1],protocol:n[2].toLowerCase(),priority:parseInt(n[3],10),ip:n[4],address:n[4],port:parseInt(n[5],10),type:n[7]};for(let s=8;s<n.length;s+=2)switch(n[s]){case"raddr":r.relatedAddress=n[s+1];break;case"rport":r.relatedPort=parseInt(n[s+1],10);break;case"tcptype":r.tcpType=n[s+1];break;case"ufrag":r.ufrag=n[s+1],r.usernameFragment=n[s+1];break;default:r[n[s]]===void 0&&(r[n[s]]=n[s+1]);break}return r},e.writeCandidate=function(t){const n=[];n.push(t.foundation);const r=t.component;r==="rtp"?n.push(1):r==="rtcp"?n.push(2):n.push(r),n.push(t.protocol.toUpperCase()),n.push(t.priority),n.push(t.address||t.ip),n.push(t.port);const s=t.type;return n.push("typ"),n.push(s),s!=="host"&&t.relatedAddress&&t.relatedPort!==void 0&&(n.push("raddr"),n.push(t.relatedAddress),n.push("rport"),n.push(t.relatedPort)),t.tcpType&&t.protocol.toLowerCase()==="tcp"&&(n.push("tcptype"),n.push(t.tcpType)),(t.usernameFragment||t.ufrag)&&(n.push("ufrag"),n.push(t.usernameFragment||t.ufrag)),"candidate:"+n.join(" ")},e.parseIceOptions=function(t){return t.substring(14).split(" ")},e.parseRtpMap=function(t){let n=t.substring(9).split(" ");const r={payloadType:parseInt(n.shift(),10)};return n=n[0].split("/"),r.name=n[0],r.clockRate=parseInt(n[1],10),r.channels=n.length===3?parseInt(n[2],10):1,r.numChannels=r.channels,r},e.writeRtpMap=function(t){let n=t.payloadType;t.preferredPayloadType!==void 0&&(n=t.preferredPayloadType);const r=t.channels||t.numChannels||1;return"a=rtpmap:"+n+" "+t.name+"/"+t.clockRate+(r!==1?"/"+r:"")+`\r
`},e.parseExtmap=function(t){const n=t.substring(9).split(" ");return{id:parseInt(n[0],10),direction:n[0].indexOf("/")>0?n[0].split("/")[1]:"sendrecv",uri:n[1],attributes:n.slice(2).join(" ")}},e.writeExtmap=function(t){return"a=extmap:"+(t.id||t.preferredId)+(t.direction&&t.direction!=="sendrecv"?"/"+t.direction:"")+" "+t.uri+(t.attributes?" "+t.attributes:"")+`\r
`},e.parseFmtp=function(t){const n={},r=t.substring(t.indexOf(" ")+1).split(";");for(let s=0;s<r.length;s++){const[o,...a]=r[s].trim().split("=");n[o.trim()]=a.length?a.join("="):void 0}return n},e.writeFmtp=function(t){let n="",r=t.payloadType;if(t.preferredPayloadType!==void 0&&(r=t.preferredPayloadType),t.parameters&&Object.keys(t.parameters).length){const s=[];Object.keys(t.parameters).forEach(o=>{t.parameters[o]!==void 0?s.push(o+"="+t.parameters[o]):s.push(o)}),n+="a=fmtp:"+r+" "+s.join(";")+`\r
`}return n},e.parseRtcpFb=function(t){const n=t.substring(t.indexOf(" ")+1).split(" ");return{type:n.shift(),parameter:n.join(" ")}},e.writeRtcpFb=function(t){let n="",r=t.payloadType;return t.preferredPayloadType!==void 0&&(r=t.preferredPayloadType),t.rtcpFeedback&&t.rtcpFeedback.length&&t.rtcpFeedback.forEach(s=>{n+="a=rtcp-fb:"+r+" "+s.type+(s.parameter&&s.parameter.length?" "+s.parameter:"")+`\r
`}),n},e.parseSsrcMedia=function(t){const n=t.indexOf(" "),r={ssrc:parseInt(t.substring(7,n),10)},s=t.indexOf(":",n);return s>-1?(r.attribute=t.substring(n+1,s),r.value=t.substring(s+1)):r.attribute=t.substring(n+1),r},e.parseSsrcGroup=function(t){const n=t.substring(13).split(" ");return{semantics:n.shift(),ssrcs:n.map(r=>parseInt(r,10))}},e.getMid=function(t){const n=e.matchPrefix(t,"a=mid:")[0];if(n)return n.substring(6)},e.parseFingerprint=function(t){const n=t.substring(14).split(" ");return{algorithm:n[0].toLowerCase(),value:n[1].toUpperCase()}},e.getDtlsParameters=function(t,n){return{role:"auto",fingerprints:e.matchPrefix(t+n,"a=fingerprint:").map(e.parseFingerprint)}},e.writeDtlsParameters=function(t,n){let r="a=setup:"+n+`\r
`;return t.fingerprints.forEach(s=>{r+="a=fingerprint:"+s.algorithm+" "+s.value+`\r
`}),r},e.parseCryptoLine=function(t){const n=t.substring(9).split(" ");return{tag:parseInt(n[0],10),cryptoSuite:n[1],keyParams:n[2],sessionParams:n.slice(3)}},e.writeCryptoLine=function(t){return"a=crypto:"+t.tag+" "+t.cryptoSuite+" "+(typeof t.keyParams=="object"?e.writeCryptoKeyParams(t.keyParams):t.keyParams)+(t.sessionParams?" "+t.sessionParams.join(" "):"")+`\r
`},e.parseCryptoKeyParams=function(t){if(t.indexOf("inline:")!==0)return null;const n=t.substring(7).split("|");return{keyMethod:"inline",keySalt:n[0],lifeTime:n[1],mkiValue:n[2]?n[2].split(":")[0]:void 0,mkiLength:n[2]?n[2].split(":")[1]:void 0}},e.writeCryptoKeyParams=function(t){return t.keyMethod+":"+t.keySalt+(t.lifeTime?"|"+t.lifeTime:"")+(t.mkiValue&&t.mkiLength?"|"+t.mkiValue+":"+t.mkiLength:"")},e.getCryptoParameters=function(t,n){return e.matchPrefix(t+n,"a=crypto:").map(e.parseCryptoLine)},e.getIceParameters=function(t,n){const r=e.matchPrefix(t+n,"a=ice-ufrag:")[0],s=e.matchPrefix(t+n,"a=ice-pwd:")[0];return r&&s?{usernameFragment:r.substring(12),password:s.substring(10)}:null},e.writeIceParameters=function(t){let n="a=ice-ufrag:"+t.usernameFragment+`\r
a=ice-pwd:`+t.password+`\r
`;return t.iceLite&&(n+=`a=ice-lite\r
`),n},e.parseRtpParameters=function(t){const n={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},s=e.splitLines(t)[0].split(" ");n.profile=s[2];for(let a=3;a<s.length;a++){const l=s[a],c=e.matchPrefix(t,"a=rtpmap:"+l+" ")[0];if(c){const u=e.parseRtpMap(c),f=e.matchPrefix(t,"a=fmtp:"+l+" ");switch(u.parameters=f.length?e.parseFmtp(f[0]):{},u.rtcpFeedback=e.matchPrefix(t,"a=rtcp-fb:"+l+" ").map(e.parseRtcpFb),n.codecs.push(u),u.name.toUpperCase()){case"RED":case"ULPFEC":n.fecMechanisms.push(u.name.toUpperCase());break}}}e.matchPrefix(t,"a=extmap:").forEach(a=>{n.headerExtensions.push(e.parseExtmap(a))});const o=e.matchPrefix(t,"a=rtcp-fb:* ").map(e.parseRtcpFb);return n.codecs.forEach(a=>{o.forEach(l=>{a.rtcpFeedback.find(u=>u.type===l.type&&u.parameter===l.parameter)||a.rtcpFeedback.push(l)})}),n},e.writeRtpDescription=function(t,n){let r="";r+="m="+t+" ",r+=n.codecs.length>0?"9":"0",r+=" "+(n.profile||"UDP/TLS/RTP/SAVPF")+" ",r+=n.codecs.map(o=>o.preferredPayloadType!==void 0?o.preferredPayloadType:o.payloadType).join(" ")+`\r
`,r+=`c=IN IP4 0.0.0.0\r
`,r+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,n.codecs.forEach(o=>{r+=e.writeRtpMap(o),r+=e.writeFmtp(o),r+=e.writeRtcpFb(o)});let s=0;return n.codecs.forEach(o=>{o.maxptime>s&&(s=o.maxptime)}),s>0&&(r+="a=maxptime:"+s+`\r
`),n.headerExtensions&&n.headerExtensions.forEach(o=>{r+=e.writeExtmap(o)}),r},e.parseRtpEncodingParameters=function(t){const n=[],r=e.parseRtpParameters(t),s=r.fecMechanisms.indexOf("RED")!==-1,o=r.fecMechanisms.indexOf("ULPFEC")!==-1,a=e.matchPrefix(t,"a=ssrc:").map(d=>e.parseSsrcMedia(d)).filter(d=>d.attribute==="cname"),l=a.length>0&&a[0].ssrc;let c;const u=e.matchPrefix(t,"a=ssrc-group:FID").map(d=>d.substring(17).split(" ").map(v=>parseInt(v,10)));u.length>0&&u[0].length>1&&u[0][0]===l&&(c=u[0][1]),r.codecs.forEach(d=>{if(d.name.toUpperCase()==="RTX"&&d.parameters.apt){let h={ssrc:l,codecPayloadType:parseInt(d.parameters.apt,10)};l&&c&&(h.rtx={ssrc:c}),n.push(h),s&&(h=JSON.parse(JSON.stringify(h)),h.fec={ssrc:l,mechanism:o?"red+ulpfec":"red"},n.push(h))}}),n.length===0&&l&&n.push({ssrc:l});let f=e.matchPrefix(t,"b=");return f.length&&(f[0].indexOf("b=TIAS:")===0?f=parseInt(f[0].substring(7),10):f[0].indexOf("b=AS:")===0?f=parseInt(f[0].substring(5),10)*1e3*.95-2e3*8:f=void 0,n.forEach(d=>{d.maxBitrate=f})),n},e.parseRtcpParameters=function(t){const n={},r=e.matchPrefix(t,"a=ssrc:").map(a=>e.parseSsrcMedia(a)).filter(a=>a.attribute==="cname")[0];r&&(n.cname=r.value,n.ssrc=r.ssrc);const s=e.matchPrefix(t,"a=rtcp-rsize");n.reducedSize=s.length>0,n.compound=s.length===0;const o=e.matchPrefix(t,"a=rtcp-mux");return n.mux=o.length>0,n},e.writeRtcpParameters=function(t){let n="";return t.reducedSize&&(n+=`a=rtcp-rsize\r
`),t.mux&&(n+=`a=rtcp-mux\r
`),t.ssrc!==void 0&&t.cname&&(n+="a=ssrc:"+t.ssrc+" cname:"+t.cname+`\r
`),n},e.parseMsid=function(t){let n;const r=e.matchPrefix(t,"a=msid:");if(r.length===1)return n=r[0].substring(7).split(" "),{stream:n[0],track:n[1]};const s=e.matchPrefix(t,"a=ssrc:").map(o=>e.parseSsrcMedia(o)).filter(o=>o.attribute==="msid");if(s.length>0)return n=s[0].value.split(" "),{stream:n[0],track:n[1]}},e.parseSctpDescription=function(t){const n=e.parseMLine(t),r=e.matchPrefix(t,"a=max-message-size:");let s;r.length>0&&(s=parseInt(r[0].substring(19),10)),isNaN(s)&&(s=65536);const o=e.matchPrefix(t,"a=sctp-port:");if(o.length>0)return{port:parseInt(o[0].substring(12),10),protocol:n.fmt,maxMessageSize:s};const a=e.matchPrefix(t,"a=sctpmap:");if(a.length>0){const l=a[0].substring(10).split(" ");return{port:parseInt(l[0],10),protocol:l[1],maxMessageSize:s}}},e.writeSctpDescription=function(t,n){let r=[];return t.protocol!=="DTLS/SCTP"?r=["m="+t.kind+" 9 "+t.protocol+" "+n.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+n.port+`\r
`]:r=["m="+t.kind+" 9 "+t.protocol+" "+n.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+n.port+" "+n.protocol+` 65535\r
`],n.maxMessageSize!==void 0&&r.push("a=max-message-size:"+n.maxMessageSize+`\r
`),r.join("")},e.generateSessionId=function(){return Math.random().toString().substr(2,22)},e.writeSessionBoilerplate=function(t,n,r){let s;const o=n!==void 0?n:2;return t?s=t:s=e.generateSessionId(),`v=0\r
o=`+(r||"thisisadapterortc")+" "+s+" "+o+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`},e.getDirection=function(t,n){const r=e.splitLines(t);for(let s=0;s<r.length;s++)switch(r[s]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return r[s].substring(2)}return n?e.getDirection(n):"sendrecv"},e.getKind=function(t){return e.splitLines(t)[0].split(" ")[0].substring(2)},e.isRejected=function(t){return t.split(" ",2)[1]==="0"},e.parseMLine=function(t){const r=e.splitLines(t)[0].substring(2).split(" ");return{kind:r[0],port:parseInt(r[1],10),protocol:r[2],fmt:r.slice(3).join(" ")}},e.parseOLine=function(t){const r=e.matchPrefix(t,"o=")[0].substring(2).split(" ");return{username:r[0],sessionId:r[1],sessionVersion:parseInt(r[2],10),netType:r[3],addressType:r[4],address:r[5]}},e.isValidSDP=function(t){if(typeof t!="string"||t.length===0)return!1;const n=e.splitLines(t);for(let r=0;r<n.length;r++)if(n[r].length<2||n[r].charAt(1)!=="=")return!1;return!0},i.exports=e})(Al)),Al.exports}var op=ES();const As=bS(op),TS=Hp({__proto__:null,default:As},[op]);function ja(i){if(!i.RTCIceCandidate||i.RTCIceCandidate&&"foundation"in i.RTCIceCandidate.prototype)return;const e=i.RTCIceCandidate;i.RTCIceCandidate=function(n){if(typeof n=="object"&&n.candidate&&n.candidate.indexOf("a=")===0&&(n=JSON.parse(JSON.stringify(n)),n.candidate=n.candidate.substring(2)),n.candidate&&n.candidate.length){const r=new e(n),s=As.parseCandidate(n.candidate);for(const o in s)o in r||Object.defineProperty(r,o,{value:s[o]});return r.toJSON=function(){return{candidate:r.candidate,sdpMid:r.sdpMid,sdpMLineIndex:r.sdpMLineIndex,usernameFragment:r.usernameFragment}},r}return new e(n)},i.RTCIceCandidate.prototype=e.prototype,Or(i,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new i.RTCIceCandidate(t.candidate),writable:"false"}),t))}function L0(i){!i.RTCIceCandidate||i.RTCIceCandidate&&"relayProtocol"in i.RTCIceCandidate.prototype||Or(i,"icecandidate",e=>{if(e.candidate){const t=As.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function qa(i,e){if(!i.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in i.RTCPeerConnection.prototype||Object.defineProperty(i.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});const t=function(a){if(!a||!a.sdp)return!1;const l=As.splitSections(a.sdp);return l.shift(),l.some(c=>{const u=As.parseMLine(c);return u&&u.kind==="application"&&u.protocol.indexOf("SCTP")!==-1})},n=function(a){const l=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(l===null||l.length<2)return-1;const c=parseInt(l[1],10);return c!==c?-1:c},r=function(a){let l=65536;return e.browser==="firefox"&&(e.version<57?a===-1?l=16384:l=2147483637:e.version<60?l=e.version===57?65535:65536:l=2147483637),l},s=function(a,l){let c=65536;e.browser==="firefox"&&e.version===57&&(c=65535);const u=As.matchPrefix(a.sdp,"a=max-message-size:");return u.length>0?c=parseInt(u[0].substring(19),10):e.browser==="firefox"&&l!==-1&&(c=2147483637),c},o=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){const{sdpSemantics:l}=this.getConfiguration();l==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){const l=n(arguments[0]),c=r(l),u=s(arguments[0],l);let f;c===0&&u===0?f=Number.POSITIVE_INFINITY:c===0||u===0?f=Math.max(c,u):f=Math.min(c,u);const d={};Object.defineProperty(d,"maxMessageSize",{get(){return f}}),this._sctp=d}return o.apply(this,arguments)}}function Ya(i,e){if(!(i.RTCPeerConnection&&"createDataChannel"in i.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(r,s){const o=r.send;r.send=function(){const l=arguments[0],c=l.length||l.size||l.byteLength;if(r.readyState==="open"&&s.sctp&&c>s.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+s.sctp.maxMessageSize+" bytes)");return o.apply(r,arguments)}}const n=i.RTCPeerConnection.prototype.createDataChannel;i.RTCPeerConnection.prototype.createDataChannel=function(){const s=n.apply(this,arguments);return t(s,this),s},Or(i,"datachannel",r=>(t(r.channel,r.target),r))}function U0(i){if(!i.RTCPeerConnection||"connectionState"in i.RTCPeerConnection.prototype)return;const e=i.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{const n=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=r=>{const s=r.target;if(s._lastConnectionState!==s.connectionState){s._lastConnectionState=s.connectionState;const o=new Event("connectionstatechange",r);s.dispatchEvent(o)}return r},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),n.apply(this,arguments)}})}function N0(i,e){if(!i.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;const t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(r){if(r&&r.sdp&&r.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){const s=r.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);i.RTCSessionDescription&&r instanceof i.RTCSessionDescription?arguments[0]=new i.RTCSessionDescription({type:r.type,sdp:s}):r.sdp=s}return t.apply(this,arguments)}}function Ja(i,e){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;const t=i.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(i.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function Ka(i,e){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;const t=i.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(i.RTCPeerConnection.prototype.setLocalDescription=function(){let r=arguments[0]||{};if(typeof r!="object"||r.type&&r.sdp)return t.apply(this,arguments);if(r={type:r.type,sdp:r.sdp},!r.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":r.type="offer";break;default:r.type="answer";break}return r.sdp||r.type!=="offer"&&r.type!=="answer"?t.apply(this,[r]):(r.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>t.apply(this,[o]))})}const CS=Object.freeze(Object.defineProperty({__proto__:null,removeExtmapAllowMixed:N0,shimAddIceCandidateNullOrEmpty:Ja,shimConnectionState:U0,shimMaxMessageSize:qa,shimParameterlessSetLocalDescription:Ka,shimRTCIceCandidate:ja,shimRTCIceCandidateRelayProtocol:L0,shimSendThrowTypeError:Ya},Symbol.toStringTag,{value:"Module"}));function AS({window:i}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){const t=vu,n=MS(i),r={browserDetails:n,commonShim:CS,extractVersion:yo,disableLog:xS,disableWarnings:yS,sdp:TS};switch(n.browser){case"chrome":if(!mh||!I0||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),r;if(n.version===null)return t("Chrome shim can not determine version, not shimming."),r;t("adapter.js shimming chrome."),r.browserShim=mh,Ja(i,n),Ka(i),Dd(i,n),Ld(i),I0(i,n),Ud(i,n),kd(i,n),Nd(i),Fd(i,n),Bd(i,n),ja(i),L0(i),U0(i),qa(i,n),Ya(i,n),N0(i,n);break;case"firefox":if(!gh||!D0||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),r;t("adapter.js shimming firefox."),r.browserShim=gh,Ja(i,n),Ka(i),zd(i,n),D0(i,n),Hd(i,n),Vd(i),Xd(i),Gd(i),Wd(i),$d(i),jd(i,n),qd(i,n),Yd(i,n),Jd(i,n),ja(i),U0(i),qa(i,n),Ya(i,n);break;case"safari":if(!_h||!e.shimSafari)return t("Safari shim is not included in this adapter release."),r;t("adapter.js shimming safari."),r.browserShim=_h,Ja(i,n),Ka(i),np(i),rp(i),Qd(i),Kd(i),Zd(i),ip(i),ep(i),sp(i),ja(i),L0(i),qa(i,n),Ya(i,n),N0(i,n);break;default:t("Unsupported browser!");break}return r}const xh=AS({window:typeof window>"u"?void 0:window});function kr(i,e,t,n){Object.defineProperty(i,e,{get:t,set:n,enumerable:!0,configurable:!0})}class ap{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{const t=[],n=e.byteLength,r=Math.ceil(n/this.chunkedMTU);let s=0,o=0;for(;o<n;){const a=Math.min(n,o+this.chunkedMTU),l=e.slice(o,a),c={__peerData:this._dataCount,n:s,data:l,total:r};t.push(c),o=a,s++}return this._dataCount++,t}}}function wS(i){let e=0;for(const r of i)e+=r.byteLength;const t=new Uint8Array(e);let n=0;for(const r of i)t.set(r,n),n+=r.byteLength;return t}const wl=xh.default||xh,mo=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){const i=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(i)?i==="chrome"?e>=this.minChromeVersion:i==="firefox"?e>=this.minFirefoxVersion:i==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return wl.browserDetails.browser}getVersion(){return wl.browserDetails.version||0}isUnifiedPlanSupported(){const i=this.getBrowser(),e=wl.browserDetails.version||0;if(i==="chrome"&&e<this.minChromeVersion)return!1;if(i==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,n=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),n=!0}catch{}finally{t&&t.close()}return n}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},RS=i=>!i||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(i),cp=()=>Math.random().toString(36).slice(2),yh={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"};class PS extends ap{noop(){}blobToArrayBuffer(e,t){const n=new FileReader;return n.onload=function(r){r.target&&t(r.target.result)},n.readAsArrayBuffer(e),n}binaryStringToArrayBuffer(e){const t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=yh,this.browser=mo.getBrowser(),this.browserVersion=mo.getVersion(),this.pack=wd,this.unpack=Ad,this.supports=(function(){const t={browser:mo.isBrowserSupported(),webRTC:mo.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let n;try{n=new RTCPeerConnection(yh),t.audioVideo=!0;let r;try{r=n.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!r.ordered;try{r.binaryType="blob",t.binaryBlob=!mo.isIOS}catch{}}catch{}finally{r&&r.close()}}catch{}finally{n&&n.close()}return t})(),this.validateId=RS,this.randomToken=cp}}const rn=new PS,IS="PeerJS: ";class DS{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){const n=[IS,...t];for(const r in n)n[r]instanceof Error&&(n[r]="("+n[r].name+") "+n[r].message);e>=3?console.log(...n):e>=2?console.warn("WARNING",...n):e>=1&&console.error("ERROR",...n)}constructor(){this._logLevel=0}}var Pe=new DS,yu={},LS=Object.prototype.hasOwnProperty,Zt="~";function Bo(){}Object.create&&(Bo.prototype=Object.create(null),new Bo().__proto__||(Zt=!1));function US(i,e,t){this.fn=i,this.context=e,this.once=t||!1}function lp(i,e,t,n,r){if(typeof t!="function")throw new TypeError("The listener must be a function");var s=new US(t,n||i,r),o=Zt?Zt+e:e;return i._events[o]?i._events[o].fn?i._events[o]=[i._events[o],s]:i._events[o].push(s):(i._events[o]=s,i._eventsCount++),i}function Za(i,e){--i._eventsCount===0?i._events=new Bo:delete i._events[e]}function Wt(){this._events=new Bo,this._eventsCount=0}Wt.prototype.eventNames=function(){var e=[],t,n;if(this._eventsCount===0)return e;for(n in t=this._events)LS.call(t,n)&&e.push(Zt?n.slice(1):n);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};Wt.prototype.listeners=function(e){var t=Zt?Zt+e:e,n=this._events[t];if(!n)return[];if(n.fn)return[n.fn];for(var r=0,s=n.length,o=new Array(s);r<s;r++)o[r]=n[r].fn;return o};Wt.prototype.listenerCount=function(e){var t=Zt?Zt+e:e,n=this._events[t];return n?n.fn?1:n.length:0};Wt.prototype.emit=function(e,t,n,r,s,o){var a=Zt?Zt+e:e;if(!this._events[a])return!1;var l=this._events[a],c=arguments.length,u,f;if(l.fn){switch(l.once&&this.removeListener(e,l.fn,void 0,!0),c){case 1:return l.fn.call(l.context),!0;case 2:return l.fn.call(l.context,t),!0;case 3:return l.fn.call(l.context,t,n),!0;case 4:return l.fn.call(l.context,t,n,r),!0;case 5:return l.fn.call(l.context,t,n,r,s),!0;case 6:return l.fn.call(l.context,t,n,r,s,o),!0}for(f=1,u=new Array(c-1);f<c;f++)u[f-1]=arguments[f];l.fn.apply(l.context,u)}else{var d=l.length,h;for(f=0;f<d;f++)switch(l[f].once&&this.removeListener(e,l[f].fn,void 0,!0),c){case 1:l[f].fn.call(l[f].context);break;case 2:l[f].fn.call(l[f].context,t);break;case 3:l[f].fn.call(l[f].context,t,n);break;case 4:l[f].fn.call(l[f].context,t,n,r);break;default:if(!u)for(h=1,u=new Array(c-1);h<c;h++)u[h-1]=arguments[h];l[f].fn.apply(l[f].context,u)}}return!0};Wt.prototype.on=function(e,t,n){return lp(this,e,t,n,!1)};Wt.prototype.once=function(e,t,n){return lp(this,e,t,n,!0)};Wt.prototype.removeListener=function(e,t,n,r){var s=Zt?Zt+e:e;if(!this._events[s])return this;if(!t)return Za(this,s),this;var o=this._events[s];if(o.fn)o.fn===t&&(!r||o.once)&&(!n||o.context===n)&&Za(this,s);else{for(var a=0,l=[],c=o.length;a<c;a++)(o[a].fn!==t||r&&!o[a].once||n&&o[a].context!==n)&&l.push(o[a]);l.length?this._events[s]=l.length===1?l[0]:l:Za(this,s)}return this};Wt.prototype.removeAllListeners=function(e){var t;return e?(t=Zt?Zt+e:e,this._events[t]&&Za(this,t)):(this._events=new Bo,this._eventsCount=0),this};Wt.prototype.off=Wt.prototype.removeListener;Wt.prototype.addListener=Wt.prototype.on;Wt.prefixed=Zt;Wt.EventEmitter=Wt;yu=Wt;var Br={};kr(Br,"ConnectionType",()=>qi);kr(Br,"PeerErrorType",()=>At);kr(Br,"BaseConnectionErrorType",()=>F0);kr(Br,"DataConnectionErrorType",()=>Mu);kr(Br,"SerializationType",()=>Ec);kr(Br,"SocketEventType",()=>Wi);kr(Br,"ServerMessageType",()=>zt);var qi=(function(i){return i.Data="data",i.Media="media",i})({}),At=(function(i){return i.BrowserIncompatible="browser-incompatible",i.Disconnected="disconnected",i.InvalidID="invalid-id",i.InvalidKey="invalid-key",i.Network="network",i.PeerUnavailable="peer-unavailable",i.SslUnavailable="ssl-unavailable",i.ServerError="server-error",i.SocketError="socket-error",i.SocketClosed="socket-closed",i.UnavailableID="unavailable-id",i.WebRTC="webrtc",i})({}),F0=(function(i){return i.NegotiationFailed="negotiation-failed",i.ConnectionClosed="connection-closed",i})({}),Mu=(function(i){return i.NotOpenYet="not-open-yet",i.MessageToBig="message-too-big",i})({}),Ec=(function(i){return i.Binary="binary",i.BinaryUTF8="binary-utf8",i.JSON="json",i.None="raw",i})({}),Wi=(function(i){return i.Message="message",i.Disconnected="disconnected",i.Error="error",i.Close="close",i})({}),zt=(function(i){return i.Heartbeat="HEARTBEAT",i.Candidate="CANDIDATE",i.Offer="OFFER",i.Answer="ANSWER",i.Open="OPEN",i.Error="ERROR",i.IdTaken="ID-TAKEN",i.InvalidKey="INVALID-KEY",i.Leave="LEAVE",i.Expire="EXPIRE",i})({});const up="1.5.5";class NS extends yu.EventEmitter{constructor(e,t,n,r,s,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];const a=e?"wss://":"ws://";this._baseUrl=a+t+":"+n+r+"peerjs?key="+s}start(e,t){this._id=e;const n=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(n+"&version="+up),this._disconnected=!1,this._socket.onmessage=r=>{let s;try{s=JSON.parse(r.data),Pe.log("Server message received:",s)}catch{Pe.log("Invalid server message",r.data);return}this.emit(Wi.Message,s)},this._socket.onclose=r=>{this._disconnected||(Pe.log("Socket closed.",r),this._cleanup(),this._disconnected=!0,this.emit(Wi.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Pe.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Pe.log("Cannot send heartbeat, because socket closed");return}const e=JSON.stringify({type:zt.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){const e=[...this._messagesQueue];this._messagesQueue=[];for(const t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(Wi.Error,"Invalid message");return}if(!this._wsOpen())return;const t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}}class fp{constructor(e){this.connection=e}startConnection(e){const t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===qi.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){const n=this.connection,r={ordered:!!e.reliable},s=t.createDataChannel(n.label,r);n._initializeDataChannel(s),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){Pe.log("Creating RTCPeerConnection.");const e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){const t=this.connection.peer,n=this.connection.connectionId,r=this.connection.type,s=this.connection.provider;Pe.log("Listening for ICE candidates."),e.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(Pe.log(`Received ICE candidates for ${t}:`,o.candidate),s.socket.send({type:zt.Candidate,payload:{candidate:o.candidate,type:r,connectionId:n},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":Pe.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(F0.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":Pe.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(F0.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":Pe.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},Pe.log("Listening for data channel"),e.ondatachannel=o=>{Pe.log("Received data channel");const a=o.channel;s.getConnection(t,n)._initializeDataChannel(a)},Pe.log("Listening for remote stream"),e.ontrack=o=>{Pe.log("Received remote stream");const a=o.streams[0],l=s.getConnection(t,n);if(l.type===qi.Media){const c=l;this._addStreamToMediaConnection(a,c)}}}cleanup(){Pe.log("Cleaning up PeerConnection to "+this.connection.peer);const e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};const t=e.signalingState!=="closed";let n=!1;const r=this.connection.dataChannel;r&&(n=!!r.readyState&&r.readyState!=="closed"),(t||n)&&e.close()}async _makeOffer(){const e=this.connection.peerConnection,t=this.connection.provider;try{const n=await e.createOffer(this.connection.options.constraints);Pe.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),Pe.log("Set localDescription:",n,`for:${this.connection.peer}`);let r={sdp:n,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===qi.Data){const s=this.connection;r={...r,label:s.label,reliable:s.reliable,serialization:s.serialization}}t.socket.send({type:zt.Offer,payload:r,dst:this.connection.peer})}catch(r){r!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(At.WebRTC,r),Pe.log("Failed to setLocalDescription, ",r))}}catch(n){t.emitError(At.WebRTC,n),Pe.log("Failed to createOffer, ",n)}}async _makeAnswer(){const e=this.connection.peerConnection,t=this.connection.provider;try{const n=await e.createAnswer();Pe.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),Pe.log("Set localDescription:",n,`for:${this.connection.peer}`),t.socket.send({type:zt.Answer,payload:{sdp:n,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(r){t.emitError(At.WebRTC,r),Pe.log("Failed to setLocalDescription, ",r)}}catch(n){t.emitError(At.WebRTC,n),Pe.log("Failed to create answer, ",n)}}async handleSDP(e,t){t=new RTCSessionDescription(t);const n=this.connection.peerConnection,r=this.connection.provider;Pe.log("Setting remote description",t);const s=this;try{await n.setRemoteDescription(t),Pe.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await s._makeAnswer()}catch(o){r.emitError(At.WebRTC,o),Pe.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(e){Pe.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),Pe.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(At.WebRTC,t),Pe.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(Pe.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return Pe.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(n=>{t.addTrack(n,e)})}_addStreamToMediaConnection(e,t){Pe.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}}class hp extends yu.EventEmitter{emitError(e,t){Pe.error("Error:",t),this.emit("error",new FS(`${e}`,t))}}class FS extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}}class dp extends hp{get open(){return this._open}constructor(e,t,n){super(),this.peer=e,this.provider=t,this.options=n,this._open=!1,this.metadata=n.metadata}}class fc extends dp{static#e=this.ID_PREFIX="mc_";get type(){return qi.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,n){super(e,t,n),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||fc.ID_PREFIX+rn.randomToken(),this._negotiator=new fp(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Pe.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Pe.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){Pe.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){const t=e.type,n=e.payload;switch(e.type){case zt.Answer:this._negotiator.handleSDP(t,n.sdp),this._open=!0;break;case zt.Candidate:this._negotiator.handleCandidate(n.candidate);break;default:Pe.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){Pe.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});const n=this.provider._getMessages(this.connectionId);for(const r of n)this.handleMessage(r);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}}class OS{constructor(e){this._options=e}_buildRequest(e){const t=this._options.secure?"https":"http",{host:n,port:r,path:s,key:o}=this._options,a=new URL(`${t}://${n}:${r}${s}${o}/${e}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",up),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{const e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){Pe.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==rn.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{const e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===rn.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw Pe.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}}class hc extends dp{static#e=this.ID_PREFIX="dc_";static#t=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return qi.Data}constructor(e,t,n){super(e,t,n),this.connectionId=this.options.connectionId||hc.ID_PREFIX+cp(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new fp(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Pe.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{Pe.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{Pe.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(Mu.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){const t=e.payload;switch(e.type){case zt.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case zt.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:Pe.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}}class Su extends hc{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>hc.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return Pe.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;const e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}}class Rl extends Su{close(e){super.close(e),this._chunkedData={}}constructor(e,t,n){super(e,t,n),this.chunker=new ap,this.serialization=Ec.Binary,this._chunkedData={}}_handleDataMessage({data:e}){const t=Ad(e),n=t.__peerData;if(n){if(n.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){const t=e.__peerData,n=this._chunkedData[t]||{data:[],count:0,total:e.total};if(n.data[e.n]=new Uint8Array(e.data),n.count++,this._chunkedData[t]=n,n.total===n.count){delete this._chunkedData[t];const r=wS(n.data);this._handleDataMessage({data:r})}}_send(e,t){const n=wd(e);if(n instanceof Promise)return this._send_blob(n);if(!t&&n.byteLength>this.chunker.chunkedMTU){this._sendChunks(n);return}this._bufferedSend(n)}async _send_blob(e){const t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){const t=this.chunker.chunk(e);Pe.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(const n of t)this.send(n,!0)}}class kS extends Su{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=Ec.None}}class BS extends Su{_handleDataMessage({data:e}){const t=this.parse(this.decoder.decode(e)),n=t.__peerData;if(n&&n.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){const n=this.encoder.encode(this.stringify(e));if(n.byteLength>=rn.chunkedMTU){this.emitError(Mu.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(n)}constructor(...e){super(...e),this.serialization=Ec.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}}class bu extends hp{static#e=this.DEFAULT_KEY="peerjs";get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){const e=Object.create(null);for(const[t,n]of this._connections)e[t]=n;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:kS,json:BS,binary:Rl,"binary-utf8":Rl,default:Rl},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let n;if(e&&e.constructor==Object?t=e:e&&(n=e.toString()),t={debug:0,host:rn.CLOUD_HOST,port:rn.CLOUD_PORT,path:"/",key:bu.DEFAULT_KEY,token:rn.randomToken(),config:rn.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==rn.CLOUD_HOST?this._options.secure=rn.isSecure():this._options.host==rn.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Pe.setLogFunction(this._options.logFunction),Pe.logLevel=this._options.debug||0,this._api=new OS(t),this._socket=this._createServerConnection(),!rn.supports.audioVideo&&!rn.supports.data){this._delayedAbort(At.BrowserIncompatible,"The current browser does not support WebRTC");return}if(n&&!rn.validateId(n)){this._delayedAbort(At.InvalidID,`ID "${n}" is invalid`);return}n?this._initialize(n):this._api.retrieveId().then(r=>this._initialize(r)).catch(r=>this._abort(At.ServerError,r))}_createServerConnection(){const e=new NS(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(Wi.Message,t=>{this._handleMessage(t)}),e.on(Wi.Error,t=>{this._abort(At.SocketError,t)}),e.on(Wi.Disconnected,()=>{this.disconnected||(this.emitError(At.Network,"Lost connection to server."),this.disconnect())}),e.on(Wi.Close,()=>{this.disconnected||this._abort(At.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){const t=e.type,n=e.payload,r=e.src;switch(t){case zt.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case zt.Error:this._abort(At.ServerError,n.msg);break;case zt.IdTaken:this._abort(At.UnavailableID,`ID "${this.id}" is taken`);break;case zt.InvalidKey:this._abort(At.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case zt.Leave:Pe.log(`Received leave message from ${r}`),this._cleanupPeer(r),this._connections.delete(r);break;case zt.Expire:this.emitError(At.PeerUnavailable,`Could not connect to peer ${r}`);break;case zt.Offer:{const s=n.connectionId;let o=this.getConnection(r,s);if(o&&(o.close(),Pe.warn(`Offer received for existing Connection ID:${s}`)),n.type===qi.Media){const l=new fc(r,this,{connectionId:s,_payload:n,metadata:n.metadata});o=l,this._addConnection(r,o),this.emit("call",l)}else if(n.type===qi.Data){const l=new this._serializers[n.serialization](r,this,{connectionId:s,_payload:n,metadata:n.metadata,label:n.label,serialization:n.serialization,reliable:n.reliable});o=l,this._addConnection(r,o),this.emit("connection",l)}else{Pe.warn(`Received malformed connection type:${n.type}`);return}const a=this._getMessages(s);for(const l of a)o.handleMessage(l);break}default:{if(!n){Pe.warn(`You received a malformed message from ${r} of type ${t}`);return}const s=n.connectionId,o=this.getConnection(r,s);o&&o.peerConnection?o.handleMessage(e):s?this._storeMessage(s,e):Pe.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){const t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){Pe.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(At.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}const n=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,n),n}call(e,t,n={}){if(this.disconnected){Pe.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(At.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){Pe.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}const r=new fc(e,this,{...n,_stream:t});return this._addConnection(e,r),r}_addConnection(e,t){Pe.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){const t=this._connections.get(e.peer);if(t){const n=t.indexOf(e);n!==-1&&t.splice(n,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){const n=this._connections.get(e);if(!n)return null;for(const r of n)if(r.connectionId===t)return r;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){Pe.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Pe.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(const e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){const t=this._connections.get(e);if(t)for(const n of t)n.close()}disconnect(){if(this.disconnected)return;const e=this.id;Pe.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)Pe.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Pe.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(At.ServerError,t))}}const zS="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",Pl="daybreak-ffa4-",pp=i=>/^[A-HJ-NP-Z2-9]{10}$/.test(i),VS=()=>Array.from(crypto.getRandomValues(new Uint8Array(10)),i=>zS[i&31]).join("");function HS(i){const e=new URL(window.location.href);return e.search="?v=4",e.hash="room="+i,e.href}function mp(i){const e=i.trim().toUpperCase().split("#ROOM=").at(-1).replace(/[\s-]/g,"");return pp(e)?e:""}function GS(i,e,t,n,r){if(!pp(i))throw new Error("Invalid code");let s=!1,o=!1;const a=new Map,l=new bu(e?Pl+i:Pl+crypto.randomUUID(),{secure:!0,debug:0}),c={code:i,isHost:e,slot:e?0:-1,keys:()=>[...a.keys()],send(h,v){for(const[p,g]of a)if(!(v!==void 0&&p!==v)&&!(!g.open||h.k==="state"&&g.dataChannel?.bufferedAmount>16e3))try{g.send(h)}catch{g.close()}},close(){s||(s=!0,clearTimeout(f),a.clear(),l.destroy())}},u=h=>{s||(c.close(),r(h))},f=setTimeout(()=>u("The room did not connect. Check the code and network, then try again."),2e4);function d(h){if(s||!e&&a.size){h.close();return}let v=-1;const p=setTimeout(()=>{h.open||h.close()},18e3);h.on("open",()=>{if(clearTimeout(p),s){h.close();return}if(e){if(v=[1,2,3].find(y=>!a.has(y)),v===void 0){h.send({k:"full"}),setTimeout(()=>h.close(),500);return}}else v=0;a.set(v,h),e&&(h.send({k:"welcome",slot:v}),n("joined",v))});const g=()=>{clearTimeout(p),!(s||a.get(v)!==h)&&(a.delete(v),e?n("left",v):u("The host left or the connection was interrupted."))};h.on("close",g),h.on("error",g);let m=0,w=0;h.on("data",y=>{if(s||a.get(v)!==h||!y||typeof y.k!="string")return;const b=performance.now();if(b-w>1e3&&(w=b,m=0),++m>140){h.close();return}if(!e&&y.k==="full")return u("This room already has four players.");if(!e&&y.k==="welcome"&&[1,2,3].includes(y.slot)&&c.slot===-1){c.slot=y.slot,o=!0,clearTimeout(f),n("open");return}o&&t(y,v)})}return l.on("connection",h=>{e?d(h):h.close()}),l.on("open",()=>{s||o||(e?(o=!0,clearTimeout(f),n("open")):d(l.connect(Pl+i,{reliable:!0,serialization:"json"})))}),l.on("disconnected",()=>{s||setTimeout(()=>{if(!s&&l.disconnected&&!l.destroyed)try{l.reconnect()}catch{}},1500)}),l.on("error",h=>{s||o&&["network","disconnected","socket-error","socket-closed","peer-unavailable","webrtc"].includes(h.type)||u(h.type==="peer-unavailable"?"Room not found. Ask the host to check the code.":h.type==="unavailable-id"?"This code is taken. Create a new room.":"Could not connect to the multiplayer service. Try another network or try again later.")}),c}let at,Ss,ci,O0,Tr=!1,Fa=1;const k0=new Map,Qa=new Set,WS=22,Mo=new Map;let ws=null,B0=0,gs=0;const z0=new Map;function gp(i){if(!Mo.has(i)){const e=at,t=fetch("./andrew-"+i+".mp3").then(n=>{if(!n.ok)throw Error("Audio unavailable");return n.arrayBuffer()}).then(n=>e.decodeAudioData(n)).catch(()=>(Mo.delete(i),null));Mo.set(i,t)}return Mo.get(i)}function Xo(){B0++,ws&&(ws.stop(),ws=null),gs=0}async function ec(i,e=1){if(Tr||!at||!["pick","up","down","retry","card"].includes(i))return;const t=i==="pick"?5:i==="card"?e===1?4:2:i==="retry"?3:1;if(gs>t||t===1&&(gs===1||at.currentTime-(z0.get(i)??-1/0)<3))return;t===1&&z0.set(i,at.currentTime),Xo(),gs=t;const n=B0,r=await gp(i);if(n!==B0)return;if(!r||Tr||at.state==="closed"){gs=0;return}const s=at.createBufferSource(),o=at.createGain();s.buffer=r,o.gain.value=e*1.14,s.connect(o).connect(ci),s.onended=()=>{s.disconnect(),o.disconnect(),ws===s&&(ws=null,gs=0)},ws=s,s.start()}const Mh={fire:.038,hit:.042,kill:.06,hurt:.15,incoming:.13,wave:.5,win:1,lost:1,reload:.3,ready:.18,pickup:.12,swipe:.12,jump:.18,step:.11,select:.045};function XS(){const i=globalThis.AudioContext||globalThis.webkitAudioContext;if(i){if(!at||at.state==="closed"){try{at=new i({latencyHint:"interactive"})}catch{return}if(k0.clear(),Qa.clear(),Mo.clear(),z0.clear(),Ss=at.createGain(),Ss.gain.value=Tr?0:.72,ci=at.createDynamicsCompressor(),ci.threshold.value=-11,ci.knee.value=9,ci.ratio.value=6,ci.attack.value=.002,ci.release.value=.1,ci.connect(Ss),Ss.connect(at.destination),document.getElementById("portraits"))for(const t of["pick","card","up","down","retry"])gp(t);O0=at.createBuffer(1,at.sampleRate,at.sampleRate);const e=O0.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=2*Math.random()-1}at.state!=="running"&&at.resume().catch(()=>{})}}function $S(i){Tr=!!i,Tr&&Xo(),!(!Ss||at.state==="closed")&&Ss.gain.setTargetAtTime(Tr?0:.72,at.currentTime,.007)}function jS(i,e,t,n,r,s,o,a=.003,l=0){if(Qa.size>=WS)return;const c=i+e;let u,f;t==="noise"?(u=at.createBufferSource(),u.buffer=O0,f=at.createBiquadFilter(),f.type="bandpass",f.Q.value=.85,u.connect(f)):(u=f=at.createOscillator(),u.type=t);const d=f.frequency;d.setValueAtTime(n,c),d.exponentialRampToValueAtTime(r,c+o*.69);const h=at.createGain();h.gain.setValueAtTime(0,c),h.gain.linearRampToValueAtTime(s,c+a),h.gain.exponentialRampToValueAtTime(1e-4,c+o-.004),h.gain.linearRampToValueAtTime(0,c+o),f.connect(h);const v=l&&at.createStereoPanner?at.createStereoPanner():null;v?(v.pan.value=l,h.connect(v),v.connect(ci)):h.connect(ci),Qa.add(u),u.onended=()=>{Qa.delete(u),u.disconnect(),f!==u&&f.disconnect(),h.disconnect(),v&&v.disconnect()},t==="noise"?u.start(c,Math.random()*.38):u.start(c),u.stop(c+o+.002)}function $o(i){if(Tr||!at||at.state!=="running"||!Object.hasOwn(Mh,i))return;const e=at.currentTime;if(e-(k0.get(i)??-1)<Mh[i])return;k0.set(i,e);const t=(...s)=>jS(e,...s),n=(s,o=0,a=.115,l=.24,c=0)=>t(o,"sine",s*1.008,s,a,l,.006,c),r=.964+Math.random()*.072;switch(i){case"fire":t(0,"sine",254*r,48,.46,.147,.002),t(0,"triangle",1240*r,113,.205,.096,.001),t(0,"noise",4890,720,.25,.091,.001),t(.013,"noise",860*r,137,.18,.219,.012);break;case"hit":t(0,"noise",6750,1830,.15,.049,.001),t(0,"triangle",1830*r,890,.133,.067,.001);break;case"kill":t(0,"noise",4310*r,402,.31,.208,.002),t(.005,"sine",181,39,.35,.288),n(790,.013,.13,.161,-.22),n(1184,.065,.13,.22,.22);break;case"hurt":t(0,"noise",1160,128,.32,.278,.004),t(.003,"triangle",207,51,.337,.297),t(.041,"sine",89,57,.29,.35,.039);break;case"incoming":t(0,"triangle",760,217,.096,.253,.013,.12),t(.014,"noise",4070,431,.124,.236,.041,-.12);break;case"wave":t(0,"sine",69,132,.185,.53,.021),n(330,0,.135,.335,-.18),n(494,.106,.126,.324,.2),n(659,.205,.115,.429);break;case"win":[392,494,587,784,1175].forEach((s,o)=>n(s,.092*o,.15,.52,o%2?.2:-.2)),n(196,.274,.179,.702);break;case"lost":t(0,"triangle",220,147,.168,.53,.024),t(.207,"sine",164,73,.21,.81,.036),t(.446,"triangle",110,73,.121,.53,.01);break;case"reload":t(0,"noise",3650,788,.22,.143,.002,-.19),t(.047,"triangle",292,162,.099,.097),t(.124,"sine",184,584,.092,.446,.111),t(.251,"noise",980,3198,.14,.212,.041,.19);break;case"ready":t(0,"noise",1804,520,.174,.084,.001),n(784,.009,.09,.097),n(1047,.055,.083,.144);break;case"pickup":n(587,.004,.14,.164,-.17),n(880,.052,.13,.215,.17),n(1175,.111,.101,.301);break;case"swipe":t(.09,"noise",550,7500,.11,.16,.04),n(986,.16,.047,.14),n(1479,.225,.055,.17);break;case"jump":t(0,"noise",356,1967,.16,.223,.041),t(0,"sine",100,173,.094,.162,.021);break;case"step":Fa*=-1,t(0,"noise",331*r,121,.21,.136,.003,Fa*.16),t(.012,"noise",1728*r,708,.086,.083,.012,Fa*.17),t(.008,"sine",108*r,62,.091,.108,.005,Fa*.16);break;case"select":t(0,"sine",642,986,.085,.071,.002);break}}const oe=i=>document.getElementById(i),_p=i=>String(i).padStart(2,"0"),Os=i=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+{tune:"M2 5h4m4 0h12M2 12h12m4 0h4M2 19h6m4 0h10M6 5a2 2 0 1 1 4 0 2 2 0 1 1-4 0m8 7a2 2 0 1 1 4 0 2 2 0 1 1-4 0m-6 7a2 2 0 1 1 4 0 2 2 0 1 1-4 0",sound:"M3 9h4l5-4v14l-5-4H3ZM16 8q4 4 0 8m3-11q7 7 0 14",mute:"M3 9h4l5-4v14l-5-4H3ZM16 9l6 6m0-6-6 6",full:"M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6",bars:"M3 5h18M3 12h18M3 19h18",next:"M9 5l7 7-7 7",prev:"M15 5l-7 7 7 7",pin:"M12 22C7 15 4 13 4 9a8 8 0 0 1 16 0c0 4-3 6-8 13ZM9 9a3 3 0 1 1 6 0 3 3 0 1 1-6 0",down:"M5 9l7 7 7-7",arrow:"M2 12h19m-8-8 8 8-8 8",close:"M5 5l14 14M19 5 5 19",plus:"M4 12h16M12 4v16",pause:"M8 4h2v16H8zM15 4h2v16h-2z",jump:"M5 10l7-7 7 7M5 19l7-7 7 7",slide:"M3 19h18M5 14h6l5-6 4 1M9 10h4m4-6a1.4 1.4 0 1 0 .1 0",reload:"M4 8a9 9 0 1 1 0 8M4 3v6h6",target:"M4 12a8 8 0 1 1 16 0 8 8 0 1 1-16 0M1 12h6m10 0h6M12 1v6m0 10v6",zoom:"M3 10a7 7 0 1 1 14 0 7 7 0 1 1-14 0m12 5 6 6M7 10h6m-3-3v6",0:"M7 7l8-4 8 4v10l-8 4-8-4V7m0 0 8 4 8-4m-8 4v10M1 10h3m-4 4h4",1:"M3 5h18q1 0 1 1v12q0 1-1 1H3q-1 0-1-1V6q0-1 1-1M2 10h20M6 15h4m4 0h3",2:"M4 12l8-8 8 8M4 21l8-8 8 8",3:"M6 21C13 15 0 12 6 5M12 18C18 11 6 11 12 3M18 21C25 15 12 12 18 5"}[i]+'"/></svg>';document.querySelectorAll("[data-icon]").forEach(i=>i.innerHTML=Os(i.dataset.icon));let jo=null,Sh;function Pr(i){clearTimeout(Sh),oe("toast").textContent=i,Sh=setTimeout(()=>oe("toast").textContent="",2900)}function Gt(){jo=null,oe("overlay").hidden=!0,oe("lobby").inert=!1}function Qn(i,e,t,n){const r=oe("choices");oe("title").textContent=i,oe("details").innerHTML=e,r.replaceChildren(),jo=n,oe("close").hidden=!n,oe("overlay").hidden=!1,oe("lobby").inert=!0,t.forEach(([s,o],a)=>{const l=document.createElement("button");l.textContent=s,l.className=a?"edge":"primary",l.onclick=o,r.append(l)}),oe("panel").scrollTop=0}oe("close").onclick=()=>jo?.();oe("overlay").onclick=i=>{i.target===oe("overlay")&&jo?.()};document.addEventListener("keydown",i=>{i.key==="Escape"&&!oe("overlay").hidden&&(i.preventDefault(),i.stopImmediatePropagation(),jo?.())},!0);function vp(i=Gt){Qn("Gun Game","<p>Every runner for themselves. Each elimination advances you one stage. Keep your progress when you respawn. Finish Eclipse first to win.</p>"+Nt.map((e,t)=>'<div class="line"><span>'+_p(t+1)+'</span><b style="color:'+e.color+'">'+e.name+"</b><small>"+e.description+"</small></div>").join(""),[["Back",i]],i)}function Tc(i,e){return'<div class="line"><b>Runner</b><span>Points</span><span>Outs</span></div>'+Md(i.players).map(t=>'<div class="line '+(e===t.id?"me":"")+'"><span style="color:'+Mt[t.hero].color+'">'+Mt[t.hero].name+"</span><b>"+ui[t.id]+(e===t.id?" · You":t.bot?" · Bot":"")+"</b><strong>"+t.score+"</strong><strong>"+t.deaths+"</strong></div>").join("")}function qS(){const i=oe("radar").getContext("2d"),e=new Image;e.src="./map.png?v=2";let t=[],n=0,r=0,s=0,o=0,a=0,l=0,c={},u=-1;function f(v,p){oe("hud").hidden=!1,oe("lobby").hidden=!0,document.body.dataset.view="play",document.body.style.setProperty("--accent",Mt[p.hero].color),oe("glyph").innerHTML=Os(p.hero),oe("skillName").textContent=Mt[p.hero].power,oe("road").textContent=v.name,oe("message").textContent="",oe("state").textContent="",t=[],c={},u=-1,oe("caption").textContent="",n=r=s=o=a=l=0}function d(v,p,g){i.clearRect(0,0,300,300),i.save(),i.translate(150,150),i.scale(2.4,2.4),i.beginPath(),i.arc(0,0,55,0,7),i.clip(),e.naturalWidth&&i.drawImage(e,-g.center.x-252,-g.center.z-369,504,738),i.strokeStyle="#ffa470",i.lineWidth=1,i.stroke(),i.translate(-g.center.x,-g.center.z);for(const m of v.players)m.id===p.id||!m.hp||v.clock-m.lastFire>1.25&&Math.hypot(m.x-p.x,m.z-p.z)>12||(i.beginPath(),i.arc(m.x,m.z,2.55,0,7),i.fillStyle="#ff542b",i.fill());i.translate(p.x,p.z),i.rotate(-p.yaw),i.beginPath(),i.moveTo(0,-5),i.lineTo(3.8,3.8),i.lineTo(0,2),i.lineTo(-3.8,3.8),i.closePath(),i.fillStyle="white",i.fill(),i.restore()}function h(v,p,g,m,w,y){const b=Nt[p.stage],A=Mt[p.hero];l+=m,n-=m,r-=m,s-=m,o>0&&(o-=m)<=0&&(oe("caption").textContent=""),p.hero===1&&c.life&&p.life>c.life&&ec("retry"),a-=m;function I(R){oe("message").textContent=R,s=1.65}for(const R of w)if(R.type==="cast")R.id===p.id&&(y("fire"),R.hit.length&&(n=.17,y("hit"))),R.hit.includes(p.id)&&(r=.31,y("hurt"));else if(R.type==="point")t.push({text:ui[R.id]+"  /  <b>"+Nt[R.stage].name+"</b>  /  "+ui[R.out],end:l+4.2}),R.id===p.id&&(y("kill"),I("+1   /   "+ui[R.out]+" out   /   "+b.name));else if(R.type==="quip"&&R.id===p.id&&p.hero===1)ec(R.line);else if(R.type==="receipt"&&R.target!==null)R.id===p.id&&(y("hit"),n=.23,I("Card hit   /   "+Math.round(R.damage)+" damage")),R.target===p.id&&(r=.31,y("hurt"));else if(R.type==="power"){const _=v.players.find(E=>E.id===R.id);if(_?.hero===1){const E=Math.hypot(p.x-_.x,p.z-_.z);(R.id===p.id||E<20&&g.world.clear(p.x,p.z,_.x,_.z))&&(ec("card",R.id===p.id?1:.58*(1-E/24)),R.id===p.id&&(y("swipe"),oe("caption").textContent="“Here, put it on my card!”",o=1.85))}else R.id===p.id&&(y("pickup"),I(A.power))}p.hp>0&&v.clock>0&&((p.jumpKind&&!c.jumpKind||p.sliding&&!c.sliding)&&y("jump"),!c.reload&&p.reload&&y("reload"),c.reload&&!p.reload&&y("ready"),p.speed>1&&p.grounded&&!p.sliding&&a<=0&&(y("step"),a=p.speed>7?.265:.37)),c={jumpKind:p.jumpKind,sliding:p.sliding,reload:p.reload,life:p.life},oe("marker").style.opacity=n>0?1:0,oe("injury").style.opacity=Math.max(0,r*2),oe("cross").style.setProperty("--gap",6+p.speed*.35+"px"),oe("cross").hidden=!p.hp||v.clock<0,s<=0&&(oe("message").textContent=""),p.stage!==u&&(u=p.stage,oe("hud").style.setProperty("--gear",b.color),oe("progress").innerHTML=Nt.map((R,_)=>'<i class="'+(_===u?"now":_<u?"done":"")+'"></i>').join(""),oe("tier").textContent=_p(p.stage+1)+" / "+b.name,oe("after").textContent=Nt[u+1]?"Next   /   "+Nt[u+1].name:"Final stage");const x=Md(v.players),C=x.findIndex(R=>R.score===p.score)+1;oe("rank").textContent="#"+C+"   /   "+p.score+" of "+Nt.length,oe("miniRanks").textContent=x[0].score?C>1?ui[x[0].id]+" leads · "+x[0].score:x[1]?.score===p.score?"Tied for the lead":"Leading by "+(p.score-(x[1]?.score??0)):"First to "+Nt.length,oe("hp").textContent="+ "+Math.ceil(p.hp),oe("health").firstElementChild.style.width=p.hp+"%",oe("fuel").textContent=p.sliding?"Slide":p.airJump?"Thrust":"Air",oe("ammo").textContent=p.ammo+" / "+b.capacity,oe("throwGas").hidden=p.hero!==3,oe("throwGas").textContent=p.gasCool?Math.ceil(p.gasCool)+"s":"Gas",oe("skillName").textContent=A.power,oe("gasTimer").hidden=p.hero!==3,p.hero===3&&(oe("gasTimer").textContent="G  /  Stink grenade"+(p.gasCool?" · "+Math.ceil(p.gasCool)+"s":"")),oe("cool").textContent=p.active&&p.hero!==1?Math.ceil(p.active)+"s":p.cool?Math.ceil(p.cool)+"s":matchMedia("(pointer:coarse)").matches?"Ready":"Q",oe("status").textContent=!p.hp||v.clock<0?"":p.safe?"Respawn shield":p.reload?"Charging":Math.hypot(p.x-g.center.x,p.z-g.center.z)>g.radius-2?"Arena edge":"",p.poison&&p.hp&&(oe("status").textContent="Poisoned");const M=v.clock<0?"Gun Game<b>"+Math.ceil(-v.clock)+"</b>First to 12":p.hp?v.clock<.62?"<b>Go</b>":"":"Outplayed by "+ui[p.by]+"<b>Respawn in "+Math.ceil(p.dead)+"</b>Stage "+(p.stage+1);oe("state").innerHTML!==M&&(oe("state").innerHTML=M),t=t.filter(R=>R.end>l).slice(-3);const S=t.map(R=>"<div>"+R.text+"</div>").join("");oe("feed").innerHTML!==S&&(oe("feed").innerHTML=S),d(v,p,g)}return{begin:f,frame:h}}const bn=eM.filter(i=>!i.roam),xp=qS(),_s=1/60,yp=(i,e)=>{try{return localStorage.getItem("daybreak-"+i)??e}catch{return e}};function Mp(i,e){try{localStorage.setItem("daybreak-"+i,e)}catch{}}const Sp=i=>i.name.toLowerCase().replaceAll(" ","-"),V0=new URLSearchParams(window.location.search),YS=Math.max(0,Mt.findIndex(i=>Sp(i)===V0.get("runner")));let yn=Math.max(0,bn.findIndex(i=>Sp(i)===(V0.get("arena")||V0.get("explore")))),Yi=yp("v1-muted","0")==="1",Mn=3,it=null,Un=0,Tt=[{id:0,hero:YS,locked:!1}],Dn=!1,Ir,Eu,Qi,vn=0,zo,pt,Yn,Ft="lobby",ks={},Xi=[],nr=!1,tc=0,So=0,dc=!0,Tu=!1,H0=0,nc=0,Vo=0,Cu=new Set,bp=0;const Pt=()=>!it||it.isHost,Ri=()=>Tt.find(i=>i.id===Un),Xn=()=>pt?.players.find(i=>i.id===Un),Ep=()=>Ft==="game"&&!nr,Sn=hS(oe("screen"),{active:Ep,pause:X0,board:Iu,sound:$o});Sn.sensitivity=yp("v1-sense",1);const pc=i=>Number.isInteger(i)&&i>=0&&i<Mt.length,Tp=i=>Number.isInteger(i)&&!!bn[i],Rs=i=>Number.isInteger(i)&&i>=0&&i<=6,Cr=()=>Ft!=="lobby",Jn=()=>Tt.length,Cp=()=>4-Jn();function Ap(){$S(Yi),oe("audio").innerHTML=Os(Yi?"mute":"sound"),oe("audio").ariaLabel=Yi?"Enable sound":"Mute sound"}Ap();document.addEventListener("click",i=>{i.target.closest("button")&&(XS(),$o("select"))},!0);oe("audio").onclick=()=>{Yi=!Yi,Mp("v1-muted",+Yi),Ap()};oe("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Pr("Fullscreen unavailable in this browser")}};function wp(i=Gt){const e=matchMedia("(pointer:coarse)").matches?[["Move and sprint","Push left stick"],["Look","Drag on the right"],["Jump twice","Tap up twice"],["Slide","Slide while moving"],["Ability","Bottom center"],["Scoreboard","Hold rank"]]:[["Move / Sprint","WASD / Shift"],["Look / Focus","Mouse / Right click"],["Fire / Recharge","Left click or F / R"],["Slide while moving","C or Control"],["Jump / Air jump","Space twice"],["Ability / Stink grenade","Q / G"],["Standings / Pause","Tab / Esc or P"]];Qn("Controls",e.map(([t,n])=>'<div class="line"><span>'+t+"</span>"+n+"</div>").join("")+'<label class="line">Look speed <input id="sense" type="range" min=".25" max="2.5" step=".05" value="'+Sn.sensitivity+'"></label><div class="line"><span>Sound</span><button id="toggle">'+(Yi?"Off":"On")+'</button></div><small>Map data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>. <a href="./credits.txt" target="_blank" rel="noopener">All credits</a></small>',[["Back",i]],i),oe("sense").oninput=t=>{Sn.sensitivity=t.target.value,Mp("v1-sense",Sn.sensitivity)},oe("toggle").onclick=()=>{oe("audio").click(),oe("toggle").textContent=Yi?"Off":"On"}}oe("controls").onclick=()=>wp();oe("ladder").onclick=()=>vp();function Au(i){if(!(!Pt()||Cr()||!Tp(i))){yn=i;for(const e of Tt)e.locked=!1;Ji()}}oe("prev").onclick=()=>Au((yn+bn.length-1)%bn.length);oe("next").onclick=()=>Au((yn+1)%bn.length);oe("choose").onclick=()=>{Qn("Choose arena",bn.map((i,e)=>'<button class="line '+(e===yn?"me":"")+'">'+i.name+Os("next")+"</button>").join(""),[["Back",Gt]],Gt),Array.from(oe("details").children).forEach((i,e)=>i.onclick=()=>{Au(e),Gt()})};oe("bots").onchange=i=>{Mn=Number(i.target.value),Ji()};const Rp=[0,2,3,1,...Mt.slice(4).map((i,e)=>e+4)],JS=Rp.map(i=>{const e=Mt[i],t=document.createElement("button");return t.className="portrait",t.style.setProperty("--paint",e.color),t.dataset.hero=i,t.innerHTML='<span class="art"><i></i></span><b>'+e.name+"</b>",t.onclick=()=>{i===1?ec("pick"):Xo(),wu(i,!1)},oe("portraits").append(t),t});function Dr(){const i=Ri();if(!i)return;const e=Mt[i.hero];document.body.style.setProperty("--accent",e.color),oe("hero").dataset.hero!==String(i.hero)&&(oe("hero").dataset.hero=i.hero,oe("hero").classList.remove("arrive"),oe("hero").offsetWidth,oe("hero").classList.add("arrive")),oe("runner").textContent=e.name,oe("power").textContent=e.power,oe("powerIcon").innerHTML=Os(i.hero),oe("info").textContent=e.info,i.hero===3&&matchMedia("(pointer:coarse)").matches&&(oe("info").textContent="Drop a poison cloud or tap Gas to throw a stink grenade."),JS.forEach((t,n)=>{t.setAttribute("aria-pressed",Rp[n]===i.hero),t.disabled=!!i.locked||Dn}),oe("site").textContent=bn[yn].name;for(const t of["next","prev","choose","bots"])oe(t).disabled=!Pt()||Dn;oe("bots").innerHTML=Array.from({length:Cp()+1},(t,n)=>'<option value="'+n+'">'+(n?n+" bot rival"+(n===1?"":"s"):"No bots")+"</option>").join(""),oe("bots").value=Mn,oe("count").textContent=Jn()+"/4",oe("roster").innerHTML=Tt.map(t=>'<div class="person"><span class="slot"><i style="--paint:'+Mt[t.hero].color+'" class="'+(t.locked?"solid":"")+'"></i>'+ui[t.id]+(t.id===Un?" · You":t.id===0?" · Host":"")+'</span><em class="'+(t.locked?"locked":"")+'">'+(t.locked?Mt[t.hero].name:"Picking")+"</em></div>").join("")+('<div class="person empty">'+Os("plus")+" Open slot</div>").repeat(4-Jn()),oe("invite").disabled=oe("join").disabled=Dn,oe("invite").textContent=it?"Copy link":"Invite",oe("join").textContent=it?"Leave":"Join",oe("unlock").hidden=!i.locked,oe("lock").disabled=Dn||dc||i.locked&&(!Pt()||Tt.some(t=>!t.locked)||Jn()+Mn<2),oe("lock").firstElementChild.textContent=Tu?"Retry":dc?"Loading":i.locked?Pt()?"Start match":"Locked in":"Lock in",oe("roomStatus").textContent=Dn?"Connecting…":i.locked?Jn()+Mn<2?"Invite a friend or add a bot":Pt()?Tt.some(t=>!t.locked)?"Waiting for runners":"Ready to start":"Waiting for host":it?"Room  /  "+it.code:""}function Ji(){Pt()&&(Mn=Math.min(Mn,Cp()),Dr(),it?.send({k:"lobby",people:Tt,site:yn,botCount:Mn,round:vn}))}function wu(i,e){if(!(!Ri()||Cr()||!pc(i)||Dn)){if(!Pt())return it.send({k:"pick",hero:i,locked:e});Ri().hero=i,Ri().locked=e,Ji()}}oe("unlock").onclick=()=>wu(Ri().hero,!1);oe("lock").onclick=()=>{if(Tu)return window.location.reload();if(!Ri().locked)return wu(Ri().hero,!0);Pt()&&Tt.every(i=>i.locked)&&Jn()+Mn>1&&QS()};function Ai(i=""){const e=Ri()?.hero??0;it?.close(),it=null,Un=0,Tt=[{id:0,hero:e,locked:!1}],Dn=!1,vn=0,Mn=3,Lr(),i&&Pr(i)}function Lr(){if(Xo(),Ft="lobby",nr=!1,Gt(),Sn.reset(),Iu(!1),Ir?.stop(),Eu?.stop(),zo=pt=Yn=Qi=null,oe("hud").hidden=!0,oe("lobby").hidden=!1,document.body.dataset.view="lobby",Pt()){for(const i of Tt)i.locked=!1;Ji()}else Dr()}function KS(){const i=HS(it.code),e=()=>{Qn("Invite friends","<p>Room code <b>"+it.code+'</b></p><input id="link" readonly aria-label="Invite link"><small>Send this link to trusted friends. You must keep this tab open.</small>',[["Done",Gt]],Gt),oe("link").value=i,oe("link").select()};if(!navigator.clipboard?.writeText)return e();navigator.clipboard.writeText(i).then(()=>Pr("Invite link copied"),e)}function Pp(i=""){Qn("Join room",'<p>Enter a 10-character code or paste an invite link.</p><input id="entry" placeholder="Room code" autocomplete="off" aria-label="Room code" maxlength="250"><small>Join people you trust. A direct connection can reveal your network address to other players.</small>',[["Join room",()=>{const e=mp(oe("entry").value);if(!e)return Pr("Check the room code");Ip(e,!1)}],["Back",Gt]],Gt),oe("entry").value=i,oe("entry").onkeydown=e=>{e.key==="Enter"&&oe("choices").firstChild.click()}}oe("invite").onclick=()=>it?KS():Qn("Invite friends","<p>Host a room for up to four players. Share your code or link, then lock in your runners. The host starts the match.</p><small>Share only with trusted friends. Direct connections can reveal network addresses. Keep the host tab open.</small>",[["Create room",()=>Ip(VS(),!0)],["Back",Gt]],Gt);oe("join").onclick=()=>it?Ai():Pp();function Ip(i,e){if(!(it||Dn)){Dn=!0,Dr(),Qn(e?"Creating room":"Joining room","<p>Connecting players…</p>",[["Cancel",()=>Ai()]],()=>Ai());try{it=GS(i,e,t2,ZS,Ai)}catch{Ai("Room unavailable. Try a browser with WebRTC.")}}}function ZS(i,e){if(it){if(i==="open"){if(Un=it.slot,!Pt())return;Dn=!1,Mn=0,Gt(),Ji(),Pr("Room open · Copy link to invite friends");return}if(Pt()){if(i==="joined"){if(Cr()){it.send({k:"busy"},e);return}const t=Mt.findIndex((n,r)=>!Tt.some(s=>s.hero===r));Tt.push({id:e,hero:t<0?e%Mt.length:t,locked:!1}),Tt.sort((n,r)=>n.id-r.id),Ji()}else if(i==="left"){if(!Tt.some(t=>t.id===e))return;Tt=Tt.filter(t=>t.id!==e),zo?.remove(e),Cr()?Ft==="waiting"&&(Jn()+Mn<2?Lr():Pu()):Ji(),Pr(ui[e]+" left the room")}}}}addEventListener("pagehide",()=>it?.close());const bh=mp(window.location.hash);bh&&(history.replaceState({},"",window.location.pathname+window.location.search),Pp(bh));Dr();let jt={},G0=0,bs=[],Ho=[],W0=0,Eh=!1;const Ru=["jump","slide","ability","throwGas","reload"];function Dp(i,e){const t={...e};t.tap=!!i?.tap;for(const n of Ru)t[n]=!!(i?.[n]||e[n]);return t}function Th(i){for(const e of Ru)i[e]=!1}function QS(){vn++,Cu=new Set,Ft="waiting",nr=!1,Jn()>1&&(it.send({k:"prepare",round:vn}),Qn("Runners locked","<p>Waiting for everyone to enter the arena.</p>",[["Back to lobby",Lr]],Lr)),Pu()}function Pu(){!Pt()||Ft!=="waiting"||Tt.some(i=>i.id!==0&&!Cu.has(i.id))||(Qi=_d(Ir.world,bn[yn]),zo=RM(Qi,Tt,Mn),pt=zo.state,it?.send({k:"start",round:vn,state:pt}),Lp())}function Lp(){Gt(),oe("toast").textContent="",Ft="game",nr=!1,So=bp=tc=nc=0,ks={},Xi=[],bs=[],Ho=[],jt={},H0=performance.now(),G0=0,W0=0,Yn={...Xn()},Vo=Xn().life,Sn.setLook(Yn.yaw,Yn.pitch),Ir.begin(Qi,bn[yn]),Eu=pS(Ir.scene),xp.begin(bn[yn],Yn),Sn.grab(),$o("wave")}function Ch(i){return i&&Number.isFinite(i.clock)&&Number.isSafeInteger(i.time)&&Array.isArray(i.players)&&i.players.length<=4&&i.players.some(e=>e.id===Un)&&i.players.every(e=>Rs(e.id)&&pc(e.hero)&&Number.isInteger(e.stage)&&Nt[e.stage]&&[e.x,e.y,e.z,e.yaw,e.pitch,e.hp,e.score,e.speed,e.vx,e.vz,e.vy,e.life,e.deaths].every(Number.isFinite)&&Math.abs(e.x)<255&&Math.abs(e.z)<371&&Math.abs(e.y)<150&&Number.isInteger(e.score)&&e.score>=0&&e.score<=12&&(!e.by||Rs(e.by)))&&Array.isArray(i.clouds)&&i.clouds.length<=16&&Array.isArray(i.orbs)&&i.orbs.length<=8&&Array.isArray(i.cards)&&i.cards.length<=4&&i.cards.every(e=>e&&Rs(e.owner)&&Number.isSafeInteger(e.id)&&[e.x,e.y,e.z,e.dx,e.dy,e.dz,e.release,e.distance].every(Number.isFinite)&&e.distance>=0&&e.distance<=30&&Math.hypot(e.dx,e.dy,e.dz)<1.01)}function e2(i){const e=t=>Array.isArray(t)&&t.length===3&&t.every(n=>Number.isFinite(n)&&Math.abs(n)<700);return i&&Number.isSafeInteger(i.n)&&Rs(i.id)&&(i.type==="power"||i.type==="quip"&&(i.line==="up"||i.line==="down")||i.type==="receipt"&&e(i.at)&&(i.target===null||Rs(i.target))&&Number.isFinite(i.damage)&&i.damage>=0&&i.damage<=67||i.type==="lob"||Number.isInteger(i.stage)&&Nt[i.stage]&&(i.type==="point"&&Rs(i.out)||i.type==="cast"&&e(i.at)&&Array.isArray(i.ends)&&i.ends.length<=10&&i.ends.every(e)&&Array.isArray(i.hit)))}function t2(i,e){if(it){if(Pt()){const t=Tt.find(n=>n.id===e);if(!t||(i.k==="pick"&&!Cr()&&pc(i.hero)&&(!t.locked||!i.locked&&t.hero===i.hero)&&(t.hero=i.hero,t.locked=!!i.locked,Ji()),i.round!==vn))return;if(i.k==="ready"&&Ft==="waiting"&&(Cu.add(e),Pu()),i.k==="input"&&Ft==="game"&&i.i&&Number.isSafeInteger(i.seq)){const n=ks[e];if(n&&n.seq>=i.seq)return;const r=Sd(i.i),s=Dp(n?.i,r);n?.fresh&&n.i.fire&&(s.fire=!0),ks[e]={seq:i.seq,when:performance.now(),i:s,fresh:!0}}return}if(i.k==="busy")return Ai("Match in progress. Join again in the lobby.");if(i.k==="lobby"&&Array.isArray(i.people)&&i.people.length<=4&&i.people.some(t=>t.id===Un)&&i.people.every(t=>Number.isInteger(t.id)&&t.id>=0&&t.id<4&&pc(t.hero))&&Tp(i.site)&&Number.isInteger(i.botCount)&&i.botCount>=0&&i.botCount<=4-i.people.length&&Number.isSafeInteger(i.round)){Tt=i.people,yn=i.site,Mn=i.botCount,vn=i.round,Cr()&&Lr(),Dn&&(Dn=!1,Gt()),Dr();return}if(i.k==="prepare"&&!Cr()&&Number.isSafeInteger(i.round)&&i.round>vn){vn=i.round,Ft="waiting",Qn("Match ready","<p>"+bn[yn].name+" · "+Mt[Ri().hero].name+"</p>",[["Enter arena",()=>{it.send({k:"ready",round:vn}),oe("choices").firstChild.disabled=!0,oe("choices").firstChild.textContent="Ready"}],["Leave",()=>Ai()]]);return}if(i.round===vn){if(i.k==="start"&&Ft==="waiting"&&Ch(i.state)){Qi=_d(Ir.world,bn[yn]),pt=i.state,Lp();return}if(i.k==="state"&&Ft==="game"&&Ch(i.state)&&i.state.time>=pt.time){pt=i.state;const t=Xn();t.life!==Vo&&(Vo=t.life,Sn.setLook(t.yaw,t.pitch),Xi=[]),nc=Number.isSafeInteger(i.ack)?i.ack:nc,Xi=Xi.filter(r=>r.seq>nc),Yn={...t};for(const r of Xi)t.hp>0&&pt.clock>=0&&_u(Yn,r.input,Qi,_s);if(Array.isArray(i.events))for(const r of i.events.slice(-80))e2(r)&&r.n>W0&&(bs.push(r),W0=r.n);pt.winner>=0&&Up()}}}}function n2(){if(it){for(const i of it.keys())Tt.some(e=>e.id===i)&&it.send({k:"state",state:pt,events:Ho,round:vn,ack:ks[i]?.seq||0},i);Ho=[]}}function i2(i,e){if(Ft!=="game"||nr&&Jn()===1)return;const t=Sd(Sn.sample(e));if(jt=Dp(jt,t),t.fire&&(jt.tap=!0),So+=e,Pt()&&Xn(),!Pt()&&So>=_s&&(i-G0>=1e3/40||Ru.some(s=>jt[s])||t.fire!==Eh||jt.tap&&!t.fire)){tc++,G0=i;const s={...jt,fire:t.fire||jt.tap};delete s.tap,it.send({k:"input",round:vn,i:s,seq:tc}),jt.tap=!1,Eh=t.fire}let n=0;for(;So>=_s&&n++<15;){So-=_s;const s={...jt,fire:t.fire||jt.tap};if(Pt()){const o={0:s};for(const[l,c]of Object.entries(ks))i-c.when<430&&(o[l]=c.i),c.fresh=!1;zo.tick(o,_s);for(const l of Object.values(ks))Th(l.i);const a=pt.events.splice(0);if(bs.push(...a),Ho.push(...a),Xn().life!==Vo&&(Vo=Xn().life,Sn.setLook(Xn().yaw,Xn().pitch),jt.yaw=Xn().yaw,jt.pitch=Xn().pitch),(++bp%3===0||pt.winner>=0||a.some(l=>l.type==="point"))&&n2(),pt.winner>=0){Up();return}}else Yn.hp&&pt.clock>=0&&(_u(Yn,s,Qi,_s),Xi.push({seq:tc,input:s}),Xi.length>16&&Xi.shift());Th(jt),jt.tap=!1}const r=Pt()?Xn():{...Yn,yaw:t.yaw,pitch:t.pitch};it||(Ho=[]),r&&(Eu.frame(pt,r,e),Ir.frame(pt,r,e,Sn.zoom,bs),xp.frame(pt,r,Qi,e,bs,$o),bs=[],oe("scores")&&(oe("scores").innerHTML=Tc(pt,Un)))}function Up(){if(Ft!=="game")return;Xo(),Ft="end",nr=!1,Sn.reset(),Iu(!1);const i=pt.winner===Un;$o(i?"win":"lost");const e=pt.players.find(t=>t.id===pt.winner);Qn(i?"Victory":ui[pt.winner]+" wins","<p>"+(e?.score===Nt.length?"Eclipse cleared.":"Last runner in the room.")+" "+bn[yn].name+"</p>"+Tc(pt,Un)+(Pt()?"":"<small>Waiting for the host to return to the lobby.</small>"),Pt()?[["Back to lobby",Lr]]:[["Leave room",()=>Ai()]])}function Iu(i){if(oe("scores")?.remove(),i&&Ep()){const e=document.createElement("section");e.id="scores",e.innerHTML=Tc(pt,Un),oe("hud").appendChild(e)}}function Ah(){Gt(),nr=!1,Sn.grab()}function X0(){if(Ft!=="game")return;nr=!0;const i=()=>it?Ai():Lr();Qn(Jn()===1?"Paused":"Match menu",Tc(pt,Un)+(Jn()>1?"<small>The match continues while this menu is open.</small>":""),[["Resume",Ah],["Controls",()=>wp(X0)],["Ladder",()=>vp(X0)],[it?"Leave room":"Lobby",i]],Ah)}function Np(i){requestAnimationFrame(Np);const e=Math.max(0,Math.min(.25,(i-H0)/1e3));H0=i,Ft==="game"&&i2(i,e)}uS(oe("screen")).then(i=>{Ir=i,dc=!1,Dr(),requestAnimationFrame(Np)}).catch(i=>{console.error(i),Tu=!0,dc=!1,Dr(),Pr("Unable to load map. Check WebGL and retry.")});
