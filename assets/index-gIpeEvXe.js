function qp(n,e){for(var t=0;t<e.length;t++){const i=e[t];if(typeof i!="string"&&!Array.isArray(i)){for(const r in i)if(r!=="default"&&!(r in n)){const s=Object.getOwnPropertyDescriptor(i,r);s&&Object.defineProperty(n,r,s.get?s:{enumerable:!0,get:()=>i[r]})}}}return Object.freeze(Object.defineProperty(n,Symbol.toStringTag,{value:"Module"}))}(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const Yp=["#ff965b","#ffd36e","#ff7e61","#52e5df","#5fe0ff","#98efff","#ffa76c","#ffd165","#f68b66","#80caff","#89aaff","#a49dff","#6bffd3","#b2e57d","#f1dc89","#ef9bff","#cdb1ff","#ff865b","#f3f6ff","#ffca4f"],Jp={pistol:["Pistol",.13,.88,51,.015,1.02],smg:["SMG",.145,.83,49,.019,1.04],scatter:["Shotgun",.18,.76,53,.026,.99],rifle:["Rifle",.205,.68,44,.024,.98],heavy:["Heavy",.265,.55,43,.029,.94],scope:["Sniper",.315,.48,24,.049,.95],flux:["Launcher",.24,.68,47,.027,.96],blade:["Melee",.1,1,66,0,1.09],fists:["Melee",.1,1,66,0,1.12]},Kp=[["Kite","pistol","Semi",36,.167,12,1.02,48,.012],["Trio","pistol","Burst",28,.315,18,1.12,46,.008,3,.065],["Flick","pistol","Auto",21,.08,20,1.08,38,.01],["Zip","smg","Auto",19,.061,32,1.17,39,.009],["Mako","smg","Auto",27,.088,28,1.22,48,.008],["Relay","smg","Burst",27,.304,32,1.24,49,.006,4,.053],["Quake","scatter","Pump",24,.69,6,1.4,24,.049,1,0,.062],["Fever","scatter","Auto",15,.259,9,1.61,21,.026,1,0,.076],["Duet","scatter","Twin",22,.174,2,1.09,27,.036,1,0,.047],["Vectora","rifle","Auto",30,.096,30,1.34,63,.009],["Signal","rifle","Burst",35,.37,24,1.43,69,.008,3,.069],["Metric","rifle","Semi",55,.242,14,1.22,80,.023],["Ember","rifle","Ramp",25,.118,30,1.31,59,.01],["Bison","heavy","Auto",40,.135,42,1.92,71,.017],["Dynamo","heavy","Ramp",23,.134,56,2.06,64,.011],["Mirage","scope","Semi",74,.387,8,1.55,94,.025],["Zenith","scope","Bolt",105,.92,5,1.76,106,.052],["Meteor","flux","Shockwave",115,.81,1,1.15,51,.044],["Shard","blade","Slash",100,.54,1,1,2.6,0],["Fists","fists","Punch",60,.3,1,1,2.22,0]],tt=Kp.map(([n,e,t,i,r,s,o,a,l,c=1,u=0,f=0],h)=>{const[d,_,v,g,p,w]=Jp[e],S=d==="Melee",T=_+[0,.015,-.008,-.018,.013,.018,.021,-.012,-.025,0,.015,.024,-.011,.01,.042,-.04,.027,0,0,0][h],E=g+[0,-1,1,2,-1,-2,-1,2,1,0,-2,-5,2,-1,1,3,-3,0,0,0][h],A=t==="Burst"?c+"-round burst":{Semi:"Semi-auto",Pump:"Pump",Twin:"Two-shot semi",Ramp:"Spin-up",Bolt:"Bolt action",Slash:"One hit",Punch:"Two hits"}[t]||t;return{id:h,name:n,kind:e,family:d,mode:t,action:A,description:d+" · "+A,damage:i,delay:r,capacity:s,refill:o,range:a,kick:l,burst:c,gap:u,cone:f,ads:T,strafe:v,fov:E,hip:p,mobility:w,melee:S,color:Yp[h],auto:["Auto","Ramp","Punch","Slash"].includes(t),recovery:.063+l*1.28,draw:.19+T*.47,tone:173+h*97%143,weight:Math.min(1,.16+l*15+f*4)}}),Bu={...tt.at(-1),damage:58,range:2.1,delay:.39};function Ih(n,e=tt[n.stage]){if(e.melee)return 0;const t=Math.min(1,n.speed/6);return e.hip*(1-.99*n.ads)*(1+.59*t+(n.grounded?0:.72)+(n.sliding?.32:0))+n.bloom*(1-.79*n.ads)}function X0(n){const e=tt[n.stage],t=n.ads*n.ads*(3-2*n.ads);return{aim:t,fov:66+(e.fov-66)*t}}function Zp(n,e,t){const i=tt[n.stage],r=e.zoom&&!i.melee&&!n.reload&&!n.swap&&!n.swing;n.ads=Math.max(0,Math.min(1,n.ads+(r?1:-1.26)*t/i.ads)),n.kickX*=Math.exp(-t/i.recovery),n.kickY*=Math.exp(-t/i.recovery),n.bloom=Math.max(0,n.bloom-t*.06),n.spin=Math.max(0,n.spin-(e.fire?0:t*3));const s=e.sprint&&e.forward>.18&&!r&&!e.fire&&!e.press&&!n.burst&&!n.swing&&!n.tap&&n.ads<.16;return n.running=!!(s&&n.grounded&&!n.sliding&&n.speed>5.5),n.sprintOut=n.running?.035+i.ads*.37:Math.max(0,n.sprintOut-t),{...e,sprint:s,mobility:i.mobility*(1-(1-i.strafe)*n.ads)}}const $0="180",Qp=0,zu=1,em=2,j0=1,tm=2,Ti=3,Zi=0,Zt=1,ln=2,ji=0,Ms=1,Rl=2,Vu=3,Hu=4,nm=5,vr=100,im=101,rm=102,sm=103,om=104,am=200,cm=201,lm=202,um=203,Pl=204,Il=205,fm=206,hm=207,dm=208,pm=209,mm=210,gm=211,_m=212,vm=213,xm=214,Ll=0,Dl=1,Ul=2,Cs=3,Nl=4,Fl=5,Ol=6,kl=7,q0=0,ym=1,Mm=2,qi=0,Sm=1,bm=2,Em=3,Tm=4,Cm=5,wm=6,Am=7,Gu="attached",Rm="detached",Lh=300,ws=301,As=302,Bl=303,zl=304,_c=306,Vl=1e3,yr=1001,Hl=1002,Sn=1003,Pm=1004,Jo=1005,jn=1006,wc=1007,Mr=1008,fi=1009,Dh=1010,Uh=1011,Eo=1012,Y0=1013,Cr=1014,qn=1015,zo=1016,J0=1017,K0=1018,To=1020,Nh=35902,Fh=35899,Oh=1021,kh=1022,Nn=1023,Co=1026,wo=1027,Z0=1028,Q0=1029,Bh=1030,eu=1031,tu=1033,ka=33776,Ba=33777,za=33778,Va=33779,Gl=35840,Wl=35841,Xl=35842,$l=35843,jl=36196,ql=37492,Yl=37496,Jl=37808,Kl=37809,Zl=37810,Ql=37811,e0=37812,t0=37813,n0=37814,i0=37815,r0=37816,s0=37817,o0=37818,a0=37819,c0=37820,l0=37821,u0=36492,f0=36494,h0=36495,d0=36283,p0=36284,m0=36285,g0=36286,Im=3200,Lm=3201,nu=0,Dm=1,Wi="",Kt="srgb",Rs="srgb-linear",rc="linear",lt="srgb",zr=7680,Wu=519,Um=512,Nm=513,Fm=514,zh=515,Om=516,km=517,Bm=518,zm=519,_0=35044,ms=35048,Xu="300 es",li=2e3,sc=2001;class Ns{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let $u=1234567;const yo=Math.PI/180,Ao=180/Math.PI;function Jn(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(kt[n&255]+kt[n>>8&255]+kt[n>>16&255]+kt[n>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[t&63|128]+kt[t>>8&255]+"-"+kt[t>>16&255]+kt[t>>24&255]+kt[i&255]+kt[i>>8&255]+kt[i>>16&255]+kt[i>>24&255]).toLowerCase()}function Ze(n,e,t){return Math.max(e,Math.min(t,n))}function iu(n,e){return(n%e+e)%e}function Vm(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Hm(n,e,t){return n!==e?(t-n)/(e-n):0}function Mo(n,e,t){return(1-t)*n+t*e}function Gm(n,e,t,i){return Mo(n,e,1-Math.exp(-t*i))}function Wm(n,e=1){return e-Math.abs(iu(n,e*2)-e)}function Xm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function $m(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function jm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function qm(n,e){return n+Math.random()*(e-n)}function Ym(n){return n*(.5-Math.random())}function Jm(n){n!==void 0&&($u=n);let e=$u+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Km(n){return n*yo}function Zm(n){return n*Ao}function Qm(n){return(n&n-1)===0&&n!==0}function eg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function tg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ng(n,e,t,i,r){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),u=o((e+i)/2),f=s((e-i)/2),h=o((e-i)/2),d=s((i-e)/2),_=o((i-e)/2);switch(r){case"XYX":n.set(a*u,l*f,l*h,a*c);break;case"YZY":n.set(l*h,a*u,l*f,a*c);break;case"ZXZ":n.set(l*f,l*h,a*u,a*c);break;case"XZX":n.set(a*u,l*_,l*d,a*c);break;case"YXY":n.set(l*d,a*u,l*_,a*c);break;case"ZYZ":n.set(l*_,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function $n(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ot(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Vo={DEG2RAD:yo,RAD2DEG:Ao,generateUUID:Jn,clamp:Ze,euclideanModulo:iu,mapLinear:Vm,inverseLerp:Hm,lerp:Mo,damp:Gm,pingpong:Wm,smoothstep:Xm,smootherstep:$m,randInt:jm,randFloat:qm,randFloatSpread:Ym,seededRandom:Jm,degToRad:Km,radToDeg:Zm,isPowerOfTwo:Qm,ceilPowerOfTwo:eg,floorPowerOfTwo:tg,setQuaternionFromProperEuler:ng,normalize:ot,denormalize:$n};class xe{constructor(e=0,t=0){xe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ct{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3];const h=s[o+0],d=s[o+1],_=s[o+2],v=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=h,e[t+1]=d,e[t+2]=_,e[t+3]=v;return}if(f!==v||l!==h||c!==d||u!==_){let g=1-a;const p=l*h+c*d+u*_+f*v,w=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const E=Math.sqrt(S),A=Math.atan2(E,p*w);g=Math.sin(g*A)/E,a=Math.sin(a*A)/E}const T=a*w;if(l=l*g+h*T,c=c*g+d*T,u=u*g+_*T,f=f*g+v*T,g===1-a){const E=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=E,c*=E,u*=E,f*=E}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[o],h=s[o+1],d=s[o+2],_=s[o+3];return e[t]=a*_+u*f+l*d-c*h,e[t+1]=l*_+u*h+c*f-a*d,e[t+2]=c*_+u*d+a*h-l*f,e[t+3]=u*_-a*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),f=a(s/2),h=l(i/2),d=l(r/2),_=l(s/2);switch(o){case"XYZ":this._x=h*u*f+c*d*_,this._y=c*d*f-h*u*_,this._z=c*u*_+h*d*f,this._w=c*u*f-h*d*_;break;case"YXZ":this._x=h*u*f+c*d*_,this._y=c*d*f-h*u*_,this._z=c*u*_-h*d*f,this._w=c*u*f+h*d*_;break;case"ZXY":this._x=h*u*f-c*d*_,this._y=c*d*f+h*u*_,this._z=c*u*_+h*d*f,this._w=c*u*f-h*d*_;break;case"ZYX":this._x=h*u*f-c*d*_,this._y=c*d*f+h*u*_,this._z=c*u*_-h*d*f,this._w=c*u*f+h*d*_;break;case"YZX":this._x=h*u*f+c*d*_,this._y=c*d*f+h*u*_,this._z=c*u*_-h*d*f,this._w=c*u*f-h*d*_;break;case"XZY":this._x=h*u*f-c*d*_,this._y=c*d*f-h*u*_,this._z=c*u*_+h*d*f,this._w=c*u*f+h*d*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=i+a+f;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(i>a&&i>f){const d=2*Math.sqrt(1+i-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>f){const d=2*Math.sqrt(1+a-i-f);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+f-i-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=o*f+this._w*h,this._x=i*f+this._x*h,this._y=r*f+this._y*h,this._z=s*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{constructor(e=0,t=0,i=0){H.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ju.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ju.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*c+o*f-a*u,this.y=i+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ac.copy(this).projectOnVector(e),this.sub(Ac)}reflect(e){return this.sub(Ac.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ac=new H,ju=new Ct;class Je{constructor(e,t,i,r,s,o,a,l,c){Je.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],d=i[5],_=i[8],v=r[0],g=r[3],p=r[6],w=r[1],S=r[4],T=r[7],E=r[2],A=r[5],L=r[8];return s[0]=o*v+a*w+l*E,s[3]=o*g+a*S+l*A,s[6]=o*p+a*T+l*L,s[1]=c*v+u*w+f*E,s[4]=c*g+u*S+f*A,s[7]=c*p+u*T+f*L,s[2]=h*v+d*w+_*E,s[5]=h*g+d*S+_*A,s[8]=h*p+d*T+_*L,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*s,d=c*s-o*l,_=t*f+i*h+r*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/_;return e[0]=f*v,e[1]=(r*c-u*i)*v,e[2]=(a*i-r*o)*v,e[3]=h*v,e[4]=(u*t-r*l)*v,e[5]=(r*s-a*t)*v,e[6]=d*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Rc.makeScale(e,t)),this}rotate(e){return this.premultiply(Rc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Rc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Rc=new Je;function Vh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function oc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ig(){const n=oc("canvas");return n.style.display="block",n}const qu={};function Ro(n){n in qu||(qu[n]=!0,console.warn(n))}function rg(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const Yu=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ju=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sg(){const n={enabled:!0,workingColorSpace:Rs,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===lt&&(r.r=Ii(r.r),r.g=Ii(r.g),r.b=Ii(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===lt&&(r.r=Ss(r.r),r.g=Ss(r.g),r.b=Ss(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Wi?rc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ro("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ro("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Rs]:{primaries:e,whitePoint:i,transfer:rc,toXYZ:Yu,fromXYZ:Ju,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:e,whitePoint:i,transfer:lt,toXYZ:Yu,fromXYZ:Ju,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}}),n}const it=sg();function Ii(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ss(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Vr;class og{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Vr===void 0&&(Vr=oc("canvas")),Vr.width=e.width,Vr.height=e.height;const r=Vr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Vr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=oc("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ii(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ii(t[i]/255)*255):t[i]=Ii(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ag=0;class ru{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=Jn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Pc(r[o].image)):s.push(Pc(r[o]))}else s=Pc(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Pc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?og.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let cg=0;const Ic=new H;class Ht extends Ns{constructor(e=Ht.DEFAULT_IMAGE,t=Ht.DEFAULT_MAPPING,i=yr,r=yr,s=jn,o=Mr,a=Nn,l=fi,c=Ht.DEFAULT_ANISOTROPY,u=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=Jn(),this.name="",this.source=new ru(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ic).x}get height(){return this.source.getSize(Ic).y}get depth(){return this.source.getSize(Ic).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vl:e.x=e.x-Math.floor(e.x);break;case yr:e.x=e.x<0?0:1;break;case Hl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vl:e.y=e.y-Math.floor(e.y);break;case yr:e.y=e.y<0?0:1;break;case Hl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=Lh;Ht.DEFAULT_ANISOTROPY=1;class mt{constructor(e=0,t=0,i=0,r=1){mt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],_=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-v)<.01&&Math.abs(_-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+v)<.1&&Math.abs(_+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,T=(d+1)/2,E=(p+1)/2,A=(u+h)/4,L=(f+v)/4,x=(_+g)/4;return S>T&&S>E?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=A/i,s=L/i):T>E?T<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(T),i=A/r,s=x/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=L/s,r=x/s),this.set(i,r,s,t),this}let w=Math.sqrt((g-_)*(g-_)+(f-v)*(f-v)+(h-u)*(h-u));return Math.abs(w)<.001&&(w=1),this.x=(g-_)/w,this.y=(f-v)/w,this.z=(h-u)/w,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class lg extends Ns{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);const r={width:e,height:t,depth:i.depth},s=new Ht(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:jn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new ru(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wr extends lg{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Hh extends Ht{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ug extends Ht{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class er{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,kn):kn.fromBufferAttribute(s,o),kn.applyMatrix4(e.matrixWorld),this.expandByPoint(kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ko.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ko.copy(i.boundingBox)),Ko.applyMatrix4(e.matrixWorld),this.union(Ko)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,kn),kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hs),Zo.subVectors(this.max,Hs),Hr.subVectors(e.a,Hs),Gr.subVectors(e.b,Hs),Wr.subVectors(e.c,Hs),Di.subVectors(Gr,Hr),Ui.subVectors(Wr,Gr),or.subVectors(Hr,Wr);let t=[0,-Di.z,Di.y,0,-Ui.z,Ui.y,0,-or.z,or.y,Di.z,0,-Di.x,Ui.z,0,-Ui.x,or.z,0,-or.x,-Di.y,Di.x,0,-Ui.y,Ui.x,0,-or.y,or.x,0];return!Lc(t,Hr,Gr,Wr,Zo)||(t=[1,0,0,0,1,0,0,0,1],!Lc(t,Hr,Gr,Wr,Zo))?!1:(Qo.crossVectors(Di,Ui),t=[Qo.x,Qo.y,Qo.z],Lc(t,Hr,Gr,Wr,Zo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const gi=[new H,new H,new H,new H,new H,new H,new H,new H],kn=new H,Ko=new er,Hr=new H,Gr=new H,Wr=new H,Di=new H,Ui=new H,or=new H,Hs=new H,Zo=new H,Qo=new H,ar=new H;function Lc(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){ar.fromArray(n,s);const a=r.x*Math.abs(ar.x)+r.y*Math.abs(ar.y)+r.z*Math.abs(ar.z),l=e.dot(ar),c=t.dot(ar),u=i.dot(ar);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const fg=new er,Gs=new H,Dc=new H;class On{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):fg.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gs.subVectors(e,this.center);const t=Gs.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Gs,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gs.copy(e.center).add(Dc)),this.expandByPoint(Gs.copy(e.center).sub(Dc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const _i=new H,Uc=new H,ea=new H,Ni=new H,Nc=new H,ta=new H,Fc=new H;class su{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=_i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_i.copy(this.origin).addScaledVector(this.direction,t),_i.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Uc.copy(e).add(t).multiplyScalar(.5),ea.copy(t).sub(e).normalize(),Ni.copy(this.origin).sub(Uc);const s=e.distanceTo(t)*.5,o=-this.direction.dot(ea),a=Ni.dot(this.direction),l=-Ni.dot(ea),c=Ni.lengthSq(),u=Math.abs(1-o*o);let f,h,d,_;if(u>0)if(f=o*l-a,h=o*a-l,_=s*u,f>=0)if(h>=-_)if(h<=_){const v=1/u;f*=v,h*=v,d=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h=-s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h<=-_?(f=Math.max(0,-(-o*s+a)),h=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c):h<=_?(f=0,h=Math.min(Math.max(-s,-l),s),d=h*(h+2*l)+c):(f=Math.max(0,-(o*s+a)),h=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c);else h=o>0?-s:s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Uc).addScaledVector(ea,h),d}intersectSphere(e,t){_i.subVectors(e.center,this.origin);const i=_i.dot(this.direction),r=_i.dot(_i)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,_i)!==null}intersectTriangle(e,t,i,r,s){Nc.subVectors(t,e),ta.subVectors(i,e),Fc.crossVectors(Nc,ta);let o=this.direction.dot(Fc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ni.subVectors(this.origin,e);const l=a*this.direction.dot(ta.crossVectors(Ni,ta));if(l<0)return null;const c=a*this.direction.dot(Nc.cross(Ni));if(c<0||l+c>o)return null;const u=-a*Ni.dot(Fc);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class je{constructor(e,t,i,r,s,o,a,l,c,u,f,h,d,_,v,g){je.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,f,h,d,_,v,g)}set(e,t,i,r,s,o,a,l,c,u,f,h,d,_,v,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=h,p[3]=d,p[7]=_,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new je().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Xr.setFromMatrixColumn(e,0).length(),s=1/Xr.setFromMatrixColumn(e,1).length(),o=1/Xr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const h=o*u,d=o*f,_=a*u,v=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+_*c,t[5]=h-v*c,t[9]=-a*l,t[2]=v-h*c,t[6]=_+d*c,t[10]=o*l}else if(e.order==="YXZ"){const h=l*u,d=l*f,_=c*u,v=c*f;t[0]=h+v*a,t[4]=_*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-_,t[6]=v+h*a,t[10]=o*l}else if(e.order==="ZXY"){const h=l*u,d=l*f,_=c*u,v=c*f;t[0]=h-v*a,t[4]=-o*f,t[8]=_+d*a,t[1]=d+_*a,t[5]=o*u,t[9]=v-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const h=o*u,d=o*f,_=a*u,v=a*f;t[0]=l*u,t[4]=_*c-d,t[8]=h*c+v,t[1]=l*f,t[5]=v*c+h,t[9]=d*c-_,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const h=o*l,d=o*c,_=a*l,v=a*c;t[0]=l*u,t[4]=v-h*f,t[8]=_*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*f+_,t[10]=h-v*f}else if(e.order==="XZY"){const h=o*l,d=o*c,_=a*l,v=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+v,t[5]=o*u,t[9]=d*f-_,t[2]=_*f-d,t[6]=a*u,t[10]=v*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hg,e,dg)}lookAt(e,t,i){const r=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),Fi.crossVectors(i,dn),Fi.lengthSq()===0&&(Math.abs(i.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),Fi.crossVectors(i,dn)),Fi.normalize(),na.crossVectors(dn,Fi),r[0]=Fi.x,r[4]=na.x,r[8]=dn.x,r[1]=Fi.y,r[5]=na.y,r[9]=dn.y,r[2]=Fi.z,r[6]=na.z,r[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],d=i[13],_=i[2],v=i[6],g=i[10],p=i[14],w=i[3],S=i[7],T=i[11],E=i[15],A=r[0],L=r[4],x=r[8],y=r[12],M=r[1],R=r[5],m=r[9],C=r[13],P=r[2],N=r[6],b=r[10],I=r[14],D=r[3],O=r[7],V=r[11],G=r[15];return s[0]=o*A+a*M+l*P+c*D,s[4]=o*L+a*R+l*N+c*O,s[8]=o*x+a*m+l*b+c*V,s[12]=o*y+a*C+l*I+c*G,s[1]=u*A+f*M+h*P+d*D,s[5]=u*L+f*R+h*N+d*O,s[9]=u*x+f*m+h*b+d*V,s[13]=u*y+f*C+h*I+d*G,s[2]=_*A+v*M+g*P+p*D,s[6]=_*L+v*R+g*N+p*O,s[10]=_*x+v*m+g*b+p*V,s[14]=_*y+v*C+g*I+p*G,s[3]=w*A+S*M+T*P+E*D,s[7]=w*L+S*R+T*N+E*O,s[11]=w*x+S*m+T*b+E*V,s[15]=w*y+S*C+T*I+E*G,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],_=e[3],v=e[7],g=e[11],p=e[15];return _*(+s*l*f-r*c*f-s*a*h+i*c*h+r*a*d-i*l*d)+v*(+t*l*d-t*c*h+s*o*h-r*o*d+r*c*u-s*l*u)+g*(+t*c*f-t*a*d-s*o*f+i*o*d+s*a*u-i*c*u)+p*(-r*a*u-t*l*f+t*a*h+r*o*f-i*o*h+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],_=e[12],v=e[13],g=e[14],p=e[15],w=f*g*c-v*h*c+v*l*d-a*g*d-f*l*p+a*h*p,S=_*h*c-u*g*c-_*l*d+o*g*d+u*l*p-o*h*p,T=u*v*c-_*f*c+_*a*d-o*v*d-u*a*p+o*f*p,E=_*f*l-u*v*l-_*a*h+o*v*h+u*a*g-o*f*g,A=t*w+i*S+r*T+s*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/A;return e[0]=w*L,e[1]=(v*h*s-f*g*s-v*r*d+i*g*d+f*r*p-i*h*p)*L,e[2]=(a*g*s-v*l*s+v*r*c-i*g*c-a*r*p+i*l*p)*L,e[3]=(f*l*s-a*h*s-f*r*c+i*h*c+a*r*d-i*l*d)*L,e[4]=S*L,e[5]=(u*g*s-_*h*s+_*r*d-t*g*d-u*r*p+t*h*p)*L,e[6]=(_*l*s-o*g*s-_*r*c+t*g*c+o*r*p-t*l*p)*L,e[7]=(o*h*s-u*l*s+u*r*c-t*h*c-o*r*d+t*l*d)*L,e[8]=T*L,e[9]=(_*f*s-u*v*s-_*i*d+t*v*d+u*i*p-t*f*p)*L,e[10]=(o*v*s-_*a*s+_*i*c-t*v*c-o*i*p+t*a*p)*L,e[11]=(u*a*s-o*f*s-u*i*c+t*f*c+o*i*d-t*a*d)*L,e[12]=E*L,e[13]=(u*v*r-_*f*r+_*i*h-t*v*h-u*i*g+t*f*g)*L,e[14]=(_*a*r-o*v*r-_*i*l+t*v*l+o*i*g-t*a*g)*L,e[15]=(o*f*r-u*a*r+u*i*l-t*f*l-o*i*h+t*a*h)*L,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,h=s*c,d=s*u,_=s*f,v=o*u,g=o*f,p=a*f,w=l*c,S=l*u,T=l*f,E=i.x,A=i.y,L=i.z;return r[0]=(1-(v+p))*E,r[1]=(d+T)*E,r[2]=(_-S)*E,r[3]=0,r[4]=(d-T)*A,r[5]=(1-(h+p))*A,r[6]=(g+w)*A,r[7]=0,r[8]=(_+S)*L,r[9]=(g-w)*L,r[10]=(1-(h+v))*L,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=Xr.set(r[0],r[1],r[2]).length();const o=Xr.set(r[4],r[5],r[6]).length(),a=Xr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Bn.copy(this);const c=1/s,u=1/o,f=1/a;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=u,Bn.elements[5]*=u,Bn.elements[6]*=u,Bn.elements[8]*=f,Bn.elements[9]*=f,Bn.elements[10]*=f,t.setFromRotationMatrix(Bn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=li,l=!1){const c=this.elements,u=2*s/(t-e),f=2*s/(i-r),h=(t+e)/(t-e),d=(i+r)/(i-r);let _,v;if(l)_=s/(o-s),v=o*s/(o-s);else if(a===li)_=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===sc)_=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=li,l=!1){const c=this.elements,u=2/(t-e),f=2/(i-r),h=-(t+e)/(t-e),d=-(i+r)/(i-r);let _,v;if(l)_=1/(o-s),v=o/(o-s);else if(a===li)_=-2/(o-s),v=-(o+s)/(o-s);else if(a===sc)_=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Xr=new H,Bn=new je,hg=new H(0,0,0),dg=new H(1,1,1),Fi=new H,na=new H,dn=new H,Ku=new je,Zu=new Ct;class Nt{constructor(e=0,t=0,i=0,r=Nt.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],h=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ze(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ku.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ku,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zu.setFromEuler(this),this.setFromQuaternion(Zu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Nt.DEFAULT_ORDER="XYZ";class Gh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let pg=0;const Qu=new H,$r=new Ct,vi=new je,ia=new H,Ws=new H,mg=new H,gg=new Ct,ef=new H(1,0,0),tf=new H(0,1,0),nf=new H(0,0,1),rf={type:"added"},_g={type:"removed"},jr={type:"childadded",child:null},Oc={type:"childremoved",child:null};class Et extends Ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=Jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Et.DEFAULT_UP.clone();const e=new H,t=new Nt,i=new Ct,r=new H(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new je},normalMatrix:{value:new Je}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=Et.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $r.setFromAxisAngle(e,t),this.quaternion.multiply($r),this}rotateOnWorldAxis(e,t){return $r.setFromAxisAngle(e,t),this.quaternion.premultiply($r),this}rotateX(e){return this.rotateOnAxis(ef,e)}rotateY(e){return this.rotateOnAxis(tf,e)}rotateZ(e){return this.rotateOnAxis(nf,e)}translateOnAxis(e,t){return Qu.copy(e).applyQuaternion(this.quaternion),this.position.add(Qu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ef,e)}translateY(e){return this.translateOnAxis(tf,e)}translateZ(e){return this.translateOnAxis(nf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ia.copy(e):ia.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(Ws,ia,this.up):vi.lookAt(ia,Ws,this.up),this.quaternion.setFromRotationMatrix(vi),r&&(vi.extractRotation(r.matrixWorld),$r.setFromRotationMatrix(vi),this.quaternion.premultiply($r.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rf),jr.child=e,this.dispatchEvent(jr),jr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_g),Oc.child=e,this.dispatchEvent(Oc),Oc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rf),jr.child=e,this.dispatchEvent(jr),jr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,e,mg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,gg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),_=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),_.length>0&&(i.nodes=_)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Et.DEFAULT_UP=new H(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const zn=new H,xi=new H,kc=new H,yi=new H,qr=new H,Yr=new H,sf=new H,Bc=new H,zc=new H,Vc=new H,Hc=new mt,Gc=new mt,Wc=new mt;class Dn{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),zn.subVectors(e,t),r.cross(zn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){zn.subVectors(r,t),xi.subVectors(i,t),kc.subVectors(e,t);const o=zn.dot(zn),a=zn.dot(xi),l=zn.dot(kc),c=xi.dot(xi),u=xi.dot(kc),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;const h=1/f,d=(c*l-a*u)*h,_=(o*u-a*l)*h;return s.set(1-d-_,_,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,yi.x),l.addScaledVector(o,yi.y),l.addScaledVector(a,yi.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Hc.setScalar(0),Gc.setScalar(0),Wc.setScalar(0),Hc.fromBufferAttribute(e,t),Gc.fromBufferAttribute(e,i),Wc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Hc,s.x),o.addScaledVector(Gc,s.y),o.addScaledVector(Wc,s.z),o}static isFrontFacing(e,t,i,r){return zn.subVectors(i,t),xi.subVectors(e,t),zn.cross(xi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),zn.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Dn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Dn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Dn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Dn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Dn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;qr.subVectors(r,i),Yr.subVectors(s,i),Bc.subVectors(e,i);const l=qr.dot(Bc),c=Yr.dot(Bc);if(l<=0&&c<=0)return t.copy(i);zc.subVectors(e,r);const u=qr.dot(zc),f=Yr.dot(zc);if(u>=0&&f<=u)return t.copy(r);const h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(qr,o);Vc.subVectors(e,s);const d=qr.dot(Vc),_=Yr.dot(Vc);if(_>=0&&d<=_)return t.copy(s);const v=d*c-l*_;if(v<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(i).addScaledVector(Yr,a);const g=u*_-d*f;if(g<=0&&f-u>=0&&d-_>=0)return sf.subVectors(s,r),a=(f-u)/(f-u+(d-_)),t.copy(r).addScaledVector(sf,a);const p=1/(g+v+h);return o=v*p,a=h*p,t.copy(i).addScaledVector(qr,o).addScaledVector(Yr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Wh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},ra={h:0,s:0,l:0};function Xc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class De{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=it.workingColorSpace){if(e=iu(e,1),t=Ze(t,0,1),i=Ze(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Xc(o,s,e+1/3),this.g=Xc(o,s,e),this.b=Xc(o,s,e-1/3)}return it.colorSpaceToWorking(this,r),this}setStyle(e,t=Kt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kt){const i=Wh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ii(e.r),this.g=Ii(e.g),this.b=Ii(e.b),this}copyLinearToSRGB(e){return this.r=Ss(e.r),this.g=Ss(e.g),this.b=Ss(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return it.workingToColorSpace(Bt.copy(this),e),Math.round(Ze(Bt.r*255,0,255))*65536+Math.round(Ze(Bt.g*255,0,255))*256+Math.round(Ze(Bt.b*255,0,255))}getHexString(e=Kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Bt.copy(this),t);const i=Bt.r,r=Bt.g,s=Bt.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Bt.copy(this),t),e.r=Bt.r,e.g=Bt.g,e.b=Bt.b,e}getStyle(e=Kt){it.workingToColorSpace(Bt.copy(this),e);const t=Bt.r,i=Bt.g,r=Bt.b;return e!==Kt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Oi),this.setHSL(Oi.h+e,Oi.s+t,Oi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Oi),e.getHSL(ra);const i=Mo(Oi.h,ra.h,t),r=Mo(Oi.s,ra.s,t),s=Mo(Oi.l,ra.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bt=new De;De.NAMES=Wh;let vg=0;class tr extends Ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=Jn(),this.name="",this.type="Material",this.blending=Ms,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pl,this.blendDst=Il,this.blendEquation=vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=Cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zr,this.stencilZFail=zr,this.stencilZPass=zr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ms&&(i.blending=this.blending),this.side!==Zi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Pl&&(i.blendSrc=this.blendSrc),this.blendDst!==Il&&(i.blendDst=this.blendDst),this.blendEquation!==vr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Cs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==zr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==zr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class nr extends tr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nt,this.combine=q0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const wt=new H,sa=new xe;let xg=0;class Qt{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=_0,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)sa.fromBufferAttribute(this,t),sa.applyMatrix3(e),this.setXY(t,sa.x,sa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=$n(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ot(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=$n(t,this.array)),t}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=$n(t,this.array)),t}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=$n(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=$n(t,this.array)),t}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array),r=ot(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array),r=ot(r,this.array),s=ot(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==_0&&(e.usage=this.usage),e}}class Fs extends Qt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Xh extends Qt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Pe extends Qt{constructor(e,t,i){super(new Float32Array(e),t,i)}}let yg=0;const An=new je,$c=new Et,Jr=new H,pn=new er,Xs=new er,Lt=new H;class et extends Ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=Jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vh(e)?Xh:Fs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Je().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return An.makeRotationFromQuaternion(e),this.applyMatrix4(An),this}rotateX(e){return An.makeRotationX(e),this.applyMatrix4(An),this}rotateY(e){return An.makeRotationY(e),this.applyMatrix4(An),this}rotateZ(e){return An.makeRotationZ(e),this.applyMatrix4(An),this}translate(e,t,i){return An.makeTranslation(e,t,i),this.applyMatrix4(An),this}scale(e,t,i){return An.makeScale(e,t,i),this.applyMatrix4(An),this}lookAt(e){return $c.lookAt(e),$c.updateMatrix(),this.applyMatrix4($c.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jr).negate(),this.translate(Jr.x,Jr.y,Jr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Pe(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new er);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];pn.setFromBufferAttribute(s),this.morphTargetsRelative?(Lt.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Lt),Lt.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Lt)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new On);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){const i=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Xs.setFromBufferAttribute(a),this.morphTargetsRelative?(Lt.addVectors(pn.min,Xs.min),pn.expandByPoint(Lt),Lt.addVectors(pn.max,Xs.max),pn.expandByPoint(Lt)):(pn.expandByPoint(Xs.min),pn.expandByPoint(Xs.max))}pn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Lt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Lt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Lt.fromBufferAttribute(a,c),l&&(Jr.fromBufferAttribute(e,c),Lt.add(Jr)),r=Math.max(r,i.distanceToSquared(Lt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qt(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let x=0;x<i.count;x++)a[x]=new H,l[x]=new H;const c=new H,u=new H,f=new H,h=new xe,d=new xe,_=new xe,v=new H,g=new H;function p(x,y,M){c.fromBufferAttribute(i,x),u.fromBufferAttribute(i,y),f.fromBufferAttribute(i,M),h.fromBufferAttribute(s,x),d.fromBufferAttribute(s,y),_.fromBufferAttribute(s,M),u.sub(c),f.sub(c),d.sub(h),_.sub(h);const R=1/(d.x*_.y-_.x*d.y);isFinite(R)&&(v.copy(u).multiplyScalar(_.y).addScaledVector(f,-d.y).multiplyScalar(R),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-_.x).multiplyScalar(R),a[x].add(v),a[y].add(v),a[M].add(v),l[x].add(g),l[y].add(g),l[M].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let x=0,y=w.length;x<y;++x){const M=w[x],R=M.start,m=M.count;for(let C=R,P=R+m;C<P;C+=3)p(e.getX(C+0),e.getX(C+1),e.getX(C+2))}const S=new H,T=new H,E=new H,A=new H;function L(x){E.fromBufferAttribute(r,x),A.copy(E);const y=a[x];S.copy(y),S.sub(E.multiplyScalar(E.dot(y))).normalize(),T.crossVectors(A,y);const R=T.dot(l[x])<0?-1:1;o.setXYZW(x,S.x,S.y,S.z,R)}for(let x=0,y=w.length;x<y;++x){const M=w[x],R=M.start,m=M.count;for(let C=R,P=R+m;C<P;C+=3)L(e.getX(C+0)),L(e.getX(C+1)),L(e.getX(C+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Qt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);const r=new H,s=new H,o=new H,a=new H,l=new H,c=new H,u=new H,f=new H;if(e)for(let h=0,d=e.count;h<d;h+=3){const _=e.getX(h+0),v=e.getX(h+1),g=e.getX(h+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Lt.fromBufferAttribute(e,t),Lt.normalize(),e.setXYZ(t,Lt.x,Lt.y,Lt.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u);let d=0,_=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*u;for(let p=0;p<u;p++)h[_++]=c[d++]}return new Qt(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new et,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){const h=c[u],d=e(h,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){const d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],f=s[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const of=new je,cr=new su,oa=new On,af=new H,aa=new H,ca=new H,la=new H,jc=new H,ua=new H,cf=new H,fa=new H;class yt extends Et{constructor(e=new et,t=new nr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){ua.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],f=s[l];u!==0&&(jc.fromBufferAttribute(f,e),o?ua.addScaledVector(jc,u):ua.addScaledVector(jc.sub(t),u))}t.add(ua)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),oa.copy(i.boundingSphere),oa.applyMatrix4(s),cr.copy(e.ray).recast(e.near),!(oa.containsPoint(cr.origin)===!1&&(cr.intersectSphere(oa,af)===null||cr.origin.distanceToSquared(af)>(e.far-e.near)**2))&&(of.copy(s).invert(),cr.copy(e.ray).applyMatrix4(of),!(i.boundingBox!==null&&cr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,cr)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,v=h.length;_<v;_++){const g=h[_],p=o[g.materialIndex],w=Math.max(g.start,d.start),S=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let T=w,E=S;T<E;T+=3){const A=a.getX(T),L=a.getX(T+1),x=a.getX(T+2);r=ha(this,p,e,i,c,u,f,A,L,x),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const _=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=_,p=v;g<p;g+=3){const w=a.getX(g),S=a.getX(g+1),T=a.getX(g+2);r=ha(this,o,e,i,c,u,f,w,S,T),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,v=h.length;_<v;_++){const g=h[_],p=o[g.materialIndex],w=Math.max(g.start,d.start),S=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let T=w,E=S;T<E;T+=3){const A=T,L=T+1,x=T+2;r=ha(this,p,e,i,c,u,f,A,L,x),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const _=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=_,p=v;g<p;g+=3){const w=g,S=g+1,T=g+2;r=ha(this,o,e,i,c,u,f,w,S,T),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function Mg(n,e,t,i,r,s,o,a){let l;if(e.side===Zt?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Zi,a),l===null)return null;fa.copy(a),fa.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(fa);return c<t.near||c>t.far?null:{distance:c,point:fa.clone(),object:n}}function ha(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,aa),n.getVertexPosition(l,ca),n.getVertexPosition(c,la);const u=Mg(n,e,t,i,aa,ca,la,cf);if(u){const f=new H;Dn.getBarycoord(cf,aa,ca,la,f),r&&(u.uv=Dn.getInterpolatedAttribute(r,a,l,c,f,new xe)),s&&(u.uv1=Dn.getInterpolatedAttribute(s,a,l,c,f,new xe)),o&&(u.normal=Dn.getInterpolatedAttribute(o,a,l,c,f,new H),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new H,materialIndex:0};Dn.getNormal(aa,ca,la,h.normal),u.face=h,u.barycoord=f}return u}class Ur extends et{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],f=[];let h=0,d=0;_("z","y","x",-1,-1,i,t,e,o,s,0),_("z","y","x",1,-1,i,t,-e,o,s,1),_("x","z","y",1,1,e,i,t,r,o,2),_("x","z","y",1,-1,e,i,-t,r,o,3),_("x","y","z",1,-1,e,t,i,r,s,4),_("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(u,3)),this.setAttribute("uv",new Pe(f,2));function _(v,g,p,w,S,T,E,A,L,x,y){const M=T/L,R=E/x,m=T/2,C=E/2,P=A/2,N=L+1,b=x+1;let I=0,D=0;const O=new H;for(let V=0;V<b;V++){const G=V*R-C;for(let K=0;K<N;K++){const ue=K*M-m;O[v]=ue*w,O[g]=G*S,O[p]=P,c.push(O.x,O.y,O.z),O[v]=0,O[g]=0,O[p]=A>0?1:-1,u.push(O.x,O.y,O.z),f.push(K/L),f.push(1-V/x),I+=1}}for(let V=0;V<x;V++)for(let G=0;G<L;G++){const K=h+G+N*V,ue=h+G+N*(V+1),Se=h+(G+1)+N*(V+1),j=h+(G+1)+N*V;l.push(K,ue,j),l.push(ue,Se,j),D+=6}a.addGroup(d,D,y),d+=D,h+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ur(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ps(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function qt(n){const e={};for(let t=0;t<n.length;t++){const i=Ps(n[t]);for(const r in i)e[r]=i[r]}return e}function Sg(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function $h(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const bg={clone:Ps,merge:qt};var Eg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class un extends tr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Eg,this.fragmentShader=Tg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ps(e.uniforms),this.uniformsGroups=Sg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class jh extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ki=new H,lf=new xe,uf=new xe;class xn extends jh{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ao*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(yo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ao*2*Math.atan(Math.tan(yo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ki.x,ki.y).multiplyScalar(-e/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ki.x,ki.y).multiplyScalar(-e/ki.z)}getViewSize(e,t){return this.getViewBounds(e,lf,uf),t.subVectors(uf,lf)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(yo*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Kr=-90,Zr=1;class Cg extends Et{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new xn(Kr,Zr,e,t);r.layers=this.layers,this.add(r);const s=new xn(Kr,Zr,e,t);s.layers=this.layers,this.add(s);const o=new xn(Kr,Zr,e,t);o.layers=this.layers,this.add(o);const a=new xn(Kr,Zr,e,t);a.layers=this.layers,this.add(a);const l=new xn(Kr,Zr,e,t);l.layers=this.layers,this.add(l);const c=new xn(Kr,Zr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===li)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===sc)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class qh extends Ht{constructor(e=[],t=ws,i,r,s,o,a,l,c,u){super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class wg extends wr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new qh(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ur(5,5,5),s=new un({name:"CubemapFromEquirect",uniforms:Ps(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zt,blending:ji});s.uniforms.tEquirect.value=t;const o=new yt(r,s),a=t.minFilter;return t.minFilter===Mr&&(t.minFilter=jn),new Cg(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}class Mn extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ag={type:"move"};class qc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,i),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,_=.005;c.inputState.pinching&&h>d+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ag)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Mn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class ou{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new De(e),this.density=t}clone(){return new ou(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ff extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nt,this.environmentIntensity=1,this.environmentRotation=new Nt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Yh{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=_0,this.updateRanges=[],this.version=0,this.uuid=Jn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const $t=new H;class Po{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=$n(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ot(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=$n(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=$n(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=$n(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=$n(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array),r=ot(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array),r=ot(r,this.array),s=ot(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Po(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Jh extends tr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Qr;const $s=new H,es=new H,ts=new H,ns=new xe,js=new xe,Kh=new je,da=new H,qs=new H,pa=new H,hf=new xe,Yc=new xe,df=new xe;class Rg extends Et{constructor(e=new Jh){if(super(),this.isSprite=!0,this.type="Sprite",Qr===void 0){Qr=new et;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Yh(t,5);Qr.setIndex([0,1,2,0,2,3]),Qr.setAttribute("position",new Po(i,3,0,!1)),Qr.setAttribute("uv",new Po(i,2,3,!1))}this.geometry=Qr,this.material=e,this.center=new xe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),es.setFromMatrixScale(this.matrixWorld),Kh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ts.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&es.multiplyScalar(-ts.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;ma(da.set(-.5,-.5,0),ts,o,es,r,s),ma(qs.set(.5,-.5,0),ts,o,es,r,s),ma(pa.set(.5,.5,0),ts,o,es,r,s),hf.set(0,0),Yc.set(1,0),df.set(1,1);let a=e.ray.intersectTriangle(da,qs,pa,!1,$s);if(a===null&&(ma(qs.set(-.5,.5,0),ts,o,es,r,s),Yc.set(0,1),a=e.ray.intersectTriangle(da,pa,qs,!1,$s),a===null))return;const l=e.ray.origin.distanceTo($s);l<e.near||l>e.far||t.push({distance:l,point:$s.clone(),uv:Dn.getInterpolation($s,da,qs,pa,hf,Yc,df,new xe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function ma(n,e,t,i,r,s){ns.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(js.x=s*ns.x-r*ns.y,js.y=r*ns.x+s*ns.y):js.copy(ns),n.copy(e),n.x+=js.x,n.y+=js.y,n.applyMatrix4(Kh)}const pf=new H,mf=new mt,gf=new mt,Pg=new H,_f=new je,ga=new H,Jc=new On,vf=new je,Kc=new su;class vc extends yt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Gu,this.bindMatrix=new je,this.bindMatrixInverse=new je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new er),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ga),this.boundingBox.expandByPoint(ga)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new On),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ga),this.boundingSphere.expandByPoint(ga)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jc.copy(this.boundingSphere),Jc.applyMatrix4(r),e.ray.intersectsSphere(Jc)!==!1&&(vf.copy(r).invert(),Kc.copy(e.ray).applyMatrix4(vf),!(this.boundingBox!==null&&Kc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Kc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new mt,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Gu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Rm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const i=this.skeleton,r=this.geometry;mf.fromBufferAttribute(r.attributes.skinIndex,e),gf.fromBufferAttribute(r.attributes.skinWeight,e),pf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const o=gf.getComponent(s);if(o!==0){const a=mf.getComponent(s);_f.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(Pg.copy(pf).applyMatrix4(_f),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Ho extends Et{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Zh extends Ht{constructor(e=null,t=1,i=1,r,s,o,a,l,c=Sn,u=Sn,f,h){super(null,o,a,l,c,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const xf=new je,Ig=new je;class Os{constructor(e=[],t=[]){this.uuid=Jn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const i=new je;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){const a=e[s]?e[s].matrixWorld:Ig;xf.multiplyMatrices(a,t[s]),xf.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new Os(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const i=new Zh(t,e,e,Nn,qn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){const r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){const s=e.bones[i];let o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Ho),this.bones.push(o),this.boneInverses.push(new je().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,i=this.boneInverses;for(let r=0,s=t.length;r<s;r++){const o=t[r];e.bones.push(o.uuid);const a=i[r];e.boneInverses.push(a.toArray())}return e}}class Io extends Qt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const is=new je,yf=new je,_a=[],Mf=new er,Lg=new je,Ys=new yt,Js=new On;class Lo extends yt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Io(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Lg)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new er),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,is),Mf.copy(e.boundingBox).applyMatrix4(is),this.boundingBox.union(Mf)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new On),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,is),Js.copy(e.boundingSphere).applyMatrix4(is),this.boundingSphere.union(Js)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Ys.geometry=this.geometry,Ys.material=this.material,Ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Js.copy(this.boundingSphere),Js.applyMatrix4(i),e.ray.intersectsSphere(Js)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,is),yf.multiplyMatrices(i,is),Ys.matrixWorld=yf,Ys.raycast(e,_a);for(let o=0,a=_a.length;o<a;o++){const l=_a[o];l.instanceId=s,l.object=this,t.push(l)}_a.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Io(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Zh(new Float32Array(r*this.count),r,this.count,Z0,qn));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Zc=new H,Dg=new H,Ug=new Je;class gr{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Zc.subVectors(i,t).cross(Dg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Zc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Ug.getNormalMatrix(e),r=this.coplanarPoint(Zc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const lr=new On,Ng=new xe(.5,.5),va=new H;class au{constructor(e=new gr,t=new gr,i=new gr,r=new gr,s=new gr,o=new gr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=li,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],f=s[5],h=s[6],d=s[7],_=s[8],v=s[9],g=s[10],p=s[11],w=s[12],S=s[13],T=s[14],E=s[15];if(r[0].setComponents(c-o,d-u,p-_,E-w).normalize(),r[1].setComponents(c+o,d+u,p+_,E+w).normalize(),r[2].setComponents(c+a,d+f,p+v,E+S).normalize(),r[3].setComponents(c-a,d-f,p-v,E-S).normalize(),i)r[4].setComponents(l,h,g,T).normalize(),r[5].setComponents(c-l,d-h,p-g,E-T).normalize();else if(r[4].setComponents(c-l,d-h,p-g,E-T).normalize(),t===li)r[5].setComponents(c+l,d+h,p+g,E+T).normalize();else if(t===sc)r[5].setComponents(l,h,g,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),lr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),lr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(lr)}intersectsSprite(e){lr.center.set(0,0,0);const t=Ng.distanceTo(e.center);return lr.radius=.7071067811865476+t,lr.applyMatrix4(e.matrixWorld),this.intersectsSphere(lr)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(va.x=r.normal.x>0?e.max.x:e.min.x,va.y=r.normal.y>0?e.max.y:e.min.y,va.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(va)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Qh extends tr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ac=new H,cc=new H,Sf=new je,Ks=new su,xa=new On,Qc=new H,bf=new H;class Fg extends Et{constructor(e=new et,t=new Qh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)ac.fromBufferAttribute(t,r-1),cc.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=ac.distanceTo(cc);e.setAttribute("lineDistance",new Pe(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),xa.copy(i.boundingSphere),xa.applyMatrix4(r),xa.radius+=s,e.ray.intersectsSphere(xa)===!1)return;Sf.copy(r).invert(),Ks.copy(e.ray).applyMatrix4(Sf);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){const d=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let v=d,g=_-1;v<g;v+=c){const p=u.getX(v),w=u.getX(v+1),S=ya(this,e,Ks,l,p,w,v);S&&t.push(S)}if(this.isLineLoop){const v=u.getX(_-1),g=u.getX(d),p=ya(this,e,Ks,l,v,g,_-1);p&&t.push(p)}}else{const d=Math.max(0,o.start),_=Math.min(h.count,o.start+o.count);for(let v=d,g=_-1;v<g;v+=c){const p=ya(this,e,Ks,l,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){const v=ya(this,e,Ks,l,_-1,d,_-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function ya(n,e,t,i,r,s,o){const a=n.geometry.attributes.position;if(ac.fromBufferAttribute(a,r),cc.fromBufferAttribute(a,s),t.distanceSqToSegment(ac,cc,Qc,bf)>i)return;Qc.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Qc);if(!(c<e.near||c>e.far))return{distance:c,point:bf.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}class cu extends Ht{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ed extends Ht{constructor(e,t,i=Cr,r,s,o,a=Sn,l=Sn,c,u=Co,f=1){if(u!==Co&&u!==wo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:f};super(h,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ru(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class td extends Ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class lu extends et{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],c=new H,u=new xe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){const d=i+f/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new Pe(o,3)),this.setAttribute("normal",new Pe(a,3)),this.setAttribute("uv",new Pe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lu(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class hi extends et{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],f=[],h=[],d=[];let _=0;const v=[],g=i/2;let p=0;w(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Pe(f,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(d,2));function w(){const T=new H,E=new H;let A=0;const L=(t-e)/i;for(let x=0;x<=s;x++){const y=[],M=x/s,R=M*(t-e)+e;for(let m=0;m<=r;m++){const C=m/r,P=C*l+a,N=Math.sin(P),b=Math.cos(P);E.x=R*N,E.y=-M*i+g,E.z=R*b,f.push(E.x,E.y,E.z),T.set(N,L,b).normalize(),h.push(T.x,T.y,T.z),d.push(C,1-M),y.push(_++)}v.push(y)}for(let x=0;x<r;x++)for(let y=0;y<s;y++){const M=v[y][x],R=v[y+1][x],m=v[y+1][x+1],C=v[y][x+1];(e>0||y!==0)&&(u.push(M,R,C),A+=3),(t>0||y!==s-1)&&(u.push(R,m,C),A+=3)}c.addGroup(p,A,0),p+=A}function S(T){const E=_,A=new xe,L=new H;let x=0;const y=T===!0?e:t,M=T===!0?1:-1;for(let m=1;m<=r;m++)f.push(0,g*M,0),h.push(0,M,0),d.push(.5,.5),_++;const R=_;for(let m=0;m<=r;m++){const P=m/r*l+a,N=Math.cos(P),b=Math.sin(P);L.x=y*b,L.y=g*M,L.z=y*N,f.push(L.x,L.y,L.z),h.push(0,M,0),A.x=N*.5+.5,A.y=b*.5*M+.5,d.push(A.x,A.y),_++}for(let m=0;m<r;m++){const C=E+m,P=R+m;T===!0?u.push(P,P+1,C):u.push(P+1,P,C),x+=3}c.addGroup(p,x,T===!0?1:2),p+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class xc extends et{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),c(i),u(),this.setAttribute("position",new Pe(s,3)),this.setAttribute("normal",new Pe(s.slice(),3)),this.setAttribute("uv",new Pe(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(w){const S=new H,T=new H,E=new H;for(let A=0;A<t.length;A+=3)d(t[A+0],S),d(t[A+1],T),d(t[A+2],E),l(S,T,E,w)}function l(w,S,T,E){const A=E+1,L=[];for(let x=0;x<=A;x++){L[x]=[];const y=w.clone().lerp(T,x/A),M=S.clone().lerp(T,x/A),R=A-x;for(let m=0;m<=R;m++)m===0&&x===A?L[x][m]=y:L[x][m]=y.clone().lerp(M,m/R)}for(let x=0;x<A;x++)for(let y=0;y<2*(A-x)-1;y++){const M=Math.floor(y/2);y%2===0?(h(L[x][M+1]),h(L[x+1][M]),h(L[x][M])):(h(L[x][M+1]),h(L[x+1][M+1]),h(L[x+1][M]))}}function c(w){const S=new H;for(let T=0;T<s.length;T+=3)S.x=s[T+0],S.y=s[T+1],S.z=s[T+2],S.normalize().multiplyScalar(w),s[T+0]=S.x,s[T+1]=S.y,s[T+2]=S.z}function u(){const w=new H;for(let S=0;S<s.length;S+=3){w.x=s[S+0],w.y=s[S+1],w.z=s[S+2];const T=g(w)/2/Math.PI+.5,E=p(w)/Math.PI+.5;o.push(T,1-E)}_(),f()}function f(){for(let w=0;w<o.length;w+=6){const S=o[w+0],T=o[w+2],E=o[w+4],A=Math.max(S,T,E),L=Math.min(S,T,E);A>.9&&L<.1&&(S<.2&&(o[w+0]+=1),T<.2&&(o[w+2]+=1),E<.2&&(o[w+4]+=1))}}function h(w){s.push(w.x,w.y,w.z)}function d(w,S){const T=w*3;S.x=e[T+0],S.y=e[T+1],S.z=e[T+2]}function _(){const w=new H,S=new H,T=new H,E=new H,A=new xe,L=new xe,x=new xe;for(let y=0,M=0;y<s.length;y+=9,M+=6){w.set(s[y+0],s[y+1],s[y+2]),S.set(s[y+3],s[y+4],s[y+5]),T.set(s[y+6],s[y+7],s[y+8]),A.set(o[M+0],o[M+1]),L.set(o[M+2],o[M+3]),x.set(o[M+4],o[M+5]),E.copy(w).add(S).add(T).divideScalar(3);const R=g(E);v(A,M+0,w,R),v(L,M+2,S,R),v(x,M+4,T,R)}}function v(w,S,T,E){E<0&&w.x===1&&(o[S]=w.x-1),T.x===0&&T.z===0&&(o[S]=E/2/Math.PI+.5)}function g(w){return Math.atan2(w.z,-w.x)}function p(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xc(e.vertices,e.indices,e.radius,e.details)}}class pi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const u=i[r],h=i[r+1]-u,d=(o-u)/h;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new xe:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new H,r=[],s=[],o=[],a=new H,l=new je;for(let d=0;d<=e;d++){const _=d/e;r[d]=this.getTangentAt(_,new H)}s[0]=new H,o[0]=new H;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),f=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),h<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(Ze(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,_))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(Ze(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let _=1;_<=e;_++)s[_].applyMatrix4(l.makeRotationAxis(r[_],d*_)),o[_].crossVectors(r[_],s[_])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class uu extends pi{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new xe){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Og extends uu{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function fu(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let h=(o-s)/c-(a-s)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+f)+(l-a)/f;h*=u,d*=u,r(o,a,h,d)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const Ma=new H,el=new fu,tl=new fu,nl=new fu;class hu extends pi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new H){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(Ma.subVectors(r[0],r[1]).add(r[0]),c=Ma);const f=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Ma.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Ma),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d);v<1e-4&&(v=1),_<1e-4&&(_=v),g<1e-4&&(g=v),el.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,_,v,g),tl.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,_,v,g),nl.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,_,v,g)}else this.curveType==="catmullrom"&&(el.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),tl.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),nl.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return i.set(el.calc(l),tl.calc(l),nl.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new H().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Ef(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function kg(n,e){const t=1-n;return t*t*e}function Bg(n,e){return 2*(1-n)*n*e}function zg(n,e){return n*n*e}function So(n,e,t,i){return kg(n,e)+Bg(n,t)+zg(n,i)}function Vg(n,e){const t=1-n;return t*t*t*e}function Hg(n,e){const t=1-n;return 3*t*t*n*e}function Gg(n,e){return 3*(1-n)*n*n*e}function Wg(n,e){return n*n*n*e}function bo(n,e,t,i,r){return Vg(n,e)+Hg(n,t)+Gg(n,i)+Wg(n,r)}class nd extends pi{constructor(e=new xe,t=new xe,i=new xe,r=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new xe){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(bo(e,r.x,s.x,o.x,a.x),bo(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Xg extends pi{constructor(e=new H,t=new H,i=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new H){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(bo(e,r.x,s.x,o.x,a.x),bo(e,r.y,s.y,o.y,a.y),bo(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class id extends pi{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $g extends pi{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class rd extends pi{constructor(e=new xe,t=new xe,i=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new xe){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(So(e,r.x,s.x,o.x),So(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class sd extends pi{constructor(e=new H,t=new H,i=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new H){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(So(e,r.x,s.x,o.x),So(e,r.y,s.y,o.y),So(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class od extends pi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return i.set(Ef(a,l.x,c.x,u.x,f.x),Ef(a,l.y,c.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new xe().fromArray(r))}return this}}var lc=Object.freeze({__proto__:null,ArcCurve:Og,CatmullRomCurve3:hu,CubicBezierCurve:nd,CubicBezierCurve3:Xg,EllipseCurve:uu,LineCurve:id,LineCurve3:$g,QuadraticBezierCurve:rd,QuadraticBezierCurve3:sd,SplineCurve:od});class jg extends pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lc[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new lc[r.type]().fromJSON(r))}return this}}class Tf extends jg{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new id(this.currentPoint.clone(),new xe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new rd(this.currentPoint.clone(),new xe(e,t),new xe(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new nd(this.currentPoint.clone(),new xe(e,t),new xe(i,r),new xe(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new od(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const c=new uu(e,t,i,r,s,o,a,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class du extends Tf{constructor(e){super(e),this.uuid=Jn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new Tf().fromJSON(r))}return this}}function qg(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=ad(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=Qg(n,e,s,t)),n.length>80*t){a=1/0,l=1/0;let u=-1/0,f=-1/0;for(let h=t;h<r;h+=t){const d=n[h],_=n[h+1];d<a&&(a=d),_<l&&(l=_),d>u&&(u=d),_>f&&(f=_)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return Do(s,o,t,a,l,c,0),o}function ad(n,e,t,i,r){let s;if(r===u1(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=Cf(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=Cf(o/i|0,n[o],n[o+1],s);return s&&Is(s,s.next)&&(No(s),s=s.next),s}function Ar(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Is(t,t.next)||xt(t.prev,t,t.next)===0)){if(No(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Do(n,e,t,i,r,s,o){if(!n)return;!o&&s&&r1(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(s?Jg(n,i,r,s):Yg(n)){e.push(l.i,n.i,c.i),No(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Kg(Ar(n),e),Do(n,e,t,i,r,s,2)):o===2&&Zg(n,e,t,i,r,s):Do(Ar(n),e,t,i,r,s,1);break}}}function Yg(n){const e=n.prev,t=n,i=n.next;if(xt(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=Math.min(r,s,o),f=Math.min(a,l,c),h=Math.max(r,s,o),d=Math.max(a,l,c);let _=i.next;for(;_!==e;){if(_.x>=u&&_.x<=h&&_.y>=f&&_.y<=d&&fo(r,a,s,l,o,c,_.x,_.y)&&xt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Jg(n,e,t,i){const r=n.prev,s=n,o=n.next;if(xt(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,u=r.y,f=s.y,h=o.y,d=Math.min(a,l,c),_=Math.min(u,f,h),v=Math.max(a,l,c),g=Math.max(u,f,h),p=v0(d,_,e,t,i),w=v0(v,g,e,t,i);let S=n.prevZ,T=n.nextZ;for(;S&&S.z>=p&&T&&T.z<=w;){if(S.x>=d&&S.x<=v&&S.y>=_&&S.y<=g&&S!==r&&S!==o&&fo(a,u,l,f,c,h,S.x,S.y)&&xt(S.prev,S,S.next)>=0||(S=S.prevZ,T.x>=d&&T.x<=v&&T.y>=_&&T.y<=g&&T!==r&&T!==o&&fo(a,u,l,f,c,h,T.x,T.y)&&xt(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;S&&S.z>=p;){if(S.x>=d&&S.x<=v&&S.y>=_&&S.y<=g&&S!==r&&S!==o&&fo(a,u,l,f,c,h,S.x,S.y)&&xt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;T&&T.z<=w;){if(T.x>=d&&T.x<=v&&T.y>=_&&T.y<=g&&T!==r&&T!==o&&fo(a,u,l,f,c,h,T.x,T.y)&&xt(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function Kg(n,e){let t=n;do{const i=t.prev,r=t.next.next;!Is(i,r)&&ld(i,t,t.next,r)&&Uo(i,r)&&Uo(r,i)&&(e.push(i.i,t.i,r.i),No(t),No(t.next),t=n=r),t=t.next}while(t!==n);return Ar(t)}function Zg(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&a1(o,a)){let l=ud(o,a);o=Ar(o,o.next),l=Ar(l,l.next),Do(o,e,t,i,r,s,0),Do(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function Qg(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,c=ad(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(o1(c))}r.sort(e1);for(let s=0;s<r.length;s++)t=t1(r[s],t);return t}function e1(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function t1(n,e){const t=n1(n,e);if(!t)return e;const i=ud(t,n);return Ar(i,i.next),Ar(t,t.next)}function n1(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(Is(n,t))return t;do{if(Is(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&cd(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){const f=Math.abs(r-t.y)/(i-t.x);Uo(t,n)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&i1(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function i1(n,e){return xt(n.prev,n,e.prev)<0&&xt(e.next,n,n.next)<0}function r1(n,e,t,i){let r=n;do r.z===0&&(r.z=v0(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,s1(r)}function s1(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function v0(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function o1(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function cd(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function fo(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&cd(n,e,t,i,r,s,o,a)}function a1(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!c1(n,e)&&(Uo(n,e)&&Uo(e,n)&&l1(n,e)&&(xt(n.prev,n,e.prev)||xt(n,e.prev,e))||Is(n,e)&&xt(n.prev,n,n.next)>0&&xt(e.prev,e,e.next)>0)}function xt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Is(n,e){return n.x===e.x&&n.y===e.y}function ld(n,e,t,i){const r=ba(xt(n,e,t)),s=ba(xt(n,e,i)),o=ba(xt(t,i,n)),a=ba(xt(t,i,e));return!!(r!==s&&o!==a||r===0&&Sa(n,t,e)||s===0&&Sa(n,i,e)||o===0&&Sa(t,n,i)||a===0&&Sa(t,e,i))}function Sa(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function ba(n){return n>0?1:n<0?-1:0}function c1(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&ld(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Uo(n,e){return xt(n.prev,n,n.next)<0?xt(n,e,n.next)>=0&&xt(n,n.prev,e)>=0:xt(n,e,n.prev)<0||xt(n,n.next,e)<0}function l1(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function ud(n,e){const t=x0(n.i,n.x,n.y),i=x0(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Cf(n,e,t,i){const r=x0(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function No(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function x0(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function u1(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class f1{static triangulate(e,t,i=2){return qg(e,t,i)}}class gs{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return gs.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];wf(e),Af(i,e);let o=e.length;t.forEach(wf);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Af(i,t[l]);const a=f1.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function wf(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Af(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class yc extends et{constructor(e=new du([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new Pe(r,3)),this.setAttribute("uv",new Pe(s,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:h1;let S,T=!1,E,A,L,x;p&&(S=p.getSpacedPoints(u),T=!0,h=!1,E=p.computeFrenetFrames(u,!1),A=new H,L=new H,x=new H),h||(g=0,d=0,_=0,v=0);const y=a.extractPoints(c);let M=y.shape;const R=y.holes;if(!gs.isClockWise(M)){M=M.reverse();for(let ne=0,ie=R.length;ne<ie;ne++){const re=R[ne];gs.isClockWise(re)&&(R[ne]=re.reverse())}}function C(ne){const re=10000000000000001e-36;let oe=ne[0];for(let ve=1;ve<=ne.length;ve++){const de=ve%ne.length,ye=ne[de],We=ye.x-oe.x,$e=ye.y-oe.y,k=We*We+$e*$e,U=Math.max(Math.abs(ye.x),Math.abs(ye.y),Math.abs(oe.x),Math.abs(oe.y)),Y=re*U*U;if(k<=Y){ne.splice(de,1),ve--;continue}oe=ye}}C(M),R.forEach(C);const P=R.length,N=M;for(let ne=0;ne<P;ne++){const ie=R[ne];M=M.concat(ie)}function b(ne,ie,re){return ie||console.error("THREE.ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(ie,re)}const I=M.length;function D(ne,ie,re){let oe,ve,de;const ye=ne.x-ie.x,We=ne.y-ie.y,$e=re.x-ne.x,k=re.y-ne.y,U=ye*ye+We*We,Y=ye*k-We*$e;if(Math.abs(Y)>Number.EPSILON){const te=Math.sqrt(U),he=Math.sqrt($e*$e+k*k),se=ie.x-We/te,ke=ie.y+ye/te,Me=re.x-k/he,Ne=re.y+$e/he,Fe=((Me-se)*k-(Ne-ke)*$e)/(ye*k-We*$e);oe=se+ye*Fe-ne.x,ve=ke+We*Fe-ne.y;const pe=oe*oe+ve*ve;if(pe<=2)return new xe(oe,ve);de=Math.sqrt(pe/2)}else{let te=!1;ye>Number.EPSILON?$e>Number.EPSILON&&(te=!0):ye<-Number.EPSILON?$e<-Number.EPSILON&&(te=!0):Math.sign(We)===Math.sign(k)&&(te=!0),te?(oe=-We,ve=ye,de=Math.sqrt(U)):(oe=ye,ve=We,de=Math.sqrt(U/2))}return new xe(oe/de,ve/de)}const O=[];for(let ne=0,ie=N.length,re=ie-1,oe=ne+1;ne<ie;ne++,re++,oe++)re===ie&&(re=0),oe===ie&&(oe=0),O[ne]=D(N[ne],N[re],N[oe]);const V=[];let G,K=O.concat();for(let ne=0,ie=P;ne<ie;ne++){const re=R[ne];G=[];for(let oe=0,ve=re.length,de=ve-1,ye=oe+1;oe<ve;oe++,de++,ye++)de===ve&&(de=0),ye===ve&&(ye=0),G[oe]=D(re[oe],re[de],re[ye]);V.push(G),K=K.concat(G)}let ue;if(g===0)ue=gs.triangulateShape(N,R);else{const ne=[],ie=[];for(let re=0;re<g;re++){const oe=re/g,ve=d*Math.cos(oe*Math.PI/2),de=_*Math.sin(oe*Math.PI/2)+v;for(let ye=0,We=N.length;ye<We;ye++){const $e=b(N[ye],O[ye],de);ce($e.x,$e.y,-ve),oe===0&&ne.push($e)}for(let ye=0,We=P;ye<We;ye++){const $e=R[ye];G=V[ye];const k=[];for(let U=0,Y=$e.length;U<Y;U++){const te=b($e[U],G[U],de);ce(te.x,te.y,-ve),oe===0&&k.push(te)}oe===0&&ie.push(k)}}ue=gs.triangulateShape(ne,ie)}const Se=ue.length,j=_+v;for(let ne=0;ne<I;ne++){const ie=h?b(M[ne],K[ne],j):M[ne];T?(L.copy(E.normals[0]).multiplyScalar(ie.x),A.copy(E.binormals[0]).multiplyScalar(ie.y),x.copy(S[0]).add(L).add(A),ce(x.x,x.y,x.z)):ce(ie.x,ie.y,0)}for(let ne=1;ne<=u;ne++)for(let ie=0;ie<I;ie++){const re=h?b(M[ie],K[ie],j):M[ie];T?(L.copy(E.normals[ne]).multiplyScalar(re.x),A.copy(E.binormals[ne]).multiplyScalar(re.y),x.copy(S[ne]).add(L).add(A),ce(x.x,x.y,x.z)):ce(re.x,re.y,f/u*ne)}for(let ne=g-1;ne>=0;ne--){const ie=ne/g,re=d*Math.cos(ie*Math.PI/2),oe=_*Math.sin(ie*Math.PI/2)+v;for(let ve=0,de=N.length;ve<de;ve++){const ye=b(N[ve],O[ve],oe);ce(ye.x,ye.y,f+re)}for(let ve=0,de=R.length;ve<de;ve++){const ye=R[ve];G=V[ve];for(let We=0,$e=ye.length;We<$e;We++){const k=b(ye[We],G[We],oe);T?ce(k.x,k.y+S[u-1].y,S[u-1].x+re):ce(k.x,k.y,f+re)}}}W(),z();function W(){const ne=r.length/3;if(h){let ie=0,re=I*ie;for(let oe=0;oe<Se;oe++){const ve=ue[oe];fe(ve[2]+re,ve[1]+re,ve[0]+re)}ie=u+g*2,re=I*ie;for(let oe=0;oe<Se;oe++){const ve=ue[oe];fe(ve[0]+re,ve[1]+re,ve[2]+re)}}else{for(let ie=0;ie<Se;ie++){const re=ue[ie];fe(re[2],re[1],re[0])}for(let ie=0;ie<Se;ie++){const re=ue[ie];fe(re[0]+I*u,re[1]+I*u,re[2]+I*u)}}i.addGroup(ne,r.length/3-ne,0)}function z(){const ne=r.length/3;let ie=0;J(N,ie),ie+=N.length;for(let re=0,oe=R.length;re<oe;re++){const ve=R[re];J(ve,ie),ie+=ve.length}i.addGroup(ne,r.length/3-ne,1)}function J(ne,ie){let re=ne.length;for(;--re>=0;){const oe=re;let ve=re-1;ve<0&&(ve=ne.length-1);for(let de=0,ye=u+g*2;de<ye;de++){const We=I*de,$e=I*(de+1),k=ie+oe+We,U=ie+ve+We,Y=ie+ve+$e,te=ie+oe+$e;ae(k,U,Y,te)}}}function ce(ne,ie,re){l.push(ne),l.push(ie),l.push(re)}function fe(ne,ie,re){Ee(ne),Ee(ie),Ee(re);const oe=r.length/3,ve=w.generateTopUV(i,r,oe-3,oe-2,oe-1);B(ve[0]),B(ve[1]),B(ve[2])}function ae(ne,ie,re,oe){Ee(ne),Ee(ie),Ee(oe),Ee(ie),Ee(re),Ee(oe);const ve=r.length/3,de=w.generateSideWallUV(i,r,ve-6,ve-3,ve-2,ve-1);B(de[0]),B(de[1]),B(de[3]),B(de[1]),B(de[2]),B(de[3])}function Ee(ne){r.push(l[ne*3+0]),r.push(l[ne*3+1]),r.push(l[ne*3+2])}function B(ne){s.push(ne.x),s.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return d1(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new lc[r.type]().fromJSON(r)),new yc(i,e.options)}}const h1={generateTopUV:function(n,e,t,i,r){const s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[r*3],u=e[r*3+1];return[new xe(s,o),new xe(a,l),new xe(c,u)]},generateSideWallUV:function(n,e,t,i,r,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],f=e[i*3+2],h=e[r*3],d=e[r*3+1],_=e[r*3+2],v=e[s*3],g=e[s*3+1],p=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new xe(o,1-l),new xe(c,1-f),new xe(h,1-_),new xe(v,1-p)]:[new xe(a,1-l),new xe(u,1-f),new xe(d,1-_),new xe(g,1-p)]}};function d1(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Go extends xc{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Go(e.radius,e.detail)}}class ks extends xc{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ks(e.radius,e.detail)}}class di extends et{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,f=e/a,h=t/l,d=[],_=[],v=[],g=[];for(let p=0;p<u;p++){const w=p*h-o;for(let S=0;S<c;S++){const T=S*f-s;_.push(T,-w,0),v.push(0,0,1),g.push(S/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<a;w++){const S=w+c*p,T=w+c*(p+1),E=w+1+c*(p+1),A=w+1+c*p;d.push(S,T,A),d.push(T,E,A)}this.setIndex(d),this.setAttribute("position",new Pe(_,3)),this.setAttribute("normal",new Pe(v,3)),this.setAttribute("uv",new Pe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new di(e.width,e.height,e.widthSegments,e.heightSegments)}}class pu extends et{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],c=[],u=[];let f=e;const h=(t-e)/r,d=new H,_=new xe;for(let v=0;v<=r;v++){for(let g=0;g<=i;g++){const p=s+g/i*o;d.x=f*Math.cos(p),d.y=f*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),_.x=(d.x/t+1)/2,_.y=(d.y/t+1)/2,u.push(_.x,_.y)}f+=h}for(let v=0;v<r;v++){const g=v*(i+1);for(let p=0;p<i;p++){const w=p+g,S=w,T=w+i+1,E=w+i+2,A=w+1;a.push(S,T,A),a.push(T,E,A)}}this.setIndex(a),this.setAttribute("position",new Pe(l,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pu(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Nr extends et{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],f=new H,h=new H,d=[],_=[],v=[],g=[];for(let p=0;p<=i;p++){const w=[],S=p/i;let T=0;p===0&&o===0?T=.5/t:p===i&&l===Math.PI&&(T=-.5/t);for(let E=0;E<=t;E++){const A=E/t;f.x=-e*Math.cos(r+A*s)*Math.sin(o+S*a),f.y=e*Math.cos(o+S*a),f.z=e*Math.sin(r+A*s)*Math.sin(o+S*a),_.push(f.x,f.y,f.z),h.copy(f).normalize(),v.push(h.x,h.y,h.z),g.push(A+T,1-S),w.push(c++)}u.push(w)}for(let p=0;p<i;p++)for(let w=0;w<t;w++){const S=u[p][w+1],T=u[p][w],E=u[p+1][w],A=u[p+1][w+1];(p!==0||o>0)&&d.push(S,T,A),(p!==i-1||l<Math.PI)&&d.push(T,E,A)}this.setIndex(d),this.setAttribute("position",new Pe(_,3)),this.setAttribute("normal",new Pe(v,3)),this.setAttribute("uv",new Pe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Rr extends et{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const o=[],a=[],l=[],c=[],u=new H,f=new H,h=new H;for(let d=0;d<=i;d++)for(let _=0;_<=r;_++){const v=_/r*s,g=d/i*Math.PI*2;f.x=(e+t*Math.cos(g))*Math.cos(v),f.y=(e+t*Math.cos(g))*Math.sin(v),f.z=t*Math.sin(g),a.push(f.x,f.y,f.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),h.subVectors(f,u).normalize(),l.push(h.x,h.y,h.z),c.push(_/r),c.push(d/i)}for(let d=1;d<=i;d++)for(let _=1;_<=r;_++){const v=(r+1)*d+_-1,g=(r+1)*(d-1)+_-1,p=(r+1)*(d-1)+_,w=(r+1)*d+_;o.push(v,g,w),o.push(g,p,w)}this.setIndex(o),this.setAttribute("position",new Pe(a,3)),this.setAttribute("normal",new Pe(l,3)),this.setAttribute("uv",new Pe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Mc extends et{constructor(e=new sd(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new H,l=new H,c=new xe;let u=new H;const f=[],h=[],d=[],_=[];v(),this.setIndex(_),this.setAttribute("position",new Pe(f,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(d,2));function v(){for(let S=0;S<t;S++)g(S);g(s===!1?t:0),w(),p()}function g(S){u=e.getPointAt(S/t,u);const T=o.normals[S],E=o.binormals[S];for(let A=0;A<=r;A++){const L=A/r*Math.PI*2,x=Math.sin(L),y=-Math.cos(L);l.x=y*T.x+x*E.x,l.y=y*T.y+x*E.y,l.z=y*T.z+x*E.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,f.push(a.x,a.y,a.z)}}function p(){for(let S=1;S<=t;S++)for(let T=1;T<=r;T++){const E=(r+1)*(S-1)+(T-1),A=(r+1)*S+(T-1),L=(r+1)*S+T,x=(r+1)*(S-1)+T;_.push(E,A,x),_.push(A,L,x)}}function w(){for(let S=0;S<=t;S++)for(let T=0;T<=r;T++)c.x=S/t,c.y=T/r,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Mc(new lc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Bs extends tr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nu,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Wo extends tr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nu,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nt,this.combine=q0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class p1 extends tr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Im,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class m1 extends tr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class fd extends Et{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class hd extends fd{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const il=new je,Rf=new H,Pf=new H;class g1{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=fi,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new au,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Rf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Rf),Pf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Pf),t.updateMatrixWorld(),il.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(il,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(il)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class dd extends jh{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class _1 extends g1{constructor(){super(new dd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class pd extends fd{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new _1}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class v1 extends et{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class x1 extends xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function If(n,e,t,i){const r=y1(i);switch(t){case Oh:return n*e;case Z0:return n*e/r.components*r.byteLength;case Q0:return n*e/r.components*r.byteLength;case Bh:return n*e*2/r.components*r.byteLength;case eu:return n*e*2/r.components*r.byteLength;case kh:return n*e*3/r.components*r.byteLength;case Nn:return n*e*4/r.components*r.byteLength;case tu:return n*e*4/r.components*r.byteLength;case ka:case Ba:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case za:case Va:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wl:case $l:return Math.max(n,16)*Math.max(e,8)/4;case Gl:case Xl:return Math.max(n,8)*Math.max(e,8)/2;case jl:case ql:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Yl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Kl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case e0:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case t0:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case n0:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case i0:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case r0:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case s0:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case o0:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case a0:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case c0:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case l0:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case u0:case f0:case h0:return Math.ceil(n/4)*Math.ceil(e/4)*16;case d0:case p0:return Math.ceil(n/4)*Math.ceil(e/4)*8;case m0:case g0:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function y1(n){switch(n){case fi:case Dh:return{byteLength:1,components:1};case Eo:case Uh:case zo:return{byteLength:2,components:1};case J0:case K0:return{byteLength:2,components:4};case Cr:case Y0:case qn:return{byteLength:4,components:1};case Nh:case Fh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$0}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$0);function md(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function M1(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,f=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const u=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,u);else{f.sort((d,_)=>d.start-_.start);let h=0;for(let d=1;d<f.length;d++){const _=f[h],v=f[d];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++h,f[h]=v)}f.length=h+1;for(let d=0,_=f.length;d<_;d++){const v=f[d];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var S1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,b1=`#ifdef USE_ALPHAHASH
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
#endif`,E1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,T1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,w1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,A1=`#ifdef USE_AOMAP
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
#endif`,R1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,P1=`#ifdef USE_BATCHING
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
#endif`,I1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,L1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,D1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,U1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,N1=`#ifdef USE_IRIDESCENCE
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
#endif`,F1=`#ifdef USE_BUMPMAP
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
#endif`,O1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,k1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,B1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,z1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,V1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,H1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,G1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,W1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,X1=`#define PI 3.141592653589793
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
} // validated`,$1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,j1=`vec3 transformedNormal = objectNormal;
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
#endif`,q1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,J1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,K1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Z1="gl_FragColor = linearToOutputTexel( gl_FragColor );",Q1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,e_=`#ifdef USE_ENVMAP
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
#endif`,t_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,n_=`#ifdef USE_ENVMAP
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
#endif`,i_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,r_=`#ifdef USE_ENVMAP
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
#endif`,s_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,o_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,a_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,c_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l_=`#ifdef USE_GRADIENTMAP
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
}`,u_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,f_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,h_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,d_=`uniform bool receiveShadow;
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
#endif`,p_=`#ifdef USE_ENVMAP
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
#endif`,m_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,g_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,__=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,x_=`PhysicalMaterial material;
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
#endif`,y_=`struct PhysicalMaterial {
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
}`,M_=`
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
#endif`,S_=`#if defined( RE_IndirectDiffuse )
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
#endif`,b_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,E_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,T_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,A_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,R_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,P_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,I_=`#if defined( USE_POINTS_UV )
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
#endif`,L_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,D_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,U_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,N_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,F_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O_=`#ifdef USE_MORPHTARGETS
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
#endif`,k_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,z_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,V_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,W_=`#ifdef USE_NORMALMAP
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
#endif`,X_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,j_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,q_=`#ifdef USE_IRIDESCENCEMAP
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
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,K_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Z_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Q_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ev=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,iv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ov=`float getShadowMask() {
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
}`,av=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cv=`#ifdef USE_SKINNING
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
#endif`,lv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uv=`#ifdef USE_SKINNING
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
#endif`,fv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mv=`#ifdef USE_TRANSMISSION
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
#endif`,gv=`#ifdef USE_TRANSMISSION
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
#endif`,_v=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Mv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sv=`uniform sampler2D t2D;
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
}`,bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ev=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wv=`#include <common>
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
}`,Av=`#if DEPTH_PACKING == 3200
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
}`,Rv=`#define DISTANCE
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
}`,Pv=`#define DISTANCE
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
}`,Iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dv=`uniform float scale;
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
}`,Uv=`uniform vec3 diffuse;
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
}`,Nv=`#include <common>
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
}`,Fv=`uniform vec3 diffuse;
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
}`,Ov=`#define LAMBERT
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
}`,kv=`#define LAMBERT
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
}`,Bv=`#define MATCAP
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
}`,zv=`#define MATCAP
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
}`,Vv=`#define NORMAL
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
}`,Hv=`#define NORMAL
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
}`,Gv=`#define PHONG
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
}`,Wv=`#define PHONG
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
}`,Xv=`#define STANDARD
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
}`,$v=`#define STANDARD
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
}`,jv=`#define TOON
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
}`,qv=`#define TOON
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
}`,Yv=`uniform float size;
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
}`,Jv=`uniform vec3 diffuse;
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
}`,Kv=`#include <common>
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
}`,Zv=`uniform vec3 color;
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
}`,Qv=`uniform float rotation;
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
}`,ex=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:S1,alphahash_pars_fragment:b1,alphamap_fragment:E1,alphamap_pars_fragment:T1,alphatest_fragment:C1,alphatest_pars_fragment:w1,aomap_fragment:A1,aomap_pars_fragment:R1,batching_pars_vertex:P1,batching_vertex:I1,begin_vertex:L1,beginnormal_vertex:D1,bsdfs:U1,iridescence_fragment:N1,bumpmap_pars_fragment:F1,clipping_planes_fragment:O1,clipping_planes_pars_fragment:k1,clipping_planes_pars_vertex:B1,clipping_planes_vertex:z1,color_fragment:V1,color_pars_fragment:H1,color_pars_vertex:G1,color_vertex:W1,common:X1,cube_uv_reflection_fragment:$1,defaultnormal_vertex:j1,displacementmap_pars_vertex:q1,displacementmap_vertex:Y1,emissivemap_fragment:J1,emissivemap_pars_fragment:K1,colorspace_fragment:Z1,colorspace_pars_fragment:Q1,envmap_fragment:e_,envmap_common_pars_fragment:t_,envmap_pars_fragment:n_,envmap_pars_vertex:i_,envmap_physical_pars_fragment:p_,envmap_vertex:r_,fog_vertex:s_,fog_pars_vertex:o_,fog_fragment:a_,fog_pars_fragment:c_,gradientmap_pars_fragment:l_,lightmap_pars_fragment:u_,lights_lambert_fragment:f_,lights_lambert_pars_fragment:h_,lights_pars_begin:d_,lights_toon_fragment:m_,lights_toon_pars_fragment:g_,lights_phong_fragment:__,lights_phong_pars_fragment:v_,lights_physical_fragment:x_,lights_physical_pars_fragment:y_,lights_fragment_begin:M_,lights_fragment_maps:S_,lights_fragment_end:b_,logdepthbuf_fragment:E_,logdepthbuf_pars_fragment:T_,logdepthbuf_pars_vertex:C_,logdepthbuf_vertex:w_,map_fragment:A_,map_pars_fragment:R_,map_particle_fragment:P_,map_particle_pars_fragment:I_,metalnessmap_fragment:L_,metalnessmap_pars_fragment:D_,morphinstance_vertex:U_,morphcolor_vertex:N_,morphnormal_vertex:F_,morphtarget_pars_vertex:O_,morphtarget_vertex:k_,normal_fragment_begin:B_,normal_fragment_maps:z_,normal_pars_fragment:V_,normal_pars_vertex:H_,normal_vertex:G_,normalmap_pars_fragment:W_,clearcoat_normal_fragment_begin:X_,clearcoat_normal_fragment_maps:$_,clearcoat_pars_fragment:j_,iridescence_pars_fragment:q_,opaque_fragment:Y_,packing:J_,premultiplied_alpha_fragment:K_,project_vertex:Z_,dithering_fragment:Q_,dithering_pars_fragment:ev,roughnessmap_fragment:tv,roughnessmap_pars_fragment:nv,shadowmap_pars_fragment:iv,shadowmap_pars_vertex:rv,shadowmap_vertex:sv,shadowmask_pars_fragment:ov,skinbase_vertex:av,skinning_pars_vertex:cv,skinning_vertex:lv,skinnormal_vertex:uv,specularmap_fragment:fv,specularmap_pars_fragment:hv,tonemapping_fragment:dv,tonemapping_pars_fragment:pv,transmission_fragment:mv,transmission_pars_fragment:gv,uv_pars_fragment:_v,uv_pars_vertex:vv,uv_vertex:xv,worldpos_vertex:yv,background_vert:Mv,background_frag:Sv,backgroundCube_vert:bv,backgroundCube_frag:Ev,cube_vert:Tv,cube_frag:Cv,depth_vert:wv,depth_frag:Av,distanceRGBA_vert:Rv,distanceRGBA_frag:Pv,equirect_vert:Iv,equirect_frag:Lv,linedashed_vert:Dv,linedashed_frag:Uv,meshbasic_vert:Nv,meshbasic_frag:Fv,meshlambert_vert:Ov,meshlambert_frag:kv,meshmatcap_vert:Bv,meshmatcap_frag:zv,meshnormal_vert:Vv,meshnormal_frag:Hv,meshphong_vert:Gv,meshphong_frag:Wv,meshphysical_vert:Xv,meshphysical_frag:$v,meshtoon_vert:jv,meshtoon_frag:qv,points_vert:Yv,points_frag:Jv,shadow_vert:Kv,shadow_frag:Zv,sprite_vert:Qv,sprite_frag:ex},Te={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},ai={basic:{uniforms:qt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:qt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new De(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:qt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:qt([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:qt([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new De(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:qt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:qt([Te.points,Te.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:qt([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:qt([Te.common,Te.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:qt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:qt([Te.sprite,Te.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:qt([Te.common,Te.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:qt([Te.lights,Te.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};ai.physical={uniforms:qt([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const Ea={r:0,b:0,g:0},ur=new Nt,tx=new je;function nx(n,e,t,i,r,s,o){const a=new De(0);let l=s===!0?0:1,c,u,f=null,h=0,d=null;function _(S){let T=S.isScene===!0?S.background:null;return T&&T.isTexture&&(T=(S.backgroundBlurriness>0?t:e).get(T)),T}function v(S){let T=!1;const E=_(S);E===null?p(a,l):E&&E.isColor&&(p(E,1),T=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||T)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(S,T){const E=_(T);E&&(E.isCubeTexture||E.mapping===_c)?(u===void 0&&(u=new yt(new Ur(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:Ps(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,L,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),ur.copy(T.backgroundRotation),ur.x*=-1,ur.y*=-1,ur.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(ur.y*=-1,ur.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(tx.makeRotationFromEuler(ur)),u.material.toneMapped=it.getTransfer(E.colorSpace)!==lt,(f!==E||h!==E.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,f=E,h=E.version,d=n.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new yt(new di(2,2),new un({name:"BackgroundMaterial",uniforms:Ps(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=it.getTransfer(E.colorSpace)!==lt,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(f!==E||h!==E.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=E,h=E.version,d=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,T){S.getRGB(Ea,$h(n)),i.buffers.color.setClear(Ea.r,Ea.g,Ea.b,T,o)}function w(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,T=1){a.set(S),l=T,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(a,l)},render:v,addToRenderList:g,dispose:w}}function ix(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,o=!1;function a(M,R,m,C,P){let N=!1;const b=f(C,m,R);s!==b&&(s=b,c(s.object)),N=d(M,C,m,P),N&&_(M,C,m,P),P!==null&&e.update(P,n.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,T(M,R,m,C),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function f(M,R,m){const C=m.wireframe===!0;let P=i[M.id];P===void 0&&(P={},i[M.id]=P);let N=P[R.id];N===void 0&&(N={},P[R.id]=N);let b=N[C];return b===void 0&&(b=h(l()),N[C]=b),b}function h(M){const R=[],m=[],C=[];for(let P=0;P<t;P++)R[P]=0,m[P]=0,C[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:m,attributeDivisors:C,object:M,attributes:{},index:null}}function d(M,R,m,C){const P=s.attributes,N=R.attributes;let b=0;const I=m.getAttributes();for(const D in I)if(I[D].location>=0){const V=P[D];let G=N[D];if(G===void 0&&(D==="instanceMatrix"&&M.instanceMatrix&&(G=M.instanceMatrix),D==="instanceColor"&&M.instanceColor&&(G=M.instanceColor)),V===void 0||V.attribute!==G||G&&V.data!==G.data)return!0;b++}return s.attributesNum!==b||s.index!==C}function _(M,R,m,C){const P={},N=R.attributes;let b=0;const I=m.getAttributes();for(const D in I)if(I[D].location>=0){let V=N[D];V===void 0&&(D==="instanceMatrix"&&M.instanceMatrix&&(V=M.instanceMatrix),D==="instanceColor"&&M.instanceColor&&(V=M.instanceColor));const G={};G.attribute=V,V&&V.data&&(G.data=V.data),P[D]=G,b++}s.attributes=P,s.attributesNum=b,s.index=C}function v(){const M=s.newAttributes;for(let R=0,m=M.length;R<m;R++)M[R]=0}function g(M){p(M,0)}function p(M,R){const m=s.newAttributes,C=s.enabledAttributes,P=s.attributeDivisors;m[M]=1,C[M]===0&&(n.enableVertexAttribArray(M),C[M]=1),P[M]!==R&&(n.vertexAttribDivisor(M,R),P[M]=R)}function w(){const M=s.newAttributes,R=s.enabledAttributes;for(let m=0,C=R.length;m<C;m++)R[m]!==M[m]&&(n.disableVertexAttribArray(m),R[m]=0)}function S(M,R,m,C,P,N,b){b===!0?n.vertexAttribIPointer(M,R,m,P,N):n.vertexAttribPointer(M,R,m,C,P,N)}function T(M,R,m,C){v();const P=C.attributes,N=m.getAttributes(),b=R.defaultAttributeValues;for(const I in N){const D=N[I];if(D.location>=0){let O=P[I];if(O===void 0&&(I==="instanceMatrix"&&M.instanceMatrix&&(O=M.instanceMatrix),I==="instanceColor"&&M.instanceColor&&(O=M.instanceColor)),O!==void 0){const V=O.normalized,G=O.itemSize,K=e.get(O);if(K===void 0)continue;const ue=K.buffer,Se=K.type,j=K.bytesPerElement,W=Se===n.INT||Se===n.UNSIGNED_INT||O.gpuType===Y0;if(O.isInterleavedBufferAttribute){const z=O.data,J=z.stride,ce=O.offset;if(z.isInstancedInterleavedBuffer){for(let fe=0;fe<D.locationSize;fe++)p(D.location+fe,z.meshPerAttribute);M.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let fe=0;fe<D.locationSize;fe++)g(D.location+fe);n.bindBuffer(n.ARRAY_BUFFER,ue);for(let fe=0;fe<D.locationSize;fe++)S(D.location+fe,G/D.locationSize,Se,V,J*j,(ce+G/D.locationSize*fe)*j,W)}else{if(O.isInstancedBufferAttribute){for(let z=0;z<D.locationSize;z++)p(D.location+z,O.meshPerAttribute);M.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let z=0;z<D.locationSize;z++)g(D.location+z);n.bindBuffer(n.ARRAY_BUFFER,ue);for(let z=0;z<D.locationSize;z++)S(D.location+z,G/D.locationSize,Se,V,G*j,G/D.locationSize*z*j,W)}}else if(b!==void 0){const V=b[I];if(V!==void 0)switch(V.length){case 2:n.vertexAttrib2fv(D.location,V);break;case 3:n.vertexAttrib3fv(D.location,V);break;case 4:n.vertexAttrib4fv(D.location,V);break;default:n.vertexAttrib1fv(D.location,V)}}}}w()}function E(){x();for(const M in i){const R=i[M];for(const m in R){const C=R[m];for(const P in C)u(C[P].object),delete C[P];delete R[m]}delete i[M]}}function A(M){if(i[M.id]===void 0)return;const R=i[M.id];for(const m in R){const C=R[m];for(const P in C)u(C[P].object),delete C[P];delete R[m]}delete i[M.id]}function L(M){for(const R in i){const m=i[R];if(m[M.id]===void 0)continue;const C=m[M.id];for(const P in C)u(C[P].object),delete C[P];delete m[M.id]}}function x(){y(),o=!0,s!==r&&(s=r,c(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:x,resetDefaultState:y,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfProgram:L,initAttributes:v,enableAttribute:g,disableUnusedAttributes:w}}function rx(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),t.update(u,i,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let d=0;for(let _=0;_<f;_++)d+=u[_];t.update(d,i,1)}function l(c,u,f,h){if(f===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let _=0;_<c.length;_++)o(c[_],u[_],h[_]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,u,0,h,0,f);let _=0;for(let v=0;v<f;v++)_+=u[v]*h[v];t.update(_,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function sx(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const L=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(L){return!(L!==Nn&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){const x=L===zo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==fi&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==qn&&!x)}function l(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=_>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:T,vertexTextures:E,maxSamples:A}}function ox(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new gr,a=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const d=f.length!==0||h||i!==0||r;return r=h,i=f.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){const _=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,p=n.get(f);if(!r||_===null||_.length===0||s&&!g)s?u(null):c();else{const w=s?0:i,S=w*4;let T=p.clippingState||null;l.value=T,T=u(_,h,S,d);for(let E=0;E!==S;++E)T[E]=t[E];p.clippingState=T,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,d,_){const v=f!==null?f.length:0;let g=null;if(v!==0){if(g=l.value,_!==!0||g===null){const p=d+v*4,w=h.matrixWorldInverse;a.getNormalMatrix(w),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,T=d;S!==v;++S,T+=4)o.copy(f[S]).applyMatrix4(w,a),o.normal.toArray(g,T),g[T+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function ax(n){let e=new WeakMap;function t(o,a){return a===Bl?o.mapping=ws:a===zl&&(o.mapping=As),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Bl||a===zl)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new wg(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const _s=4,Lf=[.125,.215,.35,.446,.526,.582],xr=20,rl=new dd,Df=new De;let sl=null,ol=0,al=0,cl=!1;const _r=(1+Math.sqrt(5))/2,rs=1/_r,Uf=[new H(-_r,rs,0),new H(_r,rs,0),new H(-rs,0,_r),new H(rs,0,_r),new H(0,_r,-rs),new H(0,_r,rs),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],cx=new H;class Nf{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=cx}=s;sl=this._renderer.getRenderTarget(),ol=this._renderer.getActiveCubeFace(),al=this._renderer.getActiveMipmapLevel(),cl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Of(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(sl,ol,al),this._renderer.xr.enabled=cl,e.scissorTest=!1,Ta(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ws||e.mapping===As?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),sl=this._renderer.getRenderTarget(),ol=this._renderer.getActiveCubeFace(),al=this._renderer.getActiveMipmapLevel(),cl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:jn,minFilter:jn,generateMipmaps:!1,type:zo,format:Nn,colorSpace:Rs,depthBuffer:!1},r=Ff(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ff(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lx(s)),this._blurMaterial=ux(s,e,t)}return r}_compileMaterial(e){const t=new yt(this._lodPlanes[0],e);this._renderer.compile(t,rl)}_sceneToCubeUV(e,t,i,r,s){const l=new xn(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,d=f.toneMapping;f.getClearColor(Df),f.toneMapping=qi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));const v=new nr({name:"PMREM.Background",side:Zt,depthWrite:!1,depthTest:!1}),g=new yt(new Ur,v);let p=!1;const w=e.background;w?w.isColor&&(v.color.copy(w),e.background=null,p=!0):(v.color.copy(Df),p=!0);for(let S=0;S<6;S++){const T=S%3;T===0?(l.up.set(0,c[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[S],s.y,s.z)):T===1?(l.up.set(0,0,c[S]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[S],s.z)):(l.up.set(0,c[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[S]));const E=this._cubeSize;Ta(r,T*E,S>2?E:0,E,E),f.setRenderTarget(r),p&&f.render(g,l),f.render(e,l)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=d,f.autoClear=h,e.background=w}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===ws||e.mapping===As;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=kf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Of());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new yt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;Ta(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,rl)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Uf[(r-s-1)%Uf.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new yt(this._lodPlanes[r],c),h=c.uniforms,d=this._sizeLods[i]-1,_=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*xr-1),v=s/_,g=isFinite(s)?1+Math.floor(u*v):xr;g>xr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${xr}`);const p=[];let w=0;for(let L=0;L<xr;++L){const x=L/v,y=Math.exp(-x*x/2);p.push(y),L===0?w+=y:L<g&&(w+=2*y)}for(let L=0;L<p.length;L++)p[L]=p[L]/w;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:S}=this;h.dTheta.value=_,h.mipInt.value=S-i;const T=this._sizeLods[r],E=3*T*(r>S-_s?r-S+_s:0),A=4*(this._cubeSize-T);Ta(t,E,A,3*T,2*T),l.setRenderTarget(t),l.render(f,rl)}}function lx(n){const e=[],t=[],i=[];let r=n;const s=n-_s+1+Lf.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let l=1/a;o>n-_s?l=Lf[o-n+_s-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,_=6,v=3,g=2,p=1,w=new Float32Array(v*_*d),S=new Float32Array(g*_*d),T=new Float32Array(p*_*d);for(let A=0;A<d;A++){const L=A%3*2/3-1,x=A>2?0:-1,y=[L,x,0,L+2/3,x,0,L+2/3,x+1,0,L,x,0,L+2/3,x+1,0,L,x+1,0];w.set(y,v*_*A),S.set(h,g*_*A);const M=[A,A,A,A,A,A];T.set(M,p*_*A)}const E=new et;E.setAttribute("position",new Qt(w,v)),E.setAttribute("uv",new Qt(S,g)),E.setAttribute("faceIndex",new Qt(T,p)),e.push(E),r>_s&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Ff(n,e,t){const i=new wr(n,e,t);return i.texture.mapping=_c,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ta(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function ux(n,e,t){const i=new Float32Array(xr),r=new H(0,1,0);return new un({name:"SphericalGaussianBlur",defines:{n:xr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:mu(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Of(){return new un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mu(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function kf(){return new un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function mu(){return`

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
	`}function fx(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Bl||l===zl,u=l===ws||l===As;if(c||u){let f=e.get(a);const h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new Nf(n)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const d=a.image;return c&&d&&d.height>0||u&&d&&r(d)?(t===null&&(t=new Nf(n)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function hx(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Ro("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function dx(n,e,t,i){const r={},s=new WeakMap;function o(f){const h=f.target;h.index!==null&&e.remove(h.index);for(const _ in h.attributes)e.remove(h.attributes[_]);h.removeEventListener("dispose",o),delete r[h.id];const d=s.get(h);d&&(e.remove(d),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(f,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,t.memory.geometries++),h}function l(f){const h=f.attributes;for(const d in h)e.update(h[d],n.ARRAY_BUFFER)}function c(f){const h=[],d=f.index,_=f.attributes.position;let v=0;if(d!==null){const w=d.array;v=d.version;for(let S=0,T=w.length;S<T;S+=3){const E=w[S+0],A=w[S+1],L=w[S+2];h.push(E,A,A,L,L,E)}}else if(_!==void 0){const w=_.array;v=_.version;for(let S=0,T=w.length/3-1;S<T;S+=3){const E=S+0,A=S+1,L=S+2;h.push(E,A,A,L,L,E)}}else return;const g=new(Vh(h)?Xh:Fs)(h,1);g.version=v;const p=s.get(f);p&&e.remove(p),s.set(f,g)}function u(f){const h=s.get(f);if(h){const d=f.index;d!==null&&h.version<d.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function px(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,d){n.drawElements(i,d,s,h*o),t.update(d,i,1)}function c(h,d,_){_!==0&&(n.drawElementsInstanced(i,d,s,h*o,_),t.update(d,i,_))}function u(h,d,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,h,0,_);let g=0;for(let p=0;p<_;p++)g+=d[p];t.update(g,i,1)}function f(h,d,_,v){if(_===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<h.length;p++)c(h[p]/o,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,s,h,0,v,0,_);let p=0;for(let w=0;w<_;w++)p+=d[w]*v[w];t.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function mx(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function gx(n,e,t){const i=new WeakMap,r=new mt;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let h=i.get(a);if(h===void 0||h.count!==f){let M=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",M)};var d=M;h!==void 0&&h.texture.dispose();const _=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],w=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let T=0;_===!0&&(T=1),v===!0&&(T=2),g===!0&&(T=3);let E=a.attributes.position.count*T,A=1;E>e.maxTextureSize&&(A=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const L=new Float32Array(E*A*4*f),x=new Hh(L,E,A,f);x.type=qn,x.needsUpdate=!0;const y=T*4;for(let R=0;R<f;R++){const m=p[R],C=w[R],P=S[R],N=E*A*4*R;for(let b=0;b<m.count;b++){const I=b*y;_===!0&&(r.fromBufferAttribute(m,b),L[N+I+0]=r.x,L[N+I+1]=r.y,L[N+I+2]=r.z,L[N+I+3]=0),v===!0&&(r.fromBufferAttribute(C,b),L[N+I+4]=r.x,L[N+I+5]=r.y,L[N+I+6]=r.z,L[N+I+7]=0),g===!0&&(r.fromBufferAttribute(P,b),L[N+I+8]=r.x,L[N+I+9]=r.y,L[N+I+10]=r.z,L[N+I+11]=P.itemSize===4?r.w:1)}}h={count:f,texture:x,size:new xe(E,A)},i.set(a,h),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let _=0;for(let g=0;g<c.length;g++)_+=c[g];const v=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function _x(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;r.get(h)!==c&&(h.update(),r.set(h,c))}return f}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}const gd=new Ht,Bf=new ed(1,1),_d=new Hh,vd=new ug,xd=new qh,zf=[],Vf=[],Hf=new Float32Array(16),Gf=new Float32Array(9),Wf=new Float32Array(4);function zs(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=zf[r];if(s===void 0&&(s=new Float32Array(r),zf[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Pt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function It(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Sc(n,e){let t=Vf[e];t===void 0&&(t=new Int32Array(e),Vf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function vx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function xx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;n.uniform2fv(this.addr,e),It(t,e)}}function yx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;n.uniform3fv(this.addr,e),It(t,e)}}function Mx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;n.uniform4fv(this.addr,e),It(t,e)}}function Sx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Pt(t,i))return;Wf.set(i),n.uniformMatrix2fv(this.addr,!1,Wf),It(t,i)}}function bx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Pt(t,i))return;Gf.set(i),n.uniformMatrix3fv(this.addr,!1,Gf),It(t,i)}}function Ex(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Pt(t,i))return;Hf.set(i),n.uniformMatrix4fv(this.addr,!1,Hf),It(t,i)}}function Tx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Cx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;n.uniform2iv(this.addr,e),It(t,e)}}function wx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;n.uniform3iv(this.addr,e),It(t,e)}}function Ax(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;n.uniform4iv(this.addr,e),It(t,e)}}function Rx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Px(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;n.uniform2uiv(this.addr,e),It(t,e)}}function Ix(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;n.uniform3uiv(this.addr,e),It(t,e)}}function Lx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;n.uniform4uiv(this.addr,e),It(t,e)}}function Dx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Bf.compareFunction=zh,s=Bf):s=gd,t.setTexture2D(e||s,r)}function Ux(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||vd,r)}function Nx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||xd,r)}function Fx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||_d,r)}function Ox(n){switch(n){case 5126:return vx;case 35664:return xx;case 35665:return yx;case 35666:return Mx;case 35674:return Sx;case 35675:return bx;case 35676:return Ex;case 5124:case 35670:return Tx;case 35667:case 35671:return Cx;case 35668:case 35672:return wx;case 35669:case 35673:return Ax;case 5125:return Rx;case 36294:return Px;case 36295:return Ix;case 36296:return Lx;case 35678:case 36198:case 36298:case 36306:case 35682:return Dx;case 35679:case 36299:case 36307:return Ux;case 35680:case 36300:case 36308:case 36293:return Nx;case 36289:case 36303:case 36311:case 36292:return Fx}}function kx(n,e){n.uniform1fv(this.addr,e)}function Bx(n,e){const t=zs(e,this.size,2);n.uniform2fv(this.addr,t)}function zx(n,e){const t=zs(e,this.size,3);n.uniform3fv(this.addr,t)}function Vx(n,e){const t=zs(e,this.size,4);n.uniform4fv(this.addr,t)}function Hx(n,e){const t=zs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Gx(n,e){const t=zs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Wx(n,e){const t=zs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Xx(n,e){n.uniform1iv(this.addr,e)}function $x(n,e){n.uniform2iv(this.addr,e)}function jx(n,e){n.uniform3iv(this.addr,e)}function qx(n,e){n.uniform4iv(this.addr,e)}function Yx(n,e){n.uniform1uiv(this.addr,e)}function Jx(n,e){n.uniform2uiv(this.addr,e)}function Kx(n,e){n.uniform3uiv(this.addr,e)}function Zx(n,e){n.uniform4uiv(this.addr,e)}function Qx(n,e,t){const i=this.cache,r=e.length,s=Sc(t,r);Pt(i,s)||(n.uniform1iv(this.addr,s),It(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||gd,s[o])}function ey(n,e,t){const i=this.cache,r=e.length,s=Sc(t,r);Pt(i,s)||(n.uniform1iv(this.addr,s),It(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||vd,s[o])}function ty(n,e,t){const i=this.cache,r=e.length,s=Sc(t,r);Pt(i,s)||(n.uniform1iv(this.addr,s),It(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||xd,s[o])}function ny(n,e,t){const i=this.cache,r=e.length,s=Sc(t,r);Pt(i,s)||(n.uniform1iv(this.addr,s),It(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||_d,s[o])}function iy(n){switch(n){case 5126:return kx;case 35664:return Bx;case 35665:return zx;case 35666:return Vx;case 35674:return Hx;case 35675:return Gx;case 35676:return Wx;case 5124:case 35670:return Xx;case 35667:case 35671:return $x;case 35668:case 35672:return jx;case 35669:case 35673:return qx;case 5125:return Yx;case 36294:return Jx;case 36295:return Kx;case 36296:return Zx;case 35678:case 36198:case 36298:case 36306:case 35682:return Qx;case 35679:case 36299:case 36307:return ey;case 35680:case 36300:case 36308:case 36293:return ty;case 36289:case 36303:case 36311:case 36292:return ny}}class ry{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ox(t.type)}}class sy{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=iy(t.type)}}class oy{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const ll=/(\w+)(\])?(\[|\.)?/g;function Xf(n,e){n.seq.push(e),n.map[e.id]=e}function ay(n,e,t){const i=n.name,r=i.length;for(ll.lastIndex=0;;){const s=ll.exec(i),o=ll.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Xf(t,c===void 0?new ry(a,n,e):new sy(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new oy(a),Xf(t,f)),t=f}}}class Ha{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);ay(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function $f(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const cy=37297;let ly=0;function uy(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const jf=new Je;function fy(n){it._getMatrix(jf,it.workingColorSpace,n);const e=`mat3( ${jf.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(n)){case rc:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function qf(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+uy(n.getShaderSource(e),a)}else return s}function hy(n,e){const t=fy(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function dy(n,e){let t;switch(e){case Sm:t="Linear";break;case bm:t="Reinhard";break;case Em:t="Cineon";break;case Tm:t="ACESFilmic";break;case wm:t="AgX";break;case Am:t="Neutral";break;case Cm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ca=new H;function py(){it.getLuminanceCoefficients(Ca);const n=Ca.x.toFixed(4),e=Ca.y.toFixed(4),t=Ca.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function my(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ho).join(`
`)}function gy(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function _y(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ho(n){return n!==""}function Yf(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Jf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const vy=/^[ \t]*#include +<([\w\d./]+)>/gm;function y0(n){return n.replace(vy,yy)}const xy=new Map;function yy(n,e){let t=Ke[e];if(t===void 0){const i=xy.get(e);if(i!==void 0)t=Ke[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return y0(t)}const My=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kf(n){return n.replace(My,Sy)}function Sy(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Zf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function by(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===j0?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===tm?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ti&&(e="SHADOWMAP_TYPE_VSM"),e}function Ey(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ws:case As:e="ENVMAP_TYPE_CUBE";break;case _c:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ty(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===As&&(e="ENVMAP_MODE_REFRACTION"),e}function Cy(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case q0:e="ENVMAP_BLENDING_MULTIPLY";break;case ym:e="ENVMAP_BLENDING_MIX";break;case Mm:e="ENVMAP_BLENDING_ADD";break}return e}function wy(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Ay(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=by(t),c=Ey(t),u=Ty(t),f=Cy(t),h=wy(t),d=my(t),_=gy(s),v=r.createProgram();let g,p,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ho).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ho).join(`
`),p.length>0&&(p+=`
`)):(g=[Zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ho).join(`
`),p=[Zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qi?"#define TONE_MAPPING":"",t.toneMapping!==qi?Ke.tonemapping_pars_fragment:"",t.toneMapping!==qi?dy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,hy("linearToOutputTexel",t.outputColorSpace),py(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ho).join(`
`)),o=y0(o),o=Yf(o,t),o=Jf(o,t),a=y0(a),a=Yf(a,t),a=Jf(a,t),o=Kf(o),a=Kf(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Xu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=w+g+o,T=w+p+a,E=$f(r,r.VERTEX_SHADER,S),A=$f(r,r.FRAGMENT_SHADER,T);r.attachShader(v,E),r.attachShader(v,A),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function L(R){if(n.debug.checkShaderErrors){const m=r.getProgramInfoLog(v)||"",C=r.getShaderInfoLog(E)||"",P=r.getShaderInfoLog(A)||"",N=m.trim(),b=C.trim(),I=P.trim();let D=!0,O=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,E,A);else{const V=qf(r,E,"vertex"),G=qf(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+N+`
`+V+`
`+G)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(b===""||I==="")&&(O=!1);O&&(R.diagnostics={runnable:D,programLog:N,vertexShader:{log:b,prefix:g},fragmentShader:{log:I,prefix:p}})}r.deleteShader(E),r.deleteShader(A),x=new Ha(r,v),y=_y(r,v)}let x;this.getUniforms=function(){return x===void 0&&L(this),x};let y;this.getAttributes=function(){return y===void 0&&L(this),y};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(v,cy)),M},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ly++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=A,this}let Ry=0;class Py{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Iy(e),t.set(e,i)),i}}class Iy{constructor(e){this.id=Ry++,this.code=e,this.usedTimes=0}}function Ly(n,e,t,i,r,s,o){const a=new Gh,l=new Py,c=new Set,u=[],f=r.logarithmicDepthBuffer,h=r.vertexTextures;let d=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,M,R,m,C){const P=m.fog,N=C.geometry,b=y.isMeshStandardMaterial?m.environment:null,I=(y.isMeshStandardMaterial?t:e).get(y.envMap||b),D=I&&I.mapping===_c?I.image.height:null,O=_[y.type];y.precision!==null&&(d=r.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));const V=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,G=V!==void 0?V.length:0;let K=0;N.morphAttributes.position!==void 0&&(K=1),N.morphAttributes.normal!==void 0&&(K=2),N.morphAttributes.color!==void 0&&(K=3);let ue,Se,j,W;if(O){const st=ai[O];ue=st.vertexShader,Se=st.fragmentShader}else ue=y.vertexShader,Se=y.fragmentShader,l.update(y),j=l.getVertexShaderID(y),W=l.getFragmentShaderID(y);const z=n.getRenderTarget(),J=n.state.buffers.depth.getReversed(),ce=C.isInstancedMesh===!0,fe=C.isBatchedMesh===!0,ae=!!y.map,Ee=!!y.matcap,B=!!I,ne=!!y.aoMap,ie=!!y.lightMap,re=!!y.bumpMap,oe=!!y.normalMap,ve=!!y.displacementMap,de=!!y.emissiveMap,ye=!!y.metalnessMap,We=!!y.roughnessMap,$e=y.anisotropy>0,k=y.clearcoat>0,U=y.dispersion>0,Y=y.iridescence>0,te=y.sheen>0,he=y.transmission>0,se=$e&&!!y.anisotropyMap,ke=k&&!!y.clearcoatMap,Me=k&&!!y.clearcoatNormalMap,Ne=k&&!!y.clearcoatRoughnessMap,Fe=Y&&!!y.iridescenceMap,pe=Y&&!!y.iridescenceThicknessMap,Ae=te&&!!y.sheenColorMap,Ge=te&&!!y.sheenRoughnessMap,Be=!!y.specularMap,Ce=!!y.specularColorMap,Ye=!!y.specularIntensityMap,X=he&&!!y.transmissionMap,_e=he&&!!y.thicknessMap,be=!!y.gradientMap,Ie=!!y.alphaMap,me=y.alphaTest>0,le=!!y.alphaHash,Oe=!!y.extensions;let qe=qi;y.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(qe=n.toneMapping);const ft={shaderID:O,shaderType:y.type,shaderName:y.name,vertexShader:ue,fragmentShader:Se,defines:y.defines,customVertexShaderID:j,customFragmentShaderID:W,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:fe,batchingColor:fe&&C._colorsTexture!==null,instancing:ce,instancingColor:ce&&C.instanceColor!==null,instancingMorph:ce&&C.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:z===null?n.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Rs,alphaToCoverage:!!y.alphaToCoverage,map:ae,matcap:Ee,envMap:B,envMapMode:B&&I.mapping,envMapCubeUVHeight:D,aoMap:ne,lightMap:ie,bumpMap:re,normalMap:oe,displacementMap:h&&ve,emissiveMap:de,normalMapObjectSpace:oe&&y.normalMapType===Dm,normalMapTangentSpace:oe&&y.normalMapType===nu,metalnessMap:ye,roughnessMap:We,anisotropy:$e,anisotropyMap:se,clearcoat:k,clearcoatMap:ke,clearcoatNormalMap:Me,clearcoatRoughnessMap:Ne,dispersion:U,iridescence:Y,iridescenceMap:Fe,iridescenceThicknessMap:pe,sheen:te,sheenColorMap:Ae,sheenRoughnessMap:Ge,specularMap:Be,specularColorMap:Ce,specularIntensityMap:Ye,transmission:he,transmissionMap:X,thicknessMap:_e,gradientMap:be,opaque:y.transparent===!1&&y.blending===Ms&&y.alphaToCoverage===!1,alphaMap:Ie,alphaTest:me,alphaHash:le,combine:y.combine,mapUv:ae&&v(y.map.channel),aoMapUv:ne&&v(y.aoMap.channel),lightMapUv:ie&&v(y.lightMap.channel),bumpMapUv:re&&v(y.bumpMap.channel),normalMapUv:oe&&v(y.normalMap.channel),displacementMapUv:ve&&v(y.displacementMap.channel),emissiveMapUv:de&&v(y.emissiveMap.channel),metalnessMapUv:ye&&v(y.metalnessMap.channel),roughnessMapUv:We&&v(y.roughnessMap.channel),anisotropyMapUv:se&&v(y.anisotropyMap.channel),clearcoatMapUv:ke&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:Me&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ne&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&v(y.sheenRoughnessMap.channel),specularMapUv:Be&&v(y.specularMap.channel),specularColorMapUv:Ce&&v(y.specularColorMap.channel),specularIntensityMapUv:Ye&&v(y.specularIntensityMap.channel),transmissionMapUv:X&&v(y.transmissionMap.channel),thicknessMapUv:_e&&v(y.thicknessMap.channel),alphaMapUv:Ie&&v(y.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(oe||$e),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!N.attributes.uv&&(ae||Ie),fog:!!P,useFog:y.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:J,skinning:C.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:K,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:qe,decodeVideoTexture:ae&&y.map.isVideoTexture===!0&&it.getTransfer(y.map.colorSpace)===lt,decodeVideoTextureEmissive:de&&y.emissiveMap.isVideoTexture===!0&&it.getTransfer(y.emissiveMap.colorSpace)===lt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ln,flipSided:y.side===Zt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Oe&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&y.extensions.multiDraw===!0||fe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft}function p(y){const M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(const R in y.defines)M.push(R),M.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(w(M,y),S(M,y),M.push(n.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function w(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function S(y,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),y.push(a.mask)}function T(y){const M=_[y.type];let R;if(M){const m=ai[M];R=bg.clone(m.uniforms)}else R=y.uniforms;return R}function E(y,M){let R;for(let m=0,C=u.length;m<C;m++){const P=u[m];if(P.cacheKey===M){R=P,++R.usedTimes;break}}return R===void 0&&(R=new Ay(n,M,y,s),u.push(R)),R}function A(y){if(--y.usedTimes===0){const M=u.indexOf(y);u[M]=u[u.length-1],u.pop(),y.destroy()}}function L(y){l.remove(y)}function x(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:T,acquireProgram:E,releaseProgram:A,releaseShaderCache:L,programs:u,dispose:x}}function Dy(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Uy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Qf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function eh(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f,h,d,_,v,g){let p=n[e];return p===void 0?(p={id:f.id,object:f,geometry:h,material:d,groupOrder:_,renderOrder:f.renderOrder,z:v,group:g},n[e]=p):(p.id=f.id,p.object=f,p.geometry=h,p.material=d,p.groupOrder=_,p.renderOrder=f.renderOrder,p.z=v,p.group=g),e++,p}function a(f,h,d,_,v,g){const p=o(f,h,d,_,v,g);d.transmission>0?i.push(p):d.transparent===!0?r.push(p):t.push(p)}function l(f,h,d,_,v,g){const p=o(f,h,d,_,v,g);d.transmission>0?i.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function c(f,h){t.length>1&&t.sort(f||Uy),i.length>1&&i.sort(h||Qf),r.length>1&&r.sort(h||Qf)}function u(){for(let f=e,h=n.length;f<h;f++){const d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function Ny(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new eh,n.set(i,[o])):r>=s.length?(o=new eh,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Fy(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new De};break;case"SpotLight":t={position:new H,direction:new H,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function Oy(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let ky=0;function By(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function zy(n){const e=new Fy,t=Oy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new H);const r=new H,s=new je,o=new je;function a(c){let u=0,f=0,h=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let d=0,_=0,v=0,g=0,p=0,w=0,S=0,T=0,E=0,A=0,L=0;c.sort(By);for(let y=0,M=c.length;y<M;y++){const R=c[y],m=R.color,C=R.intensity,P=R.distance,N=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=m.r*C,f+=m.g*C,h+=m.b*C;else if(R.isLightProbe){for(let b=0;b<9;b++)i.probe[b].addScaledVector(R.sh.coefficients[b],C);L++}else if(R.isDirectionalLight){const b=e.get(R);if(b.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const I=R.shadow,D=t.get(R);D.shadowIntensity=I.intensity,D.shadowBias=I.bias,D.shadowNormalBias=I.normalBias,D.shadowRadius=I.radius,D.shadowMapSize=I.mapSize,i.directionalShadow[d]=D,i.directionalShadowMap[d]=N,i.directionalShadowMatrix[d]=R.shadow.matrix,w++}i.directional[d]=b,d++}else if(R.isSpotLight){const b=e.get(R);b.position.setFromMatrixPosition(R.matrixWorld),b.color.copy(m).multiplyScalar(C),b.distance=P,b.coneCos=Math.cos(R.angle),b.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),b.decay=R.decay,i.spot[v]=b;const I=R.shadow;if(R.map&&(i.spotLightMap[E]=R.map,E++,I.updateMatrices(R),R.castShadow&&A++),i.spotLightMatrix[v]=I.matrix,R.castShadow){const D=t.get(R);D.shadowIntensity=I.intensity,D.shadowBias=I.bias,D.shadowNormalBias=I.normalBias,D.shadowRadius=I.radius,D.shadowMapSize=I.mapSize,i.spotShadow[v]=D,i.spotShadowMap[v]=N,T++}v++}else if(R.isRectAreaLight){const b=e.get(R);b.color.copy(m).multiplyScalar(C),b.halfWidth.set(R.width*.5,0,0),b.halfHeight.set(0,R.height*.5,0),i.rectArea[g]=b,g++}else if(R.isPointLight){const b=e.get(R);if(b.color.copy(R.color).multiplyScalar(R.intensity),b.distance=R.distance,b.decay=R.decay,R.castShadow){const I=R.shadow,D=t.get(R);D.shadowIntensity=I.intensity,D.shadowBias=I.bias,D.shadowNormalBias=I.normalBias,D.shadowRadius=I.radius,D.shadowMapSize=I.mapSize,D.shadowCameraNear=I.camera.near,D.shadowCameraFar=I.camera.far,i.pointShadow[_]=D,i.pointShadowMap[_]=N,i.pointShadowMatrix[_]=R.shadow.matrix,S++}i.point[_]=b,_++}else if(R.isHemisphereLight){const b=e.get(R);b.skyColor.copy(R.color).multiplyScalar(C),b.groundColor.copy(R.groundColor).multiplyScalar(C),i.hemi[p]=b,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;const x=i.hash;(x.directionalLength!==d||x.pointLength!==_||x.spotLength!==v||x.rectAreaLength!==g||x.hemiLength!==p||x.numDirectionalShadows!==w||x.numPointShadows!==S||x.numSpotShadows!==T||x.numSpotMaps!==E||x.numLightProbes!==L)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=g,i.point.length=_,i.hemi.length=p,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=T+E-A,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=L,x.directionalLength=d,x.pointLength=_,x.spotLength=v,x.rectAreaLength=g,x.hemiLength=p,x.numDirectionalShadows=w,x.numPointShadows=S,x.numSpotShadows=T,x.numSpotMaps=E,x.numLightProbes=L,i.version=ky++)}function l(c,u){let f=0,h=0,d=0,_=0,v=0;const g=u.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){const S=c[p];if(S.isDirectionalLight){const T=i.directional[f];T.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(g),f++}else if(S.isSpotLight){const T=i.spot[d];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(g),d++}else if(S.isRectAreaLight){const T=i.rectArea[_];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(g),o.identity(),s.copy(S.matrixWorld),s.premultiply(g),o.extractRotation(s),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(S.isPointLight){const T=i.point[h];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(g),h++}else if(S.isHemisphereLight){const T=i.hemi[v];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:i}}function th(n){const e=new zy(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Vy(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new th(n),e.set(r,[a])):s>=o.length?(a=new th(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const Hy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gy=`uniform sampler2D shadow_pass;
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
}`;function Wy(n,e,t){let i=new au;const r=new xe,s=new xe,o=new mt,a=new p1({depthPacking:Lm}),l=new m1,c={},u=t.maxTextureSize,f={[Zi]:Zt,[Zt]:Zi,[ln]:ln},h=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:Hy,fragmentShader:Gy}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const _=new et;_.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new yt(_,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=j0;let p=this.type;this.render=function(A,L,x){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const y=n.getRenderTarget(),M=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),m=n.state;m.setBlending(ji),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);const C=p!==Ti&&this.type===Ti,P=p===Ti&&this.type!==Ti;for(let N=0,b=A.length;N<b;N++){const I=A[N],D=I.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",I,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;r.copy(D.mapSize);const O=D.getFrameExtents();if(r.multiply(O),s.copy(D.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/O.x),r.x=s.x*O.x,D.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/O.y),r.y=s.y*O.y,D.mapSize.y=s.y)),D.map===null||C===!0||P===!0){const G=this.type!==Ti?{minFilter:Sn,magFilter:Sn}:{};D.map!==null&&D.map.dispose(),D.map=new wr(r.x,r.y,G),D.map.texture.name=I.name+".shadowMap",D.camera.updateProjectionMatrix()}n.setRenderTarget(D.map),n.clear();const V=D.getViewportCount();for(let G=0;G<V;G++){const K=D.getViewport(G);o.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),m.viewport(o),D.updateMatrices(I,G),i=D.getFrustum(),T(L,x,D.camera,I,this.type)}D.isPointLightShadow!==!0&&this.type===Ti&&w(D,x),D.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(y,M,R)};function w(A,L){const x=e.update(v);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new wr(r.x,r.y)),h.uniforms.shadow_pass.value=A.map.texture,h.uniforms.resolution.value=A.mapSize,h.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(L,null,x,h,v,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(L,null,x,d,v,null)}function S(A,L,x,y){let M=null;const R=x.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)M=R;else if(M=x.isPointLight===!0?l:a,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){const m=M.uuid,C=L.uuid;let P=c[m];P===void 0&&(P={},c[m]=P);let N=P[C];N===void 0&&(N=M.clone(),P[C]=N,L.addEventListener("dispose",E)),M=N}if(M.visible=L.visible,M.wireframe=L.wireframe,y===Ti?M.side=L.shadowSide!==null?L.shadowSide:L.side:M.side=L.shadowSide!==null?L.shadowSide:f[L.side],M.alphaMap=L.alphaMap,M.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,M.map=L.map,M.clipShadows=L.clipShadows,M.clippingPlanes=L.clippingPlanes,M.clipIntersection=L.clipIntersection,M.displacementMap=L.displacementMap,M.displacementScale=L.displacementScale,M.displacementBias=L.displacementBias,M.wireframeLinewidth=L.wireframeLinewidth,M.linewidth=L.linewidth,x.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const m=n.properties.get(M);m.light=x}return M}function T(A,L,x,y,M){if(A.visible===!1)return;if(A.layers.test(L.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===Ti)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,A.matrixWorld);const C=e.update(A),P=A.material;if(Array.isArray(P)){const N=C.groups;for(let b=0,I=N.length;b<I;b++){const D=N[b],O=P[D.materialIndex];if(O&&O.visible){const V=S(A,O,y,M);A.onBeforeShadow(n,A,L,x,C,V,D),n.renderBufferDirect(x,null,C,V,A,D),A.onAfterShadow(n,A,L,x,C,V,D)}}}else if(P.visible){const N=S(A,P,y,M);A.onBeforeShadow(n,A,L,x,C,N,null),n.renderBufferDirect(x,null,C,N,A,null),A.onAfterShadow(n,A,L,x,C,N,null)}}const m=A.children;for(let C=0,P=m.length;C<P;C++)T(m[C],L,x,y,M)}function E(A){A.target.removeEventListener("dispose",E);for(const x in c){const y=c[x],M=A.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}const Xy={[Ll]:Dl,[Ul]:Ol,[Nl]:kl,[Cs]:Fl,[Dl]:Ll,[Ol]:Ul,[kl]:Nl,[Fl]:Cs};function $y(n,e){function t(){let X=!1;const _e=new mt;let be=null;const Ie=new mt(0,0,0,0);return{setMask:function(me){be!==me&&!X&&(n.colorMask(me,me,me,me),be=me)},setLocked:function(me){X=me},setClear:function(me,le,Oe,qe,ft){ft===!0&&(me*=qe,le*=qe,Oe*=qe),_e.set(me,le,Oe,qe),Ie.equals(_e)===!1&&(n.clearColor(me,le,Oe,qe),Ie.copy(_e))},reset:function(){X=!1,be=null,Ie.set(-1,0,0,0)}}}function i(){let X=!1,_e=!1,be=null,Ie=null,me=null;return{setReversed:function(le){if(_e!==le){const Oe=e.get("EXT_clip_control");le?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),_e=le;const qe=me;me=null,this.setClear(qe)}},getReversed:function(){return _e},setTest:function(le){le?z(n.DEPTH_TEST):J(n.DEPTH_TEST)},setMask:function(le){be!==le&&!X&&(n.depthMask(le),be=le)},setFunc:function(le){if(_e&&(le=Xy[le]),Ie!==le){switch(le){case Ll:n.depthFunc(n.NEVER);break;case Dl:n.depthFunc(n.ALWAYS);break;case Ul:n.depthFunc(n.LESS);break;case Cs:n.depthFunc(n.LEQUAL);break;case Nl:n.depthFunc(n.EQUAL);break;case Fl:n.depthFunc(n.GEQUAL);break;case Ol:n.depthFunc(n.GREATER);break;case kl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ie=le}},setLocked:function(le){X=le},setClear:function(le){me!==le&&(_e&&(le=1-le),n.clearDepth(le),me=le)},reset:function(){X=!1,be=null,Ie=null,me=null,_e=!1}}}function r(){let X=!1,_e=null,be=null,Ie=null,me=null,le=null,Oe=null,qe=null,ft=null;return{setTest:function(st){X||(st?z(n.STENCIL_TEST):J(n.STENCIL_TEST))},setMask:function(st){_e!==st&&!X&&(n.stencilMask(st),_e=st)},setFunc:function(st,mi,Zn){(be!==st||Ie!==mi||me!==Zn)&&(n.stencilFunc(st,mi,Zn),be=st,Ie=mi,me=Zn)},setOp:function(st,mi,Zn){(le!==st||Oe!==mi||qe!==Zn)&&(n.stencilOp(st,mi,Zn),le=st,Oe=mi,qe=Zn)},setLocked:function(st){X=st},setClear:function(st){ft!==st&&(n.clearStencil(st),ft=st)},reset:function(){X=!1,_e=null,be=null,Ie=null,me=null,le=null,Oe=null,qe=null,ft=null}}}const s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap;let u={},f={},h=new WeakMap,d=[],_=null,v=!1,g=null,p=null,w=null,S=null,T=null,E=null,A=null,L=new De(0,0,0),x=0,y=!1,M=null,R=null,m=null,C=null,P=null;const N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let b=!1,I=0;const D=n.getParameter(n.VERSION);D.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(D)[1]),b=I>=1):D.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),b=I>=2);let O=null,V={};const G=n.getParameter(n.SCISSOR_BOX),K=n.getParameter(n.VIEWPORT),ue=new mt().fromArray(G),Se=new mt().fromArray(K);function j(X,_e,be,Ie){const me=new Uint8Array(4),le=n.createTexture();n.bindTexture(X,le),n.texParameteri(X,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(X,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Oe=0;Oe<be;Oe++)X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?n.texImage3D(_e,0,n.RGBA,1,1,Ie,0,n.RGBA,n.UNSIGNED_BYTE,me):n.texImage2D(_e+Oe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,me);return le}const W={};W[n.TEXTURE_2D]=j(n.TEXTURE_2D,n.TEXTURE_2D,1),W[n.TEXTURE_CUBE_MAP]=j(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[n.TEXTURE_2D_ARRAY]=j(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),W[n.TEXTURE_3D]=j(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),z(n.DEPTH_TEST),o.setFunc(Cs),re(!1),oe(zu),z(n.CULL_FACE),ne(ji);function z(X){u[X]!==!0&&(n.enable(X),u[X]=!0)}function J(X){u[X]!==!1&&(n.disable(X),u[X]=!1)}function ce(X,_e){return f[X]!==_e?(n.bindFramebuffer(X,_e),f[X]=_e,X===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=_e),X===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=_e),!0):!1}function fe(X,_e){let be=d,Ie=!1;if(X){be=h.get(_e),be===void 0&&(be=[],h.set(_e,be));const me=X.textures;if(be.length!==me.length||be[0]!==n.COLOR_ATTACHMENT0){for(let le=0,Oe=me.length;le<Oe;le++)be[le]=n.COLOR_ATTACHMENT0+le;be.length=me.length,Ie=!0}}else be[0]!==n.BACK&&(be[0]=n.BACK,Ie=!0);Ie&&n.drawBuffers(be)}function ae(X){return _!==X?(n.useProgram(X),_=X,!0):!1}const Ee={[vr]:n.FUNC_ADD,[im]:n.FUNC_SUBTRACT,[rm]:n.FUNC_REVERSE_SUBTRACT};Ee[sm]=n.MIN,Ee[om]=n.MAX;const B={[am]:n.ZERO,[cm]:n.ONE,[lm]:n.SRC_COLOR,[Pl]:n.SRC_ALPHA,[mm]:n.SRC_ALPHA_SATURATE,[dm]:n.DST_COLOR,[fm]:n.DST_ALPHA,[um]:n.ONE_MINUS_SRC_COLOR,[Il]:n.ONE_MINUS_SRC_ALPHA,[pm]:n.ONE_MINUS_DST_COLOR,[hm]:n.ONE_MINUS_DST_ALPHA,[gm]:n.CONSTANT_COLOR,[_m]:n.ONE_MINUS_CONSTANT_COLOR,[vm]:n.CONSTANT_ALPHA,[xm]:n.ONE_MINUS_CONSTANT_ALPHA};function ne(X,_e,be,Ie,me,le,Oe,qe,ft,st){if(X===ji){v===!0&&(J(n.BLEND),v=!1);return}if(v===!1&&(z(n.BLEND),v=!0),X!==nm){if(X!==g||st!==y){if((p!==vr||T!==vr)&&(n.blendEquation(n.FUNC_ADD),p=vr,T=vr),st)switch(X){case Ms:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rl:n.blendFunc(n.ONE,n.ONE);break;case Vu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Hu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Ms:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Vu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}w=null,S=null,E=null,A=null,L.set(0,0,0),x=0,g=X,y=st}return}me=me||_e,le=le||be,Oe=Oe||Ie,(_e!==p||me!==T)&&(n.blendEquationSeparate(Ee[_e],Ee[me]),p=_e,T=me),(be!==w||Ie!==S||le!==E||Oe!==A)&&(n.blendFuncSeparate(B[be],B[Ie],B[le],B[Oe]),w=be,S=Ie,E=le,A=Oe),(qe.equals(L)===!1||ft!==x)&&(n.blendColor(qe.r,qe.g,qe.b,ft),L.copy(qe),x=ft),g=X,y=!1}function ie(X,_e){X.side===ln?J(n.CULL_FACE):z(n.CULL_FACE);let be=X.side===Zt;_e&&(be=!be),re(be),X.blending===Ms&&X.transparent===!1?ne(ji):ne(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),s.setMask(X.colorWrite);const Ie=X.stencilWrite;a.setTest(Ie),Ie&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),de(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?z(n.SAMPLE_ALPHA_TO_COVERAGE):J(n.SAMPLE_ALPHA_TO_COVERAGE)}function re(X){M!==X&&(X?n.frontFace(n.CW):n.frontFace(n.CCW),M=X)}function oe(X){X!==Qp?(z(n.CULL_FACE),X!==R&&(X===zu?n.cullFace(n.BACK):X===em?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):J(n.CULL_FACE),R=X}function ve(X){X!==m&&(b&&n.lineWidth(X),m=X)}function de(X,_e,be){X?(z(n.POLYGON_OFFSET_FILL),(C!==_e||P!==be)&&(n.polygonOffset(_e,be),C=_e,P=be)):J(n.POLYGON_OFFSET_FILL)}function ye(X){X?z(n.SCISSOR_TEST):J(n.SCISSOR_TEST)}function We(X){X===void 0&&(X=n.TEXTURE0+N-1),O!==X&&(n.activeTexture(X),O=X)}function $e(X,_e,be){be===void 0&&(O===null?be=n.TEXTURE0+N-1:be=O);let Ie=V[be];Ie===void 0&&(Ie={type:void 0,texture:void 0},V[be]=Ie),(Ie.type!==X||Ie.texture!==_e)&&(O!==be&&(n.activeTexture(be),O=be),n.bindTexture(X,_e||W[X]),Ie.type=X,Ie.texture=_e)}function k(){const X=V[O];X!==void 0&&X.type!==void 0&&(n.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function U(){try{n.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Y(){try{n.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function te(){try{n.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function he(){try{n.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function se(){try{n.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ke(){try{n.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Me(){try{n.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ne(){try{n.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Fe(){try{n.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function pe(){try{n.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ae(X){ue.equals(X)===!1&&(n.scissor(X.x,X.y,X.z,X.w),ue.copy(X))}function Ge(X){Se.equals(X)===!1&&(n.viewport(X.x,X.y,X.z,X.w),Se.copy(X))}function Be(X,_e){let be=c.get(_e);be===void 0&&(be=new WeakMap,c.set(_e,be));let Ie=be.get(X);Ie===void 0&&(Ie=n.getUniformBlockIndex(_e,X.name),be.set(X,Ie))}function Ce(X,_e){const Ie=c.get(_e).get(X);l.get(_e)!==Ie&&(n.uniformBlockBinding(_e,Ie,X.__bindingPointIndex),l.set(_e,Ie))}function Ye(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},O=null,V={},f={},h=new WeakMap,d=[],_=null,v=!1,g=null,p=null,w=null,S=null,T=null,E=null,A=null,L=new De(0,0,0),x=0,y=!1,M=null,R=null,m=null,C=null,P=null,ue.set(0,0,n.canvas.width,n.canvas.height),Se.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:z,disable:J,bindFramebuffer:ce,drawBuffers:fe,useProgram:ae,setBlending:ne,setMaterial:ie,setFlipSided:re,setCullFace:oe,setLineWidth:ve,setPolygonOffset:de,setScissorTest:ye,activeTexture:We,bindTexture:$e,unbindTexture:k,compressedTexImage2D:U,compressedTexImage3D:Y,texImage2D:Fe,texImage3D:pe,updateUBOMapping:Be,uniformBlockBinding:Ce,texStorage2D:Me,texStorage3D:Ne,texSubImage2D:te,texSubImage3D:he,compressedTexSubImage2D:se,compressedTexSubImage3D:ke,scissor:Ae,viewport:Ge,reset:Ye}}function jy(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xe,u=new WeakMap;let f;const h=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(k,U){return d?new OffscreenCanvas(k,U):oc("canvas")}function v(k,U,Y){let te=1;const he=$e(k);if((he.width>Y||he.height>Y)&&(te=Y/Math.max(he.width,he.height)),te<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){const se=Math.floor(te*he.width),ke=Math.floor(te*he.height);f===void 0&&(f=_(se,ke));const Me=U?_(se,ke):f;return Me.width=se,Me.height=ke,Me.getContext("2d").drawImage(k,0,0,se,ke),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+se+"x"+ke+")."),Me}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),k;return k}function g(k){return k.generateMipmaps}function p(k){n.generateMipmap(k)}function w(k){return k.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?n.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(k,U,Y,te,he=!1){if(k!==null){if(n[k]!==void 0)return n[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let se=U;if(U===n.RED&&(Y===n.FLOAT&&(se=n.R32F),Y===n.HALF_FLOAT&&(se=n.R16F),Y===n.UNSIGNED_BYTE&&(se=n.R8)),U===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(se=n.R8UI),Y===n.UNSIGNED_SHORT&&(se=n.R16UI),Y===n.UNSIGNED_INT&&(se=n.R32UI),Y===n.BYTE&&(se=n.R8I),Y===n.SHORT&&(se=n.R16I),Y===n.INT&&(se=n.R32I)),U===n.RG&&(Y===n.FLOAT&&(se=n.RG32F),Y===n.HALF_FLOAT&&(se=n.RG16F),Y===n.UNSIGNED_BYTE&&(se=n.RG8)),U===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(se=n.RG8UI),Y===n.UNSIGNED_SHORT&&(se=n.RG16UI),Y===n.UNSIGNED_INT&&(se=n.RG32UI),Y===n.BYTE&&(se=n.RG8I),Y===n.SHORT&&(se=n.RG16I),Y===n.INT&&(se=n.RG32I)),U===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(se=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(se=n.RGB16UI),Y===n.UNSIGNED_INT&&(se=n.RGB32UI),Y===n.BYTE&&(se=n.RGB8I),Y===n.SHORT&&(se=n.RGB16I),Y===n.INT&&(se=n.RGB32I)),U===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(se=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(se=n.RGBA16UI),Y===n.UNSIGNED_INT&&(se=n.RGBA32UI),Y===n.BYTE&&(se=n.RGBA8I),Y===n.SHORT&&(se=n.RGBA16I),Y===n.INT&&(se=n.RGBA32I)),U===n.RGB&&(Y===n.UNSIGNED_INT_5_9_9_9_REV&&(se=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(se=n.R11F_G11F_B10F)),U===n.RGBA){const ke=he?rc:it.getTransfer(te);Y===n.FLOAT&&(se=n.RGBA32F),Y===n.HALF_FLOAT&&(se=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(se=ke===lt?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT_4_4_4_4&&(se=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(se=n.RGB5_A1)}return(se===n.R16F||se===n.R32F||se===n.RG16F||se===n.RG32F||se===n.RGBA16F||se===n.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function T(k,U){let Y;return k?U===null||U===Cr||U===To?Y=n.DEPTH24_STENCIL8:U===qn?Y=n.DEPTH32F_STENCIL8:U===Eo&&(Y=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):U===null||U===Cr||U===To?Y=n.DEPTH_COMPONENT24:U===qn?Y=n.DEPTH_COMPONENT32F:U===Eo&&(Y=n.DEPTH_COMPONENT16),Y}function E(k,U){return g(k)===!0||k.isFramebufferTexture&&k.minFilter!==Sn&&k.minFilter!==jn?Math.log2(Math.max(U.width,U.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?U.mipmaps.length:1}function A(k){const U=k.target;U.removeEventListener("dispose",A),x(U),U.isVideoTexture&&u.delete(U)}function L(k){const U=k.target;U.removeEventListener("dispose",L),M(U)}function x(k){const U=i.get(k);if(U.__webglInit===void 0)return;const Y=k.source,te=h.get(Y);if(te){const he=te[U.__cacheKey];he.usedTimes--,he.usedTimes===0&&y(k),Object.keys(te).length===0&&h.delete(Y)}i.remove(k)}function y(k){const U=i.get(k);n.deleteTexture(U.__webglTexture);const Y=k.source,te=h.get(Y);delete te[U.__cacheKey],o.memory.textures--}function M(k){const U=i.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),i.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(U.__webglFramebuffer[te]))for(let he=0;he<U.__webglFramebuffer[te].length;he++)n.deleteFramebuffer(U.__webglFramebuffer[te][he]);else n.deleteFramebuffer(U.__webglFramebuffer[te]);U.__webglDepthbuffer&&n.deleteRenderbuffer(U.__webglDepthbuffer[te])}else{if(Array.isArray(U.__webglFramebuffer))for(let te=0;te<U.__webglFramebuffer.length;te++)n.deleteFramebuffer(U.__webglFramebuffer[te]);else n.deleteFramebuffer(U.__webglFramebuffer);if(U.__webglDepthbuffer&&n.deleteRenderbuffer(U.__webglDepthbuffer),U.__webglMultisampledFramebuffer&&n.deleteFramebuffer(U.__webglMultisampledFramebuffer),U.__webglColorRenderbuffer)for(let te=0;te<U.__webglColorRenderbuffer.length;te++)U.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(U.__webglColorRenderbuffer[te]);U.__webglDepthRenderbuffer&&n.deleteRenderbuffer(U.__webglDepthRenderbuffer)}const Y=k.textures;for(let te=0,he=Y.length;te<he;te++){const se=i.get(Y[te]);se.__webglTexture&&(n.deleteTexture(se.__webglTexture),o.memory.textures--),i.remove(Y[te])}i.remove(k)}let R=0;function m(){R=0}function C(){const k=R;return k>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+r.maxTextures),R+=1,k}function P(k){const U=[];return U.push(k.wrapS),U.push(k.wrapT),U.push(k.wrapR||0),U.push(k.magFilter),U.push(k.minFilter),U.push(k.anisotropy),U.push(k.internalFormat),U.push(k.format),U.push(k.type),U.push(k.generateMipmaps),U.push(k.premultiplyAlpha),U.push(k.flipY),U.push(k.unpackAlignment),U.push(k.colorSpace),U.join()}function N(k,U){const Y=i.get(k);if(k.isVideoTexture&&ye(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&Y.__version!==k.version){const te=k.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(Y,k,U);return}}else k.isExternalTexture&&(Y.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+U)}function b(k,U){const Y=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&Y.__version!==k.version){W(Y,k,U);return}t.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+U)}function I(k,U){const Y=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&Y.__version!==k.version){W(Y,k,U);return}t.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+U)}function D(k,U){const Y=i.get(k);if(k.version>0&&Y.__version!==k.version){z(Y,k,U);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+U)}const O={[Vl]:n.REPEAT,[yr]:n.CLAMP_TO_EDGE,[Hl]:n.MIRRORED_REPEAT},V={[Sn]:n.NEAREST,[Pm]:n.NEAREST_MIPMAP_NEAREST,[Jo]:n.NEAREST_MIPMAP_LINEAR,[jn]:n.LINEAR,[wc]:n.LINEAR_MIPMAP_NEAREST,[Mr]:n.LINEAR_MIPMAP_LINEAR},G={[Um]:n.NEVER,[zm]:n.ALWAYS,[Nm]:n.LESS,[zh]:n.LEQUAL,[Fm]:n.EQUAL,[Bm]:n.GEQUAL,[Om]:n.GREATER,[km]:n.NOTEQUAL};function K(k,U){if(U.type===qn&&e.has("OES_texture_float_linear")===!1&&(U.magFilter===jn||U.magFilter===wc||U.magFilter===Jo||U.magFilter===Mr||U.minFilter===jn||U.minFilter===wc||U.minFilter===Jo||U.minFilter===Mr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(k,n.TEXTURE_WRAP_S,O[U.wrapS]),n.texParameteri(k,n.TEXTURE_WRAP_T,O[U.wrapT]),(k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY)&&n.texParameteri(k,n.TEXTURE_WRAP_R,O[U.wrapR]),n.texParameteri(k,n.TEXTURE_MAG_FILTER,V[U.magFilter]),n.texParameteri(k,n.TEXTURE_MIN_FILTER,V[U.minFilter]),U.compareFunction&&(n.texParameteri(k,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(k,n.TEXTURE_COMPARE_FUNC,G[U.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(U.magFilter===Sn||U.minFilter!==Jo&&U.minFilter!==Mr||U.type===qn&&e.has("OES_texture_float_linear")===!1)return;if(U.anisotropy>1||i.get(U).__currentAnisotropy){const Y=e.get("EXT_texture_filter_anisotropic");n.texParameterf(k,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(U.anisotropy,r.getMaxAnisotropy())),i.get(U).__currentAnisotropy=U.anisotropy}}}function ue(k,U){let Y=!1;k.__webglInit===void 0&&(k.__webglInit=!0,U.addEventListener("dispose",A));const te=U.source;let he=h.get(te);he===void 0&&(he={},h.set(te,he));const se=P(U);if(se!==k.__cacheKey){he[se]===void 0&&(he[se]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),he[se].usedTimes++;const ke=he[k.__cacheKey];ke!==void 0&&(he[k.__cacheKey].usedTimes--,ke.usedTimes===0&&y(U)),k.__cacheKey=se,k.__webglTexture=he[se].texture}return Y}function Se(k,U,Y){return Math.floor(Math.floor(k/Y)/U)}function j(k,U,Y,te){const se=k.updateRanges;if(se.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,U.width,U.height,Y,te,U.data);else{se.sort((pe,Ae)=>pe.start-Ae.start);let ke=0;for(let pe=1;pe<se.length;pe++){const Ae=se[ke],Ge=se[pe],Be=Ae.start+Ae.count,Ce=Se(Ge.start,U.width,4),Ye=Se(Ae.start,U.width,4);Ge.start<=Be+1&&Ce===Ye&&Se(Ge.start+Ge.count-1,U.width,4)===Ce?Ae.count=Math.max(Ae.count,Ge.start+Ge.count-Ae.start):(++ke,se[ke]=Ge)}se.length=ke+1;const Me=n.getParameter(n.UNPACK_ROW_LENGTH),Ne=n.getParameter(n.UNPACK_SKIP_PIXELS),Fe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,U.width);for(let pe=0,Ae=se.length;pe<Ae;pe++){const Ge=se[pe],Be=Math.floor(Ge.start/4),Ce=Math.ceil(Ge.count/4),Ye=Be%U.width,X=Math.floor(Be/U.width),_e=Ce,be=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ye),n.pixelStorei(n.UNPACK_SKIP_ROWS,X),t.texSubImage2D(n.TEXTURE_2D,0,Ye,X,_e,be,Y,te,U.data)}k.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Me),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ne),n.pixelStorei(n.UNPACK_SKIP_ROWS,Fe)}}function W(k,U,Y){let te=n.TEXTURE_2D;(U.isDataArrayTexture||U.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),U.isData3DTexture&&(te=n.TEXTURE_3D);const he=ue(k,U),se=U.source;t.bindTexture(te,k.__webglTexture,n.TEXTURE0+Y);const ke=i.get(se);if(se.version!==ke.__version||he===!0){t.activeTexture(n.TEXTURE0+Y);const Me=it.getPrimaries(it.workingColorSpace),Ne=U.colorSpace===Wi?null:it.getPrimaries(U.colorSpace),Fe=U.colorSpace===Wi||Me===Ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,U.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,U.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let pe=v(U.image,!1,r.maxTextureSize);pe=We(U,pe);const Ae=s.convert(U.format,U.colorSpace),Ge=s.convert(U.type);let Be=S(U.internalFormat,Ae,Ge,U.colorSpace,U.isVideoTexture);K(te,U);let Ce;const Ye=U.mipmaps,X=U.isVideoTexture!==!0,_e=ke.__version===void 0||he===!0,be=se.dataReady,Ie=E(U,pe);if(U.isDepthTexture)Be=T(U.format===wo,U.type),_e&&(X?t.texStorage2D(n.TEXTURE_2D,1,Be,pe.width,pe.height):t.texImage2D(n.TEXTURE_2D,0,Be,pe.width,pe.height,0,Ae,Ge,null));else if(U.isDataTexture)if(Ye.length>0){X&&_e&&t.texStorage2D(n.TEXTURE_2D,Ie,Be,Ye[0].width,Ye[0].height);for(let me=0,le=Ye.length;me<le;me++)Ce=Ye[me],X?be&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,Ce.width,Ce.height,Ae,Ge,Ce.data):t.texImage2D(n.TEXTURE_2D,me,Be,Ce.width,Ce.height,0,Ae,Ge,Ce.data);U.generateMipmaps=!1}else X?(_e&&t.texStorage2D(n.TEXTURE_2D,Ie,Be,pe.width,pe.height),be&&j(U,pe,Ae,Ge)):t.texImage2D(n.TEXTURE_2D,0,Be,pe.width,pe.height,0,Ae,Ge,pe.data);else if(U.isCompressedTexture)if(U.isCompressedArrayTexture){X&&_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ie,Be,Ye[0].width,Ye[0].height,pe.depth);for(let me=0,le=Ye.length;me<le;me++)if(Ce=Ye[me],U.format!==Nn)if(Ae!==null)if(X){if(be)if(U.layerUpdates.size>0){const Oe=If(Ce.width,Ce.height,U.format,U.type);for(const qe of U.layerUpdates){const ft=Ce.data.subarray(qe*Oe/Ce.data.BYTES_PER_ELEMENT,(qe+1)*Oe/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,qe,Ce.width,Ce.height,1,Ae,ft)}U.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,Ce.width,Ce.height,pe.depth,Ae,Ce.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,me,Be,Ce.width,Ce.height,pe.depth,0,Ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?be&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,Ce.width,Ce.height,pe.depth,Ae,Ge,Ce.data):t.texImage3D(n.TEXTURE_2D_ARRAY,me,Be,Ce.width,Ce.height,pe.depth,0,Ae,Ge,Ce.data)}else{X&&_e&&t.texStorage2D(n.TEXTURE_2D,Ie,Be,Ye[0].width,Ye[0].height);for(let me=0,le=Ye.length;me<le;me++)Ce=Ye[me],U.format!==Nn?Ae!==null?X?be&&t.compressedTexSubImage2D(n.TEXTURE_2D,me,0,0,Ce.width,Ce.height,Ae,Ce.data):t.compressedTexImage2D(n.TEXTURE_2D,me,Be,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?be&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,Ce.width,Ce.height,Ae,Ge,Ce.data):t.texImage2D(n.TEXTURE_2D,me,Be,Ce.width,Ce.height,0,Ae,Ge,Ce.data)}else if(U.isDataArrayTexture)if(X){if(_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ie,Be,pe.width,pe.height,pe.depth),be)if(U.layerUpdates.size>0){const me=If(pe.width,pe.height,U.format,U.type);for(const le of U.layerUpdates){const Oe=pe.data.subarray(le*me/pe.data.BYTES_PER_ELEMENT,(le+1)*me/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,le,pe.width,pe.height,1,Ae,Ge,Oe)}U.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Ae,Ge,pe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Be,pe.width,pe.height,pe.depth,0,Ae,Ge,pe.data);else if(U.isData3DTexture)X?(_e&&t.texStorage3D(n.TEXTURE_3D,Ie,Be,pe.width,pe.height,pe.depth),be&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Ae,Ge,pe.data)):t.texImage3D(n.TEXTURE_3D,0,Be,pe.width,pe.height,pe.depth,0,Ae,Ge,pe.data);else if(U.isFramebufferTexture){if(_e)if(X)t.texStorage2D(n.TEXTURE_2D,Ie,Be,pe.width,pe.height);else{let me=pe.width,le=pe.height;for(let Oe=0;Oe<Ie;Oe++)t.texImage2D(n.TEXTURE_2D,Oe,Be,me,le,0,Ae,Ge,null),me>>=1,le>>=1}}else if(Ye.length>0){if(X&&_e){const me=$e(Ye[0]);t.texStorage2D(n.TEXTURE_2D,Ie,Be,me.width,me.height)}for(let me=0,le=Ye.length;me<le;me++)Ce=Ye[me],X?be&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,Ae,Ge,Ce):t.texImage2D(n.TEXTURE_2D,me,Be,Ae,Ge,Ce);U.generateMipmaps=!1}else if(X){if(_e){const me=$e(pe);t.texStorage2D(n.TEXTURE_2D,Ie,Be,me.width,me.height)}be&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ae,Ge,pe)}else t.texImage2D(n.TEXTURE_2D,0,Be,Ae,Ge,pe);g(U)&&p(te),ke.__version=se.version,U.onUpdate&&U.onUpdate(U)}k.__version=U.version}function z(k,U,Y){if(U.image.length!==6)return;const te=ue(k,U),he=U.source;t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+Y);const se=i.get(he);if(he.version!==se.__version||te===!0){t.activeTexture(n.TEXTURE0+Y);const ke=it.getPrimaries(it.workingColorSpace),Me=U.colorSpace===Wi?null:it.getPrimaries(U.colorSpace),Ne=U.colorSpace===Wi||ke===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,U.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,U.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);const Fe=U.isCompressedTexture||U.image[0].isCompressedTexture,pe=U.image[0]&&U.image[0].isDataTexture,Ae=[];for(let le=0;le<6;le++)!Fe&&!pe?Ae[le]=v(U.image[le],!0,r.maxCubemapSize):Ae[le]=pe?U.image[le].image:U.image[le],Ae[le]=We(U,Ae[le]);const Ge=Ae[0],Be=s.convert(U.format,U.colorSpace),Ce=s.convert(U.type),Ye=S(U.internalFormat,Be,Ce,U.colorSpace),X=U.isVideoTexture!==!0,_e=se.__version===void 0||te===!0,be=he.dataReady;let Ie=E(U,Ge);K(n.TEXTURE_CUBE_MAP,U);let me;if(Fe){X&&_e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,Ye,Ge.width,Ge.height);for(let le=0;le<6;le++){me=Ae[le].mipmaps;for(let Oe=0;Oe<me.length;Oe++){const qe=me[Oe];U.format!==Nn?Be!==null?X?be&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Oe,0,0,qe.width,qe.height,Be,qe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Oe,Ye,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Oe,0,0,qe.width,qe.height,Be,Ce,qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Oe,Ye,qe.width,qe.height,0,Be,Ce,qe.data)}}}else{if(me=U.mipmaps,X&&_e){me.length>0&&Ie++;const le=$e(Ae[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,Ye,le.width,le.height)}for(let le=0;le<6;le++)if(pe){X?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Ae[le].width,Ae[le].height,Be,Ce,Ae[le].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Ye,Ae[le].width,Ae[le].height,0,Be,Ce,Ae[le].data);for(let Oe=0;Oe<me.length;Oe++){const ft=me[Oe].image[le].image;X?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Oe+1,0,0,ft.width,ft.height,Be,Ce,ft.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Oe+1,Ye,ft.width,ft.height,0,Be,Ce,ft.data)}}else{X?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Be,Ce,Ae[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Ye,Be,Ce,Ae[le]);for(let Oe=0;Oe<me.length;Oe++){const qe=me[Oe];X?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Oe+1,0,0,Be,Ce,qe.image[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Oe+1,Ye,Be,Ce,qe.image[le])}}}g(U)&&p(n.TEXTURE_CUBE_MAP),se.__version=he.version,U.onUpdate&&U.onUpdate(U)}k.__version=U.version}function J(k,U,Y,te,he,se){const ke=s.convert(Y.format,Y.colorSpace),Me=s.convert(Y.type),Ne=S(Y.internalFormat,ke,Me,Y.colorSpace),Fe=i.get(U),pe=i.get(Y);if(pe.__renderTarget=U,!Fe.__hasExternalTextures){const Ae=Math.max(1,U.width>>se),Ge=Math.max(1,U.height>>se);he===n.TEXTURE_3D||he===n.TEXTURE_2D_ARRAY?t.texImage3D(he,se,Ne,Ae,Ge,U.depth,0,ke,Me,null):t.texImage2D(he,se,Ne,Ae,Ge,0,ke,Me,null)}t.bindFramebuffer(n.FRAMEBUFFER,k),de(U)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,he,pe.__webglTexture,0,ve(U)):(he===n.TEXTURE_2D||he>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,he,pe.__webglTexture,se),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(k,U,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,k),U.depthBuffer){const te=U.depthTexture,he=te&&te.isDepthTexture?te.type:null,se=T(U.stencilBuffer,he),ke=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=ve(U);de(U)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me,se,U.width,U.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me,se,U.width,U.height):n.renderbufferStorage(n.RENDERBUFFER,se,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ke,n.RENDERBUFFER,k)}else{const te=U.textures;for(let he=0;he<te.length;he++){const se=te[he],ke=s.convert(se.format,se.colorSpace),Me=s.convert(se.type),Ne=S(se.internalFormat,ke,Me,se.colorSpace),Fe=ve(U);Y&&de(U)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe,Ne,U.width,U.height):de(U)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Fe,Ne,U.width,U.height):n.renderbufferStorage(n.RENDERBUFFER,Ne,U.width,U.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function fe(k,U){if(U&&U.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,k),!(U.depthTexture&&U.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const te=i.get(U.depthTexture);te.__renderTarget=U,(!te.__webglTexture||U.depthTexture.image.width!==U.width||U.depthTexture.image.height!==U.height)&&(U.depthTexture.image.width=U.width,U.depthTexture.image.height=U.height,U.depthTexture.needsUpdate=!0),N(U.depthTexture,0);const he=te.__webglTexture,se=ve(U);if(U.depthTexture.format===Co)de(U)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,he,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,he,0);else if(U.depthTexture.format===wo)de(U)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,he,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,he,0);else throw new Error("Unknown depthTexture format")}function ae(k){const U=i.get(k),Y=k.isWebGLCubeRenderTarget===!0;if(U.__boundDepthTexture!==k.depthTexture){const te=k.depthTexture;if(U.__depthDisposeCallback&&U.__depthDisposeCallback(),te){const he=()=>{delete U.__boundDepthTexture,delete U.__depthDisposeCallback,te.removeEventListener("dispose",he)};te.addEventListener("dispose",he),U.__depthDisposeCallback=he}U.__boundDepthTexture=te}if(k.depthTexture&&!U.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");const te=k.texture.mipmaps;te&&te.length>0?fe(U.__webglFramebuffer[0],k):fe(U.__webglFramebuffer,k)}else if(Y){U.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,U.__webglFramebuffer[te]),U.__webglDepthbuffer[te]===void 0)U.__webglDepthbuffer[te]=n.createRenderbuffer(),ce(U.__webglDepthbuffer[te],k,!1);else{const he=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=U.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,se)}}else{const te=k.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(n.FRAMEBUFFER,U.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,U.__webglFramebuffer),U.__webglDepthbuffer===void 0)U.__webglDepthbuffer=n.createRenderbuffer(),ce(U.__webglDepthbuffer,k,!1);else{const he=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=U.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,se)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ee(k,U,Y){const te=i.get(k);U!==void 0&&J(te.__webglFramebuffer,k,k.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&ae(k)}function B(k){const U=k.texture,Y=i.get(k),te=i.get(U);k.addEventListener("dispose",L);const he=k.textures,se=k.isWebGLCubeRenderTarget===!0,ke=he.length>1;if(ke||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=U.version,o.memory.textures++),se){Y.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(U.mipmaps&&U.mipmaps.length>0){Y.__webglFramebuffer[Me]=[];for(let Ne=0;Ne<U.mipmaps.length;Ne++)Y.__webglFramebuffer[Me][Ne]=n.createFramebuffer()}else Y.__webglFramebuffer[Me]=n.createFramebuffer()}else{if(U.mipmaps&&U.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Me=0;Me<U.mipmaps.length;Me++)Y.__webglFramebuffer[Me]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(ke)for(let Me=0,Ne=he.length;Me<Ne;Me++){const Fe=i.get(he[Me]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=n.createTexture(),o.memory.textures++)}if(k.samples>0&&de(k)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Me=0;Me<he.length;Me++){const Ne=he[Me];Y.__webglColorRenderbuffer[Me]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[Me]);const Fe=s.convert(Ne.format,Ne.colorSpace),pe=s.convert(Ne.type),Ae=S(Ne.internalFormat,Fe,pe,Ne.colorSpace,k.isXRRenderTarget===!0),Ge=ve(k);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ge,Ae,k.width,k.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,Y.__webglColorRenderbuffer[Me])}n.bindRenderbuffer(n.RENDERBUFFER,null),k.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),ce(Y.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(se){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),K(n.TEXTURE_CUBE_MAP,U);for(let Me=0;Me<6;Me++)if(U.mipmaps&&U.mipmaps.length>0)for(let Ne=0;Ne<U.mipmaps.length;Ne++)J(Y.__webglFramebuffer[Me][Ne],k,U,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ne);else J(Y.__webglFramebuffer[Me],k,U,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);g(U)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ke){for(let Me=0,Ne=he.length;Me<Ne;Me++){const Fe=he[Me],pe=i.get(Fe);let Ae=n.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(Ae=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ae,pe.__webglTexture),K(Ae,Fe),J(Y.__webglFramebuffer,k,Fe,n.COLOR_ATTACHMENT0+Me,Ae,0),g(Fe)&&p(Ae)}t.unbindTexture()}else{let Me=n.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(Me=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Me,te.__webglTexture),K(Me,U),U.mipmaps&&U.mipmaps.length>0)for(let Ne=0;Ne<U.mipmaps.length;Ne++)J(Y.__webglFramebuffer[Ne],k,U,n.COLOR_ATTACHMENT0,Me,Ne);else J(Y.__webglFramebuffer,k,U,n.COLOR_ATTACHMENT0,Me,0);g(U)&&p(Me),t.unbindTexture()}k.depthBuffer&&ae(k)}function ne(k){const U=k.textures;for(let Y=0,te=U.length;Y<te;Y++){const he=U[Y];if(g(he)){const se=w(k),ke=i.get(he).__webglTexture;t.bindTexture(se,ke),p(se),t.unbindTexture()}}}const ie=[],re=[];function oe(k){if(k.samples>0){if(de(k)===!1){const U=k.textures,Y=k.width,te=k.height;let he=n.COLOR_BUFFER_BIT;const se=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ke=i.get(k),Me=U.length>1;if(Me)for(let Fe=0;Fe<U.length;Fe++)t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ke.__webglMultisampledFramebuffer);const Ne=k.texture.mipmaps;Ne&&Ne.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ke.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let Fe=0;Fe<U.length;Fe++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(he|=n.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(he|=n.STENCIL_BUFFER_BIT)),Me){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ke.__webglColorRenderbuffer[Fe]);const pe=i.get(U[Fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,pe,0)}n.blitFramebuffer(0,0,Y,te,0,0,Y,te,he,n.NEAREST),l===!0&&(ie.length=0,re.length=0,ie.push(n.COLOR_ATTACHMENT0+Fe),k.depthBuffer&&k.resolveDepthBuffer===!1&&(ie.push(se),re.push(se),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,re)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ie))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Me)for(let Fe=0;Fe<U.length;Fe++){t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.RENDERBUFFER,ke.__webglColorRenderbuffer[Fe]);const pe=i.get(U[Fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.TEXTURE_2D,pe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ke.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&l){const U=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[U])}}}function ve(k){return Math.min(r.maxSamples,k.samples)}function de(k){const U=i.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&U.__useRenderToTexture!==!1}function ye(k){const U=o.render.frame;u.get(k)!==U&&(u.set(k,U),k.update())}function We(k,U){const Y=k.colorSpace,te=k.format,he=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||Y!==Rs&&Y!==Wi&&(it.getTransfer(Y)===lt?(te!==Nn||he!==fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),U}function $e(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=C,this.resetTextureUnits=m,this.setTexture2D=N,this.setTexture2DArray=b,this.setTexture3D=I,this.setTextureCube=D,this.rebindTextures=Ee,this.setupRenderTarget=B,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=J,this.useMultisampledRTT=de}function qy(n,e){function t(i,r=Wi){let s;const o=it.getTransfer(r);if(i===fi)return n.UNSIGNED_BYTE;if(i===J0)return n.UNSIGNED_SHORT_4_4_4_4;if(i===K0)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Nh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Fh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Dh)return n.BYTE;if(i===Uh)return n.SHORT;if(i===Eo)return n.UNSIGNED_SHORT;if(i===Y0)return n.INT;if(i===Cr)return n.UNSIGNED_INT;if(i===qn)return n.FLOAT;if(i===zo)return n.HALF_FLOAT;if(i===Oh)return n.ALPHA;if(i===kh)return n.RGB;if(i===Nn)return n.RGBA;if(i===Co)return n.DEPTH_COMPONENT;if(i===wo)return n.DEPTH_STENCIL;if(i===Z0)return n.RED;if(i===Q0)return n.RED_INTEGER;if(i===Bh)return n.RG;if(i===eu)return n.RG_INTEGER;if(i===tu)return n.RGBA_INTEGER;if(i===ka||i===Ba||i===za||i===Va)if(o===lt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ka)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ba)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===za)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Va)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ka)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ba)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===za)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Va)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Gl||i===Wl||i===Xl||i===$l)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Gl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Xl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$l)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===jl||i===ql||i===Yl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===jl||i===ql)return o===lt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Yl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Jl||i===Kl||i===Zl||i===Ql||i===e0||i===t0||i===n0||i===i0||i===r0||i===s0||i===o0||i===a0||i===c0||i===l0)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Jl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Kl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ql)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===e0)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===t0)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===n0)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===i0)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===r0)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===s0)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===o0)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===a0)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===c0)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===l0)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===u0||i===f0||i===h0)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===u0)return o===lt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===f0)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===h0)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===d0||i===p0||i===m0||i===g0)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===d0)return s.COMPRESSED_RED_RGTC1_EXT;if(i===p0)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===m0)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===g0)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===To?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Yy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jy=`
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

}`;class Ky{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new td(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new un({vertexShader:Yy,fragmentShader:Jy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yt(new di(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Zy extends Ns{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,_=null;const v=typeof XRWebGLBinding<"u",g=new Ky,p={},w=t.getContextAttributes();let S=null,T=null;const E=[],A=[],L=new xe;let x=null;const y=new xn;y.viewport=new mt;const M=new xn;M.viewport=new mt;const R=[y,M],m=new x1;let C=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let z=E[W];return z===void 0&&(z=new qc,E[W]=z),z.getTargetRaySpace()},this.getControllerGrip=function(W){let z=E[W];return z===void 0&&(z=new qc,E[W]=z),z.getGripSpace()},this.getHand=function(W){let z=E[W];return z===void 0&&(z=new qc,E[W]=z),z.getHandSpace()};function N(W){const z=A.indexOf(W.inputSource);if(z===-1)return;const J=E[z];J!==void 0&&(J.update(W.inputSource,W.frame,c||o),J.dispatchEvent({type:W.type,data:W.inputSource}))}function b(){r.removeEventListener("select",N),r.removeEventListener("selectstart",N),r.removeEventListener("selectend",N),r.removeEventListener("squeeze",N),r.removeEventListener("squeezestart",N),r.removeEventListener("squeezeend",N),r.removeEventListener("end",b),r.removeEventListener("inputsourceschange",I);for(let W=0;W<E.length;W++){const z=A[W];z!==null&&(A[W]=null,E[W].disconnect(z))}C=null,P=null,g.reset();for(const W in p)delete p[W];e.setRenderTarget(S),d=null,h=null,f=null,r=null,T=null,j.stop(),i.isPresenting=!1,e.setPixelRatio(x),e.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",N),r.addEventListener("selectstart",N),r.addEventListener("selectend",N),r.addEventListener("squeeze",N),r.addEventListener("squeezestart",N),r.addEventListener("squeezeend",N),r.addEventListener("end",b),r.addEventListener("inputsourceschange",I),w.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(L),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,ce=null,fe=null;w.depth&&(fe=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=w.stencil?wo:Co,ce=w.stencil?To:Cr);const ae={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(ae),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),T=new wr(h.textureWidth,h.textureHeight,{format:Nn,type:fi,depthTexture:new ed(h.textureWidth,h.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const J={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,J),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),T=new wr(d.framebufferWidth,d.framebufferHeight,{format:Nn,type:fi,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),j.setContext(r),j.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function I(W){for(let z=0;z<W.removed.length;z++){const J=W.removed[z],ce=A.indexOf(J);ce>=0&&(A[ce]=null,E[ce].disconnect(J))}for(let z=0;z<W.added.length;z++){const J=W.added[z];let ce=A.indexOf(J);if(ce===-1){for(let ae=0;ae<E.length;ae++)if(ae>=A.length){A.push(J),ce=ae;break}else if(A[ae]===null){A[ae]=J,ce=ae;break}if(ce===-1)break}const fe=E[ce];fe&&fe.connect(J)}}const D=new H,O=new H;function V(W,z,J){D.setFromMatrixPosition(z.matrixWorld),O.setFromMatrixPosition(J.matrixWorld);const ce=D.distanceTo(O),fe=z.projectionMatrix.elements,ae=J.projectionMatrix.elements,Ee=fe[14]/(fe[10]-1),B=fe[14]/(fe[10]+1),ne=(fe[9]+1)/fe[5],ie=(fe[9]-1)/fe[5],re=(fe[8]-1)/fe[0],oe=(ae[8]+1)/ae[0],ve=Ee*re,de=Ee*oe,ye=ce/(-re+oe),We=ye*-re;if(z.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(We),W.translateZ(ye),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),fe[10]===-1)W.projectionMatrix.copy(z.projectionMatrix),W.projectionMatrixInverse.copy(z.projectionMatrixInverse);else{const $e=Ee+ye,k=B+ye,U=ve-We,Y=de+(ce-We),te=ne*B/k*$e,he=ie*B/k*$e;W.projectionMatrix.makePerspective(U,Y,te,he,$e,k),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function G(W,z){z===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(z.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;let z=W.near,J=W.far;g.texture!==null&&(g.depthNear>0&&(z=g.depthNear),g.depthFar>0&&(J=g.depthFar)),m.near=M.near=y.near=z,m.far=M.far=y.far=J,(C!==m.near||P!==m.far)&&(r.updateRenderState({depthNear:m.near,depthFar:m.far}),C=m.near,P=m.far),m.layers.mask=W.layers.mask|6,y.layers.mask=m.layers.mask&3,M.layers.mask=m.layers.mask&5;const ce=W.parent,fe=m.cameras;G(m,ce);for(let ae=0;ae<fe.length;ae++)G(fe[ae],ce);fe.length===2?V(m,y,M):m.projectionMatrix.copy(y.projectionMatrix),K(W,m,ce)};function K(W,z,J){J===null?W.matrix.copy(z.matrixWorld):(W.matrix.copy(J.matrixWorld),W.matrix.invert(),W.matrix.multiply(z.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(z.projectionMatrix),W.projectionMatrixInverse.copy(z.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Ao*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return m},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(W){l=W,h!==null&&(h.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(m)},this.getCameraTexture=function(W){return p[W]};let ue=null;function Se(W,z){if(u=z.getViewerPose(c||o),_=z,u!==null){const J=u.views;d!==null&&(e.setRenderTargetFramebuffer(T,d.framebuffer),e.setRenderTarget(T));let ce=!1;J.length!==m.cameras.length&&(m.cameras.length=0,ce=!0);for(let B=0;B<J.length;B++){const ne=J[B];let ie=null;if(d!==null)ie=d.getViewport(ne);else{const oe=f.getViewSubImage(h,ne);ie=oe.viewport,B===0&&(e.setRenderTargetTextures(T,oe.colorTexture,oe.depthStencilTexture),e.setRenderTarget(T))}let re=R[B];re===void 0&&(re=new xn,re.layers.enable(B),re.viewport=new mt,R[B]=re),re.matrix.fromArray(ne.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(ne.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(ie.x,ie.y,ie.width,ie.height),B===0&&(m.matrix.copy(re.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale)),ce===!0&&m.cameras.push(re)}const fe=r.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){f=i.getBinding();const B=f.getDepthInformation(J[0]);B&&B.isValid&&B.texture&&g.init(B,r.renderState)}if(fe&&fe.includes("camera-access")&&v){e.state.unbindTexture(),f=i.getBinding();for(let B=0;B<J.length;B++){const ne=J[B].camera;if(ne){let ie=p[ne];ie||(ie=new td,p[ne]=ie);const re=f.getCameraImage(ne);ie.sourceTexture=re}}}}for(let J=0;J<E.length;J++){const ce=A[J],fe=E[J];ce!==null&&fe!==void 0&&fe.update(ce,z,c||o)}ue&&ue(W,z),z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:z}),_=null}const j=new md;j.setAnimationLoop(Se),this.setAnimationLoop=function(W){ue=W},this.dispose=function(){}}}const fr=new Nt,Qy=new je;function eM(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,$h(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,w,S,T){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),f(g,p)):p.isMeshPhongMaterial?(s(g,p),u(g,p)):p.isMeshStandardMaterial?(s(g,p),h(g,p),p.isMeshPhysicalMaterial&&d(g,p,T)):p.isMeshMatcapMaterial?(s(g,p),_(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),v(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,w,S):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Zt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Zt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const w=e.get(p),S=w.envMap,T=w.envMapRotation;S&&(g.envMap.value=S,fr.copy(T),fr.x*=-1,fr.y*=-1,fr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(fr.y*=-1,fr.z*=-1),g.envMapRotation.value.setFromMatrix4(Qy.makeRotationFromEuler(fr)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,w,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*w,g.scale.value=S*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,w){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Zt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const w=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function tM(n,e,t,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,S){const T=S.program;i.uniformBlockBinding(w,T)}function c(w,S){let T=r[w.id];T===void 0&&(_(w),T=u(w),r[w.id]=T,w.addEventListener("dispose",g));const E=S.program;i.updateUBOMapping(w,E);const A=e.render.frame;s[w.id]!==A&&(h(w),s[w.id]=A)}function u(w){const S=f();w.__bindingPointIndex=S;const T=n.createBuffer(),E=w.__size,A=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,E,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,T),T}function f(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(w){const S=r[w.id],T=w.uniforms,E=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let A=0,L=T.length;A<L;A++){const x=Array.isArray(T[A])?T[A]:[T[A]];for(let y=0,M=x.length;y<M;y++){const R=x[y];if(d(R,A,y,E)===!0){const m=R.__offset,C=Array.isArray(R.value)?R.value:[R.value];let P=0;for(let N=0;N<C.length;N++){const b=C[N],I=v(b);typeof b=="number"||typeof b=="boolean"?(R.__data[0]=b,n.bufferSubData(n.UNIFORM_BUFFER,m+P,R.__data)):b.isMatrix3?(R.__data[0]=b.elements[0],R.__data[1]=b.elements[1],R.__data[2]=b.elements[2],R.__data[3]=0,R.__data[4]=b.elements[3],R.__data[5]=b.elements[4],R.__data[6]=b.elements[5],R.__data[7]=0,R.__data[8]=b.elements[6],R.__data[9]=b.elements[7],R.__data[10]=b.elements[8],R.__data[11]=0):(b.toArray(R.__data,P),P+=I.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,m,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(w,S,T,E){const A=w.value,L=S+"_"+T;if(E[L]===void 0)return typeof A=="number"||typeof A=="boolean"?E[L]=A:E[L]=A.clone(),!0;{const x=E[L];if(typeof A=="number"||typeof A=="boolean"){if(x!==A)return E[L]=A,!0}else if(x.equals(A)===!1)return x.copy(A),!0}return!1}function _(w){const S=w.uniforms;let T=0;const E=16;for(let L=0,x=S.length;L<x;L++){const y=Array.isArray(S[L])?S[L]:[S[L]];for(let M=0,R=y.length;M<R;M++){const m=y[M],C=Array.isArray(m.value)?m.value:[m.value];for(let P=0,N=C.length;P<N;P++){const b=C[P],I=v(b),D=T%E,O=D%I.boundary,V=D+O;T+=O,V!==0&&E-V<I.storage&&(T+=E-V),m.__data=new Float32Array(I.storage/Float32Array.BYTES_PER_ELEMENT),m.__offset=T,T+=I.storage}}}const A=T%E;return A>0&&(T+=E-A),w.__size=T,w.__cache={},this}function v(w){const S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=48,S.storage=48):w.isMatrix4?(S.boundary=64,S.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),S}function g(w){const S=w.target;S.removeEventListener("dispose",g);const T=o.indexOf(S.__bindingPointIndex);o.splice(T,1),n.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function p(){for(const w in r)n.deleteBuffer(r[w]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}class nM{constructor(e={}){const{canvas:t=ig(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const _=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const w=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let E=!1;this._outputColorSpace=Kt;let A=0,L=0,x=null,y=-1,M=null;const R=new mt,m=new mt;let C=null;const P=new De(0);let N=0,b=t.width,I=t.height,D=1,O=null,V=null;const G=new mt(0,0,b,I),K=new mt(0,0,b,I);let ue=!1;const Se=new au;let j=!1,W=!1;const z=new je,J=new H,ce=new mt,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ae=!1;function Ee(){return x===null?D:1}let B=i;function ne(F,$){return t.getContext(F,$)}try{const F={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${$0}`),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",me,!1),B===null){const $="webgl2";if(B=ne($,F),B===null)throw ne($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let ie,re,oe,ve,de,ye,We,$e,k,U,Y,te,he,se,ke,Me,Ne,Fe,pe,Ae,Ge,Be,Ce,Ye;function X(){ie=new hx(B),ie.init(),Be=new qy(B,ie),re=new sx(B,ie,e,Be),oe=new $y(B,ie),re.reversedDepthBuffer&&h&&oe.buffers.depth.setReversed(!0),ve=new mx(B),de=new Dy,ye=new jy(B,ie,oe,de,re,Be,ve),We=new ax(T),$e=new fx(T),k=new M1(B),Ce=new ix(B,k),U=new dx(B,k,ve,Ce),Y=new _x(B,U,k,ve),pe=new gx(B,re,ye),Me=new ox(de),te=new Ly(T,We,$e,ie,re,Ce,Me),he=new eM(T,de),se=new Ny,ke=new Vy(ie),Fe=new nx(T,We,$e,oe,Y,d,l),Ne=new Wy(T,Y,re),Ye=new tM(B,ve,re,oe),Ae=new rx(B,ie,ve),Ge=new px(B,ie,ve),ve.programs=te.programs,T.capabilities=re,T.extensions=ie,T.properties=de,T.renderLists=se,T.shadowMap=Ne,T.state=oe,T.info=ve}X();const _e=new Zy(T,B);this.xr=_e,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const F=ie.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){const F=ie.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(F){F!==void 0&&(D=F,this.setSize(b,I,!1))},this.getSize=function(F){return F.set(b,I)},this.setSize=function(F,$,Z=!0){if(_e.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}b=F,I=$,t.width=Math.floor(F*D),t.height=Math.floor($*D),Z===!0&&(t.style.width=F+"px",t.style.height=$+"px"),this.setViewport(0,0,F,$)},this.getDrawingBufferSize=function(F){return F.set(b*D,I*D).floor()},this.setDrawingBufferSize=function(F,$,Z){b=F,I=$,D=Z,t.width=Math.floor(F*Z),t.height=Math.floor($*Z),this.setViewport(0,0,F,$)},this.getCurrentViewport=function(F){return F.copy(R)},this.getViewport=function(F){return F.copy(G)},this.setViewport=function(F,$,Z,Q){F.isVector4?G.set(F.x,F.y,F.z,F.w):G.set(F,$,Z,Q),oe.viewport(R.copy(G).multiplyScalar(D).round())},this.getScissor=function(F){return F.copy(K)},this.setScissor=function(F,$,Z,Q){F.isVector4?K.set(F.x,F.y,F.z,F.w):K.set(F,$,Z,Q),oe.scissor(m.copy(K).multiplyScalar(D).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(F){oe.setScissorTest(ue=F)},this.setOpaqueSort=function(F){O=F},this.setTransparentSort=function(F){V=F},this.getClearColor=function(F){return F.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(F=!0,$=!0,Z=!0){let Q=0;if(F){let q=!1;if(x!==null){const ge=x.texture.format;q=ge===tu||ge===eu||ge===Q0}if(q){const ge=x.texture.type,we=ge===fi||ge===Cr||ge===Eo||ge===To||ge===J0||ge===K0,Ue=Fe.getClearColor(),Re=Fe.getClearAlpha(),He=Ue.r,Xe=Ue.g,ze=Ue.b;we?(_[0]=He,_[1]=Xe,_[2]=ze,_[3]=Re,B.clearBufferuiv(B.COLOR,0,_)):(v[0]=He,v[1]=Xe,v[2]=ze,v[3]=Re,B.clearBufferiv(B.COLOR,0,v))}else Q|=B.COLOR_BUFFER_BIT}$&&(Q|=B.DEPTH_BUFFER_BIT),Z&&(Q|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Fe.dispose(),se.dispose(),ke.dispose(),de.dispose(),We.dispose(),$e.dispose(),Y.dispose(),Ce.dispose(),Ye.dispose(),te.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",Zn),_e.removeEventListener("sessionend",Du),rr.stop()};function be(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Ie(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const F=ve.autoReset,$=Ne.enabled,Z=Ne.autoUpdate,Q=Ne.needsUpdate,q=Ne.type;X(),ve.autoReset=F,Ne.enabled=$,Ne.autoUpdate=Z,Ne.needsUpdate=Q,Ne.type=q}function me(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function le(F){const $=F.target;$.removeEventListener("dispose",le),Oe($)}function Oe(F){qe(F),de.remove(F)}function qe(F){const $=de.get(F).programs;$!==void 0&&($.forEach(function(Z){te.releaseProgram(Z)}),F.isShaderMaterial&&te.releaseShaderCache(F))}this.renderBufferDirect=function(F,$,Z,Q,q,ge){$===null&&($=fe);const we=q.isMesh&&q.matrixWorld.determinant()<0,Ue=Hp(F,$,Z,Q,q);oe.setMaterial(Q,we);let Re=Z.index,He=1;if(Q.wireframe===!0){if(Re=U.getWireframeAttribute(Z),Re===void 0)return;He=2}const Xe=Z.drawRange,ze=Z.attributes.position;let Qe=Xe.start*He,ct=(Xe.start+Xe.count)*He;ge!==null&&(Qe=Math.max(Qe,ge.start*He),ct=Math.min(ct,(ge.start+ge.count)*He)),Re!==null?(Qe=Math.max(Qe,0),ct=Math.min(ct,Re.count)):ze!=null&&(Qe=Math.max(Qe,0),ct=Math.min(ct,ze.count));const St=ct-Qe;if(St<0||St===1/0)return;Ce.setup(q,Q,Ue,Z,Re);let ht,ut=Ae;if(Re!==null&&(ht=k.get(Re),ut=Ge,ut.setIndex(ht)),q.isMesh)Q.wireframe===!0?(oe.setLineWidth(Q.wireframeLinewidth*Ee()),ut.setMode(B.LINES)):ut.setMode(B.TRIANGLES);else if(q.isLine){let Ve=Q.linewidth;Ve===void 0&&(Ve=1),oe.setLineWidth(Ve*Ee()),q.isLineSegments?ut.setMode(B.LINES):q.isLineLoop?ut.setMode(B.LINE_LOOP):ut.setMode(B.LINE_STRIP)}else q.isPoints?ut.setMode(B.POINTS):q.isSprite&&ut.setMode(B.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Ro("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ut.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(ie.get("WEBGL_multi_draw"))ut.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Ve=q._multiDrawStarts,_t=q._multiDrawCounts,nt=q._multiDrawCount,fn=Re?k.get(Re).bytesPerElement:1,Br=de.get(Q).currentProgram.getUniforms();for(let hn=0;hn<nt;hn++)Br.setValue(B,"_gl_DrawID",hn),ut.render(Ve[hn]/fn,_t[hn])}else if(q.isInstancedMesh)ut.renderInstances(Qe,St,q.count);else if(Z.isInstancedBufferGeometry){const Ve=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,_t=Math.min(Z.instanceCount,Ve);ut.renderInstances(Qe,St,_t)}else ut.render(Qe,St)};function ft(F,$,Z){F.transparent===!0&&F.side===ln&&F.forceSinglePass===!1?(F.side=Zt,F.needsUpdate=!0,Yo(F,$,Z),F.side=Zi,F.needsUpdate=!0,Yo(F,$,Z),F.side=ln):Yo(F,$,Z)}this.compile=function(F,$,Z=null){Z===null&&(Z=F),p=ke.get(Z),p.init($),S.push(p),Z.traverseVisible(function(q){q.isLight&&q.layers.test($.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),F!==Z&&F.traverseVisible(function(q){q.isLight&&q.layers.test($.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();const Q=new Set;return F.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const ge=q.material;if(ge)if(Array.isArray(ge))for(let we=0;we<ge.length;we++){const Ue=ge[we];ft(Ue,Z,q),Q.add(Ue)}else ft(ge,Z,q),Q.add(ge)}),p=S.pop(),Q},this.compileAsync=function(F,$,Z=null){const Q=this.compile(F,$,Z);return new Promise(q=>{function ge(){if(Q.forEach(function(we){de.get(we).currentProgram.isReady()&&Q.delete(we)}),Q.size===0){q(F);return}setTimeout(ge,10)}ie.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let st=null;function mi(F){st&&st(F)}function Zn(){rr.stop()}function Du(){rr.start()}const rr=new md;rr.setAnimationLoop(mi),typeof self<"u"&&rr.setContext(self),this.setAnimationLoop=function(F){st=F,_e.setAnimationLoop(F),F===null?rr.stop():rr.start()},_e.addEventListener("sessionstart",Zn),_e.addEventListener("sessionend",Du),this.render=function(F,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(_e.cameraAutoUpdate===!0&&_e.updateCamera($),$=_e.getCamera()),F.isScene===!0&&F.onBeforeRender(T,F,$,x),p=ke.get(F,S.length),p.init($),S.push(p),z.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),Se.setFromProjectionMatrix(z,li,$.reversedDepth),W=this.localClippingEnabled,j=Me.init(this.clippingPlanes,W),g=se.get(F,w.length),g.init(),w.push(g),_e.enabled===!0&&_e.isPresenting===!0){const ge=T.xr.getDepthSensingMesh();ge!==null&&Tc(ge,$,-1/0,T.sortObjects)}Tc(F,$,0,T.sortObjects),g.finish(),T.sortObjects===!0&&g.sort(O,V),ae=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,ae&&Fe.addToRenderList(g,F),this.info.render.frame++,j===!0&&Me.beginShadows();const Z=p.state.shadowsArray;Ne.render(Z,F,$),j===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();const Q=g.opaque,q=g.transmissive;if(p.setupLights(),$.isArrayCamera){const ge=$.cameras;if(q.length>0)for(let we=0,Ue=ge.length;we<Ue;we++){const Re=ge[we];Nu(Q,q,F,Re)}ae&&Fe.render(F);for(let we=0,Ue=ge.length;we<Ue;we++){const Re=ge[we];Uu(g,F,Re,Re.viewport)}}else q.length>0&&Nu(Q,q,F,$),ae&&Fe.render(F),Uu(g,F,$);x!==null&&L===0&&(ye.updateMultisampleRenderTarget(x),ye.updateRenderTargetMipmap(x)),F.isScene===!0&&F.onAfterRender(T,F,$),Ce.resetDefaultState(),y=-1,M=null,S.pop(),S.length>0?(p=S[S.length-1],j===!0&&Me.setGlobalState(T.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?g=w[w.length-1]:g=null};function Tc(F,$,Z,Q){if(F.visible===!1)return;if(F.layers.test($.layers)){if(F.isGroup)Z=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update($);else if(F.isLight)p.pushLight(F),F.castShadow&&p.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||Se.intersectsSprite(F)){Q&&ce.setFromMatrixPosition(F.matrixWorld).applyMatrix4(z);const we=Y.update(F),Ue=F.material;Ue.visible&&g.push(F,we,Ue,Z,ce.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||Se.intersectsObject(F))){const we=Y.update(F),Ue=F.material;if(Q&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),ce.copy(F.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),ce.copy(we.boundingSphere.center)),ce.applyMatrix4(F.matrixWorld).applyMatrix4(z)),Array.isArray(Ue)){const Re=we.groups;for(let He=0,Xe=Re.length;He<Xe;He++){const ze=Re[He],Qe=Ue[ze.materialIndex];Qe&&Qe.visible&&g.push(F,we,Qe,Z,ce.z,ze)}}else Ue.visible&&g.push(F,we,Ue,Z,ce.z,null)}}const ge=F.children;for(let we=0,Ue=ge.length;we<Ue;we++)Tc(ge[we],$,Z,Q)}function Uu(F,$,Z,Q){const q=F.opaque,ge=F.transmissive,we=F.transparent;p.setupLightsView(Z),j===!0&&Me.setGlobalState(T.clippingPlanes,Z),Q&&oe.viewport(R.copy(Q)),q.length>0&&qo(q,$,Z),ge.length>0&&qo(ge,$,Z),we.length>0&&qo(we,$,Z),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Nu(F,$,Z,Q){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Q.id]===void 0&&(p.state.transmissionRenderTarget[Q.id]=new wr(1,1,{generateMipmaps:!0,type:ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float")?zo:fi,minFilter:Mr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));const ge=p.state.transmissionRenderTarget[Q.id],we=Q.viewport||R;ge.setSize(we.z*T.transmissionResolutionScale,we.w*T.transmissionResolutionScale);const Ue=T.getRenderTarget(),Re=T.getActiveCubeFace(),He=T.getActiveMipmapLevel();T.setRenderTarget(ge),T.getClearColor(P),N=T.getClearAlpha(),N<1&&T.setClearColor(16777215,.5),T.clear(),ae&&Fe.render(Z);const Xe=T.toneMapping;T.toneMapping=qi;const ze=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),p.setupLightsView(Q),j===!0&&Me.setGlobalState(T.clippingPlanes,Q),qo(F,Z,Q),ye.updateMultisampleRenderTarget(ge),ye.updateRenderTargetMipmap(ge),ie.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let ct=0,St=$.length;ct<St;ct++){const ht=$[ct],ut=ht.object,Ve=ht.geometry,_t=ht.material,nt=ht.group;if(_t.side===ln&&ut.layers.test(Q.layers)){const fn=_t.side;_t.side=Zt,_t.needsUpdate=!0,Fu(ut,Z,Q,Ve,_t,nt),_t.side=fn,_t.needsUpdate=!0,Qe=!0}}Qe===!0&&(ye.updateMultisampleRenderTarget(ge),ye.updateRenderTargetMipmap(ge))}T.setRenderTarget(Ue,Re,He),T.setClearColor(P,N),ze!==void 0&&(Q.viewport=ze),T.toneMapping=Xe}function qo(F,$,Z){const Q=$.isScene===!0?$.overrideMaterial:null;for(let q=0,ge=F.length;q<ge;q++){const we=F[q],Ue=we.object,Re=we.geometry,He=we.group;let Xe=we.material;Xe.allowOverride===!0&&Q!==null&&(Xe=Q),Ue.layers.test(Z.layers)&&Fu(Ue,$,Z,Re,Xe,He)}}function Fu(F,$,Z,Q,q,ge){F.onBeforeRender(T,$,Z,Q,q,ge),F.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),q.onBeforeRender(T,$,Z,Q,F,ge),q.transparent===!0&&q.side===ln&&q.forceSinglePass===!1?(q.side=Zt,q.needsUpdate=!0,T.renderBufferDirect(Z,$,Q,q,F,ge),q.side=Zi,q.needsUpdate=!0,T.renderBufferDirect(Z,$,Q,q,F,ge),q.side=ln):T.renderBufferDirect(Z,$,Q,q,F,ge),F.onAfterRender(T,$,Z,Q,q,ge)}function Yo(F,$,Z){$.isScene!==!0&&($=fe);const Q=de.get(F),q=p.state.lights,ge=p.state.shadowsArray,we=q.state.version,Ue=te.getParameters(F,q.state,ge,$,Z),Re=te.getProgramCacheKey(Ue);let He=Q.programs;Q.environment=F.isMeshStandardMaterial?$.environment:null,Q.fog=$.fog,Q.envMap=(F.isMeshStandardMaterial?$e:We).get(F.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&F.envMap===null?$.environmentRotation:F.envMapRotation,He===void 0&&(F.addEventListener("dispose",le),He=new Map,Q.programs=He);let Xe=He.get(Re);if(Xe!==void 0){if(Q.currentProgram===Xe&&Q.lightsStateVersion===we)return ku(F,Ue),Xe}else Ue.uniforms=te.getUniforms(F),F.onBeforeCompile(Ue,T),Xe=te.acquireProgram(Ue,Re),He.set(Re,Xe),Q.uniforms=Ue.uniforms;const ze=Q.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(ze.clippingPlanes=Me.uniform),ku(F,Ue),Q.needsLights=Wp(F),Q.lightsStateVersion=we,Q.needsLights&&(ze.ambientLightColor.value=q.state.ambient,ze.lightProbe.value=q.state.probe,ze.directionalLights.value=q.state.directional,ze.directionalLightShadows.value=q.state.directionalShadow,ze.spotLights.value=q.state.spot,ze.spotLightShadows.value=q.state.spotShadow,ze.rectAreaLights.value=q.state.rectArea,ze.ltc_1.value=q.state.rectAreaLTC1,ze.ltc_2.value=q.state.rectAreaLTC2,ze.pointLights.value=q.state.point,ze.pointLightShadows.value=q.state.pointShadow,ze.hemisphereLights.value=q.state.hemi,ze.directionalShadowMap.value=q.state.directionalShadowMap,ze.directionalShadowMatrix.value=q.state.directionalShadowMatrix,ze.spotShadowMap.value=q.state.spotShadowMap,ze.spotLightMatrix.value=q.state.spotLightMatrix,ze.spotLightMap.value=q.state.spotLightMap,ze.pointShadowMap.value=q.state.pointShadowMap,ze.pointShadowMatrix.value=q.state.pointShadowMatrix),Q.currentProgram=Xe,Q.uniformsList=null,Xe}function Ou(F){if(F.uniformsList===null){const $=F.currentProgram.getUniforms();F.uniformsList=Ha.seqWithValue($.seq,F.uniforms)}return F.uniformsList}function ku(F,$){const Z=de.get(F);Z.outputColorSpace=$.outputColorSpace,Z.batching=$.batching,Z.batchingColor=$.batchingColor,Z.instancing=$.instancing,Z.instancingColor=$.instancingColor,Z.instancingMorph=$.instancingMorph,Z.skinning=$.skinning,Z.morphTargets=$.morphTargets,Z.morphNormals=$.morphNormals,Z.morphColors=$.morphColors,Z.morphTargetsCount=$.morphTargetsCount,Z.numClippingPlanes=$.numClippingPlanes,Z.numIntersection=$.numClipIntersection,Z.vertexAlphas=$.vertexAlphas,Z.vertexTangents=$.vertexTangents,Z.toneMapping=$.toneMapping}function Hp(F,$,Z,Q,q){$.isScene!==!0&&($=fe),ye.resetTextureUnits();const ge=$.fog,we=Q.isMeshStandardMaterial?$.environment:null,Ue=x===null?T.outputColorSpace:x.isXRRenderTarget===!0?x.texture.colorSpace:Rs,Re=(Q.isMeshStandardMaterial?$e:We).get(Q.envMap||we),He=Q.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Xe=!!Z.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),ze=!!Z.morphAttributes.position,Qe=!!Z.morphAttributes.normal,ct=!!Z.morphAttributes.color;let St=qi;Q.toneMapped&&(x===null||x.isXRRenderTarget===!0)&&(St=T.toneMapping);const ht=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ut=ht!==void 0?ht.length:0,Ve=de.get(Q),_t=p.state.lights;if(j===!0&&(W===!0||F!==M)){const Xt=F===M&&Q.id===y;Me.setState(Q,F,Xt)}let nt=!1;Q.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==_t.state.version||Ve.outputColorSpace!==Ue||q.isBatchedMesh&&Ve.batching===!1||!q.isBatchedMesh&&Ve.batching===!0||q.isBatchedMesh&&Ve.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Ve.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Ve.instancing===!1||!q.isInstancedMesh&&Ve.instancing===!0||q.isSkinnedMesh&&Ve.skinning===!1||!q.isSkinnedMesh&&Ve.skinning===!0||q.isInstancedMesh&&Ve.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ve.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ve.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ve.instancingMorph===!1&&q.morphTexture!==null||Ve.envMap!==Re||Q.fog===!0&&Ve.fog!==ge||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==Me.numPlanes||Ve.numIntersection!==Me.numIntersection)||Ve.vertexAlphas!==He||Ve.vertexTangents!==Xe||Ve.morphTargets!==ze||Ve.morphNormals!==Qe||Ve.morphColors!==ct||Ve.toneMapping!==St||Ve.morphTargetsCount!==ut)&&(nt=!0):(nt=!0,Ve.__version=Q.version);let fn=Ve.currentProgram;nt===!0&&(fn=Yo(Q,$,q));let Br=!1,hn=!1,Vs=!1;const vt=fn.getUniforms(),Cn=Ve.uniforms;if(oe.useProgram(fn.program)&&(Br=!0,hn=!0,Vs=!0),Q.id!==y&&(y=Q.id,hn=!0),Br||M!==F){oe.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),vt.setValue(B,"projectionMatrix",F.projectionMatrix),vt.setValue(B,"viewMatrix",F.matrixWorldInverse);const tn=vt.map.cameraPosition;tn!==void 0&&tn.setValue(B,J.setFromMatrixPosition(F.matrixWorld)),re.logarithmicDepthBuffer&&vt.setValue(B,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&vt.setValue(B,"isOrthographic",F.isOrthographicCamera===!0),M!==F&&(M=F,hn=!0,Vs=!0)}if(q.isSkinnedMesh){vt.setOptional(B,q,"bindMatrix"),vt.setOptional(B,q,"bindMatrixInverse");const Xt=q.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),vt.setValue(B,"boneTexture",Xt.boneTexture,ye))}q.isBatchedMesh&&(vt.setOptional(B,q,"batchingTexture"),vt.setValue(B,"batchingTexture",q._matricesTexture,ye),vt.setOptional(B,q,"batchingIdTexture"),vt.setValue(B,"batchingIdTexture",q._indirectTexture,ye),vt.setOptional(B,q,"batchingColorTexture"),q._colorsTexture!==null&&vt.setValue(B,"batchingColorTexture",q._colorsTexture,ye));const wn=Z.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&pe.update(q,Z,fn),(hn||Ve.receiveShadow!==q.receiveShadow)&&(Ve.receiveShadow=q.receiveShadow,vt.setValue(B,"receiveShadow",q.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Cn.envMap.value=Re,Cn.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&$.environment!==null&&(Cn.envMapIntensity.value=$.environmentIntensity),hn&&(vt.setValue(B,"toneMappingExposure",T.toneMappingExposure),Ve.needsLights&&Gp(Cn,Vs),ge&&Q.fog===!0&&he.refreshFogUniforms(Cn,ge),he.refreshMaterialUniforms(Cn,Q,D,I,p.state.transmissionRenderTarget[F.id]),Ha.upload(B,Ou(Ve),Cn,ye)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Ha.upload(B,Ou(Ve),Cn,ye),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&vt.setValue(B,"center",q.center),vt.setValue(B,"modelViewMatrix",q.modelViewMatrix),vt.setValue(B,"normalMatrix",q.normalMatrix),vt.setValue(B,"modelMatrix",q.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){const Xt=Q.uniformsGroups;for(let tn=0,Cc=Xt.length;tn<Cc;tn++){const sr=Xt[tn];Ye.update(sr,fn),Ye.bind(sr,fn)}}return fn}function Gp(F,$){F.ambientLightColor.needsUpdate=$,F.lightProbe.needsUpdate=$,F.directionalLights.needsUpdate=$,F.directionalLightShadows.needsUpdate=$,F.pointLights.needsUpdate=$,F.pointLightShadows.needsUpdate=$,F.spotLights.needsUpdate=$,F.spotLightShadows.needsUpdate=$,F.rectAreaLights.needsUpdate=$,F.hemisphereLights.needsUpdate=$}function Wp(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return x},this.setRenderTargetTextures=function(F,$,Z){const Q=de.get(F);Q.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),de.get(F.texture).__webglTexture=$,de.get(F.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:Z,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,$){const Z=de.get(F);Z.__webglFramebuffer=$,Z.__useDefaultFramebuffer=$===void 0};const Xp=B.createFramebuffer();this.setRenderTarget=function(F,$=0,Z=0){x=F,A=$,L=Z;let Q=!0,q=null,ge=!1,we=!1;if(F){const Re=de.get(F);if(Re.__useDefaultFramebuffer!==void 0)oe.bindFramebuffer(B.FRAMEBUFFER,null),Q=!1;else if(Re.__webglFramebuffer===void 0)ye.setupRenderTarget(F);else if(Re.__hasExternalTextures)ye.rebindTextures(F,de.get(F.texture).__webglTexture,de.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){const ze=F.depthTexture;if(Re.__boundDepthTexture!==ze){if(ze!==null&&de.has(ze)&&(F.width!==ze.image.width||F.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ye.setupDepthRenderbuffer(F)}}const He=F.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(we=!0);const Xe=de.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(Xe[$])?q=Xe[$][Z]:q=Xe[$],ge=!0):F.samples>0&&ye.useMultisampledRTT(F)===!1?q=de.get(F).__webglMultisampledFramebuffer:Array.isArray(Xe)?q=Xe[Z]:q=Xe,R.copy(F.viewport),m.copy(F.scissor),C=F.scissorTest}else R.copy(G).multiplyScalar(D).floor(),m.copy(K).multiplyScalar(D).floor(),C=ue;if(Z!==0&&(q=Xp),oe.bindFramebuffer(B.FRAMEBUFFER,q)&&Q&&oe.drawBuffers(F,q),oe.viewport(R),oe.scissor(m),oe.setScissorTest(C),ge){const Re=de.get(F.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+$,Re.__webglTexture,Z)}else if(we){const Re=$;for(let He=0;He<F.textures.length;He++){const Xe=de.get(F.textures[He]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+He,Xe.__webglTexture,Z,Re)}}else if(F!==null&&Z!==0){const Re=de.get(F.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Re.__webglTexture,Z)}y=-1},this.readRenderTargetPixels=function(F,$,Z,Q,q,ge,we,Ue=0){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=de.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&we!==void 0&&(Re=Re[we]),Re){oe.bindFramebuffer(B.FRAMEBUFFER,Re);try{const He=F.textures[Ue],Xe=He.format,ze=He.type;if(!re.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!re.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=F.width-Q&&Z>=0&&Z<=F.height-q&&(F.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ue),B.readPixels($,Z,Q,q,Be.convert(Xe),Be.convert(ze),ge))}finally{const He=x!==null?de.get(x).__webglFramebuffer:null;oe.bindFramebuffer(B.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(F,$,Z,Q,q,ge,we,Ue=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=de.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&we!==void 0&&(Re=Re[we]),Re)if($>=0&&$<=F.width-Q&&Z>=0&&Z<=F.height-q){oe.bindFramebuffer(B.FRAMEBUFFER,Re);const He=F.textures[Ue],Xe=He.format,ze=He.type;if(!re.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!re.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qe=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Qe),B.bufferData(B.PIXEL_PACK_BUFFER,ge.byteLength,B.STREAM_READ),F.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ue),B.readPixels($,Z,Q,q,Be.convert(Xe),Be.convert(ze),0);const ct=x!==null?de.get(x).__webglFramebuffer:null;oe.bindFramebuffer(B.FRAMEBUFFER,ct);const St=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await rg(B,St,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Qe),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ge),B.deleteBuffer(Qe),B.deleteSync(St),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,$=null,Z=0){const Q=Math.pow(2,-Z),q=Math.floor(F.image.width*Q),ge=Math.floor(F.image.height*Q),we=$!==null?$.x:0,Ue=$!==null?$.y:0;ye.setTexture2D(F,0),B.copyTexSubImage2D(B.TEXTURE_2D,Z,0,0,we,Ue,q,ge),oe.unbindTexture()};const $p=B.createFramebuffer(),jp=B.createFramebuffer();this.copyTextureToTexture=function(F,$,Z=null,Q=null,q=0,ge=null){ge===null&&(q!==0?(Ro("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ge=q,q=0):ge=0);let we,Ue,Re,He,Xe,ze,Qe,ct,St;const ht=F.isCompressedTexture?F.mipmaps[ge]:F.image;if(Z!==null)we=Z.max.x-Z.min.x,Ue=Z.max.y-Z.min.y,Re=Z.isBox3?Z.max.z-Z.min.z:1,He=Z.min.x,Xe=Z.min.y,ze=Z.isBox3?Z.min.z:0;else{const wn=Math.pow(2,-q);we=Math.floor(ht.width*wn),Ue=Math.floor(ht.height*wn),F.isDataArrayTexture?Re=ht.depth:F.isData3DTexture?Re=Math.floor(ht.depth*wn):Re=1,He=0,Xe=0,ze=0}Q!==null?(Qe=Q.x,ct=Q.y,St=Q.z):(Qe=0,ct=0,St=0);const ut=Be.convert($.format),Ve=Be.convert($.type);let _t;$.isData3DTexture?(ye.setTexture3D($,0),_t=B.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(ye.setTexture2DArray($,0),_t=B.TEXTURE_2D_ARRAY):(ye.setTexture2D($,0),_t=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,$.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,$.unpackAlignment);const nt=B.getParameter(B.UNPACK_ROW_LENGTH),fn=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Br=B.getParameter(B.UNPACK_SKIP_PIXELS),hn=B.getParameter(B.UNPACK_SKIP_ROWS),Vs=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,ht.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ht.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,He),B.pixelStorei(B.UNPACK_SKIP_ROWS,Xe),B.pixelStorei(B.UNPACK_SKIP_IMAGES,ze);const vt=F.isDataArrayTexture||F.isData3DTexture,Cn=$.isDataArrayTexture||$.isData3DTexture;if(F.isDepthTexture){const wn=de.get(F),Xt=de.get($),tn=de.get(wn.__renderTarget),Cc=de.get(Xt.__renderTarget);oe.bindFramebuffer(B.READ_FRAMEBUFFER,tn.__webglFramebuffer),oe.bindFramebuffer(B.DRAW_FRAMEBUFFER,Cc.__webglFramebuffer);for(let sr=0;sr<Re;sr++)vt&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,de.get(F).__webglTexture,q,ze+sr),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,de.get($).__webglTexture,ge,St+sr)),B.blitFramebuffer(He,Xe,we,Ue,Qe,ct,we,Ue,B.DEPTH_BUFFER_BIT,B.NEAREST);oe.bindFramebuffer(B.READ_FRAMEBUFFER,null),oe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(q!==0||F.isRenderTargetTexture||de.has(F)){const wn=de.get(F),Xt=de.get($);oe.bindFramebuffer(B.READ_FRAMEBUFFER,$p),oe.bindFramebuffer(B.DRAW_FRAMEBUFFER,jp);for(let tn=0;tn<Re;tn++)vt?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,wn.__webglTexture,q,ze+tn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,wn.__webglTexture,q),Cn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Xt.__webglTexture,ge,St+tn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Xt.__webglTexture,ge),q!==0?B.blitFramebuffer(He,Xe,we,Ue,Qe,ct,we,Ue,B.COLOR_BUFFER_BIT,B.NEAREST):Cn?B.copyTexSubImage3D(_t,ge,Qe,ct,St+tn,He,Xe,we,Ue):B.copyTexSubImage2D(_t,ge,Qe,ct,He,Xe,we,Ue);oe.bindFramebuffer(B.READ_FRAMEBUFFER,null),oe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Cn?F.isDataTexture||F.isData3DTexture?B.texSubImage3D(_t,ge,Qe,ct,St,we,Ue,Re,ut,Ve,ht.data):$.isCompressedArrayTexture?B.compressedTexSubImage3D(_t,ge,Qe,ct,St,we,Ue,Re,ut,ht.data):B.texSubImage3D(_t,ge,Qe,ct,St,we,Ue,Re,ut,Ve,ht):F.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ge,Qe,ct,we,Ue,ut,Ve,ht.data):F.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ge,Qe,ct,ht.width,ht.height,ut,ht.data):B.texSubImage2D(B.TEXTURE_2D,ge,Qe,ct,we,Ue,ut,Ve,ht);B.pixelStorei(B.UNPACK_ROW_LENGTH,nt),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,fn),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Br),B.pixelStorei(B.UNPACK_SKIP_ROWS,hn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Vs),ge===0&&$.generateMipmaps&&B.generateMipmap(_t),oe.unbindTexture()},this.initRenderTarget=function(F){de.get(F).__webglFramebuffer===void 0&&ye.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?ye.setTextureCube(F,0):F.isData3DTexture?ye.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?ye.setTexture2DArray(F,0):ye.setTexture2D(F,0),oe.unbindTexture()},this.resetState=function(){A=0,L=0,x=null,oe.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}const Rt=(n=0,e=0,t=0)=>new H(n,e,t),Hi=(n,e,t)=>Rt(Math.sin(n)*e,t,Math.cos(n)*e),Ls=Math.PI*2;function M0(n){return()=>((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296}function iM(){const n=[],e=[],t=[];function i(o,a,l,c,u=null){const f=a.clone().sub(o).cross(l.clone().sub(o)).normalize();u&&f.dot(o.clone().sub(u))<0&&([a,l]=[l,a],f.negate());for(const h of[o,a,l])n.push(h.x,h.y,h.z),e.push(c.r,c.g,c.b),t.push(f.x,f.y,f.z)}function r(o,a,l,c){let u;const f=o.at(-1).clone().sub(o[0]).normalize(),h=f.clone().cross(Math.abs(f.x)<.9?Rt(1,0,0):Rt(0,0,1)).normalize(),d=f.clone().cross(h),_=Array.from({length:l},(v,g)=>h.clone().multiplyScalar(Math.cos(Ls*g/l)).addScaledVector(d,Math.sin(Ls*g/l)));for(let v=0;v<o.length;v++){const g=_.map(p=>o[v].clone().addScaledVector(p,a[v]));if(v)for(let p=0;p<l;p++){const w=(p+1)%l,S=c.clone().multiplyScalar((p%3===1?.82:1)*(v===1?.76:1));i(u[p],u[w],g[p],S),i(g[p],u[w],g[w],S)}u=g}}function s(){const o=new et;return o.setAttribute("position",new Pe(n,3)),o.setAttribute("normal",new Pe(t,3)),o.setAttribute("color",new Pe(e,3)),o.computeBoundingSphere(),o}return{face:i,stem:r,geometry:s}}const yd=[[5469765,9612628],[4679494,8624209],[5732684,10727264],[7241546,11713385],[4612169,9217635],[5533242,9940293],[2637622,5731145],[3493441,7571544],[4546616,9611850],[4544049,8229702]],S0=new Go(1,0),rM=Array.from({length:S0.attributes.position.count},(n,e)=>Rt().fromBufferAttribute(S0.attributes.position,e));S0.dispose();function sM(n,e){const{face:t,stem:i,geometry:r}=iM(),s=M0(n*2481+124),o=M0(n*373+14916),[a,l]=yd[n].map(h=>new De(h)),c=new De(n>=8?9794387:6771006),u=n>=6&&n<8;function f(h,d,_,v,g){const p=a.clone().lerp(l,g),w=s()*Ls,S=rM.map(T=>T.clone().applyAxisAngle(Rt(0,1,0),w).multiply(Rt(d,_,v)).multiplyScalar(1+.12*Math.sin(23*T.x+39*T.y+5*T.z+w)).add(h));for(let T=0;T<S.length;T+=3){const E=S[T],A=S[T+1],L=S[T+2],x=((E.y+A.y+L.y)/3-h.y)/_,y=p.clone().lerp(l,Math.max(x,0)*.45).multiplyScalar((.88+s()*.16)*(.98+x*.28));if(t(E,A,L,y,h),e&&o()<.47&&x>-.55){const M=E.clone().lerp(A,.5).lerp(L,.23),R=M.clone().sub(h).multiplyScalar(.37),m=M.clone().add(R),C=Rt(d*(o()-.5),_*.29,v*(o()-.5)),P=M.clone().sub(C),N=M.clone().add(C),b=y.clone().lerp(l,.27);t(P,N,m,b,h)}}}if(n>=8){const h=n===8?.26:-.14,d=p=>Rt(h*p*p,p,.06*Math.sin(p*4)),_=e?14:3,v=Array.from({length:_+1},(p,w)=>d(.92*w/_-.014));i(v,v.map((p,w)=>w===0?.112:.074-.027*w/_+w%2*.007),e?7:4,c);const g=d(.898);for(let p=0;p<15;p++){const w=p*2.4,S=(1-.46*p/15)*(.92+s()*.21),T=.13+p/15*.09,E=.32-.24*p/15,A=a.clone().lerp(l,(p+s())/16);let L=g,x=g,y=g;const M=e?7:3;for(let R=1;R<=M;R++){const m=R/M,C=g.clone().add(Hi(w,S*m,T*m-E*m*m)),P=.185*Math.sin(m*Math.PI)**.72,N=Hi(w+Math.PI/2,P,0),b=C.clone().sub(N),I=C.clone().add(N);b.y-=P*.15,I.y-=P*.19;const D=A.clone().multiplyScalar(.64+.54*m);e?(R>1&&(t(L,y,b,D,g),t(y,x,I,D,g)),R<M&&(t(y,C,b,D,g),t(y,I,C,D,g))):(R>1&&t(L,x,b,D,g),R<M&&t(x,I,b,D,g)),L=b,x=I,y=C}}}else if(u){const h=n===6?.36:.48,d=Rt(.032,.79,-.02);i([Rt(0,-.035),d],[.073,.024],5,c);for(let _=0;_<6;_++){const v=h*[.82,1,.95,.85,.66,.38][_];f(Hi(_*1.4,.04,.308+_*.108),v,_===5?.166:.19,v*.93,.1+.087*_)}if(e)for(let _=0;_<14;_++){const v=_/14;f(Hi(_*2.4,h*.73*(1-.48*v),.26+.57*v),h*.49,.116,h*.44,.15+.44*v)}}else{const h=Hi(s()*Ls,.105,.365);e?i([Rt(0,-.04),Rt(0,.045),h.clone().multiplyScalar(.53),h,Rt(.01,.69,0)],[.166,.107,.082,.078,.03],7,c):i([Rt(0,-.035),Rt(.02,.65,0)],[.108,.046],5,c);const d=[],_=[1,.93,.95,1.05,.82,1.07][n];for(let v=0;v<6;v++){const g=v*2.4+.18*s(),p=Hi(g,(.39+s()*.25)*_,.52+.16*s());if(e){const w=h.clone().lerp(p,.52);w.y-=.012+.08*s(),i([h,w,p],[.052,.036,.018],4,c)}else s();d.push([p,(.43+s()*.16)*_,.154+s()*.066,(.4+s()*.13)*_,.1+s()*.34])}d.push([Rt(0,.72,0),.64*_,.261,.68*_,.58]);for(const v of d)f(...v);if(e)for(let v=0;v<16;v++){const g=v*2.4,p=_*(.45+s()*.38),w=.52+s()*.33;f(Hi(g,p*(w>.753?.7:1),w),.19+s()*.16,.075+s()*.08,.25+s()*.09,.15+(w-.51)*1.9)}}return r()}function oM(){const n=[0,0,0],e=[1,1,1,.59],t=[];for(let r=0;r<2;r++)for(let s=0;s<10;s++){const o=Hi(s*Ls/10,r?1:.24,0);n.push(o.x,0,o.z),e.push(1,1,1,r?0:.25);const a=1+s,l=1+(s+1)%10;r?t.push(a,a+10,l,l,a+10,l+10):t.push(0,a,l)}const i=new et;return i.setAttribute("position",new Pe(n,3)),i.setAttribute("color",new Pe(e,4)),i.setIndex(t),i}function aM(n,e,t){const i=new Wo({vertexColors:!0,side:ln});i.onBeforeCompile=c=>{c.vertexShader=`varying vec3 branchWS;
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
    `)};const r=yd.map(()=>[]),s=Rt(0,1,0),o=new Lo(oM(),new nr({color:1516825,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexColors:!0}),Math.max(1,e.length));o.frustumCulled=!1,o.name="Tree contact shade";for(const[c,u,f,h,d]of e){if(![c,u,f,h,d].every(Number.isFinite)||d<=0||h<=0)continue;const _=-u;if(Math.hypot(c-44.95,_-202.13)<.4||Math.hypot(c-37.45,_-236.63)<.4)continue;const v=M0(Math.imul(Math.round(c*100),83492791)^Math.imul(Math.round(_*100),19349663)),g=v(),p=c>16&&c<184&&(_>180&&_<210||_>268&&_<294)?Math.floor(v()*6):h>8&&g<.068?8+(v()>.5?1:0):h>5&&g<.264?6+(v()>.5?1:0):Math.floor(v()*6),w=new Ct().setFromAxisAngle(s,v()*Ls),S=p<6&&h>7.5?d*1.12:d,T=new je().compose(Rt(c,f,_),w,Rt(S,h,S*(.89+v()*.18))),E=Math.min(d*.53,1.3),A=new je().makeScale(E,1,E);if(t){const x=(y,M)=>Vo.clamp((t(c+y,_+M)-t(c-y,_-M))*.5||0,-.2,.2);A.elements[1]=x(E,0),A.elements[9]=x(0,E)}A.setPosition(c,f+.052,_);const L=new De().setRGB(.86+v()*.29,.87+v()*.26,.77+v()*.34);r[p].push({x:c,z:_,matrix:T,shadow:A,tint:L,near:!1})}const a=[];for(const[c,u]of r.entries()){if(!u.length)continue;const f=[!1,!0].map(h=>{const d=new Lo(sM(c,h),i,u.length);return d.name="Danville grove "+c+(h?" near":" far"),d.castShadow=d.receiveShadow=!0,d.instanceMatrix.setUsage(ms),d.frustumCulled=!1,n.add(d),d});a.push({rows:u,meshes:f})}n.add(o);function l(c,u){o.count=0;for(const{rows:f,meshes:h}of a){for(const d of h)d.count=0;for(const d of f){const _=(d.x-c)**2+(d.z-u)**2;if(_>262**2)continue;d.near=_<(d.near?66:59)**2;const v=h[d.near?1:0];v.setMatrixAt(v.count,d.matrix),v.setColorAt(v.count++,d.tint),_<95**2&&o.setMatrixAt(o.count++,d.shadow)}for(const d of h)d.visible=d.count>0,d.visible&&(d.instanceMatrix.needsUpdate=!0,d.instanceColor.needsUpdate=!0)}o.instanceMatrix.needsUpdate=!0}return l(0,0),l}function cM(n,e){const t=new Bs({color:2769721,metalness:.28,roughness:.58}),i=new Map,r=new Map;function s(l,c,u,f,h,d=t){const _=f+":"+h;i.has(_)||i.set(_,new hi(f*.88,f,h,10));const v=new yt(i.get(_),d);v.position.set(l,c+h/2,u),v.castShadow=!0,n.add(v)}function o(l,c,u,f,h){if(!r.has(h)){const _=document.createElement("canvas");_.width=512,_.height=96;const v=_.getContext("2d");v.fillStyle="#195642",v.fillRect(0,0,512,96),v.lineWidth=5,v.strokeStyle="#ede9d9",v.strokeRect(5,5,502,86),v.fillStyle="#fffdf0",v.textAlign="center",v.font="bold 65px Arial",v.fillText(h,256,71,471);const g=new cu(_);g.colorSpace=Kt,g.anisotropy=4,r.set(h,new nr({map:g}))}const d=new yt(a,r.get(h));d.rotation.y=f,d.position.set(l+.053*Math.sin(f),c,u+.053*Math.cos(f)),n.add(d)}const a=new di(1.47,.276);for(const[l,c,u,f]of[[30.3,188.25,"Provence Rd","Café Ct"],[121.85,184.9,"Provence Rd","Lyon Ct"],[193.3,185.5,"Provence Rd","Shelterwood Ct"],[22.4,288.8,"Shelterwood Ln","Shelterwood Pl"],[101,287.7,"Shelterwood Ln","Ogawa Ct"],[192.7,286.2,"Shelterwood Ln","Shelterwood Dr"]]){const h=e(l,c);s(l,h-.24,c,.053,3.37),s(l,h-.18,c,.13,.43),s(l,h+3.1,c,.082,.074);for(const d of[0,Math.PI])o(l,h+2.965,c,d,u),o(l,h+2.67,c,d+Math.PI/2,f)}}function lM(n,e){const t=[],i=[];let r=491573;function s(){return r=Math.imul(r,1664525)+1013904223>>>0,r/4294967296}const o=(v,g,p)=>new H(v,g,p);function a(v,g,p,w){for(const S of[v,g,p])t.push(S.x,S.y,S.z),i.push(w.r,w.g,w.b)}function l(v,g,p,w,S,T=4){const E=g.clone().sub(v).normalize(),A=E.clone().cross(Math.abs(E.x)>.9?o(0,1,0):o(1,0,0)).normalize(),L=E.clone().cross(A);function x(y){return A.clone().multiplyScalar(Math.sin(y*6.283/T)).addScaledVector(L,Math.cos(y*6.283/T))}for(let y=0;y<T;y++){const M=x(y),R=x(y+1),m=v.clone().addScaledVector(M,p),C=v.clone().addScaledVector(R,p),P=g.clone().addScaledVector(M,w),N=g.clone().addScaledVector(R,w);a(m,C,P,S),a(P,C,N,S)}}function c(v,g,p,w,S){const T=o((s()-.5)*.28,.085,(s()-.5)*.28),E=v.clone().addScaledVector(g,p);if(l(v,E,w,w*.68,new De(S>4?7496788:5326139),S>3?6:3),S<1)return;const A=s()*Math.PI*2;for(let L=0;L<(S>3?3:2);L++){const x=A+L*2.555,y=o(Math.cos(x),.14+s()*.52,Math.sin(x)),M=g.clone().addScaledVector(y,L===0?.22:.65+s()*.53).add(T).normalize();c(E,M,p*(L===0?.84:.58+s()*.21),w*(L===0?.67:.49),S-1)}}const u=43.47,f=203.96;c(o(u,e(u,f)-.19,f),o(-.145,1,.02),2.24,.205,7),c(o(u-.318,e(u,f)+2.01,f),o(-.78,.79,.074),1.85,.107,6);const h=new Go(1,0);for(const[v,g,p]of[[21.65,231,15.78],[24.3,232.8,17.61],[25.88,232.5,18.66],[33.5,234,20.84],[35.87,236.63,21.03],[38.29,234,20.35],[40.45,234,20.95],[42.96,233,18.84],[50,232,15.71]]){const w=e(v,g);l(o(v,w-.2,g),o(v,w+p,g),.27,.023,new De(5522228),6);for(let S=0;S<132;S++){const T=S*2.39,E=(1-S/187)*1.68*(.53+.69*s()),A=Math.cos(T),L=Math.sin(T),x=o(v,w+p*(.21+.00598*S),g),y=x.clone().add(o(A*E,E*(s()-.38),L*E));l(x,y,.052,.023,new De(4602410),3);const M=.46+s()*.67,R=Array.from({length:60},(C,P)=>new H().fromBufferAttribute(h.attributes.position,P).multiply(o(.28+E*.28,.52+s()*.29,.23+E*.23)).multiplyScalar(M).add(y)),m=new De(1522738).lerp(new De(5401667),.14+s()*.68);for(let C=0;C<60;C+=3)a(R[C],R[C+1],R[C+2],m.clone().multiplyScalar(.82+s()*.31))}}h.dispose();const d=new et;d.setAttribute("position",new Pe(t,3)),d.setAttribute("color",new Pe(i,3)),d.computeVertexNormals();const _=new yt(d,new Wo({side:ln,vertexColors:!0}));_.castShadow=_.receiveShadow=!0,n.add(_)}const uM=[{name:"Casablanca Court",x:-136,z:-128,yaw:1.045},{name:"Shelterwood Lane",x:18,z:281.5,yaw:-1.58},{name:"Provence Road",x:35.55,z:193.37,yaw:3.234,pitch:.087,fov:45.5},{name:"Freesia Court",x:-189.5,z:-262,yaw:.21},{name:"Lily Court",x:-120,z:-303,yaw:-1.56},{name:"Campus plaza",x:117,z:-319,yaw:2.25,roam:!0}],nh=Vo.clamp,fM=(...n)=>new H(...n),ul=Array.from({length:256},(n,e)=>Math.round(255*(e<11?e/255/12.92:((e/255+.055)/1.055)**2.4)));async function hM(n,e,t){const i=await fetch("./valley.dat?v=2.1");if(!i.ok)throw Error("Map unavailable");const r=new Uint8Array(await new Response(i.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),s=new DataView(r.buffer).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(r.subarray(4,4+s)));let a=4+s;function l(y){const M=r.subarray(a,a+y);return a+=y,M}const c=new Int16Array(l(505*739*2).slice().buffer),u=l(2016*2952/8).slice();function f(y,M){const R=nh(y+252,0,503.999),m=nh(369-M,0,737.999),C=R|0,P=m|0,N=R-C,b=m-P,I=C+P*505;return((c[I]*(1-N)+c[I+1]*N)*(1-b)+(c[I+505]*(1-N)+c[I+506]*N)*b)/1e3}function h(y,M){if(Math.abs(y+.0118*M)>245||Math.abs(M-.0118*y)>363)return!0;const R=Math.floor((y+252)*4)+2016*Math.floor((369-M)*4);return!!(u[R>>3]&128>>(R&7))}function d(y,M,R,m){const C=Math.hypot(R-y,m-M),P=Math.ceil(C*4);for(let N=1;N<=P;N++)if(h(y+(R-y)*N/P,M+(m-M)*N/P))return!1;return!0}const _=[],v=dM(n),g=new Wo({vertexColors:!0,side:ln,flatShading:!0});g.onBeforeCompile=y=>{y.vertexShader=`varying vec3 positionWS;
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
   `)};let p=0;for(const[y,M,R,m,C,P]of o.tiles){const N=l(18*C),b=new Int16Array(N.buffer,N.byteOffset%2?0:N.byteOffset,N.byteOffset%2?0:9*C),I=b.length?b:new Int16Array(N.slice().buffer),D=l(C*3),O=new Float32Array(C*9),V=new Uint8Array(C*9);let G=0,K=0,ue=0;const Se=m/1e3,j=C*3;for(let J=0;J<j;J++){G=G+I[J]<<16>>16,K=K+I[j+J]<<16>>16,ue=ue+I[2*j+J]<<16>>16,O[3*J]=y+G*Se,O[3*J+1]=R+ue*Se,O[3*J+2]=-M-K*Se;const ce=J-J%3;V[3*J]=ul[D[ce]],V[3*J+1]=ul[D[ce+1]],V[3*J+2]=ul[D[ce+2]]}const W=new et;W.setAttribute("position",new Qt(O,3)),W.setAttribute("color",new Qt(V,3,!0)),W.computeVertexNormals(),W.computeBoundingSphere();const z=new yt(W,g);z.castShadow=!!P,z.receiveShadow=!0,_.push(z),n.add(z),++p%100===0&&t(p/o.tiles.length)}const w=aM(n,o.trees,f);cM(n,f),lM(n,f);const S=new pd(16772306,2.25),T=new hd(16775665,11846366,1.63);n.add(T,S,S.target),e.shadowMap.enabled=!0,e.shadowMap.type=j0,e.shadowMap.autoUpdate=!1,S.castShadow=!0;const E=S.shadow;E.mapSize.setScalar(innerWidth<700?1024:2048),Object.assign(E.camera,{left:-45,right:45,top:45,bottom:-45,near:1,far:215}),E.camera.updateProjectionMatrix(),E.bias=-39e-5,E.normalBias=.022;let A=1e8,L=1e8;function x(y,M){const{x:R,z:m}=y;if(v.position.copy(y),!(!M&&(A-R)**2+(L-m)**2<11**2)){A=R,L=m,w(R,m);for(const C of _){const P=C.geometry.boundingSphere;C.visible=P.center.distanceTo(y)-P.radius<238}S.target.position.set(R,f(R,m),m),S.position.copy(S.target.position).add(fM(52,76,-48)),e.shadowMap.needsUpdate=!0}}return{floor:f,blocked:h,clear:d,update:x,roads:o.roads,tiles:_}}function dM(n){n.fog=new ou(13165038,.0083);const e=new yt(new Nr(440,40,22),new un({side:Zt,depthWrite:!1,vertexShader:"varying vec3 v; void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;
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
   }`}));e.renderOrder=-10,n.add(e);const t=new yt(new di(1600,1600),new Wo({color:9543267}));return t.rotation.x=-Math.PI/2,t.position.y=-1,n.add(t),e}const Ga=55,Gi=.75,b0=Math.ceil(Ga/Gi)+2,cn=b0*2+1,Vn=cn*cn,wa=[1,cn,-1,-cn,cn+1,cn-1,-cn-1,1-cn],ls=(n,e)=>n*n+e*e,fl=(n,e)=>ls(n.x-e.x,n.z-e.z),hl=(n,e)=>n>21&&e<-216;function Md(n,e){if(!e||e.roam||hl(e.x,e.z))throw new Error("Choose a residential arena");const t={x:e.x,z:e.z},i=(m,C)=>ls(m-t.x,C-t.z)<=Ga**2&&!hl(m,C),r=(m,C)=>!i(m,C)||n.blocked(m,C);function s(m,C,P,N){if(!i(m,C)||!i(P,N))return!1;if(Math.max(m,P)>21&&Math.min(C,N)<-216){const b=Math.ceil(Math.hypot(P-m,N-C)*4);for(let I=1;I<b;I++)if(hl(m+(P-m)*I/b,C+(N-C)*I/b))return!1}return n.clear(m,C,P,N)}const o=(Math.floor(t.x*4)+.5)/4-b0*Gi,a=(Math.floor(t.z*4)+.5)/4-b0*Gi,l=new Float64Array(Vn),c=new Float64Array(Vn),u=new Uint8Array(Vn),f=new Uint8Array(Vn);let h=-1,d=1/0;for(let m=0;m<Vn;m++){const C=l[m]=o+m%cn*Gi,P=c[m]=a+Math.floor(m/cn)*Gi;if(r(C,P))continue;u[m]=1;const N=ls(C-t.x,P-t.z);N<d&&(h=m,d=N)}if(h<0)throw new Error("No walkable ground at starting location");for(let m=0;m<Vn;m++)if(u[m])for(let C=0;C<2;C++){const P=m+wa[C];!u[P]||!s(l[m],c[m],l[P],c[P])||(f[m]|=1<<C,f[P]|=1<<C+2)}for(let m=0;m<Vn;m++)for(let C=0;C<2;C++){const P=m+wa[C+4],N=3<<C,b=C===0?12:9;(f[m]&N)!==N||(f[P]&b)!==b||s(l[m],c[m],l[P],c[P])&&(f[m]|=1<<C+4,f[P]|=1<<C+6)}const _=new Int32Array(Vn);function v(m,C,P){C.fill(-1),C[m]=m,_[0]=m;let N=1;for(let b=0;b<N;b++){const I=_[b];let D=f[I];for(;D;){const O=D&-D;D^=O;const V=I+wa[31-Math.clz32(O)];C[V]===-1&&(C[V]=I,P&&(P[V]=P[I]+1),_[N++]=V)}}return N}const g=new Int32Array(Vn),p=new Uint16Array(Vn),w=v(h,g,p),S=_.slice(0,w),T=[];for(const m of S){const C=l[m],P=c[m],N=Math.sqrt(ls(C-t.x,P-t.z));N>Ga-6||N<12||p[m]*Gi>64||f[m]!==255||wa.some(b=>f[m+b]!==255)||T.push({x:C,z:P,yaw:Math.atan2(C-t.x,P-t.z)})}T.length||T.push({x:l[h],z:c[h],yaw:e.yaw||0});const E=[];for(;E.length<16&&T.length>0;){let m=-1,C=-1;for(let P=0;P<T.length;P++){const N=T[P];let b=fl(N,t);for(const I of E)b=Math.min(b,fl(N,I));b>m&&(m=b,C=P)}if(E.length&&m<9**2)break;E.push(T[C]),T.splice(C,1)}function A(m=[]){let C=-1,P=E[0];for(const N of E){let b=1/0;for(const I of m)b=Math.min(b,fl(N,I));b>C&&(C=b,P=N)}return{...P}}const L=new Map;function x(m){if(L.has(m))return L.get(m);let C;if(L.size<10)C=new Int32Array(Vn);else{const P=L.keys().next().value;C=L.get(P),L.delete(P)}return v(m,C),L.set(m,C),C}function y(m){const C=Math.round((m.x-o)/Gi),P=Math.round((m.z-a)/Gi),N=P*cn+C;if(g[N]>=0&&s(m.x,m.z,l[N],c[N]))return N;let b=-1,I=1/0;for(let D=Math.max(0,P-3);D<=Math.min(cn-1,P+3);D++)for(let O=Math.max(0,C-3);O<=Math.min(cn-1,C+3);O++){const V=D*cn+O;if(g[V]<0)continue;const G=ls(l[V]-m.x,c[V]-m.z);G<I&&s(m.x,m.z,l[V],c[V])&&(I=G,b=V)}if(b>=0)return b;for(const D of S){const O=ls(l[D]-m.x,c[D]-m.z);O<I&&(I=O,b=D)}return b}function M(m,C){const P=Math.hypot(m,C);return P<1e-6?{x:0,z:0}:{x:m/P,z:C/P}}function R(m,C){if(s(m.x,m.z,C.x,C.z))return M(C.x-m.x,C.z-m.z);const P=y(m),N=y(C);if(P<0||N<0)return{x:0,z:0};const b=x(N);let I=P,D=P;for(let O=0;O<12&&D!==N&&(D=b[D],s(m.x,m.z,l[D],c[D]));O++)I=D;return M(l[I]-m.x,c[I]-m.z)}return{spawns:E,spawn:A,steer:R,contains:i,center:t,radius:Ga,world:{floor:n.floor,blocked:r,clear:s,wall:(m,C)=>i(m,C)&&n.blocked(m,C)}}}const Zs=new H;function Rn(n,e,t,i,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Zs.copy(e),Zs[i]=0,Zs.normalize();const c=.5*o/(o+a),u=1-Zs.angleTo(n)/l;return Math.sign(Zs[t])===1?u*c:a/(o+a)+c+c*(1-u)}class gu extends Ur{constructor(e=1,t=1,i=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new H,c=new H,u=new H(e,t,i).divideScalar(2).subScalar(s),f=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,_=f.length/6,v=new H,g=.5/o;for(let p=0,w=0;p<f.length;p+=3,w+=2)switch(l.fromArray(f,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),f[p+0]=u.x*Math.sign(l.x)+c.x*s,f[p+1]=u.y*Math.sign(l.y)+c.y*s,f[p+2]=u.z*Math.sign(l.z)+c.z*s,h[p+0]=c.x,h[p+1]=c.y,h[p+2]=c.z,Math.floor(p/_)){case 0:v.set(1,0,0),d[w+0]=Rn(v,c,"z","y",s,i),d[w+1]=1-Rn(v,c,"y","z",s,t);break;case 1:v.set(-1,0,0),d[w+0]=1-Rn(v,c,"z","y",s,i),d[w+1]=1-Rn(v,c,"y","z",s,t);break;case 2:v.set(0,1,0),d[w+0]=1-Rn(v,c,"x","z",s,e),d[w+1]=Rn(v,c,"z","x",s,i);break;case 3:v.set(0,-1,0),d[w+0]=1-Rn(v,c,"x","z",s,e),d[w+1]=1-Rn(v,c,"z","x",s,i);break;case 4:v.set(0,0,1),d[w+0]=1-Rn(v,c,"x","y",s,e),d[w+1]=1-Rn(v,c,"y","x",s,t);break;case 5:v.set(0,0,-1),d[w+0]=Rn(v,c,"x","y",s,e),d[w+1]=1-Rn(v,c,"y","x",s,t);break}}static fromJSON(e){return new gu(e.width,e.height,e.depth,e.segments,e.radius)}}const{cos:Sr,sin:vn,PI:Sd}=Math,vs=(...n)=>new H(...n),Qs=Sd*2,Wa=n=>Math.max(0,Math.min(1,n)),ih=vs(0,1,0),Mi=2367786,Aa=1381405,Ra=1052179,pM=4534838,Si=15574881,Pa=16763017,mn=16772304,Pn=2631992,Ia=3749703,Qn=1513253,bi=16011530,ei=16741644,rh=12004105,eo=16776693;let sh;function mM(){const n=[],e=[],t=[],i=[],r=[],s=[],o=[];function a(m,C,P,N,b){const I=new Ho;return I.name=m,I.position.set(P,N,b),C&&C.add(I),I.userData.slot=o.length,o.push(I),I}function l(m,C,P,N,b){b&&C.applyQuaternion(b.isQuaternion?b:new Ct().setFromEuler(new Nt(...b))),C.translate(...N),C.getAttribute("normal")||C.computeVertexNormals();const I=C.getAttribute("position"),D=C.getAttribute("normal"),O=new De;typeof P!="function"&&O.set(P);const V=n.length/3;for(let G=0;G<I.count;G++)n.push(I.getX(G),I.getY(G),I.getZ(G)),e.push(D.getX(G),D.getY(G),D.getZ(G)),typeof P=="function"&&O.copy(P(I.getY(G))),t.push(O.r,O.g,O.b),i.push(m.userData.slot,0,0,0),r.push(1,0,0,0);for(let G=0;G<(C.index?.count??I.count);G++)s.push(V+(C.index?C.index.getX(G):G));C.dispose()}function c(m,C,P,N,b,I,D,O,V,G=12){l(m,new Nr(1,G,Math.max(5,Math.round(G*.64))).scale(I,D,O),C,[P,N,b],V)}function u(m,C,P,N,b,I=b,D=10){const O=vs(...P),V=vs(...N),G=V.clone().sub(O);l(m,new hi(I,b,G.length(),D),C,O.lerp(V,.5).toArray(),new Ct().setFromUnitVectors(ih,G.normalize()))}function f(m,C,P,N,b){u(m,C,[0,P-b/2,0],[0,P+b/2,0],N,N,14)}function h(m,C,P,N=16){const b=[],I=[];P.forEach(([V,G,K,ue=0],Se)=>{for(let j=0;j<N;j++){const W=Qs*j/N;if(b.push(G*vn(W),V,K*Sr(W)+ue),Se){const z=(Se-1)*N+j,J=(Se-1)*N+(j+1)%N;I.push(z,J,z+N,z+N,J,J+N)}}});const D=(P.length-1)*N;for(let V=1;V<N-1;V++)I.push(0,V+1,V,D,D+V,D+V+1);const O=new et;O.setAttribute("position",new Pe(b,3)),O.setIndex(I),O.computeVertexNormals(),l(m,O,C,[0,0,0])}function d(m,C,P,N,b,I,D,O,V=.012,G){l(m,new gu(I,D,O,1,V),C,[P,N,b],G)}const _=a("hips",null,0,.84,0),v=a("chest",_,0,.071,0),g=a("head",v,0,.722,.045),p=a("tail",_,0,.01,-.126),w=a("tailtip",p,0,-.085,-.232);u(p,Mi,[0,0,0],[0,-.085,-.232],.046,.034),c(w,Mi,0,0,0,.034,.034,.034),u(w,Mi,[0,0,0],[0,.026,-.122],.033,.026),u(w,mn,[0,.026,-.122],[0,.097,-.182],.026,.009),c(w,mn,0,.097,-.182,.01,.012,.011),h(_,Pn,[[-.112,.168,.101],[-.046,.204,.124],[.052,.184,.113],[.089,.149,.109]]),h(v,mn,[[-.047,.151,.106],[.146,.146,.121],[.303,.173,.131],[.412,.174,.134],[.47,.128,.112],[.557,.101,.09,.021]]),h(v,Mi,[[.385,.154,.115,-.018],[.512,.133,.108,-.013],[.636,.137,.13,.017],[.72,.147,.112,.033]]),c(v,mn,0,.54,.089,.102,.176,.068,[.25,0,0]),d(v,Qn,0,.245,-.167,.412,.518,.137,.045),d(v,bi,0,.248,-.275,.444,.536,.242,.049),d(v,rh,0,.25,-.328,.449,.536,.027,.011),d(v,ei,0,.248,-.385,.401,.477,.058,.026),d(v,eo,0,.211,-.287,.448,.042,.262,.014),d(v,Pn,0,.541,-.238,.174,.035,.046);for(const m of[-1,1]){d(v,Pn,.076*m,.524,-.238,.033,.048,.046);for(const C of[.063,.411])d(v,Pn,0,C,-.286,.456,.049,.268),d(v,ei,.232*m,C,-.29,.021,.069,.071,.009),d(v,Qn,.243*m,C,-.29,.009,.037,.05,.004),d(v,ei,.138*m,C,-.425,.086,.065,.014,.006),d(v,Qn,.138*m,C,-.434,.057,.038,.007,.002)}const S=[[-.061,.207,.151,.326],[.07,.191,.144,.31],[.235,.183,.148,.316],[.342,.218,.166,.348],[.442,.227,.161,.446],[.492,.184,.144,.563],[.539,.209,.158,.764]];function T(m,[C,P,N,b],I){const D=b+I*(Sd-b);return[m*P*vn(D),C,N*Sr(D)]}function E(m){const C=[],P=[];S.forEach((b,I)=>{for(let D=0;D<=17;D++)if(C.push(...T(m,b,D/17)),I&&D){const O=(I-1)*18+D-1;m===1?P.push(O,O+1,O+18,O+18,O+1,O+19):P.push(O,O+18,O+1,O+18,O+19,O+1)}I&&(u(v,Qn,T(m,S[I-1],0),T(m,b,0),.008),u(v,ei,T(m,S[I-1],.013),T(m,b,.013),.007))});for(const b of[S[0],S.at(-1)])for(let I=0;I<17;I++)u(v,ei,T(m,b,I/17),T(m,b,(I+1)/17),.008,.008,6);const N=new et;N.setAttribute("position",new Pe(C,3)),N.setIndex(P),l(v,N,bi,[0,0,0])}for(const m of[-1,1]){E(m);const C=m*.39;d(v,eo,m*.115,.281,.129,.099,.026,.016,.004,[0,C,m*.155]),d(v,rh,m*.128,.076,.126,.135,.163,.073,.019,[0,C,0]),d(v,bi,m*.134,.077,.143,.128,.153,.067,.014,[0,C,0]),d(v,Qn,m*.144,.069,.173,.069,.083,.014,.005,[0,C,0]),d(v,ei,m*.148,.067,.182,.031,.057,.01,.004,[0,C,0]),d(v,bi,m*.144,.14,.171,.138,.052,.027,.008,[-.217,C,0]),m<0&&d(v,eo,m*.151,.14,.184,.108,.016,.006,.003,[0,C,0]);const P=[[m*.137,.463,-.182],[m*.17,.495,-.033],[m*.17,.453,.116],[m*.167,.363,.127],[m*.176,.236,.094],[m*.195,.126,-.009],[m*.157,.056,-.167]];for(let N=1;N<P.length;N++){const b=vs(...P[N-1]),I=vs(...P[N]),D=I.clone().sub(b);d(v,Pn,...b.lerp(I,.5).toArray(),.055,D.length()+.025,.031,.009,new Ct().setFromUnitVectors(ih,D.normalize()))}for(const[N,b]of[[.414,.141],[.275,.123]])d(v,ei,m*.169,N,b,.068,.05,.017,.006),d(v,Qn,m*.169,N,b+.009,.045,.029,.007,.003);d(v,Qn,m*.101,.214,.115,.184,.039,.027,.006,[0,m*.36,0])}d(v,ei,0,.214,.153,.089,.053,.029,.009),d(v,bi,0,.214,.166,.043,.048,.013,.004),u(v,ei,[.107,.349,.128],[.113,.349,.155],.05,.05,6),u(v,Qn,[.113,.349,.154],[.114,.349,.158],.044,.044,6),u(v,mn,[.114,.349,.158],[.115,.349,.161],.028,.028,6);for(let m=0;m<3;m++)u(v,Pn,[.115,.349,.162],[.115+.027*vn(m*Qs/3),.349-.027*Sr(m*Qs/3),.162],.002,.002,5);c(g,Mi,0,.028,-.004,.224,.212,.194,null,26),c(g,Mi,0,-.047,.013,.205,.163,.188,null,22),c(g,mn,0,-.126,.081,.152,.091,.134,null,18);for(const m of[-1,1]){c(g,Si,m*.123,-.065,.099,.084,.087,.078,[0,m*.307,m*.317],18),c(g,Pa,m*.099,-.085,.135,.074,.065,.068,[0,m*.251,m*.37],16),c(g,Aa,m*.096,.018,.138,.081,.075,.055,[0,m*.42,m*.135],18),c(g,Ra,m*.095,.021,.168,.068,.054,.036,[0,m*.46,m*.147],18),c(g,mn,m*.095,.02,.174,.063,.047,.034,[0,m*.46,m*.15],20);const C=m*.095+.009,P=.189-m*.007;c(g,Ra,C,.021,P,.048,.048,.028,[0,m*.45,0],20),c(g,7684387,C+.002,.017,P+.005,.041,.041,.028,[0,m*.45,0],18),c(g,Ra,C+.005,.023,P+.011,.031,.034,.029,[0,m*.41,0],16),c(g,eo,C-.005,.04,P+.037,.012,.01,.005,null,10),c(g,eo,C+.012,.037,P+.037,.004,.004,.004,null,8),c(g,Si,m*.083,.106+m*.008,.159,.05,.032,.019,[-.37,m*.452,m*.34],16),c(g,Pa,m*.076,.112+m*.008,.17,.032,.022,.008,[-.37,m*.45,m*.34],12)}c(g,mn,0,-.123,.2,.096,.045,.065,null,18),c(g,pM,0,-.108,.212,.117,.026,.062,null,20),c(g,mn,0,-.054,.186,.07,.072,.083,null,18);for(const m of[-1,1]){c(g,mn,m*.047,-.082,.214,.079,.045,.073,[.068,m*.1,-m*.087],20);for(let C=0;C<3;C++)c(g,11239526,m*(.073+.014*(C%2)),-.076-.012*C,.28-.008*(C%2),.003,.003,.003,null,6)}c(g,Aa,0,-.06,.277,.065,.045,.043,null,20),c(g,Aa,0,-.08,.281,.044,.035,.034,null,16);for(const m of[-1,1])c(g,Ra,m*.029,-.063,.314,.014,.011,.006,[0,m*.3,m*.19],12);c(g,6379098,-.012,-.034,.31,.023,.005,.004,[-.42,0,0],12);function A(m,C,P){const N=[],b=[];P.forEach(([O,V,G,K,ue],Se)=>{for(let j=0;j<14;j++)if(N.push(O+K*vn(Qs*j/14),V,G+ue*Sr(Qs*j/14)),Se){const W=(Se-1)*14+j,z=(Se-1)*14+(j+1)%14;b.push(W,z,W+14,W+14,z,z+14)}});const D=new et;D.setAttribute("position",new Pe(N,3)),D.setIndex(b),l(m,D,C,[0,0,0])}const L=a("ear1",g,.151,.066,-.007);A(L,Mi,[[.019,-.072,0,.019,.012],[.058,-.037,0,.08,.037],[.073,.029,0,.096,.052],[.111,.108,0,.094,.04],[.159,.164,0,.068,.03],[.222,.204,0,.019,.012],[.23,.208,0,.001,.001]]),A(L,Si,[[.063,-.018,.041,.009,.006],[.084,.023,.044,.055,.021],[.118,.085,.039,.07,.018],[.159,.135,.031,.05,.014],[.209,.18,.016,.001,.001]]),A(L,14977904,[[.076,.012,.064,.006,.003],[.097,.034,.06,.024,.009],[.124,.078,.053,.044,.009],[.16,.122,.045,.017,.004],[.193,.16,.027,.001,.001]]);const x=a("ear-1",g,-.135,.106,-.016);c(x,Mi,-.043,.028,.016,.093,.094,.065,[.1,0,.53]),A(x,Aa,[[-.185,-.171,.062,.001,.001],[-.177,-.165,.064,.023,.015],[-.147,-.121,.077,.053,.032],[-.121,-.024,.077,.088,.047],[-.09,.033,.066,.084,.052],[-.051,.096,.041,.058,.036],[-.025,.115,.031,.001,.001]]);const y=m=>new De(Mi).lerp(new De(Si),Wa((-m-.083)*9));for(const m of[-1,1]){const C=a("arm"+m,v,m*.221,.387,.002);c(C,y,m*.009,-.037,0,.092,.111,.101),c(C,y,m*.017,-.128,0,.084,.162,.084,[.017,0,m*.065],16),u(C,Si,[m*.023,-.21,.003],[m*.029,-.31,0],.068,.055);const P=a("elbow"+m,C,m*.029,-.304,.001);c(P,Si,0,-.021,0,.065,.092,.064),u(P,Si,[0,-.043,0],[0,-.25,.005],.064,.045),c(P,Pa,-m*.008,-.125,.022,.046,.108,.036,[.01,0,-m*.051]),f(P,Qn,-.217,.061,.064),f(P,bi,-.215,.062,.033);const N=a("paw"+m,P,0,-.246,.007);c(N,Pn,0,-.047,.003,.066,.084,.074),d(N,Ia,.054*m,-.054,.002,.026,.079,.095),d(N,bi,.067*m,-.05,.002,.008,.026,.081,.004);for(let O=0;O<3;O++)c(N,mn,-m*.018,-.104,-.034+.039*O,.043,.033,.026,[0,0,-m*.235],10);c(N,Pn,-m*.034,-.05,.058,.034,.055,.032,[.23,0,-m*.47],12);const b=a("hip"+m,_,.104*m,-.01,0);u(b,Pn,[0,.014,0],[0,-.239,0],.112,.11,16),f(b,Ia,-.225,.114,.024),d(b,Ia,m*.082,-.132,.063,.118,.132,.072,.013,[0,m*.692,0]),d(b,Pn,m*.096,-.097,.079,.125,.054,.065,.013,[0,m*.692,0]),d(b,ei,m*.112,-.132,.099,.032,.042,.016,.004,[0,m*.692,0]),u(b,Si,[0,-.221,0],[0,-.364,.013],.089,.067);const I=a("knee"+m,b,0,-.361,.012);c(I,Pa,0,-.007,.01,.073,.084,.069),u(I,Si,[0,-.012,0],[0,-.257,-.012],.068,.046),u(I,Pn,[0,-.173,-.007],[0,-.331,-.014],.059,.052),u(I,bi,[0,-.175,-.007],[0,-.192,-.007],.06,.06);const D=a("foot"+m,I,0,-.345,-.015);c(D,Pn,0,-.027,.024,.089,.087,.155),c(D,Ia,0,-.046,.122,.088,.059,.113),c(D,bi,0,-.066,.083,.094,.034,.161),c(D,mn,0,-.084,.082,.096,.033,.168),c(D,Qn,0,-.107,.087,.092,.019,.157);for(let O=0;O<3;O++)u(D,mn,[-.046,.034-.013*O,.057+O*.035],[.046,.032-.013*O,.061+O*.035],.006,.006,6)}const M=new et;M.setAttribute("position",new Pe(n,3)),M.setAttribute("normal",new Pe(e,3)),M.setAttribute("color",new Pe(t,3)),M.setAttribute("skinIndex",new Fs(i,4)),M.setAttribute("skinWeight",new Pe(r,4)),M.setIndex(s);const R=new Bs({vertexColors:!0,roughness:.69,metalness:.021});return{g:M,material:R,rig:_,order:o.map(m=>m.name),users:0}}function gM(){const n=sh??=mM(),e=new Mn,t=n.rig.clone(),i=h=>t.getObjectByName(h),r=i("chest"),s=i("head"),o=i("tail"),a=i("tailtip"),l=[-1,1].map(h=>({s:h,ear:i("ear"+h),arm:i("arm"+h),elbow:i("elbow"+h),paw:i("paw"+h),hip:i("hip"+h),knee:i("knee"+h),foot:i("foot"+h)})),c=new Os(n.order.map(i),n.order.map(()=>new je)),u=new vc(n.g,n.material);u.name="Cargo Dog",u.add(t),u.bind(c,new je),u.boundingSphere=new On(vs(0,.923,0),1.42),u.castShadow=u.receiveShadow=!0,e.name="Cargo Dog",e.add(u),n.users++;let f=!1;return e.userData.dispose=()=>{f||(f=!0,c.dispose(),e.remove(u),--n.users===0&&(n.g.dispose(),n.material.dispose(),sh=void 0))},e.userData.update=(h,d=0,_=0,v=!1,g=0,p=!1)=>{const w=p?0:Wa(_),S=p?0:Wa(d)*(1-w),T=v&&!p?1:0,E=Wa(g),A=h*12.8,L=vn(h*2.53),x=vn(A),y=p?-.16:S*.114*x;t.position.y=.84-.363*w-.057*T+S*(.026*x*x-.035),r.position.y=.071+.006*L,r.rotation.set(.038+.274*S-.424*w+.112*T,y,.042*S*Sr(A)),s.rotation.set(-.057-.226*S+.326*w-.081*T+.024*L,p?-.125+.055*vn(h*1.26):-y*.88+.088*vn(h*1.26),p?.005+.018*vn(h*1.74+.7):.029*x*S);const M=h*(p?5.24:7.78);o.rotation.set(.17+.18*L-.35*T,.641*vn(M),.16*vn(M+.51)),a.rotation.set(.185*L,.326*vn(M-.88),0);for(const{s:R,ear:m,arm:C,elbow:P,paw:N,hip:b,knee:I,foot:D}of l){const O=R*x*S;m.rotation.set(.15*S*Sr(2*A+.49)+.2*T,R*.088*L,R*(.018+.045*L+.122*S*vn(A+.23)+.237*T));const V=w*(R>0?1.37:1.53)+(1-w)*(T?R>0?1.09:.26:.122+.731*O),G=w*(R>0?.284:1.957)+(1-w)*(T?1.11:.222+.915*S*Math.max(0,-R*Sr(A)));if(b.rotation.set(-V,R*.094,R*(.14+.051*w)),I.rotation.x=G,D.rotation.set((V-G)*.781-.09*S-.236*w,R*.051,0),p){R<0?(C.rotation.set(-.36,.13,-.15),P.rotation.set(-2.622+.015*L,0,.33),N.rotation.set(.32,.3,.03)):(C.rotation.set(.16,-.22,.35),P.rotation.set(-.702,0,-.81),N.rotation.set(.32,0,.028));continue}const K=R>0?E:0;let ue=.08+.811*O,Se=-.447-.861*S;T&&(ue=R>0?.671:-.23,Se=-.856);const j=.104+.038*S+.482*w+.67*T;C.rotation.set(ue-.978*K+.31*w,R*-.16,R*j),P.rotation.set(Se-.381*w-.074*L+.191*K,R*.106,-R*.214),N.rotation.set(-.154-.123*K,0,R*.056)}},e.userData.update(0),e}const{PI:bd,sin:gt,cos:ri,abs:us,sign:_M,pow:Xa,max:vM}=Math,Ed=2*bd,fs=(...n)=>new H(...n),ti=(n=0,e=0,t=0)=>new Nt(e,t,n),sn=(n,e,t)=>n+(e-n)*t,Ln=n=>Math.max(0,Math.min(1,n)),Hn=15706496,dl=13996402,xM=13138278,yM=9717302,to=4271397,no=2694685,MM=5980211,Bi=1645346,ss=3159102,La=10202785,pl=8558470,ml=16777215,gl=3074815;let oh;function bt(n,e=.87,t=16,i=0){const r=[],s=[],o=c=>_M(c)*Xa(us(c),e);for(const[c,u,f,h=0,d=0]of n)for(let _=0;_<t;_++){const v=Ed*_/t,g=1+i*(gt(v*9+c*4)+.5*gt(v*14-c*7));r.push(d+u*o(gt(v))*g,c,h+f*o(ri(v))*g)}for(let c=1;c<n.length;c++)for(let u=0;u<t;u++){const f=(c-1)*t+u,h=(c-1)*t+(u+1)%t;s.push(f,h,h+t,f,h+t,f+t)}const a=(n.length-1)*t;for(let c=1;c<t-1;c++)s.push(0,c+1,c,a,a+c,a+c+1);const l=new et;return l.setAttribute("position",new Pe(r,3)),l.setIndex(s),l.computeVertexNormals(),l}function SM(){const n=[],e=[],t=[],i=[],r=[],s=[],o=[],a=[];let l;function c(b,I,D,O,V=0){const G=new Ho;return G.name=b,G.position.set(D,O,V),I&&I.add(G),l=n.push(G)-1,G}function u(b,I,D=[0,0,0],O,V=0){O&&b.applyQuaternion(O.isQuaternion?O:new Ct().setFromEuler(O)),b.translate(...D);const G=b.attributes.position,K=b.attributes.normal,ue=new De(I),Se=e.length/3;for(let j=0;j<G.count;j++)e.push(G.getX(j),G.getY(j),G.getZ(j)),t.push(K.getX(j),K.getY(j),K.getZ(j)),i.push(ue.r,ue.g,ue.b),r.push(I===La?-1:V),s.push(l,0,0,0),o.push(1,0,0,0);if(b.index)for(const j of b.index.array)a.push(Se+j);else for(let j=0;j<G.count;j++)a.push(Se+j)}function f(b,I,D,O,V,G,K,ue,Se=0,j=12){u(new Nr(1,j,Math.round(j*.64)).scale(V,G,K),b,[I,D,O],ue,Se)}function h(b,I,D,O,V=O,G=0){const K=fs(...I),ue=fs(...D),Se=ue.clone().sub(K);u(new hi(V,O,Se.length(),8),b,K.lerp(ue,.5).toArray(),new Ct().setFromUnitVectors(fs(0,1,0),Se.normalize()),G)}function d(b,I,D,O=0){const V=new hu(I.map(G=>fs(...G)));u(new Mc(V,Math.max(8,I.length*3),D,5),b,void 0,null,O)}const _=c("pelvis",null,0,.928);u(bt([[-.103,.149,.091],[-.042,.188,.117],[.045,.179,.111],[.072,.162,.107]]),Bi);const v=c("chest",_,0,.072),g=e.length/3;u(bt([[-.132,.225,.155],[-.11,.226,.155],[-.034,.216,.15],[.095,.189,.123],[.23,.21,.131],[.312,.224,.14],[.39,.23,.129],[.435,.208,.109],[.475,.145,.098],[.499,.093,.083]],.8,36,.015),La),u(bt([[-.126,.226,.156],[-.122,.227,.157]],.8,36,.015),pl);const p=e.length/3;u(bt([[.44,.08,.072],[.509,.076,.072],[.58,.063,.068],[.68,.067,.065]]),dl),u(bt([[.47,.126,.1],[.486,.114,.098],[.507,.084,.08]],1,24),pl),u(bt([[.477,.119,.101],[.486,.114,.099],[.509,.086,.079]],1,24),La);const w=[];for(let b=0;b<=32;b++){const I=(b-16)/16;w.push([I*.086,.303+us(I)**1.59*.187,.145-.062*I*I+.013*gt(us(I)*bd)])}d(7832204,w,.0037,.09);for(let b=1;b<w.length;b++)h(b%2?13951723:16579838,w[b-1],w[b],.0035,.0035,.52);for(const b of[-1,1])d(14214383,[[b*.086,.49,.083],[b*.085,.498,.009],[b*.069,.491,-.062],[0,.486,-.083]],.0031,.44);c("head",v,0,.696,.009);const S=[[-.161,.033,.053,.048],[-.155,.055,.068,.04],[-.144,.073,.08,.031],[-.126,.087,.088,.024],[-.109,.098,.092,.022],[-.092,.102,.098,.02],[-.072,.106,.103,.017],[-.052,.109,.108,.014],[-.032,.114,.114,.01],[-.016,.116,.12,.005],[.001,.115,.119,.003],[.022,.113,.122,.002],[.048,.115,.124,.001],[.08,.118,.12],[.104,.115,.114],[.134,.096,.095],[.153,.055,.06]],T=e.length/3;u(bt(S,.87,52),Hn);const E=new De(5522233),A=new De(15177092);for(let b=T;b<e.length/3;b++){const I=us(e[3*b]),D=e[3*b+1],O=e[3*b+2],V=-.136+.104*Xa(I/.114,2.15),G=Ln((V-D+.016)*32),K=new De(Hn),ue=Ln(1-((I-.063)/.046)**2-((D+.035)/.044)**2)*Ln(O*12);K.lerp(A,ue*.44).lerp(E,G*(.36+.15*gt(b*17.37))),i.splice(3*b,3,K.r,K.g,K.b)}function L(b,I){const D=Math.max(1,S.findIndex(Se=>Se[0]>=I)),O=S[D-1],V=S[D],G=Ln((I-O[0])/(V[0]-O[0])),K=sn(O[1],V[1],G),ue=sn(O[2],V[2],G);return sn(O[3]||0,V[3]||0,G)+ue*Xa(Ln(1-Xa(us(b)/K,2/.87)),.87/2)}for(let b=0;b<270;b++){const I=.19*(b*.618033989%1-.5),D=-.154+b*.758031%1*.105;if(D>-.122+.092*(I/.114)**2||I*I/.088**2+(D+.111)**2/.053**2>1.02)continue;const O=L(I,D),V=[9397587,12224880,10516062][b%3];h(V,[I,D,O],[I*.995,D+.002+.001*gt(b),O+.001],69e-5,33e-5)}for(const b of[-1,1]){f(dl,b*.113,-.032,-.003,.019,.034,.022,ti(-b*.16)),f(xM,b*.123,-.029,.011,.01,.022,.009,ti(-b*.2)),f(Hn,b*.119,-.035,.018,.007,.011,.005);const I=b*.33,D=ti(-b*.05,0,I);f(13011570,b*.052,.004,.113,.035,.017,.005,D),f(16773347,b*.052,.003,.116,.031,.012,.006,D,0,18),f(6439720,b*.05,.004,.121,.0118,.0115,.005,D),f(2366236,b*.05,.005,.124,.0073,.0086,.003,D),f(ml,b*.05-.003,.008,.127,.0028,.0028,.0018,null,.68,7),d(no,[[b*.021,.004,.124],[b*.049,.014,.122],[b*.082,.001,.104]],.0023),d(13338995,[[b*.025,.015,.123],[b*.051,.021,.119],[b*.075,.012,.11]],.0016),d(to,[[b*.024,.031,.125],[b*.046,.039,.121],[b*.07,.038,.107]],.0066),h(to,[b*.067,.039,.109],[b*.092,.026,.088],.0066,.0018),f(dl,b*.017,-.052,.13,.012,.009,.01),f(yM,b*.014,-.056,.138,.005,.0026,.002),d(11762524,[[b*.005,-.067,.124],[b*.027,-.069,.122],[b*.047,-.078,.115]],.0042);for(let O=0;O<9;O++){const V=b*(.005+O*.0048),G=-.063-O*O*173e-6;h(8542535,[V,G,L(V,G)+.004],[V+b*.0028,G-.006,L(V,G)+.005],89e-5,37e-5)}f(12478812,b*.021,-.084,.119,.024,.0055,.0045,ti(-b*.05,0,b*.13)),d(8470075,[[0,-.088,.123],[b*.023,-.088,.122],[b*.045,-.083,.114]],.0019)}f(13728362,0,-.093,.117,.031,.007,.0055),u(bt([[-.058,.012,.009,.134],[-.051,.018,.019,.134],[-.037,.015,.022,.131],[-.014,.011,.017,.122],[.018,.008,.01,.118]],.94,18),Hn);for(const[b,I,D]of[[.045,-.061,.0031],[.066,-.085,.002],[-.082,-.045,.0017],[-.047,-.022,.0013]])f(7750710,b,I,L(b,I)+7e-4,D,D,.0018,ti(0,0,b*6),0,9);f(no,0,.039,-.052,.122,.13,.097,null,0,20),u(bt([[.079,.125,.114,-.009],[.106,.135,.131,-.005],[.14,.125,.13,-.007],[.151,.098,.102,-.015],[.157,.047,.069,-.017]],.83,24),no);for(const b of[-1,1]){for(let I=0;I<5;I++){const D=b*(.108-I*.007),O=.053-I*.012,V=.028-I*.032;f(I%2?to:no,D,O,V,.022,.07,.03,ti(-b*.09,-.19))}u(bt([[-.017,.006,.012,.03],[.03,.013,.042,.029],[.102,.017,.069,.008],[.132,.016,.05,.004]],.96,12),to,[b*.112,0,0])}function x(b,I,D,O,V,G,K,ue){u(bt([[0,V*.54,V*.6],[.24*G,V,V*.8,ue*.11,K*.09],[.54*G,V*.98,V*.92,ue*.39,K*.29],[.8*G,V*.58,V*.64,ue*.8,K*.62],[G,V*.052,V*.047,ue,K]],.93,9),b,[I,D,O])}for(let b=0;b<4;b++)for(let I=0;I<11;I++){const D=(I-5)*.021+.003*gt(b*4+I),O=.093+.017*gt(b*.82)-.018*(D/.1)**2+.006*ri(I*1.83+b),V=.107-b*.045-D*D*3.3,G=.027+.006*ri(I*1.53+b),K=.079+.011*gt(I*3.49+b*47),ue=.033*gt(I*.31-.36)+.019*gt(I*4.39-b);x([to,no,4797742,3680546][(I+b)%4],D,O,V,G,K,ue,-.018+.026*gt(I*1.43)),b===0&&x(I%3?4730918:MM,D-.006,O+.004,V+.019,.012,K*.86,ue*.98,.012*ri(I*3.14))}for(const b of[-1,1]){const I=c("arm"+b,v,b*.23,.39);u(bt([[-.304,.054,.056],[-.227,.058,.062],[-.159,.068,.066],[-.094,.066,.062]]),Hn),u(bt([[-.174,.093,.103],[-.154,.095,.106],[-.108,.088,.102],[-.029,.095,.109],[.033,.078,.083,0,-b*.021],[.064,.041,.071,0,-b*.043]],.94,24,.023),La),u(bt([[-.168,.094,.104],[-.165,.095,.105]],.94,24,.023),pl);const D=c("elbow"+b,I,0,-.302);if(f(Hn,0,0,0,.055,.06,.057),u(bt([[-.258,.034,.036],[-.215,.037,.042],[-.14,.047,.05],[-.069,.057,.061,.005],[-.017,.053,.054]]),Hn),b>0){u(bt([[-.25,.04,.046],[-.213,.044,.048]]),Bi);for(let G=0;G<10;G++){const K=G*.628;h(ss,[.043*ri(K),-.247,.046*gt(K)],[.045*ri(K),-.216,.048*gt(K)],.0024)}h(6713722,[.034,-.23,0],[.049,-.23,0],.031,.031),h(1450029,[.049,-.23,0],[.051,-.23,0],.026,.026),u(new Rr(.024,.0015,5,28),6853280,[.051,-.23,0],ti(0,0,1.571),.38),h(9890811,[.052,-.23,0],[.052,-.215,.008],.0015,.001,.6),h(9890811,[.052,-.23,0],[.052,-.24,.006],.0015,.001,.6)}c("hand"+b,D,0,-.249),f(Hn,0,-.048,0,.032,.067,.051);for(let G=0;G<4;G++){const K=.034-G*.022,ue=.037+(G===1?.009:G===3?-.009:0),Se=b>0&&G<2;f(Hn,-b*.004,-.092,K,.012,ue,.013,ti(-b*.21)),f(Hn,-b*(Se?.016:.026),-.087-ue-(Se?.015:0),K+(Se?.004:0),.012,.026,.011,ti(-b*(Se?.36:1.1)))}f(Hn,-b*.029,-.051,.045,.018,.044,.021,ti(-b*.63));const O=c("hip"+b,_,b*.101,-.012);u(bt([[-.417,.071,.077],[-.389,.076,.082],[-.359,.073,.081],[-.332,.081,.086],[-.315,.077,.084],[-.275,.085,.096],[-.144,.101,.115],[-.082,.104,.118],[-.05,.106,.112],[.024,.09,.099]],.85,22,.019),Bi),d(ss,[[b*.099,-.053,.033],[b*.101,-.136,.032],[b*.075,-.353,.023],[b*.07,-.408,.021]],.0022),d(6313040,[[-b*.029,-.067,.115],[b*.052,-.11,.106],[b*.095,-.11,.056]],.0029),f(11835762,b*.073,-.108,.087,.004,.004,.004);for(let G=0;G<3;G++)h(ss,[b*.043,-.316-G*.028,.067],[-b*.024,-.341-G*.024,.078],.0028,.001);const V=c("knee"+b,O,0,-.407);f(Bi,0,0,0,.072,.074,.078),u(bt([[-.402,.061,.074],[-.37,.065,.075],[-.348,.058,.066],[-.329,.064,.069],[-.309,.059,.065],[-.232,.062,.067,-.003],[-.137,.072,.079,-.01],[-.082,.074,.082,-.007],[-.039,.07,.075],[-.012,.074,.078]],.85,22,.022),Bi),u(bt([[-.405,.064,.075],[-.374,.067,.077]],.84,20,.02),ss),d(ss,[[b*.067,-.01,.021],[b*.071,-.12,.014],[b*.06,-.265,.014],[b*.061,-.388,.015]],.0025),c("shoe"+b,V,0,-.39),u(bt([[-.115,.077,.147,.064],[-.105,.082,.157,.064],[-.086,.084,.158,.064]],.64),Bi),u(bt([[-.103,.083,.159,.064],[-.076,.085,.159,.064],[-.064,.08,.147,.057]],.61),ml),u(bt([[-.074,.079,.151,.059],[-.042,.077,.142,.054],[-.019,.07,.11,.022],[.013,.064,.076,-.006],[.026,.055,.06,-.006]],.69),ss),f(Bi,0,-.046,.137,.074,.037,.071);for(let G=0;G<4;G++)h(ml,[-.046,-.006-.008*G,.063+G*.02],[.046,-.006-.008*G,.065+G*.02],.004);h(gl,[b*.08,-.058,.074],[b*.066,-.008,-.049],.006,.01,.53),h(Bi,[-.034,-.046,-.086],[.034,-.046,-.086],.014)}c("card",_.getObjectByName("hand1"),0,-.205,0);const y=465718,M=15050810;function R(b,I,D,O,V,G,K,ue,Se=0){const j=new du,W=b*.5,z=I*.5;j.moveTo(-W+O,-z),j.lineTo(W-O,-z),j.quadraticCurveTo(W,-z,W,-z+O),j.lineTo(W,z-O),j.quadraticCurveTo(W,z,W-O,z),j.lineTo(-W+O,z),j.quadraticCurveTo(-W,z,-W,z-O),j.lineTo(-W,-z+O),j.quadraticCurveTo(-W,-z,-W+O,-z),u(new yc(j,{depth:D,bevelEnabled:!1,curveSegments:4}),V,[G,K,ue-D*.5],null,Se)}R(.18,.111,.005,.012,gl,0,0,0,.98),R(.176,.107,.006,.01,y,0,0,0,.32);for(const b of[-1,1]){const I=.0036*b;for(let D=0;D<3;D++){const O=.026+D*.025,V=new et;V.setAttribute("position",new Pe([O-.09,-.053,I,O-.077,-.053,I,.087,.053-O*.7,I,.087,.044-O*.7,I],3)),V.setIndex(b>0?[0,1,3,3,1,2]:[0,3,1,3,2,1]),V.computeVertexNormals(),u(V,[1401735,gl,1154493][D],void 0,null,.9)}R(.03,.022,.0017,.003,M,-.053,.004,I,.73);for(const D of[-1,1])h(10445596,[-.053+D*.006,-.007,I*1.3],[-.053+D*.006,.015,I*1.3],65e-5),h(10445596,[-.053+D*.006,.004,I*1.3],[-.053+D*.015,.004,I*1.3],65e-5);R(.011,.009,.0018,.0016,16768387,-.053,.004,I*1.31,.76),f(16237649,.061,.033,I,.0074,.0074,.001,null,.93,11);for(let D=0;D<10;D++){const O=D*Ed/10;h(M,[.061+ri(O)*.009,.033+gt(O)*.009,I],[.061+ri(O)*.012,.033+gt(O)*.012,I],73e-5,52e-5,.94)}}_.updateMatrixWorld(!0);const m=n.map(b=>b.getWorldPosition(fs())),C=[-1,1].map(b=>n.findIndex(I=>I.name==="hip"+b));for(let b=0;b<e.length/3;b++){const I=b*3,D=b*4,O=m[s[D]];if(b>=g&&b<p){const V=e[I],G=e[I+1],K=Ln((.09-G)/.12),ue=K*Ln((-.01-G)/.09)*Ln(us(V)*22);s[D+1]=0,s[D+2]=C[+(V>0)],o[D]=1-K,o[D+1]=K-ue,o[D+2]=ue}e[I]+=O.x,e[I+1]+=O.y,e[I+2]+=O.z}const P=new et;P.setAttribute("position",new Pe(e,3)),P.setAttribute("normal",new Pe(t,3)),P.setAttribute("color",new Pe(i,3)),P.setAttribute("glow",new Pe(r,1)),P.setAttribute("skinIndex",new Fs(s,4)),P.setAttribute("skinWeight",new Pe(o,4)),P.setIndex(a);const N=new Bs({vertexColors:!0,roughness:.81});return N.onBeforeCompile=b=>{b.vertexShader=`attribute float glow; varying float lum;
`+b.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 lum=glow;`),b.fragmentShader=`varying float lum;
`+b.fragmentShader.replace("#include <opaque_fragment>",`if(lum<-.5){
           vec2 grain=fract(gl_FragCoord.xy*vec2(.231,.121));
           float yarn=fract(34.267*(grain.x+grain.y)*(grain.y+.47*grain.x));
           outgoingLight*=.962+.076*yarn;
         }else{outgoingLight=mix(outgoingLight,diffuseColor.rgb,lum);}
         #include <opaque_fragment>`)},{geo:P,mat:N,rig:_,order:n.map(b=>b.name),uses:0}}function bM(){const n=oh??=SM();n.uses++;const e=new Mn;e.name="Andrew";const t=n.rig.clone(),i=_=>t.getObjectByName(_),r=n.order.map(i);t.updateMatrixWorld(!0);const s=new Os(r),o=new vc(n.geo,n.mat);o.name="Andrew",o.add(t),o.bind(s,new je),o.boundingSphere=new On(fs(0,.94,0),1.45),o.castShadow=o.receiveShadow=!0,e.add(o);const a=i("chest"),l=i("head"),c=i("card"),u=new Ct,f=new Nt,h=[-1,1].map(_=>({s:_,arm:i("arm"+_),elbow:i("elbow"+_),hand:i("hand"+_),hip:i("hip"+_),knee:i("knee"+_),shoe:i("shoe"+_)}));let d=!1;return e.userData.dispose=()=>{d||(d=!0,s.dispose(),--n.uses===0&&(n.geo.dispose(),n.mat.dispose(),oh=null),e.clear())},e.userData.update=(_,v=0,g=0,p=!1,w=0,S=!1,T=1)=>{const E=S?0:Ln(g),A=S?0:Ln(v)*(1-E),L=!S&&p,x=Ln(w),y=_*11.7+.72,M=gt(_*2.3);t.position.y=.928-.031*A+.012*gt(y)**2*A-.415*E-(L?.076:0);const R=S?-.24+.038*gt(_):.14*gt(y)*A;a.position.y=.072+M*.006,a.rotation.set(.019+A*.287-E*.408+(L?.154:0),R,S?.028:-.04*ri(y)*A),l.rotation.set(-.01-A*.212+E*.34-.026*M,-R*.91+.056*gt(_*1.35),S?-.07+.037*gt(_*1.4):0);for(const{s:K,arm:ue,elbow:Se,hand:j,hip:W,knee:z,shoe:J}of h){const ce=K*gt(y)*A;let fe=.1+.62*ce,ae=.21+.84*A*vM(0,-K*ri(y));S&&(fe=K>0?.22:.02,ae=K>0?.18:.1),L&&(fe=K>0?1.09:.18,ae=K>0?.95:1.07),fe=sn(fe,K>0?1.31:1.5,E),ae=sn(ae,K>0?.28:1.9,E),W.rotation.set(-fe,K*.1,K*(S?.155:.073+E*.067)),z.rotation.x=ae,J.rotation.set((fe-ae)*.88-.12*A-(K>0?.53:.15)*E,K*.061,0);let Ee=.136+ce*.86,B=-.27-A*.92,ne=.144;S&&(Ee=K>0?-.37+.052*M:.21,B=K>0?-2.29-.082*M:-.48,ne=K>0?.45:.14),L&&(Ee=K>0?.83:-.35,B=-.79,ne=.85),ue.rotation.set(sn(Ee,.2,E)-x*.34,K*(S?.38:-.09),K*sn(ne,.56,E)),Se.rotation.set(sn(B,-1.03,E)-x*.48,K*.07,-K*.064),j.rotation.set(K>0&&S?.18:.1,K>0?.43:0,K>0&&S?.06:K*.12)}const m=Ln(T),C=(K,ue)=>Vo.smoothstep(m,K,ue),P=C(0,.14)*(1-C(.14,.29)),N=C(.14,.31)*(1-C(.42,.94)),b=C(.21,.315)*(1-C(.35,.64));a.rotation.y+=.4*P-.44*N,a.rotation.x+=.092*N,l.rotation.y+=-.33*P+.33*N;const{arm:I,elbow:D,hand:O}=h[1],V=P+N;I.rotation.x=sn(I.rotation.x,.29,P),I.rotation.x=sn(I.rotation.x,-1.49,N),I.rotation.z=sn(I.rotation.z,.78,P),I.rotation.z=sn(I.rotation.z,.21,N),I.rotation.y+=.38*P-.07*N,D.rotation.x=sn(sn(D.rotation.x,-2.1,P),-.37,N),O.rotation.z+=.54*P-.79*b,O.rotation.x+=-.4*P+.79*b,O.rotation.y+=b*.42,h[0].arm.rotation.x+=.27*N-.22*P;const G=S?1:0;c.position.set(-.024,-.196-G*.049-.005*M,.038),c.scale.setScalar((m<.3?1:Math.max(1e-4,C(.79,1)))*(S?1.04:.86)),u.copy(a.quaternion).multiply(I.quaternion).multiply(D.quaternion).multiply(O.quaternion).invert(),f.set(-.08+P*.49+b*1.37,.12+gt(_*1.54)*.14+V*.42,.2+.04*M-.6*P+.75*b),c.quaternion.setFromEuler(f).premultiply(u)},e.userData.update(0),e}const EM=5.35,TM=9.2,CM=1.35,ah=22,wM=8.8,AM=8.05,RM=.74,PM=1.05,IM=.105,LM=.14,DM=Array.from({length:16},(n,e)=>{const t=e*Math.PI/8;return[Math.cos(t),Math.sin(t)]});function io(n,e,t,i){return!(e>21&&t<-216)&&!n.blocked(e,t)&&n.floor(e,t)-i<=.39}function UM(n,e,t){const{x:i,y:r,z:s,vx:o,vz:a}=n,l=o*t,c=a*t;if(io(e,i+l,s+c,r)){n.x+=l,n.z+=c;return}let u=0,f=0,h=0,d=0;for(const[g,p]of DM)io(e,i+g*.315,s+p*.315,r)||(h+=g,d+=p);const _=h*h+d*d,v=o*h+a*d;if(_>.1&&v>0){const g=o-h*v/_,p=a-d*v/_;io(e,i+g*t,s+p*t,r)&&(u=g,f=p)}o*o>u*u+f*f&&io(e,i+l,s,r)&&(u=o,f=0),a*a>u*u+f*f&&io(e,i,s+c,r)&&(u=0,f=a),n.vx=u,n.vz=f,n.x+=u*t,n.z+=f*t}function NM(n,e){const t=n.vx/n.speed,i=n.vz/n.speed;for(const r of[-1,1]){const s=n.x-i*r*.61,o=n.z+t*r*.61,a=e.wall||e.blocked;if(a(s,o)&&a(s+t*.85,o+i*.85)&&a(s-t*.64,o-i*.64))return r}return 0}function Da(n,e){n.vy=e?AM:wM,n.grounded=!1,n.sliding=0,n.jumpBuffer=0,n.coyote=0,n.airJump=!e,n.thrust=e?.22:0,n.jumpKind=e?"thrust":"jump"}function FM(n,e,t,i,r){if(n.sliding>0){const c=n.vx*t-n.vz*e,u=Math.max(-1,Math.min(1,c/Math.max(n.speed,.1)))*1.9*r,f=Math.cos(u),h=Math.sin(u),d=Math.max(0,1-(n.sliding>.5?4.5:10.1)*r/Math.max(n.speed,.1)),_=n.vx;n.vx=(_*f-n.vz*h)*d,n.vz=(_*h+n.vz*f)*d;return}if(!n.grounded){const c=Math.exp(-.24*r);if(n.vx*=c,n.vz*=c,!(e||t))return;i=Math.max(i,n.speed*c)}const s=i*e-n.vx,o=i*t-n.vz,a=Math.hypot(s,o),l=n.grounded?e||t?n.vx*e+n.vz*t<0?93:64:78:21;a<=l*r?(n.vx=i*e,n.vz=i*t):(n.vx+=s*l*r/a,n.vz+=o*l*r/a)}function OM(n,e,t,i){n.x??=0,n.z??=0,n.yaw=e.yaw??n.yaw??0;const r=t.floor(n.x,n.z);if(n.y??=r,n.vx??=0,n.vz??=0,n.vy??=0,n.speed=Math.hypot(n.vx,n.vz),n.grounded??=n.y<=r+.001&&n.vy<=0,n.airJump??=!0,n.sliding??=0,n.slideCooldown??=0,n.coyote??=0,n.jumpBuffer??=0,n.slideBuffer??=0,n.wall??=0,n.wallTime??=0,n.thrust??=0,n.wallLock??=0,e.slide&&(n.slideBuffer=.19),n.jumpKind="",n.landed=!1,e.jump&&(n.jumpBuffer=LM),!Number.isFinite(i)||i<=0)return n;const s=e.forward||0,o=e.right||0,a=Math.cos(n.yaw),l=Math.sin(n.yaw),c=Math.max(1,Math.hypot(s,o)),u=(a*o-l*s)/c,f=(-l*o-a*s)/c,h=(e.sprint?TM:EM)*(e.boost?CM:1)*(e.mobility??1),d=Math.min(i,.25),_=Math.ceil(d*120),v=d/_;for(let g=0;g<_;g++){if(n.grounded&&(n.coyote=IM,n.airJump=!0,n.wallTime=n.wallLock=n.thrust=0),n.wallLock=Math.max(0,n.wallLock-v),n.wall=!n.grounded&&!n.wallLock&&n.wallTime<1.24&&n.speed>4.9&&n.y-t.floor(n.x,n.z)>.37&&n.vy<3.4&&s>.28?NM(n,t):0,n.wall&&(n.wallTime+=v,n.vy=Math.max(n.vy,-.78),n.thrust=0),n.slideBuffer>0&&n.grounded&&!n.slideCooldown&&n.speed>=4){n.slideBuffer=0;const w=e.boost?16.75:13.25,S=Math.min(w,n.speed+4.25)/n.speed;n.vx*=S,n.vz*=S,n.speed*=S,n.sliding=RM,n.slideCooldown=PM}if(n.jumpBuffer>0)if(n.wall){const w=n.wall*6.5/n.speed,S=n.vx;n.vx+=n.vz*w,n.vz-=S*w,Da(n,!1),n.wall=0,n.wallLock=.38,n.jumpKind="wall"}else n.grounded||n.coyote>0?Da(n,!1):n.airJump&&(n.vy>=0||n.y-t.floor(n.x,n.z)>.25)&&Da(n,!0);if(e.jumpHeld||(n.thrust=0),n.thrust>0&&(n.vy+=12*Math.min(v,n.thrust),n.thrust=Math.max(0,n.thrust-v)),n.sliding&&n.vx*u+n.vz*f<-n.speed*.66&&(n.sliding=0),n.wall){const w=Math.max(1,9.9/n.speed);n.vx*=w,n.vz*=w}else FM(n,u,f,h,v);UM(n,t,v),n.speed=Math.hypot(n.vx,n.vz);const p=t.floor(n.x,n.z);n.grounded&&n.y-p<=.26?(n.y=p,n.vy=0):(n.grounded=!1,n.y+=n.vy*v-.5*ah*v*v,n.vy-=ah*v,n.y<=p&&n.vy<=0&&(n.landed=!0,n.grounded=!0,n.airJump=!0,n.y=p,n.vy=0,n.jumpBuffer>0&&Da(n,!1))),(!n.grounded||n.speed<3.2)&&(n.sliding=0),n.sliding=Math.max(0,n.sliding-v),n.slideCooldown=Math.max(0,n.slideCooldown-v),n.jumpBuffer=Math.max(0,n.jumpBuffer-v),n.slideBuffer=Math.max(0,n.slideBuffer-v),n.grounded&&(n.wall=0),n.coyote=Math.max(0,n.coyote-v)}return n}const Mt=[{name:"Cargo Dog",color:"#ff652b",power:"Express Delivery",info:"Run 35% faster for 4 seconds.",duration:4,cool:16},{name:"Andrew",color:"#48e3ff",power:"On My Card",info:"Throw a credit card for up to 67 damage.",duration:.6,cool:12},{name:"Roof Dog",color:"#ffcf48",power:"Skybound",info:"Launch into a giant leap. Jump again for a second boost.",duration:1.55,cool:12},{name:"Keston",color:"#b4f45c",power:"Stink attack",info:"Q drops a poison cloud. G throws a stink grenade.",duration:4.5,cool:16}],ci=["Sky","Mint","Lilac","Gold","Dash","Kite","Flux"],zi=n=>n.y+(n.sliding>0?.89:1.59),Td=n=>[...n].sort((e,t)=>t.score-e.score||e.deaths-t.deaths||e.id-t.id),zt=(n,e,t)=>Math.max(e,Math.min(t,n)),Ua=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),gn=Math.sin,jt=Math.cos;function Cd(n){const e=(t,i)=>Number.isFinite(t)?zt(t,-i,i):0;return{forward:e(n.forward,1),right:e(n.right,1),sprint:!!n.sprint,jump:!!n.jump,jumpHeld:!!n.jumpHeld,melee:!!n.melee,press:!!n.press,slide:!!n.slide,ability:!!n.ability,throwGas:!!n.throwGas,reload:!!n.reload,fire:!!n.fire,zoom:!!n.zoom,yaw:e(n.yaw,1e5),pitch:e(n.pitch,1.45)}}function _u(n,e,t,i){const r=Zp(n,e,i);OM(n,{...r,boost:n.hero===0&&n.active>0},t.world,i),n.pitch=e.pitch||0}const E0=.18,kM=32,_l=30;function BM(n,e,t=0){const i=e.map(({id:x,hero:y})=>({id:x,hero:y,bot:!1}));for(let x=0;x<t;x++){const y=Mt.findIndex((M,R)=>i.every(m=>m.hero!==R));i.push({id:4+x,hero:y>=0?y:x%Mt.length,bot:!0})}const r={players:i,clock:-3,winner:-1,events:[],time:0,clouds:[],orbs:[],cards:[]};let s=0;function o(x){x.safe=0,x.lastFire=r.clock,r.cards.push({id:++s,owner:x.id,release:r.clock+E0,distance:0,x:x.x,y:zi(x),z:x.z,dx:-gn(x.yaw)*jt(x.pitch),dy:gn(x.pitch),dz:-jt(x.yaw)*jt(x.pitch)})}function a(x){r.cards.length&&(r.cards=r.cards.filter(y=>{const M=i.find(C=>C.id===y.owner);if(!M)return!1;if(!y.distance){if(!M.hp)return!1;y.x=M.x,y.y=zi(M),y.z=M.z}if(r.clock<=y.release)return!0;const R=Math.min(_l-y.distance,kM*Math.min(x,r.clock-y.release)),m=Math.ceil(R/.12);for(let C=0;C<m;C++){const P=y.x+y.dx*R/m,N=y.y+y.dy*R/m,b=y.z+y.dz*R/m,I=n.world.blocked(P,b)||N<=n.world.floor(P,b)||!n.world.clear(y.x,y.z,P,b);I||(y.x=P,y.y=N,y.z=b);const D=!I&&i.find(O=>O!==M&&O.hp>0&&!O.safe&&N>=O.y-.06&&N<=O.y+(O.sliding?1.18:1.93)&&(P-O.x)**2+(b-O.z)**2<=.56**2&&n.world.clear(P,b,O.x,O.z));if(D||I){const O=D?Math.min(67,Math.max(0,D.hp-1)):0;return D&&(D.hp-=O,D.hurt=4.2),d("receipt",{id:y.owner,at:[y.x,y.y,y.z],target:D?D.id:null,damage:O}),!1}}return y.distance+=R,y.distance<_l}))}function l(x,y,M,R){r.clouds.push({owner:x,id:++s,x:y,y:n.world.floor(y,M),z:M,r:R,ttl:4.5})}function c(x){const y=zt(12+x.pitch*10,4,19);let M=x.x,R=x.z;for(let m=.2;m<=y;m+=.2){const C=x.x-gn(x.yaw)*m,P=x.z-jt(x.yaw)*m;if(n.world.blocked(C,P))break;M=C,R=P}r.orbs.push({id:++s,owner:x.id,ex:M,ez:R,x:x.x,y:zi(x),z:x.z,sx:x.x,sy:zi(x),sz:x.z,f:0}),x.gasCool=11,x.safe=0,d("lob",{id:x.id})}function u(x){for(const y of r.orbs){y.f=Math.min(1,y.f+x/.7);const M=y.f;y.x=y.sx+(y.ex-y.sx)*M,y.z=y.sz+(y.ez-y.sz)*M,y.y=y.sy*(1-M)+n.world.floor(y.ex,y.ez)*M+10*M*(1-M),M>=1&&l(y.owner,y.ex,y.ez,4.4)}r.orbs=r.orbs.filter(y=>y.f<1),r.clouds=r.clouds.filter(y=>(y.ttl-=x)>0);for(const y of h()){if(y.safe>0)continue;const M=r.clouds.some(R=>R.owner!==y.id&&Ua(R,y)<R.r&&Math.abs(R.y-y.y)<2.9&&n.world.clear(R.x,R.z,y.x,y.z));M&&(y.poison=2),y.poison>0&&(y.hurt=4.2,y.hp=Math.max(Math.min(1,y.hp),y.hp-x*(M?17:6)))}}let f=0;const h=()=>i.filter(x=>x.hp>0);function d(x,y){r.events.push({type:x,n:++f,...y})}function _(x){x.stage=Math.min(tt.length-1,x.score),x.ammo=tt[x.stage].capacity,x.reload=0,x.delay=0,x.burst=0,x.next=0,Object.assign(x,{ads:0,spin:0,bloom:0,kickX:0,kickY:0,shots:0,tap:0,sprintOut:0,swing:0,swap:0,running:!1})}function v(x,y){const M=h().filter(m=>m!==x),R=n.spawn(M);Object.assign(x,R,{y:n.world.floor(R.x,R.z),pitch:0,airJump:!0,sliding:0,speed:0,vx:0,vy:0,vz:0,grounded:!0,slideCooldown:0,slideBuffer:0,wall:0,wallTime:0,wallLock:0,thrust:0,held:!1,coyote:0,jumpBuffer:0,hp:100,dead:0,safe:y?0:1.65,active:0,hurt:0,poison:0,think:0,life:(x.life||0)+1,lastFire:-5}),_(x)}for(const x of i)Object.assign(x,{score:0,deaths:0,cool:0,gasCool:0}),v(x,!0);function g(x){const y=h().filter(m=>m!==x),M=m=>n.world.clear(x.x,x.z,m.x,m.z),R=m=>m.reduce((C,P)=>!C||Ua(x,P)<Ua(x,C)?P:C,null);return R(y.filter(M))||R(y)}const p=new Map;function w(x,y){let M=p.get(x.id);if(!M||x.think<=0||!M.target?.hp){const O=g(x),V=M&&M.target===O;M={target:O,dir:O?n.steer(x,O):{x:0,z:0},wait:V?M.wait:.54+Math.random()*.49},p.set(x.id,M),x.think=.155}if(x.think-=y,!M.target)return{yaw:x.yaw,pitch:0};const R=M.target,m=Ua(x,R),C=tt[x.stage],P=n.world.clear(x.x,x.z,R.x,R.z);let N=Math.atan2(-M.dir.x,-M.dir.z),b=0;const I=P&&m<C.range*.94,D=C.melee||C.cone&&m>6;if(I){const O=(C.melee?.17:.15+Math.random()*1.11)*(.66+Math.min(m*.021,.8));N=Math.atan2(x.x-R.x,x.z-R.z)+O*gn(8*r.clock+x.id*1.4)/Math.max(m,1),b=Math.atan2(R.y+(R.sliding?.56:1.14)-zi(x)+O*jt(r.clock*5.7),Math.max(m,.1)),M.wait-=y}else M.wait=Math.max(M.wait,.44);return{yaw:N,pitch:b,forward:D?m>1.09?1:0:I?m>Math.min(13,C.range*.45)?1:m<4?-.4:0:1,right:I&&!D?.61*gn(r.clock*1.7+x.id):0,sprint:!I||D,zoom:I&&!D&&m>9,fire:I&&M.wait<=0&&R.safe<=0,ability:x.hero===2?I&&x.grounded:x.hero===0?!I:x.hero===3?m<5:I&&!R.safe&&m<_l,throwGas:x.hero===3&&I&&m<16&&m>7,jump:I&&Math.random()<y*.088,slide:!I&&Math.random()<y*.1}}function S(x,y,M,R){const m=-gn(y)*jt(M),C=gn(M),P=-jt(y)*jt(M),N=zi(x);let b=R,I=null,D=!1;for(const V of i){if(V===x||!V.hp||V.safe)continue;const G=V.x-x.x,K=V.z-x.z,ue=V.sliding?1.12:1.86,Se=G*m+K*P+(V.y+ue*.59-N)*C;if(Se<-1||Se>b+1)continue;const j=x.bot?0:Math.min(.085,.002*Se);for(const[W,z]of[[.87,.274],[.58,.392],[.28,.37],[.09,.24]]){const J=V.y+ue*W-N,ce=G*m+J*C+K*P;if(ce<0)continue;const fe=(z+j)**2-(G-m*ce)**2-(J-C*ce)**2-(K-P*ce)**2;if(fe<0)continue;const ae=Math.max(0,ce-Math.sqrt(fe));ae>b||!n.world.clear(x.x,x.z,V.x,V.z)||(b=ae,I=V,D=W>.8&&N+ce*C>=V.y+ue*.77)}}const O=Math.ceil(b*5);for(let V=1;V<=O;V++){const G=b*V/O,K=x.x+m*G,ue=x.z+P*G;if(n.world.blocked(K,ue)||N+C*G<=n.world.floor(K,ue)){b=G,I=null,D=!1;break}}return{victim:I,critical:D,dist:b,end:[x.x+b*m,N+b*C,x.z+b*P]}}function T(x,y){let M=null,R=y.range;for(const m of i){if(x===m||!m.hp||m.safe)continue;const C=m.x-x.x,P=m.z-x.z,N=m.y+(m.sliding?.72:1.25)-zi(x),b=Math.hypot(C,P,N),I=-(C*gn(x.yaw)+P*jt(x.yaw))*jt(x.pitch)+N*gn(x.pitch);b<=R&&(b<.83||I>b*.59)&&n.world.clear(x.x,x.z,m.x,m.z)&&(M=m,R=b)}return M}function E(x,y,M=!1){const R=x.stage,m=new Map,C=[],P=[],N=(D,O,V=!1)=>{D&&(V&&P.push(D.id),m.set(D,(m.get(D)||0)+O))};if(y.melee)N(T(x,y),y.damage),x.swing=y.delay;else{const D=x.shots*2.39996+x.id*1.7,O=Ih(x,y)*Math.sqrt((x.shots*.618034+.17)%1),V=x.yaw+x.kickX+jt(D)*O,G=x.pitch+x.kickY+gn(D)*O,K=y.cone?9:1;for(let Se=0;Se<K;Se++){const j=y.cone*Math.sqrt(Se/8)*(1-.23*x.ads),W=Se*2.39996+D,{victim:z,critical:J,dist:ce,end:fe}=S(x,V+j*jt(W),G+j*gn(W),y.range);if(C.push(fe),y.kind==="flux"){const ae=Math.min(.27,ce),Ee=fe[0]+ae*gn(V)*jt(G),B=fe[2]+ae*jt(V)*jt(G);for(const ne of i){if(x===ne||!ne.hp||ne.safe)continue;const ie=Math.hypot(ne.x-Ee,ne.y+.89-fe[1],ne.z-B);(ne===z||ie<4.6&&n.world.clear(Ee,B,ne.x,ne.z))&&N(ne,ne===z?y.damage:Math.round(119-22*ie))}}else if(z){const ae=y.kind==="scope"?1:1-zt((ce/y.range-.4)*.57,0,.34),Ee=J&&!y.cone;N(z,Math.round(y.damage*ae*(Ee?1.5:1)),Ee)}}const ue=y.kick*(1-.36*x.ads);x.kickY=Math.min(.085,x.kickY+ue),x.kickX=zt(x.kickX+ue*.43*gn(x.shots*1.757+R+.5),-.027,.027),x.bloom=Math.min(.045,x.bloom+y.kick*.58+.002)}x.shots++,x.lastFire=r.clock,x.safe=0;const b=Array.from(m,([D,O])=>Math.ceil(Math.min(D.hp,O))).reduce((D,O)=>D+O,0);d("cast",{id:x.id,stage:R,at:[x.x,zi(x)-.25,x.z],ends:C,hit:[...m.keys()].map(D=>D.id),critical:P.length>0,amount:b,side:M});let I=!1;for(const[D,O]of m){if(D.hp=Math.max(0,D.hp-O),D.hurt=3.1,D.hp>0)continue;D.dead=2.75,D.deaths++,D.active=0,D.by=x.id;const V=M&&D.score>0;V&&(D.score--,_(D));const G=!M&&!I;if(d("point",{id:x.id,out:D.id,stage:R,earned:G,side:M,setback:V,critical:P.includes(D.id)}),!!G){if(I=!0,x.score++,x.score===tt.length){r.winner=x.id;return}_(x),x.swap=tt[x.stage].draw}}}function A(x,y,M){const R=Mt[x.hero],m=tt[x.stage];y.ability&&!x.cool&&(x.cool=R.cool,x.active=R.duration,x.hero===1&&o(x),x.hero===2&&Object.assign(x,{vy:15.6,grounded:!1,airJump:!0,sliding:0,coyote:0,jumpBuffer:0,jumpKind:"launch"}),x.hero===3&&(l(x.id,x.x,x.z,5.8),x.safe=0),d("power",{id:x.id})),y.throwGas&&x.hero===3&&!x.gasCool&&c(x),x.hurt||(x.hp=Math.min(100,x.hp+M*31));const C=y.press||!y.explicitPress&&y.fire&&!x.held;if(x.held=!!y.fire,C&&(x.tap=Math.max(.135,x.sprintOut+.04,Math.min(m.delay+M,.2))),!(x.swap>0||x.swing>0)){if(y.melee&&!m.melee&&!x.burst){x.reload=0,x.tap=0,x.delay=Math.max(x.delay,Bu.delay),E(x,Bu,!0);return}if(x.reload>0){x.reload=Math.max(0,x.reload-M),x.reload<1e-7&&(x.reload=0,x.ammo=m.capacity);return}if(x.burst>0){x.next<=0&&(x.next=m.gap,x.burst--,x.ammo--,E(x,m));return}if(!m.melee&&(!x.ammo||y.reload&&x.ammo<m.capacity)){x.reload=m.refill,x.spin=0;return}y.melee&&m.melee&&(x.tap=.13),!(!(x.tap||y.fire&&(x.bot||m.auto))||x.delay>0||!m.melee&&x.sprintOut>0)&&(x.tap=0,m.melee||x.ammo--,x.delay=m.delay*(m.mode==="Ramp"?1-x.spin*.49:1),x.spin=Math.min(1,x.spin+.2),x.burst=Math.min(x.ammo,m.burst-1),x.next=m.gap,E(x,m))}}function L(x,y){if(!(r.winner>=0)){r.clock+=y,r.time++,r.clock>=0&&(u(y),a(y));for(const M of i){if(r.clock<0){x[M.id]&&(M.yaw=x[M.id].yaw,M.pitch=x[M.id].pitch);continue}for(const C of["safe","hurt","active","cool","delay","next","tap","swap","swing","gasCool","poison"])M[C]=M[C]-y<1e-7?0:M[C]-y;if(!M.hp){M.dead=Math.max(0,M.dead-y),M.dead||v(M,!1);continue}const R=M.bot?w(M,y):x[M.id]||{yaw:M.yaw,pitch:M.pitch},m=M.sliding>0;if(_u(M,R,n,y),M.hero===1&&!M.bot&&(M.jumpKind==="thrust"?d("quip",{id:M.id,line:"up"}):!m&&M.sliding&&d("quip",{id:M.id,line:"down"})),A(M,R,y),r.winner>=0)break}}}return{state:r,tick:L,remove(x){const y=i.findIndex(M=>M.id===x);y>=0&&i.splice(y,1),r.cards=r.cards.filter(M=>M.owner!==x),i.length===1&&r.winner<0&&(r.winner=i[0].id)}}}function zM(){const n=document.createElement("canvas");n.width=512,n.height=320;const e=n.getContext("2d");e.beginPath(),e.roundRect(5,5,502,310,29),e.clip();const t=e.createLinearGradient(0,0,400,320);t.addColorStop(0,"#174461"),t.addColorStop(.58,"#041528"),t.addColorStop(1,"#0c496b"),e.fillStyle=t,e.fillRect(0,0,512,320),e.lineWidth=14,e.strokeStyle="#66f6ff",e.stroke();for(const[s,o,a]of[[308,54,"#0090bb"],[352,15,"#45f6ff"],[374,6,"#cefaff"]])e.fillStyle=a,e.beginPath(),e.moveTo(15,s),e.lineTo(520,s-190),e.lineTo(520,s-190+o),e.lineTo(15,s+o),e.fill();const i=e.createLinearGradient(62,125,154,192);i.addColorStop(0,"#fff4bd"),i.addColorStop(.5,"#edb852"),i.addColorStop(1,"#fef8c5"),e.fillStyle=i,e.beginPath(),e.roundRect(57,115,100,76,14),e.fill(),e.beginPath(),e.roundRect(87,131,38,44,8),e.moveTo(57,153),e.lineTo(87,153),e.moveTo(125,153),e.lineTo(157,153),e.moveTo(69,116),e.lineTo(89,134),e.moveTo(124,172),e.lineTo(144,191),e.lineWidth=3,e.strokeStyle="#966736",e.stroke(),e.beginPath(),e.arc(435,69,28,Math.PI,Math.PI*2),e.fill(),e.fillRect(400,74,70,6),e.fillRect(410,85,50,5);const r=new cu(n);return r.colorSpace=Kt,r}function VM(n,e){const t=zM(),i=new nr({map:t,side:ln,transparent:!0,alphaTest:.2}),r=new di(1,.625),s=v=>{const g=new yt(r,i);return g.visible=!1,v.add(g),g},o=s(e),a=new Qh({color:6486783,transparent:!0,opacity:.8,depthWrite:!1}),l=[];function c(){const v=new Fg(new et().setAttribute("position",new Qt(new Float32Array(30),3)),a);return v.frustumCulled=!1,n.add(v),{mesh:s(n),trail:v}}const u=new H,f=new H,h=new H(0,0,-1);function d(v,g,p){const S=Mt[1].duration-g.active;if(o.visible=g.hp>0&&g.hero===1&&S<E0,o.visible){const E=zt(S/E0,0,1),A=1-(1-E)**2,L=Math.min(1,p*.94);o.position.set((-.31+.25*A)*L,-.28+.24*A,-.62-.38*E*E*E),o.rotation.set(-.22+.28*A,.33-.38*A,.48-E*1.2),o.scale.setScalar(.21*L)}let T=0;for(const E of v.cards){if(!E.distance)continue;T===l.length&&l.push(c());const{mesh:A,trail:L}=l[T++],x=E.distance;u.set(E.dx,E.dy,E.dz),f.set(E.dz,-.48,-E.dx).multiplyScalar(.26),A.visible=L.visible=!0,A.position.set(E.x,E.y,E.z).addScaledVector(f,Math.max(0,1-x/4)),A.quaternion.setFromUnitVectors(h,u),A.rotateZ(-.64-x*.72),A.rotateY(.44*Math.sin(x*.67)),A.scale.setScalar(.24+.35*Math.min(1,x/5));const y=L.geometry.attributes.position,M=Math.max(.01,Math.min(x-.12,3.6));for(let R=0;R<10;R++){const m=M*R/9,C=x-m,P=.135*Math.sin(Math.PI*R/10);y.setXYZ(R,A.position.x-E.dx*m+P*Math.sin(C*1.6),A.position.y-E.dy*m+P*Math.cos(C*1.6),A.position.z-E.dz*m+P*Math.cos(C*1.6))}y.needsUpdate=!0}for(let E=T;E<l.length;E++)l[E].mesh.visible=l[E].trail.visible=!1}function _(){e.remove(o);for(const{mesh:v,trail:g}of l)n.remove(v,g),g.geometry.dispose();r.dispose(),t.dispose(),i.dispose(),a.dispose()}return{frame:d,dispose:_}}const{cos:$a,sin:ii,PI:wd}=Math,uc=(...n)=>new H(...n),HM=wd*2,vl=n=>Math.max(0,Math.min(1,n)),GM=uc(0,1,0),ni=15770677,nn=16763224,Vi=16768137,ro=16771257,so=13333279,ch=12345371,WM=8996121,XM=5714462,os=1515049,hr=725275,as=3426395,$M=4675695,jM=16413824,In=16761664,xl=16776172,qM=16772497;let lh;function YM(){const n=[],e=[],t=[],i=[],r=[],s=[],o=[];function a(E,A,L,x,y){const M=new Ho;return M.name=E,M.position.set(L,x,y),A&&A.add(M),M.userData.slot=o.length,o.push(M),M}function l(E,A,L,x,y){y&&A.applyQuaternion(y.isQuaternion?y:new Ct().setFromEuler(new Nt(...y))),A.translate(...x),A.getAttribute("normal")||A.computeVertexNormals();const M=A.getAttribute("position"),R=A.getAttribute("normal"),m=new De(L),C=n.length/3;for(let P=0;P<M.count;P++)n.push(M.getX(P),M.getY(P),M.getZ(P)),e.push(R.getX(P),R.getY(P),R.getZ(P)),t.push(m.r,m.g,m.b),i.push(E.userData.slot,0,0,0),r.push(1,0,0,0);for(let P=0;P<(A.index?.count??M.count);P++)s.push(C+(A.index?A.index.getX(P):P));A.dispose()}function c(E,A,L,x,y,M,R,m,C,P=12){l(E,new Nr(1,P,Math.max(5,Math.round(P*.64))).scale(M,R,m),A,[L,x,y],C)}function u(E,A,L,x,y,M=y,R=10){const m=uc(...L),C=uc(...x),P=C.clone().sub(m);l(E,new hi(M,y,P.length(),R),A,m.lerp(C,.5).toArray(),new Ct().setFromUnitVectors(GM,P.normalize()))}function f(E,A,L,x,y){u(E,A,[0,L-y/2,0],[0,L+y/2,0],x,x,14)}function h(E,A,L,x,y){u(E,A,L,x,y,.002,6)}function d(E,A,L,x=16){const y=[],M=[];L.forEach(([C,P,N,b=0],I)=>{for(let D=0;D<x;D++){const O=HM*D/x;if(y.push(P*ii(O),C,N*$a(O)+b),I){const V=(I-1)*x+D,G=(I-1)*x+(D+1)%x;M.push(V,G,V+x,V+x,G,G+x)}}});const R=(L.length-1)*x;for(let C=1;C<x-1;C++)M.push(0,C+1,C,R,R+C,R+C+1);const m=new et;m.setAttribute("position",new Pe(y,3)),m.setIndex(M),m.computeVertexNormals(),l(E,m,A,[0,0,0])}const _=a("hips",null,0,.841,0),v=a("chest",_,0,.071,0),g=a("head",v,0,.735,.035),p=a("tail",_,0,.013,-.131),w=a("tailtip",p,0,.035,-.245);c(_,hr,0,0,0,.225,.151,.154),f(_,os,.059,.186,.092),c(_,In,0,.057,.156,.083,.044,.019),c(_,hr,0,.057,.171,.057,.028,.008),c(p,ni,0,.019,-.138,.062,.073,.164,[-.17,0,0]),c(w,nn,0,.079,-.107,.067,.087,.15,[.58,0,0]),h(w,Vi,[0,.123,-.166],[0,.249,-.229],.063);for(let E=0;E<5;E++)h(w,E%2?ni:nn,[0,.029+E*.022,-.035-E*.033],[0,-.081+E*.041,-.084-E*.04],.038);d(v,os,[[-.04,.166,.121],[.094,.172,.124],[.19,.209,.141],[.334,.288,.168,.013],[.439,.293,.145],[.5,.191,.119]]);for(let E=0;E<3;E++){const A=.158+E*.014;c(v,E===2?as:hr,0,.103+E*.057,.129+E*.008,A,.042,.029)}for(const E of[-1,1]){const A=E;c(v,2831684,A*.133,.339,.112,.154,.112,.092,[0,-A*.215,A*.1]),u(v,In,[A*.182,.063,.021],[A*.255,.282,.084],.013,.02),u(v,15903785,[A*.192,.478,.114],[A*.271,.329,.111],.028,.015),u(v,In,[A*.258,.336,.168],[A*.153,.283,.203],.013,.012),u(v,In,[A*.153,.283,.203],[A*.079,.266,.189],.012,.011),u(v,hr,[A*.193,.471,.117],[A*.105,.329,.204],.027),u(v,as,[A*.18,.485,-.091],[A*.19,.207,-.123],.044,.027),u(v,In,[A*.18,.471,-.122],[A*.187,.227,-.151],.01)}c(v,nn,0,.494,.018,.209,.154,.149),c(v,ro,0,.465,.134,.152,.13,.072);for(let E=-3;E<=3;E++){const A=E*.046;h(v,Math.abs(E)>1?Vi:ro,[A,.465,.156],[A*1.25,.291+.041*Math.abs(E),.211-.011*Math.abs(E)],.045)}c(v,10176808,0,.502,.051,.184,.05,.163),u(v,In,[0,.413,.19],[0,.413,.229],.053,.053,7),u(v,os,[0,.413,.224],[0,.413,.232],.039,.038,7),c(v,In,0,.404,.236,.019,.013,.005,null,8);for(let E=-1;E<=1;E++)c(v,qM,E*.018,.423-.005*Math.abs(E),.236,.006,.009,.004,null,8);c(g,ni,0,-.014,0,.208,.216,.185,null,24),c(g,nn,0,.044,.043,.204,.17,.157,null,20),c(g,Vi,0,-.048,.107,.175,.118,.103,null,18),c(g,ro,0,-.141,.158,.134,.082,.112,null,17),c(g,5054756,0,-.118,.199,.139,.074,.104,null,18),c(g,jM,0,-.175,.273,.059,.061,.039,[-.27,0,0],15),u(g,12536923,[0,-.156,.312],[0,-.206,.304],.0032,.0018,6),c(g,Vi,0,-.01,.176,.075,.105,.081);for(const E of[-1,1]){c(g,nn,E*.128,-.056,.089,.085,.112,.087,[0,0,E*.41]);for(let L=0;L<3;L++)h(g,L===1?Vi:nn,[E*.151,-.062-L*.034,.061],[E*(.23-L*.017),-.118-L*.046,.071],.041);const A=a("ear"+E,g,E*.168,.118,-.016);c(A,so,E*.045,-.084,.012,.071,.131,.092,[.08,0,E*.36],16),c(A,ch,E*.068,-.151,.024,.069,.139,.089,[.146,0,-E*.057],16),c(A,so,E*.068,-.174,.063,.061,.097,.059,[.11,0,-E*.163]);for(let L=0;L<3;L++){const x=L-1;h(A,x===0?so:ch,[E*(.063+x*.019),-.185,.053-x*.034],[E*(.082+x*.038),-.292+.021*x,.04-x*.041],.032)}c(g,WM,E*.091,.041,.173,.048,.056,.025,[0,E*.324,-E*.139],16),c(g,ro,E*.091,.036,.18,.044,.05,.023,[0,E*.31,-E*.138],16),c(g,XM,E*.087,.036,.194,.034,.045,.019,[0,E*.29,0],18),c(g,hr,E*.085,.038,.2,.026,.036,.018,[0,E*.32,0],16),c(g,xl,E*.086-.007,.054,.217,.0104,.0124,.006,null,9),c(g,xl,E*.089+.006,.025,.217,.004,.004,.002,null,7),c(g,so,E*.092,.118,.157,.05,.016,.014,[0,E*.375,E*.183]),c(g,ro,E*.054,-.074,.231,.089,.067,.084,[0,-E*.08,-E*.211],18);for(let L=0;L<3;L++)c(g,13867096,E*(.073+L*.015),-.083+.018*(L%2),.307-.008*L,.0042,.0042,.003,null,7)}c(g,2629152,0,-.021,.291,.072,.048,.041,null,18),c(g,4273717,0,-.007,.305,.061,.027,.027,null,16);for(const E of[-1,1])c(g,1052179,E*.039,-.027,.321,.014,.012,.009,[0,0,E*.35]);c(g,9339257,-.018,.005,.33,.017,.006,.004,null,8);for(let E=-2;E<=2;E++){const A=.265-.016*Math.abs(E);h(g,E%2?Vi:nn,[E*.044,.163,.026],[E*.045-.039,A,.005],.05)}h(g,nn,[.012,.199,.026],[.083,.263,-.014],.035);for(const E of[-1,1]){const A=a("arm"+E,v,E*.292,.393,.011);c(A,ni,E*.048,-.037,.003,.151,.154,.153,[0,0,E*.28],16),c(A,nn,E*.067,-.04,.039,.126,.137,.124,[0,0,E*.33],16),c(A,so,E*.061,-.176,-.056,.108,.175,.097,[.16,0,E*.1]),c(A,ni,E*.073,-.192,.029,.119,.181,.117,[-.099,0,E*.05],16),c(A,nn,E*.056,-.195,.069,.094,.139,.103,[.03,0,E*.05],16);for(let m=0;m<3;m++)h(A,m%2?ni:nn,[E*.144,-.077-m*.04,.011],[E*.211,-.155-m*.042,.021-m*.024],.043);const L=a("elbow"+E,A,E*.073,-.334,.01);c(L,ni,0,.006,0,.088,.102,.095),c(L,nn,0,-.12,.021,.104,.168,.111,[.09,0,-E*.056],14);for(let m=0;m<3;m++)h(L,Vi,[E*.068,-.047*m-.05,-.023],[E*.116,-.119-m*.036,-.071],.039);f(L,hr,-.222,.096,.089),f(L,In,-.192,.098,.019),f(L,as,-.235,.097,.027);const x=a("paw"+E,L,0,-.265,.012);c(x,ni,0,-.047,.019,.08,.097,.084);for(let m=0;m<4;m++){const C=-.107-.008*ii(m*wd/3),P=-.038+m*.04;c(x,Vi,E*.008,C,P,.055,.046,.031,[0,0,E*.4],10)}c(x,nn,-E*.048,-.061,.068,.042,.068,.044,[0,0,-E*.58]);const y=a("hip"+E,_,.115*E,-.01,0);c(y,as,0,-.117,.008,.118,.176,.121,[0,0,E*.06]),u(y,os,[0,-.046,0],[0,-.267,0],.131,.113,14),u(y,In,[E*.116,-.034,.047],[E*.107,-.272,.033],.019,.016),f(y,In,-.259,.118,.022),u(y,ni,[0,-.261,0],[0,-.356,.013],.101,.083);const M=a("knee"+E,y,0,-.361,.012);c(M,nn,0,-.018,.012,.089,.098,.087),c(M,ni,0,-.144,-.033,.083,.158,.091,[-.12,0,0]),f(M,os,-.233,.072,.187),f(M,In,-.149,.084,.032),f(M,as,-.18,.082,.019);const R=a("foot"+E,M,0,-.345,-.015);c(R,os,0,-.028,.041,.096,.091,.169),c(R,as,0,-.041,.116,.099,.07,.132),c(R,hr,0,-.075,.074,.107,.049,.185),c(R,In,0,-.083,.082,.109,.03,.191),c(R,$M,0,-.108,.085,.103,.018,.182);for(let m=0;m<3;m++)u(R,xl,[-.046,.038-.013*m,.058+m*.035],[.046,.034-.013*m,.063+m*.035],.0065,.0065,6)}const S=new et;S.setAttribute("position",new Pe(n,3)),S.setAttribute("normal",new Pe(e,3)),S.setAttribute("color",new Pe(t,3)),S.setAttribute("skinIndex",new Fs(i,4)),S.setAttribute("skinWeight",new Pe(r,4)),S.setIndex(s);const T=new Bs({vertexColors:!0,roughness:.69,metalness:.021});return{g:S,material:T,rig:_,order:o.map(E=>E.name),users:0}}function JM(){const n=lh??=YM(),e=new Mn,t=n.rig.clone(),i=h=>t.getObjectByName(h),r=i("chest"),s=i("head"),o=i("tail"),a=i("tailtip"),l=[-1,1].map(h=>({s:h,ear:i("ear"+h),arm:i("arm"+h),elbow:i("elbow"+h),paw:i("paw"+h),hip:i("hip"+h),knee:i("knee"+h),foot:i("foot"+h)})),c=new Os(n.order.map(i),n.order.map(()=>new je)),u=new vc(n.g,n.material);u.name="Golden retriever",u.add(t),u.bind(c,new je),u.boundingSphere=new On(uc(0,.923,0),1.42),u.castShadow=u.receiveShadow=!0,e.name="Roof Dog",e.add(u),n.users++;let f=!1;return e.userData.dispose=()=>{f||(f=!0,c.dispose(),e.remove(u),--n.users===0&&(n.g.dispose(),n.material.dispose(),lh=void 0))},e.userData.update=(h,d=0,_=0,v=!1,g=0,p=!1)=>{const w=p?0:vl(_),S=p?0:vl(d)*(1-w),T=v&&!p?1:0,E=vl(g),A=h*12.8,L=ii(h*2.53),x=ii(A),y=p?.11:S*.114*x;t.position.y=.84-.363*w-.057*T+S*(.026*x*x-.035),r.position.y=.071+.006*L,r.rotation.set(.038+.274*S-.424*w+.112*T,y,.042*S*$a(A)),s.rotation.set(-.057-.226*S+.326*w-.081*T+.024*L,-y*.88+.088*ii(h*1.26),p?.086*ii(h*1.74+.7):.029*x*S);const M=h*(p?5.24:7.78);o.rotation.set(.17+.18*L-.35*T,.641*ii(M),.16*ii(M+.51)),a.rotation.set(.185*L,.326*ii(M-.88),0);for(const{s:R,ear:m,arm:C,elbow:P,paw:N,hip:b,knee:I,foot:D}of l){const O=R*x*S;m.rotation.set(.15*S*$a(2*A+.49)+.2*T,R*.088*L,R*(.079+.09*L+.164*S*ii(A+.23)+.5*T));const V=w*(R>0?1.37:1.53)+(1-w)*(T?R>0?1.09:.26:.122+.731*O),G=w*(R>0?.284:1.957)+(1-w)*(T?1.11:.222+.915*S*Math.max(0,-R*$a(A)));b.rotation.set(-V,R*.094,R*(.14+.051*w)),I.rotation.x=G,D.rotation.set((V-G)*.781-.09*S-.236*w,R*.051,0);const K=R>0?E:0;let ue=p?R>0?.083:.28:.08+.811*O,Se=p?R>0?-1.203:-.68:-.447-.861*S;T&&(ue=R>0?.671:-.23,Se=-.856);const j=p?.246+.018*L:.104+.038*S+.482*w+.67*T;C.rotation.set(ue-.978*K+.31*w,R*(p?-.441:-.16),R*j),P.rotation.set(Se-.381*w-.074*L+.191*K,R*.106,-R*.214),N.rotation.set(-.154-.123*K,0,R*.056)}},e.userData.update(0),e}const{PI:KM,sin:Dt,cos:Xn,abs:Ad,sign:ZM,pow:QM,max:e2}=Math,Rd=2*KM,hs=(...n)=>new H(...n),rn=(n=0,e=0,t=0)=>new Nt(e,t,n),oo=(n,e,t)=>n+(e-n)*t,bs=n=>Math.max(0,Math.min(1,n)),_n=15971727,yl=14586993,t2=12876648,uh=9653310,Na=5517608,Fa=3481886,n2=7422511,i2=3750468,dr=1316385,pr=2961465,ao=16184559,co=14474464,r2=16777215,mr=11927346,Ml=16318379;let fh;function dt(n,e=.87,t=16,i=0){const r=[],s=[],o=c=>ZM(c)*QM(Ad(c),e);for(const[c,u,f,h=0,d=0]of n)for(let _=0;_<t;_++){const v=Rd*_/t,g=1+i*(Dt(v*9+c*4)+.5*Dt(v*14-c*7));r.push(d+u*o(Dt(v))*g,c,h+f*o(Xn(v))*g)}for(let c=1;c<n.length;c++)for(let u=0;u<t;u++){const f=(c-1)*t+u,h=(c-1)*t+(u+1)%t;s.push(f,h,h+t,f,h+t,f+t)}const a=(n.length-1)*t;for(let c=1;c<t-1;c++)s.push(0,c+1,c,a,a+c,a+c+1);const l=new et;return l.setAttribute("position",new Pe(r,3)),l.setIndex(s),l.computeVertexNormals(),l}function s2(){const n=[],e=[],t=[],i=[],r=[],s=[],o=[],a=[];let l;function c(m,C,P,N,b=0){const I=new Ho;return I.name=m,I.position.set(P,N,b),C&&C.add(I),l=n.push(I)-1,I}function u(m,C,P=[0,0,0],N,b=0){N&&m.applyQuaternion(N.isQuaternion?N:new Ct().setFromEuler(N)),m.translate(...P);const I=m.attributes.position,D=m.attributes.normal,O=new De(C),V=e.length/3;for(let G=0;G<I.count;G++)e.push(I.getX(G),I.getY(G),I.getZ(G)),t.push(D.getX(G),D.getY(G),D.getZ(G)),i.push(O.r,O.g,O.b),r.push(b),s.push(l,0,0,0),o.push(1,0,0,0);if(m.index)for(const G of m.index.array)a.push(V+G);else for(let G=0;G<I.count;G++)a.push(V+G)}function f(m,C,P,N,b,I,D,O,V=0,G=12){u(new Nr(1,G,Math.round(G*.64)).scale(b,I,D),m,[C,P,N],O,V)}function h(m,C,P,N,b=N,I=0){const D=hs(...C),O=hs(...P),V=O.clone().sub(D);u(new hi(b,N,V.length(),8),m,D.lerp(O,.5).toArray(),new Ct().setFromUnitVectors(hs(0,1,0),V.normalize()),I)}function d(m,C,P,N=0){const b=new hu(C.map(I=>hs(...I)));u(new Mc(b,Math.max(8,C.length*3),P,5),m,void 0,null,N)}const _=c("pelvis",null,0,.928);u(dt([[-.103,.149,.091],[-.042,.188,.117],[.045,.179,.111],[.072,.162,.107]]),dr);const v=c("chest",_,0,.072),g=e.length/3;u(dt([[-.132,.225,.155],[-.11,.226,.155],[-.034,.216,.15],[.095,.189,.123],[.23,.19,.131],[.312,.213,.14],[.39,.219,.129],[.435,.208,.109],[.475,.145,.098],[.499,.093,.083]],.8,36,.015),ao),u(dt([[-.126,.226,.156],[-.122,.227,.157]],.8,36,.015),co);const p=e.length/3;u(dt([[.44,.08,.072],[.509,.076,.072],[.58,.063,.068],[.68,.067,.065]]),yl),u(dt([[.47,.126,.1],[.486,.114,.098],[.507,.084,.08]],1,24),co),u(dt([[.477,.119,.101],[.486,.114,.099],[.509,.086,.079]],1,24),ao);const w=1595973,S=14240049,T=16103248;f(S,.002,.309,.143,.056,.055,.005,null,.11,24),f(T,.002,.309,.148,.042,.042,.003,null,.1,20);const E=[[-.048,.235,.145],[-.053,.265,.15],[-.006,.272,.153],[.053,.295,.154],[.054,.339,.153],[.014,.357,.154],[-.029,.335,.154],[-.035,.307,.154]];d(1587254,E,.014),d(w,E.map(([m,C,P])=>[m,C,P+.005]),.011);for(let m=0;m<9;m++){const C=-.75+m*.39;h(m%2?S:T,[.012+.05*Xn(C),.318+.042*Dt(C),.151],[.012+.066*Xn(C+.1),.318+.06*Dt(C+.1),.15],.008,5e-4)}f(w,-.041,.308,.16,.026,.012,.009,rn(.28)),f(Ml,-.047,.314,.169,.004,.003,.002,null,.7,7),h(T,[-.028,.309,.163],[-.039,.341,.162],.004,7e-4),h(S,[-.058,.301,.161],[-.072,.287,.161],.003,6e-4);for(const m of[-1,1]){for(let C=0;C<3;C++)h(C===1?w:2109996,[m*.074,.298+C*.008,.14],[m*(C===1?.144:.126),.298+C*.008,.12],.0026,.002);f(S,m*.093,.335,.137,.004,.004,.003)}for(let m=0;m<3;m++)u(new Rr(.016,.004,5,16),m===1?S:w,[(m-1)*.023,.387-.02*(m%2),-.134]);c("head",v,0,.698,.007),u(dt([[-.158,.027,.04,.058],[-.147,.051,.066,.042],[-.116,.082,.089,.024],[-.076,.097,.107,.01],[-.018,.113,.119,.003],[.033,.114,.123],[.089,.109,.112],[.125,.084,.094],[.142,.036,.041]],.86,28),_n),f(Fa,0,.036,-.042,.12,.113,.103,null,0,18);for(const m of[-1,1]){f(yl,m*.111,-.029,-.004,.022,.037,.021,rn(-m*.17)),f(t2,m*.123,-.029,.009,.011,.024,.008,rn(-m*.24)),f(_n,m*.12,-.037,.016,.007,.012,.005);for(let P=0;P<4;P++)f(P%2?Fa:Na,m*(.107-P*.008),.032-P*.012,.022-P*.033,.02,.05,.027,rn(m*.17,-.18));const C=m*.31;f(13271395,m*.047,.002,.113,.034,.017,.006,rn(m*.02,0,C)),f(16772576,m*.047,.001,.118,.029,.012,.006,rn(m*.03,0,C)),f(4609624,m*.045,.002,.122,.0115,.012,.005,rn(0,0,C)),f(2300962,m*.045,.003,.126,.0076,.009,.003,rn(0,0,C)),f(r2,m*.045-.003,.007,.129,.0028,.0028,.0018,null,.8,8),d(Fa,[[m*.018,.004,.125],[m*.046,.013,.124],[m*.075,.003,.112]],.0023),d(Na,[[m*.019,.026,.123],[m*.046,.035,.119],[m*.076,.029,.105]],.0058),h(Na,[m*.076,.029,.105],[m*.086,.021,.096],.0055,.001),f(yl,m*.013,-.046,.125,.012,.008,.008),f(uh,m*.012,-.049,.132,.005,.002,.002),f(12024152,m*.022,-.0675,.118,.024,.006,.004,rn(-m*.23,0,m*.19)),d(uh,[[0,-.081,.119],[m*.021,-.08,.118],[m*.038,-.076,.113]],.002);for(let P=0;P<5;P++)h(10053449,[m*(.006+P*.0067),-.063-P*.0018,.121-P*9e-4],[m*(.012+P*.007),-.071-P*.0018,.121-P*.0011],.0013,5e-4)}f(13732469,0,-.086,.115,.026,.005,.004),u(dt([[-.05,.012,.008,.13],[-.043,.017,.014,.132],[-.029,.011,.021,.122],[.011,.008,.01,.119]],.89,14),_n);for(let m=0;m<11;m++){const C=(m-5)*.019;f([Na,Fa,n2][m%3],C,.053+.004*Dt(m*2),.115-C*C*5.75,.015,.021+.006*Xn(m*3),.011,rn(.55*Xn(m*.5),-.12,C*5))}u(dt([[.045,.127,.139,-.01],[.059,.128,.14,-.01],[.118,.12,.136,-.007],[.159,.095,.108,-.01],[.178,.055,.073,-.014],[.186,.014,.02,-.01]],.92,26),i2),u(dt([[.045,.128,.14,-.01],[.052,.129,.141,-.01]],.92,26),pr),f(pr,0,.187,-.011,.015,.007,.015);for(let m=0;m<6;m++){const C=Rd*m/6;d(5263451,[[0,.186,-.01],[.093*Dt(C),.159,.11*Xn(C)-.01],[.121*Dt(C),.118,.137*Xn(C)-.007],[.129*Dt(C),.049,.141*Xn(C)-.01]],.0016)}const A=new Ur(2,2,2,28,1,6),L=A.attributes.position;for(let m=0;m<L.count;m++){const C=L.getX(m),P=L.getY(m),N=(L.getZ(m)+1)*.5;L.setXYZ(m,C*(.127-.008*N),.074-.041*C*C-.013*N+P*.005,.048+N*(.177-.09*C**4))}A.computeVertexNormals(),u(A,pr),d(6908532,Array.from({length:17},(m,C)=>{const P=C/8-1;return[.119*P,.06-.041*P*P,.225-.09*P**4]}),.002);for(let m=0;m<3;m++){const C=.023+.014*m,P=.089+.004*m;h(14894395,[C-.005,P,.131-C*C*4],[C+.004,P+.014,.13-C*C*4],.0026,.0035,.13),h(13116967,[C+.004,P+.014,.13-C*C*4],[C+.013,P-.001,.128-C*C*4],.003,.002,.13)}for(const m of[-1,1]){const C=c("arm"+m,v,m*.224,.39);u(dt([[-.304,.054,.056],[-.227,.058,.062],[-.159,.068,.066],[-.094,.066,.062]]),_n),u(dt([[-.225,.093,.103],[-.203,.095,.106],[-.108,.088,.102],[-.029,.095,.109],[.033,.078,.083,0,-m*.021],[.064,.041,.071,0,-m*.043]],.94,24,.023),ao),u(dt([[-.219,.094,.104],[-.215,.095,.105]],.94,24,.023),co);const P=c("elbow"+m,C,0,-.302);f(_n,0,0,0,.055,.06,.057),u(dt([[-.258,.034,.036],[-.215,.037,.042],[-.14,.047,.05],[-.069,.057,.061,.005],[-.017,.053,.054]]),_n),m>0&&(u(dt([[-.249,.041,.046],[-.212,.044,.047]]),dr),u(dt([[-.237,.043,.048],[-.228,.045,.049]]),mr,void 0,null,.84),f(pr,.04,-.23,0,.012,.031,.027),f(mr,.05,-.23,0,.006,.018,.016,null,.95)),c("hand"+m,P,0,-.249),f(_n,0,-.048,0,.032,.067,.051);for(let I=0;I<4;I++){const D=.034-I*.022,O=.037+(I===1?.009:I===3?-.009:0);f(_n,-m*.004,-.092,D,.012,O,.013,rn(-m*.21)),f(_n,-m*.026,-.087-O,D,.012,.026,.011,rn(-m*1.1))}f(_n,-m*.029,-.051,.045,.018,.044,.021,rn(-m*.63));const N=c("hip"+m,_,m*.101,-.012);if(u(dt([[-.406,.064,.071],[-.334,.073,.079],[-.226,.084,.086]]),_n),u(dt([[-.302,.097,.119],[-.269,.1,.123],[-.143,.101,.123],[-.056,.103,.114],[.024,.09,.1]],.81,24,.021),dr),u(dt([[-.297,.098,.12],[-.29,.099,.121]],.81,24,.021),pr),d(pr,[[m*.082,0,.057],[m*.102,-.104,.041],[m*.102,-.287,.033]],.004),m>0)for(let I=0;I<3;I++)h(I===1?mr:co,[.031+.014*I,-.266,.118-.004*I],[.048+.014*I,-.236,.114-.006*I],.004);const b=c("knee"+m,N,0,-.407);f(_n,0,0,0,.065,.071,.072),u(dt([[-.389,.042,.05],[-.263,.046,.053,-.006],[-.155,.063,.07,-.011],[-.105,.068,.074,-.012],[-.031,.062,.065]]),_n),u(dt([[-.386,.049,.053],[-.243,.056,.062,-.005],[-.228,.054,.061,-.005]]),ao);for(let I=0;I<2;I++)u(dt([[-.263-I*.013,.057,.063,-.005],[-.257-I*.013,.057,.063,-.005]]),dr);c("shoe"+m,b,0,-.39),u(dt([[-.115,.077,.147,.064],[-.105,.082,.157,.064],[-.086,.084,.158,.064]],.64),dr),u(dt([[-.103,.083,.159,.064],[-.076,.085,.159,.064],[-.064,.08,.147,.057]],.61),ao),u(dt([[-.074,.079,.151,.059],[-.042,.077,.142,.054],[-.019,.07,.11,.022],[.013,.064,.076,-.006],[.026,.055,.06,-.006]],.69),pr),f(dr,0,-.046,.137,.074,.037,.071);for(let I=0;I<4;I++)h(co,[-.046,-.006-.008*I,.063+I*.02],[.046,-.006-.008*I,.065+I*.02],.004);h(mr,[m*.08,-.058,.074],[m*.066,-.008,-.049],.006,.01,.53),h(dr,[-.034,-.046,-.086],[.034,-.046,-.086],.014)}c("core",_.getObjectByName("hand1"),-.116,-.104,0),f(mr,0,0,0,.081,.081,.081,null,.64,16),f(Ml,0,.018,.013,.075,.074,.075,null,.99,16);for(let m=0;m<3;m++)u(new Rr(.105+m*.012,.0045,5,24,4.46),m===1?Ml:mr,void 0,rn(m*1.29,.3+m*.79,.2),1);for(let m=0;m<7;m++)f(mr,.133*Dt(m),.138*Xn(m),.056*Dt(m*4),.009,.009,.009,null,1,6);_.updateMatrixWorld(!0);const x=n.map(m=>m.getWorldPosition(hs())),y=[-1,1].map(m=>n.findIndex(C=>C.name==="hip"+m));for(let m=0;m<e.length/3;m++){const C=m*3,P=m*4,N=x[s[P]];if(m>=g&&m<p){const b=e[C],I=e[C+1],D=bs((.09-I)/.12),O=D*bs((-.01-I)/.09)*bs(Ad(b)*22);s[P+1]=0,s[P+2]=y[+(b>0)],o[P]=1-D,o[P+1]=D-O,o[P+2]=O}e[C]+=N.x,e[C+1]+=N.y,e[C+2]+=N.z}const M=new et;M.setAttribute("position",new Pe(e,3)),M.setAttribute("normal",new Pe(t,3)),M.setAttribute("color",new Pe(i,3)),M.setAttribute("glow",new Pe(r,1)),M.setAttribute("skinIndex",new Fs(s,4)),M.setAttribute("skinWeight",new Pe(o,4)),M.setIndex(a);const R=new Bs({vertexColors:!0,roughness:.81});return R.onBeforeCompile=m=>{m.vertexShader=`attribute float glow; varying float lum;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 lum=glow;`),m.fragmentShader=`varying float lum;
`+m.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,diffuseColor.rgb,lum);
#include <opaque_fragment>`)},{geo:M,mat:R,rig:_,order:n.map(m=>m.name),uses:0}}function o2(){const n=new v1,e=new di(1,1);n.setIndex(e.index),n.setAttribute("position",e.attributes.position),n.setAttribute("uv",e.attributes.uv);const t=13;n.instanceCount=t,n.setAttribute("seed",new Io(Float32Array.from({length:t},(s,o)=>o/t),1));const i=new un({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:{value:0},charge:{value:0}},vertexShader:`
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
      }`}),r=new yt(n,i);return r.frustumCulled=!1,r}function a2(){const n=fh??=s2();n.uses++;const e=new Mn;e.name="Keston";const t=n.rig.clone(),i=d=>t.getObjectByName(d),r=n.order.map(i);t.updateMatrixWorld(!0);const s=new Os(r),o=new vc(n.geo,n.mat);o.name="Keston",o.add(t),o.bind(s,new je),o.boundingSphere=new On(hs(0,.94,0),1.45),o.castShadow=o.receiveShadow=!0,e.add(o);const a=i("chest"),l=i("head"),c=i("core"),u=o2();c.add(u);const f=[-1,1].map(d=>({s:d,arm:i("arm"+d),elbow:i("elbow"+d),hand:i("hand"+d),hip:i("hip"+d),knee:i("knee"+d),shoe:i("shoe"+d)}));let h=!1;return e.userData.dispose=()=>{h||(h=!0,s.dispose(),u.geometry.dispose(),u.material.dispose(),--n.uses===0&&(n.geo.dispose(),n.mat.dispose(),fh=null),e.clear())},e.userData.update=(d,_=0,v=0,g=!1,p=0,w=!1)=>{const S=w?0:bs(v),T=w?0:bs(_)*(1-S),E=!w&&g,A=bs(p),L=d*11.7+.72,x=Dt(d*2.3);t.position.y=.928-.031*T+.012*Dt(L)**2*T-.415*S-(E?.076:0);const y=w?-.24+.038*Dt(d):.14*Dt(L)*T;a.position.y=.072+x*.006,a.rotation.set(.019+T*.287-S*.408+(E?.154:0),y,w?.028:-.04*Xn(L)*T),l.rotation.set(-.01-T*.212+S*.34-.026*x,-y*.91+.056*Dt(d*1.35),w?-.07+.037*Dt(d*1.4):0);for(const{s:R,arm:m,elbow:C,hand:P,hip:N,knee:b,shoe:I}of f){const D=R*Dt(L)*T;let O=.1+.62*D,V=.21+.84*T*e2(0,-R*Xn(L));w&&(O=R>0?.22:.02,V=R>0?.18:.1),E&&(O=R>0?1.09:.18,V=R>0?.95:1.07),O=oo(O,R>0?1.31:1.5,S),V=oo(V,R>0?.28:1.9,S),N.rotation.set(-O,R*.1,R*(w?.155:.073+S*.067)),b.rotation.x=V,I.rotation.set((O-V)*.88-.12*T-(R>0?.53:.15)*S,R*.061,0);let G=.136+D*.86,K=-.27-T*.92,ue=.144;w&&(G=R>0?-.22+.052*x:.21,K=R>0?-1.72-.082*x:-.48,ue=R>0?.41:.14),E&&(G=R>0?.83:-.35,K=-.79,ue=.85),m.rotation.set(oo(G,.2,S)-A*.34,R*(w?.34:-.09),R*oo(ue,.56,S)),C.rotation.set(oo(K,-1.03,S)-A*.48,R*.07,-R*.064),P.rotation.set(R>0&&w?.18:.1,R>0?1.43:0,R>0&&w?.06:R*.12)}const M=(w?.99+.045*x:.27)+A*.67;c.position.set(-.025-M*(.108+.016*x),-.09-.021*M,-.013),c.scale.setScalar(M),c.rotation.set(d*.84,d*1.39,d*1.07),u.material.uniforms.time.value=d,u.material.uniforms.charge.value=M,u.visible=M>.29},e.userData.update(0),e}const hh=Vo.clamp,po=Math.PI*2,{sin:vu,cos:c2,PI:fc}=Math,dh=8951725,Ri=1581358,Yt=527896,l2=3425369,T0=(...n)=>new H(...n),u2=T0(0,1,0),Pd=(n,e,t=0)=>[e*c2(n),e*vu(n),t];function Id(n,e){const t=[[],[]];function i(u,f,h,d,_=!1){d&&u.applyQuaternion(d.isQuaternion?d:new Ct().setFromEuler(new Nt(...d))),u.translate(...h),u.getAttribute("normal")||u.computeVertexNormals();const v=new De(f),g=u.getAttribute("position"),p=u.getAttribute("normal"),w=t[_?1:0];for(let S=0;S<(u.index?.count??g.count);S++){const T=u.index?u.index.getX(S):S;w.push(g.getX(T),g.getY(T),g.getZ(T),p.getX(T),p.getY(T),p.getZ(T),v.r,v.g,v.b)}u.dispose()}function r(u,f,h,d,_,v=!1,g=10){const p=T0(...u),w=T0(...f),S=w.clone().sub(p),T=new hi(d,h,S.length(),g,1);i(T,_,p.lerp(w,.5).toArray(),new Ct().setFromUnitVectors(u2,S.normalize()),v)}function s(u,f,h,d,_,v,g=!1){const p=f/2,w=h/2,S=Math.min(f,h)*.188,T=new du;[[-p+S,-w],[p-S,-w],[p,-w+S],[p,w-S],[p-S,w],[-p+S,w],[-p,w-S],[-p,-w+S]].forEach(([L,x],y)=>y?T.lineTo(L,x):T.moveTo(L,x)),T.closePath();const E=Math.min(S*.4,d*.17),A=new yc(T,{depth:d-2*E,bevelEnabled:!0,bevelSize:E,bevelThickness:E,bevelSegments:1,steps:1});i(A.translate(0,0,-d/2+E),_,u,v,g)}function o(u,f,h,d=!1,_=0){i(new Go(f,_),h,u,null,d)}function a(u,f,h,d=[0,0,0],_=!1,v=po,g=[0,0,0],p=36){i(new Rr(u,f,6,p,v),h,g,d,_)}function l(u,f,h,d,_=[0,0,0],v=!1){i(new ks(1).scale(f,h,f),d,u,_,v)}function c(u){const f=new Mn;return f.name=u,t.forEach((h,d)=>{if(!h.length)return;const _=new et,v=new Yh(new Float32Array(h),9);for(const[g,p]of[["position",0],["normal",3],["color",6]])_.setAttribute(g,new Po(v,3,p));f.add(new yt(_,d?e:n))}),f}return{part:i,link:r,pad:s,ball:o,rim:a,gem:l,finish:c}}const Jt=2436665,Ci=6384764,Ld=12502471,Dd=[14803416,4804706,10302770,3041381,3955317,13687257,11953202,8221280,8732214,14803151,4608886,4542556,2516574,5989189,8153409,12435914,4995175,12211239,14678783,16033838];function ph(n,e,t){const{pad:i,link:r,ball:s}=n,o=[.13*e,-.22,.44],a=[0,-.04,.045];r(o,a,.071,.043,Yt,!1,13);for(let l=0;l<4;l++){const c=.46+l*.095,u=f=>o.map((h,d)=>h+(a[d]-h)*f);r(u(c),u(c+.086),.062-l*.002,.061-l*.002,l===2?Jt:Ri,!1,12)}r([e*.027,-.076,.128],[e*.02,-.066,.103],.061,.058,Ci),r([e*.025,-.073,.121],[e*.023,-.068,.114],.062,.061,t,!0),i([0,-.007,.018],.098,.099,.095,Jt,[.17,0,0]),i([0,.013,.06],.08,.052,.024,Ri,[.19,0,0]);for(let l=0;l<4;l++){const c=(l-1.5)*.024,u=.043-.005*Math.abs(l-1.3);i([c,u-.012,-.005],.022,.045,.07,Yt,[.13,0,0]),i([c,u+.01,.012],.021,.012,.033,Ci,[.12,0,0]),r([c,u,-.033],[c,u-.046,-.042],.013,.011,Ri),i([c,.015,.07],.017,.037,.009,l===1?t:l2,[.19,0,0],l===1)}return r([e*-.042,-.02,.018],[e*-.051,.027,-.025],.024,.017,Ri),s([e*-.052,.027,-.025],.017,Jt,!1,1),n.finish("Runner glove")}function f2(n,e,t,i){const{pad:r,link:s,rim:o}=n,a=e.id,l=e.kind==="pistol",c=e.kind==="scope",u=e.kind==="scatter",f=e.kind==="flux",h=e.kind==="heavy",d=f?.068:h?.056:u?.05:l?.035:.044,_=[.235,.278,.3,.386,.415,.454,.52,.423,.348,.54,.57,.59,.51,.56,.61,.68,.75,.51][a],v=-.05-d,g=l?.074:.147,p=-.048,w=(E,A,L,x,y,M,R)=>r(E,A,L,x,y,M,R),S=(E,A,L,x,y,M,R=!1,m=12)=>s([E,A,L],[E,A,x],y,y,M,R,m);w([0,v,(g-_*.74)/2],d*1.96,d*1.94,g+_*.74,Ri),w([0,v+.007,(g-_*.65)/2],d*2.03,d*1.57,g+_*.65,i),w([0,v,g],d*1.93,d*1.85,.021,Jt),w([0,v,g+.012],d*1.45,d*1.17,.009,Yt);for(let E=0;E<3;E++)w([0,v+.013-E*.012,g+.017],d*(1-E*.21),.004,.002,E===0?t:Ci,null,E===0);w([0,p-.004,(g-_*.82)*.5],d*1.52,.016,g+_*.82,Jt);for(let E=0;E<(l?4:9);E++){const A=-.087-E*(_-.11)*.066;w([0,p+.006,A],d*1.31,.008,.009,Ci)}for(const E of[-1,1]){w([E*d,v+.01,(g-.09)/2],.011,d*1.1,g+.08,Ri),w([E*(d+.006),v+.024,(g-.065)/2],.003,.005,g+.051,t,null,!0);for(let A=0;A<4;A++)w([E*(d+.0065),v-.002,.007+.012*A],.003,.025,.005,A===0?t:dh,[.27,0,0],A===0);for(let A=0;A<2;A++)s([E*d,v-.009,g-.009-A*.097],[E*(d+.0075),v-.009,g-.009-A*.097],.005,.005,dh,!1,6);for(let A=0;A<(l?3:6);A++)w([E*d,v+.004,-.11-.026*A],.008,.037,.013,Yt,[.38,0,0])}if(w([0,v-.092,.015],.057,.165,.083,Ri,[.23,0,0]),l||(w([0,v-.041,.148],d*1.45,.065,.108,Ri,[-.29,0,0]),w([0,v-.058,.208],d*1.42,.065,.035,Ci,[-.29,0,0]),w([0,v-.071,.233],d*1.45,.067,.04,Yt,[-.4,0,0]),w([0,v-.054,.255],.022,.008,.028,t,[-.4,0,0],!0)),f){for(let E=0;E<6;E++){const A=-.105-.072*E;S(0,v,A,A-.059,.092-E*.002,E%2?i:Jt,!1,10),S(0,v,A-.057,A-.068,.085-E*.002,t,!0)}for(const E of[-1,1])w([E*.095,v,-.28],.018,.058,.44,Yt)}else if(u){for(const E of[-1,1]){const A=a===8?E*.029:0,L=a===8?v:v+E*.029;S(A,L,-.14,-_,.026,Jt),S(A,L,-_+.062,-_+.036,.028,i),S(A,L,-_+.036,-_+.031,.028,t,!0),S(A,L,-_+.031,-_-.01,.029,Yt)}w([0,v-.024,-_*.59],.113,.092,.127,a===7?Jt:i)}else{if(S(0,v,-_*.48,-_,.019,Yt),S(0,v,-_*.62,-_*.83,d*.88,Jt,!1,8),S(0,v,-_+.054,-_+.011,.024+a%3*.004,Ci,!1,8),S(0,v,-_+.021,-_+.014,.026+a%3*.004,t,!0,8),S(0,v,-_+.011,-_-.013,.025,Yt),h)for(const E of[-1,1]){S(E*.058,v-.028,-.28,-.49,.036,Jt);for(let A=0;A<6;A++)S(E*.058,v-.028,-.29-.027*A,-.302-.027*A,.039,A===1?t:i,A===1)}if(a===3||a===5||a===12)for(const E of[-1,1])w([E*.045,v,-_*.64],.012,.05,_*.53,i)}const T=c?.059:l?.028:a%2?.038:.033;if(c){for(let E=0;E<10;E++)o(T,.012,E%3?Jt:Ci,[0,0,0],!1,po,[0,0,.098-.023*E]);for(const E of[-.137,.131])o(T,.013,Yt,[0,0,0],!1,po,[0,0,E]);o(T,.0024,t,[0,0,0],!0,po,[0,0,.144]),s([0,.059,0],[0,.082,0],.022,.022,Yt)}else{const E=a%3===0?8:a%3===1?16:6,A=(L,x,y,M,R=!1)=>{for(let m=0;m<E;m++){const C=P=>Pd((P+.5)*po/E,L,M);s(C(m),C(m+1),x,x,y,R,6)}};A(T,.006,Yt,-.013),A(T,.0055,Jt,.013),A(T,.0015,Ci,.018);for(const L of[-1,1])w([L*(T-.002),-.021,0],.012,.043,.041,Jt,[0,0,L*-.14]),w([L*(T-.001),-.026,.021],.005,.013,.003,t,null,!0);w([0,-.042,0],T*2.52,.019,.064,Yt),w([0,-.04,.033],.019,.003,.002,t,null,!0)}return{mesh:n.finish(e.name),len:_,y:v}}function h2(n){const e=n.getObjectByName("arm1"),t=n.getObjectByName("elbow1"),i=n.getObjectByName("hand1")||n.getObjectByName("paw1"),r=n.getObjectByName("chest"),s=n.getObjectByName("card")||n.getObjectByName("core"),o=new Wo({vertexColors:!0}),a=new nr({vertexColors:!0});let l,c=-1;const u=()=>{l&&(i.remove(l),l.traverse(_=>_.geometry?.dispose()))},f=new Ct,h=new Nt;function d(_,v,g){const p=tt[_.stage];if(_.stage!==c){u(),c=_.stage;const E=Id(o,a),A=p.kind==="pistol"?.22:p.kind==="scope"?.67:p.kind==="smg"?.33:.48,L=p.kind==="flux"?.18:p.kind==="heavy"?.143:.092;p.kind==="blade"?(E.part(new ks().scale(.034,.015,.23),Ld,[0,0,-.21]),E.pad([0,0,-.05],.14,.022,.023,p.color,null,!0)):p.melee||(E.pad([0,.077,-A*.36],L,L,A+.13,Dd[p.id]),E.pad([0,.062,-A*.4],L+.006,L*.55,A,Jt),E.pad([0,0,0],.06,.16,.066,Yt),E.pad([0,.083,-A*.43],L+.01,.013,A*.82,p.color,null,!0),E.link([0,.077,-A*.72],[0,.077,-A-.075],L*.39,L*.31,Ri),E.pad([0,.099+L*.5,-.045],.055,.065,p.kind==="scope"?.18:.075,Yt),E.pad([0,.122+L*.5,-.046],.059,.013,.077,p.color,null,!0)),l=E.finish(p.name),i.add(l)}if(s&&!g&&s.scale.setScalar(1e-4),l.visible=!g,g)return;const w=hh(_.pitch,-.84,.84),S=_.running?.42:_.reload?.55:0,T=_.swing>0?vu(fc*hh(_.swing/(p.melee?p.delay:.39),0,1)):0;e.rotation.set(-.61+S-w*.45+v*.09-T*.77,-.13,-.19),t.rotation.set(-1.43+S*.13-w*.43+T*.82,.07,-.18),i.rotation.set(.19,0,.05),l.position.set(0,-.055,0),f.copy(r.quaternion).multiply(e.quaternion).multiply(t.quaternion).multiply(i.quaternion).invert(),h.set(-w+S-.06*v,-.02+fc,-.21*S),l.quaternion.setFromEuler(h).premultiply(f)}return{update:d,dispose(){u(),o.dispose(),a.dispose()}}}function d2(n=0){const e=tt[n],t=new Mn,i=new Mn,r=new De(e.color),s=Dd[n],o=new Bs({vertexColors:!0,roughness:.48,metalness:.28}),a=new nr({vertexColors:!0,toneMapped:!1}),l=()=>Id(o,a),c=ph(l(),-1,r),u=ph(l(),1,r),f=new Et;f.name="origin",t.name=e.name,t.add(i),i.add(u,c,f);let h=null;if(e.melee){if(e.kind==="blade"){const g=l();g.pad([0,.082,0],.138,.027,.039,Jt),g.link([0,.066,0],[0,.12,0],.028,.026,Ci),g.part(new ks().scale(.038,.204,.016),Ld,[0,.277,0],[0,.18,0]),g.link([0,.11,.009],[0,.438,.005],.01,3e-4,r,!0),u.add(g.finish("Shard"))}}else{const{mesh:g,len:p,y:w}=f2(l(),e,r,s);i.add(g),f.position.set(0,w,-p-.04),u.position.set(.008,w-.079,.053),u.rotation.set(.11,.14,-.28),c.position.set(-.037,w-.048,e.kind==="pistol"?-.015:-p*.54),c.rotation.set(.24,-.4,1.06);const S=l();S.ball([0,0,0],.032,16771994,!0,1);for(let T=0;T<9;T++)S.link([0,0,0],Pd(T*2.4,T%2?.075:.046,-.045-.068*(T%3)),.015,.001,T%3?16749388:16776149,!0,5);h=S.finish("Flash"),f.add(h),h.visible=!1}let d=1,_=!1,v=0;return t.userData.fire=(g=!1)=>{_=g,d=0,v++,h&&(h.visible=!_,h.rotation.z=v*2.17)},t.userData.update=(g,p,w,S,T,E)=>{const A=d/(_?.39:e.delay),L=(e.melee||_)&&A<1?Math.sin(A*fc)**2:0,x=_?0:Math.exp(-d*17),y=Math.sin(Math.min(1,d*6)*fc),M=1-w,R=Vo.smoothstep(S,.44,1.38),m=.74+.26*R,C=Math.min(.212,S*.18);if(i.scale.setScalar(m),e.melee){i.position.set(0,0,-.412);for(const[P,N]of[[1,u],[-1,c]]){const b=P===(v%2||e.kind==="blade"?1:-1)?L:0,I=e.kind==="blade"&&P===1;N.position.set(P*C*(1-b*(I?1.47:.91)),-.141-.06*(1-R)+.012*P*vu(g*4)+.128*b-.054*T,-.345*b),N.rotation.set((I?-.67+b*1.21:.48+.36*b)+.17*T,P*(I?.04:.28),I?.04+.84*b:-P*.43)}}else i.position.set(C*M-.058*T-.11*L,(-.092-.052*(1-R))*M-.04*T-.095*L+.012*x,-.514+.144*w+.04*x+.05*T-.18*L),i.rotation.set(-.153*M+.86*e.kick*x-.19*T-.28*L,.212*M+.22*T+.37*L,-.075*M-.34*T-.51*L),c.position.y=(e.kind==="pistol"?-.127:-.146)-.14*E,c.position.z=(e.kind==="pistol"?-.015:f.position.z*.5)+.09*E+(e.mode==="Pump"?.095*y:0),h.visible=!_&&d<.05,h.scale.setScalar((.58+e.weight)*(.99-.61*w)*(1-.45*Math.min(1,d*20)));d+=p},t.userData.dispose=()=>{t.traverse(g=>g.geometry?.dispose()),o.dispose(),a.dispose(),t.clear()},t}const p2=[gM,bM,JM,a2],m2=n=>p2[n](),an=(...n)=>new H(...n),{PI:Ai,sin:wi,cos:ja,exp:Ud,random:cs}=Math,mh=an(0,1,0),Gn=(n,e,t,i)=>n+(e-n)*(1-Ud(-t*i)),mo=new De(16777215),g2=new De(13037055),_2=new De(926516),go=Mt.map(n=>new De(n.color)),C0=tt.map(n=>new De(n.color));function v2(n){const e=new Mn,t=new Et,i=an(),r=new De,s=[];n.add(e);function o(m,C,P={}){const N=new nr({toneMapped:!1,...P}),b=new Lo(m,N,C);return b.instanceMatrix.setUsage(ms),b.frustumCulled=!1,b.count=0,e.add(b),s.push(b),(I,D,O,V,G,K)=>{b.count>=C||(t.position.copy(I),D?t.quaternion.copy(D):t.quaternion.identity(),t.scale.set(O,V,G),t.updateMatrix(),b.setMatrixAt(b.count,t.matrix),b.setColorAt(b.count++,K))}}const a=o(new hi(1,1,1,6,1,!0),220),l=o(new hi(1,1,1,6,1,!0),110,{transparent:!0,depthWrite:!1,blending:Rl,opacity:.27}),c=o(new Rr(1,.018,4,42),70,{transparent:!0,depthWrite:!1,opacity:.87}),u=o(new ks(1),340),f=o(new lu(1,22),24,{depthWrite:!1,transparent:!0,opacity:.26}),h=new Ct().setFromAxisAngle(an(1,0,0),-Ai/2),d=new Ct,_=an(),v=an(),g=an(),p=an(),w=[],S=[],T=[];function E(m,C,P,N,b=!1){i.subVectors(C,m);const I=i.length();I<.001||(d.setFromUnitVectors(mh,i.multiplyScalar(1/I)),_.lerpVectors(m,C,.5),a(_,d,P,I,P,N),b&&l(_,d,P*3.6,I,P*3.6,N))}function A(m,C,P,N){for(let b=0;b<N;b++){const I=an(cs()-.5,cs()-.25,cs()-.5).normalize().multiplyScalar(P*(.4+cs()));S.push({at:m.clone(),v:I,age:0,c:b%4?C:mo,life:.2+cs()*.32,size:.018+cs()*.037})}S.length>280&&S.splice(0,S.length-280)}function L(m,C,P,N,b=h){T.push({at:m.clone(),c:C,r:P,life:N,rotation:b,age:0}),T.length>48&&T.shift()}function x(m,C,P,N){const b=C0[P],I=tt[P],D=I.kind==="flux"?.053:I.cone?.004:.005+I.kick*.23,O=I.kind==="flux"?.18:.064+I.kick;I.kind==="flux"&&(A(C,b,5,36),L(C,b,3,.25)),w.push({start:m,end:C,tint:b,width:D,time:O,age:0,stage:P}),w.length>48&&w.shift(),N&&A(C,b,2.6,6)}function y(m){for(const C of s)C.count=0;for(let C=w.length-1;C>=0;C--){const P=w[C],N=P.age/P.time;if(N>=1){w.splice(C,1);continue}const b=P.width*(1-N);v.lerpVectors(P.start,P.end,N*N*.95),g.copy(P.end),E(v,g,b,P.tint,!0);const I=.5+.35*N;if(p.lerpVectors(v,g,I),E(p,g,b*.53,mo),tt[P.stage].kind==="flux"){d.setFromUnitVectors(an(0,0,1),i);const D=.083+N*P.width*2;c(p,d,D,D,D,P.tint),u(p,d,b*2,b*2,b*4,mo)}P.age+=m}for(let C=S.length-1;C>=0;C--){const P=S[C],N=P.age/P.life;if(N>=1){S.splice(C,1);continue}p.copy(P.at).addScaledVector(P.v,P.age*(1-N*.43)),p.y-=3*P.age*P.age,d.setFromUnitVectors(mh,i.copy(P.v).normalize());const b=P.size*(1-N);u(p,d,b,b*2.42,b,P.c),P.age+=m}for(let C=T.length-1;C>=0;C--){const P=T[C],N=P.age/P.life;if(N>=1){T.splice(C,1);continue}const b=.1+P.r*N*(2-N);p.copy(P.at),p.y+=N*.24,r.copy(P.c).lerp(mo,.39*N),c(p,P.rotation,b,b,b*(1-N),r),P.age+=m}}function M(m,C,P,N){const b=m.position,I=go[C.hero],O=.48/(1+Math.max(0,b.y-N)*.31);p.set(b.x,N+.11,b.z),f(p,h,O,O*.76,1,_2);const V=C.safe>0,G=V?g2:I;if(!(!V&&!(C.active>0))){for(let K=0;K<2;K++){const ue=(P*1.67+K*.5)%1;p.copy(b),p.y+=.08+ue*(V?1.8:1.15);const Se=V?.46+.153*wi(ue*Ai):.32+.13*wi(ue*Ai);c(p,h,Se,Se,Se,G)}if(C.hero===0&&C.active>0)for(const K of[-1,1])v.set(.17*K,1.29,-.13).applyQuaternion(m.quaternion).add(b),g.copy(v),g.x-=(C.vx||0)*.119,g.z-=(C.vz||0)*.119,g.y-=.14,E(v,g,.012,G,!0)}}function R(){for(const m of s)m.visible=m.count>0,m.visible&&(m.instanceMatrix.needsUpdate=!0,m.instanceColor.needsUpdate=!0)}return{cast:x,pop:A,ripple:L,runner:M,update:y,commit:R,dispose(){n.remove(e);for(const m of s)m.geometry.dispose(),m.material.dispose(),m.dispose()}}}function x2(n){const{center:e,radius:t,world:i}=n,r=[],s=[],o=[],a=432;for(let c=0;c<=a;c++){const u=c*Ai*2/a,f=e.x+t*ja(u),h=e.z+t*wi(u),d=i.floor(f,h);r.push(f,d-.1,h,f,d+3.1,h),s.push(c/a,0,c/a,1),c<a&&o.push(c*2,c*2+1,c*2+2,c*2+2,c*2+1,c*2+3)}const l=new et;return l.setAttribute("position",new Pe(r,3)),l.setAttribute("uv",new Pe(s,2)),l.setIndex(o),new yt(l,new un({transparent:!0,depthWrite:!1,side:ln,uniforms:{time:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float time;
    void main(){
      float post=1.-smoothstep(.025,.045,abs(fract(v.x*60.)-.5));
      float stripe=step(.57,fract(v.x*180.-v.y*1.8+time*.42));
      float a=.15*pow(1.-v.y,3.)+.55*post*pow(1.-v.y,2.);
      a+=.7*step(.061,v.y)*step(v.y,.086);
      a+=.34*stripe*step(.103,v.y)*step(v.y,.172);
      gl_FragColor=vec4(.09,.8,1.,a);
      #include <colorspace_fragment>
    }`}))}function y2(n,e){const t=m2(n.hero);t.traverse(f=>{f.castShadow=!1});const i=document.createElement("canvas");i.width=320,i.height=80;const r=i.getContext("2d"),s=new cu(i);s.colorSpace=Kt,s.generateMipmaps=!1,s.minFilter=jn;const o=new Rg(new Jh({map:s,depthWrite:!1,transparent:!0})),a=Mt[n.hero].color;let l="";function c(f,h){const d=Math.ceil(zt(f,0,100)),_=d+"-"+h;l!==_&&(l=_,r.clearRect(0,0,320,80),r.fillStyle="rgba(8,15,31,.84)",r.fillRect(16,4,288,68),r.fillStyle=a,r.fillRect(16,4,7,68),r.font="900 34px system-ui, sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillStyle="#f7faff",r.fillText((ci[n.id]||Mt[n.hero].name).toUpperCase()+(h?"  ◇":""),160,29,243),r.fillStyle="#455366",r.fillRect(35,53,251,9),r.fillStyle=h?"#baf6ff":d<33?"#ff6559":a,r.fillRect(35,53,Math.max(1,251*d/100),9),s.needsUpdate=!0)}const u=h2(t);return e.add(t,o),{body:t,gear:u,tag:o,label:c,life:-1,slide:0,speed:0,hp:100,dispose(){e.remove(t,o),u.dispose(),t.userData.dispose(),s.dispose(),o.material.dispose()}}}async function M2(n,e=()=>{}){const t=new nM({canvas:n,antialias:!0,powerPreference:"high-performance"});t.autoClear=!1;const i=new ff,r=new xn(66,1,.052,500),s=new ff,o=new xn(65,1,.015,8),a=new pd(16772565,2.3);a.position.set(3,6,2),s.add(a,new hd(16776959,10205388,2));let l=0,c=0,u=1,f=0,h=0;function d(z=!1){const J=n.clientWidth||innerWidth,ce=n.clientHeight||innerHeight;if(!z&&J===l&&ce===c)return;l=J,c=ce;const fe=Math.min(devicePixelRatio||1,2,Math.sqrt(214e4/(J*ce)));t.setPixelRatio(fe*u),t.setSize(J,ce,!1),r.aspect=o.aspect=J/ce,r.updateProjectionMatrix(),o.updateProjectionMatrix()}d();const _=await hM(i,t,e),v=new Map;let g,p,w,S,T,E,A=-1,L=-1,x=0,y=0,M=0,R=0,m=0,C=0,P=0,N=0,b=!1,I=0,D=0,O=0,V=0;function G(){for(const z of v.values())z.dispose();v.clear(),w&&(i.remove(w),w.geometry.dispose(),w.material.dispose()),T&&(s.remove(T),T.userData.dispose()),S?.dispose(),p?.dispose(),p=null,w=S=g=T=E=null,L=A=-1}function K(z,J){G(),g=z,S=v2(i),p=VM(i,s),w=x2(g),i.add(w),x=f=h=R=V=0,r.rotation.set(J?.pitch||0,J?.yaw||0,0,"YXZ"),d()}function ue(z,J){const ce=z.life!==L;ce&&(L=z.life,D=z.y,y=M=m=C=O=P=N=I=0,b=!1,r.fov=66);const fe=zt(z.speed/9.2,0,1),ae=zt((z.speed-5.35)/3.85,0,1.38);O=Gn(O,z.hp>0?0:1,4.7,J),y=Gn(y,z.sliding>0?1:0,17,J);const Ee=X0(z);M=z.hp?Ee.aim:0,P=Gn(P,z.running&&z.hp&&!z.sliding?1:0,16,J)*(1-M),b&&z.grounded&&(N=.087),b=!z.grounded,N=Gn(N,0,14,J),I=Gn(I,(7*ae+2*y+3*Math.abs(z.wall))*(1-M),14,J),m=Gn(m,z.grounded&&z.hp>0?fe*(1-y):0,11,J),R+=J*(5+fe*7.6);const B=(z.vx*ja(z.yaw)-z.vz*wi(z.yaw))/9.2;C=Gn(C,(-B*.033-y*.064-z.wall*.135)*(1-M*.8),9,J),D=z.grounded?Gn(D,z.y,24,J):z.y;const ne=D+1.59-N*(1-M)-y*.7-O*.72+wi(2*R)*.021*m*(1-M);r.position.set(z.x,ne,z.z),r.rotation.set(z.pitch+z.kickY,z.yaw+z.kickX,C+O*.17,"YXZ"),r.fov=Ee.fov+I*(1-M),r.updateProjectionMatrix(),_.update(r.position,ce),A!==z.stage&&(T&&(s.remove(T),T.userData.dispose()),A=z.stage,T=d2(A),s.add(T),E=T.getObjectByName("origin")),V=zt(z.swap/tt[A].draw,0,1)**2;const ie=zt(z.reload/tt[A].refill,0,1),re=wi(ie*Ai),oe=m*(1-M);T.position.set(.018*oe*wi(R)-re*.02,-.012*oe*ja(2*R)-V*.23-re*.112-.043*y*(1-M)-N*.29,.058*re),T.rotation.set(V*-.24+re*.074,re*.2,-C*(1-M)+wi(R)*oe*.035+re*.34),T.userData.update(x,J,M,r.aspect,P,re),T.visible=!(tt[A].kind==="scope"&&M>.87)}function Se(z,J,ce){const fe=2*Math.tan(r.fov*Ai/360)/c;for(const[ae,Ee]of v)z.players.some(B=>B.id===ae)||(Ee.dispose(),v.delete(ae));for(const ae of z.players){if(ae.id===J.id)continue;let Ee=v.get(ae.id);Ee||(Ee=y2(ae,i),v.set(ae.id,Ee));const{body:B,tag:ne}=Ee;if(B.visible=ne.visible=ae.hp>0,!B.visible)continue;const ie=B.position,re=ae.life===Ee.life?1-Ud(-25*ce):1;ie.x+=(ae.x-ie.x)*re,ie.y+=(ae.y-ie.y)*re,ie.z+=(ae.z-ie.z)*re;const oe=ae.yaw+Ai-B.rotation.y;B.rotation.y+=Math.atan2(wi(oe),ja(oe))*re,Ee.speed=Gn(Ee.speed,zt(ae.speed/8.3,0,1),13,ce),Ee.slide=Gn(Ee.slide,ae.sliding>0?1:0,16,ce),Ee.hp=ae.life===Ee.life?Gn(Ee.hp,ae.hp,17,ce):ae.hp,Ee.life=ae.life;const ve=zt(1-(z.clock-ae.lastFire)*5,0,1),de=ae.hero===1?1-ae.active/Mt[1].duration:1;B.userData.update(x+ae.id*.593,Ee.speed,Ee.slide,!ae.grounded,ve,!1,de),Ee.gear.update(ae,ve,de<1),S.runner(B,ae,x,_.floor(ie.x,ie.z));const ye=ie.distanceTo(r.position);if(ne.visible=ye<63&&g.world.clear(J.x,J.z,ae.x,ae.z),ne.visible){Ee.label(Ee.hp,ae.safe>0);const We=zt(110-ye*1.2,57,104)*ye*fe;ne.position.set(ie.x,ie.y+2.025-.68*Ee.slide+We*.126,ie.z),ne.scale.set(We,We*.25,1),ne.material.opacity=zt((63-ye)/13,0,1)}}}function j(z,J,ce){const fe=z.id===ce.id;if(z.type==="cast"){const ae=an(...z.at);if(fe){z.stage===ce.stage&&T.userData.fire(z.side),E.getWorldPosition(ae);const Ee=Math.tan(r.fov*Ai/360)/Math.tan(o.fov*Ai/360);ae.x*=Ee,ae.y*=Ee,ae.applyQuaternion(r.quaternion).add(r.position)}for(const Ee of z.ends){const B=an(...Ee),ne=Math.ceil(ae.distanceTo(B)*3);for(let ie=1;ie<ne;ie++){const re=ie/ne,oe=ae.x+(B.x-ae.x)*re,ve=ae.z+(B.z-ae.z)*re,de=ae.y+(B.y-ae.y)*re;if(de<_.floor(oe,ve)||g.world.blocked(oe,ve)){B.set(oe,de,ve),z.hit.length||S.pop(B,C0[z.stage],1.26,3);break}}S.cast(ae,B,z.stage,z.hit.length>0)}}else if(z.type==="point"){const ae=J.players.find(B=>B.id===z.out);if(!ae)return;const Ee=an(ae.x,ae.y+.1,ae.z);S.ripple(Ee,C0[z.stage],1.72,.43),Ee.y+=ae.sliding?.53:.96,S.pop(Ee,go[ae.hero],4.4,47),S.pop(Ee,mo,3.1,12)}else if(z.type==="receipt"){const ae=an(...z.at);S.pop(ae,go[1],2.5,z.target===null?8:26),S.ripple(ae,go[1],.86,.24)}else if(z.type==="power"){const ae=fe?ce:J.players.find(ne=>ne.id===z.id);if(!ae)return;const Ee=an(ae.x,ae.y+.16,ae.z),B=go[ae.hero];if(ae.hero===1)return;S.ripple(Ee,B,2.25,.46),S.pop(Ee,B,ae.hero===2?5.3:2.5,19)}}function W(z,J,ce,fe=[]){if(!(!g||!J)){if(ce=zt(ce,0,.1),x+=ce,x>1&&ce>0&&(h+=ce,f++),h>2){const ae=f/h,Ee=zt(u+(ae<39?-.14:ae>57?.07:0),.6,1);f=h=0,Ee!==u&&(u=Ee,d(!0))}d(),ue(J,ce),w.material.uniforms.time.value=x;for(const ae of fe)j(ae,z,J);S.update(ce),Se(z,J,ce),p.frame(z,J,r.aspect),S.commit(),t.clear(),t.render(i,r),J.hp>0&&(t.clearDepth(),t.render(s,o))}}return{world:_,scene:i,camera:r,begin:K,frame:W,stop:G}}const Sl={Space:"jump",KeyC:"slide",ControlLeft:"slide",ControlRight:"slide",KeyQ:"ability",KeyG:"throwGas",KeyR:"reload",KeyV:"melee"},S2=new Set(["KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight","KeyF","Tab","ArrowLeft","ArrowRight","ArrowDown","ArrowUp","Escape","KeyP"]),Ei=(n,e,t)=>Math.min(t,Math.max(e,n));function b2(n,e){const t=n.ownerDocument,i=t.defaultView,r=j=>t.getElementById(j),s=e.active,o=new Set,a=new Set,l=new Map,c=r("stick"),u=c?.firstElementChild,f=new AbortController,h=(j,W,z)=>j?.addEventListener(W,z,{signal:f.signal});let d=0,_=0,v=1,g=.88,p=1,w=0,S=0,T=!1,E=!1,A=!1,L=!1,x=!1,y=!1,M=0,R=!1;const m=j=>{for(const W of l.values())if(W.kind===j)return!0;return!1},C=()=>E||m("aim"),P=()=>{const j=o.has("Tab")||m("board");A!==j&&(A=j,e.board?.(j))},N=()=>{w=S=0,u&&(u.style.transform="none")};function b(){p=1,M++,o.clear(),a.clear(),E=T=L=x=y=!1;const j=Array.from(l);l.clear();for(const[W,{node:z}]of j)z.hasPointerCapture?.(W)&&z.releasePointerCapture(W);N(),P(),t.pointerLockElement===n&&t.exitPointerLock?.()}function I(){!s()||R||(R=!0,b(),e.pause?.())}function D(){if(R=!1,i.matchMedia("(pointer: coarse)").matches)return;if(t.pointerLockElement===n){y=!0;return}if(!n.requestPointerLock){L=!0;return}if(x)return;const j=++M;L=!1,x=!0;const W=()=>{j!==M||y||(x=!1,L=!0)};try{n.requestPointerLock()?.then(()=>{j===M&&t.pointerLockElement===n&&(y=!0,x=L=!1)},W)}catch{W()}}h(t,"pointerlockchange",()=>{if(t.pointerLockElement===n){if(!s()||R||!x&&!y){t.exitPointerLock?.();return}y=!0,x=L=!1}else y&&(y=!1,I())}),h(t,"pointerlockerror",()=>{x&&!y&&(L=!0,x=!1)}),h(i,"blur",I),h(t,"visibilitychange",()=>{t.hidden&&I()}),h(r("pause"),"click",I);function O(j){j==="jump"&&!a.has(j)&&e.sound?.("jump"),a.add(j)}h(i,"keydown",j=>{if(!s()||R||j.altKey||j.metaKey)return;const W=j.code;if(!(!S2.has(W)&&!Sl[W])&&(j.preventDefault(),!(j.repeat||o.has(W)))){if(W==="Escape"||W==="KeyP"){I();return}o.add(W),W==="Tab"&&P(),W==="KeyF"&&a.add("fire"),Sl[W]&&O(Sl[W])}}),h(i,"keyup",j=>{o.delete(j.code),j.code==="Tab"&&P()});function V(j,W,z){const J=(z?.0047:.00208)*v*p;d-=j*J,_=Ei(_-W*J,-1.45,1.45)}h(t,"mousemove",j=>{s()&&!R&&(t.pointerLockElement===n||L&&j.target===n)&&V(j.movementX,j.movementY,!1)}),h(n,"contextmenu",j=>{s()&&j.preventDefault()}),h(n,"pointerdown",j=>{!s()||R||j.pointerType!=="mouse"||(j.button===0&&(T=!0,a.add("fire")),j.button===2&&(E=!0),L&&D())}),h(i,"mousedown",j=>{!s()||R||j.target!==n||(j.button===0&&(T=!0,a.add("fire")),j.button===2&&(E=!0))}),h(i,"mouseup",j=>{j.button===0&&(T=!1),j.button===2&&(E=!1)});function G(j,W){const z=(j.clientX-W.x)/W.radius,J=(j.clientY-W.y)/W.radius,ce=Math.hypot(z,J),fe=Ei((ce-.095)/.905,0,1)/Math.max(.001,ce);w=z*fe,S=J*fe,u&&(u.style.transform="translate("+w*W.radius*.79+"px,"+S*W.radius*.79+"px)")}function K(j){const W=l.get(j.pointerId);W&&(l.delete(j.pointerId),W.kind==="stick"&&N(),W.kind==="board"&&P())}function ue(j,W,z){h(j,"pointerdown",J=>{if(!s()||R||W==="look"&&J.pointerType==="mouse"||m(W))return;J.preventDefault();const ce={node:j,kind:W,x:J.clientX,y:J.clientY};if(l.set(J.pointerId,ce),j.setPointerCapture?.(J.pointerId),W==="stick"){const fe=j.getBoundingClientRect();ce.x=fe.x+fe.width/2,ce.y=fe.y+fe.height/2,ce.radius=Math.max(1,Math.min(fe.width,fe.height)*.38),G(J,ce)}W==="board"&&P(),z&&O(z)}),h(j,"pointermove",J=>{if(!s()||R)return;const ce=l.get(J.pointerId);!ce||ce.node!==j||(W==="stick"&&G(J,ce),(W==="look"||W==="fire"||W==="aim")&&(V(J.clientX-ce.x,J.clientY-ce.y,!0),ce.x=J.clientX,ce.y=J.clientY))}),h(j,"lostpointercapture",K)}h(i,"pointerup",K),h(i,"pointercancel",j=>{j.pointerType==="mouse"&&(T=E=!1),K(j)}),ue(n,"look"),ue(c,"stick");for(const[j,W]of Object.entries({slide:"slide",melee:"melee",fire:"fire",boost:"jump",aim:null,reload:"reload",skill:"ability",throwGas:"throwGas",board:null}))ue(r(j),j,W);function Se(j=0){const W=s()&&!R,z=fe=>+(W&&o.has(fe)),J=fe=>W&&a.has(fe);if(W){const fe=Ei(j,0,.1)*v*p;d+=(z("ArrowLeft")-z("ArrowRight"))*2.35*fe,_=Ei(_+(z("ArrowUp")-z("ArrowDown"))*1.68*fe,-1.45,1.45)}const ce={forward:W?Ei(z("KeyW")-z("KeyS")-S,-1,1):0,right:W?Ei(z("KeyD")-z("KeyA")+w,-1,1):0,sprint:W&&!!(z("ShiftLeft")||z("ShiftRight")||Math.hypot(w,S)>.88),jump:J("jump"),jumpHeld:W&&!!(z("Space")||m("boost")),press:J("fire"),melee:J("melee"),slide:J("slide"),ability:J("ability"),throwGas:J("throwGas"),reload:J("reload"),fire:W&&!!(T||z("KeyF")||m("fire")),zoom:W&&C(),yaw:d,pitch:_};return a.clear(),ce}return{grab:D,reset:b,sample:Se,setLook(j,W=0){d=j,_=Ei(W,-1.45,1.45)},setOptics(j,W){p=Math.tan(W*Math.PI/360)/Math.tan(66*Math.PI/360)*(1+(g-1)*j)},get adsSpeed(){return g},set adsSpeed(j){Number.isFinite(Number(j))&&(g=Ei(Number(j),.25,1.75))},get sensitivity(){return v},set sensitivity(j){Number.isFinite(Number(j))&&(v=Ei(Number(j),.1,4))},dispose(){b(),f.abort()}}}const E2=Math.PI*2,lo=n=>Math.max(0,Math.min(1,n)),bl=640,El=n=>n&&Number.isFinite(n.x)&&Number.isFinite(n.y)&&Number.isFinite(n.z);function T2(n){const e=new Mn;e.name="Stink clouds";let t=0,i=0;const r=new Map,s=new di(1,1),o=new Io(new Float32Array(bl*4),4).setUsage(ms);s.setAttribute("params",o);const a=new un({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{seconds:{value:0}},vertexShader:`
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
      }`}),l=new Lo(s,a,bl);l.instanceMatrix.setUsage(ms),l.frustumCulled=!1,l.count=0,l.renderOrder=3,e.add(l);const c=new pu(.978,1,80);c.rotateX(-Math.PI/2);const u=new Io(new Float32Array(12),1).setUsage(ms);c.setAttribute("opacity",u);const f=new Lo(c,new un({transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),12);f.instanceMatrix.setUsage(ms),f.count=0,f.frustumCulled=!1,e.add(f);const h=new yt(new di(2,2),new un({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{strength:{value:0}},vertexShader:"varying vec2 v;void main(){v=position.xy; gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform float strength; varying vec2 v; void main(){
      float border=smoothstep(.37,1.35,length(v));
      gl_FragColor=vec4(.37,.86,.055,strength*(.035+border*.39));
      #include <colorspace_fragment>
    }`}));h.frustumCulled=!1,h.renderOrder=100,e.add(h);const d=new je;function _(p,w,S,T,E,A,L,x=0,y=0){l.count>=bl||L<.005||(d.makeScale(E,A,1).setPosition(w,S,T),l.setMatrixAt(l.count,d),o.setXYZW(l.count++,p,L,x,y))}function v(p,w,S){t+=Math.min(.1,Math.max(0,S||0)),e.parent||n.add(e),l.count=f.count=0;const T=typeof w=="number"?p.players?.find(x=>x.id===w):w,E=lo((T?.poison||0)*1.6);let A=0;for(const x of p.clouds||[]){if(!El(x)||!(x.r>0&&x.r<10)||!(x.ttl>0)||f.count>=12)continue;const y=Math.max(0,4.5-x.ttl),M=lo(y*8+.23)*lo(x.ttl*1.8),R=x.r*(1-.76*Math.exp(-y*10));if(El(T)&&T.hp>0){const m=Math.hypot(x.x-T.x,x.z-T.z),C=lo((R+1.3-m)/2.65)*lo((3.8-Math.abs(x.y-T.y))/1.8);A=Math.max(A,C*M*(T.id===x.owner?.24:.52))}d.makeScale(R,R,R).setPosition(x.x,x.y+.094,x.z),f.setMatrixAt(f.count,d),u.setX(f.count++,.58*M);for(let m=0;m<23;m++){const C=m*2.39996+y*(.43+.02*(m%7)),P=R*(.2+.58*Math.sqrt(m/23))*(1+.07*Math.sin(y*2+m)),N=R*(.66+.14*Math.cos(C*4)),b=x.y+.36+m%4*.34+.22*Math.sin(C+y*2.4);_(0,x.x+Math.cos(C)*P,b,x.z+Math.sin(C)*P,N,1.6+N*.25,M*(m%4===0?.38:.29),m*3.4,-(m%3)*.048)}for(let m=0;m<26;m++){const C=(y*(.49+m%4*.075)+m*.618)%1,P=m*2.71+y*.8+C*.8,N=R*(.33+.57*(m*.531%1))*(1-.13*C),b=(.095+.092*(m%3))*(.8+.35*C);_(1,x.x+Math.cos(P)*N,x.y+.15+C*2.42,x.z+Math.sin(P)*N,b,b,.92*M*Math.sin(Math.PI*C))}}for(const x of p.orbs||[]){if(!El(x))continue;let y=r.get(x.id);y||(y=[],r.set(x.id,y));const M=y[0];(!M||Math.hypot(M.x-x.x,M.y-x.y,M.z-x.z)>.08)&&(y.unshift({x:x.x,y:x.y,z:x.z}),y.length>9&&y.pop());for(let R=y.length-1;R>=0;R--){const m=1-R/10,C=y[R];_(2,C.x,C.y,C.z,.85*m,.85*m,R?.68*m:1)}_(1,x.x,x.y,x.z,.41,.41,.94);for(let R=0;R<3;R++){const m=t*9+R*E2/3;_(2,x.x+.19*Math.cos(m),x.y+.19*Math.sin(m),x.z+.15*Math.sin(m+.35),.14,.14,.94)}}for(const x of r.keys())p.orbs?.some(y=>y.id===x)||r.delete(x);a.uniforms.seconds.value=t;const L=T?.hp>0?Math.max(A,E):0;i+=(L-i)*(1-Math.exp(-S*9)),h.visible=i>.005,h.material.uniforms.strength.value=i*(.94+.06*Math.sin(t*5)),l.visible=l.count>0,f.visible=f.count>0,l.visible&&(l.instanceMatrix.needsUpdate=o.needsUpdate=!0),f.visible&&(f.instanceMatrix.needsUpdate=u.needsUpdate=!0)}function g(){e.removeFromParent(),r.clear(),t=i=0;for(const p of e.children)p.geometry.dispose(),p.material.dispose(),p.isInstancedMesh&&p.dispose()}return{frame:v,stop:g}}class C2{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){const e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){const e=[];for(const t of this._parts)e.push(t);return w2(e).buffer}}function w2(n){let e=0;for(const r of n)e+=r.byteLength;const t=new Uint8Array(e);let i=0;for(const r of n){const s=new Uint8Array(r.buffer,r.byteOffset,r.byteLength);t.set(s,i),i+=r.byteLength}return t}function Nd(n){return new A2(n).unpack()}function Fd(n){const e=new R2,t=e.pack(n);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}class A2{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){const e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){const e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){const e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){const e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){const e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){const e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){const e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){const e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){const e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);const t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){const t=this.read(e);let i=0,r="",s,o;for(;i<e;)s=t[i],s<160?(o=s,i++):(s^192)<32?(o=(s&31)<<6|t[i+1]&63,i+=2):(s^224)<16?(o=(s&15)<<12|(t[i+1]&63)<<6|t[i+2]&63,i+=3):(o=(s&7)<<18|(t[i+1]&63)<<12|(t[i+2]&63)<<6|t[i+3]&63,i+=4),r+=String.fromCodePoint(o);return this.index+=e,r}unpack_array(e){const t=new Array(e);for(let i=0;i<e;i++)t[i]=this.unpack();return t}unpack_map(e){const t={};for(let i=0;i<e;i++){const r=this.unpack();t[r]=this.unpack()}return t}unpack_float(){const e=this.unpack_uint32(),t=e>>31,i=(e>>23&255)-127,r=e&8388607|8388608;return(t===0?1:-1)*r*2**(i-23)}unpack_double(){const e=this.unpack_uint32(),t=this.unpack_uint32(),i=e>>31,r=(e>>20&2047)-1023,o=(e&1048575|1048576)*2**(r-20)+t*2**(r-52);return(i===0?1:-1)*o}read(e){const t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}}class R2{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{const t=e.constructor;if(e instanceof Array){const i=this.pack_array(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){const i=e;this.pack_bin(new Uint8Array(i.buffer,i.byteOffset,i.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(i=>{this.pack_bin(new Uint8Array(i)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){const i=this.pack_object(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){const t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){const t=this._textEncoder.encode(e),i=t.length;if(i<=15)this.pack_uint8(176+i);else if(i<=65535)this._bufferBuilder.append(216),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(i);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){const t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");const i=r=>{if(r<t){const s=this.pack(e[r]);return s instanceof Promise?s.then(()=>i(r+1)):i(r+1)}};return i(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);const i=Math.floor(Math.log(e)/Math.LN2),r=e/2**i-1,s=Math.floor(r*2**52),o=2**32,a=t<<31|i+1023<<20|s/o&1048575,l=s%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(l)}pack_object(e){const t=Object.keys(e),i=t.length;if(i<=15)this.pack_uint8(128+i);else if(i<=65535)this._bufferBuilder.append(222),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(i);else throw new Error("Invalid length");const r=s=>{if(s<t.length){const o=t[s];if(e.hasOwnProperty(o)){this.pack(o);const a=this.pack(e[o]);if(a instanceof Promise)return a.then(()=>r(s+1))}return r(s+1)}};return r(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){const t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){const t=e/4294967296,i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){const t=Math.floor(e/4294967296),i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}constructor(){this._bufferBuilder=new C2,this._textEncoder=new TextEncoder}}let Od=!0,kd=!0;function _o(n,e,t){const i=n.match(e);return i&&i.length>=t&&parseFloat(i[t],10)}function Fr(n,e,t){if(!n.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){xu("Unable to polyfill events");return}const r=n.RTCPeerConnection.prototype,s=r.addEventListener;r.addEventListener=function(a,l){if(a!==e)return s.apply(this,arguments);const c=u=>{const f=t(u);f&&(l.handleEvent?l.handleEvent(f):l(f))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(l,c),s.apply(this,[a,c])};const o=r.removeEventListener;r.removeEventListener=function(a,l){if(a!==e||!this._eventMap||!this._eventMap[e])return o.apply(this,arguments);if(!this._eventMap[e].has(l))return o.apply(this,arguments);const c=this._eventMap[e].get(l);return this._eventMap[e].delete(l),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,c])},Object.defineProperty(r,"on"+e,{get(){return this["_on"+e]},set(a){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),a&&this.addEventListener(e,this["_on"+e]=a)},enumerable:!0,configurable:!0})}function P2(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(Od=n,n?"adapter.js logging disabled":"adapter.js logging enabled")}function I2(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(kd=!n,"adapter.js deprecation warnings "+(n?"disabled":"enabled"))}function xu(){if(typeof window=="object"){if(Od)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function yu(n,e){kd&&console.warn(n+" is deprecated, please use "+e+" instead.")}function L2(n){const e={browser:null,version:null};if(typeof n>"u"||!n.navigator||!n.navigator.userAgent)return e.browser="Not a browser.",e;const{navigator:t}=n;if(t.userAgentData&&t.userAgentData.brands){const i=t.userAgentData.brands.find(r=>r.brand==="Chromium");if(i){const r=parseInt(i.version,10);if(r>=90)return{browser:"chrome",version:r}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(_o(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||n.isSecureContext===!1&&n.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(_o(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(n.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(_o(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=n.RTCRtpTransceiver&&"currentDirection"in n.RTCRtpTransceiver.prototype,e._safariVersion=_o(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function gh(n){return Object.prototype.toString.call(n)==="[object Object]"}function Bd(n){return gh(n)?Object.keys(n).reduce(function(e,t){const i=gh(n[t]),r=i?Bd(n[t]):n[t],s=i&&!Object.keys(r).length;return r===void 0||s?e:Object.assign(e,{[t]:r})},{}):n}function w0(n,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(i=>{i.endsWith("Id")?w0(n,n.get(e[i]),t):i.endsWith("Ids")&&e[i].forEach(r=>{w0(n,n.get(r),t)})}))}function _h(n,e,t){const i=t?"outbound-rtp":"inbound-rtp",r=new Map;if(e===null)return r;const s=[];return n.forEach(o=>{o.type==="track"&&o.trackIdentifier===e.id&&s.push(o)}),s.forEach(o=>{n.forEach(a=>{a.type===i&&a.trackId===o.id&&w0(n,a,r)})}),r}const vh=xu;function zd(n,e){if(e.version>=64)return;const t=n&&n.navigator;if(!t.mediaDevices)return;const i=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;const l={};return Object.keys(a).forEach(c=>{if(c==="require"||c==="advanced"||c==="mediaSource")return;const u=typeof a[c]=="object"?a[c]:{ideal:a[c]};u.exact!==void 0&&typeof u.exact=="number"&&(u.min=u.max=u.exact);const f=function(h,d){return h?h+d.charAt(0).toUpperCase()+d.slice(1):d==="deviceId"?"sourceId":d};if(u.ideal!==void 0){l.optional=l.optional||[];let h={};typeof u.ideal=="number"?(h[f("min",c)]=u.ideal,l.optional.push(h),h={},h[f("max",c)]=u.ideal,l.optional.push(h)):(h[f("",c)]=u.ideal,l.optional.push(h))}u.exact!==void 0&&typeof u.exact!="number"?(l.mandatory=l.mandatory||{},l.mandatory[f("",c)]=u.exact):["min","max"].forEach(h=>{u[h]!==void 0&&(l.mandatory=l.mandatory||{},l.mandatory[f(h,c)]=u[h])})}),a.advanced&&(l.optional=(l.optional||[]).concat(a.advanced)),l},r=function(a,l){if(e.version>=61)return l(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){const c=function(u,f,h){f in u&&!(h in u)&&(u[h]=u[f],delete u[f])};a=JSON.parse(JSON.stringify(a)),c(a.audio,"autoGainControl","googAutoGainControl"),c(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=i(a.audio)}if(a&&typeof a.video=="object"){let c=a.video.facingMode;c=c&&(typeof c=="object"?c:{ideal:c});const u=e.version<66;if(c&&(c.exact==="user"||c.exact==="environment"||c.ideal==="user"||c.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!u)){delete a.video.facingMode;let f;if(c.exact==="environment"||c.ideal==="environment"?f=["back","rear"]:(c.exact==="user"||c.ideal==="user")&&(f=["front"]),f)return t.mediaDevices.enumerateDevices().then(h=>{h=h.filter(_=>_.kind==="videoinput");let d=h.find(_=>f.some(v=>_.label.toLowerCase().includes(v)));return!d&&h.length&&f.includes("back")&&(d=h[h.length-1]),d&&(a.video.deviceId=c.exact?{exact:d.deviceId}:{ideal:d.deviceId}),a.video=i(a.video),vh("chrome: "+JSON.stringify(a)),l(a)})}a.video=i(a.video)}return vh("chrome: "+JSON.stringify(a)),l(a)},s=function(a){return e.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,l,c){r(a,u=>{t.webkitGetUserMedia(u,l,f=>{c&&c(s(f))})})};if(t.getUserMedia=o.bind(t),t.mediaDevices.getUserMedia){const a=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(l){return r(l,c=>a(c).then(u=>{if(c.audio&&!u.getAudioTracks().length||c.video&&!u.getVideoTracks().length)throw u.getTracks().forEach(f=>{f.stop()}),new DOMException("","NotFoundError");return u},u=>Promise.reject(s(u))))}}}function Vd(n){n.MediaStream=n.MediaStream||n.webkitMediaStream}function Hd(n,e){if(!(e.version>102))if(typeof n=="object"&&n.RTCPeerConnection&&!("ontrack"in n.RTCPeerConnection.prototype)){Object.defineProperty(n.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(i){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=i)},enumerable:!0,configurable:!0});const t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=r=>{r.stream.addEventListener("addtrack",s=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(l=>l.track&&l.track.id===s.track.id):o={track:s.track};const a=new Event("track");a.track=s.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[r.stream],this.dispatchEvent(a)}),r.stream.getTracks().forEach(s=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(l=>l.track&&l.track.id===s.id):o={track:s};const a=new Event("track");a.track=s,a.receiver=o,a.transceiver={receiver:o},a.streams=[r.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else Fr(n,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function Gd(n){if(typeof n=="object"&&n.RTCPeerConnection&&!("getSenders"in n.RTCPeerConnection.prototype)&&"createDTMFSender"in n.RTCPeerConnection.prototype){const e=function(r,s){return{track:s,get dtmf(){return this._dtmf===void 0&&(s.kind==="audio"?this._dtmf=r.createDTMFSender(s):this._dtmf=null),this._dtmf},_pc:r}};if(!n.RTCPeerConnection.prototype.getSenders){n.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};const r=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(a,l){let c=r.apply(this,arguments);return c||(c=e(this,a),this._senders.push(c)),c};const s=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(a){s.apply(this,arguments);const l=this._senders.indexOf(a);l!==-1&&this._senders.splice(l,1)}}const t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(s){this._senders=this._senders||[],t.apply(this,[s]),s.getTracks().forEach(o=>{this._senders.push(e(this,o))})};const i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(s){this._senders=this._senders||[],i.apply(this,[s]),s.getTracks().forEach(o=>{const a=this._senders.find(l=>l.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof n=="object"&&n.RTCPeerConnection&&"getSenders"in n.RTCPeerConnection.prototype&&"createDTMFSender"in n.RTCPeerConnection.prototype&&n.RTCRtpSender&&!("dtmf"in n.RTCRtpSender.prototype)){const e=n.RTCPeerConnection.prototype.getSenders;n.RTCPeerConnection.prototype.getSenders=function(){const i=e.apply(this,[]);return i.forEach(r=>r._pc=this),i},Object.defineProperty(n.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function Wd(n,e){if(e.version>=67||!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender&&n.RTCRtpReceiver))return;if(!("getStats"in n.RTCRtpSender.prototype)){const i=n.RTCPeerConnection.prototype.getSenders;i&&(n.RTCPeerConnection.prototype.getSenders=function(){const o=i.apply(this,[]);return o.forEach(a=>a._pc=this),o});const r=n.RTCPeerConnection.prototype.addTrack;r&&(n.RTCPeerConnection.prototype.addTrack=function(){const o=r.apply(this,arguments);return o._pc=this,o}),n.RTCRtpSender.prototype.getStats=function(){const o=this;return this._pc.getStats().then(a=>_h(a,o.track,!0))}}if(!("getStats"in n.RTCRtpReceiver.prototype)){const i=n.RTCPeerConnection.prototype.getReceivers;i&&(n.RTCPeerConnection.prototype.getReceivers=function(){const s=i.apply(this,[]);return s.forEach(o=>o._pc=this),s}),Fr(n,"track",r=>(r.receiver._pc=r.srcElement,r)),n.RTCRtpReceiver.prototype.getStats=function(){const s=this;return this._pc.getStats().then(o=>_h(o,s.track,!1))}}if(!("getStats"in n.RTCRtpSender.prototype&&"getStats"in n.RTCRtpReceiver.prototype))return;const t=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof n.MediaStreamTrack){const r=arguments[0];let s,o,a;return this.getSenders().forEach(l=>{l.track===r&&(s?a=!0:s=l)}),this.getReceivers().forEach(l=>(l.track===r&&(o?a=!0:o=l),l.track===r)),a||s&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):s?s.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function Xd(n){n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};const e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};const l=e.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(l)===-1&&this._shimmedLocalStreams[a.id].push(l):this._shimmedLocalStreams[a.id]=[a,l],l};const t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(c=>{if(this.getSenders().find(f=>f.track===c))throw new DOMException("Track already exists.","InvalidAccessError")});const a=this.getSenders();t.apply(this,arguments);const l=this.getSenders().filter(c=>a.indexOf(c)===-1);this._shimmedLocalStreams[o.id]=[o].concat(l)};const i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],i.apply(this,arguments)};const r=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{const l=this._shimmedLocalStreams[a].indexOf(o);l!==-1&&this._shimmedLocalStreams[a].splice(l,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),r.apply(this,arguments)}}function $d(n,e){if(!n.RTCPeerConnection)return;if(n.RTCPeerConnection.prototype.addTrack&&e.version>=65)return Xd(n);const t=n.RTCPeerConnection.prototype.getLocalStreams;n.RTCPeerConnection.prototype.getLocalStreams=function(){const u=t.apply(this);return this._reverseStreams=this._reverseStreams||{},u.map(f=>this._reverseStreams[f.id])};const i=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(u){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},u.getTracks().forEach(f=>{if(this.getSenders().find(d=>d.track===f))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[u.id]){const f=new n.MediaStream(u.getTracks());this._streams[u.id]=f,this._reverseStreams[f.id]=u,u=f}i.apply(this,[u])};const r=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(u){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},r.apply(this,[this._streams[u.id]||u]),delete this._reverseStreams[this._streams[u.id]?this._streams[u.id].id:u.id],delete this._streams[u.id]},n.RTCPeerConnection.prototype.addTrack=function(u,f){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");const h=[].slice.call(arguments,1);if(h.length!==1||!h[0].getTracks().find(v=>v===u))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(v=>v.track===u))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};const _=this._streams[f.id];if(_)_.addTrack(u),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{const v=new n.MediaStream([u]);this._streams[f.id]=v,this._reverseStreams[v.id]=f,this.addStream(v)}return this.getSenders().find(v=>v.track===u)};function s(c,u){let f=u.sdp;return Object.keys(c._reverseStreams||[]).forEach(h=>{const d=c._reverseStreams[h],_=c._streams[d.id];f=f.replace(new RegExp(_.id,"g"),d.id)}),new RTCSessionDescription({type:u.type,sdp:f})}function o(c,u){let f=u.sdp;return Object.keys(c._reverseStreams||[]).forEach(h=>{const d=c._reverseStreams[h],_=c._streams[d.id];f=f.replace(new RegExp(d.id,"g"),_.id)}),new RTCSessionDescription({type:u.type,sdp:f})}["createOffer","createAnswer"].forEach(function(c){const u=n.RTCPeerConnection.prototype[c],f={[c](){const h=arguments;return arguments.length&&typeof arguments[0]=="function"?u.apply(this,[_=>{const v=s(this,_);h[0].apply(null,[v])},_=>{h[1]&&h[1].apply(null,_)},arguments[2]]):u.apply(this,arguments).then(_=>s(this,_))}};n.RTCPeerConnection.prototype[c]=f[c]});const a=n.RTCPeerConnection.prototype.setLocalDescription;n.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};const l=Object.getOwnPropertyDescriptor(n.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(n.RTCPeerConnection.prototype,"localDescription",{get(){const c=l.get.apply(this);return c.type===""?c:s(this,c)}}),n.RTCPeerConnection.prototype.removeTrack=function(u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!u._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(u._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let h;Object.keys(this._streams).forEach(d=>{this._streams[d].getTracks().find(v=>u.track===v)&&(h=this._streams[d])}),h&&(h.getTracks().length===1?this.removeStream(this._reverseStreams[h.id]):h.removeTrack(u.track),this.dispatchEvent(new Event("negotiationneeded")))}}function A0(n,e){!n.RTCPeerConnection&&n.webkitRTCPeerConnection&&(n.RTCPeerConnection=n.webkitRTCPeerConnection),n.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){const i=n.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=r[t]})}function jd(n,e){e.version>102||Fr(n,"negotiationneeded",t=>{const i=t.target;if(!((e.version<72||i.getConfiguration&&i.getConfiguration().sdpSemantics==="plan-b")&&i.signalingState!=="stable"))return t})}const xh=Object.freeze(Object.defineProperty({__proto__:null,fixNegotiationNeeded:jd,shimAddTrackRemoveTrack:$d,shimAddTrackRemoveTrackWithNative:Xd,shimGetSendersWithDtmf:Gd,shimGetUserMedia:zd,shimMediaStream:Vd,shimOnTrack:Hd,shimPeerConnection:A0,shimSenderReceiverGetStats:Wd},Symbol.toStringTag,{value:"Module"}));function qd(n,e){const t=n&&n.navigator;if(!t.mediaDevices)return;const i=n&&n.MediaStreamTrack;if(t.getUserMedia=function(r,s,o){yu("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(r).then(s,o)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){const r=function(o,a,l){a in o&&!(l in o)&&(o[l]=o[a],delete o[a])},s=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),r(o.audio,"autoGainControl","mozAutoGainControl"),r(o.audio,"noiseSuppression","mozNoiseSuppression")),s(o)},i&&i.prototype.getSettings){const o=i.prototype.getSettings;i.prototype.getSettings=function(){const a=o.apply(this,arguments);return r(a,"mozAutoGainControl","autoGainControl"),r(a,"mozNoiseSuppression","noiseSuppression"),a}}if(i&&i.prototype.applyConstraints){const o=i.prototype.applyConstraints;i.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),r(a,"autoGainControl","mozAutoGainControl"),r(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function D2(n,e){n.navigator.mediaDevices&&(n.navigator.mediaDevices&&"getDisplayMedia"in n.navigator.mediaDevices||(n.navigator.mediaDevices.getDisplayMedia=function(i){if(!(i&&i.video)){const r=new DOMException("getDisplayMedia without video constraints is undefined");return r.name="NotFoundError",r.code=8,Promise.reject(r)}return i.video===!0?i.video={mediaSource:e}:i.video.mediaSource=e,n.navigator.mediaDevices.getUserMedia(i)}))}function Yd(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function R0(n,e){typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||(!n.RTCPeerConnection&&n.mozRTCPeerConnection&&(n.RTCPeerConnection=n.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){const i=n.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=r[t]}))}function Jd(n,e){if(typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||e.version>=151)return;const t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},i=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){const[s,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):i.apply(this,[s||null]).then(l=>{if(e.version<53&&!o)try{l.forEach(c=>{c.type=t[c.type]||c.type})}catch(c){if(c.name!=="TypeError")throw c;l.forEach((u,f)=>{l.set(f,Object.assign({},u,{type:t[u.type]||u.type}))})}return l}).then(o,a)}}function Kd(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpSender.prototype)return;const e=n.RTCPeerConnection.prototype.getSenders;e&&(n.RTCPeerConnection.prototype.getSenders=function(){const r=e.apply(this,[]);return r.forEach(s=>s._pc=this),r});const t=n.RTCPeerConnection.prototype.addTrack;t&&(n.RTCPeerConnection.prototype.addTrack=function(){const r=t.apply(this,arguments);return r._pc=this,r}),n.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function Zd(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpReceiver.prototype)return;const e=n.RTCPeerConnection.prototype.getReceivers;e&&(n.RTCPeerConnection.prototype.getReceivers=function(){const i=e.apply(this,[]);return i.forEach(r=>r._pc=this),i}),Fr(n,"track",t=>(t.receiver._pc=t.srcElement,t)),n.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function Qd(n){!n.RTCPeerConnection||"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){yu("removeStream","removeTrack"),this.getSenders().forEach(i=>{i.track&&t.getTracks().includes(i.track)&&this.removeTrack(i)})})}function ep(n){n.DataChannel&&!n.RTCDataChannel&&(n.RTCDataChannel=n.DataChannel)}function tp(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;const t=n.RTCPeerConnection.prototype.addTransceiver;t&&(n.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let r=arguments[1]&&arguments[1].sendEncodings;r===void 0&&(r=[]),r=[...r];const s=r.length>0;s&&r.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});const o=t.apply(this,arguments);if(s){const{sender:a}=o,l=a.getParameters();(!("encodings"in l)||l.encodings.length===1&&Object.keys(l.encodings[0]).length===0)&&(l.encodings=r,a.sendEncodings=r,this.setParametersPromises.push(a.setParameters(l).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function np(n,e){if(!(typeof n=="object"&&n.RTCRtpSender)||e.version>=110)return;const t=n.RTCRtpSender.prototype.getParameters;t&&(n.RTCRtpSender.prototype.getParameters=function(){const r=t.apply(this,arguments);return"encodings"in r||(r.encodings=[].concat(this.sendEncodings||[{}])),r})}function ip(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;const t=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function rp(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;const t=n.RTCPeerConnection.prototype.createAnswer;n.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}const yh=Object.freeze(Object.defineProperty({__proto__:null,shimAddTransceiver:tp,shimCreateAnswer:rp,shimCreateOffer:ip,shimGetDisplayMedia:D2,shimGetParameters:np,shimGetStats:Jd,shimGetUserMedia:qd,shimOnTrack:Yd,shimPeerConnection:R0,shimRTCDataChannel:ep,shimReceiverGetStats:Zd,shimRemoveStream:Qd,shimSenderGetStats:Kd},Symbol.toStringTag,{value:"Module"}));function sp(n){if(!(typeof n!="object"||!n.RTCPeerConnection)){if("getLocalStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in n.RTCPeerConnection.prototype)){const e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addStream=function(i){this._localStreams||(this._localStreams=[]),this._localStreams.includes(i)||this._localStreams.push(i),i.getAudioTracks().forEach(r=>e.call(this,r,i)),i.getVideoTracks().forEach(r=>e.call(this,r,i))},n.RTCPeerConnection.prototype.addTrack=function(i,...r){return r&&r.forEach(s=>{this._localStreams?this._localStreams.includes(s)||this._localStreams.push(s):this._localStreams=[s]}),e.apply(this,arguments)}}"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);const i=this._localStreams.indexOf(t);if(i===-1)return;this._localStreams.splice(i,1);const r=t.getTracks();this.getSenders().forEach(s=>{r.includes(s.track)&&this.removeTrack(s)})})}}function op(n){if(!(typeof n!="object"||!n.RTCPeerConnection)&&("getRemoteStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in n.RTCPeerConnection.prototype))){Object.defineProperty(n.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=i=>{i.streams.forEach(r=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(r))return;this._remoteStreams.push(r);const s=new Event("addstream");s.stream=r,this.dispatchEvent(s)})})}});const e=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){const i=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(r){r.streams.forEach(s=>{if(i._remoteStreams||(i._remoteStreams=[]),i._remoteStreams.indexOf(s)>=0)return;i._remoteStreams.push(s);const o=new Event("addstream");o.stream=s,i.dispatchEvent(o)})}),e.apply(i,arguments)}}}function ap(n){if(typeof n!="object"||!n.RTCPeerConnection)return;const e=n.RTCPeerConnection.prototype,t=e.createOffer,i=e.createAnswer,r=e.setLocalDescription,s=e.setRemoteDescription,o=e.addIceCandidate;e.createOffer=function(c,u){const f=arguments.length>=2?arguments[2]:arguments[0],h=t.apply(this,[f]);return u?(h.then(c,u),Promise.resolve()):h},e.createAnswer=function(c,u){const f=arguments.length>=2?arguments[2]:arguments[0],h=i.apply(this,[f]);return u?(h.then(c,u),Promise.resolve()):h};let a=function(l,c,u){const f=r.apply(this,[l]);return u?(f.then(c,u),Promise.resolve()):f};e.setLocalDescription=a,a=function(l,c,u){const f=s.apply(this,[l]);return u?(f.then(c,u),Promise.resolve()):f},e.setRemoteDescription=a,a=function(l,c,u){const f=o.apply(this,[l]);return u?(f.then(c,u),Promise.resolve()):f},e.addIceCandidate=a}function cp(n){const e=n&&n.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){const t=e.mediaDevices,i=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=r=>i(lp(r))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=(function(i,r,s){e.mediaDevices.getUserMedia(i).then(r,s)}).bind(e))}function lp(n){return n&&n.video!==void 0?Object.assign({},n,{video:Bd(n.video)}):n}function up(n){if(!n.RTCPeerConnection)return;const e=n.RTCPeerConnection;n.RTCPeerConnection=function(i,r){if(i&&i.iceServers){const s=[];for(let o=0;o<i.iceServers.length;o++){let a=i.iceServers[o];a.urls===void 0&&a.url?(yu("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,s.push(a)):s.push(i.iceServers[o])}i.iceServers=s}return new e(i,r)},n.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(n.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function fp(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function hp(n){const e=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(i){if(i){typeof i.offerToReceiveAudio<"u"&&(i.offerToReceiveAudio=!!i.offerToReceiveAudio);const r=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");i.offerToReceiveAudio===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):i.offerToReceiveAudio===!0&&!r&&this.addTransceiver("audio",{direction:"recvonly"}),typeof i.offerToReceiveVideo<"u"&&(i.offerToReceiveVideo=!!i.offerToReceiveVideo);const s=this.getTransceivers().find(o=>o.receiver.track.kind==="video");i.offerToReceiveVideo===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):i.offerToReceiveVideo===!0&&!s&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function dp(n){typeof n!="object"||n.AudioContext||(n.AudioContext=n.webkitAudioContext)}const Mh=Object.freeze(Object.defineProperty({__proto__:null,shimAudioContext:dp,shimCallbacksAPI:ap,shimConstraints:lp,shimCreateOfferLegacy:hp,shimGetUserMedia:cp,shimLocalStreamsAPI:sp,shimRTCIceServerUrls:up,shimRemoteStreamsAPI:op,shimTrackEventTransceiver:fp},Symbol.toStringTag,{value:"Module"}));function U2(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var Tl={exports:{}},Sh;function N2(){return Sh||(Sh=1,(function(n){const e={};e.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)},e.localCName=e.generateIdentifier(),e.splitLines=function(t){return t.trim().split(`
`).map(i=>i.trim())},e.splitSections=function(t){return t.split(`
m=`).map((r,s)=>(s>0?"m="+r:r).trim()+`\r
`)},e.getDescription=function(t){const i=e.splitSections(t);return i&&i[0]},e.getMediaSections=function(t){const i=e.splitSections(t);return i.shift(),i},e.matchPrefix=function(t,i){return e.splitLines(t).filter(r=>r.indexOf(i)===0)},e.parseCandidate=function(t){let i;t.indexOf("a=candidate:")===0?i=t.substring(12).split(" "):i=t.substring(10).split(" ");const r={foundation:i[0],component:{1:"rtp",2:"rtcp"}[i[1]]||i[1],protocol:i[2].toLowerCase(),priority:parseInt(i[3],10),ip:i[4],address:i[4],port:parseInt(i[5],10),type:i[7]};for(let s=8;s<i.length;s+=2)switch(i[s]){case"raddr":r.relatedAddress=i[s+1];break;case"rport":r.relatedPort=parseInt(i[s+1],10);break;case"tcptype":r.tcpType=i[s+1];break;case"ufrag":r.ufrag=i[s+1],r.usernameFragment=i[s+1];break;default:r[i[s]]===void 0&&(r[i[s]]=i[s+1]);break}return r},e.writeCandidate=function(t){const i=[];i.push(t.foundation);const r=t.component;r==="rtp"?i.push(1):r==="rtcp"?i.push(2):i.push(r),i.push(t.protocol.toUpperCase()),i.push(t.priority),i.push(t.address||t.ip),i.push(t.port);const s=t.type;return i.push("typ"),i.push(s),s!=="host"&&t.relatedAddress&&t.relatedPort!==void 0&&(i.push("raddr"),i.push(t.relatedAddress),i.push("rport"),i.push(t.relatedPort)),t.tcpType&&t.protocol.toLowerCase()==="tcp"&&(i.push("tcptype"),i.push(t.tcpType)),(t.usernameFragment||t.ufrag)&&(i.push("ufrag"),i.push(t.usernameFragment||t.ufrag)),"candidate:"+i.join(" ")},e.parseIceOptions=function(t){return t.substring(14).split(" ")},e.parseRtpMap=function(t){let i=t.substring(9).split(" ");const r={payloadType:parseInt(i.shift(),10)};return i=i[0].split("/"),r.name=i[0],r.clockRate=parseInt(i[1],10),r.channels=i.length===3?parseInt(i[2],10):1,r.numChannels=r.channels,r},e.writeRtpMap=function(t){let i=t.payloadType;t.preferredPayloadType!==void 0&&(i=t.preferredPayloadType);const r=t.channels||t.numChannels||1;return"a=rtpmap:"+i+" "+t.name+"/"+t.clockRate+(r!==1?"/"+r:"")+`\r
`},e.parseExtmap=function(t){const i=t.substring(9).split(" ");return{id:parseInt(i[0],10),direction:i[0].indexOf("/")>0?i[0].split("/")[1]:"sendrecv",uri:i[1],attributes:i.slice(2).join(" ")}},e.writeExtmap=function(t){return"a=extmap:"+(t.id||t.preferredId)+(t.direction&&t.direction!=="sendrecv"?"/"+t.direction:"")+" "+t.uri+(t.attributes?" "+t.attributes:"")+`\r
`},e.parseFmtp=function(t){const i={},r=t.substring(t.indexOf(" ")+1).split(";");for(let s=0;s<r.length;s++){const[o,...a]=r[s].trim().split("=");i[o.trim()]=a.length?a.join("="):void 0}return i},e.writeFmtp=function(t){let i="",r=t.payloadType;if(t.preferredPayloadType!==void 0&&(r=t.preferredPayloadType),t.parameters&&Object.keys(t.parameters).length){const s=[];Object.keys(t.parameters).forEach(o=>{t.parameters[o]!==void 0?s.push(o+"="+t.parameters[o]):s.push(o)}),i+="a=fmtp:"+r+" "+s.join(";")+`\r
`}return i},e.parseRtcpFb=function(t){const i=t.substring(t.indexOf(" ")+1).split(" ");return{type:i.shift(),parameter:i.join(" ")}},e.writeRtcpFb=function(t){let i="",r=t.payloadType;return t.preferredPayloadType!==void 0&&(r=t.preferredPayloadType),t.rtcpFeedback&&t.rtcpFeedback.length&&t.rtcpFeedback.forEach(s=>{i+="a=rtcp-fb:"+r+" "+s.type+(s.parameter&&s.parameter.length?" "+s.parameter:"")+`\r
`}),i},e.parseSsrcMedia=function(t){const i=t.indexOf(" "),r={ssrc:parseInt(t.substring(7,i),10)},s=t.indexOf(":",i);return s>-1?(r.attribute=t.substring(i+1,s),r.value=t.substring(s+1)):r.attribute=t.substring(i+1),r},e.parseSsrcGroup=function(t){const i=t.substring(13).split(" ");return{semantics:i.shift(),ssrcs:i.map(r=>parseInt(r,10))}},e.getMid=function(t){const i=e.matchPrefix(t,"a=mid:")[0];if(i)return i.substring(6)},e.parseFingerprint=function(t){const i=t.substring(14).split(" ");return{algorithm:i[0].toLowerCase(),value:i[1].toUpperCase()}},e.getDtlsParameters=function(t,i){return{role:"auto",fingerprints:e.matchPrefix(t+i,"a=fingerprint:").map(e.parseFingerprint)}},e.writeDtlsParameters=function(t,i){let r="a=setup:"+i+`\r
`;return t.fingerprints.forEach(s=>{r+="a=fingerprint:"+s.algorithm+" "+s.value+`\r
`}),r},e.parseCryptoLine=function(t){const i=t.substring(9).split(" ");return{tag:parseInt(i[0],10),cryptoSuite:i[1],keyParams:i[2],sessionParams:i.slice(3)}},e.writeCryptoLine=function(t){return"a=crypto:"+t.tag+" "+t.cryptoSuite+" "+(typeof t.keyParams=="object"?e.writeCryptoKeyParams(t.keyParams):t.keyParams)+(t.sessionParams?" "+t.sessionParams.join(" "):"")+`\r
`},e.parseCryptoKeyParams=function(t){if(t.indexOf("inline:")!==0)return null;const i=t.substring(7).split("|");return{keyMethod:"inline",keySalt:i[0],lifeTime:i[1],mkiValue:i[2]?i[2].split(":")[0]:void 0,mkiLength:i[2]?i[2].split(":")[1]:void 0}},e.writeCryptoKeyParams=function(t){return t.keyMethod+":"+t.keySalt+(t.lifeTime?"|"+t.lifeTime:"")+(t.mkiValue&&t.mkiLength?"|"+t.mkiValue+":"+t.mkiLength:"")},e.getCryptoParameters=function(t,i){return e.matchPrefix(t+i,"a=crypto:").map(e.parseCryptoLine)},e.getIceParameters=function(t,i){const r=e.matchPrefix(t+i,"a=ice-ufrag:")[0],s=e.matchPrefix(t+i,"a=ice-pwd:")[0];return r&&s?{usernameFragment:r.substring(12),password:s.substring(10)}:null},e.writeIceParameters=function(t){let i="a=ice-ufrag:"+t.usernameFragment+`\r
a=ice-pwd:`+t.password+`\r
`;return t.iceLite&&(i+=`a=ice-lite\r
`),i},e.parseRtpParameters=function(t){const i={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},s=e.splitLines(t)[0].split(" ");i.profile=s[2];for(let a=3;a<s.length;a++){const l=s[a],c=e.matchPrefix(t,"a=rtpmap:"+l+" ")[0];if(c){const u=e.parseRtpMap(c),f=e.matchPrefix(t,"a=fmtp:"+l+" ");switch(u.parameters=f.length?e.parseFmtp(f[0]):{},u.rtcpFeedback=e.matchPrefix(t,"a=rtcp-fb:"+l+" ").map(e.parseRtcpFb),i.codecs.push(u),u.name.toUpperCase()){case"RED":case"ULPFEC":i.fecMechanisms.push(u.name.toUpperCase());break}}}e.matchPrefix(t,"a=extmap:").forEach(a=>{i.headerExtensions.push(e.parseExtmap(a))});const o=e.matchPrefix(t,"a=rtcp-fb:* ").map(e.parseRtcpFb);return i.codecs.forEach(a=>{o.forEach(l=>{a.rtcpFeedback.find(u=>u.type===l.type&&u.parameter===l.parameter)||a.rtcpFeedback.push(l)})}),i},e.writeRtpDescription=function(t,i){let r="";r+="m="+t+" ",r+=i.codecs.length>0?"9":"0",r+=" "+(i.profile||"UDP/TLS/RTP/SAVPF")+" ",r+=i.codecs.map(o=>o.preferredPayloadType!==void 0?o.preferredPayloadType:o.payloadType).join(" ")+`\r
`,r+=`c=IN IP4 0.0.0.0\r
`,r+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,i.codecs.forEach(o=>{r+=e.writeRtpMap(o),r+=e.writeFmtp(o),r+=e.writeRtcpFb(o)});let s=0;return i.codecs.forEach(o=>{o.maxptime>s&&(s=o.maxptime)}),s>0&&(r+="a=maxptime:"+s+`\r
`),i.headerExtensions&&i.headerExtensions.forEach(o=>{r+=e.writeExtmap(o)}),r},e.parseRtpEncodingParameters=function(t){const i=[],r=e.parseRtpParameters(t),s=r.fecMechanisms.indexOf("RED")!==-1,o=r.fecMechanisms.indexOf("ULPFEC")!==-1,a=e.matchPrefix(t,"a=ssrc:").map(h=>e.parseSsrcMedia(h)).filter(h=>h.attribute==="cname"),l=a.length>0&&a[0].ssrc;let c;const u=e.matchPrefix(t,"a=ssrc-group:FID").map(h=>h.substring(17).split(" ").map(_=>parseInt(_,10)));u.length>0&&u[0].length>1&&u[0][0]===l&&(c=u[0][1]),r.codecs.forEach(h=>{if(h.name.toUpperCase()==="RTX"&&h.parameters.apt){let d={ssrc:l,codecPayloadType:parseInt(h.parameters.apt,10)};l&&c&&(d.rtx={ssrc:c}),i.push(d),s&&(d=JSON.parse(JSON.stringify(d)),d.fec={ssrc:l,mechanism:o?"red+ulpfec":"red"},i.push(d))}}),i.length===0&&l&&i.push({ssrc:l});let f=e.matchPrefix(t,"b=");return f.length&&(f[0].indexOf("b=TIAS:")===0?f=parseInt(f[0].substring(7),10):f[0].indexOf("b=AS:")===0?f=parseInt(f[0].substring(5),10)*1e3*.95-2e3*8:f=void 0,i.forEach(h=>{h.maxBitrate=f})),i},e.parseRtcpParameters=function(t){const i={},r=e.matchPrefix(t,"a=ssrc:").map(a=>e.parseSsrcMedia(a)).filter(a=>a.attribute==="cname")[0];r&&(i.cname=r.value,i.ssrc=r.ssrc);const s=e.matchPrefix(t,"a=rtcp-rsize");i.reducedSize=s.length>0,i.compound=s.length===0;const o=e.matchPrefix(t,"a=rtcp-mux");return i.mux=o.length>0,i},e.writeRtcpParameters=function(t){let i="";return t.reducedSize&&(i+=`a=rtcp-rsize\r
`),t.mux&&(i+=`a=rtcp-mux\r
`),t.ssrc!==void 0&&t.cname&&(i+="a=ssrc:"+t.ssrc+" cname:"+t.cname+`\r
`),i},e.parseMsid=function(t){let i;const r=e.matchPrefix(t,"a=msid:");if(r.length===1)return i=r[0].substring(7).split(" "),{stream:i[0],track:i[1]};const s=e.matchPrefix(t,"a=ssrc:").map(o=>e.parseSsrcMedia(o)).filter(o=>o.attribute==="msid");if(s.length>0)return i=s[0].value.split(" "),{stream:i[0],track:i[1]}},e.parseSctpDescription=function(t){const i=e.parseMLine(t),r=e.matchPrefix(t,"a=max-message-size:");let s;r.length>0&&(s=parseInt(r[0].substring(19),10)),isNaN(s)&&(s=65536);const o=e.matchPrefix(t,"a=sctp-port:");if(o.length>0)return{port:parseInt(o[0].substring(12),10),protocol:i.fmt,maxMessageSize:s};const a=e.matchPrefix(t,"a=sctpmap:");if(a.length>0){const l=a[0].substring(10).split(" ");return{port:parseInt(l[0],10),protocol:l[1],maxMessageSize:s}}},e.writeSctpDescription=function(t,i){let r=[];return t.protocol!=="DTLS/SCTP"?r=["m="+t.kind+" 9 "+t.protocol+" "+i.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+i.port+`\r
`]:r=["m="+t.kind+" 9 "+t.protocol+" "+i.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+i.port+" "+i.protocol+` 65535\r
`],i.maxMessageSize!==void 0&&r.push("a=max-message-size:"+i.maxMessageSize+`\r
`),r.join("")},e.generateSessionId=function(){return Math.random().toString().substr(2,22)},e.writeSessionBoilerplate=function(t,i,r){let s;const o=i!==void 0?i:2;return t?s=t:s=e.generateSessionId(),`v=0\r
o=`+(r||"thisisadapterortc")+" "+s+" "+o+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`},e.getDirection=function(t,i){const r=e.splitLines(t);for(let s=0;s<r.length;s++)switch(r[s]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return r[s].substring(2)}return i?e.getDirection(i):"sendrecv"},e.getKind=function(t){return e.splitLines(t)[0].split(" ")[0].substring(2)},e.isRejected=function(t){return t.split(" ",2)[1]==="0"},e.parseMLine=function(t){const r=e.splitLines(t)[0].substring(2).split(" ");return{kind:r[0],port:parseInt(r[1],10),protocol:r[2],fmt:r.slice(3).join(" ")}},e.parseOLine=function(t){const r=e.matchPrefix(t,"o=")[0].substring(2).split(" ");return{username:r[0],sessionId:r[1],sessionVersion:parseInt(r[2],10),netType:r[3],addressType:r[4],address:r[5]}},e.isValidSDP=function(t){if(typeof t!="string"||t.length===0)return!1;const i=e.splitLines(t);for(let r=0;r<i.length;r++)if(i[r].length<2||i[r].charAt(1)!=="=")return!1;return!0},n.exports=e})(Tl)),Tl.exports}var pp=N2();const Es=U2(pp),F2=qp({__proto__:null,default:Es},[pp]);function qa(n){if(!n.RTCIceCandidate||n.RTCIceCandidate&&"foundation"in n.RTCIceCandidate.prototype)return;const e=n.RTCIceCandidate;n.RTCIceCandidate=function(i){if(typeof i=="object"&&i.candidate&&i.candidate.indexOf("a=")===0&&(i=JSON.parse(JSON.stringify(i)),i.candidate=i.candidate.substring(2)),i.candidate&&i.candidate.length){const r=new e(i),s=Es.parseCandidate(i.candidate);for(const o in s)o in r||Object.defineProperty(r,o,{value:s[o]});return r.toJSON=function(){return{candidate:r.candidate,sdpMid:r.sdpMid,sdpMLineIndex:r.sdpMLineIndex,usernameFragment:r.usernameFragment}},r}return new e(i)},n.RTCIceCandidate.prototype=e.prototype,Fr(n,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new n.RTCIceCandidate(t.candidate),writable:"false"}),t))}function P0(n){!n.RTCIceCandidate||n.RTCIceCandidate&&"relayProtocol"in n.RTCIceCandidate.prototype||Fr(n,"icecandidate",e=>{if(e.candidate){const t=Es.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function Ya(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in n.RTCPeerConnection.prototype||Object.defineProperty(n.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});const t=function(a){if(!a||!a.sdp)return!1;const l=Es.splitSections(a.sdp);return l.shift(),l.some(c=>{const u=Es.parseMLine(c);return u&&u.kind==="application"&&u.protocol.indexOf("SCTP")!==-1})},i=function(a){const l=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(l===null||l.length<2)return-1;const c=parseInt(l[1],10);return c!==c?-1:c},r=function(a){let l=65536;return e.browser==="firefox"&&(e.version<57?a===-1?l=16384:l=2147483637:e.version<60?l=e.version===57?65535:65536:l=2147483637),l},s=function(a,l){let c=65536;e.browser==="firefox"&&e.version===57&&(c=65535);const u=Es.matchPrefix(a.sdp,"a=max-message-size:");return u.length>0?c=parseInt(u[0].substring(19),10):e.browser==="firefox"&&l!==-1&&(c=2147483637),c},o=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){const{sdpSemantics:l}=this.getConfiguration();l==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){const l=i(arguments[0]),c=r(l),u=s(arguments[0],l);let f;c===0&&u===0?f=Number.POSITIVE_INFINITY:c===0||u===0?f=Math.max(c,u):f=Math.min(c,u);const h={};Object.defineProperty(h,"maxMessageSize",{get(){return f}}),this._sctp=h}return o.apply(this,arguments)}}function Ja(n,e){if(!(n.RTCPeerConnection&&"createDataChannel"in n.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(r,s){const o=r.send;r.send=function(){const l=arguments[0],c=l.length||l.size||l.byteLength;if(r.readyState==="open"&&s.sctp&&c>s.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+s.sctp.maxMessageSize+" bytes)");return o.apply(r,arguments)}}const i=n.RTCPeerConnection.prototype.createDataChannel;n.RTCPeerConnection.prototype.createDataChannel=function(){const s=i.apply(this,arguments);return t(s,this),s},Fr(n,"datachannel",r=>(t(r.channel,r.target),r))}function I0(n){if(!n.RTCPeerConnection||"connectionState"in n.RTCPeerConnection.prototype)return;const e=n.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{const i=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=r=>{const s=r.target;if(s._lastConnectionState!==s.connectionState){s._lastConnectionState=s.connectionState;const o=new Event("connectionstatechange",r);s.dispatchEvent(o)}return r},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),i.apply(this,arguments)}})}function L0(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;const t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(r){if(r&&r.sdp&&r.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){const s=r.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);n.RTCSessionDescription&&r instanceof n.RTCSessionDescription?arguments[0]=new n.RTCSessionDescription({type:r.type,sdp:s}):r.sdp=s}return t.apply(this,arguments)}}function Ka(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;const t=n.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(n.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function Za(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;const t=n.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(n.RTCPeerConnection.prototype.setLocalDescription=function(){let r=arguments[0]||{};if(typeof r!="object"||r.type&&r.sdp)return t.apply(this,arguments);if(r={type:r.type,sdp:r.sdp},!r.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":r.type="offer";break;default:r.type="answer";break}return r.sdp||r.type!=="offer"&&r.type!=="answer"?t.apply(this,[r]):(r.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>t.apply(this,[o]))})}const O2=Object.freeze(Object.defineProperty({__proto__:null,removeExtmapAllowMixed:L0,shimAddIceCandidateNullOrEmpty:Ka,shimConnectionState:I0,shimMaxMessageSize:Ya,shimParameterlessSetLocalDescription:Za,shimRTCIceCandidate:qa,shimRTCIceCandidateRelayProtocol:P0,shimSendThrowTypeError:Ja},Symbol.toStringTag,{value:"Module"}));function k2({window:n}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){const t=xu,i=L2(n),r={browserDetails:i,commonShim:O2,extractVersion:_o,disableLog:P2,disableWarnings:I2,sdp:F2};switch(i.browser){case"chrome":if(!xh||!A0||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),r;if(i.version===null)return t("Chrome shim can not determine version, not shimming."),r;t("adapter.js shimming chrome."),r.browserShim=xh,Ka(n,i),Za(n),zd(n,i),Vd(n),A0(n,i),Hd(n,i),$d(n,i),Gd(n),Wd(n,i),jd(n,i),qa(n),P0(n),I0(n),Ya(n,i),Ja(n,i),L0(n,i);break;case"firefox":if(!yh||!R0||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),r;t("adapter.js shimming firefox."),r.browserShim=yh,Ka(n,i),Za(n),qd(n,i),R0(n,i),Jd(n,i),Yd(n),Qd(n),Kd(n),Zd(n),ep(n),tp(n,i),np(n,i),ip(n,i),rp(n,i),qa(n),I0(n),Ya(n,i),Ja(n,i);break;case"safari":if(!Mh||!e.shimSafari)return t("Safari shim is not included in this adapter release."),r;t("adapter.js shimming safari."),r.browserShim=Mh,Ka(n,i),Za(n),up(n),hp(n),ap(n),sp(n),op(n),fp(n),cp(n),dp(n),qa(n),P0(n),Ya(n,i),Ja(n,i),L0(n,i);break;default:t("Unsupported browser!");break}return r}const bh=k2({window:typeof window>"u"?void 0:window});function Or(n,e,t,i){Object.defineProperty(n,e,{get:t,set:i,enumerable:!0,configurable:!0})}class mp{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{const t=[],i=e.byteLength,r=Math.ceil(i/this.chunkedMTU);let s=0,o=0;for(;o<i;){const a=Math.min(i,o+this.chunkedMTU),l=e.slice(o,a),c={__peerData:this._dataCount,n:s,data:l,total:r};t.push(c),o=a,s++}return this._dataCount++,t}}}function B2(n){let e=0;for(const r of n)e+=r.byteLength;const t=new Uint8Array(e);let i=0;for(const r of n)t.set(r,i),i+=r.byteLength;return t}const Cl=bh.default||bh,uo=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){const n=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(n)?n==="chrome"?e>=this.minChromeVersion:n==="firefox"?e>=this.minFirefoxVersion:n==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return Cl.browserDetails.browser}getVersion(){return Cl.browserDetails.version||0}isUnifiedPlanSupported(){const n=this.getBrowser(),e=Cl.browserDetails.version||0;if(n==="chrome"&&e<this.minChromeVersion)return!1;if(n==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,i=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),i=!0}catch{}finally{t&&t.close()}return i}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},z2=n=>!n||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(n),gp=()=>Math.random().toString(36).slice(2),Eh={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"};class V2 extends mp{noop(){}blobToArrayBuffer(e,t){const i=new FileReader;return i.onload=function(r){r.target&&t(r.target.result)},i.readAsArrayBuffer(e),i}binaryStringToArrayBuffer(e){const t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=Eh,this.browser=uo.getBrowser(),this.browserVersion=uo.getVersion(),this.pack=Fd,this.unpack=Nd,this.supports=(function(){const t={browser:uo.isBrowserSupported(),webRTC:uo.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let i;try{i=new RTCPeerConnection(Eh),t.audioVideo=!0;let r;try{r=i.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!r.ordered;try{r.binaryType="blob",t.binaryBlob=!uo.isIOS}catch{}}catch{}finally{r&&r.close()}}catch{}finally{i&&i.close()}return t})(),this.validateId=z2,this.randomToken=gp}}const on=new V2,H2="PeerJS: ";class G2{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){const i=[H2,...t];for(const r in i)i[r]instanceof Error&&(i[r]="("+i[r].name+") "+i[r].message);e>=3?console.log(...i):e>=2?console.warn("WARNING",...i):e>=1&&console.error("ERROR",...i)}constructor(){this._logLevel=0}}var Le=new G2,Mu={},W2=Object.prototype.hasOwnProperty,en="~";function Fo(){}Object.create&&(Fo.prototype=Object.create(null),new Fo().__proto__||(en=!1));function X2(n,e,t){this.fn=n,this.context=e,this.once=t||!1}function _p(n,e,t,i,r){if(typeof t!="function")throw new TypeError("The listener must be a function");var s=new X2(t,i||n,r),o=en?en+e:e;return n._events[o]?n._events[o].fn?n._events[o]=[n._events[o],s]:n._events[o].push(s):(n._events[o]=s,n._eventsCount++),n}function Qa(n,e){--n._eventsCount===0?n._events=new Fo:delete n._events[e]}function Wt(){this._events=new Fo,this._eventsCount=0}Wt.prototype.eventNames=function(){var e=[],t,i;if(this._eventsCount===0)return e;for(i in t=this._events)W2.call(t,i)&&e.push(en?i.slice(1):i);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};Wt.prototype.listeners=function(e){var t=en?en+e:e,i=this._events[t];if(!i)return[];if(i.fn)return[i.fn];for(var r=0,s=i.length,o=new Array(s);r<s;r++)o[r]=i[r].fn;return o};Wt.prototype.listenerCount=function(e){var t=en?en+e:e,i=this._events[t];return i?i.fn?1:i.length:0};Wt.prototype.emit=function(e,t,i,r,s,o){var a=en?en+e:e;if(!this._events[a])return!1;var l=this._events[a],c=arguments.length,u,f;if(l.fn){switch(l.once&&this.removeListener(e,l.fn,void 0,!0),c){case 1:return l.fn.call(l.context),!0;case 2:return l.fn.call(l.context,t),!0;case 3:return l.fn.call(l.context,t,i),!0;case 4:return l.fn.call(l.context,t,i,r),!0;case 5:return l.fn.call(l.context,t,i,r,s),!0;case 6:return l.fn.call(l.context,t,i,r,s,o),!0}for(f=1,u=new Array(c-1);f<c;f++)u[f-1]=arguments[f];l.fn.apply(l.context,u)}else{var h=l.length,d;for(f=0;f<h;f++)switch(l[f].once&&this.removeListener(e,l[f].fn,void 0,!0),c){case 1:l[f].fn.call(l[f].context);break;case 2:l[f].fn.call(l[f].context,t);break;case 3:l[f].fn.call(l[f].context,t,i);break;case 4:l[f].fn.call(l[f].context,t,i,r);break;default:if(!u)for(d=1,u=new Array(c-1);d<c;d++)u[d-1]=arguments[d];l[f].fn.apply(l[f].context,u)}}return!0};Wt.prototype.on=function(e,t,i){return _p(this,e,t,i,!1)};Wt.prototype.once=function(e,t,i){return _p(this,e,t,i,!0)};Wt.prototype.removeListener=function(e,t,i,r){var s=en?en+e:e;if(!this._events[s])return this;if(!t)return Qa(this,s),this;var o=this._events[s];if(o.fn)o.fn===t&&(!r||o.once)&&(!i||o.context===i)&&Qa(this,s);else{for(var a=0,l=[],c=o.length;a<c;a++)(o[a].fn!==t||r&&!o[a].once||i&&o[a].context!==i)&&l.push(o[a]);l.length?this._events[s]=l.length===1?l[0]:l:Qa(this,s)}return this};Wt.prototype.removeAllListeners=function(e){var t;return e?(t=en?en+e:e,this._events[t]&&Qa(this,t)):(this._events=new Fo,this._eventsCount=0),this};Wt.prototype.off=Wt.prototype.removeListener;Wt.prototype.addListener=Wt.prototype.on;Wt.prefixed=en;Wt.EventEmitter=Wt;Mu=Wt;var kr={};Or(kr,"ConnectionType",()=>Yi);Or(kr,"PeerErrorType",()=>At);Or(kr,"BaseConnectionErrorType",()=>D0);Or(kr,"DataConnectionErrorType",()=>Su);Or(kr,"SerializationType",()=>bc);Or(kr,"SocketEventType",()=>Xi);Or(kr,"ServerMessageType",()=>Vt);var Yi=(function(n){return n.Data="data",n.Media="media",n})({}),At=(function(n){return n.BrowserIncompatible="browser-incompatible",n.Disconnected="disconnected",n.InvalidID="invalid-id",n.InvalidKey="invalid-key",n.Network="network",n.PeerUnavailable="peer-unavailable",n.SslUnavailable="ssl-unavailable",n.ServerError="server-error",n.SocketError="socket-error",n.SocketClosed="socket-closed",n.UnavailableID="unavailable-id",n.WebRTC="webrtc",n})({}),D0=(function(n){return n.NegotiationFailed="negotiation-failed",n.ConnectionClosed="connection-closed",n})({}),Su=(function(n){return n.NotOpenYet="not-open-yet",n.MessageToBig="message-too-big",n})({}),bc=(function(n){return n.Binary="binary",n.BinaryUTF8="binary-utf8",n.JSON="json",n.None="raw",n})({}),Xi=(function(n){return n.Message="message",n.Disconnected="disconnected",n.Error="error",n.Close="close",n})({}),Vt=(function(n){return n.Heartbeat="HEARTBEAT",n.Candidate="CANDIDATE",n.Offer="OFFER",n.Answer="ANSWER",n.Open="OPEN",n.Error="ERROR",n.IdTaken="ID-TAKEN",n.InvalidKey="INVALID-KEY",n.Leave="LEAVE",n.Expire="EXPIRE",n})({});const vp="1.5.5";class $2 extends Mu.EventEmitter{constructor(e,t,i,r,s,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];const a=e?"wss://":"ws://";this._baseUrl=a+t+":"+i+r+"peerjs?key="+s}start(e,t){this._id=e;const i=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(i+"&version="+vp),this._disconnected=!1,this._socket.onmessage=r=>{let s;try{s=JSON.parse(r.data),Le.log("Server message received:",s)}catch{Le.log("Invalid server message",r.data);return}this.emit(Xi.Message,s)},this._socket.onclose=r=>{this._disconnected||(Le.log("Socket closed.",r),this._cleanup(),this._disconnected=!0,this.emit(Xi.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Le.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Le.log("Cannot send heartbeat, because socket closed");return}const e=JSON.stringify({type:Vt.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){const e=[...this._messagesQueue];this._messagesQueue=[];for(const t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(Xi.Error,"Invalid message");return}if(!this._wsOpen())return;const t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}}class xp{constructor(e){this.connection=e}startConnection(e){const t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===Yi.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){const i=this.connection,r={ordered:!!e.reliable},s=t.createDataChannel(i.label,r);i._initializeDataChannel(s),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){Le.log("Creating RTCPeerConnection.");const e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){const t=this.connection.peer,i=this.connection.connectionId,r=this.connection.type,s=this.connection.provider;Le.log("Listening for ICE candidates."),e.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(Le.log(`Received ICE candidates for ${t}:`,o.candidate),s.socket.send({type:Vt.Candidate,payload:{candidate:o.candidate,type:r,connectionId:i},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":Le.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(D0.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":Le.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(D0.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":Le.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},Le.log("Listening for data channel"),e.ondatachannel=o=>{Le.log("Received data channel");const a=o.channel;s.getConnection(t,i)._initializeDataChannel(a)},Le.log("Listening for remote stream"),e.ontrack=o=>{Le.log("Received remote stream");const a=o.streams[0],l=s.getConnection(t,i);if(l.type===Yi.Media){const c=l;this._addStreamToMediaConnection(a,c)}}}cleanup(){Le.log("Cleaning up PeerConnection to "+this.connection.peer);const e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};const t=e.signalingState!=="closed";let i=!1;const r=this.connection.dataChannel;r&&(i=!!r.readyState&&r.readyState!=="closed"),(t||i)&&e.close()}async _makeOffer(){const e=this.connection.peerConnection,t=this.connection.provider;try{const i=await e.createOffer(this.connection.options.constraints);Le.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),Le.log("Set localDescription:",i,`for:${this.connection.peer}`);let r={sdp:i,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===Yi.Data){const s=this.connection;r={...r,label:s.label,reliable:s.reliable,serialization:s.serialization}}t.socket.send({type:Vt.Offer,payload:r,dst:this.connection.peer})}catch(r){r!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(At.WebRTC,r),Le.log("Failed to setLocalDescription, ",r))}}catch(i){t.emitError(At.WebRTC,i),Le.log("Failed to createOffer, ",i)}}async _makeAnswer(){const e=this.connection.peerConnection,t=this.connection.provider;try{const i=await e.createAnswer();Le.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),Le.log("Set localDescription:",i,`for:${this.connection.peer}`),t.socket.send({type:Vt.Answer,payload:{sdp:i,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(r){t.emitError(At.WebRTC,r),Le.log("Failed to setLocalDescription, ",r)}}catch(i){t.emitError(At.WebRTC,i),Le.log("Failed to create answer, ",i)}}async handleSDP(e,t){t=new RTCSessionDescription(t);const i=this.connection.peerConnection,r=this.connection.provider;Le.log("Setting remote description",t);const s=this;try{await i.setRemoteDescription(t),Le.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await s._makeAnswer()}catch(o){r.emitError(At.WebRTC,o),Le.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(e){Le.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),Le.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(At.WebRTC,t),Le.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(Le.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return Le.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(i=>{t.addTrack(i,e)})}_addStreamToMediaConnection(e,t){Le.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}}class yp extends Mu.EventEmitter{emitError(e,t){Le.error("Error:",t),this.emit("error",new j2(`${e}`,t))}}class j2 extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}}class Mp extends yp{get open(){return this._open}constructor(e,t,i){super(),this.peer=e,this.provider=t,this.options=i,this._open=!1,this.metadata=i.metadata}}class hc extends Mp{static#e=this.ID_PREFIX="mc_";get type(){return Yi.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,i){super(e,t,i),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||hc.ID_PREFIX+on.randomToken(),this._negotiator=new xp(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Le.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Le.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){Le.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){const t=e.type,i=e.payload;switch(e.type){case Vt.Answer:this._negotiator.handleSDP(t,i.sdp),this._open=!0;break;case Vt.Candidate:this._negotiator.handleCandidate(i.candidate);break;default:Le.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){Le.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});const i=this.provider._getMessages(this.connectionId);for(const r of i)this.handleMessage(r);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}}class q2{constructor(e){this._options=e}_buildRequest(e){const t=this._options.secure?"https":"http",{host:i,port:r,path:s,key:o}=this._options,a=new URL(`${t}://${i}:${r}${s}${o}/${e}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",vp),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{const e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){Le.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==on.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{const e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===on.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw Le.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}}class dc extends Mp{static#e=this.ID_PREFIX="dc_";static#t=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return Yi.Data}constructor(e,t,i){super(e,t,i),this.connectionId=this.options.connectionId||dc.ID_PREFIX+gp(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new xp(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Le.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{Le.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{Le.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(Su.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){const t=e.payload;switch(e.type){case Vt.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case Vt.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:Le.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}}class bu extends dc{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>dc.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return Le.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;const e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}}class wl extends bu{close(e){super.close(e),this._chunkedData={}}constructor(e,t,i){super(e,t,i),this.chunker=new mp,this.serialization=bc.Binary,this._chunkedData={}}_handleDataMessage({data:e}){const t=Nd(e),i=t.__peerData;if(i){if(i.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){const t=e.__peerData,i=this._chunkedData[t]||{data:[],count:0,total:e.total};if(i.data[e.n]=new Uint8Array(e.data),i.count++,this._chunkedData[t]=i,i.total===i.count){delete this._chunkedData[t];const r=B2(i.data);this._handleDataMessage({data:r})}}_send(e,t){const i=Fd(e);if(i instanceof Promise)return this._send_blob(i);if(!t&&i.byteLength>this.chunker.chunkedMTU){this._sendChunks(i);return}this._bufferedSend(i)}async _send_blob(e){const t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){const t=this.chunker.chunk(e);Le.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(const i of t)this.send(i,!0)}}class Y2 extends bu{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=bc.None}}class J2 extends bu{_handleDataMessage({data:e}){const t=this.parse(this.decoder.decode(e)),i=t.__peerData;if(i&&i.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){const i=this.encoder.encode(this.stringify(e));if(i.byteLength>=on.chunkedMTU){this.emitError(Su.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(i)}constructor(...e){super(...e),this.serialization=bc.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}}class Eu extends yp{static#e=this.DEFAULT_KEY="peerjs";get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){const e=Object.create(null);for(const[t,i]of this._connections)e[t]=i;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:Y2,json:J2,binary:wl,"binary-utf8":wl,default:wl},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let i;if(e&&e.constructor==Object?t=e:e&&(i=e.toString()),t={debug:0,host:on.CLOUD_HOST,port:on.CLOUD_PORT,path:"/",key:Eu.DEFAULT_KEY,token:on.randomToken(),config:on.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==on.CLOUD_HOST?this._options.secure=on.isSecure():this._options.host==on.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Le.setLogFunction(this._options.logFunction),Le.logLevel=this._options.debug||0,this._api=new q2(t),this._socket=this._createServerConnection(),!on.supports.audioVideo&&!on.supports.data){this._delayedAbort(At.BrowserIncompatible,"The current browser does not support WebRTC");return}if(i&&!on.validateId(i)){this._delayedAbort(At.InvalidID,`ID "${i}" is invalid`);return}i?this._initialize(i):this._api.retrieveId().then(r=>this._initialize(r)).catch(r=>this._abort(At.ServerError,r))}_createServerConnection(){const e=new $2(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(Xi.Message,t=>{this._handleMessage(t)}),e.on(Xi.Error,t=>{this._abort(At.SocketError,t)}),e.on(Xi.Disconnected,()=>{this.disconnected||(this.emitError(At.Network,"Lost connection to server."),this.disconnect())}),e.on(Xi.Close,()=>{this.disconnected||this._abort(At.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){const t=e.type,i=e.payload,r=e.src;switch(t){case Vt.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case Vt.Error:this._abort(At.ServerError,i.msg);break;case Vt.IdTaken:this._abort(At.UnavailableID,`ID "${this.id}" is taken`);break;case Vt.InvalidKey:this._abort(At.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case Vt.Leave:Le.log(`Received leave message from ${r}`),this._cleanupPeer(r),this._connections.delete(r);break;case Vt.Expire:this.emitError(At.PeerUnavailable,`Could not connect to peer ${r}`);break;case Vt.Offer:{const s=i.connectionId;let o=this.getConnection(r,s);if(o&&(o.close(),Le.warn(`Offer received for existing Connection ID:${s}`)),i.type===Yi.Media){const l=new hc(r,this,{connectionId:s,_payload:i,metadata:i.metadata});o=l,this._addConnection(r,o),this.emit("call",l)}else if(i.type===Yi.Data){const l=new this._serializers[i.serialization](r,this,{connectionId:s,_payload:i,metadata:i.metadata,label:i.label,serialization:i.serialization,reliable:i.reliable});o=l,this._addConnection(r,o),this.emit("connection",l)}else{Le.warn(`Received malformed connection type:${i.type}`);return}const a=this._getMessages(s);for(const l of a)o.handleMessage(l);break}default:{if(!i){Le.warn(`You received a malformed message from ${r} of type ${t}`);return}const s=i.connectionId,o=this.getConnection(r,s);o&&o.peerConnection?o.handleMessage(e):s?this._storeMessage(s,e):Le.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){const t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){Le.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(At.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}const i=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,i),i}call(e,t,i={}){if(this.disconnected){Le.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(At.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){Le.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}const r=new hc(e,this,{...i,_stream:t});return this._addConnection(e,r),r}_addConnection(e,t){Le.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){const t=this._connections.get(e.peer);if(t){const i=t.indexOf(e);i!==-1&&t.splice(i,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){const i=this._connections.get(e);if(!i)return null;for(const r of i)if(r.connectionId===t)return r;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){Le.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Le.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(const e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){const t=this._connections.get(e);if(t)for(const i of t)i.close()}disconnect(){if(this.disconnected)return;const e=this.id;Le.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)Le.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Le.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(At.ServerError,t))}}const K2="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",Al="daybreak-ffa5-",Sp=n=>/^[A-HJ-NP-Z2-9]{10}$/.test(n),Z2=()=>Array.from(crypto.getRandomValues(new Uint8Array(10)),n=>K2[n&31]).join("");function Q2(n){const e=new URL(window.location.href);return e.search="?v=5",e.hash="room="+n,e.href}function bp(n){const e=n.trim().toUpperCase().split("#ROOM=").at(-1).replace(/[\s-]/g,"");return Sp(e)?e:""}function eS(n,e,t,i,r){if(!Sp(n))throw new Error("Invalid code");let s=!1,o=!1;const a=new Map,l=new Eu(e?Al+n:Al+crypto.randomUUID(),{secure:!0,debug:0}),c={code:n,isHost:e,slot:e?0:-1,keys:()=>[...a.keys()],send(d,_){for(const[v,g]of a)if(!(_!==void 0&&v!==_)&&!(!g.open||d.k==="state"&&g.dataChannel?.bufferedAmount>16e3))try{g.send(d)}catch{g.close()}},close(){s||(s=!0,clearTimeout(f),a.clear(),l.destroy())}},u=d=>{s||(c.close(),r(d))},f=setTimeout(()=>u("The room did not connect. Check the code and network, then try again."),2e4);function h(d){if(s||!e&&a.size){d.close();return}let _=-1;const v=setTimeout(()=>{d.open||d.close()},18e3);d.on("open",()=>{if(clearTimeout(v),s){d.close();return}if(e){if(_=[1,2,3].find(S=>!a.has(S)),_===void 0){d.send({k:"full"}),setTimeout(()=>d.close(),500);return}}else _=0;a.set(_,d),e&&(d.send({k:"welcome",slot:_}),i("joined",_))});const g=()=>{clearTimeout(v),!(s||a.get(_)!==d)&&(a.delete(_),e?i("left",_):u("The host left or the connection was interrupted."))};d.on("close",g),d.on("error",g);let p=0,w=0;d.on("data",S=>{if(s||a.get(_)!==d||!S||typeof S.k!="string")return;const T=performance.now();if(T-w>1e3&&(w=T,p=0),++p>140){d.close();return}if(!e&&S.k==="full")return u("This room already has four players.");if(!e&&S.k==="welcome"&&[1,2,3].includes(S.slot)&&c.slot===-1){c.slot=S.slot,o=!0,clearTimeout(f),i("open");return}o&&t(S,_)})}return l.on("connection",d=>{e?h(d):d.close()}),l.on("open",()=>{s||o||(e?(o=!0,clearTimeout(f),i("open")):h(l.connect(Al+n,{reliable:!0,serialization:"json"})))}),l.on("disconnected",()=>{s||setTimeout(()=>{if(!s&&l.disconnected&&!l.destroyed)try{l.reconnect()}catch{}},1500)}),l.on("error",d=>{s||o&&["network","disconnected","socket-error","socket-closed","peer-unavailable","webrtc"].includes(d.type)||u(d.type==="peer-unavailable"?"Room not found. Ask the host to check the code.":d.type==="unavailable-id"?"This code is taken. Create a new room.":"Could not connect to the multiplayer service. Try another network or try again later.")}),c}let at,xs,si,U0,Er=!1,Oa=1;const N0=new Map,ec=new Set,tS=22,vo=new Map;let Ts=null,F0=0,ds=0;const O0=new Map;function Ep(n){if(!vo.has(n)){const e=at,t=fetch("./andrew-"+n+".mp3").then(i=>{if(!i.ok)throw Error("Audio unavailable");return i.arrayBuffer()}).then(i=>e.decodeAudioData(i)).catch(()=>(vo.delete(n),null));vo.set(n,t)}return vo.get(n)}function Xo(){F0++,Ts&&(Ts.stop(),Ts=null),ds=0}async function tc(n,e=1){if(Er||!at||!["pick","up","down","retry","card"].includes(n))return;const t=n==="pick"?5:n==="card"?e===1?4:2:n==="retry"?3:1;if(ds>t||t===1&&(ds===1||at.currentTime-(O0.get(n)??-1/0)<3))return;t===1&&O0.set(n,at.currentTime),Xo(),ds=t;const i=F0,r=await Ep(n);if(i!==F0)return;if(!r||Er||at.state==="closed"){ds=0;return}const s=at.createBufferSource(),o=at.createGain();s.buffer=r,o.gain.value=e*1.14,s.connect(o).connect(si),s.onended=()=>{s.disconnect(),o.disconnect(),Ts===s&&(Ts=null,ds=0)},Ts=s,s.start()}const Th={fire:.035,rival:.075,slide:.28,land:.12,hit:.042,kill:.06,hurt:.15,incoming:.13,wave:.5,win:1,lost:1,reload:.3,ready:.18,pickup:.12,swipe:.12,jump:.18,step:.11,select:.045};function nS(){const n=globalThis.AudioContext||globalThis.webkitAudioContext;if(n){if(!at||at.state==="closed"){try{at=new n({latencyHint:"interactive"})}catch{return}if(N0.clear(),ec.clear(),vo.clear(),O0.clear(),xs=at.createGain(),xs.gain.value=Er?0:.72,si=at.createDynamicsCompressor(),si.threshold.value=-11,si.knee.value=9,si.ratio.value=6,si.attack.value=.002,si.release.value=.1,si.connect(xs),xs.connect(at.destination),document.getElementById("portraits"))for(const t of["pick","card","up","down","retry"])Ep(t);U0=at.createBuffer(1,at.sampleRate,at.sampleRate);const e=U0.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=2*Math.random()-1}at.state!=="running"&&at.resume().catch(()=>{})}}function iS(n){Er=!!n,Er&&Xo(),!(!xs||at.state==="closed")&&xs.gain.setTargetAtTime(Er?0:.72,at.currentTime,.007)}function rS(n,e,t,i,r,s,o,a=.003,l=0){if(ec.size>=tS)return;const c=n+e;let u,f;t==="noise"?(u=at.createBufferSource(),u.buffer=U0,f=at.createBiquadFilter(),f.type="bandpass",f.Q.value=.85,u.connect(f)):(u=f=at.createOscillator(),u.type=t);const h=f.frequency;h.setValueAtTime(i,c),h.exponentialRampToValueAtTime(r,c+o*.69);const d=at.createGain();d.gain.setValueAtTime(0,c),d.gain.linearRampToValueAtTime(s,c+a),d.gain.exponentialRampToValueAtTime(1e-4,c+o-.004),d.gain.linearRampToValueAtTime(0,c+o),f.connect(d);const _=l&&at.createStereoPanner?at.createStereoPanner():null;_?(_.pan.value=l,d.connect(_),_.connect(si)):d.connect(si),ec.add(u),u.onended=()=>{ec.delete(u),u.disconnect(),f!==u&&f.disconnect(),d.disconnect(),_&&_.disconnect()},t==="noise"?u.start(c,Math.random()*.38):u.start(c),u.stop(c+o+.002)}function $o(n,e,t=!1,i=0,r=1){if(Er||!at||at.state!=="running"||!Object.hasOwn(Th,n))return;const s=at.currentTime;if(s-(N0.get(n)??-1)<Th[n])return;N0.set(n,s);const o=(...c)=>rS(s,...c),a=(c,u=0,f=.115,h=.24,d=0)=>o(u,"sine",c*1.008,c,f,h,.006,d),l=.964+Math.random()*.072;switch(n){case"slide":o(0,"noise",2080,190,.31,.49,.027),o(.02,"noise",560,73,.26,.55,.063);break;case"land":o(0,"sine",118,49,.24,.14),o(.006,"noise",530,124,.25,.18);break;case"rival":case"fire":{const c=n==="rival",u=c?.32*r:1,f=(e?.tone||216)*l,h=e?.weight||.5;if(t||e?.melee){o(0,"noise",e?.kind==="blade"?4600:1050,266,.36*u,.2,.016,i),o(.047,"sine",167,52,.33*u,.118,.005,i);break}o(0,"sine",f,35+18*h,(.36+.18*h)*u,.1+.13*h,.001,i),o(0,"noise",f*(c?7:21),346,.43*u,.074+.056*h,.001,i),c||(o(.008,"noise",f*4,93,.33,.15+.26*h,.005),o(.02,"triangle",f*2.23,f*.55,.095,.086,.001),e?.kind==="flux"&&o(.013,"sine",121,29,.42,.42),(e?.mode==="Pump"||e?.mode==="Bolt")&&(o(.24,"noise",531,2382,.2,.126,.012,-.2),o(.37,"noise",4057,622,.2,.107,.002,.2)));break}case"hit":o(0,"noise",6750,1830,.15,.049,.001),o(0,"triangle",1830*l,890,.133,.067,.001);break;case"kill":o(0,"noise",4310*l,402,.31,.208,.002),o(.005,"sine",181,39,.35,.288),a(790,.013,.13,.161,-.22),a(1184,.065,.13,.22,.22);break;case"hurt":o(0,"noise",1160,128,.32,.278,.004),o(.003,"triangle",207,51,.337,.297),o(.041,"sine",89,57,.29,.35,.039);break;case"incoming":o(0,"triangle",760,217,.096,.253,.013,.12),o(.014,"noise",4070,431,.124,.236,.041,-.12);break;case"wave":o(0,"sine",69,132,.185,.53,.021),a(330,0,.135,.335,-.18),a(494,.106,.126,.324,.2),a(659,.205,.115,.429);break;case"win":[392,494,587,784,1175].forEach((c,u)=>a(c,.092*u,.15,.52,u%2?.2:-.2)),a(196,.274,.179,.702);break;case"lost":o(0,"triangle",220,147,.168,.53,.024),o(.207,"sine",164,73,.21,.81,.036),o(.446,"triangle",110,73,.121,.53,.01);break;case"reload":o(0,"noise",3650,788,.22,.143,.002,-.19),o(.047,"triangle",292,162,.099,.097),o(.124,"sine",184,584,.092,.446,.111),o(.251,"noise",980,3198,.14,.212,.041,.19);break;case"ready":o(0,"noise",1804,520,.174,.084,.001),a(784,.009,.09,.097),a(1047,.055,.083,.144);break;case"pickup":a(587,.004,.14,.164,-.17),a(880,.052,.13,.215,.17),a(1175,.111,.101,.301);break;case"swipe":o(.09,"noise",550,7500,.11,.16,.04),a(986,.16,.047,.14),a(1479,.225,.055,.17);break;case"jump":o(0,"noise",356,1967,.16,.223,.041),o(0,"sine",100,173,.094,.162,.021);break;case"step":Oa*=-1,o(0,"noise",331*l,121,.21,.136,.003,Oa*.16),o(.012,"noise",1728*l,708,.086,.083,.012,Oa*.17),o(.008,"sine",108*l,62,.091,.108,.005,Oa*.16);break;case"select":o(0,"sine",642,986,.085,.071,.002);break}}const ee=n=>document.getElementById(n),Tp=n=>String(n).padStart(2,"0"),Ds=n=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+{melee:"M4 13V8a2 2 0 0 1 4 0V5a2 2 0 0 1 4 0v1a2 2 0 0 1 4 0v2a2 2 0 0 1 4 0v6l-3 5v2H8v-2l-5-5v-2a2 2 0 0 1 3-2l3 3h5m-6-5v3m4-5v5m4-3v3",tune:"M2 5h4m4 0h12M2 12h12m4 0h4M2 19h6m4 0h10M6 5a2 2 0 1 1 4 0 2 2 0 1 1-4 0m8 7a2 2 0 1 1 4 0 2 2 0 1 1-4 0m-6 7a2 2 0 1 1 4 0 2 2 0 1 1-4 0",sound:"M3 9h4l5-4v14l-5-4H3ZM16 8q4 4 0 8m3-11q7 7 0 14",mute:"M3 9h4l5-4v14l-5-4H3ZM16 9l6 6m0-6-6 6",full:"M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6",bars:"M3 5h18M3 12h18M3 19h18",next:"M9 5l7 7-7 7",prev:"M15 5l-7 7 7 7",pin:"M12 22C7 15 4 13 4 9a8 8 0 0 1 16 0c0 4-3 6-8 13ZM9 9a3 3 0 1 1 6 0 3 3 0 1 1-6 0",down:"M5 9l7 7 7-7",arrow:"M2 12h19m-8-8 8 8-8 8",close:"M5 5l14 14M19 5 5 19",plus:"M4 12h16M12 4v16",pause:"M8 4h2v16H8zM15 4h2v16h-2z",jump:"M5 10l7-7 7 7M5 19l7-7 7 7",slide:"M3 19h18M5 14h6l5-6 4 1M9 10h4m4-6a1.4 1.4 0 1 0 .1 0",reload:"M4 8a9 9 0 1 1 0 8M4 3v6h6",target:"M4 12a8 8 0 1 1 16 0 8 8 0 1 1-16 0M1 12h6m10 0h6M12 1v6m0 10v6",zoom:"M3 10a7 7 0 1 1 14 0 7 7 0 1 1-14 0m12 5 6 6M7 10h6m-3-3v6",0:"M7 7l8-4 8 4v10l-8 4-8-4V7m0 0 8 4 8-4m-8 4v10M1 10h3m-4 4h4",1:"M3 5h18q1 0 1 1v12q0 1-1 1H3q-1 0-1-1V6q0-1 1-1M2 10h20M6 15h4m4 0h3",2:"M4 12l8-8 8 8M4 21l8-8 8 8",3:"M6 21C13 15 0 12 6 5M12 18C18 11 6 11 12 3M18 21C25 15 12 12 18 5"}[n]+'"/></svg>';document.querySelectorAll("[data-icon]").forEach(n=>n.innerHTML=Ds(n.dataset.icon));let jo=null,Ch;function Pr(n){clearTimeout(Ch),ee("toast").textContent=n,Ch=setTimeout(()=>ee("toast").textContent="",2900)}function Gt(){jo=null,ee("overlay").hidden=!0,ee("lobby").inert=!1}function Kn(n,e,t,i){const r=ee("choices");ee("title").textContent=n,ee("details").innerHTML=e,r.replaceChildren(),jo=i,ee("close").hidden=!i,ee("overlay").hidden=!1,ee("lobby").inert=!0,t.forEach(([s,o],a)=>{const l=document.createElement("button");l.textContent=s,l.className=a?"edge":"primary",l.onclick=o,r.append(l)}),ee("panel").scrollTop=0}ee("close").onclick=()=>jo?.();ee("overlay").onclick=n=>{n.target===ee("overlay")&&jo?.()};document.addEventListener("keydown",n=>{n.key==="Escape"&&!ee("overlay").hidden&&(n.preventDefault(),n.stopImmediatePropagation(),jo?.())},!0);function Cp(n=Gt){Kn("Weapon ladder","<p>One elimination per weapon. Finish with fists to win. Quick melee "+(matchMedia("(pointer:coarse)").matches?"(fist button)":"(V)")+' drops your rival one stage and keeps you on yours.</p><div class="tiers">'+tt.map((e,t)=>'<div class="line"><span>'+Tp(t+1)+'</span><b style="color:'+e.color+'">'+e.name+"</b><small>"+e.family+"<em>"+e.action+"</em></small></div>").join("")+"</div>",[["Back",n]],n)}function Ec(n,e){return'<div class="line"><b>Runner</b><span>Points</span><span>Outs</span></div>'+Td(n.players).map(t=>'<div class="line '+(e===t.id?"me":"")+'"><span style="color:'+Mt[t.hero].color+'">'+Mt[t.hero].name+"</span><b>"+ci[t.id]+(e===t.id?" · You":t.bot?" · Bot":"")+"</b><strong>"+t.score+"</strong><strong>"+t.deaths+"</strong></div>").join("")}function sS(){const n=ee("radar").getContext("2d"),e=new Image;e.src="./map.png?v=2";let t=[],i=0,r=0,s=null,o="",a=0,l=0,c=0,u=0,f={},h=-1;function d(g,p){ee("hud").hidden=!1,ee("lobby").hidden=!0,document.body.dataset.view="play",document.body.style.setProperty("--accent",Mt[p.hero].color),ee("glyph").innerHTML=Ds(p.hero),ee("skillName").textContent=Mt[p.hero].power,ee("road").textContent=g.name,ee("message").textContent="",ee("state").textContent="",t=[],s=null,ee("damageNumber").textContent="",f={},h=-1,ee("caption").textContent="",i=r=a=l=c=u=0}function _(g,p,w){n.clearRect(0,0,300,300),n.save(),n.translate(150,150),n.scale(2.4,2.4),n.beginPath(),n.arc(0,0,55,0,7),n.clip(),e.naturalWidth&&n.drawImage(e,-w.center.x-252,-w.center.z-369,504,738),n.strokeStyle="#ffa470",n.lineWidth=1,n.stroke(),n.translate(-w.center.x,-w.center.z);for(const S of g.players)S.id===p.id||!S.hp||g.clock-S.lastFire>1.25&&Math.hypot(S.x-p.x,S.z-p.z)>12||(n.beginPath(),n.arc(S.x,S.z,2.55,0,7),n.fillStyle="#ff542b",n.fill());n.translate(p.x,p.z),n.rotate(-p.yaw),n.beginPath(),n.moveTo(0,-5),n.lineTo(3.8,3.8),n.lineTo(0,2),n.lineTo(-3.8,3.8),n.closePath(),n.fillStyle="white",n.fill(),n.restore()}function v(g,p,w,S,T,E){const A=tt[p.stage],L=Mt[p.hero];u+=S,i-=S,r-=S,a-=S,l>0&&(l-=S)<=0&&(ee("caption").textContent=""),p.hero===1&&f.life&&p.life>f.life&&tc("retry"),c-=S;function x(b){ee("message").textContent=b,a=1.65}for(const b of T)if(b.type==="cast"){if(b.id===p.id&&(E("fire",tt[b.stage],b.side),b.hit.length&&(i=.205,o=b.critical?"#ffce50":"#ffffff",ee("damageNumber").textContent=b.amount+(b.critical?"  CRIT":""),E("hit"))),b.id!==p.id){const I=b.at[0]-p.x,D=b.at[2]-p.z,O=Math.hypot(I,D);O<47&&E("rival",tt[b.stage],b.side,(I*Math.cos(p.yaw)-D*Math.sin(p.yaw))/Math.max(1,O),1-O/47)}b.hit.includes(p.id)&&(s=Math.atan2(b.at[0]-p.x,p.z-b.at[2]),r=.31,E("hurt"))}else if(b.type==="point")t.push({text:ci[b.id]+"  /  <b>"+(b.side?"Bash":tt[b.stage].name)+"</b>  /  "+ci[b.out]+(b.setback?"  −1":""),end:u+4.2}),b.id===p.id?(E("kill"),o="#ff6845",i=.31,x(b.side?ci[b.out]+(b.setback?"  −1 stage":" out"):b.earned?(b.critical?"Headshot":"Elimination")+"   /   "+(A.kind==="fists"?"Final stage":A.name):"Double elimination")):b.out===p.id&&b.setback&&x("Setback   /   −1 stage");else if(b.type==="quip"&&b.id===p.id&&p.hero===1)tc(b.line);else if(b.type==="receipt"&&b.target!==null)b.id===p.id&&(E("hit"),i=.23,o="#48e3ff",ee("damageNumber").textContent="",x("Card hit   /   "+Math.round(b.damage)+" damage")),b.target===p.id&&(r=.31,s=null,E("hurt"));else if(b.type==="power"){const I=g.players.find(D=>D.id===b.id);if(I?.hero===1){const D=Math.hypot(p.x-I.x,p.z-I.z);(b.id===p.id||D<20&&w.world.clear(p.x,p.z,I.x,I.z))&&(tc("card",b.id===p.id?1:.58*(1-D/24)),b.id===p.id&&(E("swipe"),ee("caption").textContent="“Here, put it on my card!”",l=1.85))}else b.id===p.id&&(E("pickup"),x(L.power))}p.hp>0&&g.clock>0&&(p.sliding&&!f.sliding&&E("slide"),f.airborne&&p.grounded&&E("land"),p.wall&&!f.wall&&E("slide"),!f.reload&&p.reload&&E("reload"),f.reload&&!p.reload&&E("ready"),p.speed>1&&p.grounded&&!p.sliding&&c<=0&&(E("step"),c=p.speed>7?.265:.37)),f={wall:p.wall,airborne:!p.grounded,sliding:p.sliding,reload:p.reload,life:p.life},ee("marker").style.opacity=i>0?1:0,ee("marker").style.color=o,ee("damageNumber").style.color=o,ee("damageNumber").style.opacity=Math.min(1,Math.max(0,(i+.25)*6)),ee("bearing").hidden=s===null||r<=0||!p.hp,ee("bearing").hidden||(ee("bearing").style.transform="translate(-50%,-50%) rotate("+(s+p.yaw)+"rad)"),ee("injury").style.opacity=Math.max(0,r*2,p.hp>0?.28-p.hp/125:0);const{aim:y,fov:M}=X0(p);ee("scope").hidden=!p.hp||A.kind!=="scope"||y<=.87;const R=(Ih(p,A)+A.cone*.38*(1-.23*p.ads))*innerHeight/(2*Math.tan(M*Math.PI/360));ee("cross").style.setProperty("--gap",Math.min(48,4+R)+"px"),ee("cross").classList.toggle("ads",y>.88&&!A.cone),ee("cross").classList.toggle("close",A.melee),ee("cross").hidden=!p.hp||g.clock<0,a<=0&&(ee("message").textContent=""),p.stage!==h&&(h=p.stage,ee("hud").style.setProperty("--gear",A.color),ee("progress").innerHTML=tt.map((b,I)=>'<i class="'+(I===h?"now":I<h?"done":"")+'"></i>').join(""),ee("action").textContent=A.description,ee("tier").textContent=Tp(p.stage+1)+" / "+A.name,ee("after").textContent=tt[h+1]?"Next   /   "+tt[h+1].name:"Final stage");const m=Td(g.players),C=m.findIndex(b=>b.score===p.score)+1;ee("rank").textContent="#"+C+"   /   "+p.score+" of "+tt.length,ee("miniRanks").textContent=m[0].score?C>1?ci[m[0].id]+" leads · "+m[0].score:m[1]?.score===p.score?"Tied for the lead":"Leading by "+(p.score-(m[1]?.score??0)):"First to "+tt.length,ee("hp").textContent="+ "+Math.ceil(p.hp),ee("health").firstElementChild.style.width=p.hp+"%",ee("fuel").textContent=p.wall?"Wall run":p.sliding?"Slide":p.running?"Sprint":p.airJump?"Thrust":"Air",ee("ammo").textContent=A.melee?"":p.ammo+" / "+A.capacity,ee("ammo").classList.toggle("low",p.ammo<=A.capacity*.23),ee("reload").hidden=ee("aim").hidden=ee("melee").hidden=A.melee,ee("throwGas").hidden=p.hero!==3,ee("throwGas").textContent=p.gasCool?Math.ceil(p.gasCool)+"s":"Gas",ee("skillName").textContent=L.power,ee("gasTimer").hidden=p.hero!==3,p.hero===3&&(ee("gasTimer").textContent="G  /  Stink grenade"+(p.gasCool?" · "+Math.ceil(p.gasCool)+"s":"")),ee("cool").textContent=p.active&&p.hero!==1?Math.ceil(p.active)+"s":p.cool?Math.ceil(p.cool)+"s":matchMedia("(pointer:coarse)").matches?"Ready":"Q",ee("status").textContent=!p.hp||g.clock<0?"":p.safe?"Respawn shield":p.reload?"Reloading":Math.hypot(p.x-w.center.x,p.z-w.center.z)>w.radius-2?"Arena edge":"",p.poison&&p.hp&&(ee("status").textContent="Poisoned");const P=g.clock<0?"Gun Game<b>"+Math.ceil(-g.clock)+"</b>First to "+tt.length:p.hp?g.clock<.62?"<b>Go</b>":"":"Outplayed by "+ci[p.by]+"<b>Respawn in "+Math.ceil(p.dead)+"</b>Stage "+(p.stage+1);ee("state").innerHTML!==P&&(ee("state").innerHTML=P),t=t.filter(b=>b.end>u).slice(-3);const N=t.map(b=>"<div>"+b.text+"</div>").join("");ee("feed").innerHTML!==N&&(ee("feed").innerHTML=N),_(g,p,w)}return{begin:d,frame:v}}const Tn=uM.filter(n=>!n.roam),wp=sS(),ps=1/60,Tu=(n,e)=>{try{return localStorage.getItem("daybreak-"+n)??e}catch{return e}};function k0(n,e){try{localStorage.setItem("daybreak-"+n,e)}catch{}}const Ap=n=>n.name.toLowerCase().replaceAll(" ","-"),B0=new URLSearchParams(window.location.search),oS=Math.max(0,Mt.findIndex(n=>Ap(n)===B0.get("runner")));let bn=Math.max(0,Tn.findIndex(n=>Ap(n)===(B0.get("arena")||B0.get("explore")))),Ji=Tu("v1-muted","0")==="1",En=3,rt=null,Fn=0,Tt=[{id:0,hero:oS,locked:!1}],Un=!1,Ir,Cu,Qi,yn=0,Oo,pt,ui,Ot="lobby",Us={},$i=[],ir=!1,nc=0,xo=0,pc=!0,wu=!1,z0=0,ic=0,ko=0,Au=new Set,Rp=0;const Ut=()=>!rt||rt.isHost,Li=()=>Tt.find(n=>n.id===Fn),oi=()=>pt?.players.find(n=>n.id===Fn),Pp=()=>Ot==="game"&&!ir,Ft=b2(ee("screen"),{active:Pp,pause:W0,board:Lu,sound:$o});ee("stageCount").textContent=tt.length;Ft.adsSpeed=Tu("aim-speed",.88);Ft.sensitivity=Tu("v1-sense",1);const mc=n=>Number.isInteger(n)&&n>=0&&n<Mt.length,Ip=n=>Number.isInteger(n)&&!!Tn[n],br=n=>Number.isInteger(n)&&n>=0&&n<=6,Tr=()=>Ot!=="lobby",Yn=()=>Tt.length,Lp=()=>4-Yn();function Dp(){iS(Ji),ee("audio").innerHTML=Ds(Ji?"mute":"sound"),ee("audio").ariaLabel=Ji?"Enable sound":"Mute sound"}Dp();document.addEventListener("click",n=>{n.target.closest("button")&&(nS(),$o("select"))},!0);ee("audio").onclick=()=>{Ji=!Ji,k0("v1-muted",+Ji),Dp()};ee("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Pr("Fullscreen unavailable in this browser")}};function Up(n=Gt){const e=matchMedia("(pointer:coarse)").matches?[["Move and sprint","Push left stick"],["Look","Drag on the right"],["Jump twice","Tap up twice"],["Slide","Slide while moving"],["Wall run","Jump beside a wall, keep moving"],["Melee","Fist button"],["Semi-auto / Burst","Tap for each shot / burst"],["Ability","Bottom center"],["Scoreboard","Hold rank"]]:[["Move / Sprint","WASD / Shift"],["Look / Aim down sights","Mouse / Right click"],["Fire / Reload","Left click or F / R"],["Semi-auto / Burst","Click once per shot or burst"],["Quick melee","V"],["Slide while moving","C or Control"],["Jump / Boost","Space twice · hold for lift"],["Wall run / Kick off","Jump alongside a wall / Space"],["Ability / Stink grenade","Q / G"],["Standings / Pause","Tab / Esc or P"]];Kn("Controls",e.map(([t,i])=>'<div class="line"><span>'+t+"</span>"+i+"</div>").join("")+'<label class="line">Look speed <input id="sense" type="range" min=".25" max="2.5" step=".05" value="'+Ft.sensitivity+'"></label><label class="line">Aim speed <input id="aimSpeed" type="range" min=".25" max="1.75" step=".01" value="'+Ft.adsSpeed+'"></label><div class="line"><span>Sound</span><button id="toggle">'+(Ji?"Off":"On")+'</button></div><small>Map data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>. <a href="./credits.txt" target="_blank" rel="noopener">All credits</a></small>',[["Back",n]],n),ee("sense").oninput=t=>{Ft.sensitivity=t.target.value,k0("v1-sense",Ft.sensitivity)},ee("aimSpeed").oninput=t=>{Ft.adsSpeed=t.target.value,k0("aim-speed",Ft.adsSpeed)},ee("toggle").onclick=()=>{ee("audio").click(),ee("toggle").textContent=Ji?"Off":"On"}}ee("controls").onclick=()=>Up();ee("ladder").onclick=()=>Cp();function Ru(n){if(!(!Ut()||Tr()||!Ip(n))){bn=n;for(const e of Tt)e.locked=!1;Ki()}}ee("prev").onclick=()=>Ru((bn+Tn.length-1)%Tn.length);ee("next").onclick=()=>Ru((bn+1)%Tn.length);ee("choose").onclick=()=>{Kn("Choose arena",Tn.map((n,e)=>'<button class="line '+(e===bn?"me":"")+'">'+n.name+Ds("next")+"</button>").join(""),[["Back",Gt]],Gt),Array.from(ee("details").children).forEach((n,e)=>n.onclick=()=>{Ru(e),Gt()})};ee("bots").onchange=n=>{En=Number(n.target.value),Ki()};const Np=[0,2,3,1,...Mt.slice(4).map((n,e)=>e+4)],aS=Np.map(n=>{const e=Mt[n],t=document.createElement("button");return t.className="portrait",t.style.setProperty("--paint",e.color),t.dataset.hero=n,t.innerHTML='<span class="art"><i></i></span><b>'+e.name+"</b>",t.onclick=()=>{n===1?tc("pick"):Xo(),Pu(n,!1)},ee("portraits").append(t),t});function Lr(){const n=Li();if(!n)return;const e=Mt[n.hero];document.body.style.setProperty("--accent",e.color),ee("hero").dataset.hero!==String(n.hero)&&(ee("hero").dataset.hero=n.hero,ee("hero").classList.remove("arrive"),ee("hero").offsetWidth,ee("hero").classList.add("arrive")),ee("runner").textContent=e.name,ee("power").textContent=e.power,ee("powerIcon").innerHTML=Ds(n.hero),ee("info").textContent=e.info,n.hero===3&&matchMedia("(pointer:coarse)").matches&&(ee("info").textContent="Drop a poison cloud or tap Gas to throw a stink grenade."),aS.forEach((t,i)=>{t.setAttribute("aria-pressed",Np[i]===n.hero),t.disabled=!!n.locked||Un}),ee("site").textContent=Tn[bn].name;for(const t of["next","prev","choose","bots"])ee(t).disabled=!Ut()||Un;ee("bots").innerHTML=Array.from({length:Lp()+1},(t,i)=>'<option value="'+i+'">'+(i?i+" bot rival"+(i===1?"":"s"):"No bots")+"</option>").join(""),ee("bots").value=En,ee("count").textContent=Yn()+"/4",ee("roster").innerHTML=Tt.map(t=>'<div class="person"><span class="slot"><i style="--paint:'+Mt[t.hero].color+'" class="'+(t.locked?"solid":"")+'"></i>'+ci[t.id]+(t.id===Fn?" · You":t.id===0?" · Host":"")+'</span><em class="'+(t.locked?"locked":"")+'">'+(t.locked?Mt[t.hero].name:"Picking")+"</em></div>").join("")+('<div class="person empty">'+Ds("plus")+" Open slot</div>").repeat(4-Yn()),ee("invite").disabled=ee("join").disabled=Un,ee("invite").textContent=rt?"Copy link":"Invite",ee("join").textContent=rt?"Leave":"Join",ee("unlock").hidden=!n.locked,ee("lock").disabled=Un||pc||n.locked&&(!Ut()||Tt.some(t=>!t.locked)||Yn()+En<2),ee("lock").firstElementChild.textContent=wu?"Retry":pc?"Loading":n.locked?Ut()?"Start match":"Locked in":"Lock in",ee("roomStatus").textContent=Un?"Connecting…":n.locked?Yn()+En<2?"Invite a friend or add a bot":Ut()?Tt.some(t=>!t.locked)?"Waiting for runners":"Ready to start":"Waiting for host":rt?"Room  /  "+rt.code:""}function Ki(){Ut()&&(En=Math.min(En,Lp()),Lr(),rt?.send({k:"lobby",people:Tt,site:bn,botCount:En,round:yn}))}function Pu(n,e){if(!(!Li()||Tr()||!mc(n)||Un)){if(!Ut())return rt.send({k:"pick",hero:n,locked:e});Li().hero=n,Li().locked=e,Ki()}}ee("unlock").onclick=()=>Pu(Li().hero,!1);ee("lock").onclick=()=>{if(wu)return window.location.reload();if(!Li().locked)return Pu(Li().hero,!0);Ut()&&Tt.every(n=>n.locked)&&Yn()+En>1&&uS()};function Pi(n=""){const e=Li()?.hero??0;rt?.close(),rt=null,Fn=0,Tt=[{id:0,hero:e,locked:!1}],Un=!1,yn=0,En=3,Dr(),n&&Pr(n)}function Dr(){if(Xo(),Ot="lobby",ir=!1,Gt(),Ft.reset(),Lu(!1),Ir?.stop(),Cu?.stop(),Oo=pt=ui=Qi=null,ee("hud").hidden=!0,ee("lobby").hidden=!1,document.body.dataset.view="lobby",Ut()){for(const n of Tt)n.locked=!1;Ki()}else Lr()}function cS(){const n=Q2(rt.code),e=()=>{Kn("Invite friends","<p>Room code <b>"+rt.code+'</b></p><input id="link" readonly aria-label="Invite link"><small>Send this link to trusted friends. You must keep this tab open.</small>',[["Done",Gt]],Gt),ee("link").value=n,ee("link").select()};if(!navigator.clipboard?.writeText)return e();navigator.clipboard.writeText(n).then(()=>Pr("Invite link copied"),e)}function Fp(n=""){Kn("Join room",'<p>Enter a 10-character code or paste an invite link.</p><input id="entry" placeholder="Room code" autocomplete="off" aria-label="Room code" maxlength="250"><small>Join people you trust. A direct connection can reveal your network address to other players.</small>',[["Join room",()=>{const e=bp(ee("entry").value);if(!e)return Pr("Check the room code");Op(e,!1)}],["Back",Gt]],Gt),ee("entry").value=n,ee("entry").onkeydown=e=>{e.key==="Enter"&&ee("choices").firstChild.click()}}ee("invite").onclick=()=>rt?cS():Kn("Invite friends","<p>Host a room for up to four players. Share your code or link, then lock in your runners. The host starts the match.</p><small>Share only with trusted friends. Direct connections can reveal network addresses. Keep the host tab open.</small>",[["Create room",()=>Op(Z2(),!0)],["Back",Gt]],Gt);ee("join").onclick=()=>rt?Pi():Fp();function Op(n,e){if(!(rt||Un)){Un=!0,Lr(),Kn(e?"Creating room":"Joining room","<p>Connecting players…</p>",[["Cancel",()=>Pi()]],()=>Pi());try{rt=eS(n,e,hS,lS,Pi)}catch{Pi("Room unavailable. Try a browser with WebRTC.")}}}function lS(n,e){if(rt){if(n==="open"){if(Fn=rt.slot,!Ut())return;Un=!1,En=0,Gt(),Ki(),Pr("Room open · Copy link to invite friends");return}if(Ut()){if(n==="joined"){if(Tr()){rt.send({k:"busy"},e);return}const t=Mt.findIndex((i,r)=>!Tt.some(s=>s.hero===r));Tt.push({id:e,hero:t<0?e%Mt.length:t,locked:!1}),Tt.sort((i,r)=>i.id-r.id),Ki()}else if(n==="left"){if(!Tt.some(t=>t.id===e))return;Tt=Tt.filter(t=>t.id!==e),Oo?.remove(e),Tr()?Ot==="waiting"&&(Yn()+En<2?Dr():Iu()):Ki(),Pr(ci[e]+" left the room")}}}}addEventListener("pagehide",()=>rt?.close());const wh=bp(window.location.hash);wh&&(history.replaceState({},"",window.location.pathname+window.location.search),Fp(wh));Lr();let Wn={},V0=0,ys=[],Bo=[],H0=0,G0=!1;const gc=["press","melee","jump","slide","ability","throwGas","reload"];function kp(n,e){const t={...e};for(const i of gc)t[i]=!!(n?.[i]||e[i]);return t}function Ah(n){for(const e of gc)n[e]=!1}function uS(){yn++,Au=new Set,Ot="waiting",ir=!1,Yn()>1&&(rt.send({k:"prepare",round:yn}),Kn("Runners locked","<p>Waiting for everyone to enter the arena.</p>",[["Back to lobby",Dr]],Dr)),Iu()}function Iu(){!Ut()||Ot!=="waiting"||Tt.some(n=>n.id!==0&&!Au.has(n.id))||(Qi=Md(Ir.world,Tn[bn]),Oo=BM(Qi,Tt,En),pt=Oo.state,rt?.send({k:"start",round:yn,state:pt}),Bp())}function Bp(){Gt(),ee("toast").textContent="",Ot="game",ir=!1,G0=!1,xo=Rp=nc=ic=0,Us={},$i=[],ys=[],Bo=[],Wn={},z0=performance.now(),V0=0,H0=0,ui={...oi()},ko=oi().life,Ft.setLook(ui.yaw,ui.pitch),Ir.begin(Qi,Tn[bn]),Cu=T2(Ir.scene),wp.begin(Tn[bn],ui),Ft.grab(),$o("wave")}function Rh(n){return n&&Number.isFinite(n.clock)&&Number.isSafeInteger(n.time)&&Array.isArray(n.players)&&n.players.length<=4&&n.players.some(e=>e.id===Fn)&&n.players.every(e=>br(e.id)&&mc(e.hero)&&Number.isInteger(e.stage)&&tt[e.stage]&&[e.x,e.y,e.z,e.ads,e.kickX,e.kickY,e.bloom,e.swap,e.swing,e.yaw,e.pitch,e.hp,e.score,e.speed,e.vx,e.vz,e.vy,e.life,e.deaths].every(Number.isFinite)&&Math.abs(e.x)<255&&Math.abs(e.z)<371&&Math.abs(e.y)<150&&Number.isInteger(e.score)&&e.score>=0&&e.score<=tt.length&&(!e.by||br(e.by)))&&Array.isArray(n.clouds)&&n.clouds.length<=16&&Array.isArray(n.orbs)&&n.orbs.length<=8&&Array.isArray(n.cards)&&n.cards.length<=4&&n.cards.every(e=>e&&br(e.owner)&&Number.isSafeInteger(e.id)&&[e.x,e.y,e.z,e.dx,e.dy,e.dz,e.release,e.distance].every(Number.isFinite)&&e.distance>=0&&e.distance<=30&&Math.hypot(e.dx,e.dy,e.dz)<1.01)}function fS(n){const e=t=>Array.isArray(t)&&t.length===3&&t.every(i=>Number.isFinite(i)&&Math.abs(i)<700);return n&&Number.isSafeInteger(n.n)&&br(n.id)&&(n.type==="power"||n.type==="quip"&&(n.line==="up"||n.line==="down")||n.type==="receipt"&&e(n.at)&&(n.target===null||br(n.target))&&Number.isFinite(n.damage)&&n.damage>=0&&n.damage<=67||n.type==="lob"||Number.isInteger(n.stage)&&tt[n.stage]&&(n.type==="point"&&br(n.out)||n.type==="cast"&&e(n.at)&&Array.isArray(n.ends)&&n.ends.length<=10&&n.ends.every(e)&&Number.isFinite(n.amount)&&Array.isArray(n.hit)&&n.hit.length<=3&&n.hit.every(br)))}function hS(n,e){if(rt){if(Ut()){const t=Tt.find(i=>i.id===e);if(!t||(n.k==="pick"&&!Tr()&&mc(n.hero)&&(!t.locked||!n.locked&&t.hero===n.hero)&&(t.hero=n.hero,t.locked=!!n.locked,Ki()),n.round!==yn))return;if(n.k==="ready"&&Ot==="waiting"&&(Au.add(e),Iu()),n.k==="input"&&Ot==="game"&&n.i&&Number.isSafeInteger(n.seq)){const i=Us[e];if(i&&i.seq>=n.seq)return;const r=Cd(n.i);r.explicitPress=!0;const s=kp(i?.i,r);Us[e]={seq:n.seq,when:performance.now(),i:s}}return}if(n.k==="busy")return Pi("Match in progress. Join again in the lobby.");if(n.k==="lobby"&&Array.isArray(n.people)&&n.people.length<=4&&n.people.some(t=>t.id===Fn)&&n.people.every(t=>Number.isInteger(t.id)&&t.id>=0&&t.id<4&&mc(t.hero))&&Ip(n.site)&&Number.isInteger(n.botCount)&&n.botCount>=0&&n.botCount<=4-n.people.length&&Number.isSafeInteger(n.round)){Tt=n.people,bn=n.site,En=n.botCount,yn=n.round,Tr()&&Dr(),Un&&(Un=!1,Gt()),Lr();return}if(n.k==="prepare"&&!Tr()&&Number.isSafeInteger(n.round)&&n.round>yn){yn=n.round,Ot="waiting",Kn("Match ready","<p>"+Tn[bn].name+" · "+Mt[Li().hero].name+"</p>",[["Enter arena",()=>{rt.send({k:"ready",round:yn}),ee("choices").firstChild.disabled=!0,ee("choices").firstChild.textContent="Ready"}],["Leave",()=>Pi()]]);return}if(n.round===yn){if(n.k==="start"&&Ot==="waiting"&&Rh(n.state)){Qi=Md(Ir.world,Tn[bn]),pt=n.state,Bp();return}if(n.k==="state"&&Ot==="game"&&Rh(n.state)&&n.state.time>=pt.time){pt=n.state;const t=oi();t.life!==ko&&(ko=t.life,Ft.setLook(t.yaw,t.pitch),$i=[]),ic=Number.isSafeInteger(n.ack)?n.ack:ic,$i=$i.filter(r=>r.seq>ic),ui={...t};for(const r of $i)t.hp>0&&pt.clock>=0&&_u(ui,r.input,Qi,ps);if(Array.isArray(n.events))for(const r of n.events.slice(-80))fS(r)&&r.n>H0&&(ys.push(r),H0=r.n);pt.winner>=0&&zp()}}}}function dS(){if(rt){for(const n of rt.keys())Tt.some(e=>e.id===n)&&rt.send({k:"state",state:pt,events:Bo,round:yn,ack:Us[n]?.seq||0},n);Bo=[]}}function pS(n,e){if(Ot!=="game"||ir&&Yn()===1)return;const t=Cd(Ft.sample(e));if(t.explicitPress=!0,Wn=kp(Wn,t),xo+=e,!Ut()&&xo>=ps&&(n-V0>=1e3/40||gc.some(l=>Wn[l])||t.fire!==G0)){nc++,V0=n;const l={...Wn};rt.send({k:"input",round:yn,i:l,seq:nc}),G0=t.fire}let i=0;for(;xo>=ps&&i++<15;){xo-=ps;const l={...Wn};if(Ut()){const c={0:l};for(const[f,h]of Object.entries(Us))n-h.when<430?c[f]=h.i:gc.some(d=>h.i[d])&&(c[f]={...h.i,forward:0,right:0,sprint:!1,fire:!1,jumpHeld:!1});Oo.tick(c,ps);for(const f of Object.values(Us))Ah(f.i);const u=pt.events.splice(0);if(ys.push(...u),Bo.push(...u),oi().life!==ko&&(ko=oi().life,Ft.setLook(oi().yaw,oi().pitch),Wn.yaw=oi().yaw,Wn.pitch=oi().pitch),(++Rp%3===0||pt.winner>=0||u.some(f=>f.type==="point"||f.type==="cast"&&f.id>0&&f.id<4))&&dS(),pt.winner>=0){zp();return}}else ui.hp&&pt.clock>=0&&(_u(ui,l,Qi,ps),$i.push({seq:nc,input:l}),$i.length>16&&$i.shift());Ah(Wn)}const r=Ut()?oi():ui,s=r.hp?{...r,yaw:Wn.yaw,pitch:Wn.pitch}:r;if(rt||(Bo=[]),!s)return;Cu.frame(pt,s,e);const{aim:o,fov:a}=X0(s);Ft.setOptics(o,a),Ir.frame(pt,s,e,ys),wp.frame(pt,s,Qi,e,ys,$o),ys=[],ee("scores")&&(ee("scores").innerHTML=Ec(pt,Fn))}function zp(){if(Ot!=="game")return;Xo(),Ot="end",ir=!1,Ft.reset(),Lu(!1);const n=pt.winner===Fn;$o(n?"win":"lost");const e=pt.players.find(t=>t.id===pt.winner);Kn(n?"Victory":ci[pt.winner]+" wins","<p>"+(e?.score===tt.length?"All "+tt.length+" stages cleared.":"Last runner in the room.")+" "+Tn[bn].name+"</p>"+Ec(pt,Fn)+(Ut()?"":"<small>Waiting for the host to return to the lobby.</small>"),Ut()?[["Back to lobby",Dr]]:[["Leave room",()=>Pi()]])}function Lu(n){if(ee("scores")?.remove(),n&&Pp()){const e=document.createElement("section");e.id="scores",e.innerHTML=Ec(pt,Fn),ee("hud").appendChild(e)}}function Ph(){Gt(),ir=!1,Ft.grab()}function W0(){if(Ot!=="game")return;ir=!0;const n=()=>rt?Pi():Dr();Kn(Yn()===1?"Paused":"Match menu",Ec(pt,Fn)+(Yn()>1?"<small>The match continues while this menu is open.</small>":""),[["Resume",Ph],["Controls",()=>Up(W0)],["Ladder",()=>Cp(W0)],[rt?"Leave room":"Lobby",n]],Ph)}function Vp(n){requestAnimationFrame(Vp);const e=Math.max(0,Math.min(.25,(n-z0)/1e3));z0=n,Ot==="game"&&pS(n,e)}M2(ee("screen")).then(n=>{Ir=n,pc=!1,Lr(),requestAnimationFrame(Vp)}).catch(n=>{console.error(n),wu=!0,pc=!1,Lr(),Pr("Unable to load map. Check WebGL and retry.")});
