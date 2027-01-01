import{Ka as hi}from"./chunk-XGAH2PS3.js";var fu=0,sc=1,pu=2;var cr=1,Au=2,vs=3,yi=0,Ve=1,zn=2,Gi=0,ys=1,rc=2,ac=3,oc=4,mu=5;var Vi=100,gu=101,xu=102,_u=103,vu=104,yu=200,Mu=201,Su=202,bu=203,lc=204,cc=205,wu=206,Eu=207,Tu=208,Pu=209,Cu=210,Du=211,Ru=212,Iu=213,Lu=214,pa=0,Aa=1,ma=2,ps=3,ga=4,xa=5,_a=6,va=7,hc=0,Bu=1,Nu=2,kn=0,uc=1,dc=2,fc=3,pc=4,Ac=5,mc=6,gc=7;var xc=300,Hi=301,Ms=302,Qa=303,Za=304,Ni=1e3,Nn=1001,ya=1002,Ce=1003,Ou=1004;var hr=1005;var Re=1006,Ja=1007;var wn=1008;var sn=1009,_c=1010,vc=1011,Ss=1012,$a=1013,En=1014,dn=1015,Tn=1016,Ka=1017,ja=1018,Wi=1020,yc=35902,Mc=35899,Sc=1021,bc=1022,Pn=1023,jn=1026,ni=1027,to=1028,eo=1029,Gn=1030,no=1031;var io=1033,ur=33776,dr=33777,fr=33778,pr=33779,so=35840,ro=35841,ao=35842,oo=35843,lo=36196,co=37492,ho=37496,uo=37488,fo=37489,Ar=37490,po=37491,Ao=37808,mo=37809,go=37810,xo=37811,_o=37812,vo=37813,yo=37814,Mo=37815,So=37816,bo=37817,wo=37818,Eo=37819,To=37820,Po=37821,Co=36492,Do=36494,Ro=36495,Io=36283,Lo=36284,mr=36285,Bo=36286;var qs=2300,Ma=2301,da=2302,Vl=2303,Hl=2400,Wl=2401,Xl=2402;var Uu=3200;var wc=0,Fu=1,ii="",je="srgb",Qs="srgb-linear",Zs="linear",Zt="srgb";var fa=7680;var zu=519,ku=512,Gu=513,Vu=514,Ec=515,Hu=516,Wu=517,Tc=518,Pc=519,Xu=35044,Qf=35048;var Cc="300 es",cn=2e3,Js=2001;function Zf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Jf(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function $s(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Yu(){let n=$s("canvas");return n.style.display="block",n}var Uh={},As=null;function Dc(...n){let t="THREE."+n.shift();As?As("log",t,...n):console.log(t,...n)}function qu(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Dt(...n){n=qu(n);let t="THREE."+n.shift();if(As)As("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function It(...n){n=qu(n);let t="THREE."+n.shift();if(As)As("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ws(...n){let t=n.join(" ");t in Uh||(Uh[t]=!0,Dt(...n))}function Qu(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Zu={[pa]:pa,[ma]:_a,[ga]:ga,[ps]:xa,[Aa]:Aa,[_a]:ma,[va]:va,[xa]:ps},On=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fh=1234567,Xs=Math.PI/180,ms=180/Math.PI;function bs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Fe[n&255]+Fe[n>>8&255]+Fe[n>>16&255]+Fe[n>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[i&255]+Fe[i>>8&255]+Fe[i>>16&255]+Fe[i>>24&255]).toLowerCase()}function Ht(n,t,e){return Math.max(t,Math.min(e,n))}function Rc(n,t){return(n%t+t)%t}function $f(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Kf(n,t,e){return n!==t?(e-n)/(t-n):0}function Ys(n,t,e){return(1-e)*n+e*t}function jf(n,t,e,i){return Ys(n,t,1-Math.exp(-e*i))}function t0(n,t=1){return t-Math.abs(Rc(n,t*2)-t)}function e0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function n0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function i0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function s0(n,t){return n+Math.random()*(t-n)}function r0(n){return n*(.5-Math.random())}function a0(n){n!==void 0&&(Fh=n);let t=Fh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function o0(n){return n*Xs}function l0(n){return n*ms}function c0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function h0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ic(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function u0(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),d=r((t-i)/2),p=a((t-i)/2),A=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*d,l*p,o*c);break;case"YZY":n.set(l*p,o*h,l*d,o*c);break;case"ZXZ":n.set(l*d,l*p,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*A,o*c);break;case"YXY":n.set(l*A,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*A,o*h,o*c);break;default:Dt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Lc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ju(n,t){if(t.constructor===Float32Array)return n;let e=Lc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function $u(n,t){if(t.constructor===Float32Array)return n;let e=Lc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Ie={DEG2RAD:Xs,RAD2DEG:ms,generateUUID:bs,clamp:Ht,euclideanModulo:Rc,mapLinear:$f,inverseLerp:Kf,lerp:Ys,damp:jf,pingpong:t0,smoothstep:e0,smootherstep:n0,randInt:i0,randFloat:s0,randFloatSpread:r0,seededRandom:a0,degToRad:o0,radToDeg:l0,isPowerOfTwo:c0,ceilPowerOfTwo:h0,floorPowerOfTwo:Ic,setQuaternionFromProperEuler:u0,normalize:$u,denormalize:Ju},Xt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ht(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ht(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fe=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],p=r[a+0],A=r[a+1],g=r[a+2],_=r[a+3];if(d!==_||l!==p||c!==A||h!==g){let u=l*p+c*A+h*g+d*_;u<0&&(p=-p,A=-A,g=-g,_=-_,u=-u);let f=1-o;if(u<.9995){let x=Math.acos(u),M=Math.sin(x);f=Math.sin(f*x)/M,o=Math.sin(o*x)/M,l=l*f+p*o,c=c*f+A*o,h=h*f+g*o,d=d*f+_*o}else{l=l*f+p*o,c=c*f+A*o,h=h*f+g*o,d=d*f+_*o;let x=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=x,c*=x,h*=x,d*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],p=r[a+1],A=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*A-c*p,t[e+1]=l*g+h*p+c*d-o*A,t[e+2]=c*g+h*A+o*p-l*d,t[e+3]=h*g-o*d-l*p-c*A,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),p=l(i/2),A=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=p*h*d+c*A*g,this._y=c*A*d-p*h*g,this._z=c*h*g+p*A*d,this._w=c*h*d-p*A*g;break;case"YXZ":this._x=p*h*d+c*A*g,this._y=c*A*d-p*h*g,this._z=c*h*g-p*A*d,this._w=c*h*d+p*A*g;break;case"ZXY":this._x=p*h*d-c*A*g,this._y=c*A*d+p*h*g,this._z=c*h*g+p*A*d,this._w=c*h*d-p*A*g;break;case"ZYX":this._x=p*h*d-c*A*g,this._y=c*A*d+p*h*g,this._z=c*h*g-p*A*d,this._w=c*h*d+p*A*g;break;case"YZX":this._x=p*h*d+c*A*g,this._y=c*A*d+p*h*g,this._z=c*h*g-p*A*d,this._w=c*h*d-p*A*g;break;case"XZY":this._x=p*h*d-c*A*g,this._y=c*A*d-p*h*g,this._z=c*h*g+p*A*d,this._w=c*h*d+p*A*g;break;default:Dt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],p=i+o+d;if(p>0){let A=.5/Math.sqrt(p+1);this._w=.25/A,this._x=(h-l)*A,this._y=(r-c)*A,this._z=(a-s)*A}else if(i>o&&i>d){let A=2*Math.sqrt(1+i-o-d);this._w=(h-l)/A,this._x=.25*A,this._y=(s+a)/A,this._z=(r+c)/A}else if(o>d){let A=2*Math.sqrt(1+o-i-d);this._w=(r-c)/A,this._x=(s+a)/A,this._y=.25*A,this._z=(l+h)/A}else{let A=2*Math.sqrt(1+d-i-o);this._w=(a-s)/A,this._x=(r+c)/A,this._y=(l+h)/A,this._z=.25*A}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ht(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this.z=Ht(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this.z=Ht(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ht(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ml.copy(this).projectOnVector(t),this.sub(Ml)}reflect(t){return this.sub(Ml.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ht(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ml=new k,zh=new fe,Lt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],p=i[2],A=i[5],g=i[8],_=s[0],u=s[3],f=s[6],x=s[1],M=s[4],v=s[7],E=s[2],y=s[5],m=s[8];return r[0]=a*_+o*x+l*E,r[3]=a*u+o*M+l*y,r[6]=a*f+o*v+l*m,r[1]=c*_+h*x+d*E,r[4]=c*u+h*M+d*y,r[7]=c*f+h*v+d*m,r[2]=p*_+A*x+g*E,r[5]=p*u+A*M+g*y,r[8]=p*f+A*v+g*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,p=o*l-h*r,A=c*r-a*l,g=e*d+i*p+s*A;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=d*_,t[1]=(s*c-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=p*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=A*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ws("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sl.makeScale(t,e)),this}rotate(t){return Ws("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sl.makeRotation(-t)),this}translate(t,e){return Ws("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Sl=new Lt,kh=new Lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gh=new Lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function d0(){let n={enabled:!0,workingColorSpace:Qs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Zt&&(s.r=Kn(s.r),s.g=Kn(s.g),s.b=Kn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Zt&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ii?Zs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Qs]:{primaries:t,whitePoint:i,transfer:Zs,toXYZ:kh,fromXYZ:Gh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:i,transfer:Zt,toXYZ:kh,fromXYZ:Gh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),n}var Vt=d0();function Kn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function fs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ji,Sa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ji===void 0&&(ji=$s("canvas")),ji.width=t.width,ji.height=t.height;let s=ji.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ji}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$s("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Kn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Kn(e[i]/255)*255):e[i]=Kn(e[i]);return{data:e,width:t.width,height:t.height}}else return Dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},f0=0,gs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=bs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(bl(s[a].image)):r.push(bl(s[a]))}else r=bl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function bl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Sa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Dt("Texture: Unable to serialize Texture."),{})}var p0=0,wl=new k,Ye=class n extends On{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Nn,s=Nn,r=Re,a=wn,o=Pn,l=sn,c=n.DEFAULT_ANISOTROPY,h=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=bs(),this.name="",this.source=new gs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wl).x}get height(){return this.source.getSize(wl).y}get depth(){return this.source.getSize(wl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Dt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Dt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ni:t.x=t.x-Math.floor(t.x);break;case Nn:t.x=t.x<0?0:1;break;case ya:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ni:t.y=t.y-Math.floor(t.y);break;case Nn:t.y=t.y<0?0:1;break;case ya:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=xc;Ye.DEFAULT_ANISOTROPY=1;var ue=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],p=l[1],A=l[5],g=l[9],_=l[2],u=l[6],f=l[10];if(Math.abs(h-p)<.01&&Math.abs(d-_)<.01&&Math.abs(g-u)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+_)<.1&&Math.abs(g+u)<.1&&Math.abs(c+A+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(A+1)/2,E=(f+1)/2,y=(h+p)/4,m=(d+_)/4,S=(g+u)/4;return M>v&&M>E?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=y/i,r=m/i):v>E?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=y/s,r=S/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=m/r,s=S/r),this.set(i,s,r,e),this}let x=Math.sqrt((u-g)*(u-g)+(d-_)*(d-_)+(p-h)*(p-h));return Math.abs(x)<.001&&(x=1),this.x=(u-g)/x,this.y=(d-_)/x,this.z=(p-h)/x,this.w=Math.acos((c+A+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this.z=Ht(this.z,t.z,e.z),this.w=Ht(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this.z=Ht(this.z,t,e),this.w=Ht(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ht(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ba=class extends On{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Re,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Ye({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Re,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new gs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ke=class extends ba{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ks=class extends Ye{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var js=class extends Ye{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Yl=class extends ke{constructor(t=1,e=1,i=1,s={}){super(t,e,s),this.isWebGL3DRenderTarget=!0,this.depth=i,this.texture=new js(null,t,e,i),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},jt=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,h,d,p,A,g,_,u){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,d,p,A,g,_,u)}set(t,e,i,s,r,a,o,l,c,h,d,p,A,g,_,u){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=p,f[3]=A,f[7]=g,f[11]=_,f[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/ts.setFromMatrixColumn(t,0).length(),r=1/ts.setFromMatrixColumn(t,1).length(),a=1/ts.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let p=a*h,A=a*d,g=o*h,_=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=A+g*c,e[5]=p-_*c,e[9]=-o*l,e[2]=_-p*c,e[6]=g+A*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*h,A=l*d,g=c*h,_=c*d;e[0]=p+_*o,e[4]=g*o-A,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=A*o-g,e[6]=_+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*h,A=l*d,g=c*h,_=c*d;e[0]=p-_*o,e[4]=-a*d,e[8]=g+A*o,e[1]=A+g*o,e[5]=a*h,e[9]=_-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*h,A=a*d,g=o*h,_=o*d;e[0]=l*h,e[4]=g*c-A,e[8]=p*c+_,e[1]=l*d,e[5]=_*c+p,e[9]=A*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,A=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-p*d,e[8]=g*d+A,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=A*d+g,e[10]=p-_*d}else if(t.order==="XZY"){let p=a*l,A=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=p*d+_,e[5]=a*h,e[9]=A*d-g,e[2]=g*d-A,e[6]=o*h,e[10]=_*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(A0,t,m0)}lookAt(t,e,i){let s=this.elements;return $e.subVectors(t,e),$e.lengthSq()===0&&($e.z=1),$e.normalize(),ui.crossVectors(i,$e),ui.lengthSq()===0&&(Math.abs(i.z)===1?$e.x+=1e-4:$e.z+=1e-4,$e.normalize(),ui.crossVectors(i,$e)),ui.normalize(),Gr.crossVectors($e,ui),s[0]=ui.x,s[4]=Gr.x,s[8]=$e.x,s[1]=ui.y,s[5]=Gr.y,s[9]=$e.y,s[2]=ui.z,s[6]=Gr.z,s[10]=$e.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],p=i[9],A=i[13],g=i[2],_=i[6],u=i[10],f=i[14],x=i[3],M=i[7],v=i[11],E=i[15],y=s[0],m=s[4],S=s[8],C=s[12],P=s[1],D=s[5],N=s[9],G=s[13],R=s[2],L=s[6],F=s[10],O=s[14],Q=s[3],z=s[7],V=s[11],Z=s[15];return r[0]=a*y+o*P+l*R+c*Q,r[4]=a*m+o*D+l*L+c*z,r[8]=a*S+o*N+l*F+c*V,r[12]=a*C+o*G+l*O+c*Z,r[1]=h*y+d*P+p*R+A*Q,r[5]=h*m+d*D+p*L+A*z,r[9]=h*S+d*N+p*F+A*V,r[13]=h*C+d*G+p*O+A*Z,r[2]=g*y+_*P+u*R+f*Q,r[6]=g*m+_*D+u*L+f*z,r[10]=g*S+_*N+u*F+f*V,r[14]=g*C+_*G+u*O+f*Z,r[3]=x*y+M*P+v*R+E*Q,r[7]=x*m+M*D+v*L+E*z,r[11]=x*S+M*N+v*F+E*V,r[15]=x*C+M*G+v*O+E*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],p=t[10],A=t[14],g=t[3],_=t[7],u=t[11],f=t[15],x=l*A-c*p,M=o*A-c*d,v=o*p-l*d,E=a*A-c*h,y=a*p-l*h,m=a*d-o*h;return e*(_*x-u*M+f*v)-i*(g*x-u*E+f*y)+s*(g*M-_*E+f*m)-r*(g*v-_*y+u*m)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],p=t[10],A=t[11],g=t[12],_=t[13],u=t[14],f=t[15],x=e*o-i*a,M=e*l-s*a,v=e*c-r*a,E=i*l-s*o,y=i*c-r*o,m=s*c-r*l,S=h*_-d*g,C=h*u-p*g,P=h*f-A*g,D=d*u-p*_,N=d*f-A*_,G=p*f-A*u,R=x*G-M*N+v*D+E*P-y*C+m*S;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/R;return t[0]=(o*G-l*N+c*D)*L,t[1]=(s*N-i*G-r*D)*L,t[2]=(_*m-u*y+f*E)*L,t[3]=(p*y-d*m-A*E)*L,t[4]=(l*P-a*G-c*C)*L,t[5]=(e*G-s*P+r*C)*L,t[6]=(u*v-g*m-f*M)*L,t[7]=(h*m-p*v+A*M)*L,t[8]=(a*N-o*P+c*S)*L,t[9]=(i*P-e*N-r*S)*L,t[10]=(g*y-_*v+f*x)*L,t[11]=(d*v-h*y-A*x)*L,t[12]=(o*C-a*D-l*S)*L,t[13]=(e*D-i*C+s*S)*L,t[14]=(_*M-g*E-u*x)*L,t[15]=(h*E-d*M+p*x)*L,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,p=r*c,A=r*h,g=r*d,_=a*h,u=a*d,f=o*d,x=l*c,M=l*h,v=l*d,E=i.x,y=i.y,m=i.z;return s[0]=(1-(_+f))*E,s[1]=(A+v)*E,s[2]=(g-M)*E,s[3]=0,s[4]=(A-v)*y,s[5]=(1-(p+f))*y,s[6]=(u+x)*y,s[7]=0,s[8]=(g+M)*m,s[9]=(u-x)*m,s[10]=(1-(p+_))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=ts.set(s[0],s[1],s[2]).length(),o=ts.set(s[4],s[5],s[6]).length(),l=ts.set(s[8],s[9],s[10]).length();r<0&&(a=-a),yn.copy(this);let c=1/a,h=1/o,d=1/l;return yn.elements[0]*=c,yn.elements[1]*=c,yn.elements[2]*=c,yn.elements[4]*=h,yn.elements[5]*=h,yn.elements[6]*=h,yn.elements[8]*=d,yn.elements[9]*=d,yn.elements[10]*=d,e.setFromRotationMatrix(yn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=cn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-s),p=(e+t)/(e-t),A=(i+s)/(i-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===cn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Js)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=d,c[9]=A,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=cn,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),p=-(e+t)/(e-t),A=-(i+s)/(i-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===cn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Js)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=d,c[9]=0,c[13]=A,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ts=new k,yn=new jt,A0=new k(0,0,0),m0=new k(1,1,1),ui=new k,Gr=new k,$e=new k,Vh=new jt,Hh=new fe,Un=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],p=s[6],A=s[10];switch(e){case"XYZ":this._y=Math.asin(Ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,A),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,A),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ht(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,A),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ht(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,A),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,A));break;case"XZY":this._z=Math.asin(-Ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,A),this._y=0);break;default:Dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Vh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hh.setFromEuler(this),this.setFromQuaternion(Hh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var tr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},g0=0,Wh=new k,es=new fe,qn=new jt,Vr=new k,Us=new k,x0=new k,_0=new fe,Xh=new k(1,0,0),Yh=new k(0,1,0),qh=new k(0,0,1),Qh={type:"added"},v0={type:"removed"},ns={type:"childadded",child:null},El={type:"childremoved",child:null},Qe=class n extends On{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new k,e=new Un,i=new fe,s=new k(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new Lt}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return es.setFromAxisAngle(t,e),this.quaternion.multiply(es),this}rotateOnWorldAxis(t,e){return es.setFromAxisAngle(t,e),this.quaternion.premultiply(es),this}rotateX(t){return this.rotateOnAxis(Xh,t)}rotateY(t){return this.rotateOnAxis(Yh,t)}rotateZ(t){return this.rotateOnAxis(qh,t)}translateOnAxis(t,e){return Wh.copy(t).applyQuaternion(this.quaternion),this.position.add(Wh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xh,t)}translateY(t){return this.translateOnAxis(Yh,t)}translateZ(t){return this.translateOnAxis(qh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Vr.copy(t):Vr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(Us,Vr,this.up):qn.lookAt(Vr,Us,this.up),this.quaternion.setFromRotationMatrix(qn),s&&(qn.extractRotation(s.matrixWorld),es.setFromRotationMatrix(qn),this.quaternion.premultiply(es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(It("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qh),ns.child=t,this.dispatchEvent(ns),ns.child=null):It("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(v0),El.child=t,this.dispatchEvent(El),El.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qh),ns.child=t,this.dispatchEvent(ns),ns.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,t,x0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,_0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),p=a(t.skeletons),A=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),p.length>0&&(i.skeletons=p),A.length>0&&(i.animations=A),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Qe.DEFAULT_UP=new k(0,1,0);Qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bi=class extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},y0={type:"move"},xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let u=e.getJointPose(_,i),f=this._getHandJoint(c,_);u!==null&&(f.matrix.fromArray(u.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=u.radius),f.visible=u!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],p=h.position.distanceTo(d.position),A=.02,g=.005;c.inputState.pinching&&p>A+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=A-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(y0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Bi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Ku={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Hr={h:0,s:0,l:0};function Tl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Wt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Vt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Vt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Vt.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Vt.workingColorSpace){if(t=Rc(t,1),e=Ht(e,0,1),i=Ht(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Tl(a,r,t+1/3),this.g=Tl(a,r,t),this.b=Tl(a,r,t-1/3)}return Vt.colorSpaceToWorking(this,s),this}setStyle(t,e=je){function i(r){r!==void 0&&parseFloat(r)<1&&Dt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Dt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Dt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){let i=Ku[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Dt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Kn(t.r),this.g=Kn(t.g),this.b=Kn(t.b),this}copyLinearToSRGB(t){return this.r=fs(t.r),this.g=fs(t.g),this.b=fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return Vt.workingToColorSpace(ze.copy(this),t),Math.round(Ht(ze.r*255,0,255))*65536+Math.round(Ht(ze.g*255,0,255))*256+Math.round(Ht(ze.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Vt.workingColorSpace){Vt.workingToColorSpace(ze.copy(this),e);let i=ze.r,s=ze.g,r=ze.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Vt.workingColorSpace){return Vt.workingToColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=je){Vt.workingToColorSpace(ze.copy(this),t);let e=ze.r,i=ze.g,s=ze.b;return t!==je?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(di),this.setHSL(di.h+t,di.s+e,di.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(di),t.getHSL(Hr);let i=Ys(di.h,Hr.h,e),s=Ys(di.s,Hr.s,e),r=Ys(di.l,Hr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ze=new Wt;Wt.NAMES=Ku;var ql=class extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Mn=new k,Qn=new k,Pl=new k,Zn=new k,is=new k,ss=new k,Zh=new k,Cl=new k,Dl=new k,Rl=new k,Il=new ue,Ll=new ue,Bl=new ue,mi=class n{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Mn.subVectors(t,e),s.cross(Mn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Mn.subVectors(s,e),Qn.subVectors(i,e),Pl.subVectors(t,e);let a=Mn.dot(Mn),o=Mn.dot(Qn),l=Mn.dot(Pl),c=Qn.dot(Qn),h=Qn.dot(Pl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let p=1/d,A=(c*l-o*h)*p,g=(a*h-o*l)*p;return r.set(1-A-g,g,A)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zn.x),l.addScaledVector(a,Zn.y),l.addScaledVector(o,Zn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Il.setScalar(0),Ll.setScalar(0),Bl.setScalar(0),Il.fromBufferAttribute(t,e),Ll.fromBufferAttribute(t,i),Bl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Il,r.x),a.addScaledVector(Ll,r.y),a.addScaledVector(Bl,r.z),a}static isFrontFacing(t,e,i,s){return Mn.subVectors(i,e),Qn.subVectors(t,e),Mn.cross(Qn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mn.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),Mn.cross(Qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;is.subVectors(s,i),ss.subVectors(r,i),Cl.subVectors(t,i);let l=is.dot(Cl),c=ss.dot(Cl);if(l<=0&&c<=0)return e.copy(i);Dl.subVectors(t,s);let h=is.dot(Dl),d=ss.dot(Dl);if(h>=0&&d<=h)return e.copy(s);let p=l*d-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(is,a);Rl.subVectors(t,r);let A=is.dot(Rl),g=ss.dot(Rl);if(g>=0&&A<=g)return e.copy(r);let _=A*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(ss,o);let u=h*g-A*d;if(u<=0&&d-h>=0&&A-g>=0)return Zh.subVectors(r,s),o=(d-h)/(d-h+(A-g)),e.copy(s).addScaledVector(Zh,o);let f=1/(u+_+p);return a=_*f,o=p*f,e.copy(i).addScaledVector(is,a).addScaledVector(ss,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},hn=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Sn):Sn.fromBufferAttribute(r,a),Sn.applyMatrix4(t.matrixWorld),this.expandByPoint(Sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Wr.copy(i.boundingBox)),Wr.applyMatrix4(t.matrixWorld),this.union(Wr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Sn),Sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fs),Xr.subVectors(this.max,Fs),rs.subVectors(t.a,Fs),as.subVectors(t.b,Fs),os.subVectors(t.c,Fs),fi.subVectors(as,rs),pi.subVectors(os,as),Di.subVectors(rs,os);let e=[0,-fi.z,fi.y,0,-pi.z,pi.y,0,-Di.z,Di.y,fi.z,0,-fi.x,pi.z,0,-pi.x,Di.z,0,-Di.x,-fi.y,fi.x,0,-pi.y,pi.x,0,-Di.y,Di.x,0];return!Nl(e,rs,as,os,Xr)||(e=[1,0,0,0,1,0,0,0,1],!Nl(e,rs,as,os,Xr))?!1:(Yr.crossVectors(fi,pi),e=[Yr.x,Yr.y,Yr.z],Nl(e,rs,as,os,Xr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Jn=[new k,new k,new k,new k,new k,new k,new k,new k],Sn=new k,Wr=new hn,rs=new k,as=new k,os=new k,fi=new k,pi=new k,Di=new k,Fs=new k,Xr=new k,Yr=new k,Ri=new k;function Nl(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ri.fromArray(n,r);let o=s.x*Math.abs(Ri.x)+s.y*Math.abs(Ri.y)+s.z*Math.abs(Ri.z),l=t.dot(Ri),c=e.dot(Ri),h=i.dot(Ri);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ge=new k,qr=new Xt,M0=0,en=class extends On{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:M0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Xu,this.updateRanges=[],this.gpuType=dn,this.version=0,this._normalizationScale=t!==void 0?Lc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)qr.fromBufferAttribute(this,e),qr.applyMatrix3(t),this.setXY(e,qr.x,qr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix3(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix4(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ge.fromBufferAttribute(this,e),ge.applyNormalMatrix(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ge.fromBufferAttribute(this,e),ge.transformDirection(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ju(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$u(t,this.array)}};var er=class extends en{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var nr=class extends en{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var he=class extends en{constructor(t,e,i){super(new Float32Array(t),e,i)}},S0=new hn,zs=new k,Ol=new k,Fn=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):S0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zs.subVectors(t,this.center);let e=zs.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(zs,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ol.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zs.copy(t.center).add(Ol)),this.expandByPoint(zs.copy(t.center).sub(Ol))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},b0=0,ln=new jt,Ul=new Qe,ls=new k,Ke=new hn,ks=new hn,Pe=new k,Ge=class n extends On{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zf(t)?nr:er)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Lt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ln.makeRotationFromQuaternion(t),this.applyMatrix4(ln),this}rotateX(t){return ln.makeRotationX(t),this.applyMatrix4(ln),this}rotateY(t){return ln.makeRotationY(t),this.applyMatrix4(ln),this}rotateZ(t){return ln.makeRotationZ(t),this.applyMatrix4(ln),this}translate(t,e,i){return ln.makeTranslation(t,e,i),this.applyMatrix4(ln),this}scale(t,e,i){return ln.makeScale(t,e,i),this.applyMatrix4(ln),this}lookAt(t){return Ul.lookAt(t),Ul.updateMatrix(),this.applyMatrix4(Ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new he(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){It("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Ke.setFromBufferAttribute(r),this.morphTargetsRelative?(Pe.addVectors(this.boundingBox.min,Ke.min),this.boundingBox.expandByPoint(Pe),Pe.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(Pe)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&It('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){It("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(Ke.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ks.setFromBufferAttribute(o),this.morphTargetsRelative?(Pe.addVectors(Ke.min,ks.min),Ke.expandByPoint(Pe),Pe.addVectors(Ke.max,ks.max),Ke.expandByPoint(Pe)):(Ke.expandByPoint(ks.min),Ke.expandByPoint(ks.max))}Ke.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Pe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Pe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Pe.fromBufferAttribute(o,c),l&&(ls.fromBufferAttribute(t,c),Pe.add(ls)),s=Math.max(s,i.distanceToSquared(Pe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&It('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){It("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new en(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new k,l[C]=new k;let h=new k,d=new k,p=new k,A=new Xt,g=new Xt,_=new Xt,u=new k,f=new k;function x(C,P,D){c[C]=c[P]=c[D]=1,h.fromBufferAttribute(i,C),d.fromBufferAttribute(i,P),p.fromBufferAttribute(i,D),A.fromBufferAttribute(r,C),g.fromBufferAttribute(r,P),_.fromBufferAttribute(r,D),d.sub(h),p.sub(h),g.sub(A),_.sub(A);let N=1/(g.x*_.y-_.x*g.y);isFinite(N)&&(u.copy(d).multiplyScalar(_.y).addScaledVector(p,-g.y).multiplyScalar(N),f.copy(p).multiplyScalar(g.x).addScaledVector(d,-_.x).multiplyScalar(N),o[C].add(u),o[P].add(u),o[D].add(u),l[C].add(f),l[P].add(f),l[D].add(f))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,P=M.length;C<P;++C){let D=M[C],N=D.start,G=D.count;for(let R=N,L=N+G;R<L;R+=3)x(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let v=new k,E=new k,y=new k,m=new k;function S(C){y.fromBufferAttribute(s,C),m.copy(y);let P=o[C];v.copy(P),v.sub(y.multiplyScalar(y.dot(P))).normalize(),E.crossVectors(m,P);let N=E.dot(l[C])<0?-1:1;a.setXYZW(C,v.x,v.y,v.z,N)}for(let C=0,P=i.count;C<P;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new en(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,A=i.count;p<A;p++)i.setXYZ(p,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k,d=new k;if(t)for(let p=0,A=t.count;p<A;p+=3){let g=t.getX(p+0),_=t.getX(p+1),u=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,u),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,u),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(u,c.x,c.y,c.z)}else for(let p=0,A=e.count;p<A;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Pe.fromBufferAttribute(t,e),Pe.normalize(),t.setXYZ(e,Pe.x,Pe.y,Pe.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,p=new c.constructor(l.length*h),A=0,g=0;for(let _=0,u=l.length;_<u;_++){o.isInterleavedBufferAttribute?A=l[_]*o.data.stride+o.offset:A=l[_]*h;for(let f=0;f<h;f++)p[g++]=c[A++]}return new en(p,h,d)}if(this.index===null)return Dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let p=c[h],A=t(p,i);l.push(A)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,p=c.length;d<p;d++){let A=c[d];h.push(A.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let p=0,A=d.length;p<A;p++)h.push(d[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Fl=new k,w0=new k,E0=new Lt,bn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Fl.subVectors(i,e).cross(w0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Fl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||E0.getNormalMatrix(t),s=this.coplanarPoint(Fl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},T0=0,ti=class extends On{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=bs(),this.name="",this.type="Material",this.blending=ys,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lc,this.blendDst=cc,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fa,this.stencilZFail=fa,this.stencilZPass=fa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Dt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Dt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new bn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Xt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var $n=new k,zl=new k,Qr=new k,Zr=new k,gi=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$n)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$n.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($n.copy(this.origin).addScaledVector(this.direction,e),$n.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){zl.copy(t).add(e).multiplyScalar(.5),Qr.copy(e).sub(t).normalize(),Zr.copy(this.origin).sub(zl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Qr),o=Zr.dot(this.direction),l=-Zr.dot(Qr),c=Zr.lengthSq(),h=Math.abs(1-a*a),d,p,A,g;if(h>0)if(d=a*l-o,p=a*o-l,g=r*h,d>=0)if(p>=-g)if(p<=g){let _=1/h;d*=_,p*=_,A=d*(d+a*p+2*o)+p*(a*d+p+2*l)+c}else p=r,d=Math.max(0,-(a*p+o)),A=-d*d+p*(p+2*l)+c;else p=-r,d=Math.max(0,-(a*p+o)),A=-d*d+p*(p+2*l)+c;else p<=-g?(d=Math.max(0,-(-a*r+o)),p=d>0?-r:Math.min(Math.max(-r,-l),r),A=-d*d+p*(p+2*l)+c):p<=g?(d=0,p=Math.min(Math.max(-r,-l),r),A=p*(p+2*l)+c):(d=Math.max(0,-(a*r+o)),p=d>0?r:Math.min(Math.max(-r,-l),r),A=-d*d+p*(p+2*l)+c);else p=a>0?-r:r,d=Math.max(0,-(a*p+o)),A=-d*d+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(zl).addScaledVector(Qr,p),A}intersectSphere(t,e){if(t.radius<0)return null;$n.subVectors(t.center,this.origin);let i=$n.dot(this.direction),s=$n.dot($n)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(i=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(i=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-p.z)*d,l=(t.max.z-p.z)*d):(o=(t.max.z-p.z)*d,l=(t.min.z-p.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,$n)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,p=t.y-a.y,A=t.z-a.z,g=e.x-a.x,_=e.y-a.y,u=e.z-a.z,f=i.x-a.x,x=i.y-a.y,M=i.z-a.z,v=Math.abs(l),E=Math.abs(c),y=Math.abs(h),m,S,C,P,D,N,G,R,L,F,O,Q;if(v>=E&&v>=y?(C=l,N=d,L=g,Q=f,l>=0?(m=c,S=h,P=p,D=A,G=_,R=u,F=x,O=M):(m=h,S=c,P=A,D=p,G=u,R=_,F=M,O=x)):E>=y?(C=c,N=p,L=_,Q=x,c>=0?(m=h,S=l,P=A,D=d,G=u,R=g,F=M,O=f):(m=l,S=h,P=d,D=A,G=g,R=u,F=f,O=M)):(C=h,N=A,L=u,Q=M,h>=0?(m=l,S=c,P=d,D=p,G=g,R=_,F=f,O=x):(m=c,S=l,P=p,D=d,G=_,R=g,F=x,O=f)),C===0)return null;let z=m/C,V=S/C,Z=1/C,rt=P-z*N,dt=D-V*N,X=G-z*L,et=R-V*L,nt=F-z*Q,vt=O-V*Q,at=nt*et-vt*X,Et=rt*vt-dt*nt,$t=X*dt-et*rt;if(s){if(at<0||Et<0||$t<0)return null}else if((at<0||Et<0||$t<0)&&(at>0||Et>0||$t>0))return null;let wt=at+Et+$t;if(wt===0)return null;let zt=Z*(at*N+Et*L+$t*Q);return(wt>0?zt<0:zt>0)?null:this.at(zt/wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wa=class extends ti{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Jh=new jt,Ii=new gi,Jr=new Fn,$h=new k,$r=new k,Kr=new k,jr=new k,kl=new k,ta=new k,Kh=new k,ea=new k,Ze=class extends Qe{constructor(t=new Ge,e=new wa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ta.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(kl.fromBufferAttribute(d,t),a?ta.addScaledVector(kl,h):ta.addScaledVector(kl.sub(e),h))}e.add(ta)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Jr.copy(i.boundingSphere),Jr.applyMatrix4(r),Ii.copy(t.ray).recast(t.near),!(Jr.containsPoint(Ii.origin)===!1&&(Ii.intersectSphere(Jr,$h)===null||Ii.origin.distanceToSquared($h)>(t.far-t.near)**2))&&(Jh.copy(r).invert(),Ii.copy(t.ray).applyMatrix4(Jh),!(i.boundingBox!==null&&Ii.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ii)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,p=r.groups,A=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){let u=p[g],f=a[u.materialIndex],x=Math.max(u.start,A.start),M=Math.min(o.count,Math.min(u.start+u.count,A.start+A.count));for(let v=x,E=M;v<E;v+=3){let y=o.getX(v),m=o.getX(v+1),S=o.getX(v+2);s=na(this,f,t,i,c,h,d,y,m,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let g=Math.max(0,A.start),_=Math.min(o.count,A.start+A.count);for(let u=g,f=_;u<f;u+=3){let x=o.getX(u),M=o.getX(u+1),v=o.getX(u+2);s=na(this,a,t,i,c,h,d,x,M,v),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){let u=p[g],f=a[u.materialIndex],x=Math.max(u.start,A.start),M=Math.min(l.count,Math.min(u.start+u.count,A.start+A.count));for(let v=x,E=M;v<E;v+=3){let y=v,m=v+1,S=v+2;s=na(this,f,t,i,c,h,d,y,m,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let g=Math.max(0,A.start),_=Math.min(l.count,A.start+A.count);for(let u=g,f=_;u<f;u+=3){let x=u,M=u+1,v=u+2;s=na(this,a,t,i,c,h,d,x,M,v),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}}};function P0(n,t,e,i,s,r,a,o){let l;if(t.side===Ve?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===yi,o),l===null)return null;ea.copy(o),ea.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ea);return c<e.near||c>e.far?null:{distance:c,point:ea.clone(),object:n}}function na(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,$r),n.getVertexPosition(l,Kr),n.getVertexPosition(c,jr);let h=P0(n,t,e,i,$r,Kr,jr,Kh);if(h){let d=new k;mi.getBarycoord(Kh,$r,Kr,jr,d),s&&(h.uv=mi.getInterpolatedAttribute(s,o,l,c,d,new Xt)),r&&(h.uv1=mi.getInterpolatedAttribute(r,o,l,c,d,new Xt)),a&&(h.normal=mi.getInterpolatedAttribute(a,o,l,c,d,new k),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new k,materialIndex:0};mi.getNormal($r,Kr,jr,p.normal),h.face=p,h.barycoord=d}return h}var Oi=class extends Ye{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Ce,h=Ce,d,p){super(null,a,o,l,c,h,s,r,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ir=class extends en{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},cs=new jt,jh=new jt,ia=[],tu=new hn,C0=new jt,Gs=new Ze,Vs=new Fn,Ql=class extends Ze{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ir(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,C0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new hn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,cs),tu.copy(t.boundingBox).applyMatrix4(cs),this.boundingBox.union(tu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,cs),Vs.copy(t.boundingSphere).applyMatrix4(cs),this.boundingSphere.union(Vs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Gs.geometry=this.geometry,Gs.material=this.material,Gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vs.copy(this.boundingSphere),Vs.applyMatrix4(i),t.ray.intersectsSphere(Vs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,cs),jh.multiplyMatrices(i,cs),Gs.matrixWorld=jh,Gs.raycast(t,ia);for(let a=0,o=ia.length;a<o;a++){let l=ia[a];l.instanceId=r,l.object=this,e.push(l)}ia.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ir(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Oi(new Float32Array(s*this.count),s,this.count,to,dn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Li=new Fn,D0=new Xt(.5,.5),sa=new k,Ui=class{constructor(t=new bn,e=new bn,i=new bn,s=new bn,r=new bn,a=new bn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=cn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],p=r[6],A=r[7],g=r[8],_=r[9],u=r[10],f=r[11],x=r[12],M=r[13],v=r[14],E=r[15];if(s[0].setComponents(c-a,A-h,f-g,E-x).normalize(),s[1].setComponents(c+a,A+h,f+g,E+x).normalize(),s[2].setComponents(c+o,A+d,f+_,E+M).normalize(),s[3].setComponents(c-o,A-d,f-_,E-M).normalize(),i)s[4].setComponents(l,p,u,v).normalize(),s[5].setComponents(c-l,A-p,f-u,E-v).normalize();else if(s[4].setComponents(c-l,A-p,f-u,E-v).normalize(),e===cn)s[5].setComponents(c+l,A+p,f+u,E+v).normalize();else if(e===Js)s[5].setComponents(l,p,u,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(t){Li.center.set(0,0,0);let e=D0.distanceTo(t.center);return Li.radius=.7071067811865476+e,Li.applyMatrix4(t.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(sa.x=s.normal.x>0?t.max.x:t.min.x,sa.y=s.normal.y>0?t.max.y:t.min.y,sa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(sa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},eu=new jt,Ea=class n{constructor(){this.coordinateSystem=cn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];eu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ui),i[s].setFromProjectionMatrix(eu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ui),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Ta=class extends ti{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Pa=new k,Ca=new k,nu=new jt,Hs=new gi,ra=new Fn,Gl=new k,iu=new k,Da=class extends Qe{constructor(t=new Ge,e=new Ta){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Pa.fromBufferAttribute(e,s-1),Ca.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Pa.distanceTo(Ca);t.setAttribute("lineDistance",new he(i,1))}else Dt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ra.copy(i.boundingSphere),ra.applyMatrix4(s),ra.radius+=r,t.ray.intersectsSphere(ra)===!1)return;nu.copy(s).invert(),Hs.copy(t.ray).applyMatrix4(nu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,p=i.attributes.position;if(h!==null){let A=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=A,u=g-1;_<u;_+=c){let f=h.getX(_),x=h.getX(_+1),M=aa(this,t,Hs,l,f,x,_);M&&e.push(M)}if(this.isLineLoop){let _=h.getX(g-1),u=h.getX(A),f=aa(this,t,Hs,l,_,u,g-1);f&&e.push(f)}}else{let A=Math.max(0,a.start),g=Math.min(p.count,a.start+a.count);for(let _=A,u=g-1;_<u;_+=c){let f=aa(this,t,Hs,l,_,_+1,_);f&&e.push(f)}if(this.isLineLoop){let _=aa(this,t,Hs,l,g-1,A,g-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function aa(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(Pa.fromBufferAttribute(o,s),Ca.fromBufferAttribute(o,r),e.distanceSqToSegment(Pa,Ca,Gl,iu)>i)return;Gl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Gl);if(!(c<t.near||c>t.far))return{distance:c,point:iu.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var su=new k,ru=new k,Zl=class extends Da{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)su.fromBufferAttribute(e,s),ru.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+su.distanceTo(ru);t.setAttribute("lineDistance",new he(i,1))}else Dt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ra=class extends ti{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},au=new jt,Jl=new gi,oa=new Fn,la=new k,$l=class extends Qe{constructor(t=new Ge,e=new Ra){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),oa.copy(i.boundingSphere),oa.applyMatrix4(s),oa.radius+=r,t.ray.intersectsSphere(oa)===!1)return;au.copy(s).invert(),Jl.copy(t.ray).applyMatrix4(au);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let p=Math.max(0,a.start),A=Math.min(c.count,a.start+a.count);for(let g=p,_=A;g<_;g++){let u=c.getX(g);la.fromBufferAttribute(d,u),ou(la,u,l,s,t,e,this)}}else{let p=Math.max(0,a.start),A=Math.min(d.count,a.start+a.count);for(let g=p,_=A;g<_;g++)la.fromBufferAttribute(d,g),ou(la,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ou(n,t,e,i,s,r,a){let o=Jl.distanceSqToPoint(n);if(o<e){let l=new k;Jl.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var sr=class extends Ye{constructor(t=[],e=Hi,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Kl=class extends Ye{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ei=class extends Ye{constructor(t,e,i=En,s,r,a,o=Ce,l=Ce,c,h=jn,d=1){if(h!==jn&&h!==ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:d};super(p,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new gs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},rr=class extends ei{constructor(t,e=En,i=Hi,s,r,a=Ce,o=Ce,l,c=jn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ar=class extends Ye{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Fi=class n extends Ge{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],p=0,A=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(d,2));function g(_,u,f,x,M,v,E,y,m,S,C){let P=v/m,D=E/S,N=v/2,G=E/2,R=y/2,L=m+1,F=S+1,O=0,Q=0,z=new k;for(let V=0;V<F;V++){let Z=V*D-G;for(let rt=0;rt<L;rt++){let dt=rt*P-N;z[_]=dt*x,z[u]=Z*M,z[f]=R,c.push(z.x,z.y,z.z),z[_]=0,z[u]=0,z[f]=y>0?1:-1,h.push(z.x,z.y,z.z),d.push(rt/m),d.push(1-V/S),O+=1}}for(let V=0;V<S;V++)for(let Z=0;Z<m;Z++){let rt=p+Z+L*V,dt=p+Z+L*(V+1),X=p+(Z+1)+L*(V+1),et=p+(Z+1)+L*V;l.push(rt,dt,et),l.push(dt,X,et),Q+=6}o.addGroup(A,Q,C),A+=Q,p+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ia=class n extends Ge{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new he(r,3)),this.setAttribute("normal",new he(r.slice(),3)),this.setAttribute("uv",new he(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let M=new k,v=new k,E=new k;for(let y=0;y<e.length;y+=3)A(e[y+0],M),A(e[y+1],v),A(e[y+2],E),l(M,v,E,x)}function l(x,M,v,E){let y=E+1,m=[];for(let S=0;S<=y;S++){m[S]=[];let C=x.clone().lerp(v,S/y),P=M.clone().lerp(v,S/y),D=y-S;for(let N=0;N<=D;N++)N===0&&S===y?m[S][N]=C:m[S][N]=C.clone().lerp(P,N/D)}for(let S=0;S<y;S++)for(let C=0;C<2*(y-S)-1;C++){let P=Math.floor(C/2);C%2===0?(p(m[S][P+1]),p(m[S+1][P]),p(m[S][P])):(p(m[S][P+1]),p(m[S+1][P+1]),p(m[S+1][P]))}}function c(x){let M=new k;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(x),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let x=new k;for(let M=0;M<r.length;M+=3){x.x=r[M+0],x.y=r[M+1],x.z=r[M+2];let v=u(x)/2/Math.PI+.5,E=f(x)/Math.PI+.5;a.push(v,1-E)}g(),d()}function d(){for(let x=0;x<a.length;x+=6){let M=a[x+0],v=a[x+2],E=a[x+4],y=Math.max(M,v,E),m=Math.min(M,v,E);y>.9&&m<.1&&(M<.2&&(a[x+0]+=1),v<.2&&(a[x+2]+=1),E<.2&&(a[x+4]+=1))}}function p(x){r.push(x.x,x.y,x.z)}function A(x,M){let v=x*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function g(){let x=new k,M=new k,v=new k,E=new k,y=new Xt,m=new Xt,S=new Xt;for(let C=0,P=0;C<r.length;C+=9,P+=6){x.set(r[C+0],r[C+1],r[C+2]),M.set(r[C+3],r[C+4],r[C+5]),v.set(r[C+6],r[C+7],r[C+8]),y.set(a[P+0],a[P+1]),m.set(a[P+2],a[P+3]),S.set(a[P+4],a[P+5]),E.copy(x).add(M).add(v).divideScalar(3);let D=u(E);_(y,P+0,x,D),_(m,P+2,M,D),_(S,P+4,v,D)}}function _(x,M,v,E){E<0&&x.x===1&&(a[M]=x.x-1),v.x===0&&v.z===0&&(a[M]=E/2/Math.PI+.5)}function u(x){return Math.atan2(x.z,-x.x)}function f(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var jl=class n extends Ia{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var zi=class n extends Ge{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,p=e/l,A=[],g=[],_=[],u=[];for(let f=0;f<h;f++){let x=f*p-a;for(let M=0;M<c;M++){let v=M*d-r;g.push(v,-x,0),_.push(0,0,1),u.push(M/o),u.push(1-f/l)}}for(let f=0;f<l;f++)for(let x=0;x<o;x++){let M=x+c*f,v=x+c*(f+1),E=x+1+c*(f+1),y=x+1+c*f;A.push(M,v,y),A.push(v,E,y)}this.setIndex(A),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(_,3)),this.setAttribute("uv",new he(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var or=class n extends Ge{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new k,p=new k,A=[],g=[],_=[],u=[];for(let f=0;f<=i;f++){let x=[],M=f/i,v=a+M*o,E=t*Math.cos(v),y=Math.sqrt(t*t-E*E),m=0;f===0&&a===0?m=.5/e:f===i&&l===Math.PI&&(m=-.5/e);for(let S=0;S<=e;S++){let C=S/e,P=s+C*r;d.x=-y*Math.cos(P),d.y=E,d.z=y*Math.sin(P),g.push(d.x,d.y,d.z),p.copy(d).normalize(),_.push(p.x,p.y,p.z),u.push(C+m,1-M),x.push(c++)}h.push(x)}for(let f=0;f<i;f++)for(let x=0;x<e;x++){let M=h[f][x+1],v=h[f][x],E=h[f+1][x],y=h[f+1][x+1];(f!==0||a>0)&&A.push(M,v,y),(f!==i-1||l<Math.PI)&&A.push(v,E,y)}this.setIndex(A),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(_,3)),this.setAttribute("uv",new he(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var tc=class n extends Ge{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],d=[],p=new k,A=new k,g=new k;for(let _=0;_<=i;_++){let u=a+_/i*o;for(let f=0;f<=s;f++){let x=f/s*r;A.x=(t+e*Math.cos(u))*Math.cos(x),A.y=(t+e*Math.cos(u))*Math.sin(x),A.z=e*Math.sin(u),c.push(A.x,A.y,A.z),p.x=t*Math.cos(x),p.y=t*Math.sin(x),g.subVectors(A,p).normalize(),h.push(g.x,g.y,g.z),d.push(f/s),d.push(_/i)}}for(let _=1;_<=i;_++)for(let u=1;u<=s;u++){let f=(s+1)*_+u-1,x=(s+1)*(_-1)+u-1,M=(s+1)*(_-1)+u,v=(s+1)*_+u;l.push(f,x,v),l.push(x,M,v)}this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Xi(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(lu(s))s.isRenderTargetTexture?(Dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(lu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function He(n){let t={};for(let e=0;e<n.length;e++){let i=Xi(n[e]);for(let s in i)t[s]=i[s]}return t}function lu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function R0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Bc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Vt.workingColorSpace}var ju={clone:Xi,merge:He},I0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,L0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,un=class extends ti{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=I0,this.fragmentShader=L0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xi(t.uniforms),this.uniformsGroups=R0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Wt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Xt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new k().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ue().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Lt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new jt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},La=class extends un{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ba=class extends ti{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Na=class extends ti{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function hs(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function ca(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var xi=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Oa=class extends xi{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hl,endingEnd:Hl}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Wl:r=t,o=2*e-i;break;case Xl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Wl:a=t,l=2*i-e;break;case Xl:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,A=this._weightNext,g=(i-e)/(s-e),_=g*g,u=_*g,f=-p*u+2*p*_-p*g,x=(1+p)*u+(-1.5-2*p)*_+(-.5+p)*g+1,M=(-1-A)*u+(1.5+A)*_+.5*g,v=A*u-A*_;for(let E=0;E!==o;++E)r[E]=f*a[h+E]+x*a[c+E]+M*a[l+E]+v*a[d+E];return r}},Ua=class extends xi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),d=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*d+a[l+p]*h;return r}},Fa=class extends xi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},za=class extends xi{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(i-e)/(s-e),_=1-g;for(let u=0;u!==o;++u)r[u]=a[c+u]*_+a[l+u]*g;return r}let p=o*2,A=t-1;for(let g=0;g!==o;++g){let _=a[c+g],u=a[l+g],f=A*p+g*2,x=d[f],M=d[f+1],v=t*p+g*2,E=h[v],y=h[v+1],m=N0(i,e,x,E,s);r[g]=td(m,_,M,y,u)}return r}};function td(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function B0(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function N0(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=td(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=B0(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var nn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=hs(e,this.TimeBufferType),this.values=hs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:hs(t.times,Array),values:hs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),ca(t.settings)&&(i.settings={inTangents:hs(t.settings.inTangents,Array),outTangents:hs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ua(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Oa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new za(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case qs:e=this.InterpolantFactoryMethodDiscrete;break;case Ma:e=this.InterpolantFactoryMethodLinear;break;case da:e=this.InterpolantFactoryMethodSmooth;break;case Vl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Dt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qs;case this.InterpolantFactoryMethodLinear:return Ma;case this.InterpolantFactoryMethodSmooth:return da;case this.InterpolantFactoryMethodBezier:return Vl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;ca(this.settings)&&(cu(this.settings.inTangents,t),cu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;ca(this.settings)&&(hu(this.settings.inTangents,t),hu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(It("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(It("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){It("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){It("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Jf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){It("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===da,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,p=d-i,A=d+i;for(let g=0;g!==i;++g){let _=e[d+g];if(_!==e[p+g]||_!==e[A+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,p=a*i;for(let A=0;A!==i;++A)e[p+A]=e[d+A]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,ca(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function cu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function hu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}nn.prototype.ValueTypeName="";nn.prototype.TimeBufferType=Float32Array;nn.prototype.ValueBufferType=Float32Array;nn.prototype.DefaultInterpolation=Ma;var _i=class extends nn{constructor(t,e,i){super(t,e,i)}};_i.prototype.ValueTypeName="bool";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=qs;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends nn{constructor(t,e,i,s){super(t,e,i,s)}};ka.prototype.ValueTypeName="color";var Ga=class extends nn{constructor(t,e,i,s){super(t,e,i,s)}};Ga.prototype.ValueTypeName="number";var Va=class extends xi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)fe.slerpFlat(r,0,a,c-o,a,c,l);return r}},lr=class extends nn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Va(this.times,this.values,this.getValueSize(),t)}};lr.prototype.ValueTypeName="quaternion";lr.prototype.InterpolantFactoryMethodSmooth=void 0;var vi=class extends nn{constructor(t,e,i){super(t,e,i)}};vi.prototype.ValueTypeName="string";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=qs;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends nn{constructor(t,e,i,s){super(t,e,i,s)}};Ha.prototype.ValueTypeName="vector";var Wa=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=c.length;d<p;d+=2){let A=c[d],g=c[d+1];if(A.global&&(A.lastIndex=0),A.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ed=new Wa,Xa=class{constructor(t){this.manager=t!==void 0?t:ed,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Xa.DEFAULT_MATERIAL_NAME="__DEFAULT";var ha=new k,ua=new fe,Bn=new k,ki=class extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ha,ua,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,ua,Bn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(ha,ua,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,ua,Bn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ai=new k,uu=new Xt,du=new Xt,tn=class extends ki{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ms*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Xs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ms*2*Math.atan(Math.tan(Xs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z)}getViewSize(t,e){return this.getViewBounds(t,uu,du),e.subVectors(du,uu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Xs*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ya=class extends ki{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ec=class extends Ge{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var us=-90,ds=1,_s=class extends Qe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(us,ds,t,e);s.layers=this.layers,this.add(s);let r=new tn(us,ds,t,e);r.layers=this.layers,this.add(r);let a=new tn(us,ds,t,e);a.layers=this.layers,this.add(a);let o=new tn(us,ds,t,e);o.layers=this.layers,this.add(o);let l=new tn(us,ds,t,e);l.layers=this.layers,this.add(l);let c=new tn(us,ds,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===cn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Js)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),A=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let u=!1;t.isWebGLRenderer===!0?u=t.state.buffers.depth.getReversed():u=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,p,A),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},qa=class extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Nc="\\[\\]\\.:\\/",O0=new RegExp("["+Nc+"]","g"),Oc="[^"+Nc+"]",U0="[^"+Nc.replace("\\.","")+"]",F0=/((?:WC+[\/:])*)/.source.replace("WC",Oc),z0=/(WCOD+)?/.source.replace("WCOD",U0),k0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oc),G0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oc),V0=new RegExp("^"+F0+z0+k0+G0+"$"),H0=["material","materials","bones","map"],nc=class{constructor(t,e,i){let s=i||ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ae=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(O0,"")}static parseTrackName(t){let e=V0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);H0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){It("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){It("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){It("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){It("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){It("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){It("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){It("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;It("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){It("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){It("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ae.Composite=nc;ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ae.prototype.GetterByBindingType=[ae.prototype._getValue_direct,ae.prototype._getValue_array,ae.prototype._getValue_arrayElement,ae.prototype._getValue_toArray];ae.prototype.SetterByBindingTypeAndVersioning=[[ae.prototype._setValue_direct,ae.prototype._setValue_direct_setNeedsUpdate,ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_array,ae.prototype._setValue_array_setNeedsUpdate,ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_arrayElement,ae.prototype._setValue_arrayElement_setNeedsUpdate,ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_fromArray,ae.prototype._setValue_fromArray_setNeedsUpdate,ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var t_=new Float32Array(1);var ic=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function Uc(n,t,e,i){let s=W0(i);switch(e){case Sc:return n*t;case to:return n*t/s.components*s.byteLength;case eo:return n*t/s.components*s.byteLength;case Gn:return n*t*2/s.components*s.byteLength;case no:return n*t*2/s.components*s.byteLength;case bc:return n*t*3/s.components*s.byteLength;case Pn:return n*t*4/s.components*s.byteLength;case io:return n*t*4/s.components*s.byteLength;case ur:case dr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case fr:case pr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ro:case oo:return Math.max(n,16)*Math.max(t,8)/4;case so:case ao:return Math.max(n,8)*Math.max(t,8)/2;case lo:case co:case uo:case fo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ho:case Ar:case po:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ao:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case mo:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case go:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case xo:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case _o:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case vo:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case yo:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Mo:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case So:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case bo:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case wo:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Eo:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case To:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Po:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Co:case Do:case Ro:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Io:case Lo:return Math.ceil(n/4)*Math.ceil(t/4)*8;case mr:case Bo:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function W0(n){switch(n){case sn:case _c:return{byteLength:1,components:1};case Ss:case vc:case Tn:return{byteLength:2,components:1};case Ka:case ja:return{byteLength:2,components:4};case En:case $a:case dn:return{byteLength:4,components:1};case yc:case Mc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function bd(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Y0(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,h),o.onUploadCallback();let A;if(c instanceof Float32Array)A=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)A=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?A=n.HALF_FLOAT:A=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)A=n.SHORT;else if(c instanceof Uint32Array)A=n.UNSIGNED_INT;else if(c instanceof Int32Array)A=n.INT;else if(c instanceof Int8Array)A=n.BYTE;else if(c instanceof Uint8Array)A=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)A=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:A,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,h);else{d.sort((A,g)=>A.start-g.start);let p=0;for(let A=1;A<d.length;A++){let g=d[p],_=d[A];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++p,d[p]=_)}d.length=p+1;for(let A=0,g=d.length;A<g;A++){let _=d[A];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var q0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Q0=`#ifdef USE_ALPHAHASH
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
#endif`,Z0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,J0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,K0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,j0=`#ifdef USE_AOMAP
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
#endif`,tp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ep=`#ifdef USE_BATCHING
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
#endif`,np=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ip=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ap=`#ifdef USE_IRIDESCENCE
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
#endif`,op=`#ifdef USE_BUMPMAP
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
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,pp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,mp=`#define PI 3.141592653589793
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
} // validated`,gp=`vec3 transformedNormal = objectNormal;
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
#endif`,xp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_p=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bp=`#ifdef USE_ENVMAP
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
#endif`,wp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ep=`#ifdef USE_ENVMAP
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
#endif`,Tp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pp=`#ifdef USE_ENVMAP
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
#endif`,Cp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ip=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lp=`#ifdef USE_GRADIENTMAP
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
}`,Bp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Np=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Up=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Fp=`#ifdef USE_ENVMAP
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
#endif`,zp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hp=`PhysicalMaterial material;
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
#endif`,Wp=`uniform sampler2D dfgLUT;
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
}`,Xp=`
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
#endif`,Yp=`#if defined( RE_IndirectDiffuse )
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
#endif`,qp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Zp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$p=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,eA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nA=`#if defined( USE_POINTS_UV )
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
#endif`,iA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,aA=`#if defined( USE_MORPHCOLORS )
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
#endif`,oA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lA=`#ifdef USE_MORPHTARGETS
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
#endif`,cA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,AA=`#ifdef USE_NORMALMAP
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
#endif`,mA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_A=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,MA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,SA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,EA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,TA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,PA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,CA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,DA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,RA=`float getShadowMask() {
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
}`,IA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,LA=`#ifdef USE_SKINNING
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
#endif`,BA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,NA=`#ifdef USE_SKINNING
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
#endif`,OA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,UA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,FA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kA=`#ifdef USE_TRANSMISSION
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
#endif`,GA=`#ifdef USE_TRANSMISSION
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
#endif`,VA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,HA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,WA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,YA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qA=`uniform sampler2D t2D;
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
}`,QA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ZA=`uniform float backgroundBlurriness;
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
}`,JA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$A=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,KA=`#include <common>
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
}`,jA=`#if DEPTH_PACKING == 3200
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
}`,tm=`#define DISTANCE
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
}`,em=`#define DISTANCE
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
}`,nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,im=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sm=`uniform float scale;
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
}`,rm=`uniform vec3 diffuse;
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
}`,am=`#include <common>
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
}`,om=`uniform vec3 diffuse;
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
}`,lm=`#define LAMBERT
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
}`,cm=`#define LAMBERT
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
}`,hm=`#define MATCAP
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
}`,um=`#define MATCAP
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
}`,dm=`#define NORMAL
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
}`,fm=`#define NORMAL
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
}`,pm=`#define PHONG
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
}`,Am=`#define PHONG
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
}`,mm=`#define STANDARD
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
}`,gm=`#define STANDARD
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
}`,xm=`#define TOON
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
}`,_m=`#define TOON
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
}`,vm=`uniform float size;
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
}`,ym=`uniform vec3 diffuse;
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
}`,Mm=`#include <common>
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
}`,Sm=`uniform vec3 color;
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
}`,bm=`uniform float rotation;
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
}`,wm=`uniform vec3 diffuse;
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
}`,Ft={alphahash_fragment:q0,alphahash_pars_fragment:Q0,alphamap_fragment:Z0,alphamap_pars_fragment:J0,alphatest_fragment:$0,alphatest_pars_fragment:K0,aomap_fragment:j0,aomap_pars_fragment:tp,batching_pars_vertex:ep,batching_vertex:np,begin_vertex:ip,beginnormal_vertex:sp,bsdfs:rp,iridescence_fragment:ap,bumpmap_pars_fragment:op,clipping_planes_fragment:lp,clipping_planes_pars_fragment:cp,clipping_planes_pars_vertex:hp,clipping_planes_vertex:up,color_fragment:dp,color_pars_fragment:fp,color_pars_vertex:pp,color_vertex:Ap,common:mp,defaultnormal_vertex:gp,displacementmap_pars_vertex:xp,displacementmap_vertex:_p,emissivemap_fragment:vp,emissivemap_pars_fragment:yp,colorspace_fragment:Mp,colorspace_pars_fragment:Sp,envmap_fragment:bp,envmap_common_pars_fragment:wp,envmap_pars_fragment:Ep,envmap_pars_vertex:Tp,envmap_physical_pars_fragment:Fp,envmap_vertex:Pp,fog_vertex:Cp,fog_pars_vertex:Dp,fog_fragment:Rp,fog_pars_fragment:Ip,gradientmap_pars_fragment:Lp,lightmap_pars_fragment:Bp,lights_lambert_fragment:Np,lights_lambert_pars_fragment:Op,lights_pars_begin:Up,lights_toon_fragment:zp,lights_toon_pars_fragment:kp,lights_phong_fragment:Gp,lights_phong_pars_fragment:Vp,lights_physical_fragment:Hp,lights_physical_pars_fragment:Wp,lights_fragment_begin:Xp,lights_fragment_maps:Yp,lights_fragment_end:qp,lightprobes_pars_fragment:Qp,logdepthbuf_fragment:Zp,logdepthbuf_pars_fragment:Jp,logdepthbuf_pars_vertex:$p,logdepthbuf_vertex:Kp,map_fragment:jp,map_pars_fragment:tA,map_particle_fragment:eA,map_particle_pars_fragment:nA,metalnessmap_fragment:iA,metalnessmap_pars_fragment:sA,morphinstance_vertex:rA,morphcolor_vertex:aA,morphnormal_vertex:oA,morphtarget_pars_vertex:lA,morphtarget_vertex:cA,normal_fragment_begin:hA,normal_fragment_maps:uA,normal_pars_fragment:dA,normal_pars_vertex:fA,normal_vertex:pA,normalmap_pars_fragment:AA,clearcoat_normal_fragment_begin:mA,clearcoat_normal_fragment_maps:gA,clearcoat_pars_fragment:xA,iridescence_pars_fragment:_A,opaque_fragment:vA,packing:yA,premultiplied_alpha_fragment:MA,project_vertex:SA,dithering_fragment:bA,dithering_pars_fragment:wA,roughnessmap_fragment:EA,roughnessmap_pars_fragment:TA,shadowmap_pars_fragment:PA,shadowmap_pars_vertex:CA,shadowmap_vertex:DA,shadowmask_pars_fragment:RA,skinbase_vertex:IA,skinning_pars_vertex:LA,skinning_vertex:BA,skinnormal_vertex:NA,specularmap_fragment:OA,specularmap_pars_fragment:UA,tonemapping_fragment:FA,tonemapping_pars_fragment:zA,transmission_fragment:kA,transmission_pars_fragment:GA,uv_pars_fragment:VA,uv_pars_vertex:HA,uv_vertex:WA,worldpos_vertex:XA,background_vert:YA,background_frag:qA,backgroundCube_vert:QA,backgroundCube_frag:ZA,cube_vert:JA,cube_frag:$A,depth_vert:KA,depth_frag:jA,distance_vert:tm,distance_frag:em,equirect_vert:nm,equirect_frag:im,linedashed_vert:sm,linedashed_frag:rm,meshbasic_vert:am,meshbasic_frag:om,meshlambert_vert:lm,meshlambert_frag:cm,meshmatcap_vert:hm,meshmatcap_frag:um,meshnormal_vert:dm,meshnormal_frag:fm,meshphong_vert:pm,meshphong_frag:Am,meshphysical_vert:mm,meshphysical_frag:gm,meshtoon_vert:xm,meshtoon_frag:_m,points_vert:vm,points_frag:ym,shadow_vert:Mm,shadow_frag:Sm,sprite_vert:bm,sprite_frag:wm},xt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Lt}},envmap:{envMap:{value:null},envMapRotation:{value:new Lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Lt},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0},uvTransform:{value:new Lt}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}}},Hn={basic:{uniforms:He([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Ft.meshbasic_vert,fragmentShader:Ft.meshbasic_frag},lambert:{uniforms:He([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Wt(0)},envMapIntensity:{value:1}}]),vertexShader:Ft.meshlambert_vert,fragmentShader:Ft.meshlambert_frag},phong:{uniforms:He([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ft.meshphong_vert,fragmentShader:Ft.meshphong_frag},standard:{uniforms:He([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag},toon:{uniforms:He([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Ft.meshtoon_vert,fragmentShader:Ft.meshtoon_frag},matcap:{uniforms:He([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Ft.meshmatcap_vert,fragmentShader:Ft.meshmatcap_frag},points:{uniforms:He([xt.points,xt.fog]),vertexShader:Ft.points_vert,fragmentShader:Ft.points_frag},dashed:{uniforms:He([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ft.linedashed_vert,fragmentShader:Ft.linedashed_frag},depth:{uniforms:He([xt.common,xt.displacementmap]),vertexShader:Ft.depth_vert,fragmentShader:Ft.depth_frag},normal:{uniforms:He([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Ft.meshnormal_vert,fragmentShader:Ft.meshnormal_frag},sprite:{uniforms:He([xt.sprite,xt.fog]),vertexShader:Ft.sprite_vert,fragmentShader:Ft.sprite_frag},background:{uniforms:{uvTransform:{value:new Lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ft.background_vert,fragmentShader:Ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Lt}},vertexShader:Ft.backgroundCube_vert,fragmentShader:Ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ft.cube_vert,fragmentShader:Ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ft.equirect_vert,fragmentShader:Ft.equirect_frag},distance:{uniforms:He([xt.common,xt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ft.distance_vert,fragmentShader:Ft.distance_frag},shadow:{uniforms:He([xt.lights,xt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:Ft.shadow_vert,fragmentShader:Ft.shadow_frag}};Hn.physical={uniforms:He([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Lt},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Lt},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Lt},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Lt},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Lt},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Lt}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag};var No={r:0,b:0,g:0},Em=new jt,wd=new Lt;wd.set(-1,0,0,0,1,0,0,0,1);function Tm(n,t,e,i,s,r){let a=new Wt(0),o=s===!0?0:1,l,c,h=null,d=0,p=null;function A(x){let M=x.isScene===!0?x.background:null;if(M&&M.isTexture){let v=x.backgroundBlurriness>0;M=t.get(M,v)}return M}function g(x){let M=!1,v=A(x);v===null?u(a,o):v&&v.isColor&&(u(v,1),M=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(x,M){let v=A(M);v&&v.isCubeTexture?(c===void 0&&(c=new Ze(new Fi(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:Xi(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,y,m){this.matrixWorld.copyPosition(m.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Em.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(wd),c.material.toneMapped=Vt.getTransfer(v.colorSpace)!==Zt,(h!==v||d!==v.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,p=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ze(new zi(2,2),new un({name:"BackgroundMaterial",uniforms:Xi(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Vt.getTransfer(v.colorSpace)!==Zt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,p=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function u(x,M){x.getRGB(No,Bc(n)),e.buffers.color.setClear(No.r,No.g,No.b,M,r)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,M=1){a.set(x),o=M,u(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,u(a,o)},render:g,addToRenderList:_,dispose:f}}function Pm(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,a=!1;function o(D,N,G,R,L){let F=!1,O=d(D,R,G,N);r!==O&&(r=O,c(r.object)),F=A(D,R,G,L),F&&g(D,R,G,L),L!==null&&t.update(L,n.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,v(D,N,G,R),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function d(D,N,G,R){let L=R.wireframe===!0,F=i[N.id];F===void 0&&(F={},i[N.id]=F);let O=D.isInstancedMesh===!0?D.id:0,Q=F[O];Q===void 0&&(Q={},F[O]=Q);let z=Q[G.id];z===void 0&&(z={},Q[G.id]=z);let V=z[L];return V===void 0&&(V=p(l()),z[L]=V),V}function p(D){let N=[],G=[],R=[];for(let L=0;L<e;L++)N[L]=0,G[L]=0,R[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:G,attributeDivisors:R,object:D,attributes:{},index:null}}function A(D,N,G,R){let L=r.attributes,F=N.attributes,O=0,Q=G.getAttributes();for(let z in Q)if(Q[z].location>=0){let Z=L[z],rt=F[z];if(rt===void 0&&(z==="instanceMatrix"&&D.instanceMatrix&&(rt=D.instanceMatrix),z==="instanceColor"&&D.instanceColor&&(rt=D.instanceColor)),Z===void 0||Z.attribute!==rt||rt&&Z.data!==rt.data)return!0;O++}return r.attributesNum!==O||r.index!==R}function g(D,N,G,R){let L={},F=N.attributes,O=0,Q=G.getAttributes();for(let z in Q)if(Q[z].location>=0){let Z=F[z];Z===void 0&&(z==="instanceMatrix"&&D.instanceMatrix&&(Z=D.instanceMatrix),z==="instanceColor"&&D.instanceColor&&(Z=D.instanceColor));let rt={};rt.attribute=Z,Z&&Z.data&&(rt.data=Z.data),L[z]=rt,O++}r.attributes=L,r.attributesNum=O,r.index=R}function _(){let D=r.newAttributes;for(let N=0,G=D.length;N<G;N++)D[N]=0}function u(D){f(D,0)}function f(D,N){let G=r.newAttributes,R=r.enabledAttributes,L=r.attributeDivisors;G[D]=1,R[D]===0&&(n.enableVertexAttribArray(D),R[D]=1),L[D]!==N&&(n.vertexAttribDivisor(D,N),L[D]=N)}function x(){let D=r.newAttributes,N=r.enabledAttributes;for(let G=0,R=N.length;G<R;G++)N[G]!==D[G]&&(n.disableVertexAttribArray(G),N[G]=0)}function M(D,N,G,R,L,F,O){O===!0?n.vertexAttribIPointer(D,N,G,L,F):n.vertexAttribPointer(D,N,G,R,L,F)}function v(D,N,G,R){_();let L=R.attributes,F=G.getAttributes(),O=N.defaultAttributeValues;for(let Q in F){let z=F[Q];if(z.location>=0){let V=L[Q];if(V===void 0&&(Q==="instanceMatrix"&&D.instanceMatrix&&(V=D.instanceMatrix),Q==="instanceColor"&&D.instanceColor&&(V=D.instanceColor)),V!==void 0){let Z=V.normalized,rt=V.itemSize,dt=t.get(V);if(dt===void 0)continue;let X=dt.buffer,et=dt.type,nt=dt.bytesPerElement,vt=et===n.INT||et===n.UNSIGNED_INT||V.gpuType===$a;if(V.isInterleavedBufferAttribute){let at=V.data,Et=at.isInterleavedBuffer===!0?at.stride:at.itemSize,$t=V.offset;if(at.isInstancedInterleavedBuffer||at.isInstancedBufferAttribute){for(let wt=0;wt<z.locationSize;wt++)f(z.location+wt,at.meshPerAttribute);D.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let wt=0;wt<z.locationSize;wt++)u(z.location+wt);n.bindBuffer(n.ARRAY_BUFFER,X);for(let wt=0;wt<z.locationSize;wt++)M(z.location+wt,rt/z.locationSize,et,Z,Et*nt,($t+rt/z.locationSize*wt)*nt,vt)}else{if(V.isInstancedBufferAttribute){for(let at=0;at<z.locationSize;at++)f(z.location+at,V.meshPerAttribute);D.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let at=0;at<z.locationSize;at++)u(z.location+at);n.bindBuffer(n.ARRAY_BUFFER,X);for(let at=0;at<z.locationSize;at++)M(z.location+at,rt/z.locationSize,et,Z,rt*nt,rt/z.locationSize*at*nt,vt)}}else if(O!==void 0){let Z=O[Q];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(z.location,Z);break;case 3:n.vertexAttrib3fv(z.location,Z);break;case 4:n.vertexAttrib4fv(z.location,Z);break;default:n.vertexAttrib1fv(z.location,Z)}}}}x()}function E(){C();for(let D in i){let N=i[D];for(let G in N){let R=N[G];for(let L in R){let F=R[L];for(let O in F)h(F[O].object),delete F[O];delete R[L]}}delete i[D]}}function y(D){if(i[D.id]===void 0)return;let N=i[D.id];for(let G in N){let R=N[G];for(let L in R){let F=R[L];for(let O in F)h(F[O].object),delete F[O];delete R[L]}}delete i[D.id]}function m(D){for(let N in i){let G=i[N];for(let R in G){let L=G[R];if(L[D.id]===void 0)continue;let F=L[D.id];for(let O in F)h(F[O].object),delete F[O];delete L[D.id]}}}function S(D){for(let N in i){let G=i[N],R=D.isInstancedMesh===!0?D.id:0,L=G[R];if(L!==void 0){for(let F in L){let O=L[F];for(let Q in O)h(O[Q].object),delete O[Q];delete L[F]}delete G[R],Object.keys(G).length===0&&delete i[N]}}}function C(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:y,releaseStatesOfObject:S,releaseStatesOfProgram:m,initAttributes:_,enableAttribute:u,disableUnusedAttributes:x}}function Cm(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let p=0;for(let A=0;A<h;A++)p+=c[A];e.update(p,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Dm(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==Pn&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let S=m===Tn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==sn&&m!==dn&&!S&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Dt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let A=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),u=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:d,maxTextures:A,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:u,maxAttributes:f,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:v,maxSamples:E,samples:y}}function Rm(n){let t=this,e=null,i=0,s=!1,r=!1,a=new bn,o=new Lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let A=d.length!==0||p||i!==0||s;return s=p,i=d.length,A},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){e=h(d,p,0)},this.setState=function(d,p,A){let g=d.clippingPlanes,_=d.clipIntersection,u=d.clipShadows,f=n.get(d);if(!s||g===null||g.length===0||r&&!u)r?h(null):c();else{let x=r?0:i,M=x*4,v=f.clippingState||null;l.value=v,v=h(g,p,M,A);for(let E=0;E!==M;++E)v[E]=e[E];f.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,p,A,g){let _=d!==null?d.length:0,u=null;if(_!==0){if(u=l.value,g!==!0||u===null){let f=A+_*4,x=p.matrixWorldInverse;o.getNormalMatrix(x),(u===null||u.length<f)&&(u=new Float32Array(f));for(let M=0,v=A;M!==_;++M,v+=4)a.copy(d[M]).applyMatrix4(x,o),a.normal.toArray(u,v),u[v+3]=a.constant}l.value=u,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,u}}var _r=class extends ke{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new sr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fi(5,5,5),r=new un({name:"CubemapFromEquirect",uniforms:Xi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ve,blending:Gi});r.uniforms.tEquirect.value=e;let a=new Ze(s,r),o=e.minFilter;return e.minFilter===wn&&(e.minFilter=Re),new _s(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},nd=256,Im=3,Lm=20,Ed=256,Td=16,Bm=3,Nm=new k,Om=new Wt,Uo=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new _s(1,10,null),this._boxMesh=new Ze(new Fi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Nm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,p=l.autoClearColor,A=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Om));let u=new _s(i,s,h);return u.position.copy(o),u.update(l,t),l.autoClear=d,l.autoClearColor=p,l.autoClearDepth=A,l.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(nd,Ic(t))}_fromTexture(t,e){t.mapping===Hi||t.mapping===Ms?this._setSize(t.image.length===0?nd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=id(t,!1,!1),i=Math.log2(t)-Im;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=id(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Hi||t.mapping===Ms?(this._cubemapMaterial===null&&(this._cubemapMaterial=rd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Um(),this._integrationMaterial=Fm());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Td);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Bm)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Ed*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=zm());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function id(n,t,e){return new _r(n,{minFilter:wn,generateMipmaps:t,type:Tn,colorSpace:Qs,depthBuffer:e})}function vr(n,t,e){return new un({name:n,uniforms:t,vertexShader:Ft.cube_vert,fragmentShader:e,side:Ve,blending:Gi,depthTest:!1,depthWrite:!1})}function Um(){return vr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ed}u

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
	`)}function Fm(){return vr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Td}},`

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
	`)}function zm(){return vr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Lm}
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
	`)}function sd(){return vr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function rd(){return vr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function km(n){let t=new WeakMap,e=new WeakMap,i=null;function s(p,A=!1){return p==null?null:A?a(p):r(p)}function r(p){if(p&&p.isTexture){let A=p.mapping;if(A===Qa||A===Za)if(t.has(p)){let g=t.get(p).texture;return o(g,p.mapping)}else{let g=p.image;if(g&&g.height>0){let _=new _r(g.height);return _.fromEquirectangularTexture(n,p),t.set(p,_),p.addEventListener("dispose",c),o(_.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let A=p.mapping,g=A===Qa||A===Za,_=A===Hi||A===Ms;if(g||_){let u=e.get(p),f=u!==void 0?u.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==f)return i===null&&(i=new Uo(n)),u=g?i.fromEquirectangular(p,u):i.fromCubemap(p,u),u.texture.pmremVersion=p.pmremVersion,e.set(p,u),u.texture;if(u!==void 0)return u.texture;{let x=p.image;return g&&x&&x.height>0||_&&x&&l(x)?(i===null&&(i=new Uo(n)),u=g?i.fromEquirectangular(p):i.fromCubemap(p),u.texture.pmremVersion=p.pmremVersion,e.set(p,u),p.addEventListener("dispose",h),u.texture):null}}}return p}function o(p,A){return A===Qa?p.mapping=Hi:A===Za&&(p.mapping=Ms),p}function l(p){let A=0,g=6;for(let _=0;_<g;_++)p[_]!==void 0&&A++;return A===g}function c(p){let A=p.target;A.removeEventListener("dispose",c);let g=t.get(A);g!==void 0&&(t.delete(A),g.dispose())}function h(p){let A=p.target;A.removeEventListener("dispose",h);let g=e.get(A);g!==void 0&&(e.delete(A),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Gm(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ws("WebGLRenderer: "+i+" extension not supported."),s}}}function Vm(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let u in g.attributes)t.remove(g.attributes[u]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let u in _)t.update(_[u],n.ARRAY_BUFFER)}function d(g){let _=g.index,u=g.attributes.position,f=0;if(u===void 0)return;let x=_!==null?_.array.length:u.array.length/3-1,M=u.count>=65535?nr:er,v=new M(Math.ceil(x/3)*6,1),E=v.array;if(_!==null){let m=_.array;f=_.version;for(let S=0,C=0;S<x;S+=3){let P=m[S+0],D=m[S+1],N=m[S+2];E[C++]=P,E[C++]=D,E[C++]=D,E[C++]=N,E[C++]=N,E[C++]=P}}else{f=u.version;for(let m=0,S=0;m<x;m+=3){let C=m+0,P=m+1,D=m+2;E[S++]=C,E[S++]=P,E[S++]=P,E[S++]=D,E[S++]=D,E[S++]=C}}v.version=f;let y=r.get(g);y&&t.remove(y),r.set(g,v)}function p(g){let _=r.get(g);if(_){let u=g.index;u!==null&&_.version<u.version&&d(g)}else d(g);return r.get(g)}function A(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:p,dispose:A}}function Hm(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){n.drawElements(i,p,r,d*a),e.update(p,i,1)}function c(d,p,A){A!==0&&(n.drawElementsInstanced(i,p,r,d*a,A),e.update(p,i,A))}function h(d,p,A){if(A===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,A);let _=0;for(let u=0;u<A;u++)_+=p[u];e.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Wm(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:It("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Xm(n,t,e){let i=new WeakMap,s=new ue;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,p=i.get(o);if(p===void 0||p.count!==d){let C=function(){m.dispose(),i.delete(o),o.removeEventListener("dispose",C)};p!==void 0&&p.texture.dispose();let A=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],M=0;A===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let v=o.attributes.position.count*M,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let y=new Float32Array(v*E*4*d),m=new Ks(y,v,E,d);m.type=dn,m.needsUpdate=!0;let S=M*4;for(let P=0;P<d;P++){let D=u[P],N=f[P],G=x[P],R=v*E*4*P;for(let L=0;L<D.count;L++){let F=L*S;A===!0&&(s.fromBufferAttribute(D,L),y[R+F+0]=s.x,y[R+F+1]=s.y,y[R+F+2]=s.z,y[R+F+3]=0),g===!0&&(s.fromBufferAttribute(N,L),y[R+F+4]=s.x,y[R+F+5]=s.y,y[R+F+6]=s.z,y[R+F+7]=0),_===!0&&(s.fromBufferAttribute(G,L),y[R+F+8]=s.x,y[R+F+9]=s.y,y[R+F+10]=s.z,y[R+F+11]=G.itemSize===4?s.w:1)}}p={count:d,texture:m,size:new Xt(v,E)},i.set(o,p),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let A=0;for(let _=0;_<c.length;_++)A+=c[_];let g=o.morphTargetsRelative?1:1-A;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function Ym(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,p=t.get(c,d);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let A=c.skeleton;r.get(A)!==h&&(A.update(),r.set(A,h))}return p}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var qm={[uc]:"LINEAR_TONE_MAPPING",[dc]:"REINHARD_TONE_MAPPING",[fc]:"CINEON_TONE_MAPPING",[pc]:"ACES_FILMIC_TONE_MAPPING",[mc]:"AGX_TONE_MAPPING",[gc]:"NEUTRAL_TONE_MAPPING",[Ac]:"CUSTOM_TONE_MAPPING"};function Qm(n,t,e,i,s,r){let a=new ke(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ge;h.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new he([0,2,0,0,2,0],2));let d=new La({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Ze(h,d),A=new Ya(-1,1,1,-1,0,1),g=null,_=null,u=!1,f,x=null,M=[],v=!1;this.setSize=function(E,y){a.setSize(E,y),o!==null&&o.setSize(E,y),l!==null&&l.setSize(E,y);for(let m=0;m<M.length;m++){let S=M[m];S.setSize&&S.setSize(E,y)}},this.setEffects=function(E){M=E,v=M.length>0&&M[0].isRenderPass===!0;let y=a.width,m=a.height;M.length>0&&o===null&&(o=new ke(y,m,{type:Tn,depthBuffer:!1,stencilBuffer:!1}),l=new ke(y,m,{type:Tn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&M.some(C=>C.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new ei(y,m),r===!0&&(c.format=ni,c.type=Wi)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let C=0;C<M.length;C++){let P=M[C];P.setSize&&P.setSize(y,m),S&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(E,y){if(u||E.toneMapping===kn&&M.length===0)return!1;if(x=y,y!==null){let m=y.width,S=y.height;(a.width!==m||a.height!==S)&&this.setSize(m,S)}return v===!1&&E.setRenderTarget(a),f=E.toneMapping,E.toneMapping=kn,!0},this.hasRenderPass=function(){return v},this.end=function(E,y){E.toneMapping=f,u=!0;let m=a,S=o;for(let C=0;C<M.length;C++){let P=M[C];P.enabled!==!1&&(P.render(E,S,m,y),P.needsSwap!==!1&&(m=S,S=S===o?l:o))}if(g!==E.outputColorSpace||_!==E.toneMapping){g=E.outputColorSpace,_=E.toneMapping,d.defines={},Vt.getTransfer(g)===Zt&&(d.defines.SRGB_TRANSFER="");let C=qm[_];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=m.texture,E.setRenderTarget(x),E.render(p,A),x=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Pd=new Ye,Cd=new ei(1,1),Dd=new rr(1),Rd=new Ks,Id=new js,Ld=new sr,ad=[],od=[],ld=new Float32Array(16),cd=new Float32Array(9),hd=new Float32Array(4);function Es(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=ad[s];if(r===void 0&&(r=new Float32Array(s),ad[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function xe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function _e(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Fo(n,t){let e=od[t];e===void 0&&(e=new Int32Array(t),od[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Zm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Jm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;n.uniform2fv(this.addr,t),_e(e,t)}}function $m(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xe(e,t))return;n.uniform3fv(this.addr,t),_e(e,t)}}function Km(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;n.uniform4fv(this.addr,t),_e(e,t)}}function jm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(xe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),_e(e,t)}else{if(xe(e,i))return;hd.set(i),n.uniformMatrix2fv(this.addr,!1,hd),_e(e,i)}}function tg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(xe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),_e(e,t)}else{if(xe(e,i))return;cd.set(i),n.uniformMatrix3fv(this.addr,!1,cd),_e(e,i)}}function eg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(xe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),_e(e,t)}else{if(xe(e,i))return;ld.set(i),n.uniformMatrix4fv(this.addr,!1,ld),_e(e,i)}}function ng(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function ig(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;n.uniform2iv(this.addr,t),_e(e,t)}}function sg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;n.uniform3iv(this.addr,t),_e(e,t)}}function rg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;n.uniform4iv(this.addr,t),_e(e,t)}}function ag(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function og(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;n.uniform2uiv(this.addr,t),_e(e,t)}}function lg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;n.uniform3uiv(this.addr,t),_e(e,t)}}function cg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;n.uniform4uiv(this.addr,t),_e(e,t)}}function zo(n){return n.version===0&&(n.compareFunction=Pc,n.needsUpdate=!0),n}function hg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=zo(Cd):r=Pd,e.setTexture2D(t||r,s)}function ug(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Id,s)}function dg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=zo(Dd):r=Ld,e.setTextureCube(t||r,s)}function fg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Rd,s)}function pg(n){switch(n){case 5126:return Zm;case 35664:return Jm;case 35665:return $m;case 35666:return Km;case 35674:return jm;case 35675:return tg;case 35676:return eg;case 5124:case 35670:return ng;case 35667:case 35671:return ig;case 35668:case 35672:return sg;case 35669:case 35673:return rg;case 5125:return ag;case 36294:return og;case 36295:return lg;case 36296:return cg;case 35678:case 36198:case 36298:case 36306:case 35682:return hg;case 35679:case 36299:case 36307:return ug;case 35680:case 36300:case 36308:case 36293:return dg;case 36289:case 36303:case 36311:case 36292:return fg}}function Ag(n,t){n.uniform1fv(this.addr,t)}function mg(n,t){let e=Es(t,this.size,2);n.uniform2fv(this.addr,e)}function gg(n,t){let e=Es(t,this.size,3);n.uniform3fv(this.addr,e)}function xg(n,t){let e=Es(t,this.size,4);n.uniform4fv(this.addr,e)}function _g(n,t){let e=Es(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function vg(n,t){let e=Es(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function yg(n,t){let e=Es(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Mg(n,t){n.uniform1iv(this.addr,t)}function Sg(n,t){n.uniform2iv(this.addr,t)}function bg(n,t){n.uniform3iv(this.addr,t)}function wg(n,t){n.uniform4iv(this.addr,t)}function Eg(n,t){n.uniform1uiv(this.addr,t)}function Tg(n,t){n.uniform2uiv(this.addr,t)}function Pg(n,t){n.uniform3uiv(this.addr,t)}function Cg(n,t){n.uniform4uiv(this.addr,t)}function Dg(n,t,e){let i=this.cache,s=t.length,r=Fo(e,s);xe(i,r)||(n.uniform1iv(this.addr,r),_e(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=zo(Cd):a=Pd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Rg(n,t,e){let i=this.cache,s=t.length,r=Fo(e,s);xe(i,r)||(n.uniform1iv(this.addr,r),_e(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Id,r[a])}function Ig(n,t,e){let i=this.cache,s=t.length,r=Fo(e,s);xe(i,r)||(n.uniform1iv(this.addr,r),_e(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=zo(Dd):a=Ld;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Lg(n,t,e){let i=this.cache,s=t.length,r=Fo(e,s);xe(i,r)||(n.uniform1iv(this.addr,r),_e(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Rd,r[a])}function Bg(n){switch(n){case 5126:return Ag;case 35664:return mg;case 35665:return gg;case 35666:return xg;case 35674:return _g;case 35675:return vg;case 35676:return yg;case 5124:case 35670:return Mg;case 35667:case 35671:return Sg;case 35668:case 35672:return bg;case 35669:case 35673:return wg;case 5125:return Eg;case 36294:return Tg;case 36295:return Pg;case 36296:return Cg;case 35678:case 36198:case 36298:case 36306:case 35682:return Dg;case 35679:case 36299:case 36307:return Rg;case 35680:case 36300:case 36308:case 36293:return Ig;case 36289:case 36303:case 36311:case 36292:return Lg}}var kc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=pg(e.type)}},Gc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Bg(e.type)}},Vc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Fc=/(\w+)(\])?(\[|\.)?/g;function ud(n,t){n.seq.push(t),n.map[t.id]=t}function Ng(n,t,e){let i=n.name,s=i.length;for(Fc.lastIndex=0;;){let r=Fc.exec(i),a=Fc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ud(e,c===void 0?new kc(o,n,t):new Gc(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new Vc(o),ud(e,d)),e=d}}}var ws=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Ng(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function dd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Og=37297,Ug=0;function Fg(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var fd=new Lt;function zg(n){Vt._getMatrix(fd,Vt.workingColorSpace,n);let t=`mat3( ${fd.elements.map(e=>e.toFixed(4))} )`;switch(Vt.getTransfer(n)){case Zs:return[t,"LinearTransferOETF"];case Zt:return[t,"sRGBTransferOETF"];default:return Dt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function pd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Fg(n.getShaderSource(t),o)}else return r}function kg(n,t){let e=zg(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Gg={[uc]:"Linear",[dc]:"Reinhard",[fc]:"Cineon",[pc]:"ACESFilmic",[mc]:"AgX",[gc]:"Neutral",[Ac]:"Custom"};function Vg(n,t){let e=Gg[t];return e===void 0?(Dt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Oo=new k;function Hg(){Vt.getLuminanceCoefficients(Oo);let n=Oo.x.toFixed(4),t=Oo.y.toFixed(4),e=Oo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xr).join(`
`)}function Xg(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Yg(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function xr(n){return n!==""}function Ad(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function md(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var qg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hc(n){return n.replace(qg,Qg)}function Qg(n,t){let e=Ft[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Hc(e)}var Zg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gd(n){return n.replace(Zg,Jg)}function Jg(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var $g={[cr]:"SHADOWMAP_TYPE_PCF",[vs]:"SHADOWMAP_TYPE_VSM"};function Kg(n){return $g[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var jg={[Ms]:"ENVMAP_MODE_REFRACTION"};function t1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":jg[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var e1={[hc]:"ENVMAP_BLENDING_MULTIPLY",[Bu]:"ENVMAP_BLENDING_MIX",[Nu]:"ENVMAP_BLENDING_ADD"};function n1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":e1[n.combine]||"ENVMAP_BLENDING_NONE"}function i1(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Kg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=t1(e),d=n1(e),p=Wg(e),A=Xg(r),g=s.createProgram(),_,u,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A].filter(xr).join(`
`),_.length>0&&(_+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A].filter(xr).join(`
`),u.length>0&&(u+=`
`)):(_=[xd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xr).join(`
`),u=[xd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==kn?"#define TONE_MAPPING":"",e.toneMapping!==kn?Ft.tonemapping_pars_fragment:"",e.toneMapping!==kn?Vg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ft.colorspace_pars_fragment,kg("linearToOutputTexel",e.outputColorSpace),Hg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xr).join(`
`)),a=Hc(a),a=Ad(a,e),a=md(a,e),o=Hc(o),o=Ad(o,e),o=md(o,e),a=gd(a),o=gd(o),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,_=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,u=["#define varying in",e.glslVersion===Cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let x=f+_+a,M=f+u+o,v=dd(s,s.VERTEX_SHADER,x),E=dd(s,s.FRAGMENT_SHADER,M);s.attachShader(g,v),s.attachShader(g,E),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function y(P){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",N=s.getShaderInfoLog(v)||"",G=s.getShaderInfoLog(E)||"",R=D.trim(),L=N.trim(),F=G.trim(),O=!0,Q=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,v,E);else{let z=pd(s,v,"vertex"),V=pd(s,E,"fragment");It("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+R+`
`+z+`
`+V)}else R!==""?Dt("WebGLProgram: Program Info Log:",R):(L===""||F==="")&&(Q=!1);Q&&(P.diagnostics={runnable:O,programLog:R,vertexShader:{log:L,prefix:_},fragmentShader:{log:F,prefix:u}})}s.deleteShader(v),s.deleteShader(E),m=new ws(s,g),S=Yg(s,g)}let m;this.getUniforms=function(){return m===void 0&&y(this),m};let S;this.getAttributes=function(){return S===void 0&&y(this),S};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(g,Og)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ug++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=E,this}var s1=0,Wc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Xc(t),e.set(t,i)),i}},Xc=class{constructor(t){this.id=s1++,this.code=t,this.usedTimes=0}};function r1(n){return n===Gn||n===Ar||n===mr}function a1(n,t,e,i,s,r){let a=new tr,o=new Wc,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(m){return l.add(m),m===0?"uv":`uv${m}`}function g(m,S,C,P,D,N){let G=P.fog,R=D.geometry,L=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?P.environment:null,F=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,O=t.get(m.envMap||L,F),Q=p[m.type],z=i.precision;m.precision!==null&&(z=i.getMaxPrecision(m.precision),z!==m.precision&&Dt("WebGLProgram.getParameters:",m.precision,"not supported, using",z,"instead."));let V=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,Z=V!==void 0?V.length:0,rt=0;R.morphAttributes.position!==void 0&&(rt=1),R.morphAttributes.normal!==void 0&&(rt=2),R.morphAttributes.color!==void 0&&(rt=3);let dt,X,et,nt;if(Q){let gt=Hn[Q];dt=gt.vertexShader,X=gt.fragmentShader}else{dt=m.vertexShader,X=m.fragmentShader;let gt=o.getVertexShaderStage(m),Jt=o.getFragmentShaderStage(m);o.update(m,gt,Jt),et=gt.id,nt=Jt.id}let vt=n.getRenderTarget(),at=n.state.buffers.depth.getReversed(),Et=D.isInstancedMesh===!0,$t=D.isBatchedMesh===!0,wt=!!m.map,zt=!!m.matcap,qt=!!O,Ot=qt&&O.isPMREMTexture===!0,pe=!!m.aoMap,le=!!m.lightMap,be=!!m.bumpMap&&m.wireframe===!1,ee=!!m.normalMap,Je=!!m.displacementMap,Ae=!!m.emissiveMap,We=!!m.metalnessMap,we=!!m.roughnessMap,Be=m.anisotropy>0,U=m.clearcoat>0,Ne=m.diffuseRoughness>0,Kt=m.dispersion>0,ne=m.retroreflectivity>0,pt=m.iridescence>0,de=m.sheen>0,Pt=m.transmission>0,Rt=Be&&!!m.anisotropyMap,T=U&&!!m.clearcoatMap,b=U&&!!m.clearcoatNormalMap,W=U&&!!m.clearcoatRoughnessMap,it=Ne&&!!m.diffuseRoughnessMap,tt=pt&&!!m.iridescenceMap,lt=pt&&!!m.iridescenceThicknessMap,At=de&&!!m.sheenColorMap,$=de&&!!m.sheenRoughnessMap,K=!!m.specularMap,ht=!!m.specularColorMap,I=!!m.specularIntensityMap,j=Pt&&!!m.transmissionMap,J=Pt&&!!m.thicknessMap,ut=!!m.gradientMap,ot=!!m.alphaMap,ct=m.alphaTest>0,Tt=!!m.alphaHash,Ut=!!m.extensions,st=kn;m.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(st=n.toneMapping);let Ct=Ot?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Nt={shaderID:Q,shaderType:m.type,shaderName:m.name,vertexShader:dt,fragmentShader:X,defines:m.defines,customVertexShaderID:et,customFragmentShaderID:nt,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:z,batching:$t,batchingColor:$t&&D._colorsTexture!==null,instancing:Et,instancingColor:Et&&D.instanceColor!==null,instancingMorph:Et&&D.morphTexture!==null,outputColorSpace:vt===null?n.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:Vt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:wt,matcap:zt,envMap:qt,envMapMode:qt&&O.mapping,envMapPMREM:Ot,envMapMaxLod:Ot?Ct.length-1:null,envMapSize:Ot?Ct[0].width:null,aoMap:pe,lightMap:le,bumpMap:be,normalMap:ee,displacementMap:Je,emissiveMap:Ae,normalMapObjectSpace:ee&&m.normalMapType===Fu,normalMapTangentSpace:ee&&m.normalMapType===wc,packedNormalMap:ee&&m.normalMapType===wc&&r1(m.normalMap.format),metalnessMap:We,roughnessMap:we,anisotropy:Be,anisotropyMap:Rt,clearcoat:U,clearcoatMap:T,clearcoatNormalMap:b,clearcoatRoughnessMap:W,diffuseRoughness:Ne,diffuseRoughnessMap:it,dispersion:Kt,retroreflection:ne,iridescence:pt,iridescenceMap:tt,iridescenceThicknessMap:lt,sheen:de,sheenColorMap:At,sheenRoughnessMap:$,specularMap:K,specularColorMap:ht,specularIntensityMap:I,transmission:Pt,transmissionMap:j,thicknessMap:J,gradientMap:ut,opaque:m.transparent===!1&&m.blending===ys&&m.alphaToCoverage===!1,alphaMap:ot,alphaTest:ct,alphaHash:Tt,combine:m.combine,mapUv:wt&&A(m.map.channel),aoMapUv:pe&&A(m.aoMap.channel),lightMapUv:le&&A(m.lightMap.channel),bumpMapUv:be&&A(m.bumpMap.channel),normalMapUv:ee&&A(m.normalMap.channel),displacementMapUv:Je&&A(m.displacementMap.channel),emissiveMapUv:Ae&&A(m.emissiveMap.channel),metalnessMapUv:We&&A(m.metalnessMap.channel),roughnessMapUv:we&&A(m.roughnessMap.channel),anisotropyMapUv:Rt&&A(m.anisotropyMap.channel),clearcoatMapUv:T&&A(m.clearcoatMap.channel),clearcoatNormalMapUv:b&&A(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&A(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&A(m.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&A(m.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&A(m.iridescenceThicknessMap.channel),sheenColorMapUv:At&&A(m.sheenColorMap.channel),sheenRoughnessMapUv:$&&A(m.sheenRoughnessMap.channel),specularMapUv:K&&A(m.specularMap.channel),specularColorMapUv:ht&&A(m.specularColorMap.channel),specularIntensityMapUv:I&&A(m.specularIntensityMap.channel),transmissionMapUv:j&&A(m.transmissionMap.channel),thicknessMapUv:J&&A(m.thicknessMap.channel),alphaMapUv:ot&&A(m.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(ee||Be),vertexNormals:!!R.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!R.attributes.uv&&(wt||ot),fog:!!G,useFog:m.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||R.attributes.normal===void 0&&ee===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:at,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:rt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:N.filter(gt=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:st,decodeVideoTexture:wt&&m.map.isVideoTexture===!0&&Vt.getTransfer(m.map.colorSpace)===Zt,decodeVideoTextureEmissive:Ae&&m.emissiveMap.isVideoTexture===!0&&Vt.getTransfer(m.emissiveMap.colorSpace)===Zt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===zn,flipSided:m.side===Ve,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Ut&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&m.extensions.multiDraw===!0||$t)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function _(m){let S=[];if(m.shaderID?S.push(m.shaderID):(S.push(m.customVertexShaderID),S.push(m.customFragmentShaderID)),m.defines!==void 0)for(let C in m.defines)S.push(C),S.push(m.defines[C]);return m.isRawShaderMaterial===!1&&(u(S,m),f(S,m),S.push(n.outputColorSpace)),S.push(m.customProgramCacheKey),S.join()}function u(m,S){m.push(S.precision),m.push(S.outputColorSpace),m.push(S.envMapMode),m.push(S.envMapPMREM),m.push(S.envMapMaxLod),m.push(S.envMapSize),m.push(S.mapUv),m.push(S.alphaMapUv),m.push(S.lightMapUv),m.push(S.aoMapUv),m.push(S.bumpMapUv),m.push(S.normalMapUv),m.push(S.displacementMapUv),m.push(S.emissiveMapUv),m.push(S.metalnessMapUv),m.push(S.roughnessMapUv),m.push(S.anisotropyMapUv),m.push(S.clearcoatMapUv),m.push(S.clearcoatNormalMapUv),m.push(S.clearcoatRoughnessMapUv),m.push(S.diffuseRoughnessMapUv),m.push(S.iridescenceMapUv),m.push(S.iridescenceThicknessMapUv),m.push(S.sheenColorMapUv),m.push(S.sheenRoughnessMapUv),m.push(S.specularMapUv),m.push(S.specularColorMapUv),m.push(S.specularIntensityMapUv),m.push(S.transmissionMapUv),m.push(S.thicknessMapUv),m.push(S.combine),m.push(S.fogExp2),m.push(S.sizeAttenuation),m.push(S.morphTargetsCount),m.push(S.numSunLights),m.push(S.numDirLights),m.push(S.numPointLights),m.push(S.numSpotLights),m.push(S.numSpotLightMaps),m.push(S.numHemiLights),m.push(S.numRectAreaLights),m.push(S.numSunLightShadows),m.push(S.numDirLightShadows),m.push(S.numPointLightShadows),m.push(S.numSpotLightShadows),m.push(S.numSpotLightShadowsWithMaps),m.push(S.numLightProbes),m.push(S.numLightProbeGrids),m.push(S.shadowMapType),m.push(S.toneMapping),m.push(S.numClippingPlanes),m.push(S.numClipIntersection),m.push(S.depthPacking)}function f(m,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function x(m){let S=p[m.type],C;if(S){let P=Hn[S];C=ju.clone(P.uniforms)}else C=m.uniforms;return C}function M(m,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new i1(n,S,m,s),c.push(C),h.set(S,C)),C}function v(m){if(--m.usedTimes===0){let S=c.indexOf(m);c[S]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function E(m){o.remove(m)}function y(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:x,acquireProgram:M,releaseProgram:v,releaseShaderCache:E,programs:c,dispose:y}}function o1(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function l1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function _d(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function vd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(p){let A=0;return p.isInstancedMesh&&(A+=2),p.isSkinnedMesh&&(A+=1),A}function o(p,A,g,_,u,f){let x=n[t];return x===void 0?(x={id:p.id,object:p,geometry:A,material:g,materialVariant:a(p),groupOrder:_,renderOrder:p.renderOrder,z:u,group:f},n[t]=x):(x.id=p.id,x.object=p,x.geometry=A,x.material=g,x.materialVariant=a(p),x.groupOrder=_,x.renderOrder=p.renderOrder,x.z=u,x.group=f),t++,x}function l(p,A,g,_,u,f,x){x.reversedDepth===!0&&(u=-u);let M=o(p,A,g,_,u,f);g.transmission>0?i.push(M):g.transparent===!0?s.push(M):e.push(M)}function c(p,A,g,_,u,f){let x=o(p,A,g,_,u,f);g.transmission>0?i.unshift(x):g.transparent===!0?s.unshift(x):e.unshift(x)}function h(p,A){e.length>1&&e.sort(p||l1),i.length>1&&i.sort(A||_d),s.length>1&&s.sort(A||_d)}function d(){for(let p=t,A=n.length;p<A;p++){let g=n[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function c1(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new vd,n.set(i,[a])):s>=r.length?(a=new vd,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function h1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new Wt};break;case"SpotLight":e={position:new k,direction:new k,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function u1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var d1=0;function f1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function p1(n){let t=new h1,e=u1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new k);let s=new k,r=new jt,a=new jt;function o(c){let h=0,d=0,p=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let A=0,g=0,_=0,u=0,f=0,x=0,M=0,v=0,E=0,y=0,m=0,S=0,C=0,P=0;c.sort(f1);for(let N=0,G=c.length;N<G;N++){let R=c[N],L=R.color,F=R.intensity,O=R.distance,Q=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Gn?Q=R.shadow.map.texture:Q=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=L.r*F,d+=L.g*F,p+=L.b*F;else if(R.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(R.sh.coefficients[z],F);P++}else if(R.isSunLight){let z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let V=R.shadow,Z=e.get(R);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[g]=Z,i.sunShadowMap[g]=Q;let rt=V.getViewportCount();for(let dt=0;dt<rt;dt++)i.sunShadowMatrix[_+dt]=V.getMatrix(dt),i.sunShadowCascade[_+dt]=V._cascadeData[dt];_+=rt,g++}i.sun[A]=z,A++}else if(R.isDirectionalLight){let z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let V=R.shadow,Z=e.get(R);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,i.directionalShadow[u]=Z,i.directionalShadowMap[u]=Q,i.directionalShadowMatrix[u]=R.shadow.matrix,E++}i.directional[u]=z,u++}else if(R.isSpotLight){let z=t.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(L).multiplyScalar(F),z.distance=O,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,i.spot[x]=z;let V=R.shadow;if(R.map&&(i.spotLightMap[S]=R.map,S++,V.updateMatrices(R),R.castShadow&&C++),i.spotLightMatrix[x]=V.matrix,R.castShadow){let Z=e.get(R);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,i.spotShadow[x]=Z,i.spotShadowMap[x]=Q,m++}x++}else if(R.isRectAreaLight){let z=t.get(R);z.color.copy(L).multiplyScalar(F),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),i.rectArea[M]=z,M++}else if(R.isPointLight){let z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){let V=R.shadow,Z=e.get(R);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,Z.shadowCameraNear=V.camera.near,Z.shadowCameraFar=V.camera.far,i.pointShadow[f]=Z,i.pointShadowMap[f]=Q,i.pointShadowMatrix[f]=R.shadow.matrix,y++}i.point[f]=z,f++}else if(R.isHemisphereLight){let z=t.get(R);z.skyColor.copy(R.color).multiplyScalar(F),z.groundColor.copy(R.groundColor).multiplyScalar(F),i.hemi[v]=z,v++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=p;let D=i.hash;(D.sunLength!==A||D.directionalLength!==u||D.pointLength!==f||D.spotLength!==x||D.rectAreaLength!==M||D.hemiLength!==v||D.numSunShadows!==g||D.numDirectionalShadows!==E||D.numPointShadows!==y||D.numSpotShadows!==m||D.numSpotMaps!==S||D.numLightProbes!==P)&&(i.sun.length=A,i.directional.length=u,i.spot.length=x,i.rectArea.length=M,i.point.length=f,i.hemi.length=v,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+S-C,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=P,D.sunLength=A,D.directionalLength=u,D.pointLength=f,D.spotLength=x,D.rectAreaLength=M,D.hemiLength=v,D.numSunShadows=g,D.numDirectionalShadows=E,D.numPointShadows=y,D.numSpotShadows=m,D.numSpotMaps=S,D.numLightProbes=P,i.version=d1++)}function l(c,h){let d=0,p=0,A=0,g=0,_=0,u=0,f=h.matrixWorldInverse;for(let x=0,M=c.length;x<M;x++){let v=c[x];if(v.isSunLight){let E=i.sun[d];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(f),d++}else if(v.isDirectionalLight){let E=i.directional[p];E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),p++}else if(v.isSpotLight){let E=i.spot[g];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),g++}else if(v.isRectAreaLight){let E=i.rectArea[_];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(f),a.identity(),r.copy(v.matrixWorld),r.premultiply(f),a.extractRotation(r),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let E=i.point[A];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(f),A++}else if(v.isHemisphereLight){let E=i.hemi[u];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(f),u++}}}return{setup:o,setupView:l,state:i}}function yd(n){let t=new p1(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),s.sort((d,p)=>d.priority-p.priority||d.id-p.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function A1(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new yd(n),t.set(s,[o])):r>=a.length?(o=new yd(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var m1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,g1=`uniform sampler2D shadow_pass;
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
}`,x1=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],_1=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Md=new jt,gr=new k,zc=new k;function v1(n,t,e){let i=new Ui,s=new Xt,r=new Xt,a=new ue,o=new Ba,l=new Na,c={},h=e.maxTextureSize,d={[yi]:Ve,[Ve]:yi,[zn]:zn},p=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:m1,fragmentShader:g1}),A=p.clone();A.defines.HORIZONTAL_PASS=1;let g=new Ge;g.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ze(g,p),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cr;let f=this.type;this.render=function(y,m,S){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||y.length===0)return;this.type===Au&&(Dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cr);let C=n.getRenderTarget(),P=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Gi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let G=f!==this.type;G&&m.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(L=>L.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,L=y.length;R<L;R++){let F=y[R],O=F.shadow;if(O===void 0){Dt("WebGLShadowMap:",F,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let Q=O.getFrameExtents();s.multiply(Q),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,O.mapSize.y=r.y));let z=n.state.buffers.depth.getReversed();if(O.camera._reversedDepth=z,O.map===null||G===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===vs){if(F.isPointLight){Dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new ke(s.x,s.y,{format:Gn,type:Tn,minFilter:Re,magFilter:Re,generateMipmaps:!1}),O.map.texture.name=F.name+".shadowMap",O.map.depthTexture=new ei(s.x,s.y,dn),O.map.depthTexture.name=F.name+".shadowMapDepth",O.map.depthTexture.format=jn,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ce,O.map.depthTexture.magFilter=Ce}else F.isPointLight?(O.map=new _r(s.x),O.map.depthTexture=new rr(s.x,En)):(O.map=new ke(s.x,s.y),O.map.depthTexture=new ei(s.x,s.y,En)),O.map.depthTexture.name=F.name+".shadowMap",O.map.depthTexture.format=jn,this.type===cr?(O.map.depthTexture.compareFunction=z?Tc:Ec,O.map.depthTexture.minFilter=Re,O.map.depthTexture.magFilter=Re):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ce,O.map.depthTexture.magFilter=Ce);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let V=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();F.isPointLight!==!0&&O.updateMatrices(F,S);let Z=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:S.layers;for(let rt=0;rt<V;rt++){let dt=O.getCamera(rt);if(F.isPointLight){let X=O.camera,et=O.matrix,nt=F.distance||X.far;nt!==X.far&&(X.far=nt,X.updateProjectionMatrix()),gr.setFromMatrixPosition(F.matrixWorld),X.position.copy(gr),zc.copy(X.position),zc.add(x1[rt]),X.up.copy(_1[rt]),X.lookAt(zc),X.updateMatrixWorld(),et.makeTranslation(-gr.x,-gr.y,-gr.z),Md.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Md,X.coordinateSystem,X.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)n.setRenderTarget(O.map,rt),n.clear();else{rt===0&&(n.setRenderTarget(O.map),n.clear());let X=O.getViewport(rt);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),N.viewport(a)}i=O.getFrustum(rt),v(m,S,dt,F,Z,this.type)}O.isPointLightShadow!==!0&&this.type===vs&&x(O,S),O.needsUpdate=!1}f=this.type,u.needsUpdate=!1,n.setRenderTarget(C,P,D)};function x(y,m){let S=t.update(_);p.defines.VSM_SAMPLES!==y.blurSamples&&(p.defines.VSM_SAMPLES=y.blurSamples,A.defines.VSM_SAMPLES=y.blurSamples,p.needsUpdate=!0,A.needsUpdate=!0),y.mapPass===null?y.mapPass=new ke(s.x,s.y,{format:Gn,type:Tn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),p.uniforms.shadow_pass.value=y.map.depthTexture,p.uniforms.resolution.value.set(y.map.width,y.map.height),p.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(m,null,S,p,_,null),A.uniforms.shadow_pass.value=y.mapPass.texture,A.uniforms.resolution.value.set(y.map.width,y.map.height),A.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(m,null,S,A,_,null)}function M(y,m,S,C){let P=null,D=S.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(D!==void 0)P=D;else if(P=S.isPointLight===!0?l:o,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let N=P.uuid,G=m.uuid,R=c[N];R===void 0&&(R={},c[N]=R);let L=R[G];L===void 0&&(L=P.clone(),R[G]=L,m.addEventListener("dispose",E)),P=L}if(P.visible=m.visible,P.wireframe=m.wireframe,C===vs?P.side=m.shadowSide!==null?m.shadowSide:m.side:P.side=m.shadowSide!==null?m.shadowSide:d[m.side],P.alphaMap=m.alphaMap,P.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,P.map=m.map,P.clipShadows=m.clipShadows,P.clippingPlanes=m.clippingPlanes,P.clipIntersection=m.clipIntersection,P.displacementMap=m.displacementMap,P.displacementScale=m.displacementScale,P.displacementBias=m.displacementBias,P.wireframeLinewidth=m.wireframeLinewidth,P.linewidth=m.linewidth,S.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let N=n.properties.get(P);N.light=S}return P}function v(y,m,S,C,P,D){if(y.visible===!1)return;if(y.layers.test(P)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&D===vs)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,y.matrixWorld);let R=t.update(y),L=y.material;if(Array.isArray(L)){let F=R.groups;for(let O=0,Q=F.length;O<Q;O++){let z=F[O],V=L[z.materialIndex];if(V&&V.visible){let Z=M(y,V,C,D);y.onBeforeShadow(n,y,m,S,R,Z,z),n.renderBufferDirect(S,null,R,Z,y,z),y.onAfterShadow(n,y,m,S,R,Z,z)}}}else if(L.visible){let F=M(y,L,C,D);y.onBeforeShadow(n,y,m,S,R,F,null),n.renderBufferDirect(S,null,R,F,y,null),y.onAfterShadow(n,y,m,S,R,F,null)}}let G=y.children;for(let R=0,L=G.length;R<L;R++)v(G[R],m,S,C,P,D)}function E(y){y.target.removeEventListener("dispose",E);for(let S in c){let C=c[S],P=y.target.uuid;P in C&&(C[P].dispose(),delete C[P])}}}function y1(n,t){function e(){let I=!1,j=new ue,J=null,ut=new ue(0,0,0,0);return{setMask:function(ot){J!==ot&&!I&&(n.colorMask(ot,ot,ot,ot),J=ot)},setLocked:function(ot){I=ot},setClear:function(ot,ct,Tt,Ut,st){st===!0&&(ot*=Ut,ct*=Ut,Tt*=Ut),j.set(ot,ct,Tt,Ut),ut.equals(j)===!1&&(n.clearColor(ot,ct,Tt,Ut),ut.copy(j))},reset:function(){I=!1,J=null,ut.set(-1,0,0,0)}}}function i(){let I=!1,j=!1,J=null,ut=null,ot=null;return{setReversed:function(ct){if(j!==ct){let Tt=t.get("EXT_clip_control");ct?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT),j=ct;let Ut=ot;ot=null,this.setClear(Ut)}},getReversed:function(){return j},setTest:function(ct){ct?at(n.DEPTH_TEST):Et(n.DEPTH_TEST)},setMask:function(ct){J!==ct&&!I&&(n.depthMask(ct),J=ct)},setFunc:function(ct){if(j&&(ct=Zu[ct]),ut!==ct){switch(ct){case pa:n.depthFunc(n.NEVER);break;case Aa:n.depthFunc(n.ALWAYS);break;case ma:n.depthFunc(n.LESS);break;case ps:n.depthFunc(n.LEQUAL);break;case ga:n.depthFunc(n.EQUAL);break;case xa:n.depthFunc(n.GEQUAL);break;case _a:n.depthFunc(n.GREATER);break;case va:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ut=ct}},setLocked:function(ct){I=ct},setClear:function(ct){ot!==ct&&(ot=ct,j&&(ct=1-ct),n.clearDepth(ct))},reset:function(){I=!1,J=null,ut=null,ot=null,j=!1}}}function s(){let I=!1,j=null,J=null,ut=null,ot=null,ct=null,Tt=null,Ut=null,st=null;return{setTest:function(Ct){I||(Ct?at(n.STENCIL_TEST):Et(n.STENCIL_TEST))},setMask:function(Ct){j!==Ct&&!I&&(n.stencilMask(Ct),j=Ct)},setFunc:function(Ct,Nt,gt){(J!==Ct||ut!==Nt||ot!==gt)&&(n.stencilFunc(Ct,Nt,gt),J=Ct,ut=Nt,ot=gt)},setOp:function(Ct,Nt,gt){(ct!==Ct||Tt!==Nt||Ut!==gt)&&(n.stencilOp(Ct,Nt,gt),ct=Ct,Tt=Nt,Ut=gt)},setLocked:function(Ct){I=Ct},setClear:function(Ct){st!==Ct&&(n.clearStencil(Ct),st=Ct)},reset:function(){I=!1,j=null,J=null,ut=null,ot=null,ct=null,Tt=null,Ut=null,st=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},d={},p={},A=new WeakMap,g=[],_=null,u=!1,f=null,x=null,M=null,v=null,E=null,y=null,m=null,S=new Wt(0,0,0),C=0,P=!1,D=null,N=null,G=null,R=null,L=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,Q=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(z)[1]),O=Q>=1):z.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),O=Q>=2);let V=null,Z={},rt=n.getParameter(n.SCISSOR_BOX),dt=n.getParameter(n.VIEWPORT),X=new ue().fromArray(rt),et=new ue().fromArray(dt);function nt(I,j,J,ut){let ot=new Uint8Array(4),ct=n.createTexture();n.bindTexture(I,ct),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Tt=0;Tt<J;Tt++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,ut,0,n.RGBA,n.UNSIGNED_BYTE,ot):n.texImage2D(j+Tt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ot);return ct}let vt={};vt[n.TEXTURE_2D]=nt(n.TEXTURE_2D,n.TEXTURE_2D,1),vt[n.TEXTURE_CUBE_MAP]=nt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[n.TEXTURE_2D_ARRAY]=nt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),vt[n.TEXTURE_3D]=nt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),at(n.DEPTH_TEST),a.setFunc(ps),be(!1),ee(sc),at(n.CULL_FACE),pe(Gi);function at(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function Et(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function $t(I,j){return p[I]!==j?(n.bindFramebuffer(I,j),p[I]=j,I===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=j),I===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=j),!0):!1}function wt(I,j){let J=g,ut=!1;if(I){J=A.get(j),J===void 0&&(J=[],A.set(j,J));let ot=I.textures;if(J.length!==ot.length||J[0]!==n.COLOR_ATTACHMENT0){for(let ct=0,Tt=ot.length;ct<Tt;ct++)J[ct]=n.COLOR_ATTACHMENT0+ct;J.length=ot.length,ut=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,ut=!0);ut&&n.drawBuffers(J)}function zt(I){return _!==I?(n.useProgram(I),_=I,!0):!1}let qt={[Vi]:n.FUNC_ADD,[gu]:n.FUNC_SUBTRACT,[xu]:n.FUNC_REVERSE_SUBTRACT};qt[_u]=n.MIN,qt[vu]=n.MAX;let Ot={[yu]:n.ZERO,[Mu]:n.ONE,[Su]:n.SRC_COLOR,[lc]:n.SRC_ALPHA,[Cu]:n.SRC_ALPHA_SATURATE,[Tu]:n.DST_COLOR,[wu]:n.DST_ALPHA,[bu]:n.ONE_MINUS_SRC_COLOR,[cc]:n.ONE_MINUS_SRC_ALPHA,[Pu]:n.ONE_MINUS_DST_COLOR,[Eu]:n.ONE_MINUS_DST_ALPHA,[Du]:n.CONSTANT_COLOR,[Ru]:n.ONE_MINUS_CONSTANT_COLOR,[Iu]:n.CONSTANT_ALPHA,[Lu]:n.ONE_MINUS_CONSTANT_ALPHA};function pe(I,j,J,ut,ot,ct,Tt,Ut,st,Ct){if(I===Gi){u===!0&&(Et(n.BLEND),u=!1);return}if(u===!1&&(at(n.BLEND),u=!0),I!==mu){if(I!==f||Ct!==P){if((x!==Vi||E!==Vi)&&(n.blendEquation(n.FUNC_ADD),x=Vi,E=Vi),Ct)switch(I){case ys:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rc:n.blendFunc(n.ONE,n.ONE);break;case ac:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case oc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:It("WebGLState: Invalid blending: ",I);break}else switch(I){case ys:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ac:It("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case oc:It("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:It("WebGLState: Invalid blending: ",I);break}M=null,v=null,y=null,m=null,S.set(0,0,0),C=0,f=I,P=Ct}return}ot=ot||j,ct=ct||J,Tt=Tt||ut,(j!==x||ot!==E)&&(n.blendEquationSeparate(qt[j],qt[ot]),x=j,E=ot),(J!==M||ut!==v||ct!==y||Tt!==m)&&(n.blendFuncSeparate(Ot[J],Ot[ut],Ot[ct],Ot[Tt]),M=J,v=ut,y=ct,m=Tt),(Ut.equals(S)===!1||st!==C)&&(n.blendColor(Ut.r,Ut.g,Ut.b,st),S.copy(Ut),C=st),f=I,P=!1}function le(I,j){I.side===zn?Et(n.CULL_FACE):at(n.CULL_FACE);let J=I.side===Ve;j&&(J=!J),be(J),I.blending===ys&&I.transparent===!1?pe(Gi):pe(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let ut=I.stencilWrite;o.setTest(ut),ut&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Ae(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?at(n.SAMPLE_ALPHA_TO_COVERAGE):Et(n.SAMPLE_ALPHA_TO_COVERAGE)}function be(I){D!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),D=I)}function ee(I){I!==fu?(at(n.CULL_FACE),I!==N&&(I===sc?n.cullFace(n.BACK):I===pu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Et(n.CULL_FACE),N=I}function Je(I){I!==G&&(O&&n.lineWidth(I),G=I)}function Ae(I,j,J){I?(at(n.POLYGON_OFFSET_FILL),(R!==j||L!==J)&&(R=j,L=J,a.getReversed()&&(j=-j,J=-J),n.polygonOffset(j,J))):Et(n.POLYGON_OFFSET_FILL)}function We(I){I?at(n.SCISSOR_TEST):Et(n.SCISSOR_TEST)}function we(I){I===void 0&&(I=n.TEXTURE0+F-1),V!==I&&(n.activeTexture(I),V=I)}function Be(I,j,J){J===void 0&&(V===null?J=n.TEXTURE0+F-1:J=V);let ut=Z[J];ut===void 0&&(ut={type:void 0,texture:void 0},Z[J]=ut),(ut.type!==I||ut.texture!==j)&&(V!==J&&(n.activeTexture(J),V=J),n.bindTexture(I,j||vt[I]),ut.type=I,ut.texture=j)}function U(){let I=Z[V];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Ne(){try{n.compressedTexImage2D(...arguments)}catch(I){It("WebGLState:",I)}}function Kt(){try{n.compressedTexImage3D(...arguments)}catch(I){It("WebGLState:",I)}}function ne(){try{n.texSubImage2D(...arguments)}catch(I){It("WebGLState:",I)}}function pt(){try{n.texSubImage3D(...arguments)}catch(I){It("WebGLState:",I)}}function de(){try{n.compressedTexSubImage2D(...arguments)}catch(I){It("WebGLState:",I)}}function Pt(){try{n.compressedTexSubImage3D(...arguments)}catch(I){It("WebGLState:",I)}}function Rt(){try{n.texStorage2D(...arguments)}catch(I){It("WebGLState:",I)}}function T(){try{n.texStorage3D(...arguments)}catch(I){It("WebGLState:",I)}}function b(){try{n.texImage2D(...arguments)}catch(I){It("WebGLState:",I)}}function W(){try{n.texImage3D(...arguments)}catch(I){It("WebGLState:",I)}}function it(I){return d[I]!==void 0?d[I]:n.getParameter(I)}function tt(I,j){d[I]!==j&&(n.pixelStorei(I,j),d[I]=j)}function lt(I){X.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),X.copy(I))}function At(I){et.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),et.copy(I))}function $(I,j){let J=c.get(j);J===void 0&&(J=new WeakMap,c.set(j,J));let ut=J.get(I);ut===void 0&&(ut=n.getUniformBlockIndex(j,I.name),n.uniformBlockBinding(j,ut,ut),J.set(I,ut))}function K(I,j,J){let ot=c.get(j).get(I);l[ot]!==J&&(n.bindBufferBase(n.UNIFORM_BUFFER,ot,J),l[ot]=J)}function ht(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},V=null,Z={},p={},l={},A=new WeakMap,g=[],_=null,u=!1,f=null,x=null,M=null,v=null,E=null,y=null,m=null,S=new Wt(0,0,0),C=0,P=!1,D=null,N=null,G=null,R=null,L=null,X.set(0,0,n.canvas.width,n.canvas.height),et.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:at,disable:Et,bindFramebuffer:$t,drawBuffers:wt,useProgram:zt,setBlending:pe,setMaterial:le,setFlipSided:be,setCullFace:ee,setLineWidth:Je,setPolygonOffset:Ae,setScissorTest:We,activeTexture:we,bindTexture:Be,unbindTexture:U,compressedTexImage2D:Ne,compressedTexImage3D:Kt,texImage2D:b,texImage3D:W,pixelStorei:tt,getParameter:it,updateUBOMapping:$,uniformBlockBinding:K,texStorage2D:Rt,texStorage3D:T,texSubImage2D:ne,texSubImage3D:pt,compressedTexSubImage2D:de,compressedTexSubImage3D:Pt,scissor:lt,viewport:At,reset:ht}}function M1(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xt,h=new WeakMap,d=new Set,p,A=new WeakMap,g=new Set,_=new FinalizationRegistry(T=>g.delete(T)),u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(T,b){return u?new OffscreenCanvas(T,b):$s("canvas")}function x(T,b,W){let it=1,tt=Rt(T);if((tt.width>W||tt.height>W)&&(it=W/Math.max(tt.width,tt.height)),it<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let lt=Math.floor(it*tt.width),At=Math.floor(it*tt.height);p===void 0&&(p=f(lt,At));let $=b?f(lt,At):p;return $.width=lt,$.height=At,$.getContext("2d").drawImage(T,0,0,lt,At),Dt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+lt+"x"+At+")."),$}else return"data"in T&&Dt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),T;return T}function M(T){return T.generateMipmaps}function v(T){n.generateMipmap(T)}function E(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(T,b,W,it,tt,lt=!1){if(T!==null){if(n[T]!==void 0)return n[T];Dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let At;it&&(At=t.get("EXT_texture_norm16"),At||Dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=b;if(b===n.RED&&(W===n.FLOAT&&($=n.R32F),W===n.HALF_FLOAT&&($=n.R16F),W===n.UNSIGNED_BYTE&&($=n.R8),W===n.UNSIGNED_SHORT&&At&&($=At.R16_EXT),W===n.SHORT&&At&&($=At.R16_SNORM_EXT)),b===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.R8UI),W===n.UNSIGNED_SHORT&&($=n.R16UI),W===n.UNSIGNED_INT&&($=n.R32UI),W===n.BYTE&&($=n.R8I),W===n.SHORT&&($=n.R16I),W===n.INT&&($=n.R32I)),b===n.RG&&(W===n.FLOAT&&($=n.RG32F),W===n.HALF_FLOAT&&($=n.RG16F),W===n.UNSIGNED_BYTE&&($=n.RG8),W===n.UNSIGNED_SHORT&&At&&($=At.RG16_EXT),W===n.SHORT&&At&&($=At.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.RG8UI),W===n.UNSIGNED_SHORT&&($=n.RG16UI),W===n.UNSIGNED_INT&&($=n.RG32UI),W===n.BYTE&&($=n.RG8I),W===n.SHORT&&($=n.RG16I),W===n.INT&&($=n.RG32I)),b===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.RGB8UI),W===n.UNSIGNED_SHORT&&($=n.RGB16UI),W===n.UNSIGNED_INT&&($=n.RGB32UI),W===n.BYTE&&($=n.RGB8I),W===n.SHORT&&($=n.RGB16I),W===n.INT&&($=n.RGB32I)),b===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.RGBA8UI),W===n.UNSIGNED_SHORT&&($=n.RGBA16UI),W===n.UNSIGNED_INT&&($=n.RGBA32UI),W===n.BYTE&&($=n.RGBA8I),W===n.SHORT&&($=n.RGBA16I),W===n.INT&&($=n.RGBA32I)),b===n.RGB&&(W===n.UNSIGNED_SHORT&&At&&($=At.RGB16_EXT),W===n.SHORT&&At&&($=At.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),b===n.RGBA){let K=lt?Zs:Vt.getTransfer(tt);W===n.FLOAT&&($=n.RGBA32F),W===n.HALF_FLOAT&&($=n.RGBA16F),W===n.UNSIGNED_BYTE&&($=K===Zt?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&At&&($=At.RGBA16_EXT),W===n.SHORT&&At&&($=At.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function m(T,b){let W;return T?b===null||b===En||b===Wi?W=n.DEPTH24_STENCIL8:b===dn?W=n.DEPTH32F_STENCIL8:b===Ss&&(W=n.DEPTH24_STENCIL8,Dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===En||b===Wi?W=n.DEPTH_COMPONENT24:b===dn?W=n.DEPTH_COMPONENT32F:b===Ss&&(W=n.DEPTH_COMPONENT16),W}function S(T,b){return M(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ce&&T.minFilter!==Re?Math.log2(Math.max(b.width,b.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?b.mipmaps.length:1}function C(T){let b=new WeakRef(T);i.get(T).__ref=b,g.add(b),_.register(T,b,b)}function P(T){let b=i.get(T).__ref;b!==void 0&&(g.delete(b),_.unregister(b))}function D(T){G(T.target)}function N(T){R(T.target)}function G(T){T.removeEventListener("dispose",D),P(T),F(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&d.delete(T)}function R(T){T.removeEventListener("dispose",N),P(T),Q(T)}function L(){for(let T of g){let b=T.deref();b!==void 0&&(b.isRenderTarget===!0?R(b):G(b))}g.clear(),d.clear()}function F(T){let b=i.get(T);if(b.__webglInit===void 0)return;let W=T.source,it=A.get(W);if(it){let tt=it[b.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&O(T),Object.keys(it).length===0&&A.delete(W)}i.remove(T)}function O(T){let b=i.get(T);n.deleteTexture(b.__webglTexture);let W=T.source,it=A.get(W);delete it[b.__cacheKey],a.memory.textures--}function Q(T){let b=i.get(T);b.__depthDisposeCallback&&b.__depthDisposeCallback();let W=T.depthTexture;if(W&&W.renderTarget===T&&G(W),T.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(b.__webglFramebuffer[tt]))for(let lt=0;lt<b.__webglFramebuffer[tt].length;lt++)n.deleteFramebuffer(b.__webglFramebuffer[tt][lt]);else n.deleteFramebuffer(b.__webglFramebuffer[tt]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[tt])}else{if(Array.isArray(b.__webglFramebuffer))for(let tt=0;tt<b.__webglFramebuffer.length;tt++)n.deleteFramebuffer(b.__webglFramebuffer[tt]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let tt=0;tt<b.__webglColorRenderbuffer.length;tt++)b.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[tt]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let it=T.textures;for(let tt=0,lt=it.length;tt<lt;tt++){let At=i.get(it[tt]);At.__webglTexture&&(n.deleteTexture(At.__webglTexture),a.memory.textures--),i.remove(it[tt])}i.remove(T)}let z=0;function V(){z=0}function Z(){return z}function rt(T){z=T}function dt(){let T=z;return T>=s.maxTextures&&Dt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,T}function X(T){let b=[];return b.push(T.wrapS),b.push(T.wrapT),b.push(T.wrapR||0),b.push(T.magFilter),b.push(T.minFilter),b.push(T.anisotropy),b.push(T.internalFormat),b.push(T.format),b.push(T.type),b.push(T.generateMipmaps),b.push(T.mipmapsAutoUpdate),b.push(T.premultiplyAlpha),b.push(T.flipY),b.push(T.unpackAlignment),b.push(T.colorSpace),b.join()}function et(T,b){let W=i.get(T);if(T.isVideoTexture&&de(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&W.__version!==T.version){let it=T.image;if(it===null)Dt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Dt("WebGLRenderer: Texture marked for update but image is incomplete");else{le(W,T,b);return}}else T.isExternalTexture&&(W.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+b)}function nt(T,b){let W=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&W.__version!==T.version){le(W,T,b);return}else T.isExternalTexture&&(W.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+b)}function vt(T,b){let W=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&W.__version!==T.version){le(W,T,b);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+b)}function at(T,b){let W=i.get(T);if(T.version>0&&W.__version!==T.version){be(W,T,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+b)}let Et={[Ni]:n.REPEAT,[Nn]:n.CLAMP_TO_EDGE,[ya]:n.MIRRORED_REPEAT},$t={[Ce]:n.NEAREST,[Ou]:n.NEAREST_MIPMAP_NEAREST,[hr]:n.NEAREST_MIPMAP_LINEAR,[Re]:n.LINEAR,[Ja]:n.LINEAR_MIPMAP_NEAREST,[wn]:n.LINEAR_MIPMAP_LINEAR},wt={[ku]:n.NEVER,[Pc]:n.ALWAYS,[Gu]:n.LESS,[Ec]:n.LEQUAL,[Vu]:n.EQUAL,[Tc]:n.GEQUAL,[Hu]:n.GREATER,[Wu]:n.NOTEQUAL};function zt(T,b){if(b.type===dn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Re||b.magFilter===Ja||b.magFilter===hr||b.magFilter===wn||b.minFilter===Re||b.minFilter===Ja||b.minFilter===hr||b.minFilter===wn)&&Dt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,Et[b.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,Et[b.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,Et[b.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,$t[b.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,$t[b.minFilter]),b.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,wt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ce||b.minFilter!==hr&&b.minFilter!==wn||b.type===dn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");n.texParameterf(T,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function qt(T,b){let W=!1;T.__webglInit===void 0&&(T.__webglInit=!0,b.addEventListener("dispose",D),C(b));let it=b.source,tt=A.get(it);tt===void 0&&(tt={},A.set(it,tt));let lt=X(b);if(lt!==T.__cacheKey){tt[lt]===void 0&&(tt[lt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),tt[lt].usedTimes++;let At=tt[T.__cacheKey];At!==void 0&&(tt[T.__cacheKey].usedTimes--,At.usedTimes===0&&O(b)),T.__cacheKey=lt,T.__webglTexture=tt[lt].texture}return W}function Ot(T,b,W){return Math.floor(Math.floor(T/W)/b)}function pe(T,b,W,it){let lt=T.updateRanges;if(lt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,W,it,b.data);else{lt.sort((I,j)=>I.start-j.start);let At=0;for(let I=1;I<lt.length;I++){let j=lt[At],J=lt[I],ut=j.start+j.count,ot=Ot(J.start,b.width,4),ct=Ot(j.start,b.width,4);J.start<=ut+1&&ot===ct&&Ot(J.start+J.count-1,b.width,4)===ot?j.count=Math.max(j.count,J.start+J.count-j.start):(++At,lt[At]=J)}lt.length=At+1;let $=e.getParameter(n.UNPACK_ROW_LENGTH),K=e.getParameter(n.UNPACK_SKIP_PIXELS),ht=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let I=0,j=lt.length;I<j;I++){let J=lt[I],ut=Math.floor(J.start/4),ot=Math.ceil(J.count/4),ct=ut%b.width,Tt=Math.floor(ut/b.width),Ut=ot,st=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(n.UNPACK_SKIP_ROWS,Tt),e.texSubImage2D(n.TEXTURE_2D,0,ct,Tt,Ut,st,W,it,b.data)}T.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,$),e.pixelStorei(n.UNPACK_SKIP_PIXELS,K),e.pixelStorei(n.UNPACK_SKIP_ROWS,ht)}}function le(T,b,W){let it=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(it=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(it=n.TEXTURE_3D);let tt=qt(T,b),lt=b.source;e.bindTexture(it,T.__webglTexture,n.TEXTURE0+W);let At=i.get(lt);if(lt.version!==At.__version||tt===!0){if(e.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let st=Vt.getPrimaries(Vt.workingColorSpace),Ct=b.colorSpace===ii?null:Vt.getPrimaries(b.colorSpace),Nt=b.colorSpace===ii||st===Ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let K=x(b.image,!1,s.maxTextureSize);K=Pt(b,K);let ht=r.convert(b.format,b.colorSpace),I=r.convert(b.type),j=y(b.internalFormat,ht,I,b.normalized,b.colorSpace,b.isVideoTexture);zt(it,b);let J,ut=b.mipmaps,ot=b.isVideoTexture!==!0,ct=At.__version===void 0||tt===!0,Tt=lt.dataReady,Ut=S(b,K);if(b.isDepthTexture)j=m(b.format===ni,b.type),ct&&(ot?e.texStorage2D(n.TEXTURE_2D,1,j,K.width,K.height):e.texImage2D(n.TEXTURE_2D,0,j,K.width,K.height,0,ht,I,null));else if(b.isDataTexture)if(ut.length>0){ot&&ct&&e.texStorage2D(n.TEXTURE_2D,Ut,j,ut[0].width,ut[0].height);for(let st=0,Ct=ut.length;st<Ct;st++)J=ut[st],ot?Tt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,J.width,J.height,ht,I,J.data):e.texImage2D(n.TEXTURE_2D,st,j,J.width,J.height,0,ht,I,J.data);b.generateMipmaps=!1}else ot?(ct&&e.texStorage2D(n.TEXTURE_2D,Ut,j,K.width,K.height),Tt&&pe(b,K,ht,I)):e.texImage2D(n.TEXTURE_2D,0,j,K.width,K.height,0,ht,I,K.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ot&&ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ut,j,ut[0].width,ut[0].height,K.depth);for(let st=0,Ct=ut.length;st<Ct;st++)if(J=ut[st],b.format!==Pn)if(ht!==null)if(ot){if(Tt)if(b.layerUpdates.size>0){let Nt=Uc(J.width,J.height,b.format,b.type);for(let gt of b.layerUpdates){let Jt=J.data.subarray(gt*Nt/J.data.BYTES_PER_ELEMENT,(gt+1)*Nt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,gt,J.width,J.height,1,ht,Jt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,J.width,J.height,K.depth,ht,J.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,st,j,J.width,J.height,K.depth,0,J.data,0,0);else Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?Tt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,J.width,J.height,K.depth,ht,I,J.data):e.texImage3D(n.TEXTURE_2D_ARRAY,st,j,J.width,J.height,K.depth,0,ht,I,J.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ot&&ct&&e.texStorage2D(n.TEXTURE_2D,Ut,j,ut[0].width,ut[0].height);for(let st=0,Ct=ut.length;st<Ct;st++)J=ut[st],b.format!==Pn?ht!==null?ot?Tt&&e.compressedTexSubImage2D(n.TEXTURE_2D,st,0,0,J.width,J.height,ht,J.data):e.compressedTexImage2D(n.TEXTURE_2D,st,j,J.width,J.height,0,J.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?Tt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,J.width,J.height,ht,I,J.data):e.texImage2D(n.TEXTURE_2D,st,j,J.width,J.height,0,ht,I,J.data)}else if(b.isDataArrayTexture)if(ot){if(ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ut,j,K.width,K.height,K.depth),Tt)if(b.layerUpdates.size>0){let st=Uc(K.width,K.height,b.format,b.type);for(let Ct of b.layerUpdates){let Nt=K.data.subarray(Ct*st/K.data.BYTES_PER_ELEMENT,(Ct+1)*st/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ct,K.width,K.height,1,ht,I,Nt)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ht,I,K.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,j,K.width,K.height,K.depth,0,ht,I,K.data);else if(b.isData3DTexture)ot?(ct&&e.texStorage3D(n.TEXTURE_3D,Ut,j,K.width,K.height,K.depth),Tt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ht,I,K.data)):e.texImage3D(n.TEXTURE_3D,0,j,K.width,K.height,K.depth,0,ht,I,K.data);else if(b.isFramebufferTexture){if(ct)if(ot)e.texStorage2D(n.TEXTURE_2D,Ut,j,K.width,K.height);else{let st=K.width,Ct=K.height;for(let Nt=0;Nt<Ut;Nt++)e.texImage2D(n.TEXTURE_2D,Nt,j,st,Ct,0,ht,I,null),st>>=1,Ct>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in n){let st=n.canvas;if(st.hasAttribute("layoutsubtree")||st.setAttribute("layoutsubtree","true"),K.parentNode!==st){st.appendChild(K),d.add(b),st.onpaint=Ct=>{let Nt=Ct.changedElements;for(let gt of d)Nt.includes(gt.image)&&(gt.needsUpdate=!0)},st.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,K);else{let Nt=n.RGBA,gt=n.RGBA,Jt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Nt,gt,Jt,K)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ut.length>0){if(ot&&ct){let st=Rt(ut[0]);e.texStorage2D(n.TEXTURE_2D,Ut,j,st.width,st.height)}for(let st=0,Ct=ut.length;st<Ct;st++)J=ut[st],ot?Tt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,ht,I,J):e.texImage2D(n.TEXTURE_2D,st,j,ht,I,J);b.generateMipmaps=!1}else if(ot){if(ct){let st=Rt(K);e.texStorage2D(n.TEXTURE_2D,Ut,j,st.width,st.height)}Tt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ht,I,K)}else e.texImage2D(n.TEXTURE_2D,0,j,ht,I,K);M(b)&&b.mipmapsAutoUpdate===!0&&v(it),At.__version=lt.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function be(T,b,W){if(b.image.length!==6)return;let it=qt(T,b),tt=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+W);let lt=i.get(tt);if(tt.version!==lt.__version||it===!0){e.activeTexture(n.TEXTURE0+W);let At=Vt.getPrimaries(Vt.workingColorSpace),$=b.colorSpace===ii?null:Vt.getPrimaries(b.colorSpace),K=b.colorSpace===ii||At===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ht=b.isCompressedTexture||b.image[0].isCompressedTexture,I=b.image[0]&&b.image[0].isDataTexture,j=[];for(let gt=0;gt<6;gt++)!ht&&!I?j[gt]=x(b.image[gt],!0,s.maxCubemapSize):j[gt]=I?b.image[gt].image:b.image[gt],j[gt]=Pt(b,j[gt]);let J=j[0],ut=r.convert(b.format,b.colorSpace),ot=r.convert(b.type),ct=y(b.internalFormat,ut,ot,b.normalized,b.colorSpace),Tt=b.isVideoTexture!==!0,Ut=lt.__version===void 0||it===!0,st=tt.dataReady,Ct=S(b,J);zt(n.TEXTURE_CUBE_MAP,b);let Nt;if(b.isDepthTexture){if(ct=m(b.format===ni,b.type),Ut)if(Tt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,ct,J.width,J.height);else for(let gt=0;gt<6;gt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ct,J.width,J.height,0,ut,ot,null)}else if(ht){Tt&&Ut&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ct,ct,J.width,J.height);for(let gt=0;gt<6;gt++){Nt=j[gt].mipmaps;for(let Jt=0;Jt<Nt.length;Jt++){let Ee=Nt[Jt];b.format!==Pn?ut!==null?Tt?st&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Jt,0,0,Ee.width,Ee.height,ut,Ee.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Jt,ct,Ee.width,Ee.height,0,Ee.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Jt,0,0,Ee.width,Ee.height,ut,ot,Ee.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Jt,ct,Ee.width,Ee.height,0,ut,ot,Ee.data)}}}else{if(Nt=b.mipmaps,Tt&&Ut){Nt.length>0&&Ct++;let gt=Rt(j[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ct,ct,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(I){Tt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,j[gt].width,j[gt].height,ut,ot,j[gt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ct,j[gt].width,j[gt].height,0,ut,ot,j[gt].data);for(let Jt=0;Jt<Nt.length;Jt++){let li=Nt[Jt].image[gt].image;Tt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Jt+1,0,0,li.width,li.height,ut,ot,li.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Jt+1,ct,li.width,li.height,0,ut,ot,li.data)}}else{Tt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,ut,ot,j[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ct,ut,ot,j[gt]);for(let Jt=0;Jt<Nt.length;Jt++){let Ee=Nt[Jt];Tt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Jt+1,0,0,ut,ot,Ee.image[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Jt+1,ct,ut,ot,Ee.image[gt])}}}M(b)&&b.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),lt.__version=tt.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function ee(T,b,W,it,tt,lt){let At=r.convert(W.format,W.colorSpace),$=r.convert(W.type),K=y(W.internalFormat,At,$,W.normalized,W.colorSpace),ht=i.get(b),I=i.get(W);if(I.__renderTarget=b,!ht.__hasExternalTextures){let j=Math.max(1,b.width>>lt),J=Math.max(1,b.height>>lt);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,lt,K,j,J,b.depth,0,At,$,null):e.texImage2D(tt,lt,K,j,J,0,At,$,null)}e.bindFramebuffer(n.FRAMEBUFFER,T),pt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,it,tt,I.__webglTexture,0,ne(b)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,it,tt,I.__webglTexture,lt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Je(T,b,W){if(n.bindRenderbuffer(n.RENDERBUFFER,T),b.depthBuffer){let it=b.depthTexture,tt=it&&it.isDepthTexture?it.type:null,lt=m(b.stencilBuffer,tt),At=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;pt(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ne(b),lt,b.width,b.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,ne(b),lt,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,lt,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,At,n.RENDERBUFFER,T)}else{let it=b.textures;for(let tt=0;tt<it.length;tt++){let lt=it[tt],At=r.convert(lt.format,lt.colorSpace),$=r.convert(lt.type),K=y(lt.internalFormat,At,$,lt.normalized,lt.colorSpace);pt(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ne(b),K,b.width,b.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,ne(b),K,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,K,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ae(T,b,W){let it=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,T),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=i.get(b.depthTexture);tt.__renderTarget=b;let lt=it?b.depthTexture.image[0]:b.depthTexture.image;(!tt.__webglTexture||lt.width!==b.width||lt.height!==b.height)&&(lt.width=b.width,lt.height=b.height,b.depthTexture.needsUpdate=!0),it?at(b.depthTexture,0):et(b.depthTexture,0);let At=tt.__webglTexture,$=ne(b),K=it?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,ht=b.depthTexture.format===ni?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===jn)pt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,K,At,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,ht,K,At,0);else if(b.depthTexture.format===ni)pt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,K,At,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,ht,K,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function We(T){let b=i.get(T),W=T.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==T.depthTexture){let it=T.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),it){let tt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,it.removeEventListener("dispose",tt)};it.addEventListener("dispose",tt),b.__depthDisposeCallback=tt}b.__boundDepthTexture=it}if(T.depthTexture&&!b.__autoAllocateDepthBuffer)if(W)for(let it=0;it<6;it++)Ae(b.__webglFramebuffer[it],T,it);else T.texture.mipmaps.length>0?Ae(b.__webglFramebuffer[0],T,0):Ae(b.__webglFramebuffer,T,0);else if(W){b.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[it]),b.__webglDepthbuffer[it]===void 0)b.__webglDepthbuffer[it]=n.createRenderbuffer(),Je(b.__webglDepthbuffer[it],T,!1);else{let tt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=b.__webglDepthbuffer[it];n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,lt)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Je(b.__webglDepthbuffer,T,!1);else{let tt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,lt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function we(T,b,W){let it=i.get(T);b!==void 0&&ee(it.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&We(T)}function Be(T){let b=T.texture,W=i.get(T),it=i.get(b);T.addEventListener("dispose",N),C(T);let tt=T.textures,lt=T.isWebGLCubeRenderTarget===!0,At=tt.length>1;if(At||(it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture()),it.__version=b.version,a.memory.textures++),lt){W.__webglFramebuffer=[];for(let $=0;$<6;$++)if(b.mipmaps.length>0){W.__webglFramebuffer[$]=[];for(let K=0;K<b.mipmaps.length;K++)W.__webglFramebuffer[$][K]=n.createFramebuffer()}else W.__webglFramebuffer[$]=n.createFramebuffer()}else{if(b.mipmaps.length>0){W.__webglFramebuffer=[];for(let $=0;$<b.mipmaps.length;$++)W.__webglFramebuffer[$]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(At)for(let $=0,K=tt.length;$<K;$++){let ht=i.get(tt[$]);ht.__webglTexture===void 0&&(ht.__webglTexture=n.createTexture(),a.memory.textures++)}if(T.samples>0&&pt(T)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let $=0;$<tt.length;$++){let K=tt[$];W.__webglColorRenderbuffer[$]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[$]);let ht=r.convert(K.format,K.colorSpace),I=r.convert(K.type),j=y(K.internalFormat,ht,I,K.normalized,K.colorSpace,T.isXRRenderTarget===!0),J=ne(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,j,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,W.__webglColorRenderbuffer[$])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),Je(W.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(lt){e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture),zt(n.TEXTURE_CUBE_MAP,b);for(let $=0;$<6;$++)if(b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)ee(W.__webglFramebuffer[$][K],T,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,K);else ee(W.__webglFramebuffer[$],T,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);M(b)?v(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(At){for(let $=0,K=tt.length;$<K;$++){let ht=tt[$],I=i.get(ht),j=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(j=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(j,I.__webglTexture),zt(j,ht),ee(W.__webglFramebuffer,T,ht,n.COLOR_ATTACHMENT0+$,j,0),M(ht)&&v(j)}e.unbindTexture()}else{let $=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&($=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture($,it.__webglTexture),zt($,b),b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)ee(W.__webglFramebuffer[K],T,b,n.COLOR_ATTACHMENT0,$,K);else ee(W.__webglFramebuffer,T,b,n.COLOR_ATTACHMENT0,$,0);M(b)?v($):b.mipmaps.length>0&&n.texParameteri($,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&We(T)}function U(T){let b=T.textures;for(let W=0,it=b.length;W<it;W++){let tt=b[W];if(M(tt)&&tt.mipmapsAutoUpdate===!0){let lt=E(T),At=i.get(tt).__webglTexture;e.bindTexture(lt,At),v(lt),e.unbindTexture()}}}let Ne=[];function Kt(T){if(T.samples>0){if(pt(T)===!1){let b=T.textures,W=T.width,it=T.height,tt=n.COLOR_BUFFER_BIT,lt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=i.get(T),$=b.length>1;if($)for(let ht=0;ht<b.length;ht++)e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let ht=0;ht<b.length;ht++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),$){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,At.__webglColorRenderbuffer[ht]);let I=i.get(b[ht]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,I,0)}n.blitFramebuffer(0,0,W,it,0,0,W,it,tt,n.NEAREST),l===!0&&(Ne.length=0,Ne.push(n.COLOR_ATTACHMENT0+ht),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Ne.push(lt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ne))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),$)for(let ht=0;ht<b.length;ht++){e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,At.__webglColorRenderbuffer[ht]);let I=i.get(b[ht]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,I,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let b=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function ne(T){return Math.min(s.maxSamples,T.samples)}function pt(T){let b=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function de(T){let b=a.render.frame;h.get(T)!==b&&(h.set(T,b),T.update())}function Pt(T,b){let W=T.colorSpace,it=T.format,tt=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||W!==Qs&&W!==ii&&(Vt.getTransfer(W)===Zt?(it!==Pn||tt!==sn)&&Dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):It("WebGLTextures: Unsupported texture color space:",W)),b}function Rt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=dt,this.resetTextureUnits=V,this.getTextureUnits=Z,this.setTextureUnits=rt,this.setTexture2D=et,this.setTexture2DArray=nt,this.setTexture3D=vt,this.setTextureCube=at,this.rebindTextures=we,this.setupRenderTarget=Be,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Kt,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=pt,this.dispose=L}function S1(n,t){function e(i,s=ii){let r,a=Vt.getTransfer(s);if(i===sn)return n.UNSIGNED_BYTE;if(i===Ka)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ja)return n.UNSIGNED_SHORT_5_5_5_1;if(i===yc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Mc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===_c)return n.BYTE;if(i===vc)return n.SHORT;if(i===Ss)return n.UNSIGNED_SHORT;if(i===$a)return n.INT;if(i===En)return n.UNSIGNED_INT;if(i===dn)return n.FLOAT;if(i===Tn)return n.HALF_FLOAT;if(i===Sc)return n.ALPHA;if(i===bc)return n.RGB;if(i===Pn)return n.RGBA;if(i===jn)return n.DEPTH_COMPONENT;if(i===ni)return n.DEPTH_STENCIL;if(i===to)return n.RED;if(i===eo)return n.RED_INTEGER;if(i===Gn)return n.RG;if(i===no)return n.RG_INTEGER;if(i===io)return n.RGBA_INTEGER;if(i===ur||i===dr||i===fr||i===pr)if(a===Zt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ur)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ur)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===dr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===pr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===so||i===ro||i===ao||i===oo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===so)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ro)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ao)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===oo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===lo||i===co||i===ho||i===uo||i===fo||i===Ar||i===po)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===lo||i===co)return a===Zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ho)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===uo)return r.COMPRESSED_R11_EAC;if(i===fo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ar)return r.COMPRESSED_RG11_EAC;if(i===po)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ao||i===mo||i===go||i===xo||i===_o||i===vo||i===yo||i===Mo||i===So||i===bo||i===wo||i===Eo||i===To||i===Po)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ao)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===mo)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===go)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xo)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_o)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vo)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yo)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Mo)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===So)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bo)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wo)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Eo)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===To)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Po)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Co||i===Do||i===Ro)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Co)return a===Zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Do)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ro)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Io||i===Lo||i===mr||i===Bo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Io)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Lo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===mr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Bo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Wi?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var b1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,w1=`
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

}`,Yc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ar(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new un({vertexShader:b1,fragmentShader:w1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ze(new zi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qc=class extends On{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,p=null,A=null,g=null,_=typeof XRWebGLBinding<"u",u=new Yc,f={},x=e.getContextAttributes(),M=null,v=null,E=[],y=[],m=new Xt,S=null,C=null,P=new tn;P.viewport=new ue;let D=new tn;D.viewport=new ue;let N=[P,D],G=new qa,R=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let et=E[X];return et===void 0&&(et=new xs,E[X]=et),et.getTargetRaySpace()},this.getControllerGrip=function(X){let et=E[X];return et===void 0&&(et=new xs,E[X]=et),et.getGripSpace()},this.getHand=function(X){let et=E[X];return et===void 0&&(et=new xs,E[X]=et),et.getHandSpace()};function F(X){let et=y.indexOf(X.inputSource);if(et===-1)return;let nt=E[et];nt!==void 0&&(nt.update(X.inputSource,X.frame,c||a),nt.dispatchEvent({type:X.type,data:X.inputSource}))}function O(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",Q);for(let X=0;X<E.length;X++){let et=y[X];et!==null&&(y[X]=null,E[X].disconnect(et))}R=null,L=null,u.reset();for(let X in f)delete f[X];if(t.setRenderTarget(M),A=null,p=null,d=null,s=null,v=null,dt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(m.width,m.height,!1),C!==null){let X=C.camera;X.fov=C.fov,X.zoom=C.zoom,X.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&Dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&Dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return p!==null?p:A},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",O),s.addEventListener("inputsourceschange",Q),x.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(m),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let nt=null,vt=null,at=null;x.depth&&(at=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=x.stencil?ni:jn,vt=x.stencil?Wi:En);let Et={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};d=this.getBinding(),p=d.createProjectionLayer(Et),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),v=new ke(p.textureWidth,p.textureHeight,{format:Pn,type:sn,depthTexture:new ei(p.textureWidth,p.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let nt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};A=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:A}),t.setPixelRatio(1),t.setSize(A.framebufferWidth,A.framebufferHeight,!1),v=new ke(A.framebufferWidth,A.framebufferHeight,{format:Pn,type:sn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:A.ignoreDepthValues===!1,resolveStencilBuffer:A.ignoreDepthValues===!1,storeMultisampledDepthBuffer:A.ignoreDepthValues===!1,storeMultisampledStencilBuffer:A.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),dt.setContext(s),dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function Q(X){for(let et=0;et<X.removed.length;et++){let nt=X.removed[et],vt=y.indexOf(nt);vt>=0&&(y[vt]=null,E[vt].disconnect(nt))}for(let et=0;et<X.added.length;et++){let nt=X.added[et],vt=y.indexOf(nt);if(vt===-1){for(let Et=0;Et<E.length;Et++)if(Et>=y.length){y.push(nt),vt=Et;break}else if(y[Et]===null){y[Et]=nt,vt=Et;break}if(vt===-1)break}let at=E[vt];at&&at.connect(nt)}}function z(X,et){et===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(et.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let et=X.near,nt=X.far;u.texture!==null&&(u.depthNear>0&&(et=u.depthNear),u.depthFar>0&&(nt=u.depthFar)),G.near=D.near=P.near=et,G.far=D.far=P.far=nt,(R!==G.near||L!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),R=G.near,L=G.far),G.layers.mask=X.layers.mask|6,P.layers.mask=G.layers.mask&-5,D.layers.mask=G.layers.mask&-3;let vt=X.parent,at=G.cameras;z(G,vt);for(let Et=0;Et<at.length;Et++)z(at[Et],vt);G.projectionMatrix.copy(P.projectionMatrix),G.projectionMatrixInverse.copy(P.projectionMatrixInverse),C===null&&X.isPerspectiveCamera&&(C={camera:X,fov:X.fov,zoom:X.zoom}),V(X,G,vt)};function V(X,et,nt){nt===null?X.matrix.copy(et.matrixWorld):(X.matrix.copy(nt.matrixWorld),X.matrix.invert(),X.matrix.multiply(et.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(et.projectionMatrix),X.projectionMatrixInverse.copy(et.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=ms*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(p===null&&A===null))return l},this.setFoveation=function(X){l=X,p!==null&&(p.fixedFoveation=X),A!==null&&A.fixedFoveation!==void 0&&(A.fixedFoveation=X)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(G)},this.getCameraTexture=function(X){return f[X]};let Z=null;function rt(X,et){if(h=et.getViewerPose(c||a),g=et,h!==null){let nt=h.views;A!==null&&(t.setRenderTargetFramebuffer(v,A.framebuffer),t.setRenderTarget(v));let vt=!1;nt.length!==G.cameras.length&&(G.cameras.length=0,vt=!0);for(let wt=0;wt<nt.length;wt++){let zt=nt[wt],qt=null;if(A!==null)qt=A.getViewport(zt);else{let pe=d.getViewSubImage(p,zt);qt=pe.viewport,wt===0&&(t.setRenderTargetTextures(v,pe.colorTexture,pe.depthStencilTexture),t.setRenderTarget(v))}let Ot=N[wt];Ot===void 0&&(Ot=new tn,Ot.layers.enable(wt),Ot.viewport=new ue,N[wt]=Ot),Ot.matrix.fromArray(zt.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(zt.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(qt.x,qt.y,qt.width,qt.height),wt===0&&(G.matrix.copy(Ot.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),vt===!0&&G.cameras.push(Ot)}let at=s.enabledFeatures;if(at&&at.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=i.getBinding();let wt=d.getDepthInformation(nt[0]);wt&&wt.isValid&&wt.texture&&u.init(wt,s.renderState)}if(at&&at.includes("camera-access")&&_){t.state.unbindTexture(),d=i.getBinding();for(let wt=0;wt<nt.length;wt++){let zt=nt[wt].camera;if(zt){let qt=f[zt];qt||(qt=new ar,f[zt]=qt);let Ot=d.getCameraImage(zt);qt.sourceTexture=Ot}}}}for(let nt=0;nt<E.length;nt++){let vt=y[nt],at=E[nt];vt!==null&&at!==void 0&&at.update(vt,et,c||a)}Z&&Z(X,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),g=null}let dt=new bd;dt.setAnimationLoop(rt),this.setAnimationLoop=function(X){Z=X},this.dispose=function(){}}},E1=new jt,Bd=new Lt;Bd.set(-1,0,0,0,1,0,0,0,1);function T1(n,t){function e(u,f){u.matrixAutoUpdate===!0&&u.updateMatrix(),f.value.copy(u.matrix)}function i(u,f){f.color.getRGB(u.fogColor.value,Bc(n)),f.isFog?(u.fogNear.value=f.near,u.fogFar.value=f.far):f.isFogExp2&&(u.fogDensity.value=f.density)}function s(u,f,x,M,v){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(u,f):f.isMeshLambertMaterial?(r(u,f),f.envMap&&(u.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(u,f),d(u,f)):f.isMeshPhongMaterial?(r(u,f),h(u,f),f.envMap&&(u.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(u,f),p(u,f),f.isMeshPhysicalMaterial&&A(u,f,v)):f.isMeshMatcapMaterial?(r(u,f),g(u,f)):f.isMeshDepthMaterial?r(u,f):f.isMeshDistanceMaterial?(r(u,f),_(u,f)):f.isMeshNormalMaterial?r(u,f):f.isLineBasicMaterial?(a(u,f),f.isLineDashedMaterial&&o(u,f)):f.isPointsMaterial?l(u,f,x,M):f.isSpriteMaterial?c(u,f):f.isShadowMaterial?(u.color.value.copy(f.color),u.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(u,f){u.opacity.value=f.opacity,f.color&&u.diffuse.value.copy(f.color),f.emissive&&u.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(u.map.value=f.map,e(f.map,u.mapTransform)),f.alphaMap&&(u.alphaMap.value=f.alphaMap,e(f.alphaMap,u.alphaMapTransform)),f.bumpMap&&(u.bumpMap.value=f.bumpMap,e(f.bumpMap,u.bumpMapTransform),u.bumpScale.value=f.bumpScale,f.side===Ve&&(u.bumpScale.value*=-1)),f.normalMap&&(u.normalMap.value=f.normalMap,e(f.normalMap,u.normalMapTransform),u.normalScale.value.copy(f.normalScale),f.side===Ve&&u.normalScale.value.negate()),f.displacementMap&&(u.displacementMap.value=f.displacementMap,e(f.displacementMap,u.displacementMapTransform),u.displacementScale.value=f.displacementScale,u.displacementBias.value=f.displacementBias),f.emissiveMap&&(u.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,u.emissiveMapTransform)),f.specularMap&&(u.specularMap.value=f.specularMap,e(f.specularMap,u.specularMapTransform)),f.alphaTest>0&&(u.alphaTest.value=f.alphaTest);let x=t.get(f),M=x.envMap,v=x.envMapRotation;M&&(u.envMap.value=M,u.envMapRotation.value.setFromMatrix4(E1.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(Bd),u.reflectivity.value=f.reflectivity,u.ior.value=f.ior,u.refractionRatio.value=f.refractionRatio),f.lightMap&&(u.lightMap.value=f.lightMap,u.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,u.lightMapTransform)),f.aoMap&&(u.aoMap.value=f.aoMap,u.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,u.aoMapTransform))}function a(u,f){u.diffuse.value.copy(f.color),u.opacity.value=f.opacity,f.map&&(u.map.value=f.map,e(f.map,u.mapTransform))}function o(u,f){u.dashSize.value=f.dashSize,u.totalSize.value=f.dashSize+f.gapSize,u.scale.value=f.scale}function l(u,f,x,M){u.diffuse.value.copy(f.color),u.opacity.value=f.opacity,u.size.value=f.size*x,u.scale.value=M*.5,f.map&&(u.map.value=f.map,e(f.map,u.uvTransform)),f.alphaMap&&(u.alphaMap.value=f.alphaMap,e(f.alphaMap,u.alphaMapTransform)),f.alphaTest>0&&(u.alphaTest.value=f.alphaTest)}function c(u,f){u.diffuse.value.copy(f.color),u.opacity.value=f.opacity,u.rotation.value=f.rotation,f.map&&(u.map.value=f.map,e(f.map,u.mapTransform)),f.alphaMap&&(u.alphaMap.value=f.alphaMap,e(f.alphaMap,u.alphaMapTransform)),f.alphaTest>0&&(u.alphaTest.value=f.alphaTest)}function h(u,f){u.specular.value.copy(f.specular),u.shininess.value=Math.max(f.shininess,1e-4)}function d(u,f){f.gradientMap&&(u.gradientMap.value=f.gradientMap)}function p(u,f){u.metalness.value=f.metalness,f.metalnessMap&&(u.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,u.metalnessMapTransform)),u.roughness.value=f.roughness,f.roughnessMap&&(u.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,u.roughnessMapTransform)),f.envMap&&(u.envMapIntensity.value=f.envMapIntensity)}function A(u,f,x){u.ior.value=f.ior,f.diffuseRoughness>0&&(u.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),f.sheen>0&&(u.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),u.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(u.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,u.sheenColorMapTransform)),f.sheenRoughnessMap&&(u.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,u.sheenRoughnessMapTransform))),f.clearcoat>0&&(u.clearcoat.value=f.clearcoat,u.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(u.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,u.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(u.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ve&&u.clearcoatNormalScale.value.negate())),f.dispersion>0&&(u.dispersion.value=f.dispersion),f.retroreflectivity>0&&(u.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(u.iridescence.value=f.iridescence,u.iridescenceIOR.value=f.iridescenceIOR,u.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(u.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,u.iridescenceMapTransform)),f.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),f.transmission>0&&(u.transmission.value=f.transmission,u.transmissionSamplerMap.value=x.texture,u.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(u.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,u.transmissionMapTransform)),u.thickness.value=f.thickness,f.thicknessMap&&(u.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=f.attenuationDistance,u.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(u.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(u.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=f.specularIntensity,u.specularColor.value.copy(f.specularColor),f.specularColorMap&&(u.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,u.specularColorMapTransform)),f.specularIntensityMap&&(u.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,u.specularIntensityMapTransform))}function g(u,f){f.matcap&&(u.matcap.value=f.matcap)}function _(u,f){let x=t.get(f).light;u.referencePosition.value.setFromMatrixPosition(x.matrixWorld),u.nearDistance.value=x.shadow.camera.near,u.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function P1(n,t,e,i){let s={},r={};function a(x,M){let v=M.program;i.uniformBlockBinding(x,v,s[x.id])}function o(x,M){let v=s[x.id];v===void 0&&(g(x),v=l(x),s[x.id]=v,x.addEventListener("dispose",u));let E=M.program;i.updateUBOMapping(x,E);let y=t.render.frame;r[x.id]!==y&&(c(x),r[x.id]=y)}function l(x){let M=n.createBuffer(),v=x.__size,E=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,v,E),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(x){let M=s[x.id],v=x.uniforms,E=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let y=0,m=v.length;y<m;y++){let S=v[y];if(Array.isArray(S))for(let C=0,P=S.length;C<P;C++)h(S[C],y,C,E);else h(S,y,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,M,v,E){if(p(x,M,v,E)===!0){let y=x.__offset,m=x.value;if(Array.isArray(m)){let S=0;for(let C=0;C<m.length;C++){let P=m[C],D=_(P,!0);d(P,x.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,x.__data)}}function d(x,M,v){typeof x=="number"||typeof x=="boolean"?M[v]=x:x.isMatrix3?(M[v]=x.elements[0],M[v+1]=x.elements[1],M[v+2]=x.elements[2],M[v+3]=0,M[v+4]=x.elements[3],M[v+5]=x.elements[4],M[v+6]=x.elements[5],M[v+7]=0,M[v+8]=x.elements[6],M[v+9]=x.elements[7],M[v+10]=x.elements[8],M[v+11]=0):ArrayBuffer.isView(x)?M.set(x.subarray(0,M.length-v),v):x.toArray(M,v)}function p(x,M,v,E){let y=x.value,m=M+"_"+v;if(Array.isArray(y)){E[m]===void 0&&(E[m]=[]);let S=E[m],C=!1;for(let P=0;P<y.length;P++)A(y[P],S,P)===!0&&(C=!0);return C}return A(y,E,m)}function A(x,M,v){if(M[v]===void 0)return typeof x=="number"||typeof x=="boolean"?M[v]=x:ArrayBuffer.isView(x)?M[v]=x.slice():M[v]=x.clone(),!0;{let E=M[v];if(typeof x=="number"||typeof x=="boolean"){if(E!==x)return M[v]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(E.equals(x)===!1)return E.copy(x),!0}}return!1}function g(x){let M=x.uniforms,v=0,E=16;for(let m=0,S=M.length;m<S;m++){let C=Array.isArray(M[m])?M[m]:[M[m]];for(let P=0,D=C.length;P<D;P++){let N=C[P],G=Array.isArray(N.value)?N.value:[N.value],R=Array.isArray(M[m])||Array.isArray(N.value),L=v;for(let O=0,Q=G.length;O<Q;O++){let z=G[O],V=_(z,R),Z=v%E,rt=Z%V.boundary,dt=Z+rt;v+=rt,dt!==0&&E-dt<V.storage&&(v+=E-dt),O===0&&(L=v),v+=V.storage}let F=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new F((v-L)/Float32Array.BYTES_PER_ELEMENT),N.__offset=L}}let y=v%E;return y>0&&(v+=E-y),x.__size=v,x.__cache={},this}function _(x,M){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=16,v.storage=48):x.isMatrix4?(v.boundary=16,v.storage=64):x.isTexture?Dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(v.boundary=16,v.storage=x.byteLength):Dt("WebGLRenderer: Unsupported uniform value type.",x),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function u(x){let M=x.target;M.removeEventListener("dispose",u),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function f(){for(let x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:f}}var C1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vn=null;function D1(){return Vn===null&&(Vn=new Oi(C1,16,16,Gn,Tn),Vn.name="DFG_LUT",Vn.minFilter=Re,Vn.magFilter=Re,Vn.wrapS=Nn,Vn.wrapT=Nn,Vn.generateMipmaps=!1,Vn.needsUpdate=!0),Vn}var Sd=class{constructor(t={}){let{canvas:e=Yu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1,outputBufferType:A=sn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let _=A,u=new Set([io,no,eo]),f=new Set([sn,En,Ss,Wi,Ka,ja]),x=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},E=null,y=null,m=[],S=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,D=!1,N=null,G=null,R=null,L=null;this._outputColorSpace=je;let F=0,O=0,Q=null,z=-1,V=null,Z=new ue,rt=new ue,dt=null,X=new Wt(0),et=0,nt=e.width,vt=e.height,at=1,Et=null,$t=null,wt=new ue(0,0,nt,vt),zt=new ue(0,0,nt,vt),qt=!1,Ot=new Ui,pe=new Ea,le=!1,be=!1,ee=new jt,Je=new k,Ae=new ue,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function Be(){return Q===null?at:1}let U=i;function Ne(w,B){return e.getContext(w,B)}let Kt,ne,pt,de,Pt,Rt,T,b,W,it,tt,lt,At,$,K,ht,I,j,J,ut,ot,ct,Tt;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ct,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),U===null){let B="webgl2";if(U=Ne(B,w),U===null)throw Ne(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ut()}catch(w){throw e.removeEventListener("webglcontextlost",Ct,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),It("WebGLRenderer: "+w.message),w}function Ut(){Kt=new Gm(U),Kt.init(),ot=new S1(U,Kt),ne=new Dm(U,Kt,t,ot),pt=new y1(U,Kt),ne.reversedDepthBuffer&&p&&pt.buffers.depth.setReversed(!0),G=U.createFramebuffer(),R=U.createFramebuffer(),L=U.createFramebuffer(),de=new Wm(U),Pt=new o1,Rt=new M1(U,Kt,pt,Pt,ne,ot,de),T=new km(P),b=new Y0(U),ct=new Pm(U,b),W=new Vm(U,b,de,ct),it=new Ym(U,W,b,ct,de),j=new Xm(U,ne,Rt),K=new Rm(Pt),tt=new a1(P,T,Kt,ne,ct,K),lt=new T1(P,Pt),At=new c1,$=new A1(Kt),I=new Tm(P,T,pt,it,g,l),ht=new v1(P,it,ne),Tt=new P1(U,de,ne,pt),J=new Cm(U,Kt,de),ut=new Hm(U,Kt,de),de.programs=tt.programs,P.capabilities=ne,P.extensions=Kt,P.properties=Pt,P.renderLists=At,P.shadowMap=ht,P.state=pt,P.info=de}_!==sn&&(C=new Qm(_,e.width,e.height,o,s,r));let st=new qc(P,U);this.xr=st,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let w=Kt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Kt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(w){w!==void 0&&(at=w,this.setSize(nt,vt,!1))},this.getSize=function(w){return w.set(nt,vt)},this.setSize=function(w,B,q=!0){if(st.isPresenting){Dt("WebGLRenderer: Can't change size while VR device is presenting.");return}nt=w,vt=B,e.width=Math.floor(w*at),e.height=Math.floor(B*at),q===!0&&(e.style.width=w+"px",e.style.height=B+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(nt*at,vt*at).floor()},this.setDrawingBufferSize=function(w,B,q){nt=w,vt=B,at=q,e.width=Math.floor(w*q),e.height=Math.floor(B*q),this.setViewport(0,0,w,B)},this.setEffects=function(w){if(_===sn){It("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let B=0;B<w.length;B++)if(w[B].isOutputPass===!0){Dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(Z)},this.getViewport=function(w){return w.copy(wt)},this.setViewport=function(w,B,q,H){w.isVector4?wt.set(w.x,w.y,w.z,w.w):wt.set(w,B,q,H),pt.viewport(Z.copy(wt).multiplyScalar(Be()).round())},this.getScissor=function(w){return w.copy(zt)},this.setScissor=function(w,B,q,H){w.isVector4?zt.set(w.x,w.y,w.z,w.w):zt.set(w,B,q,H),pt.scissor(rt.copy(zt).multiplyScalar(Be()).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(w){pt.setScissorTest(qt=w)},this.setOpaqueSort=function(w){Et=w},this.setTransparentSort=function(w){$t=w},this.getClearColor=function(w){return w.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,q=!0){let H=0;if(w){let Y=!1;if(Q!==null){let mt=Q.texture.format;Y=u.has(mt)}if(Y){let mt=Q.texture.type,yt=f.has(mt),ft=I.getClearColor(),_t=I.getClearAlpha(),bt=ft.r,Bt=ft.g,kt=ft.b;yt?(x[0]=bt,x[1]=Bt,x[2]=kt,x[3]=_t,U.clearBufferuiv(U.COLOR,0,x)):(M[0]=bt,M[1]=Bt,M[2]=kt,M[3]=_t,U.clearBufferiv(U.COLOR,0,M))}else H|=U.COLOR_BUFFER_BIT}B&&(H|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(H|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&U.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),N=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Ct,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),I.dispose(),At.dispose(),$.dispose(),Rt.dispose(),Pt.dispose(),T.dispose(),it.dispose(),W.dispose(),ct.dispose(),Tt.dispose(),tt.dispose(),st.dispose(),st.removeEventListener("sessionstart",Th),st.removeEventListener("sessionend",Ph),Ti.stop()};function Ct(w){w.preventDefault(),Dc("WebGLRenderer: Context Lost."),D=!0}function Nt(){Dc("WebGLRenderer: Context Restored."),D=!1;let w=de.autoReset,B=ht.enabled,q=ht.autoUpdate,H=ht.needsUpdate,Y=ht.type;Ut(),de.autoReset=w,ht.enabled=B,ht.autoUpdate=q,ht.needsUpdate=H,ht.type=Y}function gt(w){It("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Jt(w){let B=w.target;B.removeEventListener("dispose",Jt),Ee(B)}function Ee(w){li(w),Pt.remove(w)}function li(w){let B=Pt.get(w).programs;B!==void 0&&(B.forEach(function(q){tt.releaseProgram(q)}),w.isShaderMaterial&&tt.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,q,H,Y,mt){B===null&&(B=We);let yt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,ft=Xf(w,B,q,H,Y);pt.setMaterial(H,yt);let _t=q.index,bt=1;if(H.wireframe===!0){if(_t=W.getWireframeAttribute(q),_t===void 0)return;bt=2}let Bt=q.drawRange,kt=q.attributes.position,Mt=Bt.start*bt,Gt=(Bt.start+Bt.count)*bt;mt!==null&&(Mt=Math.max(Mt,mt.start*bt),Gt=Math.min(Gt,(mt.start+mt.count)*bt)),_t!==null?(Mt=Math.max(Mt,0),Gt=Math.min(Gt,_t.count)):kt!=null&&(Mt=Math.max(Mt,0),Gt=Math.min(Gt,kt.count));let me=Gt-Mt;if(me<0||me===1/0)return;ct.setup(Y,H,ft,q,_t);let re,ie=J;if(_t!==null&&(re=b.get(_t),ie=ut,ie.setIndex(re)),Y.isMesh)H.wireframe===!0?(pt.setLineWidth(H.wireframeLinewidth*Be()),ie.setMode(U.LINES)):ie.setMode(U.TRIANGLES);else if(Y.isLine){let Oe=H.linewidth;Oe===void 0&&(Oe=1),pt.setLineWidth(Oe*Be()),Y.isLineSegments?ie.setMode(U.LINES):Y.isLineLoop?ie.setMode(U.LINE_LOOP):ie.setMode(U.LINE_STRIP)}else Y.isPoints?ie.setMode(U.POINTS):Y.isSprite&&ie.setMode(U.TRIANGLES);if(Y.isBatchedMesh)if(Kt.get("WEBGL_multi_draw"))ie.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Oe=Y._multiDrawStarts,St=Y._multiDrawCounts,Xe=Y._multiDrawCount,Qt=_t?b.get(_t).bytesPerElement:1,Pi=Pt.get(H).currentProgram.getUniforms();for(let Ue=0;Ue<Xe;Ue++)Pi.setValue(U,"_gl_DrawID",Ue),ie.render(Oe[Ue]/Qt,St[Ue])}else if(Y.isInstancedMesh)ie.renderInstances(Mt,me,Y.count);else if(q.isInstancedBufferGeometry){let Oe=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,St=Math.min(q.instanceCount,Oe);ie.renderInstances(Mt,me,St)}else ie.render(Mt,me)};function Eh(w,B,q,H){N!==null&&w.isNodeMaterial&&N.setObject(H,w),le===!0&&K.setState(w,q,!1),w.transparent===!0&&w.side===zn&&w.forceSinglePass===!1?(w.side=Ve,w.needsUpdate=!0,Os(w,B,H),w.side=yi,w.needsUpdate=!0,Os(w,B,H),w.side=zn):Os(w,B,H)}this.compile=function(w,B,q=null){q===null&&(q=w),N!==null&&N.renderStart(w,B,q),y=$.get(q),y.init(B),S.push(y),q.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(y.pushLight(Y),Y.castShadow&&y.pushShadow(Y))}),w!==q&&w.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(y.pushLight(Y),Y.castShadow&&y.pushShadow(Y))}),y.setupLights(),N!==null&&N.updateLights(y.state.lightsArray),be=this.localClippingEnabled,le=K.init(this.clippingPlanes,be),le===!0&&K.setGlobalState(this.clippingPlanes,B),N!==null&&ht.render(y.state.shadowsArray,q,B);let H=new Set;return w.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let mt=Y.material;if(mt)if(Array.isArray(mt))for(let yt=0;yt<mt.length;yt++){let ft=mt[yt];Eh(ft,q,B,Y),H.add(ft)}else Eh(mt,q,B,Y),H.add(mt)}),y=S.pop(),N!==null&&N.renderEnd(),H},this.compileAsync=function(w,B,q=null){let H=this.compile(w,B,q);return new Promise(Y=>{function mt(){if(H.forEach(function(yt){let _t=Pt.get(yt).currentProgram;(_t===void 0||_t.isReady())&&H.delete(yt)}),H.size===0){Y(w);return}setTimeout(mt,10)}Kt.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let vl=null;function Hf(w){vl&&vl(w)}function Th(){Ti.stop()}function Ph(){Ti.start()}let Ti=new bd;Ti.setAnimationLoop(Hf),typeof self<"u"&&Ti.setContext(self),this.setAnimationLoop=function(w){vl=w,st.setAnimationLoop(w),w===null?Ti.stop():Ti.start()},st.addEventListener("sessionstart",Th),st.addEventListener("sessionend",Ph),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){It("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;N!==null&&N.renderStart(w,B);let q=st.enabled===!0&&st.isPresenting===!0,H=C!==null&&(Q===null||q)&&C.begin(P,Q);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(B),B=st.getCamera()),w.isScene===!0&&w.onBeforeRender(P,w,B,Q),y=$.get(w,S.length),y.init(B),y.state.textureUnits=Rt.getTextureUnits(),S.push(y),ee.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?pe.setFromArrayCamera(B):Ot.setFromProjectionMatrix(ee,cn,B.reversedDepth),be=this.localClippingEnabled,le=K.init(this.clippingPlanes,be),E=At.get(w,m.length),E.init(),m.push(E),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let yt=P.xr.getDepthSensingMesh();yt!==null&&yl(yt,B,-1/0,P.sortObjects)}yl(w,B,0,P.sortObjects),E.finish(),N!==null&&N.updateLights(y.state.lightsArray),P.sortObjects===!0&&E.sort(Et,$t),we=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,we&&I.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),le===!0&&K.beginShadows();let Y=y.state.shadowsArray;if(ht.render(Y,w,B),le===!0&&K.endShadows(),(H&&C.hasRenderPass())===!1){let yt=E.opaque,ft=E.transmissive;if(y.setupLights(),B.isArrayCamera){let _t=B.cameras;if(ft.length>0)for(let bt=0,Bt=_t.length;bt<Bt;bt++){let kt=_t[bt];Dh(yt,ft,w,kt)}we&&I.render(w);for(let bt=0,Bt=_t.length;bt<Bt;bt++){let kt=_t[bt];Ch(E,w,kt,kt.viewport)}}else ft.length>0&&Dh(yt,ft,w,B),we&&I.render(w),Ch(E,w,B)}Q!==null&&O===0&&(Rt.updateMultisampleRenderTarget(Q),Rt.updateRenderTargetMipmap(Q)),H&&C.end(P),w.isScene===!0&&w.onAfterRender(P,w,B),ct.resetDefaultState(),z=-1,V=null,S.pop(),S.length>0?(y=S[S.length-1],Rt.setTextureUnits(y.state.textureUnits),le===!0&&K.setGlobalState(P.clippingPlanes,y.state.camera)):y=null,m.pop(),m.length>0?E=m[m.length-1]:E=null,N!==null&&N.renderEnd()};function yl(w,B,q,H){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)y.pushLight(w),w.castShadow&&y.pushShadow(w);else if(w.isSprite){let yt=B.isArrayCamera?pe:Ot;if(!w.frustumCulled||w.intersectsFrustum(yt)){H&&Ae.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ee);let ft=it.update(w),_t=w.material;_t.visible&&E.push(w,ft,_t,q,Ae.z,null,B)}}else if(w.isMesh||w.isLine||w.isPoints){let yt=B.isArrayCamera?pe:Ot;if(!w.frustumCulled||w.intersectsFrustum(yt)){let ft=it.update(w),_t=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ae.copy(w.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Ae.copy(ft.boundingSphere.center)),Ae.applyMatrix4(w.matrixWorld).applyMatrix4(ee)),Array.isArray(_t)){let bt=ft.groups;for(let Bt=0,kt=bt.length;Bt<kt;Bt++){let Mt=bt[Bt],Gt=_t[Mt.materialIndex];Gt&&Gt.visible&&E.push(w,ft,Gt,q,Ae.z,Mt,B)}}else _t.visible&&E.push(w,ft,_t,q,Ae.z,null,B)}}}let mt=w.children;for(let yt=0,ft=mt.length;yt<ft;yt++)yl(mt[yt],B,q,H)}function Ch(w,B,q,H){let{opaque:Y,transmissive:mt,transparent:yt}=w;y.setupLightsView(q),le===!0&&K.setGlobalState(P.clippingPlanes,q),H&&pt.viewport(Z.copy(H)),Y.length>0&&zr(Y,B,q),mt.length>0&&zr(mt,B,q),yt.length>0&&zr(yt,B,q),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Dh(w,B,q,H){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[H.id]===void 0){let Mt=Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[H.id]=new ke(1,1,{generateMipmaps:!0,type:Mt?Tn:sn,minFilter:wn,samples:Math.max(4,ne.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Vt.workingColorSpace})}let mt=y.state.transmissionRenderTarget[H.id],yt=H.viewport||Z;mt.setSize(yt.z*P.transmissionResolutionScale,yt.w*P.transmissionResolutionScale);let ft=P.getRenderTarget(),_t=P.getActiveCubeFace(),bt=P.getActiveMipmapLevel();P.setRenderTarget(mt),P.getClearColor(X),et=P.getClearAlpha(),et<1&&P.setClearColor(16777215,.5),P.clear(),we&&I.render(q);let Bt=P.toneMapping;P.toneMapping=kn;let kt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),y.setupLightsView(H),le===!0&&K.setGlobalState(P.clippingPlanes,H),zr(w,q,H),Rt.updateMultisampleRenderTarget(mt),Rt.updateRenderTargetMipmap(mt),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let Mt=!1;for(let Gt=0,me=B.length;Gt<me;Gt++){let re=B[Gt],{object:ie,geometry:Oe,material:St,group:Xe}=re;if(St.side===zn&&ie.layers.test(H.layers)){let Qt=St.side;St.side=Ve,St.needsUpdate=!0,Rh(ie,q,H,Oe,St,Xe),St.side=Qt,St.needsUpdate=!0,Mt=!0}}Mt===!0&&(Rt.updateMultisampleRenderTarget(mt),Rt.updateRenderTargetMipmap(mt))}P.setRenderTarget(ft,_t,bt),P.setClearColor(X,et),kt!==void 0&&(H.viewport=kt),P.toneMapping=Bt}function zr(w,B,q){let H=B.isScene===!0?B.overrideMaterial:null;for(let Y=0,mt=w.length;Y<mt;Y++){let yt=w[Y],{object:ft,geometry:_t,group:bt}=yt,Bt=yt.material;Bt.allowOverride===!0&&H!==null&&(Bt=H),ft.layers.test(q.layers)&&Rh(ft,B,q,_t,Bt,bt)}}function Rh(w,B,q,H,Y,mt){N!==null&&Y.isNodeMaterial&&N.setObject(w,Y),w.onBeforeRender(P,B,q,H,Y,mt),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(P,B,q,H,w,mt),Y.transparent===!0&&Y.side===zn&&Y.forceSinglePass===!1?(Y.side=Ve,Y.needsUpdate=!0,P.renderBufferDirect(q,B,H,Y,w,mt),Y.side=yi,Y.needsUpdate=!0,P.renderBufferDirect(q,B,H,Y,w,mt),Y.side=zn):P.renderBufferDirect(q,B,H,Y,w,mt),w.onAfterRender(P,B,q,H,Y,mt)}function Ih(w){let B=0;for(let q of w)q.texture!==null&&B++;return B}function Os(w,B,q){B.isScene!==!0&&(B=We);let H=Pt.get(w),Y=y.state.lights,mt=y.state.shadowsArray,yt=Y.state.version,ft=tt.getParameters(w,Y.state,mt,B,q,y.state.lightProbeGridArray),_t=tt.getProgramCacheKey(ft),bt=H.programs;H.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?B.environment:null,H.fog=B.fog;let Bt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;H.envMap=T.get(w.envMap||H.environment,Bt),H.envMapRotation=H.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,bt===void 0&&(w.addEventListener("dispose",Jt),bt=new Map,H.programs=bt,H.programVariants=new Map);let kt=bt.get(_t);if(kt!==void 0){if(H.currentProgram===kt&&H.lightsStateVersion===yt)return Bh(w,ft),kt}else ft.uniforms=tt.getUniforms(w),N!==null&&w.isNodeMaterial&&N.build(w,q,ft),w.onBeforeCompile(ft,P),kt=tt.acquireProgram(ft,_t),bt.set(_t,kt),H.uniforms=ft.uniforms;let Mt=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Mt.clippingPlanes=K.uniform),Bh(w,ft),H.needsLights=qf(w),H.lightsStateVersion=yt,H.needsLights&&(Mt.ambientLightColor.value=Y.state.ambient,Mt.lightProbe.value=Y.state.probe,Mt.sunLights.value=Y.state.sun,Mt.sunLightShadows.value=Y.state.sunShadow,Mt.directionalLights.value=Y.state.directional,Mt.directionalLightShadows.value=Y.state.directionalShadow,Mt.spotLights.value=Y.state.spot,Mt.spotLightShadows.value=Y.state.spotShadow,Mt.rectAreaLights.value=Y.state.rectArea,Mt.ltc_1.value=Y.state.rectAreaLTC1,Mt.ltc_2.value=Y.state.rectAreaLTC2,Mt.pointLights.value=Y.state.point,Mt.pointLightShadows.value=Y.state.pointShadow,Mt.hemisphereLights.value=Y.state.hemi,Mt.sunShadowMatrix.value=Y.state.sunShadowMatrix,Mt.sunShadowCascade.value=Y.state.sunShadowCascade,Mt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Mt.spotLightMatrix.value=Y.state.spotLightMatrix,Mt.spotLightMap.value=Y.state.spotLightMap,Mt.pointShadowMatrix.value=Y.state.pointShadowMatrix),H.numLightProbeGrids=Ih(y.state.lightProbeGridArray),H.currentProgram=kt,H.uniformsList=null,kt}function Wf(w,B,q,H,Y){let mt=Pt.get(w),yt=mt.currentProgram.id+","+H+","+Y,ft=mt.programVariants.get(yt);return ft===void 0?(ft=Os(w,B,q),mt.programVariants.set(yt,ft)):(mt.currentProgram=ft,mt.uniformsList=null,mt.outputColorSpace=H,mt.toneMapping=Y),ft}function Lh(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=ws.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function Bh(w,B){let q=Pt.get(w);q.outputColorSpace=B.outputColorSpace,q.batching=B.batching,q.batchingColor=B.batchingColor,q.instancing=B.instancing,q.instancingColor=B.instancingColor,q.instancingMorph=B.instancingMorph,q.skinning=B.skinning,q.morphTargets=B.morphTargets,q.morphNormals=B.morphNormals,q.morphColors=B.morphColors,q.morphTargetsCount=B.morphTargetsCount,q.numClippingPlanes=B.numClippingPlanes,q.numIntersection=B.numClipIntersection,q.vertexAlphas=B.vertexAlphas,q.vertexTangents=B.vertexTangents,q.toneMapping=B.toneMapping}function Xf(w,B,q,H,Y){B.isScene!==!0&&(B=We),Rt.resetTextureUnits();let mt=B.fog,yt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?B.environment:null,ft=Q===null?P.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Vt.workingColorSpace,_t=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,bt=T.get(H.envMap||yt,_t),Bt=H.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,kt=!!q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Mt=!!q.morphAttributes.position,Gt=!!q.morphAttributes.normal,me=!!q.morphAttributes.color,re=kn;H.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(re=P.toneMapping);let ie=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Oe=ie!==void 0?ie.length:0,St=Pt.get(H),Xe=y.state.lights;if(le===!0&&(be===!0||w!==V)){let ce=w===V&&H.id===z;K.setState(H,w,ce)}let Qt=!1,Pi=!1;H.version===St.__version?St.needsLights&&St.lightsStateVersion!==Xe.state.version||Y.isBatchedMesh&&St.batching===!1||!Y.isBatchedMesh&&St.batching===!0||Y.isBatchedMesh&&St.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&St.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&St.instancing===!1||!Y.isInstancedMesh&&St.instancing===!0||Y.isSkinnedMesh&&St.skinning===!1||!Y.isSkinnedMesh&&St.skinning===!0||Y.isInstancedMesh&&St.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&St.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&St.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&St.instancingMorph===!1&&Y.morphTexture!==null||St.envMap!==bt||H.fog===!0&&St.fog!==mt||St.numClippingPlanes!==void 0&&(St.numClippingPlanes!==K.numPlanes||St.numIntersection!==K.numIntersection)||St.vertexAlphas!==Bt||St.vertexTangents!==kt||St.morphTargets!==Mt||St.morphNormals!==Gt||St.morphColors!==me||St.morphTargetsCount!==Oe||St.numLightProbeGrids!==Ih(y.state.lightProbeGridArray)?Qt=!0:(St.outputColorSpace!==ft||St.toneMapping!==re)&&(Pi=!0):(Qt=!0,St.__version=H.version);let Ue=St.currentProgram;(Qt===!0||Pi===!0)&&(Ue=Pi===!0?Wf(H,B,Y,ft,re):Os(H,B,Y),N&&H.isNodeMaterial&&N.onUpdateProgram(H,Ue,St));let kr=!1,ci=!1,Ci=!1,Yt=Ue.getUniforms(),De=St.uniforms;if(pt.useProgram(Ue.program)&&(kr=!0,ci=!0,Ci=!0),H.id!==z&&(z=H.id,ci=!0),kr||V!==w){pt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Yt.setValue(U,"projectionMatrix",w.projectionMatrix),Yt.setValue(U,"viewMatrix",w.matrixWorldInverse);let Te=Yt.map.cameraPosition;Te!==void 0&&Te.setValue(U,Je.setFromMatrixPosition(w.matrixWorld)),ne.logarithmicDepthBuffer&&Yt.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Yt.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),V!==w&&(V=w,ci=!0,Ci=!0)}if(St.needsLights&&(Xe.state.sunShadowMap.length>0&&Yt.setValue(U,"sunShadowMap",Xe.state.sunShadowMap,Rt),Xe.state.directionalShadowMap.length>0&&Yt.setValue(U,"directionalShadowMap",Xe.state.directionalShadowMap,Rt),Xe.state.spotShadowMap.length>0&&Yt.setValue(U,"spotShadowMap",Xe.state.spotShadowMap,Rt),Xe.state.pointShadowMap.length>0&&Yt.setValue(U,"pointShadowMap",Xe.state.pointShadowMap,Rt)),Y.isSkinnedMesh){Yt.setOptional(U,Y,"bindMatrix"),Yt.setOptional(U,Y,"bindMatrixInverse");let ce=Y.skeleton;ce&&(ce.boneTexture===null&&ce.computeBoneTexture(),Yt.setValue(U,"boneTexture",ce.boneTexture,Rt))}Y.isBatchedMesh&&(Yt.setOptional(U,Y,"batchingTexture"),Yt.setValue(U,"batchingTexture",Y._matricesTexture,Rt),Yt.setOptional(U,Y,"batchingIdTexture"),Yt.setValue(U,"batchingIdTexture",Y._indirectTexture,Rt),Yt.setOptional(U,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Yt.setValue(U,"batchingColorTexture",Y._colorsTexture,Rt));let vn=q.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&j.update(Y,q,Ue),(ci||St.receiveShadow!==Y.receiveShadow)&&(St.receiveShadow=Y.receiveShadow,Yt.setValue(U,"receiveShadow",Y.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&B.environment!==null&&(De.envMapIntensity.value=B.environmentIntensity),De.dfgLUT!==void 0&&(De.dfgLUT.value=D1()),ci){if(Yt.setValue(U,"toneMappingExposure",P.toneMappingExposure),St.needsLights&&Yf(De,Ci),mt&&H.fog===!0&&lt.refreshFogUniforms(De,mt),lt.refreshMaterialUniforms(De,H,at,vt,y.state.transmissionRenderTarget[w.id]),St.needsLights&&St.numLightProbeGrids>0){let ce=v,Te=0;for(let Yn of y.state.lightProbeGridArray)Yn.texture!==null&&(ce.textures[Te]=Yn.texture,ce.min[Te]=Yn.boundingBox.min,ce.max[Te]=Yn.boundingBox.max,ce.resolution[Te]=Yn.resolution,Te++);for(let Yn in ce)ce[Yn].length=Te;De.probesSH.value=ce.textures,De.probesMin.value=ce.min,De.probesMax.value=ce.max,De.probesResolution.value=ce.resolution}ws.upload(U,Lh(St),De,Rt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ws.upload(U,Lh(St),De,Rt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Yt.setValue(U,"center",Y.center),Yt.setValue(U,"modelViewMatrix",Y.modelViewMatrix),Yt.setValue(U,"normalMatrix",Y.normalMatrix),Yt.setValue(U,"modelMatrix",Y.matrixWorld),H.uniformsGroups!==void 0){let ce=H.uniformsGroups;for(let Te=0,Yn=ce.length;Te<Yn;Te++){let Oh=ce[Te];Tt.update(Oh,Ue),Tt.bind(Oh,Ue)}}return Ue}function Yf(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.sunLights.needsUpdate=B,w.sunLightShadows.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function qf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(w,B,q){let H=Pt.get(w);H.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Pt.get(w.texture).__webglTexture=B,Pt.get(w.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){let q=Pt.get(w);q.__webglFramebuffer=B,q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,q=0){Q=w,F=B,O=q;let H=null,Y=!1,mt=!1;if(w){let ft=Pt.get(w);if(ft.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(U.FRAMEBUFFER,ft.__webglFramebuffer),Z.copy(w.viewport),rt.copy(w.scissor),dt=w.scissorTest,pt.viewport(Z),pt.scissor(rt),pt.setScissorTest(dt),z=-1;return}else if(ft.__webglFramebuffer===void 0)Rt.setupRenderTarget(w);else if(ft.__hasExternalTextures)Rt.rebindTextures(w,Pt.get(w.texture).__webglTexture,Pt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Bt=w.depthTexture;if(ft.__boundDepthTexture!==Bt){if(Bt!==null&&Pt.has(Bt)&&(w.width!==Bt.image.width||w.height!==Bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Rt.setupDepthRenderbuffer(w)}}let _t=w.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(mt=!0);let bt=Pt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(bt[B])?H=bt[B][q]:H=bt[B],Y=!0):w.samples>0&&Rt.useMultisampledRTT(w)===!1?H=Pt.get(w).__webglMultisampledFramebuffer:Array.isArray(bt)?H=bt[q]:H=bt,Z.copy(w.viewport),rt.copy(w.scissor),dt=w.scissorTest}else Z.copy(wt).multiplyScalar(at).floor(),rt.copy(zt).multiplyScalar(at).floor(),dt=qt;if(q!==0&&(H=G),pt.bindFramebuffer(U.FRAMEBUFFER,H)&&pt.drawBuffers(w,H),pt.viewport(Z),pt.scissor(rt),pt.setScissorTest(dt),Y){let ft=Pt.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+B,ft.__webglTexture,q)}else if(mt){let ft=B;for(let _t=0;_t<w.textures.length;_t++){let bt=Pt.get(w.textures[_t]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+_t,bt.__webglTexture,q,ft)}}else if(w!==null&&q!==0){let ft=Pt.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ft.__webglTexture,q)}z=-1};function Nh(w){let B=Pt.get(w);return(B.__readFormat!==w.format||B.__readType!==w.type)&&(B.__readFormat=w.format,B.__readType=w.type,B.__formatReadable=ne.textureFormatReadable(w.format),B.__typeReadable=ne.textureTypeReadable(w.type)),B}this.readRenderTargetPixels=function(w,B,q,H,Y,mt,yt,ft=0){if(!(w&&w.isWebGLRenderTarget)){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Pt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&yt!==void 0&&(_t=_t[yt],Array.isArray(_t)&&(_t=_t[0])),_t){pt.bindFramebuffer(U.FRAMEBUFFER,_t);try{let bt=w.textures[ft],Bt=bt.format,kt=bt.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ft);let Mt=Nh(bt);if(Mt.__formatReadable===!1){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Mt.__typeReadable===!1){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-H&&q>=0&&q<=w.height-Y&&U.readPixels(B,q,H,Y,ot.convert(Bt),ot.convert(kt),mt)}finally{let bt=Q!==null?Pt.get(Q).__webglFramebuffer:null;pt.bindFramebuffer(U.FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(w,B,q,H,Y,mt,yt,ft=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Pt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&yt!==void 0&&(_t=_t[yt],Array.isArray(_t)&&(_t=_t[0])),_t)if(B>=0&&B<=w.width-H&&q>=0&&q<=w.height-Y){pt.bindFramebuffer(U.FRAMEBUFFER,_t);let bt=w.textures[ft],Bt=bt.format,kt=bt.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ft);let Mt=Nh(bt);if(Mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Gt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Gt),U.bufferData(U.PIXEL_PACK_BUFFER,mt.byteLength,U.STREAM_READ),U.readPixels(B,q,H,Y,ot.convert(Bt),ot.convert(kt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let me=Q!==null?Pt.get(Q).__webglFramebuffer:null;pt.bindFramebuffer(U.FRAMEBUFFER,me);let re=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Qu(U,re,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Gt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,mt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Gt),U.deleteSync(re),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,B=null,q=0){let H=Math.pow(2,-q),Y=Math.floor(w.image.width*H),mt=Math.floor(w.image.height*H),yt=B!==null?B.x:0,ft=B!==null?B.y:0;Rt.setTexture2D(w,0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,yt,ft,Y,mt),pt.unbindTexture()},this.copyTextureToTexture=function(w,B,q=null,H=null,Y=0,mt=0){let yt,ft,_t,bt,Bt,kt,Mt,Gt,me,re=w.isCompressedTexture?w.mipmaps[mt]:w.image;if(q!==null)yt=q.max.x-q.min.x,ft=q.max.y-q.min.y,_t=q.isBox3?q.max.z-q.min.z:1,bt=q.min.x,Bt=q.min.y,kt=q.isBox3?q.min.z:0;else{let Yt=Math.pow(2,-Y);yt=Math.floor(re.width*Yt),ft=Math.floor(re.height*Yt),w.isDataArrayTexture?_t=re.depth:w.isData3DTexture?_t=Math.floor(re.depth*Yt):_t=1,bt=0,Bt=0,kt=0}H!==null?(Mt=H.x,Gt=H.y,me=H.z):(Mt=0,Gt=0,me=0);let ie=ot.convert(B.format),Oe=ot.convert(B.type),St;B.isData3DTexture?(Rt.setTexture3D(B,0),St=U.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Rt.setTexture2DArray(B,0),St=U.TEXTURE_2D_ARRAY):(Rt.setTexture2D(B,0),St=U.TEXTURE_2D),pt.activeTexture(U.TEXTURE0),pt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,B.flipY),pt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),pt.pixelStorei(U.UNPACK_ALIGNMENT,B.unpackAlignment);let Xe=pt.getParameter(U.UNPACK_ROW_LENGTH),Qt=pt.getParameter(U.UNPACK_IMAGE_HEIGHT),Pi=pt.getParameter(U.UNPACK_SKIP_PIXELS),Ue=pt.getParameter(U.UNPACK_SKIP_ROWS),kr=pt.getParameter(U.UNPACK_SKIP_IMAGES);pt.pixelStorei(U.UNPACK_ROW_LENGTH,re.width),pt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,re.height),pt.pixelStorei(U.UNPACK_SKIP_PIXELS,bt),pt.pixelStorei(U.UNPACK_SKIP_ROWS,Bt),pt.pixelStorei(U.UNPACK_SKIP_IMAGES,kt);let ci=w.isDataArrayTexture||w.isData3DTexture,Ci=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){let Yt=Pt.get(w),De=Pt.get(B),vn=Pt.get(Yt.__renderTarget),ce=Pt.get(De.__renderTarget);pt.bindFramebuffer(U.READ_FRAMEBUFFER,vn.__webglFramebuffer),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let Te=0;Te<_t;Te++)ci&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pt.get(w).__webglTexture,Y,kt+Te),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pt.get(B).__webglTexture,mt,me+Te)),U.blitFramebuffer(bt,Bt,bt+yt,Bt+ft,Mt,Gt,Mt+yt,Gt+ft,U.DEPTH_BUFFER_BIT,U.NEAREST);pt.bindFramebuffer(U.READ_FRAMEBUFFER,null),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Y!==0||w.isRenderTargetTexture||Pt.has(w)){let Yt=Pt.get(w),De=Pt.get(B);pt.bindFramebuffer(U.READ_FRAMEBUFFER,R),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,L);for(let vn=0;vn<_t;vn++)ci?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Yt.__webglTexture,Y,kt+vn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Yt.__webglTexture,Y),Ci?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,De.__webglTexture,mt,me+vn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,De.__webglTexture,mt),Y!==0?U.blitFramebuffer(bt,Bt,bt+yt,Bt+ft,Mt,Gt,Mt+yt,Gt+ft,U.COLOR_BUFFER_BIT,U.NEAREST):Ci?U.copyTexSubImage3D(St,mt,Mt,Gt,me+vn,bt,Bt,yt,ft):U.copyTexSubImage2D(St,mt,Mt,Gt,bt,Bt,yt,ft);pt.bindFramebuffer(U.READ_FRAMEBUFFER,null),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ci?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(St,mt,Mt,Gt,me,yt,ft,_t,ie,Oe,re.data):B.isCompressedArrayTexture?U.compressedTexSubImage3D(St,mt,Mt,Gt,me,yt,ft,_t,ie,re.data):U.texSubImage3D(St,mt,Mt,Gt,me,yt,ft,_t,ie,Oe,re):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,mt,Mt,Gt,yt,ft,ie,Oe,re.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,mt,Mt,Gt,re.width,re.height,ie,re.data):U.texSubImage2D(U.TEXTURE_2D,mt,Mt,Gt,yt,ft,ie,Oe,re);pt.pixelStorei(U.UNPACK_ROW_LENGTH,Xe),pt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Qt),pt.pixelStorei(U.UNPACK_SKIP_PIXELS,Pi),pt.pixelStorei(U.UNPACK_SKIP_ROWS,Ue),pt.pixelStorei(U.UNPACK_SKIP_IMAGES,kr),mt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&U.generateMipmap(St),pt.unbindTexture()},this.initRenderTarget=function(w){Pt.get(w).__webglFramebuffer===void 0&&Rt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Rt.setTextureCube(w,0):w.isData3DTexture?Rt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Rt.setTexture2DArray(w,0):Rt.setTexture2D(w,0),pt.unbindTexture()},this.resetState=function(){F=0,O=0,Q=null,pt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Vt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Vt._getUnpackColorSpace()}};var Qc=[{half:.205,core:.2,bay:.18,ramp:.191,wide:2.05},{half:.35,core:.3,bay:.274,ramp:.279,wide:2.7},{half:.3,core:.27,bay:.25,ramp:.2,wide:3}],I1={half:.25,core:.27,bay:.25,ramp:.2,wide:3.6},L1=[{half:.18,core:.2,bay:.18,ramp:.18,wide:2.4},{half:.205,core:.2,bay:.2,ramp:.2,wide:2.5},{half:.19,core:.18,bay:.19,ramp:.19,wide:2.4}],si={x:.04,y:-.004,z:.03,speed:27,until:1.9},rn=n=>n.medic==="carrier"&&!n.f.family,Nd=n=>n.medic==="freighter",Mi=n=>rn(n)?I1:Nd(n)?L1[n.f.family]:Qc[n.f.family],ko=n=>rn(n)?12:Nd(n)?13+n.f.family:n.f.family*4+n.rank-1;var ve=(n,t,e)=>new k(n,t,e),Si=1.85,Zc=[0,.0125,.0105,.0095,.0085],Ho={barrel:.092,race:.036,arc:2.24,dip:.17};function $c(n,t,e){return n.some(([i,s,r])=>{let a=s<0?-1:1,o=t.x-i,l=t.z-r,c=Math.hypot(o,l);return(t.y-s)*a<-.03-c*Ho.dip-e?!1:c<Ho.race+.012+e?!0:c>Ho.barrel+.008+e?!1:Math.abs(Math.atan2(l,o))<Ho.arc+Math.asin(Math.min(1,(e+.012)/c))})}var Fd=ve(),B1=ve(),N1=ve(),O1=ve(),LM=ve(),U1=.012,Ps=128,zd=[["x",1,2],["y",2,0],["z",0,1]],Wo=n=>Math.max(0,Math.min(Ps-1,Math.floor(n/U1)+Ps/2));function F1({p:n,zone:t,color:e,solids:i}){let s=zd.map(()=>Array(Ps*Ps)),r=new Int32Array(n.length/9),a=[0,0,0],o=[0,0,0];for(let[l,{start:c,end:h}]of i.entries())for(let d=c/3;d<h/3;d++){let p=d*9;if(r[d]=l,!(t[d*3]>31||t[d*3]<0)){for(let A=0;A<3;A++){let g=n[p+A],_=n[p+A+3],u=n[p+A+6];a[A]=Wo(g<_?g<u?g:u:_<u?_:u),o[A]=Wo(g>_?g>u?g:u:_>u?_:u)}for(let A=0;A<3;A++){let g=(A+1)%3,_=(A+2)%3,u=s[A];for(let f=a[g];f<=o[g];f++)for(let x=a[_];x<=o[_];x++){let M=f*Ps+x;u[M]?u[M].push(d):u[M]=[d]}}}}return{p:n,zone:t,color:e,solids:i,grids:s,owner:r}}function Cs({p:n,color:t,grids:e,owner:i},s,r){let a=r.x?0:r.y?1:2,[o,l,c]=zd[a],h=r[o],d=[],p=[s.x,s.y,s.z],A=p[l],g=p[c],_=e[a][Wo(A)*Ps+Wo(g)];if(!_)return null;for(let x=0;x<_.length;x++){let M=_[x],v=M*9,E=n[v+l]-A,y=n[v+l+3]-A,m=n[v+l+6]-A;if(E>0&&y>0&&m>0||E<0&&y<0&&m<0)continue;let S=n[v+c]-g,C=n[v+c+3]-g,P=n[v+c+6]-g;if(S>0&&C>0&&P>0||S<0&&C<0&&P<0)continue;let D=y*P-C*m,N=m*S-P*E,G=E*C-S*y,R=D+N+G;if(!R||(R>0?D<0||N<0||G<0:D>0||N>0||G>0))continue;let L=((n[v+a]*D+n[v+a+3]*N+n[v+a+6]*G)/R-p[a])*h;L>=0&&d.push({d:L,into:R*h<0,start:i[M],lamp:Math.max(t[v],t[v+1],t[v+2])>1})}if(!d.length)return null;d.sort((x,M)=>x.d-M.d);let u=0,f=d[0].d;for(let[x,M]of d.entries()){let v=!1;for(let E=x-1;E>=0&&M.d-d[E].d<1e-6;E--)d[E].start===M.start&&d[E].into===M.into&&(v=!0);if(!v){if(u<=0&&M.d>f+8e-4)break;u+=M.into?1:-1,f=M.d}}return{d:d[0].d,thick:f-d[0].d,lamp:d[0].lamp}}function z1({p:n,zone:t,solids:e},i,s){let r=new gi(i,s);for(let{box:a,start:o,end:l}of e)if(r.intersectsBox(a)){for(let c=o*3;c<l*3;c+=9)if(t[c/3]<32&&r.intersectTriangle(Fd.fromArray(n,c),B1.fromArray(n,c+3),N1.fromArray(n,c+6),!1,O1))return!0}return!1}var Xo=Array.from({length:8},(n,t)=>[Math.cos(t*Math.PI/4),Math.sin(t*Math.PI/4)]),Kc=n=>{let t=n.x?ve(0,1,0):ve(1,0,0);return[t,n.clone().cross(t)]},Ts={thick:2.6,foot:2.15,rise:.7,tries:[[1,.95],[1,1.7],[.72,1.3],[.72,2.3],[.52,1.6],[.52,2.6],[.4,1.6],[.4,3]]},kd=(n,t,e)=>Cs(n,t.clone().addScaledVector(e,.8),e.clone().negate());function Od(n,t,e,i,s,r,a=kd(n,e,i)){if(!a||a.d>.795||a.lamp||a.thick<Ts.thick*s)return null;let o=e.clone().addScaledVector(i,.8),l=i.clone().negate(),c=o.clone().addScaledVector(i,-a.d),[h,d]=Kc(i);if(!Gd(t,c,i,s))return null;let p=0,A=a.d+a.thick;for(let g of[Ts.foot,Ts.foot*.9])for(let[_,u]of Xo){let f=Cs(n,o.clone().addScaledVector(h,_*s*g).addScaledVector(d,u*s*g),l);if(!f||f.lamp||f.d<a.d-Ts.rise*s||f.d>a.d+r*s||f.thick<Ts.thick*s*.75)return null;p=Math.max(p,f.d-a.d),A=Math.min(A,f.d+f.thick)}if(c.skirt=Math.max(1.3,p/s+.25),a.d+c.skirt*s>A)return null;for(let[g,_]of Xo){let u=Cs(n,o.clone().addScaledVector(h,g*s*4.4).addScaledVector(d,_*s*4.4),l);if(u&&u.d<a.d-s*1.5)return null}return c}function Gd(n,t,e,i){for(let s=0;s<=10;s+=2)if($c(n,Fd.copy(t).addScaledVector(e,s*i),i*2))return!1;return!0}function Ud(n,t,e,i){let[s,r]=Kc(e);for(let a of[0,.13])for(let[o,l]of a?Xo:[[0,0],...Xo]){let c=t.clone().addScaledVector(s,o*i).addScaledVector(r,l*i).addScaledVector(e,i*.2);if(a?z1(n,c,e.clone().addScaledVector(s,o*a).addScaledVector(r,l*a).normalize()):Cs(n,c,e))return!1}return!0}var fn=(n,t,e)=>Array.from({length:Math.round(Math.abs(t-n)/e)+1},(i,s)=>n+Math.sign(t-n)*e*s);function BM(n,t,e,i,s=!0){let r=n.thrusters=[],{mounts:a,ramp:o,cargo:l}=n,c=F1({p:n.p,zone:n.zone,color:n.c,solids:[...n.solids]}),h=Zc[e],d=_=>r.every(u=>u.distanceTo(_)>h*7)&&(!l||_.x<l[0]||_.x>l[1])&&(!o||Math.hypot(_.x-o[0],_.y-o[1],Math.abs(_.z)-Math.abs(o[2]))>.045)&&n.engines.every(u=>Math.hypot(_.x-u.x,_.y-u.y,_.z-u.z)>u.size*.8+h*3),p=(_,u,f=null)=>{let x=_.clone().addScaledVector(u,Si*h);r.push(Object.assign(x,{dx:u.x,dy:u.y,dz:u.z,size:h,seat:_,pod:f,skirt:_.skirt}))},A=(_,u)=>{let f=new Map;for(let[x,M]of Ts.tries)for(let[v,[E,y,m]]of u.entries()){let S=[];h=Zc[e]*x;for(let C of[1,-1]){let P=ve(_[0],_[1],_[2]*C),D=ve(E,y,m*C),N=v*C||C/2;f.has(N)||f.set(N,kd(c,D,P));let G=Od(c,a,D,P,h,M,f.get(N));if(!G||!d(G)||!Ud(c,G.clone().addScaledVector(P,Si*h),P,h))break;S.push([G,P])}if(!(S.length<2||Math.abs(S[0][0].y-S[1][0].y)+Math.abs(S[0][0].z+S[1][0].z)>.02)){for(let[C,P]of S)p(C,P);return!0}}return!1},g=(_,u,f)=>_.flatMap(x=>u.map(M=>[x,M,f(x,M)])).sort((x,M)=>M[2]-x[2]);for(let _ of[1,-1]){A([0,0,1],g(fn(.44*_,.14*_,.02),fn(-.07,.07,.01),(u,f)=>Math.abs(u)-Math.abs(f)*1.2).map(([u,f])=>[u,f,0]));for(let u of[1,-1])A([0,u,0],g(fn(.44*_,.12*_,.02),fn(.02,.31,.0145),(f,x)=>Math.abs(f)-x*.15).map(([f,x])=>[f,0,x]))}for(let _ of[1,-1])A([0,_,0],g(fn(-.24,.12,.03),fn(.05,.31,.0145),(u,f)=>f-Math.abs(u+.05)*.5).map(([u,f])=>[u,0,f]));if(!A([1,0,0],g(fn(.03,.29,.0145),fn(-.05,.05,.01),(_,u)=>{let f=Cs(c,ve(.8,u,_),ve(-1,0,0));return f?.8-f.d-Math.abs(u):-9}).slice(0,90).map(([_,u])=>[0,u,_]))){let _=ve(1,0,0),u=g(fn(.42,-.3,.02),fn(-.108,.108,.012),(v,E)=>v-Math.abs(E)).map(([v,E])=>[v,E,0,0]),f=[-1,1].flatMap(v=>g(fn(.42,-.3,.02),fn(.03,.29,.013),(E,y)=>E-y*.3).map(([E,y])=>[E,0,y,v])),x=(v,E,y,m)=>{let S=[];for(let C of[1,-1]){let P=ve(0,m,m?0:C),D=Od(c,a,ve(v,E,y*C),P,h,2.2);if(!D||!d(D))return null;D.addScaledVector(P,h*1.15);for(let N of[1.2,2.4,3.6]){let G=Cs(c,D.clone().addScaledVector(_,-N*h).addScaledVector(P,.8),P.clone().negate());if(!G||G.d-.8>h*1.45||G.thick<h)return null}if(!Gd(a,D,_,h)||!Ud(c,D.clone().addScaledVector(_,Si*h),_,h))return null;S.push(D)}return S},M=null;for(let v of[.8,.55,.42]){h=Zc[e]*v;for(let E of[...u,...f])if(M=x(...E))break;if(M){for(let E of M)p(E,_,!0);break}}}for(let _ of r){let u=k1(n,_);[H1,W1,X1][t.family](u,i,_.pod,s,-_.skirt),u.done()}}function k1(n,{seat:t,dx:e,dy:i,dz:s,size:r}){let a=ve(e,i,s),[o,l]=Kc(a),c=Yo(n.layout,t),h=ve(),d=ve(),p=ve(),A=(u,f,x,M=1)=>t.clone().addScaledVector(a,u*r).addScaledVector(o,Math.cos(x)*f*M*r).addScaledVector(l,Math.sin(x)*f*r),g=(u,f,x,M=!1)=>{h.set(0,0,0);for(let E of u)h.add(E);h.divideScalar(u.length),d.subVectors(u[1],u[0]).cross(p.subVectors(u[2],u[0]));let v=d.dot(h.sub(x))>0;n.poly(v===M?[...u].reverse():u,f,c)},_=n.p.length/3;return{at:A,face:g,lathe(u,f,{inward:x=!1,stretch:M=1,phase:v=0,cap:E=null}={}){for(let y=1;y<u.length;y++)for(let m=0;m<f;m++){let S=v+m*2*Math.PI/f,C=v+(m+1)*2*Math.PI/f,[P,D]=u[y-1],[N,G,R]=u[y],L=Math.abs(P-N)<1e-6,F=A(L?P-(x?-1:1):(P+N)*.5-(D-G)*(D+G)*.5/(N-P||1),0,0);g([A(P,D,S,M),A(N,G,S,M),A(N,G,C,M),A(P,D,C,M)],R,F,x)}if(E!==null){let[y,m]=u.at(-1);g(Array.from({length:f},(S,C)=>A(y,m,v+C*2*Math.PI/f,M)),E,A(y-1,0,0))}},body(u,f,x=!1){let M=ve(),v=u[0].length;u.flat().forEach(E=>M.add(E)),M.divideScalar(u.length*v);for(let E=1;E<u.length;E++)for(let y=0;y<v;y++){let m=(y+1)%v;g([u[E-1][y],u[E][y],u[E][m],u[E-1][m]],f[(E+y)%f.length],M)}x&&g(u[0],f[0],M),(x||u.at(-1).length>4)&&g(u.at(-1),f[0],M)},done(){let u=new hn,f=n.p.length/3;for(let x=_;x<f;x++)u.expandByPoint(h.fromArray(n.p,x*3));n.solids.push({box:u,start:_,end:f,jet:!0})}}}var Sr=Math.PI*2,G1=9205840,V1=4609135;function H1(n,t,e,i,s){let r=i?11:7;if(e?n.lathe([[-4.9,.3,8488325],[-3.7,1.05,8488325],[-2,1.55,8488325],[.12,1.5,5988968]],8,{cap:3159612}):n.lathe([[s,1.82,3159612],[.12,1.82,3159612],[.32,1.64,5988968]],8,{stretch:1.18,phase:Sr/16,cap:5988968}),n.lathe([[.1,1.22,8488325],[.7,1.04,8488325]],r,{cap:3159612}),n.lathe([[.5,.5,3159612],[1.1,.68,5988968],[1.56,.91,G1],[Si,1,V1],[Si,.87,1382686]],r),n.lathe([[Si,.87,1382686],[1.3,.66,1382686],[.8,.3,527376]],r,{inward:!0,cap:527376}),!!i){for(let a=0;a<4;a++){let o=(a+.5)*Sr/4,l=c=>[n.at(.3,1.62,o+c*.055),n.at(1.02,1.02,o+c*.09),n.at(1.32,.76,o+c*.11),n.at(.3,.5,o+c*.17)];n.body([l(-1),l(1)],[3159612,5988968],!0)}if(!e)for(let a of[0,Math.PI]){let l=(c,h)=>Array.from({length:6},(d,p)=>{let A=p*Sr/6;return n.at(c,Math.hypot(1.56+Math.cos(A)*h,Math.sin(A)*h),a+Math.atan2(Math.sin(A)*h,1.56+Math.cos(A)*h))});n.body([l(.2,.2),l(.96,.34)],[3159612,1382686])}}}function W1(n,t,e,i,s){let r=i?11:8;e?n.lathe([[-5.1,.2,11507330],[-3.7,1,11507330],[-2,1.55,10123342],[.3,1.42,11507330],[.74,1.2,10123342]],r,{cap:3159612}):n.lathe([[s,2.12,11507330],[-.05,2.05,11507330],[.34,1.7,11507330],[.7,1.28,10123342]],r,{cap:3159612}),n.lathe([[1.5,.8,3877410],[.8,.42,2890776]],r,{inward:!0,cap:527376});let a=6;for(let o=0;o<a;o++){let l=o*Sr/a,c=o%2*.07,h=(d,p,A,g)=>[n.at(d,p,l-A),n.at(d,p*1.03,l),n.at(d,p,l+A),n.at(d,p-g,l)];n.body([h(.4,1.3+c,.6,.3),h(1.05,1.33+c,.6,.24),h(1.6,1.08+c,.36,.15),h(Si+.12,.93+c,.07,.05)],o%2?[11507330]:[10123342])}}function X1(n,t,e,i,s){e?n.lathe([[-5.2,.1,4012880],[-3,1.35,4012880],[-.6,1.66,2499887],[.2,1.3,4012880]],6,{cap:2499887}):n.lathe([[s,2.05,2499887],[.05,1.9,4012880],[.36,1.4,2499887]],6,{cap:2499887});let o=t.clone().multiplyScalar(1.25/Math.max(t.r,t.g,t.b,.01));n.lathe([[.2,.62,o],[.62,.66,o],[1.12,.06,o]],6);for(let l=0;l<6;l++){let c=(l+.5)*Sr/6,h=l%2?1:.76,d=(p,A,g,_)=>[n.at(p,A+_,c),n.at(p,A,c+g),n.at(p,A-_*.7,c),n.at(p,A,c-g)];n.body([d(.1,1.02,.2,.16),d(.8*h,1.24,.3,.24),d((Si+.35)*h,1.42,.02,.02)],l%2?[4012880,2499887]:[2499887,4012880])}}var{min:br,max:wr,exp:Y1,abs:qo,sqrt:Vd,ceil:q1,round:Q1}=Math,qe=9,jc=.06,th=.08,eh=.08,nh=.68,ih=.8,Xd=n=>(n=br(1,wr(0,n)),n*n*(3-2*n)),kM=(n,t)=>Xd((t-jc-th*n)/eh)*(nh+ih*t),Z1=nh+ih,J1=n=>jc+th*n+eh/2;function Yd(n,t){let e=0,i=n.length-1;if(t<=n[0][0])return n[0][1];if(t>=n[i][0])return n[i][1];for(;i-e>1;){let l=e+i>>1;n[l][0]<=t?e=l:i=l}let[s,r]=n[e],[a,o]=n[i];return r+(o-r)*(t-s)/(a-s)}var Hd=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)},GM=(n,t,e)=>1-.8*Hd(.5,.75,n)*Hd(.3,.5,Math.sin(e*9.7+t*1.9)*Math.sin(e*3.1+t*3.7)),$1=2.4;function VM(n,t,e,i){let s=[...new Set([...Array.from({length:q1(i*10)+1},(h,d)=>d/10),...n.map(h=>h.t),i])].filter(h=>h<=i).sort((h,d)=>h-d),r=[],a=[],o=0,l=null,c=0;for(let h of s){let d=br(1,wr(0,1-(t+a.reduce((p,A)=>p+A.pull*(1-Xd((h-A.t)/$1)),0))/e));for(r.push([h,l=l===null?d:l+(d-l)*(1-Y1(-(d>l?5:1.6)*(h-c)))]),c=h;o<n.length&&n[o].t<=h;o++)t=n[o].hp,n[o].pull&&a.push(n[o])}return r}function HM(n){let t=[];for(let e=1;e<n.length;e++)for(let i=0;i<qe;i++){let s=J1(i),[r,a]=n[e-1],[o,l]=n[e];a<s&&l>=s&&t.push({t:r+(o-r)*(s-a)/(l-a),i})}return t}var WM=n=>16*((n.wear>0?Q1(br(1,n.wear)*255)+256*((n.dent??0)%16):0)+4096*(n.refit??0)),te=(n=0,t=0,e=0)=>new k(n,t,e),Wd=[0,.034,.034,.034,.031],K1=[1.05,.8,1.15,.84,1.05,.78,1.2,.86,1.1];function XM(n,t,e,i=[0,1,2,3]){let s=Array.from({length:hi},(L,F)=>pn(`${e}/${F}`)),r=qe*2.4,a=n.p,o=n.zone,l=te(),c=te(),h=te(),d=te(),p=te(),A=L=>{l.fromArray(a,L*3),c.fromArray(a,L*3+3),h.fromArray(a,L*3+6)};function g(L,F,O,Q=1/0,z=!1){let{x:V,y:Z,z:rt}=F,{x:dt,y:X,z:et}=O,nt=Q,vt=-1;for(let at=0;at<L.length;at++){let Et=L[at]*3,$t=a[Et],wt=a[Et+1],zt=a[Et+2],qt=a[Et+3]-$t,Ot=a[Et+4]-wt,pe=a[Et+5]-zt,le=a[Et+6]-$t,be=a[Et+7]-wt,ee=a[Et+8]-zt,Je=X*ee-et*be,Ae=et*le-dt*ee,We=dt*be-X*le,we=qt*Je+Ot*Ae+pe*We;if(we<1e-14&&we>-1e-14)continue;let Be=V-$t,U=Z-wt,Ne=rt-zt,Kt=(Be*Je+U*Ae+Ne*We)/we;if(Kt<0||Kt>1)continue;let ne=U*pe-Ne*Ot,pt=Ne*qt-Be*pe,de=Be*Ot-U*qt,Pt=(dt*ne+X*pt+et*de)/we;if(Pt<0||Kt+Pt>1)continue;let Rt=(le*ne+be*pt+ee*de)/we;if(Rt>1e-5&&Rt<nt&&(nt=Rt,vt=L[at],z))break}return vt<0?null:{t:nt,i:vt}}let _=n.solids.filter(L=>!L.jet).map(L=>{let{min:F,max:O}=L.box;return{...L,skin:null,lo:[F.x,F.y,F.z],hi:[O.x,O.y,O.z],long:wr(O.x-F.x,O.y-F.y,O.z-F.z)}}),u=L=>{if(!L.skin){L.skin=[];for(let F=L.start;F<L.end;F+=3)o[F]<32&&L.skin.push(F)}return L.skin};function f(L,F){let O=[],[Q,z,V]=[L.x-F,L.y-F,L.z-F],[Z,rt,dt]=[L.x+F,L.y+F,L.z+F];for(let X of _)if(X.lo[0]<=Z&&X.hi[0]>=Q&&X.lo[1]<=rt&&X.hi[1]>=z&&X.lo[2]<=dt&&X.hi[2]>=V)for(let et of u(X)){let nt=et*3;a[nt]>Z&&a[nt+3]>Z&&a[nt+6]>Z||a[nt]<Q&&a[nt+3]<Q&&a[nt+6]<Q||a[nt+1]>rt&&a[nt+4]>rt&&a[nt+7]>rt||a[nt+1]<z&&a[nt+4]<z&&a[nt+7]<z||a[nt+2]>dt&&a[nt+5]>dt&&a[nt+8]>dt||a[nt+2]<V&&a[nt+5]<V&&a[nt+8]<V||O.push(et)}return O}function x(L,F){let O=[L.x,L.y,L.z],Q=[F.x||1e-9,F.y||1e-9,F.z||1e-9];for(let z of _){let V=0,Z=1;for(let rt=0;rt<3;rt++){let dt=(z.lo[rt]-O[rt])/Q[rt],X=(z.hi[rt]-O[rt])/Q[rt];dt<X?(dt>V&&(V=dt),X<Z&&(Z=X)):(X>V&&(V=X),dt<Z&&(Z=dt))}if(V<=Z&&g(u(z),L,F,1,!0))return!0}return!1}let M=[],v=[],E=0;for(let L of _)if(!(L.long<.1))for(let F=L.start;F<L.end;F+=3){if(o[F]>31||n.nozzle[F*2]<2)continue;let O=F*3,Q=a[O+3]-a[O],z=a[O+4]-a[O+1],V=a[O+5]-a[O+2],Z=a[O+6]-a[O],rt=a[O+7]-a[O+1],dt=a[O+8]-a[O+2],X=z*dt-V*rt,et=V*Z-Q*dt,nt=Q*rt-z*Z,vt=Vd(X*X+et*et+nt*nt)/2;vt<1e-6||(E+=vt,M.push(F),v.push(E))}let y=L=>{let F=L()*E,O=0,Q=v.length-1;for(;O<Q;){let z=O+Q>>1;v[z]<F?O=z+1:Q=z}return M[O]},m=Wd[t]*1.15,S=te(),C=te(),P=te(),D=te(),N=L=>n.mounts.every(([F,O,Q])=>Math.hypot(L.x-F,L.y-O,L.z-Q)>m+.046)&&n.engines.every(F=>Math.hypot(L.x-F.x,L.y-F.y,L.z-F.z)>m+F.size*.75)&&(n.thrusters??[]).every(F=>Math.hypot(L.x-F.x,L.y-F.y,L.z-F.z)>m*1.2)&&(!n.ramp||Math.hypot(L.x-n.ramp[0],L.y-n.ramp[1],qo(L.z)-n.ramp[2])>m*1.3),G=()=>({p:te(),n:te(0,1,0),r:0}),R=Array.from({length:hi},(L,F)=>{if(!i.some(V=>V%hi===F))return Array.from({length:qe},G);let O=s[F],Q=[],z=[];for(let[V,Z,rt]of[[7,-.15,200],[5,-.5,200],[3,-1,600]]){for(let dt=0;dt<rt&&Q.length<r;dt++){let X=y(O);A(X);let et=Vd(O()),nt=O(),vt=te().addScaledVector(l,1-et).addScaledVector(c,et*(1-nt)).addScaledVector(h,et*nt);if(d.subVectors(c,l).cross(p.subVectors(h,l)).normalize(),d.y<Z||vt.x<-.44||!N(vt)||Q.some(wt=>wt.p.distanceTo(vt)<m*.55))continue;let at=d.clone();if(x(P.copy(vt).addScaledVector(at,.002),at))continue;S.set(1,0,0),qo(at.x)>.8&&S.set(0,0,1),S.cross(at).normalize(),C.crossVectors(at,S),D.copy(at).negate();let Et=f(vt,m*1.1),$t=0;for(let wt=0;wt<8;wt++){let zt=wt*Math.PI/4;g(Et,P.copy(vt).addScaledVector(at,m*.55).addScaledVector(S,Math.cos(zt)*m*.85).addScaledVector(C,Math.sin(zt)*m*.85),D,m*1.1,!0)&&$t++}$t>=V&&Q.push({p:vt,n:at,held:$t})}if(Q.length>=qe*1.5)break}for(let V=0;V<qe&&Q.length;V++){let Z=null,rt=-1/0;for(let dt of Q){let X=z.length?br(...z.map(nt=>nt.p.distanceTo(dt.p))):.3,et=br(X,.3)*3+.045*dt.held+.3*dt.n.y-(V<2?qo(dt.p.x)*.7:0)+O()*.25-(X<m*2.3?4:0);et>rt&&(rt=et,Z=dt)}Q.splice(Q.indexOf(Z),1),z.push({p:Z.p,n:Z.n,r:Wd[t]*K1[V]*O.range(.92,1.08)})}for(;z.length<qe;)z.push(G());return z});tx(n,_,R);for(let[L,F]of R.entries())F.forEach((O,Q)=>{O.r&&nx(n,O,L*qe+Q,f(O.p,O.r*1.9),g,pn(`${e}/${L}/${Q}`))});return R}var j1=n=>5+n.reduce((t,e,i)=>t+e*10**i,0)/5e3;function tx(n,t,e){let s=(o,l)=>o!==l&&o.lo[0]-.0015<=l.hi[0]&&o.hi[0]+.0015>=l.lo[0]&&o.lo[1]-.0015<=l.hi[1]&&o.hi[1]+.0015>=l.lo[1]&&o.lo[2]-.0015<=l.hi[2]&&o.hi[2]+.0015>=l.lo[2],r=[...n.mounts.map(([o,l,c])=>[te(o,l,c),.05]),...n.engines.map(o=>[te(o.x,o.y,o.z),o.size*.8]),...(n.thrusters??[]).map(o=>[te(o.x,o.y,o.z),.016])];if(n.ramp)for(let o of[-1,1])r.push([te(n.ramp[0],n.ramp[1],o*n.ramp[2]),.03]);let a=te();for(let o of t){if(o.long>.11||r.some(([c,h])=>o.box.distanceToPoint(c)<h))continue;o.box.getCenter(a);let l=e.map(c=>{let h=0,d=1/0;for(let[p,A]of c.entries())A.r&&o.box.distanceToPoint(A.p)<A.r*.9&&A.p.distanceTo(a)<d&&(h=p+1,d=A.p.distanceTo(a));return h});if(!(!l.some(Boolean)||t.some(c=>s(o,c)&&(c.long<o.long||!t.some(h=>h!==o&&s(c,h))))))for(let c=o.start;c<o.end;c++)n.nozzle[c*2]>=2&&(n.nozzle[c*2+1]=j1(l))}}function ex(n,t){let e=(i,s,r,a,o,l,c,h,d)=>{let p=t.x-i,A=t.y-s,g=t.z-r,_=p*a+A*o+g*l;return _>-h*.5&&_<c&&Math.hypot(p-_*a,A-_*o,g-_*l)<h+wr(0,_)*d};return(n.thrusters??[]).some(i=>e(i.x,i.y,i.z,i.dx,i.dy,i.dz,i.size*12,i.size*1.3,.13))||n.engines.some(i=>e(i.x,i.y,i.z,-1,0,0,i.size*5,i.size*.9,0))}function nx(n,t,e,i,s,r){let{p:a,n:o,r:l}=t,c=te(1,0,0);qo(o.x)>.8&&c.set(0,0,1),c.cross(o).normalize();let h=te().crossVectors(o,c),d=o.clone().negate(),p=7+Math.floor(r()*3),A=r()*7;for(let g=0;g<p;g++){if(r()<.14)continue;let _=A+(g+r.range(-.2,.2))*Math.PI*2/p,u=te().addScaledVector(c,Math.cos(_)).addScaledVector(h,Math.sin(_)),f=te().crossVectors(o,u),x=te().copy(a).addScaledVector(o,l).addScaledVector(u,l*r.range(.84,1)),M=s(i,x,d,l*1.9);if(!M)continue;let v=x.clone().addScaledVector(d,M.t+6e-4),E=n.c,y=[0,1,2].map(z=>E[M.i*3+z]),m=n.zone[M.i]%32,S=wr(...y);if(S>.5)for(let z=0;z<3;z++)y[z]*=.5/S;let C=l*r.range(.3,1)*(r()<.25?1.35:1),P=Math.PI*l/p*r.range(.62,1.05),D=r.range(.25,.9),N=r.range(.5,1.7),G=r.range(-.7,.7),R=r.range(-.4,.4),L=[[0,1],[.45,r.range(.72,.95)],[1,r.range(.12,.55)]].map(([z,V])=>{let Z=D+N*z*.5,rt=te().addScaledVector(u,Math.cos(Z)*C*z).addScaledVector(o,Math.sin(Z)*C*z),dt=G*z,X=z===1?R*C*.5:0;return[-1,1].map(et=>rt.clone().addScaledVector(f,et*P*V*Math.cos(dt)).addScaledVector(o,et*P*V*Math.sin(dt)).addScaledVector(u,et*X))}),F=[0,.5,1].flatMap(z=>[L[0],[0,1].map(V=>te().lerpVectors(L[0][V],L[1][V],.5)),L[1],[0,1].map(V=>te().lerpVectors(L[1][V],L[2][V],.5)),L[2]].map(([V,Z])=>te().lerpVectors(V,Z,z))),O=z=>[.5,.75,1].every(V=>F.every(Z=>(x.copy(v).addScaledVector(Z,z*Z1*V),!$c(n.mounts,x,.002)&&!ex(n,x)))),Q=[1,.6,.35].find(O);if(Q){if(Q<1)for(let z of L.flat())z.multiplyScalar(Q);for(let z=0;z<2;z++){let[V,Z]=L[z],[rt,dt]=L[z+1],X=[0,.45][z],et=[.45,1][z];for(let nt of[[[V,X],[Z,X],[dt,et]],[[V,X],[dt,et],[rt,et]],[[V,X],[dt,et],[Z,X]],[[V,X],[rt,et],[dt,et]]]){let vt=te().subVectors(nt[1][0],nt[0][0]).cross(te().subVectors(nt[2][0],nt[0][0]));if(!(vt.lengthSq()<1e-16)){vt.normalize();for(let[at,Et]of nt)n.p.push(v.x,v.y,v.z),n.n.push(vt.x,vt.y,vt.z),n.c.push(...y),n.zone.push(m),n.nozzle.push(4+Et,8+e),n.tear.push(at.x,at.y,at.z,0)}}}}}}var YM=n=>Float32Array.from({length:hi*qe*4},(t,e)=>{let i=n[Math.floor(e/4/qe)][(e>>2)%qe];return[i.p.x,i.p.y,i.p.z,i.r][e%4]}),qd=`
uniform vec4 holes[${hi*qe}];
float opened(int i,float wear){return smoothstep(0.,1.,(wear-${jc}-${th}*float(i))/${eh})*(${nh}+${ih}*wear);}`,qM=`${qd}
varying vec3 vEye;`,QM=`
  // An empty place in the layer has no size at all.
  vEye=(cameraPosition-instanceMatrix[3].xyz)*mat3(instanceMatrix)/max(1e-6,dot(instanceMatrix[0].xyz,instanceMatrix[0].xyz));
  if(nozzle.x>3.&&nozzle.y>4.5){
    bool plate=nozzle.y>7.5;
    int look=int(mod(worn.y+.5,${hi}.)),of=plate?int(nozzle.y-7.5)-look*${qe}:-1;
    if(!plate){float n=floor((nozzle.y-5.)*5000.+.5);for(int k=0;k<look;k++)n=floor(n/10.+.01);of=int(mod(n,10.)+.5)-1;}
    float open=worn.x>0.&&of>=0&&of<${qe}?opened(of,worn.x):0.;
    if(plate?open<=0.:open>.5){gl_Position=vec4(0.,0.,2.,1.);return;}
    if(plate){p+=tear.xyz*open;vLocal=p;}
  }`,ZM=`${qd}
uniform float clock;
varying vec3 vEye;
float chance(float a,float b){return fract(sin(a*12.9898+b*78.233)*43758.5453);}
// How much light a lamp still gives: some have gone out, and some flicker.
float current(float wear,float kind){
  float cell=floor(vLocal.x*11.+kind*.37)+step(0.,vLocal.z)*31.+step(.02,vLocal.y)*57.,luck=chance(cell,kind);
  if(luck<wear*.8)return .02;
  if(luck>wear*1.15)return 1.;
  return .12+.88*step(.45,chance(floor(clock*9.),cell));
}
// The drive of a ship that has lost half its hull misses now and then, the more the
// worse it is. sputter() in JavaScript has the same sums.
float sputter(float wear,float kind){
  return 1.-.8*smoothstep(.5,.75,wear)*smoothstep(.3,.5,sin(clock*9.7+kind*1.9)*sin(clock*3.1+kind*3.7));
}
// color is the lit plating, base its paint.
vec3 wounded(vec3 color,vec3 base,float wear,float kind,float panel,float lit,float age,inout float sooted){
  int from=int(mod(kind+.5,${hi}.))*${qe};
  float near=9.,smear=9.,R=1.;vec3 at=vec3(0.);float nr=0.;
  for(int i=0;i<${qe};i++){
    vec4 hole=holes[from+i];
    float r=hole.w*opened(i,wear);
    if(r<=0.0005)continue;
    vec3 q=(vLocal-hole.xyz)/r;
    float d=dot(q,q);
    if(d<near*near){near=sqrt(d);R=r;at=hole.xyz;nr=float(i);}
    // Soot has been drawn aft.
    q.x*=q.x<0.?.55:1.;smear=min(smear,length(q));
  }
  bool torn=vent.y>7.5&&vent.x>3.;
  float cold=exp(-age*.5);
  // Here and there the paint is scorched, the more the worse it is.
  float smudge=noise3(vLocal*vec3(9.,21.,21.)+kind*2.7);
  float grime=smoothstep(1.02-.5*wear,1.3-.5*wear,smudge+.55*(panel-.3));
  float black=max(grime*.75,0.);
  // How fine it is drawn. Asked for here, where every pixel comes by.
  float soft=max(fwidth(near)*1.1,.02);
  if(smear>4.5&&!torn){sooted=black;return color*(1.-.85*black);}
  vec3 s=(vLocal-at)/R;
  float ragged=noise3(s*1.9+kind+nr*3.1),fray=noise3(s*6.3+nr);
  black=max(black,1.-smoothstep(1.25,3.1,smear+1.5*(ragged-.5)+.7*(smudge-.5)));
  sooted=black;
  color*=1.-.9*black;
  // Each fire burns in its own time.
  float flick=.78+.14*sin(clock*7.3+nr*2.1+kind)+.08*sin(clock*17.1+nr*5.3);
  // It lights the plating round it.
  color+=vec3(1.,.31,.07)*(.02+base*.5)*flick*cold*exp(-max(0.,near-1.)*2.3)*.46;
  if(torn){
    float tip=clamp(vent.x-4.,0.,1.);
    float hot=smoothstep(.45,.8,ragged)*(.25+.75*tip*tip);
    return color*.55+vec3(.035,.037,.04)*lit*(1.-tip)+vec3(1.5,.23,.025)*hot*hot*.8*cold*flick;
  }
  // The edge runs along the plates.
  // No hole is round: it is longer one way, and that way is its own.
  float along=dot(normalize(vec3(sin(nr*2.4+kind),cos(nr*3.7),sin(nr*5.1+kind*2.)+.01)),s);
  float edge=near*(.72+.66*ragged)+.22*along*along+.26*(fray-.5)+.3*(panel-.35);
  float inside=1.-smoothstep(1.-soft,1.+soft,edge);
  // Torn metal round the opening: a bare lip, hot here and there.
  float lips=exp(-abs(edge-1.03)*17.),fine=1.-.65*smoothstep(.07,.3,soft);
  color=mix(color,vec3(.09,.092,.095)*(.25+lit),lips*.5*(1.-black*.3));
  color+=vec3(1.9,.34,.04)*lips*smoothstep(.52,.8,ragged+.3*(fray-.5))*cold*flick*.85*fine;
  if(inside<=0.)return color;
  // What is behind it: the far wall of a room, without a room being built there.
  vec3 dir=normalize(vLocal-vEye),q=vLocal-at;
  float wall=R*1.35,b=dot(q,dir),c=dot(q,q)-wall*wall,go=-b+sqrt(max(0.,b*b-c));
  vec3 Q=(q+dir*go)/R;float deep=go/R;
  float junk=noise3(Q*3.7+nr),dust=noise3(Q*vec3(9.,13.,9.)+kind);
  // Decks and frames that end in the open, bent and broken off: dark against the fire.
  vec3 room=Q*vec3(1.05,1.7,1.2)+vec3(nr*.37,nr*.21,kind*.3)+(vec3(ragged,junk,fray)-.5)*.34;
  vec3 cell=abs(fract(room)-.5);
  float left=smoothstep(.36,.56,noise3(Q*1.7+nr*2.3+kind));
  float beams=gem?0.:max(smoothstep(.37,.44,cell.y),smoothstep(.41,.46,max(cell.x,cell.z)))*left;
  vec3 dark=vec3(.006,.008,.011)+vec3(.03,.033,.038)*beams*(.35+.65*junk)*(1.-.28*min(deep,2.5))*(.5+lit);
  // Embers lie in patches, and the fire moves over them.
  float bed=smoothstep(.53,.84,.62*noise3(Q*1.25+vec3(nr,0.,kind))+.38*junk);
  float lick=noise3(Q*2.3+vec3(0.,-clock*.55,clock*.23)+nr*4.);
  float heat=bed*(.22+.95*smoothstep(.35,.75,lick))*flick*cold*(.55+.45*fine);
  vec3 glow=vec3(1.9,.4,.045)*heat+vec3(1.25,.85,.32)*heat*heat*smoothstep(.55,.9,dust+.3*lick);
  // The smoke in there is lit by it.
  glow=glow*(1.-.86*beams)+vec3(.07,.017,.004)*(.4+bed)*(.5+.5*junk)*flick*cold;
  // In stone it is the light within that leaks.
  if(gem)glow+=sideColor*.34*smoothstep(.6,.86,junk*.7+dust*.4)*cold;
  return mix(color,dark+glow,inside);
}`;var Cn=(n,t,e)=>new k(n,t,e),{smoothstep:ix}=Ie,Qo=.86;function rh(n,t,e,i={}){let s=i.split!==void 0?!!i.split:e&&Number.isFinite(n.die),r=i.center?i.center.clone():e?s?Cn(.204,.006,0):Cn(.204,.038,.123):Cn(-.19,0,0),a=i.radius??(s?.181:e?.174:.165),o=(i.axis?i.axis.clone():Cn(.56,.82,-.48)).normalize(),l=i.drift?i.drift.clone():Cn(.009,.018,.011);return{center:r,time:t,radius:a,axis:o,drift:l,bow:s?{pos:Cn(),rot:new fe,length:n.length}:null}}function sx(n,t){return n.radius*ix(t-n.time,0,Qo)}function rx(n,t,e){let i=n.breach;return!!i&&e>i.time&&(t.distanceToSquared(i.center)<sx(i,e)**2||i.bow&&e>=i.time+Qo&&t.x>i.center.x||!!ax(n,t,e))}var ax=(n,t,e)=>n.loose&&e>=n.loose.from?n.loose.host[n.loose.at(t)]:null;function Zd(n,t){let e=Math.max(0,t-n.from),i=e-.9*(1-Math.exp(-e/.9));n.pos.copy(n.base).addScaledVector(n.vel,e);for(let s of n.list)s.q.setFromAxisAngle(s.axis,s.spin*i),s.offset.copy(s.center).applyQuaternion(s.q).negate().add(s.center).addScaledVector(s.drift,i)}var jM=(n,t,e)=>rx(n,t,e+.12),ox=Cn(.56,.82,-.48).normalize(),sh=new fe;function Jd(n,t){let e=n.breach,{bow:i,time:s}=e,r=Math.max(0,t-s-Qo),a=r-.7*(1-Math.exp(-r/.7)),o=.21*Math.log1p(a*.89)+.022*a;sh.setFromAxisAngle(e.axis||ox,o),i.rot.copy(n.rot).multiply(sh);let l=(e.center.x+.55)*.55,c=e.drift;i.pos.set(-l,0,0).applyQuaternion(sh),i.pos.x+=l+(c?c.x:.009)*a,i.pos.y+=(c?c.y:.018)*a,i.pos.z+=(c?c.z:.011)*a,i.pos.multiplyScalar(n.length).applyQuaternion(n.rot).add(n.pos)}function t2(n,t){let e=n.breach,i=e.sites=[];if(n.model.rim.length)for(let s=0;s<320&&i.length<26;s++){let{point:r,zone:a}=t.pick(n.model.rim);if(i.some(c=>c.point.distanceToSquared(r)<.025**2))continue;let o=e.center.clone().sub(r).normalize();o.addScaledVector(Cn(t()-.5,t()-.5,t()-.5),.85).normalize();let l=Qo+(n.rank===4?.242:.115)*i.length+t.range(0,.35);i.push({point:r,n:o,zone:a,delay:l,seed:Math.floor(t()*150),size:t.range(.34,.79)})}}function Qd(n,t){for(let{a:e,b:i,box:s}of n){if(!s.containsPoint(t))continue;let r=(t.x-e[0].x)/(i[0].x-e[0].x),a=!0,o=0,l=0;for(let c=0;c<=e.length;c++){let h=c%e.length,d=e[h].y+(i[h].y-e[h].y)*r-t.y,p=e[h].z+(i[h].z-e[h].z)*r-t.z;if(o*p-l*d<0){a=!1;break}o=d,l=p}if(a)return!0}return!1}function e2(n,t){let{radius:e,center:i}=t,s=new or(e,112,64),r=s.attributes.position,a=s.index.array,o=[],l=[],c=n.sections;for(let p=0;p<r.count;p++){let A=Cn().fromBufferAttribute(r,p).add(i);A.inside=Qd(c,A),o.push(A)}let h=Cn();function d(p,A){let g=Cn(),_=0,u=1;for(let f=0;f<7;f++){let x=(_+u)*.5;g.lerpVectors(p,A,x),Qd(c,g)===p.inside?_=x:u=x}return g}for(let p=0;p<a.length;p+=3){let A=o[a[p]],g=o[a[p+2]],_=o[a[p+1]];if(!A.inside&&!g.inside&&!_.inside)continue;let u=[],f=_,x;for(let v of[A,g,_])v.inside!==f.inside&&(x=d(f,v),u.push(x)),v.inside&&u.push(v),f=v;let M=Yo(n.layout,h.copy(A).add(g).add(_).divideScalar(3));x&&l.push({point:x,zone:M}),n.poly(u,4535603,-1-M)}return s.dispose(),l}var{smoothstep:Dn,clamp:s2}=Ie,lx=(n,t,e)=>new k(n,t,e);var $d={pincer:{fx:1,fz:1.48,cx:1,cz:1.38,br:1,weave:0},spearhead:{fx:1.58,fz:.42,cx:1.55,cz:.48,br:.84,weave:0},defense:{fx:.34,fz:.72,cx:.25,cz:.45,br:1.24,weave:0},game:{fx:0,fz:0,cx:0,cz:0,br:.42,weave:0},swarm:{fx:1.26,fz:1.08,cx:1.15,cz:1.15,br:.94,weave:26}};function Kd(n,t,e){let i=n.maneuver,s=n.f.sign,r=$d[n.f.plan]||$d.pincer,a=i.flank,o=n.rank<3,l=Dn(t,i.start,i.start+26),c=Dn(t,i.start+28,i.start+59),h=Dn(t,Math.min(n.link.down,n.f.blackout),Math.min(n.link.down,n.f.blackout)+12),d=Dn(t,i.retreat,i.retreat+22),p=Dn(t,i.start-2+i.turn,i.start+18+i.turn)*(1-Dn(t,i.start+52,i.start+84)),A=o?1:n.rank===3?.58:.15;if(i.slot){let u=Dn(t,Math.max(12,i.start-6),i.start+19)*(1-Dn(t,i.lead.die,i.lead.die+10))*(1-h);e.addScaledVector(i.slot,u),e.x-=s*.21*t*u,e.z+=s*t*(1.03*Math.sin(n.yaw)-.82*Math.sin(i.lead.yaw))*u}i.approach&&(e.x-=s*i.approach*(1-Dn(t,1.5,10.5))),e.x+=s*(A*(68*r.fx*l+21*r.cx*c)-d*(n.rank===4?33:81)),e.z+=s*a*A*(91*r.fz*l-134*r.cz*c),r.weave&&(e.z+=A*r.weave*Math.sin(t*.12+n.phase)*l),e.z+=h*A*39*Math.sin(n.phase),e.x+=h*A*29*Math.cos(n.phase);let g=0;for(let{end:u,side:f,evasion:x,hold:M=0}of i.dodges){let v=t-u;if(v<-3.8||v>6+M)continue;let E=Dn(v,-3.8,0)*(1-Dn(v,M,M+6));e.addScaledVector(x,E),g+=f*.31*E}return{yaw:(o?a*(.59*c-.38*l)+h*.54*Math.sin(n.phase):p*r.br*(n.rank===4?.78:1.04)+h*.32*Math.sin(n.phase))+d*.54,bank:g+.19*a*Math.sin(l*Math.PI)*A}}var Zo=lx();function jd(n,t,e,i){let s=n.systems?.drive.down??1/0,r=Math.max(0,t-s),a=t-r,o=Kd(n,a,e.setScalar(0));if(Kd(n,a-.05,Zo.setScalar(0)),Zo.subVectors(e,Zo).multiplyScalar(20),i.add(Zo),t>s){e.addScaledVector(i,r);let l=r-1.6*(1-Math.exp(-r/1.6));o.yaw+=.087*l,o.bank+=.18*Math.sin(l*.17)}return o}var{clamp:An,lerp:cx,smoothstep:Tr}=Ie,mn=(n,t,e)=>new k(n,t,e),c2=new Set(["driver","swarm","arc","vortex","prism","shard"]);var hx={driver:1.7,arc:.62,vortex:1.05,swarm:0,prism:1.35,shard:0};var h2=6,u2=12;var Wn=(n,t)=>{let e=Math.sin(n*12.9898+t*78.233)*43758.5453;return e-Math.floor(e)},ah=new fe,bi=mn(),Jo=mn(),Ds=mn();function d2(n,t,e){ah.copy(n.rot).invert();let i=[.55,.19,Mi(n).core].map(r=>1/(r*n.length));bi.subVectors(t,n.pos).applyQuaternion(ah),bi.set(bi.x*i[0],bi.y*i[1],bi.z*i[2]),Ds.subVectors(e,n.pos).applyQuaternion(ah),Ds.set(Ds.x*i[0],Ds.y*i[1],Ds.z*i[2]),Jo.subVectors(Ds,bi);let s=An(-bi.dot(Jo)/Jo.lengthSq(),0,1);return bi.addScaledVector(Jo,s).lengthSq()<1}function f2(n,t){let e=n.gun.model;if(n.kind==="swarm"||n.kind==="shard"){let i=e.ramp??[.16,.045,.2];return t.set(i[0]-.02*(n.pack??0),i[1]+.012,n.side*(i[2]+.02))}if(n.kind==="arc"){let i=Math.max(0,(e.turrets??[]).findIndex((s,r)=>s==="ion"&&e.pivots[r].y>0));return t.copy(e.pivots[i]).y+=.045,t}if(!e.prow){let i=e.geo.attributes.position,s=e.prow=mn(-1,0,0);for(let r=0;r<i.count;r++)Math.abs(i.getZ(r))<.035&&i.getX(r)>s.x&&s.set(i.getX(r),i.getY(r),0)}return t.copy(e.prow).x+=n.kind==="vortex"?.05:.014,t}var tf=mn(),$o=mn(),Ko=mn(),oh=[0,0];function rf(n,t){return oh[0]=n.t+t*.045,oh[1]=n.end+t*.037,oh}var ch=1/1.55,p2=(n,t,e)=>((e-n.t)/ch+Wn(n.seed+13,t))%1;function A2(n,t){let[e,i]=rf(n,t),s=[],r=e+(i-e)*.4,a=e+(i-e)*.86;for(let o=Math.ceil((r-n.t)/ch+Wn(n.seed+13,t));;o++){let l=n.t+(o-Wn(n.seed+13,t))*ch;if(l>=a)return s;s.push(l)}}function m2(n,t,e,i,s,r){let[a,o]=rf(n,s),l=n.target,c=An((i-a)/(o-a),0,1),h=Wn(n.seed,s+1),d=Wn(n.seed+3,s+7),p=l.length,A=Tr(c,.83,1),g=n.side*(1.7+h*.5)*(c-.3)*9.2+n.seed+s*.22;tf.set(Math.cos(g)*(.62+.05*d)*p,(Math.sin(g*1.31+h*6)*.13+.17*(n.pack%2?1:-1))*p,Math.sin(g)*(.36+.09*h)*p+Math.sign(Math.sin(g))*4).applyQuaternion(l.rot).add(l.pos);let _=Tr(c,.02,.42);$o.set(.18,(d-.5)*.55,n.side*(.62+.3*h)).applyQuaternion(n.gun.rot).multiplyScalar(n.gun.length*.62),Ko.copy(t).addScaledVector($o,1-(1-An(c*4.6,0,1))**2),r.lerpVectors(Ko,tf,_);let u=Math.sin(_*Math.PI)*9+2.1;return r.x+=u*Math.sin(i*2.3+h*17),r.y+=u*Math.sin(i*2.9+d*23),r.z+=u*Math.cos(i*2.1+h*31),r.lerp(e,A*A)}var g2=(n,t)=>Wn(n.seed+9,t)<.2?cx(.44,.8,Wn(n.seed+5,t)):1;function x2(n,t,e,i,s){let r=An((i-n.t)/(n.end-n.t),0,1);return s.lerpVectors(t,e,r*r*(1.6-.6*r)*.82+r*.18)}var _2=(n,t)=>n.gun.length*.028+Tr(t,0,.5)*(6.5+n.gun.length*.018),ef=mn(),Rs=mn(),Er=mn(),nf=mn();function v2(n,t,e,i,s){let r=n.gun.length,a=An((i-n.t)/hx.prism+1,0,1),o=1-(1-a)**3;ef.set(1,0,0).applyQuaternion(n.gun.rot),s[0].copy(t).addScaledVector(ef,(r*.16+7)*o),Rs.subVectors(e,s[0]);let l=Math.max(1,Rs.length());Rs.divideScalar(l),Er.set(0,1,0).cross(Rs).normalize(),nf.crossVectors(Rs,Er);let c=An(l*.085,8,20)*o,h=n.seed+(i-n.t)*.55*n.side;for(let d=0;d<3;d++){let p=h+d*Math.PI*2/3;s[d+1].copy(s[0]).addScaledVector(Rs,An(l*.2,16,46)*o).addScaledVector(Er,Math.cos(p)*c).addScaledVector(nf,Math.sin(p)*c)}return s}function y2(n,t,e,i,s){let r=n.target,a=Tr(e,n.t,n.end);if(n.shield?.deflect){let o=r.fieldSize;return Er.copy(n.hit.spots[i]).divide(o).setY(0).normalize(),s.copy(n.shield.local).divide(o).lerp(Er,(1-a)*.45).normalize().multiply(o),s.multiplyScalar(r.length).applyQuaternion(r.rot).add(r.pos)}return s.copy(n.hit.spots[i]).multiplyScalar(r.length).applyQuaternion(r.rot).add(r.pos),s.lerp(t,a)}var ux=(n,t)=>n.t+t*.055,af=(n,t)=>n.end-1.14+t*.052,dx=(n,t)=>af(n,t)+.3,M2=(n,t)=>n.end+t*(n.shield?.deflect?.013:.075);function sf(n,t,e){let i=n.target;if(n.shield?.deflect){if(e.copy(n.shield.local),t){let s=i.fieldSize,r=An(n.hit.needles[t-1].x/s.x,-.9,.9);e.divide(s),e.x=0,e.lengthSq()<.01&&e.set(0,1,0),e.setLength(Math.sqrt(1-r*r)).setX(r).multiply(s)}}else e.copy(t?n.hit.needles[t-1]:n.hit.local);return e.multiplyScalar(i.length).applyQuaternion(i.rot).add(i.pos)}var lh=mn();function fx(n,t,e){let i=t%2?-1:1,s=Math.ceil(t/2);return e.set(An(n.at+i*s*.075,-.5,.5),.5+.07*Math.cos(s*1.3+n.seed),n.side*(.3+.05*Math.sin(t*2.1)))}function S2(n,t,e,i,s){if(e>=dx(n,i))return sf(n,i,s);let r=n.target,a=ux(n,i),o=n.end-1.55,l=An((e-a)/(o-a),0,1);fx(n,i,lh).multiplyScalar(r.length).applyQuaternion(r.rot).add(r.pos),$o.set(.1+.2*Wn(n.seed,i),.45+.35*Wn(n.seed+3,i),(rn(n.gun)?n.side:i%2?-1:1)*(.15+.4*Wn(n.seed+7,i))).applyQuaternion(n.gun.rot).multiplyScalar(n.gun.length*.4),Ko.copy(t).addScaledVector($o,1-(1-An(l*3.6,0,1))**2),s.lerpVectors(Ko,lh,Tr(l,.06,1));let c=An((e-af(n,i))/.3,0,1);return c?s.lerp(sf(n,i,lh),c*c):s}var{clamp:el,smoothstep:px}=Ie,Ls=(n,t,e)=>new k(n,t,e);var hh=176;var Ax=[.2,.31,.26],mx=[.17,.2,.18],Pr=Ls(),Cr=Ls(),gx=Ls();function lf(n,t,e,i,s,r,a,o,l=gx){let c=n.length*.34,h=s.length*.34,d=t.x-r.x,p=t.y-r.y,A=t.z-r.z,g=e.x*a.x+e.y*a.y+e.z*a.z,_=e.x*d+e.y*p+e.z*A,u=a.x*d+a.y*p+a.z*A,f=1-g*g,x=f>.01?el((g*u-_)/f,-c,c):0,M=el(u+g*x,-h,h);x=el(g*M-_,-c,c),Pr.copy(t).addScaledVector(e,x),Cr.copy(r).addScaledVector(a,M),l.subVectors(Cr,Pr);let v=l.length();return v<.001?l.set(0,n.id<s.id?1:-1,0):l.divideScalar(v),v-of(n,e,i,l)-of(s,a,o,l)}function of(n,t,e,i){let s=t.dot(i),r=e.dot(i),a=Math.sqrt(Math.max(0,1-s*s-r*r));return n.length*Math.hypot(s*.17,r*mx[n.f.family],a*(rn(n)?Mi(n).half:Ax[n.f.family]))}function xx(n,t,e,i){let s=el(t+1,1,hh-3),r=Math.min(Math.floor(s),hh-3),a=s-r,o=1-a,l=o*o*o/6,c=(3*a*a*a-6*a*a+4)/6,h=(3*o*o*o-6*o*o+4)/6,d=a*a*a/6,p=-o*o/2,A=(3*a*a-4*a)/2,g=-(3*o*o-4*o)/2,_=a*a/2,u=(r-1)*3;e.x+=l*n[u]+c*n[u+3]+h*n[u+6]+d*n[u+9],e.y+=l*n[u+1]+c*n[u+4]+h*n[u+7]+d*n[u+10],e.z+=l*n[u+2]+c*n[u+5]+h*n[u+8]+d*n[u+11],i.x+=p*n[u]+A*n[u+3]+g*n[u+6]+_*n[u+9],i.y+=p*n[u+1]+A*n[u+4]+g*n[u+7]+_*n[u+10],i.z+=p*n[u+2]+A*n[u+5]+g*n[u+8]+_*n[u+11]}var jo=Ls(),tl=Ls(),oe={bank:0,yaw:0,pitch:0,charge:0,turn:0,run:Ls()};function cf(n,t,e,i){oe.bank=oe.yaw=oe.pitch=oe.charge=0;let s=n.systems?.drive.down??1/0,r=Math.min(t,s);if(jo.setScalar(0),tl.setScalar(0),xx(n.lane,r,jo,tl),t>s&&jo.addScaledVector(tl,t-s),e.add(jo),i.add(tl),n.shoves)for(let o of n.shoves){let l=t-o.t;if(l<=0)continue;let c=Math.exp(-l/o.tau);e.addScaledVector(o.push,o.tau*(1-c)),(!n.ram||t<n.ram.from)&&i.addScaledVector(o.push,c),oe.yaw+=o.yaw*(1-Math.exp(-l/2.6)),oe.bank+=o.roll*Math.sin(l*1.15)*Math.exp(-l/3.4)}let a=n.ram;if(a&&t>a.from){let o=a.to-a.from,l=Math.min(1,(t-a.from)/o);e.addScaledVector(a.delta,l**2.2),oe.run.copy(i).addScaledVector(a.delta,2.2/o),i.addScaledVector(a.delta,2.2*l**1.2/o),oe.charge=px(l,0,.82),oe.bank+=.5*Math.sin(l*5.2)*l*(1-l*.4)}return oe}var P2=new Float32Array(hh*3);var _x=[[28,32,37,47,140,47,37,32,28,35,40,59,151,163,64,65,44,39,81,82,63,151,155,68,65,47,155,81,82,63,140,150,67,59,47,155,49,53,66,65,138,65,59,50,65,39,50,64,73,66,74,58,50,43,37,42,104,146,63,146,104,47,42,37,52,64,116,51,116,64,48,41,35,42,57,112,44,45,44,43,39,47,51,52,44,42,51,52,51,47,47,62,64,47,41,51,64,62,47,29,31,42,48,51,51,30,29,31,19,31,42,48,44,42,26,25,23],[35,39,46,138,60,138,46,39,35,49,57,147,157,93,157,147,59,48,106,90,143,154,91,154,143,59,52,106,90,134,148,89,148,134,57,52,58,63,74,95,95,99,69,57,50,44,53,70,74,92,96,65,54,48,45,51,104,146,90,146,104,50,45,46,51,64,116,87,116,64,50,46,44,44,58,112,78,85,51,47,41,60,62,59,56,65,72,58,62,60,61,66,69,94,124,87,62,66,61,40,68,64,126,153,126,67,68,44,32,35,47,121,144,121,54,39,36],[48,77,90,141,155,141,90,77,48,67,71,93,150,160,150,90,77,63,106,110,100,128,145,128,95,77,66,144,148,97,162,153,162,97,75,69,90,98,101,162,153,162,104,75,70,64,75,94,160,153,162,96,73,68,69,73,140,181,153,181,140,77,66,69,69,95,162,153,162,97,73,65,66,76,115,203,153,159,92,69,64,67,68,88,162,153,159,83,68,67,67,71,84,109,109,109,84,71,67,19,15,13,104,112,104,13,15,19,19,15,14,98,101,98,14,15,19],[39,44,56,128,182,128,66,44,39,55,63,74,149,192,149,78,65,51,56,59,82,152,178,152,81,60,53,50,59,84,173,190,173,83,61,54,56,84,116,173,180,173,82,61,57,49,68,116,173,189,173,80,60,53,56,68,116,180,151,180,92,59,52,54,70,116,173,150,173,83,56,53,55,84,116,213,189,173,72,55,54,62,64,84,173,148,173,69,64,62,62,66,88,173,178,173,63,66,62,42,69,64,147,177,147,53,69,38,27,58,64,95,140,48,42,33,31],[36,0,0,0,0,282,0,0,0,157,44,33,33,36,249,23,23,23,139,42,35,29,26,233,24,25,83,101,43,72,109,112,213,35,39,103,56,37,34,109,152,196,39,45,104,31,31,30,99,135,176,43,50,53,25,25,133,153,142,156,133,48,51,21,23,21,148,131,148,126,43,46,23,24,22,22,100,119,75,35,36,39,42,47,59,74,80,52,62,37,48,51,55,60,64,60,54,62,47,29,28,36,33,26,21,0,0,0,0,0,0,0,0,0,0,0,0],[38,126,0,78,88,63,0,126,0,55,116,51,78,89,62,52,116,27,52,78,58,65,76,69,58,75,30,48,46,45,70,83,50,41,45,47,44,42,45,128,169,41,45,51,55,38,37,36,34,199,41,48,57,60,31,31,30,185,273,185,46,54,57,27,28,40,180,268,180,41,48,51,28,29,51,124,260,137,35,40,41,39,42,48,79,248,59,48,41,37,48,51,55,60,220,59,54,50,47,30,23,34,28,194,0,0,0,0,0,0,0,0,99,0,0,0,0],[41,32,32,81,109,101,76,32,32,69,68,50,41,178,151,43,35,35,67,68,178,137,237,200,44,45,46,66,119,117,75,276,53,57,63,66,62,77,79,129,285,56,62,70,74,57,56,69,50,286,58,66,76,79,48,48,46,257,281,240,62,72,74,42,44,40,226,267,226,56,64,66,42,43,38,37,245,40,48,53,55,44,43,46,203,224,61,48,41,40,48,51,55,167,195,59,54,50,47,35,28,0,43,167,0,0,0,0,0,0,0,109,121,0,0,0,0],[39,22,22,22,105,22,22,22,22,60,233,42,32,177,30,37,35,30,57,212,126,118,220,51,34,35,35,54,57,185,107,258,52,46,51,54,50,49,158,133,283,46,51,58,62,44,43,93,106,302,63,54,63,67,37,37,36,262,307,262,52,60,63,32,33,31,250,301,250,46,54,56,33,34,30,30,291,33,40,44,46,39,42,48,59,273,61,48,41,37,48,51,55,60,237,59,54,50,47,32,24,0,42,197,0,0,0,0,0,0,0,0,131,0,0,0,0],[40,39,41,75,38,42,19,19,43,50,60,29,78,106,30,22,22,42,65,63,50,77,109,9,6,42,49,63,65,53,71,121,14,33,60,54,62,63,52,40,109,24,46,59,60,60,60,50,133,105,133,47,59,58,58,56,47,160,96,160,46,57,56,56,51,43,155,85,155,43,54,54,54,47,39,122,37,28,40,50,52,49,63,36,28,37,28,36,48,50,52,63,44,15,12,18,44,62,52,28,37,35,21,8,5,24,31,33,21,18,3,4,5,4,3,22,25],[0,0,0,114,120,0,0,0,0,5,5,119,102,109,2,2,1,1,9,10,127,110,106,109,112,5,5,30,134,131,115,112,111,110,24,22,21,136,132,111,107,107,116,19,17,23,25,123,148,105,148,115,20,18,30,32,182,175,104,175,182,109,22,14,15,163,160,97,160,163,105,13,9,10,101,157,93,94,106,6,5,77,68,93,92,102,89,99,68,77,80,85,73,85,83,82,45,85,80,56,31,35,77,84,72,35,31,56,0,0,0,61,68,0,0,0,0],[103,90,0,0,143,154,0,0,0,115,87,26,21,140,129,5,4,4,134,161,14,0,190,146,150,0,0,131,162,19,183,192,143,151,0,0,129,99,27,22,134,134,147,5,5,124,94,35,192,130,192,106,93,11,121,86,28,237,127,237,104,92,5,118,38,33,221,119,221,101,91,8,100,30,25,167,113,106,96,88,2,95,77,26,19,116,98,90,85,95,98,87,0,63,98,86,0,95,98,74,0,0,0,95,0,0,0,74,0,0,0,0,77,0,0,0,0],[34,56,29,118,136,107,12,29,34,93,44,31,83,121,101,25,31,28,117,50,40,37,112,37,40,50,90,116,52,42,92,117,92,42,169,107,113,176,216,90,254,256,42,187,106,110,185,216,261,254,260,217,185,103,107,175,213,248,254,255,207,183,101,92,42,191,171,113,171,191,169,98,81,39,32,149,97,29,32,39,84,83,72,30,27,100,27,29,72,83,86,88,23,22,83,22,23,88,86,62,21,17,15,75,15,16,21,62,12,12,10,9,61,9,10,12,11],[42,46,60,144,218,144,60,46,42,51,63,79,191,224,191,79,63,51,56,59,79,221,236,216,79,59,51,54,55,250,229,236,180,73,55,54,87,86,79,221,235,216,79,86,87,87,86,79,216,235,216,79,86,87,54,61,82,216,235,216,82,61,54,0,0,0,216,235,216,72,53,47,0,0,0,210,236,210,72,53,47,0,0,0,216,236,216,0,0,0,0,0,0,216,236,216,0,0,0,0,0,0,216,245,216,0,0,0,0,0,0,117,227,117,0,0,0],[65,70,80,114,123,114,80,70,65,67,85,112,141,140,141,110,83,67,66,82,88,167,154,167,88,82,65,35,72,103,159,147,159,103,72,35,105,119,165,188,168,167,104,73,62,35,72,103,159,168,159,103,72,35,35,72,103,159,147,159,103,72,35,32,114,128,167,168,167,92,70,32,35,72,103,159,147,159,103,72,35,35,72,103,159,147,159,103,72,35,62,70,98,167,155,167,98,70,62,65,75,88,85,97,85,88,75,56,70,76,73,86,86,86,77,59,54],[66,183,67,66,61,120,115,48,46,75,136,136,88,98,124,143,58,55,76,111,82,82,78,174,166,60,56,74,76,113,148,163,205,129,5,5,78,69,105,154,160,222,127,0,0,82,79,109,148,165,222,136,0,0,82,76,109,152,167,219,131,0,0,84,69,111,152,165,212,140,62,0,81,79,118,152,165,197,139,65,0,75,63,113,149,161,177,132,48,0,88,72,81,48,133,148,32,11,10,98,76,81,87,108,112,40,36,34,41,34,43,49,87,79,26,25,24],[26,44,46,83,128,131,29,28,48,110,113,103,153,123,142,103,112,53,122,101,49,133,170,134,49,101,122,123,12,102,15,177,15,14,12,122,123,109,126,155,178,163,111,88,123,123,92,123,146,179,149,126,90,123,122,92,129,143,179,145,135,85,121,122,95,133,145,179,143,115,97,122,121,89,139,147,179,148,116,97,121,119,85,111,169,174,150,115,96,118,116,95,77,125,167,129,85,77,112,108,74,67,73,89,72,67,70,105,51,49,51,56,66,44,47,49,50]];function uh(n,t,e,i){let s=Math.max(0,Math.min(12,Math.round((t+.45)/.075)))*9,r=_x[ko(n)],a=Math.atan2(Math.abs(i),e)/(Math.PI/8),o=Math.max(0,Math.min(7,Math.floor(a)));return(r[s+o]+(r[s+o+1]-r[s+o])*(a-o))/1e3*n.length}var vx=[[0,-340,-20,0,60,0,-420,0,0,40,0,-480,0,0,30,1,-380,10,-110,40,1,-350,0,-40,50,1,-330,10,-120,40,1,-420,0,-40,30,1,-430,10,-130,20,2,-330,10,120,40,2,-380,10,120,40,2,-350,0,40,40,2,-400,0,40,40,2,-440,10,120,20,3,-310,40,10,20,3,-350,40,20,10,3,-320,40,-30,10,4,-180,-10,0,70,4,-270,-10,0,60,4,-100,-10,0,40,5,-290,10,-120,40,5,-160,0,-40,50,5,-210,10,-110,30,5,-270,0,-40,30,5,-100,-10,-40,30,5,-230,0,-40,30,6,-260,10,110,40,6,-180,0,40,50,6,-190,10,120,30,6,-260,-10,40,30,6,-100,-10,40,30,7,-270,40,0,40,7,-210,40,0,40,7,-310,40,-30,20,7,-160,40,-20,10,7,-160,40,20,10,8,30,0,0,40,8,-40,0,0,40,8,90,-10,0,40,8,0,-30,-30,20,9,10,40,-90,30,9,0,-40,-110,30,9,10,-20,-50,30,9,40,-40,-90,30,9,-50,0,-40,30,9,40,20,-40,30,10,10,40,90,30,10,10,-40,100,30,10,30,-20,50,30,10,-20,20,40,30,10,40,20,40,30,10,50,40,110,20,11,40,40,20,10,11,0,40,30,10,11,60,40,20,10,11,-70,40,20,10,11,30,40,-30,10,11,0,40,-30,10,12,250,-10,0,40,12,150,0,0,40,12,300,0,0,40,12,200,0,0,40,13,170,30,-90,20,13,150,20,-40,20,13,130,30,-90,20,13,180,-10,-40,10,13,230,-10,-40,10,13,260,-10,-40,10,14,160,30,80,20,14,150,20,40,20,14,190,20,80,20,14,130,30,90,20,14,190,0,40,10,14,290,-50,40,10,15,280,40,20,20,15,280,40,-30,20,15,240,40,-20,10,15,240,40,10,10,15,170,40,-10,10,16,330,-10,0,40,16,410,0,-10,30,16,470,0,-10,30,16,390,0,30,20,16,430,10,30,20,16,310,30,-20,20,17,340,0,-40,20,17,380,0,-40,20,17,420,0,-40,10,17,310,30,-40,10,17,320,-40,-40,10,17,450,0,-40,10,18,390,0,40,10,18,420,0,40,10,18,350,-10,40,10,18,400,20,40,10,18,370,-10,40,10,18,350,10,40,10,19,310,40,20,20,19,310,40,-30,20],[0,-360,0,0,50,0,-420,0,0,50,0,-300,-10,0,50,0,-480,0,0,30,1,-340,-60,-110,40,1,-350,0,-50,40,1,-390,60,-110,30,1,-400,-60,-110,30,1,-340,60,-110,40,1,-410,-10,-50,30,2,-350,-60,100,30,2,-380,50,100,30,2,-350,-10,50,40,2,-330,60,110,30,2,-300,-60,100,30,2,-410,-60,100,30,3,-320,50,30,10,3,-320,50,-30,10,3,-320,50,0,10,3,-350,50,30,10,4,-250,20,0,80,4,-140,0,20,60,4,-80,0,-20,50,5,-170,0,-60,40,5,-280,-60,-110,40,5,-290,0,-50,40,5,-300,50,-100,30,5,-240,50,-100,30,5,-90,-10,-60,40,6,-160,0,50,50,6,-260,60,110,30,6,-250,-60,100,30,6,-270,-10,50,40,6,-90,-20,70,30,6,-200,60,100,20,7,-250,50,-10,50,7,-180,50,0,30,7,-300,80,0,20,7,-310,50,-20,20,8,60,0,0,50,8,-50,0,0,50,8,10,0,40,50,8,10,0,-40,50,8,120,-10,0,40,9,20,-30,-80,40,9,30,40,-100,30,9,-50,-10,-60,40,9,60,0,-50,40,9,0,40,-70,30,9,-10,40,-120,20,10,0,-30,80,40,10,10,40,100,30,10,60,-20,70,30,10,30,20,50,30,10,40,-40,110,30,10,-60,0,50,40,12,250,-20,0,50,12,130,0,-10,50,12,190,0,0,40,12,310,-10,20,60,12,280,30,-30,30,13,270,-10,-50,30,13,140,-20,-60,20,13,140,30,-90,20,13,190,-20,-60,20,13,180,30,-90,20,13,220,-10,-50,20,14,310,0,60,40,14,160,30,80,20,14,160,-20,60,20,14,210,-20,50,20,14,260,-10,50,30,14,320,-10,110,20,15,240,50,-20,10,15,270,50,-20,10,15,240,50,10,10,15,270,50,10,10,15,290,50,-20,10,15,290,50,10,10,16,350,0,-30,70,16,430,0,10,40,16,490,0,-20,30,16,490,-10,30,30,17,350,0,-70,50,17,460,0,-70,40,17,390,-10,-120,30,17,350,0,-130,30,17,410,0,-60,40,17,450,-10,-120,20,18,350,0,70,50,18,420,-10,110,40,18,450,0,70,40,18,360,0,130,30,18,490,0,100,20,19,320,50,-30,20,19,310,50,10,10,19,340,50,30,10,19,350,50,-30,10,19,310,50,30,10,19,330,50,0,10],[0,-320,20,10,90,0,-410,-10,-20,50,0,-410,-10,50,50,0,-450,40,-40,30,0,-450,40,30,30,0,-470,-50,-50,20,1,-420,0,-110,50,1,-360,0,-110,50,1,-490,0,-110,30,1,-310,-10,-70,60,2,-360,0,100,50,2,-430,0,110,50,2,-300,0,70,60,2,-490,0,110,30,3,-320,60,20,50,3,-440,60,40,20,3,-440,60,-50,20,3,-490,60,-50,10,3,-490,60,40,10,3,-410,60,-20,10,4,-200,10,0,90,4,-100,0,-10,70,4,-300,20,0,90,5,-230,0,-80,70,5,-130,-10,-80,70,5,-310,0,-70,70,5,-140,50,-140,20,5,-190,50,-140,20,5,-250,-50,-140,20,6,-120,0,70,70,6,-250,0,70,70,6,-60,-30,120,40,6,-200,40,130,30,6,-160,-40,130,30,6,-220,-50,140,20,7,-210,60,-20,60,7,-270,60,20,70,7,-220,130,20,30,7,-240,130,-20,30,7,-140,60,30,30,7,-140,60,-30,30,8,10,0,10,70,8,110,0,0,70,8,-70,0,-20,70,8,50,0,-60,70,9,60,0,-70,70,9,-20,10,-90,60,9,10,-50,-120,50,9,20,50,-130,40,9,-70,-30,-120,40,9,100,-40,-130,30,10,30,0,80,60,10,-20,50,120,40,10,120,0,70,70,10,0,-50,120,50,10,30,50,130,40,10,-60,0,70,70,11,-70,60,-50,10,11,-40,60,-50,10,11,-20,60,-30,10,11,-60,60,-20,10,11,-40,60,0,10,11,-60,60,20,10,12,250,0,-10,70,12,150,0,-10,70,12,190,0,60,60,13,180,20,-90,60,13,260,-10,-70,50,13,110,0,-90,50,13,200,-40,-130,30,13,130,50,-140,30,13,170,70,-180,20,14,180,10,80,60,14,270,-10,70,50,14,190,-40,130,30,14,150,50,130,30,14,220,40,130,30,14,130,60,80,20,15,150,60,60,20,15,130,60,-50,10,15,150,60,-20,10,15,240,60,-20,10,15,270,60,-20,10,15,240,60,10,10,16,320,0,-10,70,16,430,0,-60,30,16,490,0,-60,30,16,390,-10,60,20,16,440,-10,60,20,16,490,0,60,20,17,350,0,-80,40,17,440,0,-70,40,17,300,20,-70,40,17,310,-30,-80,30,17,390,-30,-80,20,17,390,30,-80,20,18,360,0,80,40,18,440,0,70,30,18,320,30,70,30,18,410,-30,70,20,18,410,30,70,20,18,330,-40,70,20,19,300,60,-20,10,19,320,60,0,10,19,300,60,20,10,19,320,60,-30,10,19,320,60,20,10],[0,-380,0,30,60,0,-390,0,-40,60,0,-320,0,-10,60,0,-450,-10,40,40,0,-310,-10,60,40,1,-350,0,-150,50,1,-430,0,-140,40,1,-400,-10,-80,20,1,-340,-10,-80,20,1,-480,0,-140,20,1,-400,-30,-170,20,2,-390,0,140,40,2,-440,0,140,40,2,-330,0,140,40,2,-360,-10,80,30,2,-280,-20,140,30,2,-310,-10,80,20,4,-190,10,-30,60,4,-280,0,-20,60,4,-120,0,40,60,4,-230,-10,50,50,4,-110,0,-30,60,5,-230,-20,-150,40,5,-150,-20,-150,40,5,-300,20,-130,30,5,-110,20,-140,40,5,-210,0,-80,40,5,-290,-20,-140,30,6,-210,10,120,40,6,-80,0,120,40,6,-120,20,140,40,6,-260,-20,150,40,6,-180,-20,150,40,6,-110,-30,150,30,7,-230,70,-50,30,7,-160,70,-50,30,7,-200,120,-50,20,7,-250,110,-50,20,7,-200,70,30,10,7,-200,70,60,10,8,-30,0,-10,60,8,90,0,20,60,8,40,0,-50,60,8,20,0,40,60,8,-60,20,50,40,9,0,-30,-130,60,9,40,30,-140,50,9,80,-20,-150,40,9,-80,-20,-150,40,9,-20,40,-150,40,9,40,0,-80,60,10,30,-30,130,60,10,-10,30,110,50,10,120,-30,140,30,10,50,40,140,40,10,130,20,140,40,10,-40,-30,140,30,11,-40,60,40,10,11,40,60,40,10,11,-70,60,10,10,11,-20,60,10,10,11,10,60,10,10,11,60,60,10,10,12,240,0,10,70,12,130,0,0,60,12,180,0,-50,50,12,300,-10,-40,50,12,170,0,60,40,13,150,30,-140,40,13,160,-20,-150,40,13,240,-30,-140,30,13,230,20,-140,30,13,280,-30,-140,30,13,110,-30,-140,30,14,140,30,140,40,14,210,20,130,30,14,290,-20,140,30,14,190,-30,140,30,14,270,20,140,30,14,250,-30,130,30,15,190,60,60,20,15,140,60,70,20,15,120,70,30,10,15,190,70,20,10,15,140,70,10,10,15,160,70,30,10,16,320,0,0,60,16,450,0,0,30,16,400,0,10,30,16,500,0,0,20,16,430,40,30,20,16,380,30,30,30,17,340,-20,-130,30,17,320,20,-130,30,17,370,20,-140,30,17,400,-30,-130,20,17,300,-30,-140,30,17,290,30,-170,20,18,350,20,130,30,18,360,-20,130,30,18,410,-30,120,20,18,450,10,110,10,18,400,20,110,10,18,420,20,130,10,19,310,60,-10,10,19,330,60,10,10,19,330,60,-20,10,19,300,60,10,10,19,350,60,10,10],[0,-360,0,0,30,0,-320,10,0,30,0,-420,0,0,20,1,-430,-90,-260,20,1,-460,-90,-260,20,1,-390,-80,-240,10,1,-360,-80,-230,10,2,-450,-90,260,20,2,-320,-70,220,20,2,-420,-90,250,20,2,-360,-80,230,10,2,-390,-80,240,10,3,-300,70,0,10,3,-300,100,0,10,3,-360,40,0,10,3,-330,40,0,10,3,-300,40,0,10,3,-330,80,0,10,4,-210,10,-10,60,4,-130,-10,0,40,4,-280,0,0,30,4,-80,-10,0,40,4,-280,-60,0,20,4,-250,10,50,30,5,-150,-50,-160,30,5,-190,20,-90,20,5,-150,10,-100,30,5,-200,-60,-170,30,5,-230,10,-80,20,5,-260,-70,-190,20,6,-100,-50,140,40,6,-150,10,110,30,6,-180,-60,170,30,6,-220,10,80,20,6,-60,10,100,30,6,-250,-70,190,20,7,-230,60,0,20,7,-190,40,0,20,7,-270,50,0,10,7,-260,80,-10,10,7,-240,40,40,10,7,-210,40,40,10,8,-50,-20,0,30,8,20,-10,0,30,8,80,-10,0,30,8,-20,10,0,20,8,-10,-40,0,20,8,120,-20,50,20,9,30,-30,-100,40,9,-10,40,-110,40,9,-20,-30,-110,50,9,60,40,-110,40,9,-100,-50,-140,40,9,80,-30,-90,40,10,50,-30,100,40,10,-10,-40,110,50,10,0,40,110,40,10,100,0,90,40,10,50,50,100,30,10,-40,10,100,40,12,270,0,0,50,12,200,0,0,30,12,140,-10,0,30,12,190,-10,40,30,12,190,-10,-40,30,12,130,-20,-50,20,13,140,-20,-70,40,13,210,-10,-60,30,13,100,-40,-100,30,13,110,0,-110,20,14,150,-20,70,30,14,200,-20,60,30,14,120,-40,90,20,14,240,-10,60,10,15,270,40,-30,10,15,260,40,0,10,15,280,40,20,10,15,290,40,-10,10,16,320,0,-10,30,16,320,0,30,20,16,300,0,-50,20,16,360,20,0,10,16,360,0,-20,10,16,350,0,20,10],[0,-320,10,-10,40,0,-390,0,0,30,0,-390,0,60,30,0,-330,0,40,30,0,-410,0,-60,30,0,-430,0,60,30,1,-400,0,-70,30,1,-460,0,-70,20,1,-340,0,-70,20,2,-400,0,70,20,2,-450,0,70,20,2,-350,0,70,20,3,-360,60,-40,10,3,-330,60,-30,10,3,-390,80,-40,10,3,-410,100,-40,10,3,-340,60,30,10,3,-300,60,30,10,4,-190,0,-10,50,4,-100,-10,0,40,4,-280,0,-20,50,4,-190,10,50,30,4,-270,0,50,20,4,-140,10,50,20,5,-110,10,-120,30,5,-190,10,-70,30,5,-160,10,-130,20,5,-140,20,-80,20,5,-120,10,-170,20,5,-110,10,-80,20,6,-60,0,130,40,6,-110,10,130,30,6,-190,10,70,30,6,-160,10,120,20,6,-130,20,80,20,6,-90,10,180,20,8,-30,-10,0,40,8,30,-20,0,40,8,100,-10,0,40,8,-80,-30,0,40,8,120,10,40,30,9,10,50,-150,40,9,-50,0,-140,50,9,20,-50,-150,40,9,70,30,-140,30,9,70,-40,-140,30,9,60,20,-270,20,10,30,40,140,40,10,40,-40,140,40,10,-50,0,140,50,10,90,10,130,30,10,-10,-70,130,30,10,100,-40,130,30,12,260,0,0,50,12,150,0,0,30,12,190,0,-10,30,12,120,10,-50,30,12,150,10,50,20,12,200,0,50,20,13,200,10,-100,30,13,240,10,-230,30,13,110,-10,-130,30,13,150,20,-90,20,13,170,10,-250,20,13,240,10,-150,20,14,210,10,130,30,14,290,0,200,30,14,220,10,230,30,14,170,10,90,20,14,160,10,130,20,14,170,10,240,20,16,320,0,-10,30,16,320,0,30,20,16,300,-20,-40,20,16,440,0,60,10,16,360,20,10,10,16,440,0,-60,10,17,350,0,-170,30,17,300,0,-200,30,17,400,0,-120,30,17,430,-10,-80,20,18,360,0,160,30,18,400,0,120,30,18,430,-10,80,20],[0,-310,10,-10,60,0,-400,0,-10,30,0,-440,-30,70,30,0,-310,10,70,30,0,-440,-10,-80,30,0,-380,40,0,20,1,-360,-20,-150,30,1,-410,-10,-110,30,1,-340,10,-180,30,1,-300,140,-100,20,1,-330,160,-110,20,1,-310,20,-100,20,2,-310,-10,180,40,2,-390,-10,120,30,2,-270,10,220,40,2,-360,0,150,30,2,-300,10,110,20,2,-420,-20,90,30,3,-270,110,80,20,3,-350,60,-10,10,3,-320,60,-10,10,3,-300,60,0,10,3,-350,60,10,10,3,-330,60,10,10,4,-160,0,0,70,4,-260,-10,0,50,4,-80,-10,0,60,4,-310,10,-80,30,4,-190,10,-80,30,4,-190,10,80,30,5,-150,10,-250,50,5,-280,-20,-210,40,5,-290,0,-160,40,5,-210,-10,-220,40,5,-230,10,-150,30,5,-190,10,-110,30,6,-130,-20,250,40,6,-90,10,250,50,6,-190,0,240,50,6,-260,0,210,40,6,-60,0,180,40,6,-130,10,130,20,7,-230,80,-60,20,7,-210,60,30,30,7,-240,90,60,20,7,-260,100,-80,20,7,-210,60,-30,20,7,-270,60,0,10,8,0,-10,0,50,8,70,-10,0,50,8,-70,-30,-10,50,8,-50,30,-10,30,9,20,-30,-210,60,9,-60,10,-250,50,9,0,70,-190,40,9,40,40,-210,60,9,-40,10,-180,40,9,10,-100,-180,30,10,100,0,220,50,10,20,-20,220,60,10,30,60,190,40,10,20,-100,180,30,10,80,-50,190,40,10,-40,-30,170,40,12,250,0,10,50,12,150,0,0,40,12,280,10,-40,30,12,200,-10,-20,30,12,110,-40,-10,30,12,310,10,10,30,13,180,0,-200,50,13,100,-10,-210,50,13,250,0,-190,40,13,90,-60,-180,30,13,130,-40,-160,20,13,110,50,-230,20,14,180,0,200,40,14,290,10,160,40,14,230,0,190,40,14,140,-30,200,30,14,210,0,140,20,14,130,-40,150,20,16,330,10,-10,30,16,310,-10,20,30,16,300,-10,-30,30,16,370,20,0,10,17,310,10,-160,40,17,370,10,-130,30,17,420,10,-120,20,17,450,10,-110,20,18,370,10,130,30,18,330,0,150,30,18,420,10,120,20,18,460,10,100,10],[0,-330,10,10,50,0,-410,0,0,30,0,-300,10,70,30,0,-310,10,-50,30,0,-470,0,40,10,0,-390,40,0,10,1,-340,10,-170,30,1,-410,0,-120,20,1,-380,10,-150,20,1,-430,10,-100,20,1,-290,160,-100,10,1,-380,-20,-150,10,2,-310,10,180,30,2,-350,10,160,30,2,-290,10,140,30,2,-270,20,210,30,2,-290,10,100,20,2,-390,0,130,10,3,-290,120,70,20,3,-290,120,-70,20,3,-270,80,60,20,3,-320,140,-80,10,3,-340,180,-80,10,3,-320,140,80,10,4,-180,0,0,50,4,-120,-10,0,50,4,-260,10,10,50,4,-180,20,-60,40,4,-130,30,80,40,4,-130,30,-80,40,5,-190,10,-240,40,5,-250,10,-220,40,5,-220,10,-140,30,5,-130,10,-170,30,5,-110,10,-270,40,5,-140,30,-100,40,6,-90,10,260,40,6,-180,10,240,40,6,-60,0,210,40,6,-140,30,100,40,6,-90,10,140,30,6,-230,10,220,40,7,-200,80,80,20,7,-200,70,-80,20,7,-260,80,-60,20,7,-260,70,50,20,7,-120,70,80,20,7,-220,100,-80,20,8,-70,-10,10,60,8,60,-20,0,40,8,0,-10,0,40,8,-50,10,-70,30,8,110,-10,0,40,8,-50,10,80,30,9,-10,10,-240,80,9,30,10,-140,30,9,40,-80,-230,30,9,-100,10,-270,40,9,-60,10,-110,30,9,80,20,-200,30,10,30,10,210,100,10,130,0,270,30,10,-40,10,110,20,12,260,0,-10,50,12,140,-10,0,40,12,200,0,0,40,12,240,-10,50,20,12,290,10,40,20,13,140,-10,-270,30,13,200,0,-260,30,13,100,0,-290,30,13,110,-40,-200,30,13,250,-20,-240,30,13,100,0,-200,30,14,190,-20,250,30,14,270,-10,220,30,14,230,-10,240,30,14,320,0,200,20,14,210,-20,150,20,14,170,10,270,30,16,320,0,-10,30,16,320,0,30,20,16,300,-20,-40,20,16,480,0,-60,10,16,480,0,60,10,16,360,20,0,10,17,320,-10,-200,20,17,290,-20,-220,30,17,360,-10,-180,20,17,400,-10,-150,20,17,340,-30,-190,20,17,340,10,-190,20,18,350,-10,180,20,18,390,-10,150,20,18,430,-10,120,20,18,370,-30,170,20,18,330,-30,190,20,18,450,0,100,20],[0,-330,20,0,30,0,-400,10,0,20,0,-370,30,-10,20,0,-330,-40,0,10,0,-430,20,20,10,0,-430,-30,0,10,1,-380,-20,-60,20,1,-340,-20,-70,10,1,-430,-20,-60,10,1,-410,-20,-70,10,1,-450,-20,-60,10,1,-320,-20,-60,10,2,-390,20,60,20,2,-340,20,60,20,2,-430,20,60,20,2,-310,20,60,20,2,-310,0,100,10,2,-480,20,60,10,3,-320,40,0,30,3,-360,40,-10,20,3,-400,40,0,10,4,-150,-30,0,40,4,-230,20,0,40,4,-100,20,0,40,4,-230,-30,0,30,4,-160,20,0,40,4,-280,20,0,40,5,-200,0,-90,30,5,-140,0,-90,20,5,-250,0,-100,20,5,-100,0,-90,20,5,-300,0,-100,10,5,-300,-20,-70,10,6,-210,0,90,30,6,-120,0,90,20,6,-160,0,90,20,6,-80,0,90,20,6,-260,0,100,20,6,-60,40,110,20,7,-240,40,0,30,7,-170,40,0,30,7,-110,40,0,20,7,-70,40,0,20,7,-280,40,0,30,7,-130,40,-30,10,8,-20,20,0,40,8,60,20,0,40,8,-50,-30,0,30,8,20,-30,0,30,8,90,-30,0,30,8,110,20,0,40,9,10,-50,-120,30,9,10,50,-120,30,9,50,-50,-120,30,9,50,50,-120,30,9,-50,-50,-110,20,9,-40,40,-120,20,10,20,-60,120,30,10,10,50,120,30,10,-20,-50,120,30,10,70,40,110,20,10,70,-40,110,20,10,-30,40,110,20,11,-30,40,0,20,11,20,40,0,20,11,70,40,0,20,11,110,40,0,20,11,-60,40,-20,20,12,180,0,0,40,12,250,-20,0,30,12,120,-30,0,30,12,280,30,0,30,12,290,-30,0,30,12,230,20,0,30,13,140,30,-100,10,13,170,30,-110,10,13,100,-40,-110,10,13,120,30,-100,10,13,190,30,-100,10,14,160,30,100,10,14,180,30,100,10,15,270,40,0,20,15,150,40,0,20,15,300,40,0,20,15,240,40,-10,20,15,190,40,0,10,15,210,40,0,10,16,310,-30,0,30,16,360,10,0,20,16,380,-20,0,20,16,330,20,0,20,16,350,-20,0,20,16,410,10,0,10,19,320,40,0,10],[0,-310,10,60,10,0,-450,0,-60,10,0,-420,0,-60,10,0,-290,30,60,10,0,-450,0,60,10,0,-420,0,60,10,1,-340,0,-90,20,1,-390,10,-90,20,1,-320,40,-80,20,1,-350,30,-80,20,1,-420,10,-90,20,1,-320,-20,-80,20,2,-330,10,80,30,2,-390,10,80,20,2,-300,50,80,20,2,-320,-30,80,20,2,-270,90,70,20,2,-420,10,80,20,3,-330,90,60,10,3,-300,90,60,10,3,-270,90,60,10,4,-120,-10,-60,50,4,-110,10,60,50,4,-220,10,-60,60,4,-230,0,60,50,4,-110,0,0,30,4,-140,-80,60,20,5,-220,0,-70,50,5,-110,20,-70,40,5,-140,-30,-80,30,5,-280,10,-80,40,5,-240,60,-80,30,5,-160,40,-80,30,6,-220,0,70,40,6,-110,10,70,40,6,-280,0,80,30,6,-170,30,80,30,6,-120,-60,70,30,6,-230,50,80,30,7,-130,60,-60,10,7,-100,60,-60,10,7,-190,60,60,10,7,-160,60,60,10,7,-130,60,60,10,7,-100,60,60,10,8,0,0,60,50,8,10,10,-60,50,8,-70,0,-60,50,8,30,0,0,30,8,-20,-70,-60,20,8,-70,-80,-60,20,9,10,0,-80,30,9,-20,-80,-130,30,9,-10,60,-130,30,9,-60,-10,-80,30,9,30,-80,-130,30,9,40,70,-130,30,10,20,10,70,30,10,20,90,130,30,10,40,-70,130,30,10,-10,-70,130,30,10,90,-10,70,30,10,-50,-20,70,30,11,0,50,60,20,11,-50,60,-60,10,11,-20,60,-60,10,11,10,60,-60,10,11,40,60,60,10,11,40,50,-60,10,12,200,10,50,40,12,240,-30,0,40,12,250,30,0,30,12,300,20,0,30,12,200,-10,-60,30,12,290,-10,60,20,13,150,0,-70,30,13,230,0,-70,30,13,120,-40,-70,20,13,180,40,-70,20,13,180,-30,-70,20,13,130,40,-70,20,14,240,0,70,30,14,160,0,70,30,14,190,40,70,20,14,290,0,70,20,14,140,-40,70,20,14,190,-30,70,20,15,290,60,0,20,15,250,60,0,20,15,320,60,-10,20,15,220,50,-10,20,15,310,80,20,10,15,160,50,60,10,16,340,-10,0,30,16,300,-60,0,30,16,330,30,0,30,16,340,0,60,20,16,390,0,60,20,16,340,-50,0,20,17,310,-10,-70,10,17,340,0,-70,10,17,310,10,-70,10,17,370,-10,-70,10,18,350,0,70,20,18,320,-20,70,10,18,380,0,70,10,18,320,0,70,10,19,340,50,0,20],[0,-350,10,0,20,0,-310,40,0,10,0,-470,-40,-80,10,0,-440,-40,-80,10,0,-310,-20,80,10,0,-470,-40,80,10,1,-410,-30,-120,30,1,-350,-30,-110,20,1,-460,0,-100,10,1,-450,-40,-150,10,1,-460,0,-140,10,1,-320,80,-160,10,2,-330,-20,110,30,2,-410,-30,110,30,2,-290,-10,170,20,2,-370,-30,110,20,2,-290,-10,110,30,2,-290,80,150,10,3,-300,90,0,30,3,-390,80,0,30,3,-350,90,0,20,3,-270,120,0,20,3,-270,130,60,10,3,-290,130,-60,10,4,-90,20,0,30,4,-180,20,0,30,4,-120,-10,80,30,4,-130,-70,60,20,4,-260,10,-10,20,4,-220,-20,-80,20,5,-200,-20,-110,40,5,-270,-20,-110,40,5,-130,-20,-100,40,5,-270,-10,-180,20,5,-260,-80,-120,20,5,-270,80,-150,20,6,-120,-10,100,40,6,-230,-20,100,40,6,-180,-20,100,40,6,-280,-20,110,30,6,-50,60,180,20,6,-70,-20,100,30,7,-150,90,0,30,7,-220,90,0,30,7,-80,90,0,30,7,-260,90,0,30,7,-240,130,60,20,7,-190,60,-10,20,8,0,-20,80,30,8,-20,-10,-80,30,8,90,-10,80,30,8,50,-10,-80,30,8,-10,20,0,30,8,-50,-20,80,30,9,-20,-20,-100,30,9,30,70,-190,30,9,0,-70,-190,30,9,-60,-20,-110,30,9,50,-20,-100,30,9,-30,60,-190,30,10,20,70,190,30,10,20,-70,190,30,10,-20,-20,100,30,10,40,-20,100,30,10,100,-10,90,30,10,-20,-70,190,30,11,-10,90,0,30,11,60,80,0,30,11,120,80,0,20,11,-50,70,0,30,12,170,-10,-80,30,12,160,-10,80,30,12,240,-10,80,30,12,250,-10,-80,30,12,240,-80,0,20,12,300,0,70,20,13,140,-10,-90,30,13,180,-10,-90,30,13,240,-10,-90,20,13,90,-50,-180,20,13,270,-10,-90,20,13,100,-30,-90,20,14,150,-10,90,30,14,210,-10,90,20,14,250,-10,90,20,14,160,30,150,10,14,290,-10,90,10,14,180,30,150,10,15,260,80,0,20,15,300,80,0,20,15,170,70,0,20,15,220,70,-10,20,15,140,70,-10,20,15,260,80,-30,10,16,310,-80,0,20,16,320,-10,-70,20,16,340,-10,70,20,16,350,-10,-80,20,16,390,0,-70,10,16,380,-10,70,10,17,310,-10,-90,10,17,340,-10,-90,10,17,370,-10,-90,10,18,350,0,90,10,18,320,-10,90,10,19,340,70,-10,20],[0,-330,0,0,30,0,-380,10,0,30,0,-390,0,90,20,0,-420,10,0,20,0,-300,30,0,30,0,-310,0,90,20,1,-380,-10,-100,30,1,-330,0,-100,20,1,-420,0,-100,20,1,-450,-40,-100,10,1,-440,-10,-130,10,1,-440,30,-120,10,2,-380,0,100,20,2,-410,-10,100,20,2,-310,-10,100,10,2,-420,20,110,10,2,-340,-10,100,10,2,-440,-10,130,10,3,-280,80,0,20,3,-320,80,0,10,3,-350,80,0,10,4,-150,10,0,40,4,-250,-10,0,40,4,-100,-10,0,40,4,-80,0,80,30,4,-200,10,0,40,4,-150,0,80,30,5,-90,130,-160,20,5,-120,70,-240,20,5,-250,0,-100,20,5,-200,0,-100,20,5,-130,0,-100,20,5,-150,-130,-160,20,6,-90,70,240,20,6,-60,60,130,20,6,-100,-70,240,20,6,-90,120,160,20,6,-120,-130,160,20,6,-210,-10,100,20,7,-210,90,0,20,7,-70,150,-60,20,7,-160,90,0,20,7,-110,80,0,20,7,-250,70,0,20,7,-130,150,-60,20,8,-10,0,0,40,8,40,0,0,40,8,90,-10,0,30,8,-70,0,-10,40,8,-30,0,80,30,8,-10,0,-80,30,9,-10,80,-140,30,9,0,-110,-150,30,9,60,70,-140,30,9,30,-80,-140,30,9,-40,-60,-140,20,9,-110,-70,-240,20,10,20,-80,140,30,10,40,80,140,30,10,-20,70,140,30,10,10,110,140,30,10,-40,-60,140,20,10,-10,-110,140,20,11,-30,70,0,20,11,-20,150,-60,20,11,10,70,-10,10,11,40,70,0,10,11,70,70,0,10,11,-10,150,60,10,12,160,0,-10,30,12,220,10,0,30,12,290,0,0,30,12,150,0,-80,20,12,260,-70,-10,20,12,210,0,-70,20,13,80,-70,-140,20,13,140,30,-130,10,13,170,30,-140,10,13,110,-50,-130,10,13,120,30,-130,10,13,190,30,-130,10,14,160,30,130,10,14,180,30,130,10,15,290,70,0,20,15,250,70,0,20,15,320,60,0,20,15,220,60,0,20,15,150,70,0,10,16,330,0,0,20,16,310,-70,0,20,16,380,0,0,20,16,340,-60,-10,20,16,420,0,0,10,16,300,0,-70,10,19,330,60,-10,20],[0,-400,0,0,50,0,-330,-10,30,50,0,-350,0,-40,60,0,-430,-10,50,30,0,-430,-10,-50,30,0,-400,20,60,30,1,-340,0,-120,70,1,-430,-10,-170,50,1,-340,-10,-200,40,1,-500,0,-160,30,1,-400,-10,-70,40,1,-370,30,-190,30,2,-340,-10,180,60,2,-350,0,110,60,2,-440,0,160,50,2,-500,0,160,30,2,-280,-20,140,50,2,-290,40,190,30,4,-130,0,20,90,4,-250,0,-10,60,4,-260,0,60,50,5,-190,0,-120,70,5,-300,0,-140,70,5,-90,0,-110,70,5,-120,-30,-190,40,5,-150,30,-190,40,5,-250,30,-200,40,6,-250,10,160,80,6,-110,0,130,70,6,-170,50,180,60,6,-180,-10,90,60,6,-160,-40,200,30,6,-50,-30,180,40,7,-120,60,0,30,7,-150,60,-40,10,7,-120,60,-40,10,7,-90,80,30,10,8,-70,0,10,80,8,0,-40,-50,20,8,0,40,-40,20,8,0,-40,50,20,8,-10,0,-60,20,8,20,-40,-10,10,9,-70,0,-110,70,9,70,-10,-140,60,9,0,0,-160,70,9,-80,30,-190,40,9,-80,-20,-190,50,9,90,-40,-210,30,10,90,0,170,70,10,0,0,110,70,10,-20,-30,190,40,10,-40,30,180,40,10,120,-30,100,40,10,150,-50,150,40,11,-90,60,-20,30,11,-80,60,20,20,12,140,-40,-50,10,12,170,-40,-50,10,12,190,-40,-30,10,12,140,-40,-20,10,12,170,-40,-10,10,12,140,-40,10,10,13,170,0,-170,70,13,270,-10,-140,60,13,100,40,-150,50,13,150,-30,-100,40,13,240,40,-190,30,13,220,40,-120,30,14,170,0,150,70,14,260,0,160,70,14,330,-30,190,40,14,330,-30,130,40,14,200,50,210,20,14,230,-50,100,20,17,380,-10,-140,60,17,340,20,-190,50,17,310,0,-140,60,17,380,-40,-210,30,17,310,-50,-210,20,17,400,40,-190,30,18,340,0,160,70,18,410,-20,110,30,18,420,20,180,30,18,400,40,110,30,18,410,-30,180,30,18,360,-50,100,20],[0,-360,0,20,80,0,-440,0,-20,60,1,-370,0,-60,80,1,-480,0,-90,40,2,-350,0,60,80,2,-440,0,60,60,3,-350,40,20,40,3,-420,40,0,30,3,-350,40,-30,40,4,-300,0,-10,60,4,-170,0,0,40,4,-100,20,20,20,4,-90,-20,0,20,4,-120,-40,30,20,4,-220,10,0,20,5,-220,-10,-70,50,5,-300,-10,-70,50,5,-120,-40,-70,40,5,-130,40,-110,30,5,-120,40,-70,40,5,-120,-40,-120,30,6,-190,0,70,40,6,-250,-10,70,50,6,-110,-40,110,30,6,-110,40,50,30,6,-110,-30,50,30,6,-220,30,110,30,7,-310,40,-20,30,7,-130,50,30,20,7,-100,50,30,20,7,-310,50,20,20,7,-140,50,-30,10,7,-110,50,-30,10,8,70,-10,-10,30,8,-30,20,0,20,8,-50,-10,-10,30,8,20,10,0,20,8,110,-40,30,20,8,-10,-40,30,20,9,0,30,-110,30,9,0,40,-60,30,9,-20,-40,-60,20,9,100,-30,-60,30,9,10,-40,-50,30,9,-80,30,-120,30,10,20,40,110,30,10,40,30,50,30,10,-10,-40,110,30,10,50,-40,50,20,10,110,-40,110,30,10,100,30,120,30,11,-10,50,30,20,11,30,50,30,20,11,-70,50,30,20,11,-70,50,-30,10,11,-20,50,-30,10,11,10,50,-30,10,12,180,0,-10,40,12,300,0,0,40,12,240,10,0,20,12,130,10,0,20,12,150,-40,30,20,12,240,-20,0,20,13,150,40,-110,30,13,140,30,-50,30,13,270,-40,-120,30,13,150,-40,-120,30,13,240,30,-50,30,13,260,-40,-50,30,14,220,-40,120,30,14,260,40,120,30,14,250,40,50,30,14,250,-40,50,30,14,150,40,110,30,14,150,-30,120,30,15,120,50,-30,10,15,150,50,-30,10,15,220,40,-30,10,15,250,40,-30,10,15,210,40,30,10,15,240,40,30,10,16,420,0,-10,60,16,330,10,0,20,16,480,-20,30,30,16,370,-50,20,20,16,340,-20,0,20,17,420,0,-40,60,17,280,40,-130,20,17,490,-20,-40,20,17,370,-50,-40,20,17,370,50,-40,20,17,300,-10,-140,10,18,420,0,50,50,18,480,-10,40,20,18,370,50,40,20,18,370,-40,60,10,18,430,60,40,10,19,420,40,0,30,19,370,50,-20,20,19,370,50,20,20,19,450,40,-30,20,19,450,40,30,20,19,300,60,-20,10],[0,-360,10,-10,70,0,-460,0,0,40,0,-420,-10,40,40,0,-430,-10,-40,30,1,-350,-30,-70,40,1,-420,-40,-90,30,1,-460,-40,-90,30,1,-360,20,-60,30,1,-370,-80,-100,20,1,-420,10,-60,20,2,-420,-30,70,50,2,-360,-30,70,40,2,-330,-80,110,20,2,-350,20,60,30,2,-370,-80,90,20,2,-470,-40,100,20,3,-340,40,20,50,3,-420,40,-10,40,3,-330,70,-30,30,3,-370,50,-30,40,3,-420,40,40,30,3,-300,40,-30,30,4,-290,20,-10,50,4,-210,-20,50,40,4,-110,10,50,40,4,-160,-30,-50,30,4,-230,30,0,30,4,-160,10,-50,30,5,-130,-20,-90,60,5,-180,-80,-160,30,5,-290,-80,-130,30,5,-230,-80,-150,30,5,-140,-80,-170,30,5,-80,40,-80,30,6,-110,0,80,70,6,-190,-20,80,60,6,-170,-80,160,30,6,-240,-80,140,30,6,-100,-80,170,30,7,-110,50,0,30,7,-200,50,0,30,7,-260,40,0,30,7,-70,50,0,30,7,-160,40,0,30,7,-120,40,50,20,8,80,-20,50,40,8,-20,-30,50,40,8,30,0,-50,40,8,-60,0,-50,40,8,110,0,-50,30,8,-20,20,50,30,9,40,-10,-100,70,9,-70,10,-90,60,9,-70,-80,-180,30,9,-10,-80,-180,30,9,50,-80,-170,30,10,-10,-20,90,70,10,100,-20,90,70,10,50,-70,170,30,10,-40,-80,170,30,11,0,50,0,30,11,100,50,-10,40,11,-40,50,0,30,11,50,50,0,30,12,160,0,50,40,12,210,0,-50,30,12,130,-20,-50,30,12,280,30,0,30,12,190,30,0,20,12,240,30,0,20,13,220,0,-100,70,13,140,-20,-90,70,13,100,-80,-170,30,14,190,0,100,70,14,140,-70,160,30,14,120,-40,90,40,14,270,-50,120,20,15,320,50,0,40,15,230,50,0,30,15,160,50,0,30,15,170,40,50,30,15,220,40,-50,30,16,390,20,0,60,16,320,30,0,50,17,370,0,-90,20,17,430,-10,-80,20,17,290,-50,-120,20,17,460,-20,-60,10,17,340,10,-70,10,17,330,-50,-100,10,18,360,0,80,30,18,420,-10,80,20,18,310,-50,110,20,18,340,-40,90,10,18,450,-20,60,10,18,370,-40,80,10,19,360,40,0,60],[0,-350,0,0,50,0,-410,-10,0,40,0,-370,-80,50,20,0,-390,0,-50,30,0,-390,-80,-50,20,0,-380,-10,50,30,1,-380,0,-60,30,1,-370,30,-130,20,1,-390,0,-100,20,1,-340,0,-60,20,1,-400,-40,-120,10,1,-370,-40,-120,10,2,-380,-10,90,30,2,-370,30,130,20,2,-400,30,120,20,2,-410,-40,120,10,2,-360,-40,120,10,2,-330,-40,120,10,3,-380,80,50,20,3,-380,40,0,20,3,-380,80,-50,20,3,-350,80,50,20,3,-300,110,0,10,3,-280,110,0,10,4,-150,0,-10,70,4,-300,-10,0,40,4,-80,0,30,60,4,-100,-60,-30,30,4,-150,-70,-50,20,4,-240,0,0,10,5,-140,-20,-60,50,5,-90,10,-70,30,5,-300,0,-170,10,5,-270,0,-170,10,5,-240,0,-170,10,5,-120,-60,-110,10,6,-140,30,60,50,6,-90,0,70,30,6,-80,40,60,30,6,-140,-30,60,20,6,-180,-20,60,20,6,-250,0,160,10,7,-130,40,20,50,7,-70,50,30,20,7,-190,40,30,20,7,-110,40,-40,20,7,-170,40,-30,20,7,-80,40,-20,20,8,70,0,20,70,8,-20,0,-10,50,8,-80,-20,-20,60,8,40,-20,-50,60,8,0,-40,40,30,9,40,0,-60,70,9,-90,-30,-70,40,10,40,0,60,70,10,130,0,170,10,11,30,40,-20,60,11,80,40,30,30,11,10,40,50,30,11,100,40,-30,20,11,140,110,0,10,12,220,10,-20,80,12,190,-40,50,40,12,250,-50,40,40,12,120,-10,0,30,12,280,0,50,20,12,100,-40,-50,20,13,210,20,-60,50,13,270,30,-60,30,13,260,-20,-70,20,13,110,-10,-70,10,13,250,60,-100,10,13,210,-60,-60,10,14,230,-40,70,40,14,190,-10,60,40,14,250,10,60,30,14,180,-60,70,20,14,280,-30,60,20,14,210,50,70,10,15,220,40,-20,50,15,160,40,-30,20,15,280,40,-30,20,15,200,40,40,20,15,260,40,30,20,15,170,40,20,20,16,390,0,10,60,16,460,10,-10,30,16,360,-50,-30,20,16,450,-30,-10,20,16,460,20,30,20,16,360,20,-50,20,17,360,0,-70,30,17,400,0,-60,20,17,430,-10,-60,10,18,360,10,60,30,18,410,0,60,10,18,430,-10,60,10,19,380,40,20,30,19,370,50,-30,20,19,420,40,0,20,19,400,40,-30,20,19,350,40,-10,20]],yx=["*62*MIAAAAMMAB*6*g*93*EAAAAACYAwAAAIARAAAAgAMcAAAAOMABAAAAAwkAAACAOQAAAAAYAQ*84*CYAwAAAIAZAAAAgAMcAAAAOMABAAAAAQgAAACAOQAAAACYAQ*76*CAEAAAAACYAwAAAPj/AwAAwP8/AAAA/P8DAACA/z8AAACw/wEAAACYAQ*76*CAEQAAAICfHwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD4/wEAAACYAw*84*D8AwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD4/wEAAAAw*85*ID/HwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD4/wEAAABw*85*ID/HwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD4/wEAAABQAQ*78*CQAAAID/HwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD4/wEAAAD8Aw*78*CQAAAAD8BwAAAPj/AwAAwP8/AAAA/P8DAACA/z8AAAD4/wEAAAD8AwAAAAAP*72*CQAAAAD8BwAAAPj/AQAAgP8/AAAA+P8DAACA/z8AAADw/wAAAAD8AwAAAIAfAAAAAPAB*70*D8AwAAAPj/AQAAgP8fAAAA+P8BAACA/x8AAADAPwAAAAD4AwAAAIAfAAAAAPABAAAAABsAAAAAsAEAAAAACQ*48*D9HwAAAPj/AQAAgP8fAAAA+P8BAAAA/w8AAADgfwAAAAD8AwAAAIAfAAAAAPABAAAAABsAAAAAsAEAAAAACQ*42*BAAAAMD/PwAAAPz/AwAAwP8/AAAA+P8DAACA/x8AAAD4/wEAAAD8BwAAAIAfAAAAAPABAAAAABsAAAAAsAEAAAAACQ*47*MD/PwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wMAAID9MwAAAIAfAAAAAPABAAAAAB8AAAAA8AE*47*DAAQAAAMD9PwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAADc/wMAAID9MQAAAIAfAAAAAPABAAAAAB8AAAAA8AE*47*DAPwAAAMD/PwAAAPz/AwAAgP8/AAAA/P8DAADA/z8AAAD8/wMAAID9NwAAAIAfAAAAAPABAAAAABsAAAAAk*49*CAPwAAAMD/PwAAAPz/AwAAwP8/AAAA+P8BAADA/z8AAAD8/wMAAID8FwAAAIAfAAAAAP*8*k*55*CABwAAAMD9PwAAAPz/AwAAwP8/AAAA+P8DAADA/z8AAAD8/wMAAID9EwAAAIAf*70*CABwAAAMD/PwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wMAAID9NwAAAAAP*70*BAMQAAAMD/PwAAAPz/AwAAgP8/AAAA/P8DAADA/z8AAAD8/wMAAID9Nw*78*EAAAAMD/PwAAAPz/AwAAgP8/AAAA+P8BAADA/z8AAAD8/wMAAID8Fw*78*EAAAAMD9OwAAAPz/AwAAwP8/AAAA+P8BAADA/z8AAAD8/wMAAID4Ew*83*MD/PwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wMAAID5Mw*83*MD/PwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wMAAID5Mw*68*CAATgAAAA8gAcAAMD/fwAAAPz/AwAAgP8/AAAA+P8DAADA/z8AAAD8/wcAAMD/fwAAAByAAw*60*CAATgAAAA8gAcAAMD/fwAAAPz/AwAAwP8/AAAA+P8BAADA/z8AAAD8/wcAAMD/fwAAAByAAw*60*CAATgAAAA8gAcAAMD/fwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wcAAMD/fwAAAByAAw*60*CAATgAAAA8gAcAAMD/fwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wcAAMD/fwAAAByAAw*75*MD/PwAAAPj/AwAAgP8fAAAA/P8DAADA/z8AAAD8/wMAAIB/Pw*83*MD/PwAAAPz/AwAAwP8/AAAA+P8DAACA/z8AAAD4/wMAAADw*85*MD/PwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wMAAIB5Mw*83*MD9OwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wMAAPC//w*83*ID9GwAAAPj/AwAAgP8fAAAA/P8DAADA/z8AAAD8/wMAAPA//wAAAAIAD*76*MD9OwAAAPz/AwAAwP8/AAAA+P8BAACA/z8AAAD8/wMAAPA//wAAAAIAD*76*MD9OwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wMAAPAv/wAAAAIAD*76*MD5OQAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wMAAIABM*84*MD9OwAAAPz/AwAAgP8/AAAA/P8DAADA/z8AAAD8/wMAAIBhM*85*D+BwAAAPD/AAAAAP8PAAAA+P8DAADA/z8AAAD8/wMAAIDwE*85*D+BwAAAPD/AAAAAP8PAAAA8P8AAAAA/w8AAADg/wAAAADw*86*D2BgAAAOD/AAAAAP4PAAAA4P8AAAAA/g8AAADgfwAAAADw*86*D+BgAAAOD/AAAAAP4PAAAA4P8AAAAA/g8AAADgfwAAAADw*86*D+BgAAAOD/AAAAAP4PAAAA4P8AAAAA/g8AAADgfwAAAADw*87*MAgAAAOB/AAAAAP4PAAAA8P8AAAAA/g8AAADgY*96*gAAAOBwAAAAAF4PAAAA8PcAAAAADg8AAADgY*100*OBwAAAAAF4PAAAA4PcAAAAADg8AAADgY*100*OBgAAAAAF4HAAAA4HcAAAAADgcAAADAY*100*MBgAAAAAF4HAAAA4HcAAAAADgcAAABAI*100*OBwAAAAAF4HAAAA4HcAAAAADgc*106*MBgAAAAAF4HAAAA4HcAAAAADgc*114*FwDAAAAwDcAAAAADAM*115*wDAAAAwD*6*DAM*53*","*185*IAxAAAAwJwzAAAAjBAD*113*MAxAAAAwJwzAAAAjDAD*113*Nw/BwAA4P17AAAA3r8HAADg+Xk*106*N6/BwAA4P37AAAA3r8PAADg+XsAAACMCAM*91*D4AQAAAN7/BwAA4P//AAAA/v8PAADg/f8AAACcHwc*91*D4AQAAAN7/BwAA4P//AAAA/v8PAADg/f8AAADcPwc*91*D4AQAAAN7/BwAA4P3/AAAA3v8PAADg/X8AAADcPwc*91*DwAQAAAN6/BwAA4P//AAAA//8PAADg/XsAAACMHwc*91*D4AQAAAN7/BwAA4P9/AAAA/v8HAADg/X8AAACAHw*92*D4AQAAAN7/BwAA4P9/AAAA/v8HAADg/X8AAADMPwM*91*D4AwAAAP7/BwAA4P9/AAAA/P8HAADg/38AAADevwc*91*D4AQAAAN7/DwAA8P//AAAA//8LAADw/f8AAADevw8AAAAc*85*OD58QAAAN//DwAA4P//AAAA/P8DAADw/f8AAADfvw8AAAAcAAAAAIABAAAAABgAAAAAgAE*62*OD58wAAAP//DwAA4P//AAAA/P8DAADw//8AAADfvw8AAAAcAAAAAIABAAAAABgAAAAAgAE*62*OD58wAAAP//DwAA4P//AAAA/P8DAADw//8AAADfvw8AAAAcAAAAAIABAAAAABgAAAAAgAEAAAAAHAAAAACAAQ*47*OD58wAAAN//DwAA4P9/AAAA/P8DAADw/f8AAADf/w8AAADcBwAAAIABAAAAABgAAAAAgAE*62*OD58QAAAN+/DwAA8P//AAAA//8LAADw/f8AAADf/w8AAADcBwAAAIABAAAAABgAAAAAgAE*62*OD58wAAAN//DwAA4P9/AAAA/P8DAADw/f8AAADf/w8AAADcBwAAAIABAAAAABg*13*G*56*OD58wAAAN//DwAA8P//AAAA//8LAADw/f8AAADf/w8AAADcBw*83*OD58QAAAN//DwAA4P1/AAAA3P8DAADw/f8AAADf/w8AAADABw*83*OD58QAAAN+/DwAA4P9/AAAA/P8DAADw/fsAAACf/w8AAABAB*84*OD58QAAAN//DwAA4P9/AAAA/P8DAADw/f8AAADf/w8AAABAB*84*OD58QAAAN7/DwAA8P//AAAA//8LAADw/f8AAADe/w8AAABAB*84*OD5+QAAAN7/DwAA4P9/AAAA/P8DAADg/f8AAADe/w8AAADABw*77*cgAcAAOD/fwAAAP7/DwAA4P9/AAAA/P8DAADg//8AAAD+/w8AAOBBf*78*cgAcAAOD/fwAAAP7/DwAA4P1/AAAA3P8DAADg//8AAAD+/w8AAOBBf*78*cgAcAAOD/fwAAAP7/DwAA4P9/AAAA/P8DAADg//8AAAD+/w8AAOBBf*78*cgAcAAOD/fwAAAP7/DwAA8P//AAAA//8LAADw//8AAAD+/w8AAODBfw*83*OD/fwAAAP7/DwAA4P1/AAAA3P8DAADg//8AAAD+/w8AAABAB*84*OD5eQAAAN6/DwAA8P3/AAAA3/8LAADw/fsAAACe/w8AAABAB*84*OD5eQAAAN6/DwAA4P1/AAAA3P8DAADg/fsAAACe/w8AAABAB*84*OD5eQAAAN6/DwAA4P1/AAAA3P8DAADg/fsAAAD//x8AAPDH/wE*82*ODxeAAAAN6/DwAA4P17AAAA3L8DAADg/fsAAAD//x8AAPDH/wE*82*ODxeAAAAJ6/DwAA8P//AAAA//8LAADw+fsAAAD//x8AAPDH/wE*82*ODxeQAAAN6/DwAA4P9/AAAA+P8DAADg/fsAAAD//x8AAPDH/wE*82*ODxeQAAAJ6/DwAA4P17AAAA2L8DAADg+fsAAACe/w8AAACAAw*83*ODxeAAAAJ6/DwAA4P17AAAA2L8DAADg+fsAAAAevw8AAABg*85*ODxeAAAAJ6fDwAA4P17AAAA2L8DAADg+fkAAAAe/w8AAABg*85*ODxeAAAAJ6/DwAA4Pn7AAAAmr8PAADg+fsAAACevw8AAABg*85*ODxeAAAAJ6fDwAA4P9/AAAA+P8DAADg+fkAAACevw8AAABg*85*ODxcAAAAJ6fDwAA4P9/AAAA+v8HAADg+fkAAAAevw8AAABg*86*DwAAAAAB6fBwAA4Pl5AAAAmJ8DAADg+XkAAAAe/wcAAADg*80*CgAAAADgAAAAAJ6fBwAA4Pl5AAAAmJ8DAADg+XsAAAAevgcAAADg*93*B6fBwAAwPl5AAAAmJ8DAADg+X8AAAAc/Ac*98*ByPBwAAwPk5AAAAgB8AAADA8X8AAAAYeAM*98*ByOAwAAwPE5AAAAAB8AAADA8T8AAAAAe*100*BiPAwAAgPE5AAAAAB8AAADA8T8AAAAAe*100*BgOAQAAgPEYAAAAGI8BAACA8R8AAAAAe*108*PEYAAAAGI8BAAAA8R8AAAAAe*108*P*8*8AAAAAgAcAAAAAe*108*O*8*4*61*","*449*MAx*6*wHAAAA4H*6*BAI*63*C*36*EAgAAAOBmAAAAAP8OAAAAcO8AAAAAYgQ*62*BC*36*CBAAAAHDmAAAAgPccAAAAOM8BAAAA4QgAAAAAB*56*BC*36*BCAAAADjGAQAAwPM8AAAAHI8DAACA4R*6*Bg*49*BCAAAABCAAQ*31*IABEAAAAByGAwAAwPF4AAAAHg8HAADA8C*6*Bg*49*BG*40*IAAIAAAAA4PBwAA4PBwAAAADg8GAABg8G*6*DwAAAADg*35*Qg*6*BG*40*GAAYAAAAA8PDgAA+PzjAQCAx38eAAAw/MMAAAAADwAAAADg*30*gAAAAQgAE*46*DAAwAAAgAcPHgAAeP7vAQCA//8/AAC4/58BAAAADwAAAABg*29*wwAAAAQgAE*46*DgAgAEAgAcOPgAA/PDgAwDA//8/AAD8//8DAAAADwAAAABg*15*EAAAAMM*7*ww*54*BhAgAMAwAcPPgAA/PDgBwDg//9/AAD8//8HAAAADyAAAABgAAAAAE*8*YGAAAAYM*7*g*55*BxggAMA4AEPeAAAHvCBBwDg////AAD+//8HAEAADyAAAABgAAAAAMAg*6*YGAAAAIE*64*zgAAMA4AEPcAAA/vBhDwDgf///AAD+9/0HAAAAD0AAAAB8AwAAAMAw*6*wG*70*7wAAcA8AAf8AAAf/zjDwDw////AAD///sPADCAH8AAAAD4AQAAAMAx*78*7wAA4A8AAf8AAAf/7PHwDw////AQD///8fADAAH8AAAADwAQ*78*BkAAAA/wAA4A8AAf8AAAD/gBHwD4////AQD///8fADCAH8ABAAD4AQ*78*BkAAAA/wAA4A8AAf8AGAD/gBHgD4////AYD3//8eADCAH8ABAADYAQ*78*BgAAAA/wAA8A8IAf4AGAD/gBHgD4////AYD///8fADCAH8ABAAKYAQQ*77*DgAAAA7wAA8A8IAf4ACA7/hhHgD4////AQD/9/8fADCAH8AAAAKQAQw*77*DgAAAA/wAQ4A8IAf4AGAf/jhHgD4/9//AYD/9/8fADCAH8ABAAIAAAQ*77*DgAAAA/wAQ4A8IQf9gGA//jhHwD4v5//AYD/8fEfAHAAH8AB*84*DgAAAG/wQA4A8I8f/gGA//jhHwD4jx//AYD/8OEfAHAGD8wB*83*DBgwAAH/w4A8A8Acf/gGAf/jhHwD4Bx/+AYB/8OAfAPAHDv4BADAAw*61*CAAwAcAAA4AMABAIAHBh4AAH7w4A8A8Acf/gAAP/jBHwD4Ax/8AQB/8OAfAPAHBv4AAHoA4AcAgAMAHAAAeADAAQAAAQAI*38*CABwAcAAB4AMABAIAHBDwAAH7w4AcA8AcP/AAAP/DBDwDwAx/4AQB/8MAfAPAHBv4AAHoA4AcAgAcAHAAAeADAAQAAAwAc*38*CABwAcAAB4AMABAIAHBhwAAH7wwAcA8AcP/AAAP/DBDwDwAQ/4AQA/8MAPAPAHBvwAAHwAwAcAgAcAHAAAeADAAQAAAwAc*38*CABwAcAAB4AMABAIAHABwAAH7gwAcA4AMP/AAAP/CADwDwAQ/wAAA/8MAPAPAHAPwAAHgAwAEAgAMAHAAAeADAAQAAAwAc*47*wAMABAIAHABwAAH7wwAcA4AMP/AAAH/CBDwDwAQ/4AAA/8MAPAOAHBPwAAHgAwAEAgAMAHAAAEAC*56*gAIAAAAAHABwAAHxg4AcA4AcPfAAAHvCADwDgAw/8AAB+4OAPAOAHAH4AADQAwAI*76*GAAQAAHzg4AMA4AcPfgAAPvDABwDgBw/+AAB+8OAHAOACBnQAAAwAAAI*82*HhgYAMAwAcOfgAAfvDgBwDgBw9+AAAe4IAHAMAAAHAAAAgAAAI*82*FhgAAEAwAcPPgAAfPDgBwDgAw94AAAc8IAHAMAABj*91*BgAgAEAwAMOOAAAPPDAAwDAAw98AAAc4IAHAMABADg*90*BBAgAEAgAMOPAAAPPDAAwDAhx8+AAA84IADAIABBDg*97*gAMGHAAAePjhAwDAjz8+AAA88MADAIABABgAABAAAAE*89*gAMOHAAAePjDAQCAjx8/AAA4+MEDAIADBBgAABAAg*93*MfDAAAePjBAQCAlz89AAB4+MEBAAADBhw*91*BgAAAAAIYfDAAAcPjhAAAAjx8fAABw+MEBAAADDww*99*YfBAAAcPjhAAAAn58PAABw+OEAAAADDgw*99*QPBgAA4PjhAAAAn58PAABw8OEAAAAGBAQ*100*JAAAA4PBgAAAAHp8PAADg8GAAAAAGAAY*105*wABwAAAAHo8HAADg8XAAAAAEAAI*105*wABwAAAAPo0HAADAYTg*113*gAAQAAAAPMADAADAQTg*113*gAEQAAAAOMADAACAAR*122*GIABAACAARg*121*EI*7*Qg*121*II*7*wg*131*Q*185*","*333*BE*123*QCAAAAwH*123*OIEAAAAcM4AAAAAY*116*OEIAAAAOI4BAAAAYQg*113*gOAQAAAAGA4DAACAYB*6*Bg*106*wOAgAAAADg4HAABA4G*6*Bg*101*GAAAAYPBgAAAABg8OAABg8G*6*Dg*49*GBAAAACB*44*OAAAAcPDhAAAAhx8OAABw8OAAAAACDg*34*BAQAAABAQ*6*GB*50*GAAAAcP7nAACA9/8eAAB4/u8BAAABDgg*19*QAAAAAQG*6*BAYAAABAY*58*GAAAAeP7uAQCA//8/AAD4//8DAIAADh*11*EAg*6*wGAAAAwG*6*BAIAAAAgg*6*C*51*GAAAAGPCAAwDA//8/AAD8//8DAMAALjAAAAAMAwAAAMAw*6*wDAAAA4C*7*g4AAAAgw*58*OAAAADPAAAwDA//9/AAD+//8HAMDAP3AAAAAcAwAAAMAw*6*oHAAAAIE*7*gwAAAAgQ*55*QAAPAAAADPAABwDg//9/AAD+//8HAGDAP2AAAAAYBwAAAOBQ*6*YEAAAAYE*7*gw*55*Bg*7*PAAAA5vjxBgDg//9/AAD++/8HAGDAX0AAAAAGBgAAAGBg*6*YGAAAAcM*8*g*55*BgAAAAQAAPYAAAdv7nBwDw////AAD///8PAHDgbsAAAAAOBgAAAHDg*6*UOAAAAEI*7*Qg*55*BgAAAAYAAPQAAAB/YODgDw////AAD///8fADDAfsAAAAAPDwAAAHCg*6*MIAAAAMI*64*DgAAAAIAAPwAAAB/gBDgD4////AYD3//8cADjg98ABAAALDAAAADD*7*MM*70*DgAAAAMAAPwAAAA/gDHAC4///fAYD7//8dADjg1oABAAAHDAAAAGD*7*IE*70*DwAAAAEAAPgACAA/ABHAD4////AYD7//89ABhg5oABAAAGDgAAAGBg*78*DwAAAAMAAPwAGA4/DxHAD4////A8D///8/ABjgZoADAAAGBg*84*DwAAAAOAEPyAGAe/7nHQD8////A8D///8/ABzAZoAD*89*BjwAAEA+AMP+AGAP/7PPwD8////A8D9//87AJwBIJAD*81*IAAADAAABzggAcA+AMP+AHAf/DAPwD8//+/A8D///8/ANwBAHgDAAgAAAM*68*MAAAHAOABAHgAAB7ggA8A+AEP+AHAH/DAPwD8////A8D///8/APwBAPgDAB4AgAcA4AEAcAAABAAAAg*53*eAAAHAOABAHAAAB9ggA8A+AEP+AHAH/AAPwD8/+//A8D/5/4/APwBAPgDAB4AgAcA4AEAcAAADAAAAw*53*eAAAHAOABAHAAAB/ggA8A+AEP8AHA//DwPwD8f+//A8D/4/w/AOwBAHgDAB4AAAcA4AEAcAAADAAAAw*53*eAAAHAOABAHAAAB9gAA8A+AEP8AHAf/DgPwD8P8//A8D/Yfg/AOwBAHADAB4AAAcA4AEAcAAADAAAAw*53*MAAADAOABAHAAAB9ggA8A+AEP8AHAL/BAPwD8H4//A8D9YPA/AOgBAHgDAB4AAAcAwAAAM*68*MABADgAAB8AgB8A+AEO+AHAC/AAPwD8Bw7+A8A9YMA7AMgBADgDAAgAAAE*74*IAAABAAAB9ggA8A+AEP+AGAe/DgPwD8Aw/8A8AZYIA7AAgAABAB*89*DsAgA0AuAMG3AGAe+DgHQC4AQ7YA4ADYAA4*7*B*90*MAgAwAOAMO3AGAc/DgHAA4AA/AAYADYAAY*98*MAAAwAcAAGwAGAB+AAHAA4AA7AAYADYAAc*98*YAAAwAcAAG4ACAR/AgHgB4gB/AAQADYAAM*98*YAAAYAcAQG4gAA5/hxDgBwgD/gAAAD4AAM*98*YAAAYAYAQOYgAAx/hjDgBwgB/gAAAG+AEM*98*QAAAIA4AAfcAAATvghBwBggD9gAAAG+AEGAAAABg*92*xgAAMAwIAfcAAADvgBBwDggB9wAAAE+AEGAAAADw*92*gAAAEAwAEfMAAAHPgBBwDAgB9wAAAM+AECAAAADg*96*EAgAEPOAAAHPiBAwDAgR84AAAI8AEB*104*gAEJGAAAOPCAAQCAAR8YAAAI8AAB*106*MADAAAOADAAQCAAw8cAAAQ8I*108*IADAAAcADgAAAAAwAcAAAgQ*109*YABgAAYABgAAAABgAGAAAAQ*109*gAAgAAwAAwAAAADAAD*117*QAAgAE4AAAAGAAD*122*MYAAAAMIAB*122*YEAAAA4G*124*wDAAAAwD*132*k*61*","*311*BCAAAAERAAg*10*KEAB*107*BCAAAAFRAAg*10*KEAD*18*B*8*J*79*BGAAAAHzAAwAAgAMYAAAAKMAB*18*B*8*JAAAAAO*73*BCAAAADjAAwAAgAMYAAAAKIAB*18*B*8*PAAAAAO*73*BCAAAADjAAQAAgAMY*6*Q*19*B*8*PAAAAAG*79*DiAAQAAgAMc*6*Q*19*B*8*OAAAAAG*79*DjAAQAAgAMc*6*YAAAAAY*13*B*8*GAAAAAG*79*DjAAQAAgAdcAAAAAIYAAAAAQ*13*Bg*6*QGAAAAAG*60*gAAAAAg*12*DjAAQAAoAfcAAAAEIQ*13*BAAAAEBg*6*QOAAAAAG*8*Y*50*BgAAAAAgAEAAAACBAAAADjAAQAAsAfcAAAAMsY*13*BAAAAGBg*6*QOAgAAAO*6*gAYAAAAAC*44*RgAAAAQgAEAAAADHAAAAHjAAwAA8AfeAAAAO8YNAAAAY*7*BAAAAGDgYAAAAAwPBgAAAO*6*wC4AAAAAC*44*RgAAAA4oAEAAAADHAAAAHjAAwAA8AfeAAAAesYNAAAAY*7*BgAAAGDgYAAAAAwPBgAAAOgBAAAAwD4AAAAADAM*42*RgAAACQoAEAAAADHAAAAHjgAwAA8AfeAAAAesYNAAAAQ*7*BgAAAGDgYAAAAAwPBgAAAO*6*wDYAAAAADAM*42*RgAAACQoAEAAAALHAAAAHjgAwAAsAfeAAAAeuYNAAAAQ*7*BgAAAGDgYAAAAAwOBgAAAO*6*wCYAAAAACAI*42*RgAAADAsAEAAAAPDAAAAHjgAQAAsAfeAAAAeOYBAAAAY*7*BgAAAEDgYAAAAAQOBgAAAO*6*gAYAAAAAC*45*gAAADAsAEAAAANCwAAAHjgAQAAoGfeAAAAeO4BAAAA4*7*BgAAAEDg*6*QPAgAAAO*8*Y*51*gAAADAM*6*PCwAAAHjgAQAAoAfeAAAAeOYBAAAAY*7*BgAAAEDg*6*QPAAAAAO*8*Y*55*DAc*6*PCwAAAHjgAQAAoAfeAAAAeOYBAAAAYwwAAAAABgAAAADg*6*QOAAAAAO*8*Y*55*DAc*6*PDwAAAHjgAQAAgAceAAAAeOYBAAAAYwwAAAAABgAAAADg*7*OAAAAAO*8*Y*55*DAMQAAAAAfCwAAAHrgBQAAgEceAAAAeO4BAAAA4gAAAAACBgAAAADg*7*OAAAAAO*8*Q*55*DAMQAAACAcywAAAHrgDQAAgAceAAAAcOYBAAAgYEAAAAADBgwAAADg*7*PAAAAAO*8*Q*55*DDMQwAADAcywAAAHvgDQAAgA8eAAAA8OYBAAAAQ*6*DBgwAADDgw*6*OAAAAAG*8*Q*48*QAIAAAADDMRwAADAcywEAAHvgCQAAgA8eAAAA8OYBAAAAQ*6*DBhwAADDgwAEAAAMOCAAAAG*8*Q*39*CAAwAcAAA4AMABAIDDORwAADgcywEAAHvgGQAAgE8eAAAA8O4BAAAAYAAAAIADBhwAADjgwAEAgAMOHAAAOGDAAQ*44*CAAwAcAAA4AMABAIDDORwAADgcwwEAAHPgGQAAAA8eAAAA8OYBAAAAYAAAAIADBhwAADjgwAEAgAMOHAAAOGDAAQ*44*CAAwAcAAA4AMABAIDDORwAADgcwwEAAHPgGQAAAA8eAAAA8OY*10*IADBhwAADhgwAEAgAMOHAAAOGDAAQ*44*CAAwAcAAA4AMABAIDDORwAADgcwwEAAHPgGAAAAA8eAAAA8OY*12*DBhgAADhgwAEAgAMOHAAAOGDAAQ*53*QAIAAAADDORwAADAcwwEAAHPgCAAAAA8OAAAA8OYAAAAAY*6*DBgwAADBgwAEAAAMOCAAAAG*64*DDOQgAADAYwwAAAHPgCAAAAA8OAAAA8OYAAAAAY*6*DBgwAADBgw*6*GAAAAAG*64*DAOQAAACAYwwAAAHLgDAAAAA8OAAAA8OYAAABAACAAAAADBgwAAABg*7*GAAAAAG*64*CAOQAAAAAYAwAAAGDg*6*8OAAAA8OQAAABAACAAAAAEBgIAAABg*7*GAAAAAG*64*CAOQAAAAAYAQAAAGDg*6*8OAAAA8OYAAADAQGQAAAAEBgIAAABg*7*G*70*CAOQAAAAAYAQAAAGBg*6*8OAAAA4OYAAABAYCQAAAAEBgIAAABg*7*G*70*CAMQAAAAAYAQAAAGBg*6*8OAAAA4OQAAABAACAAAAAEAAIAAABg*7*G*70*CAFwAAAAAYAQAAAGBg*6*8OAAAA4PQ*19*Bg*7*G*64*QAAAAACAFwAAAAAYAQAAAGB*7*4OAAAA4PQ*19*Bg*7*G*64*YAAAAACAHwAAAAAIAQAAAGB*7*4OAAAA8PYAAAAAY*13*Dg*7*O*64*4AAAAACAHw*11*EB*7*4GAAAA4GQ*19*Dg*7*P*64*4AAAAACAHg*20*4GAAAA4GQ*19*Bg*7*O*64*4*7*Hg*20*4GAAAA4GQ*19*Bg*7*O*64*4*7*Bg*20*4GAAAA4GQ*19*Bg*7*G*72*Bg*20*4GAAAA4G*20*Bg*86*B*15*YGAAAA4G*20*Bg*102*QGAAAAwG*124*QCAAAAwC*124*QCAAAAQC*124*QAAAAAQC*130*QC*130*QC*194*","*319*E*14*k*13*Cw*99*CBEAAAAgEgSAAAAAB0AAAAABQIAAAAACw*99*CDEAAAAgEwSAAAAIB8AAAAA5R4AAAAACw*99*CDAAAAAgGceAAAAcM8AAAAA5R4AAAAACg*99*CD*6*GceAAAAMM8AAAAA5Qw*114*GceAAAAcM4AAAAAYQw*108*GAAAAAGIMAAAAsO4AAAAAY*22*E*78*B*8*GAAAAAOIMAAAAoO4AAAAAY*7*B*14*E*78*Dg*7*OAAAAAPIMAAAA8O8AAAAA4g*6*BgAAAAB*8*E*64*Q*7*BAAAAADg*7*OAAAAAPIMAAAA8O8AAAAA8g*6*BgAAAAB*8*GAAAAAE*58*Q*7*BAAAAAB*8*OAAAAAPYMAAAA8O8AAAAA8g*6*DgAAAABg*7*GAAAAAE*58*Q*7*BAAAAABg*7*PAAAAAPcMAAAA8O8AAAAA8gwAAAAADgAAAABg*7*GAAAAAG*58*Y*7*BgAAAAB*8*PAAAAAPcOAAAA8O8AAAAA9gwAAAAADgAAAABg*7*GAAAAAG*58*Y*7*BgAAAAB*8*OAAAAAPcOAAAA8O8AAAAA9gwAAAAABgAAAARg*7*GAAAAAG*37*gAAAAY*8*g*6*Y*7*BgAAAAB*8*OAAAAAPcOAAAA8O8AAAAA9gwAAAAABgAAAARg*7*GAAAAAG*14*CAI*14*QAAAAAwAAAAYABAAAAABgAEAAAAYAAAAEAABgAAAABg*7*OAAAAAPYOAAAA/+8OAAAA9gQAAAAABgAAAAZg*7*GAAAAAG*9*EAAAACAMAAACAM*8*wAAAAAwAAAAYABCAAAABgAEAAAAYAAAAEAABgAAAABg*7*OAAAAAPYOAACA8e8QAAAA9gQAAAAADgAAAA5gAAAAQAAGAAAAAGB*8*GAAAADAMAAACAM*8*wAAAIAwAAAAYABjAAAABgAEAAAAYAAAAOAABmAAAAZg*7*OAAAAAPYOBAAA8O9AAAAA9gwEAAAADgAAAA5gAAYAwAAGAAAAAGBAAAAABgAGAAAADAMAAADAM*6*IAwAAAMAwAAAAYAhjAAAABgAGAAAAYAAAAOAABmAAAAZgAAQAACCOAAAAAP4OBAAA8O9AAAAA9w4AAAAADgAAAA5gAAYAQAAGIAAAIGBAAAAABgAGAABADAMAAADAM*6*IAwAAAMAwAAAAYAxjAAAABgAGAAAAYAAAAOAABmAAAAZgEAYAAAAOAQAAAP4OBAAA8O9AAAAA9gYEAAAIBgEAAA5gAAYAwAAGYAAAYGBAAAAABgAGAABADGMAAADAM*6*IAwAAAMAwAAAAYAxjAAAABgAGAAAAYAAAAOAABmEAAIZhMAYAAAgOAQAAAP4OBAAA8O9AAAAA9gYAAAAYBgEAAI5gEAYAQAAGIAAAYEBAAAAABgAGAABADAMAAADAM*6*IAwAAAMAwAAAAYAhiAAAABgAGAACAYAAAAOAIBmMAAMZhMAYAAAgOAQAAAP4OBAAA4O9AAAAA9gYAAAAIBgMAAM5hMAYAQAgGIQAAIEBAAAAABgAGAAAADAMAAADAM*8*wAAAIAwAAAAYAhiAAAADgAGAADAYDAAAGAcBmMAAMZgMAQAAAgOAwAAAPYOBAAA7O9GAAAA9gYEAAAMBgMAAM5hMAYAQAwGAwAAoABgAAAABgAGAAAADAMAAACAM*8*wAAAIAwAAAA4AFyAAAAHgAHAADAYDAAAGAcBmcAAMZgMAAAAAwOAwAAAPYOAACA4+8cAAAA5gYAAAAMBgMAAMZhcAYAABwGBwAAwAFwAAAAHgAHAAAADAMAAACAM*8*QAAAIAwAAAA4AFwAAAAHgAHAADAYDAAAEAcBmcAAMBgMAAAAAwOAwAAAPYGBABA4O9AAAAA5AQEAAAMBgMAAMZhcAIAABwGBwAAwAFwAAAAHAAHAAAACAMAAACAM*14*wAAAA4AFwAAAAHgAHAADAYDAAAEAcBgcAAMBgMAAAAAwOAwAAAPYGAAAA4O8AAAAA5AQAAAAMBAMAAMZhcAAAABwGBwAAwAFwAAAAHAAHAAAACAMAAACAM*14*gAAAAwAFwAAAAHgAHAADAQDAAAAAcBgcAAMBgM*6*OAAAAAPYGAAAA4G8AAAAA5*6*MBAMAAMRhcAAAABwGBwAAwAFwAAAAHAAHAAAACAIAAAC*21*Q*13*DAQDAAAAAcBgMAAMBgM*6*GAAAAAPYGAAAA4G8AAAAA5*6*MBAMAAMRhMAAAAAwEAwAAg*15*C*41*CAQ*6*IBgMAAIBAM*6*GAAAAAPYGAAAA8O8AAAAA5*6*IBAMAAMBAMAAAAAgEAQ*62*Q*6*IBgAAAIBAM*6*GAAAAAPYGAAAA4O8AAACA5BAAAAAIBAEAAIBAE*6*E*72*BgAAAAB*8*GAAAAAOYGAAAA4G8AAACA5BAAAAAIBAEAAAB*81*BAAAAAB*8*GAAAAAOYGAAAA4G8AAACAYTAAAAAIBAEAAAB*81*BAAAAAB*8*GAAAAAOYGAAAA4G8AAACAYBAAAAAIAAEAAAB*81*B*14*GAAAAAOYGAAAA4G8AAACAYBAAAAAIAAE*85*BAAAAABg*7*GAAAAAOQGAAAA4G4AAAAAY*7*BAAAAAB*81*BgAAAABg*7*GAAAAAOQGAAAAwG4AAAAAY*7*BgAAAABg*80*DgAAAABg*7*GAAAAAOQGAAAAwG4AAAAAY*7*BgAAAADg*7*G*72*DwAAAABg*7*EAAAAAGQCAAAAwG4AAAAAY*7*BgAAAADg*7*G*72*DgAAAABg*13*GQCAAAAwC4AAAAAY*7*BgAAAADg*7*G*72*DgAAAABg*13*G*6*wCYAAAAAY*7*BgAAAADg*7*O*72*DgAAAABg*13*G*6*wCYAAAAAY*7*BgAAAABg*86*Bg*13*G*6*wCY*13*BgAAAABg*86*Bg*13*G*6*QCY*13*Bg*107*G*6*QAY*122*E*6*QAY*122*E*8*Y*122*E*8*Q*131*Q*131*Q*131*Q*61*","*54*YABgAA8ADwAAAADwAPAADgAO*108*4ADgAA8ADwAAAADwAPAADwAP*108*4ABgAA8ADwAAAADwAPAADwAP*108*4PDgAA8PnzAAAAnz8PAADw+PE*98*PAA8AAAgN+/HwAA+P/7AQCA/78fAAD4//sBAAAfHw8*90*PAA8AAAgN//HwAA+P3/AQCA3/8fAAD4/f8BAACfHw8*90*PD48QAAgP//HwAA+P//AQCA//8fAAD4//8BAIDfvx8*90*PD48QAAgP//PwAA+P//AQCA//8fAAD4//8DAID/vx8*90*Pj7+wMAgP//PwAA+P//AwDA//8/AAD4//8DAMD//z8*90*Pz7/QMAwP//PwAA/P//AwDA//8/AAD8//8DAMC//38AAPgB+AE*82*Pz7/wMAwP//PwAA+P//AQCA//8fAAD8//8DAMD//z8AAPgB+AE*82*Pz7/wMAwP//PwAA8P//AQAA//8fAAD8//8DAMD//38AAPgB+AE*82*PwD/AMAwP//PwAA8P//AAAA//8PAAD8//8DAMC//z8AAPgB+AEAAAAAHAAAAADAAQAAAAAMAAAAAM*55*Pz7/wMAwP//PwAA/P//AwDA//8/AAD8//8DAMD//z8AAPgB+AEAAAAAHAAAAADAAQAAAAAMAAAAAM*55*Pz7/QMAwP//PwAA8P//AAAA//8PAAD8//8DAMD//z8AAPAB+AEAAAAAHAAAAADAAQAAAAAMAAAAAM*55*Pz7/QMAwP//PwAA8P//AAAA//8PAAD8//8DAMC//z8AAPgB+AEAAAAAHAAAAADAAQAAAAAMAAAAAM*55*Pz7/wMAwP//PwAA8P//AAAA//8PAAD8//8DAMD//38AAPgB+AEAAAAAHAAAAADAAQAAAAAM*14*wAAAAAg*40*Pz7/QMAwP//PwAA8P//AAAA//8PAAD8//8DAMC//z8AAPgB+AEAAAAAHAAAAAD*23*gAAAAAg*35*DwAAAPz7/QMAwP//PwAA/P//AwDA//8/AAD8//8DAMD//38AAPjx+AEAAAAAHAAAAAC*65*DwAAAPz7/wMAwP//PwAA8P//AAAA//8PAAD8//8DAMD//z8AAPjz/AEAAAAP*71*gjwAAAPz7/QMAwP//PwAA8P//AAAA//8PAAD8//8DAMD//38AAPjz/AEAAAAP*72*DwAAAPz//wMAwP//PwAA8P//AAAA//8PAAD8//8DAMD//z8AAPDx+AEAAAAP*72*DwAAAPz7/wMAwP//PwAA/P//AwDA//8/AAD8//8DAMD//z8AAPjx+AEAAAAO*77*Pz7/QMAwP//PwAA8P//AAAA//8PAAD8//8DAMC//z8AAPgB+AE*82*Pz7/wMAwP//PwAA8P//AAAA//8PAAD8//8DAMD//z8AAPgB+AE*82*Pz7/QMAwP//PwAA8P//AAAA//8PAAD8//8DAMD//38AAPgB+AE*82*Pz//wMAwP//PwAA/P//AwDA//8/AAD8//8DAMD//z8AAPgB+AE*82*Pz//wMAwP//PwAA8Af+AAAAf+APAAD8B/wDAMD//38AAPAB8*84*PwD/AMAwP//PwAA8AP8AAAAP8APAAD8A/wDAMA/wD8AAPgB+AE*82*PwD/AMAwP//PwAA8AP8AAAAP8APAAD8A/wDAMA/wH8AAPgB+AE*82*PwD/AMAwP//PwAA/AP8AwDAP8A/AAD8A/wDAMA/wD8AAPgB+AE*76*PAA8AAPwD/AMAwP//PwAA8AP8AAAAP8APAAD8A/wDAMA/wD8AAPgB+AEAAA8ADw*69*PAA8AAPwD/AMAwP//PwAA8AP8AAAAP8APAAD8A/wDAMA/wD8AAPgB+AEAAA8ADw*69*PAA8AAPwD/AMAwP//PwAA8AP8AAAAP8APAAD8A/wDAMA/wD8AAPAB+AEAAA8ADw*69*PAA8AAPwD/AMAwP//PwAA/AP8AwDAP8A/AAD8A/wDAMA/wH8AAPAB+AEAAA4ABg*75*PwD/AMAwP//PwAA8AP8AAAAP8APAAD8A/wDAMA/wD8AAPgB+AE*82*PwD/AMAwL/fPwAA8AP8AAAAP8APAAD8A/wDAMA/wH8AAPgB+AE*82*PwD/AMAwD/APwAA8AP8AAAAP8APAAD8A/wDAMA/wD8AAPgB+AE*82*PwD/AMAwD/APwAA8AP8AAAAP8APAAD8A/wDAMA/wH8AAPgB+AE*82*PwD/AMAwD/APwAA/AP8AwDAP8A/AAD8A/wDAMA/wD8AAPgB+AE*82*PwD/AMAwD/APwAA8AP8AAAAP8APAAD8A/wDAMA/wD8*90*PwD/AMAwD/APwAA8AP8AAAAP8APAAD8A/wDAMA/wH8AAPgB+AE*82*PwD/AMAwD/APwAA8AP8AAAAP8APAAD8A/wDAMA/wD8AAPgD/AE*82*PwD/AMAwD/APwAA/AP8AwDAP8B/AAD8A/wDAMA/wH8AAPgD/AE*82*PwD/AMAwD/APwAA/AP8AwDAP8B/AAD8A/wDAMA/wD8AAPgD/AE*82*PwD/AMAwD/APwAA/AP8AwDAP8A/AAD8A/wDAMA/wH8AAPgB+AE*82*PgD/AMAwD/APwAA8AP8AAAAP8APAAD8A/wDAMA/wD8AAPAB+AE*89*wD/APwAA+AP8AwCAP8A/AAD4A/wDAMA/wD8*105*+AP8AgCAIMAwAAD4Af*450*"];function nl(n){let t=vx[ko(n)],e=[];for(let i=0;i<t.length;i+=5)e.push({cell:t[i],x:t[i+1]/1e3,y:t[i+2]/1e3,z:t[i+3]/1e3,r:t[i+4]/1e3});return e}function hf(n){if(n.rank<3)return nl(n);let t=atob(yx[rn(n)?6:n.f.family*2+n.rank-3].replace(/\*(\d+)\*/g,(i,s)=>"A".repeat(s))),e=[];for(let i=0;i<936*44;i++)t.charCodeAt(i>>3)>>(i&7)&1&&e.push({x:(Math.floor(i/792)-26)*.02+.01,y:(Math.floor(i%792/44)-9)*.02+.01,z:(i%44-22)*.02+.01,r:.0125});return e}var{clamp:uf}=Ie,Se=(n,t,e)=>new k(n,t,e),ph=n=>/^[4-6]-/.test(n),Dr=.25,Mx=4.6,Sx=2.1,bx=.28,df=.22,wx=1.15,Ex=1.5;function dh(n,t){let e=n.f.family===1?n.f.arm/.98:1;return t.map(i=>({cell:i.cell,at:Se(i.x,i.y,i.z*e),r:i.r}))}var ff=(n,t)=>n.reduce((e,i)=>e+i.r**3,0)*4.2*t**3,ye=new fe,pf=Se(),il=Se(),Af=Se(),ai=Se(),mf=Se(),Rn=Se(),sl=Se(),an=Se(),qi=Se(),wi=Se(),Tx=Se(),ll=Se();function xn(n,t){let{u:e,g:i}=n,s=e.length;return n.now.copy(cl(i,t-e.die)).multiplyScalar(s).applyQuaternion(n.rot).add(n.base).addScaledVector(n.way,t-e.die),n.q.copy(n.rot).multiply(i.q),n.now}var Px=(n,t,e)=>e.copy(t.at).sub(n.g.center).multiplyScalar(n.u.length).applyQuaternion(n.q).add(n.now);function ol(n,t,e,i){xn(n,t-.02),pf.copy(n.now),ye.copy(n.q).invert(),xn(n,t),e.subVectors(n.now,pf).divideScalar(.02),ye.premultiply(n.q),ye.w<0&&ye.set(-ye.x,-ye.y,-ye.z,-ye.w),i.set(ye.x,ye.y,ye.z).multiplyScalar(2/.02)}var Qi=Se(),rl=[];function vf(n,t,e,i,s,r){let a=0;Qi.setScalar(0),r.at.setScalar(0),ye.copy(e).invert();let o=0,l=0;rl.length=0,wi.subVectors(n.now,s).applyQuaternion(ye);for(let c of t){let h=wi.x-c.at.x*i,d=wi.y-c.at.y*i,p=wi.z-c.at.z*i,A=n.reach+c.r*i;h*h+d*d+p*p<A*A&&rl.push(c)}if(!rl.length)return 0;for(let c of n.balls){Px(n,c,wi).sub(s).applyQuaternion(ye);let h=c.r*n.u.length,d=0;for(let p of rl){let A=wi.x-p.at.x*i,g=wi.y-p.at.y*i,_=wi.z-p.at.z*i,u=h+p.r*i,f=A*A+g*g+_*_;if(f>=u*u)continue;let x=Math.sqrt(f)||1e-6,M=u-x,v=M/x;a=Math.max(a,M),d=Math.max(d,M),o+=M,Qi.x+=A*v,Qi.y+=g*v,Qi.z+=_*v;let E=M*(p.r*i-M*.5)/x;r.at.x+=p.at.x*i*M+A*E,r.at.y+=p.at.y*i*M+g*E,r.at.z+=p.at.z*i*M+_*E}d>h&&l++}return r.buried=l/n.balls.length,a?(Qi.lengthSq()<1e-8&&Qi.set(0,1,0),r.n.copy(Qi).normalize().applyQuaternion(e),r.at.divideScalar(o).applyQuaternion(e).add(s),a):0}var gf=(n,t,e)=>vf(n,t.balls,t.q,t.u.length,Tx.copy(t.g.center).multiplyScalar(-t.u.length).applyQuaternion(t.q).add(t.now),e),xf=(n,t,e,i)=>vf(n,e,t.rot,t.length,t.pos,i),_f=(n,t)=>n+Math.max(n*bx,Math.min(6,t*.8)),Cx=Se(),al=Se();function fh(n,t,e,i,s){let{u:r,g:a}=n;ll.subVectors(i,n.now),ai.crossVectors(ll,e).multiplyScalar(n.mass/n.inertia).clampLength(0,wx),ol(n,t,Cx,al),s?ai.copy(al).multiplyScalar(.4):ai.add(al).clampLength(0,Math.max(Ex,al.length())),n.last=t,ye.copy(n.rot).invert();let o=ai.clone().applyQuaternion(ye),l=o.length();(a.hits??=[]).push({at:t-r.die,dv:e.clone().applyQuaternion(ye).divideScalar(r.length),axis:o.normalize(),rate:l,q:a.q.clone()})}function yf(n,{until:t,hit:e}){n.crashes=[];let i=[],s=[...n.kills].sort((y,m)=>y.die-m.die),r=n.ships.filter(y=>y.rank),a=new Set,o=new Map,l=new Map,c=new Map,h={n:Se(),at:Se()},d=new Map(r.map(y=>[y,dh(y,hf(y))])),p=new Map([...d].map(([y,m])=>[y,Math.max(...m.map(S=>S.at.length()+S.r))*y.length])),A=new Map(r.map(y=>[y,ff(dh(y,nl(y)),y.length)])),g=0;function _(y){if(y.breakup.core||y.breach)return;Me(y,y.die);let m=dh(y,nl(y)),S=y.rot.clone(),C=y.pos.clone(),P=(y.wake??y.vel).clone();for(let D of y.knocks??[])P.add(D.push);for(let D of y.breakup.parts){let N=m.filter(L=>y.breakup.cells[L.cell]===D);if(!N.length)continue;let G=Math.max(...N.map(L=>L.at.distanceTo(D.center)+L.r))*y.length;if(G<Sx)continue;let R=ff(N,y.length);i.push({id:g++,u:y,g:D,rot:S,base:C,way:P,balls:N,reach:G,mass:R,inertia:R*(G*.58)**2,big:G>=Mx,last:0,now:Se(),q:new fe})}}let u=s[0]?.die??1/0;for(let y=Math.ceil(u/Dr)*Dr;y<t;y+=Dr){for(;s.length&&s[0].die<=y;)_(s.shift());for(let m of i)xn(m,y);for(let m=0;m<i.length;m++){let S=i[m],C=y-S.u.die;if(!(!S.big||C<S.g.start+.7))for(let P=0;P<m;P++){let D=i[P];if(!D.big)continue;let N=S.now.x-D.now.x,G=S.now.y-D.now.y,R=S.now.z-D.now.z,L=S.reach+D.reach;if(N*N+G*G+R*R>L*L){S.u===D.u&&a.add(S.id*4096+D.id);continue}if(y-D.u.die<D.g.start+.7)continue;let F=S.id*4096+D.id,O=gf(S,D,h);if(S.u===D.u&&!a.has(F)){O||a.add(F);continue}O&&M(S,D,y,O)}}for(let m of r){if(y<m.arrive+1||y>=m.die||y>=m.depart)continue;let S=!1;for(let C of i){if(y-C.u.die<C.g.start+.7||(S||(Me(m,y),S=!0),!C.big&&m.rank<2))continue;let P=C.reach+p.get(m);if(C.now.distanceToSquared(m.pos)>P*P)continue;let D="s"+C.id+"/"+m.id,N=xf(C,m,d.get(m),h);if(!N){l.delete(D);continue}v(C,m,y,D,N)}}}function f(y,m){if(m(y-Dr))return m(y),y;let S=y-Dr,C=y;for(let P=0;P<5;P++){let D=(S+C)/2;m(D)?C=D:S=D}return m(C),C}function x(y,m,S){let C=f(y,S);return C>=m?C:S(m)?m:null}function M(y,m,S,C){let P=Math.max(y.u.die+y.g.start+.05,m.u.die+m.g.start+.05,y.last+.03,m.last+.03),D=x(S,P,R=>(xn(y,R),xn(m,R),gf(y,m,h)>0));if(D===null){xn(y,S),xn(m,S);return}an.copy(h.n),ol(y,D,Rn,ai),Rn.add(qi.crossVectors(ai,il.subVectors(h.at,y.now))),ol(m,D,sl,mf),sl.add(qi.crossVectors(mf,Af.subVectors(h.at,m.now))),Rn.sub(sl);let N=-Rn.dot(an),G=_f(N,C);if(G>.12){let R=G/(1/y.mass+1/m.mass+ll.crossVectors(il,an).lengthSq()/y.inertia+ai.crossVectors(Af,an).lengthSq()/m.inertia);qi.copy(Rn).addScaledVector(an,N).clampLength(0,G).multiplyScalar(-df);let L=an.clone().add(qi.divideScalar(G)).multiplyScalar(R);fh(y,D,L.clone().divideScalar(y.mass),h.at),fh(m,D,L.clone().divideScalar(-m.mass),h.at);let F=Math.min(y.reach,m.reach),O=y.id*4096+m.id,Q=(o.get(O)??0)<=D;o.set(O,D+.9),Q&&N>.5&&n.crashes.push({t:D,at:h.at.clone(),normal:an.clone(),drift:sl.clone().addScaledVector(Rn,.5),a:y.u,b:m.u,partA:y.g,partB:m.g,size:F,closing:N,power:uf(.16+N*.07+F*.006,.16,1)})}xn(y,S),xn(m,S)}function v(y,m,S,C,P){let D=Math.max(y.u.die+y.g.start+.05,m.arrive+1,y.last+.03),N=x(S,D,V=>(xn(y,V),Me(m,V),xf(y,m,d.get(m),h)>0));if(N===null){xn(y,S),Me(m,S);return}an.copy(h.n);let G=l.get(C);if(G)h.buried>.6&&an.copy(G).applyQuaternion(m.rot);else{ye.copy(m.rot).invert();let V=y.now.clone().sub(m.pos).applyQuaternion(ye);V.x-=uf(V.x,-.4*m.length,.4*m.length),V.lengthSq()<.01&&V.set(0,1,0),l.set(C,V.normalize())}ol(y,N,Rn,ai),Rn.add(qi.crossVectors(ai,il.subVectors(h.at,y.now))),Rn.sub(m.vel);let R=c.get(C),L=R&&N-R.t<4?R.count+1:1,F=L>4;c.set(C,{t:N,count:L});let O=-Rn.dot(an),Q=A.get(m),z=F&&h.buried<=.6?O+Math.min(1.5,P*.4):_f(O,P);if(z>.12){let V=z/(1/y.mass+1/Q+ll.crossVectors(il,an).lengthSq()/y.inertia);qi.copy(Rn).addScaledVector(an,O).clampLength(0,z).multiplyScalar(-df);let Z=an.clone().add(qi.divideScalar(z)).multiplyScalar(V);fh(y,N,Z.clone().divideScalar(y.mass),h.at,F);let rt=(o.get(C)??0)<=N;o.set(C,N+1.4);for(let dt of e(m,y,N,{contact:h.at.clone(),push:Z.divideScalar(-Q),closing:O,fresh:rt&&O>.5,share:y.mass/Q}))s.includes(dt)||s.push(dt),s.sort((X,et)=>X.die-et.die)}xn(y,S),Me(m,S)}let E=new Map;n.crashes=n.crashes.sort((y,m)=>m.power-y.power).filter(y=>{let m=E.get(y.a)??[];return E.set(y.a,m),m.every(S=>Math.abs(S-y.t)>.08)&&!!m.push(y.t)}).sort((y,m)=>y.t-m.t)}var{clamp:Ji}=Ie,In=(n,t,e)=>new k(n,t,e),bf=In(),gh=In(),wf=In(),Ef=In(),Ir=In();function Lr(n,t,e,i=Ir){return Me(n,e),Me(t,e),lf(n,n.pos,bf.set(1,0,0).applyQuaternion(n.rot),gh.set(0,1,0).applyQuaternion(n.rot),t,t.pos,wf.set(1,0,0).applyQuaternion(t.rot),Ef.set(0,1,0).applyQuaternion(t.rot),i)}var Br=new Map;function mh(n){let t=new Float32Array((2*gn+1)*3);for(let e=0;e<2*gn+1;e++)Me(n,e/2),n.pos.toArray(t,e*3);Br.set(n,t)}function xh(n,t,e,i){let s=Br.get(n),r=Br.get(t),a=Math.min(2*gn,Math.round(e*2))*3,o=.51*(n.length+t.length)+i;return(s[a]-r[a])**2+(s[a+1]-r[a+1])**2+(s[a+2]-r[a+2])**2>o*o}var Tf=(n,t)=>t>n.arrive+.3&&t<Math.min(n.die,n.depart),Bs=n=>n.length**2.4;function hl(n,t,e,i,s,r,a,o){let l=i.rot.clone().invert(),c=(o.contact??r).clone().sub(i.pos).applyQuaternion(l).divideScalar(i.length),h={kind:t,t:e,end:e,target:i,gun:s,at:Ji(c.x,-.4,.4),bias:0,side:1,power:a,from:null,source:r.clone(),impact:!0,...o};return n.impacts.push(h),h}var Pf=[0,13,8,4.5,2.4];function ul(n,t,e,i,s){if(e.clampLength(0,Pf[n.rank]),t>=n.die){(n.knocks??=[]).push({t,push:e});return}let r=i.clone().sub(n.pos).applyQuaternion(n.rot.clone().invert()).divideScalar(n.length),a=e.clone().applyQuaternion(n.rot.clone().invert()),o=e.length();(n.shoves??=[]).push({t,push:e,tau:s,yaw:Ji((r.z*a.x-r.x*a.z)*4/n.length,-.3,.3),roll:Ji((a.z*.5+r.z*a.y)*6/n.length+Math.sign(a.z||1)*o/n.length*.6,-.34,.34)})}function Dx(n,t){if(n.impacts=[],n.blasts=[],n.rams=[],!n.ships[0].lane)return;let e=new Set([n.gravityTarget,n.gravity?.gun,...n.gravity?.victims??[],...n.wells.map(i=>i.source)]);for(let i of n.ships)mh(i);n.game||Rx(n,t,e),Ix(n,t,e),Mf(n);for(let i of n.ships)(i.shoves||i.ram)&&mh(i);Lx(n),Mf(n),ph(n.seed)&&Bx(n,t,e),Br.clear(),n.impacts=n.impacts.filter(i=>i.t<i.target.die),n.kills.sort((i,s)=>i.die-s.die),n.impacts.sort((i,s)=>i.t-s.t)}var Ah=In(),Rr=In(),Zi=In();function Cf(n,t,e,i){let s=n.ram;n.ram=null,Lr(n,t,e,Zi),Zi.negate(),Rr.set(1,0,0).applyQuaternion(t.rot);let r=Ji(i.subVectors(n.pos,t.pos).dot(Rr)/t.length,-.3,.3);Zi.addScaledVector(Rr,-Zi.dot(Rr)).normalize();let a=Zi.dot(gh.set(0,1,0).applyQuaternion(t.rot)),o=Math.sqrt(Math.max(0,1-a*a)),l=r,c=0;for(let d of[0,.075,-.075,.15,-.15,.225,-.225])if(l=Ji(r+d,-.38,.38),c=uh(t,l,a,o),c>t.length*.045)break;Ah.copy(t.pos).addScaledVector(Rr,l*t.length).addScaledVector(Zi,c),i.subVectors(Ah,n.pos).normalize();let h=i.dot(Zi)<-.6;return i.multiplyScalar(-.42*n.length).add(Ah).sub(n.pos),n.ram=s,h}function Mf(n){for(let{a:t,b:e,to:i}of n.rams){Cf(t,e,i,t.ram.delta),_h(t),Me(e,i),Me(t,i);let s=n.impacts.find(r=>r.gun===t&&r.target===e&&r.kind==="ram"&&!r.scrape);t.wake.copy(e.vel).lerp(t.vel,.16),s.source.copy(t.pos),s.contact.set(.46,0,0).multiplyScalar(t.length).applyQuaternion(t.rot).add(t.pos)}}function Rx(n,t,e){let i=[.8,.4],s=In(),r=In();for(let a of i){if(t()>a)continue;let o=null;for(let u of n.kills){let f=u.die;if(!(u.rank>3||u.breach||u.failure==="core"||e.has(u)||u.ram||f<n.firstShot+17||f>n.finale-8||f<u.arrive+14)&&!(u.systems&&u.systems.drive.down<f||n.rams.some(x=>Math.abs(x.to-f)<16||x.b===u))&&!(n.wells.some(x=>f>x.t-13&&f<x.t+11)||(n.highlights??[]).some(x=>f>x.t-6&&f<x.end+7)))for(let x of n.ships){if(x===u||x.rank<Math.max(2,u.rank)||e.has(x)||xh(u,x,f,260)||!Tf(x,f-10)||x.die<f+7||x.depart<f+7||!Cf(u,x,f,s))continue;let M=s.length(),v=[0,210,150,95][u.rank];if(M>v||M<18)continue;let E=x.rank*.8+(x.f===u.f?0:1.3)+u.rank*.6-M/v*1.4+t()*.8;if(o&&E<=o.score)continue;let y={from:f-9.5,to:f,delta:s.clone(),target:x};u.ram=y;let m=!0;for(let S=f-8;S<f-.2&&m;S+=.6){Me(u,S),r.copy(u.pos);for(let C of n.ships){let P=Math.min(2*gn,Math.round(S*2))*3,D=Br.get(C),N=.51*(u.length+C.length)+9;if(!(C===u||C===x||(D[P]-r.x)**2+(D[P+1]-r.y)**2+(D[P+2]-r.z)**2>N*N||S<C.arrive||S>Math.min(C.depart,C.die+12))&&Lr(u,C,S)<3){m=!1;break}}m&&S<f-1.6&&Lr(u,x,S)<1&&(m=!1)}delete u.ram,m&&(o={score:E,a:u,b:x,ram:y})}}if(!o)continue;let{a:l,b:c,ram:h}=o,d=h.to;l.ram=h,_h(l),If(n,l,h.from),l.felled="ram",l.failure="magazine",$i(l,t),Nr(n,l),Me(c,d),Me(l,d);let p=l.vel.clone(),A=Bs(l)/(Bs(l)+Bs(c));l.wake=c.vel.clone().lerp(p,.16);let g=In(.46,0,0).multiplyScalar(l.length).applyQuaternion(l.rot).add(l.pos),_=p.clone().sub(c.vel).multiplyScalar(Math.max(.05,A)).clampLength(0,9);hl(n,"ram",d,c,l,l.pos,1,{contact:g}),ul(c,d,_,g,4.2),n.rams.push({a:l,b:c,from:h.from,to:d}),e.add(l),e.add(c)}}var Df=n=>n.length*[0,1.5,1.35,1.2,1.1][n.rank];function Ix(n,t,e){let i=[...n.kills].sort((a,o)=>a.die-o.die),s=0,r=n.fleets.map(a=>a.ships.filter(o=>o.die<gn).length);for(let a=0;a<i.length;a++){let o=i[a],l=o.die;if(o.failure==="core")continue;let c=Df(o);n.blasts.push({t:l,u:o,reach:c});for(let h of n.ships){if(h===o||xh(o,h,l,c+12)||!Tf(h,l+.1))continue;let d=Math.max(0,Lr(o,h,l));if(d>c)continue;let p=1-d/c,A=p**1.35*Math.min(1,(o.length/h.length)**.8);if(A<.07)continue;let g=l+.12+d/(c*1.5),_=Ir.clone();if(g>=Math.min(h.die,h.depart)-.05)continue;let u=o.ram?.target===h,f=o.pos.clone();u||hl(n,"blast",g,h,o,f,A,{drain:20+190*A}),u||ul(h,g,_.multiplyScalar(11*A*Math.sqrt(Math.min(1.6,o.length/h.length))),f,3.1);let x=g+.5+t()*1.9;if(!n.game&&h.rank<3&&h.rank<=o.rank&&!h.ram&&!e.has(h)&&s<3&&A>.42&&t()<.62&&x<h.die-1&&x<n.finale-3&&r[h.f.side]<h.f.ships.length*.8&&x>h.arrive+4){let M=n.impacts.at(-1);M.breaks=!0,Rf(n,h,x,t),s++,r[h.f.side]++,i.push(h),i.splice(a+1,1/0,...i.slice(a+1).sort((v,E)=>v.die-E.die))}}}}function Rf(n,t,e,i){t.die=e,t.depart=1/0,t.felled="blast",t.failure="magazine",n.kills.includes(t)||n.kills.push(t),$i(t,i),Nr(n,t),n.raids=n.raids.filter(s=>!(s.target===t&&s.end>e)),If(n,t,e)}function If(n,t,e){for(let i of n.raids)if(i.gun===t&&i.end>e-1){let s=t.f.ships.find(r=>r!==t&&r.arrive+1<i.t&&r.die>i.end+1&&!r.ram&&(r.systems?.guns.down??1/0)>i.end);s&&(i.gun=s)}}function Sf(n,t,e){if(Lr(n,t,e)>0)return-1;let i=(s,r,a,o,l)=>{let c=o.clone().sub(s.pos),h=Ir.dot(r),d=l*Ir.dot(a),p=Math.sqrt(Math.max(0,1-h*h-d*d)),A=Math.hypot(d,p)||1;return Math.hypot(uh(s,c.dot(r)/s.length,d/A,p/A)*A,h*s.length*.16)};return i(n,bf,gh,Pr,1)+i(t,wf,Ef,Cr,-1)-Pr.distanceTo(Cr)}function Lx(n){let t=n.ships,e=new Map,i=.5,s=ph(n.seed);for(let r=n.firstShot;r<n.finale+4;r+=i)for(let a=1;a<t.length;a++)for(let o=0;o<a;o++){let l=t[a],c=t[o],h=a*1e3+o;if(s&&r>=Math.min(l.die,c.die)||xh(l,c,r,0)||r<l.arrive+1||r<c.arrive+1||r>Math.min(l.depart,c.depart)||r>=l.die&&r>=c.die||r>Math.min(l.die,c.die)+14||(e.get(h)??-9)>r||l.ram?.target===c||c.ram?.target===l)continue;let d=Sf(l,c,r);if(d<.5)continue;let p=Ir.clone(),A=l.pos.clone().lerp(c.pos,l.length/(l.length+c.length)),g=r>=l.die||r>=c.die,_=Bs(c)/(Bs(l)+Bs(c)),u=d;for(let M=r+1;M<r+12;M+=1)u=Math.max(u,Sf(l,c,M));u=Math.min(u+4,40),Me(l,r),Me(c,r);let f=l.vel.distanceTo(c.vel),x=Ji(.3+f*.05+Math.min(l.length,c.length)/300,.3,.9);for(let[M,v,E,y]of[[l,c,_,-1],[c,l,1-_,1]])r<M.die&&hl(n,"ram",r,M,v,v.pos,x*(g?.7:1),{contact:A,scrape:!0}),ul(M,r,p.clone().multiplyScalar(y*E*u/2.4),A,3),mh(M);e.set(h,r+13)}}function Bx(n,t,e){let i=n.fleets.map(a=>a.ships.filter(o=>o.die<gn).length),s=new Map,r=0;yf(n,{until:n.finale+12,hit(a,o,l,{contact:c,push:h,closing:d,fresh:p,share:A}){let g=Ji(.2+d*.045+o.reach/a.length*.7,.2,.95),_=null;p&&!o.big?n.crashes.push({t:l,at:c,normal:h.clone().negate().normalize(),drift:a.vel.clone(),a:o.u,b:a,size:o.reach,closing:d,power:g*.6}):p&&(l-(s.get(a)??-9)>.8||g>.6)&&(s.set(a,l),_=hl(n,"ram",l,a,o.u,c.clone(),g,{contact:c,scrape:!0,debris:!0,drain:15+130*g*Math.min(1,A*2),size:o.reach*1.6,section:o.g,closing:d})),!e.has(a)&&!n.rams.some(f=>f.a===a||f.b===a)&&h.length()>.04&&ul(a,l,h.clampLength(0,Pf[a.rank]*.5),c,3);let u=l+.35+t()*.5;if(!n.game&&_&&a.die>=gn&&o.big&&r<2&&a.rank===1&&A>.3&&d>4.5&&!e.has(a)&&!a.ram&&!n.rams.some(f=>f.b===a)&&u<n.finale-3&&i[a.f.side]<a.f.ships.length*.8){_.breaks=!0,r++,i[a.f.side]++;for(let f of n.impacts)f.gun===a&&!f.debris&&f.t>u&&f.target.shoves&&(f.target.shoves=f.target.shoves.filter(x=>x.t!==f.t));return n.impacts=n.impacts.filter(f=>f.gun!==a||f.debris||f.t<=u),Rf(n,a,u,t),n.blasts.push({t:u,u:a,reach:Df(a)}),[a]}return[]}})}var Le=(n,t,e)=>new k(n,t,e),{clamp:Or,lerp:h3,smoothstep:Ln}=Ie,u3=Math.PI*2;function Nx(n){let t=2166136261;for(let e=0;e<n.length;e++)t=Math.imul(t^n.charCodeAt(e),16777619);return t>>>0}function pn(n){let t=Nx(n),e=()=>{let i=t+=1831565813;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return e.pick=i=>i[Math.floor(e()*i.length)],e.range=(i,s)=>i+(s-i)*e(),e}var gn=150;var Lf=.72,d3=[.23,.47,.86,1.14],f3=n=>n?14:27;function p3(n){let t=pn(n+"/fragments");return Array.from({length:187},()=>{let e=t.range(.06,.68);return{dir:Le(t()-.5,t()-.5,t()-.5).normalize().multiplyScalar(e),spin:t()*6,power:t.range(.45,1.52),delay:t.range(0,.64)}})}function A3(n,t){return Ur(n,n.failure==="core"?-.19:n.failure==="drive"?-.34:n.failure==="fuel"?.09:n.breach?.bow?-.04:.18,0,0,t)}function m3(n,t){for(let e of n.kills){if(e.rank<3)continue;let i=t-e.die;if(i>.19&&i<1.84)return 1-.58*Ln(i,.19,.42)*(1-Ln(i,1.19,1.84))}return 1}function g3(n,t){return t>n.depart?Or((t-n.depart)/Lf,0,1)**3*2400:-(Or((n.arrive-t)/Lf,0,1)**3)*(1150+n.length*2)}var Xn=new Un(0,0,0,"YXZ"),Ox=Le();function Is(n,t,e=n.pos){n.wears&&(n.wear=Yd(n.wears,t));let{f:i,phase:s,origin:r,rank:a,yaw:o}=n,l=i.sign,c=[0,1.03,.82,.58,.47][a],h=Math.min(t,n.systems?.drive.down??1/0),d=s+h*.038,p=e===n.pos?n.vel:Ox;p.set(l*(c+.19*Math.cos(d)),.26*Math.cos(d*1.14),l*(.304*Math.sin(d)-c*Math.sin(o)));let A=jd(n,t,e,p);e.add(r),e.x+=l*(h*c+Math.sin(d)*5),e.z-=l*(h*c*Math.sin(o)+8*Math.cos(d)),e.y+=Math.sin(d*1.14)*6;let g=n.lane?cf(n,t,e,p):null;if(e===n.pos){if(Xn.set(.035*Math.cos(d)+A.bank,o+(l<0?Math.PI:0)+.1*Math.sin(d)+A.yaw,.045*Math.sin(d*1.14)),g&&(Xn.x+=oe.bank,Xn.y+=oe.yaw,oe.charge)){let _=Xn.y+(n.ram.way??0),u=Math.atan2(-oe.run.z,oe.run.x)-_;oe.turn=(n.ram.way??0)+Math.atan2(Math.sin(u),Math.cos(u)),Xn.y+=oe.turn*oe.charge,Xn.z+=(Math.atan2(oe.run.y,Math.hypot(oe.run.x,oe.run.z))-Xn.z)*oe.charge}n.rot.setFromEuler(Xn)}return e}function _h(n){n.ram.way=0,Is(n,n.ram.to),n.ram.way=oe.turn}function Me(n,t){if(Is(n,Math.min(t,n.die)),t>n.die&&!n.breakup?.core&&(n.pos.addScaledVector(n.wake??n.vel,t-n.die),n.knocks))for(let e of n.knocks)t>e.t&&n.pos.addScaledVector(e.push,t-e.t)}var dl=Le(),fl=Le(),Ei=Le();function Nf(n,t,e=n.pos){let{f:i,phase:s,row:r,wing:a}=n,o=i.sign,l=r.phase+t*r.speed-Math.abs(a)*.055,c=l*1.59+r.bank,h=s+t*.46;e.set((r.x+Math.sin(l)*r.range+Math.sin(h)*2.6)*o,r.y+Math.cos(c)*r.high+a*1.85+1.6*Math.cos(h),(r.z+r.cross*Math.sin(l*2+r.bank)+a*6.2+Math.cos(h)*4)*o);let d=t-n.arrive,p=r.home,A=Math.min(p.link.down,i.blackout,(r.base??p).die),g=Ln(d,6,r.mission==="hunt"?18:13)*(1-Ln(t,A,A+7));if(g>0&&r.mission==="escort"){let f=t*.171+r.bank+a*.046;Ei.set(Math.cos(f)*(p.length*.61+37)-Math.abs(a)*4,18+10*Math.sin(f*2)+a*2.7,r.side*(p.length*.33+28)+Math.sin(f)*23+a*4.4),e.lerp(Ei.applyQuaternion(p.rot).add(p.pos),g)}else if(g>0&&r.mission==="hunt"){let f=r.prey.members[n.k%r.prey.members.length],x=t-1.05-Math.abs(a)*.19,M=g*(1-Ln(x,f.die,f.die+8));x>f.arrive&&M>0&&(Of(f,Math.min(x,f.die),Ei),Ei.y+=5+a*1.45,Ei.z+=a*2.7,e.lerp(Ei,M),e.y+=Math.sin(M*Math.PI)*(36+a*3))}else if(g>0&&r.mission==="strike"&&r.target){let f=r.target,x=g*(1-Ln(t,f.die-1,f.die+5));if(x>0){let M=t*.34+r.bank+a*.055;Ei.set(Math.cos(M)*(f.length*.78+44)-Math.abs(a)*4.5,Math.sin(M*2)*(f.length*.26+24)+a*3.2,Math.sin(M)*(f.length*.52+34)+r.side*14+a*4.8),e.lerp(Ei.applyQuaternion(f.rot).add(f.pos),x*.88)}}if(t>A){let f=Ln(t,A,A+9);e.z+=f*a*13,e.y+=f*Math.sin(s)*31,t>i.ships[0].die&&(e.x-=o*6*(t-i.ships[0].die)**2)}let _=21,u=1;if(d<8){let f=rn(p);_=f?si.speed:21,u=f?si.until:1;let x=si.x+Math.max(0,d)*_/p.length,M=Math.min(x,.56);f?Ur(p,M,si.y,r.side*si.z,dl):Ur(p,-.06,.018,r.side*Qc[p.f.family].bay,dl),(f?fl.set(1,0,0):fl.set(1,.06,r.side*.42)).applyQuaternion(p.rot),dl.addScaledVector(fl,f?(x-M)*p.length:Math.max(0,d)*_),e.lerp(dl,1-Ln(d,u,8))}if(e===n.pos){let f=n.vel.set(o*(Math.cos(l)*r.range*r.speed+1.196*Math.cos(h)),-Math.sin(c)*r.high*r.speed*1.59-.736*Math.sin(h),o*(r.cross*Math.cos(l*2+r.bank)*2*r.speed-1.84*Math.sin(h)));d<8&&f.lerp(fl.multiplyScalar(_),1-Ln(d,u,8)),n.rot.setFromEuler(Xn.set(.58*Math.sin(c)+.14*Math.sin(h),Math.atan2(-f.z,f.x),Math.atan2(f.y,Math.hypot(f.x,f.z))))}return e}var on=6,_n=Le(),oi=Le(),Bf=Le();function x3(n){let t=new Map,e=Le(),i=Le(),s=Le(),r=Le(),a=Le();function o(c){for(let h=Math.floor((c.pos.x-17)/32);h<=Math.floor((c.pos.x+17)/32);h++)t.has(h)||t.set(h,[]),t.get(h).push(c)}n.collisions=[];let l=gn*on+2;for(let c of n.fighters)c.path=new Float32Array(l*3),c.first=Math.ceil(c.arrive*on),c.avoid=0,c.last=0,c.dodge=0;for(let c of n.ships)c.axis=Le();for(let c=0;c<l;c++){let h=c/on;for(let d of n.ships)Me(d,h),d.axis.set(1,0,0).applyQuaternion(d.rot),h>=d.die&&vh(d,h-d.die);for(let d of t.values())d.length=0;for(let d of n.fighters){if(c<d.first||c>Math.ceil(d.die*on))continue;Nf(d,h,e),c===d.first&&e.toArray(d.path,c*3),_n.fromArray(d.path,Math.max(c-1,d.first)*3),oi.copy(e),oi.y+=d.avoid,r.subVectors(oi,_n).clampLength(0,10),d.avoid*=.93,d.dodge*=.75;let p=null;if(!n.game){for(let A of n.blasts??[])if(h>=A.t&&h<A.t+.5&&h-d.arrive>2&&e.distanceTo(A.u.pos)<A.reach*.62){p=A.u,d.scorched=!0;break}}if(!p)for(let A of n.ships){let g=A.length;if(e.distanceToSquared(A.pos)>(g*.84+36)**2)continue;let _=A===d.row.home,u=_&&rn(A)?Ln(h-d.arrive,si.until,si.until+2.6):_&&h-d.arrive<1.6?0:1;if(!u)continue;let x=Math.max(0,h-A.die)?A.breakup.parts:null;for(let M=0;M<(x?.length||1);M++){let v=x?.[M];if(v?.dead)continue;let E=v?v.half:.49;v?(a.set(1,0,0).applyQuaternion(v.q).applyQuaternion(A.rot),s.copy(v.center).applyQuaternion(v.q).add(v.offset).multiplyScalar(g).applyQuaternion(A.rot).add(A.pos)):(a.copy(A.axis),s.copy(A.pos)),i.subVectors(oi,s);let y=i.dot(a),m=(v?v.wide:A.f.family||rn(A)?Mi(A).bay+.002:.18)*g+2,S=(v?v.high:.12)*g+2;if(Math.abs(y)>g*E+29)continue;i.addScaledVector(a,-Or(y,-g*E,g*E));let C=Math.hypot(i.x,i.z);if(C>m+24||Math.abs(i.y)>S+24)continue;let P=Math.sign(i.y)||1,D=Math.max(0,S+9-Math.abs(i.y))*(1-Ln(C,m,m+24)),N=Math.min(d.row.mission==="hunt"?7:4.4,D)*u;if(d.avoid+=P*N,C<m&&Math.abs(i.y)<S){let G=Math.max(0,S-Math.abs(i.y)-N)*u;if(G>4.5&&Math.abs(r.y)>3.6&&h-d.arrive>3&&C<m*.77){p=A;break}d.avoid+=P*G}}if(p)break}e.y+=d.avoid;for(let A of t.get(Math.floor(e.x/32))??[]){if(A.die<=h||A.row===d.row||A.row.home===d.row.home&&rn(d.row.home)&&A.row.side!==d.row.side&&h-Math.max(d.arrive,A.arrive)<si.until)continue;let g=e.x-A.pos.x,_=e.y-A.pos.y,u=e.z-A.pos.z;if(g*g+_*_+u*u>289)continue;let f=3*Math.max(c-1,A.first);s.set(_n.x-A.path[f],_n.y-A.path[f+1],_n.z-A.path[f+2]),i.set(g,_,u).sub(s);let x=i.lengthSq(),M=Or(-s.dot(i)/Math.max(1e-4,x),0,1),v=s.addScaledVector(i,M).length();if(!n.game&&v<1.32&&x>7&&h-d.arrive>1&&h-A.arrive>1){e.lerp(_n,1-M),A.die=h,A.pos.copy(e),e.toArray(A.path,c*3),p=A;break}if(v<5){let E=(_<0?-1:1)*(5-v)*.65;d.avoid+=E,e.y+=E}}if(p&&n.game&&(p=null),p){if(d.die=h,d.scorched){d.pos.copy(e),e.toArray(d.path,c*3),o(d);continue}d.collision=!0,n.collisions.push({t:h,other:p,u:d,pos:e.clone(),velocity:r.clone().multiplyScalar(on)})}d.pos.copy(e),e.toArray(d.path,c*3),o(d)}}}function Of(n,t,e=n.pos){if(!n.path)return Nf(n,t,e);let i=Or(t*on,n.first,Math.ceil(n.die*on)),s=Math.min(Math.floor(i),gn*on),r=Math.max(n.first,s-1),a=Math.min(s+1,Math.ceil(n.die*on));if(_n.fromArray(n.path,s*3),oi.fromArray(n.path,a*3),e.lerpVectors(_n,oi,i-s),e===n.pos){_n.fromArray(n.path,r*3);let o=n.vel.subVectors(oi,_n).multiplyScalar(on/Math.max(1,a-r));if(a>s){let l=Math.min(a+1,Math.ceil(n.die*on),gn*on+1);_n.fromArray(n.path,s*3),oi.fromArray(n.path,l*3),Bf.subVectors(oi,_n).multiplyScalar(on/(l-s)),o.lerp(Bf,i-s)}n.rot.setFromEuler(Xn.set(.53*Math.sin(n.row.bank+t*.29)+.15*Math.sin(n.phase+t*.46),Math.atan2(-o.z,o.x),Math.atan2(o.y,Math.hypot(o.x,o.z))))}return e}function _3(n,t){for(let e of n.ships)Me(e,t),e.breach?.bow&&Jd(e,t),e.loose&&Zd(e.loose,t),t>=e.die&&vh(e,t-e.die);for(let e of n.fighters)Of(e,Math.min(t,e.die))}function v3(n){let t=pn(n.seed+"/reactors");n.game||(n.wells=[]);for(let e of n.kills){e.failure=e.rank===4||e.chainFailure?"magazine":t.pick(["drive","magazine","fuel","core"]),$i(e,pn(n.seed+"/break/"+e.id));let i=e.f.side+":"+e.rank,s=e===n.gravityTarget||e.breach||n.breachedRanks.has(i);e.failure==="core"&&e.rank>=3&&!s?(n.breachedRanks.add(i),Is(e,e.die),e.breach=rh(e,e.die+.09,!1),n.wells.push({t:e.die+.6,p:Ur(e,-.19,0,0),radius:e.length*1.28,source:e})):e.failure==="core"&&e.rank>=3&&s&&(e.failure=t.pick(["drive","magazine","fuel"]),$i(e,pn(n.seed+"/break/"+e.id)))}if(!n.wells.length&&t()<.68){let e=n.kills.find(i=>i.rank===3&&i!==n.gravityTarget&&!i.breach&&!i.chainFailure&&!n.breachedRanks.has(i.f.side+":"+i.rank));e&&(e.failure="core",n.breachedRanks.add(e.f.side+":"+e.rank),$i(e,pn(n.seed+"/break/"+e.id)),Is(e,e.die),e.breach=rh(e,e.die+.09,!1),n.wells.push({t:e.die+.6,p:Ur(e,-.19,0,0),radius:e.length*1.28,source:e}))}for(let e of n.kills)Nr(n,e)}function Ur(n,t,e,i,s=Le()){return s.set(t,e,i).multiplyScalar(n.length).applyQuaternion(n.rot).add(n.pos)}function y3(n,t){let e=0,i=n.length;for(;e<i;){let s=e+i>>1;n[s].t<t?e=s+1:i=s}return e}var Ux=n=>n.rank===4||n.rank===3&&!n.breach&&!n.breakup.core,{exp:pl,sin:Ki,cos:yh,sqrt:Fx,abs:zx,hypot:Uf,min:Fr,max:Al}=Math,Ff=(n,t,e)=>{let i=Fr(1,Al(0,(n-t)/(e-t)));return i*i*(3-2*i)},kx=n=>n>200?1:200/n;function Nr(n,t){Ux(t)&&Gx(t,pn(n.seed+"/bend/"+t.id))}function Gx(n,t){let e=n.breakup,i=n.length,s=t.range(-.6,.6)+(t()<.5?0:Math.PI),r=n.f.family===2?.3:1,a=.17*(.5+.5*r),o=kx(i);e.bent={tau:.9*i/120,give:r,pace:o,fold:[yh(s)*a,Ki(s)*a],row:-1};for(let l of e.parts){let c=l.start;l.start=.42/o+l.center.distanceTo(e.source)*i*10/1100+t.range(0,.26)/o,l.after+=l.start-c,Vx(l,e,t)}}function Vx(n,t,e){n.tau=t.bent.tau*(n.section?.7:1),n.drift.multiplyScalar(.4).clampLength(0,.16),n.spin=Fr(.2,n.spin*.42),n.impulse*=.5;let i=e.range(-1.2,1.2)+(e()<.5?0:Math.PI),s=Al(.05,n.half),r=Fr(.05,1.5*s*s)*e.range(.6,1)*t.bent.give/(s*s);n.crook=[yh(i)*r,Ki(i)*r,e.range(-1.9,1.9)*Fr(1,.2/s)*t.bent.give]}var Mh=(n,t)=>n-t*(1-pl(-n/t)),Hx=[-.302,-.074,.119,.306];function w3({cells:n,open:t},e){let i=0,s=e.section??e;return n.forEach((r,a)=>{r===s&&(i|=t[a]&15)}),i}function Wx(n,t,e,i,s){let{x:r,y:a,z:o}=e,l=n.source,{fold:[c,h],give:d,pace:p}=n.bent,A=i*p,g=r-l.x,_=Uf(g,a-l.y,o-l.z),u=Uf(a,o)+.004,f=.058*pl(-_*_/.075)*(.8+.3*d*Ki(r*43+a*31+l.z*50)*Ki(o*37-r*19+a*23))*Ff(A-_*.55,-.05,1.05)*Fr(1,u/.03)/u;a+=a*f,o+=o*f;let x=(Fx(g*g+.008)-.0894)*Ff(A,.1,3.4);a+=c*x,o+=h*x;let M=(i-t.start)*p;if(M>0){let v=1-pl(-M/1.5),E=r-t.center.x,[y,m,S]=t.crook,C=S*E*v,P=yh(C),D=Ki(C),N=a-t.center.y,G=o-t.center.z,R=e.x+n.layout.slope*e.y-.14*e.z,L=0;Hx.forEach((O,Q)=>{t.rips>>Q&1&&(L=Al(L,pl(-zx(R-O)/.034)))});let F=d*L*v*(.013+.017*Ki(e.y*51+e.z*44+t.center.x*20))/u;a=t.center.y+N*P-G*D+y*E*E*v+e.y*F,o=t.center.z+N*D+G*P+m*E*E*v+e.z*F,r+=d*L*v*.006*Ki(e.y*73+e.z*61)}return s.set(r,a,o)}function E3(n,t,e,i,s){let r=n.breakup;return r?.bent&&t.crook?Wx(r,t,e,i,s):s.copy(e),s.applyQuaternion(t.q).add(t.offset)}var T3=`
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
}`;function P3(n,t){let e=Object.keys(n.attributes).filter(M=>!n.attributes[M].isInstancedBufferAttribute),i=e.map(M=>n.attributes[M]),s=i.map(M=>M.itemSize),r=i[0].count,a=[],o=0;for(let M of s)a.push(o),o+=M;let l=a[e.indexOf("position")],c=a[e.indexOf("tear")]+3,h=a[e.indexOf("zone")],d=new Float32Array(r*o*4),p=r;i.forEach((M,v)=>{for(let E=0;E<r;E++)for(let y=0;y<s[v];y++)d[E*o+a[v]+y]=M.array[E*s[v]+y]});function A(M,v){if((p+1)*o>d.length){let C=new Float32Array(d.length*2);C.set(d),d=C}let E=p*o;M*=o,v*=o;for(let C=0;C<o;C++)d[E+C]=(d[M+C]+d[v+C])/2;d[E+h]=d[M+h];let y=d[M+c],m=d[v+c],S=Math.floor(y)&Math.floor(m);return S?d[E+c]=S+(y%1+m%1)/2:d.fill(0,E+c-3,E+c+1),p++}let g=(M,v)=>(M=M*o+l,v=v*o+l,(d[M]-d[v])**2+(d[M+1]-d[v+1])**2+(d[M+2]-d[v+2])**2),_=t*t,u=[];function f(M,v,E){let y=g(M,v),m=g(v,E),S=g(E,M),C=Al(y,m,S);if(C<=_){u.push(M,v,E);return}if(C===y){let P=A(M,v);f(M,P,E),f(P,v,E)}else if(C===m){let P=A(v,E);f(M,v,P),f(M,P,E)}else{let P=A(E,M);f(M,v,P),f(P,v,E)}}for(let M=0;M<r;M+=3)f(M,M+1,M+2);let x=new Ge;return e.forEach((M,v)=>{let E=s[v],y=new Float32Array(u.length*E);for(let m=0;m<u.length;m++)for(let S=0;S<E;S++)y[m*E+S]=d[u[m]*o+a[v]+S];x.setAttribute(M,new en(y,E))}),x}var se=(n,t,e)=>new k(n,t,e),{smoothstep:Sh}=Ie,ml=20;function Xx(n,t){return{cuts:[-.302,-.074,.119,.306],slope:n.family?-.3:.23,width:(n.family?[0,.052,.064,.08,.096]:[0,.038,.047,.069,.073])[t],top:[0,.035,.043,.058,.052][t]}}var Yx=n=>n.x,kf=n=>n.y,bh=n=>n.z,xl=16,_l=32,wh=64;function gl(n,t,e,i){let s=!1,r=!1;for(let c of n)for(let h of c)t(h)<e?s=!0:r=!0;if(!r)return[n,[]];if(!s)return[[],n];let a=[],o=[],l=[];for(let c of n){let h=[],d=[],p=c.at(-1),A=t(p)-e;for(let g of c){let _=t(g)-e;if(A<0!=_<0){let u=p.clone().lerp(g,A/(A-_));u.seam=i|p.seam&g.seam,h.push(u),d.push(u),l.push(u)}(_<0?h:d).push(g),p=g,A=_}h.length>2&&(h.interior=c.interior,a.push(h)),d.length>2&&(d.interior=c.interior,o.push(d))}if(l.length>=3){let c=se();for(let p of l)c.add(p);c.divideScalar(l.length);let h=t===bh?p=>Math.atan2(p.y-c.y,p.x-c.x):t===kf?p=>Math.atan2(p.x-c.x,p.z-c.z):p=>Math.atan2(p.z-c.z,p.y-c.y);l.sort((p,A)=>h(p)-h(A));let d=[...l].reverse();d.interior=l.interior=i,a.push(l),o.push(d)}return[a,o]}function zf(n,t,e){let i=n%4;return t===wh?se(0,i===3?-1:1,0):t===xl?se(0,0,i===1?1:-1):t===_l?se(0,0,i===2?-1:1):se(1,e,-.14).normalize().multiplyScalar(t===1<<(n>>2)?1:-1)}function qx(n,t,e,i){let s=t.interior;if(!s&&!t.some((o,l)=>o.seam&t[(l+1)%t.length].seam))return t;let r=se(),a=[r];for(let o=0;o<t.length;o++){let l=t[o],c=t[(o+1)%t.length],h=l.seam&c.seam;if(r.add(l),a.push(l),!h)continue;let d=l.distanceTo(c);!s&&d>.009&&n.edges.push({a:l,b:c,id:e,bit:h,steps:Math.ceil(d/n.pitch),color:i,normal:zf(e,h,n.layout.slope)});let p=Math.ceil(d/n.pitch);for(let A=1;A<p;A++){let g=l.clone().lerp(c,A/p);g.seam=h,a.push(g)}}return r.divideScalar(t.length),s&&(r.seam=s,r.bend=zf(e,s,n.layout.slope).multiplyScalar(-.018)),a.push(a[1]),a}function L3(n,t){for(let{a:e,b:i,id:s,bit:r,normal:a}of n.edges){let o=e.distanceTo(i);if(o<.021||t()>.29)continue;let l=se().subVectors(i,e).normalize(),c=se().crossVectors(a,l).normalize(),h=se().lerpVectors(e,i,t.range(.31,.69)),d=t.range(.022,.067),p=Math.min(o*.47,t.range(.007,.022)),A=t.range(-1.72,1.72),g=t.range(.81,2.4),_;for(let u=0;u<=5;u++){let f=[];for(let x of[-1,1]){let M=u/5*(x===1?.79:1),v=M*g,E=x*p*.5*(1-M*.39),y=h.clone().addScaledVector(l,E).addScaledVector(a,-M*.008);y.seam=r,u&&(y.bend=se().addScaledVector(a,M*.008+d*Math.sin(v)/g).addScaledVector(c,d*(1-Math.cos(v))/g+E*Math.sin(M*A)).addScaledVector(l,E*(Math.cos(M*A)-1)),y.heat=u===5?.93:.22),f.push(y)}if(_){let x=[_[0],_[1],f[1],f[0]];n.poly(x,6910071,s,r),n.poly(x.reverse(),4539205,s,r)}_=f}}}function B3(n,t){let{parts:e,cells:i,open:s}=n.breakup;for(let r of e){r.breaches=[];let a=n.model.edges.filter(o=>i[o.id]===r&&s[o.id]&o.bit);for(let o=0;o<n.rank*6&&a.length&&r.breaches.length<n.rank;o++){let l=t.pick(a),c=se().lerpVectors(l.a,l.b,t.range(.13,.87));if(r.breaches.some(p=>p.point.distanceTo(c)<.052))continue;let h=l.normal.clone().addScaledVector(se(t()-.5,t()-.5,t()-.5),.68).normalize(),d=r.start+r.breaches.length*t.range(.38,.93)+t.range(.03,.29);r.breaches.push({point:c,n:h,delay:d,seed:Math.floor(t()*150),size:t.range(.58,1.37)})}r.breaches.length&&r.fire.copy(r.breaches[0].point)}}function N3(n,t,e,i){let{cuts:s,width:r,top:a,slope:o}=n.layout,l=h=>Yx(h)+o*h.y-.14*h.z;function c(h,d){for(let p of h)n.poly(qx(n,p,d,e),p.interior?2697002:e,d,p.interior)}if(i.length===2&&i[1][0]-i[0][0]<.061&&i[0][3]<.048&&i[0][4]<.066){let h=i[0],d=i[1],p=(h[0]+d[0])*.5,A=(h[1]+d[1])*.5,g=(h[2]+d[2])*.5,_=0;for(;_<4&&p+o*A-.14*g>s[_];)_++;c(t,_*4+(g<-r?1:g>r?2:A>a?3:0));return}for(let h=0;h<5&&t.length;h++){let[d,p]=h===4?[t,[]]:gl(t,l,s[h],1<<h);if(t=p,!d.length)continue;let[A,g]=gl(d,bh,-r,xl),[_,u]=gl(g,bh,r,_l),[f,x]=gl(_,kf,a,wh);c(f,h*4),c(A,h*4+1),c(u,h*4+2),c(x,h*4+3)}}function Qx(n,t,e,i,s){let r=t*4+e;return n==="core"?t===1?r+1:t===0?e===0?0:e:t===2&&e!==0?r+1:t===4&&e===i&&s?17:19:n==="drive"?t===0?e===i||s?r+1:1:t===1&&(e===i||e===3)?r+1:0:n==="fuel"?e===i&&t>=1&&t<=3?s?t:1:e===3&&t===2?12:t===4&&s?15:0:t<2?e===3&&s?5:0:t===4?e===i?17:18:e===0&&!s?8:r+1}function Zx(n,{source:t,energy:e,core:i,field:s},r,a){let o=se().subVectors(n.max,n.min),l=Math.max(.15,o.x*.78+o.z*.95+o.y*.42),c=se().subVectors(n.center,t),h=c.length();h<.01&&c.set(n.center.x>=0?1:-1,n.center.y>=0?1:-1,n.center.z>=0?1:-1);let d=c.clone();d.y*=2.1,d.z*=1.45,d.normalize();let p=se(a.range(-.24,.24),a.range(-.24,.24),a.range(-.24,.24));p.addScaledVector(d,-p.dot(d));let A=d.clone().add(p).normalize(),g=1/(.38+h*1.45);n.drift=A.multiplyScalar(e*g*a.range(.046,.078)/l),n.axis=se(a()-.5,a()-.5,a()-.5).normalize(),n.spin=a.range(.14,.32)/l,n.start=.064+h*.24+a.range(.024,.121),r==="magazine"&&(n.start+=Math.max(0,.23-n.center.x)*.58),n.duration=a.range(1.05,1.8),n.jet=se(a()-.5,a()-.5,a()-.5).normalize(),n.jet.dot(d)<.15&&n.jet.addScaledVector(d,.3-n.jet.dot(d)).normalize(),n.after=n.start+a.range(.35,1.89),n.impulse=n.fall||a()<.32?0:e*a.range(.014,.044)/l,n.twist=new fe,n.fire=n.center.clone().addScaledVector(n.jet,-Math.min(.068,n.radius*.41)),n.field=s,n.warped=i,n.dead=!1}function $i(n,t){let e=Xx(n.f,n.rank),i=t()<.5?1:2,s=t()<.5,r=new Map,a=[],o=n.failure==="core"&&n.rank>=3,l=[-.514,...e.cuts,.524],c=se(-.19,0,0),h=n.failure==="drive"?-.37:n.failure==="magazine"?.16:o?-.19:.04,d=se(h,.018,o?0:(i===1?-1:1)*e.width*.55),p=o?.86:n.failure==="magazine"?1.32:n.failure==="drive"?1.1:.91;for(let u=0;u<ml;u++){let f=u>>2,x=u%4,M=Qx(n.failure,f,x,i,s),v=r.get(M);v||(v={id:M,min:se(1,1,1),max:se(-1,-1,-1),center:se(),offset:se(),q:new fe,fall:o&&f===1},r.set(M,v));let E=e.width,y=E*Mi(n).wide;v.min.min(se(l[f],x===3?e.top:-.061,x===1?-y:x===2?E:-E)),v.max.max(se(l[f+1],x===3?.136:e.top,x===1?-E:x===2?y:E)),a.push(v)}let A=[...r.values()];for(let u of A){let f=se().subVectors(u.max,u.min);u.center.lerpVectors(u.min,u.max,.5),u.radius=.5*f.length(),u.half=f.x*.5,u.wide=f.z*.5,u.high=f.y*.5,Zx(u,{source:d,energy:p,core:o,field:c},n.failure,t)}let g=new Uint8Array(ml);function _(u,f,x){a[u]!==a[f]&&(g[u]|=x,g[f]|=x)}for(let u=0;u<ml;u++)u+4<ml&&_(u,u+4,1<<(u>>2)),u%4===0&&(_(u,u+1,xl),_(u,u+2,_l),_(u,u+3,wh),_(u+3,u+1,xl),_(u+3,u+2,_l));n.breakup={parts:A,cells:a,core:o,source:d,energy:p,open:g,layout:e,field:c}}function vh(n,t){for(let e of n.breakup.parts)cl(e,t);if(n.breakup.loose)for(let e of n.breakup.loose)cl(e,t)}var Ns=se();function cl(n,t){let e=Math.max(0,t-n.start),i=1-Math.exp(-e*15),s=i*1.02+e*.36,r=Math.max(0,t-n.after),a=n.tau?Mh(e,n.tau):0,o=n.impulse*(n.tau?Mh(r,n.tau):1-Math.exp(-r*8)+r*.34);if(n.q.setFromAxisAngle(n.axis,n.spin*(n.tau?a:i*.65+e*.85)),o&&n.q.multiply(n.twist.setFromAxisAngle(n.jet,o*2.8)),Ns.copy(n.center).addScaledVector(n.drift,n.tau?a:s).addScaledVector(n.jet,o),n.warped)if(n.fall){let l=Sh(e,.38,n.duration);Ns.lerp(n.field,l),n.dead=l>=1}else{let l=Sh(e,.34,1.7)*(1-Sh(e,2.52,4.95));Ns.lerp(n.field,l*.22)}if(n.hits){let l=null;for(let c of n.hits){if(t<=c.at)break;Ns.addScaledVector(c.dv,t-c.at),l=c}l&&n.q.setFromAxisAngle(l.axis,l.rate*(t-l.at)).multiply(l.q)}return n.offset.copy(n.center).applyQuaternion(n.q).negate().add(Ns),Ns}function Yo({cuts:n,width:t,top:e,slope:i},s){let r=0;for(;r<4&&s.x+i*s.y-.14*s.z>n[r];)r++;return r*4+(s.z<-t?1:s.z>t?2:s.y>e?3:0)}var Gf=`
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
`;function F3(){let n=new Uint8Array(131072),t=pn("dust");for(let i=0;i<n.length;i+=2)n[i]=t()*256;for(let i=0;i<256;i++)for(let s=0;s<256;s++)n[2*(256*i+s)+1]=n[2*((s+37)%256+256*((i+17)%256))];let e=new Oi(n,256,256,Gn);return e.minFilter=e.magFilter=Re,e.wrapS=e.wrapT=Ni,e.needsUpdate=!0,e}var Jx=`varying vec2 vUv;
void main(){vUv=uv; gl_Position=vec4(position.xy,0.,1.);}`,z3=Gf+`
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
}`,Vf=Gf+`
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
}`,$x=Vf.replace("float high=",`vec3 w=vec3(d.x*2.3,d.y*31.+curl*2.6,d.z*2.3)+offset;
  float shear=fbm(w*.8);
  stria=.54*fbm(vec3(d.x*2.7,d.y*44.+shear*4.2+curl*2.4,d.z*2.7)+offset)+.46*fbm(vec3(d.x*8.,d.y*118.+shear*11.,d.z*8.)+offset);
  float high=`).replace(".4+.2*sin(lat)+.13*sin(3.2*lat)+.4*(stria-.4)",".4+.13*sin(lat*.7+shear*2.)+.08*sin(2.3*lat+shear*3.)+.85*(stria-.45)").replace("stria*.9+.24*sin(lat*4.)+.4*clouds-.28","(stria-.36)*1.5+.12*sin(lat*1.3)+.22*(shear-.4)");if($x.length<Vf.length+200)throw Error("Planet shader has changed");var Kx=`vec2 coord(vec3 d){return vec2(atan(d.x,-d.z)*.15915494,asin(clamp(d.y,-1.,1.))*.31830989)+.5;}
`;function k3(n,t,e,i){let s=new ke(i,i/2,{depthBuffer:!1,wrapS:Ni,minFilter:wn,generateMipmaps:!0}),r=new Ze(new zi(2,2),new un({uniforms:t,vertexShader:Jx,fragmentShader:e,depthTest:!1}));r.frustumCulled=!1;let a=n.getRenderTarget(),o=n.xr.enabled;try{n.xr.enabled=!1,n.setRenderTarget(s),n.render(r,new ki)}finally{n.setRenderTarget(a),n.xr.enabled=o,r.material.dispose(),r.geometry.dispose()}return s}var jx=`
varying vec3 ray;
uniform sampler2D deepMap, globe;
uniform vec3 sun,starColor,planet,tint,surface,cloud,ringN,moon,moonB;
uniform float size, dustBands, spin,seed,moonSize,ringWidth,biome;
uniform mat3 tilt;
uniform bool screenOutput;
`+Kx+`vec3 panorama(sampler2D map,vec2 uv){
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
}`;function G3({planet:n,size:t,sun:e,surface:i,tint:s,cloud:r,mist:a,dust:o,haze:l,starColor:c}){let h=e.clone().addScaledVector(n,-.74).add(Le(.04,.19,0)).normalize(),d=.5-.5*n.dot(h),p=_=>_.multiplyScalar(1/Math.max(.001,_.r,_.g,_.b)),A=p(s.clone().lerp(i,.33)).lerp(r,.2).multiplyScalar(t*t*(.29+.29*d)),g=p(a.clone().lerp(o,.48).lerp(l,.16)).multiplyScalar(.027);return{starColor:c,ambient:g,bounce:A,planet:n,limb:Math.sqrt(1-t*t)}}var V3=jx.replace("vec3 bg=panorama(deepMap,uv);",`vec3 bg=panorama(deepMap,uv);
  bg=mix(vec3(dot(bg,vec3(.25,.45,.3))),bg,.6)*.74;`).replace("vec3 base=mix(sea,land,tex.r);","vec3 base=mix(sea,land,tex.r);base=mix(vec3(dot(base,vec3(.25,.6,.15))),base,.72);").replace("col+=tint*(.065*lit+","col+=mix(vec3(dot(tint,vec3(.25,.6,.15))),tint,.7)*(.065*lit+").replace("*(.52*exp(-abs(h-1.)*43.)+.14*exp(-abs(h-1.)*8.))","*(.4*exp(-abs(h-1.)*62.)+.07*exp(-abs(h-1.)*9.))");export{Ve as a,zn as b,ys as c,rc as d,mu as e,yu as f,Mu as g,cc as h,Ni as i,Nn as j,Ce as k,Re as l,wn as m,sn as n,En as o,dn as p,Tn as q,Pn as r,to as s,ii as t,Qf as u,Ie as v,Xt as w,fe as x,k as y,Lt as z,ue as A,ke as B,Yl as C,jt as D,Un as E,Qe as F,Bi as G,Wt as H,ql as I,mi as J,hn as K,en as L,he as M,Fn as N,Ge as O,gi as P,wa as Q,Ze as R,Oi as S,ir as T,Ql as U,Ui as V,Zl as W,$l as X,Kl as Y,ei as Z,Fi as _,jl as $,zi as aa,or as ba,tc as ca,un as da,ki as ea,tn as fa,Ya as ga,ec as ha,Sd as ia,rn as ja,Mi as ka,Vx as la,w3 as ma,E3 as na,T3 as oa,P3 as pa,ml as qa,Xx as ra,L3 as sa,B3 as ta,N3 as ua,Zx as va,cl as wa,Yo as xa,BM as ya,qe as za,kM as Aa,GM as Ba,VM as Ca,HM as Da,WM as Ea,XM as Fa,YM as Ga,qM as Ha,QM as Ia,ZM as Ja,Qo as Ka,rh as La,sx as Ma,rx as Na,ax as Oa,jM as Pa,t2 as Qa,e2 as Ra,c2 as Sa,hx as Ta,h2 as Ua,u2 as Va,d2 as Wa,f2 as Xa,rf as Ya,p2 as Za,A2 as _a,m2 as $a,g2 as ab,x2 as bb,_2 as cb,v2 as db,y2 as eb,ux as fb,af as gb,dx as hb,M2 as ib,sf as jb,fx as kb,S2 as lb,Dx as mb,Le as nb,Or as ob,h3 as pb,Ln as qb,u3 as rb,Nx as sb,pn as tb,gn as ub,Lf as vb,d3 as wb,f3 as xb,p3 as yb,A3 as zb,m3 as Ab,g3 as Bb,Is as Cb,Me as Db,x3 as Eb,Of as Fb,_3 as Gb,v3 as Hb,Ur as Ib,y3 as Jb,Gf as Kb,F3 as Lb,Jx as Mb,z3 as Nb,Vf as Ob,$x as Pb,Kx as Qb,k3 as Rb,G3 as Sb};
