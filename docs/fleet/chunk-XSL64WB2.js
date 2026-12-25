import{x as au}from"./chunk-PAKVCGPT.js";var Fu=0,yc=1,zu=2;var Pr=1,ku=2,Os=3,Oi=0,Ge=1,sn=2,ts=0,Us=1,Mc=2,Sc=3,bc=4,Gu=5;var es=100,Vu=101,Hu=102,Wu=103,Xu=104,Yu=200,qu=201,Qu=202,Zu=203,wc=204,Tc=205,Ju=206,$u=207,Ku=208,ju=209,tf=210,ef=211,nf=212,sf=213,rf=214,Oo=0,Uo=1,Fo=2,Cs=3,zo=4,ko=5,Go=6,Vo=7,Ec=0,of=1,af=2,Jn=0,Cc=1,Rc=2,Pc=3,Dc=4,Ic=5,Lc=6,Bc=7;var Nc=300,ns=301,Fs=302,pa=303,ma=304,Sn=1e3,yn=1001,Ho=1002,Ae=1003,lf=1004;var Dr=1005;var we=1006,Aa=1007;var je=1008;var tn=1009,Oc=1010,Uc=1011,zs=1012,ga=1013,fn=1014,wn=1015,dn=1016,xa=1017,_a=1018,is=1020,Fc=35902,zc=35899,kc=1021,Gc=1022,Fn=1023,mi=1026,_i=1027,ks=1028,va=1029,$n=1030,ya=1031;var Ma=1033,Ir=33776,Lr=33777,Br=33778,Nr=33779,Sa=35840,ba=35841,wa=35842,Ta=35843,Ea=36196,Ca=37492,Ra=37496,Pa=37488,Da=37489,Or=37490,Ia=37491,La=37808,Ba=37809,Na=37810,Oa=37811,Ua=37812,Fa=37813,za=37814,ka=37815,Ga=37816,Va=37817,Ha=37818,Wa=37819,Xa=37820,Ya=37821,qa=36492,Qa=36494,Za=36495,Ja=36283,$a=36284,Ur=36285,Ka=36286;var fr=2300,Wo=2301,Bo=2302,oc=2303,ac=2400,lc=2401,cc=2402;var cf=3200;var Vc=0,hf=1,zn="",ln="srgb",dr="srgb-linear",pr="linear",Kt="srgb";var No=7680;var uf=519,ff=512,df=513,pf=514,Hc=515,mf=516,Af=517,Wc=518,Xc=519,gf=35044,I0=35048;var Yc="300 es",Mn=2e3,mr=2001;function L0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function B0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ar(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function xf(){let n=Ar("canvas");return n.style.display="block",n}var lu={},Rs=null;function qc(...n){let t="THREE."+n.shift();Rs?Rs("log",t,...n):console.log(t,...n)}function _f(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Pt(...n){n=_f(n);let t="THREE."+n.shift();if(Rs)Rs("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Bt(...n){n=_f(n);let t="THREE."+n.shift();if(Rs)Rs("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function cr(...n){let t=n.join(" ");t in lu||(lu[t]=!0,Pt(...n))}function vf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var yf={[Oo]:Oo,[Fo]:Go,[zo]:zo,[Cs]:ko,[Uo]:Uo,[Go]:Fo,[Vo]:Vo,[ko]:Cs},qn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cu=1234567,hr=Math.PI/180,Ps=180/Math.PI;function Gs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]).toLowerCase()}function Vt(n,t,e){return Math.max(t,Math.min(e,n))}function Qc(n,t){return(n%t+t)%t}function N0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function O0(n,t,e){return n!==t?(e-n)/(t-n):0}function ur(n,t,e){return(1-e)*n+e*t}function U0(n,t,e,i){return ur(n,t,1-Math.exp(-e*i))}function F0(n,t=1){return t-Math.abs(Qc(n,t*2)-t)}function z0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function k0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function G0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function V0(n,t){return n+Math.random()*(t-n)}function H0(n){return n*(.5-Math.random())}function W0(n){n!==void 0&&(cu=n);let t=cu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function X0(n){return n*hr}function Y0(n){return n*Ps}function q0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Q0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Zc(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Z0(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),p=r((i-t)/2),A=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*A,l*p,a*c);break;case"YXY":n.set(l*p,a*h,l*A,a*c);break;case"ZYZ":n.set(l*A,l*p,a*h,a*c);break;default:Pt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Jc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Mf(n,t){if(t.constructor===Float32Array)return n;let e=Jc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Sf(n,t){if(t.constructor===Float32Array)return n;let e=Jc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Ve={DEG2RAD:hr,RAD2DEG:Ps,generateUUID:Gs,clamp:Vt,euclideanModulo:Qc,mapLinear:N0,inverseLerp:O0,lerp:ur,damp:U0,pingpong:F0,smoothstep:z0,smootherstep:k0,randInt:G0,randFloat:V0,randFloatSpread:H0,seededRandom:W0,degToRad:X0,radToDeg:Y0,isPowerOfTwo:q0,ceilPowerOfTwo:Q0,floorPowerOfTwo:Zc,setQuaternionFromProperEuler:Z0,normalize:Sf,denormalize:Mf},qt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Vt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Vt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zt=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],p=r[o+1],A=r[o+2],g=r[o+3];if(u!==g||l!==d||c!==p||h!==A){let f=l*d+c*p+h*A+u*g;f<0&&(d=-d,p=-p,A=-A,g=-g,f=-f);let m=1-a;if(f<.9995){let y=Math.acos(f),M=Math.sin(y);m=Math.sin(m*y)/M,a=Math.sin(a*y)/M,l=l*m+d*a,c=c*m+p*a,h=h*m+A*a,u=u*m+g*a}else{l=l*m+d*a,c=c*m+p*a,h=h*m+A*a,u=u*m+g*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],p=r[o+2],A=r[o+3];return t[e]=a*A+h*u+l*p-c*d,t[e+1]=l*A+h*d+c*u-a*p,t[e+2]=c*A+h*p+a*d-l*u,t[e+3]=h*A-a*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),p=l(s/2),A=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*p*A,this._y=c*p*u-d*h*A,this._z=c*h*A+d*p*u,this._w=c*h*u-d*p*A;break;case"YXZ":this._x=d*h*u+c*p*A,this._y=c*p*u-d*h*A,this._z=c*h*A-d*p*u,this._w=c*h*u+d*p*A;break;case"ZXY":this._x=d*h*u-c*p*A,this._y=c*p*u+d*h*A,this._z=c*h*A+d*p*u,this._w=c*h*u-d*p*A;break;case"ZYX":this._x=d*h*u-c*p*A,this._y=c*p*u+d*h*A,this._z=c*h*A-d*p*u,this._w=c*h*u+d*p*A;break;case"YZX":this._x=d*h*u+c*p*A,this._y=c*p*u+d*h*A,this._z=c*h*A-d*p*u,this._w=c*h*u-d*p*A;break;case"XZY":this._x=d*h*u-c*p*A,this._y=c*p*u-d*h*A,this._z=c*h*A+d*p*u,this._w=c*h*u+d*p*A;break;default:Pt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Vt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Vt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return kl.copy(this).projectOnVector(t),this.sub(kl)}reflect(t){return this.sub(kl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Vt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kl=new z,hu=new Zt,Lt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],A=i[8],g=s[0],f=s[3],m=s[6],y=s[1],M=s[4],v=s[7],S=s[2],_=s[5],x=s[8];return r[0]=o*g+a*y+l*S,r[3]=o*f+a*M+l*_,r[6]=o*m+a*v+l*x,r[1]=c*g+h*y+u*S,r[4]=c*f+h*M+u*_,r[7]=c*m+h*v+u*x,r[2]=d*g+p*y+A*S,r[5]=d*f+p*M+A*_,r[8]=d*m+p*v+A*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,p=c*r-o*l,A=e*u+i*d+s*p;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/A;return t[0]=u*g,t[1]=(s*c-h*i)*g,t[2]=(a*i-s*o)*g,t[3]=d*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=p*g,t[7]=(i*l-c*e)*g,t[8]=(o*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return cr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gl.makeScale(t,e)),this}rotate(t){return cr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gl.makeRotation(-t)),this}translate(t,e){return cr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Gl=new Lt,uu=new Lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fu=new Lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function J0(){let n={enabled:!0,workingColorSpace:dr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Kt&&(s.r=pi(s.r),s.g=pi(s.g),s.b=pi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Kt&&(s.r=Es(s.r),s.g=Es(s.g),s.b=Es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zn?pr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[dr]:{primaries:t,whitePoint:i,transfer:pr,toXYZ:uu,fromXYZ:fu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:i,transfer:Kt,toXYZ:uu,fromXYZ:fu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),n}var Yt=J0();function pi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Es(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ds,Xo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ds===void 0&&(ds=Ar("canvas")),ds.width=t.width,ds.height=t.height;let s=ds.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ds}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ar("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=pi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(pi(e[i]/255)*255):e[i]=pi(e[i]);return{data:e,width:t.width,height:t.height}}else return Pt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$0=0,Ds=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=Gs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Vl(s[o].image)):r.push(Vl(s[o]))}else r=Vl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Vl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Xo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Pt("Texture: Unable to serialize Texture."),{})}var K0=0,Hl=new z,Ke=class n extends qn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=yn,s=yn,r=we,o=je,a=Fn,l=tn,c=n.DEFAULT_ANISOTROPY,h=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=Gs(),this.name="",this.source=new Ds(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hl).x}get height(){return this.source.getSize(Hl).y}get depth(){return this.source.getSize(Hl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Pt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Pt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sn:t.x=t.x-Math.floor(t.x);break;case yn:t.x=t.x<0?0:1;break;case Ho:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sn:t.y=t.y-Math.floor(t.y);break;case yn:t.y=t.y<0?0:1;break;case Ho:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=Nc;Ke.DEFAULT_ANISOTROPY=1;var Jt=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],A=l[9],g=l[2],f=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(A-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(A+f)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(p+1)/2,S=(m+1)/2,_=(h+d)/4,x=(u+g)/4,b=(A+f)/4;return M>v&&M>S?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=_/i,r=x/i):v>S?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=_/s,r=b/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=x/r,s=b/r),this.set(i,s,r,e),this}let y=Math.sqrt((f-A)*(f-A)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(f-A)/y,this.y=(u-g)/y,this.z=(d-h)/y,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this.w=Vt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this.w=Vt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Vt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yo=class extends qn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:we,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Jt(0,0,t,e),this.scissorTest=!1,this.viewport=new Jt(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Ke({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:we,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ds(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ve=class extends Yo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},gr=class extends Ke{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var xr=class extends Ke{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},_r=class extends ve{constructor(t=1,e=1,i=1,s={}){super(t,e,s),this.isWebGL3DRenderTarget=!0,this.depth=i,this.texture=new xr(null,t,e,i),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},ie=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,h,u,d,p,A,g,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,d,p,A,g,f)}set(t,e,i,s,r,o,a,l,c,h,u,d,p,A,g,f){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=p,m[7]=A,m[11]=g,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/ps.setFromMatrixColumn(t,0).length(),r=1/ps.setFromMatrixColumn(t,1).length(),o=1/ps.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,p=o*u,A=a*h,g=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+A*c,e[5]=d-g*c,e[9]=-a*l,e[2]=g-d*c,e[6]=A+p*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,A=c*h,g=c*u;e[0]=d+g*a,e[4]=A*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-A,e[6]=g+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,A=c*h,g=c*u;e[0]=d-g*a,e[4]=-o*u,e[8]=A+p*a,e[1]=p+A*a,e[5]=o*h,e[9]=g-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,p=o*u,A=a*h,g=a*u;e[0]=l*h,e[4]=A*c-p,e[8]=d*c+g,e[1]=l*u,e[5]=g*c+d,e[9]=p*c-A,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,p=o*c,A=a*l,g=a*c;e[0]=l*h,e[4]=g-d*u,e[8]=A*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+A,e[10]=d-g*u}else if(t.order==="XZY"){let d=o*l,p=o*c,A=a*l,g=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+g,e[5]=o*h,e[9]=p*u-A,e[2]=A*u-p,e[6]=a*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(j0,t,tp)}lookAt(t,e,i){let s=this.elements;return on.subVectors(t,e),on.lengthSq()===0&&(on.z=1),on.normalize(),Ti.crossVectors(i,on),Ti.lengthSq()===0&&(Math.abs(i.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),Ti.crossVectors(i,on)),Ti.normalize(),lo.crossVectors(on,Ti),s[0]=Ti.x,s[4]=lo.x,s[8]=on.x,s[1]=Ti.y,s[5]=lo.y,s[9]=on.y,s[2]=Ti.z,s[6]=lo.z,s[10]=on.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],A=i[2],g=i[6],f=i[10],m=i[14],y=i[3],M=i[7],v=i[11],S=i[15],_=s[0],x=s[4],b=s[8],C=s[12],w=s[1],R=s[5],I=s[9],U=s[13],L=s[2],k=s[6],X=s[10],V=s[14],tt=s[3],P=s[7],B=s[11],G=s[15];return r[0]=o*_+a*w+l*L+c*tt,r[4]=o*x+a*R+l*k+c*P,r[8]=o*b+a*I+l*X+c*B,r[12]=o*C+a*U+l*V+c*G,r[1]=h*_+u*w+d*L+p*tt,r[5]=h*x+u*R+d*k+p*P,r[9]=h*b+u*I+d*X+p*B,r[13]=h*C+u*U+d*V+p*G,r[2]=A*_+g*w+f*L+m*tt,r[6]=A*x+g*R+f*k+m*P,r[10]=A*b+g*I+f*X+m*B,r[14]=A*C+g*U+f*V+m*G,r[3]=y*_+M*w+v*L+S*tt,r[7]=y*x+M*R+v*k+S*P,r[11]=y*b+M*I+v*X+S*B,r[15]=y*C+M*U+v*V+S*G,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],A=t[3],g=t[7],f=t[11],m=t[15],y=l*p-c*d,M=a*p-c*u,v=a*d-l*u,S=o*p-c*h,_=o*d-l*h,x=o*u-a*h;return e*(g*y-f*M+m*v)-i*(A*y-f*S+m*_)+s*(A*M-g*S+m*x)-r*(A*v-g*_+f*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],A=t[12],g=t[13],f=t[14],m=t[15],y=e*a-i*o,M=e*l-s*o,v=e*c-r*o,S=i*l-s*a,_=i*c-r*a,x=s*c-r*l,b=h*g-u*A,C=h*f-d*A,w=h*m-p*A,R=u*f-d*g,I=u*m-p*g,U=d*m-p*f,L=y*U-M*I+v*R+S*w-_*C+x*b;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/L;return t[0]=(a*U-l*I+c*R)*k,t[1]=(s*I-i*U-r*R)*k,t[2]=(g*x-f*_+m*S)*k,t[3]=(d*_-u*x-p*S)*k,t[4]=(l*w-o*U-c*C)*k,t[5]=(e*U-s*w+r*C)*k,t[6]=(f*v-A*x-m*M)*k,t[7]=(h*x-d*v+p*M)*k,t[8]=(o*I-a*w+c*b)*k,t[9]=(i*w-e*I-r*b)*k,t[10]=(A*_-g*v+m*y)*k,t[11]=(u*v-h*_-p*y)*k,t[12]=(a*C-o*R-l*b)*k,t[13]=(e*R-i*C+s*b)*k,t[14]=(g*M-A*S-f*y)*k,t[15]=(h*S-u*M+d*y)*k,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,p=r*h,A=r*u,g=o*h,f=o*u,m=a*u,y=l*c,M=l*h,v=l*u,S=i.x,_=i.y,x=i.z;return s[0]=(1-(g+m))*S,s[1]=(p+v)*S,s[2]=(A-M)*S,s[3]=0,s[4]=(p-v)*_,s[5]=(1-(d+m))*_,s[6]=(f+y)*_,s[7]=0,s[8]=(A+M)*x,s[9]=(f-y)*x,s[10]=(1-(d+g))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=ps.set(s[0],s[1],s[2]).length(),a=ps.set(s[4],s[5],s[6]).length(),l=ps.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ln.copy(this);let c=1/o,h=1/a,u=1/l;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=h,Ln.elements[5]*=h,Ln.elements[6]*=h,Ln.elements[8]*=u,Ln.elements[9]*=u,Ln.elements[10]*=u,e.setFromRotationMatrix(Ln),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=Mn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),p=(i+s)/(i-s),A,g;if(l)A=r/(o-r),g=o*r/(o-r);else if(a===Mn)A=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===mr)A=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=A,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Mn,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),p=-(i+s)/(i-s),A,g;if(l)A=1/(o-r),g=o/(o-r);else if(a===Mn)A=-2/(o-r),g=-(o+r)/(o-r);else if(a===mr)A=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=A,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ps=new z,Ln=new ie,j0=new z(0,0,0),tp=new z(1,1,1),Ti=new z,lo=new z,on=new z,du=new ie,pu=new Zt,bn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Vt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Pt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return du.makeRotationFromQuaternion(t),this.setFromRotationMatrix(du,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pu.setFromEuler(this),this.setFromQuaternion(pu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var vr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ep=0,mu=new z,ms=new Zt,li=new ie,co=new z,nr=new z,np=new z,ip=new Zt,Au=new z(1,0,0),gu=new z(0,1,0),xu=new z(0,0,1),_u={type:"added"},sp={type:"removed"},As={type:"childadded",child:null},Wl={type:"childremoved",child:null},nn=class n extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=Gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new z,e=new bn,i=new Zt,s=new z(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ie},normalMatrix:{value:new Lt}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.multiply(ms),this}rotateOnWorldAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.premultiply(ms),this}rotateX(t){return this.rotateOnAxis(Au,t)}rotateY(t){return this.rotateOnAxis(gu,t)}rotateZ(t){return this.rotateOnAxis(xu,t)}translateOnAxis(t,e){return mu.copy(t).applyQuaternion(this.quaternion),this.position.add(mu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Au,t)}translateY(t){return this.translateOnAxis(gu,t)}translateZ(t){return this.translateOnAxis(xu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?co.copy(t):co.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(nr,co,this.up):li.lookAt(co,nr,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),ms.setFromRotationMatrix(li),this.quaternion.premultiply(ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Bt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_u),As.child=t,this.dispatchEvent(As),As.child=null):Bt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(sp),Wl.child=t,this.dispatchEvent(Wl),Wl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),li.multiply(t.parent.matrixWorld)),t.applyMatrix4(li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_u),As.child=t,this.dispatchEvent(As),As.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,t,np),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,ip,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),A=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),A.length>0&&(i.nodes=A)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};nn.DEFAULT_UP=new z(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $i=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},rp={type:"move"},Is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $i,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $i,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $i,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let f=e.getJointPose(g,i),m=this._getHandJoint(c,g);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,A=.005;c.inputState.pinching&&d>p+A?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-A&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(rp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new $i;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},bf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},ho={h:0,s:0,l:0};function Xl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ct=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Yt.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Yt.workingColorSpace){if(t=Qc(t,1),e=Vt(e,0,1),i=Vt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Xl(o,r,t+1/3),this.g=Xl(o,r,t),this.b=Xl(o,r,t-1/3)}return Yt.colorSpaceToWorking(this,s),this}setStyle(t,e=ln){function i(r){r!==void 0&&parseFloat(r)<1&&Pt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Pt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Pt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){let i=bf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Pt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pi(t.r),this.g=pi(t.g),this.b=pi(t.b),this}copyLinearToSRGB(t){return this.r=Es(t.r),this.g=Es(t.g),this.b=Es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return Yt.workingToColorSpace(Qe.copy(this),t),Math.round(Vt(Qe.r*255,0,255))*65536+Math.round(Vt(Qe.g*255,0,255))*256+Math.round(Vt(Qe.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.workingToColorSpace(Qe.copy(this),e);let i=Qe.r,s=Qe.g,r=Qe.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Yt.workingColorSpace){return Yt.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=ln){Yt.workingToColorSpace(Qe.copy(this),t);let e=Qe.r,i=Qe.g,s=Qe.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ei),this.setHSL(Ei.h+t,Ei.s+e,Ei.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ei),t.getHSL(ho);let i=ur(Ei.h,ho.h,e),s=ur(Ei.s,ho.s,e),r=ur(Ei.l,ho.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new Ct;Ct.NAMES=bf;var hc=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Bn=new z,ci=new z,Yl=new z,hi=new z,gs=new z,xs=new z,vu=new z,ql=new z,Ql=new z,Zl=new z,Jl=new Jt,$l=new Jt,Kl=new Jt,Di=class n{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Bn.subVectors(t,e),s.cross(Bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Bn.subVectors(s,e),ci.subVectors(i,e),Yl.subVectors(t,e);let o=Bn.dot(Bn),a=Bn.dot(ci),l=Bn.dot(Yl),c=ci.dot(ci),h=ci.dot(Yl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-a*h)*d,A=(o*h-a*l)*d;return r.set(1-p-A,A,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hi.x),l.addScaledVector(o,hi.y),l.addScaledVector(a,hi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Jl.setScalar(0),$l.setScalar(0),Kl.setScalar(0),Jl.fromBufferAttribute(t,e),$l.fromBufferAttribute(t,i),Kl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Jl,r.x),o.addScaledVector($l,r.y),o.addScaledVector(Kl,r.z),o}static isFrontFacing(t,e,i,s){return Bn.subVectors(i,e),ci.subVectors(t,e),Bn.cross(ci).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Bn.cross(ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;gs.subVectors(s,i),xs.subVectors(r,i),ql.subVectors(t,i);let l=gs.dot(ql),c=xs.dot(ql);if(l<=0&&c<=0)return e.copy(i);Ql.subVectors(t,s);let h=gs.dot(Ql),u=xs.dot(Ql);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(gs,o);Zl.subVectors(t,r);let p=gs.dot(Zl),A=xs.dot(Zl);if(A>=0&&p<=A)return e.copy(r);let g=p*c-l*A;if(g<=0&&c>=0&&A<=0)return a=c/(c-A),e.copy(i).addScaledVector(xs,a);let f=h*A-p*u;if(f<=0&&u-h>=0&&p-A>=0)return vu.subVectors(r,s),a=(u-h)/(u-h+(p-A)),e.copy(s).addScaledVector(vu,a);let m=1/(f+g+d);return o=g*m,a=d*m,e.copy(i).addScaledVector(gs,o).addScaledVector(xs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Oe=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Nn):Nn.fromBufferAttribute(r,o),Nn.applyMatrix4(t.matrixWorld),this.expandByPoint(Nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),uo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),uo.copy(i.boundingBox)),uo.applyMatrix4(t.matrixWorld),this.union(uo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Nn),Nn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ir),fo.subVectors(this.max,ir),_s.subVectors(t.a,ir),vs.subVectors(t.b,ir),ys.subVectors(t.c,ir),Ci.subVectors(vs,_s),Ri.subVectors(ys,vs),qi.subVectors(_s,ys);let e=[0,-Ci.z,Ci.y,0,-Ri.z,Ri.y,0,-qi.z,qi.y,Ci.z,0,-Ci.x,Ri.z,0,-Ri.x,qi.z,0,-qi.x,-Ci.y,Ci.x,0,-Ri.y,Ri.x,0,-qi.y,qi.x,0];return!jl(e,_s,vs,ys,fo)||(e=[1,0,0,0,1,0,0,0,1],!jl(e,_s,vs,ys,fo))?!1:(po.crossVectors(Ci,Ri),e=[po.x,po.y,po.z],jl(e,_s,vs,ys,fo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ui=[new z,new z,new z,new z,new z,new z,new z,new z],Nn=new z,uo=new Oe,_s=new z,vs=new z,ys=new z,Ci=new z,Ri=new z,qi=new z,ir=new z,fo=new z,po=new z,Qi=new z;function jl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Qi.fromArray(n,r);let a=s.x*Math.abs(Qi.x)+s.y*Math.abs(Qi.y)+s.z*Math.abs(Qi.z),l=t.dot(Qi),c=e.dot(Qi),h=i.dot(Qi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var di=op();function op(){let n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function ap(n){Math.abs(n)>65504&&Pt("DataUtils.toHalfFloat(): Value out of range."),n=Vt(n,-65504,65504),di.floatView[0]=n;let t=di.uint32View[0],e=t>>23&511;return di.baseTable[e]+((t&8388607)>>di.shiftTable[e])}function lp(n){let t=n>>10;return di.uint32View[0]=di.mantissaTable[di.offsetTable[t]+(n&1023)]+di.exponentTable[t],di.floatView[0]}var uc=class{static toHalfFloat(t){return ap(t)}static fromHalfFloat(t){return lp(t)}},_e=new z,mo=new qt,cp=0,hn=class extends qn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=gf,this.updateRanges=[],this.gpuType=wn,this.version=0,this._normalizationScale=t!==void 0?Jc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)mo.fromBufferAttribute(this,e),mo.applyMatrix3(t),this.setXY(e,mo.x,mo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Mf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Sf(t,this.array)}};var yr=class extends hn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Mr=class extends hn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var jt=class extends hn{constructor(t,e,i){super(new Float32Array(t),e,i)}},hp=new Oe,sr=new z,tc=new z,Qn=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):hp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;sr.subVectors(t,this.center);let e=sr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(sr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(tc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(sr.copy(t.center).add(tc)),this.expandByPoint(sr.copy(t.center).sub(tc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},up=0,vn=new ie,ec=new nn,Ms=new z,an=new Oe,rr=new Oe,Ne=new z,ye=class n extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(L0(t)?Mr:yr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Lt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,i){return vn.makeTranslation(t,e,i),this.applyMatrix4(vn),this}scale(t,e,i){return vn.makeScale(t,e,i),this.applyMatrix4(vn),this}lookAt(t){return ec.lookAt(t),ec.updateMatrix(),this.applyMatrix4(ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new jt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Pt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];rr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ne.addVectors(an.min,rr.min),an.expandByPoint(Ne),Ne.addVectors(an.max,rr.max),an.expandByPoint(Ne)):(an.expandByPoint(rr.min),an.expandByPoint(rr.max))}an.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ne.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ne));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ne.fromBufferAttribute(a,c),l&&(Ms.fromBufferAttribute(t,c),Ne.add(Ms)),s=Math.max(s,i.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new hn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new z,l[C]=new z;let h=new z,u=new z,d=new z,p=new qt,A=new qt,g=new qt,f=new z,m=new z;function y(C,w,R){c[C]=c[w]=c[R]=1,h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,w),d.fromBufferAttribute(i,R),p.fromBufferAttribute(r,C),A.fromBufferAttribute(r,w),g.fromBufferAttribute(r,R),u.sub(h),d.sub(h),A.sub(p),g.sub(p);let I=1/(A.x*g.y-g.x*A.y);isFinite(I)&&(f.copy(u).multiplyScalar(g.y).addScaledVector(d,-A.y).multiplyScalar(I),m.copy(d).multiplyScalar(A.x).addScaledVector(u,-g.x).multiplyScalar(I),a[C].add(f),a[w].add(f),a[R].add(f),l[C].add(m),l[w].add(m),l[R].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,w=M.length;C<w;++C){let R=M[C],I=R.start,U=R.count;for(let L=I,k=I+U;L<k;L+=3)y(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let v=new z,S=new z,_=new z,x=new z;function b(C){_.fromBufferAttribute(s,C),x.copy(_);let w=a[C];v.copy(w),v.sub(_.multiplyScalar(_.dot(w))).normalize(),S.crossVectors(x,w);let I=S.dot(l[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,I)}for(let C=0,w=i.count;C<w;++C)c[C]&&b(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new hn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,h=new z,u=new z;if(t)for(let d=0,p=t.count;d<p;d+=3){let A=t.getX(d+0),g=t.getX(d+1),f=t.getX(d+2);s.fromBufferAttribute(e,A),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,f),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,A),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,f),a.add(h),l.add(h),c.add(h),i.setXYZ(A,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ne.fromBufferAttribute(t,e),Ne.normalize(),t.setXYZ(e,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),p=0,A=0;for(let g=0,f=l.length;g<f;g++){a.isInterleavedBufferAttribute?p=l[g]*a.data.stride+a.offset:p=l[g]*h;for(let m=0;m<h;m++)d[A++]=c[p++]}return new hn(d,h,u)}if(this.index===null)return Pt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var nc=new z,fp=new z,dp=new Lt,On=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=nc.subVectors(i,e).cross(fp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(nc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||dp.getNormalMatrix(t),s=this.coplanarPoint(nc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},pp=0,Ai=class extends qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=Gs(),this.name="",this.type="Material",this.blending=Us,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wc,this.blendDst=Tc,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=Cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=No,this.stencilZFail=No,this.stencilZPass=No,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Pt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Pt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ct().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new On().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new qt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var fi=new z,ic=new z,Ao=new z,go=new z,Zn=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fi.copy(this.origin).addScaledVector(this.direction,e),fi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ic.copy(t).add(e).multiplyScalar(.5),Ao.copy(e).sub(t).normalize(),go.copy(this.origin).sub(ic);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ao),a=go.dot(this.direction),l=-go.dot(Ao),c=go.lengthSq(),h=Math.abs(1-o*o),u,d,p,A;if(h>0)if(u=o*l-a,d=o*a-l,A=r*h,u>=0)if(d>=-A)if(d<=A){let g=1/h;u*=g,d*=g,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-A?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=A?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ic).addScaledVector(Ao,d),p}intersectSphere(t,e){if(t.radius<0)return null;fi.subVectors(t.center,this.origin);let i=fi.dot(this.direction),s=fi.dot(fi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,fi)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,p=t.z-o.z,A=e.x-o.x,g=e.y-o.y,f=e.z-o.z,m=i.x-o.x,y=i.y-o.y,M=i.z-o.z,v=Math.abs(l),S=Math.abs(c),_=Math.abs(h),x,b,C,w,R,I,U,L,k,X,V,tt;if(v>=S&&v>=_?(C=l,I=u,k=A,tt=m,l>=0?(x=c,b=h,w=d,R=p,U=g,L=f,X=y,V=M):(x=h,b=c,w=p,R=d,U=f,L=g,X=M,V=y)):S>=_?(C=c,I=d,k=g,tt=y,c>=0?(x=h,b=l,w=p,R=u,U=f,L=A,X=M,V=m):(x=l,b=h,w=u,R=p,U=A,L=f,X=m,V=M)):(C=h,I=p,k=f,tt=M,h>=0?(x=l,b=c,w=u,R=d,U=A,L=g,X=m,V=y):(x=c,b=l,w=d,R=u,U=g,L=A,X=y,V=m)),C===0)return null;let P=x/C,B=b/C,G=1/C,J=w-P*I,et=R-B*I,q=U-P*k,it=L-B*k,at=X-P*tt,vt=V-B*tt,mt=at*it-vt*q,Ft=J*vt-et*at,ge=q*et-it*J;if(s){if(mt<0||Ft<0||ge<0)return null}else if((mt<0||Ft<0||ge<0)&&(mt>0||Ft>0||ge>0))return null;let It=mt+Ft+ge;if(It===0)return null;let ee=G*(mt*I+Ft*k+ge*tt);return(It>0?ee<0:ee>0)?null:this.at(ee/It,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ls=class extends Ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},yu=new ie,Zi=new Zn,xo=new Qn,Mu=new z,_o=new z,vo=new z,yo=new z,sc=new z,Mo=new z,Su=new z,So=new z,Ue=class extends nn{constructor(t=new ye,e=new Ls){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Mo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(sc.fromBufferAttribute(u,t),o?Mo.addScaledVector(sc,h):Mo.addScaledVector(sc.sub(e),h))}e.add(Mo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xo.copy(i.boundingSphere),xo.applyMatrix4(r),Zi.copy(t.ray).recast(t.near),!(xo.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(xo,Mu)===null||Zi.origin.distanceToSquared(Mu)>(t.far-t.near)**2))&&(yu.copy(r).invert(),Zi.copy(t.ray).applyMatrix4(yu),!(i.boundingBox!==null&&Zi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Zi)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let A=0,g=d.length;A<g;A++){let f=d[A],m=o[f.materialIndex],y=Math.max(f.start,p.start),M=Math.min(a.count,Math.min(f.start+f.count,p.start+p.count));for(let v=y,S=M;v<S;v+=3){let _=a.getX(v),x=a.getX(v+1),b=a.getX(v+2);s=bo(this,m,t,i,c,h,u,_,x,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let A=Math.max(0,p.start),g=Math.min(a.count,p.start+p.count);for(let f=A,m=g;f<m;f+=3){let y=a.getX(f),M=a.getX(f+1),v=a.getX(f+2);s=bo(this,o,t,i,c,h,u,y,M,v),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let A=0,g=d.length;A<g;A++){let f=d[A],m=o[f.materialIndex],y=Math.max(f.start,p.start),M=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let v=y,S=M;v<S;v+=3){let _=v,x=v+1,b=v+2;s=bo(this,m,t,i,c,h,u,_,x,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let A=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let f=A,m=g;f<m;f+=3){let y=f,M=f+1,v=f+2;s=bo(this,o,t,i,c,h,u,y,M,v),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function mp(n,t,e,i,s,r,o,a){let l;if(t.side===Ge?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Oi,a),l===null)return null;So.copy(a),So.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(So);return c<e.near||c>e.far?null:{distance:c,point:So.clone(),object:n}}function bo(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,_o),n.getVertexPosition(l,vo),n.getVertexPosition(c,yo);let h=mp(n,t,e,i,_o,vo,yo,Su);if(h){let u=new z;Di.getBarycoord(Su,_o,vo,yo,u),s&&(h.uv=Di.getInterpolatedAttribute(s,a,l,c,u,new qt)),r&&(h.uv1=Di.getInterpolatedAttribute(r,a,l,c,u,new qt)),o&&(h.normal=Di.getInterpolatedAttribute(o,a,l,c,u,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new z,materialIndex:0};Di.getNormal(_o,vo,yo,d.normal),h.face=d,h.barycoord=u}return h}var Ki=class extends Ke{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Ae,h=Ae,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sr=class extends hn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ss=new ie,bu=new ie,wo=[],wu=new Oe,Ap=new ie,or=new Ue,ar=new Qn,fc=class extends Ue{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Sr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ap)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Oe),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ss),wu.copy(t.boundingBox).applyMatrix4(Ss),this.boundingBox.union(wu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ss),ar.copy(t.boundingSphere).applyMatrix4(Ss),this.boundingSphere.union(ar)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(or.geometry=this.geometry,or.material=this.material,or.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ar.copy(this.boundingSphere),ar.applyMatrix4(i),t.ray.intersectsSphere(ar)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ss),bu.multiplyMatrices(i,Ss),or.matrixWorld=bu,or.raycast(t,wo);for(let o=0,a=wo.length;o<a;o++){let l=wo[o];l.instanceId=r,l.object=this,e.push(l)}wo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Sr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ki(new Float32Array(s*this.count),s,this.count,ks,wn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ji=new Qn,gp=new qt(.5,.5),To=new z,ji=class{constructor(t=new On,e=new On,i=new On,s=new On,r=new On,o=new On){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Mn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],A=r[8],g=r[9],f=r[10],m=r[11],y=r[12],M=r[13],v=r[14],S=r[15];if(s[0].setComponents(c-o,p-h,m-A,S-y).normalize(),s[1].setComponents(c+o,p+h,m+A,S+y).normalize(),s[2].setComponents(c+a,p+u,m+g,S+M).normalize(),s[3].setComponents(c-a,p-u,m-g,S-M).normalize(),i)s[4].setComponents(l,d,f,v).normalize(),s[5].setComponents(c-l,p-d,m-f,S-v).normalize();else if(s[4].setComponents(c-l,p-d,m-f,S-v).normalize(),e===Mn)s[5].setComponents(c+l,p+d,m+f,S+v).normalize();else if(e===mr)s[5].setComponents(l,d,f,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(t){Ji.center.set(0,0,0);let e=gp.distanceTo(t.center);return Ji.radius=.7071067811865476+e,Ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(To.x=s.normal.x>0?t.max.x:t.min.x,To.y=s.normal.y>0?t.max.y:t.min.y,To.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(To)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Tu=new ie,qo=class n{constructor(){this.coordinateSystem=Mn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Tu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ji),i[s].setFromProjectionMatrix(Tu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ji),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Qo=class extends Ai{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Zo=new z,Jo=new z,Eu=new ie,lr=new Zn,Eo=new Qn,rc=new z,Cu=new z,$o=class extends nn{constructor(t=new ye,e=new Qo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Zo.fromBufferAttribute(e,s-1),Jo.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Zo.distanceTo(Jo);t.setAttribute("lineDistance",new jt(i,1))}else Pt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Eo.copy(i.boundingSphere),Eo.applyMatrix4(s),Eo.radius+=r,t.ray.intersectsSphere(Eo)===!1)return;Eu.copy(s).invert(),lr.copy(t.ray).applyMatrix4(Eu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let p=Math.max(0,o.start),A=Math.min(h.count,o.start+o.count);for(let g=p,f=A-1;g<f;g+=c){let m=h.getX(g),y=h.getX(g+1),M=Co(this,t,lr,l,m,y,g);M&&e.push(M)}if(this.isLineLoop){let g=h.getX(A-1),f=h.getX(p),m=Co(this,t,lr,l,g,f,A-1);m&&e.push(m)}}else{let p=Math.max(0,o.start),A=Math.min(d.count,o.start+o.count);for(let g=p,f=A-1;g<f;g+=c){let m=Co(this,t,lr,l,g,g+1,g);m&&e.push(m)}if(this.isLineLoop){let g=Co(this,t,lr,l,A-1,p,A-1);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Co(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(Zo.fromBufferAttribute(a,s),Jo.fromBufferAttribute(a,r),e.distanceSqToSegment(Zo,Jo,rc,Cu)>i)return;rc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(rc);if(!(c<t.near||c>t.far))return{distance:c,point:Cu.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Ru=new z,Pu=new z,dc=class extends $o{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Ru.fromBufferAttribute(e,s),Pu.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Ru.distanceTo(Pu);t.setAttribute("lineDistance",new jt(i,1))}else Pt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ko=class extends Ai{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Du=new ie,pc=new Zn,Ro=new Qn,Po=new z,mc=class extends nn{constructor(t=new ye,e=new Ko){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ro.copy(i.boundingSphere),Ro.applyMatrix4(s),Ro.radius+=r,t.ray.intersectsSphere(Ro)===!1)return;Du.copy(s).invert(),pc.copy(t.ray).applyMatrix4(Du);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let A=d,g=p;A<g;A++){let f=c.getX(A);Po.fromBufferAttribute(u,f),Iu(Po,f,l,s,t,e,this)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let A=d,g=p;A<g;A++)Po.fromBufferAttribute(u,A),Iu(Po,A,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Iu(n,t,e,i,s,r,o){let a=pc.distanceSqToPoint(n);if(a<e){let l=new z;pc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var br=class extends Ke{constructor(t=[],e=ns,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},wr=class extends Ke{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Un=class extends Ke{constructor(t,e,i=fn,s,r,o,a=Ae,l=Ae,c,h=mi,u=1){if(h!==mi&&h!==_i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ds(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Tr=class extends Un{constructor(t,e=fn,i=ns,s,r,o=Ae,a=Ae,l,c=mi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Er=class extends Ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ii=class n extends ye{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,p=0;A("z","y","x",-1,-1,i,e,t,o,r,0),A("z","y","x",1,-1,i,e,-t,o,r,1),A("x","z","y",1,1,t,i,e,s,o,2),A("x","z","y",1,-1,t,i,-e,s,o,3),A("x","y","z",1,-1,t,e,i,s,r,4),A("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(u,2));function A(g,f,m,y,M,v,S,_,x,b,C){let w=v/x,R=S/b,I=v/2,U=S/2,L=_/2,k=x+1,X=b+1,V=0,tt=0,P=new z;for(let B=0;B<X;B++){let G=B*R-U;for(let J=0;J<k;J++){let et=J*w-I;P[g]=et*y,P[f]=G*M,P[m]=L,c.push(P.x,P.y,P.z),P[g]=0,P[f]=0,P[m]=_>0?1:-1,h.push(P.x,P.y,P.z),u.push(J/x),u.push(1-B/b),V+=1}}for(let B=0;B<b;B++)for(let G=0;G<x;G++){let J=d+G+k*B,et=d+G+k*(B+1),q=d+(G+1)+k*(B+1),it=d+(G+1)+k*B;l.push(J,et,it),l.push(et,q,it),tt+=6}a.addGroup(p,tt,C),p+=tt,d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var jo=class n extends ye{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new jt(r,3)),this.setAttribute("normal",new jt(r.slice(),3)),this.setAttribute("uv",new jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let M=new z,v=new z,S=new z;for(let _=0;_<e.length;_+=3)p(e[_+0],M),p(e[_+1],v),p(e[_+2],S),l(M,v,S,y)}function l(y,M,v,S){let _=S+1,x=[];for(let b=0;b<=_;b++){x[b]=[];let C=y.clone().lerp(v,b/_),w=M.clone().lerp(v,b/_),R=_-b;for(let I=0;I<=R;I++)I===0&&b===_?x[b][I]=C:x[b][I]=C.clone().lerp(w,I/R)}for(let b=0;b<_;b++)for(let C=0;C<2*(_-b)-1;C++){let w=Math.floor(C/2);C%2===0?(d(x[b][w+1]),d(x[b+1][w]),d(x[b][w])):(d(x[b][w+1]),d(x[b+1][w+1]),d(x[b+1][w]))}}function c(y){let M=new z;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(y),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let y=new z;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let v=f(y)/2/Math.PI+.5,S=m(y)/Math.PI+.5;o.push(v,1-S)}A(),u()}function u(){for(let y=0;y<o.length;y+=6){let M=o[y+0],v=o[y+2],S=o[y+4],_=Math.max(M,v,S),x=Math.min(M,v,S);_>.9&&x<.1&&(M<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),S<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function p(y,M){let v=y*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function A(){let y=new z,M=new z,v=new z,S=new z,_=new qt,x=new qt,b=new qt;for(let C=0,w=0;C<r.length;C+=9,w+=6){y.set(r[C+0],r[C+1],r[C+2]),M.set(r[C+3],r[C+4],r[C+5]),v.set(r[C+6],r[C+7],r[C+8]),_.set(o[w+0],o[w+1]),x.set(o[w+2],o[w+3]),b.set(o[w+4],o[w+5]),S.copy(y).add(M).add(v).divideScalar(3);let R=f(S);g(_,w+0,y,R),g(x,w+2,M,R),g(b,w+4,v,R)}}function g(y,M,v,S){S<0&&y.x===1&&(o[M]=y.x-1),v.x===0&&v.z===0&&(o[M]=S/2/Math.PI+.5)}function f(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Ac=class n extends jo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var gi=class n extends ye{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,p=[],A=[],g=[],f=[];for(let m=0;m<h;m++){let y=m*d-o;for(let M=0;M<c;M++){let v=M*u-r;A.push(v,-y,0),g.push(0,0,1),f.push(M/a),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){let M=y+c*m,v=y+c*(m+1),S=y+1+c*(m+1),_=y+1+c*m;p.push(M,v,_),p.push(v,S,_)}this.setIndex(p),this.setAttribute("position",new jt(A,3)),this.setAttribute("normal",new jt(g,3)),this.setAttribute("uv",new jt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Cr=class n extends ye{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new z,d=new z,p=[],A=[],g=[],f=[];for(let m=0;m<=i;m++){let y=[],M=m/i,v=o+M*a,S=t*Math.cos(v),_=Math.sqrt(t*t-S*S),x=0;m===0&&o===0?x=.5/e:m===i&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let C=b/e,w=s+C*r;u.x=-_*Math.cos(w),u.y=S,u.z=_*Math.sin(w),A.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),f.push(C+x,1-M),y.push(c++)}h.push(y)}for(let m=0;m<i;m++)for(let y=0;y<e;y++){let M=h[m][y+1],v=h[m][y],S=h[m+1][y],_=h[m+1][y+1];(m!==0||o>0)&&p.push(M,v,_),(m!==i-1||l<Math.PI)&&p.push(v,S,_)}this.setIndex(p),this.setAttribute("position",new jt(A,3)),this.setAttribute("normal",new jt(g,3)),this.setAttribute("uv",new jt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var gc=class n extends ye{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new z,p=new z,A=new z;for(let g=0;g<=i;g++){let f=o+g/i*a;for(let m=0;m<=s;m++){let y=m/s*r;p.x=(t+e*Math.cos(f))*Math.cos(y),p.y=(t+e*Math.cos(f))*Math.sin(y),p.z=e*Math.sin(f),c.push(p.x,p.y,p.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),A.subVectors(p,d).normalize(),h.push(A.x,A.y,A.z),u.push(m/s),u.push(g/i)}}for(let g=1;g<=i;g++)for(let f=1;f<=s;f++){let m=(s+1)*g+f-1,y=(s+1)*(g-1)+f-1,M=(s+1)*(g-1)+f,v=(s+1)*g+f;l.push(m,y,v),l.push(y,M,v)}this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ss(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Lu(s))s.isRenderTargetTexture?(Pt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Lu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Ze(n){let t={};for(let e=0;e<n.length;e++){let i=ss(n[e]);for(let s in i)t[s]=i[s]}return t}function Lu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function xp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function $c(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}var wf={clone:ss,merge:Ze},_p=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ke=class extends Ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_p,this.fragmentShader=vp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ss(t.uniforms),this.uniformsGroups=xp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Ct().setHex(s.value);break;case"v2":this.uniforms[i].value=new qt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Jt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Lt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ie().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ta=class extends ke{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ea=class extends Ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},na=class extends Ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function bs(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Do(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Li=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ia=class extends Li{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ac,endingEnd:ac}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case lc:r=t,a=2*e-i;break;case cc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case lc:o=t,l=2*i-e;break;case cc:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,A=(i-e)/(s-e),g=A*A,f=g*A,m=-d*f+2*d*g-d*A,y=(1+d)*f+(-1.5-2*d)*g+(-.5+d)*A+1,M=(-1-p)*f+(1.5+p)*g+.5*A,v=p*f-p*g;for(let S=0;S!==a;++S)r[S]=m*o[h+S]+y*o[c+S]+M*o[l+S]+v*o[u+S];return r}},sa=class extends Li{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},ra=class extends Li{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},oa=class extends Li{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let A=(i-e)/(s-e),g=1-A;for(let f=0;f!==a;++f)r[f]=o[c+f]*g+o[l+f]*A;return r}let d=a*2,p=t-1;for(let A=0;A!==a;++A){let g=o[c+A],f=o[l+A],m=p*d+A*2,y=u[m],M=u[m+1],v=t*d+A*2,S=h[v],_=h[v+1],x=Mp(i,e,y,S,s);r[A]=Tf(x,g,M,_,f)}return r}};function Tf(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function yp(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Mp(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Tf(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=yp(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var un=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=bs(e,this.TimeBufferType),this.values=bs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:bs(t.times,Array),values:bs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Do(t.settings)&&(i.settings={inTangents:bs(t.settings.inTangents,Array),outTangents:bs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ra(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new sa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new oa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case fr:e=this.InterpolantFactoryMethodDiscrete;break;case Wo:e=this.InterpolantFactoryMethodLinear;break;case Bo:e=this.InterpolantFactoryMethodSmooth;break;case oc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Pt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fr;case this.InterpolantFactoryMethodLinear:return Wo;case this.InterpolantFactoryMethodSmooth:return Bo;case this.InterpolantFactoryMethodBezier:return oc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Do(this.settings)&&(Bu(this.settings.inTangents,t),Bu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Do(this.settings)&&(Nu(this.settings.inTangents,t),Nu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Bt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Bt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Bt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Bt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&B0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Bt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Bo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,d=u-i,p=u+i;for(let A=0;A!==i;++A){let g=e[u+A];if(g!==e[d+A]||g!==e[p+A]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let p=0;p!==i;++p)e[d+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Do(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Bu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Nu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}un.prototype.ValueTypeName="";un.prototype.TimeBufferType=Float32Array;un.prototype.ValueBufferType=Float32Array;un.prototype.DefaultInterpolation=Wo;var Bi=class extends un{constructor(t,e,i){super(t,e,i)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=fr;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var aa=class extends un{constructor(t,e,i,s){super(t,e,i,s)}};aa.prototype.ValueTypeName="color";var la=class extends un{constructor(t,e,i,s){super(t,e,i,s)}};la.prototype.ValueTypeName="number";var ca=class extends Li{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Zt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Rr=class extends un{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ca(this.times,this.values,this.getValueSize(),t)}};Rr.prototype.ValueTypeName="quaternion";Rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends un{constructor(t,e,i){super(t,e,i)}};Ni.prototype.ValueTypeName="string";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=fr;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var ha=class extends un{constructor(t,e,i,s){super(t,e,i,s)}};ha.prototype.ValueTypeName="vector";var ua=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],A=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return A}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ef=new ua,fa=class{constructor(t){this.manager=t!==void 0?t:Ef,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};fa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Io=new z,Lo=new Zt,Yn=new z,xi=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=Mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Io,Lo,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Io,Lo,Yn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Io,Lo,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Io,Lo,Yn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Pi=new z,Ou=new qt,Uu=new qt,cn=class extends xi{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ps*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(hr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ps*2*Math.atan(Math.tan(hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z)}getViewSize(t,e){return this.getViewBounds(t,Ou,Uu),e.subVectors(Uu,Ou)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(hr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Bs=class extends xi{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var xc=class extends ye{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ws=-90,Ts=1,Ns=class extends nn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(ws,Ts,t,e);s.layers=this.layers,this.add(s);let r=new cn(ws,Ts,t,e);r.layers=this.layers,this.add(r);let o=new cn(ws,Ts,t,e);o.layers=this.layers,this.add(o);let a=new cn(ws,Ts,t,e);a.layers=this.layers,this.add(a);let l=new cn(ws,Ts,t,e);l.layers=this.layers,this.add(l);let c=new cn(ws,Ts,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Mn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===mr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),A=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=g,t.setRenderTarget(i,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=A,i.texture.needsPMREMUpdate=!0}},da=class extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Kc="\\[\\]\\.:\\/",Sp=new RegExp("["+Kc+"]","g"),jc="[^"+Kc+"]",bp="[^"+Kc.replace("\\.","")+"]",wp=/((?:WC+[\/:])*)/.source.replace("WC",jc),Tp=/(WCOD+)?/.source.replace("WCOD",bp),Ep=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jc),Cp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jc),Rp=new RegExp("^"+wp+Tp+Ep+Cp+"$"),Pp=["material","materials","bones","map"],_c=class{constructor(t,e,i){let s=i||le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},le=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Sp,"")}static parseTrackName(t){let e=Rp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Pp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Pt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Bt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Bt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Bt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Bt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Bt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Bt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};le.Composite=_c;le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};le.prototype.GetterByBindingType=[le.prototype._getValue_direct,le.prototype._getValue_array,le.prototype._getValue_arrayElement,le.prototype._getValue_toArray];le.prototype.SetterByBindingTypeAndVersioning=[[le.prototype._setValue_direct,le.prototype._setValue_direct_setNeedsUpdate,le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[le.prototype._setValue_array,le.prototype._setValue_array_setNeedsUpdate,le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[le.prototype._setValue_arrayElement,le.prototype._setValue_arrayElement_setNeedsUpdate,le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[le.prototype._setValue_fromArray,le.prototype._setValue_fromArray_setNeedsUpdate,le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nv=new Float32Array(1);var vc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function th(n,t,e,i){let s=Dp(i);switch(e){case kc:return n*t;case ks:return n*t/s.components*s.byteLength;case va:return n*t/s.components*s.byteLength;case $n:return n*t*2/s.components*s.byteLength;case ya:return n*t*2/s.components*s.byteLength;case Gc:return n*t*3/s.components*s.byteLength;case Fn:return n*t*4/s.components*s.byteLength;case Ma:return n*t*4/s.components*s.byteLength;case Ir:case Lr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Br:case Nr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ba:case Ta:return Math.max(n,16)*Math.max(t,8)/4;case Sa:case wa:return Math.max(n,8)*Math.max(t,8)/2;case Ea:case Ca:case Pa:case Da:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ra:case Or:case Ia:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case La:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ba:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Na:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ua:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Fa:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case za:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ka:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ga:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Va:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ha:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Wa:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Xa:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ya:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case qa:case Qa:case Za:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ja:case $a:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ur:case Ka:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Dp(n){switch(n){case tn:case Oc:return{byteLength:1,components:1};case zs:case Uc:case dn:return{byteLength:2,components:1};case xa:case _a:return{byteLength:2,components:4};case fn:case ga:case wn:return{byteLength:4,components:1};case Fc:case zc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Pt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Jf(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Lp(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,A)=>p.start-A.start);let d=0;for(let p=1;p<u.length;p++){let A=u[d],g=u[p];g.start<=A.start+A.count+1?A.count=Math.max(A.count,g.start+g.count-A.start):(++d,u[d]=g)}u.length=d+1;for(let p=0,A=u.length;p<A;p++){let g=u[p];n.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Bp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Np=`#ifdef USE_ALPHAHASH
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
#endif`,Op=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Up=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kp=`#ifdef USE_AOMAP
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
#endif`,Gp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vp=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Hp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qp=`#ifdef USE_IRIDESCENCE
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
#endif`,Qp=`#ifdef USE_BUMPMAP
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
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,im=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,sm=`vec3 transformedNormal = objectNormal;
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
#endif`,rm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,am=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cm="gl_FragColor = linearToOutputTexel( gl_FragColor );",hm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,um=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,fm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,pm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Am=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_m=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vm=`#ifdef USE_GRADIENTMAP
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
}`,ym=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bm=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,wm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Tm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Dm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Im=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Lm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Bm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Om=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Um=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,km=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hm=`#if defined( USE_POINTS_UV )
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
#endif`,Wm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ym=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qm=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zm=`#ifdef USE_MORPHTARGETS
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
#endif`,Jm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$m=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Km=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,nA=`#ifdef USE_NORMALMAP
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
#endif`,iA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,oA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,aA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,cA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,uA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mA=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,AA=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,gA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,xA=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,_A=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vA=`#ifdef USE_SKINNING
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
#endif`,yA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,MA=`#ifdef USE_SKINNING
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
#endif`,SA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,TA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,EA=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,CA=`#ifdef USE_TRANSMISSION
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
#endif`,RA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,PA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,DA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,IA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,LA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,BA=`uniform sampler2D t2D;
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
}`,NA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,OA=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,UA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,FA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zA=`#include <common>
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
}`,kA=`#if DEPTH_PACKING == 3200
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
}`,GA=`#define DISTANCE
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
}`,VA=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,HA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,WA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,XA=`uniform float scale;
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
}`,YA=`uniform vec3 diffuse;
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
}`,qA=`#include <common>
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
}`,QA=`uniform vec3 diffuse;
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
}`,ZA=`#define LAMBERT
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
}`,JA=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,$A=`#define MATCAP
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
}`,KA=`#define MATCAP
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
}`,jA=`#define NORMAL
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
}`,tg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,eg=`#define PHONG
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
}`,ng=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,ig=`#define STANDARD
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
}`,sg=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,rg=`#define TOON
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
}`,og=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,ag=`uniform float size;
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
}`,lg=`uniform vec3 diffuse;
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
}`,cg=`#include <common>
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
}`,hg=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,ug=`uniform float rotation;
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
}`,fg=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:Bp,alphahash_pars_fragment:Np,alphamap_fragment:Op,alphamap_pars_fragment:Up,alphatest_fragment:Fp,alphatest_pars_fragment:zp,aomap_fragment:kp,aomap_pars_fragment:Gp,batching_pars_vertex:Vp,batching_vertex:Hp,begin_vertex:Wp,beginnormal_vertex:Xp,bsdfs:Yp,iridescence_fragment:qp,bumpmap_pars_fragment:Qp,clipping_planes_fragment:Zp,clipping_planes_pars_fragment:Jp,clipping_planes_pars_vertex:$p,clipping_planes_vertex:Kp,color_fragment:jp,color_pars_fragment:tm,color_pars_vertex:em,color_vertex:nm,common:im,defaultnormal_vertex:sm,displacementmap_pars_vertex:rm,displacementmap_vertex:om,emissivemap_fragment:am,emissivemap_pars_fragment:lm,colorspace_fragment:cm,colorspace_pars_fragment:hm,envmap_fragment:um,envmap_common_pars_fragment:fm,envmap_pars_fragment:dm,envmap_pars_vertex:pm,envmap_physical_pars_fragment:wm,envmap_vertex:mm,fog_vertex:Am,fog_pars_vertex:gm,fog_fragment:xm,fog_pars_fragment:_m,gradientmap_pars_fragment:vm,lightmap_pars_fragment:ym,lights_lambert_fragment:Mm,lights_lambert_pars_fragment:Sm,lights_pars_begin:bm,lights_toon_fragment:Tm,lights_toon_pars_fragment:Em,lights_phong_fragment:Cm,lights_phong_pars_fragment:Rm,lights_physical_fragment:Pm,lights_physical_pars_fragment:Dm,lights_fragment_begin:Im,lights_fragment_maps:Lm,lights_fragment_end:Bm,lightprobes_pars_fragment:Nm,logdepthbuf_fragment:Om,logdepthbuf_pars_fragment:Um,logdepthbuf_pars_vertex:Fm,logdepthbuf_vertex:zm,map_fragment:km,map_pars_fragment:Gm,map_particle_fragment:Vm,map_particle_pars_fragment:Hm,metalnessmap_fragment:Wm,metalnessmap_pars_fragment:Xm,morphinstance_vertex:Ym,morphcolor_vertex:qm,morphnormal_vertex:Qm,morphtarget_pars_vertex:Zm,morphtarget_vertex:Jm,normal_fragment_begin:$m,normal_fragment_maps:Km,normal_pars_fragment:jm,normal_pars_vertex:tA,normal_vertex:eA,normalmap_pars_fragment:nA,clearcoat_normal_fragment_begin:iA,clearcoat_normal_fragment_maps:sA,clearcoat_pars_fragment:rA,iridescence_pars_fragment:oA,opaque_fragment:aA,packing:lA,premultiplied_alpha_fragment:cA,project_vertex:hA,dithering_fragment:uA,dithering_pars_fragment:fA,roughnessmap_fragment:dA,roughnessmap_pars_fragment:pA,shadowmap_pars_fragment:mA,shadowmap_pars_vertex:AA,shadowmap_vertex:gA,shadowmask_pars_fragment:xA,skinbase_vertex:_A,skinning_pars_vertex:vA,skinning_vertex:yA,skinnormal_vertex:MA,specularmap_fragment:SA,specularmap_pars_fragment:bA,tonemapping_fragment:wA,tonemapping_pars_fragment:TA,transmission_fragment:EA,transmission_pars_fragment:CA,uv_pars_fragment:RA,uv_pars_vertex:PA,uv_vertex:DA,worldpos_vertex:IA,background_vert:LA,background_frag:BA,backgroundCube_vert:NA,backgroundCube_frag:OA,cube_vert:UA,cube_frag:FA,depth_vert:zA,depth_frag:kA,distance_vert:GA,distance_frag:VA,equirect_vert:HA,equirect_frag:WA,linedashed_vert:XA,linedashed_frag:YA,meshbasic_vert:qA,meshbasic_frag:QA,meshlambert_vert:ZA,meshlambert_frag:JA,meshmatcap_vert:$A,meshmatcap_frag:KA,meshnormal_vert:jA,meshnormal_frag:tg,meshphong_vert:eg,meshphong_frag:ng,meshphysical_vert:ig,meshphysical_frag:sg,meshtoon_vert:rg,meshtoon_frag:og,points_vert:ag,points_frag:lg,shadow_vert:cg,shadow_frag:hg,sprite_vert:ug,sprite_frag:fg},xt={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Lt}},envmap:{envMap:{value:null},envMapRotation:{value:new Lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Lt},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0},uvTransform:{value:new Lt}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}}},jn={basic:{uniforms:Ze([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:Ze([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Ct(0)},envMapIntensity:{value:1}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:Ze([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:Ze([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:Ze([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Ct(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:Ze([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:Ze([xt.points,xt.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:Ze([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:Ze([xt.common,xt.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:Ze([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:Ze([xt.sprite,xt.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Lt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distance:{uniforms:Ze([xt.common,xt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distance_vert,fragmentShader:Gt.distance_frag},shadow:{uniforms:Ze([xt.lights,xt.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};jn.physical={uniforms:Ze([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Lt},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Lt},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Lt},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Lt},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Lt},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Lt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var ja={r:0,b:0,g:0},dg=new ie,$f=new Lt;$f.set(-1,0,0,0,1,0,0,0,1);function pg(n,t,e,i,s,r){let o=new Ct(0),a=s===!0?0:1,l,c,h=null,u=0,d=null;function p(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let v=y.backgroundBlurriness>0;M=t.get(M,v)}return M}function A(y){let M=!1,v=p(y);v===null?f(o,a):v&&v.isColor&&(f(v,1),M=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,M){let v=p(M);v&&v.isCubeTexture?(c===void 0&&(c=new Ue(new Ii(1,1,1),new ke({name:"BackgroundCubeMaterial",uniforms:ss(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,_,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(dg.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply($f),c.material.toneMapped=Yt.getTransfer(v.colorSpace)!==Kt,(h!==v||u!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ue(new gi(2,2),new ke({name:"BackgroundMaterial",uniforms:ss(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Yt.getTransfer(v.colorSpace)!==Kt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function f(y,M){y.getRGB(ja,$c(n)),e.buffers.color.setClear(ja.r,ja.g,ja.b,M,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),a=M,f(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,f(o,a)},render:A,addToRenderList:g,dispose:m}}function mg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(R,I,U,L,k){let X=!1,V=u(R,L,U,I);r!==V&&(r=V,c(r.object)),X=p(R,L,U,k),X&&A(R,L,U,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,v(R,I,U,L),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return n.createVertexArray()}function c(R){return n.bindVertexArray(R)}function h(R){return n.deleteVertexArray(R)}function u(R,I,U,L){let k=L.wireframe===!0,X=i[I.id];X===void 0&&(X={},i[I.id]=X);let V=R.isInstancedMesh===!0?R.id:0,tt=X[V];tt===void 0&&(tt={},X[V]=tt);let P=tt[U.id];P===void 0&&(P={},tt[U.id]=P);let B=P[k];return B===void 0&&(B=d(l()),P[k]=B),B}function d(R){let I=[],U=[],L=[];for(let k=0;k<e;k++)I[k]=0,U[k]=0,L[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:U,attributeDivisors:L,object:R,attributes:{},index:null}}function p(R,I,U,L){let k=r.attributes,X=I.attributes,V=0,tt=U.getAttributes();for(let P in tt)if(tt[P].location>=0){let G=k[P],J=X[P];if(J===void 0&&(P==="instanceMatrix"&&R.instanceMatrix&&(J=R.instanceMatrix),P==="instanceColor"&&R.instanceColor&&(J=R.instanceColor)),G===void 0||G.attribute!==J||J&&G.data!==J.data)return!0;V++}return r.attributesNum!==V||r.index!==L}function A(R,I,U,L){let k={},X=I.attributes,V=0,tt=U.getAttributes();for(let P in tt)if(tt[P].location>=0){let G=X[P];G===void 0&&(P==="instanceMatrix"&&R.instanceMatrix&&(G=R.instanceMatrix),P==="instanceColor"&&R.instanceColor&&(G=R.instanceColor));let J={};J.attribute=G,G&&G.data&&(J.data=G.data),k[P]=J,V++}r.attributes=k,r.attributesNum=V,r.index=L}function g(){let R=r.newAttributes;for(let I=0,U=R.length;I<U;I++)R[I]=0}function f(R){m(R,0)}function m(R,I){let U=r.newAttributes,L=r.enabledAttributes,k=r.attributeDivisors;U[R]=1,L[R]===0&&(n.enableVertexAttribArray(R),L[R]=1),k[R]!==I&&(n.vertexAttribDivisor(R,I),k[R]=I)}function y(){let R=r.newAttributes,I=r.enabledAttributes;for(let U=0,L=I.length;U<L;U++)I[U]!==R[U]&&(n.disableVertexAttribArray(U),I[U]=0)}function M(R,I,U,L,k,X,V){V===!0?n.vertexAttribIPointer(R,I,U,k,X):n.vertexAttribPointer(R,I,U,L,k,X)}function v(R,I,U,L){g();let k=L.attributes,X=U.getAttributes(),V=I.defaultAttributeValues;for(let tt in X){let P=X[tt];if(P.location>=0){let B=k[tt];if(B===void 0&&(tt==="instanceMatrix"&&R.instanceMatrix&&(B=R.instanceMatrix),tt==="instanceColor"&&R.instanceColor&&(B=R.instanceColor)),B!==void 0){let G=B.normalized,J=B.itemSize,et=t.get(B);if(et===void 0)continue;let q=et.buffer,it=et.type,at=et.bytesPerElement,vt=it===n.INT||it===n.UNSIGNED_INT||B.gpuType===ga;if(B.isInterleavedBufferAttribute){let mt=B.data,Ft=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,ge=B.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let It=0;It<P.locationSize;It++)m(P.location+It,mt.meshPerAttribute);R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let It=0;It<P.locationSize;It++)f(P.location+It);n.bindBuffer(n.ARRAY_BUFFER,q);for(let It=0;It<P.locationSize;It++)M(P.location+It,J/P.locationSize,it,G,Ft*at,(ge+J/P.locationSize*It)*at,vt)}else{if(B.isInstancedBufferAttribute){for(let mt=0;mt<P.locationSize;mt++)m(P.location+mt,B.meshPerAttribute);R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let mt=0;mt<P.locationSize;mt++)f(P.location+mt);n.bindBuffer(n.ARRAY_BUFFER,q);for(let mt=0;mt<P.locationSize;mt++)M(P.location+mt,J/P.locationSize,it,G,J*at,J/P.locationSize*mt*at,vt)}}else if(V!==void 0){let G=V[tt];if(G!==void 0)switch(G.length){case 2:n.vertexAttrib2fv(P.location,G);break;case 3:n.vertexAttrib3fv(P.location,G);break;case 4:n.vertexAttrib4fv(P.location,G);break;default:n.vertexAttrib1fv(P.location,G)}}}}y()}function S(){C();for(let R in i){let I=i[R];for(let U in I){let L=I[U];for(let k in L){let X=L[k];for(let V in X)h(X[V].object),delete X[V];delete L[k]}}delete i[R]}}function _(R){if(i[R.id]===void 0)return;let I=i[R.id];for(let U in I){let L=I[U];for(let k in L){let X=L[k];for(let V in X)h(X[V].object),delete X[V];delete L[k]}}delete i[R.id]}function x(R){for(let I in i){let U=i[I];for(let L in U){let k=U[L];if(k[R.id]===void 0)continue;let X=k[R.id];for(let V in X)h(X[V].object),delete X[V];delete k[R.id]}}}function b(R){for(let I in i){let U=i[I],L=R.isInstancedMesh===!0?R.id:0,k=U[L];if(k!==void 0){for(let X in k){let V=k[X];for(let tt in V)h(V[tt].object),delete V[tt];delete k[X]}delete U[L],Object.keys(U).length===0&&delete i[I]}}}function C(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:w,dispose:S,releaseStatesOfGeometry:_,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:g,enableAttribute:f,disableUnusedAttributes:y}}function Ag(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function gg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Fn&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let b=x===dn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==tn&&x!==wn&&!b&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Pt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Pt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Pt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),A=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),_=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:A,maxTextureSize:g,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:v,maxSamples:S,samples:_}}function xg(n){let t=this,e=null,i=0,s=!1,r=!1,o=new On,a=new Lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let A=u.clippingPlanes,g=u.clipIntersection,f=u.clipShadows,m=n.get(u);if(!s||A===null||A.length===0||r&&!f)r?h(null):c();else{let y=r?0:i,M=y*4,v=m.clippingState||null;l.value=v,v=h(A,d,M,p);for(let S=0;S!==M;++S)v[S]=e[S];m.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,p,A){let g=u!==null?u.length:0,f=null;if(g!==0){if(f=l.value,A!==!0||f===null){let m=p+g*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(f===null||f.length<m)&&(f=new Float32Array(m));for(let M=0,v=p;M!==g;++M,v+=4)o.copy(u[M]).applyMatrix4(y,a),o.normal.toArray(f,v),f[v+3]=o.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,f}}var kr=class extends ve{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new br(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ii(5,5,5),r=new ke({name:"CubemapFromEquirect",uniforms:ss(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ge,blending:ts});r.uniforms.tEquirect.value=e;let o=new Ue(s,r),a=e.minFilter;return e.minFilter===je&&(e.minFilter=we),new Ns(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Cf=256,_g=3,vg=20,Kf=256,jf=16,yg=3,Mg=new z,Sg=new Ct,el=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ns(1,10,null),this._boxMesh=new Ue(new Ii(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Mg}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,A=l.autoClearStencil,g=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(t.background=l.getClearColor(Sg));let f=new Ns(i,s,h);return f.position.copy(a),f.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=A,t.background=g,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Df(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Cf,Zc(t))}_fromTexture(t,e){t.mapping===ns||t.mapping===Fs?this._setSize(t.image.length===0?Cf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Rf(t,!1,!1),i=Math.log2(t)-_g;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Rf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ns||t.mapping===Fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Df()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Pf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=bg(),this._integrationMaterial=wg());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/jf);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-yg)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Kf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Tg());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function Rf(n,t,e){return new kr(n,{minFilter:je,generateMipmaps:t,type:dn,colorSpace:dr,depthBuffer:e})}function Gr(n,t,e){return new ke({name:n,uniforms:t,vertexShader:Gt.cube_vert,fragmentShader:e,side:Ge,blending:ts,depthTest:!1,depthWrite:!1})}function bg(){return Gr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function wg(){return Gr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Tg(){return Gr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Pf(){return Gr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Df(){return Gr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Eg(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,p=!1){return d==null?null:p?o(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===pa||p===ma)if(t.has(d)){let A=t.get(d).texture;return a(A,d.mapping)}else{let A=d.image;if(A&&A.height>0){let g=new kr(A.height);return g.fromEquirectangularTexture(n,d),t.set(d,g),d.addEventListener("dispose",c),a(g.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,A=p===pa||p===ma,g=p===ns||p===Fs;if(A||g){let f=e.get(d),m=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new el(n)),f=A?i.fromEquirectangular(d,f):i.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,e.set(d,f),f.texture;if(f!==void 0)return f.texture;{let y=d.image;return A&&y&&y.height>0||g&&y&&l(y)?(i===null&&(i=new el(n)),f=A?i.fromEquirectangular(d):i.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,e.set(d,f),d.addEventListener("dispose",h),f.texture):null}}}return d}function a(d,p){return p===pa?d.mapping=ns:p===ma&&(d.mapping=Fs),d}function l(d){let p=0,A=6;for(let g=0;g<A;g++)d[g]!==void 0&&p++;return p===A}function c(d){let p=d.target;p.removeEventListener("dispose",c);let A=t.get(p);A!==void 0&&(t.delete(p),A.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let A=e.get(p);A!==void 0&&(e.delete(p),A.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Cg(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&cr("WebGLRenderer: "+i+" extension not supported."),s}}}function Rg(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(A=>delete s[A]);function a(A){l(A.target)}function l(A){A.index!==null&&t.remove(A.index);for(let f in A.attributes)t.remove(A.attributes[f]);A.removeEventListener("dispose",a),delete s[A.id],o.unregister(A);let g=r.get(A);g&&(t.remove(g),r.delete(A)),i.releaseStatesOfGeometry(A),A.isInstancedBufferGeometry===!0&&delete A._maxInstanceCount,e.memory.geometries--}function c(A,g){return s[g.id]!==void 0||(g.addEventListener("dispose",a),s[g.id]=new WeakRef(g),o.register(g,g.id,g),e.memory.geometries++),g}function h(A){let g=A.attributes;for(let f in g)t.update(g[f],n.ARRAY_BUFFER)}function u(A){let g=A.index,f=A.attributes.position,m=0;if(f===void 0)return;let y=g!==null?g.array.length:f.array.length/3-1,M=f.count>=65535?Mr:yr,v=new M(Math.ceil(y/3)*6,1),S=v.array;if(g!==null){let x=g.array;m=g.version;for(let b=0,C=0;b<y;b+=3){let w=x[b+0],R=x[b+1],I=x[b+2];S[C++]=w,S[C++]=R,S[C++]=R,S[C++]=I,S[C++]=I,S[C++]=w}}else{m=f.version;for(let x=0,b=0;x<y;x+=3){let C=x+0,w=x+1,R=x+2;S[b++]=C,S[b++]=w,S[b++]=w,S[b++]=R,S[b++]=R,S[b++]=C}}v.version=m;let _=r.get(A);_&&t.remove(_),r.set(A,v)}function d(A){let g=r.get(A);if(g){let f=A.index;f!==null&&g.version<f.version&&u(A)}else u(A);return r.get(A)}function p(){for(let A in s){let g=s[A].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function Pg(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*o),e.update(d,i,1)}function c(u,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,u*o,p),e.update(d,i,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,p);let g=0;for(let f=0;f<p;f++)g+=d[f];e.update(g,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Dg(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Bt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Ig(n,t,e){let i=new WeakMap,s=new Jt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let C=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,A=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;p===!0&&(M=1),A===!0&&(M=2),g===!0&&(M=3);let v=a.attributes.position.count*M,S=1;v>t.maxTextureSize&&(S=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let _=new Float32Array(v*S*4*u),x=new gr(_,v,S,u);x.type=wn,x.needsUpdate=!0;let b=M*4;for(let w=0;w<u;w++){let R=f[w],I=m[w],U=y[w],L=v*S*4*w;for(let k=0;k<R.count;k++){let X=k*b;p===!0&&(s.fromBufferAttribute(R,k),_[L+X+0]=s.x,_[L+X+1]=s.y,_[L+X+2]=s.z,_[L+X+3]=0),A===!0&&(s.fromBufferAttribute(I,k),_[L+X+4]=s.x,_[L+X+5]=s.y,_[L+X+6]=s.z,_[L+X+7]=0),g===!0&&(s.fromBufferAttribute(U,k),_[L+X+8]=s.x,_[L+X+9]=s.y,_[L+X+10]=s.z,_[L+X+11]=U.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new qt(v,S)},i.set(a,d),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];let A=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",A),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Lg(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Bg={[Cc]:"LINEAR_TONE_MAPPING",[Rc]:"REINHARD_TONE_MAPPING",[Pc]:"CINEON_TONE_MAPPING",[Dc]:"ACES_FILMIC_TONE_MAPPING",[Lc]:"AGX_TONE_MAPPING",[Bc]:"NEUTRAL_TONE_MAPPING",[Ic]:"CUSTOM_TONE_MAPPING"};function Ng(n,t,e,i,s,r){let o=new ve(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ye;h.setAttribute("position",new jt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new jt([0,2,0,0,2,0],2));let u=new ta({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Ue(h,u),p=new Bs(-1,1,1,-1,0,1),A=null,g=null,f=!1,m,y=null,M=[],v=!1;this.setSize=function(S,_){o.setSize(S,_),a!==null&&a.setSize(S,_),l!==null&&l.setSize(S,_);for(let x=0;x<M.length;x++){let b=M[x];b.setSize&&b.setSize(S,_)}},this.setEffects=function(S){M=S,v=M.length>0&&M[0].isRenderPass===!0;let _=o.width,x=o.height;M.length>0&&a===null&&(a=new ve(_,x,{type:dn,depthBuffer:!1,stencilBuffer:!1}),l=new ve(_,x,{type:dn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&M.some(C=>C.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new Un(_,x),r===!0&&(c.format=_i,c.type=is)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let C=0;C<M.length;C++){let w=M[C];w.setSize&&w.setSize(_,x),b&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(c)}},this.begin=function(S,_){if(f||S.toneMapping===Jn&&M.length===0)return!1;if(y=_,_!==null){let x=_.width,b=_.height;(o.width!==x||o.height!==b)&&this.setSize(x,b)}return v===!1&&S.setRenderTarget(o),m=S.toneMapping,S.toneMapping=Jn,!0},this.hasRenderPass=function(){return v},this.end=function(S,_){S.toneMapping=m,f=!0;let x=o,b=a;for(let C=0;C<M.length;C++){let w=M[C];w.enabled!==!1&&(w.render(S,b,x,_),w.needsSwap!==!1&&(x=b,b=b===a?l:a))}if(A!==S.outputColorSpace||g!==S.toneMapping){A=S.outputColorSpace,g=S.toneMapping,u.defines={},Yt.getTransfer(A)===Kt&&(u.defines.SRGB_TRANSFER="");let C=Bg[g];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,S.setRenderTarget(y),S.render(d,p),y=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var td=new Ke,ed=new Un(1,1),nd=new Tr(1),id=new gr,sd=new xr,rd=new br,If=[],Lf=[],Bf=new Float32Array(16),Nf=new Float32Array(9),Of=new Float32Array(4);function Hs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=If[s];if(r===void 0&&(r=new Float32Array(s),If[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Te(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ee(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function nl(n,t){let e=Lf[t];e===void 0&&(e=new Int32Array(t),Lf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Og(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Ug(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;n.uniform2fv(this.addr,t),Ee(e,t)}}function Fg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;n.uniform3fv(this.addr,t),Ee(e,t)}}function zg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;n.uniform4fv(this.addr,t),Ee(e,t)}}function kg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Te(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ee(e,t)}else{if(Te(e,i))return;Of.set(i),n.uniformMatrix2fv(this.addr,!1,Of),Ee(e,i)}}function Gg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Te(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ee(e,t)}else{if(Te(e,i))return;Nf.set(i),n.uniformMatrix3fv(this.addr,!1,Nf),Ee(e,i)}}function Vg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Te(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ee(e,t)}else{if(Te(e,i))return;Bf.set(i),n.uniformMatrix4fv(this.addr,!1,Bf),Ee(e,i)}}function Hg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Wg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;n.uniform2iv(this.addr,t),Ee(e,t)}}function Xg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;n.uniform3iv(this.addr,t),Ee(e,t)}}function Yg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;n.uniform4iv(this.addr,t),Ee(e,t)}}function qg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Qg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;n.uniform2uiv(this.addr,t),Ee(e,t)}}function Zg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;n.uniform3uiv(this.addr,t),Ee(e,t)}}function Jg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;n.uniform4uiv(this.addr,t),Ee(e,t)}}function il(n){return n.version===0&&(n.compareFunction=Xc,n.needsUpdate=!0),n}function $g(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=il(ed):r=td,e.setTexture2D(t||r,s)}function Kg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||sd,s)}function jg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=il(nd):r=rd,e.setTextureCube(t||r,s)}function t1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||id,s)}function e1(n){switch(n){case 5126:return Og;case 35664:return Ug;case 35665:return Fg;case 35666:return zg;case 35674:return kg;case 35675:return Gg;case 35676:return Vg;case 5124:case 35670:return Hg;case 35667:case 35671:return Wg;case 35668:case 35672:return Xg;case 35669:case 35673:return Yg;case 5125:return qg;case 36294:return Qg;case 36295:return Zg;case 36296:return Jg;case 35678:case 36198:case 36298:case 36306:case 35682:return $g;case 35679:case 36299:case 36307:return Kg;case 35680:case 36300:case 36308:case 36293:return jg;case 36289:case 36303:case 36311:case 36292:return t1}}function n1(n,t){n.uniform1fv(this.addr,t)}function i1(n,t){let e=Hs(t,this.size,2);n.uniform2fv(this.addr,e)}function s1(n,t){let e=Hs(t,this.size,3);n.uniform3fv(this.addr,e)}function r1(n,t){let e=Hs(t,this.size,4);n.uniform4fv(this.addr,e)}function o1(n,t){let e=Hs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function a1(n,t){let e=Hs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function l1(n,t){let e=Hs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function c1(n,t){n.uniform1iv(this.addr,t)}function h1(n,t){n.uniform2iv(this.addr,t)}function u1(n,t){n.uniform3iv(this.addr,t)}function f1(n,t){n.uniform4iv(this.addr,t)}function d1(n,t){n.uniform1uiv(this.addr,t)}function p1(n,t){n.uniform2uiv(this.addr,t)}function m1(n,t){n.uniform3uiv(this.addr,t)}function A1(n,t){n.uniform4uiv(this.addr,t)}function g1(n,t,e){let i=this.cache,s=t.length,r=nl(e,s);Te(i,r)||(n.uniform1iv(this.addr,r),Ee(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=il(ed):o=td;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function x1(n,t,e){let i=this.cache,s=t.length,r=nl(e,s);Te(i,r)||(n.uniform1iv(this.addr,r),Ee(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||sd,r[o])}function _1(n,t,e){let i=this.cache,s=t.length,r=nl(e,s);Te(i,r)||(n.uniform1iv(this.addr,r),Ee(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=il(nd):o=rd;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function v1(n,t,e){let i=this.cache,s=t.length,r=nl(e,s);Te(i,r)||(n.uniform1iv(this.addr,r),Ee(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||id,r[o])}function y1(n){switch(n){case 5126:return n1;case 35664:return i1;case 35665:return s1;case 35666:return r1;case 35674:return o1;case 35675:return a1;case 35676:return l1;case 5124:case 35670:return c1;case 35667:case 35671:return h1;case 35668:case 35672:return u1;case 35669:case 35673:return f1;case 5125:return d1;case 36294:return p1;case 36295:return m1;case 36296:return A1;case 35678:case 36198:case 36298:case 36306:case 35682:return g1;case 35679:case 36299:case 36307:return x1;case 35680:case 36300:case 36308:case 36293:return _1;case 36289:case 36303:case 36311:case 36292:return v1}}var ih=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=e1(e.type)}},sh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=y1(e.type)}},rh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},eh=/(\w+)(\])?(\[|\.)?/g;function Uf(n,t){n.seq.push(t),n.map[t.id]=t}function M1(n,t,e){let i=n.name,s=i.length;for(eh.lastIndex=0;;){let r=eh.exec(i),o=eh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Uf(e,c===void 0?new ih(a,n,t):new sh(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new rh(a),Uf(e,u)),e=u}}}var Vs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);M1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Ff(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var S1=37297,b1=0;function w1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var zf=new Lt;function T1(n){Yt._getMatrix(zf,Yt.workingColorSpace,n);let t=`mat3( ${zf.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(n)){case pr:return[t,"LinearTransferOETF"];case Kt:return[t,"sRGBTransferOETF"];default:return Pt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function kf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+w1(n.getShaderSource(t),a)}else return r}function E1(n,t){let e=T1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var C1={[Cc]:"Linear",[Rc]:"Reinhard",[Pc]:"Cineon",[Dc]:"ACESFilmic",[Lc]:"AgX",[Bc]:"Neutral",[Ic]:"Custom"};function R1(n,t){let e=C1[t];return e===void 0?(Pt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var tl=new z;function P1(){Yt.getLuminanceCoefficients(tl);let n=tl.x.toFixed(4),t=tl.y.toFixed(4),e=tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function D1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zr).join(`
`)}function I1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function L1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function zr(n){return n!==""}function Gf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Vf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var B1=/^[ \t]*#include +<([\w\d./]+)>/gm;function oh(n){return n.replace(B1,N1)}function N1(n,t){let e=Gt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return oh(e)}var O1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hf(n){return n.replace(O1,U1)}function U1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wf(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var F1={[Pr]:"SHADOWMAP_TYPE_PCF",[Os]:"SHADOWMAP_TYPE_VSM"};function z1(n){return F1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var k1={[Fs]:"ENVMAP_MODE_REFRACTION"};function G1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":k1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var V1={[Ec]:"ENVMAP_BLENDING_MULTIPLY",[of]:"ENVMAP_BLENDING_MIX",[af]:"ENVMAP_BLENDING_ADD"};function H1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":V1[n.combine]||"ENVMAP_BLENDING_NONE"}function W1(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=z1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=G1(e),u=H1(e),d=D1(e),p=I1(r),A=s.createProgram(),g,f,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(zr).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(zr).join(`
`),f.length>0&&(f+=`
`)):(g=[Wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zr).join(`
`),f=[Wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Jn?"#define TONE_MAPPING":"",e.toneMapping!==Jn?Gt.tonemapping_pars_fragment:"",e.toneMapping!==Jn?R1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,E1("linearToOutputTexel",e.outputColorSpace),P1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(zr).join(`
`)),o=oh(o),o=Gf(o,e),o=Vf(o,e),a=oh(a),a=Gf(a,e),a=Vf(a,e),o=Hf(o),a=Hf(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",e.glslVersion===Yc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=m+g+o,M=m+f+a,v=Ff(s,s.VERTEX_SHADER,y),S=Ff(s,s.FRAGMENT_SHADER,M);s.attachShader(A,v),s.attachShader(A,S),e.index0AttributeName!==void 0?s.bindAttribLocation(A,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(A,0,"position"),s.linkProgram(A);function _(w){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(A)||"",I=s.getShaderInfoLog(v)||"",U=s.getShaderInfoLog(S)||"",L=R.trim(),k=I.trim(),X=U.trim(),V=!0,tt=!0;if(s.getProgramParameter(A,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,A,v,S);else{let P=kf(s,v,"vertex"),B=kf(s,S,"fragment");Bt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(A,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+L+`
`+P+`
`+B)}else L!==""?Pt("WebGLProgram: Program Info Log:",L):(k===""||X==="")&&(tt=!1);tt&&(w.diagnostics={runnable:V,programLog:L,vertexShader:{log:k,prefix:g},fragmentShader:{log:X,prefix:f}})}s.deleteShader(v),s.deleteShader(S),x=new Vs(s,A),b=L1(s,A)}let x;this.getUniforms=function(){return x===void 0&&_(this),x};let b;this.getAttributes=function(){return b===void 0&&_(this),b};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(A,S1)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(A),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=b1++,this.cacheKey=t,this.usedTimes=1,this.program=A,this.vertexShader=v,this.fragmentShader=S,this}var X1=0,ah=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new lh(t),e.set(t,i)),i}},lh=class{constructor(t){this.id=X1++,this.code=t,this.usedTimes=0}};function Y1(n){return n===$n||n===Or||n===Ur}function q1(n,t,e,i,s,r){let o=new vr,a=new ah,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function A(x,b,C,w,R,I){let U=w.fog,L=R.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?w.environment:null,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=t.get(x.envMap||k,X),tt=d[x.type],P=i.precision;x.precision!==null&&(P=i.getMaxPrecision(x.precision),P!==x.precision&&Pt("WebGLProgram.getParameters:",x.precision,"not supported, using",P,"instead."));let B=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,G=B!==void 0?B.length:0,J=0;L.morphAttributes.position!==void 0&&(J=1),L.morphAttributes.normal!==void 0&&(J=2),L.morphAttributes.color!==void 0&&(J=3);let et,q,it,at;if(tt){let gt=jn[tt];et=gt.vertexShader,q=gt.fragmentShader}else{et=x.vertexShader,q=x.fragmentShader;let gt=a.getVertexShaderStage(x),ne=a.getFragmentShaderStage(x);a.update(x,gt,ne),it=gt.id,at=ne.id}let vt=n.getRenderTarget(),mt=n.state.buffers.depth.getReversed(),Ft=R.isInstancedMesh===!0,ge=R.isBatchedMesh===!0,It=!!x.map,ee=!!x.matcap,se=!!V,Ht=se&&V.isPMREMTexture===!0,Fe=!!x.aoMap,Se=!!x.lightMap,en=!!x.bumpMap&&x.wireframe===!1,de=!!x.normalMap,Xn=!!x.displacementMap,Ie=!!x.emissiveMap,An=!!x.metalnessMap,gn=!!x.roughnessMap,xn=x.anisotropy>0,F=x.clearcoat>0,_n=x.diffuseRoughness>0,ce=x.dispersion>0,he=x.retroreflectivity>0,At=x.iridescence>0,be=x.sheen>0,Dt=x.transmission>0,Nt=xn&&!!x.anisotropyMap,D=F&&!!x.clearcoatMap,T=F&&!!x.clearcoatNormalMap,W=F&&!!x.clearcoatRoughnessMap,st=_n&&!!x.diffuseRoughnessMap,nt=At&&!!x.iridescenceMap,lt=At&&!!x.iridescenceThicknessMap,dt=be&&!!x.sheenColorMap,$=be&&!!x.sheenRoughnessMap,K=!!x.specularMap,ht=!!x.specularColorMap,N=!!x.specularIntensityMap,j=Dt&&!!x.transmissionMap,Z=Dt&&!!x.thicknessMap,ut=!!x.gradientMap,ot=!!x.alphaMap,ct=x.alphaTest>0,Et=!!x.alphaHash,kt=!!x.extensions,rt=Jn;x.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(rt=n.toneMapping);let Rt=Ht?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,zt={shaderID:tt,shaderType:x.type,shaderName:x.name,vertexShader:et,fragmentShader:q,defines:x.defines,customVertexShaderID:it,customFragmentShaderID:at,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:P,batching:ge,batchingColor:ge&&R._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&R.instanceColor!==null,instancingMorph:Ft&&R.morphTexture!==null,outputColorSpace:vt===null?n.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:Yt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:It,matcap:ee,envMap:se,envMapMode:se&&V.mapping,envMapPMREM:Ht,envMapMaxLod:Ht?Rt.length-1:null,envMapSize:Ht?Rt[0].width:null,aoMap:Fe,lightMap:Se,bumpMap:en,normalMap:de,displacementMap:Xn,emissiveMap:Ie,normalMapObjectSpace:de&&x.normalMapType===hf,normalMapTangentSpace:de&&x.normalMapType===Vc,packedNormalMap:de&&x.normalMapType===Vc&&Y1(x.normalMap.format),metalnessMap:An,roughnessMap:gn,anisotropy:xn,anisotropyMap:Nt,clearcoat:F,clearcoatMap:D,clearcoatNormalMap:T,clearcoatRoughnessMap:W,diffuseRoughness:_n,diffuseRoughnessMap:st,dispersion:ce,retroreflection:he,iridescence:At,iridescenceMap:nt,iridescenceThicknessMap:lt,sheen:be,sheenColorMap:dt,sheenRoughnessMap:$,specularMap:K,specularColorMap:ht,specularIntensityMap:N,transmission:Dt,transmissionMap:j,thicknessMap:Z,gradientMap:ut,opaque:x.transparent===!1&&x.blending===Us&&x.alphaToCoverage===!1,alphaMap:ot,alphaTest:ct,alphaHash:Et,combine:x.combine,mapUv:It&&p(x.map.channel),aoMapUv:Fe&&p(x.aoMap.channel),lightMapUv:Se&&p(x.lightMap.channel),bumpMapUv:en&&p(x.bumpMap.channel),normalMapUv:de&&p(x.normalMap.channel),displacementMapUv:Xn&&p(x.displacementMap.channel),emissiveMapUv:Ie&&p(x.emissiveMap.channel),metalnessMapUv:An&&p(x.metalnessMap.channel),roughnessMapUv:gn&&p(x.roughnessMap.channel),anisotropyMapUv:Nt&&p(x.anisotropyMap.channel),clearcoatMapUv:D&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:$&&p(x.sheenRoughnessMap.channel),specularMapUv:K&&p(x.specularMap.channel),specularColorMapUv:ht&&p(x.specularColorMap.channel),specularIntensityMapUv:N&&p(x.specularIntensityMap.channel),transmissionMapUv:j&&p(x.transmissionMap.channel),thicknessMapUv:Z&&p(x.thicknessMap.channel),alphaMapUv:ot&&p(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(de||xn),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!L.attributes.uv&&(It||ot),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&de===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:mt,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:J,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:I.filter(gt=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:rt,decodeVideoTexture:It&&x.map.isVideoTexture===!0&&Yt.getTransfer(x.map.colorSpace)===Kt,decodeVideoTextureEmissive:Ie&&x.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(x.emissiveMap.colorSpace)===Kt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===sn,flipSided:x.side===Ge,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:kt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&x.extensions.multiDraw===!0||ge)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return zt.vertexUv1s=l.has(1),zt.vertexUv2s=l.has(2),zt.vertexUv3s=l.has(3),l.clear(),zt}function g(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)b.push(C),b.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(f(b,x),m(b,x),b.push(n.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function f(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let b=d[x.type],C;if(b){let w=jn[b];C=wf.clone(w.uniforms)}else C=x.uniforms;return C}function M(x,b){let C=h.get(b);return C!==void 0?++C.usedTimes:(C=new W1(n,b,x,s),c.push(C),h.set(b,C)),C}function v(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function S(x){a.remove(x)}function _(){a.dispose()}return{getParameters:A,getProgramCacheKey:g,getUniforms:y,acquireProgram:M,releaseProgram:v,releaseShaderCache:S,programs:c,dispose:_}}function Q1(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Z1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Xf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Yf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function a(d,p,A,g,f,m){let y=n[t];return y===void 0?(y={id:d.id,object:d,geometry:p,material:A,materialVariant:o(d),groupOrder:g,renderOrder:d.renderOrder,z:f,group:m},n[t]=y):(y.id=d.id,y.object=d,y.geometry=p,y.material=A,y.materialVariant=o(d),y.groupOrder=g,y.renderOrder=d.renderOrder,y.z=f,y.group=m),t++,y}function l(d,p,A,g,f,m,y){y.reversedDepth===!0&&(f=-f);let M=a(d,p,A,g,f,m);A.transmission>0?i.push(M):A.transparent===!0?s.push(M):e.push(M)}function c(d,p,A,g,f,m){let y=a(d,p,A,g,f,m);A.transmission>0?i.unshift(y):A.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,p){e.length>1&&e.sort(d||Z1),i.length>1&&i.sort(p||Xf),s.length>1&&s.sort(p||Xf)}function u(){for(let d=t,p=n.length;d<p;d++){let A=n[d];if(A.id===null)break;A.id=null,A.object=null,A.geometry=null,A.material=null,A.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function J1(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Yf,n.set(i,[o])):s>=r.length?(o=new Yf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function $1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new Ct};break;case"SpotLight":e={position:new z,direction:new z,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":e={color:new Ct,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function K1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var j1=0;function tx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function ex(n){let t=new $1,e=K1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let s=new z,r=new ie,o=new ie;function a(c){let h=0,u=0,d=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let p=0,A=0,g=0,f=0,m=0,y=0,M=0,v=0,S=0,_=0,x=0,b=0,C=0,w=0;c.sort(tx);for(let I=0,U=c.length;I<U;I++){let L=c[I],k=L.color,X=L.intensity,V=L.distance,tt=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===$n?tt=L.shadow.map.texture:tt=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=k.r*X,u+=k.g*X,d+=k.b*X;else if(L.isLightProbe){for(let P=0;P<9;P++)i.probe[P].addScaledVector(L.sh.coefficients[P],X);w++}else if(L.isSunLight){let P=t.get(L);if(P.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let B=L.shadow,G=e.get(L);G.shadowIntensity=B.intensity,G.shadowBias=B.bias,G.shadowNormalBias=B.normalBias,G.shadowRadius=B.radius,G.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),i.sunShadow[A]=G,i.sunShadowMap[A]=tt;let J=B.getViewportCount();for(let et=0;et<J;et++)i.sunShadowMatrix[g+et]=B.getMatrix(et),i.sunShadowCascade[g+et]=B._cascadeData[et];g+=J,A++}i.sun[p]=P,p++}else if(L.isDirectionalLight){let P=t.get(L);if(P.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let B=L.shadow,G=e.get(L);G.shadowIntensity=B.intensity,G.shadowBias=B.bias,G.shadowNormalBias=B.normalBias,G.shadowRadius=B.radius,G.shadowMapSize=B.mapSize,i.directionalShadow[f]=G,i.directionalShadowMap[f]=tt,i.directionalShadowMatrix[f]=L.shadow.matrix,S++}i.directional[f]=P,f++}else if(L.isSpotLight){let P=t.get(L);P.position.setFromMatrixPosition(L.matrixWorld),P.color.copy(k).multiplyScalar(X),P.distance=V,P.coneCos=Math.cos(L.angle),P.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),P.decay=L.decay,i.spot[y]=P;let B=L.shadow;if(L.map&&(i.spotLightMap[b]=L.map,b++,B.updateMatrices(L),L.castShadow&&C++),i.spotLightMatrix[y]=B.matrix,L.castShadow){let G=e.get(L);G.shadowIntensity=B.intensity,G.shadowBias=B.bias,G.shadowNormalBias=B.normalBias,G.shadowRadius=B.radius,G.shadowMapSize=B.mapSize,i.spotShadow[y]=G,i.spotShadowMap[y]=tt,x++}y++}else if(L.isRectAreaLight){let P=t.get(L);P.color.copy(k).multiplyScalar(X),P.halfWidth.set(L.width*.5,0,0),P.halfHeight.set(0,L.height*.5,0),i.rectArea[M]=P,M++}else if(L.isPointLight){let P=t.get(L);if(P.color.copy(L.color).multiplyScalar(L.intensity),P.distance=L.distance,P.decay=L.decay,L.castShadow){let B=L.shadow,G=e.get(L);G.shadowIntensity=B.intensity,G.shadowBias=B.bias,G.shadowNormalBias=B.normalBias,G.shadowRadius=B.radius,G.shadowMapSize=B.mapSize,G.shadowCameraNear=B.camera.near,G.shadowCameraFar=B.camera.far,i.pointShadow[m]=G,i.pointShadowMap[m]=tt,i.pointShadowMatrix[m]=L.shadow.matrix,_++}i.point[m]=P,m++}else if(L.isHemisphereLight){let P=t.get(L);P.skyColor.copy(L.color).multiplyScalar(X),P.groundColor.copy(L.groundColor).multiplyScalar(X),i.hemi[v]=P,v++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let R=i.hash;(R.sunLength!==p||R.directionalLength!==f||R.pointLength!==m||R.spotLength!==y||R.rectAreaLength!==M||R.hemiLength!==v||R.numSunShadows!==A||R.numDirectionalShadows!==S||R.numPointShadows!==_||R.numSpotShadows!==x||R.numSpotMaps!==b||R.numLightProbes!==w)&&(i.sun.length=p,i.directional.length=f,i.spot.length=y,i.rectArea.length=M,i.point.length=m,i.hemi.length=v,i.sunShadow.length=A,i.sunShadowMap.length=A,i.sunShadowMatrix.length=g,i.sunShadowCascade.length=g,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=_,i.pointShadowMap.length=_,i.pointShadowMatrix.length=_,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+b-C,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=w,R.sunLength=p,R.directionalLength=f,R.pointLength=m,R.spotLength=y,R.rectAreaLength=M,R.hemiLength=v,R.numSunShadows=A,R.numDirectionalShadows=S,R.numPointShadows=_,R.numSpotShadows=x,R.numSpotMaps=b,R.numLightProbes=w,i.version=j1++)}function l(c,h){let u=0,d=0,p=0,A=0,g=0,f=0,m=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let v=c[y];if(v.isSunLight){let S=i.sun[u];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(m),u++}else if(v.isDirectionalLight){let S=i.directional[d];S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),d++}else if(v.isSpotLight){let S=i.spot[A];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),A++}else if(v.isRectAreaLight){let S=i.rectArea[g];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let S=i.point[p];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),p++}else if(v.isHemisphereLight){let S=i.hemi[f];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(m),f++}}}return{setup:a,setupView:l,state:i}}function qf(n){let t=new ex(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){i.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function nx(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new qf(n),t.set(s,[a])):r>=o.length?(a=new qf(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var ix=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,rx=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],ox=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Qf=new ie,Fr=new z,nh=new z;function ax(n,t,e){let i=new ji,s=new qt,r=new qt,o=new Jt,a=new ea,l=new na,c={},h=e.maxTextureSize,u={[Oi]:Ge,[Ge]:Oi,[sn]:sn},d=new ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:ix,fragmentShader:sx}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let A=new ye;A.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Ue(A,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pr;let m=this.type;this.render=function(_,x,b){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||_.length===0)return;this.type===ku&&(Pt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Pr);let C=n.getRenderTarget(),w=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),I=n.state;I.setBlending(ts),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let U=m!==this.type;U&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(k=>k.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,k=_.length;L<k;L++){let X=_[L],V=X.shadow;if(V===void 0){Pt("WebGLShadowMap:",X,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let tt=V.getFrameExtents();s.multiply(tt),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,V.mapSize.y=r.y));let P=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=P,V.map===null||U===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Os){if(X.isPointLight){Pt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new ve(s.x,s.y,{format:$n,type:dn,minFilter:we,magFilter:we,generateMipmaps:!1}),V.map.texture.name=X.name+".shadowMap",V.map.depthTexture=new Un(s.x,s.y,wn),V.map.depthTexture.name=X.name+".shadowMapDepth",V.map.depthTexture.format=mi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ae,V.map.depthTexture.magFilter=Ae}else X.isPointLight?(V.map=new kr(s.x),V.map.depthTexture=new Tr(s.x,fn)):(V.map=new ve(s.x,s.y),V.map.depthTexture=new Un(s.x,s.y,fn)),V.map.depthTexture.name=X.name+".shadowMap",V.map.depthTexture.format=mi,this.type===Pr?(V.map.depthTexture.compareFunction=P?Wc:Hc,V.map.depthTexture.minFilter=we,V.map.depthTexture.magFilter=we):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ae,V.map.depthTexture.magFilter=Ae);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let B=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();X.isPointLight!==!0&&V.updateMatrices(X,b);let G=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:b.layers;for(let J=0;J<B;J++){let et=V.getCamera(J);if(X.isPointLight){let q=V.camera,it=V.matrix,at=X.distance||q.far;at!==q.far&&(q.far=at,q.updateProjectionMatrix()),Fr.setFromMatrixPosition(X.matrixWorld),q.position.copy(Fr),nh.copy(q.position),nh.add(rx[J]),q.up.copy(ox[J]),q.lookAt(nh),q.updateMatrixWorld(),it.makeTranslation(-Fr.x,-Fr.y,-Fr.z),Qf.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Qf,q.coordinateSystem,q.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,J),n.clear();else{J===0&&(n.setRenderTarget(V.map),n.clear());let q=V.getViewport(J);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),I.viewport(o)}i=V.getFrustum(J),v(x,b,et,X,G,this.type)}V.isPointLightShadow!==!0&&this.type===Os&&y(V,b),V.needsUpdate=!1}m=this.type,f.needsUpdate=!1,n.setRenderTarget(C,w,R)};function y(_,x){let b=t.update(g);d.defines.VSM_SAMPLES!==_.blurSamples&&(d.defines.VSM_SAMPLES=_.blurSamples,p.defines.VSM_SAMPLES=_.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),_.mapPass===null?_.mapPass=new ve(s.x,s.y,{format:$n,type:dn}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),d.uniforms.shadow_pass.value=_.map.depthTexture,d.uniforms.resolution.value.set(_.map.width,_.map.height),d.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(x,null,b,d,g,null),p.uniforms.shadow_pass.value=_.mapPass.texture,p.uniforms.resolution.value.set(_.map.width,_.map.height),p.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(x,null,b,p,g,null)}function M(_,x,b,C){let w=null,R=b.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(R!==void 0)w=R;else if(w=b.isPointLight===!0?l:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let I=w.uuid,U=x.uuid,L=c[I];L===void 0&&(L={},c[I]=L);let k=L[U];k===void 0&&(k=w.clone(),L[U]=k,x.addEventListener("dispose",S)),w=k}if(w.visible=x.visible,w.wireframe=x.wireframe,C===Os?w.side=x.shadowSide!==null?x.shadowSide:x.side:w.side=x.shadowSide!==null?x.shadowSide:u[x.side],w.alphaMap=x.alphaMap,w.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,w.map=x.map,w.clipShadows=x.clipShadows,w.clippingPlanes=x.clippingPlanes,w.clipIntersection=x.clipIntersection,w.displacementMap=x.displacementMap,w.displacementScale=x.displacementScale,w.displacementBias=x.displacementBias,w.wireframeLinewidth=x.wireframeLinewidth,w.linewidth=x.linewidth,b.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let I=n.properties.get(w);I.light=b}return w}function v(_,x,b,C,w,R){if(_.visible===!1)return;if(_.layers.test(w)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&R===Os)&&(!_.frustumCulled||_.intersectsFrustum(i))){_.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,_.matrixWorld);let L=t.update(_),k=_.material;if(Array.isArray(k)){let X=L.groups;for(let V=0,tt=X.length;V<tt;V++){let P=X[V],B=k[P.materialIndex];if(B&&B.visible){let G=M(_,B,C,R);_.onBeforeShadow(n,_,x,b,L,G,P),n.renderBufferDirect(b,null,L,G,_,P),_.onAfterShadow(n,_,x,b,L,G,P)}}}else if(k.visible){let X=M(_,k,C,R);_.onBeforeShadow(n,_,x,b,L,X,null),n.renderBufferDirect(b,null,L,X,_,null),_.onAfterShadow(n,_,x,b,L,X,null)}}let U=_.children;for(let L=0,k=U.length;L<k;L++)v(U[L],x,b,C,w,R)}function S(_){_.target.removeEventListener("dispose",S);for(let b in c){let C=c[b],w=_.target.uuid;w in C&&(C[w].dispose(),delete C[w])}}}function lx(n,t){function e(){let N=!1,j=new Jt,Z=null,ut=new Jt(0,0,0,0);return{setMask:function(ot){Z!==ot&&!N&&(n.colorMask(ot,ot,ot,ot),Z=ot)},setLocked:function(ot){N=ot},setClear:function(ot,ct,Et,kt,rt){rt===!0&&(ot*=kt,ct*=kt,Et*=kt),j.set(ot,ct,Et,kt),ut.equals(j)===!1&&(n.clearColor(ot,ct,Et,kt),ut.copy(j))},reset:function(){N=!1,Z=null,ut.set(-1,0,0,0)}}}function i(){let N=!1,j=!1,Z=null,ut=null,ot=null;return{setReversed:function(ct){if(j!==ct){let Et=t.get("EXT_clip_control");ct?Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.ZERO_TO_ONE_EXT):Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.NEGATIVE_ONE_TO_ONE_EXT),j=ct;let kt=ot;ot=null,this.setClear(kt)}},getReversed:function(){return j},setTest:function(ct){ct?mt(n.DEPTH_TEST):Ft(n.DEPTH_TEST)},setMask:function(ct){Z!==ct&&!N&&(n.depthMask(ct),Z=ct)},setFunc:function(ct){if(j&&(ct=yf[ct]),ut!==ct){switch(ct){case Oo:n.depthFunc(n.NEVER);break;case Uo:n.depthFunc(n.ALWAYS);break;case Fo:n.depthFunc(n.LESS);break;case Cs:n.depthFunc(n.LEQUAL);break;case zo:n.depthFunc(n.EQUAL);break;case ko:n.depthFunc(n.GEQUAL);break;case Go:n.depthFunc(n.GREATER);break;case Vo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ut=ct}},setLocked:function(ct){N=ct},setClear:function(ct){ot!==ct&&(ot=ct,j&&(ct=1-ct),n.clearDepth(ct))},reset:function(){N=!1,Z=null,ut=null,ot=null,j=!1}}}function s(){let N=!1,j=null,Z=null,ut=null,ot=null,ct=null,Et=null,kt=null,rt=null;return{setTest:function(Rt){N||(Rt?mt(n.STENCIL_TEST):Ft(n.STENCIL_TEST))},setMask:function(Rt){j!==Rt&&!N&&(n.stencilMask(Rt),j=Rt)},setFunc:function(Rt,zt,gt){(Z!==Rt||ut!==zt||ot!==gt)&&(n.stencilFunc(Rt,zt,gt),Z=Rt,ut=zt,ot=gt)},setOp:function(Rt,zt,gt){(ct!==Rt||Et!==zt||kt!==gt)&&(n.stencilOp(Rt,zt,gt),ct=Rt,Et=zt,kt=gt)},setLocked:function(Rt){N=Rt},setClear:function(Rt){rt!==Rt&&(n.clearStencil(Rt),rt=Rt)},reset:function(){N=!1,j=null,Z=null,ut=null,ot=null,ct=null,Et=null,kt=null,rt=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},u={},d={},p=new WeakMap,A=[],g=null,f=!1,m=null,y=null,M=null,v=null,S=null,_=null,x=null,b=new Ct(0,0,0),C=0,w=!1,R=null,I=null,U=null,L=null,k=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,tt=0,P=n.getParameter(n.VERSION);P.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(P)[1]),V=tt>=1):P.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),V=tt>=2);let B=null,G={},J=n.getParameter(n.SCISSOR_BOX),et=n.getParameter(n.VIEWPORT),q=new Jt().fromArray(J),it=new Jt().fromArray(et);function at(N,j,Z,ut){let ot=new Uint8Array(4),ct=n.createTexture();n.bindTexture(N,ct),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Et=0;Et<Z;Et++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,ut,0,n.RGBA,n.UNSIGNED_BYTE,ot):n.texImage2D(j+Et,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ot);return ct}let vt={};vt[n.TEXTURE_2D]=at(n.TEXTURE_2D,n.TEXTURE_2D,1),vt[n.TEXTURE_CUBE_MAP]=at(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[n.TEXTURE_2D_ARRAY]=at(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),vt[n.TEXTURE_3D]=at(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),mt(n.DEPTH_TEST),o.setFunc(Cs),en(!1),de(yc),mt(n.CULL_FACE),Fe(ts);function mt(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function Ft(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function ge(N,j){return d[N]!==j?(n.bindFramebuffer(N,j),d[N]=j,N===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=j),N===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=j),!0):!1}function It(N,j){let Z=A,ut=!1;if(N){Z=p.get(j),Z===void 0&&(Z=[],p.set(j,Z));let ot=N.textures;if(Z.length!==ot.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let ct=0,Et=ot.length;ct<Et;ct++)Z[ct]=n.COLOR_ATTACHMENT0+ct;Z.length=ot.length,ut=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,ut=!0);ut&&n.drawBuffers(Z)}function ee(N){return g!==N?(n.useProgram(N),g=N,!0):!1}let se={[es]:n.FUNC_ADD,[Vu]:n.FUNC_SUBTRACT,[Hu]:n.FUNC_REVERSE_SUBTRACT};se[Wu]=n.MIN,se[Xu]=n.MAX;let Ht={[Yu]:n.ZERO,[qu]:n.ONE,[Qu]:n.SRC_COLOR,[wc]:n.SRC_ALPHA,[tf]:n.SRC_ALPHA_SATURATE,[Ku]:n.DST_COLOR,[Ju]:n.DST_ALPHA,[Zu]:n.ONE_MINUS_SRC_COLOR,[Tc]:n.ONE_MINUS_SRC_ALPHA,[ju]:n.ONE_MINUS_DST_COLOR,[$u]:n.ONE_MINUS_DST_ALPHA,[ef]:n.CONSTANT_COLOR,[nf]:n.ONE_MINUS_CONSTANT_COLOR,[sf]:n.CONSTANT_ALPHA,[rf]:n.ONE_MINUS_CONSTANT_ALPHA};function Fe(N,j,Z,ut,ot,ct,Et,kt,rt,Rt){if(N===ts){f===!0&&(Ft(n.BLEND),f=!1);return}if(f===!1&&(mt(n.BLEND),f=!0),N!==Gu){if(N!==m||Rt!==w){if((y!==es||S!==es)&&(n.blendEquation(n.FUNC_ADD),y=es,S=es),Rt)switch(N){case Us:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mc:n.blendFunc(n.ONE,n.ONE);break;case Sc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Bt("WebGLState: Invalid blending: ",N);break}else switch(N){case Us:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Sc:Bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bc:Bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Bt("WebGLState: Invalid blending: ",N);break}M=null,v=null,_=null,x=null,b.set(0,0,0),C=0,m=N,w=Rt}return}ot=ot||j,ct=ct||Z,Et=Et||ut,(j!==y||ot!==S)&&(n.blendEquationSeparate(se[j],se[ot]),y=j,S=ot),(Z!==M||ut!==v||ct!==_||Et!==x)&&(n.blendFuncSeparate(Ht[Z],Ht[ut],Ht[ct],Ht[Et]),M=Z,v=ut,_=ct,x=Et),(kt.equals(b)===!1||rt!==C)&&(n.blendColor(kt.r,kt.g,kt.b,rt),b.copy(kt),C=rt),m=N,w=!1}function Se(N,j){N.side===sn?Ft(n.CULL_FACE):mt(n.CULL_FACE);let Z=N.side===Ge;j&&(Z=!Z),en(Z),N.blending===Us&&N.transparent===!1?Fe(ts):Fe(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let ut=N.stencilWrite;a.setTest(ut),ut&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ie(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?mt(n.SAMPLE_ALPHA_TO_COVERAGE):Ft(n.SAMPLE_ALPHA_TO_COVERAGE)}function en(N){R!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),R=N)}function de(N){N!==Fu?(mt(n.CULL_FACE),N!==I&&(N===yc?n.cullFace(n.BACK):N===zu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ft(n.CULL_FACE),I=N}function Xn(N){N!==U&&(V&&n.lineWidth(N),U=N)}function Ie(N,j,Z){N?(mt(n.POLYGON_OFFSET_FILL),(L!==j||k!==Z)&&(L=j,k=Z,o.getReversed()&&(j=-j,Z=-Z),n.polygonOffset(j,Z))):Ft(n.POLYGON_OFFSET_FILL)}function An(N){N?mt(n.SCISSOR_TEST):Ft(n.SCISSOR_TEST)}function gn(N){N===void 0&&(N=n.TEXTURE0+X-1),B!==N&&(n.activeTexture(N),B=N)}function xn(N,j,Z){Z===void 0&&(B===null?Z=n.TEXTURE0+X-1:Z=B);let ut=G[Z];ut===void 0&&(ut={type:void 0,texture:void 0},G[Z]=ut),(ut.type!==N||ut.texture!==j)&&(B!==Z&&(n.activeTexture(Z),B=Z),n.bindTexture(N,j||vt[N]),ut.type=N,ut.texture=j)}function F(){let N=G[B];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function _n(){try{n.compressedTexImage2D(...arguments)}catch(N){Bt("WebGLState:",N)}}function ce(){try{n.compressedTexImage3D(...arguments)}catch(N){Bt("WebGLState:",N)}}function he(){try{n.texSubImage2D(...arguments)}catch(N){Bt("WebGLState:",N)}}function At(){try{n.texSubImage3D(...arguments)}catch(N){Bt("WebGLState:",N)}}function be(){try{n.compressedTexSubImage2D(...arguments)}catch(N){Bt("WebGLState:",N)}}function Dt(){try{n.compressedTexSubImage3D(...arguments)}catch(N){Bt("WebGLState:",N)}}function Nt(){try{n.texStorage2D(...arguments)}catch(N){Bt("WebGLState:",N)}}function D(){try{n.texStorage3D(...arguments)}catch(N){Bt("WebGLState:",N)}}function T(){try{n.texImage2D(...arguments)}catch(N){Bt("WebGLState:",N)}}function W(){try{n.texImage3D(...arguments)}catch(N){Bt("WebGLState:",N)}}function st(N){return u[N]!==void 0?u[N]:n.getParameter(N)}function nt(N,j){u[N]!==j&&(n.pixelStorei(N,j),u[N]=j)}function lt(N){q.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),q.copy(N))}function dt(N){it.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),it.copy(N))}function $(N,j){let Z=c.get(j);Z===void 0&&(Z=new WeakMap,c.set(j,Z));let ut=Z.get(N);ut===void 0&&(ut=n.getUniformBlockIndex(j,N.name),n.uniformBlockBinding(j,ut,ut),Z.set(N,ut))}function K(N,j,Z){let ot=c.get(j).get(N);l[ot]!==Z&&(n.bindBufferBase(n.UNIFORM_BUFFER,ot,Z),l[ot]=Z)}function ht(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},B=null,G={},d={},l={},p=new WeakMap,A=[],g=null,f=!1,m=null,y=null,M=null,v=null,S=null,_=null,x=null,b=new Ct(0,0,0),C=0,w=!1,R=null,I=null,U=null,L=null,k=null,q.set(0,0,n.canvas.width,n.canvas.height),it.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:mt,disable:Ft,bindFramebuffer:ge,drawBuffers:It,useProgram:ee,setBlending:Fe,setMaterial:Se,setFlipSided:en,setCullFace:de,setLineWidth:Xn,setPolygonOffset:Ie,setScissorTest:An,activeTexture:gn,bindTexture:xn,unbindTexture:F,compressedTexImage2D:_n,compressedTexImage3D:ce,texImage2D:T,texImage3D:W,pixelStorei:nt,getParameter:st,updateUBOMapping:$,uniformBlockBinding:K,texStorage2D:Nt,texStorage3D:D,texSubImage2D:he,texSubImage3D:At,compressedTexSubImage2D:be,compressedTexSubImage3D:Dt,scissor:lt,viewport:dt,reset:ht}}function cx(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qt,h=new WeakMap,u=new Set,d,p=new WeakMap,A=new Set,g=new FinalizationRegistry(D=>A.delete(D)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,T){return f?new OffscreenCanvas(D,T):Ar("canvas")}function y(D,T,W){let st=1,nt=Nt(D);if((nt.width>W||nt.height>W)&&(st=W/Math.max(nt.width,nt.height)),st<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let lt=Math.floor(st*nt.width),dt=Math.floor(st*nt.height);d===void 0&&(d=m(lt,dt));let $=T?m(lt,dt):d;return $.width=lt,$.height=dt,$.getContext("2d").drawImage(D,0,0,lt,dt),Pt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+lt+"x"+dt+")."),$}else return"data"in D&&Pt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),D;return D}function M(D){return D.generateMipmaps}function v(D){n.generateMipmap(D)}function S(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(D,T,W,st,nt,lt=!1){if(D!==null){if(n[D]!==void 0)return n[D];Pt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let dt;st&&(dt=t.get("EXT_texture_norm16"),dt||Pt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=T;if(T===n.RED&&(W===n.FLOAT&&($=n.R32F),W===n.HALF_FLOAT&&($=n.R16F),W===n.UNSIGNED_BYTE&&($=n.R8),W===n.UNSIGNED_SHORT&&dt&&($=dt.R16_EXT),W===n.SHORT&&dt&&($=dt.R16_SNORM_EXT)),T===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.R8UI),W===n.UNSIGNED_SHORT&&($=n.R16UI),W===n.UNSIGNED_INT&&($=n.R32UI),W===n.BYTE&&($=n.R8I),W===n.SHORT&&($=n.R16I),W===n.INT&&($=n.R32I)),T===n.RG&&(W===n.FLOAT&&($=n.RG32F),W===n.HALF_FLOAT&&($=n.RG16F),W===n.UNSIGNED_BYTE&&($=n.RG8),W===n.UNSIGNED_SHORT&&dt&&($=dt.RG16_EXT),W===n.SHORT&&dt&&($=dt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.RG8UI),W===n.UNSIGNED_SHORT&&($=n.RG16UI),W===n.UNSIGNED_INT&&($=n.RG32UI),W===n.BYTE&&($=n.RG8I),W===n.SHORT&&($=n.RG16I),W===n.INT&&($=n.RG32I)),T===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.RGB8UI),W===n.UNSIGNED_SHORT&&($=n.RGB16UI),W===n.UNSIGNED_INT&&($=n.RGB32UI),W===n.BYTE&&($=n.RGB8I),W===n.SHORT&&($=n.RGB16I),W===n.INT&&($=n.RGB32I)),T===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.RGBA8UI),W===n.UNSIGNED_SHORT&&($=n.RGBA16UI),W===n.UNSIGNED_INT&&($=n.RGBA32UI),W===n.BYTE&&($=n.RGBA8I),W===n.SHORT&&($=n.RGBA16I),W===n.INT&&($=n.RGBA32I)),T===n.RGB&&(W===n.UNSIGNED_SHORT&&dt&&($=dt.RGB16_EXT),W===n.SHORT&&dt&&($=dt.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),T===n.RGBA){let K=lt?pr:Yt.getTransfer(nt);W===n.FLOAT&&($=n.RGBA32F),W===n.HALF_FLOAT&&($=n.RGBA16F),W===n.UNSIGNED_BYTE&&($=K===Kt?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&dt&&($=dt.RGBA16_EXT),W===n.SHORT&&dt&&($=dt.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function x(D,T){let W;return D?T===null||T===fn||T===is?W=n.DEPTH24_STENCIL8:T===wn?W=n.DEPTH32F_STENCIL8:T===zs&&(W=n.DEPTH24_STENCIL8,Pt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===fn||T===is?W=n.DEPTH_COMPONENT24:T===wn?W=n.DEPTH_COMPONENT32F:T===zs&&(W=n.DEPTH_COMPONENT16),W}function b(D,T){return M(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ae&&D.minFilter!==we?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function C(D){let T=new WeakRef(D);i.get(D).__ref=T,A.add(T),g.register(D,T,T)}function w(D){let T=i.get(D).__ref;T!==void 0&&(A.delete(T),g.unregister(T))}function R(D){U(D.target)}function I(D){L(D.target)}function U(D){D.removeEventListener("dispose",R),w(D),X(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function L(D){D.removeEventListener("dispose",I),w(D),tt(D)}function k(){for(let D of A){let T=D.deref();T!==void 0&&(T.isRenderTarget===!0?L(T):U(T))}A.clear(),u.clear()}function X(D){let T=i.get(D);if(T.__webglInit===void 0)return;let W=D.source,st=p.get(W);if(st){let nt=st[T.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&V(D),Object.keys(st).length===0&&p.delete(W)}i.remove(D)}function V(D){let T=i.get(D);n.deleteTexture(T.__webglTexture);let W=D.source,st=p.get(W);delete st[T.__cacheKey],o.memory.textures--}function tt(D){let T=i.get(D);T.__depthDisposeCallback&&T.__depthDisposeCallback();let W=D.depthTexture;if(W&&W.renderTarget===D&&U(W),D.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(T.__webglFramebuffer[nt]))for(let lt=0;lt<T.__webglFramebuffer[nt].length;lt++)n.deleteFramebuffer(T.__webglFramebuffer[nt][lt]);else n.deleteFramebuffer(T.__webglFramebuffer[nt]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[nt])}else{if(Array.isArray(T.__webglFramebuffer))for(let nt=0;nt<T.__webglFramebuffer.length;nt++)n.deleteFramebuffer(T.__webglFramebuffer[nt]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let nt=0;nt<T.__webglColorRenderbuffer.length;nt++)T.__webglColorRenderbuffer[nt]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[nt]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let st=D.textures;for(let nt=0,lt=st.length;nt<lt;nt++){let dt=i.get(st[nt]);dt.__webglTexture&&(n.deleteTexture(dt.__webglTexture),o.memory.textures--),i.remove(st[nt])}i.remove(D)}let P=0;function B(){P=0}function G(){return P}function J(D){P=D}function et(){let D=P;return D>=s.maxTextures&&Pt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),P+=1,D}function q(D){let T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.mipmapsAutoUpdate),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function it(D,T){let W=i.get(D);if(D.isVideoTexture&&be(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&W.__version!==D.version){let st=D.image;if(st===null)Pt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Pt("WebGLRenderer: Texture marked for update but image is incomplete");else{Se(W,D,T);return}}else D.isExternalTexture&&(W.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+T)}function at(D,T){let W=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){Se(W,D,T);return}else D.isExternalTexture&&(W.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+T)}function vt(D,T){let W=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){Se(W,D,T);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+T)}function mt(D,T){let W=i.get(D);if(D.version>0&&W.__version!==D.version){en(W,D,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+T)}let Ft={[Sn]:n.REPEAT,[yn]:n.CLAMP_TO_EDGE,[Ho]:n.MIRRORED_REPEAT},ge={[Ae]:n.NEAREST,[lf]:n.NEAREST_MIPMAP_NEAREST,[Dr]:n.NEAREST_MIPMAP_LINEAR,[we]:n.LINEAR,[Aa]:n.LINEAR_MIPMAP_NEAREST,[je]:n.LINEAR_MIPMAP_LINEAR},It={[ff]:n.NEVER,[Xc]:n.ALWAYS,[df]:n.LESS,[Hc]:n.LEQUAL,[pf]:n.EQUAL,[Wc]:n.GEQUAL,[mf]:n.GREATER,[Af]:n.NOTEQUAL};function ee(D,T){if(T.type===wn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===we||T.magFilter===Aa||T.magFilter===Dr||T.magFilter===je||T.minFilter===we||T.minFilter===Aa||T.minFilter===Dr||T.minFilter===je)&&Pt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,Ft[T.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,Ft[T.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,Ft[T.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,ge[T.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,ge[T.minFilter]),T.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,It[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ae||T.minFilter!==Dr&&T.minFilter!==je||T.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function se(D,T){let W=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",R),C(T));let st=T.source,nt=p.get(st);nt===void 0&&(nt={},p.set(st,nt));let lt=q(T);if(lt!==D.__cacheKey){nt[lt]===void 0&&(nt[lt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,W=!0),nt[lt].usedTimes++;let dt=nt[D.__cacheKey];dt!==void 0&&(nt[D.__cacheKey].usedTimes--,dt.usedTimes===0&&V(T)),D.__cacheKey=lt,D.__webglTexture=nt[lt].texture}return W}function Ht(D,T,W){return Math.floor(Math.floor(D/W)/T)}function Fe(D,T,W,st){let lt=D.updateRanges;if(lt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,W,st,T.data);else{lt.sort((N,j)=>N.start-j.start);let dt=0;for(let N=1;N<lt.length;N++){let j=lt[dt],Z=lt[N],ut=j.start+j.count,ot=Ht(Z.start,T.width,4),ct=Ht(j.start,T.width,4);Z.start<=ut+1&&ot===ct&&Ht(Z.start+Z.count-1,T.width,4)===ot?j.count=Math.max(j.count,Z.start+Z.count-j.start):(++dt,lt[dt]=Z)}lt.length=dt+1;let $=e.getParameter(n.UNPACK_ROW_LENGTH),K=e.getParameter(n.UNPACK_SKIP_PIXELS),ht=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let N=0,j=lt.length;N<j;N++){let Z=lt[N],ut=Math.floor(Z.start/4),ot=Math.ceil(Z.count/4),ct=ut%T.width,Et=Math.floor(ut/T.width),kt=ot,rt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(n.UNPACK_SKIP_ROWS,Et),e.texSubImage2D(n.TEXTURE_2D,0,ct,Et,kt,rt,W,st,T.data)}D.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,$),e.pixelStorei(n.UNPACK_SKIP_PIXELS,K),e.pixelStorei(n.UNPACK_SKIP_ROWS,ht)}}function Se(D,T,W){let st=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(st=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(st=n.TEXTURE_3D);let nt=se(D,T),lt=T.source;e.bindTexture(st,D.__webglTexture,n.TEXTURE0+W);let dt=i.get(lt);if(lt.version!==dt.__version||nt===!0){if(e.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let rt=Yt.getPrimaries(Yt.workingColorSpace),Rt=T.colorSpace===zn?null:Yt.getPrimaries(T.colorSpace),zt=T.colorSpace===zn||rt===Rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let K=y(T.image,!1,s.maxTextureSize);K=Dt(T,K);let ht=r.convert(T.format,T.colorSpace),N=r.convert(T.type),j=_(T.internalFormat,ht,N,T.normalized,T.colorSpace,T.isVideoTexture);ee(st,T);let Z,ut=T.mipmaps,ot=T.isVideoTexture!==!0,ct=dt.__version===void 0||nt===!0,Et=lt.dataReady,kt=b(T,K);if(T.isDepthTexture)j=x(T.format===_i,T.type),ct&&(ot?e.texStorage2D(n.TEXTURE_2D,1,j,K.width,K.height):e.texImage2D(n.TEXTURE_2D,0,j,K.width,K.height,0,ht,N,null));else if(T.isDataTexture)if(ut.length>0){ot&&ct&&e.texStorage2D(n.TEXTURE_2D,kt,j,ut[0].width,ut[0].height);for(let rt=0,Rt=ut.length;rt<Rt;rt++)Z=ut[rt],ot?Et&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,Z.width,Z.height,ht,N,Z.data):e.texImage2D(n.TEXTURE_2D,rt,j,Z.width,Z.height,0,ht,N,Z.data);T.generateMipmaps=!1}else ot?(ct&&e.texStorage2D(n.TEXTURE_2D,kt,j,K.width,K.height),Et&&Fe(T,K,ht,N)):e.texImage2D(n.TEXTURE_2D,0,j,K.width,K.height,0,ht,N,K.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ot&&ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,kt,j,ut[0].width,ut[0].height,K.depth);for(let rt=0,Rt=ut.length;rt<Rt;rt++)if(Z=ut[rt],T.format!==Fn)if(ht!==null)if(ot){if(Et)if(T.layerUpdates.size>0){let zt=th(Z.width,Z.height,T.format,T.type);for(let gt of T.layerUpdates){let ne=Z.data.subarray(gt*zt/Z.data.BYTES_PER_ELEMENT,(gt+1)*zt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,gt,Z.width,Z.height,1,ht,ne)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,Z.width,Z.height,K.depth,ht,Z.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,rt,j,Z.width,Z.height,K.depth,0,Z.data,0,0);else Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?Et&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,Z.width,Z.height,K.depth,ht,N,Z.data):e.texImage3D(n.TEXTURE_2D_ARRAY,rt,j,Z.width,Z.height,K.depth,0,ht,N,Z.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ot&&ct&&e.texStorage2D(n.TEXTURE_2D,kt,j,ut[0].width,ut[0].height);for(let rt=0,Rt=ut.length;rt<Rt;rt++)Z=ut[rt],T.format!==Fn?ht!==null?ot?Et&&e.compressedTexSubImage2D(n.TEXTURE_2D,rt,0,0,Z.width,Z.height,ht,Z.data):e.compressedTexImage2D(n.TEXTURE_2D,rt,j,Z.width,Z.height,0,Z.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?Et&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,Z.width,Z.height,ht,N,Z.data):e.texImage2D(n.TEXTURE_2D,rt,j,Z.width,Z.height,0,ht,N,Z.data)}else if(T.isDataArrayTexture)if(ot){if(ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,kt,j,K.width,K.height,K.depth),Et)if(T.layerUpdates.size>0){let rt=th(K.width,K.height,T.format,T.type);for(let Rt of T.layerUpdates){let zt=K.data.subarray(Rt*rt/K.data.BYTES_PER_ELEMENT,(Rt+1)*rt/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Rt,K.width,K.height,1,ht,N,zt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ht,N,K.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,j,K.width,K.height,K.depth,0,ht,N,K.data);else if(T.isData3DTexture)ot?(ct&&e.texStorage3D(n.TEXTURE_3D,kt,j,K.width,K.height,K.depth),Et&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ht,N,K.data)):e.texImage3D(n.TEXTURE_3D,0,j,K.width,K.height,K.depth,0,ht,N,K.data);else if(T.isFramebufferTexture){if(ct)if(ot)e.texStorage2D(n.TEXTURE_2D,kt,j,K.width,K.height);else{let rt=K.width,Rt=K.height;for(let zt=0;zt<kt;zt++)e.texImage2D(n.TEXTURE_2D,zt,j,rt,Rt,0,ht,N,null),rt>>=1,Rt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){let rt=n.canvas;if(rt.hasAttribute("layoutsubtree")||rt.setAttribute("layoutsubtree","true"),K.parentNode!==rt){rt.appendChild(K),u.add(T),rt.onpaint=Rt=>{let zt=Rt.changedElements;for(let gt of u)zt.includes(gt.image)&&(gt.needsUpdate=!0)},rt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,K);else{let zt=n.RGBA,gt=n.RGBA,ne=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,zt,gt,ne,K)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ut.length>0){if(ot&&ct){let rt=Nt(ut[0]);e.texStorage2D(n.TEXTURE_2D,kt,j,rt.width,rt.height)}for(let rt=0,Rt=ut.length;rt<Rt;rt++)Z=ut[rt],ot?Et&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,ht,N,Z):e.texImage2D(n.TEXTURE_2D,rt,j,ht,N,Z);T.generateMipmaps=!1}else if(ot){if(ct){let rt=Nt(K);e.texStorage2D(n.TEXTURE_2D,kt,j,rt.width,rt.height)}Et&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ht,N,K)}else e.texImage2D(n.TEXTURE_2D,0,j,ht,N,K);M(T)&&T.mipmapsAutoUpdate===!0&&v(st),dt.__version=lt.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function en(D,T,W){if(T.image.length!==6)return;let st=se(D,T),nt=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+W);let lt=i.get(nt);if(nt.version!==lt.__version||st===!0){e.activeTexture(n.TEXTURE0+W);let dt=Yt.getPrimaries(Yt.workingColorSpace),$=T.colorSpace===zn?null:Yt.getPrimaries(T.colorSpace),K=T.colorSpace===zn||dt===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ht=T.isCompressedTexture||T.image[0].isCompressedTexture,N=T.image[0]&&T.image[0].isDataTexture,j=[];for(let gt=0;gt<6;gt++)!ht&&!N?j[gt]=y(T.image[gt],!0,s.maxCubemapSize):j[gt]=N?T.image[gt].image:T.image[gt],j[gt]=Dt(T,j[gt]);let Z=j[0],ut=r.convert(T.format,T.colorSpace),ot=r.convert(T.type),ct=_(T.internalFormat,ut,ot,T.normalized,T.colorSpace),Et=T.isVideoTexture!==!0,kt=lt.__version===void 0||st===!0,rt=nt.dataReady,Rt=b(T,Z);ee(n.TEXTURE_CUBE_MAP,T);let zt;if(T.isDepthTexture){if(ct=x(T.format===_i,T.type),kt)if(Et)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,ct,Z.width,Z.height);else for(let gt=0;gt<6;gt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ct,Z.width,Z.height,0,ut,ot,null)}else if(ht){Et&&kt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Rt,ct,Z.width,Z.height);for(let gt=0;gt<6;gt++){zt=j[gt].mipmaps;for(let ne=0;ne<zt.length;ne++){let Le=zt[ne];T.format!==Fn?ut!==null?Et?rt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ne,0,0,Le.width,Le.height,ut,Le.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ne,ct,Le.width,Le.height,0,Le.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Et?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ne,0,0,Le.width,Le.height,ut,ot,Le.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ne,ct,Le.width,Le.height,0,ut,ot,Le.data)}}}else{if(zt=T.mipmaps,Et&&kt){zt.length>0&&Rt++;let gt=Nt(j[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Rt,ct,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(N){Et?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,j[gt].width,j[gt].height,ut,ot,j[gt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ct,j[gt].width,j[gt].height,0,ut,ot,j[gt].data);for(let ne=0;ne<zt.length;ne++){let bi=zt[ne].image[gt].image;Et?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ne+1,0,0,bi.width,bi.height,ut,ot,bi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ne+1,ct,bi.width,bi.height,0,ut,ot,bi.data)}}else{Et?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,ut,ot,j[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ct,ut,ot,j[gt]);for(let ne=0;ne<zt.length;ne++){let Le=zt[ne];Et?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ne+1,0,0,ut,ot,Le.image[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ne+1,ct,ut,ot,Le.image[gt])}}}M(T)&&T.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),lt.__version=nt.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function de(D,T,W,st,nt,lt){let dt=r.convert(W.format,W.colorSpace),$=r.convert(W.type),K=_(W.internalFormat,dt,$,W.normalized,W.colorSpace),ht=i.get(T),N=i.get(W);if(N.__renderTarget=T,!ht.__hasExternalTextures){let j=Math.max(1,T.width>>lt),Z=Math.max(1,T.height>>lt);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,lt,K,j,Z,T.depth,0,dt,$,null):e.texImage2D(nt,lt,K,j,Z,0,dt,$,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),At(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,nt,N.__webglTexture,0,he(T)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,st,nt,N.__webglTexture,lt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Xn(D,T,W){if(n.bindRenderbuffer(n.RENDERBUFFER,D),T.depthBuffer){let st=T.depthTexture,nt=st&&st.isDepthTexture?st.type:null,lt=x(T.stencilBuffer,nt),dt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;At(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,he(T),lt,T.width,T.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,he(T),lt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,lt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,D)}else{let st=T.textures;for(let nt=0;nt<st.length;nt++){let lt=st[nt],dt=r.convert(lt.format,lt.colorSpace),$=r.convert(lt.type),K=_(lt.internalFormat,dt,$,lt.normalized,lt.colorSpace);At(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,he(T),K,T.width,T.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,he(T),K,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,K,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ie(D,T,W){let st=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=i.get(T.depthTexture);nt.__renderTarget=T;let lt=st?T.depthTexture.image[0]:T.depthTexture.image;(!nt.__webglTexture||lt.width!==T.width||lt.height!==T.height)&&(lt.width=T.width,lt.height=T.height,T.depthTexture.needsUpdate=!0),st?mt(T.depthTexture,0):it(T.depthTexture,0);let dt=nt.__webglTexture,$=he(T),K=st?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,ht=T.depthTexture.format===_i?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===mi)At(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,K,dt,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,ht,K,dt,0);else if(T.depthTexture.format===_i)At(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,K,dt,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,ht,K,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function An(D){let T=i.get(D),W=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){let st=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),st){let nt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,st.removeEventListener("dispose",nt)};st.addEventListener("dispose",nt),T.__depthDisposeCallback=nt}T.__boundDepthTexture=st}if(D.depthTexture&&!T.__autoAllocateDepthBuffer)if(W)for(let st=0;st<6;st++)Ie(T.__webglFramebuffer[st],D,st);else D.texture.mipmaps.length>0?Ie(T.__webglFramebuffer[0],D,0):Ie(T.__webglFramebuffer,D,0);else if(W){T.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[st]),T.__webglDepthbuffer[st]===void 0)T.__webglDepthbuffer[st]=n.createRenderbuffer(),Xn(T.__webglDepthbuffer[st],D,!1);else{let nt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=T.__webglDepthbuffer[st];n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,lt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Xn(T.__webglDepthbuffer,D,!1);else{let nt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,lt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function gn(D,T,W){let st=i.get(D);T!==void 0&&de(st.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&An(D)}function xn(D){let T=D.texture,W=i.get(D),st=i.get(T);D.addEventListener("dispose",I),C(D);let nt=D.textures,lt=D.isWebGLCubeRenderTarget===!0,dt=nt.length>1;if(dt||(st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture()),st.__version=T.version,o.memory.textures++),lt){W.__webglFramebuffer=[];for(let $=0;$<6;$++)if(T.mipmaps.length>0){W.__webglFramebuffer[$]=[];for(let K=0;K<T.mipmaps.length;K++)W.__webglFramebuffer[$][K]=n.createFramebuffer()}else W.__webglFramebuffer[$]=n.createFramebuffer()}else{if(T.mipmaps.length>0){W.__webglFramebuffer=[];for(let $=0;$<T.mipmaps.length;$++)W.__webglFramebuffer[$]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(dt)for(let $=0,K=nt.length;$<K;$++){let ht=i.get(nt[$]);ht.__webglTexture===void 0&&(ht.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&At(D)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let $=0;$<nt.length;$++){let K=nt[$];W.__webglColorRenderbuffer[$]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[$]);let ht=r.convert(K.format,K.colorSpace),N=r.convert(K.type),j=_(K.internalFormat,ht,N,K.normalized,K.colorSpace,D.isXRRenderTarget===!0),Z=he(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,j,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,W.__webglColorRenderbuffer[$])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),Xn(W.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(lt){e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture),ee(n.TEXTURE_CUBE_MAP,T);for(let $=0;$<6;$++)if(T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)de(W.__webglFramebuffer[$][K],D,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,K);else de(W.__webglFramebuffer[$],D,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);M(T)?v(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let $=0,K=nt.length;$<K;$++){let ht=nt[$],N=i.get(ht),j=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(j=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(j,N.__webglTexture),ee(j,ht),de(W.__webglFramebuffer,D,ht,n.COLOR_ATTACHMENT0+$,j,0),M(ht)&&v(j)}e.unbindTexture()}else{let $=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&($=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture($,st.__webglTexture),ee($,T),T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)de(W.__webglFramebuffer[K],D,T,n.COLOR_ATTACHMENT0,$,K);else de(W.__webglFramebuffer,D,T,n.COLOR_ATTACHMENT0,$,0);M(T)?v($):T.mipmaps.length>0&&n.texParameteri($,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&An(D)}function F(D){let T=D.textures;for(let W=0,st=T.length;W<st;W++){let nt=T[W];if(M(nt)&&nt.mipmapsAutoUpdate===!0){let lt=S(D),dt=i.get(nt).__webglTexture;e.bindTexture(lt,dt),v(lt),e.unbindTexture()}}}let _n=[];function ce(D){if(D.samples>0){if(At(D)===!1){let T=D.textures,W=D.width,st=D.height,nt=n.COLOR_BUFFER_BIT,lt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=i.get(D),$=T.length>1;if($)for(let ht=0;ht<T.length;ht++)e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ht=0;ht<T.length;ht++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),$){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,dt.__webglColorRenderbuffer[ht]);let N=i.get(T[ht]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,N,0)}n.blitFramebuffer(0,0,W,st,0,0,W,st,nt,n.NEAREST),l===!0&&(_n.length=0,_n.push(n.COLOR_ATTACHMENT0+ht),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&_n.push(lt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_n))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),$)for(let ht=0;ht<T.length;ht++){e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,dt.__webglColorRenderbuffer[ht]);let N=i.get(T[ht]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,N,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let T=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function he(D){return Math.min(s.maxSamples,D.samples)}function At(D){let T=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function be(D){let T=o.render.frame;h.get(D)!==T&&(h.set(D,T),D.update())}function Dt(D,T){let W=D.colorSpace,st=D.format,nt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||W!==dr&&W!==zn&&(Yt.getTransfer(W)===Kt?(st!==Fn||nt!==tn)&&Pt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Bt("WebGLTextures: Unsupported texture color space:",W)),T}function Nt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=et,this.resetTextureUnits=B,this.getTextureUnits=G,this.setTextureUnits=J,this.setTexture2D=it,this.setTexture2DArray=at,this.setTexture3D=vt,this.setTextureCube=mt,this.rebindTextures=gn,this.setupRenderTarget=xn,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=An,this.setupFrameBufferTexture=de,this.useMultisampledRTT=At,this.dispose=k}function hx(n,t){function e(i,s=zn){let r,o=Yt.getTransfer(s);if(i===tn)return n.UNSIGNED_BYTE;if(i===xa)return n.UNSIGNED_SHORT_4_4_4_4;if(i===_a)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Fc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===zc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Oc)return n.BYTE;if(i===Uc)return n.SHORT;if(i===zs)return n.UNSIGNED_SHORT;if(i===ga)return n.INT;if(i===fn)return n.UNSIGNED_INT;if(i===wn)return n.FLOAT;if(i===dn)return n.HALF_FLOAT;if(i===kc)return n.ALPHA;if(i===Gc)return n.RGB;if(i===Fn)return n.RGBA;if(i===mi)return n.DEPTH_COMPONENT;if(i===_i)return n.DEPTH_STENCIL;if(i===ks)return n.RED;if(i===va)return n.RED_INTEGER;if(i===$n)return n.RG;if(i===ya)return n.RG_INTEGER;if(i===Ma)return n.RGBA_INTEGER;if(i===Ir||i===Lr||i===Br||i===Nr)if(o===Kt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ir)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ir)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Lr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Nr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Sa||i===ba||i===wa||i===Ta)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Sa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ba)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ta)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ea||i===Ca||i===Ra||i===Pa||i===Da||i===Or||i===Ia)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ea||i===Ca)return o===Kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ra)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Pa)return r.COMPRESSED_R11_EAC;if(i===Da)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Or)return r.COMPRESSED_RG11_EAC;if(i===Ia)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===La||i===Ba||i===Na||i===Oa||i===Ua||i===Fa||i===za||i===ka||i===Ga||i===Va||i===Ha||i===Wa||i===Xa||i===Ya)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===La)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ba)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Na)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Oa)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ua)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fa)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===za)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ka)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ga)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Va)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ha)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wa)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xa)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ya)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===qa||i===Qa||i===Za)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===qa)return o===Kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Qa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Za)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ja||i===$a||i===Ur||i===Ka)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ja)return r.COMPRESSED_RED_RGTC1_EXT;if(i===$a)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ur)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ka)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===is?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var ux=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fx=`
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

}`,ch=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Er(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ke({vertexShader:ux,fragmentShader:fx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ue(new gi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hh=class extends qn{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,A=null,g=typeof XRWebGLBinding<"u",f=new ch,m={},y=e.getContextAttributes(),M=null,v=null,S=[],_=[],x=new qt,b=null,C=null,w=new cn;w.viewport=new Jt;let R=new cn;R.viewport=new Jt;let I=[w,R],U=new da,L=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let it=S[q];return it===void 0&&(it=new Is,S[q]=it),it.getTargetRaySpace()},this.getControllerGrip=function(q){let it=S[q];return it===void 0&&(it=new Is,S[q]=it),it.getGripSpace()},this.getHand=function(q){let it=S[q];return it===void 0&&(it=new Is,S[q]=it),it.getHandSpace()};function X(q){let it=_.indexOf(q.inputSource);if(it===-1)return;let at=S[it];at!==void 0&&(at.update(q.inputSource,q.frame,c||o),at.dispatchEvent({type:q.type,data:q.inputSource}))}function V(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",tt);for(let q=0;q<S.length;q++){let it=_[q];it!==null&&(_[q]=null,S[q].disconnect(it))}L=null,k=null,f.reset();for(let q in m)delete m[q];if(t.setRenderTarget(M),p=null,d=null,u=null,s=null,v=null,et.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),C!==null){let q=C.camera;q.fov=C.fov,q.zoom=C.zoom,q.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&Pt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&Pt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return A},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",V),s.addEventListener("inputsourceschange",tt),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,vt=null,mt=null;y.depth&&(mt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=y.stencil?_i:mi,vt=y.stencil?is:fn);let Ft={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ft),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new ve(d.textureWidth,d.textureHeight,{format:Fn,type:tn,depthTexture:new Un(d.textureWidth,d.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let at={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new ve(p.framebufferWidth,p.framebufferHeight,{format:Fn,type:tn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),et.setContext(s),et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function tt(q){for(let it=0;it<q.removed.length;it++){let at=q.removed[it],vt=_.indexOf(at);vt>=0&&(_[vt]=null,S[vt].disconnect(at))}for(let it=0;it<q.added.length;it++){let at=q.added[it],vt=_.indexOf(at);if(vt===-1){for(let Ft=0;Ft<S.length;Ft++)if(Ft>=_.length){_.push(at),vt=Ft;break}else if(_[Ft]===null){_[Ft]=at,vt=Ft;break}if(vt===-1)break}let mt=S[vt];mt&&mt.connect(at)}}function P(q,it){it===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(it.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let it=q.near,at=q.far;f.texture!==null&&(f.depthNear>0&&(it=f.depthNear),f.depthFar>0&&(at=f.depthFar)),U.near=R.near=w.near=it,U.far=R.far=w.far=at,(L!==U.near||k!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),L=U.near,k=U.far),U.layers.mask=q.layers.mask|6,w.layers.mask=U.layers.mask&-5,R.layers.mask=U.layers.mask&-3;let vt=q.parent,mt=U.cameras;P(U,vt);for(let Ft=0;Ft<mt.length;Ft++)P(mt[Ft],vt);U.projectionMatrix.copy(w.projectionMatrix),U.projectionMatrixInverse.copy(w.projectionMatrixInverse),C===null&&q.isPerspectiveCamera&&(C={camera:q,fov:q.fov,zoom:q.zoom}),B(q,U,vt)};function B(q,it,at){at===null?q.matrix.copy(it.matrixWorld):(q.matrix.copy(at.matrixWorld),q.matrix.invert(),q.matrix.multiply(it.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(it.projectionMatrix),q.projectionMatrixInverse.copy(it.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ps*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(U)},this.getCameraTexture=function(q){return m[q]};let G=null;function J(q,it){if(h=it.getViewerPose(c||o),A=it,h!==null){let at=h.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let vt=!1;at.length!==U.cameras.length&&(U.cameras.length=0,vt=!0);for(let It=0;It<at.length;It++){let ee=at[It],se=null;if(p!==null)se=p.getViewport(ee);else{let Fe=u.getViewSubImage(d,ee);se=Fe.viewport,It===0&&(t.setRenderTargetTextures(v,Fe.colorTexture,Fe.depthStencilTexture),t.setRenderTarget(v))}let Ht=I[It];Ht===void 0&&(Ht=new cn,Ht.layers.enable(It),Ht.viewport=new Jt,I[It]=Ht),Ht.matrix.fromArray(ee.transform.matrix),Ht.matrix.decompose(Ht.position,Ht.quaternion,Ht.scale),Ht.projectionMatrix.fromArray(ee.projectionMatrix),Ht.projectionMatrixInverse.copy(Ht.projectionMatrix).invert(),Ht.viewport.set(se.x,se.y,se.width,se.height),It===0&&(U.matrix.copy(Ht.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),vt===!0&&U.cameras.push(Ht)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=i.getBinding();let It=u.getDepthInformation(at[0]);It&&It.isValid&&It.texture&&f.init(It,s.renderState)}if(mt&&mt.includes("camera-access")&&g){t.state.unbindTexture(),u=i.getBinding();for(let It=0;It<at.length;It++){let ee=at[It].camera;if(ee){let se=m[ee];se||(se=new Er,m[ee]=se);let Ht=u.getCameraImage(ee);se.sourceTexture=Ht}}}}for(let at=0;at<S.length;at++){let vt=_[at],mt=S[at];vt!==null&&mt!==void 0&&mt.update(vt,it,c||o)}G&&G(q,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),A=null}let et=new Jf;et.setAnimationLoop(J),this.setAnimationLoop=function(q){G=q},this.dispose=function(){}}},dx=new ie,od=new Lt;od.set(-1,0,0,0,1,0,0,0,1);function px(n,t){function e(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function i(f,m){m.color.getRGB(f.fogColor.value,$c(n)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,y,M,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),u(f,m)):m.isMeshPhongMaterial?(r(f,m),h(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),d(f,m),m.isMeshPhysicalMaterial&&p(f,m,v)):m.isMeshMatcapMaterial?(r(f,m),A(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),g(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(o(f,m),m.isLineDashedMaterial&&a(f,m)):m.isPointsMaterial?l(f,m,y,M):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,e(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Ge&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,e(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Ge&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,e(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,e(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let y=t.get(m),M=y.envMap,v=y.envMapRotation;M&&(f.envMap.value=M,f.envMapRotation.value.setFromMatrix4(dx.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(od),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,f.aoMapTransform))}function o(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform))}function a(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,y,M){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*y,f.scale.value=M*.5,m.map&&(f.map.value=m.map,e(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function u(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function d(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,y){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ge&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=y.texture,f.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,f.specularIntensityMapTransform))}function A(f,m){m.matcap&&(f.matcap.value=m.matcap)}function g(f,m){let y=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(y.matrixWorld),f.nearDistance.value=y.shadow.camera.near,f.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function mx(n,t,e,i){let s={},r={};function o(y,M){let v=M.program;i.uniformBlockBinding(y,v,s[y.id])}function a(y,M){let v=s[y.id];v===void 0&&(A(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",f));let S=M.program;i.updateUBOMapping(y,S);let _=t.render.frame;r[y.id]!==_&&(c(y),r[y.id]=_)}function l(y){let M=n.createBuffer(),v=y.__size,S=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,v,S),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(y){let M=s[y.id],v=y.uniforms,S=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let _=0,x=v.length;_<x;_++){let b=v[_];if(Array.isArray(b))for(let C=0,w=b.length;C<w;C++)h(b[C],_,C,S);else h(b,_,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,M,v,S){if(d(y,M,v,S)===!0){let _=y.__offset,x=y.value;if(Array.isArray(x)){let b=0;for(let C=0;C<x.length;C++){let w=x[C],R=g(w,!0);u(w,y.__data,b),b+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,_,y.__data)}}function u(y,M,v){typeof y=="number"||typeof y=="boolean"?M[v]=y:y.isMatrix3?(M[v]=y.elements[0],M[v+1]=y.elements[1],M[v+2]=y.elements[2],M[v+3]=0,M[v+4]=y.elements[3],M[v+5]=y.elements[4],M[v+6]=y.elements[5],M[v+7]=0,M[v+8]=y.elements[6],M[v+9]=y.elements[7],M[v+10]=y.elements[8],M[v+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-v),v):y.toArray(M,v)}function d(y,M,v,S){let _=y.value,x=M+"_"+v;if(Array.isArray(_)){S[x]===void 0&&(S[x]=[]);let b=S[x],C=!1;for(let w=0;w<_.length;w++)p(_[w],b,w)===!0&&(C=!0);return C}return p(_,S,x)}function p(y,M,v){if(M[v]===void 0)return typeof y=="number"||typeof y=="boolean"?M[v]=y:ArrayBuffer.isView(y)?M[v]=y.slice():M[v]=y.clone(),!0;{let S=M[v];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return M[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function A(y){let M=y.uniforms,v=0,S=16;for(let x=0,b=M.length;x<b;x++){let C=Array.isArray(M[x])?M[x]:[M[x]];for(let w=0,R=C.length;w<R;w++){let I=C[w],U=Array.isArray(I.value)?I.value:[I.value],L=Array.isArray(M[x])||Array.isArray(I.value),k=v;for(let V=0,tt=U.length;V<tt;V++){let P=U[V],B=g(P,L),G=v%S,J=G%B.boundary,et=G+J;v+=J,et!==0&&S-et<B.storage&&(v+=S-et),V===0&&(k=v),v+=B.storage}let X=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new X((v-k)/Float32Array.BYTES_PER_ELEMENT),I.__offset=k}}let _=v%S;return _>0&&(v+=S-_),y.__size=v,y.__cache={},this}function g(y,M){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Pt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Pt("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function f(y){let M=y.target;M.removeEventListener("dispose",f),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:m}}var Ax=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Kn=null;function gx(){return Kn===null&&(Kn=new Ki(Ax,16,16,$n,dn),Kn.name="DFG_LUT",Kn.minFilter=we,Kn.magFilter=we,Kn.wrapS=yn,Kn.wrapT=yn,Kn.generateMipmaps=!1,Kn.needsUpdate=!0),Kn}var Zf=class{constructor(t={}){let{canvas:e=xf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=tn}=t;this.isWebGLRenderer=!0;let A;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");A=i.getContextAttributes().alpha}else A=o;let g=p,f=new Set([Ma,ya,va]),m=new Set([tn,fn,zs,is,xa,_a]),y=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},S=null,_=null,x=[],b=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,R=!1,I=null,U=null,L=null,k=null;this._outputColorSpace=ln;let X=0,V=0,tt=null,P=-1,B=null,G=new Jt,J=new Jt,et=null,q=new Ct(0),it=0,at=e.width,vt=e.height,mt=1,Ft=null,ge=null,It=new Jt(0,0,at,vt),ee=new Jt(0,0,at,vt),se=!1,Ht=new ji,Fe=new qo,Se=!1,en=!1,de=new ie,Xn=new z,Ie=new Jt,An={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gn=!1;function xn(){return tt===null?mt:1}let F=i;function _n(E,O){return e.getContext(E,O)}let ce,he,At,be,Dt,Nt,D,T,W,st,nt,lt,dt,$,K,ht,N,j,Z,ut,ot,ct,Et;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Rt,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),F===null){let O="webgl2";if(F=_n(O,E),F===null)throw _n(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}kt()}catch(E){throw e.removeEventListener("webglcontextlost",Rt,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Bt("WebGLRenderer: "+E.message),E}function kt(){ce=new Cg(F),ce.init(),ot=new hx(F,ce),he=new gg(F,ce,t,ot),At=new lx(F,ce),he.reversedDepthBuffer&&d&&At.buffers.depth.setReversed(!0),U=F.createFramebuffer(),L=F.createFramebuffer(),k=F.createFramebuffer(),be=new Dg(F),Dt=new Q1,Nt=new cx(F,ce,At,Dt,he,ot,be),D=new Eg(w),T=new Lp(F),ct=new mg(F,T),W=new Rg(F,T,be,ct),st=new Lg(F,W,T,ct,be),j=new Ig(F,he,Nt),K=new xg(Dt),nt=new q1(w,D,ce,he,ct,K),lt=new px(w,Dt),dt=new J1,$=new nx(ce),N=new pg(w,D,At,st,A,l),ht=new ax(w,st,he),Et=new mx(F,be,he,At),Z=new Ag(F,ce,be),ut=new Pg(F,ce,be),be.programs=nt.programs,w.capabilities=he,w.extensions=ce,w.properties=Dt,w.renderLists=dt,w.shadowMap=ht,w.state=At,w.info=be}g!==tn&&(C=new Ng(g,e.width,e.height,a,s,r));let rt=new hh(w,F);this.xr=rt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let E=ce.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ce.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(E){E!==void 0&&(mt=E,this.setSize(at,vt,!1))},this.getSize=function(E){return E.set(at,vt)},this.setSize=function(E,O,Q=!0){if(rt.isPresenting){Pt("WebGLRenderer: Can't change size while VR device is presenting.");return}at=E,vt=O,e.width=Math.floor(E*mt),e.height=Math.floor(O*mt),Q===!0&&(e.style.width=E+"px",e.style.height=O+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(at*mt,vt*mt).floor()},this.setDrawingBufferSize=function(E,O,Q){at=E,vt=O,mt=Q,e.width=Math.floor(E*Q),e.height=Math.floor(O*Q),this.setViewport(0,0,E,O)},this.setEffects=function(E){if(g===tn){Bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let O=0;O<E.length;O++)if(E[O].isOutputPass===!0){Pt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(G)},this.getViewport=function(E){return E.copy(It)},this.setViewport=function(E,O,Q,H){E.isVector4?It.set(E.x,E.y,E.z,E.w):It.set(E,O,Q,H),At.viewport(G.copy(It).multiplyScalar(xn()).round())},this.getScissor=function(E){return E.copy(ee)},this.setScissor=function(E,O,Q,H){E.isVector4?ee.set(E.x,E.y,E.z,E.w):ee.set(E,O,Q,H),At.scissor(J.copy(ee).multiplyScalar(xn()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(E){At.setScissorTest(se=E)},this.setOpaqueSort=function(E){Ft=E},this.setTransparentSort=function(E){ge=E},this.getClearColor=function(E){return E.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,Q=!0){let H=0;if(E){let Y=!1;if(tt!==null){let pt=tt.texture.format;Y=f.has(pt)}if(Y){let pt=tt.texture.type,yt=m.has(pt),ft=N.getClearColor(),_t=N.getClearAlpha(),wt=ft.r,Ut=ft.g,Wt=ft.b;yt?(y[0]=wt,y[1]=Ut,y[2]=Wt,y[3]=_t,F.clearBufferuiv(F.COLOR,0,y)):(M[0]=wt,M[1]=Ut,M[2]=Wt,M[3]=_t,F.clearBufferiv(F.COLOR,0,M))}else H|=F.COLOR_BUFFER_BIT}O&&(H|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),I=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Rt,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),N.dispose(),dt.dispose(),$.dispose(),Nt.dispose(),Dt.dispose(),D.dispose(),st.dispose(),W.dispose(),ct.dispose(),Et.dispose(),nt.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",$h),rt.removeEventListener("sessionend",Kh),Wi.stop()};function Rt(E){E.preventDefault(),qc("WebGLRenderer: Context Lost."),R=!0}function zt(){qc("WebGLRenderer: Context Restored."),R=!1;let E=be.autoReset,O=ht.enabled,Q=ht.autoUpdate,H=ht.needsUpdate,Y=ht.type;kt(),be.autoReset=E,ht.enabled=O,ht.autoUpdate=Q,ht.needsUpdate=H,ht.type=Y}function gt(E){Bt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ne(E){let O=E.target;O.removeEventListener("dispose",ne),Le(O)}function Le(E){bi(E),Dt.remove(E)}function bi(E){let O=Dt.get(E).programs;O!==void 0&&(O.forEach(function(Q){nt.releaseProgram(Q)}),E.isShaderMaterial&&nt.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,Q,H,Y,pt){O===null&&(O=An);let yt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,ft=R0(E,O,Q,H,Y);At.setMaterial(H,yt);let _t=Q.index,wt=1;if(H.wireframe===!0){if(_t=W.getWireframeAttribute(Q),_t===void 0)return;wt=2}let Ut=Q.drawRange,Wt=Q.attributes.position,Mt=Ut.start*wt,Xt=(Ut.start+Ut.count)*wt;pt!==null&&(Mt=Math.max(Mt,pt.start*wt),Xt=Math.min(Xt,(pt.start+pt.count)*wt)),_t!==null?(Mt=Math.max(Mt,0),Xt=Math.min(Xt,_t.count)):Wt!=null&&(Mt=Math.max(Mt,0),Xt=Math.min(Xt,Wt.count));let xe=Xt-Mt;if(xe<0||xe===1/0)return;ct.setup(Y,H,ft,Q,_t);let ae,re=Z;if(_t!==null&&(ae=T.get(_t),re=ut,re.setIndex(ae)),Y.isMesh)H.wireframe===!0?(At.setLineWidth(H.wireframeLinewidth*xn()),re.setMode(F.LINES)):re.setMode(F.TRIANGLES);else if(Y.isLine){let Xe=H.linewidth;Xe===void 0&&(Xe=1),At.setLineWidth(Xe*xn()),Y.isLineSegments?re.setMode(F.LINES):Y.isLineLoop?re.setMode(F.LINE_LOOP):re.setMode(F.LINE_STRIP)}else Y.isPoints?re.setMode(F.POINTS):Y.isSprite&&re.setMode(F.TRIANGLES);if(Y.isBatchedMesh)if(ce.get("WEBGL_multi_draw"))re.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Xe=Y._multiDrawStarts,St=Y._multiDrawCounts,$e=Y._multiDrawCount,$t=_t?T.get(_t).bytesPerElement:1,Xi=Dt.get(H).currentProgram.getUniforms();for(let Ye=0;Ye<$e;Ye++)Xi.setValue(F,"_gl_DrawID",Ye),re.render(Xe[Ye]/$t,St[Ye])}else if(Y.isInstancedMesh)re.renderInstances(Mt,xe,Y.count);else if(Q.isInstancedBufferGeometry){let Xe=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,St=Math.min(Q.instanceCount,Xe);re.renderInstances(Mt,xe,St)}else re.render(Mt,xe)};function Jh(E,O,Q,H){I!==null&&E.isNodeMaterial&&I.setObject(H,E),Se===!0&&K.setState(E,Q,!1),E.transparent===!0&&E.side===sn&&E.forceSinglePass===!1?(E.side=Ge,E.needsUpdate=!0,er(E,O,H),E.side=Oi,E.needsUpdate=!0,er(E,O,H),E.side=sn):er(E,O,H)}this.compile=function(E,O,Q=null){Q===null&&(Q=E),I!==null&&I.renderStart(E,O,Q),_=$.get(Q),_.init(O),b.push(_),Q.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(_.pushLight(Y),Y.castShadow&&_.pushShadow(Y))}),E!==Q&&E.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(_.pushLight(Y),Y.castShadow&&_.pushShadow(Y))}),_.setupLights(),I!==null&&I.updateLights(_.state.lightsArray),en=this.localClippingEnabled,Se=K.init(this.clippingPlanes,en),Se===!0&&K.setGlobalState(this.clippingPlanes,O),I!==null&&ht.render(_.state.shadowsArray,Q,O);let H=new Set;return E.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let pt=Y.material;if(pt)if(Array.isArray(pt))for(let yt=0;yt<pt.length;yt++){let ft=pt[yt];Jh(ft,Q,O,Y),H.add(ft)}else Jh(pt,Q,O,Y),H.add(pt)}),_=b.pop(),I!==null&&I.renderEnd(),H},this.compileAsync=function(E,O,Q=null){let H=this.compile(E,O,Q);return new Promise(Y=>{function pt(){if(H.forEach(function(yt){let _t=Dt.get(yt).currentProgram;(_t===void 0||_t.isReady())&&H.delete(yt)}),H.size===0){Y(E);return}setTimeout(pt,10)}ce.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let Fl=null;function E0(E){Fl&&Fl(E)}function $h(){Wi.stop()}function Kh(){Wi.start()}let Wi=new Jf;Wi.setAnimationLoop(E0),typeof self<"u"&&Wi.setContext(self),this.setAnimationLoop=function(E){Fl=E,rt.setAnimationLoop(E),E===null?Wi.stop():Wi.start()},rt.addEventListener("sessionstart",$h),rt.addEventListener("sessionend",Kh),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){Bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;I!==null&&I.renderStart(E,O);let Q=rt.enabled===!0&&rt.isPresenting===!0,H=C!==null&&(tt===null||Q)&&C.begin(w,tt);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(O),O=rt.getCamera()),E.isScene===!0&&E.onBeforeRender(w,E,O,tt),_=$.get(E,b.length),_.init(O),_.state.textureUnits=Nt.getTextureUnits(),b.push(_),de.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Fe.setFromArrayCamera(O):Ht.setFromProjectionMatrix(de,Mn,O.reversedDepth),en=this.localClippingEnabled,Se=K.init(this.clippingPlanes,en),S=dt.get(E,x.length),S.init(),x.push(S),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let yt=w.xr.getDepthSensingMesh();yt!==null&&zl(yt,O,-1/0,w.sortObjects)}zl(E,O,0,w.sortObjects),S.finish(),I!==null&&I.updateLights(_.state.lightsArray),w.sortObjects===!0&&S.sort(Ft,ge),gn=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,gn&&N.addToRenderList(S,E),this.info.autoReset===!0&&this.info.reset(),Se===!0&&K.beginShadows();let Y=_.state.shadowsArray;if(ht.render(Y,E,O),Se===!0&&K.endShadows(),(H&&C.hasRenderPass())===!1){let yt=S.opaque,ft=S.transmissive;if(_.setupLights(),O.isArrayCamera){let _t=O.cameras;if(ft.length>0)for(let wt=0,Ut=_t.length;wt<Ut;wt++){let Wt=_t[wt];tu(yt,ft,E,Wt)}gn&&N.render(E);for(let wt=0,Ut=_t.length;wt<Ut;wt++){let Wt=_t[wt];jh(S,E,Wt,Wt.viewport)}}else ft.length>0&&tu(yt,ft,E,O),gn&&N.render(E),jh(S,E,O)}tt!==null&&V===0&&(Nt.updateMultisampleRenderTarget(tt),Nt.updateRenderTargetMipmap(tt)),H&&C.end(w),E.isScene===!0&&E.onAfterRender(w,E,O),ct.resetDefaultState(),P=-1,B=null,b.pop(),b.length>0?(_=b[b.length-1],Nt.setTextureUnits(_.state.textureUnits),Se===!0&&K.setGlobalState(w.clippingPlanes,_.state.camera)):_=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,I!==null&&I.renderEnd()};function zl(E,O,Q,H){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)Q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)_.pushLight(E),E.castShadow&&_.pushShadow(E);else if(E.isSprite){let yt=O.isArrayCamera?Fe:Ht;if(!E.frustumCulled||E.intersectsFrustum(yt)){H&&Ie.setFromMatrixPosition(E.matrixWorld).applyMatrix4(de);let ft=st.update(E),_t=E.material;_t.visible&&S.push(E,ft,_t,Q,Ie.z,null,O)}}else if(E.isMesh||E.isLine||E.isPoints){let yt=O.isArrayCamera?Fe:Ht;if(!E.frustumCulled||E.intersectsFrustum(yt)){let ft=st.update(E),_t=E.material;if(H&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ie.copy(E.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Ie.copy(ft.boundingSphere.center)),Ie.applyMatrix4(E.matrixWorld).applyMatrix4(de)),Array.isArray(_t)){let wt=ft.groups;for(let Ut=0,Wt=wt.length;Ut<Wt;Ut++){let Mt=wt[Ut],Xt=_t[Mt.materialIndex];Xt&&Xt.visible&&S.push(E,ft,Xt,Q,Ie.z,Mt,O)}}else _t.visible&&S.push(E,ft,_t,Q,Ie.z,null,O)}}}let pt=E.children;for(let yt=0,ft=pt.length;yt<ft;yt++)zl(pt[yt],O,Q,H)}function jh(E,O,Q,H){let{opaque:Y,transmissive:pt,transparent:yt}=E;_.setupLightsView(Q),Se===!0&&K.setGlobalState(w.clippingPlanes,Q),H&&At.viewport(G.copy(H)),Y.length>0&&oo(Y,O,Q),pt.length>0&&oo(pt,O,Q),yt.length>0&&oo(yt,O,Q),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function tu(E,O,Q,H){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[H.id]===void 0){let Mt=ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[H.id]=new ve(1,1,{generateMipmaps:!0,type:Mt?dn:tn,minFilter:je,samples:Math.max(4,he.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Yt.workingColorSpace})}let pt=_.state.transmissionRenderTarget[H.id],yt=H.viewport||G;pt.setSize(yt.z*w.transmissionResolutionScale,yt.w*w.transmissionResolutionScale);let ft=w.getRenderTarget(),_t=w.getActiveCubeFace(),wt=w.getActiveMipmapLevel();w.setRenderTarget(pt),w.getClearColor(q),it=w.getClearAlpha(),it<1&&w.setClearColor(16777215,.5),w.clear(),gn&&N.render(Q);let Ut=w.toneMapping;w.toneMapping=Jn;let Wt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),_.setupLightsView(H),Se===!0&&K.setGlobalState(w.clippingPlanes,H),oo(E,Q,H),Nt.updateMultisampleRenderTarget(pt),Nt.updateRenderTargetMipmap(pt),ce.has("WEBGL_multisampled_render_to_texture")===!1){let Mt=!1;for(let Xt=0,xe=O.length;Xt<xe;Xt++){let ae=O[Xt],{object:re,geometry:Xe,material:St,group:$e}=ae;if(St.side===sn&&re.layers.test(H.layers)){let $t=St.side;St.side=Ge,St.needsUpdate=!0,eu(re,Q,H,Xe,St,$e),St.side=$t,St.needsUpdate=!0,Mt=!0}}Mt===!0&&(Nt.updateMultisampleRenderTarget(pt),Nt.updateRenderTargetMipmap(pt))}w.setRenderTarget(ft,_t,wt),w.setClearColor(q,it),Wt!==void 0&&(H.viewport=Wt),w.toneMapping=Ut}function oo(E,O,Q){let H=O.isScene===!0?O.overrideMaterial:null;for(let Y=0,pt=E.length;Y<pt;Y++){let yt=E[Y],{object:ft,geometry:_t,group:wt}=yt,Ut=yt.material;Ut.allowOverride===!0&&H!==null&&(Ut=H),ft.layers.test(Q.layers)&&eu(ft,O,Q,_t,Ut,wt)}}function eu(E,O,Q,H,Y,pt){I!==null&&Y.isNodeMaterial&&I.setObject(E,Y),E.onBeforeRender(w,O,Q,H,Y,pt),E.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Y.onBeforeRender(w,O,Q,H,E,pt),Y.transparent===!0&&Y.side===sn&&Y.forceSinglePass===!1?(Y.side=Ge,Y.needsUpdate=!0,w.renderBufferDirect(Q,O,H,Y,E,pt),Y.side=Oi,Y.needsUpdate=!0,w.renderBufferDirect(Q,O,H,Y,E,pt),Y.side=sn):w.renderBufferDirect(Q,O,H,Y,E,pt),E.onAfterRender(w,O,Q,H,Y,pt)}function nu(E){let O=0;for(let Q of E)Q.texture!==null&&O++;return O}function er(E,O,Q){O.isScene!==!0&&(O=An);let H=Dt.get(E),Y=_.state.lights,pt=_.state.shadowsArray,yt=Y.state.version,ft=nt.getParameters(E,Y.state,pt,O,Q,_.state.lightProbeGridArray),_t=nt.getProgramCacheKey(ft),wt=H.programs;H.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?O.environment:null,H.fog=O.fog;let Ut=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;H.envMap=D.get(E.envMap||H.environment,Ut),H.envMapRotation=H.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,wt===void 0&&(E.addEventListener("dispose",ne),wt=new Map,H.programs=wt,H.programVariants=new Map);let Wt=wt.get(_t);if(Wt!==void 0){if(H.currentProgram===Wt&&H.lightsStateVersion===yt)return su(E,ft),Wt}else ft.uniforms=nt.getUniforms(E),I!==null&&E.isNodeMaterial&&I.build(E,Q,ft),E.onBeforeCompile(ft,w),Wt=nt.acquireProgram(ft,_t),wt.set(_t,Wt),H.uniforms=ft.uniforms;let Mt=H.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Mt.clippingPlanes=K.uniform),su(E,ft),H.needsLights=D0(E),H.lightsStateVersion=yt,H.needsLights&&(Mt.ambientLightColor.value=Y.state.ambient,Mt.lightProbe.value=Y.state.probe,Mt.sunLights.value=Y.state.sun,Mt.sunLightShadows.value=Y.state.sunShadow,Mt.directionalLights.value=Y.state.directional,Mt.directionalLightShadows.value=Y.state.directionalShadow,Mt.spotLights.value=Y.state.spot,Mt.spotLightShadows.value=Y.state.spotShadow,Mt.rectAreaLights.value=Y.state.rectArea,Mt.ltc_1.value=Y.state.rectAreaLTC1,Mt.ltc_2.value=Y.state.rectAreaLTC2,Mt.pointLights.value=Y.state.point,Mt.pointLightShadows.value=Y.state.pointShadow,Mt.hemisphereLights.value=Y.state.hemi,Mt.sunShadowMatrix.value=Y.state.sunShadowMatrix,Mt.sunShadowCascade.value=Y.state.sunShadowCascade,Mt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Mt.spotLightMatrix.value=Y.state.spotLightMatrix,Mt.spotLightMap.value=Y.state.spotLightMap,Mt.pointShadowMatrix.value=Y.state.pointShadowMatrix),H.numLightProbeGrids=nu(_.state.lightProbeGridArray),H.currentProgram=Wt,H.uniformsList=null,Wt}function C0(E,O,Q,H,Y){let pt=Dt.get(E),yt=pt.currentProgram.id+","+H+","+Y,ft=pt.programVariants.get(yt);return ft===void 0?(ft=er(E,O,Q),pt.programVariants.set(yt,ft)):(pt.currentProgram=ft,pt.uniformsList=null,pt.outputColorSpace=H,pt.toneMapping=Y),ft}function iu(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=Vs.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function su(E,O){let Q=Dt.get(E);Q.outputColorSpace=O.outputColorSpace,Q.batching=O.batching,Q.batchingColor=O.batchingColor,Q.instancing=O.instancing,Q.instancingColor=O.instancingColor,Q.instancingMorph=O.instancingMorph,Q.skinning=O.skinning,Q.morphTargets=O.morphTargets,Q.morphNormals=O.morphNormals,Q.morphColors=O.morphColors,Q.morphTargetsCount=O.morphTargetsCount,Q.numClippingPlanes=O.numClippingPlanes,Q.numIntersection=O.numClipIntersection,Q.vertexAlphas=O.vertexAlphas,Q.vertexTangents=O.vertexTangents,Q.toneMapping=O.toneMapping}function R0(E,O,Q,H,Y){O.isScene!==!0&&(O=An),Nt.resetTextureUnits();let pt=O.fog,yt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?O.environment:null,ft=tt===null?w.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Yt.workingColorSpace,_t=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,wt=D.get(H.envMap||yt,_t),Ut=H.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Wt=!!Q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Mt=!!Q.morphAttributes.position,Xt=!!Q.morphAttributes.normal,xe=!!Q.morphAttributes.color,ae=Jn;H.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(ae=w.toneMapping);let re=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Xe=re!==void 0?re.length:0,St=Dt.get(H),$e=_.state.lights;if(Se===!0&&(en===!0||E!==B)){let pe=E===B&&H.id===P;K.setState(H,E,pe)}let $t=!1,Xi=!1;H.version===St.__version?St.needsLights&&St.lightsStateVersion!==$e.state.version||Y.isBatchedMesh&&St.batching===!1||!Y.isBatchedMesh&&St.batching===!0||Y.isBatchedMesh&&St.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&St.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&St.instancing===!1||!Y.isInstancedMesh&&St.instancing===!0||Y.isSkinnedMesh&&St.skinning===!1||!Y.isSkinnedMesh&&St.skinning===!0||Y.isInstancedMesh&&St.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&St.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&St.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&St.instancingMorph===!1&&Y.morphTexture!==null||St.envMap!==wt||H.fog===!0&&St.fog!==pt||St.numClippingPlanes!==void 0&&(St.numClippingPlanes!==K.numPlanes||St.numIntersection!==K.numIntersection)||St.vertexAlphas!==Ut||St.vertexTangents!==Wt||St.morphTargets!==Mt||St.morphNormals!==Xt||St.morphColors!==xe||St.morphTargetsCount!==Xe||St.numLightProbeGrids!==nu(_.state.lightProbeGridArray)?$t=!0:(St.outputColorSpace!==ft||St.toneMapping!==ae)&&(Xi=!0):($t=!0,St.__version=H.version);let Ye=St.currentProgram;($t===!0||Xi===!0)&&(Ye=Xi===!0?C0(H,O,Y,ft,ae):er(H,O,Y),I&&H.isNodeMaterial&&I.onUpdateProgram(H,Ye,St));let ao=!1,wi=!1,Yi=!1,Qt=Ye.getUniforms(),ze=St.uniforms;if(At.useProgram(Ye.program)&&(ao=!0,wi=!0,Yi=!0),H.id!==P&&(P=H.id,wi=!0),ao||B!==E){At.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Qt.setValue(F,"projectionMatrix",E.projectionMatrix),Qt.setValue(F,"viewMatrix",E.matrixWorldInverse);let Be=Qt.map.cameraPosition;Be!==void 0&&Be.setValue(F,Xn.setFromMatrixPosition(E.matrixWorld)),he.logarithmicDepthBuffer&&Qt.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Qt.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),B!==E&&(B=E,wi=!0,Yi=!0)}if(St.needsLights&&($e.state.sunShadowMap.length>0&&Qt.setValue(F,"sunShadowMap",$e.state.sunShadowMap,Nt),$e.state.directionalShadowMap.length>0&&Qt.setValue(F,"directionalShadowMap",$e.state.directionalShadowMap,Nt),$e.state.spotShadowMap.length>0&&Qt.setValue(F,"spotShadowMap",$e.state.spotShadowMap,Nt),$e.state.pointShadowMap.length>0&&Qt.setValue(F,"pointShadowMap",$e.state.pointShadowMap,Nt)),Y.isSkinnedMesh){Qt.setOptional(F,Y,"bindMatrix"),Qt.setOptional(F,Y,"bindMatrixInverse");let pe=Y.skeleton;pe&&(pe.boneTexture===null&&pe.computeBoneTexture(),Qt.setValue(F,"boneTexture",pe.boneTexture,Nt))}Y.isBatchedMesh&&(Qt.setOptional(F,Y,"batchingTexture"),Qt.setValue(F,"batchingTexture",Y._matricesTexture,Nt),Qt.setOptional(F,Y,"batchingIdTexture"),Qt.setValue(F,"batchingIdTexture",Y._indirectTexture,Nt),Qt.setOptional(F,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Qt.setValue(F,"batchingColorTexture",Y._colorsTexture,Nt));let In=Q.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&j.update(Y,Q,Ye),(wi||St.receiveShadow!==Y.receiveShadow)&&(St.receiveShadow=Y.receiveShadow,Qt.setValue(F,"receiveShadow",Y.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&O.environment!==null&&(ze.envMapIntensity.value=O.environmentIntensity),ze.dfgLUT!==void 0&&(ze.dfgLUT.value=gx()),wi){if(Qt.setValue(F,"toneMappingExposure",w.toneMappingExposure),St.needsLights&&P0(ze,Yi),pt&&H.fog===!0&&lt.refreshFogUniforms(ze,pt),lt.refreshMaterialUniforms(ze,H,mt,vt,_.state.transmissionRenderTarget[E.id]),St.needsLights&&St.numLightProbeGrids>0){let pe=v,Be=0;for(let ai of _.state.lightProbeGridArray)ai.texture!==null&&(pe.textures[Be]=ai.texture,pe.min[Be]=ai.boundingBox.min,pe.max[Be]=ai.boundingBox.max,pe.resolution[Be]=ai.resolution,Be++);for(let ai in pe)pe[ai].length=Be;ze.probesSH.value=pe.textures,ze.probesMin.value=pe.min,ze.probesMax.value=pe.max,ze.probesResolution.value=pe.resolution}Vs.upload(F,iu(St),ze,Nt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Vs.upload(F,iu(St),ze,Nt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Qt.setValue(F,"center",Y.center),Qt.setValue(F,"modelViewMatrix",Y.modelViewMatrix),Qt.setValue(F,"normalMatrix",Y.normalMatrix),Qt.setValue(F,"modelMatrix",Y.matrixWorld),H.uniformsGroups!==void 0){let pe=H.uniformsGroups;for(let Be=0,ai=pe.length;Be<ai;Be++){let ou=pe[Be];Et.update(ou,Ye),Et.bind(ou,Ye)}}return Ye}function P0(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.sunLights.needsUpdate=O,E.sunLightShadows.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function D0(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(E,O,Q){let H=Dt.get(E);H.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Dt.get(E.texture).__webglTexture=O,Dt.get(E.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){let Q=Dt.get(E);Q.__webglFramebuffer=O,Q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,Q=0){tt=E,X=O,V=Q;let H=null,Y=!1,pt=!1;if(E){let ft=Dt.get(E);if(ft.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(F.FRAMEBUFFER,ft.__webglFramebuffer),G.copy(E.viewport),J.copy(E.scissor),et=E.scissorTest,At.viewport(G),At.scissor(J),At.setScissorTest(et),P=-1;return}else if(ft.__webglFramebuffer===void 0)Nt.setupRenderTarget(E);else if(ft.__hasExternalTextures)Nt.rebindTextures(E,Dt.get(E.texture).__webglTexture,Dt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ut=E.depthTexture;if(ft.__boundDepthTexture!==Ut){if(Ut!==null&&Dt.has(Ut)&&(E.width!==Ut.image.width||E.height!==Ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Nt.setupDepthRenderbuffer(E)}}let _t=E.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(pt=!0);let wt=Dt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(wt[O])?H=wt[O][Q]:H=wt[O],Y=!0):E.samples>0&&Nt.useMultisampledRTT(E)===!1?H=Dt.get(E).__webglMultisampledFramebuffer:Array.isArray(wt)?H=wt[Q]:H=wt,G.copy(E.viewport),J.copy(E.scissor),et=E.scissorTest}else G.copy(It).multiplyScalar(mt).floor(),J.copy(ee).multiplyScalar(mt).floor(),et=se;if(Q!==0&&(H=U),At.bindFramebuffer(F.FRAMEBUFFER,H)&&At.drawBuffers(E,H),At.viewport(G),At.scissor(J),At.setScissorTest(et),Y){let ft=Dt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+O,ft.__webglTexture,Q)}else if(pt){let ft=O;for(let _t=0;_t<E.textures.length;_t++){let wt=Dt.get(E.textures[_t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+_t,wt.__webglTexture,Q,ft)}}else if(E!==null&&Q!==0){let ft=Dt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ft.__webglTexture,Q)}P=-1};function ru(E){let O=Dt.get(E);return(O.__readFormat!==E.format||O.__readType!==E.type)&&(O.__readFormat=E.format,O.__readType=E.type,O.__formatReadable=he.textureFormatReadable(E.format),O.__typeReadable=he.textureTypeReadable(E.type)),O}this.readRenderTargetPixels=function(E,O,Q,H,Y,pt,yt,ft=0){if(!(E&&E.isWebGLRenderTarget)){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Dt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&yt!==void 0&&(_t=_t[yt],Array.isArray(_t)&&(_t=_t[0])),_t){At.bindFramebuffer(F.FRAMEBUFFER,_t);try{let wt=E.textures[ft],Ut=wt.format,Wt=wt.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ft);let Mt=ru(wt);if(Mt.__formatReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Mt.__typeReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-H&&Q>=0&&Q<=E.height-Y&&F.readPixels(O,Q,H,Y,ot.convert(Ut),ot.convert(Wt),pt)}finally{let wt=tt!==null?Dt.get(tt).__webglFramebuffer:null;At.bindFramebuffer(F.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(E,O,Q,H,Y,pt,yt,ft=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Dt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&yt!==void 0&&(_t=_t[yt],Array.isArray(_t)&&(_t=_t[0])),_t)if(O>=0&&O<=E.width-H&&Q>=0&&Q<=E.height-Y){At.bindFramebuffer(F.FRAMEBUFFER,_t);let wt=E.textures[ft],Ut=wt.format,Wt=wt.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ft);let Mt=ru(wt);if(Mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Xt),F.bufferData(F.PIXEL_PACK_BUFFER,pt.byteLength,F.STREAM_READ),F.readPixels(O,Q,H,Y,ot.convert(Ut),ot.convert(Wt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let xe=tt!==null?Dt.get(tt).__webglFramebuffer:null;At.bindFramebuffer(F.FRAMEBUFFER,xe);let ae=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await vf(F,ae,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Xt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,pt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Xt),F.deleteSync(ae),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,Q=0){let H=Math.pow(2,-Q),Y=Math.floor(E.image.width*H),pt=Math.floor(E.image.height*H),yt=O!==null?O.x:0,ft=O!==null?O.y:0;Nt.setTexture2D(E,0),F.copyTexSubImage2D(F.TEXTURE_2D,Q,0,0,yt,ft,Y,pt),At.unbindTexture()},this.copyTextureToTexture=function(E,O,Q=null,H=null,Y=0,pt=0){let yt,ft,_t,wt,Ut,Wt,Mt,Xt,xe,ae=E.isCompressedTexture?E.mipmaps[pt]:E.image;if(Q!==null)yt=Q.max.x-Q.min.x,ft=Q.max.y-Q.min.y,_t=Q.isBox3?Q.max.z-Q.min.z:1,wt=Q.min.x,Ut=Q.min.y,Wt=Q.isBox3?Q.min.z:0;else{let Qt=Math.pow(2,-Y);yt=Math.floor(ae.width*Qt),ft=Math.floor(ae.height*Qt),E.isDataArrayTexture?_t=ae.depth:E.isData3DTexture?_t=Math.floor(ae.depth*Qt):_t=1,wt=0,Ut=0,Wt=0}H!==null?(Mt=H.x,Xt=H.y,xe=H.z):(Mt=0,Xt=0,xe=0);let re=ot.convert(O.format),Xe=ot.convert(O.type),St;O.isData3DTexture?(Nt.setTexture3D(O,0),St=F.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Nt.setTexture2DArray(O,0),St=F.TEXTURE_2D_ARRAY):(Nt.setTexture2D(O,0),St=F.TEXTURE_2D),At.activeTexture(F.TEXTURE0),At.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,O.flipY),At.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),At.pixelStorei(F.UNPACK_ALIGNMENT,O.unpackAlignment);let $e=At.getParameter(F.UNPACK_ROW_LENGTH),$t=At.getParameter(F.UNPACK_IMAGE_HEIGHT),Xi=At.getParameter(F.UNPACK_SKIP_PIXELS),Ye=At.getParameter(F.UNPACK_SKIP_ROWS),ao=At.getParameter(F.UNPACK_SKIP_IMAGES);At.pixelStorei(F.UNPACK_ROW_LENGTH,ae.width),At.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ae.height),At.pixelStorei(F.UNPACK_SKIP_PIXELS,wt),At.pixelStorei(F.UNPACK_SKIP_ROWS,Ut),At.pixelStorei(F.UNPACK_SKIP_IMAGES,Wt);let wi=E.isDataArrayTexture||E.isData3DTexture,Yi=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){let Qt=Dt.get(E),ze=Dt.get(O),In=Dt.get(Qt.__renderTarget),pe=Dt.get(ze.__renderTarget);At.bindFramebuffer(F.READ_FRAMEBUFFER,In.__webglFramebuffer),At.bindFramebuffer(F.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let Be=0;Be<_t;Be++)wi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Dt.get(E).__webglTexture,Y,Wt+Be),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Dt.get(O).__webglTexture,pt,xe+Be)),F.blitFramebuffer(wt,Ut,wt+yt,Ut+ft,Mt,Xt,Mt+yt,Xt+ft,F.DEPTH_BUFFER_BIT,F.NEAREST);At.bindFramebuffer(F.READ_FRAMEBUFFER,null),At.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Y!==0||E.isRenderTargetTexture||Dt.has(E)){let Qt=Dt.get(E),ze=Dt.get(O);At.bindFramebuffer(F.READ_FRAMEBUFFER,L),At.bindFramebuffer(F.DRAW_FRAMEBUFFER,k);for(let In=0;In<_t;In++)wi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Qt.__webglTexture,Y,Wt+In):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Qt.__webglTexture,Y),Yi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ze.__webglTexture,pt,xe+In):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ze.__webglTexture,pt),Y!==0?F.blitFramebuffer(wt,Ut,wt+yt,Ut+ft,Mt,Xt,Mt+yt,Xt+ft,F.COLOR_BUFFER_BIT,F.NEAREST):Yi?F.copyTexSubImage3D(St,pt,Mt,Xt,xe+In,wt,Ut,yt,ft):F.copyTexSubImage2D(St,pt,Mt,Xt,wt,Ut,yt,ft);At.bindFramebuffer(F.READ_FRAMEBUFFER,null),At.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Yi?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(St,pt,Mt,Xt,xe,yt,ft,_t,re,Xe,ae.data):O.isCompressedArrayTexture?F.compressedTexSubImage3D(St,pt,Mt,Xt,xe,yt,ft,_t,re,ae.data):F.texSubImage3D(St,pt,Mt,Xt,xe,yt,ft,_t,re,Xe,ae):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,pt,Mt,Xt,yt,ft,re,Xe,ae.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,pt,Mt,Xt,ae.width,ae.height,re,ae.data):F.texSubImage2D(F.TEXTURE_2D,pt,Mt,Xt,yt,ft,re,Xe,ae);At.pixelStorei(F.UNPACK_ROW_LENGTH,$e),At.pixelStorei(F.UNPACK_IMAGE_HEIGHT,$t),At.pixelStorei(F.UNPACK_SKIP_PIXELS,Xi),At.pixelStorei(F.UNPACK_SKIP_ROWS,Ye),At.pixelStorei(F.UNPACK_SKIP_IMAGES,ao),pt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&F.generateMipmap(St),At.unbindTexture()},this.initRenderTarget=function(E){Dt.get(E).__webglFramebuffer===void 0&&Nt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Nt.setTextureCube(E,0):E.isData3DTexture?Nt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Nt.setTexture2DArray(E,0):Nt.setTexture2D(E,0),At.unbindTexture()},this.resetState=function(){X=0,V=0,tt=null,At.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}};var{sin:Ui,cos:xx,sqrt:_x,abs:Ws,max:Vr,min:uh,exp:vx}=Math;function sl(n,t,e,i,s){return yx(n,t,e,i,s),n.rend&&Ws(t)<=.6&&Vr(Ws(e),Ws(i))<=.4?n.rend.place(s,n.rend.zone(t,e,i),s):s}function yx(n,t,e,i,s){let r=n.strain??0;if(r<=0||Ws(t)>.6||Vr(Ws(e),Ws(i))>.4)return s.set(t,e,i);let o=n.dent??0,a=t-.13*Ui(o*1.7+.6),l=r*.55*Ui(o*3.1+1)*a,c=Ui(t*15+o+1.3*Ui(i*23+o)),h=1-r*.34*Vr(0,c*Ui(i*19+e*17+o*2.3)),u=e*h,d=i*h,p=xx(l),A=Ui(l),g=r*(_x(a*a+.004)-.0632);return s.set(t+r*.012*Ui(i*41+o),u*p-d*A+.16*Ui(o*2.4+.5)*g,u*A+d*p+(o%2?.44:-.44)*g)}function ad(n,t){let e=0,i=n.length-1;if(t<=n[0][0])return n[0][1];if(t>=n[i][0])return n[i][1];for(;i-e>1;){let l=e+i>>1;n[l][0]<=t?e=l:i=l}let[s,r]=n[e],[o,a]=n[i];return r+(a-r)*(t-s)/(o-s)}var Mx=n=>(n=uh(1,Vr(0,n)),n*n*(3-2*n)),Sx=2.4;function RM(n,t,e,i){let s=[...new Set([...Array.from({length:Math.ceil(i*10)+1},(h,u)=>u/10),...n.map(h=>h.t),i])].filter(h=>h<=i).sort((h,u)=>h-u),r=[],o=[],a=0,l=null,c=0;for(let h of s){let u=uh(1,Vr(0,.86-(t+o.reduce((d,p)=>d+p.pull*(1-Mx((h-p.t)/Sx)),0))/e)/.8);for(r.push([h,l=l===null?u:l+(u-l)*(1-vx(-(u>l?5:1.6)*(h-c)))]),c=h;a<n.length&&n[a].t<=h;a++)t=n[a].hp,n[a].pull&&o.push(n[a])}return r}var PM=n=>16*((n.strain>0?Math.round(uh(1,n.strain)*255)+256*((n.dent??0)%16):0)+4096*(n.refit??0)),DM=`
vec3 strained(vec3 p,float s,float k){
  float dx=p.x-.13*sin(k*1.7+.6),a=s*.55*sin(k*3.1+1.)*dx;
  float wave=sin(p.x*15.+k+1.3*sin(p.z*23.+k)),blow=1.-s*.34*max(0.,wave*sin(p.z*19.+p.y*17.+k*2.3));
  vec2 q=p.yz*blow;float c=cos(a),n=sin(a),fold=s*(sqrt(dx*dx+.004)-.0632);
  return vec3(p.x+s*.012*sin(p.z*41.+k),q.x*c-q.y*n+.16*sin(k*2.4+.5)*fold,q.x*n+q.y*c+(mod(k,2.)>.5?.44:-.44)*fold);
}`;var os=[{half:.205,core:.2,bay:.18,ramp:.191,wide:2.05},{half:.35,core:.3,bay:.274,ramp:.279,wide:2.7},{half:.3,core:.27,bay:.25,ramp:.2,wide:3}];var kn=(n,t,e)=>new z(n,t,e),{smoothstep:bx}=Ve,rl=.86;function dh(n,t,e,i={}){let s=i.split!==void 0?!!i.split:e&&Number.isFinite(n.die),r=i.center?i.center.clone():e?s?kn(.204,.006,0):kn(.204,.038,.123):kn(-.19,0,0),o=i.radius??(s?.181:e?.174:.165),a=(i.axis?i.axis.clone():kn(.56,.82,-.48)).normalize(),l=i.drift?i.drift.clone():kn(.009,.018,.011);return{center:r,time:t,radius:o,axis:a,drift:l,bow:s?{pos:kn(),rot:new Zt,length:n.length}:null}}function wx(n,t){return n.radius*bx(t-n.time,0,rl)}function ol(n,t,e){let i=n.breach;return!!i&&e>i.time&&(t.distanceToSquared(i.center)<wx(i,e)**2||i.bow&&e>=i.time+rl&&t.x>i.center.x||!!Tx(n,t,e))}var Tx=(n,t,e)=>n.loose&&e>=n.loose.from?n.loose.host[n.loose.at(t)]:null;function cd(n,t){let e=Math.max(0,t-n.from),i=e-.9*(1-Math.exp(-e/.9));n.pos.copy(n.base).addScaledVector(n.vel,e);for(let s of n.list)s.q.setFromAxisAngle(s.axis,s.spin*i),s.offset.copy(s.center).applyQuaternion(s.q).negate().add(s.center).addScaledVector(s.drift,i)}var OM=(n,t,e)=>ol(n,t,e+.12),Ex=kn(.56,.82,-.48).normalize(),fh=new Zt;function hd(n,t){let e=n.breach,{bow:i,time:s}=e,r=Math.max(0,t-s-rl),o=r-.7*(1-Math.exp(-r/.7)),a=.21*Math.log1p(o*.89)+.022*o;fh.setFromAxisAngle(e.axis||Ex,a),i.rot.copy(n.rot).multiply(fh);let l=(e.center.x+.55)*.55,c=e.drift;i.pos.set(-l,0,0).applyQuaternion(fh),i.pos.x+=l+(c?c.x:.009)*o,i.pos.y+=(c?c.y:.018)*o,i.pos.z+=(c?c.z:.011)*o,i.pos.multiplyScalar(n.length).applyQuaternion(n.rot).add(n.pos)}function UM(n,t){let e=n.breach,i=e.sites=[];if(n.model.rim.length)for(let s=0;s<320&&i.length<26;s++){let{point:r,zone:o}=t.pick(n.model.rim);if(i.some(c=>c.point.distanceToSquared(r)<.025**2))continue;let a=e.center.clone().sub(r).normalize();a.addScaledVector(kn(t()-.5,t()-.5,t()-.5),.85).normalize();let l=rl+(n.rank===4?.242:.115)*i.length+t.range(0,.35);i.push({point:r,n:a,zone:o,delay:l,seed:Math.floor(t()*150),size:t.range(.34,.79)})}}function ld(n,t){for(let{a:e,b:i,box:s}of n){if(!s.containsPoint(t))continue;let r=(t.x-e[0].x)/(i[0].x-e[0].x),o=!0,a=0,l=0;for(let c=0;c<=e.length;c++){let h=c%e.length,u=e[h].y+(i[h].y-e[h].y)*r-t.y,d=e[h].z+(i[h].z-e[h].z)*r-t.z;if(a*d-l*u<0){o=!1;break}a=u,l=d}if(o)return!0}return!1}function ud(n,t){let{radius:e,center:i}=t,s=new Cr(e,112,64),r=s.attributes.position,o=s.index.array,a=[],l=[],c=n.sections;for(let d=0;d<r.count;d++){let p=kn().fromBufferAttribute(r,d).add(i);p.inside=ld(c,p),a.push(p)}let h=kn();function u(d,p){let A=kn(),g=0,f=1;for(let m=0;m<7;m++){let y=(g+f)*.5;A.lerpVectors(d,p,y),ld(c,A)===d.inside?g=y:f=y}return A}for(let d=0;d<o.length;d+=3){let p=a[o[d]],A=a[o[d+2]],g=a[o[d+1]];if(!p.inside&&!A.inside&&!g.inside)continue;let f=[],m=g,y;for(let v of[p,A,g])v.inside!==m.inside&&(y=u(m,v),f.push(y)),v.inside&&f.push(v),m=v;let M=Xs(n.layout,h.copy(p).add(A).add(g).divideScalar(3));y&&l.push({point:y,zone:M}),n.poly(f,4535603,-1-M)}return s.dispose(),l}var{smoothstep:Gn,clamp:kM}=Ve,Cx=(n,t,e)=>new z(n,t,e);var fd={pincer:{fx:1,fz:1.48,cx:1,cz:1.38,br:1,weave:0},spearhead:{fx:1.58,fz:.42,cx:1.55,cz:.48,br:.84,weave:0},defense:{fx:.34,fz:.72,cx:.25,cz:.45,br:1.24,weave:0},game:{fx:0,fz:0,cx:0,cz:0,br:.42,weave:0},swarm:{fx:1.26,fz:1.08,cx:1.15,cz:1.15,br:.94,weave:26}};function dd(n,t,e){let i=n.maneuver,s=n.f.sign,r=fd[n.f.plan]||fd.pincer,o=i.flank,a=n.rank<3,l=Gn(t,i.start,i.start+26),c=Gn(t,i.start+28,i.start+59),h=Gn(t,Math.min(n.link.down,n.f.blackout),Math.min(n.link.down,n.f.blackout)+12),u=Gn(t,i.retreat,i.retreat+22),d=Gn(t,i.start-2+i.turn,i.start+18+i.turn)*(1-Gn(t,i.start+52,i.start+84)),p=a?1:n.rank===3?.58:.15;if(i.slot){let f=Gn(t,Math.max(12,i.start-6),i.start+19)*(1-Gn(t,i.lead.die,i.lead.die+10))*(1-h);e.addScaledVector(i.slot,f),e.x-=s*.21*t*f,e.z+=s*t*(1.03*Math.sin(n.yaw)-.82*Math.sin(i.lead.yaw))*f}i.approach&&(e.x-=s*i.approach*(1-Gn(t,1.5,10.5))),e.x+=s*(p*(68*r.fx*l+21*r.cx*c)-u*(n.rank===4?33:81)),e.z+=s*o*p*(91*r.fz*l-134*r.cz*c),r.weave&&(e.z+=p*r.weave*Math.sin(t*.12+n.phase)*l),e.z+=h*p*39*Math.sin(n.phase),e.x+=h*p*29*Math.cos(n.phase);let A=0;for(let{end:f,side:m,evasion:y}of i.dodges){let M=t-f;if(M<-3.8||M>6)continue;let v=Gn(M,-3.8,0)*(1-Gn(M,0,6));e.addScaledVector(y,v),A+=m*.31*v}return{yaw:(a?o*(.59*c-.38*l)+h*.54*Math.sin(n.phase):d*r.br*(n.rank===4?.78:1.04)+h*.32*Math.sin(n.phase))+u*.54,bank:A+.19*o*Math.sin(l*Math.PI)*p}}var al=Cx();function pd(n,t,e,i){let s=n.systems?.drive.down??1/0,r=Math.max(0,t-s),o=t-r,a=dd(n,o,e.setScalar(0));if(dd(n,o-.05,al.setScalar(0)),al.subVectors(e,al).multiplyScalar(20),i.add(al),t>s){e.addScaledVector(i,r);let l=r-1.6*(1-Math.exp(-r/1.6));a.yaw+=.087*l,a.bank+=.18*Math.sin(l*.17)}return a}var{clamp:Tn,lerp:Rx,smoothstep:Wr}=Ve,En=(n,t,e)=>new z(n,t,e),XM=new Set(["driver","swarm","arc","vortex","prism","shard"]);var Px={driver:1.7,arc:.62,vortex:1.05,swarm:0,prism:1.35,shard:0};var YM=6,qM=12;var ti=(n,t)=>{let e=Math.sin(n*12.9898+t*78.233)*43758.5453;return e-Math.floor(e)},ph=new Zt,Fi=En(),ll=En(),Ys=En();function QM(n,t,e){ph.copy(n.rot).invert();let i=[.55,.19,os[n.f.family].core].map(r=>1/(r*n.length));Fi.subVectors(t,n.pos).applyQuaternion(ph),Fi.set(Fi.x*i[0],Fi.y*i[1],Fi.z*i[2]),Ys.subVectors(e,n.pos).applyQuaternion(ph),Ys.set(Ys.x*i[0],Ys.y*i[1],Ys.z*i[2]),ll.subVectors(Ys,Fi);let s=Tn(-Fi.dot(ll)/ll.lengthSq(),0,1);return Fi.addScaledVector(ll,s).lengthSq()<1}function ZM(n,t){let e=n.gun.model;if(n.kind==="swarm"||n.kind==="shard"){let i=e.ramp??[.16,.045,.2];return t.set(i[0]-.02*(n.pack??0),i[1]+.012,n.side*(i[2]+.02))}if(n.kind==="arc"){let i=Math.max(0,(e.turrets??[]).findIndex((s,r)=>s==="ion"&&e.pivots[r].y>0));return t.copy(e.pivots[i]).y+=.045,t}if(!e.prow){let i=e.geo.attributes.position,s=e.prow=En(-1,0,0);for(let r=0;r<i.count;r++)Math.abs(i.getZ(r))<.035&&i.getX(r)>s.x&&s.set(i.getX(r),i.getY(r),0)}return t.copy(e.prow).x+=n.kind==="vortex"?.05:.014,t}var md=En(),cl=En(),hl=En(),mh=[0,0];function _d(n,t){return mh[0]=n.t+t*.045,mh[1]=n.end+t*.037,mh}var gh=1/1.55,JM=(n,t,e)=>((e-n.t)/gh+ti(n.seed+13,t))%1;function $M(n,t){let[e,i]=_d(n,t),s=[],r=e+(i-e)*.4,o=e+(i-e)*.86;for(let a=Math.ceil((r-n.t)/gh+ti(n.seed+13,t));;a++){let l=n.t+(a-ti(n.seed+13,t))*gh;if(l>=o)return s;s.push(l)}}function KM(n,t,e,i,s,r){let[o,a]=_d(n,s),l=n.target,c=Tn((i-o)/(a-o),0,1),h=ti(n.seed,s+1),u=ti(n.seed+3,s+7),d=l.length,p=Wr(c,.83,1),A=n.side*(1.7+h*.5)*(c-.3)*9.2+n.seed+s*.22;md.set(Math.cos(A)*(.62+.05*u)*d,(Math.sin(A*1.31+h*6)*.13+.17*(n.pack%2?1:-1))*d,Math.sin(A)*(.36+.09*h)*d+Math.sign(Math.sin(A))*4).applyQuaternion(l.rot).add(l.pos);let g=Wr(c,.02,.42);cl.set(.18,(u-.5)*.55,n.side*(.62+.3*h)).applyQuaternion(n.gun.rot).multiplyScalar(n.gun.length*.62),hl.copy(t).addScaledVector(cl,1-(1-Tn(c*4.6,0,1))**2),r.lerpVectors(hl,md,g);let f=Math.sin(g*Math.PI)*9+2.1;return r.x+=f*Math.sin(i*2.3+h*17),r.y+=f*Math.sin(i*2.9+u*23),r.z+=f*Math.cos(i*2.1+h*31),r.lerp(e,p*p)}var jM=(n,t)=>ti(n.seed+9,t)<.2?Rx(.44,.8,ti(n.seed+5,t)):1;function t3(n,t,e,i,s){let r=Tn((i-n.t)/(n.end-n.t),0,1);return s.lerpVectors(t,e,r*r*(1.6-.6*r)*.82+r*.18)}var e3=(n,t)=>n.gun.length*.028+Wr(t,0,.5)*(6.5+n.gun.length*.018),Ad=En(),qs=En(),Hr=En(),gd=En();function n3(n,t,e,i,s){let r=n.gun.length,o=Tn((i-n.t)/Px.prism+1,0,1),a=1-(1-o)**3;Ad.set(1,0,0).applyQuaternion(n.gun.rot),s[0].copy(t).addScaledVector(Ad,(r*.16+7)*a),qs.subVectors(e,s[0]);let l=Math.max(1,qs.length());qs.divideScalar(l),Hr.set(0,1,0).cross(qs).normalize(),gd.crossVectors(qs,Hr);let c=Tn(l*.085,8,20)*a,h=n.seed+(i-n.t)*.55*n.side;for(let u=0;u<3;u++){let d=h+u*Math.PI*2/3;s[u+1].copy(s[0]).addScaledVector(qs,Tn(l*.2,16,46)*a).addScaledVector(Hr,Math.cos(d)*c).addScaledVector(gd,Math.sin(d)*c)}return s}function i3(n,t,e,i,s){let r=n.target,o=Wr(e,n.t,n.end);if(n.shield?.deflect){let a=r.fieldSize;return Hr.copy(n.hit.spots[i]).divide(a).setY(0).normalize(),s.copy(n.shield.local).divide(a).lerp(Hr,(1-o)*.45).normalize().multiply(a),s.multiplyScalar(r.length).applyQuaternion(r.rot).add(r.pos)}return s.copy(n.hit.spots[i]).multiplyScalar(r.length).applyQuaternion(r.rot).add(r.pos),s.lerp(t,o)}var Dx=(n,t)=>n.t+t*.055,vd=(n,t)=>n.end-1.14+t*.052,Ix=(n,t)=>vd(n,t)+.3,s3=(n,t)=>n.end+t*(n.shield?.deflect?.013:.075);function xd(n,t,e){let i=n.target;if(n.shield?.deflect){if(e.copy(n.shield.local),t){let s=i.fieldSize,r=Tn(n.hit.needles[t-1].x/s.x,-.9,.9);e.divide(s),e.x=0,e.lengthSq()<.01&&e.set(0,1,0),e.setLength(Math.sqrt(1-r*r)).setX(r).multiply(s)}}else e.copy(t?n.hit.needles[t-1]:n.hit.local);return e.multiplyScalar(i.length).applyQuaternion(i.rot).add(i.pos)}var Ah=En();function Lx(n,t,e){let i=t%2?-1:1,s=Math.ceil(t/2);return e.set(Tn(n.at+i*s*.075,-.5,.5),.5+.07*Math.cos(s*1.3+n.seed),n.side*(.3+.05*Math.sin(t*2.1)))}function r3(n,t,e,i,s){if(e>=Ix(n,i))return xd(n,i,s);let r=n.target,o=Dx(n,i),a=n.end-1.55,l=Tn((e-o)/(a-o),0,1);Lx(n,i,Ah).multiplyScalar(r.length).applyQuaternion(r.rot).add(r.pos),cl.set(.1+.2*ti(n.seed,i),.45+.35*ti(n.seed+3,i),(i%2?-1:1)*(.15+.4*ti(n.seed+7,i))).applyQuaternion(n.gun.rot).multiplyScalar(n.gun.length*.4),hl.copy(t).addScaledVector(cl,1-(1-Tn(l*3.6,0,1))**2),s.lerpVectors(hl,Ah,Wr(l,.06,1));let c=Tn((e-vd(n,i))/.3,0,1);return c?s.lerp(xd(n,i,Ah),c*c):s}var{clamp:dl,smoothstep:Bx}=Ve,Qs=(n,t,e)=>new z(n,t,e);var xh=176;var Nx=[.2,.31,.26],Ox=[.17,.2,.18],Xr=Qs(),Yr=Qs(),Ux=Qs();function Md(n,t,e,i,s,r,o,a,l=Ux){let c=n.length*.34,h=s.length*.34,u=t.x-r.x,d=t.y-r.y,p=t.z-r.z,A=e.x*o.x+e.y*o.y+e.z*o.z,g=e.x*u+e.y*d+e.z*p,f=o.x*u+o.y*d+o.z*p,m=1-A*A,y=m>.01?dl((A*f-g)/m,-c,c):0,M=dl(f+A*y,-h,h);y=dl(A*M-g,-c,c),Xr.copy(t).addScaledVector(e,y),Yr.copy(r).addScaledVector(o,M),l.subVectors(Yr,Xr);let v=l.length();return v<.001?l.set(0,n.id<s.id?1:-1,0):l.divideScalar(v),v-yd(n,e,i,l)-yd(s,o,a,l)}function yd(n,t,e,i){let s=t.dot(i),r=e.dot(i),o=Math.sqrt(Math.max(0,1-s*s-r*r));return n.length*Math.hypot(s*.17,r*Ox[n.f.family],o*Nx[n.f.family])}function Fx(n,t,e,i){let s=dl(t+1,1,xh-3),r=Math.min(Math.floor(s),xh-3),o=s-r,a=1-o,l=a*a*a/6,c=(3*o*o*o-6*o*o+4)/6,h=(3*a*a*a-6*a*a+4)/6,u=o*o*o/6,d=-a*a/2,p=(3*o*o-4*o)/2,A=-(3*a*a-4*a)/2,g=o*o/2,f=(r-1)*3;e.x+=l*n[f]+c*n[f+3]+h*n[f+6]+u*n[f+9],e.y+=l*n[f+1]+c*n[f+4]+h*n[f+7]+u*n[f+10],e.z+=l*n[f+2]+c*n[f+5]+h*n[f+8]+u*n[f+11],i.x+=d*n[f]+p*n[f+3]+A*n[f+6]+g*n[f+9],i.y+=d*n[f+1]+p*n[f+4]+A*n[f+7]+g*n[f+10],i.z+=d*n[f+2]+p*n[f+5]+A*n[f+8]+g*n[f+11]}var ul=Qs(),fl=Qs(),ue={bank:0,yaw:0,pitch:0,charge:0,turn:0,run:Qs()};function Sd(n,t,e,i){ue.bank=ue.yaw=ue.pitch=ue.charge=0;let s=n.systems?.drive.down??1/0,r=Math.min(t,s);if(ul.setScalar(0),fl.setScalar(0),Fx(n.lane,r,ul,fl),t>s&&ul.addScaledVector(fl,t-s),e.add(ul),i.add(fl),n.shoves)for(let a of n.shoves){let l=t-a.t;if(l<=0)continue;let c=Math.exp(-l/a.tau);e.addScaledVector(a.push,a.tau*(1-c)),(!n.ram||t<n.ram.from)&&i.addScaledVector(a.push,c),ue.yaw+=a.yaw*(1-Math.exp(-l/2.6)),ue.bank+=a.roll*Math.sin(l*1.15)*Math.exp(-l/3.4)}let o=n.ram;if(o&&t>o.from){let a=o.to-o.from,l=Math.min(1,(t-o.from)/a);e.addScaledVector(o.delta,l**2.2),ue.run.copy(i).addScaledVector(o.delta,2.2/a),i.addScaledVector(o.delta,2.2*l**1.2/a),ue.charge=Bx(l,0,.82),ue.bank+=.5*Math.sin(l*5.2)*l*(1-l*.4)}return ue}var c3=new Float32Array(xh*3);var zx=[[28,32,37,47,140,47,37,32,28,35,40,59,151,163,64,65,44,39,81,82,63,151,155,68,65,47,155,81,82,63,140,150,67,59,47,155,49,53,66,65,138,65,59,50,65,39,50,64,73,66,74,58,50,43,37,42,104,146,63,146,104,47,42,37,52,64,116,51,116,64,48,41,35,42,57,112,44,45,44,43,39,47,51,52,44,42,51,52,51,47,47,62,64,47,41,51,64,62,47,29,31,42,48,51,51,30,29,31,19,31,42,48,44,42,26,25,23],[35,39,46,138,60,138,46,39,35,49,57,147,157,93,157,147,59,48,106,90,143,154,91,154,143,59,52,106,90,134,148,89,148,134,57,52,58,63,74,95,95,99,69,57,50,44,53,70,74,92,96,65,54,48,45,51,104,146,90,146,104,50,45,46,51,64,116,87,116,64,50,46,44,44,58,112,78,85,51,47,41,60,62,59,56,65,72,58,62,60,61,66,69,94,124,87,62,66,61,40,68,64,126,153,126,67,68,44,32,35,47,121,144,121,54,39,36],[48,77,90,141,155,141,90,77,48,67,71,93,150,160,150,90,77,63,106,110,100,128,145,128,95,77,66,144,148,97,162,153,162,97,75,69,90,98,101,162,153,162,104,75,70,64,75,94,160,153,162,96,73,68,69,73,140,181,153,181,140,77,66,69,69,95,162,153,162,97,73,65,66,76,115,203,153,159,92,69,64,67,68,88,162,153,159,83,68,67,67,71,84,109,109,109,84,71,67,19,15,13,104,112,104,13,15,19,19,15,14,98,101,98,14,15,19],[39,44,56,128,182,128,66,44,39,55,63,74,149,192,149,78,65,51,56,59,82,152,178,152,81,60,53,50,59,84,173,190,173,83,61,54,56,84,116,173,180,173,82,61,57,49,68,116,173,189,173,80,60,53,56,68,116,180,151,180,92,59,52,54,70,116,173,150,173,83,56,53,55,84,116,213,189,173,72,55,54,62,64,84,173,148,173,69,64,62,62,66,88,173,178,173,63,66,62,42,69,64,147,177,147,53,69,38,27,58,64,95,140,48,42,33,31],[36,0,0,0,0,282,0,0,0,157,44,33,33,36,249,23,23,23,139,42,35,29,26,233,24,25,83,101,43,72,109,112,213,35,39,103,56,37,34,109,152,196,39,45,104,31,31,30,99,135,176,43,50,53,25,25,133,153,142,156,133,48,51,21,23,21,148,131,148,126,43,46,23,24,22,22,100,119,75,35,36,39,42,47,59,74,80,52,62,37,48,51,55,60,64,60,54,62,47,29,28,36,33,26,21,0,0,0,0,0,0,0,0,0,0,0,0],[38,126,0,78,88,63,0,126,0,55,116,51,78,89,62,52,116,27,52,78,58,65,76,69,58,75,30,48,46,45,70,83,50,41,45,47,44,42,45,128,169,41,45,51,55,38,37,36,34,199,41,48,57,60,31,31,30,185,273,185,46,54,57,27,28,40,180,268,180,41,48,51,28,29,51,124,260,137,35,40,41,39,42,48,79,248,59,48,41,37,48,51,55,60,220,59,54,50,47,30,23,34,28,194,0,0,0,0,0,0,0,0,99,0,0,0,0],[41,32,32,81,109,101,76,32,32,69,68,50,41,178,151,43,35,35,67,68,178,137,237,200,44,45,46,66,119,117,75,276,53,57,63,66,62,77,79,129,285,56,62,70,74,57,56,69,50,286,58,66,76,79,48,48,46,257,281,240,62,72,74,42,44,40,226,267,226,56,64,66,42,43,38,37,245,40,48,53,55,44,43,46,203,224,61,48,41,40,48,51,55,167,195,59,54,50,47,35,28,0,43,167,0,0,0,0,0,0,0,109,121,0,0,0,0],[39,22,22,22,105,22,22,22,22,60,233,42,32,177,30,37,35,30,57,212,126,118,220,51,34,35,35,54,57,185,107,258,52,46,51,54,50,49,158,133,283,46,51,58,62,44,43,93,106,302,63,54,63,67,37,37,36,262,307,262,52,60,63,32,33,31,250,301,250,46,54,56,33,34,30,30,291,33,40,44,46,39,42,48,59,273,61,48,41,37,48,51,55,60,237,59,54,50,47,32,24,0,42,197,0,0,0,0,0,0,0,0,131,0,0,0,0],[40,39,41,75,38,42,19,19,43,50,60,29,78,106,30,22,22,42,65,63,50,77,109,9,6,42,49,63,65,53,71,121,14,33,60,54,62,63,52,40,109,24,46,59,60,60,60,50,133,105,133,47,59,58,58,56,47,160,96,160,46,57,56,56,51,43,155,85,155,43,54,54,54,47,39,122,37,28,40,50,52,49,63,36,28,37,28,36,48,50,52,63,44,15,12,18,44,62,52,28,37,35,21,8,5,24,31,33,21,18,3,4,5,4,3,22,25],[0,0,0,114,120,0,0,0,0,5,5,119,102,109,2,2,1,1,9,10,127,110,106,109,112,5,5,30,134,131,115,112,111,110,24,22,21,136,132,111,107,107,116,19,17,23,25,123,148,105,148,115,20,18,30,32,182,175,104,175,182,109,22,14,15,163,160,97,160,163,105,13,9,10,101,157,93,94,106,6,5,77,68,93,92,102,89,99,68,77,80,85,73,85,83,82,45,85,80,56,31,35,77,84,72,35,31,56,0,0,0,61,68,0,0,0,0],[103,90,0,0,143,154,0,0,0,115,87,26,21,140,129,5,4,4,134,161,14,0,190,146,150,0,0,131,162,19,183,192,143,151,0,0,129,99,27,22,134,134,147,5,5,124,94,35,192,130,192,106,93,11,121,86,28,237,127,237,104,92,5,118,38,33,221,119,221,101,91,8,100,30,25,167,113,106,96,88,2,95,77,26,19,116,98,90,85,95,98,87,0,63,98,86,0,95,98,74,0,0,0,95,0,0,0,74,0,0,0,0,77,0,0,0,0],[34,56,29,118,136,107,12,29,34,93,44,31,83,121,101,25,31,28,117,50,40,37,112,37,40,50,90,116,52,42,92,117,92,42,169,107,113,176,216,90,254,256,42,187,106,110,185,216,261,254,260,217,185,103,107,175,213,248,254,255,207,183,101,92,42,191,171,113,171,191,169,98,81,39,32,149,97,29,32,39,84,83,72,30,27,100,27,29,72,83,86,88,23,22,83,22,23,88,86,62,21,17,15,75,15,16,21,62,12,12,10,9,61,9,10,12,11]];function _h(n,t,e,i){let s=Math.max(0,Math.min(12,Math.round((t+.45)/.075)))*9,r=zx[n.f.family*4+n.rank-1],o=Math.atan2(Math.abs(i),e)/(Math.PI/8),a=Math.max(0,Math.min(7,Math.floor(o)));return(r[s+a]+(r[s+a+1]-r[s+a])*(o-a))/1e3*n.length}var kx=[[0,-340,-20,0,60,0,-420,0,0,40,0,-480,0,0,30,1,-380,10,-110,40,1,-350,0,-40,50,1,-330,10,-120,40,1,-420,0,-40,30,1,-430,10,-130,20,2,-330,10,120,40,2,-380,10,120,40,2,-350,0,40,40,2,-400,0,40,40,2,-440,10,120,20,3,-310,40,10,20,3,-350,40,20,10,3,-320,40,-30,10,4,-180,-10,0,70,4,-270,-10,0,60,4,-100,-10,0,40,5,-290,10,-120,40,5,-160,0,-40,50,5,-210,10,-110,30,5,-270,0,-40,30,5,-100,-10,-40,30,5,-230,0,-40,30,6,-260,10,110,40,6,-180,0,40,50,6,-190,10,120,30,6,-260,-10,40,30,6,-100,-10,40,30,7,-270,40,0,40,7,-210,40,0,40,7,-310,40,-30,20,7,-160,40,-20,10,7,-160,40,20,10,8,30,0,0,40,8,-40,0,0,40,8,90,-10,0,40,8,0,-30,-30,20,9,10,40,-90,30,9,0,-40,-110,30,9,10,-20,-50,30,9,40,-40,-90,30,9,-50,0,-40,30,9,40,20,-40,30,10,10,40,90,30,10,10,-40,100,30,10,30,-20,50,30,10,-20,20,40,30,10,40,20,40,30,10,50,40,110,20,11,40,40,20,10,11,0,40,30,10,11,60,40,20,10,11,-70,40,20,10,11,30,40,-30,10,11,0,40,-30,10,12,250,-10,0,40,12,150,0,0,40,12,300,0,0,40,12,200,0,0,40,13,170,30,-90,20,13,150,20,-40,20,13,130,30,-90,20,13,180,-10,-40,10,13,230,-10,-40,10,13,260,-10,-40,10,14,160,30,80,20,14,150,20,40,20,14,190,20,80,20,14,130,30,90,20,14,190,0,40,10,14,290,-50,40,10,15,280,40,20,20,15,280,40,-30,20,15,240,40,-20,10,15,240,40,10,10,15,170,40,-10,10,16,330,-10,0,40,16,410,0,-10,30,16,470,0,-10,30,16,390,0,30,20,16,430,10,30,20,16,310,30,-20,20,17,340,0,-40,20,17,380,0,-40,20,17,420,0,-40,10,17,310,30,-40,10,17,320,-40,-40,10,17,450,0,-40,10,18,390,0,40,10,18,420,0,40,10,18,350,-10,40,10,18,400,20,40,10,18,370,-10,40,10,18,350,10,40,10,19,310,40,20,20,19,310,40,-30,20],[0,-360,0,0,50,0,-420,0,0,50,0,-300,-10,0,50,0,-480,0,0,30,1,-340,-60,-110,40,1,-350,0,-50,40,1,-390,60,-110,30,1,-400,-60,-110,30,1,-340,60,-110,40,1,-410,-10,-50,30,2,-350,-60,100,30,2,-380,50,100,30,2,-350,-10,50,40,2,-330,60,110,30,2,-300,-60,100,30,2,-410,-60,100,30,3,-320,50,30,10,3,-320,50,-30,10,3,-320,50,0,10,3,-350,50,30,10,4,-250,20,0,80,4,-140,0,20,60,4,-80,0,-20,50,5,-170,0,-60,40,5,-280,-60,-110,40,5,-290,0,-50,40,5,-300,50,-100,30,5,-240,50,-100,30,5,-90,-10,-60,40,6,-160,0,50,50,6,-260,60,110,30,6,-250,-60,100,30,6,-270,-10,50,40,6,-90,-20,70,30,6,-200,60,100,20,7,-250,50,-10,50,7,-180,50,0,30,7,-300,80,0,20,7,-310,50,-20,20,8,60,0,0,50,8,-50,0,0,50,8,10,0,40,50,8,10,0,-40,50,8,120,-10,0,40,9,20,-30,-80,40,9,30,40,-100,30,9,-50,-10,-60,40,9,60,0,-50,40,9,0,40,-70,30,9,-10,40,-120,20,10,0,-30,80,40,10,10,40,100,30,10,60,-20,70,30,10,30,20,50,30,10,40,-40,110,30,10,-60,0,50,40,12,250,-20,0,50,12,130,0,-10,50,12,190,0,0,40,12,310,-10,20,60,12,280,30,-30,30,13,270,-10,-50,30,13,140,-20,-60,20,13,140,30,-90,20,13,190,-20,-60,20,13,180,30,-90,20,13,220,-10,-50,20,14,310,0,60,40,14,160,30,80,20,14,160,-20,60,20,14,210,-20,50,20,14,260,-10,50,30,14,320,-10,110,20,15,240,50,-20,10,15,270,50,-20,10,15,240,50,10,10,15,270,50,10,10,15,290,50,-20,10,15,290,50,10,10,16,350,0,-30,70,16,430,0,10,40,16,490,0,-20,30,16,490,-10,30,30,17,350,0,-70,50,17,460,0,-70,40,17,390,-10,-120,30,17,350,0,-130,30,17,410,0,-60,40,17,450,-10,-120,20,18,350,0,70,50,18,420,-10,110,40,18,450,0,70,40,18,360,0,130,30,18,490,0,100,20,19,320,50,-30,20,19,310,50,10,10,19,340,50,30,10,19,350,50,-30,10,19,310,50,30,10,19,330,50,0,10],[0,-320,20,10,90,0,-410,-10,-20,50,0,-410,-10,50,50,0,-450,40,-40,30,0,-450,40,30,30,0,-470,-50,-50,20,1,-420,0,-110,50,1,-360,0,-110,50,1,-490,0,-110,30,1,-310,-10,-70,60,2,-360,0,100,50,2,-430,0,110,50,2,-300,0,70,60,2,-490,0,110,30,3,-320,60,20,50,3,-440,60,40,20,3,-440,60,-50,20,3,-490,60,-50,10,3,-490,60,40,10,3,-410,60,-20,10,4,-200,10,0,90,4,-100,0,-10,70,4,-300,20,0,90,5,-230,0,-80,70,5,-130,-10,-80,70,5,-310,0,-70,70,5,-140,50,-140,20,5,-190,50,-140,20,5,-250,-50,-140,20,6,-120,0,70,70,6,-250,0,70,70,6,-60,-30,120,40,6,-200,40,130,30,6,-160,-40,130,30,6,-220,-50,140,20,7,-210,60,-20,60,7,-270,60,20,70,7,-220,130,20,30,7,-240,130,-20,30,7,-140,60,30,30,7,-140,60,-30,30,8,10,0,10,70,8,110,0,0,70,8,-70,0,-20,70,8,50,0,-60,70,9,60,0,-70,70,9,-20,10,-90,60,9,10,-50,-120,50,9,20,50,-130,40,9,-70,-30,-120,40,9,100,-40,-130,30,10,30,0,80,60,10,-20,50,120,40,10,120,0,70,70,10,0,-50,120,50,10,30,50,130,40,10,-60,0,70,70,11,-70,60,-50,10,11,-40,60,-50,10,11,-20,60,-30,10,11,-60,60,-20,10,11,-40,60,0,10,11,-60,60,20,10,12,250,0,-10,70,12,150,0,-10,70,12,190,0,60,60,13,180,20,-90,60,13,260,-10,-70,50,13,110,0,-90,50,13,200,-40,-130,30,13,130,50,-140,30,13,170,70,-180,20,14,180,10,80,60,14,270,-10,70,50,14,190,-40,130,30,14,150,50,130,30,14,220,40,130,30,14,130,60,80,20,15,150,60,60,20,15,130,60,-50,10,15,150,60,-20,10,15,240,60,-20,10,15,270,60,-20,10,15,240,60,10,10,16,320,0,-10,70,16,430,0,-60,30,16,490,0,-60,30,16,390,-10,60,20,16,440,-10,60,20,16,490,0,60,20,17,350,0,-80,40,17,440,0,-70,40,17,300,20,-70,40,17,310,-30,-80,30,17,390,-30,-80,20,17,390,30,-80,20,18,360,0,80,40,18,440,0,70,30,18,320,30,70,30,18,410,-30,70,20,18,410,30,70,20,18,330,-40,70,20,19,300,60,-20,10,19,320,60,0,10,19,300,60,20,10,19,320,60,-30,10,19,320,60,20,10],[0,-380,0,30,60,0,-390,0,-40,60,0,-320,0,-10,60,0,-450,-10,40,40,0,-310,-10,60,40,1,-350,0,-150,50,1,-430,0,-140,40,1,-400,-10,-80,20,1,-340,-10,-80,20,1,-480,0,-140,20,1,-400,-30,-170,20,2,-390,0,140,40,2,-440,0,140,40,2,-330,0,140,40,2,-360,-10,80,30,2,-280,-20,140,30,2,-310,-10,80,20,4,-190,10,-30,60,4,-280,0,-20,60,4,-120,0,40,60,4,-230,-10,50,50,4,-110,0,-30,60,5,-230,-20,-150,40,5,-150,-20,-150,40,5,-300,20,-130,30,5,-110,20,-140,40,5,-210,0,-80,40,5,-290,-20,-140,30,6,-210,10,120,40,6,-80,0,120,40,6,-120,20,140,40,6,-260,-20,150,40,6,-180,-20,150,40,6,-110,-30,150,30,7,-230,70,-50,30,7,-160,70,-50,30,7,-200,120,-50,20,7,-250,110,-50,20,7,-200,70,30,10,7,-200,70,60,10,8,-30,0,-10,60,8,90,0,20,60,8,40,0,-50,60,8,20,0,40,60,8,-60,20,50,40,9,0,-30,-130,60,9,40,30,-140,50,9,80,-20,-150,40,9,-80,-20,-150,40,9,-20,40,-150,40,9,40,0,-80,60,10,30,-30,130,60,10,-10,30,110,50,10,120,-30,140,30,10,50,40,140,40,10,130,20,140,40,10,-40,-30,140,30,11,-40,60,40,10,11,40,60,40,10,11,-70,60,10,10,11,-20,60,10,10,11,10,60,10,10,11,60,60,10,10,12,240,0,10,70,12,130,0,0,60,12,180,0,-50,50,12,300,-10,-40,50,12,170,0,60,40,13,150,30,-140,40,13,160,-20,-150,40,13,240,-30,-140,30,13,230,20,-140,30,13,280,-30,-140,30,13,110,-30,-140,30,14,140,30,140,40,14,210,20,130,30,14,290,-20,140,30,14,190,-30,140,30,14,270,20,140,30,14,250,-30,130,30,15,190,60,60,20,15,140,60,70,20,15,120,70,30,10,15,190,70,20,10,15,140,70,10,10,15,160,70,30,10,16,320,0,0,60,16,450,0,0,30,16,400,0,10,30,16,500,0,0,20,16,430,40,30,20,16,380,30,30,30,17,340,-20,-130,30,17,320,20,-130,30,17,370,20,-140,30,17,400,-30,-130,20,17,300,-30,-140,30,17,290,30,-170,20,18,350,20,130,30,18,360,-20,130,30,18,410,-30,120,20,18,450,10,110,10,18,400,20,110,10,18,420,20,130,10,19,310,60,-10,10,19,330,60,10,10,19,330,60,-20,10,19,300,60,10,10,19,350,60,10,10],[0,-360,0,0,30,0,-320,10,0,30,0,-420,0,0,20,1,-430,-90,-260,20,1,-460,-90,-260,20,1,-390,-80,-240,10,1,-360,-80,-230,10,2,-450,-90,260,20,2,-320,-70,220,20,2,-420,-90,250,20,2,-360,-80,230,10,2,-390,-80,240,10,3,-300,70,0,10,3,-300,100,0,10,3,-360,40,0,10,3,-330,40,0,10,3,-300,40,0,10,3,-330,80,0,10,4,-210,10,-10,60,4,-130,-10,0,40,4,-280,0,0,30,4,-80,-10,0,40,4,-280,-60,0,20,4,-250,10,50,30,5,-150,-50,-160,30,5,-190,20,-90,20,5,-150,10,-100,30,5,-200,-60,-170,30,5,-230,10,-80,20,5,-260,-70,-190,20,6,-100,-50,140,40,6,-150,10,110,30,6,-180,-60,170,30,6,-220,10,80,20,6,-60,10,100,30,6,-250,-70,190,20,7,-230,60,0,20,7,-190,40,0,20,7,-270,50,0,10,7,-260,80,-10,10,7,-240,40,40,10,7,-210,40,40,10,8,-50,-20,0,30,8,20,-10,0,30,8,80,-10,0,30,8,-20,10,0,20,8,-10,-40,0,20,8,120,-20,50,20,9,30,-30,-100,40,9,-10,40,-110,40,9,-20,-30,-110,50,9,60,40,-110,40,9,-100,-50,-140,40,9,80,-30,-90,40,10,50,-30,100,40,10,-10,-40,110,50,10,0,40,110,40,10,100,0,90,40,10,50,50,100,30,10,-40,10,100,40,12,270,0,0,50,12,200,0,0,30,12,140,-10,0,30,12,190,-10,40,30,12,190,-10,-40,30,12,130,-20,-50,20,13,140,-20,-70,40,13,210,-10,-60,30,13,100,-40,-100,30,13,110,0,-110,20,14,150,-20,70,30,14,200,-20,60,30,14,120,-40,90,20,14,240,-10,60,10,15,270,40,-30,10,15,260,40,0,10,15,280,40,20,10,15,290,40,-10,10,16,320,0,-10,30,16,320,0,30,20,16,300,0,-50,20,16,360,20,0,10,16,360,0,-20,10,16,350,0,20,10],[0,-320,10,-10,40,0,-390,0,0,30,0,-390,0,60,30,0,-330,0,40,30,0,-410,0,-60,30,0,-430,0,60,30,1,-400,0,-70,30,1,-460,0,-70,20,1,-340,0,-70,20,2,-400,0,70,20,2,-450,0,70,20,2,-350,0,70,20,3,-360,60,-40,10,3,-330,60,-30,10,3,-390,80,-40,10,3,-410,100,-40,10,3,-340,60,30,10,3,-300,60,30,10,4,-190,0,-10,50,4,-100,-10,0,40,4,-280,0,-20,50,4,-190,10,50,30,4,-270,0,50,20,4,-140,10,50,20,5,-110,10,-120,30,5,-190,10,-70,30,5,-160,10,-130,20,5,-140,20,-80,20,5,-120,10,-170,20,5,-110,10,-80,20,6,-60,0,130,40,6,-110,10,130,30,6,-190,10,70,30,6,-160,10,120,20,6,-130,20,80,20,6,-90,10,180,20,8,-30,-10,0,40,8,30,-20,0,40,8,100,-10,0,40,8,-80,-30,0,40,8,120,10,40,30,9,10,50,-150,40,9,-50,0,-140,50,9,20,-50,-150,40,9,70,30,-140,30,9,70,-40,-140,30,9,60,20,-270,20,10,30,40,140,40,10,40,-40,140,40,10,-50,0,140,50,10,90,10,130,30,10,-10,-70,130,30,10,100,-40,130,30,12,260,0,0,50,12,150,0,0,30,12,190,0,-10,30,12,120,10,-50,30,12,150,10,50,20,12,200,0,50,20,13,200,10,-100,30,13,240,10,-230,30,13,110,-10,-130,30,13,150,20,-90,20,13,170,10,-250,20,13,240,10,-150,20,14,210,10,130,30,14,290,0,200,30,14,220,10,230,30,14,170,10,90,20,14,160,10,130,20,14,170,10,240,20,16,320,0,-10,30,16,320,0,30,20,16,300,-20,-40,20,16,440,0,60,10,16,360,20,10,10,16,440,0,-60,10,17,350,0,-170,30,17,300,0,-200,30,17,400,0,-120,30,17,430,-10,-80,20,18,360,0,160,30,18,400,0,120,30,18,430,-10,80,20],[0,-310,10,-10,60,0,-400,0,-10,30,0,-440,-30,70,30,0,-310,10,70,30,0,-440,-10,-80,30,0,-380,40,0,20,1,-360,-20,-150,30,1,-410,-10,-110,30,1,-340,10,-180,30,1,-300,140,-100,20,1,-330,160,-110,20,1,-310,20,-100,20,2,-310,-10,180,40,2,-390,-10,120,30,2,-270,10,220,40,2,-360,0,150,30,2,-300,10,110,20,2,-420,-20,90,30,3,-270,110,80,20,3,-350,60,-10,10,3,-320,60,-10,10,3,-300,60,0,10,3,-350,60,10,10,3,-330,60,10,10,4,-160,0,0,70,4,-260,-10,0,50,4,-80,-10,0,60,4,-310,10,-80,30,4,-190,10,-80,30,4,-190,10,80,30,5,-150,10,-250,50,5,-280,-20,-210,40,5,-290,0,-160,40,5,-210,-10,-220,40,5,-230,10,-150,30,5,-190,10,-110,30,6,-130,-20,250,40,6,-90,10,250,50,6,-190,0,240,50,6,-260,0,210,40,6,-60,0,180,40,6,-130,10,130,20,7,-230,80,-60,20,7,-210,60,30,30,7,-240,90,60,20,7,-260,100,-80,20,7,-210,60,-30,20,7,-270,60,0,10,8,0,-10,0,50,8,70,-10,0,50,8,-70,-30,-10,50,8,-50,30,-10,30,9,20,-30,-210,60,9,-60,10,-250,50,9,0,70,-190,40,9,40,40,-210,60,9,-40,10,-180,40,9,10,-100,-180,30,10,100,0,220,50,10,20,-20,220,60,10,30,60,190,40,10,20,-100,180,30,10,80,-50,190,40,10,-40,-30,170,40,12,250,0,10,50,12,150,0,0,40,12,280,10,-40,30,12,200,-10,-20,30,12,110,-40,-10,30,12,310,10,10,30,13,180,0,-200,50,13,100,-10,-210,50,13,250,0,-190,40,13,90,-60,-180,30,13,130,-40,-160,20,13,110,50,-230,20,14,180,0,200,40,14,290,10,160,40,14,230,0,190,40,14,140,-30,200,30,14,210,0,140,20,14,130,-40,150,20,16,330,10,-10,30,16,310,-10,20,30,16,300,-10,-30,30,16,370,20,0,10,17,310,10,-160,40,17,370,10,-130,30,17,420,10,-120,20,17,450,10,-110,20,18,370,10,130,30,18,330,0,150,30,18,420,10,120,20,18,460,10,100,10],[0,-330,10,10,50,0,-410,0,0,30,0,-300,10,70,30,0,-310,10,-50,30,0,-470,0,40,10,0,-390,40,0,10,1,-340,10,-170,30,1,-410,0,-120,20,1,-380,10,-150,20,1,-430,10,-100,20,1,-290,160,-100,10,1,-380,-20,-150,10,2,-310,10,180,30,2,-350,10,160,30,2,-290,10,140,30,2,-270,20,210,30,2,-290,10,100,20,2,-390,0,130,10,3,-290,120,70,20,3,-290,120,-70,20,3,-270,80,60,20,3,-320,140,-80,10,3,-340,180,-80,10,3,-320,140,80,10,4,-180,0,0,50,4,-120,-10,0,50,4,-260,10,10,50,4,-180,20,-60,40,4,-130,30,80,40,4,-130,30,-80,40,5,-190,10,-240,40,5,-250,10,-220,40,5,-220,10,-140,30,5,-130,10,-170,30,5,-110,10,-270,40,5,-140,30,-100,40,6,-90,10,260,40,6,-180,10,240,40,6,-60,0,210,40,6,-140,30,100,40,6,-90,10,140,30,6,-230,10,220,40,7,-200,80,80,20,7,-200,70,-80,20,7,-260,80,-60,20,7,-260,70,50,20,7,-120,70,80,20,7,-220,100,-80,20,8,-70,-10,10,60,8,60,-20,0,40,8,0,-10,0,40,8,-50,10,-70,30,8,110,-10,0,40,8,-50,10,80,30,9,-10,10,-240,80,9,30,10,-140,30,9,40,-80,-230,30,9,-100,10,-270,40,9,-60,10,-110,30,9,80,20,-200,30,10,30,10,210,100,10,130,0,270,30,10,-40,10,110,20,12,260,0,-10,50,12,140,-10,0,40,12,200,0,0,40,12,240,-10,50,20,12,290,10,40,20,13,140,-10,-270,30,13,200,0,-260,30,13,100,0,-290,30,13,110,-40,-200,30,13,250,-20,-240,30,13,100,0,-200,30,14,190,-20,250,30,14,270,-10,220,30,14,230,-10,240,30,14,320,0,200,20,14,210,-20,150,20,14,170,10,270,30,16,320,0,-10,30,16,320,0,30,20,16,300,-20,-40,20,16,480,0,-60,10,16,480,0,60,10,16,360,20,0,10,17,320,-10,-200,20,17,290,-20,-220,30,17,360,-10,-180,20,17,400,-10,-150,20,17,340,-30,-190,20,17,340,10,-190,20,18,350,-10,180,20,18,390,-10,150,20,18,430,-10,120,20,18,370,-30,170,20,18,330,-30,190,20,18,450,0,100,20],[0,-330,20,0,30,0,-400,10,0,20,0,-370,30,-10,20,0,-330,-40,0,10,0,-430,20,20,10,0,-430,-30,0,10,1,-380,-20,-60,20,1,-340,-20,-70,10,1,-430,-20,-60,10,1,-410,-20,-70,10,1,-450,-20,-60,10,1,-320,-20,-60,10,2,-390,20,60,20,2,-340,20,60,20,2,-430,20,60,20,2,-310,20,60,20,2,-310,0,100,10,2,-480,20,60,10,3,-320,40,0,30,3,-360,40,-10,20,3,-400,40,0,10,4,-150,-30,0,40,4,-230,20,0,40,4,-100,20,0,40,4,-230,-30,0,30,4,-160,20,0,40,4,-280,20,0,40,5,-200,0,-90,30,5,-140,0,-90,20,5,-250,0,-100,20,5,-100,0,-90,20,5,-300,0,-100,10,5,-300,-20,-70,10,6,-210,0,90,30,6,-120,0,90,20,6,-160,0,90,20,6,-80,0,90,20,6,-260,0,100,20,6,-60,40,110,20,7,-240,40,0,30,7,-170,40,0,30,7,-110,40,0,20,7,-70,40,0,20,7,-280,40,0,30,7,-130,40,-30,10,8,-20,20,0,40,8,60,20,0,40,8,-50,-30,0,30,8,20,-30,0,30,8,90,-30,0,30,8,110,20,0,40,9,10,-50,-120,30,9,10,50,-120,30,9,50,-50,-120,30,9,50,50,-120,30,9,-50,-50,-110,20,9,-40,40,-120,20,10,20,-60,120,30,10,10,50,120,30,10,-20,-50,120,30,10,70,40,110,20,10,70,-40,110,20,10,-30,40,110,20,11,-30,40,0,20,11,20,40,0,20,11,70,40,0,20,11,110,40,0,20,11,-60,40,-20,20,12,180,0,0,40,12,250,-20,0,30,12,120,-30,0,30,12,280,30,0,30,12,290,-30,0,30,12,230,20,0,30,13,140,30,-100,10,13,170,30,-110,10,13,100,-40,-110,10,13,120,30,-100,10,13,190,30,-100,10,14,160,30,100,10,14,180,30,100,10,15,270,40,0,20,15,150,40,0,20,15,300,40,0,20,15,240,40,-10,20,15,190,40,0,10,15,210,40,0,10,16,310,-30,0,30,16,360,10,0,20,16,380,-20,0,20,16,330,20,0,20,16,350,-20,0,20,16,410,10,0,10,19,320,40,0,10],[0,-310,10,60,10,0,-450,0,-60,10,0,-420,0,-60,10,0,-290,30,60,10,0,-450,0,60,10,0,-420,0,60,10,1,-340,0,-90,20,1,-390,10,-90,20,1,-320,40,-80,20,1,-350,30,-80,20,1,-420,10,-90,20,1,-320,-20,-80,20,2,-330,10,80,30,2,-390,10,80,20,2,-300,50,80,20,2,-320,-30,80,20,2,-270,90,70,20,2,-420,10,80,20,3,-330,90,60,10,3,-300,90,60,10,3,-270,90,60,10,4,-120,-10,-60,50,4,-110,10,60,50,4,-220,10,-60,60,4,-230,0,60,50,4,-110,0,0,30,4,-140,-80,60,20,5,-220,0,-70,50,5,-110,20,-70,40,5,-140,-30,-80,30,5,-280,10,-80,40,5,-240,60,-80,30,5,-160,40,-80,30,6,-220,0,70,40,6,-110,10,70,40,6,-280,0,80,30,6,-170,30,80,30,6,-120,-60,70,30,6,-230,50,80,30,7,-130,60,-60,10,7,-100,60,-60,10,7,-190,60,60,10,7,-160,60,60,10,7,-130,60,60,10,7,-100,60,60,10,8,0,0,60,50,8,10,10,-60,50,8,-70,0,-60,50,8,30,0,0,30,8,-20,-70,-60,20,8,-70,-80,-60,20,9,10,0,-80,30,9,-20,-80,-130,30,9,-10,60,-130,30,9,-60,-10,-80,30,9,30,-80,-130,30,9,40,70,-130,30,10,20,10,70,30,10,20,90,130,30,10,40,-70,130,30,10,-10,-70,130,30,10,90,-10,70,30,10,-50,-20,70,30,11,0,50,60,20,11,-50,60,-60,10,11,-20,60,-60,10,11,10,60,-60,10,11,40,60,60,10,11,40,50,-60,10,12,200,10,50,40,12,240,-30,0,40,12,250,30,0,30,12,300,20,0,30,12,200,-10,-60,30,12,290,-10,60,20,13,150,0,-70,30,13,230,0,-70,30,13,120,-40,-70,20,13,180,40,-70,20,13,180,-30,-70,20,13,130,40,-70,20,14,240,0,70,30,14,160,0,70,30,14,190,40,70,20,14,290,0,70,20,14,140,-40,70,20,14,190,-30,70,20,15,290,60,0,20,15,250,60,0,20,15,320,60,-10,20,15,220,50,-10,20,15,310,80,20,10,15,160,50,60,10,16,340,-10,0,30,16,300,-60,0,30,16,330,30,0,30,16,340,0,60,20,16,390,0,60,20,16,340,-50,0,20,17,310,-10,-70,10,17,340,0,-70,10,17,310,10,-70,10,17,370,-10,-70,10,18,350,0,70,20,18,320,-20,70,10,18,380,0,70,10,18,320,0,70,10,19,340,50,0,20],[0,-350,10,0,20,0,-310,40,0,10,0,-470,-40,-80,10,0,-440,-40,-80,10,0,-310,-20,80,10,0,-470,-40,80,10,1,-410,-30,-120,30,1,-350,-30,-110,20,1,-460,0,-100,10,1,-450,-40,-150,10,1,-460,0,-140,10,1,-320,80,-160,10,2,-330,-20,110,30,2,-410,-30,110,30,2,-290,-10,170,20,2,-370,-30,110,20,2,-290,-10,110,30,2,-290,80,150,10,3,-300,90,0,30,3,-390,80,0,30,3,-350,90,0,20,3,-270,120,0,20,3,-270,130,60,10,3,-290,130,-60,10,4,-90,20,0,30,4,-180,20,0,30,4,-120,-10,80,30,4,-130,-70,60,20,4,-260,10,-10,20,4,-220,-20,-80,20,5,-200,-20,-110,40,5,-270,-20,-110,40,5,-130,-20,-100,40,5,-270,-10,-180,20,5,-260,-80,-120,20,5,-270,80,-150,20,6,-120,-10,100,40,6,-230,-20,100,40,6,-180,-20,100,40,6,-280,-20,110,30,6,-50,60,180,20,6,-70,-20,100,30,7,-150,90,0,30,7,-220,90,0,30,7,-80,90,0,30,7,-260,90,0,30,7,-240,130,60,20,7,-190,60,-10,20,8,0,-20,80,30,8,-20,-10,-80,30,8,90,-10,80,30,8,50,-10,-80,30,8,-10,20,0,30,8,-50,-20,80,30,9,-20,-20,-100,30,9,30,70,-190,30,9,0,-70,-190,30,9,-60,-20,-110,30,9,50,-20,-100,30,9,-30,60,-190,30,10,20,70,190,30,10,20,-70,190,30,10,-20,-20,100,30,10,40,-20,100,30,10,100,-10,90,30,10,-20,-70,190,30,11,-10,90,0,30,11,60,80,0,30,11,120,80,0,20,11,-50,70,0,30,12,170,-10,-80,30,12,160,-10,80,30,12,240,-10,80,30,12,250,-10,-80,30,12,240,-80,0,20,12,300,0,70,20,13,140,-10,-90,30,13,180,-10,-90,30,13,240,-10,-90,20,13,90,-50,-180,20,13,270,-10,-90,20,13,100,-30,-90,20,14,150,-10,90,30,14,210,-10,90,20,14,250,-10,90,20,14,160,30,150,10,14,290,-10,90,10,14,180,30,150,10,15,260,80,0,20,15,300,80,0,20,15,170,70,0,20,15,220,70,-10,20,15,140,70,-10,20,15,260,80,-30,10,16,310,-80,0,20,16,320,-10,-70,20,16,340,-10,70,20,16,350,-10,-80,20,16,390,0,-70,10,16,380,-10,70,10,17,310,-10,-90,10,17,340,-10,-90,10,17,370,-10,-90,10,18,350,0,90,10,18,320,-10,90,10,19,340,70,-10,20],[0,-330,0,0,30,0,-380,10,0,30,0,-390,0,90,20,0,-420,10,0,20,0,-300,30,0,30,0,-310,0,90,20,1,-380,-10,-100,30,1,-330,0,-100,20,1,-420,0,-100,20,1,-450,-40,-100,10,1,-440,-10,-130,10,1,-440,30,-120,10,2,-380,0,100,20,2,-410,-10,100,20,2,-310,-10,100,10,2,-420,20,110,10,2,-340,-10,100,10,2,-440,-10,130,10,3,-280,80,0,20,3,-320,80,0,10,3,-350,80,0,10,4,-150,10,0,40,4,-250,-10,0,40,4,-100,-10,0,40,4,-80,0,80,30,4,-200,10,0,40,4,-150,0,80,30,5,-90,130,-160,20,5,-120,70,-240,20,5,-250,0,-100,20,5,-200,0,-100,20,5,-130,0,-100,20,5,-150,-130,-160,20,6,-90,70,240,20,6,-60,60,130,20,6,-100,-70,240,20,6,-90,120,160,20,6,-120,-130,160,20,6,-210,-10,100,20,7,-210,90,0,20,7,-70,150,-60,20,7,-160,90,0,20,7,-110,80,0,20,7,-250,70,0,20,7,-130,150,-60,20,8,-10,0,0,40,8,40,0,0,40,8,90,-10,0,30,8,-70,0,-10,40,8,-30,0,80,30,8,-10,0,-80,30,9,-10,80,-140,30,9,0,-110,-150,30,9,60,70,-140,30,9,30,-80,-140,30,9,-40,-60,-140,20,9,-110,-70,-240,20,10,20,-80,140,30,10,40,80,140,30,10,-20,70,140,30,10,10,110,140,30,10,-40,-60,140,20,10,-10,-110,140,20,11,-30,70,0,20,11,-20,150,-60,20,11,10,70,-10,10,11,40,70,0,10,11,70,70,0,10,11,-10,150,60,10,12,160,0,-10,30,12,220,10,0,30,12,290,0,0,30,12,150,0,-80,20,12,260,-70,-10,20,12,210,0,-70,20,13,80,-70,-140,20,13,140,30,-130,10,13,170,30,-140,10,13,110,-50,-130,10,13,120,30,-130,10,13,190,30,-130,10,14,160,30,130,10,14,180,30,130,10,15,290,70,0,20,15,250,70,0,20,15,320,60,0,20,15,220,60,0,20,15,150,70,0,10,16,330,0,0,20,16,310,-70,0,20,16,380,0,0,20,16,340,-60,-10,20,16,420,0,0,10,16,300,0,-70,10,19,330,60,-10,20]],Gx=["*62*MIAAAAMMAB*6*g*93*EAAAAACYAwAAAIARAAAAgAMcAAAAOMABAAAAAwkAAACAOQAAAAAYAQ*84*CYAwAAAIAZAAAAgAMcAAAAOMABAAAAAQgAAACAOQAAAACYAQ*76*CAEAAAAACYAwAAAPj/AwAAwP8/AAAA/P8DAACA/z8AAACw/wEAAACYAQ*76*CAEQAAAICfHwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD4/wEAAACYAw*84*D8AwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD4/wEAAAAw*85*ID/HwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD4/wEAAABw*85*ID/HwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD4/wEAAABQAQ*78*CQAAAID/HwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD4/wEAAAD8Aw*78*CQAAAAD8BwAAAPj/AwAAwP8/AAAA/P8DAACA/z8AAAD4/wEAAAD8AwAAAAAP*72*CQAAAAD8BwAAAPj/AQAAgP8/AAAA+P8DAACA/z8AAADw/wAAAAD8AwAAAIAfAAAAAPAB*70*D8AwAAAPj/AQAAgP8fAAAA+P8BAACA/x8AAADAPwAAAAD4AwAAAIAfAAAAAPABAAAAABsAAAAAsAEAAAAACQ*48*D9HwAAAPj/AQAAgP8fAAAA+P8BAAAA/w8AAADgfwAAAAD8AwAAAIAfAAAAAPABAAAAABsAAAAAsAEAAAAACQ*42*BAAAAMD/PwAAAPz/AwAAwP8/AAAA+P8DAACA/x8AAAD4/wEAAAD8BwAAAIAfAAAAAPABAAAAABsAAAAAsAEAAAAACQ*47*MD/PwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wMAAID9MwAAAIAfAAAAAPABAAAAAB8AAAAA8AE*47*DAAQAAAMD9PwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAADc/wMAAID9MQAAAIAfAAAAAPABAAAAAB8AAAAA8AE*47*DAPwAAAMD/PwAAAPz/AwAAgP8/AAAA/P8DAADA/z8AAAD8/wMAAID9NwAAAIAfAAAAAPABAAAAABsAAAAAk*49*CAPwAAAMD/PwAAAPz/AwAAwP8/AAAA+P8BAADA/z8AAAD8/wMAAID8FwAAAIAfAAAAAP*8*k*55*CABwAAAMD9PwAAAPz/AwAAwP8/AAAA+P8DAADA/z8AAAD8/wMAAID9EwAAAIAf*70*CABwAAAMD/PwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wMAAID9NwAAAAAP*70*BAMQAAAMD/PwAAAPz/AwAAgP8/AAAA/P8DAADA/z8AAAD8/wMAAID9Nw*78*EAAAAMD/PwAAAPz/AwAAgP8/AAAA+P8BAADA/z8AAAD8/wMAAID8Fw*78*EAAAAMD9OwAAAPz/AwAAwP8/AAAA+P8BAADA/z8AAAD8/wMAAID4Ew*83*MD/PwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wMAAID5Mw*83*MD/PwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wMAAID5Mw*68*CAATgAAAA8gAcAAMD/fwAAAPz/AwAAgP8/AAAA+P8DAADA/z8AAAD8/wcAAMD/fwAAAByAAw*60*CAATgAAAA8gAcAAMD/fwAAAPz/AwAAwP8/AAAA+P8BAADA/z8AAAD8/wcAAMD/fwAAAByAAw*60*CAATgAAAA8gAcAAMD/fwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wcAAMD/fwAAAByAAw*60*CAATgAAAA8gAcAAMD/fwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wcAAMD/fwAAAByAAw*75*MD/PwAAAPj/AwAAgP8fAAAA/P8DAADA/z8AAAD8/wMAAIB/Pw*83*MD/PwAAAPz/AwAAwP8/AAAA+P8DAACA/z8AAAD4/wMAAADw*85*MD/PwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wMAAIB5Mw*83*MD9OwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wMAAPC//w*83*ID9GwAAAPj/AwAAgP8fAAAA/P8DAADA/z8AAAD8/wMAAPA//wAAAAIAD*76*MD9OwAAAPz/AwAAwP8/AAAA+P8BAACA/z8AAAD8/wMAAPA//wAAAAIAD*76*MD9OwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wMAAPAv/wAAAAIAD*76*MD5OQAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wMAAIABM*84*MD9OwAAAPz/AwAAgP8/AAAA/P8DAADA/z8AAAD8/wMAAIBhM*85*D+BwAAAPD/AAAAAP8PAAAA+P8DAADA/z8AAAD8/wMAAIDwE*85*D+BwAAAPD/AAAAAP8PAAAA8P8AAAAA/w8AAADg/wAAAADw*86*D2BgAAAOD/AAAAAP4PAAAA4P8AAAAA/g8AAADgfwAAAADw*86*D+BgAAAOD/AAAAAP4PAAAA4P8AAAAA/g8AAADgfwAAAADw*86*D+BgAAAOD/AAAAAP4PAAAA4P8AAAAA/g8AAADgfwAAAADw*87*MAgAAAOB/AAAAAP4PAAAA8P8AAAAA/g8AAADgY*96*gAAAOBwAAAAAF4PAAAA8PcAAAAADg8AAADgY*100*OBwAAAAAF4PAAAA4PcAAAAADg8AAADgY*100*OBgAAAAAF4HAAAA4HcAAAAADgcAAADAY*100*MBgAAAAAF4HAAAA4HcAAAAADgcAAABAI*100*OBwAAAAAF4HAAAA4HcAAAAADgc*106*MBgAAAAAF4HAAAA4HcAAAAADgc*114*FwDAAAAwDcAAAAADAM*115*wDAAAAwD*6*DAM*53*","*185*IAxAAAAwJwzAAAAjBAD*113*MAxAAAAwJwzAAAAjDAD*113*Nw/BwAA4P17AAAA3r8HAADg+Xk*106*N6/BwAA4P37AAAA3r8PAADg+XsAAACMCAM*91*D4AQAAAN7/BwAA4P//AAAA/v8PAADg/f8AAACcHwc*91*D4AQAAAN7/BwAA4P//AAAA/v8PAADg/f8AAADcPwc*91*D4AQAAAN7/BwAA4P3/AAAA3v8PAADg/X8AAADcPwc*91*DwAQAAAN6/BwAA4P//AAAA//8PAADg/XsAAACMHwc*91*D4AQAAAN7/BwAA4P9/AAAA/v8HAADg/X8AAACAHw*92*D4AQAAAN7/BwAA4P9/AAAA/v8HAADg/X8AAADMPwM*91*D4AwAAAP7/BwAA4P9/AAAA/P8HAADg/38AAADevwc*91*D4AQAAAN7/DwAA8P//AAAA//8LAADw/f8AAADevw8AAAAc*85*OD58QAAAN//DwAA4P//AAAA/P8DAADw/f8AAADfvw8AAAAcAAAAAIABAAAAABgAAAAAgAE*62*OD58wAAAP//DwAA4P//AAAA/P8DAADw//8AAADfvw8AAAAcAAAAAIABAAAAABgAAAAAgAE*62*OD58wAAAP//DwAA4P//AAAA/P8DAADw//8AAADfvw8AAAAcAAAAAIABAAAAABgAAAAAgAEAAAAAHAAAAACAAQ*47*OD58wAAAN//DwAA4P9/AAAA/P8DAADw/f8AAADf/w8AAADcBwAAAIABAAAAABgAAAAAgAE*62*OD58QAAAN+/DwAA8P//AAAA//8LAADw/f8AAADf/w8AAADcBwAAAIABAAAAABgAAAAAgAE*62*OD58wAAAN//DwAA4P9/AAAA/P8DAADw/f8AAADf/w8AAADcBwAAAIABAAAAABg*13*G*56*OD58wAAAN//DwAA8P//AAAA//8LAADw/f8AAADf/w8AAADcBw*83*OD58QAAAN//DwAA4P1/AAAA3P8DAADw/f8AAADf/w8AAADABw*83*OD58QAAAN+/DwAA4P9/AAAA/P8DAADw/fsAAACf/w8AAABAB*84*OD58QAAAN//DwAA4P9/AAAA/P8DAADw/f8AAADf/w8AAABAB*84*OD58QAAAN7/DwAA8P//AAAA//8LAADw/f8AAADe/w8AAABAB*84*OD5+QAAAN7/DwAA4P9/AAAA/P8DAADg/f8AAADe/w8AAADABw*77*cgAcAAOD/fwAAAP7/DwAA4P9/AAAA/P8DAADg//8AAAD+/w8AAOBBf*78*cgAcAAOD/fwAAAP7/DwAA4P1/AAAA3P8DAADg//8AAAD+/w8AAOBBf*78*cgAcAAOD/fwAAAP7/DwAA4P9/AAAA/P8DAADg//8AAAD+/w8AAOBBf*78*cgAcAAOD/fwAAAP7/DwAA8P//AAAA//8LAADw//8AAAD+/w8AAODBfw*83*OD/fwAAAP7/DwAA4P1/AAAA3P8DAADg//8AAAD+/w8AAABAB*84*OD5eQAAAN6/DwAA8P3/AAAA3/8LAADw/fsAAACe/w8AAABAB*84*OD5eQAAAN6/DwAA4P1/AAAA3P8DAADg/fsAAACe/w8AAABAB*84*OD5eQAAAN6/DwAA4P1/AAAA3P8DAADg/fsAAAD//x8AAPDH/wE*82*ODxeAAAAN6/DwAA4P17AAAA3L8DAADg/fsAAAD//x8AAPDH/wE*82*ODxeAAAAJ6/DwAA8P//AAAA//8LAADw+fsAAAD//x8AAPDH/wE*82*ODxeQAAAN6/DwAA4P9/AAAA+P8DAADg/fsAAAD//x8AAPDH/wE*82*ODxeQAAAJ6/DwAA4P17AAAA2L8DAADg+fsAAACe/w8AAACAAw*83*ODxeAAAAJ6/DwAA4P17AAAA2L8DAADg+fsAAAAevw8AAABg*85*ODxeAAAAJ6fDwAA4P17AAAA2L8DAADg+fkAAAAe/w8AAABg*85*ODxeAAAAJ6/DwAA4Pn7AAAAmr8PAADg+fsAAACevw8AAABg*85*ODxeAAAAJ6fDwAA4P9/AAAA+P8DAADg+fkAAACevw8AAABg*85*ODxcAAAAJ6fDwAA4P9/AAAA+v8HAADg+fkAAAAevw8AAABg*86*DwAAAAAB6fBwAA4Pl5AAAAmJ8DAADg+XkAAAAe/wcAAADg*80*CgAAAADgAAAAAJ6fBwAA4Pl5AAAAmJ8DAADg+XsAAAAevgcAAADg*93*B6fBwAAwPl5AAAAmJ8DAADg+X8AAAAc/Ac*98*ByPBwAAwPk5AAAAgB8AAADA8X8AAAAYeAM*98*ByOAwAAwPE5AAAAAB8AAADA8T8AAAAAe*100*BiPAwAAgPE5AAAAAB8AAADA8T8AAAAAe*100*BgOAQAAgPEYAAAAGI8BAACA8R8AAAAAe*108*PEYAAAAGI8BAAAA8R8AAAAAe*108*P*8*8AAAAAgAcAAAAAe*108*O*8*4*61*","*449*MAx*6*wHAAAA4H*6*BAI*63*C*36*EAgAAAOBmAAAAAP8OAAAAcO8AAAAAYgQ*62*BC*36*CBAAAAHDmAAAAgPccAAAAOM8BAAAA4QgAAAAAB*56*BC*36*BCAAAADjGAQAAwPM8AAAAHI8DAACA4R*6*Bg*49*BCAAAABCAAQ*31*IABEAAAAByGAwAAwPF4AAAAHg8HAADA8C*6*Bg*49*BG*40*IAAIAAAAA4PBwAA4PBwAAAADg8GAABg8G*6*DwAAAADg*35*Qg*6*BG*40*GAAYAAAAA8PDgAA+PzjAQCAx38eAAAw/MMAAAAADwAAAADg*30*gAAAAQgAE*46*DAAwAAAgAcPHgAAeP7vAQCA//8/AAC4/58BAAAADwAAAABg*29*wwAAAAQgAE*46*DgAgAEAgAcOPgAA/PDgAwDA//8/AAD8//8DAAAADwAAAABg*15*EAAAAMM*7*ww*54*BhAgAMAwAcPPgAA/PDgBwDg//9/AAD8//8HAAAADyAAAABgAAAAAE*8*YGAAAAYM*7*g*55*BxggAMA4AEPeAAAHvCBBwDg////AAD+//8HAEAADyAAAABgAAAAAMAg*6*YGAAAAIE*64*zgAAMA4AEPcAAA/vBhDwDgf///AAD+9/0HAAAAD0AAAAB8AwAAAMAw*6*wG*70*7wAAcA8AAf8AAAf/zjDwDw////AAD///sPADCAH8AAAAD4AQAAAMAx*78*7wAA4A8AAf8AAAf/7PHwDw////AQD///8fADAAH8AAAADwAQ*78*BkAAAA/wAA4A8AAf8AAAD/gBHwD4////AQD///8fADCAH8ABAAD4AQ*78*BkAAAA/wAA4A8AAf8AGAD/gBHgD4////AYD3//8eADCAH8ABAADYAQ*78*BgAAAA/wAA8A8IAf4AGAD/gBHgD4////AYD///8fADCAH8ABAAKYAQQ*77*DgAAAA7wAA8A8IAf4ACA7/hhHgD4////AQD/9/8fADCAH8AAAAKQAQw*77*DgAAAA/wAQ4A8IAf4AGAf/jhHgD4/9//AYD/9/8fADCAH8ABAAIAAAQ*77*DgAAAA/wAQ4A8IQf9gGA//jhHwD4v5//AYD/8fEfAHAAH8AB*84*DgAAAG/wQA4A8I8f/gGA//jhHwD4jx//AYD/8OEfAHAGD8wB*83*DBgwAAH/w4A8A8Acf/gGAf/jhHwD4Bx/+AYB/8OAfAPAHDv4BADAAw*61*CAAwAcAAA4AMABAIAHBh4AAH7w4A8A8Acf/gAAP/jBHwD4Ax/8AQB/8OAfAPAHBv4AAHoA4AcAgAMAHAAAeADAAQAAAQAI*38*CABwAcAAB4AMABAIAHBDwAAH7w4AcA8AcP/AAAP/DBDwDwAx/4AQB/8MAfAPAHBv4AAHoA4AcAgAcAHAAAeADAAQAAAwAc*38*CABwAcAAB4AMABAIAHBhwAAH7wwAcA8AcP/AAAP/DBDwDwAQ/4AQA/8MAPAPAHBvwAAHwAwAcAgAcAHAAAeADAAQAAAwAc*38*CABwAcAAB4AMABAIAHABwAAH7gwAcA4AMP/AAAP/CADwDwAQ/wAAA/8MAPAPAHAPwAAHgAwAEAgAMAHAAAeADAAQAAAwAc*47*wAMABAIAHABwAAH7wwAcA4AMP/AAAH/CBDwDwAQ/4AAA/8MAPAOAHBPwAAHgAwAEAgAMAHAAAEAC*56*gAIAAAAAHABwAAHxg4AcA4AcPfAAAHvCADwDgAw/8AAB+4OAPAOAHAH4AADQAwAI*76*GAAQAAHzg4AMA4AcPfgAAPvDABwDgBw/+AAB+8OAHAOACBnQAAAwAAAI*82*HhgYAMAwAcOfgAAfvDgBwDgBw9+AAAe4IAHAMAAAHAAAAgAAAI*82*FhgAAEAwAcPPgAAfPDgBwDgAw94AAAc8IAHAMAABj*91*BgAgAEAwAMOOAAAPPDAAwDAAw98AAAc4IAHAMABADg*90*BBAgAEAgAMOPAAAPPDAAwDAhx8+AAA84IADAIABBDg*97*gAMGHAAAePjhAwDAjz8+AAA88MADAIABABgAABAAAAE*89*gAMOHAAAePjDAQCAjx8/AAA4+MEDAIADBBgAABAAg*93*MfDAAAePjBAQCAlz89AAB4+MEBAAADBhw*91*BgAAAAAIYfDAAAcPjhAAAAjx8fAABw+MEBAAADDww*99*YfBAAAcPjhAAAAn58PAABw+OEAAAADDgw*99*QPBgAA4PjhAAAAn58PAABw8OEAAAAGBAQ*100*JAAAA4PBgAAAAHp8PAADg8GAAAAAGAAY*105*wABwAAAAHo8HAADg8XAAAAAEAAI*105*wABwAAAAPo0HAADAYTg*113*gAAQAAAAPMADAADAQTg*113*gAEQAAAAOMADAACAAR*122*GIABAACAARg*121*EI*7*Qg*121*II*7*wg*131*Q*185*","*333*BE*123*QCAAAAwH*123*OIEAAAAcM4AAAAAY*116*OEIAAAAOI4BAAAAYQg*113*gOAQAAAAGA4DAACAYB*6*Bg*106*wOAgAAAADg4HAABA4G*6*Bg*101*GAAAAYPBgAAAABg8OAABg8G*6*Dg*49*GBAAAACB*44*OAAAAcPDhAAAAhx8OAABw8OAAAAACDg*34*BAQAAABAQ*6*GB*50*GAAAAcP7nAACA9/8eAAB4/u8BAAABDgg*19*QAAAAAQG*6*BAYAAABAY*58*GAAAAeP7uAQCA//8/AAD4//8DAIAADh*11*EAg*6*wGAAAAwG*6*BAIAAAAgg*6*C*51*GAAAAGPCAAwDA//8/AAD8//8DAMAALjAAAAAMAwAAAMAw*6*wDAAAA4C*7*g4AAAAgw*58*OAAAADPAAAwDA//9/AAD+//8HAMDAP3AAAAAcAwAAAMAw*6*oHAAAAIE*7*gwAAAAgQ*55*QAAPAAAADPAABwDg//9/AAD+//8HAGDAP2AAAAAYBwAAAOBQ*6*YEAAAAYE*7*gw*55*Bg*7*PAAAA5vjxBgDg//9/AAD++/8HAGDAX0AAAAAGBgAAAGBg*6*YGAAAAcM*8*g*55*BgAAAAQAAPYAAAdv7nBwDw////AAD///8PAHDgbsAAAAAOBgAAAHDg*6*UOAAAAEI*7*Qg*55*BgAAAAYAAPQAAAB/YODgDw////AAD///8fADDAfsAAAAAPDwAAAHCg*6*MIAAAAMI*64*DgAAAAIAAPwAAAB/gBDgD4////AYD3//8cADjg98ABAAALDAAAADD*7*MM*70*DgAAAAMAAPwAAAA/gDHAC4///fAYD7//8dADjg1oABAAAHDAAAAGD*7*IE*70*DwAAAAEAAPgACAA/ABHAD4////AYD7//89ABhg5oABAAAGDgAAAGBg*78*DwAAAAMAAPwAGA4/DxHAD4////A8D///8/ABjgZoADAAAGBg*84*DwAAAAOAEPyAGAe/7nHQD8////A8D///8/ABzAZoAD*89*BjwAAEA+AMP+AGAP/7PPwD8////A8D9//87AJwBIJAD*81*IAAADAAABzggAcA+AMP+AHAf/DAPwD8//+/A8D///8/ANwBAHgDAAgAAAM*68*MAAAHAOABAHgAAB7ggA8A+AEP+AHAH/DAPwD8////A8D///8/APwBAPgDAB4AgAcA4AEAcAAABAAAAg*53*eAAAHAOABAHAAAB9ggA8A+AEP+AHAH/AAPwD8/+//A8D/5/4/APwBAPgDAB4AgAcA4AEAcAAADAAAAw*53*eAAAHAOABAHAAAB/ggA8A+AEP8AHA//DwPwD8f+//A8D/4/w/AOwBAHgDAB4AAAcA4AEAcAAADAAAAw*53*eAAAHAOABAHAAAB9gAA8A+AEP8AHAf/DgPwD8P8//A8D/Yfg/AOwBAHADAB4AAAcA4AEAcAAADAAAAw*53*MAAADAOABAHAAAB9ggA8A+AEP8AHAL/BAPwD8H4//A8D9YPA/AOgBAHgDAB4AAAcAwAAAM*68*MABADgAAB8AgB8A+AEO+AHAC/AAPwD8Bw7+A8A9YMA7AMgBADgDAAgAAAE*74*IAAABAAAB9ggA8A+AEP+AGAe/DgPwD8Aw/8A8AZYIA7AAgAABAB*89*DsAgA0AuAMG3AGAe+DgHQC4AQ7YA4ADYAA4*7*B*90*MAgAwAOAMO3AGAc/DgHAA4AA/AAYADYAAY*98*MAAAwAcAAGwAGAB+AAHAA4AA7AAYADYAAc*98*YAAAwAcAAG4ACAR/AgHgB4gB/AAQADYAAM*98*YAAAYAcAQG4gAA5/hxDgBwgD/gAAAD4AAM*98*YAAAYAYAQOYgAAx/hjDgBwgB/gAAAG+AEM*98*QAAAIA4AAfcAAATvghBwBggD9gAAAG+AEGAAAABg*92*xgAAMAwIAfcAAADvgBBwDggB9wAAAE+AEGAAAADw*92*gAAAEAwAEfMAAAHPgBBwDAgB9wAAAM+AECAAAADg*96*EAgAEPOAAAHPiBAwDAgR84AAAI8AEB*104*gAEJGAAAOPCAAQCAAR8YAAAI8AAB*106*MADAAAOADAAQCAAw8cAAAQ8I*108*IADAAAcADgAAAAAwAcAAAgQ*109*YABgAAYABgAAAABgAGAAAAQ*109*gAAgAAwAAwAAAADAAD*117*QAAgAE4AAAAGAAD*122*MYAAAAMIAB*122*YEAAAA4G*124*wDAAAAwD*132*k*61*","*311*BCAAAAERAAg*10*KEAB*107*BCAAAAFRAAg*10*KEAD*18*B*8*J*79*BGAAAAHzAAwAAgAMYAAAAKMAB*18*B*8*JAAAAAO*73*BCAAAADjAAwAAgAMYAAAAKIAB*18*B*8*PAAAAAO*73*BCAAAADjAAQAAgAMY*6*Q*19*B*8*PAAAAAG*79*DiAAQAAgAMc*6*Q*19*B*8*OAAAAAG*79*DjAAQAAgAMc*6*YAAAAAY*13*B*8*GAAAAAG*79*DjAAQAAgAdcAAAAAIYAAAAAQ*13*Bg*6*QGAAAAAG*60*gAAAAAg*12*DjAAQAAoAfcAAAAEIQ*13*BAAAAEBg*6*QOAAAAAG*8*Y*50*BgAAAAAgAEAAAACBAAAADjAAQAAsAfcAAAAMsY*13*BAAAAGBg*6*QOAgAAAO*6*gAYAAAAAC*44*RgAAAAQgAEAAAADHAAAAHjAAwAA8AfeAAAAO8YNAAAAY*7*BAAAAGDgYAAAAAwPBgAAAO*6*wC4AAAAAC*44*RgAAAA4oAEAAAADHAAAAHjAAwAA8AfeAAAAesYNAAAAY*7*BgAAAGDgYAAAAAwPBgAAAOgBAAAAwD4AAAAADAM*42*RgAAACQoAEAAAADHAAAAHjgAwAA8AfeAAAAesYNAAAAQ*7*BgAAAGDgYAAAAAwPBgAAAO*6*wDYAAAAADAM*42*RgAAACQoAEAAAALHAAAAHjgAwAAsAfeAAAAeuYNAAAAQ*7*BgAAAGDgYAAAAAwOBgAAAO*6*wCYAAAAACAI*42*RgAAADAsAEAAAAPDAAAAHjgAQAAsAfeAAAAeOYBAAAAY*7*BgAAAEDgYAAAAAQOBgAAAO*6*gAYAAAAAC*45*gAAADAsAEAAAANCwAAAHjgAQAAoGfeAAAAeO4BAAAA4*7*BgAAAEDg*6*QPAgAAAO*8*Y*51*gAAADAM*6*PCwAAAHjgAQAAoAfeAAAAeOYBAAAAY*7*BgAAAEDg*6*QPAAAAAO*8*Y*55*DAc*6*PCwAAAHjgAQAAoAfeAAAAeOYBAAAAYwwAAAAABgAAAADg*6*QOAAAAAO*8*Y*55*DAc*6*PDwAAAHjgAQAAgAceAAAAeOYBAAAAYwwAAAAABgAAAADg*7*OAAAAAO*8*Y*55*DAMQAAAAAfCwAAAHrgBQAAgEceAAAAeO4BAAAA4gAAAAACBgAAAADg*7*OAAAAAO*8*Q*55*DAMQAAACAcywAAAHrgDQAAgAceAAAAcOYBAAAgYEAAAAADBgwAAADg*7*PAAAAAO*8*Q*55*DDMQwAADAcywAAAHvgDQAAgA8eAAAA8OYBAAAAQ*6*DBgwAADDgw*6*OAAAAAG*8*Q*48*QAIAAAADDMRwAADAcywEAAHvgCQAAgA8eAAAA8OYBAAAAQ*6*DBhwAADDgwAEAAAMOCAAAAG*8*Q*39*CAAwAcAAA4AMABAIDDORwAADgcywEAAHvgGQAAgE8eAAAA8O4BAAAAYAAAAIADBhwAADjgwAEAgAMOHAAAOGDAAQ*44*CAAwAcAAA4AMABAIDDORwAADgcwwEAAHPgGQAAAA8eAAAA8OYBAAAAYAAAAIADBhwAADjgwAEAgAMOHAAAOGDAAQ*44*CAAwAcAAA4AMABAIDDORwAADgcwwEAAHPgGQAAAA8eAAAA8OY*10*IADBhwAADhgwAEAgAMOHAAAOGDAAQ*44*CAAwAcAAA4AMABAIDDORwAADgcwwEAAHPgGAAAAA8eAAAA8OY*12*DBhgAADhgwAEAgAMOHAAAOGDAAQ*53*QAIAAAADDORwAADAcwwEAAHPgCAAAAA8OAAAA8OYAAAAAY*6*DBgwAADBgwAEAAAMOCAAAAG*64*DDOQgAADAYwwAAAHPgCAAAAA8OAAAA8OYAAAAAY*6*DBgwAADBgw*6*GAAAAAG*64*DAOQAAACAYwwAAAHLgDAAAAA8OAAAA8OYAAABAACAAAAADBgwAAABg*7*GAAAAAG*64*CAOQAAAAAYAwAAAGDg*6*8OAAAA8OQAAABAACAAAAAEBgIAAABg*7*GAAAAAG*64*CAOQAAAAAYAQAAAGDg*6*8OAAAA8OYAAADAQGQAAAAEBgIAAABg*7*G*70*CAOQAAAAAYAQAAAGBg*6*8OAAAA4OYAAABAYCQAAAAEBgIAAABg*7*G*70*CAMQAAAAAYAQAAAGBg*6*8OAAAA4OQAAABAACAAAAAEAAIAAABg*7*G*70*CAFwAAAAAYAQAAAGBg*6*8OAAAA4PQ*19*Bg*7*G*64*QAAAAACAFwAAAAAYAQAAAGB*7*4OAAAA4PQ*19*Bg*7*G*64*YAAAAACAHwAAAAAIAQAAAGB*7*4OAAAA8PYAAAAAY*13*Dg*7*O*64*4AAAAACAHw*11*EB*7*4GAAAA4GQ*19*Dg*7*P*64*4AAAAACAHg*20*4GAAAA4GQ*19*Bg*7*O*64*4*7*Hg*20*4GAAAA4GQ*19*Bg*7*O*64*4*7*Bg*20*4GAAAA4GQ*19*Bg*7*G*72*Bg*20*4GAAAA4G*20*Bg*86*B*15*YGAAAA4G*20*Bg*102*QGAAAAwG*124*QCAAAAwC*124*QCAAAAQC*124*QAAAAAQC*130*QC*130*QC*194*","*319*E*14*k*13*Cw*99*CBEAAAAgEgSAAAAAB0AAAAABQIAAAAACw*99*CDEAAAAgEwSAAAAIB8AAAAA5R4AAAAACw*99*CDAAAAAgGceAAAAcM8AAAAA5R4AAAAACg*99*CD*6*GceAAAAMM8AAAAA5Qw*114*GceAAAAcM4AAAAAYQw*108*GAAAAAGIMAAAAsO4AAAAAY*22*E*78*B*8*GAAAAAOIMAAAAoO4AAAAAY*7*B*14*E*78*Dg*7*OAAAAAPIMAAAA8O8AAAAA4g*6*BgAAAAB*8*E*64*Q*7*BAAAAADg*7*OAAAAAPIMAAAA8O8AAAAA8g*6*BgAAAAB*8*GAAAAAE*58*Q*7*BAAAAAB*8*OAAAAAPYMAAAA8O8AAAAA8g*6*DgAAAABg*7*GAAAAAE*58*Q*7*BAAAAABg*7*PAAAAAPcMAAAA8O8AAAAA8gwAAAAADgAAAABg*7*GAAAAAG*58*Y*7*BgAAAAB*8*PAAAAAPcOAAAA8O8AAAAA9gwAAAAADgAAAABg*7*GAAAAAG*58*Y*7*BgAAAAB*8*OAAAAAPcOAAAA8O8AAAAA9gwAAAAABgAAAARg*7*GAAAAAG*37*gAAAAY*8*g*6*Y*7*BgAAAAB*8*OAAAAAPcOAAAA8O8AAAAA9gwAAAAABgAAAARg*7*GAAAAAG*14*CAI*14*QAAAAAwAAAAYABAAAAABgAEAAAAYAAAAEAABgAAAABg*7*OAAAAAPYOAAAA/+8OAAAA9gQAAAAABgAAAAZg*7*GAAAAAG*9*EAAAACAMAAACAM*8*wAAAAAwAAAAYABCAAAABgAEAAAAYAAAAEAABgAAAABg*7*OAAAAAPYOAACA8e8QAAAA9gQAAAAADgAAAA5gAAAAQAAGAAAAAGB*8*GAAAADAMAAACAM*8*wAAAIAwAAAAYABjAAAABgAEAAAAYAAAAOAABmAAAAZg*7*OAAAAAPYOBAAA8O9AAAAA9gwEAAAADgAAAA5gAAYAwAAGAAAAAGBAAAAABgAGAAAADAMAAADAM*6*IAwAAAMAwAAAAYAhjAAAABgAGAAAAYAAAAOAABmAAAAZgAAQAACCOAAAAAP4OBAAA8O9AAAAA9w4AAAAADgAAAA5gAAYAQAAGIAAAIGBAAAAABgAGAABADAMAAADAM*6*IAwAAAMAwAAAAYAxjAAAABgAGAAAAYAAAAOAABmAAAAZgEAYAAAAOAQAAAP4OBAAA8O9AAAAA9gYEAAAIBgEAAA5gAAYAwAAGYAAAYGBAAAAABgAGAABADGMAAADAM*6*IAwAAAMAwAAAAYAxjAAAABgAGAAAAYAAAAOAABmEAAIZhMAYAAAgOAQAAAP4OBAAA8O9AAAAA9gYAAAAYBgEAAI5gEAYAQAAGIAAAYEBAAAAABgAGAABADAMAAADAM*6*IAwAAAMAwAAAAYAhiAAAABgAGAACAYAAAAOAIBmMAAMZhMAYAAAgOAQAAAP4OBAAA4O9AAAAA9gYAAAAIBgMAAM5hMAYAQAgGIQAAIEBAAAAABgAGAAAADAMAAADAM*8*wAAAIAwAAAAYAhiAAAADgAGAADAYDAAAGAcBmMAAMZgMAQAAAgOAwAAAPYOBAAA7O9GAAAA9gYEAAAMBgMAAM5hMAYAQAwGAwAAoABgAAAABgAGAAAADAMAAACAM*8*wAAAIAwAAAA4AFyAAAAHgAHAADAYDAAAGAcBmcAAMZgMAAAAAwOAwAAAPYOAACA4+8cAAAA5gYAAAAMBgMAAMZhcAYAABwGBwAAwAFwAAAAHgAHAAAADAMAAACAM*8*QAAAIAwAAAA4AFwAAAAHgAHAADAYDAAAEAcBmcAAMBgMAAAAAwOAwAAAPYGBABA4O9AAAAA5AQEAAAMBgMAAMZhcAIAABwGBwAAwAFwAAAAHAAHAAAACAMAAACAM*14*wAAAA4AFwAAAAHgAHAADAYDAAAEAcBgcAAMBgMAAAAAwOAwAAAPYGAAAA4O8AAAAA5AQAAAAMBAMAAMZhcAAAABwGBwAAwAFwAAAAHAAHAAAACAMAAACAM*14*gAAAAwAFwAAAAHgAHAADAQDAAAAAcBgcAAMBgM*6*OAAAAAPYGAAAA4G8AAAAA5*6*MBAMAAMRhcAAAABwGBwAAwAFwAAAAHAAHAAAACAIAAAC*21*Q*13*DAQDAAAAAcBgMAAMBgM*6*GAAAAAPYGAAAA4G8AAAAA5*6*MBAMAAMRhMAAAAAwEAwAAg*15*C*41*CAQ*6*IBgMAAIBAM*6*GAAAAAPYGAAAA8O8AAAAA5*6*IBAMAAMBAMAAAAAgEAQ*62*Q*6*IBgAAAIBAM*6*GAAAAAPYGAAAA4O8AAACA5BAAAAAIBAEAAIBAE*6*E*72*BgAAAAB*8*GAAAAAOYGAAAA4G8AAACA5BAAAAAIBAEAAAB*81*BAAAAAB*8*GAAAAAOYGAAAA4G8AAACAYTAAAAAIBAEAAAB*81*BAAAAAB*8*GAAAAAOYGAAAA4G8AAACAYBAAAAAIAAEAAAB*81*B*14*GAAAAAOYGAAAA4G8AAACAYBAAAAAIAAE*85*BAAAAABg*7*GAAAAAOQGAAAA4G4AAAAAY*7*BAAAAAB*81*BgAAAABg*7*GAAAAAOQGAAAAwG4AAAAAY*7*BgAAAABg*80*DgAAAABg*7*GAAAAAOQGAAAAwG4AAAAAY*7*BgAAAADg*7*G*72*DwAAAABg*7*EAAAAAGQCAAAAwG4AAAAAY*7*BgAAAADg*7*G*72*DgAAAABg*13*GQCAAAAwC4AAAAAY*7*BgAAAADg*7*G*72*DgAAAABg*13*G*6*wCYAAAAAY*7*BgAAAADg*7*O*72*DgAAAABg*13*G*6*wCYAAAAAY*7*BgAAAABg*86*Bg*13*G*6*wCY*13*BgAAAABg*86*Bg*13*G*6*QCY*13*Bg*107*G*6*QAY*122*E*6*QAY*122*E*8*Y*122*E*8*Q*131*Q*131*Q*131*Q*61*"];function pl(n){let t=kx[n.f.family*4+n.rank-1],e=[];for(let i=0;i<t.length;i+=5)e.push({cell:t[i],x:t[i+1]/1e3,y:t[i+2]/1e3,z:t[i+3]/1e3,r:t[i+4]/1e3});return e}function bd(n){if(n.rank<3)return pl(n);let t=atob(Gx[n.f.family*2+n.rank-3].replace(/\*(\d+)\*/g,(i,s)=>"A".repeat(s))),e=[];for(let i=0;i<936*44;i++)t.charCodeAt(i>>3)>>(i&7)&1&&e.push({x:(Math.floor(i/792)-26)*.02+.01,y:(Math.floor(i%792/44)-9)*.02+.01,z:(i%44-22)*.02+.01,r:.0125});return e}var{clamp:wd}=Ve,Pe=(n,t,e)=>new z(n,t,e),Mh=n=>/^[4-6]-/.test(n),qr=.25,Vx=4.6,Hx=2.1,Wx=.28,Td=.22,Xx=1.15,Yx=1.5;function vh(n,t){let e=n.f.family===1?n.f.arm/.98:1;return t.map(i=>({cell:i.cell,at:Pe(i.x,i.y,i.z*e),r:i.r}))}var Ed=(n,t)=>n.reduce((e,i)=>e+i.r**3,0)*4.2*t**3,Ce=new Zt,Cd=Pe(),ml=Pe(),Rd=Pe(),vi=Pe(),Pd=Pe(),Vn=Pe(),Al=Pe(),pn=Pe(),as=Pe(),ki=Pe(),qx=Pe(),vl=Pe();function Rn(n,t){let{u:e,g:i}=n,s=e.length;return n.now.copy(yl(i,t-e.die)).multiplyScalar(s).applyQuaternion(n.rot).add(n.base).addScaledVector(n.way,t-e.die),n.q.copy(n.rot).multiply(i.q),n.now}var Qx=(n,t,e)=>e.copy(t.at).sub(n.g.center).multiplyScalar(n.u.length).applyQuaternion(n.q).add(n.now);function _l(n,t,e,i){Rn(n,t-.02),Cd.copy(n.now),Ce.copy(n.q).invert(),Rn(n,t),e.subVectors(n.now,Cd).divideScalar(.02),Ce.premultiply(n.q),Ce.w<0&&Ce.set(-Ce.x,-Ce.y,-Ce.z,-Ce.w),i.set(Ce.x,Ce.y,Ce.z).multiplyScalar(2/.02)}var ls=Pe(),gl=[];function Bd(n,t,e,i,s,r){let o=0;ls.setScalar(0),r.at.setScalar(0),Ce.copy(e).invert();let a=0,l=0;gl.length=0,ki.subVectors(n.now,s).applyQuaternion(Ce);for(let c of t){let h=ki.x-c.at.x*i,u=ki.y-c.at.y*i,d=ki.z-c.at.z*i,p=n.reach+c.r*i;h*h+u*u+d*d<p*p&&gl.push(c)}if(!gl.length)return 0;for(let c of n.balls){Qx(n,c,ki).sub(s).applyQuaternion(Ce);let h=c.r*n.u.length,u=0;for(let d of gl){let p=ki.x-d.at.x*i,A=ki.y-d.at.y*i,g=ki.z-d.at.z*i,f=h+d.r*i,m=p*p+A*A+g*g;if(m>=f*f)continue;let y=Math.sqrt(m)||1e-6,M=f-y,v=M/y;o=Math.max(o,M),u=Math.max(u,M),a+=M,ls.x+=p*v,ls.y+=A*v,ls.z+=g*v;let S=M*(d.r*i-M*.5)/y;r.at.x+=d.at.x*i*M+p*S,r.at.y+=d.at.y*i*M+A*S,r.at.z+=d.at.z*i*M+g*S}u>h&&l++}return r.buried=l/n.balls.length,o?(ls.lengthSq()<1e-8&&ls.set(0,1,0),r.n.copy(ls).normalize().applyQuaternion(e),r.at.divideScalar(a).applyQuaternion(e).add(s),o):0}var Dd=(n,t,e)=>Bd(n,t.balls,t.q,t.u.length,qx.copy(t.g.center).multiplyScalar(-t.u.length).applyQuaternion(t.q).add(t.now),e),Id=(n,t,e,i)=>Bd(n,e,t.rot,t.length,t.pos,i),Ld=(n,t)=>n+Math.max(n*Wx,Math.min(6,t*.8)),Zx=Pe(),xl=Pe();function yh(n,t,e,i,s){let{u:r,g:o}=n;vl.subVectors(i,n.now),vi.crossVectors(vl,e).multiplyScalar(n.mass/n.inertia).clampLength(0,Xx),_l(n,t,Zx,xl),s?vi.copy(xl).multiplyScalar(.4):vi.add(xl).clampLength(0,Math.max(Yx,xl.length())),n.last=t,Ce.copy(n.rot).invert();let a=vi.clone().applyQuaternion(Ce),l=a.length();(o.hits??=[]).push({at:t-r.die,dv:e.clone().applyQuaternion(Ce).divideScalar(r.length),axis:a.normalize(),rate:l,q:o.q.clone()})}function Nd(n,{until:t,hit:e}){n.crashes=[];let i=[],s=[...n.kills].sort((_,x)=>_.die-x.die),r=n.ships.filter(_=>_.rank),o=new Set,a=new Map,l=new Map,c=new Map,h={n:Pe(),at:Pe()},u=new Map(r.map(_=>[_,vh(_,bd(_))])),d=new Map([...u].map(([_,x])=>[_,Math.max(...x.map(b=>b.at.length()+b.r))*_.length])),p=new Map(r.map(_=>[_,Ed(vh(_,pl(_)),_.length)])),A=0;function g(_){if(_.breakup.core||_.breach)return;Re(_,_.die);let x=vh(_,pl(_)),b=_.rot.clone(),C=_.pos.clone(),w=(_.wake??_.vel).clone();for(let R of _.knocks??[])w.add(R.push);for(let R of _.breakup.parts){let I=x.filter(k=>_.breakup.cells[k.cell]===R);if(!I.length)continue;let U=Math.max(...I.map(k=>k.at.distanceTo(R.center)+k.r))*_.length;if(U<Hx)continue;let L=Ed(I,_.length);i.push({id:A++,u:_,g:R,rot:b,base:C,way:w,balls:I,reach:U,mass:L,inertia:L*(U*.58)**2,big:U>=Vx,last:0,now:Pe(),q:new Zt})}}let f=s[0]?.die??1/0;for(let _=Math.ceil(f/qr)*qr;_<t;_+=qr){for(;s.length&&s[0].die<=_;)g(s.shift());for(let x of i)Rn(x,_);for(let x=0;x<i.length;x++){let b=i[x],C=_-b.u.die;if(!(!b.big||C<b.g.start+.7))for(let w=0;w<x;w++){let R=i[w];if(!R.big)continue;let I=b.now.x-R.now.x,U=b.now.y-R.now.y,L=b.now.z-R.now.z,k=b.reach+R.reach;if(I*I+U*U+L*L>k*k){b.u===R.u&&o.add(b.id*4096+R.id);continue}if(_-R.u.die<R.g.start+.7)continue;let X=b.id*4096+R.id,V=Dd(b,R,h);if(b.u===R.u&&!o.has(X)){V||o.add(X);continue}V&&M(b,R,_,V)}}for(let x of r){if(_<x.arrive+1||_>=x.die||_>=x.depart)continue;let b=!1;for(let C of i){if(_-C.u.die<C.g.start+.7||(b||(Re(x,_),b=!0),!C.big&&x.rank<2))continue;let w=C.reach+d.get(x);if(C.now.distanceToSquared(x.pos)>w*w)continue;let R="s"+C.id+"/"+x.id,I=Id(C,x,u.get(x),h);if(!I){l.delete(R);continue}v(C,x,_,R,I)}}}function m(_,x){if(x(_-qr))return x(_),_;let b=_-qr,C=_;for(let w=0;w<5;w++){let R=(b+C)/2;x(R)?C=R:b=R}return x(C),C}function y(_,x,b){let C=m(_,b);return C>=x?C:b(x)?x:null}function M(_,x,b,C){let w=Math.max(_.u.die+_.g.start+.05,x.u.die+x.g.start+.05,_.last+.03,x.last+.03),R=y(b,w,L=>(Rn(_,L),Rn(x,L),Dd(_,x,h)>0));if(R===null){Rn(_,b),Rn(x,b);return}pn.copy(h.n),_l(_,R,Vn,vi),Vn.add(as.crossVectors(vi,ml.subVectors(h.at,_.now))),_l(x,R,Al,Pd),Al.add(as.crossVectors(Pd,Rd.subVectors(h.at,x.now))),Vn.sub(Al);let I=-Vn.dot(pn),U=Ld(I,C);if(U>.12){let L=U/(1/_.mass+1/x.mass+vl.crossVectors(ml,pn).lengthSq()/_.inertia+vi.crossVectors(Rd,pn).lengthSq()/x.inertia);as.copy(Vn).addScaledVector(pn,I).clampLength(0,U).multiplyScalar(-Td);let k=pn.clone().add(as.divideScalar(U)).multiplyScalar(L);yh(_,R,k.clone().divideScalar(_.mass),h.at),yh(x,R,k.clone().divideScalar(-x.mass),h.at);let X=Math.min(_.reach,x.reach),V=_.id*4096+x.id,tt=(a.get(V)??0)<=R;a.set(V,R+.9),tt&&I>.5&&n.crashes.push({t:R,at:h.at.clone(),normal:pn.clone(),drift:Al.clone().addScaledVector(Vn,.5),a:_.u,b:x.u,partA:_.g,partB:x.g,size:X,closing:I,power:wd(.16+I*.07+X*.006,.16,1)})}Rn(_,b),Rn(x,b)}function v(_,x,b,C,w){let R=Math.max(_.u.die+_.g.start+.05,x.arrive+1,_.last+.03),I=y(b,R,B=>(Rn(_,B),Re(x,B),Id(_,x,u.get(x),h)>0));if(I===null){Rn(_,b),Re(x,b);return}pn.copy(h.n);let U=l.get(C);if(U)h.buried>.6&&pn.copy(U).applyQuaternion(x.rot);else{Ce.copy(x.rot).invert();let B=_.now.clone().sub(x.pos).applyQuaternion(Ce);B.x-=wd(B.x,-.4*x.length,.4*x.length),B.lengthSq()<.01&&B.set(0,1,0),l.set(C,B.normalize())}_l(_,I,Vn,vi),Vn.add(as.crossVectors(vi,ml.subVectors(h.at,_.now))),Vn.sub(x.vel);let L=c.get(C),k=L&&I-L.t<4?L.count+1:1,X=k>4;c.set(C,{t:I,count:k});let V=-Vn.dot(pn),tt=p.get(x),P=X&&h.buried<=.6?V+Math.min(1.5,w*.4):Ld(V,w);if(P>.12){let B=P/(1/_.mass+1/tt+vl.crossVectors(ml,pn).lengthSq()/_.inertia);as.copy(Vn).addScaledVector(pn,V).clampLength(0,P).multiplyScalar(-Td);let G=pn.clone().add(as.divideScalar(P)).multiplyScalar(B);yh(_,I,G.clone().divideScalar(_.mass),h.at,X);let J=(a.get(C)??0)<=I;a.set(C,I+1.4);for(let et of e(x,_,I,{contact:h.at.clone(),push:G.divideScalar(-tt),closing:V,fresh:J&&V>.5,share:_.mass/tt}))s.includes(et)||s.push(et),s.sort((q,it)=>q.die-it.die)}Rn(_,b),Re(x,b)}let S=new Map;n.crashes=n.crashes.sort((_,x)=>x.power-_.power).filter(_=>{let x=S.get(_.a)??[];return S.set(_.a,x),x.every(b=>Math.abs(b-_.t)>.08)&&!!x.push(_.t)}).sort((_,x)=>_.t-x.t)}var{clamp:hs}=Ve,Hn=(n,t,e)=>new z(n,t,e),Fd=Hn(),wh=Hn(),zd=Hn(),kd=Hn(),Zr=Hn();function Jr(n,t,e,i=Zr){return Re(n,e),Re(t,e),Md(n,n.pos,Fd.set(1,0,0).applyQuaternion(n.rot),wh.set(0,1,0).applyQuaternion(n.rot),t,t.pos,zd.set(1,0,0).applyQuaternion(t.rot),kd.set(0,1,0).applyQuaternion(t.rot),i)}var $r=new Map;function bh(n){let t=new Float32Array((2*Cn+1)*3);for(let e=0;e<2*Cn+1;e++)Re(n,e/2),n.pos.toArray(t,e*3);$r.set(n,t)}function Th(n,t,e,i){let s=$r.get(n),r=$r.get(t),o=Math.min(2*Cn,Math.round(e*2))*3,a=.51*(n.length+t.length)+i;return(s[o]-r[o])**2+(s[o+1]-r[o+1])**2+(s[o+2]-r[o+2])**2>a*a}var Gd=(n,t)=>t>n.arrive+.3&&t<Math.min(n.die,n.depart),Zs=n=>n.length**2.4;function Ml(n,t,e,i,s,r,o,a){let l=i.rot.clone().invert(),c=(a.contact??r).clone().sub(i.pos).applyQuaternion(l).divideScalar(i.length),h={kind:t,t:e,end:e,target:i,gun:s,at:hs(c.x,-.4,.4),bias:0,side:1,power:o,from:null,source:r.clone(),impact:!0,...a};return n.impacts.push(h),h}var Vd=[0,13,8,4.5,2.4];function Sl(n,t,e,i,s){if(e.clampLength(0,Vd[n.rank]),t>=n.die){(n.knocks??=[]).push({t,push:e});return}let r=i.clone().sub(n.pos).applyQuaternion(n.rot.clone().invert()).divideScalar(n.length),o=e.clone().applyQuaternion(n.rot.clone().invert()),a=e.length();(n.shoves??=[]).push({t,push:e,tau:s,yaw:hs((r.z*o.x-r.x*o.z)*4/n.length,-.3,.3),roll:hs((o.z*.5+r.z*o.y)*6/n.length+Math.sign(o.z||1)*a/n.length*.6,-.34,.34)})}function Jx(n,t){if(n.impacts=[],n.blasts=[],n.rams=[],!n.ships[0].lane)return;let e=new Set([n.gravityTarget,n.gravity?.gun,...n.gravity?.victims??[],...n.wells.map(i=>i.source)]);for(let i of n.ships)bh(i);n.game||$x(n,t,e),Kx(n,t,e),Od(n);for(let i of n.ships)(i.shoves||i.ram)&&bh(i);jx(n),Od(n),Mh(n.seed)&&t_(n,t,e),$r.clear(),n.impacts=n.impacts.filter(i=>i.t<i.target.die),n.kills.sort((i,s)=>i.die-s.die),n.impacts.sort((i,s)=>i.t-s.t)}var Sh=Hn(),Qr=Hn(),cs=Hn();function Hd(n,t,e,i){let s=n.ram;n.ram=null,Jr(n,t,e,cs),cs.negate(),Qr.set(1,0,0).applyQuaternion(t.rot);let r=hs(i.subVectors(n.pos,t.pos).dot(Qr)/t.length,-.3,.3);cs.addScaledVector(Qr,-cs.dot(Qr)).normalize();let o=cs.dot(wh.set(0,1,0).applyQuaternion(t.rot)),a=Math.sqrt(Math.max(0,1-o*o)),l=r,c=0;for(let u of[0,.075,-.075,.15,-.15,.225,-.225])if(l=hs(r+u,-.38,.38),c=_h(t,l,o,a),c>t.length*.045)break;Sh.copy(t.pos).addScaledVector(Qr,l*t.length).addScaledVector(cs,c),i.subVectors(Sh,n.pos).normalize();let h=i.dot(cs)<-.6;return i.multiplyScalar(-.42*n.length).add(Sh).sub(n.pos),n.ram=s,h}function Od(n){for(let{a:t,b:e,to:i}of n.rams){Hd(t,e,i,t.ram.delta),Eh(t),Re(e,i),Re(t,i);let s=n.impacts.find(r=>r.gun===t&&r.target===e&&r.kind==="ram"&&!r.scrape);t.wake.copy(e.vel).lerp(t.vel,.16),s.source.copy(t.pos),s.contact.set(.46,0,0).multiplyScalar(t.length).applyQuaternion(t.rot).add(t.pos)}}function $x(n,t,e){let i=[.8,.4],s=Hn(),r=Hn();for(let o of i){if(t()>o)continue;let a=null;for(let f of n.kills){let m=f.die;if(!(f.rank>3||f.breach||f.failure==="core"||e.has(f)||f.ram||m<n.firstShot+17||m>n.finale-8||m<f.arrive+14)&&!(f.systems&&f.systems.drive.down<m||n.rams.some(y=>Math.abs(y.to-m)<16||y.b===f))&&!(n.wells.some(y=>m>y.t-13&&m<y.t+11)||(n.highlights??[]).some(y=>m>y.t-6&&m<y.end+7)))for(let y of n.ships){if(y===f||y.rank<Math.max(2,f.rank)||e.has(y)||Th(f,y,m,260)||!Gd(y,m-10)||y.die<m+7||y.depart<m+7||!Hd(f,y,m,s))continue;let M=s.length(),v=[0,210,150,95][f.rank];if(M>v||M<18)continue;let S=y.rank*.8+(y.f===f.f?0:1.3)+f.rank*.6-M/v*1.4+t()*.8;if(a&&S<=a.score)continue;let _={from:m-9.5,to:m,delta:s.clone(),target:y};f.ram=_;let x=!0;for(let b=m-8;b<m-.2&&x;b+=.6){Re(f,b),r.copy(f.pos);for(let C of n.ships){let w=Math.min(2*Cn,Math.round(b*2))*3,R=$r.get(C),I=.51*(f.length+C.length)+9;if(!(C===f||C===y||(R[w]-r.x)**2+(R[w+1]-r.y)**2+(R[w+2]-r.z)**2>I*I||b<C.arrive||b>Math.min(C.depart,C.die+12))&&Jr(f,C,b)<3){x=!1;break}}x&&b<m-1.6&&Jr(f,y,b)<1&&(x=!1)}delete f.ram,x&&(a={score:S,a:f,b:y,ram:_})}}if(!a)continue;let{a:l,b:c,ram:h}=a,u=h.to;l.ram=h,Eh(l),Yd(n,l,h.from),l.felled="ram",l.failure="magazine",us(l,t),Kr(n,l),Re(c,u),Re(l,u);let d=l.vel.clone(),p=Zs(l)/(Zs(l)+Zs(c));l.wake=c.vel.clone().lerp(d,.16);let A=Hn(.46,0,0).multiplyScalar(l.length).applyQuaternion(l.rot).add(l.pos),g=d.clone().sub(c.vel).multiplyScalar(Math.max(.05,p)).clampLength(0,9);Ml(n,"ram",u,c,l,l.pos,1,{contact:A}),Sl(c,u,g,A,4.2),n.rams.push({a:l,b:c,from:h.from,to:u}),e.add(l),e.add(c)}}var Wd=n=>n.length*[0,1.5,1.35,1.2,1.1][n.rank];function Kx(n,t,e){let i=[...n.kills].sort((o,a)=>o.die-a.die),s=0,r=n.fleets.map(o=>o.ships.filter(a=>a.die<Cn).length);for(let o=0;o<i.length;o++){let a=i[o],l=a.die;if(a.failure==="core")continue;let c=Wd(a);n.blasts.push({t:l,u:a,reach:c});for(let h of n.ships){if(h===a||Th(a,h,l,c+12)||!Gd(h,l+.1))continue;let u=Math.max(0,Jr(a,h,l));if(u>c)continue;let d=1-u/c,p=d**1.35*Math.min(1,(a.length/h.length)**.8);if(p<.07)continue;let A=l+.12+u/(c*1.5),g=Zr.clone();if(A>=Math.min(h.die,h.depart)-.05)continue;let f=a.ram?.target===h,m=a.pos.clone();f||Ml(n,"blast",A,h,a,m,p,{drain:20+190*p}),f||Sl(h,A,g.multiplyScalar(11*p*Math.sqrt(Math.min(1.6,a.length/h.length))),m,3.1);let y=A+.5+t()*1.9;if(!n.game&&h.rank<3&&h.rank<=a.rank&&!h.ram&&!e.has(h)&&s<3&&p>.42&&t()<.62&&y<h.die-1&&y<n.finale-3&&r[h.f.side]<h.f.ships.length*.8&&y>h.arrive+4){let M=n.impacts.at(-1);M.breaks=!0,Xd(n,h,y,t),s++,r[h.f.side]++,i.push(h),i.splice(o+1,1/0,...i.slice(o+1).sort((v,S)=>v.die-S.die))}}}}function Xd(n,t,e,i){t.die=e,t.depart=1/0,t.felled="blast",t.failure="magazine",n.kills.includes(t)||n.kills.push(t),us(t,i),Kr(n,t),n.raids=n.raids.filter(s=>!(s.target===t&&s.end>e)),Yd(n,t,e)}function Yd(n,t,e){for(let i of n.raids)if(i.gun===t&&i.end>e-1){let s=t.f.ships.find(r=>r!==t&&r.arrive+1<i.t&&r.die>i.end+1&&!r.ram&&(r.systems?.guns.down??1/0)>i.end);s&&(i.gun=s)}}function Ud(n,t,e){if(Jr(n,t,e)>0)return-1;let i=(s,r,o,a,l)=>{let c=a.clone().sub(s.pos),h=Zr.dot(r),u=l*Zr.dot(o),d=Math.sqrt(Math.max(0,1-h*h-u*u)),p=Math.hypot(u,d)||1;return Math.hypot(_h(s,c.dot(r)/s.length,u/p,d/p)*p,h*s.length*.16)};return i(n,Fd,wh,Xr,1)+i(t,zd,kd,Yr,-1)-Xr.distanceTo(Yr)}function jx(n){let t=n.ships,e=new Map,i=.5,s=Mh(n.seed);for(let r=n.firstShot;r<n.finale+4;r+=i)for(let o=1;o<t.length;o++)for(let a=0;a<o;a++){let l=t[o],c=t[a],h=o*1e3+a;if(s&&r>=Math.min(l.die,c.die)||Th(l,c,r,0)||r<l.arrive+1||r<c.arrive+1||r>Math.min(l.depart,c.depart)||r>=l.die&&r>=c.die||r>Math.min(l.die,c.die)+14||(e.get(h)??-9)>r||l.ram?.target===c||c.ram?.target===l)continue;let u=Ud(l,c,r);if(u<.5)continue;let d=Zr.clone(),p=l.pos.clone().lerp(c.pos,l.length/(l.length+c.length)),A=r>=l.die||r>=c.die,g=Zs(c)/(Zs(l)+Zs(c)),f=u;for(let M=r+1;M<r+12;M+=1)f=Math.max(f,Ud(l,c,M));f=Math.min(f+4,40),Re(l,r),Re(c,r);let m=l.vel.distanceTo(c.vel),y=hs(.3+m*.05+Math.min(l.length,c.length)/300,.3,.9);for(let[M,v,S,_]of[[l,c,g,-1],[c,l,1-g,1]])r<M.die&&Ml(n,"ram",r,M,v,v.pos,y*(A?.7:1),{contact:p,scrape:!0}),Sl(M,r,d.clone().multiplyScalar(_*S*f/2.4),p,3),bh(M);e.set(h,r+13)}}function t_(n,t,e){let i=n.fleets.map(o=>o.ships.filter(a=>a.die<Cn).length),s=new Map,r=0;Nd(n,{until:n.finale+12,hit(o,a,l,{contact:c,push:h,closing:u,fresh:d,share:p}){let A=hs(.2+u*.045+a.reach/o.length*.7,.2,.95),g=null;d&&!a.big?n.crashes.push({t:l,at:c,normal:h.clone().negate().normalize(),drift:o.vel.clone(),a:a.u,b:o,size:a.reach,closing:u,power:A*.6}):d&&(l-(s.get(o)??-9)>.8||A>.6)&&(s.set(o,l),g=Ml(n,"ram",l,o,a.u,c.clone(),A,{contact:c,scrape:!0,debris:!0,drain:15+130*A*Math.min(1,p*2),size:a.reach*1.6,section:a.g,closing:u})),!e.has(o)&&!n.rams.some(m=>m.a===o||m.b===o)&&h.length()>.04&&Sl(o,l,h.clampLength(0,Vd[o.rank]*.5),c,3);let f=l+.35+t()*.5;if(!n.game&&g&&o.die>=Cn&&a.big&&r<2&&o.rank===1&&p>.3&&u>4.5&&!e.has(o)&&!o.ram&&!n.rams.some(m=>m.b===o)&&f<n.finale-3&&i[o.f.side]<o.f.ships.length*.8){g.breaks=!0,r++,i[o.f.side]++;for(let m of n.impacts)m.gun===o&&!m.debris&&m.t>f&&m.target.shoves&&(m.target.shoves=m.target.shoves.filter(y=>y.t!==m.t));return n.impacts=n.impacts.filter(m=>m.gun!==o||m.debris||m.t<=f),Xd(n,o,f,t),n.blasts.push({t:f,u:o,reach:Wd(o)}),[o]}return[]}})}var Tt=(n,t,e)=>new z(n,t,e),{clamp:Mi,lerp:Zd,smoothstep:rn}=Ve,Wn=Math.PI*2;function e_(n){let t=2166136261;for(let e=0;e<n.length;e++)t=Math.imul(t^n.charCodeAt(e),16777619);return t>>>0}function Me(n){let t=e_(n),e=()=>{let i=t+=1831565813;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return e.pick=i=>i[Math.floor(e()*i.length)],e.range=(i,s)=>i+(s-i)*e(),e}var Cn=150;var qd=.72,H3=[.23,.47,.86,1.14],W3=n=>n?14:27;function X3(n){let t=Me(n+"/fragments");return Array.from({length:187},()=>{let e=t.range(.06,.68);return{dir:Tt(t()-.5,t()-.5,t()-.5).normalize().multiplyScalar(e),spin:t()*6,power:t.range(.45,1.52),delay:t.range(0,.64)}})}function Y3(n,t){return bl(n,n.failure==="core"?-.19:n.failure==="drive"?-.34:n.failure==="fuel"?.09:n.breach?.bow?-.04:.18,0,0,t)}function q3(n,t){for(let e of n.kills){if(e.rank<3)continue;let i=t-e.die;if(i>.19&&i<1.84)return 1-.58*rn(i,.19,.42)*(1-rn(i,1.19,1.84))}return 1}function Q3(n,t){return t>n.depart?Mi((t-n.depart)/qd,0,1)**3*2400:-(Mi((n.arrive-t)/qd,0,1)**3)*(1150+n.length*2)}var ei=new bn(0,0,0,"YXZ"),n_=Tt();function zi(n,t,e=n.pos){n.strains&&(n.strain=ad(n.strains,t));let{f:i,phase:s,origin:r,rank:o,yaw:a}=n,l=i.sign,c=[0,1.03,.82,.58,.47][o],h=Math.min(t,n.systems?.drive.down??1/0),u=s+h*.038,d=e===n.pos?n.vel:n_;d.set(l*(c+.19*Math.cos(u)),.26*Math.cos(u*1.14),l*(.304*Math.sin(u)-c*Math.sin(a)));let p=pd(n,t,e,d);e.add(r),e.x+=l*(h*c+Math.sin(u)*5),e.z-=l*(h*c*Math.sin(a)+8*Math.cos(u)),e.y+=Math.sin(u*1.14)*6;let A=n.lane?Sd(n,t,e,d):null;if(e===n.pos){if(ei.set(.035*Math.cos(u)+p.bank,a+(l<0?Math.PI:0)+.1*Math.sin(u)+p.yaw,.045*Math.sin(u*1.14)),A&&(ei.x+=ue.bank,ei.y+=ue.yaw,ue.charge)){let g=ei.y+(n.ram.way??0),f=Math.atan2(-ue.run.z,ue.run.x)-g;ue.turn=(n.ram.way??0)+Math.atan2(Math.sin(f),Math.cos(f)),ei.y+=ue.turn*ue.charge,ei.z+=(Math.atan2(ue.run.y,Math.hypot(ue.run.x,ue.run.z))-ei.z)*ue.charge}n.rot.setFromEuler(ei)}return e}function Eh(n){n.ram.way=0,zi(n,n.ram.to),n.ram.way=ue.turn}function Re(n,t){if(zi(n,Math.min(t,n.die)),t>n.die&&!n.breakup?.core&&(n.pos.addScaledVector(n.wake??n.vel,t-n.die),n.knocks))for(let e of n.knocks)t>e.t&&n.pos.addScaledVector(e.push,t-e.t)}var Ch=Tt(),Rh=Tt(),Gi=Tt();function Jd(n,t,e=n.pos){let{f:i,phase:s,row:r,wing:o}=n,a=i.sign,l=r.phase+t*r.speed-Math.abs(o)*.055,c=l*1.59+r.bank,h=s+t*.46;e.set((r.x+Math.sin(l)*r.range+Math.sin(h)*2.6)*a,r.y+Math.cos(c)*r.high+o*1.85+1.6*Math.cos(h),(r.z+r.cross*Math.sin(l*2+r.bank)+o*6.2+Math.cos(h)*4)*a);let u=t-n.arrive,d=r.home,p=Math.min(d.link.down,i.blackout,(r.base??d).die),A=rn(u,6,r.mission==="hunt"?18:13)*(1-rn(t,p,p+7));if(A>0&&r.mission==="escort"){let g=t*.171+r.bank+o*.046;Gi.set(Math.cos(g)*(d.length*.61+37)-Math.abs(o)*4,18+10*Math.sin(g*2)+o*2.7,r.side*(d.length*.33+28)+Math.sin(g)*23+o*4.4),e.lerp(Gi.applyQuaternion(d.rot).add(d.pos),A)}else if(A>0&&r.mission==="hunt"){let g=r.prey.members[n.k%r.prey.members.length],f=t-1.05-Math.abs(o)*.19,m=A*(1-rn(f,g.die,g.die+8));f>g.arrive&&m>0&&($d(g,Math.min(f,g.die),Gi),Gi.y+=5+o*1.45,Gi.z+=o*2.7,e.lerp(Gi,m),e.y+=Math.sin(m*Math.PI)*(36+o*3))}else if(A>0&&r.mission==="strike"&&r.target){let g=r.target,f=A*(1-rn(t,g.die-1,g.die+5));if(f>0){let m=t*.34+r.bank+o*.055;Gi.set(Math.cos(m)*(g.length*.78+44)-Math.abs(o)*4.5,Math.sin(m*2)*(g.length*.26+24)+o*3.2,Math.sin(m)*(g.length*.52+34)+r.side*14+o*4.8),e.lerp(Gi.applyQuaternion(g.rot).add(g.pos),f*.88)}}if(t>p){let g=rn(t,p,p+9);e.z+=g*o*13,e.y+=g*Math.sin(s)*31,t>i.ships[0].die&&(e.x-=a*6*(t-i.ships[0].die)**2)}if(u<8&&(bl(d,-.06,.018,r.side*os[d.f.family].bay,Ch),Rh.set(1,.06,r.side*.42).applyQuaternion(d.rot),Ch.addScaledVector(Rh,Math.max(0,u)*21),e.lerp(Ch,1-rn(u,1,8))),e===n.pos){let g=n.vel.set(a*(Math.cos(l)*r.range*r.speed+1.196*Math.cos(h)),-Math.sin(c)*r.high*r.speed*1.59-.736*Math.sin(h),a*(r.cross*Math.cos(l*2+r.bank)*2*r.speed-1.84*Math.sin(h)));u<8&&g.lerp(Rh.multiplyScalar(21),1-rn(u,1,8)),n.rot.setFromEuler(ei.set(.58*Math.sin(c)+.14*Math.sin(h),Math.atan2(-g.z,g.x),Math.atan2(g.y,Math.hypot(g.x,g.z))))}return e}var mn=6,Pn=Tt(),yi=Tt(),Qd=Tt();function Z3(n){let t=new Map,e=Tt(),i=Tt(),s=Tt(),r=Tt(),o=Tt();function a(c){for(let h=Math.floor((c.pos.x-17)/32);h<=Math.floor((c.pos.x+17)/32);h++)t.has(h)||t.set(h,[]),t.get(h).push(c)}n.collisions=[];let l=Cn*mn+2;for(let c of n.fighters)c.path=new Float32Array(l*3),c.first=Math.ceil(c.arrive*mn),c.avoid=0,c.last=0,c.dodge=0;for(let c of n.ships)c.axis=Tt();for(let c=0;c<l;c++){let h=c/mn;for(let u of n.ships)Re(u,h),u.axis.set(1,0,0).applyQuaternion(u.rot),h>=u.die&&Ph(u,h-u.die);for(let u of t.values())u.length=0;for(let u of n.fighters){if(c<u.first||c>Math.ceil(u.die*mn))continue;Jd(u,h,e),c===u.first&&e.toArray(u.path,c*3),Pn.fromArray(u.path,Math.max(c-1,u.first)*3),yi.copy(e),yi.y+=u.avoid,r.subVectors(yi,Pn).clampLength(0,10),u.avoid*=.93,u.dodge*=.75;let d=null;if(!n.game){for(let p of n.blasts??[])if(h>=p.t&&h<p.t+.5&&h-u.arrive>2&&e.distanceTo(p.u.pos)<p.reach*.62){d=p.u,u.scorched=!0;break}}if(!d)for(let p of n.ships){let A=p.length;if(e.distanceToSquared(p.pos)>(A*.84+36)**2||p===u.row.home&&h-u.arrive<1.6)continue;let f=Math.max(0,h-p.die)?p.breakup.parts:null;for(let m=0;m<(f?.length||1);m++){let y=f?.[m];if(y?.dead)continue;let M=y?y.half:.49;y?(o.set(1,0,0).applyQuaternion(y.q).applyQuaternion(p.rot),s.copy(y.center).applyQuaternion(y.q).add(y.offset).multiplyScalar(A).applyQuaternion(p.rot).add(p.pos)):(o.copy(p.axis),s.copy(p.pos)),i.subVectors(yi,s);let v=i.dot(o),S=(y?y.wide:p.f.family?os[p.f.family].bay+.002:.18)*A+2,_=(y?y.high:.12)*A+2;if(Math.abs(v)>A*M+29)continue;i.addScaledVector(o,-Mi(v,-A*M,A*M));let x=Math.hypot(i.x,i.z);if(x>S+24||Math.abs(i.y)>_+24)continue;let b=Math.sign(i.y)||1,C=Math.max(0,_+9-Math.abs(i.y))*(1-rn(x,S,S+24)),w=Math.min(u.row.mission==="hunt"?7:4.4,C);if(u.avoid+=b*w,x<S&&Math.abs(i.y)<_){let R=Math.max(0,_-Math.abs(i.y)-w);if(R>4.5&&Math.abs(r.y)>3.6&&h-u.arrive>3&&x<S*.77){d=p;break}u.avoid+=b*R}}if(d)break}e.y+=u.avoid;for(let p of t.get(Math.floor(e.x/32))??[]){if(p.die<=h||p.row===u.row)continue;let A=e.x-p.pos.x,g=e.y-p.pos.y,f=e.z-p.pos.z;if(A*A+g*g+f*f>289)continue;let m=3*Math.max(c-1,p.first);s.set(Pn.x-p.path[m],Pn.y-p.path[m+1],Pn.z-p.path[m+2]),i.set(A,g,f).sub(s);let y=i.lengthSq(),M=Mi(-s.dot(i)/Math.max(1e-4,y),0,1),v=s.addScaledVector(i,M).length();if(!n.game&&v<1.32&&y>7&&h-u.arrive>1&&h-p.arrive>1){e.lerp(Pn,1-M),p.die=h,p.pos.copy(e),e.toArray(p.path,c*3),d=p;break}if(v<5){let S=(g<0?-1:1)*(5-v)*.65;u.avoid+=S,e.y+=S}}if(d&&n.game&&(d=null),d){if(u.die=h,u.scorched){u.pos.copy(e),e.toArray(u.path,c*3),a(u);continue}u.collision=!0,n.collisions.push({t:h,other:d,u,pos:e.clone(),velocity:r.clone().multiplyScalar(mn)})}u.pos.copy(e),e.toArray(u.path,c*3),a(u)}}}function $d(n,t,e=n.pos){if(!n.path)return Jd(n,t,e);let i=Mi(t*mn,n.first,Math.ceil(n.die*mn)),s=Math.min(Math.floor(i),Cn*mn),r=Math.max(n.first,s-1),o=Math.min(s+1,Math.ceil(n.die*mn));if(Pn.fromArray(n.path,s*3),yi.fromArray(n.path,o*3),e.lerpVectors(Pn,yi,i-s),e===n.pos){Pn.fromArray(n.path,r*3);let a=n.vel.subVectors(yi,Pn).multiplyScalar(mn/Math.max(1,o-r));if(o>s){let l=Math.min(o+1,Math.ceil(n.die*mn),Cn*mn+1);Pn.fromArray(n.path,s*3),yi.fromArray(n.path,l*3),Qd.subVectors(yi,Pn).multiplyScalar(mn/(l-s)),a.lerp(Qd,i-s)}n.rot.setFromEuler(ei.set(.53*Math.sin(n.row.bank+t*.29)+.15*Math.sin(n.phase+t*.46),Math.atan2(-a.z,a.x),Math.atan2(a.y,Math.hypot(a.x,a.z))))}return e}function J3(n,t){for(let e of n.ships)Re(e,t),e.breach?.bow&&hd(e,t),e.loose&&cd(e.loose,t),t>=e.die&&Ph(e,t-e.die);for(let e of n.fighters)$d(e,Math.min(t,e.die))}function $3(n){let t=Me(n.seed+"/reactors");n.game||(n.wells=[]);for(let e of n.kills){e.failure=e.rank===4||e.chainFailure?"magazine":t.pick(["drive","magazine","fuel","core"]),us(e,Me(n.seed+"/break/"+e.id));let i=e.f.side+":"+e.rank,s=e===n.gravityTarget||e.breach||n.breachedRanks.has(i);e.failure==="core"&&e.rank>=3&&!s?(n.breachedRanks.add(i),zi(e,e.die),e.breach=dh(e,e.die+.09,!1),n.wells.push({t:e.die+.6,p:bl(e,-.19,0,0),radius:e.length*1.28,source:e})):e.failure==="core"&&e.rank>=3&&s&&(e.failure=t.pick(["drive","magazine","fuel"]),us(e,Me(n.seed+"/break/"+e.id)))}if(!n.wells.length&&t()<.68){let e=n.kills.find(i=>i.rank===3&&i!==n.gravityTarget&&!i.breach&&!i.chainFailure&&!n.breachedRanks.has(i.f.side+":"+i.rank));e&&(e.failure="core",n.breachedRanks.add(e.f.side+":"+e.rank),us(e,Me(n.seed+"/break/"+e.id)),zi(e,e.die),e.breach=dh(e,e.die+.09,!1),n.wells.push({t:e.die+.6,p:bl(e,-.19,0,0),radius:e.length*1.28,source:e}))}for(let e of n.kills)Kr(n,e)}function bl(n,t,e,i,s=Tt()){return sl(n,t,e,i,s).multiplyScalar(n.length).applyQuaternion(n.rot).add(n.pos)}function K3(n,t){let e=0,i=n.length;for(;e<i;){let s=e+i>>1;n[s].t<t?e=s+1:i=s}return e}var Dh=new z,i_=n=>n.rank===4||n.rank===3&&!n.breach&&!n.breakup.core,{exp:wl,sin:fs,cos:Ih,sqrt:s_,abs:r_,hypot:Kd,min:jr,max:Tl}=Math,jd=(n,t,e)=>{let i=jr(1,Tl(0,(n-t)/(e-t)));return i*i*(3-2*i)},o_=n=>n>200?1:200/n;function Kr(n,t){i_(t)&&a_(t,Me(n.seed+"/bend/"+t.id))}function a_(n,t){let e=n.breakup,i=n.length,s=t.range(-.6,.6)+(t()<.5?0:Math.PI),r=n.f.family===2?.3:1,o=.17*(.5+.5*r),a=o_(i);e.bent={tau:.9*i/120,give:r,pace:a,fold:[Ih(s)*o,fs(s)*o],row:-1};for(let l of e.parts){let c=l.start;l.start=.42/a+l.center.distanceTo(e.source)*i*10/1100+t.range(0,.26)/a,l.after+=l.start-c,l_(l,e,t)}}function l_(n,t,e){n.tau=t.bent.tau*(n.section?.7:1),n.drift.multiplyScalar(.4).clampLength(0,.16),n.spin=jr(.2,n.spin*.42),n.impulse*=.5;let i=e.range(-1.2,1.2)+(e()<.5?0:Math.PI),s=Tl(.05,n.half),r=jr(.05,1.5*s*s)*e.range(.6,1)*t.bent.give/(s*s);n.crook=[Ih(i)*r,fs(i)*r,e.range(-1.9,1.9)*jr(1,.2/s)*t.bent.give]}var Lh=(n,t)=>n-t*(1-wl(-n/t)),c_=[-.302,-.074,.119,.306];function iS({cells:n,open:t},e){let i=0,s=e.section??e;return n.forEach((r,o)=>{r===s&&(i|=t[o]&15)}),i}function h_(n,t,e,i,s){let{x:r,y:o,z:a}=e,l=n.source,{fold:[c,h],give:u,pace:d}=n.bent,p=i*d,A=r-l.x,g=Kd(A,o-l.y,a-l.z),f=Kd(o,a)+.004,m=.058*wl(-g*g/.075)*(.8+.3*u*fs(r*43+o*31+l.z*50)*fs(a*37-r*19+o*23))*jd(p-g*.55,-.05,1.05)*jr(1,f/.03)/f;o+=o*m,a+=a*m;let y=(s_(A*A+.008)-.0894)*jd(p,.1,3.4);o+=c*y,a+=h*y;let M=(i-t.start)*d;if(M>0){let v=1-wl(-M/1.5),S=r-t.center.x,[_,x,b]=t.crook,C=b*S*v,w=Ih(C),R=fs(C),I=o-t.center.y,U=a-t.center.z,L=e.x+n.layout.slope*e.y-.14*e.z,k=0;c_.forEach((V,tt)=>{t.rips>>tt&1&&(k=Tl(k,wl(-r_(L-V)/.034)))});let X=u*k*v*(.013+.017*fs(e.y*51+e.z*44+t.center.x*20))/f;o=t.center.y+I*w-U*R+_*S*S*v+e.y*X,a=t.center.z+I*R+U*w+x*S*S*v+e.z*X,r+=u*k*v*.006*fs(e.y*73+e.z*61)}return s.set(r,o,a)}function sS(n,t,e,i,s){let r=n.breakup;return sl(n,e.x,e.y,e.z,Dh),r?.bent&&t.crook?h_(r,t,Dh,i,s):s.copy(Dh),s.applyQuaternion(t.q).add(t.offset)}var rS=`
uniform sampler2D bends;
vec3 deform(vec3 q,float age,vec4 crook,vec4 seat){
  vec3 p=q;
  float L=length(instanceMatrix[0].xyz),pace=L>200.?1.:200./L,time=age*pace;
  float give=hitA.w;
  float d=distance(p,hitA.xyz),dx=p.x-hitA.x,r=length(p.yz)+.004;
  float swell=.058*exp(-d*d/.075)*(.8+.3*give*sin(p.x*43.+p.y*31.+hitA.z*50.)*sin(p.z*37.-p.x*19.+p.y*23.))*smoothstep(-.05,1.05,time-d*.55)*min(1.,r/.03)/r;
  p.yz+=p.yz*swell;
  p.yz+=hitB.xy*(sqrt(dx*dx+.008)-.0894)*smoothstep(.1,3.4,time);
  float t=(age-crook.w)*pace;
  if(t>0.){
    float k=1.-exp(-t/1.5),X=p.x-seat.x,a=crook.z*X*k,c=cos(a),n=sin(a),edge=0.;
    vec2 o=p.yz-seat.yz;
    float along=q.x+hitB.z*q.y-.14*q.z;
    int mask=int(seat.w);
    vec4 near=exp(-abs(along-vec4(-.302,-.074,.119,.306))/.034);
    if((mask&1)!=0)edge=near.x;
    if((mask&2)!=0)edge=max(edge,near.y);
    if((mask&4)!=0)edge=max(edge,near.z);
    if((mask&8)!=0)edge=max(edge,near.w);
    float lip=give*edge*k*(.013+.017*sin(q.y*51.+q.z*44.+seat.x*20.))/r;
    p.yz=seat.yz+vec2(o.x*c-o.y*n,o.x*n+o.y*c)+crook.xy*X*X*k+q.yz*lip;
    p.x+=give*edge*k*.006*sin(q.y*73.+q.z*61.);
  }
  return p;
}`;function oS(n,t){let e=Object.keys(n.attributes).filter(M=>!n.attributes[M].isInstancedBufferAttribute),i=e.map(M=>n.attributes[M]),s=i.map(M=>M.itemSize),r=i[0].count,o=[],a=0;for(let M of s)o.push(a),a+=M;let l=o[e.indexOf("position")],c=o[e.indexOf("tear")]+3,h=o[e.indexOf("zone")],u=new Float32Array(r*a*4),d=r;i.forEach((M,v)=>{for(let S=0;S<r;S++)for(let _=0;_<s[v];_++)u[S*a+o[v]+_]=M.array[S*s[v]+_]});function p(M,v){if((d+1)*a>u.length){let C=new Float32Array(u.length*2);C.set(u),u=C}let S=d*a;M*=a,v*=a;for(let C=0;C<a;C++)u[S+C]=(u[M+C]+u[v+C])/2;u[S+h]=u[M+h];let _=u[M+c],x=u[v+c],b=Math.floor(_)&Math.floor(x);return b?u[S+c]=b+(_%1+x%1)/2:u.fill(0,S+c-3,S+c+1),d++}let A=(M,v)=>(M=M*a+l,v=v*a+l,(u[M]-u[v])**2+(u[M+1]-u[v+1])**2+(u[M+2]-u[v+2])**2),g=t*t,f=[];function m(M,v,S){let _=A(M,v),x=A(v,S),b=A(S,M),C=Tl(_,x,b);if(C<=g){f.push(M,v,S);return}if(C===_){let w=p(M,v);m(M,w,S),m(w,v,S)}else if(C===x){let w=p(v,S);m(M,v,w),m(M,w,S)}else{let w=p(S,M);m(M,v,w),m(w,v,S)}}for(let M=0;M<r;M+=3)m(M,M+1,M+2);let y=new ye;return e.forEach((M,v)=>{let S=s[v],_=new Float32Array(f.length*S);for(let x=0;x<f.length;x++)for(let b=0;b<S;b++)_[x*S+b]=u[f[x]*a+o[v]+b];y.setAttribute(M,new hn(_,S))}),y}var oe=(n,t,e)=>new z(n,t,e),{smoothstep:Bh}=Ve,He=20;function to(n,t){return{cuts:[-.302,-.074,.119,.306],slope:n.family?-.3:.23,width:(n.family?[0,.052,.064,.08,.096]:[0,.038,.047,.069,.073])[t],top:[0,.035,.043,.058,.052][t]}}var u_=n=>n.x,e0=n=>n.y,Nh=n=>n.z,Cl=16,Rl=32,Oh=64;function El(n,t,e,i){let s=!1,r=!1;for(let c of n)for(let h of c)t(h)<e?s=!0:r=!0;if(!r)return[n,[]];if(!s)return[[],n];let o=[],a=[],l=[];for(let c of n){let h=[],u=[],d=c.at(-1),p=t(d)-e;for(let A of c){let g=t(A)-e;if(p<0!=g<0){let f=d.clone().lerp(A,p/(p-g));f.seam=i|d.seam&A.seam,h.push(f),u.push(f),l.push(f)}(g<0?h:u).push(A),d=A,p=g}h.length>2&&(h.interior=c.interior,o.push(h)),u.length>2&&(u.interior=c.interior,a.push(u))}if(l.length>=3){let c=oe();for(let d of l)c.add(d);c.divideScalar(l.length);let h=t===Nh?d=>Math.atan2(d.y-c.y,d.x-c.x):t===e0?d=>Math.atan2(d.x-c.x,d.z-c.z):d=>Math.atan2(d.z-c.z,d.y-c.y);l.sort((d,p)=>h(d)-h(p));let u=[...l].reverse();u.interior=l.interior=i,o.push(l),a.push(u)}return[o,a]}function t0(n,t,e){let i=n%4;return t===Oh?oe(0,i===3?-1:1,0):t===Cl?oe(0,0,i===1?1:-1):t===Rl?oe(0,0,i===2?-1:1):oe(1,e,-.14).normalize().multiplyScalar(t===1<<(n>>2)?1:-1)}function f_(n,t,e,i){let s=t.interior;if(!s&&!t.some((a,l)=>a.seam&t[(l+1)%t.length].seam))return t;let r=oe(),o=[r];for(let a=0;a<t.length;a++){let l=t[a],c=t[(a+1)%t.length],h=l.seam&c.seam;if(r.add(l),o.push(l),!h)continue;let u=l.distanceTo(c);!s&&u>.009&&n.edges.push({a:l,b:c,id:e,bit:h,steps:Math.ceil(u/n.pitch),color:i,normal:t0(e,h,n.layout.slope)});let d=Math.ceil(u/n.pitch);for(let p=1;p<d;p++){let A=l.clone().lerp(c,p/d);A.seam=h,o.push(A)}}return r.divideScalar(t.length),s&&(r.seam=s,r.bend=t0(e,s,n.layout.slope).multiplyScalar(-.018)),o.push(o[1]),o}function n0(n,t){for(let{a:e,b:i,id:s,bit:r,normal:o}of n.edges){let a=e.distanceTo(i);if(a<.021||t()>.29)continue;let l=oe().subVectors(i,e).normalize(),c=oe().crossVectors(o,l).normalize(),h=oe().lerpVectors(e,i,t.range(.31,.69)),u=t.range(.022,.067),d=Math.min(a*.47,t.range(.007,.022)),p=t.range(-1.72,1.72),A=t.range(.81,2.4),g;for(let f=0;f<=5;f++){let m=[];for(let y of[-1,1]){let M=f/5*(y===1?.79:1),v=M*A,S=y*d*.5*(1-M*.39),_=h.clone().addScaledVector(l,S).addScaledVector(o,-M*.008);_.seam=r,f&&(_.bend=oe().addScaledVector(o,M*.008+u*Math.sin(v)/A).addScaledVector(c,u*(1-Math.cos(v))/A+S*Math.sin(M*p)).addScaledVector(l,S*(Math.cos(M*p)-1)),_.heat=f===5?.93:.22),m.push(_)}if(g){let y=[g[0],g[1],m[1],m[0]];n.poly(y,6910071,s,r),n.poly(y.reverse(),4539205,s,r)}g=m}}}function uS(n,t){let{parts:e,cells:i,open:s}=n.breakup;for(let r of e){r.breaches=[];let o=n.model.edges.filter(a=>i[a.id]===r&&s[a.id]&a.bit);for(let a=0;a<n.rank*6&&o.length&&r.breaches.length<n.rank;a++){let l=t.pick(o),c=oe().lerpVectors(l.a,l.b,t.range(.13,.87));if(r.breaches.some(d=>d.point.distanceTo(c)<.052))continue;let h=l.normal.clone().addScaledVector(oe(t()-.5,t()-.5,t()-.5),.68).normalize(),u=r.start+r.breaches.length*t.range(.38,.93)+t.range(.03,.29);r.breaches.push({point:c,n:h,delay:u,seed:Math.floor(t()*150),size:t.range(.58,1.37)})}r.breaches.length&&r.fire.copy(r.breaches[0].point)}}function i0(n,t,e,i){let{cuts:s,width:r,top:o,slope:a}=n.layout,l=h=>u_(h)+a*h.y-.14*h.z;function c(h,u){for(let d of h)n.poly(f_(n,d,u,e),d.interior?2697002:e,u,d.interior)}if(i.length===2&&i[1][0]-i[0][0]<.061&&i[0][3]<.048&&i[0][4]<.066){let h=i[0],u=i[1],d=(h[0]+u[0])*.5,p=(h[1]+u[1])*.5,A=(h[2]+u[2])*.5,g=0;for(;g<4&&d+a*p-.14*A>s[g];)g++;c(t,g*4+(A<-r?1:A>r?2:p>o?3:0));return}for(let h=0;h<5&&t.length;h++){let[u,d]=h===4?[t,[]]:El(t,l,s[h],1<<h);if(t=d,!u.length)continue;let[p,A]=El(u,Nh,-r,Cl),[g,f]=El(A,Nh,r,Rl),[m,y]=El(g,e0,o,Oh);c(m,h*4),c(p,h*4+1),c(f,h*4+2),c(y,h*4+3)}}function d_(n,t,e,i,s){let r=t*4+e;return n==="core"?t===1?r+1:t===0?e===0?0:e:t===2&&e!==0?r+1:t===4&&e===i&&s?17:19:n==="drive"?t===0?e===i||s?r+1:1:t===1&&(e===i||e===3)?r+1:0:n==="fuel"?e===i&&t>=1&&t<=3?s?t:1:e===3&&t===2?12:t===4&&s?15:0:t<2?e===3&&s?5:0:t===4?e===i?17:18:e===0&&!s?8:r+1}function p_(n,{source:t,energy:e,core:i,field:s},r,o){let a=oe().subVectors(n.max,n.min),l=Math.max(.15,a.x*.78+a.z*.95+a.y*.42),c=oe().subVectors(n.center,t),h=c.length();h<.01&&c.set(n.center.x>=0?1:-1,n.center.y>=0?1:-1,n.center.z>=0?1:-1);let u=c.clone();u.y*=2.1,u.z*=1.45,u.normalize();let d=oe(o.range(-.24,.24),o.range(-.24,.24),o.range(-.24,.24));d.addScaledVector(u,-d.dot(u));let p=u.clone().add(d).normalize(),A=1/(.38+h*1.45);n.drift=p.multiplyScalar(e*A*o.range(.046,.078)/l),n.axis=oe(o()-.5,o()-.5,o()-.5).normalize(),n.spin=o.range(.14,.32)/l,n.start=.064+h*.24+o.range(.024,.121),r==="magazine"&&(n.start+=Math.max(0,.23-n.center.x)*.58),n.duration=o.range(1.05,1.8),n.jet=oe(o()-.5,o()-.5,o()-.5).normalize(),n.jet.dot(u)<.15&&n.jet.addScaledVector(u,.3-n.jet.dot(u)).normalize(),n.after=n.start+o.range(.35,1.89),n.impulse=n.fall||o()<.32?0:e*o.range(.014,.044)/l,n.twist=new Zt,n.fire=n.center.clone().addScaledVector(n.jet,-Math.min(.068,n.radius*.41)),n.field=s,n.warped=i,n.dead=!1}function us(n,t){let e=to(n.f,n.rank),i=t()<.5?1:2,s=t()<.5,r=new Map,o=[],a=n.failure==="core"&&n.rank>=3,l=[-.514,...e.cuts,.524],c=oe(-.19,0,0),h=n.failure==="drive"?-.37:n.failure==="magazine"?.16:a?-.19:.04,u=oe(h,.018,a?0:(i===1?-1:1)*e.width*.55),d=a?.86:n.failure==="magazine"?1.32:n.failure==="drive"?1.1:.91;for(let f=0;f<He;f++){let m=f>>2,y=f%4,M=d_(n.failure,m,y,i,s),v=r.get(M);v||(v={id:M,min:oe(1,1,1),max:oe(-1,-1,-1),center:oe(),offset:oe(),q:new Zt,fall:a&&m===1},r.set(M,v));let S=e.width,_=S*os[n.f.family].wide;v.min.min(oe(l[m],y===3?e.top:-.061,y===1?-_:y===2?S:-S)),v.max.max(oe(l[m+1],y===3?.136:e.top,y===1?-S:y===2?_:S)),o.push(v)}let p=[...r.values()];for(let f of p){let m=oe().subVectors(f.max,f.min);f.center.lerpVectors(f.min,f.max,.5),f.radius=.5*m.length(),f.half=m.x*.5,f.wide=m.z*.5,f.high=m.y*.5,p_(f,{source:u,energy:d,core:a,field:c},n.failure,t)}let A=new Uint8Array(He);function g(f,m,y){o[f]!==o[m]&&(A[f]|=y,A[m]|=y)}for(let f=0;f<He;f++)f+4<He&&g(f,f+4,1<<(f>>2)),f%4===0&&(g(f,f+1,Cl),g(f,f+2,Rl),g(f,f+3,Oh),g(f+3,f+1,Cl),g(f+3,f+2,Rl));n.breakup={parts:p,cells:o,core:a,source:u,energy:d,open:A,layout:e,field:c}}function Ph(n,t){for(let e of n.breakup.parts)yl(e,t);if(n.breakup.loose)for(let e of n.breakup.loose)yl(e,t)}var Js=oe();function yl(n,t){let e=Math.max(0,t-n.start),i=1-Math.exp(-e*15),s=i*1.02+e*.36,r=Math.max(0,t-n.after),o=n.tau?Lh(e,n.tau):0,a=n.impulse*(n.tau?Lh(r,n.tau):1-Math.exp(-r*8)+r*.34);if(n.q.setFromAxisAngle(n.axis,n.spin*(n.tau?o:i*.65+e*.85)),a&&n.q.multiply(n.twist.setFromAxisAngle(n.jet,a*2.8)),Js.copy(n.center).addScaledVector(n.drift,n.tau?o:s).addScaledVector(n.jet,a),n.warped)if(n.fall){let l=Bh(e,.38,n.duration);Js.lerp(n.field,l),n.dead=l>=1}else{let l=Bh(e,.34,1.7)*(1-Bh(e,2.52,4.95));Js.lerp(n.field,l*.22)}if(n.hits){let l=null;for(let c of n.hits){if(t<=c.at)break;Js.addScaledVector(c.dv,t-c.at),l=c}l&&n.q.setFromAxisAngle(l.axis,l.rate*(t-l.at)).multiply(l.q)}return n.offset.copy(n.center).applyQuaternion(n.q).negate().add(Js),Js}function Xs({cuts:n,width:t,top:e,slope:i},s){let r=0;for(;r<4&&s.x+i*s.y-.14*s.z>n[r];)r++;return r*4+(s.z<-t?1:s.z>t?2:s.y>e?3:0)}var Pl=`
uniform sampler2D randomMap;
float noise3(vec3 p) {
  vec3 i=floor(p), f=fract(p);
  f=f*f*(3.-2.*f);
  vec2 uv=i.xy+f.xy+vec2(37.,17.)*i.z;
  vec2 a=textureLod(randomMap,(uv+.5)/256.,0.).rg;
  return mix(a.x,a.y,f.z);
}
float fbm(vec3 p) {
  float n=0., amp=.52;
  for(int i=0;i<8;i++){
    n+=amp*noise3(p); p=p.zxy*2.045+vec3(3.12,11.8,-1.7); amp*=.49;
  }
  return n;
}
`;function pS(){let n=new Uint8Array(131072),t=Me("dust");for(let i=0;i<n.length;i+=2)n[i]=t()*256;for(let i=0;i<256;i++)for(let s=0;s<256;s++)n[2*(256*i+s)+1]=n[2*((s+37)%256+256*((i+17)%256))];let e=new Ki(n,256,256,$n);return e.minFilter=e.magFilter=we,e.wrapS=e.wrapT=Sn,e.needsUpdate=!0,e}var Uh=`varying vec2 vUv;
void main(){vUv=uv; gl_Position=vec4(position.xy,0.,1.);}`,m_=Pl+`
varying vec2 vUv;
uniform vec3 offset, dust, mist, haze;
uniform float angle;
void main(){
  vec2 a=(vUv-.5)*vec2(6.2831853,3.14159265);
  vec3 d=vec3(sin(a.x)*cos(a.y),sin(a.y),-cos(a.x)*cos(a.y));
  vec3 p=d*3.4+offset;
  float belt=abs(dot(d,normalize(vec3(angle,1.,.28))));
  float sheet=exp(-belt*belt*7.5);
  vec3 warp=vec3(fbm(p),fbm(p+21.4),fbm(p+5.25));
  vec3 q=p+1.62*warp;
  float gas=fbm(q*1.63);
  float veil=fbm(q*3.7+warp*2.7);
  float grit=fbm(q*14.);
  float ridges=abs(gas-.48);
  float cut=fbm(p*2.7+2.7*warp);
  float band=exp(-belt*belt*2.25)*(.4+.9*warp.z);
  float fog=pow(clamp((gas-.22)*1.78,0.,1.),2.)*(.25+sheet);
  float tendril=pow(max(0.,1.-ridges*4.4),5.)*.18;
  float cloud=(fog+tendril*band)*(.5+grit)*(.7+veil)*(.18+1.24*sheet);
  vec3 color=mix(mist,dust,smoothstep(.35,.68,warp.y));
  color=mix(color,haze,smoothstep(.48,.75,veil)*.74);
  vec3 nebula=color*cloud*mix(.08,1.3,smoothstep(.30,.59,cut));
  nebula+=mist*pow(veil,4.)*band*.45;
  nebula+=haze*pow(max(0.,cut-.22),3.)*sheet*.69;
  float stars=pow(noise3(d*1390.),13.)*.42+pow(noise3(d*794.),12.)*.35;
  nebula+=vec3(.57,.72,1.)*stars*pow(veil,2.)*(.14+sheet*1.7);
  // Store dark values with more precision on 8-bit hardware.
  gl_FragColor=vec4(sqrt(clamp(nebula,0.,1.)),1.);
}`,Fh=Pl+`
varying vec2 vUv;
uniform vec3 offset;
uniform float bands;
void main(){
  vec2 a=(vUv-.5)*vec2(6.2831853,3.14159265);
  vec3 d=vec3(sin(a.x)*cos(a.y),sin(a.y),-cos(a.x)*cos(a.y));
  vec3 p=d*4.3+offset;
  float curl=fbm(p*1.35);
  vec3 q=p+vec3(fbm(p+13.),curl,fbm(p+29.))*1.41;
  float n=fbm(q*1.87);
  float terrain=fbm(p*.84+.48*curl);
  float clouds=fbm(q*3.6+1.28*n);
  float stria=fbm(vec3(q.x*.74,25.*p.y+curl*6.+n*9.,q.z*.74));
  float high=fbm(q*15.+clouds);
  float sea=terrain+.104*(n-.5)+.086*(high-.5);
  float land=smoothstep(.508,.518,sea);
  float atmosphere=smoothstep(.49,.74,n*.56+clouds*.32+high*.12);
  float lat=d.y*22.+curl*1.8+clouds;
  float jet=.4+.2*sin(lat)+.13*sin(3.2*lat)+.4*(stria-.4);
  gl_FragColor=vec4(mix(land*(.46+.33*high+.21*clouds),jet,bands),
    mix(atmosphere,clamp(stria*.9+.24*sin(lat*4.)+.4*clouds-.28,0.,1.),bands),
    high*.45+clouds*.55,1.);
}`,r0=Fh.replace("float high=",`vec3 w=vec3(d.x*2.3,d.y*31.+curl*2.6,d.z*2.3)+offset;
  float shear=fbm(w*.8);
  stria=.54*fbm(vec3(d.x*2.7,d.y*44.+shear*4.2+curl*2.4,d.z*2.7)+offset)+.46*fbm(vec3(d.x*8.,d.y*118.+shear*11.,d.z*8.)+offset);
  float high=`).replace(".4+.2*sin(lat)+.13*sin(3.2*lat)+.4*(stria-.4)",".4+.13*sin(lat*.7+shear*2.)+.08*sin(2.3*lat+shear*3.)+.85*(stria-.45)").replace("stria*.9+.24*sin(lat*4.)+.4*clouds-.28","(stria-.36)*1.5+.12*sin(lat*1.3)+.22*(shear-.4)");if(r0.length<Fh.length+200)throw Error("Planet shader has changed");var Dl=`vec2 coord(vec3 d){return vec2(atan(d.x,-d.z)*.15915494,asin(clamp(d.y,-1.,1.))*.31830989)+.5;}
`;function s0(n,t,e,i){let s=new ve(i,i/2,{depthBuffer:!1,wrapS:Sn,minFilter:je,generateMipmaps:!0}),r=new Ue(new gi(2,2),new ke({uniforms:t,vertexShader:Uh,fragmentShader:e,depthTest:!1}));r.frustumCulled=!1;let o=n.getRenderTarget(),a=n.xr.enabled;try{n.xr.enabled=!1,n.setRenderTarget(s),n.render(r,new xi)}finally{n.setRenderTarget(o),n.xr.enabled=a,r.material.dispose(),r.geometry.dispose()}return s}var A_=`varying vec3 ray;
void main(){
  ray=position;
  vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*ray,1.);
  gl_Position=p.xyww;
}`,o0=`
varying vec3 ray;
uniform sampler2D deepMap, globe;
uniform vec3 sun,starColor,planet,tint,surface,cloud,ringN,moon,moonB;
uniform float size, dustBands, spin,seed,moonSize,ringWidth,biome;
uniform mat3 tilt;
uniform bool screenOutput;
`+Dl+`vec3 panorama(sampler2D map,vec2 uv){
  vec2 dx=dFdx(uv),dy=dFdy(uv);
  dx.x-=round(dx.x);dy.x-=round(dy.x);
  return textureGrad(map,uv,dx,dy).rgb;
}
vec3 hash33(vec3 p){
  p=fract(p*vec3(.1031,.1030,.0973));
  p+=dot(p,p.yxz+33.33);
  return fract((p.xxy+p.yxx)*p.zyx);
}
vec3 stars(vec3 d,float k,float threshold,float scale){
  vec3 p=d*k+seed;
  vec3 c=floor(p),r=hash33(c);
  float f=length(fract(p)-.12-.76*r);
  float br=fract(98.32*r.x+65.53*r.y);
  float v=smoothstep(threshold,1.,br);
  float sz=scale*(.47+.5*r.z);
  float l=exp(-f*f/(sz*sz));
  return mix(vec3(.4,.72,1.3),vec3(1.,.75,.52),r.z)*v*(l*2.4+.064*exp(-f*f/(sz*sz*10.)));
}
float rings(float r){
  float t=(r-1.15)*ringWidth;
  float a=smoothstep(0.,.115,t)*(1.-smoothstep(.84,1.,t));
  float streak=.065*sin(109.*t+seed)+.045*sin(t*377.+sin(t*160.)*2.)+.042*sin(t*721.+seed);
  float footprint=fwidth(t);
  a*=.49+.15*sin(21.*t+seed)+.09*sin(43.*t+seed)+streak*(1.-smoothstep(.0012,.008,footprint));
  a*=1.-.94*smoothstep(.49,.5,t)*(1.-smoothstep(.55,.559,t));
  a*=1.-.84*smoothstep(.74,.742,t)*(1.-smoothstep(.751,.754,t));
  return (a+.1*smoothstep(1.02,1.026,t)*(1.-smoothstep(1.028,1.034,t)))*(1.-smoothstep(.011,.078,footprint));
}
vec3 satellite(vec3 col,vec3 d,vec3 center,float radius){
  float q=dot(d,center);
  vec3 delta=d*q-center;float h=length(delta)/radius;
  if(h>1.||q<0.)return col;
  vec3 n=delta/radius-d*sqrt(max(0.,1.-h*h));
  vec3 tex=panorama(globe,coord(n));
  vec3 light=normalize(sun-.74*center+vec3(.03,.27,0.));
  float sunlit=pow(max(0.,dot(n,light)),.84);
  return vec3(.005,.007,.014)+vec3(.76,.67,.59)*sunlit*(.05+tex.x*.33+tex.z*.48)
    +vec3(.064,.12,.19)*pow(h,13.)*max(0.,dot(n,light)+.24);
}
void main(){
  vec3 d=normalize(ray);
  vec2 uv=coord(d);
  vec3 bg=panorama(deepMap,uv);
  vec3 col=vec3(.0012,.0023,.0054)+bg*bg*.48;
  col+=stars(d,156.,.74,.105)*.71+stars(d,395.,.84,.138)*.33+stars(d,78.,.87,.083)*1.24;
  float sd=length(d-sun);
  col+=starColor*starColor*(.008/(.012+sd*sd*3.)+.23*exp(-sd*12.)+3.*exp(-sd*87.));
  col+=starColor*5.8*(1.-smoothstep(.013,.015,sd));
  col=satellite(col,d,moonB,moonSize*.58);
  float q=dot(d,planet);
  vec3 delta=d*q-planet;
  float h=length(delta)/size;
  float hit=100.;
  if(q>0.){
    vec3 terminator=normalize(delta);
    float day=clamp(dot(terminator,sun)+.32,.0,1.);
    col+=tint*pow(day,.74)*(.52*exp(-abs(h-1.)*43.)+.14*exp(-abs(h-1.)*8.));
    if(h<1.){
      float z=sqrt(max(0.,1.-h*h));
      vec3 n=delta/size-d*z;
      hit=q-z*size;
      vec3 m=tilt*n;
      vec2 uvP=coord(m)+vec2(spin,0.);
      vec3 tex=panorama(globe,uvP);
      vec3 key=normalize(sun-planet*.74+vec3(.04,.19,0.));
      float shade=dot(n,key);
      float lit=smoothstep(-.16,.5,shade);
      float diff=pow(max(shade,0.),.67);
      float shadow=-dot(n,ringN)/dot(key,ringN);
      if(shadow>0.)diff*=1.-dustBands*.86*rings(length(n+key*shadow));
      vec3 sea=mix(surface,tint,.24)*(.25+.64*tex.b);
      vec3 land=surface*(1.15+tex.b*1.6)+vec3(.16,.095,.044);
      vec3 base=mix(sea,land,tex.r);
      base=mix(base,cloud,smoothstep(.04,1.,tex.g)*.93);
      float shine=pow(max(0.,dot(reflect(-sun,n),-d)),24.)*(1.-tex.r)*(1.-tex.g);
      float atm=pow(1.-z,3.);
      vec3 night=vec3(.002,.004,.013)+tint*.024*(.2+tex.b)+base*.013;
      col=night+base*(.69*diff+.036*lit)+shine*vec3(1.,.72,.45)*.34;
      col+=tint*(.065*lit+.075*pow(1.-abs(shade),5.)+atm*.8*(.06+day));
      if(biome==2.){
        float lava=smoothstep(.35,.68,tex.b)*exp(-abs(tex.g*.72+tex.b*.55-.41)*78.);
        col+=vec3(2.44,.37,.036)*lava*(.35+.65*tex.r);
      }
      col+=vec3(.74,.86,1.)*pow(1.-z,10.)*(.04+day)*1.7;
    }
  }
  float dist=dot(planet,ringN)/dot(d,ringN);
  if(dist>0. && dist<hit){
    vec3 v=(d*dist-planet)/size;
    float r=length(v);
    if(r>1.15 && r<2.1){
      float s=dot(v,sun);
      float light=s<0.?smoothstep(.92,1.08,length(v-s*sun)):1.;
      vec3 c=mix(vec3(.7,.57,.45),tint,.37)*(.07+light*(.38+.14*sin(32.*r)));
      col=mix(col,c,rings(r)*dustBands*smoothstep(.017,.115,abs(dot(d,ringN))));
    }
  }
  col=satellite(col,d,moon,moonSize);
  if(screenOutput) col=pow(col/(1.+col),vec3(.455));
  gl_FragColor=vec4(col,1.);
}`,g_=[[1194090,5515861,14126454,3772372,1458538,12048356],[1196892,2504049,7058125,4896465,1524564,15325624],[1980003,6894152,13533018,15042117,8337188,16765094],[2702696,2959456,8946391,8752632,2828124,13485307],[1256801,2510967,12088135,4367359,1522541,12641023]],x_=[[1,.82,.61],[.86,.85,.96],[1.18,.78,.49],[1.06,.81,.65],[.81,.845,1.035]];function __(n,t){let e=n.sky,i=Me((e?.seed??n.seed)+"/sky"),s=i.pick(g_),[r,o,a,l,c,h]=s.map(S=>new Ct(S)),u=i()<.43?1:0,d=Tt(i.range(.79,.88),i.range(.018,.19),i.range(-.59,-.41)).normalize(),p=Tt(i.range(.06,.34),i.range(.12,.34),-1).normalize(),A=i.range(-.41,.4),g=new Lt().setFromMatrix4(new ie().makeRotationZ(A)),f=Tt(Math.sin(A),Math.cos(A),i.range(.28,.65)).normalize(),m=i.range(.31,.445),y={randomMap:t,mist:r,dust:o,haze:a,tint:l,surface:c,cloud:h,planet:p,sun:d,tilt:g,ringN:f,angle:i.range(-.53,.61),offset:Tt(i()*91,i()*73,i()*63),size:m,bands:u,dustBands:i.range(.39,.91),spin:0,seed:i()*49,moonSize:i.range(.042,.078),screenOutput:!1,moon:Tt(.62,i.range(.13,.36),-.92).normalize(),moonB:Tt(-.35,.028,-.93).normalize(),ringWidth:i.range(1.21,2.38)},M=Me((e?.seed??n.seed)+"/system"),v=y.biome=e?.biome??Math.floor(M()*5);return v===1?(p.set(M.range(.11,.37),-.54,-1).normalize(),y.size=.61,y.dustBands=0,y.bands=0,y.moonSize*=.47,l.setHex(5683934),c.setHex(1524067),h.setHex(12445680),d.set(.64,.36,-.77).normalize()):v===2?(p.set(.22,.15,-1).normalize(),y.size=.357,y.dustBands=0,y.bands=0,r.setHex(6498595),a.setHex(15898964),l.setHex(14639141),c.setHex(1904657),h.setHex(5520178),d.set(.85,-.129,-.58).normalize(),y.moon.set(.82,.31,-.86).normalize()):v===3?(y.bands=1,y.size=.478,y.dustBands=.36,p.set(.76,.19,-1).normalize(),f.set(-.68,.64,.34).normalize(),d.set(.08,.14,-1).normalize(),y.moon.set(.28,-.04,-.83).normalize(),l.setHex(5427149),c.setHex(1201505),h.setHex(13691342),r.setHex(1459795),o.setHex(2385262),a.setHex(9025694)):v===4&&(p.set(.09,.086,-1).normalize(),y.size=.256,y.bands=1,y.dustBands=.91,f.set(.86,.43,.45).normalize(),y.moon.set(.76,.07,-.76).normalize(),d.set(.55,.38,-.88).normalize(),c.setHex(3297685),l.setHex(9159149),o.setHex(5582690),a.setHex(8816601)),e?.colours&&[r,o,a,l,c,h].forEach((S,_)=>S.setHex(e.colours[_])),e?.planet?(p.set(...e.planet).normalize(),d.set(...e.sun).normalize(),y.size=e.size):v!==0&&(p.x+=M.range(-.126,.133),p.normalize(),y.size*=M.range(.86,1.17),d.y+=M.range(-.14,.073),d.normalize()),y.starColor=new Ct(...x_[v]),e&&y.starColor.lerp(new Ct(.98,.96,.96),.55),y}function v_({planet:n,size:t,sun:e,surface:i,tint:s,cloud:r,mist:o,dust:a,haze:l,starColor:c}){let h=e.clone().addScaledVector(n,-.74).add(Tt(.04,.19,0)).normalize(),u=.5-.5*n.dot(h),d=g=>g.multiplyScalar(1/Math.max(.001,g.r,g.g,g.b)),p=d(s.clone().lerp(i,.33)).lerp(r,.2).multiplyScalar(t*t*(.29+.29*u)),A=d(o.clone().lerp(a,.48).lerp(l,.16)).multiplyScalar(.027);return{starColor:c,ambient:A,bounce:p,planet:n,limb:Math.sqrt(1-t*t)}}var y_=o0.replace("vec3 bg=panorama(deepMap,uv);",`vec3 bg=panorama(deepMap,uv);
  bg=mix(vec3(dot(bg,vec3(.25,.45,.3))),bg,.6)*.74;`).replace("vec3 base=mix(sea,land,tex.r);","vec3 base=mix(sea,land,tex.r);base=mix(vec3(dot(base,vec3(.25,.6,.15))),base,.72);").replace("col+=tint*(.065*lit+","col+=mix(vec3(dot(tint,vec3(.25,.6,.15))),tint,.7)*(.065*lit+").replace("*(.52*exp(-abs(h-1.)*43.)+.14*exp(-abs(h-1.)*8.))","*(.4*exp(-abs(h-1.)*62.)+.07*exp(-abs(h-1.)*9.))");function mS(n,t,e,i,s,r){let o=__(e,i),a=Object.fromEntries(Object.entries(o).map(([d,p])=>[d,{value:p}])),l=s0(t,a,m_,s?2048:4096),c=s0(t,a,r?r0:Fh,s?1024:2048);a.deepMap={value:l.texture},a.globe={value:c.texture};let h=new Ue(new Ii(2,2,2),new ke({uniforms:a,vertexShader:A_,fragmentShader:r?y_:o0,side:Ge,depthWrite:!1,depthTest:!1}));h.frustumCulled=!1,h.renderOrder=-9999,n.add(h),e.sun=o.sun,e.light=v_(o);let u=r?.(t,a);return e.light.around=u?.texture,{update(d,p){a.spin.value=d*12e-5,a.screenOutput.value=p},dispose(){n.remove(h),h.geometry.dispose(),h.material.dispose(),l.dispose(),c.dispose(),u?.dispose()}}}function _S(n,t=.38){let e=n.r*.2126+n.g*.7152+n.b*.0722;return n.lerp(new Ct(e*1.04,e,e*.95),t)}function M_(n){let t=n/1024,e=Me("dry dock"),i=Me("paint shop"),s=()=>{let h=document.createElement("canvas");return h.width=h.height=n,h.getContext("2d",{alpha:!1})},r=s(),o=s();r.fillStyle="rgb(120,128,120)",o.fillStyle="#000",r.fillRect(0,0,n,n),o.fillRect(0,0,n,n);function a(h,u,d,p,A,g){h.fillStyle=g,u=Math.round(u*t),d=Math.round(d*t),p=Math.max(1,Math.round(p*t)),A=Math.max(1,Math.round(A*t));for(let f of u+p>n?[0,-n]:[0])for(let m of d+A>n?[0,-n]:[0])h.fillRect(u+f,d+m,p,A)}let l=(h,u,d,p,A,g,f)=>a(r,h,u,d,p,`rgb(${A|0},${g|0},${f|0})`);function c(h,u,d,p,A,g,f,m){let y=A>1?1.1:.6;if(l(h,u,d,p,g-(A>1?44:20),f-(A>1?20:7),180),l(h+y,u+y,d-y*2,p-y*2,g,f,m),A&&d*p>900&&e()<.86){let S=d>p?e()<.8:e()<.2,_=e.range(.28,.72),x=()=>[g+e.range(-13,13),f+e.range(-7,7),m+e.range(-34,34)];S?(c(h+1,u+1,d*_-1,p-2,A-1,...x()),c(h+d*_,u+1,d*(1-_)-1,p-2,A-1,...x())):(c(h+1,u+1,d-2,p*_-1,A-1,...x()),c(h+1,u+p*_,d-2,p*(1-_)-1,A-1,...x()));return}let M=e();if(d>16&&p>10)if(M<.1)for(let S=3;S<d-4;S+=3)l(h+S,u+3,1.4,p-6,g-50,f-46,205);else if(M<.22){l(h+3,u+3,d-6,p-6,g-58,f-40,205);for(let S=0;S<d*p/46;S++){let _=e.range(2,Math.min(13,d*.4)),x=e.range(1.5,Math.min(8,p*.4));l(h+4+e()*Math.max(0,d-8-_),u+4+e()*Math.max(0,p-8-x),_,x,g-e.range(4,50),f-e.range(5,45),e.range(105,200))}}else if(M<.34){let S=Math.min(d,p)*.5;l(h+d/2-S/2-1,u+p/2-S/2-1,S+2,S+2,g-40,f-24,180),l(h+d/2-S/2,u+p/2-S/2,S,S,g+12,f+5,m-10)}else if(M<.42)for(let S=0;S<3;S++)l(h+2,u+3+S*3,d-4,1.6,g+32,f-10,m-20);else M<.49&&a(o,h+1.2,u+1.2,d-2.4,p-2.4,"rgb(150,0,0)");let v=i();if(d>34&&p>14&&v<.2){let S=h+d*.5,_=u+p*.5,x=f+(v<.1?74:-64);if(v<.05)for(let b=-3;b<4;b++)l(S+b*4.2-1,_-3.2,1.9,6.4,g,x,m);else if(v<.1)l(S-7,_-4.4,14,1,g,x,m),l(S-7,_+3.4,14,1,g,x,m),l(S-7,_-4.4,1,8.8,g,x,m),l(S+6,_-4.4,1,8.8,g,x,m),l(S-1.2,_-1.8,2.4,3.6,g,x,m);else if(v<.15)for(let b=0;b<d-8;b+=6.4)l(h+4+b,u+p-5.4,3.2,2.2,g,x,m);else l(S-.7,_-5,1.4,10,g,x,m),l(S-5,_-.7,10,1.4,g,x,m)}if(e()<.6)for(let S=3;S<d-3;S+=5.2)for(let _ of[2.6,p-3.6])l(h+S,u+_,.8,.8,g-18,f-6,150)}for(let h=0;h<1024;){let u=Math.min(1024-h,e.range(38,120)),d=e()*160,p=d+1024;for(;d<p-1;){let A=e.range(70,260);p-d-A<60&&(A=p-d),c(d%1024,h,A,u,3,128+e.range(-16,16),128+e.range(-15,15),e.range(92,152)),d+=A}if(u>60&&e()<.62){let A=h+u*.5;for(let g=0;g<1024;){let f=e.range(18,120);if(e()<.42)for(let m=0;m<f;m+=4.1)l(g+m,A,2.6,1.7,70,70,60),e()<.56&&a(o,(g+m)%1024,A,2.4,1.5,`rgb(0,${120+e()*135|0},0)`);g+=f+e.range(10,130)}}h+=u}return[r.canvas,o.canvas]}var S_=Pl+`
varying vec2 vUv;
uniform sampler2D shape,stuff;
uniform float texel;
uniform bool second;
float at(vec2 d){return textureLod(shape,vUv+d*texel,0.).r;}
// Noise that repeats with the tile.
float grain(vec2 p,float n){
  vec2 a=p*n,i=floor(a),f=a-i;f*=f*(3.-2.*f);
  #define cell(d) texelFetch(randomMap,ivec2(mod(i+d,n))&255,0).r
  return mix(mix(cell(vec2(0.)),cell(vec2(1.,0.)),f.x),mix(cell(vec2(0.,1.)),cell(vec2(1.)),f.x),f.y);
  #undef cell
}
void main(){
  vec4 s=textureLod(shape,vUv,0.);
  float wide=textureLod(shape,vUv,3.5).r,far=textureLod(shape,vUv,5.5).r;
  float dust=.5*grain(vUv,256.)+.3*grain(vUv.yx,512.)+.2*grain(vUv,1024.);
  float cloud=.6*grain(vUv+.3,32.)+.4*grain(vUv.yx,64.);
  if(!second){
    vec2 slope=vec2(at(vec2(-1.,0.))-at(vec2(1.,0.)),at(vec2(0.,-1.))-at(vec2(0.,1.)));
    slope+=.5*vec2(at(vec2(-1.,1.))-at(vec2(1.,1.)),at(vec2(1.,-1.))-at(vec2(1.,1.)));
    slope+=(vec2(grain(vUv,512.),grain(vUv.yx,512.))-.5)*.05;
    gl_FragColor=vec4(clamp(slope*1.15,-1.,1.)*.5+.5,clamp(s.b+(dust-.5)*.24+(cloud-.5)*.2,0.,1.),s.r);
  }else{
    vec4 m=textureLod(stuff,vUv,0.);
    // Raised edges lose their paint first. Dirt gathers in the joints and
    // runs along the hull from them.
    float edge=clamp((s.r-wide)*4.5,0.,1.),hollow=clamp((far-s.r)*3.2,0.,1.);
    float run=textureLod(shape,vUv-vec2(.006,0.),4.).r;
    float dirt=clamp(hollow*.9+max(0.,far-run)*3.+(cloud-.52)*.8,0.,1.);
    float scratch=step(.972,grain(vUv*vec2(1.,8.),128.))*step(.55,cloud);
    gl_FragColor=vec4(s.g,clamp(m.r+smoothstep(.34,.62,edge*(.35+dust))*.9+scratch*.6,0.,1.),m.g,dirt);
  }
}`;function zh(n,t,e,i,s){let r=new Ue(new gi(2,2),new ke({uniforms:i,vertexShader:Uh,fragmentShader:e,depthTest:!1,depthWrite:!1}));r.frustumCulled=!1;let o=n.getRenderTarget(),a=n.xr.enabled;try{n.xr.enabled=!1;for(let l=0;l<(s?.count??1);l++)s&&(i[s.name].value=(l+.5)/s.count),n.setRenderTarget(t,s?l:0),n.render(r,new xi)}finally{n.setRenderTarget(o),n.xr.enabled=a,r.material.dispose(),r.geometry.dispose()}}function vS(n,t,e){let i=e?1024:2048,s=M_(i).map(o=>{let a=new wr(o);return a.colorSpace=zn,a.wrapS=a.wrapT=Sn,a.flipY=!1,a.generateMipmaps=!0,a.minFilter=je,a}),r=[!1,!0].map(o=>{let a=new ve(i,i,{depthBuffer:!1,wrapS:Sn,wrapT:Sn,minFilter:je,generateMipmaps:!0,anisotropy:e?2:8});return zh(n,a,S_,{shape:{value:s[0]},stuff:{value:s[1]},randomMap:{value:t},texel:{value:1/i},second:{value:o}}),a.texture});for(let o of s)o.dispose();return{relief:r[0],stock:r[1]}}var b_=Dl+`
varying vec2 vUv;
uniform sampler2D deepMap;
uniform vec3 sun,planet,starColor,tint,surface,cloud;
uniform float size;
void main(){
  vec2 a=(vUv-.5)*vec2(6.2831853,3.14159265);
  vec3 d=vec3(sin(a.x)*cos(a.y),sin(a.y),-cos(a.x)*cos(a.y));
  vec3 gas=textureLod(deepMap,coord(d),3.).rgb;
  vec3 col=gas*gas*1.15+vec3(.006,.009,.014);
  float q=dot(d,planet),h=length(d*q-planet)/size;
  if(q>0.&&h<1.){
    vec3 n=(d*q-planet)/size-d*sqrt(max(0.,1.-h*h));
    float lit=max(0.,dot(n,normalize(sun-planet*.74+vec3(.04,.19,0.))));
    col=mix(mix(surface,tint,.4),cloud,.35)*lit*1.15+tint*.02;
  }
  float s=max(0.,dot(d,sun));
  col+=starColor*(1.1*pow(s,90.)+.16*pow(s,9.));
  gl_FragColor=vec4(col,1.);
}`;function yS(n,t){let e=n.extensions.has("EXT_color_buffer_float")||n.extensions.has("EXT_color_buffer_half_float"),i=new ve(256,128,{depthBuffer:!1,type:e?dn:tn,wrapS:Sn,minFilter:je,generateMipmaps:!0});return zh(n,i,b_,t),i}var ni=32,ii=8,w_=`
precision highp sampler2D;
varying vec2 vUv;
uniform sampler2D depths;
uniform vec3 lo,hi,side[${ni}],top[${ni}],ahead[${ni}];
uniform float layer,reach;
void main(){
  vec3 p=mix(lo,hi,vec3(vUv,layer));
  float open=0.;
  for(int i=0;i<${ni};i++){
    vec2 at=vec2(dot(p,side[i]),dot(p,top[i]))/reach*.5+.5;
    vec2 tile=vec2(float(i%${ii}),float(i/${ii}));
    float seen=textureLod(depths,(tile+at)/vec2(${ii}.,${ni/ii}.),0.).r;
    open+=smoothstep(-.012,.004,seen-(dot(p,ahead[i])/reach*.5+.5));
  }
  gl_FragColor=vec4(open/${ni}.);
}`;function MS(n,t,e){let{geo:i,solids:s}=t,r=new Oe;for(let b of s)r.union(b.box);r.expandByScalar(.03);let o=r.getSize(Tt()),a=e?.016:.0105,l=["x","y","z"].map(b=>Math.max(8,Math.ceil(o[b]/a))),c=.78,h=e?96:176,u=new ve(h*ii,h*ni/ii,{minFilter:Ae,magFilter:Ae,depthTexture:new Un(h*ii,h*ni/ii,fn)}),d=new Bs(-c,c,c,-c,0,c*2),p=new Ls({side:sn,colorWrite:!1}),A=new Ue(i,p);A.frustumCulled=!1;let g=[],f=[],m=[],y=n.getRenderTarget(),M=n.xr.enabled,v=n.autoClear,S={...i.drawRange};i.setDrawRange(0,s.at(-1).end);try{n.xr.enabled=!1,n.setRenderTarget(u),n.clear(),n.autoClear=!1;for(let b=0;b<ni;b++){let C=1-(b+.5)*2/ni,w=b*2.39996,R=Math.sqrt(1-C*C);d.position.set(Math.cos(w)*R,C,Math.sin(w)*R).multiplyScalar(c),d.up.set(Math.abs(C)>.9?1:0,Math.abs(C)>.9?0:1,0),d.lookAt(0,0,0),d.updateMatrixWorld();let I=[Tt(),Tt(),Tt()];d.matrixWorld.extractBasis(...I),g.push(I[0]),f.push(I[1]),m.push(I[2].negate()),u.viewport.set(b%ii*h,Math.floor(b/ii)*h,h,h),n.setRenderTarget(u),n.render(A,d)}}finally{n.autoClear=v,n.setRenderTarget(y),n.xr.enabled=M,i.setDrawRange(S.start,S.count),p.dispose()}let _=new _r(...l,{depthBuffer:!1,format:ks}),x=_.texture;return x.minFilter=x.magFilter=we,x.generateMipmaps=!1,x.wrapR=x.wrapS=x.wrapT=yn,zh(n,_,w_,{depths:{value:u.depthTexture},lo:{value:r.min},hi:{value:r.max},side:{value:g},top:{value:f},ahead:{value:m},layer:{value:0},reach:{value:c}},{name:"layer",count:l[2]}),u.depthTexture.dispose(),u.dispose(),{target:_,lo:r.min,size:r.getSize(Tt())}}function SS(n,t){let e=n.attributes.position.array,i=n.attributes.normal.array,s=n.attributes.zone.array,r=new Map,o=Math.cos(t),a=h=>Math.round(e[h*3]*8e3)+","+Math.round(e[h*3+1]*8e3)+","+Math.round(e[h*3+2]*8e3);Array.from(s,(h,u)=>h<0||h>31?null:a(u)).forEach((h,u)=>{if(h){let d=r.get(h);d?d.push(u):r.set(h,[u])}});let c=i.slice();for(let h of r.values())for(let u of h){let d=0,p=0,A=0;for(let f of h)i[u*3]*i[f*3]+i[u*3+1]*i[f*3+1]+i[u*3+2]*i[f*3+2]<o||(d+=i[f*3],p+=i[f*3+1],A+=i[f*3+2]);let g=Math.hypot(d,p,A)||1;c[u*3]=d/g,c[u*3+1]=p/g,c[u*3+2]=A/g}i.set(c),n.attributes.normal.needsUpdate=!0}var bS=[new Jt(.3,.43,.86,.8),new Jt(.24,.46,.9,.76),new Jt(.6,.2,.8,.7)],wS=[1,.6,.5],TS="tile=max(.9,.27*pow(length(instanceMatrix[0].xyz),.62));",ES=Dl+`
precision highp sampler3D;
uniform sampler2D relief,stock,around;
uniform sampler3D shadeMap;
uniform vec3 shadeLo,shadeSize;
uniform vec4 make;
uniform float seam;
varying float tile;
uniform bool shaded;
vec3 surroundings(vec3 d,float blur){return textureLod(around,coord(d),blur).rgb;}
// Split-sum approximation of the reflected share (Karis).
vec2 reflected(float nv,float rough){
  vec4 r=rough*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04);
  float a=min(r.x*r.x,exp2(-9.28*nv))*r.x+r.y;
  return vec2(-1.04,1.04)*a+r.zw;
}
vec3 glint(vec3 n,vec3 v,vec3 l,float rough,vec3 f0){
  vec3 h=v+l;h/=max(length(h),1e-3);
  float nl=max(dot(n,l),0.),nv=max(dot(n,v),.02),nh=max(dot(n,h),0.),a=rough*rough,a2=a*a;
  float d=nh*nh*(a2-1.)+1.;
  float vis=.5/(nl*sqrt(nv*nv*(1.-a2)+a2)+nv*sqrt(nl*nl*(1.-a2)+a2)+1e-4);
  return min(vec3(2.4),(f0+(1.-f0)*pow(clamp(1.-dot(v,h),0.,1.),5.))*(a2/(3.1416*d*d+1e-6))*vis*nl);
}
float sunlight(){
  // Further off the plating where the light only grazes it. Each tap weighs
  // the texels under it, which turns the steps along an edge into a soft line.
  float slant=1.-max(0.,dot(normalize(rawNormal),normalize(-vec3(shadow[0].z,shadow[1].z,shadow[2].z))));
  vec3 p=(shadow*vec4(vLocal+normalize(rawNormal)*(.0016+.0034*slant),1.)).xyz*.5+.5;
  ivec2 size=textureSize(depthMap,0);
  vec2 at=p.xy*vec2(size)-.5,cell=floor(at+.5),f=at+.5-cell;
  float o=0.;
  for(int x=0;x<3;x++)for(int y=0;y<3;y++){
    float weight=(x==0?1.-f.x:x==1?1.:f.x)*(y==0?1.-f.y:y==1?1.:f.y);
    o+=weight*step(p.z-.0004,texelFetch(depthMap,clamp(ivec2(cell)+ivec2(x-1,y-1),ivec2(0),size-1),0).r);
  }
  return o*.25;
}
`,CS=`
  }else if(lamp<.5){
    vec3 dp1=dFdx(vWorld),dp2=dFdy(vWorld);
    vec3 flat3=cross(dFdx(vLocal),dFdy(vLocal)),absN=abs(flat3)/max(length(flat3),1e-20);
    vec2 uv=absN.x>max(absN.y,absN.z)?vLocal.zy:absN.y>absN.z?vLocal.xz:vLocal.xy;
    if(lip>0.||internalFace>.5)n=normalize(cross(dp1,dp2));
    uv*=tile;
    // Read far out of focus, the plating turns into broad cut faces: stone has
    // no hatches, louvres or rivets.
    float blur=gem?4.2:0.;
    vec4 rough1=texture2D(relief,uv,blur),stock1=texture2D(stock,uv,blur);
    const vec4 evenRelief=vec4(.5,.5,.47,.5),evenStock=vec4(.5,0.,0.,.12);
    rough1=mix(evenRelief,rough1,seam);stock1=mix(evenStock,stock1,seam);
    vec4 rough2=vec4(.5,.5,.5,.5),stock2=vec4(.5,0.,0.,0.);
    if(!small||reflections){rough2=texture2D(relief,uv.yx*4.7+.37,blur);stock2=texture2D(stock,uv.yx*4.7+.37,blur);
      rough2=mix(evenRelief,rough2,seam);stock2=mix(evenStock,stock2,seam);}
    plate=vec4(rough1.a,stock1.r,rough1.b,stock1.g);fine=vec4(rough2.a,stock2.r,rough2.b,stock2.g);
    // Slopes of both layers in the frame of the surface.
    vec2 slope=(rough1.xy-.5)*2.+(rough2.yx-.5)*.9;
    vec2 st1=dFdx(uv),st2=dFdy(uv);
    vec3 q1=cross(dp2,n),q0=cross(n,dp1),tu=q1*st1.x+q0*st2.x,tv=q1*st1.y+q0*st2.y;
    vec3 even=n;
    float stretch=max(dot(tu,tu),dot(tv,tv));
    if(stretch>0.)n=normalize(n-(tu*slope.x+tv*slope.y)*inversesqrt(stretch)*1.05*sign(dot(cross(dp1,dp2),even)));
    float nv=clamp(dot(n,v),.02,1.);
    // Shade from the hull itself. Open corners also tell where paint wears.
    float open=.75,corner=0.;
    if(shaded){
      float seen=texture(shadeMap,(vLocal+even0*.013-shadeLo)/shadeSize).r;
      open=clamp(seen*1.85-.05,.03,1.);corner=smoothstep(.55,.74,seen);
      if(damage>0.)open=max(open,.3);
    }
    float dirt=max(stock1.a*.95,stock2.a*.6);
    float weather=noise3(vLocal*vec3(5.,23.,23.)+tile),strata=.5,grit=.5;
    if(gem){
      // Clouds and layers inside the stone, and no bare metal.
      weather=smoothstep(.15,.85,.45*weather+.55*noise3(vLocal*vec3(17.,61.,31.)+weather*3.2));
      stock1.g=0.;stock2.g=0.;
      // Strata and mineral grain, as fine on a large ship as on a small one.
      strata=noise3(vLocal*tile*vec3(5.,44.,17.)+weather*1.7);
      grit=noise3(vLocal*tile*vec3(83.,97.,89.));
      n=normalize(n+(vec3(grit,strata,weather)-.5)*vec3(.05,.1,.07));
    }
    float soot=smoothstep(-.3,-.5,vLocal.x)*.55*(1.-.5*weather);
    // Whole sections were painted in different yards and years, and exhaust
    // and leaks have run aft along the plating.
    float yard=.5,streak=.5;
    if(!gem){
      vec2 lot=uv*vec2(.83,1.31);
      yard=noise3(vec3(floor(lot+.35*sin(floor(lot.yx)*2.3)),7.)*3.7+.5);
      streak=noise3(vec3(vLocal.x*tile*2.1,vLocal.yz*tile*37.))*.6+noise3(vec3(vLocal.x*tile*5.3,vLocal.yz*tile*83.))*.4;
      dirt=min(1.,dirt+.55*smoothstep(.52,.8,streak)*(.4+.6*weather));
    }
    float value=dot(base,vec3(.2126,.7152,.0722));
    vec3 paint=mix(vec3(value),base,make.z)*make.w*mix(1.,.085/max(value,.02),.5);
    paint*=(.6+.8*stock1.r)*(.8+.4*stock2.r)*mix(.72,gem?1.55:1.28,weather)*(gem?.8:1.);
    if(!gem)paint*=.74+.52*yard;
    if(gem)paint*=(.6+.8*strata)*(.9+.2*grit);
    // A refitted ship has belts of polished armour round the hull, more of them
    // for every refit, and lamps set into the joints beside them.
    float belts=0.,lamps=0.,near=max(absN.y,absN.z)*smoothstep(.75,.45,absN.x)*step(internalFace,.5);
    if(refit>.5){
      float every=refit>1.5?6.:4.,at=(vLocal.x+.03)*every,far=abs(fract(at)-.5)/every,px=fwidth(vLocal.x)*.75+1e-5;
      float rim=refit>2.5?.026:.019;
      belts=near*(1.-smoothstep(rim-px,rim+px,far));
      float lane=absN.y>absN.z?vLocal.z:vLocal.y,cell=abs(fract(lane*(refit>1.5?46.:34.))-.5),fine=fwidth(lane)*46.;
      float line=1.-smoothstep(.0021,.0021+px+.0008,abs(far-rim-.0052));
      lamps=near*line*mix(1.-smoothstep(.24,.33,cell),.55,smoothstep(.25,.8,fine));
      // From the second on, a row of lamps along the hull as well.
      if(refit>1.5&&absN.y<absN.z){
        float py=fwidth(vLocal.y)+1e-5,run=abs(vLocal.y-.004),dash=abs(fract(vLocal.x*58.)-.5),soft=smoothstep(.25,.8,fwidth(vLocal.x)*58.);
        lamps=max(lamps,near*(1.-smoothstep(.0016,.0016+py+.0006,run))*mix(1.-smoothstep(.2,.3,dash),.5,soft));
      }
      vec3 trim=refit>2.5?vec3(.62,.44,.17):vec3(.42,.45,.5);
      paint=mix(paint,trim*(.55+.6*stock1.r),belts*.85);
      dirt*=1.-.6*belts;
    }
    float bare=clamp(belts*.5+make.x*(.4+1.2*stock1.r)+stock1.g*.75+stock2.g*.3+corner*smoothstep(.42,.66,stock2.r*.55+weather*.55)*.8,0.,1.);
    paint*=1.-.62*dirt;paint=mix(paint,vec3(.012,.012,.013),soot);bare*=(1.-.55*dirt)*(1.-soot);
    float rough=clamp(make.y+(gem?.12+.3*(weather-.45)+.3*(strata-.5)+.1*(grit-.5):0.)+(rough1.b-.47)*.9+(rough2.b-.47)*.35+dirt*.22-bare*.12+soot*.3+(gem?0.:(yard-.5)*.24),gem?.09:.2,.95);
    vec3 alloy=mix(vec3(.5,.51,.52),base*(.42/max(value,.02)),gem?.72:.38);
    vec3 f0=mix(vec3(.04),alloy,bare),matte=paint*(1.-bare);
    float cave=mix(1.,.35,clamp(stock1.a*1.1,0.,1.));
    float direct=shadowed?sunlight():1.;
    if(damage>0.)direct=mix(direct,.85,min(1.,damage));
    float nl=max(0.,dot(n,key));
    // The star. Hard, and with no fill of its own.
    color=starColor*3.75*direct*(matte*nl+glint(n,v,key,rough,f0)*(gem?.12:.42));
    // The sky around, and the day side of the planet.
    vec3 sky=surroundings(n,5.5);
    sky=mix(vec3(dot(sky,vec3(.3,.5,.2))),sky,.45)*1.05+nebula*.22+vec3(.007,.008,.0098);
    float facing=dot(n,planetDir);
    color+=matte*(sky+planetLight*1.5*max(0.,.21+.79*facing))*open*cave;
    vec3 bounceDir=reflect(-v,n);
    vec2 share=reflected(nv,rough);
    float hidden=clamp(pow(nv+open,exp2(-14.*rough-1.))-1.+open,0.,1.)*cave;
    vec3 mirrored=surroundings(bounceDir,1.+rough*4.6)*1.6+planetLight*.5*max(0.,dot(bounceDir,planetDir));
    color+=mirrored*(f0*share.x+share.y)*hidden;
    // A thin edge of sky light parts the dark side from the dark behind it.
    float grazing=pow(clamp(1.-dot(even,v),0.,1.),4.);
    color+=(surroundings(-v,4.5)*1.3+nebula*.6+vec3(.026,.03,.038))*grazing*(.35+.65*bare)*open*(gem?1.5:1.);
    if(gem){
      // Dark polished stone with a trace of film, and light in the cracks.
      vec3 film=.5+.5*cos(6.283*(grazing*.7+vLocal.x*.3+vec3(.62,.38,.2)));
      color+=mix(film,sideColor,.6)*grazing*(sky*.9+starColor*.05*direct);
      if(!small){
        float vein=.55,lit=.55;
        vein=noise3(vLocal*vec3(9.,21.,21.)+3.7);
        if(reflections){
          vein=abs(vein+.4*noise3(vLocal*vec3(31.,57.,57.))-.72);
          lit=smoothstep(.35,.75,noise3(vLocal*vec3(5.,11.,11.)+8.1));
        }else vein=abs(vein-.55);
        color+=sideColor*exp(-vein*260.)*.75*lit*exp(-damage*.6);
      }
    }else if(shaded){
      // Portholes. Warm, few, and what gives away how large the ship is.
      float night=stock1.b*exp(-damage*6.)*(faults>1.5||blackout>0.?.05:1.)*step(absN.y,.86);
      color+=mix(vec3(1.,.72,.42),vec3(.62,.8,1.),step(.62,weather))*night*night*3.2;
    }
    if(lamps>0.){
      float on=exp(-damage*6.)*(faults>1.5||blackout>0.?.05:1.);
      color+=mix(sideColor/max(.3,max(sideColor.r,max(sideColor.g,sideColor.b))),vec3(1.),.28)*lamps*on*(refit>2.5?2.:1.5);
    }
    color+=(fire(burstA,wattA,n)+fire(burstB,wattB,n))*(matte+f0*.6+.02)*1.15;
`,RS=`
  }else{
    // Strips of small fittings behind a grille, instead of one glowing slab.
    vec3 grid=abs(fract(vLocal*tile*vec3(23.,31.,31.))-.5);
    vec3 absN=abs(cross(dFdx(vLocal),dFdy(vLocal)));
    vec2 bars=absN.x>max(absN.y,absN.z)?grid.zy:absN.y>absN.z?grid.xz:grid.xy;
    vec2 soft=fwidth(vLocal.xy+vLocal.z)*tile*31.+.02;
    float cell=(1.-smoothstep(.36-soft.x,.36+soft.x,bars.x))*(1.-smoothstep(.3-soft.y,.3+soft.y,bars.y));
    if(gem){
      // A crystal lit from within: deep where it is seen at an angle, with
      // flaws that catch the light.
      float depth=clamp(dot(normalize(vNormal),normalize(cameraPosition-vWorld)),0.,1.);
      float flaw=noise3(vLocal*vec3(37.,83.,83.)*(.4+.12*tile));
      color*=(.1+.5*depth*depth)*(.35+1.25*smoothstep(.2,.85,flaw));
    }
    else color*=mix(.05+.75*cell,.42,smoothstep(.25,.8,max(soft.x,soft.y)))*.6;
`;var T_=[null,{W:.066,H:.05,nose:.5,beam:[[-.46,.8],[-.3,1],[-.02,.88],[.16,.5],[.5,.3]],high:[[-.46,.8],[-.2,1],[.1,.9],[.3,.66],[.5,.42]]},{W:.08,H:.058,nose:.515,beam:[[-.46,.85],[-.28,1.08],[-.05,.82],[.14,.6],[.24,.62],[.34,1.42],[.45,1.36],[.515,.94]],high:[[-.46,.84],[-.25,1.04],[.1,.8],[.24,.78],[.36,.86],[.515,.5]]},{W:.112,H:.08,nose:.35,beam:[[-.46,.82],[-.25,1.02],[.1,1.04],[.27,.86],[.35,.56]],high:[[-.46,.86],[-.2,1],[.12,.92],[.3,.66],[.35,.5]]},{W:.096,H:.062,nose:.5,beam:[[-.46,.96],[-.25,1.06],[.1,.92],[.36,.62],[.5,.36]],high:[[-.46,.9],[-.2,1],[.2,.92],[.4,.62],[.5,.4]]}];function a0(n,t){let e=1;for(;e<n.length-1&&n[e][0]<t;)e++;let[i,s]=n[e-1],[r,o]=n[e];return Zd(s,o,Mi((t-i)/(r-i),0,1))}function l0(n,t,e,i,s=!1){let r=n.box.bind(n),o=n.loft.bind(n),a=T_[e],l=a.W*t.arm,c=a.H,h=t.color.clone().lerp(new Ct(1,.92,.79),.64).multiplyScalar(2.6),u=s?11844276:i.pick([8488325,5988968,6910071,7566186]),d=s?2062922:i.pick([7487539,10123342,6046261,4150627]),p=new Ct(.25,1,.5).multiplyScalar(2.4),A=P=>c*a0(a.high,P),g=P=>l*a0(a.beam,P),f=P=>{P(-1),P(1)},m=[-.458,-.3,-.05,.12,.25,.35,a.nose].filter((P,B,G)=>!B||P>G[B-1]&&P<=a.nose);o(m.map(P=>[P,0,0,A(P)*1.38,g(P)*1.6]),3159612,.48);let y=e>2?11:9,M=(a.nose-.004+.427)/y;for(let P=0;P<y;P++){let B=-.427+P*M,G=B+M-.006,J=(B+G)/2,et=P===3?d:i.pick([u,u,5988968,8488325]),q=(it,at)=>[it,-.002,0,A(it)*1.68*at,g(it)*1.81*at];o([q(B,.92),q(B+.007,1),q(J,1.012),q(G-.007,1),q(G,.896)],et,.63),f(it=>{let at=g(J)*.67*it;r(J,A(J)*.7,at,M*.6,.014,.015,3159612);for(let vt=0;vt<4;vt++)r(B+.018+vt*.013,A(B)*.78,at,.007,.012,.014,vt===1?5988968:1382686)})}f(P=>{for(let B=0;B<14;B++){let G=-.396+B*.052;if(G>a.nose-.05)break;let J=g(G)*P;if(r(G,-.004,J*.89,.05,A(G)*.32,.017,527376),r(G,.008,J*.946,.049,.003,.012,5988968),B%3&&r(G+.006,7e-4,J*.98,.026,.0018,.003,h),e>1)for(let et=0;et<4;et++)r(G-.021+et*.014,-.003,J*.99,.003,A(G)*.24,.004,et%2?5988968:3159612)}});let v=(P,B,G,J,et,q=u)=>{o([[P-et*.5,B,G,J*1.5,J*1.5],[P-et*.32,B,G,J*1.95,J*1.8],[P+et*.12,B,G,J*1.9,J*1.75],[P+et*.42,B,G,J*1.35,J*1.2],[P+et*.5,B,G,J*.8,J*.72]],q,.58);for(let it=0;it<4;it++)r(P-et*.3+it*et*.13,B,G,et*.045,J*2.05,J*1.9,it===2?d:3159612,.6);n.engine(P-et*.5-J*.75,B,G,J,t.color)};s?S():{1:_,2:x,3:b,4:C}[e]();function S(){f(P=>{for(let B of[-.17,-.055]){n.tube(B,.004,P*.094,.098,.074,u,14);for(let G of[-.036,.036])n.tube(B+G,.004,P*.094,.008,.079,d,14);n.tube(B,.004,P*.094,.006,.0785,p,14)}o([[-.42,.004,P*.04,.03,.05],[-.36,.008,P*.09,.03,.07],[-.24,.006,P*.09,.024,.05]],3159612,.5),v(-.33,.004,P*.1,.036,.17),o([[.1,.004,P*.05,.05,.05],[.17,.008,P*.12,.04,.04],[.215,.01,P*.142,.036,.034]],u,.5),n.tube(.215,.01,P*.142,.03,.05,d,12),o([[.22,.01,P*.142,.03,.026],[.36,.012,P*.138,.026,.022],[.45,.01,P*.112,.022,.02]],u,.5),o([[.25,.027,P*.142,.004,.008],[.4,.027,P*.132,.004,.008]],p,.5,4),n.tube(.45,.01,P*.112,.024,.036,d,12),o([[.455,.01,P*.11,.018,.018],[.5,.006,P*.084,.014,.012],[.515,.004,P*.07,.006,.006]],5988968,.5),r(.508,.005,P*.076,.008,.01,.012,p)});for(let P=0;P<4;P++)for(let B of[-1,1])r(.19+P*.044,.034,B*.022,.034,.006,.03,3159612,.4),o([[.177+P*.044,.043,B*.022,.006,.008],[.192+P*.044,.044,B*.022,.009,.02],[.207+P*.044,.043,B*.022,.004,.006]],P%2?u:d,.5,6);for(let P of[-1,1])r(-.1,P*.046,0,.1,.006,.026,p,.2),r(-.1,P*.046,0,.028,.006,.084,p,.2);n.engine(-.5,0,0,.056,t.color)}function _(){f(P=>{o([[-.4,.008,P*.05,.03,.05],[-.33,.012,P*.1,.026,.075],[-.2,.012,P*.1,.022,.06],[-.14,.006,P*.05,.02,.04]],3159612,.5),v(-.29,.012,P*.122,.034,.27),o([[.12,-.002,P*.026,.055,.034],[.34,.002,P*.028,.044,.024],[.5,.006,P*.031,.03,.017],[.525,.004,P*.031,.012,.01]],5988968,.46),r(.41,.006,P*.031,.05,.048,.026,d,.5),r(.3,-.02,P*.044,.16,.008,.006,3159612)}),o([[.1,0,0,.03,.022],[.44,.003,0,.014,.01]],h,.5,6),o([[-.34,-.05,0,.05,.03],[-.29,-.1,0,.075,.018],[-.255,-.142,0,.03,.012]],u,.5),o([[-.3,-.03,0,.07,.026],[-.2,-.05,0,.05,.02],[-.1,-.03,0,.03,.018]],5988968,.5),r(-.262,-.145,0,.075,.02,.028,3159612,.6),r(-.226,-.145,0,.004,.007,.018,h),n.engine(-.505,0,0,.052,t.color)}function x(){for(let P of[-1,1])f(B=>{o([[-.38,P*.012,B*.03,.03,.05],[-.3,P*.044,B*.085,.026,.06],[-.2,P*.044,B*.085,.02,.05],[-.12,P*.012,B*.04,.018,.03]],3159612,.5),v(-.3,P*.058,B*.106,.034,.25,P>0?u:5988968)});f(P=>{o([[.3,0,P*.1,.05,.03],[.35,0,P*.12,.074,.04],[.45,0,P*.118,.07,.038],[.505,0,P*.1,.04,.026]],u,.5);for(let B=0;B<3;B++)r(.355+B*.036,0,P*.122,.022,.082,.044,B===1?d:3159612,.55);r(.5,.014,P*.085,.014,.012,.036,h),r(.5,-.012,P*.085,.016,.01,.046,527376),o([[-.17,-.016,P*.07,.05,.05],[.1,-.02,P*.066,.04,.04],[.26,-.014,P*.05,.022,.02]],5988968,.63)}),r(.505,0,0,.022,.026,.09,1382686,.5);for(let P=0;P<4;P++)r(.516,0,-.03+P*.02,.006,.012,.008,P%3?h:10123342);n.engine(-.5,0,0,.056,t.color)}function b(){f(P=>{o([[.17,0,P*.07,.09,.07],[.3,0,P*.076,.106,.062],[.42,.002,P*.07,.082,.05],[.51,.004,P*.06,.046,.03],[.528,.004,P*.057,.018,.014]],u,.46);for(let B=0;B<4;B++)r(.255+B*.062,0,P*(.077-B*.002),.04,.115-B*.012,.07-B*.004,B===1?d:5988968,.5);o([[.24,0,P*.036,.05,.006],[.49,.002,P*.036,.028,.005]],h,.5,4),o([[-.27,0,P*.118,.03,.05],[.24,0,P*.11,.024,.04]],527376,.5);for(let B of[-1,1])for(let G=0;G<6;G++){let J=-.232+G*.084+(B>0?.02:0);o([[J-.038,B*.031,P*.118,.05,.044],[J-.03,B*.035,P*.13,.058,.05],[J+.032,B*.035,P*.13,.058,.05],[J+.038,B*.031,P*.118,.05,.044]],(G+(B>0))%5===2?d:i.pick([u,8488325,5988968]),.56),G%2&&r(J+.041,0,P*.142,.005,.012,.006,h)}v(-.37,0,P*.108,.05,.2),n.engine(-.49,-.05,P*.046,.042,t.color),n.engine(-.49,.05,P*.046,.042,t.color)}),n.tube(.38,0,0,.24,.024,1382686,8);for(let P=0;P<7;P++)n.tube(.285+P*.034,0,0,.011,.038,P%2?3159612:10123342,8);n.tube(.503,0,0,.008,.016,h,8)}function C(){f(et=>{for(let it of[-1,1])o([[-.33,it*.026,et*.148*.94,.026,.062],[-.26,it*.034,et*.148,.032,.084],[.3,it*.034,et*.148*.98,.032,.08],[.41,it*.026,et*.148*.86,.026,.056],[.46,it*.016,et*.148*.8,.014,.034]],it>0?u:5988968,.77);o([[-.3,0,et*.148*.9,.04,.044],[.38,0,et*.148*.86,.036,.036]],527376,.74);for(let it=0;it<15;it++){let at=-.27+it*.044,vt=et*(.148+.034-Math.max(0,at-.2)*.12);r(at,0,vt,.007,.066,.014,it%5?5988968:d),r(at+.018,.014,vt*.985,.014,.0018,.003,it%3?h:10123342),r(at+.018,-.014,vt*.985,.02,.002,.003,3159612)}for(let it=0;it<5;it++)o([[-.24+it*.13,0,et*.07,.034,.05],[-.2+it*.13,0,et*.112,.026,.05]],3159612,.5);r(.462,0,et*.148*.8,.006,.012,.026,h),v(-.375,0,et*.142,.045,.17),n.engine(-.495,-.018,et*.052,.05,t.color)});let P=.052,B=.0585,G=.0755,J=.079;r(-.0025,B-.006,P,J*5+.01,.012,.088,3159612);for(let et=0;et<=5;et++)r(-.2+et*J,(B+G)/2,P,.011,G-B,.088,et%5?5988968:u,.3);for(let et=0;et<5;et++){let q=-.1605+et*J,it=!et||et===4;if(f(at=>{let vt=P+at*.039;r(q,(B+G)/2-.001,vt,J-.009,G-B-.002,.01,u,.3),it?r(q,G-.004,P+at*.0172,J-.014,.005,.0325,et?5988968:d):r(q,B+.011,vt-at*.0056,J-.02,.0026,.0016,h)}),!it){f(at=>r(q+at*(J/2-.0062),B+.011,P,.0016,.0026,.05,h)),r(q,B+5e-4,P,J-.014,.001,.066,527376);for(let at=0;at<6;at++){let vt=q+(at%2?.0165:-.0165),mt=P+(Math.floor(at/2)-1)*.021;r(vt,B+.002,mt,.011,.003,.004,3159612),(at*5+et*3)%7!==3&&(o([[vt-.009,B+.0055,mt,.003,.004],[vt+.001,B+.006,mt,.0038,.0044],[vt+.011,B+.0055,mt,8e-4,.001]],at%3?10987682:d,.6,6),o([[vt-.0085,B+.0053,mt,.001,.0165],[vt+.003,B+.0053,mt,.001,.003]],5988968,.5,4))}}}r(.275,.047,P,.16,.013,.06,3159612,.4);for(let et=0;et<5;et++)r(.217+et*.027,.052,P,.016,.008,.064,et===2?d:et%2?5988968:u,.4);for(let et of[.031,.071]){n.tube(.415,.038,et,.15,.028,5988968,10);for(let q=0;q<4;q++)n.tube(.356+q*.04,.038,et,.012,.034,q===3?d:3159612,10);n.tube(.4915,.038,et,.003,.025,h,10),n.tube(.4935,.038,et,.003,.019,527376,10)}r(.42,.028,P-.012,.12,.012,.05,3159612,.5),r(.507,-.004,0,.012,.03,.05,527376,.5)}let w=e===4?-.19:-.236,R=e===4?-.046:0,I=A(w)*.8,U=(P,B,G,J,et,q,it)=>r(P,B,G,J,et,q,it,.72),L=(P,B,G,J)=>{r(P,J+G/2,B,.0026,G,.0019,3159612),r(P,J+G,B,.003,.0016,.011,5988968),r(P,J+G*.7,B,.0024,.0014,.017,5988968)};if(e===3)U(w,I+.012,0,.2,.03,.1,u),U(w-.01,I+.034,0,.15,.018,.084,8488325),f(P=>{o([[w-.062,I+.07,P*.03,.075,.024],[w+.03,I+.064,P*.03,.062,.026],[w+.058,I+.05,P*.03,.03,.02]],P>0?u:5988968,.6);for(let B=0;B<3;B++)r(w-.004,I+.058+B*.016,P*.0435,.07-B*.012,.0026,.003,h);L(w-.05,P*.03,.05,I+.105),L(w-.03,P*.034,.03,I+.1)}),r(w+.012,I+.074,0,.036,.013,.044,10987682,.6),r(w+.031,I+.074,0,.003,.005,.038,h);else if(e===4){for(let P=0;P<5;P++){let B=I+.018*P;U(w-P*.007,B,R,.17-P*.022,.022,.056-P*.006,P===3?1382686:P===4?10987682:u),P===3&&U(w-.02,B,R,.1,.0028,.043,h)}o([[w+.02,I+.09,R,.02,.02],[w+.034,I+.104,R,.024,.03],[w+.05,I+.1,R,.012,.024]],5988968,.6),r(w-.03,I+.104,R,.006,.03,.05,3159612),L(w-.05,R,.06,I+.085),L(w-.02,R+.012,.04,I+.085)}else{let P=e===1?3:4;for(let B=0;B<P;B++){let G=I+.016*B;U(w-B*.012,G,0,.17-B*.032,.02,.076-B*.012,B===P-1?10987682:B===P-2?1382686:u),B===P-2&&U(w-B*.012+.001,G,0,.1,.0026,.054,h)}L(w-.05,.012,.045,I+.03),L(w-.036,-.014,.03,I+.04),e===2&&f(B=>{o([[w+.03,I+.016,B*.05,.03,.012],[w+.07,I+.014,B*.046,.03,.01]],3159612,.6),r(w+.05,I+.017,B*.054,.032,.02,.003,d)})}let k=e===1?26:e===2?58:e===3?124:170;for(let P=0;P<k;P++){let B=i.range(-.42,a.nose-.12),G=i.range(-.57,.57)*g(B),J=A(B)*.79,et=i.range(.006,.055),q=i.range(.006,.019),it=i.range(.006,.019);e===4&&G>.008&&B>-.2||(r(B,J,G,et,it,q,i.pick([1382686,3159612,5988968,u])),P%3===0&&r(B,J+it*.5,G,et*.79,.0035,q*.46,P%6?8488325:527376),P%5===0&&r(B,-J,G,et,.016,q,5988968))}for(let P=0;P<(e>2?7:4);P++){let B=i.range(-.32,.1),G=i.range(.08,.22),J=i.range(-.5,.5)*g(B+G/2);if(!(e===4&&J>.008))for(let et of[-1,1])r(B+G/2,et*A(B+G/2)*.86,J,G,.005,.0045,P%3?3159612:10123342)}for(let P of[1,-1]){let B=e===4?.135:e===3?.128:.103,G=e===3?.107:e===4?.098:.085;f(et=>{let q=B*et;r(.017,P*(G-.055),q*.72,.087,.031,B*.95,3159612,.6),r(.017,P*(G-.045),q,.077,.055,.07,u,.47),r(.017,P*(G-.023),q,.067,.012,.063,1382686,.39),n.mounts.push([.017,P*G,q])});let J=A(.29)*.96+.031;r(.283,P*(J-.042),0,.113,.052,.082,3159612,.48),r(.283,P*(J-.026),0,.079,.019,.071,u,.55),n.mounts.push([.283,P*J,0])}let X=new Ct(16752453).multiplyScalar(2.4),V=e===3?.176:e===4?.19:.092,tt=e===3?.061:e===4?.052:.024;n.ramp=[.194,tt+.014,V],f(P=>{let B=P*V;r(.155,tt,B*.62,.068,.024,Math.abs(B)*.85,3159612,.5),r(.155,tt+.006,B,.074,.026,.028,3159612,.5),r(.166,tt+.014,B,.054,.016,.024,d,.55);for(let G=0;G<3;G++)r(.194,tt+.014,B+P*(G-1)*.0065,.006,.008,.0045,X)})}var{sin:si,PI:ri,sqrt:eo,min:Vi,max:c0}=Math,E_=[null,n=>({x:-.5+.88*n,z:.014+.27*(1-n)**1.2,y:-.09*(1-n)**1.2,h:.12+1.05*si(ri*n**1.4),w:.018+.1*si(ri*n**1.4),bank:.22}),n=>({x:-.05+.5*n,z:.012+.262*eo(1-n*n*.995),y:.03*(1-n)**2,h:.16+.82*n**.7*eo(1-n**9),w:.022+.088*n**.8*eo(1-n**9),bank:.12*(1-n)}),n=>{let t=Vi(1,n/.34),e=c0(0,n-.4)/.6;return{x:-.47+.97*n,z:.05+.21*si(t*ri/2)-.17*e**1.5,y:-.012+.03*n*n,h:(.2+1.15*si(ri*Vi(1,.16+n*.8))**.9)*eo(1-n**10),w:(.03+.088*si(ri*Vi(1,.1+n*.86)))*eo(1-n**12),bank:.42-.3*n}},n=>({x:-.48+.985*n,z:.012+.282*si(ri*n)**.62,y:.012*si(ri*2*n),h:.2+1.2*si(ri*n)**.7,w:.024+.062*si(ri*n)**.8,bank:.34*si(ri*n)})];function h0(n,t,e,i){let s=n.loft.bind(n),r=i.pick([8742992,6705476,6444107,7493965]),o=i.pick([11179904,9864825,11116944]),a=3418920,l=1644827,c=[0,.15,.2,.262,.315][e]*t.arm,h=[0,.05,.058,.081,.066][e],u=Vi(1.16,t.fin),d=t.color.clone().multiplyScalar(2.79),p=g=>.014-.028*Math.cos(5*g),A=(g,f)=>[g,p(g),0,f*h*1.54,f*h*1.17];s([A(-.445,.1),A(-.35,.76),A(-.21,1.09),A(-.08,1.12),A(.09,.76),A(.28,.54),A(.42,.01)],l,.49,12);for(let g=0;g<18;g++){let f=-.362+g*.038,m=1.21-.9*Math.abs(f+.118)*1.64;s([A(f,m*.91),A(f+.008,m),A(f+.02,m*.95)],g%5===0?10123342:r,.52,10)}for(let g of[-1,1]){let f=Vi(i.range(.98,1.02)*t.arm,(.337-.045*Vi(1.12,t.sweep))/[1,.284,.274,.26,.294][e]),m=(C,w=1,R=0)=>{let I=E_[e](Vi(1,c0(0,C)));return[I.x,I.y*u+R,g*I.z*f,h*I.h*w*1.12,I.w*w*Vi(1.12,t.sweep),g*I.bank]},y=(C,w,R,I,U,L=0)=>{let k=[];for(let X=0;X<=I;X++)k.push(m(C+(w-C)*X/I,R*(X===0||X===I?.93:1),L));s(k,U,.47,10)};y(0,1,.78,24,a);let M=[0,6,6,8,11][e];for(let C=0;C<M;C++)if(y(C/M+.002,(C+1)/M-.004,1.06,4,C%4===0?r:o),y(C/M+.004,C/M+.012,1.09,2,C%3===1?10123342:a),C>0&&C<M-1){let w=m((C+.15)/M);for(let R=0;R<3;R++){let I=m((C+.14+.12*R)/M,.067,w[3]*.4),U=m((C+.22+.12*R)/M,.035,w[3]*.46);I[2]+=.34*w[4]*g,U[2]+=.34*w[4]*g,s([I,U],R===0&&C%3===0?d:l,.55,6)}}if(e===2)n.engine(-.47,.004,g*.062,.05,t.color,!0),s([[-.44,.004,g*.06,.03,.03],[-.33,.004,g*.05,.05,.05],[-.16,0,g*.03,.02,.03]],r,.5,10);else{let C=m(e===1?.07:.16);n.engine(C[0]-.035,C[1]-.006,C[2]*(e===1?1:.86),e===1?.036:.044,t.color,!0)}let v=m(.62),S=t.color.clone().lerp(new Ct(12092671),.55).multiplyScalar(2.4),_=v[1]+v[3]*.24,x=v[2];g>0&&(n.ramp=[v[0]+.042,_+.006,Math.abs(x)]),s([[v[0]-.042,_-.006,x,.024,.032],[v[0]+.005,_+.006,x,.03,.038],[v[0]+.042,_+.005,x,.014,.022]],10123342,.48,8),n.box(v[0],v[1]+v[3]*.06,x,.056,Math.max(.024,v[3]*.55),.024,a,.5),n.box(v[0]+.036,_+.006,x,.014,.009,.016,S,.5);let b=(C,w,R)=>s([[C-.2,.001,g*.025,.055,.061],[C-.16,.017,g*w*.39,.05,w*.72],[C-.062,.01,g*w*.7,.041,w*.75],[C,.008,g*w*.76,.016,.04]],R,.52,10);if(e===1)b(-.07,.15,r);else if(e===2)b(-.02,.2,r),b(.29,.19,3159612);else for(let C=0;C<(e===4?3:2);C++)b((e===4?-.13:-.14)+C*.12,.262*f,C?3159612:r);if(e===2)for(let C of[1,-1])s([[-.5,C*.15*u,g*.03,.006,.004],[-.42,C*.105*u,g*.034,.075,.01],[-.33,C*.045,g*.03,.06,.02],[-.24,C*.02,g*.02,.02,.02]],C>0?o:r,.45,8);if(e===3){for(let C=0;C<4;C++){let w=m(.3+C*.115),R=m(.37+C*.115),I=m(.425+C*.115);s([[w[0],w[1]+w[3]*.36,w[2],.02,.02],[R[0],R[1]+R[3]*.52,R[2]*1.015,.05-.006*C,.016],[I[0],I[1]+I[3]*.44,I[2],.014,.008]],C%2?r:o,.45,8)}for(let C=0;C<3;C++){let w=m(.7+C*.085),R=.052-.008*C;s([[w[0]-.03,w[1],w[2]*.93,.03,.05],[w[0],w[1],w[2]*.93-g*R*.55,.024,.045],[w[0]+.045,w[1],w[2]*.93-g*R*1.35,.004,.006]],C%2?10123342:r,.5,8)}}if(e===3){let C=(R,I=1)=>{let U=-.2-.27*R,L=.62+.5*R,k=.03+.145*Math.sin(R*1.7);return[U,.03+k*Math.sin(L+.35)*u,g*k*Math.cos(L)*1.25,(.075-.066*R)*I,(.034-.028*R)*I,g*(.5+.25*R)]},w=(R,I,U,L)=>s(Array.from({length:6},(k,X)=>C(R+(I-R)*X/5,U)),L,.45,10);w(0,1,.8,a);for(let R=0;R<5;R++)w(R/5+.01,(R+1)/5-.015,1.07,R%3?o:r),R&&w(R/5-.006,R/5+.004,1.1,10123342);s([[-.235,.06,g*.036,.022,.02],[-.12,.05,g*.04,.034,.026],[-.02,.03,g*.03,.012,.014]],10123342,.5,8)}if(e===4){let C=.22*u;for(let w=0;w<3;w++){let R=-.362+.071*w,I=C*(1-w*.17),U=g*(.041+.014*w);s([[R-.028,I,U+.046*g,.005,.005],[R+.024,I*.77,U+.041*g,.061,.014],[R+.08,I*.45,U+.026*g,.09,.028],[R+.142,.019,U,.064,.051],[R+.21,.007,U,.016,.022]],w===1?a:o,.42,8),s([[R-.029,I,U+.047*g,.003,.003],[R+.022,I*.86,U+.042*g,.014,.017],[R+.123,.035,U,.022,.023]],r,.43,6)}for(let w=0;w<5;w++){let R=m(.36+w*.085),I=R[2]*.6;s([[R[0]-.03,R[1]-.004,I,.014,.02],[R[0],R[1]-.006,I,.034,.046],[R[0]+.034,R[1]-.004,I,.012,.016]],w%2?r:a,.5,10),n.box(R[0]+.002,R[1]-.024,I,.026,.003,.02,d,.6),s([[R[0]-.006,R[1],I,.008,.012],[R[0]+.004,R[1]+.004,R[2]*.9,.012,.018]],a,.5,6)}}if(e>=2){let C=(w,R,I)=>{let U=m(w),L=U[5],k=R*U[3],X=I*U[4]*g;return U[1]+=k*Math.cos(L)-X*Math.sin(L),U[2]+=X*Math.cos(L)+k*Math.sin(L),U[3]=.0068,U[4]=.0048,U};for(let w=0;w<20;w++){let R=(e===2?.3:.2)+w*.027,I=C(R,.23,.47),U=C(R+.026,.23,.47);s([I,U],l,.52,4);for(let L=0;L<3;L++){let k=C(R+L*.006+.003,.23,.489),X=C(R+L*.006+.006,.23,.489);k[3]=X[3]=.0016,s([k,X],(w+L)%4?d:10123342,.58,4)}}for(let w=0;w<13;w++){let R=.22+w*.035,I=C(R,.495,.14),U=C(R+.023,.495,.14);I[4]=U[4]=.015,s([I,U],w%4?3159612:10123342,.45,4)}}}e===1&&(s([[-.42,.15*u,0,.006,.005],[-.35,.115*u,0,.07,.012],[-.26,.066,0,.09,.022],[-.15,.02,0,.05,.03]],o,.45,8),s([[-.415,.152*u,0,.004,.004],[-.33,.128*u,0,.012,.015],[-.2,.066,0,.012,.02]],10123342,.5,6),s([[-.3,-.05,0,.05,.03],[-.24,-.085,0,.036,.016],[-.14,-.1,0,.008,.005]],r,.5,8)),n.engine(-.428,0,0,h*.88,t.color,!0);for(let g of[1,-1]){for(let f of[1,-1]){let m=f*Math.max(.108,c*.73),y=h*1.41+.021;s([[-.074,-.005,m*.84,.055,.058],[-.011,g*(y*.39),m,.101,.082],[.057,g*(y*.47),m,.095,.064],[.149,-.033,m*.82,.023,.039]],r,.47,10),n.box(.019,g*(y-.03),m,.071,.036,.059,3159612,.49),n.mounts.push([.019,g*y,m])}s([[.186,.002,0,.026,.13],[.274,g*.016,0,.076,.124],[.34,.005,0,.024,.092]],a,.41,10),n.mounts.push([.268,g*.071,0])}}function u0(n,t,e,i){let s=n.loft.bind(n),r=n.box.bind(n),o=i.pick([3486790,2897476,3354698]),a=i.pick([6118008,5269112,5921908]),l=1447197,c=i.pick([10130616,8824490]),h=t.color.clone().multiplyScalar(1.9),u=t.color.clone().lerp(new Ct(.02,.02,.05),.55),d=v=>{v(-1),v(1)};function p(v,S,_,x,b,C,{belly:w=.38,lift:R=0,sweep:I=0,bank:U=0,mat:L=o,sides:k=6,tip:X=.05}={}){let V=S-v,tt=(G,J,et=0)=>[v+V*G,_+R*G+et*b*.06,x+I*G,b*J,C*J*(1+.1*et),U],P=i.range(-1,1);s([tt(0,X),tt(w*.42,.72,P),tt(w,1,-P*.6),tt(w+(1-w)*.55,.7,P*.5),tt(1,X*.6)],L,.55,k);let B=(G,J,et)=>s([tt(G,et*.86),tt((G+J)/2,et),tt(J,et*.84)],i()<.5?a:o,.5,k);V>.12&&(B(w-.17,w-.03,1.045),B(w+.02,w+.2,.965),s([[v+V*(w-.2),_+R*w,x+I*w,b*1.03,C*.1,U],[v+V*(w+.3),_+R*(w+.3),x+I*(w+.3),b*.86,C*.07,U]],c,.5,4))}let A=(v,S,_,x,b,C,w=h)=>s([[v,_,x,b*.2,C*.2],[v+(S-v)*.35,_,x,b,C],[S,_,x,b*.15,C*.15]],w,.5,6);function g(v,S,_,x){for(let b=0;b<5;b++){let C=(b+.5)*Wn/5;s([[v-x*.7,S+Math.cos(C)*x*.72,_+Math.sin(C)*x*.72,x*.2,x*.2],[v+x*.3,S+Math.cos(C)*x*.66,_+Math.sin(C)*x*.66,x*.42,x*.42],[v+x*1.7,S+Math.cos(C)*x*.4,_+Math.sin(C)*x*.4,x*.16,x*.16]],b%2?o:l,.5,5)}n.engine(v+x*.3,S,_,x*.8,t.color,!0)}if(e===1)p(-.47,.5,.034,0,.075,.082,{belly:.34,lift:-.02}),p(-.4,.53,-.036,0,.066,.07,{belly:.42,lift:.022,mat:a}),A(-.4,.47,0,0,.02,.05),d(v=>{p(-.36,.12,0,v*.105,.05,.034,{belly:.45,mat:l,sweep:-v*.03}),p(-.5,-.2,v*.02,v*.062,.036,.028,{belly:.5}),A(-.3,.02,0,v*.076,.008,.026,u)}),g(-.45,0,0,.05);else if(e===2){d(v=>{let S=v>0?1:.86;p(-.46,.52*S,.012,v*.086,.17,.064,{belly:.36,sweep:-v*.028,lift:-.01,mat:v>0?o:a}),p(-.3,.34*S,-.074,v*.066,.052,.04,{belly:.4,mat:l,sweep:-v*.014}),p(-.42,.02,.092,v*.07,.05,.03,{belly:.5,lift:.012,mat:a}),A(-.34,.4*S,.012,v*.05,.05,.01),g(-.44,.01,v*.086,.042)});for(let v=0;v<3;v++){let S=-.24+v*.13;s([[S-.04,0,0,.03,.09],[S,.004,0,.062,.13],[S+.045,0,0,.024,.08]],v===1?o:l,.5,6)}A(-.36,.3,.002,0,.034,.034)}else if(e===3){p(-.45,.36,.098,0,.092,.062,{belly:.35,lift:-.032,mat:a}),d(v=>{p(-.48,.525,-.026,v*.118,.074,.086,{belly:.36,sweep:-v*.055,lift:.026,bank:v*.35}),p(-.28,.36,-.066,v*.062,.036,.05,{belly:.42,mat:l,sweep:-v*.02}),A(-.4,.43,-.01,v*.076,.014,.02),g(-.46,-.024,v*.114,.052)}),A(-.42,.33,.012,0,.03,.034);for(let v=0;v<8;v++){let S=-.35+v*.085,_=1-.075*Math.abs(v-2.5);s([[S-.016,.012,0,.03*_,.036*_],[S,.014,0,.062*_,.07*_],[S+.022,.012,0,.026*_,.03*_]],v%3?l:o,.5,6)}for(let v=0;v<9;v++){let S=(v+.5)*Wn/9,_=.014+Math.cos(S)*.128,x=Math.sin(S)*.178;if(Math.abs(S-Math.PI)<.5)continue;let b=.15+.07*Math.cos(S*2+t.arm*9);p(-.25-b*.5,-.25+b*.7,_,x,.042,.026,{belly:.42,mat:v%3?o:a,bank:-S}),s([[-.262,_*.84,x*.84,.008,.008],[-.236,_*.84,x*.84,.008,.008]],h,.5,5)}g(-.43,.09,0,.044)}else{p(-.47,.53,0,0,.108,.082,{belly:.32,mat:a}),p(-.38,.2,.088,0,.07,.034,{belly:.36,lift:-.018}),p(-.33,.26,-.082,0,.062,.034,{belly:.4,lift:.016,mat:l}),d(v=>{p(-.45,.42,0,v*.098,.054,.052,{belly:.38,sweep:-v*.03}),A(-.4,.44,0,v*.06,.022,.016),g(-.44,0,v*.096,.05);for(let S=0;S<4;S++)r(-.13+S*.045,0,v*.252,.03,.052,.004,S%2?u:h,.5)});for(let v=0;v<14;v++){let S=(v+.5)*Wn/14,_=Math.cos(S)*.158,x=Math.sin(S)*.262;if(Math.abs(_)<.024)continue;let b=.23+.09*Math.sin(v*2.4+t.arm*7);p(-.07-b*.55,-.07+b*.6,_,x,.05,.03,{belly:.4,mat:[o,a,o,l][v%4],bank:-S}),v%2&&A(-.07-b*.3,-.07+b*.34,_*.87,x*.87,.007,.007)}d(v=>{for(let S of[-.17,-.02])s([[S-.02,0,v*.12,.012,.04],[S,0,v*.18,.016,.07],[S+.02,0,v*.236,.01,.03]],l,.5,6)}),g(-.45,.012,0,.054)}let f=[0,.118,.128,.19,.14][e],m=[0,.096,.13,.13,.15][e];for(let v of[1,-1]){d(_=>{s([[-.09,v*m*.3,_*f*.9,.02,.02],[-.02,v*m*.52,_*f,m*.62,.05],[.05,v*m*.52,_*f,m*.6,.048],[.12,v*m*.32,_*f*.92,.016,.016]],o,.5,6),s([[-.026,v*(m-.03),_*f,.03,.05],[.06,v*(m-.03),_*f,.03,.05]],a,.55),r(.018,v*(m-.047),_*f,.07,.004,.052,u,.5),n.mounts.push([.019,v*m,_*f])});let S=[0,.066,.094,.112,.1][e];s([[.2,v*(S-.045),0,.02,.03],[.25,v*(S-.032),0,.042,.06],[.31,v*(S-.032),0,.04,.056],[.37,v*(S-.05),0,.014,.02]],a,.5,6),e===2&&s([[.18,v*.01,0,.05,.1],[.27,v*.04,0,.09,.05],[.36,v*.01,0,.04,.08]],l,.5,6),n.mounts.push([.275,v*S,0])}let y=[0,.1,.13,.15,.13][e],M=[0,.03,.05,.03,.03][e];n.ramp=[.2,M+.008,y],d(v=>{s([[.1,M,v*y,.014,.014],[.15,M+.006,v*y,.032,.034],[.2,M+.006,v*y,.014,.018]],l,.5,6),r(.196,M+.007,v*y,.008,.008,.012,h,.5)})}var C_=[.36,-.36];function Ll(n,t,e){let i=new Zn(t,e),s=Tt(),r=Tt(),o=Tt(),a=Tt(),l=n.p,c=1/0;for(let{box:h,start:u,end:d}of n.solids)if(i.intersectsBox(h))for(let p=u*3;p<d*3;p+=9)s.fromArray(l,p),r.fromArray(l,p+3),o.fromArray(l,p+6),i.intersectTriangle(s,r,o,!1,a)&&(c=Math.min(c,t.distanceTo(a)));return c}var R_=[[1.7,0],[-1.7,0],[0,1.7],[0,-1.7]];function f0(n,t,e,i,s,r,o){let a=s.clone().negate(),l=Tt(t,e,i).addScaledVector(s,.8),c=Ll(n,l,a);if(!(c<.79))return null;let h=0;for(let[u,d]of R_){let p=l.clone();s.x?(p.y+=u*r,p.z+=d*r):(p.x+=u*r,s.y?p.z+=d*r:p.y+=d*r);let A=Ll(n,p,a);if(A<c-r*1.5)return null;h+=A<c+r*o}return h>2?l.addScaledVector(s,-c):null}function A0(n,t,e){let i=n.thrusters=[],s=[0,.0125,.0105,.0095,.0085][e],r=(h,u)=>{for(let d of[1.6,4])for(let[p,A,g]of u){let f=[1,-1].map(y=>Tt(h[0],h[1],h[2]*y)),m=[];for(let[y,M]of[1,-1].entries()){let v=f0(n,p,A,g*M,f[y],s,d);if(!v||i.some(S=>S.distanceTo(v)<s*5))break;m.push(v)}if(!(m.length<2||m[0].distanceTo(Tt(m[1].x,m[1].y,-m[1].z))>.03)){m.forEach((y,M)=>i.push(Object.assign(y.addScaledVector(f[M],s*.9),{dx:f[M].x,dy:f[M].y,dz:f[M].z,size:s})));return}}},o=[1,.9,1.1,.78,.66,.54,.42];for(let h of C_){r([0,0,1],o.flatMap(u=>[0,.02,-.02,.04,-.04].map(d=>[h*u,d,0])));for(let u of[1,-1])r([0,u,0],o.flatMap(d=>[.03,.045,.065,.018,.09,.125,.17].map(p=>[h*d*.94,0,p])))}for(let h of[1,-1])r([0,h,0],[0,.06,-.06,.1,-.12].flatMap(u=>[.075,.1,.055,.14,.18,.22].map(d=>[-.12+u,0,d])));let a=[.035,.055,.08,.11,.145,.18,.215,.25].flatMap(h=>[0,.02,-.02,.04,-.04].map(u=>[0,u,h])).map(h=>[Ll(n,Tt(.8,h[1],h[2]),Tt(-1,0,0)),h]).filter(h=>h[0]<.75).sort((h,u)=>h[0]-u[0]),l=i.length;if(r([1,0,0],a.map(h=>h[1])),i.length===l)for(let h=0;h<30&&i.length===l;h++){let u=.36-.05*(h%10),d=[0,.025,-.025][Math.floor(h/10)],p=[];for(let A of[1,-1]){let g=f0(n,u,d,0,Tt(0,0,A),s,4);if(!g||i.some(f=>f.distanceTo(g)<s*6)||(g.z+=A*s*.8,Ll(n,Tt(.9,g.y,g.z),Tt(-1,0,0))<.9-g.x-s))break;p.push(Object.assign(g,{dx:1,dy:0,dz:0,size:s}))}p.length>1&&i.push(...p)}let c=[5988968,10123342,4012880][t.family];for(let{x:h,y:u,z:d,dx:p,dy:A,dz:g}of i){let f=s,m=-.9*f,y=h+p*m,M=u+A*m,v=d+g*m;if(p){n.box(y-f,M,v,f*3.4,f*1.7,f*1.7,c,.6),n.box(y+f*.75,M,v,f*.3,f,f,1382686,.6);continue}n.box(y,M,v,f*4.6,f*(A?1.3:2),f*(g?1.3:2),c,.6);for(let S of[-1,0,1])n.box(y+S*f*1.35,M+A*f*.62,v+g*f*.62,f*.95,f*(A?.5:1.2),f*(g?.5:1.2),S?3159612:1382686,.55)}}var Si=.25,Gh={pos:Tt(),vel:Tt(),rot:new Zt},no={pos:Tt(),vel:Tt(),rot:new Zt},Vh={pos:Tt(),vel:Tt(),rot:new Zt},$s=new Zt;function Hh(n,t,e){let i=n.probe??=Object.assign(Object.create(n),{});Object.assign(i,e),zi(i,t)}function d0(n,t,e){return $s.copy(n.rot).invert().multiply(t.rot),e.set($s.x,$s.y,$s.z).multiplyScalar(($s.w<0?-2:2)/Si)}var p0=Tt(),P_=(n,t)=>n.ram&&t>n.ram.from-Si||n.shoves?.some(e=>t>e.t-Si*1.1&&t<e.t+Si*1.1);function D_(n,t,e){return P_(n,t)?(e.couple.set(0,0,0),e.push.set(0,0,0),e):(Hh(n,t-Si,Gh),Hh(n,t,no),Hh(n,t+Si,Vh),d0(Gh,no,p0),d0(no,Vh,e.couple).sub(p0).divideScalar(Si),e.push.copy(Vh.pos).add(Gh.pos).addScaledVector(no.pos,-2).divideScalar(Si*Si).applyQuaternion($s.copy(no.rot).invert()),e.couple.divideScalar(.0065),e.push.divideScalar(1.5),e)}var Wh=.874;function g0({x:n,y:t,z:e,dx:i,dy:s,dz:r},{couple:o,push:a}){return rn(-(o.x*(t*r-e*s)*9+o.y*(e*i-n*r)*2.8+o.z*(n*s-t*i)*2.8)-(a.x*i+a.y*s+a.z*r)*.55,.12,1)}var I_=()=>({couple:Tt(),push:Tt()}),io=(n,t)=>{let e=Math.sin(n*12.9898+t*78.233)*43758.5453;return e-Math.floor(e)};function VS(n,t,e,i,s){if(n.ram&&i>n.ram.from)return 0;let r=g0(t,s),o=0;if(r>0){let h=i*3.1+io(n.id,3)*9,u=Math.floor(h),d=h-u,p=.22+.95*r;o=(.45+.55*r)*rn(d,0,.05)*(1-rn(d,p-.1,p))*(p>1?1:.7+.3*io(u+e,n.id)),r>Wh&&(o=.45+.55*r)}let a=i/2.7+io(n.id,7),l=Math.floor(a),c=(a-l)*2.7-io(l,n.id)*2;return c>0&&c<.2&&Math.floor(io(n.id+5,l)*9)===e%9&&(o=Math.max(o,.5*Math.sin(c/.2*Math.PI))),Mi(o,0,1)}function HS(n,{x:t,y:e,z:i},s){return s.set(t,e,i).multiplyScalar(n.length).applyQuaternion(n.rot).add(n.pos)}var L_=(n,t,e)=>ol(n,t,e)||!!t.seat&&ol(n,t.seat,e),m0=I_();function WS(n){let t=[],e=n.model?.thrusters??[],i=Math.min(n.die,n.depart-2,n.systems?.drive.down??1/0,170)-.6;if(!e.length)return t;let s=a=>{D_(n,a,m0);let l=0,c=null;for(let h of e){let u=g0(h,m0);u>l&&!L_(n,h,a)&&(l=u,c=h)}return{best:l,jet:c}},r=-9,o=!0;for(let a=Math.max(n.arrive+3,1);a<i;a+=.5){let l=s(a).best>Wh;if(l&&!o&&a-r>4){let c=a-.5,h=a;for(let u=0;u<5;u++){let d=(c+h)/2;s(d).best>Wh?h=d:c=d}t.push({t:h,jet:s(h).jet}),r=h}o=l}return t}var De=(n,t,e)=>new z(n,t,e),Hi=1.85,Xh=[0,.0125,.0105,.0095,.0085],Bl={barrel:.092,race:.036,arc:2.24,dip:.17};function B_(n,t,e){return n.some(([i,s,r])=>{let o=s<0?-1:1,a=t.x-i,l=t.z-r,c=Math.hypot(a,l);return(t.y-s)*o<-.03-c*Bl.dip-e?!1:c<Bl.race+.012+e?!0:c>Bl.barrel+.008+e?!1:Math.abs(Math.atan2(l,a))<Bl.arc+Math.asin(Math.min(1,(e+.012)/c))})}var v0=De(),N_=De(),O_=De(),U_=De(),ZS=De(),F_=.012,Nl=128,Yh=[["x",1,2],["y",2,0],["z",0,1]],js=n=>Math.max(0,Math.min(Nl-1,Math.floor(n/F_)+Nl/2));function z_({p:n,zone:t,color:e,solids:i}){let s=Yh.map(()=>[]),r=new Int32Array(n.length/9);return i.forEach(({start:o,end:a},l)=>{for(let c=o/3;c<a/3;c++){let h=c*9;r[c]=l,!(t[c*3]>31||t[c*3]<0)&&Yh.forEach(([,u,d],p)=>{let A=js(Math.min(n[h+u],n[h+u+3],n[h+u+6])),g=js(Math.max(n[h+u],n[h+u+3],n[h+u+6])),f=js(Math.min(n[h+d],n[h+d+3],n[h+d+6])),m=js(Math.max(n[h+d],n[h+d+3],n[h+d+6]));for(let y=A;y<=g;y++)for(let M=f;M<=m;M++)(s[p][y*Nl+M]??=[]).push(c)})}}),{p:n,zone:t,color:e,solids:i,grids:s,owner:r}}function tr({p:n,color:t,grids:e,owner:i},s,r){let o=r.x?0:r.y?1:2,[a,l,c]=Yh[o],h=r[a],u=[],d=[s.x,s.y,s.z],p=d[l],A=d[c];for(let m of e[o][js(p)*Nl+js(A)]??[]){let y=m*9,M=n[y+l]-p,v=n[y+c]-A,S=n[y+l+3]-p,_=n[y+c+3]-A,x=n[y+l+6]-p,b=n[y+c+6]-A,C=S*b-_*x,w=x*v-b*M,R=M*_-v*S,I=C+w+R;if(!I||(I>0?C<0||w<0||R<0:C>0||w>0||R>0))continue;let U=((n[y+o]*C+n[y+o+3]*w+n[y+o+6]*R)/I-d[o])*h;U>=0&&u.push({d:U,into:I*h<0,start:i[m],lamp:Math.max(t[y],t[y+1],t[y+2])>1})}if(!u.length)return null;u.sort((m,y)=>m.d-y.d);let g=0,f=u[0].d;for(let[m,y]of u.entries()){let M=!1;for(let v=m-1;v>=0&&y.d-u[v].d<1e-6;v--)u[v].start===y.start&&u[v].into===y.into&&(M=!0);if(!M){if(g<=0&&y.d>f+8e-4)break;g+=y.into?1:-1,f=y.d}}return{d:u[0].d,thick:f-u[0].d,lamp:u[0].lamp}}function k_({p:n,zone:t,solids:e},i,s){let r=new Zn(i,s);for(let{box:o,start:a,end:l}of e)if(r.intersectsBox(o)){for(let c=a*3;c<l*3;c+=9)if(t[c/3]<32&&r.intersectTriangle(v0.fromArray(n,c),N_.fromArray(n,c+3),O_.fromArray(n,c+6),!1,U_))return!0}return!1}var Ol=Array.from({length:8},(n,t)=>[Math.cos(t*Math.PI/4),Math.sin(t*Math.PI/4)]),qh=n=>{let t=n.x?De(0,1,0):De(1,0,0);return[t,n.clone().cross(t)]},Ks={thick:2.6,foot:2.15,rise:.7,tries:[[1,.95],[1,1.7],[.72,1.3],[.72,2.3],[.52,1.6],[.52,2.6],[.4,1.6],[.4,3]]};function x0(n,t,e,i,s,r){let o=e.clone().addScaledVector(i,.8),a=i.clone().negate(),l=tr(n,o,a);if(!l||l.d>.795||l.lamp||l.thick<Ks.thick*s)return null;let c=o.clone().addScaledVector(i,-l.d),[h,u]=qh(i);if(!y0(t,c,i,s))return null;let d=0,p=l.d+l.thick;for(let A of[Ks.foot,Ks.foot*.9])for(let[g,f]of Ol){let m=tr(n,o.clone().addScaledVector(h,g*s*A).addScaledVector(u,f*s*A),a);if(!m||m.lamp||m.d<l.d-Ks.rise*s||m.d>l.d+r*s||m.thick<Ks.thick*s*.75)return null;d=Math.max(d,m.d-l.d),p=Math.min(p,m.d+m.thick)}if(c.skirt=Math.max(1.3,d/s+.25),l.d+c.skirt*s>p)return null;for(let[A,g]of Ol){let f=tr(n,o.clone().addScaledVector(h,A*s*4.4).addScaledVector(u,g*s*4.4),a);if(f&&f.d<l.d-s*1.5)return null}return c}function y0(n,t,e,i){for(let s=0;s<=10;s+=2)if(B_(n,v0.copy(t).addScaledVector(e,s*i),i*2))return!1;return!0}function _0(n,t,e,i){let[s,r]=qh(e);for(let o of[0,.13])for(let[a,l]of o?Ol:[[0,0],...Ol]){let c=t.clone().addScaledVector(s,a*i).addScaledVector(r,l*i).addScaledVector(e,i*.2);if(o?k_(n,c,e.clone().addScaledVector(s,a*o).addScaledVector(r,l*o).normalize()):tr(n,c,e))return!1}return!0}var Dn=(n,t,e)=>Array.from({length:Math.round(Math.abs(t-n)/e)+1},(i,s)=>n+Math.sign(t-n)*e*s);function M0(n,t,e,i,s=!0){let r=n.thrusters=[],{mounts:o,ramp:a}=n,l=z_({p:n.p,zone:n.zone,color:n.c,solids:[...n.solids]}),c=Xh[e],h=A=>r.every(g=>g.distanceTo(A)>c*7)&&(!a||Math.hypot(A.x-a[0],A.y-a[1],Math.abs(A.z)-Math.abs(a[2]))>.045)&&n.engines.every(g=>Math.hypot(A.x-g.x,A.y-g.y,A.z-g.z)>g.size*.8+c*3),u=(A,g,f=null)=>{let m=A.clone().addScaledVector(g,Hi*c);r.push(Object.assign(m,{dx:g.x,dy:g.y,dz:g.z,size:c,seat:A,pod:f,skirt:A.skirt}))},d=(A,g)=>{for(let[f,m]of Ks.tries)for(let[y,M,v]of g){let S=[];c=Xh[e]*f;for(let _ of[1,-1]){let x=De(A[0],A[1],A[2]*_),b=x0(l,o,De(y,M,v*_),x,c,m);if(!b||!h(b)||!_0(l,b.clone().addScaledVector(x,Hi*c),x,c))break;S.push([b,x])}if(!(S.length<2||Math.abs(S[0][0].y-S[1][0].y)+Math.abs(S[0][0].z+S[1][0].z)>.02)){for(let[_,x]of S)u(_,x);return!0}}return!1},p=(A,g,f)=>A.flatMap(m=>g.map(y=>[m,y,f(m,y)])).sort((m,y)=>y[2]-m[2]);for(let A of[1,-1]){d([0,0,1],p(Dn(.44*A,.14*A,.02),Dn(-.07,.07,.01),(g,f)=>Math.abs(g)-Math.abs(f)*1.2).map(([g,f])=>[g,f,0]));for(let g of[1,-1])d([0,g,0],p(Dn(.44*A,.12*A,.02),Dn(.02,.31,.0145),(f,m)=>Math.abs(f)-m*.15).map(([f,m])=>[f,0,m]))}for(let A of[1,-1])d([0,A,0],p(Dn(-.24,.12,.03),Dn(.05,.31,.0145),(g,f)=>f-Math.abs(g+.05)*.5).map(([g,f])=>[g,0,f]));if(!d([1,0,0],p(Dn(.03,.29,.0145),Dn(-.05,.05,.01),(A,g)=>{let f=tr(l,De(.8,g,A),De(-1,0,0));return f?.8-f.d-Math.abs(g):-9}).slice(0,90).map(([A,g])=>[0,g,A]))){let A=De(1,0,0),g=p(Dn(.42,-.3,.02),Dn(-.108,.108,.012),(M,v)=>M-Math.abs(v)).map(([M,v])=>[M,v,0,0]),f=[-1,1].flatMap(M=>p(Dn(.42,-.3,.02),Dn(.03,.29,.013),(v,S)=>v-S*.3).map(([v,S])=>[v,0,S,M])),m=(M,v,S,_)=>{let x=[];for(let b of[1,-1]){let C=De(0,_,_?0:b),w=x0(l,o,De(M,v,S*b),C,c,2.2);if(!w||!h(w))return null;w.addScaledVector(C,c*1.15);for(let R of[1.2,2.4,3.6]){let I=tr(l,w.clone().addScaledVector(A,-R*c).addScaledVector(C,.8),C.clone().negate());if(!I||I.d-.8>c*1.45||I.thick<c)return null}if(!y0(o,w,A,c)||!_0(l,w.clone().addScaledVector(A,Hi*c),A,c))return null;x.push(w)}return x},y=null;for(let M of[.8,.55,.42]){c=Xh[e]*M;for(let v of[...g,...f])if(y=m(...v))break;if(y){for(let v of y)u(v,A,!0);break}}}for(let A of r){let g=G_(n,A);[W_,X_,Y_][t.family](g,i,A.pod,s,-A.skirt),g.done()}}function G_(n,{seat:t,dx:e,dy:i,dz:s,size:r}){let o=De(e,i,s),[a,l]=qh(o),c=Xs(n.layout,t),h=De(),u=De(),d=De(),p=(f,m,y,M=1)=>t.clone().addScaledVector(o,f*r).addScaledVector(a,Math.cos(y)*m*M*r).addScaledVector(l,Math.sin(y)*m*r),A=(f,m,y,M=!1)=>{h.set(0,0,0);for(let S of f)h.add(S);h.divideScalar(f.length),u.subVectors(f[1],f[0]).cross(d.subVectors(f[2],f[0]));let v=u.dot(h.sub(y))>0;n.poly(v===M?[...f].reverse():f,m,c)},g=n.p.length/3;return{at:p,face:A,lathe(f,m,{inward:y=!1,stretch:M=1,phase:v=0,cap:S=null}={}){for(let _=1;_<f.length;_++)for(let x=0;x<m;x++){let b=v+x*2*Math.PI/m,C=v+(x+1)*2*Math.PI/m,[w,R]=f[_-1],[I,U,L]=f[_],k=Math.abs(w-I)<1e-6,X=p(k?w-(y?-1:1):(w+I)*.5-(R-U)*(R+U)*.5/(I-w||1),0,0);A([p(w,R,b,M),p(I,U,b,M),p(I,U,C,M),p(w,R,C,M)],L,X,y)}if(S!==null){let[_,x]=f.at(-1);A(Array.from({length:m},(b,C)=>p(_,x,v+C*2*Math.PI/m,M)),S,p(_-1,0,0))}},body(f,m,y=!1){let M=De(),v=f[0].length;f.flat().forEach(S=>M.add(S)),M.divideScalar(f.length*v);for(let S=1;S<f.length;S++)for(let _=0;_<v;_++){let x=(_+1)%v;A([f[S-1][_],f[S][_],f[S][x],f[S-1][x]],m[(S+_)%m.length],M)}y&&A(f[0],m[0],M),(y||f.at(-1).length>4)&&A(f.at(-1),m[0],M)},done(){let f=new Oe,m=n.p.length/3;for(let y=g;y<m;y++)f.expandByPoint(h.fromArray(n.p,y*3));n.solids.push({box:f,start:g,end:m,jet:!0})}}}var so=Math.PI*2,V_=9205840,H_=4609135;function W_(n,t,e,i,s){let r=i?11:7;if(e?n.lathe([[-4.9,.3,8488325],[-3.7,1.05,8488325],[-2,1.55,8488325],[.12,1.5,5988968]],8,{cap:3159612}):n.lathe([[s,1.82,3159612],[.12,1.82,3159612],[.32,1.64,5988968]],8,{stretch:1.18,phase:so/16,cap:5988968}),n.lathe([[.1,1.22,8488325],[.7,1.04,8488325]],r,{cap:3159612}),n.lathe([[.5,.5,3159612],[1.1,.68,5988968],[1.56,.91,V_],[Hi,1,H_],[Hi,.87,1382686]],r),n.lathe([[Hi,.87,1382686],[1.3,.66,1382686],[.8,.3,527376]],r,{inward:!0,cap:527376}),!!i){for(let o=0;o<4;o++){let a=(o+.5)*so/4,l=c=>[n.at(.3,1.62,a+c*.055),n.at(1.02,1.02,a+c*.09),n.at(1.32,.76,a+c*.11),n.at(.3,.5,a+c*.17)];n.body([l(-1),l(1)],[3159612,5988968],!0)}if(!e)for(let o of[0,Math.PI]){let l=(c,h)=>Array.from({length:6},(u,d)=>{let p=d*so/6;return n.at(c,Math.hypot(1.56+Math.cos(p)*h,Math.sin(p)*h),o+Math.atan2(Math.sin(p)*h,1.56+Math.cos(p)*h))});n.body([l(.2,.2),l(.96,.34)],[3159612,1382686])}}}function X_(n,t,e,i,s){let r=i?11:8;e?n.lathe([[-5.1,.2,11507330],[-3.7,1,11507330],[-2,1.55,10123342],[.3,1.42,11507330],[.74,1.2,10123342]],r,{cap:3159612}):n.lathe([[s,2.12,11507330],[-.05,2.05,11507330],[.34,1.7,11507330],[.7,1.28,10123342]],r,{cap:3159612}),n.lathe([[1.5,.8,3877410],[.8,.42,2890776]],r,{inward:!0,cap:527376});let o=6;for(let a=0;a<o;a++){let l=a*so/o,c=a%2*.07,h=(u,d,p,A)=>[n.at(u,d,l-p),n.at(u,d*1.03,l),n.at(u,d,l+p),n.at(u,d-A,l)];n.body([h(.4,1.3+c,.6,.3),h(1.05,1.33+c,.6,.24),h(1.6,1.08+c,.36,.15),h(Hi+.12,.93+c,.07,.05)],a%2?[11507330]:[10123342])}}function Y_(n,t,e,i,s){e?n.lathe([[-5.2,.1,4012880],[-3,1.35,4012880],[-.6,1.66,2499887],[.2,1.3,4012880]],6,{cap:2499887}):n.lathe([[s,2.05,2499887],[.05,1.9,4012880],[.36,1.4,2499887]],6,{cap:2499887});let a=t.clone().multiplyScalar(1.25/Math.max(t.r,t.g,t.b,.01));n.lathe([[.2,.62,a],[.62,.66,a],[1.12,.06,a]],6);for(let l=0;l<6;l++){let c=(l+.5)*so/6,h=l%2?1:.76,u=(d,p,A,g)=>[n.at(d,p+g,c),n.at(d,p,c+A),n.at(d,p-g*.7,c),n.at(d,p,c-A)];n.body([u(.1,1.02,.2,.16),u(.8*h,1.24,.3,.24),u((Hi+.35)*h,1.42,.02,.02)],l%2?[4012880,2499887]:[2499887,4012880])}}var Qh=new Map,q_=n=>n.isColor?n:(Qh.has(n)||Qh.set(n,new Ct(n)),Qh.get(n)),ro=class{p=[];n=[];c=[];zone=[];nozzle=[];engines=[];mounts=[];solids=[];tear=[];edges=[];constructor(t,e){this.layout=t,this.pitch=e}poly(t,e,i=0,s=!1){let r=q_(e),o=t[0],a=Tt(),l=Tt();for(let c=2;c<t.length;c++){let h=t[c-1],u=t[c];if(a.subVectors(h,o).cross(l.subVectors(u,o)),!(a.lengthSq()<1e-22)){a.normalize();for(let d of[o,h,u]){this.zone.push(i+32*s),this.p.push(d.x,d.y,d.z),this.n.push(a.x,a.y,a.z),d.bend?this.tear.push(d.bend.x,d.bend.y,d.bend.z,d.seam+(d.heat||0)*.5):this.tear.push(0,0,0,d.seam?d.seam+.5:0),this.c.push(r.r,r.g,r.b);let p=this.port;p?this.nozzle.push((d.y-p.y)/p.r,(d.z-p.z)/p.r):this.nozzle.push(4,4)}}}}loft(t,e,i=.61,s=8){let r,o=[],a=new Oe,l=this.p.length/3;for(let c=0;c<t.length;c++){let[h,u,d,p,A,g=0]=t[c],f=[],m=Math.cos(g),y=Math.sin(g);for(let M=0;M<s;M++){let v=(M+.5)*Wn/s,S=Math.cos(v),_=Math.sin(v);s===8&&(S=Math.sign(S)*(Math.abs(S)>.6?1:i),_=Math.sign(_)*(Math.abs(_)>.6?1:i)),s===4&&(S=Math.sign(S),_=Math.sign(_)),S*=p*.5,_*=A*.5,f.push(Tt(h,u+S*m-_*y,d+_*m+S*y))}for(let M of f)a.expandByPoint(M);if(!r)o.push([...f].reverse());else for(let M=0;M<s;M++){let v=(M+1)%s;o.push([r[M],r[v],f[v],f[M]])}if(r&&this.cut&&r[0].x!==h){let M=new Oe().setFromPoints(r).union(new Oe().setFromPoints(f));M.distanceToPoint(this.cut.center)<=this.cut.radius&&this.sections.push({a:r,b:f,box:M})}c===t.length-1&&o.push(f),r=f}if(this.layout)i0(this,o,e,t);else for(let c of o)this.poly(c,e);this.solids.push({box:a,start:l,end:this.p.length/3})}box(t,e,i,s,r,o,a,l=0){this.loft([[t-s*.5,e,i,r,o],[t+s*.5,e,i,r,o]],a,l,l?8:4)}tube(t,e,i,s,r,o,a=10){this.loft([[t-s*.5,e,i,r,r],[t+s*.5,e,i,r,r]],o,0,a)}engine(t,e,i,s,r,o=!1){let a=o?18:16,l=(c,h,u,d)=>this.tube(t+s*c,e,i,s*h,s*u,d,a);this.loft([[t,e,i,s,s],[t+.54*s,e,i,s*.87,s*.87],[t+1.6*s,e,i,s*1.14,s*1.14]],3159612,0,a);for(let c=0;c<4;c++)l(.13+.22*c,.071,1.022-c*.016,c%2?5988968:1382686);l(0,.086,1.052,o?10123342:8488325),l(-.032,.053,.91,527376),this.port={y:e,z:i,r:.384*s},l(-.053,.035,.768,r.clone().multiplyScalar(1.33)),this.port=null,this.engines.push({x:t-.08*s,y:e,z:i,size:s})}finish(){let t=new ye;for(let[e,i]of[["position",this.p],["normal",this.n],["color",this.c]])t.setAttribute(e,new jt(i,3));return t.setAttribute("nozzle",new jt(this.nozzle,2)),t.setAttribute("zone",new jt(this.zone,1)),t.setAttribute("tear",new jt(this.tear,4)),{geo:t,engines:this.engines,mounts:this.mounts,solids:this.solids,edges:this.edges,rim:this.rim,ramp:this.ramp,thrusters:this.thrusters??[]}}};function Q_(n,t,e,i){let s=e?4:6,r=t.color.clone().multiplyScalar(3.4),o=i?1.35:1,a=(l,c,h,u,d,p,A,g=0,f=0)=>n.loft([[l,h,u,d*.08,p*.08,f],[l+(c-l)*.35,h,u+g*.35,d,p,f],[c,h,u+g,d*.04,p*.04,f]],A,.55,s);a(-.42,.52,.02,0,.13*o,.12*o,6118008);for(let l of[-1,1])a(-.5,.3,-.01,l*.24*o,.07*o,.13*o,3486790,-l*.1,l*.5),!e&&(a(-.34,.12,.03,l*.12*o,.03,.03,r,-l*.03),i&&a(-.3,.34,-.1,l*.13,.1,.09,1447197,-l*.02),n.engines.push({x:-.46,y:0,z:l*.22*o,size:i?.096:.076}));i&&!e&&(a(-.2,.4,-.12,0,.07,.07,r),a(-.3,.2,.15,0,.1,.04,3486790))}function Z_(n,t,e,i=!1){if(t.family===2){Q_(n,t,e,i);return}let s=n.loft.bind(n),r=t.family?11507330:8488325,o=e?4:8,a=i?.31:.206,l=i?.165:.112;s([[-.445,0,0,l,a],[-.155,.012,0,l*1.38,a*1.08],[.51,.014,0,i?.058:.021,i?.09:.032]],5988968,.52,o);for(let c of[-1,1])t.family?s([[-.426,.073,c*(i?.49:.418),.019,.012],[-.22,.025,c*(i?.32:.255),.067,i?.38:.312],[.02,-.005,c*.146,.079,.261],[.29,-.006,c*.12,.028,.081],[.43,0,c*.102,.004,.013]],r,.48,o):(s([[-.364,.002,c*(i?.31:.237),.038,i?.48:.403],[.196,.013,c*(i?.14:.105),.028,.067]],r,.57,4),s([[-.462,.116,c*(i?.19:.144),.174,.021],[-.088,.035,c*.095,.068,.04]],5988968,.54,4)),e||(s([[-.433,.013,c*(i?.145:.112),.114,.117],[.11,.018,c*(i?.125:.099),.066,.059]],3159612,.52),n.box(-.243,.014,c*(i?.145:.111),.23,.112,.125,r,.53),n.box(-.446,.013,c*(i?.145:.112),.016,.064,.077,t.color.clone().multiplyScalar(4),.49),n.tube(.157,-.012,c*.19,.28,.018,1382686,6),i&&(n.tube(.05,-.072,c*.24,.42,.084,3159612,8),n.tube(.26,-.072,c*.24,.06,.058,t.color.clone().multiplyScalar(3.4),8),n.box(-.04,.078,c*.115,.44,.075,.098,t.family?10123342:7487539,.5),n.box(.16,.082,c*.115,.06,.032,.046,t.color.clone().multiplyScalar(2.6),.4),n.box(-.34,.115,c*.26,.18,.13,.022,5988968,.45)),n.engines.push({x:-.45,y:.013,z:c*(i?.145:.112),size:i?.096:.076}));e||s([[-.154,.071,0,.047,.089],[.025,.086,0,.115,.126],[.258,.037,0,.034,.054]],527376,.52)}function ob(n,t,e,i=!1,s=!1,r=!1,o=!1){let a=new ro(e?to(t,e):null,e>=3?.009:.016),l=Me(n.seed+"/yard/"+t.side+"/"+e);return a.cut=t.ships.find(c=>c.rank===e&&c.breach)?.breach,a.sections=[],e?[l0,h0,u0][t.family](a,t,e,l,o):Z_(a,t,i,s),e&&(r?M0(a,t,e,t.color,r!=="small"):A0(a,t,e)),e&&n0(a,Me(n.seed+"/peel/"+t.side+"/"+e)),a.cut&&(a.rim=ud(a,a.cut)),a.finish()}function ab(n){return n.family===2?["ion","lance","rail","ion","lance","rail"]:n.family?["plasma","ion","lance","plasma","ion","lance"]:["cannon","flak","rail","cannon","flak","rail"]}function lb(n,t=["cannon","plasma","ion"][n.family]){let e=new ro(!1),i=new ro(!1),s=[5988968,11507330,5657452][n.family],o={cannon:.072,rail:.092,flak:.052,plasma:.076,ion:.06,lance:.09}[t]??(n.family?.079:.072),a={cannon:new Ct(16755268).multiplyScalar(2.6),rail:new Ct(10148095).multiplyScalar(3.4),flak:new Ct(16750134).multiplyScalar(2.6),plasma:n.color.clone().multiplyScalar(3.2),ion:new Ct(7137535).multiplyScalar(3.5),lance:n.color.clone().lerp(new Ct(1,1,1),.35).multiplyScalar(3.8)}[t]??n.color.clone().multiplyScalar(2.8);function l(h,u,d,p,A=20){for(let g=0;g<A;g++){let f=(m,y)=>Tt(u*Math.cos(m*Wn/A),h+y*d,u*Math.sin(m*Wn/A));e.poly([f(g,0),f(g,1),f(g+1,1),f(g+1,0)],p),e.poly([Tt(0,h+d,0),f(g+1,1),f(g,1)],p)}}let c=t==="rail"||t==="lance"?.034:t==="flak"||t==="ion"?.032:.031;if(l(-.022,c,.009,3159612),l(-.013,c*.9,.005,s),l(-.008,c*.82,.003,1382686),n.family===2){let h=n.color.clone().lerp(a,.35).multiplyScalar(1.3),u=3486790,d=t==="rail";for(let p=0;p<6;p++){let A=(p+.5)*Wn/6,g=Math.cos(A)*.024-.004,f=Math.sin(A)*.026;e.loft([[g-.008,-.003,f,.014,.01],[g,.004+.003*(p%2),f,.024,.014],[g+.008,0,f,.012,.008]],p%2?u:s,.5,6)}l(-.004,.017,.004,h,8),i.loft([[-.02,0,0,.012,.02],[.004,0,0,.024,.034],[.034,0,0,.01,.022]],s,.5,6);for(let p of[-1,1]){let A=p*.0105;for(let g of[-1,1])i.loft([[.006,g*.005,A,.006,.007],[.034,g*.0068,A,.0074,.009],[o-(g>0?0:.012),g*.0042,A*.98,.0016,.002]],g>0?s:u,.5,5);if(i.loft([[.02,0,A,.004,.004],[o*.6,0,A,.0062,.0062],[o-.004,0,A,.0022,.0022]],h,.5,6),d)for(let g=0;g<3;g++)i.loft([[.036+g*.015,0,A,.018,.015],[.041+g*.015,0,A,.02,.017]],g%2?u:h,.5,6);t==="ion"&&i.loft([[o-.012,0,A,.004,.004],[o-.004,0,A,.011,.011],[o,0,A,.003,.003]],h,.5,6)}}else if(t==="rail"){e.box(-.016,-.001,0,.042,.022,.054,3159612,.45),e.box(-.02,.011,0,.028,.009,.042,s,.5);for(let h of[-1,1]){e.loft([[-.024,-.002,h*.024,.02,.01],[.008,.002,h*.024,.028,.012],[.02,-.002,h*.024,.016,.009]],s,.55,8);let u=h*.0105;i.box(.016,0,u,.042,.018,.013,3159612,.4),i.box((o+.024)/2,.0045,u,o-.024,.0055,.0065,5988968,.3),i.box((o+.024)/2,-.0045,u,o-.024,.0055,.0065,5988968,.3),i.box((o+.024)/2,0,u,o-.028,.0032,.0036,a);for(let d=0;d<4;d++){let p=.038+d*.017;i.box(p,0,u,.005,.014,.012,d%2?8488325:a,.4)}}}else if(t==="flak"){l(-.005,.029,.013,s,10),l(.008,.021,.008,3159612,10),e.box(-.015,.018,0,.01,.011,.005,5988968),e.box(-.015,.022,0,.005,.004,.018,8488325),e.box(-.013,.022,0,.004,.003,.008,a.clone().multiplyScalar(.45));for(let h of[-1,1]){e.box(-.004,.002,h*.029,.024,.017,.012,3159612,.5);for(let u of[-.006,.006]){let d=h*.0095;i.tube(.014,u,d,.024,.009,1382686,8),i.tube((o+.018)/2,u,d,o-.018,.0056,3159612,8),i.tube(o-.003,u,d,.008,.008,5988968,8)}i.box(.014,0,h*.016,.016,.008,.004,a)}}else if(t==="lance"){e.loft([[-.032,-.002,0,.022,.042],[-.005,.008,0,.03,.05],[.024,-.002,0,.018,.032]],s,.48,10),e.box(-.014,.017,0,.032,.008,.02,10123342,.5),i.box(.016,0,0,.042,.022,.028,3159612,.48),i.tube(.038,0,0,.046,.011,a,10);for(let h of[-1,1]){let u=h*.0115;i.loft([[.018,0,u,.016,.008],[.056,0,u*.95,.011,.006],[o,0,u*.72,.006,.004]],10123342,.45,8),i.box(.052,0,u*.55,.058,.0035,.0035,a)}}else if(t==="ion"){l(-.006,.03,.015,s,12),l(.009,.022,.011,10123342,12),l(.02,.012,.006,a,12),i.tube(.014,0,0,.032,.024,3159612,12);for(let h=0;h<3;h++){let u=.024+h*.012,d=.025-h*.004;i.tube(u,0,0,.005,d,h===1?a:10123342,12)}for(let h of[-1,1]){let u=h*.011;i.tube(o*.62,0,u,o*.68,.0065,3159612,8),i.tube(o-.005,0,u,.01,.0095,a,8)}i.tube(o*.55,.011,0,o*.6,.006,5988968,8)}else if(t==="plasma"){e.loft([[-.028,-.002,0,.024,.052],[0,.006,0,.032,.056],[.018,-.002,0,.02,.042]],s,.5,10);for(let h of[-1,1]){e.box(-.006,.012,h*.022,.028,.007,.007,a);let u=h*.0105;i.tube(.014,0,u,.038,.016,1382686,10),i.tube(.03,0,u,.022,.017,10123342,10),i.tube((o+.032)/2,0,u,o-.032,.0095,3159612,10),i.tube(o-.007,0,u,.014,.013,s,10),i.tube(o-.001,0,u,.004,.009,a,10)}}else{e.box(-.014,.002,0,.036,.024,.054,s,.45),e.box(-.022,.012,0,.018,.009,.036,3159612,.5);for(let h of[-1,1]){e.loft([[-.022,-.002,h*.024,.02,.01],[.002,.001,h*.024,.032,.013],[.016,-.003,h*.024,.018,.009]],s,.6,8),e.box(-.014,.009,h*.021,.018,.004,.007,a);let u=h*.0097;i.tube(.012,0,u,.036,.015,1382686,10),i.tube(.026,0,u,.021,.016,8488325,10),i.tube((o+.032)/2,0,u,o-.032,.0085,3159612,10),i.tube(o-.006,0,u,.012,.012,5988968,10),i.tube(o,0,u,.003,.008,527376,10)}}for(let h of[-1,1])for(let u=0;u<10;u++){let d=p=>Tt(o,Math.cos((p+.5)*Wn/10),Math.sin((p+.5)*Wn/10));i.poly([Tt(o,0,0),d(u),d(u+1)],3159612,h<0?-91:-92)}return{...i.finish(),base:e.finish(),barrel:o,kind:t}}var fe=(n=0,t=0,e=0)=>new z(n,t,e),S0=16,b0=32,T0=64,J_=[0,.15,.24,.32],$_=[0,.6,.8,1],K_=[0,0,.55,.8],j_=[{cuts:[2],loose:[[3,2]]},{cuts:[1],loose:[[2,1]]},{cuts:[0,2],loose:[[2,3]]},{cuts:[1,3],loose:[[2,2]]}],tv=[{cuts:[0,1,2,3],loose:[[2,1],[3,3]]},{cuts:[0,2,3],loose:[[1,2],[3,1]]},{cuts:[0,1,3],loose:[[2,2],[2,3]]},{cuts:[1,2,3],loose:[[1,1],[3,2]]}],w0=[-.514,-.302,-.074,.119,.306,.524];function gb({rank:n,family:t=0,grade:e,nr:i=0,dent:s=0}){let r=to({family:t},n),o=new Uint8Array(He),a=[],l=[],c=Me(`rend/${n}/${e}/${i}`),h={grade:e,nr:i,layout:r,open:o,strain:J_[e],dent:s,char:$_[e],ember:K_[e],q:Array.from({length:He},()=>new Zt),at:Array.from({length:He},()=>fe()),cells:a};if(e<2){for(let _=0;_<He;_++)a.push(0);return Zh(h)}let u=e>2,{cuts:d,loose:p}=(u?tv:j_)[i%au],A=new bn,g=(_,x,b)=>l.push({q:x,at:_.clone().add(b).sub(_.clone().applyQuaternion(x))})-1,f=0,m=0,y=0,M=c()<.5?1:-1,v=[];for(let _=0;_<5;_++){if(!_||d.includes(_-1)){let x=_;for(;x<4&&!d.includes(x);)x++;let b=fe((w0[_]+w0[x+1])/2,0,0);if(!_)m=g(b,new Zt,fe());else{let C=M*c.range(...u?[.1,.17]:[.035,.06]),w=c.range(-1,1)*(u?.09:.03),R=c.range(...u?[.1,.3]:[.02,.07])*(c()<.5?1:-1);y+=u?c.range(.078,.092):c.range(.054,.062),m=g(b,new Zt().setFromEuler(A.set(R,C,w)),fe(y,c.range(-1,1)*(u?.024:.006),-M*c.range(...u?[.014,.034]:[.002,.007]))),M=-M}f=_}v.push(m)}for(let _=0;_<He;_++)a.push(v[_>>2]);for(let[_,x]of p){let b=l[v[_]],C=x===1?-1:1,w=x===3,R=r.width,I=w?fe(0,r.top,C*R):fe(0,0,C*R),U=w?new Zt().setFromEuler(A.set(-(u?.34:.2),0,u?.12:.05)):new Zt().setFromEuler(A.set(-C*(u?.42:.26),C*(u?-.2:-.09),0)),L=w?fe(u?.02:0,u?.05:.012,0):fe(u?-.012:0,u?.014:.004,C*(u?.045:.012)),k=b.q.clone().multiply(U),X=I.clone().add(L).sub(I.clone().applyQuaternion(U)).applyQuaternion(b.q).add(b.at);a[_*4+x]=l.push({q:k,at:X})-1}h.longer=y;for(let _ of l)_.at.x-=y/2;for(let _=0;_<He;_++)h.q[_].copy(l[a[_]].q),h.at[_].copy(l[a[_]].at);let S=(_,x,b)=>{a[_]!==a[x]&&(o[_]|=b,o[x]|=b)};for(let _=0;_<He;_++)_+4<He&&S(_,_+4,1<<(_>>2)),_%4===0&&(S(_,_+1,S0),S(_,_+2,b0),S(_,_+3,T0),S(_+3,_+1,S0),S(_+3,_+2,b0));return Zh(h)}var Zh=n=>(n.place=(t,e,i)=>i.copy(t).applyQuaternion(n.q[e]).add(n.at[e]),n.zone=(t,e,i)=>Xs(n.layout,{x:t,y:e,z:i}),n);function xb(n,t,e){let i=o=>o.apart??(o.grade>1?1:0),s=o=>n[o]+(t[o]-n[o])*e,r=n.open.map((o,a)=>e<1?o|t.open[a]:t.open[a]);return Zh({...n,open:r,strain:s("strain"),char:s("char"),ember:s("ember"),q:n.q.map((o,a)=>o.clone().slerp(t.q[a],e)),at:n.at.map((o,a)=>o.clone().lerp(t.at[a],e)),apart:i(n)+(i(t)-i(n))*e})}function Ul(n,t,e){if(!n.includes(t))throw Error("Hull shader has changed");return n.replace(t,()=>e)}function _b(n){return n.vertexShader=Ul(Ul(n.vertexShader,"void main(){",`uniform vec4 lotQ[20],lotP[20],sore;
flat varying float rift;
void main(){
  rift=0.;`),"}else if(internalFace>.5){gl_Position=vec4(0.,0.,2.,1.);return;}",`}else{
    int home=int(mod(area+.5,32.)),seams=int(lotP[home].w+.5);
    if(internalFace>.5&&(int(area/32.)&seams)==0){gl_Position=vec4(0.,0.,2.,1.);return;}
    if(seams!=0){
      rift=float(seams);
      if(tear.x<.5&&(int(tear.w)&seams)!=0){
        vec3 phase=position.yzx*87.+position.zxy*61.+sore.z,buckle=sin(phase)+.58*sin(phase.yzx*2.14),teeth=sin(position*477.+phase.zxy*3.4);
        lip=2.*fract(tear.w)*sore.w;
        p+=(tear.xyz*.6+lip*(.0075*buckle+.0046*teeth))*sore.w;
      }
    }
    p=rotateChunk(p,lotQ[home])+lotP[home].xyz;n=rotateChunk(n,lotQ[home]);
  }`),n.fragmentShader=Ul(Ul(n.fragmentShader,"void main(){",`uniform vec4 sore,cutAt;uniform vec3 bay;
flat varying float rift;
void main(){
  float sooted=0.;`),"  if(cut.w>0.&&cutDist<.071){",`  if(sore.x>0.){
    // Soot lies in patches and along every open break.
    float d=1.;int seams=int(rift+.5);
    vec3 at=abs(vec3(vLocal.z+bay.x,vLocal.z-bay.x,vLocal.y-bay.y));
    vec4 off=abs(vLocal.x+bay.z*vLocal.y-.14*vLocal.z-cutAt);
    if((seams&1)!=0)d=min(d,off.x);if((seams&2)!=0)d=min(d,off.y);
    if((seams&4)!=0)d=min(d,off.z);if((seams&8)!=0)d=min(d,off.w);
    if((seams&16)!=0)d=min(d,at.x);if((seams&32)!=0)d=min(d,at.y);if((seams&64)!=0)d=min(d,at.z);
    float smudge=noise3(vLocal*vec3(8.,17.,17.)+sore.z)+.35*noise3(vLocal*vec3(37.,71.,71.)+sore.z);
    float black=smoothstep(1.02-.3*sore.x,1.28-.3*sore.x,smudge);
    black=max(black,sore.w*exp(-d*24.)*(.55+.45*smoothstep(.3,.8,smudge)));
    color*=1.-(lamp>.5?.97:.88)*black;
    sooted=black;
    float grain=noise3(vLocal*vec3(61.,93.,93.)),hot=smoothstep(.62,1.02,.55*grain+.7*noise3(vLocal*vec3(9.,17.,17.)+sore.z));
    // Decks and frames inside, black between them.
    if(internalFace>.5){
      float frames=smoothstep(.55,.95,max(abs(sin(vLocal.y*210.)),abs(sin(vLocal.z*150.+vLocal.y*40.))));
      color=color*.35+vec3(.05,.055,.062)*frames*(.35+.65*grain);
      color+=(vec3(1.5,.17,.012)*hot+vec3(.4,.24,.05)*hot*hot*hot)*.8*sore.y*(.2+.8*(1.-frames));
    }else{
      float rim=exp(-d*230.)*(.05+1.1*hot);
      color+=(vec3(2.1,.25,.015)*rim+vec3(.5,.32,.08)*rim*rim)*sore.y;
    }
  }
  if(cut.w>0.&&cutDist<.071){`),Object.assign(n.uniforms,{lotQ:{value:Array.from({length:He},()=>new Jt(0,0,0,1))},lotP:{value:Array.from({length:He},()=>new Jt)},sore:{value:new Jt},cutAt:{value:new Jt},bay:{value:fe()}}),n}function vb(n,t){let e=n.uniforms;for(let i=0;i<He;i++)t?e.lotQ.value[i].copy(t.q[i]):e.lotQ.value[i].set(0,0,0,1),t?e.lotP.value[i].set(t.at[i].x,t.at[i].y,t.at[i].z,t.open[i]):e.lotP.value[i].set(0,0,0,0);t&&(e.cutAt.value.set(...t.layout.cuts),e.bay.value.set(t.layout.width,t.layout.top,t.layout.slope)),e.sore.value.set(t?.char??0,t?.ember??0,t?t.nr*7.3+t.dent*1.9:0,t?t.apart??(t.grade>1?1:0):0),n.uniformsNeedUpdate=!0}var ev=(n,t)=>t<16?n>>2===Math.log2(t)?n+4:n-4:t===T0?n^3:-1;function yb(n,t,e){let i=Me(`scraps/${n.grade}/${n.nr}/${t.length}`),s=n.grade>2,r={position:[],normal:[],home:[],hub:[],tone:[]},o=t.filter(f=>n.open[f.id]&f.bit&&f.a.distanceTo(f.b)>.008);if(n.grade<2||!o.length)return null;let a=fe(),l=fe(),c=fe(),h=(f,m,y,M,v)=>{for(let[S,_,x]of f){c.subVectors(_,S).cross(l.subVectors(x,S)).normalize();for(let b of[S,_,x])r.position.push(b.x,b.y,b.z),r.normal.push(c.x,c.y,c.z),r.home.push(m.x,m.y,m.z),r.hub.push(y.x,y.y,y.z,M),r.tone.push(...v(b))}},u=(f,m)=>n.place(e(f,fe()),m,fe()),d=[],p=f=>d.every(m=>m.distanceTo(f)>(s?.05:.07))&&d.push(f.clone()),A=s?7:3;for(let f=0;f<400&&A;f++){let m=i.pick(o),y=ev(m.id,m.bit);if(y<0||y>=He||n.cells[y]===n.cells[m.id])continue;let M=fe().lerpVectors(m.a,m.b,i.range(.2,.8)),v=u(M,m.id),S=u(M,y),_=v.distanceTo(S);if(_<.012||_>.13||!p(M))continue;let x=fe().subVectors(m.b,m.a).normalize(),b=Math.min(m.a.distanceTo(m.b)*.7,i.range(.006,.013)),C=fe().crossVectors(m.normal,x).normalize();C.dot(a.set(0,M.y,M.z))<0&&C.negate();let w=s&&i()<.4,R=i.range(-.2,.5)*_,I=i.range(-1.3,1.3),U=9,L=null;for(let k=0;k<=U;k++){let X=k/U,V=Math.sin(X*Math.PI),tt=fe().lerpVectors(v,S,X).addScaledVector(C,R*V+.0015);w&&tt.addScaledVector(C,_*.7*V*V);let P=I*V,B=b*(w?1-.75*V:1-.35*V)*.5,G=x.clone().multiplyScalar(Math.cos(P)*B).addScaledVector(C,Math.sin(P)*B),J=[tt.clone().sub(G),tt.clone().add(G)];L&&!(w&&k===5)&&h([[L[0],L[1],J[1]],[L[0],J[1],J[0]]],M,fe(),0,()=>[.07+.04*X,w&&(k===4||k===6)?.8:.05]),L=J}A--}for(let f=s?20:5;f--;){let m=i.pick(o),y=fe().lerpVectors(m.a,m.b,i()),M=fe(0,y.y,y.z).normalize().add(fe(i.range(-.5,.5),i.range(-.6,.6),i.range(-.6,.6))),v=u(y,m.id).addScaledVector(M,i.range(.015,s?.085:.04)),S=(s?.0052:.004)*i.range(.6,1)*(i()<.2?2:1),_=Array.from({length:4},(b,C)=>fe(...[[1,.1,.3],[-.7,.5,.5],[-.4,-.6,.2],[.1,.1,-1]][C]).multiply(fe(i.range(.7,1.7),i.range(.4,1),i.range(.5,1.4))).multiplyScalar(S)),x=[i.range(.05,.13),i()<.25?.8:0];h([[_[0],_[1],_[2]],[_[0],_[3],_[1]],[_[1],_[3],_[2]],[_[2],_[3],_[0]]],y,v,i.range(.25,.7)*(i()<.5?-1:1),()=>x)}let g=new ye;for(let[f,m]of[["position",3],["normal",3],["home",3],["hub",4],["tone",2]])g.setAttribute(f,new jt(r[f],m));return g}var Mb=({key:n,screenOutput:t,gain:e=1})=>new ke({side:sn,uniforms:{key:n,screenOutput:t,gain:{value:e},time:{value:0},apart:{value:1},ember:{value:1}},vertexShader:`attribute vec3 home;attribute vec4 hub;attribute vec2 tone;uniform float time,apart;varying vec3 vNormal;varying vec2 look;
void main(){
  vec3 p=position,n=normal;look=tone;
  if(hub.w!=0.){
    // Scrap turns, and floats about its place.
    float seed=dot(hub.xyz,vec3(91.,57.,73.)),a=time*hub.w+seed*6.;vec3 axis=normalize(sin(seed*vec3(3.,5.,7.))+.01);
    float c=cos(a),s=sin(a);
    p=p*c+cross(axis,p)*s+axis*dot(axis,p)*(1.-c);n=n*c+cross(axis,n)*s+axis*dot(axis,n)*(1.-c);
    p+=hub.xyz+.0045*sin(time*vec3(.31,.43,.37)+seed*vec3(5.,3.,9.));
  }
  p=mix(home,p,apart);
  vNormal=normalize(mat3(modelMatrix)*n);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`,fragmentShader:`uniform vec3 key;uniform float gain,ember;uniform bool screenOutput;varying vec3 vNormal;varying vec2 look;
void main(){
  vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
  vec3 color=look.x*(vec3(.16,.19,.25)+vec3(.25,.27,.3)*max(0.,n.y)+vec3(2.1,2.02,1.92)*max(0.,dot(n,key)));
  color+=vec3(1.9,.23,.018)*look.y*ember;
  if(screenOutput){color*=gain;color=clamp(color*(2.51*color+.03)/(color*(2.43*color+.59)+.14),0.,1.);color=pow(color,vec3(.455));}
  gl_FragColor=vec4(color,1.);
}`});export{sn as a,Us as b,Mc as c,Gu as d,qu as e,Sn as f,Ae as g,we as h,je as i,tn as j,fn as k,wn as l,dn as m,Fn as n,I0 as o,Ve as p,qt as q,Zt as r,z as s,Jt as t,ve as u,ie as v,bn as w,nn as x,$i as y,Ct as z,hc as A,Di as B,Oe as C,uc as D,hn as E,jt as F,Qn as G,ye as H,Zn as I,Ls as J,Ue as K,Ki as L,Sr as M,fc as N,ji as O,dc as P,mc as Q,Un as R,Ac as S,gi as T,Cr as U,gc as V,ke as W,xi as X,cn as Y,Bs as Z,xc as _,Zf as $,sl as aa,yx as ba,RM as ca,PM as da,DM as ea,os as fa,l_ as ga,iS as ha,sS as ia,rS as ja,oS as ka,He as la,to as ma,uS as na,p_ as oa,yl as pa,Xs as qa,rl as ra,dh as sa,wx as ta,ol as ua,Tx as va,OM as wa,UM as xa,XM as ya,Px as za,YM as Aa,qM as Ba,QM as Ca,ZM as Da,_d as Ea,JM as Fa,$M as Ga,KM as Ha,jM as Ia,t3 as Ja,e3 as Ka,n3 as La,i3 as Ma,Dx as Na,vd as Oa,Ix as Pa,s3 as Qa,xd as Ra,Lx as Sa,r3 as Ta,Jx as Ua,Tt as Va,Mi as Wa,rn as Xa,Wn as Ya,e_ as Za,Me as _a,Cn as $a,qd as ab,H3 as bb,W3 as cb,X3 as db,Y3 as eb,q3 as fb,Q3 as gb,zi as hb,Re as ib,Z3 as jb,$d as kb,J3 as lb,$3 as mb,bl as nb,K3 as ob,Pl as pb,pS as qb,Uh as rb,mS as sb,_S as tb,vS as ub,yS as vb,MS as wb,SS as xb,bS as yb,wS as zb,TS as Ab,ES as Bb,CS as Cb,RS as Db,D_ as Eb,I_ as Fb,VS as Gb,HS as Hb,L_ as Ib,WS as Jb,q_ as Kb,ob as Lb,ab as Mb,lb as Nb,gb as Ob,xb as Pb,_b as Qb,vb as Rb,yb as Sb,Mb as Tb};
