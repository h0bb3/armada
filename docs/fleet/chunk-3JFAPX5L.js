var Bu=0,gc=1,Nu=2;var Tr=1,Ou=2,Bs=3,Bi=0,Fe=1,yn=2,Ki=0,Ns=1,xc=2,_c=3,vc=4,Uu=5;var ji=100,Fu=101,zu=102,ku=103,Gu=104,Vu=200,Hu=201,Wu=202,Xu=203,yc=204,Mc=205,Yu=206,qu=207,Qu=208,Zu=209,Ju=210,$u=211,Ku=212,ju=213,tf=214,Po=0,Do=1,Io=2,Ts=3,Lo=4,Bo=5,No=6,Oo=7,Sc=0,ef=1,nf=2,Qn=0,bc=1,wc=2,Tc=3,Ec=4,Cc=5,Rc=6,Pc=7;var Dc=300,ts=301,Os=302,la=303,ca=304,vn=1e3,xn=1001,Uo=1002,me=1003,sf=1004;var Er=1005;var Me=1006,ha=1007;var $e=1008;var Ke=1009,Ic=1010,Lc=1011,Us=1012,ua=1013,cn=1014,Mn=1015,hn=1016,fa=1017,da=1018,es=1020,Bc=35902,Nc=35899,Oc=1021,Uc=1022,Nn=1023,di=1026,gi=1027,Fs=1028,pa=1029,Zn=1030,ma=1031;var Aa=1033,Cr=33776,Rr=33777,Pr=33778,Dr=33779,ga=35840,xa=35841,_a=35842,va=35843,ya=36196,Ma=37492,Sa=37496,ba=37488,wa=37489,Ir=37490,Ta=37491,Ea=37808,Ca=37809,Ra=37810,Pa=37811,Da=37812,Ia=37813,La=37814,Ba=37815,Na=37816,Oa=37817,Ua=37818,Fa=37819,za=37820,ka=37821,Ga=36492,Va=36494,Ha=36495,Wa=36283,Xa=36284,Lr=36285,Ya=36286;var lr=2300,Fo=2301,Co=2302,nc=2303,ic=2400,sc=2401,rc=2402;var rf=3200;var Fc=0,of=1,On="",rn="srgb",cr="srgb-linear",hr="linear",Jt="srgb";var Ro=7680;var af=519,lf=512,cf=513,hf=514,zc=515,uf=516,ff=517,kc=518,Gc=519,df=35044,b0=35048;var Vc="300 es",_n=2e3,ur=2001;function w0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function T0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function fr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function pf(){let n=fr("canvas");return n.style.display="block",n}var su={},Es=null;function Hc(...n){let t="THREE."+n.shift();Es?Es("log",t,...n):console.log(t,...n)}function mf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Pt(...n){n=mf(n);let t="THREE."+n.shift();if(Es)Es("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Bt(...n){n=mf(n);let t="THREE."+n.shift();if(Es)Es("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function rr(...n){let t=n.join(" ");t in su||(su[t]=!0,Pt(...n))}function Af(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var gf={[Po]:Po,[Io]:No,[Lo]:Lo,[Ts]:Bo,[Do]:Do,[No]:Io,[Oo]:Oo,[Bo]:Ts},Wn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ru=1234567,or=Math.PI/180,Cs=180/Math.PI;function zs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]).toLowerCase()}function Vt(n,t,e){return Math.max(t,Math.min(e,n))}function Wc(n,t){return(n%t+t)%t}function E0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function C0(n,t,e){return n!==t?(e-n)/(t-n):0}function ar(n,t,e){return(1-e)*n+e*t}function R0(n,t,e,i){return ar(n,t,1-Math.exp(-e*i))}function P0(n,t=1){return t-Math.abs(Wc(n,t*2)-t)}function D0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function I0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function L0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function B0(n,t){return n+Math.random()*(t-n)}function N0(n){return n*(.5-Math.random())}function O0(n){n!==void 0&&(ru=n);let t=ru+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function U0(n){return n*or}function F0(n){return n*Cs}function z0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function k0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Xc(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function G0(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),p=r((i-t)/2),A=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*A,l*p,a*c);break;case"YXY":n.set(l*p,a*h,l*A,a*c);break;case"ZYZ":n.set(l*A,l*p,a*h,a*c);break;default:Pt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xf(n,t){if(t.constructor===Float32Array)return n;let e=Yc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function _f(n,t){if(t.constructor===Float32Array)return n;let e=Yc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var ze={DEG2RAD:or,RAD2DEG:Cs,generateUUID:zs,clamp:Vt,euclideanModulo:Wc,mapLinear:E0,inverseLerp:C0,lerp:ar,damp:R0,pingpong:P0,smoothstep:D0,smootherstep:I0,randInt:L0,randFloat:B0,randFloatSpread:N0,seededRandom:O0,degToRad:U0,radToDeg:F0,isPowerOfTwo:z0,ceilPowerOfTwo:k0,floorPowerOfTwo:Xc,setQuaternionFromProperEuler:G0,normalize:_f,denormalize:xf},qt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Vt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Vt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},se=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],p=r[o+1],A=r[o+2],g=r[o+3];if(u!==g||l!==f||c!==p||h!==A){let d=l*f+c*p+h*A+u*g;d<0&&(f=-f,p=-p,A=-A,g=-g,d=-d);let m=1-a;if(d<.9995){let v=Math.acos(d),M=Math.sin(v);m=Math.sin(m*v)/M,a=Math.sin(a*v)/M,l=l*m+f*a,c=c*m+p*a,h=h*m+A*a,u=u*m+g*a}else{l=l*m+f*a,c=c*m+p*a,h=h*m+A*a,u=u*m+g*a;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],p=r[o+2],A=r[o+3];return t[e]=a*A+h*u+l*p-c*f,t[e+1]=l*A+h*f+c*u-a*p,t[e+2]=c*A+h*p+a*f-l*u,t[e+3]=h*A-a*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),p=l(s/2),A=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*A,this._y=c*p*u-f*h*A,this._z=c*h*A+f*p*u,this._w=c*h*u-f*p*A;break;case"YXZ":this._x=f*h*u+c*p*A,this._y=c*p*u-f*h*A,this._z=c*h*A-f*p*u,this._w=c*h*u+f*p*A;break;case"ZXY":this._x=f*h*u-c*p*A,this._y=c*p*u+f*h*A,this._z=c*h*A+f*p*u,this._w=c*h*u-f*p*A;break;case"ZYX":this._x=f*h*u-c*p*A,this._y=c*p*u+f*h*A,this._z=c*h*A-f*p*u,this._w=c*h*u+f*p*A;break;case"YZX":this._x=f*h*u+c*p*A,this._y=c*p*u+f*h*A,this._z=c*h*A-f*p*u,this._w=c*h*u-f*p*A;break;case"XZY":this._x=f*h*u-c*p*A,this._y=c*p*u-f*h*A,this._z=c*h*A+f*p*u,this._w=c*h*u+f*p*A;break;default:Pt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Vt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ou.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ou.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Vt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ol.copy(this).projectOnVector(t),this.sub(Ol)}reflect(t){return this.sub(Ol.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Vt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ol=new z,ou=new se,Lt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],p=i[5],A=i[8],g=s[0],d=s[3],m=s[6],v=s[1],M=s[4],_=s[7],S=s[2],y=s[5],x=s[8];return r[0]=o*g+a*v+l*S,r[3]=o*d+a*M+l*y,r[6]=o*m+a*_+l*x,r[1]=c*g+h*v+u*S,r[4]=c*d+h*M+u*y,r[7]=c*m+h*_+u*x,r[2]=f*g+p*v+A*S,r[5]=f*d+p*M+A*y,r[8]=f*m+p*_+A*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,p=c*r-o*l,A=e*u+i*f+s*p;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/A;return t[0]=u*g,t[1]=(s*c-h*i)*g,t[2]=(a*i-s*o)*g,t[3]=f*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=p*g,t[7]=(i*l-c*e)*g,t[8]=(o*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return rr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ul.makeScale(t,e)),this}rotate(t){return rr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ul.makeRotation(-t)),this}translate(t,e){return rr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ul.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ul=new Lt,au=new Lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lu=new Lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function V0(){let n={enabled:!0,workingColorSpace:cr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Jt&&(s.r=fi(s.r),s.g=fi(s.g),s.b=fi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Jt&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===On?hr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[cr]:{primaries:t,whitePoint:i,transfer:hr,toXYZ:au,fromXYZ:lu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:i,transfer:Jt,toXYZ:au,fromXYZ:lu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),n}var Yt=V0();function fi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ws(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var us,zo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{us===void 0&&(us=fr("canvas")),us.width=t.width,us.height=t.height;let s=us.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=us}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=fi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(fi(e[i]/255)*255):e[i]=fi(e[i]);return{data:e,width:t.width,height:t.height}}else return Pt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},H0=0,Rs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=zs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Fl(s[o].image)):r.push(Fl(s[o]))}else r=Fl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Fl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?zo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Pt("Texture: Unable to serialize Texture."),{})}var W0=0,zl=new z,Ze=class n extends Wn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=xn,s=xn,r=Me,o=$e,a=Nn,l=Ke,c=n.DEFAULT_ANISOTROPY,h=On){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=zs(),this.name="",this.source=new Rs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zl).x}get height(){return this.source.getSize(zl).y}get depth(){return this.source.getSize(zl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Pt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Pt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vn:t.x=t.x-Math.floor(t.x);break;case xn:t.x=t.x<0?0:1;break;case Uo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vn:t.y=t.y-Math.floor(t.y);break;case xn:t.y=t.y<0?0:1;break;case Uo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=Dc;Ze.DEFAULT_ANISOTROPY=1;var re=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],A=l[9],g=l[2],d=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(A-d)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(A+d)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,_=(p+1)/2,S=(m+1)/2,y=(h+f)/4,x=(u+g)/4,b=(A+d)/4;return M>_&&M>S?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=y/i,r=x/i):_>S?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=y/s,r=b/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=x/r,s=b/r),this.set(i,s,r,e),this}let v=Math.sqrt((d-A)*(d-A)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(d-A)/v,this.y=(u-g)/v,this.z=(f-h)/v,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this.w=Vt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this.w=Vt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Vt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ko=class extends Wn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Me,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Ze({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Me,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Rs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_e=class extends ko{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},dr=class extends Ze{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=me,this.minFilter=me,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var pr=class extends Ze{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=me,this.minFilter=me,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},mr=class extends _e{constructor(t=1,e=1,i=1,s={}){super(t,e,s),this.isWebGL3DRenderTarget=!0,this.depth=i,this.texture=new pr(null,t,e,i),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},te=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,h,u,f,p,A,g,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,p,A,g,d)}set(t,e,i,s,r,o,a,l,c,h,u,f,p,A,g,d){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=p,m[7]=A,m[11]=g,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/fs.setFromMatrixColumn(t,0).length(),r=1/fs.setFromMatrixColumn(t,1).length(),o=1/fs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*u,A=a*h,g=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+A*c,e[5]=f-g*c,e[9]=-a*l,e[2]=g-f*c,e[6]=A+p*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,p=l*u,A=c*h,g=c*u;e[0]=f+g*a,e[4]=A*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-A,e[6]=g+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,p=l*u,A=c*h,g=c*u;e[0]=f-g*a,e[4]=-o*u,e[8]=A+p*a,e[1]=p+A*a,e[5]=o*h,e[9]=g-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,p=o*u,A=a*h,g=a*u;e[0]=l*h,e[4]=A*c-p,e[8]=f*c+g,e[1]=l*u,e[5]=g*c+f,e[9]=p*c-A,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,p=o*c,A=a*l,g=a*c;e[0]=l*h,e[4]=g-f*u,e[8]=A*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+A,e[10]=f-g*u}else if(t.order==="XZY"){let f=o*l,p=o*c,A=a*l,g=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+g,e[5]=o*h,e[9]=p*u-A,e[2]=A*u-p,e[6]=a*h,e[10]=g*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(X0,t,Y0)}lookAt(t,e,i){let s=this.elements;return nn.subVectors(t,e),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),bi.crossVectors(i,nn),bi.lengthSq()===0&&(Math.abs(i.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),bi.crossVectors(i,nn)),bi.normalize(),no.crossVectors(nn,bi),s[0]=bi.x,s[4]=no.x,s[8]=nn.x,s[1]=bi.y,s[5]=no.y,s[9]=nn.y,s[2]=bi.z,s[6]=no.z,s[10]=nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],p=i[13],A=i[2],g=i[6],d=i[10],m=i[14],v=i[3],M=i[7],_=i[11],S=i[15],y=s[0],x=s[4],b=s[8],C=s[12],T=s[1],R=s[5],I=s[9],U=s[13],L=s[2],G=s[6],q=s[10],H=s[14],nt=s[3],P=s[7],B=s[11],k=s[15];return r[0]=o*y+a*T+l*L+c*nt,r[4]=o*x+a*R+l*G+c*P,r[8]=o*b+a*I+l*q+c*B,r[12]=o*C+a*U+l*H+c*k,r[1]=h*y+u*T+f*L+p*nt,r[5]=h*x+u*R+f*G+p*P,r[9]=h*b+u*I+f*q+p*B,r[13]=h*C+u*U+f*H+p*k,r[2]=A*y+g*T+d*L+m*nt,r[6]=A*x+g*R+d*G+m*P,r[10]=A*b+g*I+d*q+m*B,r[14]=A*C+g*U+d*H+m*k,r[3]=v*y+M*T+_*L+S*nt,r[7]=v*x+M*R+_*G+S*P,r[11]=v*b+M*I+_*q+S*B,r[15]=v*C+M*U+_*H+S*k,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],A=t[3],g=t[7],d=t[11],m=t[15],v=l*p-c*f,M=a*p-c*u,_=a*f-l*u,S=o*p-c*h,y=o*f-l*h,x=o*u-a*h;return e*(g*v-d*M+m*_)-i*(A*v-d*S+m*y)+s*(A*M-g*S+m*x)-r*(A*_-g*y+d*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],A=t[12],g=t[13],d=t[14],m=t[15],v=e*a-i*o,M=e*l-s*o,_=e*c-r*o,S=i*l-s*a,y=i*c-r*a,x=s*c-r*l,b=h*g-u*A,C=h*d-f*A,T=h*m-p*A,R=u*d-f*g,I=u*m-p*g,U=f*m-p*d,L=v*U-M*I+_*R+S*T-y*C+x*b;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/L;return t[0]=(a*U-l*I+c*R)*G,t[1]=(s*I-i*U-r*R)*G,t[2]=(g*x-d*y+m*S)*G,t[3]=(f*y-u*x-p*S)*G,t[4]=(l*T-o*U-c*C)*G,t[5]=(e*U-s*T+r*C)*G,t[6]=(d*_-A*x-m*M)*G,t[7]=(h*x-f*_+p*M)*G,t[8]=(o*I-a*T+c*b)*G,t[9]=(i*T-e*I-r*b)*G,t[10]=(A*y-g*_+m*v)*G,t[11]=(u*_-h*y-p*v)*G,t[12]=(a*C-o*R-l*b)*G,t[13]=(e*R-i*C+s*b)*G,t[14]=(g*M-A*S-d*v)*G,t[15]=(h*S-u*M+f*v)*G,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,p=r*h,A=r*u,g=o*h,d=o*u,m=a*u,v=l*c,M=l*h,_=l*u,S=i.x,y=i.y,x=i.z;return s[0]=(1-(g+m))*S,s[1]=(p+_)*S,s[2]=(A-M)*S,s[3]=0,s[4]=(p-_)*y,s[5]=(1-(f+m))*y,s[6]=(d+v)*y,s[7]=0,s[8]=(A+M)*x,s[9]=(d-v)*x,s[10]=(1-(f+g))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=fs.set(s[0],s[1],s[2]).length(),a=fs.set(s[4],s[5],s[6]).length(),l=fs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Pn.copy(this);let c=1/o,h=1/a,u=1/l;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=u,Pn.elements[9]*=u,Pn.elements[10]*=u,e.setFromRotationMatrix(Pn),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=_n,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),p=(i+s)/(i-s),A,g;if(l)A=r/(o-r),g=o*r/(o-r);else if(a===_n)A=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ur)A=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=A,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=_n,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),p=-(i+s)/(i-s),A,g;if(l)A=1/(o-r),g=o/(o-r);else if(a===_n)A=-2/(o-r),g=-(o+r)/(o-r);else if(a===ur)A=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=A,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},fs=new z,Pn=new te,X0=new z(0,0,0),Y0=new z(1,1,1),bi=new z,no=new z,nn=new z,cu=new te,hu=new se,Xn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Vt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Pt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return cu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hu.setFromEuler(this),this.setFromQuaternion(hu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";var Ar=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},q0=0,uu=new z,ds=new se,oi=new te,io=new z,Ks=new z,Q0=new z,Z0=new se,fu=new z(1,0,0),du=new z(0,1,0),pu=new z(0,0,1),mu={type:"added"},J0={type:"removed"},ps={type:"childadded",child:null},kl={type:"childremoved",child:null},tn=class n extends Wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new z,e=new Xn,i=new se,s=new z(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new te},normalMatrix:{value:new Lt}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.multiply(ds),this}rotateOnWorldAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.premultiply(ds),this}rotateX(t){return this.rotateOnAxis(fu,t)}rotateY(t){return this.rotateOnAxis(du,t)}rotateZ(t){return this.rotateOnAxis(pu,t)}translateOnAxis(t,e){return uu.copy(t).applyQuaternion(this.quaternion),this.position.add(uu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fu,t)}translateY(t){return this.translateOnAxis(du,t)}translateZ(t){return this.translateOnAxis(pu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?io.copy(t):io.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(Ks,io,this.up):oi.lookAt(io,Ks,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),ds.setFromRotationMatrix(oi),this.quaternion.premultiply(ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Bt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(mu),ps.child=t,this.dispatchEvent(ps),ps.child=null):Bt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(J0),kl.child=t,this.dispatchEvent(kl),kl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(mu),ps.child=t,this.dispatchEvent(ps),ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,t,Q0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,Z0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),A=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),A.length>0&&(i.nodes=A)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};tn.DEFAULT_UP=new z(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zi=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},$0={type:"move"},Ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let d=e.getJointPose(g,i),m=this._getHandJoint(c,g);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,A=.005;c.inputState.pinching&&f>p+A?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-A&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Zi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},vf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},so={h:0,s:0,l:0};function Gl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ct=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Yt.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Yt.workingColorSpace){if(t=Wc(t,1),e=Vt(e,0,1),i=Vt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Gl(o,r,t+1/3),this.g=Gl(o,r,t),this.b=Gl(o,r,t-1/3)}return Yt.colorSpaceToWorking(this,s),this}setStyle(t,e=rn){function i(r){r!==void 0&&parseFloat(r)<1&&Pt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Pt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Pt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let i=vf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Pt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fi(t.r),this.g=fi(t.g),this.b=fi(t.b),this}copyLinearToSRGB(t){return this.r=ws(t.r),this.g=ws(t.g),this.b=ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return Yt.workingToColorSpace(Xe.copy(this),t),Math.round(Vt(Xe.r*255,0,255))*65536+Math.round(Vt(Xe.g*255,0,255))*256+Math.round(Vt(Xe.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.workingToColorSpace(Xe.copy(this),e);let i=Xe.r,s=Xe.g,r=Xe.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Yt.workingColorSpace){return Yt.workingToColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=rn){Yt.workingToColorSpace(Xe.copy(this),t);let e=Xe.r,i=Xe.g,s=Xe.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(wi),this.setHSL(wi.h+t,wi.s+e,wi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(wi),t.getHSL(so);let i=ar(wi.h,so.h,e),s=ar(wi.s,so.s,e),r=ar(wi.l,so.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xe=new Ct;Ct.NAMES=vf;var oc=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Dn=new z,ai=new z,Vl=new z,li=new z,ms=new z,As=new z,Au=new z,Hl=new z,Wl=new z,Xl=new z,Yl=new re,ql=new re,Ql=new re,Ri=class n{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Dn.subVectors(t,e),s.cross(Dn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Dn.subVectors(s,e),ai.subVectors(i,e),Vl.subVectors(t,e);let o=Dn.dot(Dn),a=Dn.dot(ai),l=Dn.dot(Vl),c=ai.dot(ai),h=ai.dot(Vl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-a*h)*f,A=(o*h-a*l)*f;return r.set(1-p-A,A,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,li.x),l.addScaledVector(o,li.y),l.addScaledVector(a,li.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Yl.setScalar(0),ql.setScalar(0),Ql.setScalar(0),Yl.fromBufferAttribute(t,e),ql.fromBufferAttribute(t,i),Ql.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Yl,r.x),o.addScaledVector(ql,r.y),o.addScaledVector(Ql,r.z),o}static isFrontFacing(t,e,i,s){return Dn.subVectors(i,e),ai.subVectors(t,e),Dn.cross(ai).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Dn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Dn.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;ms.subVectors(s,i),As.subVectors(r,i),Hl.subVectors(t,i);let l=ms.dot(Hl),c=As.dot(Hl);if(l<=0&&c<=0)return e.copy(i);Wl.subVectors(t,s);let h=ms.dot(Wl),u=As.dot(Wl);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(ms,o);Xl.subVectors(t,r);let p=ms.dot(Xl),A=As.dot(Xl);if(A>=0&&p<=A)return e.copy(r);let g=p*c-l*A;if(g<=0&&c>=0&&A<=0)return a=c/(c-A),e.copy(i).addScaledVector(As,a);let d=h*A-p*u;if(d<=0&&u-h>=0&&p-A>=0)return Au.subVectors(r,s),a=(u-h)/(u-h+(p-A)),e.copy(s).addScaledVector(Au,a);let m=1/(d+g+f);return o=g*m,a=f*m,e.copy(i).addScaledVector(ms,o).addScaledVector(As,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Le=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(In.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(In.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=In.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,In):In.fromBufferAttribute(r,o),In.applyMatrix4(t.matrixWorld),this.expandByPoint(In);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ro.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ro.copy(i.boundingBox)),ro.applyMatrix4(t.matrixWorld),this.union(ro)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,In),In.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(js),oo.subVectors(this.max,js),gs.subVectors(t.a,js),xs.subVectors(t.b,js),_s.subVectors(t.c,js),Ti.subVectors(xs,gs),Ei.subVectors(_s,xs),Xi.subVectors(gs,_s);let e=[0,-Ti.z,Ti.y,0,-Ei.z,Ei.y,0,-Xi.z,Xi.y,Ti.z,0,-Ti.x,Ei.z,0,-Ei.x,Xi.z,0,-Xi.x,-Ti.y,Ti.x,0,-Ei.y,Ei.x,0,-Xi.y,Xi.x,0];return!Zl(e,gs,xs,_s,oo)||(e=[1,0,0,0,1,0,0,0,1],!Zl(e,gs,xs,_s,oo))?!1:(ao.crossVectors(Ti,Ei),e=[ao.x,ao.y,ao.z],Zl(e,gs,xs,_s,oo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,In).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(In).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ci=[new z,new z,new z,new z,new z,new z,new z,new z],In=new z,ro=new Le,gs=new z,xs=new z,_s=new z,Ti=new z,Ei=new z,Xi=new z,js=new z,oo=new z,ao=new z,Yi=new z;function Zl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Yi.fromArray(n,r);let a=s.x*Math.abs(Yi.x)+s.y*Math.abs(Yi.y)+s.z*Math.abs(Yi.z),l=t.dot(Yi),c=e.dot(Yi),h=i.dot(Yi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var ui=K0();function K0(){let n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function j0(n){Math.abs(n)>65504&&Pt("DataUtils.toHalfFloat(): Value out of range."),n=Vt(n,-65504,65504),ui.floatView[0]=n;let t=ui.uint32View[0],e=t>>23&511;return ui.baseTable[e]+((t&8388607)>>ui.shiftTable[e])}function tp(n){let t=n>>10;return ui.uint32View[0]=ui.mantissaTable[ui.offsetTable[t]+(n&1023)]+ui.exponentTable[t],ui.floatView[0]}var ac=class{static toHalfFloat(t){return j0(t)}static fromHalfFloat(t){return tp(t)}},xe=new z,lo=new qt,ep=0,an=class extends Wn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ep++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=df,this.updateRanges=[],this.gpuType=Mn,this.version=0,this._normalizationScale=t!==void 0?Yc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)lo.fromBufferAttribute(this,e),lo.applyMatrix3(t),this.setXY(e,lo.x,lo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix3(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix4(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.applyNormalMatrix(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.transformDirection(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):_f(t,this.array)}};var gr=class extends an{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var xr=class extends an{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ee=class extends an{constructor(t,e,i){super(new Float32Array(t),e,i)}},np=new Le,tr=new z,Jl=new z,Yn=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):np.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;tr.subVectors(t,this.center);let e=tr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(tr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(tr.copy(t.center).add(Jl)),this.expandByPoint(tr.copy(t.center).sub(Jl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ip=0,gn=new te,$l=new tn,vs=new z,sn=new Le,er=new Le,Ie=new z,Be=class n extends Wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(w0(t)?xr:gr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Lt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return gn.makeRotationFromQuaternion(t),this.applyMatrix4(gn),this}rotateX(t){return gn.makeRotationX(t),this.applyMatrix4(gn),this}rotateY(t){return gn.makeRotationY(t),this.applyMatrix4(gn),this}rotateZ(t){return gn.makeRotationZ(t),this.applyMatrix4(gn),this}translate(t,e,i){return gn.makeTranslation(t,e,i),this.applyMatrix4(gn),this}scale(t,e,i){return gn.makeScale(t,e,i),this.applyMatrix4(gn),this}lookAt(t){return $l.lookAt(t),$l.updateMatrix(),this.applyMatrix4($l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ee(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Pt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Le);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];er.setFromBufferAttribute(a),this.morphTargetsRelative?(Ie.addVectors(sn.min,er.min),sn.expandByPoint(Ie),Ie.addVectors(sn.max,er.max),sn.expandByPoint(Ie)):(sn.expandByPoint(er.min),sn.expandByPoint(er.max))}sn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ie.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ie));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ie.fromBufferAttribute(a,c),l&&(vs.fromBufferAttribute(t,c),Ie.add(vs)),s=Math.max(s,i.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new an(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new z,l[C]=new z;let h=new z,u=new z,f=new z,p=new qt,A=new qt,g=new qt,d=new z,m=new z;function v(C,T,R){c[C]=c[T]=c[R]=1,h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,T),f.fromBufferAttribute(i,R),p.fromBufferAttribute(r,C),A.fromBufferAttribute(r,T),g.fromBufferAttribute(r,R),u.sub(h),f.sub(h),A.sub(p),g.sub(p);let I=1/(A.x*g.y-g.x*A.y);isFinite(I)&&(d.copy(u).multiplyScalar(g.y).addScaledVector(f,-A.y).multiplyScalar(I),m.copy(f).multiplyScalar(A.x).addScaledVector(u,-g.x).multiplyScalar(I),a[C].add(d),a[T].add(d),a[R].add(d),l[C].add(m),l[T].add(m),l[R].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,T=M.length;C<T;++C){let R=M[C],I=R.start,U=R.count;for(let L=I,G=I+U;L<G;L+=3)v(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let _=new z,S=new z,y=new z,x=new z;function b(C){y.fromBufferAttribute(s,C),x.copy(y);let T=a[C];_.copy(T),_.sub(y.multiplyScalar(y.dot(T))).normalize(),S.crossVectors(x,T);let I=S.dot(l[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,I)}for(let C=0,T=i.count;C<T;++C)c[C]&&b(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new an(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,h=new z,u=new z;if(t)for(let f=0,p=t.count;f<p;f+=3){let A=t.getX(f+0),g=t.getX(f+1),d=t.getX(f+2);s.fromBufferAttribute(e,A),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,d),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,A),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,d),a.add(h),l.add(h),c.add(h),i.setXYZ(A,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(d,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),p=0,A=0;for(let g=0,d=l.length;g<d;g++){a.isInterleavedBufferAttribute?p=l[g]*a.data.stride+a.offset:p=l[g]*h;for(let m=0;m<h;m++)f[A++]=c[p++]}return new an(f,h,u)}if(this.index===null)return Pt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Kl=new z,sp=new z,rp=new Lt,Ln=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Kl.subVectors(i,e).cross(sp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Kl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||rp.getNormalMatrix(t),s=this.coplanarPoint(Kl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},op=0,pi=class extends Wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=zs(),this.name="",this.type="Material",this.blending=Ns,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yc,this.blendDst=Mc,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=af,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ro,this.stencilZFail=Ro,this.stencilZPass=Ro,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Pt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Pt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ct().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ln().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new qt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var hi=new z,jl=new z,co=new z,ho=new z,qn=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hi.copy(this.origin).addScaledVector(this.direction,e),hi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){jl.copy(t).add(e).multiplyScalar(.5),co.copy(e).sub(t).normalize(),ho.copy(this.origin).sub(jl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(co),a=ho.dot(this.direction),l=-ho.dot(co),c=ho.lengthSq(),h=Math.abs(1-o*o),u,f,p,A;if(h>0)if(u=o*l-a,f=o*a-l,A=r*h,u>=0)if(f>=-A)if(f<=A){let g=1/h;u*=g,f*=g,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-A?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=A?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(jl).addScaledVector(co,f),p}intersectSphere(t,e){if(t.radius<0)return null;hi.subVectors(t.center,this.origin);let i=hi.dot(this.direction),s=hi.dot(hi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,hi)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,p=t.z-o.z,A=e.x-o.x,g=e.y-o.y,d=e.z-o.z,m=i.x-o.x,v=i.y-o.y,M=i.z-o.z,_=Math.abs(l),S=Math.abs(c),y=Math.abs(h),x,b,C,T,R,I,U,L,G,q,H,nt;if(_>=S&&_>=y?(C=l,I=u,G=A,nt=m,l>=0?(x=c,b=h,T=f,R=p,U=g,L=d,q=v,H=M):(x=h,b=c,T=p,R=f,U=d,L=g,q=M,H=v)):S>=y?(C=c,I=f,G=g,nt=v,c>=0?(x=h,b=l,T=p,R=u,U=d,L=A,q=M,H=m):(x=l,b=h,T=u,R=p,U=A,L=d,q=m,H=M)):(C=h,I=p,G=d,nt=M,h>=0?(x=l,b=c,T=u,R=f,U=A,L=g,q=m,H=v):(x=c,b=l,T=f,R=u,U=g,L=A,q=v,H=m)),C===0)return null;let P=x/C,B=b/C,k=1/C,$=T-P*I,tt=R-B*I,Y=U-P*G,it=L-B*G,at=q-P*nt,vt=H-B*nt,mt=at*it-vt*Y,Ft=$*vt-tt*at,Ae=Y*tt-it*$;if(s){if(mt<0||Ft<0||Ae<0)return null}else if((mt<0||Ft<0||Ae<0)&&(mt>0||Ft>0||Ae>0))return null;let It=mt+Ft+Ae;if(It===0)return null;let Kt=k*(mt*I+Ft*G+Ae*nt);return(It>0?Kt<0:Kt>0)?null:this.at(Kt/It,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ds=class extends pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},gu=new te,qi=new qn,uo=new Yn,xu=new z,fo=new z,po=new z,mo=new z,tc=new z,Ao=new z,_u=new z,go=new z,Ne=class extends tn{constructor(t=new Be,e=new Ds){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ao.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(tc.fromBufferAttribute(u,t),o?Ao.addScaledVector(tc,h):Ao.addScaledVector(tc.sub(e),h))}e.add(Ao)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),uo.copy(i.boundingSphere),uo.applyMatrix4(r),qi.copy(t.ray).recast(t.near),!(uo.containsPoint(qi.origin)===!1&&(qi.intersectSphere(uo,xu)===null||qi.origin.distanceToSquared(xu)>(t.far-t.near)**2))&&(gu.copy(r).invert(),qi.copy(t.ray).applyMatrix4(gu),!(i.boundingBox!==null&&qi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,qi)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let A=0,g=f.length;A<g;A++){let d=f[A],m=o[d.materialIndex],v=Math.max(d.start,p.start),M=Math.min(a.count,Math.min(d.start+d.count,p.start+p.count));for(let _=v,S=M;_<S;_+=3){let y=a.getX(_),x=a.getX(_+1),b=a.getX(_+2);s=xo(this,m,t,i,c,h,u,y,x,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let A=Math.max(0,p.start),g=Math.min(a.count,p.start+p.count);for(let d=A,m=g;d<m;d+=3){let v=a.getX(d),M=a.getX(d+1),_=a.getX(d+2);s=xo(this,o,t,i,c,h,u,v,M,_),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let A=0,g=f.length;A<g;A++){let d=f[A],m=o[d.materialIndex],v=Math.max(d.start,p.start),M=Math.min(l.count,Math.min(d.start+d.count,p.start+p.count));for(let _=v,S=M;_<S;_+=3){let y=_,x=_+1,b=_+2;s=xo(this,m,t,i,c,h,u,y,x,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let A=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let d=A,m=g;d<m;d+=3){let v=d,M=d+1,_=d+2;s=xo(this,o,t,i,c,h,u,v,M,_),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function ap(n,t,e,i,s,r,o,a){let l;if(t.side===Fe?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Bi,a),l===null)return null;go.copy(a),go.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(go);return c<e.near||c>e.far?null:{distance:c,point:go.clone(),object:n}}function xo(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,fo),n.getVertexPosition(l,po),n.getVertexPosition(c,mo);let h=ap(n,t,e,i,fo,po,mo,_u);if(h){let u=new z;Ri.getBarycoord(_u,fo,po,mo,u),s&&(h.uv=Ri.getInterpolatedAttribute(s,a,l,c,u,new qt)),r&&(h.uv1=Ri.getInterpolatedAttribute(r,a,l,c,u,new qt)),o&&(h.normal=Ri.getInterpolatedAttribute(o,a,l,c,u,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new z,materialIndex:0};Ri.getNormal(fo,po,mo,f.normal),h.face=f,h.barycoord=u}return h}var Ji=class extends Ze{constructor(t=null,e=1,i=1,s,r,o,a,l,c=me,h=me,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _r=class extends an{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ys=new te,vu=new te,_o=[],yu=new Le,lp=new te,nr=new Ne,ir=new Yn,lc=class extends Ne{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _r(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,lp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Le),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ys),yu.copy(t.boundingBox).applyMatrix4(ys),this.boundingBox.union(yu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ys),ir.copy(t.boundingSphere).applyMatrix4(ys),this.boundingSphere.union(ir)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(nr.geometry=this.geometry,nr.material=this.material,nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ir.copy(this.boundingSphere),ir.applyMatrix4(i),t.ray.intersectsSphere(ir)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ys),vu.multiplyMatrices(i,ys),nr.matrixWorld=vu,nr.raycast(t,_o);for(let o=0,a=_o.length;o<a;o++){let l=_o[o];l.instanceId=r,l.object=this,e.push(l)}_o.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new _r(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ji(new Float32Array(s*this.count),s,this.count,Fs,Mn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Qi=new Yn,cp=new qt(.5,.5),vo=new z,$i=class{constructor(t=new Ln,e=new Ln,i=new Ln,s=new Ln,r=new Ln,o=new Ln){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=_n,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],A=r[8],g=r[9],d=r[10],m=r[11],v=r[12],M=r[13],_=r[14],S=r[15];if(s[0].setComponents(c-o,p-h,m-A,S-v).normalize(),s[1].setComponents(c+o,p+h,m+A,S+v).normalize(),s[2].setComponents(c+a,p+u,m+g,S+M).normalize(),s[3].setComponents(c-a,p-u,m-g,S-M).normalize(),i)s[4].setComponents(l,f,d,_).normalize(),s[5].setComponents(c-l,p-f,m-d,S-_).normalize();else if(s[4].setComponents(c-l,p-f,m-d,S-_).normalize(),e===_n)s[5].setComponents(c+l,p+f,m+d,S+_).normalize();else if(e===ur)s[5].setComponents(l,f,d,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(t){Qi.center.set(0,0,0);let e=cp.distanceTo(t.center);return Qi.radius=.7071067811865476+e,Qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(vo.x=s.normal.x>0?t.max.x:t.min.x,vo.y=s.normal.y>0?t.max.y:t.min.y,vo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(vo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Mu=new te,Go=class n{constructor(){this.coordinateSystem=_n,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Mu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new $i),i[s].setFromProjectionMatrix(Mu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new $i),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Vo=class extends pi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ho=new z,Wo=new z,Su=new te,sr=new qn,yo=new Yn,ec=new z,bu=new z,Xo=class extends tn{constructor(t=new Be,e=new Vo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Ho.fromBufferAttribute(e,s-1),Wo.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Ho.distanceTo(Wo);t.setAttribute("lineDistance",new ee(i,1))}else Pt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),yo.copy(i.boundingSphere),yo.applyMatrix4(s),yo.radius+=r,t.ray.intersectsSphere(yo)===!1)return;Su.copy(s).invert(),sr.copy(t.ray).applyMatrix4(Su);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let p=Math.max(0,o.start),A=Math.min(h.count,o.start+o.count);for(let g=p,d=A-1;g<d;g+=c){let m=h.getX(g),v=h.getX(g+1),M=Mo(this,t,sr,l,m,v,g);M&&e.push(M)}if(this.isLineLoop){let g=h.getX(A-1),d=h.getX(p),m=Mo(this,t,sr,l,g,d,A-1);m&&e.push(m)}}else{let p=Math.max(0,o.start),A=Math.min(f.count,o.start+o.count);for(let g=p,d=A-1;g<d;g+=c){let m=Mo(this,t,sr,l,g,g+1,g);m&&e.push(m)}if(this.isLineLoop){let g=Mo(this,t,sr,l,A-1,p,A-1);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Mo(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(Ho.fromBufferAttribute(a,s),Wo.fromBufferAttribute(a,r),e.distanceSqToSegment(Ho,Wo,ec,bu)>i)return;ec.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ec);if(!(c<t.near||c>t.far))return{distance:c,point:bu.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var wu=new z,Tu=new z,cc=class extends Xo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)wu.fromBufferAttribute(e,s),Tu.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+wu.distanceTo(Tu);t.setAttribute("lineDistance",new ee(i,1))}else Pt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Yo=class extends pi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Eu=new te,hc=new qn,So=new Yn,bo=new z,uc=class extends tn{constructor(t=new Be,e=new Yo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),So.copy(i.boundingSphere),So.applyMatrix4(s),So.radius+=r,t.ray.intersectsSphere(So)===!1)return;Eu.copy(s).invert(),hc.copy(t.ray).applyMatrix4(Eu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let A=f,g=p;A<g;A++){let d=c.getX(A);bo.fromBufferAttribute(u,d),Cu(bo,d,l,s,t,e,this)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let A=f,g=p;A<g;A++)bo.fromBufferAttribute(u,A),Cu(bo,A,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Cu(n,t,e,i,s,r,o){let a=hc.distanceSqToPoint(n);if(a<e){let l=new z;hc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var vr=class extends Ze{constructor(t=[],e=ts,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},yr=class extends Ze{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Bn=class extends Ze{constructor(t,e,i=cn,s,r,o,a=me,l=me,c,h=di,u=1){if(h!==di&&h!==gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Rs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Mr=class extends Bn{constructor(t,e=cn,i=ts,s,r,o=me,a=me,l,c=di){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Sr=class extends Ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Pi=class n extends Be{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,p=0;A("z","y","x",-1,-1,i,e,t,o,r,0),A("z","y","x",1,-1,i,e,-t,o,r,1),A("x","z","y",1,1,t,i,e,s,o,2),A("x","z","y",1,-1,t,i,-e,s,o,3),A("x","y","z",1,-1,t,e,i,s,r,4),A("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(u,2));function A(g,d,m,v,M,_,S,y,x,b,C){let T=_/x,R=S/b,I=_/2,U=S/2,L=y/2,G=x+1,q=b+1,H=0,nt=0,P=new z;for(let B=0;B<q;B++){let k=B*R-U;for(let $=0;$<G;$++){let tt=$*T-I;P[g]=tt*v,P[d]=k*M,P[m]=L,c.push(P.x,P.y,P.z),P[g]=0,P[d]=0,P[m]=y>0?1:-1,h.push(P.x,P.y,P.z),u.push($/x),u.push(1-B/b),H+=1}}for(let B=0;B<b;B++)for(let k=0;k<x;k++){let $=f+k+G*B,tt=f+k+G*(B+1),Y=f+(k+1)+G*(B+1),it=f+(k+1)+G*B;l.push($,tt,it),l.push(tt,Y,it),nt+=6}a.addGroup(p,nt,C),p+=nt,f+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var qo=class n extends Be{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let M=new z,_=new z,S=new z;for(let y=0;y<e.length;y+=3)p(e[y+0],M),p(e[y+1],_),p(e[y+2],S),l(M,_,S,v)}function l(v,M,_,S){let y=S+1,x=[];for(let b=0;b<=y;b++){x[b]=[];let C=v.clone().lerp(_,b/y),T=M.clone().lerp(_,b/y),R=y-b;for(let I=0;I<=R;I++)I===0&&b===y?x[b][I]=C:x[b][I]=C.clone().lerp(T,I/R)}for(let b=0;b<y;b++)for(let C=0;C<2*(y-b)-1;C++){let T=Math.floor(C/2);C%2===0?(f(x[b][T+1]),f(x[b+1][T]),f(x[b][T])):(f(x[b][T+1]),f(x[b+1][T+1]),f(x[b+1][T]))}}function c(v){let M=new z;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(v),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){let v=new z;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let _=d(v)/2/Math.PI+.5,S=m(v)/Math.PI+.5;o.push(_,1-S)}A(),u()}function u(){for(let v=0;v<o.length;v+=6){let M=o[v+0],_=o[v+2],S=o[v+4],y=Math.max(M,_,S),x=Math.min(M,_,S);y>.9&&x<.1&&(M<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),S<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function p(v,M){let _=v*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function A(){let v=new z,M=new z,_=new z,S=new z,y=new qt,x=new qt,b=new qt;for(let C=0,T=0;C<r.length;C+=9,T+=6){v.set(r[C+0],r[C+1],r[C+2]),M.set(r[C+3],r[C+4],r[C+5]),_.set(r[C+6],r[C+7],r[C+8]),y.set(o[T+0],o[T+1]),x.set(o[T+2],o[T+3]),b.set(o[T+4],o[T+5]),S.copy(v).add(M).add(_).divideScalar(3);let R=d(S);g(y,T+0,v,R),g(x,T+2,M,R),g(b,T+4,_,R)}}function g(v,M,_,S){S<0&&v.x===1&&(o[M]=v.x-1),_.x===0&&_.z===0&&(o[M]=S/2/Math.PI+.5)}function d(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var fc=class n extends qo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var mi=class n extends Be{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,p=[],A=[],g=[],d=[];for(let m=0;m<h;m++){let v=m*f-o;for(let M=0;M<c;M++){let _=M*u-r;A.push(_,-v,0),g.push(0,0,1),d.push(M/a),d.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let M=v+c*m,_=v+c*(m+1),S=v+1+c*(m+1),y=v+1+c*m;p.push(M,_,y),p.push(_,S,y)}this.setIndex(p),this.setAttribute("position",new ee(A,3)),this.setAttribute("normal",new ee(g,3)),this.setAttribute("uv",new ee(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var br=class n extends Be{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new z,f=new z,p=[],A=[],g=[],d=[];for(let m=0;m<=i;m++){let v=[],M=m/i,_=o+M*a,S=t*Math.cos(_),y=Math.sqrt(t*t-S*S),x=0;m===0&&o===0?x=.5/e:m===i&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let C=b/e,T=s+C*r;u.x=-y*Math.cos(T),u.y=S,u.z=y*Math.sin(T),A.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),d.push(C+x,1-M),v.push(c++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<e;v++){let M=h[m][v+1],_=h[m][v],S=h[m+1][v],y=h[m+1][v+1];(m!==0||o>0)&&p.push(M,_,y),(m!==i-1||l<Math.PI)&&p.push(_,S,y)}this.setIndex(p),this.setAttribute("position",new ee(A,3)),this.setAttribute("normal",new ee(g,3)),this.setAttribute("uv",new ee(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var dc=class n extends Be{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new z,p=new z,A=new z;for(let g=0;g<=i;g++){let d=o+g/i*a;for(let m=0;m<=s;m++){let v=m/s*r;p.x=(t+e*Math.cos(d))*Math.cos(v),p.y=(t+e*Math.cos(d))*Math.sin(v),p.z=e*Math.sin(d),c.push(p.x,p.y,p.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),A.subVectors(p,f).normalize(),h.push(A.x,A.y,A.z),u.push(m/s),u.push(g/i)}}for(let g=1;g<=i;g++)for(let d=1;d<=s;d++){let m=(s+1)*g+d-1,v=(s+1)*(g-1)+d-1,M=(s+1)*(g-1)+d,_=(s+1)*g+d;l.push(m,v,_),l.push(v,M,_)}this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ns(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Ru(s))s.isRenderTargetTexture?(Pt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Ru(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Ye(n){let t={};for(let e=0;e<n.length;e++){let i=ns(n[e]);for(let s in i)t[s]=i[s]}return t}function Ru(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function hp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function qc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}var yf={clone:ns,merge:Ye},up=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Je=class extends pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=up,this.fragmentShader=fp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ns(t.uniforms),this.uniformsGroups=hp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Ct().setHex(s.value);break;case"v2":this.uniforms[i].value=new qt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new re().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Lt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new te().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Qo=class extends Je{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Zo=class extends pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Jo=class extends pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ms(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function wo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Di=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$o=class extends Di{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ic,endingEnd:ic}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case sc:r=t,a=2*e-i;break;case rc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case sc:o=t,l=2*i-e;break;case rc:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,A=(i-e)/(s-e),g=A*A,d=g*A,m=-f*d+2*f*g-f*A,v=(1+f)*d+(-1.5-2*f)*g+(-.5+f)*A+1,M=(-1-p)*d+(1.5+p)*g+.5*A,_=p*d-p*g;for(let S=0;S!==a;++S)r[S]=m*o[h+S]+v*o[c+S]+M*o[l+S]+_*o[u+S];return r}},Ko=class extends Di{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},jo=class extends Di{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ta=class extends Di{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let A=(i-e)/(s-e),g=1-A;for(let d=0;d!==a;++d)r[d]=o[c+d]*g+o[l+d]*A;return r}let f=a*2,p=t-1;for(let A=0;A!==a;++A){let g=o[c+A],d=o[l+A],m=p*f+A*2,v=u[m],M=u[m+1],_=t*f+A*2,S=h[_],y=h[_+1],x=pp(i,e,v,S,s);r[A]=Mf(x,g,M,y,d)}return r}};function Mf(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function dp(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function pp(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Mf(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=dp(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ln=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ms(e,this.TimeBufferType),this.values=Ms(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ms(t.times,Array),values:Ms(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),wo(t.settings)&&(i.settings={inTangents:Ms(t.settings.inTangents,Array),outTangents:Ms(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ta(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case lr:e=this.InterpolantFactoryMethodDiscrete;break;case Fo:e=this.InterpolantFactoryMethodLinear;break;case Co:e=this.InterpolantFactoryMethodSmooth;break;case nc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Pt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lr;case this.InterpolantFactoryMethodLinear:return Fo;case this.InterpolantFactoryMethodSmooth:return Co;case this.InterpolantFactoryMethodBezier:return nc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;wo(this.settings)&&(Pu(this.settings.inTangents,t),Pu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;wo(this.settings)&&(Du(this.settings.inTangents,t),Du(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Bt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Bt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Bt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Bt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&T0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Bt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Co,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,f=u-i,p=u+i;for(let A=0;A!==i;++A){let g=e[u+A];if(g!==e[f+A]||g!==e[p+A]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let p=0;p!==i;++p)e[f+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,wo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Pu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Du(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}ln.prototype.ValueTypeName="";ln.prototype.TimeBufferType=Float32Array;ln.prototype.ValueBufferType=Float32Array;ln.prototype.DefaultInterpolation=Fo;var Ii=class extends ln{constructor(t,e,i){super(t,e,i)}};Ii.prototype.ValueTypeName="bool";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=lr;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var ea=class extends ln{constructor(t,e,i,s){super(t,e,i,s)}};ea.prototype.ValueTypeName="color";var na=class extends ln{constructor(t,e,i,s){super(t,e,i,s)}};na.prototype.ValueTypeName="number";var ia=class extends Di{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)se.slerpFlat(r,0,o,c-a,o,c,l);return r}},wr=class extends ln{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ia(this.times,this.values,this.getValueSize(),t)}};wr.prototype.ValueTypeName="quaternion";wr.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends ln{constructor(t,e,i){super(t,e,i)}};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=lr;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var sa=class extends ln{constructor(t,e,i,s){super(t,e,i,s)}};sa.prototype.ValueTypeName="vector";var ra=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],A=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return A}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Sf=new ra,oa=class{constructor(t){this.manager=t!==void 0?t:Sf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};oa.DEFAULT_MATERIAL_NAME="__DEFAULT";var To=new z,Eo=new se,Hn=new z,Ai=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=_n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(To,Eo,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(To,Eo,Hn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(To,Eo,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(To,Eo,Hn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ci=new z,Iu=new qt,Lu=new qt,on=class extends Ai{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Cs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(or*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cs*2*Math.atan(Math.tan(or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z)}getViewSize(t,e){return this.getViewBounds(t,Iu,Lu),e.subVectors(Lu,Iu)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(or*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Is=class extends Ai{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var pc=class extends Be{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ss=-90,bs=1,Ls=class extends tn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(Ss,bs,t,e);s.layers=this.layers,this.add(s);let r=new on(Ss,bs,t,e);r.layers=this.layers,this.add(r);let o=new on(Ss,bs,t,e);o.layers=this.layers,this.add(o);let a=new on(Ss,bs,t,e);a.layers=this.layers,this.add(a);let l=new on(Ss,bs,t,e);l.layers=this.layers,this.add(l);let c=new on(Ss,bs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===_n)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ur)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),A=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=g,t.setRenderTarget(i,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=A,i.texture.needsPMREMUpdate=!0}},aa=class extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Qc="\\[\\]\\.:\\/",mp=new RegExp("["+Qc+"]","g"),Zc="[^"+Qc+"]",Ap="[^"+Qc.replace("\\.","")+"]",gp=/((?:WC+[\/:])*)/.source.replace("WC",Zc),xp=/(WCOD+)?/.source.replace("WCOD",Ap),_p=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zc),vp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zc),yp=new RegExp("^"+gp+xp+_p+vp+"$"),Mp=["material","materials","bones","map"],mc=class{constructor(t,e,i){let s=i||le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},le=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(mp,"")}static parseTrackName(t){let e=yp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Mp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Pt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Bt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Bt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Bt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Bt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Bt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Bt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};le.Composite=mc;le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};le.prototype.GetterByBindingType=[le.prototype._getValue_direct,le.prototype._getValue_array,le.prototype._getValue_arrayElement,le.prototype._getValue_toArray];le.prototype.SetterByBindingTypeAndVersioning=[[le.prototype._setValue_direct,le.prototype._setValue_direct_setNeedsUpdate,le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[le.prototype._setValue_array,le.prototype._setValue_array_setNeedsUpdate,le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[le.prototype._setValue_arrayElement,le.prototype._setValue_arrayElement_setNeedsUpdate,le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[le.prototype._setValue_fromArray,le.prototype._setValue_fromArray_setNeedsUpdate,le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var G_=new Float32Array(1);var Ac=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function Jc(n,t,e,i){let s=Sp(i);switch(e){case Oc:return n*t;case Fs:return n*t/s.components*s.byteLength;case pa:return n*t/s.components*s.byteLength;case Zn:return n*t*2/s.components*s.byteLength;case ma:return n*t*2/s.components*s.byteLength;case Uc:return n*t*3/s.components*s.byteLength;case Nn:return n*t*4/s.components*s.byteLength;case Aa:return n*t*4/s.components*s.byteLength;case Cr:case Rr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Pr:case Dr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case xa:case va:return Math.max(n,16)*Math.max(t,8)/4;case ga:case _a:return Math.max(n,8)*Math.max(t,8)/2;case ya:case Ma:case ba:case wa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Sa:case Ir:case Ta:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ea:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ca:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ra:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Pa:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Da:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ia:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case La:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ba:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Na:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ua:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Fa:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case za:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ka:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ga:case Va:case Ha:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Wa:case Xa:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Lr:case Ya:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Sp(n){switch(n){case Ke:case Ic:return{byteLength:1,components:1};case Us:case Lc:case hn:return{byteLength:2,components:1};case fa:case da:return{byteLength:2,components:4};case cn:case ua:case Mn:return{byteLength:4,components:1};case Bc:case Nc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Pt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Yf(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function wp(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,A)=>p.start-A.start);let f=0;for(let p=1;p<u.length;p++){let A=u[f],g=u[p];g.start<=A.start+A.count+1?A.count=Math.max(A.count,g.start+g.count-A.start):(++f,u[f]=g)}u.length=f+1;for(let p=0,A=u.length;p<A;p++){let g=u[p];n.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Tp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ep=`#ifdef USE_ALPHAHASH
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
#endif`,Cp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ip=`#ifdef USE_AOMAP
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
#endif`,Lp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bp=`#ifdef USE_BATCHING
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
#endif`,Np=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Op=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Up=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zp=`#ifdef USE_IRIDESCENCE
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
#endif`,kp=`#ifdef USE_BUMPMAP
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
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Zp=`#define PI 3.141592653589793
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
} // validated`,Jp=`vec3 transformedNormal = objectNormal;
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
#endif`,$p=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,em="gl_FragColor = linearToOutputTexel( gl_FragColor );",nm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,om=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,am=`#ifdef USE_ENVMAP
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
#endif`,lm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,um=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fm=`#ifdef USE_GRADIENTMAP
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
}`,dm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Am=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,gm=`#ifdef USE_ENVMAP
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
#endif`,xm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mm=`PhysicalMaterial material;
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
#endif`,Sm=`uniform sampler2D dfgLUT;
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
}`,bm=`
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
#endif`,wm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Em=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Im=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nm=`#if defined( USE_POINTS_UV )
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
#endif`,Om=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Um=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zm=`#if defined( USE_MORPHCOLORS )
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
#endif`,km=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gm=`#ifdef USE_MORPHTARGETS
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
#endif`,Vm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Qm=`#ifdef USE_NORMALMAP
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
#endif`,Zm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$m=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Km=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,eA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,iA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,oA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,aA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hA=`float getShadowMask() {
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
}`,uA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fA=`#ifdef USE_SKINNING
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
#endif`,dA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pA=`#ifdef USE_SKINNING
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
#endif`,mA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,AA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_A=`#ifdef USE_TRANSMISSION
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
#endif`,vA=`#ifdef USE_TRANSMISSION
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
#endif`,yA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,MA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,SA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,TA=`uniform sampler2D t2D;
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
}`,EA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,CA=`uniform float backgroundBlurriness;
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
}`,RA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,PA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DA=`#include <common>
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
}`,IA=`#if DEPTH_PACKING == 3200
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
}`,LA=`#define DISTANCE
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
}`,BA=`#define DISTANCE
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
}`,NA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,OA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,UA=`uniform float scale;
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
}`,FA=`uniform vec3 diffuse;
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
}`,zA=`#include <common>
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
}`,kA=`uniform vec3 diffuse;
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
}`,GA=`#define LAMBERT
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
}`,VA=`#define LAMBERT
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
}`,HA=`#define MATCAP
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
}`,WA=`#define MATCAP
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
}`,XA=`#define NORMAL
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
}`,YA=`#define NORMAL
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
}`,qA=`#define PHONG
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
}`,QA=`#define PHONG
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
}`,ZA=`#define STANDARD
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
}`,JA=`#define STANDARD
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
}`,$A=`#define TOON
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
}`,KA=`#define TOON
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
}`,jA=`uniform float size;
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
}`,tg=`uniform vec3 diffuse;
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
}`,eg=`#include <common>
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
}`,ng=`uniform vec3 color;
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
}`,ig=`uniform float rotation;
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
}`,sg=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:Tp,alphahash_pars_fragment:Ep,alphamap_fragment:Cp,alphamap_pars_fragment:Rp,alphatest_fragment:Pp,alphatest_pars_fragment:Dp,aomap_fragment:Ip,aomap_pars_fragment:Lp,batching_pars_vertex:Bp,batching_vertex:Np,begin_vertex:Op,beginnormal_vertex:Up,bsdfs:Fp,iridescence_fragment:zp,bumpmap_pars_fragment:kp,clipping_planes_fragment:Gp,clipping_planes_pars_fragment:Vp,clipping_planes_pars_vertex:Hp,clipping_planes_vertex:Wp,color_fragment:Xp,color_pars_fragment:Yp,color_pars_vertex:qp,color_vertex:Qp,common:Zp,defaultnormal_vertex:Jp,displacementmap_pars_vertex:$p,displacementmap_vertex:Kp,emissivemap_fragment:jp,emissivemap_pars_fragment:tm,colorspace_fragment:em,colorspace_pars_fragment:nm,envmap_fragment:im,envmap_common_pars_fragment:sm,envmap_pars_fragment:rm,envmap_pars_vertex:om,envmap_physical_pars_fragment:gm,envmap_vertex:am,fog_vertex:lm,fog_pars_vertex:cm,fog_fragment:hm,fog_pars_fragment:um,gradientmap_pars_fragment:fm,lightmap_pars_fragment:dm,lights_lambert_fragment:pm,lights_lambert_pars_fragment:mm,lights_pars_begin:Am,lights_toon_fragment:xm,lights_toon_pars_fragment:_m,lights_phong_fragment:vm,lights_phong_pars_fragment:ym,lights_physical_fragment:Mm,lights_physical_pars_fragment:Sm,lights_fragment_begin:bm,lights_fragment_maps:wm,lights_fragment_end:Tm,lightprobes_pars_fragment:Em,logdepthbuf_fragment:Cm,logdepthbuf_pars_fragment:Rm,logdepthbuf_pars_vertex:Pm,logdepthbuf_vertex:Dm,map_fragment:Im,map_pars_fragment:Lm,map_particle_fragment:Bm,map_particle_pars_fragment:Nm,metalnessmap_fragment:Om,metalnessmap_pars_fragment:Um,morphinstance_vertex:Fm,morphcolor_vertex:zm,morphnormal_vertex:km,morphtarget_pars_vertex:Gm,morphtarget_vertex:Vm,normal_fragment_begin:Hm,normal_fragment_maps:Wm,normal_pars_fragment:Xm,normal_pars_vertex:Ym,normal_vertex:qm,normalmap_pars_fragment:Qm,clearcoat_normal_fragment_begin:Zm,clearcoat_normal_fragment_maps:Jm,clearcoat_pars_fragment:$m,iridescence_pars_fragment:Km,opaque_fragment:jm,packing:tA,premultiplied_alpha_fragment:eA,project_vertex:nA,dithering_fragment:iA,dithering_pars_fragment:sA,roughnessmap_fragment:rA,roughnessmap_pars_fragment:oA,shadowmap_pars_fragment:aA,shadowmap_pars_vertex:lA,shadowmap_vertex:cA,shadowmask_pars_fragment:hA,skinbase_vertex:uA,skinning_pars_vertex:fA,skinning_vertex:dA,skinnormal_vertex:pA,specularmap_fragment:mA,specularmap_pars_fragment:AA,tonemapping_fragment:gA,tonemapping_pars_fragment:xA,transmission_fragment:_A,transmission_pars_fragment:vA,uv_pars_fragment:yA,uv_pars_vertex:MA,uv_vertex:SA,worldpos_vertex:bA,background_vert:wA,background_frag:TA,backgroundCube_vert:EA,backgroundCube_frag:CA,cube_vert:RA,cube_frag:PA,depth_vert:DA,depth_frag:IA,distance_vert:LA,distance_frag:BA,equirect_vert:NA,equirect_frag:OA,linedashed_vert:UA,linedashed_frag:FA,meshbasic_vert:zA,meshbasic_frag:kA,meshlambert_vert:GA,meshlambert_frag:VA,meshmatcap_vert:HA,meshmatcap_frag:WA,meshnormal_vert:XA,meshnormal_frag:YA,meshphong_vert:qA,meshphong_frag:QA,meshphysical_vert:ZA,meshphysical_frag:JA,meshtoon_vert:$A,meshtoon_frag:KA,points_vert:jA,points_frag:tg,shadow_vert:eg,shadow_frag:ng,sprite_vert:ig,sprite_frag:sg},xt={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Lt}},envmap:{envMap:{value:null},envMapRotation:{value:new Lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Lt},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0},uvTransform:{value:new Lt}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}}},$n={basic:{uniforms:Ye([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:Ye([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Ct(0)},envMapIntensity:{value:1}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:Ye([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:Ye([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:Ye([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Ct(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:Ye([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:Ye([xt.points,xt.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:Ye([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:Ye([xt.common,xt.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:Ye([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:Ye([xt.sprite,xt.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Lt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distance:{uniforms:Ye([xt.common,xt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distance_vert,fragmentShader:Gt.distance_frag},shadow:{uniforms:Ye([xt.lights,xt.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};$n.physical={uniforms:Ye([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Lt},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Lt},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Lt},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Lt},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Lt},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Lt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var qa={r:0,b:0,g:0},rg=new te,qf=new Lt;qf.set(-1,0,0,0,1,0,0,0,1);function og(n,t,e,i,s,r){let o=new Ct(0),a=s===!0?0:1,l,c,h=null,u=0,f=null;function p(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){let _=v.backgroundBlurriness>0;M=t.get(M,_)}return M}function A(v){let M=!1,_=p(v);_===null?d(o,a):_&&_.isColor&&(d(_,1),M=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(v,M){let _=p(M);_&&_.isCubeTexture?(c===void 0&&(c=new Ne(new Pi(1,1,1),new Je({name:"BackgroundCubeMaterial",uniforms:ns($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:Fe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,y,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(rg.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(qf),c.material.toneMapped=Yt.getTransfer(_.colorSpace)!==Jt,(h!==_||u!==_.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,f=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ne(new mi(2,2),new Je({name:"BackgroundMaterial",uniforms:ns($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Yt.getTransfer(_.colorSpace)!==Jt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,f=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function d(v,M){v.getRGB(qa,qc(n)),e.buffers.color.setClear(qa.r,qa.g,qa.b,M,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,M=1){o.set(v),a=M,d(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,d(o,a)},render:A,addToRenderList:g,dispose:m}}function ag(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(R,I,U,L,G){let q=!1,H=u(R,L,U,I);r!==H&&(r=H,c(r.object)),q=p(R,L,U,G),q&&A(R,L,U,G),G!==null&&t.update(G,n.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,_(R,I,U,L),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return n.createVertexArray()}function c(R){return n.bindVertexArray(R)}function h(R){return n.deleteVertexArray(R)}function u(R,I,U,L){let G=L.wireframe===!0,q=i[I.id];q===void 0&&(q={},i[I.id]=q);let H=R.isInstancedMesh===!0?R.id:0,nt=q[H];nt===void 0&&(nt={},q[H]=nt);let P=nt[U.id];P===void 0&&(P={},nt[U.id]=P);let B=P[G];return B===void 0&&(B=f(l()),P[G]=B),B}function f(R){let I=[],U=[],L=[];for(let G=0;G<e;G++)I[G]=0,U[G]=0,L[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:U,attributeDivisors:L,object:R,attributes:{},index:null}}function p(R,I,U,L){let G=r.attributes,q=I.attributes,H=0,nt=U.getAttributes();for(let P in nt)if(nt[P].location>=0){let k=G[P],$=q[P];if($===void 0&&(P==="instanceMatrix"&&R.instanceMatrix&&($=R.instanceMatrix),P==="instanceColor"&&R.instanceColor&&($=R.instanceColor)),k===void 0||k.attribute!==$||$&&k.data!==$.data)return!0;H++}return r.attributesNum!==H||r.index!==L}function A(R,I,U,L){let G={},q=I.attributes,H=0,nt=U.getAttributes();for(let P in nt)if(nt[P].location>=0){let k=q[P];k===void 0&&(P==="instanceMatrix"&&R.instanceMatrix&&(k=R.instanceMatrix),P==="instanceColor"&&R.instanceColor&&(k=R.instanceColor));let $={};$.attribute=k,k&&k.data&&($.data=k.data),G[P]=$,H++}r.attributes=G,r.attributesNum=H,r.index=L}function g(){let R=r.newAttributes;for(let I=0,U=R.length;I<U;I++)R[I]=0}function d(R){m(R,0)}function m(R,I){let U=r.newAttributes,L=r.enabledAttributes,G=r.attributeDivisors;U[R]=1,L[R]===0&&(n.enableVertexAttribArray(R),L[R]=1),G[R]!==I&&(n.vertexAttribDivisor(R,I),G[R]=I)}function v(){let R=r.newAttributes,I=r.enabledAttributes;for(let U=0,L=I.length;U<L;U++)I[U]!==R[U]&&(n.disableVertexAttribArray(U),I[U]=0)}function M(R,I,U,L,G,q,H){H===!0?n.vertexAttribIPointer(R,I,U,G,q):n.vertexAttribPointer(R,I,U,L,G,q)}function _(R,I,U,L){g();let G=L.attributes,q=U.getAttributes(),H=I.defaultAttributeValues;for(let nt in q){let P=q[nt];if(P.location>=0){let B=G[nt];if(B===void 0&&(nt==="instanceMatrix"&&R.instanceMatrix&&(B=R.instanceMatrix),nt==="instanceColor"&&R.instanceColor&&(B=R.instanceColor)),B!==void 0){let k=B.normalized,$=B.itemSize,tt=t.get(B);if(tt===void 0)continue;let Y=tt.buffer,it=tt.type,at=tt.bytesPerElement,vt=it===n.INT||it===n.UNSIGNED_INT||B.gpuType===ua;if(B.isInterleavedBufferAttribute){let mt=B.data,Ft=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,Ae=B.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let It=0;It<P.locationSize;It++)m(P.location+It,mt.meshPerAttribute);R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let It=0;It<P.locationSize;It++)d(P.location+It);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let It=0;It<P.locationSize;It++)M(P.location+It,$/P.locationSize,it,k,Ft*at,(Ae+$/P.locationSize*It)*at,vt)}else{if(B.isInstancedBufferAttribute){for(let mt=0;mt<P.locationSize;mt++)m(P.location+mt,B.meshPerAttribute);R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let mt=0;mt<P.locationSize;mt++)d(P.location+mt);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let mt=0;mt<P.locationSize;mt++)M(P.location+mt,$/P.locationSize,it,k,$*at,$/P.locationSize*mt*at,vt)}}else if(H!==void 0){let k=H[nt];if(k!==void 0)switch(k.length){case 2:n.vertexAttrib2fv(P.location,k);break;case 3:n.vertexAttrib3fv(P.location,k);break;case 4:n.vertexAttrib4fv(P.location,k);break;default:n.vertexAttrib1fv(P.location,k)}}}}v()}function S(){C();for(let R in i){let I=i[R];for(let U in I){let L=I[U];for(let G in L){let q=L[G];for(let H in q)h(q[H].object),delete q[H];delete L[G]}}delete i[R]}}function y(R){if(i[R.id]===void 0)return;let I=i[R.id];for(let U in I){let L=I[U];for(let G in L){let q=L[G];for(let H in q)h(q[H].object),delete q[H];delete L[G]}}delete i[R.id]}function x(R){for(let I in i){let U=i[I];for(let L in U){let G=U[L];if(G[R.id]===void 0)continue;let q=G[R.id];for(let H in q)h(q[H].object),delete q[H];delete G[R.id]}}}function b(R){for(let I in i){let U=i[I],L=R.isInstancedMesh===!0?R.id:0,G=U[L];if(G!==void 0){for(let q in G){let H=G[q];for(let nt in H)h(H[nt].object),delete H[nt];delete G[q]}delete U[L],Object.keys(U).length===0&&delete i[I]}}}function C(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:y,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:g,enableAttribute:d,disableUnusedAttributes:v}}function lg(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let p=0;p<h;p++)f+=c[p];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function cg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Nn&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let b=x===hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Ke&&x!==Mn&&!b&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Pt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Pt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Pt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),A=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:A,maxTextureSize:g,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,maxSamples:S,samples:y}}function hg(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Ln,a=new Lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||i!==0||s;return s=f,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let A=u.clippingPlanes,g=u.clipIntersection,d=u.clipShadows,m=n.get(u);if(!s||A===null||A.length===0||r&&!d)r?h(null):c();else{let v=r?0:i,M=v*4,_=m.clippingState||null;l.value=_,_=h(A,f,M,p);for(let S=0;S!==M;++S)_[S]=e[S];m.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,p,A){let g=u!==null?u.length:0,d=null;if(g!==0){if(d=l.value,A!==!0||d===null){let m=p+g*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(d===null||d.length<m)&&(d=new Float32Array(m));for(let M=0,_=p;M!==g;++M,_+=4)o.copy(u[M]).applyMatrix4(v,a),o.normal.toArray(d,_),d[_+3]=o.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,d}}var Or=class extends _e{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new vr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pi(5,5,5),r=new Je({name:"CubemapFromEquirect",uniforms:ns(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Fe,blending:Ki});r.uniforms.tEquirect.value=e;let o=new Ne(s,r),a=e.minFilter;return e.minFilter===$e&&(e.minFilter=Me),new Ls(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},bf=256,ug=3,fg=20,Qf=256,Zf=16,dg=3,pg=new z,mg=new Ct,Za=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ls(1,10,null),this._boxMesh=new Ne(new Pi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=pg}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,A=l.autoClearStencil,g=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(t.background=l.getClearColor(mg));let d=new Ls(i,s,h);return d.position.copy(a),d.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=A,t.background=g,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ef(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(bf,Xc(t))}_fromTexture(t,e){t.mapping===ts||t.mapping===Os?this._setSize(t.image.length===0?bf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=wf(t,!1,!1),i=Math.log2(t)-ug;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=wf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ts||t.mapping===Os?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ef()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ag(),this._integrationMaterial=gg());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Zf);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-dg)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Qf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=xg());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function wf(n,t,e){return new Or(n,{minFilter:$e,generateMipmaps:t,type:hn,colorSpace:cr,depthBuffer:e})}function Ur(n,t,e){return new Je({name:n,uniforms:t,vertexShader:Gt.cube_vert,fragmentShader:e,side:Fe,blending:Ki,depthTest:!1,depthWrite:!1})}function Ag(){return Ur("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qf}u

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
	`)}function gg(){return Ur("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Zf}},`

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
	`)}function xg(){return Ur("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fg}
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
	`)}function Tf(){return Ur("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ef(){return Ur("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function _g(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,p=!1){return f==null?null:p?o(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===la||p===ca)if(t.has(f)){let A=t.get(f).texture;return a(A,f.mapping)}else{let A=f.image;if(A&&A.height>0){let g=new Or(A.height);return g.fromEquirectangularTexture(n,f),t.set(f,g),f.addEventListener("dispose",c),a(g.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,A=p===la||p===ca,g=p===ts||p===Os;if(A||g){let d=e.get(f),m=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new Za(n)),d=A?i.fromEquirectangular(f,d):i.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),d.texture;if(d!==void 0)return d.texture;{let v=f.image;return A&&v&&v.height>0||g&&v&&l(v)?(i===null&&(i=new Za(n)),d=A?i.fromEquirectangular(f):i.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),f.addEventListener("dispose",h),d.texture):null}}}return f}function a(f,p){return p===la?f.mapping=ts:p===ca&&(f.mapping=Os),f}function l(f){let p=0,A=6;for(let g=0;g<A;g++)f[g]!==void 0&&p++;return p===A}function c(f){let p=f.target;p.removeEventListener("dispose",c);let A=t.get(p);A!==void 0&&(t.delete(p),A.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let A=e.get(p);A!==void 0&&(e.delete(p),A.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function vg(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&rr("WebGLRenderer: "+i+" extension not supported."),s}}}function yg(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(A=>delete s[A]);function a(A){l(A.target)}function l(A){A.index!==null&&t.remove(A.index);for(let d in A.attributes)t.remove(A.attributes[d]);A.removeEventListener("dispose",a),delete s[A.id],o.unregister(A);let g=r.get(A);g&&(t.remove(g),r.delete(A)),i.releaseStatesOfGeometry(A),A.isInstancedBufferGeometry===!0&&delete A._maxInstanceCount,e.memory.geometries--}function c(A,g){return s[g.id]!==void 0||(g.addEventListener("dispose",a),s[g.id]=new WeakRef(g),o.register(g,g.id,g),e.memory.geometries++),g}function h(A){let g=A.attributes;for(let d in g)t.update(g[d],n.ARRAY_BUFFER)}function u(A){let g=A.index,d=A.attributes.position,m=0;if(d===void 0)return;let v=g!==null?g.array.length:d.array.length/3-1,M=d.count>=65535?xr:gr,_=new M(Math.ceil(v/3)*6,1),S=_.array;if(g!==null){let x=g.array;m=g.version;for(let b=0,C=0;b<v;b+=3){let T=x[b+0],R=x[b+1],I=x[b+2];S[C++]=T,S[C++]=R,S[C++]=R,S[C++]=I,S[C++]=I,S[C++]=T}}else{m=d.version;for(let x=0,b=0;x<v;x+=3){let C=x+0,T=x+1,R=x+2;S[b++]=C,S[b++]=T,S[b++]=T,S[b++]=R,S[b++]=R,S[b++]=C}}_.version=m;let y=r.get(A);y&&t.remove(y),r.set(A,_)}function f(A){let g=r.get(A);if(g){let d=A.index;d!==null&&g.version<d.version&&u(A)}else u(A);return r.get(A)}function p(){for(let A in s){let g=s[A].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:f,dispose:p}}function Mg(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*o),e.update(f,i,1)}function c(u,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,u*o,p),e.update(f,i,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,p);let g=0;for(let d=0;d<p;d++)g+=f[d];e.update(g,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Sg(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Bt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function bg(n,t,e){let i=new WeakMap,s=new re;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let C=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,A=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],M=0;p===!0&&(M=1),A===!0&&(M=2),g===!0&&(M=3);let _=a.attributes.position.count*M,S=1;_>t.maxTextureSize&&(S=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let y=new Float32Array(_*S*4*u),x=new dr(y,_,S,u);x.type=Mn,x.needsUpdate=!0;let b=M*4;for(let T=0;T<u;T++){let R=d[T],I=m[T],U=v[T],L=_*S*4*T;for(let G=0;G<R.count;G++){let q=G*b;p===!0&&(s.fromBufferAttribute(R,G),y[L+q+0]=s.x,y[L+q+1]=s.y,y[L+q+2]=s.z,y[L+q+3]=0),A===!0&&(s.fromBufferAttribute(I,G),y[L+q+4]=s.x,y[L+q+5]=s.y,y[L+q+6]=s.z,y[L+q+7]=0),g===!0&&(s.fromBufferAttribute(U,G),y[L+q+8]=s.x,y[L+q+9]=s.y,y[L+q+10]=s.z,y[L+q+11]=U.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new qt(_,S)},i.set(a,f),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];let A=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",A),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function wg(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Tg={[bc]:"LINEAR_TONE_MAPPING",[wc]:"REINHARD_TONE_MAPPING",[Tc]:"CINEON_TONE_MAPPING",[Ec]:"ACES_FILMIC_TONE_MAPPING",[Rc]:"AGX_TONE_MAPPING",[Pc]:"NEUTRAL_TONE_MAPPING",[Cc]:"CUSTOM_TONE_MAPPING"};function Eg(n,t,e,i,s,r){let o=new _e(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Be;h.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ee([0,2,0,0,2,0],2));let u=new Qo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ne(h,u),p=new Is(-1,1,1,-1,0,1),A=null,g=null,d=!1,m,v=null,M=[],_=!1;this.setSize=function(S,y){o.setSize(S,y),a!==null&&a.setSize(S,y),l!==null&&l.setSize(S,y);for(let x=0;x<M.length;x++){let b=M[x];b.setSize&&b.setSize(S,y)}},this.setEffects=function(S){M=S,_=M.length>0&&M[0].isRenderPass===!0;let y=o.width,x=o.height;M.length>0&&a===null&&(a=new _e(y,x,{type:hn,depthBuffer:!1,stencilBuffer:!1}),l=new _e(y,x,{type:hn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&M.some(C=>C.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new Bn(y,x),r===!0&&(c.format=gi,c.type=es)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let C=0;C<M.length;C++){let T=M[C];T.setSize&&T.setSize(y,x),b&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(S,y){if(d||S.toneMapping===Qn&&M.length===0)return!1;if(v=y,y!==null){let x=y.width,b=y.height;(o.width!==x||o.height!==b)&&this.setSize(x,b)}return _===!1&&S.setRenderTarget(o),m=S.toneMapping,S.toneMapping=Qn,!0},this.hasRenderPass=function(){return _},this.end=function(S,y){S.toneMapping=m,d=!0;let x=o,b=a;for(let C=0;C<M.length;C++){let T=M[C];T.enabled!==!1&&(T.render(S,b,x,y),T.needsSwap!==!1&&(x=b,b=b===a?l:a))}if(A!==S.outputColorSpace||g!==S.toneMapping){A=S.outputColorSpace,g=S.toneMapping,u.defines={},Yt.getTransfer(A)===Jt&&(u.defines.SRGB_TRANSFER="");let C=Tg[g];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,S.setRenderTarget(v),S.render(f,p),v=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Jf=new Ze,$f=new Bn(1,1),Kf=new Mr(1),jf=new dr,td=new pr,ed=new vr,Cf=[],Rf=[],Pf=new Float32Array(16),Df=new Float32Array(9),If=new Float32Array(4);function Gs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Cf[s];if(r===void 0&&(r=new Float32Array(s),Cf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Se(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function be(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ja(n,t){let e=Rf[t];e===void 0&&(e=new Int32Array(t),Rf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Cg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Rg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;n.uniform2fv(this.addr,t),be(e,t)}}function Pg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Se(e,t))return;n.uniform3fv(this.addr,t),be(e,t)}}function Dg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;n.uniform4fv(this.addr,t),be(e,t)}}function Ig(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Se(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),be(e,t)}else{if(Se(e,i))return;If.set(i),n.uniformMatrix2fv(this.addr,!1,If),be(e,i)}}function Lg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Se(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),be(e,t)}else{if(Se(e,i))return;Df.set(i),n.uniformMatrix3fv(this.addr,!1,Df),be(e,i)}}function Bg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Se(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),be(e,t)}else{if(Se(e,i))return;Pf.set(i),n.uniformMatrix4fv(this.addr,!1,Pf),be(e,i)}}function Ng(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Og(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;n.uniform2iv(this.addr,t),be(e,t)}}function Ug(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;n.uniform3iv(this.addr,t),be(e,t)}}function Fg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;n.uniform4iv(this.addr,t),be(e,t)}}function zg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function kg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;n.uniform2uiv(this.addr,t),be(e,t)}}function Gg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;n.uniform3uiv(this.addr,t),be(e,t)}}function Vg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;n.uniform4uiv(this.addr,t),be(e,t)}}function $a(n){return n.version===0&&(n.compareFunction=Gc,n.needsUpdate=!0),n}function Hg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=$a($f):r=Jf,e.setTexture2D(t||r,s)}function Wg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||td,s)}function Xg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=$a(Kf):r=ed,e.setTextureCube(t||r,s)}function Yg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||jf,s)}function qg(n){switch(n){case 5126:return Cg;case 35664:return Rg;case 35665:return Pg;case 35666:return Dg;case 35674:return Ig;case 35675:return Lg;case 35676:return Bg;case 5124:case 35670:return Ng;case 35667:case 35671:return Og;case 35668:case 35672:return Ug;case 35669:case 35673:return Fg;case 5125:return zg;case 36294:return kg;case 36295:return Gg;case 36296:return Vg;case 35678:case 36198:case 36298:case 36306:case 35682:return Hg;case 35679:case 36299:case 36307:return Wg;case 35680:case 36300:case 36308:case 36293:return Xg;case 36289:case 36303:case 36311:case 36292:return Yg}}function Qg(n,t){n.uniform1fv(this.addr,t)}function Zg(n,t){let e=Gs(t,this.size,2);n.uniform2fv(this.addr,e)}function Jg(n,t){let e=Gs(t,this.size,3);n.uniform3fv(this.addr,e)}function $g(n,t){let e=Gs(t,this.size,4);n.uniform4fv(this.addr,e)}function Kg(n,t){let e=Gs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function jg(n,t){let e=Gs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function t1(n,t){let e=Gs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function e1(n,t){n.uniform1iv(this.addr,t)}function n1(n,t){n.uniform2iv(this.addr,t)}function i1(n,t){n.uniform3iv(this.addr,t)}function s1(n,t){n.uniform4iv(this.addr,t)}function r1(n,t){n.uniform1uiv(this.addr,t)}function o1(n,t){n.uniform2uiv(this.addr,t)}function a1(n,t){n.uniform3uiv(this.addr,t)}function l1(n,t){n.uniform4uiv(this.addr,t)}function c1(n,t,e){let i=this.cache,s=t.length,r=Ja(e,s);Se(i,r)||(n.uniform1iv(this.addr,r),be(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=$a($f):o=Jf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function h1(n,t,e){let i=this.cache,s=t.length,r=Ja(e,s);Se(i,r)||(n.uniform1iv(this.addr,r),be(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||td,r[o])}function u1(n,t,e){let i=this.cache,s=t.length,r=Ja(e,s);Se(i,r)||(n.uniform1iv(this.addr,r),be(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=$a(Kf):o=ed;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function f1(n,t,e){let i=this.cache,s=t.length,r=Ja(e,s);Se(i,r)||(n.uniform1iv(this.addr,r),be(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||jf,r[o])}function d1(n){switch(n){case 5126:return Qg;case 35664:return Zg;case 35665:return Jg;case 35666:return $g;case 35674:return Kg;case 35675:return jg;case 35676:return t1;case 5124:case 35670:return e1;case 35667:case 35671:return n1;case 35668:case 35672:return i1;case 35669:case 35673:return s1;case 5125:return r1;case 36294:return o1;case 36295:return a1;case 36296:return l1;case 35678:case 36198:case 36298:case 36306:case 35682:return c1;case 35679:case 36299:case 36307:return h1;case 35680:case 36300:case 36308:case 36293:return u1;case 36289:case 36303:case 36311:case 36292:return f1}}var jc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=qg(e.type)}},th=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=d1(e.type)}},eh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},$c=/(\w+)(\])?(\[|\.)?/g;function Lf(n,t){n.seq.push(t),n.map[t.id]=t}function p1(n,t,e){let i=n.name,s=i.length;for($c.lastIndex=0;;){let r=$c.exec(i),o=$c.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Lf(e,c===void 0?new jc(a,n,t):new th(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new eh(a),Lf(e,u)),e=u}}}var ks=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);p1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Bf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var m1=37297,A1=0;function g1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Nf=new Lt;function x1(n){Yt._getMatrix(Nf,Yt.workingColorSpace,n);let t=`mat3( ${Nf.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(n)){case hr:return[t,"LinearTransferOETF"];case Jt:return[t,"sRGBTransferOETF"];default:return Pt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Of(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+g1(n.getShaderSource(t),a)}else return r}function _1(n,t){let e=x1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var v1={[bc]:"Linear",[wc]:"Reinhard",[Tc]:"Cineon",[Ec]:"ACESFilmic",[Rc]:"AgX",[Pc]:"Neutral",[Cc]:"Custom"};function y1(n,t){let e=v1[t];return e===void 0?(Pt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Qa=new z;function M1(){Yt.getLuminanceCoefficients(Qa);let n=Qa.x.toFixed(4),t=Qa.y.toFixed(4),e=Qa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Nr).join(`
`)}function b1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function w1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Nr(n){return n!==""}function Uf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ff(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var T1=/^[ \t]*#include +<([\w\d./]+)>/gm;function nh(n){return n.replace(T1,E1)}function E1(n,t){let e=Gt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return nh(e)}var C1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zf(n){return n.replace(C1,R1)}function R1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function kf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var P1={[Tr]:"SHADOWMAP_TYPE_PCF",[Bs]:"SHADOWMAP_TYPE_VSM"};function D1(n){return P1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var I1={[Os]:"ENVMAP_MODE_REFRACTION"};function L1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":I1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var B1={[Sc]:"ENVMAP_BLENDING_MULTIPLY",[ef]:"ENVMAP_BLENDING_MIX",[nf]:"ENVMAP_BLENDING_ADD"};function N1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":B1[n.combine]||"ENVMAP_BLENDING_NONE"}function O1(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=D1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=L1(e),u=N1(e),f=S1(e),p=b1(r),A=s.createProgram(),g,d,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Nr).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Nr).join(`
`),d.length>0&&(d+=`
`)):(g=[kf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Nr).join(`
`),d=[kf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qn?"#define TONE_MAPPING":"",e.toneMapping!==Qn?Gt.tonemapping_pars_fragment:"",e.toneMapping!==Qn?y1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,_1("linearToOutputTexel",e.outputColorSpace),M1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Nr).join(`
`)),o=nh(o),o=Uf(o,e),o=Ff(o,e),a=nh(a),a=Uf(a,e),a=Ff(a,e),o=zf(o),a=zf(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",e.glslVersion===Vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=m+g+o,M=m+d+a,_=Bf(s,s.VERTEX_SHADER,v),S=Bf(s,s.FRAGMENT_SHADER,M);s.attachShader(A,_),s.attachShader(A,S),e.index0AttributeName!==void 0?s.bindAttribLocation(A,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(A,0,"position"),s.linkProgram(A);function y(T){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(A)||"",I=s.getShaderInfoLog(_)||"",U=s.getShaderInfoLog(S)||"",L=R.trim(),G=I.trim(),q=U.trim(),H=!0,nt=!0;if(s.getProgramParameter(A,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,A,_,S);else{let P=Of(s,_,"vertex"),B=Of(s,S,"fragment");Bt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(A,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+L+`
`+P+`
`+B)}else L!==""?Pt("WebGLProgram: Program Info Log:",L):(G===""||q==="")&&(nt=!1);nt&&(T.diagnostics={runnable:H,programLog:L,vertexShader:{log:G,prefix:g},fragmentShader:{log:q,prefix:d}})}s.deleteShader(_),s.deleteShader(S),x=new ks(s,A),b=w1(s,A)}let x;this.getUniforms=function(){return x===void 0&&y(this),x};let b;this.getAttributes=function(){return b===void 0&&y(this),b};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(A,m1)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(A),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=A1++,this.cacheKey=t,this.usedTimes=1,this.program=A,this.vertexShader=_,this.fragmentShader=S,this}var U1=0,ih=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new sh(t),e.set(t,i)),i}},sh=class{constructor(t){this.id=U1++,this.code=t,this.usedTimes=0}};function F1(n){return n===Zn||n===Ir||n===Lr}function z1(n,t,e,i,s,r){let o=new Ar,a=new ih,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function A(x,b,C,T,R,I){let U=T.fog,L=R.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=t.get(x.envMap||G,q),nt=f[x.type],P=i.precision;x.precision!==null&&(P=i.getMaxPrecision(x.precision),P!==x.precision&&Pt("WebGLProgram.getParameters:",x.precision,"not supported, using",P,"instead."));let B=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,k=B!==void 0?B.length:0,$=0;L.morphAttributes.position!==void 0&&($=1),L.morphAttributes.normal!==void 0&&($=2),L.morphAttributes.color!==void 0&&($=3);let tt,Y,it,at;if(nt){let gt=$n[nt];tt=gt.vertexShader,Y=gt.fragmentShader}else{tt=x.vertexShader,Y=x.fragmentShader;let gt=a.getVertexShaderStage(x),jt=a.getFragmentShaderStage(x);a.update(x,gt,jt),it=gt.id,at=jt.id}let vt=n.getRenderTarget(),mt=n.state.buffers.depth.getReversed(),Ft=R.isInstancedMesh===!0,Ae=R.isBatchedMesh===!0,It=!!x.map,Kt=!!x.matcap,ne=!!H,Ht=ne&&H.isPMREMTexture===!0,Oe=!!x.aoMap,ve=!!x.lightMap,je=!!x.bumpMap&&x.wireframe===!1,fe=!!x.normalMap,Vn=!!x.displacementMap,Re=!!x.emissiveMap,dn=!!x.metalnessMap,pn=!!x.roughnessMap,mn=x.anisotropy>0,F=x.clearcoat>0,An=x.diffuseRoughness>0,ce=x.dispersion>0,he=x.retroreflectivity>0,At=x.iridescence>0,ye=x.sheen>0,Dt=x.transmission>0,Nt=mn&&!!x.anisotropyMap,D=F&&!!x.clearcoatMap,w=F&&!!x.clearcoatNormalMap,W=F&&!!x.clearcoatRoughnessMap,st=An&&!!x.diffuseRoughnessMap,et=At&&!!x.iridescenceMap,lt=At&&!!x.iridescenceThicknessMap,dt=ye&&!!x.sheenColorMap,J=ye&&!!x.sheenRoughnessMap,K=!!x.specularMap,ht=!!x.specularColorMap,N=!!x.specularIntensityMap,j=Dt&&!!x.transmissionMap,Z=Dt&&!!x.thicknessMap,ut=!!x.gradientMap,ot=!!x.alphaMap,ct=x.alphaTest>0,Et=!!x.alphaHash,kt=!!x.extensions,rt=Qn;x.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(rt=n.toneMapping);let Rt=Ht?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,zt={shaderID:nt,shaderType:x.type,shaderName:x.name,vertexShader:tt,fragmentShader:Y,defines:x.defines,customVertexShaderID:it,customFragmentShaderID:at,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:P,batching:Ae,batchingColor:Ae&&R._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&R.instanceColor!==null,instancingMorph:Ft&&R.morphTexture!==null,outputColorSpace:vt===null?n.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:Yt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:It,matcap:Kt,envMap:ne,envMapMode:ne&&H.mapping,envMapPMREM:Ht,envMapMaxLod:Ht?Rt.length-1:null,envMapSize:Ht?Rt[0].width:null,aoMap:Oe,lightMap:ve,bumpMap:je,normalMap:fe,displacementMap:Vn,emissiveMap:Re,normalMapObjectSpace:fe&&x.normalMapType===of,normalMapTangentSpace:fe&&x.normalMapType===Fc,packedNormalMap:fe&&x.normalMapType===Fc&&F1(x.normalMap.format),metalnessMap:dn,roughnessMap:pn,anisotropy:mn,anisotropyMap:Nt,clearcoat:F,clearcoatMap:D,clearcoatNormalMap:w,clearcoatRoughnessMap:W,diffuseRoughness:An,diffuseRoughnessMap:st,dispersion:ce,retroreflection:he,iridescence:At,iridescenceMap:et,iridescenceThicknessMap:lt,sheen:ye,sheenColorMap:dt,sheenRoughnessMap:J,specularMap:K,specularColorMap:ht,specularIntensityMap:N,transmission:Dt,transmissionMap:j,thicknessMap:Z,gradientMap:ut,opaque:x.transparent===!1&&x.blending===Ns&&x.alphaToCoverage===!1,alphaMap:ot,alphaTest:ct,alphaHash:Et,combine:x.combine,mapUv:It&&p(x.map.channel),aoMapUv:Oe&&p(x.aoMap.channel),lightMapUv:ve&&p(x.lightMap.channel),bumpMapUv:je&&p(x.bumpMap.channel),normalMapUv:fe&&p(x.normalMap.channel),displacementMapUv:Vn&&p(x.displacementMap.channel),emissiveMapUv:Re&&p(x.emissiveMap.channel),metalnessMapUv:dn&&p(x.metalnessMap.channel),roughnessMapUv:pn&&p(x.roughnessMap.channel),anisotropyMapUv:Nt&&p(x.anisotropyMap.channel),clearcoatMapUv:D&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:et&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&p(x.sheenRoughnessMap.channel),specularMapUv:K&&p(x.specularMap.channel),specularColorMapUv:ht&&p(x.specularColorMap.channel),specularIntensityMapUv:N&&p(x.specularIntensityMap.channel),transmissionMapUv:j&&p(x.transmissionMap.channel),thicknessMapUv:Z&&p(x.thicknessMap.channel),alphaMapUv:ot&&p(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(fe||mn),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!L.attributes.uv&&(It||ot),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&fe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:mt,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:$,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:I.filter(gt=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:rt,decodeVideoTexture:It&&x.map.isVideoTexture===!0&&Yt.getTransfer(x.map.colorSpace)===Jt,decodeVideoTextureEmissive:Re&&x.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(x.emissiveMap.colorSpace)===Jt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===yn,flipSided:x.side===Fe,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:kt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&x.extensions.multiDraw===!0||Ae)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return zt.vertexUv1s=l.has(1),zt.vertexUv2s=l.has(2),zt.vertexUv3s=l.has(3),l.clear(),zt}function g(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)b.push(C),b.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(d(b,x),m(b,x),b.push(n.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function d(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let b=f[x.type],C;if(b){let T=$n[b];C=yf.clone(T.uniforms)}else C=x.uniforms;return C}function M(x,b){let C=h.get(b);return C!==void 0?++C.usedTimes:(C=new O1(n,b,x,s),c.push(C),h.set(b,C)),C}function _(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function S(x){a.remove(x)}function y(){a.dispose()}return{getParameters:A,getProgramCacheKey:g,getUniforms:v,acquireProgram:M,releaseProgram:_,releaseShaderCache:S,programs:c,dispose:y}}function k1(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function G1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Gf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Vf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function a(f,p,A,g,d,m){let v=n[t];return v===void 0?(v={id:f.id,object:f,geometry:p,material:A,materialVariant:o(f),groupOrder:g,renderOrder:f.renderOrder,z:d,group:m},n[t]=v):(v.id=f.id,v.object=f,v.geometry=p,v.material=A,v.materialVariant=o(f),v.groupOrder=g,v.renderOrder=f.renderOrder,v.z=d,v.group=m),t++,v}function l(f,p,A,g,d,m,v){v.reversedDepth===!0&&(d=-d);let M=a(f,p,A,g,d,m);A.transmission>0?i.push(M):A.transparent===!0?s.push(M):e.push(M)}function c(f,p,A,g,d,m){let v=a(f,p,A,g,d,m);A.transmission>0?i.unshift(v):A.transparent===!0?s.unshift(v):e.unshift(v)}function h(f,p){e.length>1&&e.sort(f||G1),i.length>1&&i.sort(p||Gf),s.length>1&&s.sort(p||Gf)}function u(){for(let f=t,p=n.length;f<p;f++){let A=n[f];if(A.id===null)break;A.id=null,A.object=null,A.geometry=null,A.material=null,A.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function V1(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Vf,n.set(i,[o])):s>=r.length?(o=new Vf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function H1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new Ct};break;case"SpotLight":e={position:new z,direction:new z,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":e={color:new Ct,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function W1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var X1=0;function Y1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function q1(n){let t=new H1,e=W1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let s=new z,r=new te,o=new te;function a(c){let h=0,u=0,f=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let p=0,A=0,g=0,d=0,m=0,v=0,M=0,_=0,S=0,y=0,x=0,b=0,C=0,T=0;c.sort(Y1);for(let I=0,U=c.length;I<U;I++){let L=c[I],G=L.color,q=L.intensity,H=L.distance,nt=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Zn?nt=L.shadow.map.texture:nt=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=G.r*q,u+=G.g*q,f+=G.b*q;else if(L.isLightProbe){for(let P=0;P<9;P++)i.probe[P].addScaledVector(L.sh.coefficients[P],q);T++}else if(L.isSunLight){let P=t.get(L);if(P.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let B=L.shadow,k=e.get(L);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),i.sunShadow[A]=k,i.sunShadowMap[A]=nt;let $=B.getViewportCount();for(let tt=0;tt<$;tt++)i.sunShadowMatrix[g+tt]=B.getMatrix(tt),i.sunShadowCascade[g+tt]=B._cascadeData[tt];g+=$,A++}i.sun[p]=P,p++}else if(L.isDirectionalLight){let P=t.get(L);if(P.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let B=L.shadow,k=e.get(L);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,i.directionalShadow[d]=k,i.directionalShadowMap[d]=nt,i.directionalShadowMatrix[d]=L.shadow.matrix,S++}i.directional[d]=P,d++}else if(L.isSpotLight){let P=t.get(L);P.position.setFromMatrixPosition(L.matrixWorld),P.color.copy(G).multiplyScalar(q),P.distance=H,P.coneCos=Math.cos(L.angle),P.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),P.decay=L.decay,i.spot[v]=P;let B=L.shadow;if(L.map&&(i.spotLightMap[b]=L.map,b++,B.updateMatrices(L),L.castShadow&&C++),i.spotLightMatrix[v]=B.matrix,L.castShadow){let k=e.get(L);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,i.spotShadow[v]=k,i.spotShadowMap[v]=nt,x++}v++}else if(L.isRectAreaLight){let P=t.get(L);P.color.copy(G).multiplyScalar(q),P.halfWidth.set(L.width*.5,0,0),P.halfHeight.set(0,L.height*.5,0),i.rectArea[M]=P,M++}else if(L.isPointLight){let P=t.get(L);if(P.color.copy(L.color).multiplyScalar(L.intensity),P.distance=L.distance,P.decay=L.decay,L.castShadow){let B=L.shadow,k=e.get(L);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,k.shadowCameraNear=B.camera.near,k.shadowCameraFar=B.camera.far,i.pointShadow[m]=k,i.pointShadowMap[m]=nt,i.pointShadowMatrix[m]=L.shadow.matrix,y++}i.point[m]=P,m++}else if(L.isHemisphereLight){let P=t.get(L);P.skyColor.copy(L.color).multiplyScalar(q),P.groundColor.copy(L.groundColor).multiplyScalar(q),i.hemi[_]=P,_++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let R=i.hash;(R.sunLength!==p||R.directionalLength!==d||R.pointLength!==m||R.spotLength!==v||R.rectAreaLength!==M||R.hemiLength!==_||R.numSunShadows!==A||R.numDirectionalShadows!==S||R.numPointShadows!==y||R.numSpotShadows!==x||R.numSpotMaps!==b||R.numLightProbes!==T)&&(i.sun.length=p,i.directional.length=d,i.spot.length=v,i.rectArea.length=M,i.point.length=m,i.hemi.length=_,i.sunShadow.length=A,i.sunShadowMap.length=A,i.sunShadowMatrix.length=g,i.sunShadowCascade.length=g,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+b-C,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=T,R.sunLength=p,R.directionalLength=d,R.pointLength=m,R.spotLength=v,R.rectAreaLength=M,R.hemiLength=_,R.numSunShadows=A,R.numDirectionalShadows=S,R.numPointShadows=y,R.numSpotShadows=x,R.numSpotMaps=b,R.numLightProbes=T,i.version=X1++)}function l(c,h){let u=0,f=0,p=0,A=0,g=0,d=0,m=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let _=c[v];if(_.isSunLight){let S=i.sun[u];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(m),u++}else if(_.isDirectionalLight){let S=i.directional[f];S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(_.isSpotLight){let S=i.spot[A];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),A++}else if(_.isRectAreaLight){let S=i.rectArea[g];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let S=i.point[p];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),p++}else if(_.isHemisphereLight){let S=i.hemi[d];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(m),d++}}}return{setup:a,setupView:l,state:i}}function Hf(n){let t=new q1(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){i.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Q1(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Hf(n),t.set(s,[a])):r>=o.length?(a=new Hf(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Z1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J1=`uniform sampler2D shadow_pass;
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
}`,$1=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],K1=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Wf=new te,Br=new z,Kc=new z;function j1(n,t,e){let i=new $i,s=new qt,r=new qt,o=new re,a=new Zo,l=new Jo,c={},h=e.maxTextureSize,u={[Bi]:Fe,[Fe]:Bi,[yn]:yn},f=new Je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:Z1,fragmentShader:J1}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let A=new Be;A.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Ne(A,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tr;let m=this.type;this.render=function(y,x,b){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||y.length===0)return;this.type===Ou&&(Pt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Tr);let C=n.getRenderTarget(),T=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Ki),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let U=m!==this.type;U&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(G=>G.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,G=y.length;L<G;L++){let q=y[L],H=q.shadow;if(H===void 0){Pt("WebGLShadowMap:",q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let nt=H.getFrameExtents();s.multiply(nt),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,H.mapSize.y=r.y));let P=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=P,H.map===null||U===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Bs){if(q.isPointLight){Pt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new _e(s.x,s.y,{format:Zn,type:hn,minFilter:Me,magFilter:Me,generateMipmaps:!1}),H.map.texture.name=q.name+".shadowMap",H.map.depthTexture=new Bn(s.x,s.y,Mn),H.map.depthTexture.name=q.name+".shadowMapDepth",H.map.depthTexture.format=di,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=me,H.map.depthTexture.magFilter=me}else q.isPointLight?(H.map=new Or(s.x),H.map.depthTexture=new Mr(s.x,cn)):(H.map=new _e(s.x,s.y),H.map.depthTexture=new Bn(s.x,s.y,cn)),H.map.depthTexture.name=q.name+".shadowMap",H.map.depthTexture.format=di,this.type===Tr?(H.map.depthTexture.compareFunction=P?kc:zc,H.map.depthTexture.minFilter=Me,H.map.depthTexture.magFilter=Me):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=me,H.map.depthTexture.magFilter=me);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let B=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();q.isPointLight!==!0&&H.updateMatrices(q,b);let k=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:b.layers;for(let $=0;$<B;$++){let tt=H.getCamera($);if(q.isPointLight){let Y=H.camera,it=H.matrix,at=q.distance||Y.far;at!==Y.far&&(Y.far=at,Y.updateProjectionMatrix()),Br.setFromMatrixPosition(q.matrixWorld),Y.position.copy(Br),Kc.copy(Y.position),Kc.add($1[$]),Y.up.copy(K1[$]),Y.lookAt(Kc),Y.updateMatrixWorld(),it.makeTranslation(-Br.x,-Br.y,-Br.z),Wf.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Wf,Y.coordinateSystem,Y.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,$),n.clear();else{$===0&&(n.setRenderTarget(H.map),n.clear());let Y=H.getViewport($);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),I.viewport(o)}i=H.getFrustum($),_(x,b,tt,q,k,this.type)}H.isPointLightShadow!==!0&&this.type===Bs&&v(H,b),H.needsUpdate=!1}m=this.type,d.needsUpdate=!1,n.setRenderTarget(C,T,R)};function v(y,x){let b=t.update(g);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,p.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),y.mapPass===null?y.mapPass=new _e(s.x,s.y,{format:Zn,type:hn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),f.uniforms.shadow_pass.value=y.map.depthTexture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(x,null,b,f,g,null),p.uniforms.shadow_pass.value=y.mapPass.texture,p.uniforms.resolution.value.set(y.map.width,y.map.height),p.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(x,null,b,p,g,null)}function M(y,x,b,C){let T=null,R=b.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(R!==void 0)T=R;else if(T=b.isPointLight===!0?l:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let I=T.uuid,U=x.uuid,L=c[I];L===void 0&&(L={},c[I]=L);let G=L[U];G===void 0&&(G=T.clone(),L[U]=G,x.addEventListener("dispose",S)),T=G}if(T.visible=x.visible,T.wireframe=x.wireframe,C===Bs?T.side=x.shadowSide!==null?x.shadowSide:x.side:T.side=x.shadowSide!==null?x.shadowSide:u[x.side],T.alphaMap=x.alphaMap,T.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,T.map=x.map,T.clipShadows=x.clipShadows,T.clippingPlanes=x.clippingPlanes,T.clipIntersection=x.clipIntersection,T.displacementMap=x.displacementMap,T.displacementScale=x.displacementScale,T.displacementBias=x.displacementBias,T.wireframeLinewidth=x.wireframeLinewidth,T.linewidth=x.linewidth,b.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let I=n.properties.get(T);I.light=b}return T}function _(y,x,b,C,T,R){if(y.visible===!1)return;if(y.layers.test(T)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&R===Bs)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,y.matrixWorld);let L=t.update(y),G=y.material;if(Array.isArray(G)){let q=L.groups;for(let H=0,nt=q.length;H<nt;H++){let P=q[H],B=G[P.materialIndex];if(B&&B.visible){let k=M(y,B,C,R);y.onBeforeShadow(n,y,x,b,L,k,P),n.renderBufferDirect(b,null,L,k,y,P),y.onAfterShadow(n,y,x,b,L,k,P)}}}else if(G.visible){let q=M(y,G,C,R);y.onBeforeShadow(n,y,x,b,L,q,null),n.renderBufferDirect(b,null,L,q,y,null),y.onAfterShadow(n,y,x,b,L,q,null)}}let U=y.children;for(let L=0,G=U.length;L<G;L++)_(U[L],x,b,C,T,R)}function S(y){y.target.removeEventListener("dispose",S);for(let b in c){let C=c[b],T=y.target.uuid;T in C&&(C[T].dispose(),delete C[T])}}}function tx(n,t){function e(){let N=!1,j=new re,Z=null,ut=new re(0,0,0,0);return{setMask:function(ot){Z!==ot&&!N&&(n.colorMask(ot,ot,ot,ot),Z=ot)},setLocked:function(ot){N=ot},setClear:function(ot,ct,Et,kt,rt){rt===!0&&(ot*=kt,ct*=kt,Et*=kt),j.set(ot,ct,Et,kt),ut.equals(j)===!1&&(n.clearColor(ot,ct,Et,kt),ut.copy(j))},reset:function(){N=!1,Z=null,ut.set(-1,0,0,0)}}}function i(){let N=!1,j=!1,Z=null,ut=null,ot=null;return{setReversed:function(ct){if(j!==ct){let Et=t.get("EXT_clip_control");ct?Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.ZERO_TO_ONE_EXT):Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.NEGATIVE_ONE_TO_ONE_EXT),j=ct;let kt=ot;ot=null,this.setClear(kt)}},getReversed:function(){return j},setTest:function(ct){ct?mt(n.DEPTH_TEST):Ft(n.DEPTH_TEST)},setMask:function(ct){Z!==ct&&!N&&(n.depthMask(ct),Z=ct)},setFunc:function(ct){if(j&&(ct=gf[ct]),ut!==ct){switch(ct){case Po:n.depthFunc(n.NEVER);break;case Do:n.depthFunc(n.ALWAYS);break;case Io:n.depthFunc(n.LESS);break;case Ts:n.depthFunc(n.LEQUAL);break;case Lo:n.depthFunc(n.EQUAL);break;case Bo:n.depthFunc(n.GEQUAL);break;case No:n.depthFunc(n.GREATER);break;case Oo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ut=ct}},setLocked:function(ct){N=ct},setClear:function(ct){ot!==ct&&(ot=ct,j&&(ct=1-ct),n.clearDepth(ct))},reset:function(){N=!1,Z=null,ut=null,ot=null,j=!1}}}function s(){let N=!1,j=null,Z=null,ut=null,ot=null,ct=null,Et=null,kt=null,rt=null;return{setTest:function(Rt){N||(Rt?mt(n.STENCIL_TEST):Ft(n.STENCIL_TEST))},setMask:function(Rt){j!==Rt&&!N&&(n.stencilMask(Rt),j=Rt)},setFunc:function(Rt,zt,gt){(Z!==Rt||ut!==zt||ot!==gt)&&(n.stencilFunc(Rt,zt,gt),Z=Rt,ut=zt,ot=gt)},setOp:function(Rt,zt,gt){(ct!==Rt||Et!==zt||kt!==gt)&&(n.stencilOp(Rt,zt,gt),ct=Rt,Et=zt,kt=gt)},setLocked:function(Rt){N=Rt},setClear:function(Rt){rt!==Rt&&(n.clearStencil(Rt),rt=Rt)},reset:function(){N=!1,j=null,Z=null,ut=null,ot=null,ct=null,Et=null,kt=null,rt=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},u={},f={},p=new WeakMap,A=[],g=null,d=!1,m=null,v=null,M=null,_=null,S=null,y=null,x=null,b=new Ct(0,0,0),C=0,T=!1,R=null,I=null,U=null,L=null,G=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,nt=0,P=n.getParameter(n.VERSION);P.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(P)[1]),H=nt>=1):P.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),H=nt>=2);let B=null,k={},$=n.getParameter(n.SCISSOR_BOX),tt=n.getParameter(n.VIEWPORT),Y=new re().fromArray($),it=new re().fromArray(tt);function at(N,j,Z,ut){let ot=new Uint8Array(4),ct=n.createTexture();n.bindTexture(N,ct),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Et=0;Et<Z;Et++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,ut,0,n.RGBA,n.UNSIGNED_BYTE,ot):n.texImage2D(j+Et,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ot);return ct}let vt={};vt[n.TEXTURE_2D]=at(n.TEXTURE_2D,n.TEXTURE_2D,1),vt[n.TEXTURE_CUBE_MAP]=at(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[n.TEXTURE_2D_ARRAY]=at(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),vt[n.TEXTURE_3D]=at(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),mt(n.DEPTH_TEST),o.setFunc(Ts),je(!1),fe(gc),mt(n.CULL_FACE),Oe(Ki);function mt(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function Ft(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Ae(N,j){return f[N]!==j?(n.bindFramebuffer(N,j),f[N]=j,N===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=j),N===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=j),!0):!1}function It(N,j){let Z=A,ut=!1;if(N){Z=p.get(j),Z===void 0&&(Z=[],p.set(j,Z));let ot=N.textures;if(Z.length!==ot.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let ct=0,Et=ot.length;ct<Et;ct++)Z[ct]=n.COLOR_ATTACHMENT0+ct;Z.length=ot.length,ut=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,ut=!0);ut&&n.drawBuffers(Z)}function Kt(N){return g!==N?(n.useProgram(N),g=N,!0):!1}let ne={[ji]:n.FUNC_ADD,[Fu]:n.FUNC_SUBTRACT,[zu]:n.FUNC_REVERSE_SUBTRACT};ne[ku]=n.MIN,ne[Gu]=n.MAX;let Ht={[Vu]:n.ZERO,[Hu]:n.ONE,[Wu]:n.SRC_COLOR,[yc]:n.SRC_ALPHA,[Ju]:n.SRC_ALPHA_SATURATE,[Qu]:n.DST_COLOR,[Yu]:n.DST_ALPHA,[Xu]:n.ONE_MINUS_SRC_COLOR,[Mc]:n.ONE_MINUS_SRC_ALPHA,[Zu]:n.ONE_MINUS_DST_COLOR,[qu]:n.ONE_MINUS_DST_ALPHA,[$u]:n.CONSTANT_COLOR,[Ku]:n.ONE_MINUS_CONSTANT_COLOR,[ju]:n.CONSTANT_ALPHA,[tf]:n.ONE_MINUS_CONSTANT_ALPHA};function Oe(N,j,Z,ut,ot,ct,Et,kt,rt,Rt){if(N===Ki){d===!0&&(Ft(n.BLEND),d=!1);return}if(d===!1&&(mt(n.BLEND),d=!0),N!==Uu){if(N!==m||Rt!==T){if((v!==ji||S!==ji)&&(n.blendEquation(n.FUNC_ADD),v=ji,S=ji),Rt)switch(N){case Ns:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xc:n.blendFunc(n.ONE,n.ONE);break;case _c:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case vc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Bt("WebGLState: Invalid blending: ",N);break}else switch(N){case Ns:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case _c:Bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vc:Bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Bt("WebGLState: Invalid blending: ",N);break}M=null,_=null,y=null,x=null,b.set(0,0,0),C=0,m=N,T=Rt}return}ot=ot||j,ct=ct||Z,Et=Et||ut,(j!==v||ot!==S)&&(n.blendEquationSeparate(ne[j],ne[ot]),v=j,S=ot),(Z!==M||ut!==_||ct!==y||Et!==x)&&(n.blendFuncSeparate(Ht[Z],Ht[ut],Ht[ct],Ht[Et]),M=Z,_=ut,y=ct,x=Et),(kt.equals(b)===!1||rt!==C)&&(n.blendColor(kt.r,kt.g,kt.b,rt),b.copy(kt),C=rt),m=N,T=!1}function ve(N,j){N.side===yn?Ft(n.CULL_FACE):mt(n.CULL_FACE);let Z=N.side===Fe;j&&(Z=!Z),je(Z),N.blending===Ns&&N.transparent===!1?Oe(Ki):Oe(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let ut=N.stencilWrite;a.setTest(ut),ut&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Re(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?mt(n.SAMPLE_ALPHA_TO_COVERAGE):Ft(n.SAMPLE_ALPHA_TO_COVERAGE)}function je(N){R!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),R=N)}function fe(N){N!==Bu?(mt(n.CULL_FACE),N!==I&&(N===gc?n.cullFace(n.BACK):N===Nu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ft(n.CULL_FACE),I=N}function Vn(N){N!==U&&(H&&n.lineWidth(N),U=N)}function Re(N,j,Z){N?(mt(n.POLYGON_OFFSET_FILL),(L!==j||G!==Z)&&(L=j,G=Z,o.getReversed()&&(j=-j,Z=-Z),n.polygonOffset(j,Z))):Ft(n.POLYGON_OFFSET_FILL)}function dn(N){N?mt(n.SCISSOR_TEST):Ft(n.SCISSOR_TEST)}function pn(N){N===void 0&&(N=n.TEXTURE0+q-1),B!==N&&(n.activeTexture(N),B=N)}function mn(N,j,Z){Z===void 0&&(B===null?Z=n.TEXTURE0+q-1:Z=B);let ut=k[Z];ut===void 0&&(ut={type:void 0,texture:void 0},k[Z]=ut),(ut.type!==N||ut.texture!==j)&&(B!==Z&&(n.activeTexture(Z),B=Z),n.bindTexture(N,j||vt[N]),ut.type=N,ut.texture=j)}function F(){let N=k[B];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function An(){try{n.compressedTexImage2D(...arguments)}catch(N){Bt("WebGLState:",N)}}function ce(){try{n.compressedTexImage3D(...arguments)}catch(N){Bt("WebGLState:",N)}}function he(){try{n.texSubImage2D(...arguments)}catch(N){Bt("WebGLState:",N)}}function At(){try{n.texSubImage3D(...arguments)}catch(N){Bt("WebGLState:",N)}}function ye(){try{n.compressedTexSubImage2D(...arguments)}catch(N){Bt("WebGLState:",N)}}function Dt(){try{n.compressedTexSubImage3D(...arguments)}catch(N){Bt("WebGLState:",N)}}function Nt(){try{n.texStorage2D(...arguments)}catch(N){Bt("WebGLState:",N)}}function D(){try{n.texStorage3D(...arguments)}catch(N){Bt("WebGLState:",N)}}function w(){try{n.texImage2D(...arguments)}catch(N){Bt("WebGLState:",N)}}function W(){try{n.texImage3D(...arguments)}catch(N){Bt("WebGLState:",N)}}function st(N){return u[N]!==void 0?u[N]:n.getParameter(N)}function et(N,j){u[N]!==j&&(n.pixelStorei(N,j),u[N]=j)}function lt(N){Y.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Y.copy(N))}function dt(N){it.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),it.copy(N))}function J(N,j){let Z=c.get(j);Z===void 0&&(Z=new WeakMap,c.set(j,Z));let ut=Z.get(N);ut===void 0&&(ut=n.getUniformBlockIndex(j,N.name),n.uniformBlockBinding(j,ut,ut),Z.set(N,ut))}function K(N,j,Z){let ot=c.get(j).get(N);l[ot]!==Z&&(n.bindBufferBase(n.UNIFORM_BUFFER,ot,Z),l[ot]=Z)}function ht(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},B=null,k={},f={},l={},p=new WeakMap,A=[],g=null,d=!1,m=null,v=null,M=null,_=null,S=null,y=null,x=null,b=new Ct(0,0,0),C=0,T=!1,R=null,I=null,U=null,L=null,G=null,Y.set(0,0,n.canvas.width,n.canvas.height),it.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:mt,disable:Ft,bindFramebuffer:Ae,drawBuffers:It,useProgram:Kt,setBlending:Oe,setMaterial:ve,setFlipSided:je,setCullFace:fe,setLineWidth:Vn,setPolygonOffset:Re,setScissorTest:dn,activeTexture:pn,bindTexture:mn,unbindTexture:F,compressedTexImage2D:An,compressedTexImage3D:ce,texImage2D:w,texImage3D:W,pixelStorei:et,getParameter:st,updateUBOMapping:J,uniformBlockBinding:K,texStorage2D:Nt,texStorage3D:D,texSubImage2D:he,texSubImage3D:At,compressedTexSubImage2D:ye,compressedTexSubImage3D:Dt,scissor:lt,viewport:dt,reset:ht}}function ex(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qt,h=new WeakMap,u=new Set,f,p=new WeakMap,A=new Set,g=new FinalizationRegistry(D=>A.delete(D)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,w){return d?new OffscreenCanvas(D,w):fr("canvas")}function v(D,w,W){let st=1,et=Nt(D);if((et.width>W||et.height>W)&&(st=W/Math.max(et.width,et.height)),st<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let lt=Math.floor(st*et.width),dt=Math.floor(st*et.height);f===void 0&&(f=m(lt,dt));let J=w?m(lt,dt):f;return J.width=lt,J.height=dt,J.getContext("2d").drawImage(D,0,0,lt,dt),Pt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+lt+"x"+dt+")."),J}else return"data"in D&&Pt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),D;return D}function M(D){return D.generateMipmaps}function _(D){n.generateMipmap(D)}function S(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(D,w,W,st,et,lt=!1){if(D!==null){if(n[D]!==void 0)return n[D];Pt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let dt;st&&(dt=t.get("EXT_texture_norm16"),dt||Pt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=w;if(w===n.RED&&(W===n.FLOAT&&(J=n.R32F),W===n.HALF_FLOAT&&(J=n.R16F),W===n.UNSIGNED_BYTE&&(J=n.R8),W===n.UNSIGNED_SHORT&&dt&&(J=dt.R16_EXT),W===n.SHORT&&dt&&(J=dt.R16_SNORM_EXT)),w===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(J=n.R8UI),W===n.UNSIGNED_SHORT&&(J=n.R16UI),W===n.UNSIGNED_INT&&(J=n.R32UI),W===n.BYTE&&(J=n.R8I),W===n.SHORT&&(J=n.R16I),W===n.INT&&(J=n.R32I)),w===n.RG&&(W===n.FLOAT&&(J=n.RG32F),W===n.HALF_FLOAT&&(J=n.RG16F),W===n.UNSIGNED_BYTE&&(J=n.RG8),W===n.UNSIGNED_SHORT&&dt&&(J=dt.RG16_EXT),W===n.SHORT&&dt&&(J=dt.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(J=n.RG8UI),W===n.UNSIGNED_SHORT&&(J=n.RG16UI),W===n.UNSIGNED_INT&&(J=n.RG32UI),W===n.BYTE&&(J=n.RG8I),W===n.SHORT&&(J=n.RG16I),W===n.INT&&(J=n.RG32I)),w===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(J=n.RGB8UI),W===n.UNSIGNED_SHORT&&(J=n.RGB16UI),W===n.UNSIGNED_INT&&(J=n.RGB32UI),W===n.BYTE&&(J=n.RGB8I),W===n.SHORT&&(J=n.RGB16I),W===n.INT&&(J=n.RGB32I)),w===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),W===n.UNSIGNED_INT&&(J=n.RGBA32UI),W===n.BYTE&&(J=n.RGBA8I),W===n.SHORT&&(J=n.RGBA16I),W===n.INT&&(J=n.RGBA32I)),w===n.RGB&&(W===n.UNSIGNED_SHORT&&dt&&(J=dt.RGB16_EXT),W===n.SHORT&&dt&&(J=dt.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),w===n.RGBA){let K=lt?hr:Yt.getTransfer(et);W===n.FLOAT&&(J=n.RGBA32F),W===n.HALF_FLOAT&&(J=n.RGBA16F),W===n.UNSIGNED_BYTE&&(J=K===Jt?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&dt&&(J=dt.RGBA16_EXT),W===n.SHORT&&dt&&(J=dt.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function x(D,w){let W;return D?w===null||w===cn||w===es?W=n.DEPTH24_STENCIL8:w===Mn?W=n.DEPTH32F_STENCIL8:w===Us&&(W=n.DEPTH24_STENCIL8,Pt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===cn||w===es?W=n.DEPTH_COMPONENT24:w===Mn?W=n.DEPTH_COMPONENT32F:w===Us&&(W=n.DEPTH_COMPONENT16),W}function b(D,w){return M(D)===!0||D.isFramebufferTexture&&D.minFilter!==me&&D.minFilter!==Me?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function C(D){let w=new WeakRef(D);i.get(D).__ref=w,A.add(w),g.register(D,w,w)}function T(D){let w=i.get(D).__ref;w!==void 0&&(A.delete(w),g.unregister(w))}function R(D){U(D.target)}function I(D){L(D.target)}function U(D){D.removeEventListener("dispose",R),T(D),q(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function L(D){D.removeEventListener("dispose",I),T(D),nt(D)}function G(){for(let D of A){let w=D.deref();w!==void 0&&(w.isRenderTarget===!0?L(w):U(w))}A.clear(),u.clear()}function q(D){let w=i.get(D);if(w.__webglInit===void 0)return;let W=D.source,st=p.get(W);if(st){let et=st[w.__cacheKey];et.usedTimes--,et.usedTimes===0&&H(D),Object.keys(st).length===0&&p.delete(W)}i.remove(D)}function H(D){let w=i.get(D);n.deleteTexture(w.__webglTexture);let W=D.source,st=p.get(W);delete st[w.__cacheKey],o.memory.textures--}function nt(D){let w=i.get(D);w.__depthDisposeCallback&&w.__depthDisposeCallback();let W=D.depthTexture;if(W&&W.renderTarget===D&&U(W),D.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(w.__webglFramebuffer[et]))for(let lt=0;lt<w.__webglFramebuffer[et].length;lt++)n.deleteFramebuffer(w.__webglFramebuffer[et][lt]);else n.deleteFramebuffer(w.__webglFramebuffer[et]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[et])}else{if(Array.isArray(w.__webglFramebuffer))for(let et=0;et<w.__webglFramebuffer.length;et++)n.deleteFramebuffer(w.__webglFramebuffer[et]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let et=0;et<w.__webglColorRenderbuffer.length;et++)w.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[et]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let st=D.textures;for(let et=0,lt=st.length;et<lt;et++){let dt=i.get(st[et]);dt.__webglTexture&&(n.deleteTexture(dt.__webglTexture),o.memory.textures--),i.remove(st[et])}i.remove(D)}let P=0;function B(){P=0}function k(){return P}function $(D){P=D}function tt(){let D=P;return D>=s.maxTextures&&Pt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),P+=1,D}function Y(D){let w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.mipmapsAutoUpdate),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function it(D,w){let W=i.get(D);if(D.isVideoTexture&&ye(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&W.__version!==D.version){let st=D.image;if(st===null)Pt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Pt("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(W,D,w);return}}else D.isExternalTexture&&(W.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+w)}function at(D,w){let W=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){ve(W,D,w);return}else D.isExternalTexture&&(W.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+w)}function vt(D,w){let W=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){ve(W,D,w);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+w)}function mt(D,w){let W=i.get(D);if(D.version>0&&W.__version!==D.version){je(W,D,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+w)}let Ft={[vn]:n.REPEAT,[xn]:n.CLAMP_TO_EDGE,[Uo]:n.MIRRORED_REPEAT},Ae={[me]:n.NEAREST,[sf]:n.NEAREST_MIPMAP_NEAREST,[Er]:n.NEAREST_MIPMAP_LINEAR,[Me]:n.LINEAR,[ha]:n.LINEAR_MIPMAP_NEAREST,[$e]:n.LINEAR_MIPMAP_LINEAR},It={[lf]:n.NEVER,[Gc]:n.ALWAYS,[cf]:n.LESS,[zc]:n.LEQUAL,[hf]:n.EQUAL,[kc]:n.GEQUAL,[uf]:n.GREATER,[ff]:n.NOTEQUAL};function Kt(D,w){if(w.type===Mn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Me||w.magFilter===ha||w.magFilter===Er||w.magFilter===$e||w.minFilter===Me||w.minFilter===ha||w.minFilter===Er||w.minFilter===$e)&&Pt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,Ft[w.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,Ft[w.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,Ft[w.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,Ae[w.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,Ae[w.minFilter]),w.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,It[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===me||w.minFilter!==Er&&w.minFilter!==$e||w.type===Mn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function ne(D,w){let W=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",R),C(w));let st=w.source,et=p.get(st);et===void 0&&(et={},p.set(st,et));let lt=Y(w);if(lt!==D.__cacheKey){et[lt]===void 0&&(et[lt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,W=!0),et[lt].usedTimes++;let dt=et[D.__cacheKey];dt!==void 0&&(et[D.__cacheKey].usedTimes--,dt.usedTimes===0&&H(w)),D.__cacheKey=lt,D.__webglTexture=et[lt].texture}return W}function Ht(D,w,W){return Math.floor(Math.floor(D/W)/w)}function Oe(D,w,W,st){let lt=D.updateRanges;if(lt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,W,st,w.data);else{lt.sort((N,j)=>N.start-j.start);let dt=0;for(let N=1;N<lt.length;N++){let j=lt[dt],Z=lt[N],ut=j.start+j.count,ot=Ht(Z.start,w.width,4),ct=Ht(j.start,w.width,4);Z.start<=ut+1&&ot===ct&&Ht(Z.start+Z.count-1,w.width,4)===ot?j.count=Math.max(j.count,Z.start+Z.count-j.start):(++dt,lt[dt]=Z)}lt.length=dt+1;let J=e.getParameter(n.UNPACK_ROW_LENGTH),K=e.getParameter(n.UNPACK_SKIP_PIXELS),ht=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let N=0,j=lt.length;N<j;N++){let Z=lt[N],ut=Math.floor(Z.start/4),ot=Math.ceil(Z.count/4),ct=ut%w.width,Et=Math.floor(ut/w.width),kt=ot,rt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(n.UNPACK_SKIP_ROWS,Et),e.texSubImage2D(n.TEXTURE_2D,0,ct,Et,kt,rt,W,st,w.data)}D.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,J),e.pixelStorei(n.UNPACK_SKIP_PIXELS,K),e.pixelStorei(n.UNPACK_SKIP_ROWS,ht)}}function ve(D,w,W){let st=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(st=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(st=n.TEXTURE_3D);let et=ne(D,w),lt=w.source;e.bindTexture(st,D.__webglTexture,n.TEXTURE0+W);let dt=i.get(lt);if(lt.version!==dt.__version||et===!0){if(e.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let rt=Yt.getPrimaries(Yt.workingColorSpace),Rt=w.colorSpace===On?null:Yt.getPrimaries(w.colorSpace),zt=w.colorSpace===On||rt===Rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt)}e.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let K=v(w.image,!1,s.maxTextureSize);K=Dt(w,K);let ht=r.convert(w.format,w.colorSpace),N=r.convert(w.type),j=y(w.internalFormat,ht,N,w.normalized,w.colorSpace,w.isVideoTexture);Kt(st,w);let Z,ut=w.mipmaps,ot=w.isVideoTexture!==!0,ct=dt.__version===void 0||et===!0,Et=lt.dataReady,kt=b(w,K);if(w.isDepthTexture)j=x(w.format===gi,w.type),ct&&(ot?e.texStorage2D(n.TEXTURE_2D,1,j,K.width,K.height):e.texImage2D(n.TEXTURE_2D,0,j,K.width,K.height,0,ht,N,null));else if(w.isDataTexture)if(ut.length>0){ot&&ct&&e.texStorage2D(n.TEXTURE_2D,kt,j,ut[0].width,ut[0].height);for(let rt=0,Rt=ut.length;rt<Rt;rt++)Z=ut[rt],ot?Et&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,Z.width,Z.height,ht,N,Z.data):e.texImage2D(n.TEXTURE_2D,rt,j,Z.width,Z.height,0,ht,N,Z.data);w.generateMipmaps=!1}else ot?(ct&&e.texStorage2D(n.TEXTURE_2D,kt,j,K.width,K.height),Et&&Oe(w,K,ht,N)):e.texImage2D(n.TEXTURE_2D,0,j,K.width,K.height,0,ht,N,K.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ot&&ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,kt,j,ut[0].width,ut[0].height,K.depth);for(let rt=0,Rt=ut.length;rt<Rt;rt++)if(Z=ut[rt],w.format!==Nn)if(ht!==null)if(ot){if(Et)if(w.layerUpdates.size>0){let zt=Jc(Z.width,Z.height,w.format,w.type);for(let gt of w.layerUpdates){let jt=Z.data.subarray(gt*zt/Z.data.BYTES_PER_ELEMENT,(gt+1)*zt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,gt,Z.width,Z.height,1,ht,jt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,Z.width,Z.height,K.depth,ht,Z.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,rt,j,Z.width,Z.height,K.depth,0,Z.data,0,0);else Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?Et&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,Z.width,Z.height,K.depth,ht,N,Z.data):e.texImage3D(n.TEXTURE_2D_ARRAY,rt,j,Z.width,Z.height,K.depth,0,ht,N,Z.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ot&&ct&&e.texStorage2D(n.TEXTURE_2D,kt,j,ut[0].width,ut[0].height);for(let rt=0,Rt=ut.length;rt<Rt;rt++)Z=ut[rt],w.format!==Nn?ht!==null?ot?Et&&e.compressedTexSubImage2D(n.TEXTURE_2D,rt,0,0,Z.width,Z.height,ht,Z.data):e.compressedTexImage2D(n.TEXTURE_2D,rt,j,Z.width,Z.height,0,Z.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?Et&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,Z.width,Z.height,ht,N,Z.data):e.texImage2D(n.TEXTURE_2D,rt,j,Z.width,Z.height,0,ht,N,Z.data)}else if(w.isDataArrayTexture)if(ot){if(ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,kt,j,K.width,K.height,K.depth),Et)if(w.layerUpdates.size>0){let rt=Jc(K.width,K.height,w.format,w.type);for(let Rt of w.layerUpdates){let zt=K.data.subarray(Rt*rt/K.data.BYTES_PER_ELEMENT,(Rt+1)*rt/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Rt,K.width,K.height,1,ht,N,zt)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ht,N,K.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,j,K.width,K.height,K.depth,0,ht,N,K.data);else if(w.isData3DTexture)ot?(ct&&e.texStorage3D(n.TEXTURE_3D,kt,j,K.width,K.height,K.depth),Et&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ht,N,K.data)):e.texImage3D(n.TEXTURE_3D,0,j,K.width,K.height,K.depth,0,ht,N,K.data);else if(w.isFramebufferTexture){if(ct)if(ot)e.texStorage2D(n.TEXTURE_2D,kt,j,K.width,K.height);else{let rt=K.width,Rt=K.height;for(let zt=0;zt<kt;zt++)e.texImage2D(n.TEXTURE_2D,zt,j,rt,Rt,0,ht,N,null),rt>>=1,Rt>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in n){let rt=n.canvas;if(rt.hasAttribute("layoutsubtree")||rt.setAttribute("layoutsubtree","true"),K.parentNode!==rt){rt.appendChild(K),u.add(w),rt.onpaint=Rt=>{let zt=Rt.changedElements;for(let gt of u)zt.includes(gt.image)&&(gt.needsUpdate=!0)},rt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,K);else{let zt=n.RGBA,gt=n.RGBA,jt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,zt,gt,jt,K)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ut.length>0){if(ot&&ct){let rt=Nt(ut[0]);e.texStorage2D(n.TEXTURE_2D,kt,j,rt.width,rt.height)}for(let rt=0,Rt=ut.length;rt<Rt;rt++)Z=ut[rt],ot?Et&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,ht,N,Z):e.texImage2D(n.TEXTURE_2D,rt,j,ht,N,Z);w.generateMipmaps=!1}else if(ot){if(ct){let rt=Nt(K);e.texStorage2D(n.TEXTURE_2D,kt,j,rt.width,rt.height)}Et&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ht,N,K)}else e.texImage2D(n.TEXTURE_2D,0,j,ht,N,K);M(w)&&w.mipmapsAutoUpdate===!0&&_(st),dt.__version=lt.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function je(D,w,W){if(w.image.length!==6)return;let st=ne(D,w),et=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+W);let lt=i.get(et);if(et.version!==lt.__version||st===!0){e.activeTexture(n.TEXTURE0+W);let dt=Yt.getPrimaries(Yt.workingColorSpace),J=w.colorSpace===On?null:Yt.getPrimaries(w.colorSpace),K=w.colorSpace===On||dt===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ht=w.isCompressedTexture||w.image[0].isCompressedTexture,N=w.image[0]&&w.image[0].isDataTexture,j=[];for(let gt=0;gt<6;gt++)!ht&&!N?j[gt]=v(w.image[gt],!0,s.maxCubemapSize):j[gt]=N?w.image[gt].image:w.image[gt],j[gt]=Dt(w,j[gt]);let Z=j[0],ut=r.convert(w.format,w.colorSpace),ot=r.convert(w.type),ct=y(w.internalFormat,ut,ot,w.normalized,w.colorSpace),Et=w.isVideoTexture!==!0,kt=lt.__version===void 0||st===!0,rt=et.dataReady,Rt=b(w,Z);Kt(n.TEXTURE_CUBE_MAP,w);let zt;if(w.isDepthTexture){if(ct=x(w.format===gi,w.type),kt)if(Et)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,ct,Z.width,Z.height);else for(let gt=0;gt<6;gt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ct,Z.width,Z.height,0,ut,ot,null)}else if(ht){Et&&kt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Rt,ct,Z.width,Z.height);for(let gt=0;gt<6;gt++){zt=j[gt].mipmaps;for(let jt=0;jt<zt.length;jt++){let Pe=zt[jt];w.format!==Nn?ut!==null?Et?rt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,jt,0,0,Pe.width,Pe.height,ut,Pe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,jt,ct,Pe.width,Pe.height,0,Pe.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Et?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,jt,0,0,Pe.width,Pe.height,ut,ot,Pe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,jt,ct,Pe.width,Pe.height,0,ut,ot,Pe.data)}}}else{if(zt=w.mipmaps,Et&&kt){zt.length>0&&Rt++;let gt=Nt(j[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Rt,ct,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(N){Et?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,j[gt].width,j[gt].height,ut,ot,j[gt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ct,j[gt].width,j[gt].height,0,ut,ot,j[gt].data);for(let jt=0;jt<zt.length;jt++){let Mi=zt[jt].image[gt].image;Et?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,jt+1,0,0,Mi.width,Mi.height,ut,ot,Mi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,jt+1,ct,Mi.width,Mi.height,0,ut,ot,Mi.data)}}else{Et?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,ut,ot,j[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ct,ut,ot,j[gt]);for(let jt=0;jt<zt.length;jt++){let Pe=zt[jt];Et?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,jt+1,0,0,ut,ot,Pe.image[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,jt+1,ct,ut,ot,Pe.image[gt])}}}M(w)&&w.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),lt.__version=et.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function fe(D,w,W,st,et,lt){let dt=r.convert(W.format,W.colorSpace),J=r.convert(W.type),K=y(W.internalFormat,dt,J,W.normalized,W.colorSpace),ht=i.get(w),N=i.get(W);if(N.__renderTarget=w,!ht.__hasExternalTextures){let j=Math.max(1,w.width>>lt),Z=Math.max(1,w.height>>lt);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,lt,K,j,Z,w.depth,0,dt,J,null):e.texImage2D(et,lt,K,j,Z,0,dt,J,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),At(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,et,N.__webglTexture,0,he(w)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,st,et,N.__webglTexture,lt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Vn(D,w,W){if(n.bindRenderbuffer(n.RENDERBUFFER,D),w.depthBuffer){let st=w.depthTexture,et=st&&st.isDepthTexture?st.type:null,lt=x(w.stencilBuffer,et),dt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;At(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,he(w),lt,w.width,w.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,he(w),lt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,lt,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,D)}else{let st=w.textures;for(let et=0;et<st.length;et++){let lt=st[et],dt=r.convert(lt.format,lt.colorSpace),J=r.convert(lt.type),K=y(lt.internalFormat,dt,J,lt.normalized,lt.colorSpace);At(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,he(w),K,w.width,w.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,he(w),K,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,K,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Re(D,w,W){let st=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=i.get(w.depthTexture);et.__renderTarget=w;let lt=st?w.depthTexture.image[0]:w.depthTexture.image;(!et.__webglTexture||lt.width!==w.width||lt.height!==w.height)&&(lt.width=w.width,lt.height=w.height,w.depthTexture.needsUpdate=!0),st?mt(w.depthTexture,0):it(w.depthTexture,0);let dt=et.__webglTexture,J=he(w),K=st?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,ht=w.depthTexture.format===gi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===di)At(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,K,dt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ht,K,dt,0);else if(w.depthTexture.format===gi)At(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,K,dt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ht,K,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dn(D){let w=i.get(D),W=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){let st=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),st){let et=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,st.removeEventListener("dispose",et)};st.addEventListener("dispose",et),w.__depthDisposeCallback=et}w.__boundDepthTexture=st}if(D.depthTexture&&!w.__autoAllocateDepthBuffer)if(W)for(let st=0;st<6;st++)Re(w.__webglFramebuffer[st],D,st);else D.texture.mipmaps.length>0?Re(w.__webglFramebuffer[0],D,0):Re(w.__webglFramebuffer,D,0);else if(W){w.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[st]),w.__webglDepthbuffer[st]===void 0)w.__webglDepthbuffer[st]=n.createRenderbuffer(),Vn(w.__webglDepthbuffer[st],D,!1);else{let et=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=w.__webglDepthbuffer[st];n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,lt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Vn(w.__webglDepthbuffer,D,!1);else{let et=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,lt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function pn(D,w,W){let st=i.get(D);w!==void 0&&fe(st.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&dn(D)}function mn(D){let w=D.texture,W=i.get(D),st=i.get(w);D.addEventListener("dispose",I),C(D);let et=D.textures,lt=D.isWebGLCubeRenderTarget===!0,dt=et.length>1;if(dt||(st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture()),st.__version=w.version,o.memory.textures++),lt){W.__webglFramebuffer=[];for(let J=0;J<6;J++)if(w.mipmaps.length>0){W.__webglFramebuffer[J]=[];for(let K=0;K<w.mipmaps.length;K++)W.__webglFramebuffer[J][K]=n.createFramebuffer()}else W.__webglFramebuffer[J]=n.createFramebuffer()}else{if(w.mipmaps.length>0){W.__webglFramebuffer=[];for(let J=0;J<w.mipmaps.length;J++)W.__webglFramebuffer[J]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(dt)for(let J=0,K=et.length;J<K;J++){let ht=i.get(et[J]);ht.__webglTexture===void 0&&(ht.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&At(D)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let J=0;J<et.length;J++){let K=et[J];W.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[J]);let ht=r.convert(K.format,K.colorSpace),N=r.convert(K.type),j=y(K.internalFormat,ht,N,K.normalized,K.colorSpace,D.isXRRenderTarget===!0),Z=he(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,j,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,W.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),Vn(W.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(lt){e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture),Kt(n.TEXTURE_CUBE_MAP,w);for(let J=0;J<6;J++)if(w.mipmaps.length>0)for(let K=0;K<w.mipmaps.length;K++)fe(W.__webglFramebuffer[J][K],D,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else fe(W.__webglFramebuffer[J],D,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);M(w)?_(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let J=0,K=et.length;J<K;J++){let ht=et[J],N=i.get(ht),j=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(j=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(j,N.__webglTexture),Kt(j,ht),fe(W.__webglFramebuffer,D,ht,n.COLOR_ATTACHMENT0+J,j,0),M(ht)&&_(j)}e.unbindTexture()}else{let J=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(J=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(J,st.__webglTexture),Kt(J,w),w.mipmaps.length>0)for(let K=0;K<w.mipmaps.length;K++)fe(W.__webglFramebuffer[K],D,w,n.COLOR_ATTACHMENT0,J,K);else fe(W.__webglFramebuffer,D,w,n.COLOR_ATTACHMENT0,J,0);M(w)?_(J):w.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&dn(D)}function F(D){let w=D.textures;for(let W=0,st=w.length;W<st;W++){let et=w[W];if(M(et)&&et.mipmapsAutoUpdate===!0){let lt=S(D),dt=i.get(et).__webglTexture;e.bindTexture(lt,dt),_(lt),e.unbindTexture()}}}let An=[];function ce(D){if(D.samples>0){if(At(D)===!1){let w=D.textures,W=D.width,st=D.height,et=n.COLOR_BUFFER_BIT,lt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=i.get(D),J=w.length>1;if(J)for(let ht=0;ht<w.length;ht++)e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ht=0;ht<w.length;ht++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,dt.__webglColorRenderbuffer[ht]);let N=i.get(w[ht]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,N,0)}n.blitFramebuffer(0,0,W,st,0,0,W,st,et,n.NEAREST),l===!0&&(An.length=0,An.push(n.COLOR_ATTACHMENT0+ht),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&An.push(lt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,An))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let ht=0;ht<w.length;ht++){e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,dt.__webglColorRenderbuffer[ht]);let N=i.get(w[ht]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,N,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let w=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function he(D){return Math.min(s.maxSamples,D.samples)}function At(D){let w=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ye(D){let w=o.render.frame;h.get(D)!==w&&(h.set(D,w),D.update())}function Dt(D,w){let W=D.colorSpace,st=D.format,et=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||W!==cr&&W!==On&&(Yt.getTransfer(W)===Jt?(st!==Nn||et!==Ke)&&Pt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Bt("WebGLTextures: Unsupported texture color space:",W)),w}function Nt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=tt,this.resetTextureUnits=B,this.getTextureUnits=k,this.setTextureUnits=$,this.setTexture2D=it,this.setTexture2DArray=at,this.setTexture3D=vt,this.setTextureCube=mt,this.rebindTextures=pn,this.setupRenderTarget=mn,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=dn,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=At,this.dispose=G}function nx(n,t){function e(i,s=On){let r,o=Yt.getTransfer(s);if(i===Ke)return n.UNSIGNED_BYTE;if(i===fa)return n.UNSIGNED_SHORT_4_4_4_4;if(i===da)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Bc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Nc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ic)return n.BYTE;if(i===Lc)return n.SHORT;if(i===Us)return n.UNSIGNED_SHORT;if(i===ua)return n.INT;if(i===cn)return n.UNSIGNED_INT;if(i===Mn)return n.FLOAT;if(i===hn)return n.HALF_FLOAT;if(i===Oc)return n.ALPHA;if(i===Uc)return n.RGB;if(i===Nn)return n.RGBA;if(i===di)return n.DEPTH_COMPONENT;if(i===gi)return n.DEPTH_STENCIL;if(i===Fs)return n.RED;if(i===pa)return n.RED_INTEGER;if(i===Zn)return n.RG;if(i===ma)return n.RG_INTEGER;if(i===Aa)return n.RGBA_INTEGER;if(i===Cr||i===Rr||i===Pr||i===Dr)if(o===Jt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Cr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Cr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Rr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Pr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Dr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ga||i===xa||i===_a||i===va)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ga)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_a)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===va)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ya||i===Ma||i===Sa||i===ba||i===wa||i===Ir||i===Ta)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ya||i===Ma)return o===Jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Sa)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ba)return r.COMPRESSED_R11_EAC;if(i===wa)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ir)return r.COMPRESSED_RG11_EAC;if(i===Ta)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ea||i===Ca||i===Ra||i===Pa||i===Da||i===Ia||i===La||i===Ba||i===Na||i===Oa||i===Ua||i===Fa||i===za||i===ka)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ea)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ca)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ra)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Pa)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Da)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ia)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===La)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ba)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Na)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Oa)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ua)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fa)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===za)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ka)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ga||i===Va||i===Ha)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ga)return o===Jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Va)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ha)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Wa||i===Xa||i===Lr||i===Ya)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Wa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Xa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Lr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ya)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===es?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var ix=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sx=`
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

}`,rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Sr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Je({vertexShader:ix,fragmentShader:sx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ne(new mi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},oh=class extends Wn{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,A=null,g=typeof XRWebGLBinding<"u",d=new rh,m={},v=e.getContextAttributes(),M=null,_=null,S=[],y=[],x=new qt,b=null,C=null,T=new on;T.viewport=new re;let R=new on;R.viewport=new re;let I=[T,R],U=new aa,L=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let it=S[Y];return it===void 0&&(it=new Ps,S[Y]=it),it.getTargetRaySpace()},this.getControllerGrip=function(Y){let it=S[Y];return it===void 0&&(it=new Ps,S[Y]=it),it.getGripSpace()},this.getHand=function(Y){let it=S[Y];return it===void 0&&(it=new Ps,S[Y]=it),it.getHandSpace()};function q(Y){let it=y.indexOf(Y.inputSource);if(it===-1)return;let at=S[it];at!==void 0&&(at.update(Y.inputSource,Y.frame,c||o),at.dispatchEvent({type:Y.type,data:Y.inputSource}))}function H(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",nt);for(let Y=0;Y<S.length;Y++){let it=y[Y];it!==null&&(y[Y]=null,S[Y].disconnect(it))}L=null,G=null,d.reset();for(let Y in m)delete m[Y];if(t.setRenderTarget(M),p=null,f=null,u=null,s=null,_=null,tt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),C!==null){let Y=C.camera;Y.fov=C.fov,Y.zoom=C.zoom,Y.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&Pt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&Pt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return A},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",H),s.addEventListener("inputsourceschange",nt),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,vt=null,mt=null;v.depth&&(mt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=v.stencil?gi:di,vt=v.stencil?es:cn);let Ft={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ft),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new _e(f.textureWidth,f.textureHeight,{format:Nn,type:Ke,depthTexture:new Bn(f.textureWidth,f.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let at={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new _e(p.framebufferWidth,p.framebufferHeight,{format:Nn,type:Ke,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),tt.setContext(s),tt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function nt(Y){for(let it=0;it<Y.removed.length;it++){let at=Y.removed[it],vt=y.indexOf(at);vt>=0&&(y[vt]=null,S[vt].disconnect(at))}for(let it=0;it<Y.added.length;it++){let at=Y.added[it],vt=y.indexOf(at);if(vt===-1){for(let Ft=0;Ft<S.length;Ft++)if(Ft>=y.length){y.push(at),vt=Ft;break}else if(y[Ft]===null){y[Ft]=at,vt=Ft;break}if(vt===-1)break}let mt=S[vt];mt&&mt.connect(at)}}function P(Y,it){it===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(it.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let it=Y.near,at=Y.far;d.texture!==null&&(d.depthNear>0&&(it=d.depthNear),d.depthFar>0&&(at=d.depthFar)),U.near=R.near=T.near=it,U.far=R.far=T.far=at,(L!==U.near||G!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),L=U.near,G=U.far),U.layers.mask=Y.layers.mask|6,T.layers.mask=U.layers.mask&-5,R.layers.mask=U.layers.mask&-3;let vt=Y.parent,mt=U.cameras;P(U,vt);for(let Ft=0;Ft<mt.length;Ft++)P(mt[Ft],vt);U.projectionMatrix.copy(T.projectionMatrix),U.projectionMatrixInverse.copy(T.projectionMatrixInverse),C===null&&Y.isPerspectiveCamera&&(C={camera:Y,fov:Y.fov,zoom:Y.zoom}),B(Y,U,vt)};function B(Y,it,at){at===null?Y.matrix.copy(it.matrixWorld):(Y.matrix.copy(at.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(it.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(it.projectionMatrix),Y.projectionMatrixInverse.copy(it.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Cs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(U)},this.getCameraTexture=function(Y){return m[Y]};let k=null;function $(Y,it){if(h=it.getViewerPose(c||o),A=it,h!==null){let at=h.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let vt=!1;at.length!==U.cameras.length&&(U.cameras.length=0,vt=!0);for(let It=0;It<at.length;It++){let Kt=at[It],ne=null;if(p!==null)ne=p.getViewport(Kt);else{let Oe=u.getViewSubImage(f,Kt);ne=Oe.viewport,It===0&&(t.setRenderTargetTextures(_,Oe.colorTexture,Oe.depthStencilTexture),t.setRenderTarget(_))}let Ht=I[It];Ht===void 0&&(Ht=new on,Ht.layers.enable(It),Ht.viewport=new re,I[It]=Ht),Ht.matrix.fromArray(Kt.transform.matrix),Ht.matrix.decompose(Ht.position,Ht.quaternion,Ht.scale),Ht.projectionMatrix.fromArray(Kt.projectionMatrix),Ht.projectionMatrixInverse.copy(Ht.projectionMatrix).invert(),Ht.viewport.set(ne.x,ne.y,ne.width,ne.height),It===0&&(U.matrix.copy(Ht.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),vt===!0&&U.cameras.push(Ht)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=i.getBinding();let It=u.getDepthInformation(at[0]);It&&It.isValid&&It.texture&&d.init(It,s.renderState)}if(mt&&mt.includes("camera-access")&&g){t.state.unbindTexture(),u=i.getBinding();for(let It=0;It<at.length;It++){let Kt=at[It].camera;if(Kt){let ne=m[Kt];ne||(ne=new Sr,m[Kt]=ne);let Ht=u.getCameraImage(Kt);ne.sourceTexture=Ht}}}}for(let at=0;at<S.length;at++){let vt=y[at],mt=S[at];vt!==null&&mt!==void 0&&mt.update(vt,it,c||o)}k&&k(Y,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),A=null}let tt=new Yf;tt.setAnimationLoop($),this.setAnimationLoop=function(Y){k=Y},this.dispose=function(){}}},rx=new te,nd=new Lt;nd.set(-1,0,0,0,1,0,0,0,1);function ox(n,t){function e(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function i(d,m){m.color.getRGB(d.fogColor.value,qc(n)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function s(d,m,v,M,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(d,m):m.isMeshLambertMaterial?(r(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(d,m),u(d,m)):m.isMeshPhongMaterial?(r(d,m),h(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(d,m),f(d,m),m.isMeshPhysicalMaterial&&p(d,m,_)):m.isMeshMatcapMaterial?(r(d,m),A(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),g(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(o(d,m),m.isLineDashedMaterial&&a(d,m)):m.isPointsMaterial?l(d,m,v,M):m.isSpriteMaterial?c(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,e(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===Fe&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,e(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===Fe&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,e(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,e(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let v=t.get(m),M=v.envMap,_=v.envMapRotation;M&&(d.envMap.value=M,d.envMapRotation.value.setFromMatrix4(rx.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(nd),d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,d.aoMapTransform))}function o(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform))}function a(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function l(d,m,v,M){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*v,d.scale.value=M*.5,m.map&&(d.map.value=m.map,e(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function c(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function h(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function u(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function f(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function p(d,m,v){d.ior.value=m.ior,m.diffuseRoughness>0&&(d.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Fe&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.retroreflectivity>0&&(d.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=v.texture,d.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,d.specularIntensityMapTransform))}function A(d,m){m.matcap&&(d.matcap.value=m.matcap)}function g(d,m){let v=t.get(m).light;d.referencePosition.value.setFromMatrixPosition(v.matrixWorld),d.nearDistance.value=v.shadow.camera.near,d.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ax(n,t,e,i){let s={},r={};function o(v,M){let _=M.program;i.uniformBlockBinding(v,_,s[v.id])}function a(v,M){let _=s[v.id];_===void 0&&(A(v),_=l(v),s[v.id]=_,v.addEventListener("dispose",d));let S=M.program;i.updateUBOMapping(v,S);let y=t.render.frame;r[v.id]!==y&&(c(v),r[v.id]=y)}function l(v){let M=n.createBuffer(),_=v.__size,S=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,_,S),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(v){let M=s[v.id],_=v.uniforms,S=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let y=0,x=_.length;y<x;y++){let b=_[y];if(Array.isArray(b))for(let C=0,T=b.length;C<T;C++)h(b[C],y,C,S);else h(b,y,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,M,_,S){if(f(v,M,_,S)===!0){let y=v.__offset,x=v.value;if(Array.isArray(x)){let b=0;for(let C=0;C<x.length;C++){let T=x[C],R=g(T,!0);u(T,v.__data,b),b+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,v.__data)}}function u(v,M,_){typeof v=="number"||typeof v=="boolean"?M[_]=v:v.isMatrix3?(M[_]=v.elements[0],M[_+1]=v.elements[1],M[_+2]=v.elements[2],M[_+3]=0,M[_+4]=v.elements[3],M[_+5]=v.elements[4],M[_+6]=v.elements[5],M[_+7]=0,M[_+8]=v.elements[6],M[_+9]=v.elements[7],M[_+10]=v.elements[8],M[_+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-_),_):v.toArray(M,_)}function f(v,M,_,S){let y=v.value,x=M+"_"+_;if(Array.isArray(y)){S[x]===void 0&&(S[x]=[]);let b=S[x],C=!1;for(let T=0;T<y.length;T++)p(y[T],b,T)===!0&&(C=!0);return C}return p(y,S,x)}function p(v,M,_){if(M[_]===void 0)return typeof v=="number"||typeof v=="boolean"?M[_]=v:ArrayBuffer.isView(v)?M[_]=v.slice():M[_]=v.clone(),!0;{let S=M[_];if(typeof v=="number"||typeof v=="boolean"){if(S!==v)return M[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(S.equals(v)===!1)return S.copy(v),!0}}return!1}function A(v){let M=v.uniforms,_=0,S=16;for(let x=0,b=M.length;x<b;x++){let C=Array.isArray(M[x])?M[x]:[M[x]];for(let T=0,R=C.length;T<R;T++){let I=C[T],U=Array.isArray(I.value)?I.value:[I.value],L=Array.isArray(M[x])||Array.isArray(I.value),G=_;for(let H=0,nt=U.length;H<nt;H++){let P=U[H],B=g(P,L),k=_%S,$=k%B.boundary,tt=k+$;_+=$,tt!==0&&S-tt<B.storage&&(_+=S-tt),H===0&&(G=_),_+=B.storage}let q=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new q((_-G)/Float32Array.BYTES_PER_ELEMENT),I.__offset=G}}let y=_%S;return y>0&&(_+=S-y),v.__size=_,v.__cache={},this}function g(v,M){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?Pt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):Pt("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function d(v){let M=v.target;M.removeEventListener("dispose",d),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:m}}var lx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Jn=null;function cx(){return Jn===null&&(Jn=new Ji(lx,16,16,Zn,hn),Jn.name="DFG_LUT",Jn.minFilter=Me,Jn.magFilter=Me,Jn.wrapS=xn,Jn.wrapT=xn,Jn.generateMipmaps=!1,Jn.needsUpdate=!0),Jn}var Xf=class{constructor(t={}){let{canvas:e=pf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Ke}=t;this.isWebGLRenderer=!0;let A;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");A=i.getContextAttributes().alpha}else A=o;let g=p,d=new Set([Aa,ma,pa]),m=new Set([Ke,cn,Us,es,fa,da]),v=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},S=null,y=null,x=[],b=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,R=!1,I=null,U=null,L=null,G=null;this._outputColorSpace=rn;let q=0,H=0,nt=null,P=-1,B=null,k=new re,$=new re,tt=null,Y=new Ct(0),it=0,at=e.width,vt=e.height,mt=1,Ft=null,Ae=null,It=new re(0,0,at,vt),Kt=new re(0,0,at,vt),ne=!1,Ht=new $i,Oe=new Go,ve=!1,je=!1,fe=new te,Vn=new z,Re=new re,dn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pn=!1;function mn(){return nt===null?mt:1}let F=i;function An(E,O){return e.getContext(E,O)}let ce,he,At,ye,Dt,Nt,D,w,W,st,et,lt,dt,J,K,ht,N,j,Z,ut,ot,ct,Et;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Rt,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),F===null){let O="webgl2";if(F=An(O,E),F===null)throw An(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}kt()}catch(E){throw e.removeEventListener("webglcontextlost",Rt,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Bt("WebGLRenderer: "+E.message),E}function kt(){ce=new vg(F),ce.init(),ot=new nx(F,ce),he=new cg(F,ce,t,ot),At=new tx(F,ce),he.reversedDepthBuffer&&f&&At.buffers.depth.setReversed(!0),U=F.createFramebuffer(),L=F.createFramebuffer(),G=F.createFramebuffer(),ye=new Sg(F),Dt=new k1,Nt=new ex(F,ce,At,Dt,he,ot,ye),D=new _g(T),w=new wp(F),ct=new ag(F,w),W=new yg(F,w,ye,ct),st=new wg(F,W,w,ct,ye),j=new bg(F,he,Nt),K=new hg(Dt),et=new z1(T,D,ce,he,ct,K),lt=new ox(T,Dt),dt=new V1,J=new Q1(ce),N=new og(T,D,At,st,A,l),ht=new j1(T,st,he),Et=new ax(F,ye,he,At),Z=new lg(F,ce,ye),ut=new Mg(F,ce,ye),ye.programs=et.programs,T.capabilities=he,T.extensions=ce,T.properties=Dt,T.renderLists=dt,T.shadowMap=ht,T.state=At,T.info=ye}g!==Ke&&(C=new Eg(g,e.width,e.height,a,s,r));let rt=new oh(T,F);this.xr=rt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let E=ce.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ce.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(E){E!==void 0&&(mt=E,this.setSize(at,vt,!1))},this.getSize=function(E){return E.set(at,vt)},this.setSize=function(E,O,Q=!0){if(rt.isPresenting){Pt("WebGLRenderer: Can't change size while VR device is presenting.");return}at=E,vt=O,e.width=Math.floor(E*mt),e.height=Math.floor(O*mt),Q===!0&&(e.style.width=E+"px",e.style.height=O+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(at*mt,vt*mt).floor()},this.setDrawingBufferSize=function(E,O,Q){at=E,vt=O,mt=Q,e.width=Math.floor(E*Q),e.height=Math.floor(O*Q),this.setViewport(0,0,E,O)},this.setEffects=function(E){if(g===Ke){Bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let O=0;O<E.length;O++)if(E[O].isOutputPass===!0){Pt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(k)},this.getViewport=function(E){return E.copy(It)},this.setViewport=function(E,O,Q,V){E.isVector4?It.set(E.x,E.y,E.z,E.w):It.set(E,O,Q,V),At.viewport(k.copy(It).multiplyScalar(mn()).round())},this.getScissor=function(E){return E.copy(Kt)},this.setScissor=function(E,O,Q,V){E.isVector4?Kt.set(E.x,E.y,E.z,E.w):Kt.set(E,O,Q,V),At.scissor($.copy(Kt).multiplyScalar(mn()).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(E){At.setScissorTest(ne=E)},this.setOpaqueSort=function(E){Ft=E},this.setTransparentSort=function(E){Ae=E},this.getClearColor=function(E){return E.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,Q=!0){let V=0;if(E){let X=!1;if(nt!==null){let pt=nt.texture.format;X=d.has(pt)}if(X){let pt=nt.texture.type,yt=m.has(pt),ft=N.getClearColor(),_t=N.getClearAlpha(),wt=ft.r,Ut=ft.g,Wt=ft.b;yt?(v[0]=wt,v[1]=Ut,v[2]=Wt,v[3]=_t,F.clearBufferuiv(F.COLOR,0,v)):(M[0]=wt,M[1]=Ut,M[2]=Wt,M[3]=_t,F.clearBufferiv(F.COLOR,0,M))}else V|=F.COLOR_BUFFER_BIT}O&&(V|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(V|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&F.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),I=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Rt,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),N.dispose(),dt.dispose(),J.dispose(),Nt.dispose(),Dt.dispose(),D.dispose(),st.dispose(),W.dispose(),ct.dispose(),Et.dispose(),et.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Qh),rt.removeEventListener("sessionend",Zh),Vi.stop()};function Rt(E){E.preventDefault(),Hc("WebGLRenderer: Context Lost."),R=!0}function zt(){Hc("WebGLRenderer: Context Restored."),R=!1;let E=ye.autoReset,O=ht.enabled,Q=ht.autoUpdate,V=ht.needsUpdate,X=ht.type;kt(),ye.autoReset=E,ht.enabled=O,ht.autoUpdate=Q,ht.needsUpdate=V,ht.type=X}function gt(E){Bt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function jt(E){let O=E.target;O.removeEventListener("dispose",jt),Pe(O)}function Pe(E){Mi(E),Dt.remove(E)}function Mi(E){let O=Dt.get(E).programs;O!==void 0&&(O.forEach(function(Q){et.releaseProgram(Q)}),E.isShaderMaterial&&et.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,Q,V,X,pt){O===null&&(O=dn);let yt=X.isMesh&&X.matrixWorld.determinantAffine()<0,ft=y0(E,O,Q,V,X);At.setMaterial(V,yt);let _t=Q.index,wt=1;if(V.wireframe===!0){if(_t=W.getWireframeAttribute(Q),_t===void 0)return;wt=2}let Ut=Q.drawRange,Wt=Q.attributes.position,Mt=Ut.start*wt,Xt=(Ut.start+Ut.count)*wt;pt!==null&&(Mt=Math.max(Mt,pt.start*wt),Xt=Math.min(Xt,(pt.start+pt.count)*wt)),_t!==null?(Mt=Math.max(Mt,0),Xt=Math.min(Xt,_t.count)):Wt!=null&&(Mt=Math.max(Mt,0),Xt=Math.min(Xt,Wt.count));let ge=Xt-Mt;if(ge<0||ge===1/0)return;ct.setup(X,V,ft,Q,_t);let ae,ie=Z;if(_t!==null&&(ae=w.get(_t),ie=ut,ie.setIndex(ae)),X.isMesh)V.wireframe===!0?(At.setLineWidth(V.wireframeLinewidth*mn()),ie.setMode(F.LINES)):ie.setMode(F.TRIANGLES);else if(X.isLine){let Ve=V.linewidth;Ve===void 0&&(Ve=1),At.setLineWidth(Ve*mn()),X.isLineSegments?ie.setMode(F.LINES):X.isLineLoop?ie.setMode(F.LINE_LOOP):ie.setMode(F.LINE_STRIP)}else X.isPoints?ie.setMode(F.POINTS):X.isSprite&&ie.setMode(F.TRIANGLES);if(X.isBatchedMesh)if(ce.get("WEBGL_multi_draw"))ie.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ve=X._multiDrawStarts,St=X._multiDrawCounts,Qe=X._multiDrawCount,Zt=_t?w.get(_t).bytesPerElement:1,Hi=Dt.get(V).currentProgram.getUniforms();for(let He=0;He<Qe;He++)Hi.setValue(F,"_gl_DrawID",He),ie.render(Ve[He]/Zt,St[He])}else if(X.isInstancedMesh)ie.renderInstances(Mt,ge,X.count);else if(Q.isInstancedBufferGeometry){let Ve=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,St=Math.min(Q.instanceCount,Ve);ie.renderInstances(Mt,ge,St)}else ie.render(Mt,ge)};function qh(E,O,Q,V){I!==null&&E.isNodeMaterial&&I.setObject(V,E),ve===!0&&K.setState(E,Q,!1),E.transparent===!0&&E.side===yn&&E.forceSinglePass===!1?(E.side=Fe,E.needsUpdate=!0,$s(E,O,V),E.side=Bi,E.needsUpdate=!0,$s(E,O,V),E.side=yn):$s(E,O,V)}this.compile=function(E,O,Q=null){Q===null&&(Q=E),I!==null&&I.renderStart(E,O,Q),y=J.get(Q),y.init(O),b.push(y),Q.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(y.pushLight(X),X.castShadow&&y.pushShadow(X))}),E!==Q&&E.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(y.pushLight(X),X.castShadow&&y.pushShadow(X))}),y.setupLights(),I!==null&&I.updateLights(y.state.lightsArray),je=this.localClippingEnabled,ve=K.init(this.clippingPlanes,je),ve===!0&&K.setGlobalState(this.clippingPlanes,O),I!==null&&ht.render(y.state.shadowsArray,Q,O);let V=new Set;return E.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let pt=X.material;if(pt)if(Array.isArray(pt))for(let yt=0;yt<pt.length;yt++){let ft=pt[yt];qh(ft,Q,O,X),V.add(ft)}else qh(pt,Q,O,X),V.add(pt)}),y=b.pop(),I!==null&&I.renderEnd(),V},this.compileAsync=function(E,O,Q=null){let V=this.compile(E,O,Q);return new Promise(X=>{function pt(){if(V.forEach(function(yt){let _t=Dt.get(yt).currentProgram;(_t===void 0||_t.isReady())&&V.delete(yt)}),V.size===0){X(E);return}setTimeout(pt,10)}ce.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let Bl=null;function _0(E){Bl&&Bl(E)}function Qh(){Vi.stop()}function Zh(){Vi.start()}let Vi=new Yf;Vi.setAnimationLoop(_0),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(E){Bl=E,rt.setAnimationLoop(E),E===null?Vi.stop():Vi.start()},rt.addEventListener("sessionstart",Qh),rt.addEventListener("sessionend",Zh),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){Bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;I!==null&&I.renderStart(E,O);let Q=rt.enabled===!0&&rt.isPresenting===!0,V=C!==null&&(nt===null||Q)&&C.begin(T,nt);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(O),O=rt.getCamera()),E.isScene===!0&&E.onBeforeRender(T,E,O,nt),y=J.get(E,b.length),y.init(O),y.state.textureUnits=Nt.getTextureUnits(),b.push(y),fe.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Oe.setFromArrayCamera(O):Ht.setFromProjectionMatrix(fe,_n,O.reversedDepth),je=this.localClippingEnabled,ve=K.init(this.clippingPlanes,je),S=dt.get(E,x.length),S.init(),x.push(S),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let yt=T.xr.getDepthSensingMesh();yt!==null&&Nl(yt,O,-1/0,T.sortObjects)}Nl(E,O,0,T.sortObjects),S.finish(),I!==null&&I.updateLights(y.state.lightsArray),T.sortObjects===!0&&S.sort(Ft,Ae),pn=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,pn&&N.addToRenderList(S,E),this.info.autoReset===!0&&this.info.reset(),ve===!0&&K.beginShadows();let X=y.state.shadowsArray;if(ht.render(X,E,O),ve===!0&&K.endShadows(),(V&&C.hasRenderPass())===!1){let yt=S.opaque,ft=S.transmissive;if(y.setupLights(),O.isArrayCamera){let _t=O.cameras;if(ft.length>0)for(let wt=0,Ut=_t.length;wt<Ut;wt++){let Wt=_t[wt];$h(yt,ft,E,Wt)}pn&&N.render(E);for(let wt=0,Ut=_t.length;wt<Ut;wt++){let Wt=_t[wt];Jh(S,E,Wt,Wt.viewport)}}else ft.length>0&&$h(yt,ft,E,O),pn&&N.render(E),Jh(S,E,O)}nt!==null&&H===0&&(Nt.updateMultisampleRenderTarget(nt),Nt.updateRenderTargetMipmap(nt)),V&&C.end(T),E.isScene===!0&&E.onAfterRender(T,E,O),ct.resetDefaultState(),P=-1,B=null,b.pop(),b.length>0?(y=b[b.length-1],Nt.setTextureUnits(y.state.textureUnits),ve===!0&&K.setGlobalState(T.clippingPlanes,y.state.camera)):y=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,I!==null&&I.renderEnd()};function Nl(E,O,Q,V){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)Q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)y.pushLight(E),E.castShadow&&y.pushShadow(E);else if(E.isSprite){let yt=O.isArrayCamera?Oe:Ht;if(!E.frustumCulled||E.intersectsFrustum(yt)){V&&Re.setFromMatrixPosition(E.matrixWorld).applyMatrix4(fe);let ft=st.update(E),_t=E.material;_t.visible&&S.push(E,ft,_t,Q,Re.z,null,O)}}else if(E.isMesh||E.isLine||E.isPoints){let yt=O.isArrayCamera?Oe:Ht;if(!E.frustumCulled||E.intersectsFrustum(yt)){let ft=st.update(E),_t=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Re.copy(E.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Re.copy(ft.boundingSphere.center)),Re.applyMatrix4(E.matrixWorld).applyMatrix4(fe)),Array.isArray(_t)){let wt=ft.groups;for(let Ut=0,Wt=wt.length;Ut<Wt;Ut++){let Mt=wt[Ut],Xt=_t[Mt.materialIndex];Xt&&Xt.visible&&S.push(E,ft,Xt,Q,Re.z,Mt,O)}}else _t.visible&&S.push(E,ft,_t,Q,Re.z,null,O)}}}let pt=E.children;for(let yt=0,ft=pt.length;yt<ft;yt++)Nl(pt[yt],O,Q,V)}function Jh(E,O,Q,V){let{opaque:X,transmissive:pt,transparent:yt}=E;y.setupLightsView(Q),ve===!0&&K.setGlobalState(T.clippingPlanes,Q),V&&At.viewport(k.copy(V)),X.length>0&&to(X,O,Q),pt.length>0&&to(pt,O,Q),yt.length>0&&to(yt,O,Q),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function $h(E,O,Q,V){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[V.id]===void 0){let Mt=ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[V.id]=new _e(1,1,{generateMipmaps:!0,type:Mt?hn:Ke,minFilter:$e,samples:Math.max(4,he.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Yt.workingColorSpace})}let pt=y.state.transmissionRenderTarget[V.id],yt=V.viewport||k;pt.setSize(yt.z*T.transmissionResolutionScale,yt.w*T.transmissionResolutionScale);let ft=T.getRenderTarget(),_t=T.getActiveCubeFace(),wt=T.getActiveMipmapLevel();T.setRenderTarget(pt),T.getClearColor(Y),it=T.getClearAlpha(),it<1&&T.setClearColor(16777215,.5),T.clear(),pn&&N.render(Q);let Ut=T.toneMapping;T.toneMapping=Qn;let Wt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),y.setupLightsView(V),ve===!0&&K.setGlobalState(T.clippingPlanes,V),to(E,Q,V),Nt.updateMultisampleRenderTarget(pt),Nt.updateRenderTargetMipmap(pt),ce.has("WEBGL_multisampled_render_to_texture")===!1){let Mt=!1;for(let Xt=0,ge=O.length;Xt<ge;Xt++){let ae=O[Xt],{object:ie,geometry:Ve,material:St,group:Qe}=ae;if(St.side===yn&&ie.layers.test(V.layers)){let Zt=St.side;St.side=Fe,St.needsUpdate=!0,Kh(ie,Q,V,Ve,St,Qe),St.side=Zt,St.needsUpdate=!0,Mt=!0}}Mt===!0&&(Nt.updateMultisampleRenderTarget(pt),Nt.updateRenderTargetMipmap(pt))}T.setRenderTarget(ft,_t,wt),T.setClearColor(Y,it),Wt!==void 0&&(V.viewport=Wt),T.toneMapping=Ut}function to(E,O,Q){let V=O.isScene===!0?O.overrideMaterial:null;for(let X=0,pt=E.length;X<pt;X++){let yt=E[X],{object:ft,geometry:_t,group:wt}=yt,Ut=yt.material;Ut.allowOverride===!0&&V!==null&&(Ut=V),ft.layers.test(Q.layers)&&Kh(ft,O,Q,_t,Ut,wt)}}function Kh(E,O,Q,V,X,pt){I!==null&&X.isNodeMaterial&&I.setObject(E,X),E.onBeforeRender(T,O,Q,V,X,pt),E.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),X.onBeforeRender(T,O,Q,V,E,pt),X.transparent===!0&&X.side===yn&&X.forceSinglePass===!1?(X.side=Fe,X.needsUpdate=!0,T.renderBufferDirect(Q,O,V,X,E,pt),X.side=Bi,X.needsUpdate=!0,T.renderBufferDirect(Q,O,V,X,E,pt),X.side=yn):T.renderBufferDirect(Q,O,V,X,E,pt),E.onAfterRender(T,O,Q,V,X,pt)}function jh(E){let O=0;for(let Q of E)Q.texture!==null&&O++;return O}function $s(E,O,Q){O.isScene!==!0&&(O=dn);let V=Dt.get(E),X=y.state.lights,pt=y.state.shadowsArray,yt=X.state.version,ft=et.getParameters(E,X.state,pt,O,Q,y.state.lightProbeGridArray),_t=et.getProgramCacheKey(ft),wt=V.programs;V.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?O.environment:null,V.fog=O.fog;let Ut=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;V.envMap=D.get(E.envMap||V.environment,Ut),V.envMapRotation=V.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,wt===void 0&&(E.addEventListener("dispose",jt),wt=new Map,V.programs=wt,V.programVariants=new Map);let Wt=wt.get(_t);if(Wt!==void 0){if(V.currentProgram===Wt&&V.lightsStateVersion===yt)return eu(E,ft),Wt}else ft.uniforms=et.getUniforms(E),I!==null&&E.isNodeMaterial&&I.build(E,Q,ft),E.onBeforeCompile(ft,T),Wt=et.acquireProgram(ft,_t),wt.set(_t,Wt),V.uniforms=ft.uniforms;let Mt=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Mt.clippingPlanes=K.uniform),eu(E,ft),V.needsLights=S0(E),V.lightsStateVersion=yt,V.needsLights&&(Mt.ambientLightColor.value=X.state.ambient,Mt.lightProbe.value=X.state.probe,Mt.sunLights.value=X.state.sun,Mt.sunLightShadows.value=X.state.sunShadow,Mt.directionalLights.value=X.state.directional,Mt.directionalLightShadows.value=X.state.directionalShadow,Mt.spotLights.value=X.state.spot,Mt.spotLightShadows.value=X.state.spotShadow,Mt.rectAreaLights.value=X.state.rectArea,Mt.ltc_1.value=X.state.rectAreaLTC1,Mt.ltc_2.value=X.state.rectAreaLTC2,Mt.pointLights.value=X.state.point,Mt.pointLightShadows.value=X.state.pointShadow,Mt.hemisphereLights.value=X.state.hemi,Mt.sunShadowMatrix.value=X.state.sunShadowMatrix,Mt.sunShadowCascade.value=X.state.sunShadowCascade,Mt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Mt.spotLightMatrix.value=X.state.spotLightMatrix,Mt.spotLightMap.value=X.state.spotLightMap,Mt.pointShadowMatrix.value=X.state.pointShadowMatrix),V.numLightProbeGrids=jh(y.state.lightProbeGridArray),V.currentProgram=Wt,V.uniformsList=null,Wt}function v0(E,O,Q,V,X){let pt=Dt.get(E),yt=pt.currentProgram.id+","+V+","+X,ft=pt.programVariants.get(yt);return ft===void 0?(ft=$s(E,O,Q),pt.programVariants.set(yt,ft)):(pt.currentProgram=ft,pt.uniformsList=null,pt.outputColorSpace=V,pt.toneMapping=X),ft}function tu(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=ks.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function eu(E,O){let Q=Dt.get(E);Q.outputColorSpace=O.outputColorSpace,Q.batching=O.batching,Q.batchingColor=O.batchingColor,Q.instancing=O.instancing,Q.instancingColor=O.instancingColor,Q.instancingMorph=O.instancingMorph,Q.skinning=O.skinning,Q.morphTargets=O.morphTargets,Q.morphNormals=O.morphNormals,Q.morphColors=O.morphColors,Q.morphTargetsCount=O.morphTargetsCount,Q.numClippingPlanes=O.numClippingPlanes,Q.numIntersection=O.numClipIntersection,Q.vertexAlphas=O.vertexAlphas,Q.vertexTangents=O.vertexTangents,Q.toneMapping=O.toneMapping}function y0(E,O,Q,V,X){O.isScene!==!0&&(O=dn),Nt.resetTextureUnits();let pt=O.fog,yt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?O.environment:null,ft=nt===null?T.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Yt.workingColorSpace,_t=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,wt=D.get(V.envMap||yt,_t),Ut=V.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Wt=!!Q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Mt=!!Q.morphAttributes.position,Xt=!!Q.morphAttributes.normal,ge=!!Q.morphAttributes.color,ae=Qn;V.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(ae=T.toneMapping);let ie=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Ve=ie!==void 0?ie.length:0,St=Dt.get(V),Qe=y.state.lights;if(ve===!0&&(je===!0||E!==B)){let de=E===B&&V.id===P;K.setState(V,E,de)}let Zt=!1,Hi=!1;V.version===St.__version?St.needsLights&&St.lightsStateVersion!==Qe.state.version||X.isBatchedMesh&&St.batching===!1||!X.isBatchedMesh&&St.batching===!0||X.isBatchedMesh&&St.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&St.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&St.instancing===!1||!X.isInstancedMesh&&St.instancing===!0||X.isSkinnedMesh&&St.skinning===!1||!X.isSkinnedMesh&&St.skinning===!0||X.isInstancedMesh&&St.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&St.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&St.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&St.instancingMorph===!1&&X.morphTexture!==null||St.envMap!==wt||V.fog===!0&&St.fog!==pt||St.numClippingPlanes!==void 0&&(St.numClippingPlanes!==K.numPlanes||St.numIntersection!==K.numIntersection)||St.vertexAlphas!==Ut||St.vertexTangents!==Wt||St.morphTargets!==Mt||St.morphNormals!==Xt||St.morphColors!==ge||St.morphTargetsCount!==Ve||St.numLightProbeGrids!==jh(y.state.lightProbeGridArray)?Zt=!0:(St.outputColorSpace!==ft||St.toneMapping!==ae)&&(Hi=!0):(Zt=!0,St.__version=V.version);let He=St.currentProgram;(Zt===!0||Hi===!0)&&(He=Hi===!0?v0(V,O,X,ft,ae):$s(V,O,X),I&&V.isNodeMaterial&&I.onUpdateProgram(V,He,St));let eo=!1,Si=!1,Wi=!1,Qt=He.getUniforms(),Ue=St.uniforms;if(At.useProgram(He.program)&&(eo=!0,Si=!0,Wi=!0),V.id!==P&&(P=V.id,Si=!0),eo||B!==E){At.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Qt.setValue(F,"projectionMatrix",E.projectionMatrix),Qt.setValue(F,"viewMatrix",E.matrixWorldInverse);let De=Qt.map.cameraPosition;De!==void 0&&De.setValue(F,Vn.setFromMatrixPosition(E.matrixWorld)),he.logarithmicDepthBuffer&&Qt.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Qt.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),B!==E&&(B=E,Si=!0,Wi=!0)}if(St.needsLights&&(Qe.state.sunShadowMap.length>0&&Qt.setValue(F,"sunShadowMap",Qe.state.sunShadowMap,Nt),Qe.state.directionalShadowMap.length>0&&Qt.setValue(F,"directionalShadowMap",Qe.state.directionalShadowMap,Nt),Qe.state.spotShadowMap.length>0&&Qt.setValue(F,"spotShadowMap",Qe.state.spotShadowMap,Nt),Qe.state.pointShadowMap.length>0&&Qt.setValue(F,"pointShadowMap",Qe.state.pointShadowMap,Nt)),X.isSkinnedMesh){Qt.setOptional(F,X,"bindMatrix"),Qt.setOptional(F,X,"bindMatrixInverse");let de=X.skeleton;de&&(de.boneTexture===null&&de.computeBoneTexture(),Qt.setValue(F,"boneTexture",de.boneTexture,Nt))}X.isBatchedMesh&&(Qt.setOptional(F,X,"batchingTexture"),Qt.setValue(F,"batchingTexture",X._matricesTexture,Nt),Qt.setOptional(F,X,"batchingIdTexture"),Qt.setValue(F,"batchingIdTexture",X._indirectTexture,Nt),Qt.setOptional(F,X,"batchingColorTexture"),X._colorsTexture!==null&&Qt.setValue(F,"batchingColorTexture",X._colorsTexture,Nt));let Rn=Q.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&j.update(X,Q,He),(Si||St.receiveShadow!==X.receiveShadow)&&(St.receiveShadow=X.receiveShadow,Qt.setValue(F,"receiveShadow",X.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&O.environment!==null&&(Ue.envMapIntensity.value=O.environmentIntensity),Ue.dfgLUT!==void 0&&(Ue.dfgLUT.value=cx()),Si){if(Qt.setValue(F,"toneMappingExposure",T.toneMappingExposure),St.needsLights&&M0(Ue,Wi),pt&&V.fog===!0&&lt.refreshFogUniforms(Ue,pt),lt.refreshMaterialUniforms(Ue,V,mt,vt,y.state.transmissionRenderTarget[E.id]),St.needsLights&&St.numLightProbeGrids>0){let de=_,De=0;for(let ri of y.state.lightProbeGridArray)ri.texture!==null&&(de.textures[De]=ri.texture,de.min[De]=ri.boundingBox.min,de.max[De]=ri.boundingBox.max,de.resolution[De]=ri.resolution,De++);for(let ri in de)de[ri].length=De;Ue.probesSH.value=de.textures,Ue.probesMin.value=de.min,Ue.probesMax.value=de.max,Ue.probesResolution.value=de.resolution}ks.upload(F,tu(St),Ue,Nt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(ks.upload(F,tu(St),Ue,Nt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Qt.setValue(F,"center",X.center),Qt.setValue(F,"modelViewMatrix",X.modelViewMatrix),Qt.setValue(F,"normalMatrix",X.normalMatrix),Qt.setValue(F,"modelMatrix",X.matrixWorld),V.uniformsGroups!==void 0){let de=V.uniformsGroups;for(let De=0,ri=de.length;De<ri;De++){let iu=de[De];Et.update(iu,He),Et.bind(iu,He)}}return He}function M0(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.sunLights.needsUpdate=O,E.sunLightShadows.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function S0(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(E,O,Q){let V=Dt.get(E);V.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Dt.get(E.texture).__webglTexture=O,Dt.get(E.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){let Q=Dt.get(E);Q.__webglFramebuffer=O,Q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,Q=0){nt=E,q=O,H=Q;let V=null,X=!1,pt=!1;if(E){let ft=Dt.get(E);if(ft.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(F.FRAMEBUFFER,ft.__webglFramebuffer),k.copy(E.viewport),$.copy(E.scissor),tt=E.scissorTest,At.viewport(k),At.scissor($),At.setScissorTest(tt),P=-1;return}else if(ft.__webglFramebuffer===void 0)Nt.setupRenderTarget(E);else if(ft.__hasExternalTextures)Nt.rebindTextures(E,Dt.get(E.texture).__webglTexture,Dt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ut=E.depthTexture;if(ft.__boundDepthTexture!==Ut){if(Ut!==null&&Dt.has(Ut)&&(E.width!==Ut.image.width||E.height!==Ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Nt.setupDepthRenderbuffer(E)}}let _t=E.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(pt=!0);let wt=Dt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(wt[O])?V=wt[O][Q]:V=wt[O],X=!0):E.samples>0&&Nt.useMultisampledRTT(E)===!1?V=Dt.get(E).__webglMultisampledFramebuffer:Array.isArray(wt)?V=wt[Q]:V=wt,k.copy(E.viewport),$.copy(E.scissor),tt=E.scissorTest}else k.copy(It).multiplyScalar(mt).floor(),$.copy(Kt).multiplyScalar(mt).floor(),tt=ne;if(Q!==0&&(V=U),At.bindFramebuffer(F.FRAMEBUFFER,V)&&At.drawBuffers(E,V),At.viewport(k),At.scissor($),At.setScissorTest(tt),X){let ft=Dt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+O,ft.__webglTexture,Q)}else if(pt){let ft=O;for(let _t=0;_t<E.textures.length;_t++){let wt=Dt.get(E.textures[_t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+_t,wt.__webglTexture,Q,ft)}}else if(E!==null&&Q!==0){let ft=Dt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ft.__webglTexture,Q)}P=-1};function nu(E){let O=Dt.get(E);return(O.__readFormat!==E.format||O.__readType!==E.type)&&(O.__readFormat=E.format,O.__readType=E.type,O.__formatReadable=he.textureFormatReadable(E.format),O.__typeReadable=he.textureTypeReadable(E.type)),O}this.readRenderTargetPixels=function(E,O,Q,V,X,pt,yt,ft=0){if(!(E&&E.isWebGLRenderTarget)){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Dt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&yt!==void 0&&(_t=_t[yt],Array.isArray(_t)&&(_t=_t[0])),_t){At.bindFramebuffer(F.FRAMEBUFFER,_t);try{let wt=E.textures[ft],Ut=wt.format,Wt=wt.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ft);let Mt=nu(wt);if(Mt.__formatReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Mt.__typeReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-V&&Q>=0&&Q<=E.height-X&&F.readPixels(O,Q,V,X,ot.convert(Ut),ot.convert(Wt),pt)}finally{let wt=nt!==null?Dt.get(nt).__webglFramebuffer:null;At.bindFramebuffer(F.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(E,O,Q,V,X,pt,yt,ft=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Dt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&yt!==void 0&&(_t=_t[yt],Array.isArray(_t)&&(_t=_t[0])),_t)if(O>=0&&O<=E.width-V&&Q>=0&&Q<=E.height-X){At.bindFramebuffer(F.FRAMEBUFFER,_t);let wt=E.textures[ft],Ut=wt.format,Wt=wt.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ft);let Mt=nu(wt);if(Mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Xt),F.bufferData(F.PIXEL_PACK_BUFFER,pt.byteLength,F.STREAM_READ),F.readPixels(O,Q,V,X,ot.convert(Ut),ot.convert(Wt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let ge=nt!==null?Dt.get(nt).__webglFramebuffer:null;At.bindFramebuffer(F.FRAMEBUFFER,ge);let ae=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Af(F,ae,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Xt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,pt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Xt),F.deleteSync(ae),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,Q=0){let V=Math.pow(2,-Q),X=Math.floor(E.image.width*V),pt=Math.floor(E.image.height*V),yt=O!==null?O.x:0,ft=O!==null?O.y:0;Nt.setTexture2D(E,0),F.copyTexSubImage2D(F.TEXTURE_2D,Q,0,0,yt,ft,X,pt),At.unbindTexture()},this.copyTextureToTexture=function(E,O,Q=null,V=null,X=0,pt=0){let yt,ft,_t,wt,Ut,Wt,Mt,Xt,ge,ae=E.isCompressedTexture?E.mipmaps[pt]:E.image;if(Q!==null)yt=Q.max.x-Q.min.x,ft=Q.max.y-Q.min.y,_t=Q.isBox3?Q.max.z-Q.min.z:1,wt=Q.min.x,Ut=Q.min.y,Wt=Q.isBox3?Q.min.z:0;else{let Qt=Math.pow(2,-X);yt=Math.floor(ae.width*Qt),ft=Math.floor(ae.height*Qt),E.isDataArrayTexture?_t=ae.depth:E.isData3DTexture?_t=Math.floor(ae.depth*Qt):_t=1,wt=0,Ut=0,Wt=0}V!==null?(Mt=V.x,Xt=V.y,ge=V.z):(Mt=0,Xt=0,ge=0);let ie=ot.convert(O.format),Ve=ot.convert(O.type),St;O.isData3DTexture?(Nt.setTexture3D(O,0),St=F.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Nt.setTexture2DArray(O,0),St=F.TEXTURE_2D_ARRAY):(Nt.setTexture2D(O,0),St=F.TEXTURE_2D),At.activeTexture(F.TEXTURE0),At.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,O.flipY),At.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),At.pixelStorei(F.UNPACK_ALIGNMENT,O.unpackAlignment);let Qe=At.getParameter(F.UNPACK_ROW_LENGTH),Zt=At.getParameter(F.UNPACK_IMAGE_HEIGHT),Hi=At.getParameter(F.UNPACK_SKIP_PIXELS),He=At.getParameter(F.UNPACK_SKIP_ROWS),eo=At.getParameter(F.UNPACK_SKIP_IMAGES);At.pixelStorei(F.UNPACK_ROW_LENGTH,ae.width),At.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ae.height),At.pixelStorei(F.UNPACK_SKIP_PIXELS,wt),At.pixelStorei(F.UNPACK_SKIP_ROWS,Ut),At.pixelStorei(F.UNPACK_SKIP_IMAGES,Wt);let Si=E.isDataArrayTexture||E.isData3DTexture,Wi=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){let Qt=Dt.get(E),Ue=Dt.get(O),Rn=Dt.get(Qt.__renderTarget),de=Dt.get(Ue.__renderTarget);At.bindFramebuffer(F.READ_FRAMEBUFFER,Rn.__webglFramebuffer),At.bindFramebuffer(F.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let De=0;De<_t;De++)Si&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Dt.get(E).__webglTexture,X,Wt+De),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Dt.get(O).__webglTexture,pt,ge+De)),F.blitFramebuffer(wt,Ut,wt+yt,Ut+ft,Mt,Xt,Mt+yt,Xt+ft,F.DEPTH_BUFFER_BIT,F.NEAREST);At.bindFramebuffer(F.READ_FRAMEBUFFER,null),At.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(X!==0||E.isRenderTargetTexture||Dt.has(E)){let Qt=Dt.get(E),Ue=Dt.get(O);At.bindFramebuffer(F.READ_FRAMEBUFFER,L),At.bindFramebuffer(F.DRAW_FRAMEBUFFER,G);for(let Rn=0;Rn<_t;Rn++)Si?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Qt.__webglTexture,X,Wt+Rn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Qt.__webglTexture,X),Wi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ue.__webglTexture,pt,ge+Rn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ue.__webglTexture,pt),X!==0?F.blitFramebuffer(wt,Ut,wt+yt,Ut+ft,Mt,Xt,Mt+yt,Xt+ft,F.COLOR_BUFFER_BIT,F.NEAREST):Wi?F.copyTexSubImage3D(St,pt,Mt,Xt,ge+Rn,wt,Ut,yt,ft):F.copyTexSubImage2D(St,pt,Mt,Xt,wt,Ut,yt,ft);At.bindFramebuffer(F.READ_FRAMEBUFFER,null),At.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Wi?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(St,pt,Mt,Xt,ge,yt,ft,_t,ie,Ve,ae.data):O.isCompressedArrayTexture?F.compressedTexSubImage3D(St,pt,Mt,Xt,ge,yt,ft,_t,ie,ae.data):F.texSubImage3D(St,pt,Mt,Xt,ge,yt,ft,_t,ie,Ve,ae):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,pt,Mt,Xt,yt,ft,ie,Ve,ae.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,pt,Mt,Xt,ae.width,ae.height,ie,ae.data):F.texSubImage2D(F.TEXTURE_2D,pt,Mt,Xt,yt,ft,ie,Ve,ae);At.pixelStorei(F.UNPACK_ROW_LENGTH,Qe),At.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Zt),At.pixelStorei(F.UNPACK_SKIP_PIXELS,Hi),At.pixelStorei(F.UNPACK_SKIP_ROWS,He),At.pixelStorei(F.UNPACK_SKIP_IMAGES,eo),pt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&F.generateMipmap(St),At.unbindTexture()},this.initRenderTarget=function(E){Dt.get(E).__webglFramebuffer===void 0&&Nt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Nt.setTextureCube(E,0):E.isData3DTexture?Nt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Nt.setTexture2DArray(E,0):Nt.setTexture2D(E,0),At.unbindTexture()},this.resetState=function(){q=0,H=0,nt=null,At.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}};var{sin:Ni,cos:hx,sqrt:ux,abs:ah,max:Ka,min:lh,exp:fx}=Math;function ja(n,t,e,i,s){let r=n.strain??0;if(r<=0||ah(t)>.6||Ka(ah(e),ah(i))>.4)return s.set(t,e,i);let o=n.dent??0,a=t-.13*Ni(o*1.7+.6),l=r*.55*Ni(o*3.1+1)*a,c=Ni(t*15+o+1.3*Ni(i*23+o)),h=1-r*.34*Ka(0,c*Ni(i*19+e*17+o*2.3)),u=e*h,f=i*h,p=hx(l),A=Ni(l),g=r*(ux(a*a+.004)-.0632);return s.set(t+r*.012*Ni(i*41+o),u*p-f*A+.16*Ni(o*2.4+.5)*g,u*A+f*p+(o%2?.44:-.44)*g)}function id(n,t){let e=0,i=n.length-1;if(t<=n[0][0])return n[0][1];if(t>=n[i][0])return n[i][1];for(;i-e>1;){let l=e+i>>1;n[l][0]<=t?e=l:i=l}let[s,r]=n[e],[o,a]=n[i];return r+(a-r)*(t-s)/(o-s)}var dx=n=>(n=lh(1,Ka(0,n)),n*n*(3-2*n)),px=2.4;function pM(n,t,e,i){let s=[...new Set([...Array.from({length:Math.ceil(i*10)+1},(h,u)=>u/10),...n.map(h=>h.t),i])].filter(h=>h<=i).sort((h,u)=>h-u),r=[],o=[],a=0,l=null,c=0;for(let h of s){let u=lh(1,Ka(0,.86-(t+o.reduce((f,p)=>f+p.pull*(1-dx((h-p.t)/px)),0))/e)/.8);for(r.push([h,l=l===null?u:l+(u-l)*(1-fx(-(u>l?5:1.6)*(h-c)))]),c=h;a<n.length&&n[a].t<=h;a++)t=n[a].hp,n[a].pull&&o.push(n[a])}return r}var mM=n=>n.strain>0?16*(Math.round(lh(1,n.strain)*255)+256*((n.dent??0)%16)):0,AM=`
vec3 strained(vec3 p,float s,float k){
  float dx=p.x-.13*sin(k*1.7+.6),a=s*.55*sin(k*3.1+1.)*dx;
  float wave=sin(p.x*15.+k+1.3*sin(p.z*23.+k)),blow=1.-s*.34*max(0.,wave*sin(p.z*19.+p.y*17.+k*2.3));
  vec2 q=p.yz*blow;float c=cos(a),n=sin(a),fold=s*(sqrt(dx*dx+.004)-.0632);
  return vec3(p.x+s*.012*sin(p.z*41.+k),q.x*c-q.y*n+.16*sin(k*2.4+.5)*fold,q.x*n+q.y*c+(mod(k,2.)>.5?.44:-.44)*fold);
}`;var ss=[{half:.205,core:.2,bay:.18,ramp:.191,wide:2.05},{half:.35,core:.3,bay:.274,ramp:.279,wide:2.7},{half:.3,core:.27,bay:.25,ramp:.2,wide:3}];var ch=new z,mx=n=>n.rank===4||n.rank===3&&!n.breach&&!n.breakup.core,{exp:tl,sin:rs,cos:hh,sqrt:Ax,abs:gx,hypot:sd,min:Fr,max:el}=Math,rd=(n,t,e)=>{let i=Fr(1,el(0,(n-t)/(e-t)));return i*i*(3-2*i)},xx=n=>n>200?1:200/n;function zr(n,t){mx(t)&&_x(t,ke(n.seed+"/bend/"+t.id))}function _x(n,t){let e=n.breakup,i=n.length,s=t.range(-.6,.6)+(t()<.5?0:Math.PI),r=n.f.family===2?.3:1,o=.17*(.5+.5*r),a=xx(i);e.bent={tau:.9*i/120,give:r,pace:a,fold:[hh(s)*o,rs(s)*o],row:-1};for(let l of e.parts){let c=l.start;l.start=.42/a+l.center.distanceTo(e.source)*i*10/1100+t.range(0,.26)/a,l.after+=l.start-c,vx(l,e,t)}}function vx(n,t,e){n.tau=t.bent.tau*(n.section?.7:1),n.drift.multiplyScalar(.4).clampLength(0,.16),n.spin=Fr(.2,n.spin*.42),n.impulse*=.5;let i=e.range(-1.2,1.2)+(e()<.5?0:Math.PI),s=el(.05,n.half),r=Fr(.05,1.5*s*s)*e.range(.6,1)*t.bent.give/(s*s);n.crook=[hh(i)*r,rs(i)*r,e.range(-1.9,1.9)*Fr(1,.2/s)*t.bent.give]}var uh=(n,t)=>n-t*(1-tl(-n/t)),yx=[-.302,-.074,.119,.306];function MM({cells:n,open:t},e){let i=0,s=e.section??e;return n.forEach((r,o)=>{r===s&&(i|=t[o]&15)}),i}function Mx(n,t,e,i,s){let{x:r,y:o,z:a}=e,l=n.source,{fold:[c,h],give:u,pace:f}=n.bent,p=i*f,A=r-l.x,g=sd(A,o-l.y,a-l.z),d=sd(o,a)+.004,m=.058*tl(-g*g/.075)*(.8+.3*u*rs(r*43+o*31+l.z*50)*rs(a*37-r*19+o*23))*rd(p-g*.55,-.05,1.05)*Fr(1,d/.03)/d;o+=o*m,a+=a*m;let v=(Ax(A*A+.008)-.0894)*rd(p,.1,3.4);o+=c*v,a+=h*v;let M=(i-t.start)*f;if(M>0){let _=1-tl(-M/1.5),S=r-t.center.x,[y,x,b]=t.crook,C=b*S*_,T=hh(C),R=rs(C),I=o-t.center.y,U=a-t.center.z,L=e.x+n.layout.slope*e.y-.14*e.z,G=0;yx.forEach((H,nt)=>{t.rips>>nt&1&&(G=el(G,tl(-gx(L-H)/.034)))});let q=u*G*_*(.013+.017*rs(e.y*51+e.z*44+t.center.x*20))/d;o=t.center.y+I*T-U*R+y*S*S*_+e.y*q,a=t.center.z+I*R+U*T+x*S*S*_+e.z*q,r+=u*G*_*.006*rs(e.y*73+e.z*61)}return s.set(r,o,a)}function SM(n,t,e,i,s){let r=n.breakup;return ja(n,e.x,e.y,e.z,ch),r?.bent&&t.crook?Mx(r,t,ch,i,s):s.copy(ch),s.applyQuaternion(t.q).add(t.offset)}var bM=`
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
}`;function wM(n,t){let e=Object.keys(n.attributes).filter(M=>!n.attributes[M].isInstancedBufferAttribute),i=e.map(M=>n.attributes[M]),s=i.map(M=>M.itemSize),r=i[0].count,o=[],a=0;for(let M of s)o.push(a),a+=M;let l=o[e.indexOf("position")],c=o[e.indexOf("tear")]+3,h=o[e.indexOf("zone")],u=new Float32Array(r*a*4),f=r;i.forEach((M,_)=>{for(let S=0;S<r;S++)for(let y=0;y<s[_];y++)u[S*a+o[_]+y]=M.array[S*s[_]+y]});function p(M,_){if((f+1)*a>u.length){let C=new Float32Array(u.length*2);C.set(u),u=C}let S=f*a;M*=a,_*=a;for(let C=0;C<a;C++)u[S+C]=(u[M+C]+u[_+C])/2;u[S+h]=u[M+h];let y=u[M+c],x=u[_+c],b=Math.floor(y)&Math.floor(x);return b?u[S+c]=b+(y%1+x%1)/2:u.fill(0,S+c-3,S+c+1),f++}let A=(M,_)=>(M=M*a+l,_=_*a+l,(u[M]-u[_])**2+(u[M+1]-u[_+1])**2+(u[M+2]-u[_+2])**2),g=t*t,d=[];function m(M,_,S){let y=A(M,_),x=A(_,S),b=A(S,M),C=el(y,x,b);if(C<=g){d.push(M,_,S);return}if(C===y){let T=p(M,_);m(M,T,S),m(T,_,S)}else if(C===x){let T=p(_,S);m(M,_,T),m(M,T,S)}else{let T=p(S,M);m(M,_,T),m(T,_,S)}}for(let M=0;M<r;M+=3)m(M,M+1,M+2);let v=new Be;return e.forEach((M,_)=>{let S=s[_],y=new Float32Array(d.length*S);for(let x=0;x<d.length;x++)for(let b=0;b<S;b++)y[x*S+b]=u[d[x]*a+o[_]+b];v.setAttribute(M,new an(y,S))}),v}var oe=(n,t,e)=>new z(n,t,e),{smoothstep:fh}=ze,nl=20;function ph(n,t){return{cuts:[-.302,-.074,.119,.306],slope:n.family?-.3:.23,width:(n.family?[0,.052,.064,.08,.096]:[0,.038,.047,.069,.073])[t],top:[0,.035,.043,.058,.052][t]}}var Sx=n=>n.x,ad=n=>n.y,dh=n=>n.z,sl=16,rl=32,mh=64;function il(n,t,e,i){let s=!1,r=!1;for(let c of n)for(let h of c)t(h)<e?s=!0:r=!0;if(!r)return[n,[]];if(!s)return[[],n];let o=[],a=[],l=[];for(let c of n){let h=[],u=[],f=c.at(-1),p=t(f)-e;for(let A of c){let g=t(A)-e;if(p<0!=g<0){let d=f.clone().lerp(A,p/(p-g));d.seam=i|f.seam&A.seam,h.push(d),u.push(d),l.push(d)}(g<0?h:u).push(A),f=A,p=g}h.length>2&&(h.interior=c.interior,o.push(h)),u.length>2&&(u.interior=c.interior,a.push(u))}if(l.length>=3){let c=oe();for(let f of l)c.add(f);c.divideScalar(l.length);let h=t===dh?f=>Math.atan2(f.y-c.y,f.x-c.x):t===ad?f=>Math.atan2(f.x-c.x,f.z-c.z):f=>Math.atan2(f.z-c.z,f.y-c.y);l.sort((f,p)=>h(f)-h(p));let u=[...l].reverse();u.interior=l.interior=i,o.push(l),a.push(u)}return[o,a]}function od(n,t,e){let i=n%4;return t===mh?oe(0,i===3?-1:1,0):t===sl?oe(0,0,i===1?1:-1):t===rl?oe(0,0,i===2?-1:1):oe(1,e,-.14).normalize().multiplyScalar(t===1<<(n>>2)?1:-1)}function bx(n,t,e,i){let s=t.interior;if(!s&&!t.some((a,l)=>a.seam&t[(l+1)%t.length].seam))return t;let r=oe(),o=[r];for(let a=0;a<t.length;a++){let l=t[a],c=t[(a+1)%t.length],h=l.seam&c.seam;if(r.add(l),o.push(l),!h)continue;let u=l.distanceTo(c);!s&&u>.009&&n.edges.push({a:l,b:c,id:e,bit:h,steps:Math.ceil(u/n.pitch),color:i,normal:od(e,h,n.layout.slope)});let f=Math.ceil(u/n.pitch);for(let p=1;p<f;p++){let A=l.clone().lerp(c,p/f);A.seam=h,o.push(A)}}return r.divideScalar(t.length),s&&(r.seam=s,r.bend=od(e,s,n.layout.slope).multiplyScalar(-.018)),o.push(o[1]),o}function ld(n,t){for(let{a:e,b:i,id:s,bit:r,normal:o}of n.edges){let a=e.distanceTo(i);if(a<.021||t()>.29)continue;let l=oe().subVectors(i,e).normalize(),c=oe().crossVectors(o,l).normalize(),h=oe().lerpVectors(e,i,t.range(.31,.69)),u=t.range(.022,.067),f=Math.min(a*.47,t.range(.007,.022)),p=t.range(-1.72,1.72),A=t.range(.81,2.4),g;for(let d=0;d<=5;d++){let m=[];for(let v of[-1,1]){let M=d/5*(v===1?.79:1),_=M*A,S=v*f*.5*(1-M*.39),y=h.clone().addScaledVector(l,S).addScaledVector(o,-M*.008);y.seam=r,d&&(y.bend=oe().addScaledVector(o,M*.008+u*Math.sin(_)/A).addScaledVector(c,u*(1-Math.cos(_))/A+S*Math.sin(M*p)).addScaledVector(l,S*(Math.cos(M*p)-1)),y.heat=d===5?.93:.22),m.push(y)}if(g){let v=[g[0],g[1],m[1],m[0]];n.poly(v,6910071,s,r),n.poly(v.reverse(),4539205,s,r)}g=m}}}function PM(n,t){let{parts:e,cells:i,open:s}=n.breakup;for(let r of e){r.breaches=[];let o=n.model.edges.filter(a=>i[a.id]===r&&s[a.id]&a.bit);for(let a=0;a<n.rank*6&&o.length&&r.breaches.length<n.rank;a++){let l=t.pick(o),c=oe().lerpVectors(l.a,l.b,t.range(.13,.87));if(r.breaches.some(f=>f.point.distanceTo(c)<.052))continue;let h=l.normal.clone().addScaledVector(oe(t()-.5,t()-.5,t()-.5),.68).normalize(),u=r.start+r.breaches.length*t.range(.38,.93)+t.range(.03,.29);r.breaches.push({point:c,n:h,delay:u,seed:Math.floor(t()*150),size:t.range(.58,1.37)})}r.breaches.length&&r.fire.copy(r.breaches[0].point)}}function cd(n,t,e,i){let{cuts:s,width:r,top:o,slope:a}=n.layout,l=h=>Sx(h)+a*h.y-.14*h.z;function c(h,u){for(let f of h)n.poly(bx(n,f,u,e),f.interior?2697002:e,u,f.interior)}if(i.length===2&&i[1][0]-i[0][0]<.061&&i[0][3]<.048&&i[0][4]<.066){let h=i[0],u=i[1],f=(h[0]+u[0])*.5,p=(h[1]+u[1])*.5,A=(h[2]+u[2])*.5,g=0;for(;g<4&&f+a*p-.14*A>s[g];)g++;c(t,g*4+(A<-r?1:A>r?2:p>o?3:0));return}for(let h=0;h<5&&t.length;h++){let[u,f]=h===4?[t,[]]:il(t,l,s[h],1<<h);if(t=f,!u.length)continue;let[p,A]=il(u,dh,-r,sl),[g,d]=il(A,dh,r,rl),[m,v]=il(g,ad,o,mh);c(m,h*4),c(p,h*4+1),c(d,h*4+2),c(v,h*4+3)}}function wx(n,t,e,i,s){let r=t*4+e;return n==="core"?t===1?r+1:t===0?e===0?0:e:t===2&&e!==0?r+1:t===4&&e===i&&s?17:19:n==="drive"?t===0?e===i||s?r+1:1:t===1&&(e===i||e===3)?r+1:0:n==="fuel"?e===i&&t>=1&&t<=3?s?t:1:e===3&&t===2?12:t===4&&s?15:0:t<2?e===3&&s?5:0:t===4?e===i?17:18:e===0&&!s?8:r+1}function Tx(n,{source:t,energy:e,core:i,field:s},r,o){let a=oe().subVectors(n.max,n.min),l=Math.max(.15,a.x*.78+a.z*.95+a.y*.42),c=oe().subVectors(n.center,t),h=c.length();h<.01&&c.set(n.center.x>=0?1:-1,n.center.y>=0?1:-1,n.center.z>=0?1:-1);let u=c.clone();u.y*=2.1,u.z*=1.45,u.normalize();let f=oe(o.range(-.24,.24),o.range(-.24,.24),o.range(-.24,.24));f.addScaledVector(u,-f.dot(u));let p=u.clone().add(f).normalize(),A=1/(.38+h*1.45);n.drift=p.multiplyScalar(e*A*o.range(.046,.078)/l),n.axis=oe(o()-.5,o()-.5,o()-.5).normalize(),n.spin=o.range(.14,.32)/l,n.start=.064+h*.24+o.range(.024,.121),r==="magazine"&&(n.start+=Math.max(0,.23-n.center.x)*.58),n.duration=o.range(1.05,1.8),n.jet=oe(o()-.5,o()-.5,o()-.5).normalize(),n.jet.dot(u)<.15&&n.jet.addScaledVector(u,.3-n.jet.dot(u)).normalize(),n.after=n.start+o.range(.35,1.89),n.impulse=n.fall||o()<.32?0:e*o.range(.014,.044)/l,n.twist=new se,n.fire=n.center.clone().addScaledVector(n.jet,-Math.min(.068,n.radius*.41)),n.field=s,n.warped=i,n.dead=!1}function os(n,t){let e=ph(n.f,n.rank),i=t()<.5?1:2,s=t()<.5,r=new Map,o=[],a=n.failure==="core"&&n.rank>=3,l=[-.514,...e.cuts,.524],c=oe(-.19,0,0),h=n.failure==="drive"?-.37:n.failure==="magazine"?.16:a?-.19:.04,u=oe(h,.018,a?0:(i===1?-1:1)*e.width*.55),f=a?.86:n.failure==="magazine"?1.32:n.failure==="drive"?1.1:.91;for(let d=0;d<nl;d++){let m=d>>2,v=d%4,M=wx(n.failure,m,v,i,s),_=r.get(M);_||(_={id:M,min:oe(1,1,1),max:oe(-1,-1,-1),center:oe(),offset:oe(),q:new se,fall:a&&m===1},r.set(M,_));let S=e.width,y=S*ss[n.f.family].wide;_.min.min(oe(l[m],v===3?e.top:-.061,v===1?-y:v===2?S:-S)),_.max.max(oe(l[m+1],v===3?.136:e.top,v===1?-S:v===2?y:S)),o.push(_)}let p=[...r.values()];for(let d of p){let m=oe().subVectors(d.max,d.min);d.center.lerpVectors(d.min,d.max,.5),d.radius=.5*m.length(),d.half=m.x*.5,d.wide=m.z*.5,d.high=m.y*.5,Tx(d,{source:u,energy:f,core:a,field:c},n.failure,t)}let A=new Uint8Array(nl);function g(d,m,v){o[d]!==o[m]&&(A[d]|=v,A[m]|=v)}for(let d=0;d<nl;d++)d+4<nl&&g(d,d+4,1<<(d>>2)),d%4===0&&(g(d,d+1,sl),g(d,d+2,rl),g(d,d+3,mh),g(d+3,d+1,sl),g(d+3,d+2,rl));n.breakup={parts:p,cells:o,core:a,source:u,energy:f,open:A,layout:e,field:c}}function Ah(n,t){for(let e of n.breakup.parts)ol(e,t);if(n.breakup.loose)for(let e of n.breakup.loose)ol(e,t)}var Vs=oe();function ol(n,t){let e=Math.max(0,t-n.start),i=1-Math.exp(-e*15),s=i*1.02+e*.36,r=Math.max(0,t-n.after),o=n.tau?uh(e,n.tau):0,a=n.impulse*(n.tau?uh(r,n.tau):1-Math.exp(-r*8)+r*.34);if(n.q.setFromAxisAngle(n.axis,n.spin*(n.tau?o:i*.65+e*.85)),a&&n.q.multiply(n.twist.setFromAxisAngle(n.jet,a*2.8)),Vs.copy(n.center).addScaledVector(n.drift,n.tau?o:s).addScaledVector(n.jet,a),n.warped)if(n.fall){let l=fh(e,.38,n.duration);Vs.lerp(n.field,l),n.dead=l>=1}else{let l=fh(e,.34,1.7)*(1-fh(e,2.52,4.95));Vs.lerp(n.field,l*.22)}if(n.hits){let l=null;for(let c of n.hits){if(t<=c.at)break;Vs.addScaledVector(c.dv,t-c.at),l=c}l&&n.q.setFromAxisAngle(l.axis,l.rate*(t-l.at)).multiply(l.q)}return n.offset.copy(n.center).applyQuaternion(n.q).negate().add(Vs),Vs}function al({cuts:n,width:t,top:e,slope:i},s){let r=0;for(;r<4&&s.x+i*s.y-.14*s.z>n[r];)r++;return r*4+(s.z<-t?1:s.z>t?2:s.y>e?3:0)}var Un=(n,t,e)=>new z(n,t,e),{smoothstep:Ex}=ze,ll=.86;function xh(n,t,e,i={}){let s=i.split!==void 0?!!i.split:e&&Number.isFinite(n.die),r=i.center?i.center.clone():e?s?Un(.204,.006,0):Un(.204,.038,.123):Un(-.19,0,0),o=i.radius??(s?.181:e?.174:.165),a=(i.axis?i.axis.clone():Un(.56,.82,-.48)).normalize(),l=i.drift?i.drift.clone():Un(.009,.018,.011);return{center:r,time:t,radius:o,axis:a,drift:l,bow:s?{pos:Un(),rot:new se,length:n.length}:null}}function Cx(n,t){return n.radius*Ex(t-n.time,0,ll)}function cl(n,t,e){let i=n.breach;return!!i&&e>i.time&&(t.distanceToSquared(i.center)<Cx(i,e)**2||i.bow&&e>=i.time+ll&&t.x>i.center.x||!!Rx(n,t,e))}var Rx=(n,t,e)=>n.loose&&e>=n.loose.from?n.loose.host[n.loose.at(t)]:null;function ud(n,t){let e=Math.max(0,t-n.from),i=e-.9*(1-Math.exp(-e/.9));n.pos.copy(n.base).addScaledVector(n.vel,e);for(let s of n.list)s.q.setFromAxisAngle(s.axis,s.spin*i),s.offset.copy(s.center).applyQuaternion(s.q).negate().add(s.center).addScaledVector(s.drift,i)}var BM=(n,t,e)=>cl(n,t,e+.12),Px=Un(.56,.82,-.48).normalize(),gh=new se;function fd(n,t){let e=n.breach,{bow:i,time:s}=e,r=Math.max(0,t-s-ll),o=r-.7*(1-Math.exp(-r/.7)),a=.21*Math.log1p(o*.89)+.022*o;gh.setFromAxisAngle(e.axis||Px,a),i.rot.copy(n.rot).multiply(gh);let l=(e.center.x+.55)*.55,c=e.drift;i.pos.set(-l,0,0).applyQuaternion(gh),i.pos.x+=l+(c?c.x:.009)*o,i.pos.y+=(c?c.y:.018)*o,i.pos.z+=(c?c.z:.011)*o,i.pos.multiplyScalar(n.length).applyQuaternion(n.rot).add(n.pos)}function NM(n,t){let e=n.breach,i=e.sites=[];if(n.model.rim.length)for(let s=0;s<320&&i.length<26;s++){let{point:r,zone:o}=t.pick(n.model.rim);if(i.some(c=>c.point.distanceToSquared(r)<.025**2))continue;let a=e.center.clone().sub(r).normalize();a.addScaledVector(Un(t()-.5,t()-.5,t()-.5),.85).normalize();let l=ll+(n.rank===4?.242:.115)*i.length+t.range(0,.35);i.push({point:r,n:a,zone:o,delay:l,seed:Math.floor(t()*150),size:t.range(.34,.79)})}}function hd(n,t){for(let{a:e,b:i,box:s}of n){if(!s.containsPoint(t))continue;let r=(t.x-e[0].x)/(i[0].x-e[0].x),o=!0,a=0,l=0;for(let c=0;c<=e.length;c++){let h=c%e.length,u=e[h].y+(i[h].y-e[h].y)*r-t.y,f=e[h].z+(i[h].z-e[h].z)*r-t.z;if(a*f-l*u<0){o=!1;break}a=u,l=f}if(o)return!0}return!1}function dd(n,t){let{radius:e,center:i}=t,s=new br(e,112,64),r=s.attributes.position,o=s.index.array,a=[],l=[],c=n.sections;for(let f=0;f<r.count;f++){let p=Un().fromBufferAttribute(r,f).add(i);p.inside=hd(c,p),a.push(p)}let h=Un();function u(f,p){let A=Un(),g=0,d=1;for(let m=0;m<7;m++){let v=(g+d)*.5;A.lerpVectors(f,p,v),hd(c,A)===f.inside?g=v:d=v}return A}for(let f=0;f<o.length;f+=3){let p=a[o[f]],A=a[o[f+2]],g=a[o[f+1]];if(!p.inside&&!A.inside&&!g.inside)continue;let d=[],m=g,v;for(let _ of[p,A,g])_.inside!==m.inside&&(v=u(m,_),d.push(v)),_.inside&&d.push(_),m=_;let M=al(n.layout,h.copy(p).add(A).add(g).divideScalar(3));v&&l.push({point:v,zone:M}),n.poly(d,4535603,-1-M)}return s.dispose(),l}var{smoothstep:Fn,clamp:FM}=ze,Dx=(n,t,e)=>new z(n,t,e);var pd={pincer:{fx:1,fz:1.48,cx:1,cz:1.38,br:1,weave:0},spearhead:{fx:1.58,fz:.42,cx:1.55,cz:.48,br:.84,weave:0},defense:{fx:.34,fz:.72,cx:.25,cz:.45,br:1.24,weave:0},game:{fx:0,fz:0,cx:0,cz:0,br:.42,weave:0},swarm:{fx:1.26,fz:1.08,cx:1.15,cz:1.15,br:.94,weave:26}};function md(n,t,e){let i=n.maneuver,s=n.f.sign,r=pd[n.f.plan]||pd.pincer,o=i.flank,a=n.rank<3,l=Fn(t,i.start,i.start+26),c=Fn(t,i.start+28,i.start+59),h=Fn(t,Math.min(n.link.down,n.f.blackout),Math.min(n.link.down,n.f.blackout)+12),u=Fn(t,i.retreat,i.retreat+22),f=Fn(t,i.start-2+i.turn,i.start+18+i.turn)*(1-Fn(t,i.start+52,i.start+84)),p=a?1:n.rank===3?.58:.15;if(i.slot){let d=Fn(t,Math.max(12,i.start-6),i.start+19)*(1-Fn(t,i.lead.die,i.lead.die+10))*(1-h);e.addScaledVector(i.slot,d),e.x-=s*.21*t*d,e.z+=s*t*(1.03*Math.sin(n.yaw)-.82*Math.sin(i.lead.yaw))*d}i.approach&&(e.x-=s*i.approach*(1-Fn(t,1.5,10.5))),e.x+=s*(p*(68*r.fx*l+21*r.cx*c)-u*(n.rank===4?33:81)),e.z+=s*o*p*(91*r.fz*l-134*r.cz*c),r.weave&&(e.z+=p*r.weave*Math.sin(t*.12+n.phase)*l),e.z+=h*p*39*Math.sin(n.phase),e.x+=h*p*29*Math.cos(n.phase);let A=0;for(let{end:d,side:m,evasion:v}of i.dodges){let M=t-d;if(M<-3.8||M>6)continue;let _=Fn(M,-3.8,0)*(1-Fn(M,0,6));e.addScaledVector(v,_),A+=m*.31*_}return{yaw:(a?o*(.59*c-.38*l)+h*.54*Math.sin(n.phase):f*r.br*(n.rank===4?.78:1.04)+h*.32*Math.sin(n.phase))+u*.54,bank:A+.19*o*Math.sin(l*Math.PI)*p}}var hl=Dx();function Ad(n,t,e,i){let s=n.systems?.drive.down??1/0,r=Math.max(0,t-s),o=t-r,a=md(n,o,e.setScalar(0));if(md(n,o-.05,hl.setScalar(0)),hl.subVectors(e,hl).multiplyScalar(20),i.add(hl),t>s){e.addScaledVector(i,r);let l=r-1.6*(1-Math.exp(-r/1.6));a.yaw+=.087*l,a.bank+=.18*Math.sin(l*.17)}return a}var{clamp:Sn,lerp:Ix,smoothstep:Gr}=ze,bn=(n,t,e)=>new z(n,t,e),HM=new Set(["driver","swarm","arc","vortex","prism","shard"]);var Lx={driver:1.7,arc:.62,vortex:1.05,swarm:0,prism:1.35,shard:0};var WM=6,XM=12;var Kn=(n,t)=>{let e=Math.sin(n*12.9898+t*78.233)*43758.5453;return e-Math.floor(e)},_h=new se,Oi=bn(),ul=bn(),Hs=bn();function YM(n,t,e){_h.copy(n.rot).invert();let i=[.55,.19,ss[n.f.family].core].map(r=>1/(r*n.length));Oi.subVectors(t,n.pos).applyQuaternion(_h),Oi.set(Oi.x*i[0],Oi.y*i[1],Oi.z*i[2]),Hs.subVectors(e,n.pos).applyQuaternion(_h),Hs.set(Hs.x*i[0],Hs.y*i[1],Hs.z*i[2]),ul.subVectors(Hs,Oi);let s=Sn(-Oi.dot(ul)/ul.lengthSq(),0,1);return Oi.addScaledVector(ul,s).lengthSq()<1}function qM(n,t){let e=n.gun.model;if(n.kind==="swarm"||n.kind==="shard"){let i=e.ramp??[.16,.045,.2];return t.set(i[0]-.02*(n.pack??0),i[1]+.012,n.side*(i[2]+.02))}if(n.kind==="arc"){let i=Math.max(0,(e.turrets??[]).findIndex((s,r)=>s==="ion"&&e.pivots[r].y>0));return t.copy(e.pivots[i]).y+=.045,t}if(!e.prow){let i=e.geo.attributes.position,s=e.prow=bn(-1,0,0);for(let r=0;r<i.count;r++)Math.abs(i.getZ(r))<.035&&i.getX(r)>s.x&&s.set(i.getX(r),i.getY(r),0)}return t.copy(e.prow).x+=n.kind==="vortex"?.05:.014,t}var gd=bn(),fl=bn(),dl=bn(),vh=[0,0];function yd(n,t){return vh[0]=n.t+t*.045,vh[1]=n.end+t*.037,vh}var Mh=1/1.55,QM=(n,t,e)=>((e-n.t)/Mh+Kn(n.seed+13,t))%1;function ZM(n,t){let[e,i]=yd(n,t),s=[],r=e+(i-e)*.4,o=e+(i-e)*.86;for(let a=Math.ceil((r-n.t)/Mh+Kn(n.seed+13,t));;a++){let l=n.t+(a-Kn(n.seed+13,t))*Mh;if(l>=o)return s;s.push(l)}}function JM(n,t,e,i,s,r){let[o,a]=yd(n,s),l=n.target,c=Sn((i-o)/(a-o),0,1),h=Kn(n.seed,s+1),u=Kn(n.seed+3,s+7),f=l.length,p=Gr(c,.83,1),A=n.side*(1.7+h*.5)*(c-.3)*9.2+n.seed+s*.22;gd.set(Math.cos(A)*(.62+.05*u)*f,(Math.sin(A*1.31+h*6)*.13+.17*(n.pack%2?1:-1))*f,Math.sin(A)*(.36+.09*h)*f+Math.sign(Math.sin(A))*4).applyQuaternion(l.rot).add(l.pos);let g=Gr(c,.02,.42);fl.set(.18,(u-.5)*.55,n.side*(.62+.3*h)).applyQuaternion(n.gun.rot).multiplyScalar(n.gun.length*.62),dl.copy(t).addScaledVector(fl,1-(1-Sn(c*4.6,0,1))**2),r.lerpVectors(dl,gd,g);let d=Math.sin(g*Math.PI)*9+2.1;return r.x+=d*Math.sin(i*2.3+h*17),r.y+=d*Math.sin(i*2.9+u*23),r.z+=d*Math.cos(i*2.1+h*31),r.lerp(e,p*p)}var $M=(n,t)=>Kn(n.seed+9,t)<.2?Ix(.44,.8,Kn(n.seed+5,t)):1;function KM(n,t,e,i,s){let r=Sn((i-n.t)/(n.end-n.t),0,1);return s.lerpVectors(t,e,r*r*(1.6-.6*r)*.82+r*.18)}var jM=(n,t)=>n.gun.length*.028+Gr(t,0,.5)*(6.5+n.gun.length*.018),xd=bn(),Ws=bn(),kr=bn(),_d=bn();function t3(n,t,e,i,s){let r=n.gun.length,o=Sn((i-n.t)/Lx.prism+1,0,1),a=1-(1-o)**3;xd.set(1,0,0).applyQuaternion(n.gun.rot),s[0].copy(t).addScaledVector(xd,(r*.16+7)*a),Ws.subVectors(e,s[0]);let l=Math.max(1,Ws.length());Ws.divideScalar(l),kr.set(0,1,0).cross(Ws).normalize(),_d.crossVectors(Ws,kr);let c=Sn(l*.085,8,20)*a,h=n.seed+(i-n.t)*.55*n.side;for(let u=0;u<3;u++){let f=h+u*Math.PI*2/3;s[u+1].copy(s[0]).addScaledVector(Ws,Sn(l*.2,16,46)*a).addScaledVector(kr,Math.cos(f)*c).addScaledVector(_d,Math.sin(f)*c)}return s}function e3(n,t,e,i,s){let r=n.target,o=Gr(e,n.t,n.end);if(n.shield?.deflect){let a=r.fieldSize;return kr.copy(n.hit.spots[i]).divide(a).setY(0).normalize(),s.copy(n.shield.local).divide(a).lerp(kr,(1-o)*.45).normalize().multiply(a),s.multiplyScalar(r.length).applyQuaternion(r.rot).add(r.pos)}return s.copy(n.hit.spots[i]).multiplyScalar(r.length).applyQuaternion(r.rot).add(r.pos),s.lerp(t,o)}var Bx=(n,t)=>n.t+t*.055,Md=(n,t)=>n.end-1.14+t*.052,Nx=(n,t)=>Md(n,t)+.3,n3=(n,t)=>n.end+t*(n.shield?.deflect?.013:.075);function vd(n,t,e){let i=n.target;if(n.shield?.deflect){if(e.copy(n.shield.local),t){let s=i.fieldSize,r=Sn(n.hit.needles[t-1].x/s.x,-.9,.9);e.divide(s),e.x=0,e.lengthSq()<.01&&e.set(0,1,0),e.setLength(Math.sqrt(1-r*r)).setX(r).multiply(s)}}else e.copy(t?n.hit.needles[t-1]:n.hit.local);return e.multiplyScalar(i.length).applyQuaternion(i.rot).add(i.pos)}var yh=bn();function Ox(n,t,e){let i=t%2?-1:1,s=Math.ceil(t/2);return e.set(Sn(n.at+i*s*.075,-.5,.5),.5+.07*Math.cos(s*1.3+n.seed),n.side*(.3+.05*Math.sin(t*2.1)))}function i3(n,t,e,i,s){if(e>=Nx(n,i))return vd(n,i,s);let r=n.target,o=Bx(n,i),a=n.end-1.55,l=Sn((e-o)/(a-o),0,1);Ox(n,i,yh).multiplyScalar(r.length).applyQuaternion(r.rot).add(r.pos),fl.set(.1+.2*Kn(n.seed,i),.45+.35*Kn(n.seed+3,i),(i%2?-1:1)*(.15+.4*Kn(n.seed+7,i))).applyQuaternion(n.gun.rot).multiplyScalar(n.gun.length*.4),dl.copy(t).addScaledVector(fl,1-(1-Sn(l*3.6,0,1))**2),s.lerpVectors(dl,yh,Gr(l,.06,1));let c=Sn((e-Md(n,i))/.3,0,1);return c?s.lerp(vd(n,i,yh),c*c):s}var{clamp:Al,smoothstep:Ux}=ze,Xs=(n,t,e)=>new z(n,t,e);var Sh=176;var Fx=[.2,.31,.26],zx=[.17,.2,.18],Vr=Xs(),Hr=Xs(),kx=Xs();function bd(n,t,e,i,s,r,o,a,l=kx){let c=n.length*.34,h=s.length*.34,u=t.x-r.x,f=t.y-r.y,p=t.z-r.z,A=e.x*o.x+e.y*o.y+e.z*o.z,g=e.x*u+e.y*f+e.z*p,d=o.x*u+o.y*f+o.z*p,m=1-A*A,v=m>.01?Al((A*d-g)/m,-c,c):0,M=Al(d+A*v,-h,h);v=Al(A*M-g,-c,c),Vr.copy(t).addScaledVector(e,v),Hr.copy(r).addScaledVector(o,M),l.subVectors(Hr,Vr);let _=l.length();return _<.001?l.set(0,n.id<s.id?1:-1,0):l.divideScalar(_),_-Sd(n,e,i,l)-Sd(s,o,a,l)}function Sd(n,t,e,i){let s=t.dot(i),r=e.dot(i),o=Math.sqrt(Math.max(0,1-s*s-r*r));return n.length*Math.hypot(s*.17,r*zx[n.f.family],o*Fx[n.f.family])}function Gx(n,t,e,i){let s=Al(t+1,1,Sh-3),r=Math.min(Math.floor(s),Sh-3),o=s-r,a=1-o,l=a*a*a/6,c=(3*o*o*o-6*o*o+4)/6,h=(3*a*a*a-6*a*a+4)/6,u=o*o*o/6,f=-a*a/2,p=(3*o*o-4*o)/2,A=-(3*a*a-4*a)/2,g=o*o/2,d=(r-1)*3;e.x+=l*n[d]+c*n[d+3]+h*n[d+6]+u*n[d+9],e.y+=l*n[d+1]+c*n[d+4]+h*n[d+7]+u*n[d+10],e.z+=l*n[d+2]+c*n[d+5]+h*n[d+8]+u*n[d+11],i.x+=f*n[d]+p*n[d+3]+A*n[d+6]+g*n[d+9],i.y+=f*n[d+1]+p*n[d+4]+A*n[d+7]+g*n[d+10],i.z+=f*n[d+2]+p*n[d+5]+A*n[d+8]+g*n[d+11]}var pl=Xs(),ml=Xs(),ue={bank:0,yaw:0,pitch:0,charge:0,turn:0,run:Xs()};function wd(n,t,e,i){ue.bank=ue.yaw=ue.pitch=ue.charge=0;let s=n.systems?.drive.down??1/0,r=Math.min(t,s);if(pl.setScalar(0),ml.setScalar(0),Gx(n.lane,r,pl,ml),t>s&&pl.addScaledVector(ml,t-s),e.add(pl),i.add(ml),n.shoves)for(let a of n.shoves){let l=t-a.t;if(l<=0)continue;let c=Math.exp(-l/a.tau);e.addScaledVector(a.push,a.tau*(1-c)),(!n.ram||t<n.ram.from)&&i.addScaledVector(a.push,c),ue.yaw+=a.yaw*(1-Math.exp(-l/2.6)),ue.bank+=a.roll*Math.sin(l*1.15)*Math.exp(-l/3.4)}let o=n.ram;if(o&&t>o.from){let a=o.to-o.from,l=Math.min(1,(t-o.from)/a);e.addScaledVector(o.delta,l**2.2),ue.run.copy(i).addScaledVector(o.delta,2.2/a),i.addScaledVector(o.delta,2.2*l**1.2/a),ue.charge=Ux(l,0,.82),ue.bank+=.5*Math.sin(l*5.2)*l*(1-l*.4)}return ue}var a3=new Float32Array(Sh*3);var Vx=[[28,32,37,47,140,47,37,32,28,35,40,59,151,163,64,65,44,39,81,82,63,151,155,68,65,47,155,81,82,63,140,150,67,59,47,155,49,53,66,65,138,65,59,50,65,39,50,64,73,66,74,58,50,43,37,42,104,146,63,146,104,47,42,37,52,64,116,51,116,64,48,41,35,42,57,112,44,45,44,43,39,47,51,52,44,42,51,52,51,47,47,62,64,47,41,51,64,62,47,29,31,42,48,51,51,30,29,31,19,31,42,48,44,42,26,25,23],[35,39,46,138,60,138,46,39,35,49,57,147,157,93,157,147,59,48,106,90,143,154,91,154,143,59,52,106,90,134,148,89,148,134,57,52,58,63,74,95,95,99,69,57,50,44,53,70,74,92,96,65,54,48,45,51,104,146,90,146,104,50,45,46,51,64,116,87,116,64,50,46,44,44,58,112,78,85,51,47,41,60,62,59,56,65,72,58,62,60,61,66,69,94,124,87,62,66,61,40,68,64,126,153,126,67,68,44,32,35,47,121,144,121,54,39,36],[48,77,90,141,155,141,90,77,48,67,71,93,150,160,150,90,77,63,106,110,100,128,145,128,95,77,66,144,148,97,162,153,162,97,75,69,90,98,101,162,153,162,104,75,70,64,75,94,160,153,162,96,73,68,69,73,140,181,153,181,140,77,66,69,69,95,162,153,162,97,73,65,66,76,115,203,153,159,92,69,64,67,68,88,162,153,159,83,68,67,67,71,84,109,109,109,84,71,67,19,15,13,104,112,104,13,15,19,19,15,14,98,101,98,14,15,19],[39,44,56,128,182,128,66,44,39,55,63,74,149,192,149,78,65,51,56,59,82,152,178,152,81,60,53,50,59,84,173,190,173,83,61,54,56,84,116,173,180,173,82,61,57,49,68,116,173,189,173,80,60,53,56,68,116,180,151,180,92,59,52,54,70,116,173,150,173,83,56,53,55,84,116,213,189,173,72,55,54,62,64,84,173,148,173,69,64,62,62,66,88,173,178,173,63,66,62,42,69,64,147,177,147,53,69,38,27,58,64,95,140,48,42,33,31],[36,0,0,0,0,282,0,0,0,157,44,33,33,36,249,23,23,23,139,42,35,29,26,233,24,25,83,101,43,72,109,112,213,35,39,103,56,37,34,109,152,196,39,45,104,31,31,30,99,135,176,43,50,53,25,25,133,153,142,156,133,48,51,21,23,21,148,131,148,126,43,46,23,24,22,22,100,119,75,35,36,39,42,47,59,74,80,52,62,37,48,51,55,60,64,60,54,62,47,29,28,36,33,26,21,0,0,0,0,0,0,0,0,0,0,0,0],[38,126,0,78,88,63,0,126,0,55,116,51,78,89,62,52,116,27,52,78,58,65,76,69,58,75,30,48,46,45,70,83,50,41,45,47,44,42,45,128,169,41,45,51,55,38,37,36,34,199,41,48,57,60,31,31,30,185,273,185,46,54,57,27,28,40,180,268,180,41,48,51,28,29,51,124,260,137,35,40,41,39,42,48,79,248,59,48,41,37,48,51,55,60,220,59,54,50,47,30,23,34,28,194,0,0,0,0,0,0,0,0,99,0,0,0,0],[41,32,32,81,109,101,76,32,32,69,68,50,41,178,151,43,35,35,67,68,178,137,237,200,44,45,46,66,119,117,75,276,53,57,63,66,62,77,79,129,285,56,62,70,74,57,56,69,50,286,58,66,76,79,48,48,46,257,281,240,62,72,74,42,44,40,226,267,226,56,64,66,42,43,38,37,245,40,48,53,55,44,43,46,203,224,61,48,41,40,48,51,55,167,195,59,54,50,47,35,28,0,43,167,0,0,0,0,0,0,0,109,121,0,0,0,0],[39,22,22,22,105,22,22,22,22,60,233,42,32,177,30,37,35,30,57,212,126,118,220,51,34,35,35,54,57,185,107,258,52,46,51,54,50,49,158,133,283,46,51,58,62,44,43,93,106,302,63,54,63,67,37,37,36,262,307,262,52,60,63,32,33,31,250,301,250,46,54,56,33,34,30,30,291,33,40,44,46,39,42,48,59,273,61,48,41,37,48,51,55,60,237,59,54,50,47,32,24,0,42,197,0,0,0,0,0,0,0,0,131,0,0,0,0],[40,39,41,75,38,42,19,19,43,50,60,29,78,106,30,22,22,42,65,63,50,77,109,9,6,42,49,63,65,53,71,121,14,33,60,54,62,63,52,40,109,24,46,59,60,60,60,50,133,105,133,47,59,58,58,56,47,160,96,160,46,57,56,56,51,43,155,85,155,43,54,54,54,47,39,122,37,28,40,50,52,49,63,36,28,37,28,36,48,50,52,63,44,15,12,18,44,62,52,28,37,35,21,8,5,24,31,33,21,18,3,4,5,4,3,22,25],[0,0,0,114,120,0,0,0,0,5,5,119,102,109,2,2,1,1,9,10,127,110,106,109,112,5,5,30,134,131,115,112,111,110,24,22,21,136,132,111,107,107,116,19,17,23,25,123,148,105,148,115,20,18,30,32,182,175,104,175,182,109,22,14,15,163,160,97,160,163,105,13,9,10,101,157,93,94,106,6,5,77,68,93,92,102,89,99,68,77,80,85,73,85,83,82,45,85,80,56,31,35,77,84,72,35,31,56,0,0,0,61,68,0,0,0,0],[103,90,0,0,143,154,0,0,0,115,87,26,21,140,129,5,4,4,134,161,14,0,190,146,150,0,0,131,162,19,183,192,143,151,0,0,129,99,27,22,134,134,147,5,5,124,94,35,192,130,192,106,93,11,121,86,28,237,127,237,104,92,5,118,38,33,221,119,221,101,91,8,100,30,25,167,113,106,96,88,2,95,77,26,19,116,98,90,85,95,98,87,0,63,98,86,0,95,98,74,0,0,0,95,0,0,0,74,0,0,0,0,77,0,0,0,0],[34,56,29,118,136,107,12,29,34,93,44,31,83,121,101,25,31,28,117,50,40,37,112,37,40,50,90,116,52,42,92,117,92,42,169,107,113,176,216,90,254,256,42,187,106,110,185,216,261,254,260,217,185,103,107,175,213,248,254,255,207,183,101,92,42,191,171,113,171,191,169,98,81,39,32,149,97,29,32,39,84,83,72,30,27,100,27,29,72,83,86,88,23,22,83,22,23,88,86,62,21,17,15,75,15,16,21,62,12,12,10,9,61,9,10,12,11]];function bh(n,t,e,i){let s=Math.max(0,Math.min(12,Math.round((t+.45)/.075)))*9,r=Vx[n.f.family*4+n.rank-1],o=Math.atan2(Math.abs(i),e)/(Math.PI/8),a=Math.max(0,Math.min(7,Math.floor(o)));return(r[s+a]+(r[s+a+1]-r[s+a])*(o-a))/1e3*n.length}var Hx=[[0,-340,-20,0,60,0,-420,0,0,40,0,-480,0,0,30,1,-380,10,-110,40,1,-350,0,-40,50,1,-330,10,-120,40,1,-420,0,-40,30,1,-430,10,-130,20,2,-330,10,120,40,2,-380,10,120,40,2,-350,0,40,40,2,-400,0,40,40,2,-440,10,120,20,3,-310,40,10,20,3,-350,40,20,10,3,-320,40,-30,10,4,-180,-10,0,70,4,-270,-10,0,60,4,-100,-10,0,40,5,-290,10,-120,40,5,-160,0,-40,50,5,-210,10,-110,30,5,-270,0,-40,30,5,-100,-10,-40,30,5,-230,0,-40,30,6,-260,10,110,40,6,-180,0,40,50,6,-190,10,120,30,6,-260,-10,40,30,6,-100,-10,40,30,7,-270,40,0,40,7,-210,40,0,40,7,-310,40,-30,20,7,-160,40,-20,10,7,-160,40,20,10,8,30,0,0,40,8,-40,0,0,40,8,90,-10,0,40,8,0,-30,-30,20,9,10,40,-90,30,9,0,-40,-110,30,9,10,-20,-50,30,9,40,-40,-90,30,9,-50,0,-40,30,9,40,20,-40,30,10,10,40,90,30,10,10,-40,100,30,10,30,-20,50,30,10,-20,20,40,30,10,40,20,40,30,10,50,40,110,20,11,40,40,20,10,11,0,40,30,10,11,60,40,20,10,11,-70,40,20,10,11,30,40,-30,10,11,0,40,-30,10,12,250,-10,0,40,12,150,0,0,40,12,300,0,0,40,12,200,0,0,40,13,170,30,-90,20,13,150,20,-40,20,13,130,30,-90,20,13,180,-10,-40,10,13,230,-10,-40,10,13,260,-10,-40,10,14,160,30,80,20,14,150,20,40,20,14,190,20,80,20,14,130,30,90,20,14,190,0,40,10,14,290,-50,40,10,15,280,40,20,20,15,280,40,-30,20,15,240,40,-20,10,15,240,40,10,10,15,170,40,-10,10,16,330,-10,0,40,16,410,0,-10,30,16,470,0,-10,30,16,390,0,30,20,16,430,10,30,20,16,310,30,-20,20,17,340,0,-40,20,17,380,0,-40,20,17,420,0,-40,10,17,310,30,-40,10,17,320,-40,-40,10,17,450,0,-40,10,18,390,0,40,10,18,420,0,40,10,18,350,-10,40,10,18,400,20,40,10,18,370,-10,40,10,18,350,10,40,10,19,310,40,20,20,19,310,40,-30,20],[0,-360,0,0,50,0,-420,0,0,50,0,-300,-10,0,50,0,-480,0,0,30,1,-340,-60,-110,40,1,-350,0,-50,40,1,-390,60,-110,30,1,-400,-60,-110,30,1,-340,60,-110,40,1,-410,-10,-50,30,2,-350,-60,100,30,2,-380,50,100,30,2,-350,-10,50,40,2,-330,60,110,30,2,-300,-60,100,30,2,-410,-60,100,30,3,-320,50,30,10,3,-320,50,-30,10,3,-320,50,0,10,3,-350,50,30,10,4,-250,20,0,80,4,-140,0,20,60,4,-80,0,-20,50,5,-170,0,-60,40,5,-280,-60,-110,40,5,-290,0,-50,40,5,-300,50,-100,30,5,-240,50,-100,30,5,-90,-10,-60,40,6,-160,0,50,50,6,-260,60,110,30,6,-250,-60,100,30,6,-270,-10,50,40,6,-90,-20,70,30,6,-200,60,100,20,7,-250,50,-10,50,7,-180,50,0,30,7,-300,80,0,20,7,-310,50,-20,20,8,60,0,0,50,8,-50,0,0,50,8,10,0,40,50,8,10,0,-40,50,8,120,-10,0,40,9,20,-30,-80,40,9,30,40,-100,30,9,-50,-10,-60,40,9,60,0,-50,40,9,0,40,-70,30,9,-10,40,-120,20,10,0,-30,80,40,10,10,40,100,30,10,60,-20,70,30,10,30,20,50,30,10,40,-40,110,30,10,-60,0,50,40,12,250,-20,0,50,12,130,0,-10,50,12,190,0,0,40,12,310,-10,20,60,12,280,30,-30,30,13,270,-10,-50,30,13,140,-20,-60,20,13,140,30,-90,20,13,190,-20,-60,20,13,180,30,-90,20,13,220,-10,-50,20,14,310,0,60,40,14,160,30,80,20,14,160,-20,60,20,14,210,-20,50,20,14,260,-10,50,30,14,320,-10,110,20,15,240,50,-20,10,15,270,50,-20,10,15,240,50,10,10,15,270,50,10,10,15,290,50,-20,10,15,290,50,10,10,16,350,0,-30,70,16,430,0,10,40,16,490,0,-20,30,16,490,-10,30,30,17,350,0,-70,50,17,460,0,-70,40,17,390,-10,-120,30,17,350,0,-130,30,17,410,0,-60,40,17,450,-10,-120,20,18,350,0,70,50,18,420,-10,110,40,18,450,0,70,40,18,360,0,130,30,18,490,0,100,20,19,320,50,-30,20,19,310,50,10,10,19,340,50,30,10,19,350,50,-30,10,19,310,50,30,10,19,330,50,0,10],[0,-320,20,10,90,0,-410,-10,-20,50,0,-410,-10,50,50,0,-450,40,-40,30,0,-450,40,30,30,0,-470,-50,-50,20,1,-420,0,-110,50,1,-360,0,-110,50,1,-490,0,-110,30,1,-310,-10,-70,60,2,-360,0,100,50,2,-430,0,110,50,2,-300,0,70,60,2,-490,0,110,30,3,-320,60,20,50,3,-440,60,40,20,3,-440,60,-50,20,3,-490,60,-50,10,3,-490,60,40,10,3,-410,60,-20,10,4,-200,10,0,90,4,-100,0,-10,70,4,-300,20,0,90,5,-230,0,-80,70,5,-130,-10,-80,70,5,-310,0,-70,70,5,-140,50,-140,20,5,-190,50,-140,20,5,-250,-50,-140,20,6,-120,0,70,70,6,-250,0,70,70,6,-60,-30,120,40,6,-200,40,130,30,6,-160,-40,130,30,6,-220,-50,140,20,7,-210,60,-20,60,7,-270,60,20,70,7,-220,130,20,30,7,-240,130,-20,30,7,-140,60,30,30,7,-140,60,-30,30,8,10,0,10,70,8,110,0,0,70,8,-70,0,-20,70,8,50,0,-60,70,9,60,0,-70,70,9,-20,10,-90,60,9,10,-50,-120,50,9,20,50,-130,40,9,-70,-30,-120,40,9,100,-40,-130,30,10,30,0,80,60,10,-20,50,120,40,10,120,0,70,70,10,0,-50,120,50,10,30,50,130,40,10,-60,0,70,70,11,-70,60,-50,10,11,-40,60,-50,10,11,-20,60,-30,10,11,-60,60,-20,10,11,-40,60,0,10,11,-60,60,20,10,12,250,0,-10,70,12,150,0,-10,70,12,190,0,60,60,13,180,20,-90,60,13,260,-10,-70,50,13,110,0,-90,50,13,200,-40,-130,30,13,130,50,-140,30,13,170,70,-180,20,14,180,10,80,60,14,270,-10,70,50,14,190,-40,130,30,14,150,50,130,30,14,220,40,130,30,14,130,60,80,20,15,150,60,60,20,15,130,60,-50,10,15,150,60,-20,10,15,240,60,-20,10,15,270,60,-20,10,15,240,60,10,10,16,320,0,-10,70,16,430,0,-60,30,16,490,0,-60,30,16,390,-10,60,20,16,440,-10,60,20,16,490,0,60,20,17,350,0,-80,40,17,440,0,-70,40,17,300,20,-70,40,17,310,-30,-80,30,17,390,-30,-80,20,17,390,30,-80,20,18,360,0,80,40,18,440,0,70,30,18,320,30,70,30,18,410,-30,70,20,18,410,30,70,20,18,330,-40,70,20,19,300,60,-20,10,19,320,60,0,10,19,300,60,20,10,19,320,60,-30,10,19,320,60,20,10],[0,-380,0,30,60,0,-390,0,-40,60,0,-320,0,-10,60,0,-450,-10,40,40,0,-310,-10,60,40,1,-350,0,-150,50,1,-430,0,-140,40,1,-400,-10,-80,20,1,-340,-10,-80,20,1,-480,0,-140,20,1,-400,-30,-170,20,2,-390,0,140,40,2,-440,0,140,40,2,-330,0,140,40,2,-360,-10,80,30,2,-280,-20,140,30,2,-310,-10,80,20,4,-190,10,-30,60,4,-280,0,-20,60,4,-120,0,40,60,4,-230,-10,50,50,4,-110,0,-30,60,5,-230,-20,-150,40,5,-150,-20,-150,40,5,-300,20,-130,30,5,-110,20,-140,40,5,-210,0,-80,40,5,-290,-20,-140,30,6,-210,10,120,40,6,-80,0,120,40,6,-120,20,140,40,6,-260,-20,150,40,6,-180,-20,150,40,6,-110,-30,150,30,7,-230,70,-50,30,7,-160,70,-50,30,7,-200,120,-50,20,7,-250,110,-50,20,7,-200,70,30,10,7,-200,70,60,10,8,-30,0,-10,60,8,90,0,20,60,8,40,0,-50,60,8,20,0,40,60,8,-60,20,50,40,9,0,-30,-130,60,9,40,30,-140,50,9,80,-20,-150,40,9,-80,-20,-150,40,9,-20,40,-150,40,9,40,0,-80,60,10,30,-30,130,60,10,-10,30,110,50,10,120,-30,140,30,10,50,40,140,40,10,130,20,140,40,10,-40,-30,140,30,11,-40,60,40,10,11,40,60,40,10,11,-70,60,10,10,11,-20,60,10,10,11,10,60,10,10,11,60,60,10,10,12,240,0,10,70,12,130,0,0,60,12,180,0,-50,50,12,300,-10,-40,50,12,170,0,60,40,13,150,30,-140,40,13,160,-20,-150,40,13,240,-30,-140,30,13,230,20,-140,30,13,280,-30,-140,30,13,110,-30,-140,30,14,140,30,140,40,14,210,20,130,30,14,290,-20,140,30,14,190,-30,140,30,14,270,20,140,30,14,250,-30,130,30,15,190,60,60,20,15,140,60,70,20,15,120,70,30,10,15,190,70,20,10,15,140,70,10,10,15,160,70,30,10,16,320,0,0,60,16,450,0,0,30,16,400,0,10,30,16,500,0,0,20,16,430,40,30,20,16,380,30,30,30,17,340,-20,-130,30,17,320,20,-130,30,17,370,20,-140,30,17,400,-30,-130,20,17,300,-30,-140,30,17,290,30,-170,20,18,350,20,130,30,18,360,-20,130,30,18,410,-30,120,20,18,450,10,110,10,18,400,20,110,10,18,420,20,130,10,19,310,60,-10,10,19,330,60,10,10,19,330,60,-20,10,19,300,60,10,10,19,350,60,10,10],[0,-360,0,0,30,0,-320,10,0,30,0,-420,0,0,20,1,-430,-90,-260,20,1,-460,-90,-260,20,1,-390,-80,-240,10,1,-360,-80,-230,10,2,-450,-90,260,20,2,-320,-70,220,20,2,-420,-90,250,20,2,-360,-80,230,10,2,-390,-80,240,10,3,-300,70,0,10,3,-300,100,0,10,3,-360,40,0,10,3,-330,40,0,10,3,-300,40,0,10,3,-330,80,0,10,4,-210,10,-10,60,4,-130,-10,0,40,4,-280,0,0,30,4,-80,-10,0,40,4,-280,-60,0,20,4,-250,10,50,30,5,-150,-50,-160,30,5,-190,20,-90,20,5,-150,10,-100,30,5,-200,-60,-170,30,5,-230,10,-80,20,5,-260,-70,-190,20,6,-100,-50,140,40,6,-150,10,110,30,6,-180,-60,170,30,6,-220,10,80,20,6,-60,10,100,30,6,-250,-70,190,20,7,-230,60,0,20,7,-190,40,0,20,7,-270,50,0,10,7,-260,80,-10,10,7,-240,40,40,10,7,-210,40,40,10,8,-50,-20,0,30,8,20,-10,0,30,8,80,-10,0,30,8,-20,10,0,20,8,-10,-40,0,20,8,120,-20,50,20,9,30,-30,-100,40,9,-10,40,-110,40,9,-20,-30,-110,50,9,60,40,-110,40,9,-100,-50,-140,40,9,80,-30,-90,40,10,50,-30,100,40,10,-10,-40,110,50,10,0,40,110,40,10,100,0,90,40,10,50,50,100,30,10,-40,10,100,40,12,270,0,0,50,12,200,0,0,30,12,140,-10,0,30,12,190,-10,40,30,12,190,-10,-40,30,12,130,-20,-50,20,13,140,-20,-70,40,13,210,-10,-60,30,13,100,-40,-100,30,13,110,0,-110,20,14,150,-20,70,30,14,200,-20,60,30,14,120,-40,90,20,14,240,-10,60,10,15,270,40,-30,10,15,260,40,0,10,15,280,40,20,10,15,290,40,-10,10,16,320,0,-10,30,16,320,0,30,20,16,300,0,-50,20,16,360,20,0,10,16,360,0,-20,10,16,350,0,20,10],[0,-320,10,-10,40,0,-390,0,0,30,0,-390,0,60,30,0,-330,0,40,30,0,-410,0,-60,30,0,-430,0,60,30,1,-400,0,-70,30,1,-460,0,-70,20,1,-340,0,-70,20,2,-400,0,70,20,2,-450,0,70,20,2,-350,0,70,20,3,-360,60,-40,10,3,-330,60,-30,10,3,-390,80,-40,10,3,-410,100,-40,10,3,-340,60,30,10,3,-300,60,30,10,4,-190,0,-10,50,4,-100,-10,0,40,4,-280,0,-20,50,4,-190,10,50,30,4,-270,0,50,20,4,-140,10,50,20,5,-110,10,-120,30,5,-190,10,-70,30,5,-160,10,-130,20,5,-140,20,-80,20,5,-120,10,-170,20,5,-110,10,-80,20,6,-60,0,130,40,6,-110,10,130,30,6,-190,10,70,30,6,-160,10,120,20,6,-130,20,80,20,6,-90,10,180,20,8,-30,-10,0,40,8,30,-20,0,40,8,100,-10,0,40,8,-80,-30,0,40,8,120,10,40,30,9,10,50,-150,40,9,-50,0,-140,50,9,20,-50,-150,40,9,70,30,-140,30,9,70,-40,-140,30,9,60,20,-270,20,10,30,40,140,40,10,40,-40,140,40,10,-50,0,140,50,10,90,10,130,30,10,-10,-70,130,30,10,100,-40,130,30,12,260,0,0,50,12,150,0,0,30,12,190,0,-10,30,12,120,10,-50,30,12,150,10,50,20,12,200,0,50,20,13,200,10,-100,30,13,240,10,-230,30,13,110,-10,-130,30,13,150,20,-90,20,13,170,10,-250,20,13,240,10,-150,20,14,210,10,130,30,14,290,0,200,30,14,220,10,230,30,14,170,10,90,20,14,160,10,130,20,14,170,10,240,20,16,320,0,-10,30,16,320,0,30,20,16,300,-20,-40,20,16,440,0,60,10,16,360,20,10,10,16,440,0,-60,10,17,350,0,-170,30,17,300,0,-200,30,17,400,0,-120,30,17,430,-10,-80,20,18,360,0,160,30,18,400,0,120,30,18,430,-10,80,20],[0,-310,10,-10,60,0,-400,0,-10,30,0,-440,-30,70,30,0,-310,10,70,30,0,-440,-10,-80,30,0,-380,40,0,20,1,-360,-20,-150,30,1,-410,-10,-110,30,1,-340,10,-180,30,1,-300,140,-100,20,1,-330,160,-110,20,1,-310,20,-100,20,2,-310,-10,180,40,2,-390,-10,120,30,2,-270,10,220,40,2,-360,0,150,30,2,-300,10,110,20,2,-420,-20,90,30,3,-270,110,80,20,3,-350,60,-10,10,3,-320,60,-10,10,3,-300,60,0,10,3,-350,60,10,10,3,-330,60,10,10,4,-160,0,0,70,4,-260,-10,0,50,4,-80,-10,0,60,4,-310,10,-80,30,4,-190,10,-80,30,4,-190,10,80,30,5,-150,10,-250,50,5,-280,-20,-210,40,5,-290,0,-160,40,5,-210,-10,-220,40,5,-230,10,-150,30,5,-190,10,-110,30,6,-130,-20,250,40,6,-90,10,250,50,6,-190,0,240,50,6,-260,0,210,40,6,-60,0,180,40,6,-130,10,130,20,7,-230,80,-60,20,7,-210,60,30,30,7,-240,90,60,20,7,-260,100,-80,20,7,-210,60,-30,20,7,-270,60,0,10,8,0,-10,0,50,8,70,-10,0,50,8,-70,-30,-10,50,8,-50,30,-10,30,9,20,-30,-210,60,9,-60,10,-250,50,9,0,70,-190,40,9,40,40,-210,60,9,-40,10,-180,40,9,10,-100,-180,30,10,100,0,220,50,10,20,-20,220,60,10,30,60,190,40,10,20,-100,180,30,10,80,-50,190,40,10,-40,-30,170,40,12,250,0,10,50,12,150,0,0,40,12,280,10,-40,30,12,200,-10,-20,30,12,110,-40,-10,30,12,310,10,10,30,13,180,0,-200,50,13,100,-10,-210,50,13,250,0,-190,40,13,90,-60,-180,30,13,130,-40,-160,20,13,110,50,-230,20,14,180,0,200,40,14,290,10,160,40,14,230,0,190,40,14,140,-30,200,30,14,210,0,140,20,14,130,-40,150,20,16,330,10,-10,30,16,310,-10,20,30,16,300,-10,-30,30,16,370,20,0,10,17,310,10,-160,40,17,370,10,-130,30,17,420,10,-120,20,17,450,10,-110,20,18,370,10,130,30,18,330,0,150,30,18,420,10,120,20,18,460,10,100,10],[0,-330,10,10,50,0,-410,0,0,30,0,-300,10,70,30,0,-310,10,-50,30,0,-470,0,40,10,0,-390,40,0,10,1,-340,10,-170,30,1,-410,0,-120,20,1,-380,10,-150,20,1,-430,10,-100,20,1,-290,160,-100,10,1,-380,-20,-150,10,2,-310,10,180,30,2,-350,10,160,30,2,-290,10,140,30,2,-270,20,210,30,2,-290,10,100,20,2,-390,0,130,10,3,-290,120,70,20,3,-290,120,-70,20,3,-270,80,60,20,3,-320,140,-80,10,3,-340,180,-80,10,3,-320,140,80,10,4,-180,0,0,50,4,-120,-10,0,50,4,-260,10,10,50,4,-180,20,-60,40,4,-130,30,80,40,4,-130,30,-80,40,5,-190,10,-240,40,5,-250,10,-220,40,5,-220,10,-140,30,5,-130,10,-170,30,5,-110,10,-270,40,5,-140,30,-100,40,6,-90,10,260,40,6,-180,10,240,40,6,-60,0,210,40,6,-140,30,100,40,6,-90,10,140,30,6,-230,10,220,40,7,-200,80,80,20,7,-200,70,-80,20,7,-260,80,-60,20,7,-260,70,50,20,7,-120,70,80,20,7,-220,100,-80,20,8,-70,-10,10,60,8,60,-20,0,40,8,0,-10,0,40,8,-50,10,-70,30,8,110,-10,0,40,8,-50,10,80,30,9,-10,10,-240,80,9,30,10,-140,30,9,40,-80,-230,30,9,-100,10,-270,40,9,-60,10,-110,30,9,80,20,-200,30,10,30,10,210,100,10,130,0,270,30,10,-40,10,110,20,12,260,0,-10,50,12,140,-10,0,40,12,200,0,0,40,12,240,-10,50,20,12,290,10,40,20,13,140,-10,-270,30,13,200,0,-260,30,13,100,0,-290,30,13,110,-40,-200,30,13,250,-20,-240,30,13,100,0,-200,30,14,190,-20,250,30,14,270,-10,220,30,14,230,-10,240,30,14,320,0,200,20,14,210,-20,150,20,14,170,10,270,30,16,320,0,-10,30,16,320,0,30,20,16,300,-20,-40,20,16,480,0,-60,10,16,480,0,60,10,16,360,20,0,10,17,320,-10,-200,20,17,290,-20,-220,30,17,360,-10,-180,20,17,400,-10,-150,20,17,340,-30,-190,20,17,340,10,-190,20,18,350,-10,180,20,18,390,-10,150,20,18,430,-10,120,20,18,370,-30,170,20,18,330,-30,190,20,18,450,0,100,20],[0,-330,20,0,30,0,-400,10,0,20,0,-370,30,-10,20,0,-330,-40,0,10,0,-430,20,20,10,0,-430,-30,0,10,1,-380,-20,-60,20,1,-340,-20,-70,10,1,-430,-20,-60,10,1,-410,-20,-70,10,1,-450,-20,-60,10,1,-320,-20,-60,10,2,-390,20,60,20,2,-340,20,60,20,2,-430,20,60,20,2,-310,20,60,20,2,-310,0,100,10,2,-480,20,60,10,3,-320,40,0,30,3,-360,40,-10,20,3,-400,40,0,10,4,-150,-30,0,40,4,-230,20,0,40,4,-100,20,0,40,4,-230,-30,0,30,4,-160,20,0,40,4,-280,20,0,40,5,-200,0,-90,30,5,-140,0,-90,20,5,-250,0,-100,20,5,-100,0,-90,20,5,-300,0,-100,10,5,-300,-20,-70,10,6,-210,0,90,30,6,-120,0,90,20,6,-160,0,90,20,6,-80,0,90,20,6,-260,0,100,20,6,-60,40,110,20,7,-240,40,0,30,7,-170,40,0,30,7,-110,40,0,20,7,-70,40,0,20,7,-280,40,0,30,7,-130,40,-30,10,8,-20,20,0,40,8,60,20,0,40,8,-50,-30,0,30,8,20,-30,0,30,8,90,-30,0,30,8,110,20,0,40,9,10,-50,-120,30,9,10,50,-120,30,9,50,-50,-120,30,9,50,50,-120,30,9,-50,-50,-110,20,9,-40,40,-120,20,10,20,-60,120,30,10,10,50,120,30,10,-20,-50,120,30,10,70,40,110,20,10,70,-40,110,20,10,-30,40,110,20,11,-30,40,0,20,11,20,40,0,20,11,70,40,0,20,11,110,40,0,20,11,-60,40,-20,20,12,180,0,0,40,12,250,-20,0,30,12,120,-30,0,30,12,280,30,0,30,12,290,-30,0,30,12,230,20,0,30,13,140,30,-100,10,13,170,30,-110,10,13,100,-40,-110,10,13,120,30,-100,10,13,190,30,-100,10,14,160,30,100,10,14,180,30,100,10,15,270,40,0,20,15,150,40,0,20,15,300,40,0,20,15,240,40,-10,20,15,190,40,0,10,15,210,40,0,10,16,310,-30,0,30,16,360,10,0,20,16,380,-20,0,20,16,330,20,0,20,16,350,-20,0,20,16,410,10,0,10,19,320,40,0,10],[0,-310,10,60,10,0,-450,0,-60,10,0,-420,0,-60,10,0,-290,30,60,10,0,-450,0,60,10,0,-420,0,60,10,1,-340,0,-90,20,1,-390,10,-90,20,1,-320,40,-80,20,1,-350,30,-80,20,1,-420,10,-90,20,1,-320,-20,-80,20,2,-330,10,80,30,2,-390,10,80,20,2,-300,50,80,20,2,-320,-30,80,20,2,-270,90,70,20,2,-420,10,80,20,3,-330,90,60,10,3,-300,90,60,10,3,-270,90,60,10,4,-120,-10,-60,50,4,-110,10,60,50,4,-220,10,-60,60,4,-230,0,60,50,4,-110,0,0,30,4,-140,-80,60,20,5,-220,0,-70,50,5,-110,20,-70,40,5,-140,-30,-80,30,5,-280,10,-80,40,5,-240,60,-80,30,5,-160,40,-80,30,6,-220,0,70,40,6,-110,10,70,40,6,-280,0,80,30,6,-170,30,80,30,6,-120,-60,70,30,6,-230,50,80,30,7,-130,60,-60,10,7,-100,60,-60,10,7,-190,60,60,10,7,-160,60,60,10,7,-130,60,60,10,7,-100,60,60,10,8,0,0,60,50,8,10,10,-60,50,8,-70,0,-60,50,8,30,0,0,30,8,-20,-70,-60,20,8,-70,-80,-60,20,9,10,0,-80,30,9,-20,-80,-130,30,9,-10,60,-130,30,9,-60,-10,-80,30,9,30,-80,-130,30,9,40,70,-130,30,10,20,10,70,30,10,20,90,130,30,10,40,-70,130,30,10,-10,-70,130,30,10,90,-10,70,30,10,-50,-20,70,30,11,0,50,60,20,11,-50,60,-60,10,11,-20,60,-60,10,11,10,60,-60,10,11,40,60,60,10,11,40,50,-60,10,12,200,10,50,40,12,240,-30,0,40,12,250,30,0,30,12,300,20,0,30,12,200,-10,-60,30,12,290,-10,60,20,13,150,0,-70,30,13,230,0,-70,30,13,120,-40,-70,20,13,180,40,-70,20,13,180,-30,-70,20,13,130,40,-70,20,14,240,0,70,30,14,160,0,70,30,14,190,40,70,20,14,290,0,70,20,14,140,-40,70,20,14,190,-30,70,20,15,290,60,0,20,15,250,60,0,20,15,320,60,-10,20,15,220,50,-10,20,15,310,80,20,10,15,160,50,60,10,16,340,-10,0,30,16,300,-60,0,30,16,330,30,0,30,16,340,0,60,20,16,390,0,60,20,16,340,-50,0,20,17,310,-10,-70,10,17,340,0,-70,10,17,310,10,-70,10,17,370,-10,-70,10,18,350,0,70,20,18,320,-20,70,10,18,380,0,70,10,18,320,0,70,10,19,340,50,0,20],[0,-350,10,0,20,0,-310,40,0,10,0,-470,-40,-80,10,0,-440,-40,-80,10,0,-310,-20,80,10,0,-470,-40,80,10,1,-410,-30,-120,30,1,-350,-30,-110,20,1,-460,0,-100,10,1,-450,-40,-150,10,1,-460,0,-140,10,1,-320,80,-160,10,2,-330,-20,110,30,2,-410,-30,110,30,2,-290,-10,170,20,2,-370,-30,110,20,2,-290,-10,110,30,2,-290,80,150,10,3,-300,90,0,30,3,-390,80,0,30,3,-350,90,0,20,3,-270,120,0,20,3,-270,130,60,10,3,-290,130,-60,10,4,-90,20,0,30,4,-180,20,0,30,4,-120,-10,80,30,4,-130,-70,60,20,4,-260,10,-10,20,4,-220,-20,-80,20,5,-200,-20,-110,40,5,-270,-20,-110,40,5,-130,-20,-100,40,5,-270,-10,-180,20,5,-260,-80,-120,20,5,-270,80,-150,20,6,-120,-10,100,40,6,-230,-20,100,40,6,-180,-20,100,40,6,-280,-20,110,30,6,-50,60,180,20,6,-70,-20,100,30,7,-150,90,0,30,7,-220,90,0,30,7,-80,90,0,30,7,-260,90,0,30,7,-240,130,60,20,7,-190,60,-10,20,8,0,-20,80,30,8,-20,-10,-80,30,8,90,-10,80,30,8,50,-10,-80,30,8,-10,20,0,30,8,-50,-20,80,30,9,-20,-20,-100,30,9,30,70,-190,30,9,0,-70,-190,30,9,-60,-20,-110,30,9,50,-20,-100,30,9,-30,60,-190,30,10,20,70,190,30,10,20,-70,190,30,10,-20,-20,100,30,10,40,-20,100,30,10,100,-10,90,30,10,-20,-70,190,30,11,-10,90,0,30,11,60,80,0,30,11,120,80,0,20,11,-50,70,0,30,12,170,-10,-80,30,12,160,-10,80,30,12,240,-10,80,30,12,250,-10,-80,30,12,240,-80,0,20,12,300,0,70,20,13,140,-10,-90,30,13,180,-10,-90,30,13,240,-10,-90,20,13,90,-50,-180,20,13,270,-10,-90,20,13,100,-30,-90,20,14,150,-10,90,30,14,210,-10,90,20,14,250,-10,90,20,14,160,30,150,10,14,290,-10,90,10,14,180,30,150,10,15,260,80,0,20,15,300,80,0,20,15,170,70,0,20,15,220,70,-10,20,15,140,70,-10,20,15,260,80,-30,10,16,310,-80,0,20,16,320,-10,-70,20,16,340,-10,70,20,16,350,-10,-80,20,16,390,0,-70,10,16,380,-10,70,10,17,310,-10,-90,10,17,340,-10,-90,10,17,370,-10,-90,10,18,350,0,90,10,18,320,-10,90,10,19,340,70,-10,20],[0,-330,0,0,30,0,-380,10,0,30,0,-390,0,90,20,0,-420,10,0,20,0,-300,30,0,30,0,-310,0,90,20,1,-380,-10,-100,30,1,-330,0,-100,20,1,-420,0,-100,20,1,-450,-40,-100,10,1,-440,-10,-130,10,1,-440,30,-120,10,2,-380,0,100,20,2,-410,-10,100,20,2,-310,-10,100,10,2,-420,20,110,10,2,-340,-10,100,10,2,-440,-10,130,10,3,-280,80,0,20,3,-320,80,0,10,3,-350,80,0,10,4,-150,10,0,40,4,-250,-10,0,40,4,-100,-10,0,40,4,-80,0,80,30,4,-200,10,0,40,4,-150,0,80,30,5,-90,130,-160,20,5,-120,70,-240,20,5,-250,0,-100,20,5,-200,0,-100,20,5,-130,0,-100,20,5,-150,-130,-160,20,6,-90,70,240,20,6,-60,60,130,20,6,-100,-70,240,20,6,-90,120,160,20,6,-120,-130,160,20,6,-210,-10,100,20,7,-210,90,0,20,7,-70,150,-60,20,7,-160,90,0,20,7,-110,80,0,20,7,-250,70,0,20,7,-130,150,-60,20,8,-10,0,0,40,8,40,0,0,40,8,90,-10,0,30,8,-70,0,-10,40,8,-30,0,80,30,8,-10,0,-80,30,9,-10,80,-140,30,9,0,-110,-150,30,9,60,70,-140,30,9,30,-80,-140,30,9,-40,-60,-140,20,9,-110,-70,-240,20,10,20,-80,140,30,10,40,80,140,30,10,-20,70,140,30,10,10,110,140,30,10,-40,-60,140,20,10,-10,-110,140,20,11,-30,70,0,20,11,-20,150,-60,20,11,10,70,-10,10,11,40,70,0,10,11,70,70,0,10,11,-10,150,60,10,12,160,0,-10,30,12,220,10,0,30,12,290,0,0,30,12,150,0,-80,20,12,260,-70,-10,20,12,210,0,-70,20,13,80,-70,-140,20,13,140,30,-130,10,13,170,30,-140,10,13,110,-50,-130,10,13,120,30,-130,10,13,190,30,-130,10,14,160,30,130,10,14,180,30,130,10,15,290,70,0,20,15,250,70,0,20,15,320,60,0,20,15,220,60,0,20,15,150,70,0,10,16,330,0,0,20,16,310,-70,0,20,16,380,0,0,20,16,340,-60,-10,20,16,420,0,0,10,16,300,0,-70,10,19,330,60,-10,20]],Wx=["*62*MIAAAAMMAB*6*g*93*EAAAAACYAwAAAIARAAAAgAMcAAAAOMABAAAAAwkAAACAOQAAAAAYAQ*84*CYAwAAAIAZAAAAgAMcAAAAOMABAAAAAQgAAACAOQAAAACYAQ*76*CAEAAAAACYAwAAAPj/AwAAwP8/AAAA/P8DAACA/z8AAACw/wEAAACYAQ*76*CAEQAAAICfHwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD4/wEAAACYAw*84*D8AwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD4/wEAAAAw*85*ID/HwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD4/wEAAABw*85*ID/HwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD4/wEAAABQAQ*78*CQAAAID/HwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD4/wEAAAD8Aw*78*CQAAAAD8BwAAAPj/AwAAwP8/AAAA/P8DAACA/z8AAAD4/wEAAAD8AwAAAAAP*72*CQAAAAD8BwAAAPj/AQAAgP8/AAAA+P8DAACA/z8AAADw/wAAAAD8AwAAAIAfAAAAAPAB*70*D8AwAAAPj/AQAAgP8fAAAA+P8BAACA/x8AAADAPwAAAAD4AwAAAIAfAAAAAPABAAAAABsAAAAAsAEAAAAACQ*48*D9HwAAAPj/AQAAgP8fAAAA+P8BAAAA/w8AAADgfwAAAAD8AwAAAIAfAAAAAPABAAAAABsAAAAAsAEAAAAACQ*42*BAAAAMD/PwAAAPz/AwAAwP8/AAAA+P8DAACA/x8AAAD4/wEAAAD8BwAAAIAfAAAAAPABAAAAABsAAAAAsAEAAAAACQ*47*MD/PwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wMAAID9MwAAAIAfAAAAAPABAAAAAB8AAAAA8AE*47*DAAQAAAMD9PwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAADc/wMAAID9MQAAAIAfAAAAAPABAAAAAB8AAAAA8AE*47*DAPwAAAMD/PwAAAPz/AwAAgP8/AAAA/P8DAADA/z8AAAD8/wMAAID9NwAAAIAfAAAAAPABAAAAABsAAAAAk*49*CAPwAAAMD/PwAAAPz/AwAAwP8/AAAA+P8BAADA/z8AAAD8/wMAAID8FwAAAIAfAAAAAP*8*k*55*CABwAAAMD9PwAAAPz/AwAAwP8/AAAA+P8DAADA/z8AAAD8/wMAAID9EwAAAIAf*70*CABwAAAMD/PwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wMAAID9NwAAAAAP*70*BAMQAAAMD/PwAAAPz/AwAAgP8/AAAA/P8DAADA/z8AAAD8/wMAAID9Nw*78*EAAAAMD/PwAAAPz/AwAAgP8/AAAA+P8BAADA/z8AAAD8/wMAAID8Fw*78*EAAAAMD9OwAAAPz/AwAAwP8/AAAA+P8BAADA/z8AAAD8/wMAAID4Ew*83*MD/PwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wMAAID5Mw*83*MD/PwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wMAAID5Mw*68*CAATgAAAA8gAcAAMD/fwAAAPz/AwAAgP8/AAAA+P8DAADA/z8AAAD8/wcAAMD/fwAAAByAAw*60*CAATgAAAA8gAcAAMD/fwAAAPz/AwAAwP8/AAAA+P8BAADA/z8AAAD8/wcAAMD/fwAAAByAAw*60*CAATgAAAA8gAcAAMD/fwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wcAAMD/fwAAAByAAw*60*CAATgAAAA8gAcAAMD/fwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wcAAMD/fwAAAByAAw*75*MD/PwAAAPj/AwAAgP8fAAAA/P8DAADA/z8AAAD8/wMAAIB/Pw*83*MD/PwAAAPz/AwAAwP8/AAAA+P8DAACA/z8AAAD4/wMAAADw*85*MD/PwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wMAAIB5Mw*83*MD9OwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wMAAPC//w*83*ID9GwAAAPj/AwAAgP8fAAAA/P8DAADA/z8AAAD8/wMAAPA//wAAAAIAD*76*MD9OwAAAPz/AwAAwP8/AAAA+P8BAACA/z8AAAD8/wMAAPA//wAAAAIAD*76*MD9OwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wMAAPAv/wAAAAIAD*76*MD5OQAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wMAAIABM*84*MD9OwAAAPz/AwAAgP8/AAAA/P8DAADA/z8AAAD8/wMAAIBhM*85*D+BwAAAPD/AAAAAP8PAAAA+P8DAADA/z8AAAD8/wMAAIDwE*85*D+BwAAAPD/AAAAAP8PAAAA8P8AAAAA/w8AAADg/wAAAADw*86*D2BgAAAOD/AAAAAP4PAAAA4P8AAAAA/g8AAADgfwAAAADw*86*D+BgAAAOD/AAAAAP4PAAAA4P8AAAAA/g8AAADgfwAAAADw*86*D+BgAAAOD/AAAAAP4PAAAA4P8AAAAA/g8AAADgfwAAAADw*87*MAgAAAOB/AAAAAP4PAAAA8P8AAAAA/g8AAADgY*96*gAAAOBwAAAAAF4PAAAA8PcAAAAADg8AAADgY*100*OBwAAAAAF4PAAAA4PcAAAAADg8AAADgY*100*OBgAAAAAF4HAAAA4HcAAAAADgcAAADAY*100*MBgAAAAAF4HAAAA4HcAAAAADgcAAABAI*100*OBwAAAAAF4HAAAA4HcAAAAADgc*106*MBgAAAAAF4HAAAA4HcAAAAADgc*114*FwDAAAAwDcAAAAADAM*115*wDAAAAwD*6*DAM*53*","*185*IAxAAAAwJwzAAAAjBAD*113*MAxAAAAwJwzAAAAjDAD*113*Nw/BwAA4P17AAAA3r8HAADg+Xk*106*N6/BwAA4P37AAAA3r8PAADg+XsAAACMCAM*91*D4AQAAAN7/BwAA4P//AAAA/v8PAADg/f8AAACcHwc*91*D4AQAAAN7/BwAA4P//AAAA/v8PAADg/f8AAADcPwc*91*D4AQAAAN7/BwAA4P3/AAAA3v8PAADg/X8AAADcPwc*91*DwAQAAAN6/BwAA4P//AAAA//8PAADg/XsAAACMHwc*91*D4AQAAAN7/BwAA4P9/AAAA/v8HAADg/X8AAACAHw*92*D4AQAAAN7/BwAA4P9/AAAA/v8HAADg/X8AAADMPwM*91*D4AwAAAP7/BwAA4P9/AAAA/P8HAADg/38AAADevwc*91*D4AQAAAN7/DwAA8P//AAAA//8LAADw/f8AAADevw8AAAAc*85*OD58QAAAN//DwAA4P//AAAA/P8DAADw/f8AAADfvw8AAAAcAAAAAIABAAAAABgAAAAAgAE*62*OD58wAAAP//DwAA4P//AAAA/P8DAADw//8AAADfvw8AAAAcAAAAAIABAAAAABgAAAAAgAE*62*OD58wAAAP//DwAA4P//AAAA/P8DAADw//8AAADfvw8AAAAcAAAAAIABAAAAABgAAAAAgAEAAAAAHAAAAACAAQ*47*OD58wAAAN//DwAA4P9/AAAA/P8DAADw/f8AAADf/w8AAADcBwAAAIABAAAAABgAAAAAgAE*62*OD58QAAAN+/DwAA8P//AAAA//8LAADw/f8AAADf/w8AAADcBwAAAIABAAAAABgAAAAAgAE*62*OD58wAAAN//DwAA4P9/AAAA/P8DAADw/f8AAADf/w8AAADcBwAAAIABAAAAABg*13*G*56*OD58wAAAN//DwAA8P//AAAA//8LAADw/f8AAADf/w8AAADcBw*83*OD58QAAAN//DwAA4P1/AAAA3P8DAADw/f8AAADf/w8AAADABw*83*OD58QAAAN+/DwAA4P9/AAAA/P8DAADw/fsAAACf/w8AAABAB*84*OD58QAAAN//DwAA4P9/AAAA/P8DAADw/f8AAADf/w8AAABAB*84*OD58QAAAN7/DwAA8P//AAAA//8LAADw/f8AAADe/w8AAABAB*84*OD5+QAAAN7/DwAA4P9/AAAA/P8DAADg/f8AAADe/w8AAADABw*77*cgAcAAOD/fwAAAP7/DwAA4P9/AAAA/P8DAADg//8AAAD+/w8AAOBBf*78*cgAcAAOD/fwAAAP7/DwAA4P1/AAAA3P8DAADg//8AAAD+/w8AAOBBf*78*cgAcAAOD/fwAAAP7/DwAA4P9/AAAA/P8DAADg//8AAAD+/w8AAOBBf*78*cgAcAAOD/fwAAAP7/DwAA8P//AAAA//8LAADw//8AAAD+/w8AAODBfw*83*OD/fwAAAP7/DwAA4P1/AAAA3P8DAADg//8AAAD+/w8AAABAB*84*OD5eQAAAN6/DwAA8P3/AAAA3/8LAADw/fsAAACe/w8AAABAB*84*OD5eQAAAN6/DwAA4P1/AAAA3P8DAADg/fsAAACe/w8AAABAB*84*OD5eQAAAN6/DwAA4P1/AAAA3P8DAADg/fsAAAD//x8AAPDH/wE*82*ODxeAAAAN6/DwAA4P17AAAA3L8DAADg/fsAAAD//x8AAPDH/wE*82*ODxeAAAAJ6/DwAA8P//AAAA//8LAADw+fsAAAD//x8AAPDH/wE*82*ODxeQAAAN6/DwAA4P9/AAAA+P8DAADg/fsAAAD//x8AAPDH/wE*82*ODxeQAAAJ6/DwAA4P17AAAA2L8DAADg+fsAAACe/w8AAACAAw*83*ODxeAAAAJ6/DwAA4P17AAAA2L8DAADg+fsAAAAevw8AAABg*85*ODxeAAAAJ6fDwAA4P17AAAA2L8DAADg+fkAAAAe/w8AAABg*85*ODxeAAAAJ6/DwAA4Pn7AAAAmr8PAADg+fsAAACevw8AAABg*85*ODxeAAAAJ6fDwAA4P9/AAAA+P8DAADg+fkAAACevw8AAABg*85*ODxcAAAAJ6fDwAA4P9/AAAA+v8HAADg+fkAAAAevw8AAABg*86*DwAAAAAB6fBwAA4Pl5AAAAmJ8DAADg+XkAAAAe/wcAAADg*80*CgAAAADgAAAAAJ6fBwAA4Pl5AAAAmJ8DAADg+XsAAAAevgcAAADg*93*B6fBwAAwPl5AAAAmJ8DAADg+X8AAAAc/Ac*98*ByPBwAAwPk5AAAAgB8AAADA8X8AAAAYeAM*98*ByOAwAAwPE5AAAAAB8AAADA8T8AAAAAe*100*BiPAwAAgPE5AAAAAB8AAADA8T8AAAAAe*100*BgOAQAAgPEYAAAAGI8BAACA8R8AAAAAe*108*PEYAAAAGI8BAAAA8R8AAAAAe*108*P*8*8AAAAAgAcAAAAAe*108*O*8*4*61*","*449*MAx*6*wHAAAA4H*6*BAI*63*C*36*EAgAAAOBmAAAAAP8OAAAAcO8AAAAAYgQ*62*BC*36*CBAAAAHDmAAAAgPccAAAAOM8BAAAA4QgAAAAAB*56*BC*36*BCAAAADjGAQAAwPM8AAAAHI8DAACA4R*6*Bg*49*BCAAAABCAAQ*31*IABEAAAAByGAwAAwPF4AAAAHg8HAADA8C*6*Bg*49*BG*40*IAAIAAAAA4PBwAA4PBwAAAADg8GAABg8G*6*DwAAAADg*35*Qg*6*BG*40*GAAYAAAAA8PDgAA+PzjAQCAx38eAAAw/MMAAAAADwAAAADg*30*gAAAAQgAE*46*DAAwAAAgAcPHgAAeP7vAQCA//8/AAC4/58BAAAADwAAAABg*29*wwAAAAQgAE*46*DgAgAEAgAcOPgAA/PDgAwDA//8/AAD8//8DAAAADwAAAABg*15*EAAAAMM*7*ww*54*BhAgAMAwAcPPgAA/PDgBwDg//9/AAD8//8HAAAADyAAAABgAAAAAE*8*YGAAAAYM*7*g*55*BxggAMA4AEPeAAAHvCBBwDg////AAD+//8HAEAADyAAAABgAAAAAMAg*6*YGAAAAIE*64*zgAAMA4AEPcAAA/vBhDwDgf///AAD+9/0HAAAAD0AAAAB8AwAAAMAw*6*wG*70*7wAAcA8AAf8AAAf/zjDwDw////AAD///sPADCAH8AAAAD4AQAAAMAx*78*7wAA4A8AAf8AAAf/7PHwDw////AQD///8fADAAH8AAAADwAQ*78*BkAAAA/wAA4A8AAf8AAAD/gBHwD4////AQD///8fADCAH8ABAAD4AQ*78*BkAAAA/wAA4A8AAf8AGAD/gBHgD4////AYD3//8eADCAH8ABAADYAQ*78*BgAAAA/wAA8A8IAf4AGAD/gBHgD4////AYD///8fADCAH8ABAAKYAQQ*77*DgAAAA7wAA8A8IAf4ACA7/hhHgD4////AQD/9/8fADCAH8AAAAKQAQw*77*DgAAAA/wAQ4A8IAf4AGAf/jhHgD4/9//AYD/9/8fADCAH8ABAAIAAAQ*77*DgAAAA/wAQ4A8IQf9gGA//jhHwD4v5//AYD/8fEfAHAAH8AB*84*DgAAAG/wQA4A8I8f/gGA//jhHwD4jx//AYD/8OEfAHAGD8wB*83*DBgwAAH/w4A8A8Acf/gGAf/jhHwD4Bx/+AYB/8OAfAPAHDv4BADAAw*61*CAAwAcAAA4AMABAIAHBh4AAH7w4A8A8Acf/gAAP/jBHwD4Ax/8AQB/8OAfAPAHBv4AAHoA4AcAgAMAHAAAeADAAQAAAQAI*38*CABwAcAAB4AMABAIAHBDwAAH7w4AcA8AcP/AAAP/DBDwDwAx/4AQB/8MAfAPAHBv4AAHoA4AcAgAcAHAAAeADAAQAAAwAc*38*CABwAcAAB4AMABAIAHBhwAAH7wwAcA8AcP/AAAP/DBDwDwAQ/4AQA/8MAPAPAHBvwAAHwAwAcAgAcAHAAAeADAAQAAAwAc*38*CABwAcAAB4AMABAIAHABwAAH7gwAcA4AMP/AAAP/CADwDwAQ/wAAA/8MAPAPAHAPwAAHgAwAEAgAMAHAAAeADAAQAAAwAc*47*wAMABAIAHABwAAH7wwAcA4AMP/AAAH/CBDwDwAQ/4AAA/8MAPAOAHBPwAAHgAwAEAgAMAHAAAEAC*56*gAIAAAAAHABwAAHxg4AcA4AcPfAAAHvCADwDgAw/8AAB+4OAPAOAHAH4AADQAwAI*76*GAAQAAHzg4AMA4AcPfgAAPvDABwDgBw/+AAB+8OAHAOACBnQAAAwAAAI*82*HhgYAMAwAcOfgAAfvDgBwDgBw9+AAAe4IAHAMAAAHAAAAgAAAI*82*FhgAAEAwAcPPgAAfPDgBwDgAw94AAAc8IAHAMAABj*91*BgAgAEAwAMOOAAAPPDAAwDAAw98AAAc4IAHAMABADg*90*BBAgAEAgAMOPAAAPPDAAwDAhx8+AAA84IADAIABBDg*97*gAMGHAAAePjhAwDAjz8+AAA88MADAIABABgAABAAAAE*89*gAMOHAAAePjDAQCAjx8/AAA4+MEDAIADBBgAABAAg*93*MfDAAAePjBAQCAlz89AAB4+MEBAAADBhw*91*BgAAAAAIYfDAAAcPjhAAAAjx8fAABw+MEBAAADDww*99*YfBAAAcPjhAAAAn58PAABw+OEAAAADDgw*99*QPBgAA4PjhAAAAn58PAABw8OEAAAAGBAQ*100*JAAAA4PBgAAAAHp8PAADg8GAAAAAGAAY*105*wABwAAAAHo8HAADg8XAAAAAEAAI*105*wABwAAAAPo0HAADAYTg*113*gAAQAAAAPMADAADAQTg*113*gAEQAAAAOMADAACAAR*122*GIABAACAARg*121*EI*7*Qg*121*II*7*wg*131*Q*185*","*333*BE*123*QCAAAAwH*123*OIEAAAAcM4AAAAAY*116*OEIAAAAOI4BAAAAYQg*113*gOAQAAAAGA4DAACAYB*6*Bg*106*wOAgAAAADg4HAABA4G*6*Bg*101*GAAAAYPBgAAAABg8OAABg8G*6*Dg*49*GBAAAACB*44*OAAAAcPDhAAAAhx8OAABw8OAAAAACDg*34*BAQAAABAQ*6*GB*50*GAAAAcP7nAACA9/8eAAB4/u8BAAABDgg*19*QAAAAAQG*6*BAYAAABAY*58*GAAAAeP7uAQCA//8/AAD4//8DAIAADh*11*EAg*6*wGAAAAwG*6*BAIAAAAgg*6*C*51*GAAAAGPCAAwDA//8/AAD8//8DAMAALjAAAAAMAwAAAMAw*6*wDAAAA4C*7*g4AAAAgw*58*OAAAADPAAAwDA//9/AAD+//8HAMDAP3AAAAAcAwAAAMAw*6*oHAAAAIE*7*gwAAAAgQ*55*QAAPAAAADPAABwDg//9/AAD+//8HAGDAP2AAAAAYBwAAAOBQ*6*YEAAAAYE*7*gw*55*Bg*7*PAAAA5vjxBgDg//9/AAD++/8HAGDAX0AAAAAGBgAAAGBg*6*YGAAAAcM*8*g*55*BgAAAAQAAPYAAAdv7nBwDw////AAD///8PAHDgbsAAAAAOBgAAAHDg*6*UOAAAAEI*7*Qg*55*BgAAAAYAAPQAAAB/YODgDw////AAD///8fADDAfsAAAAAPDwAAAHCg*6*MIAAAAMI*64*DgAAAAIAAPwAAAB/gBDgD4////AYD3//8cADjg98ABAAALDAAAADD*7*MM*70*DgAAAAMAAPwAAAA/gDHAC4///fAYD7//8dADjg1oABAAAHDAAAAGD*7*IE*70*DwAAAAEAAPgACAA/ABHAD4////AYD7//89ABhg5oABAAAGDgAAAGBg*78*DwAAAAMAAPwAGA4/DxHAD4////A8D///8/ABjgZoADAAAGBg*84*DwAAAAOAEPyAGAe/7nHQD8////A8D///8/ABzAZoAD*89*BjwAAEA+AMP+AGAP/7PPwD8////A8D9//87AJwBIJAD*81*IAAADAAABzggAcA+AMP+AHAf/DAPwD8//+/A8D///8/ANwBAHgDAAgAAAM*68*MAAAHAOABAHgAAB7ggA8A+AEP+AHAH/DAPwD8////A8D///8/APwBAPgDAB4AgAcA4AEAcAAABAAAAg*53*eAAAHAOABAHAAAB9ggA8A+AEP+AHAH/AAPwD8/+//A8D/5/4/APwBAPgDAB4AgAcA4AEAcAAADAAAAw*53*eAAAHAOABAHAAAB/ggA8A+AEP8AHA//DwPwD8f+//A8D/4/w/AOwBAHgDAB4AAAcA4AEAcAAADAAAAw*53*eAAAHAOABAHAAAB9gAA8A+AEP8AHAf/DgPwD8P8//A8D/Yfg/AOwBAHADAB4AAAcA4AEAcAAADAAAAw*53*MAAADAOABAHAAAB9ggA8A+AEP8AHAL/BAPwD8H4//A8D9YPA/AOgBAHgDAB4AAAcAwAAAM*68*MABADgAAB8AgB8A+AEO+AHAC/AAPwD8Bw7+A8A9YMA7AMgBADgDAAgAAAE*74*IAAABAAAB9ggA8A+AEP+AGAe/DgPwD8Aw/8A8AZYIA7AAgAABAB*89*DsAgA0AuAMG3AGAe+DgHQC4AQ7YA4ADYAA4*7*B*90*MAgAwAOAMO3AGAc/DgHAA4AA/AAYADYAAY*98*MAAAwAcAAGwAGAB+AAHAA4AA7AAYADYAAc*98*YAAAwAcAAG4ACAR/AgHgB4gB/AAQADYAAM*98*YAAAYAcAQG4gAA5/hxDgBwgD/gAAAD4AAM*98*YAAAYAYAQOYgAAx/hjDgBwgB/gAAAG+AEM*98*QAAAIA4AAfcAAATvghBwBggD9gAAAG+AEGAAAABg*92*xgAAMAwIAfcAAADvgBBwDggB9wAAAE+AEGAAAADw*92*gAAAEAwAEfMAAAHPgBBwDAgB9wAAAM+AECAAAADg*96*EAgAEPOAAAHPiBAwDAgR84AAAI8AEB*104*gAEJGAAAOPCAAQCAAR8YAAAI8AAB*106*MADAAAOADAAQCAAw8cAAAQ8I*108*IADAAAcADgAAAAAwAcAAAgQ*109*YABgAAYABgAAAABgAGAAAAQ*109*gAAgAAwAAwAAAADAAD*117*QAAgAE4AAAAGAAD*122*MYAAAAMIAB*122*YEAAAA4G*124*wDAAAAwD*132*k*61*","*311*BCAAAAERAAg*10*KEAB*107*BCAAAAFRAAg*10*KEAD*18*B*8*J*79*BGAAAAHzAAwAAgAMYAAAAKMAB*18*B*8*JAAAAAO*73*BCAAAADjAAwAAgAMYAAAAKIAB*18*B*8*PAAAAAO*73*BCAAAADjAAQAAgAMY*6*Q*19*B*8*PAAAAAG*79*DiAAQAAgAMc*6*Q*19*B*8*OAAAAAG*79*DjAAQAAgAMc*6*YAAAAAY*13*B*8*GAAAAAG*79*DjAAQAAgAdcAAAAAIYAAAAAQ*13*Bg*6*QGAAAAAG*60*gAAAAAg*12*DjAAQAAoAfcAAAAEIQ*13*BAAAAEBg*6*QOAAAAAG*8*Y*50*BgAAAAAgAEAAAACBAAAADjAAQAAsAfcAAAAMsY*13*BAAAAGBg*6*QOAgAAAO*6*gAYAAAAAC*44*RgAAAAQgAEAAAADHAAAAHjAAwAA8AfeAAAAO8YNAAAAY*7*BAAAAGDgYAAAAAwPBgAAAO*6*wC4AAAAAC*44*RgAAAA4oAEAAAADHAAAAHjAAwAA8AfeAAAAesYNAAAAY*7*BgAAAGDgYAAAAAwPBgAAAOgBAAAAwD4AAAAADAM*42*RgAAACQoAEAAAADHAAAAHjgAwAA8AfeAAAAesYNAAAAQ*7*BgAAAGDgYAAAAAwPBgAAAO*6*wDYAAAAADAM*42*RgAAACQoAEAAAALHAAAAHjgAwAAsAfeAAAAeuYNAAAAQ*7*BgAAAGDgYAAAAAwOBgAAAO*6*wCYAAAAACAI*42*RgAAADAsAEAAAAPDAAAAHjgAQAAsAfeAAAAeOYBAAAAY*7*BgAAAEDgYAAAAAQOBgAAAO*6*gAYAAAAAC*45*gAAADAsAEAAAANCwAAAHjgAQAAoGfeAAAAeO4BAAAA4*7*BgAAAEDg*6*QPAgAAAO*8*Y*51*gAAADAM*6*PCwAAAHjgAQAAoAfeAAAAeOYBAAAAY*7*BgAAAEDg*6*QPAAAAAO*8*Y*55*DAc*6*PCwAAAHjgAQAAoAfeAAAAeOYBAAAAYwwAAAAABgAAAADg*6*QOAAAAAO*8*Y*55*DAc*6*PDwAAAHjgAQAAgAceAAAAeOYBAAAAYwwAAAAABgAAAADg*7*OAAAAAO*8*Y*55*DAMQAAAAAfCwAAAHrgBQAAgEceAAAAeO4BAAAA4gAAAAACBgAAAADg*7*OAAAAAO*8*Q*55*DAMQAAACAcywAAAHrgDQAAgAceAAAAcOYBAAAgYEAAAAADBgwAAADg*7*PAAAAAO*8*Q*55*DDMQwAADAcywAAAHvgDQAAgA8eAAAA8OYBAAAAQ*6*DBgwAADDgw*6*OAAAAAG*8*Q*48*QAIAAAADDMRwAADAcywEAAHvgCQAAgA8eAAAA8OYBAAAAQ*6*DBhwAADDgwAEAAAMOCAAAAG*8*Q*39*CAAwAcAAA4AMABAIDDORwAADgcywEAAHvgGQAAgE8eAAAA8O4BAAAAYAAAAIADBhwAADjgwAEAgAMOHAAAOGDAAQ*44*CAAwAcAAA4AMABAIDDORwAADgcwwEAAHPgGQAAAA8eAAAA8OYBAAAAYAAAAIADBhwAADjgwAEAgAMOHAAAOGDAAQ*44*CAAwAcAAA4AMABAIDDORwAADgcwwEAAHPgGQAAAA8eAAAA8OY*10*IADBhwAADhgwAEAgAMOHAAAOGDAAQ*44*CAAwAcAAA4AMABAIDDORwAADgcwwEAAHPgGAAAAA8eAAAA8OY*12*DBhgAADhgwAEAgAMOHAAAOGDAAQ*53*QAIAAAADDORwAADAcwwEAAHPgCAAAAA8OAAAA8OYAAAAAY*6*DBgwAADBgwAEAAAMOCAAAAG*64*DDOQgAADAYwwAAAHPgCAAAAA8OAAAA8OYAAAAAY*6*DBgwAADBgw*6*GAAAAAG*64*DAOQAAACAYwwAAAHLgDAAAAA8OAAAA8OYAAABAACAAAAADBgwAAABg*7*GAAAAAG*64*CAOQAAAAAYAwAAAGDg*6*8OAAAA8OQAAABAACAAAAAEBgIAAABg*7*GAAAAAG*64*CAOQAAAAAYAQAAAGDg*6*8OAAAA8OYAAADAQGQAAAAEBgIAAABg*7*G*70*CAOQAAAAAYAQAAAGBg*6*8OAAAA4OYAAABAYCQAAAAEBgIAAABg*7*G*70*CAMQAAAAAYAQAAAGBg*6*8OAAAA4OQAAABAACAAAAAEAAIAAABg*7*G*70*CAFwAAAAAYAQAAAGBg*6*8OAAAA4PQ*19*Bg*7*G*64*QAAAAACAFwAAAAAYAQAAAGB*7*4OAAAA4PQ*19*Bg*7*G*64*YAAAAACAHwAAAAAIAQAAAGB*7*4OAAAA8PYAAAAAY*13*Dg*7*O*64*4AAAAACAHw*11*EB*7*4GAAAA4GQ*19*Dg*7*P*64*4AAAAACAHg*20*4GAAAA4GQ*19*Bg*7*O*64*4*7*Hg*20*4GAAAA4GQ*19*Bg*7*O*64*4*7*Bg*20*4GAAAA4GQ*19*Bg*7*G*72*Bg*20*4GAAAA4G*20*Bg*86*B*15*YGAAAA4G*20*Bg*102*QGAAAAwG*124*QCAAAAwC*124*QCAAAAQC*124*QAAAAAQC*130*QC*130*QC*194*","*319*E*14*k*13*Cw*99*CBEAAAAgEgSAAAAAB0AAAAABQIAAAAACw*99*CDEAAAAgEwSAAAAIB8AAAAA5R4AAAAACw*99*CDAAAAAgGceAAAAcM8AAAAA5R4AAAAACg*99*CD*6*GceAAAAMM8AAAAA5Qw*114*GceAAAAcM4AAAAAYQw*108*GAAAAAGIMAAAAsO4AAAAAY*22*E*78*B*8*GAAAAAOIMAAAAoO4AAAAAY*7*B*14*E*78*Dg*7*OAAAAAPIMAAAA8O8AAAAA4g*6*BgAAAAB*8*E*64*Q*7*BAAAAADg*7*OAAAAAPIMAAAA8O8AAAAA8g*6*BgAAAAB*8*GAAAAAE*58*Q*7*BAAAAAB*8*OAAAAAPYMAAAA8O8AAAAA8g*6*DgAAAABg*7*GAAAAAE*58*Q*7*BAAAAABg*7*PAAAAAPcMAAAA8O8AAAAA8gwAAAAADgAAAABg*7*GAAAAAG*58*Y*7*BgAAAAB*8*PAAAAAPcOAAAA8O8AAAAA9gwAAAAADgAAAABg*7*GAAAAAG*58*Y*7*BgAAAAB*8*OAAAAAPcOAAAA8O8AAAAA9gwAAAAABgAAAARg*7*GAAAAAG*37*gAAAAY*8*g*6*Y*7*BgAAAAB*8*OAAAAAPcOAAAA8O8AAAAA9gwAAAAABgAAAARg*7*GAAAAAG*14*CAI*14*QAAAAAwAAAAYABAAAAABgAEAAAAYAAAAEAABgAAAABg*7*OAAAAAPYOAAAA/+8OAAAA9gQAAAAABgAAAAZg*7*GAAAAAG*9*EAAAACAMAAACAM*8*wAAAAAwAAAAYABCAAAABgAEAAAAYAAAAEAABgAAAABg*7*OAAAAAPYOAACA8e8QAAAA9gQAAAAADgAAAA5gAAAAQAAGAAAAAGB*8*GAAAADAMAAACAM*8*wAAAIAwAAAAYABjAAAABgAEAAAAYAAAAOAABmAAAAZg*7*OAAAAAPYOBAAA8O9AAAAA9gwEAAAADgAAAA5gAAYAwAAGAAAAAGBAAAAABgAGAAAADAMAAADAM*6*IAwAAAMAwAAAAYAhjAAAABgAGAAAAYAAAAOAABmAAAAZgAAQAACCOAAAAAP4OBAAA8O9AAAAA9w4AAAAADgAAAA5gAAYAQAAGIAAAIGBAAAAABgAGAABADAMAAADAM*6*IAwAAAMAwAAAAYAxjAAAABgAGAAAAYAAAAOAABmAAAAZgEAYAAAAOAQAAAP4OBAAA8O9AAAAA9gYEAAAIBgEAAA5gAAYAwAAGYAAAYGBAAAAABgAGAABADGMAAADAM*6*IAwAAAMAwAAAAYAxjAAAABgAGAAAAYAAAAOAABmEAAIZhMAYAAAgOAQAAAP4OBAAA8O9AAAAA9gYAAAAYBgEAAI5gEAYAQAAGIAAAYEBAAAAABgAGAABADAMAAADAM*6*IAwAAAMAwAAAAYAhiAAAABgAGAACAYAAAAOAIBmMAAMZhMAYAAAgOAQAAAP4OBAAA4O9AAAAA9gYAAAAIBgMAAM5hMAYAQAgGIQAAIEBAAAAABgAGAAAADAMAAADAM*8*wAAAIAwAAAAYAhiAAAADgAGAADAYDAAAGAcBmMAAMZgMAQAAAgOAwAAAPYOBAAA7O9GAAAA9gYEAAAMBgMAAM5hMAYAQAwGAwAAoABgAAAABgAGAAAADAMAAACAM*8*wAAAIAwAAAA4AFyAAAAHgAHAADAYDAAAGAcBmcAAMZgMAAAAAwOAwAAAPYOAACA4+8cAAAA5gYAAAAMBgMAAMZhcAYAABwGBwAAwAFwAAAAHgAHAAAADAMAAACAM*8*QAAAIAwAAAA4AFwAAAAHgAHAADAYDAAAEAcBmcAAMBgMAAAAAwOAwAAAPYGBABA4O9AAAAA5AQEAAAMBgMAAMZhcAIAABwGBwAAwAFwAAAAHAAHAAAACAMAAACAM*14*wAAAA4AFwAAAAHgAHAADAYDAAAEAcBgcAAMBgMAAAAAwOAwAAAPYGAAAA4O8AAAAA5AQAAAAMBAMAAMZhcAAAABwGBwAAwAFwAAAAHAAHAAAACAMAAACAM*14*gAAAAwAFwAAAAHgAHAADAQDAAAAAcBgcAAMBgM*6*OAAAAAPYGAAAA4G8AAAAA5*6*MBAMAAMRhcAAAABwGBwAAwAFwAAAAHAAHAAAACAIAAAC*21*Q*13*DAQDAAAAAcBgMAAMBgM*6*GAAAAAPYGAAAA4G8AAAAA5*6*MBAMAAMRhMAAAAAwEAwAAg*15*C*41*CAQ*6*IBgMAAIBAM*6*GAAAAAPYGAAAA8O8AAAAA5*6*IBAMAAMBAMAAAAAgEAQ*62*Q*6*IBgAAAIBAM*6*GAAAAAPYGAAAA4O8AAACA5BAAAAAIBAEAAIBAE*6*E*72*BgAAAAB*8*GAAAAAOYGAAAA4G8AAACA5BAAAAAIBAEAAAB*81*BAAAAAB*8*GAAAAAOYGAAAA4G8AAACAYTAAAAAIBAEAAAB*81*BAAAAAB*8*GAAAAAOYGAAAA4G8AAACAYBAAAAAIAAEAAAB*81*B*14*GAAAAAOYGAAAA4G8AAACAYBAAAAAIAAE*85*BAAAAABg*7*GAAAAAOQGAAAA4G4AAAAAY*7*BAAAAAB*81*BgAAAABg*7*GAAAAAOQGAAAAwG4AAAAAY*7*BgAAAABg*80*DgAAAABg*7*GAAAAAOQGAAAAwG4AAAAAY*7*BgAAAADg*7*G*72*DwAAAABg*7*EAAAAAGQCAAAAwG4AAAAAY*7*BgAAAADg*7*G*72*DgAAAABg*13*GQCAAAAwC4AAAAAY*7*BgAAAADg*7*G*72*DgAAAABg*13*G*6*wCYAAAAAY*7*BgAAAADg*7*O*72*DgAAAABg*13*G*6*wCYAAAAAY*7*BgAAAABg*86*Bg*13*G*6*wCY*13*BgAAAABg*86*Bg*13*G*6*QCY*13*Bg*107*G*6*QAY*122*E*6*QAY*122*E*8*Y*122*E*8*Q*131*Q*131*Q*131*Q*61*"];function gl(n){let t=Hx[n.f.family*4+n.rank-1],e=[];for(let i=0;i<t.length;i+=5)e.push({cell:t[i],x:t[i+1]/1e3,y:t[i+2]/1e3,z:t[i+3]/1e3,r:t[i+4]/1e3});return e}function Td(n){if(n.rank<3)return gl(n);let t=atob(Wx[n.f.family*2+n.rank-3].replace(/\*(\d+)\*/g,(i,s)=>"A".repeat(s))),e=[];for(let i=0;i<936*44;i++)t.charCodeAt(i>>3)>>(i&7)&1&&e.push({x:(Math.floor(i/792)-26)*.02+.01,y:(Math.floor(i%792/44)-9)*.02+.01,z:(i%44-22)*.02+.01,r:.0125});return e}var{clamp:Ed}=ze,Ee=(n,t,e)=>new z(n,t,e),Eh=n=>/^[4-6]-/.test(n),Wr=.25,Xx=4.6,Yx=2.1,qx=.28,Cd=.22,Qx=1.15,Zx=1.5;function wh(n,t){let e=n.f.family===1?n.f.arm/.98:1;return t.map(i=>({cell:i.cell,at:Ee(i.x,i.y,i.z*e),r:i.r}))}var Rd=(n,t)=>n.reduce((e,i)=>e+i.r**3,0)*4.2*t**3,we=new se,Pd=Ee(),xl=Ee(),Dd=Ee(),xi=Ee(),Id=Ee(),zn=Ee(),_l=Ee(),un=Ee(),as=Ee(),Fi=Ee(),Jx=Ee(),Sl=Ee();function Tn(n,t){let{u:e,g:i}=n,s=e.length;return n.now.copy(ol(i,t-e.die)).multiplyScalar(s).applyQuaternion(n.rot).add(n.base).addScaledVector(n.way,t-e.die),n.q.copy(n.rot).multiply(i.q),n.now}var $x=(n,t,e)=>e.copy(t.at).sub(n.g.center).multiplyScalar(n.u.length).applyQuaternion(n.q).add(n.now);function Ml(n,t,e,i){Tn(n,t-.02),Pd.copy(n.now),we.copy(n.q).invert(),Tn(n,t),e.subVectors(n.now,Pd).divideScalar(.02),we.premultiply(n.q),we.w<0&&we.set(-we.x,-we.y,-we.z,-we.w),i.set(we.x,we.y,we.z).multiplyScalar(2/.02)}var ls=Ee(),vl=[];function Od(n,t,e,i,s,r){let o=0;ls.setScalar(0),r.at.setScalar(0),we.copy(e).invert();let a=0,l=0;vl.length=0,Fi.subVectors(n.now,s).applyQuaternion(we);for(let c of t){let h=Fi.x-c.at.x*i,u=Fi.y-c.at.y*i,f=Fi.z-c.at.z*i,p=n.reach+c.r*i;h*h+u*u+f*f<p*p&&vl.push(c)}if(!vl.length)return 0;for(let c of n.balls){$x(n,c,Fi).sub(s).applyQuaternion(we);let h=c.r*n.u.length,u=0;for(let f of vl){let p=Fi.x-f.at.x*i,A=Fi.y-f.at.y*i,g=Fi.z-f.at.z*i,d=h+f.r*i,m=p*p+A*A+g*g;if(m>=d*d)continue;let v=Math.sqrt(m)||1e-6,M=d-v,_=M/v;o=Math.max(o,M),u=Math.max(u,M),a+=M,ls.x+=p*_,ls.y+=A*_,ls.z+=g*_;let S=M*(f.r*i-M*.5)/v;r.at.x+=f.at.x*i*M+p*S,r.at.y+=f.at.y*i*M+A*S,r.at.z+=f.at.z*i*M+g*S}u>h&&l++}return r.buried=l/n.balls.length,o?(ls.lengthSq()<1e-8&&ls.set(0,1,0),r.n.copy(ls).normalize().applyQuaternion(e),r.at.divideScalar(a).applyQuaternion(e).add(s),o):0}var Ld=(n,t,e)=>Od(n,t.balls,t.q,t.u.length,Jx.copy(t.g.center).multiplyScalar(-t.u.length).applyQuaternion(t.q).add(t.now),e),Bd=(n,t,e,i)=>Od(n,e,t.rot,t.length,t.pos,i),Nd=(n,t)=>n+Math.max(n*qx,Math.min(6,t*.8)),Kx=Ee(),yl=Ee();function Th(n,t,e,i,s){let{u:r,g:o}=n;Sl.subVectors(i,n.now),xi.crossVectors(Sl,e).multiplyScalar(n.mass/n.inertia).clampLength(0,Qx),Ml(n,t,Kx,yl),s?xi.copy(yl).multiplyScalar(.4):xi.add(yl).clampLength(0,Math.max(Zx,yl.length())),n.last=t,we.copy(n.rot).invert();let a=xi.clone().applyQuaternion(we),l=a.length();(o.hits??=[]).push({at:t-r.die,dv:e.clone().applyQuaternion(we).divideScalar(r.length),axis:a.normalize(),rate:l,q:o.q.clone()})}function Ud(n,{until:t,hit:e}){n.crashes=[];let i=[],s=[...n.kills].sort((y,x)=>y.die-x.die),r=n.ships.filter(y=>y.rank),o=new Set,a=new Map,l=new Map,c=new Map,h={n:Ee(),at:Ee()},u=new Map(r.map(y=>[y,wh(y,Td(y))])),f=new Map([...u].map(([y,x])=>[y,Math.max(...x.map(b=>b.at.length()+b.r))*y.length])),p=new Map(r.map(y=>[y,Rd(wh(y,gl(y)),y.length)])),A=0;function g(y){if(y.breakup.core||y.breach)return;Te(y,y.die);let x=wh(y,gl(y)),b=y.rot.clone(),C=y.pos.clone(),T=(y.wake??y.vel).clone();for(let R of y.knocks??[])T.add(R.push);for(let R of y.breakup.parts){let I=x.filter(G=>y.breakup.cells[G.cell]===R);if(!I.length)continue;let U=Math.max(...I.map(G=>G.at.distanceTo(R.center)+G.r))*y.length;if(U<Yx)continue;let L=Rd(I,y.length);i.push({id:A++,u:y,g:R,rot:b,base:C,way:T,balls:I,reach:U,mass:L,inertia:L*(U*.58)**2,big:U>=Xx,last:0,now:Ee(),q:new se})}}let d=s[0]?.die??1/0;for(let y=Math.ceil(d/Wr)*Wr;y<t;y+=Wr){for(;s.length&&s[0].die<=y;)g(s.shift());for(let x of i)Tn(x,y);for(let x=0;x<i.length;x++){let b=i[x],C=y-b.u.die;if(!(!b.big||C<b.g.start+.7))for(let T=0;T<x;T++){let R=i[T];if(!R.big)continue;let I=b.now.x-R.now.x,U=b.now.y-R.now.y,L=b.now.z-R.now.z,G=b.reach+R.reach;if(I*I+U*U+L*L>G*G){b.u===R.u&&o.add(b.id*4096+R.id);continue}if(y-R.u.die<R.g.start+.7)continue;let q=b.id*4096+R.id,H=Ld(b,R,h);if(b.u===R.u&&!o.has(q)){H||o.add(q);continue}H&&M(b,R,y,H)}}for(let x of r){if(y<x.arrive+1||y>=x.die||y>=x.depart)continue;let b=!1;for(let C of i){if(y-C.u.die<C.g.start+.7||(b||(Te(x,y),b=!0),!C.big&&x.rank<2))continue;let T=C.reach+f.get(x);if(C.now.distanceToSquared(x.pos)>T*T)continue;let R="s"+C.id+"/"+x.id,I=Bd(C,x,u.get(x),h);if(!I){l.delete(R);continue}_(C,x,y,R,I)}}}function m(y,x){if(x(y-Wr))return x(y),y;let b=y-Wr,C=y;for(let T=0;T<5;T++){let R=(b+C)/2;x(R)?C=R:b=R}return x(C),C}function v(y,x,b){let C=m(y,b);return C>=x?C:b(x)?x:null}function M(y,x,b,C){let T=Math.max(y.u.die+y.g.start+.05,x.u.die+x.g.start+.05,y.last+.03,x.last+.03),R=v(b,T,L=>(Tn(y,L),Tn(x,L),Ld(y,x,h)>0));if(R===null){Tn(y,b),Tn(x,b);return}un.copy(h.n),Ml(y,R,zn,xi),zn.add(as.crossVectors(xi,xl.subVectors(h.at,y.now))),Ml(x,R,_l,Id),_l.add(as.crossVectors(Id,Dd.subVectors(h.at,x.now))),zn.sub(_l);let I=-zn.dot(un),U=Nd(I,C);if(U>.12){let L=U/(1/y.mass+1/x.mass+Sl.crossVectors(xl,un).lengthSq()/y.inertia+xi.crossVectors(Dd,un).lengthSq()/x.inertia);as.copy(zn).addScaledVector(un,I).clampLength(0,U).multiplyScalar(-Cd);let G=un.clone().add(as.divideScalar(U)).multiplyScalar(L);Th(y,R,G.clone().divideScalar(y.mass),h.at),Th(x,R,G.clone().divideScalar(-x.mass),h.at);let q=Math.min(y.reach,x.reach),H=y.id*4096+x.id,nt=(a.get(H)??0)<=R;a.set(H,R+.9),nt&&I>.5&&n.crashes.push({t:R,at:h.at.clone(),normal:un.clone(),drift:_l.clone().addScaledVector(zn,.5),a:y.u,b:x.u,partA:y.g,partB:x.g,size:q,closing:I,power:Ed(.16+I*.07+q*.006,.16,1)})}Tn(y,b),Tn(x,b)}function _(y,x,b,C,T){let R=Math.max(y.u.die+y.g.start+.05,x.arrive+1,y.last+.03),I=v(b,R,B=>(Tn(y,B),Te(x,B),Bd(y,x,u.get(x),h)>0));if(I===null){Tn(y,b),Te(x,b);return}un.copy(h.n);let U=l.get(C);if(U)h.buried>.6&&un.copy(U).applyQuaternion(x.rot);else{we.copy(x.rot).invert();let B=y.now.clone().sub(x.pos).applyQuaternion(we);B.x-=Ed(B.x,-.4*x.length,.4*x.length),B.lengthSq()<.01&&B.set(0,1,0),l.set(C,B.normalize())}Ml(y,I,zn,xi),zn.add(as.crossVectors(xi,xl.subVectors(h.at,y.now))),zn.sub(x.vel);let L=c.get(C),G=L&&I-L.t<4?L.count+1:1,q=G>4;c.set(C,{t:I,count:G});let H=-zn.dot(un),nt=p.get(x),P=q&&h.buried<=.6?H+Math.min(1.5,T*.4):Nd(H,T);if(P>.12){let B=P/(1/y.mass+1/nt+Sl.crossVectors(xl,un).lengthSq()/y.inertia);as.copy(zn).addScaledVector(un,H).clampLength(0,P).multiplyScalar(-Cd);let k=un.clone().add(as.divideScalar(P)).multiplyScalar(B);Th(y,I,k.clone().divideScalar(y.mass),h.at,q);let $=(a.get(C)??0)<=I;a.set(C,I+1.4);for(let tt of e(x,y,I,{contact:h.at.clone(),push:k.divideScalar(-nt),closing:H,fresh:$&&H>.5,share:y.mass/nt}))s.includes(tt)||s.push(tt),s.sort((Y,it)=>Y.die-it.die)}Tn(y,b),Te(x,b)}let S=new Map;n.crashes=n.crashes.sort((y,x)=>x.power-y.power).filter(y=>{let x=S.get(y.a)??[];return S.set(y.a,x),x.every(b=>Math.abs(b-y.t)>.08)&&!!x.push(y.t)}).sort((y,x)=>y.t-x.t)}var{clamp:hs}=ze,kn=(n,t,e)=>new z(n,t,e),kd=kn(),Ph=kn(),Gd=kn(),Vd=kn(),Yr=kn();function qr(n,t,e,i=Yr){return Te(n,e),Te(t,e),bd(n,n.pos,kd.set(1,0,0).applyQuaternion(n.rot),Ph.set(0,1,0).applyQuaternion(n.rot),t,t.pos,Gd.set(1,0,0).applyQuaternion(t.rot),Vd.set(0,1,0).applyQuaternion(t.rot),i)}var Qr=new Map;function Rh(n){let t=new Float32Array((2*wn+1)*3);for(let e=0;e<2*wn+1;e++)Te(n,e/2),n.pos.toArray(t,e*3);Qr.set(n,t)}function Dh(n,t,e,i){let s=Qr.get(n),r=Qr.get(t),o=Math.min(2*wn,Math.round(e*2))*3,a=.51*(n.length+t.length)+i;return(s[o]-r[o])**2+(s[o+1]-r[o+1])**2+(s[o+2]-r[o+2])**2>a*a}var Hd=(n,t)=>t>n.arrive+.3&&t<Math.min(n.die,n.depart),Ys=n=>n.length**2.4;function bl(n,t,e,i,s,r,o,a){let l=i.rot.clone().invert(),c=(a.contact??r).clone().sub(i.pos).applyQuaternion(l).divideScalar(i.length),h={kind:t,t:e,end:e,target:i,gun:s,at:hs(c.x,-.4,.4),bias:0,side:1,power:o,from:null,source:r.clone(),impact:!0,...a};return n.impacts.push(h),h}var Wd=[0,13,8,4.5,2.4];function wl(n,t,e,i,s){if(e.clampLength(0,Wd[n.rank]),t>=n.die){(n.knocks??=[]).push({t,push:e});return}let r=i.clone().sub(n.pos).applyQuaternion(n.rot.clone().invert()).divideScalar(n.length),o=e.clone().applyQuaternion(n.rot.clone().invert()),a=e.length();(n.shoves??=[]).push({t,push:e,tau:s,yaw:hs((r.z*o.x-r.x*o.z)*4/n.length,-.3,.3),roll:hs((o.z*.5+r.z*o.y)*6/n.length+Math.sign(o.z||1)*a/n.length*.6,-.34,.34)})}function jx(n,t){if(n.impacts=[],n.blasts=[],n.rams=[],!n.ships[0].lane)return;let e=new Set([n.gravityTarget,n.gravity?.gun,...n.gravity?.victims??[],...n.wells.map(i=>i.source)]);for(let i of n.ships)Rh(i);n.game||t_(n,t,e),e_(n,t,e),Fd(n);for(let i of n.ships)(i.shoves||i.ram)&&Rh(i);n_(n),Fd(n),Eh(n.seed)&&i_(n,t,e),Qr.clear(),n.impacts=n.impacts.filter(i=>i.t<i.target.die),n.kills.sort((i,s)=>i.die-s.die),n.impacts.sort((i,s)=>i.t-s.t)}var Ch=kn(),Xr=kn(),cs=kn();function Xd(n,t,e,i){let s=n.ram;n.ram=null,qr(n,t,e,cs),cs.negate(),Xr.set(1,0,0).applyQuaternion(t.rot);let r=hs(i.subVectors(n.pos,t.pos).dot(Xr)/t.length,-.3,.3);cs.addScaledVector(Xr,-cs.dot(Xr)).normalize();let o=cs.dot(Ph.set(0,1,0).applyQuaternion(t.rot)),a=Math.sqrt(Math.max(0,1-o*o)),l=r,c=0;for(let u of[0,.075,-.075,.15,-.15,.225,-.225])if(l=hs(r+u,-.38,.38),c=bh(t,l,o,a),c>t.length*.045)break;Ch.copy(t.pos).addScaledVector(Xr,l*t.length).addScaledVector(cs,c),i.subVectors(Ch,n.pos).normalize();let h=i.dot(cs)<-.6;return i.multiplyScalar(-.42*n.length).add(Ch).sub(n.pos),n.ram=s,h}function Fd(n){for(let{a:t,b:e,to:i}of n.rams){Xd(t,e,i,t.ram.delta),Ih(t),Te(e,i),Te(t,i);let s=n.impacts.find(r=>r.gun===t&&r.target===e&&r.kind==="ram"&&!r.scrape);t.wake.copy(e.vel).lerp(t.vel,.16),s.source.copy(t.pos),s.contact.set(.46,0,0).multiplyScalar(t.length).applyQuaternion(t.rot).add(t.pos)}}function t_(n,t,e){let i=[.8,.4],s=kn(),r=kn();for(let o of i){if(t()>o)continue;let a=null;for(let d of n.kills){let m=d.die;if(!(d.rank>3||d.breach||d.failure==="core"||e.has(d)||d.ram||m<n.firstShot+17||m>n.finale-8||m<d.arrive+14)&&!(d.systems&&d.systems.drive.down<m||n.rams.some(v=>Math.abs(v.to-m)<16||v.b===d))&&!(n.wells.some(v=>m>v.t-13&&m<v.t+11)||(n.highlights??[]).some(v=>m>v.t-6&&m<v.end+7)))for(let v of n.ships){if(v===d||v.rank<Math.max(2,d.rank)||e.has(v)||Dh(d,v,m,260)||!Hd(v,m-10)||v.die<m+7||v.depart<m+7||!Xd(d,v,m,s))continue;let M=s.length(),_=[0,210,150,95][d.rank];if(M>_||M<18)continue;let S=v.rank*.8+(v.f===d.f?0:1.3)+d.rank*.6-M/_*1.4+t()*.8;if(a&&S<=a.score)continue;let y={from:m-9.5,to:m,delta:s.clone(),target:v};d.ram=y;let x=!0;for(let b=m-8;b<m-.2&&x;b+=.6){Te(d,b),r.copy(d.pos);for(let C of n.ships){let T=Math.min(2*wn,Math.round(b*2))*3,R=Qr.get(C),I=.51*(d.length+C.length)+9;if(!(C===d||C===v||(R[T]-r.x)**2+(R[T+1]-r.y)**2+(R[T+2]-r.z)**2>I*I||b<C.arrive||b>Math.min(C.depart,C.die+12))&&qr(d,C,b)<3){x=!1;break}}x&&b<m-1.6&&qr(d,v,b)<1&&(x=!1)}delete d.ram,x&&(a={score:S,a:d,b:v,ram:y})}}if(!a)continue;let{a:l,b:c,ram:h}=a,u=h.to;l.ram=h,Ih(l),Qd(n,l,h.from),l.felled="ram",l.failure="magazine",os(l,t),zr(n,l),Te(c,u),Te(l,u);let f=l.vel.clone(),p=Ys(l)/(Ys(l)+Ys(c));l.wake=c.vel.clone().lerp(f,.16);let A=kn(.46,0,0).multiplyScalar(l.length).applyQuaternion(l.rot).add(l.pos),g=f.clone().sub(c.vel).multiplyScalar(Math.max(.05,p)).clampLength(0,9);bl(n,"ram",u,c,l,l.pos,1,{contact:A}),wl(c,u,g,A,4.2),n.rams.push({a:l,b:c,from:h.from,to:u}),e.add(l),e.add(c)}}var Yd=n=>n.length*[0,1.5,1.35,1.2,1.1][n.rank];function e_(n,t,e){let i=[...n.kills].sort((o,a)=>o.die-a.die),s=0,r=n.fleets.map(o=>o.ships.filter(a=>a.die<wn).length);for(let o=0;o<i.length;o++){let a=i[o],l=a.die;if(a.failure==="core")continue;let c=Yd(a);n.blasts.push({t:l,u:a,reach:c});for(let h of n.ships){if(h===a||Dh(a,h,l,c+12)||!Hd(h,l+.1))continue;let u=Math.max(0,qr(a,h,l));if(u>c)continue;let f=1-u/c,p=f**1.35*Math.min(1,(a.length/h.length)**.8);if(p<.07)continue;let A=l+.12+u/(c*1.5),g=Yr.clone();if(A>=Math.min(h.die,h.depart)-.05)continue;let d=a.ram?.target===h,m=a.pos.clone();d||bl(n,"blast",A,h,a,m,p,{drain:20+190*p}),d||wl(h,A,g.multiplyScalar(11*p*Math.sqrt(Math.min(1.6,a.length/h.length))),m,3.1);let v=A+.5+t()*1.9;if(!n.game&&h.rank<3&&h.rank<=a.rank&&!h.ram&&!e.has(h)&&s<3&&p>.42&&t()<.62&&v<h.die-1&&v<n.finale-3&&r[h.f.side]<h.f.ships.length*.8&&v>h.arrive+4){let M=n.impacts.at(-1);M.breaks=!0,qd(n,h,v,t),s++,r[h.f.side]++,i.push(h),i.splice(o+1,1/0,...i.slice(o+1).sort((_,S)=>_.die-S.die))}}}}function qd(n,t,e,i){t.die=e,t.depart=1/0,t.felled="blast",t.failure="magazine",n.kills.includes(t)||n.kills.push(t),os(t,i),zr(n,t),n.raids=n.raids.filter(s=>!(s.target===t&&s.end>e)),Qd(n,t,e)}function Qd(n,t,e){for(let i of n.raids)if(i.gun===t&&i.end>e-1){let s=t.f.ships.find(r=>r!==t&&r.arrive+1<i.t&&r.die>i.end+1&&!r.ram&&(r.systems?.guns.down??1/0)>i.end);s&&(i.gun=s)}}function zd(n,t,e){if(qr(n,t,e)>0)return-1;let i=(s,r,o,a,l)=>{let c=a.clone().sub(s.pos),h=Yr.dot(r),u=l*Yr.dot(o),f=Math.sqrt(Math.max(0,1-h*h-u*u)),p=Math.hypot(u,f)||1;return Math.hypot(bh(s,c.dot(r)/s.length,u/p,f/p)*p,h*s.length*.16)};return i(n,kd,Ph,Vr,1)+i(t,Gd,Vd,Hr,-1)-Vr.distanceTo(Hr)}function n_(n){let t=n.ships,e=new Map,i=.5,s=Eh(n.seed);for(let r=n.firstShot;r<n.finale+4;r+=i)for(let o=1;o<t.length;o++)for(let a=0;a<o;a++){let l=t[o],c=t[a],h=o*1e3+a;if(s&&r>=Math.min(l.die,c.die)||Dh(l,c,r,0)||r<l.arrive+1||r<c.arrive+1||r>Math.min(l.depart,c.depart)||r>=l.die&&r>=c.die||r>Math.min(l.die,c.die)+14||(e.get(h)??-9)>r||l.ram?.target===c||c.ram?.target===l)continue;let u=zd(l,c,r);if(u<.5)continue;let f=Yr.clone(),p=l.pos.clone().lerp(c.pos,l.length/(l.length+c.length)),A=r>=l.die||r>=c.die,g=Ys(c)/(Ys(l)+Ys(c)),d=u;for(let M=r+1;M<r+12;M+=1)d=Math.max(d,zd(l,c,M));d=Math.min(d+4,40),Te(l,r),Te(c,r);let m=l.vel.distanceTo(c.vel),v=hs(.3+m*.05+Math.min(l.length,c.length)/300,.3,.9);for(let[M,_,S,y]of[[l,c,g,-1],[c,l,1-g,1]])r<M.die&&bl(n,"ram",r,M,_,_.pos,v*(A?.7:1),{contact:p,scrape:!0}),wl(M,r,f.clone().multiplyScalar(y*S*d/2.4),p,3),Rh(M);e.set(h,r+13)}}function i_(n,t,e){let i=n.fleets.map(o=>o.ships.filter(a=>a.die<wn).length),s=new Map,r=0;Ud(n,{until:n.finale+12,hit(o,a,l,{contact:c,push:h,closing:u,fresh:f,share:p}){let A=hs(.2+u*.045+a.reach/o.length*.7,.2,.95),g=null;f&&!a.big?n.crashes.push({t:l,at:c,normal:h.clone().negate().normalize(),drift:o.vel.clone(),a:a.u,b:o,size:a.reach,closing:u,power:A*.6}):f&&(l-(s.get(o)??-9)>.8||A>.6)&&(s.set(o,l),g=bl(n,"ram",l,o,a.u,c.clone(),A,{contact:c,scrape:!0,debris:!0,drain:15+130*A*Math.min(1,p*2),size:a.reach*1.6,section:a.g,closing:u})),!e.has(o)&&!n.rams.some(m=>m.a===o||m.b===o)&&h.length()>.04&&wl(o,l,h.clampLength(0,Wd[o.rank]*.5),c,3);let d=l+.35+t()*.5;if(!n.game&&g&&o.die>=wn&&a.big&&r<2&&o.rank===1&&p>.3&&u>4.5&&!e.has(o)&&!o.ram&&!n.rams.some(m=>m.b===o)&&d<n.finale-3&&i[o.f.side]<o.f.ships.length*.8){g.breaks=!0,r++,i[o.f.side]++;for(let m of n.impacts)m.gun===o&&!m.debris&&m.t>d&&m.target.shoves&&(m.target.shoves=m.target.shoves.filter(v=>v.t!==m.t));return n.impacts=n.impacts.filter(m=>m.gun!==o||m.debris||m.t<=d),qd(n,o,d,t),n.blasts.push({t:d,u:o,reach:Yd(o)}),[o]}return[]}})}var Tt=(n,t,e)=>new z(n,t,e),{clamp:vi,lerp:$d,smoothstep:en}=ze,Gn=Math.PI*2;function s_(n){let t=2166136261;for(let e=0;e<n.length;e++)t=Math.imul(t^n.charCodeAt(e),16777619);return t>>>0}function ke(n){let t=s_(n),e=()=>{let i=t+=1831565813;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return e.pick=i=>i[Math.floor(e()*i.length)],e.range=(i,s)=>i+(s-i)*e(),e}var wn=150;var Zd=.72,G3=[.23,.47,.86,1.14],V3=n=>n?14:27;function H3(n){let t=ke(n+"/fragments");return Array.from({length:187},()=>{let e=t.range(.06,.68);return{dir:Tt(t()-.5,t()-.5,t()-.5).normalize().multiplyScalar(e),spin:t()*6,power:t.range(.45,1.52),delay:t.range(0,.64)}})}function W3(n,t){return Tl(n,n.failure==="core"?-.19:n.failure==="drive"?-.34:n.failure==="fuel"?.09:n.breach?.bow?-.04:.18,0,0,t)}function X3(n,t){for(let e of n.kills){if(e.rank<3)continue;let i=t-e.die;if(i>.19&&i<1.84)return 1-.58*en(i,.19,.42)*(1-en(i,1.19,1.84))}return 1}function Y3(n,t){return t>n.depart?vi((t-n.depart)/Zd,0,1)**3*2400:-(vi((n.arrive-t)/Zd,0,1)**3)*(1150+n.length*2)}var jn=new Xn(0,0,0,"YXZ"),r_=Tt();function Ui(n,t,e=n.pos){n.strains&&(n.strain=id(n.strains,t));let{f:i,phase:s,origin:r,rank:o,yaw:a}=n,l=i.sign,c=[0,1.03,.82,.58,.47][o],h=Math.min(t,n.systems?.drive.down??1/0),u=s+h*.038,f=e===n.pos?n.vel:r_;f.set(l*(c+.19*Math.cos(u)),.26*Math.cos(u*1.14),l*(.304*Math.sin(u)-c*Math.sin(a)));let p=Ad(n,t,e,f);e.add(r),e.x+=l*(h*c+Math.sin(u)*5),e.z-=l*(h*c*Math.sin(a)+8*Math.cos(u)),e.y+=Math.sin(u*1.14)*6;let A=n.lane?wd(n,t,e,f):null;if(e===n.pos){if(jn.set(.035*Math.cos(u)+p.bank,a+(l<0?Math.PI:0)+.1*Math.sin(u)+p.yaw,.045*Math.sin(u*1.14)),A&&(jn.x+=ue.bank,jn.y+=ue.yaw,ue.charge)){let g=jn.y+(n.ram.way??0),d=Math.atan2(-ue.run.z,ue.run.x)-g;ue.turn=(n.ram.way??0)+Math.atan2(Math.sin(d),Math.cos(d)),jn.y+=ue.turn*ue.charge,jn.z+=(Math.atan2(ue.run.y,Math.hypot(ue.run.x,ue.run.z))-jn.z)*ue.charge}n.rot.setFromEuler(jn)}return e}function Ih(n){n.ram.way=0,Ui(n,n.ram.to),n.ram.way=ue.turn}function Te(n,t){if(Ui(n,Math.min(t,n.die)),t>n.die&&!n.breakup?.core&&(n.pos.addScaledVector(n.wake??n.vel,t-n.die),n.knocks))for(let e of n.knocks)t>e.t&&n.pos.addScaledVector(e.push,t-e.t)}var Lh=Tt(),Bh=Tt(),zi=Tt();function Kd(n,t,e=n.pos){let{f:i,phase:s,row:r,wing:o}=n,a=i.sign,l=r.phase+t*r.speed-Math.abs(o)*.055,c=l*1.59+r.bank,h=s+t*.46;e.set((r.x+Math.sin(l)*r.range+Math.sin(h)*2.6)*a,r.y+Math.cos(c)*r.high+o*1.85+1.6*Math.cos(h),(r.z+r.cross*Math.sin(l*2+r.bank)+o*6.2+Math.cos(h)*4)*a);let u=t-n.arrive,f=r.home,p=Math.min(f.link.down,i.blackout,(r.base??f).die),A=en(u,6,r.mission==="hunt"?18:13)*(1-en(t,p,p+7));if(A>0&&r.mission==="escort"){let g=t*.171+r.bank+o*.046;zi.set(Math.cos(g)*(f.length*.61+37)-Math.abs(o)*4,18+10*Math.sin(g*2)+o*2.7,r.side*(f.length*.33+28)+Math.sin(g)*23+o*4.4),e.lerp(zi.applyQuaternion(f.rot).add(f.pos),A)}else if(A>0&&r.mission==="hunt"){let g=r.prey.members[n.k%r.prey.members.length],d=t-1.05-Math.abs(o)*.19,m=A*(1-en(d,g.die,g.die+8));d>g.arrive&&m>0&&(jd(g,Math.min(d,g.die),zi),zi.y+=5+o*1.45,zi.z+=o*2.7,e.lerp(zi,m),e.y+=Math.sin(m*Math.PI)*(36+o*3))}else if(A>0&&r.mission==="strike"&&r.target){let g=r.target,d=A*(1-en(t,g.die-1,g.die+5));if(d>0){let m=t*.34+r.bank+o*.055;zi.set(Math.cos(m)*(g.length*.78+44)-Math.abs(o)*4.5,Math.sin(m*2)*(g.length*.26+24)+o*3.2,Math.sin(m)*(g.length*.52+34)+r.side*14+o*4.8),e.lerp(zi.applyQuaternion(g.rot).add(g.pos),d*.88)}}if(t>p){let g=en(t,p,p+9);e.z+=g*o*13,e.y+=g*Math.sin(s)*31,t>i.ships[0].die&&(e.x-=a*6*(t-i.ships[0].die)**2)}if(u<8&&(Tl(f,-.06,.018,r.side*ss[f.f.family].bay,Lh),Bh.set(1,.06,r.side*.42).applyQuaternion(f.rot),Lh.addScaledVector(Bh,Math.max(0,u)*21),e.lerp(Lh,1-en(u,1,8))),e===n.pos){let g=n.vel.set(a*(Math.cos(l)*r.range*r.speed+1.196*Math.cos(h)),-Math.sin(c)*r.high*r.speed*1.59-.736*Math.sin(h),a*(r.cross*Math.cos(l*2+r.bank)*2*r.speed-1.84*Math.sin(h)));u<8&&g.lerp(Bh.multiplyScalar(21),1-en(u,1,8)),n.rot.setFromEuler(jn.set(.58*Math.sin(c)+.14*Math.sin(h),Math.atan2(-g.z,g.x),Math.atan2(g.y,Math.hypot(g.x,g.z))))}return e}var fn=6,En=Tt(),_i=Tt(),Jd=Tt();function q3(n){let t=new Map,e=Tt(),i=Tt(),s=Tt(),r=Tt(),o=Tt();function a(c){for(let h=Math.floor((c.pos.x-17)/32);h<=Math.floor((c.pos.x+17)/32);h++)t.has(h)||t.set(h,[]),t.get(h).push(c)}n.collisions=[];let l=wn*fn+2;for(let c of n.fighters)c.path=new Float32Array(l*3),c.first=Math.ceil(c.arrive*fn),c.avoid=0,c.last=0,c.dodge=0;for(let c of n.ships)c.axis=Tt();for(let c=0;c<l;c++){let h=c/fn;for(let u of n.ships)Te(u,h),u.axis.set(1,0,0).applyQuaternion(u.rot),h>=u.die&&Ah(u,h-u.die);for(let u of t.values())u.length=0;for(let u of n.fighters){if(c<u.first||c>Math.ceil(u.die*fn))continue;Kd(u,h,e),c===u.first&&e.toArray(u.path,c*3),En.fromArray(u.path,Math.max(c-1,u.first)*3),_i.copy(e),_i.y+=u.avoid,r.subVectors(_i,En).clampLength(0,10),u.avoid*=.93,u.dodge*=.75;let f=null;if(!n.game){for(let p of n.blasts??[])if(h>=p.t&&h<p.t+.5&&h-u.arrive>2&&e.distanceTo(p.u.pos)<p.reach*.62){f=p.u,u.scorched=!0;break}}if(!f)for(let p of n.ships){let A=p.length;if(e.distanceToSquared(p.pos)>(A*.84+36)**2||p===u.row.home&&h-u.arrive<1.6)continue;let d=Math.max(0,h-p.die)?p.breakup.parts:null;for(let m=0;m<(d?.length||1);m++){let v=d?.[m];if(v?.dead)continue;let M=v?v.half:.49;v?(o.set(1,0,0).applyQuaternion(v.q).applyQuaternion(p.rot),s.copy(v.center).applyQuaternion(v.q).add(v.offset).multiplyScalar(A).applyQuaternion(p.rot).add(p.pos)):(o.copy(p.axis),s.copy(p.pos)),i.subVectors(_i,s);let _=i.dot(o),S=(v?v.wide:p.f.family?ss[p.f.family].bay+.002:.18)*A+2,y=(v?v.high:.12)*A+2;if(Math.abs(_)>A*M+29)continue;i.addScaledVector(o,-vi(_,-A*M,A*M));let x=Math.hypot(i.x,i.z);if(x>S+24||Math.abs(i.y)>y+24)continue;let b=Math.sign(i.y)||1,C=Math.max(0,y+9-Math.abs(i.y))*(1-en(x,S,S+24)),T=Math.min(u.row.mission==="hunt"?7:4.4,C);if(u.avoid+=b*T,x<S&&Math.abs(i.y)<y){let R=Math.max(0,y-Math.abs(i.y)-T);if(R>4.5&&Math.abs(r.y)>3.6&&h-u.arrive>3&&x<S*.77){f=p;break}u.avoid+=b*R}}if(f)break}e.y+=u.avoid;for(let p of t.get(Math.floor(e.x/32))??[]){if(p.die<=h||p.row===u.row)continue;let A=e.x-p.pos.x,g=e.y-p.pos.y,d=e.z-p.pos.z;if(A*A+g*g+d*d>289)continue;let m=3*Math.max(c-1,p.first);s.set(En.x-p.path[m],En.y-p.path[m+1],En.z-p.path[m+2]),i.set(A,g,d).sub(s);let v=i.lengthSq(),M=vi(-s.dot(i)/Math.max(1e-4,v),0,1),_=s.addScaledVector(i,M).length();if(!n.game&&_<1.32&&v>7&&h-u.arrive>1&&h-p.arrive>1){e.lerp(En,1-M),p.die=h,p.pos.copy(e),e.toArray(p.path,c*3),f=p;break}if(_<5){let S=(g<0?-1:1)*(5-_)*.65;u.avoid+=S,e.y+=S}}if(f&&n.game&&(f=null),f){if(u.die=h,u.scorched){u.pos.copy(e),e.toArray(u.path,c*3),a(u);continue}u.collision=!0,n.collisions.push({t:h,other:f,u,pos:e.clone(),velocity:r.clone().multiplyScalar(fn)})}u.pos.copy(e),e.toArray(u.path,c*3),a(u)}}}function jd(n,t,e=n.pos){if(!n.path)return Kd(n,t,e);let i=vi(t*fn,n.first,Math.ceil(n.die*fn)),s=Math.min(Math.floor(i),wn*fn),r=Math.max(n.first,s-1),o=Math.min(s+1,Math.ceil(n.die*fn));if(En.fromArray(n.path,s*3),_i.fromArray(n.path,o*3),e.lerpVectors(En,_i,i-s),e===n.pos){En.fromArray(n.path,r*3);let a=n.vel.subVectors(_i,En).multiplyScalar(fn/Math.max(1,o-r));if(o>s){let l=Math.min(o+1,Math.ceil(n.die*fn),wn*fn+1);En.fromArray(n.path,s*3),_i.fromArray(n.path,l*3),Jd.subVectors(_i,En).multiplyScalar(fn/(l-s)),a.lerp(Jd,i-s)}n.rot.setFromEuler(jn.set(.53*Math.sin(n.row.bank+t*.29)+.15*Math.sin(n.phase+t*.46),Math.atan2(-a.z,a.x),Math.atan2(a.y,Math.hypot(a.x,a.z))))}return e}function Q3(n,t){for(let e of n.ships)Te(e,t),e.breach?.bow&&fd(e,t),e.loose&&ud(e.loose,t),t>=e.die&&Ah(e,t-e.die);for(let e of n.fighters)jd(e,Math.min(t,e.die))}function Z3(n){let t=ke(n.seed+"/reactors");n.game||(n.wells=[]);for(let e of n.kills){e.failure=e.rank===4||e.chainFailure?"magazine":t.pick(["drive","magazine","fuel","core"]),os(e,ke(n.seed+"/break/"+e.id));let i=e.f.side+":"+e.rank,s=e===n.gravityTarget||e.breach||n.breachedRanks.has(i);e.failure==="core"&&e.rank>=3&&!s?(n.breachedRanks.add(i),Ui(e,e.die),e.breach=xh(e,e.die+.09,!1),n.wells.push({t:e.die+.6,p:Tl(e,-.19,0,0),radius:e.length*1.28,source:e})):e.failure==="core"&&e.rank>=3&&s&&(e.failure=t.pick(["drive","magazine","fuel"]),os(e,ke(n.seed+"/break/"+e.id)))}if(!n.wells.length&&t()<.68){let e=n.kills.find(i=>i.rank===3&&i!==n.gravityTarget&&!i.breach&&!i.chainFailure&&!n.breachedRanks.has(i.f.side+":"+i.rank));e&&(e.failure="core",n.breachedRanks.add(e.f.side+":"+e.rank),os(e,ke(n.seed+"/break/"+e.id)),Ui(e,e.die),e.breach=xh(e,e.die+.09,!1),n.wells.push({t:e.die+.6,p:Tl(e,-.19,0,0),radius:e.length*1.28,source:e}))}for(let e of n.kills)zr(n,e)}function Tl(n,t,e,i,s=Tt()){return ja(n,t,e,i,s).multiplyScalar(n.length).applyQuaternion(n.rot).add(n.pos)}function J3(n,t){let e=0,i=n.length;for(;e<i;){let s=e+i>>1;n[s].t<t?e=s+1:i=s}return e}var El=`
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
`;function j3(){let n=new Uint8Array(131072),t=ke("dust");for(let i=0;i<n.length;i+=2)n[i]=t()*256;for(let i=0;i<256;i++)for(let s=0;s<256;s++)n[2*(256*i+s)+1]=n[2*((s+37)%256+256*((i+17)%256))];let e=new Ji(n,256,256,Zn);return e.minFilter=e.magFilter=Me,e.wrapS=e.wrapT=vn,e.needsUpdate=!0,e}var Nh=`varying vec2 vUv;
void main(){vUv=uv; gl_Position=vec4(position.xy,0.,1.);}`,o_=El+`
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
}`,Oh=El+`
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
}`,e0=Oh.replace("float high=",`vec3 w=vec3(d.x*2.3,d.y*31.+curl*2.6,d.z*2.3)+offset;
  float shear=fbm(w*.8);
  stria=.54*fbm(vec3(d.x*2.7,d.y*44.+shear*4.2+curl*2.4,d.z*2.7)+offset)+.46*fbm(vec3(d.x*8.,d.y*118.+shear*11.,d.z*8.)+offset);
  float high=`).replace(".4+.2*sin(lat)+.13*sin(3.2*lat)+.4*(stria-.4)",".4+.13*sin(lat*.7+shear*2.)+.08*sin(2.3*lat+shear*3.)+.85*(stria-.45)").replace("stria*.9+.24*sin(lat*4.)+.4*clouds-.28","(stria-.36)*1.5+.12*sin(lat*1.3)+.22*(shear-.4)");if(e0.length<Oh.length+200)throw Error("Planet shader has changed");var Cl=`vec2 coord(vec3 d){return vec2(atan(d.x,-d.z)*.15915494,asin(clamp(d.y,-1.,1.))*.31830989)+.5;}
`;function t0(n,t,e,i){let s=new _e(i,i/2,{depthBuffer:!1,wrapS:vn,minFilter:$e,generateMipmaps:!0}),r=new Ne(new mi(2,2),new Je({uniforms:t,vertexShader:Nh,fragmentShader:e,depthTest:!1}));r.frustumCulled=!1;let o=n.getRenderTarget(),a=n.xr.enabled;try{n.xr.enabled=!1,n.setRenderTarget(s),n.render(r,new Ai)}finally{n.setRenderTarget(o),n.xr.enabled=a,r.material.dispose(),r.geometry.dispose()}return s}var a_=`varying vec3 ray;
void main(){
  ray=position;
  vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*ray,1.);
  gl_Position=p.xyww;
}`,n0=`
varying vec3 ray;
uniform sampler2D deepMap, globe;
uniform vec3 sun,starColor,planet,tint,surface,cloud,ringN,moon,moonB;
uniform float size, dustBands, spin,seed,moonSize,ringWidth,biome;
uniform mat3 tilt;
uniform bool screenOutput;
`+Cl+`vec3 panorama(sampler2D map,vec2 uv){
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
}`,l_=[[1194090,5515861,14126454,3772372,1458538,12048356],[1196892,2504049,7058125,4896465,1524564,15325624],[1980003,6894152,13533018,15042117,8337188,16765094],[2702696,2959456,8946391,8752632,2828124,13485307],[1256801,2510967,12088135,4367359,1522541,12641023]],c_=[[1,.82,.61],[.86,.85,.96],[1.18,.78,.49],[1.06,.81,.65],[.81,.845,1.035]];function h_(n,t){let e=n.sky,i=ke((e?.seed??n.seed)+"/sky"),s=i.pick(l_),[r,o,a,l,c,h]=s.map(S=>new Ct(S)),u=i()<.43?1:0,f=Tt(i.range(.79,.88),i.range(.018,.19),i.range(-.59,-.41)).normalize(),p=Tt(i.range(.06,.34),i.range(.12,.34),-1).normalize(),A=i.range(-.41,.4),g=new Lt().setFromMatrix4(new te().makeRotationZ(A)),d=Tt(Math.sin(A),Math.cos(A),i.range(.28,.65)).normalize(),m=i.range(.31,.445),v={randomMap:t,mist:r,dust:o,haze:a,tint:l,surface:c,cloud:h,planet:p,sun:f,tilt:g,ringN:d,angle:i.range(-.53,.61),offset:Tt(i()*91,i()*73,i()*63),size:m,bands:u,dustBands:i.range(.39,.91),spin:0,seed:i()*49,moonSize:i.range(.042,.078),screenOutput:!1,moon:Tt(.62,i.range(.13,.36),-.92).normalize(),moonB:Tt(-.35,.028,-.93).normalize(),ringWidth:i.range(1.21,2.38)},M=ke((e?.seed??n.seed)+"/system"),_=v.biome=e?.biome??Math.floor(M()*5);return _===1?(p.set(M.range(.11,.37),-.54,-1).normalize(),v.size=.61,v.dustBands=0,v.bands=0,v.moonSize*=.47,l.setHex(5683934),c.setHex(1524067),h.setHex(12445680),f.set(.64,.36,-.77).normalize()):_===2?(p.set(.22,.15,-1).normalize(),v.size=.357,v.dustBands=0,v.bands=0,r.setHex(6498595),a.setHex(15898964),l.setHex(14639141),c.setHex(1904657),h.setHex(5520178),f.set(.85,-.129,-.58).normalize(),v.moon.set(.82,.31,-.86).normalize()):_===3?(v.bands=1,v.size=.478,v.dustBands=.36,p.set(.76,.19,-1).normalize(),d.set(-.68,.64,.34).normalize(),f.set(.08,.14,-1).normalize(),v.moon.set(.28,-.04,-.83).normalize(),l.setHex(5427149),c.setHex(1201505),h.setHex(13691342),r.setHex(1459795),o.setHex(2385262),a.setHex(9025694)):_===4&&(p.set(.09,.086,-1).normalize(),v.size=.256,v.bands=1,v.dustBands=.91,d.set(.86,.43,.45).normalize(),v.moon.set(.76,.07,-.76).normalize(),f.set(.55,.38,-.88).normalize(),c.setHex(3297685),l.setHex(9159149),o.setHex(5582690),a.setHex(8816601)),e?.colours&&[r,o,a,l,c,h].forEach((S,y)=>S.setHex(e.colours[y])),e?.planet?(p.set(...e.planet).normalize(),f.set(...e.sun).normalize(),v.size=e.size):_!==0&&(p.x+=M.range(-.126,.133),p.normalize(),v.size*=M.range(.86,1.17),f.y+=M.range(-.14,.073),f.normalize()),v.starColor=new Ct(...c_[_]),e&&v.starColor.lerp(new Ct(.98,.96,.96),.55),v}function u_({planet:n,size:t,sun:e,surface:i,tint:s,cloud:r,mist:o,dust:a,haze:l,starColor:c}){let h=e.clone().addScaledVector(n,-.74).add(Tt(.04,.19,0)).normalize(),u=.5-.5*n.dot(h),f=g=>g.multiplyScalar(1/Math.max(.001,g.r,g.g,g.b)),p=f(s.clone().lerp(i,.33)).lerp(r,.2).multiplyScalar(t*t*(.29+.29*u)),A=f(o.clone().lerp(a,.48).lerp(l,.16)).multiplyScalar(.027);return{starColor:c,ambient:A,bounce:p,planet:n,limb:Math.sqrt(1-t*t)}}var f_=n0.replace("vec3 bg=panorama(deepMap,uv);",`vec3 bg=panorama(deepMap,uv);
  bg=mix(vec3(dot(bg,vec3(.25,.45,.3))),bg,.6)*.74;`).replace("vec3 base=mix(sea,land,tex.r);","vec3 base=mix(sea,land,tex.r);base=mix(vec3(dot(base,vec3(.25,.6,.15))),base,.72);").replace("col+=tint*(.065*lit+","col+=mix(vec3(dot(tint,vec3(.25,.6,.15))),tint,.7)*(.065*lit+").replace("*(.52*exp(-abs(h-1.)*43.)+.14*exp(-abs(h-1.)*8.))","*(.4*exp(-abs(h-1.)*62.)+.07*exp(-abs(h-1.)*9.))");function tS(n,t,e,i,s,r){let o=h_(e,i),a=Object.fromEntries(Object.entries(o).map(([f,p])=>[f,{value:p}])),l=t0(t,a,o_,s?2048:4096),c=t0(t,a,r?e0:Oh,s?1024:2048);a.deepMap={value:l.texture},a.globe={value:c.texture};let h=new Ne(new Pi(2,2,2),new Je({uniforms:a,vertexShader:a_,fragmentShader:r?f_:n0,side:Fe,depthWrite:!1,depthTest:!1}));h.frustumCulled=!1,h.renderOrder=-9999,n.add(h),e.sun=o.sun,e.light=u_(o);let u=r?.(t,a);return e.light.around=u?.texture,{update(f,p){a.spin.value=f*12e-5,a.screenOutput.value=p},dispose(){n.remove(h),h.geometry.dispose(),h.material.dispose(),l.dispose(),c.dispose(),u?.dispose()}}}function sS(n,t=.38){let e=n.r*.2126+n.g*.7152+n.b*.0722;return n.lerp(new Ct(e*1.04,e,e*.95),t)}function d_(n){let t=n/1024,e=ke("dry dock"),i=ke("paint shop"),s=()=>{let h=document.createElement("canvas");return h.width=h.height=n,h.getContext("2d",{alpha:!1})},r=s(),o=s();r.fillStyle="rgb(120,128,120)",o.fillStyle="#000",r.fillRect(0,0,n,n),o.fillRect(0,0,n,n);function a(h,u,f,p,A,g){h.fillStyle=g,u=Math.round(u*t),f=Math.round(f*t),p=Math.max(1,Math.round(p*t)),A=Math.max(1,Math.round(A*t));for(let d of u+p>n?[0,-n]:[0])for(let m of f+A>n?[0,-n]:[0])h.fillRect(u+d,f+m,p,A)}let l=(h,u,f,p,A,g,d)=>a(r,h,u,f,p,`rgb(${A|0},${g|0},${d|0})`);function c(h,u,f,p,A,g,d,m){let v=A>1?1.1:.6;if(l(h,u,f,p,g-(A>1?44:20),d-(A>1?20:7),180),l(h+v,u+v,f-v*2,p-v*2,g,d,m),A&&f*p>900&&e()<.86){let S=f>p?e()<.8:e()<.2,y=e.range(.28,.72),x=()=>[g+e.range(-13,13),d+e.range(-7,7),m+e.range(-34,34)];S?(c(h+1,u+1,f*y-1,p-2,A-1,...x()),c(h+f*y,u+1,f*(1-y)-1,p-2,A-1,...x())):(c(h+1,u+1,f-2,p*y-1,A-1,...x()),c(h+1,u+p*y,f-2,p*(1-y)-1,A-1,...x()));return}let M=e();if(f>16&&p>10)if(M<.1)for(let S=3;S<f-4;S+=3)l(h+S,u+3,1.4,p-6,g-50,d-46,205);else if(M<.22){l(h+3,u+3,f-6,p-6,g-58,d-40,205);for(let S=0;S<f*p/46;S++){let y=e.range(2,Math.min(13,f*.4)),x=e.range(1.5,Math.min(8,p*.4));l(h+4+e()*Math.max(0,f-8-y),u+4+e()*Math.max(0,p-8-x),y,x,g-e.range(4,50),d-e.range(5,45),e.range(105,200))}}else if(M<.34){let S=Math.min(f,p)*.5;l(h+f/2-S/2-1,u+p/2-S/2-1,S+2,S+2,g-40,d-24,180),l(h+f/2-S/2,u+p/2-S/2,S,S,g+12,d+5,m-10)}else if(M<.42)for(let S=0;S<3;S++)l(h+2,u+3+S*3,f-4,1.6,g+32,d-10,m-20);else M<.49&&a(o,h+1.2,u+1.2,f-2.4,p-2.4,"rgb(150,0,0)");let _=i();if(f>34&&p>14&&_<.2){let S=h+f*.5,y=u+p*.5,x=d+(_<.1?74:-64);if(_<.05)for(let b=-3;b<4;b++)l(S+b*4.2-1,y-3.2,1.9,6.4,g,x,m);else if(_<.1)l(S-7,y-4.4,14,1,g,x,m),l(S-7,y+3.4,14,1,g,x,m),l(S-7,y-4.4,1,8.8,g,x,m),l(S+6,y-4.4,1,8.8,g,x,m),l(S-1.2,y-1.8,2.4,3.6,g,x,m);else if(_<.15)for(let b=0;b<f-8;b+=6.4)l(h+4+b,u+p-5.4,3.2,2.2,g,x,m);else l(S-.7,y-5,1.4,10,g,x,m),l(S-5,y-.7,10,1.4,g,x,m)}if(e()<.6)for(let S=3;S<f-3;S+=5.2)for(let y of[2.6,p-3.6])l(h+S,u+y,.8,.8,g-18,d-6,150)}for(let h=0;h<1024;){let u=Math.min(1024-h,e.range(38,120)),f=e()*160,p=f+1024;for(;f<p-1;){let A=e.range(70,260);p-f-A<60&&(A=p-f),c(f%1024,h,A,u,3,128+e.range(-16,16),128+e.range(-15,15),e.range(92,152)),f+=A}if(u>60&&e()<.62){let A=h+u*.5;for(let g=0;g<1024;){let d=e.range(18,120);if(e()<.42)for(let m=0;m<d;m+=4.1)l(g+m,A,2.6,1.7,70,70,60),e()<.56&&a(o,(g+m)%1024,A,2.4,1.5,`rgb(0,${120+e()*135|0},0)`);g+=d+e.range(10,130)}}h+=u}return[r.canvas,o.canvas]}var p_=El+`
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
}`;function Uh(n,t,e,i,s){let r=new Ne(new mi(2,2),new Je({uniforms:i,vertexShader:Nh,fragmentShader:e,depthTest:!1,depthWrite:!1}));r.frustumCulled=!1;let o=n.getRenderTarget(),a=n.xr.enabled;try{n.xr.enabled=!1;for(let l=0;l<(s?.count??1);l++)s&&(i[s.name].value=(l+.5)/s.count),n.setRenderTarget(t,s?l:0),n.render(r,new Ai)}finally{n.setRenderTarget(o),n.xr.enabled=a,r.material.dispose(),r.geometry.dispose()}}function rS(n,t,e){let i=e?1024:2048,s=d_(i).map(o=>{let a=new yr(o);return a.colorSpace=On,a.wrapS=a.wrapT=vn,a.flipY=!1,a.generateMipmaps=!0,a.minFilter=$e,a}),r=[!1,!0].map(o=>{let a=new _e(i,i,{depthBuffer:!1,wrapS:vn,wrapT:vn,minFilter:$e,generateMipmaps:!0,anisotropy:e?2:8});return Uh(n,a,p_,{shape:{value:s[0]},stuff:{value:s[1]},randomMap:{value:t},texel:{value:1/i},second:{value:o}}),a.texture});for(let o of s)o.dispose();return{relief:r[0],stock:r[1]}}var m_=Cl+`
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
}`;function oS(n,t){let e=n.extensions.has("EXT_color_buffer_float")||n.extensions.has("EXT_color_buffer_half_float"),i=new _e(256,128,{depthBuffer:!1,type:e?hn:Ke,wrapS:vn,minFilter:$e,generateMipmaps:!0});return Uh(n,i,m_,t),i}var ti=32,ei=8,A_=`
precision highp sampler2D;
varying vec2 vUv;
uniform sampler2D depths;
uniform vec3 lo,hi,side[${ti}],top[${ti}],ahead[${ti}];
uniform float layer,reach;
void main(){
  vec3 p=mix(lo,hi,vec3(vUv,layer));
  float open=0.;
  for(int i=0;i<${ti};i++){
    vec2 at=vec2(dot(p,side[i]),dot(p,top[i]))/reach*.5+.5;
    vec2 tile=vec2(float(i%${ei}),float(i/${ei}));
    float seen=textureLod(depths,(tile+at)/vec2(${ei}.,${ti/ei}.),0.).r;
    open+=smoothstep(-.012,.004,seen-(dot(p,ahead[i])/reach*.5+.5));
  }
  gl_FragColor=vec4(open/${ti}.);
}`;function aS(n,t,e){let{geo:i,solids:s}=t,r=new Le;for(let b of s)r.union(b.box);r.expandByScalar(.03);let o=r.getSize(Tt()),a=e?.016:.0105,l=["x","y","z"].map(b=>Math.max(8,Math.ceil(o[b]/a))),c=.78,h=e?96:176,u=new _e(h*ei,h*ti/ei,{minFilter:me,magFilter:me,depthTexture:new Bn(h*ei,h*ti/ei,cn)}),f=new Is(-c,c,c,-c,0,c*2),p=new Ds({side:yn,colorWrite:!1}),A=new Ne(i,p);A.frustumCulled=!1;let g=[],d=[],m=[],v=n.getRenderTarget(),M=n.xr.enabled,_=n.autoClear,S={...i.drawRange};i.setDrawRange(0,s.at(-1).end);try{n.xr.enabled=!1,n.setRenderTarget(u),n.clear(),n.autoClear=!1;for(let b=0;b<ti;b++){let C=1-(b+.5)*2/ti,T=b*2.39996,R=Math.sqrt(1-C*C);f.position.set(Math.cos(T)*R,C,Math.sin(T)*R).multiplyScalar(c),f.up.set(Math.abs(C)>.9?1:0,Math.abs(C)>.9?0:1,0),f.lookAt(0,0,0),f.updateMatrixWorld();let I=[Tt(),Tt(),Tt()];f.matrixWorld.extractBasis(...I),g.push(I[0]),d.push(I[1]),m.push(I[2].negate()),u.viewport.set(b%ei*h,Math.floor(b/ei)*h,h,h),n.setRenderTarget(u),n.render(A,f)}}finally{n.autoClear=_,n.setRenderTarget(v),n.xr.enabled=M,i.setDrawRange(S.start,S.count),p.dispose()}let y=new mr(...l,{depthBuffer:!1,format:Fs}),x=y.texture;return x.minFilter=x.magFilter=Me,x.generateMipmaps=!1,x.wrapR=x.wrapS=x.wrapT=xn,Uh(n,y,A_,{depths:{value:u.depthTexture},lo:{value:r.min},hi:{value:r.max},side:{value:g},top:{value:d},ahead:{value:m},layer:{value:0},reach:{value:c}},{name:"layer",count:l[2]}),u.depthTexture.dispose(),u.dispose(),{target:y,lo:r.min,size:r.getSize(Tt())}}function lS(n,t){let e=n.attributes.position.array,i=n.attributes.normal.array,s=n.attributes.zone.array,r=new Map,o=Math.cos(t),a=h=>Math.round(e[h*3]*8e3)+","+Math.round(e[h*3+1]*8e3)+","+Math.round(e[h*3+2]*8e3);Array.from(s,(h,u)=>h<0||h>31?null:a(u)).forEach((h,u)=>{if(h){let f=r.get(h);f?f.push(u):r.set(h,[u])}});let c=i.slice();for(let h of r.values())for(let u of h){let f=0,p=0,A=0;for(let d of h)i[u*3]*i[d*3]+i[u*3+1]*i[d*3+1]+i[u*3+2]*i[d*3+2]<o||(f+=i[d*3],p+=i[d*3+1],A+=i[d*3+2]);let g=Math.hypot(f,p,A)||1;c[u*3]=f/g,c[u*3+1]=p/g,c[u*3+2]=A/g}i.set(c),n.attributes.normal.needsUpdate=!0}var cS=[new re(.3,.43,.86,.8),new re(.24,.46,.9,.76),new re(.6,.2,.8,.7)],hS=[1,.6,.5],uS="tile=max(.9,.27*pow(length(instanceMatrix[0].xyz),.62));",fS=Cl+`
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
`,dS=`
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
    float bare=clamp(make.x*(.4+1.2*stock1.r)+stock1.g*.75+stock2.g*.3+corner*smoothstep(.42,.66,stock2.r*.55+weather*.55)*.8,0.,1.);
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
    color+=(fire(burstA,wattA,n)+fire(burstB,wattB,n))*(matte+f0*.6+.02)*1.15;
`,pS=`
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
`;var g_=[null,{W:.066,H:.05,nose:.5,beam:[[-.46,.8],[-.3,1],[-.02,.88],[.16,.5],[.5,.3]],high:[[-.46,.8],[-.2,1],[.1,.9],[.3,.66],[.5,.42]]},{W:.08,H:.058,nose:.515,beam:[[-.46,.85],[-.28,1.08],[-.05,.82],[.14,.6],[.24,.62],[.34,1.42],[.45,1.36],[.515,.94]],high:[[-.46,.84],[-.25,1.04],[.1,.8],[.24,.78],[.36,.86],[.515,.5]]},{W:.112,H:.08,nose:.35,beam:[[-.46,.82],[-.25,1.02],[.1,1.04],[.27,.86],[.35,.56]],high:[[-.46,.86],[-.2,1],[.12,.92],[.3,.66],[.35,.5]]},{W:.096,H:.062,nose:.5,beam:[[-.46,.96],[-.25,1.06],[.1,.92],[.36,.62],[.5,.36]],high:[[-.46,.9],[-.2,1],[.2,.92],[.4,.62],[.5,.4]]}];function i0(n,t){let e=1;for(;e<n.length-1&&n[e][0]<t;)e++;let[i,s]=n[e-1],[r,o]=n[e];return $d(s,o,vi((t-i)/(r-i),0,1))}function s0(n,t,e,i,s=!1){let r=n.box.bind(n),o=n.loft.bind(n),a=g_[e],l=a.W*t.arm,c=a.H,h=t.color.clone().lerp(new Ct(1,.92,.79),.64).multiplyScalar(2.6),u=s?11844276:i.pick([8488325,5988968,6910071,7566186]),f=s?2062922:i.pick([7487539,10123342,6046261,4150627]),p=new Ct(.25,1,.5).multiplyScalar(2.4),A=P=>c*i0(a.high,P),g=P=>l*i0(a.beam,P),d=P=>{P(-1),P(1)},m=[-.458,-.3,-.05,.12,.25,.35,a.nose].filter((P,B,k)=>!B||P>k[B-1]&&P<=a.nose);o(m.map(P=>[P,0,0,A(P)*1.38,g(P)*1.6]),3159612,.48);let v=e>2?11:9,M=(a.nose-.004+.427)/v;for(let P=0;P<v;P++){let B=-.427+P*M,k=B+M-.006,$=(B+k)/2,tt=P===3?f:i.pick([u,u,5988968,8488325]),Y=(it,at)=>[it,-.002,0,A(it)*1.68*at,g(it)*1.81*at];o([Y(B,.92),Y(B+.007,1),Y($,1.012),Y(k-.007,1),Y(k,.896)],tt,.63),d(it=>{let at=g($)*.67*it;r($,A($)*.7,at,M*.6,.014,.015,3159612);for(let vt=0;vt<4;vt++)r(B+.018+vt*.013,A(B)*.78,at,.007,.012,.014,vt===1?5988968:1382686)})}d(P=>{for(let B=0;B<14;B++){let k=-.396+B*.052;if(k>a.nose-.05)break;let $=g(k)*P;if(r(k,-.004,$*.89,.05,A(k)*.32,.017,527376),r(k,.008,$*.946,.049,.003,.012,5988968),B%3&&r(k+.006,7e-4,$*.98,.026,.0018,.003,h),e>1)for(let tt=0;tt<4;tt++)r(k-.021+tt*.014,-.003,$*.99,.003,A(k)*.24,.004,tt%2?5988968:3159612)}});let _=(P,B,k,$,tt,Y=u)=>{o([[P-tt*.5,B,k,$*1.5,$*1.5],[P-tt*.32,B,k,$*1.95,$*1.8],[P+tt*.12,B,k,$*1.9,$*1.75],[P+tt*.42,B,k,$*1.35,$*1.2],[P+tt*.5,B,k,$*.8,$*.72]],Y,.58);for(let it=0;it<4;it++)r(P-tt*.3+it*tt*.13,B,k,tt*.045,$*2.05,$*1.9,it===2?f:3159612,.6);n.engine(P-tt*.5-$*.75,B,k,$,t.color)};s?S():{1:y,2:x,3:b,4:C}[e]();function S(){d(P=>{for(let B of[-.17,-.055]){n.tube(B,.004,P*.094,.098,.074,u,14);for(let k of[-.036,.036])n.tube(B+k,.004,P*.094,.008,.079,f,14);n.tube(B,.004,P*.094,.006,.0785,p,14)}o([[-.42,.004,P*.04,.03,.05],[-.36,.008,P*.09,.03,.07],[-.24,.006,P*.09,.024,.05]],3159612,.5),_(-.33,.004,P*.1,.036,.17),o([[.1,.004,P*.05,.05,.05],[.17,.008,P*.12,.04,.04],[.215,.01,P*.142,.036,.034]],u,.5),n.tube(.215,.01,P*.142,.03,.05,f,12),o([[.22,.01,P*.142,.03,.026],[.36,.012,P*.138,.026,.022],[.45,.01,P*.112,.022,.02]],u,.5),o([[.25,.027,P*.142,.004,.008],[.4,.027,P*.132,.004,.008]],p,.5,4),n.tube(.45,.01,P*.112,.024,.036,f,12),o([[.455,.01,P*.11,.018,.018],[.5,.006,P*.084,.014,.012],[.515,.004,P*.07,.006,.006]],5988968,.5),r(.508,.005,P*.076,.008,.01,.012,p)});for(let P=0;P<4;P++)for(let B of[-1,1])r(.19+P*.044,.034,B*.022,.034,.006,.03,3159612,.4),o([[.177+P*.044,.043,B*.022,.006,.008],[.192+P*.044,.044,B*.022,.009,.02],[.207+P*.044,.043,B*.022,.004,.006]],P%2?u:f,.5,6);for(let P of[-1,1])r(-.1,P*.046,0,.1,.006,.026,p,.2),r(-.1,P*.046,0,.028,.006,.084,p,.2);n.engine(-.5,0,0,.056,t.color)}function y(){d(P=>{o([[-.4,.008,P*.05,.03,.05],[-.33,.012,P*.1,.026,.075],[-.2,.012,P*.1,.022,.06],[-.14,.006,P*.05,.02,.04]],3159612,.5),_(-.29,.012,P*.122,.034,.27),o([[.12,-.002,P*.026,.055,.034],[.34,.002,P*.028,.044,.024],[.5,.006,P*.031,.03,.017],[.525,.004,P*.031,.012,.01]],5988968,.46),r(.41,.006,P*.031,.05,.048,.026,f,.5),r(.3,-.02,P*.044,.16,.008,.006,3159612)}),o([[.1,0,0,.03,.022],[.44,.003,0,.014,.01]],h,.5,6),o([[-.34,-.05,0,.05,.03],[-.29,-.1,0,.075,.018],[-.255,-.142,0,.03,.012]],u,.5),o([[-.3,-.03,0,.07,.026],[-.2,-.05,0,.05,.02],[-.1,-.03,0,.03,.018]],5988968,.5),r(-.262,-.145,0,.075,.02,.028,3159612,.6),r(-.226,-.145,0,.004,.007,.018,h),n.engine(-.505,0,0,.052,t.color)}function x(){for(let P of[-1,1])d(B=>{o([[-.38,P*.012,B*.03,.03,.05],[-.3,P*.044,B*.085,.026,.06],[-.2,P*.044,B*.085,.02,.05],[-.12,P*.012,B*.04,.018,.03]],3159612,.5),_(-.3,P*.058,B*.106,.034,.25,P>0?u:5988968)});d(P=>{o([[.3,0,P*.1,.05,.03],[.35,0,P*.12,.074,.04],[.45,0,P*.118,.07,.038],[.505,0,P*.1,.04,.026]],u,.5);for(let B=0;B<3;B++)r(.355+B*.036,0,P*.122,.022,.082,.044,B===1?f:3159612,.55);r(.5,.014,P*.085,.014,.012,.036,h),r(.5,-.012,P*.085,.016,.01,.046,527376),o([[-.17,-.016,P*.07,.05,.05],[.1,-.02,P*.066,.04,.04],[.26,-.014,P*.05,.022,.02]],5988968,.63)}),r(.505,0,0,.022,.026,.09,1382686,.5);for(let P=0;P<4;P++)r(.516,0,-.03+P*.02,.006,.012,.008,P%3?h:10123342);n.engine(-.5,0,0,.056,t.color)}function b(){d(P=>{o([[.17,0,P*.07,.09,.07],[.3,0,P*.076,.106,.062],[.42,.002,P*.07,.082,.05],[.51,.004,P*.06,.046,.03],[.528,.004,P*.057,.018,.014]],u,.46);for(let B=0;B<4;B++)r(.255+B*.062,0,P*(.077-B*.002),.04,.115-B*.012,.07-B*.004,B===1?f:5988968,.5);o([[.24,0,P*.036,.05,.006],[.49,.002,P*.036,.028,.005]],h,.5,4),o([[-.27,0,P*.118,.03,.05],[.24,0,P*.11,.024,.04]],527376,.5);for(let B of[-1,1])for(let k=0;k<6;k++){let $=-.232+k*.084+(B>0?.02:0);o([[$-.038,B*.031,P*.118,.05,.044],[$-.03,B*.035,P*.13,.058,.05],[$+.032,B*.035,P*.13,.058,.05],[$+.038,B*.031,P*.118,.05,.044]],(k+(B>0))%5===2?f:i.pick([u,8488325,5988968]),.56),k%2&&r($+.041,0,P*.142,.005,.012,.006,h)}_(-.37,0,P*.108,.05,.2),n.engine(-.49,-.05,P*.046,.042,t.color),n.engine(-.49,.05,P*.046,.042,t.color)}),n.tube(.38,0,0,.24,.024,1382686,8);for(let P=0;P<7;P++)n.tube(.285+P*.034,0,0,.011,.038,P%2?3159612:10123342,8);n.tube(.503,0,0,.008,.016,h,8)}function C(){d(tt=>{for(let it of[-1,1])o([[-.33,it*.026,tt*.148*.94,.026,.062],[-.26,it*.034,tt*.148,.032,.084],[.3,it*.034,tt*.148*.98,.032,.08],[.41,it*.026,tt*.148*.86,.026,.056],[.46,it*.016,tt*.148*.8,.014,.034]],it>0?u:5988968,.77);o([[-.3,0,tt*.148*.9,.04,.044],[.38,0,tt*.148*.86,.036,.036]],527376,.74);for(let it=0;it<15;it++){let at=-.27+it*.044,vt=tt*(.148+.034-Math.max(0,at-.2)*.12);r(at,0,vt,.007,.066,.014,it%5?5988968:f),r(at+.018,.014,vt*.985,.014,.0018,.003,it%3?h:10123342),r(at+.018,-.014,vt*.985,.02,.002,.003,3159612)}for(let it=0;it<5;it++)o([[-.24+it*.13,0,tt*.07,.034,.05],[-.2+it*.13,0,tt*.112,.026,.05]],3159612,.5);r(.462,0,tt*.148*.8,.006,.012,.026,h),_(-.375,0,tt*.142,.045,.17),n.engine(-.495,-.018,tt*.052,.05,t.color)});let P=.052,B=.0585,k=.0755,$=.079;r(-.0025,B-.006,P,$*5+.01,.012,.088,3159612);for(let tt=0;tt<=5;tt++)r(-.2+tt*$,(B+k)/2,P,.011,k-B,.088,tt%5?5988968:u,.3);for(let tt=0;tt<5;tt++){let Y=-.1605+tt*$,it=!tt||tt===4;if(d(at=>{let vt=P+at*.039;r(Y,(B+k)/2-.001,vt,$-.009,k-B-.002,.01,u,.3),it?r(Y,k-.004,P+at*.0172,$-.014,.005,.0325,tt?5988968:f):r(Y,B+.011,vt-at*.0056,$-.02,.0026,.0016,h)}),!it){d(at=>r(Y+at*($/2-.0062),B+.011,P,.0016,.0026,.05,h)),r(Y,B+5e-4,P,$-.014,.001,.066,527376);for(let at=0;at<6;at++){let vt=Y+(at%2?.0165:-.0165),mt=P+(Math.floor(at/2)-1)*.021;r(vt,B+.002,mt,.011,.003,.004,3159612),(at*5+tt*3)%7!==3&&(o([[vt-.009,B+.0055,mt,.003,.004],[vt+.001,B+.006,mt,.0038,.0044],[vt+.011,B+.0055,mt,8e-4,.001]],at%3?10987682:f,.6,6),o([[vt-.0085,B+.0053,mt,.001,.0165],[vt+.003,B+.0053,mt,.001,.003]],5988968,.5,4))}}}r(.275,.047,P,.16,.013,.06,3159612,.4);for(let tt=0;tt<5;tt++)r(.217+tt*.027,.052,P,.016,.008,.064,tt===2?f:tt%2?5988968:u,.4);for(let tt of[.031,.071]){n.tube(.415,.038,tt,.15,.028,5988968,10);for(let Y=0;Y<4;Y++)n.tube(.356+Y*.04,.038,tt,.012,.034,Y===3?f:3159612,10);n.tube(.4915,.038,tt,.003,.025,h,10),n.tube(.4935,.038,tt,.003,.019,527376,10)}r(.42,.028,P-.012,.12,.012,.05,3159612,.5),r(.507,-.004,0,.012,.03,.05,527376,.5)}let T=e===4?-.19:-.236,R=e===4?-.046:0,I=A(T)*.8,U=(P,B,k,$,tt,Y,it)=>r(P,B,k,$,tt,Y,it,.72),L=(P,B,k,$)=>{r(P,$+k/2,B,.0026,k,.0019,3159612),r(P,$+k,B,.003,.0016,.011,5988968),r(P,$+k*.7,B,.0024,.0014,.017,5988968)};if(e===3)U(T,I+.012,0,.2,.03,.1,u),U(T-.01,I+.034,0,.15,.018,.084,8488325),d(P=>{o([[T-.062,I+.07,P*.03,.075,.024],[T+.03,I+.064,P*.03,.062,.026],[T+.058,I+.05,P*.03,.03,.02]],P>0?u:5988968,.6);for(let B=0;B<3;B++)r(T-.004,I+.058+B*.016,P*.0435,.07-B*.012,.0026,.003,h);L(T-.05,P*.03,.05,I+.105),L(T-.03,P*.034,.03,I+.1)}),r(T+.012,I+.074,0,.036,.013,.044,10987682,.6),r(T+.031,I+.074,0,.003,.005,.038,h);else if(e===4){for(let P=0;P<5;P++){let B=I+.018*P;U(T-P*.007,B,R,.17-P*.022,.022,.056-P*.006,P===3?1382686:P===4?10987682:u),P===3&&U(T-.02,B,R,.1,.0028,.043,h)}o([[T+.02,I+.09,R,.02,.02],[T+.034,I+.104,R,.024,.03],[T+.05,I+.1,R,.012,.024]],5988968,.6),r(T-.03,I+.104,R,.006,.03,.05,3159612),L(T-.05,R,.06,I+.085),L(T-.02,R+.012,.04,I+.085)}else{let P=e===1?3:4;for(let B=0;B<P;B++){let k=I+.016*B;U(T-B*.012,k,0,.17-B*.032,.02,.076-B*.012,B===P-1?10987682:B===P-2?1382686:u),B===P-2&&U(T-B*.012+.001,k,0,.1,.0026,.054,h)}L(T-.05,.012,.045,I+.03),L(T-.036,-.014,.03,I+.04),e===2&&d(B=>{o([[T+.03,I+.016,B*.05,.03,.012],[T+.07,I+.014,B*.046,.03,.01]],3159612,.6),r(T+.05,I+.017,B*.054,.032,.02,.003,f)})}let G=e===1?26:e===2?58:e===3?124:170;for(let P=0;P<G;P++){let B=i.range(-.42,a.nose-.12),k=i.range(-.57,.57)*g(B),$=A(B)*.79,tt=i.range(.006,.055),Y=i.range(.006,.019),it=i.range(.006,.019);e===4&&k>.008&&B>-.2||(r(B,$,k,tt,it,Y,i.pick([1382686,3159612,5988968,u])),P%3===0&&r(B,$+it*.5,k,tt*.79,.0035,Y*.46,P%6?8488325:527376),P%5===0&&r(B,-$,k,tt,.016,Y,5988968))}for(let P=0;P<(e>2?7:4);P++){let B=i.range(-.32,.1),k=i.range(.08,.22),$=i.range(-.5,.5)*g(B+k/2);if(!(e===4&&$>.008))for(let tt of[-1,1])r(B+k/2,tt*A(B+k/2)*.86,$,k,.005,.0045,P%3?3159612:10123342)}for(let P of[1,-1]){let B=e===4?.135:e===3?.128:.103,k=e===3?.107:e===4?.098:.085;d(tt=>{let Y=B*tt;r(.017,P*(k-.055),Y*.72,.087,.031,B*.95,3159612,.6),r(.017,P*(k-.045),Y,.077,.055,.07,u,.47),r(.017,P*(k-.023),Y,.067,.012,.063,1382686,.39),n.mounts.push([.017,P*k,Y])});let $=A(.29)*.96+.031;r(.283,P*($-.042),0,.113,.052,.082,3159612,.48),r(.283,P*($-.026),0,.079,.019,.071,u,.55),n.mounts.push([.283,P*$,0])}let q=new Ct(16752453).multiplyScalar(2.4),H=e===3?.176:e===4?.19:.092,nt=e===3?.061:e===4?.052:.024;n.ramp=[.194,nt+.014,H],d(P=>{let B=P*H;r(.155,nt,B*.62,.068,.024,Math.abs(B)*.85,3159612,.5),r(.155,nt+.006,B,.074,.026,.028,3159612,.5),r(.166,nt+.014,B,.054,.016,.024,f,.55);for(let k=0;k<3;k++)r(.194,nt+.014,B+P*(k-1)*.0065,.006,.008,.0045,q)})}var{sin:ni,PI:ii,sqrt:Zr,min:ki,max:r0}=Math,x_=[null,n=>({x:-.5+.88*n,z:.014+.27*(1-n)**1.2,y:-.09*(1-n)**1.2,h:.12+1.05*ni(ii*n**1.4),w:.018+.1*ni(ii*n**1.4),bank:.22}),n=>({x:-.05+.5*n,z:.012+.262*Zr(1-n*n*.995),y:.03*(1-n)**2,h:.16+.82*n**.7*Zr(1-n**9),w:.022+.088*n**.8*Zr(1-n**9),bank:.12*(1-n)}),n=>{let t=ki(1,n/.34),e=r0(0,n-.4)/.6;return{x:-.47+.97*n,z:.05+.21*ni(t*ii/2)-.17*e**1.5,y:-.012+.03*n*n,h:(.2+1.15*ni(ii*ki(1,.16+n*.8))**.9)*Zr(1-n**10),w:(.03+.088*ni(ii*ki(1,.1+n*.86)))*Zr(1-n**12),bank:.42-.3*n}},n=>({x:-.48+.985*n,z:.012+.282*ni(ii*n)**.62,y:.012*ni(ii*2*n),h:.2+1.2*ni(ii*n)**.7,w:.024+.062*ni(ii*n)**.8,bank:.34*ni(ii*n)})];function o0(n,t,e,i){let s=n.loft.bind(n),r=i.pick([8742992,6705476,6444107,7493965]),o=i.pick([11179904,9864825,11116944]),a=3418920,l=1644827,c=[0,.15,.2,.262,.315][e]*t.arm,h=[0,.05,.058,.081,.066][e],u=ki(1.16,t.fin),f=t.color.clone().multiplyScalar(2.79),p=g=>.014-.028*Math.cos(5*g),A=(g,d)=>[g,p(g),0,d*h*1.54,d*h*1.17];s([A(-.445,.1),A(-.35,.76),A(-.21,1.09),A(-.08,1.12),A(.09,.76),A(.28,.54),A(.42,.01)],l,.49,12);for(let g=0;g<18;g++){let d=-.362+g*.038,m=1.21-.9*Math.abs(d+.118)*1.64;s([A(d,m*.91),A(d+.008,m),A(d+.02,m*.95)],g%5===0?10123342:r,.52,10)}for(let g of[-1,1]){let d=ki(i.range(.98,1.02)*t.arm,(.337-.045*ki(1.12,t.sweep))/[1,.284,.274,.26,.294][e]),m=(C,T=1,R=0)=>{let I=x_[e](ki(1,r0(0,C)));return[I.x,I.y*u+R,g*I.z*d,h*I.h*T*1.12,I.w*T*ki(1.12,t.sweep),g*I.bank]},v=(C,T,R,I,U,L=0)=>{let G=[];for(let q=0;q<=I;q++)G.push(m(C+(T-C)*q/I,R*(q===0||q===I?.93:1),L));s(G,U,.47,10)};v(0,1,.78,24,a);let M=[0,6,6,8,11][e];for(let C=0;C<M;C++)if(v(C/M+.002,(C+1)/M-.004,1.06,4,C%4===0?r:o),v(C/M+.004,C/M+.012,1.09,2,C%3===1?10123342:a),C>0&&C<M-1){let T=m((C+.15)/M);for(let R=0;R<3;R++){let I=m((C+.14+.12*R)/M,.067,T[3]*.4),U=m((C+.22+.12*R)/M,.035,T[3]*.46);I[2]+=.34*T[4]*g,U[2]+=.34*T[4]*g,s([I,U],R===0&&C%3===0?f:l,.55,6)}}if(e===2)n.engine(-.47,.004,g*.062,.05,t.color,!0),s([[-.44,.004,g*.06,.03,.03],[-.33,.004,g*.05,.05,.05],[-.16,0,g*.03,.02,.03]],r,.5,10);else{let C=m(e===1?.07:.16);n.engine(C[0]-.035,C[1]-.006,C[2]*(e===1?1:.86),e===1?.036:.044,t.color,!0)}let _=m(.62),S=t.color.clone().lerp(new Ct(12092671),.55).multiplyScalar(2.4),y=_[1]+_[3]*.24,x=_[2];g>0&&(n.ramp=[_[0]+.042,y+.006,Math.abs(x)]),s([[_[0]-.042,y-.006,x,.024,.032],[_[0]+.005,y+.006,x,.03,.038],[_[0]+.042,y+.005,x,.014,.022]],10123342,.48,8),n.box(_[0],_[1]+_[3]*.06,x,.056,Math.max(.024,_[3]*.55),.024,a,.5),n.box(_[0]+.036,y+.006,x,.014,.009,.016,S,.5);let b=(C,T,R)=>s([[C-.2,.001,g*.025,.055,.061],[C-.16,.017,g*T*.39,.05,T*.72],[C-.062,.01,g*T*.7,.041,T*.75],[C,.008,g*T*.76,.016,.04]],R,.52,10);if(e===1)b(-.07,.15,r);else if(e===2)b(-.02,.2,r),b(.29,.19,3159612);else for(let C=0;C<(e===4?3:2);C++)b((e===4?-.13:-.14)+C*.12,.262*d,C?3159612:r);if(e===2)for(let C of[1,-1])s([[-.5,C*.15*u,g*.03,.006,.004],[-.42,C*.105*u,g*.034,.075,.01],[-.33,C*.045,g*.03,.06,.02],[-.24,C*.02,g*.02,.02,.02]],C>0?o:r,.45,8);if(e===3){for(let C=0;C<4;C++){let T=m(.3+C*.115),R=m(.37+C*.115),I=m(.425+C*.115);s([[T[0],T[1]+T[3]*.36,T[2],.02,.02],[R[0],R[1]+R[3]*.52,R[2]*1.015,.05-.006*C,.016],[I[0],I[1]+I[3]*.44,I[2],.014,.008]],C%2?r:o,.45,8)}for(let C=0;C<3;C++){let T=m(.7+C*.085),R=.052-.008*C;s([[T[0]-.03,T[1],T[2]*.93,.03,.05],[T[0],T[1],T[2]*.93-g*R*.55,.024,.045],[T[0]+.045,T[1],T[2]*.93-g*R*1.35,.004,.006]],C%2?10123342:r,.5,8)}}if(e===3){let C=(R,I=1)=>{let U=-.2-.27*R,L=.62+.5*R,G=.03+.145*Math.sin(R*1.7);return[U,.03+G*Math.sin(L+.35)*u,g*G*Math.cos(L)*1.25,(.075-.066*R)*I,(.034-.028*R)*I,g*(.5+.25*R)]},T=(R,I,U,L)=>s(Array.from({length:6},(G,q)=>C(R+(I-R)*q/5,U)),L,.45,10);T(0,1,.8,a);for(let R=0;R<5;R++)T(R/5+.01,(R+1)/5-.015,1.07,R%3?o:r),R&&T(R/5-.006,R/5+.004,1.1,10123342);s([[-.235,.06,g*.036,.022,.02],[-.12,.05,g*.04,.034,.026],[-.02,.03,g*.03,.012,.014]],10123342,.5,8)}if(e===4){let C=.22*u;for(let T=0;T<3;T++){let R=-.362+.071*T,I=C*(1-T*.17),U=g*(.041+.014*T);s([[R-.028,I,U+.046*g,.005,.005],[R+.024,I*.77,U+.041*g,.061,.014],[R+.08,I*.45,U+.026*g,.09,.028],[R+.142,.019,U,.064,.051],[R+.21,.007,U,.016,.022]],T===1?a:o,.42,8),s([[R-.029,I,U+.047*g,.003,.003],[R+.022,I*.86,U+.042*g,.014,.017],[R+.123,.035,U,.022,.023]],r,.43,6)}for(let T=0;T<5;T++){let R=m(.36+T*.085),I=R[2]*.6;s([[R[0]-.03,R[1]-.004,I,.014,.02],[R[0],R[1]-.006,I,.034,.046],[R[0]+.034,R[1]-.004,I,.012,.016]],T%2?r:a,.5,10),n.box(R[0]+.002,R[1]-.024,I,.026,.003,.02,f,.6),s([[R[0]-.006,R[1],I,.008,.012],[R[0]+.004,R[1]+.004,R[2]*.9,.012,.018]],a,.5,6)}}if(e>=2){let C=(T,R,I)=>{let U=m(T),L=U[5],G=R*U[3],q=I*U[4]*g;return U[1]+=G*Math.cos(L)-q*Math.sin(L),U[2]+=q*Math.cos(L)+G*Math.sin(L),U[3]=.0068,U[4]=.0048,U};for(let T=0;T<20;T++){let R=(e===2?.3:.2)+T*.027,I=C(R,.23,.47),U=C(R+.026,.23,.47);s([I,U],l,.52,4);for(let L=0;L<3;L++){let G=C(R+L*.006+.003,.23,.489),q=C(R+L*.006+.006,.23,.489);G[3]=q[3]=.0016,s([G,q],(T+L)%4?f:10123342,.58,4)}}for(let T=0;T<13;T++){let R=.22+T*.035,I=C(R,.495,.14),U=C(R+.023,.495,.14);I[4]=U[4]=.015,s([I,U],T%4?3159612:10123342,.45,4)}}}e===1&&(s([[-.42,.15*u,0,.006,.005],[-.35,.115*u,0,.07,.012],[-.26,.066,0,.09,.022],[-.15,.02,0,.05,.03]],o,.45,8),s([[-.415,.152*u,0,.004,.004],[-.33,.128*u,0,.012,.015],[-.2,.066,0,.012,.02]],10123342,.5,6),s([[-.3,-.05,0,.05,.03],[-.24,-.085,0,.036,.016],[-.14,-.1,0,.008,.005]],r,.5,8)),n.engine(-.428,0,0,h*.88,t.color,!0);for(let g of[1,-1]){for(let d of[1,-1]){let m=d*Math.max(.108,c*.73),v=h*1.41+.021;s([[-.074,-.005,m*.84,.055,.058],[-.011,g*(v*.39),m,.101,.082],[.057,g*(v*.47),m,.095,.064],[.149,-.033,m*.82,.023,.039]],r,.47,10),n.box(.019,g*(v-.03),m,.071,.036,.059,3159612,.49),n.mounts.push([.019,g*v,m])}s([[.186,.002,0,.026,.13],[.274,g*.016,0,.076,.124],[.34,.005,0,.024,.092]],a,.41,10),n.mounts.push([.268,g*.071,0])}}function a0(n,t,e,i){let s=n.loft.bind(n),r=n.box.bind(n),o=i.pick([3486790,2897476,3354698]),a=i.pick([6118008,5269112,5921908]),l=1447197,c=i.pick([10130616,8824490]),h=t.color.clone().multiplyScalar(1.9),u=t.color.clone().lerp(new Ct(.02,.02,.05),.55),f=_=>{_(-1),_(1)};function p(_,S,y,x,b,C,{belly:T=.38,lift:R=0,sweep:I=0,bank:U=0,mat:L=o,sides:G=6,tip:q=.05}={}){let H=S-_,nt=(k,$,tt=0)=>[_+H*k,y+R*k+tt*b*.06,x+I*k,b*$,C*$*(1+.1*tt),U],P=i.range(-1,1);s([nt(0,q),nt(T*.42,.72,P),nt(T,1,-P*.6),nt(T+(1-T)*.55,.7,P*.5),nt(1,q*.6)],L,.55,G);let B=(k,$,tt)=>s([nt(k,tt*.86),nt((k+$)/2,tt),nt($,tt*.84)],i()<.5?a:o,.5,G);H>.12&&(B(T-.17,T-.03,1.045),B(T+.02,T+.2,.965),s([[_+H*(T-.2),y+R*T,x+I*T,b*1.03,C*.1,U],[_+H*(T+.3),y+R*(T+.3),x+I*(T+.3),b*.86,C*.07,U]],c,.5,4))}let A=(_,S,y,x,b,C,T=h)=>s([[_,y,x,b*.2,C*.2],[_+(S-_)*.35,y,x,b,C],[S,y,x,b*.15,C*.15]],T,.5,6);function g(_,S,y,x){for(let b=0;b<5;b++){let C=(b+.5)*Gn/5;s([[_-x*.7,S+Math.cos(C)*x*.72,y+Math.sin(C)*x*.72,x*.2,x*.2],[_+x*.3,S+Math.cos(C)*x*.66,y+Math.sin(C)*x*.66,x*.42,x*.42],[_+x*1.7,S+Math.cos(C)*x*.4,y+Math.sin(C)*x*.4,x*.16,x*.16]],b%2?o:l,.5,5)}n.engine(_+x*.3,S,y,x*.8,t.color,!0)}if(e===1)p(-.47,.5,.034,0,.075,.082,{belly:.34,lift:-.02}),p(-.4,.53,-.036,0,.066,.07,{belly:.42,lift:.022,mat:a}),A(-.4,.47,0,0,.02,.05),f(_=>{p(-.36,.12,0,_*.105,.05,.034,{belly:.45,mat:l,sweep:-_*.03}),p(-.5,-.2,_*.02,_*.062,.036,.028,{belly:.5}),A(-.3,.02,0,_*.076,.008,.026,u)}),g(-.45,0,0,.05);else if(e===2){f(_=>{let S=_>0?1:.86;p(-.46,.52*S,.012,_*.086,.17,.064,{belly:.36,sweep:-_*.028,lift:-.01,mat:_>0?o:a}),p(-.3,.34*S,-.074,_*.066,.052,.04,{belly:.4,mat:l,sweep:-_*.014}),p(-.42,.02,.092,_*.07,.05,.03,{belly:.5,lift:.012,mat:a}),A(-.34,.4*S,.012,_*.05,.05,.01),g(-.44,.01,_*.086,.042)});for(let _=0;_<3;_++){let S=-.24+_*.13;s([[S-.04,0,0,.03,.09],[S,.004,0,.062,.13],[S+.045,0,0,.024,.08]],_===1?o:l,.5,6)}A(-.36,.3,.002,0,.034,.034)}else if(e===3){p(-.45,.36,.098,0,.092,.062,{belly:.35,lift:-.032,mat:a}),f(_=>{p(-.48,.525,-.026,_*.118,.074,.086,{belly:.36,sweep:-_*.055,lift:.026,bank:_*.35}),p(-.28,.36,-.066,_*.062,.036,.05,{belly:.42,mat:l,sweep:-_*.02}),A(-.4,.43,-.01,_*.076,.014,.02),g(-.46,-.024,_*.114,.052)}),A(-.42,.33,.012,0,.03,.034);for(let _=0;_<8;_++){let S=-.35+_*.085,y=1-.075*Math.abs(_-2.5);s([[S-.016,.012,0,.03*y,.036*y],[S,.014,0,.062*y,.07*y],[S+.022,.012,0,.026*y,.03*y]],_%3?l:o,.5,6)}for(let _=0;_<9;_++){let S=(_+.5)*Gn/9,y=.014+Math.cos(S)*.128,x=Math.sin(S)*.178;if(Math.abs(S-Math.PI)<.5)continue;let b=.15+.07*Math.cos(S*2+t.arm*9);p(-.25-b*.5,-.25+b*.7,y,x,.042,.026,{belly:.42,mat:_%3?o:a,bank:-S}),s([[-.262,y*.84,x*.84,.008,.008],[-.236,y*.84,x*.84,.008,.008]],h,.5,5)}g(-.43,.09,0,.044)}else{p(-.47,.53,0,0,.108,.082,{belly:.32,mat:a}),p(-.38,.2,.088,0,.07,.034,{belly:.36,lift:-.018}),p(-.33,.26,-.082,0,.062,.034,{belly:.4,lift:.016,mat:l}),f(_=>{p(-.45,.42,0,_*.098,.054,.052,{belly:.38,sweep:-_*.03}),A(-.4,.44,0,_*.06,.022,.016),g(-.44,0,_*.096,.05);for(let S=0;S<4;S++)r(-.13+S*.045,0,_*.252,.03,.052,.004,S%2?u:h,.5)});for(let _=0;_<14;_++){let S=(_+.5)*Gn/14,y=Math.cos(S)*.158,x=Math.sin(S)*.262;if(Math.abs(y)<.024)continue;let b=.23+.09*Math.sin(_*2.4+t.arm*7);p(-.07-b*.55,-.07+b*.6,y,x,.05,.03,{belly:.4,mat:[o,a,o,l][_%4],bank:-S}),_%2&&A(-.07-b*.3,-.07+b*.34,y*.87,x*.87,.007,.007)}f(_=>{for(let S of[-.17,-.02])s([[S-.02,0,_*.12,.012,.04],[S,0,_*.18,.016,.07],[S+.02,0,_*.236,.01,.03]],l,.5,6)}),g(-.45,.012,0,.054)}let d=[0,.118,.128,.19,.14][e],m=[0,.096,.13,.13,.15][e];for(let _ of[1,-1]){f(y=>{s([[-.09,_*m*.3,y*d*.9,.02,.02],[-.02,_*m*.52,y*d,m*.62,.05],[.05,_*m*.52,y*d,m*.6,.048],[.12,_*m*.32,y*d*.92,.016,.016]],o,.5,6),s([[-.026,_*(m-.03),y*d,.03,.05],[.06,_*(m-.03),y*d,.03,.05]],a,.55),r(.018,_*(m-.047),y*d,.07,.004,.052,u,.5),n.mounts.push([.019,_*m,y*d])});let S=[0,.066,.094,.112,.1][e];s([[.2,_*(S-.045),0,.02,.03],[.25,_*(S-.032),0,.042,.06],[.31,_*(S-.032),0,.04,.056],[.37,_*(S-.05),0,.014,.02]],a,.5,6),e===2&&s([[.18,_*.01,0,.05,.1],[.27,_*.04,0,.09,.05],[.36,_*.01,0,.04,.08]],l,.5,6),n.mounts.push([.275,_*S,0])}let v=[0,.1,.13,.15,.13][e],M=[0,.03,.05,.03,.03][e];n.ramp=[.2,M+.008,v],f(_=>{s([[.1,M,_*v,.014,.014],[.15,M+.006,_*v,.032,.034],[.2,M+.006,_*v,.014,.018]],l,.5,6),r(.196,M+.007,_*v,.008,.008,.012,h,.5)})}var __=[.36,-.36];function Pl(n,t,e){let i=new qn(t,e),s=Tt(),r=Tt(),o=Tt(),a=Tt(),l=n.p,c=1/0;for(let{box:h,start:u,end:f}of n.solids)if(i.intersectsBox(h))for(let p=u*3;p<f*3;p+=9)s.fromArray(l,p),r.fromArray(l,p+3),o.fromArray(l,p+6),i.intersectTriangle(s,r,o,!1,a)&&(c=Math.min(c,t.distanceTo(a)));return c}var v_=[[1.7,0],[-1.7,0],[0,1.7],[0,-1.7]];function l0(n,t,e,i,s,r,o){let a=s.clone().negate(),l=Tt(t,e,i).addScaledVector(s,.8),c=Pl(n,l,a);if(!(c<.79))return null;let h=0;for(let[u,f]of v_){let p=l.clone();s.x?(p.y+=u*r,p.z+=f*r):(p.x+=u*r,s.y?p.z+=f*r:p.y+=f*r);let A=Pl(n,p,a);if(A<c-r*1.5)return null;h+=A<c+r*o}return h>2?l.addScaledVector(s,-c):null}function f0(n,t,e){let i=n.thrusters=[],s=[0,.0125,.0105,.0095,.0085][e],r=(h,u)=>{for(let f of[1.6,4])for(let[p,A,g]of u){let d=[1,-1].map(v=>Tt(h[0],h[1],h[2]*v)),m=[];for(let[v,M]of[1,-1].entries()){let _=l0(n,p,A,g*M,d[v],s,f);if(!_||i.some(S=>S.distanceTo(_)<s*5))break;m.push(_)}if(!(m.length<2||m[0].distanceTo(Tt(m[1].x,m[1].y,-m[1].z))>.03)){m.forEach((v,M)=>i.push(Object.assign(v.addScaledVector(d[M],s*.9),{dx:d[M].x,dy:d[M].y,dz:d[M].z,size:s})));return}}},o=[1,.9,1.1,.78,.66,.54,.42];for(let h of __){r([0,0,1],o.flatMap(u=>[0,.02,-.02,.04,-.04].map(f=>[h*u,f,0])));for(let u of[1,-1])r([0,u,0],o.flatMap(f=>[.03,.045,.065,.018,.09,.125,.17].map(p=>[h*f*.94,0,p])))}for(let h of[1,-1])r([0,h,0],[0,.06,-.06,.1,-.12].flatMap(u=>[.075,.1,.055,.14,.18,.22].map(f=>[-.12+u,0,f])));let a=[.035,.055,.08,.11,.145,.18,.215,.25].flatMap(h=>[0,.02,-.02,.04,-.04].map(u=>[0,u,h])).map(h=>[Pl(n,Tt(.8,h[1],h[2]),Tt(-1,0,0)),h]).filter(h=>h[0]<.75).sort((h,u)=>h[0]-u[0]),l=i.length;if(r([1,0,0],a.map(h=>h[1])),i.length===l)for(let h=0;h<30&&i.length===l;h++){let u=.36-.05*(h%10),f=[0,.025,-.025][Math.floor(h/10)],p=[];for(let A of[1,-1]){let g=l0(n,u,f,0,Tt(0,0,A),s,4);if(!g||i.some(d=>d.distanceTo(g)<s*6)||(g.z+=A*s*.8,Pl(n,Tt(.9,g.y,g.z),Tt(-1,0,0))<.9-g.x-s))break;p.push(Object.assign(g,{dx:1,dy:0,dz:0,size:s}))}p.length>1&&i.push(...p)}let c=[5988968,10123342,4012880][t.family];for(let{x:h,y:u,z:f,dx:p,dy:A,dz:g}of i){let d=s,m=-.9*d,v=h+p*m,M=u+A*m,_=f+g*m;if(p){n.box(v-d,M,_,d*3.4,d*1.7,d*1.7,c,.6),n.box(v+d*.75,M,_,d*.3,d,d,1382686,.6);continue}n.box(v,M,_,d*4.6,d*(A?1.3:2),d*(g?1.3:2),c,.6);for(let S of[-1,0,1])n.box(v+S*d*1.35,M+A*d*.62,_+g*d*.62,d*.95,d*(A?.5:1.2),d*(g?.5:1.2),S?3159612:1382686,.55)}}var yi=.25,zh={pos:Tt(),vel:Tt(),rot:new se},Jr={pos:Tt(),vel:Tt(),rot:new se},kh={pos:Tt(),vel:Tt(),rot:new se},qs=new se;function Gh(n,t,e){let i=n.probe??=Object.assign(Object.create(n),{});Object.assign(i,e),Ui(i,t)}function c0(n,t,e){return qs.copy(n.rot).invert().multiply(t.rot),e.set(qs.x,qs.y,qs.z).multiplyScalar((qs.w<0?-2:2)/yi)}var h0=Tt(),y_=(n,t)=>n.ram&&t>n.ram.from-yi||n.shoves?.some(e=>t>e.t-yi*1.1&&t<e.t+yi*1.1);function M_(n,t,e){return y_(n,t)?(e.couple.set(0,0,0),e.push.set(0,0,0),e):(Gh(n,t-yi,zh),Gh(n,t,Jr),Gh(n,t+yi,kh),c0(zh,Jr,h0),c0(Jr,kh,e.couple).sub(h0).divideScalar(yi),e.push.copy(kh.pos).add(zh.pos).addScaledVector(Jr.pos,-2).divideScalar(yi*yi).applyQuaternion(qs.copy(Jr.rot).invert()),e.couple.divideScalar(.0065),e.push.divideScalar(1.5),e)}var Vh=.874;function d0({x:n,y:t,z:e,dx:i,dy:s,dz:r},{couple:o,push:a}){return en(-(o.x*(t*r-e*s)*9+o.y*(e*i-n*r)*2.8+o.z*(n*s-t*i)*2.8)-(a.x*i+a.y*s+a.z*r)*.55,.12,1)}var S_=()=>({couple:Tt(),push:Tt()}),$r=(n,t)=>{let e=Math.sin(n*12.9898+t*78.233)*43758.5453;return e-Math.floor(e)};function ES(n,t,e,i,s){if(n.ram&&i>n.ram.from)return 0;let r=d0(t,s),o=0;if(r>0){let h=i*3.1+$r(n.id,3)*9,u=Math.floor(h),f=h-u,p=.22+.95*r;o=(.45+.55*r)*en(f,0,.05)*(1-en(f,p-.1,p))*(p>1?1:.7+.3*$r(u+e,n.id)),r>Vh&&(o=.45+.55*r)}let a=i/2.7+$r(n.id,7),l=Math.floor(a),c=(a-l)*2.7-$r(l,n.id)*2;return c>0&&c<.2&&Math.floor($r(n.id+5,l)*9)===e%9&&(o=Math.max(o,.5*Math.sin(c/.2*Math.PI))),vi(o,0,1)}function CS(n,{x:t,y:e,z:i},s){return s.set(t,e,i).multiplyScalar(n.length).applyQuaternion(n.rot).add(n.pos)}var b_=(n,t,e)=>cl(n,t,e)||!!t.seat&&cl(n,t.seat,e),u0=S_();function RS(n){let t=[],e=n.model?.thrusters??[],i=Math.min(n.die,n.depart-2,n.systems?.drive.down??1/0,170)-.6;if(!e.length)return t;let s=a=>{M_(n,a,u0);let l=0,c=null;for(let h of e){let u=d0(h,u0);u>l&&!b_(n,h,a)&&(l=u,c=h)}return{best:l,jet:c}},r=-9,o=!0;for(let a=Math.max(n.arrive+3,1);a<i;a+=.5){let l=s(a).best>Vh;if(l&&!o&&a-r>4){let c=a-.5,h=a;for(let u=0;u<5;u++){let f=(c+h)/2;s(f).best>Vh?h=f:c=f}t.push({t:h,jet:s(h).jet}),r=h}o=l}return t}var Ce=(n,t,e)=>new z(n,t,e),Gi=1.85,Hh=[0,.0125,.0105,.0095,.0085],Dl={barrel:.092,race:.036,arc:2.24,dip:.17};function w_(n,t,e){return n.some(([i,s,r])=>{let o=s<0?-1:1,a=t.x-i,l=t.z-r,c=Math.hypot(a,l);return(t.y-s)*o<-.03-c*Dl.dip-e?!1:c<Dl.race+.012+e?!0:c>Dl.barrel+.008+e?!1:Math.abs(Math.atan2(l,a))<Dl.arc+Math.asin(Math.min(1,(e+.012)/c))})}var A0=Ce(),T_=Ce(),E_=Ce(),C_=Ce(),BS=Ce(),R_=.012,Il=128,Wh=[["x",1,2],["y",2,0],["z",0,1]],Zs=n=>Math.max(0,Math.min(Il-1,Math.floor(n/R_)+Il/2));function P_({p:n,zone:t,color:e,solids:i}){let s=Wh.map(()=>[]),r=new Int32Array(n.length/9);return i.forEach(({start:o,end:a},l)=>{for(let c=o/3;c<a/3;c++){let h=c*9;r[c]=l,!(t[c*3]>31||t[c*3]<0)&&Wh.forEach(([,u,f],p)=>{let A=Zs(Math.min(n[h+u],n[h+u+3],n[h+u+6])),g=Zs(Math.max(n[h+u],n[h+u+3],n[h+u+6])),d=Zs(Math.min(n[h+f],n[h+f+3],n[h+f+6])),m=Zs(Math.max(n[h+f],n[h+f+3],n[h+f+6]));for(let v=A;v<=g;v++)for(let M=d;M<=m;M++)(s[p][v*Il+M]??=[]).push(c)})}}),{p:n,zone:t,color:e,solids:i,grids:s,owner:r}}function Js({p:n,color:t,grids:e,owner:i},s,r){let o=r.x?0:r.y?1:2,[a,l,c]=Wh[o],h=r[a],u=[],f=[s.x,s.y,s.z],p=f[l],A=f[c];for(let m of e[o][Zs(p)*Il+Zs(A)]??[]){let v=m*9,M=n[v+l]-p,_=n[v+c]-A,S=n[v+l+3]-p,y=n[v+c+3]-A,x=n[v+l+6]-p,b=n[v+c+6]-A,C=S*b-y*x,T=x*_-b*M,R=M*y-_*S,I=C+T+R;if(!I||(I>0?C<0||T<0||R<0:C>0||T>0||R>0))continue;let U=((n[v+o]*C+n[v+o+3]*T+n[v+o+6]*R)/I-f[o])*h;U>=0&&u.push({d:U,into:I*h<0,start:i[m],lamp:Math.max(t[v],t[v+1],t[v+2])>1})}if(!u.length)return null;u.sort((m,v)=>m.d-v.d);let g=0,d=u[0].d;for(let[m,v]of u.entries()){let M=!1;for(let _=m-1;_>=0&&v.d-u[_].d<1e-6;_--)u[_].start===v.start&&u[_].into===v.into&&(M=!0);if(!M){if(g<=0&&v.d>d+8e-4)break;g+=v.into?1:-1,d=v.d}}return{d:u[0].d,thick:d-u[0].d,lamp:u[0].lamp}}function D_({p:n,zone:t,solids:e},i,s){let r=new qn(i,s);for(let{box:o,start:a,end:l}of e)if(r.intersectsBox(o)){for(let c=a*3;c<l*3;c+=9)if(t[c/3]<32&&r.intersectTriangle(A0.fromArray(n,c),T_.fromArray(n,c+3),E_.fromArray(n,c+6),!1,C_))return!0}return!1}var Ll=Array.from({length:8},(n,t)=>[Math.cos(t*Math.PI/4),Math.sin(t*Math.PI/4)]),Xh=n=>{let t=n.x?Ce(0,1,0):Ce(1,0,0);return[t,n.clone().cross(t)]},Qs={thick:2.6,foot:2.15,rise:.7,tries:[[1,.95],[1,1.7],[.72,1.3],[.72,2.3],[.52,1.6],[.52,2.6],[.4,1.6],[.4,3]]};function p0(n,t,e,i,s,r){let o=e.clone().addScaledVector(i,.8),a=i.clone().negate(),l=Js(n,o,a);if(!l||l.d>.795||l.lamp||l.thick<Qs.thick*s)return null;let c=o.clone().addScaledVector(i,-l.d),[h,u]=Xh(i);if(!g0(t,c,i,s))return null;let f=0,p=l.d+l.thick;for(let A of[Qs.foot,Qs.foot*.9])for(let[g,d]of Ll){let m=Js(n,o.clone().addScaledVector(h,g*s*A).addScaledVector(u,d*s*A),a);if(!m||m.lamp||m.d<l.d-Qs.rise*s||m.d>l.d+r*s||m.thick<Qs.thick*s*.75)return null;f=Math.max(f,m.d-l.d),p=Math.min(p,m.d+m.thick)}if(c.skirt=Math.max(1.3,f/s+.25),l.d+c.skirt*s>p)return null;for(let[A,g]of Ll){let d=Js(n,o.clone().addScaledVector(h,A*s*4.4).addScaledVector(u,g*s*4.4),a);if(d&&d.d<l.d-s*1.5)return null}return c}function g0(n,t,e,i){for(let s=0;s<=10;s+=2)if(w_(n,A0.copy(t).addScaledVector(e,s*i),i*2))return!1;return!0}function m0(n,t,e,i){let[s,r]=Xh(e);for(let o of[0,.13])for(let[a,l]of o?Ll:[[0,0],...Ll]){let c=t.clone().addScaledVector(s,a*i).addScaledVector(r,l*i).addScaledVector(e,i*.2);if(o?D_(n,c,e.clone().addScaledVector(s,a*o).addScaledVector(r,l*o).normalize()):Js(n,c,e))return!1}return!0}var Cn=(n,t,e)=>Array.from({length:Math.round(Math.abs(t-n)/e)+1},(i,s)=>n+Math.sign(t-n)*e*s);function x0(n,t,e,i,s=!0){let r=n.thrusters=[],{mounts:o,ramp:a}=n,l=P_({p:n.p,zone:n.zone,color:n.c,solids:[...n.solids]}),c=Hh[e],h=A=>r.every(g=>g.distanceTo(A)>c*7)&&(!a||Math.hypot(A.x-a[0],A.y-a[1],Math.abs(A.z)-Math.abs(a[2]))>.045)&&n.engines.every(g=>Math.hypot(A.x-g.x,A.y-g.y,A.z-g.z)>g.size*.8+c*3),u=(A,g,d=null)=>{let m=A.clone().addScaledVector(g,Gi*c);r.push(Object.assign(m,{dx:g.x,dy:g.y,dz:g.z,size:c,seat:A,pod:d,skirt:A.skirt}))},f=(A,g)=>{for(let[d,m]of Qs.tries)for(let[v,M,_]of g){let S=[];c=Hh[e]*d;for(let y of[1,-1]){let x=Ce(A[0],A[1],A[2]*y),b=p0(l,o,Ce(v,M,_*y),x,c,m);if(!b||!h(b)||!m0(l,b.clone().addScaledVector(x,Gi*c),x,c))break;S.push([b,x])}if(!(S.length<2||Math.abs(S[0][0].y-S[1][0].y)+Math.abs(S[0][0].z+S[1][0].z)>.02)){for(let[y,x]of S)u(y,x);return!0}}return!1},p=(A,g,d)=>A.flatMap(m=>g.map(v=>[m,v,d(m,v)])).sort((m,v)=>v[2]-m[2]);for(let A of[1,-1]){f([0,0,1],p(Cn(.44*A,.14*A,.02),Cn(-.07,.07,.01),(g,d)=>Math.abs(g)-Math.abs(d)*1.2).map(([g,d])=>[g,d,0]));for(let g of[1,-1])f([0,g,0],p(Cn(.44*A,.12*A,.02),Cn(.02,.31,.0145),(d,m)=>Math.abs(d)-m*.15).map(([d,m])=>[d,0,m]))}for(let A of[1,-1])f([0,A,0],p(Cn(-.24,.12,.03),Cn(.05,.31,.0145),(g,d)=>d-Math.abs(g+.05)*.5).map(([g,d])=>[g,0,d]));if(!f([1,0,0],p(Cn(.03,.29,.0145),Cn(-.05,.05,.01),(A,g)=>{let d=Js(l,Ce(.8,g,A),Ce(-1,0,0));return d?.8-d.d-Math.abs(g):-9}).slice(0,90).map(([A,g])=>[0,g,A]))){let A=Ce(1,0,0),g=p(Cn(.42,-.3,.02),Cn(-.108,.108,.012),(M,_)=>M-Math.abs(_)).map(([M,_])=>[M,_,0,0]),d=[-1,1].flatMap(M=>p(Cn(.42,-.3,.02),Cn(.03,.29,.013),(_,S)=>_-S*.3).map(([_,S])=>[_,0,S,M])),m=(M,_,S,y)=>{let x=[];for(let b of[1,-1]){let C=Ce(0,y,y?0:b),T=p0(l,o,Ce(M,_,S*b),C,c,2.2);if(!T||!h(T))return null;T.addScaledVector(C,c*1.15);for(let R of[1.2,2.4,3.6]){let I=Js(l,T.clone().addScaledVector(A,-R*c).addScaledVector(C,.8),C.clone().negate());if(!I||I.d-.8>c*1.45||I.thick<c)return null}if(!g0(o,T,A,c)||!m0(l,T.clone().addScaledVector(A,Gi*c),A,c))return null;x.push(T)}return x},v=null;for(let M of[.8,.55,.42]){c=Hh[e]*M;for(let _ of[...g,...d])if(v=m(..._))break;if(v){for(let _ of v)u(_,A,!0);break}}}for(let A of r){let g=I_(n,A);[N_,O_,U_][t.family](g,i,A.pod,s,-A.skirt),g.done()}}function I_(n,{seat:t,dx:e,dy:i,dz:s,size:r}){let o=Ce(e,i,s),[a,l]=Xh(o),c=al(n.layout,t),h=Ce(),u=Ce(),f=Ce(),p=(d,m,v,M=1)=>t.clone().addScaledVector(o,d*r).addScaledVector(a,Math.cos(v)*m*M*r).addScaledVector(l,Math.sin(v)*m*r),A=(d,m,v,M=!1)=>{h.set(0,0,0);for(let S of d)h.add(S);h.divideScalar(d.length),u.subVectors(d[1],d[0]).cross(f.subVectors(d[2],d[0]));let _=u.dot(h.sub(v))>0;n.poly(_===M?[...d].reverse():d,m,c)},g=n.p.length/3;return{at:p,face:A,lathe(d,m,{inward:v=!1,stretch:M=1,phase:_=0,cap:S=null}={}){for(let y=1;y<d.length;y++)for(let x=0;x<m;x++){let b=_+x*2*Math.PI/m,C=_+(x+1)*2*Math.PI/m,[T,R]=d[y-1],[I,U,L]=d[y],G=Math.abs(T-I)<1e-6,q=p(G?T-(v?-1:1):(T+I)*.5-(R-U)*(R+U)*.5/(I-T||1),0,0);A([p(T,R,b,M),p(I,U,b,M),p(I,U,C,M),p(T,R,C,M)],L,q,v)}if(S!==null){let[y,x]=d.at(-1);A(Array.from({length:m},(b,C)=>p(y,x,_+C*2*Math.PI/m,M)),S,p(y-1,0,0))}},body(d,m,v=!1){let M=Ce(),_=d[0].length;d.flat().forEach(S=>M.add(S)),M.divideScalar(d.length*_);for(let S=1;S<d.length;S++)for(let y=0;y<_;y++){let x=(y+1)%_;A([d[S-1][y],d[S][y],d[S][x],d[S-1][x]],m[(S+y)%m.length],M)}v&&A(d[0],m[0],M),(v||d.at(-1).length>4)&&A(d.at(-1),m[0],M)},done(){let d=new Le,m=n.p.length/3;for(let v=g;v<m;v++)d.expandByPoint(h.fromArray(n.p,v*3));n.solids.push({box:d,start:g,end:m,jet:!0})}}}var Kr=Math.PI*2,L_=9205840,B_=4609135;function N_(n,t,e,i,s){let r=i?11:7;if(e?n.lathe([[-4.9,.3,8488325],[-3.7,1.05,8488325],[-2,1.55,8488325],[.12,1.5,5988968]],8,{cap:3159612}):n.lathe([[s,1.82,3159612],[.12,1.82,3159612],[.32,1.64,5988968]],8,{stretch:1.18,phase:Kr/16,cap:5988968}),n.lathe([[.1,1.22,8488325],[.7,1.04,8488325]],r,{cap:3159612}),n.lathe([[.5,.5,3159612],[1.1,.68,5988968],[1.56,.91,L_],[Gi,1,B_],[Gi,.87,1382686]],r),n.lathe([[Gi,.87,1382686],[1.3,.66,1382686],[.8,.3,527376]],r,{inward:!0,cap:527376}),!!i){for(let o=0;o<4;o++){let a=(o+.5)*Kr/4,l=c=>[n.at(.3,1.62,a+c*.055),n.at(1.02,1.02,a+c*.09),n.at(1.32,.76,a+c*.11),n.at(.3,.5,a+c*.17)];n.body([l(-1),l(1)],[3159612,5988968],!0)}if(!e)for(let o of[0,Math.PI]){let l=(c,h)=>Array.from({length:6},(u,f)=>{let p=f*Kr/6;return n.at(c,Math.hypot(1.56+Math.cos(p)*h,Math.sin(p)*h),o+Math.atan2(Math.sin(p)*h,1.56+Math.cos(p)*h))});n.body([l(.2,.2),l(.96,.34)],[3159612,1382686])}}}function O_(n,t,e,i,s){let r=i?11:8;e?n.lathe([[-5.1,.2,11507330],[-3.7,1,11507330],[-2,1.55,10123342],[.3,1.42,11507330],[.74,1.2,10123342]],r,{cap:3159612}):n.lathe([[s,2.12,11507330],[-.05,2.05,11507330],[.34,1.7,11507330],[.7,1.28,10123342]],r,{cap:3159612}),n.lathe([[1.5,.8,3877410],[.8,.42,2890776]],r,{inward:!0,cap:527376});let o=6;for(let a=0;a<o;a++){let l=a*Kr/o,c=a%2*.07,h=(u,f,p,A)=>[n.at(u,f,l-p),n.at(u,f*1.03,l),n.at(u,f,l+p),n.at(u,f-A,l)];n.body([h(.4,1.3+c,.6,.3),h(1.05,1.33+c,.6,.24),h(1.6,1.08+c,.36,.15),h(Gi+.12,.93+c,.07,.05)],a%2?[11507330]:[10123342])}}function U_(n,t,e,i,s){e?n.lathe([[-5.2,.1,4012880],[-3,1.35,4012880],[-.6,1.66,2499887],[.2,1.3,4012880]],6,{cap:2499887}):n.lathe([[s,2.05,2499887],[.05,1.9,4012880],[.36,1.4,2499887]],6,{cap:2499887});let a=t.clone().multiplyScalar(1.25/Math.max(t.r,t.g,t.b,.01));n.lathe([[.2,.62,a],[.62,.66,a],[1.12,.06,a]],6);for(let l=0;l<6;l++){let c=(l+.5)*Kr/6,h=l%2?1:.76,u=(f,p,A,g)=>[n.at(f,p+g,c),n.at(f,p,c+A),n.at(f,p-g*.7,c),n.at(f,p,c-A)];n.body([u(.1,1.02,.2,.16),u(.8*h,1.24,.3,.24),u((Gi+.35)*h,1.42,.02,.02)],l%2?[4012880,2499887]:[2499887,4012880])}}var Yh=new Map,F_=n=>n.isColor?n:(Yh.has(n)||Yh.set(n,new Ct(n)),Yh.get(n)),jr=class{p=[];n=[];c=[];zone=[];nozzle=[];engines=[];mounts=[];solids=[];tear=[];edges=[];constructor(t,e){this.layout=t,this.pitch=e}poly(t,e,i=0,s=!1){let r=F_(e),o=t[0],a=Tt(),l=Tt();for(let c=2;c<t.length;c++){let h=t[c-1],u=t[c];if(a.subVectors(h,o).cross(l.subVectors(u,o)),!(a.lengthSq()<1e-22)){a.normalize();for(let f of[o,h,u]){this.zone.push(i+32*s),this.p.push(f.x,f.y,f.z),this.n.push(a.x,a.y,a.z),f.bend?this.tear.push(f.bend.x,f.bend.y,f.bend.z,f.seam+(f.heat||0)*.5):this.tear.push(0,0,0,f.seam?f.seam+.5:0),this.c.push(r.r,r.g,r.b);let p=this.port;p?this.nozzle.push((f.y-p.y)/p.r,(f.z-p.z)/p.r):this.nozzle.push(4,4)}}}}loft(t,e,i=.61,s=8){let r,o=[],a=new Le,l=this.p.length/3;for(let c=0;c<t.length;c++){let[h,u,f,p,A,g=0]=t[c],d=[],m=Math.cos(g),v=Math.sin(g);for(let M=0;M<s;M++){let _=(M+.5)*Gn/s,S=Math.cos(_),y=Math.sin(_);s===8&&(S=Math.sign(S)*(Math.abs(S)>.6?1:i),y=Math.sign(y)*(Math.abs(y)>.6?1:i)),s===4&&(S=Math.sign(S),y=Math.sign(y)),S*=p*.5,y*=A*.5,d.push(Tt(h,u+S*m-y*v,f+y*m+S*v))}for(let M of d)a.expandByPoint(M);if(!r)o.push([...d].reverse());else for(let M=0;M<s;M++){let _=(M+1)%s;o.push([r[M],r[_],d[_],d[M]])}if(r&&this.cut&&r[0].x!==h){let M=new Le().setFromPoints(r).union(new Le().setFromPoints(d));M.distanceToPoint(this.cut.center)<=this.cut.radius&&this.sections.push({a:r,b:d,box:M})}c===t.length-1&&o.push(d),r=d}if(this.layout)cd(this,o,e,t);else for(let c of o)this.poly(c,e);this.solids.push({box:a,start:l,end:this.p.length/3})}box(t,e,i,s,r,o,a,l=0){this.loft([[t-s*.5,e,i,r,o],[t+s*.5,e,i,r,o]],a,l,l?8:4)}tube(t,e,i,s,r,o,a=10){this.loft([[t-s*.5,e,i,r,r],[t+s*.5,e,i,r,r]],o,0,a)}engine(t,e,i,s,r,o=!1){let a=o?18:16,l=(c,h,u,f)=>this.tube(t+s*c,e,i,s*h,s*u,f,a);this.loft([[t,e,i,s,s],[t+.54*s,e,i,s*.87,s*.87],[t+1.6*s,e,i,s*1.14,s*1.14]],3159612,0,a);for(let c=0;c<4;c++)l(.13+.22*c,.071,1.022-c*.016,c%2?5988968:1382686);l(0,.086,1.052,o?10123342:8488325),l(-.032,.053,.91,527376),this.port={y:e,z:i,r:.384*s},l(-.053,.035,.768,r.clone().multiplyScalar(1.33)),this.port=null,this.engines.push({x:t-.08*s,y:e,z:i,size:s})}finish(){let t=new Be;for(let[e,i]of[["position",this.p],["normal",this.n],["color",this.c]])t.setAttribute(e,new ee(i,3));return t.setAttribute("nozzle",new ee(this.nozzle,2)),t.setAttribute("zone",new ee(this.zone,1)),t.setAttribute("tear",new ee(this.tear,4)),{geo:t,engines:this.engines,mounts:this.mounts,solids:this.solids,edges:this.edges,rim:this.rim,ramp:this.ramp,thrusters:this.thrusters??[]}}};function z_(n,t,e,i){let s=e?4:6,r=t.color.clone().multiplyScalar(3.4),o=i?1.35:1,a=(l,c,h,u,f,p,A,g=0,d=0)=>n.loft([[l,h,u,f*.08,p*.08,d],[l+(c-l)*.35,h,u+g*.35,f,p,d],[c,h,u+g,f*.04,p*.04,d]],A,.55,s);a(-.42,.52,.02,0,.13*o,.12*o,6118008);for(let l of[-1,1])a(-.5,.3,-.01,l*.24*o,.07*o,.13*o,3486790,-l*.1,l*.5),!e&&(a(-.34,.12,.03,l*.12*o,.03,.03,r,-l*.03),i&&a(-.3,.34,-.1,l*.13,.1,.09,1447197,-l*.02),n.engines.push({x:-.46,y:0,z:l*.22*o,size:i?.096:.076}));i&&!e&&(a(-.2,.4,-.12,0,.07,.07,r),a(-.3,.2,.15,0,.1,.04,3486790))}function k_(n,t,e,i=!1){if(t.family===2){z_(n,t,e,i);return}let s=n.loft.bind(n),r=t.family?11507330:8488325,o=e?4:8,a=i?.31:.206,l=i?.165:.112;s([[-.445,0,0,l,a],[-.155,.012,0,l*1.38,a*1.08],[.51,.014,0,i?.058:.021,i?.09:.032]],5988968,.52,o);for(let c of[-1,1])t.family?s([[-.426,.073,c*(i?.49:.418),.019,.012],[-.22,.025,c*(i?.32:.255),.067,i?.38:.312],[.02,-.005,c*.146,.079,.261],[.29,-.006,c*.12,.028,.081],[.43,0,c*.102,.004,.013]],r,.48,o):(s([[-.364,.002,c*(i?.31:.237),.038,i?.48:.403],[.196,.013,c*(i?.14:.105),.028,.067]],r,.57,4),s([[-.462,.116,c*(i?.19:.144),.174,.021],[-.088,.035,c*.095,.068,.04]],5988968,.54,4)),e||(s([[-.433,.013,c*(i?.145:.112),.114,.117],[.11,.018,c*(i?.125:.099),.066,.059]],3159612,.52),n.box(-.243,.014,c*(i?.145:.111),.23,.112,.125,r,.53),n.box(-.446,.013,c*(i?.145:.112),.016,.064,.077,t.color.clone().multiplyScalar(4),.49),n.tube(.157,-.012,c*.19,.28,.018,1382686,6),i&&(n.tube(.05,-.072,c*.24,.42,.084,3159612,8),n.tube(.26,-.072,c*.24,.06,.058,t.color.clone().multiplyScalar(3.4),8),n.box(-.04,.078,c*.115,.44,.075,.098,t.family?10123342:7487539,.5),n.box(.16,.082,c*.115,.06,.032,.046,t.color.clone().multiplyScalar(2.6),.4),n.box(-.34,.115,c*.26,.18,.13,.022,5988968,.45)),n.engines.push({x:-.45,y:.013,z:c*(i?.145:.112),size:i?.096:.076}));e||s([[-.154,.071,0,.047,.089],[.025,.086,0,.115,.126],[.258,.037,0,.034,.054]],527376,.52)}function XS(n,t,e,i=!1,s=!1,r=!1,o=!1){let a=new jr(e?ph(t,e):null,e>=3?.009:.016),l=ke(n.seed+"/yard/"+t.side+"/"+e);return a.cut=t.ships.find(c=>c.rank===e&&c.breach)?.breach,a.sections=[],e?[s0,o0,a0][t.family](a,t,e,l,o):k_(a,t,i,s),e&&(r?x0(a,t,e,t.color,r!=="small"):f0(a,t,e)),e&&ld(a,ke(n.seed+"/peel/"+t.side+"/"+e)),a.cut&&(a.rim=dd(a,a.cut)),a.finish()}function YS(n){return n.family===2?["ion","lance","rail","ion","lance","rail"]:n.family?["plasma","ion","lance","plasma","ion","lance"]:["cannon","flak","rail","cannon","flak","rail"]}function qS(n,t=["cannon","plasma","ion"][n.family]){let e=new jr(!1),i=new jr(!1),s=[5988968,11507330,5657452][n.family],o={cannon:.072,rail:.092,flak:.052,plasma:.076,ion:.06,lance:.09}[t]??(n.family?.079:.072),a={cannon:new Ct(16755268).multiplyScalar(2.6),rail:new Ct(10148095).multiplyScalar(3.4),flak:new Ct(16750134).multiplyScalar(2.6),plasma:n.color.clone().multiplyScalar(3.2),ion:new Ct(7137535).multiplyScalar(3.5),lance:n.color.clone().lerp(new Ct(1,1,1),.35).multiplyScalar(3.8)}[t]??n.color.clone().multiplyScalar(2.8);function l(h,u,f,p,A=20){for(let g=0;g<A;g++){let d=(m,v)=>Tt(u*Math.cos(m*Gn/A),h+v*f,u*Math.sin(m*Gn/A));e.poly([d(g,0),d(g,1),d(g+1,1),d(g+1,0)],p),e.poly([Tt(0,h+f,0),d(g+1,1),d(g,1)],p)}}let c=t==="rail"||t==="lance"?.034:t==="flak"||t==="ion"?.032:.031;if(l(-.022,c,.009,3159612),l(-.013,c*.9,.005,s),l(-.008,c*.82,.003,1382686),n.family===2){let h=n.color.clone().lerp(a,.35).multiplyScalar(1.3),u=3486790,f=t==="rail";for(let p=0;p<6;p++){let A=(p+.5)*Gn/6,g=Math.cos(A)*.024-.004,d=Math.sin(A)*.026;e.loft([[g-.008,-.003,d,.014,.01],[g,.004+.003*(p%2),d,.024,.014],[g+.008,0,d,.012,.008]],p%2?u:s,.5,6)}l(-.004,.017,.004,h,8),i.loft([[-.02,0,0,.012,.02],[.004,0,0,.024,.034],[.034,0,0,.01,.022]],s,.5,6);for(let p of[-1,1]){let A=p*.0105;for(let g of[-1,1])i.loft([[.006,g*.005,A,.006,.007],[.034,g*.0068,A,.0074,.009],[o-(g>0?0:.012),g*.0042,A*.98,.0016,.002]],g>0?s:u,.5,5);if(i.loft([[.02,0,A,.004,.004],[o*.6,0,A,.0062,.0062],[o-.004,0,A,.0022,.0022]],h,.5,6),f)for(let g=0;g<3;g++)i.loft([[.036+g*.015,0,A,.018,.015],[.041+g*.015,0,A,.02,.017]],g%2?u:h,.5,6);t==="ion"&&i.loft([[o-.012,0,A,.004,.004],[o-.004,0,A,.011,.011],[o,0,A,.003,.003]],h,.5,6)}}else if(t==="rail"){e.box(-.016,-.001,0,.042,.022,.054,3159612,.45),e.box(-.02,.011,0,.028,.009,.042,s,.5);for(let h of[-1,1]){e.loft([[-.024,-.002,h*.024,.02,.01],[.008,.002,h*.024,.028,.012],[.02,-.002,h*.024,.016,.009]],s,.55,8);let u=h*.0105;i.box(.016,0,u,.042,.018,.013,3159612,.4),i.box((o+.024)/2,.0045,u,o-.024,.0055,.0065,5988968,.3),i.box((o+.024)/2,-.0045,u,o-.024,.0055,.0065,5988968,.3),i.box((o+.024)/2,0,u,o-.028,.0032,.0036,a);for(let f=0;f<4;f++){let p=.038+f*.017;i.box(p,0,u,.005,.014,.012,f%2?8488325:a,.4)}}}else if(t==="flak"){l(-.005,.029,.013,s,10),l(.008,.021,.008,3159612,10),e.box(-.015,.018,0,.01,.011,.005,5988968),e.box(-.015,.022,0,.005,.004,.018,8488325),e.box(-.013,.022,0,.004,.003,.008,a.clone().multiplyScalar(.45));for(let h of[-1,1]){e.box(-.004,.002,h*.029,.024,.017,.012,3159612,.5);for(let u of[-.006,.006]){let f=h*.0095;i.tube(.014,u,f,.024,.009,1382686,8),i.tube((o+.018)/2,u,f,o-.018,.0056,3159612,8),i.tube(o-.003,u,f,.008,.008,5988968,8)}i.box(.014,0,h*.016,.016,.008,.004,a)}}else if(t==="lance"){e.loft([[-.032,-.002,0,.022,.042],[-.005,.008,0,.03,.05],[.024,-.002,0,.018,.032]],s,.48,10),e.box(-.014,.017,0,.032,.008,.02,10123342,.5),i.box(.016,0,0,.042,.022,.028,3159612,.48),i.tube(.038,0,0,.046,.011,a,10);for(let h of[-1,1]){let u=h*.0115;i.loft([[.018,0,u,.016,.008],[.056,0,u*.95,.011,.006],[o,0,u*.72,.006,.004]],10123342,.45,8),i.box(.052,0,u*.55,.058,.0035,.0035,a)}}else if(t==="ion"){l(-.006,.03,.015,s,12),l(.009,.022,.011,10123342,12),l(.02,.012,.006,a,12),i.tube(.014,0,0,.032,.024,3159612,12);for(let h=0;h<3;h++){let u=.024+h*.012,f=.025-h*.004;i.tube(u,0,0,.005,f,h===1?a:10123342,12)}for(let h of[-1,1]){let u=h*.011;i.tube(o*.62,0,u,o*.68,.0065,3159612,8),i.tube(o-.005,0,u,.01,.0095,a,8)}i.tube(o*.55,.011,0,o*.6,.006,5988968,8)}else if(t==="plasma"){e.loft([[-.028,-.002,0,.024,.052],[0,.006,0,.032,.056],[.018,-.002,0,.02,.042]],s,.5,10);for(let h of[-1,1]){e.box(-.006,.012,h*.022,.028,.007,.007,a);let u=h*.0105;i.tube(.014,0,u,.038,.016,1382686,10),i.tube(.03,0,u,.022,.017,10123342,10),i.tube((o+.032)/2,0,u,o-.032,.0095,3159612,10),i.tube(o-.007,0,u,.014,.013,s,10),i.tube(o-.001,0,u,.004,.009,a,10)}}else{e.box(-.014,.002,0,.036,.024,.054,s,.45),e.box(-.022,.012,0,.018,.009,.036,3159612,.5);for(let h of[-1,1]){e.loft([[-.022,-.002,h*.024,.02,.01],[.002,.001,h*.024,.032,.013],[.016,-.003,h*.024,.018,.009]],s,.6,8),e.box(-.014,.009,h*.021,.018,.004,.007,a);let u=h*.0097;i.tube(.012,0,u,.036,.015,1382686,10),i.tube(.026,0,u,.021,.016,8488325,10),i.tube((o+.032)/2,0,u,o-.032,.0085,3159612,10),i.tube(o-.006,0,u,.012,.012,5988968,10),i.tube(o,0,u,.003,.008,527376,10)}}for(let h of[-1,1])for(let u=0;u<10;u++){let f=p=>Tt(o,Math.cos((p+.5)*Gn/10),Math.sin((p+.5)*Gn/10));i.poly([Tt(o,0,0),f(u),f(u+1)],3159612,h<0?-91:-92)}return{...i.finish(),base:e.finish(),barrel:o,kind:t}}export{yn as a,Ns as b,xc as c,Uu as d,Hu as e,vn as f,me as g,Me as h,$e as i,Ke as j,cn as k,Mn as l,hn as m,Nn as n,b0 as o,ze as p,qt as q,se as r,z as s,re as t,_e as u,te as v,Xn as w,tn as x,Zi as y,Ct as z,oc as A,Ri as B,Le as C,ac as D,an as E,ee as F,Yn as G,Be as H,qn as I,Ds as J,Ne as K,Ji as L,_r as M,lc as N,$i as O,cc as P,uc as Q,Bn as R,fc as S,mi as T,br as U,dc as V,Je as W,Ai as X,on as Y,Is as Z,pc as _,Xf as $,ja as aa,pM as ba,mM as ca,AM as da,ss as ea,vx as fa,MM as ga,SM as ha,bM as ia,wM as ja,nl as ka,ph as la,PM as ma,Tx as na,ol as oa,al as pa,ll as qa,xh as ra,Cx as sa,cl as ta,Rx as ua,BM as va,NM as wa,HM as xa,Lx as ya,WM as za,XM as Aa,YM as Ba,qM as Ca,yd as Da,QM as Ea,ZM as Fa,JM as Ga,$M as Ha,KM as Ia,jM as Ja,t3 as Ka,e3 as La,Bx as Ma,Md as Na,Nx as Oa,n3 as Pa,vd as Qa,Ox as Ra,i3 as Sa,jx as Ta,Tt as Ua,vi as Va,en as Wa,Gn as Xa,s_ as Ya,ke as Za,wn as _a,Zd as $a,G3 as ab,V3 as bb,H3 as cb,W3 as db,X3 as eb,Y3 as fb,Ui as gb,Te as hb,q3 as ib,jd as jb,Q3 as kb,Z3 as lb,Tl as mb,J3 as nb,El as ob,j3 as pb,Nh as qb,tS as rb,sS as sb,rS as tb,oS as ub,aS as vb,lS as wb,cS as xb,hS as yb,uS as zb,fS as Ab,dS as Bb,pS as Cb,M_ as Db,S_ as Eb,ES as Fb,CS as Gb,b_ as Hb,RS as Ib,F_ as Jb,XS as Kb,YS as Lb,qS as Mb};
