var Gh=0,zl=1,Hh=2;var tr=1,Vh=2,fs=3,pi=0,Oe=1,Bn=2,Bi=0,ps=1,kl=2,Gl=3,Hl=4,Wh=5;var Ni=100,Xh=101,Yh=102,qh=103,Qh=104,Zh=200,Jh=201,$h=202,Kh=203,Vl=204,Wl=205,jh=206,tu=207,eu=208,nu=209,iu=210,su=211,ru=212,au=213,ou=214,ea=0,na=1,ia=2,as=3,sa=4,ra=5,aa=6,oa=7,Xl=0,lu=1,cu=2,Nn=0,Yl=1,ql=2,Ql=3,Zl=4,Jl=5,$l=6,Kl=7;var jl=300,Oi=301,As=302,Na=303,Oa=304,Pi=1e3,Cn=1001,la=1002,we=1003,hu=1004;var er=1005;var Te=1006,Ua=1007;var xn=1008;var Ze=1009,tc=1010,ec=1011,ms=1012,Fa=1013,_n=1014,on=1015,vn=1016,za=1017,ka=1018,Ui=1020,nc=35902,ic=35899,sc=1021,rc=1022,yn=1023,Qn=1026,$n=1027,Ga=1028,Ha=1029,On=1030,Va=1031;var Wa=1033,nr=33776,ir=33777,sr=33778,rr=33779,Xa=35840,Ya=35841,qa=35842,Qa=35843,Za=36196,Ja=37492,$a=37496,Ka=37488,ja=37489,ar=37490,to=37491,eo=37808,no=37809,io=37810,so=37811,ro=37812,ao=37813,oo=37814,lo=37815,co=37816,ho=37817,uo=37818,fo=37819,po=37820,Ao=37821,mo=36492,go=36494,xo=36495,_o=36283,vo=36284,or=36285,yo=36286;var Fs=2300,ca=2301,jr=2302,Sl=2303,wl=2400,bl=2401,El=2402;var uu=3200;var ac=0,du=1,Kn="",Xe="srgb",zs="srgb-linear",ks="linear",qt="srgb";var ta=7680;var fu=519,pu=512,Au=513,mu=514,oc=515,gu=516,xu=517,lc=518,cc=519,_u=35044,df=35048;var hc="300 es",rn=2e3,Gs=2001;function ff(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function pf(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Hs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function vu(){let n=Hs("canvas");return n.style.display="block",n}var uh={},os=null;function uc(...n){let t="THREE."+n.shift();os?os("log",t,...n):console.log(t,...n)}function yu(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function bt(...n){n=yu(n);let t="THREE."+n.shift();if(os)os("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Dt(...n){n=yu(n);let t="THREE."+n.shift();if(os)os("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ns(...n){let t=n.join(" ");t in uh||(uh[t]=!0,bt(...n))}function Mu(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Su={[ea]:ea,[ia]:aa,[sa]:sa,[as]:ra,[na]:na,[aa]:ia,[oa]:oa,[ra]:as},Dn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ie=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dh=1234567,Os=Math.PI/180,ls=180/Math.PI;function gs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ie[n&255]+Ie[n>>8&255]+Ie[n>>16&255]+Ie[n>>24&255]+"-"+Ie[t&255]+Ie[t>>8&255]+"-"+Ie[t>>16&15|64]+Ie[t>>24&255]+"-"+Ie[e&63|128]+Ie[e>>8&255]+"-"+Ie[e>>16&255]+Ie[e>>24&255]+Ie[i&255]+Ie[i>>8&255]+Ie[i>>16&255]+Ie[i>>24&255]).toLowerCase()}function Ht(n,t,e){return Math.max(t,Math.min(e,n))}function dc(n,t){return(n%t+t)%t}function Af(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function mf(n,t,e){return n!==t?(e-n)/(t-n):0}function Us(n,t,e){return(1-e)*n+e*t}function gf(n,t,e,i){return Us(n,t,1-Math.exp(-e*i))}function xf(n,t=1){return t-Math.abs(dc(n,t*2)-t)}function _f(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function vf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function yf(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Mf(n,t){return n+Math.random()*(t-n)}function Sf(n){return n*(.5-Math.random())}function wf(n){n!==void 0&&(dh=n);let t=dh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function bf(n){return n*Os}function Ef(n){return n*ls}function Tf(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Pf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function fc(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Cf(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),f=a((t-i)/2),A=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*u,l*f,o*c);break;case"YZY":n.set(l*f,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*f,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*A,o*c);break;case"YXY":n.set(l*A,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*A,o*h,o*c);break;default:bt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function pc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wu(n,t){if(t.constructor===Float32Array)return n;let e=pc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function bu(n,t){if(t.constructor===Float32Array)return n;let e=pc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Pe={DEG2RAD:Os,RAD2DEG:ls,generateUUID:gs,clamp:Ht,euclideanModulo:dc,mapLinear:Af,inverseLerp:mf,lerp:Us,damp:gf,pingpong:xf,smoothstep:_f,smootherstep:vf,randInt:yf,randFloat:Mf,randFloatSpread:Sf,seededRandom:wf,degToRad:bf,radToDeg:Ef,isPowerOfTwo:Tf,ceilPowerOfTwo:Pf,floorPowerOfTwo:fc,setQuaternionFromProperEuler:Cf,normalize:bu,denormalize:wu},Wt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ht(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ht(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ce=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[a+0],A=r[a+1],g=r[a+2],_=r[a+3];if(u!==_||l!==f||c!==A||h!==g){let d=l*f+c*A+h*g+u*_;d<0&&(f=-f,A=-A,g=-g,_=-_,d=-d);let p=1-o;if(d<.9995){let x=Math.acos(d),w=Math.sin(x);p=Math.sin(p*x)/w,o=Math.sin(o*x)/w,l=l*p+f*o,c=c*p+A*o,h=h*p+g*o,u=u*p+_*o}else{l=l*p+f*o,c=c*p+A*o,h=h*p+g*o,u=u*p+_*o;let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],f=r[a+1],A=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*A-c*f,t[e+1]=l*g+h*f+c*u-o*A,t[e+2]=c*g+h*A+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*A,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),f=l(i/2),A=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*A*g,this._y=c*A*u-f*h*g,this._z=c*h*g+f*A*u,this._w=c*h*u-f*A*g;break;case"YXZ":this._x=f*h*u+c*A*g,this._y=c*A*u-f*h*g,this._z=c*h*g-f*A*u,this._w=c*h*u+f*A*g;break;case"ZXY":this._x=f*h*u-c*A*g,this._y=c*A*u+f*h*g,this._z=c*h*g+f*A*u,this._w=c*h*u-f*A*g;break;case"ZYX":this._x=f*h*u-c*A*g,this._y=c*A*u+f*h*g,this._z=c*h*g-f*A*u,this._w=c*h*u+f*A*g;break;case"YZX":this._x=f*h*u+c*A*g,this._y=c*A*u+f*h*g,this._z=c*h*g-f*A*u,this._w=c*h*u-f*A*g;break;case"XZY":this._x=f*h*u-c*A*g,this._y=c*A*u-f*h*g,this._z=c*h*g+f*A*u,this._w=c*h*u+f*A*g;break;default:bt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){let A=.5/Math.sqrt(f+1);this._w=.25/A,this._x=(h-l)*A,this._y=(r-c)*A,this._z=(a-s)*A}else if(i>o&&i>u){let A=2*Math.sqrt(1+i-o-u);this._w=(h-l)/A,this._x=.25*A,this._y=(s+a)/A,this._z=(r+c)/A}else if(o>u){let A=2*Math.sqrt(1+o-i-u);this._w=(r-c)/A,this._x=(s+a)/A,this._y=.25*A,this._z=(l+h)/A}else{let A=2*Math.sqrt(1+u-i-o);this._w=(a-s)/A,this._x=(r+c)/A,this._y=(l+h)/A,this._z=.25*A}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ht(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this.z=Ht(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this.z=Ht(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ht(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return il.copy(this).projectOnVector(t),this.sub(il)}reflect(t){return this.sub(il.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ht(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},il=new O,fh=new ce,Rt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],A=i[5],g=i[8],_=s[0],d=s[3],p=s[6],x=s[1],w=s[4],y=s[7],E=s[2],v=s[5],m=s[8];return r[0]=a*_+o*x+l*E,r[3]=a*d+o*w+l*v,r[6]=a*p+o*y+l*m,r[1]=c*_+h*x+u*E,r[4]=c*d+h*w+u*v,r[7]=c*p+h*y+u*m,r[2]=f*_+A*x+g*E,r[5]=f*d+A*w+g*v,r[8]=f*p+A*y+g*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,A=c*r-a*l,g=e*u+i*f+s*A;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=A*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ns("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sl.makeScale(t,e)),this}rotate(t){return Ns("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sl.makeRotation(-t)),this}translate(t,e){return Ns("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},sl=new Rt,ph=new Rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ah=new Rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Df(){let n={enabled:!0,workingColorSpace:zs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===qt&&(s.r=qn(s.r),s.g=qn(s.g),s.b=qn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===qt&&(s.r=rs(s.r),s.g=rs(s.g),s.b=rs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Kn?ks:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[zs]:{primaries:t,whitePoint:i,transfer:ks,toXYZ:ph,fromXYZ:Ah,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:i,transfer:qt,toXYZ:ph,fromXYZ:Ah,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),n}var Gt=Df();function qn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function rs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Xi,ha=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Xi===void 0&&(Xi=Hs("canvas")),Xi.width=t.width,Xi.height=t.height;let s=Xi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Xi}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Hs("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=qn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(qn(e[i]/255)*255):e[i]=qn(e[i]);return{data:e,width:t.width,height:t.height}}else return bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Rf=0,cs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=gs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(rl(s[a].image)):r.push(rl(s[a]))}else r=rl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function rl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ha.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(bt("Texture: Unable to serialize Texture."),{})}var If=0,al=new O,ze=class n extends Dn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Cn,s=Cn,r=Te,a=xn,o=yn,l=Ze,c=n.DEFAULT_ANISOTROPY,h=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=gs(),this.name="",this.source=new cs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(al).x}get height(){return this.source.getSize(al).y}get depth(){return this.source.getSize(al).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){bt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Pi:t.x=t.x-Math.floor(t.x);break;case Cn:t.x=t.x<0?0:1;break;case la:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Pi:t.y=t.y-Math.floor(t.y);break;case Cn:t.y=t.y<0?0:1;break;case la:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=jl;ze.DEFAULT_ANISOTROPY=1;var le=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],A=l[5],g=l[9],_=l[2],d=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+d)<.1&&Math.abs(c+A+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,y=(A+1)/2,E=(p+1)/2,v=(h+f)/4,m=(u+_)/4,S=(g+d)/4;return w>y&&w>E?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=v/i,r=m/i):y>E?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=v/s,r=S/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=m/r,s=S/r),this.set(i,s,r,e),this}let x=Math.sqrt((d-g)*(d-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(d-g)/x,this.y=(u-_)/x,this.z=(f-h)/x,this.w=Math.acos((c+A+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this.z=Ht(this.z,t.z,e.z),this.w=Ht(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this.z=Ht(this.z,t,e),this.w=Ht(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ht(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ua=class extends Dn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Te,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ze({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Te,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new cs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Be=class extends ua{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Vs=class extends ze{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ws=class extends ze{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Tl=class extends Be{constructor(t=1,e=1,i=1,s={}){super(t,e,s),this.isWebGL3DRenderTarget=!0,this.depth=i,this.texture=new Ws(null,t,e,i),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},Jt=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,h,u,f,A,g,_,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,f,A,g,_,d)}set(t,e,i,s,r,a,o,l,c,h,u,f,A,g,_,d){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=A,p[7]=g,p[11]=_,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Yi.setFromMatrixColumn(t,0).length(),r=1/Yi.setFromMatrixColumn(t,1).length(),a=1/Yi.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,A=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=A+g*c,e[5]=f-_*c,e[9]=-o*l,e[2]=_-f*c,e[6]=g+A*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,A=l*u,g=c*h,_=c*u;e[0]=f+_*o,e[4]=g*o-A,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=A*o-g,e[6]=_+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,A=l*u,g=c*h,_=c*u;e[0]=f-_*o,e[4]=-a*u,e[8]=g+A*o,e[1]=A+g*o,e[5]=a*h,e[9]=_-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,A=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=g*c-A,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=A*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,A=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-f*u,e[8]=g*u+A,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=A*u+g,e[10]=f-_*u}else if(t.order==="XZY"){let f=a*l,A=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=a*h,e[9]=A*u-g,e[2]=g*u-A,e[6]=o*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Lf,t,Bf)}lookAt(t,e,i){let s=this.elements;return Ve.subVectors(t,e),Ve.lengthSq()===0&&(Ve.z=1),Ve.normalize(),ri.crossVectors(i,Ve),ri.lengthSq()===0&&(Math.abs(i.z)===1?Ve.x+=1e-4:Ve.z+=1e-4,Ve.normalize(),ri.crossVectors(i,Ve)),ri.normalize(),Pr.crossVectors(Ve,ri),s[0]=ri.x,s[4]=Pr.x,s[8]=Ve.x,s[1]=ri.y,s[5]=Pr.y,s[9]=Ve.y,s[2]=ri.z,s[6]=Pr.z,s[10]=Ve.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],A=i[13],g=i[2],_=i[6],d=i[10],p=i[14],x=i[3],w=i[7],y=i[11],E=i[15],v=s[0],m=s[4],S=s[8],C=s[12],P=s[1],R=s[5],N=s[9],H=s[13],I=s[2],G=s[6],X=s[10],k=s[14],tt=s[3],W=s[7],$=s[11],j=s[15];return r[0]=a*v+o*P+l*I+c*tt,r[4]=a*m+o*R+l*G+c*W,r[8]=a*S+o*N+l*X+c*$,r[12]=a*C+o*H+l*k+c*j,r[1]=h*v+u*P+f*I+A*tt,r[5]=h*m+u*R+f*G+A*W,r[9]=h*S+u*N+f*X+A*$,r[13]=h*C+u*H+f*k+A*j,r[2]=g*v+_*P+d*I+p*tt,r[6]=g*m+_*R+d*G+p*W,r[10]=g*S+_*N+d*X+p*$,r[14]=g*C+_*H+d*k+p*j,r[3]=x*v+w*P+y*I+E*tt,r[7]=x*m+w*R+y*G+E*W,r[11]=x*S+w*N+y*X+E*$,r[15]=x*C+w*H+y*k+E*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],A=t[14],g=t[3],_=t[7],d=t[11],p=t[15],x=l*A-c*f,w=o*A-c*u,y=o*f-l*u,E=a*A-c*h,v=a*f-l*h,m=a*u-o*h;return e*(_*x-d*w+p*y)-i*(g*x-d*E+p*v)+s*(g*w-_*E+p*m)-r*(g*y-_*v+d*m)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],A=t[11],g=t[12],_=t[13],d=t[14],p=t[15],x=e*o-i*a,w=e*l-s*a,y=e*c-r*a,E=i*l-s*o,v=i*c-r*o,m=s*c-r*l,S=h*_-u*g,C=h*d-f*g,P=h*p-A*g,R=u*d-f*_,N=u*p-A*_,H=f*p-A*d,I=x*H-w*N+y*R+E*P-v*C+m*S;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/I;return t[0]=(o*H-l*N+c*R)*G,t[1]=(s*N-i*H-r*R)*G,t[2]=(_*m-d*v+p*E)*G,t[3]=(f*v-u*m-A*E)*G,t[4]=(l*P-a*H-c*C)*G,t[5]=(e*H-s*P+r*C)*G,t[6]=(d*y-g*m-p*w)*G,t[7]=(h*m-f*y+A*w)*G,t[8]=(a*N-o*P+c*S)*G,t[9]=(i*P-e*N-r*S)*G,t[10]=(g*v-_*y+p*x)*G,t[11]=(u*y-h*v-A*x)*G,t[12]=(o*C-a*R-l*S)*G,t[13]=(e*R-i*C+s*S)*G,t[14]=(_*w-g*E-d*x)*G,t[15]=(h*E-u*w+f*x)*G,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,A=r*h,g=r*u,_=a*h,d=a*u,p=o*u,x=l*c,w=l*h,y=l*u,E=i.x,v=i.y,m=i.z;return s[0]=(1-(_+p))*E,s[1]=(A+y)*E,s[2]=(g-w)*E,s[3]=0,s[4]=(A-y)*v,s[5]=(1-(f+p))*v,s[6]=(d+x)*v,s[7]=0,s[8]=(g+w)*m,s[9]=(d-x)*m,s[10]=(1-(f+_))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Yi.set(s[0],s[1],s[2]).length(),o=Yi.set(s[4],s[5],s[6]).length(),l=Yi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),pn.copy(this);let c=1/a,h=1/o,u=1/l;return pn.elements[0]*=c,pn.elements[1]*=c,pn.elements[2]*=c,pn.elements[4]*=h,pn.elements[5]*=h,pn.elements[6]*=h,pn.elements[8]*=u,pn.elements[9]*=u,pn.elements[10]*=u,e.setFromRotationMatrix(pn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=rn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),A=(i+s)/(i-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===rn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Gs)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=A,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=rn,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),A=-(i+s)/(i-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===rn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Gs)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=A,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Yi=new O,pn=new Jt,Lf=new O(0,0,0),Bf=new O(1,1,1),ri=new O,Pr=new O,Ve=new O,mh=new Jt,gh=new ce,Rn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],A=s[10];switch(e){case"XYZ":this._y=Math.asin(Ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,A),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,A),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ht(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,A),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ht(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,A),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,A));break;case"XZY":this._z=Math.asin(-Ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,A),this._y=0);break;default:bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return mh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gh.setFromEuler(this),this.setFromQuaternion(gh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var Xs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Nf=0,xh=new O,qi=new ce,Hn=new Jt,Cr=new O,Ps=new O,Of=new O,Uf=new ce,_h=new O(1,0,0),vh=new O(0,1,0),yh=new O(0,0,1),Mh={type:"added"},Ff={type:"removed"},Qi={type:"childadded",child:null},ol={type:"childremoved",child:null},Ge=class n extends Dn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new O,e=new Rn,i=new ce,s=new O(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Jt},normalMatrix:{value:new Rt}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qi.setFromAxisAngle(t,e),this.quaternion.multiply(qi),this}rotateOnWorldAxis(t,e){return qi.setFromAxisAngle(t,e),this.quaternion.premultiply(qi),this}rotateX(t){return this.rotateOnAxis(_h,t)}rotateY(t){return this.rotateOnAxis(vh,t)}rotateZ(t){return this.rotateOnAxis(yh,t)}translateOnAxis(t,e){return xh.copy(t).applyQuaternion(this.quaternion),this.position.add(xh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_h,t)}translateY(t){return this.translateOnAxis(vh,t)}translateZ(t){return this.translateOnAxis(yh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Cr.copy(t):Cr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(Ps,Cr,this.up):Hn.lookAt(Cr,Ps,this.up),this.quaternion.setFromRotationMatrix(Hn),s&&(Hn.extractRotation(s.matrixWorld),qi.setFromRotationMatrix(Hn),this.quaternion.premultiply(qi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Dt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mh),Qi.child=t,this.dispatchEvent(Qi),Qi.child=null):Dt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ff),ol.child=t,this.dispatchEvent(ol),ol.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mh),Qi.child=t,this.dispatchEvent(Qi),Qi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,t,Of),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,Uf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),A=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),A.length>0&&(i.animations=A),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ge.DEFAULT_UP=new O(0,1,0);Ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ti=class extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}},zf={type:"move"},hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let d=e.getJointPose(_,i),p=this._getHandJoint(c,_);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),A=.02,g=.005;c.inputState.pinching&&f>A+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=A-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ti;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Eu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},Dr={h:0,s:0,l:0};function ll(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Vt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Gt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Gt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Gt.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Gt.workingColorSpace){if(t=dc(t,1),e=Ht(e,0,1),i=Ht(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=ll(a,r,t+1/3),this.g=ll(a,r,t),this.b=ll(a,r,t-1/3)}return Gt.colorSpaceToWorking(this,s),this}setStyle(t,e=Xe){function i(r){r!==void 0&&parseFloat(r)<1&&bt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:bt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let i=Eu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qn(t.r),this.g=qn(t.g),this.b=qn(t.b),this}copyLinearToSRGB(t){return this.r=rs(t.r),this.g=rs(t.g),this.b=rs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return Gt.workingToColorSpace(Le.copy(this),t),Math.round(Ht(Le.r*255,0,255))*65536+Math.round(Ht(Le.g*255,0,255))*256+Math.round(Ht(Le.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Gt.workingColorSpace){Gt.workingToColorSpace(Le.copy(this),e);let i=Le.r,s=Le.g,r=Le.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Gt.workingColorSpace){return Gt.workingToColorSpace(Le.copy(this),e),t.r=Le.r,t.g=Le.g,t.b=Le.b,t}getStyle(t=Xe){Gt.workingToColorSpace(Le.copy(this),t);let e=Le.r,i=Le.g,s=Le.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ai),this.setHSL(ai.h+t,ai.s+e,ai.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ai),t.getHSL(Dr);let i=Us(ai.h,Dr.h,e),s=Us(ai.s,Dr.s,e),r=Us(ai.l,Dr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Le=new Vt;Vt.NAMES=Eu;var Pl=class extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},An=new O,Vn=new O,cl=new O,Wn=new O,Zi=new O,Ji=new O,Sh=new O,hl=new O,ul=new O,dl=new O,fl=new le,pl=new le,Al=new le,hi=class n{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),An.subVectors(t,e),s.cross(An);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){An.subVectors(s,e),Vn.subVectors(i,e),cl.subVectors(t,e);let a=An.dot(An),o=An.dot(Vn),l=An.dot(cl),c=Vn.dot(Vn),h=Vn.dot(cl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,A=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-A-g,g,A)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Wn)===null?!1:Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wn.x),l.addScaledVector(a,Wn.y),l.addScaledVector(o,Wn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return fl.setScalar(0),pl.setScalar(0),Al.setScalar(0),fl.fromBufferAttribute(t,e),pl.fromBufferAttribute(t,i),Al.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(fl,r.x),a.addScaledVector(pl,r.y),a.addScaledVector(Al,r.z),a}static isFrontFacing(t,e,i,s){return An.subVectors(i,e),Vn.subVectors(t,e),An.cross(Vn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return An.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),An.cross(Vn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Zi.subVectors(s,i),Ji.subVectors(r,i),hl.subVectors(t,i);let l=Zi.dot(hl),c=Ji.dot(hl);if(l<=0&&c<=0)return e.copy(i);ul.subVectors(t,s);let h=Zi.dot(ul),u=Ji.dot(ul);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Zi,a);dl.subVectors(t,r);let A=Zi.dot(dl),g=Ji.dot(dl);if(g>=0&&A<=g)return e.copy(r);let _=A*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(Ji,o);let d=h*g-A*u;if(d<=0&&u-h>=0&&A-g>=0)return Sh.subVectors(r,s),o=(u-h)/(u-h+(A-g)),e.copy(s).addScaledVector(Sh,o);let p=1/(d+_+f);return a=_*p,o=f*p,e.copy(i).addScaledVector(Zi,a).addScaledVector(Ji,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},In=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,mn):mn.fromBufferAttribute(r,a),mn.applyMatrix4(t.matrixWorld),this.expandByPoint(mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Rr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Rr.copy(i.boundingBox)),Rr.applyMatrix4(t.matrixWorld),this.union(Rr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,mn),mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Cs),Ir.subVectors(this.max,Cs),$i.subVectors(t.a,Cs),Ki.subVectors(t.b,Cs),ji.subVectors(t.c,Cs),oi.subVectors(Ki,$i),li.subVectors(ji,Ki),Si.subVectors($i,ji);let e=[0,-oi.z,oi.y,0,-li.z,li.y,0,-Si.z,Si.y,oi.z,0,-oi.x,li.z,0,-li.x,Si.z,0,-Si.x,-oi.y,oi.x,0,-li.y,li.x,0,-Si.y,Si.x,0];return!ml(e,$i,Ki,ji,Ir)||(e=[1,0,0,0,1,0,0,0,1],!ml(e,$i,Ki,ji,Ir))?!1:(Lr.crossVectors(oi,li),e=[Lr.x,Lr.y,Lr.z],ml(e,$i,Ki,ji,Ir))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Xn=[new O,new O,new O,new O,new O,new O,new O,new O],mn=new O,Rr=new In,$i=new O,Ki=new O,ji=new O,oi=new O,li=new O,Si=new O,Cs=new O,Ir=new O,Lr=new O,wi=new O;function ml(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){wi.fromArray(n,r);let o=s.x*Math.abs(wi.x)+s.y*Math.abs(wi.y)+s.z*Math.abs(wi.z),l=t.dot(wi),c=e.dot(wi),h=i.dot(wi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var de=new O,Br=new Wt,kf=0,qe=class extends Dn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=_u,this.updateRanges=[],this.gpuType=on,this.version=0,this._normalizationScale=t!==void 0?pc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Br.fromBufferAttribute(this,e),Br.applyMatrix3(t),this.setXY(e,Br.x,Br.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)de.fromBufferAttribute(this,e),de.applyMatrix3(t),this.setXYZ(e,de.x,de.y,de.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)de.fromBufferAttribute(this,e),de.applyMatrix4(t),this.setXYZ(e,de.x,de.y,de.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)de.fromBufferAttribute(this,e),de.applyNormalMatrix(t),this.setXYZ(e,de.x,de.y,de.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)de.fromBufferAttribute(this,e),de.transformDirection(t),this.setXYZ(e,de.x,de.y,de.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):wu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):bu(t,this.array)}};var Ys=class extends qe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var qs=class extends qe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var oe=class extends qe{constructor(t,e,i){super(new Float32Array(t),e,i)}},Gf=new In,Ds=new O,gl=new O,Ln=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Gf.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ds.subVectors(t,this.center);let e=Ds.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ds,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(gl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ds.copy(t.center).add(gl)),this.expandByPoint(Ds.copy(t.center).sub(gl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Hf=0,sn=new Jt,xl=new Ge,ts=new O,We=new In,Rs=new In,Se=new O,Ne=class n extends Dn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ff(t)?qs:Ys)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Rt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return sn.makeRotationFromQuaternion(t),this.applyMatrix4(sn),this}rotateX(t){return sn.makeRotationX(t),this.applyMatrix4(sn),this}rotateY(t){return sn.makeRotationY(t),this.applyMatrix4(sn),this}rotateZ(t){return sn.makeRotationZ(t),this.applyMatrix4(sn),this}translate(t,e,i){return sn.makeTranslation(t,e,i),this.applyMatrix4(sn),this}scale(t,e,i){return sn.makeScale(t,e,i),this.applyMatrix4(sn),this}lookAt(t){return xl.lookAt(t),xl.updateMatrix(),this.applyMatrix4(xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new oe(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];We.setFromBufferAttribute(r),this.morphTargetsRelative?(Se.addVectors(this.boundingBox.min,We.min),this.boundingBox.expandByPoint(Se),Se.addVectors(this.boundingBox.max,We.max),this.boundingBox.expandByPoint(Se)):(this.boundingBox.expandByPoint(We.min),this.boundingBox.expandByPoint(We.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(We.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Rs.setFromBufferAttribute(o),this.morphTargetsRelative?(Se.addVectors(We.min,Rs.min),We.expandByPoint(Se),Se.addVectors(We.max,Rs.max),We.expandByPoint(Se)):(We.expandByPoint(Rs.min),We.expandByPoint(Rs.max))}We.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Se.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Se));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Se.fromBufferAttribute(o,c),l&&(ts.fromBufferAttribute(t,c),Se.add(ts)),s=Math.max(s,i.distanceToSquared(Se))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new qe(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new O,l[C]=new O;let h=new O,u=new O,f=new O,A=new Wt,g=new Wt,_=new Wt,d=new O,p=new O;function x(C,P,R){c[C]=c[P]=c[R]=1,h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,P),f.fromBufferAttribute(i,R),A.fromBufferAttribute(r,C),g.fromBufferAttribute(r,P),_.fromBufferAttribute(r,R),u.sub(h),f.sub(h),g.sub(A),_.sub(A);let N=1/(g.x*_.y-_.x*g.y);isFinite(N)&&(d.copy(u).multiplyScalar(_.y).addScaledVector(f,-g.y).multiplyScalar(N),p.copy(f).multiplyScalar(g.x).addScaledVector(u,-_.x).multiplyScalar(N),o[C].add(d),o[P].add(d),o[R].add(d),l[C].add(p),l[P].add(p),l[R].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let C=0,P=w.length;C<P;++C){let R=w[C],N=R.start,H=R.count;for(let I=N,G=N+H;I<G;I+=3)x(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let y=new O,E=new O,v=new O,m=new O;function S(C){v.fromBufferAttribute(s,C),m.copy(v);let P=o[C];y.copy(P),y.sub(v.multiplyScalar(v.dot(P))).normalize(),E.crossVectors(m,P);let N=E.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,N)}for(let C=0,P=i.count;C<P;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,A=i.count;f<A;f++)i.setXYZ(f,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,u=new O;if(t)for(let f=0,A=t.count;f<A;f+=3){let g=t.getX(f+0),_=t.getX(f+1),d=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,d),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,d),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(d,c.x,c.y,c.z)}else for(let f=0,A=e.count;f<A;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Se.fromBufferAttribute(t,e),Se.normalize(),t.setXYZ(e,Se.x,Se.y,Se.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),A=0,g=0;for(let _=0,d=l.length;_<d;_++){o.isInterleavedBufferAttribute?A=l[_]*o.data.stride+o.offset:A=l[_]*h;for(let p=0;p<h;p++)f[g++]=c[A++]}return new qe(f,h,u)}if(this.index===null)return bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],A=t(f,i);l.push(A)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let A=c[u];h.push(A.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,A=u.length;f<A;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var _l=new O,Vf=new O,Wf=new Rt,gn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=_l.subVectors(i,e).cross(Vf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(_l),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Wf.getNormalMatrix(t),s=this.coplanarPoint(_l).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Xf=0,Zn=class extends Dn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=gs(),this.name="",this.type="Material",this.blending=ps,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vl,this.blendDst=Wl,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=as,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ta,this.stencilZFail=ta,this.stencilZPass=ta,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){bt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new gn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Wt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Yn=new O,vl=new O,Nr=new O,Or=new O,us=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yn.copy(this.origin).addScaledVector(this.direction,e),Yn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){vl.copy(t).add(e).multiplyScalar(.5),Nr.copy(e).sub(t).normalize(),Or.copy(this.origin).sub(vl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Nr),o=Or.dot(this.direction),l=-Or.dot(Nr),c=Or.lengthSq(),h=Math.abs(1-a*a),u,f,A,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,A=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),A=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),A=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),A=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),A=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),A=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),A=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(vl).addScaledVector(Nr,f),A}intersectSphere(t,e){if(t.radius<0)return null;Yn.subVectors(t.center,this.origin);let i=Yn.dot(this.direction),s=Yn.dot(Yn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Yn)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,A=t.z-a.z,g=e.x-a.x,_=e.y-a.y,d=e.z-a.z,p=i.x-a.x,x=i.y-a.y,w=i.z-a.z,y=Math.abs(l),E=Math.abs(c),v=Math.abs(h),m,S,C,P,R,N,H,I,G,X,k,tt;if(y>=E&&y>=v?(C=l,N=u,G=g,tt=p,l>=0?(m=c,S=h,P=f,R=A,H=_,I=d,X=x,k=w):(m=h,S=c,P=A,R=f,H=d,I=_,X=w,k=x)):E>=v?(C=c,N=f,G=_,tt=x,c>=0?(m=h,S=l,P=A,R=u,H=d,I=g,X=w,k=p):(m=l,S=h,P=u,R=A,H=g,I=d,X=p,k=w)):(C=h,N=A,G=d,tt=w,h>=0?(m=l,S=c,P=u,R=f,H=g,I=_,X=p,k=x):(m=c,S=l,P=f,R=u,H=_,I=g,X=x,k=p)),C===0)return null;let W=m/C,$=S/C,j=1/C,yt=P-W*N,Ct=R-$*N,Q=H-W*G,dt=I-$*G,xt=X-W*tt,Et=k-$*tt,At=xt*dt-Et*Q,Bt=yt*Et-Ct*xt,he=Q*Ct-dt*yt;if(s){if(At<0||Bt<0||he<0)return null}else if((At<0||Bt<0||he<0)&&(At>0||Bt>0||he>0))return null;let Pt=At+Bt+he;if(Pt===0)return null;let Qt=j*(At*N+Bt*G+he*tt);return(Pt>0?Qt<0:Qt>0)?null:this.at(Qt/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},da=class extends Zn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=Xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},wh=new Jt,bi=new us,Ur=new Ln,bh=new O,Fr=new O,zr=new O,kr=new O,yl=new O,Gr=new O,Eh=new O,Hr=new O,He=class extends Ge{constructor(t=new Ne,e=new da){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Gr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(yl.fromBufferAttribute(u,t),a?Gr.addScaledVector(yl,h):Gr.addScaledVector(yl.sub(e),h))}e.add(Gr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ur.copy(i.boundingSphere),Ur.applyMatrix4(r),bi.copy(t.ray).recast(t.near),!(Ur.containsPoint(bi.origin)===!1&&(bi.intersectSphere(Ur,bh)===null||bi.origin.distanceToSquared(bh)>(t.far-t.near)**2))&&(wh.copy(r).invert(),bi.copy(t.ray).applyMatrix4(wh),!(i.boundingBox!==null&&bi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,bi)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,A=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){let d=f[g],p=a[d.materialIndex],x=Math.max(d.start,A.start),w=Math.min(o.count,Math.min(d.start+d.count,A.start+A.count));for(let y=x,E=w;y<E;y+=3){let v=o.getX(y),m=o.getX(y+1),S=o.getX(y+2);s=Vr(this,p,t,i,c,h,u,v,m,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,A.start),_=Math.min(o.count,A.start+A.count);for(let d=g,p=_;d<p;d+=3){let x=o.getX(d),w=o.getX(d+1),y=o.getX(d+2);s=Vr(this,a,t,i,c,h,u,x,w,y),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){let d=f[g],p=a[d.materialIndex],x=Math.max(d.start,A.start),w=Math.min(l.count,Math.min(d.start+d.count,A.start+A.count));for(let y=x,E=w;y<E;y+=3){let v=y,m=y+1,S=y+2;s=Vr(this,p,t,i,c,h,u,v,m,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,A.start),_=Math.min(l.count,A.start+A.count);for(let d=g,p=_;d<p;d+=3){let x=d,w=d+1,y=d+2;s=Vr(this,a,t,i,c,h,u,x,w,y),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function Yf(n,t,e,i,s,r,a,o){let l;if(t.side===Oe?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===pi,o),l===null)return null;Hr.copy(o),Hr.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Hr);return c<e.near||c>e.far?null:{distance:c,point:Hr.clone(),object:n}}function Vr(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Fr),n.getVertexPosition(l,zr),n.getVertexPosition(c,kr);let h=Yf(n,t,e,i,Fr,zr,kr,Eh);if(h){let u=new O;hi.getBarycoord(Eh,Fr,zr,kr,u),s&&(h.uv=hi.getInterpolatedAttribute(s,o,l,c,u,new Wt)),r&&(h.uv1=hi.getInterpolatedAttribute(r,o,l,c,u,new Wt)),a&&(h.normal=hi.getInterpolatedAttribute(a,o,l,c,u,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new O,materialIndex:0};hi.getNormal(Fr,zr,kr,f.normal),h.face=f,h.barycoord=u}return h}var Ci=class extends ze{constructor(t=null,e=1,i=1,s,r,a,o,l,c=we,h=we,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qs=class extends qe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},es=new Jt,Th=new Jt,Wr=[],Ph=new In,qf=new Jt,Is=new He,Ls=new Ln,Cl=class extends He{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Qs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,qf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new In),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,es),Ph.copy(t.boundingBox).applyMatrix4(es),this.boundingBox.union(Ph)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ln),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,es),Ls.copy(t.boundingSphere).applyMatrix4(es),this.boundingSphere.union(Ls)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Is.geometry=this.geometry,Is.material=this.material,Is.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ls.copy(this.boundingSphere),Ls.applyMatrix4(i),t.ray.intersectsSphere(Ls)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,es),Th.multiplyMatrices(i,es),Is.matrixWorld=Th,Is.raycast(t,Wr);for(let a=0,o=Wr.length;a<o;a++){let l=Wr[a];l.instanceId=r,l.object=this,e.push(l)}Wr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Qs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ci(new Float32Array(s*this.count),s,this.count,Ga,on));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ei=new Ln,Qf=new Wt(.5,.5),Xr=new O,Di=class{constructor(t=new gn,e=new gn,i=new gn,s=new gn,r=new gn,a=new gn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=rn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],A=r[7],g=r[8],_=r[9],d=r[10],p=r[11],x=r[12],w=r[13],y=r[14],E=r[15];if(s[0].setComponents(c-a,A-h,p-g,E-x).normalize(),s[1].setComponents(c+a,A+h,p+g,E+x).normalize(),s[2].setComponents(c+o,A+u,p+_,E+w).normalize(),s[3].setComponents(c-o,A-u,p-_,E-w).normalize(),i)s[4].setComponents(l,f,d,y).normalize(),s[5].setComponents(c-l,A-f,p-d,E-y).normalize();else if(s[4].setComponents(c-l,A-f,p-d,E-y).normalize(),e===rn)s[5].setComponents(c+l,A+f,p+d,E+y).normalize();else if(e===Gs)s[5].setComponents(l,f,d,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ei.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(t){Ei.center.set(0,0,0);let e=Qf.distanceTo(t.center);return Ei.radius=.7071067811865476+e,Ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Xr.x=s.normal.x>0?t.max.x:t.min.x,Xr.y=s.normal.y>0?t.max.y:t.min.y,Xr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ch=new Jt,fa=class n{constructor(){this.coordinateSystem=rn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ch.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Di),i[s].setFromProjectionMatrix(Ch,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Di),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var pa=class extends Zn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Aa=new O,ma=new O,Dh=new Jt,Bs=new us,Yr=new Ln,Ml=new O,Rh=new O,ga=class extends Ge{constructor(t=new Ne,e=new pa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Aa.fromBufferAttribute(e,s-1),ma.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Aa.distanceTo(ma);t.setAttribute("lineDistance",new oe(i,1))}else bt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Yr.copy(i.boundingSphere),Yr.applyMatrix4(s),Yr.radius+=r,t.ray.intersectsSphere(Yr)===!1)return;Dh.copy(s).invert(),Bs.copy(t.ray).applyMatrix4(Dh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let A=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=A,d=g-1;_<d;_+=c){let p=h.getX(_),x=h.getX(_+1),w=qr(this,t,Bs,l,p,x,_);w&&e.push(w)}if(this.isLineLoop){let _=h.getX(g-1),d=h.getX(A),p=qr(this,t,Bs,l,_,d,g-1);p&&e.push(p)}}else{let A=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let _=A,d=g-1;_<d;_+=c){let p=qr(this,t,Bs,l,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){let _=qr(this,t,Bs,l,g-1,A,g-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function qr(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(Aa.fromBufferAttribute(o,s),ma.fromBufferAttribute(o,r),e.distanceSqToSegment(Aa,ma,Ml,Rh)>i)return;Ml.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ml);if(!(c<t.near||c>t.far))return{distance:c,point:Rh.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Ih=new O,Lh=new O,Dl=class extends ga{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Ih.fromBufferAttribute(e,s),Lh.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Ih.distanceTo(Lh);t.setAttribute("lineDistance",new oe(i,1))}else bt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var xa=class extends Zn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Bh=new Jt,Rl=new us,Qr=new Ln,Zr=new O,Il=class extends Ge{constructor(t=new Ne,e=new xa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Qr.copy(i.boundingSphere),Qr.applyMatrix4(s),Qr.radius+=r,t.ray.intersectsSphere(Qr)===!1)return;Bh.copy(s).invert(),Rl.copy(t.ray).applyMatrix4(Bh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),A=Math.min(c.count,a.start+a.count);for(let g=f,_=A;g<_;g++){let d=c.getX(g);Zr.fromBufferAttribute(u,d),Nh(Zr,d,l,s,t,e,this)}}else{let f=Math.max(0,a.start),A=Math.min(u.count,a.start+a.count);for(let g=f,_=A;g<_;g++)Zr.fromBufferAttribute(u,g),Nh(Zr,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Nh(n,t,e,i,s,r,a){let o=Rl.distanceSqToPoint(n);if(o<e){let l=new O;Rl.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Zs=class extends ze{constructor(t=[],e=Oi,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ll=class extends ze{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Jn=class extends ze{constructor(t,e,i=_n,s,r,a,o=we,l=we,c,h=Qn,u=1){if(h!==Qn&&h!==$n)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new cs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Js=class extends Jn{constructor(t,e=_n,i=Oi,s,r,a=we,o=we,l,c=Qn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},$s=class extends ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ri=class n extends Ne{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,A=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2));function g(_,d,p,x,w,y,E,v,m,S,C){let P=y/m,R=E/S,N=y/2,H=E/2,I=v/2,G=m+1,X=S+1,k=0,tt=0,W=new O;for(let $=0;$<X;$++){let j=$*R-H;for(let yt=0;yt<G;yt++){let Ct=yt*P-N;W[_]=Ct*x,W[d]=j*w,W[p]=I,c.push(W.x,W.y,W.z),W[_]=0,W[d]=0,W[p]=v>0?1:-1,h.push(W.x,W.y,W.z),u.push(yt/m),u.push(1-$/S),k+=1}}for(let $=0;$<S;$++)for(let j=0;j<m;j++){let yt=f+j+G*$,Ct=f+j+G*($+1),Q=f+(j+1)+G*($+1),dt=f+(j+1)+G*$;l.push(yt,Ct,dt),l.push(Ct,Q,dt),tt+=6}o.addGroup(A,tt,C),A+=tt,f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var _a=class n extends Ne{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new oe(r,3)),this.setAttribute("normal",new oe(r.slice(),3)),this.setAttribute("uv",new oe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let w=new O,y=new O,E=new O;for(let v=0;v<e.length;v+=3)A(e[v+0],w),A(e[v+1],y),A(e[v+2],E),l(w,y,E,x)}function l(x,w,y,E){let v=E+1,m=[];for(let S=0;S<=v;S++){m[S]=[];let C=x.clone().lerp(y,S/v),P=w.clone().lerp(y,S/v),R=v-S;for(let N=0;N<=R;N++)N===0&&S===v?m[S][N]=C:m[S][N]=C.clone().lerp(P,N/R)}for(let S=0;S<v;S++)for(let C=0;C<2*(v-S)-1;C++){let P=Math.floor(C/2);C%2===0?(f(m[S][P+1]),f(m[S+1][P]),f(m[S][P])):(f(m[S][P+1]),f(m[S+1][P+1]),f(m[S+1][P]))}}function c(x){let w=new O;for(let y=0;y<r.length;y+=3)w.x=r[y+0],w.y=r[y+1],w.z=r[y+2],w.normalize().multiplyScalar(x),r[y+0]=w.x,r[y+1]=w.y,r[y+2]=w.z}function h(){let x=new O;for(let w=0;w<r.length;w+=3){x.x=r[w+0],x.y=r[w+1],x.z=r[w+2];let y=d(x)/2/Math.PI+.5,E=p(x)/Math.PI+.5;a.push(y,1-E)}g(),u()}function u(){for(let x=0;x<a.length;x+=6){let w=a[x+0],y=a[x+2],E=a[x+4],v=Math.max(w,y,E),m=Math.min(w,y,E);v>.9&&m<.1&&(w<.2&&(a[x+0]+=1),y<.2&&(a[x+2]+=1),E<.2&&(a[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function A(x,w){let y=x*3;w.x=t[y+0],w.y=t[y+1],w.z=t[y+2]}function g(){let x=new O,w=new O,y=new O,E=new O,v=new Wt,m=new Wt,S=new Wt;for(let C=0,P=0;C<r.length;C+=9,P+=6){x.set(r[C+0],r[C+1],r[C+2]),w.set(r[C+3],r[C+4],r[C+5]),y.set(r[C+6],r[C+7],r[C+8]),v.set(a[P+0],a[P+1]),m.set(a[P+2],a[P+3]),S.set(a[P+4],a[P+5]),E.copy(x).add(w).add(y).divideScalar(3);let R=d(E);_(v,P+0,x,R),_(m,P+2,w,R),_(S,P+4,y,R)}}function _(x,w,y,E){E<0&&x.x===1&&(a[w]=x.x-1),y.x===0&&y.z===0&&(a[w]=E/2/Math.PI+.5)}function d(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Bl=class n extends _a{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Ii=class n extends Ne{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,A=[],g=[],_=[],d=[];for(let p=0;p<h;p++){let x=p*f-a;for(let w=0;w<c;w++){let y=w*u-r;g.push(y,-x,0),_.push(0,0,1),d.push(w/o),d.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){let w=x+c*p,y=x+c*(p+1),E=x+1+c*(p+1),v=x+1+c*p;A.push(w,y,v),A.push(y,E,v)}this.setIndex(A),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ks=class n extends Ne{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new O,f=new O,A=[],g=[],_=[],d=[];for(let p=0;p<=i;p++){let x=[],w=p/i,y=a+w*o,E=t*Math.cos(y),v=Math.sqrt(t*t-E*E),m=0;p===0&&a===0?m=.5/e:p===i&&l===Math.PI&&(m=-.5/e);for(let S=0;S<=e;S++){let C=S/e,P=s+C*r;u.x=-v*Math.cos(P),u.y=E,u.z=v*Math.sin(P),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),d.push(C+m,1-w),x.push(c++)}h.push(x)}for(let p=0;p<i;p++)for(let x=0;x<e;x++){let w=h[p][x+1],y=h[p][x],E=h[p+1][x],v=h[p+1][x+1];(p!==0||a>0)&&A.push(w,y,v),(p!==i-1||l<Math.PI)&&A.push(y,E,v)}this.setIndex(A),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Nl=class n extends Ne{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new O,A=new O,g=new O;for(let _=0;_<=i;_++){let d=a+_/i*o;for(let p=0;p<=s;p++){let x=p/s*r;A.x=(t+e*Math.cos(d))*Math.cos(x),A.y=(t+e*Math.cos(d))*Math.sin(x),A.z=e*Math.sin(d),c.push(A.x,A.y,A.z),f.x=t*Math.cos(x),f.y=t*Math.sin(x),g.subVectors(A,f).normalize(),h.push(g.x,g.y,g.z),u.push(p/s),u.push(_/i)}}for(let _=1;_<=i;_++)for(let d=1;d<=s;d++){let p=(s+1)*_+d-1,x=(s+1)*(_-1)+d-1,w=(s+1)*(_-1)+d,y=(s+1)*_+d;l.push(p,x,y),l.push(x,w,y)}this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Fi(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Oh(s))s.isRenderTargetTexture?(bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Oh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Ue(n){let t={};for(let e=0;e<n.length;e++){let i=Fi(n[e]);for(let s in i)t[s]=i[s]}return t}function Oh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Zf(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ac(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Gt.workingColorSpace}var Tu={clone:Fi,merge:Ue},Jf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$f=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends Zn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jf,this.fragmentShader=$f,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fi(t.uniforms),this.uniformsGroups=Zf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Vt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Wt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new O().fromArray(s.value);break;case"v4":this.uniforms[i].value=new le().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Rt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Jt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},va=class extends an{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ya=class extends Zn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ma=class extends Zn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ns(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Jr(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ui=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Sa=class extends ui{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wl,endingEnd:wl}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case bl:r=t,o=2*e-i;break;case El:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case bl:a=t,l=2*i-e;break;case El:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,A=this._weightNext,g=(i-e)/(s-e),_=g*g,d=_*g,p=-f*d+2*f*_-f*g,x=(1+f)*d+(-1.5-2*f)*_+(-.5+f)*g+1,w=(-1-A)*d+(1.5+A)*_+.5*g,y=A*d-A*_;for(let E=0;E!==o;++E)r[E]=p*a[h+E]+x*a[c+E]+w*a[l+E]+y*a[u+E];return r}},wa=class extends ui{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},ba=class extends ui{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ea=class extends ui{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(i-e)/(s-e),_=1-g;for(let d=0;d!==o;++d)r[d]=a[c+d]*_+a[l+d]*g;return r}let f=o*2,A=t-1;for(let g=0;g!==o;++g){let _=a[c+g],d=a[l+g],p=A*f+g*2,x=u[p],w=u[p+1],y=t*f+g*2,E=h[y],v=h[y+1],m=jf(i,e,x,E,s);r[g]=Pu(m,_,w,v,d)}return r}};function Pu(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Kf(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function jf(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Pu(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Kf(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Qe=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ns(e,this.TimeBufferType),this.values=ns(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ns(t.times,Array),values:ns(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Jr(t.settings)&&(i.settings={inTangents:ns(t.settings.inTangents,Array),outTangents:ns(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new wa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Sa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ea(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Fs:e=this.InterpolantFactoryMethodDiscrete;break;case ca:e=this.InterpolantFactoryMethodLinear;break;case jr:e=this.InterpolantFactoryMethodSmooth;break;case Sl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return bt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fs;case this.InterpolantFactoryMethodLinear:return ca;case this.InterpolantFactoryMethodSmooth:return jr;case this.InterpolantFactoryMethodBezier:return Sl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Jr(this.settings)&&(Uh(this.settings.inTangents,t),Uh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Jr(this.settings)&&(Fh(this.settings.inTangents,t),Fh(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Dt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Dt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Dt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Dt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&pf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Dt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===jr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,f=u-i,A=u+i;for(let g=0;g!==i;++g){let _=e[u+g];if(_!==e[f+g]||_!==e[A+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,f=a*i;for(let A=0;A!==i;++A)e[f+A]=e[u+A]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Jr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Uh(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Fh(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Qe.prototype.ValueTypeName="";Qe.prototype.TimeBufferType=Float32Array;Qe.prototype.ValueBufferType=Float32Array;Qe.prototype.DefaultInterpolation=ca;var di=class extends Qe{constructor(t,e,i){super(t,e,i)}};di.prototype.ValueTypeName="bool";di.prototype.ValueBufferType=Array;di.prototype.DefaultInterpolation=Fs;di.prototype.InterpolantFactoryMethodLinear=void 0;di.prototype.InterpolantFactoryMethodSmooth=void 0;var Ta=class extends Qe{constructor(t,e,i,s){super(t,e,i,s)}};Ta.prototype.ValueTypeName="color";var Pa=class extends Qe{constructor(t,e,i,s){super(t,e,i,s)}};Pa.prototype.ValueTypeName="number";var Ca=class extends ui{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)ce.slerpFlat(r,0,a,c-o,a,c,l);return r}},js=class extends Qe{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Ca(this.times,this.values,this.getValueSize(),t)}};js.prototype.ValueTypeName="quaternion";js.prototype.InterpolantFactoryMethodSmooth=void 0;var fi=class extends Qe{constructor(t,e,i){super(t,e,i)}};fi.prototype.ValueTypeName="string";fi.prototype.ValueBufferType=Array;fi.prototype.DefaultInterpolation=Fs;fi.prototype.InterpolantFactoryMethodLinear=void 0;fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends Qe{constructor(t,e,i,s){super(t,e,i,s)}};Da.prototype.ValueTypeName="vector";var Ra=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let A=c[u],g=c[u+1];if(A.global&&(A.lastIndex=0),A.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Cu=new Ra,Ia=class{constructor(t){this.manager=t!==void 0?t:Cu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ia.DEFAULT_MATERIAL_NAME="__DEFAULT";var $r=new O,Kr=new ce,Pn=new O,Li=class extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose($r,Kr,Pn),Pn.x===1&&Pn.y===1&&Pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($r,Kr,Pn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose($r,Kr,Pn),Pn.x===1&&Pn.y===1&&Pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($r,Kr,Pn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ci=new O,zh=new Wt,kh=new Wt,Ye=class extends Li{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ls*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Os*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ls*2*Math.atan(Math.tan(Os*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ci.x,ci.y).multiplyScalar(-t/ci.z),ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ci.x,ci.y).multiplyScalar(-t/ci.z)}getViewSize(t,e){return this.getViewBounds(t,zh,kh),e.subVectors(kh,zh)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Os*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var La=class extends Li{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Ol=class extends Ne{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var is=-90,ss=1,ds=class extends Ge{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ye(is,ss,t,e);s.layers=this.layers,this.add(s);let r=new Ye(is,ss,t,e);r.layers=this.layers,this.add(r);let a=new Ye(is,ss,t,e);a.layers=this.layers,this.add(a);let o=new Ye(is,ss,t,e);o.layers=this.layers,this.add(o);let l=new Ye(is,ss,t,e);l.layers=this.layers,this.add(l);let c=new Ye(is,ss,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===rn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Gs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),A=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,A),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ba=class extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var mc="\\[\\]\\.:\\/",t0=new RegExp("["+mc+"]","g"),gc="[^"+mc+"]",e0="[^"+mc.replace("\\.","")+"]",n0=/((?:WC+[\/:])*)/.source.replace("WC",gc),i0=/(WCOD+)?/.source.replace("WCOD",e0),s0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gc),r0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gc),a0=new RegExp("^"+n0+i0+s0+r0+"$"),o0=["material","materials","bones","map"],Ul=class{constructor(t,e,i){let s=i||ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ee=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(t0,"")}static parseTrackName(t){let e=a0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);o0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Dt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ee.Composite=Ul;ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ee.prototype.GetterByBindingType=[ee.prototype._getValue_direct,ee.prototype._getValue_array,ee.prototype._getValue_arrayElement,ee.prototype._getValue_toArray];ee.prototype.SetterByBindingTypeAndVersioning=[[ee.prototype._setValue_direct,ee.prototype._setValue_direct_setNeedsUpdate,ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_array,ee.prototype._setValue_array_setNeedsUpdate,ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_arrayElement,ee.prototype._setValue_arrayElement_setNeedsUpdate,ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_fromArray,ee.prototype._setValue_fromArray_setNeedsUpdate,ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ex=new Float32Array(1);var Fl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function xc(n,t,e,i){let s=l0(i);switch(e){case sc:return n*t;case Ga:return n*t/s.components*s.byteLength;case Ha:return n*t/s.components*s.byteLength;case On:return n*t*2/s.components*s.byteLength;case Va:return n*t*2/s.components*s.byteLength;case rc:return n*t*3/s.components*s.byteLength;case yn:return n*t*4/s.components*s.byteLength;case Wa:return n*t*4/s.components*s.byteLength;case nr:case ir:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case sr:case rr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ya:case Qa:return Math.max(n,16)*Math.max(t,8)/4;case Xa:case qa:return Math.max(n,8)*Math.max(t,8)/2;case Za:case Ja:case Ka:case ja:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case $a:case ar:case to:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case eo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case no:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case io:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case so:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ro:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ao:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case oo:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case lo:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case co:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ho:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case uo:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case fo:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case po:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ao:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case mo:case go:case xo:return Math.ceil(n/4)*Math.ceil(t/4)*16;case _o:case vo:return Math.ceil(n/4)*Math.ceil(t/4)*8;case or:case yo:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function l0(n){switch(n){case Ze:case tc:return{byteLength:1,components:1};case ms:case ec:case vn:return{byteLength:2,components:1};case za:case ka:return{byteLength:2,components:4};case _n:case Fa:case on:return{byteLength:4,components:1};case nc:case ic:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ku(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function h0(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let A;if(c instanceof Float32Array)A=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)A=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?A=n.HALF_FLOAT:A=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)A=n.SHORT;else if(c instanceof Uint32Array)A=n.UNSIGNED_INT;else if(c instanceof Int32Array)A=n.INT;else if(c instanceof Int8Array)A=n.BYTE;else if(c instanceof Uint8Array)A=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)A=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:A,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((A,g)=>A.start-g.start);let f=0;for(let A=1;A<u.length;A++){let g=u[f],_=u[A];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let A=0,g=u.length;A<g;A++){let _=u[A];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var u0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,d0=`#ifdef USE_ALPHAHASH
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
#endif`,f0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,p0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,A0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,m0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,g0=`#ifdef USE_AOMAP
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
#endif`,x0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_0=`#ifdef USE_BATCHING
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
#endif`,v0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,y0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,M0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,S0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,w0=`#ifdef USE_IRIDESCENCE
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
#endif`,b0=`#ifdef USE_BUMPMAP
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
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,D0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,R0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,I0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,L0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,B0=`#define PI 3.141592653589793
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
} // validated`,N0=`vec3 transformedNormal = objectNormal;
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
#endif`,O0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,U0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,z0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,k0="gl_FragColor = linearToOutputTexel( gl_FragColor );",G0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,H0=`#ifdef USE_ENVMAP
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
#endif`,V0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,W0=`#ifdef USE_ENVMAP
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
#endif`,X0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,q0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Q0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Z0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,J0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$0=`#ifdef USE_GRADIENTMAP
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
}`,K0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,j0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ep=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,np=`#ifdef USE_ENVMAP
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
#endif`,ip=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,op=`PhysicalMaterial material;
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
#endif`,lp=`uniform sampler2D dfgLUT;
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
}`,cp=`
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
#endif`,hp=`#if defined( RE_IndirectDiffuse )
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
#endif`,up=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,fp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ap=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_p=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vp=`#if defined( USE_POINTS_UV )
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
#endif`,yp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wp=`#if defined( USE_MORPHCOLORS )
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
#endif`,bp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ep=`#ifdef USE_MORPHTARGETS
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
#endif`,Tp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ip=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Lp=`#ifdef USE_NORMALMAP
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
#endif`,Bp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Np=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Op=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Up=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zp=`float getShadowMask() {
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
}`,Jp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$p=`#ifdef USE_SKINNING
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
#endif`,Kp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jp=`#ifdef USE_SKINNING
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
#endif`,tA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,eA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,iA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sA=`#ifdef USE_TRANSMISSION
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
#endif`,rA=`#ifdef USE_TRANSMISSION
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
#endif`,aA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uA=`uniform sampler2D t2D;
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
}`,dA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fA=`uniform float backgroundBlurriness;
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
}`,pA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,AA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mA=`#include <common>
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
}`,gA=`#if DEPTH_PACKING == 3200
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
}`,xA=`#define DISTANCE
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
}`,_A=`#define DISTANCE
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
}`,vA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,MA=`uniform float scale;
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
}`,SA=`uniform vec3 diffuse;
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
}`,wA=`#include <common>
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
}`,bA=`uniform vec3 diffuse;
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
}`,EA=`#define LAMBERT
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
}`,TA=`#define LAMBERT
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
}`,PA=`#define MATCAP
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
}`,CA=`#define MATCAP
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
}`,DA=`#define NORMAL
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
}`,RA=`#define NORMAL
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
}`,IA=`#define PHONG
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
}`,LA=`#define PHONG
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
}`,BA=`#define STANDARD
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
}`,NA=`#define STANDARD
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
}`,OA=`#define TOON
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
}`,UA=`#define TOON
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
}`,FA=`uniform float size;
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
}`,zA=`uniform vec3 diffuse;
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
}`,kA=`#include <common>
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
}`,GA=`uniform vec3 color;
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
}`,HA=`uniform float rotation;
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
}`,VA=`uniform vec3 diffuse;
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
}`,Ut={alphahash_fragment:u0,alphahash_pars_fragment:d0,alphamap_fragment:f0,alphamap_pars_fragment:p0,alphatest_fragment:A0,alphatest_pars_fragment:m0,aomap_fragment:g0,aomap_pars_fragment:x0,batching_pars_vertex:_0,batching_vertex:v0,begin_vertex:y0,beginnormal_vertex:M0,bsdfs:S0,iridescence_fragment:w0,bumpmap_pars_fragment:b0,clipping_planes_fragment:E0,clipping_planes_pars_fragment:T0,clipping_planes_pars_vertex:P0,clipping_planes_vertex:C0,color_fragment:D0,color_pars_fragment:R0,color_pars_vertex:I0,color_vertex:L0,common:B0,defaultnormal_vertex:N0,displacementmap_pars_vertex:O0,displacementmap_vertex:U0,emissivemap_fragment:F0,emissivemap_pars_fragment:z0,colorspace_fragment:k0,colorspace_pars_fragment:G0,envmap_fragment:H0,envmap_common_pars_fragment:V0,envmap_pars_fragment:W0,envmap_pars_vertex:X0,envmap_physical_pars_fragment:np,envmap_vertex:Y0,fog_vertex:q0,fog_pars_vertex:Q0,fog_fragment:Z0,fog_pars_fragment:J0,gradientmap_pars_fragment:$0,lightmap_pars_fragment:K0,lights_lambert_fragment:j0,lights_lambert_pars_fragment:tp,lights_pars_begin:ep,lights_toon_fragment:ip,lights_toon_pars_fragment:sp,lights_phong_fragment:rp,lights_phong_pars_fragment:ap,lights_physical_fragment:op,lights_physical_pars_fragment:lp,lights_fragment_begin:cp,lights_fragment_maps:hp,lights_fragment_end:up,lightprobes_pars_fragment:dp,logdepthbuf_fragment:fp,logdepthbuf_pars_fragment:pp,logdepthbuf_pars_vertex:Ap,logdepthbuf_vertex:mp,map_fragment:gp,map_pars_fragment:xp,map_particle_fragment:_p,map_particle_pars_fragment:vp,metalnessmap_fragment:yp,metalnessmap_pars_fragment:Mp,morphinstance_vertex:Sp,morphcolor_vertex:wp,morphnormal_vertex:bp,morphtarget_pars_vertex:Ep,morphtarget_vertex:Tp,normal_fragment_begin:Pp,normal_fragment_maps:Cp,normal_pars_fragment:Dp,normal_pars_vertex:Rp,normal_vertex:Ip,normalmap_pars_fragment:Lp,clearcoat_normal_fragment_begin:Bp,clearcoat_normal_fragment_maps:Np,clearcoat_pars_fragment:Op,iridescence_pars_fragment:Up,opaque_fragment:Fp,packing:zp,premultiplied_alpha_fragment:kp,project_vertex:Gp,dithering_fragment:Hp,dithering_pars_fragment:Vp,roughnessmap_fragment:Wp,roughnessmap_pars_fragment:Xp,shadowmap_pars_fragment:Yp,shadowmap_pars_vertex:qp,shadowmap_vertex:Qp,shadowmask_pars_fragment:Zp,skinbase_vertex:Jp,skinning_pars_vertex:$p,skinning_vertex:Kp,skinnormal_vertex:jp,specularmap_fragment:tA,specularmap_pars_fragment:eA,tonemapping_fragment:nA,tonemapping_pars_fragment:iA,transmission_fragment:sA,transmission_pars_fragment:rA,uv_pars_fragment:aA,uv_pars_vertex:oA,uv_vertex:lA,worldpos_vertex:cA,background_vert:hA,background_frag:uA,backgroundCube_vert:dA,backgroundCube_frag:fA,cube_vert:pA,cube_frag:AA,depth_vert:mA,depth_frag:gA,distance_vert:xA,distance_frag:_A,equirect_vert:vA,equirect_frag:yA,linedashed_vert:MA,linedashed_frag:SA,meshbasic_vert:wA,meshbasic_frag:bA,meshlambert_vert:EA,meshlambert_frag:TA,meshmatcap_vert:PA,meshmatcap_frag:CA,meshnormal_vert:DA,meshnormal_frag:RA,meshphong_vert:IA,meshphong_frag:LA,meshphysical_vert:BA,meshphysical_frag:NA,meshtoon_vert:OA,meshtoon_frag:UA,points_vert:FA,points_frag:zA,shadow_vert:kA,shadow_frag:GA,sprite_vert:HA,sprite_frag:VA},pt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Rt}},envmap:{envMap:{value:null},envMapRotation:{value:new Rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Rt},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0},uvTransform:{value:new Rt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}}},Fn={basic:{uniforms:Ue([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Ut.meshbasic_vert,fragmentShader:Ut.meshbasic_frag},lambert:{uniforms:Ue([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:Ut.meshlambert_vert,fragmentShader:Ut.meshlambert_frag},phong:{uniforms:Ue([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ut.meshphong_vert,fragmentShader:Ut.meshphong_frag},standard:{uniforms:Ue([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ut.meshphysical_vert,fragmentShader:Ut.meshphysical_frag},toon:{uniforms:Ue([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Ut.meshtoon_vert,fragmentShader:Ut.meshtoon_frag},matcap:{uniforms:Ue([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Ut.meshmatcap_vert,fragmentShader:Ut.meshmatcap_frag},points:{uniforms:Ue([pt.points,pt.fog]),vertexShader:Ut.points_vert,fragmentShader:Ut.points_frag},dashed:{uniforms:Ue([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ut.linedashed_vert,fragmentShader:Ut.linedashed_frag},depth:{uniforms:Ue([pt.common,pt.displacementmap]),vertexShader:Ut.depth_vert,fragmentShader:Ut.depth_frag},normal:{uniforms:Ue([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Ut.meshnormal_vert,fragmentShader:Ut.meshnormal_frag},sprite:{uniforms:Ue([pt.sprite,pt.fog]),vertexShader:Ut.sprite_vert,fragmentShader:Ut.sprite_frag},background:{uniforms:{uvTransform:{value:new Rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ut.background_vert,fragmentShader:Ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Rt}},vertexShader:Ut.backgroundCube_vert,fragmentShader:Ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ut.cube_vert,fragmentShader:Ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ut.equirect_vert,fragmentShader:Ut.equirect_frag},distance:{uniforms:Ue([pt.common,pt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ut.distance_vert,fragmentShader:Ut.distance_frag},shadow:{uniforms:Ue([pt.lights,pt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Ut.shadow_vert,fragmentShader:Ut.shadow_frag}};Fn.physical={uniforms:Ue([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Rt},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Rt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Rt},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Rt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Rt},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Rt}}]),vertexShader:Ut.meshphysical_vert,fragmentShader:Ut.meshphysical_frag};var Mo={r:0,b:0,g:0},WA=new Jt,ju=new Rt;ju.set(-1,0,0,0,1,0,0,0,1);function XA(n,t,e,i,s,r){let a=new Vt(0),o=s===!0?0:1,l,c,h=null,u=0,f=null;function A(x){let w=x.isScene===!0?x.background:null;if(w&&w.isTexture){let y=x.backgroundBlurriness>0;w=t.get(w,y)}return w}function g(x){let w=!1,y=A(x);y===null?d(a,o):y&&y.isColor&&(d(y,1),w=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(x,w){let y=A(w);y&&y.isCubeTexture?(c===void 0&&(c=new He(new Ri(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:Fi(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:Oe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,v,m){this.matrixWorld.copyPosition(m.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(WA.makeRotationFromEuler(w.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ju),c.material.toneMapped=Gt.getTransfer(y.colorSpace)!==qt,(h!==y||u!==y.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,f=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new He(new Ii(2,2),new an({name:"BackgroundMaterial",uniforms:Fi(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Gt.getTransfer(y.colorSpace)!==qt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,f=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function d(x,w){x.getRGB(Mo,Ac(n)),e.buffers.color.setClear(Mo.r,Mo.g,Mo.b,w,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,w=1){a.set(x),o=w,d(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,d(a,o)},render:g,addToRenderList:_,dispose:p}}function YA(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(R,N,H,I,G){let X=!1,k=u(R,I,H,N);r!==k&&(r=k,c(r.object)),X=A(R,I,H,G),X&&g(R,I,H,G),G!==null&&t.update(G,n.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,y(R,N,H,I),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return n.createVertexArray()}function c(R){return n.bindVertexArray(R)}function h(R){return n.deleteVertexArray(R)}function u(R,N,H,I){let G=I.wireframe===!0,X=i[N.id];X===void 0&&(X={},i[N.id]=X);let k=R.isInstancedMesh===!0?R.id:0,tt=X[k];tt===void 0&&(tt={},X[k]=tt);let W=tt[H.id];W===void 0&&(W={},tt[H.id]=W);let $=W[G];return $===void 0&&($=f(l()),W[G]=$),$}function f(R){let N=[],H=[],I=[];for(let G=0;G<e;G++)N[G]=0,H[G]=0,I[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:H,attributeDivisors:I,object:R,attributes:{},index:null}}function A(R,N,H,I){let G=r.attributes,X=N.attributes,k=0,tt=H.getAttributes();for(let W in tt)if(tt[W].location>=0){let j=G[W],yt=X[W];if(yt===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(yt=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(yt=R.instanceColor)),j===void 0||j.attribute!==yt||yt&&j.data!==yt.data)return!0;k++}return r.attributesNum!==k||r.index!==I}function g(R,N,H,I){let G={},X=N.attributes,k=0,tt=H.getAttributes();for(let W in tt)if(tt[W].location>=0){let j=X[W];j===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(j=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(j=R.instanceColor));let yt={};yt.attribute=j,j&&j.data&&(yt.data=j.data),G[W]=yt,k++}r.attributes=G,r.attributesNum=k,r.index=I}function _(){let R=r.newAttributes;for(let N=0,H=R.length;N<H;N++)R[N]=0}function d(R){p(R,0)}function p(R,N){let H=r.newAttributes,I=r.enabledAttributes,G=r.attributeDivisors;H[R]=1,I[R]===0&&(n.enableVertexAttribArray(R),I[R]=1),G[R]!==N&&(n.vertexAttribDivisor(R,N),G[R]=N)}function x(){let R=r.newAttributes,N=r.enabledAttributes;for(let H=0,I=N.length;H<I;H++)N[H]!==R[H]&&(n.disableVertexAttribArray(H),N[H]=0)}function w(R,N,H,I,G,X,k){k===!0?n.vertexAttribIPointer(R,N,H,G,X):n.vertexAttribPointer(R,N,H,I,G,X)}function y(R,N,H,I){_();let G=I.attributes,X=H.getAttributes(),k=N.defaultAttributeValues;for(let tt in X){let W=X[tt];if(W.location>=0){let $=G[tt];if($===void 0&&(tt==="instanceMatrix"&&R.instanceMatrix&&($=R.instanceMatrix),tt==="instanceColor"&&R.instanceColor&&($=R.instanceColor)),$!==void 0){let j=$.normalized,yt=$.itemSize,Ct=t.get($);if(Ct===void 0)continue;let Q=Ct.buffer,dt=Ct.type,xt=Ct.bytesPerElement,Et=dt===n.INT||dt===n.UNSIGNED_INT||$.gpuType===Fa;if($.isInterleavedBufferAttribute){let At=$.data,Bt=At.isInterleavedBuffer===!0?At.stride:At.itemSize,he=$.offset;if(At.isInstancedInterleavedBuffer||At.isInstancedBufferAttribute){for(let Pt=0;Pt<W.locationSize;Pt++)p(W.location+Pt,At.meshPerAttribute);R.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=At.meshPerAttribute*At.count)}else for(let Pt=0;Pt<W.locationSize;Pt++)d(W.location+Pt);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let Pt=0;Pt<W.locationSize;Pt++)w(W.location+Pt,yt/W.locationSize,dt,j,Bt*xt,(he+yt/W.locationSize*Pt)*xt,Et)}else{if($.isInstancedBufferAttribute){for(let At=0;At<W.locationSize;At++)p(W.location+At,$.meshPerAttribute);R.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let At=0;At<W.locationSize;At++)d(W.location+At);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let At=0;At<W.locationSize;At++)w(W.location+At,yt/W.locationSize,dt,j,yt*xt,yt/W.locationSize*At*xt,Et)}}else if(k!==void 0){let j=k[tt];if(j!==void 0)switch(j.length){case 2:n.vertexAttrib2fv(W.location,j);break;case 3:n.vertexAttrib3fv(W.location,j);break;case 4:n.vertexAttrib4fv(W.location,j);break;default:n.vertexAttrib1fv(W.location,j)}}}}x()}function E(){C();for(let R in i){let N=i[R];for(let H in N){let I=N[H];for(let G in I){let X=I[G];for(let k in X)h(X[k].object),delete X[k];delete I[G]}}delete i[R]}}function v(R){if(i[R.id]===void 0)return;let N=i[R.id];for(let H in N){let I=N[H];for(let G in I){let X=I[G];for(let k in X)h(X[k].object),delete X[k];delete I[G]}}delete i[R.id]}function m(R){for(let N in i){let H=i[N];for(let I in H){let G=H[I];if(G[R.id]===void 0)continue;let X=G[R.id];for(let k in X)h(X[k].object),delete X[k];delete G[R.id]}}}function S(R){for(let N in i){let H=i[N],I=R.isInstancedMesh===!0?R.id:0,G=H[I];if(G!==void 0){for(let X in G){let k=G[X];for(let tt in k)h(k[tt].object),delete k[tt];delete G[X]}delete H[I],Object.keys(H).length===0&&delete i[N]}}}function C(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:v,releaseStatesOfObject:S,releaseStatesOfProgram:m,initAttributes:_,enableAttribute:d,disableUnusedAttributes:x}}function qA(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let A=0;A<h;A++)f+=c[A];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function QA(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==yn&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let S=m===vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==Ze&&m!==on&&!S&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(bt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let A=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),v=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:A,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:x,maxVaryings:w,maxFragmentUniforms:y,maxSamples:E,samples:v}}function ZA(n){let t=this,e=null,i=0,s=!1,r=!1,a=new gn,o=new Rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let A=u.length!==0||f||i!==0||s;return s=f,i=u.length,A},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,A){let g=u.clippingPlanes,_=u.clipIntersection,d=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!d)r?h(null):c();else{let x=r?0:i,w=x*4,y=p.clippingState||null;l.value=y,y=h(g,f,w,A);for(let E=0;E!==w;++E)y[E]=e[E];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,A,g){let _=u!==null?u.length:0,d=null;if(_!==0){if(d=l.value,g!==!0||d===null){let p=A+_*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(d===null||d.length<p)&&(d=new Float32Array(p));for(let w=0,y=A;w!==_;++w,y+=4)a.copy(u[w]).applyMatrix4(x,o),a.normal.toArray(d,y),d[y+3]=a.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,d}}var hr=class extends Be{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Zs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ri(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:Fi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Oe,blending:Bi});r.uniforms.tEquirect.value=e;let a=new He(s,r),o=e.minFilter;return e.minFilter===xn&&(e.minFilter=Te),new ds(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Du=256,JA=3,$A=20,td=256,ed=16,KA=3,jA=new O,tm=new Vt,wo=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ds(1,10,null),this._boxMesh=new He(new Ri(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=jA}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,A=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(tm));let d=new ds(i,s,h);return d.position.copy(o),d.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=A,l.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Iu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Du,fc(t))}_fromTexture(t,e){t.mapping===Oi||t.mapping===As?this._setSize(t.image.length===0?Du:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Ru(t,!1,!1),i=Math.log2(t)-JA;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ru(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Oi||t.mapping===As?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Iu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=em(),this._integrationMaterial=nm());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ed);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-KA)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(td*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=im());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function Ru(n,t,e){return new hr(n,{minFilter:xn,generateMipmaps:t,type:vn,colorSpace:zs,depthBuffer:e})}function ur(n,t,e){return new an({name:n,uniforms:t,vertexShader:Ut.cube_vert,fragmentShader:e,side:Oe,blending:Bi,depthTest:!1,depthWrite:!1})}function em(){return ur("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${td}u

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
	`)}function nm(){return ur("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ed}},`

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
	`)}function im(){return ur("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$A}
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
	`)}function Iu(){return ur("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Lu(){return ur("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function sm(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,A=!1){return f==null?null:A?a(f):r(f)}function r(f){if(f&&f.isTexture){let A=f.mapping;if(A===Na||A===Oa)if(t.has(f)){let g=t.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let _=new hr(g.height);return _.fromEquirectangularTexture(n,f),t.set(f,_),f.addEventListener("dispose",c),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let A=f.mapping,g=A===Na||A===Oa,_=A===Oi||A===As;if(g||_){let d=e.get(f),p=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return i===null&&(i=new wo(n)),d=g?i.fromEquirectangular(f,d):i.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),d.texture;if(d!==void 0)return d.texture;{let x=f.image;return g&&x&&x.height>0||_&&x&&l(x)?(i===null&&(i=new wo(n)),d=g?i.fromEquirectangular(f):i.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),f.addEventListener("dispose",h),d.texture):null}}}return f}function o(f,A){return A===Na?f.mapping=Oi:A===Oa&&(f.mapping=As),f}function l(f){let A=0,g=6;for(let _=0;_<g;_++)f[_]!==void 0&&A++;return A===g}function c(f){let A=f.target;A.removeEventListener("dispose",c);let g=t.get(A);g!==void 0&&(t.delete(A),g.dispose())}function h(f){let A=f.target;A.removeEventListener("dispose",h);let g=e.get(A);g!==void 0&&(e.delete(A),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function rm(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ns("WebGLRenderer: "+i+" extension not supported."),s}}}function am(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let d in g.attributes)t.remove(g.attributes[d]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let d in _)t.update(_[d],n.ARRAY_BUFFER)}function u(g){let _=g.index,d=g.attributes.position,p=0;if(d===void 0)return;let x=_!==null?_.array.length:d.array.length/3-1,w=d.count>=65535?qs:Ys,y=new w(Math.ceil(x/3)*6,1),E=y.array;if(_!==null){let m=_.array;p=_.version;for(let S=0,C=0;S<x;S+=3){let P=m[S+0],R=m[S+1],N=m[S+2];E[C++]=P,E[C++]=R,E[C++]=R,E[C++]=N,E[C++]=N,E[C++]=P}}else{p=d.version;for(let m=0,S=0;m<x;m+=3){let C=m+0,P=m+1,R=m+2;E[S++]=C,E[S++]=P,E[S++]=P,E[S++]=R,E[S++]=R,E[S++]=C}}y.version=p;let v=r.get(g);v&&t.remove(v),r.set(g,y)}function f(g){let _=r.get(g);if(_){let d=g.index;d!==null&&_.version<d.version&&u(g)}else u(g);return r.get(g)}function A(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:A}}function om(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*a),e.update(f,i,1)}function c(u,f,A){A!==0&&(n.drawElementsInstanced(i,f,r,u*a,A),e.update(f,i,A))}function h(u,f,A){if(A===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,A);let _=0;for(let d=0;d<A;d++)_+=f[d];e.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function lm(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Dt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function cm(n,t,e){let i=new WeakMap,s=new le;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let C=function(){m.dispose(),i.delete(o),o.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let A=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],w=0;A===!0&&(w=1),g===!0&&(w=2),_===!0&&(w=3);let y=o.attributes.position.count*w,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let v=new Float32Array(y*E*4*u),m=new Vs(v,y,E,u);m.type=on,m.needsUpdate=!0;let S=w*4;for(let P=0;P<u;P++){let R=d[P],N=p[P],H=x[P],I=y*E*4*P;for(let G=0;G<R.count;G++){let X=G*S;A===!0&&(s.fromBufferAttribute(R,G),v[I+X+0]=s.x,v[I+X+1]=s.y,v[I+X+2]=s.z,v[I+X+3]=0),g===!0&&(s.fromBufferAttribute(N,G),v[I+X+4]=s.x,v[I+X+5]=s.y,v[I+X+6]=s.z,v[I+X+7]=0),_===!0&&(s.fromBufferAttribute(H,G),v[I+X+8]=s.x,v[I+X+9]=s.y,v[I+X+10]=s.z,v[I+X+11]=H.itemSize===4?s.w:1)}}f={count:u,texture:m,size:new Wt(y,E)},i.set(o,f),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let A=0;for(let _=0;_<c.length;_++)A+=c[_];let g=o.morphTargetsRelative?1:1-A;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function hm(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let A=c.skeleton;r.get(A)!==h&&(A.update(),r.set(A,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var um={[Yl]:"LINEAR_TONE_MAPPING",[ql]:"REINHARD_TONE_MAPPING",[Ql]:"CINEON_TONE_MAPPING",[Zl]:"ACES_FILMIC_TONE_MAPPING",[$l]:"AGX_TONE_MAPPING",[Kl]:"NEUTRAL_TONE_MAPPING",[Jl]:"CUSTOM_TONE_MAPPING"};function dm(n,t,e,i,s,r){let a=new Be(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ne;h.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new oe([0,2,0,0,2,0],2));let u=new va({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new He(h,u),A=new La(-1,1,1,-1,0,1),g=null,_=null,d=!1,p,x=null,w=[],y=!1;this.setSize=function(E,v){a.setSize(E,v),o!==null&&o.setSize(E,v),l!==null&&l.setSize(E,v);for(let m=0;m<w.length;m++){let S=w[m];S.setSize&&S.setSize(E,v)}},this.setEffects=function(E){w=E,y=w.length>0&&w[0].isRenderPass===!0;let v=a.width,m=a.height;w.length>0&&o===null&&(o=new Be(v,m,{type:vn,depthBuffer:!1,stencilBuffer:!1}),l=new Be(v,m,{type:vn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&w.some(C=>C.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Jn(v,m),r===!0&&(c.format=$n,c.type=Ui)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let C=0;C<w.length;C++){let P=w[C];P.setSize&&P.setSize(v,m),S&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(E,v){if(d||E.toneMapping===Nn&&w.length===0)return!1;if(x=v,v!==null){let m=v.width,S=v.height;(a.width!==m||a.height!==S)&&this.setSize(m,S)}return y===!1&&E.setRenderTarget(a),p=E.toneMapping,E.toneMapping=Nn,!0},this.hasRenderPass=function(){return y},this.end=function(E,v){E.toneMapping=p,d=!0;let m=a,S=o;for(let C=0;C<w.length;C++){let P=w[C];P.enabled!==!1&&(P.render(E,S,m,v),P.needsSwap!==!1&&(m=S,S=S===o?l:o))}if(g!==E.outputColorSpace||_!==E.toneMapping){g=E.outputColorSpace,_=E.toneMapping,u.defines={},Gt.getTransfer(g)===qt&&(u.defines.SRGB_TRANSFER="");let C=um[_];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=m.texture,E.setRenderTarget(x),E.render(f,A),x=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var nd=new ze,id=new Jn(1,1),sd=new Js(1),rd=new Vs,ad=new Ws,od=new Zs,Bu=[],Nu=[],Ou=new Float32Array(16),Uu=new Float32Array(9),Fu=new Float32Array(4);function _s(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Bu[s];if(r===void 0&&(r=new Float32Array(s),Bu[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ae(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function me(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function bo(n,t){let e=Nu[t];e===void 0&&(e=new Int32Array(t),Nu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function fm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function pm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;n.uniform2fv(this.addr,t),me(e,t)}}function Am(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;n.uniform3fv(this.addr,t),me(e,t)}}function mm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;n.uniform4fv(this.addr,t),me(e,t)}}function gm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),me(e,t)}else{if(Ae(e,i))return;Fu.set(i),n.uniformMatrix2fv(this.addr,!1,Fu),me(e,i)}}function xm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),me(e,t)}else{if(Ae(e,i))return;Uu.set(i),n.uniformMatrix3fv(this.addr,!1,Uu),me(e,i)}}function _m(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),me(e,t)}else{if(Ae(e,i))return;Ou.set(i),n.uniformMatrix4fv(this.addr,!1,Ou),me(e,i)}}function vm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function ym(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;n.uniform2iv(this.addr,t),me(e,t)}}function Mm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;n.uniform3iv(this.addr,t),me(e,t)}}function Sm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;n.uniform4iv(this.addr,t),me(e,t)}}function wm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function bm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;n.uniform2uiv(this.addr,t),me(e,t)}}function Em(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;n.uniform3uiv(this.addr,t),me(e,t)}}function Tm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;n.uniform4uiv(this.addr,t),me(e,t)}}function Eo(n){return n.version===0&&(n.compareFunction=cc,n.needsUpdate=!0),n}function Pm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Eo(id):r=nd,e.setTexture2D(t||r,s)}function Cm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||ad,s)}function Dm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Eo(sd):r=od,e.setTextureCube(t||r,s)}function Rm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||rd,s)}function Im(n){switch(n){case 5126:return fm;case 35664:return pm;case 35665:return Am;case 35666:return mm;case 35674:return gm;case 35675:return xm;case 35676:return _m;case 5124:case 35670:return vm;case 35667:case 35671:return ym;case 35668:case 35672:return Mm;case 35669:case 35673:return Sm;case 5125:return wm;case 36294:return bm;case 36295:return Em;case 36296:return Tm;case 35678:case 36198:case 36298:case 36306:case 35682:return Pm;case 35679:case 36299:case 36307:return Cm;case 35680:case 36300:case 36308:case 36293:return Dm;case 36289:case 36303:case 36311:case 36292:return Rm}}function Lm(n,t){n.uniform1fv(this.addr,t)}function Bm(n,t){let e=_s(t,this.size,2);n.uniform2fv(this.addr,e)}function Nm(n,t){let e=_s(t,this.size,3);n.uniform3fv(this.addr,e)}function Om(n,t){let e=_s(t,this.size,4);n.uniform4fv(this.addr,e)}function Um(n,t){let e=_s(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Fm(n,t){let e=_s(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function zm(n,t){let e=_s(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function km(n,t){n.uniform1iv(this.addr,t)}function Gm(n,t){n.uniform2iv(this.addr,t)}function Hm(n,t){n.uniform3iv(this.addr,t)}function Vm(n,t){n.uniform4iv(this.addr,t)}function Wm(n,t){n.uniform1uiv(this.addr,t)}function Xm(n,t){n.uniform2uiv(this.addr,t)}function Ym(n,t){n.uniform3uiv(this.addr,t)}function qm(n,t){n.uniform4uiv(this.addr,t)}function Qm(n,t,e){let i=this.cache,s=t.length,r=bo(e,s);Ae(i,r)||(n.uniform1iv(this.addr,r),me(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Eo(id):a=nd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Zm(n,t,e){let i=this.cache,s=t.length,r=bo(e,s);Ae(i,r)||(n.uniform1iv(this.addr,r),me(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ad,r[a])}function Jm(n,t,e){let i=this.cache,s=t.length,r=bo(e,s);Ae(i,r)||(n.uniform1iv(this.addr,r),me(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Eo(sd):a=od;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function $m(n,t,e){let i=this.cache,s=t.length,r=bo(e,s);Ae(i,r)||(n.uniform1iv(this.addr,r),me(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||rd,r[a])}function Km(n){switch(n){case 5126:return Lm;case 35664:return Bm;case 35665:return Nm;case 35666:return Om;case 35674:return Um;case 35675:return Fm;case 35676:return zm;case 5124:case 35670:return km;case 35667:case 35671:return Gm;case 35668:case 35672:return Hm;case 35669:case 35673:return Vm;case 5125:return Wm;case 36294:return Xm;case 36295:return Ym;case 36296:return qm;case 35678:case 36198:case 36298:case 36306:case 35682:return Qm;case 35679:case 36299:case 36307:return Zm;case 35680:case 36300:case 36308:case 36293:return Jm;case 36289:case 36303:case 36311:case 36292:return $m}}var yc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Im(e.type)}},Mc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Km(e.type)}},Sc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},_c=/(\w+)(\])?(\[|\.)?/g;function zu(n,t){n.seq.push(t),n.map[t.id]=t}function jm(n,t,e){let i=n.name,s=i.length;for(_c.lastIndex=0;;){let r=_c.exec(i),a=_c.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){zu(e,c===void 0?new yc(o,n,t):new Mc(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new Sc(o),zu(e,u)),e=u}}}var xs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);jm(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function ku(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var tg=37297,eg=0;function ng(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Gu=new Rt;function ig(n){Gt._getMatrix(Gu,Gt.workingColorSpace,n);let t=`mat3( ${Gu.elements.map(e=>e.toFixed(4))} )`;switch(Gt.getTransfer(n)){case ks:return[t,"LinearTransferOETF"];case qt:return[t,"sRGBTransferOETF"];default:return bt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Hu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ng(n.getShaderSource(t),o)}else return r}function sg(n,t){let e=ig(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var rg={[Yl]:"Linear",[ql]:"Reinhard",[Ql]:"Cineon",[Zl]:"ACESFilmic",[$l]:"AgX",[Kl]:"Neutral",[Jl]:"Custom"};function ag(n,t){let e=rg[t];return e===void 0?(bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var So=new O;function og(){Gt.getLuminanceCoefficients(So);let n=So.x.toFixed(4),t=So.y.toFixed(4),e=So.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cr).join(`
`)}function cg(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function hg(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function cr(n){return n!==""}function Vu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Wu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ug=/^[ \t]*#include +<([\w\d./]+)>/gm;function wc(n){return n.replace(ug,dg)}function dg(n,t){let e=Ut[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return wc(e)}var fg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xu(n){return n.replace(fg,pg)}function pg(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var Ag={[tr]:"SHADOWMAP_TYPE_PCF",[fs]:"SHADOWMAP_TYPE_VSM"};function mg(n){return Ag[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var gg={[As]:"ENVMAP_MODE_REFRACTION"};function xg(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":gg[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _g={[Xl]:"ENVMAP_BLENDING_MULTIPLY",[lu]:"ENVMAP_BLENDING_MIX",[cu]:"ENVMAP_BLENDING_ADD"};function vg(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":_g[n.combine]||"ENVMAP_BLENDING_NONE"}function yg(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=mg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=xg(e),u=vg(e),f=lg(e),A=cg(r),g=s.createProgram(),_,d,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A].filter(cr).join(`
`),_.length>0&&(_+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A].filter(cr).join(`
`),d.length>0&&(d+=`
`)):(_=[Yu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cr).join(`
`),d=[Yu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Nn?"#define TONE_MAPPING":"",e.toneMapping!==Nn?Ut.tonemapping_pars_fragment:"",e.toneMapping!==Nn?ag("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ut.colorspace_pars_fragment,sg("linearToOutputTexel",e.outputColorSpace),og(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(cr).join(`
`)),a=wc(a),a=Vu(a,e),a=Wu(a,e),o=wc(o),o=Vu(o,e),o=Wu(o,e),a=Xu(a),o=Xu(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,d=["#define varying in",e.glslVersion===hc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let x=p+_+a,w=p+d+o,y=ku(s,s.VERTEX_SHADER,x),E=ku(s,s.FRAGMENT_SHADER,w);s.attachShader(g,y),s.attachShader(g,E),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function v(P){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(g)||"",N=s.getShaderInfoLog(y)||"",H=s.getShaderInfoLog(E)||"",I=R.trim(),G=N.trim(),X=H.trim(),k=!0,tt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,y,E);else{let W=Hu(s,y,"vertex"),$=Hu(s,E,"fragment");Dt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+I+`
`+W+`
`+$)}else I!==""?bt("WebGLProgram: Program Info Log:",I):(G===""||X==="")&&(tt=!1);tt&&(P.diagnostics={runnable:k,programLog:I,vertexShader:{log:G,prefix:_},fragmentShader:{log:X,prefix:d}})}s.deleteShader(y),s.deleteShader(E),m=new xs(s,g),S=hg(s,g)}let m;this.getUniforms=function(){return m===void 0&&v(this),m};let S;this.getAttributes=function(){return S===void 0&&v(this),S};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(g,tg)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=eg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=E,this}var Mg=0,bc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ec(t),e.set(t,i)),i}},Ec=class{constructor(t){this.id=Mg++,this.code=t,this.usedTimes=0}};function Sg(n){return n===On||n===ar||n===or}function wg(n,t,e,i,s,r){let a=new Xs,o=new bc,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(m){return l.add(m),m===0?"uv":`uv${m}`}function g(m,S,C,P,R,N){let H=P.fog,I=R.geometry,G=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?P.environment:null,X=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,k=t.get(m.envMap||G,X),tt=f[m.type],W=i.precision;m.precision!==null&&(W=i.getMaxPrecision(m.precision),W!==m.precision&&bt("WebGLProgram.getParameters:",m.precision,"not supported, using",W,"instead."));let $=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,j=$!==void 0?$.length:0,yt=0;I.morphAttributes.position!==void 0&&(yt=1),I.morphAttributes.normal!==void 0&&(yt=2),I.morphAttributes.color!==void 0&&(yt=3);let Ct,Q,dt,xt;if(tt){let ft=Fn[tt];Ct=ft.vertexShader,Q=ft.fragmentShader}else{Ct=m.vertexShader,Q=m.fragmentShader;let ft=o.getVertexShaderStage(m),Zt=o.getFragmentShaderStage(m);o.update(m,ft,Zt),dt=ft.id,xt=Zt.id}let Et=n.getRenderTarget(),At=n.state.buffers.depth.getReversed(),Bt=R.isInstancedMesh===!0,he=R.isBatchedMesh===!0,Pt=!!m.map,Qt=!!m.matcap,$t=!!k,Ft=$t&&k.isPMREMTexture===!0,be=!!m.aoMap,fe=!!m.lightMap,ke=!!m.bumpMap&&m.wireframe===!1,re=!!m.normalMap,Tn=!!m.displacementMap,ve=!!m.emissiveMap,je=!!m.metalnessMap,tn=!!m.roughnessMap,en=m.anisotropy>0,B=m.clearcoat>0,nn=m.diffuseRoughness>0,ne=m.dispersion>0,ie=m.retroreflectivity>0,ut=m.iridescence>0,pe=m.sheen>0,Tt=m.transmission>0,It=en&&!!m.anisotropyMap,T=B&&!!m.clearcoatMap,M=B&&!!m.clearcoatNormalMap,F=B&&!!m.clearcoatRoughnessMap,et=nn&&!!m.diffuseRoughnessMap,K=ut&&!!m.iridescenceMap,st=ut&&!!m.iridescenceThicknessMap,ct=pe&&!!m.sheenColorMap,q=pe&&!!m.sheenRoughnessMap,Z=!!m.specularMap,at=!!m.specularColorMap,D=!!m.specularIntensityMap,J=Tt&&!!m.transmissionMap,Y=Tt&&!!m.thicknessMap,ot=!!m.gradientMap,it=!!m.alphaMap,rt=m.alphaTest>0,St=!!m.alphaHash,Ot=!!m.extensions,nt=Nn;m.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(nt=n.toneMapping);let wt=Ft?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Nt={shaderID:tt,shaderType:m.type,shaderName:m.name,vertexShader:Ct,fragmentShader:Q,defines:m.defines,customVertexShaderID:dt,customFragmentShaderID:xt,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:W,batching:he,batchingColor:he&&R._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&R.instanceColor!==null,instancingMorph:Bt&&R.morphTexture!==null,outputColorSpace:Et===null?n.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:Gt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Pt,matcap:Qt,envMap:$t,envMapMode:$t&&k.mapping,envMapPMREM:Ft,envMapMaxLod:Ft?wt.length-1:null,envMapSize:Ft?wt[0].width:null,aoMap:be,lightMap:fe,bumpMap:ke,normalMap:re,displacementMap:Tn,emissiveMap:ve,normalMapObjectSpace:re&&m.normalMapType===du,normalMapTangentSpace:re&&m.normalMapType===ac,packedNormalMap:re&&m.normalMapType===ac&&Sg(m.normalMap.format),metalnessMap:je,roughnessMap:tn,anisotropy:en,anisotropyMap:It,clearcoat:B,clearcoatMap:T,clearcoatNormalMap:M,clearcoatRoughnessMap:F,diffuseRoughness:nn,diffuseRoughnessMap:et,dispersion:ne,retroreflection:ie,iridescence:ut,iridescenceMap:K,iridescenceThicknessMap:st,sheen:pe,sheenColorMap:ct,sheenRoughnessMap:q,specularMap:Z,specularColorMap:at,specularIntensityMap:D,transmission:Tt,transmissionMap:J,thicknessMap:Y,gradientMap:ot,opaque:m.transparent===!1&&m.blending===ps&&m.alphaToCoverage===!1,alphaMap:it,alphaTest:rt,alphaHash:St,combine:m.combine,mapUv:Pt&&A(m.map.channel),aoMapUv:be&&A(m.aoMap.channel),lightMapUv:fe&&A(m.lightMap.channel),bumpMapUv:ke&&A(m.bumpMap.channel),normalMapUv:re&&A(m.normalMap.channel),displacementMapUv:Tn&&A(m.displacementMap.channel),emissiveMapUv:ve&&A(m.emissiveMap.channel),metalnessMapUv:je&&A(m.metalnessMap.channel),roughnessMapUv:tn&&A(m.roughnessMap.channel),anisotropyMapUv:It&&A(m.anisotropyMap.channel),clearcoatMapUv:T&&A(m.clearcoatMap.channel),clearcoatNormalMapUv:M&&A(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&A(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&A(m.diffuseRoughnessMap.channel),iridescenceMapUv:K&&A(m.iridescenceMap.channel),iridescenceThicknessMapUv:st&&A(m.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&A(m.sheenColorMap.channel),sheenRoughnessMapUv:q&&A(m.sheenRoughnessMap.channel),specularMapUv:Z&&A(m.specularMap.channel),specularColorMapUv:at&&A(m.specularColorMap.channel),specularIntensityMapUv:D&&A(m.specularIntensityMap.channel),transmissionMapUv:J&&A(m.transmissionMap.channel),thicknessMapUv:Y&&A(m.thicknessMap.channel),alphaMapUv:it&&A(m.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(re||en),vertexNormals:!!I.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!I.attributes.uv&&(Pt||it),fog:!!H,useFog:m.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||I.attributes.normal===void 0&&re===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:At,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:yt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:N.filter(ft=>ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:nt,decodeVideoTexture:Pt&&m.map.isVideoTexture===!0&&Gt.getTransfer(m.map.colorSpace)===qt,decodeVideoTextureEmissive:ve&&m.emissiveMap.isVideoTexture===!0&&Gt.getTransfer(m.emissiveMap.colorSpace)===qt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Bn,flipSided:m.side===Oe,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Ot&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&m.extensions.multiDraw===!0||he)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function _(m){let S=[];if(m.shaderID?S.push(m.shaderID):(S.push(m.customVertexShaderID),S.push(m.customFragmentShaderID)),m.defines!==void 0)for(let C in m.defines)S.push(C),S.push(m.defines[C]);return m.isRawShaderMaterial===!1&&(d(S,m),p(S,m),S.push(n.outputColorSpace)),S.push(m.customProgramCacheKey),S.join()}function d(m,S){m.push(S.precision),m.push(S.outputColorSpace),m.push(S.envMapMode),m.push(S.envMapPMREM),m.push(S.envMapMaxLod),m.push(S.envMapSize),m.push(S.mapUv),m.push(S.alphaMapUv),m.push(S.lightMapUv),m.push(S.aoMapUv),m.push(S.bumpMapUv),m.push(S.normalMapUv),m.push(S.displacementMapUv),m.push(S.emissiveMapUv),m.push(S.metalnessMapUv),m.push(S.roughnessMapUv),m.push(S.anisotropyMapUv),m.push(S.clearcoatMapUv),m.push(S.clearcoatNormalMapUv),m.push(S.clearcoatRoughnessMapUv),m.push(S.diffuseRoughnessMapUv),m.push(S.iridescenceMapUv),m.push(S.iridescenceThicknessMapUv),m.push(S.sheenColorMapUv),m.push(S.sheenRoughnessMapUv),m.push(S.specularMapUv),m.push(S.specularColorMapUv),m.push(S.specularIntensityMapUv),m.push(S.transmissionMapUv),m.push(S.thicknessMapUv),m.push(S.combine),m.push(S.fogExp2),m.push(S.sizeAttenuation),m.push(S.morphTargetsCount),m.push(S.numSunLights),m.push(S.numDirLights),m.push(S.numPointLights),m.push(S.numSpotLights),m.push(S.numSpotLightMaps),m.push(S.numHemiLights),m.push(S.numRectAreaLights),m.push(S.numSunLightShadows),m.push(S.numDirLightShadows),m.push(S.numPointLightShadows),m.push(S.numSpotLightShadows),m.push(S.numSpotLightShadowsWithMaps),m.push(S.numLightProbes),m.push(S.numLightProbeGrids),m.push(S.shadowMapType),m.push(S.toneMapping),m.push(S.numClippingPlanes),m.push(S.numClipIntersection),m.push(S.depthPacking)}function p(m,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function x(m){let S=f[m.type],C;if(S){let P=Fn[S];C=Tu.clone(P.uniforms)}else C=m.uniforms;return C}function w(m,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new yg(n,S,m,s),c.push(C),h.set(S,C)),C}function y(m){if(--m.usedTimes===0){let S=c.indexOf(m);c[S]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function E(m){o.remove(m)}function v(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:x,acquireProgram:w,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:v}}function bg(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Eg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function qu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Qu(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f){let A=0;return f.isInstancedMesh&&(A+=2),f.isSkinnedMesh&&(A+=1),A}function o(f,A,g,_,d,p){let x=n[t];return x===void 0?(x={id:f.id,object:f,geometry:A,material:g,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:d,group:p},n[t]=x):(x.id=f.id,x.object=f,x.geometry=A,x.material=g,x.materialVariant=a(f),x.groupOrder=_,x.renderOrder=f.renderOrder,x.z=d,x.group=p),t++,x}function l(f,A,g,_,d,p,x){x.reversedDepth===!0&&(d=-d);let w=o(f,A,g,_,d,p);g.transmission>0?i.push(w):g.transparent===!0?s.push(w):e.push(w)}function c(f,A,g,_,d,p){let x=o(f,A,g,_,d,p);g.transmission>0?i.unshift(x):g.transparent===!0?s.unshift(x):e.unshift(x)}function h(f,A){e.length>1&&e.sort(f||Eg),i.length>1&&i.sort(A||qu),s.length>1&&s.sort(A||qu)}function u(){for(let f=t,A=n.length;f<A;f++){let g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Tg(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Qu,n.set(i,[a])):s>=r.length?(a=new Qu,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Pg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Vt};break;case"SpotLight":e={position:new O,direction:new O,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new O,halfWidth:new O,halfHeight:new O};break}return n[t.id]=e,e}}}function Cg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Dg=0;function Rg(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Ig(n){let t=new Pg,e=Cg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);let s=new O,r=new Jt,a=new Jt;function o(c){let h=0,u=0,f=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let A=0,g=0,_=0,d=0,p=0,x=0,w=0,y=0,E=0,v=0,m=0,S=0,C=0,P=0;c.sort(Rg);for(let N=0,H=c.length;N<H;N++){let I=c[N],G=I.color,X=I.intensity,k=I.distance,tt=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===On?tt=I.shadow.map.texture:tt=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=G.r*X,u+=G.g*X,f+=G.b*X;else if(I.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(I.sh.coefficients[W],X);P++}else if(I.isSunLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let $=I.shadow,j=e.get(I);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[g]=j,i.sunShadowMap[g]=tt;let yt=$.getViewportCount();for(let Ct=0;Ct<yt;Ct++)i.sunShadowMatrix[_+Ct]=$.getMatrix(Ct),i.sunShadowCascade[_+Ct]=$._cascadeData[Ct];_+=yt,g++}i.sun[A]=W,A++}else if(I.isDirectionalLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let $=I.shadow,j=e.get(I);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize=$.mapSize,i.directionalShadow[d]=j,i.directionalShadowMap[d]=tt,i.directionalShadowMatrix[d]=I.shadow.matrix,E++}i.directional[d]=W,d++}else if(I.isSpotLight){let W=t.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(G).multiplyScalar(X),W.distance=k,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,i.spot[x]=W;let $=I.shadow;if(I.map&&(i.spotLightMap[S]=I.map,S++,$.updateMatrices(I),I.castShadow&&C++),i.spotLightMatrix[x]=$.matrix,I.castShadow){let j=e.get(I);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize=$.mapSize,i.spotShadow[x]=j,i.spotShadowMap[x]=tt,m++}x++}else if(I.isRectAreaLight){let W=t.get(I);W.color.copy(G).multiplyScalar(X),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),i.rectArea[w]=W,w++}else if(I.isPointLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){let $=I.shadow,j=e.get(I);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize=$.mapSize,j.shadowCameraNear=$.camera.near,j.shadowCameraFar=$.camera.far,i.pointShadow[p]=j,i.pointShadowMap[p]=tt,i.pointShadowMatrix[p]=I.shadow.matrix,v++}i.point[p]=W,p++}else if(I.isHemisphereLight){let W=t.get(I);W.skyColor.copy(I.color).multiplyScalar(X),W.groundColor.copy(I.groundColor).multiplyScalar(X),i.hemi[y]=W,y++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pt.LTC_FLOAT_1,i.rectAreaLTC2=pt.LTC_FLOAT_2):(i.rectAreaLTC1=pt.LTC_HALF_1,i.rectAreaLTC2=pt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let R=i.hash;(R.sunLength!==A||R.directionalLength!==d||R.pointLength!==p||R.spotLength!==x||R.rectAreaLength!==w||R.hemiLength!==y||R.numSunShadows!==g||R.numDirectionalShadows!==E||R.numPointShadows!==v||R.numSpotShadows!==m||R.numSpotMaps!==S||R.numLightProbes!==P)&&(i.sun.length=A,i.directional.length=d,i.spot.length=x,i.rectArea.length=w,i.point.length=p,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=v,i.pointShadowMap.length=v,i.pointShadowMatrix.length=v,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+S-C,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=P,R.sunLength=A,R.directionalLength=d,R.pointLength=p,R.spotLength=x,R.rectAreaLength=w,R.hemiLength=y,R.numSunShadows=g,R.numDirectionalShadows=E,R.numPointShadows=v,R.numSpotShadows=m,R.numSpotMaps=S,R.numLightProbes=P,i.version=Dg++)}function l(c,h){let u=0,f=0,A=0,g=0,_=0,d=0,p=h.matrixWorldInverse;for(let x=0,w=c.length;x<w;x++){let y=c[x];if(y.isSunLight){let E=i.sun[u];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(p),u++}else if(y.isDirectionalLight){let E=i.directional[f];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),f++}else if(y.isSpotLight){let E=i.spot[g];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),g++}else if(y.isRectAreaLight){let E=i.rectArea[_];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(y.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let E=i.point[A];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),A++}else if(y.isHemisphereLight){let E=i.hemi[d];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(p),d++}}}return{setup:o,setupView:l,state:i}}function Zu(n){let t=new Ig(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Lg(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Zu(n),t.set(s,[o])):r>=a.length?(o=new Zu(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Bg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ng=`uniform sampler2D shadow_pass;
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
}`,Og=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Ug=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Ju=new Jt,lr=new O,vc=new O;function Fg(n,t,e){let i=new Di,s=new Wt,r=new Wt,a=new le,o=new ya,l=new Ma,c={},h=e.maxTextureSize,u={[pi]:Oe,[Oe]:pi,[Bn]:Bn},f=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:Bg,fragmentShader:Ng}),A=f.clone();A.defines.HORIZONTAL_PASS=1;let g=new Ne;g.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new He(g,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tr;let p=this.type;this.render=function(v,m,S){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||v.length===0)return;this.type===Vh&&(bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=tr);let C=n.getRenderTarget(),P=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Bi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let H=p!==this.type;H&&m.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(G=>G.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,G=v.length;I<G;I++){let X=v[I],k=X.shadow;if(k===void 0){bt("WebGLShadowMap:",X,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let tt=k.getFrameExtents();s.multiply(tt),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,k.mapSize.y=r.y));let W=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=W,k.map===null||H===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===fs){if(X.isPointLight){bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Be(s.x,s.y,{format:On,type:vn,minFilter:Te,magFilter:Te,generateMipmaps:!1}),k.map.texture.name=X.name+".shadowMap",k.map.depthTexture=new Jn(s.x,s.y,on),k.map.depthTexture.name=X.name+".shadowMapDepth",k.map.depthTexture.format=Qn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=we,k.map.depthTexture.magFilter=we}else X.isPointLight?(k.map=new hr(s.x),k.map.depthTexture=new Js(s.x,_n)):(k.map=new Be(s.x,s.y),k.map.depthTexture=new Jn(s.x,s.y,_n)),k.map.depthTexture.name=X.name+".shadowMap",k.map.depthTexture.format=Qn,this.type===tr?(k.map.depthTexture.compareFunction=W?lc:oc,k.map.depthTexture.minFilter=Te,k.map.depthTexture.magFilter=Te):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=we,k.map.depthTexture.magFilter=we);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let $=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();X.isPointLight!==!0&&k.updateMatrices(X,S);let j=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let yt=0;yt<$;yt++){let Ct=k.getCamera(yt);if(X.isPointLight){let Q=k.camera,dt=k.matrix,xt=X.distance||Q.far;xt!==Q.far&&(Q.far=xt,Q.updateProjectionMatrix()),lr.setFromMatrixPosition(X.matrixWorld),Q.position.copy(lr),vc.copy(Q.position),vc.add(Og[yt]),Q.up.copy(Ug[yt]),Q.lookAt(vc),Q.updateMatrixWorld(),dt.makeTranslation(-lr.x,-lr.y,-lr.z),Ju.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Ju,Q.coordinateSystem,Q.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,yt),n.clear();else{yt===0&&(n.setRenderTarget(k.map),n.clear());let Q=k.getViewport(yt);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),N.viewport(a)}i=k.getFrustum(yt),y(m,S,Ct,X,j,this.type)}k.isPointLightShadow!==!0&&this.type===fs&&x(k,S),k.needsUpdate=!1}p=this.type,d.needsUpdate=!1,n.setRenderTarget(C,P,R)};function x(v,m){let S=t.update(_);f.defines.VSM_SAMPLES!==v.blurSamples&&(f.defines.VSM_SAMPLES=v.blurSamples,A.defines.VSM_SAMPLES=v.blurSamples,f.needsUpdate=!0,A.needsUpdate=!0),v.mapPass===null?v.mapPass=new Be(s.x,s.y,{format:On,type:vn}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),f.uniforms.shadow_pass.value=v.map.depthTexture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(m,null,S,f,_,null),A.uniforms.shadow_pass.value=v.mapPass.texture,A.uniforms.resolution.value.set(v.map.width,v.map.height),A.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(m,null,S,A,_,null)}function w(v,m,S,C){let P=null,R=S.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(R!==void 0)P=R;else if(P=S.isPointLight===!0?l:o,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let N=P.uuid,H=m.uuid,I=c[N];I===void 0&&(I={},c[N]=I);let G=I[H];G===void 0&&(G=P.clone(),I[H]=G,m.addEventListener("dispose",E)),P=G}if(P.visible=m.visible,P.wireframe=m.wireframe,C===fs?P.side=m.shadowSide!==null?m.shadowSide:m.side:P.side=m.shadowSide!==null?m.shadowSide:u[m.side],P.alphaMap=m.alphaMap,P.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,P.map=m.map,P.clipShadows=m.clipShadows,P.clippingPlanes=m.clippingPlanes,P.clipIntersection=m.clipIntersection,P.displacementMap=m.displacementMap,P.displacementScale=m.displacementScale,P.displacementBias=m.displacementBias,P.wireframeLinewidth=m.wireframeLinewidth,P.linewidth=m.linewidth,S.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let N=n.properties.get(P);N.light=S}return P}function y(v,m,S,C,P,R){if(v.visible===!1)return;if(v.layers.test(P)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&R===fs)&&(!v.frustumCulled||v.intersectsFrustum(i))){v.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,v.matrixWorld);let I=t.update(v),G=v.material;if(Array.isArray(G)){let X=I.groups;for(let k=0,tt=X.length;k<tt;k++){let W=X[k],$=G[W.materialIndex];if($&&$.visible){let j=w(v,$,C,R);v.onBeforeShadow(n,v,m,S,I,j,W),n.renderBufferDirect(S,null,I,j,v,W),v.onAfterShadow(n,v,m,S,I,j,W)}}}else if(G.visible){let X=w(v,G,C,R);v.onBeforeShadow(n,v,m,S,I,X,null),n.renderBufferDirect(S,null,I,X,v,null),v.onAfterShadow(n,v,m,S,I,X,null)}}let H=v.children;for(let I=0,G=H.length;I<G;I++)y(H[I],m,S,C,P,R)}function E(v){v.target.removeEventListener("dispose",E);for(let S in c){let C=c[S],P=v.target.uuid;P in C&&(C[P].dispose(),delete C[P])}}}function zg(n,t){function e(){let D=!1,J=new le,Y=null,ot=new le(0,0,0,0);return{setMask:function(it){Y!==it&&!D&&(n.colorMask(it,it,it,it),Y=it)},setLocked:function(it){D=it},setClear:function(it,rt,St,Ot,nt){nt===!0&&(it*=Ot,rt*=Ot,St*=Ot),J.set(it,rt,St,Ot),ot.equals(J)===!1&&(n.clearColor(it,rt,St,Ot),ot.copy(J))},reset:function(){D=!1,Y=null,ot.set(-1,0,0,0)}}}function i(){let D=!1,J=!1,Y=null,ot=null,it=null;return{setReversed:function(rt){if(J!==rt){let St=t.get("EXT_clip_control");rt?St.clipControlEXT(St.LOWER_LEFT_EXT,St.ZERO_TO_ONE_EXT):St.clipControlEXT(St.LOWER_LEFT_EXT,St.NEGATIVE_ONE_TO_ONE_EXT),J=rt;let Ot=it;it=null,this.setClear(Ot)}},getReversed:function(){return J},setTest:function(rt){rt?At(n.DEPTH_TEST):Bt(n.DEPTH_TEST)},setMask:function(rt){Y!==rt&&!D&&(n.depthMask(rt),Y=rt)},setFunc:function(rt){if(J&&(rt=Su[rt]),ot!==rt){switch(rt){case ea:n.depthFunc(n.NEVER);break;case na:n.depthFunc(n.ALWAYS);break;case ia:n.depthFunc(n.LESS);break;case as:n.depthFunc(n.LEQUAL);break;case sa:n.depthFunc(n.EQUAL);break;case ra:n.depthFunc(n.GEQUAL);break;case aa:n.depthFunc(n.GREATER);break;case oa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ot=rt}},setLocked:function(rt){D=rt},setClear:function(rt){it!==rt&&(it=rt,J&&(rt=1-rt),n.clearDepth(rt))},reset:function(){D=!1,Y=null,ot=null,it=null,J=!1}}}function s(){let D=!1,J=null,Y=null,ot=null,it=null,rt=null,St=null,Ot=null,nt=null;return{setTest:function(wt){D||(wt?At(n.STENCIL_TEST):Bt(n.STENCIL_TEST))},setMask:function(wt){J!==wt&&!D&&(n.stencilMask(wt),J=wt)},setFunc:function(wt,Nt,ft){(Y!==wt||ot!==Nt||it!==ft)&&(n.stencilFunc(wt,Nt,ft),Y=wt,ot=Nt,it=ft)},setOp:function(wt,Nt,ft){(rt!==wt||St!==Nt||Ot!==ft)&&(n.stencilOp(wt,Nt,ft),rt=wt,St=Nt,Ot=ft)},setLocked:function(wt){D=wt},setClear:function(wt){nt!==wt&&(n.clearStencil(wt),nt=wt)},reset:function(){D=!1,J=null,Y=null,ot=null,it=null,rt=null,St=null,Ot=null,nt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},u={},f={},A=new WeakMap,g=[],_=null,d=!1,p=null,x=null,w=null,y=null,E=null,v=null,m=null,S=new Vt(0,0,0),C=0,P=!1,R=null,N=null,H=null,I=null,G=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,tt=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=tt>=1):W.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=tt>=2);let $=null,j={},yt=n.getParameter(n.SCISSOR_BOX),Ct=n.getParameter(n.VIEWPORT),Q=new le().fromArray(yt),dt=new le().fromArray(Ct);function xt(D,J,Y,ot){let it=new Uint8Array(4),rt=n.createTexture();n.bindTexture(D,rt),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let St=0;St<Y;St++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(J,0,n.RGBA,1,1,ot,0,n.RGBA,n.UNSIGNED_BYTE,it):n.texImage2D(J+St,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,it);return rt}let Et={};Et[n.TEXTURE_2D]=xt(n.TEXTURE_2D,n.TEXTURE_2D,1),Et[n.TEXTURE_CUBE_MAP]=xt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[n.TEXTURE_2D_ARRAY]=xt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Et[n.TEXTURE_3D]=xt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),At(n.DEPTH_TEST),a.setFunc(as),ke(!1),re(zl),At(n.CULL_FACE),be(Bi);function At(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function Bt(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function he(D,J){return f[D]!==J?(n.bindFramebuffer(D,J),f[D]=J,D===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=J),D===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=J),!0):!1}function Pt(D,J){let Y=g,ot=!1;if(D){Y=A.get(J),Y===void 0&&(Y=[],A.set(J,Y));let it=D.textures;if(Y.length!==it.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let rt=0,St=it.length;rt<St;rt++)Y[rt]=n.COLOR_ATTACHMENT0+rt;Y.length=it.length,ot=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,ot=!0);ot&&n.drawBuffers(Y)}function Qt(D){return _!==D?(n.useProgram(D),_=D,!0):!1}let $t={[Ni]:n.FUNC_ADD,[Xh]:n.FUNC_SUBTRACT,[Yh]:n.FUNC_REVERSE_SUBTRACT};$t[qh]=n.MIN,$t[Qh]=n.MAX;let Ft={[Zh]:n.ZERO,[Jh]:n.ONE,[$h]:n.SRC_COLOR,[Vl]:n.SRC_ALPHA,[iu]:n.SRC_ALPHA_SATURATE,[eu]:n.DST_COLOR,[jh]:n.DST_ALPHA,[Kh]:n.ONE_MINUS_SRC_COLOR,[Wl]:n.ONE_MINUS_SRC_ALPHA,[nu]:n.ONE_MINUS_DST_COLOR,[tu]:n.ONE_MINUS_DST_ALPHA,[su]:n.CONSTANT_COLOR,[ru]:n.ONE_MINUS_CONSTANT_COLOR,[au]:n.CONSTANT_ALPHA,[ou]:n.ONE_MINUS_CONSTANT_ALPHA};function be(D,J,Y,ot,it,rt,St,Ot,nt,wt){if(D===Bi){d===!0&&(Bt(n.BLEND),d=!1);return}if(d===!1&&(At(n.BLEND),d=!0),D!==Wh){if(D!==p||wt!==P){if((x!==Ni||E!==Ni)&&(n.blendEquation(n.FUNC_ADD),x=Ni,E=Ni),wt)switch(D){case ps:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case kl:n.blendFunc(n.ONE,n.ONE);break;case Gl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Hl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Dt("WebGLState: Invalid blending: ",D);break}else switch(D){case ps:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case kl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Gl:Dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hl:Dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Dt("WebGLState: Invalid blending: ",D);break}w=null,y=null,v=null,m=null,S.set(0,0,0),C=0,p=D,P=wt}return}it=it||J,rt=rt||Y,St=St||ot,(J!==x||it!==E)&&(n.blendEquationSeparate($t[J],$t[it]),x=J,E=it),(Y!==w||ot!==y||rt!==v||St!==m)&&(n.blendFuncSeparate(Ft[Y],Ft[ot],Ft[rt],Ft[St]),w=Y,y=ot,v=rt,m=St),(Ot.equals(S)===!1||nt!==C)&&(n.blendColor(Ot.r,Ot.g,Ot.b,nt),S.copy(Ot),C=nt),p=D,P=!1}function fe(D,J){D.side===Bn?Bt(n.CULL_FACE):At(n.CULL_FACE);let Y=D.side===Oe;J&&(Y=!Y),ke(Y),D.blending===ps&&D.transparent===!1?be(Bi):be(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let ot=D.stencilWrite;o.setTest(ot),ot&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ve(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?At(n.SAMPLE_ALPHA_TO_COVERAGE):Bt(n.SAMPLE_ALPHA_TO_COVERAGE)}function ke(D){R!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),R=D)}function re(D){D!==Gh?(At(n.CULL_FACE),D!==N&&(D===zl?n.cullFace(n.BACK):D===Hh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Bt(n.CULL_FACE),N=D}function Tn(D){D!==H&&(k&&n.lineWidth(D),H=D)}function ve(D,J,Y){D?(At(n.POLYGON_OFFSET_FILL),(I!==J||G!==Y)&&(I=J,G=Y,a.getReversed()&&(J=-J,Y=-Y),n.polygonOffset(J,Y))):Bt(n.POLYGON_OFFSET_FILL)}function je(D){D?At(n.SCISSOR_TEST):Bt(n.SCISSOR_TEST)}function tn(D){D===void 0&&(D=n.TEXTURE0+X-1),$!==D&&(n.activeTexture(D),$=D)}function en(D,J,Y){Y===void 0&&($===null?Y=n.TEXTURE0+X-1:Y=$);let ot=j[Y];ot===void 0&&(ot={type:void 0,texture:void 0},j[Y]=ot),(ot.type!==D||ot.texture!==J)&&($!==Y&&(n.activeTexture(Y),$=Y),n.bindTexture(D,J||Et[D]),ot.type=D,ot.texture=J)}function B(){let D=j[$];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function nn(){try{n.compressedTexImage2D(...arguments)}catch(D){Dt("WebGLState:",D)}}function ne(){try{n.compressedTexImage3D(...arguments)}catch(D){Dt("WebGLState:",D)}}function ie(){try{n.texSubImage2D(...arguments)}catch(D){Dt("WebGLState:",D)}}function ut(){try{n.texSubImage3D(...arguments)}catch(D){Dt("WebGLState:",D)}}function pe(){try{n.compressedTexSubImage2D(...arguments)}catch(D){Dt("WebGLState:",D)}}function Tt(){try{n.compressedTexSubImage3D(...arguments)}catch(D){Dt("WebGLState:",D)}}function It(){try{n.texStorage2D(...arguments)}catch(D){Dt("WebGLState:",D)}}function T(){try{n.texStorage3D(...arguments)}catch(D){Dt("WebGLState:",D)}}function M(){try{n.texImage2D(...arguments)}catch(D){Dt("WebGLState:",D)}}function F(){try{n.texImage3D(...arguments)}catch(D){Dt("WebGLState:",D)}}function et(D){return u[D]!==void 0?u[D]:n.getParameter(D)}function K(D,J){u[D]!==J&&(n.pixelStorei(D,J),u[D]=J)}function st(D){Q.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),Q.copy(D))}function ct(D){dt.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),dt.copy(D))}function q(D,J){let Y=c.get(J);Y===void 0&&(Y=new WeakMap,c.set(J,Y));let ot=Y.get(D);ot===void 0&&(ot=n.getUniformBlockIndex(J,D.name),n.uniformBlockBinding(J,ot,ot),Y.set(D,ot))}function Z(D,J,Y){let it=c.get(J).get(D);l[it]!==Y&&(n.bindBufferBase(n.UNIFORM_BUFFER,it,Y),l[it]=Y)}function at(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},$=null,j={},f={},l={},A=new WeakMap,g=[],_=null,d=!1,p=null,x=null,w=null,y=null,E=null,v=null,m=null,S=new Vt(0,0,0),C=0,P=!1,R=null,N=null,H=null,I=null,G=null,Q.set(0,0,n.canvas.width,n.canvas.height),dt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:At,disable:Bt,bindFramebuffer:he,drawBuffers:Pt,useProgram:Qt,setBlending:be,setMaterial:fe,setFlipSided:ke,setCullFace:re,setLineWidth:Tn,setPolygonOffset:ve,setScissorTest:je,activeTexture:tn,bindTexture:en,unbindTexture:B,compressedTexImage2D:nn,compressedTexImage3D:ne,texImage2D:M,texImage3D:F,pixelStorei:K,getParameter:et,updateUBOMapping:q,uniformBlockBinding:Z,texStorage2D:It,texStorage3D:T,texSubImage2D:ie,texSubImage3D:ut,compressedTexSubImage2D:pe,compressedTexSubImage3D:Tt,scissor:st,viewport:ct,reset:at}}function kg(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Wt,h=new WeakMap,u=new Set,f,A=new WeakMap,g=new Set,_=new FinalizationRegistry(T=>g.delete(T)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(T,M){return d?new OffscreenCanvas(T,M):Hs("canvas")}function x(T,M,F){let et=1,K=It(T);if((K.width>F||K.height>F)&&(et=F/Math.max(K.width,K.height)),et<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let st=Math.floor(et*K.width),ct=Math.floor(et*K.height);f===void 0&&(f=p(st,ct));let q=M?p(st,ct):f;return q.width=st,q.height=ct,q.getContext("2d").drawImage(T,0,0,st,ct),bt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+st+"x"+ct+")."),q}else return"data"in T&&bt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),T;return T}function w(T){return T.generateMipmaps}function y(T){n.generateMipmap(T)}function E(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(T,M,F,et,K,st=!1){if(T!==null){if(n[T]!==void 0)return n[T];bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ct;et&&(ct=t.get("EXT_texture_norm16"),ct||bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=M;if(M===n.RED&&(F===n.FLOAT&&(q=n.R32F),F===n.HALF_FLOAT&&(q=n.R16F),F===n.UNSIGNED_BYTE&&(q=n.R8),F===n.UNSIGNED_SHORT&&ct&&(q=ct.R16_EXT),F===n.SHORT&&ct&&(q=ct.R16_SNORM_EXT)),M===n.RED_INTEGER&&(F===n.UNSIGNED_BYTE&&(q=n.R8UI),F===n.UNSIGNED_SHORT&&(q=n.R16UI),F===n.UNSIGNED_INT&&(q=n.R32UI),F===n.BYTE&&(q=n.R8I),F===n.SHORT&&(q=n.R16I),F===n.INT&&(q=n.R32I)),M===n.RG&&(F===n.FLOAT&&(q=n.RG32F),F===n.HALF_FLOAT&&(q=n.RG16F),F===n.UNSIGNED_BYTE&&(q=n.RG8),F===n.UNSIGNED_SHORT&&ct&&(q=ct.RG16_EXT),F===n.SHORT&&ct&&(q=ct.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(F===n.UNSIGNED_BYTE&&(q=n.RG8UI),F===n.UNSIGNED_SHORT&&(q=n.RG16UI),F===n.UNSIGNED_INT&&(q=n.RG32UI),F===n.BYTE&&(q=n.RG8I),F===n.SHORT&&(q=n.RG16I),F===n.INT&&(q=n.RG32I)),M===n.RGB_INTEGER&&(F===n.UNSIGNED_BYTE&&(q=n.RGB8UI),F===n.UNSIGNED_SHORT&&(q=n.RGB16UI),F===n.UNSIGNED_INT&&(q=n.RGB32UI),F===n.BYTE&&(q=n.RGB8I),F===n.SHORT&&(q=n.RGB16I),F===n.INT&&(q=n.RGB32I)),M===n.RGBA_INTEGER&&(F===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),F===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),F===n.UNSIGNED_INT&&(q=n.RGBA32UI),F===n.BYTE&&(q=n.RGBA8I),F===n.SHORT&&(q=n.RGBA16I),F===n.INT&&(q=n.RGBA32I)),M===n.RGB&&(F===n.UNSIGNED_SHORT&&ct&&(q=ct.RGB16_EXT),F===n.SHORT&&ct&&(q=ct.RGB16_SNORM_EXT),F===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),F===n.UNSIGNED_INT_10F_11F_11F_REV&&(q=n.R11F_G11F_B10F)),M===n.RGBA){let Z=st?ks:Gt.getTransfer(K);F===n.FLOAT&&(q=n.RGBA32F),F===n.HALF_FLOAT&&(q=n.RGBA16F),F===n.UNSIGNED_BYTE&&(q=Z===qt?n.SRGB8_ALPHA8:n.RGBA8),F===n.UNSIGNED_SHORT&&ct&&(q=ct.RGBA16_EXT),F===n.SHORT&&ct&&(q=ct.RGBA16_SNORM_EXT),F===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),F===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function m(T,M){let F;return T?M===null||M===_n||M===Ui?F=n.DEPTH24_STENCIL8:M===on?F=n.DEPTH32F_STENCIL8:M===ms&&(F=n.DEPTH24_STENCIL8,bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===_n||M===Ui?F=n.DEPTH_COMPONENT24:M===on?F=n.DEPTH_COMPONENT32F:M===ms&&(F=n.DEPTH_COMPONENT16),F}function S(T,M){return w(T)===!0||T.isFramebufferTexture&&T.minFilter!==we&&T.minFilter!==Te?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function C(T){let M=new WeakRef(T);i.get(T).__ref=M,g.add(M),_.register(T,M,M)}function P(T){let M=i.get(T).__ref;M!==void 0&&(g.delete(M),_.unregister(M))}function R(T){H(T.target)}function N(T){I(T.target)}function H(T){T.removeEventListener("dispose",R),P(T),X(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&u.delete(T)}function I(T){T.removeEventListener("dispose",N),P(T),tt(T)}function G(){for(let T of g){let M=T.deref();M!==void 0&&(M.isRenderTarget===!0?I(M):H(M))}g.clear(),u.clear()}function X(T){let M=i.get(T);if(M.__webglInit===void 0)return;let F=T.source,et=A.get(F);if(et){let K=et[M.__cacheKey];K.usedTimes--,K.usedTimes===0&&k(T),Object.keys(et).length===0&&A.delete(F)}i.remove(T)}function k(T){let M=i.get(T);n.deleteTexture(M.__webglTexture);let F=T.source,et=A.get(F);delete et[M.__cacheKey],a.memory.textures--}function tt(T){let M=i.get(T);M.__depthDisposeCallback&&M.__depthDisposeCallback();let F=T.depthTexture;if(F&&F.renderTarget===T&&H(F),T.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(M.__webglFramebuffer[K]))for(let st=0;st<M.__webglFramebuffer[K].length;st++)n.deleteFramebuffer(M.__webglFramebuffer[K][st]);else n.deleteFramebuffer(M.__webglFramebuffer[K]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[K])}else{if(Array.isArray(M.__webglFramebuffer))for(let K=0;K<M.__webglFramebuffer.length;K++)n.deleteFramebuffer(M.__webglFramebuffer[K]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let K=0;K<M.__webglColorRenderbuffer.length;K++)M.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[K]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let et=T.textures;for(let K=0,st=et.length;K<st;K++){let ct=i.get(et[K]);ct.__webglTexture&&(n.deleteTexture(ct.__webglTexture),a.memory.textures--),i.remove(et[K])}i.remove(T)}let W=0;function $(){W=0}function j(){return W}function yt(T){W=T}function Ct(){let T=W;return T>=s.maxTextures&&bt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,T}function Q(T){let M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.mipmapsAutoUpdate),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function dt(T,M){let F=i.get(T);if(T.isVideoTexture&&pe(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&F.__version!==T.version){let et=T.image;if(et===null)bt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)bt("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(F,T,M);return}}else T.isExternalTexture&&(F.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,F.__webglTexture,n.TEXTURE0+M)}function xt(T,M){let F=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){fe(F,T,M);return}else T.isExternalTexture&&(F.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,F.__webglTexture,n.TEXTURE0+M)}function Et(T,M){let F=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){fe(F,T,M);return}e.bindTexture(n.TEXTURE_3D,F.__webglTexture,n.TEXTURE0+M)}function At(T,M){let F=i.get(T);if(T.version>0&&F.__version!==T.version){ke(F,T,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+M)}let Bt={[Pi]:n.REPEAT,[Cn]:n.CLAMP_TO_EDGE,[la]:n.MIRRORED_REPEAT},he={[we]:n.NEAREST,[hu]:n.NEAREST_MIPMAP_NEAREST,[er]:n.NEAREST_MIPMAP_LINEAR,[Te]:n.LINEAR,[Ua]:n.LINEAR_MIPMAP_NEAREST,[xn]:n.LINEAR_MIPMAP_LINEAR},Pt={[pu]:n.NEVER,[cc]:n.ALWAYS,[Au]:n.LESS,[oc]:n.LEQUAL,[mu]:n.EQUAL,[lc]:n.GEQUAL,[gu]:n.GREATER,[xu]:n.NOTEQUAL};function Qt(T,M){if(M.type===on&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Te||M.magFilter===Ua||M.magFilter===er||M.magFilter===xn||M.minFilter===Te||M.minFilter===Ua||M.minFilter===er||M.minFilter===xn)&&bt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,Bt[M.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,Bt[M.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,Bt[M.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,he[M.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,he[M.minFilter]),M.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,Pt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===we||M.minFilter!==er&&M.minFilter!==xn||M.type===on&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");n.texParameterf(T,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function $t(T,M){let F=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",R),C(M));let et=M.source,K=A.get(et);K===void 0&&(K={},A.set(et,K));let st=Q(M);if(st!==T.__cacheKey){K[st]===void 0&&(K[st]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,F=!0),K[st].usedTimes++;let ct=K[T.__cacheKey];ct!==void 0&&(K[T.__cacheKey].usedTimes--,ct.usedTimes===0&&k(M)),T.__cacheKey=st,T.__webglTexture=K[st].texture}return F}function Ft(T,M,F){return Math.floor(Math.floor(T/F)/M)}function be(T,M,F,et){let st=T.updateRanges;if(st.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,F,et,M.data);else{st.sort((D,J)=>D.start-J.start);let ct=0;for(let D=1;D<st.length;D++){let J=st[ct],Y=st[D],ot=J.start+J.count,it=Ft(Y.start,M.width,4),rt=Ft(J.start,M.width,4);Y.start<=ot+1&&it===rt&&Ft(Y.start+Y.count-1,M.width,4)===it?J.count=Math.max(J.count,Y.start+Y.count-J.start):(++ct,st[ct]=Y)}st.length=ct+1;let q=e.getParameter(n.UNPACK_ROW_LENGTH),Z=e.getParameter(n.UNPACK_SKIP_PIXELS),at=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let D=0,J=st.length;D<J;D++){let Y=st[D],ot=Math.floor(Y.start/4),it=Math.ceil(Y.count/4),rt=ot%M.width,St=Math.floor(ot/M.width),Ot=it,nt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(n.UNPACK_SKIP_ROWS,St),e.texSubImage2D(n.TEXTURE_2D,0,rt,St,Ot,nt,F,et,M.data)}T.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,q),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(n.UNPACK_SKIP_ROWS,at)}}function fe(T,M,F){let et=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(et=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(et=n.TEXTURE_3D);let K=$t(T,M),st=M.source;e.bindTexture(et,T.__webglTexture,n.TEXTURE0+F);let ct=i.get(st);if(st.version!==ct.__version||K===!0){if(e.activeTexture(n.TEXTURE0+F),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let nt=Gt.getPrimaries(Gt.workingColorSpace),wt=M.colorSpace===Kn?null:Gt.getPrimaries(M.colorSpace),Nt=M.colorSpace===Kn||nt===wt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let Z=x(M.image,!1,s.maxTextureSize);Z=Tt(M,Z);let at=r.convert(M.format,M.colorSpace),D=r.convert(M.type),J=v(M.internalFormat,at,D,M.normalized,M.colorSpace,M.isVideoTexture);Qt(et,M);let Y,ot=M.mipmaps,it=M.isVideoTexture!==!0,rt=ct.__version===void 0||K===!0,St=st.dataReady,Ot=S(M,Z);if(M.isDepthTexture)J=m(M.format===$n,M.type),rt&&(it?e.texStorage2D(n.TEXTURE_2D,1,J,Z.width,Z.height):e.texImage2D(n.TEXTURE_2D,0,J,Z.width,Z.height,0,at,D,null));else if(M.isDataTexture)if(ot.length>0){it&&rt&&e.texStorage2D(n.TEXTURE_2D,Ot,J,ot[0].width,ot[0].height);for(let nt=0,wt=ot.length;nt<wt;nt++)Y=ot[nt],it?St&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,Y.width,Y.height,at,D,Y.data):e.texImage2D(n.TEXTURE_2D,nt,J,Y.width,Y.height,0,at,D,Y.data);M.generateMipmaps=!1}else it?(rt&&e.texStorage2D(n.TEXTURE_2D,Ot,J,Z.width,Z.height),St&&be(M,Z,at,D)):e.texImage2D(n.TEXTURE_2D,0,J,Z.width,Z.height,0,at,D,Z.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){it&&rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ot,J,ot[0].width,ot[0].height,Z.depth);for(let nt=0,wt=ot.length;nt<wt;nt++)if(Y=ot[nt],M.format!==yn)if(at!==null)if(it){if(St)if(M.layerUpdates.size>0){let Nt=xc(Y.width,Y.height,M.format,M.type);for(let ft of M.layerUpdates){let Zt=Y.data.subarray(ft*Nt/Y.data.BYTES_PER_ELEMENT,(ft+1)*Nt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,ft,Y.width,Y.height,1,at,Zt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,Y.width,Y.height,Z.depth,at,Y.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,nt,J,Y.width,Y.height,Z.depth,0,Y.data,0,0);else bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?St&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,Y.width,Y.height,Z.depth,at,D,Y.data):e.texImage3D(n.TEXTURE_2D_ARRAY,nt,J,Y.width,Y.height,Z.depth,0,at,D,Y.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{it&&rt&&e.texStorage2D(n.TEXTURE_2D,Ot,J,ot[0].width,ot[0].height);for(let nt=0,wt=ot.length;nt<wt;nt++)Y=ot[nt],M.format!==yn?at!==null?it?St&&e.compressedTexSubImage2D(n.TEXTURE_2D,nt,0,0,Y.width,Y.height,at,Y.data):e.compressedTexImage2D(n.TEXTURE_2D,nt,J,Y.width,Y.height,0,Y.data):bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?St&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,Y.width,Y.height,at,D,Y.data):e.texImage2D(n.TEXTURE_2D,nt,J,Y.width,Y.height,0,at,D,Y.data)}else if(M.isDataArrayTexture)if(it){if(rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ot,J,Z.width,Z.height,Z.depth),St)if(M.layerUpdates.size>0){let nt=xc(Z.width,Z.height,M.format,M.type);for(let wt of M.layerUpdates){let Nt=Z.data.subarray(wt*nt/Z.data.BYTES_PER_ELEMENT,(wt+1)*nt/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,wt,Z.width,Z.height,1,at,D,Nt)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,at,D,Z.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,J,Z.width,Z.height,Z.depth,0,at,D,Z.data);else if(M.isData3DTexture)it?(rt&&e.texStorage3D(n.TEXTURE_3D,Ot,J,Z.width,Z.height,Z.depth),St&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,at,D,Z.data)):e.texImage3D(n.TEXTURE_3D,0,J,Z.width,Z.height,Z.depth,0,at,D,Z.data);else if(M.isFramebufferTexture){if(rt)if(it)e.texStorage2D(n.TEXTURE_2D,Ot,J,Z.width,Z.height);else{let nt=Z.width,wt=Z.height;for(let Nt=0;Nt<Ot;Nt++)e.texImage2D(n.TEXTURE_2D,Nt,J,nt,wt,0,at,D,null),nt>>=1,wt>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in n){let nt=n.canvas;if(nt.hasAttribute("layoutsubtree")||nt.setAttribute("layoutsubtree","true"),Z.parentNode!==nt){nt.appendChild(Z),u.add(M),nt.onpaint=wt=>{let Nt=wt.changedElements;for(let ft of u)Nt.includes(ft.image)&&(ft.needsUpdate=!0)},nt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Z);else{let Nt=n.RGBA,ft=n.RGBA,Zt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Nt,ft,Zt,Z)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ot.length>0){if(it&&rt){let nt=It(ot[0]);e.texStorage2D(n.TEXTURE_2D,Ot,J,nt.width,nt.height)}for(let nt=0,wt=ot.length;nt<wt;nt++)Y=ot[nt],it?St&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,at,D,Y):e.texImage2D(n.TEXTURE_2D,nt,J,at,D,Y);M.generateMipmaps=!1}else if(it){if(rt){let nt=It(Z);e.texStorage2D(n.TEXTURE_2D,Ot,J,nt.width,nt.height)}St&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,at,D,Z)}else e.texImage2D(n.TEXTURE_2D,0,J,at,D,Z);w(M)&&M.mipmapsAutoUpdate===!0&&y(et),ct.__version=st.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function ke(T,M,F){if(M.image.length!==6)return;let et=$t(T,M),K=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+F);let st=i.get(K);if(K.version!==st.__version||et===!0){e.activeTexture(n.TEXTURE0+F);let ct=Gt.getPrimaries(Gt.workingColorSpace),q=M.colorSpace===Kn?null:Gt.getPrimaries(M.colorSpace),Z=M.colorSpace===Kn||ct===q?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let at=M.isCompressedTexture||M.image[0].isCompressedTexture,D=M.image[0]&&M.image[0].isDataTexture,J=[];for(let ft=0;ft<6;ft++)!at&&!D?J[ft]=x(M.image[ft],!0,s.maxCubemapSize):J[ft]=D?M.image[ft].image:M.image[ft],J[ft]=Tt(M,J[ft]);let Y=J[0],ot=r.convert(M.format,M.colorSpace),it=r.convert(M.type),rt=v(M.internalFormat,ot,it,M.normalized,M.colorSpace),St=M.isVideoTexture!==!0,Ot=st.__version===void 0||et===!0,nt=K.dataReady,wt=S(M,Y);Qt(n.TEXTURE_CUBE_MAP,M);let Nt;if(M.isDepthTexture){if(rt=m(M.format===$n,M.type),Ot)if(St)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,rt,Y.width,Y.height);else for(let ft=0;ft<6;ft++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,rt,Y.width,Y.height,0,ot,it,null)}else if(at){St&&Ot&&e.texStorage2D(n.TEXTURE_CUBE_MAP,wt,rt,Y.width,Y.height);for(let ft=0;ft<6;ft++){Nt=J[ft].mipmaps;for(let Zt=0;Zt<Nt.length;Zt++){let ye=Nt[Zt];M.format!==yn?ot!==null?St?nt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Zt,0,0,ye.width,ye.height,ot,ye.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Zt,rt,ye.width,ye.height,0,ye.data):bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Zt,0,0,ye.width,ye.height,ot,it,ye.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Zt,rt,ye.width,ye.height,0,ot,it,ye.data)}}}else{if(Nt=M.mipmaps,St&&Ot){Nt.length>0&&wt++;let ft=It(J[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,wt,rt,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(D){St?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,J[ft].width,J[ft].height,ot,it,J[ft].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,rt,J[ft].width,J[ft].height,0,ot,it,J[ft].data);for(let Zt=0;Zt<Nt.length;Zt++){let ii=Nt[Zt].image[ft].image;St?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Zt+1,0,0,ii.width,ii.height,ot,it,ii.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Zt+1,rt,ii.width,ii.height,0,ot,it,ii.data)}}else{St?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,ot,it,J[ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,rt,ot,it,J[ft]);for(let Zt=0;Zt<Nt.length;Zt++){let ye=Nt[Zt];St?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Zt+1,0,0,ot,it,ye.image[ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Zt+1,rt,ot,it,ye.image[ft])}}}w(M)&&M.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),st.__version=K.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function re(T,M,F,et,K,st){let ct=r.convert(F.format,F.colorSpace),q=r.convert(F.type),Z=v(F.internalFormat,ct,q,F.normalized,F.colorSpace),at=i.get(M),D=i.get(F);if(D.__renderTarget=M,!at.__hasExternalTextures){let J=Math.max(1,M.width>>st),Y=Math.max(1,M.height>>st);K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?e.texImage3D(K,st,Z,J,Y,M.depth,0,ct,q,null):e.texImage2D(K,st,Z,J,Y,0,ct,q,null)}e.bindFramebuffer(n.FRAMEBUFFER,T),ut(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,et,K,D.__webglTexture,0,ie(M)):(K===n.TEXTURE_2D||K>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,et,K,D.__webglTexture,st),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Tn(T,M,F){if(n.bindRenderbuffer(n.RENDERBUFFER,T),M.depthBuffer){let et=M.depthTexture,K=et&&et.isDepthTexture?et.type:null,st=m(M.stencilBuffer,K),ct=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ut(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ie(M),st,M.width,M.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,ie(M),st,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,st,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,T)}else{let et=M.textures;for(let K=0;K<et.length;K++){let st=et[K],ct=r.convert(st.format,st.colorSpace),q=r.convert(st.type),Z=v(st.internalFormat,ct,q,st.normalized,st.colorSpace);ut(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ie(M),Z,M.width,M.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,ie(M),Z,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Z,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ve(T,M,F){let et=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=i.get(M.depthTexture);K.__renderTarget=M;let st=et?M.depthTexture.image[0]:M.depthTexture.image;(!K.__webglTexture||st.width!==M.width||st.height!==M.height)&&(st.width=M.width,st.height=M.height,M.depthTexture.needsUpdate=!0),et?At(M.depthTexture,0):dt(M.depthTexture,0);let ct=K.__webglTexture,q=ie(M),Z=et?n.TEXTURE_CUBE_MAP_POSITIVE_X+F:n.TEXTURE_2D,at=M.depthTexture.format===$n?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===Qn)ut(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,Z,ct,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,at,Z,ct,0);else if(M.depthTexture.format===$n)ut(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,Z,ct,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,at,Z,ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function je(T){let M=i.get(T),F=T.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==T.depthTexture){let et=T.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),et){let K=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,et.removeEventListener("dispose",K)};et.addEventListener("dispose",K),M.__depthDisposeCallback=K}M.__boundDepthTexture=et}if(T.depthTexture&&!M.__autoAllocateDepthBuffer)if(F)for(let et=0;et<6;et++)ve(M.__webglFramebuffer[et],T,et);else T.texture.mipmaps.length>0?ve(M.__webglFramebuffer[0],T,0):ve(M.__webglFramebuffer,T,0);else if(F){M.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[et]),M.__webglDepthbuffer[et]===void 0)M.__webglDepthbuffer[et]=n.createRenderbuffer(),Tn(M.__webglDepthbuffer[et],T,!1);else{let K=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=M.__webglDepthbuffer[et];n.bindRenderbuffer(n.RENDERBUFFER,st),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,st)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Tn(M.__webglDepthbuffer,T,!1);else{let K=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,st),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,st)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function tn(T,M,F){let et=i.get(T);M!==void 0&&re(et.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),F!==void 0&&je(T)}function en(T){let M=T.texture,F=i.get(T),et=i.get(M);T.addEventListener("dispose",N),C(T);let K=T.textures,st=T.isWebGLCubeRenderTarget===!0,ct=K.length>1;if(ct||(et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture()),et.__version=M.version,a.memory.textures++),st){F.__webglFramebuffer=[];for(let q=0;q<6;q++)if(M.mipmaps.length>0){F.__webglFramebuffer[q]=[];for(let Z=0;Z<M.mipmaps.length;Z++)F.__webglFramebuffer[q][Z]=n.createFramebuffer()}else F.__webglFramebuffer[q]=n.createFramebuffer()}else{if(M.mipmaps.length>0){F.__webglFramebuffer=[];for(let q=0;q<M.mipmaps.length;q++)F.__webglFramebuffer[q]=n.createFramebuffer()}else F.__webglFramebuffer=n.createFramebuffer();if(ct)for(let q=0,Z=K.length;q<Z;q++){let at=i.get(K[q]);at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture(),a.memory.textures++)}if(T.samples>0&&ut(T)===!1){F.__webglMultisampledFramebuffer=n.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let q=0;q<K.length;q++){let Z=K[q];F.__webglColorRenderbuffer[q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,F.__webglColorRenderbuffer[q]);let at=r.convert(Z.format,Z.colorSpace),D=r.convert(Z.type),J=v(Z.internalFormat,at,D,Z.normalized,Z.colorSpace,T.isXRRenderTarget===!0),Y=ie(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Y,J,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+q,n.RENDERBUFFER,F.__webglColorRenderbuffer[q])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(F.__webglDepthRenderbuffer=n.createRenderbuffer(),Tn(F.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(st){e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture),Qt(n.TEXTURE_CUBE_MAP,M);for(let q=0;q<6;q++)if(M.mipmaps.length>0)for(let Z=0;Z<M.mipmaps.length;Z++)re(F.__webglFramebuffer[q][Z],T,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+q,Z);else re(F.__webglFramebuffer[q],T,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);w(M)?y(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(ct){for(let q=0,Z=K.length;q<Z;q++){let at=K[q],D=i.get(at),J=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(J=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(J,D.__webglTexture),Qt(J,at),re(F.__webglFramebuffer,T,at,n.COLOR_ATTACHMENT0+q,J,0),w(at)&&y(J)}e.unbindTexture()}else{let q=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(q=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(q,et.__webglTexture),Qt(q,M),M.mipmaps.length>0)for(let Z=0;Z<M.mipmaps.length;Z++)re(F.__webglFramebuffer[Z],T,M,n.COLOR_ATTACHMENT0,q,Z);else re(F.__webglFramebuffer,T,M,n.COLOR_ATTACHMENT0,q,0);w(M)?y(q):M.mipmaps.length>0&&n.texParameteri(q,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&je(T)}function B(T){let M=T.textures;for(let F=0,et=M.length;F<et;F++){let K=M[F];if(w(K)&&K.mipmapsAutoUpdate===!0){let st=E(T),ct=i.get(K).__webglTexture;e.bindTexture(st,ct),y(st),e.unbindTexture()}}}let nn=[];function ne(T){if(T.samples>0){if(ut(T)===!1){let M=T.textures,F=T.width,et=T.height,K=n.COLOR_BUFFER_BIT,st=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=i.get(T),q=M.length>1;if(q)for(let at=0;at<M.length;at++)e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let at=0;at<M.length;at++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(K|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(K|=n.STENCIL_BUFFER_BIT)),q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ct.__webglColorRenderbuffer[at]);let D=i.get(M[at]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,D,0)}n.blitFramebuffer(0,0,F,et,0,0,F,et,K,n.NEAREST),l===!0&&(nn.length=0,nn.push(n.COLOR_ATTACHMENT0+at),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&nn.push(st),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,nn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),q)for(let at=0;at<M.length;at++){e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.RENDERBUFFER,ct.__webglColorRenderbuffer[at]);let D=i.get(M[at]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.TEXTURE_2D,D,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let M=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function ie(T){return Math.min(s.maxSamples,T.samples)}function ut(T){let M=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function pe(T){let M=a.render.frame;h.get(T)!==M&&(h.set(T,M),T.update())}function Tt(T,M){let F=T.colorSpace,et=T.format,K=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||F!==zs&&F!==Kn&&(Gt.getTransfer(F)===qt?(et!==yn||K!==Ze)&&bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Dt("WebGLTextures: Unsupported texture color space:",F)),M}function It(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Ct,this.resetTextureUnits=$,this.getTextureUnits=j,this.setTextureUnits=yt,this.setTexture2D=dt,this.setTexture2DArray=xt,this.setTexture3D=Et,this.setTextureCube=At,this.rebindTextures=tn,this.setupRenderTarget=en,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=re,this.useMultisampledRTT=ut,this.dispose=G}function Gg(n,t){function e(i,s=Kn){let r,a=Gt.getTransfer(s);if(i===Ze)return n.UNSIGNED_BYTE;if(i===za)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ka)return n.UNSIGNED_SHORT_5_5_5_1;if(i===nc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ic)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===tc)return n.BYTE;if(i===ec)return n.SHORT;if(i===ms)return n.UNSIGNED_SHORT;if(i===Fa)return n.INT;if(i===_n)return n.UNSIGNED_INT;if(i===on)return n.FLOAT;if(i===vn)return n.HALF_FLOAT;if(i===sc)return n.ALPHA;if(i===rc)return n.RGB;if(i===yn)return n.RGBA;if(i===Qn)return n.DEPTH_COMPONENT;if(i===$n)return n.DEPTH_STENCIL;if(i===Ga)return n.RED;if(i===Ha)return n.RED_INTEGER;if(i===On)return n.RG;if(i===Va)return n.RG_INTEGER;if(i===Wa)return n.RGBA_INTEGER;if(i===nr||i===ir||i===sr||i===rr)if(a===qt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===nr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===nr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ir)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===sr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===rr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Xa||i===Ya||i===qa||i===Qa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Xa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ya)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Qa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Za||i===Ja||i===$a||i===Ka||i===ja||i===ar||i===to)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Za||i===Ja)return a===qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===$a)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ka)return r.COMPRESSED_R11_EAC;if(i===ja)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ar)return r.COMPRESSED_RG11_EAC;if(i===to)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===eo||i===no||i===io||i===so||i===ro||i===ao||i===oo||i===lo||i===co||i===ho||i===uo||i===fo||i===po||i===Ao)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===eo)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===no)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===io)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===so)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ro)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ao)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===oo)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===lo)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===co)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ho)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===uo)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fo)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===po)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ao)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===mo||i===go||i===xo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===mo)return a===qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===go)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===xo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===_o||i===vo||i===or||i===yo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===_o)return r.COMPRESSED_RED_RGTC1_EXT;if(i===vo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===or)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===yo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ui?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Hg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vg=`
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

}`,Tc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new $s(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new an({vertexShader:Hg,fragmentShader:Vg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new He(new Ii(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pc=class extends Dn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,A=null,g=null,_=typeof XRWebGLBinding<"u",d=new Tc,p={},x=e.getContextAttributes(),w=null,y=null,E=[],v=[],m=new Wt,S=null,C=null,P=new Ye;P.viewport=new le;let R=new Ye;R.viewport=new le;let N=[P,R],H=new Ba,I=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let dt=E[Q];return dt===void 0&&(dt=new hs,E[Q]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(Q){let dt=E[Q];return dt===void 0&&(dt=new hs,E[Q]=dt),dt.getGripSpace()},this.getHand=function(Q){let dt=E[Q];return dt===void 0&&(dt=new hs,E[Q]=dt),dt.getHandSpace()};function X(Q){let dt=v.indexOf(Q.inputSource);if(dt===-1)return;let xt=E[dt];xt!==void 0&&(xt.update(Q.inputSource,Q.frame,c||a),xt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function k(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",tt);for(let Q=0;Q<E.length;Q++){let dt=v[Q];dt!==null&&(v[Q]=null,E[Q].disconnect(dt))}I=null,G=null,d.reset();for(let Q in p)delete p[Q];if(t.setRenderTarget(w),A=null,f=null,u=null,s=null,y=null,Ct.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(m.width,m.height,!1),C!==null){let Q=C.camera;Q.fov=C.fov,Q.zoom=C.zoom,Q.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return f!==null?f:A},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",k),s.addEventListener("inputsourceschange",tt),x.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(m),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,Et=null,At=null;x.depth&&(At=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=x.stencil?$n:Qn,Et=x.stencil?Ui:_n);let Bt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Bt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Be(f.textureWidth,f.textureHeight,{format:yn,type:Ze,depthTexture:new Jn(f.textureWidth,f.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let xt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};A=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:A}),t.setPixelRatio(1),t.setSize(A.framebufferWidth,A.framebufferHeight,!1),y=new Be(A.framebufferWidth,A.framebufferHeight,{format:yn,type:Ze,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:A.ignoreDepthValues===!1,resolveStencilBuffer:A.ignoreDepthValues===!1,storeMultisampledDepthBuffer:A.ignoreDepthValues===!1,storeMultisampledStencilBuffer:A.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ct.setContext(s),Ct.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function tt(Q){for(let dt=0;dt<Q.removed.length;dt++){let xt=Q.removed[dt],Et=v.indexOf(xt);Et>=0&&(v[Et]=null,E[Et].disconnect(xt))}for(let dt=0;dt<Q.added.length;dt++){let xt=Q.added[dt],Et=v.indexOf(xt);if(Et===-1){for(let Bt=0;Bt<E.length;Bt++)if(Bt>=v.length){v.push(xt),Et=Bt;break}else if(v[Bt]===null){v[Bt]=xt,Et=Bt;break}if(Et===-1)break}let At=E[Et];At&&At.connect(xt)}}function W(Q,dt){dt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(dt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let dt=Q.near,xt=Q.far;d.texture!==null&&(d.depthNear>0&&(dt=d.depthNear),d.depthFar>0&&(xt=d.depthFar)),H.near=R.near=P.near=dt,H.far=R.far=P.far=xt,(I!==H.near||G!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),I=H.near,G=H.far),H.layers.mask=Q.layers.mask|6,P.layers.mask=H.layers.mask&-5,R.layers.mask=H.layers.mask&-3;let Et=Q.parent,At=H.cameras;W(H,Et);for(let Bt=0;Bt<At.length;Bt++)W(At[Bt],Et);H.projectionMatrix.copy(P.projectionMatrix),H.projectionMatrixInverse.copy(P.projectionMatrixInverse),C===null&&Q.isPerspectiveCamera&&(C={camera:Q,fov:Q.fov,zoom:Q.zoom}),$(Q,H,Et)};function $(Q,dt,xt){xt===null?Q.matrix.copy(dt.matrixWorld):(Q.matrix.copy(xt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(dt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(dt.projectionMatrix),Q.projectionMatrixInverse.copy(dt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=ls*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(f===null&&A===null))return l},this.setFoveation=function(Q){l=Q,f!==null&&(f.fixedFoveation=Q),A!==null&&A.fixedFoveation!==void 0&&(A.fixedFoveation=Q)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(H)},this.getCameraTexture=function(Q){return p[Q]};let j=null;function yt(Q,dt){if(h=dt.getViewerPose(c||a),g=dt,h!==null){let xt=h.views;A!==null&&(t.setRenderTargetFramebuffer(y,A.framebuffer),t.setRenderTarget(y));let Et=!1;xt.length!==H.cameras.length&&(H.cameras.length=0,Et=!0);for(let Pt=0;Pt<xt.length;Pt++){let Qt=xt[Pt],$t=null;if(A!==null)$t=A.getViewport(Qt);else{let be=u.getViewSubImage(f,Qt);$t=be.viewport,Pt===0&&(t.setRenderTargetTextures(y,be.colorTexture,be.depthStencilTexture),t.setRenderTarget(y))}let Ft=N[Pt];Ft===void 0&&(Ft=new Ye,Ft.layers.enable(Pt),Ft.viewport=new le,N[Pt]=Ft),Ft.matrix.fromArray(Qt.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(Qt.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set($t.x,$t.y,$t.width,$t.height),Pt===0&&(H.matrix.copy(Ft.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Et===!0&&H.cameras.push(Ft)}let At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let Pt=u.getDepthInformation(xt[0]);Pt&&Pt.isValid&&Pt.texture&&d.init(Pt,s.renderState)}if(At&&At.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let Pt=0;Pt<xt.length;Pt++){let Qt=xt[Pt].camera;if(Qt){let $t=p[Qt];$t||($t=new $s,p[Qt]=$t);let Ft=u.getCameraImage(Qt);$t.sourceTexture=Ft}}}}for(let xt=0;xt<E.length;xt++){let Et=v[xt],At=E[xt];Et!==null&&At!==void 0&&At.update(Et,dt,c||a)}j&&j(Q,dt),dt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:dt}),g=null}let Ct=new Ku;Ct.setAnimationLoop(yt),this.setAnimationLoop=function(Q){j=Q},this.dispose=function(){}}},Wg=new Jt,ld=new Rt;ld.set(-1,0,0,0,1,0,0,0,1);function Xg(n,t){function e(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function i(d,p){p.color.getRGB(d.fogColor.value,Ac(n)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function s(d,p,x,w,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(d,p):p.isMeshLambertMaterial?(r(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(d,p),u(d,p)):p.isMeshPhongMaterial?(r(d,p),h(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(d,p),f(d,p),p.isMeshPhysicalMaterial&&A(d,p,y)):p.isMeshMatcapMaterial?(r(d,p),g(d,p)):p.isMeshDepthMaterial?r(d,p):p.isMeshDistanceMaterial?(r(d,p),_(d,p)):p.isMeshNormalMaterial?r(d,p):p.isLineBasicMaterial?(a(d,p),p.isLineDashedMaterial&&o(d,p)):p.isPointsMaterial?l(d,p,x,w):p.isSpriteMaterial?c(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,e(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===Oe&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,e(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===Oe&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,e(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,e(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);let x=t.get(p),w=x.envMap,y=x.envMapRotation;w&&(d.envMap.value=w,d.envMapRotation.value.setFromMatrix4(Wg.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(ld),d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap&&(d.lightMap.value=p.lightMap,d.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,d.lightMapTransform)),p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,d.aoMapTransform))}function a(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform))}function o(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function l(d,p,x,w){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*x,d.scale.value=w*.5,p.map&&(d.map.value=p.map,e(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function c(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function h(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function u(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function f(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,d.roughnessMapTransform)),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function A(d,p,x){d.ior.value=p.ior,p.diffuseRoughness>0&&(d.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Oe&&d.clearcoatNormalScale.value.negate())),p.dispersion>0&&(d.dispersion.value=p.dispersion),p.retroreflectivity>0&&(d.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=x.texture,d.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,p){p.matcap&&(d.matcap.value=p.matcap)}function _(d,p){let x=t.get(p).light;d.referencePosition.value.setFromMatrixPosition(x.matrixWorld),d.nearDistance.value=x.shadow.camera.near,d.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Yg(n,t,e,i){let s={},r={};function a(x,w){let y=w.program;i.uniformBlockBinding(x,y,s[x.id])}function o(x,w){let y=s[x.id];y===void 0&&(g(x),y=l(x),s[x.id]=y,x.addEventListener("dispose",d));let E=w.program;i.updateUBOMapping(x,E);let v=t.render.frame;r[x.id]!==v&&(c(x),r[x.id]=v)}function l(x){let w=n.createBuffer(),y=x.__size,E=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,y,E),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(x){let w=s[x.id],y=x.uniforms,E=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let v=0,m=y.length;v<m;v++){let S=y[v];if(Array.isArray(S))for(let C=0,P=S.length;C<P;C++)h(S[C],v,C,E);else h(S,v,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,w,y,E){if(f(x,w,y,E)===!0){let v=x.__offset,m=x.value;if(Array.isArray(m)){let S=0;for(let C=0;C<m.length;C++){let P=m[C],R=_(P,!0);u(P,x.__data,S),S+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(m,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,v,x.__data)}}function u(x,w,y){typeof x=="number"||typeof x=="boolean"?w[y]=x:x.isMatrix3?(w[y]=x.elements[0],w[y+1]=x.elements[1],w[y+2]=x.elements[2],w[y+3]=0,w[y+4]=x.elements[3],w[y+5]=x.elements[4],w[y+6]=x.elements[5],w[y+7]=0,w[y+8]=x.elements[6],w[y+9]=x.elements[7],w[y+10]=x.elements[8],w[y+11]=0):ArrayBuffer.isView(x)?w.set(x.subarray(0,w.length-y),y):x.toArray(w,y)}function f(x,w,y,E){let v=x.value,m=w+"_"+y;if(Array.isArray(v)){E[m]===void 0&&(E[m]=[]);let S=E[m],C=!1;for(let P=0;P<v.length;P++)A(v[P],S,P)===!0&&(C=!0);return C}return A(v,E,m)}function A(x,w,y){if(w[y]===void 0)return typeof x=="number"||typeof x=="boolean"?w[y]=x:ArrayBuffer.isView(x)?w[y]=x.slice():w[y]=x.clone(),!0;{let E=w[y];if(typeof x=="number"||typeof x=="boolean"){if(E!==x)return w[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(E.equals(x)===!1)return E.copy(x),!0}}return!1}function g(x){let w=x.uniforms,y=0,E=16;for(let m=0,S=w.length;m<S;m++){let C=Array.isArray(w[m])?w[m]:[w[m]];for(let P=0,R=C.length;P<R;P++){let N=C[P],H=Array.isArray(N.value)?N.value:[N.value],I=Array.isArray(w[m])||Array.isArray(N.value),G=y;for(let k=0,tt=H.length;k<tt;k++){let W=H[k],$=_(W,I),j=y%E,yt=j%$.boundary,Ct=j+yt;y+=yt,Ct!==0&&E-Ct<$.storage&&(y+=E-Ct),k===0&&(G=y),y+=$.storage}let X=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new X((y-G)/Float32Array.BYTES_PER_ELEMENT),N.__offset=G}}let v=y%E;return v>0&&(y+=E-v),x.__size=y,x.__cache={},this}function _(x,w){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):bt("WebGLRenderer: Unsupported uniform value type.",x),w===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function d(x){let w=x.target;w.removeEventListener("dispose",d),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:p}}var qg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Un=null;function Qg(){return Un===null&&(Un=new Ci(qg,16,16,On,vn),Un.name="DFG_LUT",Un.minFilter=Te,Un.magFilter=Te,Un.wrapS=Cn,Un.wrapT=Cn,Un.generateMipmaps=!1,Un.needsUpdate=!0),Un}var $u=class{constructor(t={}){let{canvas:e=vu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:A=Ze}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let _=A,d=new Set([Wa,Va,Ha]),p=new Set([Ze,_n,ms,Ui,za,ka]),x=new Uint32Array(4),w=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},E=null,v=null,m=[],S=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Nn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,R=!1,N=null,H=null,I=null,G=null;this._outputColorSpace=Xe;let X=0,k=0,tt=null,W=-1,$=null,j=new le,yt=new le,Ct=null,Q=new Vt(0),dt=0,xt=e.width,Et=e.height,At=1,Bt=null,he=null,Pt=new le(0,0,xt,Et),Qt=new le(0,0,xt,Et),$t=!1,Ft=new Di,be=new fa,fe=!1,ke=!1,re=new Jt,Tn=new O,ve=new le,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tn=!1;function en(){return tt===null?At:1}let B=i;function nn(b,L){return e.getContext(b,L)}let ne,ie,ut,pe,Tt,It,T,M,F,et,K,st,ct,q,Z,at,D,J,Y,ot,it,rt,St;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",wt,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),B===null){let L="webgl2";if(B=nn(L,b),B===null)throw nn(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ot()}catch(b){throw e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Dt("WebGLRenderer: "+b.message),b}function Ot(){ne=new rm(B),ne.init(),it=new Gg(B,ne),ie=new QA(B,ne,t,it),ut=new zg(B,ne),ie.reversedDepthBuffer&&f&&ut.buffers.depth.setReversed(!0),H=B.createFramebuffer(),I=B.createFramebuffer(),G=B.createFramebuffer(),pe=new lm(B),Tt=new bg,It=new kg(B,ne,ut,Tt,ie,it,pe),T=new sm(P),M=new h0(B),rt=new YA(B,M),F=new am(B,M,pe,rt),et=new hm(B,F,M,rt,pe),J=new cm(B,ie,It),Z=new ZA(Tt),K=new wg(P,T,ne,ie,rt,Z),st=new Xg(P,Tt),ct=new Tg,q=new Lg(ne),D=new XA(P,T,ut,et,g,l),at=new Fg(P,et,ie),St=new Yg(B,pe,ie,ut),Y=new qA(B,ne,pe),ot=new om(B,ne,pe),pe.programs=K.programs,P.capabilities=ie,P.extensions=ne,P.properties=Tt,P.renderLists=ct,P.shadowMap=at,P.state=ut,P.info=pe}_!==Ze&&(C=new dm(_,e.width,e.height,o,s,r));let nt=new Pc(P,B);this.xr=nt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let b=ne.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=ne.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return At},this.setPixelRatio=function(b){b!==void 0&&(At=b,this.setSize(xt,Et,!1))},this.getSize=function(b){return b.set(xt,Et)},this.setSize=function(b,L,V=!0){if(nt.isPresenting){bt("WebGLRenderer: Can't change size while VR device is presenting.");return}xt=b,Et=L,e.width=Math.floor(b*At),e.height=Math.floor(L*At),V===!0&&(e.style.width=b+"px",e.style.height=L+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,b,L)},this.getDrawingBufferSize=function(b){return b.set(xt*At,Et*At).floor()},this.setDrawingBufferSize=function(b,L,V){xt=b,Et=L,At=V,e.width=Math.floor(b*V),e.height=Math.floor(L*V),this.setViewport(0,0,b,L)},this.setEffects=function(b){if(_===Ze){Dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let L=0;L<b.length;L++)if(b[L].isOutputPass===!0){bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(j)},this.getViewport=function(b){return b.copy(Pt)},this.setViewport=function(b,L,V,U){b.isVector4?Pt.set(b.x,b.y,b.z,b.w):Pt.set(b,L,V,U),ut.viewport(j.copy(Pt).multiplyScalar(en()).round())},this.getScissor=function(b){return b.copy(Qt)},this.setScissor=function(b,L,V,U){b.isVector4?Qt.set(b.x,b.y,b.z,b.w):Qt.set(b,L,V,U),ut.scissor(yt.copy(Qt).multiplyScalar(en()).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(b){ut.setScissorTest($t=b)},this.setOpaqueSort=function(b){Bt=b},this.setTransparentSort=function(b){he=b},this.getClearColor=function(b){return b.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(b=!0,L=!0,V=!0){let U=0;if(b){let z=!1;if(tt!==null){let ht=tt.texture.format;z=d.has(ht)}if(z){let ht=tt.texture.type,gt=p.has(ht),lt=D.getClearColor(),mt=D.getClearAlpha(),Mt=lt.r,Lt=lt.g,zt=lt.b;gt?(x[0]=Mt,x[1]=Lt,x[2]=zt,x[3]=mt,B.clearBufferuiv(B.COLOR,0,x)):(w[0]=Mt,w[1]=Lt,w[2]=zt,w[3]=mt,B.clearBufferiv(B.COLOR,0,w))}else U|=B.COLOR_BUFFER_BIT}L&&(U|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(U|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U!==0&&B.clear(U)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),N=b},this.dispose=function(){e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),D.dispose(),ct.dispose(),q.dispose(),It.dispose(),Tt.dispose(),T.dispose(),et.dispose(),F.dispose(),rt.dispose(),St.dispose(),K.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",eh),nt.removeEventListener("sessionend",nh),vi.stop()};function wt(b){b.preventDefault(),uc("WebGLRenderer: Context Lost."),R=!0}function Nt(){uc("WebGLRenderer: Context Restored."),R=!1;let b=pe.autoReset,L=at.enabled,V=at.autoUpdate,U=at.needsUpdate,z=at.type;Ot(),pe.autoReset=b,at.enabled=L,at.autoUpdate=V,at.needsUpdate=U,at.type=z}function ft(b){Dt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Zt(b){let L=b.target;L.removeEventListener("dispose",Zt),ye(L)}function ye(b){ii(b),Tt.remove(b)}function ii(b){let L=Tt.get(b).programs;L!==void 0&&(L.forEach(function(V){K.releaseProgram(V)}),b.isShaderMaterial&&K.releaseShaderCache(b))}this.renderBufferDirect=function(b,L,V,U,z,ht){L===null&&(L=je);let gt=z.isMesh&&z.matrixWorld.determinantAffine()<0,lt=cf(b,L,V,U,z);ut.setMaterial(U,gt);let mt=V.index,Mt=1;if(U.wireframe===!0){if(mt=F.getWireframeAttribute(V),mt===void 0)return;Mt=2}let Lt=V.drawRange,zt=V.attributes.position,_t=Lt.start*Mt,kt=(Lt.start+Lt.count)*Mt;ht!==null&&(_t=Math.max(_t,ht.start*Mt),kt=Math.min(kt,(ht.start+ht.count)*Mt)),mt!==null?(_t=Math.max(_t,0),kt=Math.min(kt,mt.count)):zt!=null&&(_t=Math.max(_t,0),kt=Math.min(kt,zt.count));let ue=kt-_t;if(ue<0||ue===1/0)return;rt.setup(z,U,lt,V,mt);let te,Kt=Y;if(mt!==null&&(te=M.get(mt),Kt=ot,Kt.setIndex(te)),z.isMesh)U.wireframe===!0?(ut.setLineWidth(U.wireframeLinewidth*en()),Kt.setMode(B.LINES)):Kt.setMode(B.TRIANGLES);else if(z.isLine){let De=U.linewidth;De===void 0&&(De=1),ut.setLineWidth(De*en()),z.isLineSegments?Kt.setMode(B.LINES):z.isLineLoop?Kt.setMode(B.LINE_LOOP):Kt.setMode(B.LINE_STRIP)}else z.isPoints?Kt.setMode(B.POINTS):z.isSprite&&Kt.setMode(B.TRIANGLES);if(z.isBatchedMesh)if(ne.get("WEBGL_multi_draw"))Kt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let De=z._multiDrawStarts,vt=z._multiDrawCounts,Fe=z._multiDrawCount,Yt=mt?M.get(mt).bytesPerElement:1,yi=Tt.get(U).currentProgram.getUniforms();for(let Re=0;Re<Fe;Re++)yi.setValue(B,"_gl_DrawID",Re),Kt.render(De[Re]/Yt,vt[Re])}else if(z.isInstancedMesh)Kt.renderInstances(_t,ue,z.count);else if(V.isInstancedBufferGeometry){let De=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,vt=Math.min(V.instanceCount,De);Kt.renderInstances(_t,ue,vt)}else Kt.render(_t,ue)};function th(b,L,V,U){N!==null&&b.isNodeMaterial&&N.setObject(U,b),fe===!0&&Z.setState(b,V,!1),b.transparent===!0&&b.side===Bn&&b.forceSinglePass===!1?(b.side=Oe,b.needsUpdate=!0,Ts(b,L,U),b.side=pi,b.needsUpdate=!0,Ts(b,L,U),b.side=Bn):Ts(b,L,U)}this.compile=function(b,L,V=null){V===null&&(V=b),N!==null&&N.renderStart(b,L,V),v=q.get(V),v.init(L),S.push(v),V.traverseVisible(function(z){z.isLight&&z.layers.test(L.layers)&&(v.pushLight(z),z.castShadow&&v.pushShadow(z))}),b!==V&&b.traverseVisible(function(z){z.isLight&&z.layers.test(L.layers)&&(v.pushLight(z),z.castShadow&&v.pushShadow(z))}),v.setupLights(),N!==null&&N.updateLights(v.state.lightsArray),ke=this.localClippingEnabled,fe=Z.init(this.clippingPlanes,ke),fe===!0&&Z.setGlobalState(this.clippingPlanes,L),N!==null&&at.render(v.state.shadowsArray,V,L);let U=new Set;return b.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ht=z.material;if(ht)if(Array.isArray(ht))for(let gt=0;gt<ht.length;gt++){let lt=ht[gt];th(lt,V,L,z),U.add(lt)}else th(ht,V,L,z),U.add(ht)}),v=S.pop(),N!==null&&N.renderEnd(),U},this.compileAsync=function(b,L,V=null){let U=this.compile(b,L,V);return new Promise(z=>{function ht(){if(U.forEach(function(gt){let mt=Tt.get(gt).currentProgram;(mt===void 0||mt.isReady())&&U.delete(gt)}),U.size===0){z(b);return}setTimeout(ht,10)}ne.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let el=null;function of(b){el&&el(b)}function eh(){vi.stop()}function nh(){vi.start()}let vi=new Ku;vi.setAnimationLoop(of),typeof self<"u"&&vi.setContext(self),this.setAnimationLoop=function(b){el=b,nt.setAnimationLoop(b),b===null?vi.stop():vi.start()},nt.addEventListener("sessionstart",eh),nt.addEventListener("sessionend",nh),this.render=function(b,L){if(L!==void 0&&L.isCamera!==!0){Dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;N!==null&&N.renderStart(b,L);let V=nt.enabled===!0&&nt.isPresenting===!0,U=C!==null&&(tt===null||V)&&C.begin(P,tt);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(L),L=nt.getCamera()),b.isScene===!0&&b.onBeforeRender(P,b,L,tt),v=q.get(b,S.length),v.init(L),v.state.textureUnits=It.getTextureUnits(),S.push(v),re.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?be.setFromArrayCamera(L):Ft.setFromProjectionMatrix(re,rn,L.reversedDepth),ke=this.localClippingEnabled,fe=Z.init(this.clippingPlanes,ke),E=ct.get(b,m.length),E.init(),m.push(E),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let gt=P.xr.getDepthSensingMesh();gt!==null&&nl(gt,L,-1/0,P.sortObjects)}nl(b,L,0,P.sortObjects),E.finish(),N!==null&&N.updateLights(v.state.lightsArray),P.sortObjects===!0&&E.sort(Bt,he),tn=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,tn&&D.addToRenderList(E,b),this.info.autoReset===!0&&this.info.reset(),fe===!0&&Z.beginShadows();let z=v.state.shadowsArray;if(at.render(z,b,L),fe===!0&&Z.endShadows(),(U&&C.hasRenderPass())===!1){let gt=E.opaque,lt=E.transmissive;if(v.setupLights(),L.isArrayCamera){let mt=L.cameras;if(lt.length>0)for(let Mt=0,Lt=mt.length;Mt<Lt;Mt++){let zt=mt[Mt];sh(gt,lt,b,zt)}tn&&D.render(b);for(let Mt=0,Lt=mt.length;Mt<Lt;Mt++){let zt=mt[Mt];ih(E,b,zt,zt.viewport)}}else lt.length>0&&sh(gt,lt,b,L),tn&&D.render(b),ih(E,b,L)}tt!==null&&k===0&&(It.updateMultisampleRenderTarget(tt),It.updateRenderTargetMipmap(tt)),U&&C.end(P),b.isScene===!0&&b.onAfterRender(P,b,L),rt.resetDefaultState(),W=-1,$=null,S.pop(),S.length>0?(v=S[S.length-1],It.setTextureUnits(v.state.textureUnits),fe===!0&&Z.setGlobalState(P.clippingPlanes,v.state.camera)):v=null,m.pop(),m.length>0?E=m[m.length-1]:E=null,N!==null&&N.renderEnd()};function nl(b,L,V,U){if(b.visible===!1)return;if(b.layers.test(L.layers)){if(b.isGroup)V=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(L);else if(b.isLight)v.pushLight(b),b.castShadow&&v.pushShadow(b);else if(b.isSprite){let gt=L.isArrayCamera?be:Ft;if(!b.frustumCulled||b.intersectsFrustum(gt)){U&&ve.setFromMatrixPosition(b.matrixWorld).applyMatrix4(re);let lt=et.update(b),mt=b.material;mt.visible&&E.push(b,lt,mt,V,ve.z,null,L)}}else if(b.isMesh||b.isLine||b.isPoints){let gt=L.isArrayCamera?be:Ft;if(!b.frustumCulled||b.intersectsFrustum(gt)){let lt=et.update(b),mt=b.material;if(U&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ve.copy(b.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),ve.copy(lt.boundingSphere.center)),ve.applyMatrix4(b.matrixWorld).applyMatrix4(re)),Array.isArray(mt)){let Mt=lt.groups;for(let Lt=0,zt=Mt.length;Lt<zt;Lt++){let _t=Mt[Lt],kt=mt[_t.materialIndex];kt&&kt.visible&&E.push(b,lt,kt,V,ve.z,_t,L)}}else mt.visible&&E.push(b,lt,mt,V,ve.z,null,L)}}}let ht=b.children;for(let gt=0,lt=ht.length;gt<lt;gt++)nl(ht[gt],L,V,U)}function ih(b,L,V,U){let{opaque:z,transmissive:ht,transparent:gt}=b;v.setupLightsView(V),fe===!0&&Z.setGlobalState(P.clippingPlanes,V),U&&ut.viewport(j.copy(U)),z.length>0&&Er(z,L,V),ht.length>0&&Er(ht,L,V),gt.length>0&&Er(gt,L,V),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function sh(b,L,V,U){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[U.id]===void 0){let _t=ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[U.id]=new Be(1,1,{generateMipmaps:!0,type:_t?vn:Ze,minFilter:xn,samples:Math.max(4,ie.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Gt.workingColorSpace})}let ht=v.state.transmissionRenderTarget[U.id],gt=U.viewport||j;ht.setSize(gt.z*P.transmissionResolutionScale,gt.w*P.transmissionResolutionScale);let lt=P.getRenderTarget(),mt=P.getActiveCubeFace(),Mt=P.getActiveMipmapLevel();P.setRenderTarget(ht),P.getClearColor(Q),dt=P.getClearAlpha(),dt<1&&P.setClearColor(16777215,.5),P.clear(),tn&&D.render(V);let Lt=P.toneMapping;P.toneMapping=Nn;let zt=U.viewport;if(U.viewport!==void 0&&(U.viewport=void 0),v.setupLightsView(U),fe===!0&&Z.setGlobalState(P.clippingPlanes,U),Er(b,V,U),It.updateMultisampleRenderTarget(ht),It.updateRenderTargetMipmap(ht),ne.has("WEBGL_multisampled_render_to_texture")===!1){let _t=!1;for(let kt=0,ue=L.length;kt<ue;kt++){let te=L[kt],{object:Kt,geometry:De,material:vt,group:Fe}=te;if(vt.side===Bn&&Kt.layers.test(U.layers)){let Yt=vt.side;vt.side=Oe,vt.needsUpdate=!0,rh(Kt,V,U,De,vt,Fe),vt.side=Yt,vt.needsUpdate=!0,_t=!0}}_t===!0&&(It.updateMultisampleRenderTarget(ht),It.updateRenderTargetMipmap(ht))}P.setRenderTarget(lt,mt,Mt),P.setClearColor(Q,dt),zt!==void 0&&(U.viewport=zt),P.toneMapping=Lt}function Er(b,L,V){let U=L.isScene===!0?L.overrideMaterial:null;for(let z=0,ht=b.length;z<ht;z++){let gt=b[z],{object:lt,geometry:mt,group:Mt}=gt,Lt=gt.material;Lt.allowOverride===!0&&U!==null&&(Lt=U),lt.layers.test(V.layers)&&rh(lt,L,V,mt,Lt,Mt)}}function rh(b,L,V,U,z,ht){N!==null&&z.isNodeMaterial&&N.setObject(b,z),b.onBeforeRender(P,L,V,U,z,ht),b.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),z.onBeforeRender(P,L,V,U,b,ht),z.transparent===!0&&z.side===Bn&&z.forceSinglePass===!1?(z.side=Oe,z.needsUpdate=!0,P.renderBufferDirect(V,L,U,z,b,ht),z.side=pi,z.needsUpdate=!0,P.renderBufferDirect(V,L,U,z,b,ht),z.side=Bn):P.renderBufferDirect(V,L,U,z,b,ht),b.onAfterRender(P,L,V,U,z,ht)}function ah(b){let L=0;for(let V of b)V.texture!==null&&L++;return L}function Ts(b,L,V){L.isScene!==!0&&(L=je);let U=Tt.get(b),z=v.state.lights,ht=v.state.shadowsArray,gt=z.state.version,lt=K.getParameters(b,z.state,ht,L,V,v.state.lightProbeGridArray),mt=K.getProgramCacheKey(lt),Mt=U.programs;U.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?L.environment:null,U.fog=L.fog;let Lt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;U.envMap=T.get(b.envMap||U.environment,Lt),U.envMapRotation=U.environment!==null&&b.envMap===null?L.environmentRotation:b.envMapRotation,Mt===void 0&&(b.addEventListener("dispose",Zt),Mt=new Map,U.programs=Mt,U.programVariants=new Map);let zt=Mt.get(mt);if(zt!==void 0){if(U.currentProgram===zt&&U.lightsStateVersion===gt)return lh(b,lt),zt}else lt.uniforms=K.getUniforms(b),N!==null&&b.isNodeMaterial&&N.build(b,V,lt),b.onBeforeCompile(lt,P),zt=K.acquireProgram(lt,mt),Mt.set(mt,zt),U.uniforms=lt.uniforms;let _t=U.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(_t.clippingPlanes=Z.uniform),lh(b,lt),U.needsLights=uf(b),U.lightsStateVersion=gt,U.needsLights&&(_t.ambientLightColor.value=z.state.ambient,_t.lightProbe.value=z.state.probe,_t.sunLights.value=z.state.sun,_t.sunLightShadows.value=z.state.sunShadow,_t.directionalLights.value=z.state.directional,_t.directionalLightShadows.value=z.state.directionalShadow,_t.spotLights.value=z.state.spot,_t.spotLightShadows.value=z.state.spotShadow,_t.rectAreaLights.value=z.state.rectArea,_t.ltc_1.value=z.state.rectAreaLTC1,_t.ltc_2.value=z.state.rectAreaLTC2,_t.pointLights.value=z.state.point,_t.pointLightShadows.value=z.state.pointShadow,_t.hemisphereLights.value=z.state.hemi,_t.sunShadowMatrix.value=z.state.sunShadowMatrix,_t.sunShadowCascade.value=z.state.sunShadowCascade,_t.directionalShadowMatrix.value=z.state.directionalShadowMatrix,_t.spotLightMatrix.value=z.state.spotLightMatrix,_t.spotLightMap.value=z.state.spotLightMap,_t.pointShadowMatrix.value=z.state.pointShadowMatrix),U.numLightProbeGrids=ah(v.state.lightProbeGridArray),U.currentProgram=zt,U.uniformsList=null,zt}function lf(b,L,V,U,z){let ht=Tt.get(b),gt=ht.currentProgram.id+","+U+","+z,lt=ht.programVariants.get(gt);return lt===void 0?(lt=Ts(b,L,V),ht.programVariants.set(gt,lt)):(ht.currentProgram=lt,ht.uniformsList=null,ht.outputColorSpace=U,ht.toneMapping=z),lt}function oh(b){if(b.uniformsList===null){let L=b.currentProgram.getUniforms();b.uniformsList=xs.seqWithValue(L.seq,b.uniforms)}return b.uniformsList}function lh(b,L){let V=Tt.get(b);V.outputColorSpace=L.outputColorSpace,V.batching=L.batching,V.batchingColor=L.batchingColor,V.instancing=L.instancing,V.instancingColor=L.instancingColor,V.instancingMorph=L.instancingMorph,V.skinning=L.skinning,V.morphTargets=L.morphTargets,V.morphNormals=L.morphNormals,V.morphColors=L.morphColors,V.morphTargetsCount=L.morphTargetsCount,V.numClippingPlanes=L.numClippingPlanes,V.numIntersection=L.numClipIntersection,V.vertexAlphas=L.vertexAlphas,V.vertexTangents=L.vertexTangents,V.toneMapping=L.toneMapping}function cf(b,L,V,U,z){L.isScene!==!0&&(L=je),It.resetTextureUnits();let ht=L.fog,gt=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?L.environment:null,lt=tt===null?P.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Gt.workingColorSpace,mt=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap,Mt=T.get(U.envMap||gt,mt),Lt=U.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,zt=!!V.attributes.tangent&&(!!U.normalMap||U.anisotropy>0),_t=!!V.morphAttributes.position,kt=!!V.morphAttributes.normal,ue=!!V.morphAttributes.color,te=Nn;U.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(te=P.toneMapping);let Kt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,De=Kt!==void 0?Kt.length:0,vt=Tt.get(U),Fe=v.state.lights;if(fe===!0&&(ke===!0||b!==$)){let ae=b===$&&U.id===W;Z.setState(U,b,ae)}let Yt=!1,yi=!1;U.version===vt.__version?vt.needsLights&&vt.lightsStateVersion!==Fe.state.version||z.isBatchedMesh&&vt.batching===!1||!z.isBatchedMesh&&vt.batching===!0||z.isBatchedMesh&&vt.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&vt.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&vt.instancing===!1||!z.isInstancedMesh&&vt.instancing===!0||z.isSkinnedMesh&&vt.skinning===!1||!z.isSkinnedMesh&&vt.skinning===!0||z.isInstancedMesh&&vt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&vt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&vt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&vt.instancingMorph===!1&&z.morphTexture!==null||vt.envMap!==Mt||U.fog===!0&&vt.fog!==ht||vt.numClippingPlanes!==void 0&&(vt.numClippingPlanes!==Z.numPlanes||vt.numIntersection!==Z.numIntersection)||vt.vertexAlphas!==Lt||vt.vertexTangents!==zt||vt.morphTargets!==_t||vt.morphNormals!==kt||vt.morphColors!==ue||vt.morphTargetsCount!==De||vt.numLightProbeGrids!==ah(v.state.lightProbeGridArray)?Yt=!0:(vt.outputColorSpace!==lt||vt.toneMapping!==te)&&(yi=!0):(Yt=!0,vt.__version=U.version);let Re=vt.currentProgram;(Yt===!0||yi===!0)&&(Re=yi===!0?lf(U,L,z,lt,te):Ts(U,L,z),N&&U.isNodeMaterial&&N.onUpdateProgram(U,Re,vt));let Tr=!1,si=!1,Mi=!1,Xt=Re.getUniforms(),Ee=vt.uniforms;if(ut.useProgram(Re.program)&&(Tr=!0,si=!0,Mi=!0),U.id!==W&&(W=U.id,si=!0),Tr||$!==b){ut.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Xt.setValue(B,"projectionMatrix",b.projectionMatrix),Xt.setValue(B,"viewMatrix",b.matrixWorldInverse);let Me=Xt.map.cameraPosition;Me!==void 0&&Me.setValue(B,Tn.setFromMatrixPosition(b.matrixWorld)),ie.logarithmicDepthBuffer&&Xt.setValue(B,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(U.isMeshPhongMaterial||U.isMeshToonMaterial||U.isMeshLambertMaterial||U.isMeshBasicMaterial||U.isMeshStandardMaterial||U.isShaderMaterial)&&Xt.setValue(B,"isOrthographic",b.isOrthographicCamera===!0),$!==b&&($=b,si=!0,Mi=!0)}if(vt.needsLights&&(Fe.state.sunShadowMap.length>0&&Xt.setValue(B,"sunShadowMap",Fe.state.sunShadowMap,It),Fe.state.directionalShadowMap.length>0&&Xt.setValue(B,"directionalShadowMap",Fe.state.directionalShadowMap,It),Fe.state.spotShadowMap.length>0&&Xt.setValue(B,"spotShadowMap",Fe.state.spotShadowMap,It),Fe.state.pointShadowMap.length>0&&Xt.setValue(B,"pointShadowMap",Fe.state.pointShadowMap,It)),z.isSkinnedMesh){Xt.setOptional(B,z,"bindMatrix"),Xt.setOptional(B,z,"bindMatrixInverse");let ae=z.skeleton;ae&&(ae.boneTexture===null&&ae.computeBoneTexture(),Xt.setValue(B,"boneTexture",ae.boneTexture,It))}z.isBatchedMesh&&(Xt.setOptional(B,z,"batchingTexture"),Xt.setValue(B,"batchingTexture",z._matricesTexture,It),Xt.setOptional(B,z,"batchingIdTexture"),Xt.setValue(B,"batchingIdTexture",z._indirectTexture,It),Xt.setOptional(B,z,"batchingColorTexture"),z._colorsTexture!==null&&Xt.setValue(B,"batchingColorTexture",z._colorsTexture,It));let fn=V.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&J.update(z,V,Re),(si||vt.receiveShadow!==z.receiveShadow)&&(vt.receiveShadow=z.receiveShadow,Xt.setValue(B,"receiveShadow",z.receiveShadow)),(U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial)&&U.envMap===null&&L.environment!==null&&(Ee.envMapIntensity.value=L.environmentIntensity),Ee.dfgLUT!==void 0&&(Ee.dfgLUT.value=Qg()),si){if(Xt.setValue(B,"toneMappingExposure",P.toneMappingExposure),vt.needsLights&&hf(Ee,Mi),ht&&U.fog===!0&&st.refreshFogUniforms(Ee,ht),st.refreshMaterialUniforms(Ee,U,At,Et,v.state.transmissionRenderTarget[b.id]),vt.needsLights&&vt.numLightProbeGrids>0){let ae=y,Me=0;for(let Gn of v.state.lightProbeGridArray)Gn.texture!==null&&(ae.textures[Me]=Gn.texture,ae.min[Me]=Gn.boundingBox.min,ae.max[Me]=Gn.boundingBox.max,ae.resolution[Me]=Gn.resolution,Me++);for(let Gn in ae)ae[Gn].length=Me;Ee.probesSH.value=ae.textures,Ee.probesMin.value=ae.min,Ee.probesMax.value=ae.max,Ee.probesResolution.value=ae.resolution}xs.upload(B,oh(vt),Ee,It)}if(U.isShaderMaterial&&U.uniformsNeedUpdate===!0&&(xs.upload(B,oh(vt),Ee,It),U.uniformsNeedUpdate=!1),U.isSpriteMaterial&&Xt.setValue(B,"center",z.center),Xt.setValue(B,"modelViewMatrix",z.modelViewMatrix),Xt.setValue(B,"normalMatrix",z.normalMatrix),Xt.setValue(B,"modelMatrix",z.matrixWorld),U.uniformsGroups!==void 0){let ae=U.uniformsGroups;for(let Me=0,Gn=ae.length;Me<Gn;Me++){let hh=ae[Me];St.update(hh,Re),St.bind(hh,Re)}}return Re}function hf(b,L){b.ambientLightColor.needsUpdate=L,b.lightProbe.needsUpdate=L,b.sunLights.needsUpdate=L,b.sunLightShadows.needsUpdate=L,b.directionalLights.needsUpdate=L,b.directionalLightShadows.needsUpdate=L,b.pointLights.needsUpdate=L,b.pointLightShadows.needsUpdate=L,b.spotLights.needsUpdate=L,b.spotLightShadows.needsUpdate=L,b.rectAreaLights.needsUpdate=L,b.hemisphereLights.needsUpdate=L}function uf(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(b,L,V){let U=Tt.get(b);U.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,U.__autoAllocateDepthBuffer===!1&&(U.__useRenderToTexture=!1),Tt.get(b.texture).__webglTexture=L,Tt.get(b.depthTexture).__webglTexture=U.__autoAllocateDepthBuffer?void 0:V,U.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,L){let V=Tt.get(b);V.__webglFramebuffer=L,V.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(b,L=0,V=0){tt=b,X=L,k=V;let U=null,z=!1,ht=!1;if(b){let lt=Tt.get(b);if(lt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(B.FRAMEBUFFER,lt.__webglFramebuffer),j.copy(b.viewport),yt.copy(b.scissor),Ct=b.scissorTest,ut.viewport(j),ut.scissor(yt),ut.setScissorTest(Ct),W=-1;return}else if(lt.__webglFramebuffer===void 0)It.setupRenderTarget(b);else if(lt.__hasExternalTextures)It.rebindTextures(b,Tt.get(b.texture).__webglTexture,Tt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Lt=b.depthTexture;if(lt.__boundDepthTexture!==Lt){if(Lt!==null&&Tt.has(Lt)&&(b.width!==Lt.image.width||b.height!==Lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");It.setupDepthRenderbuffer(b)}}let mt=b.texture;(mt.isData3DTexture||mt.isDataArrayTexture||mt.isCompressedArrayTexture)&&(ht=!0);let Mt=Tt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Mt[L])?U=Mt[L][V]:U=Mt[L],z=!0):b.samples>0&&It.useMultisampledRTT(b)===!1?U=Tt.get(b).__webglMultisampledFramebuffer:Array.isArray(Mt)?U=Mt[V]:U=Mt,j.copy(b.viewport),yt.copy(b.scissor),Ct=b.scissorTest}else j.copy(Pt).multiplyScalar(At).floor(),yt.copy(Qt).multiplyScalar(At).floor(),Ct=$t;if(V!==0&&(U=H),ut.bindFramebuffer(B.FRAMEBUFFER,U)&&ut.drawBuffers(b,U),ut.viewport(j),ut.scissor(yt),ut.setScissorTest(Ct),z){let lt=Tt.get(b.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+L,lt.__webglTexture,V)}else if(ht){let lt=L;for(let mt=0;mt<b.textures.length;mt++){let Mt=Tt.get(b.textures[mt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+mt,Mt.__webglTexture,V,lt)}}else if(b!==null&&V!==0){let lt=Tt.get(b.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,lt.__webglTexture,V)}W=-1};function ch(b){let L=Tt.get(b);return(L.__readFormat!==b.format||L.__readType!==b.type)&&(L.__readFormat=b.format,L.__readType=b.type,L.__formatReadable=ie.textureFormatReadable(b.format),L.__typeReadable=ie.textureTypeReadable(b.type)),L}this.readRenderTargetPixels=function(b,L,V,U,z,ht,gt,lt=0){if(!(b&&b.isWebGLRenderTarget)){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=Tt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&gt!==void 0&&(mt=mt[gt],Array.isArray(mt)&&(mt=mt[0])),mt){ut.bindFramebuffer(B.FRAMEBUFFER,mt);try{let Mt=b.textures[lt],Lt=Mt.format,zt=Mt.type;b.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+lt);let _t=ch(Mt);if(_t.__formatReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_t.__typeReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=b.width-U&&V>=0&&V<=b.height-z&&B.readPixels(L,V,U,z,it.convert(Lt),it.convert(zt),ht)}finally{let Mt=tt!==null?Tt.get(tt).__webglFramebuffer:null;ut.bindFramebuffer(B.FRAMEBUFFER,Mt)}}},this.readRenderTargetPixelsAsync=async function(b,L,V,U,z,ht,gt,lt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=Tt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&gt!==void 0&&(mt=mt[gt],Array.isArray(mt)&&(mt=mt[0])),mt)if(L>=0&&L<=b.width-U&&V>=0&&V<=b.height-z){ut.bindFramebuffer(B.FRAMEBUFFER,mt);let Mt=b.textures[lt],Lt=Mt.format,zt=Mt.type;b.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+lt);let _t=ch(Mt);if(_t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let kt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,kt),B.bufferData(B.PIXEL_PACK_BUFFER,ht.byteLength,B.STREAM_READ),B.readPixels(L,V,U,z,it.convert(Lt),it.convert(zt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let ue=tt!==null?Tt.get(tt).__webglFramebuffer:null;ut.bindFramebuffer(B.FRAMEBUFFER,ue);let te=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Mu(B,te,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,kt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ht),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(kt),B.deleteSync(te),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,L=null,V=0){let U=Math.pow(2,-V),z=Math.floor(b.image.width*U),ht=Math.floor(b.image.height*U),gt=L!==null?L.x:0,lt=L!==null?L.y:0;It.setTexture2D(b,0),B.copyTexSubImage2D(B.TEXTURE_2D,V,0,0,gt,lt,z,ht),ut.unbindTexture()},this.copyTextureToTexture=function(b,L,V=null,U=null,z=0,ht=0){let gt,lt,mt,Mt,Lt,zt,_t,kt,ue,te=b.isCompressedTexture?b.mipmaps[ht]:b.image;if(V!==null)gt=V.max.x-V.min.x,lt=V.max.y-V.min.y,mt=V.isBox3?V.max.z-V.min.z:1,Mt=V.min.x,Lt=V.min.y,zt=V.isBox3?V.min.z:0;else{let Xt=Math.pow(2,-z);gt=Math.floor(te.width*Xt),lt=Math.floor(te.height*Xt),b.isDataArrayTexture?mt=te.depth:b.isData3DTexture?mt=Math.floor(te.depth*Xt):mt=1,Mt=0,Lt=0,zt=0}U!==null?(_t=U.x,kt=U.y,ue=U.z):(_t=0,kt=0,ue=0);let Kt=it.convert(L.format),De=it.convert(L.type),vt;L.isData3DTexture?(It.setTexture3D(L,0),vt=B.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(It.setTexture2DArray(L,0),vt=B.TEXTURE_2D_ARRAY):(It.setTexture2D(L,0),vt=B.TEXTURE_2D),ut.activeTexture(B.TEXTURE0),ut.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,L.flipY),ut.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),ut.pixelStorei(B.UNPACK_ALIGNMENT,L.unpackAlignment);let Fe=ut.getParameter(B.UNPACK_ROW_LENGTH),Yt=ut.getParameter(B.UNPACK_IMAGE_HEIGHT),yi=ut.getParameter(B.UNPACK_SKIP_PIXELS),Re=ut.getParameter(B.UNPACK_SKIP_ROWS),Tr=ut.getParameter(B.UNPACK_SKIP_IMAGES);ut.pixelStorei(B.UNPACK_ROW_LENGTH,te.width),ut.pixelStorei(B.UNPACK_IMAGE_HEIGHT,te.height),ut.pixelStorei(B.UNPACK_SKIP_PIXELS,Mt),ut.pixelStorei(B.UNPACK_SKIP_ROWS,Lt),ut.pixelStorei(B.UNPACK_SKIP_IMAGES,zt);let si=b.isDataArrayTexture||b.isData3DTexture,Mi=L.isDataArrayTexture||L.isData3DTexture;if(b.isDepthTexture){let Xt=Tt.get(b),Ee=Tt.get(L),fn=Tt.get(Xt.__renderTarget),ae=Tt.get(Ee.__renderTarget);ut.bindFramebuffer(B.READ_FRAMEBUFFER,fn.__webglFramebuffer),ut.bindFramebuffer(B.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let Me=0;Me<mt;Me++)si&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Tt.get(b).__webglTexture,z,zt+Me),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Tt.get(L).__webglTexture,ht,ue+Me)),B.blitFramebuffer(Mt,Lt,Mt+gt,Lt+lt,_t,kt,_t+gt,kt+lt,B.DEPTH_BUFFER_BIT,B.NEAREST);ut.bindFramebuffer(B.READ_FRAMEBUFFER,null),ut.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(z!==0||b.isRenderTargetTexture||Tt.has(b)){let Xt=Tt.get(b),Ee=Tt.get(L);ut.bindFramebuffer(B.READ_FRAMEBUFFER,I),ut.bindFramebuffer(B.DRAW_FRAMEBUFFER,G);for(let fn=0;fn<mt;fn++)si?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Xt.__webglTexture,z,zt+fn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Xt.__webglTexture,z),Mi?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ee.__webglTexture,ht,ue+fn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ee.__webglTexture,ht),z!==0?B.blitFramebuffer(Mt,Lt,Mt+gt,Lt+lt,_t,kt,_t+gt,kt+lt,B.COLOR_BUFFER_BIT,B.NEAREST):Mi?B.copyTexSubImage3D(vt,ht,_t,kt,ue+fn,Mt,Lt,gt,lt):B.copyTexSubImage2D(vt,ht,_t,kt,Mt,Lt,gt,lt);ut.bindFramebuffer(B.READ_FRAMEBUFFER,null),ut.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Mi?b.isDataTexture||b.isData3DTexture?B.texSubImage3D(vt,ht,_t,kt,ue,gt,lt,mt,Kt,De,te.data):L.isCompressedArrayTexture?B.compressedTexSubImage3D(vt,ht,_t,kt,ue,gt,lt,mt,Kt,te.data):B.texSubImage3D(vt,ht,_t,kt,ue,gt,lt,mt,Kt,De,te):b.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ht,_t,kt,gt,lt,Kt,De,te.data):b.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ht,_t,kt,te.width,te.height,Kt,te.data):B.texSubImage2D(B.TEXTURE_2D,ht,_t,kt,gt,lt,Kt,De,te);ut.pixelStorei(B.UNPACK_ROW_LENGTH,Fe),ut.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Yt),ut.pixelStorei(B.UNPACK_SKIP_PIXELS,yi),ut.pixelStorei(B.UNPACK_SKIP_ROWS,Re),ut.pixelStorei(B.UNPACK_SKIP_IMAGES,Tr),ht===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&B.generateMipmap(vt),ut.unbindTexture()},this.initRenderTarget=function(b){Tt.get(b).__webglFramebuffer===void 0&&It.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?It.setTextureCube(b,0):b.isData3DTexture?It.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?It.setTexture2DArray(b,0):It.setTexture2D(b,0),ut.unbindTexture()},this.resetState=function(){X=0,k=0,tt=null,ut.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Gt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Gt._getUnpackColorSpace()}};var{sin:Ai,cos:Jg,sqrt:$g,abs:vs,max:dr,min:Cc,exp:Kg}=Math;function To(n,t,e,i,s){return jg(n,t,e,i,s),n.rend&&vs(t)<=.6&&dr(vs(e),vs(i))<=.4?n.rend.place(s,n.rend.zone(t,e,i),s):s}function jg(n,t,e,i,s){let r=n.strain??0;if(r<=0||vs(t)>.6||dr(vs(e),vs(i))>.4)return s.set(t,e,i);let a=n.dent??0,o=t-.13*Ai(a*1.7+.6),l=r*.55*Ai(a*3.1+1)*o,c=Ai(t*15+a+1.3*Ai(i*23+a)),h=1-r*.34*dr(0,c*Ai(i*19+e*17+a*2.3)),u=e*h,f=i*h,A=Jg(l),g=Ai(l),_=r*($g(o*o+.004)-.0632);return s.set(t+r*.012*Ai(i*41+a),u*A-f*g+.16*Ai(a*2.4+.5)*_,u*g+f*A+(a%2?.44:-.44)*_)}function cd(n,t){let e=0,i=n.length-1;if(t<=n[0][0])return n[0][1];if(t>=n[i][0])return n[i][1];for(;i-e>1;){let l=e+i>>1;n[l][0]<=t?e=l:i=l}let[s,r]=n[e],[a,o]=n[i];return r+(o-r)*(t-s)/(a-s)}var t1=n=>(n=Cc(1,dr(0,n)),n*n*(3-2*n)),e1=2.4;function Cy(n,t,e,i){let s=[...new Set([...Array.from({length:Math.ceil(i*10)+1},(h,u)=>u/10),...n.map(h=>h.t),i])].filter(h=>h<=i).sort((h,u)=>h-u),r=[],a=[],o=0,l=null,c=0;for(let h of s){let u=Cc(1,dr(0,.86-(t+a.reduce((f,A)=>f+A.pull*(1-t1((h-A.t)/e1)),0))/e)/.8);for(r.push([h,l=l===null?u:l+(u-l)*(1-Kg(-(u>l?5:1.6)*(h-c)))]),c=h;o<n.length&&n[o].t<=h;o++)t=n[o].hp,n[o].pull&&a.push(n[o])}return r}var Dy=n=>16*((n.strain>0?Math.round(Cc(1,n.strain)*255)+256*((n.dent??0)%16):0)+4096*(n.refit??0)),Ry=`
vec3 strained(vec3 p,float s,float k){
  float dx=p.x-.13*sin(k*1.7+.6),a=s*.55*sin(k*3.1+1.)*dx;
  float wave=sin(p.x*15.+k+1.3*sin(p.z*23.+k)),blow=1.-s*.34*max(0.,wave*sin(p.z*19.+p.y*17.+k*2.3));
  vec2 q=p.yz*blow;float c=cos(a),n=sin(a),fold=s*(sqrt(dx*dx+.004)-.0632);
  return vec3(p.x+s*.012*sin(p.z*41.+k),q.x*c-q.y*n+.16*sin(k*2.4+.5)*fold,q.x*n+q.y*c+(mod(k,2.)>.5?.44:-.44)*fold);
}`;var Dc=[{half:.205,core:.2,bay:.18,ramp:.191,wide:2.05},{half:.35,core:.3,bay:.274,ramp:.279,wide:2.7},{half:.3,core:.27,bay:.25,ramp:.2,wide:3}],n1={half:.25,core:.27,bay:.25,ramp:.2,wide:3.6},i1=[{half:.18,core:.2,bay:.18,ramp:.18,wide:2.4},{half:.205,core:.2,bay:.2,ramp:.2,wide:2.5},{half:.19,core:.18,bay:.19,ramp:.19,wide:2.4}],jn={x:.04,y:-.004,z:.03,speed:27,until:1.9},Je=n=>n.medic==="carrier"&&!n.f.family,hd=n=>n.medic==="freighter",mi=n=>Je(n)?n1:hd(n)?i1[n.f.family]:Dc[n.f.family],Po=n=>Je(n)?12:hd(n)?13+n.f.family:n.f.family*4+n.rank-1;var Mn=(n,t,e)=>new O(n,t,e),{smoothstep:s1}=Pe,Co=.86;function Ic(n,t,e,i={}){let s=i.split!==void 0?!!i.split:e&&Number.isFinite(n.die),r=i.center?i.center.clone():e?s?Mn(.204,.006,0):Mn(.204,.038,.123):Mn(-.19,0,0),a=i.radius??(s?.181:e?.174:.165),o=(i.axis?i.axis.clone():Mn(.56,.82,-.48)).normalize(),l=i.drift?i.drift.clone():Mn(.009,.018,.011);return{center:r,time:t,radius:a,axis:o,drift:l,bow:s?{pos:Mn(),rot:new ce,length:n.length}:null}}function r1(n,t){return n.radius*s1(t-n.time,0,Co)}function a1(n,t,e){let i=n.breach;return!!i&&e>i.time&&(t.distanceToSquared(i.center)<r1(i,e)**2||i.bow&&e>=i.time+Co&&t.x>i.center.x||!!o1(n,t,e))}var o1=(n,t,e)=>n.loose&&e>=n.loose.from?n.loose.host[n.loose.at(t)]:null;function fd(n,t){let e=Math.max(0,t-n.from),i=e-.9*(1-Math.exp(-e/.9));n.pos.copy(n.base).addScaledVector(n.vel,e);for(let s of n.list)s.q.setFromAxisAngle(s.axis,s.spin*i),s.offset.copy(s.center).applyQuaternion(s.q).negate().add(s.center).addScaledVector(s.drift,i)}var Oy=(n,t,e)=>a1(n,t,e+.12),l1=Mn(.56,.82,-.48).normalize(),Rc=new ce;function pd(n,t){let e=n.breach,{bow:i,time:s}=e,r=Math.max(0,t-s-Co),a=r-.7*(1-Math.exp(-r/.7)),o=.21*Math.log1p(a*.89)+.022*a;Rc.setFromAxisAngle(e.axis||l1,o),i.rot.copy(n.rot).multiply(Rc);let l=(e.center.x+.55)*.55,c=e.drift;i.pos.set(-l,0,0).applyQuaternion(Rc),i.pos.x+=l+(c?c.x:.009)*a,i.pos.y+=(c?c.y:.018)*a,i.pos.z+=(c?c.z:.011)*a,i.pos.multiplyScalar(n.length).applyQuaternion(n.rot).add(n.pos)}function Uy(n,t){let e=n.breach,i=e.sites=[];if(n.model.rim.length)for(let s=0;s<320&&i.length<26;s++){let{point:r,zone:a}=t.pick(n.model.rim);if(i.some(c=>c.point.distanceToSquared(r)<.025**2))continue;let o=e.center.clone().sub(r).normalize();o.addScaledVector(Mn(t()-.5,t()-.5,t()-.5),.85).normalize();let l=Co+(n.rank===4?.242:.115)*i.length+t.range(0,.35);i.push({point:r,n:o,zone:a,delay:l,seed:Math.floor(t()*150),size:t.range(.34,.79)})}}function ud(n,t){for(let{a:e,b:i,box:s}of n){if(!s.containsPoint(t))continue;let r=(t.x-e[0].x)/(i[0].x-e[0].x),a=!0,o=0,l=0;for(let c=0;c<=e.length;c++){let h=c%e.length,u=e[h].y+(i[h].y-e[h].y)*r-t.y,f=e[h].z+(i[h].z-e[h].z)*r-t.z;if(o*f-l*u<0){a=!1;break}o=u,l=f}if(a)return!0}return!1}function Fy(n,t){let{radius:e,center:i}=t,s=new Ks(e,112,64),r=s.attributes.position,a=s.index.array,o=[],l=[],c=n.sections;for(let f=0;f<r.count;f++){let A=Mn().fromBufferAttribute(r,f).add(i);A.inside=ud(c,A),o.push(A)}let h=Mn();function u(f,A){let g=Mn(),_=0,d=1;for(let p=0;p<7;p++){let x=(_+d)*.5;g.lerpVectors(f,A,x),ud(c,g)===f.inside?_=x:d=x}return g}for(let f=0;f<a.length;f+=3){let A=o[a[f]],g=o[a[f+2]],_=o[a[f+1]];if(!A.inside&&!g.inside&&!_.inside)continue;let d=[],p=_,x;for(let y of[A,g,_])y.inside!==p.inside&&(x=u(p,y),d.push(x)),y.inside&&d.push(y),p=y;let w=dd(n.layout,h.copy(A).add(g).add(_).divideScalar(3));x&&l.push({point:x,zone:w}),n.poly(d,4535603,-1-w)}return s.dispose(),l}var{smoothstep:Sn,clamp:Gy}=Pe,c1=(n,t,e)=>new O(n,t,e);var Ad={pincer:{fx:1,fz:1.48,cx:1,cz:1.38,br:1,weave:0},spearhead:{fx:1.58,fz:.42,cx:1.55,cz:.48,br:.84,weave:0},defense:{fx:.34,fz:.72,cx:.25,cz:.45,br:1.24,weave:0},game:{fx:0,fz:0,cx:0,cz:0,br:.42,weave:0},swarm:{fx:1.26,fz:1.08,cx:1.15,cz:1.15,br:.94,weave:26}};function md(n,t,e){let i=n.maneuver,s=n.f.sign,r=Ad[n.f.plan]||Ad.pincer,a=i.flank,o=n.rank<3,l=Sn(t,i.start,i.start+26),c=Sn(t,i.start+28,i.start+59),h=Sn(t,Math.min(n.link.down,n.f.blackout),Math.min(n.link.down,n.f.blackout)+12),u=Sn(t,i.retreat,i.retreat+22),f=Sn(t,i.start-2+i.turn,i.start+18+i.turn)*(1-Sn(t,i.start+52,i.start+84)),A=o?1:n.rank===3?.58:.15;if(i.slot){let d=Sn(t,Math.max(12,i.start-6),i.start+19)*(1-Sn(t,i.lead.die,i.lead.die+10))*(1-h);e.addScaledVector(i.slot,d),e.x-=s*.21*t*d,e.z+=s*t*(1.03*Math.sin(n.yaw)-.82*Math.sin(i.lead.yaw))*d}i.approach&&(e.x-=s*i.approach*(1-Sn(t,1.5,10.5))),e.x+=s*(A*(68*r.fx*l+21*r.cx*c)-u*(n.rank===4?33:81)),e.z+=s*a*A*(91*r.fz*l-134*r.cz*c),r.weave&&(e.z+=A*r.weave*Math.sin(t*.12+n.phase)*l),e.z+=h*A*39*Math.sin(n.phase),e.x+=h*A*29*Math.cos(n.phase);let g=0;for(let{end:d,side:p,evasion:x,hold:w=0}of i.dodges){let y=t-d;if(y<-3.8||y>6+w)continue;let E=Sn(y,-3.8,0)*(1-Sn(y,w,w+6));e.addScaledVector(x,E),g+=p*.31*E}return{yaw:(o?a*(.59*c-.38*l)+h*.54*Math.sin(n.phase):f*r.br*(n.rank===4?.78:1.04)+h*.32*Math.sin(n.phase))+u*.54,bank:g+.19*a*Math.sin(l*Math.PI)*A}}var Do=c1();function gd(n,t,e,i){let s=n.systems?.drive.down??1/0,r=Math.max(0,t-s),a=t-r,o=md(n,a,e.setScalar(0));if(md(n,a-.05,Do.setScalar(0)),Do.subVectors(e,Do).multiplyScalar(20),i.add(Do),t>s){e.addScaledVector(i,r);let l=r-1.6*(1-Math.exp(-r/1.6));o.yaw+=.087*l,o.bank+=.18*Math.sin(l*.17)}return o}var{clamp:ln,lerp:h1,smoothstep:pr}=Pe,cn=(n,t,e)=>new O(n,t,e),Yy=new Set(["driver","swarm","arc","vortex","prism","shard"]);var u1={driver:1.7,arc:.62,vortex:1.05,swarm:0,prism:1.35,shard:0};var qy=6,Qy=12;var zn=(n,t)=>{let e=Math.sin(n*12.9898+t*78.233)*43758.5453;return e-Math.floor(e)},Lc=new ce,gi=cn(),Ro=cn(),ys=cn();function Zy(n,t,e){Lc.copy(n.rot).invert();let i=[.55,.19,mi(n).core].map(r=>1/(r*n.length));gi.subVectors(t,n.pos).applyQuaternion(Lc),gi.set(gi.x*i[0],gi.y*i[1],gi.z*i[2]),ys.subVectors(e,n.pos).applyQuaternion(Lc),ys.set(ys.x*i[0],ys.y*i[1],ys.z*i[2]),Ro.subVectors(ys,gi);let s=ln(-gi.dot(Ro)/Ro.lengthSq(),0,1);return gi.addScaledVector(Ro,s).lengthSq()<1}function Jy(n,t){let e=n.gun.model;if(n.kind==="swarm"||n.kind==="shard"){let i=e.ramp??[.16,.045,.2];return t.set(i[0]-.02*(n.pack??0),i[1]+.012,n.side*(i[2]+.02))}if(n.kind==="arc"){let i=Math.max(0,(e.turrets??[]).findIndex((s,r)=>s==="ion"&&e.pivots[r].y>0));return t.copy(e.pivots[i]).y+=.045,t}if(!e.prow){let i=e.geo.attributes.position,s=e.prow=cn(-1,0,0);for(let r=0;r<i.count;r++)Math.abs(i.getZ(r))<.035&&i.getX(r)>s.x&&s.set(i.getX(r),i.getY(r),0)}return t.copy(e.prow).x+=n.kind==="vortex"?.05:.014,t}var xd=cn(),Io=cn(),Lo=cn(),Bc=[0,0];function Md(n,t){return Bc[0]=n.t+t*.045,Bc[1]=n.end+t*.037,Bc}var Oc=1/1.55,$y=(n,t,e)=>((e-n.t)/Oc+zn(n.seed+13,t))%1;function Ky(n,t){let[e,i]=Md(n,t),s=[],r=e+(i-e)*.4,a=e+(i-e)*.86;for(let o=Math.ceil((r-n.t)/Oc+zn(n.seed+13,t));;o++){let l=n.t+(o-zn(n.seed+13,t))*Oc;if(l>=a)return s;s.push(l)}}function jy(n,t,e,i,s,r){let[a,o]=Md(n,s),l=n.target,c=ln((i-a)/(o-a),0,1),h=zn(n.seed,s+1),u=zn(n.seed+3,s+7),f=l.length,A=pr(c,.83,1),g=n.side*(1.7+h*.5)*(c-.3)*9.2+n.seed+s*.22;xd.set(Math.cos(g)*(.62+.05*u)*f,(Math.sin(g*1.31+h*6)*.13+.17*(n.pack%2?1:-1))*f,Math.sin(g)*(.36+.09*h)*f+Math.sign(Math.sin(g))*4).applyQuaternion(l.rot).add(l.pos);let _=pr(c,.02,.42);Io.set(.18,(u-.5)*.55,n.side*(.62+.3*h)).applyQuaternion(n.gun.rot).multiplyScalar(n.gun.length*.62),Lo.copy(t).addScaledVector(Io,1-(1-ln(c*4.6,0,1))**2),r.lerpVectors(Lo,xd,_);let d=Math.sin(_*Math.PI)*9+2.1;return r.x+=d*Math.sin(i*2.3+h*17),r.y+=d*Math.sin(i*2.9+u*23),r.z+=d*Math.cos(i*2.1+h*31),r.lerp(e,A*A)}var tM=(n,t)=>zn(n.seed+9,t)<.2?h1(.44,.8,zn(n.seed+5,t)):1;function eM(n,t,e,i,s){let r=ln((i-n.t)/(n.end-n.t),0,1);return s.lerpVectors(t,e,r*r*(1.6-.6*r)*.82+r*.18)}var nM=(n,t)=>n.gun.length*.028+pr(t,0,.5)*(6.5+n.gun.length*.018),_d=cn(),Ms=cn(),fr=cn(),vd=cn();function iM(n,t,e,i,s){let r=n.gun.length,a=ln((i-n.t)/u1.prism+1,0,1),o=1-(1-a)**3;_d.set(1,0,0).applyQuaternion(n.gun.rot),s[0].copy(t).addScaledVector(_d,(r*.16+7)*o),Ms.subVectors(e,s[0]);let l=Math.max(1,Ms.length());Ms.divideScalar(l),fr.set(0,1,0).cross(Ms).normalize(),vd.crossVectors(Ms,fr);let c=ln(l*.085,8,20)*o,h=n.seed+(i-n.t)*.55*n.side;for(let u=0;u<3;u++){let f=h+u*Math.PI*2/3;s[u+1].copy(s[0]).addScaledVector(Ms,ln(l*.2,16,46)*o).addScaledVector(fr,Math.cos(f)*c).addScaledVector(vd,Math.sin(f)*c)}return s}function sM(n,t,e,i,s){let r=n.target,a=pr(e,n.t,n.end);if(n.shield?.deflect){let o=r.fieldSize;return fr.copy(n.hit.spots[i]).divide(o).setY(0).normalize(),s.copy(n.shield.local).divide(o).lerp(fr,(1-a)*.45).normalize().multiply(o),s.multiplyScalar(r.length).applyQuaternion(r.rot).add(r.pos)}return s.copy(n.hit.spots[i]).multiplyScalar(r.length).applyQuaternion(r.rot).add(r.pos),s.lerp(t,a)}var d1=(n,t)=>n.t+t*.055,Sd=(n,t)=>n.end-1.14+t*.052,f1=(n,t)=>Sd(n,t)+.3,rM=(n,t)=>n.end+t*(n.shield?.deflect?.013:.075);function yd(n,t,e){let i=n.target;if(n.shield?.deflect){if(e.copy(n.shield.local),t){let s=i.fieldSize,r=ln(n.hit.needles[t-1].x/s.x,-.9,.9);e.divide(s),e.x=0,e.lengthSq()<.01&&e.set(0,1,0),e.setLength(Math.sqrt(1-r*r)).setX(r).multiply(s)}}else e.copy(t?n.hit.needles[t-1]:n.hit.local);return e.multiplyScalar(i.length).applyQuaternion(i.rot).add(i.pos)}var Nc=cn();function p1(n,t,e){let i=t%2?-1:1,s=Math.ceil(t/2);return e.set(ln(n.at+i*s*.075,-.5,.5),.5+.07*Math.cos(s*1.3+n.seed),n.side*(.3+.05*Math.sin(t*2.1)))}function aM(n,t,e,i,s){if(e>=f1(n,i))return yd(n,i,s);let r=n.target,a=d1(n,i),o=n.end-1.55,l=ln((e-a)/(o-a),0,1);p1(n,i,Nc).multiplyScalar(r.length).applyQuaternion(r.rot).add(r.pos),Io.set(.1+.2*zn(n.seed,i),.45+.35*zn(n.seed+3,i),(Je(n.gun)?n.side:i%2?-1:1)*(.15+.4*zn(n.seed+7,i))).applyQuaternion(n.gun.rot).multiplyScalar(n.gun.length*.4),Lo.copy(t).addScaledVector(Io,1-(1-ln(l*3.6,0,1))**2),s.lerpVectors(Lo,Nc,pr(l,.06,1));let c=ln((e-Sd(n,i))/.3,0,1);return c?s.lerp(yd(n,i,Nc),c*c):s}var{clamp:Oo,smoothstep:A1}=Pe,ws=(n,t,e)=>new O(n,t,e);var Uc=176;var m1=[.2,.31,.26],g1=[.17,.2,.18],Ar=ws(),mr=ws(),x1=ws();function bd(n,t,e,i,s,r,a,o,l=x1){let c=n.length*.34,h=s.length*.34,u=t.x-r.x,f=t.y-r.y,A=t.z-r.z,g=e.x*a.x+e.y*a.y+e.z*a.z,_=e.x*u+e.y*f+e.z*A,d=a.x*u+a.y*f+a.z*A,p=1-g*g,x=p>.01?Oo((g*d-_)/p,-c,c):0,w=Oo(d+g*x,-h,h);x=Oo(g*w-_,-c,c),Ar.copy(t).addScaledVector(e,x),mr.copy(r).addScaledVector(a,w),l.subVectors(mr,Ar);let y=l.length();return y<.001?l.set(0,n.id<s.id?1:-1,0):l.divideScalar(y),y-wd(n,e,i,l)-wd(s,a,o,l)}function wd(n,t,e,i){let s=t.dot(i),r=e.dot(i),a=Math.sqrt(Math.max(0,1-s*s-r*r));return n.length*Math.hypot(s*.17,r*g1[n.f.family],a*(Je(n)?mi(n).half:m1[n.f.family]))}function _1(n,t,e,i){let s=Oo(t+1,1,Uc-3),r=Math.min(Math.floor(s),Uc-3),a=s-r,o=1-a,l=o*o*o/6,c=(3*a*a*a-6*a*a+4)/6,h=(3*o*o*o-6*o*o+4)/6,u=a*a*a/6,f=-o*o/2,A=(3*a*a-4*a)/2,g=-(3*o*o-4*o)/2,_=a*a/2,d=(r-1)*3;e.x+=l*n[d]+c*n[d+3]+h*n[d+6]+u*n[d+9],e.y+=l*n[d+1]+c*n[d+4]+h*n[d+7]+u*n[d+10],e.z+=l*n[d+2]+c*n[d+5]+h*n[d+8]+u*n[d+11],i.x+=f*n[d]+A*n[d+3]+g*n[d+6]+_*n[d+9],i.y+=f*n[d+1]+A*n[d+4]+g*n[d+7]+_*n[d+10],i.z+=f*n[d+2]+A*n[d+5]+g*n[d+8]+_*n[d+11]}var Bo=ws(),No=ws(),se={bank:0,yaw:0,pitch:0,charge:0,turn:0,run:ws()};function Ed(n,t,e,i){se.bank=se.yaw=se.pitch=se.charge=0;let s=n.systems?.drive.down??1/0,r=Math.min(t,s);if(Bo.setScalar(0),No.setScalar(0),_1(n.lane,r,Bo,No),t>s&&Bo.addScaledVector(No,t-s),e.add(Bo),i.add(No),n.shoves)for(let o of n.shoves){let l=t-o.t;if(l<=0)continue;let c=Math.exp(-l/o.tau);e.addScaledVector(o.push,o.tau*(1-c)),(!n.ram||t<n.ram.from)&&i.addScaledVector(o.push,c),se.yaw+=o.yaw*(1-Math.exp(-l/2.6)),se.bank+=o.roll*Math.sin(l*1.15)*Math.exp(-l/3.4)}let a=n.ram;if(a&&t>a.from){let o=a.to-a.from,l=Math.min(1,(t-a.from)/o);e.addScaledVector(a.delta,l**2.2),se.run.copy(i).addScaledVector(a.delta,2.2/o),i.addScaledVector(a.delta,2.2*l**1.2/o),se.charge=A1(l,0,.82),se.bank+=.5*Math.sin(l*5.2)*l*(1-l*.4)}return se}var uM=new Float32Array(Uc*3);var v1=[[28,32,37,47,140,47,37,32,28,35,40,59,151,163,64,65,44,39,81,82,63,151,155,68,65,47,155,81,82,63,140,150,67,59,47,155,49,53,66,65,138,65,59,50,65,39,50,64,73,66,74,58,50,43,37,42,104,146,63,146,104,47,42,37,52,64,116,51,116,64,48,41,35,42,57,112,44,45,44,43,39,47,51,52,44,42,51,52,51,47,47,62,64,47,41,51,64,62,47,29,31,42,48,51,51,30,29,31,19,31,42,48,44,42,26,25,23],[35,39,46,138,60,138,46,39,35,49,57,147,157,93,157,147,59,48,106,90,143,154,91,154,143,59,52,106,90,134,148,89,148,134,57,52,58,63,74,95,95,99,69,57,50,44,53,70,74,92,96,65,54,48,45,51,104,146,90,146,104,50,45,46,51,64,116,87,116,64,50,46,44,44,58,112,78,85,51,47,41,60,62,59,56,65,72,58,62,60,61,66,69,94,124,87,62,66,61,40,68,64,126,153,126,67,68,44,32,35,47,121,144,121,54,39,36],[48,77,90,141,155,141,90,77,48,67,71,93,150,160,150,90,77,63,106,110,100,128,145,128,95,77,66,144,148,97,162,153,162,97,75,69,90,98,101,162,153,162,104,75,70,64,75,94,160,153,162,96,73,68,69,73,140,181,153,181,140,77,66,69,69,95,162,153,162,97,73,65,66,76,115,203,153,159,92,69,64,67,68,88,162,153,159,83,68,67,67,71,84,109,109,109,84,71,67,19,15,13,104,112,104,13,15,19,19,15,14,98,101,98,14,15,19],[39,44,56,128,182,128,66,44,39,55,63,74,149,192,149,78,65,51,56,59,82,152,178,152,81,60,53,50,59,84,173,190,173,83,61,54,56,84,116,173,180,173,82,61,57,49,68,116,173,189,173,80,60,53,56,68,116,180,151,180,92,59,52,54,70,116,173,150,173,83,56,53,55,84,116,213,189,173,72,55,54,62,64,84,173,148,173,69,64,62,62,66,88,173,178,173,63,66,62,42,69,64,147,177,147,53,69,38,27,58,64,95,140,48,42,33,31],[36,0,0,0,0,282,0,0,0,157,44,33,33,36,249,23,23,23,139,42,35,29,26,233,24,25,83,101,43,72,109,112,213,35,39,103,56,37,34,109,152,196,39,45,104,31,31,30,99,135,176,43,50,53,25,25,133,153,142,156,133,48,51,21,23,21,148,131,148,126,43,46,23,24,22,22,100,119,75,35,36,39,42,47,59,74,80,52,62,37,48,51,55,60,64,60,54,62,47,29,28,36,33,26,21,0,0,0,0,0,0,0,0,0,0,0,0],[38,126,0,78,88,63,0,126,0,55,116,51,78,89,62,52,116,27,52,78,58,65,76,69,58,75,30,48,46,45,70,83,50,41,45,47,44,42,45,128,169,41,45,51,55,38,37,36,34,199,41,48,57,60,31,31,30,185,273,185,46,54,57,27,28,40,180,268,180,41,48,51,28,29,51,124,260,137,35,40,41,39,42,48,79,248,59,48,41,37,48,51,55,60,220,59,54,50,47,30,23,34,28,194,0,0,0,0,0,0,0,0,99,0,0,0,0],[41,32,32,81,109,101,76,32,32,69,68,50,41,178,151,43,35,35,67,68,178,137,237,200,44,45,46,66,119,117,75,276,53,57,63,66,62,77,79,129,285,56,62,70,74,57,56,69,50,286,58,66,76,79,48,48,46,257,281,240,62,72,74,42,44,40,226,267,226,56,64,66,42,43,38,37,245,40,48,53,55,44,43,46,203,224,61,48,41,40,48,51,55,167,195,59,54,50,47,35,28,0,43,167,0,0,0,0,0,0,0,109,121,0,0,0,0],[39,22,22,22,105,22,22,22,22,60,233,42,32,177,30,37,35,30,57,212,126,118,220,51,34,35,35,54,57,185,107,258,52,46,51,54,50,49,158,133,283,46,51,58,62,44,43,93,106,302,63,54,63,67,37,37,36,262,307,262,52,60,63,32,33,31,250,301,250,46,54,56,33,34,30,30,291,33,40,44,46,39,42,48,59,273,61,48,41,37,48,51,55,60,237,59,54,50,47,32,24,0,42,197,0,0,0,0,0,0,0,0,131,0,0,0,0],[40,39,41,75,38,42,19,19,43,50,60,29,78,106,30,22,22,42,65,63,50,77,109,9,6,42,49,63,65,53,71,121,14,33,60,54,62,63,52,40,109,24,46,59,60,60,60,50,133,105,133,47,59,58,58,56,47,160,96,160,46,57,56,56,51,43,155,85,155,43,54,54,54,47,39,122,37,28,40,50,52,49,63,36,28,37,28,36,48,50,52,63,44,15,12,18,44,62,52,28,37,35,21,8,5,24,31,33,21,18,3,4,5,4,3,22,25],[0,0,0,114,120,0,0,0,0,5,5,119,102,109,2,2,1,1,9,10,127,110,106,109,112,5,5,30,134,131,115,112,111,110,24,22,21,136,132,111,107,107,116,19,17,23,25,123,148,105,148,115,20,18,30,32,182,175,104,175,182,109,22,14,15,163,160,97,160,163,105,13,9,10,101,157,93,94,106,6,5,77,68,93,92,102,89,99,68,77,80,85,73,85,83,82,45,85,80,56,31,35,77,84,72,35,31,56,0,0,0,61,68,0,0,0,0],[103,90,0,0,143,154,0,0,0,115,87,26,21,140,129,5,4,4,134,161,14,0,190,146,150,0,0,131,162,19,183,192,143,151,0,0,129,99,27,22,134,134,147,5,5,124,94,35,192,130,192,106,93,11,121,86,28,237,127,237,104,92,5,118,38,33,221,119,221,101,91,8,100,30,25,167,113,106,96,88,2,95,77,26,19,116,98,90,85,95,98,87,0,63,98,86,0,95,98,74,0,0,0,95,0,0,0,74,0,0,0,0,77,0,0,0,0],[34,56,29,118,136,107,12,29,34,93,44,31,83,121,101,25,31,28,117,50,40,37,112,37,40,50,90,116,52,42,92,117,92,42,169,107,113,176,216,90,254,256,42,187,106,110,185,216,261,254,260,217,185,103,107,175,213,248,254,255,207,183,101,92,42,191,171,113,171,191,169,98,81,39,32,149,97,29,32,39,84,83,72,30,27,100,27,29,72,83,86,88,23,22,83,22,23,88,86,62,21,17,15,75,15,16,21,62,12,12,10,9,61,9,10,12,11],[42,46,60,144,218,144,60,46,42,51,63,79,191,224,191,79,63,51,56,59,79,221,236,216,79,59,51,54,55,250,229,236,180,73,55,54,87,86,79,221,235,216,79,86,87,87,86,79,216,235,216,79,86,87,54,61,82,216,235,216,82,61,54,0,0,0,216,235,216,72,53,47,0,0,0,210,236,210,72,53,47,0,0,0,216,236,216,0,0,0,0,0,0,216,236,216,0,0,0,0,0,0,216,245,216,0,0,0,0,0,0,117,227,117,0,0,0],[65,70,80,114,123,114,80,70,65,67,85,112,141,140,141,110,83,67,66,82,88,167,154,167,88,82,65,35,72,103,159,147,159,103,72,35,105,119,165,188,168,167,104,73,62,35,72,103,159,168,159,103,72,35,35,72,103,159,147,159,103,72,35,32,114,128,167,168,167,92,70,32,35,72,103,159,147,159,103,72,35,35,72,103,159,147,159,103,72,35,62,70,98,167,155,167,98,70,62,65,75,88,85,97,85,88,75,56,70,76,73,86,86,86,77,59,54],[66,183,67,66,61,120,115,48,46,75,136,136,88,98,124,143,58,55,76,111,82,82,78,174,166,60,56,74,67,111,152,166,205,135,5,5,78,73,105,157,160,222,132,0,0,82,78,111,152,164,222,138,0,0,82,74,117,164,170,219,131,0,0,84,69,114,163,166,212,145,85,0,81,74,117,152,166,197,139,65,0,75,63,112,154,162,177,132,48,0,88,72,81,48,140,148,32,11,10,98,76,81,87,108,112,40,36,34,41,34,43,49,87,79,26,25,24],[26,44,46,83,128,131,29,28,48,110,113,103,153,123,142,103,112,53,122,101,49,133,170,134,49,101,122,123,12,102,15,177,15,14,12,122,123,109,126,155,178,163,111,88,123,123,92,123,146,179,149,126,90,123,122,92,129,143,179,145,135,85,121,122,95,133,145,179,143,115,97,122,121,89,139,147,179,148,116,97,121,119,85,111,169,174,150,115,96,118,116,95,77,125,167,129,85,77,112,108,74,67,73,89,72,67,70,105,51,49,51,56,66,44,47,49,50]];function Fc(n,t,e,i){let s=Math.max(0,Math.min(12,Math.round((t+.45)/.075)))*9,r=v1[Po(n)],a=Math.atan2(Math.abs(i),e)/(Math.PI/8),o=Math.max(0,Math.min(7,Math.floor(a)));return(r[s+o]+(r[s+o+1]-r[s+o])*(a-o))/1e3*n.length}var y1=[[0,-340,-20,0,60,0,-420,0,0,40,0,-480,0,0,30,1,-380,10,-110,40,1,-350,0,-40,50,1,-330,10,-120,40,1,-420,0,-40,30,1,-430,10,-130,20,2,-330,10,120,40,2,-380,10,120,40,2,-350,0,40,40,2,-400,0,40,40,2,-440,10,120,20,3,-310,40,10,20,3,-350,40,20,10,3,-320,40,-30,10,4,-180,-10,0,70,4,-270,-10,0,60,4,-100,-10,0,40,5,-290,10,-120,40,5,-160,0,-40,50,5,-210,10,-110,30,5,-270,0,-40,30,5,-100,-10,-40,30,5,-230,0,-40,30,6,-260,10,110,40,6,-180,0,40,50,6,-190,10,120,30,6,-260,-10,40,30,6,-100,-10,40,30,7,-270,40,0,40,7,-210,40,0,40,7,-310,40,-30,20,7,-160,40,-20,10,7,-160,40,20,10,8,30,0,0,40,8,-40,0,0,40,8,90,-10,0,40,8,0,-30,-30,20,9,10,40,-90,30,9,0,-40,-110,30,9,10,-20,-50,30,9,40,-40,-90,30,9,-50,0,-40,30,9,40,20,-40,30,10,10,40,90,30,10,10,-40,100,30,10,30,-20,50,30,10,-20,20,40,30,10,40,20,40,30,10,50,40,110,20,11,40,40,20,10,11,0,40,30,10,11,60,40,20,10,11,-70,40,20,10,11,30,40,-30,10,11,0,40,-30,10,12,250,-10,0,40,12,150,0,0,40,12,300,0,0,40,12,200,0,0,40,13,170,30,-90,20,13,150,20,-40,20,13,130,30,-90,20,13,180,-10,-40,10,13,230,-10,-40,10,13,260,-10,-40,10,14,160,30,80,20,14,150,20,40,20,14,190,20,80,20,14,130,30,90,20,14,190,0,40,10,14,290,-50,40,10,15,280,40,20,20,15,280,40,-30,20,15,240,40,-20,10,15,240,40,10,10,15,170,40,-10,10,16,330,-10,0,40,16,410,0,-10,30,16,470,0,-10,30,16,390,0,30,20,16,430,10,30,20,16,310,30,-20,20,17,340,0,-40,20,17,380,0,-40,20,17,420,0,-40,10,17,310,30,-40,10,17,320,-40,-40,10,17,450,0,-40,10,18,390,0,40,10,18,420,0,40,10,18,350,-10,40,10,18,400,20,40,10,18,370,-10,40,10,18,350,10,40,10,19,310,40,20,20,19,310,40,-30,20],[0,-360,0,0,50,0,-420,0,0,50,0,-300,-10,0,50,0,-480,0,0,30,1,-340,-60,-110,40,1,-350,0,-50,40,1,-390,60,-110,30,1,-400,-60,-110,30,1,-340,60,-110,40,1,-410,-10,-50,30,2,-350,-60,100,30,2,-380,50,100,30,2,-350,-10,50,40,2,-330,60,110,30,2,-300,-60,100,30,2,-410,-60,100,30,3,-320,50,30,10,3,-320,50,-30,10,3,-320,50,0,10,3,-350,50,30,10,4,-250,20,0,80,4,-140,0,20,60,4,-80,0,-20,50,5,-170,0,-60,40,5,-280,-60,-110,40,5,-290,0,-50,40,5,-300,50,-100,30,5,-240,50,-100,30,5,-90,-10,-60,40,6,-160,0,50,50,6,-260,60,110,30,6,-250,-60,100,30,6,-270,-10,50,40,6,-90,-20,70,30,6,-200,60,100,20,7,-250,50,-10,50,7,-180,50,0,30,7,-300,80,0,20,7,-310,50,-20,20,8,60,0,0,50,8,-50,0,0,50,8,10,0,40,50,8,10,0,-40,50,8,120,-10,0,40,9,20,-30,-80,40,9,30,40,-100,30,9,-50,-10,-60,40,9,60,0,-50,40,9,0,40,-70,30,9,-10,40,-120,20,10,0,-30,80,40,10,10,40,100,30,10,60,-20,70,30,10,30,20,50,30,10,40,-40,110,30,10,-60,0,50,40,12,250,-20,0,50,12,130,0,-10,50,12,190,0,0,40,12,310,-10,20,60,12,280,30,-30,30,13,270,-10,-50,30,13,140,-20,-60,20,13,140,30,-90,20,13,190,-20,-60,20,13,180,30,-90,20,13,220,-10,-50,20,14,310,0,60,40,14,160,30,80,20,14,160,-20,60,20,14,210,-20,50,20,14,260,-10,50,30,14,320,-10,110,20,15,240,50,-20,10,15,270,50,-20,10,15,240,50,10,10,15,270,50,10,10,15,290,50,-20,10,15,290,50,10,10,16,350,0,-30,70,16,430,0,10,40,16,490,0,-20,30,16,490,-10,30,30,17,350,0,-70,50,17,460,0,-70,40,17,390,-10,-120,30,17,350,0,-130,30,17,410,0,-60,40,17,450,-10,-120,20,18,350,0,70,50,18,420,-10,110,40,18,450,0,70,40,18,360,0,130,30,18,490,0,100,20,19,320,50,-30,20,19,310,50,10,10,19,340,50,30,10,19,350,50,-30,10,19,310,50,30,10,19,330,50,0,10],[0,-320,20,10,90,0,-410,-10,-20,50,0,-410,-10,50,50,0,-450,40,-40,30,0,-450,40,30,30,0,-470,-50,-50,20,1,-420,0,-110,50,1,-360,0,-110,50,1,-490,0,-110,30,1,-310,-10,-70,60,2,-360,0,100,50,2,-430,0,110,50,2,-300,0,70,60,2,-490,0,110,30,3,-320,60,20,50,3,-440,60,40,20,3,-440,60,-50,20,3,-490,60,-50,10,3,-490,60,40,10,3,-410,60,-20,10,4,-200,10,0,90,4,-100,0,-10,70,4,-300,20,0,90,5,-230,0,-80,70,5,-130,-10,-80,70,5,-310,0,-70,70,5,-140,50,-140,20,5,-190,50,-140,20,5,-250,-50,-140,20,6,-120,0,70,70,6,-250,0,70,70,6,-60,-30,120,40,6,-200,40,130,30,6,-160,-40,130,30,6,-220,-50,140,20,7,-210,60,-20,60,7,-270,60,20,70,7,-220,130,20,30,7,-240,130,-20,30,7,-140,60,30,30,7,-140,60,-30,30,8,10,0,10,70,8,110,0,0,70,8,-70,0,-20,70,8,50,0,-60,70,9,60,0,-70,70,9,-20,10,-90,60,9,10,-50,-120,50,9,20,50,-130,40,9,-70,-30,-120,40,9,100,-40,-130,30,10,30,0,80,60,10,-20,50,120,40,10,120,0,70,70,10,0,-50,120,50,10,30,50,130,40,10,-60,0,70,70,11,-70,60,-50,10,11,-40,60,-50,10,11,-20,60,-30,10,11,-60,60,-20,10,11,-40,60,0,10,11,-60,60,20,10,12,250,0,-10,70,12,150,0,-10,70,12,190,0,60,60,13,180,20,-90,60,13,260,-10,-70,50,13,110,0,-90,50,13,200,-40,-130,30,13,130,50,-140,30,13,170,70,-180,20,14,180,10,80,60,14,270,-10,70,50,14,190,-40,130,30,14,150,50,130,30,14,220,40,130,30,14,130,60,80,20,15,150,60,60,20,15,130,60,-50,10,15,150,60,-20,10,15,240,60,-20,10,15,270,60,-20,10,15,240,60,10,10,16,320,0,-10,70,16,430,0,-60,30,16,490,0,-60,30,16,390,-10,60,20,16,440,-10,60,20,16,490,0,60,20,17,350,0,-80,40,17,440,0,-70,40,17,300,20,-70,40,17,310,-30,-80,30,17,390,-30,-80,20,17,390,30,-80,20,18,360,0,80,40,18,440,0,70,30,18,320,30,70,30,18,410,-30,70,20,18,410,30,70,20,18,330,-40,70,20,19,300,60,-20,10,19,320,60,0,10,19,300,60,20,10,19,320,60,-30,10,19,320,60,20,10],[0,-380,0,30,60,0,-390,0,-40,60,0,-320,0,-10,60,0,-450,-10,40,40,0,-310,-10,60,40,1,-350,0,-150,50,1,-430,0,-140,40,1,-400,-10,-80,20,1,-340,-10,-80,20,1,-480,0,-140,20,1,-400,-30,-170,20,2,-390,0,140,40,2,-440,0,140,40,2,-330,0,140,40,2,-360,-10,80,30,2,-280,-20,140,30,2,-310,-10,80,20,4,-190,10,-30,60,4,-280,0,-20,60,4,-120,0,40,60,4,-230,-10,50,50,4,-110,0,-30,60,5,-230,-20,-150,40,5,-150,-20,-150,40,5,-300,20,-130,30,5,-110,20,-140,40,5,-210,0,-80,40,5,-290,-20,-140,30,6,-210,10,120,40,6,-80,0,120,40,6,-120,20,140,40,6,-260,-20,150,40,6,-180,-20,150,40,6,-110,-30,150,30,7,-230,70,-50,30,7,-160,70,-50,30,7,-200,120,-50,20,7,-250,110,-50,20,7,-200,70,30,10,7,-200,70,60,10,8,-30,0,-10,60,8,90,0,20,60,8,40,0,-50,60,8,20,0,40,60,8,-60,20,50,40,9,0,-30,-130,60,9,40,30,-140,50,9,80,-20,-150,40,9,-80,-20,-150,40,9,-20,40,-150,40,9,40,0,-80,60,10,30,-30,130,60,10,-10,30,110,50,10,120,-30,140,30,10,50,40,140,40,10,130,20,140,40,10,-40,-30,140,30,11,-40,60,40,10,11,40,60,40,10,11,-70,60,10,10,11,-20,60,10,10,11,10,60,10,10,11,60,60,10,10,12,240,0,10,70,12,130,0,0,60,12,180,0,-50,50,12,300,-10,-40,50,12,170,0,60,40,13,150,30,-140,40,13,160,-20,-150,40,13,240,-30,-140,30,13,230,20,-140,30,13,280,-30,-140,30,13,110,-30,-140,30,14,140,30,140,40,14,210,20,130,30,14,290,-20,140,30,14,190,-30,140,30,14,270,20,140,30,14,250,-30,130,30,15,190,60,60,20,15,140,60,70,20,15,120,70,30,10,15,190,70,20,10,15,140,70,10,10,15,160,70,30,10,16,320,0,0,60,16,450,0,0,30,16,400,0,10,30,16,500,0,0,20,16,430,40,30,20,16,380,30,30,30,17,340,-20,-130,30,17,320,20,-130,30,17,370,20,-140,30,17,400,-30,-130,20,17,300,-30,-140,30,17,290,30,-170,20,18,350,20,130,30,18,360,-20,130,30,18,410,-30,120,20,18,450,10,110,10,18,400,20,110,10,18,420,20,130,10,19,310,60,-10,10,19,330,60,10,10,19,330,60,-20,10,19,300,60,10,10,19,350,60,10,10],[0,-360,0,0,30,0,-320,10,0,30,0,-420,0,0,20,1,-430,-90,-260,20,1,-460,-90,-260,20,1,-390,-80,-240,10,1,-360,-80,-230,10,2,-450,-90,260,20,2,-320,-70,220,20,2,-420,-90,250,20,2,-360,-80,230,10,2,-390,-80,240,10,3,-300,70,0,10,3,-300,100,0,10,3,-360,40,0,10,3,-330,40,0,10,3,-300,40,0,10,3,-330,80,0,10,4,-210,10,-10,60,4,-130,-10,0,40,4,-280,0,0,30,4,-80,-10,0,40,4,-280,-60,0,20,4,-250,10,50,30,5,-150,-50,-160,30,5,-190,20,-90,20,5,-150,10,-100,30,5,-200,-60,-170,30,5,-230,10,-80,20,5,-260,-70,-190,20,6,-100,-50,140,40,6,-150,10,110,30,6,-180,-60,170,30,6,-220,10,80,20,6,-60,10,100,30,6,-250,-70,190,20,7,-230,60,0,20,7,-190,40,0,20,7,-270,50,0,10,7,-260,80,-10,10,7,-240,40,40,10,7,-210,40,40,10,8,-50,-20,0,30,8,20,-10,0,30,8,80,-10,0,30,8,-20,10,0,20,8,-10,-40,0,20,8,120,-20,50,20,9,30,-30,-100,40,9,-10,40,-110,40,9,-20,-30,-110,50,9,60,40,-110,40,9,-100,-50,-140,40,9,80,-30,-90,40,10,50,-30,100,40,10,-10,-40,110,50,10,0,40,110,40,10,100,0,90,40,10,50,50,100,30,10,-40,10,100,40,12,270,0,0,50,12,200,0,0,30,12,140,-10,0,30,12,190,-10,40,30,12,190,-10,-40,30,12,130,-20,-50,20,13,140,-20,-70,40,13,210,-10,-60,30,13,100,-40,-100,30,13,110,0,-110,20,14,150,-20,70,30,14,200,-20,60,30,14,120,-40,90,20,14,240,-10,60,10,15,270,40,-30,10,15,260,40,0,10,15,280,40,20,10,15,290,40,-10,10,16,320,0,-10,30,16,320,0,30,20,16,300,0,-50,20,16,360,20,0,10,16,360,0,-20,10,16,350,0,20,10],[0,-320,10,-10,40,0,-390,0,0,30,0,-390,0,60,30,0,-330,0,40,30,0,-410,0,-60,30,0,-430,0,60,30,1,-400,0,-70,30,1,-460,0,-70,20,1,-340,0,-70,20,2,-400,0,70,20,2,-450,0,70,20,2,-350,0,70,20,3,-360,60,-40,10,3,-330,60,-30,10,3,-390,80,-40,10,3,-410,100,-40,10,3,-340,60,30,10,3,-300,60,30,10,4,-190,0,-10,50,4,-100,-10,0,40,4,-280,0,-20,50,4,-190,10,50,30,4,-270,0,50,20,4,-140,10,50,20,5,-110,10,-120,30,5,-190,10,-70,30,5,-160,10,-130,20,5,-140,20,-80,20,5,-120,10,-170,20,5,-110,10,-80,20,6,-60,0,130,40,6,-110,10,130,30,6,-190,10,70,30,6,-160,10,120,20,6,-130,20,80,20,6,-90,10,180,20,8,-30,-10,0,40,8,30,-20,0,40,8,100,-10,0,40,8,-80,-30,0,40,8,120,10,40,30,9,10,50,-150,40,9,-50,0,-140,50,9,20,-50,-150,40,9,70,30,-140,30,9,70,-40,-140,30,9,60,20,-270,20,10,30,40,140,40,10,40,-40,140,40,10,-50,0,140,50,10,90,10,130,30,10,-10,-70,130,30,10,100,-40,130,30,12,260,0,0,50,12,150,0,0,30,12,190,0,-10,30,12,120,10,-50,30,12,150,10,50,20,12,200,0,50,20,13,200,10,-100,30,13,240,10,-230,30,13,110,-10,-130,30,13,150,20,-90,20,13,170,10,-250,20,13,240,10,-150,20,14,210,10,130,30,14,290,0,200,30,14,220,10,230,30,14,170,10,90,20,14,160,10,130,20,14,170,10,240,20,16,320,0,-10,30,16,320,0,30,20,16,300,-20,-40,20,16,440,0,60,10,16,360,20,10,10,16,440,0,-60,10,17,350,0,-170,30,17,300,0,-200,30,17,400,0,-120,30,17,430,-10,-80,20,18,360,0,160,30,18,400,0,120,30,18,430,-10,80,20],[0,-310,10,-10,60,0,-400,0,-10,30,0,-440,-30,70,30,0,-310,10,70,30,0,-440,-10,-80,30,0,-380,40,0,20,1,-360,-20,-150,30,1,-410,-10,-110,30,1,-340,10,-180,30,1,-300,140,-100,20,1,-330,160,-110,20,1,-310,20,-100,20,2,-310,-10,180,40,2,-390,-10,120,30,2,-270,10,220,40,2,-360,0,150,30,2,-300,10,110,20,2,-420,-20,90,30,3,-270,110,80,20,3,-350,60,-10,10,3,-320,60,-10,10,3,-300,60,0,10,3,-350,60,10,10,3,-330,60,10,10,4,-160,0,0,70,4,-260,-10,0,50,4,-80,-10,0,60,4,-310,10,-80,30,4,-190,10,-80,30,4,-190,10,80,30,5,-150,10,-250,50,5,-280,-20,-210,40,5,-290,0,-160,40,5,-210,-10,-220,40,5,-230,10,-150,30,5,-190,10,-110,30,6,-130,-20,250,40,6,-90,10,250,50,6,-190,0,240,50,6,-260,0,210,40,6,-60,0,180,40,6,-130,10,130,20,7,-230,80,-60,20,7,-210,60,30,30,7,-240,90,60,20,7,-260,100,-80,20,7,-210,60,-30,20,7,-270,60,0,10,8,0,-10,0,50,8,70,-10,0,50,8,-70,-30,-10,50,8,-50,30,-10,30,9,20,-30,-210,60,9,-60,10,-250,50,9,0,70,-190,40,9,40,40,-210,60,9,-40,10,-180,40,9,10,-100,-180,30,10,100,0,220,50,10,20,-20,220,60,10,30,60,190,40,10,20,-100,180,30,10,80,-50,190,40,10,-40,-30,170,40,12,250,0,10,50,12,150,0,0,40,12,280,10,-40,30,12,200,-10,-20,30,12,110,-40,-10,30,12,310,10,10,30,13,180,0,-200,50,13,100,-10,-210,50,13,250,0,-190,40,13,90,-60,-180,30,13,130,-40,-160,20,13,110,50,-230,20,14,180,0,200,40,14,290,10,160,40,14,230,0,190,40,14,140,-30,200,30,14,210,0,140,20,14,130,-40,150,20,16,330,10,-10,30,16,310,-10,20,30,16,300,-10,-30,30,16,370,20,0,10,17,310,10,-160,40,17,370,10,-130,30,17,420,10,-120,20,17,450,10,-110,20,18,370,10,130,30,18,330,0,150,30,18,420,10,120,20,18,460,10,100,10],[0,-330,10,10,50,0,-410,0,0,30,0,-300,10,70,30,0,-310,10,-50,30,0,-470,0,40,10,0,-390,40,0,10,1,-340,10,-170,30,1,-410,0,-120,20,1,-380,10,-150,20,1,-430,10,-100,20,1,-290,160,-100,10,1,-380,-20,-150,10,2,-310,10,180,30,2,-350,10,160,30,2,-290,10,140,30,2,-270,20,210,30,2,-290,10,100,20,2,-390,0,130,10,3,-290,120,70,20,3,-290,120,-70,20,3,-270,80,60,20,3,-320,140,-80,10,3,-340,180,-80,10,3,-320,140,80,10,4,-180,0,0,50,4,-120,-10,0,50,4,-260,10,10,50,4,-180,20,-60,40,4,-130,30,80,40,4,-130,30,-80,40,5,-190,10,-240,40,5,-250,10,-220,40,5,-220,10,-140,30,5,-130,10,-170,30,5,-110,10,-270,40,5,-140,30,-100,40,6,-90,10,260,40,6,-180,10,240,40,6,-60,0,210,40,6,-140,30,100,40,6,-90,10,140,30,6,-230,10,220,40,7,-200,80,80,20,7,-200,70,-80,20,7,-260,80,-60,20,7,-260,70,50,20,7,-120,70,80,20,7,-220,100,-80,20,8,-70,-10,10,60,8,60,-20,0,40,8,0,-10,0,40,8,-50,10,-70,30,8,110,-10,0,40,8,-50,10,80,30,9,-10,10,-240,80,9,30,10,-140,30,9,40,-80,-230,30,9,-100,10,-270,40,9,-60,10,-110,30,9,80,20,-200,30,10,30,10,210,100,10,130,0,270,30,10,-40,10,110,20,12,260,0,-10,50,12,140,-10,0,40,12,200,0,0,40,12,240,-10,50,20,12,290,10,40,20,13,140,-10,-270,30,13,200,0,-260,30,13,100,0,-290,30,13,110,-40,-200,30,13,250,-20,-240,30,13,100,0,-200,30,14,190,-20,250,30,14,270,-10,220,30,14,230,-10,240,30,14,320,0,200,20,14,210,-20,150,20,14,170,10,270,30,16,320,0,-10,30,16,320,0,30,20,16,300,-20,-40,20,16,480,0,-60,10,16,480,0,60,10,16,360,20,0,10,17,320,-10,-200,20,17,290,-20,-220,30,17,360,-10,-180,20,17,400,-10,-150,20,17,340,-30,-190,20,17,340,10,-190,20,18,350,-10,180,20,18,390,-10,150,20,18,430,-10,120,20,18,370,-30,170,20,18,330,-30,190,20,18,450,0,100,20],[0,-330,20,0,30,0,-400,10,0,20,0,-370,30,-10,20,0,-330,-40,0,10,0,-430,20,20,10,0,-430,-30,0,10,1,-380,-20,-60,20,1,-340,-20,-70,10,1,-430,-20,-60,10,1,-410,-20,-70,10,1,-450,-20,-60,10,1,-320,-20,-60,10,2,-390,20,60,20,2,-340,20,60,20,2,-430,20,60,20,2,-310,20,60,20,2,-310,0,100,10,2,-480,20,60,10,3,-320,40,0,30,3,-360,40,-10,20,3,-400,40,0,10,4,-150,-30,0,40,4,-230,20,0,40,4,-100,20,0,40,4,-230,-30,0,30,4,-160,20,0,40,4,-280,20,0,40,5,-200,0,-90,30,5,-140,0,-90,20,5,-250,0,-100,20,5,-100,0,-90,20,5,-300,0,-100,10,5,-300,-20,-70,10,6,-210,0,90,30,6,-120,0,90,20,6,-160,0,90,20,6,-80,0,90,20,6,-260,0,100,20,6,-60,40,110,20,7,-240,40,0,30,7,-170,40,0,30,7,-110,40,0,20,7,-70,40,0,20,7,-280,40,0,30,7,-130,40,-30,10,8,-20,20,0,40,8,60,20,0,40,8,-50,-30,0,30,8,20,-30,0,30,8,90,-30,0,30,8,110,20,0,40,9,10,-50,-120,30,9,10,50,-120,30,9,50,-50,-120,30,9,50,50,-120,30,9,-50,-50,-110,20,9,-40,40,-120,20,10,20,-60,120,30,10,10,50,120,30,10,-20,-50,120,30,10,70,40,110,20,10,70,-40,110,20,10,-30,40,110,20,11,-30,40,0,20,11,20,40,0,20,11,70,40,0,20,11,110,40,0,20,11,-60,40,-20,20,12,180,0,0,40,12,250,-20,0,30,12,120,-30,0,30,12,280,30,0,30,12,290,-30,0,30,12,230,20,0,30,13,140,30,-100,10,13,170,30,-110,10,13,100,-40,-110,10,13,120,30,-100,10,13,190,30,-100,10,14,160,30,100,10,14,180,30,100,10,15,270,40,0,20,15,150,40,0,20,15,300,40,0,20,15,240,40,-10,20,15,190,40,0,10,15,210,40,0,10,16,310,-30,0,30,16,360,10,0,20,16,380,-20,0,20,16,330,20,0,20,16,350,-20,0,20,16,410,10,0,10,19,320,40,0,10],[0,-310,10,60,10,0,-450,0,-60,10,0,-420,0,-60,10,0,-290,30,60,10,0,-450,0,60,10,0,-420,0,60,10,1,-340,0,-90,20,1,-390,10,-90,20,1,-320,40,-80,20,1,-350,30,-80,20,1,-420,10,-90,20,1,-320,-20,-80,20,2,-330,10,80,30,2,-390,10,80,20,2,-300,50,80,20,2,-320,-30,80,20,2,-270,90,70,20,2,-420,10,80,20,3,-330,90,60,10,3,-300,90,60,10,3,-270,90,60,10,4,-120,-10,-60,50,4,-110,10,60,50,4,-220,10,-60,60,4,-230,0,60,50,4,-110,0,0,30,4,-140,-80,60,20,5,-220,0,-70,50,5,-110,20,-70,40,5,-140,-30,-80,30,5,-280,10,-80,40,5,-240,60,-80,30,5,-160,40,-80,30,6,-220,0,70,40,6,-110,10,70,40,6,-280,0,80,30,6,-170,30,80,30,6,-120,-60,70,30,6,-230,50,80,30,7,-130,60,-60,10,7,-100,60,-60,10,7,-190,60,60,10,7,-160,60,60,10,7,-130,60,60,10,7,-100,60,60,10,8,0,0,60,50,8,10,10,-60,50,8,-70,0,-60,50,8,30,0,0,30,8,-20,-70,-60,20,8,-70,-80,-60,20,9,10,0,-80,30,9,-20,-80,-130,30,9,-10,60,-130,30,9,-60,-10,-80,30,9,30,-80,-130,30,9,40,70,-130,30,10,20,10,70,30,10,20,90,130,30,10,40,-70,130,30,10,-10,-70,130,30,10,90,-10,70,30,10,-50,-20,70,30,11,0,50,60,20,11,-50,60,-60,10,11,-20,60,-60,10,11,10,60,-60,10,11,40,60,60,10,11,40,50,-60,10,12,200,10,50,40,12,240,-30,0,40,12,250,30,0,30,12,300,20,0,30,12,200,-10,-60,30,12,290,-10,60,20,13,150,0,-70,30,13,230,0,-70,30,13,120,-40,-70,20,13,180,40,-70,20,13,180,-30,-70,20,13,130,40,-70,20,14,240,0,70,30,14,160,0,70,30,14,190,40,70,20,14,290,0,70,20,14,140,-40,70,20,14,190,-30,70,20,15,290,60,0,20,15,250,60,0,20,15,320,60,-10,20,15,220,50,-10,20,15,310,80,20,10,15,160,50,60,10,16,340,-10,0,30,16,300,-60,0,30,16,330,30,0,30,16,340,0,60,20,16,390,0,60,20,16,340,-50,0,20,17,310,-10,-70,10,17,340,0,-70,10,17,310,10,-70,10,17,370,-10,-70,10,18,350,0,70,20,18,320,-20,70,10,18,380,0,70,10,18,320,0,70,10,19,340,50,0,20],[0,-350,10,0,20,0,-310,40,0,10,0,-470,-40,-80,10,0,-440,-40,-80,10,0,-310,-20,80,10,0,-470,-40,80,10,1,-410,-30,-120,30,1,-350,-30,-110,20,1,-460,0,-100,10,1,-450,-40,-150,10,1,-460,0,-140,10,1,-320,80,-160,10,2,-330,-20,110,30,2,-410,-30,110,30,2,-290,-10,170,20,2,-370,-30,110,20,2,-290,-10,110,30,2,-290,80,150,10,3,-300,90,0,30,3,-390,80,0,30,3,-350,90,0,20,3,-270,120,0,20,3,-270,130,60,10,3,-290,130,-60,10,4,-90,20,0,30,4,-180,20,0,30,4,-120,-10,80,30,4,-130,-70,60,20,4,-260,10,-10,20,4,-220,-20,-80,20,5,-200,-20,-110,40,5,-270,-20,-110,40,5,-130,-20,-100,40,5,-270,-10,-180,20,5,-260,-80,-120,20,5,-270,80,-150,20,6,-120,-10,100,40,6,-230,-20,100,40,6,-180,-20,100,40,6,-280,-20,110,30,6,-50,60,180,20,6,-70,-20,100,30,7,-150,90,0,30,7,-220,90,0,30,7,-80,90,0,30,7,-260,90,0,30,7,-240,130,60,20,7,-190,60,-10,20,8,0,-20,80,30,8,-20,-10,-80,30,8,90,-10,80,30,8,50,-10,-80,30,8,-10,20,0,30,8,-50,-20,80,30,9,-20,-20,-100,30,9,30,70,-190,30,9,0,-70,-190,30,9,-60,-20,-110,30,9,50,-20,-100,30,9,-30,60,-190,30,10,20,70,190,30,10,20,-70,190,30,10,-20,-20,100,30,10,40,-20,100,30,10,100,-10,90,30,10,-20,-70,190,30,11,-10,90,0,30,11,60,80,0,30,11,120,80,0,20,11,-50,70,0,30,12,170,-10,-80,30,12,160,-10,80,30,12,240,-10,80,30,12,250,-10,-80,30,12,240,-80,0,20,12,300,0,70,20,13,140,-10,-90,30,13,180,-10,-90,30,13,240,-10,-90,20,13,90,-50,-180,20,13,270,-10,-90,20,13,100,-30,-90,20,14,150,-10,90,30,14,210,-10,90,20,14,250,-10,90,20,14,160,30,150,10,14,290,-10,90,10,14,180,30,150,10,15,260,80,0,20,15,300,80,0,20,15,170,70,0,20,15,220,70,-10,20,15,140,70,-10,20,15,260,80,-30,10,16,310,-80,0,20,16,320,-10,-70,20,16,340,-10,70,20,16,350,-10,-80,20,16,390,0,-70,10,16,380,-10,70,10,17,310,-10,-90,10,17,340,-10,-90,10,17,370,-10,-90,10,18,350,0,90,10,18,320,-10,90,10,19,340,70,-10,20],[0,-330,0,0,30,0,-380,10,0,30,0,-390,0,90,20,0,-420,10,0,20,0,-300,30,0,30,0,-310,0,90,20,1,-380,-10,-100,30,1,-330,0,-100,20,1,-420,0,-100,20,1,-450,-40,-100,10,1,-440,-10,-130,10,1,-440,30,-120,10,2,-380,0,100,20,2,-410,-10,100,20,2,-310,-10,100,10,2,-420,20,110,10,2,-340,-10,100,10,2,-440,-10,130,10,3,-280,80,0,20,3,-320,80,0,10,3,-350,80,0,10,4,-150,10,0,40,4,-250,-10,0,40,4,-100,-10,0,40,4,-80,0,80,30,4,-200,10,0,40,4,-150,0,80,30,5,-90,130,-160,20,5,-120,70,-240,20,5,-250,0,-100,20,5,-200,0,-100,20,5,-130,0,-100,20,5,-150,-130,-160,20,6,-90,70,240,20,6,-60,60,130,20,6,-100,-70,240,20,6,-90,120,160,20,6,-120,-130,160,20,6,-210,-10,100,20,7,-210,90,0,20,7,-70,150,-60,20,7,-160,90,0,20,7,-110,80,0,20,7,-250,70,0,20,7,-130,150,-60,20,8,-10,0,0,40,8,40,0,0,40,8,90,-10,0,30,8,-70,0,-10,40,8,-30,0,80,30,8,-10,0,-80,30,9,-10,80,-140,30,9,0,-110,-150,30,9,60,70,-140,30,9,30,-80,-140,30,9,-40,-60,-140,20,9,-110,-70,-240,20,10,20,-80,140,30,10,40,80,140,30,10,-20,70,140,30,10,10,110,140,30,10,-40,-60,140,20,10,-10,-110,140,20,11,-30,70,0,20,11,-20,150,-60,20,11,10,70,-10,10,11,40,70,0,10,11,70,70,0,10,11,-10,150,60,10,12,160,0,-10,30,12,220,10,0,30,12,290,0,0,30,12,150,0,-80,20,12,260,-70,-10,20,12,210,0,-70,20,13,80,-70,-140,20,13,140,30,-130,10,13,170,30,-140,10,13,110,-50,-130,10,13,120,30,-130,10,13,190,30,-130,10,14,160,30,130,10,14,180,30,130,10,15,290,70,0,20,15,250,70,0,20,15,320,60,0,20,15,220,60,0,20,15,150,70,0,10,16,330,0,0,20,16,310,-70,0,20,16,380,0,0,20,16,340,-60,-10,20,16,420,0,0,10,16,300,0,-70,10,19,330,60,-10,20],[0,-400,0,0,50,0,-330,-10,30,50,0,-350,0,-40,60,0,-430,-10,50,30,0,-430,-10,-50,30,0,-400,20,60,30,1,-340,0,-120,70,1,-430,-10,-170,50,1,-340,-10,-200,40,1,-500,0,-160,30,1,-400,-10,-70,40,1,-370,30,-190,30,2,-340,-10,180,60,2,-350,0,110,60,2,-440,0,160,50,2,-500,0,160,30,2,-280,-20,140,50,2,-290,40,190,30,4,-130,0,20,90,4,-250,0,-10,60,4,-260,0,60,50,5,-190,0,-120,70,5,-300,0,-140,70,5,-90,0,-110,70,5,-120,-30,-190,40,5,-150,30,-190,40,5,-250,30,-200,40,6,-250,10,160,80,6,-110,0,130,70,6,-170,50,180,60,6,-180,-10,90,60,6,-160,-40,200,30,6,-50,-30,180,40,7,-120,60,0,30,7,-150,60,-40,10,7,-120,60,-40,10,7,-90,80,30,10,8,-70,0,10,80,8,0,-40,-50,20,8,0,40,-40,20,8,0,-40,50,20,8,-10,0,-60,20,8,20,-40,-10,10,9,-70,0,-110,70,9,70,-10,-140,60,9,0,0,-160,70,9,-80,30,-190,40,9,-80,-20,-190,50,9,90,-40,-210,30,10,90,0,170,70,10,0,0,110,70,10,-20,-30,190,40,10,-40,30,180,40,10,120,-30,100,40,10,150,-50,150,40,11,-90,60,-20,30,11,-80,60,20,20,12,140,-40,-50,10,12,170,-40,-50,10,12,190,-40,-30,10,12,140,-40,-20,10,12,170,-40,-10,10,12,140,-40,10,10,13,170,0,-170,70,13,270,-10,-140,60,13,100,40,-150,50,13,150,-30,-100,40,13,240,40,-190,30,13,220,40,-120,30,14,170,0,150,70,14,260,0,160,70,14,330,-30,190,40,14,330,-30,130,40,14,200,50,210,20,14,230,-50,100,20,17,380,-10,-140,60,17,340,20,-190,50,17,310,0,-140,60,17,380,-40,-210,30,17,310,-50,-210,20,17,400,40,-190,30,18,340,0,160,70,18,410,-20,110,30,18,420,20,180,30,18,400,40,110,30,18,410,-30,180,30,18,360,-50,100,20],[0,-360,0,20,80,0,-440,0,-20,60,1,-370,0,-60,80,1,-480,0,-90,40,2,-350,0,60,80,2,-440,0,60,60,3,-350,40,20,40,3,-420,40,0,30,3,-350,40,-30,40,4,-300,0,-10,60,4,-170,0,0,40,4,-100,20,20,20,4,-90,-20,0,20,4,-120,-40,30,20,4,-220,10,0,20,5,-220,-10,-70,50,5,-300,-10,-70,50,5,-120,-40,-70,40,5,-130,40,-110,30,5,-120,40,-70,40,5,-120,-40,-120,30,6,-190,0,70,40,6,-250,-10,70,50,6,-110,-40,110,30,6,-110,40,50,30,6,-110,-30,50,30,6,-220,30,110,30,7,-310,40,-20,30,7,-130,50,30,20,7,-100,50,30,20,7,-310,50,20,20,7,-140,50,-30,10,7,-110,50,-30,10,8,70,-10,-10,30,8,-30,20,0,20,8,-50,-10,-10,30,8,20,10,0,20,8,110,-40,30,20,8,-10,-40,30,20,9,0,30,-110,30,9,0,40,-60,30,9,-20,-40,-60,20,9,100,-30,-60,30,9,10,-40,-50,30,9,-80,30,-120,30,10,20,40,110,30,10,40,30,50,30,10,-10,-40,110,30,10,50,-40,50,20,10,110,-40,110,30,10,100,30,120,30,11,-10,50,30,20,11,30,50,30,20,11,-70,50,30,20,11,-70,50,-30,10,11,-20,50,-30,10,11,10,50,-30,10,12,180,0,-10,40,12,300,0,0,40,12,240,10,0,20,12,130,10,0,20,12,150,-40,30,20,12,240,-20,0,20,13,150,40,-110,30,13,140,30,-50,30,13,270,-40,-120,30,13,150,-40,-120,30,13,240,30,-50,30,13,260,-40,-50,30,14,220,-40,120,30,14,260,40,120,30,14,250,40,50,30,14,250,-40,50,30,14,150,40,110,30,14,150,-30,120,30,15,120,50,-30,10,15,150,50,-30,10,15,220,40,-30,10,15,250,40,-30,10,15,210,40,30,10,15,240,40,30,10,16,420,0,-10,60,16,330,10,0,20,16,480,-20,30,30,16,370,-50,20,20,16,340,-20,0,20,17,420,0,-40,60,17,280,40,-130,20,17,490,-20,-40,20,17,370,-50,-40,20,17,370,50,-40,20,17,300,-10,-140,10,18,420,0,50,50,18,480,-10,40,20,18,370,50,40,20,18,370,-40,60,10,18,430,60,40,10,19,420,40,0,30,19,370,50,-20,20,19,370,50,20,20,19,450,40,-30,20,19,450,40,30,20,19,300,60,-20,10],[0,-360,10,-10,70,0,-460,0,0,40,0,-420,-10,40,40,0,-430,-10,-40,30,1,-350,-30,-70,40,1,-420,-40,-90,30,1,-460,-40,-90,30,1,-360,20,-60,30,1,-370,-80,-100,20,1,-420,10,-60,20,2,-420,-30,70,50,2,-360,-30,70,40,2,-330,-80,110,20,2,-350,20,60,30,2,-370,-80,90,20,2,-470,-40,100,20,3,-340,40,20,50,3,-420,40,-10,40,3,-330,70,-30,30,3,-370,50,-30,40,3,-420,40,40,30,3,-300,40,-30,30,4,-290,20,-10,50,4,-110,0,50,40,4,-210,-20,50,40,4,-160,-10,-50,40,4,-90,0,-50,30,4,-230,30,0,30,5,-160,-10,-90,60,5,-190,-80,-160,30,5,-90,10,-90,50,5,-250,-80,-140,30,5,-310,-80,-120,30,5,-140,-80,-170,30,6,-120,0,80,70,6,-210,-20,80,60,6,-160,-90,160,30,6,-240,-80,140,30,6,-100,-80,170,30,6,-300,-80,120,30,7,-110,50,0,30,7,-200,50,0,30,7,-260,40,0,30,7,-70,50,0,30,7,-160,40,0,30,7,-120,40,50,20,8,-20,-20,50,40,8,70,-10,50,40,8,30,-10,-50,40,8,-50,0,-50,30,8,100,-10,-50,30,8,100,30,0,20,9,30,-10,-90,80,9,-80,10,-90,60,9,-70,-80,-180,30,9,0,-80,-180,30,9,50,-70,-170,30,10,-20,-20,90,70,10,70,-10,100,60,10,0,-80,170,30,10,90,-60,150,40,10,-60,-80,170,30,10,140,30,100,40,11,10,50,-10,30,11,100,50,-10,40,11,-40,50,0,30,11,50,50,0,30,12,160,-10,50,40,12,220,0,-50,40,12,130,-20,-50,30,12,280,30,0,30,12,190,30,0,20,12,150,30,0,20,13,210,0,-100,70,13,120,-30,-90,60,13,100,-80,-170,30,13,170,-60,-150,30,14,170,-10,100,70,14,140,-70,160,30,14,250,-60,130,20,14,200,-70,150,20,14,250,0,100,20,15,160,50,0,30,15,230,50,0,30,15,320,50,0,40,15,160,40,50,30,15,220,40,-50,30,16,390,20,0,60,16,320,30,0,50,17,370,0,-90,20,17,430,-10,-80,20,17,290,-50,-120,20,17,290,-10,-110,20,17,460,-20,-60,10,17,340,10,-70,10,18,360,0,80,30,18,420,-10,80,20,18,310,-50,110,20,18,340,-40,90,10,18,450,-20,60,10,18,370,-40,80,10,19,360,40,0,60],[0,-350,0,0,50,0,-410,-10,0,40,0,-370,-80,50,20,0,-390,0,-50,30,0,-390,-80,-50,20,0,-380,-10,50,30,1,-380,0,-60,30,1,-370,30,-130,20,1,-390,0,-100,20,1,-340,0,-60,20,1,-400,-40,-120,10,1,-370,-40,-120,10,2,-380,-10,90,30,2,-370,30,130,20,2,-400,30,120,20,2,-410,-40,120,10,2,-360,-40,120,10,2,-330,-40,120,10,3,-380,80,50,20,3,-380,40,0,20,3,-380,80,-50,20,3,-350,80,50,20,3,-300,110,0,10,3,-280,110,0,10,4,-150,0,-10,70,4,-300,-10,0,40,4,-80,0,30,60,4,-100,-60,-30,30,4,-150,-70,-50,20,4,-240,0,0,10,5,-140,-20,-60,50,5,-90,10,-70,30,5,-300,0,-170,10,5,-270,0,-170,10,5,-240,0,-170,10,5,-120,-60,-110,10,6,-140,30,60,50,6,-90,0,70,30,6,-80,40,60,30,6,-140,-30,60,20,6,-180,-20,60,20,6,-250,0,160,10,7,-130,40,20,50,7,-70,50,30,20,7,-190,40,30,20,7,-110,40,-40,20,7,-170,40,-30,20,7,-80,40,-20,20,8,70,0,20,70,8,-20,0,-10,50,8,-80,-20,-20,60,8,40,-20,-50,60,8,0,-40,40,30,9,40,0,-60,70,9,-90,-30,-70,40,10,40,0,60,70,10,130,0,170,10,11,30,40,-20,60,11,80,40,30,30,11,10,40,50,30,11,100,40,-30,20,11,140,110,0,10,12,220,10,-20,80,12,190,-40,50,40,12,250,-50,40,40,12,120,-10,0,30,12,280,0,50,20,12,100,-40,-50,20,13,210,20,-60,50,13,270,30,-60,30,13,260,-20,-70,20,13,110,-10,-70,10,13,250,60,-100,10,13,210,-60,-60,10,14,230,-40,70,40,14,190,-10,60,40,14,250,10,60,30,14,180,-60,70,20,14,280,-30,60,20,14,210,50,70,10,15,220,40,-20,50,15,160,40,-30,20,15,280,40,-30,20,15,200,40,40,20,15,260,40,30,20,15,170,40,20,20,16,390,0,10,60,16,460,10,-10,30,16,360,-50,-30,20,16,450,-30,-10,20,16,460,20,30,20,16,360,20,-50,20,17,360,0,-70,30,17,400,0,-60,20,17,430,-10,-60,10,18,360,10,60,30,18,410,0,60,10,18,430,-10,60,10,19,380,40,20,30,19,370,50,-30,20,19,420,40,0,20,19,400,40,-30,20,19,350,40,-10,20]],M1=["*62*MIAAAAMMAB*6*g*93*EAAAAACYAwAAAIARAAAAgAMcAAAAOMABAAAAAwkAAACAOQAAAAAYAQ*84*CYAwAAAIAZAAAAgAMcAAAAOMABAAAAAQgAAACAOQAAAACYAQ*76*CAEAAAAACYAwAAAPj/AwAAwP8/AAAA/P8DAACA/z8AAACw/wEAAACYAQ*76*CAEQAAAICfHwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD4/wEAAACYAw*84*D8AwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD4/wEAAAAw*85*ID/HwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD4/wEAAABw*85*ID/HwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD4/wEAAABQAQ*78*CQAAAID/HwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD4/wEAAAD8Aw*78*CQAAAAD8BwAAAPj/AwAAwP8/AAAA/P8DAACA/z8AAAD4/wEAAAD8AwAAAAAP*72*CQAAAAD8BwAAAPj/AQAAgP8/AAAA+P8DAACA/z8AAADw/wAAAAD8AwAAAIAfAAAAAPAB*70*D8AwAAAPj/AQAAgP8fAAAA+P8BAACA/x8AAADAPwAAAAD4AwAAAIAfAAAAAPABAAAAABsAAAAAsAEAAAAACQ*48*D9HwAAAPj/AQAAgP8fAAAA+P8BAAAA/w8AAADgfwAAAAD8AwAAAIAfAAAAAPABAAAAABsAAAAAsAEAAAAACQ*42*BAAAAMD/PwAAAPz/AwAAwP8/AAAA+P8DAACA/x8AAAD4/wEAAAD8BwAAAIAfAAAAAPABAAAAABsAAAAAsAEAAAAACQ*47*MD/PwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wMAAID9MwAAAIAfAAAAAPABAAAAAB8AAAAA8AE*47*DAAQAAAMD9PwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAADc/wMAAID9MQAAAIAfAAAAAPABAAAAAB8AAAAA8AE*47*DAPwAAAMD/PwAAAPz/AwAAgP8/AAAA/P8DAADA/z8AAAD8/wMAAID9NwAAAIAfAAAAAPABAAAAABsAAAAAk*49*CAPwAAAMD/PwAAAPz/AwAAwP8/AAAA+P8BAADA/z8AAAD8/wMAAID8FwAAAIAfAAAAAP*8*k*55*CABwAAAMD9PwAAAPz/AwAAwP8/AAAA+P8DAADA/z8AAAD8/wMAAID9EwAAAIAf*70*CABwAAAMD/PwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wMAAID9NwAAAAAP*70*BAMQAAAMD/PwAAAPz/AwAAgP8/AAAA/P8DAADA/z8AAAD8/wMAAID9Nw*78*EAAAAMD/PwAAAPz/AwAAgP8/AAAA+P8BAADA/z8AAAD8/wMAAID8Fw*78*EAAAAMD9OwAAAPz/AwAAwP8/AAAA+P8BAADA/z8AAAD8/wMAAID4Ew*83*MD/PwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wMAAID5Mw*83*MD/PwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wMAAID5Mw*68*CAATgAAAA8gAcAAMD/fwAAAPz/AwAAgP8/AAAA+P8DAADA/z8AAAD8/wcAAMD/fwAAAByAAw*60*CAATgAAAA8gAcAAMD/fwAAAPz/AwAAwP8/AAAA+P8BAADA/z8AAAD8/wcAAMD/fwAAAByAAw*60*CAATgAAAA8gAcAAMD/fwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wcAAMD/fwAAAByAAw*60*CAATgAAAA8gAcAAMD/fwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wcAAMD/fwAAAByAAw*75*MD/PwAAAPj/AwAAgP8fAAAA/P8DAADA/z8AAAD8/wMAAIB/Pw*83*MD/PwAAAPz/AwAAwP8/AAAA+P8DAACA/z8AAAD4/wMAAADw*85*MD/PwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wMAAIB5Mw*83*MD9OwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wMAAPC//w*83*ID9GwAAAPj/AwAAgP8fAAAA/P8DAADA/z8AAAD8/wMAAPA//wAAAAIAD*76*MD9OwAAAPz/AwAAwP8/AAAA+P8BAACA/z8AAAD8/wMAAPA//wAAAAIAD*76*MD9OwAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wMAAPAv/wAAAAIAD*76*MD5OQAAAPz/AwAAwP8/AAAA/P8DAADA/z8AAAD8/wMAAIABM*84*MD9OwAAAPz/AwAAgP8/AAAA/P8DAADA/z8AAAD8/wMAAIBhM*85*D+BwAAAPD/AAAAAP8PAAAA+P8DAADA/z8AAAD8/wMAAIDwE*85*D+BwAAAPD/AAAAAP8PAAAA8P8AAAAA/w8AAADg/wAAAADw*86*D2BgAAAOD/AAAAAP4PAAAA4P8AAAAA/g8AAADgfwAAAADw*86*D+BgAAAOD/AAAAAP4PAAAA4P8AAAAA/g8AAADgfwAAAADw*86*D+BgAAAOD/AAAAAP4PAAAA4P8AAAAA/g8AAADgfwAAAADw*87*MAgAAAOB/AAAAAP4PAAAA8P8AAAAA/g8AAADgY*96*gAAAOBwAAAAAF4PAAAA8PcAAAAADg8AAADgY*100*OBwAAAAAF4PAAAA4PcAAAAADg8AAADgY*100*OBgAAAAAF4HAAAA4HcAAAAADgcAAADAY*100*MBgAAAAAF4HAAAA4HcAAAAADgcAAABAI*100*OBwAAAAAF4HAAAA4HcAAAAADgc*106*MBgAAAAAF4HAAAA4HcAAAAADgc*114*FwDAAAAwDcAAAAADAM*115*wDAAAAwD*6*DAM*53*","*185*IAxAAAAwJwzAAAAjBAD*113*MAxAAAAwJwzAAAAjDAD*113*Nw/BwAA4P17AAAA3r8HAADg+Xk*106*N6/BwAA4P37AAAA3r8PAADg+XsAAACMCAM*91*D4AQAAAN7/BwAA4P//AAAA/v8PAADg/f8AAACcHwc*91*D4AQAAAN7/BwAA4P//AAAA/v8PAADg/f8AAADcPwc*91*D4AQAAAN7/BwAA4P3/AAAA3v8PAADg/X8AAADcPwc*91*DwAQAAAN6/BwAA4P//AAAA//8PAADg/XsAAACMHwc*91*D4AQAAAN7/BwAA4P9/AAAA/v8HAADg/X8AAACAHw*92*D4AQAAAN7/BwAA4P9/AAAA/v8HAADg/X8AAADMPwM*91*D4AwAAAP7/BwAA4P9/AAAA/P8HAADg/38AAADevwc*91*D4AQAAAN7/DwAA8P//AAAA//8LAADw/f8AAADevw8AAAAc*85*OD58QAAAN//DwAA4P//AAAA/P8DAADw/f8AAADfvw8AAAAcAAAAAIABAAAAABgAAAAAgAE*62*OD58wAAAP//DwAA4P//AAAA/P8DAADw//8AAADfvw8AAAAcAAAAAIABAAAAABgAAAAAgAE*62*OD58wAAAP//DwAA4P//AAAA/P8DAADw//8AAADfvw8AAAAcAAAAAIABAAAAABgAAAAAgAEAAAAAHAAAAACAAQ*47*OD58wAAAN//DwAA4P9/AAAA/P8DAADw/f8AAADf/w8AAADcBwAAAIABAAAAABgAAAAAgAE*62*OD58QAAAN+/DwAA8P//AAAA//8LAADw/f8AAADf/w8AAADcBwAAAIABAAAAABgAAAAAgAE*62*OD58wAAAN//DwAA4P9/AAAA/P8DAADw/f8AAADf/w8AAADcBwAAAIABAAAAABg*13*G*56*OD58wAAAN//DwAA8P//AAAA//8LAADw/f8AAADf/w8AAADcBw*83*OD58QAAAN//DwAA4P1/AAAA3P8DAADw/f8AAADf/w8AAADABw*83*OD58QAAAN+/DwAA4P9/AAAA/P8DAADw/fsAAACf/w8AAABAB*84*OD58QAAAN//DwAA4P9/AAAA/P8DAADw/f8AAADf/w8AAABAB*84*OD58QAAAN7/DwAA8P//AAAA//8LAADw/f8AAADe/w8AAABAB*84*OD5+QAAAN7/DwAA4P9/AAAA/P8DAADg/f8AAADe/w8AAADABw*77*cgAcAAOD/fwAAAP7/DwAA4P9/AAAA/P8DAADg//8AAAD+/w8AAOBBf*78*cgAcAAOD/fwAAAP7/DwAA4P1/AAAA3P8DAADg//8AAAD+/w8AAOBBf*78*cgAcAAOD/fwAAAP7/DwAA4P9/AAAA/P8DAADg//8AAAD+/w8AAOBBf*78*cgAcAAOD/fwAAAP7/DwAA8P//AAAA//8LAADw//8AAAD+/w8AAODBfw*83*OD/fwAAAP7/DwAA4P1/AAAA3P8DAADg//8AAAD+/w8AAABAB*84*OD5eQAAAN6/DwAA8P3/AAAA3/8LAADw/fsAAACe/w8AAABAB*84*OD5eQAAAN6/DwAA4P1/AAAA3P8DAADg/fsAAACe/w8AAABAB*84*OD5eQAAAN6/DwAA4P1/AAAA3P8DAADg/fsAAAD//x8AAPDH/wE*82*ODxeAAAAN6/DwAA4P17AAAA3L8DAADg/fsAAAD//x8AAPDH/wE*82*ODxeAAAAJ6/DwAA8P//AAAA//8LAADw+fsAAAD//x8AAPDH/wE*82*ODxeQAAAN6/DwAA4P9/AAAA+P8DAADg/fsAAAD//x8AAPDH/wE*82*ODxeQAAAJ6/DwAA4P17AAAA2L8DAADg+fsAAACe/w8AAACAAw*83*ODxeAAAAJ6/DwAA4P17AAAA2L8DAADg+fsAAAAevw8AAABg*85*ODxeAAAAJ6fDwAA4P17AAAA2L8DAADg+fkAAAAe/w8AAABg*85*ODxeAAAAJ6/DwAA4Pn7AAAAmr8PAADg+fsAAACevw8AAABg*85*ODxeAAAAJ6fDwAA4P9/AAAA+P8DAADg+fkAAACevw8AAABg*85*ODxcAAAAJ6fDwAA4P9/AAAA+v8HAADg+fkAAAAevw8AAABg*86*DwAAAAAB6fBwAA4Pl5AAAAmJ8DAADg+XkAAAAe/wcAAADg*80*CgAAAADgAAAAAJ6fBwAA4Pl5AAAAmJ8DAADg+XsAAAAevgcAAADg*93*B6fBwAAwPl5AAAAmJ8DAADg+X8AAAAc/Ac*98*ByPBwAAwPk5AAAAgB8AAADA8X8AAAAYeAM*98*ByOAwAAwPE5AAAAAB8AAADA8T8AAAAAe*100*BiPAwAAgPE5AAAAAB8AAADA8T8AAAAAe*100*BgOAQAAgPEYAAAAGI8BAACA8R8AAAAAe*108*PEYAAAAGI8BAAAA8R8AAAAAe*108*P*8*8AAAAAgAcAAAAAe*108*O*8*4*61*","*449*MAx*6*wHAAAA4H*6*BAI*63*C*36*EAgAAAOBmAAAAAP8OAAAAcO8AAAAAYgQ*62*BC*36*CBAAAAHDmAAAAgPccAAAAOM8BAAAA4QgAAAAAB*56*BC*36*BCAAAADjGAQAAwPM8AAAAHI8DAACA4R*6*Bg*49*BCAAAABCAAQ*31*IABEAAAAByGAwAAwPF4AAAAHg8HAADA8C*6*Bg*49*BG*40*IAAIAAAAA4PBwAA4PBwAAAADg8GAABg8G*6*DwAAAADg*35*Qg*6*BG*40*GAAYAAAAA8PDgAA+PzjAQCAx38eAAAw/MMAAAAADwAAAADg*30*gAAAAQgAE*46*DAAwAAAgAcPHgAAeP7vAQCA//8/AAC4/58BAAAADwAAAABg*29*wwAAAAQgAE*46*DgAgAEAgAcOPgAA/PDgAwDA//8/AAD8//8DAAAADwAAAABg*15*EAAAAMM*7*ww*54*BhAgAMAwAcPPgAA/PDgBwDg//9/AAD8//8HAAAADyAAAABgAAAAAE*8*YGAAAAYM*7*g*55*BxggAMA4AEPeAAAHvCBBwDg////AAD+//8HAEAADyAAAABgAAAAAMAg*6*YGAAAAIE*64*zgAAMA4AEPcAAA/vBhDwDgf///AAD+9/0HAAAAD0AAAAB8AwAAAMAw*6*wG*70*7wAAcA8AAf8AAAf/zjDwDw////AAD///sPADCAH8AAAAD4AQAAAMAx*78*7wAA4A8AAf8AAAf/7PHwDw////AQD///8fADAAH8AAAADwAQ*78*BkAAAA/wAA4A8AAf8AAAD/gBHwD4////AQD///8fADCAH8ABAAD4AQ*78*BkAAAA/wAA4A8AAf8AGAD/gBHgD4////AYD3//8eADCAH8ABAADYAQ*78*BgAAAA/wAA8A8IAf4AGAD/gBHgD4////AYD///8fADCAH8ABAAKYAQQ*77*DgAAAA7wAA8A8IAf4ACA7/hhHgD4////AQD/9/8fADCAH8AAAAKQAQw*77*DgAAAA/wAQ4A8IAf4AGAf/jhHgD4/9//AYD/9/8fADCAH8ABAAIAAAQ*77*DgAAAA/wAQ4A8IQf9gGA//jhHwD4v5//AYD/8fEfAHAAH8AB*84*DgAAAG/wQA4A8I8f/gGA//jhHwD4jx//AYD/8OEfAHAGD8wB*83*DBgwAAH/w4A8A8Acf/gGAf/jhHwD4Bx/+AYB/8OAfAPAHDv4BADAAw*61*CAAwAcAAA4AMABAIAHBh4AAH7w4A8A8Acf/gAAP/jBHwD4Ax/8AQB/8OAfAPAHBv4AAHoA4AcAgAMAHAAAeADAAQAAAQAI*38*CABwAcAAB4AMABAIAHBDwAAH7w4AcA8AcP/AAAP/DBDwDwAx/4AQB/8MAfAPAHBv4AAHoA4AcAgAcAHAAAeADAAQAAAwAc*38*CABwAcAAB4AMABAIAHBhwAAH7wwAcA8AcP/AAAP/DBDwDwAQ/4AQA/8MAPAPAHBvwAAHwAwAcAgAcAHAAAeADAAQAAAwAc*38*CABwAcAAB4AMABAIAHABwAAH7gwAcA4AMP/AAAP/CADwDwAQ/wAAA/8MAPAPAHAPwAAHgAwAEAgAMAHAAAeADAAQAAAwAc*47*wAMABAIAHABwAAH7wwAcA4AMP/AAAH/CBDwDwAQ/4AAA/8MAPAOAHBPwAAHgAwAEAgAMAHAAAEAC*56*gAIAAAAAHABwAAHxg4AcA4AcPfAAAHvCADwDgAw/8AAB+4OAPAOAHAH4AADQAwAI*76*GAAQAAHzg4AMA4AcPfgAAPvDABwDgBw/+AAB+8OAHAOACBnQAAAwAAAI*82*HhgYAMAwAcOfgAAfvDgBwDgBw9+AAAe4IAHAMAAAHAAAAgAAAI*82*FhgAAEAwAcPPgAAfPDgBwDgAw94AAAc8IAHAMAABj*91*BgAgAEAwAMOOAAAPPDAAwDAAw98AAAc4IAHAMABADg*90*BBAgAEAgAMOPAAAPPDAAwDAhx8+AAA84IADAIABBDg*97*gAMGHAAAePjhAwDAjz8+AAA88MADAIABABgAABAAAAE*89*gAMOHAAAePjDAQCAjx8/AAA4+MEDAIADBBgAABAAg*93*MfDAAAePjBAQCAlz89AAB4+MEBAAADBhw*91*BgAAAAAIYfDAAAcPjhAAAAjx8fAABw+MEBAAADDww*99*YfBAAAcPjhAAAAn58PAABw+OEAAAADDgw*99*QPBgAA4PjhAAAAn58PAABw8OEAAAAGBAQ*100*JAAAA4PBgAAAAHp8PAADg8GAAAAAGAAY*105*wABwAAAAHo8HAADg8XAAAAAEAAI*105*wABwAAAAPo0HAADAYTg*113*gAAQAAAAPMADAADAQTg*113*gAEQAAAAOMADAACAAR*122*GIABAACAARg*121*EI*7*Qg*121*II*7*wg*131*Q*185*","*333*BE*123*QCAAAAwH*123*OIEAAAAcM4AAAAAY*116*OEIAAAAOI4BAAAAYQg*113*gOAQAAAAGA4DAACAYB*6*Bg*106*wOAgAAAADg4HAABA4G*6*Bg*101*GAAAAYPBgAAAABg8OAABg8G*6*Dg*49*GBAAAACB*44*OAAAAcPDhAAAAhx8OAABw8OAAAAACDg*34*BAQAAABAQ*6*GB*50*GAAAAcP7nAACA9/8eAAB4/u8BAAABDgg*19*QAAAAAQG*6*BAYAAABAY*58*GAAAAeP7uAQCA//8/AAD4//8DAIAADh*11*EAg*6*wGAAAAwG*6*BAIAAAAgg*6*C*51*GAAAAGPCAAwDA//8/AAD8//8DAMAALjAAAAAMAwAAAMAw*6*wDAAAA4C*7*g4AAAAgw*58*OAAAADPAAAwDA//9/AAD+//8HAMDAP3AAAAAcAwAAAMAw*6*oHAAAAIE*7*gwAAAAgQ*55*QAAPAAAADPAABwDg//9/AAD+//8HAGDAP2AAAAAYBwAAAOBQ*6*YEAAAAYE*7*gw*55*Bg*7*PAAAA5vjxBgDg//9/AAD++/8HAGDAX0AAAAAGBgAAAGBg*6*YGAAAAcM*8*g*55*BgAAAAQAAPYAAAdv7nBwDw////AAD///8PAHDgbsAAAAAOBgAAAHDg*6*UOAAAAEI*7*Qg*55*BgAAAAYAAPQAAAB/YODgDw////AAD///8fADDAfsAAAAAPDwAAAHCg*6*MIAAAAMI*64*DgAAAAIAAPwAAAB/gBDgD4////AYD3//8cADjg98ABAAALDAAAADD*7*MM*70*DgAAAAMAAPwAAAA/gDHAC4///fAYD7//8dADjg1oABAAAHDAAAAGD*7*IE*70*DwAAAAEAAPgACAA/ABHAD4////AYD7//89ABhg5oABAAAGDgAAAGBg*78*DwAAAAMAAPwAGA4/DxHAD4////A8D///8/ABjgZoADAAAGBg*84*DwAAAAOAEPyAGAe/7nHQD8////A8D///8/ABzAZoAD*89*BjwAAEA+AMP+AGAP/7PPwD8////A8D9//87AJwBIJAD*81*IAAADAAABzggAcA+AMP+AHAf/DAPwD8//+/A8D///8/ANwBAHgDAAgAAAM*68*MAAAHAOABAHgAAB7ggA8A+AEP+AHAH/DAPwD8////A8D///8/APwBAPgDAB4AgAcA4AEAcAAABAAAAg*53*eAAAHAOABAHAAAB9ggA8A+AEP+AHAH/AAPwD8/+//A8D/5/4/APwBAPgDAB4AgAcA4AEAcAAADAAAAw*53*eAAAHAOABAHAAAB/ggA8A+AEP8AHA//DwPwD8f+//A8D/4/w/AOwBAHgDAB4AAAcA4AEAcAAADAAAAw*53*eAAAHAOABAHAAAB9gAA8A+AEP8AHAf/DgPwD8P8//A8D/Yfg/AOwBAHADAB4AAAcA4AEAcAAADAAAAw*53*MAAADAOABAHAAAB9ggA8A+AEP8AHAL/BAPwD8H4//A8D9YPA/AOgBAHgDAB4AAAcAwAAAM*68*MABADgAAB8AgB8A+AEO+AHAC/AAPwD8Bw7+A8A9YMA7AMgBADgDAAgAAAE*74*IAAABAAAB9ggA8A+AEP+AGAe/DgPwD8Aw/8A8AZYIA7AAgAABAB*89*DsAgA0AuAMG3AGAe+DgHQC4AQ7YA4ADYAA4*7*B*90*MAgAwAOAMO3AGAc/DgHAA4AA/AAYADYAAY*98*MAAAwAcAAGwAGAB+AAHAA4AA7AAYADYAAc*98*YAAAwAcAAG4ACAR/AgHgB4gB/AAQADYAAM*98*YAAAYAcAQG4gAA5/hxDgBwgD/gAAAD4AAM*98*YAAAYAYAQOYgAAx/hjDgBwgB/gAAAG+AEM*98*QAAAIA4AAfcAAATvghBwBggD9gAAAG+AEGAAAABg*92*xgAAMAwIAfcAAADvgBBwDggB9wAAAE+AEGAAAADw*92*gAAAEAwAEfMAAAHPgBBwDAgB9wAAAM+AECAAAADg*96*EAgAEPOAAAHPiBAwDAgR84AAAI8AEB*104*gAEJGAAAOPCAAQCAAR8YAAAI8AAB*106*MADAAAOADAAQCAAw8cAAAQ8I*108*IADAAAcADgAAAAAwAcAAAgQ*109*YABgAAYABgAAAABgAGAAAAQ*109*gAAgAAwAAwAAAADAAD*117*QAAgAE4AAAAGAAD*122*MYAAAAMIAB*122*YEAAAA4G*124*wDAAAAwD*132*k*61*","*311*BCAAAAERAAg*10*KEAB*107*BCAAAAFRAAg*10*KEAD*18*B*8*J*79*BGAAAAHzAAwAAgAMYAAAAKMAB*18*B*8*JAAAAAO*73*BCAAAADjAAwAAgAMYAAAAKIAB*18*B*8*PAAAAAO*73*BCAAAADjAAQAAgAMY*6*Q*19*B*8*PAAAAAG*79*DiAAQAAgAMc*6*Q*19*B*8*OAAAAAG*79*DjAAQAAgAMc*6*YAAAAAY*13*B*8*GAAAAAG*79*DjAAQAAgAdcAAAAAIYAAAAAQ*13*Bg*6*QGAAAAAG*60*gAAAAAg*12*DjAAQAAoAfcAAAAEIQ*13*BAAAAEBg*6*QOAAAAAG*8*Y*50*BgAAAAAgAEAAAACBAAAADjAAQAAsAfcAAAAMsY*13*BAAAAGBg*6*QOAgAAAO*6*gAYAAAAAC*44*RgAAAAQgAEAAAADHAAAAHjAAwAA8AfeAAAAO8YNAAAAY*7*BAAAAGDgYAAAAAwPBgAAAO*6*wC4AAAAAC*44*RgAAAA4oAEAAAADHAAAAHjAAwAA8AfeAAAAesYNAAAAY*7*BgAAAGDgYAAAAAwPBgAAAOgBAAAAwD4AAAAADAM*42*RgAAACQoAEAAAADHAAAAHjgAwAA8AfeAAAAesYNAAAAQ*7*BgAAAGDgYAAAAAwPBgAAAO*6*wDYAAAAADAM*42*RgAAACQoAEAAAALHAAAAHjgAwAAsAfeAAAAeuYNAAAAQ*7*BgAAAGDgYAAAAAwOBgAAAO*6*wCYAAAAACAI*42*RgAAADAsAEAAAAPDAAAAHjgAQAAsAfeAAAAeOYBAAAAY*7*BgAAAEDgYAAAAAQOBgAAAO*6*gAYAAAAAC*45*gAAADAsAEAAAANCwAAAHjgAQAAoGfeAAAAeO4BAAAA4*7*BgAAAEDg*6*QPAgAAAO*8*Y*51*gAAADAM*6*PCwAAAHjgAQAAoAfeAAAAeOYBAAAAY*7*BgAAAEDg*6*QPAAAAAO*8*Y*55*DAc*6*PCwAAAHjgAQAAoAfeAAAAeOYBAAAAYwwAAAAABgAAAADg*6*QOAAAAAO*8*Y*55*DAc*6*PDwAAAHjgAQAAgAceAAAAeOYBAAAAYwwAAAAABgAAAADg*7*OAAAAAO*8*Y*55*DAMQAAAAAfCwAAAHrgBQAAgEceAAAAeO4BAAAA4gAAAAACBgAAAADg*7*OAAAAAO*8*Q*55*DAMQAAACAcywAAAHrgDQAAgAceAAAAcOYBAAAgYEAAAAADBgwAAADg*7*PAAAAAO*8*Q*55*DDMQwAADAcywAAAHvgDQAAgA8eAAAA8OYBAAAAQ*6*DBgwAADDgw*6*OAAAAAG*8*Q*48*QAIAAAADDMRwAADAcywEAAHvgCQAAgA8eAAAA8OYBAAAAQ*6*DBhwAADDgwAEAAAMOCAAAAG*8*Q*39*CAAwAcAAA4AMABAIDDORwAADgcywEAAHvgGQAAgE8eAAAA8O4BAAAAYAAAAIADBhwAADjgwAEAgAMOHAAAOGDAAQ*44*CAAwAcAAA4AMABAIDDORwAADgcwwEAAHPgGQAAAA8eAAAA8OYBAAAAYAAAAIADBhwAADjgwAEAgAMOHAAAOGDAAQ*44*CAAwAcAAA4AMABAIDDORwAADgcwwEAAHPgGQAAAA8eAAAA8OY*10*IADBhwAADhgwAEAgAMOHAAAOGDAAQ*44*CAAwAcAAA4AMABAIDDORwAADgcwwEAAHPgGAAAAA8eAAAA8OY*12*DBhgAADhgwAEAgAMOHAAAOGDAAQ*53*QAIAAAADDORwAADAcwwEAAHPgCAAAAA8OAAAA8OYAAAAAY*6*DBgwAADBgwAEAAAMOCAAAAG*64*DDOQgAADAYwwAAAHPgCAAAAA8OAAAA8OYAAAAAY*6*DBgwAADBgw*6*GAAAAAG*64*DAOQAAACAYwwAAAHLgDAAAAA8OAAAA8OYAAABAACAAAAADBgwAAABg*7*GAAAAAG*64*CAOQAAAAAYAwAAAGDg*6*8OAAAA8OQAAABAACAAAAAEBgIAAABg*7*GAAAAAG*64*CAOQAAAAAYAQAAAGDg*6*8OAAAA8OYAAADAQGQAAAAEBgIAAABg*7*G*70*CAOQAAAAAYAQAAAGBg*6*8OAAAA4OYAAABAYCQAAAAEBgIAAABg*7*G*70*CAMQAAAAAYAQAAAGBg*6*8OAAAA4OQAAABAACAAAAAEAAIAAABg*7*G*70*CAFwAAAAAYAQAAAGBg*6*8OAAAA4PQ*19*Bg*7*G*64*QAAAAACAFwAAAAAYAQAAAGB*7*4OAAAA4PQ*19*Bg*7*G*64*YAAAAACAHwAAAAAIAQAAAGB*7*4OAAAA8PYAAAAAY*13*Dg*7*O*64*4AAAAACAHw*11*EB*7*4GAAAA4GQ*19*Dg*7*P*64*4AAAAACAHg*20*4GAAAA4GQ*19*Bg*7*O*64*4*7*Hg*20*4GAAAA4GQ*19*Bg*7*O*64*4*7*Bg*20*4GAAAA4GQ*19*Bg*7*G*72*Bg*20*4GAAAA4G*20*Bg*86*B*15*YGAAAA4G*20*Bg*102*QGAAAAwG*124*QCAAAAwC*124*QCAAAAQC*124*QAAAAAQC*130*QC*130*QC*194*","*319*E*14*k*13*Cw*99*CBEAAAAgEgSAAAAAB0AAAAABQIAAAAACw*99*CDEAAAAgEwSAAAAIB8AAAAA5R4AAAAACw*99*CDAAAAAgGceAAAAcM8AAAAA5R4AAAAACg*99*CD*6*GceAAAAMM8AAAAA5Qw*114*GceAAAAcM4AAAAAYQw*108*GAAAAAGIMAAAAsO4AAAAAY*22*E*78*B*8*GAAAAAOIMAAAAoO4AAAAAY*7*B*14*E*78*Dg*7*OAAAAAPIMAAAA8O8AAAAA4g*6*BgAAAAB*8*E*64*Q*7*BAAAAADg*7*OAAAAAPIMAAAA8O8AAAAA8g*6*BgAAAAB*8*GAAAAAE*58*Q*7*BAAAAAB*8*OAAAAAPYMAAAA8O8AAAAA8g*6*DgAAAABg*7*GAAAAAE*58*Q*7*BAAAAABg*7*PAAAAAPcMAAAA8O8AAAAA8gwAAAAADgAAAABg*7*GAAAAAG*58*Y*7*BgAAAAB*8*PAAAAAPcOAAAA8O8AAAAA9gwAAAAADgAAAABg*7*GAAAAAG*58*Y*7*BgAAAAB*8*OAAAAAPcOAAAA8O8AAAAA9gwAAAAABgAAAARg*7*GAAAAAG*37*gAAAAY*8*g*6*Y*7*BgAAAAB*8*OAAAAAPcOAAAA8O8AAAAA9gwAAAAABgAAAARg*7*GAAAAAG*14*CAI*14*QAAAAAwAAAAYABAAAAABgAEAAAAYAAAAEAABgAAAABg*7*OAAAAAPYOAAAA/+8OAAAA9gQAAAAABgAAAAZg*7*GAAAAAG*9*EAAAACAMAAACAM*8*wAAAAAwAAAAYABCAAAABgAEAAAAYAAAAEAABgAAAABg*7*OAAAAAPYOAACA8e8QAAAA9gQAAAAADgAAAA5gAAAAQAAGAAAAAGB*8*GAAAADAMAAACAM*8*wAAAIAwAAAAYABjAAAABgAEAAAAYAAAAOAABmAAAAZg*7*OAAAAAPYOBAAA8O9AAAAA9gwEAAAADgAAAA5gAAYAwAAGAAAAAGBAAAAABgAGAAAADAMAAADAM*6*IAwAAAMAwAAAAYAhjAAAABgAGAAAAYAAAAOAABmAAAAZgAAQAACCOAAAAAP4OBAAA8O9AAAAA9w4AAAAADgAAAA5gAAYAQAAGIAAAIGBAAAAABgAGAABADAMAAADAM*6*IAwAAAMAwAAAAYAxjAAAABgAGAAAAYAAAAOAABmAAAAZgEAYAAAAOAQAAAP4OBAAA8O9AAAAA9gYEAAAIBgEAAA5gAAYAwAAGYAAAYGBAAAAABgAGAABADGMAAADAM*6*IAwAAAMAwAAAAYAxjAAAABgAGAAAAYAAAAOAABmEAAIZhMAYAAAgOAQAAAP4OBAAA8O9AAAAA9gYAAAAYBgEAAI5gEAYAQAAGIAAAYEBAAAAABgAGAABADAMAAADAM*6*IAwAAAMAwAAAAYAhiAAAABgAGAACAYAAAAOAIBmMAAMZhMAYAAAgOAQAAAP4OBAAA4O9AAAAA9gYAAAAIBgMAAM5hMAYAQAgGIQAAIEBAAAAABgAGAAAADAMAAADAM*8*wAAAIAwAAAAYAhiAAAADgAGAADAYDAAAGAcBmMAAMZgMAQAAAgOAwAAAPYOBAAA7O9GAAAA9gYEAAAMBgMAAM5hMAYAQAwGAwAAoABgAAAABgAGAAAADAMAAACAM*8*wAAAIAwAAAA4AFyAAAAHgAHAADAYDAAAGAcBmcAAMZgMAAAAAwOAwAAAPYOAACA4+8cAAAA5gYAAAAMBgMAAMZhcAYAABwGBwAAwAFwAAAAHgAHAAAADAMAAACAM*8*QAAAIAwAAAA4AFwAAAAHgAHAADAYDAAAEAcBmcAAMBgMAAAAAwOAwAAAPYGBABA4O9AAAAA5AQEAAAMBgMAAMZhcAIAABwGBwAAwAFwAAAAHAAHAAAACAMAAACAM*14*wAAAA4AFwAAAAHgAHAADAYDAAAEAcBgcAAMBgMAAAAAwOAwAAAPYGAAAA4O8AAAAA5AQAAAAMBAMAAMZhcAAAABwGBwAAwAFwAAAAHAAHAAAACAMAAACAM*14*gAAAAwAFwAAAAHgAHAADAQDAAAAAcBgcAAMBgM*6*OAAAAAPYGAAAA4G8AAAAA5*6*MBAMAAMRhcAAAABwGBwAAwAFwAAAAHAAHAAAACAIAAAC*21*Q*13*DAQDAAAAAcBgMAAMBgM*6*GAAAAAPYGAAAA4G8AAAAA5*6*MBAMAAMRhMAAAAAwEAwAAg*15*C*41*CAQ*6*IBgMAAIBAM*6*GAAAAAPYGAAAA8O8AAAAA5*6*IBAMAAMBAMAAAAAgEAQ*62*Q*6*IBgAAAIBAM*6*GAAAAAPYGAAAA4O8AAACA5BAAAAAIBAEAAIBAE*6*E*72*BgAAAAB*8*GAAAAAOYGAAAA4G8AAACA5BAAAAAIBAEAAAB*81*BAAAAAB*8*GAAAAAOYGAAAA4G8AAACAYTAAAAAIBAEAAAB*81*BAAAAAB*8*GAAAAAOYGAAAA4G8AAACAYBAAAAAIAAEAAAB*81*B*14*GAAAAAOYGAAAA4G8AAACAYBAAAAAIAAE*85*BAAAAABg*7*GAAAAAOQGAAAA4G4AAAAAY*7*BAAAAAB*81*BgAAAABg*7*GAAAAAOQGAAAAwG4AAAAAY*7*BgAAAABg*80*DgAAAABg*7*GAAAAAOQGAAAAwG4AAAAAY*7*BgAAAADg*7*G*72*DwAAAABg*7*EAAAAAGQCAAAAwG4AAAAAY*7*BgAAAADg*7*G*72*DgAAAABg*13*GQCAAAAwC4AAAAAY*7*BgAAAADg*7*G*72*DgAAAABg*13*G*6*wCYAAAAAY*7*BgAAAADg*7*O*72*DgAAAABg*13*G*6*wCYAAAAAY*7*BgAAAABg*86*Bg*13*G*6*wCY*13*BgAAAABg*86*Bg*13*G*6*QCY*13*Bg*107*G*6*QAY*122*E*6*QAY*122*E*8*Y*122*E*8*Q*131*Q*131*Q*131*Q*61*","*54*YABgAA8ADwAAAADwAPAADgAO*108*4ADgAA8ADwAAAADwAPAADwAP*108*4ABgAA8ADwAAAADwAPAADwAP*108*4PDgAA8PnzAAAAnz8PAADw+PE*98*PAA8AAAgN+/HwAA+P/7AQCA/78fAAD4//sBAAAfHw8*90*PAA8AAAgN//HwAA+P3/AQCA3/8fAAD4/f8BAACfHw8*90*PD48QAAgP//HwAA+P//AQCA//8fAAD4//8BAIDfvx8*90*PD48QAAgP//PwAA+P//AQCA//8fAAD4//8DAID/vx8*90*Pj7+wMAgP//PwAA+P//AwDA//8/AAD4//8DAMD//z8*90*Pz7/QMAwP//PwAA/P//AwDA//8/AAD8//8DAMC//38AAPgB+AE*82*Pz7/wMAwP//PwAA+P//AQCA//8fAAD8//8DAMD//z8AAPgB+AE*82*Pz7/wMAwP//PwAA8P//AQAA//8fAAD8//8DAMD//38AAPgB+AE*82*PwD/AMAwP//PwAA8P//AAAA//8PAAD8//8DAMC//z8AAPgB+AEAAAAAHAAAAADAAQAAAAAMAAAAAM*55*Pz7/wMAwP//PwAA/P//AwDA//8/AAD8//8DAMD//z8AAPgB+AEAAAAAHAAAAADAAQAAAAAMAAAAAM*55*Pz7/QMAwP//PwAA8P//AAAA//8PAAD8//8DAMD//z8AAPAB+AEAAAAAHAAAAADAAQAAAAAMAAAAAM*55*Pz7/QMAwP//PwAA8P//AAAA//8PAAD8//8DAMC//z8AAPgB+AEAAAAAHAAAAADAAQAAAAAMAAAAAM*55*Pz7/wMAwP//PwAA8P//AAAA//8PAAD8//8DAMD//38AAPgB+AEAAAAAHAAAAADAAQAAAAAM*14*wAAAAAg*40*Pz7/QMAwP//PwAA8P//AAAA//8PAAD8//8DAMC//z8AAPgB+AEAAAAAHAAAAAD*23*gAAAAAg*35*DwAAAPz7/QMAwP//PwAA/P//AwDA//8/AAD8//8DAMD//38AAPjx+AEAAAAAHAAAAAC*65*DwAAAPz7/wMAwP//PwAA8P//AAAA//8PAAD8//8DAMD//z8AAPjz/AEAAAAP*71*gjwAAAPz7/QMAwP//PwAA8P//AAAA//8PAAD8//8DAMD//38AAPjz/AEAAAAP*72*DwAAAPz//wMAwP//PwAA8P//AAAA//8PAAD8//8DAMD//z8AAPDx+AEAAAAP*72*DwAAAPz7/wMAwP//PwAA/P//AwDA//8/AAD8//8DAMD//z8AAPjx+AEAAAAO*77*Pz7/QMAwP//PwAA8P//AAAA//8PAAD8//8DAMC//z8AAPgB+AE*82*Pz7/wMAwP//PwAA8P//AAAA//8PAAD8//8DAMD//z8AAPgB+AE*82*Pz7/QMAwP//PwAA8P//AAAA//8PAAD8//8DAMD//38AAPgB+AE*82*Pz//wMAwP//PwAA/P//AwDA//8/AAD8//8DAMD//z8AAPgB+AE*82*Pz//wMAwP//PwAA8Af+AAAAf+APAAD8B/wDAMD//38AAPAB8*84*PwD/AMAwP//PwAA8AP8AAAAP8APAAD8A/wDAMA/wD8AAPgB+AE*82*PwD/AMAwP//PwAA8AP8AAAAP8APAAD8A/wDAMA/wH8AAPgB+AE*82*PwD/AMAwP//PwAA/AP8AwDAP8A/AAD8A/wDAMA/wD8AAPgB+AE*76*PAA8AAPwD/AMAwP//PwAA8AP8AAAAP8APAAD8A/wDAMA/wD8AAPgB+AEAAA8ADw*69*PAA8AAPwD/AMAwP//PwAA8AP8AAAAP8APAAD8A/wDAMA/wD8AAPgB+AEAAA8ADw*69*PAA8AAPwD/AMAwP//PwAA8AP8AAAAP8APAAD8A/wDAMA/wD8AAPAB+AEAAA8ADw*69*PAA8AAPwD/AMAwP//PwAA/AP8AwDAP8A/AAD8A/wDAMA/wH8AAPAB+AEAAA4ABg*75*PwD/AMAwP//PwAA8AP8AAAAP8APAAD8A/wDAMA/wD8AAPgB+AE*82*PwD/AMAwL/fPwAA8AP8AAAAP8APAAD8A/wDAMA/wH8AAPgB+AE*82*PwD/AMAwD/APwAA8AP8AAAAP8APAAD8A/wDAMA/wD8AAPgB+AE*82*PwD/AMAwD/APwAA8AP8AAAAP8APAAD8A/wDAMA/wH8AAPgB+AE*82*PwD/AMAwD/APwAA/AP8AwDAP8A/AAD8A/wDAMA/wD8AAPgB+AE*82*PwD/AMAwD/APwAA8AP8AAAAP8APAAD8A/wDAMA/wD8*90*PwD/AMAwD/APwAA8AP8AAAAP8APAAD8A/wDAMA/wH8AAPgB+AE*82*PwD/AMAwD/APwAA8AP8AAAAP8APAAD8A/wDAMA/wD8AAPgD/AE*82*PwD/AMAwD/APwAA/AP8AwDAP8B/AAD8A/wDAMA/wH8AAPgD/AE*82*PwD/AMAwD/APwAA/AP8AwDAP8B/AAD8A/wDAMA/wD8AAPgD/AE*82*PwD/AMAwD/APwAA/AP8AwDAP8A/AAD8A/wDAMA/wH8AAPgB+AE*82*PgD/AMAwD/APwAA8AP8AAAAP8APAAD8A/wDAMA/wD8AAPAB+AE*89*wD/APwAA+AP8AwCAP8A/AAD4A/wDAMA/wD8*105*+AP8AgCAIMAwAAD4Af*450*"];function Uo(n){let t=y1[Po(n)],e=[];for(let i=0;i<t.length;i+=5)e.push({cell:t[i],x:t[i+1]/1e3,y:t[i+2]/1e3,z:t[i+3]/1e3,r:t[i+4]/1e3});return e}function Td(n){if(n.rank<3)return Uo(n);let t=atob(M1[Je(n)?6:n.f.family*2+n.rank-3].replace(/\*(\d+)\*/g,(i,s)=>"A".repeat(s))),e=[];for(let i=0;i<936*44;i++)t.charCodeAt(i>>3)>>(i&7)&1&&e.push({x:(Math.floor(i/792)-26)*.02+.01,y:(Math.floor(i%792/44)-9)*.02+.01,z:(i%44-22)*.02+.01,r:.0125});return e}var{clamp:Pd}=Pe,_e=(n,t,e)=>new O(n,t,e),Gc=n=>/^[4-6]-/.test(n),gr=.25,S1=4.6,w1=2.1,b1=.28,Cd=.22,E1=1.15,T1=1.5;function zc(n,t){let e=n.f.family===1?n.f.arm/.98:1;return t.map(i=>({cell:i.cell,at:_e(i.x,i.y,i.z*e),r:i.r}))}var Dd=(n,t)=>n.reduce((e,i)=>e+i.r**3,0)*4.2*t**3,ge=new ce,Rd=_e(),Fo=_e(),Id=_e(),ti=_e(),Ld=_e(),wn=_e(),zo=_e(),$e=_e(),zi=_e(),xi=_e(),P1=_e(),Vo=_e();function un(n,t){let{u:e,g:i}=n,s=e.length;return n.now.copy(Wo(i,t-e.die)).multiplyScalar(s).applyQuaternion(n.rot).add(n.base).addScaledVector(n.way,t-e.die),n.q.copy(n.rot).multiply(i.q),n.now}var C1=(n,t,e)=>e.copy(t.at).sub(n.g.center).multiplyScalar(n.u.length).applyQuaternion(n.q).add(n.now);function Ho(n,t,e,i){un(n,t-.02),Rd.copy(n.now),ge.copy(n.q).invert(),un(n,t),e.subVectors(n.now,Rd).divideScalar(.02),ge.premultiply(n.q),ge.w<0&&ge.set(-ge.x,-ge.y,-ge.z,-ge.w),i.set(ge.x,ge.y,ge.z).multiplyScalar(2/.02)}var ki=_e(),ko=[];function Ud(n,t,e,i,s,r){let a=0;ki.setScalar(0),r.at.setScalar(0),ge.copy(e).invert();let o=0,l=0;ko.length=0,xi.subVectors(n.now,s).applyQuaternion(ge);for(let c of t){let h=xi.x-c.at.x*i,u=xi.y-c.at.y*i,f=xi.z-c.at.z*i,A=n.reach+c.r*i;h*h+u*u+f*f<A*A&&ko.push(c)}if(!ko.length)return 0;for(let c of n.balls){C1(n,c,xi).sub(s).applyQuaternion(ge);let h=c.r*n.u.length,u=0;for(let f of ko){let A=xi.x-f.at.x*i,g=xi.y-f.at.y*i,_=xi.z-f.at.z*i,d=h+f.r*i,p=A*A+g*g+_*_;if(p>=d*d)continue;let x=Math.sqrt(p)||1e-6,w=d-x,y=w/x;a=Math.max(a,w),u=Math.max(u,w),o+=w,ki.x+=A*y,ki.y+=g*y,ki.z+=_*y;let E=w*(f.r*i-w*.5)/x;r.at.x+=f.at.x*i*w+A*E,r.at.y+=f.at.y*i*w+g*E,r.at.z+=f.at.z*i*w+_*E}u>h&&l++}return r.buried=l/n.balls.length,a?(ki.lengthSq()<1e-8&&ki.set(0,1,0),r.n.copy(ki).normalize().applyQuaternion(e),r.at.divideScalar(o).applyQuaternion(e).add(s),a):0}var Bd=(n,t,e)=>Ud(n,t.balls,t.q,t.u.length,P1.copy(t.g.center).multiplyScalar(-t.u.length).applyQuaternion(t.q).add(t.now),e),Nd=(n,t,e,i)=>Ud(n,e,t.rot,t.length,t.pos,i),Od=(n,t)=>n+Math.max(n*b1,Math.min(6,t*.8)),D1=_e(),Go=_e();function kc(n,t,e,i,s){let{u:r,g:a}=n;Vo.subVectors(i,n.now),ti.crossVectors(Vo,e).multiplyScalar(n.mass/n.inertia).clampLength(0,E1),Ho(n,t,D1,Go),s?ti.copy(Go).multiplyScalar(.4):ti.add(Go).clampLength(0,Math.max(T1,Go.length())),n.last=t,ge.copy(n.rot).invert();let o=ti.clone().applyQuaternion(ge),l=o.length();(a.hits??=[]).push({at:t-r.die,dv:e.clone().applyQuaternion(ge).divideScalar(r.length),axis:o.normalize(),rate:l,q:a.q.clone()})}function Fd(n,{until:t,hit:e}){n.crashes=[];let i=[],s=[...n.kills].sort((v,m)=>v.die-m.die),r=n.ships.filter(v=>v.rank),a=new Set,o=new Map,l=new Map,c=new Map,h={n:_e(),at:_e()},u=new Map(r.map(v=>[v,zc(v,Td(v))])),f=new Map([...u].map(([v,m])=>[v,Math.max(...m.map(S=>S.at.length()+S.r))*v.length])),A=new Map(r.map(v=>[v,Dd(zc(v,Uo(v)),v.length)])),g=0;function _(v){if(v.breakup.core||v.breach)return;xe(v,v.die);let m=zc(v,Uo(v)),S=v.rot.clone(),C=v.pos.clone(),P=(v.wake??v.vel).clone();for(let R of v.knocks??[])P.add(R.push);for(let R of v.breakup.parts){let N=m.filter(G=>v.breakup.cells[G.cell]===R);if(!N.length)continue;let H=Math.max(...N.map(G=>G.at.distanceTo(R.center)+G.r))*v.length;if(H<w1)continue;let I=Dd(N,v.length);i.push({id:g++,u:v,g:R,rot:S,base:C,way:P,balls:N,reach:H,mass:I,inertia:I*(H*.58)**2,big:H>=S1,last:0,now:_e(),q:new ce})}}let d=s[0]?.die??1/0;for(let v=Math.ceil(d/gr)*gr;v<t;v+=gr){for(;s.length&&s[0].die<=v;)_(s.shift());for(let m of i)un(m,v);for(let m=0;m<i.length;m++){let S=i[m],C=v-S.u.die;if(!(!S.big||C<S.g.start+.7))for(let P=0;P<m;P++){let R=i[P];if(!R.big)continue;let N=S.now.x-R.now.x,H=S.now.y-R.now.y,I=S.now.z-R.now.z,G=S.reach+R.reach;if(N*N+H*H+I*I>G*G){S.u===R.u&&a.add(S.id*4096+R.id);continue}if(v-R.u.die<R.g.start+.7)continue;let X=S.id*4096+R.id,k=Bd(S,R,h);if(S.u===R.u&&!a.has(X)){k||a.add(X);continue}k&&w(S,R,v,k)}}for(let m of r){if(v<m.arrive+1||v>=m.die||v>=m.depart)continue;let S=!1;for(let C of i){if(v-C.u.die<C.g.start+.7||(S||(xe(m,v),S=!0),!C.big&&m.rank<2))continue;let P=C.reach+f.get(m);if(C.now.distanceToSquared(m.pos)>P*P)continue;let R="s"+C.id+"/"+m.id,N=Nd(C,m,u.get(m),h);if(!N){l.delete(R);continue}y(C,m,v,R,N)}}}function p(v,m){if(m(v-gr))return m(v),v;let S=v-gr,C=v;for(let P=0;P<5;P++){let R=(S+C)/2;m(R)?C=R:S=R}return m(C),C}function x(v,m,S){let C=p(v,S);return C>=m?C:S(m)?m:null}function w(v,m,S,C){let P=Math.max(v.u.die+v.g.start+.05,m.u.die+m.g.start+.05,v.last+.03,m.last+.03),R=x(S,P,I=>(un(v,I),un(m,I),Bd(v,m,h)>0));if(R===null){un(v,S),un(m,S);return}$e.copy(h.n),Ho(v,R,wn,ti),wn.add(zi.crossVectors(ti,Fo.subVectors(h.at,v.now))),Ho(m,R,zo,Ld),zo.add(zi.crossVectors(Ld,Id.subVectors(h.at,m.now))),wn.sub(zo);let N=-wn.dot($e),H=Od(N,C);if(H>.12){let I=H/(1/v.mass+1/m.mass+Vo.crossVectors(Fo,$e).lengthSq()/v.inertia+ti.crossVectors(Id,$e).lengthSq()/m.inertia);zi.copy(wn).addScaledVector($e,N).clampLength(0,H).multiplyScalar(-Cd);let G=$e.clone().add(zi.divideScalar(H)).multiplyScalar(I);kc(v,R,G.clone().divideScalar(v.mass),h.at),kc(m,R,G.clone().divideScalar(-m.mass),h.at);let X=Math.min(v.reach,m.reach),k=v.id*4096+m.id,tt=(o.get(k)??0)<=R;o.set(k,R+.9),tt&&N>.5&&n.crashes.push({t:R,at:h.at.clone(),normal:$e.clone(),drift:zo.clone().addScaledVector(wn,.5),a:v.u,b:m.u,partA:v.g,partB:m.g,size:X,closing:N,power:Pd(.16+N*.07+X*.006,.16,1)})}un(v,S),un(m,S)}function y(v,m,S,C,P){let R=Math.max(v.u.die+v.g.start+.05,m.arrive+1,v.last+.03),N=x(S,R,$=>(un(v,$),xe(m,$),Nd(v,m,u.get(m),h)>0));if(N===null){un(v,S),xe(m,S);return}$e.copy(h.n);let H=l.get(C);if(H)h.buried>.6&&$e.copy(H).applyQuaternion(m.rot);else{ge.copy(m.rot).invert();let $=v.now.clone().sub(m.pos).applyQuaternion(ge);$.x-=Pd($.x,-.4*m.length,.4*m.length),$.lengthSq()<.01&&$.set(0,1,0),l.set(C,$.normalize())}Ho(v,N,wn,ti),wn.add(zi.crossVectors(ti,Fo.subVectors(h.at,v.now))),wn.sub(m.vel);let I=c.get(C),G=I&&N-I.t<4?I.count+1:1,X=G>4;c.set(C,{t:N,count:G});let k=-wn.dot($e),tt=A.get(m),W=X&&h.buried<=.6?k+Math.min(1.5,P*.4):Od(k,P);if(W>.12){let $=W/(1/v.mass+1/tt+Vo.crossVectors(Fo,$e).lengthSq()/v.inertia);zi.copy(wn).addScaledVector($e,k).clampLength(0,W).multiplyScalar(-Cd);let j=$e.clone().add(zi.divideScalar(W)).multiplyScalar($);kc(v,N,j.clone().divideScalar(v.mass),h.at,X);let yt=(o.get(C)??0)<=N;o.set(C,N+1.4);for(let Ct of e(m,v,N,{contact:h.at.clone(),push:j.divideScalar(-tt),closing:k,fresh:yt&&k>.5,share:v.mass/tt}))s.includes(Ct)||s.push(Ct),s.sort((Q,dt)=>Q.die-dt.die)}un(v,S),xe(m,S)}let E=new Map;n.crashes=n.crashes.sort((v,m)=>m.power-v.power).filter(v=>{let m=E.get(v.a)??[];return E.set(v.a,m),m.every(S=>Math.abs(S-v.t)>.08)&&!!m.push(v.t)}).sort((v,m)=>v.t-m.t)}var{clamp:Hi}=Pe,bn=(n,t,e)=>new O(n,t,e),Gd=bn(),Wc=bn(),Hd=bn(),Vd=bn(),_r=bn();function vr(n,t,e,i=_r){return xe(n,e),xe(t,e),bd(n,n.pos,Gd.set(1,0,0).applyQuaternion(n.rot),Wc.set(0,1,0).applyQuaternion(n.rot),t,t.pos,Hd.set(1,0,0).applyQuaternion(t.rot),Vd.set(0,1,0).applyQuaternion(t.rot),i)}var yr=new Map;function Vc(n){let t=new Float32Array((2*hn+1)*3);for(let e=0;e<2*hn+1;e++)xe(n,e/2),n.pos.toArray(t,e*3);yr.set(n,t)}function Xc(n,t,e,i){let s=yr.get(n),r=yr.get(t),a=Math.min(2*hn,Math.round(e*2))*3,o=.51*(n.length+t.length)+i;return(s[a]-r[a])**2+(s[a+1]-r[a+1])**2+(s[a+2]-r[a+2])**2>o*o}var Wd=(n,t)=>t>n.arrive+.3&&t<Math.min(n.die,n.depart),bs=n=>n.length**2.4;function Xo(n,t,e,i,s,r,a,o){let l=i.rot.clone().invert(),c=(o.contact??r).clone().sub(i.pos).applyQuaternion(l).divideScalar(i.length),h={kind:t,t:e,end:e,target:i,gun:s,at:Hi(c.x,-.4,.4),bias:0,side:1,power:a,from:null,source:r.clone(),impact:!0,...o};return n.impacts.push(h),h}var Xd=[0,13,8,4.5,2.4];function Yo(n,t,e,i,s){if(e.clampLength(0,Xd[n.rank]),t>=n.die){(n.knocks??=[]).push({t,push:e});return}let r=i.clone().sub(n.pos).applyQuaternion(n.rot.clone().invert()).divideScalar(n.length),a=e.clone().applyQuaternion(n.rot.clone().invert()),o=e.length();(n.shoves??=[]).push({t,push:e,tau:s,yaw:Hi((r.z*a.x-r.x*a.z)*4/n.length,-.3,.3),roll:Hi((a.z*.5+r.z*a.y)*6/n.length+Math.sign(a.z||1)*o/n.length*.6,-.34,.34)})}function R1(n,t){if(n.impacts=[],n.blasts=[],n.rams=[],!n.ships[0].lane)return;let e=new Set([n.gravityTarget,n.gravity?.gun,...n.gravity?.victims??[],...n.wells.map(i=>i.source)]);for(let i of n.ships)Vc(i);n.game||I1(n,t,e),L1(n,t,e),zd(n);for(let i of n.ships)(i.shoves||i.ram)&&Vc(i);B1(n),zd(n),Gc(n.seed)&&N1(n,t,e),yr.clear(),n.impacts=n.impacts.filter(i=>i.t<i.target.die),n.kills.sort((i,s)=>i.die-s.die),n.impacts.sort((i,s)=>i.t-s.t)}var Hc=bn(),xr=bn(),Gi=bn();function Yd(n,t,e,i){let s=n.ram;n.ram=null,vr(n,t,e,Gi),Gi.negate(),xr.set(1,0,0).applyQuaternion(t.rot);let r=Hi(i.subVectors(n.pos,t.pos).dot(xr)/t.length,-.3,.3);Gi.addScaledVector(xr,-Gi.dot(xr)).normalize();let a=Gi.dot(Wc.set(0,1,0).applyQuaternion(t.rot)),o=Math.sqrt(Math.max(0,1-a*a)),l=r,c=0;for(let u of[0,.075,-.075,.15,-.15,.225,-.225])if(l=Hi(r+u,-.38,.38),c=Fc(t,l,a,o),c>t.length*.045)break;Hc.copy(t.pos).addScaledVector(xr,l*t.length).addScaledVector(Gi,c),i.subVectors(Hc,n.pos).normalize();let h=i.dot(Gi)<-.6;return i.multiplyScalar(-.42*n.length).add(Hc).sub(n.pos),n.ram=s,h}function zd(n){for(let{a:t,b:e,to:i}of n.rams){Yd(t,e,i,t.ram.delta),Yc(t),xe(e,i),xe(t,i);let s=n.impacts.find(r=>r.gun===t&&r.target===e&&r.kind==="ram"&&!r.scrape);t.wake.copy(e.vel).lerp(t.vel,.16),s.source.copy(t.pos),s.contact.set(.46,0,0).multiplyScalar(t.length).applyQuaternion(t.rot).add(t.pos)}}function I1(n,t,e){let i=[.8,.4],s=bn(),r=bn();for(let a of i){if(t()>a)continue;let o=null;for(let d of n.kills){let p=d.die;if(!(d.rank>3||d.breach||d.failure==="core"||e.has(d)||d.ram||p<n.firstShot+17||p>n.finale-8||p<d.arrive+14)&&!(d.systems&&d.systems.drive.down<p||n.rams.some(x=>Math.abs(x.to-p)<16||x.b===d))&&!(n.wells.some(x=>p>x.t-13&&p<x.t+11)||(n.highlights??[]).some(x=>p>x.t-6&&p<x.end+7)))for(let x of n.ships){if(x===d||x.rank<Math.max(2,d.rank)||e.has(x)||Xc(d,x,p,260)||!Wd(x,p-10)||x.die<p+7||x.depart<p+7||!Yd(d,x,p,s))continue;let w=s.length(),y=[0,210,150,95][d.rank];if(w>y||w<18)continue;let E=x.rank*.8+(x.f===d.f?0:1.3)+d.rank*.6-w/y*1.4+t()*.8;if(o&&E<=o.score)continue;let v={from:p-9.5,to:p,delta:s.clone(),target:x};d.ram=v;let m=!0;for(let S=p-8;S<p-.2&&m;S+=.6){xe(d,S),r.copy(d.pos);for(let C of n.ships){let P=Math.min(2*hn,Math.round(S*2))*3,R=yr.get(C),N=.51*(d.length+C.length)+9;if(!(C===d||C===x||(R[P]-r.x)**2+(R[P+1]-r.y)**2+(R[P+2]-r.z)**2>N*N||S<C.arrive||S>Math.min(C.depart,C.die+12))&&vr(d,C,S)<3){m=!1;break}}m&&S<p-1.6&&vr(d,x,S)<1&&(m=!1)}delete d.ram,m&&(o={score:E,a:d,b:x,ram:v})}}if(!o)continue;let{a:l,b:c,ram:h}=o,u=h.to;l.ram=h,Yc(l),Zd(n,l,h.from),l.felled="ram",l.failure="magazine",Vi(l,t),Mr(n,l),xe(c,u),xe(l,u);let f=l.vel.clone(),A=bs(l)/(bs(l)+bs(c));l.wake=c.vel.clone().lerp(f,.16);let g=bn(.46,0,0).multiplyScalar(l.length).applyQuaternion(l.rot).add(l.pos),_=f.clone().sub(c.vel).multiplyScalar(Math.max(.05,A)).clampLength(0,9);Xo(n,"ram",u,c,l,l.pos,1,{contact:g}),Yo(c,u,_,g,4.2),n.rams.push({a:l,b:c,from:h.from,to:u}),e.add(l),e.add(c)}}var qd=n=>n.length*[0,1.5,1.35,1.2,1.1][n.rank];function L1(n,t,e){let i=[...n.kills].sort((a,o)=>a.die-o.die),s=0,r=n.fleets.map(a=>a.ships.filter(o=>o.die<hn).length);for(let a=0;a<i.length;a++){let o=i[a],l=o.die;if(o.failure==="core")continue;let c=qd(o);n.blasts.push({t:l,u:o,reach:c});for(let h of n.ships){if(h===o||Xc(o,h,l,c+12)||!Wd(h,l+.1))continue;let u=Math.max(0,vr(o,h,l));if(u>c)continue;let f=1-u/c,A=f**1.35*Math.min(1,(o.length/h.length)**.8);if(A<.07)continue;let g=l+.12+u/(c*1.5),_=_r.clone();if(g>=Math.min(h.die,h.depart)-.05)continue;let d=o.ram?.target===h,p=o.pos.clone();d||Xo(n,"blast",g,h,o,p,A,{drain:20+190*A}),d||Yo(h,g,_.multiplyScalar(11*A*Math.sqrt(Math.min(1.6,o.length/h.length))),p,3.1);let x=g+.5+t()*1.9;if(!n.game&&h.rank<3&&h.rank<=o.rank&&!h.ram&&!e.has(h)&&s<3&&A>.42&&t()<.62&&x<h.die-1&&x<n.finale-3&&r[h.f.side]<h.f.ships.length*.8&&x>h.arrive+4){let w=n.impacts.at(-1);w.breaks=!0,Qd(n,h,x,t),s++,r[h.f.side]++,i.push(h),i.splice(a+1,1/0,...i.slice(a+1).sort((y,E)=>y.die-E.die))}}}}function Qd(n,t,e,i){t.die=e,t.depart=1/0,t.felled="blast",t.failure="magazine",n.kills.includes(t)||n.kills.push(t),Vi(t,i),Mr(n,t),n.raids=n.raids.filter(s=>!(s.target===t&&s.end>e)),Zd(n,t,e)}function Zd(n,t,e){for(let i of n.raids)if(i.gun===t&&i.end>e-1){let s=t.f.ships.find(r=>r!==t&&r.arrive+1<i.t&&r.die>i.end+1&&!r.ram&&(r.systems?.guns.down??1/0)>i.end);s&&(i.gun=s)}}function kd(n,t,e){if(vr(n,t,e)>0)return-1;let i=(s,r,a,o,l)=>{let c=o.clone().sub(s.pos),h=_r.dot(r),u=l*_r.dot(a),f=Math.sqrt(Math.max(0,1-h*h-u*u)),A=Math.hypot(u,f)||1;return Math.hypot(Fc(s,c.dot(r)/s.length,u/A,f/A)*A,h*s.length*.16)};return i(n,Gd,Wc,Ar,1)+i(t,Hd,Vd,mr,-1)-Ar.distanceTo(mr)}function B1(n){let t=n.ships,e=new Map,i=.5,s=Gc(n.seed);for(let r=n.firstShot;r<n.finale+4;r+=i)for(let a=1;a<t.length;a++)for(let o=0;o<a;o++){let l=t[a],c=t[o],h=a*1e3+o;if(s&&r>=Math.min(l.die,c.die)||Xc(l,c,r,0)||r<l.arrive+1||r<c.arrive+1||r>Math.min(l.depart,c.depart)||r>=l.die&&r>=c.die||r>Math.min(l.die,c.die)+14||(e.get(h)??-9)>r||l.ram?.target===c||c.ram?.target===l)continue;let u=kd(l,c,r);if(u<.5)continue;let f=_r.clone(),A=l.pos.clone().lerp(c.pos,l.length/(l.length+c.length)),g=r>=l.die||r>=c.die,_=bs(c)/(bs(l)+bs(c)),d=u;for(let w=r+1;w<r+12;w+=1)d=Math.max(d,kd(l,c,w));d=Math.min(d+4,40),xe(l,r),xe(c,r);let p=l.vel.distanceTo(c.vel),x=Hi(.3+p*.05+Math.min(l.length,c.length)/300,.3,.9);for(let[w,y,E,v]of[[l,c,_,-1],[c,l,1-_,1]])r<w.die&&Xo(n,"ram",r,w,y,y.pos,x*(g?.7:1),{contact:A,scrape:!0}),Yo(w,r,f.clone().multiplyScalar(v*E*d/2.4),A,3),Vc(w);e.set(h,r+13)}}function N1(n,t,e){let i=n.fleets.map(a=>a.ships.filter(o=>o.die<hn).length),s=new Map,r=0;Fd(n,{until:n.finale+12,hit(a,o,l,{contact:c,push:h,closing:u,fresh:f,share:A}){let g=Hi(.2+u*.045+o.reach/a.length*.7,.2,.95),_=null;f&&!o.big?n.crashes.push({t:l,at:c,normal:h.clone().negate().normalize(),drift:a.vel.clone(),a:o.u,b:a,size:o.reach,closing:u,power:g*.6}):f&&(l-(s.get(a)??-9)>.8||g>.6)&&(s.set(a,l),_=Xo(n,"ram",l,a,o.u,c.clone(),g,{contact:c,scrape:!0,debris:!0,drain:15+130*g*Math.min(1,A*2),size:o.reach*1.6,section:o.g,closing:u})),!e.has(a)&&!n.rams.some(p=>p.a===a||p.b===a)&&h.length()>.04&&Yo(a,l,h.clampLength(0,Xd[a.rank]*.5),c,3);let d=l+.35+t()*.5;if(!n.game&&_&&a.die>=hn&&o.big&&r<2&&a.rank===1&&A>.3&&u>4.5&&!e.has(a)&&!a.ram&&!n.rams.some(p=>p.b===a)&&d<n.finale-3&&i[a.f.side]<a.f.ships.length*.8){_.breaks=!0,r++,i[a.f.side]++;for(let p of n.impacts)p.gun===a&&!p.debris&&p.t>d&&p.target.shoves&&(p.target.shoves=p.target.shoves.filter(x=>x.t!==p.t));return n.impacts=n.impacts.filter(p=>p.gun!==a||p.debris||p.t<=d),Qd(n,a,d,t),n.blasts.push({t:d,u:a,reach:qd(a)}),[a]}return[]}})}var Ce=(n,t,e)=>new O(n,t,e),{clamp:Sr,lerp:qM,smoothstep:En}=Pe,QM=Math.PI*2;function O1(n){let t=2166136261;for(let e=0;e<n.length;e++)t=Math.imul(t^n.charCodeAt(e),16777619);return t>>>0}function ni(n){let t=O1(n),e=()=>{let i=t+=1831565813;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return e.pick=i=>i[Math.floor(e()*i.length)],e.range=(i,s)=>i+(s-i)*e(),e}var hn=150;var Jd=.72,ZM=[.23,.47,.86,1.14],JM=n=>n?14:27;function $M(n){let t=ni(n+"/fragments");return Array.from({length:187},()=>{let e=t.range(.06,.68);return{dir:Ce(t()-.5,t()-.5,t()-.5).normalize().multiplyScalar(e),spin:t()*6,power:t.range(.45,1.52),delay:t.range(0,.64)}})}function KM(n,t){return wr(n,n.failure==="core"?-.19:n.failure==="drive"?-.34:n.failure==="fuel"?.09:n.breach?.bow?-.04:.18,0,0,t)}function jM(n,t){for(let e of n.kills){if(e.rank<3)continue;let i=t-e.die;if(i>.19&&i<1.84)return 1-.58*En(i,.19,.42)*(1-En(i,1.19,1.84))}return 1}function t2(n,t){return t>n.depart?Sr((t-n.depart)/Jd,0,1)**3*2400:-(Sr((n.arrive-t)/Jd,0,1)**3)*(1150+n.length*2)}var kn=new Rn(0,0,0,"YXZ"),U1=Ce();function Ss(n,t,e=n.pos){n.strains&&(n.strain=cd(n.strains,t));let{f:i,phase:s,origin:r,rank:a,yaw:o}=n,l=i.sign,c=[0,1.03,.82,.58,.47][a],h=Math.min(t,n.systems?.drive.down??1/0),u=s+h*.038,f=e===n.pos?n.vel:U1;f.set(l*(c+.19*Math.cos(u)),.26*Math.cos(u*1.14),l*(.304*Math.sin(u)-c*Math.sin(o)));let A=gd(n,t,e,f);e.add(r),e.x+=l*(h*c+Math.sin(u)*5),e.z-=l*(h*c*Math.sin(o)+8*Math.cos(u)),e.y+=Math.sin(u*1.14)*6;let g=n.lane?Ed(n,t,e,f):null;if(e===n.pos){if(kn.set(.035*Math.cos(u)+A.bank,o+(l<0?Math.PI:0)+.1*Math.sin(u)+A.yaw,.045*Math.sin(u*1.14)),g&&(kn.x+=se.bank,kn.y+=se.yaw,se.charge)){let _=kn.y+(n.ram.way??0),d=Math.atan2(-se.run.z,se.run.x)-_;se.turn=(n.ram.way??0)+Math.atan2(Math.sin(d),Math.cos(d)),kn.y+=se.turn*se.charge,kn.z+=(Math.atan2(se.run.y,Math.hypot(se.run.x,se.run.z))-kn.z)*se.charge}n.rot.setFromEuler(kn)}return e}function Yc(n){n.ram.way=0,Ss(n,n.ram.to),n.ram.way=se.turn}function xe(n,t){if(Ss(n,Math.min(t,n.die)),t>n.die&&!n.breakup?.core&&(n.pos.addScaledVector(n.wake??n.vel,t-n.die),n.knocks))for(let e of n.knocks)t>e.t&&n.pos.addScaledVector(e.push,t-e.t)}var qo=Ce(),Qo=Ce(),_i=Ce();function Kd(n,t,e=n.pos){let{f:i,phase:s,row:r,wing:a}=n,o=i.sign,l=r.phase+t*r.speed-Math.abs(a)*.055,c=l*1.59+r.bank,h=s+t*.46;e.set((r.x+Math.sin(l)*r.range+Math.sin(h)*2.6)*o,r.y+Math.cos(c)*r.high+a*1.85+1.6*Math.cos(h),(r.z+r.cross*Math.sin(l*2+r.bank)+a*6.2+Math.cos(h)*4)*o);let u=t-n.arrive,f=r.home,A=Math.min(f.link.down,i.blackout,(r.base??f).die),g=En(u,6,r.mission==="hunt"?18:13)*(1-En(t,A,A+7));if(g>0&&r.mission==="escort"){let p=t*.171+r.bank+a*.046;_i.set(Math.cos(p)*(f.length*.61+37)-Math.abs(a)*4,18+10*Math.sin(p*2)+a*2.7,r.side*(f.length*.33+28)+Math.sin(p)*23+a*4.4),e.lerp(_i.applyQuaternion(f.rot).add(f.pos),g)}else if(g>0&&r.mission==="hunt"){let p=r.prey.members[n.k%r.prey.members.length],x=t-1.05-Math.abs(a)*.19,w=g*(1-En(x,p.die,p.die+8));x>p.arrive&&w>0&&(jd(p,Math.min(x,p.die),_i),_i.y+=5+a*1.45,_i.z+=a*2.7,e.lerp(_i,w),e.y+=Math.sin(w*Math.PI)*(36+a*3))}else if(g>0&&r.mission==="strike"&&r.target){let p=r.target,x=g*(1-En(t,p.die-1,p.die+5));if(x>0){let w=t*.34+r.bank+a*.055;_i.set(Math.cos(w)*(p.length*.78+44)-Math.abs(a)*4.5,Math.sin(w*2)*(p.length*.26+24)+a*3.2,Math.sin(w)*(p.length*.52+34)+r.side*14+a*4.8),e.lerp(_i.applyQuaternion(p.rot).add(p.pos),x*.88)}}if(t>A){let p=En(t,A,A+9);e.z+=p*a*13,e.y+=p*Math.sin(s)*31,t>i.ships[0].die&&(e.x-=o*6*(t-i.ships[0].die)**2)}let _=21,d=1;if(u<8){let p=Je(f);_=p?jn.speed:21,d=p?jn.until:1;let x=jn.x+Math.max(0,u)*_/f.length,w=Math.min(x,.56);p?wr(f,w,jn.y,r.side*jn.z,qo):wr(f,-.06,.018,r.side*Dc[f.f.family].bay,qo),(p?Qo.set(1,0,0):Qo.set(1,.06,r.side*.42)).applyQuaternion(f.rot),qo.addScaledVector(Qo,p?(x-w)*f.length:Math.max(0,u)*_),e.lerp(qo,1-En(u,d,8))}if(e===n.pos){let p=n.vel.set(o*(Math.cos(l)*r.range*r.speed+1.196*Math.cos(h)),-Math.sin(c)*r.high*r.speed*1.59-.736*Math.sin(h),o*(r.cross*Math.cos(l*2+r.bank)*2*r.speed-1.84*Math.sin(h)));u<8&&p.lerp(Qo.multiplyScalar(_),1-En(u,d,8)),n.rot.setFromEuler(kn.set(.58*Math.sin(c)+.14*Math.sin(h),Math.atan2(-p.z,p.x),Math.atan2(p.y,Math.hypot(p.x,p.z))))}return e}var Ke=6,dn=Ce(),ei=Ce(),$d=Ce();function e2(n){let t=new Map,e=Ce(),i=Ce(),s=Ce(),r=Ce(),a=Ce();function o(c){for(let h=Math.floor((c.pos.x-17)/32);h<=Math.floor((c.pos.x+17)/32);h++)t.has(h)||t.set(h,[]),t.get(h).push(c)}n.collisions=[];let l=hn*Ke+2;for(let c of n.fighters)c.path=new Float32Array(l*3),c.first=Math.ceil(c.arrive*Ke),c.avoid=0,c.last=0,c.dodge=0;for(let c of n.ships)c.axis=Ce();for(let c=0;c<l;c++){let h=c/Ke;for(let u of n.ships)xe(u,h),u.axis.set(1,0,0).applyQuaternion(u.rot),h>=u.die&&qc(u,h-u.die);for(let u of t.values())u.length=0;for(let u of n.fighters){if(c<u.first||c>Math.ceil(u.die*Ke))continue;Kd(u,h,e),c===u.first&&e.toArray(u.path,c*3),dn.fromArray(u.path,Math.max(c-1,u.first)*3),ei.copy(e),ei.y+=u.avoid,r.subVectors(ei,dn).clampLength(0,10),u.avoid*=.93,u.dodge*=.75;let f=null;if(!n.game){for(let A of n.blasts??[])if(h>=A.t&&h<A.t+.5&&h-u.arrive>2&&e.distanceTo(A.u.pos)<A.reach*.62){f=A.u,u.scorched=!0;break}}if(!f)for(let A of n.ships){let g=A.length;if(e.distanceToSquared(A.pos)>(g*.84+36)**2)continue;let _=A===u.row.home,d=_&&Je(A)?En(h-u.arrive,jn.until,jn.until+2.6):_&&h-u.arrive<1.6?0:1;if(!d)continue;let x=Math.max(0,h-A.die)?A.breakup.parts:null;for(let w=0;w<(x?.length||1);w++){let y=x?.[w];if(y?.dead)continue;let E=y?y.half:.49;y?(a.set(1,0,0).applyQuaternion(y.q).applyQuaternion(A.rot),s.copy(y.center).applyQuaternion(y.q).add(y.offset).multiplyScalar(g).applyQuaternion(A.rot).add(A.pos)):(a.copy(A.axis),s.copy(A.pos)),i.subVectors(ei,s);let v=i.dot(a),m=(y?y.wide:A.f.family||Je(A)?mi(A).bay+.002:.18)*g+2,S=(y?y.high:.12)*g+2;if(Math.abs(v)>g*E+29)continue;i.addScaledVector(a,-Sr(v,-g*E,g*E));let C=Math.hypot(i.x,i.z);if(C>m+24||Math.abs(i.y)>S+24)continue;let P=Math.sign(i.y)||1,R=Math.max(0,S+9-Math.abs(i.y))*(1-En(C,m,m+24)),N=Math.min(u.row.mission==="hunt"?7:4.4,R)*d;if(u.avoid+=P*N,C<m&&Math.abs(i.y)<S){let H=Math.max(0,S-Math.abs(i.y)-N)*d;if(H>4.5&&Math.abs(r.y)>3.6&&h-u.arrive>3&&C<m*.77){f=A;break}u.avoid+=P*H}}if(f)break}e.y+=u.avoid;for(let A of t.get(Math.floor(e.x/32))??[]){if(A.die<=h||A.row===u.row||A.row.home===u.row.home&&Je(u.row.home)&&A.row.side!==u.row.side&&h-Math.max(u.arrive,A.arrive)<jn.until)continue;let g=e.x-A.pos.x,_=e.y-A.pos.y,d=e.z-A.pos.z;if(g*g+_*_+d*d>289)continue;let p=3*Math.max(c-1,A.first);s.set(dn.x-A.path[p],dn.y-A.path[p+1],dn.z-A.path[p+2]),i.set(g,_,d).sub(s);let x=i.lengthSq(),w=Sr(-s.dot(i)/Math.max(1e-4,x),0,1),y=s.addScaledVector(i,w).length();if(!n.game&&y<1.32&&x>7&&h-u.arrive>1&&h-A.arrive>1){e.lerp(dn,1-w),A.die=h,A.pos.copy(e),e.toArray(A.path,c*3),f=A;break}if(y<5){let E=(_<0?-1:1)*(5-y)*.65;u.avoid+=E,e.y+=E}}if(f&&n.game&&(f=null),f){if(u.die=h,u.scorched){u.pos.copy(e),e.toArray(u.path,c*3),o(u);continue}u.collision=!0,n.collisions.push({t:h,other:f,u,pos:e.clone(),velocity:r.clone().multiplyScalar(Ke)})}u.pos.copy(e),e.toArray(u.path,c*3),o(u)}}}function jd(n,t,e=n.pos){if(!n.path)return Kd(n,t,e);let i=Sr(t*Ke,n.first,Math.ceil(n.die*Ke)),s=Math.min(Math.floor(i),hn*Ke),r=Math.max(n.first,s-1),a=Math.min(s+1,Math.ceil(n.die*Ke));if(dn.fromArray(n.path,s*3),ei.fromArray(n.path,a*3),e.lerpVectors(dn,ei,i-s),e===n.pos){dn.fromArray(n.path,r*3);let o=n.vel.subVectors(ei,dn).multiplyScalar(Ke/Math.max(1,a-r));if(a>s){let l=Math.min(a+1,Math.ceil(n.die*Ke),hn*Ke+1);dn.fromArray(n.path,s*3),ei.fromArray(n.path,l*3),$d.subVectors(ei,dn).multiplyScalar(Ke/(l-s)),o.lerp($d,i-s)}n.rot.setFromEuler(kn.set(.53*Math.sin(n.row.bank+t*.29)+.15*Math.sin(n.phase+t*.46),Math.atan2(-o.z,o.x),Math.atan2(o.y,Math.hypot(o.x,o.z))))}return e}function n2(n,t){for(let e of n.ships)xe(e,t),e.breach?.bow&&pd(e,t),e.loose&&fd(e.loose,t),t>=e.die&&qc(e,t-e.die);for(let e of n.fighters)jd(e,Math.min(t,e.die))}function i2(n){let t=ni(n.seed+"/reactors");n.game||(n.wells=[]);for(let e of n.kills){e.failure=e.rank===4||e.chainFailure?"magazine":t.pick(["drive","magazine","fuel","core"]),Vi(e,ni(n.seed+"/break/"+e.id));let i=e.f.side+":"+e.rank,s=e===n.gravityTarget||e.breach||n.breachedRanks.has(i);e.failure==="core"&&e.rank>=3&&!s?(n.breachedRanks.add(i),Ss(e,e.die),e.breach=Ic(e,e.die+.09,!1),n.wells.push({t:e.die+.6,p:wr(e,-.19,0,0),radius:e.length*1.28,source:e})):e.failure==="core"&&e.rank>=3&&s&&(e.failure=t.pick(["drive","magazine","fuel"]),Vi(e,ni(n.seed+"/break/"+e.id)))}if(!n.wells.length&&t()<.68){let e=n.kills.find(i=>i.rank===3&&i!==n.gravityTarget&&!i.breach&&!i.chainFailure&&!n.breachedRanks.has(i.f.side+":"+i.rank));e&&(e.failure="core",n.breachedRanks.add(e.f.side+":"+e.rank),Vi(e,ni(n.seed+"/break/"+e.id)),Ss(e,e.die),e.breach=Ic(e,e.die+.09,!1),n.wells.push({t:e.die+.6,p:wr(e,-.19,0,0),radius:e.length*1.28,source:e}))}for(let e of n.kills)Mr(n,e)}function wr(n,t,e,i,s=Ce()){return To(n,t,e,i,s).multiplyScalar(n.length).applyQuaternion(n.rot).add(n.pos)}function s2(n,t){let e=0,i=n.length;for(;e<i;){let s=e+i>>1;n[s].t<t?e=s+1:i=s}return e}var Qc=new O,F1=n=>n.rank===4||n.rank===3&&!n.breach&&!n.breakup.core,{exp:Zo,sin:Wi,cos:Zc,sqrt:z1,abs:k1,hypot:tf,min:br,max:Jo}=Math,ef=(n,t,e)=>{let i=br(1,Jo(0,(n-t)/(e-t)));return i*i*(3-2*i)},G1=n=>n>200?1:200/n;function Mr(n,t){F1(t)&&H1(t,ni(n.seed+"/bend/"+t.id))}function H1(n,t){let e=n.breakup,i=n.length,s=t.range(-.6,.6)+(t()<.5?0:Math.PI),r=n.f.family===2?.3:1,a=.17*(.5+.5*r),o=G1(i);e.bent={tau:.9*i/120,give:r,pace:o,fold:[Zc(s)*a,Wi(s)*a],row:-1};for(let l of e.parts){let c=l.start;l.start=.42/o+l.center.distanceTo(e.source)*i*10/1100+t.range(0,.26)/o,l.after+=l.start-c,V1(l,e,t)}}function V1(n,t,e){n.tau=t.bent.tau*(n.section?.7:1),n.drift.multiplyScalar(.4).clampLength(0,.16),n.spin=br(.2,n.spin*.42),n.impulse*=.5;let i=e.range(-1.2,1.2)+(e()<.5?0:Math.PI),s=Jo(.05,n.half),r=br(.05,1.5*s*s)*e.range(.6,1)*t.bent.give/(s*s);n.crook=[Zc(i)*r,Wi(i)*r,e.range(-1.9,1.9)*br(1,.2/s)*t.bent.give]}var Jc=(n,t)=>n-t*(1-Zo(-n/t)),W1=[-.302,-.074,.119,.306];function c2({cells:n,open:t},e){let i=0,s=e.section??e;return n.forEach((r,a)=>{r===s&&(i|=t[a]&15)}),i}function X1(n,t,e,i,s){let{x:r,y:a,z:o}=e,l=n.source,{fold:[c,h],give:u,pace:f}=n.bent,A=i*f,g=r-l.x,_=tf(g,a-l.y,o-l.z),d=tf(a,o)+.004,p=.058*Zo(-_*_/.075)*(.8+.3*u*Wi(r*43+a*31+l.z*50)*Wi(o*37-r*19+a*23))*ef(A-_*.55,-.05,1.05)*br(1,d/.03)/d;a+=a*p,o+=o*p;let x=(z1(g*g+.008)-.0894)*ef(A,.1,3.4);a+=c*x,o+=h*x;let w=(i-t.start)*f;if(w>0){let y=1-Zo(-w/1.5),E=r-t.center.x,[v,m,S]=t.crook,C=S*E*y,P=Zc(C),R=Wi(C),N=a-t.center.y,H=o-t.center.z,I=e.x+n.layout.slope*e.y-.14*e.z,G=0;W1.forEach((k,tt)=>{t.rips>>tt&1&&(G=Jo(G,Zo(-k1(I-k)/.034)))});let X=u*G*y*(.013+.017*Wi(e.y*51+e.z*44+t.center.x*20))/d;a=t.center.y+N*P-H*R+v*E*E*y+e.y*X,o=t.center.z+N*R+H*P+m*E*E*y+e.z*X,r+=u*G*y*.006*Wi(e.y*73+e.z*61)}return s.set(r,a,o)}function h2(n,t,e,i,s){let r=n.breakup;return To(n,e.x,e.y,e.z,Qc),r?.bent&&t.crook?X1(r,t,Qc,i,s):s.copy(Qc),s.applyQuaternion(t.q).add(t.offset)}var u2=`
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
}`;function d2(n,t){let e=Object.keys(n.attributes).filter(w=>!n.attributes[w].isInstancedBufferAttribute),i=e.map(w=>n.attributes[w]),s=i.map(w=>w.itemSize),r=i[0].count,a=[],o=0;for(let w of s)a.push(o),o+=w;let l=a[e.indexOf("position")],c=a[e.indexOf("tear")]+3,h=a[e.indexOf("zone")],u=new Float32Array(r*o*4),f=r;i.forEach((w,y)=>{for(let E=0;E<r;E++)for(let v=0;v<s[y];v++)u[E*o+a[y]+v]=w.array[E*s[y]+v]});function A(w,y){if((f+1)*o>u.length){let C=new Float32Array(u.length*2);C.set(u),u=C}let E=f*o;w*=o,y*=o;for(let C=0;C<o;C++)u[E+C]=(u[w+C]+u[y+C])/2;u[E+h]=u[w+h];let v=u[w+c],m=u[y+c],S=Math.floor(v)&Math.floor(m);return S?u[E+c]=S+(v%1+m%1)/2:u.fill(0,E+c-3,E+c+1),f++}let g=(w,y)=>(w=w*o+l,y=y*o+l,(u[w]-u[y])**2+(u[w+1]-u[y+1])**2+(u[w+2]-u[y+2])**2),_=t*t,d=[];function p(w,y,E){let v=g(w,y),m=g(y,E),S=g(E,w),C=Jo(v,m,S);if(C<=_){d.push(w,y,E);return}if(C===v){let P=A(w,y);p(w,P,E),p(P,y,E)}else if(C===m){let P=A(y,E);p(w,y,P),p(w,P,E)}else{let P=A(E,w);p(w,y,P),p(P,y,E)}}for(let w=0;w<r;w+=3)p(w,w+1,w+2);let x=new Ne;return e.forEach((w,y)=>{let E=s[y],v=new Float32Array(d.length*E);for(let m=0;m<d.length;m++)for(let S=0;S<E;S++)v[m*E+S]=u[d[m]*o+a[y]+S];x.setAttribute(w,new qe(v,E))}),x}var jt=(n,t,e)=>new O(n,t,e),{smoothstep:$c}=Pe,$o=20;function Y1(n,t){return{cuts:[-.302,-.074,.119,.306],slope:n.family?-.3:.23,width:(n.family?[0,.052,.064,.08,.096]:[0,.038,.047,.069,.073])[t],top:[0,.035,.043,.058,.052][t]}}var q1=n=>n.x,sf=n=>n.y,Kc=n=>n.z,jo=16,tl=32,jc=64;function Ko(n,t,e,i){let s=!1,r=!1;for(let c of n)for(let h of c)t(h)<e?s=!0:r=!0;if(!r)return[n,[]];if(!s)return[[],n];let a=[],o=[],l=[];for(let c of n){let h=[],u=[],f=c.at(-1),A=t(f)-e;for(let g of c){let _=t(g)-e;if(A<0!=_<0){let d=f.clone().lerp(g,A/(A-_));d.seam=i|f.seam&g.seam,h.push(d),u.push(d),l.push(d)}(_<0?h:u).push(g),f=g,A=_}h.length>2&&(h.interior=c.interior,a.push(h)),u.length>2&&(u.interior=c.interior,o.push(u))}if(l.length>=3){let c=jt();for(let f of l)c.add(f);c.divideScalar(l.length);let h=t===Kc?f=>Math.atan2(f.y-c.y,f.x-c.x):t===sf?f=>Math.atan2(f.x-c.x,f.z-c.z):f=>Math.atan2(f.z-c.z,f.y-c.y);l.sort((f,A)=>h(f)-h(A));let u=[...l].reverse();u.interior=l.interior=i,a.push(l),o.push(u)}return[a,o]}function nf(n,t,e){let i=n%4;return t===jc?jt(0,i===3?-1:1,0):t===jo?jt(0,0,i===1?1:-1):t===tl?jt(0,0,i===2?-1:1):jt(1,e,-.14).normalize().multiplyScalar(t===1<<(n>>2)?1:-1)}function Q1(n,t,e,i){let s=t.interior;if(!s&&!t.some((o,l)=>o.seam&t[(l+1)%t.length].seam))return t;let r=jt(),a=[r];for(let o=0;o<t.length;o++){let l=t[o],c=t[(o+1)%t.length],h=l.seam&c.seam;if(r.add(l),a.push(l),!h)continue;let u=l.distanceTo(c);!s&&u>.009&&n.edges.push({a:l,b:c,id:e,bit:h,steps:Math.ceil(u/n.pitch),color:i,normal:nf(e,h,n.layout.slope)});let f=Math.ceil(u/n.pitch);for(let A=1;A<f;A++){let g=l.clone().lerp(c,A/f);g.seam=h,a.push(g)}}return r.divideScalar(t.length),s&&(r.seam=s,r.bend=nf(e,s,n.layout.slope).multiplyScalar(-.018)),a.push(a[1]),a}function g2(n,t){for(let{a:e,b:i,id:s,bit:r,normal:a}of n.edges){let o=e.distanceTo(i);if(o<.021||t()>.29)continue;let l=jt().subVectors(i,e).normalize(),c=jt().crossVectors(a,l).normalize(),h=jt().lerpVectors(e,i,t.range(.31,.69)),u=t.range(.022,.067),f=Math.min(o*.47,t.range(.007,.022)),A=t.range(-1.72,1.72),g=t.range(.81,2.4),_;for(let d=0;d<=5;d++){let p=[];for(let x of[-1,1]){let w=d/5*(x===1?.79:1),y=w*g,E=x*f*.5*(1-w*.39),v=h.clone().addScaledVector(l,E).addScaledVector(a,-w*.008);v.seam=r,d&&(v.bend=jt().addScaledVector(a,w*.008+u*Math.sin(y)/g).addScaledVector(c,u*(1-Math.cos(y))/g+E*Math.sin(w*A)).addScaledVector(l,E*(Math.cos(w*A)-1)),v.heat=d===5?.93:.22),p.push(v)}if(_){let x=[_[0],_[1],p[1],p[0]];n.poly(x,6910071,s,r),n.poly(x.reverse(),4539205,s,r)}_=p}}}function x2(n,t){let{parts:e,cells:i,open:s}=n.breakup;for(let r of e){r.breaches=[];let a=n.model.edges.filter(o=>i[o.id]===r&&s[o.id]&o.bit);for(let o=0;o<n.rank*6&&a.length&&r.breaches.length<n.rank;o++){let l=t.pick(a),c=jt().lerpVectors(l.a,l.b,t.range(.13,.87));if(r.breaches.some(f=>f.point.distanceTo(c)<.052))continue;let h=l.normal.clone().addScaledVector(jt(t()-.5,t()-.5,t()-.5),.68).normalize(),u=r.start+r.breaches.length*t.range(.38,.93)+t.range(.03,.29);r.breaches.push({point:c,n:h,delay:u,seed:Math.floor(t()*150),size:t.range(.58,1.37)})}r.breaches.length&&r.fire.copy(r.breaches[0].point)}}function _2(n,t,e,i){let{cuts:s,width:r,top:a,slope:o}=n.layout,l=h=>q1(h)+o*h.y-.14*h.z;function c(h,u){for(let f of h)n.poly(Q1(n,f,u,e),f.interior?2697002:e,u,f.interior)}if(i.length===2&&i[1][0]-i[0][0]<.061&&i[0][3]<.048&&i[0][4]<.066){let h=i[0],u=i[1],f=(h[0]+u[0])*.5,A=(h[1]+u[1])*.5,g=(h[2]+u[2])*.5,_=0;for(;_<4&&f+o*A-.14*g>s[_];)_++;c(t,_*4+(g<-r?1:g>r?2:A>a?3:0));return}for(let h=0;h<5&&t.length;h++){let[u,f]=h===4?[t,[]]:Ko(t,l,s[h],1<<h);if(t=f,!u.length)continue;let[A,g]=Ko(u,Kc,-r,jo),[_,d]=Ko(g,Kc,r,tl),[p,x]=Ko(_,sf,a,jc);c(p,h*4),c(A,h*4+1),c(d,h*4+2),c(x,h*4+3)}}function Z1(n,t,e,i,s){let r=t*4+e;return n==="core"?t===1?r+1:t===0?e===0?0:e:t===2&&e!==0?r+1:t===4&&e===i&&s?17:19:n==="drive"?t===0?e===i||s?r+1:1:t===1&&(e===i||e===3)?r+1:0:n==="fuel"?e===i&&t>=1&&t<=3?s?t:1:e===3&&t===2?12:t===4&&s?15:0:t<2?e===3&&s?5:0:t===4?e===i?17:18:e===0&&!s?8:r+1}function J1(n,{source:t,energy:e,core:i,field:s},r,a){let o=jt().subVectors(n.max,n.min),l=Math.max(.15,o.x*.78+o.z*.95+o.y*.42),c=jt().subVectors(n.center,t),h=c.length();h<.01&&c.set(n.center.x>=0?1:-1,n.center.y>=0?1:-1,n.center.z>=0?1:-1);let u=c.clone();u.y*=2.1,u.z*=1.45,u.normalize();let f=jt(a.range(-.24,.24),a.range(-.24,.24),a.range(-.24,.24));f.addScaledVector(u,-f.dot(u));let A=u.clone().add(f).normalize(),g=1/(.38+h*1.45);n.drift=A.multiplyScalar(e*g*a.range(.046,.078)/l),n.axis=jt(a()-.5,a()-.5,a()-.5).normalize(),n.spin=a.range(.14,.32)/l,n.start=.064+h*.24+a.range(.024,.121),r==="magazine"&&(n.start+=Math.max(0,.23-n.center.x)*.58),n.duration=a.range(1.05,1.8),n.jet=jt(a()-.5,a()-.5,a()-.5).normalize(),n.jet.dot(u)<.15&&n.jet.addScaledVector(u,.3-n.jet.dot(u)).normalize(),n.after=n.start+a.range(.35,1.89),n.impulse=n.fall||a()<.32?0:e*a.range(.014,.044)/l,n.twist=new ce,n.fire=n.center.clone().addScaledVector(n.jet,-Math.min(.068,n.radius*.41)),n.field=s,n.warped=i,n.dead=!1}function Vi(n,t){let e=Y1(n.f,n.rank),i=t()<.5?1:2,s=t()<.5,r=new Map,a=[],o=n.failure==="core"&&n.rank>=3,l=[-.514,...e.cuts,.524],c=jt(-.19,0,0),h=n.failure==="drive"?-.37:n.failure==="magazine"?.16:o?-.19:.04,u=jt(h,.018,o?0:(i===1?-1:1)*e.width*.55),f=o?.86:n.failure==="magazine"?1.32:n.failure==="drive"?1.1:.91;for(let d=0;d<$o;d++){let p=d>>2,x=d%4,w=Z1(n.failure,p,x,i,s),y=r.get(w);y||(y={id:w,min:jt(1,1,1),max:jt(-1,-1,-1),center:jt(),offset:jt(),q:new ce,fall:o&&p===1},r.set(w,y));let E=e.width,v=E*mi(n).wide;y.min.min(jt(l[p],x===3?e.top:-.061,x===1?-v:x===2?E:-E)),y.max.max(jt(l[p+1],x===3?.136:e.top,x===1?-E:x===2?v:E)),a.push(y)}let A=[...r.values()];for(let d of A){let p=jt().subVectors(d.max,d.min);d.center.lerpVectors(d.min,d.max,.5),d.radius=.5*p.length(),d.half=p.x*.5,d.wide=p.z*.5,d.high=p.y*.5,J1(d,{source:u,energy:f,core:o,field:c},n.failure,t)}let g=new Uint8Array($o);function _(d,p,x){a[d]!==a[p]&&(g[d]|=x,g[p]|=x)}for(let d=0;d<$o;d++)d+4<$o&&_(d,d+4,1<<(d>>2)),d%4===0&&(_(d,d+1,jo),_(d,d+2,tl),_(d,d+3,jc),_(d+3,d+1,jo),_(d+3,d+2,tl));n.breakup={parts:A,cells:a,core:o,source:u,energy:f,open:g,layout:e,field:c}}function qc(n,t){for(let e of n.breakup.parts)Wo(e,t);if(n.breakup.loose)for(let e of n.breakup.loose)Wo(e,t)}var Es=jt();function Wo(n,t){let e=Math.max(0,t-n.start),i=1-Math.exp(-e*15),s=i*1.02+e*.36,r=Math.max(0,t-n.after),a=n.tau?Jc(e,n.tau):0,o=n.impulse*(n.tau?Jc(r,n.tau):1-Math.exp(-r*8)+r*.34);if(n.q.setFromAxisAngle(n.axis,n.spin*(n.tau?a:i*.65+e*.85)),o&&n.q.multiply(n.twist.setFromAxisAngle(n.jet,o*2.8)),Es.copy(n.center).addScaledVector(n.drift,n.tau?a:s).addScaledVector(n.jet,o),n.warped)if(n.fall){let l=$c(e,.38,n.duration);Es.lerp(n.field,l),n.dead=l>=1}else{let l=$c(e,.34,1.7)*(1-$c(e,2.52,4.95));Es.lerp(n.field,l*.22)}if(n.hits){let l=null;for(let c of n.hits){if(t<=c.at)break;Es.addScaledVector(c.dv,t-c.at),l=c}l&&n.q.setFromAxisAngle(l.axis,l.rate*(t-l.at)).multiply(l.q)}return n.offset.copy(n.center).applyQuaternion(n.q).negate().add(Es),Es}function dd({cuts:n,width:t,top:e,slope:i},s){let r=0;for(;r<4&&s.x+i*s.y-.14*s.z>n[r];)r++;return r*4+(s.z<-t?1:s.z>t?2:s.y>e?3:0)}var rf=`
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
`;function M2(){let n=new Uint8Array(131072),t=ni("dust");for(let i=0;i<n.length;i+=2)n[i]=t()*256;for(let i=0;i<256;i++)for(let s=0;s<256;s++)n[2*(256*i+s)+1]=n[2*((s+37)%256+256*((i+17)%256))];let e=new Ci(n,256,256,On);return e.minFilter=e.magFilter=Te,e.wrapS=e.wrapT=Pi,e.needsUpdate=!0,e}var $1=`varying vec2 vUv;
void main(){vUv=uv; gl_Position=vec4(position.xy,0.,1.);}`,S2=rf+`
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
}`,af=rf+`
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
}`,K1=af.replace("float high=",`vec3 w=vec3(d.x*2.3,d.y*31.+curl*2.6,d.z*2.3)+offset;
  float shear=fbm(w*.8);
  stria=.54*fbm(vec3(d.x*2.7,d.y*44.+shear*4.2+curl*2.4,d.z*2.7)+offset)+.46*fbm(vec3(d.x*8.,d.y*118.+shear*11.,d.z*8.)+offset);
  float high=`).replace(".4+.2*sin(lat)+.13*sin(3.2*lat)+.4*(stria-.4)",".4+.13*sin(lat*.7+shear*2.)+.08*sin(2.3*lat+shear*3.)+.85*(stria-.45)").replace("stria*.9+.24*sin(lat*4.)+.4*clouds-.28","(stria-.36)*1.5+.12*sin(lat*1.3)+.22*(shear-.4)");if(K1.length<af.length+200)throw Error("Planet shader has changed");var j1=`vec2 coord(vec3 d){return vec2(atan(d.x,-d.z)*.15915494,asin(clamp(d.y,-1.,1.))*.31830989)+.5;}
`;function w2(n,t,e,i){let s=new Be(i,i/2,{depthBuffer:!1,wrapS:Pi,minFilter:xn,generateMipmaps:!0}),r=new He(new Ii(2,2),new an({uniforms:t,vertexShader:$1,fragmentShader:e,depthTest:!1}));r.frustumCulled=!1;let a=n.getRenderTarget(),o=n.xr.enabled;try{n.xr.enabled=!1,n.setRenderTarget(s),n.render(r,new Li)}finally{n.setRenderTarget(a),n.xr.enabled=o,r.material.dispose(),r.geometry.dispose()}return s}var tx=`
varying vec3 ray;
uniform sampler2D deepMap, globe;
uniform vec3 sun,starColor,planet,tint,surface,cloud,ringN,moon,moonB;
uniform float size, dustBands, spin,seed,moonSize,ringWidth,biome;
uniform mat3 tilt;
uniform bool screenOutput;
`+j1+`vec3 panorama(sampler2D map,vec2 uv){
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
}`;function b2({planet:n,size:t,sun:e,surface:i,tint:s,cloud:r,mist:a,dust:o,haze:l,starColor:c}){let h=e.clone().addScaledVector(n,-.74).add(Ce(.04,.19,0)).normalize(),u=.5-.5*n.dot(h),f=_=>_.multiplyScalar(1/Math.max(.001,_.r,_.g,_.b)),A=f(s.clone().lerp(i,.33)).lerp(r,.2).multiplyScalar(t*t*(.29+.29*u)),g=f(a.clone().lerp(o,.48).lerp(l,.16)).multiplyScalar(.027);return{starColor:c,ambient:g,bounce:A,planet:n,limb:Math.sqrt(1-t*t)}}var E2=tx.replace("vec3 bg=panorama(deepMap,uv);",`vec3 bg=panorama(deepMap,uv);
  bg=mix(vec3(dot(bg,vec3(.25,.45,.3))),bg,.6)*.74;`).replace("vec3 base=mix(sea,land,tex.r);","vec3 base=mix(sea,land,tex.r);base=mix(vec3(dot(base,vec3(.25,.6,.15))),base,.72);").replace("col+=tint*(.065*lit+","col+=mix(vec3(dot(tint,vec3(.25,.6,.15))),tint,.7)*(.065*lit+").replace("*(.52*exp(-abs(h-1.)*43.)+.14*exp(-abs(h-1.)*8.))","*(.4*exp(-abs(h-1.)*62.)+.07*exp(-abs(h-1.)*9.))");export{Oe as a,Bn as b,ps as c,kl as d,Wh as e,Jh as f,Pi as g,Cn as h,we as i,Te as j,xn as k,Ze as l,_n as m,on as n,vn as o,yn as p,Ga as q,Kn as r,df as s,Pe as t,Wt as u,ce as v,O as w,Rt as x,le as y,Be as z,Tl as A,Jt as B,Rn as C,Ge as D,Ti as E,Vt as F,Pl as G,hi as H,In as I,qe as J,oe as K,Ln as L,Ne as M,us as N,da as O,He as P,Ci as Q,Qs as R,Cl as S,Di as T,Dl as U,Il as V,Ll as W,Jn as X,Ri as Y,Bl as Z,Ii as _,Ks as $,Nl as aa,an as ba,Li as ca,Ye as da,La as ea,Ol as fa,$u as ga,To as ha,jg as ia,Cy as ja,Dy as ka,Ry as la,Je as ma,mi as na,V1 as oa,c2 as pa,h2 as qa,u2 as ra,d2 as sa,$o as ta,Y1 as ua,g2 as va,x2 as wa,_2 as xa,J1 as ya,Wo as za,dd as Aa,Co as Ba,Ic as Ca,r1 as Da,a1 as Ea,o1 as Fa,Oy as Ga,Uy as Ha,Fy as Ia,Yy as Ja,u1 as Ka,qy as La,Qy as Ma,Zy as Na,Jy as Oa,Md as Pa,$y as Qa,Ky as Ra,jy as Sa,tM as Ta,eM as Ua,nM as Va,iM as Wa,sM as Xa,d1 as Ya,Sd as Za,f1 as _a,rM as $a,yd as ab,p1 as bb,aM as cb,R1 as db,Ce as eb,Sr as fb,qM as gb,En as hb,QM as ib,O1 as jb,ni as kb,hn as lb,Jd as mb,ZM as nb,JM as ob,$M as pb,KM as qb,jM as rb,t2 as sb,Ss as tb,xe as ub,e2 as vb,jd as wb,n2 as xb,i2 as yb,wr as zb,s2 as Ab,rf as Bb,M2 as Cb,$1 as Db,S2 as Eb,af as Fb,K1 as Gb,j1 as Hb,w2 as Ib,b2 as Jb};
