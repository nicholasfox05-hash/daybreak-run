function _m(n,e){for(var t=0;t<e.length;t++){const i=e[t];if(typeof i!="string"&&!Array.isArray(i)){for(const r in i)if(r!=="default"&&!(r in n)){const s=Object.getOwnPropertyDescriptor(i,r);s&&Object.defineProperty(n,r,s.get?s:{enumerable:!0,get:()=>i[r]})}}}return Object.freeze(Object.defineProperty(n,Symbol.toStringTag,{value:"Module"}))}(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const vm=[[.254,.034,.07,0,.68,.26,[.19,.39,.65,.81],"slab",-.078,[-.04,-.14,.055],[-.1,-.105,.01],-.36],[.292,.039,.085,1,-.49,.33,[.23,.44,.59,.77],"tri",-.121,[-.13,.065,.02],[-.14,-.033,-.027],2.094],[.266,.033,.061,2,.95,.13,[.15,.34,.62,.76],"fin",-.054,[-.08,-.036,.1],[-.087,-.138,.055],.85],[.376,.04,.105,3,-.62,.08,[.16,.35,.54,.73],"rod",-.16,[-.115,.125,0],[-.145,.025,.05],-1.57],[.421,.046,.131,4,.53,.36,[.22,.41,.68,.82],"slab",-.116,[-.023,-.171,.033],[-.125,-.16,-.04],.28],[.467,.041,.129,5,.84,-.05,[.17,.37,.6,.79],"dial",-.122,[-.098,0,0],[-.12,.035,-.015],3.142],[.544,.052,.165,6,.62,.46,[.24,.42,.7,.81],"rod",-.213,[-.09,-.092,.123],[-.15,-.063,.09],-1.23],[.438,.053,.119,1,.32,.25,[.28,.46,.66,.84],"wheel",-.119,[-.144,-.06,.04],[-.16,-.166,.013],-2.18],[.352,.052,.079,0,-.81,.25,[.17,.34,.58,.72],"pair",-.102,[-.152,.016,.046],[-.1,-.057,.138],3.142],[.545,.044,.145,3,.71,.24,[.21,.4,.63,.8],"fin",-.145,[-.044,-.17,.018],[-.12,-.14,.058],-.56],[.562,.042,.152,2,-.63,.21,[.19,.46,.65,.83],"tri",-.17,[-.109,.044,-.073],[-.091,.1,.016],-2.094],[.622,.039,.138,4,.46,.12,[.16,.43,.59,.8],"rod",-.093,[-.105,0,.125],[-.15,-.079,.108],.5],[.517,.047,.118,5,.96,.18,[.21,.39,.67,.85],"dial",-.16,[-.096,-.035,.047],[-.08,-.022,-.052],-4.712],[.576,.06,.163,6,.38,.42,[.24,.49,.72,.87],"case",-.148,[-.079,-.201,.016],[-.17,-.172,-.055],.36],[.644,.057,.128,3,-.38,.17,[.22,.47,.68,.82],"wheel",-.195,[-.158,.032,.068],[-.163,-.085,.121],5.236],[.694,.04,.13,7,.56,.02,[.18,.38,.59,.78],"slab",-.137,[-.015,-.135,-.048],[-.143,-.115,-.07],-.74],[.757,.048,.147,8,-.76,.05,[.26,.48,.69,.86],"pair",-.205,[-.112,.103,.068],[-.143,.095,-.02],1.571],[.533,.068,.115,9,.75,.37,[.13,.31,.55,.8],"orb",-.169,[-.122,.045,.011],[-.17,-.066,.043],6.283]],xm=[[[.25,-.23,.38,-.11],.074,.113,119,.66,.16,1180,.043],[[-.21,.28,.46],.065,.066,147,.44,.14,870,.028],[[.37,.1,-.34,-.46,.18],.081,.077,193,.87,.12,1570,.021],[[-.45,.36,-.25,.5,.14,-.3],.058,.048,166,.78,.1,2300,.018],[[.06,-.25,.1,.3,-.34],.077,.057,97,.39,.17,793,.052],[[.39,.15,-.18,-.49],.068,.055,187,.58,.13,1860,.037],[[.28,-.17,.11],.128,.203,68,.32,.39,407,.083],[[-.2,-.39,.29,.3],.109,.142,87,.49,.29,532,.066],[[-.43,.43],.095,.167,104,.7,.245,715,.039],[[.16,.31,-.1,-.34,.17,.34],.083,.072,115,.59,.2,911,.061],[[-.35,.1,.43],.072,.063,134,.73,.17,1290,.032],[[.18,-.12,.11],.103,.129,95,.55,.27,1390,.071],[[-.1,-.25,.21,.42,.32,-.36],.088,.055,151,.67,.15,2130,.022],[[.24,.3,.02,-.46,.29],.112,.095,78,.41,.26,629,.058],[[-.16,.23,.44,-.4,-.21,.2],.092,.064,129,.52,.19,582,.026],[[-.3,.16,.26],.117,.149,109,.85,.35,1720,.087],[[.14,-.21],.145,.208,71,.95,.45,1010,.12],[[-.29,.28,.1],.136,.18,56,.27,.54,344,.105]],tr=vm.map(([n,e,t,i,r,s,o,a,l,c,u,f],h)=>{const[d,v,y,_,p,T,b,S]=xm[h];return{len:n,r:e,rear:t,hood:i,roll:r,tilt:s,beats:o,unit:a,z:l,out:c,back:u,spin:f,drift:d,recovery:v,lift:y,bass:_,grain:p,tail:T,ping:b,echo:S}}),ed=(n,e)=>{const t=tr[n.id].drift;return t[e%t.length]};function jl(n,e,t,i){!n||n.melee||t<=e||tr[n.id].beats.forEach((r,s)=>{e<r&&t>=r&&i("reload",n,s)})}const ym=["#ff965b","#ffd36e","#ff7e61","#52e5df","#5fe0ff","#98efff","#ffa76c","#ffd165","#f68b66","#80caff","#89aaff","#a49dff","#6bffd3","#b2e57d","#f1dc89","#ef9bff","#cdb1ff","#ff865b","#f3f6ff","#ffca4f"],Mm={pistol:["Pistol",.13,.88,51,.015,1.02],smg:["SMG",.145,.83,49,.019,1.04],scatter:["Shotgun",.18,.76,53,.026,.99],rifle:["Rifle",.205,.68,44,.024,.98],heavy:["Heavy",.265,.55,43,.029,.94],scope:["Sniper",.315,.48,24,.049,.95],flux:["Launcher",.24,.68,47,.027,.96],blade:["Melee",.1,1,66,0,1.09],fists:["Melee",.1,1,66,0,1.12]},bm=[["Kite","pistol","Semi",36,.167,12,1.02,48,.012],["Trio","pistol","Burst",28,.315,18,1.12,46,.008,3,.065],["Flick","pistol","Auto",21,.08,20,1.08,38,.01],["Zip","smg","Auto",19,.061,32,1.17,39,.009],["Mako","smg","Auto",27,.088,28,1.22,48,.008],["Relay","smg","Burst",27,.304,32,1.24,49,.006,4,.053],["Quake","scatter","Pump",24,.69,6,1.4,24,.049,1,0,.062],["Fever","scatter","Auto",15,.259,9,1.61,21,.026,1,0,.076],["Duet","scatter","Twin",22,.174,2,1.09,27,.036,1,0,.047],["Vectora","rifle","Auto",30,.096,30,1.34,63,.009],["Signal","rifle","Burst",35,.37,24,1.43,69,.008,3,.069],["Metric","rifle","Semi",55,.242,14,1.22,80,.023],["Ember","rifle","Ramp",25,.118,30,1.31,59,.01],["Bison","heavy","Auto",40,.135,42,1.92,71,.017],["Dynamo","heavy","Ramp",23,.134,56,2.06,64,.011],["Mirage","scope","Semi",74,.387,8,1.55,94,.025],["Zenith","scope","Bolt",105,.92,5,1.76,106,.052],["Meteor","flux","Shockwave",115,.81,1,1.15,51,.044],["Shard","blade","Slash",100,.54,1,1,2.6,0],["Fists","fists","Punch",60,.3,1,1,2.22,0]],et=bm.map(([n,e,t,i,r,s,o,a,l,c=1,u=0,f=0],h)=>{const[d,v,y,_,p,T]=Mm[e],b=d==="Melee",S=v+[0,.015,-.008,-.018,.013,.018,.021,-.012,-.025,0,.015,.024,-.011,.01,.042,-.04,.027,0,0,0][h],E=_+[0,-1,1,2,-1,-2,-1,2,1,0,-2,-5,2,-1,1,3,-3,0,0,0][h],C=t==="Burst"?c+"-round burst":{Semi:"Semi-auto",Pump:"Pump",Twin:"Two-shot semi",Ramp:"Spin-up",Bolt:"Bolt action",Slash:"One hit",Punch:"Two hits"}[t]||t;return{id:h,name:n,kind:e,family:d,mode:t,action:C,description:d+" · "+C,damage:i,delay:r,capacity:s,refill:o,range:a,kick:l,burst:c,gap:u,cone:f,ads:S,strafe:y,fov:E,hip:p,mobility:T,melee:b,color:ym[h],auto:["Auto","Ramp","Punch","Slash"].includes(t),recovery:tr[h]?.recovery??.063,draw:.19+S*.47,weight:Math.min(1,.16+l*15+f*4)}}),uf={...et.at(-1),damage:58,range:2.1,delay:.39};function td(n,e=et[n.stage]){if(e.melee)return 0;const t=Math.min(1,n.speed/6);return e.hip*(1-.99*n.ads)*(1+.59*t+(n.grounded?0:.72)+(n.sliding?.32:0))+n.bloom*(1-.79*n.ads)}function pu(n){const e=et[n.stage],t=n.ads*n.ads*(3-2*n.ads);return{aim:t,fov:66+(e.fov-66)*t}}function Sm(n,e,t){const i=et[n.stage],r=!n.slam&&e.zoom&&!i.melee&&!n.reload&&!n.swap&&!n.swing;n.ads=Math.max(0,Math.min(1,n.ads+(r?1:-1.26)*t/i.ads)),n.kickX*=Math.exp(-t/i.recovery),n.kickY*=Math.exp(-t/i.recovery),n.bloom=Math.max(0,n.bloom-t*.06),n.spin=Math.max(0,n.spin-(e.fire?0:t*3));const s=e.sprint&&e.forward>.18&&!r&&!e.fire&&!e.press&&!n.burst&&!n.swing&&!n.tap&&n.ads<.16;return n.running=!!(s&&n.grounded&&!n.sliding&&n.speed>5.5),n.sprintOut=n.running?.035+i.ads*.37:Math.max(0,n.sprintOut-t),{...e,sprint:s,mobility:i.mobility*(1-(1-i.strafe)*n.ads)}}const mu="180",Em=0,ff=1,Tm=2,gu=1,wm=2,Di=3,cr=0,nn=1,hn=2,nr=0,Us=1,Yl=2,hf=3,df=4,Cm=5,Ar=100,Am=101,Rm=102,Pm=103,Im=104,Dm=200,Lm=201,Um=202,Nm=203,ql=204,Jl=205,km=206,Fm=207,Om=208,zm=209,Bm=210,Vm=211,Hm=212,Gm=213,Wm=214,Zl=0,Kl=1,Ql=2,Bs=3,e0=4,t0=5,n0=6,i0=7,_u=0,Xm=1,$m=2,ir=0,jm=1,Ym=2,qm=3,Jm=4,Zm=5,Km=6,Qm=7,pf="attached",e1="detached",nd=300,Vs=301,Hs=302,r0=303,s0=304,Lc=306,o0=1e3,Ir=1001,a0=1002,Sn=1003,t1=1004,ca=1005,Zn=1006,Wc=1007,Dr=1008,xi=1009,id=1010,rd=1011,No=1012,vu=1013,Or=1014,Kn=1015,Qo=1016,xu=1017,yu=1018,ko=1020,sd=35902,od=35899,ad=1021,cd=1022,Fn=1023,Fo=1026,Oo=1027,Mu=1028,bu=1029,ld=1030,Su=1031,Eu=1033,qa=33776,Ja=33777,Za=33778,Ka=33779,c0=35840,l0=35841,u0=35842,f0=35843,h0=36196,d0=37492,p0=37496,m0=37808,g0=37809,_0=37810,v0=37811,x0=37812,y0=37813,M0=37814,b0=37815,S0=37816,E0=37817,T0=37818,w0=37819,C0=37820,A0=37821,R0=36492,P0=36494,I0=36495,D0=36283,L0=36284,U0=36285,N0=36286,n1=3200,i1=3201,Tu=0,r1=1,Zi="",Yt="srgb",Gs="srgb-linear",gc="linear",ut="srgb",Kr=7680,mf=519,s1=512,o1=513,a1=514,ud=515,c1=516,l1=517,u1=518,f1=519,k0=35044,As=35048,gf="300 es",_i=2e3,_c=2001;class Ys{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let _f=1234567;const Po=Math.PI/180,zo=180/Math.PI;function ni(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[i&255]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]).toLowerCase()}function Ke(n,e,t){return Math.max(e,Math.min(t,n))}function wu(n,e){return(n%e+e)%e}function h1(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function d1(n,e,t){return n!==e?(t-n)/(e-n):0}function Io(n,e,t){return(1-t)*n+t*e}function p1(n,e,t,i){return Io(n,e,1-Math.exp(-t*i))}function m1(n,e=1){return e-Math.abs(wu(n,e*2)-e)}function g1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function _1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function v1(n,e){return n+Math.floor(Math.random()*(e-n+1))}function x1(n,e){return n+Math.random()*(e-n)}function y1(n){return n*(.5-Math.random())}function M1(n){n!==void 0&&(_f=n);let e=_f+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function b1(n){return n*Po}function S1(n){return n*zo}function E1(n){return(n&n-1)===0&&n!==0}function T1(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function w1(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function C1(n,e,t,i,r){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),u=o((e+i)/2),f=s((e-i)/2),h=o((e-i)/2),d=s((i-e)/2),v=o((i-e)/2);switch(r){case"XYX":n.set(a*u,l*f,l*h,a*c);break;case"YZY":n.set(l*h,a*u,l*f,a*c);break;case"ZXZ":n.set(l*f,l*h,a*u,a*c);break;case"XZX":n.set(a*u,l*v,l*d,a*c);break;case"YXY":n.set(l*d,a*u,l*v,a*c);break;case"ZYZ":n.set(l*v,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Jn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ct(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Qn={DEG2RAD:Po,RAD2DEG:zo,generateUUID:ni,clamp:Ke,euclideanModulo:wu,mapLinear:h1,inverseLerp:d1,lerp:Io,damp:p1,pingpong:m1,smoothstep:g1,smootherstep:_1,randInt:v1,randFloat:x1,randFloatSpread:y1,seededRandom:M1,degToRad:b1,radToDeg:S1,isPowerOfTwo:E1,ceilPowerOfTwo:T1,floorPowerOfTwo:w1,setQuaternionFromProperEuler:C1,normalize:ct,denormalize:Jn};class me{constructor(e=0,t=0){me.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class At{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3];const h=s[o+0],d=s[o+1],v=s[o+2],y=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=h,e[t+1]=d,e[t+2]=v,e[t+3]=y;return}if(f!==y||l!==h||c!==d||u!==v){let _=1-a;const p=l*h+c*d+u*v+f*y,T=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const E=Math.sqrt(b),C=Math.atan2(E,p*T);_=Math.sin(_*C)/E,a=Math.sin(a*C)/E}const S=a*T;if(l=l*_+h*S,c=c*_+d*S,u=u*_+v*S,f=f*_+y*S,_===1-a){const E=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=E,c*=E,u*=E,f*=E}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[o],h=s[o+1],d=s[o+2],v=s[o+3];return e[t]=a*v+u*f+l*d-c*h,e[t+1]=l*v+u*h+c*f-a*d,e[t+2]=c*v+u*d+a*h-l*f,e[t+3]=u*v-a*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),f=a(s/2),h=l(i/2),d=l(r/2),v=l(s/2);switch(o){case"XYZ":this._x=h*u*f+c*d*v,this._y=c*d*f-h*u*v,this._z=c*u*v+h*d*f,this._w=c*u*f-h*d*v;break;case"YXZ":this._x=h*u*f+c*d*v,this._y=c*d*f-h*u*v,this._z=c*u*v-h*d*f,this._w=c*u*f+h*d*v;break;case"ZXY":this._x=h*u*f-c*d*v,this._y=c*d*f+h*u*v,this._z=c*u*v+h*d*f,this._w=c*u*f-h*d*v;break;case"ZYX":this._x=h*u*f-c*d*v,this._y=c*d*f+h*u*v,this._z=c*u*v-h*d*f,this._w=c*u*f+h*d*v;break;case"YZX":this._x=h*u*f+c*d*v,this._y=c*d*f+h*u*v,this._z=c*u*v-h*d*f,this._w=c*u*f-h*d*v;break;case"XZY":this._x=h*u*f-c*d*v,this._y=c*d*f-h*u*v,this._z=c*u*v+h*d*f,this._w=c*u*f+h*d*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=i+a+f;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(i>a&&i>f){const d=2*Math.sqrt(1+i-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>f){const d=2*Math.sqrt(1+a-i-f);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+f-i-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=o*f+this._w*h,this._x=i*f+this._x*h,this._y=r*f+this._y*h,this._z=s*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{constructor(e=0,t=0,i=0){H.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*c+o*f-a*u,this.y=i+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Xc.copy(this).projectOnVector(e),this.sub(Xc)}reflect(e){return this.sub(Xc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Xc=new H,vf=new At;class Je{constructor(e,t,i,r,s,o,a,l,c){Je.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],d=i[5],v=i[8],y=r[0],_=r[3],p=r[6],T=r[1],b=r[4],S=r[7],E=r[2],C=r[5],L=r[8];return s[0]=o*y+a*T+l*E,s[3]=o*_+a*b+l*C,s[6]=o*p+a*S+l*L,s[1]=c*y+u*T+f*E,s[4]=c*_+u*b+f*C,s[7]=c*p+u*S+f*L,s[2]=h*y+d*T+v*E,s[5]=h*_+d*b+v*C,s[8]=h*p+d*S+v*L,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*s,d=c*s-o*l,v=t*f+i*h+r*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/v;return e[0]=f*y,e[1]=(r*c-u*i)*y,e[2]=(a*i-r*o)*y,e[3]=h*y,e[4]=(u*t-r*l)*y,e[5]=(r*s-a*t)*y,e[6]=d*y,e[7]=(i*l-c*t)*y,e[8]=(o*t-i*s)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply($c.makeScale(e,t)),this}rotate(e){return this.premultiply($c.makeRotation(-e)),this}translate(e,t){return this.premultiply($c.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const $c=new Je;function fd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function vc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function A1(){const n=vc("canvas");return n.style.display="block",n}const xf={};function Bo(n){n in xf||(xf[n]=!0,console.warn(n))}function R1(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const yf=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mf=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function P1(){const n={enabled:!0,workingColorSpace:Gs,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ut&&(r.r=Ni(r.r),r.g=Ni(r.g),r.b=Ni(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ut&&(r.r=Ns(r.r),r.g=Ns(r.g),r.b=Ns(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Zi?gc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Bo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Bo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Gs]:{primaries:e,whitePoint:i,transfer:gc,toXYZ:yf,fromXYZ:Mf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Yt},outputColorSpaceConfig:{drawingBufferColorSpace:Yt}},[Yt]:{primaries:e,whitePoint:i,transfer:ut,toXYZ:yf,fromXYZ:Mf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Yt}}}),n}const it=P1();function Ni(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ns(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Qr;class I1{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Qr===void 0&&(Qr=vc("canvas")),Qr.width=e.width,Qr.height=e.height;const r=Qr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Qr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=vc("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ni(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ni(t[i]/255)*255):t[i]=Ni(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let D1=0;class Cu{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:D1++}),this.uuid=ni(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(jc(r[o].image)):s.push(jc(r[o]))}else s=jc(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function jc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?I1.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let L1=0;const Yc=new H;class Jt extends Ys{constructor(e=Jt.DEFAULT_IMAGE,t=Jt.DEFAULT_MAPPING,i=Ir,r=Ir,s=Zn,o=Dr,a=Fn,l=xi,c=Jt.DEFAULT_ANISOTROPY,u=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:L1++}),this.uuid=ni(),this.name="",this.source=new Cu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Yc).x}get height(){return this.source.getSize(Yc).y}get depth(){return this.source.getSize(Yc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case o0:e.x=e.x-Math.floor(e.x);break;case Ir:e.x=e.x<0?0:1;break;case a0:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case o0:e.y=e.y-Math.floor(e.y);break;case Ir:e.y=e.y<0?0:1;break;case a0:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=nd;Jt.DEFAULT_ANISOTROPY=1;class _t{constructor(e=0,t=0,i=0,r=1){_t.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],v=l[9],y=l[2],_=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-y)<.01&&Math.abs(v-_)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+y)<.1&&Math.abs(v+_)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(c+1)/2,S=(d+1)/2,E=(p+1)/2,C=(u+h)/4,L=(f+y)/4,U=(v+_)/4;return b>S&&b>E?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=C/i,s=L/i):S>E?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=C/r,s=U/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=L/s,r=U/s),this.set(i,r,s,t),this}let T=Math.sqrt((_-v)*(_-v)+(f-y)*(f-y)+(h-u)*(h-u));return Math.abs(T)<.001&&(T=1),this.x=(_-v)/T,this.y=(f-y)/T,this.z=(h-u)/T,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class U1 extends Ys{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t);const r={width:e,height:t,depth:i.depth},s=new Jt(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:Zn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Cu(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zr extends U1{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class hd extends Jt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class N1 extends Jt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Fi{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Vn):Vn.fromBufferAttribute(s,o),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),la.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),la.copy(i.boundingBox)),la.applyMatrix4(e.matrixWorld),this.union(la)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(eo),ua.subVectors(this.max,eo),es.subVectors(e.a,eo),ts.subVectors(e.b,eo),ns.subVectors(e.c,eo),zi.subVectors(ts,es),Bi.subVectors(ns,ts),gr.subVectors(es,ns);let t=[0,-zi.z,zi.y,0,-Bi.z,Bi.y,0,-gr.z,gr.y,zi.z,0,-zi.x,Bi.z,0,-Bi.x,gr.z,0,-gr.x,-zi.y,zi.x,0,-Bi.y,Bi.x,0,-gr.y,gr.x,0];return!qc(t,es,ts,ns,ua)||(t=[1,0,0,0,1,0,0,0,1],!qc(t,es,ts,ns,ua))?!1:(fa.crossVectors(zi,Bi),t=[fa.x,fa.y,fa.z],qc(t,es,ts,ns,ua))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const bi=[new H,new H,new H,new H,new H,new H,new H,new H],Vn=new H,la=new Fi,es=new H,ts=new H,ns=new H,zi=new H,Bi=new H,gr=new H,eo=new H,ua=new H,fa=new H,_r=new H;function qc(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){_r.fromArray(n,s);const a=r.x*Math.abs(_r.x)+r.y*Math.abs(_r.y)+r.z*Math.abs(_r.z),l=e.dot(_r),c=t.dot(_r),u=i.dot(_r);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const k1=new Fi,to=new H,Jc=new H;class zn{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):k1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;to.subVectors(e,this.center);const t=to.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(to,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Jc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(to.copy(e.center).add(Jc)),this.expandByPoint(to.copy(e.center).sub(Jc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Si=new H,Zc=new H,ha=new H,Vi=new H,Kc=new H,da=new H,Qc=new H;class Au{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Si.copy(this.origin).addScaledVector(this.direction,t),Si.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Zc.copy(e).add(t).multiplyScalar(.5),ha.copy(t).sub(e).normalize(),Vi.copy(this.origin).sub(Zc);const s=e.distanceTo(t)*.5,o=-this.direction.dot(ha),a=Vi.dot(this.direction),l=-Vi.dot(ha),c=Vi.lengthSq(),u=Math.abs(1-o*o);let f,h,d,v;if(u>0)if(f=o*l-a,h=o*a-l,v=s*u,f>=0)if(h>=-v)if(h<=v){const y=1/u;f*=y,h*=y,d=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h=-s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h<=-v?(f=Math.max(0,-(-o*s+a)),h=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c):h<=v?(f=0,h=Math.min(Math.max(-s,-l),s),d=h*(h+2*l)+c):(f=Math.max(0,-(o*s+a)),h=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c);else h=o>0?-s:s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Zc).addScaledVector(ha,h),d}intersectSphere(e,t){Si.subVectors(e.center,this.origin);const i=Si.dot(this.direction),r=Si.dot(Si)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Si)!==null}intersectTriangle(e,t,i,r,s){Kc.subVectors(t,e),da.subVectors(i,e),Qc.crossVectors(Kc,da);let o=this.direction.dot(Qc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Vi.subVectors(this.origin,e);const l=a*this.direction.dot(da.crossVectors(Vi,da));if(l<0)return null;const c=a*this.direction.dot(Kc.cross(Vi));if(c<0||l+c>o)return null;const u=-a*Vi.dot(Qc);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class je{constructor(e,t,i,r,s,o,a,l,c,u,f,h,d,v,y,_){je.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,f,h,d,v,y,_)}set(e,t,i,r,s,o,a,l,c,u,f,h,d,v,y,_){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=h,p[3]=d,p[7]=v,p[11]=y,p[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new je().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/is.setFromMatrixColumn(e,0).length(),s=1/is.setFromMatrixColumn(e,1).length(),o=1/is.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const h=o*u,d=o*f,v=a*u,y=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+v*c,t[5]=h-y*c,t[9]=-a*l,t[2]=y-h*c,t[6]=v+d*c,t[10]=o*l}else if(e.order==="YXZ"){const h=l*u,d=l*f,v=c*u,y=c*f;t[0]=h+y*a,t[4]=v*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-v,t[6]=y+h*a,t[10]=o*l}else if(e.order==="ZXY"){const h=l*u,d=l*f,v=c*u,y=c*f;t[0]=h-y*a,t[4]=-o*f,t[8]=v+d*a,t[1]=d+v*a,t[5]=o*u,t[9]=y-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const h=o*u,d=o*f,v=a*u,y=a*f;t[0]=l*u,t[4]=v*c-d,t[8]=h*c+y,t[1]=l*f,t[5]=y*c+h,t[9]=d*c-v,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const h=o*l,d=o*c,v=a*l,y=a*c;t[0]=l*u,t[4]=y-h*f,t[8]=v*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*f+v,t[10]=h-y*f}else if(e.order==="XZY"){const h=o*l,d=o*c,v=a*l,y=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+y,t[5]=o*u,t[9]=d*f-v,t[2]=v*f-d,t[6]=a*u,t[10]=y*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(F1,e,O1)}lookAt(e,t,i){const r=this.elements;return gn.subVectors(e,t),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Hi.crossVectors(i,gn),Hi.lengthSq()===0&&(Math.abs(i.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Hi.crossVectors(i,gn)),Hi.normalize(),pa.crossVectors(gn,Hi),r[0]=Hi.x,r[4]=pa.x,r[8]=gn.x,r[1]=Hi.y,r[5]=pa.y,r[9]=gn.y,r[2]=Hi.z,r[6]=pa.z,r[10]=gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],d=i[13],v=i[2],y=i[6],_=i[10],p=i[14],T=i[3],b=i[7],S=i[11],E=i[15],C=r[0],L=r[4],U=r[8],A=r[12],P=r[1],g=r[5],m=r[9],M=r[13],w=r[2],I=r[6],x=r[10],R=r[14],D=r[3],k=r[7],O=r[11],V=r[15];return s[0]=o*C+a*P+l*w+c*D,s[4]=o*L+a*g+l*I+c*k,s[8]=o*U+a*m+l*x+c*O,s[12]=o*A+a*M+l*R+c*V,s[1]=u*C+f*P+h*w+d*D,s[5]=u*L+f*g+h*I+d*k,s[9]=u*U+f*m+h*x+d*O,s[13]=u*A+f*M+h*R+d*V,s[2]=v*C+y*P+_*w+p*D,s[6]=v*L+y*g+_*I+p*k,s[10]=v*U+y*m+_*x+p*O,s[14]=v*A+y*M+_*R+p*V,s[3]=T*C+b*P+S*w+E*D,s[7]=T*L+b*g+S*I+E*k,s[11]=T*U+b*m+S*x+E*O,s[15]=T*A+b*M+S*R+E*V,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],v=e[3],y=e[7],_=e[11],p=e[15];return v*(+s*l*f-r*c*f-s*a*h+i*c*h+r*a*d-i*l*d)+y*(+t*l*d-t*c*h+s*o*h-r*o*d+r*c*u-s*l*u)+_*(+t*c*f-t*a*d-s*o*f+i*o*d+s*a*u-i*c*u)+p*(-r*a*u-t*l*f+t*a*h+r*o*f-i*o*h+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],v=e[12],y=e[13],_=e[14],p=e[15],T=f*_*c-y*h*c+y*l*d-a*_*d-f*l*p+a*h*p,b=v*h*c-u*_*c-v*l*d+o*_*d+u*l*p-o*h*p,S=u*y*c-v*f*c+v*a*d-o*y*d-u*a*p+o*f*p,E=v*f*l-u*y*l-v*a*h+o*y*h+u*a*_-o*f*_,C=t*T+i*b+r*S+s*E;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/C;return e[0]=T*L,e[1]=(y*h*s-f*_*s-y*r*d+i*_*d+f*r*p-i*h*p)*L,e[2]=(a*_*s-y*l*s+y*r*c-i*_*c-a*r*p+i*l*p)*L,e[3]=(f*l*s-a*h*s-f*r*c+i*h*c+a*r*d-i*l*d)*L,e[4]=b*L,e[5]=(u*_*s-v*h*s+v*r*d-t*_*d-u*r*p+t*h*p)*L,e[6]=(v*l*s-o*_*s-v*r*c+t*_*c+o*r*p-t*l*p)*L,e[7]=(o*h*s-u*l*s+u*r*c-t*h*c-o*r*d+t*l*d)*L,e[8]=S*L,e[9]=(v*f*s-u*y*s-v*i*d+t*y*d+u*i*p-t*f*p)*L,e[10]=(o*y*s-v*a*s+v*i*c-t*y*c-o*i*p+t*a*p)*L,e[11]=(u*a*s-o*f*s-u*i*c+t*f*c+o*i*d-t*a*d)*L,e[12]=E*L,e[13]=(u*y*r-v*f*r+v*i*h-t*y*h-u*i*_+t*f*_)*L,e[14]=(v*a*r-o*y*r-v*i*l+t*y*l+o*i*_-t*a*_)*L,e[15]=(o*f*r-u*a*r+u*i*l-t*f*l-o*i*h+t*a*h)*L,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,h=s*c,d=s*u,v=s*f,y=o*u,_=o*f,p=a*f,T=l*c,b=l*u,S=l*f,E=i.x,C=i.y,L=i.z;return r[0]=(1-(y+p))*E,r[1]=(d+S)*E,r[2]=(v-b)*E,r[3]=0,r[4]=(d-S)*C,r[5]=(1-(h+p))*C,r[6]=(_+T)*C,r[7]=0,r[8]=(v+b)*L,r[9]=(_-T)*L,r[10]=(1-(h+y))*L,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=is.set(r[0],r[1],r[2]).length();const o=is.set(r[4],r[5],r[6]).length(),a=is.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Hn.copy(this);const c=1/s,u=1/o,f=1/a;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=u,Hn.elements[5]*=u,Hn.elements[6]*=u,Hn.elements[8]*=f,Hn.elements[9]*=f,Hn.elements[10]*=f,t.setFromRotationMatrix(Hn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=_i,l=!1){const c=this.elements,u=2*s/(t-e),f=2*s/(i-r),h=(t+e)/(t-e),d=(i+r)/(i-r);let v,y;if(l)v=s/(o-s),y=o*s/(o-s);else if(a===_i)v=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===_c)v=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=_i,l=!1){const c=this.elements,u=2/(t-e),f=2/(i-r),h=-(t+e)/(t-e),d=-(i+r)/(i-r);let v,y;if(l)v=1/(o-s),y=o/(o-s);else if(a===_i)v=-2/(o-s),y=-(o+s)/(o-s);else if(a===_c)v=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=v,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const is=new H,Hn=new je,F1=new H(0,0,0),O1=new H(1,1,1),Hi=new H,pa=new H,gn=new H,bf=new je,Sf=new At;class Ot{constructor(e=0,t=0,i=0,r=Ot.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],h=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ke(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return bf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sf.setFromEuler(this),this.setFromQuaternion(Sf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ot.DEFAULT_ORDER="XYZ";class dd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let z1=0;const Ef=new H,rs=new At,Ei=new je,ma=new H,no=new H,B1=new H,V1=new At,Tf=new H(1,0,0),wf=new H(0,1,0),Cf=new H(0,0,1),Af={type:"added"},H1={type:"removed"},ss={type:"childadded",child:null},el={type:"childremoved",child:null};class Tt extends Ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:z1++}),this.uuid=ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Tt.DEFAULT_UP.clone();const e=new H,t=new Ot,i=new At,r=new H(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new je},normalMatrix:{value:new Je}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=Tt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rs.setFromAxisAngle(e,t),this.quaternion.multiply(rs),this}rotateOnWorldAxis(e,t){return rs.setFromAxisAngle(e,t),this.quaternion.premultiply(rs),this}rotateX(e){return this.rotateOnAxis(Tf,e)}rotateY(e){return this.rotateOnAxis(wf,e)}rotateZ(e){return this.rotateOnAxis(Cf,e)}translateOnAxis(e,t){return Ef.copy(e).applyQuaternion(this.quaternion),this.position.add(Ef.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tf,e)}translateY(e){return this.translateOnAxis(wf,e)}translateZ(e){return this.translateOnAxis(Cf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ma.copy(e):ma.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),no.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(no,ma,this.up):Ei.lookAt(ma,no,this.up),this.quaternion.setFromRotationMatrix(Ei),r&&(Ei.extractRotation(r.matrixWorld),rs.setFromRotationMatrix(Ei),this.quaternion.premultiply(rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Af),ss.child=e,this.dispatchEvent(ss),ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(H1),el.child=e,this.dispatchEvent(el),el.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Af),ss.child=e,this.dispatchEvent(ss),ss.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,e,B1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,V1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),v=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),v.length>0&&(i.nodes=v)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Tt.DEFAULT_UP=new H(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Gn=new H,Ti=new H,tl=new H,wi=new H,os=new H,as=new H,Rf=new H,nl=new H,il=new H,rl=new H,sl=new _t,ol=new _t,al=new _t;class Nn{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Gn.subVectors(e,t),r.cross(Gn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Gn.subVectors(r,t),Ti.subVectors(i,t),tl.subVectors(e,t);const o=Gn.dot(Gn),a=Gn.dot(Ti),l=Gn.dot(tl),c=Ti.dot(Ti),u=Ti.dot(tl),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;const h=1/f,d=(c*l-a*u)*h,v=(o*u-a*l)*h;return s.set(1-d-v,v,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,wi.x),l.addScaledVector(o,wi.y),l.addScaledVector(a,wi.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return sl.setScalar(0),ol.setScalar(0),al.setScalar(0),sl.fromBufferAttribute(e,t),ol.fromBufferAttribute(e,i),al.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(sl,s.x),o.addScaledVector(ol,s.y),o.addScaledVector(al,s.z),o}static isFrontFacing(e,t,i,r){return Gn.subVectors(i,t),Ti.subVectors(e,t),Gn.cross(Ti).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),Gn.cross(Ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Nn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Nn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Nn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Nn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Nn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;os.subVectors(r,i),as.subVectors(s,i),nl.subVectors(e,i);const l=os.dot(nl),c=as.dot(nl);if(l<=0&&c<=0)return t.copy(i);il.subVectors(e,r);const u=os.dot(il),f=as.dot(il);if(u>=0&&f<=u)return t.copy(r);const h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(os,o);rl.subVectors(e,s);const d=os.dot(rl),v=as.dot(rl);if(v>=0&&d<=v)return t.copy(s);const y=d*c-l*v;if(y<=0&&c>=0&&v<=0)return a=c/(c-v),t.copy(i).addScaledVector(as,a);const _=u*v-d*f;if(_<=0&&f-u>=0&&d-v>=0)return Rf.subVectors(s,r),a=(f-u)/(f-u+(d-v)),t.copy(r).addScaledVector(Rf,a);const p=1/(_+y+h);return o=y*p,a=h*p,t.copy(i).addScaledVector(os,o).addScaledVector(as,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},ga={h:0,s:0,l:0};function cl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Le{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=it.workingColorSpace){if(e=wu(e,1),t=Ke(t,0,1),i=Ke(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=cl(o,s,e+1/3),this.g=cl(o,s,e),this.b=cl(o,s,e-1/3)}return it.colorSpaceToWorking(this,r),this}setStyle(e,t=Yt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yt){const i=pd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ni(e.r),this.g=Ni(e.g),this.b=Ni(e.b),this}copyLinearToSRGB(e){return this.r=Ns(e.r),this.g=Ns(e.g),this.b=Ns(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return it.workingToColorSpace(Xt.copy(this),e),Math.round(Ke(Xt.r*255,0,255))*65536+Math.round(Ke(Xt.g*255,0,255))*256+Math.round(Ke(Xt.b*255,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Xt.copy(this),t);const i=Xt.r,r=Xt.g,s=Xt.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=Yt){it.workingToColorSpace(Xt.copy(this),e);const t=Xt.r,i=Xt.g,r=Xt.b;return e!==Yt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Gi),this.setHSL(Gi.h+e,Gi.s+t,Gi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Gi),e.getHSL(ga);const i=Io(Gi.h,ga.h,t),r=Io(Gi.s,ga.s,t),s=Io(Gi.l,ga.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xt=new Le;Le.NAMES=pd;let G1=0;class ur extends Ys{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:G1++}),this.uuid=ni(),this.name="",this.type="Material",this.blending=Us,this.side=cr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ql,this.blendDst=Jl,this.blendEquation=Ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kr,this.stencilZFail=Kr,this.stencilZPass=Kr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Us&&(i.blending=this.blending),this.side!==cr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ql&&(i.blendSrc=this.blendSrc),this.blendDst!==Jl&&(i.blendDst=this.blendDst),this.blendEquation!==Ar&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Bs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Kr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Kr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Kr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Oi extends ur{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ot,this.combine=_u,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Rt=new H,_a=new me;let W1=0;class Ht{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:W1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=k0,this.updateRanges=[],this.gpuType=Kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)_a.fromBufferAttribute(this,t),_a.applyMatrix3(e),this.setXY(t,_a.x,_a.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Jn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ct(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Jn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Jn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Jn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Jn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array),r=ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array),r=ct(r,this.array),s=ct(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==k0&&(e.usage=this.usage),e}}class qs extends Ht{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class md extends Ht{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Ae extends Ht{constructor(e,t,i){super(new Float32Array(e),t,i)}}let X1=0;const Rn=new je,ll=new Tt,cs=new H,_n=new Fi,io=new Fi,Ut=new H;class Qe extends Ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:X1++}),this.uuid=ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fd(e)?md:qs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Je().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,i){return Rn.makeTranslation(e,t,i),this.applyMatrix4(Rn),this}scale(e,t,i){return Rn.makeScale(e,t,i),this.applyMatrix4(Rn),this}lookAt(e){return ll.lookAt(e),ll.updateMatrix(),this.applyMatrix4(ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cs).negate(),this.translate(cs.x,cs.y,cs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ae(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];_n.setFromBufferAttribute(s),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){const i=this.boundingSphere.center;if(_n.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];io.setFromBufferAttribute(a),this.morphTargetsRelative?(Ut.addVectors(_n.min,io.min),_n.expandByPoint(Ut),Ut.addVectors(_n.max,io.max),_n.expandByPoint(Ut)):(_n.expandByPoint(io.min),_n.expandByPoint(io.max))}_n.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Ut.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Ut));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ut.fromBufferAttribute(a,c),l&&(cs.fromBufferAttribute(e,c),Ut.add(cs)),r=Math.max(r,i.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ht(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let U=0;U<i.count;U++)a[U]=new H,l[U]=new H;const c=new H,u=new H,f=new H,h=new me,d=new me,v=new me,y=new H,_=new H;function p(U,A,P){c.fromBufferAttribute(i,U),u.fromBufferAttribute(i,A),f.fromBufferAttribute(i,P),h.fromBufferAttribute(s,U),d.fromBufferAttribute(s,A),v.fromBufferAttribute(s,P),u.sub(c),f.sub(c),d.sub(h),v.sub(h);const g=1/(d.x*v.y-v.x*d.y);isFinite(g)&&(y.copy(u).multiplyScalar(v.y).addScaledVector(f,-d.y).multiplyScalar(g),_.copy(f).multiplyScalar(d.x).addScaledVector(u,-v.x).multiplyScalar(g),a[U].add(y),a[A].add(y),a[P].add(y),l[U].add(_),l[A].add(_),l[P].add(_))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let U=0,A=T.length;U<A;++U){const P=T[U],g=P.start,m=P.count;for(let M=g,w=g+m;M<w;M+=3)p(e.getX(M+0),e.getX(M+1),e.getX(M+2))}const b=new H,S=new H,E=new H,C=new H;function L(U){E.fromBufferAttribute(r,U),C.copy(E);const A=a[U];b.copy(A),b.sub(E.multiplyScalar(E.dot(A))).normalize(),S.crossVectors(C,A);const g=S.dot(l[U])<0?-1:1;o.setXYZW(U,b.x,b.y,b.z,g)}for(let U=0,A=T.length;U<A;++U){const P=T[U],g=P.start,m=P.count;for(let M=g,w=g+m;M<w;M+=3)L(e.getX(M+0)),L(e.getX(M+1)),L(e.getX(M+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ht(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);const r=new H,s=new H,o=new H,a=new H,l=new H,c=new H,u=new H,f=new H;if(e)for(let h=0,d=e.count;h<d;h+=3){const v=e.getX(h+0),y=e.getX(h+1),_=e.getX(h+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,_),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(i,v),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,_),a.add(u),l.add(u),c.add(u),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(_,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u);let d=0,v=0;for(let y=0,_=l.length;y<_;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*u;for(let p=0;p<u;p++)h[v++]=c[d++]}return new Ht(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Qe,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){const h=c[u],d=e(h,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){const d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],f=s[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Pf=new je,vr=new Au,va=new zn,If=new H,xa=new H,ya=new H,Ma=new H,ul=new H,ba=new H,Df=new H,Sa=new H;class vt extends Tt{constructor(e=new Qe,t=new Oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){ba.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],f=s[l];u!==0&&(ul.fromBufferAttribute(f,e),o?ba.addScaledVector(ul,u):ba.addScaledVector(ul.sub(t),u))}t.add(ba)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),va.copy(i.boundingSphere),va.applyMatrix4(s),vr.copy(e.ray).recast(e.near),!(va.containsPoint(vr.origin)===!1&&(vr.intersectSphere(va,If)===null||vr.origin.distanceToSquared(If)>(e.far-e.near)**2))&&(Pf.copy(s).invert(),vr.copy(e.ray).applyMatrix4(Pf),!(i.boundingBox!==null&&vr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,vr)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,y=h.length;v<y;v++){const _=h[v],p=o[_.materialIndex],T=Math.max(_.start,d.start),b=Math.min(a.count,Math.min(_.start+_.count,d.start+d.count));for(let S=T,E=b;S<E;S+=3){const C=a.getX(S),L=a.getX(S+1),U=a.getX(S+2);r=Ea(this,p,e,i,c,u,f,C,L,U),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const v=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let _=v,p=y;_<p;_+=3){const T=a.getX(_),b=a.getX(_+1),S=a.getX(_+2);r=Ea(this,o,e,i,c,u,f,T,b,S),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,y=h.length;v<y;v++){const _=h[v],p=o[_.materialIndex],T=Math.max(_.start,d.start),b=Math.min(l.count,Math.min(_.start+_.count,d.start+d.count));for(let S=T,E=b;S<E;S+=3){const C=S,L=S+1,U=S+2;r=Ea(this,p,e,i,c,u,f,C,L,U),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const v=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let _=v,p=y;_<p;_+=3){const T=_,b=_+1,S=_+2;r=Ea(this,o,e,i,c,u,f,T,b,S),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}}function $1(n,e,t,i,r,s,o,a){let l;if(e.side===nn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===cr,a),l===null)return null;Sa.copy(a),Sa.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Sa);return c<t.near||c>t.far?null:{distance:c,point:Sa.clone(),object:n}}function Ea(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,xa),n.getVertexPosition(l,ya),n.getVertexPosition(c,Ma);const u=$1(n,e,t,i,xa,ya,Ma,Df);if(u){const f=new H;Nn.getBarycoord(Df,xa,ya,Ma,f),r&&(u.uv=Nn.getInterpolatedAttribute(r,a,l,c,f,new me)),s&&(u.uv1=Nn.getInterpolatedAttribute(s,a,l,c,f,new me)),o&&(u.normal=Nn.getInterpolatedAttribute(o,a,l,c,f,new H),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new H,materialIndex:0};Nn.getNormal(xa,ya,Ma,h.normal),u.face=h,u.barycoord=f}return u}class fr extends Qe{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],f=[];let h=0,d=0;v("z","y","x",-1,-1,i,t,e,o,s,0),v("z","y","x",1,-1,i,t,-e,o,s,1),v("x","z","y",1,1,e,i,t,r,o,2),v("x","z","y",1,-1,e,i,-t,r,o,3),v("x","y","z",1,-1,e,t,i,r,s,4),v("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ae(c,3)),this.setAttribute("normal",new Ae(u,3)),this.setAttribute("uv",new Ae(f,2));function v(y,_,p,T,b,S,E,C,L,U,A){const P=S/L,g=E/U,m=S/2,M=E/2,w=C/2,I=L+1,x=U+1;let R=0,D=0;const k=new H;for(let O=0;O<x;O++){const V=O*g-M;for(let W=0;W<I;W++){const K=W*P-m;k[y]=K*T,k[_]=V*b,k[p]=w,c.push(k.x,k.y,k.z),k[y]=0,k[_]=0,k[p]=C>0?1:-1,u.push(k.x,k.y,k.z),f.push(W/L),f.push(1-O/U),R+=1}}for(let O=0;O<U;O++)for(let V=0;V<L;V++){const W=h+V+I*O,K=h+V+I*(O+1),ue=h+(V+1)+I*(O+1),$=h+(V+1)+I*O;l.push(W,K,$),l.push(K,ue,$),D+=6}a.addGroup(d,D,A),d+=D,h+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ws(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function en(n){const e={};for(let t=0;t<n.length;t++){const i=Ws(n[t]);for(const r in i)e[r]=i[r]}return e}function j1(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function gd(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const Y1={clone:Ws,merge:en};var q1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,J1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class dn extends ur{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=q1,this.fragmentShader=J1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ws(e.uniforms),this.uniformsGroups=j1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class _d extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Wi=new H,Lf=new me,Uf=new me;class un extends _d{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=zo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Po*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zo*2*Math.atan(Math.tan(Po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z)}getViewSize(e,t){return this.getViewBounds(e,Lf,Uf),t.subVectors(Uf,Lf)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Po*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ls=-90,us=1;class Z1 extends Tt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new un(ls,us,e,t);r.layers=this.layers,this.add(r);const s=new un(ls,us,e,t);s.layers=this.layers,this.add(s);const o=new un(ls,us,e,t);o.layers=this.layers,this.add(o);const a=new un(ls,us,e,t);a.layers=this.layers,this.add(a);const l=new un(ls,us,e,t);l.layers=this.layers,this.add(l);const c=new un(ls,us,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===_i)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_c)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class vd extends Jt{constructor(e=[],t=Vs,i,r,s,o,a,l,c,u){super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class K1 extends zr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new vd(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new fr(5,5,5),s=new dn({name:"CubemapFromEquirect",uniforms:Ws(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:nn,blending:nr});s.uniforms.tEquirect.value=t;const o=new vt(r,s),a=t.minFilter;return t.minFilter===Dr&&(t.minFilter=Zn),new Z1(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}class Vt extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Q1={type:"move"};class fl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const y of e.hand.values()){const _=t.getJointPose(y,i),p=this._getHandJoint(c,y);_!==null&&(p.matrix.fromArray(_.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=_.radius),p.visible=_!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,v=.005;c.inputState.pinching&&h>d+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Q1)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Vt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Ru{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Le(e),this.density=t}clone(){return new Ru(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class F0 extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ot,this.environmentIntensity=1,this.environmentRotation=new Ot,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class xd{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=k0,this.updateRanges=[],this.version=0,this.uuid=ni()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Qt=new H;class Vo{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Jn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ct(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Jn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Jn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Jn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Jn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array),r=ct(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array),r=ct(r,this.array),s=ct(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Ht(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Vo(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class yd extends ur{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let fs;const ro=new H,hs=new H,ds=new H,ps=new me,so=new me,Md=new je,Ta=new H,oo=new H,wa=new H,Nf=new me,hl=new me,kf=new me;class eg extends Tt{constructor(e=new yd){if(super(),this.isSprite=!0,this.type="Sprite",fs===void 0){fs=new Qe;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new xd(t,5);fs.setIndex([0,1,2,0,2,3]),fs.setAttribute("position",new Vo(i,3,0,!1)),fs.setAttribute("uv",new Vo(i,2,3,!1))}this.geometry=fs,this.material=e,this.center=new me(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),hs.setFromMatrixScale(this.matrixWorld),Md.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ds.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&hs.multiplyScalar(-ds.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;Ca(Ta.set(-.5,-.5,0),ds,o,hs,r,s),Ca(oo.set(.5,-.5,0),ds,o,hs,r,s),Ca(wa.set(.5,.5,0),ds,o,hs,r,s),Nf.set(0,0),hl.set(1,0),kf.set(1,1);let a=e.ray.intersectTriangle(Ta,oo,wa,!1,ro);if(a===null&&(Ca(oo.set(-.5,.5,0),ds,o,hs,r,s),hl.set(0,1),a=e.ray.intersectTriangle(Ta,wa,oo,!1,ro),a===null))return;const l=e.ray.origin.distanceTo(ro);l<e.near||l>e.far||t.push({distance:l,point:ro.clone(),uv:Nn.getInterpolation(ro,Ta,oo,wa,Nf,hl,kf,new me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Ca(n,e,t,i,r,s){ps.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(so.x=s*ps.x-r*ps.y,so.y=r*ps.x+s*ps.y):so.copy(ps),n.copy(e),n.x+=so.x,n.y+=so.y,n.applyMatrix4(Md)}const Ff=new H,Of=new _t,zf=new _t,tg=new H,Bf=new je,Aa=new H,dl=new zn,Vf=new je,pl=new Au;class Uc extends vt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=pf,this.bindMatrix=new je,this.bindMatrixInverse=new je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Fi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Aa),this.boundingBox.expandByPoint(Aa)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new zn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Aa),this.boundingSphere.expandByPoint(Aa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dl.copy(this.boundingSphere),dl.applyMatrix4(r),e.ray.intersectsSphere(dl)!==!1&&(Vf.copy(r).invert(),pl.copy(e.ray).applyMatrix4(Vf),!(this.boundingBox!==null&&pl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,pl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new _t,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===pf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===e1?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const i=this.skeleton,r=this.geometry;Of.fromBufferAttribute(r.attributes.skinIndex,e),zf.fromBufferAttribute(r.attributes.skinWeight,e),Ff.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const o=zf.getComponent(s);if(o!==0){const a=Of.getComponent(s);Bf.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(tg.copy(Ff).applyMatrix4(Bf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class ea extends Tt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class bd extends Jt{constructor(e=null,t=1,i=1,r,s,o,a,l,c=Sn,u=Sn,f,h){super(null,o,a,l,c,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Hf=new je,ng=new je;class Js{constructor(e=[],t=[]){this.uuid=ni(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const i=new je;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){const a=e[s]?e[s].matrixWorld:ng;Hf.multiplyMatrices(a,t[s]),Hf.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new Js(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const i=new bd(t,e,e,Fn,Kn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){const r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){const s=e.bones[i];let o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new ea),this.bones.push(o),this.boneInverses.push(new je().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,i=this.boneInverses;for(let r=0,s=t.length;r<s;r++){const o=t[r];e.bones.push(o.uuid);const a=i[r];e.boneInverses.push(a.toArray())}return e}}class Ho extends Ht{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ms=new je,Gf=new je,Ra=[],Wf=new Fi,ig=new je,ao=new vt,co=new zn;class Go extends vt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ho(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,ig)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ms),Wf.copy(e.boundingBox).applyMatrix4(ms),this.boundingBox.union(Wf)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ms),co.copy(e.boundingSphere).applyMatrix4(ms),this.boundingSphere.union(co)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(ao.geometry=this.geometry,ao.material=this.material,ao.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),co.copy(this.boundingSphere),co.applyMatrix4(i),e.ray.intersectsSphere(co)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ms),Gf.multiplyMatrices(i,ms),ao.matrixWorld=Gf,ao.raycast(e,Ra);for(let o=0,a=Ra.length;o<a;o++){const l=Ra[o];l.instanceId=s,l.object=this,t.push(l)}Ra.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ho(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new bd(new Float32Array(r*this.count),r,this.count,Mu,Kn));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ml=new H,rg=new H,sg=new Je;class wr{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=ml.subVectors(i,t).cross(rg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(ml),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||sg.getNormalMatrix(e),r=this.coplanarPoint(ml).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const xr=new zn,og=new me(.5,.5),Pa=new H;class Pu{constructor(e=new wr,t=new wr,i=new wr,r=new wr,s=new wr,o=new wr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=_i,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],f=s[5],h=s[6],d=s[7],v=s[8],y=s[9],_=s[10],p=s[11],T=s[12],b=s[13],S=s[14],E=s[15];if(r[0].setComponents(c-o,d-u,p-v,E-T).normalize(),r[1].setComponents(c+o,d+u,p+v,E+T).normalize(),r[2].setComponents(c+a,d+f,p+y,E+b).normalize(),r[3].setComponents(c-a,d-f,p-y,E-b).normalize(),i)r[4].setComponents(l,h,_,S).normalize(),r[5].setComponents(c-l,d-h,p-_,E-S).normalize();else if(r[4].setComponents(c-l,d-h,p-_,E-S).normalize(),t===_i)r[5].setComponents(c+l,d+h,p+_,E+S).normalize();else if(t===_c)r[5].setComponents(l,h,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xr)}intersectsSprite(e){xr.center.set(0,0,0);const t=og.distanceTo(e.center);return xr.radius=.7071067811865476+t,xr.applyMatrix4(e.matrixWorld),this.intersectsSphere(xr)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Pa.x=r.normal.x>0?e.max.x:e.min.x,Pa.y=r.normal.y>0?e.max.y:e.min.y,Pa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Pa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Sd extends ur{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const xc=new H,yc=new H,Xf=new je,lo=new Au,Ia=new zn,gl=new H,$f=new H;class ag extends Tt{constructor(e=new Qe,t=new Sd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)xc.fromBufferAttribute(t,r-1),yc.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=xc.distanceTo(yc);e.setAttribute("lineDistance",new Ae(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ia.copy(i.boundingSphere),Ia.applyMatrix4(r),Ia.radius+=s,e.ray.intersectsSphere(Ia)===!1)return;Xf.copy(r).invert(),lo.copy(e.ray).applyMatrix4(Xf);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){const d=Math.max(0,o.start),v=Math.min(u.count,o.start+o.count);for(let y=d,_=v-1;y<_;y+=c){const p=u.getX(y),T=u.getX(y+1),b=Da(this,e,lo,l,p,T,y);b&&t.push(b)}if(this.isLineLoop){const y=u.getX(v-1),_=u.getX(d),p=Da(this,e,lo,l,y,_,v-1);p&&t.push(p)}}else{const d=Math.max(0,o.start),v=Math.min(h.count,o.start+o.count);for(let y=d,_=v-1;y<_;y+=c){const p=Da(this,e,lo,l,y,y+1,y);p&&t.push(p)}if(this.isLineLoop){const y=Da(this,e,lo,l,v-1,d,v-1);y&&t.push(y)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Da(n,e,t,i,r,s,o){const a=n.geometry.attributes.position;if(xc.fromBufferAttribute(a,r),yc.fromBufferAttribute(a,s),t.distanceSqToSegment(xc,yc,gl,$f)>i)return;gl.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(gl);if(!(c<e.near||c>e.far))return{distance:c,point:$f.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}class Nc extends Jt{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ed extends Jt{constructor(e,t,i=Or,r,s,o,a=Sn,l=Sn,c,u=Fo,f=1){if(u!==Fo&&u!==Oo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:f};super(h,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Td extends Jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Iu extends Qe{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],c=new H,u=new me;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){const d=i+f/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new Ae(o,3)),this.setAttribute("normal",new Ae(a,3)),this.setAttribute("uv",new Ae(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Iu(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ii extends Qe{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],f=[],h=[],d=[];let v=0;const y=[],_=i/2;let p=0;T(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Ae(f,3)),this.setAttribute("normal",new Ae(h,3)),this.setAttribute("uv",new Ae(d,2));function T(){const S=new H,E=new H;let C=0;const L=(t-e)/i;for(let U=0;U<=s;U++){const A=[],P=U/s,g=P*(t-e)+e;for(let m=0;m<=r;m++){const M=m/r,w=M*l+a,I=Math.sin(w),x=Math.cos(w);E.x=g*I,E.y=-P*i+_,E.z=g*x,f.push(E.x,E.y,E.z),S.set(I,L,x).normalize(),h.push(S.x,S.y,S.z),d.push(M,1-P),A.push(v++)}y.push(A)}for(let U=0;U<r;U++)for(let A=0;A<s;A++){const P=y[A][U],g=y[A+1][U],m=y[A+1][U+1],M=y[A][U+1];(e>0||A!==0)&&(u.push(P,g,M),C+=3),(t>0||A!==s-1)&&(u.push(g,m,M),C+=3)}c.addGroup(p,C,0),p+=C}function b(S){const E=v,C=new me,L=new H;let U=0;const A=S===!0?e:t,P=S===!0?1:-1;for(let m=1;m<=r;m++)f.push(0,_*P,0),h.push(0,P,0),d.push(.5,.5),v++;const g=v;for(let m=0;m<=r;m++){const w=m/r*l+a,I=Math.cos(w),x=Math.sin(w);L.x=A*x,L.y=_*P,L.z=A*I,f.push(L.x,L.y,L.z),h.push(0,P,0),C.x=I*.5+.5,C.y=x*.5*P+.5,d.push(C.x,C.y),v++}for(let m=0;m<r;m++){const M=E+m,w=g+m;S===!0?u.push(w,w+1,M):u.push(w+1,w,M),U+=3}c.addGroup(p,U,S===!0?1:2),p+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ii(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class kc extends Qe{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),c(i),u(),this.setAttribute("position",new Ae(s,3)),this.setAttribute("normal",new Ae(s.slice(),3)),this.setAttribute("uv",new Ae(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(T){const b=new H,S=new H,E=new H;for(let C=0;C<t.length;C+=3)d(t[C+0],b),d(t[C+1],S),d(t[C+2],E),l(b,S,E,T)}function l(T,b,S,E){const C=E+1,L=[];for(let U=0;U<=C;U++){L[U]=[];const A=T.clone().lerp(S,U/C),P=b.clone().lerp(S,U/C),g=C-U;for(let m=0;m<=g;m++)m===0&&U===C?L[U][m]=A:L[U][m]=A.clone().lerp(P,m/g)}for(let U=0;U<C;U++)for(let A=0;A<2*(C-U)-1;A++){const P=Math.floor(A/2);A%2===0?(h(L[U][P+1]),h(L[U+1][P]),h(L[U][P])):(h(L[U][P+1]),h(L[U+1][P+1]),h(L[U+1][P]))}}function c(T){const b=new H;for(let S=0;S<s.length;S+=3)b.x=s[S+0],b.y=s[S+1],b.z=s[S+2],b.normalize().multiplyScalar(T),s[S+0]=b.x,s[S+1]=b.y,s[S+2]=b.z}function u(){const T=new H;for(let b=0;b<s.length;b+=3){T.x=s[b+0],T.y=s[b+1],T.z=s[b+2];const S=_(T)/2/Math.PI+.5,E=p(T)/Math.PI+.5;o.push(S,1-E)}v(),f()}function f(){for(let T=0;T<o.length;T+=6){const b=o[T+0],S=o[T+2],E=o[T+4],C=Math.max(b,S,E),L=Math.min(b,S,E);C>.9&&L<.1&&(b<.2&&(o[T+0]+=1),S<.2&&(o[T+2]+=1),E<.2&&(o[T+4]+=1))}}function h(T){s.push(T.x,T.y,T.z)}function d(T,b){const S=T*3;b.x=e[S+0],b.y=e[S+1],b.z=e[S+2]}function v(){const T=new H,b=new H,S=new H,E=new H,C=new me,L=new me,U=new me;for(let A=0,P=0;A<s.length;A+=9,P+=6){T.set(s[A+0],s[A+1],s[A+2]),b.set(s[A+3],s[A+4],s[A+5]),S.set(s[A+6],s[A+7],s[A+8]),C.set(o[P+0],o[P+1]),L.set(o[P+2],o[P+3]),U.set(o[P+4],o[P+5]),E.copy(T).add(b).add(S).divideScalar(3);const g=_(E);y(C,P+0,T,g),y(L,P+2,b,g),y(U,P+4,S,g)}}function y(T,b,S,E){E<0&&T.x===1&&(o[b]=T.x-1),S.x===0&&S.z===0&&(o[b]=E/2/Math.PI+.5)}function _(T){return Math.atan2(T.z,-T.x)}function p(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kc(e.vertices,e.indices,e.radius,e.details)}}class yi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const u=i[r],h=i[r+1]-u,d=(o-u)/h;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new me:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new H,r=[],s=[],o=[],a=new H,l=new je;for(let d=0;d<=e;d++){const v=d/e;r[d]=this.getTangentAt(v,new H)}s[0]=new H,o[0]=new H;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),f=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),h<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();const v=Math.acos(Ke(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,v))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(Ke(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let v=1;v<=e;v++)s[v].applyMatrix4(l.makeRotationAxis(r[v],d*v)),o[v].crossVectors(r[v],s[v])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Du extends yi{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new me){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class cg extends Du{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Lu(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let h=(o-s)/c-(a-s)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+f)+(l-a)/f;h*=u,d*=u,r(o,a,h,d)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const La=new H,_l=new Lu,vl=new Lu,xl=new Lu;class Uu extends yi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new H){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(La.subVectors(r[0],r[1]).add(r[0]),c=La);const f=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(La.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=La),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(f),d),y=Math.pow(f.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(u),d);y<1e-4&&(y=1),v<1e-4&&(v=y),_<1e-4&&(_=y),_l.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,v,y,_),vl.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,v,y,_),xl.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,v,y,_)}else this.curveType==="catmullrom"&&(_l.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),vl.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),xl.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return i.set(_l.calc(l),vl.calc(l),xl.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new H().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function jf(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function lg(n,e){const t=1-n;return t*t*e}function ug(n,e){return 2*(1-n)*n*e}function fg(n,e){return n*n*e}function Do(n,e,t,i){return lg(n,e)+ug(n,t)+fg(n,i)}function hg(n,e){const t=1-n;return t*t*t*e}function dg(n,e){const t=1-n;return 3*t*t*n*e}function pg(n,e){return 3*(1-n)*n*n*e}function mg(n,e){return n*n*n*e}function Lo(n,e,t,i,r){return hg(n,e)+dg(n,t)+pg(n,i)+mg(n,r)}class wd extends yi{constructor(e=new me,t=new me,i=new me,r=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new me){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Lo(e,r.x,s.x,o.x,a.x),Lo(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class gg extends yi{constructor(e=new H,t=new H,i=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new H){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Lo(e,r.x,s.x,o.x,a.x),Lo(e,r.y,s.y,o.y,a.y),Lo(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Cd extends yi{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class _g extends yi{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ad extends yi{constructor(e=new me,t=new me,i=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new me){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Do(e,r.x,s.x,o.x),Do(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Rd extends yi{constructor(e=new H,t=new H,i=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new H){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Do(e,r.x,s.x,o.x),Do(e,r.y,s.y,o.y),Do(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Pd extends yi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return i.set(jf(a,l.x,c.x,u.x,f.x),jf(a,l.y,c.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new me().fromArray(r))}return this}}var Mc=Object.freeze({__proto__:null,ArcCurve:cg,CatmullRomCurve3:Uu,CubicBezierCurve:wd,CubicBezierCurve3:gg,EllipseCurve:Du,LineCurve:Cd,LineCurve3:_g,QuadraticBezierCurve:Ad,QuadraticBezierCurve3:Rd,SplineCurve:Pd});class vg extends yi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Mc[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new Mc[r.type]().fromJSON(r))}return this}}class Yf extends vg{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Cd(this.currentPoint.clone(),new me(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new Ad(this.currentPoint.clone(),new me(e,t),new me(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new wd(this.currentPoint.clone(),new me(e,t),new me(i,r),new me(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Pd(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const c=new Du(e,t,i,r,s,o,a,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Fc extends Yf{constructor(e){super(e),this.uuid=ni(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new Yf().fromJSON(r))}return this}}function xg(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=Id(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=Eg(n,e,s,t)),n.length>80*t){a=1/0,l=1/0;let u=-1/0,f=-1/0;for(let h=t;h<r;h+=t){const d=n[h],v=n[h+1];d<a&&(a=d),v<l&&(l=v),d>u&&(u=d),v>f&&(f=v)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return Wo(s,o,t,a,l,c,0),o}function Id(n,e,t,i,r){let s;if(r===Ng(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=qf(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=qf(o/i|0,n[o],n[o+1],s);return s&&Xs(s,s.next)&&($o(s),s=s.next),s}function Br(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Xs(t,t.next)||bt(t.prev,t,t.next)===0)){if($o(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Wo(n,e,t,i,r,s,o){if(!n)return;!o&&s&&Rg(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(s?Mg(n,i,r,s):yg(n)){e.push(l.i,n.i,c.i),$o(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=bg(Br(n),e),Wo(n,e,t,i,r,s,2)):o===2&&Sg(n,e,t,i,r,s):Wo(Br(n),e,t,i,r,s,1);break}}}function yg(n){const e=n.prev,t=n,i=n.next;if(bt(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=Math.min(r,s,o),f=Math.min(a,l,c),h=Math.max(r,s,o),d=Math.max(a,l,c);let v=i.next;for(;v!==e;){if(v.x>=u&&v.x<=h&&v.y>=f&&v.y<=d&&Eo(r,a,s,l,o,c,v.x,v.y)&&bt(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Mg(n,e,t,i){const r=n.prev,s=n,o=n.next;if(bt(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,u=r.y,f=s.y,h=o.y,d=Math.min(a,l,c),v=Math.min(u,f,h),y=Math.max(a,l,c),_=Math.max(u,f,h),p=O0(d,v,e,t,i),T=O0(y,_,e,t,i);let b=n.prevZ,S=n.nextZ;for(;b&&b.z>=p&&S&&S.z<=T;){if(b.x>=d&&b.x<=y&&b.y>=v&&b.y<=_&&b!==r&&b!==o&&Eo(a,u,l,f,c,h,b.x,b.y)&&bt(b.prev,b,b.next)>=0||(b=b.prevZ,S.x>=d&&S.x<=y&&S.y>=v&&S.y<=_&&S!==r&&S!==o&&Eo(a,u,l,f,c,h,S.x,S.y)&&bt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;b&&b.z>=p;){if(b.x>=d&&b.x<=y&&b.y>=v&&b.y<=_&&b!==r&&b!==o&&Eo(a,u,l,f,c,h,b.x,b.y)&&bt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;S&&S.z<=T;){if(S.x>=d&&S.x<=y&&S.y>=v&&S.y<=_&&S!==r&&S!==o&&Eo(a,u,l,f,c,h,S.x,S.y)&&bt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function bg(n,e){let t=n;do{const i=t.prev,r=t.next.next;!Xs(i,r)&&Ld(i,t,t.next,r)&&Xo(i,r)&&Xo(r,i)&&(e.push(i.i,t.i,r.i),$o(t),$o(t.next),t=n=r),t=t.next}while(t!==n);return Br(t)}function Sg(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Dg(o,a)){let l=Ud(o,a);o=Br(o,o.next),l=Br(l,l.next),Wo(o,e,t,i,r,s,0),Wo(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function Eg(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,c=Id(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(Ig(c))}r.sort(Tg);for(let s=0;s<r.length;s++)t=wg(r[s],t);return t}function Tg(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function wg(n,e){const t=Cg(n,e);if(!t)return e;const i=Ud(t,n);return Br(i,i.next),Br(t,t.next)}function Cg(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(Xs(n,t))return t;do{if(Xs(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Dd(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){const f=Math.abs(r-t.y)/(i-t.x);Xo(t,n)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&Ag(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function Ag(n,e){return bt(n.prev,n,e.prev)<0&&bt(e.next,n,n.next)<0}function Rg(n,e,t,i){let r=n;do r.z===0&&(r.z=O0(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Pg(r)}function Pg(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function O0(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Ig(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Dd(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function Eo(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&Dd(n,e,t,i,r,s,o,a)}function Dg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Lg(n,e)&&(Xo(n,e)&&Xo(e,n)&&Ug(n,e)&&(bt(n.prev,n,e.prev)||bt(n,e.prev,e))||Xs(n,e)&&bt(n.prev,n,n.next)>0&&bt(e.prev,e,e.next)>0)}function bt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Xs(n,e){return n.x===e.x&&n.y===e.y}function Ld(n,e,t,i){const r=Na(bt(n,e,t)),s=Na(bt(n,e,i)),o=Na(bt(t,i,n)),a=Na(bt(t,i,e));return!!(r!==s&&o!==a||r===0&&Ua(n,t,e)||s===0&&Ua(n,i,e)||o===0&&Ua(t,n,i)||a===0&&Ua(t,e,i))}function Ua(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Na(n){return n>0?1:n<0?-1:0}function Lg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Ld(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Xo(n,e){return bt(n.prev,n,n.next)<0?bt(n,e,n.next)>=0&&bt(n,n.prev,e)>=0:bt(n,e,n.prev)<0||bt(n,n.next,e)<0}function Ug(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Ud(n,e){const t=z0(n.i,n.x,n.y),i=z0(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function qf(n,e,t,i){const r=z0(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function $o(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function z0(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ng(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class kg{static triangulate(e,t,i=2){return xg(e,t,i)}}class Rs{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return Rs.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];Jf(e),Zf(i,e);let o=e.length;t.forEach(Jf);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Zf(i,t[l]);const a=kg.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Jf(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Zf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class ta extends Qe{constructor(e=new Fc([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new Ae(r,3)),this.setAttribute("uv",new Ae(s,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:d-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,_=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,T=t.UVGenerator!==void 0?t.UVGenerator:Fg;let b,S=!1,E,C,L,U;p&&(b=p.getSpacedPoints(u),S=!0,h=!1,E=p.computeFrenetFrames(u,!1),C=new H,L=new H,U=new H),h||(_=0,d=0,v=0,y=0);const A=a.extractPoints(c);let P=A.shape;const g=A.holes;if(!Rs.isClockWise(P)){P=P.reverse();for(let te=0,ce=g.length;te<ce;te++){const Q=g[te];Rs.isClockWise(Q)&&(g[te]=Q.reverse())}}function M(te){const Q=10000000000000001e-36;let se=te[0];for(let xe=1;xe<=te.length;xe++){const de=xe%te.length,ye=te[de],Be=ye.x-se.x,Ge=ye.y-se.y,B=Be*Be+Ge*Ge,N=Math.max(Math.abs(ye.x),Math.abs(ye.y),Math.abs(se.x),Math.abs(se.y)),Z=Q*N*N;if(B<=Z){te.splice(de,1),xe--;continue}se=ye}}M(P),g.forEach(M);const w=g.length,I=P;for(let te=0;te<w;te++){const ce=g[te];P=P.concat(ce)}function x(te,ce,Q){return ce||console.error("THREE.ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(ce,Q)}const R=P.length;function D(te,ce,Q){let se,xe,de;const ye=te.x-ce.x,Be=te.y-ce.y,Ge=Q.x-te.x,B=Q.y-te.y,N=ye*ye+Be*Be,Z=ye*B-Be*Ge;if(Math.abs(Z)>Number.EPSILON){const re=Math.sqrt(N),pe=Math.sqrt(Ge*Ge+B*B),oe=ce.x-Be/re,Oe=ce.y+ye/re,be=Q.x-B/pe,Ne=Q.y+Ge/pe,ke=((be-oe)*B-(Ne-Oe)*Ge)/(ye*B-Be*Ge);se=oe+ye*ke-te.x,xe=Oe+Be*ke-te.y;const ge=se*se+xe*xe;if(ge<=2)return new me(se,xe);de=Math.sqrt(ge/2)}else{let re=!1;ye>Number.EPSILON?Ge>Number.EPSILON&&(re=!0):ye<-Number.EPSILON?Ge<-Number.EPSILON&&(re=!0):Math.sign(Be)===Math.sign(B)&&(re=!0),re?(se=-Be,xe=ye,de=Math.sqrt(N)):(se=ye,xe=Be,de=Math.sqrt(N/2))}return new me(se/de,xe/de)}const k=[];for(let te=0,ce=I.length,Q=ce-1,se=te+1;te<ce;te++,Q++,se++)Q===ce&&(Q=0),se===ce&&(se=0),k[te]=D(I[te],I[Q],I[se]);const O=[];let V,W=k.concat();for(let te=0,ce=w;te<ce;te++){const Q=g[te];V=[];for(let se=0,xe=Q.length,de=xe-1,ye=se+1;se<xe;se++,de++,ye++)de===xe&&(de=0),ye===xe&&(ye=0),V[se]=D(Q[se],Q[de],Q[ye]);O.push(V),W=W.concat(V)}let K;if(_===0)K=Rs.triangulateShape(I,g);else{const te=[],ce=[];for(let Q=0;Q<_;Q++){const se=Q/_,xe=d*Math.cos(se*Math.PI/2),de=v*Math.sin(se*Math.PI/2)+y;for(let ye=0,Be=I.length;ye<Be;ye++){const Ge=x(I[ye],k[ye],de);ae(Ge.x,Ge.y,-xe),se===0&&te.push(Ge)}for(let ye=0,Be=w;ye<Be;ye++){const Ge=g[ye];V=O[ye];const B=[];for(let N=0,Z=Ge.length;N<Z;N++){const re=x(Ge[N],V[N],de);ae(re.x,re.y,-xe),se===0&&B.push(re)}se===0&&ce.push(B)}}K=Rs.triangulateShape(te,ce)}const ue=K.length,$=v+y;for(let te=0;te<R;te++){const ce=h?x(P[te],W[te],$):P[te];S?(L.copy(E.normals[0]).multiplyScalar(ce.x),C.copy(E.binormals[0]).multiplyScalar(ce.y),U.copy(b[0]).add(L).add(C),ae(U.x,U.y,U.z)):ae(ce.x,ce.y,0)}for(let te=1;te<=u;te++)for(let ce=0;ce<R;ce++){const Q=h?x(P[ce],W[ce],$):P[ce];S?(L.copy(E.normals[te]).multiplyScalar(Q.x),C.copy(E.binormals[te]).multiplyScalar(Q.y),U.copy(b[te]).add(L).add(C),ae(U.x,U.y,U.z)):ae(Q.x,Q.y,f/u*te)}for(let te=_-1;te>=0;te--){const ce=te/_,Q=d*Math.cos(ce*Math.PI/2),se=v*Math.sin(ce*Math.PI/2)+y;for(let xe=0,de=I.length;xe<de;xe++){const ye=x(I[xe],k[xe],se);ae(ye.x,ye.y,f+Q)}for(let xe=0,de=g.length;xe<de;xe++){const ye=g[xe];V=O[xe];for(let Be=0,Ge=ye.length;Be<Ge;Be++){const B=x(ye[Be],V[Be],se);S?ae(B.x,B.y+b[u-1].y,b[u-1].x+Q):ae(B.x,B.y,f+Q)}}}G(),q();function G(){const te=r.length/3;if(h){let ce=0,Q=R*ce;for(let se=0;se<ue;se++){const xe=K[se];fe(xe[2]+Q,xe[1]+Q,xe[0]+Q)}ce=u+_*2,Q=R*ce;for(let se=0;se<ue;se++){const xe=K[se];fe(xe[0]+Q,xe[1]+Q,xe[2]+Q)}}else{for(let ce=0;ce<ue;ce++){const Q=K[ce];fe(Q[2],Q[1],Q[0])}for(let ce=0;ce<ue;ce++){const Q=K[ce];fe(Q[0]+R*u,Q[1]+R*u,Q[2]+R*u)}}i.addGroup(te,r.length/3-te,0)}function q(){const te=r.length/3;let ce=0;X(I,ce),ce+=I.length;for(let Q=0,se=g.length;Q<se;Q++){const xe=g[Q];X(xe,ce),ce+=xe.length}i.addGroup(te,r.length/3-te,1)}function X(te,ce){let Q=te.length;for(;--Q>=0;){const se=Q;let xe=Q-1;xe<0&&(xe=te.length-1);for(let de=0,ye=u+_*2;de<ye;de++){const Be=R*de,Ge=R*(de+1),B=ce+se+Be,N=ce+xe+Be,Z=ce+xe+Ge,re=ce+se+Ge;Pe(B,N,Z,re)}}}function ae(te,ce,Q){l.push(te),l.push(ce),l.push(Q)}function fe(te,ce,Q){le(te),le(ce),le(Q);const se=r.length/3,xe=T.generateTopUV(i,r,se-3,se-2,se-1);z(xe[0]),z(xe[1]),z(xe[2])}function Pe(te,ce,Q,se){le(te),le(ce),le(se),le(ce),le(Q),le(se);const xe=r.length/3,de=T.generateSideWallUV(i,r,xe-6,xe-3,xe-2,xe-1);z(de[0]),z(de[1]),z(de[3]),z(de[1]),z(de[2]),z(de[3])}function le(te){r.push(l[te*3+0]),r.push(l[te*3+1]),r.push(l[te*3+2])}function z(te){s.push(te.x),s.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Og(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Mc[r.type]().fromJSON(r)),new ta(i,e.options)}}const Fg={generateTopUV:function(n,e,t,i,r){const s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[r*3],u=e[r*3+1];return[new me(s,o),new me(a,l),new me(c,u)]},generateSideWallUV:function(n,e,t,i,r,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],f=e[i*3+2],h=e[r*3],d=e[r*3+1],v=e[r*3+2],y=e[s*3],_=e[s*3+1],p=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new me(o,1-l),new me(c,1-f),new me(h,1-v),new me(y,1-p)]:[new me(a,1-l),new me(u,1-f),new me(d,1-v),new me(_,1-p)]}};function Og(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class na extends kc{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new na(e.radius,e.detail)}}class Nu extends Qe{constructor(e=[new me(0,-.5),new me(.5,0),new me(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=Ke(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],u=1/t,f=new H,h=new me,d=new H,v=new H,y=new H;let _=0,p=0;for(let T=0;T<=e.length-1;T++)switch(T){case 0:_=e[T+1].x-e[T].x,p=e[T+1].y-e[T].y,d.x=p*1,d.y=-_,d.z=p*0,y.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:_=e[T+1].x-e[T].x,p=e[T+1].y-e[T].y,d.x=p*1,d.y=-_,d.z=p*0,v.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),l.push(d.x,d.y,d.z),y.copy(v)}for(let T=0;T<=t;T++){const b=i+T*u*r,S=Math.sin(b),E=Math.cos(b);for(let C=0;C<=e.length-1;C++){f.x=e[C].x*S,f.y=e[C].y,f.z=e[C].x*E,o.push(f.x,f.y,f.z),h.x=T/t,h.y=C/(e.length-1),a.push(h.x,h.y);const L=l[3*C+0]*S,U=l[3*C+1],A=l[3*C+0]*E;c.push(L,U,A)}}for(let T=0;T<t;T++)for(let b=0;b<e.length-1;b++){const S=b+T*e.length,E=S,C=S+e.length,L=S+e.length+1,U=S+1;s.push(E,C,U),s.push(L,U,C)}this.setIndex(s),this.setAttribute("position",new Ae(o,3)),this.setAttribute("uv",new Ae(a,2)),this.setAttribute("normal",new Ae(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nu(e.points,e.segments,e.phiStart,e.phiLength)}}class Zs extends kc{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Zs(e.radius,e.detail)}}class ri extends Qe{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,f=e/a,h=t/l,d=[],v=[],y=[],_=[];for(let p=0;p<u;p++){const T=p*h-o;for(let b=0;b<c;b++){const S=b*f-s;v.push(S,-T,0),y.push(0,0,1),_.push(b/a),_.push(1-p/l)}}for(let p=0;p<l;p++)for(let T=0;T<a;T++){const b=T+c*p,S=T+c*(p+1),E=T+1+c*(p+1),C=T+1+c*p;d.push(b,S,C),d.push(S,E,C)}this.setIndex(d),this.setAttribute("position",new Ae(v,3)),this.setAttribute("normal",new Ae(y,3)),this.setAttribute("uv",new Ae(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ri(e.width,e.height,e.widthSegments,e.heightSegments)}}class ku extends Qe{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],c=[],u=[];let f=e;const h=(t-e)/r,d=new H,v=new me;for(let y=0;y<=r;y++){for(let _=0;_<=i;_++){const p=s+_/i*o;d.x=f*Math.cos(p),d.y=f*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),v.x=(d.x/t+1)/2,v.y=(d.y/t+1)/2,u.push(v.x,v.y)}f+=h}for(let y=0;y<r;y++){const _=y*(i+1);for(let p=0;p<i;p++){const T=p+_,b=T,S=T+i+1,E=T+i+2,C=T+1;a.push(b,S,C),a.push(S,E,C)}}this.setIndex(a),this.setAttribute("position",new Ae(l,3)),this.setAttribute("normal",new Ae(c,3)),this.setAttribute("uv",new Ae(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ku(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class hr extends Qe{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],f=new H,h=new H,d=[],v=[],y=[],_=[];for(let p=0;p<=i;p++){const T=[],b=p/i;let S=0;p===0&&o===0?S=.5/t:p===i&&l===Math.PI&&(S=-.5/t);for(let E=0;E<=t;E++){const C=E/t;f.x=-e*Math.cos(r+C*s)*Math.sin(o+b*a),f.y=e*Math.cos(o+b*a),f.z=e*Math.sin(r+C*s)*Math.sin(o+b*a),v.push(f.x,f.y,f.z),h.copy(f).normalize(),y.push(h.x,h.y,h.z),_.push(C+S,1-b),T.push(c++)}u.push(T)}for(let p=0;p<i;p++)for(let T=0;T<t;T++){const b=u[p][T+1],S=u[p][T],E=u[p+1][T],C=u[p+1][T+1];(p!==0||o>0)&&d.push(b,S,C),(p!==i-1||l<Math.PI)&&d.push(S,E,C)}this.setIndex(d),this.setAttribute("position",new Ae(v,3)),this.setAttribute("normal",new Ae(y,3)),this.setAttribute("uv",new Ae(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Vr extends Qe{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const o=[],a=[],l=[],c=[],u=new H,f=new H,h=new H;for(let d=0;d<=i;d++)for(let v=0;v<=r;v++){const y=v/r*s,_=d/i*Math.PI*2;f.x=(e+t*Math.cos(_))*Math.cos(y),f.y=(e+t*Math.cos(_))*Math.sin(y),f.z=t*Math.sin(_),a.push(f.x,f.y,f.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),h.subVectors(f,u).normalize(),l.push(h.x,h.y,h.z),c.push(v/r),c.push(d/i)}for(let d=1;d<=i;d++)for(let v=1;v<=r;v++){const y=(r+1)*d+v-1,_=(r+1)*(d-1)+v-1,p=(r+1)*(d-1)+v,T=(r+1)*d+v;o.push(y,_,T),o.push(_,p,T)}this.setIndex(o),this.setAttribute("position",new Ae(a,3)),this.setAttribute("normal",new Ae(l,3)),this.setAttribute("uv",new Ae(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Oc extends Qe{constructor(e=new Rd(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new H,l=new H,c=new me;let u=new H;const f=[],h=[],d=[],v=[];y(),this.setIndex(v),this.setAttribute("position",new Ae(f,3)),this.setAttribute("normal",new Ae(h,3)),this.setAttribute("uv",new Ae(d,2));function y(){for(let b=0;b<t;b++)_(b);_(s===!1?t:0),T(),p()}function _(b){u=e.getPointAt(b/t,u);const S=o.normals[b],E=o.binormals[b];for(let C=0;C<=r;C++){const L=C/r*Math.PI*2,U=Math.sin(L),A=-Math.cos(L);l.x=A*S.x+U*E.x,l.y=A*S.y+U*E.y,l.z=A*S.z+U*E.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,f.push(a.x,a.y,a.z)}}function p(){for(let b=1;b<=t;b++)for(let S=1;S<=r;S++){const E=(r+1)*(b-1)+(S-1),C=(r+1)*b+(S-1),L=(r+1)*b+S,U=(r+1)*(b-1)+S;v.push(E,C,U),v.push(C,L,U)}}function T(){for(let b=0;b<=t;b++)for(let S=0;S<=r;S++)c.x=b/t,c.y=S/r,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Oc(new Mc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class jr extends ur{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tu,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ot,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ia extends ur{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tu,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ot,this.combine=_u,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class zg extends ur{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=n1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Bg extends ur{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Nd extends Tt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Fu extends Nd{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const yl=new je,Kf=new H,Qf=new H;class Vg{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=xi,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pu,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Kf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Kf),Qf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qf),t.updateMatrixWorld(),yl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(yl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class kd extends _d{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Hg extends Vg{constructor(){super(new kd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class jo extends Nd{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new Hg}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Gg extends Qe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class Wg extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function eh(n,e,t,i){const r=Xg(i);switch(t){case ad:return n*e;case Mu:return n*e/r.components*r.byteLength;case bu:return n*e/r.components*r.byteLength;case ld:return n*e*2/r.components*r.byteLength;case Su:return n*e*2/r.components*r.byteLength;case cd:return n*e*3/r.components*r.byteLength;case Fn:return n*e*4/r.components*r.byteLength;case Eu:return n*e*4/r.components*r.byteLength;case qa:case Ja:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Za:case Ka:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case l0:case f0:return Math.max(n,16)*Math.max(e,8)/4;case c0:case u0:return Math.max(n,8)*Math.max(e,8)/2;case h0:case d0:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case p0:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case m0:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case g0:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case _0:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case v0:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case x0:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case y0:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case M0:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case b0:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case S0:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case E0:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case T0:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case w0:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case C0:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case A0:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case R0:case P0:case I0:return Math.ceil(n/4)*Math.ceil(e/4)*16;case D0:case L0:return Math.ceil(n/4)*Math.ceil(e/4)*8;case U0:case N0:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Xg(n){switch(n){case xi:case id:return{byteLength:1,components:1};case No:case rd:case Qo:return{byteLength:2,components:1};case xu:case yu:return{byteLength:2,components:4};case Or:case vu:case Kn:return{byteLength:4,components:1};case sd:case od:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:mu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=mu);function Fd(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function $g(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,f=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const u=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,u);else{f.sort((d,v)=>d.start-v.start);let h=0;for(let d=1;d<f.length;d++){const v=f[h],y=f[d];y.start<=v.start+v.count+1?v.count=Math.max(v.count,y.start+y.count-v.start):(++h,f[h]=y)}f.length=h+1;for(let d=0,v=f.length;d<v;d++){const y=f[d];n.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var jg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yg=`#ifdef USE_ALPHAHASH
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
#endif`,qg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qg=`#ifdef USE_AOMAP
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
#endif`,e_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,t_=`#ifdef USE_BATCHING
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
#endif`,n_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,i_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,r_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,s_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,o_=`#ifdef USE_IRIDESCENCE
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
#endif`,a_=`#ifdef USE_BUMPMAP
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
#endif`,c_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,l_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,u_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,f_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,h_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,d_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,p_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,m_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,g_=`#define PI 3.141592653589793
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
} // validated`,__=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,v_=`vec3 transformedNormal = objectNormal;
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
#endif`,x_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,y_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,M_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,b_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,S_="gl_FragColor = linearToOutputTexel( gl_FragColor );",E_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,T_=`#ifdef USE_ENVMAP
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
#endif`,w_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,C_=`#ifdef USE_ENVMAP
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
#endif`,A_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,R_=`#ifdef USE_ENVMAP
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
#endif`,P_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,I_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,D_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,L_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,U_=`#ifdef USE_GRADIENTMAP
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
}`,N_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,k_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,F_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,O_=`uniform bool receiveShadow;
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
#endif`,z_=`#ifdef USE_ENVMAP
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
#endif`,B_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,V_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,H_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,G_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,W_=`PhysicalMaterial material;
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
#endif`,X_=`struct PhysicalMaterial {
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
}`,$_=`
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
#endif`,j_=`#if defined( RE_IndirectDiffuse )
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
#endif`,Y_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,q_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,J_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Q_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ev=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nv=`#if defined( USE_POINTS_UV )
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
#endif`,iv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ov=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,av=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cv=`#ifdef USE_MORPHTARGETS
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
#endif`,lv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,mv=`#ifdef USE_NORMALMAP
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
#endif`,gv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_v=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ev=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tv=`#ifdef DITHERING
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
#endif`,Cv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Av=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Iv=`float getShadowMask() {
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
}`,Dv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lv=`#ifdef USE_SKINNING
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
#endif`,Uv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nv=`#ifdef USE_SKINNING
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
#endif`,kv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ov=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bv=`#ifdef USE_TRANSMISSION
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
#endif`,Vv=`#ifdef USE_TRANSMISSION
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
#endif`,Hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const $v=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jv=`uniform sampler2D t2D;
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
}`,Yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kv=`#include <common>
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
}`,Qv=`#if DEPTH_PACKING == 3200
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
}`,ex=`#define DISTANCE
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
}`,tx=`#define DISTANCE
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
}`,nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ix=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rx=`uniform float scale;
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
}`,sx=`uniform vec3 diffuse;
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
}`,ox=`#include <common>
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
}`,ax=`uniform vec3 diffuse;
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
}`,cx=`#define LAMBERT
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
}`,lx=`#define LAMBERT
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
}`,ux=`#define MATCAP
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
}`,fx=`#define MATCAP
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
}`,hx=`#define NORMAL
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
}`,dx=`#define NORMAL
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
}`,px=`#define PHONG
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
}`,mx=`#define PHONG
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
}`,gx=`#define STANDARD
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
}`,_x=`#define STANDARD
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
}`,vx=`#define TOON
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
}`,xx=`#define TOON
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
}`,yx=`uniform float size;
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
}`,Mx=`uniform vec3 diffuse;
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
}`,bx=`#include <common>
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
}`,Sx=`uniform vec3 color;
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
}`,Ex=`uniform float rotation;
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
}`,Tx=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:jg,alphahash_pars_fragment:Yg,alphamap_fragment:qg,alphamap_pars_fragment:Jg,alphatest_fragment:Zg,alphatest_pars_fragment:Kg,aomap_fragment:Qg,aomap_pars_fragment:e_,batching_pars_vertex:t_,batching_vertex:n_,begin_vertex:i_,beginnormal_vertex:r_,bsdfs:s_,iridescence_fragment:o_,bumpmap_pars_fragment:a_,clipping_planes_fragment:c_,clipping_planes_pars_fragment:l_,clipping_planes_pars_vertex:u_,clipping_planes_vertex:f_,color_fragment:h_,color_pars_fragment:d_,color_pars_vertex:p_,color_vertex:m_,common:g_,cube_uv_reflection_fragment:__,defaultnormal_vertex:v_,displacementmap_pars_vertex:x_,displacementmap_vertex:y_,emissivemap_fragment:M_,emissivemap_pars_fragment:b_,colorspace_fragment:S_,colorspace_pars_fragment:E_,envmap_fragment:T_,envmap_common_pars_fragment:w_,envmap_pars_fragment:C_,envmap_pars_vertex:A_,envmap_physical_pars_fragment:z_,envmap_vertex:R_,fog_vertex:P_,fog_pars_vertex:I_,fog_fragment:D_,fog_pars_fragment:L_,gradientmap_pars_fragment:U_,lightmap_pars_fragment:N_,lights_lambert_fragment:k_,lights_lambert_pars_fragment:F_,lights_pars_begin:O_,lights_toon_fragment:B_,lights_toon_pars_fragment:V_,lights_phong_fragment:H_,lights_phong_pars_fragment:G_,lights_physical_fragment:W_,lights_physical_pars_fragment:X_,lights_fragment_begin:$_,lights_fragment_maps:j_,lights_fragment_end:Y_,logdepthbuf_fragment:q_,logdepthbuf_pars_fragment:J_,logdepthbuf_pars_vertex:Z_,logdepthbuf_vertex:K_,map_fragment:Q_,map_pars_fragment:ev,map_particle_fragment:tv,map_particle_pars_fragment:nv,metalnessmap_fragment:iv,metalnessmap_pars_fragment:rv,morphinstance_vertex:sv,morphcolor_vertex:ov,morphnormal_vertex:av,morphtarget_pars_vertex:cv,morphtarget_vertex:lv,normal_fragment_begin:uv,normal_fragment_maps:fv,normal_pars_fragment:hv,normal_pars_vertex:dv,normal_vertex:pv,normalmap_pars_fragment:mv,clearcoat_normal_fragment_begin:gv,clearcoat_normal_fragment_maps:_v,clearcoat_pars_fragment:vv,iridescence_pars_fragment:xv,opaque_fragment:yv,packing:Mv,premultiplied_alpha_fragment:bv,project_vertex:Sv,dithering_fragment:Ev,dithering_pars_fragment:Tv,roughnessmap_fragment:wv,roughnessmap_pars_fragment:Cv,shadowmap_pars_fragment:Av,shadowmap_pars_vertex:Rv,shadowmap_vertex:Pv,shadowmask_pars_fragment:Iv,skinbase_vertex:Dv,skinning_pars_vertex:Lv,skinning_vertex:Uv,skinnormal_vertex:Nv,specularmap_fragment:kv,specularmap_pars_fragment:Fv,tonemapping_fragment:Ov,tonemapping_pars_fragment:zv,transmission_fragment:Bv,transmission_pars_fragment:Vv,uv_pars_fragment:Hv,uv_pars_vertex:Gv,uv_vertex:Wv,worldpos_vertex:Xv,background_vert:$v,background_frag:jv,backgroundCube_vert:Yv,backgroundCube_frag:qv,cube_vert:Jv,cube_frag:Zv,depth_vert:Kv,depth_frag:Qv,distanceRGBA_vert:ex,distanceRGBA_frag:tx,equirect_vert:nx,equirect_frag:ix,linedashed_vert:rx,linedashed_frag:sx,meshbasic_vert:ox,meshbasic_frag:ax,meshlambert_vert:cx,meshlambert_frag:lx,meshmatcap_vert:ux,meshmatcap_frag:fx,meshnormal_vert:hx,meshnormal_frag:dx,meshphong_vert:px,meshphong_frag:mx,meshphysical_vert:gx,meshphysical_frag:_x,meshtoon_vert:vx,meshtoon_frag:xx,points_vert:yx,points_frag:Mx,shadow_vert:bx,shadow_frag:Sx,sprite_vert:Ex,sprite_frag:Tx},Ee={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},pi={basic:{uniforms:en([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:en([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Le(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:en([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:en([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:en([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Le(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:en([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:en([Ee.points,Ee.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:en([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:en([Ee.common,Ee.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:en([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:en([Ee.sprite,Ee.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:en([Ee.common,Ee.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:en([Ee.lights,Ee.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};pi.physical={uniforms:en([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};const ka={r:0,b:0,g:0},yr=new Ot,wx=new je;function Cx(n,e,t,i,r,s,o){const a=new Le(0);let l=s===!0?0:1,c,u,f=null,h=0,d=null;function v(b){let S=b.isScene===!0?b.background:null;return S&&S.isTexture&&(S=(b.backgroundBlurriness>0?t:e).get(S)),S}function y(b){let S=!1;const E=v(b);E===null?p(a,l):E&&E.isColor&&(p(E,1),S=!0);const C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(b,S){const E=v(S);E&&(E.isCubeTexture||E.mapping===Lc)?(u===void 0&&(u=new vt(new fr(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:Ws(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,L,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),yr.copy(S.backgroundRotation),yr.x*=-1,yr.y*=-1,yr.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(yr.y*=-1,yr.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(wx.makeRotationFromEuler(yr)),u.material.toneMapped=it.getTransfer(E.colorSpace)!==ut,(f!==E||h!==E.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,f=E,h=E.version,d=n.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new vt(new ri(2,2),new dn({name:"BackgroundMaterial",uniforms:Ws(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:cr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=it.getTransfer(E.colorSpace)!==ut,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(f!==E||h!==E.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=E,h=E.version,d=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,S){b.getRGB(ka,gd(n)),i.buffers.color.setClear(ka.r,ka.g,ka.b,S,o)}function T(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,S=1){a.set(b),l=S,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:y,addToRenderList:_,dispose:T}}function Ax(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,o=!1;function a(P,g,m,M,w){let I=!1;const x=f(M,m,g);s!==x&&(s=x,c(s.object)),I=d(P,M,m,w),I&&v(P,M,m,w),w!==null&&e.update(w,n.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,S(P,g,m,M),w!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(w).buffer))}function l(){return n.createVertexArray()}function c(P){return n.bindVertexArray(P)}function u(P){return n.deleteVertexArray(P)}function f(P,g,m){const M=m.wireframe===!0;let w=i[P.id];w===void 0&&(w={},i[P.id]=w);let I=w[g.id];I===void 0&&(I={},w[g.id]=I);let x=I[M];return x===void 0&&(x=h(l()),I[M]=x),x}function h(P){const g=[],m=[],M=[];for(let w=0;w<t;w++)g[w]=0,m[w]=0,M[w]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:g,enabledAttributes:m,attributeDivisors:M,object:P,attributes:{},index:null}}function d(P,g,m,M){const w=s.attributes,I=g.attributes;let x=0;const R=m.getAttributes();for(const D in R)if(R[D].location>=0){const O=w[D];let V=I[D];if(V===void 0&&(D==="instanceMatrix"&&P.instanceMatrix&&(V=P.instanceMatrix),D==="instanceColor"&&P.instanceColor&&(V=P.instanceColor)),O===void 0||O.attribute!==V||V&&O.data!==V.data)return!0;x++}return s.attributesNum!==x||s.index!==M}function v(P,g,m,M){const w={},I=g.attributes;let x=0;const R=m.getAttributes();for(const D in R)if(R[D].location>=0){let O=I[D];O===void 0&&(D==="instanceMatrix"&&P.instanceMatrix&&(O=P.instanceMatrix),D==="instanceColor"&&P.instanceColor&&(O=P.instanceColor));const V={};V.attribute=O,O&&O.data&&(V.data=O.data),w[D]=V,x++}s.attributes=w,s.attributesNum=x,s.index=M}function y(){const P=s.newAttributes;for(let g=0,m=P.length;g<m;g++)P[g]=0}function _(P){p(P,0)}function p(P,g){const m=s.newAttributes,M=s.enabledAttributes,w=s.attributeDivisors;m[P]=1,M[P]===0&&(n.enableVertexAttribArray(P),M[P]=1),w[P]!==g&&(n.vertexAttribDivisor(P,g),w[P]=g)}function T(){const P=s.newAttributes,g=s.enabledAttributes;for(let m=0,M=g.length;m<M;m++)g[m]!==P[m]&&(n.disableVertexAttribArray(m),g[m]=0)}function b(P,g,m,M,w,I,x){x===!0?n.vertexAttribIPointer(P,g,m,w,I):n.vertexAttribPointer(P,g,m,M,w,I)}function S(P,g,m,M){y();const w=M.attributes,I=m.getAttributes(),x=g.defaultAttributeValues;for(const R in I){const D=I[R];if(D.location>=0){let k=w[R];if(k===void 0&&(R==="instanceMatrix"&&P.instanceMatrix&&(k=P.instanceMatrix),R==="instanceColor"&&P.instanceColor&&(k=P.instanceColor)),k!==void 0){const O=k.normalized,V=k.itemSize,W=e.get(k);if(W===void 0)continue;const K=W.buffer,ue=W.type,$=W.bytesPerElement,G=ue===n.INT||ue===n.UNSIGNED_INT||k.gpuType===vu;if(k.isInterleavedBufferAttribute){const q=k.data,X=q.stride,ae=k.offset;if(q.isInstancedInterleavedBuffer){for(let fe=0;fe<D.locationSize;fe++)p(D.location+fe,q.meshPerAttribute);P.isInstancedMesh!==!0&&M._maxInstanceCount===void 0&&(M._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let fe=0;fe<D.locationSize;fe++)_(D.location+fe);n.bindBuffer(n.ARRAY_BUFFER,K);for(let fe=0;fe<D.locationSize;fe++)b(D.location+fe,V/D.locationSize,ue,O,X*$,(ae+V/D.locationSize*fe)*$,G)}else{if(k.isInstancedBufferAttribute){for(let q=0;q<D.locationSize;q++)p(D.location+q,k.meshPerAttribute);P.isInstancedMesh!==!0&&M._maxInstanceCount===void 0&&(M._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let q=0;q<D.locationSize;q++)_(D.location+q);n.bindBuffer(n.ARRAY_BUFFER,K);for(let q=0;q<D.locationSize;q++)b(D.location+q,V/D.locationSize,ue,O,V*$,V/D.locationSize*q*$,G)}}else if(x!==void 0){const O=x[R];if(O!==void 0)switch(O.length){case 2:n.vertexAttrib2fv(D.location,O);break;case 3:n.vertexAttrib3fv(D.location,O);break;case 4:n.vertexAttrib4fv(D.location,O);break;default:n.vertexAttrib1fv(D.location,O)}}}}T()}function E(){U();for(const P in i){const g=i[P];for(const m in g){const M=g[m];for(const w in M)u(M[w].object),delete M[w];delete g[m]}delete i[P]}}function C(P){if(i[P.id]===void 0)return;const g=i[P.id];for(const m in g){const M=g[m];for(const w in M)u(M[w].object),delete M[w];delete g[m]}delete i[P.id]}function L(P){for(const g in i){const m=i[g];if(m[P.id]===void 0)continue;const M=m[P.id];for(const w in M)u(M[w].object),delete M[w];delete m[P.id]}}function U(){A(),o=!0,s!==r&&(s=r,c(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:U,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:C,releaseStatesOfProgram:L,initAttributes:y,enableAttribute:_,disableUnusedAttributes:T}}function Rx(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),t.update(u,i,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let d=0;for(let v=0;v<f;v++)d+=u[v];t.update(d,i,1)}function l(c,u,f,h){if(f===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let v=0;v<c.length;v++)o(c[v],u[v],h[v]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,u,0,h,0,f);let v=0;for(let y=0;y<f;y++)v+=u[y]*h[y];t.update(v,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Px(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const L=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(L){return!(L!==Fn&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){const U=L===Qo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==xi&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Kn&&!U)}function l(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=v>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:v,maxTextureSize:y,maxCubemapSize:_,maxAttributes:p,maxVertexUniforms:T,maxVaryings:b,maxFragmentUniforms:S,vertexTextures:E,maxSamples:C}}function Ix(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new wr,a=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const d=f.length!==0||h||i!==0||r;return r=h,i=f.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){const v=f.clippingPlanes,y=f.clipIntersection,_=f.clipShadows,p=n.get(f);if(!r||v===null||v.length===0||s&&!_)s?u(null):c();else{const T=s?0:i,b=T*4;let S=p.clippingState||null;l.value=S,S=u(v,h,b,d);for(let E=0;E!==b;++E)S[E]=t[E];p.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,d,v){const y=f!==null?f.length:0;let _=null;if(y!==0){if(_=l.value,v!==!0||_===null){const p=d+y*4,T=h.matrixWorldInverse;a.getNormalMatrix(T),(_===null||_.length<p)&&(_=new Float32Array(p));for(let b=0,S=d;b!==y;++b,S+=4)o.copy(f[b]).applyMatrix4(T,a),o.normal.toArray(_,S),_[S+3]=o.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,_}}function Dx(n){let e=new WeakMap;function t(o,a){return a===r0?o.mapping=Vs:a===s0&&(o.mapping=Hs),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===r0||a===s0)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new K1(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const Ps=4,th=[.125,.215,.35,.446,.526,.582],Rr=20,Ml=new kd,nh=new Le;let bl=null,Sl=0,El=0,Tl=!1;const Cr=(1+Math.sqrt(5))/2,gs=1/Cr,ih=[new H(-Cr,gs,0),new H(Cr,gs,0),new H(-gs,0,Cr),new H(gs,0,Cr),new H(0,Cr,-gs),new H(0,Cr,gs),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],Lx=new H;class rh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=Lx}=s;bl=this._renderer.getRenderTarget(),Sl=this._renderer.getActiveCubeFace(),El=this._renderer.getActiveMipmapLevel(),Tl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ah(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=oh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bl,Sl,El),this._renderer.xr.enabled=Tl,e.scissorTest=!1,Fa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Vs||e.mapping===Hs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bl=this._renderer.getRenderTarget(),Sl=this._renderer.getActiveCubeFace(),El=this._renderer.getActiveMipmapLevel(),Tl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Zn,minFilter:Zn,generateMipmaps:!1,type:Qo,format:Fn,colorSpace:Gs,depthBuffer:!1},r=sh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sh(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ux(s)),this._blurMaterial=Nx(s,e,t)}return r}_compileMaterial(e){const t=new vt(this._lodPlanes[0],e);this._renderer.compile(t,Ml)}_sceneToCubeUV(e,t,i,r,s){const l=new un(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,d=f.toneMapping;f.getClearColor(nh),f.toneMapping=ir,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));const y=new Oi({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),_=new vt(new fr,y);let p=!1;const T=e.background;T?T.isColor&&(y.color.copy(T),e.background=null,p=!0):(y.color.copy(nh),p=!0);for(let b=0;b<6;b++){const S=b%3;S===0?(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[b],s.y,s.z)):S===1?(l.up.set(0,0,c[b]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[b],s.z)):(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[b]));const E=this._cubeSize;Fa(r,S*E,b>2?E:0,E,E),f.setRenderTarget(r),p&&f.render(_,l),f.render(e,l)}_.geometry.dispose(),_.material.dispose(),f.toneMapping=d,f.autoClear=h,e.background=T}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Vs||e.mapping===Hs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ah()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=oh());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new vt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;Fa(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Ml)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=ih[(r-s-1)%ih.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new vt(this._lodPlanes[r],c),h=c.uniforms,d=this._sizeLods[i]-1,v=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Rr-1),y=s/v,_=isFinite(s)?1+Math.floor(u*y):Rr;_>Rr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${Rr}`);const p=[];let T=0;for(let L=0;L<Rr;++L){const U=L/y,A=Math.exp(-U*U/2);p.push(A),L===0?T+=A:L<_&&(T+=2*A)}for(let L=0;L<p.length;L++)p[L]=p[L]/T;h.envMap.value=e.texture,h.samples.value=_,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:b}=this;h.dTheta.value=v,h.mipInt.value=b-i;const S=this._sizeLods[r],E=3*S*(r>b-Ps?r-b+Ps:0),C=4*(this._cubeSize-S);Fa(t,E,C,3*S,2*S),l.setRenderTarget(t),l.render(f,Ml)}}function Ux(n){const e=[],t=[],i=[];let r=n;const s=n-Ps+1+th.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let l=1/a;o>n-Ps?l=th[o-n+Ps-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,v=6,y=3,_=2,p=1,T=new Float32Array(y*v*d),b=new Float32Array(_*v*d),S=new Float32Array(p*v*d);for(let C=0;C<d;C++){const L=C%3*2/3-1,U=C>2?0:-1,A=[L,U,0,L+2/3,U,0,L+2/3,U+1,0,L,U,0,L+2/3,U+1,0,L,U+1,0];T.set(A,y*v*C),b.set(h,_*v*C);const P=[C,C,C,C,C,C];S.set(P,p*v*C)}const E=new Qe;E.setAttribute("position",new Ht(T,y)),E.setAttribute("uv",new Ht(b,_)),E.setAttribute("faceIndex",new Ht(S,p)),e.push(E),r>Ps&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function sh(n,e,t){const i=new zr(n,e,t);return i.texture.mapping=Lc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Fa(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Nx(n,e,t){const i=new Float32Array(Rr),r=new H(0,1,0);return new dn({name:"SphericalGaussianBlur",defines:{n:Rr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ou(),fragmentShader:`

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
		`,blending:nr,depthTest:!1,depthWrite:!1})}function oh(){return new dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ou(),fragmentShader:`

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
		`,blending:nr,depthTest:!1,depthWrite:!1})}function ah(){return new dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ou(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:nr,depthTest:!1,depthWrite:!1})}function Ou(){return`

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
	`}function kx(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===r0||l===s0,u=l===Vs||l===Hs;if(c||u){let f=e.get(a);const h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new rh(n)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const d=a.image;return c&&d&&d.height>0||u&&d&&r(d)?(t===null&&(t=new rh(n)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Fx(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Bo("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Ox(n,e,t,i){const r={},s=new WeakMap;function o(f){const h=f.target;h.index!==null&&e.remove(h.index);for(const v in h.attributes)e.remove(h.attributes[v]);h.removeEventListener("dispose",o),delete r[h.id];const d=s.get(h);d&&(e.remove(d),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(f,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,t.memory.geometries++),h}function l(f){const h=f.attributes;for(const d in h)e.update(h[d],n.ARRAY_BUFFER)}function c(f){const h=[],d=f.index,v=f.attributes.position;let y=0;if(d!==null){const T=d.array;y=d.version;for(let b=0,S=T.length;b<S;b+=3){const E=T[b+0],C=T[b+1],L=T[b+2];h.push(E,C,C,L,L,E)}}else if(v!==void 0){const T=v.array;y=v.version;for(let b=0,S=T.length/3-1;b<S;b+=3){const E=b+0,C=b+1,L=b+2;h.push(E,C,C,L,L,E)}}else return;const _=new(fd(h)?md:qs)(h,1);_.version=y;const p=s.get(f);p&&e.remove(p),s.set(f,_)}function u(f){const h=s.get(f);if(h){const d=f.index;d!==null&&h.version<d.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function zx(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,d){n.drawElements(i,d,s,h*o),t.update(d,i,1)}function c(h,d,v){v!==0&&(n.drawElementsInstanced(i,d,s,h*o,v),t.update(d,i,v))}function u(h,d,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,h,0,v);let _=0;for(let p=0;p<v;p++)_+=d[p];t.update(_,i,1)}function f(h,d,v,y){if(v===0)return;const _=e.get("WEBGL_multi_draw");if(_===null)for(let p=0;p<h.length;p++)c(h[p]/o,d[p],y[p]);else{_.multiDrawElementsInstancedWEBGL(i,d,0,s,h,0,y,0,v);let p=0;for(let T=0;T<v;T++)p+=d[T]*y[T];t.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Bx(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Vx(n,e,t){const i=new WeakMap,r=new _t;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let h=i.get(a);if(h===void 0||h.count!==f){let P=function(){U.dispose(),i.delete(a),a.removeEventListener("dispose",P)};var d=P;h!==void 0&&h.texture.dispose();const v=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],T=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let S=0;v===!0&&(S=1),y===!0&&(S=2),_===!0&&(S=3);let E=a.attributes.position.count*S,C=1;E>e.maxTextureSize&&(C=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const L=new Float32Array(E*C*4*f),U=new hd(L,E,C,f);U.type=Kn,U.needsUpdate=!0;const A=S*4;for(let g=0;g<f;g++){const m=p[g],M=T[g],w=b[g],I=E*C*4*g;for(let x=0;x<m.count;x++){const R=x*A;v===!0&&(r.fromBufferAttribute(m,x),L[I+R+0]=r.x,L[I+R+1]=r.y,L[I+R+2]=r.z,L[I+R+3]=0),y===!0&&(r.fromBufferAttribute(M,x),L[I+R+4]=r.x,L[I+R+5]=r.y,L[I+R+6]=r.z,L[I+R+7]=0),_===!0&&(r.fromBufferAttribute(w,x),L[I+R+8]=r.x,L[I+R+9]=r.y,L[I+R+10]=r.z,L[I+R+11]=w.itemSize===4?r.w:1)}}h={count:f,texture:U,size:new me(E,C)},i.set(a,h),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let v=0;for(let _=0;_<c.length;_++)v+=c[_];const y=a.morphTargetsRelative?1:1-v;l.getUniforms().setValue(n,"morphTargetBaseInfluence",y),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function Hx(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;r.get(h)!==c&&(h.update(),r.set(h,c))}return f}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}const Od=new Jt,ch=new Ed(1,1),zd=new hd,Bd=new N1,Vd=new vd,lh=[],uh=[],fh=new Float32Array(16),hh=new Float32Array(9),dh=new Float32Array(4);function Ks(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=lh[r];if(s===void 0&&(s=new Float32Array(r),lh[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Dt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Lt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function zc(n,e){let t=uh[e];t===void 0&&(t=new Int32Array(e),uh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Gx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Wx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2fv(this.addr,e),Lt(t,e)}}function Xx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;n.uniform3fv(this.addr,e),Lt(t,e)}}function $x(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4fv(this.addr,e),Lt(t,e)}}function jx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Dt(t,i))return;dh.set(i),n.uniformMatrix2fv(this.addr,!1,dh),Lt(t,i)}}function Yx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Dt(t,i))return;hh.set(i),n.uniformMatrix3fv(this.addr,!1,hh),Lt(t,i)}}function qx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Dt(t,i))return;fh.set(i),n.uniformMatrix4fv(this.addr,!1,fh),Lt(t,i)}}function Jx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Zx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2iv(this.addr,e),Lt(t,e)}}function Kx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;n.uniform3iv(this.addr,e),Lt(t,e)}}function Qx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4iv(this.addr,e),Lt(t,e)}}function ey(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function ty(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2uiv(this.addr,e),Lt(t,e)}}function ny(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;n.uniform3uiv(this.addr,e),Lt(t,e)}}function iy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4uiv(this.addr,e),Lt(t,e)}}function ry(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(ch.compareFunction=ud,s=ch):s=Od,t.setTexture2D(e||s,r)}function sy(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Bd,r)}function oy(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Vd,r)}function ay(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||zd,r)}function cy(n){switch(n){case 5126:return Gx;case 35664:return Wx;case 35665:return Xx;case 35666:return $x;case 35674:return jx;case 35675:return Yx;case 35676:return qx;case 5124:case 35670:return Jx;case 35667:case 35671:return Zx;case 35668:case 35672:return Kx;case 35669:case 35673:return Qx;case 5125:return ey;case 36294:return ty;case 36295:return ny;case 36296:return iy;case 35678:case 36198:case 36298:case 36306:case 35682:return ry;case 35679:case 36299:case 36307:return sy;case 35680:case 36300:case 36308:case 36293:return oy;case 36289:case 36303:case 36311:case 36292:return ay}}function ly(n,e){n.uniform1fv(this.addr,e)}function uy(n,e){const t=Ks(e,this.size,2);n.uniform2fv(this.addr,t)}function fy(n,e){const t=Ks(e,this.size,3);n.uniform3fv(this.addr,t)}function hy(n,e){const t=Ks(e,this.size,4);n.uniform4fv(this.addr,t)}function dy(n,e){const t=Ks(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function py(n,e){const t=Ks(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function my(n,e){const t=Ks(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function gy(n,e){n.uniform1iv(this.addr,e)}function _y(n,e){n.uniform2iv(this.addr,e)}function vy(n,e){n.uniform3iv(this.addr,e)}function xy(n,e){n.uniform4iv(this.addr,e)}function yy(n,e){n.uniform1uiv(this.addr,e)}function My(n,e){n.uniform2uiv(this.addr,e)}function by(n,e){n.uniform3uiv(this.addr,e)}function Sy(n,e){n.uniform4uiv(this.addr,e)}function Ey(n,e,t){const i=this.cache,r=e.length,s=zc(t,r);Dt(i,s)||(n.uniform1iv(this.addr,s),Lt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Od,s[o])}function Ty(n,e,t){const i=this.cache,r=e.length,s=zc(t,r);Dt(i,s)||(n.uniform1iv(this.addr,s),Lt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Bd,s[o])}function wy(n,e,t){const i=this.cache,r=e.length,s=zc(t,r);Dt(i,s)||(n.uniform1iv(this.addr,s),Lt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Vd,s[o])}function Cy(n,e,t){const i=this.cache,r=e.length,s=zc(t,r);Dt(i,s)||(n.uniform1iv(this.addr,s),Lt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||zd,s[o])}function Ay(n){switch(n){case 5126:return ly;case 35664:return uy;case 35665:return fy;case 35666:return hy;case 35674:return dy;case 35675:return py;case 35676:return my;case 5124:case 35670:return gy;case 35667:case 35671:return _y;case 35668:case 35672:return vy;case 35669:case 35673:return xy;case 5125:return yy;case 36294:return My;case 36295:return by;case 36296:return Sy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ey;case 35679:case 36299:case 36307:return Ty;case 35680:case 36300:case 36308:case 36293:return wy;case 36289:case 36303:case 36311:case 36292:return Cy}}class Ry{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=cy(t.type)}}class Py{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ay(t.type)}}class Iy{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const wl=/(\w+)(\])?(\[|\.)?/g;function ph(n,e){n.seq.push(e),n.map[e.id]=e}function Dy(n,e,t){const i=n.name,r=i.length;for(wl.lastIndex=0;;){const s=wl.exec(i),o=wl.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){ph(t,c===void 0?new Ry(a,n,e):new Py(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new Iy(a),ph(t,f)),t=f}}}class Qa{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Dy(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function mh(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Ly=37297;let Uy=0;function Ny(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const gh=new Je;function ky(n){it._getMatrix(gh,it.workingColorSpace,n);const e=`mat3( ${gh.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(n)){case gc:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function _h(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Ny(n.getShaderSource(e),a)}else return s}function Fy(n,e){const t=ky(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Oy(n,e){let t;switch(e){case jm:t="Linear";break;case Ym:t="Reinhard";break;case qm:t="Cineon";break;case Jm:t="ACESFilmic";break;case Km:t="AgX";break;case Qm:t="Neutral";break;case Zm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Oa=new H;function zy(){it.getLuminanceCoefficients(Oa);const n=Oa.x.toFixed(4),e=Oa.y.toFixed(4),t=Oa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function By(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(To).join(`
`)}function Vy(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Hy(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function To(n){return n!==""}function vh(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Gy=/^[ \t]*#include +<([\w\d./]+)>/gm;function B0(n){return n.replace(Gy,Xy)}const Wy=new Map;function Xy(n,e){let t=Ze[e];if(t===void 0){const i=Wy.get(e);if(i!==void 0)t=Ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return B0(t)}const $y=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yh(n){return n.replace($y,jy)}function jy(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Mh(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Yy(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===gu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===wm?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Di&&(e="SHADOWMAP_TYPE_VSM"),e}function qy(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Vs:case Hs:e="ENVMAP_TYPE_CUBE";break;case Lc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Jy(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Hs&&(e="ENVMAP_MODE_REFRACTION"),e}function Zy(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case _u:e="ENVMAP_BLENDING_MULTIPLY";break;case Xm:e="ENVMAP_BLENDING_MIX";break;case $m:e="ENVMAP_BLENDING_ADD";break}return e}function Ky(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Qy(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Yy(t),c=qy(t),u=Jy(t),f=Zy(t),h=Ky(t),d=By(t),v=Vy(s),y=r.createProgram();let _,p,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(To).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(To).join(`
`),p.length>0&&(p+=`
`)):(_=[Mh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(To).join(`
`),p=[Mh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ir?"#define TONE_MAPPING":"",t.toneMapping!==ir?Ze.tonemapping_pars_fragment:"",t.toneMapping!==ir?Oy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,Fy("linearToOutputTexel",t.outputColorSpace),zy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(To).join(`
`)),o=B0(o),o=vh(o,t),o=xh(o,t),a=B0(a),a=vh(a,t),a=xh(a,t),o=yh(o),a=yh(a),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===gf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=T+_+o,S=T+p+a,E=mh(r,r.VERTEX_SHADER,b),C=mh(r,r.FRAGMENT_SHADER,S);r.attachShader(y,E),r.attachShader(y,C),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function L(g){if(n.debug.checkShaderErrors){const m=r.getProgramInfoLog(y)||"",M=r.getShaderInfoLog(E)||"",w=r.getShaderInfoLog(C)||"",I=m.trim(),x=M.trim(),R=w.trim();let D=!0,k=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,y,E,C);else{const O=_h(r,E,"vertex"),V=_h(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+g.name+`
Material Type: `+g.type+`

Program Info Log: `+I+`
`+O+`
`+V)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(x===""||R==="")&&(k=!1);k&&(g.diagnostics={runnable:D,programLog:I,vertexShader:{log:x,prefix:_},fragmentShader:{log:R,prefix:p}})}r.deleteShader(E),r.deleteShader(C),U=new Qa(r,y),A=Hy(r,y)}let U;this.getUniforms=function(){return U===void 0&&L(this),U};let A;this.getAttributes=function(){return A===void 0&&L(this),A};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(y,Ly)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Uy++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=E,this.fragmentShader=C,this}let e2=0;class t2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new n2(e),t.set(e,i)),i}}class n2{constructor(e){this.id=e2++,this.code=e,this.usedTimes=0}}function i2(n,e,t,i,r,s,o){const a=new dd,l=new t2,c=new Set,u=[],f=r.logarithmicDepthBuffer,h=r.vertexTextures;let d=r.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(A){return c.add(A),A===0?"uv":`uv${A}`}function _(A,P,g,m,M){const w=m.fog,I=M.geometry,x=A.isMeshStandardMaterial?m.environment:null,R=(A.isMeshStandardMaterial?t:e).get(A.envMap||x),D=R&&R.mapping===Lc?R.image.height:null,k=v[A.type];A.precision!==null&&(d=r.getMaxPrecision(A.precision),d!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",d,"instead."));const O=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,V=O!==void 0?O.length:0;let W=0;I.morphAttributes.position!==void 0&&(W=1),I.morphAttributes.normal!==void 0&&(W=2),I.morphAttributes.color!==void 0&&(W=3);let K,ue,$,G;if(k){const at=pi[k];K=at.vertexShader,ue=at.fragmentShader}else K=A.vertexShader,ue=A.fragmentShader,l.update(A),$=l.getVertexShaderID(A),G=l.getFragmentShaderID(A);const q=n.getRenderTarget(),X=n.state.buffers.depth.getReversed(),ae=M.isInstancedMesh===!0,fe=M.isBatchedMesh===!0,Pe=!!A.map,le=!!A.matcap,z=!!R,te=!!A.aoMap,ce=!!A.lightMap,Q=!!A.bumpMap,se=!!A.normalMap,xe=!!A.displacementMap,de=!!A.emissiveMap,ye=!!A.metalnessMap,Be=!!A.roughnessMap,Ge=A.anisotropy>0,B=A.clearcoat>0,N=A.dispersion>0,Z=A.iridescence>0,re=A.sheen>0,pe=A.transmission>0,oe=Ge&&!!A.anisotropyMap,Oe=B&&!!A.clearcoatMap,be=B&&!!A.clearcoatNormalMap,Ne=B&&!!A.clearcoatRoughnessMap,ke=Z&&!!A.iridescenceMap,ge=Z&&!!A.iridescenceThicknessMap,Ce=re&&!!A.sheenColorMap,Xe=re&&!!A.sheenRoughnessMap,ze=!!A.specularMap,Te=!!A.specularColorMap,qe=!!A.specularIntensityMap,j=pe&&!!A.transmissionMap,Me=pe&&!!A.thicknessMap,Se=!!A.gradientMap,Ie=!!A.alphaMap,_e=A.alphaTest>0,he=!!A.alphaHash,Fe=!!A.extensions;let Ye=ir;A.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Ye=n.toneMapping);const ht={shaderID:k,shaderType:A.type,shaderName:A.name,vertexShader:K,fragmentShader:ue,defines:A.defines,customVertexShaderID:$,customFragmentShaderID:G,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:d,batching:fe,batchingColor:fe&&M._colorsTexture!==null,instancing:ae,instancingColor:ae&&M.instanceColor!==null,instancingMorph:ae&&M.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:q===null?n.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Gs,alphaToCoverage:!!A.alphaToCoverage,map:Pe,matcap:le,envMap:z,envMapMode:z&&R.mapping,envMapCubeUVHeight:D,aoMap:te,lightMap:ce,bumpMap:Q,normalMap:se,displacementMap:h&&xe,emissiveMap:de,normalMapObjectSpace:se&&A.normalMapType===r1,normalMapTangentSpace:se&&A.normalMapType===Tu,metalnessMap:ye,roughnessMap:Be,anisotropy:Ge,anisotropyMap:oe,clearcoat:B,clearcoatMap:Oe,clearcoatNormalMap:be,clearcoatRoughnessMap:Ne,dispersion:N,iridescence:Z,iridescenceMap:ke,iridescenceThicknessMap:ge,sheen:re,sheenColorMap:Ce,sheenRoughnessMap:Xe,specularMap:ze,specularColorMap:Te,specularIntensityMap:qe,transmission:pe,transmissionMap:j,thicknessMap:Me,gradientMap:Se,opaque:A.transparent===!1&&A.blending===Us&&A.alphaToCoverage===!1,alphaMap:Ie,alphaTest:_e,alphaHash:he,combine:A.combine,mapUv:Pe&&y(A.map.channel),aoMapUv:te&&y(A.aoMap.channel),lightMapUv:ce&&y(A.lightMap.channel),bumpMapUv:Q&&y(A.bumpMap.channel),normalMapUv:se&&y(A.normalMap.channel),displacementMapUv:xe&&y(A.displacementMap.channel),emissiveMapUv:de&&y(A.emissiveMap.channel),metalnessMapUv:ye&&y(A.metalnessMap.channel),roughnessMapUv:Be&&y(A.roughnessMap.channel),anisotropyMapUv:oe&&y(A.anisotropyMap.channel),clearcoatMapUv:Oe&&y(A.clearcoatMap.channel),clearcoatNormalMapUv:be&&y(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ne&&y(A.clearcoatRoughnessMap.channel),iridescenceMapUv:ke&&y(A.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&y(A.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&y(A.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&y(A.sheenRoughnessMap.channel),specularMapUv:ze&&y(A.specularMap.channel),specularColorMapUv:Te&&y(A.specularColorMap.channel),specularIntensityMapUv:qe&&y(A.specularIntensityMap.channel),transmissionMapUv:j&&y(A.transmissionMap.channel),thicknessMapUv:Me&&y(A.thicknessMap.channel),alphaMapUv:Ie&&y(A.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(se||Ge),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:M.isPoints===!0&&!!I.attributes.uv&&(Pe||Ie),fog:!!w,useFog:A.fog===!0,fogExp2:!!w&&w.isFogExp2,flatShading:A.flatShading===!0&&A.wireframe===!1,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:X,skinning:M.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:W,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:n.shadowMap.enabled&&g.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ye,decodeVideoTexture:Pe&&A.map.isVideoTexture===!0&&it.getTransfer(A.map.colorSpace)===ut,decodeVideoTextureEmissive:de&&A.emissiveMap.isVideoTexture===!0&&it.getTransfer(A.emissiveMap.colorSpace)===ut,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===hn,flipSided:A.side===nn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Fe&&A.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&A.extensions.multiDraw===!0||fe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return ht.vertexUv1s=c.has(1),ht.vertexUv2s=c.has(2),ht.vertexUv3s=c.has(3),c.clear(),ht}function p(A){const P=[];if(A.shaderID?P.push(A.shaderID):(P.push(A.customVertexShaderID),P.push(A.customFragmentShaderID)),A.defines!==void 0)for(const g in A.defines)P.push(g),P.push(A.defines[g]);return A.isRawShaderMaterial===!1&&(T(P,A),b(P,A),P.push(n.outputColorSpace)),P.push(A.customProgramCacheKey),P.join()}function T(A,P){A.push(P.precision),A.push(P.outputColorSpace),A.push(P.envMapMode),A.push(P.envMapCubeUVHeight),A.push(P.mapUv),A.push(P.alphaMapUv),A.push(P.lightMapUv),A.push(P.aoMapUv),A.push(P.bumpMapUv),A.push(P.normalMapUv),A.push(P.displacementMapUv),A.push(P.emissiveMapUv),A.push(P.metalnessMapUv),A.push(P.roughnessMapUv),A.push(P.anisotropyMapUv),A.push(P.clearcoatMapUv),A.push(P.clearcoatNormalMapUv),A.push(P.clearcoatRoughnessMapUv),A.push(P.iridescenceMapUv),A.push(P.iridescenceThicknessMapUv),A.push(P.sheenColorMapUv),A.push(P.sheenRoughnessMapUv),A.push(P.specularMapUv),A.push(P.specularColorMapUv),A.push(P.specularIntensityMapUv),A.push(P.transmissionMapUv),A.push(P.thicknessMapUv),A.push(P.combine),A.push(P.fogExp2),A.push(P.sizeAttenuation),A.push(P.morphTargetsCount),A.push(P.morphAttributeCount),A.push(P.numDirLights),A.push(P.numPointLights),A.push(P.numSpotLights),A.push(P.numSpotLightMaps),A.push(P.numHemiLights),A.push(P.numRectAreaLights),A.push(P.numDirLightShadows),A.push(P.numPointLightShadows),A.push(P.numSpotLightShadows),A.push(P.numSpotLightShadowsWithMaps),A.push(P.numLightProbes),A.push(P.shadowMapType),A.push(P.toneMapping),A.push(P.numClippingPlanes),A.push(P.numClipIntersection),A.push(P.depthPacking)}function b(A,P){a.disableAll(),P.supportsVertexTextures&&a.enable(0),P.instancing&&a.enable(1),P.instancingColor&&a.enable(2),P.instancingMorph&&a.enable(3),P.matcap&&a.enable(4),P.envMap&&a.enable(5),P.normalMapObjectSpace&&a.enable(6),P.normalMapTangentSpace&&a.enable(7),P.clearcoat&&a.enable(8),P.iridescence&&a.enable(9),P.alphaTest&&a.enable(10),P.vertexColors&&a.enable(11),P.vertexAlphas&&a.enable(12),P.vertexUv1s&&a.enable(13),P.vertexUv2s&&a.enable(14),P.vertexUv3s&&a.enable(15),P.vertexTangents&&a.enable(16),P.anisotropy&&a.enable(17),P.alphaHash&&a.enable(18),P.batching&&a.enable(19),P.dispersion&&a.enable(20),P.batchingColor&&a.enable(21),P.gradientMap&&a.enable(22),A.push(a.mask),a.disableAll(),P.fog&&a.enable(0),P.useFog&&a.enable(1),P.flatShading&&a.enable(2),P.logarithmicDepthBuffer&&a.enable(3),P.reversedDepthBuffer&&a.enable(4),P.skinning&&a.enable(5),P.morphTargets&&a.enable(6),P.morphNormals&&a.enable(7),P.morphColors&&a.enable(8),P.premultipliedAlpha&&a.enable(9),P.shadowMapEnabled&&a.enable(10),P.doubleSided&&a.enable(11),P.flipSided&&a.enable(12),P.useDepthPacking&&a.enable(13),P.dithering&&a.enable(14),P.transmission&&a.enable(15),P.sheen&&a.enable(16),P.opaque&&a.enable(17),P.pointsUvs&&a.enable(18),P.decodeVideoTexture&&a.enable(19),P.decodeVideoTextureEmissive&&a.enable(20),P.alphaToCoverage&&a.enable(21),A.push(a.mask)}function S(A){const P=v[A.type];let g;if(P){const m=pi[P];g=Y1.clone(m.uniforms)}else g=A.uniforms;return g}function E(A,P){let g;for(let m=0,M=u.length;m<M;m++){const w=u[m];if(w.cacheKey===P){g=w,++g.usedTimes;break}}return g===void 0&&(g=new Qy(n,P,A,s),u.push(g)),g}function C(A){if(--A.usedTimes===0){const P=u.indexOf(A);u[P]=u[u.length-1],u.pop(),A.destroy()}}function L(A){l.remove(A)}function U(){l.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:S,acquireProgram:E,releaseProgram:C,releaseShaderCache:L,programs:u,dispose:U}}function r2(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function s2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function bh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Sh(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f,h,d,v,y,_){let p=n[e];return p===void 0?(p={id:f.id,object:f,geometry:h,material:d,groupOrder:v,renderOrder:f.renderOrder,z:y,group:_},n[e]=p):(p.id=f.id,p.object=f,p.geometry=h,p.material=d,p.groupOrder=v,p.renderOrder=f.renderOrder,p.z=y,p.group=_),e++,p}function a(f,h,d,v,y,_){const p=o(f,h,d,v,y,_);d.transmission>0?i.push(p):d.transparent===!0?r.push(p):t.push(p)}function l(f,h,d,v,y,_){const p=o(f,h,d,v,y,_);d.transmission>0?i.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function c(f,h){t.length>1&&t.sort(f||s2),i.length>1&&i.sort(h||bh),r.length>1&&r.sort(h||bh)}function u(){for(let f=e,h=n.length;f<h;f++){const d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function o2(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new Sh,n.set(i,[o])):r>=s.length?(o=new Sh,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function a2(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new Le};break;case"SpotLight":t={position:new H,direction:new H,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function c2(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let l2=0;function u2(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function f2(n){const e=new a2,t=c2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new H);const r=new H,s=new je,o=new je;function a(c){let u=0,f=0,h=0;for(let A=0;A<9;A++)i.probe[A].set(0,0,0);let d=0,v=0,y=0,_=0,p=0,T=0,b=0,S=0,E=0,C=0,L=0;c.sort(u2);for(let A=0,P=c.length;A<P;A++){const g=c[A],m=g.color,M=g.intensity,w=g.distance,I=g.shadow&&g.shadow.map?g.shadow.map.texture:null;if(g.isAmbientLight)u+=m.r*M,f+=m.g*M,h+=m.b*M;else if(g.isLightProbe){for(let x=0;x<9;x++)i.probe[x].addScaledVector(g.sh.coefficients[x],M);L++}else if(g.isDirectionalLight){const x=e.get(g);if(x.color.copy(g.color).multiplyScalar(g.intensity),g.castShadow){const R=g.shadow,D=t.get(g);D.shadowIntensity=R.intensity,D.shadowBias=R.bias,D.shadowNormalBias=R.normalBias,D.shadowRadius=R.radius,D.shadowMapSize=R.mapSize,i.directionalShadow[d]=D,i.directionalShadowMap[d]=I,i.directionalShadowMatrix[d]=g.shadow.matrix,T++}i.directional[d]=x,d++}else if(g.isSpotLight){const x=e.get(g);x.position.setFromMatrixPosition(g.matrixWorld),x.color.copy(m).multiplyScalar(M),x.distance=w,x.coneCos=Math.cos(g.angle),x.penumbraCos=Math.cos(g.angle*(1-g.penumbra)),x.decay=g.decay,i.spot[y]=x;const R=g.shadow;if(g.map&&(i.spotLightMap[E]=g.map,E++,R.updateMatrices(g),g.castShadow&&C++),i.spotLightMatrix[y]=R.matrix,g.castShadow){const D=t.get(g);D.shadowIntensity=R.intensity,D.shadowBias=R.bias,D.shadowNormalBias=R.normalBias,D.shadowRadius=R.radius,D.shadowMapSize=R.mapSize,i.spotShadow[y]=D,i.spotShadowMap[y]=I,S++}y++}else if(g.isRectAreaLight){const x=e.get(g);x.color.copy(m).multiplyScalar(M),x.halfWidth.set(g.width*.5,0,0),x.halfHeight.set(0,g.height*.5,0),i.rectArea[_]=x,_++}else if(g.isPointLight){const x=e.get(g);if(x.color.copy(g.color).multiplyScalar(g.intensity),x.distance=g.distance,x.decay=g.decay,g.castShadow){const R=g.shadow,D=t.get(g);D.shadowIntensity=R.intensity,D.shadowBias=R.bias,D.shadowNormalBias=R.normalBias,D.shadowRadius=R.radius,D.shadowMapSize=R.mapSize,D.shadowCameraNear=R.camera.near,D.shadowCameraFar=R.camera.far,i.pointShadow[v]=D,i.pointShadowMap[v]=I,i.pointShadowMatrix[v]=g.shadow.matrix,b++}i.point[v]=x,v++}else if(g.isHemisphereLight){const x=e.get(g);x.skyColor.copy(g.color).multiplyScalar(M),x.groundColor.copy(g.groundColor).multiplyScalar(M),i.hemi[p]=x,p++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;const U=i.hash;(U.directionalLength!==d||U.pointLength!==v||U.spotLength!==y||U.rectAreaLength!==_||U.hemiLength!==p||U.numDirectionalShadows!==T||U.numPointShadows!==b||U.numSpotShadows!==S||U.numSpotMaps!==E||U.numLightProbes!==L)&&(i.directional.length=d,i.spot.length=y,i.rectArea.length=_,i.point.length=v,i.hemi.length=p,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=S+E-C,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=L,U.directionalLength=d,U.pointLength=v,U.spotLength=y,U.rectAreaLength=_,U.hemiLength=p,U.numDirectionalShadows=T,U.numPointShadows=b,U.numSpotShadows=S,U.numSpotMaps=E,U.numLightProbes=L,i.version=l2++)}function l(c,u){let f=0,h=0,d=0,v=0,y=0;const _=u.matrixWorldInverse;for(let p=0,T=c.length;p<T;p++){const b=c[p];if(b.isDirectionalLight){const S=i.directional[f];S.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(_),f++}else if(b.isSpotLight){const S=i.spot[d];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(_),S.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(_),d++}else if(b.isRectAreaLight){const S=i.rectArea[v];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(_),o.identity(),s.copy(b.matrixWorld),s.premultiply(_),o.extractRotation(s),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),v++}else if(b.isPointLight){const S=i.point[h];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(_),h++}else if(b.isHemisphereLight){const S=i.hemi[y];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(_),y++}}}return{setup:a,setupView:l,state:i}}function Eh(n){const e=new f2(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function h2(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Eh(n),e.set(r,[a])):s>=o.length?(a=new Eh(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const d2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,p2=`uniform sampler2D shadow_pass;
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
}`;function m2(n,e,t){let i=new Pu;const r=new me,s=new me,o=new _t,a=new zg({depthPacking:i1}),l=new Bg,c={},u=t.maxTextureSize,f={[cr]:nn,[nn]:cr,[hn]:hn},h=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:d2,fragmentShader:p2}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const v=new Qe;v.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new vt(v,h),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gu;let p=this.type;this.render=function(C,L,U){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||C.length===0)return;const A=n.getRenderTarget(),P=n.getActiveCubeFace(),g=n.getActiveMipmapLevel(),m=n.state;m.setBlending(nr),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);const M=p!==Di&&this.type===Di,w=p===Di&&this.type!==Di;for(let I=0,x=C.length;I<x;I++){const R=C[I],D=R.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",R,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;r.copy(D.mapSize);const k=D.getFrameExtents();if(r.multiply(k),s.copy(D.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/k.x),r.x=s.x*k.x,D.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/k.y),r.y=s.y*k.y,D.mapSize.y=s.y)),D.map===null||M===!0||w===!0){const V=this.type!==Di?{minFilter:Sn,magFilter:Sn}:{};D.map!==null&&D.map.dispose(),D.map=new zr(r.x,r.y,V),D.map.texture.name=R.name+".shadowMap",D.camera.updateProjectionMatrix()}n.setRenderTarget(D.map),n.clear();const O=D.getViewportCount();for(let V=0;V<O;V++){const W=D.getViewport(V);o.set(s.x*W.x,s.y*W.y,s.x*W.z,s.y*W.w),m.viewport(o),D.updateMatrices(R,V),i=D.getFrustum(),S(L,U,D.camera,R,this.type)}D.isPointLightShadow!==!0&&this.type===Di&&T(D,U),D.needsUpdate=!1}p=this.type,_.needsUpdate=!1,n.setRenderTarget(A,P,g)};function T(C,L){const U=e.update(y);h.defines.VSM_SAMPLES!==C.blurSamples&&(h.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new zr(r.x,r.y)),h.uniforms.shadow_pass.value=C.map.texture,h.uniforms.resolution.value=C.mapSize,h.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(L,null,U,h,y,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(L,null,U,d,y,null)}function b(C,L,U,A){let P=null;const g=U.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(g!==void 0)P=g;else if(P=U.isPointLight===!0?l:a,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){const m=P.uuid,M=L.uuid;let w=c[m];w===void 0&&(w={},c[m]=w);let I=w[M];I===void 0&&(I=P.clone(),w[M]=I,L.addEventListener("dispose",E)),P=I}if(P.visible=L.visible,P.wireframe=L.wireframe,A===Di?P.side=L.shadowSide!==null?L.shadowSide:L.side:P.side=L.shadowSide!==null?L.shadowSide:f[L.side],P.alphaMap=L.alphaMap,P.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,P.map=L.map,P.clipShadows=L.clipShadows,P.clippingPlanes=L.clippingPlanes,P.clipIntersection=L.clipIntersection,P.displacementMap=L.displacementMap,P.displacementScale=L.displacementScale,P.displacementBias=L.displacementBias,P.wireframeLinewidth=L.wireframeLinewidth,P.linewidth=L.linewidth,U.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const m=n.properties.get(P);m.light=U}return P}function S(C,L,U,A,P){if(C.visible===!1)return;if(C.layers.test(L.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&P===Di)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,C.matrixWorld);const M=e.update(C),w=C.material;if(Array.isArray(w)){const I=M.groups;for(let x=0,R=I.length;x<R;x++){const D=I[x],k=w[D.materialIndex];if(k&&k.visible){const O=b(C,k,A,P);C.onBeforeShadow(n,C,L,U,M,O,D),n.renderBufferDirect(U,null,M,O,C,D),C.onAfterShadow(n,C,L,U,M,O,D)}}}else if(w.visible){const I=b(C,w,A,P);C.onBeforeShadow(n,C,L,U,M,I,null),n.renderBufferDirect(U,null,M,I,C,null),C.onAfterShadow(n,C,L,U,M,I,null)}}const m=C.children;for(let M=0,w=m.length;M<w;M++)S(m[M],L,U,A,P)}function E(C){C.target.removeEventListener("dispose",E);for(const U in c){const A=c[U],P=C.target.uuid;P in A&&(A[P].dispose(),delete A[P])}}}const g2={[Zl]:Kl,[Ql]:n0,[e0]:i0,[Bs]:t0,[Kl]:Zl,[n0]:Ql,[i0]:e0,[t0]:Bs};function _2(n,e){function t(){let j=!1;const Me=new _t;let Se=null;const Ie=new _t(0,0,0,0);return{setMask:function(_e){Se!==_e&&!j&&(n.colorMask(_e,_e,_e,_e),Se=_e)},setLocked:function(_e){j=_e},setClear:function(_e,he,Fe,Ye,ht){ht===!0&&(_e*=Ye,he*=Ye,Fe*=Ye),Me.set(_e,he,Fe,Ye),Ie.equals(Me)===!1&&(n.clearColor(_e,he,Fe,Ye),Ie.copy(Me))},reset:function(){j=!1,Se=null,Ie.set(-1,0,0,0)}}}function i(){let j=!1,Me=!1,Se=null,Ie=null,_e=null;return{setReversed:function(he){if(Me!==he){const Fe=e.get("EXT_clip_control");he?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),Me=he;const Ye=_e;_e=null,this.setClear(Ye)}},getReversed:function(){return Me},setTest:function(he){he?q(n.DEPTH_TEST):X(n.DEPTH_TEST)},setMask:function(he){Se!==he&&!j&&(n.depthMask(he),Se=he)},setFunc:function(he){if(Me&&(he=g2[he]),Ie!==he){switch(he){case Zl:n.depthFunc(n.NEVER);break;case Kl:n.depthFunc(n.ALWAYS);break;case Ql:n.depthFunc(n.LESS);break;case Bs:n.depthFunc(n.LEQUAL);break;case e0:n.depthFunc(n.EQUAL);break;case t0:n.depthFunc(n.GEQUAL);break;case n0:n.depthFunc(n.GREATER);break;case i0:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ie=he}},setLocked:function(he){j=he},setClear:function(he){_e!==he&&(Me&&(he=1-he),n.clearDepth(he),_e=he)},reset:function(){j=!1,Se=null,Ie=null,_e=null,Me=!1}}}function r(){let j=!1,Me=null,Se=null,Ie=null,_e=null,he=null,Fe=null,Ye=null,ht=null;return{setTest:function(at){j||(at?q(n.STENCIL_TEST):X(n.STENCIL_TEST))},setMask:function(at){Me!==at&&!j&&(n.stencilMask(at),Me=at)},setFunc:function(at,Mi,si){(Se!==at||Ie!==Mi||_e!==si)&&(n.stencilFunc(at,Mi,si),Se=at,Ie=Mi,_e=si)},setOp:function(at,Mi,si){(he!==at||Fe!==Mi||Ye!==si)&&(n.stencilOp(at,Mi,si),he=at,Fe=Mi,Ye=si)},setLocked:function(at){j=at},setClear:function(at){ht!==at&&(n.clearStencil(at),ht=at)},reset:function(){j=!1,Me=null,Se=null,Ie=null,_e=null,he=null,Fe=null,Ye=null,ht=null}}}const s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap;let u={},f={},h=new WeakMap,d=[],v=null,y=!1,_=null,p=null,T=null,b=null,S=null,E=null,C=null,L=new Le(0,0,0),U=0,A=!1,P=null,g=null,m=null,M=null,w=null;const I=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let x=!1,R=0;const D=n.getParameter(n.VERSION);D.indexOf("WebGL")!==-1?(R=parseFloat(/^WebGL (\d)/.exec(D)[1]),x=R>=1):D.indexOf("OpenGL ES")!==-1&&(R=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),x=R>=2);let k=null,O={};const V=n.getParameter(n.SCISSOR_BOX),W=n.getParameter(n.VIEWPORT),K=new _t().fromArray(V),ue=new _t().fromArray(W);function $(j,Me,Se,Ie){const _e=new Uint8Array(4),he=n.createTexture();n.bindTexture(j,he),n.texParameteri(j,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(j,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Fe=0;Fe<Se;Fe++)j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?n.texImage3D(Me,0,n.RGBA,1,1,Ie,0,n.RGBA,n.UNSIGNED_BYTE,_e):n.texImage2D(Me+Fe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_e);return he}const G={};G[n.TEXTURE_2D]=$(n.TEXTURE_2D,n.TEXTURE_2D,1),G[n.TEXTURE_CUBE_MAP]=$(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[n.TEXTURE_2D_ARRAY]=$(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),G[n.TEXTURE_3D]=$(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(n.DEPTH_TEST),o.setFunc(Bs),Q(!1),se(ff),q(n.CULL_FACE),te(nr);function q(j){u[j]!==!0&&(n.enable(j),u[j]=!0)}function X(j){u[j]!==!1&&(n.disable(j),u[j]=!1)}function ae(j,Me){return f[j]!==Me?(n.bindFramebuffer(j,Me),f[j]=Me,j===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Me),j===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Me),!0):!1}function fe(j,Me){let Se=d,Ie=!1;if(j){Se=h.get(Me),Se===void 0&&(Se=[],h.set(Me,Se));const _e=j.textures;if(Se.length!==_e.length||Se[0]!==n.COLOR_ATTACHMENT0){for(let he=0,Fe=_e.length;he<Fe;he++)Se[he]=n.COLOR_ATTACHMENT0+he;Se.length=_e.length,Ie=!0}}else Se[0]!==n.BACK&&(Se[0]=n.BACK,Ie=!0);Ie&&n.drawBuffers(Se)}function Pe(j){return v!==j?(n.useProgram(j),v=j,!0):!1}const le={[Ar]:n.FUNC_ADD,[Am]:n.FUNC_SUBTRACT,[Rm]:n.FUNC_REVERSE_SUBTRACT};le[Pm]=n.MIN,le[Im]=n.MAX;const z={[Dm]:n.ZERO,[Lm]:n.ONE,[Um]:n.SRC_COLOR,[ql]:n.SRC_ALPHA,[Bm]:n.SRC_ALPHA_SATURATE,[Om]:n.DST_COLOR,[km]:n.DST_ALPHA,[Nm]:n.ONE_MINUS_SRC_COLOR,[Jl]:n.ONE_MINUS_SRC_ALPHA,[zm]:n.ONE_MINUS_DST_COLOR,[Fm]:n.ONE_MINUS_DST_ALPHA,[Vm]:n.CONSTANT_COLOR,[Hm]:n.ONE_MINUS_CONSTANT_COLOR,[Gm]:n.CONSTANT_ALPHA,[Wm]:n.ONE_MINUS_CONSTANT_ALPHA};function te(j,Me,Se,Ie,_e,he,Fe,Ye,ht,at){if(j===nr){y===!0&&(X(n.BLEND),y=!1);return}if(y===!1&&(q(n.BLEND),y=!0),j!==Cm){if(j!==_||at!==A){if((p!==Ar||S!==Ar)&&(n.blendEquation(n.FUNC_ADD),p=Ar,S=Ar),at)switch(j){case Us:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Yl:n.blendFunc(n.ONE,n.ONE);break;case hf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case df:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case Us:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Yl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case hf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case df:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}T=null,b=null,E=null,C=null,L.set(0,0,0),U=0,_=j,A=at}return}_e=_e||Me,he=he||Se,Fe=Fe||Ie,(Me!==p||_e!==S)&&(n.blendEquationSeparate(le[Me],le[_e]),p=Me,S=_e),(Se!==T||Ie!==b||he!==E||Fe!==C)&&(n.blendFuncSeparate(z[Se],z[Ie],z[he],z[Fe]),T=Se,b=Ie,E=he,C=Fe),(Ye.equals(L)===!1||ht!==U)&&(n.blendColor(Ye.r,Ye.g,Ye.b,ht),L.copy(Ye),U=ht),_=j,A=!1}function ce(j,Me){j.side===hn?X(n.CULL_FACE):q(n.CULL_FACE);let Se=j.side===nn;Me&&(Se=!Se),Q(Se),j.blending===Us&&j.transparent===!1?te(nr):te(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),o.setFunc(j.depthFunc),o.setTest(j.depthTest),o.setMask(j.depthWrite),s.setMask(j.colorWrite);const Ie=j.stencilWrite;a.setTest(Ie),Ie&&(a.setMask(j.stencilWriteMask),a.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),a.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),de(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?q(n.SAMPLE_ALPHA_TO_COVERAGE):X(n.SAMPLE_ALPHA_TO_COVERAGE)}function Q(j){P!==j&&(j?n.frontFace(n.CW):n.frontFace(n.CCW),P=j)}function se(j){j!==Em?(q(n.CULL_FACE),j!==g&&(j===ff?n.cullFace(n.BACK):j===Tm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):X(n.CULL_FACE),g=j}function xe(j){j!==m&&(x&&n.lineWidth(j),m=j)}function de(j,Me,Se){j?(q(n.POLYGON_OFFSET_FILL),(M!==Me||w!==Se)&&(n.polygonOffset(Me,Se),M=Me,w=Se)):X(n.POLYGON_OFFSET_FILL)}function ye(j){j?q(n.SCISSOR_TEST):X(n.SCISSOR_TEST)}function Be(j){j===void 0&&(j=n.TEXTURE0+I-1),k!==j&&(n.activeTexture(j),k=j)}function Ge(j,Me,Se){Se===void 0&&(k===null?Se=n.TEXTURE0+I-1:Se=k);let Ie=O[Se];Ie===void 0&&(Ie={type:void 0,texture:void 0},O[Se]=Ie),(Ie.type!==j||Ie.texture!==Me)&&(k!==Se&&(n.activeTexture(Se),k=Se),n.bindTexture(j,Me||G[j]),Ie.type=j,Ie.texture=Me)}function B(){const j=O[k];j!==void 0&&j.type!==void 0&&(n.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function N(){try{n.compressedTexImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Z(){try{n.compressedTexImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function re(){try{n.texSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function pe(){try{n.texSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function oe(){try{n.compressedTexSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Oe(){try{n.compressedTexSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function be(){try{n.texStorage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ne(){try{n.texStorage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ke(){try{n.texImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ge(){try{n.texImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ce(j){K.equals(j)===!1&&(n.scissor(j.x,j.y,j.z,j.w),K.copy(j))}function Xe(j){ue.equals(j)===!1&&(n.viewport(j.x,j.y,j.z,j.w),ue.copy(j))}function ze(j,Me){let Se=c.get(Me);Se===void 0&&(Se=new WeakMap,c.set(Me,Se));let Ie=Se.get(j);Ie===void 0&&(Ie=n.getUniformBlockIndex(Me,j.name),Se.set(j,Ie))}function Te(j,Me){const Ie=c.get(Me).get(j);l.get(Me)!==Ie&&(n.uniformBlockBinding(Me,Ie,j.__bindingPointIndex),l.set(Me,Ie))}function qe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},k=null,O={},f={},h=new WeakMap,d=[],v=null,y=!1,_=null,p=null,T=null,b=null,S=null,E=null,C=null,L=new Le(0,0,0),U=0,A=!1,P=null,g=null,m=null,M=null,w=null,K.set(0,0,n.canvas.width,n.canvas.height),ue.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:q,disable:X,bindFramebuffer:ae,drawBuffers:fe,useProgram:Pe,setBlending:te,setMaterial:ce,setFlipSided:Q,setCullFace:se,setLineWidth:xe,setPolygonOffset:de,setScissorTest:ye,activeTexture:Be,bindTexture:Ge,unbindTexture:B,compressedTexImage2D:N,compressedTexImage3D:Z,texImage2D:ke,texImage3D:ge,updateUBOMapping:ze,uniformBlockBinding:Te,texStorage2D:be,texStorage3D:Ne,texSubImage2D:re,texSubImage3D:pe,compressedTexSubImage2D:oe,compressedTexSubImage3D:Oe,scissor:Ce,viewport:Xe,reset:qe}}function v2(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,u=new WeakMap;let f;const h=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(B,N){return d?new OffscreenCanvas(B,N):vc("canvas")}function y(B,N,Z){let re=1;const pe=Ge(B);if((pe.width>Z||pe.height>Z)&&(re=Z/Math.max(pe.width,pe.height)),re<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){const oe=Math.floor(re*pe.width),Oe=Math.floor(re*pe.height);f===void 0&&(f=v(oe,Oe));const be=N?v(oe,Oe):f;return be.width=oe,be.height=Oe,be.getContext("2d").drawImage(B,0,0,oe,Oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+oe+"x"+Oe+")."),be}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),B;return B}function _(B){return B.generateMipmaps}function p(B){n.generateMipmap(B)}function T(B){return B.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?n.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(B,N,Z,re,pe=!1){if(B!==null){if(n[B]!==void 0)return n[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let oe=N;if(N===n.RED&&(Z===n.FLOAT&&(oe=n.R32F),Z===n.HALF_FLOAT&&(oe=n.R16F),Z===n.UNSIGNED_BYTE&&(oe=n.R8)),N===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(oe=n.R8UI),Z===n.UNSIGNED_SHORT&&(oe=n.R16UI),Z===n.UNSIGNED_INT&&(oe=n.R32UI),Z===n.BYTE&&(oe=n.R8I),Z===n.SHORT&&(oe=n.R16I),Z===n.INT&&(oe=n.R32I)),N===n.RG&&(Z===n.FLOAT&&(oe=n.RG32F),Z===n.HALF_FLOAT&&(oe=n.RG16F),Z===n.UNSIGNED_BYTE&&(oe=n.RG8)),N===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(oe=n.RG8UI),Z===n.UNSIGNED_SHORT&&(oe=n.RG16UI),Z===n.UNSIGNED_INT&&(oe=n.RG32UI),Z===n.BYTE&&(oe=n.RG8I),Z===n.SHORT&&(oe=n.RG16I),Z===n.INT&&(oe=n.RG32I)),N===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(oe=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(oe=n.RGB16UI),Z===n.UNSIGNED_INT&&(oe=n.RGB32UI),Z===n.BYTE&&(oe=n.RGB8I),Z===n.SHORT&&(oe=n.RGB16I),Z===n.INT&&(oe=n.RGB32I)),N===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(oe=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(oe=n.RGBA16UI),Z===n.UNSIGNED_INT&&(oe=n.RGBA32UI),Z===n.BYTE&&(oe=n.RGBA8I),Z===n.SHORT&&(oe=n.RGBA16I),Z===n.INT&&(oe=n.RGBA32I)),N===n.RGB&&(Z===n.UNSIGNED_INT_5_9_9_9_REV&&(oe=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(oe=n.R11F_G11F_B10F)),N===n.RGBA){const Oe=pe?gc:it.getTransfer(re);Z===n.FLOAT&&(oe=n.RGBA32F),Z===n.HALF_FLOAT&&(oe=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(oe=Oe===ut?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT_4_4_4_4&&(oe=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(oe=n.RGB5_A1)}return(oe===n.R16F||oe===n.R32F||oe===n.RG16F||oe===n.RG32F||oe===n.RGBA16F||oe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function S(B,N){let Z;return B?N===null||N===Or||N===ko?Z=n.DEPTH24_STENCIL8:N===Kn?Z=n.DEPTH32F_STENCIL8:N===No&&(Z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):N===null||N===Or||N===ko?Z=n.DEPTH_COMPONENT24:N===Kn?Z=n.DEPTH_COMPONENT32F:N===No&&(Z=n.DEPTH_COMPONENT16),Z}function E(B,N){return _(B)===!0||B.isFramebufferTexture&&B.minFilter!==Sn&&B.minFilter!==Zn?Math.log2(Math.max(N.width,N.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?N.mipmaps.length:1}function C(B){const N=B.target;N.removeEventListener("dispose",C),U(N),N.isVideoTexture&&u.delete(N)}function L(B){const N=B.target;N.removeEventListener("dispose",L),P(N)}function U(B){const N=i.get(B);if(N.__webglInit===void 0)return;const Z=B.source,re=h.get(Z);if(re){const pe=re[N.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&A(B),Object.keys(re).length===0&&h.delete(Z)}i.remove(B)}function A(B){const N=i.get(B);n.deleteTexture(N.__webglTexture);const Z=B.source,re=h.get(Z);delete re[N.__cacheKey],o.memory.textures--}function P(B){const N=i.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),i.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(N.__webglFramebuffer[re]))for(let pe=0;pe<N.__webglFramebuffer[re].length;pe++)n.deleteFramebuffer(N.__webglFramebuffer[re][pe]);else n.deleteFramebuffer(N.__webglFramebuffer[re]);N.__webglDepthbuffer&&n.deleteRenderbuffer(N.__webglDepthbuffer[re])}else{if(Array.isArray(N.__webglFramebuffer))for(let re=0;re<N.__webglFramebuffer.length;re++)n.deleteFramebuffer(N.__webglFramebuffer[re]);else n.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&n.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&n.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let re=0;re<N.__webglColorRenderbuffer.length;re++)N.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(N.__webglColorRenderbuffer[re]);N.__webglDepthRenderbuffer&&n.deleteRenderbuffer(N.__webglDepthRenderbuffer)}const Z=B.textures;for(let re=0,pe=Z.length;re<pe;re++){const oe=i.get(Z[re]);oe.__webglTexture&&(n.deleteTexture(oe.__webglTexture),o.memory.textures--),i.remove(Z[re])}i.remove(B)}let g=0;function m(){g=0}function M(){const B=g;return B>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+r.maxTextures),g+=1,B}function w(B){const N=[];return N.push(B.wrapS),N.push(B.wrapT),N.push(B.wrapR||0),N.push(B.magFilter),N.push(B.minFilter),N.push(B.anisotropy),N.push(B.internalFormat),N.push(B.format),N.push(B.type),N.push(B.generateMipmaps),N.push(B.premultiplyAlpha),N.push(B.flipY),N.push(B.unpackAlignment),N.push(B.colorSpace),N.join()}function I(B,N){const Z=i.get(B);if(B.isVideoTexture&&ye(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&Z.__version!==B.version){const re=B.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(Z,B,N);return}}else B.isExternalTexture&&(Z.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+N)}function x(B,N){const Z=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&Z.__version!==B.version){G(Z,B,N);return}t.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+N)}function R(B,N){const Z=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&Z.__version!==B.version){G(Z,B,N);return}t.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+N)}function D(B,N){const Z=i.get(B);if(B.version>0&&Z.__version!==B.version){q(Z,B,N);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+N)}const k={[o0]:n.REPEAT,[Ir]:n.CLAMP_TO_EDGE,[a0]:n.MIRRORED_REPEAT},O={[Sn]:n.NEAREST,[t1]:n.NEAREST_MIPMAP_NEAREST,[ca]:n.NEAREST_MIPMAP_LINEAR,[Zn]:n.LINEAR,[Wc]:n.LINEAR_MIPMAP_NEAREST,[Dr]:n.LINEAR_MIPMAP_LINEAR},V={[s1]:n.NEVER,[f1]:n.ALWAYS,[o1]:n.LESS,[ud]:n.LEQUAL,[a1]:n.EQUAL,[u1]:n.GEQUAL,[c1]:n.GREATER,[l1]:n.NOTEQUAL};function W(B,N){if(N.type===Kn&&e.has("OES_texture_float_linear")===!1&&(N.magFilter===Zn||N.magFilter===Wc||N.magFilter===ca||N.magFilter===Dr||N.minFilter===Zn||N.minFilter===Wc||N.minFilter===ca||N.minFilter===Dr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(B,n.TEXTURE_WRAP_S,k[N.wrapS]),n.texParameteri(B,n.TEXTURE_WRAP_T,k[N.wrapT]),(B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY)&&n.texParameteri(B,n.TEXTURE_WRAP_R,k[N.wrapR]),n.texParameteri(B,n.TEXTURE_MAG_FILTER,O[N.magFilter]),n.texParameteri(B,n.TEXTURE_MIN_FILTER,O[N.minFilter]),N.compareFunction&&(n.texParameteri(B,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(B,n.TEXTURE_COMPARE_FUNC,V[N.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(N.magFilter===Sn||N.minFilter!==ca&&N.minFilter!==Dr||N.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(N.anisotropy>1||i.get(N).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(B,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(N.anisotropy,r.getMaxAnisotropy())),i.get(N).__currentAnisotropy=N.anisotropy}}}function K(B,N){let Z=!1;B.__webglInit===void 0&&(B.__webglInit=!0,N.addEventListener("dispose",C));const re=N.source;let pe=h.get(re);pe===void 0&&(pe={},h.set(re,pe));const oe=w(N);if(oe!==B.__cacheKey){pe[oe]===void 0&&(pe[oe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),pe[oe].usedTimes++;const Oe=pe[B.__cacheKey];Oe!==void 0&&(pe[B.__cacheKey].usedTimes--,Oe.usedTimes===0&&A(N)),B.__cacheKey=oe,B.__webglTexture=pe[oe].texture}return Z}function ue(B,N,Z){return Math.floor(Math.floor(B/Z)/N)}function $(B,N,Z,re){const oe=B.updateRanges;if(oe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,N.width,N.height,Z,re,N.data);else{oe.sort((ge,Ce)=>ge.start-Ce.start);let Oe=0;for(let ge=1;ge<oe.length;ge++){const Ce=oe[Oe],Xe=oe[ge],ze=Ce.start+Ce.count,Te=ue(Xe.start,N.width,4),qe=ue(Ce.start,N.width,4);Xe.start<=ze+1&&Te===qe&&ue(Xe.start+Xe.count-1,N.width,4)===Te?Ce.count=Math.max(Ce.count,Xe.start+Xe.count-Ce.start):(++Oe,oe[Oe]=Xe)}oe.length=Oe+1;const be=n.getParameter(n.UNPACK_ROW_LENGTH),Ne=n.getParameter(n.UNPACK_SKIP_PIXELS),ke=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,N.width);for(let ge=0,Ce=oe.length;ge<Ce;ge++){const Xe=oe[ge],ze=Math.floor(Xe.start/4),Te=Math.ceil(Xe.count/4),qe=ze%N.width,j=Math.floor(ze/N.width),Me=Te,Se=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,qe),n.pixelStorei(n.UNPACK_SKIP_ROWS,j),t.texSubImage2D(n.TEXTURE_2D,0,qe,j,Me,Se,Z,re,N.data)}B.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,be),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ne),n.pixelStorei(n.UNPACK_SKIP_ROWS,ke)}}function G(B,N,Z){let re=n.TEXTURE_2D;(N.isDataArrayTexture||N.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),N.isData3DTexture&&(re=n.TEXTURE_3D);const pe=K(B,N),oe=N.source;t.bindTexture(re,B.__webglTexture,n.TEXTURE0+Z);const Oe=i.get(oe);if(oe.version!==Oe.__version||pe===!0){t.activeTexture(n.TEXTURE0+Z);const be=it.getPrimaries(it.workingColorSpace),Ne=N.colorSpace===Zi?null:it.getPrimaries(N.colorSpace),ke=N.colorSpace===Zi||be===Ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,N.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,N.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let ge=y(N.image,!1,r.maxTextureSize);ge=Be(N,ge);const Ce=s.convert(N.format,N.colorSpace),Xe=s.convert(N.type);let ze=b(N.internalFormat,Ce,Xe,N.colorSpace,N.isVideoTexture);W(re,N);let Te;const qe=N.mipmaps,j=N.isVideoTexture!==!0,Me=Oe.__version===void 0||pe===!0,Se=oe.dataReady,Ie=E(N,ge);if(N.isDepthTexture)ze=S(N.format===Oo,N.type),Me&&(j?t.texStorage2D(n.TEXTURE_2D,1,ze,ge.width,ge.height):t.texImage2D(n.TEXTURE_2D,0,ze,ge.width,ge.height,0,Ce,Xe,null));else if(N.isDataTexture)if(qe.length>0){j&&Me&&t.texStorage2D(n.TEXTURE_2D,Ie,ze,qe[0].width,qe[0].height);for(let _e=0,he=qe.length;_e<he;_e++)Te=qe[_e],j?Se&&t.texSubImage2D(n.TEXTURE_2D,_e,0,0,Te.width,Te.height,Ce,Xe,Te.data):t.texImage2D(n.TEXTURE_2D,_e,ze,Te.width,Te.height,0,Ce,Xe,Te.data);N.generateMipmaps=!1}else j?(Me&&t.texStorage2D(n.TEXTURE_2D,Ie,ze,ge.width,ge.height),Se&&$(N,ge,Ce,Xe)):t.texImage2D(n.TEXTURE_2D,0,ze,ge.width,ge.height,0,Ce,Xe,ge.data);else if(N.isCompressedTexture)if(N.isCompressedArrayTexture){j&&Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ie,ze,qe[0].width,qe[0].height,ge.depth);for(let _e=0,he=qe.length;_e<he;_e++)if(Te=qe[_e],N.format!==Fn)if(Ce!==null)if(j){if(Se)if(N.layerUpdates.size>0){const Fe=eh(Te.width,Te.height,N.format,N.type);for(const Ye of N.layerUpdates){const ht=Te.data.subarray(Ye*Fe/Te.data.BYTES_PER_ELEMENT,(Ye+1)*Fe/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_e,0,0,Ye,Te.width,Te.height,1,Ce,ht)}N.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_e,0,0,0,Te.width,Te.height,ge.depth,Ce,Te.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,_e,ze,Te.width,Te.height,ge.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else j?Se&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,_e,0,0,0,Te.width,Te.height,ge.depth,Ce,Xe,Te.data):t.texImage3D(n.TEXTURE_2D_ARRAY,_e,ze,Te.width,Te.height,ge.depth,0,Ce,Xe,Te.data)}else{j&&Me&&t.texStorage2D(n.TEXTURE_2D,Ie,ze,qe[0].width,qe[0].height);for(let _e=0,he=qe.length;_e<he;_e++)Te=qe[_e],N.format!==Fn?Ce!==null?j?Se&&t.compressedTexSubImage2D(n.TEXTURE_2D,_e,0,0,Te.width,Te.height,Ce,Te.data):t.compressedTexImage2D(n.TEXTURE_2D,_e,ze,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):j?Se&&t.texSubImage2D(n.TEXTURE_2D,_e,0,0,Te.width,Te.height,Ce,Xe,Te.data):t.texImage2D(n.TEXTURE_2D,_e,ze,Te.width,Te.height,0,Ce,Xe,Te.data)}else if(N.isDataArrayTexture)if(j){if(Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ie,ze,ge.width,ge.height,ge.depth),Se)if(N.layerUpdates.size>0){const _e=eh(ge.width,ge.height,N.format,N.type);for(const he of N.layerUpdates){const Fe=ge.data.subarray(he*_e/ge.data.BYTES_PER_ELEMENT,(he+1)*_e/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,he,ge.width,ge.height,1,Ce,Xe,Fe)}N.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Ce,Xe,ge.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ze,ge.width,ge.height,ge.depth,0,Ce,Xe,ge.data);else if(N.isData3DTexture)j?(Me&&t.texStorage3D(n.TEXTURE_3D,Ie,ze,ge.width,ge.height,ge.depth),Se&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Ce,Xe,ge.data)):t.texImage3D(n.TEXTURE_3D,0,ze,ge.width,ge.height,ge.depth,0,Ce,Xe,ge.data);else if(N.isFramebufferTexture){if(Me)if(j)t.texStorage2D(n.TEXTURE_2D,Ie,ze,ge.width,ge.height);else{let _e=ge.width,he=ge.height;for(let Fe=0;Fe<Ie;Fe++)t.texImage2D(n.TEXTURE_2D,Fe,ze,_e,he,0,Ce,Xe,null),_e>>=1,he>>=1}}else if(qe.length>0){if(j&&Me){const _e=Ge(qe[0]);t.texStorage2D(n.TEXTURE_2D,Ie,ze,_e.width,_e.height)}for(let _e=0,he=qe.length;_e<he;_e++)Te=qe[_e],j?Se&&t.texSubImage2D(n.TEXTURE_2D,_e,0,0,Ce,Xe,Te):t.texImage2D(n.TEXTURE_2D,_e,ze,Ce,Xe,Te);N.generateMipmaps=!1}else if(j){if(Me){const _e=Ge(ge);t.texStorage2D(n.TEXTURE_2D,Ie,ze,_e.width,_e.height)}Se&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ce,Xe,ge)}else t.texImage2D(n.TEXTURE_2D,0,ze,Ce,Xe,ge);_(N)&&p(re),Oe.__version=oe.version,N.onUpdate&&N.onUpdate(N)}B.__version=N.version}function q(B,N,Z){if(N.image.length!==6)return;const re=K(B,N),pe=N.source;t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+Z);const oe=i.get(pe);if(pe.version!==oe.__version||re===!0){t.activeTexture(n.TEXTURE0+Z);const Oe=it.getPrimaries(it.workingColorSpace),be=N.colorSpace===Zi?null:it.getPrimaries(N.colorSpace),Ne=N.colorSpace===Zi||Oe===be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,N.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,N.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);const ke=N.isCompressedTexture||N.image[0].isCompressedTexture,ge=N.image[0]&&N.image[0].isDataTexture,Ce=[];for(let he=0;he<6;he++)!ke&&!ge?Ce[he]=y(N.image[he],!0,r.maxCubemapSize):Ce[he]=ge?N.image[he].image:N.image[he],Ce[he]=Be(N,Ce[he]);const Xe=Ce[0],ze=s.convert(N.format,N.colorSpace),Te=s.convert(N.type),qe=b(N.internalFormat,ze,Te,N.colorSpace),j=N.isVideoTexture!==!0,Me=oe.__version===void 0||re===!0,Se=pe.dataReady;let Ie=E(N,Xe);W(n.TEXTURE_CUBE_MAP,N);let _e;if(ke){j&&Me&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,qe,Xe.width,Xe.height);for(let he=0;he<6;he++){_e=Ce[he].mipmaps;for(let Fe=0;Fe<_e.length;Fe++){const Ye=_e[Fe];N.format!==Fn?ze!==null?j?Se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Fe,0,0,Ye.width,Ye.height,ze,Ye.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Fe,qe,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Fe,0,0,Ye.width,Ye.height,ze,Te,Ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Fe,qe,Ye.width,Ye.height,0,ze,Te,Ye.data)}}}else{if(_e=N.mipmaps,j&&Me){_e.length>0&&Ie++;const he=Ge(Ce[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,qe,he.width,he.height)}for(let he=0;he<6;he++)if(ge){j?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Ce[he].width,Ce[he].height,ze,Te,Ce[he].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,qe,Ce[he].width,Ce[he].height,0,ze,Te,Ce[he].data);for(let Fe=0;Fe<_e.length;Fe++){const ht=_e[Fe].image[he].image;j?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Fe+1,0,0,ht.width,ht.height,ze,Te,ht.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Fe+1,qe,ht.width,ht.height,0,ze,Te,ht.data)}}else{j?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,ze,Te,Ce[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,qe,ze,Te,Ce[he]);for(let Fe=0;Fe<_e.length;Fe++){const Ye=_e[Fe];j?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Fe+1,0,0,ze,Te,Ye.image[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Fe+1,qe,ze,Te,Ye.image[he])}}}_(N)&&p(n.TEXTURE_CUBE_MAP),oe.__version=pe.version,N.onUpdate&&N.onUpdate(N)}B.__version=N.version}function X(B,N,Z,re,pe,oe){const Oe=s.convert(Z.format,Z.colorSpace),be=s.convert(Z.type),Ne=b(Z.internalFormat,Oe,be,Z.colorSpace),ke=i.get(N),ge=i.get(Z);if(ge.__renderTarget=N,!ke.__hasExternalTextures){const Ce=Math.max(1,N.width>>oe),Xe=Math.max(1,N.height>>oe);pe===n.TEXTURE_3D||pe===n.TEXTURE_2D_ARRAY?t.texImage3D(pe,oe,Ne,Ce,Xe,N.depth,0,Oe,be,null):t.texImage2D(pe,oe,Ne,Ce,Xe,0,Oe,be,null)}t.bindFramebuffer(n.FRAMEBUFFER,B),de(N)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,pe,ge.__webglTexture,0,xe(N)):(pe===n.TEXTURE_2D||pe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,pe,ge.__webglTexture,oe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(B,N,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,B),N.depthBuffer){const re=N.depthTexture,pe=re&&re.isDepthTexture?re.type:null,oe=S(N.stencilBuffer,pe),Oe=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=xe(N);de(N)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,be,oe,N.width,N.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,be,oe,N.width,N.height):n.renderbufferStorage(n.RENDERBUFFER,oe,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Oe,n.RENDERBUFFER,B)}else{const re=N.textures;for(let pe=0;pe<re.length;pe++){const oe=re[pe],Oe=s.convert(oe.format,oe.colorSpace),be=s.convert(oe.type),Ne=b(oe.internalFormat,Oe,be,oe.colorSpace),ke=xe(N);Z&&de(N)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ke,Ne,N.width,N.height):de(N)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ke,Ne,N.width,N.height):n.renderbufferStorage(n.RENDERBUFFER,Ne,N.width,N.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function fe(B,N){if(N&&N.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,B),!(N.depthTexture&&N.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const re=i.get(N.depthTexture);re.__renderTarget=N,(!re.__webglTexture||N.depthTexture.image.width!==N.width||N.depthTexture.image.height!==N.height)&&(N.depthTexture.image.width=N.width,N.depthTexture.image.height=N.height,N.depthTexture.needsUpdate=!0),I(N.depthTexture,0);const pe=re.__webglTexture,oe=xe(N);if(N.depthTexture.format===Fo)de(N)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,pe,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,pe,0);else if(N.depthTexture.format===Oo)de(N)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,pe,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,pe,0);else throw new Error("Unknown depthTexture format")}function Pe(B){const N=i.get(B),Z=B.isWebGLCubeRenderTarget===!0;if(N.__boundDepthTexture!==B.depthTexture){const re=B.depthTexture;if(N.__depthDisposeCallback&&N.__depthDisposeCallback(),re){const pe=()=>{delete N.__boundDepthTexture,delete N.__depthDisposeCallback,re.removeEventListener("dispose",pe)};re.addEventListener("dispose",pe),N.__depthDisposeCallback=pe}N.__boundDepthTexture=re}if(B.depthTexture&&!N.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");const re=B.texture.mipmaps;re&&re.length>0?fe(N.__webglFramebuffer[0],B):fe(N.__webglFramebuffer,B)}else if(Z){N.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,N.__webglFramebuffer[re]),N.__webglDepthbuffer[re]===void 0)N.__webglDepthbuffer[re]=n.createRenderbuffer(),ae(N.__webglDepthbuffer[re],B,!1);else{const pe=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=N.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,oe)}}else{const re=B.texture.mipmaps;if(re&&re.length>0?t.bindFramebuffer(n.FRAMEBUFFER,N.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,N.__webglFramebuffer),N.__webglDepthbuffer===void 0)N.__webglDepthbuffer=n.createRenderbuffer(),ae(N.__webglDepthbuffer,B,!1);else{const pe=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=N.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,oe)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function le(B,N,Z){const re=i.get(B);N!==void 0&&X(re.__webglFramebuffer,B,B.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&Pe(B)}function z(B){const N=B.texture,Z=i.get(B),re=i.get(N);B.addEventListener("dispose",L);const pe=B.textures,oe=B.isWebGLCubeRenderTarget===!0,Oe=pe.length>1;if(Oe||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=N.version,o.memory.textures++),oe){Z.__webglFramebuffer=[];for(let be=0;be<6;be++)if(N.mipmaps&&N.mipmaps.length>0){Z.__webglFramebuffer[be]=[];for(let Ne=0;Ne<N.mipmaps.length;Ne++)Z.__webglFramebuffer[be][Ne]=n.createFramebuffer()}else Z.__webglFramebuffer[be]=n.createFramebuffer()}else{if(N.mipmaps&&N.mipmaps.length>0){Z.__webglFramebuffer=[];for(let be=0;be<N.mipmaps.length;be++)Z.__webglFramebuffer[be]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(Oe)for(let be=0,Ne=pe.length;be<Ne;be++){const ke=i.get(pe[be]);ke.__webglTexture===void 0&&(ke.__webglTexture=n.createTexture(),o.memory.textures++)}if(B.samples>0&&de(B)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let be=0;be<pe.length;be++){const Ne=pe[be];Z.__webglColorRenderbuffer[be]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[be]);const ke=s.convert(Ne.format,Ne.colorSpace),ge=s.convert(Ne.type),Ce=b(Ne.internalFormat,ke,ge,Ne.colorSpace,B.isXRRenderTarget===!0),Xe=xe(B);n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe,Ce,B.width,B.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,Z.__webglColorRenderbuffer[be])}n.bindRenderbuffer(n.RENDERBUFFER,null),B.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),ae(Z.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(oe){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),W(n.TEXTURE_CUBE_MAP,N);for(let be=0;be<6;be++)if(N.mipmaps&&N.mipmaps.length>0)for(let Ne=0;Ne<N.mipmaps.length;Ne++)X(Z.__webglFramebuffer[be][Ne],B,N,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ne);else X(Z.__webglFramebuffer[be],B,N,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);_(N)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Oe){for(let be=0,Ne=pe.length;be<Ne;be++){const ke=pe[be],ge=i.get(ke);let Ce=n.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Ce=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ce,ge.__webglTexture),W(Ce,ke),X(Z.__webglFramebuffer,B,ke,n.COLOR_ATTACHMENT0+be,Ce,0),_(ke)&&p(Ce)}t.unbindTexture()}else{let be=n.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(be=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(be,re.__webglTexture),W(be,N),N.mipmaps&&N.mipmaps.length>0)for(let Ne=0;Ne<N.mipmaps.length;Ne++)X(Z.__webglFramebuffer[Ne],B,N,n.COLOR_ATTACHMENT0,be,Ne);else X(Z.__webglFramebuffer,B,N,n.COLOR_ATTACHMENT0,be,0);_(N)&&p(be),t.unbindTexture()}B.depthBuffer&&Pe(B)}function te(B){const N=B.textures;for(let Z=0,re=N.length;Z<re;Z++){const pe=N[Z];if(_(pe)){const oe=T(B),Oe=i.get(pe).__webglTexture;t.bindTexture(oe,Oe),p(oe),t.unbindTexture()}}}const ce=[],Q=[];function se(B){if(B.samples>0){if(de(B)===!1){const N=B.textures,Z=B.width,re=B.height;let pe=n.COLOR_BUFFER_BIT;const oe=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Oe=i.get(B),be=N.length>1;if(be)for(let ke=0;ke<N.length;ke++)t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer);const Ne=B.texture.mipmaps;Ne&&Ne.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let ke=0;ke<N.length;ke++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(pe|=n.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(pe|=n.STENCIL_BUFFER_BIT)),be){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Oe.__webglColorRenderbuffer[ke]);const ge=i.get(N[ke]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ge,0)}n.blitFramebuffer(0,0,Z,re,0,0,Z,re,pe,n.NEAREST),l===!0&&(ce.length=0,Q.length=0,ce.push(n.COLOR_ATTACHMENT0+ke),B.depthBuffer&&B.resolveDepthBuffer===!1&&(ce.push(oe),Q.push(oe),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Q)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ce))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),be)for(let ke=0;ke<N.length;ke++){t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.RENDERBUFFER,Oe.__webglColorRenderbuffer[ke]);const ge=i.get(N[ke]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.TEXTURE_2D,ge,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&l){const N=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[N])}}}function xe(B){return Math.min(r.maxSamples,B.samples)}function de(B){const N=i.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&N.__useRenderToTexture!==!1}function ye(B){const N=o.render.frame;u.get(B)!==N&&(u.set(B,N),B.update())}function Be(B,N){const Z=B.colorSpace,re=B.format,pe=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||Z!==Gs&&Z!==Zi&&(it.getTransfer(Z)===ut?(re!==Fn||pe!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),N}function Ge(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=M,this.resetTextureUnits=m,this.setTexture2D=I,this.setTexture2DArray=x,this.setTexture3D=R,this.setTextureCube=D,this.rebindTextures=le,this.setupRenderTarget=z,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=X,this.useMultisampledRTT=de}function x2(n,e){function t(i,r=Zi){let s;const o=it.getTransfer(r);if(i===xi)return n.UNSIGNED_BYTE;if(i===xu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===yu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===sd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===od)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===id)return n.BYTE;if(i===rd)return n.SHORT;if(i===No)return n.UNSIGNED_SHORT;if(i===vu)return n.INT;if(i===Or)return n.UNSIGNED_INT;if(i===Kn)return n.FLOAT;if(i===Qo)return n.HALF_FLOAT;if(i===ad)return n.ALPHA;if(i===cd)return n.RGB;if(i===Fn)return n.RGBA;if(i===Fo)return n.DEPTH_COMPONENT;if(i===Oo)return n.DEPTH_STENCIL;if(i===Mu)return n.RED;if(i===bu)return n.RED_INTEGER;if(i===ld)return n.RG;if(i===Su)return n.RG_INTEGER;if(i===Eu)return n.RGBA_INTEGER;if(i===qa||i===Ja||i===Za||i===Ka)if(o===ut)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===qa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ja)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Za)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ka)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===qa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ja)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Za)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ka)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===c0||i===l0||i===u0||i===f0)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===c0)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===l0)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===u0)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===f0)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===h0||i===d0||i===p0)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===h0||i===d0)return o===ut?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===p0)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===m0||i===g0||i===_0||i===v0||i===x0||i===y0||i===M0||i===b0||i===S0||i===E0||i===T0||i===w0||i===C0||i===A0)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===m0)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===g0)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_0)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===v0)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===x0)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===y0)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===M0)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===b0)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===S0)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===E0)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===T0)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===w0)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===C0)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===A0)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===R0||i===P0||i===I0)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===R0)return o===ut?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===P0)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===I0)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===D0||i===L0||i===U0||i===N0)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===D0)return s.COMPRESSED_RED_RGTC1_EXT;if(i===L0)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===U0)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===N0)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ko?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const y2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,M2=`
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

}`;class b2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Td(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new dn({vertexShader:y2,fragmentShader:M2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new ri(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class S2 extends Ys{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,v=null;const y=typeof XRWebGLBinding<"u",_=new b2,p={},T=t.getContextAttributes();let b=null,S=null;const E=[],C=[],L=new me;let U=null;const A=new un;A.viewport=new _t;const P=new un;P.viewport=new _t;const g=[A,P],m=new Wg;let M=null,w=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let q=E[G];return q===void 0&&(q=new fl,E[G]=q),q.getTargetRaySpace()},this.getControllerGrip=function(G){let q=E[G];return q===void 0&&(q=new fl,E[G]=q),q.getGripSpace()},this.getHand=function(G){let q=E[G];return q===void 0&&(q=new fl,E[G]=q),q.getHandSpace()};function I(G){const q=C.indexOf(G.inputSource);if(q===-1)return;const X=E[q];X!==void 0&&(X.update(G.inputSource,G.frame,c||o),X.dispatchEvent({type:G.type,data:G.inputSource}))}function x(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",x),r.removeEventListener("inputsourceschange",R);for(let G=0;G<E.length;G++){const q=C[G];q!==null&&(C[G]=null,E[G].disconnect(q))}M=null,w=null,_.reset();for(const G in p)delete p[G];e.setRenderTarget(b),d=null,h=null,f=null,r=null,S=null,$.stop(),i.isPresenting=!1,e.setPixelRatio(U),e.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(G){if(r=G,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",x),r.addEventListener("inputsourceschange",R),T.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(L),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let X=null,ae=null,fe=null;T.depth&&(fe=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,X=T.stencil?Oo:Fo,ae=T.stencil?ko:Or);const Pe={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(Pe),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new zr(h.textureWidth,h.textureHeight,{format:Fn,type:xi,depthTexture:new Ed(h.textureWidth,h.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const X={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,X),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new zr(d.framebufferWidth,d.framebufferHeight,{format:Fn,type:xi,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),$.setContext(r),$.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function R(G){for(let q=0;q<G.removed.length;q++){const X=G.removed[q],ae=C.indexOf(X);ae>=0&&(C[ae]=null,E[ae].disconnect(X))}for(let q=0;q<G.added.length;q++){const X=G.added[q];let ae=C.indexOf(X);if(ae===-1){for(let Pe=0;Pe<E.length;Pe++)if(Pe>=C.length){C.push(X),ae=Pe;break}else if(C[Pe]===null){C[Pe]=X,ae=Pe;break}if(ae===-1)break}const fe=E[ae];fe&&fe.connect(X)}}const D=new H,k=new H;function O(G,q,X){D.setFromMatrixPosition(q.matrixWorld),k.setFromMatrixPosition(X.matrixWorld);const ae=D.distanceTo(k),fe=q.projectionMatrix.elements,Pe=X.projectionMatrix.elements,le=fe[14]/(fe[10]-1),z=fe[14]/(fe[10]+1),te=(fe[9]+1)/fe[5],ce=(fe[9]-1)/fe[5],Q=(fe[8]-1)/fe[0],se=(Pe[8]+1)/Pe[0],xe=le*Q,de=le*se,ye=ae/(-Q+se),Be=ye*-Q;if(q.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Be),G.translateZ(ye),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),fe[10]===-1)G.projectionMatrix.copy(q.projectionMatrix),G.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{const Ge=le+ye,B=z+ye,N=xe-Be,Z=de+(ae-Be),re=te*z/B*Ge,pe=ce*z/B*Ge;G.projectionMatrix.makePerspective(N,Z,re,pe,Ge,B),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function V(G,q){q===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(q.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(r===null)return;let q=G.near,X=G.far;_.texture!==null&&(_.depthNear>0&&(q=_.depthNear),_.depthFar>0&&(X=_.depthFar)),m.near=P.near=A.near=q,m.far=P.far=A.far=X,(M!==m.near||w!==m.far)&&(r.updateRenderState({depthNear:m.near,depthFar:m.far}),M=m.near,w=m.far),m.layers.mask=G.layers.mask|6,A.layers.mask=m.layers.mask&3,P.layers.mask=m.layers.mask&5;const ae=G.parent,fe=m.cameras;V(m,ae);for(let Pe=0;Pe<fe.length;Pe++)V(fe[Pe],ae);fe.length===2?O(m,A,P):m.projectionMatrix.copy(A.projectionMatrix),W(G,m,ae)};function W(G,q,X){X===null?G.matrix.copy(q.matrixWorld):(G.matrix.copy(X.matrixWorld),G.matrix.invert(),G.matrix.multiply(q.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(q.projectionMatrix),G.projectionMatrixInverse.copy(q.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=zo*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return m},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(G){l=G,h!==null&&(h.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(m)},this.getCameraTexture=function(G){return p[G]};let K=null;function ue(G,q){if(u=q.getViewerPose(c||o),v=q,u!==null){const X=u.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let ae=!1;X.length!==m.cameras.length&&(m.cameras.length=0,ae=!0);for(let z=0;z<X.length;z++){const te=X[z];let ce=null;if(d!==null)ce=d.getViewport(te);else{const se=f.getViewSubImage(h,te);ce=se.viewport,z===0&&(e.setRenderTargetTextures(S,se.colorTexture,se.depthStencilTexture),e.setRenderTarget(S))}let Q=g[z];Q===void 0&&(Q=new un,Q.layers.enable(z),Q.viewport=new _t,g[z]=Q),Q.matrix.fromArray(te.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(te.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(ce.x,ce.y,ce.width,ce.height),z===0&&(m.matrix.copy(Q.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale)),ae===!0&&m.cameras.push(Q)}const fe=r.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){f=i.getBinding();const z=f.getDepthInformation(X[0]);z&&z.isValid&&z.texture&&_.init(z,r.renderState)}if(fe&&fe.includes("camera-access")&&y){e.state.unbindTexture(),f=i.getBinding();for(let z=0;z<X.length;z++){const te=X[z].camera;if(te){let ce=p[te];ce||(ce=new Td,p[te]=ce);const Q=f.getCameraImage(te);ce.sourceTexture=Q}}}}for(let X=0;X<E.length;X++){const ae=C[X],fe=E[X];ae!==null&&fe!==void 0&&fe.update(ae,q,c||o)}K&&K(G,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),v=null}const $=new Fd;$.setAnimationLoop(ue),this.setAnimationLoop=function(G){K=G},this.dispose=function(){}}}const Mr=new Ot,E2=new je;function T2(n,e){function t(_,p){_.matrixAutoUpdate===!0&&_.updateMatrix(),p.value.copy(_.matrix)}function i(_,p){p.color.getRGB(_.fogColor.value,gd(n)),p.isFog?(_.fogNear.value=p.near,_.fogFar.value=p.far):p.isFogExp2&&(_.fogDensity.value=p.density)}function r(_,p,T,b,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(_,p):p.isMeshToonMaterial?(s(_,p),f(_,p)):p.isMeshPhongMaterial?(s(_,p),u(_,p)):p.isMeshStandardMaterial?(s(_,p),h(_,p),p.isMeshPhysicalMaterial&&d(_,p,S)):p.isMeshMatcapMaterial?(s(_,p),v(_,p)):p.isMeshDepthMaterial?s(_,p):p.isMeshDistanceMaterial?(s(_,p),y(_,p)):p.isMeshNormalMaterial?s(_,p):p.isLineBasicMaterial?(o(_,p),p.isLineDashedMaterial&&a(_,p)):p.isPointsMaterial?l(_,p,T,b):p.isSpriteMaterial?c(_,p):p.isShadowMaterial?(_.color.value.copy(p.color),_.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(_,p){_.opacity.value=p.opacity,p.color&&_.diffuse.value.copy(p.color),p.emissive&&_.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(_.map.value=p.map,t(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.bumpMap&&(_.bumpMap.value=p.bumpMap,t(p.bumpMap,_.bumpMapTransform),_.bumpScale.value=p.bumpScale,p.side===nn&&(_.bumpScale.value*=-1)),p.normalMap&&(_.normalMap.value=p.normalMap,t(p.normalMap,_.normalMapTransform),_.normalScale.value.copy(p.normalScale),p.side===nn&&_.normalScale.value.negate()),p.displacementMap&&(_.displacementMap.value=p.displacementMap,t(p.displacementMap,_.displacementMapTransform),_.displacementScale.value=p.displacementScale,_.displacementBias.value=p.displacementBias),p.emissiveMap&&(_.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,_.emissiveMapTransform)),p.specularMap&&(_.specularMap.value=p.specularMap,t(p.specularMap,_.specularMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest);const T=e.get(p),b=T.envMap,S=T.envMapRotation;b&&(_.envMap.value=b,Mr.copy(S),Mr.x*=-1,Mr.y*=-1,Mr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Mr.y*=-1,Mr.z*=-1),_.envMapRotation.value.setFromMatrix4(E2.makeRotationFromEuler(Mr)),_.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=p.reflectivity,_.ior.value=p.ior,_.refractionRatio.value=p.refractionRatio),p.lightMap&&(_.lightMap.value=p.lightMap,_.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,_.lightMapTransform)),p.aoMap&&(_.aoMap.value=p.aoMap,_.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,_.aoMapTransform))}function o(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,p.map&&(_.map.value=p.map,t(p.map,_.mapTransform))}function a(_,p){_.dashSize.value=p.dashSize,_.totalSize.value=p.dashSize+p.gapSize,_.scale.value=p.scale}function l(_,p,T,b){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.size.value=p.size*T,_.scale.value=b*.5,p.map&&(_.map.value=p.map,t(p.map,_.uvTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function c(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.rotation.value=p.rotation,p.map&&(_.map.value=p.map,t(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function u(_,p){_.specular.value.copy(p.specular),_.shininess.value=Math.max(p.shininess,1e-4)}function f(_,p){p.gradientMap&&(_.gradientMap.value=p.gradientMap)}function h(_,p){_.metalness.value=p.metalness,p.metalnessMap&&(_.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,_.metalnessMapTransform)),_.roughness.value=p.roughness,p.roughnessMap&&(_.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,_.roughnessMapTransform)),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)}function d(_,p,T){_.ior.value=p.ior,p.sheen>0&&(_.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),_.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(_.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,_.sheenColorMapTransform)),p.sheenRoughnessMap&&(_.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,_.sheenRoughnessMapTransform))),p.clearcoat>0&&(_.clearcoat.value=p.clearcoat,_.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(_.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,_.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(_.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn&&_.clearcoatNormalScale.value.negate())),p.dispersion>0&&(_.dispersion.value=p.dispersion),p.iridescence>0&&(_.iridescence.value=p.iridescence,_.iridescenceIOR.value=p.iridescenceIOR,_.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(_.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,_.iridescenceMapTransform)),p.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),p.transmission>0&&(_.transmission.value=p.transmission,_.transmissionSamplerMap.value=T.texture,_.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(_.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,_.transmissionMapTransform)),_.thickness.value=p.thickness,p.thicknessMap&&(_.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=p.attenuationDistance,_.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(_.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(_.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=p.specularIntensity,_.specularColor.value.copy(p.specularColor),p.specularColorMap&&(_.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,_.specularColorMapTransform)),p.specularIntensityMap&&(_.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,_.specularIntensityMapTransform))}function v(_,p){p.matcap&&(_.matcap.value=p.matcap)}function y(_,p){const T=e.get(p).light;_.referencePosition.value.setFromMatrixPosition(T.matrixWorld),_.nearDistance.value=T.shadow.camera.near,_.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function w2(n,e,t,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,b){const S=b.program;i.uniformBlockBinding(T,S)}function c(T,b){let S=r[T.id];S===void 0&&(v(T),S=u(T),r[T.id]=S,T.addEventListener("dispose",_));const E=b.program;i.updateUBOMapping(T,E);const C=e.render.frame;s[T.id]!==C&&(h(T),s[T.id]=C)}function u(T){const b=f();T.__bindingPointIndex=b;const S=n.createBuffer(),E=T.__size,C=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,E,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,S),S}function f(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(T){const b=r[T.id],S=T.uniforms,E=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let C=0,L=S.length;C<L;C++){const U=Array.isArray(S[C])?S[C]:[S[C]];for(let A=0,P=U.length;A<P;A++){const g=U[A];if(d(g,C,A,E)===!0){const m=g.__offset,M=Array.isArray(g.value)?g.value:[g.value];let w=0;for(let I=0;I<M.length;I++){const x=M[I],R=y(x);typeof x=="number"||typeof x=="boolean"?(g.__data[0]=x,n.bufferSubData(n.UNIFORM_BUFFER,m+w,g.__data)):x.isMatrix3?(g.__data[0]=x.elements[0],g.__data[1]=x.elements[1],g.__data[2]=x.elements[2],g.__data[3]=0,g.__data[4]=x.elements[3],g.__data[5]=x.elements[4],g.__data[6]=x.elements[5],g.__data[7]=0,g.__data[8]=x.elements[6],g.__data[9]=x.elements[7],g.__data[10]=x.elements[8],g.__data[11]=0):(x.toArray(g.__data,w),w+=R.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,m,g.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(T,b,S,E){const C=T.value,L=b+"_"+S;if(E[L]===void 0)return typeof C=="number"||typeof C=="boolean"?E[L]=C:E[L]=C.clone(),!0;{const U=E[L];if(typeof C=="number"||typeof C=="boolean"){if(U!==C)return E[L]=C,!0}else if(U.equals(C)===!1)return U.copy(C),!0}return!1}function v(T){const b=T.uniforms;let S=0;const E=16;for(let L=0,U=b.length;L<U;L++){const A=Array.isArray(b[L])?b[L]:[b[L]];for(let P=0,g=A.length;P<g;P++){const m=A[P],M=Array.isArray(m.value)?m.value:[m.value];for(let w=0,I=M.length;w<I;w++){const x=M[w],R=y(x),D=S%E,k=D%R.boundary,O=D+k;S+=k,O!==0&&E-O<R.storage&&(S+=E-O),m.__data=new Float32Array(R.storage/Float32Array.BYTES_PER_ELEMENT),m.__offset=S,S+=R.storage}}}const C=S%E;return C>0&&(S+=E-C),T.__size=S,T.__cache={},this}function y(T){const b={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(b.boundary=4,b.storage=4):T.isVector2?(b.boundary=8,b.storage=8):T.isVector3||T.isColor?(b.boundary=16,b.storage=12):T.isVector4?(b.boundary=16,b.storage=16):T.isMatrix3?(b.boundary=48,b.storage=48):T.isMatrix4?(b.boundary=64,b.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),b}function _(T){const b=T.target;b.removeEventListener("dispose",_);const S=o.indexOf(b.__bindingPointIndex);o.splice(S,1),n.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function p(){for(const T in r)n.deleteBuffer(r[T]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}class Hd{constructor(e={}){const{canvas:t=A1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const v=new Uint32Array(4),y=new Int32Array(4);let _=null,p=null;const T=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ir,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let E=!1;this._outputColorSpace=Yt;let C=0,L=0,U=null,A=-1,P=null;const g=new _t,m=new _t;let M=null;const w=new Le(0);let I=0,x=t.width,R=t.height,D=1,k=null,O=null;const V=new _t(0,0,x,R),W=new _t(0,0,x,R);let K=!1;const ue=new Pu;let $=!1,G=!1;const q=new je,X=new H,ae=new _t,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Pe=!1;function le(){return U===null?D:1}let z=i;function te(F,Y){return t.getContext(F,Y)}try{const F={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${mu}`),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",_e,!1),z===null){const Y="webgl2";if(z=te(Y,F),z===null)throw te(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let ce,Q,se,xe,de,ye,Be,Ge,B,N,Z,re,pe,oe,Oe,be,Ne,ke,ge,Ce,Xe,ze,Te,qe;function j(){ce=new Fx(z),ce.init(),ze=new x2(z,ce),Q=new Px(z,ce,e,ze),se=new _2(z,ce),Q.reversedDepthBuffer&&h&&se.buffers.depth.setReversed(!0),xe=new Bx(z),de=new r2,ye=new v2(z,ce,se,de,Q,ze,xe),Be=new Dx(S),Ge=new kx(S),B=new $g(z),Te=new Ax(z,B),N=new Ox(z,B,xe,Te),Z=new Hx(z,N,B,xe),ge=new Vx(z,Q,ye),be=new Ix(de),re=new i2(S,Be,Ge,ce,Q,Te,be),pe=new T2(S,de),oe=new o2,Oe=new h2(ce),ke=new Cx(S,Be,Ge,se,Z,d,l),Ne=new m2(S,Z,Q),qe=new w2(z,xe,Q,se),Ce=new Rx(z,ce,xe),Xe=new zx(z,ce,xe),xe.programs=re.programs,S.capabilities=Q,S.extensions=ce,S.properties=de,S.renderLists=oe,S.shadowMap=Ne,S.state=se,S.info=xe}j();const Me=new S2(S,z);this.xr=Me,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const F=ce.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){const F=ce.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(F){F!==void 0&&(D=F,this.setSize(x,R,!1))},this.getSize=function(F){return F.set(x,R)},this.setSize=function(F,Y,ee=!0){if(Me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}x=F,R=Y,t.width=Math.floor(F*D),t.height=Math.floor(Y*D),ee===!0&&(t.style.width=F+"px",t.style.height=Y+"px"),this.setViewport(0,0,F,Y)},this.getDrawingBufferSize=function(F){return F.set(x*D,R*D).floor()},this.setDrawingBufferSize=function(F,Y,ee){x=F,R=Y,D=ee,t.width=Math.floor(F*ee),t.height=Math.floor(Y*ee),this.setViewport(0,0,F,Y)},this.getCurrentViewport=function(F){return F.copy(g)},this.getViewport=function(F){return F.copy(V)},this.setViewport=function(F,Y,ee,ie){F.isVector4?V.set(F.x,F.y,F.z,F.w):V.set(F,Y,ee,ie),se.viewport(g.copy(V).multiplyScalar(D).round())},this.getScissor=function(F){return F.copy(W)},this.setScissor=function(F,Y,ee,ie){F.isVector4?W.set(F.x,F.y,F.z,F.w):W.set(F,Y,ee,ie),se.scissor(m.copy(W).multiplyScalar(D).round())},this.getScissorTest=function(){return K},this.setScissorTest=function(F){se.setScissorTest(K=F)},this.setOpaqueSort=function(F){k=F},this.setTransparentSort=function(F){O=F},this.getClearColor=function(F){return F.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(F=!0,Y=!0,ee=!0){let ie=0;if(F){let J=!1;if(U!==null){const ve=U.texture.format;J=ve===Eu||ve===Su||ve===bu}if(J){const ve=U.texture.type,we=ve===xi||ve===Or||ve===No||ve===ko||ve===xu||ve===yu,Ue=ke.getClearColor(),Re=ke.getClearAlpha(),We=Ue.r,$e=Ue.g,Ve=Ue.b;we?(v[0]=We,v[1]=$e,v[2]=Ve,v[3]=Re,z.clearBufferuiv(z.COLOR,0,v)):(y[0]=We,y[1]=$e,y[2]=Ve,y[3]=Re,z.clearBufferiv(z.COLOR,0,y))}else ie|=z.COLOR_BUFFER_BIT}Y&&(ie|=z.DEPTH_BUFFER_BIT),ee&&(ie|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),ke.dispose(),oe.dispose(),Oe.dispose(),de.dispose(),Be.dispose(),Ge.dispose(),Z.dispose(),Te.dispose(),qe.dispose(),re.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",si),Me.removeEventListener("sessionend",rf),pr.stop()};function Se(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Ie(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const F=xe.autoReset,Y=Ne.enabled,ee=Ne.autoUpdate,ie=Ne.needsUpdate,J=Ne.type;j(),xe.autoReset=F,Ne.enabled=Y,Ne.autoUpdate=ee,Ne.needsUpdate=ie,Ne.type=J}function _e(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function he(F){const Y=F.target;Y.removeEventListener("dispose",he),Fe(Y)}function Fe(F){Ye(F),de.remove(F)}function Ye(F){const Y=de.get(F).programs;Y!==void 0&&(Y.forEach(function(ee){re.releaseProgram(ee)}),F.isShaderMaterial&&re.releaseShaderCache(F))}this.renderBufferDirect=function(F,Y,ee,ie,J,ve){Y===null&&(Y=fe);const we=J.isMesh&&J.matrixWorld.determinant()<0,Ue=fm(F,Y,ee,ie,J);se.setMaterial(ie,we);let Re=ee.index,We=1;if(ie.wireframe===!0){if(Re=N.getWireframeAttribute(ee),Re===void 0)return;We=2}const $e=ee.drawRange,Ve=ee.attributes.position;let tt=$e.start*We,lt=($e.start+$e.count)*We;ve!==null&&(tt=Math.max(tt,ve.start*We),lt=Math.min(lt,(ve.start+ve.count)*We)),Re!==null?(tt=Math.max(tt,0),lt=Math.min(lt,Re.count)):Ve!=null&&(tt=Math.max(tt,0),lt=Math.min(lt,Ve.count));const St=lt-tt;if(St<0||St===1/0)return;Te.setup(J,ie,Ue,ee,Re);let dt,ft=Ce;if(Re!==null&&(dt=B.get(Re),ft=Xe,ft.setIndex(dt)),J.isMesh)ie.wireframe===!0?(se.setLineWidth(ie.wireframeLinewidth*le()),ft.setMode(z.LINES)):ft.setMode(z.TRIANGLES);else if(J.isLine){let He=ie.linewidth;He===void 0&&(He=1),se.setLineWidth(He*le()),J.isLineSegments?ft.setMode(z.LINES):J.isLineLoop?ft.setMode(z.LINE_LOOP):ft.setMode(z.LINE_STRIP)}else J.isPoints?ft.setMode(z.POINTS):J.isSprite&&ft.setMode(z.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)Bo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ft.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))ft.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const He=J._multiDrawStarts,yt=J._multiDrawCounts,nt=J._multiDrawCount,pn=Re?B.get(Re).bytesPerElement:1,Zr=de.get(ie).currentProgram.getUniforms();for(let mn=0;mn<nt;mn++)Zr.setValue(z,"_gl_DrawID",mn),ft.render(He[mn]/pn,yt[mn])}else if(J.isInstancedMesh)ft.renderInstances(tt,St,J.count);else if(ee.isInstancedBufferGeometry){const He=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,yt=Math.min(ee.instanceCount,He);ft.renderInstances(tt,St,yt)}else ft.render(tt,St)};function ht(F,Y,ee){F.transparent===!0&&F.side===hn&&F.forceSinglePass===!1?(F.side=nn,F.needsUpdate=!0,aa(F,Y,ee),F.side=cr,F.needsUpdate=!0,aa(F,Y,ee),F.side=hn):aa(F,Y,ee)}this.compile=function(F,Y,ee=null){ee===null&&(ee=F),p=Oe.get(ee),p.init(Y),b.push(p),ee.traverseVisible(function(J){J.isLight&&J.layers.test(Y.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),F!==ee&&F.traverseVisible(function(J){J.isLight&&J.layers.test(Y.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),p.setupLights();const ie=new Set;return F.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const ve=J.material;if(ve)if(Array.isArray(ve))for(let we=0;we<ve.length;we++){const Ue=ve[we];ht(Ue,ee,J),ie.add(Ue)}else ht(ve,ee,J),ie.add(ve)}),p=b.pop(),ie},this.compileAsync=function(F,Y,ee=null){const ie=this.compile(F,Y,ee);return new Promise(J=>{function ve(){if(ie.forEach(function(we){de.get(we).currentProgram.isReady()&&ie.delete(we)}),ie.size===0){J(F);return}setTimeout(ve,10)}ce.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let at=null;function Mi(F){at&&at(F)}function si(){pr.stop()}function rf(){pr.start()}const pr=new Fd;pr.setAnimationLoop(Mi),typeof self<"u"&&pr.setContext(self),this.setAnimationLoop=function(F){at=F,Me.setAnimationLoop(F),F===null?pr.stop():pr.start()},Me.addEventListener("sessionstart",si),Me.addEventListener("sessionend",rf),this.render=function(F,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(Y),Y=Me.getCamera()),F.isScene===!0&&F.onBeforeRender(S,F,Y,U),p=Oe.get(F,b.length),p.init(Y),b.push(p),q.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),ue.setFromProjectionMatrix(q,_i,Y.reversedDepth),G=this.localClippingEnabled,$=be.init(this.clippingPlanes,G),_=oe.get(F,T.length),_.init(),T.push(_),Me.enabled===!0&&Me.isPresenting===!0){const ve=S.xr.getDepthSensingMesh();ve!==null&&Hc(ve,Y,-1/0,S.sortObjects)}Hc(F,Y,0,S.sortObjects),_.finish(),S.sortObjects===!0&&_.sort(k,O),Pe=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,Pe&&ke.addToRenderList(_,F),this.info.render.frame++,$===!0&&be.beginShadows();const ee=p.state.shadowsArray;Ne.render(ee,F,Y),$===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset();const ie=_.opaque,J=_.transmissive;if(p.setupLights(),Y.isArrayCamera){const ve=Y.cameras;if(J.length>0)for(let we=0,Ue=ve.length;we<Ue;we++){const Re=ve[we];of(ie,J,F,Re)}Pe&&ke.render(F);for(let we=0,Ue=ve.length;we<Ue;we++){const Re=ve[we];sf(_,F,Re,Re.viewport)}}else J.length>0&&of(ie,J,F,Y),Pe&&ke.render(F),sf(_,F,Y);U!==null&&L===0&&(ye.updateMultisampleRenderTarget(U),ye.updateRenderTargetMipmap(U)),F.isScene===!0&&F.onAfterRender(S,F,Y),Te.resetDefaultState(),A=-1,P=null,b.pop(),b.length>0?(p=b[b.length-1],$===!0&&be.setGlobalState(S.clippingPlanes,p.state.camera)):p=null,T.pop(),T.length>0?_=T[T.length-1]:_=null};function Hc(F,Y,ee,ie){if(F.visible===!1)return;if(F.layers.test(Y.layers)){if(F.isGroup)ee=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(Y);else if(F.isLight)p.pushLight(F),F.castShadow&&p.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||ue.intersectsSprite(F)){ie&&ae.setFromMatrixPosition(F.matrixWorld).applyMatrix4(q);const we=Z.update(F),Ue=F.material;Ue.visible&&_.push(F,we,Ue,ee,ae.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||ue.intersectsObject(F))){const we=Z.update(F),Ue=F.material;if(ie&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),ae.copy(F.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),ae.copy(we.boundingSphere.center)),ae.applyMatrix4(F.matrixWorld).applyMatrix4(q)),Array.isArray(Ue)){const Re=we.groups;for(let We=0,$e=Re.length;We<$e;We++){const Ve=Re[We],tt=Ue[Ve.materialIndex];tt&&tt.visible&&_.push(F,we,tt,ee,ae.z,Ve)}}else Ue.visible&&_.push(F,we,Ue,ee,ae.z,null)}}const ve=F.children;for(let we=0,Ue=ve.length;we<Ue;we++)Hc(ve[we],Y,ee,ie)}function sf(F,Y,ee,ie){const J=F.opaque,ve=F.transmissive,we=F.transparent;p.setupLightsView(ee),$===!0&&be.setGlobalState(S.clippingPlanes,ee),ie&&se.viewport(g.copy(ie)),J.length>0&&oa(J,Y,ee),ve.length>0&&oa(ve,Y,ee),we.length>0&&oa(we,Y,ee),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function of(F,Y,ee,ie){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ie.id]===void 0&&(p.state.transmissionRenderTarget[ie.id]=new zr(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?Qo:xi,minFilter:Dr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));const ve=p.state.transmissionRenderTarget[ie.id],we=ie.viewport||g;ve.setSize(we.z*S.transmissionResolutionScale,we.w*S.transmissionResolutionScale);const Ue=S.getRenderTarget(),Re=S.getActiveCubeFace(),We=S.getActiveMipmapLevel();S.setRenderTarget(ve),S.getClearColor(w),I=S.getClearAlpha(),I<1&&S.setClearColor(16777215,.5),S.clear(),Pe&&ke.render(ee);const $e=S.toneMapping;S.toneMapping=ir;const Ve=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),p.setupLightsView(ie),$===!0&&be.setGlobalState(S.clippingPlanes,ie),oa(F,ee,ie),ye.updateMultisampleRenderTarget(ve),ye.updateRenderTargetMipmap(ve),ce.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let lt=0,St=Y.length;lt<St;lt++){const dt=Y[lt],ft=dt.object,He=dt.geometry,yt=dt.material,nt=dt.group;if(yt.side===hn&&ft.layers.test(ie.layers)){const pn=yt.side;yt.side=nn,yt.needsUpdate=!0,af(ft,ee,ie,He,yt,nt),yt.side=pn,yt.needsUpdate=!0,tt=!0}}tt===!0&&(ye.updateMultisampleRenderTarget(ve),ye.updateRenderTargetMipmap(ve))}S.setRenderTarget(Ue,Re,We),S.setClearColor(w,I),Ve!==void 0&&(ie.viewport=Ve),S.toneMapping=$e}function oa(F,Y,ee){const ie=Y.isScene===!0?Y.overrideMaterial:null;for(let J=0,ve=F.length;J<ve;J++){const we=F[J],Ue=we.object,Re=we.geometry,We=we.group;let $e=we.material;$e.allowOverride===!0&&ie!==null&&($e=ie),Ue.layers.test(ee.layers)&&af(Ue,Y,ee,Re,$e,We)}}function af(F,Y,ee,ie,J,ve){F.onBeforeRender(S,Y,ee,ie,J,ve),F.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),J.onBeforeRender(S,Y,ee,ie,F,ve),J.transparent===!0&&J.side===hn&&J.forceSinglePass===!1?(J.side=nn,J.needsUpdate=!0,S.renderBufferDirect(ee,Y,ie,J,F,ve),J.side=cr,J.needsUpdate=!0,S.renderBufferDirect(ee,Y,ie,J,F,ve),J.side=hn):S.renderBufferDirect(ee,Y,ie,J,F,ve),F.onAfterRender(S,Y,ee,ie,J,ve)}function aa(F,Y,ee){Y.isScene!==!0&&(Y=fe);const ie=de.get(F),J=p.state.lights,ve=p.state.shadowsArray,we=J.state.version,Ue=re.getParameters(F,J.state,ve,Y,ee),Re=re.getProgramCacheKey(Ue);let We=ie.programs;ie.environment=F.isMeshStandardMaterial?Y.environment:null,ie.fog=Y.fog,ie.envMap=(F.isMeshStandardMaterial?Ge:Be).get(F.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&F.envMap===null?Y.environmentRotation:F.envMapRotation,We===void 0&&(F.addEventListener("dispose",he),We=new Map,ie.programs=We);let $e=We.get(Re);if($e!==void 0){if(ie.currentProgram===$e&&ie.lightsStateVersion===we)return lf(F,Ue),$e}else Ue.uniforms=re.getUniforms(F),F.onBeforeCompile(Ue,S),$e=re.acquireProgram(Ue,Re),We.set(Re,$e),ie.uniforms=Ue.uniforms;const Ve=ie.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(Ve.clippingPlanes=be.uniform),lf(F,Ue),ie.needsLights=dm(F),ie.lightsStateVersion=we,ie.needsLights&&(Ve.ambientLightColor.value=J.state.ambient,Ve.lightProbe.value=J.state.probe,Ve.directionalLights.value=J.state.directional,Ve.directionalLightShadows.value=J.state.directionalShadow,Ve.spotLights.value=J.state.spot,Ve.spotLightShadows.value=J.state.spotShadow,Ve.rectAreaLights.value=J.state.rectArea,Ve.ltc_1.value=J.state.rectAreaLTC1,Ve.ltc_2.value=J.state.rectAreaLTC2,Ve.pointLights.value=J.state.point,Ve.pointLightShadows.value=J.state.pointShadow,Ve.hemisphereLights.value=J.state.hemi,Ve.directionalShadowMap.value=J.state.directionalShadowMap,Ve.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ve.spotShadowMap.value=J.state.spotShadowMap,Ve.spotLightMatrix.value=J.state.spotLightMatrix,Ve.spotLightMap.value=J.state.spotLightMap,Ve.pointShadowMap.value=J.state.pointShadowMap,Ve.pointShadowMatrix.value=J.state.pointShadowMatrix),ie.currentProgram=$e,ie.uniformsList=null,$e}function cf(F){if(F.uniformsList===null){const Y=F.currentProgram.getUniforms();F.uniformsList=Qa.seqWithValue(Y.seq,F.uniforms)}return F.uniformsList}function lf(F,Y){const ee=de.get(F);ee.outputColorSpace=Y.outputColorSpace,ee.batching=Y.batching,ee.batchingColor=Y.batchingColor,ee.instancing=Y.instancing,ee.instancingColor=Y.instancingColor,ee.instancingMorph=Y.instancingMorph,ee.skinning=Y.skinning,ee.morphTargets=Y.morphTargets,ee.morphNormals=Y.morphNormals,ee.morphColors=Y.morphColors,ee.morphTargetsCount=Y.morphTargetsCount,ee.numClippingPlanes=Y.numClippingPlanes,ee.numIntersection=Y.numClipIntersection,ee.vertexAlphas=Y.vertexAlphas,ee.vertexTangents=Y.vertexTangents,ee.toneMapping=Y.toneMapping}function fm(F,Y,ee,ie,J){Y.isScene!==!0&&(Y=fe),ye.resetTextureUnits();const ve=Y.fog,we=ie.isMeshStandardMaterial?Y.environment:null,Ue=U===null?S.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Gs,Re=(ie.isMeshStandardMaterial?Ge:Be).get(ie.envMap||we),We=ie.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,$e=!!ee.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),Ve=!!ee.morphAttributes.position,tt=!!ee.morphAttributes.normal,lt=!!ee.morphAttributes.color;let St=ir;ie.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(St=S.toneMapping);const dt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,ft=dt!==void 0?dt.length:0,He=de.get(ie),yt=p.state.lights;if($===!0&&(G===!0||F!==P)){const Kt=F===P&&ie.id===A;be.setState(ie,F,Kt)}let nt=!1;ie.version===He.__version?(He.needsLights&&He.lightsStateVersion!==yt.state.version||He.outputColorSpace!==Ue||J.isBatchedMesh&&He.batching===!1||!J.isBatchedMesh&&He.batching===!0||J.isBatchedMesh&&He.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&He.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&He.instancing===!1||!J.isInstancedMesh&&He.instancing===!0||J.isSkinnedMesh&&He.skinning===!1||!J.isSkinnedMesh&&He.skinning===!0||J.isInstancedMesh&&He.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&He.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&He.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&He.instancingMorph===!1&&J.morphTexture!==null||He.envMap!==Re||ie.fog===!0&&He.fog!==ve||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==be.numPlanes||He.numIntersection!==be.numIntersection)||He.vertexAlphas!==We||He.vertexTangents!==$e||He.morphTargets!==Ve||He.morphNormals!==tt||He.morphColors!==lt||He.toneMapping!==St||He.morphTargetsCount!==ft)&&(nt=!0):(nt=!0,He.__version=ie.version);let pn=He.currentProgram;nt===!0&&(pn=aa(ie,Y,J));let Zr=!1,mn=!1,Qs=!1;const Mt=pn.getUniforms(),Cn=He.uniforms;if(se.useProgram(pn.program)&&(Zr=!0,mn=!0,Qs=!0),ie.id!==A&&(A=ie.id,mn=!0),Zr||P!==F){se.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),Mt.setValue(z,"projectionMatrix",F.projectionMatrix),Mt.setValue(z,"viewMatrix",F.matrixWorldInverse);const sn=Mt.map.cameraPosition;sn!==void 0&&sn.setValue(z,X.setFromMatrixPosition(F.matrixWorld)),Q.logarithmicDepthBuffer&&Mt.setValue(z,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&Mt.setValue(z,"isOrthographic",F.isOrthographicCamera===!0),P!==F&&(P=F,mn=!0,Qs=!0)}if(J.isSkinnedMesh){Mt.setOptional(z,J,"bindMatrix"),Mt.setOptional(z,J,"bindMatrixInverse");const Kt=J.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),Mt.setValue(z,"boneTexture",Kt.boneTexture,ye))}J.isBatchedMesh&&(Mt.setOptional(z,J,"batchingTexture"),Mt.setValue(z,"batchingTexture",J._matricesTexture,ye),Mt.setOptional(z,J,"batchingIdTexture"),Mt.setValue(z,"batchingIdTexture",J._indirectTexture,ye),Mt.setOptional(z,J,"batchingColorTexture"),J._colorsTexture!==null&&Mt.setValue(z,"batchingColorTexture",J._colorsTexture,ye));const An=ee.morphAttributes;if((An.position!==void 0||An.normal!==void 0||An.color!==void 0)&&ge.update(J,ee,pn),(mn||He.receiveShadow!==J.receiveShadow)&&(He.receiveShadow=J.receiveShadow,Mt.setValue(z,"receiveShadow",J.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(Cn.envMap.value=Re,Cn.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),ie.isMeshStandardMaterial&&ie.envMap===null&&Y.environment!==null&&(Cn.envMapIntensity.value=Y.environmentIntensity),mn&&(Mt.setValue(z,"toneMappingExposure",S.toneMappingExposure),He.needsLights&&hm(Cn,Qs),ve&&ie.fog===!0&&pe.refreshFogUniforms(Cn,ve),pe.refreshMaterialUniforms(Cn,ie,D,R,p.state.transmissionRenderTarget[F.id]),Qa.upload(z,cf(He),Cn,ye)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(Qa.upload(z,cf(He),Cn,ye),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&Mt.setValue(z,"center",J.center),Mt.setValue(z,"modelViewMatrix",J.modelViewMatrix),Mt.setValue(z,"normalMatrix",J.normalMatrix),Mt.setValue(z,"modelMatrix",J.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){const Kt=ie.uniformsGroups;for(let sn=0,Gc=Kt.length;sn<Gc;sn++){const mr=Kt[sn];qe.update(mr,pn),qe.bind(mr,pn)}}return pn}function hm(F,Y){F.ambientLightColor.needsUpdate=Y,F.lightProbe.needsUpdate=Y,F.directionalLights.needsUpdate=Y,F.directionalLightShadows.needsUpdate=Y,F.pointLights.needsUpdate=Y,F.pointLightShadows.needsUpdate=Y,F.spotLights.needsUpdate=Y,F.spotLightShadows.needsUpdate=Y,F.rectAreaLights.needsUpdate=Y,F.hemisphereLights.needsUpdate=Y}function dm(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(F,Y,ee){const ie=de.get(F);ie.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),de.get(F.texture).__webglTexture=Y,de.get(F.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:ee,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,Y){const ee=de.get(F);ee.__webglFramebuffer=Y,ee.__useDefaultFramebuffer=Y===void 0};const pm=z.createFramebuffer();this.setRenderTarget=function(F,Y=0,ee=0){U=F,C=Y,L=ee;let ie=!0,J=null,ve=!1,we=!1;if(F){const Re=de.get(F);if(Re.__useDefaultFramebuffer!==void 0)se.bindFramebuffer(z.FRAMEBUFFER,null),ie=!1;else if(Re.__webglFramebuffer===void 0)ye.setupRenderTarget(F);else if(Re.__hasExternalTextures)ye.rebindTextures(F,de.get(F.texture).__webglTexture,de.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){const Ve=F.depthTexture;if(Re.__boundDepthTexture!==Ve){if(Ve!==null&&de.has(Ve)&&(F.width!==Ve.image.width||F.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ye.setupDepthRenderbuffer(F)}}const We=F.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(we=!0);const $e=de.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray($e[Y])?J=$e[Y][ee]:J=$e[Y],ve=!0):F.samples>0&&ye.useMultisampledRTT(F)===!1?J=de.get(F).__webglMultisampledFramebuffer:Array.isArray($e)?J=$e[ee]:J=$e,g.copy(F.viewport),m.copy(F.scissor),M=F.scissorTest}else g.copy(V).multiplyScalar(D).floor(),m.copy(W).multiplyScalar(D).floor(),M=K;if(ee!==0&&(J=pm),se.bindFramebuffer(z.FRAMEBUFFER,J)&&ie&&se.drawBuffers(F,J),se.viewport(g),se.scissor(m),se.setScissorTest(M),ve){const Re=de.get(F.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Re.__webglTexture,ee)}else if(we){const Re=Y;for(let We=0;We<F.textures.length;We++){const $e=de.get(F.textures[We]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+We,$e.__webglTexture,ee,Re)}}else if(F!==null&&ee!==0){const Re=de.get(F.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Re.__webglTexture,ee)}A=-1},this.readRenderTargetPixels=function(F,Y,ee,ie,J,ve,we,Ue=0){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=de.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&we!==void 0&&(Re=Re[we]),Re){se.bindFramebuffer(z.FRAMEBUFFER,Re);try{const We=F.textures[Ue],$e=We.format,Ve=We.type;if(!Q.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=F.width-ie&&ee>=0&&ee<=F.height-J&&(F.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ue),z.readPixels(Y,ee,ie,J,ze.convert($e),ze.convert(Ve),ve))}finally{const We=U!==null?de.get(U).__webglFramebuffer:null;se.bindFramebuffer(z.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(F,Y,ee,ie,J,ve,we,Ue=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=de.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&we!==void 0&&(Re=Re[we]),Re)if(Y>=0&&Y<=F.width-ie&&ee>=0&&ee<=F.height-J){se.bindFramebuffer(z.FRAMEBUFFER,Re);const We=F.textures[Ue],$e=We.format,Ve=We.type;if(!Q.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const tt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,tt),z.bufferData(z.PIXEL_PACK_BUFFER,ve.byteLength,z.STREAM_READ),F.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ue),z.readPixels(Y,ee,ie,J,ze.convert($e),ze.convert(Ve),0);const lt=U!==null?de.get(U).__webglFramebuffer:null;se.bindFramebuffer(z.FRAMEBUFFER,lt);const St=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await R1(z,St,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,tt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ve),z.deleteBuffer(tt),z.deleteSync(St),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,Y=null,ee=0){const ie=Math.pow(2,-ee),J=Math.floor(F.image.width*ie),ve=Math.floor(F.image.height*ie),we=Y!==null?Y.x:0,Ue=Y!==null?Y.y:0;ye.setTexture2D(F,0),z.copyTexSubImage2D(z.TEXTURE_2D,ee,0,0,we,Ue,J,ve),se.unbindTexture()};const mm=z.createFramebuffer(),gm=z.createFramebuffer();this.copyTextureToTexture=function(F,Y,ee=null,ie=null,J=0,ve=null){ve===null&&(J!==0?(Bo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ve=J,J=0):ve=0);let we,Ue,Re,We,$e,Ve,tt,lt,St;const dt=F.isCompressedTexture?F.mipmaps[ve]:F.image;if(ee!==null)we=ee.max.x-ee.min.x,Ue=ee.max.y-ee.min.y,Re=ee.isBox3?ee.max.z-ee.min.z:1,We=ee.min.x,$e=ee.min.y,Ve=ee.isBox3?ee.min.z:0;else{const An=Math.pow(2,-J);we=Math.floor(dt.width*An),Ue=Math.floor(dt.height*An),F.isDataArrayTexture?Re=dt.depth:F.isData3DTexture?Re=Math.floor(dt.depth*An):Re=1,We=0,$e=0,Ve=0}ie!==null?(tt=ie.x,lt=ie.y,St=ie.z):(tt=0,lt=0,St=0);const ft=ze.convert(Y.format),He=ze.convert(Y.type);let yt;Y.isData3DTexture?(ye.setTexture3D(Y,0),yt=z.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(ye.setTexture2DArray(Y,0),yt=z.TEXTURE_2D_ARRAY):(ye.setTexture2D(Y,0),yt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,Y.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,Y.unpackAlignment);const nt=z.getParameter(z.UNPACK_ROW_LENGTH),pn=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Zr=z.getParameter(z.UNPACK_SKIP_PIXELS),mn=z.getParameter(z.UNPACK_SKIP_ROWS),Qs=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,dt.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,dt.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,We),z.pixelStorei(z.UNPACK_SKIP_ROWS,$e),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ve);const Mt=F.isDataArrayTexture||F.isData3DTexture,Cn=Y.isDataArrayTexture||Y.isData3DTexture;if(F.isDepthTexture){const An=de.get(F),Kt=de.get(Y),sn=de.get(An.__renderTarget),Gc=de.get(Kt.__renderTarget);se.bindFramebuffer(z.READ_FRAMEBUFFER,sn.__webglFramebuffer),se.bindFramebuffer(z.DRAW_FRAMEBUFFER,Gc.__webglFramebuffer);for(let mr=0;mr<Re;mr++)Mt&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,de.get(F).__webglTexture,J,Ve+mr),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,de.get(Y).__webglTexture,ve,St+mr)),z.blitFramebuffer(We,$e,we,Ue,tt,lt,we,Ue,z.DEPTH_BUFFER_BIT,z.NEAREST);se.bindFramebuffer(z.READ_FRAMEBUFFER,null),se.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(J!==0||F.isRenderTargetTexture||de.has(F)){const An=de.get(F),Kt=de.get(Y);se.bindFramebuffer(z.READ_FRAMEBUFFER,mm),se.bindFramebuffer(z.DRAW_FRAMEBUFFER,gm);for(let sn=0;sn<Re;sn++)Mt?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,An.__webglTexture,J,Ve+sn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,An.__webglTexture,J),Cn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Kt.__webglTexture,ve,St+sn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Kt.__webglTexture,ve),J!==0?z.blitFramebuffer(We,$e,we,Ue,tt,lt,we,Ue,z.COLOR_BUFFER_BIT,z.NEAREST):Cn?z.copyTexSubImage3D(yt,ve,tt,lt,St+sn,We,$e,we,Ue):z.copyTexSubImage2D(yt,ve,tt,lt,We,$e,we,Ue);se.bindFramebuffer(z.READ_FRAMEBUFFER,null),se.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Cn?F.isDataTexture||F.isData3DTexture?z.texSubImage3D(yt,ve,tt,lt,St,we,Ue,Re,ft,He,dt.data):Y.isCompressedArrayTexture?z.compressedTexSubImage3D(yt,ve,tt,lt,St,we,Ue,Re,ft,dt.data):z.texSubImage3D(yt,ve,tt,lt,St,we,Ue,Re,ft,He,dt):F.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ve,tt,lt,we,Ue,ft,He,dt.data):F.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ve,tt,lt,dt.width,dt.height,ft,dt.data):z.texSubImage2D(z.TEXTURE_2D,ve,tt,lt,we,Ue,ft,He,dt);z.pixelStorei(z.UNPACK_ROW_LENGTH,nt),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,pn),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Zr),z.pixelStorei(z.UNPACK_SKIP_ROWS,mn),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Qs),ve===0&&Y.generateMipmaps&&z.generateMipmap(yt),se.unbindTexture()},this.initRenderTarget=function(F){de.get(F).__webglFramebuffer===void 0&&ye.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?ye.setTextureCube(F,0):F.isData3DTexture?ye.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?ye.setTexture2DArray(F,0):ye.setTexture2D(F,0),se.unbindTexture()},this.resetState=function(){C=0,L=0,U=null,se.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}const It=(n=0,e=0,t=0)=>new H(n,e,t),Yi=(n,e,t)=>It(Math.sin(n)*e,t,Math.cos(n)*e),$s=Math.PI*2;function V0(n){return()=>((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296}function C2(){const n=[],e=[],t=[];function i(o,a,l,c,u=null){const f=a.clone().sub(o).cross(l.clone().sub(o)).normalize();u&&f.dot(o.clone().sub(u))<0&&([a,l]=[l,a],f.negate());for(const h of[o,a,l])n.push(h.x,h.y,h.z),e.push(c.r,c.g,c.b),t.push(f.x,f.y,f.z)}function r(o,a,l,c){let u;const f=o.at(-1).clone().sub(o[0]).normalize(),h=f.clone().cross(Math.abs(f.x)<.9?It(1,0,0):It(0,0,1)).normalize(),d=f.clone().cross(h),v=Array.from({length:l},(y,_)=>h.clone().multiplyScalar(Math.cos($s*_/l)).addScaledVector(d,Math.sin($s*_/l)));for(let y=0;y<o.length;y++){const _=v.map(p=>o[y].clone().addScaledVector(p,a[y]));if(y)for(let p=0;p<l;p++){const T=(p+1)%l,b=c.clone().multiplyScalar((p%3===1?.82:1)*(y===1?.76:1));i(u[p],u[T],_[p],b),i(_[p],u[T],_[T],b)}u=_}}function s(){const o=new Qe;return o.setAttribute("position",new Ae(n,3)),o.setAttribute("normal",new Ae(t,3)),o.setAttribute("color",new Ae(e,3)),o.computeBoundingSphere(),o}return{face:i,stem:r,geometry:s}}const Gd=[[5469765,9612628],[4679494,8624209],[5732684,10727264],[7241546,11713385],[4612169,9217635],[5533242,9940293],[2637622,5731145],[3493441,7571544],[4546616,9611850],[4544049,8229702]],H0=new na(1,0),A2=Array.from({length:H0.attributes.position.count},(n,e)=>It().fromBufferAttribute(H0.attributes.position,e));H0.dispose();function R2(n,e){const{face:t,stem:i,geometry:r}=C2(),s=V0(n*2481+124),o=V0(n*373+14916),[a,l]=Gd[n].map(h=>new Le(h)),c=new Le(n>=8?9794387:6771006),u=n>=6&&n<8;function f(h,d,v,y,_){const p=a.clone().lerp(l,_),T=s()*$s,b=A2.map(S=>S.clone().applyAxisAngle(It(0,1,0),T).multiply(It(d,v,y)).multiplyScalar(1+.12*Math.sin(23*S.x+39*S.y+5*S.z+T)).add(h));for(let S=0;S<b.length;S+=3){const E=b[S],C=b[S+1],L=b[S+2],U=((E.y+C.y+L.y)/3-h.y)/v,A=p.clone().lerp(l,Math.max(U,0)*.45).multiplyScalar((.88+s()*.16)*(.98+U*.28));if(t(E,C,L,A,h),e&&o()<.47&&U>-.55){const P=E.clone().lerp(C,.5).lerp(L,.23),g=P.clone().sub(h).multiplyScalar(.37),m=P.clone().add(g),M=It(d*(o()-.5),v*.29,y*(o()-.5)),w=P.clone().sub(M),I=P.clone().add(M),x=A.clone().lerp(l,.27);t(w,I,m,x,h)}}}if(n>=8){const h=n===8?.26:-.14,d=p=>It(h*p*p,p,.06*Math.sin(p*4)),v=e?14:3,y=Array.from({length:v+1},(p,T)=>d(.92*T/v-.014));i(y,y.map((p,T)=>T===0?.112:.074-.027*T/v+T%2*.007),e?7:4,c);const _=d(.898);for(let p=0;p<15;p++){const T=p*2.4,b=(1-.46*p/15)*(.92+s()*.21),S=.13+p/15*.09,E=.32-.24*p/15,C=a.clone().lerp(l,(p+s())/16);let L=_,U=_,A=_;const P=e?7:3;for(let g=1;g<=P;g++){const m=g/P,M=_.clone().add(Yi(T,b*m,S*m-E*m*m)),w=.185*Math.sin(m*Math.PI)**.72,I=Yi(T+Math.PI/2,w,0),x=M.clone().sub(I),R=M.clone().add(I);x.y-=w*.15,R.y-=w*.19;const D=C.clone().multiplyScalar(.64+.54*m);e?(g>1&&(t(L,A,x,D,_),t(A,U,R,D,_)),g<P&&(t(A,M,x,D,_),t(A,R,M,D,_))):(g>1&&t(L,U,x,D,_),g<P&&t(U,R,x,D,_)),L=x,U=R,A=M}}}else if(u){const h=n===6?.36:.48,d=It(.032,.79,-.02);i([It(0,-.035),d],[.073,.024],5,c);for(let v=0;v<6;v++){const y=h*[.82,1,.95,.85,.66,.38][v];f(Yi(v*1.4,.04,.308+v*.108),y,v===5?.166:.19,y*.93,.1+.087*v)}if(e)for(let v=0;v<14;v++){const y=v/14;f(Yi(v*2.4,h*.73*(1-.48*y),.26+.57*y),h*.49,.116,h*.44,.15+.44*y)}}else{const h=Yi(s()*$s,.105,.365);e?i([It(0,-.04),It(0,.045),h.clone().multiplyScalar(.53),h,It(.01,.69,0)],[.166,.107,.082,.078,.03],7,c):i([It(0,-.035),It(.02,.65,0)],[.108,.046],5,c);const d=[],v=[1,.93,.95,1.05,.82,1.07][n];for(let y=0;y<6;y++){const _=y*2.4+.18*s(),p=Yi(_,(.39+s()*.25)*v,.52+.16*s());if(e){const T=h.clone().lerp(p,.52);T.y-=.012+.08*s(),i([h,T,p],[.052,.036,.018],4,c)}else s();d.push([p,(.43+s()*.16)*v,.154+s()*.066,(.4+s()*.13)*v,.1+s()*.34])}d.push([It(0,.72,0),.64*v,.261,.68*v,.58]);for(const y of d)f(...y);if(e)for(let y=0;y<16;y++){const _=y*2.4,p=v*(.45+s()*.38),T=.52+s()*.33;f(Yi(_,p*(T>.753?.7:1),T),.19+s()*.16,.075+s()*.08,.25+s()*.09,.15+(T-.51)*1.9)}}return r()}function P2(){const n=[0,0,0],e=[1,1,1,.59],t=[];for(let r=0;r<2;r++)for(let s=0;s<10;s++){const o=Yi(s*$s/10,r?1:.24,0);n.push(o.x,0,o.z),e.push(1,1,1,r?0:.25);const a=1+s,l=1+(s+1)%10;r?t.push(a,a+10,l,l,a+10,l+10):t.push(0,a,l)}const i=new Qe;return i.setAttribute("position",new Ae(n,3)),i.setAttribute("color",new Ae(e,4)),i.setIndex(t),i}function I2(n,e,t){const i=new ia({vertexColors:!0,side:hn});i.onBeforeCompile=c=>{c.vertexShader=`varying vec3 branchWS;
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
    `)};const r=Gd.map(()=>[]),s=It(0,1,0),o=new Go(P2(),new Oi({color:1516825,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexColors:!0}),Math.max(1,e.length));o.frustumCulled=!1,o.name="Tree contact shade";for(const[c,u,f,h,d]of e){if(![c,u,f,h,d].every(Number.isFinite)||d<=0||h<=0)continue;const v=-u;if(Math.hypot(c-44.95,v-202.13)<.4||Math.hypot(c-37.45,v-236.63)<.4)continue;const y=V0(Math.imul(Math.round(c*100),83492791)^Math.imul(Math.round(v*100),19349663)),_=y(),p=c>16&&c<184&&(v>180&&v<210||v>268&&v<294)?Math.floor(y()*6):h>8&&_<.068?8+(y()>.5?1:0):h>5&&_<.264?6+(y()>.5?1:0):Math.floor(y()*6),T=new At().setFromAxisAngle(s,y()*$s),b=p<6&&h>7.5?d*1.12:d,S=new je().compose(It(c,f,v),T,It(b,h,b*(.89+y()*.18))),E=Math.min(d*.53,1.3),C=new je().makeScale(E,1,E);if(t){const U=(A,P)=>Qn.clamp((t(c+A,v+P)-t(c-A,v-P))*.5||0,-.2,.2);C.elements[1]=U(E,0),C.elements[9]=U(0,E)}C.setPosition(c,f+.052,v);const L=new Le().setRGB(.86+y()*.29,.87+y()*.26,.77+y()*.34);r[p].push({x:c,z:v,matrix:S,shadow:C,tint:L,near:!1})}const a=[];for(const[c,u]of r.entries()){if(!u.length)continue;const f=[!1,!0].map(h=>{const d=new Go(R2(c,h),i,u.length);return d.name="Danville grove "+c+(h?" near":" far"),d.castShadow=d.receiveShadow=!0,d.instanceMatrix.setUsage(As),d.frustumCulled=!1,n.add(d),d});a.push({rows:u,meshes:f})}n.add(o);function l(c,u){o.count=0;for(const{rows:f,meshes:h}of a){for(const d of h)d.count=0;for(const d of f){const v=(d.x-c)**2+(d.z-u)**2;if(v>262**2)continue;d.near=v<(d.near?66:59)**2;const y=h[d.near?1:0];y.setMatrixAt(y.count,d.matrix),y.setColorAt(y.count++,d.tint),v<95**2&&o.setMatrixAt(o.count++,d.shadow)}for(const d of h)d.visible=d.count>0,d.visible&&(d.instanceMatrix.needsUpdate=!0,d.instanceColor.needsUpdate=!0)}o.instanceMatrix.needsUpdate=!0}return l(0,0),l}function D2(n,e){const t=new jr({color:2769721,metalness:.28,roughness:.58}),i=new Map,r=new Map;function s(l,c,u,f,h,d=t){const v=f+":"+h;i.has(v)||i.set(v,new ii(f*.88,f,h,10));const y=new vt(i.get(v),d);y.position.set(l,c+h/2,u),y.castShadow=!0,n.add(y)}function o(l,c,u,f,h){if(!r.has(h)){const v=document.createElement("canvas");v.width=512,v.height=96;const y=v.getContext("2d");y.fillStyle="#195642",y.fillRect(0,0,512,96),y.lineWidth=5,y.strokeStyle="#ede9d9",y.strokeRect(5,5,502,86),y.fillStyle="#fffdf0",y.textAlign="center",y.font="bold 65px Arial",y.fillText(h,256,71,471);const _=new Nc(v);_.colorSpace=Yt,_.anisotropy=4,r.set(h,new Oi({map:_}))}const d=new vt(a,r.get(h));d.rotation.y=f,d.position.set(l+.053*Math.sin(f),c,u+.053*Math.cos(f)),n.add(d)}const a=new ri(1.47,.276);for(const[l,c,u,f]of[[30.3,188.25,"Provence Rd","Café Ct"],[121.85,184.9,"Provence Rd","Lyon Ct"],[193.3,185.5,"Provence Rd","Shelterwood Ct"],[22.4,288.8,"Shelterwood Ln","Shelterwood Pl"],[101,287.7,"Shelterwood Ln","Ogawa Ct"],[192.7,286.2,"Shelterwood Ln","Shelterwood Dr"]]){const h=e(l,c);s(l,h-.24,c,.053,3.37),s(l,h-.18,c,.13,.43),s(l,h+3.1,c,.082,.074);for(const d of[0,Math.PI])o(l,h+2.965,c,d,u),o(l,h+2.67,c,d+Math.PI/2,f)}}function L2(n,e){const t=[],i=[];let r=491573;function s(){return r=Math.imul(r,1664525)+1013904223>>>0,r/4294967296}const o=(y,_,p)=>new H(y,_,p);function a(y,_,p,T){for(const b of[y,_,p])t.push(b.x,b.y,b.z),i.push(T.r,T.g,T.b)}function l(y,_,p,T,b,S=4){const E=_.clone().sub(y).normalize(),C=E.clone().cross(Math.abs(E.x)>.9?o(0,1,0):o(1,0,0)).normalize(),L=E.clone().cross(C);function U(A){return C.clone().multiplyScalar(Math.sin(A*6.283/S)).addScaledVector(L,Math.cos(A*6.283/S))}for(let A=0;A<S;A++){const P=U(A),g=U(A+1),m=y.clone().addScaledVector(P,p),M=y.clone().addScaledVector(g,p),w=_.clone().addScaledVector(P,T),I=_.clone().addScaledVector(g,T);a(m,M,w,b),a(w,M,I,b)}}function c(y,_,p,T,b){const S=o((s()-.5)*.28,.085,(s()-.5)*.28),E=y.clone().addScaledVector(_,p);if(l(y,E,T,T*.68,new Le(b>4?7496788:5326139),b>3?6:3),b<1)return;const C=s()*Math.PI*2;for(let L=0;L<(b>3?3:2);L++){const U=C+L*2.555,A=o(Math.cos(U),.14+s()*.52,Math.sin(U)),P=_.clone().addScaledVector(A,L===0?.22:.65+s()*.53).add(S).normalize();c(E,P,p*(L===0?.84:.58+s()*.21),T*(L===0?.67:.49),b-1)}}const u=43.47,f=203.96;c(o(u,e(u,f)-.19,f),o(-.145,1,.02),2.24,.205,7),c(o(u-.318,e(u,f)+2.01,f),o(-.78,.79,.074),1.85,.107,6);const h=new na(1,0);for(const[y,_,p]of[[21.65,231,15.78],[24.3,232.8,17.61],[25.88,232.5,18.66],[33.5,234,20.84],[35.87,236.63,21.03],[38.29,234,20.35],[40.45,234,20.95],[42.96,233,18.84],[50,232,15.71]]){const T=e(y,_);l(o(y,T-.2,_),o(y,T+p,_),.27,.023,new Le(5522228),6);for(let b=0;b<132;b++){const S=b*2.39,E=(1-b/187)*1.68*(.53+.69*s()),C=Math.cos(S),L=Math.sin(S),U=o(y,T+p*(.21+.00598*b),_),A=U.clone().add(o(C*E,E*(s()-.38),L*E));l(U,A,.052,.023,new Le(4602410),3);const P=.46+s()*.67,g=Array.from({length:60},(M,w)=>new H().fromBufferAttribute(h.attributes.position,w).multiply(o(.28+E*.28,.52+s()*.29,.23+E*.23)).multiplyScalar(P).add(A)),m=new Le(1522738).lerp(new Le(5401667),.14+s()*.68);for(let M=0;M<60;M+=3)a(g[M],g[M+1],g[M+2],m.clone().multiplyScalar(.82+s()*.31))}}h.dispose();const d=new Qe;d.setAttribute("position",new Ae(t,3)),d.setAttribute("color",new Ae(i,3)),d.computeVertexNormals();const v=new vt(d,new ia({side:hn,vertexColors:!0}));v.castShadow=v.receiveShadow=!0,n.add(v)}const U2=[{name:"Casablanca Court",x:-136,z:-128,yaw:1.045},{name:"Shelterwood Lane",x:18,z:281.5,yaw:-1.58},{name:"Provence Road",x:35.55,z:193.37,yaw:3.234,pitch:.087,fov:45.5},{name:"Freesia Court",x:-189.5,z:-262,yaw:.21},{name:"Lily Court",x:-120,z:-303,yaw:-1.56},{name:"Campus plaza",x:117,z:-319,yaw:2.25,roam:!0}],Th=Qn.clamp,N2=(...n)=>new H(...n),Cl=Array.from({length:256},(n,e)=>Math.round(255*(e<11?e/255/12.92:((e/255+.055)/1.055)**2.4)));async function k2(n,e,t){const i=await fetch("./valley.dat?v=2.1");if(!i.ok)throw Error("Map unavailable");const r=new Uint8Array(await new Response(i.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),s=new DataView(r.buffer).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(r.subarray(4,4+s)));let a=4+s;function l(A){const P=r.subarray(a,a+A);return a+=A,P}const c=new Int16Array(l(505*739*2).slice().buffer),u=l(2016*2952/8).slice();function f(A,P){const g=Th(A+252,0,503.999),m=Th(369-P,0,737.999),M=g|0,w=m|0,I=g-M,x=m-w,R=M+w*505;return((c[R]*(1-I)+c[R+1]*I)*(1-x)+(c[R+505]*(1-I)+c[R+506]*I)*x)/1e3}function h(A,P){if(Math.abs(A+.0118*P)>245||Math.abs(P-.0118*A)>363)return!0;const g=Math.floor((A+252)*4)+2016*Math.floor((369-P)*4);return!!(u[g>>3]&128>>(g&7))}function d(A,P,g,m){const M=Math.hypot(g-A,m-P),w=Math.ceil(M*4);for(let I=1;I<=w;I++)if(h(A+(g-A)*I/w,P+(m-P)*I/w))return!1;return!0}const v=[],y=F2(n),_=new ia({vertexColors:!0,side:hn,flatShading:!0});_.onBeforeCompile=A=>{A.vertexShader=`varying vec3 positionWS;
`+A.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
positionWS = position;`),A.fragmentShader=`varying vec3 positionWS;
`+A.fragmentShader.replace("#include <color_fragment>",`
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
   `)};let p=0;for(const[A,P,g,m,M,w]of o.tiles){const I=l(18*M),x=new Int16Array(I.buffer,I.byteOffset%2?0:I.byteOffset,I.byteOffset%2?0:9*M),R=x.length?x:new Int16Array(I.slice().buffer),D=l(M*3),k=new Float32Array(M*9),O=new Uint8Array(M*9);let V=0,W=0,K=0;const ue=m/1e3,$=M*3;for(let X=0;X<$;X++){V=V+R[X]<<16>>16,W=W+R[$+X]<<16>>16,K=K+R[2*$+X]<<16>>16,k[3*X]=A+V*ue,k[3*X+1]=g+K*ue,k[3*X+2]=-P-W*ue;const ae=X-X%3;O[3*X]=Cl[D[ae]],O[3*X+1]=Cl[D[ae+1]],O[3*X+2]=Cl[D[ae+2]]}const G=new Qe;G.setAttribute("position",new Ht(k,3)),G.setAttribute("color",new Ht(O,3,!0)),G.computeVertexNormals(),G.computeBoundingSphere();const q=new vt(G,_);q.castShadow=!!w,q.receiveShadow=!0,v.push(q),n.add(q),++p%100===0&&t(p/o.tiles.length)}const T=I2(n,o.trees,f);D2(n,f),L2(n,f);const b=new jo(16772306,2.25),S=new Fu(16775665,11846366,1.63);n.add(S,b,b.target),e.shadowMap.enabled=!0,e.shadowMap.type=gu,e.shadowMap.autoUpdate=!1,b.castShadow=!0;const E=b.shadow;E.mapSize.setScalar(innerWidth<700?1024:2048),Object.assign(E.camera,{left:-45,right:45,top:45,bottom:-45,near:1,far:215}),E.camera.updateProjectionMatrix(),E.bias=-39e-5,E.normalBias=.022;let C=1e8,L=1e8;function U(A,P){const{x:g,z:m}=A;if(y.position.copy(A),!(!P&&(C-g)**2+(L-m)**2<11**2)){C=g,L=m,T(g,m);for(const M of v){const w=M.geometry.boundingSphere;M.visible=w.center.distanceTo(A)-w.radius<238}b.target.position.set(g,f(g,m),m),b.position.copy(b.target.position).add(N2(52,76,-48)),e.shadowMap.needsUpdate=!0}}return{floor:f,blocked:h,clear:d,update:U,roads:o.roads,tiles:v}}function F2(n){n.fog=new Ru(13165038,.0083);const e=new vt(new hr(440,40,22),new dn({side:nn,depthWrite:!1,vertexShader:"varying vec3 v; void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;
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
   }`}));e.renderOrder=-10,n.add(e);const t=new vt(new ri(1600,1600),new ia({color:9543267}));return t.rotation.x=-Math.PI/2,t.position.y=-1,n.add(t),e}const ec=55,qi=.75,G0=Math.ceil(ec/qi)+2,fn=G0*2+1,Wn=fn*fn,za=[1,fn,-1,-fn,fn+1,fn-1,-fn-1,1-fn],bs=(n,e)=>n*n+e*e,Al=(n,e)=>bs(n.x-e.x,n.z-e.z),Rl=(n,e)=>n>21&&e<-216;function Wd(n,e){if(!e||e.roam||Rl(e.x,e.z))throw new Error("Choose a residential arena");const t={x:e.x,z:e.z},i=(m,M)=>bs(m-t.x,M-t.z)<=ec**2&&!Rl(m,M),r=(m,M)=>!i(m,M)||n.blocked(m,M);function s(m,M,w,I){if(!i(m,M)||!i(w,I))return!1;if(Math.max(m,w)>21&&Math.min(M,I)<-216){const x=Math.ceil(Math.hypot(w-m,I-M)*4);for(let R=1;R<x;R++)if(Rl(m+(w-m)*R/x,M+(I-M)*R/x))return!1}return n.clear(m,M,w,I)}const o=(Math.floor(t.x*4)+.5)/4-G0*qi,a=(Math.floor(t.z*4)+.5)/4-G0*qi,l=new Float64Array(Wn),c=new Float64Array(Wn),u=new Uint8Array(Wn),f=new Uint8Array(Wn);let h=-1,d=1/0;for(let m=0;m<Wn;m++){const M=l[m]=o+m%fn*qi,w=c[m]=a+Math.floor(m/fn)*qi;if(r(M,w))continue;u[m]=1;const I=bs(M-t.x,w-t.z);I<d&&(h=m,d=I)}if(h<0)throw new Error("No walkable ground at starting location");for(let m=0;m<Wn;m++)if(u[m])for(let M=0;M<2;M++){const w=m+za[M];!u[w]||!s(l[m],c[m],l[w],c[w])||(f[m]|=1<<M,f[w]|=1<<M+2)}for(let m=0;m<Wn;m++)for(let M=0;M<2;M++){const w=m+za[M+4],I=3<<M,x=M===0?12:9;(f[m]&I)!==I||(f[w]&x)!==x||s(l[m],c[m],l[w],c[w])&&(f[m]|=1<<M+4,f[w]|=1<<M+6)}const v=new Int32Array(Wn);function y(m,M,w){M.fill(-1),M[m]=m,v[0]=m;let I=1;for(let x=0;x<I;x++){const R=v[x];let D=f[R];for(;D;){const k=D&-D;D^=k;const O=R+za[31-Math.clz32(k)];M[O]===-1&&(M[O]=R,w&&(w[O]=w[R]+1),v[I++]=O)}}return I}const _=new Int32Array(Wn),p=new Uint16Array(Wn),T=y(h,_,p),b=v.slice(0,T),S=[];for(const m of b){const M=l[m],w=c[m],I=Math.sqrt(bs(M-t.x,w-t.z));I>ec-6||I<12||p[m]*qi>64||f[m]!==255||za.some(x=>f[m+x]!==255)||S.push({x:M,z:w,yaw:Math.atan2(M-t.x,w-t.z)})}S.length||S.push({x:l[h],z:c[h],yaw:e.yaw||0});const E=[];for(;E.length<16&&S.length>0;){let m=-1,M=-1;for(let w=0;w<S.length;w++){const I=S[w];let x=Al(I,t);for(const R of E)x=Math.min(x,Al(I,R));x>m&&(m=x,M=w)}if(E.length&&m<9**2)break;E.push(S[M]),S.splice(M,1)}function C(m=[]){let M=-1,w=E[0];for(const I of E){let x=1/0;for(const R of m)x=Math.min(x,Al(I,R));x>M&&(M=x,w=I)}return{...w}}const L=new Map;function U(m){if(L.has(m))return L.get(m);let M;if(L.size<10)M=new Int32Array(Wn);else{const w=L.keys().next().value;M=L.get(w),L.delete(w)}return y(m,M),L.set(m,M),M}function A(m){const M=Math.round((m.x-o)/qi),w=Math.round((m.z-a)/qi),I=w*fn+M;if(_[I]>=0&&s(m.x,m.z,l[I],c[I]))return I;let x=-1,R=1/0;for(let D=Math.max(0,w-3);D<=Math.min(fn-1,w+3);D++)for(let k=Math.max(0,M-3);k<=Math.min(fn-1,M+3);k++){const O=D*fn+k;if(_[O]<0)continue;const V=bs(l[O]-m.x,c[O]-m.z);V<R&&s(m.x,m.z,l[O],c[O])&&(R=V,x=O)}if(x>=0)return x;for(const D of b){const k=bs(l[D]-m.x,c[D]-m.z);k<R&&(R=k,x=D)}return x}function P(m,M){const w=Math.hypot(m,M);return w<1e-6?{x:0,z:0}:{x:m/w,z:M/w}}function g(m,M){if(s(m.x,m.z,M.x,M.z))return P(M.x-m.x,M.z-m.z);const w=A(m),I=A(M);if(w<0||I<0)return{x:0,z:0};const x=U(I);let R=w,D=w;for(let k=0;k<12&&D!==I&&(D=x[D],s(m.x,m.z,l[D],c[D]));k++)R=D;return P(l[R]-m.x,c[R]-m.z)}return{spawns:E,spawn:C,steer:g,contains:i,center:t,radius:ec,world:{floor:n.floor,blocked:r,clear:s,wall:(m,M)=>i(m,M)&&n.blocked(m,M)}}}const uo=new H;function Pn(n,e,t,i,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;uo.copy(e),uo[i]=0,uo.normalize();const c=.5*o/(o+a),u=1-uo.angleTo(n)/l;return Math.sign(uo[t])===1?u*c:a/(o+a)+c+c*(1-u)}class zu extends fr{constructor(e=1,t=1,i=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new H,c=new H,u=new H(e,t,i).divideScalar(2).subScalar(s),f=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,v=f.length/6,y=new H,_=.5/o;for(let p=0,T=0;p<f.length;p+=3,T+=2)switch(l.fromArray(f,p),c.copy(l),c.x-=Math.sign(c.x)*_,c.y-=Math.sign(c.y)*_,c.z-=Math.sign(c.z)*_,c.normalize(),f[p+0]=u.x*Math.sign(l.x)+c.x*s,f[p+1]=u.y*Math.sign(l.y)+c.y*s,f[p+2]=u.z*Math.sign(l.z)+c.z*s,h[p+0]=c.x,h[p+1]=c.y,h[p+2]=c.z,Math.floor(p/v)){case 0:y.set(1,0,0),d[T+0]=Pn(y,c,"z","y",s,i),d[T+1]=1-Pn(y,c,"y","z",s,t);break;case 1:y.set(-1,0,0),d[T+0]=1-Pn(y,c,"z","y",s,i),d[T+1]=1-Pn(y,c,"y","z",s,t);break;case 2:y.set(0,1,0),d[T+0]=1-Pn(y,c,"x","z",s,e),d[T+1]=Pn(y,c,"z","x",s,i);break;case 3:y.set(0,-1,0),d[T+0]=1-Pn(y,c,"x","z",s,e),d[T+1]=1-Pn(y,c,"z","x",s,i);break;case 4:y.set(0,0,1),d[T+0]=1-Pn(y,c,"x","y",s,e),d[T+1]=1-Pn(y,c,"y","x",s,t);break;case 5:y.set(0,0,-1),d[T+0]=Pn(y,c,"x","y",s,e),d[T+1]=1-Pn(y,c,"y","x",s,t);break}}static fromJSON(e){return new zu(e.width,e.height,e.depth,e.segments,e.radius)}}const{cos:Lr,sin:Mn,PI:Xd}=Math,Is=(...n)=>new H(...n),fo=Xd*2,tc=n=>Math.max(0,Math.min(1,n)),wh=Is(0,1,0),Ci=2367786,Ba=1381405,Va=1052179,O2=4534838,Ai=15574881,Ha=16763017,vn=16772304,In=2631992,Ga=3749703,oi=1513253,Ri=16011530,ai=16741644,Ch=12004105,ho=16776693;let Ah;function z2(){const n=[],e=[],t=[],i=[],r=[],s=[],o=[];function a(m,M,w,I,x){const R=new ea;return R.name=m,R.position.set(w,I,x),M&&M.add(R),R.userData.slot=o.length,o.push(R),R}function l(m,M,w,I,x){x&&M.applyQuaternion(x.isQuaternion?x:new At().setFromEuler(new Ot(...x))),M.translate(...I),M.getAttribute("normal")||M.computeVertexNormals();const R=M.getAttribute("position"),D=M.getAttribute("normal"),k=new Le;typeof w!="function"&&k.set(w);const O=n.length/3;for(let V=0;V<R.count;V++)n.push(R.getX(V),R.getY(V),R.getZ(V)),e.push(D.getX(V),D.getY(V),D.getZ(V)),typeof w=="function"&&k.copy(w(R.getY(V))),t.push(k.r,k.g,k.b),i.push(m.userData.slot,0,0,0),r.push(1,0,0,0);for(let V=0;V<(M.index?.count??R.count);V++)s.push(O+(M.index?M.index.getX(V):V));M.dispose()}function c(m,M,w,I,x,R,D,k,O,V=12){l(m,new hr(1,V,Math.max(5,Math.round(V*.64))).scale(R,D,k),M,[w,I,x],O)}function u(m,M,w,I,x,R=x,D=10){const k=Is(...w),O=Is(...I),V=O.clone().sub(k);l(m,new ii(R,x,V.length(),D),M,k.lerp(O,.5).toArray(),new At().setFromUnitVectors(wh,V.normalize()))}function f(m,M,w,I,x){u(m,M,[0,w-x/2,0],[0,w+x/2,0],I,I,14)}function h(m,M,w,I=16){const x=[],R=[];w.forEach(([O,V,W,K=0],ue)=>{for(let $=0;$<I;$++){const G=fo*$/I;if(x.push(V*Mn(G),O,W*Lr(G)+K),ue){const q=(ue-1)*I+$,X=(ue-1)*I+($+1)%I;R.push(q,X,q+I,q+I,X,X+I)}}});const D=(w.length-1)*I;for(let O=1;O<I-1;O++)R.push(0,O+1,O,D,D+O,D+O+1);const k=new Qe;k.setAttribute("position",new Ae(x,3)),k.setIndex(R),k.computeVertexNormals(),l(m,k,M,[0,0,0])}function d(m,M,w,I,x,R,D,k,O=.012,V){l(m,new zu(R,D,k,1,O),M,[w,I,x],V)}const v=a("hips",null,0,.84,0),y=a("chest",v,0,.071,0),_=a("head",y,0,.722,.045),p=a("tail",v,0,.01,-.126),T=a("tailtip",p,0,-.085,-.232);u(p,Ci,[0,0,0],[0,-.085,-.232],.046,.034),c(T,Ci,0,0,0,.034,.034,.034),u(T,Ci,[0,0,0],[0,.026,-.122],.033,.026),u(T,vn,[0,.026,-.122],[0,.097,-.182],.026,.009),c(T,vn,0,.097,-.182,.01,.012,.011),h(v,In,[[-.112,.168,.101],[-.046,.204,.124],[.052,.184,.113],[.089,.149,.109]]),h(y,vn,[[-.047,.151,.106],[.146,.146,.121],[.303,.173,.131],[.412,.174,.134],[.47,.128,.112],[.557,.101,.09,.021]]),h(y,Ci,[[.385,.154,.115,-.018],[.512,.133,.108,-.013],[.636,.137,.13,.017],[.72,.147,.112,.033]]),c(y,vn,0,.54,.089,.102,.176,.068,[.25,0,0]),d(y,oi,0,.245,-.167,.412,.518,.137,.045),d(y,Ri,0,.248,-.275,.444,.536,.242,.049),d(y,Ch,0,.25,-.328,.449,.536,.027,.011),d(y,ai,0,.248,-.385,.401,.477,.058,.026),d(y,ho,0,.211,-.287,.448,.042,.262,.014),d(y,In,0,.541,-.238,.174,.035,.046);for(const m of[-1,1]){d(y,In,.076*m,.524,-.238,.033,.048,.046);for(const M of[.063,.411])d(y,In,0,M,-.286,.456,.049,.268),d(y,ai,.232*m,M,-.29,.021,.069,.071,.009),d(y,oi,.243*m,M,-.29,.009,.037,.05,.004),d(y,ai,.138*m,M,-.425,.086,.065,.014,.006),d(y,oi,.138*m,M,-.434,.057,.038,.007,.002)}const b=[[-.061,.207,.151,.326],[.07,.191,.144,.31],[.235,.183,.148,.316],[.342,.218,.166,.348],[.442,.227,.161,.446],[.492,.184,.144,.563],[.539,.209,.158,.764]];function S(m,[M,w,I,x],R){const D=x+R*(Xd-x);return[m*w*Mn(D),M,I*Lr(D)]}function E(m){const M=[],w=[];b.forEach((x,R)=>{for(let D=0;D<=17;D++)if(M.push(...S(m,x,D/17)),R&&D){const k=(R-1)*18+D-1;m===1?w.push(k,k+1,k+18,k+18,k+1,k+19):w.push(k,k+18,k+1,k+18,k+19,k+1)}R&&(u(y,oi,S(m,b[R-1],0),S(m,x,0),.008),u(y,ai,S(m,b[R-1],.013),S(m,x,.013),.007))});for(const x of[b[0],b.at(-1)])for(let R=0;R<17;R++)u(y,ai,S(m,x,R/17),S(m,x,(R+1)/17),.008,.008,6);const I=new Qe;I.setAttribute("position",new Ae(M,3)),I.setIndex(w),l(y,I,Ri,[0,0,0])}for(const m of[-1,1]){E(m);const M=m*.39;d(y,ho,m*.115,.281,.129,.099,.026,.016,.004,[0,M,m*.155]),d(y,Ch,m*.128,.076,.126,.135,.163,.073,.019,[0,M,0]),d(y,Ri,m*.134,.077,.143,.128,.153,.067,.014,[0,M,0]),d(y,oi,m*.144,.069,.173,.069,.083,.014,.005,[0,M,0]),d(y,ai,m*.148,.067,.182,.031,.057,.01,.004,[0,M,0]),d(y,Ri,m*.144,.14,.171,.138,.052,.027,.008,[-.217,M,0]),m<0&&d(y,ho,m*.151,.14,.184,.108,.016,.006,.003,[0,M,0]);const w=[[m*.137,.463,-.182],[m*.17,.495,-.033],[m*.17,.453,.116],[m*.167,.363,.127],[m*.176,.236,.094],[m*.195,.126,-.009],[m*.157,.056,-.167]];for(let I=1;I<w.length;I++){const x=Is(...w[I-1]),R=Is(...w[I]),D=R.clone().sub(x);d(y,In,...x.lerp(R,.5).toArray(),.055,D.length()+.025,.031,.009,new At().setFromUnitVectors(wh,D.normalize()))}for(const[I,x]of[[.414,.141],[.275,.123]])d(y,ai,m*.169,I,x,.068,.05,.017,.006),d(y,oi,m*.169,I,x+.009,.045,.029,.007,.003);d(y,oi,m*.101,.214,.115,.184,.039,.027,.006,[0,m*.36,0])}d(y,ai,0,.214,.153,.089,.053,.029,.009),d(y,Ri,0,.214,.166,.043,.048,.013,.004),u(y,ai,[.107,.349,.128],[.113,.349,.155],.05,.05,6),u(y,oi,[.113,.349,.154],[.114,.349,.158],.044,.044,6),u(y,vn,[.114,.349,.158],[.115,.349,.161],.028,.028,6);for(let m=0;m<3;m++)u(y,In,[.115,.349,.162],[.115+.027*Mn(m*fo/3),.349-.027*Lr(m*fo/3),.162],.002,.002,5);c(_,Ci,0,.028,-.004,.224,.212,.194,null,26),c(_,Ci,0,-.047,.013,.205,.163,.188,null,22),c(_,vn,0,-.126,.081,.152,.091,.134,null,18);for(const m of[-1,1]){c(_,Ai,m*.123,-.065,.099,.084,.087,.078,[0,m*.307,m*.317],18),c(_,Ha,m*.099,-.085,.135,.074,.065,.068,[0,m*.251,m*.37],16),c(_,Ba,m*.096,.018,.138,.081,.075,.055,[0,m*.42,m*.135],18),c(_,Va,m*.095,.021,.168,.068,.054,.036,[0,m*.46,m*.147],18),c(_,vn,m*.095,.02,.174,.063,.047,.034,[0,m*.46,m*.15],20);const M=m*.095+.009,w=.189-m*.007;c(_,Va,M,.021,w,.048,.048,.028,[0,m*.45,0],20),c(_,7684387,M+.002,.017,w+.005,.041,.041,.028,[0,m*.45,0],18),c(_,Va,M+.005,.023,w+.011,.031,.034,.029,[0,m*.41,0],16),c(_,ho,M-.005,.04,w+.037,.012,.01,.005,null,10),c(_,ho,M+.012,.037,w+.037,.004,.004,.004,null,8),c(_,Ai,m*.083,.106+m*.008,.159,.05,.032,.019,[-.37,m*.452,m*.34],16),c(_,Ha,m*.076,.112+m*.008,.17,.032,.022,.008,[-.37,m*.45,m*.34],12)}c(_,vn,0,-.123,.2,.096,.045,.065,null,18),c(_,O2,0,-.108,.212,.117,.026,.062,null,20),c(_,vn,0,-.054,.186,.07,.072,.083,null,18);for(const m of[-1,1]){c(_,vn,m*.047,-.082,.214,.079,.045,.073,[.068,m*.1,-m*.087],20);for(let M=0;M<3;M++)c(_,11239526,m*(.073+.014*(M%2)),-.076-.012*M,.28-.008*(M%2),.003,.003,.003,null,6)}c(_,Ba,0,-.06,.277,.065,.045,.043,null,20),c(_,Ba,0,-.08,.281,.044,.035,.034,null,16);for(const m of[-1,1])c(_,Va,m*.029,-.063,.314,.014,.011,.006,[0,m*.3,m*.19],12);c(_,6379098,-.012,-.034,.31,.023,.005,.004,[-.42,0,0],12);function C(m,M,w){const I=[],x=[];w.forEach(([k,O,V,W,K],ue)=>{for(let $=0;$<14;$++)if(I.push(k+W*Mn(fo*$/14),O,V+K*Lr(fo*$/14)),ue){const G=(ue-1)*14+$,q=(ue-1)*14+($+1)%14;x.push(G,q,G+14,G+14,q,q+14)}});const D=new Qe;D.setAttribute("position",new Ae(I,3)),D.setIndex(x),l(m,D,M,[0,0,0])}const L=a("ear1",_,.151,.066,-.007);C(L,Ci,[[.019,-.072,0,.019,.012],[.058,-.037,0,.08,.037],[.073,.029,0,.096,.052],[.111,.108,0,.094,.04],[.159,.164,0,.068,.03],[.222,.204,0,.019,.012],[.23,.208,0,.001,.001]]),C(L,Ai,[[.063,-.018,.041,.009,.006],[.084,.023,.044,.055,.021],[.118,.085,.039,.07,.018],[.159,.135,.031,.05,.014],[.209,.18,.016,.001,.001]]),C(L,14977904,[[.076,.012,.064,.006,.003],[.097,.034,.06,.024,.009],[.124,.078,.053,.044,.009],[.16,.122,.045,.017,.004],[.193,.16,.027,.001,.001]]);const U=a("ear-1",_,-.135,.106,-.016);c(U,Ci,-.043,.028,.016,.093,.094,.065,[.1,0,.53]),C(U,Ba,[[-.185,-.171,.062,.001,.001],[-.177,-.165,.064,.023,.015],[-.147,-.121,.077,.053,.032],[-.121,-.024,.077,.088,.047],[-.09,.033,.066,.084,.052],[-.051,.096,.041,.058,.036],[-.025,.115,.031,.001,.001]]);const A=m=>new Le(Ci).lerp(new Le(Ai),tc((-m-.083)*9));for(const m of[-1,1]){const M=a("arm"+m,y,m*.221,.387,.002);c(M,A,m*.009,-.037,0,.092,.111,.101),c(M,A,m*.017,-.128,0,.084,.162,.084,[.017,0,m*.065],16),u(M,Ai,[m*.023,-.21,.003],[m*.029,-.31,0],.068,.055);const w=a("elbow"+m,M,m*.029,-.304,.001);c(w,Ai,0,-.021,0,.065,.092,.064),u(w,Ai,[0,-.043,0],[0,-.25,.005],.064,.045),c(w,Ha,-m*.008,-.125,.022,.046,.108,.036,[.01,0,-m*.051]),f(w,oi,-.217,.061,.064),f(w,Ri,-.215,.062,.033);const I=a("paw"+m,w,0,-.246,.007);c(I,In,0,-.047,.003,.066,.084,.074),d(I,Ga,.054*m,-.054,.002,.026,.079,.095),d(I,Ri,.067*m,-.05,.002,.008,.026,.081,.004);for(let k=0;k<3;k++)c(I,vn,-m*.018,-.104,-.034+.039*k,.043,.033,.026,[0,0,-m*.235],10);c(I,In,-m*.034,-.05,.058,.034,.055,.032,[.23,0,-m*.47],12);const x=a("hip"+m,v,.104*m,-.01,0);u(x,In,[0,.014,0],[0,-.239,0],.112,.11,16),f(x,Ga,-.225,.114,.024),d(x,Ga,m*.082,-.132,.063,.118,.132,.072,.013,[0,m*.692,0]),d(x,In,m*.096,-.097,.079,.125,.054,.065,.013,[0,m*.692,0]),d(x,ai,m*.112,-.132,.099,.032,.042,.016,.004,[0,m*.692,0]),u(x,Ai,[0,-.221,0],[0,-.364,.013],.089,.067);const R=a("knee"+m,x,0,-.361,.012);c(R,Ha,0,-.007,.01,.073,.084,.069),u(R,Ai,[0,-.012,0],[0,-.257,-.012],.068,.046),u(R,In,[0,-.173,-.007],[0,-.331,-.014],.059,.052),u(R,Ri,[0,-.175,-.007],[0,-.192,-.007],.06,.06);const D=a("foot"+m,R,0,-.345,-.015);c(D,In,0,-.027,.024,.089,.087,.155),c(D,Ga,0,-.046,.122,.088,.059,.113),c(D,Ri,0,-.066,.083,.094,.034,.161),c(D,vn,0,-.084,.082,.096,.033,.168),c(D,oi,0,-.107,.087,.092,.019,.157);for(let k=0;k<3;k++)u(D,vn,[-.046,.034-.013*k,.057+k*.035],[.046,.032-.013*k,.061+k*.035],.006,.006,6)}const P=new Qe;P.setAttribute("position",new Ae(n,3)),P.setAttribute("normal",new Ae(e,3)),P.setAttribute("color",new Ae(t,3)),P.setAttribute("skinIndex",new qs(i,4)),P.setAttribute("skinWeight",new Ae(r,4)),P.setIndex(s);const g=new jr({vertexColors:!0,roughness:.69,metalness:.021});return{g:P,material:g,rig:v,order:o.map(m=>m.name),users:0}}function B2(){const n=Ah??=z2(),e=new Vt,t=n.rig.clone(),i=h=>t.getObjectByName(h),r=i("chest"),s=i("head"),o=i("tail"),a=i("tailtip"),l=[-1,1].map(h=>({s:h,ear:i("ear"+h),arm:i("arm"+h),elbow:i("elbow"+h),paw:i("paw"+h),hip:i("hip"+h),knee:i("knee"+h),foot:i("foot"+h)})),c=new Js(n.order.map(i),n.order.map(()=>new je)),u=new Uc(n.g,n.material);u.name="Cargo Dog",u.add(t),u.bind(c,new je),u.boundingSphere=new zn(Is(0,.923,0),1.42),u.castShadow=u.receiveShadow=!0,e.name="Cargo Dog",e.add(u),n.users++;let f=!1;return e.userData.dispose=()=>{f||(f=!0,c.dispose(),e.remove(u),--n.users===0&&(n.g.dispose(),n.material.dispose(),Ah=void 0))},e.userData.update=(h,d=0,v=0,y=!1,_=0,p=!1)=>{const T=p?0:tc(v),b=p?0:tc(d)*(1-T),S=y&&!p?1:0,E=tc(_),C=h*12.8,L=Mn(h*2.53),U=Mn(C),A=p?-.16:b*.114*U;t.position.y=.84-.363*T-.057*S+b*(.026*U*U-.035),r.position.y=.071+.006*L,r.rotation.set(.038+.274*b-.424*T+.112*S,A,.042*b*Lr(C)),s.rotation.set(-.057-.226*b+.326*T-.081*S+.024*L,p?-.125+.055*Mn(h*1.26):-A*.88+.088*Mn(h*1.26),p?.005+.018*Mn(h*1.74+.7):.029*U*b);const P=h*(p?5.24:7.78);o.rotation.set(.17+.18*L-.35*S,.641*Mn(P),.16*Mn(P+.51)),a.rotation.set(.185*L,.326*Mn(P-.88),0);for(const{s:g,ear:m,arm:M,elbow:w,paw:I,hip:x,knee:R,foot:D}of l){const k=g*U*b;m.rotation.set(.15*b*Lr(2*C+.49)+.2*S,g*.088*L,g*(.018+.045*L+.122*b*Mn(C+.23)+.237*S));const O=T*(g>0?1.37:1.53)+(1-T)*(S?g>0?1.09:.26:.122+.731*k),V=T*(g>0?.284:1.957)+(1-T)*(S?1.11:.222+.915*b*Math.max(0,-g*Lr(C)));if(x.rotation.set(-O,g*.094,g*(.14+.051*T)),R.rotation.x=V,D.rotation.set((O-V)*.781-.09*b-.236*T,g*.051,0),p){g<0?(M.rotation.set(-.36,.13,-.15),w.rotation.set(-2.622+.015*L,0,.33),I.rotation.set(.32,.3,.03)):(M.rotation.set(.16,-.22,.35),w.rotation.set(-.702,0,-.81),I.rotation.set(.32,0,.028));continue}const W=g>0?E:0;let K=.08+.811*k,ue=-.447-.861*b;S&&(K=g>0?.671:-.23,ue=-.856);const $=.104+.038*b+.482*T+.67*S;M.rotation.set(K-.978*W+.31*T,g*-.16,g*$),w.rotation.set(ue-.381*T-.074*L+.191*W,g*.106,-g*.214),I.rotation.set(-.154-.123*W,0,g*.056)}},e.userData.update(0),e}const{PI:$d,sin:xt,cos:fi,abs:Ss,sign:V2,pow:nc,max:H2}=Math,jd=2*$d,Es=(...n)=>new H(...n),ci=(n=0,e=0,t=0)=>new Ot(e,t,n),cn=(n,e,t)=>n+(e-n)*t,Ln=n=>Math.max(0,Math.min(1,n)),Xn=15706496,Pl=13996402,G2=13138278,W2=9717302,po=4271397,mo=2694685,X2=5980211,Xi=1645346,_s=3159102,Wa=10202785,Il=8558470,Dl=16777215,Ll=3074815;let Rh;function Et(n,e=.87,t=16,i=0){const r=[],s=[],o=c=>V2(c)*nc(Ss(c),e);for(const[c,u,f,h=0,d=0]of n)for(let v=0;v<t;v++){const y=jd*v/t,_=1+i*(xt(y*9+c*4)+.5*xt(y*14-c*7));r.push(d+u*o(xt(y))*_,c,h+f*o(fi(y))*_)}for(let c=1;c<n.length;c++)for(let u=0;u<t;u++){const f=(c-1)*t+u,h=(c-1)*t+(u+1)%t;s.push(f,h,h+t,f,h+t,f+t)}const a=(n.length-1)*t;for(let c=1;c<t-1;c++)s.push(0,c+1,c,a,a+c,a+c+1);const l=new Qe;return l.setAttribute("position",new Ae(r,3)),l.setIndex(s),l.computeVertexNormals(),l}function $2(){const n=[],e=[],t=[],i=[],r=[],s=[],o=[],a=[];let l;function c(x,R,D,k,O=0){const V=new ea;return V.name=x,V.position.set(D,k,O),R&&R.add(V),l=n.push(V)-1,V}function u(x,R,D=[0,0,0],k,O=0){k&&x.applyQuaternion(k.isQuaternion?k:new At().setFromEuler(k)),x.translate(...D);const V=x.attributes.position,W=x.attributes.normal,K=new Le(R),ue=e.length/3;for(let $=0;$<V.count;$++)e.push(V.getX($),V.getY($),V.getZ($)),t.push(W.getX($),W.getY($),W.getZ($)),i.push(K.r,K.g,K.b),r.push(R===Wa?-1:O),s.push(l,0,0,0),o.push(1,0,0,0);if(x.index)for(const $ of x.index.array)a.push(ue+$);else for(let $=0;$<V.count;$++)a.push(ue+$)}function f(x,R,D,k,O,V,W,K,ue=0,$=12){u(new hr(1,$,Math.round($*.64)).scale(O,V,W),x,[R,D,k],K,ue)}function h(x,R,D,k,O=k,V=0){const W=Es(...R),K=Es(...D),ue=K.clone().sub(W);u(new ii(O,k,ue.length(),8),x,W.lerp(K,.5).toArray(),new At().setFromUnitVectors(Es(0,1,0),ue.normalize()),V)}function d(x,R,D,k=0){const O=new Uu(R.map(V=>Es(...V)));u(new Oc(O,Math.max(8,R.length*3),D,5),x,void 0,null,k)}const v=c("pelvis",null,0,.928);u(Et([[-.103,.149,.091],[-.042,.188,.117],[.045,.179,.111],[.072,.162,.107]]),Xi);const y=c("chest",v,0,.072),_=e.length/3;u(Et([[-.132,.225,.155],[-.11,.226,.155],[-.034,.216,.15],[.095,.189,.123],[.23,.21,.131],[.312,.224,.14],[.39,.23,.129],[.435,.208,.109],[.475,.145,.098],[.499,.093,.083]],.8,36,.015),Wa),u(Et([[-.126,.226,.156],[-.122,.227,.157]],.8,36,.015),Il);const p=e.length/3;u(Et([[.44,.08,.072],[.509,.076,.072],[.58,.063,.068],[.68,.067,.065]]),Pl),u(Et([[.47,.126,.1],[.486,.114,.098],[.507,.084,.08]],1,24),Il),u(Et([[.477,.119,.101],[.486,.114,.099],[.509,.086,.079]],1,24),Wa);const T=[];for(let x=0;x<=32;x++){const R=(x-16)/16;T.push([R*.086,.303+Ss(R)**1.59*.187,.145-.062*R*R+.013*xt(Ss(R)*$d)])}d(7832204,T,.0037,.09);for(let x=1;x<T.length;x++)h(x%2?13951723:16579838,T[x-1],T[x],.0035,.0035,.52);for(const x of[-1,1])d(14214383,[[x*.086,.49,.083],[x*.085,.498,.009],[x*.069,.491,-.062],[0,.486,-.083]],.0031,.44);c("head",y,0,.696,.009);const b=[[-.161,.033,.053,.048],[-.155,.055,.068,.04],[-.144,.073,.08,.031],[-.126,.087,.088,.024],[-.109,.098,.092,.022],[-.092,.102,.098,.02],[-.072,.106,.103,.017],[-.052,.109,.108,.014],[-.032,.114,.114,.01],[-.016,.116,.12,.005],[.001,.115,.119,.003],[.022,.113,.122,.002],[.048,.115,.124,.001],[.08,.118,.12],[.104,.115,.114],[.134,.096,.095],[.153,.055,.06]],S=e.length/3;u(Et(b,.87,52),Xn);const E=new Le(5522233),C=new Le(15177092);for(let x=S;x<e.length/3;x++){const R=Ss(e[3*x]),D=e[3*x+1],k=e[3*x+2],O=-.136+.104*nc(R/.114,2.15),V=Ln((O-D+.016)*32),W=new Le(Xn),K=Ln(1-((R-.063)/.046)**2-((D+.035)/.044)**2)*Ln(k*12);W.lerp(C,K*.44).lerp(E,V*(.36+.15*xt(x*17.37))),i.splice(3*x,3,W.r,W.g,W.b)}function L(x,R){const D=Math.max(1,b.findIndex(ue=>ue[0]>=R)),k=b[D-1],O=b[D],V=Ln((R-k[0])/(O[0]-k[0])),W=cn(k[1],O[1],V),K=cn(k[2],O[2],V);return cn(k[3]||0,O[3]||0,V)+K*nc(Ln(1-nc(Ss(x)/W,2/.87)),.87/2)}for(let x=0;x<270;x++){const R=.19*(x*.618033989%1-.5),D=-.154+x*.758031%1*.105;if(D>-.122+.092*(R/.114)**2||R*R/.088**2+(D+.111)**2/.053**2>1.02)continue;const k=L(R,D),O=[9397587,12224880,10516062][x%3];h(O,[R,D,k],[R*.995,D+.002+.001*xt(x),k+.001],69e-5,33e-5)}for(const x of[-1,1]){f(Pl,x*.113,-.032,-.003,.019,.034,.022,ci(-x*.16)),f(G2,x*.123,-.029,.011,.01,.022,.009,ci(-x*.2)),f(Xn,x*.119,-.035,.018,.007,.011,.005);const R=x*.33,D=ci(-x*.05,0,R);f(13011570,x*.052,.004,.113,.035,.017,.005,D),f(16773347,x*.052,.003,.116,.031,.012,.006,D,0,18),f(6439720,x*.05,.004,.121,.0118,.0115,.005,D),f(2366236,x*.05,.005,.124,.0073,.0086,.003,D),f(Dl,x*.05-.003,.008,.127,.0028,.0028,.0018,null,.68,7),d(mo,[[x*.021,.004,.124],[x*.049,.014,.122],[x*.082,.001,.104]],.0023),d(13338995,[[x*.025,.015,.123],[x*.051,.021,.119],[x*.075,.012,.11]],.0016),d(po,[[x*.024,.031,.125],[x*.046,.039,.121],[x*.07,.038,.107]],.0066),h(po,[x*.067,.039,.109],[x*.092,.026,.088],.0066,.0018),f(Pl,x*.017,-.052,.13,.012,.009,.01),f(W2,x*.014,-.056,.138,.005,.0026,.002),d(11762524,[[x*.005,-.067,.124],[x*.027,-.069,.122],[x*.047,-.078,.115]],.0042);for(let k=0;k<9;k++){const O=x*(.005+k*.0048),V=-.063-k*k*173e-6;h(8542535,[O,V,L(O,V)+.004],[O+x*.0028,V-.006,L(O,V)+.005],89e-5,37e-5)}f(12478812,x*.021,-.084,.119,.024,.0055,.0045,ci(-x*.05,0,x*.13)),d(8470075,[[0,-.088,.123],[x*.023,-.088,.122],[x*.045,-.083,.114]],.0019)}f(13728362,0,-.093,.117,.031,.007,.0055),u(Et([[-.058,.012,.009,.134],[-.051,.018,.019,.134],[-.037,.015,.022,.131],[-.014,.011,.017,.122],[.018,.008,.01,.118]],.94,18),Xn);for(const[x,R,D]of[[.045,-.061,.0031],[.066,-.085,.002],[-.082,-.045,.0017],[-.047,-.022,.0013]])f(7750710,x,R,L(x,R)+7e-4,D,D,.0018,ci(0,0,x*6),0,9);f(mo,0,.039,-.052,.122,.13,.097,null,0,20),u(Et([[.079,.125,.114,-.009],[.106,.135,.131,-.005],[.14,.125,.13,-.007],[.151,.098,.102,-.015],[.157,.047,.069,-.017]],.83,24),mo);for(const x of[-1,1]){for(let R=0;R<5;R++){const D=x*(.108-R*.007),k=.053-R*.012,O=.028-R*.032;f(R%2?po:mo,D,k,O,.022,.07,.03,ci(-x*.09,-.19))}u(Et([[-.017,.006,.012,.03],[.03,.013,.042,.029],[.102,.017,.069,.008],[.132,.016,.05,.004]],.96,12),po,[x*.112,0,0])}function U(x,R,D,k,O,V,W,K){u(Et([[0,O*.54,O*.6],[.24*V,O,O*.8,K*.11,W*.09],[.54*V,O*.98,O*.92,K*.39,W*.29],[.8*V,O*.58,O*.64,K*.8,W*.62],[V,O*.052,O*.047,K,W]],.93,9),x,[R,D,k])}for(let x=0;x<4;x++)for(let R=0;R<11;R++){const D=(R-5)*.021+.003*xt(x*4+R),k=.093+.017*xt(x*.82)-.018*(D/.1)**2+.006*fi(R*1.83+x),O=.107-x*.045-D*D*3.3,V=.027+.006*fi(R*1.53+x),W=.079+.011*xt(R*3.49+x*47),K=.033*xt(R*.31-.36)+.019*xt(R*4.39-x);U([po,mo,4797742,3680546][(R+x)%4],D,k,O,V,W,K,-.018+.026*xt(R*1.43)),x===0&&U(R%3?4730918:X2,D-.006,k+.004,O+.019,.012,W*.86,K*.98,.012*fi(R*3.14))}for(const x of[-1,1]){const R=c("arm"+x,y,x*.23,.39);u(Et([[-.304,.054,.056],[-.227,.058,.062],[-.159,.068,.066],[-.094,.066,.062]]),Xn),u(Et([[-.174,.093,.103],[-.154,.095,.106],[-.108,.088,.102],[-.029,.095,.109],[.033,.078,.083,0,-x*.021],[.064,.041,.071,0,-x*.043]],.94,24,.023),Wa),u(Et([[-.168,.094,.104],[-.165,.095,.105]],.94,24,.023),Il);const D=c("elbow"+x,R,0,-.302);if(f(Xn,0,0,0,.055,.06,.057),u(Et([[-.258,.034,.036],[-.215,.037,.042],[-.14,.047,.05],[-.069,.057,.061,.005],[-.017,.053,.054]]),Xn),x>0){u(Et([[-.25,.04,.046],[-.213,.044,.048]]),Xi);for(let V=0;V<10;V++){const W=V*.628;h(_s,[.043*fi(W),-.247,.046*xt(W)],[.045*fi(W),-.216,.048*xt(W)],.0024)}h(6713722,[.034,-.23,0],[.049,-.23,0],.031,.031),h(1450029,[.049,-.23,0],[.051,-.23,0],.026,.026),u(new Vr(.024,.0015,5,28),6853280,[.051,-.23,0],ci(0,0,1.571),.38),h(9890811,[.052,-.23,0],[.052,-.215,.008],.0015,.001,.6),h(9890811,[.052,-.23,0],[.052,-.24,.006],.0015,.001,.6)}c("hand"+x,D,0,-.249),f(Xn,0,-.048,0,.032,.067,.051);for(let V=0;V<4;V++){const W=.034-V*.022,K=.037+(V===1?.009:V===3?-.009:0),ue=x>0&&V<2;f(Xn,-x*.004,-.092,W,.012,K,.013,ci(-x*.21)),f(Xn,-x*(ue?.016:.026),-.087-K-(ue?.015:0),W+(ue?.004:0),.012,.026,.011,ci(-x*(ue?.36:1.1)))}f(Xn,-x*.029,-.051,.045,.018,.044,.021,ci(-x*.63));const k=c("hip"+x,v,x*.101,-.012);u(Et([[-.417,.071,.077],[-.389,.076,.082],[-.359,.073,.081],[-.332,.081,.086],[-.315,.077,.084],[-.275,.085,.096],[-.144,.101,.115],[-.082,.104,.118],[-.05,.106,.112],[.024,.09,.099]],.85,22,.019),Xi),d(_s,[[x*.099,-.053,.033],[x*.101,-.136,.032],[x*.075,-.353,.023],[x*.07,-.408,.021]],.0022),d(6313040,[[-x*.029,-.067,.115],[x*.052,-.11,.106],[x*.095,-.11,.056]],.0029),f(11835762,x*.073,-.108,.087,.004,.004,.004);for(let V=0;V<3;V++)h(_s,[x*.043,-.316-V*.028,.067],[-x*.024,-.341-V*.024,.078],.0028,.001);const O=c("knee"+x,k,0,-.407);f(Xi,0,0,0,.072,.074,.078),u(Et([[-.402,.061,.074],[-.37,.065,.075],[-.348,.058,.066],[-.329,.064,.069],[-.309,.059,.065],[-.232,.062,.067,-.003],[-.137,.072,.079,-.01],[-.082,.074,.082,-.007],[-.039,.07,.075],[-.012,.074,.078]],.85,22,.022),Xi),u(Et([[-.405,.064,.075],[-.374,.067,.077]],.84,20,.02),_s),d(_s,[[x*.067,-.01,.021],[x*.071,-.12,.014],[x*.06,-.265,.014],[x*.061,-.388,.015]],.0025),c("shoe"+x,O,0,-.39),u(Et([[-.115,.077,.147,.064],[-.105,.082,.157,.064],[-.086,.084,.158,.064]],.64),Xi),u(Et([[-.103,.083,.159,.064],[-.076,.085,.159,.064],[-.064,.08,.147,.057]],.61),Dl),u(Et([[-.074,.079,.151,.059],[-.042,.077,.142,.054],[-.019,.07,.11,.022],[.013,.064,.076,-.006],[.026,.055,.06,-.006]],.69),_s),f(Xi,0,-.046,.137,.074,.037,.071);for(let V=0;V<4;V++)h(Dl,[-.046,-.006-.008*V,.063+V*.02],[.046,-.006-.008*V,.065+V*.02],.004);h(Ll,[x*.08,-.058,.074],[x*.066,-.008,-.049],.006,.01,.53),h(Xi,[-.034,-.046,-.086],[.034,-.046,-.086],.014)}c("card",v.getObjectByName("hand1"),0,-.205,0);const A=465718,P=15050810;function g(x,R,D,k,O,V,W,K,ue=0){const $=new Fc,G=x*.5,q=R*.5;$.moveTo(-G+k,-q),$.lineTo(G-k,-q),$.quadraticCurveTo(G,-q,G,-q+k),$.lineTo(G,q-k),$.quadraticCurveTo(G,q,G-k,q),$.lineTo(-G+k,q),$.quadraticCurveTo(-G,q,-G,q-k),$.lineTo(-G,-q+k),$.quadraticCurveTo(-G,-q,-G+k,-q),u(new ta($,{depth:D,bevelEnabled:!1,curveSegments:4}),O,[V,W,K-D*.5],null,ue)}g(.18,.111,.005,.012,Ll,0,0,0,.98),g(.176,.107,.006,.01,A,0,0,0,.32);for(const x of[-1,1]){const R=.0036*x;for(let D=0;D<3;D++){const k=.026+D*.025,O=new Qe;O.setAttribute("position",new Ae([k-.09,-.053,R,k-.077,-.053,R,.087,.053-k*.7,R,.087,.044-k*.7,R],3)),O.setIndex(x>0?[0,1,3,3,1,2]:[0,3,1,3,2,1]),O.computeVertexNormals(),u(O,[1401735,Ll,1154493][D],void 0,null,.9)}g(.03,.022,.0017,.003,P,-.053,.004,R,.73);for(const D of[-1,1])h(10445596,[-.053+D*.006,-.007,R*1.3],[-.053+D*.006,.015,R*1.3],65e-5),h(10445596,[-.053+D*.006,.004,R*1.3],[-.053+D*.015,.004,R*1.3],65e-5);g(.011,.009,.0018,.0016,16768387,-.053,.004,R*1.31,.76),f(16237649,.061,.033,R,.0074,.0074,.001,null,.93,11);for(let D=0;D<10;D++){const k=D*jd/10;h(P,[.061+fi(k)*.009,.033+xt(k)*.009,R],[.061+fi(k)*.012,.033+xt(k)*.012,R],73e-5,52e-5,.94)}}v.updateMatrixWorld(!0);const m=n.map(x=>x.getWorldPosition(Es())),M=[-1,1].map(x=>n.findIndex(R=>R.name==="hip"+x));for(let x=0;x<e.length/3;x++){const R=x*3,D=x*4,k=m[s[D]];if(x>=_&&x<p){const O=e[R],V=e[R+1],W=Ln((.09-V)/.12),K=W*Ln((-.01-V)/.09)*Ln(Ss(O)*22);s[D+1]=0,s[D+2]=M[+(O>0)],o[D]=1-W,o[D+1]=W-K,o[D+2]=K}e[R]+=k.x,e[R+1]+=k.y,e[R+2]+=k.z}const w=new Qe;w.setAttribute("position",new Ae(e,3)),w.setAttribute("normal",new Ae(t,3)),w.setAttribute("color",new Ae(i,3)),w.setAttribute("glow",new Ae(r,1)),w.setAttribute("skinIndex",new qs(s,4)),w.setAttribute("skinWeight",new Ae(o,4)),w.setIndex(a);const I=new jr({vertexColors:!0,roughness:.81});return I.onBeforeCompile=x=>{x.vertexShader=`attribute float glow; varying float lum;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 lum=glow;`),x.fragmentShader=`varying float lum;
`+x.fragmentShader.replace("#include <opaque_fragment>",`if(lum<-.5){
           vec2 grain=fract(gl_FragCoord.xy*vec2(.231,.121));
           float yarn=fract(34.267*(grain.x+grain.y)*(grain.y+.47*grain.x));
           outgoingLight*=.962+.076*yarn;
         }else{outgoingLight=mix(outgoingLight,diffuseColor.rgb,lum);}
         #include <opaque_fragment>`)},{geo:w,mat:I,rig:v,order:n.map(x=>x.name),uses:0}}function j2(){const n=Rh??=$2();n.uses++;const e=new Vt;e.name="Andrew";const t=n.rig.clone(),i=v=>t.getObjectByName(v),r=n.order.map(i);t.updateMatrixWorld(!0);const s=new Js(r),o=new Uc(n.geo,n.mat);o.name="Andrew",o.add(t),o.bind(s,new je),o.boundingSphere=new zn(Es(0,.94,0),1.45),o.castShadow=o.receiveShadow=!0,e.add(o);const a=i("chest"),l=i("head"),c=i("card"),u=new At,f=new Ot,h=[-1,1].map(v=>({s:v,arm:i("arm"+v),elbow:i("elbow"+v),hand:i("hand"+v),hip:i("hip"+v),knee:i("knee"+v),shoe:i("shoe"+v)}));let d=!1;return e.userData.dispose=()=>{d||(d=!0,s.dispose(),--n.uses===0&&(n.geo.dispose(),n.mat.dispose(),Rh=null),e.clear())},e.userData.update=(v,y=0,_=0,p=!1,T=0,b=!1,S=1)=>{const E=b?0:Ln(_),C=b?0:Ln(y)*(1-E),L=!b&&p,U=Ln(T),A=v*11.7+.72,P=xt(v*2.3);t.position.y=.928-.031*C+.012*xt(A)**2*C-.415*E-(L?.076:0);const g=b?-.24+.038*xt(v):.14*xt(A)*C;a.position.y=.072+P*.006,a.rotation.set(.019+C*.287-E*.408+(L?.154:0),g,b?.028:-.04*fi(A)*C),l.rotation.set(-.01-C*.212+E*.34-.026*P,-g*.91+.056*xt(v*1.35),b?-.07+.037*xt(v*1.4):0);for(const{s:W,arm:K,elbow:ue,hand:$,hip:G,knee:q,shoe:X}of h){const ae=W*xt(A)*C;let fe=.1+.62*ae,Pe=.21+.84*C*H2(0,-W*fi(A));b&&(fe=W>0?.22:.02,Pe=W>0?.18:.1),L&&(fe=W>0?1.09:.18,Pe=W>0?.95:1.07),fe=cn(fe,W>0?1.31:1.5,E),Pe=cn(Pe,W>0?.28:1.9,E),G.rotation.set(-fe,W*.1,W*(b?.155:.073+E*.067)),q.rotation.x=Pe,X.rotation.set((fe-Pe)*.88-.12*C-(W>0?.53:.15)*E,W*.061,0);let le=.136+ae*.86,z=-.27-C*.92,te=.144;b&&(le=W>0?-.37+.052*P:.21,z=W>0?-2.29-.082*P:-.48,te=W>0?.45:.14),L&&(le=W>0?.83:-.35,z=-.79,te=.85),K.rotation.set(cn(le,.2,E)-U*.34,W*(b?.38:-.09),W*cn(te,.56,E)),ue.rotation.set(cn(z,-1.03,E)-U*.48,W*.07,-W*.064),$.rotation.set(W>0&&b?.18:.1,W>0?.43:0,W>0&&b?.06:W*.12)}const m=Ln(S),M=(W,K)=>Qn.smoothstep(m,W,K),w=M(0,.14)*(1-M(.14,.29)),I=M(.14,.31)*(1-M(.42,.94)),x=M(.21,.315)*(1-M(.35,.64));a.rotation.y+=.4*w-.44*I,a.rotation.x+=.092*I,l.rotation.y+=-.33*w+.33*I;const{arm:R,elbow:D,hand:k}=h[1],O=w+I;R.rotation.x=cn(R.rotation.x,.29,w),R.rotation.x=cn(R.rotation.x,-1.49,I),R.rotation.z=cn(R.rotation.z,.78,w),R.rotation.z=cn(R.rotation.z,.21,I),R.rotation.y+=.38*w-.07*I,D.rotation.x=cn(cn(D.rotation.x,-2.1,w),-.37,I),k.rotation.z+=.54*w-.79*x,k.rotation.x+=-.4*w+.79*x,k.rotation.y+=x*.42,h[0].arm.rotation.x+=.27*I-.22*w;const V=b?1:0;c.position.set(-.024,-.196-V*.049-.005*P,.038),c.scale.setScalar((m<.3?1:Math.max(1e-4,M(.79,1)))*(b?1.04:.86)),u.copy(a.quaternion).multiply(R.quaternion).multiply(D.quaternion).multiply(k.quaternion).invert(),f.set(-.08+w*.49+x*1.37,.12+xt(v*1.54)*.14+O*.42,.2+.04*P-.6*w+.75*x),c.quaternion.setFromEuler(f).premultiply(u)},e.userData.update(0),e}const Y2=5.35,q2=9.2,J2=1.35,Ph=22,Z2=8.8,K2=8.05,Q2=.74,eM=1.05,tM=.105,nM=.14,iM=Array.from({length:16},(n,e)=>{const t=e*Math.PI/8;return[Math.cos(t),Math.sin(t)]});function go(n,e,t,i){return!(e>21&&t<-216)&&!n.blocked(e,t)&&n.floor(e,t)-i<=.39}function rM(n,e,t){const{x:i,y:r,z:s,vx:o,vz:a}=n,l=o*t,c=a*t;if(go(e,i+l,s+c,r)){n.x+=l,n.z+=c;return}let u=0,f=0,h=0,d=0;for(const[_,p]of iM)go(e,i+_*.315,s+p*.315,r)||(h+=_,d+=p);const v=h*h+d*d,y=o*h+a*d;if(v>.1&&y>0){const _=o-h*y/v,p=a-d*y/v;go(e,i+_*t,s+p*t,r)&&(u=_,f=p)}o*o>u*u+f*f&&go(e,i+l,s,r)&&(u=o,f=0),a*a>u*u+f*f&&go(e,i,s+c,r)&&(u=0,f=a),n.vx=u,n.vz=f,n.x+=u*t,n.z+=f*t}function sM(n,e){const t=n.vx/n.speed,i=n.vz/n.speed;for(const r of[-1,1]){const s=n.x-i*r*.61,o=n.z+t*r*.61,a=e.wall||e.blocked;if(a(s,o)&&a(s+t*.85,o+i*.85)&&a(s-t*.64,o-i*.64))return r}return 0}function Xa(n,e){n.vy=e?K2:Z2,n.grounded=!1,n.sliding=0,n.jumpBuffer=0,n.coyote=0,n.airJump=!e,n.thrust=e?.22:0,n.jumpKind=e?"thrust":"jump"}function oM(n,e,t,i,r){if(n.sliding>0){const c=n.vx*t-n.vz*e,u=Math.max(-1,Math.min(1,c/Math.max(n.speed,.1)))*1.9*r,f=Math.cos(u),h=Math.sin(u),d=Math.max(0,1-(n.sliding>.5?4.5:10.1)*r/Math.max(n.speed,.1)),v=n.vx;n.vx=(v*f-n.vz*h)*d,n.vz=(v*h+n.vz*f)*d;return}if(!n.grounded){const c=Math.exp(-.24*r);if(n.vx*=c,n.vz*=c,!(e||t))return;i=Math.max(i,n.speed*c)}const s=i*e-n.vx,o=i*t-n.vz,a=Math.hypot(s,o),l=n.grounded?e||t?n.vx*e+n.vz*t<0?93:64:78:21;a<=l*r?(n.vx=i*e,n.vz=i*t):(n.vx+=s*l*r/a,n.vz+=o*l*r/a)}function aM(n,e,t,i){n.x??=0,n.z??=0,n.yaw=e.yaw??n.yaw??0;const r=t.floor(n.x,n.z);if(n.y??=r,n.vx??=0,n.vz??=0,n.vy??=0,n.speed=Math.hypot(n.vx,n.vz),n.grounded??=n.y<=r+.001&&n.vy<=0,n.airJump??=!0,n.sliding??=0,n.slideCooldown??=0,n.coyote??=0,n.jumpBuffer??=0,n.slideBuffer??=0,n.wall??=0,n.wallTime??=0,n.thrust??=0,n.wallLock??=0,n.slam){const p=n.slam,T=Math.min(i,p.duration-p.t);p.t=Math.min(p.duration,p.t+T);const b=p.t/p.duration,S=n.y;return n.x+=n.vx*T,n.z+=n.vz*T,n.y=Math.max(t.floor(n.x,n.z),p.start+(p.y-p.start)*b+15.6*b*(1-b)),n.vy=(n.y-S)/i,n.landed=b>=1,n.landed&&Object.assign(n,{x:p.x,z:p.z,y:p.y,grounded:!0,speed:0,vx:0,vy:0,vz:0,airJump:!0}),n}if(e.slide&&(n.slideBuffer=.19),n.jumpKind="",n.landed=!1,e.jump&&(n.jumpBuffer=nM),!Number.isFinite(i)||i<=0)return n;const s=e.forward||0,o=e.right||0,a=Math.cos(n.yaw),l=Math.sin(n.yaw),c=Math.max(1,Math.hypot(s,o)),u=(a*o-l*s)/c,f=(-l*o-a*s)/c,h=e.pace??1,d=h*(e.sprint?q2:Y2)*(e.boost?J2:1)*(e.mobility??1),v=Math.min(i,.25),y=Math.ceil(v*120),_=v/y;for(let p=0;p<y;p++){if(n.grounded&&(n.coyote=tM,n.airJump=!0,n.wallTime=n.wallLock=n.thrust=0),n.wallLock=Math.max(0,n.wallLock-_),n.wall=!n.grounded&&!n.wallLock&&n.wallTime<1.24&&n.speed>4.9&&n.y-t.floor(n.x,n.z)>.37&&n.vy<3.4&&s>.28?sM(n,t):0,n.wall&&(n.wallTime+=_,n.vy=Math.max(n.vy,-.78),n.thrust=0),n.slideBuffer>0&&n.grounded&&!n.slideCooldown&&n.speed>=4*h){n.slideBuffer=0;const b=h*(e.boost?16.75:13.25),S=Math.min(b,n.speed+4.25)/n.speed;n.vx*=S,n.vz*=S,n.speed*=S,n.sliding=Q2,n.slideCooldown=eM}if(n.jumpBuffer>0)if(n.wall){const b=n.wall*6.5/n.speed,S=n.vx;n.vx+=n.vz*b,n.vz-=S*b,Xa(n,!1),n.wall=0,n.wallLock=.38,n.jumpKind="wall"}else n.grounded||n.coyote>0?Xa(n,!1):n.airJump&&(n.vy>=0||n.y-t.floor(n.x,n.z)>.25)&&Xa(n,!0);if(e.jumpHeld||(n.thrust=0),n.thrust>0&&(n.vy+=12*Math.min(_,n.thrust),n.thrust=Math.max(0,n.thrust-_)),n.sliding&&n.vx*u+n.vz*f<-n.speed*.66&&(n.sliding=0),n.wall){const b=Math.max(1,9.9*h/n.speed);n.vx*=b,n.vz*=b}else oM(n,u,f,d,_);rM(n,t,_),n.speed=Math.hypot(n.vx,n.vz);const T=t.floor(n.x,n.z);n.grounded&&n.y-T<=.26?(n.y=T,n.vy=0):(n.grounded=!1,n.y+=n.vy*_-.5*Ph*_*_,n.vy-=Ph*_,n.y<=T&&n.vy<=0&&(n.landed=!0,n.grounded=!0,n.airJump=!0,n.y=T,n.vy=0,n.jumpBuffer>0&&Xa(n,!1))),(!n.grounded||n.speed<3.2)&&(n.sliding=0),n.sliding=Math.max(0,n.sliding-_),n.slideCooldown=Math.max(0,n.slideCooldown-_),n.jumpBuffer=Math.max(0,n.jumpBuffer-_),n.slideBuffer=Math.max(0,n.slideBuffer-_),n.grounded&&(n.wall=0),n.coyote=Math.max(0,n.coyote-_)}return n}const st=[{name:"Cargo Dog",color:"#ff652b",power:"Express Delivery",info:"Run 35% faster for 4 seconds.",duration:4,cool:16},{name:"Andrew",color:"#48e3ff",power:"On My Card",info:"Throw a credit card for up to 67 damage.",duration:.6,cool:12},{name:"Roof Dog",color:"#ffcf48",power:"Skybound",info:"Launch into a giant leap. Jump again for a second boost.",duration:1.55,cool:12},{name:"Keston",color:"#b4f45c",power:"Stink attack",info:"Q drops a poison cloud. G throws a stink grenade.",duration:4.5,cool:16},{name:"Ava",color:"#ff739e",power:"Gravity Crush",info:"175 HP · Slow. Leap onto a rival and crush on landing.",duration:.9,cool:15,health:175,pace:.68,size:1.22}],bc=n=>st[n.hero]?.health??100,mi=n=>st[n.hero]?.size??1,qn=["Sky","Mint","Lilac","Gold","Dash","Kite","Flux"],$i=n=>n.y+mi(n)*(n.sliding>0?.89:1.59),Yd=n=>[...n].sort((e,t)=>t.score-e.score||e.deaths-t.deaths||e.id-t.id),jt=(n,e,t)=>Math.max(e,Math.min(t,n)),vs=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),xn=Math.sin,$t=Math.cos;function qd(n){const e=(t,i)=>Number.isFinite(t)?jt(t,-i,i):0;return{forward:e(n.forward,1),right:e(n.right,1),sprint:!!n.sprint,jump:!!n.jump,jumpHeld:!!n.jumpHeld,melee:!!n.melee,press:!!n.press,slide:!!n.slide,ability:!!n.ability,throwGas:!!n.throwGas,reload:!!n.reload,fire:!!n.fire,zoom:!!n.zoom,yaw:e(n.yaw,1e5),pitch:e(n.pitch,1.45)}}function Bu(n,e,t,i){const r=Sm(n,e,i);aM(n,{...r,pace:st[n.hero]?.pace??1,boost:n.hero===0&&n.active>0},t.world,i),n.pitch=e.pitch||0}const W0=.18,cM=32,Ul=30;function lM(n,e,t=0){const i=e.map(({id:g,hero:m})=>({id:g,hero:m,bot:!1}));for(let g=0;g<t;g++){const m=st.map((M,w)=>(w+(e[0]?.hero??0)+st.length-1)%st.length).find(M=>i.every(w=>w.hero!==M))??-1;i.push({id:4+g,hero:m>=0?m:g%st.length,bot:!0})}const r={players:i,clock:-3,winner:-1,events:[],time:0,clouds:[],orbs:[],cards:[]};let s=0;function o(g){g.safe=0,g.lastFire=r.clock,r.cards.push({id:++s,owner:g.id,release:r.clock+W0,distance:0,x:g.x,y:$i(g),z:g.z,dx:-xn(g.yaw)*$t(g.pitch),dy:xn(g.pitch),dz:-$t(g.yaw)*$t(g.pitch)})}function a(g){r.cards.length&&(r.cards=r.cards.filter(m=>{const M=i.find(x=>x.id===m.owner);if(!M)return!1;if(!m.distance){if(!M.hp)return!1;m.x=M.x,m.y=$i(M),m.z=M.z}if(r.clock<=m.release)return!0;const w=Math.min(Ul-m.distance,cM*Math.min(g,r.clock-m.release)),I=Math.ceil(w/.12);for(let x=0;x<I;x++){const R=m.x+m.dx*w/I,D=m.y+m.dy*w/I,k=m.z+m.dz*w/I,O=n.world.blocked(R,k)||D<=n.world.floor(R,k)||!n.world.clear(m.x,m.z,R,k);O||(m.x=R,m.y=D,m.z=k);const V=!O&&i.find(W=>W!==M&&W.hp>0&&!W.safe&&D>=W.y-.06&&D<=W.y+mi(W)*(W.sliding?1.18:1.93)&&(R-W.x)**2+(k-W.z)**2<=(.56*mi(W))**2&&n.world.clear(R,k,W.x,W.z));if(V||O){const W=V?Math.min(67,Math.max(0,V.hp-1)):0;return V&&(V.hp-=W,V.hurt=4.2),d("receipt",{id:m.owner,at:[m.x,m.y,m.z],target:V?V.id:null,damage:W}),!1}}return m.distance+=w,m.distance<Ul}))}function l(g,m,M,w){r.clouds.push({owner:g,id:++s,x:m,y:n.world.floor(m,M),z:M,r:w,ttl:4.5})}function c(g){const m=jt(12+g.pitch*10,4,19);let M=g.x,w=g.z;for(let I=.2;I<=m;I+=.2){const x=g.x-xn(g.yaw)*I,R=g.z-$t(g.yaw)*I;if(n.world.blocked(x,R))break;M=x,w=R}r.orbs.push({id:++s,owner:g.id,ex:M,ez:w,x:g.x,y:$i(g),z:g.z,sx:g.x,sy:$i(g),sz:g.z,f:0}),g.gasCool=11,g.safe=0,d("lob",{id:g.id})}function u(g){for(const m of r.orbs){m.f=Math.min(1,m.f+g/.7);const M=m.f;m.x=m.sx+(m.ex-m.sx)*M,m.z=m.sz+(m.ez-m.sz)*M,m.y=m.sy*(1-M)+n.world.floor(m.ex,m.ez)*M+10*M*(1-M),M>=1&&l(m.owner,m.ex,m.ez,4.4)}r.orbs=r.orbs.filter(m=>m.f<1),r.clouds=r.clouds.filter(m=>(m.ttl-=g)>0);for(const m of h()){if(m.safe>0)continue;const M=r.clouds.some(w=>w.owner!==m.id&&vs(w,m)<w.r&&Math.abs(w.y-m.y)<2.9&&n.world.clear(w.x,w.z,m.x,m.z));M&&(m.poison=2),m.poison>0&&(m.hurt=4.2,m.hp=Math.max(Math.min(1,m.hp),m.hp-g*(M?17:6)))}}let f=0;const h=()=>i.filter(g=>g.hp>0);function d(g,m){r.events.push({type:g,n:++f,...m})}function v(g){g.stage=Math.min(et.length-1,g.score),g.ammo=et[g.stage].capacity,g.reload=0,g.delay=0,g.burst=0,g.next=0,Object.assign(g,{ads:0,spin:0,bloom:0,kickX:0,kickY:0,shots:0,tap:0,sprintOut:0,swing:0,swap:0,running:!1})}function y(g,m){const M=h().filter(I=>I!==g),w=n.spawn(M);Object.assign(g,w,{y:n.world.floor(w.x,w.z),pitch:0,airJump:!0,sliding:0,speed:0,vx:0,vy:0,vz:0,grounded:!0,slideCooldown:0,slideBuffer:0,wall:0,wallTime:0,wallLock:0,thrust:0,held:!1,coyote:0,jumpBuffer:0,hp:bc(g),slam:null,dead:0,safe:m?0:1.65,active:0,hurt:0,poison:0,think:0,life:(g.life||0)+1,lastFire:-5}),v(g)}for(const g of i)Object.assign(g,{score:0,deaths:0,cool:0,gasCool:0}),y(g,!0);function _(g){const m=h().filter(I=>I!==g),M=I=>n.world.clear(g.x,g.z,I.x,I.z),w=I=>I.reduce((x,R)=>!x||vs(g,R)<vs(g,x)?R:x,null);return w(m.filter(M))||w(m)}const p=new Map;function T(g,m){let M=p.get(g.id);if(!M||g.think<=0||!M.target?.hp){const W=_(g),K=M&&M.target===W;M={target:W,dir:W?n.steer(g,W):{x:0,z:0},wait:K?M.wait:.54+Math.random()*.49},p.set(g.id,M),g.think=.155}if(g.think-=m,!M.target)return{yaw:g.yaw,pitch:0};const w=M.target,I=vs(g,w),x=et[g.stage],R=n.world.clear(g.x,g.z,w.x,w.z);let D=Math.atan2(-M.dir.x,-M.dir.z),k=0;const O=R&&I<x.range*.94,V=x.melee||x.cone&&I>6;if(O){const W=(x.melee?.17:.15+Math.random()*1.11)*(.66+Math.min(I*.021,.8));D=Math.atan2(g.x-w.x,g.z-w.z)+W*xn(8*r.clock+g.id*1.4)/Math.max(I,1),k=Math.atan2(w.y+mi(w)*(w.sliding?.56:1.14)-$i(g)+W*$t(r.clock*5.7),Math.max(I,.1)),M.wait-=m}else M.wait=Math.max(M.wait,.44);return{yaw:D,pitch:k,forward:V?I>1.09?1:0:O?I>Math.min(13,x.range*.45)?1:I<4?-.4:0:1,right:O&&!V?.61*xn(r.clock*1.7+g.id):0,sprint:!O||V,zoom:O&&!V&&I>9,fire:O&&M.wait<=0&&w.safe<=0,ability:g.hero===4?R&&I<9.8&&!w.safe&&M.wait<.2:g.hero===2?O&&g.grounded:g.hero===0?!O:g.hero===3?I<5:O&&!w.safe&&I<Ul,throwGas:g.hero===3&&O&&I<16&&I>7,jump:O&&Math.random()<m*.088,slide:!O&&Math.random()<m*.1}}function b(g,m,M,w){const I=-xn(m)*$t(M),x=xn(M),R=-$t(m)*$t(M),D=$i(g);let k=w,O=null,V=!1;for(const K of i){if(K===g||!K.hp||K.safe)continue;const ue=K.x-g.x,$=K.z-g.z,G=mi(K)*(K.sliding?1.12:1.86),q=ue*I+$*R+(K.y+G*.59-D)*x;if(q<-1||q>k+1)continue;const X=g.bot?0:Math.min(.085,.002*q);for(const[ae,fe]of[[.87,.274],[.58,.392],[.28,.37],[.09,.24]]){const Pe=K.y+G*ae-D,le=ue*I+Pe*x+$*R;if(le<0)continue;const z=(fe*mi(K)+X)**2-(ue-I*le)**2-(Pe-x*le)**2-($-R*le)**2;if(z<0)continue;const te=Math.max(0,le-Math.sqrt(z));te>k||!n.world.clear(g.x,g.z,K.x,K.z)||(k=te,O=K,V=ae>.8&&D+le*x>=K.y+G*.77)}}const W=Math.ceil(k*5);for(let K=1;K<=W;K++){const ue=k*K/W,$=g.x+I*ue,G=g.z+R*ue;if(n.world.blocked($,G)||D+x*ue<=n.world.floor($,G)){k=ue,O=null,V=!1;break}}return{victim:O,critical:V,dist:k,end:[g.x+k*I,D+k*x,g.z+k*R]}}function S(g,m){let M=null,w=m.range;for(const I of i){if(g===I||!I.hp||I.safe)continue;const x=I.x-g.x,R=I.z-g.z,D=I.y+mi(I)*(I.sliding?.72:1.25)-$i(g),k=Math.hypot(x,R,D),O=-(x*xn(g.yaw)+R*$t(g.yaw))*$t(g.pitch)+D*xn(g.pitch);k<=w&&(k<.83||O>k*.59)&&n.world.clear(g.x,g.z,I.x,I.z)&&(M=I,w=k)}return M}function E(g,m,M=!1){const w=g.stage,I=new Map,x=[],R=[],D=(O,V,W=!1)=>{O&&(W&&R.push(O.id),I.set(O,(I.get(O)||0)+V))};if(m.melee)D(S(g,m),m.damage),g.swing=m.delay;else{const O=g.shots*2.39996+g.id*1.7,V=td(g,m)*Math.sqrt((g.shots*.618034+.17)%1),W=g.yaw+g.kickX+$t(O)*V,K=g.pitch+g.kickY+xn(O)*V,ue=m.cone?9:1;for(let G=0;G<ue;G++){const q=m.cone*Math.sqrt(G/8)*(1-.23*g.ads),X=G*2.39996+O,{victim:ae,critical:fe,dist:Pe,end:le}=b(g,W+q*$t(X),K+q*xn(X),m.range);if(x.push(le),m.kind==="flux"){const z=Math.min(.27,Pe),te=le[0]+z*xn(W)*$t(K),ce=le[2]+z*$t(W)*$t(K);for(const Q of i){if(g===Q||!Q.hp||Q.safe)continue;const se=Math.hypot(Q.x-te,Q.y+.89-le[1],Q.z-ce);(Q===ae||se<4.6&&n.world.clear(te,ce,Q.x,Q.z))&&D(Q,Q===ae?m.damage:Math.round(119-22*se))}}else if(ae){const z=m.kind==="scope"?1:1-jt((Pe/m.range-.4)*.57,0,.34),te=fe&&!m.cone;D(ae,Math.round(m.damage*z*(te?1.5:1)),te)}}const $=m.kick*(1-.36*g.ads);g.kickY=Math.min(.085,g.kickY+$),g.kickX=jt(g.kickX+$*ed(m,m.capacity-g.ammo-1),-.027,.027),g.bloom=Math.min(.045,g.bloom+m.kick*.58+.002)}g.shots++,g.lastFire=r.clock,g.safe=0;const k=Array.from(I,([O,V])=>Math.ceil(Math.min(O.hp,V))).reduce((O,V)=>O+V,0);d("cast",{id:g.id,stage:w,at:[g.x,$i(g)-.25,g.z],ends:x,hit:[...I.keys()].map(O=>O.id),critical:R.length>0,amount:k,side:M}),C(g,I,w,M,R)}function C(g,m,M,w,I,x=!1){let R=!1;for(const[D,k]of m){if(D.hp=Math.max(0,D.hp-k),D.hurt=3.1,D.hp>0)continue;D.dead=2.75,D.deaths++,D.active=0,D.slam=null,D.by=g.id;const O=w&&D.score>0;O&&(D.score--,v(D));const V=!x&&!w&&!R;if(d("point",{id:g.id,out:D.id,stage:M,earned:V,side:w,setback:O,crush:x,critical:I.includes(D.id)}),!!V){if(R=!0,g.score++,g.score===et.length){r.winner=g.id;return}v(g),g.swap=et[g.stage].draw}}}function L(g,m){const M=-xn(g.yaw),w=-$t(g.yaw);let I=7.5,x=1/0,R=g.x+M*I,D=g.z+w*I;for(const W of h()){if(W===g||W.safe||Math.abs(W.y-g.y)>2.8)continue;const K=W.x-g.x,ue=W.z-g.z,$=vs(g,W),G=Math.abs(K*w-ue*M);if($>10.5||K*M+ue*w<0||G>.8+$*.29||!n.world.clear(g.x,g.z,W.x,W.z))continue;const q=G+$*.095;q<x&&(x=q,R=W.x,D=W.z,I=$)}let k=g.x,O=g.z;const V=Math.max(1,Math.ceil(I/.09));for(let W=1;W<=V;W++){const K=g.x+(R-g.x)*W/V,ue=g.z+(D-g.z)*W/V;if(n.world.blocked(K,ue)||K>21&&ue<-216||Math.abs(n.world.floor(K,ue)-g.y)>2.8||!n.world.clear(g.x,g.z,K,ue))break;k=K,O=ue}Object.assign(g,{safe:0,ads:0,reload:0,sliding:0,slideBuffer:0,jumpBuffer:0,wall:0,airJump:!1,grounded:!1,thrust:0,running:!1,vy:16,vx:(k-g.x)/m.duration,vz:(O-g.z)/m.duration,slam:{x:k,z:O,y:n.world.floor(k,O),start:g.y,t:0,duration:m.duration}})}function U(g){g.slam=null,g.active=0;const m=new Map;for(const w of h()){const I=vs(g,w);g===w||w.safe||I>=3.6||Math.abs(w.y-g.y)>1.25||!n.world.clear(g.x,g.z,w.x,w.z)||m.set(w,I<=1.24?135:Math.ceil(75*(3.6-I)/2.36))}const M=Array.from(m,([w,I])=>Math.ceil(Math.min(I,w.hp))).reduce((w,I)=>w+I,0);d("slam",{id:g.id,at:[g.x,g.y,g.z],hit:[...m.keys()].map(w=>w.id),amount:M}),C(g,m,g.stage,!1,[],!0)}function A(g,m,M){const w=st[g.hero],I=et[g.stage];if(g.slam&&g.grounded&&U(g),m.ability&&!g.cool&&(g.hero!==4||g.grounded)&&(g.cool=w.cool,g.active=w.duration,g.hero===4&&L(g,w),g.hero===1&&o(g),g.hero===2&&Object.assign(g,{vy:15.6,grounded:!1,airJump:!0,sliding:0,coyote:0,jumpBuffer:0,jumpKind:"launch"}),g.hero===3&&(l(g.id,g.x,g.z,5.8),g.safe=0),d("power",{id:g.id})),m.throwGas&&g.hero===3&&!g.gasCool&&c(g),g.slam){g.tap=0,g.burst=0;return}g.hurt||(g.hp=Math.min(bc(g),g.hp+M*31));const x=m.press||!m.explicitPress&&m.fire&&!g.held;if(g.held=!!m.fire,x&&(g.tap=Math.max(.135,g.sprintOut+.04,Math.min(I.delay+M,.2))),!(g.swap>0||g.swing>0)){if(m.melee&&!I.melee&&!g.burst){g.reload=0,g.tap=0,g.delay=Math.max(g.delay,uf.delay),E(g,uf,!0);return}if(g.reload>0){g.reload=Math.max(0,g.reload-M),g.reload<1e-7&&(g.reload=0,g.ammo=I.capacity);return}if(g.burst>0){g.next<=0&&(g.next=I.gap,g.burst--,g.ammo--,E(g,I));return}if(!I.melee&&(!g.ammo||m.reload&&g.ammo<I.capacity)){g.reload=I.refill,g.spin=0;return}m.melee&&I.melee&&(g.tap=.13),!(!(g.tap||m.fire&&(g.bot||I.auto))||g.delay>0||!I.melee&&g.sprintOut>0)&&(g.tap=0,I.melee||g.ammo--,g.delay=I.delay*(I.mode==="Ramp"?1-g.spin*.49:1),g.spin=Math.min(1,g.spin+.2),g.burst=Math.min(g.ammo,I.burst-1),g.next=I.gap,E(g,I))}}function P(g,m){if(!(r.winner>=0)){r.clock+=m,r.time++,r.clock>=0&&(u(m),a(m));for(const M of i){if(r.clock<0){g[M.id]&&(M.yaw=g[M.id].yaw,M.pitch=g[M.id].pitch);continue}for(const x of["safe","hurt","active","cool","delay","next","tap","swap","swing","gasCool","poison"])M[x]=M[x]-m<1e-7?0:M[x]-m;if(!M.hp){M.dead=Math.max(0,M.dead-m),M.dead||y(M,!1);continue}const w=M.bot?T(M,m):g[M.id]||{yaw:M.yaw,pitch:M.pitch},I=M.sliding>0;if(Bu(M,w,n,m),M.hero===1&&!M.bot&&(M.jumpKind==="thrust"?d("quip",{id:M.id,line:"up"}):!I&&M.sliding&&d("quip",{id:M.id,line:"down"})),A(M,w,m),r.winner>=0)break}}}return{state:r,tick:P,remove(g){const m=i.findIndex(M=>M.id===g);m>=0&&i.splice(m,1),r.cards=r.cards.filter(M=>M.owner!==g),i.length===1&&r.winner<0&&(r.winner=i[0].id)}}}function uM(){const n=document.createElement("canvas");n.width=512,n.height=320;const e=n.getContext("2d");e.beginPath(),e.roundRect(5,5,502,310,29),e.clip();const t=e.createLinearGradient(0,0,400,320);t.addColorStop(0,"#174461"),t.addColorStop(.58,"#041528"),t.addColorStop(1,"#0c496b"),e.fillStyle=t,e.fillRect(0,0,512,320),e.lineWidth=14,e.strokeStyle="#66f6ff",e.stroke();for(const[s,o,a]of[[308,54,"#0090bb"],[352,15,"#45f6ff"],[374,6,"#cefaff"]])e.fillStyle=a,e.beginPath(),e.moveTo(15,s),e.lineTo(520,s-190),e.lineTo(520,s-190+o),e.lineTo(15,s+o),e.fill();const i=e.createLinearGradient(62,125,154,192);i.addColorStop(0,"#fff4bd"),i.addColorStop(.5,"#edb852"),i.addColorStop(1,"#fef8c5"),e.fillStyle=i,e.beginPath(),e.roundRect(57,115,100,76,14),e.fill(),e.beginPath(),e.roundRect(87,131,38,44,8),e.moveTo(57,153),e.lineTo(87,153),e.moveTo(125,153),e.lineTo(157,153),e.moveTo(69,116),e.lineTo(89,134),e.moveTo(124,172),e.lineTo(144,191),e.lineWidth=3,e.strokeStyle="#966736",e.stroke(),e.beginPath(),e.arc(435,69,28,Math.PI,Math.PI*2),e.fill(),e.fillRect(400,74,70,6),e.fillRect(410,85,50,5);const r=new Nc(n);return r.colorSpace=Yt,r}function fM(n,e){const t=uM(),i=new Oi({map:t,side:hn,transparent:!0,alphaTest:.2}),r=new ri(1,.625),s=y=>{const _=new vt(r,i);return _.visible=!1,y.add(_),_},o=s(e),a=new Sd({color:6486783,transparent:!0,opacity:.8,depthWrite:!1}),l=[];function c(){const y=new ag(new Qe().setAttribute("position",new Ht(new Float32Array(30),3)),a);return y.frustumCulled=!1,n.add(y),{mesh:s(n),trail:y}}const u=new H,f=new H,h=new H(0,0,-1);function d(y,_,p){const b=st[1].duration-_.active;if(o.visible=_.hp>0&&_.hero===1&&b<W0,o.visible){const E=jt(b/W0,0,1),C=1-(1-E)**2,L=Math.min(1,p*.94);o.position.set((-.31+.25*C)*L,-.28+.24*C,-.62-.38*E*E*E),o.rotation.set(-.22+.28*C,.33-.38*C,.48-E*1.2),o.scale.setScalar(.21*L)}let S=0;for(const E of y.cards){if(!E.distance)continue;S===l.length&&l.push(c());const{mesh:C,trail:L}=l[S++],U=E.distance;u.set(E.dx,E.dy,E.dz),f.set(E.dz,-.48,-E.dx).multiplyScalar(.26),C.visible=L.visible=!0,C.position.set(E.x,E.y,E.z).addScaledVector(f,Math.max(0,1-U/4)),C.quaternion.setFromUnitVectors(h,u),C.rotateZ(-.64-U*.72),C.rotateY(.44*Math.sin(U*.67)),C.scale.setScalar(.24+.35*Math.min(1,U/5));const A=L.geometry.attributes.position,P=Math.max(.01,Math.min(U-.12,3.6));for(let g=0;g<10;g++){const m=P*g/9,M=U-m,w=.135*Math.sin(Math.PI*g/10);A.setXYZ(g,C.position.x-E.dx*m+w*Math.sin(M*1.6),C.position.y-E.dy*m+w*Math.cos(M*1.6),C.position.z-E.dz*m+w*Math.cos(M*1.6))}A.needsUpdate=!0}for(let E=S;E<l.length;E++)l[E].mesh.visible=l[E].trail.visible=!1}function v(){e.remove(o);for(const{mesh:y,trail:_}of l)n.remove(y,_),_.geometry.dispose();r.dispose(),t.dispose(),i.dispose(),a.dispose()}return{frame:d,dispose:v}}const{cos:ic,sin:ui,PI:Jd}=Math,Sc=(...n)=>new H(...n),hM=Jd*2,Nl=n=>Math.max(0,Math.min(1,n)),dM=Sc(0,1,0),li=15770677,on=16763224,ji=16768137,_o=16771257,vo=13333279,Ih=12345371,pM=8996121,mM=5714462,xs=1515049,br=725275,ys=3426395,gM=4675695,_M=16413824,Dn=16761664,kl=16776172,vM=16772497;let Dh;function xM(){const n=[],e=[],t=[],i=[],r=[],s=[],o=[];function a(E,C,L,U,A){const P=new ea;return P.name=E,P.position.set(L,U,A),C&&C.add(P),P.userData.slot=o.length,o.push(P),P}function l(E,C,L,U,A){A&&C.applyQuaternion(A.isQuaternion?A:new At().setFromEuler(new Ot(...A))),C.translate(...U),C.getAttribute("normal")||C.computeVertexNormals();const P=C.getAttribute("position"),g=C.getAttribute("normal"),m=new Le(L),M=n.length/3;for(let w=0;w<P.count;w++)n.push(P.getX(w),P.getY(w),P.getZ(w)),e.push(g.getX(w),g.getY(w),g.getZ(w)),t.push(m.r,m.g,m.b),i.push(E.userData.slot,0,0,0),r.push(1,0,0,0);for(let w=0;w<(C.index?.count??P.count);w++)s.push(M+(C.index?C.index.getX(w):w));C.dispose()}function c(E,C,L,U,A,P,g,m,M,w=12){l(E,new hr(1,w,Math.max(5,Math.round(w*.64))).scale(P,g,m),C,[L,U,A],M)}function u(E,C,L,U,A,P=A,g=10){const m=Sc(...L),M=Sc(...U),w=M.clone().sub(m);l(E,new ii(P,A,w.length(),g),C,m.lerp(M,.5).toArray(),new At().setFromUnitVectors(dM,w.normalize()))}function f(E,C,L,U,A){u(E,C,[0,L-A/2,0],[0,L+A/2,0],U,U,14)}function h(E,C,L,U,A){u(E,C,L,U,A,.002,6)}function d(E,C,L,U=16){const A=[],P=[];L.forEach(([M,w,I,x=0],R)=>{for(let D=0;D<U;D++){const k=hM*D/U;if(A.push(w*ui(k),M,I*ic(k)+x),R){const O=(R-1)*U+D,V=(R-1)*U+(D+1)%U;P.push(O,V,O+U,O+U,V,V+U)}}});const g=(L.length-1)*U;for(let M=1;M<U-1;M++)P.push(0,M+1,M,g,g+M,g+M+1);const m=new Qe;m.setAttribute("position",new Ae(A,3)),m.setIndex(P),m.computeVertexNormals(),l(E,m,C,[0,0,0])}const v=a("hips",null,0,.841,0),y=a("chest",v,0,.071,0),_=a("head",y,0,.735,.035),p=a("tail",v,0,.013,-.131),T=a("tailtip",p,0,.035,-.245);c(v,br,0,0,0,.225,.151,.154),f(v,xs,.059,.186,.092),c(v,Dn,0,.057,.156,.083,.044,.019),c(v,br,0,.057,.171,.057,.028,.008),c(p,li,0,.019,-.138,.062,.073,.164,[-.17,0,0]),c(T,on,0,.079,-.107,.067,.087,.15,[.58,0,0]),h(T,ji,[0,.123,-.166],[0,.249,-.229],.063);for(let E=0;E<5;E++)h(T,E%2?li:on,[0,.029+E*.022,-.035-E*.033],[0,-.081+E*.041,-.084-E*.04],.038);d(y,xs,[[-.04,.166,.121],[.094,.172,.124],[.19,.209,.141],[.334,.288,.168,.013],[.439,.293,.145],[.5,.191,.119]]);for(let E=0;E<3;E++){const C=.158+E*.014;c(y,E===2?ys:br,0,.103+E*.057,.129+E*.008,C,.042,.029)}for(const E of[-1,1]){const C=E;c(y,2831684,C*.133,.339,.112,.154,.112,.092,[0,-C*.215,C*.1]),u(y,Dn,[C*.182,.063,.021],[C*.255,.282,.084],.013,.02),u(y,15903785,[C*.192,.478,.114],[C*.271,.329,.111],.028,.015),u(y,Dn,[C*.258,.336,.168],[C*.153,.283,.203],.013,.012),u(y,Dn,[C*.153,.283,.203],[C*.079,.266,.189],.012,.011),u(y,br,[C*.193,.471,.117],[C*.105,.329,.204],.027),u(y,ys,[C*.18,.485,-.091],[C*.19,.207,-.123],.044,.027),u(y,Dn,[C*.18,.471,-.122],[C*.187,.227,-.151],.01)}c(y,on,0,.494,.018,.209,.154,.149),c(y,_o,0,.465,.134,.152,.13,.072);for(let E=-3;E<=3;E++){const C=E*.046;h(y,Math.abs(E)>1?ji:_o,[C,.465,.156],[C*1.25,.291+.041*Math.abs(E),.211-.011*Math.abs(E)],.045)}c(y,10176808,0,.502,.051,.184,.05,.163),u(y,Dn,[0,.413,.19],[0,.413,.229],.053,.053,7),u(y,xs,[0,.413,.224],[0,.413,.232],.039,.038,7),c(y,Dn,0,.404,.236,.019,.013,.005,null,8);for(let E=-1;E<=1;E++)c(y,vM,E*.018,.423-.005*Math.abs(E),.236,.006,.009,.004,null,8);c(_,li,0,-.014,0,.208,.216,.185,null,24),c(_,on,0,.044,.043,.204,.17,.157,null,20),c(_,ji,0,-.048,.107,.175,.118,.103,null,18),c(_,_o,0,-.141,.158,.134,.082,.112,null,17),c(_,5054756,0,-.118,.199,.139,.074,.104,null,18),c(_,_M,0,-.175,.273,.059,.061,.039,[-.27,0,0],15),u(_,12536923,[0,-.156,.312],[0,-.206,.304],.0032,.0018,6),c(_,ji,0,-.01,.176,.075,.105,.081);for(const E of[-1,1]){c(_,on,E*.128,-.056,.089,.085,.112,.087,[0,0,E*.41]);for(let L=0;L<3;L++)h(_,L===1?ji:on,[E*.151,-.062-L*.034,.061],[E*(.23-L*.017),-.118-L*.046,.071],.041);const C=a("ear"+E,_,E*.168,.118,-.016);c(C,vo,E*.045,-.084,.012,.071,.131,.092,[.08,0,E*.36],16),c(C,Ih,E*.068,-.151,.024,.069,.139,.089,[.146,0,-E*.057],16),c(C,vo,E*.068,-.174,.063,.061,.097,.059,[.11,0,-E*.163]);for(let L=0;L<3;L++){const U=L-1;h(C,U===0?vo:Ih,[E*(.063+U*.019),-.185,.053-U*.034],[E*(.082+U*.038),-.292+.021*U,.04-U*.041],.032)}c(_,pM,E*.091,.041,.173,.048,.056,.025,[0,E*.324,-E*.139],16),c(_,_o,E*.091,.036,.18,.044,.05,.023,[0,E*.31,-E*.138],16),c(_,mM,E*.087,.036,.194,.034,.045,.019,[0,E*.29,0],18),c(_,br,E*.085,.038,.2,.026,.036,.018,[0,E*.32,0],16),c(_,kl,E*.086-.007,.054,.217,.0104,.0124,.006,null,9),c(_,kl,E*.089+.006,.025,.217,.004,.004,.002,null,7),c(_,vo,E*.092,.118,.157,.05,.016,.014,[0,E*.375,E*.183]),c(_,_o,E*.054,-.074,.231,.089,.067,.084,[0,-E*.08,-E*.211],18);for(let L=0;L<3;L++)c(_,13867096,E*(.073+L*.015),-.083+.018*(L%2),.307-.008*L,.0042,.0042,.003,null,7)}c(_,2629152,0,-.021,.291,.072,.048,.041,null,18),c(_,4273717,0,-.007,.305,.061,.027,.027,null,16);for(const E of[-1,1])c(_,1052179,E*.039,-.027,.321,.014,.012,.009,[0,0,E*.35]);c(_,9339257,-.018,.005,.33,.017,.006,.004,null,8);for(let E=-2;E<=2;E++){const C=.265-.016*Math.abs(E);h(_,E%2?ji:on,[E*.044,.163,.026],[E*.045-.039,C,.005],.05)}h(_,on,[.012,.199,.026],[.083,.263,-.014],.035);for(const E of[-1,1]){const C=a("arm"+E,y,E*.292,.393,.011);c(C,li,E*.048,-.037,.003,.151,.154,.153,[0,0,E*.28],16),c(C,on,E*.067,-.04,.039,.126,.137,.124,[0,0,E*.33],16),c(C,vo,E*.061,-.176,-.056,.108,.175,.097,[.16,0,E*.1]),c(C,li,E*.073,-.192,.029,.119,.181,.117,[-.099,0,E*.05],16),c(C,on,E*.056,-.195,.069,.094,.139,.103,[.03,0,E*.05],16);for(let m=0;m<3;m++)h(C,m%2?li:on,[E*.144,-.077-m*.04,.011],[E*.211,-.155-m*.042,.021-m*.024],.043);const L=a("elbow"+E,C,E*.073,-.334,.01);c(L,li,0,.006,0,.088,.102,.095),c(L,on,0,-.12,.021,.104,.168,.111,[.09,0,-E*.056],14);for(let m=0;m<3;m++)h(L,ji,[E*.068,-.047*m-.05,-.023],[E*.116,-.119-m*.036,-.071],.039);f(L,br,-.222,.096,.089),f(L,Dn,-.192,.098,.019),f(L,ys,-.235,.097,.027);const U=a("paw"+E,L,0,-.265,.012);c(U,li,0,-.047,.019,.08,.097,.084);for(let m=0;m<4;m++){const M=-.107-.008*ui(m*Jd/3),w=-.038+m*.04;c(U,ji,E*.008,M,w,.055,.046,.031,[0,0,E*.4],10)}c(U,on,-E*.048,-.061,.068,.042,.068,.044,[0,0,-E*.58]);const A=a("hip"+E,v,.115*E,-.01,0);c(A,ys,0,-.117,.008,.118,.176,.121,[0,0,E*.06]),u(A,xs,[0,-.046,0],[0,-.267,0],.131,.113,14),u(A,Dn,[E*.116,-.034,.047],[E*.107,-.272,.033],.019,.016),f(A,Dn,-.259,.118,.022),u(A,li,[0,-.261,0],[0,-.356,.013],.101,.083);const P=a("knee"+E,A,0,-.361,.012);c(P,on,0,-.018,.012,.089,.098,.087),c(P,li,0,-.144,-.033,.083,.158,.091,[-.12,0,0]),f(P,xs,-.233,.072,.187),f(P,Dn,-.149,.084,.032),f(P,ys,-.18,.082,.019);const g=a("foot"+E,P,0,-.345,-.015);c(g,xs,0,-.028,.041,.096,.091,.169),c(g,ys,0,-.041,.116,.099,.07,.132),c(g,br,0,-.075,.074,.107,.049,.185),c(g,Dn,0,-.083,.082,.109,.03,.191),c(g,gM,0,-.108,.085,.103,.018,.182);for(let m=0;m<3;m++)u(g,kl,[-.046,.038-.013*m,.058+m*.035],[.046,.034-.013*m,.063+m*.035],.0065,.0065,6)}const b=new Qe;b.setAttribute("position",new Ae(n,3)),b.setAttribute("normal",new Ae(e,3)),b.setAttribute("color",new Ae(t,3)),b.setAttribute("skinIndex",new qs(i,4)),b.setAttribute("skinWeight",new Ae(r,4)),b.setIndex(s);const S=new jr({vertexColors:!0,roughness:.69,metalness:.021});return{g:b,material:S,rig:v,order:o.map(E=>E.name),users:0}}function yM(){const n=Dh??=xM(),e=new Vt,t=n.rig.clone(),i=h=>t.getObjectByName(h),r=i("chest"),s=i("head"),o=i("tail"),a=i("tailtip"),l=[-1,1].map(h=>({s:h,ear:i("ear"+h),arm:i("arm"+h),elbow:i("elbow"+h),paw:i("paw"+h),hip:i("hip"+h),knee:i("knee"+h),foot:i("foot"+h)})),c=new Js(n.order.map(i),n.order.map(()=>new je)),u=new Uc(n.g,n.material);u.name="Golden retriever",u.add(t),u.bind(c,new je),u.boundingSphere=new zn(Sc(0,.923,0),1.42),u.castShadow=u.receiveShadow=!0,e.name="Roof Dog",e.add(u),n.users++;let f=!1;return e.userData.dispose=()=>{f||(f=!0,c.dispose(),e.remove(u),--n.users===0&&(n.g.dispose(),n.material.dispose(),Dh=void 0))},e.userData.update=(h,d=0,v=0,y=!1,_=0,p=!1)=>{const T=p?0:Nl(v),b=p?0:Nl(d)*(1-T),S=y&&!p?1:0,E=Nl(_),C=h*12.8,L=ui(h*2.53),U=ui(C),A=p?.11:b*.114*U;t.position.y=.84-.363*T-.057*S+b*(.026*U*U-.035),r.position.y=.071+.006*L,r.rotation.set(.038+.274*b-.424*T+.112*S,A,.042*b*ic(C)),s.rotation.set(-.057-.226*b+.326*T-.081*S+.024*L,-A*.88+.088*ui(h*1.26),p?.086*ui(h*1.74+.7):.029*U*b);const P=h*(p?5.24:7.78);o.rotation.set(.17+.18*L-.35*S,.641*ui(P),.16*ui(P+.51)),a.rotation.set(.185*L,.326*ui(P-.88),0);for(const{s:g,ear:m,arm:M,elbow:w,paw:I,hip:x,knee:R,foot:D}of l){const k=g*U*b;m.rotation.set(.15*b*ic(2*C+.49)+.2*S,g*.088*L,g*(.079+.09*L+.164*b*ui(C+.23)+.5*S));const O=T*(g>0?1.37:1.53)+(1-T)*(S?g>0?1.09:.26:.122+.731*k),V=T*(g>0?.284:1.957)+(1-T)*(S?1.11:.222+.915*b*Math.max(0,-g*ic(C)));x.rotation.set(-O,g*.094,g*(.14+.051*T)),R.rotation.x=V,D.rotation.set((O-V)*.781-.09*b-.236*T,g*.051,0);const W=g>0?E:0;let K=p?g>0?.083:.28:.08+.811*k,ue=p?g>0?-1.203:-.68:-.447-.861*b;S&&(K=g>0?.671:-.23,ue=-.856);const $=p?.246+.018*L:.104+.038*b+.482*T+.67*S;M.rotation.set(K-.978*W+.31*T,g*(p?-.441:-.16),g*$),w.rotation.set(ue-.381*T-.074*L+.191*W,g*.106,-g*.214),I.rotation.set(-.154-.123*W,0,g*.056)}},e.userData.update(0),e}const{PI:MM,sin:Nt,cos:Yn,abs:Zd,sign:bM,pow:SM,max:EM}=Math,Kd=2*MM,Ts=(...n)=>new H(...n),an=(n=0,e=0,t=0)=>new Ot(e,t,n),xo=(n,e,t)=>n+(e-n)*t,ks=n=>Math.max(0,Math.min(1,n)),yn=15971727,Fl=14586993,TM=12876648,Lh=9653310,$a=5517608,ja=3481886,wM=7422511,CM=3750468,Sr=1316385,Er=2961465,yo=16184559,Mo=14474464,AM=16777215,Tr=11927346,Ol=16318379;let Uh;function pt(n,e=.87,t=16,i=0){const r=[],s=[],o=c=>bM(c)*SM(Zd(c),e);for(const[c,u,f,h=0,d=0]of n)for(let v=0;v<t;v++){const y=Kd*v/t,_=1+i*(Nt(y*9+c*4)+.5*Nt(y*14-c*7));r.push(d+u*o(Nt(y))*_,c,h+f*o(Yn(y))*_)}for(let c=1;c<n.length;c++)for(let u=0;u<t;u++){const f=(c-1)*t+u,h=(c-1)*t+(u+1)%t;s.push(f,h,h+t,f,h+t,f+t)}const a=(n.length-1)*t;for(let c=1;c<t-1;c++)s.push(0,c+1,c,a,a+c,a+c+1);const l=new Qe;return l.setAttribute("position",new Ae(r,3)),l.setIndex(s),l.computeVertexNormals(),l}function RM(){const n=[],e=[],t=[],i=[],r=[],s=[],o=[],a=[];let l;function c(m,M,w,I,x=0){const R=new ea;return R.name=m,R.position.set(w,I,x),M&&M.add(R),l=n.push(R)-1,R}function u(m,M,w=[0,0,0],I,x=0){I&&m.applyQuaternion(I.isQuaternion?I:new At().setFromEuler(I)),m.translate(...w);const R=m.attributes.position,D=m.attributes.normal,k=new Le(M),O=e.length/3;for(let V=0;V<R.count;V++)e.push(R.getX(V),R.getY(V),R.getZ(V)),t.push(D.getX(V),D.getY(V),D.getZ(V)),i.push(k.r,k.g,k.b),r.push(x),s.push(l,0,0,0),o.push(1,0,0,0);if(m.index)for(const V of m.index.array)a.push(O+V);else for(let V=0;V<R.count;V++)a.push(O+V)}function f(m,M,w,I,x,R,D,k,O=0,V=12){u(new hr(1,V,Math.round(V*.64)).scale(x,R,D),m,[M,w,I],k,O)}function h(m,M,w,I,x=I,R=0){const D=Ts(...M),k=Ts(...w),O=k.clone().sub(D);u(new ii(x,I,O.length(),8),m,D.lerp(k,.5).toArray(),new At().setFromUnitVectors(Ts(0,1,0),O.normalize()),R)}function d(m,M,w,I=0){const x=new Uu(M.map(R=>Ts(...R)));u(new Oc(x,Math.max(8,M.length*3),w,5),m,void 0,null,I)}const v=c("pelvis",null,0,.928);u(pt([[-.103,.149,.091],[-.042,.188,.117],[.045,.179,.111],[.072,.162,.107]]),Sr);const y=c("chest",v,0,.072),_=e.length/3;u(pt([[-.132,.225,.155],[-.11,.226,.155],[-.034,.216,.15],[.095,.189,.123],[.23,.19,.131],[.312,.213,.14],[.39,.219,.129],[.435,.208,.109],[.475,.145,.098],[.499,.093,.083]],.8,36,.015),yo),u(pt([[-.126,.226,.156],[-.122,.227,.157]],.8,36,.015),Mo);const p=e.length/3;u(pt([[.44,.08,.072],[.509,.076,.072],[.58,.063,.068],[.68,.067,.065]]),Fl),u(pt([[.47,.126,.1],[.486,.114,.098],[.507,.084,.08]],1,24),Mo),u(pt([[.477,.119,.101],[.486,.114,.099],[.509,.086,.079]],1,24),yo);const T=1595973,b=14240049,S=16103248;f(b,.002,.309,.143,.056,.055,.005,null,.11,24),f(S,.002,.309,.148,.042,.042,.003,null,.1,20);const E=[[-.048,.235,.145],[-.053,.265,.15],[-.006,.272,.153],[.053,.295,.154],[.054,.339,.153],[.014,.357,.154],[-.029,.335,.154],[-.035,.307,.154]];d(1587254,E,.014),d(T,E.map(([m,M,w])=>[m,M,w+.005]),.011);for(let m=0;m<9;m++){const M=-.75+m*.39;h(m%2?b:S,[.012+.05*Yn(M),.318+.042*Nt(M),.151],[.012+.066*Yn(M+.1),.318+.06*Nt(M+.1),.15],.008,5e-4)}f(T,-.041,.308,.16,.026,.012,.009,an(.28)),f(Ol,-.047,.314,.169,.004,.003,.002,null,.7,7),h(S,[-.028,.309,.163],[-.039,.341,.162],.004,7e-4),h(b,[-.058,.301,.161],[-.072,.287,.161],.003,6e-4);for(const m of[-1,1]){for(let M=0;M<3;M++)h(M===1?T:2109996,[m*.074,.298+M*.008,.14],[m*(M===1?.144:.126),.298+M*.008,.12],.0026,.002);f(b,m*.093,.335,.137,.004,.004,.003)}for(let m=0;m<3;m++)u(new Vr(.016,.004,5,16),m===1?b:T,[(m-1)*.023,.387-.02*(m%2),-.134]);c("head",y,0,.698,.007),u(pt([[-.158,.027,.04,.058],[-.147,.051,.066,.042],[-.116,.082,.089,.024],[-.076,.097,.107,.01],[-.018,.113,.119,.003],[.033,.114,.123],[.089,.109,.112],[.125,.084,.094],[.142,.036,.041]],.86,28),yn),f(ja,0,.036,-.042,.12,.113,.103,null,0,18);for(const m of[-1,1]){f(Fl,m*.111,-.029,-.004,.022,.037,.021,an(-m*.17)),f(TM,m*.123,-.029,.009,.011,.024,.008,an(-m*.24)),f(yn,m*.12,-.037,.016,.007,.012,.005);for(let w=0;w<4;w++)f(w%2?ja:$a,m*(.107-w*.008),.032-w*.012,.022-w*.033,.02,.05,.027,an(m*.17,-.18));const M=m*.31;f(13271395,m*.047,.002,.113,.034,.017,.006,an(m*.02,0,M)),f(16772576,m*.047,.001,.118,.029,.012,.006,an(m*.03,0,M)),f(4609624,m*.045,.002,.122,.0115,.012,.005,an(0,0,M)),f(2300962,m*.045,.003,.126,.0076,.009,.003,an(0,0,M)),f(AM,m*.045-.003,.007,.129,.0028,.0028,.0018,null,.8,8),d(ja,[[m*.018,.004,.125],[m*.046,.013,.124],[m*.075,.003,.112]],.0023),d($a,[[m*.019,.026,.123],[m*.046,.035,.119],[m*.076,.029,.105]],.0058),h($a,[m*.076,.029,.105],[m*.086,.021,.096],.0055,.001),f(Fl,m*.013,-.046,.125,.012,.008,.008),f(Lh,m*.012,-.049,.132,.005,.002,.002),f(12024152,m*.022,-.0675,.118,.024,.006,.004,an(-m*.23,0,m*.19)),d(Lh,[[0,-.081,.119],[m*.021,-.08,.118],[m*.038,-.076,.113]],.002);for(let w=0;w<5;w++)h(10053449,[m*(.006+w*.0067),-.063-w*.0018,.121-w*9e-4],[m*(.012+w*.007),-.071-w*.0018,.121-w*.0011],.0013,5e-4)}f(13732469,0,-.086,.115,.026,.005,.004),u(pt([[-.05,.012,.008,.13],[-.043,.017,.014,.132],[-.029,.011,.021,.122],[.011,.008,.01,.119]],.89,14),yn);for(let m=0;m<11;m++){const M=(m-5)*.019;f([$a,ja,wM][m%3],M,.053+.004*Nt(m*2),.115-M*M*5.75,.015,.021+.006*Yn(m*3),.011,an(.55*Yn(m*.5),-.12,M*5))}u(pt([[.045,.127,.139,-.01],[.059,.128,.14,-.01],[.118,.12,.136,-.007],[.159,.095,.108,-.01],[.178,.055,.073,-.014],[.186,.014,.02,-.01]],.92,26),CM),u(pt([[.045,.128,.14,-.01],[.052,.129,.141,-.01]],.92,26),Er),f(Er,0,.187,-.011,.015,.007,.015);for(let m=0;m<6;m++){const M=Kd*m/6;d(5263451,[[0,.186,-.01],[.093*Nt(M),.159,.11*Yn(M)-.01],[.121*Nt(M),.118,.137*Yn(M)-.007],[.129*Nt(M),.049,.141*Yn(M)-.01]],.0016)}const C=new fr(2,2,2,28,1,6),L=C.attributes.position;for(let m=0;m<L.count;m++){const M=L.getX(m),w=L.getY(m),I=(L.getZ(m)+1)*.5;L.setXYZ(m,M*(.127-.008*I),.074-.041*M*M-.013*I+w*.005,.048+I*(.177-.09*M**4))}C.computeVertexNormals(),u(C,Er),d(6908532,Array.from({length:17},(m,M)=>{const w=M/8-1;return[.119*w,.06-.041*w*w,.225-.09*w**4]}),.002);for(let m=0;m<3;m++){const M=.023+.014*m,w=.089+.004*m;h(14894395,[M-.005,w,.131-M*M*4],[M+.004,w+.014,.13-M*M*4],.0026,.0035,.13),h(13116967,[M+.004,w+.014,.13-M*M*4],[M+.013,w-.001,.128-M*M*4],.003,.002,.13)}for(const m of[-1,1]){const M=c("arm"+m,y,m*.224,.39);u(pt([[-.304,.054,.056],[-.227,.058,.062],[-.159,.068,.066],[-.094,.066,.062]]),yn),u(pt([[-.225,.093,.103],[-.203,.095,.106],[-.108,.088,.102],[-.029,.095,.109],[.033,.078,.083,0,-m*.021],[.064,.041,.071,0,-m*.043]],.94,24,.023),yo),u(pt([[-.219,.094,.104],[-.215,.095,.105]],.94,24,.023),Mo);const w=c("elbow"+m,M,0,-.302);f(yn,0,0,0,.055,.06,.057),u(pt([[-.258,.034,.036],[-.215,.037,.042],[-.14,.047,.05],[-.069,.057,.061,.005],[-.017,.053,.054]]),yn),m>0&&(u(pt([[-.249,.041,.046],[-.212,.044,.047]]),Sr),u(pt([[-.237,.043,.048],[-.228,.045,.049]]),Tr,void 0,null,.84),f(Er,.04,-.23,0,.012,.031,.027),f(Tr,.05,-.23,0,.006,.018,.016,null,.95)),c("hand"+m,w,0,-.249),f(yn,0,-.048,0,.032,.067,.051);for(let R=0;R<4;R++){const D=.034-R*.022,k=.037+(R===1?.009:R===3?-.009:0);f(yn,-m*.004,-.092,D,.012,k,.013,an(-m*.21)),f(yn,-m*.026,-.087-k,D,.012,.026,.011,an(-m*1.1))}f(yn,-m*.029,-.051,.045,.018,.044,.021,an(-m*.63));const I=c("hip"+m,v,m*.101,-.012);if(u(pt([[-.406,.064,.071],[-.334,.073,.079],[-.226,.084,.086]]),yn),u(pt([[-.302,.097,.119],[-.269,.1,.123],[-.143,.101,.123],[-.056,.103,.114],[.024,.09,.1]],.81,24,.021),Sr),u(pt([[-.297,.098,.12],[-.29,.099,.121]],.81,24,.021),Er),d(Er,[[m*.082,0,.057],[m*.102,-.104,.041],[m*.102,-.287,.033]],.004),m>0)for(let R=0;R<3;R++)h(R===1?Tr:Mo,[.031+.014*R,-.266,.118-.004*R],[.048+.014*R,-.236,.114-.006*R],.004);const x=c("knee"+m,I,0,-.407);f(yn,0,0,0,.065,.071,.072),u(pt([[-.389,.042,.05],[-.263,.046,.053,-.006],[-.155,.063,.07,-.011],[-.105,.068,.074,-.012],[-.031,.062,.065]]),yn),u(pt([[-.386,.049,.053],[-.243,.056,.062,-.005],[-.228,.054,.061,-.005]]),yo);for(let R=0;R<2;R++)u(pt([[-.263-R*.013,.057,.063,-.005],[-.257-R*.013,.057,.063,-.005]]),Sr);c("shoe"+m,x,0,-.39),u(pt([[-.115,.077,.147,.064],[-.105,.082,.157,.064],[-.086,.084,.158,.064]],.64),Sr),u(pt([[-.103,.083,.159,.064],[-.076,.085,.159,.064],[-.064,.08,.147,.057]],.61),yo),u(pt([[-.074,.079,.151,.059],[-.042,.077,.142,.054],[-.019,.07,.11,.022],[.013,.064,.076,-.006],[.026,.055,.06,-.006]],.69),Er),f(Sr,0,-.046,.137,.074,.037,.071);for(let R=0;R<4;R++)h(Mo,[-.046,-.006-.008*R,.063+R*.02],[.046,-.006-.008*R,.065+R*.02],.004);h(Tr,[m*.08,-.058,.074],[m*.066,-.008,-.049],.006,.01,.53),h(Sr,[-.034,-.046,-.086],[.034,-.046,-.086],.014)}c("core",v.getObjectByName("hand1"),-.116,-.104,0),f(Tr,0,0,0,.081,.081,.081,null,.64,16),f(Ol,0,.018,.013,.075,.074,.075,null,.99,16);for(let m=0;m<3;m++)u(new Vr(.105+m*.012,.0045,5,24,4.46),m===1?Ol:Tr,void 0,an(m*1.29,.3+m*.79,.2),1);for(let m=0;m<7;m++)f(Tr,.133*Nt(m),.138*Yn(m),.056*Nt(m*4),.009,.009,.009,null,1,6);v.updateMatrixWorld(!0);const U=n.map(m=>m.getWorldPosition(Ts())),A=[-1,1].map(m=>n.findIndex(M=>M.name==="hip"+m));for(let m=0;m<e.length/3;m++){const M=m*3,w=m*4,I=U[s[w]];if(m>=_&&m<p){const x=e[M],R=e[M+1],D=ks((.09-R)/.12),k=D*ks((-.01-R)/.09)*ks(Zd(x)*22);s[w+1]=0,s[w+2]=A[+(x>0)],o[w]=1-D,o[w+1]=D-k,o[w+2]=k}e[M]+=I.x,e[M+1]+=I.y,e[M+2]+=I.z}const P=new Qe;P.setAttribute("position",new Ae(e,3)),P.setAttribute("normal",new Ae(t,3)),P.setAttribute("color",new Ae(i,3)),P.setAttribute("glow",new Ae(r,1)),P.setAttribute("skinIndex",new qs(s,4)),P.setAttribute("skinWeight",new Ae(o,4)),P.setIndex(a);const g=new jr({vertexColors:!0,roughness:.81});return g.onBeforeCompile=m=>{m.vertexShader=`attribute float glow; varying float lum;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 lum=glow;`),m.fragmentShader=`varying float lum;
`+m.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,diffuseColor.rgb,lum);
#include <opaque_fragment>`)},{geo:P,mat:g,rig:v,order:n.map(m=>m.name),uses:0}}function PM(){const n=new Gg,e=new ri(1,1);n.setIndex(e.index),n.setAttribute("position",e.attributes.position),n.setAttribute("uv",e.attributes.uv);const t=13;n.instanceCount=t,n.setAttribute("seed",new Ho(Float32Array.from({length:t},(s,o)=>o/t),1));const i=new dn({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:{value:0},charge:{value:0}},vertexShader:`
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
      }`}),r=new vt(n,i);return r.frustumCulled=!1,r}function IM(){const n=Uh??=RM();n.uses++;const e=new Vt;e.name="Keston";const t=n.rig.clone(),i=d=>t.getObjectByName(d),r=n.order.map(i);t.updateMatrixWorld(!0);const s=new Js(r),o=new Uc(n.geo,n.mat);o.name="Keston",o.add(t),o.bind(s,new je),o.boundingSphere=new zn(Ts(0,.94,0),1.45),o.castShadow=o.receiveShadow=!0,e.add(o);const a=i("chest"),l=i("head"),c=i("core"),u=PM();c.add(u);const f=[-1,1].map(d=>({s:d,arm:i("arm"+d),elbow:i("elbow"+d),hand:i("hand"+d),hip:i("hip"+d),knee:i("knee"+d),shoe:i("shoe"+d)}));let h=!1;return e.userData.dispose=()=>{h||(h=!0,s.dispose(),u.geometry.dispose(),u.material.dispose(),--n.uses===0&&(n.geo.dispose(),n.mat.dispose(),Uh=null),e.clear())},e.userData.update=(d,v=0,y=0,_=!1,p=0,T=!1)=>{const b=T?0:ks(y),S=T?0:ks(v)*(1-b),E=!T&&_,C=ks(p),L=d*11.7+.72,U=Nt(d*2.3);t.position.y=.928-.031*S+.012*Nt(L)**2*S-.415*b-(E?.076:0);const A=T?-.24+.038*Nt(d):.14*Nt(L)*S;a.position.y=.072+U*.006,a.rotation.set(.019+S*.287-b*.408+(E?.154:0),A,T?.028:-.04*Yn(L)*S),l.rotation.set(-.01-S*.212+b*.34-.026*U,-A*.91+.056*Nt(d*1.35),T?-.07+.037*Nt(d*1.4):0);for(const{s:g,arm:m,elbow:M,hand:w,hip:I,knee:x,shoe:R}of f){const D=g*Nt(L)*S;let k=.1+.62*D,O=.21+.84*S*EM(0,-g*Yn(L));T&&(k=g>0?.22:.02,O=g>0?.18:.1),E&&(k=g>0?1.09:.18,O=g>0?.95:1.07),k=xo(k,g>0?1.31:1.5,b),O=xo(O,g>0?.28:1.9,b),I.rotation.set(-k,g*.1,g*(T?.155:.073+b*.067)),x.rotation.x=O,R.rotation.set((k-O)*.88-.12*S-(g>0?.53:.15)*b,g*.061,0);let V=.136+D*.86,W=-.27-S*.92,K=.144;T&&(V=g>0?-.22+.052*U:.21,W=g>0?-1.72-.082*U:-.48,K=g>0?.41:.14),E&&(V=g>0?.83:-.35,W=-.79,K=.85),m.rotation.set(xo(V,.2,b)-C*.34,g*(T?.34:-.09),g*xo(K,.56,b)),M.rotation.set(xo(W,-1.03,b)-C*.48,g*.07,-g*.064),w.rotation.set(g>0&&T?.18:.1,g>0?1.43:0,g>0&&T?.06:g*.12)}const P=(T?.99+.045*U:.27)+C*.67;c.position.set(-.025-P*(.108+.016*U),-.09-.021*P,-.013),c.scale.setScalar(P),c.rotation.set(d*.84,d*1.39,d*1.07),u.material.uniforms.time.value=d,u.material.uniforms.charge.value=P,u.visible=P>.29},e.userData.update(0),e}function DM(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new Qe;let c=0;for(let u=0;u<n.length;++u){const f=n[u];let h=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(f.attributes[d]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in f.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(e){let d;if(t)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(t){let u=0;const f=[];for(let h=0;h<n.length;++h){const d=n[h].index;for(let v=0;v<d.count;++v)f.push(d.getX(v)+u);u+=n[h].attributes.position.count}l.setIndex(f)}for(const u in s){const f=Nh(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(const u in o){const f=o[u][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<f;++h){const d=[];for(let y=0;y<o[u].length;++y)d.push(o[u][y][h]);const v=Nh(d);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(v)}}return l}function Nh(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const o=new e(s),a=new Ht(o,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const f=l/t;for(let h=0,d=u.count;h<d;h++)for(let v=0;v<t;v++){const y=u.getComponent(h,v);a.setComponent(h+f,v,y)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}function LM(){const n=new Vt,e=new Map,t=1841444,i=3156023,r=15245436,s=13072482,o=16170391,a=1052440,l=6313317,c=16725630,u=16775406,f=12814148,h=15644264,d=new jr({vertexColors:!0,roughness:.79});function v(g,m,M,w,I){const x=new Vt;return x.name=m,x.position.set(M,w,I),g.add(x),e.set(x,[]),x}function y(g,m,M,w,I,x,R=0,D=0,k=0){m.rotateX(R).rotateY(D).rotateZ(k).translate(w,I,x);const O=new Le(M),V=new Float32Array(m.attributes.position.count*3);for(let W=0;W<V.length;W+=3)O.toArray(V,W);m.setAttribute("color",new Ht(V,3)),e.get(g).push(m)}function _(g,m,M,w,I,x,R,D,k,O,V){y(g,new hr(1,16,12).scale(x,R,D),m,M,w,I,k,O,V)}function p(g,m,M,w,I,x,R=1,D=0){y(g,new ii(w,I,x,24).scale(1,1,R),m,0,M,D)}function T(g,m,M,w,I,x,R,D,k,O,V){y(g,new fr(x,R,D),m,M,w,I,k,O,V)}function b(g,m,M,w=0){const I=new Nu(m.map(([R,D])=>new me(D,R)),60),x=I.attributes.position;for(let R=0;R<x.count;R++){const[D,k,O,V]=m[R%m.length],W=1+w*(1-D)*Math.cos(20*Math.atan2(x.getX(R),x.getZ(R)));x.setXYZ(R,x.getX(R)*W,D,V+x.getZ(R)*O*W/k)}I.computeVertexNormals(),y(g,I,M,0,0,0)}const S=v(n,"hips",0,.87,0),E=v(S,"chest",0,.05,0),C=v(E,"head",0,.71,.038),L=v(C,"pony",0,.04,-.159);b(E,[[-.09,.29,.275,.02],[-.048,.368,.329,.038],[.015,.398,.346,.05],[.04,.394,.35,.05],[.085,.416,.363,.055],[.17,.438,.382,.06],[.25,.435,.38,.06],[.34,.414,.354,.05],[.4,.421,.345,.056],[.48,.408,.306,.04],[.54,.358,.236,.027],[.588,.238,.186,.018],[.6,.137,.133,.01]],t),b(S,[[-.282,.49,.418,0],[-.26,.486,.417,0],[-.12,.454,.383,0],[.008,.384,.34,.014],[.064,.37,.325,.027]],2366508,.047),p(S,a,.04,.395,.4,.07,.9,.03),p(E,r,.606,.154,.15,.108,1,.03),p(E,i,.593,.186,.204,.071,1.04,.014);for(const g of[-1,1]){T(E,i,g*.104,.546,.226,.125,.125,.025,.82,.22*g,.44*g);for(let m=0;m<2;m++)T(E,m?u:c,.19+g*.033,.425-m*.032,.355-g*.018+m*.02,.078,.018,.01,.55,.47,-g*.38)}for(let g=0;g<3;g++)_(E,l,0,.536-g*.049,.273+g*.056,.012,.012,.01);_(C,r,0,.012,.026,.192,.208,.176),_(C,r,0,-.059,.064,.179,.137,.148),_(C,r,0,-.128,.075,.125,.075,.111),_(C,f,0,.091,-.038,.206,.171,.187,-.34),_(C,h,0,.15,.033,.18,.093,.121,-.25),_(L,a,0,0,-.073,.082,.076,.069),_(L,h,0,-.112,-.129,.104,.196,.083,.24);for(let g=-4;g<=4;g++){const m=Math.abs(g);_(C,g%2?h:14063434,g*.037,.183-.022*m,.04,.054,.066,.147,.16,-.04*g,-g*.13),_(L,g%2?f:h,g*.018,-.179,-.147,.034,.163,.039,.24,0,-.048*g)}for(const g of[-1,1])_(C,r,g*.185,-.015,.006,.029,.047,.03),_(C,u,g*.191,-.048,.026,.012,.012,.012),_(C,h,g*.166,.084,.058,.033,.092,.082,-.38,0,g*.33),_(C,o,g*.092,-.04,.153,.064,.043,.032,0,g*.43),_(C,u,g*.074,.013,.188,.039,.016,.012,0,g*.35),_(C,5388066,g*.07,.013,.199,.016,.016,.008,0,g*.32),_(C,a,g*.07,.014,.204,.01,.011,.004),_(C,u,g*.066,.019,.209,.004,.004,.003),_(C,5517345,g*.074,.028,.19,.041,.005,.008,0,g*.35,g*.065),_(C,7488809,g*.074,.056,.18,.047,.01,.012,0,g*.36,g*.12),_(C,9257285,g*.027,-.086,.207,.032,.006,.006,0,g*.18,g*.105);_(C,s,0,-.032,.21,.032,.021,.025),_(C,r,0,-.013,.208,.026,.037,.024),_(C,13135977,0,-.094,.204,.045,.009,.009);const U=[];for(const g of[-1,1]){const m=v(E,"arm"+g,.382*g,.47,0),M=v(m,"elbow"+g,0,-.342,0),w=v(M,"hand"+g,0,-.309,0);_(m,r,0,-.201,0,.149,.235,.153),_(m,t,0,-.059,0,.174,.177,.184),p(m,t,-.124,.171,.165,.143,1.04),p(m,i,-.196,.166,.165,.023,1.04),_(M,r,0,-.091,0,.123,.193,.122),p(M,a,-.213,.127,.095,.153);for(const R of[-.163,-.256])p(M,l,R,.129,.123,.02);p(M,c,-.209,.13,.129,.028),p(M,16760782,-.209,.131,.13,.007),_(w,r,0,-.052,.013,.087,.112,.082);for(let R=0;R<4;R++)_(w,o,0,-.078,.056-R*.033,.084,.048,.023);_(w,r,-g*.068,-.043,.049,.034,.051,.039);const I=v(S,"leg"+g,g*.207,0,0),x=v(I,"knee"+g,0,-.393,0);_(I,t,0,-.174,0,.193,.313,.192),_(x,a,0,-.122,0,.146,.26,.134),p(x,u,-.29,.115,.103,.104),p(x,c,-.265,.114,.112,.018),_(x,u,0,-.378,.062,.124,.092,.201),_(x,l,0,-.435,.074,.126,.041,.204),T(x,c,g*.114,-.38,.075,.012,.024,.154,-.14),U.push({s:g,a:m,e:M,leg:I,knee:x})}for(const[g,m]of e){if(!m.length)continue;const M=DM(m);m.forEach(w=>w.dispose()),g.add(new vt(M,d))}e.clear(),n.scale.setScalar(st[4].size);let A=0,P=!1;return n.userData.update=(g,m,M,w,I,x=!1)=>{const R=g*(8+m*2),D=m*(1-M)*(w?0:1);P&&!w&&(A=g),P=w;const k=A?Math.max(0,1-(g-A)*4.4):0;S.position.y=.87-.54*M+.047*D*Math.abs(Math.sin(R))-.155*k,E.rotation.set(.055+.13*D-.53*M-.09*I+.29*k,Math.cos(R)*.105*D,.057*Math.sin(R)*D),C.rotation.x=-.035-.078*D+.19*M,L.rotation.x=.18*Math.sin(R)*D+(w?1:0);for(const{s:O,a:V,e:W,leg:K,knee:ue}of U){const $=Math.sin(R)*D*O;K.rotation.set(-$*.68-.95*M-(w?(x?1.03:.6)+O*.28:0)-.48*k,0,O*(.1+.2*M)),ue.rotation.x=.14+Math.max(0,-$)*.74+(w?.92:0)+.89*k,V.rotation.set(x?-2.24:.5*$-.39+I*.1,0,O*(x?.85:.39)),W.rotation.set(x?-.65:-1.02,-.15*O,-O*.27)}},n.userData.dispose=()=>{n.traverse(g=>g.geometry?.dispose()),d.dispose(),n.clear()},n}const{sin:Ur,cos:Ec,PI:Nr}=Math,rr=Nr*2,wt=1119256,zt=2304304,mt=4278609,Li=8555151,X0=12489061,Pi=(n,e,t)=>Qn.smoothstep(t,n,e);function UM(){const n=new jr({vertexColors:!0,metalness:.39,roughness:.42});return n.onBeforeCompile=e=>{e.vertexShader=`varying vec3 localP;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 localP=position;`),e.fragmentShader=`varying vec3 localP;
`+e.fragmentShader.replace("#include <roughnessmap_fragment>",`
    #include <roughnessmap_fragment>
    vec3 grain=floor(localP*vec3(1160.,1230.,980.));
    float fleck=fract(52.982*fract(dot(grain,vec3(.06711,.00583,.043313))));
    float brush=sin((localP.x+localP.y+localP.z*.15)*5800.0);
    float stripe=sin((localP.y+localP.z*.16+localP.x*.12)*457.);
    float scuff=smoothstep(.92,1.,stripe)*smoothstep(.5,.93,fleck);
    diffuseColor.rgb*=.90+.20*fleck+.027*brush;
    diffuseColor.rgb+=.027*scuff;
    roughnessFactor=clamp(.37+.14*fleck+.16*scuff,.26,.73);
   `).replace("#include <opaque_fragment>",`
    vec3 refl=reflect(-normalize(vViewPosition),normal);
    float edge=pow(1.-max(0.,dot(normalize(vViewPosition),normal)),3.);
    vec3 studio=vec3(.49,.69,.92)*pow(max(0.,refl.y*.89-refl.x*.45),10.)+vec3(.94,.81,.66)*pow(max(0.,refl.z*.74+refl.x*.67),14.);
    outgoingLight+=studio*(.05+.16*edge)+vec3(.15,.19,.23)*edge;
    #include <opaque_fragment>
   `)},n}function NM(n,e,t,i){const r=n(),{pad:s,link:o,rim:a}=r,l=e.unit,c=["dial","wheel","orb","tri"].includes(l),u=l==="wheel"?.084:l==="orb"?.072:l==="tri"?.042:.057;if(c){const f=l==="wheel"?.073:.043,h=(v,y,_,p=!1,T=24)=>o([v,0,0],[v-.008,0,0],y,y,_,p,T);o([f,0,0],[-f,0,0],u*.97,u*.97,mt,!1,20);for(let v=0;v<14;v++){const y=rr*v/14;s([0,u*Ec(y),u*Ur(y)],f*2,.009,u*.26,v%2?zt:mt,[y,0,0])}h(-f,u,wt),h(-f-.008,u*.91,t),h(-f-.016,u*.69,zt),h(-f-.024,u*.39,Li,!1,8),h(-f-.032,u*.22,i,!0,8),a(u*.75,.002,i,[0,Nr/2,0],!0,Nr*1.44,[-f-.019,0,0]);const d=l==="tri"?3:l==="wheel"?8:5;for(let v=0;v<d;v++){const y=rr*v/d;s([-f-.026,u*.55*Ec(y),u*.55*Ur(y)],.006,.012,.006,v===0?i:X0,[y,0,0],v===0)}}else if(l==="rod"||l==="pair")for(const f of l==="pair"?[-.024,.024]:[0]){const h=l==="rod"?.03:.021;o([0,f,-.086],[0,f,.073],h,h,mt,!1,16);for(let d=0;d<7;d++){const v=-.084+d*.023;o([0,f,v],[0,f,v+.016],h+.004,h+.004,d===1||d===5?i:d%2?X0:zt,d===1||d===5,14)}o([0,f,.073],[0,f,.08],h*.82,h*.82,wt),o([0,f,.08],[0,f,.083],h*.56,h*.56,i,!0,8)}else{const f=l==="case",h=f?.133:.067,d=f?.168:.093,v=f?.156:l==="fin"?.157:.115;s([0,0,0],h,v,d,zt),s([0,.052,0],h*.86,.057,d*.82,Li),s([0,-v*.43,0],h+.009,.031,d+.006,t);for(const y of[-1,1]){s([y*h*.5,0,0],.006,v*.62,d*.75,wt);for(let _=0;_<4;_++)s([y*(h*.5+.004),-.002,(_-1.5)*d*.139],.006,v*.43,.006,_?mt:i,[.13,0,0],!_)}s([0,-.018,d*.5],h*.68,.007,.004,i,null,!0)}return r.finish("Power cell")}function kM(n,e,t,i){const{pad:r,link:s,rim:o}=n,a=[.027,.03,.029,.034,.037,.039,.038,.055,.065,.041][e.hood],l=e.hood===7||e.hood===8,c=[-1,1];if(l){s([0,0,-.179],[0,0,.117],a*.84,a*.85,mt,!1,36);for(const h of[-1,1])r([0,-.057,h*.056],.059,.049,.038,wt);for(const[h,d,v,y]of[[.105,.044,a,wt],[.071,.026,a*.98,mt],[0,.116,a*.78,wt],[-.101,.079,a*.92,t],[-.16,.033,a,wt]]){s([0,0,h-d*.5],[0,0,h+d*.5],v+.005,v+.005,y,!1,32);for(const _ of[-1,1])o(v+.005,.004,wt,null,!1,rr,[0,0,h+d*_*.4],32)}for(const h of c)s([h*a*.64,0,0],[h*(a+.014),0,0],.024,.026,zt,!1,18),s([h*(a+.014),0,0],[h*(a+.018),0,0],.021,.021,Li,!1,18);s([0,a*.68,0],[0,a+.022,0],.027,.027,mt,!1,20);for(let h=0;h<3;h++)o(a+.002,.003,h===1?i:Li,null,h===1,rr,[0,0,.131+h*.004]);s([0,0,.128],[0,0,.13],a*.88,a*.88,1385794,!1,36),o(a*.74,.0013,7246509,[0,0,.65],!0,1.37,[0,0,.131]);return}const u=e.hood===0?.034:.003,f={0:[[-1,-1],[-.85,.03],[-.64,.13]],1:[[-1,-1],[-1,.44],[-.49,.91],[0,.91]],2:[[-1,-1],[-1,.76],[0,.69]],3:[[-1,-1],[-1,.54],[-.68,.96],[0,.96]],4:[[-1,-1],[-1.13,.09],[-.61,.9],[0,.9]],5:[[-1,-1],[-1,.51],[-.75,.86],[0,1.14]],6:[[-1.15,-1],[-1.15,.22],[-.83,.48],[-.67,.48]],9:[[-1.1,-1],[-1.1,-.07],[-.79,.63],[0,1.1]]}[e.hood];for(const h of c){for(let d=1;d<f.length;d++){const[v,y]=f[d-1],[_,p]=f[d],T=-h*Math.atan2(_-v,p-y),b=[h*(v+_)*a*.5,(y+p)*a*.5,u],S=a*Math.hypot(_-v,p-y)+.004;r(b,.009,S,.035,wt,[0,0,T]),r([b[0],b[1],u+.017],.007,S,.004,mt,[0,0,T])}r([h*a,-.029,u],.014,.041,.044,zt,[0,0,-h*.08]),r([h*a,-.014,u+.024],.004,.011,.002,i,null,!0),s([h*a,-.031,u+.021],[h*a,-.031,u+.024],.004,.004,Li,!1,8)}r([0,-.044,u],a*2.56,.015,.069,mt),r([0,-.043,u+.036],.015,.003,.003,i,null,!0)}function FM(n,e,t){const i=tr[e.id],r=e.id,{r:s,len:o,rear:a,unit:l,z:c}=i,u=e.color,f=-.055-s-(e.kind==="scope"?.022:0),h=n(),{pad:d,link:v,rim:y}=h,_=[-1,1],p=r<3,T=(x,R,D,k,O,V)=>d([0,D,(x+R)*.5],O,k,Math.abs(R-x),V),b=(x,R,D,k,O=16,V=!1)=>v([0,f,x],[0,f,R],D,D,k,V,O),S=(x,R,D,k,O=.005)=>{for(const[V,W,K]of[[.001,1,wt],[.003,.77,Li],[.004,.42,zt]])v([x*R,D,k],[x*(R+V),D,k],O*W,O*W,K,!1,6)};function E(x,R,D,k,O=.008){const V=new Fc(D.map(([K,ue])=>new me(-x*K,f+ue))),W=new ta(V,{depth:O,bevelSize:.0015,bevelThickness:.0016,bevelSegments:1,steps:1});h.part(W,k,[x*R,0,0],[0,x*Nr/2,0])}T(a,-o*.57,f,s*1.68,s*1.79,zt),T(a-.012,-o*.68,f+.009,s*1.29,s*1.85,mt),T(a-.008,-o*.64,f+s*.85,.014,s*1.32,wt);for(let x=0;x<(p?4:9);x++)T(-.068-.012*x,-.075-.012*x,f+s*.97,.007,s*1.25,mt);d([0,f-.1,.018],.055,.153,.071,wt,[-.26,0,0]);for(let x=0;x<6;x++)d([0,f-.07-x*.019,.01+x*.005],.059,.006,.074,zt,[-.26,0,0]);d([0,f-.18,.04],.059,.02,.08,mt,[-.26,0,0]);for(const x of _){E(x,.027,[[.029,-.047],[-.021,-.042],[.011,-.161],[.05,-.157]],zt,.004);for(let R=0;R<5;R++)d([x*.033,f-.076-R*.015,.004+R*.004],.003,.005,.036,mt,[-.26,0,0]);S(x,.032,f-.056,.014,.004),v([x*.014,f-.103,-.005],[x*.014,f-.103,-.076],.007,.007,zt),v([x*.014,f-.103,-.076],[x*.014,f-.025,-.097],.007,.009,mt)}if(!p){const x=.246+.016*(r%4),R=f-.035;T(a-.038,x,R,.039,s*1.13,wt),d([0,R-.031,x],s*1.54,.097,.045,zt,[-.21,0,0]);for(let D=0;D<5;D++)d([0,R-.068+D*.019,x+.025-D*.004],s*1.47,.007,.007,mt,[-.21,0,0]);for(const D of _)E(D,s*.55,[[a-.08,-s*.54],[x+.003,-.037],[x-.006,-.085],[x-.053,-.075],[a-.04,-.032]],r%3?zt:t),S(D,s*.55+.01,R-.015,x-.022)}const C=p?-.04:-.076;for(const x of _){E(x,s*.91,[[a-.01,s*.45],[a-.032,s*.85],[C-.028,s*.85],[C-.009,-s*.17],[C+.029,-s*.61],[a-.015,-s*.61]],t),E(x,s*.92+.009,[[a-.023,s*.35],[C+.012,s*.35],[C+.025,-s*.31],[a-.034,-s*.31]],wt,.003);for(let D=0;D<4+r%3;D++)d([x*(s+.011),f,.007+D*.009],.005,.034,.004,mt,[.39,0,0]);for(const D of[a-.024,C+.007])S(x,s*.92+.011,f+.012,D);if(d([x*(s+.009),f+s*.59,(a+C)*.5],.004,.003,a-C-.065,u,null,!0),!p){for(let D=0;D<9;D++)d([x*(s+.009),f-.012,a-.045-D*.0033],.001,D===2?.011:.008,D%2?.0018:.001,Li);for(let D=0;D<3;D++)d([x*(s+.01),f+s*.23,-.031-.009*D],.003,.011,.004,D===0?X0:zt,[.45,0,0])}const R=o*(r%3===0?.69:r%3===1?.76:.62);E(x,s*.87,[[C-.018,s*.68],[-R+.018,s*.68],[-R,-s*.16],[-R+.026,-s*.77],[C-.054,-s*.77],[C-.024,-s*.19]],r%3===1?zt:t);for(let D=0;D<(p?3:6);D++){const k=-R+.037+.015*D;d([x*(s*.88+.009),f+.002,k],.004,s*.89,.009,wt,[r%2?-.31:.39,0,0])}S(x,s*.88+.011,f-.018,-R+.035,.004)}T(a-.005,a+.009,f,s*1.73,s*1.86,mt),T(a+.007,a+.013,f,s*1.45,s*1.6,wt);for(const x of _)for(const R of _){const D=x*s*.63,k=f+R*s*.58;v([D,k,a+.012],[D,k,a+.015],.003,.003,Li,!1,6)}for(let x=0;x<5;x++)d([(x-2)*s*.18,f-s*.32,a+.014],s*.12,.003,.002,x<4?u:mt,null,x<4);b(-o*.44,-o,.017,zt);const L=(x,R,D=t)=>{for(let k=0;k<R;k++){const O=-o*(.52+k*.33/R);b(O,O-o*.28/R,x,k%2?mt:D,10)}},U=(x,R,D)=>{for(let k=0;k<R;k++){const O=rr*k/R,V=Ec(O)*D,W=f+Ur(O)*D;v([V,W,-o*.51],[V,W,-o],x,x*.92,mt,!1,14);for(const[K,ue]of[[.87,t],[.91,u],[.94,wt]])v([V,W,-o*K],[V,W,-o*(K+.032)],x+.004,x+.004,ue,K===.91,12)}},A=(x,R,D=.032,k=.014)=>{for(const O of _)d([D*O,f+x,-o*(.9-R*.5)],k,.024,R*o,t,[-.06,0,0])};switch(r){case 0:L(.029,2),T(-.034,-.213,f+.026,.014,.061,t);break;case 1:U(.014,3,.021),A(.026,.31);break;case 2:L(.033,5,wt),T(-.12,-.214,f-.04,.044,.057,t);break;case 3:A(-.024,.44,.045),L(.03,4);break;case 4:b(-.16,-.364,.043,mt,8),A(.023,.47,.039,.021);break;case 5:L(.037,8),A(-.039,.54);break;case 6:U(.025,2,.026),T(-.216,-.397,f-.033,.073,.112,t),A(.041,.31);break;case 7:L(.054,5),A(.032,.43,.051,.022);break;case 8:U(.029,2,.032),T(-.124,-.24,f+.021,.04,.128,mt);break;case 9:A(.023,.56,.043),L(.036,6,zt);break;case 10:U(.016,2,.021),A(-.036,.32,.035,.027);break;case 11:b(-.15,-.44,.032,mt,8),L(.027,3);break;case 12:L(.041,9),A(.025,.41,.047);break;case 13:A(-.048,.47,.056,.033),L(.045,7),T(-.17,-.405,f+.04,.038,.113,t);break;case 14:U(.017,6,.047);for(let x=0;x<3;x++)b(-.38-x*.105,-.403-x*.105,.068,x===1?t:wt);break;case 15:A(.027,.4,.032,.018),b(-.505,-.699,.032,mt);break;case 16:L(.038,4),A(-.03,.35),b(-.657,-.76,.043,wt,8);break;case 17:L(.086,6),A(0,.61,.083,.025);for(let x=0;x<5;x++)y(.083,.006,u,null,!0,rr,[0,f,-.283-x*.039]);break}const P=r===17?.077:r===16?.046:r===7?.049:r===15?.031:p?.023:.028;[1,6,8,10,14].includes(r)||(b(-o+.049,-o+.015,P*1.08,mt,10),b(-o+.016,-o+.009,P*1.09,u,12,!0),b(-o+.009,-o-.014,P*1.09,wt,12),y(P*.81,.0025,Li,null,!1,rr,[0,f,-o-.014])),kM(h,i,t,u);const g=h.finish(e.name),m=NM(n,i,t,u),M=["slab","fin","case","wheel"].includes(l),w=new H(M?0:-s-.018,f-(M?s+.054:l==="pair"?.006:0),c);g.add(m),m.position.copy(w);let I;if(typeof document<"u"){const x=document.createElement("canvas");x.width=256,x.height=128;const R=x.getContext("2d"),D=new Nc(x);D.colorSpace=Yt,I=new vt(new ri(s*1.13,s*.69),new Oi({map:D,toneMapped:!1})),I.position.set(0,f+s*.13,a+.015),g.add(I);let k=-1;I.set=O=>{O!==k&&(k=O,R.fillStyle="#080f16",R.fillRect(0,0,256,128),R.fillStyle=O<=e.capacity*.22?"#ff5835":u,R.textAlign="center",R.font="bold 94px monospace",R.fillText(String(O).padStart(2,"0"),128,85),R.fillStyle="#b5c6d0",R.font="bold 35px sans-serif",R.fillText(e.name.toUpperCase(),128,121),D.needsUpdate=!0)},I.set(e.capacity)}return{mesh:g,cell:m,anchor:w,p:i,len:o,y:f,display:x=>I?.set(x),dispose(){I?.material.map.dispose(),I?.material.dispose()}}}function OM(n,e,t,i,r,s,o,a){const{p:l,cell:c,anchor:u,y:f,len:h}=n,[d,v,y,_]=l.beats,p=Pi(.018,d,r)-Pi(_,1,r),T=Pi(d,v,r)-Pi((v+y)*.5,y,r),b=Pi(v-.04,(v+y)*.5,r),S=Pi(0,d+.07,r)-Pi(_-.04,1,r),E=Math.exp(-Math.abs(r-y)*44)+.54*Math.exp(-Math.abs(r-_)*52),C=s/l.recovery,L=Math.exp(-1.65*C)*Ec(2.3*C),U=ed(i,Math.max(0,i.capacity-a-1));t.position.x+=(-.119+.017*l.roll)*S+.024*U*L,t.position.y+=(.099-.006*l.roll)*S+.018*L-.012*E,t.position.z+=.044*L*(.67+i.weight)-.037*S,t.rotation.x+=l.tilt*S-.065*E+l.lift*L*(1-.62*o),t.rotation.y+=(.24+.095*l.roll)*S+.074*U*L,t.rotation.z+=l.roll*S+.075*Ur(rr*r)*p+.114*U*L-.053*E;for(let x=0;x<3;x++)c.position.setComponent(x,u.getComponent(x)+T*Qn.lerp(l.out[x],l.back[x],b));const A=Ur(Nr*b)*T,P=Ur(Nr*T);switch(l.unit){case"slab":c.position.z+=.045*P;break;case"tri":c.position.y+=.074*A;break;case"fin":c.position.x-=.046*P;break;case"pair":c.position.z+=.05*A;break;case"rod":c.position.z+=.058*P;break;case"case":c.position.x-=.061*A;break;case"orb":c.position.y+=.104*A;break;case"wheel":c.position.z+=.041*A;break;case"dial":c.position.y+=.042*P;break}const g=l.spin*(b*.84+.16)*T,m=Pi(y-.05,y,r)-Pi(y,_,r);l.unit==="pair"&&(c.position.z+=.054*m),l.unit==="fin"&&(c.position.y+=.026*m),l.unit==="rod"&&(c.position.x-=.042*m),c.rotation.set(g+(["dial","wheel","tri"].includes(l.unit)?m*.62:0),l.tilt*T,l.roll*T*.31);const M=-.044,w=i.kind==="pistol"?-.03:-h*.51,I=c.position;e.position.set(Qn.lerp(M,I.x-.033,p),Qn.lerp(f-.057,I.y-.046,p),Qn.lerp(w,I.z+.006,p)),e.position.z+=p*.042*Ur(r*Nr),e.rotation.set(.24+.26*T,-.4-.34*S,1.06-.54*p-.18*l.roll*T),n.display(r>=y?i.capacity:a)}const kh=Qn.clamp,zM=Math.PI*2,{sin:Tc,cos:BM,PI:rc}=Math,wo=1581358,wc=527896,VM=3425369,$0=(...n)=>new H(...n),HM=$0(0,1,0),GM=(n,e,t=0)=>[e*BM(n),e*Tc(n),t];function Qd(n,e){const t=[[],[]];function i(u,f,h,d,v=!1){d&&u.applyQuaternion(d.isQuaternion?d:new At().setFromEuler(new Ot(...d))),u.translate(...h),u.getAttribute("normal")||u.computeVertexNormals();const y=new Le(f),_=u.getAttribute("position"),p=u.getAttribute("normal"),T=t[v?1:0];for(let b=0;b<(u.index?.count??_.count);b++){const S=u.index?u.index.getX(b):b;T.push(_.getX(S),_.getY(S),_.getZ(S),p.getX(S),p.getY(S),p.getZ(S),y.r,y.g,y.b)}u.dispose()}function r(u,f,h,d,v,y=!1,_=10){const p=$0(...u),T=$0(...f),b=T.clone().sub(p),S=new ii(d,h,b.length(),_,1);i(S,v,p.lerp(T,.5).toArray(),new At().setFromUnitVectors(HM,b.normalize()),y)}function s(u,f,h,d,v,y,_=!1){const p=f/2,T=h/2,b=Math.min(f,h)*.188,S=new Fc;[[-p+b,-T],[p-b,-T],[p,-T+b],[p,T-b],[p-b,T],[-p+b,T],[-p,T-b],[-p,-T+b]].forEach(([L,U],A)=>A?S.lineTo(L,U):S.moveTo(L,U)),S.closePath();const E=Math.min(b*.4,d*.17),C=new ta(S,{depth:d-2*E,bevelEnabled:!0,bevelSize:E,bevelThickness:E,bevelSegments:1,steps:1});i(C.translate(0,0,-d/2+E),v,u,y,_)}function o(u,f,h,d=!1,v=0){i(new na(f,v),h,u,null,d)}function a(u,f,h,d=[0,0,0],v=!1,y=zM,_=[0,0,0],p=36){i(new Vr(u,f,6,p,y),h,_,d,v)}function l(u,f,h,d,v=[0,0,0],y=!1){i(new Zs(1).scale(f,h,f),d,u,v,y)}function c(u){const f=new Vt;return f.name=u,t.forEach((h,d)=>{if(!h.length)return;const v=new Qe,y=new xd(new Float32Array(h),9);for(const[_,p]of[["position",0],["normal",3],["color",6]])v.setAttribute(_,new Vo(y,3,p));f.add(new vt(v,d?e:n))}),f}return{part:i,link:r,pad:s,ball:o,rim:a,gem:l,finish:c}}const Uo=2436665,j0=6384764,ep=12502471,tp=[14803416,4804706,10302770,3041381,3955317,13687257,11953202,8221280,8732214,14803151,4608886,4542556,2516574,5989189,8153409,12435914,4995175,12211239,14678783,16033838];function Fh(n,e,t){const{pad:i,link:r,ball:s}=n,o=[.13*e,-.22,.44],a=[0,-.04,.045];r(o,a,.071,.043,wc,!1,13);for(let l=0;l<4;l++){const c=.46+l*.095,u=f=>o.map((h,d)=>h+(a[d]-h)*f);r(u(c),u(c+.086),.062-l*.002,.061-l*.002,l===2?Uo:wo,!1,12)}r([e*.027,-.076,.128],[e*.02,-.066,.103],.061,.058,j0),r([e*.025,-.073,.121],[e*.023,-.068,.114],.062,.061,t,!0),i([0,-.007,.018],.098,.099,.095,Uo,[.17,0,0]),i([0,.013,.06],.08,.052,.024,wo,[.19,0,0]);for(let l=0;l<4;l++){const c=(l-1.5)*.024,u=.043-.005*Math.abs(l-1.3);i([c,u-.012,-.005],.022,.045,.07,wc,[.13,0,0]),i([c,u+.01,.012],.021,.012,.033,j0,[.12,0,0]),r([c,u,-.033],[c,u-.046,-.042],.013,.011,wo),i([c,.015,.07],.017,.037,.009,l===1?t:VM,[.19,0,0],l===1)}return r([e*-.042,-.02,.018],[e*-.051,.027,-.025],.024,.017,wo),s([e*-.052,.027,-.025],.017,Uo,!1,1),n.finish("Runner glove")}function WM(n){const e=n.getObjectByName("arm1"),t=n.getObjectByName("elbow1"),i=n.getObjectByName("hand1")||n.getObjectByName("paw1"),r=n.getObjectByName("chest"),s=n.getObjectByName("card")||n.getObjectByName("core"),o=new ia({vertexColors:!0}),a=new Oi({vertexColors:!0});let l,c=-1;const u=()=>{l&&(i.remove(l),l.traverse(v=>v.geometry?.dispose()))},f=new At,h=new Ot;function d(v,y,_){const p=et[v.stage];if(v.stage!==c){u(),c=v.stage;const C=Qd(o,a),L=tr[p.id]?.len??.33,U=p.kind==="flux"?.18:p.kind==="heavy"?.143:.092;p.kind==="blade"?(C.part(new Zs().scale(.034,.015,.23),ep,[0,0,-.21]),C.pad([0,0,-.05],.14,.022,.023,p.color,null,!0)):p.melee||(C.pad([0,.077,-L*.36],U,U,L+.13,tp[p.id]),C.pad([0,.062,-L*.4],U+.006,U*.55,L,Uo),C.pad([0,0,0],.06,.16,.066,wc),C.pad([0,.083,-L*.43],U+.01,.013,L*.82,p.color,null,!0),C.link([0,.077,-L*.72],[0,.077,-L-.075],U*.39,U*.31,wo),C.pad([0,.099+U*.5,-.045],.055,.065,p.kind==="scope"?.18:.075,wc),C.pad([0,.122+U*.5,-.046],.059,.013,.077,p.color,null,!0)),l=C.finish(p.name),i.add(l)}if(s&&!_&&s.scale.setScalar(1e-4),l.visible=!_,_)return;const T=kh(v.pitch,-.84,.84),b=v.reload?Tc(rc*v.reload/p.refill):0,S=v.running?.42:b*(tr[p.id]?.tilt+.15||0),E=v.swing>0?Tc(rc*kh(v.swing/(p.melee?p.delay:.39),0,1)):0;e.rotation.set(-.61+S-T*.45+y*.09-E*.77,-.13,-.19),t.rotation.set(-1.43+S*.13-T*.43+E*.82,.07,-.18),i.rotation.set(.19,0,.05),l.position.set(0,-.055,0),f.copy(r.quaternion).multiply(e.quaternion).multiply(t.quaternion).multiply(i.quaternion).invert(),h.set(-T+S-.06*y,-.02+rc,-.21*S+b*(tr[p.id]?.roll??0)),l.quaternion.setFromEuler(h).premultiply(f)}return{update:d,dispose(){u(),o.dispose(),a.dispose()}}}function np(n=0){const e=et[n],t=new Vt,i=new Vt,r=new Le(e.color),s=tp[n],o=UM(),a=new Oi({vertexColors:!0,toneMapped:!1}),l=()=>Qd(o,a),c=Fh(l(),-1,r),u=Fh(l(),1,r),f=new Tt;f.name="origin",t.name=e.name,t.add(i),i.add(u,c,f);let h=null,d;if(e.melee){if(e.kind==="blade"){const p=l();p.pad([0,.082,0],.138,.027,.039,Uo),p.link([0,.066,0],[0,.12,0],.028,.026,j0),p.part(new Zs().scale(.038,.204,.016),ep,[0,.277,0],[0,.18,0]),p.link([0,.11,.009],[0,.438,.005],.01,3e-4,r,!0),u.add(p.finish("Shard"))}}else{d=FM(l,e,s);const{mesh:p,len:T,y:b}=d;t.userData.prop=p,i.add(p),f.position.set(0,b,-T-.04),u.position.set(.008,b-.079,.053),u.rotation.set(.11,.14,-.28),c.position.set(-.037,b-.048,e.kind==="pistol"?-.015:-T*.54),c.rotation.set(.24,-.4,1.06);const S=l();S.ball([0,0,0],.032,16771994,!0,1);for(let E=0;E<9;E++)S.link([0,0,0],GM(E*2.4,E%2?.075:.046,-.045-.068*(E%3)),.015,.001,E%3?16749388:16776149,!0,5);h=S.finish("Flash"),f.add(h),h.visible=!1}let v=1,y=!1,_=0;return t.userData.fire=(p=!1)=>{y=p,v=0,_++,h&&(h.visible=!y,h.rotation.z=_*2.17)},t.userData.update=(p,T,b,S,E,C=0,L=e.capacity)=>{const U=v/(y?.39:e.delay),A=(e.melee||y)&&U<1?Math.sin(U*rc)**2:0,P=1-b,g=Qn.smoothstep(S,.44,1.38),m=.74+.26*g,M=Math.min(e.melee?.212:e.kind==="pistol"?.203:.158,S*.18);if(i.scale.setScalar(m),e.melee){i.position.set(0,0,-.412);for(const[w,I]of[[1,u],[-1,c]]){const x=w===(_%2||e.kind==="blade"?1:-1)?A:0,R=e.kind==="blade"&&w===1;I.position.set(w*M*(1-x*(R?1.47:.91)),-.141-.06*(1-g)+.012*w*Tc(p*4)+.128*x-.054*E,-.345*x),I.rotation.set((R?-.67+x*1.21:.48+.36*x)+.17*E,w*(R?.04:.28),R?.04+.84*x:-w*.43)}}else i.position.set(M*P-.058*E-.11*A,(-.092-.052*(1-g))*P-.04*E-.095*A,-.531+.161*b+.05*E-.18*A),i.rotation.set(-.153*P-.19*E-.28*A,.212*P+.22*E+.37*A,-.075*P-.34*E-.51*A),OM(d,c,i,e,C,y?1:v,b,L),h.visible=!y&&v<.05,h.scale.setScalar((.58+e.weight)*(.99-.61*b)*(1-.45*Math.min(1,v*20)));v+=T},t.userData.dispose=()=>{t.traverse(p=>p.geometry?.dispose()),d?.dispose(),o.dispose(),a.dispose(),t.clear()},t}const XM=[B2,j2,yM,IM,LM],$M=n=>XM[n](),tn=(...n)=>new H(...n),{PI:gi,sin:hi,cos:sc,exp:ip,random:Ms}=Math,Oh=tn(0,1,0),$n=(n,e,t,i)=>n+(e-n)*(1-ip(-t*i)),Pr=new Le(16777215),jM=new Le(13037055),YM=new Le(926516),Ji=st.map(n=>new Le(n.color)),Y0=et.map(n=>new Le(n.color));function qM(n){const e=new Vt,t=new Tt,i=tn(),r=new Le,s=[];n.add(e);function o(m,M,w={}){const I=new Oi({toneMapped:!1,...w}),x=new Go(m,I,M);return x.instanceMatrix.setUsage(As),x.frustumCulled=!1,x.count=0,e.add(x),s.push(x),(R,D,k,O,V,W)=>{x.count>=M||(t.position.copy(R),D?t.quaternion.copy(D):t.quaternion.identity(),t.scale.set(k,O,V),t.updateMatrix(),x.setMatrixAt(x.count,t.matrix),x.setColorAt(x.count++,W))}}const a=o(new ii(1,1,1,6,1,!0),220),l=o(new ii(1,1,1,6,1,!0),110,{transparent:!0,depthWrite:!1,blending:Yl,opacity:.27}),c=o(new Vr(1,.018,4,42),70,{transparent:!0,depthWrite:!1,opacity:.87}),u=o(new Zs(1),340),f=o(new Iu(1,22),24,{depthWrite:!1,transparent:!0,opacity:.26}),h=new At().setFromAxisAngle(tn(1,0,0),-gi/2),d=new At,v=tn(),y=tn(),_=tn(),p=tn(),T=[],b=[],S=[];function E(m,M,w,I,x=!1){i.subVectors(M,m);const R=i.length();R<.001||(d.setFromUnitVectors(Oh,i.multiplyScalar(1/R)),v.lerpVectors(m,M,.5),a(v,d,w,R,w,I),x&&l(v,d,w*3.6,R,w*3.6,I))}function C(m,M,w,I){for(let x=0;x<I;x++){const R=tn(Ms()-.5,Ms()-.25,Ms()-.5).normalize().multiplyScalar(w*(.4+Ms()));b.push({at:m.clone(),v:R,age:0,c:x%4?M:Pr,life:.2+Ms()*.32,size:.018+Ms()*.037})}b.length>280&&b.splice(0,b.length-280)}function L(m,M,w,I,x=h){S.push({at:m.clone(),c:M,r:w,life:I,rotation:x,age:0}),S.length>48&&S.shift()}function U(m,M,w,I){const x=Y0[w],R=et[w],D=R.kind==="flux"?.053:R.cone?.004:.005+R.kick*.23,k=R.kind==="flux"?.18:.064+R.kick;R.kind==="flux"&&(C(M,x,5,36),L(M,x,3,.25)),T.push({start:m,end:M,tint:x,width:D,time:k,age:0,stage:w}),T.length>48&&T.shift(),I&&C(M,x,2.6,6)}function A(m){for(const M of s)M.count=0;for(let M=T.length-1;M>=0;M--){const w=T[M],I=w.age/w.time;if(I>=1){T.splice(M,1);continue}const x=w.width*(1-I);y.lerpVectors(w.start,w.end,I*I*.95),_.copy(w.end),E(y,_,x,w.tint,!0);const R=.5+.35*I;if(p.lerpVectors(y,_,R),E(p,_,x*.53,Pr),et[w.stage].kind==="flux"){d.setFromUnitVectors(tn(0,0,1),i);const D=.083+I*w.width*2;c(p,d,D,D,D,w.tint),u(p,d,x*2,x*2,x*4,Pr)}w.age+=m}for(let M=b.length-1;M>=0;M--){const w=b[M],I=w.age/w.life;if(I>=1){b.splice(M,1);continue}p.copy(w.at).addScaledVector(w.v,w.age*(1-I*.43)),p.y-=3*w.age*w.age,d.setFromUnitVectors(Oh,i.copy(w.v).normalize());const x=w.size*(1-I);u(p,d,x,x*2.42,x,w.c),w.age+=m}for(let M=S.length-1;M>=0;M--){const w=S[M],I=w.age/w.life;if(I>=1){S.splice(M,1);continue}const x=.1+w.r*I*(2-I);p.copy(w.at),p.y+=I*.24,r.copy(w.c).lerp(Pr,.39*I),c(p,w.rotation,x,x,x*(1-I),r),w.age+=m}}function P(m,M,w,I){const x=m.position,R=Ji[M.hero],D=Math.max(0,x.y-I),k=.48*mi(M)/(1+D*.31);p.set(x.x,I+.11,x.z),f(p,h,k,k*.76,1,YM);const O=M.safe>0,V=O?jM:R;if(!(!O&&!(M.active>0))){for(let W=0;W<2;W++){const K=(w*1.67+W*.5)%1;p.copy(x),p.y+=.08+K*(O?1.8:1.15);const ue=O?.46+.153*hi(K*gi):.32+.13*hi(K*gi);c(p,h,ue,ue,ue,V)}if(M.hero===0&&M.active>0)for(const W of[-1,1])y.set(.17*W,1.29,-.13).applyQuaternion(m.quaternion).add(x),_.copy(y),_.x-=(M.vx||0)*.119,_.z-=(M.vz||0)*.119,_.y-=.14,E(y,_,.012,V,!0)}}function g(){for(const m of s)m.visible=m.count>0,m.visible&&(m.instanceMatrix.needsUpdate=!0,m.instanceColor.needsUpdate=!0)}return{cast:U,pop:C,ripple:L,runner:P,update:A,target(m){p.set(m.x,m.y+.11,m.z);const M=3.6-m.t/m.duration*2.36;c(p,h,1.24,1.24,1.24,Pr),c(p,h,M,M,M,Ji[4])},commit:g,dispose(){n.remove(e);for(const m of s)m.geometry.dispose(),m.material.dispose(),m.dispose()}}}function JM(n){const{center:e,radius:t,world:i}=n,r=[],s=[],o=[],a=432;for(let c=0;c<=a;c++){const u=c*gi*2/a,f=e.x+t*sc(u),h=e.z+t*hi(u),d=i.floor(f,h);r.push(f,d-.1,h,f,d+3.1,h),s.push(c/a,0,c/a,1),c<a&&o.push(c*2,c*2+1,c*2+2,c*2+2,c*2+1,c*2+3)}const l=new Qe;return l.setAttribute("position",new Ae(r,3)),l.setAttribute("uv",new Ae(s,2)),l.setIndex(o),new vt(l,new dn({transparent:!0,depthWrite:!1,side:hn,uniforms:{time:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float time;
    void main(){
      float post=1.-smoothstep(.025,.045,abs(fract(v.x*60.)-.5));
      float stripe=step(.57,fract(v.x*180.-v.y*1.8+time*.42));
      float a=.15*pow(1.-v.y,3.)+.55*post*pow(1.-v.y,2.);
      a+=.7*step(.061,v.y)*step(v.y,.086);
      a+=.34*stripe*step(.103,v.y)*step(v.y,.172);
      gl_FragColor=vec4(.09,.8,1.,a);
      #include <colorspace_fragment>
    }`}))}function ZM(n,e){const t=$M(n.hero);t.traverse(f=>{f.castShadow=!1});const i=document.createElement("canvas");i.width=320,i.height=80;const r=i.getContext("2d"),s=new Nc(i);s.colorSpace=Yt,s.generateMipmaps=!1,s.minFilter=Zn;const o=new eg(new yd({map:s,depthWrite:!1,transparent:!0})),a=st[n.hero].color;let l="";function c(f,h){const d=Math.ceil(jt(100*f/bc(n),0,100)),v=d+"-"+h;l!==v&&(l=v,r.clearRect(0,0,320,80),r.fillStyle="rgba(8,15,31,.84)",r.fillRect(16,4,288,68),r.fillStyle=a,r.fillRect(16,4,7,68),r.font="900 34px system-ui, sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillStyle="#f7faff",r.fillText((qn[n.id]||st[n.hero].name).toUpperCase()+(h?"  ◇":""),160,29,243),r.fillStyle="#455366",r.fillRect(35,53,251,9),r.fillStyle=h?"#baf6ff":d<33?"#ff6559":a,r.fillRect(35,53,Math.max(1,251*d/100),9),s.needsUpdate=!0)}const u=WM(t);return e.add(t,o),{body:t,gear:u,tag:o,label:c,life:-1,slide:0,speed:0,hp:100,dispose(){e.remove(t,o),u.dispose(),t.userData.dispose(),s.dispose(),o.material.dispose()}}}async function KM(n,e=()=>{}){const t=new Hd({canvas:n,antialias:!0,powerPreference:"high-performance"});t.autoClear=!1;const i=new F0,r=new un(66,1,.052,500),s=new F0,o=new un(65,1,.015,8),a=new jo(16772565,2.3);a.position.set(3,6,2);const l=new jo(10082047,2.8);l.position.set(-4,2,-3),s.add(a,l,new Fu(16776959,10205388,1.64));let c=0,u=0,f=1,h=0,d=0;function v(X=!1){const ae=n.clientWidth||innerWidth,fe=n.clientHeight||innerHeight;if(!X&&ae===c&&fe===u)return;c=ae,u=fe;const Pe=Math.min(devicePixelRatio||1,2,Math.sqrt(214e4/(ae*fe)));t.setPixelRatio(Pe*f),t.setSize(ae,fe,!1),r.aspect=o.aspect=ae/fe,r.updateProjectionMatrix(),o.updateProjectionMatrix()}v();const y=await k2(i,t,e),_=new Map;let p,T,b,S,E,C,L=-1,U=-1,A=0,P=0,g=0,m=0,M=0,w=0,I=0,x=0,R=!1,D=0,k=0,O=0,V=0;function W(){for(const X of _.values())X.dispose();_.clear(),b&&(i.remove(b),b.geometry.dispose(),b.material.dispose()),E&&(s.remove(E),E.userData.dispose()),S?.dispose(),T?.dispose(),T=null,b=S=p=E=C=null,U=L=-1}function K(X,ae){W(),p=X,S=qM(i),T=fM(i,s),b=JM(p),i.add(b),A=h=d=m=V=0,r.rotation.set(ae?.pitch||0,ae?.yaw||0,0,"YXZ"),v()}function ue(X,ae,fe){const Pe=X.life!==U;Pe&&(U=X.life,k=X.y,P=g=M=w=O=I=x=D=0,R=!1,r.fov=66);const le=jt(X.speed/9.2,0,1),z=jt((X.speed-5.35)/3.85,0,1.38);O=$n(O,X.hp>0?0:1,4.7,ae),P=$n(P,X.sliding>0?1:0,17,ae);const te=pu(X);g=X.hp?te.aim:0,I=$n(I,X.running&&X.hp&&!X.sliding?1:0,16,ae)*(1-g),R&&X.grounded&&(x=X.hero===4?.21:.087),R=!X.grounded,x=$n(x,0,14,ae),D=$n(D,(7*z+2*P+3*Math.abs(X.wall))*(1-g),14,ae),M=$n(M,X.grounded&&X.hp>0?le*(1-P):0,11,ae),m+=ae*(5+le*7.6);const ce=(X.vx*sc(X.yaw)-X.vz*hi(X.yaw))/9.2;w=$n(w,(-ce*.033-P*.064-X.wall*.135)*(1-g*.8),9,ae),k=X.grounded?$n(k,X.y,24,ae):X.y;const Q=k+(1.59-P*.7)*mi(X)-x*(1-g)-O*.72+hi(2*m)*.021*M*(1-g);r.position.set(X.x,Q,X.z),r.rotation.set(X.pitch+X.kickY-(X.slam?.duration?.64*hi(gi*X.slam.t/X.slam.duration):0),X.yaw+X.kickX,w+O*.17,"YXZ"),r.fov=te.fov+D*(1-g),r.updateProjectionMatrix(),y.update(r.position,Pe),L!==X.stage&&(E&&(s.remove(E),E.userData.dispose()),L=X.stage,E=np(L),s.add(E),C=E.getObjectByName("origin"));for(const Be of fe)Be.type==="cast"&&Be.id===X.id&&Be.stage===L&&E.userData.fire(Be.side);V=jt(X.swap/et[L].draw,0,1)**2;const se=jt(X.reload/et[L].refill,0,1),xe=X.reload?1-se:0,de=M*(1-g);E.position.set(.018*de*hi(m),-.012*de*sc(2*m)-V*.23-.043*P*(1-g)-x*.29,0),E.rotation.set(V*-.24,0,-w*(1-g)+hi(m)*de*.035),E.userData.update(A,ae,g,r.aspect,I,xe,X.ammo);const ye=X.slam?hi(gi*X.slam.t/X.slam.duration):0;E.position.y-=.37*ye,E.rotation.x-=.55*ye,E.visible=!(et[L].kind==="scope"&&g>.87)}function $(X,ae,fe){const Pe=2*Math.tan(r.fov*gi/360)/u;for(const[le,z]of _)X.players.some(te=>te.id===le)||(z.dispose(),_.delete(le));for(const le of X.players){if(le.slam&&le.hp&&S.target(le.slam),le.id===ae.id)continue;let z=_.get(le.id);z&&z.hero!==le.hero&&(z.dispose(),z=null),z||(z=ZM(le,i),z.hero=le.hero,_.set(le.id,z));const{body:te,tag:ce}=z;if(te.visible=ce.visible=le.hp>0,!te.visible)continue;const Q=te.position,se=le.life===z.life?1-ip(-25*fe):1;Q.x+=(le.x-Q.x)*se,Q.y+=(le.y-Q.y)*se,Q.z+=(le.z-Q.z)*se;const xe=le.yaw+gi-te.rotation.y;te.rotation.y+=Math.atan2(hi(xe),sc(xe))*se,z.speed=$n(z.speed,jt(le.speed/8.3,0,1),13,fe),z.slide=$n(z.slide,le.sliding>0?1:0,16,fe),z.hp=le.life===z.life?$n(z.hp,le.hp,17,fe):le.hp,z.life=le.life;const de=jt(1-(X.clock-le.lastFire)*5,0,1),ye=le.hero===1?1-le.active/st[1].duration:1;te.userData.update(A+le.id*.593,z.speed,z.slide,!le.grounded,de,!!le.slam,ye),z.gear.update(le,de,ye<1||!!le.slam),S.runner(te,le,A,y.floor(Q.x,Q.z));const Be=Q.distanceTo(r.position);if(ce.visible=Be<63&&p.world.clear(ae.x,ae.z,le.x,le.z),ce.visible){z.label(z.hp,le.safe>0);const Ge=jt(110-Be*1.2,57,104)*Be*Pe;ce.position.set(Q.x,Q.y+mi(le)*(2.025-.68*z.slide)+Ge*.126,Q.z),ce.scale.set(Ge,Ge*.25,1),ce.material.opacity=jt((63-Be)/13,0,1)}}}function G(X,ae,fe){const Pe=X.id===fe.id;if(X.type==="cast"){const le=tn(...X.at);if(Pe){C.getWorldPosition(le);const z=Math.tan(r.fov*gi/360)/Math.tan(o.fov*gi/360);le.x*=z,le.y*=z,le.applyQuaternion(r.quaternion).add(r.position)}for(const z of X.ends){const te=tn(...z),ce=Math.ceil(le.distanceTo(te)*3);for(let Q=1;Q<ce;Q++){const se=Q/ce,xe=le.x+(te.x-le.x)*se,de=le.z+(te.z-le.z)*se,ye=le.y+(te.y-le.y)*se;if(ye<y.floor(xe,de)||p.world.blocked(xe,de)){te.set(xe,ye,de),X.hit.length||S.pop(te,Y0[X.stage],1.26,3);break}}S.cast(le,te,X.stage,X.hit.length>0)}}else if(X.type==="point"){const le=ae.players.find(te=>te.id===X.out);if(!le)return;const z=tn(le.x,le.y+.1,le.z);S.ripple(z,Y0[X.stage],1.72,.43),z.y+=le.sliding?.53:.96,S.pop(z,Ji[le.hero],4.4,47),S.pop(z,Pr,3.1,12)}else if(X.type==="slam"){const le=tn(...X.at);le.y+=.12,S.ripple(le,Ji[4],3.6,.48),S.ripple(le,Pr,1.24,.29),S.pop(le,Ji[4],6.4,57),Pe&&(x=.29)}else if(X.type==="receipt"){const le=tn(...X.at);S.pop(le,Ji[1],2.5,X.target===null?8:26),S.ripple(le,Ji[1],.86,.24)}else if(X.type==="power"){const le=Pe?fe:ae.players.find(ce=>ce.id===X.id);if(!le)return;const z=tn(le.x,le.y+.16,le.z),te=Ji[le.hero];if(le.hero===1)return;S.ripple(z,te,2.25,.46),S.pop(z,te,le.hero===2?5.3:2.5,19)}}function q(X,ae,fe,Pe=[]){if(!(!p||!ae)){if(fe=jt(fe,0,.1),A+=fe,A>1&&fe>0&&(d+=fe,h++),d>2){const le=h/d,z=jt(f+(le<39?-.14:le>57?.07:0),.6,1);h=d=0,z!==f&&(f=z,v(!0))}v(),ue(ae,fe,Pe),b.material.uniforms.time.value=A;for(const le of Pe)G(le,X,ae);S.update(fe),$(X,ae,fe),T.frame(X,ae,r.aspect),S.commit(),t.clear(),t.render(i,r),ae.hp>0&&(t.clearDepth(),t.render(s,o))}}return{world:y,scene:i,camera:r,begin:K,frame:q,stop:W}}const zl={Space:"jump",KeyC:"slide",ControlLeft:"slide",ControlRight:"slide",KeyQ:"ability",KeyG:"throwGas",KeyR:"reload",KeyV:"melee"},QM=new Set(["KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight","KeyF","Tab","ArrowLeft","ArrowRight","ArrowDown","ArrowUp","Escape","KeyP"]),Ii=(n,e,t)=>Math.min(t,Math.max(e,n));function eb(n,e){const t=n.ownerDocument,i=t.defaultView,r=$=>t.getElementById($),s=e.active,o=new Set,a=new Set,l=new Map,c=r("stick"),u=c?.firstElementChild,f=new AbortController,h=($,G,q)=>$?.addEventListener(G,q,{signal:f.signal});let d=0,v=0,y=1,_=.88,p=1,T=0,b=0,S=!1,E=!1,C=!1,L=!1,U=!1,A=!1,P=0,g=!1;const m=$=>{for(const G of l.values())if(G.kind===$)return!0;return!1},M=()=>E||m("aim"),w=()=>{const $=o.has("Tab")||m("board");C!==$&&(C=$,e.board?.($))},I=()=>{T=b=0,u&&(u.style.transform="none")};function x(){p=1,P++,o.clear(),a.clear(),E=S=L=U=A=!1;const $=Array.from(l);l.clear();for(const[G,{node:q}]of $)q.hasPointerCapture?.(G)&&q.releasePointerCapture(G);I(),w(),t.pointerLockElement===n&&t.exitPointerLock?.()}function R(){!s()||g||(g=!0,x(),e.pause?.())}function D(){if(g=!1,i.matchMedia("(pointer: coarse)").matches)return;if(t.pointerLockElement===n){A=!0;return}if(!n.requestPointerLock){L=!0;return}if(U)return;const $=++P;L=!1,U=!0;const G=()=>{$!==P||A||(U=!1,L=!0)};try{n.requestPointerLock()?.then(()=>{$===P&&t.pointerLockElement===n&&(A=!0,U=L=!1)},G)}catch{G()}}h(t,"pointerlockchange",()=>{if(t.pointerLockElement===n){if(!s()||g||!U&&!A){t.exitPointerLock?.();return}A=!0,U=L=!1}else A&&(A=!1,R())}),h(t,"pointerlockerror",()=>{U&&!A&&(L=!0,U=!1)}),h(i,"blur",R),h(t,"visibilitychange",()=>{t.hidden&&R()}),h(r("pause"),"click",R);function k($){$==="jump"&&!a.has($)&&e.sound?.("jump"),a.add($)}h(i,"keydown",$=>{if(!s()||g||$.altKey||$.metaKey)return;const G=$.code;if(!(!QM.has(G)&&!zl[G])&&($.preventDefault(),!($.repeat||o.has(G)))){if(G==="Escape"||G==="KeyP"){R();return}o.add(G),G==="Tab"&&w(),G==="KeyF"&&a.add("fire"),zl[G]&&k(zl[G])}}),h(i,"keyup",$=>{o.delete($.code),$.code==="Tab"&&w()});function O($,G,q){const X=(q?.0047:.00208)*y*p;d-=$*X,v=Ii(v-G*X,-1.45,1.45)}h(t,"mousemove",$=>{s()&&!g&&(t.pointerLockElement===n||L&&$.target===n)&&O($.movementX,$.movementY,!1)}),h(n,"contextmenu",$=>{s()&&$.preventDefault()}),h(n,"pointerdown",$=>{!s()||g||$.pointerType!=="mouse"||($.button===0&&(S=!0,a.add("fire")),$.button===2&&(E=!0),L&&D())}),h(i,"mousedown",$=>{!s()||g||$.target!==n||($.button===0&&(S=!0,a.add("fire")),$.button===2&&(E=!0))}),h(i,"mouseup",$=>{$.button===0&&(S=!1),$.button===2&&(E=!1)});function V($,G){const q=($.clientX-G.x)/G.radius,X=($.clientY-G.y)/G.radius,ae=Math.hypot(q,X),fe=Ii((ae-.095)/.905,0,1)/Math.max(.001,ae);T=q*fe,b=X*fe,u&&(u.style.transform="translate("+T*G.radius*.79+"px,"+b*G.radius*.79+"px)")}function W($){const G=l.get($.pointerId);G&&(l.delete($.pointerId),G.kind==="stick"&&I(),G.kind==="board"&&w())}function K($,G,q){h($,"pointerdown",X=>{if(!s()||g||G==="look"&&X.pointerType==="mouse"||m(G))return;X.preventDefault();const ae={node:$,kind:G,x:X.clientX,y:X.clientY};if(l.set(X.pointerId,ae),$.setPointerCapture?.(X.pointerId),G==="stick"){const fe=$.getBoundingClientRect();ae.x=fe.x+fe.width/2,ae.y=fe.y+fe.height/2,ae.radius=Math.max(1,Math.min(fe.width,fe.height)*.38),V(X,ae)}G==="board"&&w(),q&&k(q)}),h($,"pointermove",X=>{if(!s()||g)return;const ae=l.get(X.pointerId);!ae||ae.node!==$||(G==="stick"&&V(X,ae),(G==="look"||G==="fire"||G==="aim")&&(O(X.clientX-ae.x,X.clientY-ae.y,!0),ae.x=X.clientX,ae.y=X.clientY))}),h($,"lostpointercapture",W)}h(i,"pointerup",W),h(i,"pointercancel",$=>{$.pointerType==="mouse"&&(S=E=!1),W($)}),K(n,"look"),K(c,"stick");for(const[$,G]of Object.entries({slide:"slide",melee:"melee",fire:"fire",boost:"jump",aim:null,reload:"reload",skill:"ability",throwGas:"throwGas",board:null}))K(r($),$,G);function ue($=0){const G=s()&&!g,q=fe=>+(G&&o.has(fe)),X=fe=>G&&a.has(fe);if(G){const fe=Ii($,0,.1)*y*p;d+=(q("ArrowLeft")-q("ArrowRight"))*2.35*fe,v=Ii(v+(q("ArrowUp")-q("ArrowDown"))*1.68*fe,-1.45,1.45)}const ae={forward:G?Ii(q("KeyW")-q("KeyS")-b,-1,1):0,right:G?Ii(q("KeyD")-q("KeyA")+T,-1,1):0,sprint:G&&!!(q("ShiftLeft")||q("ShiftRight")||Math.hypot(T,b)>.88),jump:X("jump"),jumpHeld:G&&!!(q("Space")||m("boost")),press:X("fire"),melee:X("melee"),slide:X("slide"),ability:X("ability"),throwGas:X("throwGas"),reload:X("reload"),fire:G&&!!(S||q("KeyF")||m("fire")),zoom:G&&M(),yaw:d,pitch:v};return a.clear(),ae}return{grab:D,reset:x,sample:ue,setLook($,G=0){d=$,v=Ii(G,-1.45,1.45)},setOptics($,G){p=Math.tan(G*Math.PI/360)/Math.tan(66*Math.PI/360)*(1+(_-1)*$)},get adsSpeed(){return _},set adsSpeed($){Number.isFinite(Number($))&&(_=Ii(Number($),.25,1.75))},get sensitivity(){return y},set sensitivity($){Number.isFinite(Number($))&&(y=Ii(Number($),.1,4))},dispose(){x(),f.abort()}}}const tb=Math.PI*2,bo=n=>Math.max(0,Math.min(1,n)),Bl=640,Vl=n=>n&&Number.isFinite(n.x)&&Number.isFinite(n.y)&&Number.isFinite(n.z);function nb(n){const e=new Vt;e.name="Stink clouds";let t=0,i=0;const r=new Map,s=new ri(1,1),o=new Ho(new Float32Array(Bl*4),4).setUsage(As);s.setAttribute("params",o);const a=new dn({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{seconds:{value:0}},vertexShader:`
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
      }`}),l=new Go(s,a,Bl);l.instanceMatrix.setUsage(As),l.frustumCulled=!1,l.count=0,l.renderOrder=3,e.add(l);const c=new ku(.978,1,80);c.rotateX(-Math.PI/2);const u=new Ho(new Float32Array(12),1).setUsage(As);c.setAttribute("opacity",u);const f=new Go(c,new dn({transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),12);f.instanceMatrix.setUsage(As),f.count=0,f.frustumCulled=!1,e.add(f);const h=new vt(new ri(2,2),new dn({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{strength:{value:0}},vertexShader:"varying vec2 v;void main(){v=position.xy; gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform float strength; varying vec2 v; void main(){
      float border=smoothstep(.37,1.35,length(v));
      gl_FragColor=vec4(.37,.86,.055,strength*(.035+border*.39));
      #include <colorspace_fragment>
    }`}));h.frustumCulled=!1,h.renderOrder=100,e.add(h);const d=new je;function v(p,T,b,S,E,C,L,U=0,A=0){l.count>=Bl||L<.005||(d.makeScale(E,C,1).setPosition(T,b,S),l.setMatrixAt(l.count,d),o.setXYZW(l.count++,p,L,U,A))}function y(p,T,b){t+=Math.min(.1,Math.max(0,b||0)),e.parent||n.add(e),l.count=f.count=0;const S=typeof T=="number"?p.players?.find(U=>U.id===T):T,E=bo((S?.poison||0)*1.6);let C=0;for(const U of p.clouds||[]){if(!Vl(U)||!(U.r>0&&U.r<10)||!(U.ttl>0)||f.count>=12)continue;const A=Math.max(0,4.5-U.ttl),P=bo(A*8+.23)*bo(U.ttl*1.8),g=U.r*(1-.76*Math.exp(-A*10));if(Vl(S)&&S.hp>0){const m=Math.hypot(U.x-S.x,U.z-S.z),M=bo((g+1.3-m)/2.65)*bo((3.8-Math.abs(U.y-S.y))/1.8);C=Math.max(C,M*P*(S.id===U.owner?.24:.52))}d.makeScale(g,g,g).setPosition(U.x,U.y+.094,U.z),f.setMatrixAt(f.count,d),u.setX(f.count++,.58*P);for(let m=0;m<23;m++){const M=m*2.39996+A*(.43+.02*(m%7)),w=g*(.2+.58*Math.sqrt(m/23))*(1+.07*Math.sin(A*2+m)),I=g*(.66+.14*Math.cos(M*4)),x=U.y+.36+m%4*.34+.22*Math.sin(M+A*2.4);v(0,U.x+Math.cos(M)*w,x,U.z+Math.sin(M)*w,I,1.6+I*.25,P*(m%4===0?.38:.29),m*3.4,-(m%3)*.048)}for(let m=0;m<26;m++){const M=(A*(.49+m%4*.075)+m*.618)%1,w=m*2.71+A*.8+M*.8,I=g*(.33+.57*(m*.531%1))*(1-.13*M),x=(.095+.092*(m%3))*(.8+.35*M);v(1,U.x+Math.cos(w)*I,U.y+.15+M*2.42,U.z+Math.sin(w)*I,x,x,.92*P*Math.sin(Math.PI*M))}}for(const U of p.orbs||[]){if(!Vl(U))continue;let A=r.get(U.id);A||(A=[],r.set(U.id,A));const P=A[0];(!P||Math.hypot(P.x-U.x,P.y-U.y,P.z-U.z)>.08)&&(A.unshift({x:U.x,y:U.y,z:U.z}),A.length>9&&A.pop());for(let g=A.length-1;g>=0;g--){const m=1-g/10,M=A[g];v(2,M.x,M.y,M.z,.85*m,.85*m,g?.68*m:1)}v(1,U.x,U.y,U.z,.41,.41,.94);for(let g=0;g<3;g++){const m=t*9+g*tb/3;v(2,U.x+.19*Math.cos(m),U.y+.19*Math.sin(m),U.z+.15*Math.sin(m+.35),.14,.14,.94)}}for(const U of r.keys())p.orbs?.some(A=>A.id===U)||r.delete(U);a.uniforms.seconds.value=t;const L=S?.hp>0?Math.max(C,E):0;i+=(L-i)*(1-Math.exp(-b*9)),h.visible=i>.005,h.material.uniforms.strength.value=i*(.94+.06*Math.sin(t*5)),l.visible=l.count>0,f.visible=f.count>0,l.visible&&(l.instanceMatrix.needsUpdate=o.needsUpdate=!0),f.visible&&(f.instanceMatrix.needsUpdate=u.needsUpdate=!0)}function _(){e.removeFromParent(),r.clear(),t=i=0;for(const p of e.children)p.geometry.dispose(),p.material.dispose(),p.isInstancedMesh&&p.dispose()}return{frame:y,stop:_}}class ib{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){const e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){const e=[];for(const t of this._parts)e.push(t);return rb(e).buffer}}function rb(n){let e=0;for(const r of n)e+=r.byteLength;const t=new Uint8Array(e);let i=0;for(const r of n){const s=new Uint8Array(r.buffer,r.byteOffset,r.byteLength);t.set(s,i),i+=r.byteLength}return t}function rp(n){return new sb(n).unpack()}function sp(n){const e=new ob,t=e.pack(n);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}class sb{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){const e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){const e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){const e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){const e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){const e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){const e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){const e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){const e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){const e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);const t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){const t=this.read(e);let i=0,r="",s,o;for(;i<e;)s=t[i],s<160?(o=s,i++):(s^192)<32?(o=(s&31)<<6|t[i+1]&63,i+=2):(s^224)<16?(o=(s&15)<<12|(t[i+1]&63)<<6|t[i+2]&63,i+=3):(o=(s&7)<<18|(t[i+1]&63)<<12|(t[i+2]&63)<<6|t[i+3]&63,i+=4),r+=String.fromCodePoint(o);return this.index+=e,r}unpack_array(e){const t=new Array(e);for(let i=0;i<e;i++)t[i]=this.unpack();return t}unpack_map(e){const t={};for(let i=0;i<e;i++){const r=this.unpack();t[r]=this.unpack()}return t}unpack_float(){const e=this.unpack_uint32(),t=e>>31,i=(e>>23&255)-127,r=e&8388607|8388608;return(t===0?1:-1)*r*2**(i-23)}unpack_double(){const e=this.unpack_uint32(),t=this.unpack_uint32(),i=e>>31,r=(e>>20&2047)-1023,o=(e&1048575|1048576)*2**(r-20)+t*2**(r-52);return(i===0?1:-1)*o}read(e){const t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}}class ob{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{const t=e.constructor;if(e instanceof Array){const i=this.pack_array(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){const i=e;this.pack_bin(new Uint8Array(i.buffer,i.byteOffset,i.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(i=>{this.pack_bin(new Uint8Array(i)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){const i=this.pack_object(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){const t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){const t=this._textEncoder.encode(e),i=t.length;if(i<=15)this.pack_uint8(176+i);else if(i<=65535)this._bufferBuilder.append(216),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(i);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){const t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");const i=r=>{if(r<t){const s=this.pack(e[r]);return s instanceof Promise?s.then(()=>i(r+1)):i(r+1)}};return i(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);const i=Math.floor(Math.log(e)/Math.LN2),r=e/2**i-1,s=Math.floor(r*2**52),o=2**32,a=t<<31|i+1023<<20|s/o&1048575,l=s%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(l)}pack_object(e){const t=Object.keys(e),i=t.length;if(i<=15)this.pack_uint8(128+i);else if(i<=65535)this._bufferBuilder.append(222),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(i);else throw new Error("Invalid length");const r=s=>{if(s<t.length){const o=t[s];if(e.hasOwnProperty(o)){this.pack(o);const a=this.pack(e[o]);if(a instanceof Promise)return a.then(()=>r(s+1))}return r(s+1)}};return r(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){const t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){const t=e/4294967296,i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){const t=Math.floor(e/4294967296),i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}constructor(){this._bufferBuilder=new ib,this._textEncoder=new TextEncoder}}let op=!0,ap=!0;function Co(n,e,t){const i=n.match(e);return i&&i.length>=t&&parseFloat(i[t],10)}function Yr(n,e,t){if(!n.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){Vu("Unable to polyfill events");return}const r=n.RTCPeerConnection.prototype,s=r.addEventListener;r.addEventListener=function(a,l){if(a!==e)return s.apply(this,arguments);const c=u=>{const f=t(u);f&&(l.handleEvent?l.handleEvent(f):l(f))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(l,c),s.apply(this,[a,c])};const o=r.removeEventListener;r.removeEventListener=function(a,l){if(a!==e||!this._eventMap||!this._eventMap[e])return o.apply(this,arguments);if(!this._eventMap[e].has(l))return o.apply(this,arguments);const c=this._eventMap[e].get(l);return this._eventMap[e].delete(l),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,c])},Object.defineProperty(r,"on"+e,{get(){return this["_on"+e]},set(a){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),a&&this.addEventListener(e,this["_on"+e]=a)},enumerable:!0,configurable:!0})}function ab(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(op=n,n?"adapter.js logging disabled":"adapter.js logging enabled")}function cb(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(ap=!n,"adapter.js deprecation warnings "+(n?"disabled":"enabled"))}function Vu(){if(typeof window=="object"){if(op)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function Hu(n,e){ap&&console.warn(n+" is deprecated, please use "+e+" instead.")}function lb(n){const e={browser:null,version:null};if(typeof n>"u"||!n.navigator||!n.navigator.userAgent)return e.browser="Not a browser.",e;const{navigator:t}=n;if(t.userAgentData&&t.userAgentData.brands){const i=t.userAgentData.brands.find(r=>r.brand==="Chromium");if(i){const r=parseInt(i.version,10);if(r>=90)return{browser:"chrome",version:r}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(Co(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||n.isSecureContext===!1&&n.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(Co(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(n.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(Co(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=n.RTCRtpTransceiver&&"currentDirection"in n.RTCRtpTransceiver.prototype,e._safariVersion=Co(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function zh(n){return Object.prototype.toString.call(n)==="[object Object]"}function cp(n){return zh(n)?Object.keys(n).reduce(function(e,t){const i=zh(n[t]),r=i?cp(n[t]):n[t],s=i&&!Object.keys(r).length;return r===void 0||s?e:Object.assign(e,{[t]:r})},{}):n}function q0(n,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(i=>{i.endsWith("Id")?q0(n,n.get(e[i]),t):i.endsWith("Ids")&&e[i].forEach(r=>{q0(n,n.get(r),t)})}))}function Bh(n,e,t){const i=t?"outbound-rtp":"inbound-rtp",r=new Map;if(e===null)return r;const s=[];return n.forEach(o=>{o.type==="track"&&o.trackIdentifier===e.id&&s.push(o)}),s.forEach(o=>{n.forEach(a=>{a.type===i&&a.trackId===o.id&&q0(n,a,r)})}),r}const Vh=Vu;function lp(n,e){if(e.version>=64)return;const t=n&&n.navigator;if(!t.mediaDevices)return;const i=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;const l={};return Object.keys(a).forEach(c=>{if(c==="require"||c==="advanced"||c==="mediaSource")return;const u=typeof a[c]=="object"?a[c]:{ideal:a[c]};u.exact!==void 0&&typeof u.exact=="number"&&(u.min=u.max=u.exact);const f=function(h,d){return h?h+d.charAt(0).toUpperCase()+d.slice(1):d==="deviceId"?"sourceId":d};if(u.ideal!==void 0){l.optional=l.optional||[];let h={};typeof u.ideal=="number"?(h[f("min",c)]=u.ideal,l.optional.push(h),h={},h[f("max",c)]=u.ideal,l.optional.push(h)):(h[f("",c)]=u.ideal,l.optional.push(h))}u.exact!==void 0&&typeof u.exact!="number"?(l.mandatory=l.mandatory||{},l.mandatory[f("",c)]=u.exact):["min","max"].forEach(h=>{u[h]!==void 0&&(l.mandatory=l.mandatory||{},l.mandatory[f(h,c)]=u[h])})}),a.advanced&&(l.optional=(l.optional||[]).concat(a.advanced)),l},r=function(a,l){if(e.version>=61)return l(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){const c=function(u,f,h){f in u&&!(h in u)&&(u[h]=u[f],delete u[f])};a=JSON.parse(JSON.stringify(a)),c(a.audio,"autoGainControl","googAutoGainControl"),c(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=i(a.audio)}if(a&&typeof a.video=="object"){let c=a.video.facingMode;c=c&&(typeof c=="object"?c:{ideal:c});const u=e.version<66;if(c&&(c.exact==="user"||c.exact==="environment"||c.ideal==="user"||c.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!u)){delete a.video.facingMode;let f;if(c.exact==="environment"||c.ideal==="environment"?f=["back","rear"]:(c.exact==="user"||c.ideal==="user")&&(f=["front"]),f)return t.mediaDevices.enumerateDevices().then(h=>{h=h.filter(v=>v.kind==="videoinput");let d=h.find(v=>f.some(y=>v.label.toLowerCase().includes(y)));return!d&&h.length&&f.includes("back")&&(d=h[h.length-1]),d&&(a.video.deviceId=c.exact?{exact:d.deviceId}:{ideal:d.deviceId}),a.video=i(a.video),Vh("chrome: "+JSON.stringify(a)),l(a)})}a.video=i(a.video)}return Vh("chrome: "+JSON.stringify(a)),l(a)},s=function(a){return e.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,l,c){r(a,u=>{t.webkitGetUserMedia(u,l,f=>{c&&c(s(f))})})};if(t.getUserMedia=o.bind(t),t.mediaDevices.getUserMedia){const a=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(l){return r(l,c=>a(c).then(u=>{if(c.audio&&!u.getAudioTracks().length||c.video&&!u.getVideoTracks().length)throw u.getTracks().forEach(f=>{f.stop()}),new DOMException("","NotFoundError");return u},u=>Promise.reject(s(u))))}}}function up(n){n.MediaStream=n.MediaStream||n.webkitMediaStream}function fp(n,e){if(!(e.version>102))if(typeof n=="object"&&n.RTCPeerConnection&&!("ontrack"in n.RTCPeerConnection.prototype)){Object.defineProperty(n.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(i){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=i)},enumerable:!0,configurable:!0});const t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=r=>{r.stream.addEventListener("addtrack",s=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(l=>l.track&&l.track.id===s.track.id):o={track:s.track};const a=new Event("track");a.track=s.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[r.stream],this.dispatchEvent(a)}),r.stream.getTracks().forEach(s=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(l=>l.track&&l.track.id===s.id):o={track:s};const a=new Event("track");a.track=s,a.receiver=o,a.transceiver={receiver:o},a.streams=[r.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else Yr(n,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function hp(n){if(typeof n=="object"&&n.RTCPeerConnection&&!("getSenders"in n.RTCPeerConnection.prototype)&&"createDTMFSender"in n.RTCPeerConnection.prototype){const e=function(r,s){return{track:s,get dtmf(){return this._dtmf===void 0&&(s.kind==="audio"?this._dtmf=r.createDTMFSender(s):this._dtmf=null),this._dtmf},_pc:r}};if(!n.RTCPeerConnection.prototype.getSenders){n.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};const r=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(a,l){let c=r.apply(this,arguments);return c||(c=e(this,a),this._senders.push(c)),c};const s=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(a){s.apply(this,arguments);const l=this._senders.indexOf(a);l!==-1&&this._senders.splice(l,1)}}const t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(s){this._senders=this._senders||[],t.apply(this,[s]),s.getTracks().forEach(o=>{this._senders.push(e(this,o))})};const i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(s){this._senders=this._senders||[],i.apply(this,[s]),s.getTracks().forEach(o=>{const a=this._senders.find(l=>l.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof n=="object"&&n.RTCPeerConnection&&"getSenders"in n.RTCPeerConnection.prototype&&"createDTMFSender"in n.RTCPeerConnection.prototype&&n.RTCRtpSender&&!("dtmf"in n.RTCRtpSender.prototype)){const e=n.RTCPeerConnection.prototype.getSenders;n.RTCPeerConnection.prototype.getSenders=function(){const i=e.apply(this,[]);return i.forEach(r=>r._pc=this),i},Object.defineProperty(n.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function dp(n,e){if(e.version>=67||!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender&&n.RTCRtpReceiver))return;if(!("getStats"in n.RTCRtpSender.prototype)){const i=n.RTCPeerConnection.prototype.getSenders;i&&(n.RTCPeerConnection.prototype.getSenders=function(){const o=i.apply(this,[]);return o.forEach(a=>a._pc=this),o});const r=n.RTCPeerConnection.prototype.addTrack;r&&(n.RTCPeerConnection.prototype.addTrack=function(){const o=r.apply(this,arguments);return o._pc=this,o}),n.RTCRtpSender.prototype.getStats=function(){const o=this;return this._pc.getStats().then(a=>Bh(a,o.track,!0))}}if(!("getStats"in n.RTCRtpReceiver.prototype)){const i=n.RTCPeerConnection.prototype.getReceivers;i&&(n.RTCPeerConnection.prototype.getReceivers=function(){const s=i.apply(this,[]);return s.forEach(o=>o._pc=this),s}),Yr(n,"track",r=>(r.receiver._pc=r.srcElement,r)),n.RTCRtpReceiver.prototype.getStats=function(){const s=this;return this._pc.getStats().then(o=>Bh(o,s.track,!1))}}if(!("getStats"in n.RTCRtpSender.prototype&&"getStats"in n.RTCRtpReceiver.prototype))return;const t=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof n.MediaStreamTrack){const r=arguments[0];let s,o,a;return this.getSenders().forEach(l=>{l.track===r&&(s?a=!0:s=l)}),this.getReceivers().forEach(l=>(l.track===r&&(o?a=!0:o=l),l.track===r)),a||s&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):s?s.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function pp(n){n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};const e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};const l=e.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(l)===-1&&this._shimmedLocalStreams[a.id].push(l):this._shimmedLocalStreams[a.id]=[a,l],l};const t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(c=>{if(this.getSenders().find(f=>f.track===c))throw new DOMException("Track already exists.","InvalidAccessError")});const a=this.getSenders();t.apply(this,arguments);const l=this.getSenders().filter(c=>a.indexOf(c)===-1);this._shimmedLocalStreams[o.id]=[o].concat(l)};const i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],i.apply(this,arguments)};const r=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{const l=this._shimmedLocalStreams[a].indexOf(o);l!==-1&&this._shimmedLocalStreams[a].splice(l,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),r.apply(this,arguments)}}function mp(n,e){if(!n.RTCPeerConnection)return;if(n.RTCPeerConnection.prototype.addTrack&&e.version>=65)return pp(n);const t=n.RTCPeerConnection.prototype.getLocalStreams;n.RTCPeerConnection.prototype.getLocalStreams=function(){const u=t.apply(this);return this._reverseStreams=this._reverseStreams||{},u.map(f=>this._reverseStreams[f.id])};const i=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(u){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},u.getTracks().forEach(f=>{if(this.getSenders().find(d=>d.track===f))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[u.id]){const f=new n.MediaStream(u.getTracks());this._streams[u.id]=f,this._reverseStreams[f.id]=u,u=f}i.apply(this,[u])};const r=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(u){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},r.apply(this,[this._streams[u.id]||u]),delete this._reverseStreams[this._streams[u.id]?this._streams[u.id].id:u.id],delete this._streams[u.id]},n.RTCPeerConnection.prototype.addTrack=function(u,f){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");const h=[].slice.call(arguments,1);if(h.length!==1||!h[0].getTracks().find(y=>y===u))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(y=>y.track===u))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};const v=this._streams[f.id];if(v)v.addTrack(u),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{const y=new n.MediaStream([u]);this._streams[f.id]=y,this._reverseStreams[y.id]=f,this.addStream(y)}return this.getSenders().find(y=>y.track===u)};function s(c,u){let f=u.sdp;return Object.keys(c._reverseStreams||[]).forEach(h=>{const d=c._reverseStreams[h],v=c._streams[d.id];f=f.replace(new RegExp(v.id,"g"),d.id)}),new RTCSessionDescription({type:u.type,sdp:f})}function o(c,u){let f=u.sdp;return Object.keys(c._reverseStreams||[]).forEach(h=>{const d=c._reverseStreams[h],v=c._streams[d.id];f=f.replace(new RegExp(d.id,"g"),v.id)}),new RTCSessionDescription({type:u.type,sdp:f})}["createOffer","createAnswer"].forEach(function(c){const u=n.RTCPeerConnection.prototype[c],f={[c](){const h=arguments;return arguments.length&&typeof arguments[0]=="function"?u.apply(this,[v=>{const y=s(this,v);h[0].apply(null,[y])},v=>{h[1]&&h[1].apply(null,v)},arguments[2]]):u.apply(this,arguments).then(v=>s(this,v))}};n.RTCPeerConnection.prototype[c]=f[c]});const a=n.RTCPeerConnection.prototype.setLocalDescription;n.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};const l=Object.getOwnPropertyDescriptor(n.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(n.RTCPeerConnection.prototype,"localDescription",{get(){const c=l.get.apply(this);return c.type===""?c:s(this,c)}}),n.RTCPeerConnection.prototype.removeTrack=function(u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!u._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(u._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let h;Object.keys(this._streams).forEach(d=>{this._streams[d].getTracks().find(y=>u.track===y)&&(h=this._streams[d])}),h&&(h.getTracks().length===1?this.removeStream(this._reverseStreams[h.id]):h.removeTrack(u.track),this.dispatchEvent(new Event("negotiationneeded")))}}function J0(n,e){!n.RTCPeerConnection&&n.webkitRTCPeerConnection&&(n.RTCPeerConnection=n.webkitRTCPeerConnection),n.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){const i=n.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=r[t]})}function gp(n,e){e.version>102||Yr(n,"negotiationneeded",t=>{const i=t.target;if(!((e.version<72||i.getConfiguration&&i.getConfiguration().sdpSemantics==="plan-b")&&i.signalingState!=="stable"))return t})}const Hh=Object.freeze(Object.defineProperty({__proto__:null,fixNegotiationNeeded:gp,shimAddTrackRemoveTrack:mp,shimAddTrackRemoveTrackWithNative:pp,shimGetSendersWithDtmf:hp,shimGetUserMedia:lp,shimMediaStream:up,shimOnTrack:fp,shimPeerConnection:J0,shimSenderReceiverGetStats:dp},Symbol.toStringTag,{value:"Module"}));function _p(n,e){const t=n&&n.navigator;if(!t.mediaDevices)return;const i=n&&n.MediaStreamTrack;if(t.getUserMedia=function(r,s,o){Hu("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(r).then(s,o)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){const r=function(o,a,l){a in o&&!(l in o)&&(o[l]=o[a],delete o[a])},s=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),r(o.audio,"autoGainControl","mozAutoGainControl"),r(o.audio,"noiseSuppression","mozNoiseSuppression")),s(o)},i&&i.prototype.getSettings){const o=i.prototype.getSettings;i.prototype.getSettings=function(){const a=o.apply(this,arguments);return r(a,"mozAutoGainControl","autoGainControl"),r(a,"mozNoiseSuppression","noiseSuppression"),a}}if(i&&i.prototype.applyConstraints){const o=i.prototype.applyConstraints;i.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),r(a,"autoGainControl","mozAutoGainControl"),r(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function ub(n,e){n.navigator.mediaDevices&&(n.navigator.mediaDevices&&"getDisplayMedia"in n.navigator.mediaDevices||(n.navigator.mediaDevices.getDisplayMedia=function(i){if(!(i&&i.video)){const r=new DOMException("getDisplayMedia without video constraints is undefined");return r.name="NotFoundError",r.code=8,Promise.reject(r)}return i.video===!0?i.video={mediaSource:e}:i.video.mediaSource=e,n.navigator.mediaDevices.getUserMedia(i)}))}function vp(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Z0(n,e){typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||(!n.RTCPeerConnection&&n.mozRTCPeerConnection&&(n.RTCPeerConnection=n.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){const i=n.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=r[t]}))}function xp(n,e){if(typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||e.version>=151)return;const t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},i=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){const[s,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):i.apply(this,[s||null]).then(l=>{if(e.version<53&&!o)try{l.forEach(c=>{c.type=t[c.type]||c.type})}catch(c){if(c.name!=="TypeError")throw c;l.forEach((u,f)=>{l.set(f,Object.assign({},u,{type:t[u.type]||u.type}))})}return l}).then(o,a)}}function yp(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpSender.prototype)return;const e=n.RTCPeerConnection.prototype.getSenders;e&&(n.RTCPeerConnection.prototype.getSenders=function(){const r=e.apply(this,[]);return r.forEach(s=>s._pc=this),r});const t=n.RTCPeerConnection.prototype.addTrack;t&&(n.RTCPeerConnection.prototype.addTrack=function(){const r=t.apply(this,arguments);return r._pc=this,r}),n.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function Mp(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpReceiver.prototype)return;const e=n.RTCPeerConnection.prototype.getReceivers;e&&(n.RTCPeerConnection.prototype.getReceivers=function(){const i=e.apply(this,[]);return i.forEach(r=>r._pc=this),i}),Yr(n,"track",t=>(t.receiver._pc=t.srcElement,t)),n.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function bp(n){!n.RTCPeerConnection||"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){Hu("removeStream","removeTrack"),this.getSenders().forEach(i=>{i.track&&t.getTracks().includes(i.track)&&this.removeTrack(i)})})}function Sp(n){n.DataChannel&&!n.RTCDataChannel&&(n.RTCDataChannel=n.DataChannel)}function Ep(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;const t=n.RTCPeerConnection.prototype.addTransceiver;t&&(n.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let r=arguments[1]&&arguments[1].sendEncodings;r===void 0&&(r=[]),r=[...r];const s=r.length>0;s&&r.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});const o=t.apply(this,arguments);if(s){const{sender:a}=o,l=a.getParameters();(!("encodings"in l)||l.encodings.length===1&&Object.keys(l.encodings[0]).length===0)&&(l.encodings=r,a.sendEncodings=r,this.setParametersPromises.push(a.setParameters(l).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function Tp(n,e){if(!(typeof n=="object"&&n.RTCRtpSender)||e.version>=110)return;const t=n.RTCRtpSender.prototype.getParameters;t&&(n.RTCRtpSender.prototype.getParameters=function(){const r=t.apply(this,arguments);return"encodings"in r||(r.encodings=[].concat(this.sendEncodings||[{}])),r})}function wp(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;const t=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function Cp(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;const t=n.RTCPeerConnection.prototype.createAnswer;n.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}const Gh=Object.freeze(Object.defineProperty({__proto__:null,shimAddTransceiver:Ep,shimCreateAnswer:Cp,shimCreateOffer:wp,shimGetDisplayMedia:ub,shimGetParameters:Tp,shimGetStats:xp,shimGetUserMedia:_p,shimOnTrack:vp,shimPeerConnection:Z0,shimRTCDataChannel:Sp,shimReceiverGetStats:Mp,shimRemoveStream:bp,shimSenderGetStats:yp},Symbol.toStringTag,{value:"Module"}));function Ap(n){if(!(typeof n!="object"||!n.RTCPeerConnection)){if("getLocalStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in n.RTCPeerConnection.prototype)){const e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addStream=function(i){this._localStreams||(this._localStreams=[]),this._localStreams.includes(i)||this._localStreams.push(i),i.getAudioTracks().forEach(r=>e.call(this,r,i)),i.getVideoTracks().forEach(r=>e.call(this,r,i))},n.RTCPeerConnection.prototype.addTrack=function(i,...r){return r&&r.forEach(s=>{this._localStreams?this._localStreams.includes(s)||this._localStreams.push(s):this._localStreams=[s]}),e.apply(this,arguments)}}"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);const i=this._localStreams.indexOf(t);if(i===-1)return;this._localStreams.splice(i,1);const r=t.getTracks();this.getSenders().forEach(s=>{r.includes(s.track)&&this.removeTrack(s)})})}}function Rp(n){if(!(typeof n!="object"||!n.RTCPeerConnection)&&("getRemoteStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in n.RTCPeerConnection.prototype))){Object.defineProperty(n.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=i=>{i.streams.forEach(r=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(r))return;this._remoteStreams.push(r);const s=new Event("addstream");s.stream=r,this.dispatchEvent(s)})})}});const e=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){const i=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(r){r.streams.forEach(s=>{if(i._remoteStreams||(i._remoteStreams=[]),i._remoteStreams.indexOf(s)>=0)return;i._remoteStreams.push(s);const o=new Event("addstream");o.stream=s,i.dispatchEvent(o)})}),e.apply(i,arguments)}}}function Pp(n){if(typeof n!="object"||!n.RTCPeerConnection)return;const e=n.RTCPeerConnection.prototype,t=e.createOffer,i=e.createAnswer,r=e.setLocalDescription,s=e.setRemoteDescription,o=e.addIceCandidate;e.createOffer=function(c,u){const f=arguments.length>=2?arguments[2]:arguments[0],h=t.apply(this,[f]);return u?(h.then(c,u),Promise.resolve()):h},e.createAnswer=function(c,u){const f=arguments.length>=2?arguments[2]:arguments[0],h=i.apply(this,[f]);return u?(h.then(c,u),Promise.resolve()):h};let a=function(l,c,u){const f=r.apply(this,[l]);return u?(f.then(c,u),Promise.resolve()):f};e.setLocalDescription=a,a=function(l,c,u){const f=s.apply(this,[l]);return u?(f.then(c,u),Promise.resolve()):f},e.setRemoteDescription=a,a=function(l,c,u){const f=o.apply(this,[l]);return u?(f.then(c,u),Promise.resolve()):f},e.addIceCandidate=a}function Ip(n){const e=n&&n.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){const t=e.mediaDevices,i=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=r=>i(Dp(r))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=(function(i,r,s){e.mediaDevices.getUserMedia(i).then(r,s)}).bind(e))}function Dp(n){return n&&n.video!==void 0?Object.assign({},n,{video:cp(n.video)}):n}function Lp(n){if(!n.RTCPeerConnection)return;const e=n.RTCPeerConnection;n.RTCPeerConnection=function(i,r){if(i&&i.iceServers){const s=[];for(let o=0;o<i.iceServers.length;o++){let a=i.iceServers[o];a.urls===void 0&&a.url?(Hu("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,s.push(a)):s.push(i.iceServers[o])}i.iceServers=s}return new e(i,r)},n.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(n.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function Up(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Np(n){const e=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(i){if(i){typeof i.offerToReceiveAudio<"u"&&(i.offerToReceiveAudio=!!i.offerToReceiveAudio);const r=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");i.offerToReceiveAudio===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):i.offerToReceiveAudio===!0&&!r&&this.addTransceiver("audio",{direction:"recvonly"}),typeof i.offerToReceiveVideo<"u"&&(i.offerToReceiveVideo=!!i.offerToReceiveVideo);const s=this.getTransceivers().find(o=>o.receiver.track.kind==="video");i.offerToReceiveVideo===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):i.offerToReceiveVideo===!0&&!s&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function kp(n){typeof n!="object"||n.AudioContext||(n.AudioContext=n.webkitAudioContext)}const Wh=Object.freeze(Object.defineProperty({__proto__:null,shimAudioContext:kp,shimCallbacksAPI:Pp,shimConstraints:Dp,shimCreateOfferLegacy:Np,shimGetUserMedia:Ip,shimLocalStreamsAPI:Ap,shimRTCIceServerUrls:Lp,shimRemoteStreamsAPI:Rp,shimTrackEventTransceiver:Up},Symbol.toStringTag,{value:"Module"}));function fb(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var Hl={exports:{}},Xh;function hb(){return Xh||(Xh=1,(function(n){const e={};e.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)},e.localCName=e.generateIdentifier(),e.splitLines=function(t){return t.trim().split(`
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
`),i.headerExtensions&&i.headerExtensions.forEach(o=>{r+=e.writeExtmap(o)}),r},e.parseRtpEncodingParameters=function(t){const i=[],r=e.parseRtpParameters(t),s=r.fecMechanisms.indexOf("RED")!==-1,o=r.fecMechanisms.indexOf("ULPFEC")!==-1,a=e.matchPrefix(t,"a=ssrc:").map(h=>e.parseSsrcMedia(h)).filter(h=>h.attribute==="cname"),l=a.length>0&&a[0].ssrc;let c;const u=e.matchPrefix(t,"a=ssrc-group:FID").map(h=>h.substring(17).split(" ").map(v=>parseInt(v,10)));u.length>0&&u[0].length>1&&u[0][0]===l&&(c=u[0][1]),r.codecs.forEach(h=>{if(h.name.toUpperCase()==="RTX"&&h.parameters.apt){let d={ssrc:l,codecPayloadType:parseInt(h.parameters.apt,10)};l&&c&&(d.rtx={ssrc:c}),i.push(d),s&&(d=JSON.parse(JSON.stringify(d)),d.fec={ssrc:l,mechanism:o?"red+ulpfec":"red"},i.push(d))}}),i.length===0&&l&&i.push({ssrc:l});let f=e.matchPrefix(t,"b=");return f.length&&(f[0].indexOf("b=TIAS:")===0?f=parseInt(f[0].substring(7),10):f[0].indexOf("b=AS:")===0?f=parseInt(f[0].substring(5),10)*1e3*.95-2e3*8:f=void 0,i.forEach(h=>{h.maxBitrate=f})),i},e.parseRtcpParameters=function(t){const i={},r=e.matchPrefix(t,"a=ssrc:").map(a=>e.parseSsrcMedia(a)).filter(a=>a.attribute==="cname")[0];r&&(i.cname=r.value,i.ssrc=r.ssrc);const s=e.matchPrefix(t,"a=rtcp-rsize");i.reducedSize=s.length>0,i.compound=s.length===0;const o=e.matchPrefix(t,"a=rtcp-mux");return i.mux=o.length>0,i},e.writeRtcpParameters=function(t){let i="";return t.reducedSize&&(i+=`a=rtcp-rsize\r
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
`},e.getDirection=function(t,i){const r=e.splitLines(t);for(let s=0;s<r.length;s++)switch(r[s]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return r[s].substring(2)}return i?e.getDirection(i):"sendrecv"},e.getKind=function(t){return e.splitLines(t)[0].split(" ")[0].substring(2)},e.isRejected=function(t){return t.split(" ",2)[1]==="0"},e.parseMLine=function(t){const r=e.splitLines(t)[0].substring(2).split(" ");return{kind:r[0],port:parseInt(r[1],10),protocol:r[2],fmt:r.slice(3).join(" ")}},e.parseOLine=function(t){const r=e.matchPrefix(t,"o=")[0].substring(2).split(" ");return{username:r[0],sessionId:r[1],sessionVersion:parseInt(r[2],10),netType:r[3],addressType:r[4],address:r[5]}},e.isValidSDP=function(t){if(typeof t!="string"||t.length===0)return!1;const i=e.splitLines(t);for(let r=0;r<i.length;r++)if(i[r].length<2||i[r].charAt(1)!=="=")return!1;return!0},n.exports=e})(Hl)),Hl.exports}var Fp=hb();const Fs=fb(Fp),db=_m({__proto__:null,default:Fs},[Fp]);function oc(n){if(!n.RTCIceCandidate||n.RTCIceCandidate&&"foundation"in n.RTCIceCandidate.prototype)return;const e=n.RTCIceCandidate;n.RTCIceCandidate=function(i){if(typeof i=="object"&&i.candidate&&i.candidate.indexOf("a=")===0&&(i=JSON.parse(JSON.stringify(i)),i.candidate=i.candidate.substring(2)),i.candidate&&i.candidate.length){const r=new e(i),s=Fs.parseCandidate(i.candidate);for(const o in s)o in r||Object.defineProperty(r,o,{value:s[o]});return r.toJSON=function(){return{candidate:r.candidate,sdpMid:r.sdpMid,sdpMLineIndex:r.sdpMLineIndex,usernameFragment:r.usernameFragment}},r}return new e(i)},n.RTCIceCandidate.prototype=e.prototype,Yr(n,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new n.RTCIceCandidate(t.candidate),writable:"false"}),t))}function K0(n){!n.RTCIceCandidate||n.RTCIceCandidate&&"relayProtocol"in n.RTCIceCandidate.prototype||Yr(n,"icecandidate",e=>{if(e.candidate){const t=Fs.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function ac(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in n.RTCPeerConnection.prototype||Object.defineProperty(n.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});const t=function(a){if(!a||!a.sdp)return!1;const l=Fs.splitSections(a.sdp);return l.shift(),l.some(c=>{const u=Fs.parseMLine(c);return u&&u.kind==="application"&&u.protocol.indexOf("SCTP")!==-1})},i=function(a){const l=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(l===null||l.length<2)return-1;const c=parseInt(l[1],10);return c!==c?-1:c},r=function(a){let l=65536;return e.browser==="firefox"&&(e.version<57?a===-1?l=16384:l=2147483637:e.version<60?l=e.version===57?65535:65536:l=2147483637),l},s=function(a,l){let c=65536;e.browser==="firefox"&&e.version===57&&(c=65535);const u=Fs.matchPrefix(a.sdp,"a=max-message-size:");return u.length>0?c=parseInt(u[0].substring(19),10):e.browser==="firefox"&&l!==-1&&(c=2147483637),c},o=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){const{sdpSemantics:l}=this.getConfiguration();l==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){const l=i(arguments[0]),c=r(l),u=s(arguments[0],l);let f;c===0&&u===0?f=Number.POSITIVE_INFINITY:c===0||u===0?f=Math.max(c,u):f=Math.min(c,u);const h={};Object.defineProperty(h,"maxMessageSize",{get(){return f}}),this._sctp=h}return o.apply(this,arguments)}}function cc(n,e){if(!(n.RTCPeerConnection&&"createDataChannel"in n.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(r,s){const o=r.send;r.send=function(){const l=arguments[0],c=l.length||l.size||l.byteLength;if(r.readyState==="open"&&s.sctp&&c>s.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+s.sctp.maxMessageSize+" bytes)");return o.apply(r,arguments)}}const i=n.RTCPeerConnection.prototype.createDataChannel;n.RTCPeerConnection.prototype.createDataChannel=function(){const s=i.apply(this,arguments);return t(s,this),s},Yr(n,"datachannel",r=>(t(r.channel,r.target),r))}function Q0(n){if(!n.RTCPeerConnection||"connectionState"in n.RTCPeerConnection.prototype)return;const e=n.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{const i=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=r=>{const s=r.target;if(s._lastConnectionState!==s.connectionState){s._lastConnectionState=s.connectionState;const o=new Event("connectionstatechange",r);s.dispatchEvent(o)}return r},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),i.apply(this,arguments)}})}function eu(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;const t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(r){if(r&&r.sdp&&r.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){const s=r.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);n.RTCSessionDescription&&r instanceof n.RTCSessionDescription?arguments[0]=new n.RTCSessionDescription({type:r.type,sdp:s}):r.sdp=s}return t.apply(this,arguments)}}function lc(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;const t=n.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(n.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function uc(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;const t=n.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(n.RTCPeerConnection.prototype.setLocalDescription=function(){let r=arguments[0]||{};if(typeof r!="object"||r.type&&r.sdp)return t.apply(this,arguments);if(r={type:r.type,sdp:r.sdp},!r.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":r.type="offer";break;default:r.type="answer";break}return r.sdp||r.type!=="offer"&&r.type!=="answer"?t.apply(this,[r]):(r.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>t.apply(this,[o]))})}const pb=Object.freeze(Object.defineProperty({__proto__:null,removeExtmapAllowMixed:eu,shimAddIceCandidateNullOrEmpty:lc,shimConnectionState:Q0,shimMaxMessageSize:ac,shimParameterlessSetLocalDescription:uc,shimRTCIceCandidate:oc,shimRTCIceCandidateRelayProtocol:K0,shimSendThrowTypeError:cc},Symbol.toStringTag,{value:"Module"}));function mb({window:n}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){const t=Vu,i=lb(n),r={browserDetails:i,commonShim:pb,extractVersion:Co,disableLog:ab,disableWarnings:cb,sdp:db};switch(i.browser){case"chrome":if(!Hh||!J0||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),r;if(i.version===null)return t("Chrome shim can not determine version, not shimming."),r;t("adapter.js shimming chrome."),r.browserShim=Hh,lc(n,i),uc(n),lp(n,i),up(n),J0(n,i),fp(n,i),mp(n,i),hp(n),dp(n,i),gp(n,i),oc(n),K0(n),Q0(n),ac(n,i),cc(n,i),eu(n,i);break;case"firefox":if(!Gh||!Z0||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),r;t("adapter.js shimming firefox."),r.browserShim=Gh,lc(n,i),uc(n),_p(n,i),Z0(n,i),xp(n,i),vp(n),bp(n),yp(n),Mp(n),Sp(n),Ep(n,i),Tp(n,i),wp(n,i),Cp(n,i),oc(n),Q0(n),ac(n,i),cc(n,i);break;case"safari":if(!Wh||!e.shimSafari)return t("Safari shim is not included in this adapter release."),r;t("adapter.js shimming safari."),r.browserShim=Wh,lc(n,i),uc(n),Lp(n),Np(n),Pp(n),Ap(n),Rp(n),Up(n),Ip(n),kp(n),oc(n),K0(n),ac(n,i),cc(n,i),eu(n,i);break;default:t("Unsupported browser!");break}return r}const $h=mb({window:typeof window>"u"?void 0:window});function qr(n,e,t,i){Object.defineProperty(n,e,{get:t,set:i,enumerable:!0,configurable:!0})}class Op{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{const t=[],i=e.byteLength,r=Math.ceil(i/this.chunkedMTU);let s=0,o=0;for(;o<i;){const a=Math.min(i,o+this.chunkedMTU),l=e.slice(o,a),c={__peerData:this._dataCount,n:s,data:l,total:r};t.push(c),o=a,s++}return this._dataCount++,t}}}function gb(n){let e=0;for(const r of n)e+=r.byteLength;const t=new Uint8Array(e);let i=0;for(const r of n)t.set(r,i),i+=r.byteLength;return t}const Gl=$h.default||$h,So=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){const n=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(n)?n==="chrome"?e>=this.minChromeVersion:n==="firefox"?e>=this.minFirefoxVersion:n==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return Gl.browserDetails.browser}getVersion(){return Gl.browserDetails.version||0}isUnifiedPlanSupported(){const n=this.getBrowser(),e=Gl.browserDetails.version||0;if(n==="chrome"&&e<this.minChromeVersion)return!1;if(n==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,i=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),i=!0}catch{}finally{t&&t.close()}return i}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},_b=n=>!n||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(n),zp=()=>Math.random().toString(36).slice(2),jh={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"};class vb extends Op{noop(){}blobToArrayBuffer(e,t){const i=new FileReader;return i.onload=function(r){r.target&&t(r.target.result)},i.readAsArrayBuffer(e),i}binaryStringToArrayBuffer(e){const t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=jh,this.browser=So.getBrowser(),this.browserVersion=So.getVersion(),this.pack=sp,this.unpack=rp,this.supports=(function(){const t={browser:So.isBrowserSupported(),webRTC:So.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let i;try{i=new RTCPeerConnection(jh),t.audioVideo=!0;let r;try{r=i.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!r.ordered;try{r.binaryType="blob",t.binaryBlob=!So.isIOS}catch{}}catch{}finally{r&&r.close()}}catch{}finally{i&&i.close()}return t})(),this.validateId=_b,this.randomToken=zp}}const ln=new vb,xb="PeerJS: ";class yb{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){const i=[xb,...t];for(const r in i)i[r]instanceof Error&&(i[r]="("+i[r].name+") "+i[r].message);e>=3?console.log(...i):e>=2?console.warn("WARNING",...i):e>=1&&console.error("ERROR",...i)}constructor(){this._logLevel=0}}var De=new yb,Gu={},Mb=Object.prototype.hasOwnProperty,rn="~";function Yo(){}Object.create&&(Yo.prototype=Object.create(null),new Yo().__proto__||(rn=!1));function bb(n,e,t){this.fn=n,this.context=e,this.once=t||!1}function Bp(n,e,t,i,r){if(typeof t!="function")throw new TypeError("The listener must be a function");var s=new bb(t,i||n,r),o=rn?rn+e:e;return n._events[o]?n._events[o].fn?n._events[o]=[n._events[o],s]:n._events[o].push(s):(n._events[o]=s,n._eventsCount++),n}function fc(n,e){--n._eventsCount===0?n._events=new Yo:delete n._events[e]}function Zt(){this._events=new Yo,this._eventsCount=0}Zt.prototype.eventNames=function(){var e=[],t,i;if(this._eventsCount===0)return e;for(i in t=this._events)Mb.call(t,i)&&e.push(rn?i.slice(1):i);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};Zt.prototype.listeners=function(e){var t=rn?rn+e:e,i=this._events[t];if(!i)return[];if(i.fn)return[i.fn];for(var r=0,s=i.length,o=new Array(s);r<s;r++)o[r]=i[r].fn;return o};Zt.prototype.listenerCount=function(e){var t=rn?rn+e:e,i=this._events[t];return i?i.fn?1:i.length:0};Zt.prototype.emit=function(e,t,i,r,s,o){var a=rn?rn+e:e;if(!this._events[a])return!1;var l=this._events[a],c=arguments.length,u,f;if(l.fn){switch(l.once&&this.removeListener(e,l.fn,void 0,!0),c){case 1:return l.fn.call(l.context),!0;case 2:return l.fn.call(l.context,t),!0;case 3:return l.fn.call(l.context,t,i),!0;case 4:return l.fn.call(l.context,t,i,r),!0;case 5:return l.fn.call(l.context,t,i,r,s),!0;case 6:return l.fn.call(l.context,t,i,r,s,o),!0}for(f=1,u=new Array(c-1);f<c;f++)u[f-1]=arguments[f];l.fn.apply(l.context,u)}else{var h=l.length,d;for(f=0;f<h;f++)switch(l[f].once&&this.removeListener(e,l[f].fn,void 0,!0),c){case 1:l[f].fn.call(l[f].context);break;case 2:l[f].fn.call(l[f].context,t);break;case 3:l[f].fn.call(l[f].context,t,i);break;case 4:l[f].fn.call(l[f].context,t,i,r);break;default:if(!u)for(d=1,u=new Array(c-1);d<c;d++)u[d-1]=arguments[d];l[f].fn.apply(l[f].context,u)}}return!0};Zt.prototype.on=function(e,t,i){return Bp(this,e,t,i,!1)};Zt.prototype.once=function(e,t,i){return Bp(this,e,t,i,!0)};Zt.prototype.removeListener=function(e,t,i,r){var s=rn?rn+e:e;if(!this._events[s])return this;if(!t)return fc(this,s),this;var o=this._events[s];if(o.fn)o.fn===t&&(!r||o.once)&&(!i||o.context===i)&&fc(this,s);else{for(var a=0,l=[],c=o.length;a<c;a++)(o[a].fn!==t||r&&!o[a].once||i&&o[a].context!==i)&&l.push(o[a]);l.length?this._events[s]=l.length===1?l[0]:l:fc(this,s)}return this};Zt.prototype.removeAllListeners=function(e){var t;return e?(t=rn?rn+e:e,this._events[t]&&fc(this,t)):(this._events=new Yo,this._eventsCount=0),this};Zt.prototype.off=Zt.prototype.removeListener;Zt.prototype.addListener=Zt.prototype.on;Zt.prefixed=rn;Zt.EventEmitter=Zt;Gu=Zt;var Jr={};qr(Jr,"ConnectionType",()=>sr);qr(Jr,"PeerErrorType",()=>Pt);qr(Jr,"BaseConnectionErrorType",()=>tu);qr(Jr,"DataConnectionErrorType",()=>Wu);qr(Jr,"SerializationType",()=>Bc);qr(Jr,"SocketEventType",()=>Qi);qr(Jr,"ServerMessageType",()=>qt);var sr=(function(n){return n.Data="data",n.Media="media",n})({}),Pt=(function(n){return n.BrowserIncompatible="browser-incompatible",n.Disconnected="disconnected",n.InvalidID="invalid-id",n.InvalidKey="invalid-key",n.Network="network",n.PeerUnavailable="peer-unavailable",n.SslUnavailable="ssl-unavailable",n.ServerError="server-error",n.SocketError="socket-error",n.SocketClosed="socket-closed",n.UnavailableID="unavailable-id",n.WebRTC="webrtc",n})({}),tu=(function(n){return n.NegotiationFailed="negotiation-failed",n.ConnectionClosed="connection-closed",n})({}),Wu=(function(n){return n.NotOpenYet="not-open-yet",n.MessageToBig="message-too-big",n})({}),Bc=(function(n){return n.Binary="binary",n.BinaryUTF8="binary-utf8",n.JSON="json",n.None="raw",n})({}),Qi=(function(n){return n.Message="message",n.Disconnected="disconnected",n.Error="error",n.Close="close",n})({}),qt=(function(n){return n.Heartbeat="HEARTBEAT",n.Candidate="CANDIDATE",n.Offer="OFFER",n.Answer="ANSWER",n.Open="OPEN",n.Error="ERROR",n.IdTaken="ID-TAKEN",n.InvalidKey="INVALID-KEY",n.Leave="LEAVE",n.Expire="EXPIRE",n})({});const Vp="1.5.5";class Sb extends Gu.EventEmitter{constructor(e,t,i,r,s,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];const a=e?"wss://":"ws://";this._baseUrl=a+t+":"+i+r+"peerjs?key="+s}start(e,t){this._id=e;const i=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(i+"&version="+Vp),this._disconnected=!1,this._socket.onmessage=r=>{let s;try{s=JSON.parse(r.data),De.log("Server message received:",s)}catch{De.log("Invalid server message",r.data);return}this.emit(Qi.Message,s)},this._socket.onclose=r=>{this._disconnected||(De.log("Socket closed.",r),this._cleanup(),this._disconnected=!0,this.emit(Qi.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),De.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){De.log("Cannot send heartbeat, because socket closed");return}const e=JSON.stringify({type:qt.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){const e=[...this._messagesQueue];this._messagesQueue=[];for(const t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(Qi.Error,"Invalid message");return}if(!this._wsOpen())return;const t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}}class Hp{constructor(e){this.connection=e}startConnection(e){const t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===sr.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){const i=this.connection,r={ordered:!!e.reliable},s=t.createDataChannel(i.label,r);i._initializeDataChannel(s),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){De.log("Creating RTCPeerConnection.");const e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){const t=this.connection.peer,i=this.connection.connectionId,r=this.connection.type,s=this.connection.provider;De.log("Listening for ICE candidates."),e.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(De.log(`Received ICE candidates for ${t}:`,o.candidate),s.socket.send({type:qt.Candidate,payload:{candidate:o.candidate,type:r,connectionId:i},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":De.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(tu.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":De.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(tu.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":De.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},De.log("Listening for data channel"),e.ondatachannel=o=>{De.log("Received data channel");const a=o.channel;s.getConnection(t,i)._initializeDataChannel(a)},De.log("Listening for remote stream"),e.ontrack=o=>{De.log("Received remote stream");const a=o.streams[0],l=s.getConnection(t,i);if(l.type===sr.Media){const c=l;this._addStreamToMediaConnection(a,c)}}}cleanup(){De.log("Cleaning up PeerConnection to "+this.connection.peer);const e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};const t=e.signalingState!=="closed";let i=!1;const r=this.connection.dataChannel;r&&(i=!!r.readyState&&r.readyState!=="closed"),(t||i)&&e.close()}async _makeOffer(){const e=this.connection.peerConnection,t=this.connection.provider;try{const i=await e.createOffer(this.connection.options.constraints);De.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),De.log("Set localDescription:",i,`for:${this.connection.peer}`);let r={sdp:i,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===sr.Data){const s=this.connection;r={...r,label:s.label,reliable:s.reliable,serialization:s.serialization}}t.socket.send({type:qt.Offer,payload:r,dst:this.connection.peer})}catch(r){r!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(Pt.WebRTC,r),De.log("Failed to setLocalDescription, ",r))}}catch(i){t.emitError(Pt.WebRTC,i),De.log("Failed to createOffer, ",i)}}async _makeAnswer(){const e=this.connection.peerConnection,t=this.connection.provider;try{const i=await e.createAnswer();De.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),De.log("Set localDescription:",i,`for:${this.connection.peer}`),t.socket.send({type:qt.Answer,payload:{sdp:i,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(r){t.emitError(Pt.WebRTC,r),De.log("Failed to setLocalDescription, ",r)}}catch(i){t.emitError(Pt.WebRTC,i),De.log("Failed to create answer, ",i)}}async handleSDP(e,t){t=new RTCSessionDescription(t);const i=this.connection.peerConnection,r=this.connection.provider;De.log("Setting remote description",t);const s=this;try{await i.setRemoteDescription(t),De.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await s._makeAnswer()}catch(o){r.emitError(Pt.WebRTC,o),De.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(e){De.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),De.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(Pt.WebRTC,t),De.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(De.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return De.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(i=>{t.addTrack(i,e)})}_addStreamToMediaConnection(e,t){De.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}}class Gp extends Gu.EventEmitter{emitError(e,t){De.error("Error:",t),this.emit("error",new Eb(`${e}`,t))}}class Eb extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}}class Wp extends Gp{get open(){return this._open}constructor(e,t,i){super(),this.peer=e,this.provider=t,this.options=i,this._open=!1,this.metadata=i.metadata}}class Cc extends Wp{static#e=this.ID_PREFIX="mc_";get type(){return sr.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,i){super(e,t,i),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||Cc.ID_PREFIX+ln.randomToken(),this._negotiator=new Hp(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{De.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{De.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){De.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){const t=e.type,i=e.payload;switch(e.type){case qt.Answer:this._negotiator.handleSDP(t,i.sdp),this._open=!0;break;case qt.Candidate:this._negotiator.handleCandidate(i.candidate);break;default:De.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){De.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});const i=this.provider._getMessages(this.connectionId);for(const r of i)this.handleMessage(r);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}}class Tb{constructor(e){this._options=e}_buildRequest(e){const t=this._options.secure?"https":"http",{host:i,port:r,path:s,key:o}=this._options,a=new URL(`${t}://${i}:${r}${s}${o}/${e}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",Vp),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{const e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){De.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==ln.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{const e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===ln.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw De.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}}class Ac extends Wp{static#e=this.ID_PREFIX="dc_";static#t=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return sr.Data}constructor(e,t,i){super(e,t,i),this.connectionId=this.options.connectionId||Ac.ID_PREFIX+zp(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new Hp(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{De.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{De.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{De.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(Wu.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){const t=e.payload;switch(e.type){case qt.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case qt.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:De.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}}class Xu extends Ac{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>Ac.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return De.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;const e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}}class Wl extends Xu{close(e){super.close(e),this._chunkedData={}}constructor(e,t,i){super(e,t,i),this.chunker=new Op,this.serialization=Bc.Binary,this._chunkedData={}}_handleDataMessage({data:e}){const t=rp(e),i=t.__peerData;if(i){if(i.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){const t=e.__peerData,i=this._chunkedData[t]||{data:[],count:0,total:e.total};if(i.data[e.n]=new Uint8Array(e.data),i.count++,this._chunkedData[t]=i,i.total===i.count){delete this._chunkedData[t];const r=gb(i.data);this._handleDataMessage({data:r})}}_send(e,t){const i=sp(e);if(i instanceof Promise)return this._send_blob(i);if(!t&&i.byteLength>this.chunker.chunkedMTU){this._sendChunks(i);return}this._bufferedSend(i)}async _send_blob(e){const t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){const t=this.chunker.chunk(e);De.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(const i of t)this.send(i,!0)}}class wb extends Xu{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=Bc.None}}class Cb extends Xu{_handleDataMessage({data:e}){const t=this.parse(this.decoder.decode(e)),i=t.__peerData;if(i&&i.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){const i=this.encoder.encode(this.stringify(e));if(i.byteLength>=ln.chunkedMTU){this.emitError(Wu.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(i)}constructor(...e){super(...e),this.serialization=Bc.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}}class $u extends Gp{static#e=this.DEFAULT_KEY="peerjs";get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){const e=Object.create(null);for(const[t,i]of this._connections)e[t]=i;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:wb,json:Cb,binary:Wl,"binary-utf8":Wl,default:Wl},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let i;if(e&&e.constructor==Object?t=e:e&&(i=e.toString()),t={debug:0,host:ln.CLOUD_HOST,port:ln.CLOUD_PORT,path:"/",key:$u.DEFAULT_KEY,token:ln.randomToken(),config:ln.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==ln.CLOUD_HOST?this._options.secure=ln.isSecure():this._options.host==ln.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&De.setLogFunction(this._options.logFunction),De.logLevel=this._options.debug||0,this._api=new Tb(t),this._socket=this._createServerConnection(),!ln.supports.audioVideo&&!ln.supports.data){this._delayedAbort(Pt.BrowserIncompatible,"The current browser does not support WebRTC");return}if(i&&!ln.validateId(i)){this._delayedAbort(Pt.InvalidID,`ID "${i}" is invalid`);return}i?this._initialize(i):this._api.retrieveId().then(r=>this._initialize(r)).catch(r=>this._abort(Pt.ServerError,r))}_createServerConnection(){const e=new Sb(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(Qi.Message,t=>{this._handleMessage(t)}),e.on(Qi.Error,t=>{this._abort(Pt.SocketError,t)}),e.on(Qi.Disconnected,()=>{this.disconnected||(this.emitError(Pt.Network,"Lost connection to server."),this.disconnect())}),e.on(Qi.Close,()=>{this.disconnected||this._abort(Pt.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){const t=e.type,i=e.payload,r=e.src;switch(t){case qt.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case qt.Error:this._abort(Pt.ServerError,i.msg);break;case qt.IdTaken:this._abort(Pt.UnavailableID,`ID "${this.id}" is taken`);break;case qt.InvalidKey:this._abort(Pt.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case qt.Leave:De.log(`Received leave message from ${r}`),this._cleanupPeer(r),this._connections.delete(r);break;case qt.Expire:this.emitError(Pt.PeerUnavailable,`Could not connect to peer ${r}`);break;case qt.Offer:{const s=i.connectionId;let o=this.getConnection(r,s);if(o&&(o.close(),De.warn(`Offer received for existing Connection ID:${s}`)),i.type===sr.Media){const l=new Cc(r,this,{connectionId:s,_payload:i,metadata:i.metadata});o=l,this._addConnection(r,o),this.emit("call",l)}else if(i.type===sr.Data){const l=new this._serializers[i.serialization](r,this,{connectionId:s,_payload:i,metadata:i.metadata,label:i.label,serialization:i.serialization,reliable:i.reliable});o=l,this._addConnection(r,o),this.emit("connection",l)}else{De.warn(`Received malformed connection type:${i.type}`);return}const a=this._getMessages(s);for(const l of a)o.handleMessage(l);break}default:{if(!i){De.warn(`You received a malformed message from ${r} of type ${t}`);return}const s=i.connectionId,o=this.getConnection(r,s);o&&o.peerConnection?o.handleMessage(e):s?this._storeMessage(s,e):De.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){const t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){De.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Pt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}const i=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,i),i}call(e,t,i={}){if(this.disconnected){De.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Pt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){De.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}const r=new Cc(e,this,{...i,_stream:t});return this._addConnection(e,r),r}_addConnection(e,t){De.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){const t=this._connections.get(e.peer);if(t){const i=t.indexOf(e);i!==-1&&t.splice(i,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){const i=this._connections.get(e);if(!i)return null;for(const r of i)if(r.connectionId===t)return r;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){De.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(De.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(const e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){const t=this._connections.get(e);if(t)for(const i of t)i.close()}disconnect(){if(this.disconnected)return;const e=this.id;De.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)De.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)De.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(Pt.ServerError,t))}}const Ab="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",Xl="daybreak-ffa6-",Xp=n=>/^[A-HJ-NP-Z2-9]{10}$/.test(n),Rb=()=>Array.from(crypto.getRandomValues(new Uint8Array(10)),n=>Ab[n&31]).join("");function Pb(n){const e=new URL(window.location.href);return e.search="?v=6",e.hash="room="+n,e.href}function $p(n){const e=n.trim().toUpperCase().split("#ROOM=").at(-1).replace(/[\s-]/g,"");return Xp(e)?e:""}function Ib(n,e,t,i,r){if(!Xp(n))throw new Error("Invalid code");let s=!1,o=!1;const a=new Map,l=new $u(e?Xl+n:Xl+crypto.randomUUID(),{secure:!0,debug:0}),c={code:n,isHost:e,slot:e?0:-1,keys:()=>[...a.keys()],send(d,v){for(const[y,_]of a)if(!(v!==void 0&&y!==v)&&!(!_.open||d.k==="state"&&_.dataChannel?.bufferedAmount>16e3))try{_.send(d)}catch{_.close()}},close(){s||(s=!0,clearTimeout(f),a.clear(),l.destroy())}},u=d=>{s||(c.close(),r(d))},f=setTimeout(()=>u("The room did not connect. Check the code and network, then try again."),2e4);function h(d){if(s||!e&&a.size){d.close();return}let v=-1;const y=setTimeout(()=>{d.open||d.close()},18e3);d.on("open",()=>{if(clearTimeout(y),s){d.close();return}if(e){if(v=[1,2,3].find(b=>!a.has(b)),v===void 0){d.send({k:"full"}),setTimeout(()=>d.close(),500);return}}else v=0;a.set(v,d),e&&(d.send({k:"welcome",slot:v}),i("joined",v))});const _=()=>{clearTimeout(y),!(s||a.get(v)!==d)&&(a.delete(v),e?i("left",v):u("The host left or the connection was interrupted."))};d.on("close",_),d.on("error",_);let p=0,T=0;d.on("data",b=>{if(s||a.get(v)!==d||!b||typeof b.k!="string")return;const S=performance.now();if(S-T>1e3&&(T=S,p=0),++p>140){d.close();return}if(!e&&b.k==="full")return u("This room already has four players.");if(!e&&b.k==="welcome"&&[1,2,3].includes(b.slot)&&c.slot===-1){c.slot=b.slot,o=!0,clearTimeout(f),i("open");return}o&&t(b,v)})}return l.on("connection",d=>{e?h(d):d.close()}),l.on("open",()=>{s||o||(e?(o=!0,clearTimeout(f),i("open")):h(l.connect(Xl+n,{reliable:!0,serialization:"json"})))}),l.on("disconnected",()=>{s||setTimeout(()=>{if(!s&&l.disconnected&&!l.destroyed)try{l.reconnect()}catch{}},1500)}),l.on("error",d=>{s||o&&["network","disconnected","socket-error","socket-closed","peer-unavailable","webrtc"].includes(d.type)||u(d.type==="peer-unavailable"?"Room not found. Ask the host to check the code.":d.type==="unavailable-id"?"This code is taken. Create a new room.":"Could not connect to the multiplayer service. Try another network or try again later.")}),c}const hc=32e3;function Db(n,e=-1){const{bass:t,grain:i,tail:r,ping:s,echo:o,spin:a}=tr[n],l=Math.PI*2,{sin:c,exp:u}=Math;let f=(n+1)*71927+173*e;function h(){return f=Math.imul(1664525,f)+1013904223>>>0,f/2147483648-1}const d=e>=0,v=new Float32Array(Math.ceil(hc*(d?.21+o:Math.min(.615,r*1.45+.13))));let y=0,_=0,p=0;const T=2+Math.round(Math.abs(a)),b=Math.floor(o*hc),S=Math.floor(b*1.73);for(let E=0;E<v.length;E++){const C=E/hc,L=h();y+=(L-y)*(.053+i*.087),_+=(L-_)*i;const U=L-p;p=L;let A=0;if(d){const P=s*[.85,.56,.42,1.36][e],g=c(l*P*C)+.47*c(l*P*1.72*C),m=(U*.56+_*.52+g*.22)*u(-C*(122-16*e)),M=c(l*C*(t*2.4-150*C))*u(-C*45);e===0&&(A=m+.4*M+U*.25*u(-Math.abs(C-o*.48)*350)),e===1&&(A=.35*m+(.35*_+y)*c(Math.PI*Math.min(1,C/.16))**2*(.6+.4*c(l*T*C/.16))),e===2&&(A=m*1.4+M*.57+Lb(C,o,U)),e===3&&(A=m+.22*g*u(-C*36)+.11*c(l*(P*.28+C*800)*C)*u(-14*C))}else{const P=C/r,g=c(l*(t*C*.71+(1-u(-C*83))*t*.015)),m=c(l*C*s*(.64+.44*u(-110*C))),M=y*3.5+(_-y)*.53,w=n===8||n===1?u(-Math.abs(C-o)*230):0,I=[2,3,5,12,14].includes(n)?.72+.28*c(l*C*t*.75):1;A=g*.56*u(-4*P)+M*u(-4.6*P)*I+(.55*U+.25*m)*(u(-C*(73+i*72))+w*.44)+.17*c(l*s*.37*C+c(C*151)*3)*u(-8*P),n>=15&&(A+=.14*c(l*C*(n===17?245:860)*(1-.48*C))*u(-4*P)),(n===6||n===16)&&(A+=(.47*U+.6*y)*u(-Math.abs(C-r*.78)*210)+_*.15*u(-Math.abs(C-r*.61)*64)),E>b&&(A+=.245*v[E-b]),E>S&&(A+=.148*v[E-S])}v[E]=Math.tanh(A*1.37)*Math.min(1,C*4200,(v.length-E)/520)}return v}const Lb=(n,e,t)=>.51*t*Math.exp(-Math.abs(n-e*.66)*240),$l=new Map;function Yh(n,e,t,i,r,s,o,a=-1){if(t.size>=i||!r||r.melee)return;const l=r.id*5+a;if(!$l.has(l)){const h=Db(r.id,a),d=n.createBuffer(1,h.length,hc);d.copyToChannel(h,0),$l.set(l,d)}const c=n.createBufferSource(),u=n.createGain();c.buffer=$l.get(l),c.playbackRate.value=.984+Math.random()*.032,u.gain.value=o*(a<0?.48+.14*r.weight:.34),c.connect(u);const f=s&&n.createStereoPanner?n.createStereoPanner():null;f?(f.pan.value=Math.max(-1,Math.min(1,s)),u.connect(f),f.connect(e)):u.connect(e),t.add(c),c.onended=()=>{t.delete(c),c.disconnect(),u.disconnect(),f?.disconnect()},c.start()}let rt,Ds,Un,nu,kr=!1,Ya=1;const iu=new Map,Os=new Set,ru=22,Ao=new Map;let zs=null,su=0,ws=0;const ou=new Map;function jp(n){if(!Ao.has(n)){const e=rt,t=fetch("./andrew-"+n+".mp3").then(i=>{if(!i.ok)throw Error("Audio unavailable");return i.arrayBuffer()}).then(i=>e.decodeAudioData(i)).catch(()=>(Ao.delete(n),null));Ao.set(n,t)}return Ao.get(n)}function ra(){su++,zs&&(zs.stop(),zs=null),ws=0}async function dc(n,e=1){if(kr||!rt||!["pick","up","down","retry","card"].includes(n))return;const t=n==="pick"?5:n==="card"?e===1?4:2:n==="retry"?3:1;if(ws>t||t===1&&(ws===1||rt.currentTime-(ou.get(n)??-1/0)<3))return;t===1&&ou.set(n,rt.currentTime),ra(),ws=t;const i=su,r=await jp(n);if(i!==su)return;if(!r||kr||rt.state==="closed"){ws=0;return}const s=rt.createBufferSource(),o=rt.createGain();s.buffer=r,o.gain.value=e*1.14,s.connect(o).connect(Un),s.onended=()=>{s.disconnect(),o.disconnect(),zs===s&&(zs=null,ws=0)},zs=s,s.start()}const qh={fire:.035,rival:.075,slide:.28,slam:.14,land:.12,hit:.042,kill:.06,hurt:.15,incoming:.13,wave:.5,win:1,lost:1,reload:0,pickup:.12,swipe:.12,jump:.18,step:.11,select:.045};function Yp(){const n=globalThis.AudioContext||globalThis.webkitAudioContext;if(n){if(!rt||rt.state==="closed"){try{rt=new n({latencyHint:"interactive"})}catch{return}if(iu.clear(),Os.clear(),Ao.clear(),ou.clear(),Ds=rt.createGain(),Ds.gain.value=kr?0:.72,Un=rt.createDynamicsCompressor(),Un.threshold.value=-11,Un.knee.value=9,Un.ratio.value=6,Un.attack.value=.002,Un.release.value=.1,Un.connect(Ds),Ds.connect(rt.destination),document.getElementById("portraits"))for(const t of["pick","card","up","down","retry"])jp(t);nu=rt.createBuffer(1,rt.sampleRate,rt.sampleRate);const e=nu.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=2*Math.random()-1}rt.state!=="running"&&rt.resume().catch(()=>{})}}function Ub(n){kr=!!n,kr&&ra(),!(!Ds||rt.state==="closed")&&Ds.gain.setTargetAtTime(kr?0:.72,rt.currentTime,.007)}function Nb(n,e,t,i,r,s,o,a=.003,l=0){if(Os.size>=ru)return;const c=n+e;let u,f;t==="noise"?(u=rt.createBufferSource(),u.buffer=nu,f=rt.createBiquadFilter(),f.type="bandpass",f.Q.value=.85,u.connect(f)):(u=f=rt.createOscillator(),u.type=t);const h=f.frequency;h.setValueAtTime(i,c),h.exponentialRampToValueAtTime(r,c+o*.69);const d=rt.createGain();d.gain.setValueAtTime(0,c),d.gain.linearRampToValueAtTime(s,c+a),d.gain.exponentialRampToValueAtTime(1e-4,c+o-.004),d.gain.linearRampToValueAtTime(0,c+o),f.connect(d);const v=l&&rt.createStereoPanner?rt.createStereoPanner():null;v?(v.pan.value=l,d.connect(v),v.connect(Un)):d.connect(Un),Os.add(u),u.onended=()=>{Os.delete(u),u.disconnect(),f!==u&&f.disconnect(),d.disconnect(),v&&v.disconnect()},t==="noise"?u.start(c,Math.random()*.38):u.start(c),u.stop(c+o+.002)}function Hr(n,e,t=!1,i=0,r=1){if(kr||!rt||rt.state==="closed"||!Object.hasOwn(qh,n))return;const s=rt.currentTime;if(s-(iu.get(n)??-1)<qh[n])return;iu.set(n,s);const o=(...c)=>Nb(s,...c),a=(c,u=0,f=.115,h=.24,d=0)=>o(u,"sine",c*1.008,c,f,h,.006,d),l=.964+Math.random()*.072;switch(n){case"slam":o(0,"noise",1580,69,.49*r,.47,.003),o(0,"sine",139,31,.71*r,.58,.003),o(.07,"noise",311,108,.36*r,.51,.019),o(.024,"triangle",370,62,.18*r,.28,.002);break;case"slide":o(0,"noise",2080,190,.31,.49,.027),o(.02,"noise",560,73,.26,.55,.063);break;case"land":o(0,"sine",118,49,.24,.14),o(.006,"noise",530,124,.25,.18);break;case"rival":case"fire":{const u=n==="rival"?.32*r:1;if(t||e?.melee){o(0,"noise",e?.kind==="blade"?4600:1050,266,.36*u,.2,.016,i),o(.047,"sine",167,52,.33*u,.118,.005,i);break}Yh(rt,Un,Os,ru,e,i,u);break}case"hit":o(0,"noise",6750,1830,.15,.049,.001),o(0,"triangle",1830*l,890,.133,.067,.001);break;case"kill":o(0,"noise",4310*l,402,.31,.208,.002),o(.005,"sine",181,39,.35,.288),a(790,.013,.13,.161,-.22),a(1184,.065,.13,.22,.22);break;case"hurt":o(0,"noise",1160,128,.32,.278,.004),o(.003,"triangle",207,51,.337,.297),o(.041,"sine",89,57,.29,.35,.039);break;case"incoming":o(0,"triangle",760,217,.096,.253,.013,.12),o(.014,"noise",4070,431,.124,.236,.041,-.12);break;case"wave":o(0,"sine",69,132,.185,.53,.021),a(330,0,.135,.335,-.18),a(494,.106,.126,.324,.2),a(659,.205,.115,.429);break;case"win":[392,494,587,784,1175].forEach((c,u)=>a(c,.092*u,.15,.52,u%2?.2:-.2)),a(196,.274,.179,.702);break;case"lost":o(0,"triangle",220,147,.168,.53,.024),o(.207,"sine",164,73,.21,.81,.036),o(.446,"triangle",110,73,.121,.53,.01);break;case"reload":Yh(rt,Un,Os,ru,e,[-.21,-.32,-.15,.12][t],1,t);break;case"pickup":a(587,.004,.14,.164,-.17),a(880,.052,.13,.215,.17),a(1175,.111,.101,.301);break;case"swipe":o(.09,"noise",550,7500,.11,.16,.04),a(986,.16,.047,.14),a(1479,.225,.055,.17);break;case"jump":o(0,"noise",356,1967,.16,.223,.041),o(0,"sine",100,173,.094,.162,.021);break;case"step":Ya*=-1,o(0,"noise",331*l,121,.21,.136,.003,Ya*.16),o(.012,"noise",1728*l,708,.086,.083,.012,Ya*.17),o(.008,"sine",108*l,62,.091,.108,.005,Ya*.16);break;case"select":o(0,"sine",642,986,.085,.071,.002);break}}function kb(n,e){const t=ue=>n.querySelector('[data-part="'+ue+'"]'),i=t("studio"),r=t("mode"),s=t("prev"),o=t("next"),a=t("view"),l=t("fire"),c=t("reload"),u=new Hd({canvas:i,alpha:!0,antialias:!0}),f=new F0,h=new un(65,1,.015,9),d=new Vt,v=new Vt,y=new jo(16773079,2.7),_=new jo(11654655,3.1);y.position.set(-1,5,3),_.position.set(3,2,-2),f.add(d,y,_,new Fu(16777215,11782364,1.89)),d.add(v);const p=et.filter(ue=>!ue.melee);let T,b,S,E,C,L=!0,U=null,A,P,g,m,M=!1,w=0,I=performance.now(),x,R=0;function D(ue){L=ue,a.textContent=L?"First person":"Inspect",i.style.cursor=L?"grab":"default",d.visible=L,L?v.add(E):S.add(E),b.visible=!L,r.textContent=L?"Drag to rotate":"First person"}function k(ue){b&&(S.add(E),b.userData.dispose(),f.remove(b)),T=p[(ue+p.length)%p.length],b=np(T.id),S=b.children[0],E=b.userData.prop,f.add(b);const $=new Fi().setFromObject(E);v.position.copy($.getCenter(new H)).negate(),C=$.getSize(new H),d.rotation.set(.14,1.28,-.065,"YXZ"),A=T.capacity,g=m=P=0,M=!1,w=0,n.style.setProperty("--finish",T.color),t("label").textContent=T.name,t("number").textContent=String(T.id+1).padStart(2,"0")+" / "+p.length,t("detail").textContent=T.description,t("time").textContent=T.refill.toFixed(2)+"s reload",D(L)}k(e);function O(){P>0||(M=!1,g=0,D(!1),P=T.refill,r.textContent="Reloading")}function V(){if(!(P||m>.001||g)){if(!A)return O();D(!1),g=Math.min(A,T.burst),W()}}function W(){b.userData.fire(),Hr("fire",T),A--,g--,m=g?T.gap:T.delay*(T.mode==="Ramp"?1-.49*w:1)-(T.burst-1)*T.gap,w=Math.min(1,w+.2)}l.onpointerdown=ue=>{ue.button===0&&(Yp(),l.setPointerCapture(ue.pointerId),M=!0,V())},l.onlostpointercapture=()=>{M=!1},l.onclick=ue=>{ue.detail||V()},c.onclick=O,s.onclick=()=>k(T.id-1),o.onclick=()=>k(T.id+1),a.onclick=()=>D(!L),i.onpointerdown=ue=>{L&&(i.setPointerCapture(ue.pointerId),U={x:ue.clientX,y:ue.clientY,rot:d.rotation.clone()})},i.onpointermove=ue=>{!U||!L||(d.rotation.y=U.rot.y+(ue.clientX-U.x)*.014,d.rotation.x=Qn.clamp(U.rot.x+(ue.clientY-U.y)*.01,-1.4,1.4))},i.onlostpointercapture=()=>{U=null};function K(ue){const $=Math.min((ue-I)*.001,.1);R+=$,I=ue;const G=i.clientWidth,q=i.clientHeight;if(!G||!q){x=requestAnimationFrame(K);return}const X=Math.min(devicePixelRatio,1.75);if((i.width!==Math.floor(G*X)||i.height!==Math.floor(q*X))&&(u.setPixelRatio(X),u.setSize(G,q,!1),h.aspect=G/q,h.updateProjectionMatrix()),d.position.x=-.097*C.z*Math.sin(2*d.rotation.y),d.position.y=.019*C.y,d.position.z=-Math.max(C.z/(h.aspect*.95),C.y*1.29,C.z*(.555+.42*Math.abs(Math.cos(d.rotation.y))**3)),M||(w=Math.max(0,w-$*3)),m=Math.max(0,m-$),P){const ae=1-P/T.refill;P=Math.max(0,P-$),jl(T,ae,1-P/T.refill,Hr),P||(A=T.capacity,r.textContent="First person")}else m||(g?W():M&&T.auto&&A?V():A||O());c.disabled=a.disabled=l.disabled=P>0,t("ammo").textContent=A+" / "+T.capacity,t("bar").style.transform="scaleX("+(P?1-P/T.refill:A/T.capacity)+")",b.position.set(-.079,.142,-.006),b.userData.update(R,$,0,h.aspect,0,P?1-P/T.refill:0,A),u.render(f,h),x=requestAnimationFrame(K)}return K(I),()=>{cancelAnimationFrame(x),S.add(E),b.userData.dispose(),u.dispose(),u.forceContextLoss(),n.style.removeProperty("--finish")}}const ne=n=>document.getElementById(n),qp=n=>String(n).padStart(2,"0"),ei=n=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+{melee:"M4 13V8a2 2 0 0 1 4 0V5a2 2 0 0 1 4 0v1a2 2 0 0 1 4 0v2a2 2 0 0 1 4 0v6l-3 5v2H8v-2l-5-5v-2a2 2 0 0 1 3-2l3 3h5m-6-5v3m4-5v5m4-3v3",tune:"M2 5h4m4 0h12M2 12h12m4 0h4M2 19h6m4 0h10M6 5a2 2 0 1 1 4 0 2 2 0 1 1-4 0m8 7a2 2 0 1 1 4 0 2 2 0 1 1-4 0m-6 7a2 2 0 1 1 4 0 2 2 0 1 1-4 0",sound:"M3 9h4l5-4v14l-5-4H3ZM16 8q4 4 0 8m3-11q7 7 0 14",mute:"M3 9h4l5-4v14l-5-4H3ZM16 9l6 6m0-6-6 6",full:"M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6",bars:"M3 5h18M3 12h18M3 19h18",next:"M9 5l7 7-7 7",prev:"M15 5l-7 7 7 7",pin:"M12 22C7 15 4 13 4 9a8 8 0 0 1 16 0c0 4-3 6-8 13ZM9 9a3 3 0 1 1 6 0 3 3 0 1 1-6 0",down:"M5 9l7 7 7-7",arrow:"M2 12h19m-8-8 8 8-8 8",close:"M5 5l14 14M19 5 5 19",plus:"M4 12h16M12 4v16",pause:"M8 4h2v16H8zM15 4h2v16h-2z",jump:"M5 10l7-7 7 7M5 19l7-7 7 7",slide:"M3 19h18M5 14h6l5-6 4 1M9 10h4m4-6a1.4 1.4 0 1 0 .1 0",reload:"M4 8a9 9 0 1 1 0 8M4 3v6h6",target:"M4 12a8 8 0 1 1 16 0 8 8 0 1 1-16 0M1 12h6m10 0h6M12 1v6m0 10v6",zoom:"M3 10a7 7 0 1 1 14 0 7 7 0 1 1-14 0m12 5 6 6M7 10h6m-3-3v6",0:"M7 7l8-4 8 4v10l-8 4-8-4V7m0 0 8 4 8-4m-8 4v10M1 10h3m-4 4h4",1:"M3 5h18q1 0 1 1v12q0 1-1 1H3q-1 0-1-1V6q0-1 1-1M2 10h20M6 15h4m4 0h3",2:"M4 12l8-8 8 8M4 21l8-8 8 8",4:"M12 2v13m-5-5 5 5 5-5M2 15l5 4h10l5-4M3 7l2 5m16-5-2 5M8 22h8",3:"M6 21C13 15 0 12 6 5M12 18C18 11 6 11 12 3M18 21C25 15 12 12 18 5"}[n]+'"/></svg>';document.querySelectorAll("[data-icon]").forEach(n=>n.innerHTML=ei(n.dataset.icon));let qo,sa=null,Jh;function Gr(n){clearTimeout(Jh),ne("toast").textContent=n,Jh=setTimeout(()=>ne("toast").textContent="",2900)}function Gt(){qo?.(),qo=null,sa=null,ne("overlay").hidden=!0,ne("lobby").inert=!1}function Bn(n,e,t,i){qo?.(),qo=null;const r=ne("choices");ne("title").textContent=n,ne("details").innerHTML=e,r.replaceChildren(),sa=i,ne("close").hidden=!i,ne("overlay").hidden=!1,ne("lobby").inert=!0,t.forEach(([s,o],a)=>{const l=document.createElement("button");l.textContent=s,l.className=a?"edge":"primary",l.onclick=o,r.append(l)}),ne("panel").scrollTop=0}ne("close").onclick=()=>sa?.();ne("overlay").onclick=n=>{n.target===ne("overlay")&&sa?.()};document.addEventListener("keydown",n=>{n.key==="Escape"&&!ne("overlay").hidden&&(n.preventDefault(),n.stopImmediatePropagation(),sa?.())},!0);function Jp(n,e=Gt){const t=()=>ju(e);Bn("Weapon preview",`
    <section id="bench">
      <header><button aria-label="Previous weapon" data-part="prev">${ei("prev")}</button>
        <div><span data-part="number"></span><b data-part="label"></b></div>
        <button aria-label="Next weapon" data-part="next">${ei("next")}</button>
      </header>
      <div class="well"><canvas data-part="studio" aria-label="3D weapon preview"></canvas>
        <span data-part="mode"></span><span data-part="ammo"></span><i data-part="bar"></i></div>
      <div class="bench-meta"><span data-part="detail"></span><span data-part="time"></span></div>
      <div class="bench-actions"><button data-part="fire">${ei("target")} Fire</button>
        <button data-part="reload">${ei("reload")} Reload</button>
        <button data-part="view">First person</button></div>
    </section>`,[["Back to ladder",t]],t);try{qo=kb(ne("panel"),n)}catch(i){console.error(i),ne("details").textContent="Preview unavailable. Check WebGL and try again."}}function ju(n=Gt){Bn("Weapon ladder","<p>One elimination per weapon. Finish with fists to win. Quick melee "+(matchMedia("(pointer:coarse)").matches?"(fist button)":"(V)")+' drops your rival one stage and keeps you on yours. Pick a gun to preview it.</p><div class="tiers">'+et.map((e,t)=>(e.melee?'<div class="line">':'<button class="line" data-gear="'+t+'">')+"<span>"+qp(t+1)+'</span><b style="color:'+e.color+'">'+e.name+"</b><small>"+e.family+"<em>"+e.action+"</em></small>"+(e.melee?"</div>":ei("next")+"</button>")).join("")+"</div>",[["Back",n]],n);for(const e of ne("details").querySelectorAll("[data-gear]"))e.onclick=()=>Jp(Number(e.dataset.gear),n)}function Vc(n,e){return'<div class="line"><b>Runner</b><span>Points</span><span>Outs</span></div>'+Yd(n.players).map(t=>'<div class="line '+(e===t.id?"me":"")+'"><span style="color:'+st[t.hero].color+'">'+st[t.hero].name+"</span><b>"+qn[t.id]+(e===t.id?" · You":t.bot?" · Bot":"")+"</b><strong>"+t.score+"</strong><strong>"+t.deaths+"</strong></div>").join("")}function Fb(){const n=ne("radar").getContext("2d"),e=new Image;e.src="./map.png?v=2";let t=[],i=0,r=0,s=null,o="",a=0,l=0,c=0,u=0,f={},h=-1;function d(_,p){ne("hud").hidden=!1,ne("lobby").hidden=!0,document.body.dataset.view="play",document.body.style.setProperty("--accent",st[p.hero].color),ne("glyph").innerHTML=ei(p.hero),ne("skillName").textContent=st[p.hero].power,ne("road").textContent=_.name,ne("message").textContent="",ne("state").textContent="",t=[],s=null,ne("damageNumber").textContent="",f={},h=-1,ne("caption").textContent="",i=r=a=l=c=u=0}function v(_,p,T){n.clearRect(0,0,300,300),n.save(),n.translate(150,150),n.scale(2.4,2.4),n.beginPath(),n.arc(0,0,55,0,7),n.clip(),e.naturalWidth&&n.drawImage(e,-T.center.x-252,-T.center.z-369,504,738),n.strokeStyle="#ffa470",n.lineWidth=1,n.stroke(),n.translate(-T.center.x,-T.center.z);for(const b of _.players)b.id===p.id||!b.hp||_.clock-b.lastFire>1.25&&Math.hypot(b.x-p.x,b.z-p.z)>12||(n.beginPath(),n.arc(b.x,b.z,2.55,0,7),n.fillStyle="#ff542b",n.fill());n.translate(p.x,p.z),n.rotate(-p.yaw),n.beginPath(),n.moveTo(0,-5),n.lineTo(3.8,3.8),n.lineTo(0,2),n.lineTo(-3.8,3.8),n.closePath(),n.fillStyle="white",n.fill(),n.restore()}function y(_,p,T,b,S,E){const C=et[p.stage],L=st[p.hero];u+=b,i-=b,r-=b,a-=b,l>0&&(l-=b)<=0&&(ne("caption").textContent=""),p.hero===1&&f.life&&p.life>f.life&&dc("retry"),c-=b;function U(x){ne("message").textContent=x,a=1.65}for(const x of S)if(x.type==="cast"){if(x.id===p.id&&(E("fire",et[x.stage],x.side),x.hit.length&&(i=.205,o=x.critical?"#ffce50":"#ffffff",ne("damageNumber").textContent=x.amount+(x.critical?"  CRIT":""),E("hit"))),x.id!==p.id){const R=x.at[0]-p.x,D=x.at[2]-p.z,k=Math.hypot(R,D);k<47&&E("rival",et[x.stage],x.side,(R*Math.cos(p.yaw)-D*Math.sin(p.yaw))/Math.max(1,k),1-k/47)}x.hit.includes(p.id)&&(s=Math.atan2(x.at[0]-p.x,p.z-x.at[2]),r=.31,E("hurt"))}else if(x.type==="point")t.push({text:qn[x.id]+"  /  <b>"+(x.crush?"Gravity Crush":x.side?"Bash":et[x.stage].name)+"</b>  /  "+qn[x.out]+(x.setback?"  −1":""),end:u+4.2}),x.id===p.id?(E("kill"),o="#ff6845",i=.31,U(x.crush?"Crush   /   "+qn[x.out]:x.side?qn[x.out]+(x.setback?"  −1 stage":" out"):x.earned?(x.critical?"Headshot":"Elimination")+"   /   "+(C.kind==="fists"?"Final stage":C.name):"Double elimination")):x.out===p.id&&x.setback&&U("Setback   /   −1 stage");else if(x.type==="slam"){const R=Math.hypot(p.x-x.at[0],p.z-x.at[2]);R<34&&E("slam",null,!1,0,1-R/34),x.id===p.id&&(x.hit.length?(i=.32,o=st[4].color,ne("damageNumber").textContent=x.amount,U("Gravity Crush   /   "+x.amount+" damage")):U("Gravity Crush   /   Miss")),x.hit.includes(p.id)&&(r=.44,s=null,E("hurt"))}else if(x.type==="quip"&&x.id===p.id&&p.hero===1)dc(x.line);else if(x.type==="receipt"&&x.target!==null)x.id===p.id&&(E("hit"),i=.23,o="#48e3ff",ne("damageNumber").textContent="",U("Card hit   /   "+Math.round(x.damage)+" damage")),x.target===p.id&&(r=.31,s=null,E("hurt"));else if(x.type==="power"){const R=_.players.find(D=>D.id===x.id);if(R?.hero===1){const D=Math.hypot(p.x-R.x,p.z-R.z);(x.id===p.id||D<20&&T.world.clear(p.x,p.z,R.x,R.z))&&(dc("card",x.id===p.id?1:.58*(1-D/24)),x.id===p.id&&(E("swipe"),ne("caption").textContent="“Here, put it on my card!”",l=1.85))}else x.id===p.id&&(E("pickup"),U(L.power))}if(p.hp>0&&_.clock>0){p.sliding&&!f.sliding&&E("slide"),f.airborne&&p.grounded&&E("land"),p.wall&&!f.wall&&E("slide");const x=f.stage===p.stage&&f.life===p.life&&f.reload&&f.reload>=p.reload?1-f.reload/C.refill:0;p.reload?jl(C,x,1-p.reload/C.refill,E):x>0&&p.ammo===C.capacity&&jl(C,x,1,E),p.speed>1&&p.grounded&&!p.sliding&&c<=0&&(E("step"),c=p.speed>7?.265:.37)}f={stage:p.stage,wall:p.wall,airborne:!p.grounded,sliding:p.sliding,reload:p.reload,life:p.life},ne("marker").style.opacity=i>0?1:0,ne("marker").style.color=o,ne("damageNumber").style.color=o,ne("damageNumber").style.opacity=Math.min(1,Math.max(0,(i+.25)*6)),ne("bearing").hidden=s===null||r<=0||!p.hp,ne("bearing").hidden||(ne("bearing").style.transform="translate(-50%,-50%) rotate("+(s+p.yaw)+"rad)"),ne("injury").style.opacity=Math.max(0,r*2,p.hp>0?.28-p.hp/125:0);const{aim:A,fov:P}=pu(p);ne("scope").hidden=!p.hp||C.kind!=="scope"||A<=.87;const g=(td(p,C)+C.cone*.38*(1-.23*p.ads))*innerHeight/(2*Math.tan(P*Math.PI/360));ne("cross").style.setProperty("--gap",Math.min(48,4+g)+"px"),ne("cross").classList.toggle("ads",A>.88&&!C.cone),ne("cross").classList.toggle("close",C.melee),ne("cross").hidden=!p.hp||_.clock<0,a<=0&&(ne("message").textContent=""),p.stage!==h&&(h=p.stage,ne("hud").style.setProperty("--gear",C.color),ne("progress").innerHTML=et.map((x,R)=>'<i class="'+(R===h?"now":R<h?"done":"")+'"></i>').join(""),ne("action").textContent=C.description,ne("tier").textContent=qp(p.stage+1)+" / "+C.name,ne("after").textContent=et[h+1]?"Next   /   "+et[h+1].name:"Final stage");const m=Yd(_.players),M=m.findIndex(x=>x.score===p.score)+1;ne("rank").textContent="#"+M+"   /   "+p.score+" of "+et.length,ne("miniRanks").textContent=m[0].score?M>1?qn[m[0].id]+" leads · "+m[0].score:m[1]?.score===p.score?"Tied for the lead":"Leading by "+(p.score-(m[1]?.score??0)):"First to "+et.length,ne("hp").textContent="+ "+Math.ceil(p.hp),ne("health").firstElementChild.style.width=100*p.hp/bc(p)+"%",ne("fuel").textContent=p.wall?"Wall run":p.sliding?"Slide":p.running?"Sprint":p.airJump?"Thrust":"Air",ne("ammo").textContent=C.melee?"":p.ammo+" / "+C.capacity,ne("ammo").classList.toggle("low",p.ammo<=C.capacity*.23),ne("reload").hidden=ne("aim").hidden=ne("melee").hidden=C.melee,ne("throwGas").hidden=p.hero!==3,ne("throwGas").textContent=p.gasCool?Math.ceil(p.gasCool)+"s":"Gas",ne("skillName").textContent=L.power,ne("gasTimer").hidden=p.hero!==3,p.hero===3&&(ne("gasTimer").textContent="G  /  Stink grenade"+(p.gasCool?" · "+Math.ceil(p.gasCool)+"s":"")),ne("cool").textContent=p.slam?"▼":p.active&&p.hero!==1?Math.ceil(p.active)+"s":p.cool?Math.ceil(p.cool)+"s":matchMedia("(pointer:coarse)").matches?"Ready":"Q",ne("status").textContent=!p.hp||_.clock<0?"":p.slam?"Gravity Crush":p.safe?"Respawn shield":p.reload?"Reloading":Math.hypot(p.x-T.center.x,p.z-T.center.z)>T.radius-2?"Arena edge":"",p.poison&&p.hp&&(ne("status").textContent="Poisoned");const w=_.clock<0?"Gun Game<b>"+Math.ceil(-_.clock)+"</b>First to "+et.length:p.hp?_.clock<.62?"<b>Go</b>":"":"Outplayed by "+qn[p.by]+"<b>Respawn in "+Math.ceil(p.dead)+"</b>Stage "+(p.stage+1);ne("state").innerHTML!==w&&(ne("state").innerHTML=w),t=t.filter(x=>x.end>u).slice(-3);const I=t.map(x=>"<div>"+x.text+"</div>").join("");ne("feed").innerHTML!==I&&(ne("feed").innerHTML=I),v(_,p,T)}return{begin:d,frame:y}}const wn=U2.filter(n=>!n.roam),Zp=Fb(),Cs=1/60,Yu=(n,e)=>{try{return localStorage.getItem("daybreak-"+n)??e}catch{return e}};function au(n,e){try{localStorage.setItem("daybreak-"+n,e)}catch{}}const qu=n=>n.name.toLowerCase().replaceAll(" ","-"),Rc=new URLSearchParams(window.location.search),Ob=Math.max(0,st.findIndex(n=>qu(n)===Rc.get("runner")));let En=Math.max(0,wn.findIndex(n=>qu(n)===(Rc.get("arena")||Rc.get("explore")))),or=Yu("v1-muted","0")==="1",Tn=3,ot=null,On=0,Ct=[{id:0,hero:Ob,locked:!1}],kn=!1,Wr,Ju,lr,bn=0,Jo,gt,vi,kt="lobby",js={},er=[],dr=!1,pc=0,Ro=0,Pc=!0,Zu=!1,cu=0,mc=0,Zo=0,Ku=new Set,Kp=0;const Ft=()=>!ot||ot.isHost,ki=()=>Ct.find(n=>n.id===On),di=()=>gt?.players.find(n=>n.id===On),Qp=()=>kt==="game"&&!dr,Bt=eb(ne("screen"),{active:Qp,pause:du,board:nf,sound:Hr});ne("stageCount").textContent=et.length;Bt.adsSpeed=Yu("aim-speed",.88);Bt.sensitivity=Yu("v1-sense",1);const Ic=n=>Number.isInteger(n)&&n>=0&&n<st.length,em=n=>Number.isInteger(n)&&!!wn[n],Ki=n=>Number.isInteger(n)&&n>=0&&n<=6,Fr=()=>kt!=="lobby",ti=()=>Ct.length,tm=()=>4-ti();function nm(){Ub(or),ne("audio").innerHTML=ei(or?"mute":"sound"),ne("audio").ariaLabel=or?"Enable sound":"Mute sound"}nm();document.addEventListener("click",n=>{n.target.closest("button")&&(Yp(),Hr("select"))},!0);ne("audio").onclick=()=>{or=!or,au("v1-muted",+or),nm()};ne("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Gr("Fullscreen unavailable in this browser")}};function im(n=Gt){const e=matchMedia("(pointer:coarse)").matches?[["Move and sprint","Push left stick"],["Look","Drag on the right"],["Jump twice","Tap up twice"],["Slide","Slide while moving"],["Wall run","Jump beside a wall, keep moving"],["Melee","Fist button"],["Semi-auto / Burst","Tap for each shot / burst"],["Ability","Bottom center"],["Scoreboard","Hold rank"]]:[["Move / Sprint","WASD / Shift"],["Look / Aim down sights","Mouse / Right click"],["Fire / Reload","Left click or F / R"],["Semi-auto / Burst","Click once per shot or burst"],["Quick melee","V"],["Slide while moving","C or Control"],["Jump / Boost","Space twice · hold for lift"],["Wall run / Kick off","Jump alongside a wall / Space"],["Ability / Stink grenade","Q / G"],["Standings / Pause","Tab / Esc or P"]];Bn("Controls",e.map(([t,i])=>'<div class="line"><span>'+t+"</span>"+i+"</div>").join("")+'<label class="line">Look speed <input id="sense" type="range" min=".25" max="2.5" step=".05" value="'+Bt.sensitivity+'"></label><label class="line">Aim speed <input id="aimSpeed" type="range" min=".25" max="1.75" step=".01" value="'+Bt.adsSpeed+'"></label><div class="line"><span>Sound</span><button id="toggle">'+(or?"Off":"On")+'</button></div><small>Map data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>. <a href="./credits.txt" target="_blank" rel="noopener">All credits</a></small>',[["Back",n]],n),ne("sense").oninput=t=>{Bt.sensitivity=t.target.value,au("v1-sense",Bt.sensitivity)},ne("aimSpeed").oninput=t=>{Bt.adsSpeed=t.target.value,au("aim-speed",Bt.adsSpeed)},ne("toggle").onclick=()=>{ne("audio").click(),ne("toggle").textContent=or?"Off":"On"}}ne("controls").onclick=()=>im();ne("ladder").onclick=()=>ju();function Qu(n){if(!(!Ft()||Fr()||!em(n))){En=n;for(const e of Ct)e.locked=!1;ar()}}ne("prev").onclick=()=>Qu((En+wn.length-1)%wn.length);ne("next").onclick=()=>Qu((En+1)%wn.length);ne("choose").onclick=()=>{Bn("Choose arena",wn.map((n,e)=>'<button class="line '+(e===En?"me":"")+'">'+n.name+ei("next")+"</button>").join(""),[["Back",Gt]],Gt),Array.from(ne("details").children).forEach((n,e)=>n.onclick=()=>{Qu(e),Gt()})};ne("bots").onchange=n=>{Tn=Number(n.target.value),ar()};const rm=[0,2,3,1,...st.slice(4).map((n,e)=>e+4)],zb=rm.map(n=>{const e=st[n],t=document.createElement("button");return t.className="portrait",t.style.setProperty("--paint",e.color),t.dataset.hero=n,t.innerHTML='<span class="art"><i></i></span><b>'+e.name+"</b>",t.onclick=()=>{n===1?dc("pick"):ra(),ef(n,!1)},ne("portraits").append(t),t});function Xr(){const n=ki();if(!n)return;const e=st[n.hero];document.body.style.setProperty("--accent",e.color),ne("hero").dataset.hero!==String(n.hero)&&(ne("hero").dataset.hero=n.hero,ne("hero").classList.remove("arrive"),ne("hero").offsetWidth,ne("hero").classList.add("arrive")),ne("runner").textContent=e.name,ne("power").textContent=e.power,ne("powerIcon").innerHTML=ei(n.hero),ne("info").textContent=e.info,n.hero===3&&matchMedia("(pointer:coarse)").matches&&(ne("info").textContent="Drop a poison cloud or tap Gas to throw a stink grenade."),zb.forEach((t,i)=>{t.setAttribute("aria-pressed",rm[i]===n.hero),t.disabled=!!n.locked||kn}),ne("site").textContent=wn[En].name;for(const t of["next","prev","choose","bots"])ne(t).disabled=!Ft()||kn;ne("bots").innerHTML=Array.from({length:tm()+1},(t,i)=>'<option value="'+i+'">'+(i?i+" bot rival"+(i===1?"":"s"):"No bots")+"</option>").join(""),ne("bots").value=Tn,ne("count").textContent=ti()+"/4",ne("roster").innerHTML=Ct.map(t=>'<div class="person"><span class="slot"><i style="--paint:'+st[t.hero].color+'" class="'+(t.locked?"solid":"")+'"></i>'+qn[t.id]+(t.id===On?" · You":t.id===0?" · Host":"")+'</span><em class="'+(t.locked?"locked":"")+'">'+(t.locked?st[t.hero].name:"Picking")+"</em></div>").join("")+('<div class="person empty">'+ei("plus")+" Open slot</div>").repeat(4-ti()),ne("invite").disabled=ne("join").disabled=kn,ne("invite").textContent=ot?"Copy link":"Invite",ne("join").textContent=ot?"Leave":"Join",ne("unlock").hidden=!n.locked,ne("lock").disabled=kn||Pc||n.locked&&(!Ft()||Ct.some(t=>!t.locked)||ti()+Tn<2),ne("lock").firstElementChild.textContent=Zu?"Retry":Pc?"Loading":n.locked?Ft()?"Start match":"Locked in":"Lock in",ne("roomStatus").textContent=kn?"Connecting…":n.locked?ti()+Tn<2?"Invite a friend or add a bot":Ft()?Ct.some(t=>!t.locked)?"Waiting for runners":"Ready to start":"Waiting for host":ot?"Room  /  "+ot.code:""}function ar(){Ft()&&(Tn=Math.min(Tn,tm()),Xr(),ot?.send({k:"lobby",people:Ct,site:En,botCount:Tn,round:bn}))}function ef(n,e){if(!(!ki()||Fr()||!Ic(n)||kn)){if(!Ft())return ot.send({k:"pick",hero:n,locked:e});ki().hero=n,ki().locked=e,ar()}}ne("unlock").onclick=()=>ef(ki().hero,!1);ne("lock").onclick=()=>{if(Zu)return window.location.reload();if(!ki().locked)return ef(ki().hero,!0);Ft()&&Ct.every(n=>n.locked)&&ti()+Tn>1&&Hb()};function Ui(n=""){const e=ki()?.hero??0;ot?.close(),ot=null,On=0,Ct=[{id:0,hero:e,locked:!1}],kn=!1,bn=0,Tn=3,$r(),n&&Gr(n)}function $r(){if(ra(),kt="lobby",dr=!1,Gt(),Bt.reset(),nf(!1),Wr?.stop(),Ju?.stop(),Jo=gt=vi=lr=null,ne("hud").hidden=!0,ne("lobby").hidden=!1,document.body.dataset.view="lobby",Ft()){for(const n of Ct)n.locked=!1;ar()}else Xr()}function Bb(){const n=Pb(ot.code),e=()=>{Bn("Invite friends","<p>Room code <b>"+ot.code+'</b></p><input id="link" readonly aria-label="Invite link"><small>Send this link to trusted friends. You must keep this tab open.</small>',[["Done",Gt]],Gt),ne("link").value=n,ne("link").select()};if(!navigator.clipboard?.writeText)return e();navigator.clipboard.writeText(n).then(()=>Gr("Invite link copied"),e)}function sm(n=""){Bn("Join room",'<p>Enter a 10-character code or paste an invite link.</p><input id="entry" placeholder="Room code" autocomplete="off" aria-label="Room code" maxlength="250"><small>Join people you trust. A direct connection can reveal your network address to other players.</small>',[["Join room",()=>{const e=$p(ne("entry").value);if(!e)return Gr("Check the room code");om(e,!1)}],["Back",Gt]],Gt),ne("entry").value=n,ne("entry").onkeydown=e=>{e.key==="Enter"&&ne("choices").firstChild.click()}}ne("invite").onclick=()=>ot?Bb():Bn("Invite friends","<p>Host a room for up to four players. Share your code or link, then lock in your runners. The host starts the match.</p><small>Share only with trusted friends. Direct connections can reveal network addresses. Keep the host tab open.</small>",[["Create room",()=>om(Rb(),!0)],["Back",Gt]],Gt);ne("join").onclick=()=>ot?Ui():sm();function om(n,e){if(!(ot||kn)){kn=!0,Xr(),Bn(e?"Creating room":"Joining room","<p>Connecting players…</p>",[["Cancel",()=>Ui()]],()=>Ui());try{ot=Ib(n,e,Wb,Vb,Ui)}catch{Ui("Room unavailable. Try a browser with WebRTC.")}}}function Vb(n,e){if(ot){if(n==="open"){if(On=ot.slot,!Ft())return;kn=!1,Tn=0,Gt(),ar(),Gr("Room open · Copy link to invite friends");return}if(Ft()){if(n==="joined"){if(Fr()){ot.send({k:"busy"},e);return}const t=st.findIndex((i,r)=>!Ct.some(s=>s.hero===r));Ct.push({id:e,hero:t<0?e%st.length:t,locked:!1}),Ct.sort((i,r)=>i.id-r.id),ar()}else if(n==="left"){if(!Ct.some(t=>t.id===e))return;Ct=Ct.filter(t=>t.id!==e),Jo?.remove(e),Fr()?kt==="waiting"&&(ti()+Tn<2?$r():tf()):ar(),Gr(qn[e]+" left the room")}}}}addEventListener("pagehide",()=>ot?.close());const lu=$p(window.location.hash);lu&&(history.replaceState({},"",window.location.pathname+window.location.search),sm(lu));Xr();let jn={},uu=0,Ls=[],Ko=[],fu=0,hu=!1;const Dc=["press","melee","jump","slide","ability","throwGas","reload"];function am(n,e){const t={...e};for(const i of Dc)t[i]=!!(n?.[i]||e[i]);return t}function Zh(n){for(const e of Dc)n[e]=!1}function Hb(){bn++,Ku=new Set,kt="waiting",dr=!1,ti()>1&&(ot.send({k:"prepare",round:bn}),Bn("Runners locked","<p>Waiting for everyone to enter the arena.</p>",[["Back to lobby",$r]],$r)),tf()}function tf(){!Ft()||kt!=="waiting"||Ct.some(n=>n.id!==0&&!Ku.has(n.id))||(lr=Wd(Wr.world,wn[En]),Jo=lM(lr,Ct,Tn),gt=Jo.state,ot?.send({k:"start",round:bn,state:gt}),cm())}function cm(){Gt(),ne("toast").textContent="",kt="game",dr=!1,hu=!1,Ro=Kp=pc=mc=0,js={},er=[],Ls=[],Ko=[],jn={},cu=performance.now(),uu=0,fu=0,vi={...di()},Zo=di().life,Bt.setLook(vi.yaw,vi.pitch),Wr.begin(lr,wn[En]),Ju=nb(Wr.scene),Zp.begin(wn[En],vi),Bt.grab(),Hr("wave")}function Kh(n){return n&&Number.isFinite(n.clock)&&Number.isSafeInteger(n.time)&&Array.isArray(n.players)&&n.players.length<=4&&n.players.some(e=>e.id===On)&&n.players.every(e=>Ki(e.id)&&Ic(e.hero)&&(!e.slam||e.hero===4&&[e.slam.x,e.slam.y,e.slam.z,e.slam.start,e.slam.t].every(Number.isFinite)&&e.slam.duration===st[4].duration)&&Number.isInteger(e.stage)&&et[e.stage]&&[e.x,e.y,e.z,e.ads,e.kickX,e.kickY,e.bloom,e.swap,e.swing,e.yaw,e.pitch,e.hp,e.score,e.speed,e.vx,e.vz,e.vy,e.life,e.deaths].every(Number.isFinite)&&Math.abs(e.x)<255&&Math.abs(e.z)<371&&Math.abs(e.y)<150&&Number.isInteger(e.score)&&e.score>=0&&e.score<=et.length&&(!e.by||Ki(e.by)))&&Array.isArray(n.clouds)&&n.clouds.length<=16&&Array.isArray(n.orbs)&&n.orbs.length<=8&&Array.isArray(n.cards)&&n.cards.length<=4&&n.cards.every(e=>e&&Ki(e.owner)&&Number.isSafeInteger(e.id)&&[e.x,e.y,e.z,e.dx,e.dy,e.dz,e.release,e.distance].every(Number.isFinite)&&e.distance>=0&&e.distance<=30&&Math.hypot(e.dx,e.dy,e.dz)<1.01)}function Gb(n){const e=t=>Array.isArray(t)&&t.length===3&&t.every(i=>Number.isFinite(i)&&Math.abs(i)<700);return n&&Number.isSafeInteger(n.n)&&Ki(n.id)&&(n.type==="power"||n.type==="quip"&&(n.line==="up"||n.line==="down")||n.type==="receipt"&&e(n.at)&&(n.target===null||Ki(n.target))&&Number.isFinite(n.damage)&&n.damage>=0&&n.damage<=67||n.type==="lob"||n.type==="slam"&&e(n.at)&&Array.isArray(n.hit)&&n.hit.length<=3&&n.hit.every(Ki)&&Number.isFinite(n.amount)||Number.isInteger(n.stage)&&et[n.stage]&&(n.type==="point"&&Ki(n.out)||n.type==="cast"&&e(n.at)&&Array.isArray(n.ends)&&n.ends.length<=10&&n.ends.every(e)&&Number.isFinite(n.amount)&&Array.isArray(n.hit)&&n.hit.length<=3&&n.hit.every(Ki)))}function Wb(n,e){if(ot){if(Ft()){const t=Ct.find(i=>i.id===e);if(!t||(n.k==="pick"&&!Fr()&&Ic(n.hero)&&(!t.locked||!n.locked&&t.hero===n.hero)&&(t.hero=n.hero,t.locked=!!n.locked,ar()),n.round!==bn))return;if(n.k==="ready"&&kt==="waiting"&&(Ku.add(e),tf()),n.k==="input"&&kt==="game"&&n.i&&Number.isSafeInteger(n.seq)){const i=js[e];if(i&&i.seq>=n.seq)return;const r=qd(n.i);r.explicitPress=!0;const s=am(i?.i,r);js[e]={seq:n.seq,when:performance.now(),i:s}}return}if(n.k==="busy")return Ui("Match in progress. Join again in the lobby.");if(n.k==="lobby"&&Array.isArray(n.people)&&n.people.length<=4&&n.people.some(t=>t.id===On)&&n.people.every(t=>Number.isInteger(t.id)&&t.id>=0&&t.id<4&&Ic(t.hero))&&em(n.site)&&Number.isInteger(n.botCount)&&n.botCount>=0&&n.botCount<=4-n.people.length&&Number.isSafeInteger(n.round)){Ct=n.people,En=n.site,Tn=n.botCount,bn=n.round,Fr()&&$r(),kn&&(kn=!1,Gt()),Xr();return}if(n.k==="prepare"&&!Fr()&&Number.isSafeInteger(n.round)&&n.round>bn){bn=n.round,kt="waiting",Bn("Match ready","<p>"+wn[En].name+" · "+st[ki().hero].name+"</p>",[["Enter arena",()=>{ot.send({k:"ready",round:bn}),ne("choices").firstChild.disabled=!0,ne("choices").firstChild.textContent="Ready"}],["Leave",()=>Ui()]]);return}if(n.round===bn){if(n.k==="start"&&kt==="waiting"&&Kh(n.state)){lr=Wd(Wr.world,wn[En]),gt=n.state,cm();return}if(n.k==="state"&&kt==="game"&&Kh(n.state)&&n.state.time>=gt.time){gt=n.state;const t=di();t.life!==Zo&&(Zo=t.life,Bt.setLook(t.yaw,t.pitch),er=[]),mc=Number.isSafeInteger(n.ack)?n.ack:mc,er=er.filter(r=>r.seq>mc),vi={...t,slam:t.slam?{...t.slam}:null};for(const r of er)t.hp>0&&gt.clock>=0&&Bu(vi,r.input,lr,Cs);if(Array.isArray(n.events))for(const r of n.events.slice(-80))Gb(r)&&r.n>fu&&(Ls.push(r),fu=r.n);gt.winner>=0&&lm()}}}}function Xb(){if(ot){for(const n of ot.keys())Ct.some(e=>e.id===n)&&ot.send({k:"state",state:gt,events:Ko,round:bn,ack:js[n]?.seq||0},n);Ko=[]}}function $b(n,e){if(kt!=="game"||dr&&ti()===1)return;const t=qd(Bt.sample(e));if(t.explicitPress=!0,jn=am(jn,t),Ro+=e,!Ft()&&Ro>=Cs&&(n-uu>=1e3/40||Dc.some(l=>jn[l])||t.fire!==hu)){pc++,uu=n;const l={...jn};ot.send({k:"input",round:bn,i:l,seq:pc}),hu=t.fire}let i=0;for(;Ro>=Cs&&i++<15;){Ro-=Cs;const l={...jn};if(Ft()){const c={0:l};for(const[f,h]of Object.entries(js))n-h.when<430?c[f]=h.i:Dc.some(d=>h.i[d])&&(c[f]={...h.i,forward:0,right:0,sprint:!1,fire:!1,jumpHeld:!1});Jo.tick(c,Cs);for(const f of Object.values(js))Zh(f.i);const u=gt.events.splice(0);if(Ls.push(...u),Ko.push(...u),di().life!==Zo&&(Zo=di().life,Bt.setLook(di().yaw,di().pitch),jn.yaw=di().yaw,jn.pitch=di().pitch),(++Kp%3===0||gt.winner>=0||u.some(f=>f.type==="point"||f.type==="cast"&&f.id>0&&f.id<4))&&Xb(),gt.winner>=0){lm();return}}else vi.hp&&gt.clock>=0&&(Bu(vi,l,lr,Cs),er.push({seq:pc,input:l}),er.length>16&&er.shift());Zh(jn)}const r=Ft()?di():vi,s=r.hp?{...r,yaw:jn.yaw,pitch:jn.pitch}:r;if(ot||(Ko=[]),!s)return;Ju.frame(gt,s,e);const{aim:o,fov:a}=pu(s);Bt.setOptics(o,a),Wr.frame(gt,s,e,Ls),Zp.frame(gt,s,lr,e,Ls,Hr),Ls=[],ne("scores")&&(ne("scores").innerHTML=Vc(gt,On))}function lm(){if(kt!=="game")return;ra(),kt="end",dr=!1,Bt.reset(),nf(!1);const n=gt.winner===On;Hr(n?"win":"lost");const e=gt.players.find(t=>t.id===gt.winner);Bn(n?"Victory":qn[gt.winner]+" wins","<p>"+(e?.score===et.length?"All "+et.length+" stages cleared.":"Last runner in the room.")+" "+wn[En].name+"</p>"+Vc(gt,On)+(Ft()?"":"<small>Waiting for the host to return to the lobby.</small>"),Ft()?[["Back to lobby",$r]]:[["Leave room",()=>Ui()]])}function nf(n){if(ne("scores")?.remove(),n&&Qp()){const e=document.createElement("section");e.id="scores",e.innerHTML=Vc(gt,On),ne("hud").appendChild(e)}}function Qh(){Gt(),dr=!1,Bt.grab()}function du(){if(kt!=="game")return;dr=!0;const n=()=>ot?Ui():$r();Bn(ti()===1?"Paused":"Match menu",Vc(gt,On)+(ti()>1?"<small>The match continues while this menu is open.</small>":""),[["Resume",Qh],["Controls",()=>im(du)],["Ladder",()=>ju(du)],[ot?"Leave room":"Lobby",n]],Qh)}function um(n){requestAnimationFrame(um);const e=Math.max(0,Math.min(.25,(n-cu)/1e3));cu=n,kt==="game"&&$b(n,e)}KM(ne("screen")).then(n=>{Wr=n,Pc=!1,Xr(),requestAnimationFrame(um);const e=et.findIndex(t=>!t.melee&&qu(t)===Rc.get("weapon"));!lu&&e>=0&&kt==="lobby"&&ne("overlay").hidden&&Jp(e)}).catch(n=>{console.error(n),Zu=!0,Pc=!1,Xr(),Gr("Unable to load map. Check WebGL and retry.")});
