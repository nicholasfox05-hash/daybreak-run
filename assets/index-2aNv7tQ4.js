function Z0(i,e){for(var t=0;t<e.length;t++){const n=e[t];if(typeof n!="string"&&!Array.isArray(n)){for(const r in n)if(r!=="default"&&!(r in i)){const s=Object.getOwnPropertyDescriptor(n,r);s&&Object.defineProperty(i,r,s.get?s:{enumerable:!0,get:()=>n[r]})}}}return Object.freeze(Object.defineProperty(i,Symbol.toStringTag,{value:"Module"}))}(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const su="180",Q0=0,Ju=1,ep=2,ou=1,tp=2,pi=3,zi=0,Yt=1,gn=2,Ni=0,ss=1,Ea=2,Ku=3,Zu=4,np=5,or=100,ip=101,rp=102,sp=103,op=104,ap=200,cp=201,lp=202,up=203,Xc=204,$c=205,fp=206,hp=207,dp=208,pp=209,mp=210,gp=211,_p=212,vp=213,xp=214,jc=0,Yc=1,qc=2,ls=3,Jc=4,Kc=5,Zc=6,Qc=7,au=0,yp=1,Mp=2,Fi=0,Sp=1,bp=2,Ep=3,Tp=4,Cp=5,Ap=6,wp=7,Qu="attached",Rp="detached",Fh=300,us=301,fs=302,el=303,tl=304,Fa=306,nl=1e3,cr=1001,il=1002,vn=1003,Pp=1004,Co=1005,Gn=1006,$a=1007,lr=1008,ii=1009,Oh=1010,kh=1011,eo=1012,cu=1013,hr=1014,Wn=1015,vo=1016,lu=1017,uu=1018,to=1020,Bh=35902,zh=35899,Vh=1021,Hh=1022,Pn=1023,no=1026,io=1027,fu=1028,hu=1029,Gh=1030,du=1031,pu=1033,oa=33776,aa=33777,ca=33778,la=33779,rl=35840,sl=35841,ol=35842,al=35843,cl=36196,ll=37492,ul=37496,fl=37808,hl=37809,dl=37810,pl=37811,ml=37812,gl=37813,_l=37814,vl=37815,xl=37816,yl=37817,Ml=37818,Sl=37819,bl=37820,El=37821,Tl=36492,Cl=36494,Al=36495,wl=36283,Rl=36284,Pl=36285,Il=36286,Ip=3200,Dp=3201,mu=0,Lp=1,Di="",tn="srgb",hs="srgb-linear",Ta="linear",lt="srgb",Tr=7680,ef=519,Up=512,Np=513,Fp=514,Wh=515,Op=516,kp=517,Bp=518,zp=519,Dl=35044,es=35048,tf="300 es",ni=2e3,Ca=2001;class vs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Nt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let nf=1234567;const Js=Math.PI/180,ro=180/Math.PI;function jn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nt[i&255]+Nt[i>>8&255]+Nt[i>>16&255]+Nt[i>>24&255]+"-"+Nt[e&255]+Nt[e>>8&255]+"-"+Nt[e>>16&15|64]+Nt[e>>24&255]+"-"+Nt[t&63|128]+Nt[t>>8&255]+"-"+Nt[t>>16&255]+Nt[t>>24&255]+Nt[n&255]+Nt[n>>8&255]+Nt[n>>16&255]+Nt[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function gu(i,e){return(i%e+e)%e}function Vp(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Hp(i,e,t){return i!==e?(t-i)/(e-i):0}function Ks(i,e,t){return(1-t)*i+t*e}function Gp(i,e,t,n){return Ks(i,e,1-Math.exp(-t*n))}function Wp(i,e=1){return e-Math.abs(gu(i,e*2)-e)}function Xp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function $p(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function jp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Yp(i,e){return i+Math.random()*(e-i)}function qp(i){return i*(.5-Math.random())}function Jp(i){i!==void 0&&(nf=i);let e=nf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Kp(i){return i*Js}function Zp(i){return i*ro}function Qp(i){return(i&i-1)===0&&i!==0}function em(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function tm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function nm(i,e,t,n,r){const s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+n)/2),u=o((e+n)/2),f=s((e-n)/2),d=o((e-n)/2),h=s((n-e)/2),m=o((n-e)/2);switch(r){case"XYX":i.set(a*u,c*f,c*d,a*l);break;case"YZY":i.set(c*d,a*u,c*f,a*l);break;case"ZXZ":i.set(c*f,c*d,a*u,a*l);break;case"XZX":i.set(a*u,c*m,c*h,a*l);break;case"YXY":i.set(c*h,a*u,c*m,a*l);break;case"ZYZ":i.set(c*m,c*h,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Hn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ot(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const _u={DEG2RAD:Js,RAD2DEG:ro,generateUUID:jn,clamp:Ze,euclideanModulo:gu,mapLinear:Vp,inverseLerp:Hp,lerp:Ks,damp:Gp,pingpong:Wp,smoothstep:Xp,smootherstep:$p,randInt:jp,randFloat:Yp,randFloatSpread:qp,seededRandom:Jp,degToRad:Kp,radToDeg:Zp,isPowerOfTwo:Qp,ceilPowerOfTwo:em,floorPowerOfTwo:tm,setQuaternionFromProperEuler:nm,normalize:ot,denormalize:Hn};class ge{constructor(e=0,t=0){ge.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Vt{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],u=n[r+2],f=n[r+3];const d=s[o+0],h=s[o+1],m=s[o+2],v=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=h,e[t+2]=m,e[t+3]=v;return}if(f!==v||c!==d||l!==h||u!==m){let g=1-a;const p=c*d+l*h+u*m+f*v,E=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const _=Math.sqrt(M),T=Math.atan2(_,p*E);g=Math.sin(g*T)/_,a=Math.sin(a*T)/_}const b=a*E;if(c=c*g+d*b,l=l*g+h*b,u=u*g+m*b,f=f*g+v*b,g===1-a){const _=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=_,l*=_,u*=_,f*=_}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,o){const a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],f=s[o],d=s[o+1],h=s[o+2],m=s[o+3];return e[t]=a*m+u*f+c*h-l*d,e[t+1]=c*m+u*d+l*f-a*h,e[t+2]=l*m+u*h+a*d-c*f,e[t+3]=u*m-a*f-c*d-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),f=a(s/2),d=c(n/2),h=c(r/2),m=c(s/2);switch(o){case"XYZ":this._x=d*u*f+l*h*m,this._y=l*h*f-d*u*m,this._z=l*u*m+d*h*f,this._w=l*u*f-d*h*m;break;case"YXZ":this._x=d*u*f+l*h*m,this._y=l*h*f-d*u*m,this._z=l*u*m-d*h*f,this._w=l*u*f+d*h*m;break;case"ZXY":this._x=d*u*f-l*h*m,this._y=l*h*f+d*u*m,this._z=l*u*m+d*h*f,this._w=l*u*f-d*h*m;break;case"ZYX":this._x=d*u*f-l*h*m,this._y=l*h*f+d*u*m,this._z=l*u*m-d*h*f,this._w=l*u*f+d*h*m;break;case"YZX":this._x=d*u*f+l*h*m,this._y=l*h*f+d*u*m,this._z=l*u*m-d*h*f,this._w=l*u*f-d*h*m;break;case"XZY":this._x=d*u*f-l*h*m,this._y=l*h*f-d*u*m,this._z=l*u*m+d*h*f,this._w=l*u*f+d*h*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],f=t[10],d=n+a+f;if(d>0){const h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-c)*h,this._y=(s-l)*h,this._z=(o-r)*h}else if(n>a&&n>f){const h=2*Math.sqrt(1+n-a-f);this._w=(u-c)/h,this._x=.25*h,this._y=(r+o)/h,this._z=(s+l)/h}else if(a>f){const h=2*Math.sqrt(1+a-n-f);this._w=(s-l)/h,this._x=(r+o)/h,this._y=.25*h,this._z=(c+u)/h}else{const h=2*Math.sqrt(1+f-n-a);this._w=(o-r)/h,this._x=(s+l)/h,this._y=(c+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-r*a,this._w=o*u-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const h=1-t;return this._w=h*o+t*this._w,this._x=h*n+t*this._x,this._y=h*r+t*this._y,this._z=h*s+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(e=0,t=0,n=0){z.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),u=2*(a*t-s*r),f=2*(s*n-o*t);return this.x=t+c*l+o*f-a*u,this.y=n+c*u+a*l-s*f,this.z=r+c*f+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ja.copy(this).projectOnVector(e),this.sub(ja)}reflect(e){return this.sub(ja.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ja=new z,rf=new Vt;class Je{constructor(e,t,n,r,s,o,a,c,l){Je.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],d=n[2],h=n[5],m=n[8],v=r[0],g=r[3],p=r[6],E=r[1],M=r[4],b=r[7],_=r[2],T=r[5],C=r[8];return s[0]=o*v+a*E+c*_,s[3]=o*g+a*M+c*T,s[6]=o*p+a*b+c*C,s[1]=l*v+u*E+f*_,s[4]=l*g+u*M+f*T,s[7]=l*p+u*b+f*C,s[2]=d*v+h*E+m*_,s[5]=d*g+h*M+m*T,s[8]=d*p+h*b+m*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*s*u+n*a*c+r*s*l-r*o*c}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,d=a*c-u*s,h=l*s-o*c,m=t*f+n*d+r*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=f*v,e[1]=(r*l-u*n)*v,e[2]=(a*n-r*o)*v,e[3]=d*v,e[4]=(u*t-r*c)*v,e[5]=(r*s-a*t)*v,e[6]=h*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ya.makeScale(e,t)),this}rotate(e){return this.premultiply(Ya.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ya.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ya=new Je;function Xh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Aa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function im(){const i=Aa("canvas");return i.style.display="block",i}const sf={};function so(i){i in sf||(sf[i]=!0,console.warn(i))}function rm(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const of=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),af=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sm(){const i={enabled:!0,workingColorSpace:hs,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===lt&&(r.r=xi(r.r),r.g=xi(r.g),r.b=xi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===lt&&(r.r=os(r.r),r.g=os(r.g),r.b=os(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Di?Ta:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return so("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return so("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[hs]:{primaries:e,whitePoint:n,transfer:Ta,toXYZ:of,fromXYZ:af,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:e,whitePoint:n,transfer:lt,toXYZ:of,fromXYZ:af,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),i}const nt=sm();function xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function os(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Cr;class om{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Cr===void 0&&(Cr=Aa("canvas")),Cr.width=e.width,Cr.height=e.height;const r=Cr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Cr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Aa("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=xi(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(xi(t[n]/255)*255):t[n]=xi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let am=0;class vu{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=jn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(qa(r[o].image)):s.push(qa(r[o]))}else s=qa(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function qa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?om.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let cm=0;const Ja=new z;class kt extends vs{constructor(e=kt.DEFAULT_IMAGE,t=kt.DEFAULT_MAPPING,n=cr,r=cr,s=Gn,o=lr,a=Pn,c=ii,l=kt.DEFAULT_ANISOTROPY,u=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=jn(),this.name="",this.source=new vu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ja).x}get height(){return this.source.getSize(Ja).y}get depth(){return this.source.getSize(Ja).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case nl:e.x=e.x-Math.floor(e.x);break;case cr:e.x=e.x<0?0:1;break;case il:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case nl:e.y=e.y-Math.floor(e.y);break;case cr:e.y=e.y<0?0:1;break;case il:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=Fh;kt.DEFAULT_ANISOTROPY=1;class mt{constructor(e=0,t=0,n=0,r=1){mt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const c=e.elements,l=c[0],u=c[4],f=c[8],d=c[1],h=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(f-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(l+1)/2,b=(h+1)/2,_=(p+1)/2,T=(u+d)/4,C=(f+v)/4,w=(m+g)/4;return M>b&&M>_?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=T/n,s=C/n):b>_?b<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),n=T/r,s=w/r):_<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(_),n=C/s,r=w/s),this.set(n,r,s,t),this}let E=Math.sqrt((g-m)*(g-m)+(f-v)*(f-v)+(d-u)*(d-u));return Math.abs(E)<.001&&(E=1),this.x=(g-m)/E,this.y=(f-v)/E,this.z=(d-u)/E,this.w=Math.acos((l+h+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class lm extends vs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);const r={width:e,height:t,depth:n.depth},s=new kt(r);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new vu(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class dr extends lm{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class $h extends kt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=vn,this.minFilter=vn,this.wrapR=cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class um extends kt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=vn,this.minFilter=vn,this.wrapR=cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gi{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Dn):Dn.fromBufferAttribute(s,o),Dn.applyMatrix4(e.matrixWorld),this.expandByPoint(Dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ao.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ao.copy(n.boundingBox)),Ao.applyMatrix4(e.matrixWorld),this.union(Ao)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Dn),Dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Es),wo.subVectors(this.max,Es),Ar.subVectors(e.a,Es),wr.subVectors(e.b,Es),Rr.subVectors(e.c,Es),Mi.subVectors(wr,Ar),Si.subVectors(Rr,wr),ji.subVectors(Ar,Rr);let t=[0,-Mi.z,Mi.y,0,-Si.z,Si.y,0,-ji.z,ji.y,Mi.z,0,-Mi.x,Si.z,0,-Si.x,ji.z,0,-ji.x,-Mi.y,Mi.x,0,-Si.y,Si.x,0,-ji.y,ji.x,0];return!Ka(t,Ar,wr,Rr,wo)||(t=[1,0,0,0,1,0,0,0,1],!Ka(t,Ar,wr,Rr,wo))?!1:(Ro.crossVectors(Mi,Si),t=[Ro.x,Ro.y,Ro.z],Ka(t,Ar,wr,Rr,wo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const li=[new z,new z,new z,new z,new z,new z,new z,new z],Dn=new z,Ao=new Gi,Ar=new z,wr=new z,Rr=new z,Mi=new z,Si=new z,ji=new z,Es=new z,wo=new z,Ro=new z,Yi=new z;function Ka(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Yi.fromArray(i,s);const a=r.x*Math.abs(Yi.x)+r.y*Math.abs(Yi.y)+r.z*Math.abs(Yi.z),c=e.dot(Yi),l=t.dot(Yi),u=n.dot(Yi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const fm=new Gi,Ts=new z,Za=new z;class oi{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):fm.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ts.subVectors(e,this.center);const t=Ts.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Ts,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Za.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ts.copy(e.center).add(Za)),this.expandByPoint(Ts.copy(e.center).sub(Za))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ui=new z,Qa=new z,Po=new z,bi=new z,ec=new z,Io=new z,tc=new z;class jh{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ui.copy(this.origin).addScaledVector(this.direction,t),ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Qa.copy(e).add(t).multiplyScalar(.5),Po.copy(t).sub(e).normalize(),bi.copy(this.origin).sub(Qa);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Po),a=bi.dot(this.direction),c=-bi.dot(Po),l=bi.lengthSq(),u=Math.abs(1-o*o);let f,d,h,m;if(u>0)if(f=o*c-a,d=o*a-c,m=s*u,f>=0)if(d>=-m)if(d<=m){const v=1/u;f*=v,d*=v,h=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*c)+l;else d=-s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*c)+l;else d<=-m?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-c),s),h=-f*f+d*(d+2*c)+l):d<=m?(f=0,d=Math.min(Math.max(-s,-c),s),h=d*(d+2*c)+l):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-c),s),h=-f*f+d*(d+2*c)+l);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Qa).addScaledVector(Po,d),h}intersectSphere(e,t){ui.subVectors(e.center,this.origin);const n=ui.dot(this.direction),r=ui.dot(ui)-n*n,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ui)!==null}intersectTriangle(e,t,n,r,s){ec.subVectors(t,e),Io.subVectors(n,e),tc.crossVectors(ec,Io);let o=this.direction.dot(tc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;bi.subVectors(this.origin,e);const c=a*this.direction.dot(Io.crossVectors(bi,Io));if(c<0)return null;const l=a*this.direction.dot(ec.cross(bi));if(l<0||c+l>o)return null;const u=-a*bi.dot(tc);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ye{constructor(e,t,n,r,s,o,a,c,l,u,f,d,h,m,v,g){Ye.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,u,f,d,h,m,v,g)}set(e,t,n,r,s,o,a,c,l,u,f,d,h,m,v,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=f,p[14]=d,p[3]=h,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ye().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/Pr.setFromMatrixColumn(e,0).length(),s=1/Pr.setFromMatrixColumn(e,1).length(),o=1/Pr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const d=o*u,h=o*f,m=a*u,v=a*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=h+m*l,t[5]=d-v*l,t[9]=-a*c,t[2]=v-d*l,t[6]=m+h*l,t[10]=o*c}else if(e.order==="YXZ"){const d=c*u,h=c*f,m=l*u,v=l*f;t[0]=d+v*a,t[4]=m*a-h,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=h*a-m,t[6]=v+d*a,t[10]=o*c}else if(e.order==="ZXY"){const d=c*u,h=c*f,m=l*u,v=l*f;t[0]=d-v*a,t[4]=-o*f,t[8]=m+h*a,t[1]=h+m*a,t[5]=o*u,t[9]=v-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const d=o*u,h=o*f,m=a*u,v=a*f;t[0]=c*u,t[4]=m*l-h,t[8]=d*l+v,t[1]=c*f,t[5]=v*l+d,t[9]=h*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const d=o*c,h=o*l,m=a*c,v=a*l;t[0]=c*u,t[4]=v-d*f,t[8]=m*f+h,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=h*f+m,t[10]=d-v*f}else if(e.order==="XZY"){const d=o*c,h=o*l,m=a*c,v=a*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=d*f+v,t[5]=o*u,t[9]=h*f-m,t[2]=m*f-h,t[6]=a*u,t[10]=v*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hm,e,dm)}lookAt(e,t,n){const r=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),Ei.crossVectors(n,an),Ei.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),Ei.crossVectors(n,an)),Ei.normalize(),Do.crossVectors(an,Ei),r[0]=Ei.x,r[4]=Do.x,r[8]=an.x,r[1]=Ei.y,r[5]=Do.y,r[9]=an.y,r[2]=Ei.z,r[6]=Do.z,r[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],d=n[9],h=n[13],m=n[2],v=n[6],g=n[10],p=n[14],E=n[3],M=n[7],b=n[11],_=n[15],T=r[0],C=r[4],w=r[8],y=r[12],S=r[1],P=r[5],x=r[9],R=r[13],I=r[2],U=r[6],A=r[10],F=r[14],O=r[3],H=r[7],q=r[11],K=r[15];return s[0]=o*T+a*S+c*I+l*O,s[4]=o*C+a*P+c*U+l*H,s[8]=o*w+a*x+c*A+l*q,s[12]=o*y+a*R+c*F+l*K,s[1]=u*T+f*S+d*I+h*O,s[5]=u*C+f*P+d*U+h*H,s[9]=u*w+f*x+d*A+h*q,s[13]=u*y+f*R+d*F+h*K,s[2]=m*T+v*S+g*I+p*O,s[6]=m*C+v*P+g*U+p*H,s[10]=m*w+v*x+g*A+p*q,s[14]=m*y+v*R+g*F+p*K,s[3]=E*T+M*S+b*I+_*O,s[7]=E*C+M*P+b*U+_*H,s[11]=E*w+M*x+b*A+_*q,s[15]=E*y+M*R+b*F+_*K,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],f=e[6],d=e[10],h=e[14],m=e[3],v=e[7],g=e[11],p=e[15];return m*(+s*c*f-r*l*f-s*a*d+n*l*d+r*a*h-n*c*h)+v*(+t*c*h-t*l*d+s*o*d-r*o*h+r*l*u-s*c*u)+g*(+t*l*f-t*a*h-s*o*f+n*o*h+s*a*u-n*l*u)+p*(-r*a*u-t*c*f+t*a*d+r*o*f-n*o*d+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],d=e[10],h=e[11],m=e[12],v=e[13],g=e[14],p=e[15],E=f*g*l-v*d*l+v*c*h-a*g*h-f*c*p+a*d*p,M=m*d*l-u*g*l-m*c*h+o*g*h+u*c*p-o*d*p,b=u*v*l-m*f*l+m*a*h-o*v*h-u*a*p+o*f*p,_=m*f*c-u*v*c-m*a*d+o*v*d+u*a*g-o*f*g,T=t*E+n*M+r*b+s*_;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return e[0]=E*C,e[1]=(v*d*s-f*g*s-v*r*h+n*g*h+f*r*p-n*d*p)*C,e[2]=(a*g*s-v*c*s+v*r*l-n*g*l-a*r*p+n*c*p)*C,e[3]=(f*c*s-a*d*s-f*r*l+n*d*l+a*r*h-n*c*h)*C,e[4]=M*C,e[5]=(u*g*s-m*d*s+m*r*h-t*g*h-u*r*p+t*d*p)*C,e[6]=(m*c*s-o*g*s-m*r*l+t*g*l+o*r*p-t*c*p)*C,e[7]=(o*d*s-u*c*s+u*r*l-t*d*l-o*r*h+t*c*h)*C,e[8]=b*C,e[9]=(m*f*s-u*v*s-m*n*h+t*v*h+u*n*p-t*f*p)*C,e[10]=(o*v*s-m*a*s+m*n*l-t*v*l-o*n*p+t*a*p)*C,e[11]=(u*a*s-o*f*s-u*n*l+t*f*l+o*n*h-t*a*h)*C,e[12]=_*C,e[13]=(u*v*r-m*f*r+m*n*d-t*v*d-u*n*g+t*f*g)*C,e[14]=(m*a*r-o*v*r-m*n*c+t*v*c+o*n*g-t*a*g)*C,e[15]=(o*f*r-u*a*r+u*n*c-t*f*c-o*n*d+t*a*d)*C,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,f=a+a,d=s*l,h=s*u,m=s*f,v=o*u,g=o*f,p=a*f,E=c*l,M=c*u,b=c*f,_=n.x,T=n.y,C=n.z;return r[0]=(1-(v+p))*_,r[1]=(h+b)*_,r[2]=(m-M)*_,r[3]=0,r[4]=(h-b)*T,r[5]=(1-(d+p))*T,r[6]=(g+E)*T,r[7]=0,r[8]=(m+M)*C,r[9]=(g-E)*C,r[10]=(1-(d+v))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=Pr.set(r[0],r[1],r[2]).length();const o=Pr.set(r[4],r[5],r[6]).length(),a=Pr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ln.copy(this);const l=1/s,u=1/o,f=1/a;return Ln.elements[0]*=l,Ln.elements[1]*=l,Ln.elements[2]*=l,Ln.elements[4]*=u,Ln.elements[5]*=u,Ln.elements[6]*=u,Ln.elements[8]*=f,Ln.elements[9]*=f,Ln.elements[10]*=f,t.setFromRotationMatrix(Ln),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=ni,c=!1){const l=this.elements,u=2*s/(t-e),f=2*s/(n-r),d=(t+e)/(t-e),h=(n+r)/(n-r);let m,v;if(c)m=s/(o-s),v=o*s/(o-s);else if(a===ni)m=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===Ca)m=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=ni,c=!1){const l=this.elements,u=2/(t-e),f=2/(n-r),d=-(t+e)/(t-e),h=-(n+r)/(n-r);let m,v;if(c)m=1/(o-s),v=o/(o-s);else if(a===ni)m=-2/(o-s),v=-(o+s)/(o-s);else if(a===Ca)m=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Pr=new z,Ln=new Ye,hm=new z(0,0,0),dm=new z(1,1,1),Ei=new z,Do=new z,an=new z,cf=new Ye,lf=new Vt;class qt{constructor(e=0,t=0,n=0,r=qt.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],f=r[2],d=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ze(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lf.setFromEuler(this),this.setFromQuaternion(lf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qt.DEFAULT_ORDER="XYZ";class Yh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let pm=0;const uf=new z,Ir=new Vt,fi=new Ye,Lo=new z,Cs=new z,mm=new z,gm=new Vt,ff=new z(1,0,0),hf=new z(0,1,0),df=new z(0,0,1),pf={type:"added"},_m={type:"removed"},Dr={type:"childadded",child:null},nc={type:"childremoved",child:null};class bt extends vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=bt.DEFAULT_UP.clone();const e=new z,t=new qt,n=new Vt,r=new z(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ye},normalMatrix:{value:new Je}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ir.setFromAxisAngle(e,t),this.quaternion.multiply(Ir),this}rotateOnWorldAxis(e,t){return Ir.setFromAxisAngle(e,t),this.quaternion.premultiply(Ir),this}rotateX(e){return this.rotateOnAxis(ff,e)}rotateY(e){return this.rotateOnAxis(hf,e)}rotateZ(e){return this.rotateOnAxis(df,e)}translateOnAxis(e,t){return uf.copy(e).applyQuaternion(this.quaternion),this.position.add(uf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ff,e)}translateY(e){return this.translateOnAxis(hf,e)}translateZ(e){return this.translateOnAxis(df,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Lo.copy(e):Lo.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(Cs,Lo,this.up):fi.lookAt(Lo,Cs,this.up),this.quaternion.setFromRotationMatrix(fi),r&&(fi.extractRotation(r.matrixWorld),Ir.setFromRotationMatrix(fi),this.quaternion.premultiply(Ir.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pf),Dr.child=e,this.dispatchEvent(Dr),Dr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_m),nc.child=e,this.dispatchEvent(nc),nc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pf),Dr.child=e,this.dispatchEvent(Dr),Dr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,e,mm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,gm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const f=c[l];s(e.shapes,f)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),d=o(e.skeletons),h=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),m.length>0&&(n.nodes=m)}return n.object=r,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}bt.DEFAULT_UP=new z(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Un=new z,hi=new z,ic=new z,di=new z,Lr=new z,Ur=new z,mf=new z,rc=new z,sc=new z,oc=new z,ac=new mt,cc=new mt,lc=new mt;class wn{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Un.subVectors(e,t),r.cross(Un);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Un.subVectors(r,t),hi.subVectors(n,t),ic.subVectors(e,t);const o=Un.dot(Un),a=Un.dot(hi),c=Un.dot(ic),l=hi.dot(hi),u=hi.dot(ic),f=o*l-a*a;if(f===0)return s.set(0,0,0),null;const d=1/f,h=(l*c-a*u)*d,m=(o*u-a*c)*d;return s.set(1-h-m,m,h)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,di.x),c.addScaledVector(o,di.y),c.addScaledVector(a,di.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return ac.setScalar(0),cc.setScalar(0),lc.setScalar(0),ac.fromBufferAttribute(e,t),cc.fromBufferAttribute(e,n),lc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(ac,s.x),o.addScaledVector(cc,s.y),o.addScaledVector(lc,s.z),o}static isFrontFacing(e,t,n,r){return Un.subVectors(n,t),hi.subVectors(e,t),Un.cross(hi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Un.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Un.cross(hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return wn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return wn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return wn.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return wn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return wn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let o,a;Lr.subVectors(r,n),Ur.subVectors(s,n),rc.subVectors(e,n);const c=Lr.dot(rc),l=Ur.dot(rc);if(c<=0&&l<=0)return t.copy(n);sc.subVectors(e,r);const u=Lr.dot(sc),f=Ur.dot(sc);if(u>=0&&f<=u)return t.copy(r);const d=c*f-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Lr,o);oc.subVectors(e,s);const h=Lr.dot(oc),m=Ur.dot(oc);if(m>=0&&h<=m)return t.copy(s);const v=h*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Ur,a);const g=u*m-h*f;if(g<=0&&f-u>=0&&h-m>=0)return mf.subVectors(s,r),a=(f-u)/(f-u+(h-m)),t.copy(r).addScaledVector(mf,a);const p=1/(g+v+d);return o=v*p,a=d*p,t.copy(n).addScaledVector(Lr,o).addScaledVector(Ur,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const qh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},Uo={h:0,s:0,l:0};function uc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Fe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=nt.workingColorSpace){if(e=gu(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=uc(o,s,e+1/3),this.g=uc(o,s,e),this.b=uc(o,s,e-1/3)}return nt.colorSpaceToWorking(this,r),this}setStyle(e,t=tn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tn){const n=qh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xi(e.r),this.g=xi(e.g),this.b=xi(e.b),this}copyLinearToSRGB(e){return this.r=os(e.r),this.g=os(e.g),this.b=os(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return nt.workingToColorSpace(Ft.copy(this),e),Math.round(Ze(Ft.r*255,0,255))*65536+Math.round(Ze(Ft.g*255,0,255))*256+Math.round(Ze(Ft.b*255,0,255))}getHexString(e=tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(Ft.copy(this),t);const n=Ft.r,r=Ft.g,s=Ft.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-n)/f+2;break;case s:c=(n-r)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(Ft.copy(this),t),e.r=Ft.r,e.g=Ft.g,e.b=Ft.b,e}getStyle(e=tn){nt.workingToColorSpace(Ft.copy(this),e);const t=Ft.r,n=Ft.g,r=Ft.b;return e!==tn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Ti),this.setHSL(Ti.h+e,Ti.s+t,Ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ti),e.getHSL(Uo);const n=Ks(Ti.h,Uo.h,t),r=Ks(Ti.s,Uo.s,t),s=Ks(Ti.l,Uo.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ft=new Fe;Fe.NAMES=qh;let vm=0;class xr extends vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=jn(),this.name="",this.type="Material",this.blending=ss,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xc,this.blendDst=$c,this.blendEquation=or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ef,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tr,this.stencilZFail=Tr,this.stencilZPass=Tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ss&&(n.blending=this.blending),this.side!==zi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xc&&(n.blendSrc=this.blendSrc),this.blendDst!==$c&&(n.blendDst=this.blendDst),this.blendEquation!==or&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ls&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ef&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Tr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Tr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Tr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class xs extends xr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qt,this.combine=au,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Et=new z,No=new ge;let xm=0;class rn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Dl,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)No.fromBufferAttribute(this,t),No.applyMatrix3(e),this.setXY(t,No.x,No.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Hn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ot(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Hn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Hn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Hn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Hn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),r=ot(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),r=ot(r,this.array),s=ot(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Dl&&(e.usage=this.usage),e}}class xo extends rn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Jh extends rn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Oe extends rn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let ym=0;const Tn=new Ye,fc=new bt,Nr=new z,cn=new Gi,As=new Gi,Pt=new z;class at extends vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xh(e)?Jh:xo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,t,n){return Tn.makeTranslation(e,t,n),this.applyMatrix4(Tn),this}scale(e,t,n){return Tn.makeScale(e,t,n),this.applyMatrix4(Tn),this}lookAt(e){return fc.lookAt(e),fc.updateMatrix(),this.applyMatrix4(fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nr).negate(),this.translate(Nr.x,Nr.y,Nr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Oe(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];cn.setFromBufferAttribute(s),this.morphTargetsRelative?(Pt.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Pt),Pt.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Pt)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const n=this.boundingSphere.center;if(cn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];As.setFromBufferAttribute(a),this.morphTargetsRelative?(Pt.addVectors(cn.min,As.min),cn.expandByPoint(Pt),Pt.addVectors(cn.max,As.max),cn.expandByPoint(Pt)):(cn.expandByPoint(As.min),cn.expandByPoint(As.max))}cn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Pt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Pt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Pt.fromBufferAttribute(a,l),c&&(Nr.fromBufferAttribute(e,l),Pt.add(Nr)),r=Math.max(r,n.distanceToSquared(Pt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let w=0;w<n.count;w++)a[w]=new z,c[w]=new z;const l=new z,u=new z,f=new z,d=new ge,h=new ge,m=new ge,v=new z,g=new z;function p(w,y,S){l.fromBufferAttribute(n,w),u.fromBufferAttribute(n,y),f.fromBufferAttribute(n,S),d.fromBufferAttribute(s,w),h.fromBufferAttribute(s,y),m.fromBufferAttribute(s,S),u.sub(l),f.sub(l),h.sub(d),m.sub(d);const P=1/(h.x*m.y-m.x*h.y);isFinite(P)&&(v.copy(u).multiplyScalar(m.y).addScaledVector(f,-h.y).multiplyScalar(P),g.copy(f).multiplyScalar(h.x).addScaledVector(u,-m.x).multiplyScalar(P),a[w].add(v),a[y].add(v),a[S].add(v),c[w].add(g),c[y].add(g),c[S].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let w=0,y=E.length;w<y;++w){const S=E[w],P=S.start,x=S.count;for(let R=P,I=P+x;R<I;R+=3)p(e.getX(R+0),e.getX(R+1),e.getX(R+2))}const M=new z,b=new z,_=new z,T=new z;function C(w){_.fromBufferAttribute(r,w),T.copy(_);const y=a[w];M.copy(y),M.sub(_.multiplyScalar(_.dot(y))).normalize(),b.crossVectors(T,y);const P=b.dot(c[w])<0?-1:1;o.setXYZW(w,M.x,M.y,M.z,P)}for(let w=0,y=E.length;w<y;++w){const S=E[w],P=S.start,x=S.count;for(let R=P,I=P+x;R<I;R+=3)C(e.getX(R+0)),C(e.getX(R+1)),C(e.getX(R+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new rn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);const r=new z,s=new z,o=new z,a=new z,c=new z,l=new z,u=new z,f=new z;if(e)for(let d=0,h=e.count;d<h;d+=3){const m=e.getX(d+0),v=e.getX(d+1),g=e.getX(d+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,h=t.count;d<h;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pt.fromBufferAttribute(e,t),Pt.normalize(),e.setXYZ(t,Pt.x,Pt.y,Pt.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,f=a.normalized,d=new l.constructor(c.length*u);let h=0,m=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?h=c[v]*a.data.stride+a.offset:h=c[v]*u;for(let p=0;p<u;p++)d[m++]=l[h++]}return new rn(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new at,n=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=e(c,n);t.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let u=0,f=l.length;u<f;u++){const d=l[u],h=e(d,n);c.push(h)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let f=0,d=l.length;f<d;f++){const h=l[f];u.push(h.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(t))}const s=e.morphAttributes;for(const l in s){const u=[],f=s[l];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const gf=new Ye,qi=new jh,Fo=new oi,_f=new z,Oo=new z,ko=new z,Bo=new z,hc=new z,zo=new z,vf=new z,Vo=new z;class gt extends bt{constructor(e=new at,t=new xs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){zo.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=a[c],f=s[c];u!==0&&(hc.fromBufferAttribute(f,e),o?zo.addScaledVector(hc,u):zo.addScaledVector(hc.sub(t),u))}t.add(zo)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(s),qi.copy(e.ray).recast(e.near),!(Fo.containsPoint(qi.origin)===!1&&(qi.intersectSphere(Fo,_f)===null||qi.origin.distanceToSquared(_f)>(e.far-e.near)**2))&&(gf.copy(s).invert(),qi.copy(e.ray).applyMatrix4(gf),!(n.boundingBox!==null&&qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,qi)))}_computeIntersections(e,t,n){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=d.length;m<v;m++){const g=d[m],p=o[g.materialIndex],E=Math.max(g.start,h.start),M=Math.min(a.count,Math.min(g.start+g.count,h.start+h.count));for(let b=E,_=M;b<_;b+=3){const T=a.getX(b),C=a.getX(b+1),w=a.getX(b+2);r=Ho(this,p,e,n,l,u,f,T,C,w),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,h.start),v=Math.min(a.count,h.start+h.count);for(let g=m,p=v;g<p;g+=3){const E=a.getX(g),M=a.getX(g+1),b=a.getX(g+2);r=Ho(this,o,e,n,l,u,f,E,M,b),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=d.length;m<v;m++){const g=d[m],p=o[g.materialIndex],E=Math.max(g.start,h.start),M=Math.min(c.count,Math.min(g.start+g.count,h.start+h.count));for(let b=E,_=M;b<_;b+=3){const T=b,C=b+1,w=b+2;r=Ho(this,p,e,n,l,u,f,T,C,w),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,h.start),v=Math.min(c.count,h.start+h.count);for(let g=m,p=v;g<p;g+=3){const E=g,M=g+1,b=g+2;r=Ho(this,o,e,n,l,u,f,E,M,b),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function Mm(i,e,t,n,r,s,o,a){let c;if(e.side===Yt?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===zi,a),c===null)return null;Vo.copy(a),Vo.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Vo);return l<t.near||l>t.far?null:{distance:l,point:Vo.clone(),object:i}}function Ho(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,Oo),i.getVertexPosition(c,ko),i.getVertexPosition(l,Bo);const u=Mm(i,e,t,n,Oo,ko,Bo,vf);if(u){const f=new z;wn.getBarycoord(vf,Oo,ko,Bo,f),r&&(u.uv=wn.getInterpolatedAttribute(r,a,c,l,f,new ge)),s&&(u.uv1=wn.getInterpolatedAttribute(s,a,c,l,f,new ge)),o&&(u.normal=wn.getInterpolatedAttribute(o,a,c,l,f,new z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new z,materialIndex:0};wn.getNormal(Oo,ko,Bo,d.normal),u.face=d,u.barycoord=f}return u}class yr extends at{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],u=[],f=[];let d=0,h=0;m("z","y","x",-1,-1,n,t,e,o,s,0),m("z","y","x",1,-1,n,t,-e,o,s,1),m("x","z","y",1,1,e,n,t,r,o,2),m("x","z","y",1,-1,e,n,-t,r,o,3),m("x","y","z",1,-1,e,t,n,r,s,4),m("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Oe(l,3)),this.setAttribute("normal",new Oe(u,3)),this.setAttribute("uv",new Oe(f,2));function m(v,g,p,E,M,b,_,T,C,w,y){const S=b/C,P=_/w,x=b/2,R=_/2,I=T/2,U=C+1,A=w+1;let F=0,O=0;const H=new z;for(let q=0;q<A;q++){const K=q*P-R;for(let j=0;j<U;j++){const G=j*S-x;H[v]=G*E,H[g]=K*M,H[p]=I,l.push(H.x,H.y,H.z),H[v]=0,H[g]=0,H[p]=T>0?1:-1,u.push(H.x,H.y,H.z),f.push(j/C),f.push(1-q/w),F+=1}}for(let q=0;q<w;q++)for(let K=0;K<C;K++){const j=d+K+U*q,G=d+K+U*(q+1),J=d+(K+1)+U*(q+1),ue=d+(K+1)+U*q;c.push(j,G,ue),c.push(G,J,ue),O+=6}a.addGroup(h,O,y),h+=O,d+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ds(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function jt(i){const e={};for(let t=0;t<i.length;t++){const n=ds(i[t]);for(const r in n)e[r]=n[r]}return e}function Sm(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Kh(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}const bm={clone:ds,merge:jt};var Em=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Bt extends xr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Em,this.fragmentShader=Tm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ds(e.uniforms),this.uniformsGroups=Sm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Zh extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ci=new z,xf=new ge,yf=new ge;class pn extends Zh{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ro*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Js*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ro*2*Math.atan(Math.tan(Js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z)}getViewSize(e,t){return this.getViewBounds(e,xf,yf),t.subVectors(yf,xf)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Js*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Fr=-90,Or=1;class Cm extends bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new pn(Fr,Or,e,t);r.layers=this.layers,this.add(r);const s=new pn(Fr,Or,e,t);s.layers=this.layers,this.add(s);const o=new pn(Fr,Or,e,t);o.layers=this.layers,this.add(o);const a=new pn(Fr,Or,e,t);a.layers=this.layers,this.add(a);const c=new pn(Fr,Or,e,t);c.layers=this.layers,this.add(c);const l=new pn(Fr,Or,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,c]=t;for(const l of t)this.remove(l);if(e===ni)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ca)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(f,d,h),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Qh extends kt{constructor(e=[],t=us,n,r,s,o,a,c,l,u){super(e,t,n,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Am extends dr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Qh(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new yr(5,5,5),s=new Bt({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yt,blending:Ni});s.uniforms.tEquirect.value=t;const o=new gt(r,s),a=t.minFilter;return t.minFilter===lr&&(t.minFilter=Gn),new Cm(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}}class _n extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const wm={type:"move"};class dc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,n),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,m=.005;l.inputState.pinching&&d>h+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=h-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(wm)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new _n;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class xu{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Fe(e),this.density=t}clone(){return new xu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Mf extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qt,this.environmentIntensity=1,this.environmentRotation=new qt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class ed{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Dl,this.updateRanges=[],this.version=0,this.uuid=jn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Wt=new z;class oo{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Hn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ot(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Hn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Hn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Hn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Hn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),r=ot(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),r=ot(r,this.array),s=ot(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new rn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new oo(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class td extends xr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let kr;const ws=new z,Br=new z,zr=new z,Vr=new ge,Rs=new ge,nd=new Ye,Go=new z,Ps=new z,Wo=new z,Sf=new ge,pc=new ge,bf=new ge;class Rm extends bt{constructor(e=new td){if(super(),this.isSprite=!0,this.type="Sprite",kr===void 0){kr=new at;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ed(t,5);kr.setIndex([0,1,2,0,2,3]),kr.setAttribute("position",new oo(n,3,0,!1)),kr.setAttribute("uv",new oo(n,2,3,!1))}this.geometry=kr,this.material=e,this.center=new ge(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Br.setFromMatrixScale(this.matrixWorld),nd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),zr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Br.multiplyScalar(-zr.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const o=this.center;Xo(Go.set(-.5,-.5,0),zr,o,Br,r,s),Xo(Ps.set(.5,-.5,0),zr,o,Br,r,s),Xo(Wo.set(.5,.5,0),zr,o,Br,r,s),Sf.set(0,0),pc.set(1,0),bf.set(1,1);let a=e.ray.intersectTriangle(Go,Ps,Wo,!1,ws);if(a===null&&(Xo(Ps.set(-.5,.5,0),zr,o,Br,r,s),pc.set(0,1),a=e.ray.intersectTriangle(Go,Wo,Ps,!1,ws),a===null))return;const c=e.ray.origin.distanceTo(ws);c<e.near||c>e.far||t.push({distance:c,point:ws.clone(),uv:wn.getInterpolation(ws,Go,Ps,Wo,Sf,pc,bf,new ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Xo(i,e,t,n,r,s){Vr.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(Rs.x=s*Vr.x-r*Vr.y,Rs.y=r*Vr.x+s*Vr.y):Rs.copy(Vr),i.copy(e),i.x+=Rs.x,i.y+=Rs.y,i.applyMatrix4(nd)}const Ef=new z,Tf=new mt,Cf=new mt,Pm=new z,Af=new Ye,$o=new z,mc=new oi,wf=new Ye,gc=new jh;class yu extends gt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Qu,this.bindMatrix=new Ye,this.bindMatrixInverse=new Ye,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Gi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,$o),this.boundingBox.expandByPoint($o)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new oi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,$o),this.boundingSphere.expandByPoint($o)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mc.copy(this.boundingSphere),mc.applyMatrix4(r),e.ray.intersectsSphere(mc)!==!1&&(wf.copy(r).invert(),gc.copy(e.ray).applyMatrix4(wf),!(this.boundingBox!==null&&gc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,gc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new mt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Qu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Rp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,r=this.geometry;Tf.fromBufferAttribute(r.attributes.skinIndex,e),Cf.fromBufferAttribute(r.attributes.skinWeight,e),Ef.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const o=Cf.getComponent(s);if(o!==0){const a=Tf.getComponent(s);Af.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Pm.copy(Ef).applyMatrix4(Af),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Oa extends bt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class id extends kt{constructor(e=null,t=1,n=1,r,s,o,a,c,l=vn,u=vn,f,d){super(null,o,a,c,l,u,r,s,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Rf=new Ye,Im=new Ye;class yo{constructor(e=[],t=[]){this.uuid=jn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Ye)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ye;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){const a=e[s]?e[s].matrixWorld:Im;Rf.multiplyMatrices(a,t[s]),Rf.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new yo(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new id(t,e,e,Pn,Wn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){const s=e.bones[n];let o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Oa),this.bones.push(o),this.boneInverses.push(new Ye().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){const o=t[r];e.bones.push(o.uuid);const a=n[r];e.boneInverses.push(a.toArray())}return e}}class ao extends rn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Hr=new Ye,Pf=new Ye,jo=[],If=new Gi,Dm=new Ye,Is=new gt,Ds=new oi;class co extends gt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ao(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Dm)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hr),If.copy(e.boundingBox).applyMatrix4(Hr),this.boundingBox.union(If)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new oi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hr),Ds.copy(e.boundingSphere).applyMatrix4(Hr),this.boundingSphere.union(Ds)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(Is.geometry=this.geometry,Is.material=this.material,Is.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ds.copy(this.boundingSphere),Ds.applyMatrix4(n),e.ray.intersectsSphere(Ds)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Hr),Pf.multiplyMatrices(n,Hr),Is.matrixWorld=Pf,Is.raycast(e,jo);for(let o=0,a=jo.length;o<a;o++){const c=jo[o];c.instanceId=s,c.object=this,t.push(c)}jo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ao(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new id(new Float32Array(r*this.count),r,this.count,fu,Wn));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const _c=new z,Lm=new z,Um=new Je;class rr{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=_c.subVectors(n,t).cross(Lm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(_c),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Um.getNormalMatrix(e),r=this.coplanarPoint(_c).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ji=new oi,Nm=new ge(.5,.5),Yo=new z;class Mu{constructor(e=new rr,t=new rr,n=new rr,r=new rr,s=new rr,o=new rr){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ni,n=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],f=s[5],d=s[6],h=s[7],m=s[8],v=s[9],g=s[10],p=s[11],E=s[12],M=s[13],b=s[14],_=s[15];if(r[0].setComponents(l-o,h-u,p-m,_-E).normalize(),r[1].setComponents(l+o,h+u,p+m,_+E).normalize(),r[2].setComponents(l+a,h+f,p+v,_+M).normalize(),r[3].setComponents(l-a,h-f,p-v,_-M).normalize(),n)r[4].setComponents(c,d,g,b).normalize(),r[5].setComponents(l-c,h-d,p-g,_-b).normalize();else if(r[4].setComponents(l-c,h-d,p-g,_-b).normalize(),t===ni)r[5].setComponents(l+c,h+d,p+g,_+b).normalize();else if(t===Ca)r[5].setComponents(c,d,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(e){Ji.center.set(0,0,0);const t=Nm.distanceTo(e.center);return Ji.radius=.7071067811865476+t,Ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(Yo.x=r.normal.x>0?e.max.x:e.min.x,Yo.y=r.normal.y>0?e.max.y:e.min.y,Yo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Yo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class rd extends kt{constructor(e,t,n,r,s,o,a,c,l){super(e,t,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class sd extends kt{constructor(e,t,n=hr,r,s,o,a=vn,c=vn,l,u=no,f=1){if(u!==no&&u!==io)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:f};super(d,r,s,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class od extends kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Su extends at{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],c=[],l=new z,u=new ge;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){const h=n+f/t*r;l.x=e*Math.cos(h),l.y=e*Math.sin(h),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,c.push(u.x,u.y)}for(let f=1;f<=t;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new Oe(o,3)),this.setAttribute("normal",new Oe(a,3)),this.setAttribute("uv",new Oe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Su(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ri extends at{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const u=[],f=[],d=[],h=[];let m=0;const v=[],g=n/2;let p=0;E(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Oe(f,3)),this.setAttribute("normal",new Oe(d,3)),this.setAttribute("uv",new Oe(h,2));function E(){const b=new z,_=new z;let T=0;const C=(t-e)/n;for(let w=0;w<=s;w++){const y=[],S=w/s,P=S*(t-e)+e;for(let x=0;x<=r;x++){const R=x/r,I=R*c+a,U=Math.sin(I),A=Math.cos(I);_.x=P*U,_.y=-S*n+g,_.z=P*A,f.push(_.x,_.y,_.z),b.set(U,C,A).normalize(),d.push(b.x,b.y,b.z),h.push(R,1-S),y.push(m++)}v.push(y)}for(let w=0;w<r;w++)for(let y=0;y<s;y++){const S=v[y][w],P=v[y+1][w],x=v[y+1][w+1],R=v[y][w+1];(e>0||y!==0)&&(u.push(S,P,R),T+=3),(t>0||y!==s-1)&&(u.push(P,x,R),T+=3)}l.addGroup(p,T,0),p+=T}function M(b){const _=m,T=new ge,C=new z;let w=0;const y=b===!0?e:t,S=b===!0?1:-1;for(let x=1;x<=r;x++)f.push(0,g*S,0),d.push(0,S,0),h.push(.5,.5),m++;const P=m;for(let x=0;x<=r;x++){const I=x/r*c+a,U=Math.cos(I),A=Math.sin(I);C.x=y*A,C.y=g*S,C.z=y*U,f.push(C.x,C.y,C.z),d.push(0,S,0),T.x=U*.5+.5,T.y=A*.5*S+.5,h.push(T.x,T.y),m++}for(let x=0;x<r;x++){const R=_+x,I=P+x;b===!0?u.push(I,I+1,R):u.push(I+1,I,R),w+=3}l.addGroup(p,w,b===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ri(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ka extends at{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};const s=[],o=[];a(r),l(n),u(),this.setAttribute("position",new Oe(s,3)),this.setAttribute("normal",new Oe(s.slice(),3)),this.setAttribute("uv",new Oe(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(E){const M=new z,b=new z,_=new z;for(let T=0;T<t.length;T+=3)h(t[T+0],M),h(t[T+1],b),h(t[T+2],_),c(M,b,_,E)}function c(E,M,b,_){const T=_+1,C=[];for(let w=0;w<=T;w++){C[w]=[];const y=E.clone().lerp(b,w/T),S=M.clone().lerp(b,w/T),P=T-w;for(let x=0;x<=P;x++)x===0&&w===T?C[w][x]=y:C[w][x]=y.clone().lerp(S,x/P)}for(let w=0;w<T;w++)for(let y=0;y<2*(T-w)-1;y++){const S=Math.floor(y/2);y%2===0?(d(C[w][S+1]),d(C[w+1][S]),d(C[w][S])):(d(C[w][S+1]),d(C[w+1][S+1]),d(C[w+1][S]))}}function l(E){const M=new z;for(let b=0;b<s.length;b+=3)M.x=s[b+0],M.y=s[b+1],M.z=s[b+2],M.normalize().multiplyScalar(E),s[b+0]=M.x,s[b+1]=M.y,s[b+2]=M.z}function u(){const E=new z;for(let M=0;M<s.length;M+=3){E.x=s[M+0],E.y=s[M+1],E.z=s[M+2];const b=g(E)/2/Math.PI+.5,_=p(E)/Math.PI+.5;o.push(b,1-_)}m(),f()}function f(){for(let E=0;E<o.length;E+=6){const M=o[E+0],b=o[E+2],_=o[E+4],T=Math.max(M,b,_),C=Math.min(M,b,_);T>.9&&C<.1&&(M<.2&&(o[E+0]+=1),b<.2&&(o[E+2]+=1),_<.2&&(o[E+4]+=1))}}function d(E){s.push(E.x,E.y,E.z)}function h(E,M){const b=E*3;M.x=e[b+0],M.y=e[b+1],M.z=e[b+2]}function m(){const E=new z,M=new z,b=new z,_=new z,T=new ge,C=new ge,w=new ge;for(let y=0,S=0;y<s.length;y+=9,S+=6){E.set(s[y+0],s[y+1],s[y+2]),M.set(s[y+3],s[y+4],s[y+5]),b.set(s[y+6],s[y+7],s[y+8]),T.set(o[S+0],o[S+1]),C.set(o[S+2],o[S+3]),w.set(o[S+4],o[S+5]),_.copy(E).add(M).add(b).divideScalar(3);const P=g(_);v(T,S+0,E,P),v(C,S+2,M,P),v(w,S+4,b,P)}}function v(E,M,b,_){_<0&&E.x===1&&(o[M]=E.x-1),b.x===0&&b.z===0&&(o[M]=_/2/Math.PI+.5)}function g(E){return Math.atan2(E.z,-E.x)}function p(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ka(e.vertices,e.indices,e.radius,e.details)}}class ai{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let r=0;const s=n.length;let o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);const u=n[r],d=n[r+1]-u,h=(o-u)/d;return(r+h)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new ge:new z);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new z,r=[],s=[],o=[],a=new z,c=new Ye;for(let h=0;h<=e;h++){const m=h/e;r[h]=this.getTangentAt(m,new z)}s[0]=new z,o[0]=new z;let l=Number.MAX_VALUE;const u=Math.abs(r[0].x),f=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(r[h-1],r[h]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(Ze(r[h-1].dot(r[h]),-1,1));s[h].applyMatrix4(c.makeRotationAxis(a,m))}o[h].crossVectors(r[h],s[h])}if(t===!0){let h=Math.acos(Ze(s[0].dot(s[e]),-1,1));h/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(h=-h);for(let m=1;m<=e;m++)s[m].applyMatrix4(c.makeRotationAxis(r[m],h*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class bu extends ai{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ge){const n=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,h=l-this.aY;c=d*u-h*f+this.aX,l=d*f+h*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Fm extends bu{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Eu(){let i=0,e=0,t=0,n=0;function r(s,o,a,c){i=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,f){let d=(o-s)/l-(a-s)/(l+u)+(a-o)/u,h=(a-o)/u-(c-o)/(u+f)+(c-a)/f;d*=u,h*=u,r(o,a,d,h)},calc:function(s){const o=s*s,a=o*s;return i+e*s+t*o+n*a}}}const qo=new z,vc=new Eu,xc=new Eu,yc=new Eu;class ad extends ai{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new z){const n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(qo.subVectors(r[0],r[1]).add(r[0]),l=qo);const f=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(qo.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=qo),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(f),h),v=Math.pow(f.distanceToSquared(d),h),g=Math.pow(d.distanceToSquared(u),h);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),vc.initNonuniformCatmullRom(l.x,f.x,d.x,u.x,m,v,g),xc.initNonuniformCatmullRom(l.y,f.y,d.y,u.y,m,v,g),yc.initNonuniformCatmullRom(l.z,f.z,d.z,u.z,m,v,g)}else this.curveType==="catmullrom"&&(vc.initCatmullRom(l.x,f.x,d.x,u.x,this.tension),xc.initCatmullRom(l.y,f.y,d.y,u.y,this.tension),yc.initCatmullRom(l.z,f.z,d.z,u.z,this.tension));return n.set(vc.calc(c),xc.calc(c),yc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new z().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Df(i,e,t,n,r){const s=(n-e)*.5,o=(r-t)*.5,a=i*i,c=i*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*i+t}function Om(i,e){const t=1-i;return t*t*e}function km(i,e){return 2*(1-i)*i*e}function Bm(i,e){return i*i*e}function Zs(i,e,t,n){return Om(i,e)+km(i,t)+Bm(i,n)}function zm(i,e){const t=1-i;return t*t*t*e}function Vm(i,e){const t=1-i;return 3*t*t*i*e}function Hm(i,e){return 3*(1-i)*i*i*e}function Gm(i,e){return i*i*i*e}function Qs(i,e,t,n,r){return zm(i,e)+Vm(i,t)+Hm(i,n)+Gm(i,r)}class cd extends ai{constructor(e=new ge,t=new ge,n=new ge,r=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ge){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Qs(e,r.x,s.x,o.x,a.x),Qs(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Wm extends ai{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Qs(e,r.x,s.x,o.x,a.x),Qs(e,r.y,s.y,o.y,a.y),Qs(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ld extends ai{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Xm extends ai{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ud extends ai{constructor(e=new ge,t=new ge,n=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ge){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Zs(e,r.x,s.x,o.x),Zs(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class fd extends ai{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Zs(e,r.x,s.x,o.x),Zs(e,r.y,s.y,o.y),Zs(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class hd extends ai{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){const n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return n.set(Df(a,c.x,l.x,u.x,f.x),Df(a,c.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new ge().fromArray(r))}return this}}var wa=Object.freeze({__proto__:null,ArcCurve:Fm,CatmullRomCurve3:ad,CubicBezierCurve:cd,CubicBezierCurve3:Wm,EllipseCurve:bu,LineCurve:ld,LineCurve3:Xm,QuadraticBezierCurve:ud,QuadraticBezierCurve3:fd,SplineCurve:hd});class $m extends ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wa[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(new wa[r.type]().fromJSON(r))}return this}}class Lf extends $m{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new ld(this.currentPoint.clone(),new ge(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){const s=new ud(this.currentPoint.clone(),new ge(e,t),new ge(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){const a=new cd(this.currentPoint.clone(),new ge(e,t),new ge(n,r),new ge(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new hd(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,r,s,o,a,c),this}absellipse(e,t,n,r,s,o,a,c){const l=new bu(e,t,n,r,s,o,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class dd extends Lf{constructor(e){super(e),this.uuid=jn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(new Lf().fromJSON(r))}return this}}function jm(i,e,t=2){const n=e&&e.length,r=n?e[0]*t:i.length;let s=pd(i,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=Zm(i,e,s,t)),i.length>80*t){a=1/0,c=1/0;let u=-1/0,f=-1/0;for(let d=t;d<r;d+=t){const h=i[d],m=i[d+1];h<a&&(a=h),m<c&&(c=m),h>u&&(u=h),m>f&&(f=m)}l=Math.max(u-a,f-c),l=l!==0?32767/l:0}return lo(s,o,t,a,c,l,0),o}function pd(i,e,t,n,r){let s;if(r===lg(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=Uf(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Uf(o/n|0,i[o],i[o+1],s);return s&&ps(s,s.next)&&(fo(s),s=s.next),s}function pr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ps(t,t.next)||xt(t.prev,t,t.next)===0)){if(fo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function lo(i,e,t,n,r,s,o){if(!i)return;!o&&s&&ig(i,n,r,s);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(s?qm(i,n,r,s):Ym(i)){e.push(c.i,i.i,l.i),fo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Jm(pr(i),e),lo(i,e,t,n,r,s,2)):o===2&&Km(i,e,t,n,r,s):lo(pr(i),e,t,n,r,s,1);break}}}function Ym(i){const e=i.prev,t=i,n=i.next;if(xt(e,t,n)>=0)return!1;const r=e.x,s=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(r,s,o),f=Math.min(a,c,l),d=Math.max(r,s,o),h=Math.max(a,c,l);let m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=d&&m.y>=f&&m.y<=h&&Xs(r,a,s,c,o,l,m.x,m.y)&&xt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function qm(i,e,t,n){const r=i.prev,s=i,o=i.next;if(xt(r,s,o)>=0)return!1;const a=r.x,c=s.x,l=o.x,u=r.y,f=s.y,d=o.y,h=Math.min(a,c,l),m=Math.min(u,f,d),v=Math.max(a,c,l),g=Math.max(u,f,d),p=Ll(h,m,e,t,n),E=Ll(v,g,e,t,n);let M=i.prevZ,b=i.nextZ;for(;M&&M.z>=p&&b&&b.z<=E;){if(M.x>=h&&M.x<=v&&M.y>=m&&M.y<=g&&M!==r&&M!==o&&Xs(a,u,c,f,l,d,M.x,M.y)&&xt(M.prev,M,M.next)>=0||(M=M.prevZ,b.x>=h&&b.x<=v&&b.y>=m&&b.y<=g&&b!==r&&b!==o&&Xs(a,u,c,f,l,d,b.x,b.y)&&xt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;M&&M.z>=p;){if(M.x>=h&&M.x<=v&&M.y>=m&&M.y<=g&&M!==r&&M!==o&&Xs(a,u,c,f,l,d,M.x,M.y)&&xt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;b&&b.z<=E;){if(b.x>=h&&b.x<=v&&b.y>=m&&b.y<=g&&b!==r&&b!==o&&Xs(a,u,c,f,l,d,b.x,b.y)&&xt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Jm(i,e){let t=i;do{const n=t.prev,r=t.next.next;!ps(n,r)&&gd(n,t,t.next,r)&&uo(n,r)&&uo(r,n)&&(e.push(n.i,t.i,r.i),fo(t),fo(t.next),t=i=r),t=t.next}while(t!==i);return pr(t)}function Km(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&og(o,a)){let c=_d(o,a);o=pr(o,o.next),c=pr(c,c.next),lo(o,e,t,n,r,s,0),lo(c,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function Zm(i,e,t,n){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*n,c=s<o-1?e[s+1]*n:i.length,l=pd(i,a,c,n,!1);l===l.next&&(l.steiner=!0),r.push(sg(l))}r.sort(Qm);for(let s=0;s<r.length;s++)t=eg(r[s],t);return t}function Qm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function eg(i,e){const t=tg(i,e);if(!t)return e;const n=_d(t,i);return pr(n,n.next),pr(t,t.next)}function tg(i,e){let t=e;const n=i.x,r=i.y;let s=-1/0,o;if(ps(i,t))return t;do{if(ps(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,c=o.x,l=o.y;let u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&md(r<l?n:s,r,c,l,r<l?s:n,r,t.x,t.y)){const f=Math.abs(r-t.y)/(n-t.x);uo(t,i)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&ng(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function ng(i,e){return xt(i.prev,i,e.prev)<0&&xt(e.next,i,i.next)<0}function ig(i,e,t,n){let r=i;do r.z===0&&(r.z=Ll(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,rg(r)}function rg(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function Ll(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function sg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function md(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function Xs(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&md(i,e,t,n,r,s,o,a)}function og(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ag(i,e)&&(uo(i,e)&&uo(e,i)&&cg(i,e)&&(xt(i.prev,i,e.prev)||xt(i,e.prev,e))||ps(i,e)&&xt(i.prev,i,i.next)>0&&xt(e.prev,e,e.next)>0)}function xt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ps(i,e){return i.x===e.x&&i.y===e.y}function gd(i,e,t,n){const r=Ko(xt(i,e,t)),s=Ko(xt(i,e,n)),o=Ko(xt(t,n,i)),a=Ko(xt(t,n,e));return!!(r!==s&&o!==a||r===0&&Jo(i,t,e)||s===0&&Jo(i,n,e)||o===0&&Jo(t,i,n)||a===0&&Jo(t,e,n))}function Jo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ko(i){return i>0?1:i<0?-1:0}function ag(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&gd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function uo(i,e){return xt(i.prev,i,i.next)<0?xt(i,e,i.next)>=0&&xt(i,i.prev,e)>=0:xt(i,e,i.prev)<0||xt(i,i.next,e)<0}function cg(i,e){let t=i,n=!1;const r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function _d(i,e){const t=Ul(i.i,i.x,i.y),n=Ul(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Uf(i,e,t,n){const r=Ul(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function fo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ul(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function lg(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class ug{static triangulate(e,t,n=2){return jm(e,t,n)}}class ts{static area(e){const t=e.length;let n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return ts.area(e)<0}static triangulateShape(e,t){const n=[],r=[],s=[];Nf(e),Ff(n,e);let o=e.length;t.forEach(Nf);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,Ff(n,t[c]);const a=ug.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function Nf(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ff(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Tu extends at{constructor(e=new dd([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,r=[],s=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new Oe(r,3)),this.setAttribute("uv",new Oe(s,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:h-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:fg;let M,b=!1,_,T,C,w;p&&(M=p.getSpacedPoints(u),b=!0,d=!1,_=p.computeFrenetFrames(u,!1),T=new z,C=new z,w=new z),d||(g=0,h=0,m=0,v=0);const y=a.extractPoints(l);let S=y.shape;const P=y.holes;if(!ts.isClockWise(S)){S=S.reverse();for(let ae=0,re=P.length;ae<re;ae++){const se=P[ae];ts.isClockWise(se)&&(P[ae]=se.reverse())}}function R(ae){const se=10000000000000001e-36;let ie=ae[0];for(let ve=1;ve<=ae.length;ve++){const fe=ve%ae.length,xe=ae[fe],$e=xe.x-ie.x,Xe=xe.y-ie.y,N=$e*$e+Xe*Xe,D=Math.max(Math.abs(xe.x),Math.abs(xe.y),Math.abs(ie.x),Math.abs(ie.y)),Y=se*D*D;if(N<=Y){ae.splice(fe,1),ve--;continue}ie=xe}}R(S),P.forEach(R);const I=P.length,U=S;for(let ae=0;ae<I;ae++){const re=P[ae];S=S.concat(re)}function A(ae,re,se){return re||console.error("THREE.ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(re,se)}const F=S.length;function O(ae,re,se){let ie,ve,fe;const xe=ae.x-re.x,$e=ae.y-re.y,Xe=se.x-ae.x,N=se.y-ae.y,D=xe*xe+$e*$e,Y=xe*N-$e*Xe;if(Math.abs(Y)>Number.EPSILON){const ee=Math.sqrt(D),le=Math.sqrt(Xe*Xe+N*N),te=re.x-$e/ee,Ue=re.y+xe/ee,_e=se.x-N/le,Ie=se.y+Xe/le,De=((_e-te)*N-(Ie-Ue)*Xe)/(xe*N-$e*Xe);ie=te+xe*De-ae.x,ve=Ue+$e*De-ae.y;const he=ie*ie+ve*ve;if(he<=2)return new ge(ie,ve);fe=Math.sqrt(he/2)}else{let ee=!1;xe>Number.EPSILON?Xe>Number.EPSILON&&(ee=!0):xe<-Number.EPSILON?Xe<-Number.EPSILON&&(ee=!0):Math.sign($e)===Math.sign(N)&&(ee=!0),ee?(ie=-$e,ve=xe,fe=Math.sqrt(D)):(ie=xe,ve=$e,fe=Math.sqrt(D/2))}return new ge(ie/fe,ve/fe)}const H=[];for(let ae=0,re=U.length,se=re-1,ie=ae+1;ae<re;ae++,se++,ie++)se===re&&(se=0),ie===re&&(ie=0),H[ae]=O(U[ae],U[se],U[ie]);const q=[];let K,j=H.concat();for(let ae=0,re=I;ae<re;ae++){const se=P[ae];K=[];for(let ie=0,ve=se.length,fe=ve-1,xe=ie+1;ie<ve;ie++,fe++,xe++)fe===ve&&(fe=0),xe===ve&&(xe=0),K[ie]=O(se[ie],se[fe],se[xe]);q.push(K),j=j.concat(K)}let G;if(g===0)G=ts.triangulateShape(U,P);else{const ae=[],re=[];for(let se=0;se<g;se++){const ie=se/g,ve=h*Math.cos(ie*Math.PI/2),fe=m*Math.sin(ie*Math.PI/2)+v;for(let xe=0,$e=U.length;xe<$e;xe++){const Xe=A(U[xe],H[xe],fe);be(Xe.x,Xe.y,-ve),ie===0&&ae.push(Xe)}for(let xe=0,$e=I;xe<$e;xe++){const Xe=P[xe];K=q[xe];const N=[];for(let D=0,Y=Xe.length;D<Y;D++){const ee=A(Xe[D],K[D],fe);be(ee.x,ee.y,-ve),ie===0&&N.push(ee)}ie===0&&re.push(N)}}G=ts.triangulateShape(ae,re)}const J=G.length,ue=m+v;for(let ae=0;ae<F;ae++){const re=d?A(S[ae],j[ae],ue):S[ae];b?(C.copy(_.normals[0]).multiplyScalar(re.x),T.copy(_.binormals[0]).multiplyScalar(re.y),w.copy(M[0]).add(C).add(T),be(w.x,w.y,w.z)):be(re.x,re.y,0)}for(let ae=1;ae<=u;ae++)for(let re=0;re<F;re++){const se=d?A(S[re],j[re],ue):S[re];b?(C.copy(_.normals[ae]).multiplyScalar(se.x),T.copy(_.binormals[ae]).multiplyScalar(se.y),w.copy(M[ae]).add(C).add(T),be(w.x,w.y,w.z)):be(se.x,se.y,f/u*ae)}for(let ae=g-1;ae>=0;ae--){const re=ae/g,se=h*Math.cos(re*Math.PI/2),ie=m*Math.sin(re*Math.PI/2)+v;for(let ve=0,fe=U.length;ve<fe;ve++){const xe=A(U[ve],H[ve],ie);be(xe.x,xe.y,f+se)}for(let ve=0,fe=P.length;ve<fe;ve++){const xe=P[ve];K=q[ve];for(let $e=0,Xe=xe.length;$e<Xe;$e++){const N=A(xe[$e],K[$e],ie);b?be(N.x,N.y+M[u-1].y,M[u-1].x+se):be(N.x,N.y,f+se)}}}B(),X();function B(){const ae=r.length/3;if(d){let re=0,se=F*re;for(let ie=0;ie<J;ie++){const ve=G[ie];ye(ve[2]+se,ve[1]+se,ve[0]+se)}re=u+g*2,se=F*re;for(let ie=0;ie<J;ie++){const ve=G[ie];ye(ve[0]+se,ve[1]+se,ve[2]+se)}}else{for(let re=0;re<J;re++){const se=G[re];ye(se[2],se[1],se[0])}for(let re=0;re<J;re++){const se=G[re];ye(se[0]+F*u,se[1]+F*u,se[2]+F*u)}}n.addGroup(ae,r.length/3-ae,0)}function X(){const ae=r.length/3;let re=0;ne(U,re),re+=U.length;for(let se=0,ie=P.length;se<ie;se++){const ve=P[se];ne(ve,re),re+=ve.length}n.addGroup(ae,r.length/3-ae,1)}function ne(ae,re){let se=ae.length;for(;--se>=0;){const ie=se;let ve=se-1;ve<0&&(ve=ae.length-1);for(let fe=0,xe=u+g*2;fe<xe;fe++){const $e=F*fe,Xe=F*(fe+1),N=re+ie+$e,D=re+ve+$e,Y=re+ve+Xe,ee=re+ie+Xe;ze(N,D,Y,ee)}}}function be(ae,re,se){c.push(ae),c.push(re),c.push(se)}function ye(ae,re,se){Qe(ae),Qe(re),Qe(se);const ie=r.length/3,ve=E.generateTopUV(n,r,ie-3,ie-2,ie-1);k(ve[0]),k(ve[1]),k(ve[2])}function ze(ae,re,se,ie){Qe(ae),Qe(re),Qe(ie),Qe(re),Qe(se),Qe(ie);const ve=r.length/3,fe=E.generateSideWallUV(n,r,ve-6,ve-3,ve-2,ve-1);k(fe[0]),k(fe[1]),k(fe[3]),k(fe[1]),k(fe[2]),k(fe[3])}function Qe(ae){r.push(c[ae*3+0]),r.push(c[ae*3+1]),r.push(c[ae*3+2])}function k(ae){s.push(ae.x),s.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return hg(t,n,e)}static fromJSON(e,t){const n=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];n.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new wa[r.type]().fromJSON(r)),new Tu(n,e.options)}}const fg={generateTopUV:function(i,e,t,n,r){const s=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[r*3],u=e[r*3+1];return[new ge(s,o),new ge(a,c),new ge(l,u)]},generateSideWallUV:function(i,e,t,n,r,s){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],f=e[n*3+2],d=e[r*3],h=e[r*3+1],m=e[r*3+2],v=e[s*3],g=e[s*3+1],p=e[s*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new ge(o,1-c),new ge(l,1-f),new ge(d,1-m),new ge(v,1-p)]:[new ge(a,1-c),new ge(u,1-f),new ge(h,1-m),new ge(g,1-p)]}};function hg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class ys extends ka{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ys(e.radius,e.detail)}}class Ba extends ka{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ba(e.radius,e.detail)}}class si extends at{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,u=c+1,f=e/a,d=t/c,h=[],m=[],v=[],g=[];for(let p=0;p<u;p++){const E=p*d-o;for(let M=0;M<l;M++){const b=M*f-s;m.push(b,-E,0),v.push(0,0,1),g.push(M/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let E=0;E<a;E++){const M=E+l*p,b=E+l*(p+1),_=E+1+l*(p+1),T=E+1+l*p;h.push(M,b,T),h.push(b,_,T)}this.setIndex(h),this.setAttribute("position",new Oe(m,3)),this.setAttribute("normal",new Oe(v,3)),this.setAttribute("uv",new Oe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new si(e.width,e.height,e.widthSegments,e.heightSegments)}}class Cu extends at{constructor(e=.5,t=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);const a=[],c=[],l=[],u=[];let f=e;const d=(t-e)/r,h=new z,m=new ge;for(let v=0;v<=r;v++){for(let g=0;g<=n;g++){const p=s+g/n*o;h.x=f*Math.cos(p),h.y=f*Math.sin(p),c.push(h.x,h.y,h.z),l.push(0,0,1),m.x=(h.x/t+1)/2,m.y=(h.y/t+1)/2,u.push(m.x,m.y)}f+=d}for(let v=0;v<r;v++){const g=v*(n+1);for(let p=0;p<n;p++){const E=p+g,M=E,b=E+n+1,_=E+n+2,T=E+1;a.push(M,b,T),a.push(b,_,T)}}this.setIndex(a),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(l,3)),this.setAttribute("uv",new Oe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cu(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ms extends at{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],f=new z,d=new z,h=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){const E=[],M=p/n;let b=0;p===0&&o===0?b=.5/t:p===n&&c===Math.PI&&(b=-.5/t);for(let _=0;_<=t;_++){const T=_/t;f.x=-e*Math.cos(r+T*s)*Math.sin(o+M*a),f.y=e*Math.cos(o+M*a),f.z=e*Math.sin(r+T*s)*Math.sin(o+M*a),m.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),g.push(T+b,1-M),E.push(l++)}u.push(E)}for(let p=0;p<n;p++)for(let E=0;E<t;E++){const M=u[p][E+1],b=u[p][E],_=u[p+1][E],T=u[p+1][E+1];(p!==0||o>0)&&h.push(M,b,T),(p!==n-1||c<Math.PI)&&h.push(b,_,T)}this.setIndex(h),this.setAttribute("position",new Oe(m,3)),this.setAttribute("normal",new Oe(v,3)),this.setAttribute("uv",new Oe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ms(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Vi extends at{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const o=[],a=[],c=[],l=[],u=new z,f=new z,d=new z;for(let h=0;h<=n;h++)for(let m=0;m<=r;m++){const v=m/r*s,g=h/n*Math.PI*2;f.x=(e+t*Math.cos(g))*Math.cos(v),f.y=(e+t*Math.cos(g))*Math.sin(v),f.z=t*Math.sin(g),a.push(f.x,f.y,f.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),d.subVectors(f,u).normalize(),c.push(d.x,d.y,d.z),l.push(m/r),l.push(h/n)}for(let h=1;h<=n;h++)for(let m=1;m<=r;m++){const v=(r+1)*h+m-1,g=(r+1)*(h-1)+m-1,p=(r+1)*(h-1)+m,E=(r+1)*h+m;o.push(v,g,E),o.push(g,p,E)}this.setIndex(o),this.setAttribute("position",new Oe(a,3)),this.setAttribute("normal",new Oe(c,3)),this.setAttribute("uv",new Oe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Au extends at{constructor(e=new fd(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new z,c=new z,l=new ge;let u=new z;const f=[],d=[],h=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new Oe(f,3)),this.setAttribute("normal",new Oe(d,3)),this.setAttribute("uv",new Oe(h,2));function v(){for(let M=0;M<t;M++)g(M);g(s===!1?t:0),E(),p()}function g(M){u=e.getPointAt(M/t,u);const b=o.normals[M],_=o.binormals[M];for(let T=0;T<=r;T++){const C=T/r*Math.PI*2,w=Math.sin(C),y=-Math.cos(C);c.x=y*b.x+w*_.x,c.y=y*b.y+w*_.y,c.z=y*b.z+w*_.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,f.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=t;M++)for(let b=1;b<=r;b++){const _=(r+1)*(M-1)+(b-1),T=(r+1)*M+(b-1),C=(r+1)*M+b,w=(r+1)*(M-1)+b;m.push(_,T,w),m.push(T,C,w)}}function E(){for(let M=0;M<=t;M++)for(let b=0;b<=r;b++)l.x=M/t,l.y=b/r,h.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Au(new wa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Mo extends xr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mu,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class za extends xr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mu,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qt,this.combine=au,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class dg extends xr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class pg extends xr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class vd extends bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class xd extends vd{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Mc=new Ye,Of=new z,kf=new z;class mg{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mu,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Of.setFromMatrixPosition(e.matrixWorld),t.position.copy(Of),kf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(kf),t.updateMatrixWorld(),Mc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Mc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class yd extends Zh{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class gg extends mg{constructor(){super(new yd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Md extends vd{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new gg}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class _g extends at{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class vg extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function Bf(i,e,t,n){const r=xg(n);switch(t){case Vh:return i*e;case fu:return i*e/r.components*r.byteLength;case hu:return i*e/r.components*r.byteLength;case Gh:return i*e*2/r.components*r.byteLength;case du:return i*e*2/r.components*r.byteLength;case Hh:return i*e*3/r.components*r.byteLength;case Pn:return i*e*4/r.components*r.byteLength;case pu:return i*e*4/r.components*r.byteLength;case oa:case aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ca:case la:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sl:case al:return Math.max(i,16)*Math.max(e,8)/4;case rl:case ol:return Math.max(i,8)*Math.max(e,8)/2;case cl:case ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case dl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case pl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ml:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case gl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case _l:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case vl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case xl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case yl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case bl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case El:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Tl:case Cl:case Al:return Math.ceil(i/4)*Math.ceil(e/4)*16;case wl:case Rl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Pl:case Il:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xg(i){switch(i){case ii:case Oh:return{byteLength:1,components:1};case eo:case kh:case vo:return{byteLength:2,components:1};case lu:case uu:return{byteLength:2,components:4};case hr:case cu:case Wn:return{byteLength:4,components:1};case Bh:case zh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:su}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=su);function Sd(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function yg(i){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,f=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),a.onUploadCallback();let h;if(l instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=i.SHORT;else if(l instanceof Uint32Array)h=i.UNSIGNED_INT;else if(l instanceof Int32Array)h=i.INT;else if(l instanceof Int8Array)h=i.BYTE;else if(l instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){const u=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,u);else{f.sort((h,m)=>h.start-m.start);let d=0;for(let h=1;h<f.length;h++){const m=f[d],v=f[h];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,f[d]=v)}f.length=d+1;for(let h=0,m=f.length;h<m;h++){const v=f[h];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Mg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sg=`#ifdef USE_ALPHAHASH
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
#endif`,bg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Eg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ag=`#ifdef USE_AOMAP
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
#endif`,wg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rg=`#ifdef USE_BATCHING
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
#endif`,Pg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ig=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ug=`#ifdef USE_IRIDESCENCE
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
#endif`,Ng=`#ifdef USE_BUMPMAP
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
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Wg=`#define PI 3.141592653589793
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
} // validated`,Xg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$g=`vec3 transformedNormal = objectNormal;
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
#endif`,jg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qg=`#ifdef USE_ENVMAP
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
#endif`,e_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,t_=`#ifdef USE_ENVMAP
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
#endif`,n_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,i_=`#ifdef USE_ENVMAP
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
#endif`,r_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,s_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,o_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,a_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,c_=`#ifdef USE_GRADIENTMAP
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
}`,l_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,f_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,h_=`uniform bool receiveShadow;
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
#endif`,d_=`#ifdef USE_ENVMAP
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
#endif`,p_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,m_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,g_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,__=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v_=`PhysicalMaterial material;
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
#endif`,x_=`struct PhysicalMaterial {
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
}`,y_=`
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
#endif`,M_=`#if defined( RE_IndirectDiffuse )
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
#endif`,S_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,b_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,E_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,A_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,w_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,R_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,P_=`#if defined( USE_POINTS_UV )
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
#endif`,I_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,D_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,L_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,U_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,N_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F_=`#ifdef USE_MORPHTARGETS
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
#endif`,O_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,B_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,z_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,G_=`#ifdef USE_NORMALMAP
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
#endif`,W_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,X_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,j_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Y_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,q_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,J_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,K_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Q_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,e1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,t1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,n1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,s1=`float getShadowMask() {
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
}`,o1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,a1=`#ifdef USE_SKINNING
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
#endif`,c1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,l1=`#ifdef USE_SKINNING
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
#endif`,u1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,f1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,d1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,p1=`#ifdef USE_TRANSMISSION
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
#endif`,m1=`#ifdef USE_TRANSMISSION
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
#endif`,g1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const y1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,M1=`uniform sampler2D t2D;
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
}`,S1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,E1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C1=`#include <common>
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
}`,A1=`#if DEPTH_PACKING == 3200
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
}`,w1=`#define DISTANCE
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
}`,R1=`#define DISTANCE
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
}`,P1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,I1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D1=`uniform float scale;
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
}`,L1=`uniform vec3 diffuse;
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
}`,U1=`#include <common>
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
}`,N1=`uniform vec3 diffuse;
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
}`,F1=`#define LAMBERT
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
}`,O1=`#define LAMBERT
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
}`,k1=`#define MATCAP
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
}`,B1=`#define MATCAP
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
}`,z1=`#define NORMAL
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
}`,V1=`#define NORMAL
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
}`,H1=`#define PHONG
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
}`,G1=`#define PHONG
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
}`,W1=`#define STANDARD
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
}`,X1=`#define STANDARD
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
}`,$1=`#define TOON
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
}`,j1=`#define TOON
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
}`,Y1=`uniform float size;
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
}`,q1=`uniform vec3 diffuse;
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
}`,J1=`#include <common>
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
}`,K1=`uniform vec3 color;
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
}`,Z1=`uniform float rotation;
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
}`,Q1=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:Mg,alphahash_pars_fragment:Sg,alphamap_fragment:bg,alphamap_pars_fragment:Eg,alphatest_fragment:Tg,alphatest_pars_fragment:Cg,aomap_fragment:Ag,aomap_pars_fragment:wg,batching_pars_vertex:Rg,batching_vertex:Pg,begin_vertex:Ig,beginnormal_vertex:Dg,bsdfs:Lg,iridescence_fragment:Ug,bumpmap_pars_fragment:Ng,clipping_planes_fragment:Fg,clipping_planes_pars_fragment:Og,clipping_planes_pars_vertex:kg,clipping_planes_vertex:Bg,color_fragment:zg,color_pars_fragment:Vg,color_pars_vertex:Hg,color_vertex:Gg,common:Wg,cube_uv_reflection_fragment:Xg,defaultnormal_vertex:$g,displacementmap_pars_vertex:jg,displacementmap_vertex:Yg,emissivemap_fragment:qg,emissivemap_pars_fragment:Jg,colorspace_fragment:Kg,colorspace_pars_fragment:Zg,envmap_fragment:Qg,envmap_common_pars_fragment:e_,envmap_pars_fragment:t_,envmap_pars_vertex:n_,envmap_physical_pars_fragment:d_,envmap_vertex:i_,fog_vertex:r_,fog_pars_vertex:s_,fog_fragment:o_,fog_pars_fragment:a_,gradientmap_pars_fragment:c_,lightmap_pars_fragment:l_,lights_lambert_fragment:u_,lights_lambert_pars_fragment:f_,lights_pars_begin:h_,lights_toon_fragment:p_,lights_toon_pars_fragment:m_,lights_phong_fragment:g_,lights_phong_pars_fragment:__,lights_physical_fragment:v_,lights_physical_pars_fragment:x_,lights_fragment_begin:y_,lights_fragment_maps:M_,lights_fragment_end:S_,logdepthbuf_fragment:b_,logdepthbuf_pars_fragment:E_,logdepthbuf_pars_vertex:T_,logdepthbuf_vertex:C_,map_fragment:A_,map_pars_fragment:w_,map_particle_fragment:R_,map_particle_pars_fragment:P_,metalnessmap_fragment:I_,metalnessmap_pars_fragment:D_,morphinstance_vertex:L_,morphcolor_vertex:U_,morphnormal_vertex:N_,morphtarget_pars_vertex:F_,morphtarget_vertex:O_,normal_fragment_begin:k_,normal_fragment_maps:B_,normal_pars_fragment:z_,normal_pars_vertex:V_,normal_vertex:H_,normalmap_pars_fragment:G_,clearcoat_normal_fragment_begin:W_,clearcoat_normal_fragment_maps:X_,clearcoat_pars_fragment:$_,iridescence_pars_fragment:j_,opaque_fragment:Y_,packing:q_,premultiplied_alpha_fragment:J_,project_vertex:K_,dithering_fragment:Z_,dithering_pars_fragment:Q_,roughnessmap_fragment:e1,roughnessmap_pars_fragment:t1,shadowmap_pars_fragment:n1,shadowmap_pars_vertex:i1,shadowmap_vertex:r1,shadowmask_pars_fragment:s1,skinbase_vertex:o1,skinning_pars_vertex:a1,skinning_vertex:c1,skinnormal_vertex:l1,specularmap_fragment:u1,specularmap_pars_fragment:f1,tonemapping_fragment:h1,tonemapping_pars_fragment:d1,transmission_fragment:p1,transmission_pars_fragment:m1,uv_pars_fragment:g1,uv_pars_vertex:_1,uv_vertex:v1,worldpos_vertex:x1,background_vert:y1,background_frag:M1,backgroundCube_vert:S1,backgroundCube_frag:b1,cube_vert:E1,cube_frag:T1,depth_vert:C1,depth_frag:A1,distanceRGBA_vert:w1,distanceRGBA_frag:R1,equirect_vert:P1,equirect_frag:I1,linedashed_vert:D1,linedashed_frag:L1,meshbasic_vert:U1,meshbasic_frag:N1,meshlambert_vert:F1,meshlambert_frag:O1,meshmatcap_vert:k1,meshmatcap_frag:B1,meshnormal_vert:z1,meshnormal_frag:V1,meshphong_vert:H1,meshphong_frag:G1,meshphysical_vert:W1,meshphysical_frag:X1,meshtoon_vert:$1,meshtoon_frag:j1,points_vert:Y1,points_frag:q1,shadow_vert:J1,shadow_frag:K1,sprite_vert:Z1,sprite_frag:Q1},Se={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},ei={basic:{uniforms:jt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:jt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:jt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:jt([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:jt([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:jt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:jt([Se.points,Se.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:jt([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:jt([Se.common,Se.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:jt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:jt([Se.sprite,Se.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:jt([Se.common,Se.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:jt([Se.lights,Se.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};ei.physical={uniforms:jt([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const Zo={r:0,b:0,g:0},Ki=new qt,ev=new Ye;function tv(i,e,t,n,r,s,o){const a=new Fe(0);let c=s===!0?0:1,l,u,f=null,d=0,h=null;function m(M){let b=M.isScene===!0?M.background:null;return b&&b.isTexture&&(b=(M.backgroundBlurriness>0?t:e).get(b)),b}function v(M){let b=!1;const _=m(M);_===null?p(a,c):_&&_.isColor&&(p(_,1),b=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(M,b){const _=m(b);_&&(_.isCubeTexture||_.mapping===Fa)?(u===void 0&&(u=new gt(new yr(1,1,1),new Bt({name:"BackgroundCubeMaterial",uniforms:ds(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,C,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Ki.copy(b.backgroundRotation),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ev.makeRotationFromEuler(Ki)),u.material.toneMapped=nt.getTransfer(_.colorSpace)!==lt,(f!==_||d!==_.version||h!==i.toneMapping)&&(u.material.needsUpdate=!0,f=_,d=_.version,h=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new gt(new si(2,2),new Bt({name:"BackgroundMaterial",uniforms:ds(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=nt.getTransfer(_.colorSpace)!==lt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||d!==_.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,f=_,d=_.version,h=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,b){M.getRGB(Zo,Kh(i)),n.buffers.color.setClear(Zo.r,Zo.g,Zo.b,b,o)}function E(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,b=1){a.set(M),c=b,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:v,addToRenderList:g,dispose:E}}function nv(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null);let s=r,o=!1;function a(S,P,x,R,I){let U=!1;const A=f(R,x,P);s!==A&&(s=A,l(s.object)),U=h(S,R,x,I),U&&m(S,R,x,I),I!==null&&e.update(I,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,b(S,P,x,R),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function f(S,P,x){const R=x.wireframe===!0;let I=n[S.id];I===void 0&&(I={},n[S.id]=I);let U=I[P.id];U===void 0&&(U={},I[P.id]=U);let A=U[R];return A===void 0&&(A=d(c()),U[R]=A),A}function d(S){const P=[],x=[],R=[];for(let I=0;I<t;I++)P[I]=0,x[I]=0,R[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:x,attributeDivisors:R,object:S,attributes:{},index:null}}function h(S,P,x,R){const I=s.attributes,U=P.attributes;let A=0;const F=x.getAttributes();for(const O in F)if(F[O].location>=0){const q=I[O];let K=U[O];if(K===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(K=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(K=S.instanceColor)),q===void 0||q.attribute!==K||K&&q.data!==K.data)return!0;A++}return s.attributesNum!==A||s.index!==R}function m(S,P,x,R){const I={},U=P.attributes;let A=0;const F=x.getAttributes();for(const O in F)if(F[O].location>=0){let q=U[O];q===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(q=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(q=S.instanceColor));const K={};K.attribute=q,q&&q.data&&(K.data=q.data),I[O]=K,A++}s.attributes=I,s.attributesNum=A,s.index=R}function v(){const S=s.newAttributes;for(let P=0,x=S.length;P<x;P++)S[P]=0}function g(S){p(S,0)}function p(S,P){const x=s.newAttributes,R=s.enabledAttributes,I=s.attributeDivisors;x[S]=1,R[S]===0&&(i.enableVertexAttribArray(S),R[S]=1),I[S]!==P&&(i.vertexAttribDivisor(S,P),I[S]=P)}function E(){const S=s.newAttributes,P=s.enabledAttributes;for(let x=0,R=P.length;x<R;x++)P[x]!==S[x]&&(i.disableVertexAttribArray(x),P[x]=0)}function M(S,P,x,R,I,U,A){A===!0?i.vertexAttribIPointer(S,P,x,I,U):i.vertexAttribPointer(S,P,x,R,I,U)}function b(S,P,x,R){v();const I=R.attributes,U=x.getAttributes(),A=P.defaultAttributeValues;for(const F in U){const O=U[F];if(O.location>=0){let H=I[F];if(H===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(H=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(H=S.instanceColor)),H!==void 0){const q=H.normalized,K=H.itemSize,j=e.get(H);if(j===void 0)continue;const G=j.buffer,J=j.type,ue=j.bytesPerElement,B=J===i.INT||J===i.UNSIGNED_INT||H.gpuType===cu;if(H.isInterleavedBufferAttribute){const X=H.data,ne=X.stride,be=H.offset;if(X.isInstancedInterleavedBuffer){for(let ye=0;ye<O.locationSize;ye++)p(O.location+ye,X.meshPerAttribute);S.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ye=0;ye<O.locationSize;ye++)g(O.location+ye);i.bindBuffer(i.ARRAY_BUFFER,G);for(let ye=0;ye<O.locationSize;ye++)M(O.location+ye,K/O.locationSize,J,q,ne*ue,(be+K/O.locationSize*ye)*ue,B)}else{if(H.isInstancedBufferAttribute){for(let X=0;X<O.locationSize;X++)p(O.location+X,H.meshPerAttribute);S.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let X=0;X<O.locationSize;X++)g(O.location+X);i.bindBuffer(i.ARRAY_BUFFER,G);for(let X=0;X<O.locationSize;X++)M(O.location+X,K/O.locationSize,J,q,K*ue,K/O.locationSize*X*ue,B)}}else if(A!==void 0){const q=A[F];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(O.location,q);break;case 3:i.vertexAttrib3fv(O.location,q);break;case 4:i.vertexAttrib4fv(O.location,q);break;default:i.vertexAttrib1fv(O.location,q)}}}}E()}function _(){w();for(const S in n){const P=n[S];for(const x in P){const R=P[x];for(const I in R)u(R[I].object),delete R[I];delete P[x]}delete n[S]}}function T(S){if(n[S.id]===void 0)return;const P=n[S.id];for(const x in P){const R=P[x];for(const I in R)u(R[I].object),delete R[I];delete P[x]}delete n[S.id]}function C(S){for(const P in n){const x=n[P];if(x[S.id]===void 0)continue;const R=x[S.id];for(const I in R)u(R[I].object),delete R[I];delete x[S.id]}}function w(){y(),o=!0,s!==r&&(s=r,l(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:w,resetDefaultState:y,dispose:_,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:g,disableUnusedAttributes:E}}function iv(i,e,t){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,f){f!==0&&(i.drawArraysInstanced(n,l,u,f),t.update(u,n,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let h=0;for(let m=0;m<f;m++)h+=u[m];t.update(h,n,1)}function c(l,u,f,d){if(f===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let m=0;m<l.length;m++)o(l[m],u[m],d[m]);else{h.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,f);let m=0;for(let v=0;v<f;v++)m+=u[v]*d[v];t.update(m,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function rv(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(C){return!(C!==Pn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const w=C===vo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==ii&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Wn&&!w)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=m>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:E,maxVaryings:M,maxFragmentUniforms:b,vertexTextures:_,maxSamples:T}}function sv(i){const e=this;let t=null,n=0,r=!1,s=!1;const o=new rr,a=new Je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const h=f.length!==0||d||n!==0||r;return r=d,n=f.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,h){const m=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!r||m===null||m.length===0||s&&!g)s?u(null):l();else{const E=s?0:n,M=E*4;let b=p.clippingState||null;c.value=b,b=u(m,d,M,h);for(let _=0;_!==M;++_)b[_]=t[_];p.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,d,h,m){const v=f!==null?f.length:0;let g=null;if(v!==0){if(g=c.value,m!==!0||g===null){const p=h+v*4,E=d.matrixWorldInverse;a.getNormalMatrix(E),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,b=h;M!==v;++M,b+=4)o.copy(f[M]).applyMatrix4(E,a),o.normal.toArray(g,b),g[b+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function ov(i){let e=new WeakMap;function t(o,a){return a===el?o.mapping=us:a===tl&&(o.mapping=fs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===el||a===tl)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Am(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const ns=4,zf=[.125,.215,.35,.446,.526,.582],ar=20,Sc=new yd,Vf=new Fe;let bc=null,Ec=0,Tc=0,Cc=!1;const sr=(1+Math.sqrt(5))/2,Gr=1/sr,Hf=[new z(-sr,Gr,0),new z(sr,Gr,0),new z(-Gr,0,sr),new z(Gr,0,sr),new z(0,sr,-Gr),new z(0,sr,Gr),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],av=new z;class Gf{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){const{size:o=256,position:a=av}=s;bc=this._renderer.getRenderTarget(),Ec=this._renderer.getActiveCubeFace(),Tc=this._renderer.getActiveMipmapLevel(),Cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$f(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bc,Ec,Tc),this._renderer.xr.enabled=Cc,e.scissorTest=!1,Qo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===us||e.mapping===fs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bc=this._renderer.getRenderTarget(),Ec=this._renderer.getActiveCubeFace(),Tc=this._renderer.getActiveMipmapLevel(),Cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Gn,minFilter:Gn,generateMipmaps:!1,type:vo,format:Pn,colorSpace:hs,depthBuffer:!1},r=Wf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wf(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=cv(s)),this._blurMaterial=lv(s,e,t)}return r}_compileMaterial(e){const t=new gt(this._lodPlanes[0],e);this._renderer.compile(t,Sc)}_sceneToCubeUV(e,t,n,r,s){const c=new pn(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,h=f.toneMapping;f.getClearColor(Vf),f.toneMapping=Fi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));const v=new xs({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1}),g=new gt(new yr,v);let p=!1;const E=e.background;E?E.isColor&&(v.color.copy(E),e.background=null,p=!0):(v.color.copy(Vf),p=!0);for(let M=0;M<6;M++){const b=M%3;b===0?(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[M],s.y,s.z)):b===1?(c.up.set(0,0,l[M]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[M],s.z)):(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[M]));const _=this._cubeSize;Qo(r,b*_,M>2?_:0,_,_),f.setRenderTarget(r),p&&f.render(g,c),f.render(e,c)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=h,f.autoClear=d,e.background=E}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===us||e.mapping===fs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=$f()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xf());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new gt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const c=this._cubeSize;Qo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Sc)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Hf[(r-s-1)%Hf.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new gt(this._lodPlanes[r],l),d=l.uniforms,h=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*ar-1),v=s/m,g=isFinite(s)?1+Math.floor(u*v):ar;g>ar&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ar}`);const p=[];let E=0;for(let C=0;C<ar;++C){const w=C/v,y=Math.exp(-w*w/2);p.push(y),C===0?E+=y:C<g&&(E+=2*y)}for(let C=0;C<p.length;C++)p[C]=p[C]/E;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:M}=this;d.dTheta.value=m,d.mipInt.value=M-n;const b=this._sizeLods[r],_=3*b*(r>M-ns?r-M+ns:0),T=4*(this._cubeSize-b);Qo(t,_,T,3*b,2*b),c.setRenderTarget(t),c.render(f,Sc)}}function cv(i){const e=[],t=[],n=[];let r=i;const s=i-ns+1+zf.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let c=1/a;o>i-ns?c=zf[o-i+ns-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,f=1+l,d=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,m=6,v=3,g=2,p=1,E=new Float32Array(v*m*h),M=new Float32Array(g*m*h),b=new Float32Array(p*m*h);for(let T=0;T<h;T++){const C=T%3*2/3-1,w=T>2?0:-1,y=[C,w,0,C+2/3,w,0,C+2/3,w+1,0,C,w,0,C+2/3,w+1,0,C,w+1,0];E.set(y,v*m*T),M.set(d,g*m*T);const S=[T,T,T,T,T,T];b.set(S,p*m*T)}const _=new at;_.setAttribute("position",new rn(E,v)),_.setAttribute("uv",new rn(M,g)),_.setAttribute("faceIndex",new rn(b,p)),e.push(_),r>ns&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Wf(i,e,t){const n=new dr(i,e,t);return n.texture.mapping=Fa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qo(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function lv(i,e,t){const n=new Float32Array(ar),r=new z(0,1,0);return new Bt({name:"SphericalGaussianBlur",defines:{n:ar,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:wu(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Xf(){return new Bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wu(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function $f(){return new Bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function wu(){return`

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
	`}function uv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===el||c===tl,u=c===us||c===fs;if(l||u){let f=e.get(a);const d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Gf(i)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const h=a.image;return l&&h&&h.height>0||u&&h&&r(h)?(t===null&&(t=new Gf(i)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function fv(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&so("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function hv(i,e,t,n){const r={},s=new WeakMap;function o(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete r[d.id];const h=s.get(d);h&&(e.remove(h),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function c(f){const d=f.attributes;for(const h in d)e.update(d[h],i.ARRAY_BUFFER)}function l(f){const d=[],h=f.index,m=f.attributes.position;let v=0;if(h!==null){const E=h.array;v=h.version;for(let M=0,b=E.length;M<b;M+=3){const _=E[M+0],T=E[M+1],C=E[M+2];d.push(_,T,T,C,C,_)}}else if(m!==void 0){const E=m.array;v=m.version;for(let M=0,b=E.length/3-1;M<b;M+=3){const _=M+0,T=M+1,C=M+2;d.push(_,T,T,C,C,_)}}else return;const g=new(Xh(d)?Jh:xo)(d,1);g.version=v;const p=s.get(f);p&&e.remove(p),s.set(f,g)}function u(f){const d=s.get(f);if(d){const h=f.index;h!==null&&d.version<h.version&&l(f)}else l(f);return s.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function dv(i,e,t){let n;function r(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,h){i.drawElements(n,h,s,d*o),t.update(h,n,1)}function l(d,h,m){m!==0&&(i.drawElementsInstanced(n,h,s,d*o,m),t.update(h,n,m))}function u(d,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,d,0,m);let g=0;for(let p=0;p<m;p++)g+=h[p];t.update(g,n,1)}function f(d,h,m,v){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,h[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,h,0,s,d,0,v,0,m);let p=0;for(let E=0;E<m;E++)p+=h[E]*v[E];t.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function pv(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function mv(i,e,t){const n=new WeakMap,r=new mt;function s(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==f){let S=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var h=S;d!==void 0&&d.texture.dispose();const m=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],E=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let b=0;m===!0&&(b=1),v===!0&&(b=2),g===!0&&(b=3);let _=a.attributes.position.count*b,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const C=new Float32Array(_*T*4*f),w=new $h(C,_,T,f);w.type=Wn,w.needsUpdate=!0;const y=b*4;for(let P=0;P<f;P++){const x=p[P],R=E[P],I=M[P],U=_*T*4*P;for(let A=0;A<x.count;A++){const F=A*y;m===!0&&(r.fromBufferAttribute(x,A),C[U+F+0]=r.x,C[U+F+1]=r.y,C[U+F+2]=r.z,C[U+F+3]=0),v===!0&&(r.fromBufferAttribute(R,A),C[U+F+4]=r.x,C[U+F+5]=r.y,C[U+F+6]=r.z,C[U+F+7]=0),g===!0&&(r.fromBufferAttribute(I,A),C[U+F+8]=r.x,C[U+F+9]=r.y,C[U+F+10]=r.z,C[U+F+11]=I.itemSize===4?r.w:1)}}d={count:f,texture:w,size:new ge(_,T)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];const v=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function gv(i,e,t,n){let r=new WeakMap;function s(c){const l=n.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==l&&(e.update(f),r.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return f}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}const bd=new kt,jf=new sd(1,1),Ed=new $h,Td=new um,Cd=new Qh,Yf=[],qf=[],Jf=new Float32Array(16),Kf=new Float32Array(9),Zf=new Float32Array(4);function Ss(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=Yf[r];if(s===void 0&&(s=new Float32Array(r),Yf[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Rt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Va(i,e){let t=qf[e];t===void 0&&(t=new Int32Array(e),qf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function _v(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function vv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2fv(this.addr,e),Rt(t,e)}}function xv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wt(t,e))return;i.uniform3fv(this.addr,e),Rt(t,e)}}function yv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4fv(this.addr,e),Rt(t,e)}}function Mv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Rt(t,e)}else{if(wt(t,n))return;Zf.set(n),i.uniformMatrix2fv(this.addr,!1,Zf),Rt(t,n)}}function Sv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Rt(t,e)}else{if(wt(t,n))return;Kf.set(n),i.uniformMatrix3fv(this.addr,!1,Kf),Rt(t,n)}}function bv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Rt(t,e)}else{if(wt(t,n))return;Jf.set(n),i.uniformMatrix4fv(this.addr,!1,Jf),Rt(t,n)}}function Ev(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Tv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2iv(this.addr,e),Rt(t,e)}}function Cv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;i.uniform3iv(this.addr,e),Rt(t,e)}}function Av(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4iv(this.addr,e),Rt(t,e)}}function wv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Rv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2uiv(this.addr,e),Rt(t,e)}}function Pv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;i.uniform3uiv(this.addr,e),Rt(t,e)}}function Iv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4uiv(this.addr,e),Rt(t,e)}}function Dv(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(jf.compareFunction=Wh,s=jf):s=bd,t.setTexture2D(e||s,r)}function Lv(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Td,r)}function Uv(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Cd,r)}function Nv(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Ed,r)}function Fv(i){switch(i){case 5126:return _v;case 35664:return vv;case 35665:return xv;case 35666:return yv;case 35674:return Mv;case 35675:return Sv;case 35676:return bv;case 5124:case 35670:return Ev;case 35667:case 35671:return Tv;case 35668:case 35672:return Cv;case 35669:case 35673:return Av;case 5125:return wv;case 36294:return Rv;case 36295:return Pv;case 36296:return Iv;case 35678:case 36198:case 36298:case 36306:case 35682:return Dv;case 35679:case 36299:case 36307:return Lv;case 35680:case 36300:case 36308:case 36293:return Uv;case 36289:case 36303:case 36311:case 36292:return Nv}}function Ov(i,e){i.uniform1fv(this.addr,e)}function kv(i,e){const t=Ss(e,this.size,2);i.uniform2fv(this.addr,t)}function Bv(i,e){const t=Ss(e,this.size,3);i.uniform3fv(this.addr,t)}function zv(i,e){const t=Ss(e,this.size,4);i.uniform4fv(this.addr,t)}function Vv(i,e){const t=Ss(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Hv(i,e){const t=Ss(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Gv(i,e){const t=Ss(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Wv(i,e){i.uniform1iv(this.addr,e)}function Xv(i,e){i.uniform2iv(this.addr,e)}function $v(i,e){i.uniform3iv(this.addr,e)}function jv(i,e){i.uniform4iv(this.addr,e)}function Yv(i,e){i.uniform1uiv(this.addr,e)}function qv(i,e){i.uniform2uiv(this.addr,e)}function Jv(i,e){i.uniform3uiv(this.addr,e)}function Kv(i,e){i.uniform4uiv(this.addr,e)}function Zv(i,e,t){const n=this.cache,r=e.length,s=Va(t,r);wt(n,s)||(i.uniform1iv(this.addr,s),Rt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||bd,s[o])}function Qv(i,e,t){const n=this.cache,r=e.length,s=Va(t,r);wt(n,s)||(i.uniform1iv(this.addr,s),Rt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Td,s[o])}function ex(i,e,t){const n=this.cache,r=e.length,s=Va(t,r);wt(n,s)||(i.uniform1iv(this.addr,s),Rt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Cd,s[o])}function tx(i,e,t){const n=this.cache,r=e.length,s=Va(t,r);wt(n,s)||(i.uniform1iv(this.addr,s),Rt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Ed,s[o])}function nx(i){switch(i){case 5126:return Ov;case 35664:return kv;case 35665:return Bv;case 35666:return zv;case 35674:return Vv;case 35675:return Hv;case 35676:return Gv;case 5124:case 35670:return Wv;case 35667:case 35671:return Xv;case 35668:case 35672:return $v;case 35669:case 35673:return jv;case 5125:return Yv;case 36294:return qv;case 36295:return Jv;case 36296:return Kv;case 35678:case 36198:case 36298:case 36306:case 35682:return Zv;case 35679:case 36299:case 36307:return Qv;case 35680:case 36300:case 36308:case 36293:return ex;case 36289:case 36303:case 36311:case 36292:return tx}}class ix{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Fv(t.type)}}class rx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=nx(t.type)}}class sx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],n)}}}const Ac=/(\w+)(\])?(\[|\.)?/g;function Qf(i,e){i.seq.push(e),i.map[e.id]=e}function ox(i,e,t){const n=i.name,r=n.length;for(Ac.lastIndex=0;;){const s=Ac.exec(n),o=Ac.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Qf(t,l===void 0?new ix(a,i,e):new rx(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new sx(a),Qf(t,f)),t=f}}}class ua{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);ox(s,o,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&n.push(o)}return n}}function eh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const ax=37297;let cx=0;function lx(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const th=new Je;function ux(i){nt._getMatrix(th,nt.workingColorSpace,i);const e=`mat3( ${th.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case Ta:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function nh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+lx(i.getShaderSource(e),a)}else return s}function fx(i,e){const t=ux(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function hx(i,e){let t;switch(e){case Sp:t="Linear";break;case bp:t="Reinhard";break;case Ep:t="Cineon";break;case Tp:t="ACESFilmic";break;case Ap:t="AgX";break;case wp:t="Neutral";break;case Cp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ea=new z;function dx(){nt.getLuminanceCoefficients(ea);const i=ea.x.toFixed(4),e=ea.y.toFixed(4),t=ea.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function px(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($s).join(`
`)}function mx(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function gx(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function $s(i){return i!==""}function ih(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function rh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const _x=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nl(i){return i.replace(_x,xx)}const vx=new Map;function xx(i,e){let t=Ke[e];if(t===void 0){const n=vx.get(e);if(n!==void 0)t=Ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Nl(t)}const yx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sh(i){return i.replace(yx,Mx)}function Mx(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function oh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Sx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ou?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===tp?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===pi&&(e="SHADOWMAP_TYPE_VSM"),e}function bx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case us:case fs:e="ENVMAP_TYPE_CUBE";break;case Fa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ex(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===fs&&(e="ENVMAP_MODE_REFRACTION"),e}function Tx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case au:e="ENVMAP_BLENDING_MULTIPLY";break;case yp:e="ENVMAP_BLENDING_MIX";break;case Mp:e="ENVMAP_BLENDING_ADD";break}return e}function Cx(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ax(i,e,t,n){const r=i.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=Sx(t),l=bx(t),u=Ex(t),f=Tx(t),d=Cx(t),h=px(t),m=mx(s),v=r.createProgram();let g,p,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter($s).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter($s).join(`
`),p.length>0&&(p+=`
`)):(g=[oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($s).join(`
`),p=[oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fi?"#define TONE_MAPPING":"",t.toneMapping!==Fi?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Fi?hx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,fx("linearToOutputTexel",t.outputColorSpace),dx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($s).join(`
`)),o=Nl(o),o=ih(o,t),o=rh(o,t),a=Nl(a),a=ih(a,t),a=rh(a,t),o=sh(o),a=sh(a),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===tf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=E+g+o,b=E+p+a,_=eh(r,r.VERTEX_SHADER,M),T=eh(r,r.FRAGMENT_SHADER,b);r.attachShader(v,_),r.attachShader(v,T),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function C(P){if(i.debug.checkShaderErrors){const x=r.getProgramInfoLog(v)||"",R=r.getShaderInfoLog(_)||"",I=r.getShaderInfoLog(T)||"",U=x.trim(),A=R.trim(),F=I.trim();let O=!0,H=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,_,T);else{const q=nh(r,_,"vertex"),K=nh(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+q+`
`+K)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(A===""||F==="")&&(H=!1);H&&(P.diagnostics={runnable:O,programLog:U,vertexShader:{log:A,prefix:g},fragmentShader:{log:F,prefix:p}})}r.deleteShader(_),r.deleteShader(T),w=new ua(r,v),y=gx(r,v)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let y;this.getAttributes=function(){return y===void 0&&C(this),y};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(v,ax)),S},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=cx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=_,this.fragmentShader=T,this}let wx=0;class Rx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Px(e),t.set(e,n)),n}}class Px{constructor(e){this.id=wx++,this.code=e,this.usedTimes=0}}function Ix(i,e,t,n,r,s,o){const a=new Yh,c=new Rx,l=new Set,u=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures;let h=r.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,S,P,x,R){const I=x.fog,U=R.geometry,A=y.isMeshStandardMaterial?x.environment:null,F=(y.isMeshStandardMaterial?t:e).get(y.envMap||A),O=F&&F.mapping===Fa?F.image.height:null,H=m[y.type];y.precision!==null&&(h=r.getMaxPrecision(y.precision),h!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",h,"instead."));const q=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,K=q!==void 0?q.length:0;let j=0;U.morphAttributes.position!==void 0&&(j=1),U.morphAttributes.normal!==void 0&&(j=2),U.morphAttributes.color!==void 0&&(j=3);let G,J,ue,B;if(H){const rt=ei[H];G=rt.vertexShader,J=rt.fragmentShader}else G=y.vertexShader,J=y.fragmentShader,c.update(y),ue=c.getVertexShaderID(y),B=c.getFragmentShaderID(y);const X=i.getRenderTarget(),ne=i.state.buffers.depth.getReversed(),be=R.isInstancedMesh===!0,ye=R.isBatchedMesh===!0,ze=!!y.map,Qe=!!y.matcap,k=!!F,ae=!!y.aoMap,re=!!y.lightMap,se=!!y.bumpMap,ie=!!y.normalMap,ve=!!y.displacementMap,fe=!!y.emissiveMap,xe=!!y.metalnessMap,$e=!!y.roughnessMap,Xe=y.anisotropy>0,N=y.clearcoat>0,D=y.dispersion>0,Y=y.iridescence>0,ee=y.sheen>0,le=y.transmission>0,te=Xe&&!!y.anisotropyMap,Ue=N&&!!y.clearcoatMap,_e=N&&!!y.clearcoatNormalMap,Ie=N&&!!y.clearcoatRoughnessMap,De=Y&&!!y.iridescenceMap,he=Y&&!!y.iridescenceThicknessMap,Ce=ee&&!!y.sheenColorMap,Ge=ee&&!!y.sheenRoughnessMap,Ne=!!y.specularMap,Ee=!!y.specularColorMap,qe=!!y.specularIntensityMap,V=le&&!!y.transmissionMap,me=le&&!!y.thicknessMap,Me=!!y.gradientMap,we=!!y.alphaMap,de=y.alphaTest>0,ce=!!y.alphaHash,Le=!!y.extensions;let je=Fi;y.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(je=i.toneMapping);const ft={shaderID:H,shaderType:y.type,shaderName:y.name,vertexShader:G,fragmentShader:J,defines:y.defines,customVertexShaderID:ue,customFragmentShaderID:B,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:h,batching:ye,batchingColor:ye&&R._colorsTexture!==null,instancing:be,instancingColor:be&&R.instanceColor!==null,instancingMorph:be&&R.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:X===null?i.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:hs,alphaToCoverage:!!y.alphaToCoverage,map:ze,matcap:Qe,envMap:k,envMapMode:k&&F.mapping,envMapCubeUVHeight:O,aoMap:ae,lightMap:re,bumpMap:se,normalMap:ie,displacementMap:d&&ve,emissiveMap:fe,normalMapObjectSpace:ie&&y.normalMapType===Lp,normalMapTangentSpace:ie&&y.normalMapType===mu,metalnessMap:xe,roughnessMap:$e,anisotropy:Xe,anisotropyMap:te,clearcoat:N,clearcoatMap:Ue,clearcoatNormalMap:_e,clearcoatRoughnessMap:Ie,dispersion:D,iridescence:Y,iridescenceMap:De,iridescenceThicknessMap:he,sheen:ee,sheenColorMap:Ce,sheenRoughnessMap:Ge,specularMap:Ne,specularColorMap:Ee,specularIntensityMap:qe,transmission:le,transmissionMap:V,thicknessMap:me,gradientMap:Me,opaque:y.transparent===!1&&y.blending===ss&&y.alphaToCoverage===!1,alphaMap:we,alphaTest:de,alphaHash:ce,combine:y.combine,mapUv:ze&&v(y.map.channel),aoMapUv:ae&&v(y.aoMap.channel),lightMapUv:re&&v(y.lightMap.channel),bumpMapUv:se&&v(y.bumpMap.channel),normalMapUv:ie&&v(y.normalMap.channel),displacementMapUv:ve&&v(y.displacementMap.channel),emissiveMapUv:fe&&v(y.emissiveMap.channel),metalnessMapUv:xe&&v(y.metalnessMap.channel),roughnessMapUv:$e&&v(y.roughnessMap.channel),anisotropyMapUv:te&&v(y.anisotropyMap.channel),clearcoatMapUv:Ue&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:_e&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:he&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&v(y.sheenRoughnessMap.channel),specularMapUv:Ne&&v(y.specularMap.channel),specularColorMapUv:Ee&&v(y.specularColorMap.channel),specularIntensityMapUv:qe&&v(y.specularIntensityMap.channel),transmissionMapUv:V&&v(y.transmissionMap.channel),thicknessMapUv:me&&v(y.thicknessMap.channel),alphaMapUv:we&&v(y.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ie||Xe),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!U.attributes.uv&&(ze||we),fog:!!I,useFog:y.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ne,skinning:R.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:j,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:je,decodeVideoTexture:ze&&y.map.isVideoTexture===!0&&nt.getTransfer(y.map.colorSpace)===lt,decodeVideoTextureEmissive:fe&&y.emissiveMap.isVideoTexture===!0&&nt.getTransfer(y.emissiveMap.colorSpace)===lt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===gn,flipSided:y.side===Yt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Le&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&y.extensions.multiDraw===!0||ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ft.vertexUv1s=l.has(1),ft.vertexUv2s=l.has(2),ft.vertexUv3s=l.has(3),l.clear(),ft}function p(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const P in y.defines)S.push(P),S.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(E(S,y),M(S,y),S.push(i.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function E(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function M(y,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),y.push(a.mask)}function b(y){const S=m[y.type];let P;if(S){const x=ei[S];P=bm.clone(x.uniforms)}else P=y.uniforms;return P}function _(y,S){let P;for(let x=0,R=u.length;x<R;x++){const I=u[x];if(I.cacheKey===S){P=I,++P.usedTimes;break}}return P===void 0&&(P=new Ax(i,S,y,s),u.push(P)),P}function T(y){if(--y.usedTimes===0){const S=u.indexOf(y);u[S]=u[u.length-1],u.pop(),y.destroy()}}function C(y){c.remove(y)}function w(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:b,acquireProgram:_,releaseProgram:T,releaseShaderCache:C,programs:u,dispose:w}}function Dx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Lx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ah(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ch(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(f,d,h,m,v,g){let p=i[e];return p===void 0?(p={id:f.id,object:f,geometry:d,material:h,groupOrder:m,renderOrder:f.renderOrder,z:v,group:g},i[e]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=h,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=v,p.group=g),e++,p}function a(f,d,h,m,v,g){const p=o(f,d,h,m,v,g);h.transmission>0?n.push(p):h.transparent===!0?r.push(p):t.push(p)}function c(f,d,h,m,v,g){const p=o(f,d,h,m,v,g);h.transmission>0?n.unshift(p):h.transparent===!0?r.unshift(p):t.unshift(p)}function l(f,d){t.length>1&&t.sort(f||Lx),n.length>1&&n.sort(d||ah),r.length>1&&r.sort(d||ah)}function u(){for(let f=e,d=i.length;f<d;f++){const h=i[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function Ux(){let i=new WeakMap;function e(n,r){const s=i.get(n);let o;return s===void 0?(o=new ch,i.set(n,[o])):r>=s.length?(o=new ch,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Nx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new Fe};break;case"SpotLight":t={position:new z,direction:new z,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function Fx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Ox=0;function kx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Bx(i){const e=new Nx,t=Fx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);const r=new z,s=new Ye,o=new Ye;function a(l){let u=0,f=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let h=0,m=0,v=0,g=0,p=0,E=0,M=0,b=0,_=0,T=0,C=0;l.sort(kx);for(let y=0,S=l.length;y<S;y++){const P=l[y],x=P.color,R=P.intensity,I=P.distance,U=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=x.r*R,f+=x.g*R,d+=x.b*R;else if(P.isLightProbe){for(let A=0;A<9;A++)n.probe[A].addScaledVector(P.sh.coefficients[A],R);C++}else if(P.isDirectionalLight){const A=e.get(P);if(A.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const F=P.shadow,O=t.get(P);O.shadowIntensity=F.intensity,O.shadowBias=F.bias,O.shadowNormalBias=F.normalBias,O.shadowRadius=F.radius,O.shadowMapSize=F.mapSize,n.directionalShadow[h]=O,n.directionalShadowMap[h]=U,n.directionalShadowMatrix[h]=P.shadow.matrix,E++}n.directional[h]=A,h++}else if(P.isSpotLight){const A=e.get(P);A.position.setFromMatrixPosition(P.matrixWorld),A.color.copy(x).multiplyScalar(R),A.distance=I,A.coneCos=Math.cos(P.angle),A.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),A.decay=P.decay,n.spot[v]=A;const F=P.shadow;if(P.map&&(n.spotLightMap[_]=P.map,_++,F.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[v]=F.matrix,P.castShadow){const O=t.get(P);O.shadowIntensity=F.intensity,O.shadowBias=F.bias,O.shadowNormalBias=F.normalBias,O.shadowRadius=F.radius,O.shadowMapSize=F.mapSize,n.spotShadow[v]=O,n.spotShadowMap[v]=U,b++}v++}else if(P.isRectAreaLight){const A=e.get(P);A.color.copy(x).multiplyScalar(R),A.halfWidth.set(P.width*.5,0,0),A.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=A,g++}else if(P.isPointLight){const A=e.get(P);if(A.color.copy(P.color).multiplyScalar(P.intensity),A.distance=P.distance,A.decay=P.decay,P.castShadow){const F=P.shadow,O=t.get(P);O.shadowIntensity=F.intensity,O.shadowBias=F.bias,O.shadowNormalBias=F.normalBias,O.shadowRadius=F.radius,O.shadowMapSize=F.mapSize,O.shadowCameraNear=F.camera.near,O.shadowCameraFar=F.camera.far,n.pointShadow[m]=O,n.pointShadowMap[m]=U,n.pointShadowMatrix[m]=P.shadow.matrix,M++}n.point[m]=A,m++}else if(P.isHemisphereLight){const A=e.get(P);A.skyColor.copy(P.color).multiplyScalar(R),A.groundColor.copy(P.groundColor).multiplyScalar(R),n.hemi[p]=A,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;const w=n.hash;(w.directionalLength!==h||w.pointLength!==m||w.spotLength!==v||w.rectAreaLength!==g||w.hemiLength!==p||w.numDirectionalShadows!==E||w.numPointShadows!==M||w.numSpotShadows!==b||w.numSpotMaps!==_||w.numLightProbes!==C)&&(n.directional.length=h,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=b+_-T,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,w.directionalLength=h,w.pointLength=m,w.spotLength=v,w.rectAreaLength=g,w.hemiLength=p,w.numDirectionalShadows=E,w.numPointShadows=M,w.numSpotShadows=b,w.numSpotMaps=_,w.numLightProbes=C,n.version=Ox++)}function c(l,u){let f=0,d=0,h=0,m=0,v=0;const g=u.matrixWorldInverse;for(let p=0,E=l.length;p<E;p++){const M=l[p];if(M.isDirectionalLight){const b=n.directional[f];b.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(g),f++}else if(M.isSpotLight){const b=n.spot[h];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(g),h++}else if(M.isRectAreaLight){const b=n.rectArea[m];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),o.identity(),s.copy(M.matrixWorld),s.premultiply(g),o.extractRotation(s),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),m++}else if(M.isPointLight){const b=n.point[d];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){const b=n.hemi[v];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:n}}function lh(i){const e=new Bx(i),t=[],n=[];function r(u){l.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function zx(i){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new lh(i),e.set(r,[a])):s>=o.length?(a=new lh(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Vx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hx=`uniform sampler2D shadow_pass;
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
}`;function Gx(i,e,t){let n=new Mu;const r=new ge,s=new ge,o=new mt,a=new dg({depthPacking:Dp}),c=new pg,l={},u=t.maxTextureSize,f={[zi]:Yt,[Yt]:zi,[gn]:gn},d=new Bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:Vx,fragmentShader:Hx}),h=d.clone();h.defines.HORIZONTAL_PASS=1;const m=new at;m.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new gt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ou;let p=this.type;this.render=function(T,C,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;const y=i.getRenderTarget(),S=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),x=i.state;x.setBlending(Ni),x.buffers.depth.getReversed()===!0?x.buffers.color.setClear(0,0,0,0):x.buffers.color.setClear(1,1,1,1),x.buffers.depth.setTest(!0),x.setScissorTest(!1);const R=p!==pi&&this.type===pi,I=p===pi&&this.type!==pi;for(let U=0,A=T.length;U<A;U++){const F=T[U],O=F.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);const H=O.getFrameExtents();if(r.multiply(H),s.copy(O.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/H.x),r.x=s.x*H.x,O.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/H.y),r.y=s.y*H.y,O.mapSize.y=s.y)),O.map===null||R===!0||I===!0){const K=this.type!==pi?{minFilter:vn,magFilter:vn}:{};O.map!==null&&O.map.dispose(),O.map=new dr(r.x,r.y,K),O.map.texture.name=F.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();const q=O.getViewportCount();for(let K=0;K<q;K++){const j=O.getViewport(K);o.set(s.x*j.x,s.y*j.y,s.x*j.z,s.y*j.w),x.viewport(o),O.updateMatrices(F,K),n=O.getFrustum(),b(C,w,O.camera,F,this.type)}O.isPointLightShadow!==!0&&this.type===pi&&E(O,w),O.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(y,S,P)};function E(T,C){const w=e.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,h.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new dr(r.x,r.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(C,null,w,d,v,null),h.uniforms.shadow_pass.value=T.mapPass.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(C,null,w,h,v,null)}function M(T,C,w,y){let S=null;const P=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)S=P;else if(S=w.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const x=S.uuid,R=C.uuid;let I=l[x];I===void 0&&(I={},l[x]=I);let U=I[R];U===void 0&&(U=S.clone(),I[R]=U,C.addEventListener("dispose",_)),S=U}if(S.visible=C.visible,S.wireframe=C.wireframe,y===pi?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:f[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,w.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const x=i.properties.get(S);x.light=w}return S}function b(T,C,w,y,S){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===pi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);const R=e.update(T),I=T.material;if(Array.isArray(I)){const U=R.groups;for(let A=0,F=U.length;A<F;A++){const O=U[A],H=I[O.materialIndex];if(H&&H.visible){const q=M(T,H,y,S);T.onBeforeShadow(i,T,C,w,R,q,O),i.renderBufferDirect(w,null,R,q,T,O),T.onAfterShadow(i,T,C,w,R,q,O)}}}else if(I.visible){const U=M(T,I,y,S);T.onBeforeShadow(i,T,C,w,R,U,null),i.renderBufferDirect(w,null,R,U,T,null),T.onAfterShadow(i,T,C,w,R,U,null)}}const x=T.children;for(let R=0,I=x.length;R<I;R++)b(x[R],C,w,y,S)}function _(T){T.target.removeEventListener("dispose",_);for(const w in l){const y=l[w],S=T.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}const Wx={[jc]:Yc,[qc]:Zc,[Jc]:Qc,[ls]:Kc,[Yc]:jc,[Zc]:qc,[Qc]:Jc,[Kc]:ls};function Xx(i,e){function t(){let V=!1;const me=new mt;let Me=null;const we=new mt(0,0,0,0);return{setMask:function(de){Me!==de&&!V&&(i.colorMask(de,de,de,de),Me=de)},setLocked:function(de){V=de},setClear:function(de,ce,Le,je,ft){ft===!0&&(de*=je,ce*=je,Le*=je),me.set(de,ce,Le,je),we.equals(me)===!1&&(i.clearColor(de,ce,Le,je),we.copy(me))},reset:function(){V=!1,Me=null,we.set(-1,0,0,0)}}}function n(){let V=!1,me=!1,Me=null,we=null,de=null;return{setReversed:function(ce){if(me!==ce){const Le=e.get("EXT_clip_control");ce?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),me=ce;const je=de;de=null,this.setClear(je)}},getReversed:function(){return me},setTest:function(ce){ce?X(i.DEPTH_TEST):ne(i.DEPTH_TEST)},setMask:function(ce){Me!==ce&&!V&&(i.depthMask(ce),Me=ce)},setFunc:function(ce){if(me&&(ce=Wx[ce]),we!==ce){switch(ce){case jc:i.depthFunc(i.NEVER);break;case Yc:i.depthFunc(i.ALWAYS);break;case qc:i.depthFunc(i.LESS);break;case ls:i.depthFunc(i.LEQUAL);break;case Jc:i.depthFunc(i.EQUAL);break;case Kc:i.depthFunc(i.GEQUAL);break;case Zc:i.depthFunc(i.GREATER);break;case Qc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=ce}},setLocked:function(ce){V=ce},setClear:function(ce){de!==ce&&(me&&(ce=1-ce),i.clearDepth(ce),de=ce)},reset:function(){V=!1,Me=null,we=null,de=null,me=!1}}}function r(){let V=!1,me=null,Me=null,we=null,de=null,ce=null,Le=null,je=null,ft=null;return{setTest:function(rt){V||(rt?X(i.STENCIL_TEST):ne(i.STENCIL_TEST))},setMask:function(rt){me!==rt&&!V&&(i.stencilMask(rt),me=rt)},setFunc:function(rt,ci,qn){(Me!==rt||we!==ci||de!==qn)&&(i.stencilFunc(rt,ci,qn),Me=rt,we=ci,de=qn)},setOp:function(rt,ci,qn){(ce!==rt||Le!==ci||je!==qn)&&(i.stencilOp(rt,ci,qn),ce=rt,Le=ci,je=qn)},setLocked:function(rt){V=rt},setClear:function(rt){ft!==rt&&(i.clearStencil(rt),ft=rt)},reset:function(){V=!1,me=null,Me=null,we=null,de=null,ce=null,Le=null,je=null,ft=null}}}const s=new t,o=new n,a=new r,c=new WeakMap,l=new WeakMap;let u={},f={},d=new WeakMap,h=[],m=null,v=!1,g=null,p=null,E=null,M=null,b=null,_=null,T=null,C=new Fe(0,0,0),w=0,y=!1,S=null,P=null,x=null,R=null,I=null;const U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let A=!1,F=0;const O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(O)[1]),A=F>=1):O.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),A=F>=2);let H=null,q={};const K=i.getParameter(i.SCISSOR_BOX),j=i.getParameter(i.VIEWPORT),G=new mt().fromArray(K),J=new mt().fromArray(j);function ue(V,me,Me,we){const de=new Uint8Array(4),ce=i.createTexture();i.bindTexture(V,ce),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<Me;Le++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,we,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(me+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return ce}const B={};B[i.TEXTURE_2D]=ue(i.TEXTURE_2D,i.TEXTURE_2D,1),B[i.TEXTURE_CUBE_MAP]=ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[i.TEXTURE_2D_ARRAY]=ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),B[i.TEXTURE_3D]=ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),X(i.DEPTH_TEST),o.setFunc(ls),se(!1),ie(Ju),X(i.CULL_FACE),ae(Ni);function X(V){u[V]!==!0&&(i.enable(V),u[V]=!0)}function ne(V){u[V]!==!1&&(i.disable(V),u[V]=!1)}function be(V,me){return f[V]!==me?(i.bindFramebuffer(V,me),f[V]=me,V===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=me),V===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=me),!0):!1}function ye(V,me){let Me=h,we=!1;if(V){Me=d.get(me),Me===void 0&&(Me=[],d.set(me,Me));const de=V.textures;if(Me.length!==de.length||Me[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,Le=de.length;ce<Le;ce++)Me[ce]=i.COLOR_ATTACHMENT0+ce;Me.length=de.length,we=!0}}else Me[0]!==i.BACK&&(Me[0]=i.BACK,we=!0);we&&i.drawBuffers(Me)}function ze(V){return m!==V?(i.useProgram(V),m=V,!0):!1}const Qe={[or]:i.FUNC_ADD,[ip]:i.FUNC_SUBTRACT,[rp]:i.FUNC_REVERSE_SUBTRACT};Qe[sp]=i.MIN,Qe[op]=i.MAX;const k={[ap]:i.ZERO,[cp]:i.ONE,[lp]:i.SRC_COLOR,[Xc]:i.SRC_ALPHA,[mp]:i.SRC_ALPHA_SATURATE,[dp]:i.DST_COLOR,[fp]:i.DST_ALPHA,[up]:i.ONE_MINUS_SRC_COLOR,[$c]:i.ONE_MINUS_SRC_ALPHA,[pp]:i.ONE_MINUS_DST_COLOR,[hp]:i.ONE_MINUS_DST_ALPHA,[gp]:i.CONSTANT_COLOR,[_p]:i.ONE_MINUS_CONSTANT_COLOR,[vp]:i.CONSTANT_ALPHA,[xp]:i.ONE_MINUS_CONSTANT_ALPHA};function ae(V,me,Me,we,de,ce,Le,je,ft,rt){if(V===Ni){v===!0&&(ne(i.BLEND),v=!1);return}if(v===!1&&(X(i.BLEND),v=!0),V!==np){if(V!==g||rt!==y){if((p!==or||b!==or)&&(i.blendEquation(i.FUNC_ADD),p=or,b=or),rt)switch(V){case ss:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ea:i.blendFunc(i.ONE,i.ONE);break;case Ku:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ea:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ku:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}E=null,M=null,_=null,T=null,C.set(0,0,0),w=0,g=V,y=rt}return}de=de||me,ce=ce||Me,Le=Le||we,(me!==p||de!==b)&&(i.blendEquationSeparate(Qe[me],Qe[de]),p=me,b=de),(Me!==E||we!==M||ce!==_||Le!==T)&&(i.blendFuncSeparate(k[Me],k[we],k[ce],k[Le]),E=Me,M=we,_=ce,T=Le),(je.equals(C)===!1||ft!==w)&&(i.blendColor(je.r,je.g,je.b,ft),C.copy(je),w=ft),g=V,y=!1}function re(V,me){V.side===gn?ne(i.CULL_FACE):X(i.CULL_FACE);let Me=V.side===Yt;me&&(Me=!Me),se(Me),V.blending===ss&&V.transparent===!1?ae(Ni):ae(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),s.setMask(V.colorWrite);const we=V.stencilWrite;a.setTest(we),we&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),fe(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?X(i.SAMPLE_ALPHA_TO_COVERAGE):ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function se(V){S!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),S=V)}function ie(V){V!==Q0?(X(i.CULL_FACE),V!==P&&(V===Ju?i.cullFace(i.BACK):V===ep?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ne(i.CULL_FACE),P=V}function ve(V){V!==x&&(A&&i.lineWidth(V),x=V)}function fe(V,me,Me){V?(X(i.POLYGON_OFFSET_FILL),(R!==me||I!==Me)&&(i.polygonOffset(me,Me),R=me,I=Me)):ne(i.POLYGON_OFFSET_FILL)}function xe(V){V?X(i.SCISSOR_TEST):ne(i.SCISSOR_TEST)}function $e(V){V===void 0&&(V=i.TEXTURE0+U-1),H!==V&&(i.activeTexture(V),H=V)}function Xe(V,me,Me){Me===void 0&&(H===null?Me=i.TEXTURE0+U-1:Me=H);let we=q[Me];we===void 0&&(we={type:void 0,texture:void 0},q[Me]=we),(we.type!==V||we.texture!==me)&&(H!==Me&&(i.activeTexture(Me),H=Me),i.bindTexture(V,me||B[V]),we.type=V,we.texture=me)}function N(){const V=q[H];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function D(){try{i.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Y(){try{i.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ee(){try{i.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function le(){try{i.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function te(){try{i.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ue(){try{i.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function _e(){try{i.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ie(){try{i.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function De(){try{i.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function he(){try{i.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ce(V){G.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),G.copy(V))}function Ge(V){J.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),J.copy(V))}function Ne(V,me){let Me=l.get(me);Me===void 0&&(Me=new WeakMap,l.set(me,Me));let we=Me.get(V);we===void 0&&(we=i.getUniformBlockIndex(me,V.name),Me.set(V,we))}function Ee(V,me){const we=l.get(me).get(V);c.get(me)!==we&&(i.uniformBlockBinding(me,we,V.__bindingPointIndex),c.set(me,we))}function qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},H=null,q={},f={},d=new WeakMap,h=[],m=null,v=!1,g=null,p=null,E=null,M=null,b=null,_=null,T=null,C=new Fe(0,0,0),w=0,y=!1,S=null,P=null,x=null,R=null,I=null,G.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:X,disable:ne,bindFramebuffer:be,drawBuffers:ye,useProgram:ze,setBlending:ae,setMaterial:re,setFlipSided:se,setCullFace:ie,setLineWidth:ve,setPolygonOffset:fe,setScissorTest:xe,activeTexture:$e,bindTexture:Xe,unbindTexture:N,compressedTexImage2D:D,compressedTexImage3D:Y,texImage2D:De,texImage3D:he,updateUBOMapping:Ne,uniformBlockBinding:Ee,texStorage2D:_e,texStorage3D:Ie,texSubImage2D:ee,texSubImage3D:le,compressedTexSubImage2D:te,compressedTexSubImage3D:Ue,scissor:Ce,viewport:Ge,reset:qe}}function $x(i,e,t,n,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ge,u=new WeakMap;let f;const d=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(N,D){return h?new OffscreenCanvas(N,D):Aa("canvas")}function v(N,D,Y){let ee=1;const le=Xe(N);if((le.width>Y||le.height>Y)&&(ee=Y/Math.max(le.width,le.height)),ee<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const te=Math.floor(ee*le.width),Ue=Math.floor(ee*le.height);f===void 0&&(f=m(te,Ue));const _e=D?m(te,Ue):f;return _e.width=te,_e.height=Ue,_e.getContext("2d").drawImage(N,0,0,te,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+te+"x"+Ue+")."),_e}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),N;return N}function g(N){return N.generateMipmaps}function p(N){i.generateMipmap(N)}function E(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(N,D,Y,ee,le=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let te=D;if(D===i.RED&&(Y===i.FLOAT&&(te=i.R32F),Y===i.HALF_FLOAT&&(te=i.R16F),Y===i.UNSIGNED_BYTE&&(te=i.R8)),D===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(te=i.R8UI),Y===i.UNSIGNED_SHORT&&(te=i.R16UI),Y===i.UNSIGNED_INT&&(te=i.R32UI),Y===i.BYTE&&(te=i.R8I),Y===i.SHORT&&(te=i.R16I),Y===i.INT&&(te=i.R32I)),D===i.RG&&(Y===i.FLOAT&&(te=i.RG32F),Y===i.HALF_FLOAT&&(te=i.RG16F),Y===i.UNSIGNED_BYTE&&(te=i.RG8)),D===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(te=i.RG8UI),Y===i.UNSIGNED_SHORT&&(te=i.RG16UI),Y===i.UNSIGNED_INT&&(te=i.RG32UI),Y===i.BYTE&&(te=i.RG8I),Y===i.SHORT&&(te=i.RG16I),Y===i.INT&&(te=i.RG32I)),D===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(te=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(te=i.RGB16UI),Y===i.UNSIGNED_INT&&(te=i.RGB32UI),Y===i.BYTE&&(te=i.RGB8I),Y===i.SHORT&&(te=i.RGB16I),Y===i.INT&&(te=i.RGB32I)),D===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),Y===i.UNSIGNED_INT&&(te=i.RGBA32UI),Y===i.BYTE&&(te=i.RGBA8I),Y===i.SHORT&&(te=i.RGBA16I),Y===i.INT&&(te=i.RGBA32I)),D===i.RGB&&(Y===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),D===i.RGBA){const Ue=le?Ta:nt.getTransfer(ee);Y===i.FLOAT&&(te=i.RGBA32F),Y===i.HALF_FLOAT&&(te=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(te=Ue===lt?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function b(N,D){let Y;return N?D===null||D===hr||D===to?Y=i.DEPTH24_STENCIL8:D===Wn?Y=i.DEPTH32F_STENCIL8:D===eo&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===hr||D===to?Y=i.DEPTH_COMPONENT24:D===Wn?Y=i.DEPTH_COMPONENT32F:D===eo&&(Y=i.DEPTH_COMPONENT16),Y}function _(N,D){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==vn&&N.minFilter!==Gn?Math.log2(Math.max(D.width,D.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?D.mipmaps.length:1}function T(N){const D=N.target;D.removeEventListener("dispose",T),w(D),D.isVideoTexture&&u.delete(D)}function C(N){const D=N.target;D.removeEventListener("dispose",C),S(D)}function w(N){const D=n.get(N);if(D.__webglInit===void 0)return;const Y=N.source,ee=d.get(Y);if(ee){const le=ee[D.__cacheKey];le.usedTimes--,le.usedTimes===0&&y(N),Object.keys(ee).length===0&&d.delete(Y)}n.remove(N)}function y(N){const D=n.get(N);i.deleteTexture(D.__webglTexture);const Y=N.source,ee=d.get(Y);delete ee[D.__cacheKey],o.memory.textures--}function S(N){const D=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(D.__webglFramebuffer[ee]))for(let le=0;le<D.__webglFramebuffer[ee].length;le++)i.deleteFramebuffer(D.__webglFramebuffer[ee][le]);else i.deleteFramebuffer(D.__webglFramebuffer[ee]);D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer[ee])}else{if(Array.isArray(D.__webglFramebuffer))for(let ee=0;ee<D.__webglFramebuffer.length;ee++)i.deleteFramebuffer(D.__webglFramebuffer[ee]);else i.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&i.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let ee=0;ee<D.__webglColorRenderbuffer.length;ee++)D.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(D.__webglColorRenderbuffer[ee]);D.__webglDepthRenderbuffer&&i.deleteRenderbuffer(D.__webglDepthRenderbuffer)}const Y=N.textures;for(let ee=0,le=Y.length;ee<le;ee++){const te=n.get(Y[ee]);te.__webglTexture&&(i.deleteTexture(te.__webglTexture),o.memory.textures--),n.remove(Y[ee])}n.remove(N)}let P=0;function x(){P=0}function R(){const N=P;return N>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+r.maxTextures),P+=1,N}function I(N){const D=[];return D.push(N.wrapS),D.push(N.wrapT),D.push(N.wrapR||0),D.push(N.magFilter),D.push(N.minFilter),D.push(N.anisotropy),D.push(N.internalFormat),D.push(N.format),D.push(N.type),D.push(N.generateMipmaps),D.push(N.premultiplyAlpha),D.push(N.flipY),D.push(N.unpackAlignment),D.push(N.colorSpace),D.join()}function U(N,D){const Y=n.get(N);if(N.isVideoTexture&&xe(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&Y.__version!==N.version){const ee=N.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(Y,N,D);return}}else N.isExternalTexture&&(Y.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+D)}function A(N,D){const Y=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Y.__version!==N.version){B(Y,N,D);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+D)}function F(N,D){const Y=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Y.__version!==N.version){B(Y,N,D);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+D)}function O(N,D){const Y=n.get(N);if(N.version>0&&Y.__version!==N.version){X(Y,N,D);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+D)}const H={[nl]:i.REPEAT,[cr]:i.CLAMP_TO_EDGE,[il]:i.MIRRORED_REPEAT},q={[vn]:i.NEAREST,[Pp]:i.NEAREST_MIPMAP_NEAREST,[Co]:i.NEAREST_MIPMAP_LINEAR,[Gn]:i.LINEAR,[$a]:i.LINEAR_MIPMAP_NEAREST,[lr]:i.LINEAR_MIPMAP_LINEAR},K={[Up]:i.NEVER,[zp]:i.ALWAYS,[Np]:i.LESS,[Wh]:i.LEQUAL,[Fp]:i.EQUAL,[Bp]:i.GEQUAL,[Op]:i.GREATER,[kp]:i.NOTEQUAL};function j(N,D){if(D.type===Wn&&e.has("OES_texture_float_linear")===!1&&(D.magFilter===Gn||D.magFilter===$a||D.magFilter===Co||D.magFilter===lr||D.minFilter===Gn||D.minFilter===$a||D.minFilter===Co||D.minFilter===lr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,H[D.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,H[D.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,H[D.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,q[D.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,q[D.minFilter]),D.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,K[D.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===vn||D.minFilter!==Co&&D.minFilter!==lr||D.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||n.get(D).__currentAnisotropy){const Y=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,r.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy}}}function G(N,D){let Y=!1;N.__webglInit===void 0&&(N.__webglInit=!0,D.addEventListener("dispose",T));const ee=D.source;let le=d.get(ee);le===void 0&&(le={},d.set(ee,le));const te=I(D);if(te!==N.__cacheKey){le[te]===void 0&&(le[te]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),le[te].usedTimes++;const Ue=le[N.__cacheKey];Ue!==void 0&&(le[N.__cacheKey].usedTimes--,Ue.usedTimes===0&&y(D)),N.__cacheKey=te,N.__webglTexture=le[te].texture}return Y}function J(N,D,Y){return Math.floor(Math.floor(N/Y)/D)}function ue(N,D,Y,ee){const te=N.updateRanges;if(te.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,D.width,D.height,Y,ee,D.data);else{te.sort((he,Ce)=>he.start-Ce.start);let Ue=0;for(let he=1;he<te.length;he++){const Ce=te[Ue],Ge=te[he],Ne=Ce.start+Ce.count,Ee=J(Ge.start,D.width,4),qe=J(Ce.start,D.width,4);Ge.start<=Ne+1&&Ee===qe&&J(Ge.start+Ge.count-1,D.width,4)===Ee?Ce.count=Math.max(Ce.count,Ge.start+Ge.count-Ce.start):(++Ue,te[Ue]=Ge)}te.length=Ue+1;const _e=i.getParameter(i.UNPACK_ROW_LENGTH),Ie=i.getParameter(i.UNPACK_SKIP_PIXELS),De=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,D.width);for(let he=0,Ce=te.length;he<Ce;he++){const Ge=te[he],Ne=Math.floor(Ge.start/4),Ee=Math.ceil(Ge.count/4),qe=Ne%D.width,V=Math.floor(Ne/D.width),me=Ee,Me=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,qe),i.pixelStorei(i.UNPACK_SKIP_ROWS,V),t.texSubImage2D(i.TEXTURE_2D,0,qe,V,me,Me,Y,ee,D.data)}N.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,_e),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ie),i.pixelStorei(i.UNPACK_SKIP_ROWS,De)}}function B(N,D,Y){let ee=i.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),D.isData3DTexture&&(ee=i.TEXTURE_3D);const le=G(N,D),te=D.source;t.bindTexture(ee,N.__webglTexture,i.TEXTURE0+Y);const Ue=n.get(te);if(te.version!==Ue.__version||le===!0){t.activeTexture(i.TEXTURE0+Y);const _e=nt.getPrimaries(nt.workingColorSpace),Ie=D.colorSpace===Di?null:nt.getPrimaries(D.colorSpace),De=D.colorSpace===Di||_e===Ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let he=v(D.image,!1,r.maxTextureSize);he=$e(D,he);const Ce=s.convert(D.format,D.colorSpace),Ge=s.convert(D.type);let Ne=M(D.internalFormat,Ce,Ge,D.colorSpace,D.isVideoTexture);j(ee,D);let Ee;const qe=D.mipmaps,V=D.isVideoTexture!==!0,me=Ue.__version===void 0||le===!0,Me=te.dataReady,we=_(D,he);if(D.isDepthTexture)Ne=b(D.format===io,D.type),me&&(V?t.texStorage2D(i.TEXTURE_2D,1,Ne,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,Ne,he.width,he.height,0,Ce,Ge,null));else if(D.isDataTexture)if(qe.length>0){V&&me&&t.texStorage2D(i.TEXTURE_2D,we,Ne,qe[0].width,qe[0].height);for(let de=0,ce=qe.length;de<ce;de++)Ee=qe[de],V?Me&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Ee.width,Ee.height,Ce,Ge,Ee.data):t.texImage2D(i.TEXTURE_2D,de,Ne,Ee.width,Ee.height,0,Ce,Ge,Ee.data);D.generateMipmaps=!1}else V?(me&&t.texStorage2D(i.TEXTURE_2D,we,Ne,he.width,he.height),Me&&ue(D,he,Ce,Ge)):t.texImage2D(i.TEXTURE_2D,0,Ne,he.width,he.height,0,Ce,Ge,he.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){V&&me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,Ne,qe[0].width,qe[0].height,he.depth);for(let de=0,ce=qe.length;de<ce;de++)if(Ee=qe[de],D.format!==Pn)if(Ce!==null)if(V){if(Me)if(D.layerUpdates.size>0){const Le=Bf(Ee.width,Ee.height,D.format,D.type);for(const je of D.layerUpdates){const ft=Ee.data.subarray(je*Le/Ee.data.BYTES_PER_ELEMENT,(je+1)*Le/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,je,Ee.width,Ee.height,1,Ce,ft)}D.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,Ee.width,Ee.height,he.depth,Ce,Ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,Ne,Ee.width,Ee.height,he.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?Me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,Ee.width,Ee.height,he.depth,Ce,Ge,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,Ne,Ee.width,Ee.height,he.depth,0,Ce,Ge,Ee.data)}else{V&&me&&t.texStorage2D(i.TEXTURE_2D,we,Ne,qe[0].width,qe[0].height);for(let de=0,ce=qe.length;de<ce;de++)Ee=qe[de],D.format!==Pn?Ce!==null?V?Me&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,Ee.width,Ee.height,Ce,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,de,Ne,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?Me&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Ee.width,Ee.height,Ce,Ge,Ee.data):t.texImage2D(i.TEXTURE_2D,de,Ne,Ee.width,Ee.height,0,Ce,Ge,Ee.data)}else if(D.isDataArrayTexture)if(V){if(me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,Ne,he.width,he.height,he.depth),Me)if(D.layerUpdates.size>0){const de=Bf(he.width,he.height,D.format,D.type);for(const ce of D.layerUpdates){const Le=he.data.subarray(ce*de/he.data.BYTES_PER_ELEMENT,(ce+1)*de/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ce,he.width,he.height,1,Ce,Ge,Le)}D.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Ce,Ge,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ne,he.width,he.height,he.depth,0,Ce,Ge,he.data);else if(D.isData3DTexture)V?(me&&t.texStorage3D(i.TEXTURE_3D,we,Ne,he.width,he.height,he.depth),Me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Ce,Ge,he.data)):t.texImage3D(i.TEXTURE_3D,0,Ne,he.width,he.height,he.depth,0,Ce,Ge,he.data);else if(D.isFramebufferTexture){if(me)if(V)t.texStorage2D(i.TEXTURE_2D,we,Ne,he.width,he.height);else{let de=he.width,ce=he.height;for(let Le=0;Le<we;Le++)t.texImage2D(i.TEXTURE_2D,Le,Ne,de,ce,0,Ce,Ge,null),de>>=1,ce>>=1}}else if(qe.length>0){if(V&&me){const de=Xe(qe[0]);t.texStorage2D(i.TEXTURE_2D,we,Ne,de.width,de.height)}for(let de=0,ce=qe.length;de<ce;de++)Ee=qe[de],V?Me&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Ce,Ge,Ee):t.texImage2D(i.TEXTURE_2D,de,Ne,Ce,Ge,Ee);D.generateMipmaps=!1}else if(V){if(me){const de=Xe(he);t.texStorage2D(i.TEXTURE_2D,we,Ne,de.width,de.height)}Me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ce,Ge,he)}else t.texImage2D(i.TEXTURE_2D,0,Ne,Ce,Ge,he);g(D)&&p(ee),Ue.__version=te.version,D.onUpdate&&D.onUpdate(D)}N.__version=D.version}function X(N,D,Y){if(D.image.length!==6)return;const ee=G(N,D),le=D.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+Y);const te=n.get(le);if(le.version!==te.__version||ee===!0){t.activeTexture(i.TEXTURE0+Y);const Ue=nt.getPrimaries(nt.workingColorSpace),_e=D.colorSpace===Di?null:nt.getPrimaries(D.colorSpace),Ie=D.colorSpace===Di||Ue===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);const De=D.isCompressedTexture||D.image[0].isCompressedTexture,he=D.image[0]&&D.image[0].isDataTexture,Ce=[];for(let ce=0;ce<6;ce++)!De&&!he?Ce[ce]=v(D.image[ce],!0,r.maxCubemapSize):Ce[ce]=he?D.image[ce].image:D.image[ce],Ce[ce]=$e(D,Ce[ce]);const Ge=Ce[0],Ne=s.convert(D.format,D.colorSpace),Ee=s.convert(D.type),qe=M(D.internalFormat,Ne,Ee,D.colorSpace),V=D.isVideoTexture!==!0,me=te.__version===void 0||ee===!0,Me=le.dataReady;let we=_(D,Ge);j(i.TEXTURE_CUBE_MAP,D);let de;if(De){V&&me&&t.texStorage2D(i.TEXTURE_CUBE_MAP,we,qe,Ge.width,Ge.height);for(let ce=0;ce<6;ce++){de=Ce[ce].mipmaps;for(let Le=0;Le<de.length;Le++){const je=de[Le];D.format!==Pn?Ne!==null?V?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Le,0,0,je.width,je.height,Ne,je.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Le,qe,je.width,je.height,0,je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Le,0,0,je.width,je.height,Ne,Ee,je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Le,qe,je.width,je.height,0,Ne,Ee,je.data)}}}else{if(de=D.mipmaps,V&&me){de.length>0&&we++;const ce=Xe(Ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,we,qe,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(he){V?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Ce[ce].width,Ce[ce].height,Ne,Ee,Ce[ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,qe,Ce[ce].width,Ce[ce].height,0,Ne,Ee,Ce[ce].data);for(let Le=0;Le<de.length;Le++){const ft=de[Le].image[ce].image;V?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Le+1,0,0,ft.width,ft.height,Ne,Ee,ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Le+1,qe,ft.width,ft.height,0,Ne,Ee,ft.data)}}else{V?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Ne,Ee,Ce[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,qe,Ne,Ee,Ce[ce]);for(let Le=0;Le<de.length;Le++){const je=de[Le];V?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Le+1,0,0,Ne,Ee,je.image[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Le+1,qe,Ne,Ee,je.image[ce])}}}g(D)&&p(i.TEXTURE_CUBE_MAP),te.__version=le.version,D.onUpdate&&D.onUpdate(D)}N.__version=D.version}function ne(N,D,Y,ee,le,te){const Ue=s.convert(Y.format,Y.colorSpace),_e=s.convert(Y.type),Ie=M(Y.internalFormat,Ue,_e,Y.colorSpace),De=n.get(D),he=n.get(Y);if(he.__renderTarget=D,!De.__hasExternalTextures){const Ce=Math.max(1,D.width>>te),Ge=Math.max(1,D.height>>te);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,te,Ie,Ce,Ge,D.depth,0,Ue,_e,null):t.texImage2D(le,te,Ie,Ce,Ge,0,Ue,_e,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),fe(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,le,he.__webglTexture,0,ve(D)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,le,he.__webglTexture,te),t.bindFramebuffer(i.FRAMEBUFFER,null)}function be(N,D,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,N),D.depthBuffer){const ee=D.depthTexture,le=ee&&ee.isDepthTexture?ee.type:null,te=b(D.stencilBuffer,le),Ue=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=ve(D);fe(D)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e,te,D.width,D.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,te,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,te,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ue,i.RENDERBUFFER,N)}else{const ee=D.textures;for(let le=0;le<ee.length;le++){const te=ee[le],Ue=s.convert(te.format,te.colorSpace),_e=s.convert(te.type),Ie=M(te.internalFormat,Ue,_e,te.colorSpace),De=ve(D);Y&&fe(D)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,De,Ie,D.width,D.height):fe(D)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De,Ie,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,Ie,D.width,D.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ye(N,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ee=n.get(D.depthTexture);ee.__renderTarget=D,(!ee.__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),U(D.depthTexture,0);const le=ee.__webglTexture,te=ve(D);if(D.depthTexture.format===no)fe(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0);else if(D.depthTexture.format===io)fe(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function ze(N){const D=n.get(N),Y=N.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==N.depthTexture){const ee=N.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),ee){const le=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,ee.removeEventListener("dispose",le)};ee.addEventListener("dispose",le),D.__depthDisposeCallback=le}D.__boundDepthTexture=ee}if(N.depthTexture&&!D.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");const ee=N.texture.mipmaps;ee&&ee.length>0?ye(D.__webglFramebuffer[0],N):ye(D.__webglFramebuffer,N)}else if(Y){D.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[ee]),D.__webglDepthbuffer[ee]===void 0)D.__webglDepthbuffer[ee]=i.createRenderbuffer(),be(D.__webglDepthbuffer[ee],N,!1);else{const le=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=D.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,te)}}else{const ee=N.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=i.createRenderbuffer(),be(D.__webglDepthbuffer,N,!1);else{const le=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=D.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,te)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(N,D,Y){const ee=n.get(N);D!==void 0&&ne(ee.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&ze(N)}function k(N){const D=N.texture,Y=n.get(N),ee=n.get(D);N.addEventListener("dispose",C);const le=N.textures,te=N.isWebGLCubeRenderTarget===!0,Ue=le.length>1;if(Ue||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=D.version,o.memory.textures++),te){Y.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(D.mipmaps&&D.mipmaps.length>0){Y.__webglFramebuffer[_e]=[];for(let Ie=0;Ie<D.mipmaps.length;Ie++)Y.__webglFramebuffer[_e][Ie]=i.createFramebuffer()}else Y.__webglFramebuffer[_e]=i.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){Y.__webglFramebuffer=[];for(let _e=0;_e<D.mipmaps.length;_e++)Y.__webglFramebuffer[_e]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Ue)for(let _e=0,Ie=le.length;_e<Ie;_e++){const De=n.get(le[_e]);De.__webglTexture===void 0&&(De.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&fe(N)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let _e=0;_e<le.length;_e++){const Ie=le[_e];Y.__webglColorRenderbuffer[_e]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[_e]);const De=s.convert(Ie.format,Ie.colorSpace),he=s.convert(Ie.type),Ce=M(Ie.internalFormat,De,he,Ie.colorSpace,N.isXRRenderTarget===!0),Ge=ve(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge,Ce,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,Y.__webglColorRenderbuffer[_e])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),be(Y.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(te){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),j(i.TEXTURE_CUBE_MAP,D);for(let _e=0;_e<6;_e++)if(D.mipmaps&&D.mipmaps.length>0)for(let Ie=0;Ie<D.mipmaps.length;Ie++)ne(Y.__webglFramebuffer[_e][Ie],N,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ie);else ne(Y.__webglFramebuffer[_e],N,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);g(D)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let _e=0,Ie=le.length;_e<Ie;_e++){const De=le[_e],he=n.get(De);let Ce=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Ce=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ce,he.__webglTexture),j(Ce,De),ne(Y.__webglFramebuffer,N,De,i.COLOR_ATTACHMENT0+_e,Ce,0),g(De)&&p(Ce)}t.unbindTexture()}else{let _e=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(_e=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(_e,ee.__webglTexture),j(_e,D),D.mipmaps&&D.mipmaps.length>0)for(let Ie=0;Ie<D.mipmaps.length;Ie++)ne(Y.__webglFramebuffer[Ie],N,D,i.COLOR_ATTACHMENT0,_e,Ie);else ne(Y.__webglFramebuffer,N,D,i.COLOR_ATTACHMENT0,_e,0);g(D)&&p(_e),t.unbindTexture()}N.depthBuffer&&ze(N)}function ae(N){const D=N.textures;for(let Y=0,ee=D.length;Y<ee;Y++){const le=D[Y];if(g(le)){const te=E(N),Ue=n.get(le).__webglTexture;t.bindTexture(te,Ue),p(te),t.unbindTexture()}}}const re=[],se=[];function ie(N){if(N.samples>0){if(fe(N)===!1){const D=N.textures,Y=N.width,ee=N.height;let le=i.COLOR_BUFFER_BIT;const te=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ue=n.get(N),_e=D.length>1;if(_e)for(let De=0;De<D.length;De++)t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);const Ie=N.texture.mipmaps;Ie&&Ie.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let De=0;De<D.length;De++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),_e){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[De]);const he=n.get(D[De]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,he,0)}i.blitFramebuffer(0,0,Y,ee,0,0,Y,ee,le,i.NEAREST),c===!0&&(re.length=0,se.length=0,re.push(i.COLOR_ATTACHMENT0+De),N.depthBuffer&&N.resolveDepthBuffer===!1&&(re.push(te),se.push(te),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,se)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_e)for(let De=0;De<D.length;De++){t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[De]);const he=n.get(D[De]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,he,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){const D=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[D])}}}function ve(N){return Math.min(r.maxSamples,N.samples)}function fe(N){const D=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function xe(N){const D=o.render.frame;u.get(N)!==D&&(u.set(N,D),N.update())}function $e(N,D){const Y=N.colorSpace,ee=N.format,le=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Y!==hs&&Y!==Di&&(nt.getTransfer(Y)===lt?(ee!==Pn||le!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),D}function Xe(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=R,this.resetTextureUnits=x,this.setTexture2D=U,this.setTexture2DArray=A,this.setTexture3D=F,this.setTextureCube=O,this.rebindTextures=Qe,this.setupRenderTarget=k,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=fe}function jx(i,e){function t(n,r=Di){let s;const o=nt.getTransfer(r);if(n===ii)return i.UNSIGNED_BYTE;if(n===lu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Oh)return i.BYTE;if(n===kh)return i.SHORT;if(n===eo)return i.UNSIGNED_SHORT;if(n===cu)return i.INT;if(n===hr)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===vo)return i.HALF_FLOAT;if(n===Vh)return i.ALPHA;if(n===Hh)return i.RGB;if(n===Pn)return i.RGBA;if(n===no)return i.DEPTH_COMPONENT;if(n===io)return i.DEPTH_STENCIL;if(n===fu)return i.RED;if(n===hu)return i.RED_INTEGER;if(n===Gh)return i.RG;if(n===du)return i.RG_INTEGER;if(n===pu)return i.RGBA_INTEGER;if(n===oa||n===aa||n===ca||n===la)if(o===lt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===oa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===aa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ca)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===la)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===oa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===aa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ca)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===la)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rl||n===sl||n===ol||n===al)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===rl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ol)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===al)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cl||n===ll||n===ul)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===cl||n===ll)return o===lt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ul)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===fl||n===hl||n===dl||n===pl||n===ml||n===gl||n===_l||n===vl||n===xl||n===yl||n===Ml||n===Sl||n===bl||n===El)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===fl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ml)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_l)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ml)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===El)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tl||n===Cl||n===Al)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Tl)return o===lt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Cl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Al)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wl||n===Rl||n===Pl||n===Il)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===wl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Rl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Il)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===to?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Yx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qx=`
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

}`;class Jx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new od(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Bt({vertexShader:Yx,fragmentShader:qx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gt(new si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Kx extends vs{constructor(e,t){super();const n=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,d=null,h=null,m=null;const v=typeof XRWebGLBinding<"u",g=new Jx,p={},E=t.getContextAttributes();let M=null,b=null;const _=[],T=[],C=new ge;let w=null;const y=new pn;y.viewport=new mt;const S=new pn;S.viewport=new mt;const P=[y,S],x=new vg;let R=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let X=_[B];return X===void 0&&(X=new dc,_[B]=X),X.getTargetRaySpace()},this.getControllerGrip=function(B){let X=_[B];return X===void 0&&(X=new dc,_[B]=X),X.getGripSpace()},this.getHand=function(B){let X=_[B];return X===void 0&&(X=new dc,_[B]=X),X.getHandSpace()};function U(B){const X=T.indexOf(B.inputSource);if(X===-1)return;const ne=_[X];ne!==void 0&&(ne.update(B.inputSource,B.frame,l||o),ne.dispatchEvent({type:B.type,data:B.inputSource}))}function A(){r.removeEventListener("select",U),r.removeEventListener("selectstart",U),r.removeEventListener("selectend",U),r.removeEventListener("squeeze",U),r.removeEventListener("squeezestart",U),r.removeEventListener("squeezeend",U),r.removeEventListener("end",A),r.removeEventListener("inputsourceschange",F);for(let B=0;B<_.length;B++){const X=T[B];X!==null&&(T[B]=null,_[B].disconnect(X))}R=null,I=null,g.reset();for(const B in p)delete p[B];e.setRenderTarget(M),h=null,d=null,f=null,r=null,b=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){s=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(B){if(r=B,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("squeeze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",A),r.addEventListener("inputsourceschange",F),E.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,be=null,ye=null;E.depth&&(ye=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=E.stencil?io:no,be=E.stencil?to:hr);const ze={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(ze),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new dr(d.textureWidth,d.textureHeight,{format:Pn,type:ii,depthTexture:new sd(d.textureWidth,d.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ne={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,ne),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),b=new dr(h.framebufferWidth,h.framebufferHeight,{format:Pn,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),ue.setContext(r),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function F(B){for(let X=0;X<B.removed.length;X++){const ne=B.removed[X],be=T.indexOf(ne);be>=0&&(T[be]=null,_[be].disconnect(ne))}for(let X=0;X<B.added.length;X++){const ne=B.added[X];let be=T.indexOf(ne);if(be===-1){for(let ze=0;ze<_.length;ze++)if(ze>=T.length){T.push(ne),be=ze;break}else if(T[ze]===null){T[ze]=ne,be=ze;break}if(be===-1)break}const ye=_[be];ye&&ye.connect(ne)}}const O=new z,H=new z;function q(B,X,ne){O.setFromMatrixPosition(X.matrixWorld),H.setFromMatrixPosition(ne.matrixWorld);const be=O.distanceTo(H),ye=X.projectionMatrix.elements,ze=ne.projectionMatrix.elements,Qe=ye[14]/(ye[10]-1),k=ye[14]/(ye[10]+1),ae=(ye[9]+1)/ye[5],re=(ye[9]-1)/ye[5],se=(ye[8]-1)/ye[0],ie=(ze[8]+1)/ze[0],ve=Qe*se,fe=Qe*ie,xe=be/(-se+ie),$e=xe*-se;if(X.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX($e),B.translateZ(xe),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),ye[10]===-1)B.projectionMatrix.copy(X.projectionMatrix),B.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{const Xe=Qe+xe,N=k+xe,D=ve-$e,Y=fe+(be-$e),ee=ae*k/N*Xe,le=re*k/N*Xe;B.projectionMatrix.makePerspective(D,Y,ee,le,Xe,N),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function K(B,X){X===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(X.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(r===null)return;let X=B.near,ne=B.far;g.texture!==null&&(g.depthNear>0&&(X=g.depthNear),g.depthFar>0&&(ne=g.depthFar)),x.near=S.near=y.near=X,x.far=S.far=y.far=ne,(R!==x.near||I!==x.far)&&(r.updateRenderState({depthNear:x.near,depthFar:x.far}),R=x.near,I=x.far),x.layers.mask=B.layers.mask|6,y.layers.mask=x.layers.mask&3,S.layers.mask=x.layers.mask&5;const be=B.parent,ye=x.cameras;K(x,be);for(let ze=0;ze<ye.length;ze++)K(ye[ze],be);ye.length===2?q(x,y,S):x.projectionMatrix.copy(y.projectionMatrix),j(B,x,be)};function j(B,X,ne){ne===null?B.matrix.copy(X.matrixWorld):(B.matrix.copy(ne.matrixWorld),B.matrix.invert(),B.matrix.multiply(X.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(X.projectionMatrix),B.projectionMatrixInverse.copy(X.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=ro*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&h===null))return c},this.setFoveation=function(B){c=B,d!==null&&(d.fixedFoveation=B),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=B)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(x)},this.getCameraTexture=function(B){return p[B]};let G=null;function J(B,X){if(u=X.getViewerPose(l||o),m=X,u!==null){const ne=u.views;h!==null&&(e.setRenderTargetFramebuffer(b,h.framebuffer),e.setRenderTarget(b));let be=!1;ne.length!==x.cameras.length&&(x.cameras.length=0,be=!0);for(let k=0;k<ne.length;k++){const ae=ne[k];let re=null;if(h!==null)re=h.getViewport(ae);else{const ie=f.getViewSubImage(d,ae);re=ie.viewport,k===0&&(e.setRenderTargetTextures(b,ie.colorTexture,ie.depthStencilTexture),e.setRenderTarget(b))}let se=P[k];se===void 0&&(se=new pn,se.layers.enable(k),se.viewport=new mt,P[k]=se),se.matrix.fromArray(ae.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(ae.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(re.x,re.y,re.width,re.height),k===0&&(x.matrix.copy(se.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),be===!0&&x.cameras.push(se)}const ye=r.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){f=n.getBinding();const k=f.getDepthInformation(ne[0]);k&&k.isValid&&k.texture&&g.init(k,r.renderState)}if(ye&&ye.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let k=0;k<ne.length;k++){const ae=ne[k].camera;if(ae){let re=p[ae];re||(re=new od,p[ae]=re);const se=f.getCameraImage(ae);re.sourceTexture=se}}}}for(let ne=0;ne<_.length;ne++){const be=T[ne],ye=_[ne];be!==null&&ye!==void 0&&ye.update(be,X,l||o)}G&&G(B,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),m=null}const ue=new Sd;ue.setAnimationLoop(J),this.setAnimationLoop=function(B){G=B},this.dispose=function(){}}}const Zi=new qt,Zx=new Ye;function Qx(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Kh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,E,M,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),f(g,p)):p.isMeshPhongMaterial?(s(g,p),u(g,p)):p.isMeshStandardMaterial?(s(g,p),d(g,p),p.isMeshPhysicalMaterial&&h(g,p,b)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),v(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,E,M):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Yt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Yt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const E=e.get(p),M=E.envMap,b=E.envMapRotation;M&&(g.envMap.value=M,Zi.copy(b),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),g.envMapRotation.value.setFromMatrix4(Zx.makeRotationFromEuler(Zi)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,E,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*E,g.scale.value=M*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function h(g,p,E){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Yt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const E=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function ey(i,e,t,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,M){const b=M.program;n.uniformBlockBinding(E,b)}function l(E,M){let b=r[E.id];b===void 0&&(m(E),b=u(E),r[E.id]=b,E.addEventListener("dispose",g));const _=M.program;n.updateUBOMapping(E,_);const T=e.render.frame;s[E.id]!==T&&(d(E),s[E.id]=T)}function u(E){const M=f();E.__bindingPointIndex=M;const b=i.createBuffer(),_=E.__size,T=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,_,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,b),b}function f(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){const M=r[E.id],b=E.uniforms,_=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,C=b.length;T<C;T++){const w=Array.isArray(b[T])?b[T]:[b[T]];for(let y=0,S=w.length;y<S;y++){const P=w[y];if(h(P,T,y,_)===!0){const x=P.__offset,R=Array.isArray(P.value)?P.value:[P.value];let I=0;for(let U=0;U<R.length;U++){const A=R[U],F=v(A);typeof A=="number"||typeof A=="boolean"?(P.__data[0]=A,i.bufferSubData(i.UNIFORM_BUFFER,x+I,P.__data)):A.isMatrix3?(P.__data[0]=A.elements[0],P.__data[1]=A.elements[1],P.__data[2]=A.elements[2],P.__data[3]=0,P.__data[4]=A.elements[3],P.__data[5]=A.elements[4],P.__data[6]=A.elements[5],P.__data[7]=0,P.__data[8]=A.elements[6],P.__data[9]=A.elements[7],P.__data[10]=A.elements[8],P.__data[11]=0):(A.toArray(P.__data,I),I+=F.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,x,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(E,M,b,_){const T=E.value,C=M+"_"+b;if(_[C]===void 0)return typeof T=="number"||typeof T=="boolean"?_[C]=T:_[C]=T.clone(),!0;{const w=_[C];if(typeof T=="number"||typeof T=="boolean"){if(w!==T)return _[C]=T,!0}else if(w.equals(T)===!1)return w.copy(T),!0}return!1}function m(E){const M=E.uniforms;let b=0;const _=16;for(let C=0,w=M.length;C<w;C++){const y=Array.isArray(M[C])?M[C]:[M[C]];for(let S=0,P=y.length;S<P;S++){const x=y[S],R=Array.isArray(x.value)?x.value:[x.value];for(let I=0,U=R.length;I<U;I++){const A=R[I],F=v(A),O=b%_,H=O%F.boundary,q=O+H;b+=H,q!==0&&_-q<F.storage&&(b+=_-q),x.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),x.__offset=b,b+=F.storage}}}const T=b%_;return T>0&&(b+=_-T),E.__size=b,E.__cache={},this}function v(E){const M={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(M.boundary=4,M.storage=4):E.isVector2?(M.boundary=8,M.storage=8):E.isVector3||E.isColor?(M.boundary=16,M.storage=12):E.isVector4?(M.boundary=16,M.storage=16):E.isMatrix3?(M.boundary=48,M.storage=48):E.isMatrix4?(M.boundary=64,M.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),M}function g(E){const M=E.target;M.removeEventListener("dispose",g);const b=o.indexOf(M.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function p(){for(const E in r)i.deleteBuffer(r[E]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}class ty{constructor(e={}){const{canvas:t=im(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const E=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let _=!1;this._outputColorSpace=tn;let T=0,C=0,w=null,y=-1,S=null;const P=new mt,x=new mt;let R=null;const I=new Fe(0);let U=0,A=t.width,F=t.height,O=1,H=null,q=null;const K=new mt(0,0,A,F),j=new mt(0,0,A,F);let G=!1;const J=new Mu;let ue=!1,B=!1;const X=new Ye,ne=new z,be=new mt,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ze=!1;function Qe(){return w===null?O:1}let k=n;function ae(L,W){return t.getContext(L,W)}try{const L={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${su}`),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",de,!1),k===null){const W="webgl2";if(k=ae(W,L),k===null)throw ae(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let re,se,ie,ve,fe,xe,$e,Xe,N,D,Y,ee,le,te,Ue,_e,Ie,De,he,Ce,Ge,Ne,Ee,qe;function V(){re=new fv(k),re.init(),Ne=new jx(k,re),se=new rv(k,re,e,Ne),ie=new Xx(k,re),se.reversedDepthBuffer&&d&&ie.buffers.depth.setReversed(!0),ve=new pv(k),fe=new Dx,xe=new $x(k,re,ie,fe,se,Ne,ve),$e=new ov(b),Xe=new uv(b),N=new yg(k),Ee=new nv(k,N),D=new hv(k,N,ve,Ee),Y=new gv(k,D,N,ve),he=new mv(k,se,xe),_e=new sv(fe),ee=new Ix(b,$e,Xe,re,se,Ee,_e),le=new Qx(b,fe),te=new Ux,Ue=new zx(re),De=new tv(b,$e,Xe,ie,Y,h,c),Ie=new Gx(b,Y,se),qe=new ey(k,ve,se,ie),Ce=new iv(k,re,ve),Ge=new dv(k,re,ve),ve.programs=ee.programs,b.capabilities=se,b.extensions=re,b.properties=fe,b.renderLists=te,b.shadowMap=Ie,b.state=ie,b.info=ve}V();const me=new Kx(b,k);this.xr=me,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const L=re.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=re.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(L){L!==void 0&&(O=L,this.setSize(A,F,!1))},this.getSize=function(L){return L.set(A,F)},this.setSize=function(L,W,Z=!0){if(me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}A=L,F=W,t.width=Math.floor(L*O),t.height=Math.floor(W*O),Z===!0&&(t.style.width=L+"px",t.style.height=W+"px"),this.setViewport(0,0,L,W)},this.getDrawingBufferSize=function(L){return L.set(A*O,F*O).floor()},this.setDrawingBufferSize=function(L,W,Z){A=L,F=W,O=Z,t.width=Math.floor(L*Z),t.height=Math.floor(W*Z),this.setViewport(0,0,L,W)},this.getCurrentViewport=function(L){return L.copy(P)},this.getViewport=function(L){return L.copy(K)},this.setViewport=function(L,W,Z,Q){L.isVector4?K.set(L.x,L.y,L.z,L.w):K.set(L,W,Z,Q),ie.viewport(P.copy(K).multiplyScalar(O).round())},this.getScissor=function(L){return L.copy(j)},this.setScissor=function(L,W,Z,Q){L.isVector4?j.set(L.x,L.y,L.z,L.w):j.set(L,W,Z,Q),ie.scissor(x.copy(j).multiplyScalar(O).round())},this.getScissorTest=function(){return G},this.setScissorTest=function(L){ie.setScissorTest(G=L)},this.setOpaqueSort=function(L){H=L},this.setTransparentSort=function(L){q=L},this.getClearColor=function(L){return L.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(L=!0,W=!0,Z=!0){let Q=0;if(L){let $=!1;if(w!==null){const pe=w.texture.format;$=pe===pu||pe===du||pe===hu}if($){const pe=w.texture.type,Te=pe===ii||pe===hr||pe===eo||pe===to||pe===lu||pe===uu,Pe=De.getClearColor(),Ae=De.getClearAlpha(),He=Pe.r,We=Pe.g,Be=Pe.b;Te?(m[0]=He,m[1]=We,m[2]=Be,m[3]=Ae,k.clearBufferuiv(k.COLOR,0,m)):(v[0]=He,v[1]=We,v[2]=Be,v[3]=Ae,k.clearBufferiv(k.COLOR,0,v))}else Q|=k.COLOR_BUFFER_BIT}W&&(Q|=k.DEPTH_BUFFER_BIT),Z&&(Q|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",de,!1),De.dispose(),te.dispose(),Ue.dispose(),fe.dispose(),$e.dispose(),Xe.dispose(),Y.dispose(),Ee.dispose(),qe.dispose(),ee.dispose(),me.dispose(),me.removeEventListener("sessionstart",qn),me.removeEventListener("sessionend",Wu),Xi.stop()};function Me(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;const L=ve.autoReset,W=Ie.enabled,Z=Ie.autoUpdate,Q=Ie.needsUpdate,$=Ie.type;V(),ve.autoReset=L,Ie.enabled=W,Ie.autoUpdate=Z,Ie.needsUpdate=Q,Ie.type=$}function de(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ce(L){const W=L.target;W.removeEventListener("dispose",ce),Le(W)}function Le(L){je(L),fe.remove(L)}function je(L){const W=fe.get(L).programs;W!==void 0&&(W.forEach(function(Z){ee.releaseProgram(Z)}),L.isShaderMaterial&&ee.releaseShaderCache(L))}this.renderBufferDirect=function(L,W,Z,Q,$,pe){W===null&&(W=ye);const Te=$.isMesh&&$.matrixWorld.determinant()<0,Pe=$0(L,W,Z,Q,$);ie.setMaterial(Q,Te);let Ae=Z.index,He=1;if(Q.wireframe===!0){if(Ae=D.getWireframeAttribute(Z),Ae===void 0)return;He=2}const We=Z.drawRange,Be=Z.attributes.position;let et=We.start*He,ct=(We.start+We.count)*He;pe!==null&&(et=Math.max(et,pe.start*He),ct=Math.min(ct,(pe.start+pe.count)*He)),Ae!==null?(et=Math.max(et,0),ct=Math.min(ct,Ae.count)):Be!=null&&(et=Math.max(et,0),ct=Math.min(ct,Be.count));const yt=ct-et;if(yt<0||yt===1/0)return;Ee.setup($,Q,Pe,Z,Ae);let ht,ut=Ce;if(Ae!==null&&(ht=N.get(Ae),ut=Ge,ut.setIndex(ht)),$.isMesh)Q.wireframe===!0?(ie.setLineWidth(Q.wireframeLinewidth*Qe()),ut.setMode(k.LINES)):ut.setMode(k.TRIANGLES);else if($.isLine){let Ve=Q.linewidth;Ve===void 0&&(Ve=1),ie.setLineWidth(Ve*Qe()),$.isLineSegments?ut.setMode(k.LINES):$.isLineLoop?ut.setMode(k.LINE_LOOP):ut.setMode(k.LINE_STRIP)}else $.isPoints?ut.setMode(k.POINTS):$.isSprite&&ut.setMode(k.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)so("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ut.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))ut.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const Ve=$._multiDrawStarts,_t=$._multiDrawCounts,tt=$._multiDrawCount,sn=Ae?N.get(Ae).bytesPerElement:1,Er=fe.get(Q).currentProgram.getUniforms();for(let on=0;on<tt;on++)Er.setValue(k,"_gl_DrawID",on),ut.render(Ve[on]/sn,_t[on])}else if($.isInstancedMesh)ut.renderInstances(et,yt,$.count);else if(Z.isInstancedBufferGeometry){const Ve=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,_t=Math.min(Z.instanceCount,Ve);ut.renderInstances(et,yt,_t)}else ut.render(et,yt)};function ft(L,W,Z){L.transparent===!0&&L.side===gn&&L.forceSinglePass===!1?(L.side=Yt,L.needsUpdate=!0,To(L,W,Z),L.side=zi,L.needsUpdate=!0,To(L,W,Z),L.side=gn):To(L,W,Z)}this.compile=function(L,W,Z=null){Z===null&&(Z=L),p=Ue.get(Z),p.init(W),M.push(p),Z.traverseVisible(function($){$.isLight&&$.layers.test(W.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),L!==Z&&L.traverseVisible(function($){$.isLight&&$.layers.test(W.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),p.setupLights();const Q=new Set;return L.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const pe=$.material;if(pe)if(Array.isArray(pe))for(let Te=0;Te<pe.length;Te++){const Pe=pe[Te];ft(Pe,Z,$),Q.add(Pe)}else ft(pe,Z,$),Q.add(pe)}),p=M.pop(),Q},this.compileAsync=function(L,W,Z=null){const Q=this.compile(L,W,Z);return new Promise($=>{function pe(){if(Q.forEach(function(Te){fe.get(Te).currentProgram.isReady()&&Q.delete(Te)}),Q.size===0){$(L);return}setTimeout(pe,10)}re.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let rt=null;function ci(L){rt&&rt(L)}function qn(){Xi.stop()}function Wu(){Xi.start()}const Xi=new Sd;Xi.setAnimationLoop(ci),typeof self<"u"&&Xi.setContext(self),this.setAnimationLoop=function(L){rt=L,me.setAnimationLoop(L),L===null?Xi.stop():Xi.start()},me.addEventListener("sessionstart",qn),me.addEventListener("sessionend",Wu),this.render=function(L,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(me.cameraAutoUpdate===!0&&me.updateCamera(W),W=me.getCamera()),L.isScene===!0&&L.onBeforeRender(b,L,W,w),p=Ue.get(L,M.length),p.init(W),M.push(p),X.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),J.setFromProjectionMatrix(X,ni,W.reversedDepth),B=this.localClippingEnabled,ue=_e.init(this.clippingPlanes,B),g=te.get(L,E.length),g.init(),E.push(g),me.enabled===!0&&me.isPresenting===!0){const pe=b.xr.getDepthSensingMesh();pe!==null&&Wa(pe,W,-1/0,b.sortObjects)}Wa(L,W,0,b.sortObjects),g.finish(),b.sortObjects===!0&&g.sort(H,q),ze=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,ze&&De.addToRenderList(g,L),this.info.render.frame++,ue===!0&&_e.beginShadows();const Z=p.state.shadowsArray;Ie.render(Z,L,W),ue===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset();const Q=g.opaque,$=g.transmissive;if(p.setupLights(),W.isArrayCamera){const pe=W.cameras;if($.length>0)for(let Te=0,Pe=pe.length;Te<Pe;Te++){const Ae=pe[Te];$u(Q,$,L,Ae)}ze&&De.render(L);for(let Te=0,Pe=pe.length;Te<Pe;Te++){const Ae=pe[Te];Xu(g,L,Ae,Ae.viewport)}}else $.length>0&&$u(Q,$,L,W),ze&&De.render(L),Xu(g,L,W);w!==null&&C===0&&(xe.updateMultisampleRenderTarget(w),xe.updateRenderTargetMipmap(w)),L.isScene===!0&&L.onAfterRender(b,L,W),Ee.resetDefaultState(),y=-1,S=null,M.pop(),M.length>0?(p=M[M.length-1],ue===!0&&_e.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?g=E[E.length-1]:g=null};function Wa(L,W,Z,Q){if(L.visible===!1)return;if(L.layers.test(W.layers)){if(L.isGroup)Z=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(W);else if(L.isLight)p.pushLight(L),L.castShadow&&p.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||J.intersectsSprite(L)){Q&&be.setFromMatrixPosition(L.matrixWorld).applyMatrix4(X);const Te=Y.update(L),Pe=L.material;Pe.visible&&g.push(L,Te,Pe,Z,be.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||J.intersectsObject(L))){const Te=Y.update(L),Pe=L.material;if(Q&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),be.copy(L.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),be.copy(Te.boundingSphere.center)),be.applyMatrix4(L.matrixWorld).applyMatrix4(X)),Array.isArray(Pe)){const Ae=Te.groups;for(let He=0,We=Ae.length;He<We;He++){const Be=Ae[He],et=Pe[Be.materialIndex];et&&et.visible&&g.push(L,Te,et,Z,be.z,Be)}}else Pe.visible&&g.push(L,Te,Pe,Z,be.z,null)}}const pe=L.children;for(let Te=0,Pe=pe.length;Te<Pe;Te++)Wa(pe[Te],W,Z,Q)}function Xu(L,W,Z,Q){const $=L.opaque,pe=L.transmissive,Te=L.transparent;p.setupLightsView(Z),ue===!0&&_e.setGlobalState(b.clippingPlanes,Z),Q&&ie.viewport(P.copy(Q)),$.length>0&&Eo($,W,Z),pe.length>0&&Eo(pe,W,Z),Te.length>0&&Eo(Te,W,Z),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function $u(L,W,Z,Q){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Q.id]===void 0&&(p.state.transmissionRenderTarget[Q.id]=new dr(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?vo:ii,minFilter:lr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));const pe=p.state.transmissionRenderTarget[Q.id],Te=Q.viewport||P;pe.setSize(Te.z*b.transmissionResolutionScale,Te.w*b.transmissionResolutionScale);const Pe=b.getRenderTarget(),Ae=b.getActiveCubeFace(),He=b.getActiveMipmapLevel();b.setRenderTarget(pe),b.getClearColor(I),U=b.getClearAlpha(),U<1&&b.setClearColor(16777215,.5),b.clear(),ze&&De.render(Z);const We=b.toneMapping;b.toneMapping=Fi;const Be=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),p.setupLightsView(Q),ue===!0&&_e.setGlobalState(b.clippingPlanes,Q),Eo(L,Z,Q),xe.updateMultisampleRenderTarget(pe),xe.updateRenderTargetMipmap(pe),re.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let ct=0,yt=W.length;ct<yt;ct++){const ht=W[ct],ut=ht.object,Ve=ht.geometry,_t=ht.material,tt=ht.group;if(_t.side===gn&&ut.layers.test(Q.layers)){const sn=_t.side;_t.side=Yt,_t.needsUpdate=!0,ju(ut,Z,Q,Ve,_t,tt),_t.side=sn,_t.needsUpdate=!0,et=!0}}et===!0&&(xe.updateMultisampleRenderTarget(pe),xe.updateRenderTargetMipmap(pe))}b.setRenderTarget(Pe,Ae,He),b.setClearColor(I,U),Be!==void 0&&(Q.viewport=Be),b.toneMapping=We}function Eo(L,W,Z){const Q=W.isScene===!0?W.overrideMaterial:null;for(let $=0,pe=L.length;$<pe;$++){const Te=L[$],Pe=Te.object,Ae=Te.geometry,He=Te.group;let We=Te.material;We.allowOverride===!0&&Q!==null&&(We=Q),Pe.layers.test(Z.layers)&&ju(Pe,W,Z,Ae,We,He)}}function ju(L,W,Z,Q,$,pe){L.onBeforeRender(b,W,Z,Q,$,pe),L.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),$.onBeforeRender(b,W,Z,Q,L,pe),$.transparent===!0&&$.side===gn&&$.forceSinglePass===!1?($.side=Yt,$.needsUpdate=!0,b.renderBufferDirect(Z,W,Q,$,L,pe),$.side=zi,$.needsUpdate=!0,b.renderBufferDirect(Z,W,Q,$,L,pe),$.side=gn):b.renderBufferDirect(Z,W,Q,$,L,pe),L.onAfterRender(b,W,Z,Q,$,pe)}function To(L,W,Z){W.isScene!==!0&&(W=ye);const Q=fe.get(L),$=p.state.lights,pe=p.state.shadowsArray,Te=$.state.version,Pe=ee.getParameters(L,$.state,pe,W,Z),Ae=ee.getProgramCacheKey(Pe);let He=Q.programs;Q.environment=L.isMeshStandardMaterial?W.environment:null,Q.fog=W.fog,Q.envMap=(L.isMeshStandardMaterial?Xe:$e).get(L.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&L.envMap===null?W.environmentRotation:L.envMapRotation,He===void 0&&(L.addEventListener("dispose",ce),He=new Map,Q.programs=He);let We=He.get(Ae);if(We!==void 0){if(Q.currentProgram===We&&Q.lightsStateVersion===Te)return qu(L,Pe),We}else Pe.uniforms=ee.getUniforms(L),L.onBeforeCompile(Pe,b),We=ee.acquireProgram(Pe,Ae),He.set(Ae,We),Q.uniforms=Pe.uniforms;const Be=Q.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Be.clippingPlanes=_e.uniform),qu(L,Pe),Q.needsLights=Y0(L),Q.lightsStateVersion=Te,Q.needsLights&&(Be.ambientLightColor.value=$.state.ambient,Be.lightProbe.value=$.state.probe,Be.directionalLights.value=$.state.directional,Be.directionalLightShadows.value=$.state.directionalShadow,Be.spotLights.value=$.state.spot,Be.spotLightShadows.value=$.state.spotShadow,Be.rectAreaLights.value=$.state.rectArea,Be.ltc_1.value=$.state.rectAreaLTC1,Be.ltc_2.value=$.state.rectAreaLTC2,Be.pointLights.value=$.state.point,Be.pointLightShadows.value=$.state.pointShadow,Be.hemisphereLights.value=$.state.hemi,Be.directionalShadowMap.value=$.state.directionalShadowMap,Be.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Be.spotShadowMap.value=$.state.spotShadowMap,Be.spotLightMatrix.value=$.state.spotLightMatrix,Be.spotLightMap.value=$.state.spotLightMap,Be.pointShadowMap.value=$.state.pointShadowMap,Be.pointShadowMatrix.value=$.state.pointShadowMatrix),Q.currentProgram=We,Q.uniformsList=null,We}function Yu(L){if(L.uniformsList===null){const W=L.currentProgram.getUniforms();L.uniformsList=ua.seqWithValue(W.seq,L.uniforms)}return L.uniformsList}function qu(L,W){const Z=fe.get(L);Z.outputColorSpace=W.outputColorSpace,Z.batching=W.batching,Z.batchingColor=W.batchingColor,Z.instancing=W.instancing,Z.instancingColor=W.instancingColor,Z.instancingMorph=W.instancingMorph,Z.skinning=W.skinning,Z.morphTargets=W.morphTargets,Z.morphNormals=W.morphNormals,Z.morphColors=W.morphColors,Z.morphTargetsCount=W.morphTargetsCount,Z.numClippingPlanes=W.numClippingPlanes,Z.numIntersection=W.numClipIntersection,Z.vertexAlphas=W.vertexAlphas,Z.vertexTangents=W.vertexTangents,Z.toneMapping=W.toneMapping}function $0(L,W,Z,Q,$){W.isScene!==!0&&(W=ye),xe.resetTextureUnits();const pe=W.fog,Te=Q.isMeshStandardMaterial?W.environment:null,Pe=w===null?b.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:hs,Ae=(Q.isMeshStandardMaterial?Xe:$e).get(Q.envMap||Te),He=Q.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,We=!!Z.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Be=!!Z.morphAttributes.position,et=!!Z.morphAttributes.normal,ct=!!Z.morphAttributes.color;let yt=Fi;Q.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(yt=b.toneMapping);const ht=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ut=ht!==void 0?ht.length:0,Ve=fe.get(Q),_t=p.state.lights;if(ue===!0&&(B===!0||L!==S)){const Gt=L===S&&Q.id===y;_e.setState(Q,L,Gt)}let tt=!1;Q.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==_t.state.version||Ve.outputColorSpace!==Pe||$.isBatchedMesh&&Ve.batching===!1||!$.isBatchedMesh&&Ve.batching===!0||$.isBatchedMesh&&Ve.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Ve.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Ve.instancing===!1||!$.isInstancedMesh&&Ve.instancing===!0||$.isSkinnedMesh&&Ve.skinning===!1||!$.isSkinnedMesh&&Ve.skinning===!0||$.isInstancedMesh&&Ve.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ve.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ve.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ve.instancingMorph===!1&&$.morphTexture!==null||Ve.envMap!==Ae||Q.fog===!0&&Ve.fog!==pe||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==_e.numPlanes||Ve.numIntersection!==_e.numIntersection)||Ve.vertexAlphas!==He||Ve.vertexTangents!==We||Ve.morphTargets!==Be||Ve.morphNormals!==et||Ve.morphColors!==ct||Ve.toneMapping!==yt||Ve.morphTargetsCount!==ut)&&(tt=!0):(tt=!0,Ve.__version=Q.version);let sn=Ve.currentProgram;tt===!0&&(sn=To(Q,W,$));let Er=!1,on=!1,bs=!1;const vt=sn.getUniforms(),bn=Ve.uniforms;if(ie.useProgram(sn.program)&&(Er=!0,on=!0,bs=!0),Q.id!==y&&(y=Q.id,on=!0),Er||S!==L){ie.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),vt.setValue(k,"projectionMatrix",L.projectionMatrix),vt.setValue(k,"viewMatrix",L.matrixWorldInverse);const Kt=vt.map.cameraPosition;Kt!==void 0&&Kt.setValue(k,ne.setFromMatrixPosition(L.matrixWorld)),se.logarithmicDepthBuffer&&vt.setValue(k,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&vt.setValue(k,"isOrthographic",L.isOrthographicCamera===!0),S!==L&&(S=L,on=!0,bs=!0)}if($.isSkinnedMesh){vt.setOptional(k,$,"bindMatrix"),vt.setOptional(k,$,"bindMatrixInverse");const Gt=$.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),vt.setValue(k,"boneTexture",Gt.boneTexture,xe))}$.isBatchedMesh&&(vt.setOptional(k,$,"batchingTexture"),vt.setValue(k,"batchingTexture",$._matricesTexture,xe),vt.setOptional(k,$,"batchingIdTexture"),vt.setValue(k,"batchingIdTexture",$._indirectTexture,xe),vt.setOptional(k,$,"batchingColorTexture"),$._colorsTexture!==null&&vt.setValue(k,"batchingColorTexture",$._colorsTexture,xe));const En=Z.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&he.update($,Z,sn),(on||Ve.receiveShadow!==$.receiveShadow)&&(Ve.receiveShadow=$.receiveShadow,vt.setValue(k,"receiveShadow",$.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(bn.envMap.value=Ae,bn.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&W.environment!==null&&(bn.envMapIntensity.value=W.environmentIntensity),on&&(vt.setValue(k,"toneMappingExposure",b.toneMappingExposure),Ve.needsLights&&j0(bn,bs),pe&&Q.fog===!0&&le.refreshFogUniforms(bn,pe),le.refreshMaterialUniforms(bn,Q,O,F,p.state.transmissionRenderTarget[L.id]),ua.upload(k,Yu(Ve),bn,xe)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(ua.upload(k,Yu(Ve),bn,xe),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&vt.setValue(k,"center",$.center),vt.setValue(k,"modelViewMatrix",$.modelViewMatrix),vt.setValue(k,"normalMatrix",$.normalMatrix),vt.setValue(k,"modelMatrix",$.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){const Gt=Q.uniformsGroups;for(let Kt=0,Xa=Gt.length;Kt<Xa;Kt++){const $i=Gt[Kt];qe.update($i,sn),qe.bind($i,sn)}}return sn}function j0(L,W){L.ambientLightColor.needsUpdate=W,L.lightProbe.needsUpdate=W,L.directionalLights.needsUpdate=W,L.directionalLightShadows.needsUpdate=W,L.pointLights.needsUpdate=W,L.pointLightShadows.needsUpdate=W,L.spotLights.needsUpdate=W,L.spotLightShadows.needsUpdate=W,L.rectAreaLights.needsUpdate=W,L.hemisphereLights.needsUpdate=W}function Y0(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(L,W,Z){const Q=fe.get(L);Q.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),fe.get(L.texture).__webglTexture=W,fe.get(L.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:Z,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,W){const Z=fe.get(L);Z.__webglFramebuffer=W,Z.__useDefaultFramebuffer=W===void 0};const q0=k.createFramebuffer();this.setRenderTarget=function(L,W=0,Z=0){w=L,T=W,C=Z;let Q=!0,$=null,pe=!1,Te=!1;if(L){const Ae=fe.get(L);if(Ae.__useDefaultFramebuffer!==void 0)ie.bindFramebuffer(k.FRAMEBUFFER,null),Q=!1;else if(Ae.__webglFramebuffer===void 0)xe.setupRenderTarget(L);else if(Ae.__hasExternalTextures)xe.rebindTextures(L,fe.get(L.texture).__webglTexture,fe.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const Be=L.depthTexture;if(Ae.__boundDepthTexture!==Be){if(Be!==null&&fe.has(Be)&&(L.width!==Be.image.width||L.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");xe.setupDepthRenderbuffer(L)}}const He=L.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Te=!0);const We=fe.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(We[W])?$=We[W][Z]:$=We[W],pe=!0):L.samples>0&&xe.useMultisampledRTT(L)===!1?$=fe.get(L).__webglMultisampledFramebuffer:Array.isArray(We)?$=We[Z]:$=We,P.copy(L.viewport),x.copy(L.scissor),R=L.scissorTest}else P.copy(K).multiplyScalar(O).floor(),x.copy(j).multiplyScalar(O).floor(),R=G;if(Z!==0&&($=q0),ie.bindFramebuffer(k.FRAMEBUFFER,$)&&Q&&ie.drawBuffers(L,$),ie.viewport(P),ie.scissor(x),ie.setScissorTest(R),pe){const Ae=fe.get(L.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ae.__webglTexture,Z)}else if(Te){const Ae=W;for(let He=0;He<L.textures.length;He++){const We=fe.get(L.textures[He]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+He,We.__webglTexture,Z,Ae)}}else if(L!==null&&Z!==0){const Ae=fe.get(L.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ae.__webglTexture,Z)}y=-1},this.readRenderTargetPixels=function(L,W,Z,Q,$,pe,Te,Pe=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=fe.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Te!==void 0&&(Ae=Ae[Te]),Ae){ie.bindFramebuffer(k.FRAMEBUFFER,Ae);try{const He=L.textures[Pe],We=He.format,Be=He.type;if(!se.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!se.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=L.width-Q&&Z>=0&&Z<=L.height-$&&(L.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Pe),k.readPixels(W,Z,Q,$,Ne.convert(We),Ne.convert(Be),pe))}finally{const He=w!==null?fe.get(w).__webglFramebuffer:null;ie.bindFramebuffer(k.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(L,W,Z,Q,$,pe,Te,Pe=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=fe.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Te!==void 0&&(Ae=Ae[Te]),Ae)if(W>=0&&W<=L.width-Q&&Z>=0&&Z<=L.height-$){ie.bindFramebuffer(k.FRAMEBUFFER,Ae);const He=L.textures[Pe],We=He.format,Be=He.type;if(!se.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!se.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const et=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,et),k.bufferData(k.PIXEL_PACK_BUFFER,pe.byteLength,k.STREAM_READ),L.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Pe),k.readPixels(W,Z,Q,$,Ne.convert(We),Ne.convert(Be),0);const ct=w!==null?fe.get(w).__webglFramebuffer:null;ie.bindFramebuffer(k.FRAMEBUFFER,ct);const yt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await rm(k,yt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,et),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,pe),k.deleteBuffer(et),k.deleteSync(yt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,W=null,Z=0){const Q=Math.pow(2,-Z),$=Math.floor(L.image.width*Q),pe=Math.floor(L.image.height*Q),Te=W!==null?W.x:0,Pe=W!==null?W.y:0;xe.setTexture2D(L,0),k.copyTexSubImage2D(k.TEXTURE_2D,Z,0,0,Te,Pe,$,pe),ie.unbindTexture()};const J0=k.createFramebuffer(),K0=k.createFramebuffer();this.copyTextureToTexture=function(L,W,Z=null,Q=null,$=0,pe=null){pe===null&&($!==0?(so("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pe=$,$=0):pe=0);let Te,Pe,Ae,He,We,Be,et,ct,yt;const ht=L.isCompressedTexture?L.mipmaps[pe]:L.image;if(Z!==null)Te=Z.max.x-Z.min.x,Pe=Z.max.y-Z.min.y,Ae=Z.isBox3?Z.max.z-Z.min.z:1,He=Z.min.x,We=Z.min.y,Be=Z.isBox3?Z.min.z:0;else{const En=Math.pow(2,-$);Te=Math.floor(ht.width*En),Pe=Math.floor(ht.height*En),L.isDataArrayTexture?Ae=ht.depth:L.isData3DTexture?Ae=Math.floor(ht.depth*En):Ae=1,He=0,We=0,Be=0}Q!==null?(et=Q.x,ct=Q.y,yt=Q.z):(et=0,ct=0,yt=0);const ut=Ne.convert(W.format),Ve=Ne.convert(W.type);let _t;W.isData3DTexture?(xe.setTexture3D(W,0),_t=k.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(xe.setTexture2DArray(W,0),_t=k.TEXTURE_2D_ARRAY):(xe.setTexture2D(W,0),_t=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,W.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,W.unpackAlignment);const tt=k.getParameter(k.UNPACK_ROW_LENGTH),sn=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Er=k.getParameter(k.UNPACK_SKIP_PIXELS),on=k.getParameter(k.UNPACK_SKIP_ROWS),bs=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,ht.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ht.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,He),k.pixelStorei(k.UNPACK_SKIP_ROWS,We),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Be);const vt=L.isDataArrayTexture||L.isData3DTexture,bn=W.isDataArrayTexture||W.isData3DTexture;if(L.isDepthTexture){const En=fe.get(L),Gt=fe.get(W),Kt=fe.get(En.__renderTarget),Xa=fe.get(Gt.__renderTarget);ie.bindFramebuffer(k.READ_FRAMEBUFFER,Kt.__webglFramebuffer),ie.bindFramebuffer(k.DRAW_FRAMEBUFFER,Xa.__webglFramebuffer);for(let $i=0;$i<Ae;$i++)vt&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,fe.get(L).__webglTexture,$,Be+$i),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,fe.get(W).__webglTexture,pe,yt+$i)),k.blitFramebuffer(He,We,Te,Pe,et,ct,Te,Pe,k.DEPTH_BUFFER_BIT,k.NEAREST);ie.bindFramebuffer(k.READ_FRAMEBUFFER,null),ie.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if($!==0||L.isRenderTargetTexture||fe.has(L)){const En=fe.get(L),Gt=fe.get(W);ie.bindFramebuffer(k.READ_FRAMEBUFFER,J0),ie.bindFramebuffer(k.DRAW_FRAMEBUFFER,K0);for(let Kt=0;Kt<Ae;Kt++)vt?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,En.__webglTexture,$,Be+Kt):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,En.__webglTexture,$),bn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Gt.__webglTexture,pe,yt+Kt):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Gt.__webglTexture,pe),$!==0?k.blitFramebuffer(He,We,Te,Pe,et,ct,Te,Pe,k.COLOR_BUFFER_BIT,k.NEAREST):bn?k.copyTexSubImage3D(_t,pe,et,ct,yt+Kt,He,We,Te,Pe):k.copyTexSubImage2D(_t,pe,et,ct,He,We,Te,Pe);ie.bindFramebuffer(k.READ_FRAMEBUFFER,null),ie.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else bn?L.isDataTexture||L.isData3DTexture?k.texSubImage3D(_t,pe,et,ct,yt,Te,Pe,Ae,ut,Ve,ht.data):W.isCompressedArrayTexture?k.compressedTexSubImage3D(_t,pe,et,ct,yt,Te,Pe,Ae,ut,ht.data):k.texSubImage3D(_t,pe,et,ct,yt,Te,Pe,Ae,ut,Ve,ht):L.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,pe,et,ct,Te,Pe,ut,Ve,ht.data):L.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,pe,et,ct,ht.width,ht.height,ut,ht.data):k.texSubImage2D(k.TEXTURE_2D,pe,et,ct,Te,Pe,ut,Ve,ht);k.pixelStorei(k.UNPACK_ROW_LENGTH,tt),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,sn),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Er),k.pixelStorei(k.UNPACK_SKIP_ROWS,on),k.pixelStorei(k.UNPACK_SKIP_IMAGES,bs),pe===0&&W.generateMipmaps&&k.generateMipmap(_t),ie.unbindTexture()},this.initRenderTarget=function(L){fe.get(L).__webglFramebuffer===void 0&&xe.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?xe.setTextureCube(L,0):L.isData3DTexture?xe.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?xe.setTexture2DArray(L,0):xe.setTexture2D(L,0),ie.unbindTexture()},this.resetState=function(){T=0,C=0,w=null,ie.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}}const Ct=(i=0,e=0,t=0)=>new z(i,e,t),Ri=(i,e,t)=>Ct(Math.sin(i)*e,t,Math.cos(i)*e),ms=Math.PI*2;function Fl(i){return()=>((i=Math.imul(i,1664525)+1013904223|0)>>>0)/4294967296}function ny(){const i=[],e=[],t=[];function n(o,a,c,l,u=null){const f=a.clone().sub(o).cross(c.clone().sub(o)).normalize();u&&f.dot(o.clone().sub(u))<0&&([a,c]=[c,a],f.negate());for(const d of[o,a,c])i.push(d.x,d.y,d.z),e.push(l.r,l.g,l.b),t.push(f.x,f.y,f.z)}function r(o,a,c,l){let u;const f=o.at(-1).clone().sub(o[0]).normalize(),d=f.clone().cross(Math.abs(f.x)<.9?Ct(1,0,0):Ct(0,0,1)).normalize(),h=f.clone().cross(d),m=Array.from({length:c},(v,g)=>d.clone().multiplyScalar(Math.cos(ms*g/c)).addScaledVector(h,Math.sin(ms*g/c)));for(let v=0;v<o.length;v++){const g=m.map(p=>o[v].clone().addScaledVector(p,a[v]));if(v)for(let p=0;p<c;p++){const E=(p+1)%c,M=l.clone().multiplyScalar((p%3===1?.82:1)*(v===1?.76:1));n(u[p],u[E],g[p],M),n(g[p],u[E],g[E],M)}u=g}}function s(){const o=new at;return o.setAttribute("position",new Oe(i,3)),o.setAttribute("normal",new Oe(t,3)),o.setAttribute("color",new Oe(e,3)),o.computeBoundingSphere(),o}return{face:n,stem:r,geometry:s}}const Ad=[[5469765,9612628],[4679494,8624209],[5732684,10727264],[7241546,11713385],[4612169,9217635],[5533242,9940293],[2637622,5731145],[3493441,7571544],[4546616,9611850],[4544049,8229702]],Ol=new ys(1,0),iy=Array.from({length:Ol.attributes.position.count},(i,e)=>Ct().fromBufferAttribute(Ol.attributes.position,e));Ol.dispose();function ry(i,e){const{face:t,stem:n,geometry:r}=ny(),s=Fl(i*2481+124),o=Fl(i*373+14916),[a,c]=Ad[i].map(d=>new Fe(d)),l=new Fe(i>=8?9794387:6771006),u=i>=6&&i<8;function f(d,h,m,v,g){const p=a.clone().lerp(c,g),E=s()*ms,M=iy.map(b=>b.clone().applyAxisAngle(Ct(0,1,0),E).multiply(Ct(h,m,v)).multiplyScalar(1+.12*Math.sin(23*b.x+39*b.y+5*b.z+E)).add(d));for(let b=0;b<M.length;b+=3){const _=M[b],T=M[b+1],C=M[b+2],w=((_.y+T.y+C.y)/3-d.y)/m,y=p.clone().lerp(c,Math.max(w,0)*.45).multiplyScalar((.88+s()*.16)*(.98+w*.28));if(t(_,T,C,y,d),e&&o()<.47&&w>-.55){const S=_.clone().lerp(T,.5).lerp(C,.23),P=S.clone().sub(d).multiplyScalar(.37),x=S.clone().add(P),R=Ct(h*(o()-.5),m*.29,v*(o()-.5)),I=S.clone().sub(R),U=S.clone().add(R),A=y.clone().lerp(c,.27);t(I,U,x,A,d)}}}if(i>=8){const d=i===8?.26:-.14,h=p=>Ct(d*p*p,p,.06*Math.sin(p*4)),m=e?14:3,v=Array.from({length:m+1},(p,E)=>h(.92*E/m-.014));n(v,v.map((p,E)=>E===0?.112:.074-.027*E/m+E%2*.007),e?7:4,l);const g=h(.898);for(let p=0;p<15;p++){const E=p*2.4,M=(1-.46*p/15)*(.92+s()*.21),b=.13+p/15*.09,_=.32-.24*p/15,T=a.clone().lerp(c,(p+s())/16);let C=g,w=g,y=g;const S=e?7:3;for(let P=1;P<=S;P++){const x=P/S,R=g.clone().add(Ri(E,M*x,b*x-_*x*x)),I=.185*Math.sin(x*Math.PI)**.72,U=Ri(E+Math.PI/2,I,0),A=R.clone().sub(U),F=R.clone().add(U);A.y-=I*.15,F.y-=I*.19;const O=T.clone().multiplyScalar(.64+.54*x);e?(P>1&&(t(C,y,A,O,g),t(y,w,F,O,g)),P<S&&(t(y,R,A,O,g),t(y,F,R,O,g))):(P>1&&t(C,w,A,O,g),P<S&&t(w,F,A,O,g)),C=A,w=F,y=R}}}else if(u){const d=i===6?.36:.48,h=Ct(.032,.79,-.02);n([Ct(0,-.035),h],[.073,.024],5,l);for(let m=0;m<6;m++){const v=d*[.82,1,.95,.85,.66,.38][m];f(Ri(m*1.4,.04,.308+m*.108),v,m===5?.166:.19,v*.93,.1+.087*m)}if(e)for(let m=0;m<14;m++){const v=m/14;f(Ri(m*2.4,d*.73*(1-.48*v),.26+.57*v),d*.49,.116,d*.44,.15+.44*v)}}else{const d=Ri(s()*ms,.105,.365);e?n([Ct(0,-.04),Ct(0,.045),d.clone().multiplyScalar(.53),d,Ct(.01,.69,0)],[.166,.107,.082,.078,.03],7,l):n([Ct(0,-.035),Ct(.02,.65,0)],[.108,.046],5,l);const h=[],m=[1,.93,.95,1.05,.82,1.07][i];for(let v=0;v<6;v++){const g=v*2.4+.18*s(),p=Ri(g,(.39+s()*.25)*m,.52+.16*s());if(e){const E=d.clone().lerp(p,.52);E.y-=.012+.08*s(),n([d,E,p],[.052,.036,.018],4,l)}else s();h.push([p,(.43+s()*.16)*m,.154+s()*.066,(.4+s()*.13)*m,.1+s()*.34])}h.push([Ct(0,.72,0),.64*m,.261,.68*m,.58]);for(const v of h)f(...v);if(e)for(let v=0;v<16;v++){const g=v*2.4,p=m*(.45+s()*.38),E=.52+s()*.33;f(Ri(g,p*(E>.753?.7:1),E),.19+s()*.16,.075+s()*.08,.25+s()*.09,.15+(E-.51)*1.9)}}return r()}function sy(){const i=[0,0,0],e=[1,1,1,.59],t=[];for(let r=0;r<2;r++)for(let s=0;s<10;s++){const o=Ri(s*ms/10,r?1:.24,0);i.push(o.x,0,o.z),e.push(1,1,1,r?0:.25);const a=1+s,c=1+(s+1)%10;r?t.push(a,a+10,c,c,a+10,c+10):t.push(0,a,c)}const n=new at;return n.setAttribute("position",new Oe(i,3)),n.setAttribute("color",new Oe(e,4)),n.setIndex(t),n}function oy(i,e,t){const n=new za({vertexColors:!0,side:gn});n.onBeforeCompile=l=>{l.vertexShader=`varying vec3 branchWS;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
branchWS=(instanceMatrix*vec4(position,1.)).xyz;`),l.fragmentShader=`varying vec3 branchWS;
`+l.fragmentShader.replace("#include <color_fragment>",`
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
    `)};const r=Ad.map(()=>[]),s=Ct(0,1,0),o=new co(sy(),new xs({color:1516825,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexColors:!0}),Math.max(1,e.length));o.frustumCulled=!1,o.name="Tree contact shade";for(const[l,u,f,d,h]of e){if(![l,u,f,d,h].every(Number.isFinite)||h<=0||d<=0)continue;const m=-u;if(Math.hypot(l-44.95,m-202.13)<.4||Math.hypot(l-37.45,m-236.63)<.4)continue;const v=Fl(Math.imul(Math.round(l*100),83492791)^Math.imul(Math.round(m*100),19349663)),g=v(),p=l>16&&l<184&&(m>180&&m<210||m>268&&m<294)?Math.floor(v()*6):d>8&&g<.068?8+(v()>.5?1:0):d>5&&g<.264?6+(v()>.5?1:0):Math.floor(v()*6),E=new Vt().setFromAxisAngle(s,v()*ms),M=p<6&&d>7.5?h*1.12:h,b=new Ye().compose(Ct(l,f,m),E,Ct(M,d,M*(.89+v()*.18))),_=Math.min(h*.53,1.3),T=new Ye().makeScale(_,1,_);if(t){const w=(y,S)=>_u.clamp((t(l+y,m+S)-t(l-y,m-S))*.5||0,-.2,.2);T.elements[1]=w(_,0),T.elements[9]=w(0,_)}T.setPosition(l,f+.052,m);const C=new Fe().setRGB(.86+v()*.29,.87+v()*.26,.77+v()*.34);r[p].push({x:l,z:m,matrix:b,shadow:T,tint:C,near:!1})}const a=[];for(const[l,u]of r.entries()){if(!u.length)continue;const f=[!1,!0].map(d=>{const h=new co(ry(l,d),n,u.length);return h.name="Danville grove "+l+(d?" near":" far"),h.castShadow=h.receiveShadow=!0,h.instanceMatrix.setUsage(es),h.frustumCulled=!1,i.add(h),h});a.push({rows:u,meshes:f})}i.add(o);function c(l,u){o.count=0;for(const{rows:f,meshes:d}of a){for(const h of d)h.count=0;for(const h of f){const m=(h.x-l)**2+(h.z-u)**2;if(m>262**2)continue;h.near=m<(h.near?66:59)**2;const v=d[h.near?1:0];v.setMatrixAt(v.count,h.matrix),v.setColorAt(v.count++,h.tint),m<95**2&&o.setMatrixAt(o.count++,h.shadow)}for(const h of d)h.visible=h.count>0,h.visible&&(h.instanceMatrix.needsUpdate=!0,h.instanceColor.needsUpdate=!0)}o.instanceMatrix.needsUpdate=!0}return c(0,0),c}function ay(i,e){const t=new Mo({color:2769721,metalness:.28,roughness:.58}),n=new Map,r=new Map;function s(c,l,u,f,d,h=t){const m=f+":"+d;n.has(m)||n.set(m,new ri(f*.88,f,d,10));const v=new gt(n.get(m),h);v.position.set(c,l+d/2,u),v.castShadow=!0,i.add(v)}function o(c,l,u,f,d){if(!r.has(d)){const m=document.createElement("canvas");m.width=512,m.height=96;const v=m.getContext("2d");v.fillStyle="#195642",v.fillRect(0,0,512,96),v.lineWidth=5,v.strokeStyle="#ede9d9",v.strokeRect(5,5,502,86),v.fillStyle="#fffdf0",v.textAlign="center",v.font="bold 65px Arial",v.fillText(d,256,71,471);const g=new rd(m);g.colorSpace=tn,g.anisotropy=4,r.set(d,new xs({map:g}))}const h=new gt(a,r.get(d));h.rotation.y=f,h.position.set(c+.053*Math.sin(f),l,u+.053*Math.cos(f)),i.add(h)}const a=new si(1.47,.276);for(const[c,l,u,f]of[[30.3,188.25,"Provence Rd","Café Ct"],[121.85,184.9,"Provence Rd","Lyon Ct"],[193.3,185.5,"Provence Rd","Shelterwood Ct"],[22.4,288.8,"Shelterwood Ln","Shelterwood Pl"],[101,287.7,"Shelterwood Ln","Ogawa Ct"],[192.7,286.2,"Shelterwood Ln","Shelterwood Dr"]]){const d=e(c,l);s(c,d-.24,l,.053,3.37),s(c,d-.18,l,.13,.43),s(c,d+3.1,l,.082,.074);for(const h of[0,Math.PI])o(c,d+2.965,l,h,u),o(c,d+2.67,l,h+Math.PI/2,f)}}function cy(i,e){const t=[],n=[];let r=491573;function s(){return r=Math.imul(r,1664525)+1013904223>>>0,r/4294967296}const o=(v,g,p)=>new z(v,g,p);function a(v,g,p,E){for(const M of[v,g,p])t.push(M.x,M.y,M.z),n.push(E.r,E.g,E.b)}function c(v,g,p,E,M,b=4){const _=g.clone().sub(v).normalize(),T=_.clone().cross(Math.abs(_.x)>.9?o(0,1,0):o(1,0,0)).normalize(),C=_.clone().cross(T);function w(y){return T.clone().multiplyScalar(Math.sin(y*6.283/b)).addScaledVector(C,Math.cos(y*6.283/b))}for(let y=0;y<b;y++){const S=w(y),P=w(y+1),x=v.clone().addScaledVector(S,p),R=v.clone().addScaledVector(P,p),I=g.clone().addScaledVector(S,E),U=g.clone().addScaledVector(P,E);a(x,R,I,M),a(I,R,U,M)}}function l(v,g,p,E,M){const b=o((s()-.5)*.28,.085,(s()-.5)*.28),_=v.clone().addScaledVector(g,p);if(c(v,_,E,E*.68,new Fe(M>4?7496788:5326139),M>3?6:3),M<1)return;const T=s()*Math.PI*2;for(let C=0;C<(M>3?3:2);C++){const w=T+C*2.555,y=o(Math.cos(w),.14+s()*.52,Math.sin(w)),S=g.clone().addScaledVector(y,C===0?.22:.65+s()*.53).add(b).normalize();l(_,S,p*(C===0?.84:.58+s()*.21),E*(C===0?.67:.49),M-1)}}const u=43.47,f=203.96;l(o(u,e(u,f)-.19,f),o(-.145,1,.02),2.24,.205,7),l(o(u-.318,e(u,f)+2.01,f),o(-.78,.79,.074),1.85,.107,6);const d=new ys(1,0);for(const[v,g,p]of[[21.65,231,15.78],[24.3,232.8,17.61],[25.88,232.5,18.66],[33.5,234,20.84],[35.87,236.63,21.03],[38.29,234,20.35],[40.45,234,20.95],[42.96,233,18.84],[50,232,15.71]]){const E=e(v,g);c(o(v,E-.2,g),o(v,E+p,g),.27,.023,new Fe(5522228),6);for(let M=0;M<132;M++){const b=M*2.39,_=(1-M/187)*1.68*(.53+.69*s()),T=Math.cos(b),C=Math.sin(b),w=o(v,E+p*(.21+.00598*M),g),y=w.clone().add(o(T*_,_*(s()-.38),C*_));c(w,y,.052,.023,new Fe(4602410),3);const S=.46+s()*.67,P=Array.from({length:60},(R,I)=>new z().fromBufferAttribute(d.attributes.position,I).multiply(o(.28+_*.28,.52+s()*.29,.23+_*.23)).multiplyScalar(S).add(y)),x=new Fe(1522738).lerp(new Fe(5401667),.14+s()*.68);for(let R=0;R<60;R+=3)a(P[R],P[R+1],P[R+2],x.clone().multiplyScalar(.82+s()*.31))}}d.dispose();const h=new at;h.setAttribute("position",new Oe(t,3)),h.setAttribute("color",new Oe(n,3)),h.computeVertexNormals();const m=new gt(h,new za({side:gn,vertexColors:!0}));m.castShadow=m.receiveShadow=!0,i.add(m)}const ly=[{name:"Casablanca Court",x:-136,z:-128,yaw:1.045},{name:"Shelterwood Lane",x:18,z:281.5,yaw:-1.58},{name:"Provence Road",x:35.55,z:193.37,yaw:3.234,pitch:.087,fov:45.5},{name:"Freesia Court",x:-189.5,z:-262,yaw:.21},{name:"Lily Court",x:-120,z:-303,yaw:-1.56},{name:"Campus plaza",x:117,z:-319,yaw:2.25,roam:!0}],uh=_u.clamp,uy=(...i)=>new z(...i),wc=Array.from({length:256},(i,e)=>Math.round(255*(e<11?e/255/12.92:((e/255+.055)/1.055)**2.4)));async function fy(i,e,t){const n=await fetch("./valley.dat?v=2.1");if(!n.ok)throw Error("Map unavailable");const r=new Uint8Array(await new Response(n.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),s=new DataView(r.buffer).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(r.subarray(4,4+s)));let a=4+s;function c(y){const S=r.subarray(a,a+y);return a+=y,S}const l=new Int16Array(c(505*739*2).slice().buffer),u=c(2016*2952/8).slice();function f(y,S){const P=uh(y+252,0,503.999),x=uh(369-S,0,737.999),R=P|0,I=x|0,U=P-R,A=x-I,F=R+I*505;return((l[F]*(1-U)+l[F+1]*U)*(1-A)+(l[F+505]*(1-U)+l[F+506]*U)*A)/1e3}function d(y,S){if(Math.abs(y+.0118*S)>245||Math.abs(S-.0118*y)>363)return!0;const P=Math.floor((y+252)*4)+2016*Math.floor((369-S)*4);return!!(u[P>>3]&128>>(P&7))}function h(y,S,P,x){const R=Math.hypot(P-y,x-S),I=Math.ceil(R*4);for(let U=1;U<=I;U++)if(d(y+(P-y)*U/I,S+(x-S)*U/I))return!1;return!0}const m=[],v=hy(i),g=new za({vertexColors:!0,side:gn,flatShading:!0});g.onBeforeCompile=y=>{y.vertexShader=`varying vec3 positionWS;
`+y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
positionWS = position;`),y.fragmentShader=`varying vec3 positionWS;
`+y.fragmentShader.replace("#include <color_fragment>",`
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
   `)};let p=0;for(const[y,S,P,x,R,I]of o.tiles){const U=c(18*R),A=new Int16Array(U.buffer,U.byteOffset%2?0:U.byteOffset,U.byteOffset%2?0:9*R),F=A.length?A:new Int16Array(U.slice().buffer),O=c(R*3),H=new Float32Array(R*9),q=new Uint8Array(R*9);let K=0,j=0,G=0;const J=x/1e3,ue=R*3;for(let ne=0;ne<ue;ne++){K=K+F[ne]<<16>>16,j=j+F[ue+ne]<<16>>16,G=G+F[2*ue+ne]<<16>>16,H[3*ne]=y+K*J,H[3*ne+1]=P+G*J,H[3*ne+2]=-S-j*J;const be=ne-ne%3;q[3*ne]=wc[O[be]],q[3*ne+1]=wc[O[be+1]],q[3*ne+2]=wc[O[be+2]]}const B=new at;B.setAttribute("position",new rn(H,3)),B.setAttribute("color",new rn(q,3,!0)),B.computeVertexNormals(),B.computeBoundingSphere();const X=new gt(B,g);X.castShadow=!!I,X.receiveShadow=!0,m.push(X),i.add(X),++p%100===0&&t(p/o.tiles.length)}const E=oy(i,o.trees,f);ay(i,f),cy(i,f);const M=new Md(16772306,2.25),b=new xd(16775665,11846366,1.63);i.add(b,M,M.target),e.shadowMap.enabled=!0,e.shadowMap.type=ou,e.shadowMap.autoUpdate=!1,M.castShadow=!0;const _=M.shadow;_.mapSize.setScalar(innerWidth<700?1024:2048),Object.assign(_.camera,{left:-45,right:45,top:45,bottom:-45,near:1,far:215}),_.camera.updateProjectionMatrix(),_.bias=-39e-5,_.normalBias=.022;let T=1e8,C=1e8;function w(y,S){const{x:P,z:x}=y;if(v.position.copy(y),!(!S&&(T-P)**2+(C-x)**2<11**2)){T=P,C=x,E(P,x);for(const R of m){const I=R.geometry.boundingSphere;R.visible=I.center.distanceTo(y)-I.radius<238}M.target.position.set(P,f(P,x),x),M.position.copy(M.target.position).add(uy(52,76,-48)),e.shadowMap.needsUpdate=!0}}return{floor:f,blocked:d,clear:h,update:w,roads:o.roads,tiles:m}}function hy(i){i.fog=new xu(13165038,.0083);const e=new gt(new Ms(440,40,22),new Bt({side:Yt,depthWrite:!1,vertexShader:"varying vec3 v; void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;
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
   }`}));e.renderOrder=-10,i.add(e);const t=new gt(new si(1600,1600),new za({color:9543267}));return t.rotation.x=-Math.PI/2,t.position.y=-1,i.add(t),e}const fa=55,Pi=.75,kl=Math.ceil(fa/Pi)+2,nn=kl*2+1,Nn=nn*nn,ta=[1,nn,-1,-nn,nn+1,nn-1,-nn-1,1-nn],Kr=(i,e)=>i*i+e*e,Rc=(i,e)=>Kr(i.x-e.x,i.z-e.z),Pc=(i,e)=>i>21&&e<-216;function wd(i,e){if(!e||e.roam||Pc(e.x,e.z))throw new Error("Choose a residential arena");const t={x:e.x,z:e.z},n=(x,R)=>Kr(x-t.x,R-t.z)<=fa**2&&!Pc(x,R),r=(x,R)=>!n(x,R)||i.blocked(x,R);function s(x,R,I,U){if(!n(x,R)||!n(I,U))return!1;if(Math.max(x,I)>21&&Math.min(R,U)<-216){const A=Math.ceil(Math.hypot(I-x,U-R)*4);for(let F=1;F<A;F++)if(Pc(x+(I-x)*F/A,R+(U-R)*F/A))return!1}return i.clear(x,R,I,U)}const o=(Math.floor(t.x*4)+.5)/4-kl*Pi,a=(Math.floor(t.z*4)+.5)/4-kl*Pi,c=new Float64Array(Nn),l=new Float64Array(Nn),u=new Uint8Array(Nn),f=new Uint8Array(Nn);let d=-1,h=1/0;for(let x=0;x<Nn;x++){const R=c[x]=o+x%nn*Pi,I=l[x]=a+Math.floor(x/nn)*Pi;if(r(R,I))continue;u[x]=1;const U=Kr(R-t.x,I-t.z);U<h&&(d=x,h=U)}if(d<0)throw new Error("No walkable ground at starting location");for(let x=0;x<Nn;x++)if(u[x])for(let R=0;R<2;R++){const I=x+ta[R];!u[I]||!s(c[x],l[x],c[I],l[I])||(f[x]|=1<<R,f[I]|=1<<R+2)}for(let x=0;x<Nn;x++)for(let R=0;R<2;R++){const I=x+ta[R+4],U=3<<R,A=R===0?12:9;(f[x]&U)!==U||(f[I]&A)!==A||s(c[x],l[x],c[I],l[I])&&(f[x]|=1<<R+4,f[I]|=1<<R+6)}const m=new Int32Array(Nn);function v(x,R,I){R.fill(-1),R[x]=x,m[0]=x;let U=1;for(let A=0;A<U;A++){const F=m[A];let O=f[F];for(;O;){const H=O&-O;O^=H;const q=F+ta[31-Math.clz32(H)];R[q]===-1&&(R[q]=F,I&&(I[q]=I[F]+1),m[U++]=q)}}return U}const g=new Int32Array(Nn),p=new Uint16Array(Nn),E=v(d,g,p),M=m.slice(0,E),b=[];for(const x of M){const R=c[x],I=l[x],U=Math.sqrt(Kr(R-t.x,I-t.z));U>fa-6||U<12||p[x]*Pi>64||f[x]!==255||ta.some(A=>f[x+A]!==255)||b.push({x:R,z:I,yaw:Math.atan2(R-t.x,I-t.z)})}b.length||b.push({x:c[d],z:l[d],yaw:e.yaw||0});const _=[];for(;_.length<16&&b.length>0;){let x=-1,R=-1;for(let I=0;I<b.length;I++){const U=b[I];let A=Rc(U,t);for(const F of _)A=Math.min(A,Rc(U,F));A>x&&(x=A,R=I)}if(_.length&&x<9**2)break;_.push(b[R]),b.splice(R,1)}function T(x=[]){let R=-1,I=_[0];for(const U of _){let A=1/0;for(const F of x)A=Math.min(A,Rc(U,F));A>R&&(R=A,I=U)}return{...I}}const C=new Map;function w(x){if(C.has(x))return C.get(x);let R;if(C.size<10)R=new Int32Array(Nn);else{const I=C.keys().next().value;R=C.get(I),C.delete(I)}return v(x,R),C.set(x,R),R}function y(x){const R=Math.round((x.x-o)/Pi),I=Math.round((x.z-a)/Pi),U=I*nn+R;if(g[U]>=0&&s(x.x,x.z,c[U],l[U]))return U;let A=-1,F=1/0;for(let O=Math.max(0,I-3);O<=Math.min(nn-1,I+3);O++)for(let H=Math.max(0,R-3);H<=Math.min(nn-1,R+3);H++){const q=O*nn+H;if(g[q]<0)continue;const K=Kr(c[q]-x.x,l[q]-x.z);K<F&&s(x.x,x.z,c[q],l[q])&&(F=K,A=q)}if(A>=0)return A;for(const O of M){const H=Kr(c[O]-x.x,l[O]-x.z);H<F&&(F=H,A=O)}return A}function S(x,R){const I=Math.hypot(x,R);return I<1e-6?{x:0,z:0}:{x:x/I,z:R/I}}function P(x,R){if(s(x.x,x.z,R.x,R.z))return S(R.x-x.x,R.z-x.z);const I=y(x),U=y(R);if(I<0||U<0)return{x:0,z:0};const A=w(U);let F=I,O=I;for(let H=0;H<12&&O!==U&&(O=A[O],s(x.x,x.z,c[O],l[O]));H++)F=O;return S(c[F]-x.x,l[F]-x.z)}return{spawns:_,spawn:T,steer:P,contains:n,center:t,radius:fa,world:{floor:i.floor,blocked:r,clear:s}}}const dy=[16737327,4511743,12840785,12163327],py=[16761970,10813439,15007660,16236031],Rd=["Jet","Echo","Bloom","Volt"],ln=2172982,Xt=922398,Wr=395537,Jn=4279905,Ls=9149360,un=15198952,Ic=16777215,{PI:On,sin:Ii,cos:ho,pow:Pd,sign:my}=Math,Id=2*On,Dc=i=>Math.max(0,Math.min(1,i)),Us=(i,e,t)=>i+(e-i)*t,ha=(...i)=>new z(...i),ke=(i=0,e=0,t=0)=>new qt(e,t,i),Bl=new Map;function gy(){const i=new Mo({color:16777215,vertexColors:!0,roughness:.34,metalness:.22});return i.onBeforeCompile=e=>{e.vertexShader=`attribute vec2 finish; varying vec2 shellFinish;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 shellFinish = finish;`),e.fragmentShader=`varying vec2 shellFinish;
`+e.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor=shellFinish.y;`).replace("#include <opaque_fragment>",`
        float fresnel = pow(1.0-clamp(dot(normal, normalize(vViewPosition)),0.0,1.0),3.0);
        outgoingLight += fresnel*vec3(.113,.156,.218)*(1.0-shellFinish.y);
        outgoingLight = mix(outgoingLight, diffuseColor.rgb, shellFinish.x);
        #include <opaque_fragment>`)},i}function fn(i,e=.8,t=12){const n=[],r=[],s=c=>my(c)*Pd(Math.abs(c),e);for(const[c,l,u,f=0,d=0]of i)for(let h=0;h<t;h++){const m=Id*h/t;n.push(d+l*s(Ii(m)),c,f+u*s(ho(m)))}for(let c=1;c<i.length;c++)for(let l=0;l<t;l++){const u=(c-1)*t+l,f=(c-1)*t+(l+1)%t;r.push(u,f,f+t,u,f+t,u+t)}const o=(i.length-1)*t;for(let c=1;c<t-1;c++)r.push(0,c+1,c,o,o+c,o+c+1);const a=new at;return a.setAttribute("position",new Oe(n,3)),a.setIndex(r),a.computeVertexNormals(),a}function _y(i){const e=Bl.get(i);if(e)return fh(e);const t=i===0,n=i===1,r=i===2,s=i===3,o=dy[i],a=py[i],c=s?2891081:r?3162682:n?1060163:4464672,l=[],u=[],f=[],d=[],h=[],m=[],v=[],g=[];let p=0;function E(A,F,O,H,q){const K=new Oa;return K.name=A,K.position.set(O,H,q),F&&F.add(K),p=l.push(K)-1,K}function M(A,F,O=[0,0,0],H,q=0,K=.32){H?.isQuaternion?A.applyQuaternion(H):H&&A.applyQuaternion(new Vt().setFromEuler(H)),A.translate(...O);const j=u.length/3,G=new Fe(F),J=A.attributes.position,ue=A.attributes.normal;for(let B=0;B<J.count;B++)u.push(J.getX(B),J.getY(B),J.getZ(B)),f.push(ue.getX(B),ue.getY(B),ue.getZ(B)),d.push(G.r,G.g,G.b),h.push(q,K),m.push(p,0,0,0),v.push(1,0,0,0);if(A.index)for(const B of A.index.array)g.push(B+j);else for(let B=0;B<J.count;B++)g.push(B+j)}function b(A,F,O,H,q,K,j,G,J=0,ue=12){M(new Ms(1,ue,Math.round(ue*.64)).scale(q,K,j),A,[F,O,H],G,J)}function _(A,F,O,H,q,K,j,G,J=0){M(new yr(q,K,j),A,[F,O,H],G,J)}function T(A,F,O,H,q,K,j,G=0,J=Id){M(new Vi(q,K,5,22,J),A,[F,O,H],j,G)}function C(A,F,O,H,q=H,K=0,j=8){const G=ha(...F),J=ha(...O),ue=J.clone().sub(G);M(new ri(q,H,ue.length(),j),A,G.lerp(J,.5).toArray(),new Vt().setFromUnitVectors(ha(0,1,0),ue.normalize()),K)}function w(A,F,O,H,q,K,j,G=0){M(new ri(q,q,K,16),A,[F,O,H],j,G)}function y(A,F,O,H,q,K,j,G,J=0){M(fn([[-.5,.65],[-.37,.95],[.32,1],[.46,.89],[.5,.63]].map(([B,X])=>[B*K,X*q*.5,X*j*.5]),.52,10),A,[F,O,H],G,J)}function S(A,F,O,H,q){const K=[[.046,.084],[-.037,.004],[.029,.006],[-.047,-.086]];for(let j=0;j<3;j++){const[G,J]=K[j],[ue,B]=K[j+1];C(q,[A+G*H,F+J*H,O],[A+ue*H,F+B*H,O],.015*H,j===2?.004*H:.014*H,.92,6)}}const P=E("pelvis",null,0,.925,0);M(fn([[-.078,.123,.093],[-.027,.185,.108],[.046,.184,.115],[.079,.146,.094]],.68),ln),M(fn([[.018,.186,.119],[.042,.19,.124],[.062,.186,.119]],.64),Xt),y(o,0,.038,.122,.086,.06,.026),_(Wr,0,.044,.136,.042,.016,.004),_(a,0,.044,.139,.026,.006,.003,null,1);for(const A of[-1,1])y(Ls,A*.129,.041,.086,.037,.045,.021,ke(0,0,A*.71)),y(o,A*.177,-.012,-.006,.051,.116,.153,ke(-A*.22));const x=E("spine",P,0,.073,0);M(fn([[0,.14,.09],[.052,.134,.091],[.172,.16,.112],[.268,.201,.122],[.368,.222,.126],[.439,.161,.089]],.7),Xt);for(let A=0;A<4;A++){const F=.147+A*.009;M(fn([[.017+.044*A,F-.013,.099],[.029+.044*A,F,.106],[.058+.044*A,F+.002,.108]],.69),A%2?ln:Jn),y(ln,0,.04+.044*A,.1,.096+A*.013,.037,.044)}for(const A of[-1,1])y(c,A*.137,.126,.059,.064,.181,.085,ke(-A*.28)),C(o,[A*.104,.057,.093],[A*.148,.21,.105],.009,.013,.29);M(fn([[.159,.126,.103],[.205,.184,.134],[.307,.235,.161],[.397,.243,.14],[.45,.18,.123],[.462,.106,.094]],.63),ln),M(fn([[.216,.144,.125,.009],[.285,.212,.153,.01],[.374,.232,.165,.004],[.414,.224,.146],[.445,.193,.116],[.456,.143,.093]],.65,18),o,void 0,null,.08);for(const A of[-1,1]){y(r?un:t?3750983:3425108,A*.141,.276,.127,.157,.113,.057,ke(A*.34,.16,A*.45)),y(s?c:Xt,A*.146,.238,.121,.118,.05,.059,ke(A*.3,.12,A*.46)),C(a,[A*.101,.285,.167],[A*.18,.324,.143],.006,.009,.95),y(c,A*.134,.41,.084,.164,.067,.128,ke(-A*.29)),y(r?un:o,A*.167,.426,.081,.136,.044,.102,ke(-A*.29));for(let F=0;F<3;F++)_(un,A*(.177+F*.012),.38-.004*F,.141-F*.006,.006,.032,.009,ke(-A*.31,0,A*.4));y(Jn,A*.124,.297,-.131,.094,.253,.089,ke(-A*.19)),C(o,[A*.109,.224,-.18],[A*.137,.376,-.178],.012,.013,.85)}for(const A of[1,-1]){const F=A*.172;A<0&&y(ln,0,.346,-.124,.137,.174,.07),w(Xt,0,.341,F,.074,.028,ke(0,On/2)),T(Ls,0,.341,F+A*.014,.067,.005),T(o,0,.341,F+A*.016,.056,.003,null,.94);const O=F+A*.019;if(t)for(let H=0;H<2;H++)for(const q of[-1,1])C(H?Ic:o,[q*.034,.337-.028*H,O],[0,.362-.028*H,O],.007,.008,.96);if(n&&(T(o,0,.341,O,.033,.005,null,1),w(a,0,.341,O,.013,.01,ke(0,On/2),1)),r)for(let H=0;H<3;H++)_(H===2?a:o,0,.341,O,.016,.081,.007,ke(H*On/3),.94);s&&S(0,.341,O,.47,a)}for(const[A,F,O]of[[.46,.123,Jn],[.482,.105,c],[.504,.086,Xt],[.523,.083,Ls]])w(O,0,A,0,F,.031,null);E("helmet",x,0,.686,.012);const R=r?un:o;M(fn([[-.159,.071,.088,.027],[-.131,.119,.132,.012],[-.066,.156,.153],[.057,.16,.16],[.117,.137,.134],[.157,.084,.086],[.164,.044,.051]],.82,20),ln),M(fn([[-.016,.159,.116,-.052],[.083,.165,.152,-.014],[.135,.132,.136,-.017],[.17,.085,.084,-.023],[.177,.037,.041,-.028]],.79,20),R),b(Xt,0,-.006,.067,.17,.134,.133,null,0,24),b(594722,0,-.011,.088,.155,.112,.12,null,.03,24),b(2307917,0,.036,.104,.132,.058,.1,null,.11,18),b(660001,0,.009,.108,.146,.075,.104,null,.04,20);for(const A of[-1,1]){const F=ke(A*On/2);w(Xt,A*.16,0,-.015,.087,.037,F),w(n?un:Jn,A*.181,0,-.015,.071,.022,F),w(c,A*.194,0,-.015,.052,.01,F),T(o,A*.201,0,-.015,.041,.006,ke(0,0,On/2),.87),w(a,A*.201,0,-.015,.018,.01,F,.89),y(R,A*.116,-.092,.087,.059,.113,.125,ke(-A*.61,.23,A*.38)),y(Xt,A*.109,-.105,.143,.041,.05,.022,ke(-A*.5,0,A*.56)),_(o,A*.106,-.105,.154,.008,.031,.006,ke(-A*.5,0,A*.56),.86),C(o,[A*.034,-.125,.155],[A*.106,-.084,.145],.006,.009,.62);const O=n?.088:r?.061:.055,H=ke(A*(s?.34:t?.16:0),0,A*.31);n||(b(o,A*O,-.008,.193,r?.024:.056,r?.041:.018,.025,H,.96),b(a,A*O,-.006,.209,r?.012:.04,r?.029:.008,.008,H,1)),t&&(y(o,A*.107,.116,-.103,.052,.181,.113,ke(-A*.26,-.89,0)),y(c,A*.124,.121,-.157,.029,.165,.067,ke(-A*.24,-.93)),y(un,A*.037,.122,.078,.036,.131,.113,ke(0,-.72))),n&&(C(c,[A*.187,0,-.055],[A*.221,.158,-.128],.021,.012),C(a,[A*.221,.158,-.128],[A*.231,.195,-.147],.011,.007,1),y(o,A*.167,.047,-.141,.079,.12,.106,ke(0,.21)),C(o,[A*.068,.004,.204],[A*.13,.022,.16],.005,.006,.86)),r&&(b(o,A*.128,.097,-.095,.069,.136,.075,ke(-A*.59,-.45)),b(c,A*.186,-.073,-.081,.045,.088,.057,ke(A*.27,.08)),b(o,A*.19,-.087,-.09,.044,.096,.057,ke(A*.27,.08)),C(un,[A*.153,.124,-.041],[A*.177,.159,-.091],.008,.004,.71)),s&&(M(fn([[.024,.059,.074,-.04],[.113,.05,.073,-.028],[.194,.026,.047,-.01],[.239,.004,.009,.009]],.62),o,[A*.117,0,0],ke(-A*.37,-.31)),C(a,[A*.153,.093,.052],[A*.19,.189,-.024],.008,.003,.9))}y(ln,0,-.127,.1,.128,.075,.109,ke(0,.16));for(let A=-1;A<=1;A++)_(A?Jn:o,A*.021,-.129,.157,.011,.025,.007,ke(0,.12),A?0:.65);if(n){for(const[A,F,O]of[[.048,.008,o],[.032,.003,un]])T(O,0,0,.214,A,F,null,.97);w(Ic,0,0,.217,.015,.012,ke(0,On/2),1),T(o,0,.04,-.167,.224,.009,null,.89)}if(s&&S(0,.101,.164,.34,Ic),t&&y(c,0,.121,.081,.038,.13,.113,ke(0,-.72)),r){for(const A of[0,1])_(o,0,.103,.152,A?.019:.069,A?.069:.019,.015,ke(0,-.41),.89);b(o,0,.141,-.063,.066,.089,.11,ke(0,-.21))}for(const A of[-1,1]){const F=E("arm"+A,x,A*.269,.369,0);b(Xt,0,-.024,0,.109,.119,.103),y(ln,0,-.156,0,.149,.237,.162);const O=r?.239:s?.207:.196;y(o,A*.018,-.022,.002,O,.177,O*1.08,ke(A*.13)),y(c,A*.02,-.081,.003,O*.96,.073,O*1.09,ke(A*.13)),y(r?un:o,A*.022,.016,.003,O*1.02,.144,O*1.075,ke(A*.13));for(let j=0;j<i+1;j++)_(r?c:un,(j-i/2)*.017,-.016,.114,.009,.046,.009,ke(-.34));w(Jn,A*.119,-.033,0,.051,.025,ke(On/2)),w(a,A*.133,-.033,0,.027,.005,ke(On/2),.82),w(Jn,0,-.192,0,.081,.027),w(o,0,-.216,0,.079,.009,null,.61),(t||s)&&y(o,A*.094,.025,-.074,.044,.166,.094,ke(-A*.41,-.53));const H=E("elbow"+A,F,0,-.293,0);b(Xt,0,0,0,.076,.087,.075),w(Jn,A*.058,0,0,.061,.028,ke(On/2)),w(c,A*.075,0,0,.041,.009,ke(On/2)),M(fn([[-.269,.054,.058],[-.224,.065,.067],[-.095,.088,.091],[-.034,.078,.079]],.73),ln),y(o,A*.038,-.127,.025,.109,.183,.151,ke(-A*.11)),y(Xt,A*.085,-.133,.026,.021,.155,.066,ke(-A*.11)),C(a,[A*.096,-.082,.036],[A*.082,-.178,.036],.007,.007,.99);for(const[j,G,J]of[[-.218,.074,Xt],[-.234,.072,Ls],[-.251,.069,c],[-.266,.066,o]])w(J,0,j,0,G,.015,null,J===o?.88:0);E("wrist"+A,H,0,-.28,0),y(Xt,0,-.051,0,.091,.146,.136),y(Jn,A*.037,-.048,.002,.04,.091,.107),y(o,A*.056,-.05,.003,.011,.036,.072);for(let j=0;j<4;j++){const G=.043-j*.029,J=.043+(j===3?-.011:j===1?.008:0);y(ln,.019*A,-.111,G,.043,J+.03,.026,ke(-A*.17)),y(Xt,-A*.014,-.132,G,.033,J,.026,ke(-A*1.11)),y(Ls,A*.039,-.102,G,.011,.025,.017)}b(ln,-A*.042,-.061,.048,.027,.063,.032,ke(-A*.56));const q=E("hip"+A,P,A*.115,-.013,0);b(Wr,0,-.045,0,.093,.104,.087),M(fn([[-.39,.068,.071],[-.318,.082,.083],[-.222,.096,.099],[-.11,.102,.119],[-.027,.091,.093]],.69),Jn),y(ln,0,-.185,.044,.178,.277,.15,ke(0,.052)),y(o,A*.069,-.191,.024,.083,.235,.158,ke(A*.17)),y(Wr,A*.068,-.174,.093,.052,.192,.045,ke(A*.17));for(let j=0;j<3;j++)_(j<2?un:o,A*.012,-.115-j*.026,.121,.074,.012,.008,ke(A*.27));w(c,0,-.345,0,.088,.048);const K=E("knee"+A,q,0,-.407,0);b(Wr,0,0,0,.091,.088,.084),y(o,0,-.009,.069,.144,.137,.106),y(Xt,0,-.002,.117,.089,.068,.021),_(a,0,-.005,.127,.056,.012,.007,null,.94),M(fn([[-.383,.061,.074],[-.284,.069,.081],[-.14,.091,.105,-.012],[-.039,.079,.083]],.76),ln),y(r?un:o,0,-.172,.074,.121,.225,.071,ke(0,.074)),y(Wr,0,-.167,.107,.055,.179,.018,ke(0,.074)),C(o,[0,-.106,.124],[0,-.22,.116],.008,.005,.95),y(o,A*.056,-.167,-.06,.066,.154,.144),E("ankle"+A,K,0,-.389,0),y(Wr,0,-.032,.035,.161,.141,.223),w(o,0,.031,0,.079,.041,null,.66),y(o,0,-.054,.104,.171,.112,.222,ke(0,.117)),y(un,0,-.055,.167,.17,.058,.155),y(c,0,-.076,.058,.182,.047,.347),y(o,0,-.099,.058,.174,.032,.344),C(a,[-.054,-.063,-.114],[.054,-.063,-.114],.009,.009,.88)}E("plasma",P.getObjectByName("wrist1"),-.079,-.131,.005),b(a,0,0,0,.082,.082,.082,null,1);for(let A=0;A<3;A++)T(o,0,0,0,.112+A*.011,.006,ke(A*1.05,.3+A*.75,.3),1,4.83);for(let A=0;A<6;A++)b(a,.145*Ii(A),.141*ho(A),.057*ho(A*2),.009,.009,.009,null,1,6);const I=new at;I.setAttribute("position",new Oe(u,3)),I.setAttribute("normal",new Oe(f,3)),I.setAttribute("color",new Oe(d,3)),I.setAttribute("finish",new Oe(h,2)),I.setAttribute("skinIndex",new xo(m,4)),I.setAttribute("skinWeight",new Oe(v,4)),I.setIndex(g),I.name=Rd[i];const U={geometry:I,paint:gy(),uses:0,rig:P,bindOrder:l.map(A=>A.name)};return Bl.set(i,U),fh(U)}function fh(i){const e=i.rig.clone(),t=i.bindOrder.map(l=>e.getObjectByName(l)),[,n,r]=t,s=[-1,1].map(l=>({s:l,upper:e.getObjectByName("arm"+l),lower:e.getObjectByName("elbow"+l),hand:e.getObjectByName("wrist"+l),hip:e.getObjectByName("hip"+l),knee:e.getObjectByName("knee"+l),shoe:e.getObjectByName("ankle"+l)})),o=e.getObjectByName("plasma"),a=new yo(t,t.map(()=>new Ye));i.uses++;const c=new yu(i.geometry,i.paint);return c.name=i.geometry.name,c.add(e),c.bind(a,new Ye),c.boundingSphere=new oi(ha(0,.94,0),1.41),c.castShadow=c.receiveShadow=!0,{mesh:c,chest:n,head:r,limbs:s,pelvis:e,charge:o,skeleton:a,entry:i}}function hh(i=0){const e=(i|0)&3,t=new _n,{mesh:n,chest:r,head:s,limbs:o,pelvis:a,charge:c,skeleton:l,entry:u}=_y(e);t.name=Rd[e],t.add(n);let f=!1;t.userData.dispose=()=>{f||(f=!0,l.dispose(),--u.uses===0&&(u.geometry.dispose(),u.paint.dispose(),Bl.delete(e)),t.remove(n))};function d(h,m=0,v=0,g=!1,p=0,E=!1){const M=E?0:Dc(m),b=E?0:Dc(v),_=!!g&&!E,T=Dc(p),C=h*11.7+e,w=Ii(h*2.4+e*.8),y=E?1:0,S=M*(1-b),P=E?[.27,-.23,.19,-.31][e]:.115*Ii(C)*S;a.position.y=.924-.032*S+.014*Pd(Ii(C),2)*S-.412*b-(_?.074:0),r.position.y=.073+.007*w,r.rotation.set(.036+S*.31-b*.4+(_?.19:0)+y*.025*w,P,.045*y-.046*ho(C)*S),s.rotation.set(-.053-.238*S+.36*b-.028*w,-P*.87+.06*Ii(h*1.4),y*(-.09+.052*Ii(h*2)));for(const{s:x,upper:R,lower:I,hand:U,hip:A,knee:F,shoe:O}of o){const H=x*Ii(C),q=H*M;let K=.12+.582*q,j=.23+.81*M*Math.max(0,-x*ho(C));E&&(K=x>0?.24:.014,j=x>0?.19:.09),_&&(K=x>0?1.05:.14,j=x>0?.92:1.06),K=Us(K,x>0?1.29:1.49,b),j=Us(j,x>0?.33:1.97,b),A.rotation.set(-K,x*.108,x*(E?.156:.073+.06*b)),F.rotation.x=j,O.rotation.set((K-j)*.84-.12*S-(x>0?.49:.12)*b,x*.058,0);let G=.15+q*.85,J=-.29-M*.92,ue=.13;E&&(G=x>0?[-.36,-.22,-.19,-.44][e]+.05*w:[.38,-.15,.08,.55][e],J=x>0?[-1.53,-1.48,-1.26,-1.55][e]-.06*w:[-.72,-.53,-.36,-1.03][e],ue=x>0?[.27,.33,.18,.19][e]:[.22,.27,.34,.21][e]+.03*w),_&&(G=x>0?.98:-.29,J=-.69,ue=.87),R.rotation.set(Us(G,.23,b),x*(E?.082:-.08),x*Us(ue,.52,b)),I.rotation.set(Us(J,-.97,b)-T*.23,x*.06,-x*.077),U.rotation.set(x>0&&E?-.18:.12,0,x>0&&E?-.91:x*.11)}c.scale.setScalar((E?.97:.012)+T*.56+.046*y*w),c.position.set(-.093-.015*y*w,-.161,-.013),c.rotation.set(h*1.9,h*2.3,h*.81)}return t.userData.update=d,d(0),t}const{cos:da,sin:Qn,PI:Dd}=Math,Ra=(...i)=>new z(...i),vy=Dd*2,Lc=i=>Math.max(0,Math.min(1,i)),xy=Ra(0,1,0),Kn=15770677,Zt=16763224,Ai=16768137,Ns=16771257,Fs=13333279,dh=12345371,yy=8996121,My=5714462,Xr=1515049,Qi=725275,$r=3426395,Sy=4675695,by=16413824,Cn=16761664,Uc=16776172,Ey=16772497;let ph;function Ty(){const i=[],e=[],t=[],n=[],r=[],s=[],o=[];function a(_,T,C,w,y){const S=new Oa;return S.name=_,S.position.set(C,w,y),T&&T.add(S),S.userData.slot=o.length,o.push(S),S}function c(_,T,C,w,y){y&&T.applyQuaternion(y.isQuaternion?y:new Vt().setFromEuler(new qt(...y))),T.translate(...w),T.getAttribute("normal")||T.computeVertexNormals();const S=T.getAttribute("position"),P=T.getAttribute("normal"),x=new Fe(C),R=i.length/3;for(let I=0;I<S.count;I++)i.push(S.getX(I),S.getY(I),S.getZ(I)),e.push(P.getX(I),P.getY(I),P.getZ(I)),t.push(x.r,x.g,x.b),n.push(_.userData.slot,0,0,0),r.push(1,0,0,0);for(let I=0;I<(T.index?.count??S.count);I++)s.push(R+(T.index?T.index.getX(I):I));T.dispose()}function l(_,T,C,w,y,S,P,x,R,I=12){c(_,new Ms(1,I,Math.max(5,Math.round(I*.64))).scale(S,P,x),T,[C,w,y],R)}function u(_,T,C,w,y,S=y,P=10){const x=Ra(...C),R=Ra(...w),I=R.clone().sub(x);c(_,new ri(S,y,I.length(),P),T,x.lerp(R,.5).toArray(),new Vt().setFromUnitVectors(xy,I.normalize()))}function f(_,T,C,w,y){u(_,T,[0,C-y/2,0],[0,C+y/2,0],w,w,14)}function d(_,T,C,w,y){u(_,T,C,w,y,.002,6)}function h(_,T,C,w=16){const y=[],S=[];C.forEach(([R,I,U,A=0],F)=>{for(let O=0;O<w;O++){const H=vy*O/w;if(y.push(I*Qn(H),R,U*da(H)+A),F){const q=(F-1)*w+O,K=(F-1)*w+(O+1)%w;S.push(q,K,q+w,q+w,K,K+w)}}});const P=(C.length-1)*w;for(let R=1;R<w-1;R++)S.push(0,R+1,R,P,P+R,P+R+1);const x=new at;x.setAttribute("position",new Oe(y,3)),x.setIndex(S),x.computeVertexNormals(),c(_,x,T,[0,0,0])}const m=a("hips",null,0,.841,0),v=a("chest",m,0,.071,0),g=a("head",v,0,.735,.035),p=a("tail",m,0,.013,-.131),E=a("tailtip",p,0,.035,-.245);l(m,Qi,0,0,0,.225,.151,.154),f(m,Xr,.059,.186,.092),l(m,Cn,0,.057,.156,.083,.044,.019),l(m,Qi,0,.057,.171,.057,.028,.008),l(p,Kn,0,.019,-.138,.062,.073,.164,[-.17,0,0]),l(E,Zt,0,.079,-.107,.067,.087,.15,[.58,0,0]),d(E,Ai,[0,.123,-.166],[0,.249,-.229],.063);for(let _=0;_<5;_++)d(E,_%2?Kn:Zt,[0,.029+_*.022,-.035-_*.033],[0,-.081+_*.041,-.084-_*.04],.038);h(v,Xr,[[-.04,.166,.121],[.094,.172,.124],[.19,.209,.141],[.334,.288,.168,.013],[.439,.293,.145],[.5,.191,.119]]);for(let _=0;_<3;_++){const T=.158+_*.014;l(v,_===2?$r:Qi,0,.103+_*.057,.129+_*.008,T,.042,.029)}for(const _ of[-1,1]){const T=_;l(v,2831684,T*.133,.339,.112,.154,.112,.092,[0,-T*.215,T*.1]),u(v,Cn,[T*.182,.063,.021],[T*.255,.282,.084],.013,.02),u(v,15903785,[T*.192,.478,.114],[T*.271,.329,.111],.028,.015),u(v,Cn,[T*.258,.336,.168],[T*.153,.283,.203],.013,.012),u(v,Cn,[T*.153,.283,.203],[T*.079,.266,.189],.012,.011),u(v,Qi,[T*.193,.471,.117],[T*.105,.329,.204],.027),u(v,$r,[T*.18,.485,-.091],[T*.19,.207,-.123],.044,.027),u(v,Cn,[T*.18,.471,-.122],[T*.187,.227,-.151],.01)}l(v,Zt,0,.494,.018,.209,.154,.149),l(v,Ns,0,.465,.134,.152,.13,.072);for(let _=-3;_<=3;_++){const T=_*.046;d(v,Math.abs(_)>1?Ai:Ns,[T,.465,.156],[T*1.25,.291+.041*Math.abs(_),.211-.011*Math.abs(_)],.045)}l(v,10176808,0,.502,.051,.184,.05,.163),u(v,Cn,[0,.413,.19],[0,.413,.229],.053,.053,7),u(v,Xr,[0,.413,.224],[0,.413,.232],.039,.038,7),l(v,Cn,0,.404,.236,.019,.013,.005,null,8);for(let _=-1;_<=1;_++)l(v,Ey,_*.018,.423-.005*Math.abs(_),.236,.006,.009,.004,null,8);l(g,Kn,0,-.014,0,.208,.216,.185,null,24),l(g,Zt,0,.044,.043,.204,.17,.157,null,20),l(g,Ai,0,-.048,.107,.175,.118,.103,null,18),l(g,Ns,0,-.141,.158,.134,.082,.112,null,17),l(g,5054756,0,-.118,.199,.139,.074,.104,null,18),l(g,by,0,-.175,.273,.059,.061,.039,[-.27,0,0],15),u(g,12536923,[0,-.156,.312],[0,-.206,.304],.0032,.0018,6),l(g,Ai,0,-.01,.176,.075,.105,.081);for(const _ of[-1,1]){l(g,Zt,_*.128,-.056,.089,.085,.112,.087,[0,0,_*.41]);for(let C=0;C<3;C++)d(g,C===1?Ai:Zt,[_*.151,-.062-C*.034,.061],[_*(.23-C*.017),-.118-C*.046,.071],.041);const T=a("ear"+_,g,_*.168,.118,-.016);l(T,Fs,_*.045,-.084,.012,.071,.131,.092,[.08,0,_*.36],16),l(T,dh,_*.068,-.151,.024,.069,.139,.089,[.146,0,-_*.057],16),l(T,Fs,_*.068,-.174,.063,.061,.097,.059,[.11,0,-_*.163]);for(let C=0;C<3;C++){const w=C-1;d(T,w===0?Fs:dh,[_*(.063+w*.019),-.185,.053-w*.034],[_*(.082+w*.038),-.292+.021*w,.04-w*.041],.032)}l(g,yy,_*.091,.041,.173,.048,.056,.025,[0,_*.324,-_*.139],16),l(g,Ns,_*.091,.036,.18,.044,.05,.023,[0,_*.31,-_*.138],16),l(g,My,_*.087,.036,.194,.034,.045,.019,[0,_*.29,0],18),l(g,Qi,_*.085,.038,.2,.026,.036,.018,[0,_*.32,0],16),l(g,Uc,_*.086-.007,.054,.217,.0104,.0124,.006,null,9),l(g,Uc,_*.089+.006,.025,.217,.004,.004,.002,null,7),l(g,Fs,_*.092,.118,.157,.05,.016,.014,[0,_*.375,_*.183]),l(g,Ns,_*.054,-.074,.231,.089,.067,.084,[0,-_*.08,-_*.211],18);for(let C=0;C<3;C++)l(g,13867096,_*(.073+C*.015),-.083+.018*(C%2),.307-.008*C,.0042,.0042,.003,null,7)}l(g,2629152,0,-.021,.291,.072,.048,.041,null,18),l(g,4273717,0,-.007,.305,.061,.027,.027,null,16);for(const _ of[-1,1])l(g,1052179,_*.039,-.027,.321,.014,.012,.009,[0,0,_*.35]);l(g,9339257,-.018,.005,.33,.017,.006,.004,null,8);for(let _=-2;_<=2;_++){const T=.265-.016*Math.abs(_);d(g,_%2?Ai:Zt,[_*.044,.163,.026],[_*.045-.039,T,.005],.05)}d(g,Zt,[.012,.199,.026],[.083,.263,-.014],.035);for(const _ of[-1,1]){const T=a("arm"+_,v,_*.292,.393,.011);l(T,Kn,_*.048,-.037,.003,.151,.154,.153,[0,0,_*.28],16),l(T,Zt,_*.067,-.04,.039,.126,.137,.124,[0,0,_*.33],16),l(T,Fs,_*.061,-.176,-.056,.108,.175,.097,[.16,0,_*.1]),l(T,Kn,_*.073,-.192,.029,.119,.181,.117,[-.099,0,_*.05],16),l(T,Zt,_*.056,-.195,.069,.094,.139,.103,[.03,0,_*.05],16);for(let x=0;x<3;x++)d(T,x%2?Kn:Zt,[_*.144,-.077-x*.04,.011],[_*.211,-.155-x*.042,.021-x*.024],.043);const C=a("elbow"+_,T,_*.073,-.334,.01);l(C,Kn,0,.006,0,.088,.102,.095),l(C,Zt,0,-.12,.021,.104,.168,.111,[.09,0,-_*.056],14);for(let x=0;x<3;x++)d(C,Ai,[_*.068,-.047*x-.05,-.023],[_*.116,-.119-x*.036,-.071],.039);f(C,Qi,-.222,.096,.089),f(C,Cn,-.192,.098,.019),f(C,$r,-.235,.097,.027);const w=a("paw"+_,C,0,-.265,.012);l(w,Kn,0,-.047,.019,.08,.097,.084);for(let x=0;x<4;x++){const R=-.107-.008*Qn(x*Dd/3),I=-.038+x*.04;l(w,Ai,_*.008,R,I,.055,.046,.031,[0,0,_*.4],10)}l(w,Zt,-_*.048,-.061,.068,.042,.068,.044,[0,0,-_*.58]);const y=a("hip"+_,m,.115*_,-.01,0);l(y,$r,0,-.117,.008,.118,.176,.121,[0,0,_*.06]),u(y,Xr,[0,-.046,0],[0,-.267,0],.131,.113,14),u(y,Cn,[_*.116,-.034,.047],[_*.107,-.272,.033],.019,.016),f(y,Cn,-.259,.118,.022),u(y,Kn,[0,-.261,0],[0,-.356,.013],.101,.083);const S=a("knee"+_,y,0,-.361,.012);l(S,Zt,0,-.018,.012,.089,.098,.087),l(S,Kn,0,-.144,-.033,.083,.158,.091,[-.12,0,0]),f(S,Xr,-.233,.072,.187),f(S,Cn,-.149,.084,.032),f(S,$r,-.18,.082,.019);const P=a("foot"+_,S,0,-.345,-.015);l(P,Xr,0,-.028,.041,.096,.091,.169),l(P,$r,0,-.041,.116,.099,.07,.132),l(P,Qi,0,-.075,.074,.107,.049,.185),l(P,Cn,0,-.083,.082,.109,.03,.191),l(P,Sy,0,-.108,.085,.103,.018,.182);for(let x=0;x<3;x++)u(P,Uc,[-.046,.038-.013*x,.058+x*.035],[.046,.034-.013*x,.063+x*.035],.0065,.0065,6)}const M=new at;M.setAttribute("position",new Oe(i,3)),M.setAttribute("normal",new Oe(e,3)),M.setAttribute("color",new Oe(t,3)),M.setAttribute("skinIndex",new xo(n,4)),M.setAttribute("skinWeight",new Oe(r,4)),M.setIndex(s);const b=new Mo({vertexColors:!0,roughness:.69,metalness:.021});return{g:M,material:b,rig:m,order:o.map(_=>_.name),users:0}}function Cy(){const i=ph??=Ty(),e=new _n,t=i.rig.clone(),n=d=>t.getObjectByName(d),r=n("chest"),s=n("head"),o=n("tail"),a=n("tailtip"),c=[-1,1].map(d=>({s:d,ear:n("ear"+d),arm:n("arm"+d),elbow:n("elbow"+d),paw:n("paw"+d),hip:n("hip"+d),knee:n("knee"+d),foot:n("foot"+d)})),l=new yo(i.order.map(n),i.order.map(()=>new Ye)),u=new yu(i.g,i.material);u.name="Golden retriever",u.add(t),u.bind(l,new Ye),u.boundingSphere=new oi(Ra(0,.923,0),1.42),u.castShadow=u.receiveShadow=!0,e.name="Roof Dog",e.add(u),i.users++;let f=!1;return e.userData.dispose=()=>{f||(f=!0,l.dispose(),e.remove(u),--i.users===0&&(i.g.dispose(),i.material.dispose(),ph=void 0))},e.userData.update=(d,h=0,m=0,v=!1,g=0,p=!1)=>{const E=p?0:Lc(m),M=p?0:Lc(h)*(1-E),b=v&&!p?1:0,_=Lc(g),T=d*12.8,C=Qn(d*2.53),w=Qn(T),y=p?.11:M*.114*w;t.position.y=.84-.363*E-.057*b+M*(.026*w*w-.035),r.position.y=.071+.006*C,r.rotation.set(.038+.274*M-.424*E+.112*b,y,.042*M*da(T)),s.rotation.set(-.057-.226*M+.326*E-.081*b+.024*C,-y*.88+.088*Qn(d*1.26),p?.086*Qn(d*1.74+.7):.029*w*M);const S=d*(p?5.24:7.78);o.rotation.set(.17+.18*C-.35*b,.641*Qn(S),.16*Qn(S+.51)),a.rotation.set(.185*C,.326*Qn(S-.88),0);for(const{s:P,ear:x,arm:R,elbow:I,paw:U,hip:A,knee:F,foot:O}of c){const H=P*w*M;x.rotation.set(.15*M*da(2*T+.49)+.2*b,P*.088*C,P*(.079+.09*C+.164*M*Qn(T+.23)+.5*b));const q=E*(P>0?1.37:1.53)+(1-E)*(b?P>0?1.09:.26:.122+.731*H),K=E*(P>0?.284:1.957)+(1-E)*(b?1.11:.222+.915*M*Math.max(0,-P*da(T)));A.rotation.set(-q,P*.094,P*(.14+.051*E)),F.rotation.x=K,O.rotation.set((q-K)*.781-.09*M-.236*E,P*.051,0);const j=P>0?_:0;let G=p?P>0?.083:.28:.08+.811*H,J=p?P>0?-1.203:-.68:-.447-.861*M;b&&(G=P>0?.671:-.23,J=-.856);const ue=p?.246+.018*C:.104+.038*M+.482*E+.67*b;R.rotation.set(G-.978*j+.31*E,P*(p?-.441:-.16),P*ue),I.rotation.set(J-.381*E-.074*C+.191*j,P*.106,-P*.214),U.rotation.set(-.154-.123*j,0,P*.056)}},e.userData.update(0),e}const{PI:Ay,sin:It,cos:Bn,abs:Ld,sign:wy,pow:Ry,max:Py}=Math,Ud=2*Ay,Zr=(...i)=>new z(...i),Qt=(i=0,e=0,t=0)=>new qt(e,t,i),Os=(i,e,t)=>i+(e-i)*t,as=i=>Math.max(0,Math.min(1,i)),hn=15971727,Nc=14586993,Iy=12876648,mh=9653310,na=5517608,ia=3481886,Dy=7422511,Ly=3750468,er=1316385,tr=2961465,ks=16184559,Bs=14474464,Uy=16777215,nr=11927346,Fc=16318379;let gh;function dt(i,e=.87,t=16,n=0){const r=[],s=[],o=l=>wy(l)*Ry(Ld(l),e);for(const[l,u,f,d=0,h=0]of i)for(let m=0;m<t;m++){const v=Ud*m/t,g=1+n*(It(v*9+l*4)+.5*It(v*14-l*7));r.push(h+u*o(It(v))*g,l,d+f*o(Bn(v))*g)}for(let l=1;l<i.length;l++)for(let u=0;u<t;u++){const f=(l-1)*t+u,d=(l-1)*t+(u+1)%t;s.push(f,d,d+t,f,d+t,f+t)}const a=(i.length-1)*t;for(let l=1;l<t-1;l++)s.push(0,l+1,l,a,a+l,a+l+1);const c=new at;return c.setAttribute("position",new Oe(r,3)),c.setIndex(s),c.computeVertexNormals(),c}function Ny(){const i=[],e=[],t=[],n=[],r=[],s=[],o=[],a=[];let c;function l(x,R,I,U,A=0){const F=new Oa;return F.name=x,F.position.set(I,U,A),R&&R.add(F),c=i.push(F)-1,F}function u(x,R,I=[0,0,0],U,A=0){U&&x.applyQuaternion(U.isQuaternion?U:new Vt().setFromEuler(U)),x.translate(...I);const F=x.attributes.position,O=x.attributes.normal,H=new Fe(R),q=e.length/3;for(let K=0;K<F.count;K++)e.push(F.getX(K),F.getY(K),F.getZ(K)),t.push(O.getX(K),O.getY(K),O.getZ(K)),n.push(H.r,H.g,H.b),r.push(A),s.push(c,0,0,0),o.push(1,0,0,0);if(x.index)for(const K of x.index.array)a.push(q+K);else for(let K=0;K<F.count;K++)a.push(q+K)}function f(x,R,I,U,A,F,O,H,q=0,K=12){u(new Ms(1,K,Math.round(K*.64)).scale(A,F,O),x,[R,I,U],H,q)}function d(x,R,I,U,A=U,F=0){const O=Zr(...R),H=Zr(...I),q=H.clone().sub(O);u(new ri(A,U,q.length(),8),x,O.lerp(H,.5).toArray(),new Vt().setFromUnitVectors(Zr(0,1,0),q.normalize()),F)}function h(x,R,I,U=0){const A=new ad(R.map(F=>Zr(...F)));u(new Au(A,Math.max(8,R.length*3),I,5),x,void 0,null,U)}const m=l("pelvis",null,0,.928);u(dt([[-.103,.149,.091],[-.042,.188,.117],[.045,.179,.111],[.072,.162,.107]]),er);const v=l("chest",m,0,.072),g=e.length/3;u(dt([[-.132,.225,.155],[-.11,.226,.155],[-.034,.216,.15],[.095,.189,.123],[.23,.19,.131],[.312,.213,.14],[.39,.219,.129],[.435,.208,.109],[.475,.145,.098],[.499,.093,.083]],.8,36,.015),ks),u(dt([[-.126,.226,.156],[-.122,.227,.157]],.8,36,.015),Bs);const p=e.length/3;u(dt([[.44,.08,.072],[.509,.076,.072],[.58,.063,.068],[.68,.067,.065]]),Nc),u(dt([[.47,.126,.1],[.486,.114,.098],[.507,.084,.08]],1,24),Bs),u(dt([[.477,.119,.101],[.486,.114,.099],[.509,.086,.079]],1,24),ks);const E=1595973,M=14240049,b=16103248;f(M,.002,.309,.143,.056,.055,.005,null,.11,24),f(b,.002,.309,.148,.042,.042,.003,null,.1,20);const _=[[-.048,.235,.145],[-.053,.265,.15],[-.006,.272,.153],[.053,.295,.154],[.054,.339,.153],[.014,.357,.154],[-.029,.335,.154],[-.035,.307,.154]];h(1587254,_,.014),h(E,_.map(([x,R,I])=>[x,R,I+.005]),.011);for(let x=0;x<9;x++){const R=-.75+x*.39;d(x%2?M:b,[.012+.05*Bn(R),.318+.042*It(R),.151],[.012+.066*Bn(R+.1),.318+.06*It(R+.1),.15],.008,5e-4)}f(E,-.041,.308,.16,.026,.012,.009,Qt(.28)),f(Fc,-.047,.314,.169,.004,.003,.002,null,.7,7),d(b,[-.028,.309,.163],[-.039,.341,.162],.004,7e-4),d(M,[-.058,.301,.161],[-.072,.287,.161],.003,6e-4);for(const x of[-1,1]){for(let R=0;R<3;R++)d(R===1?E:2109996,[x*.074,.298+R*.008,.14],[x*(R===1?.144:.126),.298+R*.008,.12],.0026,.002);f(M,x*.093,.335,.137,.004,.004,.003)}for(let x=0;x<3;x++)u(new Vi(.016,.004,5,16),x===1?M:E,[(x-1)*.023,.387-.02*(x%2),-.134]);l("head",v,0,.698,.007),u(dt([[-.158,.027,.04,.058],[-.147,.051,.066,.042],[-.116,.082,.089,.024],[-.076,.097,.107,.01],[-.018,.113,.119,.003],[.033,.114,.123],[.089,.109,.112],[.125,.084,.094],[.142,.036,.041]],.86,28),hn),f(ia,0,.036,-.042,.12,.113,.103,null,0,18);for(const x of[-1,1]){f(Nc,x*.111,-.029,-.004,.022,.037,.021,Qt(-x*.17)),f(Iy,x*.123,-.029,.009,.011,.024,.008,Qt(-x*.24)),f(hn,x*.12,-.037,.016,.007,.012,.005);for(let I=0;I<4;I++)f(I%2?ia:na,x*(.107-I*.008),.032-I*.012,.022-I*.033,.02,.05,.027,Qt(x*.17,-.18));const R=x*.31;f(13271395,x*.047,.002,.113,.034,.017,.006,Qt(x*.02,0,R)),f(16772576,x*.047,.001,.118,.029,.012,.006,Qt(x*.03,0,R)),f(4609624,x*.045,.002,.122,.0115,.012,.005,Qt(0,0,R)),f(2300962,x*.045,.003,.126,.0076,.009,.003,Qt(0,0,R)),f(Uy,x*.045-.003,.007,.129,.0028,.0028,.0018,null,.8,8),h(ia,[[x*.018,.004,.125],[x*.046,.013,.124],[x*.075,.003,.112]],.0023),h(na,[[x*.019,.026,.123],[x*.046,.035,.119],[x*.076,.029,.105]],.0058),d(na,[x*.076,.029,.105],[x*.086,.021,.096],.0055,.001),f(Nc,x*.013,-.046,.125,.012,.008,.008),f(mh,x*.012,-.049,.132,.005,.002,.002),f(12024152,x*.022,-.0675,.118,.024,.006,.004,Qt(-x*.23,0,x*.19)),h(mh,[[0,-.081,.119],[x*.021,-.08,.118],[x*.038,-.076,.113]],.002);for(let I=0;I<5;I++)d(10053449,[x*(.006+I*.0067),-.063-I*.0018,.121-I*9e-4],[x*(.012+I*.007),-.071-I*.0018,.121-I*.0011],.0013,5e-4)}f(13732469,0,-.086,.115,.026,.005,.004),u(dt([[-.05,.012,.008,.13],[-.043,.017,.014,.132],[-.029,.011,.021,.122],[.011,.008,.01,.119]],.89,14),hn);for(let x=0;x<11;x++){const R=(x-5)*.019;f([na,ia,Dy][x%3],R,.053+.004*It(x*2),.115-R*R*5.75,.015,.021+.006*Bn(x*3),.011,Qt(.55*Bn(x*.5),-.12,R*5))}u(dt([[.045,.127,.139,-.01],[.059,.128,.14,-.01],[.118,.12,.136,-.007],[.159,.095,.108,-.01],[.178,.055,.073,-.014],[.186,.014,.02,-.01]],.92,26),Ly),u(dt([[.045,.128,.14,-.01],[.052,.129,.141,-.01]],.92,26),tr),f(tr,0,.187,-.011,.015,.007,.015);for(let x=0;x<6;x++){const R=Ud*x/6;h(5263451,[[0,.186,-.01],[.093*It(R),.159,.11*Bn(R)-.01],[.121*It(R),.118,.137*Bn(R)-.007],[.129*It(R),.049,.141*Bn(R)-.01]],.0016)}const T=new yr(2,2,2,28,1,6),C=T.attributes.position;for(let x=0;x<C.count;x++){const R=C.getX(x),I=C.getY(x),U=(C.getZ(x)+1)*.5;C.setXYZ(x,R*(.127-.008*U),.074-.041*R*R-.013*U+I*.005,.048+U*(.177-.09*R**4))}T.computeVertexNormals(),u(T,tr),h(6908532,Array.from({length:17},(x,R)=>{const I=R/8-1;return[.119*I,.06-.041*I*I,.225-.09*I**4]}),.002);for(let x=0;x<3;x++){const R=.023+.014*x,I=.089+.004*x;d(14894395,[R-.005,I,.131-R*R*4],[R+.004,I+.014,.13-R*R*4],.0026,.0035,.13),d(13116967,[R+.004,I+.014,.13-R*R*4],[R+.013,I-.001,.128-R*R*4],.003,.002,.13)}for(const x of[-1,1]){const R=l("arm"+x,v,x*.224,.39);u(dt([[-.304,.054,.056],[-.227,.058,.062],[-.159,.068,.066],[-.094,.066,.062]]),hn),u(dt([[-.225,.093,.103],[-.203,.095,.106],[-.108,.088,.102],[-.029,.095,.109],[.033,.078,.083,0,-x*.021],[.064,.041,.071,0,-x*.043]],.94,24,.023),ks),u(dt([[-.219,.094,.104],[-.215,.095,.105]],.94,24,.023),Bs);const I=l("elbow"+x,R,0,-.302);f(hn,0,0,0,.055,.06,.057),u(dt([[-.258,.034,.036],[-.215,.037,.042],[-.14,.047,.05],[-.069,.057,.061,.005],[-.017,.053,.054]]),hn),x>0&&(u(dt([[-.249,.041,.046],[-.212,.044,.047]]),er),u(dt([[-.237,.043,.048],[-.228,.045,.049]]),nr,void 0,null,.84),f(tr,.04,-.23,0,.012,.031,.027),f(nr,.05,-.23,0,.006,.018,.016,null,.95)),l("hand"+x,I,0,-.249),f(hn,0,-.048,0,.032,.067,.051);for(let F=0;F<4;F++){const O=.034-F*.022,H=.037+(F===1?.009:F===3?-.009:0);f(hn,-x*.004,-.092,O,.012,H,.013,Qt(-x*.21)),f(hn,-x*.026,-.087-H,O,.012,.026,.011,Qt(-x*1.1))}f(hn,-x*.029,-.051,.045,.018,.044,.021,Qt(-x*.63));const U=l("hip"+x,m,x*.101,-.012);if(u(dt([[-.406,.064,.071],[-.334,.073,.079],[-.226,.084,.086]]),hn),u(dt([[-.302,.097,.119],[-.269,.1,.123],[-.143,.101,.123],[-.056,.103,.114],[.024,.09,.1]],.81,24,.021),er),u(dt([[-.297,.098,.12],[-.29,.099,.121]],.81,24,.021),tr),h(tr,[[x*.082,0,.057],[x*.102,-.104,.041],[x*.102,-.287,.033]],.004),x>0)for(let F=0;F<3;F++)d(F===1?nr:Bs,[.031+.014*F,-.266,.118-.004*F],[.048+.014*F,-.236,.114-.006*F],.004);const A=l("knee"+x,U,0,-.407);f(hn,0,0,0,.065,.071,.072),u(dt([[-.389,.042,.05],[-.263,.046,.053,-.006],[-.155,.063,.07,-.011],[-.105,.068,.074,-.012],[-.031,.062,.065]]),hn),u(dt([[-.386,.049,.053],[-.243,.056,.062,-.005],[-.228,.054,.061,-.005]]),ks);for(let F=0;F<2;F++)u(dt([[-.263-F*.013,.057,.063,-.005],[-.257-F*.013,.057,.063,-.005]]),er);l("shoe"+x,A,0,-.39),u(dt([[-.115,.077,.147,.064],[-.105,.082,.157,.064],[-.086,.084,.158,.064]],.64),er),u(dt([[-.103,.083,.159,.064],[-.076,.085,.159,.064],[-.064,.08,.147,.057]],.61),ks),u(dt([[-.074,.079,.151,.059],[-.042,.077,.142,.054],[-.019,.07,.11,.022],[.013,.064,.076,-.006],[.026,.055,.06,-.006]],.69),tr),f(er,0,-.046,.137,.074,.037,.071);for(let F=0;F<4;F++)d(Bs,[-.046,-.006-.008*F,.063+F*.02],[.046,-.006-.008*F,.065+F*.02],.004);d(nr,[x*.08,-.058,.074],[x*.066,-.008,-.049],.006,.01,.53),d(er,[-.034,-.046,-.086],[.034,-.046,-.086],.014)}l("core",m.getObjectByName("hand1"),-.116,-.104,0),f(nr,0,0,0,.081,.081,.081,null,.64,16),f(Fc,0,.018,.013,.075,.074,.075,null,.99,16);for(let x=0;x<3;x++)u(new Vi(.105+x*.012,.0045,5,24,4.46),x===1?Fc:nr,void 0,Qt(x*1.29,.3+x*.79,.2),1);for(let x=0;x<7;x++)f(nr,.133*It(x),.138*Bn(x),.056*It(x*4),.009,.009,.009,null,1,6);m.updateMatrixWorld(!0);const w=i.map(x=>x.getWorldPosition(Zr())),y=[-1,1].map(x=>i.findIndex(R=>R.name==="hip"+x));for(let x=0;x<e.length/3;x++){const R=x*3,I=x*4,U=w[s[I]];if(x>=g&&x<p){const A=e[R],F=e[R+1],O=as((.09-F)/.12),H=O*as((-.01-F)/.09)*as(Ld(A)*22);s[I+1]=0,s[I+2]=y[+(A>0)],o[I]=1-O,o[I+1]=O-H,o[I+2]=H}e[R]+=U.x,e[R+1]+=U.y,e[R+2]+=U.z}const S=new at;S.setAttribute("position",new Oe(e,3)),S.setAttribute("normal",new Oe(t,3)),S.setAttribute("color",new Oe(n,3)),S.setAttribute("glow",new Oe(r,1)),S.setAttribute("skinIndex",new xo(s,4)),S.setAttribute("skinWeight",new Oe(o,4)),S.setIndex(a);const P=new Mo({vertexColors:!0,roughness:.81});return P.onBeforeCompile=x=>{x.vertexShader=`attribute float glow; varying float lum;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 lum=glow;`),x.fragmentShader=`varying float lum;
`+x.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,diffuseColor.rgb,lum);
#include <opaque_fragment>`)},{geo:S,mat:P,rig:m,order:i.map(x=>x.name),uses:0}}function Fy(){const i=new _g,e=new si(1,1);i.setIndex(e.index),i.setAttribute("position",e.attributes.position),i.setAttribute("uv",e.attributes.uv);const t=13;i.instanceCount=t,i.setAttribute("seed",new ao(Float32Array.from({length:t},(s,o)=>o/t),1));const n=new Bt({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:{value:0},charge:{value:0}},vertexShader:`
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
      }`}),r=new gt(i,n);return r.frustumCulled=!1,r}function Oy(){const i=gh??=Ny();i.uses++;const e=new _n;e.name="Keston";const t=i.rig.clone(),n=h=>t.getObjectByName(h),r=i.order.map(n);t.updateMatrixWorld(!0);const s=new yo(r),o=new yu(i.geo,i.mat);o.name="Keston",o.add(t),o.bind(s,new Ye),o.boundingSphere=new oi(Zr(0,.94,0),1.45),o.castShadow=o.receiveShadow=!0,e.add(o);const a=n("chest"),c=n("head"),l=n("core"),u=Fy();l.add(u);const f=[-1,1].map(h=>({s:h,arm:n("arm"+h),elbow:n("elbow"+h),hand:n("hand"+h),hip:n("hip"+h),knee:n("knee"+h),shoe:n("shoe"+h)}));let d=!1;return e.userData.dispose=()=>{d||(d=!0,s.dispose(),u.geometry.dispose(),u.material.dispose(),--i.uses===0&&(i.geo.dispose(),i.mat.dispose(),gh=null),e.clear())},e.userData.update=(h,m=0,v=0,g=!1,p=0,E=!1)=>{const M=E?0:as(v),b=E?0:as(m)*(1-M),_=!E&&g,T=as(p),C=h*11.7+.72,w=It(h*2.3);t.position.y=.928-.031*b+.012*It(C)**2*b-.415*M-(_?.076:0);const y=E?-.24+.038*It(h):.14*It(C)*b;a.position.y=.072+w*.006,a.rotation.set(.019+b*.287-M*.408+(_?.154:0),y,E?.028:-.04*Bn(C)*b),c.rotation.set(-.01-b*.212+M*.34-.026*w,-y*.91+.056*It(h*1.35),E?-.07+.037*It(h*1.4):0);for(const{s:P,arm:x,elbow:R,hand:I,hip:U,knee:A,shoe:F}of f){const O=P*It(C)*b;let H=.1+.62*O,q=.21+.84*b*Py(0,-P*Bn(C));E&&(H=P>0?.22:.02,q=P>0?.18:.1),_&&(H=P>0?1.09:.18,q=P>0?.95:1.07),H=Os(H,P>0?1.31:1.5,M),q=Os(q,P>0?.28:1.9,M),U.rotation.set(-H,P*.1,P*(E?.155:.073+M*.067)),A.rotation.x=q,F.rotation.set((H-q)*.88-.12*b-(P>0?.53:.15)*M,P*.061,0);let K=.136+O*.86,j=-.27-b*.92,G=.144;E&&(K=P>0?-.22+.052*w:.21,j=P>0?-1.72-.082*w:-.48,G=P>0?.41:.14),_&&(K=P>0?.83:-.35,j=-.79,G=.85),x.rotation.set(Os(K,.2,M)-T*.34,P*(E?.34:-.09),P*Os(G,.56,M)),R.rotation.set(Os(j,-1.03,M)-T*.48,P*.07,-P*.064),I.rotation.set(P>0&&E?.18:.1,P>0?1.43:0,P>0&&E?.06:P*.12)}const S=(E?.99+.045*w:.27)+T*.67;l.position.set(-.025-S*(.108+.016*w),-.09-.021*S,-.013),l.scale.setScalar(S),l.rotation.set(h*.84,h*1.39,h*1.07),u.material.uniforms.time.value=h,u.material.uniforms.charge.value=S,u.visible=S>.29},e.userData.update(0),e}const zl=[["Spark",16744777,16772505,15659758],["Ripple",4906495,9936383,3375011],["Fork",15916900,10289071,16311136],["Flare",16729956,16759889,14823261],["Nova",13534207,16750007,16248831],["Rush",7667675,16121743,1420445],["Comet",16750669,6543359,15766071],["Prism",9864703,4913144,6902457],["Circuit",5496575,11730803,1223131],["Ember",16737376,16764502,11089474],["Solstice",16572280,16759631,16049346],["Eclipse",15770623,8624127,5980559]],ur=Math.PI*2,{sin:zn,cos:Vl,PI:kn}=Math,_h=8951725,ir=1581358,jr=527896,Yr=3425369,Zn=16120063,Hl=(...i)=>new z(...i),ky=Hl(0,1,0),st=(i,e,t=0)=>[e*Vl(i),e*zn(i),t];function By(i,e){const t=[[],[]];function n(u,f,d,h,m=!1){h&&u.applyQuaternion(h.isQuaternion?h:new Vt().setFromEuler(new qt(...h))),u.translate(...d),u.getAttribute("normal")||u.computeVertexNormals();const v=new Fe(f),g=u.getAttribute("position"),p=u.getAttribute("normal"),E=t[m?1:0];for(let M=0;M<(u.index?.count??g.count);M++){const b=u.index?u.index.getX(M):M;E.push(g.getX(b),g.getY(b),g.getZ(b),p.getX(b),p.getY(b),p.getZ(b),v.r,v.g,v.b)}u.dispose()}function r(u,f,d,h,m,v=!1,g=10){const p=Hl(...u),E=Hl(...f),M=E.clone().sub(p),b=new ri(h,d,M.length(),g,1);n(b,m,p.lerp(E,.5).toArray(),new Vt().setFromUnitVectors(ky,M.normalize()),v)}function s(u,f,d,h,m,v,g=!1){const p=f/2,E=d/2,M=Math.min(f,d)*.188,b=new dd;[[-p+M,-E],[p-M,-E],[p,-E+M],[p,E-M],[p-M,E],[-p+M,E],[-p,E-M],[-p,-E+M]].forEach(([C,w],y)=>y?b.lineTo(C,w):b.moveTo(C,w)),b.closePath();const _=Math.min(M*.4,h*.17),T=new Tu(b,{depth:h-2*_,bevelEnabled:!0,bevelSize:_,bevelThickness:_,bevelSegments:1,steps:1});n(T.translate(0,0,-h/2+_),m,u,v,g)}function o(u,f,d,h=!1,m=0){n(new ys(f,m),d,u,null,h)}function a(u,f,d,h=[0,0,0],m=!1,v=ur,g=[0,0,0],p=36){n(new Vi(u,f,6,p,v),d,g,h,m)}function c(u,f,d,h,m=[0,0,0],v=!1){n(new Ba(1).scale(f,d,f),h,u,m,v)}function l(u){const f=new _n;return f.name=u,t.forEach((d,h)=>{if(!d.length)return;const m=new at,v=new ed(new Float32Array(d),9);for(const[g,p]of[["position",0],["normal",3],["color",6]])m.setAttribute(g,new oo(v,3,p));f.add(new gt(m,h?e:i))}),f}return{part:n,link:r,pad:s,ball:o,rim:a,gem:c,finish:l}}function zy(i,e,t,n,r){const{pad:s,link:o,rim:a,part:c,ball:l}=i,u=h=>[.045*(h-.145),-.154-.136*(h-.145),h],f=(h,m,v,g,p,E=!1)=>o(u(h),u(m),v,g,p,E,14);f(.058,.528,.061,.092,jr),f(.145,.199,.071,.076,Yr),f(.195,.397,.079,.096,ir),f(.212,.229,.085,.086,r),f(.232,.24,.085,.086,t,!0);for(let h=0;h<4;h++)f(.098+h*.011,.105+h*.011,.064,.065,ir);f(.082,.105,.071,.071,_h),f(.086,.099,.072,.072,jr),f(.089,.095,.073,.073,t,!0);for(let h=-2;h<=2;h++){const m=.73*h,v=Math.sin(m),g=Math.cos(m),p=(E,M)=>[v*E+.045*(M-.145),u(M)[1]+E*g,M];s(p(.079,.282),.061,.021,.172,h===0?r:Yr,[.135,.03,-m]),s(p(.091,.295),.035,.005,.103,ir,[.135,.03,-m]),s(p(.095,.294),.015,.004,.078,t,[.135,.03,-m],!0)}s([0,-.084,.163],.117,.046,.098,r,[.14,0,0]),s([0,-.056,.162],.101,.015,.081,jr,[.14,0,0]),s([0,-.045,.165],.086,.007,.066,Yr,[.14,0,0]);for(let h=0;h<12;h++){const m=(h%6-2.5)*.0127,v=.151+Math.floor(h/6)*.024;s([m,-.039-(v-.162)*.14,v],.0072,.004,.018,h<=e?t:ir,[.14,0,0],h<=e)}for(const h of[-1,1])s([h*.067,-.124,.167],.031,.069,.087,r,[.13,0,-h*.35]),s([h*.081,-.117,.173],.008,.03,.046,jr,[.13,0,-h*.35]),o([h*.077,-.12,.17],[h*.085,-.118,.17],.012,.012,_h);s([0,-.153,.023],.136,.072,.146,jr,[.01,0,0]),s([.002,-.18,.02],.136,.041,.135,r,[.028,0,0]),s([0,-.122,.014],.122,.03,.113,Yr),o([0,-.115,0],[0,-.096,0],.046,.042,ir),o([0,-.095,0],[0,-.093,0],.031,.031,t,!0),a(.041,.0032,n,[-kn*.5,0,0],!0,ur,[0,-.093,0]);for(let h=0;h<4;h++){const m=(h-1.5)*.032,v=[.002,.011,.002,-.016][h],g=[m,-.148,-.036],p=[m*1.29,-.12,-.092-v],E=[m*1.43,-.07,-.105-v],M=[m*1.43,-.042-v,-.093-v];o(g,p,.019,.016,jr),o(p,E,.016,.014,r),o(E,M,.014,.0125,Yr);for(const b of[p,E])l(b,.016,ir,!1,1);l(M,.013,r,!1,1),s([M[0],M[1]+.004,M[2]+.01],.012,.012,.004,n,[.4,0,0],!0)}const d=[[-.038,-.145,.047],[-.078,-.119,.051],[-.105,-.078,.033],[-.103,-.046,.014]];for(let h=0;h<3;h++){const m=.024-h*.003;o(d[h],d[h+1],m,m-.002,h===1?r:Yr),l(d[h],m,ir,!1,1)}l(d[3],.017,r,!1,1),s([-.11,-.072,.048],.018,.026,.006,t,[.6,0,.22],!0);for(let h=0;h<3;h++)a(.026-h*.004,.0016,t,[kn/2,0,0],!0,ur,[0,-.083+h*.011,0],18);return i.finish("Arc glove")}function Vy(i,e,t,n,r){const{link:s,rim:o,gem:a,pad:c,ball:l,part:u}=e,f=(v,g)=>{for(let p=0;p<v;p++)g(p*ur/v,p)},d=(v,g,p,E=t,M=.004,b=!0,_=0)=>o(g,M,E,[0,0,v],b,p,[0,0,_],20),h=(v,g,p,E,M=0,b=kn/2)=>f(v,_=>s(st(_+b,g,M),st(_+b+ur/v,g,M),E,E,p,!0,6)),m=(v,g,p,E,M=t,b=0)=>a(st(v,g,b),p,E,M,[0,0,v-kn/2],!0);switch(i){case 0:f(3,v=>{d(v,.074,1.55,r,.009,!1),d(v+.04,.075,1.39,t,.004,!0,.0075),m(v+1.76,.081,.009,.022,n),l(st(v,.065,.013),.005,Zn,!0)});break;case 1:for(let v=0;v<3;v++){const g=.058+.017*v;for(const p of[v*.7,v*.7+kn])d(p,g,2.36,v===1?n:t,.0035,!0,(v-1)*.008),l(st(p,g,(v-1)*.008),.0057,Zn,!0)}break;case 2:f(3,v=>{const g=st(v,.068,.01);s(st(v,.036),g,.007,.01,r);for(const p of[-1,1])s(g,st(v+p*.26,.084),.007,.005,t,!0),s(st(v+p*.26,.084),st(v+p*.18,.114),.005,5e-4,n,!0)}),h(3,.068,n,.0018,.012,0);break;case 3:f(6,(v,g)=>{m(v,.074,.014,g%2?.021:.042,g%2?n:t),d(v-.45,.067,.7,r,.006,!1,-.01),m(v+.12,.071,.004,.021,Zn,.011)});break;case 4:h(5,.095,t,.0038,.005),f(5,v=>{s(st(v+kn/2,.095),st(v+kn/2+ur*2/5,.095),.002,.002,n,!0,6),a(st(v+kn/2,.095),.008,.014,Zn,[0,0,v],!0)});break;case 5:f(4,v=>{d(v,.083,1.04,r,.009,!1);for(let g=0;g<3;g++)d(v+.08*g,.078+g*.008,1.15-.19*g,g===2?n:t,.0026,!0,.008);s(st(v+1.04,.083,.002),st(v+1.38,.053,.029),.009,.001,n,!0)});break;case 6:f(2,(v,g)=>{const p=g?t:n,E=st(v,.081);l(E,.022,p,!0,1),l(st(v,.081,.017),.009,Zn,!0);for(let M=0;M<11;M++){const b=v-.19-M*.159;l(st(b,.082-.0011*M,.003*M),.0115*(1-M/12),p,!0)}});break;case 7:for(const v of[-1,1]){const g=v>0?t:n;h(3,.094,g,.003,-v*.031,v*kn/2),f(3,p=>{const E=st(p+v*kn/2,.094,-v*.031);s(E,[0,0,v*.082],.003,.001,g,!0,6),l(E,.008,Zn,!0)})}break;case 8:h(6,.063,t,.0035),f(6,(v,g)=>{const p=v+kn/2,E=g%2?.006:-.006,M=st(p,.085,E),b=g%2?n:t;s(st(p,.063),M,.003,.003,b,!0,6),s(M,st(p+.23,.097,E),.003,.003,b,!0,6),c(st(p+.23,.097,E),.015,.017,.015,b,[0,0,p],!0)});break;case 9:f(14,(v,g)=>{const p=.061+.025*zn(g*6.7)**2,E=st(v,p,.025*zn(g*13));a(E,.012,.022,4335663,[g*.22,0,v-.75]),a(st(v,p,E[2]+.008),.007,.018,g%2?t:n,[g*.22,0,v-.75],!0)});break;case 10:o(.065,.007,13340221),o(.076,.0025,n,[0,0,0],!0),f(16,(v,g)=>{m(v,.088,g%2?.004:.008,g%2?.009:.025,g%2?t:n),l(st(v,.066,.007),.0038,Zn,!0)});break;case 11:f(2,(v,g)=>{d(v,.079,2.53,g?n:t,.008),d(v+.069,.092,1.73,g?t:n,.002),m(v+2.78,.084,.01,.021,Zn)}),u(new Vi(.07,.003,6,34),Zn,[0,0,0],[.23,1.15,.73],!0);break}return e.finish(zl[i][0]+" orbit")}function Hy(i=0){const e=Number.isInteger(i)&&i>=0&&i<zl.length?i:0,[t,n,r,s]=zl[e],o=new _n,a=new _n,c=new _n;o.name=t,o.add(a);const l=new Mo({vertexColors:!0,roughness:.42,metalness:.29}),u=new xs({vertexColors:!0,toneMapped:!1}),f=()=>By(l,u),d=zy(f(),e,n,r,s),h=Vy(e,f(),n,r,s);a.add(d,c),c.add(h);const m={time:{value:0},power:{value:0},primary:{value:new Fe(n)},secondary:{value:new Fe(r)},eclipse:{value:e===11?1:0}},v=new Bt({uniforms:m,vertexShader:`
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
      }`}),g=new gt(new ys(e===11?.053:.044,e===7?0:3),v);c.add(g);const p=f();for(let S=0;S<15;S++){const P=S*2.39996;p.ball(st(P,.092+.025*zn(S*12.49),.047*zn(S*3.4)),.0016+.0016*Vl(S*4.83)**2,S%2?n:r,!0)}const E=p.finish("Ion motes");c.add(E);const M=new Bt({uniforms:m,transparent:!0,depthWrite:!1,blending:Ea,vertexShader:"varying vec2 p;void main(){p=uv*2.-1.;vec4 origin=modelViewMatrix*vec4(0.,0.,0.,1.);origin.xy+=position.xy;gl_Position=projectionMatrix*origin;}",fragmentShader:`
      varying vec2 p;
      uniform vec3 primary;
      uniform float power;
      void main(){
        float a=max(0.,1.-dot(p,p));
        float s=.32+1.15*power;
        gl_FragColor=vec4(primary,s*a*a*a);
      }`}),b=new gt(new si(.384,.384),M);b.position.z=-.035,c.add(b);const _=f();_.rim(.071,.0032,r,[0,0,0],!0);for(let S=0;S<8;S++){const P=S*ur/8;_.link(st(P,.05),st(P,.073+S%2*.021,-.021),.004,35e-5,Zn,!0,5)}const T=_.finish("Release");c.add(T);const C=new bt;C.name="origin",C.position.set(0,0,-.024),c.add(C);let w=1,y=!1;return o.userData.fire=()=>{w=0,T.scale.setScalar(.63),T.position.z=0,T.visible=!0,m.power.value=1},o.userData.update=(S,P=1/60,x=0,R=16/9)=>{if(y)return;w+=Math.max(0,P);const I=Math.exp(-w*19),U=Math.max(0,Math.sin(w*23))*Math.exp(-w*12),A=Math.min(1,Math.max(0,x)),F=_u.smoothstep(R,.42,1.48),O=(.72+.28*F)*(1-.09*A),H=Math.min(.252,.171*R);a.position.set(H*(1-.356*A),-.134-.043*(1-F)-.043*A,-.623+.054*U),a.scale.setScalar(O),a.rotation.set(.081+.13*U,.228+.11*F,-.18-.04*zn(S*1.56)),d.rotation.x=.03*zn(S*2.58)+.08*U,c.position.set(0,.007+.009*zn(S*3.04),-.012),c.scale.setScalar(1+.025*zn(S*3.5)-.12*U),h.rotation.set(-.16+.19*zn(S*1.74+e),-.39-.19*F+.22*Vl(S*1.23+e),S*(e%2?-1:1)*(.59+e%4*.26)+I*.18),g.rotation.set(S*.42,S*.74,S*.21),g.scale.setScalar(1+.042*zn(S*6.2)+.34*I),E.rotation.set(S*.31,-S*.18,-S*.97),T.visible=w<.15,T.scale.setScalar(.55+w*4),T.position.z=-w*1.06,m.time.value=S,m.power.value=I},o.userData.dispose=()=>{if(!y){y=!0,o.traverse(S=>S.geometry?.dispose());for(const S of[l,u,v,M])S.dispose();o.clear()}},o.userData.update(0,0,0,16/9),o}const Gy=5.35,Wy=9.2,Xy=1.35,vh=22,$y=8.8,jy=8.05,Yy=.74,qy=1.05,Jy=.105,Ky=.14,Zy=Array.from({length:16},(i,e)=>{const t=e*Math.PI/8;return[Math.cos(t),Math.sin(t)]});function zs(i,e,t,n){return!(e>21&&t<-216)&&!i.blocked(e,t)&&i.floor(e,t)-n<=.39}function Qy(i,e,t){const{x:n,y:r,z:s,vx:o,vz:a}=i,c=o*t,l=a*t;if(zs(e,n+c,s+l,r)){i.x+=c,i.z+=l;return}let u=0,f=0,d=0,h=0;for(const[g,p]of Zy)zs(e,n+g*.315,s+p*.315,r)||(d+=g,h+=p);const m=d*d+h*h,v=o*d+a*h;if(m>.1&&v>0){const g=o-d*v/m,p=a-h*v/m;zs(e,n+g*t,s+p*t,r)&&(u=g,f=p)}o*o>u*u+f*f&&zs(e,n+c,s,r)&&(u=o,f=0),a*a>u*u+f*f&&zs(e,n,s+l,r)&&(u=0,f=a),i.vx=u,i.vz=f,i.x+=u*t,i.z+=f*t}function Oc(i,e){i.vy=e?jy:$y,i.grounded=!1,i.sliding=0,i.jumpBuffer=0,i.coyote=0,i.airJump=!e,i.jumpKind=e?"thrust":"jump"}function eM(i,e,t,n,r){if(i.sliding>0){const l=i.vx*t-i.vz*e,u=Math.max(-1,Math.min(1,l/Math.max(i.speed,.1)))*1.9*r,f=Math.cos(u),d=Math.sin(u),h=Math.max(0,1-7.6*r/Math.max(i.speed,.1)),m=i.vx;i.vx=(m*f-i.vz*d)*h,i.vz=(m*d+i.vz*f)*h;return}if(!i.grounded){const l=Math.exp(-.24*r);if(i.vx*=l,i.vz*=l,!(e||t))return;n=Math.max(n,i.speed*l)}const s=n*e-i.vx,o=n*t-i.vz,a=Math.hypot(s,o),c=i.grounded?e||t?52:69:19;a<=c*r?(i.vx=n*e,i.vz=n*t):(i.vx+=s*c*r/a,i.vz+=o*c*r/a)}function tM(i,e,t,n){i.x??=0,i.z??=0,i.yaw=e.yaw??i.yaw??0;const r=t.floor(i.x,i.z);if(i.y??=r,i.vx??=0,i.vz??=0,i.vy??=0,i.speed=Math.hypot(i.vx,i.vz),i.grounded??=i.y<=r+.001&&i.vy<=0,i.airJump??=!0,i.sliding??=0,i.slideCooldown??=0,i.coyote??=0,i.jumpBuffer??=0,i.jumpKind="",i.landed=!1,e.jump&&(i.jumpBuffer=Ky),!Number.isFinite(n)||n<=0)return i;const s=e.forward||0,o=e.right||0,a=Math.cos(i.yaw),c=Math.sin(i.yaw),l=Math.max(1,Math.hypot(s,o)),u=(a*o-c*s)/l,f=(-c*o-a*s)/l,d=(e.sprint?Wy:Gy)*(e.boost?Xy:1),h=Math.min(n,.25),m=Math.ceil(h*120),v=h/m;for(let g=0;g<m;g++){if(i.grounded&&(i.coyote=Jy,i.airJump=!0),g===0&&e.slide&&i.grounded&&!i.slideCooldown&&i.speed>=4){const E=e.boost?16.75:13.25,M=Math.min(E,i.speed+4.25)/i.speed;i.vx*=M,i.vz*=M,i.speed*=M,i.sliding=Yy,i.slideCooldown=qy}i.jumpBuffer>0&&(i.grounded||i.coyote>0?Oc(i,!1):i.airJump&&(i.vy>=0||i.y-t.floor(i.x,i.z)>.25)&&Oc(i,!0)),eM(i,u,f,d,v),Qy(i,t,v),i.speed=Math.hypot(i.vx,i.vz);const p=t.floor(i.x,i.z);i.grounded&&i.y-p<=.26?(i.y=p,i.vy=0):(i.grounded=!1,i.y+=i.vy*v-.5*vh*v*v,i.vy-=vh*v,i.y<=p&&i.vy<=0&&(i.landed=!0,i.grounded=!0,i.airJump=!0,i.y=p,i.vy=0,i.jumpBuffer>0&&Oc(i,!1))),(!i.grounded||i.speed<3.2)&&(i.sliding=0),i.sliding=Math.max(0,i.sliding-v),i.slideCooldown=Math.max(0,i.slideCooldown-v),i.jumpBuffer=Math.max(0,i.jumpBuffer-v),i.coyote=Math.max(0,i.coyote-v)}return i}const Lt=[{name:"Jet",color:"#ff652b",power:"Afterburn",info:"Boost your speed for 4 seconds.",duration:4,cool:16},{name:"Echo",color:"#48e3ff",power:"Sonar",info:"Reveal all rivals on radar for 6 seconds.",duration:6,cool:17},{name:"Roof Dog",color:"#ffcf48",power:"Skybound",info:"Launch into a giant leap. Jump again for a second boost.",duration:1.55,cool:12},{name:"Keston",color:"#b4f45c",power:"Stink attack",info:"Q drops a poison cloud. G throws a stink grenade.",duration:4.5,cool:16}],Dt=[["Spark","#ff8149","Steady pulse",34,.225,12,45],["Ripple","#4addff","Rapid stream",17,.092,27,39],["Fork","#f2df64","Twin arcs",28,.36,8,34,"fork"],["Flare","#ff4764","Fan of sparks",23,.57,6,23,"fan"],["Nova","#ce83ff","Heavy pulse",63,.59,5,60],["Rush","#74ffdb","Three-pulse burst",25,.47,6,41,"burst"],["Comet","#ff984d","Long arc",80,.78,4,80],["Prism","#9685ff","Split wave",36,.49,6,30,"split"],["Circuit","#53deff","Fast light beam",12,.065,20,28],["Ember","#ff6460","Wide sunburst",26,.79,4,19,"flare"],["Solstice","#fcdf78","Two-charge core",55,.355,2,54],["Eclipse","#f0a3ff","One charge · one hit",100,1,1,65]].map(([i,e,t,n,r,s,o,a="pulse"],c)=>({name:i,color:e,description:t,damage:n,delay:r,capacity:s,range:o,pattern:a,refill:c===11?1.48:1.08})),ti=["Sky","Mint","Lilac","Gold","Dash","Kite","Flux"],qr=i=>i.y+(i.sliding>0?.89:1.59),Nd=i=>[...i].sort((e,t)=>t.score-e.score||e.deaths-t.deaths||e.id-t.id),An=(i,e,t)=>Math.max(e,Math.min(t,i)),ra=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),Vs=Math.sin,Hs=Math.cos,nM={pulse:[[0,0]],burst:[[0,0]],fork:[[-.009,0],[.009,0]],split:[[-.023,0],[0,0],[.023,0]],fan:[[0,0],[-.032,0],[.032,0],[0,.031],[0,-.031],[-.022,-.02],[.022,-.02]],flare:[[0,0],[.038,.024],[-.038,.024],[.038,-.024],[-.038,-.024],[0,.052],[0,-.052],[-.068,0],[.068,0]]};function Fd(i){const e=(t,n)=>Number.isFinite(t)?An(t,-n,n):0;return{forward:e(i.forward,1),right:e(i.right,1),sprint:!!i.sprint,jump:!!i.jump,slide:!!i.slide,ability:!!i.ability,throwGas:!!i.throwGas,reload:!!i.reload,fire:!!i.fire,zoom:!!i.zoom,yaw:e(i.yaw,1e5),pitch:e(i.pitch,1.45)}}function Ru(i,e,t,n){tM(i,{...e,boost:i.hero===0&&i.active>0},t.world,n),i.pitch=e.pitch||0}function iM(i,e,t=0){const n=e.map(({id:_,hero:T})=>({id:_,hero:T,bot:!1}));for(let _=0;_<t;_++){const T=Lt.findIndex((C,w)=>n.every(y=>y.hero!==w));n.push({id:4+_,hero:T>=0?T:_,bot:!0})}const r={players:n,clock:-3,winner:-1,events:[],time:0,clouds:[],orbs:[]};let s=0;function o(_,T,C,w){r.clouds.push({owner:_,id:++s,x:T,y:i.world.floor(T,C),z:C,r:w,ttl:4.5})}function a(_){const T=An(12+_.pitch*10,4,19);let C=_.x,w=_.z;for(let y=.2;y<=T;y+=.2){const S=_.x-Vs(_.yaw)*y,P=_.z-Hs(_.yaw)*y;if(i.world.blocked(S,P))break;C=S,w=P}r.orbs.push({id:++s,owner:_.id,ex:C,ez:w,x:_.x,y:qr(_),z:_.z,sx:_.x,sy:qr(_),sz:_.z,f:0}),_.gasCool=11,_.safe=0,f("lob",{id:_.id})}function c(_){for(const T of r.orbs){T.f=Math.min(1,T.f+_/.7);const C=T.f;T.x=T.sx+(T.ex-T.sx)*C,T.z=T.sz+(T.ez-T.sz)*C,T.y=T.sy*(1-C)+i.world.floor(T.ex,T.ez)*C+10*C*(1-C),C>=1&&o(T.owner,T.ex,T.ez,4.4)}r.orbs=r.orbs.filter(T=>T.f<1),r.clouds=r.clouds.filter(T=>(T.ttl-=_)>0);for(const T of u()){if(T.safe>0)continue;const C=r.clouds.some(w=>w.owner!==T.id&&ra(w,T)<w.r&&Math.abs(w.y-T.y)<2.9&&i.world.clear(w.x,w.z,T.x,T.z));C&&(T.poison=2),T.poison>0&&(T.hurt=4.2,T.hp=Math.max(Math.min(1,T.hp),T.hp-_*(C?17:6)))}}let l=0;const u=()=>n.filter(_=>_.hp>0);function f(_,T){r.events.push({type:_,n:++l,...T})}function d(_){_.stage=Math.min(Dt.length-1,_.score),_.ammo=Dt[_.stage].capacity,_.reload=0,_.delay=0,_.burst=0,_.next=0}function h(_,T){const C=u().filter(y=>y!==_),w=i.spawn(C);Object.assign(_,w,{y:i.world.floor(w.x,w.z),pitch:0,airJump:!0,sliding:0,speed:0,vx:0,vy:0,vz:0,grounded:!0,slideCooldown:0,coyote:0,jumpBuffer:0,hp:100,dead:0,safe:T?0:1.65,active:0,hurt:0,poison:0,think:0,life:(_.life||0)+1,lastFire:-5}),d(_)}for(const _ of n)Object.assign(_,{score:0,deaths:0,cool:0,gasCool:0}),h(_,!0);function m(_){const T=u().filter(y=>y!==_),C=y=>i.world.clear(_.x,_.z,y.x,y.z),w=y=>y.reduce((S,P)=>!S||ra(_,P)<ra(_,S)?P:S,null);return w(T.filter(C))||w(T)}const v=new Map;function g(_,T){let C=v.get(_.id);if(!C||_.think<=0||!C.target?.hp){const U=m(_),A=C&&C.target===U;C={target:U,dir:U?i.steer(_,U):{x:0,z:0},wait:A?C.wait:.54+Math.random()*.49},v.set(_.id,C),_.think=.155}if(_.think-=T,!C.target)return{yaw:_.yaw,pitch:0};const w=C.target,y=ra(_,w),S=Dt[_.stage],P=i.world.clear(_.x,_.z,w.x,w.z);let x=Math.atan2(-C.dir.x,-C.dir.z),R=0;const I=P&&y<S.range*.94;if(I){const U=(.15+Math.random()*1.11)*(.66+Math.min(y*.021,.8));x=Math.atan2(_.x-w.x,_.z-w.z)+U*Vs(8*r.clock+_.id*1.4)/Math.max(y,1),R=Math.atan2(w.y+(w.sliding?.56:1.14)-qr(_)+U*Hs(r.clock*5.7),Math.max(y,.1)),C.wait-=T}else C.wait=Math.max(C.wait,.44);return{yaw:x,pitch:R,forward:I?y>Math.min(13,S.range*.45)?1:y<4?-.4:0:1,right:I?.61*Vs(r.clock*1.7+_.id):0,sprint:!I,fire:I&&C.wait<=0&&w.safe<=0,ability:_.hero===2?I&&_.grounded:_.hero===0?!I:_.hero===3?y<5:I,throwGas:_.hero===3&&I&&y<16&&y>7,jump:I&&Math.random()<T*.088,slide:!I&&Math.random()<T*.1}}function p(_,T,C,w){const y=-Vs(T)*Hs(C),S=Vs(C),P=-Hs(T)*Hs(C);let x=null,R=w;for(const I of n){if(I===_||I.hp<=0||I.safe>0)continue;const U=I.x-_.x,A=I.z-_.z,F=I.sliding>0?1.11:1.86;for(const O of[.21,.5,.805]){const H=I.y+F*O-qr(_),q=U*y+H*S+A*P;if(q<0||q>R)continue;const K=(U-y*q)**2+(H-S*q)**2+(A-P*q)**2,j=(O>.8?.36:.405)+(_.bot?0:Math.min(.16,.005*q));K<=j**2&&i.world.clear(_.x,_.z,I.x,I.z)&&(x=I,R=q)}}return{q:x,end:[_.x+R*y,qr(_)+R*S,_.z+R*P]}}function E(_,T,C){const w=new Map,y=[],S=C?.68:1;for(const[P,x]of nM[T.pattern]){const{q:R,end:I}=p(_,_.yaw+P*S,_.pitch+x*S,T.range);R&&w.set(R,(w.get(R)||0)+T.damage),y.push(I)}f("cast",{id:_.id,stage:_.stage,at:[_.x,qr(_)-.25,_.z],ends:y,hit:[...w.keys()].map(P=>P.id)}),_.lastFire=r.clock,_.safe=0;for(const[P,x]of w)if(P.hp=Math.max(0,P.hp-x),P.hurt=4.2,!(P.hp>0)){if(P.dead=2.75,P.deaths++,P.active=0,P.by=_.id,_.score++,f("point",{id:_.id,out:P.id,stage:_.stage}),_.score===Dt.length){r.winner=_.id;return}d(_),_.delay=.33;break}}function M(_,T,C){const w=Lt[_.hero],y=Dt[_.stage];if(T.ability&&!_.cool&&(_.cool=w.cool,_.active=w.duration,_.hero===2&&Object.assign(_,{vy:15.6,grounded:!1,airJump:!0,sliding:0,coyote:0,jumpBuffer:0,jumpKind:"launch"}),_.hero===3&&(o(_.id,_.x,_.z,5.8),_.safe=0),f("power",{id:_.id})),T.throwGas&&_.hero===3&&!_.gasCool&&a(_),_.hurt||(_.hp=Math.min(100,_.hp+C*14)),_.reload>0){_.reload=Math.max(0,_.reload-C),_.reload||(_.ammo=y.capacity);return}if(_.burst>0){_.next<=0&&(_.burst--,_.next=.083,E(_,y,T.zoom));return}if(!_.ammo||T.reload&&_.ammo<y.capacity){_.reload=y.refill;return}!T.fire||_.delay>0||(_.ammo--,_.delay=y.delay,y.pattern==="burst"&&(_.burst=2,_.next=.083),E(_,y,T.zoom))}function b(_,T){if(!(r.winner>=0)){r.clock+=T,r.time++,r.clock>=0&&c(T);for(const C of n){if(r.clock<0){_[C.id]&&(C.yaw=_[C.id].yaw,C.pitch=_[C.id].pitch);continue}for(const y of["safe","hurt","active","cool","delay","next","gasCool","poison"])C[y]=Math.max(0,C[y]-T);if(!C.hp){C.dead=Math.max(0,C.dead-T),C.dead||h(C,!1);continue}const w=C.bot?g(C,T):_[C.id]||{yaw:C.yaw,pitch:C.pitch};if(Ru(C,w,i,T),M(C,w,T),r.winner>=0)break}}}return{state:r,tick:b,remove(_){const T=n.findIndex(C=>C.id===_);T>=0&&n.splice(T,1),n.length===1&&r.winner<0&&(r.winner=n[0].id)}}}const rM=[()=>hh(0),()=>hh(1),Cy,Oy],sM=i=>rM[i](),dn=(...i)=>new z(...i),{PI:_i,sin:gi,cos:pa,exp:Od,random:Jr}=Math,xh=dn(0,1,0),Fn=(i,e,t,n)=>i+(e-i)*(1-Od(-t*n)),js=new Fe(16777215),kd=new Fe(13037055),oM=new Fe(926516),Gl=Lt.map(i=>new Fe(i.color)),Wl=Dt.map(i=>new Fe(i.color));function aM(i){const e=new _n,t=new bt,n=dn(),r=new Fe,s=[];i.add(e);function o(x,R,I={}){const U=new xs({toneMapped:!1,...I}),A=new co(x,U,R);return A.instanceMatrix.setUsage(es),A.frustumCulled=!1,A.count=0,e.add(A),s.push(A),(F,O,H,q,K,j)=>{A.count>=R||(t.position.copy(F),O?t.quaternion.copy(O):t.quaternion.identity(),t.scale.set(H,q,K),t.updateMatrix(),A.setMatrixAt(A.count,t.matrix),A.setColorAt(A.count++,j))}}const a=o(new ri(1,1,1,6,1,!0),220),c=o(new ri(1,1,1,6,1,!0),110,{transparent:!0,depthWrite:!1,blending:Ea,opacity:.27}),l=o(new Vi(1,.018,4,42),70,{transparent:!0,depthWrite:!1,opacity:.87}),u=o(new Ba(1),340),f=o(new Su(1,22),24,{depthWrite:!1,transparent:!0,opacity:.26}),d=new Vt().setFromAxisAngle(dn(1,0,0),-_i/2),h=new Vt,m=dn(),v=dn(),g=dn(),p=dn(),E=[],M=[],b=[];function _(x,R,I,U,A=!1){n.subVectors(R,x);const F=n.length();F<.001||(h.setFromUnitVectors(xh,n.multiplyScalar(1/F)),m.lerpVectors(x,R,.5),a(m,h,I,F,I,U),A&&c(m,h,I*3.6,F,I*3.6,U))}function T(x,R,I,U){for(let A=0;A<U;A++){const F=dn(Jr()-.5,Jr()-.25,Jr()-.5).normalize().multiplyScalar(I*(.4+Jr()));M.push({at:x.clone(),v:F,age:0,c:A%4?R:js,life:.2+Jr()*.32,size:.018+Jr()*.037})}M.length>280&&M.splice(0,M.length-280)}function C(x,R,I,U,A=d){b.push({at:x.clone(),c:R,r:I,life:U,rotation:A,age:0}),b.length>48&&b.shift()}function w(x,R,I,U){const A=Wl[I],F=[.019,.012,.018,.013,.042,.018,.031,.019,.011,.014,.032,.053][I],O=[.121,.081,.13,.135,.186,.098,.162,.157,.092,.14,.174,.225][I];E.push({start:x,end:R,tint:A,width:F,time:O,age:0,stage:I}),E.length>48&&E.shift(),U&&T(R,A,2.6,6)}function y(x){for(const R of s)R.count=0;for(let R=E.length-1;R>=0;R--){const I=E[R],U=I.age/I.time;if(U>=1){E.splice(R,1);continue}const A=I.width*(1-U);v.lerpVectors(I.start,I.end,U*U*.95),g.copy(I.end),_(v,g,A,I.tint,!0);const F=.5+.35*U;if(p.lerpVectors(v,g,F),_(p,g,A*.53,js),[2,4,6,7,10,11].includes(I.stage)){h.setFromUnitVectors(dn(0,0,1),n);const O=.083+U*I.width*2;l(p,h,O,O,O,I.tint),u(p,h,A*2,A*2,A*4,js)}I.age+=x}for(let R=M.length-1;R>=0;R--){const I=M[R],U=I.age/I.life;if(U>=1){M.splice(R,1);continue}p.copy(I.at).addScaledVector(I.v,I.age*(1-U*.43)),p.y-=3*I.age*I.age,h.setFromUnitVectors(xh,n.copy(I.v).normalize());const A=I.size*(1-U);u(p,h,A,A*2.42,A,I.c),I.age+=x}for(let R=b.length-1;R>=0;R--){const I=b[R],U=I.age/I.life;if(U>=1){b.splice(R,1);continue}const A=.1+I.r*U*(2-U);p.copy(I.at),p.y+=U*.24,r.copy(I.c).lerp(js,.39*U),l(p,I.rotation,A,A,A*(1-U),r),I.age+=x}}function S(x,R,I,U){const A=x.position,F=Gl[R.hero],H=.48/(1+Math.max(0,A.y-U)*.31);p.set(A.x,U+.11,A.z),f(p,d,H,H*.76,1,oM);const q=R.safe>0,K=q?kd:F;if(!(!q&&!(R.active>0))){for(let j=0;j<2;j++){const G=(I*1.67+j*.5)%1;p.copy(A),p.y+=.08+G*(q?1.8:1.15);const J=q?.46+.153*gi(G*_i):.32+.13*gi(G*_i);l(p,d,J,J,J,K)}if(R.hero===0&&R.active>0)for(const j of[-1,1])v.set(.17*j,1.29,-.13).applyQuaternion(x.quaternion).add(A),g.copy(v),g.x-=(R.vx||0)*.119,g.z-=(R.vz||0)*.119,g.y-=.14,_(v,g,.012,K,!0)}}function P(){for(const x of s)x.visible=x.count>0,x.visible&&(x.instanceMatrix.needsUpdate=!0,x.instanceColor.needsUpdate=!0)}return{cast:w,pop:T,ripple:C,runner:S,update:y,commit:P,dispose(){i.remove(e);for(const x of s)x.geometry.dispose(),x.material.dispose(),x.dispose()}}}function cM(i){const{center:e,radius:t,world:n}=i,r=[],s=[],o=[],a=432;for(let l=0;l<=a;l++){const u=l*_i*2/a,f=e.x+t*pa(u),d=e.z+t*gi(u),h=n.floor(f,d);r.push(f,h-.1,d,f,h+3.1,d),s.push(l/a,0,l/a,1),l<a&&o.push(l*2,l*2+1,l*2+2,l*2+2,l*2+1,l*2+3)}const c=new at;return c.setAttribute("position",new Oe(r,3)),c.setAttribute("uv",new Oe(s,2)),c.setIndex(o),new gt(c,new Bt({transparent:!0,depthWrite:!1,side:gn,uniforms:{time:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float time;
    void main(){
      float post=1.-smoothstep(.025,.045,abs(fract(v.x*60.)-.5));
      float stripe=step(.57,fract(v.x*180.-v.y*1.8+time*.42));
      float a=.15*pow(1.-v.y,3.)+.55*post*pow(1.-v.y,2.);
      a+=.7*step(.061,v.y)*step(v.y,.086);
      a+=.34*stripe*step(.103,v.y)*step(v.y,.172);
      gl_FragColor=vec4(.09,.8,1.,a);
      #include <colorspace_fragment>
    }`}))}function lM(i,e){const t=sM(i.hero);t.traverse(u=>{u.castShadow=!1});const n=document.createElement("canvas");n.width=320,n.height=80;const r=n.getContext("2d"),s=new rd(n);s.colorSpace=tn,s.generateMipmaps=!1,s.minFilter=Gn;const o=new Rm(new td({map:s,depthWrite:!1,transparent:!0})),a=Lt[i.hero].color;let c="";function l(u,f){const d=Math.ceil(An(u,0,100)),h=d+"-"+f;c!==h&&(c=h,r.clearRect(0,0,320,80),r.fillStyle="rgba(8,15,31,.84)",r.fillRect(16,4,288,68),r.fillStyle=a,r.fillRect(16,4,7,68),r.font="900 34px system-ui, sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillStyle="#f7faff",r.fillText((ti[i.id]||Lt[i.hero].name).toUpperCase()+(f?"  ◇":""),160,29,243),r.fillStyle="#455366",r.fillRect(35,53,251,9),r.fillStyle=f?"#baf6ff":d<33?"#ff6559":a,r.fillRect(35,53,Math.max(1,251*d/100),9),s.needsUpdate=!0)}return e.add(t,o),{body:t,tag:o,label:l,life:-1,slide:0,speed:0,hp:100,dispose(){e.remove(t,o),t.userData.dispose(),s.dispose(),o.material.dispose()}}}async function uM(i,e=()=>{}){const t=new ty({canvas:i,antialias:!0,powerPreference:"high-performance"});t.autoClear=!1;const n=new Mf,r=new pn(66,1,.052,500),s=new Mf,o=new pn(65,1,.015,8),a=new Md(16772565,2.3);a.position.set(3,6,2),s.add(a,new xd(16776959,10205388,2));let c=0,l=0,u=1,f=0,d=0;function h(j=!1){const G=i.clientWidth||innerWidth,J=i.clientHeight||innerHeight;if(!j&&G===c&&J===l)return;c=G,l=J;const ue=Math.min(devicePixelRatio||1,2,Math.sqrt(214e4/(G*J)));t.setPixelRatio(ue*u),t.setSize(G,J,!1),r.aspect=o.aspect=G/J,r.updateProjectionMatrix(),o.updateProjectionMatrix()}h();const m=await fy(n,t,e),v=new Map;let g,p,E,M,b,_=-1,T=-1,C=0,w=0,y=0,S=0,P=0,x=0,R=0,I=0,U=0;function A(){for(const j of v.values())j.dispose();v.clear(),p&&(n.remove(p),p.geometry.dispose(),p.material.dispose()),M&&(s.remove(M),M.userData.dispose()),E?.dispose(),p=E=g=M=b=null,T=_=-1}function F(j,G){A(),g=j,E=aM(n),p=cM(g),n.add(p),C=f=d=S=U=0,r.rotation.set(G?.pitch||0,G?.yaw||0,0,"YXZ"),h()}function O(j,G,J){const ue=j.life!==T;ue&&(T=j.life,R=j.y,w=y=P=x=I=0,r.fov=66);const B=An(j.speed/9.2,0,1),X=An((j.speed-5.35)/3.85,0,1.38);I=Fn(I,j.hp>0?0:1,4.7,G),w=Fn(w,j.sliding>0?1:0,17,G),y=Fn(y,J&&j.hp>0?1:0,17,G),P=Fn(P,j.grounded&&j.hp>0?B*(1-w):0,11,G),S+=G*(5+B*7.6);const ne=(j.vx*pa(j.yaw)-j.vz*gi(j.yaw))/9.2;x=Fn(x,(-ne*.027-w*.051)*(1-y*.8),9,G),R=j.grounded?Fn(R,j.y,24,G):j.y;const be=R+1.59-w*.7-I*.72+gi(2*S)*.021*P*(1-y);r.position.set(j.x,be,j.z),r.rotation.set(j.pitch,j.yaw,x+I*.17,"YXZ"),r.fov=Fn(r.fov,66+7*X*(1-y)-y*22+w*2,11,G),r.updateProjectionMatrix(),m.update(r.position,ue),_!==j.stage&&(M&&(s.remove(M),M.userData.dispose()),_=j.stage,M=Hy(_),s.add(M),b=M.getObjectByName("origin"),U=ue?0:1),U=Fn(U,0,12,G);const ye=An(j.reload/Dt[_].refill,0,1),ze=gi(ye*_i),Qe=P*(1-y*.85);M.position.set(.018*Qe*gi(S)-ze*.02,-.012*Qe*pa(2*S)-U*.23-ze*.112-.043*w,.058*ze),M.rotation.set(U*-.24+ze*.074,ze*.2,-x+gi(S)*Qe*.035+ze*.34),M.userData.update(C,G,y,r.aspect)}function H(j,G,J){const ue=2*Math.tan(r.fov*_i/360)/l;for(const[B,X]of v)j.players.some(ne=>ne.id===B)||(X.dispose(),v.delete(B));for(const B of j.players){if(B.id===G.id)continue;let X=v.get(B.id);X||(X=lM(B,n),v.set(B.id,X));const{body:ne,tag:be}=X;if(ne.visible=be.visible=B.hp>0,!ne.visible)continue;const ye=ne.position,ze=B.life===X.life?1-Od(-25*J):1;ye.x+=(B.x-ye.x)*ze,ye.y+=(B.y-ye.y)*ze,ye.z+=(B.z-ye.z)*ze;const Qe=B.yaw+_i-ne.rotation.y;ne.rotation.y+=Math.atan2(gi(Qe),pa(Qe))*ze,X.speed=Fn(X.speed,An(B.speed/8.3,0,1),13,J),X.slide=Fn(X.slide,B.sliding>0?1:0,16,J),X.hp=B.life===X.life?Fn(X.hp,B.hp,17,J):B.hp,X.life=B.life;const k=An(1-(j.clock-B.lastFire)*5,0,1);ne.userData.update(C+B.id*.593,X.speed,X.slide,!B.grounded,k,!1),E.runner(ne,B,C,m.floor(ye.x,ye.z));const ae=ye.distanceTo(r.position);if(be.visible=ae<63&&g.world.clear(G.x,G.z,B.x,B.z),be.visible){X.label(X.hp,B.safe>0);const re=An(110-ae*1.2,57,104)*ae*ue;be.position.set(ye.x,ye.y+2.025-.68*X.slide+re*.126,ye.z),be.scale.set(re,re*.25,1),be.material.opacity=An((63-ae)/13,0,1)}}}function q(j,G,J){const ue=j.id===J.id;if(j.type==="cast"){const B=dn(...j.at);if(ue){M.userData.fire(),b.getWorldPosition(B);const X=Math.tan(r.fov*_i/360)/Math.tan(o.fov*_i/360);B.x*=X,B.y*=X,B.applyQuaternion(r.quaternion).add(r.position)}for(const X of j.ends){const ne=dn(...X),be=Math.ceil(B.distanceTo(ne)*3);for(let ye=1;ye<be;ye++){const ze=ye/be,Qe=B.x+(ne.x-B.x)*ze,k=B.z+(ne.z-B.z)*ze,ae=B.y+(ne.y-B.y)*ze;if(ae<m.floor(Qe,k)||g.world.blocked(Qe,k)){ne.set(Qe,ae,k),j.hit.length||E.pop(ne,Wl[j.stage],1.26,3);break}}E.cast(B,ne,j.stage,j.hit.length>0)}}else if(j.type==="point"){const B=G.players.find(ne=>ne.id===j.out);if(!B)return;const X=dn(B.x,B.y+.1,B.z);E.ripple(X,Wl[j.stage],1.72,.43),X.y+=B.sliding?.53:.96,E.pop(X,Gl[B.hero],4.4,47),E.pop(X,js,3.1,12)}else if(j.type==="power"){const B=ue?J:G.players.find(be=>be.id===j.id);if(!B)return;const X=dn(B.x,B.y+.16,B.z),ne=Gl[B.hero];E.ripple(X,ne,B.hero===1?18:2.25,B.hero===1?1:.46),B.hero===1&&(X.y+=.53,E.ripple(X,kd,11,.76)),E.pop(X,ne,B.hero===2?5.3:2.5,19)}}function K(j,G,J,ue=!1,B=[]){if(!(!g||!G)){if(J=An(J,0,.1),C+=J,C>1&&J>0&&(d+=J,f++),d>2){const X=f/d,ne=An(u+(X<39?-.14:X>57?.07:0),.6,1);f=d=0,ne!==u&&(u=ne,h(!0))}h(),O(G,J,ue),p.material.uniforms.time.value=C;for(const X of B)q(X,j,G);E.update(J),H(j,G,J),E.commit(),t.clear(),t.render(n,r),G.hp>0&&(t.clearDepth(),t.render(s,o))}}return{world:m,scene:n,camera:r,begin:F,frame:K,stop:A}}const kc={Space:"jump",KeyC:"slide",ControlLeft:"slide",ControlRight:"slide",KeyQ:"ability",KeyG:"throwGas",KeyR:"reload"},fM=new Set(["KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight","KeyF","Tab","ArrowLeft","ArrowRight","ArrowDown","ArrowUp","Escape","KeyP"]),wi=(i,e,t)=>Math.min(t,Math.max(e,i));function hM(i,e){const t=i.ownerDocument,n=t.defaultView,r=G=>t.getElementById(G),s=e.active,o=new Set,a=new Set,c=new Map,l=r("stick"),u=l?.firstElementChild,f=new AbortController,d=(G,J,ue)=>G?.addEventListener(J,ue,{signal:f.signal});let h=0,m=0,v=1,g=0,p=0,E=!1,M=!1,b=!1,_=!1,T=!1,C=!1,w=0,y=!1;const S=G=>{for(const J of c.values())if(J.kind===G)return!0;return!1},P=()=>M||S("aim"),x=()=>{const G=o.has("Tab")||S("board");b!==G&&(b=G,e.board?.(G))},R=()=>{g=p=0,u&&(u.style.transform="none")};function I(){w++,o.clear(),a.clear(),M=E=_=T=C=!1;const G=Array.from(c);c.clear();for(const[J,{node:ue}]of G)ue.hasPointerCapture?.(J)&&ue.releasePointerCapture(J);R(),x(),t.pointerLockElement===i&&t.exitPointerLock?.()}function U(){!s()||y||(y=!0,I(),e.pause?.())}function A(){if(y=!1,n.matchMedia("(pointer: coarse)").matches)return;if(t.pointerLockElement===i){C=!0;return}if(!i.requestPointerLock){_=!0;return}if(T)return;const G=++w;_=!1,T=!0;const J=()=>{G!==w||C||(T=!1,_=!0)};try{i.requestPointerLock()?.then(()=>{G===w&&t.pointerLockElement===i&&(C=!0,T=_=!1)},J)}catch{J()}}d(t,"pointerlockchange",()=>{if(t.pointerLockElement===i){if(!s()||y||!T&&!C){t.exitPointerLock?.();return}C=!0,T=_=!1}else C&&(C=!1,U())}),d(t,"pointerlockerror",()=>{T&&!C&&(_=!0,T=!1)}),d(n,"blur",U),d(t,"visibilitychange",()=>{t.hidden&&U()}),d(r("pause"),"click",U);function F(G){G==="jump"&&!a.has(G)&&e.sound?.("jump"),a.add(G)}d(n,"keydown",G=>{if(!s()||y||G.altKey||G.metaKey)return;const J=G.code;if(!(!fM.has(J)&&!kc[J])&&(G.preventDefault(),!(G.repeat||o.has(J)))){if(J==="Escape"||J==="KeyP"){U();return}o.add(J),J==="Tab"&&x(),J==="KeyF"&&a.add("fire"),kc[J]&&F(kc[J])}}),d(n,"keyup",G=>{o.delete(G.code),G.code==="Tab"&&x()});function O(G,J,ue){const B=(ue?.0047:.00208)*v*(P()?.53:1);h-=G*B,m=wi(m-J*B,-1.45,1.45)}d(t,"mousemove",G=>{s()&&!y&&(t.pointerLockElement===i||_&&G.target===i)&&O(G.movementX,G.movementY,!1)}),d(i,"contextmenu",G=>{s()&&G.preventDefault()}),d(i,"pointerdown",G=>{!s()||y||G.pointerType!=="mouse"||(G.button===0&&(E=!0,a.add("fire")),G.button===2&&(M=!0),_&&A())}),d(n,"mousedown",G=>{!s()||y||G.target!==i||(G.button===0&&(E=!0,a.add("fire")),G.button===2&&(M=!0))}),d(n,"mouseup",G=>{G.button===0&&(E=!1),G.button===2&&(M=!1)});function H(G,J){const ue=(G.clientX-J.x)/J.radius,B=(G.clientY-J.y)/J.radius,X=Math.hypot(ue,B),ne=wi((X-.095)/.905,0,1)/Math.max(.001,X);g=ue*ne,p=B*ne,u&&(u.style.transform="translate("+g*J.radius*.79+"px,"+p*J.radius*.79+"px)")}function q(G){const J=c.get(G.pointerId);J&&(c.delete(G.pointerId),J.kind==="stick"&&R(),J.kind==="board"&&x())}function K(G,J,ue){d(G,"pointerdown",B=>{if(!s()||y||J==="look"&&B.pointerType==="mouse"||S(J))return;B.preventDefault();const X={node:G,kind:J,x:B.clientX,y:B.clientY};if(c.set(B.pointerId,X),G.setPointerCapture?.(B.pointerId),J==="stick"){const ne=G.getBoundingClientRect();X.x=ne.x+ne.width/2,X.y=ne.y+ne.height/2,X.radius=Math.max(1,Math.min(ne.width,ne.height)*.38),H(B,X)}J==="board"&&x(),ue&&F(ue)}),d(G,"pointermove",B=>{if(!s()||y)return;const X=c.get(B.pointerId);!X||X.node!==G||(J==="stick"&&H(B,X),(J==="look"||J==="fire"||J==="aim")&&(O(B.clientX-X.x,B.clientY-X.y,!0),X.x=B.clientX,X.y=B.clientY))}),d(G,"lostpointercapture",q)}d(n,"pointerup",q),d(n,"pointercancel",G=>{G.pointerType==="mouse"&&(E=M=!1),q(G)}),K(i,"look"),K(l,"stick");for(const[G,J]of Object.entries({slide:"slide",fire:"fire",boost:"jump",aim:null,reload:"reload",skill:"ability",throwGas:"throwGas",board:null}))K(r(G),G,J);function j(G=0){const J=s()&&!y,ue=ne=>+(J&&o.has(ne)),B=ne=>J&&a.has(ne);if(J){const ne=wi(G,0,.1)*v*(P()?.53:1);h+=(ue("ArrowLeft")-ue("ArrowRight"))*2.35*ne,m=wi(m+(ue("ArrowUp")-ue("ArrowDown"))*1.68*ne,-1.45,1.45)}const X={forward:J?wi(ue("KeyW")-ue("KeyS")-p,-1,1):0,right:J?wi(ue("KeyD")-ue("KeyA")+g,-1,1):0,sprint:J&&!!(ue("ShiftLeft")||ue("ShiftRight")||Math.hypot(g,p)>.88),jump:B("jump"),slide:B("slide"),ability:B("ability"),throwGas:B("throwGas"),reload:B("reload"),fire:J&&!!(E||ue("KeyF")||B("fire")||S("fire")),zoom:J&&P(),yaw:h,pitch:m};return a.clear(),X}return{grab:A,reset:I,sample:j,setLook(G,J=0){h=G,m=wi(J,-1.45,1.45)},get zoom(){return s()&&!y&&P()},get sensitivity(){return v},set sensitivity(G){Number.isFinite(Number(G))&&(v=wi(Number(G),.1,4))},dispose(){I(),f.abort()}}}const dM=Math.PI*2,Gs=i=>Math.max(0,Math.min(1,i)),Bc=640,zc=i=>i&&Number.isFinite(i.x)&&Number.isFinite(i.y)&&Number.isFinite(i.z);function pM(i){const e=new _n;e.name="Stink clouds";let t=0,n=0;const r=new Map,s=new si(1,1),o=new ao(new Float32Array(Bc*4),4).setUsage(es);s.setAttribute("params",o);const a=new Bt({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{seconds:{value:0}},vertexShader:`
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
      }`}),c=new co(s,a,Bc);c.instanceMatrix.setUsage(es),c.frustumCulled=!1,c.count=0,c.renderOrder=3,e.add(c);const l=new Cu(.978,1,80);l.rotateX(-Math.PI/2);const u=new ao(new Float32Array(12),1).setUsage(es);l.setAttribute("opacity",u);const f=new co(l,new Bt({transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),12);f.instanceMatrix.setUsage(es),f.count=0,f.frustumCulled=!1,e.add(f);const d=new gt(new si(2,2),new Bt({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{strength:{value:0}},vertexShader:"varying vec2 v;void main(){v=position.xy; gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform float strength; varying vec2 v; void main(){
      float border=smoothstep(.37,1.35,length(v));
      gl_FragColor=vec4(.37,.86,.055,strength*(.035+border*.39));
      #include <colorspace_fragment>
    }`}));d.frustumCulled=!1,d.renderOrder=100,e.add(d);const h=new Ye;function m(p,E,M,b,_,T,C,w=0,y=0){c.count>=Bc||C<.005||(h.makeScale(_,T,1).setPosition(E,M,b),c.setMatrixAt(c.count,h),o.setXYZW(c.count++,p,C,w,y))}function v(p,E,M){t+=Math.min(.1,Math.max(0,M||0)),e.parent||i.add(e),c.count=f.count=0;const b=typeof E=="number"?p.players?.find(w=>w.id===E):E,_=Gs((b?.poison||0)*1.6);let T=0;for(const w of p.clouds||[]){if(!zc(w)||!(w.r>0&&w.r<10)||!(w.ttl>0)||f.count>=12)continue;const y=Math.max(0,4.5-w.ttl),S=Gs(y*8+.23)*Gs(w.ttl*1.8),P=w.r*(1-.76*Math.exp(-y*10));if(zc(b)&&b.hp>0){const x=Math.hypot(w.x-b.x,w.z-b.z),R=Gs((P+1.3-x)/2.65)*Gs((3.8-Math.abs(w.y-b.y))/1.8);T=Math.max(T,R*S*(b.id===w.owner?.24:.52))}h.makeScale(P,P,P).setPosition(w.x,w.y+.094,w.z),f.setMatrixAt(f.count,h),u.setX(f.count++,.58*S);for(let x=0;x<23;x++){const R=x*2.39996+y*(.43+.02*(x%7)),I=P*(.2+.58*Math.sqrt(x/23))*(1+.07*Math.sin(y*2+x)),U=P*(.66+.14*Math.cos(R*4)),A=w.y+.36+x%4*.34+.22*Math.sin(R+y*2.4);m(0,w.x+Math.cos(R)*I,A,w.z+Math.sin(R)*I,U,1.6+U*.25,S*(x%4===0?.38:.29),x*3.4,-(x%3)*.048)}for(let x=0;x<26;x++){const R=(y*(.49+x%4*.075)+x*.618)%1,I=x*2.71+y*.8+R*.8,U=P*(.33+.57*(x*.531%1))*(1-.13*R),A=(.095+.092*(x%3))*(.8+.35*R);m(1,w.x+Math.cos(I)*U,w.y+.15+R*2.42,w.z+Math.sin(I)*U,A,A,.92*S*Math.sin(Math.PI*R))}}for(const w of p.orbs||[]){if(!zc(w))continue;let y=r.get(w.id);y||(y=[],r.set(w.id,y));const S=y[0];(!S||Math.hypot(S.x-w.x,S.y-w.y,S.z-w.z)>.08)&&(y.unshift({x:w.x,y:w.y,z:w.z}),y.length>9&&y.pop());for(let P=y.length-1;P>=0;P--){const x=1-P/10,R=y[P];m(2,R.x,R.y,R.z,.85*x,.85*x,P?.68*x:1)}m(1,w.x,w.y,w.z,.41,.41,.94);for(let P=0;P<3;P++){const x=t*9+P*dM/3;m(2,w.x+.19*Math.cos(x),w.y+.19*Math.sin(x),w.z+.15*Math.sin(x+.35),.14,.14,.94)}}for(const w of r.keys())p.orbs?.some(y=>y.id===w)||r.delete(w);a.uniforms.seconds.value=t;const C=b?.hp>0?Math.max(T,_):0;n+=(C-n)*(1-Math.exp(-M*9)),d.visible=n>.005,d.material.uniforms.strength.value=n*(.94+.06*Math.sin(t*5)),c.visible=c.count>0,f.visible=f.count>0,c.visible&&(c.instanceMatrix.needsUpdate=o.needsUpdate=!0),f.visible&&(f.instanceMatrix.needsUpdate=u.needsUpdate=!0)}function g(){e.removeFromParent(),r.clear(),t=n=0;for(const p of e.children)p.geometry.dispose(),p.material.dispose(),p.isInstancedMesh&&p.dispose()}return{frame:v,stop:g}}class mM{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){const e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){const e=[];for(const t of this._parts)e.push(t);return gM(e).buffer}}function gM(i){let e=0;for(const r of i)e+=r.byteLength;const t=new Uint8Array(e);let n=0;for(const r of i){const s=new Uint8Array(r.buffer,r.byteOffset,r.byteLength);t.set(s,n),n+=r.byteLength}return t}function Bd(i){return new _M(i).unpack()}function zd(i){const e=new vM,t=e.pack(i);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}class _M{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){const e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){const e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){const e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){const e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){const e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){const e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){const e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){const e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){const e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);const t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){const t=this.read(e);let n=0,r="",s,o;for(;n<e;)s=t[n],s<160?(o=s,n++):(s^192)<32?(o=(s&31)<<6|t[n+1]&63,n+=2):(s^224)<16?(o=(s&15)<<12|(t[n+1]&63)<<6|t[n+2]&63,n+=3):(o=(s&7)<<18|(t[n+1]&63)<<12|(t[n+2]&63)<<6|t[n+3]&63,n+=4),r+=String.fromCodePoint(o);return this.index+=e,r}unpack_array(e){const t=new Array(e);for(let n=0;n<e;n++)t[n]=this.unpack();return t}unpack_map(e){const t={};for(let n=0;n<e;n++){const r=this.unpack();t[r]=this.unpack()}return t}unpack_float(){const e=this.unpack_uint32(),t=e>>31,n=(e>>23&255)-127,r=e&8388607|8388608;return(t===0?1:-1)*r*2**(n-23)}unpack_double(){const e=this.unpack_uint32(),t=this.unpack_uint32(),n=e>>31,r=(e>>20&2047)-1023,o=(e&1048575|1048576)*2**(r-20)+t*2**(r-52);return(n===0?1:-1)*o}read(e){const t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}}class vM{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{const t=e.constructor;if(e instanceof Array){const n=this.pack_array(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){const n=e;this.pack_bin(new Uint8Array(n.buffer,n.byteOffset,n.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(n=>{this.pack_bin(new Uint8Array(n)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){const n=this.pack_object(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){const t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){const t=this._textEncoder.encode(e),n=t.length;if(n<=15)this.pack_uint8(176+n);else if(n<=65535)this._bufferBuilder.append(216),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(n);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){const t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");const n=r=>{if(r<t){const s=this.pack(e[r]);return s instanceof Promise?s.then(()=>n(r+1)):n(r+1)}};return n(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);const n=Math.floor(Math.log(e)/Math.LN2),r=e/2**n-1,s=Math.floor(r*2**52),o=2**32,a=t<<31|n+1023<<20|s/o&1048575,c=s%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(c)}pack_object(e){const t=Object.keys(e),n=t.length;if(n<=15)this.pack_uint8(128+n);else if(n<=65535)this._bufferBuilder.append(222),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(n);else throw new Error("Invalid length");const r=s=>{if(s<t.length){const o=t[s];if(e.hasOwnProperty(o)){this.pack(o);const a=this.pack(e[o]);if(a instanceof Promise)return a.then(()=>r(s+1))}return r(s+1)}};return r(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){const t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){const t=e/4294967296,n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){const t=Math.floor(e/4294967296),n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}constructor(){this._bufferBuilder=new mM,this._textEncoder=new TextEncoder}}let Vd=!0,Hd=!0;function Ys(i,e,t){const n=i.match(e);return n&&n.length>=t&&parseFloat(n[t],10)}function Mr(i,e,t){if(!i.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){Pu("Unable to polyfill events");return}const r=i.RTCPeerConnection.prototype,s=r.addEventListener;r.addEventListener=function(a,c){if(a!==e)return s.apply(this,arguments);const l=u=>{const f=t(u);f&&(c.handleEvent?c.handleEvent(f):c(f))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(c,l),s.apply(this,[a,l])};const o=r.removeEventListener;r.removeEventListener=function(a,c){if(a!==e||!this._eventMap||!this._eventMap[e])return o.apply(this,arguments);if(!this._eventMap[e].has(c))return o.apply(this,arguments);const l=this._eventMap[e].get(c);return this._eventMap[e].delete(c),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,l])},Object.defineProperty(r,"on"+e,{get(){return this["_on"+e]},set(a){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),a&&this.addEventListener(e,this["_on"+e]=a)},enumerable:!0,configurable:!0})}function xM(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(Vd=i,i?"adapter.js logging disabled":"adapter.js logging enabled")}function yM(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(Hd=!i,"adapter.js deprecation warnings "+(i?"disabled":"enabled"))}function Pu(){if(typeof window=="object"){if(Vd)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function Iu(i,e){Hd&&console.warn(i+" is deprecated, please use "+e+" instead.")}function MM(i){const e={browser:null,version:null};if(typeof i>"u"||!i.navigator||!i.navigator.userAgent)return e.browser="Not a browser.",e;const{navigator:t}=i;if(t.userAgentData&&t.userAgentData.brands){const n=t.userAgentData.brands.find(r=>r.brand==="Chromium");if(n){const r=parseInt(n.version,10);if(r>=90)return{browser:"chrome",version:r}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(Ys(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||i.isSecureContext===!1&&i.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(Ys(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(i.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(Ys(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=i.RTCRtpTransceiver&&"currentDirection"in i.RTCRtpTransceiver.prototype,e._safariVersion=Ys(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function yh(i){return Object.prototype.toString.call(i)==="[object Object]"}function Gd(i){return yh(i)?Object.keys(i).reduce(function(e,t){const n=yh(i[t]),r=n?Gd(i[t]):i[t],s=n&&!Object.keys(r).length;return r===void 0||s?e:Object.assign(e,{[t]:r})},{}):i}function Xl(i,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(n=>{n.endsWith("Id")?Xl(i,i.get(e[n]),t):n.endsWith("Ids")&&e[n].forEach(r=>{Xl(i,i.get(r),t)})}))}function Mh(i,e,t){const n=t?"outbound-rtp":"inbound-rtp",r=new Map;if(e===null)return r;const s=[];return i.forEach(o=>{o.type==="track"&&o.trackIdentifier===e.id&&s.push(o)}),s.forEach(o=>{i.forEach(a=>{a.type===n&&a.trackId===o.id&&Xl(i,a,r)})}),r}const Sh=Pu;function Wd(i,e){if(e.version>=64)return;const t=i&&i.navigator;if(!t.mediaDevices)return;const n=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;const c={};return Object.keys(a).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;const u=typeof a[l]=="object"?a[l]:{ideal:a[l]};u.exact!==void 0&&typeof u.exact=="number"&&(u.min=u.max=u.exact);const f=function(d,h){return d?d+h.charAt(0).toUpperCase()+h.slice(1):h==="deviceId"?"sourceId":h};if(u.ideal!==void 0){c.optional=c.optional||[];let d={};typeof u.ideal=="number"?(d[f("min",l)]=u.ideal,c.optional.push(d),d={},d[f("max",l)]=u.ideal,c.optional.push(d)):(d[f("",l)]=u.ideal,c.optional.push(d))}u.exact!==void 0&&typeof u.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[f("",l)]=u.exact):["min","max"].forEach(d=>{u[d]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[f(d,l)]=u[d])})}),a.advanced&&(c.optional=(c.optional||[]).concat(a.advanced)),c},r=function(a,c){if(e.version>=61)return c(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){const l=function(u,f,d){f in u&&!(d in u)&&(u[d]=u[f],delete u[f])};a=JSON.parse(JSON.stringify(a)),l(a.audio,"autoGainControl","googAutoGainControl"),l(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=n(a.audio)}if(a&&typeof a.video=="object"){let l=a.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});const u=e.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!u)){delete a.video.facingMode;let f;if(l.exact==="environment"||l.ideal==="environment"?f=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(f=["front"]),f)return t.mediaDevices.enumerateDevices().then(d=>{d=d.filter(m=>m.kind==="videoinput");let h=d.find(m=>f.some(v=>m.label.toLowerCase().includes(v)));return!h&&d.length&&f.includes("back")&&(h=d[d.length-1]),h&&(a.video.deviceId=l.exact?{exact:h.deviceId}:{ideal:h.deviceId}),a.video=n(a.video),Sh("chrome: "+JSON.stringify(a)),c(a)})}a.video=n(a.video)}return Sh("chrome: "+JSON.stringify(a)),c(a)},s=function(a){return e.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,c,l){r(a,u=>{t.webkitGetUserMedia(u,c,f=>{l&&l(s(f))})})};if(t.getUserMedia=o.bind(t),t.mediaDevices.getUserMedia){const a=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(c){return r(c,l=>a(l).then(u=>{if(l.audio&&!u.getAudioTracks().length||l.video&&!u.getVideoTracks().length)throw u.getTracks().forEach(f=>{f.stop()}),new DOMException("","NotFoundError");return u},u=>Promise.reject(s(u))))}}}function Xd(i){i.MediaStream=i.MediaStream||i.webkitMediaStream}function $d(i,e){if(!(e.version>102))if(typeof i=="object"&&i.RTCPeerConnection&&!("ontrack"in i.RTCPeerConnection.prototype)){Object.defineProperty(i.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(n){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=n)},enumerable:!0,configurable:!0});const t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=r=>{r.stream.addEventListener("addtrack",s=>{let o;i.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===s.track.id):o={track:s.track};const a=new Event("track");a.track=s.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[r.stream],this.dispatchEvent(a)}),r.stream.getTracks().forEach(s=>{let o;i.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===s.id):o={track:s};const a=new Event("track");a.track=s,a.receiver=o,a.transceiver={receiver:o},a.streams=[r.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else Mr(i,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function jd(i){if(typeof i=="object"&&i.RTCPeerConnection&&!("getSenders"in i.RTCPeerConnection.prototype)&&"createDTMFSender"in i.RTCPeerConnection.prototype){const e=function(r,s){return{track:s,get dtmf(){return this._dtmf===void 0&&(s.kind==="audio"?this._dtmf=r.createDTMFSender(s):this._dtmf=null),this._dtmf},_pc:r}};if(!i.RTCPeerConnection.prototype.getSenders){i.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};const r=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(a,c){let l=r.apply(this,arguments);return l||(l=e(this,a),this._senders.push(l)),l};const s=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(a){s.apply(this,arguments);const c=this._senders.indexOf(a);c!==-1&&this._senders.splice(c,1)}}const t=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(s){this._senders=this._senders||[],t.apply(this,[s]),s.getTracks().forEach(o=>{this._senders.push(e(this,o))})};const n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(s){this._senders=this._senders||[],n.apply(this,[s]),s.getTracks().forEach(o=>{const a=this._senders.find(c=>c.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof i=="object"&&i.RTCPeerConnection&&"getSenders"in i.RTCPeerConnection.prototype&&"createDTMFSender"in i.RTCPeerConnection.prototype&&i.RTCRtpSender&&!("dtmf"in i.RTCRtpSender.prototype)){const e=i.RTCPeerConnection.prototype.getSenders;i.RTCPeerConnection.prototype.getSenders=function(){const n=e.apply(this,[]);return n.forEach(r=>r._pc=this),n},Object.defineProperty(i.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function Yd(i,e){if(e.version>=67||!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender&&i.RTCRtpReceiver))return;if(!("getStats"in i.RTCRtpSender.prototype)){const n=i.RTCPeerConnection.prototype.getSenders;n&&(i.RTCPeerConnection.prototype.getSenders=function(){const o=n.apply(this,[]);return o.forEach(a=>a._pc=this),o});const r=i.RTCPeerConnection.prototype.addTrack;r&&(i.RTCPeerConnection.prototype.addTrack=function(){const o=r.apply(this,arguments);return o._pc=this,o}),i.RTCRtpSender.prototype.getStats=function(){const o=this;return this._pc.getStats().then(a=>Mh(a,o.track,!0))}}if(!("getStats"in i.RTCRtpReceiver.prototype)){const n=i.RTCPeerConnection.prototype.getReceivers;n&&(i.RTCPeerConnection.prototype.getReceivers=function(){const s=n.apply(this,[]);return s.forEach(o=>o._pc=this),s}),Mr(i,"track",r=>(r.receiver._pc=r.srcElement,r)),i.RTCRtpReceiver.prototype.getStats=function(){const s=this;return this._pc.getStats().then(o=>Mh(o,s.track,!1))}}if(!("getStats"in i.RTCRtpSender.prototype&&"getStats"in i.RTCRtpReceiver.prototype))return;const t=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof i.MediaStreamTrack){const r=arguments[0];let s,o,a;return this.getSenders().forEach(c=>{c.track===r&&(s?a=!0:s=c)}),this.getReceivers().forEach(c=>(c.track===r&&(o?a=!0:o=c),c.track===r)),a||s&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):s?s.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function qd(i){i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};const e=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};const c=e.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(c)===-1&&this._shimmedLocalStreams[a.id].push(c):this._shimmedLocalStreams[a.id]=[a,c],c};const t=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(l=>{if(this.getSenders().find(f=>f.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});const a=this.getSenders();t.apply(this,arguments);const c=this.getSenders().filter(l=>a.indexOf(l)===-1);this._shimmedLocalStreams[o.id]=[o].concat(c)};const n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],n.apply(this,arguments)};const r=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{const c=this._shimmedLocalStreams[a].indexOf(o);c!==-1&&this._shimmedLocalStreams[a].splice(c,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),r.apply(this,arguments)}}function Jd(i,e){if(!i.RTCPeerConnection)return;if(i.RTCPeerConnection.prototype.addTrack&&e.version>=65)return qd(i);const t=i.RTCPeerConnection.prototype.getLocalStreams;i.RTCPeerConnection.prototype.getLocalStreams=function(){const u=t.apply(this);return this._reverseStreams=this._reverseStreams||{},u.map(f=>this._reverseStreams[f.id])};const n=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(u){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},u.getTracks().forEach(f=>{if(this.getSenders().find(h=>h.track===f))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[u.id]){const f=new i.MediaStream(u.getTracks());this._streams[u.id]=f,this._reverseStreams[f.id]=u,u=f}n.apply(this,[u])};const r=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(u){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},r.apply(this,[this._streams[u.id]||u]),delete this._reverseStreams[this._streams[u.id]?this._streams[u.id].id:u.id],delete this._streams[u.id]},i.RTCPeerConnection.prototype.addTrack=function(u,f){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");const d=[].slice.call(arguments,1);if(d.length!==1||!d[0].getTracks().find(v=>v===u))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(v=>v.track===u))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};const m=this._streams[f.id];if(m)m.addTrack(u),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{const v=new i.MediaStream([u]);this._streams[f.id]=v,this._reverseStreams[v.id]=f,this.addStream(v)}return this.getSenders().find(v=>v.track===u)};function s(l,u){let f=u.sdp;return Object.keys(l._reverseStreams||[]).forEach(d=>{const h=l._reverseStreams[d],m=l._streams[h.id];f=f.replace(new RegExp(m.id,"g"),h.id)}),new RTCSessionDescription({type:u.type,sdp:f})}function o(l,u){let f=u.sdp;return Object.keys(l._reverseStreams||[]).forEach(d=>{const h=l._reverseStreams[d],m=l._streams[h.id];f=f.replace(new RegExp(h.id,"g"),m.id)}),new RTCSessionDescription({type:u.type,sdp:f})}["createOffer","createAnswer"].forEach(function(l){const u=i.RTCPeerConnection.prototype[l],f={[l](){const d=arguments;return arguments.length&&typeof arguments[0]=="function"?u.apply(this,[m=>{const v=s(this,m);d[0].apply(null,[v])},m=>{d[1]&&d[1].apply(null,m)},arguments[2]]):u.apply(this,arguments).then(m=>s(this,m))}};i.RTCPeerConnection.prototype[l]=f[l]});const a=i.RTCPeerConnection.prototype.setLocalDescription;i.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};const c=Object.getOwnPropertyDescriptor(i.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(i.RTCPeerConnection.prototype,"localDescription",{get(){const l=c.get.apply(this);return l.type===""?l:s(this,l)}}),i.RTCPeerConnection.prototype.removeTrack=function(u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!u._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(u._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let d;Object.keys(this._streams).forEach(h=>{this._streams[h].getTracks().find(v=>u.track===v)&&(d=this._streams[h])}),d&&(d.getTracks().length===1?this.removeStream(this._reverseStreams[d.id]):d.removeTrack(u.track),this.dispatchEvent(new Event("negotiationneeded")))}}function $l(i,e){!i.RTCPeerConnection&&i.webkitRTCPeerConnection&&(i.RTCPeerConnection=i.webkitRTCPeerConnection),i.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){const n=i.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[t]=r[t]})}function Kd(i,e){e.version>102||Mr(i,"negotiationneeded",t=>{const n=t.target;if(!((e.version<72||n.getConfiguration&&n.getConfiguration().sdpSemantics==="plan-b")&&n.signalingState!=="stable"))return t})}const bh=Object.freeze(Object.defineProperty({__proto__:null,fixNegotiationNeeded:Kd,shimAddTrackRemoveTrack:Jd,shimAddTrackRemoveTrackWithNative:qd,shimGetSendersWithDtmf:jd,shimGetUserMedia:Wd,shimMediaStream:Xd,shimOnTrack:$d,shimPeerConnection:$l,shimSenderReceiverGetStats:Yd},Symbol.toStringTag,{value:"Module"}));function Zd(i,e){const t=i&&i.navigator;if(!t.mediaDevices)return;const n=i&&i.MediaStreamTrack;if(t.getUserMedia=function(r,s,o){Iu("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(r).then(s,o)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){const r=function(o,a,c){a in o&&!(c in o)&&(o[c]=o[a],delete o[a])},s=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),r(o.audio,"autoGainControl","mozAutoGainControl"),r(o.audio,"noiseSuppression","mozNoiseSuppression")),s(o)},n&&n.prototype.getSettings){const o=n.prototype.getSettings;n.prototype.getSettings=function(){const a=o.apply(this,arguments);return r(a,"mozAutoGainControl","autoGainControl"),r(a,"mozNoiseSuppression","noiseSuppression"),a}}if(n&&n.prototype.applyConstraints){const o=n.prototype.applyConstraints;n.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),r(a,"autoGainControl","mozAutoGainControl"),r(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function SM(i,e){i.navigator.mediaDevices&&(i.navigator.mediaDevices&&"getDisplayMedia"in i.navigator.mediaDevices||(i.navigator.mediaDevices.getDisplayMedia=function(n){if(!(n&&n.video)){const r=new DOMException("getDisplayMedia without video constraints is undefined");return r.name="NotFoundError",r.code=8,Promise.reject(r)}return n.video===!0?n.video={mediaSource:e}:n.video.mediaSource=e,i.navigator.mediaDevices.getUserMedia(n)}))}function Qd(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function jl(i,e){typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||(!i.RTCPeerConnection&&i.mozRTCPeerConnection&&(i.RTCPeerConnection=i.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){const n=i.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[t]=r[t]}))}function e0(i,e){if(typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||e.version>=151)return;const t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},n=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){const[s,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):n.apply(this,[s||null]).then(c=>{if(e.version<53&&!o)try{c.forEach(l=>{l.type=t[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((u,f)=>{c.set(f,Object.assign({},u,{type:t[u.type]||u.type}))})}return c}).then(o,a)}}function t0(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpSender.prototype)return;const e=i.RTCPeerConnection.prototype.getSenders;e&&(i.RTCPeerConnection.prototype.getSenders=function(){const r=e.apply(this,[]);return r.forEach(s=>s._pc=this),r});const t=i.RTCPeerConnection.prototype.addTrack;t&&(i.RTCPeerConnection.prototype.addTrack=function(){const r=t.apply(this,arguments);return r._pc=this,r}),i.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function n0(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpReceiver.prototype)return;const e=i.RTCPeerConnection.prototype.getReceivers;e&&(i.RTCPeerConnection.prototype.getReceivers=function(){const n=e.apply(this,[]);return n.forEach(r=>r._pc=this),n}),Mr(i,"track",t=>(t.receiver._pc=t.srcElement,t)),i.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function i0(i){!i.RTCPeerConnection||"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(t){Iu("removeStream","removeTrack"),this.getSenders().forEach(n=>{n.track&&t.getTracks().includes(n.track)&&this.removeTrack(n)})})}function r0(i){i.DataChannel&&!i.RTCDataChannel&&(i.RTCDataChannel=i.DataChannel)}function s0(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;const t=i.RTCPeerConnection.prototype.addTransceiver;t&&(i.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let r=arguments[1]&&arguments[1].sendEncodings;r===void 0&&(r=[]),r=[...r];const s=r.length>0;s&&r.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});const o=t.apply(this,arguments);if(s){const{sender:a}=o,c=a.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=r,a.sendEncodings=r,this.setParametersPromises.push(a.setParameters(c).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function o0(i,e){if(!(typeof i=="object"&&i.RTCRtpSender)||e.version>=110)return;const t=i.RTCRtpSender.prototype.getParameters;t&&(i.RTCRtpSender.prototype.getParameters=function(){const r=t.apply(this,arguments);return"encodings"in r||(r.encodings=[].concat(this.sendEncodings||[{}])),r})}function a0(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;const t=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function c0(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;const t=i.RTCPeerConnection.prototype.createAnswer;i.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}const Eh=Object.freeze(Object.defineProperty({__proto__:null,shimAddTransceiver:s0,shimCreateAnswer:c0,shimCreateOffer:a0,shimGetDisplayMedia:SM,shimGetParameters:o0,shimGetStats:e0,shimGetUserMedia:Zd,shimOnTrack:Qd,shimPeerConnection:jl,shimRTCDataChannel:r0,shimReceiverGetStats:n0,shimRemoveStream:i0,shimSenderGetStats:t0},Symbol.toStringTag,{value:"Module"}));function l0(i){if(!(typeof i!="object"||!i.RTCPeerConnection)){if("getLocalStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in i.RTCPeerConnection.prototype)){const e=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addStream=function(n){this._localStreams||(this._localStreams=[]),this._localStreams.includes(n)||this._localStreams.push(n),n.getAudioTracks().forEach(r=>e.call(this,r,n)),n.getVideoTracks().forEach(r=>e.call(this,r,n))},i.RTCPeerConnection.prototype.addTrack=function(n,...r){return r&&r.forEach(s=>{this._localStreams?this._localStreams.includes(s)||this._localStreams.push(s):this._localStreams=[s]}),e.apply(this,arguments)}}"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);const n=this._localStreams.indexOf(t);if(n===-1)return;this._localStreams.splice(n,1);const r=t.getTracks();this.getSenders().forEach(s=>{r.includes(s.track)&&this.removeTrack(s)})})}}function u0(i){if(!(typeof i!="object"||!i.RTCPeerConnection)&&("getRemoteStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in i.RTCPeerConnection.prototype))){Object.defineProperty(i.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=n=>{n.streams.forEach(r=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(r))return;this._remoteStreams.push(r);const s=new Event("addstream");s.stream=r,this.dispatchEvent(s)})})}});const e=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){const n=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(r){r.streams.forEach(s=>{if(n._remoteStreams||(n._remoteStreams=[]),n._remoteStreams.indexOf(s)>=0)return;n._remoteStreams.push(s);const o=new Event("addstream");o.stream=s,n.dispatchEvent(o)})}),e.apply(n,arguments)}}}function f0(i){if(typeof i!="object"||!i.RTCPeerConnection)return;const e=i.RTCPeerConnection.prototype,t=e.createOffer,n=e.createAnswer,r=e.setLocalDescription,s=e.setRemoteDescription,o=e.addIceCandidate;e.createOffer=function(l,u){const f=arguments.length>=2?arguments[2]:arguments[0],d=t.apply(this,[f]);return u?(d.then(l,u),Promise.resolve()):d},e.createAnswer=function(l,u){const f=arguments.length>=2?arguments[2]:arguments[0],d=n.apply(this,[f]);return u?(d.then(l,u),Promise.resolve()):d};let a=function(c,l,u){const f=r.apply(this,[c]);return u?(f.then(l,u),Promise.resolve()):f};e.setLocalDescription=a,a=function(c,l,u){const f=s.apply(this,[c]);return u?(f.then(l,u),Promise.resolve()):f},e.setRemoteDescription=a,a=function(c,l,u){const f=o.apply(this,[c]);return u?(f.then(l,u),Promise.resolve()):f},e.addIceCandidate=a}function h0(i){const e=i&&i.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){const t=e.mediaDevices,n=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=r=>n(d0(r))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=(function(n,r,s){e.mediaDevices.getUserMedia(n).then(r,s)}).bind(e))}function d0(i){return i&&i.video!==void 0?Object.assign({},i,{video:Gd(i.video)}):i}function p0(i){if(!i.RTCPeerConnection)return;const e=i.RTCPeerConnection;i.RTCPeerConnection=function(n,r){if(n&&n.iceServers){const s=[];for(let o=0;o<n.iceServers.length;o++){let a=n.iceServers[o];a.urls===void 0&&a.url?(Iu("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,s.push(a)):s.push(n.iceServers[o])}n.iceServers=s}return new e(n,r)},i.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(i.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function m0(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function g0(i){const e=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(n){if(n){typeof n.offerToReceiveAudio<"u"&&(n.offerToReceiveAudio=!!n.offerToReceiveAudio);const r=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");n.offerToReceiveAudio===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):n.offerToReceiveAudio===!0&&!r&&this.addTransceiver("audio",{direction:"recvonly"}),typeof n.offerToReceiveVideo<"u"&&(n.offerToReceiveVideo=!!n.offerToReceiveVideo);const s=this.getTransceivers().find(o=>o.receiver.track.kind==="video");n.offerToReceiveVideo===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):n.offerToReceiveVideo===!0&&!s&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function _0(i){typeof i!="object"||i.AudioContext||(i.AudioContext=i.webkitAudioContext)}const Th=Object.freeze(Object.defineProperty({__proto__:null,shimAudioContext:_0,shimCallbacksAPI:f0,shimConstraints:d0,shimCreateOfferLegacy:g0,shimGetUserMedia:h0,shimLocalStreamsAPI:l0,shimRTCIceServerUrls:p0,shimRemoteStreamsAPI:u0,shimTrackEventTransceiver:m0},Symbol.toStringTag,{value:"Module"}));function bM(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var Vc={exports:{}},Ch;function EM(){return Ch||(Ch=1,(function(i){const e={};e.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)},e.localCName=e.generateIdentifier(),e.splitLines=function(t){return t.trim().split(`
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
`),n},e.parseRtpParameters=function(t){const n={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},s=e.splitLines(t)[0].split(" ");n.profile=s[2];for(let a=3;a<s.length;a++){const c=s[a],l=e.matchPrefix(t,"a=rtpmap:"+c+" ")[0];if(l){const u=e.parseRtpMap(l),f=e.matchPrefix(t,"a=fmtp:"+c+" ");switch(u.parameters=f.length?e.parseFmtp(f[0]):{},u.rtcpFeedback=e.matchPrefix(t,"a=rtcp-fb:"+c+" ").map(e.parseRtcpFb),n.codecs.push(u),u.name.toUpperCase()){case"RED":case"ULPFEC":n.fecMechanisms.push(u.name.toUpperCase());break}}}e.matchPrefix(t,"a=extmap:").forEach(a=>{n.headerExtensions.push(e.parseExtmap(a))});const o=e.matchPrefix(t,"a=rtcp-fb:* ").map(e.parseRtcpFb);return n.codecs.forEach(a=>{o.forEach(c=>{a.rtcpFeedback.find(u=>u.type===c.type&&u.parameter===c.parameter)||a.rtcpFeedback.push(c)})}),n},e.writeRtpDescription=function(t,n){let r="";r+="m="+t+" ",r+=n.codecs.length>0?"9":"0",r+=" "+(n.profile||"UDP/TLS/RTP/SAVPF")+" ",r+=n.codecs.map(o=>o.preferredPayloadType!==void 0?o.preferredPayloadType:o.payloadType).join(" ")+`\r
`,r+=`c=IN IP4 0.0.0.0\r
`,r+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,n.codecs.forEach(o=>{r+=e.writeRtpMap(o),r+=e.writeFmtp(o),r+=e.writeRtcpFb(o)});let s=0;return n.codecs.forEach(o=>{o.maxptime>s&&(s=o.maxptime)}),s>0&&(r+="a=maxptime:"+s+`\r
`),n.headerExtensions&&n.headerExtensions.forEach(o=>{r+=e.writeExtmap(o)}),r},e.parseRtpEncodingParameters=function(t){const n=[],r=e.parseRtpParameters(t),s=r.fecMechanisms.indexOf("RED")!==-1,o=r.fecMechanisms.indexOf("ULPFEC")!==-1,a=e.matchPrefix(t,"a=ssrc:").map(d=>e.parseSsrcMedia(d)).filter(d=>d.attribute==="cname"),c=a.length>0&&a[0].ssrc;let l;const u=e.matchPrefix(t,"a=ssrc-group:FID").map(d=>d.substring(17).split(" ").map(m=>parseInt(m,10)));u.length>0&&u[0].length>1&&u[0][0]===c&&(l=u[0][1]),r.codecs.forEach(d=>{if(d.name.toUpperCase()==="RTX"&&d.parameters.apt){let h={ssrc:c,codecPayloadType:parseInt(d.parameters.apt,10)};c&&l&&(h.rtx={ssrc:l}),n.push(h),s&&(h=JSON.parse(JSON.stringify(h)),h.fec={ssrc:c,mechanism:o?"red+ulpfec":"red"},n.push(h))}}),n.length===0&&c&&n.push({ssrc:c});let f=e.matchPrefix(t,"b=");return f.length&&(f[0].indexOf("b=TIAS:")===0?f=parseInt(f[0].substring(7),10):f[0].indexOf("b=AS:")===0?f=parseInt(f[0].substring(5),10)*1e3*.95-2e3*8:f=void 0,n.forEach(d=>{d.maxBitrate=f})),n},e.parseRtcpParameters=function(t){const n={},r=e.matchPrefix(t,"a=ssrc:").map(a=>e.parseSsrcMedia(a)).filter(a=>a.attribute==="cname")[0];r&&(n.cname=r.value,n.ssrc=r.ssrc);const s=e.matchPrefix(t,"a=rtcp-rsize");n.reducedSize=s.length>0,n.compound=s.length===0;const o=e.matchPrefix(t,"a=rtcp-mux");return n.mux=o.length>0,n},e.writeRtcpParameters=function(t){let n="";return t.reducedSize&&(n+=`a=rtcp-rsize\r
`),t.mux&&(n+=`a=rtcp-mux\r
`),t.ssrc!==void 0&&t.cname&&(n+="a=ssrc:"+t.ssrc+" cname:"+t.cname+`\r
`),n},e.parseMsid=function(t){let n;const r=e.matchPrefix(t,"a=msid:");if(r.length===1)return n=r[0].substring(7).split(" "),{stream:n[0],track:n[1]};const s=e.matchPrefix(t,"a=ssrc:").map(o=>e.parseSsrcMedia(o)).filter(o=>o.attribute==="msid");if(s.length>0)return n=s[0].value.split(" "),{stream:n[0],track:n[1]}},e.parseSctpDescription=function(t){const n=e.parseMLine(t),r=e.matchPrefix(t,"a=max-message-size:");let s;r.length>0&&(s=parseInt(r[0].substring(19),10)),isNaN(s)&&(s=65536);const o=e.matchPrefix(t,"a=sctp-port:");if(o.length>0)return{port:parseInt(o[0].substring(12),10),protocol:n.fmt,maxMessageSize:s};const a=e.matchPrefix(t,"a=sctpmap:");if(a.length>0){const c=a[0].substring(10).split(" ");return{port:parseInt(c[0],10),protocol:c[1],maxMessageSize:s}}},e.writeSctpDescription=function(t,n){let r=[];return t.protocol!=="DTLS/SCTP"?r=["m="+t.kind+" 9 "+t.protocol+" "+n.protocol+`\r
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
`},e.getDirection=function(t,n){const r=e.splitLines(t);for(let s=0;s<r.length;s++)switch(r[s]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return r[s].substring(2)}return n?e.getDirection(n):"sendrecv"},e.getKind=function(t){return e.splitLines(t)[0].split(" ")[0].substring(2)},e.isRejected=function(t){return t.split(" ",2)[1]==="0"},e.parseMLine=function(t){const r=e.splitLines(t)[0].substring(2).split(" ");return{kind:r[0],port:parseInt(r[1],10),protocol:r[2],fmt:r.slice(3).join(" ")}},e.parseOLine=function(t){const r=e.matchPrefix(t,"o=")[0].substring(2).split(" ");return{username:r[0],sessionId:r[1],sessionVersion:parseInt(r[2],10),netType:r[3],addressType:r[4],address:r[5]}},e.isValidSDP=function(t){if(typeof t!="string"||t.length===0)return!1;const n=e.splitLines(t);for(let r=0;r<n.length;r++)if(n[r].length<2||n[r].charAt(1)!=="=")return!1;return!0},i.exports=e})(Vc)),Vc.exports}var v0=EM();const cs=bM(v0),TM=Z0({__proto__:null,default:cs},[v0]);function ma(i){if(!i.RTCIceCandidate||i.RTCIceCandidate&&"foundation"in i.RTCIceCandidate.prototype)return;const e=i.RTCIceCandidate;i.RTCIceCandidate=function(n){if(typeof n=="object"&&n.candidate&&n.candidate.indexOf("a=")===0&&(n=JSON.parse(JSON.stringify(n)),n.candidate=n.candidate.substring(2)),n.candidate&&n.candidate.length){const r=new e(n),s=cs.parseCandidate(n.candidate);for(const o in s)o in r||Object.defineProperty(r,o,{value:s[o]});return r.toJSON=function(){return{candidate:r.candidate,sdpMid:r.sdpMid,sdpMLineIndex:r.sdpMLineIndex,usernameFragment:r.usernameFragment}},r}return new e(n)},i.RTCIceCandidate.prototype=e.prototype,Mr(i,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new i.RTCIceCandidate(t.candidate),writable:"false"}),t))}function Yl(i){!i.RTCIceCandidate||i.RTCIceCandidate&&"relayProtocol"in i.RTCIceCandidate.prototype||Mr(i,"icecandidate",e=>{if(e.candidate){const t=cs.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function ga(i,e){if(!i.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in i.RTCPeerConnection.prototype||Object.defineProperty(i.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});const t=function(a){if(!a||!a.sdp)return!1;const c=cs.splitSections(a.sdp);return c.shift(),c.some(l=>{const u=cs.parseMLine(l);return u&&u.kind==="application"&&u.protocol.indexOf("SCTP")!==-1})},n=function(a){const c=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;const l=parseInt(c[1],10);return l!==l?-1:l},r=function(a){let c=65536;return e.browser==="firefox"&&(e.version<57?a===-1?c=16384:c=2147483637:e.version<60?c=e.version===57?65535:65536:c=2147483637),c},s=function(a,c){let l=65536;e.browser==="firefox"&&e.version===57&&(l=65535);const u=cs.matchPrefix(a.sdp,"a=max-message-size:");return u.length>0?l=parseInt(u[0].substring(19),10):e.browser==="firefox"&&c!==-1&&(l=2147483637),l},o=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){const{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){const c=n(arguments[0]),l=r(c),u=s(arguments[0],c);let f;l===0&&u===0?f=Number.POSITIVE_INFINITY:l===0||u===0?f=Math.max(l,u):f=Math.min(l,u);const d={};Object.defineProperty(d,"maxMessageSize",{get(){return f}}),this._sctp=d}return o.apply(this,arguments)}}function _a(i,e){if(!(i.RTCPeerConnection&&"createDataChannel"in i.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(r,s){const o=r.send;r.send=function(){const c=arguments[0],l=c.length||c.size||c.byteLength;if(r.readyState==="open"&&s.sctp&&l>s.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+s.sctp.maxMessageSize+" bytes)");return o.apply(r,arguments)}}const n=i.RTCPeerConnection.prototype.createDataChannel;i.RTCPeerConnection.prototype.createDataChannel=function(){const s=n.apply(this,arguments);return t(s,this),s},Mr(i,"datachannel",r=>(t(r.channel,r.target),r))}function ql(i){if(!i.RTCPeerConnection||"connectionState"in i.RTCPeerConnection.prototype)return;const e=i.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{const n=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=r=>{const s=r.target;if(s._lastConnectionState!==s.connectionState){s._lastConnectionState=s.connectionState;const o=new Event("connectionstatechange",r);s.dispatchEvent(o)}return r},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),n.apply(this,arguments)}})}function Jl(i,e){if(!i.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;const t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(r){if(r&&r.sdp&&r.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){const s=r.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);i.RTCSessionDescription&&r instanceof i.RTCSessionDescription?arguments[0]=new i.RTCSessionDescription({type:r.type,sdp:s}):r.sdp=s}return t.apply(this,arguments)}}function va(i,e){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;const t=i.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(i.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function xa(i,e){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;const t=i.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(i.RTCPeerConnection.prototype.setLocalDescription=function(){let r=arguments[0]||{};if(typeof r!="object"||r.type&&r.sdp)return t.apply(this,arguments);if(r={type:r.type,sdp:r.sdp},!r.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":r.type="offer";break;default:r.type="answer";break}return r.sdp||r.type!=="offer"&&r.type!=="answer"?t.apply(this,[r]):(r.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>t.apply(this,[o]))})}const CM=Object.freeze(Object.defineProperty({__proto__:null,removeExtmapAllowMixed:Jl,shimAddIceCandidateNullOrEmpty:va,shimConnectionState:ql,shimMaxMessageSize:ga,shimParameterlessSetLocalDescription:xa,shimRTCIceCandidate:ma,shimRTCIceCandidateRelayProtocol:Yl,shimSendThrowTypeError:_a},Symbol.toStringTag,{value:"Module"}));function AM({window:i}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){const t=Pu,n=MM(i),r={browserDetails:n,commonShim:CM,extractVersion:Ys,disableLog:xM,disableWarnings:yM,sdp:TM};switch(n.browser){case"chrome":if(!bh||!$l||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),r;if(n.version===null)return t("Chrome shim can not determine version, not shimming."),r;t("adapter.js shimming chrome."),r.browserShim=bh,va(i,n),xa(i),Wd(i,n),Xd(i),$l(i,n),$d(i,n),Jd(i,n),jd(i),Yd(i,n),Kd(i,n),ma(i),Yl(i),ql(i),ga(i,n),_a(i,n),Jl(i,n);break;case"firefox":if(!Eh||!jl||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),r;t("adapter.js shimming firefox."),r.browserShim=Eh,va(i,n),xa(i),Zd(i,n),jl(i,n),e0(i,n),Qd(i),i0(i),t0(i),n0(i),r0(i),s0(i,n),o0(i,n),a0(i,n),c0(i,n),ma(i),ql(i),ga(i,n),_a(i,n);break;case"safari":if(!Th||!e.shimSafari)return t("Safari shim is not included in this adapter release."),r;t("adapter.js shimming safari."),r.browserShim=Th,va(i,n),xa(i),p0(i),g0(i),f0(i),l0(i),u0(i),m0(i),h0(i),_0(i),ma(i),Yl(i),ga(i,n),_a(i,n),Jl(i,n);break;default:t("Unsupported browser!");break}return r}const Ah=AM({window:typeof window>"u"?void 0:window});function Sr(i,e,t,n){Object.defineProperty(i,e,{get:t,set:n,enumerable:!0,configurable:!0})}class x0{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{const t=[],n=e.byteLength,r=Math.ceil(n/this.chunkedMTU);let s=0,o=0;for(;o<n;){const a=Math.min(n,o+this.chunkedMTU),c=e.slice(o,a),l={__peerData:this._dataCount,n:s,data:c,total:r};t.push(l),o=a,s++}return this._dataCount++,t}}}function wM(i){let e=0;for(const r of i)e+=r.byteLength;const t=new Uint8Array(e);let n=0;for(const r of i)t.set(r,n),n+=r.byteLength;return t}const Hc=Ah.default||Ah,Ws=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){const i=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(i)?i==="chrome"?e>=this.minChromeVersion:i==="firefox"?e>=this.minFirefoxVersion:i==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return Hc.browserDetails.browser}getVersion(){return Hc.browserDetails.version||0}isUnifiedPlanSupported(){const i=this.getBrowser(),e=Hc.browserDetails.version||0;if(i==="chrome"&&e<this.minChromeVersion)return!1;if(i==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,n=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),n=!0}catch{}finally{t&&t.close()}return n}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},RM=i=>!i||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(i),y0=()=>Math.random().toString(36).slice(2),wh={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"};class PM extends x0{noop(){}blobToArrayBuffer(e,t){const n=new FileReader;return n.onload=function(r){r.target&&t(r.target.result)},n.readAsArrayBuffer(e),n}binaryStringToArrayBuffer(e){const t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=wh,this.browser=Ws.getBrowser(),this.browserVersion=Ws.getVersion(),this.pack=zd,this.unpack=Bd,this.supports=(function(){const t={browser:Ws.isBrowserSupported(),webRTC:Ws.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let n;try{n=new RTCPeerConnection(wh),t.audioVideo=!0;let r;try{r=n.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!r.ordered;try{r.binaryType="blob",t.binaryBlob=!Ws.isIOS}catch{}}catch{}finally{r&&r.close()}}catch{}finally{n&&n.close()}return t})(),this.validateId=RM,this.randomToken=y0}}const en=new PM,IM="PeerJS: ";class DM{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){const n=[IM,...t];for(const r in n)n[r]instanceof Error&&(n[r]="("+n[r].name+") "+n[r].message);e>=3?console.log(...n):e>=2?console.warn("WARNING",...n):e>=1&&console.error("ERROR",...n)}constructor(){this._logLevel=0}}var Re=new DM,Du={},LM=Object.prototype.hasOwnProperty,Jt="~";function po(){}Object.create&&(po.prototype=Object.create(null),new po().__proto__||(Jt=!1));function UM(i,e,t){this.fn=i,this.context=e,this.once=t||!1}function M0(i,e,t,n,r){if(typeof t!="function")throw new TypeError("The listener must be a function");var s=new UM(t,n||i,r),o=Jt?Jt+e:e;return i._events[o]?i._events[o].fn?i._events[o]=[i._events[o],s]:i._events[o].push(s):(i._events[o]=s,i._eventsCount++),i}function ya(i,e){--i._eventsCount===0?i._events=new po:delete i._events[e]}function Ht(){this._events=new po,this._eventsCount=0}Ht.prototype.eventNames=function(){var e=[],t,n;if(this._eventsCount===0)return e;for(n in t=this._events)LM.call(t,n)&&e.push(Jt?n.slice(1):n);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};Ht.prototype.listeners=function(e){var t=Jt?Jt+e:e,n=this._events[t];if(!n)return[];if(n.fn)return[n.fn];for(var r=0,s=n.length,o=new Array(s);r<s;r++)o[r]=n[r].fn;return o};Ht.prototype.listenerCount=function(e){var t=Jt?Jt+e:e,n=this._events[t];return n?n.fn?1:n.length:0};Ht.prototype.emit=function(e,t,n,r,s,o){var a=Jt?Jt+e:e;if(!this._events[a])return!1;var c=this._events[a],l=arguments.length,u,f;if(c.fn){switch(c.once&&this.removeListener(e,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,t),!0;case 3:return c.fn.call(c.context,t,n),!0;case 4:return c.fn.call(c.context,t,n,r),!0;case 5:return c.fn.call(c.context,t,n,r,s),!0;case 6:return c.fn.call(c.context,t,n,r,s,o),!0}for(f=1,u=new Array(l-1);f<l;f++)u[f-1]=arguments[f];c.fn.apply(c.context,u)}else{var d=c.length,h;for(f=0;f<d;f++)switch(c[f].once&&this.removeListener(e,c[f].fn,void 0,!0),l){case 1:c[f].fn.call(c[f].context);break;case 2:c[f].fn.call(c[f].context,t);break;case 3:c[f].fn.call(c[f].context,t,n);break;case 4:c[f].fn.call(c[f].context,t,n,r);break;default:if(!u)for(h=1,u=new Array(l-1);h<l;h++)u[h-1]=arguments[h];c[f].fn.apply(c[f].context,u)}}return!0};Ht.prototype.on=function(e,t,n){return M0(this,e,t,n,!1)};Ht.prototype.once=function(e,t,n){return M0(this,e,t,n,!0)};Ht.prototype.removeListener=function(e,t,n,r){var s=Jt?Jt+e:e;if(!this._events[s])return this;if(!t)return ya(this,s),this;var o=this._events[s];if(o.fn)o.fn===t&&(!r||o.once)&&(!n||o.context===n)&&ya(this,s);else{for(var a=0,c=[],l=o.length;a<l;a++)(o[a].fn!==t||r&&!o[a].once||n&&o[a].context!==n)&&c.push(o[a]);c.length?this._events[s]=c.length===1?c[0]:c:ya(this,s)}return this};Ht.prototype.removeAllListeners=function(e){var t;return e?(t=Jt?Jt+e:e,this._events[t]&&ya(this,t)):(this._events=new po,this._eventsCount=0),this};Ht.prototype.off=Ht.prototype.removeListener;Ht.prototype.addListener=Ht.prototype.on;Ht.prefixed=Jt;Ht.EventEmitter=Ht;Du=Ht;var br={};Sr(br,"ConnectionType",()=>Oi);Sr(br,"PeerErrorType",()=>Tt);Sr(br,"BaseConnectionErrorType",()=>Kl);Sr(br,"DataConnectionErrorType",()=>Lu);Sr(br,"SerializationType",()=>Ha);Sr(br,"SocketEventType",()=>Li);Sr(br,"ServerMessageType",()=>Ot);var Oi=(function(i){return i.Data="data",i.Media="media",i})({}),Tt=(function(i){return i.BrowserIncompatible="browser-incompatible",i.Disconnected="disconnected",i.InvalidID="invalid-id",i.InvalidKey="invalid-key",i.Network="network",i.PeerUnavailable="peer-unavailable",i.SslUnavailable="ssl-unavailable",i.ServerError="server-error",i.SocketError="socket-error",i.SocketClosed="socket-closed",i.UnavailableID="unavailable-id",i.WebRTC="webrtc",i})({}),Kl=(function(i){return i.NegotiationFailed="negotiation-failed",i.ConnectionClosed="connection-closed",i})({}),Lu=(function(i){return i.NotOpenYet="not-open-yet",i.MessageToBig="message-too-big",i})({}),Ha=(function(i){return i.Binary="binary",i.BinaryUTF8="binary-utf8",i.JSON="json",i.None="raw",i})({}),Li=(function(i){return i.Message="message",i.Disconnected="disconnected",i.Error="error",i.Close="close",i})({}),Ot=(function(i){return i.Heartbeat="HEARTBEAT",i.Candidate="CANDIDATE",i.Offer="OFFER",i.Answer="ANSWER",i.Open="OPEN",i.Error="ERROR",i.IdTaken="ID-TAKEN",i.InvalidKey="INVALID-KEY",i.Leave="LEAVE",i.Expire="EXPIRE",i})({});const S0="1.5.5";class NM extends Du.EventEmitter{constructor(e,t,n,r,s,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];const a=e?"wss://":"ws://";this._baseUrl=a+t+":"+n+r+"peerjs?key="+s}start(e,t){this._id=e;const n=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(n+"&version="+S0),this._disconnected=!1,this._socket.onmessage=r=>{let s;try{s=JSON.parse(r.data),Re.log("Server message received:",s)}catch{Re.log("Invalid server message",r.data);return}this.emit(Li.Message,s)},this._socket.onclose=r=>{this._disconnected||(Re.log("Socket closed.",r),this._cleanup(),this._disconnected=!0,this.emit(Li.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Re.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Re.log("Cannot send heartbeat, because socket closed");return}const e=JSON.stringify({type:Ot.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){const e=[...this._messagesQueue];this._messagesQueue=[];for(const t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(Li.Error,"Invalid message");return}if(!this._wsOpen())return;const t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}}class b0{constructor(e){this.connection=e}startConnection(e){const t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===Oi.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){const n=this.connection,r={ordered:!!e.reliable},s=t.createDataChannel(n.label,r);n._initializeDataChannel(s),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){Re.log("Creating RTCPeerConnection.");const e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){const t=this.connection.peer,n=this.connection.connectionId,r=this.connection.type,s=this.connection.provider;Re.log("Listening for ICE candidates."),e.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(Re.log(`Received ICE candidates for ${t}:`,o.candidate),s.socket.send({type:Ot.Candidate,payload:{candidate:o.candidate,type:r,connectionId:n},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":Re.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(Kl.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":Re.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(Kl.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":Re.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},Re.log("Listening for data channel"),e.ondatachannel=o=>{Re.log("Received data channel");const a=o.channel;s.getConnection(t,n)._initializeDataChannel(a)},Re.log("Listening for remote stream"),e.ontrack=o=>{Re.log("Received remote stream");const a=o.streams[0],c=s.getConnection(t,n);if(c.type===Oi.Media){const l=c;this._addStreamToMediaConnection(a,l)}}}cleanup(){Re.log("Cleaning up PeerConnection to "+this.connection.peer);const e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};const t=e.signalingState!=="closed";let n=!1;const r=this.connection.dataChannel;r&&(n=!!r.readyState&&r.readyState!=="closed"),(t||n)&&e.close()}async _makeOffer(){const e=this.connection.peerConnection,t=this.connection.provider;try{const n=await e.createOffer(this.connection.options.constraints);Re.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),Re.log("Set localDescription:",n,`for:${this.connection.peer}`);let r={sdp:n,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===Oi.Data){const s=this.connection;r={...r,label:s.label,reliable:s.reliable,serialization:s.serialization}}t.socket.send({type:Ot.Offer,payload:r,dst:this.connection.peer})}catch(r){r!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(Tt.WebRTC,r),Re.log("Failed to setLocalDescription, ",r))}}catch(n){t.emitError(Tt.WebRTC,n),Re.log("Failed to createOffer, ",n)}}async _makeAnswer(){const e=this.connection.peerConnection,t=this.connection.provider;try{const n=await e.createAnswer();Re.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),Re.log("Set localDescription:",n,`for:${this.connection.peer}`),t.socket.send({type:Ot.Answer,payload:{sdp:n,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(r){t.emitError(Tt.WebRTC,r),Re.log("Failed to setLocalDescription, ",r)}}catch(n){t.emitError(Tt.WebRTC,n),Re.log("Failed to create answer, ",n)}}async handleSDP(e,t){t=new RTCSessionDescription(t);const n=this.connection.peerConnection,r=this.connection.provider;Re.log("Setting remote description",t);const s=this;try{await n.setRemoteDescription(t),Re.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await s._makeAnswer()}catch(o){r.emitError(Tt.WebRTC,o),Re.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(e){Re.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),Re.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(Tt.WebRTC,t),Re.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(Re.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return Re.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(n=>{t.addTrack(n,e)})}_addStreamToMediaConnection(e,t){Re.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}}class E0 extends Du.EventEmitter{emitError(e,t){Re.error("Error:",t),this.emit("error",new FM(`${e}`,t))}}class FM extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}}class T0 extends E0{get open(){return this._open}constructor(e,t,n){super(),this.peer=e,this.provider=t,this.options=n,this._open=!1,this.metadata=n.metadata}}class Pa extends T0{static#e=this.ID_PREFIX="mc_";get type(){return Oi.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,n){super(e,t,n),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||Pa.ID_PREFIX+en.randomToken(),this._negotiator=new b0(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Re.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Re.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){Re.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){const t=e.type,n=e.payload;switch(e.type){case Ot.Answer:this._negotiator.handleSDP(t,n.sdp),this._open=!0;break;case Ot.Candidate:this._negotiator.handleCandidate(n.candidate);break;default:Re.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){Re.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});const n=this.provider._getMessages(this.connectionId);for(const r of n)this.handleMessage(r);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}}class OM{constructor(e){this._options=e}_buildRequest(e){const t=this._options.secure?"https":"http",{host:n,port:r,path:s,key:o}=this._options,a=new URL(`${t}://${n}:${r}${s}${o}/${e}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",S0),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{const e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){Re.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==en.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{const e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===en.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw Re.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}}class Ia extends T0{static#e=this.ID_PREFIX="dc_";static#t=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return Oi.Data}constructor(e,t,n){super(e,t,n),this.connectionId=this.options.connectionId||Ia.ID_PREFIX+y0(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new b0(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Re.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{Re.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{Re.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(Lu.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){const t=e.payload;switch(e.type){case Ot.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case Ot.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:Re.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}}class Uu extends Ia{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>Ia.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return Re.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;const e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}}class Gc extends Uu{close(e){super.close(e),this._chunkedData={}}constructor(e,t,n){super(e,t,n),this.chunker=new x0,this.serialization=Ha.Binary,this._chunkedData={}}_handleDataMessage({data:e}){const t=Bd(e),n=t.__peerData;if(n){if(n.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){const t=e.__peerData,n=this._chunkedData[t]||{data:[],count:0,total:e.total};if(n.data[e.n]=new Uint8Array(e.data),n.count++,this._chunkedData[t]=n,n.total===n.count){delete this._chunkedData[t];const r=wM(n.data);this._handleDataMessage({data:r})}}_send(e,t){const n=zd(e);if(n instanceof Promise)return this._send_blob(n);if(!t&&n.byteLength>this.chunker.chunkedMTU){this._sendChunks(n);return}this._bufferedSend(n)}async _send_blob(e){const t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){const t=this.chunker.chunk(e);Re.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(const n of t)this.send(n,!0)}}class kM extends Uu{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=Ha.None}}class BM extends Uu{_handleDataMessage({data:e}){const t=this.parse(this.decoder.decode(e)),n=t.__peerData;if(n&&n.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){const n=this.encoder.encode(this.stringify(e));if(n.byteLength>=en.chunkedMTU){this.emitError(Lu.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(n)}constructor(...e){super(...e),this.serialization=Ha.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}}class Nu extends E0{static#e=this.DEFAULT_KEY="peerjs";get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){const e=Object.create(null);for(const[t,n]of this._connections)e[t]=n;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:kM,json:BM,binary:Gc,"binary-utf8":Gc,default:Gc},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let n;if(e&&e.constructor==Object?t=e:e&&(n=e.toString()),t={debug:0,host:en.CLOUD_HOST,port:en.CLOUD_PORT,path:"/",key:Nu.DEFAULT_KEY,token:en.randomToken(),config:en.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==en.CLOUD_HOST?this._options.secure=en.isSecure():this._options.host==en.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Re.setLogFunction(this._options.logFunction),Re.logLevel=this._options.debug||0,this._api=new OM(t),this._socket=this._createServerConnection(),!en.supports.audioVideo&&!en.supports.data){this._delayedAbort(Tt.BrowserIncompatible,"The current browser does not support WebRTC");return}if(n&&!en.validateId(n)){this._delayedAbort(Tt.InvalidID,`ID "${n}" is invalid`);return}n?this._initialize(n):this._api.retrieveId().then(r=>this._initialize(r)).catch(r=>this._abort(Tt.ServerError,r))}_createServerConnection(){const e=new NM(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(Li.Message,t=>{this._handleMessage(t)}),e.on(Li.Error,t=>{this._abort(Tt.SocketError,t)}),e.on(Li.Disconnected,()=>{this.disconnected||(this.emitError(Tt.Network,"Lost connection to server."),this.disconnect())}),e.on(Li.Close,()=>{this.disconnected||this._abort(Tt.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){const t=e.type,n=e.payload,r=e.src;switch(t){case Ot.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case Ot.Error:this._abort(Tt.ServerError,n.msg);break;case Ot.IdTaken:this._abort(Tt.UnavailableID,`ID "${this.id}" is taken`);break;case Ot.InvalidKey:this._abort(Tt.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case Ot.Leave:Re.log(`Received leave message from ${r}`),this._cleanupPeer(r),this._connections.delete(r);break;case Ot.Expire:this.emitError(Tt.PeerUnavailable,`Could not connect to peer ${r}`);break;case Ot.Offer:{const s=n.connectionId;let o=this.getConnection(r,s);if(o&&(o.close(),Re.warn(`Offer received for existing Connection ID:${s}`)),n.type===Oi.Media){const c=new Pa(r,this,{connectionId:s,_payload:n,metadata:n.metadata});o=c,this._addConnection(r,o),this.emit("call",c)}else if(n.type===Oi.Data){const c=new this._serializers[n.serialization](r,this,{connectionId:s,_payload:n,metadata:n.metadata,label:n.label,serialization:n.serialization,reliable:n.reliable});o=c,this._addConnection(r,o),this.emit("connection",c)}else{Re.warn(`Received malformed connection type:${n.type}`);return}const a=this._getMessages(s);for(const c of a)o.handleMessage(c);break}default:{if(!n){Re.warn(`You received a malformed message from ${r} of type ${t}`);return}const s=n.connectionId,o=this.getConnection(r,s);o&&o.peerConnection?o.handleMessage(e):s?this._storeMessage(s,e):Re.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){const t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){Re.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Tt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}const n=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,n),n}call(e,t,n={}){if(this.disconnected){Re.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Tt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){Re.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}const r=new Pa(e,this,{...n,_stream:t});return this._addConnection(e,r),r}_addConnection(e,t){Re.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){const t=this._connections.get(e.peer);if(t){const n=t.indexOf(e);n!==-1&&t.splice(n,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){const n=this._connections.get(e);if(!n)return null;for(const r of n)if(r.connectionId===t)return r;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){Re.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Re.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(const e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){const t=this._connections.get(e);if(t)for(const n of t)n.close()}disconnect(){if(this.disconnected)return;const e=this.id;Re.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)Re.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Re.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(Tt.ServerError,t))}}const zM="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",Wc="daybreak-ffa3-",C0=i=>/^[A-HJ-NP-Z2-9]{10}$/.test(i),VM=()=>Array.from(crypto.getRandomValues(new Uint8Array(10)),i=>zM[i&31]).join("");function HM(i){const e=new URL(window.location.href);return e.search="?v=3",e.hash="room="+i,e.href}function A0(i){const e=i.trim().toUpperCase().split("#ROOM=").at(-1).replace(/[\s-]/g,"");return C0(e)?e:""}function GM(i,e,t,n,r){if(!C0(i))throw new Error("Invalid code");let s=!1,o=!1;const a=new Map,c=new Nu(e?Wc+i:Wc+crypto.randomUUID(),{secure:!0,debug:0}),l={code:i,isHost:e,slot:e?0:-1,keys:()=>[...a.keys()],send(h,m){for(const[v,g]of a)if(!(m!==void 0&&v!==m)&&!(!g.open||h.k==="state"&&g.dataChannel?.bufferedAmount>16e3))try{g.send(h)}catch{g.close()}},close(){s||(s=!0,clearTimeout(f),a.clear(),c.destroy())}},u=h=>{s||(l.close(),r(h))},f=setTimeout(()=>u("The room did not connect. Check the code and network, then try again."),2e4);function d(h){if(s||!e&&a.size){h.close();return}let m=-1;const v=setTimeout(()=>{h.open||h.close()},18e3);h.on("open",()=>{if(clearTimeout(v),s){h.close();return}if(e){if(m=[1,2,3].find(M=>!a.has(M)),m===void 0){h.send({k:"full"}),setTimeout(()=>h.close(),500);return}}else m=0;a.set(m,h),e&&(h.send({k:"welcome",slot:m}),n("joined",m))});const g=()=>{clearTimeout(v),!(s||a.get(m)!==h)&&(a.delete(m),e?n("left",m):u("The host left or the connection was interrupted."))};h.on("close",g),h.on("error",g);let p=0,E=0;h.on("data",M=>{if(s||a.get(m)!==h||!M||typeof M.k!="string")return;const b=performance.now();if(b-E>1e3&&(E=b,p=0),++p>140){h.close();return}if(!e&&M.k==="full")return u("This room already has four players.");if(!e&&M.k==="welcome"&&[1,2,3].includes(M.slot)&&l.slot===-1){l.slot=M.slot,o=!0,clearTimeout(f),n("open");return}o&&t(M,m)})}return c.on("connection",h=>{e?d(h):h.close()}),c.on("open",()=>{s||o||(e?(o=!0,clearTimeout(f),n("open")):d(c.connect(Wc+i,{reliable:!0,serialization:"json"})))}),c.on("disconnected",()=>{s||setTimeout(()=>{if(!s&&c.disconnected&&!c.destroyed)try{c.reconnect()}catch{}},1500)}),c.on("error",h=>{s||o&&["network","disconnected","socket-error","socket-closed","peer-unavailable","webrtc"].includes(h.type)||u(h.type==="peer-unavailable"?"Room not found. Ask the host to check the code.":h.type==="unavailable-id"?"This code is taken. Create a new room.":"Could not connect to the multiplayer service. Try another network or try again later.")}),l}let Mt,is,mi,Zl,Da=!1,sa=1;const Ql=new Map,Ma=new Set,WM=22,Rh={fire:.038,hit:.042,kill:.06,hurt:.15,incoming:.13,wave:.5,win:1,lost:1,reload:.3,ready:.18,pickup:.12,jump:.18,step:.11,select:.045};function XM(){const i=globalThis.AudioContext||globalThis.webkitAudioContext;if(i){if(!Mt||Mt.state==="closed"){try{Mt=new i({latencyHint:"interactive"})}catch{return}Ql.clear(),Ma.clear(),is=Mt.createGain(),is.gain.value=Da?0:.72,mi=Mt.createDynamicsCompressor(),mi.threshold.value=-11,mi.knee.value=9,mi.ratio.value=6,mi.attack.value=.002,mi.release.value=.1,mi.connect(is),is.connect(Mt.destination),Zl=Mt.createBuffer(1,Mt.sampleRate,Mt.sampleRate);const e=Zl.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=2*Math.random()-1}Mt.state!=="running"&&Mt.resume().catch(()=>{})}}function $M(i){Da=!!i,!(!is||Mt.state==="closed")&&is.gain.setTargetAtTime(Da?0:.72,Mt.currentTime,.007)}function jM(i,e,t,n,r,s,o,a=.003,c=0){if(Ma.size>=WM)return;const l=i+e;let u,f;t==="noise"?(u=Mt.createBufferSource(),u.buffer=Zl,f=Mt.createBiquadFilter(),f.type="bandpass",f.Q.value=.85,u.connect(f)):(u=f=Mt.createOscillator(),u.type=t);const d=f.frequency;d.setValueAtTime(n,l),d.exponentialRampToValueAtTime(r,l+o*.69);const h=Mt.createGain();h.gain.setValueAtTime(0,l),h.gain.linearRampToValueAtTime(s,l+a),h.gain.exponentialRampToValueAtTime(1e-4,l+o-.004),h.gain.linearRampToValueAtTime(0,l+o),f.connect(h);const m=c&&Mt.createStereoPanner?Mt.createStereoPanner():null;m?(m.pan.value=c,h.connect(m),m.connect(mi)):h.connect(mi),Ma.add(u),u.onended=()=>{Ma.delete(u),u.disconnect(),f!==u&&f.disconnect(),h.disconnect(),m&&m.disconnect()},t==="noise"?u.start(l,Math.random()*.38):u.start(l),u.stop(l+o+.002)}function So(i){if(Da||!Mt||Mt.state!=="running"||!Object.hasOwn(Rh,i))return;const e=Mt.currentTime;if(e-(Ql.get(i)??-1)<Rh[i])return;Ql.set(i,e);const t=(...s)=>jM(e,...s),n=(s,o=0,a=.115,c=.24,l=0)=>t(o,"sine",s*1.008,s,a,c,.006,l),r=.964+Math.random()*.072;switch(i){case"fire":t(0,"sine",254*r,48,.46,.147,.002),t(0,"triangle",1240*r,113,.205,.096,.001),t(0,"noise",4890,720,.25,.091,.001),t(.013,"noise",860*r,137,.18,.219,.012);break;case"hit":t(0,"noise",6750,1830,.15,.049,.001),t(0,"triangle",1830*r,890,.133,.067,.001);break;case"kill":t(0,"noise",4310*r,402,.31,.208,.002),t(.005,"sine",181,39,.35,.288),n(790,.013,.13,.161,-.22),n(1184,.065,.13,.22,.22);break;case"hurt":t(0,"noise",1160,128,.32,.278,.004),t(.003,"triangle",207,51,.337,.297),t(.041,"sine",89,57,.29,.35,.039);break;case"incoming":t(0,"triangle",760,217,.096,.253,.013,.12),t(.014,"noise",4070,431,.124,.236,.041,-.12);break;case"wave":t(0,"sine",69,132,.185,.53,.021),n(330,0,.135,.335,-.18),n(494,.106,.126,.324,.2),n(659,.205,.115,.429);break;case"win":[392,494,587,784,1175].forEach((s,o)=>n(s,.092*o,.15,.52,o%2?.2:-.2)),n(196,.274,.179,.702);break;case"lost":t(0,"triangle",220,147,.168,.53,.024),t(.207,"sine",164,73,.21,.81,.036),t(.446,"triangle",110,73,.121,.53,.01);break;case"reload":t(0,"noise",3650,788,.22,.143,.002,-.19),t(.047,"triangle",292,162,.099,.097),t(.124,"sine",184,584,.092,.446,.111),t(.251,"noise",980,3198,.14,.212,.041,.19);break;case"ready":t(0,"noise",1804,520,.174,.084,.001),n(784,.009,.09,.097),n(1047,.055,.083,.144);break;case"pickup":n(587,.004,.14,.164,-.17),n(880,.052,.13,.215,.17),n(1175,.111,.101,.301);break;case"jump":t(0,"noise",356,1967,.16,.223,.041),t(0,"sine",100,173,.094,.162,.021);break;case"step":sa*=-1,t(0,"noise",331*r,121,.21,.136,.003,sa*.16),t(.012,"noise",1728*r,708,.086,.083,.012,sa*.17),t(.008,"sine",108*r,62,.091,.108,.005,sa*.16);break;case"select":t(0,"sine",642,986,.085,.071,.002);break}}const oe=i=>document.getElementById(i),w0=i=>String(i).padStart(2,"0"),gs=i=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+{tune:"M2 5h4m4 0h12M2 12h12m4 0h4M2 19h6m4 0h10M6 5a2 2 0 1 1 4 0 2 2 0 1 1-4 0m8 7a2 2 0 1 1 4 0 2 2 0 1 1-4 0m-6 7a2 2 0 1 1 4 0 2 2 0 1 1-4 0",sound:"M3 9h4l5-4v14l-5-4H3ZM16 8q4 4 0 8m3-11q7 7 0 14",mute:"M3 9h4l5-4v14l-5-4H3ZM16 9l6 6m0-6-6 6",full:"M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6",bars:"M3 5h18M3 12h18M3 19h18",next:"M9 5l7 7-7 7",prev:"M15 5l-7 7 7 7",pin:"M12 22C7 15 4 13 4 9a8 8 0 0 1 16 0c0 4-3 6-8 13ZM9 9a3 3 0 1 1 6 0 3 3 0 1 1-6 0",down:"M5 9l7 7 7-7",arrow:"M2 12h19m-8-8 8 8-8 8",close:"M5 5l14 14M19 5 5 19",plus:"M4 12h16M12 4v16",pause:"M8 4h2v16H8zM15 4h2v16h-2z",jump:"M5 10l7-7 7 7M5 19l7-7 7 7",slide:"M3 19h18M5 14h6l5-6 4 1M9 10h4m4-6a1.4 1.4 0 1 0 .1 0",reload:"M4 8a9 9 0 1 1 0 8M4 3v6h6",target:"M4 12a8 8 0 1 1 16 0 8 8 0 1 1-16 0M1 12h6m10 0h6M12 1v6m0 10v6",zoom:"M3 10a7 7 0 1 1 14 0 7 7 0 1 1-14 0m12 5 6 6M7 10h6m-3-3v6",0:"M2 5l6 7-6 7m7-14 6 7-6 7m7-14 6 7-6 7",1:"M8 6Q1 12 8 18M5 3Q-4 12 5 21M16 6q7 6 0 12m3-15q9 9 0 18M10 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0",2:"M4 12l8-8 8 8M4 21l8-8 8 8",3:"M6 21C13 15 0 12 6 5M12 18C18 11 6 11 12 3M18 21C25 15 12 12 18 5"}[i]+'"/></svg>';document.querySelectorAll("[data-icon]").forEach(i=>i.innerHTML=gs(i.dataset.icon));let bo=null,Ph;function mr(i){clearTimeout(Ph),oe("toast").textContent=i,Ph=setTimeout(()=>oe("toast").textContent="",2900)}function zt(){bo=null,oe("overlay").hidden=!0,oe("lobby").inert=!1}function Yn(i,e,t,n){const r=oe("choices");oe("title").textContent=i,oe("details").innerHTML=e,r.replaceChildren(),bo=n,oe("close").hidden=!n,oe("overlay").hidden=!1,oe("lobby").inert=!0,t.forEach(([s,o],a)=>{const c=document.createElement("button");c.textContent=s,c.className=a?"edge":"primary",c.onclick=o,r.append(c)}),oe("panel").scrollTop=0}oe("close").onclick=()=>bo?.();oe("overlay").onclick=i=>{i.target===oe("overlay")&&bo?.()};document.addEventListener("keydown",i=>{i.key==="Escape"&&!oe("overlay").hidden&&(i.preventDefault(),i.stopImmediatePropagation(),bo?.())},!0);function R0(i=zt){Yn("Gun Game","<p>Every runner for themselves. Each elimination advances you one stage. Keep your progress when you respawn. Finish Eclipse first to win.</p>"+Dt.map((e,t)=>'<div class="line"><span>'+w0(t+1)+'</span><b style="color:'+e.color+'">'+e.name+"</b><small>"+e.description+"</small></div>").join(""),[["Back",i]],i)}function Ga(i,e){return'<div class="line"><b>Runner</b><span>Points</span><span>Outs</span></div>'+Nd(i.players).map(t=>'<div class="line '+(e===t.id?"me":"")+'"><span style="color:'+Lt[t.hero].color+'">'+Lt[t.hero].name+"</span><b>"+ti[t.id]+(e===t.id?" · You":t.bot?" · Bot":"")+"</b><strong>"+t.score+"</strong><strong>"+t.deaths+"</strong></div>").join("")}function YM(){const i=oe("radar").getContext("2d"),e=new Image;e.src="./map.png?v=2";let t=[],n=0,r=0,s=0,o=0,a=0,c={},l=-1;function u(h,m){oe("hud").hidden=!1,oe("lobby").hidden=!0,document.body.dataset.view="play",document.body.style.setProperty("--accent",Lt[m.hero].color),oe("glyph").innerHTML=gs(m.hero),oe("skillName").textContent=Lt[m.hero].power,oe("road").textContent=h.name,oe("message").textContent="",oe("state").textContent="",t=[],c={},l=-1,n=r=s=o=a=0}function f(h,m,v){i.clearRect(0,0,300,300),i.save(),i.translate(150,150),i.scale(2.4,2.4),i.beginPath(),i.arc(0,0,55,0,7),i.clip(),e.naturalWidth&&i.drawImage(e,-v.center.x-252,-v.center.z-369,504,738),i.strokeStyle="#ffa470",i.lineWidth=1,i.stroke(),i.translate(-v.center.x,-v.center.z);for(const g of h.players)g.id===m.id||!g.hp||!(m.hero===1&&m.active>0)&&h.clock-g.lastFire>1.25&&Math.hypot(g.x-m.x,g.z-m.z)>12||(i.beginPath(),i.arc(g.x,g.z,2.55,0,7),i.fillStyle="#ff542b",i.fill());i.translate(m.x,m.z),i.rotate(-m.yaw),i.beginPath(),i.moveTo(0,-5),i.lineTo(3.8,3.8),i.lineTo(0,2),i.lineTo(-3.8,3.8),i.closePath(),i.fillStyle="white",i.fill(),i.restore()}function d(h,m,v,g,p,E){const M=Dt[m.stage],b=Lt[m.hero];a+=g,n-=g,r-=g,s-=g,o-=g;function _(S){oe("message").textContent=S,s=1.65}for(const S of p)S.type==="cast"?(S.id===m.id&&(E("fire"),S.hit.length&&(n=.17,E("hit"))),S.hit.includes(m.id)&&(r=.31,E("hurt"))):S.type==="point"?(t.push({text:ti[S.id]+"  /  <b>"+Dt[S.stage].name+"</b>  /  "+ti[S.out],end:a+4.2}),S.id===m.id&&(E("kill"),_("+1   /   "+ti[S.out]+" out   /   "+M.name))):S.type==="power"&&S.id===m.id&&(E("pickup"),_(b.power));m.hp>0&&h.clock>0&&((m.jumpKind&&!c.jumpKind||m.sliding&&!c.sliding)&&E("jump"),!c.reload&&m.reload&&E("reload"),c.reload&&!m.reload&&E("ready"),m.speed>1&&m.grounded&&!m.sliding&&o<=0&&(E("step"),o=m.speed>7?.265:.37)),c={jumpKind:m.jumpKind,sliding:m.sliding,reload:m.reload},oe("marker").style.opacity=n>0?1:0,oe("injury").style.opacity=Math.max(0,r*2),oe("cross").style.setProperty("--gap",6+m.speed*.35+"px"),oe("cross").hidden=!m.hp||h.clock<0,s<=0&&(oe("message").textContent=""),m.stage!==l&&(l=m.stage,oe("hud").style.setProperty("--gear",M.color),oe("progress").innerHTML=Dt.map((S,P)=>'<i class="'+(P===l?"now":P<l?"done":"")+'"></i>').join(""),oe("tier").textContent=w0(m.stage+1)+" / "+M.name,oe("after").textContent=Dt[l+1]?"Next   /   "+Dt[l+1].name:"Final stage");const T=Nd(h.players),C=T.findIndex(S=>S.score===m.score)+1;oe("rank").textContent="#"+C+"   /   "+m.score+" of "+Dt.length,oe("miniRanks").textContent=T[0].score?C>1?ti[T[0].id]+" leads · "+T[0].score:T[1]?.score===m.score?"Tied for the lead":"Leading by "+(m.score-(T[1]?.score??0)):"First to "+Dt.length,oe("hp").textContent="+ "+Math.ceil(m.hp),oe("health").firstElementChild.style.width=m.hp+"%",oe("fuel").textContent=m.sliding?"Slide":m.airJump?"Thrust":"Air",oe("ammo").textContent=m.ammo+" / "+M.capacity,oe("throwGas").hidden=m.hero!==3,oe("throwGas").textContent=m.gasCool?Math.ceil(m.gasCool)+"s":"Gas",oe("skillName").textContent=b.power,oe("gasTimer").hidden=m.hero!==3,m.hero===3&&(oe("gasTimer").textContent="G  /  Stink grenade"+(m.gasCool?" · "+Math.ceil(m.gasCool)+"s":"")),oe("cool").textContent=m.active?Math.ceil(m.active)+"s":m.cool?Math.ceil(m.cool)+"s":matchMedia("(pointer:coarse)").matches?"Ready":"Q",oe("status").textContent=!m.hp||h.clock<0?"":m.safe?"Respawn shield":m.reload?"Charging":Math.hypot(m.x-v.center.x,m.z-v.center.z)>v.radius-2?"Arena edge":"",m.poison&&m.hp&&(oe("status").textContent="Poisoned");const w=h.clock<0?"Gun Game<b>"+Math.ceil(-h.clock)+"</b>First to 12":m.hp?h.clock<.62?"<b>Go</b>":"":"Outplayed by "+ti[m.by]+"<b>Respawn in "+Math.ceil(m.dead)+"</b>Stage "+(m.stage+1);oe("state").innerHTML!==w&&(oe("state").innerHTML=w),t=t.filter(S=>S.end>a).slice(-3);const y=t.map(S=>"<div>"+S.text+"</div>").join("");oe("feed").innerHTML!==y&&(oe("feed").innerHTML=y),f(h,m,v)}return{begin:u,frame:d}}const Sn=ly.filter(i=>!i.roam),P0=YM(),Qr=1/60,I0=(i,e)=>{try{return localStorage.getItem("daybreak-"+i)??e}catch{return e}};function D0(i,e){try{localStorage.setItem("daybreak-"+i,e)}catch{}}const L0=i=>i.name.toLowerCase().replaceAll(" ","-"),eu=new URLSearchParams(window.location.search),qM=Math.max(0,Lt.findIndex(i=>L0(i)===eu.get("runner")));let xn=Math.max(0,Sn.findIndex(i=>L0(i)===(eu.get("arena")||eu.get("explore")))),ki=I0("v1-muted","0")==="1",yn=3,it=null,In=0,St=[{id:0,hero:qM,locked:!1}],Rn=!1,gr,Fu,Hi,mn=0,mo,pt,Xn,Ut="lobby",_s={},Ui=[],Wi=!1,Sa=0,qs=0,La=!0,Ou=!1,tu=0,ba=0,go=0,ku=new Set,U0=0;const At=()=>!it||it.isHost,yi=()=>St.find(i=>i.id===In),Vn=()=>pt?.players.find(i=>i.id===In),N0=()=>Ut==="game"&&!Wi,Mn=hM(oe("screen"),{active:N0,pause:ru,board:Gu,sound:So});Mn.sensitivity=I0("v1-sense",1);const Ua=i=>Number.isInteger(i)&&i>=0&&i<Lt.length,F0=i=>Number.isInteger(i)&&!!Sn[i],Na=i=>Number.isInteger(i)&&i>=0&&i<=6,fr=()=>Ut!=="lobby",$n=()=>St.length,O0=()=>4-$n();function k0(){$M(ki),oe("audio").innerHTML=gs(ki?"mute":"sound"),oe("audio").ariaLabel=ki?"Enable sound":"Mute sound"}k0();document.addEventListener("click",i=>{i.target.closest("button")&&(XM(),So("select"))},!0);oe("audio").onclick=()=>{ki=!ki,D0("v1-muted",+ki),k0()};oe("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{mr("Fullscreen unavailable in this browser")}};function B0(i=zt){const e=matchMedia("(pointer:coarse)").matches?[["Move and sprint","Push left stick"],["Look","Drag on the right"],["Jump twice","Tap up twice"],["Slide","Slide while moving"],["Ability","Bottom center"],["Scoreboard","Hold rank"]]:[["Move / Sprint","WASD / Shift"],["Look / Focus","Mouse / Right click"],["Fire / Recharge","Left click or F / R"],["Slide while moving","C or Control"],["Jump / Air jump","Space twice"],["Ability / Stink grenade","Q / G"],["Standings / Pause","Tab / Esc or P"]];Yn("Controls",e.map(([t,n])=>'<div class="line"><span>'+t+"</span>"+n+"</div>").join("")+'<label class="line">Look speed <input id="sense" type="range" min=".25" max="2.5" step=".05" value="'+Mn.sensitivity+'"></label><div class="line"><span>Sound</span><button id="toggle">'+(ki?"Off":"On")+'</button></div><small>Map data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>. <a href="./credits.txt" target="_blank" rel="noopener">All credits</a></small>',[["Back",i]],i),oe("sense").oninput=t=>{Mn.sensitivity=t.target.value,D0("v1-sense",Mn.sensitivity)},oe("toggle").onclick=()=>{oe("audio").click(),oe("toggle").textContent=ki?"Off":"On"}}oe("controls").onclick=()=>B0();oe("ladder").onclick=()=>R0();function Bu(i){if(!(!At()||fr()||!F0(i))){xn=i;for(const e of St)e.locked=!1;Bi()}}oe("prev").onclick=()=>Bu((xn+Sn.length-1)%Sn.length);oe("next").onclick=()=>Bu((xn+1)%Sn.length);oe("choose").onclick=()=>{Yn("Choose arena",Sn.map((i,e)=>'<button class="line '+(e===xn?"me":"")+'">'+i.name+gs("next")+"</button>").join(""),[["Back",zt]],zt),Array.from(oe("details").children).forEach((i,e)=>i.onclick=()=>{Bu(e),zt()})};oe("bots").onchange=i=>{yn=Number(i.target.value),Bi()};const JM=Lt.map((i,e)=>{const t=document.createElement("button");return t.className="portrait",t.style.setProperty("--paint",i.color),t.dataset.hero=e,t.innerHTML='<span class="art"><i></i></span><b>'+i.name+"</b>",t.onclick=()=>zu(e,!1),oe("portraits").append(t),t});function _r(){const i=yi();if(!i)return;const e=Lt[i.hero];document.body.style.setProperty("--accent",e.color),oe("hero").dataset.hero!==String(i.hero)&&(oe("hero").dataset.hero=i.hero,oe("hero").classList.remove("arrive"),oe("hero").offsetWidth,oe("hero").classList.add("arrive")),oe("runner").textContent=e.name,oe("power").textContent=e.power,oe("powerIcon").innerHTML=gs(i.hero),oe("info").textContent=e.info,i.hero===3&&matchMedia("(pointer:coarse)").matches&&(oe("info").textContent="Drop a poison cloud or tap Gas to throw a stink grenade."),JM.forEach((t,n)=>{t.setAttribute("aria-pressed",n===i.hero),t.disabled=!!i.locked||Rn}),oe("site").textContent=Sn[xn].name;for(const t of["next","prev","choose","bots"])oe(t).disabled=!At()||Rn;oe("bots").innerHTML=Array.from({length:O0()+1},(t,n)=>'<option value="'+n+'">'+(n?n+" bot rival"+(n===1?"":"s"):"No bots")+"</option>").join(""),oe("bots").value=yn,oe("count").textContent=$n()+"/4",oe("roster").innerHTML=St.map(t=>'<div class="person"><span class="slot"><i style="--paint:'+Lt[t.hero].color+'" class="'+(t.locked?"solid":"")+'"></i>'+ti[t.id]+(t.id===In?" · You":t.id===0?" · Host":"")+'</span><em class="'+(t.locked?"locked":"")+'">'+(t.locked?Lt[t.hero].name:"Picking")+"</em></div>").join("")+('<div class="person empty">'+gs("plus")+" Open slot</div>").repeat(4-$n()),oe("invite").disabled=oe("join").disabled=Rn,oe("invite").textContent=it?"Copy link":"Invite",oe("join").textContent=it?"Leave":"Join",oe("unlock").hidden=!i.locked,oe("lock").disabled=Rn||La||i.locked&&(!At()||St.some(t=>!t.locked)||$n()+yn<2),oe("lock").firstElementChild.textContent=Ou?"Retry":La?"Loading":i.locked?At()?"Start match":"Locked in":"Lock in",oe("roomStatus").textContent=Rn?"Connecting…":i.locked?$n()+yn<2?"Invite a friend or add a bot":At()?St.some(t=>!t.locked)?"Waiting for runners":"Ready to start":"Waiting for host":it?"Room  /  "+it.code:""}function Bi(){At()&&(yn=Math.min(yn,O0()),_r(),it?.send({k:"lobby",people:St,site:xn,botCount:yn,round:mn}))}function zu(i,e){if(!(!yi()||fr()||!Ua(i)||Rn)){if(!At())return it.send({k:"pick",hero:i,locked:e});yi().hero=i,yi().locked=e,Bi()}}oe("unlock").onclick=()=>zu(yi().hero,!1);oe("lock").onclick=()=>{if(Ou)return window.location.reload();if(!yi().locked)return zu(yi().hero,!0);At()&&St.every(i=>i.locked)&&$n()+yn>1&&QM()};function vi(i=""){const e=yi()?.hero??0;it?.close(),it=null,In=0,St=[{id:0,hero:e,locked:!1}],Rn=!1,mn=0,yn=3,vr(),i&&mr(i)}function vr(){if(Ut="lobby",Wi=!1,zt(),Mn.reset(),Gu(!1),gr?.stop(),Fu?.stop(),mo=pt=Xn=Hi=null,oe("hud").hidden=!0,oe("lobby").hidden=!1,document.body.dataset.view="lobby",At()){for(const i of St)i.locked=!1;Bi()}else _r()}function KM(){const i=HM(it.code),e=()=>{Yn("Invite friends","<p>Room code <b>"+it.code+'</b></p><input id="link" readonly aria-label="Invite link"><small>Send this link to trusted friends. You must keep this tab open.</small>',[["Done",zt]],zt),oe("link").value=i,oe("link").select()};if(!navigator.clipboard?.writeText)return e();navigator.clipboard.writeText(i).then(()=>mr("Invite link copied"),e)}function z0(i=""){Yn("Join room",'<p>Enter a 10-character code or paste an invite link.</p><input id="entry" placeholder="Room code" autocomplete="off" aria-label="Room code" maxlength="250"><small>Join people you trust. A direct connection can reveal your network address to other players.</small>',[["Join room",()=>{const e=A0(oe("entry").value);if(!e)return mr("Check the room code");V0(e,!1)}],["Back",zt]],zt),oe("entry").value=i,oe("entry").onkeydown=e=>{e.key==="Enter"&&oe("choices").firstChild.click()}}oe("invite").onclick=()=>it?KM():Yn("Invite friends","<p>Host a room for up to four players. Share your code or link, then lock in your runners. The host starts the match.</p><small>Share only with trusted friends. Direct connections can reveal network addresses. Keep the host tab open.</small>",[["Create room",()=>V0(VM(),!0)],["Back",zt]],zt);oe("join").onclick=()=>it?vi():z0();function V0(i,e){if(!(it||Rn)){Rn=!0,_r(),Yn(e?"Creating room":"Joining room","<p>Connecting players…</p>",[["Cancel",()=>vi()]],()=>vi());try{it=GM(i,e,tS,ZM,vi)}catch{vi("Room unavailable. Try a browser with WebRTC.")}}}function ZM(i,e){if(it){if(i==="open"){if(In=it.slot,!At())return;Rn=!1,yn=0,zt(),Bi(),mr("Room open · Copy link to invite friends");return}if(At()){if(i==="joined"){if(fr()){it.send({k:"busy"},e);return}St.push({id:e,hero:Lt.findIndex((t,n)=>!St.some(r=>r.hero===n)),locked:!1}),St.sort((t,n)=>t.id-n.id),Bi()}else if(i==="left"){if(!St.some(t=>t.id===e))return;St=St.filter(t=>t.id!==e),mo?.remove(e),fr()?Ut==="waiting"&&($n()+yn<2?vr():Hu()):Bi(),mr(ti[e]+" left the room")}}}}addEventListener("pagehide",()=>it?.close());const Ih=A0(window.location.hash);Ih&&(history.replaceState({},"",window.location.pathname+window.location.search),z0(Ih));_r();let $t={},nu=0,rs=[],_o=[],iu=0,Dh=!1;const Vu=["jump","slide","ability","throwGas","reload"];function H0(i,e){const t={...e};t.tap=!!i?.tap;for(const n of Vu)t[n]=!!(i?.[n]||e[n]);return t}function Lh(i){for(const e of Vu)i[e]=!1}function QM(){mn++,ku=new Set,Ut="waiting",Wi=!1,$n()>1&&(it.send({k:"prepare",round:mn}),Yn("Runners locked","<p>Waiting for everyone to enter the arena.</p>",[["Back to lobby",vr]],vr)),Hu()}function Hu(){!At()||Ut!=="waiting"||St.some(i=>i.id!==0&&!ku.has(i.id))||(Hi=wd(gr.world,Sn[xn]),mo=iM(Hi,St,yn),pt=mo.state,it?.send({k:"start",round:mn,state:pt}),G0())}function G0(){zt(),oe("toast").textContent="",Ut="game",Wi=!1,qs=U0=Sa=ba=0,_s={},Ui=[],rs=[],_o=[],$t={},tu=performance.now(),nu=0,iu=0,Xn={...Vn()},go=Vn().life,Mn.setLook(Xn.yaw,Xn.pitch),gr.begin(Hi,Sn[xn]),Fu=pM(gr.scene),P0.begin(Sn[xn],Xn),Mn.grab(),So("wave")}function Uh(i){return i&&Number.isFinite(i.clock)&&Number.isSafeInteger(i.time)&&Array.isArray(i.players)&&i.players.length<=4&&i.players.some(e=>e.id===In)&&i.players.every(e=>Na(e.id)&&Ua(e.hero)&&Number.isInteger(e.stage)&&Dt[e.stage]&&[e.x,e.y,e.z,e.yaw,e.pitch,e.hp,e.score,e.speed,e.vx,e.vz,e.vy,e.life,e.deaths].every(Number.isFinite)&&Math.abs(e.x)<255&&Math.abs(e.z)<371&&Math.abs(e.y)<150&&Number.isInteger(e.score)&&e.score>=0&&e.score<=12&&(!e.by||Na(e.by)))&&Array.isArray(i.clouds)&&i.clouds.length<=16&&Array.isArray(i.orbs)&&i.orbs.length<=8}function eS(i){const e=t=>Array.isArray(t)&&t.length===3&&t.every(n=>Number.isFinite(n)&&Math.abs(n)<700);return i&&Number.isSafeInteger(i.n)&&Na(i.id)&&(i.type==="power"||i.type==="lob"||Number.isInteger(i.stage)&&Dt[i.stage]&&(i.type==="point"&&Na(i.out)||i.type==="cast"&&e(i.at)&&Array.isArray(i.ends)&&i.ends.length<=10&&i.ends.every(e)&&Array.isArray(i.hit)))}function tS(i,e){if(it){if(At()){const t=St.find(n=>n.id===e);if(!t||(i.k==="pick"&&!fr()&&Ua(i.hero)&&(!t.locked||!i.locked&&t.hero===i.hero)&&(t.hero=i.hero,t.locked=!!i.locked,Bi()),i.round!==mn))return;if(i.k==="ready"&&Ut==="waiting"&&(ku.add(e),Hu()),i.k==="input"&&Ut==="game"&&i.i&&Number.isSafeInteger(i.seq)){const n=_s[e];if(n&&n.seq>=i.seq)return;const r=Fd(i.i),s=H0(n?.i,r);n?.fresh&&n.i.fire&&(s.fire=!0),_s[e]={seq:i.seq,when:performance.now(),i:s,fresh:!0}}return}if(i.k==="busy")return vi("Match in progress. Join again in the lobby.");if(i.k==="lobby"&&Array.isArray(i.people)&&i.people.length<=4&&i.people.some(t=>t.id===In)&&i.people.every(t=>Number.isInteger(t.id)&&t.id>=0&&t.id<4&&Ua(t.hero))&&F0(i.site)&&Number.isInteger(i.botCount)&&i.botCount>=0&&i.botCount<=4-i.people.length&&Number.isSafeInteger(i.round)){St=i.people,xn=i.site,yn=i.botCount,mn=i.round,fr()&&vr(),Rn&&(Rn=!1,zt()),_r();return}if(i.k==="prepare"&&!fr()&&Number.isSafeInteger(i.round)&&i.round>mn){mn=i.round,Ut="waiting",Yn("Match ready","<p>"+Sn[xn].name+" · "+Lt[yi().hero].name+"</p>",[["Enter arena",()=>{it.send({k:"ready",round:mn}),oe("choices").firstChild.disabled=!0,oe("choices").firstChild.textContent="Ready"}],["Leave",()=>vi()]]);return}if(i.round===mn){if(i.k==="start"&&Ut==="waiting"&&Uh(i.state)){Hi=wd(gr.world,Sn[xn]),pt=i.state,G0();return}if(i.k==="state"&&Ut==="game"&&Uh(i.state)&&i.state.time>=pt.time){pt=i.state;const t=Vn();t.life!==go&&(go=t.life,Mn.setLook(t.yaw,t.pitch),Ui=[]),ba=Number.isSafeInteger(i.ack)?i.ack:ba,Ui=Ui.filter(r=>r.seq>ba),Xn={...t};for(const r of Ui)t.hp>0&&pt.clock>=0&&Ru(Xn,r.input,Hi,Qr);if(Array.isArray(i.events))for(const r of i.events.slice(-80))eS(r)&&r.n>iu&&(rs.push(r),iu=r.n);pt.winner>=0&&W0()}}}}function nS(){if(it){for(const i of it.keys())St.some(e=>e.id===i)&&it.send({k:"state",state:pt,events:_o,round:mn,ack:_s[i]?.seq||0},i);_o=[]}}function iS(i,e){if(Ut!=="game"||Wi&&$n()===1)return;const t=Fd(Mn.sample(e));if($t=H0($t,t),t.fire&&($t.tap=!0),qs+=e,At()&&Vn(),!At()&&qs>=Qr&&(i-nu>=1e3/40||Vu.some(s=>$t[s])||t.fire!==Dh||$t.tap&&!t.fire)){Sa++,nu=i;const s={...$t,fire:t.fire||$t.tap};delete s.tap,it.send({k:"input",round:mn,i:s,seq:Sa}),$t.tap=!1,Dh=t.fire}let n=0;for(;qs>=Qr&&n++<15;){qs-=Qr;const s={...$t,fire:t.fire||$t.tap};if(At()){const o={0:s};for(const[c,l]of Object.entries(_s))i-l.when<430&&(o[c]=l.i),l.fresh=!1;mo.tick(o,Qr);for(const c of Object.values(_s))Lh(c.i);const a=pt.events.splice(0);if(rs.push(...a),_o.push(...a),Vn().life!==go&&(go=Vn().life,Mn.setLook(Vn().yaw,Vn().pitch),$t.yaw=Vn().yaw,$t.pitch=Vn().pitch),(++U0%3===0||pt.winner>=0||a.some(c=>c.type==="point"))&&nS(),pt.winner>=0){W0();return}}else Xn.hp&&pt.clock>=0&&(Ru(Xn,s,Hi,Qr),Ui.push({seq:Sa,input:s}),Ui.length>16&&Ui.shift());Lh($t),$t.tap=!1}const r=At()?Vn():{...Xn,yaw:t.yaw,pitch:t.pitch};it||(_o=[]),r&&(Fu.frame(pt,r,e),gr.frame(pt,r,e,Mn.zoom,rs),P0.frame(pt,r,Hi,e,rs,So),rs=[],oe("scores")&&(oe("scores").innerHTML=Ga(pt,In)))}function W0(){if(Ut!=="game")return;Ut="end",Wi=!1,Mn.reset(),Gu(!1);const i=pt.winner===In;So(i?"win":"lost");const e=pt.players.find(t=>t.id===pt.winner);Yn(i?"Victory":ti[pt.winner]+" wins","<p>"+(e?.score===Dt.length?"Eclipse cleared.":"Last runner in the room.")+" "+Sn[xn].name+"</p>"+Ga(pt,In)+(At()?"":"<small>Waiting for the host to return to the lobby.</small>"),At()?[["Back to lobby",vr]]:[["Leave room",()=>vi()]])}function Gu(i){if(oe("scores")?.remove(),i&&N0()){const e=document.createElement("section");e.id="scores",e.innerHTML=Ga(pt,In),oe("hud").appendChild(e)}}function Nh(){zt(),Wi=!1,Mn.grab()}function ru(){if(Ut!=="game")return;Wi=!0;const i=()=>it?vi():vr();Yn($n()===1?"Paused":"Match menu",Ga(pt,In)+($n()>1?"<small>The match continues while this menu is open.</small>":""),[["Resume",Nh],["Controls",()=>B0(ru)],["Ladder",()=>R0(ru)],[it?"Leave room":"Lobby",i]],Nh)}function X0(i){requestAnimationFrame(X0);const e=Math.max(0,Math.min(.25,(i-tu)/1e3));tu=i,Ut==="game"&&iS(i,e)}uM(oe("screen")).then(i=>{gr=i,La=!1,_r(),requestAnimationFrame(X0)}).catch(i=>{console.error(i),Ou=!0,La=!1,_r(),mr("Unable to load map. Check WebGL and retry.")});
