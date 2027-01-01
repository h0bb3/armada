var qs=1;var Xs=3;var Ii=0,ki=1,Li=2,Bi=3,Ni=4,Oi=5,Fi=6,Ui=7,Ys=0,Qs=1,$s=2;var Ji=1,Ki=2,ji=3,es=4,ts=5,ns=6,is=7;var ss=300;var Zs=302;var Sn=1e3,kt=1001,zi=1002;var rs=1006;var os=1008;var as=1009;var Js=1015;var Ks=1023;var Jt=2300,Tn=2301,bn=2302,Gi=2303,Vi=2400,Hi=2401,Wi=2402;var Wn="",Ie="srgb",qi="srgb-linear",Xi="linear",Mn="srgb";var js=35044;var $t=2e3,Yi=2001;function ro(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function oo(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Qi(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}var Cs={},En=null;function er(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function de(...r){r=er(r);let e="THREE."+r.shift();if(En)En("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function ce(...r){r=er(r);let e="THREE."+r.shift();if(En)En("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function wn(...r){let e=r.join(" ");e in Cs||(Cs[e]=!0,de(...r))}var ao={[Ii]:Ii,[Li]:Fi,[Ni]:Ni,[Bi]:Oi,[ki]:ki,[Fi]:Li,[Ui]:Ui,[Oi]:Bi},gt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ds=1234567,tr=Math.PI/180,ls=180/Math.PI;function tn(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xe[r&255]+xe[r>>8&255]+xe[r>>16&255]+xe[r>>24&255]+"-"+xe[e&255]+xe[e>>8&255]+"-"+xe[e>>16&15|64]+xe[e>>24&255]+"-"+xe[t&63|128]+xe[t>>8&255]+"-"+xe[t>>16&255]+xe[t>>24&255]+xe[n&255]+xe[n>>8&255]+xe[n>>16&255]+xe[n>>24&255]).toLowerCase()}function ee(r,e,t){return Math.max(e,Math.min(t,r))}function cs(r,e){return(r%e+e)%e}function lo(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function co(r,e,t){return r!==e?(t-r)/(e-r):0}function Zt(r,e,t){return(1-t)*r+t*e}function ho(r,e,t,n){return Zt(r,e,1-Math.exp(-t*n))}function fo(r,e=1){return e-Math.abs(cs(r,e*2)-e)}function uo(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function po(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function mo(r,e){return r+Math.floor(Math.random()*(e-r+1))}function Ao(r,e){return r+Math.random()*(e-r)}function go(r){return r*(.5-Math.random())}function xo(r){r!==void 0&&(Ds=r);let e=Ds+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function vo(r){return r*tr}function yo(r){return r*ls}function _o(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function bo(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function nr(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Mo(r,e,t,n,i){let s=Math.cos,o=Math.sin,c=s(t/2),l=o(t/2),h=s((e+n)/2),a=o((e+n)/2),f=s((e-n)/2),d=o((e-n)/2),p=s((n-e)/2),A=o((n-e)/2);switch(i){case"XYX":r.set(c*a,l*f,l*d,c*h);break;case"YZY":r.set(l*d,c*a,l*f,c*h);break;case"ZXZ":r.set(l*f,l*d,c*a,c*h);break;case"XZX":r.set(c*a,l*A,l*p,c*h);break;case"YXY":r.set(l*p,c*a,l*A,c*h);break;case"ZYZ":r.set(l*A,l*p,c*a,c*h);break;default:de("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function hs(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ir(r,e){if(e.constructor===Float32Array)return r;let t=hs(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function sr(r,e){if(e.constructor===Float32Array)return r;let t=hs(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}var Ae={DEG2RAD:tr,RAD2DEG:ls,generateUUID:tn,clamp:ee,euclideanModulo:cs,mapLinear:lo,inverseLerp:co,lerp:Zt,damp:ho,pingpong:fo,smoothstep:uo,smootherstep:po,randInt:mo,randFloat:Ao,randFloatSpread:go,seededRandom:xo,degToRad:vo,radToDeg:yo,isPowerOfTwo:_o,ceilPowerOfTwo:bo,floorPowerOfTwo:nr,setQuaternionFromProperEuler:Mo,normalize:sr,denormalize:ir},ye=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ee(this.x,e.x,t.x),this.y=ee(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ee(this.x,e,t),this.y=ee(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ee(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},te=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,c){let l=n[i+0],h=n[i+1],a=n[i+2],f=n[i+3],d=s[o+0],p=s[o+1],A=s[o+2],m=s[o+3];if(f!==m||l!==d||h!==p||a!==A){let u=l*d+h*p+a*A+f*m;u<0&&(d=-d,p=-p,A=-A,m=-m,u=-u);let x=1-c;if(u<.9995){let v=Math.acos(u),g=Math.sin(v);x=Math.sin(x*v)/g,c=Math.sin(c*v)/g,l=l*x+d*c,h=h*x+p*c,a=a*x+A*c,f=f*x+m*c}else{l=l*x+d*c,h=h*x+p*c,a=a*x+A*c,f=f*x+m*c;let v=1/Math.sqrt(l*l+h*h+a*a+f*f);l*=v,h*=v,a*=v,f*=v}}e[t]=l,e[t+1]=h,e[t+2]=a,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,s,o){let c=n[i],l=n[i+1],h=n[i+2],a=n[i+3],f=s[o],d=s[o+1],p=s[o+2],A=s[o+3];return e[t]=c*A+a*f+l*p-h*d,e[t+1]=l*A+a*d+h*f-c*p,e[t+2]=h*A+a*p+c*d-l*f,e[t+3]=a*A-c*f-l*d-h*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,c=Math.cos,l=Math.sin,h=c(n/2),a=c(i/2),f=c(s/2),d=l(n/2),p=l(i/2),A=l(s/2);switch(o){case"XYZ":this._x=d*a*f+h*p*A,this._y=h*p*f-d*a*A,this._z=h*a*A+d*p*f,this._w=h*a*f-d*p*A;break;case"YXZ":this._x=d*a*f+h*p*A,this._y=h*p*f-d*a*A,this._z=h*a*A-d*p*f,this._w=h*a*f+d*p*A;break;case"ZXY":this._x=d*a*f-h*p*A,this._y=h*p*f+d*a*A,this._z=h*a*A+d*p*f,this._w=h*a*f-d*p*A;break;case"ZYX":this._x=d*a*f-h*p*A,this._y=h*p*f+d*a*A,this._z=h*a*A-d*p*f,this._w=h*a*f+d*p*A;break;case"YZX":this._x=d*a*f+h*p*A,this._y=h*p*f+d*a*A,this._z=h*a*A-d*p*f,this._w=h*a*f-d*p*A;break;case"XZY":this._x=d*a*f-h*p*A,this._y=h*p*f-d*a*A,this._z=h*a*A+d*p*f,this._w=h*a*f+d*p*A;break;default:de("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],c=t[5],l=t[9],h=t[2],a=t[6],f=t[10],d=n+c+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(a-l)*p,this._y=(s-h)*p,this._z=(o-i)*p}else if(n>c&&n>f){let p=2*Math.sqrt(1+n-c-f);this._w=(a-l)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(s+h)/p}else if(c>f){let p=2*Math.sqrt(1+c-n-f);this._w=(s-h)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(l+a)/p}else{let p=2*Math.sqrt(1+f-n-c);this._w=(o-i)/p,this._x=(s+h)/p,this._y=(l+a)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ee(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,c=t._x,l=t._y,h=t._z,a=t._w;return this._x=n*a+o*c+i*h-s*l,this._y=i*a+o*l+s*c-n*h,this._z=s*a+o*h+n*l-i*c,this._w=o*a-n*c-i*l-s*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,c=this.dot(e);c<0&&(n=-n,i=-i,s=-s,o=-o,c=-c);let l=1-t;if(c<.9995){let h=Math.acos(c),a=Math.sin(h);l=Math.sin(l*h)/a,t=Math.sin(t*h)/a,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rs.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rs.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,c=e.z,l=e.w,h=2*(o*i-c*n),a=2*(c*t-s*i),f=2*(s*n-o*t);return this.x=t+l*h+o*f-c*a,this.y=n+l*a+c*h-s*f,this.z=i+l*f+s*a-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ee(this.x,e.x,t.x),this.y=ee(this.y,e.y,t.y),this.z=ee(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ee(this.x,e,t),this.y=ee(this.y,e,t),this.z=ee(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,c=t.y,l=t.z;return this.x=i*l-s*c,this.y=s*o-n*l,this.z=n*c-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mi.copy(this).projectOnVector(e),this.sub(mi)}reflect(e){return this.sub(mi.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ee(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mi=new B,Rs=new te,j=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,o,c,l,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,c,l,h)}set(e,t,n,i,s,o,c,l,h){let a=this.elements;return a[0]=e,a[1]=i,a[2]=c,a[3]=t,a[4]=s,a[5]=l,a[6]=n,a[7]=o,a[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],c=n[3],l=n[6],h=n[1],a=n[4],f=n[7],d=n[2],p=n[5],A=n[8],m=i[0],u=i[3],x=i[6],v=i[1],g=i[4],_=i[7],w=i[2],D=i[5],I=i[8];return s[0]=o*m+c*v+l*w,s[3]=o*u+c*g+l*D,s[6]=o*x+c*_+l*I,s[1]=h*m+a*v+f*w,s[4]=h*u+a*g+f*D,s[7]=h*x+a*_+f*I,s[2]=d*m+p*v+A*w,s[5]=d*u+p*g+A*D,s[8]=d*x+p*_+A*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],c=e[5],l=e[6],h=e[7],a=e[8];return t*o*a-t*c*h-n*s*a+n*c*l+i*s*h-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],c=e[5],l=e[6],h=e[7],a=e[8],f=a*o-c*h,d=c*l-a*s,p=h*s-o*l,A=t*f+n*d+i*p;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/A;return e[0]=f*m,e[1]=(i*h-a*n)*m,e[2]=(c*n-i*o)*m,e[3]=d*m,e[4]=(a*t-i*l)*m,e[5]=(i*s-c*t)*m,e[6]=p*m,e[7]=(n*l-h*t)*m,e[8]=(o*t-n*s)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,c){let l=Math.cos(s),h=Math.sin(s);return this.set(n*l,n*h,-n*(l*o+h*c)+o+e,-i*h,i*l,-i*(-h*o+l*c)+c+t,0,0,1),this}scale(e,t){return wn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ai.makeScale(e,t)),this}rotate(e){return wn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ai.makeRotation(-e)),this}translate(e,t){return wn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ai.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ai=new j,Is=new j().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ks=new j().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wo(){let r={enabled:!0,workingColorSpace:qi,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Mn&&(i.r=et(i.r),i.g=et(i.g),i.b=et(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mn&&(i.r=Lt(i.r),i.g=Lt(i.g),i.b=Lt(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Wn?Xi:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[qi]:{primaries:e,whitePoint:n,transfer:Xi,toXYZ:Is,fromXYZ:ks,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:e,whitePoint:n,transfer:Mn,toXYZ:Is,fromXYZ:ks,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}}),r}var Re=wo();function et(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Lt(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var bt,Pn=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{bt===void 0&&(bt=Qi("canvas")),bt.width=e.width,bt.height=e.height;let i=bt.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=bt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qi("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=et(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(et(t[n]/255)*255):t[n]=et(t[n]);return{data:t,width:e.width,height:e.height}}else return de("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},So=0,Cn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:So++}),this.uuid=tn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,c=i.length;o<c;o++)i[o].isDataTexture?s.push(gi(i[o].image)):s.push(gi(i[o]))}else s=gi(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function gi(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Pn.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(de("Texture: Unable to serialize Texture."),{})}var To=0,xi=new B,Bt=class r extends gt{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=kt,i=kt,s=rs,o=os,c=Ks,l=as,h=r.DEFAULT_ANISOTROPY,a=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:To++}),this.uuid=tn(),this.name="",this.source=new Cn(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=h,this.format=c,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new j,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=a,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xi).x}get height(){return this.source.getSize(xi).y}get depth(){return this.source.getSize(xi).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){de(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){de(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ss)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Sn:e.x=e.x-Math.floor(e.x);break;case kt:e.x=e.x<0?0:1;break;case zi:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Sn:e.y=e.y-Math.floor(e.y);break;case kt:e.y=e.y<0?0:1;break;case zi:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=ss;Bt.DEFAULT_ANISOTROPY=1;var qe=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,h=l[0],a=l[4],f=l[8],d=l[1],p=l[5],A=l[9],m=l[2],u=l[6],x=l[10];if(Math.abs(a-d)<.01&&Math.abs(f-m)<.01&&Math.abs(A-u)<.01){if(Math.abs(a+d)<.1&&Math.abs(f+m)<.1&&Math.abs(A+u)<.1&&Math.abs(h+p+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let g=(h+1)/2,_=(p+1)/2,w=(x+1)/2,D=(a+d)/4,I=(f+m)/4,z=(A+u)/4;return g>_&&g>w?g<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(g),i=D/n,s=I/n):_>w?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=D/i,s=z/i):w<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(w),n=I/s,i=z/s),this.set(n,i,s,t),this}let v=Math.sqrt((u-A)*(u-A)+(f-m)*(f-m)+(d-a)*(d-a));return Math.abs(v)<.001&&(v=1),this.x=(u-A)/v,this.y=(f-m)/v,this.z=(d-a)/v,this.w=Math.acos((h+p+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ee(this.x,e.x,t.x),this.y=ee(this.y,e.y,t.y),this.z=ee(this.z,e.z,t.z),this.w=ee(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ee(this.x,e,t),this.y=ee(this.y,e,t),this.z=ee(this.z,e,t),this.w=ee(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var We=class r{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,o,c,l,h,a,f,d,p,A,m,u){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,c,l,h,a,f,d,p,A,m,u)}set(e,t,n,i,s,o,c,l,h,a,f,d,p,A,m,u){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=i,x[1]=s,x[5]=o,x[9]=c,x[13]=l,x[2]=h,x[6]=a,x[10]=f,x[14]=d,x[3]=p,x[7]=A,x[11]=m,x[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Mt.setFromMatrixColumn(e,0).length(),s=1/Mt.setFromMatrixColumn(e,1).length(),o=1/Mt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),c=Math.sin(n),l=Math.cos(i),h=Math.sin(i),a=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let d=o*a,p=o*f,A=c*a,m=c*f;t[0]=l*a,t[4]=-l*f,t[8]=h,t[1]=p+A*h,t[5]=d-m*h,t[9]=-c*l,t[2]=m-d*h,t[6]=A+p*h,t[10]=o*l}else if(e.order==="YXZ"){let d=l*a,p=l*f,A=h*a,m=h*f;t[0]=d+m*c,t[4]=A*c-p,t[8]=o*h,t[1]=o*f,t[5]=o*a,t[9]=-c,t[2]=p*c-A,t[6]=m+d*c,t[10]=o*l}else if(e.order==="ZXY"){let d=l*a,p=l*f,A=h*a,m=h*f;t[0]=d-m*c,t[4]=-o*f,t[8]=A+p*c,t[1]=p+A*c,t[5]=o*a,t[9]=m-d*c,t[2]=-o*h,t[6]=c,t[10]=o*l}else if(e.order==="ZYX"){let d=o*a,p=o*f,A=c*a,m=c*f;t[0]=l*a,t[4]=A*h-p,t[8]=d*h+m,t[1]=l*f,t[5]=m*h+d,t[9]=p*h-A,t[2]=-h,t[6]=c*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,p=o*h,A=c*l,m=c*h;t[0]=l*a,t[4]=m-d*f,t[8]=A*f+p,t[1]=f,t[5]=o*a,t[9]=-c*a,t[2]=-h*a,t[6]=p*f+A,t[10]=d-m*f}else if(e.order==="XZY"){let d=o*l,p=o*h,A=c*l,m=c*h;t[0]=l*a,t[4]=-f,t[8]=h*a,t[1]=d*f+m,t[5]=o*a,t[9]=p*f-A,t[2]=A*f-p,t[6]=c*a,t[10]=m*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Eo,e,Po)}lookAt(e,t,n){let i=this.elements;return Ee.subVectors(e,t),Ee.lengthSq()===0&&(Ee.z=1),Ee.normalize(),st.crossVectors(n,Ee),st.lengthSq()===0&&(Math.abs(n.z)===1?Ee.x+=1e-4:Ee.z+=1e-4,Ee.normalize(),st.crossVectors(n,Ee)),st.normalize(),dn.crossVectors(Ee,st),i[0]=st.x,i[4]=dn.x,i[8]=Ee.x,i[1]=st.y,i[5]=dn.y,i[9]=Ee.y,i[2]=st.z,i[6]=dn.z,i[10]=Ee.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],c=n[4],l=n[8],h=n[12],a=n[1],f=n[5],d=n[9],p=n[13],A=n[2],m=n[6],u=n[10],x=n[14],v=n[3],g=n[7],_=n[11],w=n[15],D=i[0],I=i[4],z=i[8],E=i[12],b=i[1],S=i[5],R=i[9],O=i[13],P=i[2],T=i[6],C=i[10],F=i[14],Y=i[3],y=i[7],M=i[11],k=i[15];return s[0]=o*D+c*b+l*P+h*Y,s[4]=o*I+c*S+l*T+h*y,s[8]=o*z+c*R+l*C+h*M,s[12]=o*E+c*O+l*F+h*k,s[1]=a*D+f*b+d*P+p*Y,s[5]=a*I+f*S+d*T+p*y,s[9]=a*z+f*R+d*C+p*M,s[13]=a*E+f*O+d*F+p*k,s[2]=A*D+m*b+u*P+x*Y,s[6]=A*I+m*S+u*T+x*y,s[10]=A*z+m*R+u*C+x*M,s[14]=A*E+m*O+u*F+x*k,s[3]=v*D+g*b+_*P+w*Y,s[7]=v*I+g*S+_*T+w*y,s[11]=v*z+g*R+_*C+w*M,s[15]=v*E+g*O+_*F+w*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],c=e[5],l=e[9],h=e[13],a=e[2],f=e[6],d=e[10],p=e[14],A=e[3],m=e[7],u=e[11],x=e[15],v=l*p-h*d,g=c*p-h*f,_=c*d-l*f,w=o*p-h*a,D=o*d-l*a,I=o*f-c*a;return t*(m*v-u*g+x*_)-n*(A*v-u*w+x*D)+i*(A*g-m*w+x*I)-s*(A*_-m*D+u*I)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],o=e[5],c=e[9],l=e[2],h=e[6],a=e[10];return t*(o*a-c*h)-n*(s*a-c*l)+i*(s*h-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],c=e[5],l=e[6],h=e[7],a=e[8],f=e[9],d=e[10],p=e[11],A=e[12],m=e[13],u=e[14],x=e[15],v=t*c-n*o,g=t*l-i*o,_=t*h-s*o,w=n*l-i*c,D=n*h-s*c,I=i*h-s*l,z=a*m-f*A,E=a*u-d*A,b=a*x-p*A,S=f*u-d*m,R=f*x-p*m,O=d*x-p*u,P=v*O-g*R+_*S+w*b-D*E+I*z;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/P;return e[0]=(c*O-l*R+h*S)*T,e[1]=(i*R-n*O-s*S)*T,e[2]=(m*I-u*D+x*w)*T,e[3]=(d*D-f*I-p*w)*T,e[4]=(l*b-o*O-h*E)*T,e[5]=(t*O-i*b+s*E)*T,e[6]=(u*_-A*I-x*g)*T,e[7]=(a*I-d*_+p*g)*T,e[8]=(o*R-c*b+h*z)*T,e[9]=(n*b-t*R-s*z)*T,e[10]=(A*D-m*_+x*v)*T,e[11]=(f*_-a*D-p*v)*T,e[12]=(c*E-o*S-l*z)*T,e[13]=(t*S-n*E+i*z)*T,e[14]=(m*g-A*w-u*v)*T,e[15]=(a*w-f*g+d*v)*T,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,c=e.y,l=e.z,h=s*o,a=s*c;return this.set(h*o+n,h*c-i*l,h*l+i*c,0,h*c+i*l,a*c+n,a*l-i*o,0,h*l-i*c,a*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,c=t._z,l=t._w,h=s+s,a=o+o,f=c+c,d=s*h,p=s*a,A=s*f,m=o*a,u=o*f,x=c*f,v=l*h,g=l*a,_=l*f,w=n.x,D=n.y,I=n.z;return i[0]=(1-(m+x))*w,i[1]=(p+_)*w,i[2]=(A-g)*w,i[3]=0,i[4]=(p-_)*D,i[5]=(1-(d+x))*D,i[6]=(u+v)*D,i[7]=0,i[8]=(A+g)*I,i[9]=(u-v)*I,i[10]=(1-(d+m))*I,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=Mt.set(i[0],i[1],i[2]).length(),c=Mt.set(i[4],i[5],i[6]).length(),l=Mt.set(i[8],i[9],i[10]).length();s<0&&(o=-o),Ne.copy(this);let h=1/o,a=1/c,f=1/l;return Ne.elements[0]*=h,Ne.elements[1]*=h,Ne.elements[2]*=h,Ne.elements[4]*=a,Ne.elements[5]*=a,Ne.elements[6]*=a,Ne.elements[8]*=f,Ne.elements[9]*=f,Ne.elements[10]*=f,t.setFromRotationMatrix(Ne),n.x=o,n.y=c,n.z=l,this}makePerspective(e,t,n,i,s,o,c=$t,l=!1){let h=this.elements,a=2*s/(t-e),f=2*s/(n-i),d=(t+e)/(t-e),p=(n+i)/(n-i),A,m;if(l)A=s/(o-s),m=o*s/(o-s);else if(c===$t)A=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(c===Yi)A=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return h[0]=a,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=f,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=A,h[14]=m,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,i,s,o,c=$t,l=!1){let h=this.elements,a=2/(t-e),f=2/(n-i),d=-(t+e)/(t-e),p=-(n+i)/(n-i),A,m;if(l)A=1/(o-s),m=o/(o-s);else if(c===$t)A=-2/(o-s),m=-(o+s)/(o-s);else if(c===Yi)A=-1/(o-s),m=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return h[0]=a,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=f,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=A,h[14]=m,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Mt=new B,Ne=new We,Eo=new B(0,0,0),Po=new B(1,1,1),st=new B,dn=new B,Ee=new B,Ls=new We,Bs=new te,xt=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],c=i[8],l=i[1],h=i[5],a=i[9],f=i[2],d=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(ee(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-a,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(a,-1,1)),Math.abs(a)<.9999999?(this._y=Math.atan2(c,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ee(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-a,h),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(c,p));break;case"XZY":this._z=Math.asin(-ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(c,s)):(this._x=Math.atan2(-a,p),this._y=0);break;default:de("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ls.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ls,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bs.setFromEuler(this),this.setFromQuaternion(Bs,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xt.DEFAULT_ORDER="XYZ";var Dn=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Co=0,Ns=new B,wt=new te,$e=new We,un=new B,qt=new B,Do=new B,Ro=new te,Os=new B(1,0,0),Fs=new B(0,1,0),Us=new B(0,0,1),zs={type:"added"},Io={type:"removed"},St={type:"childadded",child:null},vi={type:"childremoved",child:null},vt=class r extends gt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Co++}),this.uuid=tn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new B,t=new xt,n=new te,i=new B(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new We},normalMatrix:{value:new j}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wt.setFromAxisAngle(e,t),this.quaternion.multiply(wt),this}rotateOnWorldAxis(e,t){return wt.setFromAxisAngle(e,t),this.quaternion.premultiply(wt),this}rotateX(e){return this.rotateOnAxis(Os,e)}rotateY(e){return this.rotateOnAxis(Fs,e)}rotateZ(e){return this.rotateOnAxis(Us,e)}translateOnAxis(e,t){return Ns.copy(e).applyQuaternion(this.quaternion),this.position.add(Ns.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Os,e)}translateY(e){return this.translateOnAxis(Fs,e)}translateZ(e){return this.translateOnAxis(Us,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($e.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?un.copy(e):un.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),qt.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$e.lookAt(qt,un,this.up):$e.lookAt(un,qt,this.up),this.quaternion.setFromRotationMatrix($e),i&&($e.extractRotation(i.matrixWorld),wt.setFromRotationMatrix($e),this.quaternion.premultiply(wt.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ce("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zs),St.child=e,this.dispatchEvent(St),St.child=null):ce("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Io),vi.child=e,this.dispatchEvent(vi),vi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$e.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$e.multiply(e.parent.matrixWorld)),e.applyMatrix4($e),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zs),St.child=e,this.dispatchEvent(St),St.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qt,e,Do),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qt,Ro,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let o=0,c=s.length;o<c;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(c=>({...c})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(c,l){return c[l.uuid]===void 0&&(c[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let l=c.shapes;if(Array.isArray(l))for(let h=0,a=l.length;h<a;h++){let f=l[h];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let l=0,h=this.material.length;l<h;l++)c.push(s(e.materials,this.material[l]));i.material=c}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let c=0;c<this.children.length;c++)i.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let c=0;c<this.animations.length;c++){let l=this.animations[c];i.animations.push(s(e.animations,l))}}if(t){let c=o(e.geometries),l=o(e.materials),h=o(e.textures),a=o(e.images),f=o(e.shapes),d=o(e.skeletons),p=o(e.animations),A=o(e.nodes);c.length>0&&(n.geometries=c),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),a.length>0&&(n.images=a),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),A.length>0&&(n.nodes=A)}return n.object=i,n;function o(c){let l=[];for(let h in c){let a=c[h];delete a.metadata,l.push(a)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};vt.DEFAULT_UP=new B(0,1,0);vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var rr={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rt={h:0,s:0,l:0},pn={h:0,s:0,l:0};function yi(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var J=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ie){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Re.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Re.workingColorSpace){return this.r=e,this.g=t,this.b=n,Re.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Re.workingColorSpace){if(e=cs(e,1),t=ee(t,0,1),n=ee(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=yi(o,s,e+1/3),this.g=yi(o,s,e),this.b=yi(o,s,e-1/3)}return Re.colorSpaceToWorking(this,i),this}setStyle(e,t=Ie){function n(s){s!==void 0&&parseFloat(s)<1&&de("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],c=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:de("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);de("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ie){let n=rr[e.toLowerCase()];return n!==void 0?this.setHex(n,t):de("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=et(e.r),this.g=et(e.g),this.b=et(e.b),this}copyLinearToSRGB(e){return this.r=Lt(e.r),this.g=Lt(e.g),this.b=Lt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ie){return Re.workingToColorSpace(ve.copy(this),e),Math.round(ee(ve.r*255,0,255))*65536+Math.round(ee(ve.g*255,0,255))*256+Math.round(ee(ve.b*255,0,255))}getHexString(e=Ie){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Re.workingColorSpace){Re.workingToColorSpace(ve.copy(this),t);let n=ve.r,i=ve.g,s=ve.b,o=Math.max(n,i,s),c=Math.min(n,i,s),l,h,a=(c+o)/2;if(c===o)l=0,h=0;else{let f=o-c;switch(h=a<=.5?f/(o+c):f/(2-o-c),o){case n:l=(i-s)/f+(i<s?6:0);break;case i:l=(s-n)/f+2;break;case s:l=(n-i)/f+4;break}l/=6}return e.h=l,e.s=h,e.l=a,e}getRGB(e,t=Re.workingColorSpace){return Re.workingToColorSpace(ve.copy(this),t),e.r=ve.r,e.g=ve.g,e.b=ve.b,e}getStyle(e=Ie){Re.workingToColorSpace(ve.copy(this),e);let t=ve.r,n=ve.g,i=ve.b;return e!==Ie?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(rt),this.setHSL(rt.h+e,rt.s+t,rt.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(rt),e.getHSL(pn);let n=Zt(rt.h,pn.h,t),i=Zt(rt.s,pn.s,t),s=Zt(rt.l,pn.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ve=new J;J.NAMES=rr;var Oe=new B,Ze=new B,_i=new B,Je=new B,Tt=new B,Et=new B,Gs=new B,bi=new B,Mi=new B,wi=new B,Si=new qe,Ti=new qe,Ei=new qe,Kt=class r{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Oe.subVectors(e,t),i.cross(Oe);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Oe.subVectors(i,t),Ze.subVectors(n,t),_i.subVectors(e,t);let o=Oe.dot(Oe),c=Oe.dot(Ze),l=Oe.dot(_i),h=Ze.dot(Ze),a=Ze.dot(_i),f=o*h-c*c;if(f===0)return s.set(0,0,0),null;let d=1/f,p=(h*l-c*a)*d,A=(o*a-c*l)*d;return s.set(1-p-A,A,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Je)===null?!1:Je.x>=0&&Je.y>=0&&Je.x+Je.y<=1}static getInterpolation(e,t,n,i,s,o,c,l){return this.getBarycoord(e,t,n,i,Je)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Je.x),l.addScaledVector(o,Je.y),l.addScaledVector(c,Je.z),l)}static getInterpolatedAttribute(e,t,n,i,s,o){return Si.setScalar(0),Ti.setScalar(0),Ei.setScalar(0),Si.fromBufferAttribute(e,t),Ti.fromBufferAttribute(e,n),Ei.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Si,s.x),o.addScaledVector(Ti,s.y),o.addScaledVector(Ei,s.z),o}static isFrontFacing(e,t,n,i){return Oe.subVectors(n,t),Ze.subVectors(e,t),Oe.cross(Ze).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Oe.subVectors(this.c,this.b),Ze.subVectors(this.a,this.b),Oe.cross(Ze).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,c;Tt.subVectors(i,n),Et.subVectors(s,n),bi.subVectors(e,n);let l=Tt.dot(bi),h=Et.dot(bi);if(l<=0&&h<=0)return t.copy(n);Mi.subVectors(e,i);let a=Tt.dot(Mi),f=Et.dot(Mi);if(a>=0&&f<=a)return t.copy(i);let d=l*f-a*h;if(d<=0&&l>=0&&a<=0&&l-a>0)return o=l/(l-a),t.copy(n).addScaledVector(Tt,o);wi.subVectors(e,s);let p=Tt.dot(wi),A=Et.dot(wi);if(A>=0&&p<=A)return t.copy(s);let m=p*h-l*A;if(m<=0&&h>=0&&A<=0)return c=h/(h-A),t.copy(n).addScaledVector(Et,c);let u=a*A-p*f;if(u<=0&&f-a>=0&&p-A>=0)return Gs.subVectors(s,i),c=(f-a)/(f-a+(p-A)),t.copy(i).addScaledVector(Gs,c);let x=1/(u+m+d);return o=m*x,c=d*x,t.copy(n).addScaledVector(Tt,o).addScaledVector(Et,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},me=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Fe.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Fe.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Fe.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,c=s.count;o<c;o++)e.isMesh===!0?e.getVertexPosition(o,Fe):Fe.fromBufferAttribute(s,o),Fe.applyMatrix4(e.matrixWorld),this.expandByPoint(Fe);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),mn.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mn.copy(n.boundingBox)),mn.applyMatrix4(e.matrixWorld),this.union(mn)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fe),Fe.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xt),An.subVectors(this.max,Xt),Pt.subVectors(e.a,Xt),Ct.subVectors(e.b,Xt),Dt.subVectors(e.c,Xt),ot.subVectors(Ct,Pt),at.subVectors(Dt,Ct),mt.subVectors(Pt,Dt);let t=[0,-ot.z,ot.y,0,-at.z,at.y,0,-mt.z,mt.y,ot.z,0,-ot.x,at.z,0,-at.x,mt.z,0,-mt.x,-ot.y,ot.x,0,-at.y,at.x,0,-mt.y,mt.x,0];return!Pi(t,Pt,Ct,Dt,An)||(t=[1,0,0,0,1,0,0,0,1],!Pi(t,Pt,Ct,Dt,An))?!1:(gn.crossVectors(ot,at),t=[gn.x,gn.y,gn.z],Pi(t,Pt,Ct,Dt,An))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fe).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fe).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ke[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ke[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ke[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ke[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ke[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ke[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ke[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ke[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ke),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ke=[new B,new B,new B,new B,new B,new B,new B,new B],Fe=new B,mn=new me,Pt=new B,Ct=new B,Dt=new B,ot=new B,at=new B,mt=new B,Xt=new B,An=new B,gn=new B,At=new B;function Pi(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){At.fromArray(r,s);let c=i.x*Math.abs(At.x)+i.y*Math.abs(At.y)+i.z*Math.abs(At.z),l=e.dot(At),h=t.dot(At),a=n.dot(At);if(Math.max(-Math.max(l,h,a),Math.min(l,h,a))>c)return!1}return!0}var fe=new B,xn=new ye,ko=0,tt=class extends gt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ko++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=js,this.updateRanges=[],this.gpuType=Js,this.version=0,this._normalizationScale=e!==void 0?hs(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix3(e),this.setXY(t,xn.x,xn.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)fe.fromBufferAttribute(this,t),fe.applyMatrix3(e),this.setXYZ(t,fe.x,fe.y,fe.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)fe.fromBufferAttribute(this,t),fe.applyMatrix4(e),this.setXYZ(t,fe.x,fe.y,fe.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fe.fromBufferAttribute(this,t),fe.applyNormalMatrix(e),this.setXYZ(t,fe.x,fe.y,fe.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fe.fromBufferAttribute(this,t),fe.transformDirection(e),this.setXYZ(t,fe.x,fe.y,fe.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ir(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):sr(e,this.array)}};var Rn=class extends tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var In=class extends tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ke=class extends tt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Lo=new me,Yt=new B,Ci=new B,kn=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Lo.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yt.subVectors(e,this.center);let t=Yt.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Yt,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ci.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yt.copy(e.center).add(Ci)),this.expandByPoint(Yt.copy(e.center).sub(Ci))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Bo=0,De=new We,Di=new vt,Rt=new B,Pe=new me,Qt=new me,pe=new B,Nt=class r extends gt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bo++}),this.uuid=tn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ro(e)?In:Rn)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new j().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return De.makeRotationFromQuaternion(e),this.applyMatrix4(De),this}rotateX(e){return De.makeRotationX(e),this.applyMatrix4(De),this}rotateY(e){return De.makeRotationY(e),this.applyMatrix4(De),this}rotateZ(e){return De.makeRotationZ(e),this.applyMatrix4(De),this}translate(e,t,n){return De.makeTranslation(e,t,n),this.applyMatrix4(De),this}scale(e,t,n){return De.makeScale(e,t,n),this.applyMatrix4(De),this}lookAt(e){return Di.lookAt(e),Di.updateMatrix(),this.applyMatrix4(Di.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rt).negate(),this.translate(Rt.x,Rt.y,Rt.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ke(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&de("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new me);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ce("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Pe.setFromBufferAttribute(s),this.morphTargetsRelative?(pe.addVectors(this.boundingBox.min,Pe.min),this.boundingBox.expandByPoint(pe),pe.addVectors(this.boundingBox.max,Pe.max),this.boundingBox.expandByPoint(pe)):(this.boundingBox.expandByPoint(Pe.min),this.boundingBox.expandByPoint(Pe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ce('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ce("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(Pe.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let c=t[s];Qt.setFromBufferAttribute(c),this.morphTargetsRelative?(pe.addVectors(Pe.min,Qt.min),Pe.expandByPoint(pe),pe.addVectors(Pe.max,Qt.max),Pe.expandByPoint(pe)):(Pe.expandByPoint(Qt.min),Pe.expandByPoint(Qt.max))}Pe.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)pe.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(pe));if(t)for(let s=0,o=t.length;s<o;s++){let c=t[s],l=this.morphTargetsRelative;for(let h=0,a=c.count;h<a;h++)pe.fromBufferAttribute(c,h),l&&(Rt.fromBufferAttribute(e,h),pe.add(Rt)),i=Math.max(i,n.distanceToSquared(pe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ce('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ce("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new tt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let c=[],l=[],h=new Uint8Array(n.count);for(let E=0;E<n.count;E++)c[E]=new B,l[E]=new B;let a=new B,f=new B,d=new B,p=new ye,A=new ye,m=new ye,u=new B,x=new B;function v(E,b,S){h[E]=h[b]=h[S]=1,a.fromBufferAttribute(n,E),f.fromBufferAttribute(n,b),d.fromBufferAttribute(n,S),p.fromBufferAttribute(s,E),A.fromBufferAttribute(s,b),m.fromBufferAttribute(s,S),f.sub(a),d.sub(a),A.sub(p),m.sub(p);let R=1/(A.x*m.y-m.x*A.y);isFinite(R)&&(u.copy(f).multiplyScalar(m.y).addScaledVector(d,-A.y).multiplyScalar(R),x.copy(d).multiplyScalar(A.x).addScaledVector(f,-m.x).multiplyScalar(R),c[E].add(u),c[b].add(u),c[S].add(u),l[E].add(x),l[b].add(x),l[S].add(x))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let E=0,b=g.length;E<b;++E){let S=g[E],R=S.start,O=S.count;for(let P=R,T=R+O;P<T;P+=3)v(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let _=new B,w=new B,D=new B,I=new B;function z(E){D.fromBufferAttribute(i,E),I.copy(D);let b=c[E];_.copy(b),_.sub(D.multiplyScalar(D.dot(b))).normalize(),w.crossVectors(I,b);let R=w.dot(l[E])<0?-1:1;o.setXYZW(E,_.x,_.y,_.z,R)}for(let E=0,b=n.count;E<b;++E)h[E]&&z(E);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new B,s=new B,o=new B,c=new B,l=new B,h=new B,a=new B,f=new B;if(e)for(let d=0,p=e.count;d<p;d+=3){let A=e.getX(d+0),m=e.getX(d+1),u=e.getX(d+2);i.fromBufferAttribute(t,A),s.fromBufferAttribute(t,m),o.fromBufferAttribute(t,u),a.subVectors(o,s),f.subVectors(i,s),a.cross(f),c.fromBufferAttribute(n,A),l.fromBufferAttribute(n,m),h.fromBufferAttribute(n,u),c.add(a),l.add(a),h.add(a),n.setXYZ(A,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(u,h.x,h.y,h.z)}else for(let d=0,p=t.count;d<p;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),a.subVectors(o,s),f.subVectors(i,s),a.cross(f),n.setXYZ(d+0,a.x,a.y,a.z),n.setXYZ(d+1,a.x,a.y,a.z),n.setXYZ(d+2,a.x,a.y,a.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)pe.fromBufferAttribute(e,t),pe.normalize(),e.setXYZ(t,pe.x,pe.y,pe.z)}toNonIndexed(){function e(c,l){let h=c.array,a=c.itemSize,f=c.normalized,d=new h.constructor(l.length*a),p=0,A=0;for(let m=0,u=l.length;m<u;m++){c.isInterleavedBufferAttribute?p=l[m]*c.data.stride+c.offset:p=l[m]*a;for(let x=0;x<a;x++)d[A++]=h[p++]}return new tt(d,a,f)}if(this.index===null)return de("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let c in i){let l=i[c],h=e(l,n);t.setAttribute(c,h)}let s=this.morphAttributes;for(let c in s){let l=[],h=s[c];for(let a=0,f=h.length;a<f;a++){let d=h[a],p=e(d,n);l.push(p)}t.morphAttributes[c]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let c=0,l=o.length;c<l;c++){let h=o[c];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let h=n[l];e.data.attributes[l]=h.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],a=[];for(let f=0,d=h.length;f<d;f++){let p=h[f];a.push(p.toJSON(e.data))}a.length>0&&(i[l]=a,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let h in i){let a=i[h];this.setAttribute(h,a.clone(t))}let s=e.morphAttributes;for(let h in s){let a=[],f=s[h];for(let d=0,p=f.length;d<p;d++)a.push(f[d].clone(t));this.morphAttributes[h]=a}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,a=o.length;h<a;h++){let f=o[h];this.addGroup(f.start,f.count,f.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var je=new B,Ri=new B,vn=new B,yn=new B,nt=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,je)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=je.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(je.copy(this.origin).addScaledVector(this.direction,t),je.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Ri.copy(e).add(t).multiplyScalar(.5),vn.copy(t).sub(e).normalize(),yn.copy(this.origin).sub(Ri);let s=e.distanceTo(t)*.5,o=-this.direction.dot(vn),c=yn.dot(this.direction),l=-yn.dot(vn),h=yn.lengthSq(),a=Math.abs(1-o*o),f,d,p,A;if(a>0)if(f=o*l-c,d=o*c-l,A=s*a,f>=0)if(d>=-A)if(d<=A){let m=1/a;f*=m,d*=m,p=f*(f+o*d+2*c)+d*(o*f+d+2*l)+h}else d=s,f=Math.max(0,-(o*d+c)),p=-f*f+d*(d+2*l)+h;else d=-s,f=Math.max(0,-(o*d+c)),p=-f*f+d*(d+2*l)+h;else d<=-A?(f=Math.max(0,-(-o*s+c)),d=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+h):d<=A?(f=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+h):(f=Math.max(0,-(o*s+c)),d=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+h);else d=o>0?-s:s,f=Math.max(0,-(o*d+c)),p=-f*f+d*(d+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Ri).addScaledVector(vn,d),p}intersectSphere(e,t){if(e.radius<0)return null;je.subVectors(e.center,this.origin);let n=je.dot(this.direction),i=je.dot(je)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),c=n-o,l=n+o;return l<0?null:c<0?this.at(l,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,c,l,h=1/this.direction.x,a=1/this.direction.y,f=1/this.direction.z,d=this.origin;return h>=0?(n=(e.min.x-d.x)*h,i=(e.max.x-d.x)*h):(n=(e.max.x-d.x)*h,i=(e.min.x-d.x)*h),a>=0?(s=(e.min.y-d.y)*a,o=(e.max.y-d.y)*a):(s=(e.max.y-d.y)*a,o=(e.min.y-d.y)*a),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),f>=0?(c=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(c=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||c>i)||((c>n||n!==n)&&(n=c),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,je)!==null}intersectTriangle(e,t,n,i,s){let o=this.origin,c=this.direction,l=c.x,h=c.y,a=c.z,f=e.x-o.x,d=e.y-o.y,p=e.z-o.z,A=t.x-o.x,m=t.y-o.y,u=t.z-o.z,x=n.x-o.x,v=n.y-o.y,g=n.z-o.z,_=Math.abs(l),w=Math.abs(h),D=Math.abs(a),I,z,E,b,S,R,O,P,T,C,F,Y;if(_>=w&&_>=D?(E=l,R=f,T=A,Y=x,l>=0?(I=h,z=a,b=d,S=p,O=m,P=u,C=v,F=g):(I=a,z=h,b=p,S=d,O=u,P=m,C=g,F=v)):w>=D?(E=h,R=d,T=m,Y=v,h>=0?(I=a,z=l,b=p,S=f,O=u,P=A,C=g,F=x):(I=l,z=a,b=f,S=p,O=A,P=u,C=x,F=g)):(E=a,R=p,T=u,Y=g,a>=0?(I=l,z=h,b=f,S=d,O=A,P=m,C=x,F=v):(I=h,z=l,b=d,S=f,O=m,P=A,C=v,F=x)),E===0)return null;let y=I/E,M=z/E,k=1/E,L=b-y*R,N=S-M*R,H=O-y*T,q=P-M*T,W=C-y*Y,Z=F-M*Y,$=W*q-Z*H,re=L*Z-N*W,he=H*N-q*L;if(i){if($<0||re<0||he<0)return null}else if(($<0||re<0||he<0)&&($>0||re>0||he>0))return null;let Te=$+re+he;if(Te===0)return null;let He=k*($*R+re*T+he*Y);return(Te>0?He<0:He>0)?null:this.at(He/Te,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};var jt=class r extends Nt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:c},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+c,Math.PI),h=0,a=[],f=new B,d=new B,p=[],A=[],m=[],u=[];for(let x=0;x<=n;x++){let v=[],g=x/n,_=o+g*c,w=e*Math.cos(_),D=Math.sqrt(e*e-w*w),I=0;x===0&&o===0?I=.5/t:x===n&&l===Math.PI&&(I=-.5/t);for(let z=0;z<=t;z++){let E=z/t,b=i+E*s;f.x=-D*Math.cos(b),f.y=w,f.z=D*Math.sin(b),A.push(f.x,f.y,f.z),d.copy(f).normalize(),m.push(d.x,d.y,d.z),u.push(E+I,1-g),v.push(h++)}a.push(v)}for(let x=0;x<n;x++)for(let v=0;v<t;v++){let g=a[x][v+1],_=a[x][v],w=a[x+1][v],D=a[x+1][v+1];(x!==0||o>0)&&p.push(g,_,D),(x!==n-1||l<Math.PI)&&p.push(_,w,D)}this.setIndex(p),this.setAttribute("position",new ke(A,3)),this.setAttribute("normal",new ke(m,3)),this.setAttribute("uv",new ke(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function or(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];if(Vs(i))i.isRenderTargetTexture?(de("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Vs(i[0])){let s=[];for(let o=0,c=i.length;o<c;o++)s[o]=i[o].clone();e[t][n]=s}else e[t][n]=i.slice();else e[t][n]=i}}return e}function _e(r){let e={};for(let t=0;t<r.length;t++){let n=or(r[t]);for(let i in n)e[i]=n[i]}return e}function Vs(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function It(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function _n(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var lt=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let c=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(s=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=s)){let c=t[1];e<c&&(n=2,s=c);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let c=n+o>>>1;e<t[c]?o=c:n=c+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ln=class extends lt{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vi,endingEnd:Vi}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,c=i[s],l=i[o];if(c===void 0)switch(this.getSettings_().endingStart){case Hi:s=e,c=2*t-n;break;case Wi:s=i.length-2,c=t+i[s]-i[s+1];break;default:s=e,c=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Hi:o=e,l=2*n-t;break;case Wi:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let h=(n-t)*.5,a=this.valueSize;this._weightPrev=h/(t-c),this._weightNext=h/(l-n),this._offsetPrev=s*a,this._offsetNext=o*a}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,l=e*c,h=l-c,a=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,A=(n-t)/(i-t),m=A*A,u=m*A,x=-d*u+2*d*m-d*A,v=(1+d)*u+(-1.5-2*d)*m+(-.5+d)*A+1,g=(-1-p)*u+(1.5+p)*m+.5*A,_=p*u-p*m;for(let w=0;w!==c;++w)s[w]=x*o[a+w]+v*o[h+w]+g*o[l+w]+_*o[f+w];return s}},Bn=class extends lt{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,l=e*c,h=l-c,a=(n-t)/(i-t),f=1-a;for(let d=0;d!==c;++d)s[d]=o[h+d]*f+o[l+d]*a;return s}},Nn=class extends lt{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},On=class extends lt{interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,l=e*c,h=l-c,a=this.inTangents,f=this.outTangents;if(!a||!f){let A=(n-t)/(i-t),m=1-A;for(let u=0;u!==c;++u)s[u]=o[h+u]*m+o[l+u]*A;return s}let d=c*2,p=e-1;for(let A=0;A!==c;++A){let m=o[h+A],u=o[l+A],x=p*d+A*2,v=f[x],g=f[x+1],_=e*d+A*2,w=a[_],D=a[_+1],I=Oo(n,t,v,w,i);s[A]=ar(I,m,g,D,u)}return s}};function ar(r,e,t,n,i){let s=1-r;return s*s*s*e+3*s*s*r*t+3*s*r*r*n+r*r*r*i}function No(r,e,t,n,i){let s=1-r;return 3*s*s*(t-e)+6*s*r*(n-t)+3*r*r*(i-n)}function Oo(r,e,t,n,i){let s=(r-e)/(i-e);for(let o=0;o<8;o++){let c=ar(s,e,t,n,i)-r;if(Math.abs(c)<1e-10)break;let l=No(s,e,t,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-c/l))}return s}var Ce=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=It(t,this.TimeBufferType),this.values=It(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:It(e.times,Array),values:It(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),_n(e.settings)&&(n.settings={inTangents:It(e.settings.inTangents,Array),outTangents:It(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Nn(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bn(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ln(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new On(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Jt:t=this.InterpolantFactoryMethodDiscrete;break;case Tn:t=this.InterpolantFactoryMethodLinear;break;case bn:t=this.InterpolantFactoryMethodSmooth;break;case Gi:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return de("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jt;case this.InterpolantFactoryMethodLinear:return Tn;case this.InterpolantFactoryMethodSmooth:return bn;case this.InterpolantFactoryMethodBezier:return Gi}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;_n(this.settings)&&(Hs(this.settings.inTangents,e),Hs(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;_n(this.settings)&&(Ws(this.settings.inTangents,e),Ws(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let c=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*c,o*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ce("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(ce("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let c=0;c!==s;c++){let l=n[c];if(typeof l=="number"&&isNaN(l)){ce("KeyframeTrack: Time is not a valid number.",this,c,l),e=!1;break}if(o!==null&&o>l){ce("KeyframeTrack: Out of order keys.",this,c,l,o),e=!1;break}o=l}if(i!==void 0&&oo(i))for(let c=0,l=i.length;c!==l;++c){let h=i[c];if(isNaN(h)){ce("KeyframeTrack: Value is not a valid number.",this,c,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===bn,s=e.length-1,o=1;for(let c=1;c<s;++c){let l=!1,h=e[c],a=e[c+1];if(h!==a&&(c!==1||h!==e[0]))if(i)l=!0;else{let f=c*n,d=f-n,p=f+n;for(let A=0;A!==n;++A){let m=t[f+A];if(m!==t[d+A]||m!==t[p+A]){l=!0;break}}}if(l){if(c!==o){e[o]=e[c];let f=c*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[f+p]}++o}}if(s>0){e[o]=e[s];for(let c=s*n,l=o*n,h=0;h!==n;++h)t[l+h]=t[c+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,_n(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Hs(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]+=e}function Ws(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]*=e}Ce.prototype.ValueTypeName="";Ce.prototype.TimeBufferType=Float32Array;Ce.prototype.ValueBufferType=Float32Array;Ce.prototype.DefaultInterpolation=Tn;var ct=class extends Ce{constructor(e,t,n){super(e,t,n)}};ct.prototype.ValueTypeName="bool";ct.prototype.ValueBufferType=Array;ct.prototype.DefaultInterpolation=Jt;ct.prototype.InterpolantFactoryMethodLinear=void 0;ct.prototype.InterpolantFactoryMethodSmooth=void 0;var Fn=class extends Ce{constructor(e,t,n,i){super(e,t,n,i)}};Fn.prototype.ValueTypeName="color";var Un=class extends Ce{constructor(e,t,n,i){super(e,t,n,i)}};Un.prototype.ValueTypeName="number";var zn=class extends lt{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,l=(n-t)/(i-t),h=e*c;for(let a=h+c;h!==a;h+=4)te.slerpFlat(s,0,o,h-c,o,h,l);return s}},en=class extends Ce{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new zn(this.times,this.values,this.getValueSize(),e)}};en.prototype.ValueTypeName="quaternion";en.prototype.InterpolantFactoryMethodSmooth=void 0;var ht=class extends Ce{constructor(e,t,n){super(e,t,n)}};ht.prototype.ValueTypeName="string";ht.prototype.ValueBufferType=Array;ht.prototype.DefaultInterpolation=Jt;ht.prototype.InterpolantFactoryMethodLinear=void 0;ht.prototype.InterpolantFactoryMethodSmooth=void 0;var Gn=class extends Ce{constructor(e,t,n,i){super(e,t,n,i)}};Gn.prototype.ValueTypeName="vector";var Vn=class{constructor(e,t,n){let i=this,s=!1,o=0,c=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(a){c++,s===!1&&i.onStart!==void 0&&i.onStart(a,o,c),s=!0},this.itemEnd=function(a){o++,i.onProgress!==void 0&&i.onProgress(a,o,c),o===c&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(a){i.onError!==void 0&&i.onError(a)},this.resolveURL=function(a){return a=a.normalize("NFC"),l?l(a):a},this.setURLModifier=function(a){return l=a,this},this.addHandler=function(a,f){return h.push(a,f),this},this.removeHandler=function(a){let f=h.indexOf(a);return f!==-1&&h.splice(f,2),this},this.getHandler=function(a){for(let f=0,d=h.length;f<d;f+=2){let p=h[f],A=h[f+1];if(p.global&&(p.lastIndex=0),p.test(a))return A}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},lr=new Vn,Hn=class{constructor(e){this.manager=e!==void 0?e:lr,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Hn.DEFAULT_MATERIAL_NAME="__DEFAULT";var fs="\\[\\]\\.:\\/",Fo=new RegExp("["+fs+"]","g"),ds="[^"+fs+"]",Uo="[^"+fs.replace("\\.","")+"]",zo=/((?:WC+[\/:])*)/.source.replace("WC",ds),Go=/(WCOD+)?/.source.replace("WCOD",Uo),Vo=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ds),Ho=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ds),Wo=new RegExp("^"+zo+Go+Vo+Ho+"$"),qo=["material","materials","bones","map"],$i=class{constructor(e,t,n){let i=n||oe.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},oe=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Fo,"")}static parseTrackName(e){let t=Wo.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);qo.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let c=s[o];if(c.name===t||c.uuid===t)return c;let l=n(c.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){de("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ce("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ce("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let a=0;a<e.length;a++)if(e[a].name===h){h=a;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ce("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ce("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){ce("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[i];if(o===void 0){let h=t.nodeName;ce("PropertyBinding: Trying to update property for track: "+h+"."+i+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};oe.Composite=$i;oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};oe.prototype.GetterByBindingType=[oe.prototype._getValue_direct,oe.prototype._getValue_array,oe.prototype._getValue_arrayElement,oe.prototype._getValue_toArray];oe.prototype.SetterByBindingTypeAndVersioning=[[oe.prototype._setValue_direct,oe.prototype._setValue_direct_setNeedsUpdate,oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_array,oe.prototype._setValue_array_setNeedsUpdate,oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_arrayElement,oe.prototype._setValue_arrayElement_setNeedsUpdate,oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_fromArray,oe.prototype._setValue_fromArray_setNeedsUpdate,oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var e0=new Float32Array(1);var Zi=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?de("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");var aa=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,la=`#ifdef USE_ALPHAHASH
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
#endif`,ca=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ha=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fa=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,da=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ua=`#ifdef USE_AOMAP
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
#endif`,pa=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ma=`#ifdef USE_BATCHING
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
#endif`,Aa=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ga=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xa=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,va=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ya=`#ifdef USE_IRIDESCENCE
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
#endif`,_a=`#ifdef USE_BUMPMAP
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
#endif`,ba=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ma=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wa=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sa=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ta=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ea=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Pa=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ca=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Da=`#define PI 3.141592653589793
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
} // validated`,Ra=`vec3 transformedNormal = objectNormal;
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
#endif`,Ia=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ka=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,La=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ba=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Na="gl_FragColor = linearToOutputTexel( gl_FragColor );",Oa=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fa=`#ifdef USE_ENVMAP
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
#endif`,Ua=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,za=`#ifdef USE_ENVMAP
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
#endif`,Ga=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Va=`#ifdef USE_ENVMAP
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
#endif`,Ha=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wa=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qa=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xa=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ya=`#ifdef USE_GRADIENTMAP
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
}`,Qa=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$a=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Za=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ja=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ka=`#ifdef USE_ENVMAP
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
#endif`,ja=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,el=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tl=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,il=`PhysicalMaterial material;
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
#endif`,sl=`uniform sampler2D dfgLUT;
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
}`,rl=`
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
#endif`,ol=`#if defined( RE_IndirectDiffuse )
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
#endif`,al=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ll=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,cl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ul=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pl=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ml=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Al=`#if defined( USE_POINTS_UV )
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
#endif`,gl=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xl=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vl=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yl=`#if defined( USE_MORPHCOLORS )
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
#endif`,_l=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bl=`#ifdef USE_MORPHTARGETS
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
#endif`,Ml=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wl=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sl=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,El=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pl=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cl=`#ifdef USE_NORMALMAP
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
#endif`,Dl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rl=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Il=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kl=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ll=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bl=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Nl=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ol=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ul=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gl=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wl=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ql=`float getShadowMask() {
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
}`,Xl=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yl=`#ifdef USE_SKINNING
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
#endif`,Ql=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$l=`#ifdef USE_SKINNING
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
#endif`,Zl=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jl=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kl=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jl=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ec=`#ifdef USE_TRANSMISSION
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
#endif`,tc=`#ifdef USE_TRANSMISSION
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
#endif`,nc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ic=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rc=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,oc=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ac=`uniform sampler2D t2D;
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
}`,lc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cc=`uniform float backgroundBlurriness;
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
}`,hc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fc=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dc=`#include <common>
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
}`,uc=`#if DEPTH_PACKING == 3200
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
}`,pc=`#define DISTANCE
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
}`,mc=`#define DISTANCE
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
}`,Ac=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gc=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xc=`uniform float scale;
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
}`,vc=`uniform vec3 diffuse;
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
}`,yc=`#include <common>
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
}`,_c=`uniform vec3 diffuse;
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
}`,bc=`#define LAMBERT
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
}`,Mc=`#define LAMBERT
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
}`,wc=`#define MATCAP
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
}`,Sc=`#define MATCAP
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
}`,Tc=`#define NORMAL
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
}`,Ec=`#define NORMAL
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
}`,Pc=`#define PHONG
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
}`,Cc=`#define PHONG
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
}`,Dc=`#define STANDARD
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
}`,Rc=`#define STANDARD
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
}`,Ic=`#define TOON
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
}`,kc=`#define TOON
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
}`,Lc=`uniform float size;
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
}`,Bc=`uniform vec3 diffuse;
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
}`,Nc=`#include <common>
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
}`,Oc=`uniform vec3 color;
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
}`,Fc=`uniform float rotation;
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
}`,Uc=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:aa,alphahash_pars_fragment:la,alphamap_fragment:ca,alphamap_pars_fragment:ha,alphatest_fragment:fa,alphatest_pars_fragment:da,aomap_fragment:ua,aomap_pars_fragment:pa,batching_pars_vertex:ma,batching_vertex:Aa,begin_vertex:ga,beginnormal_vertex:xa,bsdfs:va,iridescence_fragment:ya,bumpmap_pars_fragment:_a,clipping_planes_fragment:ba,clipping_planes_pars_fragment:Ma,clipping_planes_pars_vertex:wa,clipping_planes_vertex:Sa,color_fragment:Ta,color_pars_fragment:Ea,color_pars_vertex:Pa,color_vertex:Ca,common:Da,defaultnormal_vertex:Ra,displacementmap_pars_vertex:Ia,displacementmap_vertex:ka,emissivemap_fragment:La,emissivemap_pars_fragment:Ba,colorspace_fragment:Na,colorspace_pars_fragment:Oa,envmap_fragment:Fa,envmap_common_pars_fragment:Ua,envmap_pars_fragment:za,envmap_pars_vertex:Ga,envmap_physical_pars_fragment:Ka,envmap_vertex:Va,fog_vertex:Ha,fog_pars_vertex:Wa,fog_fragment:qa,fog_pars_fragment:Xa,gradientmap_pars_fragment:Ya,lightmap_pars_fragment:Qa,lights_lambert_fragment:$a,lights_lambert_pars_fragment:Za,lights_pars_begin:Ja,lights_toon_fragment:ja,lights_toon_pars_fragment:el,lights_phong_fragment:tl,lights_phong_pars_fragment:nl,lights_physical_fragment:il,lights_physical_pars_fragment:sl,lights_fragment_begin:rl,lights_fragment_maps:ol,lights_fragment_end:al,lightprobes_pars_fragment:ll,logdepthbuf_fragment:cl,logdepthbuf_pars_fragment:hl,logdepthbuf_pars_vertex:fl,logdepthbuf_vertex:dl,map_fragment:ul,map_pars_fragment:pl,map_particle_fragment:ml,map_particle_pars_fragment:Al,metalnessmap_fragment:gl,metalnessmap_pars_fragment:xl,morphinstance_vertex:vl,morphcolor_vertex:yl,morphnormal_vertex:_l,morphtarget_pars_vertex:bl,morphtarget_vertex:Ml,normal_fragment_begin:wl,normal_fragment_maps:Sl,normal_pars_fragment:Tl,normal_pars_vertex:El,normal_vertex:Pl,normalmap_pars_fragment:Cl,clearcoat_normal_fragment_begin:Dl,clearcoat_normal_fragment_maps:Rl,clearcoat_pars_fragment:Il,iridescence_pars_fragment:kl,opaque_fragment:Ll,packing:Bl,premultiplied_alpha_fragment:Nl,project_vertex:Ol,dithering_fragment:Fl,dithering_pars_fragment:Ul,roughnessmap_fragment:zl,roughnessmap_pars_fragment:Gl,shadowmap_pars_fragment:Vl,shadowmap_pars_vertex:Hl,shadowmap_vertex:Wl,shadowmask_pars_fragment:ql,skinbase_vertex:Xl,skinning_pars_vertex:Yl,skinning_vertex:Ql,skinnormal_vertex:$l,specularmap_fragment:Zl,specularmap_pars_fragment:Jl,tonemapping_fragment:Kl,tonemapping_pars_fragment:jl,transmission_fragment:ec,transmission_pars_fragment:tc,uv_pars_fragment:nc,uv_pars_vertex:ic,uv_vertex:sc,worldpos_vertex:rc,background_vert:oc,background_frag:ac,backgroundCube_vert:lc,backgroundCube_frag:cc,cube_vert:hc,cube_frag:fc,depth_vert:dc,depth_frag:uc,distance_vert:pc,distance_frag:mc,equirect_vert:Ac,equirect_frag:gc,linedashed_vert:xc,linedashed_frag:vc,meshbasic_vert:yc,meshbasic_frag:_c,meshlambert_vert:bc,meshlambert_frag:Mc,meshmatcap_vert:wc,meshmatcap_frag:Sc,meshnormal_vert:Tc,meshnormal_frag:Ec,meshphong_vert:Pc,meshphong_frag:Cc,meshphysical_vert:Dc,meshphysical_frag:Rc,meshtoon_vert:Ic,meshtoon_frag:kc,points_vert:Lc,points_frag:Bc,shadow_vert:Nc,shadow_frag:Oc,sprite_vert:Fc,sprite_frag:Uc},X={common:{diffuse:{value:new J(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new j},alphaMap:{value:null},alphaMapTransform:{value:new j},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new j}},envmap:{envMap:{value:null},envMapRotation:{value:new j},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new j}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new j}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new j},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new j},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new j},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new j}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new j}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new j}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new J(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new J(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new j},alphaTest:{value:0},uvTransform:{value:new j}},sprite:{diffuse:{value:new J(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new j},alphaMap:{value:null},alphaMapTransform:{value:new j},alphaTest:{value:0}}},cr={basic:{uniforms:_e([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:_e([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new J(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:_e([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new J(0)},specular:{value:new J(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:_e([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new J(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:_e([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new J(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:_e([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:_e([X.points,X.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:_e([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:_e([X.common,X.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:_e([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:_e([X.sprite,X.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new j},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new j}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:_e([X.common,X.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:_e([X.lights,X.fog,{color:{value:new J(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};cr.physical={uniforms:_e([cr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new j},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new j},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new j},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new j},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new j},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new j},sheen:{value:0},sheenColor:{value:new J(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new j},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new j},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new j},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new j},attenuationDistance:{value:0},attenuationColor:{value:new J(0)},specularColor:{value:new J(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new j},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new j},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new j}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var zc=new j;zc.set(-1,0,0,0,1,0,0,0,1);var d1={[Ji]:"LINEAR_TONE_MAPPING",[Ki]:"REINHARD_TONE_MAPPING",[ji]:"CINEON_TONE_MAPPING",[es]:"ACES_FILMIC_TONE_MAPPING",[ns]:"AGX_TONE_MAPPING",[is]:"NEUTRAL_TONE_MAPPING",[ts]:"CUSTOM_TONE_MAPPING"};var u1=new Float32Array(16),p1=new Float32Array(9),m1=new Float32Array(4);var A1={[Ji]:"Linear",[Ki]:"Reinhard",[ji]:"Cineon",[es]:"ACESFilmic",[ns]:"AgX",[is]:"Neutral",[ts]:"Custom"};var g1={[qs]:"SHADOWMAP_TYPE_PCF",[Xs]:"SHADOWMAP_TYPE_VSM"};var x1={[Zs]:"ENVMAP_MODE_REFRACTION"};var v1={[Ys]:"ENVMAP_BLENDING_MULTIPLY",[Qs]:"ENVMAP_BLENDING_MIX",[$s]:"ENVMAP_BLENDING_ADD"};var Gc=new j;Gc.set(-1,0,0,0,1,0,0,0,1);var y1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);var yt=r=>`${Math.round(100*r)}%`,Vc={hammer:{name:"Hammer blow",icon:"driver",from:9,every:11,bite:.45,say:r=>`Every ${r.every} s it takes ${yt(r.bite)} of a whole hull from the toughest ship in your front row`,tip:"It reaches the back row only when nobody is in front. But your front may need its big ship more"},core:{name:"Dark core",icon:"gravity",from:8,every:10,share:.3,say:r=>`Every ${r.every} s a black hole takes ${yt(r.share)} of a whole hull from your flagship, and its shield`,tip:"Thrusters on your flagship make it take less, except in heavy gravity. The shield goes anyway"},relay:{name:"Shield relay",icon:"shield",from:6,every:6,say:r=>`Every ${r.every} s all its shields are full again, while its repair ship lives`,tip:"It stops when their repair ship in the back row falls"},brood:{name:"Brood",icon:"bomber",from:6,every:9,say:r=>`Every ${r.every} s it launches two more wings of young bombers. They hit hard and die fast`,tip:"Flak and fighters shoot the young bombers down"},axe:{name:"Execution",icon:"lance",from:6,every:6,under:.45,say:r=>`Every ${r.every} s it destroys a ship of yours that has less than ${yt(r.under)} hull`,tip:"It aims only at ships below 45% hull, not at your wings or your flagship"},mirror:{name:"Mirror hulls",icon:"prism",back:.35,say:r=>`Guns and beams that hit its ships take ${yt(r.back)} of the damage back`,tip:"Torpedoes, drones, arcs and wings are not thrown back"},frenzy:{name:"Feeding frenzy",icon:"loader",quick:1.6,feast:.08,say:r=>`Its ships fire ${yt(r.quick-1)} faster, and each of yours that falls gives its flagship ${yt(r.feast)} hull`,tip:"It gets no hull for a wing that falls"},tide:{name:"Reinforcements",icon:"waves",from:9,every:9,many:3,say:r=>`Every ${r.every} s another ship jumps in to help it, ${r.many} in all`,tip:"The sooner their flagship falls, the fewer of them you meet"},flash:{name:"Blinding light",icon:"day",from:6,every:9,still:3,bite:.02,say:r=>`Every ${r.every} s it blinds your front row. Those ships can not fire for ${r.still} s`,tip:"Your back row and your wings fire on. But your front may need its guns more"},aegis:{name:"Royal guard",icon:"crown",takes:.6,say:r=>`While one of its battleships lives, all its other ships take ${yt(1-r.takes)} less damage`,tip:"The two battleships themselves take full damage"}},Se=(r,e={})=>{let{say:t,...n}=Vc[r];return{key:r,...n,...e}};var Hc=[{key:"hammer",line:"It breaks the strongest first, and the rest give up by themselves.",acts:[Se("hammer")],weak:["medic","bombers"]},{key:"eclipse",line:"Nobody has seen its face. There is only a hole where the stars were.",acts:[Se("core")],anchor:.5,weak:["engines","repair"]},{key:"warden",line:"It has never lost a gate. It has never opened one either.",acts:[Se("relay")],weak:["driver","prism"]},{key:"leviathan",line:"Old, slow and full of young.",acts:[Se("brood")],weak:["flak","fighters"]},{key:"executioner",line:"It is patient. It waits until you bleed.",acts:[Se("axe")],weak:["cloak","driver"]},{key:"devourer",line:"It put out six suns. Yours is the next.",acts:[Se("mirror",{above:.66}),Se("core",{above:.33,below:.66,from:0,every:8}),Se("frenzy",{below:.33})],anchor:.5,weak:["medic","loader"]},{key:"harvester",line:"It takes what others leave behind. It is never alone for long.",acts:[Se("tide")],weak:["loader","bombers"]},{key:"mirage",line:"What you see is where it was.",acts:[Se("flash")],weak:["bombers","prism"]},{key:"regent",line:"The king is dead. It has not told anybody.",acts:[Se("aegis")],weak:["loader","driver"]},{key:"sovereign",line:"Every fleet that came here is still here.",acts:[Se("flash",{above:.66}),Se("hammer",{above:.33,below:.66,from:0,every:8}),Se("axe",{below:.33,from:1})],anchor:.5,weak:["bombers","loader"]}];var hr={carrier:{name:"Carriers",icon:"craft",hue:"#c79bff",of:["fighters","bombers","hangar","decoys","seekers","carrier","pathfinder"],at:[3,5],gives:[.15,.32],more:[7,.5],say:r=>`Wings have ${ge(r)} more hull and damage`,brief:r=>`wings ${ge(r)} stronger`},ion:{name:"Ion storm",icon:"ion",hue:"#7fd4ff",of:["ion","arc","stasis"],at:[2,3],gives:[.12,.22],more:[5,.3],say:r=>`Ion and arc hits slow a ship's guns by ${ge(r)} each, up to ${ge(fr+(nn()["ion.most"]??0))}, for ${dr+(nn().thaw??0)} s after the last`,brief:r=>`each ion hit slows guns ${ge(r)}`},wall:{name:"Shield wall",icon:"shield",hue:"#86a8ff",of:["shield","reflector"],at:[2,4],gives:[.08,.2],more:[6,.28],say:r=>`Shields that hold recharge ${ge(r)} every second`,brief:r=>`shields refill ${ge(r)} a second`},siege:{name:"Siege line",icon:"bomber",hue:"#ff9a5c",of:["bombers","torpedo","driver","busters","longshot"],at:[3,5],gives:[.3,.7],more:[7,1],say:r=>`Bombers, torpedoes and mass drivers hit ${nn()["siege.rank"]?"cruisers, ":""}battleships and flagships ${ge(r)} harder`,brief:r=>`${ge(r)} more damage to big ships`},pack:{name:"Wolf pack",icon:"fly",hue:"#ffd76a",of:["destroyer","engines","packlink"],at:[3,5],gives:[.35,.75],more:[7,1],say:r=>`Destroyers fire ${ge(r)} faster`,brief:r=>`destroyers fire ${ge(r)} faster`},crew:{name:"Engineers",icon:"wrench",hue:"#7fe3a1",of:["medic","repair","armour","control"],at:[3,5],gives:[.006,.014],more:[7,.022],say:r=>`Every ship mends ${ge(r)} of its hull each second`,brief:r=>`hulls mend ${ge(r)} a second`},ghost:{sealed:!0,name:"Ghost fleet",icon:"cloak",hue:"#e6e9ff",of:["cloak","lance","shard","swarm","scope"],at:[2,4],gives:[.15,.35],more:[6,.5],say:r=>`For the first ${us+(nn().dusk??0)} s of the battle your weapons hit ${ge(r)} harder`,brief:r=>`first ${us+(nn().dusk??0)} s ${ge(r)} harder`},line:{sealed:!0,name:"Broadside",icon:"gun",hue:"#ff9fd2",of:["battleship","rail","loader","plating","gundeck"],at:[4,6],gives:[.2,.45],more:[8,.62],say:r=>`The guns your ships are built with hit ${ge(r)} harder`,brief:r=>`ship guns ${ge(r)} harder`}},ge=r=>`${Math.round(r*1e3)/10}%`,fr=.5,dr=5,us=10,Wc=Object.keys(hr),qc=()=>ur,ur={};var nn=()=>qc()??ur;var pr=3,w1={wings:{name:"Carrier command",icon:"craft",good:"Wings cost no command",bad:"Wings have 30% less hull"},ranks:{name:"Close ranks",icon:"cover",good:"Your front row takes 20% less damage",bad:"Your back row deals 20% less, except black holes"},hunters:{name:"Head hunters",icon:"elite",good:"Elites give two ship picks",bad:"One battle in three becomes an elite"},guns:{name:"All power to guns",icon:"hit",good:"Your weapons deal 20% more, except black holes",bad:"Your ships have 15% less hull"},strike:{name:"First strike",icon:"loader",good:"Your fleet fires 30% faster for the first 15\xA0s",bad:"It fires 10% slower after that"},yards:{name:"Salvage crews",icon:"wrench",good:"What falls comes back for free, ships at half hull",bad:"Upgrades cost 15% more"},full:{name:"All hands",icon:"loadouts",good:"Two more ships in every hand",bad:"No Redraw"},light:{name:"Light fleet",icon:"fly",good:"Destroyers get 30% more hull and damage, except black holes",bad:"Battleships cost 1 more command"},hold:{name:"Hold the line",icon:"shield",good:"Your flagship takes 25% less damage",bad:"Your fleet can not retreat"},quarter:{name:"No quarter",icon:"lance",good:"You hit ships with less than half their hull 35% harder",bad:"You hit all others 10% less"},raider:{name:"Privateers",icon:"trade",good:"Battles pay 50% more scrap",bad:"Repairs and rebuilding cost 50% more"},heavy:{name:"Few but heavy",icon:"armour",good:"4 more command",bad:"One card less in every hand"},charts:{name:"Old charts",icon:"rocks",good:"Mines, lightning and fire hurt your ships half as much",bad:"Repairs and rebuilding cost 25% more"},frontier:{name:"Frontier law",icon:"home",good:"Every system you hold pays 1 more scrap",bad:"Battles pay 15% less scrap"},wolves:{name:"Hunting party",icon:"fly",good:"Destroyers dodge 25% of shots",bad:"Your flagship has 15% less hull"},wave:{name:"First wave",icon:"craft",good:"Wings have 25% more hull and damage",bad:"Your ships deal 10% less, except black holes"},static:{name:"Static field",icon:"ion",good:"Ion, stasis and arc weapons deal 45% more",bad:"All others deal 10% less, except black holes"},bulwark:{name:"Bulwark",icon:"shield",good:"Shields are 40% stronger",bad:"Your ships have 10% less hull"},bombard:{name:"Bombardment",icon:"bomber",good:"Bombers, torpedoes and mass drivers deal 25% more",bad:"The guns of your ships deal 20% less"},haul:{name:"Long haul",icon:"wrench",good:"Repairs mend 60% more hull",bad:"Your weapons deal 10% less, except black holes"},behead:{name:"Cut the head",icon:"lance",good:"Your weapons hit flagships 25% harder, except black holes",bad:"They hit all other ships 10% less"},battle:{name:"Line of battle",icon:"gun",good:"Your front row fires 25% faster",bad:"Your wings deal 25% less"},deck:{own:!0,name:"Flight deck",icon:"hangar",good:"Wings deal 15% more, and come back for free when they fall",bad:"Battleships cost 1 more command"},iron:{own:!0,name:"Iron wall",icon:"armour",good:"Battleships cost 1 less command",bad:"Wings cost 1 more command"},shadow:{own:!0,name:"Silent running",icon:"cloak",good:`The enemy holds its fire for the first ${pr}\xA0s`,bad:"Your ships have 10% less hull"}};var Qc=[[0,1,6],[2,3,7],[4,8],[5,9]],P1=Qc.length-1;var Ot={flagship:{type:"ship",rank:4,name:"Flagship",cost:0,hp:620,dmg:22,every:1.9,slots:2,text:"It leads every battle. If it falls, the game is over."},destroyer:{type:"ship",rank:1,name:"Destroyer",cost:1,hp:155,dmg:9,every:1.45,slots:1,rarity:1,text:"Small, cheap and quick to fire."},cruiser:{type:"ship",rank:2,name:"Cruiser",cost:2,hp:340,dmg:18,every:1.7,slots:2,rarity:1,text:"Tough enough to hold the front."},battleship:{type:"ship",rank:3,name:"Battleship",cost:4,hp:760,dmg:40,every:2.1,slots:3,rarity:2,text:"Heavy guns, thick armour. Its flak kills fighters."},carrier:{type:"ship",rank:3,pic:"carrier",name:"Carrier",cost:3,hp:560,dmg:22,every:1.9,slots:2,rarity:2,deck:!0,text:"It has a hangar of its own: your wings start here and hit {n}% harder."},medic:{type:"ship",rank:1,pic:"m",name:"Repair ship",cost:2,hp:210,dmg:0,every:1,weld:50,per:2.5,slots:1,rarity:2,text:"Mends hurt ships next to it. If it survives, it saves one ship that fell."},fighters:{type:"wing",name:"Fighter wing",cost:1,craft:8,hp:32,dmg:5,every:.5,slots:1,rarity:1,text:"Hunts bombers with double damage."},bombers:{type:"wing",name:"Bomber wing",cost:2,craft:6,hp:44,dmg:28,every:1.7,slots:2,rarity:2,text:"Flies past the front to bomb the biggest ships."},shield:{type:"module",name:"Shield",rarity:1,tag:"+{n} shield",n:140,text:"Soaks up {n}. Ships next to it get {s} each.",gives:"Shield",tip:"It comes back after it breaks. Ion cannons burn it fast, torpedoes go past it.",fact:!0},armour:{type:"module",on:"any",name:"Armour",rarity:1,tag:"+{n}% hull",n:45,text:"{n}% more hull.",gives:"More hull",tip:"Gives most on a big ship in the front."},plating:{type:"module",name:"Plating",rarity:2,tag:"\u2212{n} a hit",n:11,text:"Every shot that hits the hull does {n} less damage, but at least a third. Black holes and boss attacks ignore it.",gives:"Off every hit",tip:"Shrugs off many small hits. One big blow hardly feels it.",fact:!0},engines:{type:"module",on:"any",name:"Thrusters",rarity:1,tag:"{n}% dodge",n:25,max:60,text:"Dodges {n}% of shots, not arcs or drones. Flagship: {n}% off black holes.",gives:"Dodge",tip:"Good on the ship that takes the hits. Bring it to the flagship when they have a black hole."},loader:{type:"module",on:"any",name:"Autoloader",rarity:2,tag:"+{n}% fire rate",n:40,text:"Every weapon on the ship fires {n}% faster.",gives:"Fire rate",tip:"Gives most on a ship with several weapons."},repair:{type:"module",name:"Repair crew",rarity:2,tag:"+{n} hull/s",n:22,text:"Mends {n} hull/s. Ships next to it: {s} each.",gives:"Hull per second",tip:"Pays off in a long battle. One big hit beats it."},hangar:{type:"module",name:"Hangar",rarity:2,tag:"wings hit +{n}%",n:35,text:"Your wings start here and hit {n}% harder.",gives:"Wing damage",tip:"Does nothing without fighters or bombers."},cloak:{type:"module",on:"any",name:"Cloak",rarity:3,tag:"ambush +{n}%",n:60,text:"Hides between shots and strikes {n}% harder. Arcs and drones find ships.",gives:"Ambush",tip:"Goes best with one slow, heavy weapon."},brain:{type:"module",name:"Battle brain",rarity:3,tag:"\u2212{n} command",n:2,step:1,max:3,text:"Runs the ship itself. It takes {n} less command.",gives:"Command saved",tip:"Best on a ship that costs a lot. Saves nothing on the flagship."},rail:{type:"module",weapon:"rail",name:"Rail gun",rarity:1,tag:"{n} every 2.7 s",n:26,every:2.7,text:"{n} damage every 2.7 seconds.",gives:"Damage",tip:"Steady fire at the ships in front."},ion:{type:"module",weapon:"ion",name:"Ion cannon",rarity:1,tag:"{n} every 2 s",n:15,every:2,text:"{n} damage every 2 seconds. Four times that against shields.",gives:"Damage",tip:"Bring it when they have shields."},torpedo:{type:"module",weapon:"missile",name:"Torpedoes",rarity:1,tag:"{n} every 5 s",n:46,every:5,text:"{n} damage every 5 seconds. Goes straight through shields.",gives:"Damage",tip:"Bring it when they hide behind shields."},flak:{type:"module",weapon:"flak",name:"Flak",rarity:1,tag:"kills fighters",n:20,every:1.1,text:"Shoots fighters and bombers out of the sky.",gives:"Damage",tip:"Bring it when they have wings. Without any it helps a little against ships."},lance:{type:"module",weapon:"lance",name:"Lance",rarity:2,tag:"{n} every 3.2 s",n:38,every:3.2,text:"{n} damage every 3.2 seconds, to the weakest ship in reach.",gives:"Damage",tip:"Finishes off ships that are already hurt."},driver:{type:"module",weapon:"driver",name:"Mass driver",rarity:2,tag:"{n} every 8.5 s",n:130,every:8.5,text:"Charges up, then hits for {n}. Every 8.5 seconds.",gives:"Damage",tip:"Goes well with a cloak, which makes the blow even harder."},arc:{type:"module",weapon:"arc",name:"Arc",rarity:2,tag:"{n} to 4 ships",n:32,every:6,text:"Lightning every 6 seconds. {n} damage to each of four ships.",gives:"Damage per ship",tip:"Never misses, and finds cloaked ships.",fact:!0},swarm:{type:"module",weapon:"swarm",name:"Drone swarm",rarity:3,tag:"{n} every 10 s",n:130,every:10,text:"36 drones every 10 seconds. {n} damage behind the front line.",gives:"Damage",tip:"Never misses, and finds cloaked ships.",fact:!0},prism:{type:"module",weapon:"prism",name:"Prism",rarity:3,tag:"{n} every 7 s",n:105,every:7,text:"{n} damage every 7 seconds. Double on shields.",gives:"Damage",tip:"Bring it when they have shields."},vortex:{type:"module",weapon:"vortex",name:"Plasma ring",rarity:3,tag:"{n} and half around",n:78,every:7.5,text:"{n} damage every 7.5 seconds, and half of it to every ship next to the target.",gives:"Damage",tip:"Best against a full front row. It is slow, so a ship that dodges gets away.",fact:!0},shard:{type:"module",weapon:"shard",name:"Needles",rarity:3,tag:"{n} every 9 s",n:108,every:9,text:"{n} damage every 9 seconds, and up to twice that the less hull the target has left.",gives:"Damage",tip:"They dig in where the hull is open already. Let other guns shoot first.",fact:!0},gravity:{type:"module",weapon:"gravity",name:"Black hole",rarity:3,tag:"{n}% of hull, once",n:35,max:60,once:!0,text:"Once per battle: swallows {n}% of what is left of the enemy flagship.",gives:"Of the hull",tip:"Goes through shields, and never kills on its own. It is slow: thrusters on the flagship get partly clear.",fact:!0},decoys:{type:"module",on:"wing",name:"Decoys",rarity:1,tag:"fools {n} shots",n:12,text:"The first {n} shots at the wing hit decoys instead.",gives:"Shots fooled",tip:"Bring them when flak or fighters wait for your wing.",fact:!0},seekers:{type:"module",on:"fighters",weapon:"missile",name:"Seekers",rarity:2,tag:"{n} every 5 s",n:34,every:5,text:"Fighters fire missiles for {n} every 5 seconds, past shields, at any ship.",gives:"Damage",tip:"Gives fighters a punch when there are no bombers to hunt."},busters:{type:"module",on:"bombers",name:"Siege bombs",rarity:2,tag:"+{n}% of hull",n:3,step:1,max:9,text:"Every bomb also tears off {n}% of the hull that is left.",gives:"Of the hull, per bomb",tip:"Best against a flagship or battleship with a lot of armour.",fact:!0},packlink:{type:"module",on:"destroyer",name:"Target link",rarity:2,tag:"+{n}% a destroyer",n:30,step:8,max:110,text:"Hits {n}% harder for every destroyer in the battle, itself too.",gives:"Damage per destroyer",tip:"With four destroyers in the battle it counts four times.",fact:!0},pathfinder:{type:"module",on:"fighters",name:"Pathfinders",rarity:2,tag:"bombers hit +{n}%",n:25,text:"While these fighters fly, your bombers hit {n}% harder.",gives:"Bomber damage",tip:"Bring bombers, and keep the fighters alive. It always counts for Carriers."},stasis:{type:"module",weapon:"ion",name:"Stasis beam",rarity:2,tag:"{n}, and stops guns",n:26,every:5,text:"{n} damage every 5 seconds, four times that against shields. The target holds its fire for 2 seconds.",gives:"Damage",tip:"A big gun that is stopped fires late. Several beams keep a ship quiet.",fact:!0},reflector:{type:"module",name:"Mirror shield",rarity:2,tag:"+{n} shield, hits back",n:160,text:"Soaks up {n}. The damage it stops is saved up and fired back as a beam at a ship that shoots at it.",gives:"Shield",tip:"Put it where they shoot, with shields beside it. Shields that refill give it more to throw back.",fact:!0},longshot:{type:"module",weapon:"missile",name:"Long torpedo",rarity:2,tag:"{n} every 10 s",n:45,every:10,text:"{n} damage every 10 seconds, past shields and past the front, at flagships and battleships.",gives:"Damage",tip:"The front does not stop it. It reaches the flagship from the first shot.",fact:!0},control:{type:"module",name:"Rescue crew",rarity:2,tag:"+{n}% at half hull",n:25,step:4,max:45,text:"Once, when half the hull it began with is gone, the crew brings back {n}% of a full hull. It never breaks up then.",gives:"Hull brought back",tip:"Best on a big ship in the front, and on the flagship. One hit that destroys the ship is too much for it.",fact:!0},scope:{type:"module",name:"Hunter scope",rarity:2,tag:"+{n}% to the hurt",n:30,text:"The ship hits ships that are already hurt {n}% harder.",gives:"Damage to hurt ships",tip:"Best on a ship with many guns. It does nothing to a shield, or to a hull that is whole."},gundeck:{type:"module",name:"Gun deck",rarity:2,tag:"own guns +{n}%",n:40,text:"The guns the ship is built with hit {n}% harder.",gives:"Own guns",tip:"Best on a battleship or the flagship. A Repair ship has no guns of its own."}};Object.defineProperty(Ot,"freighter",{value:{type:"ship",guest:!0,rank:3,pic:"freighter",frame:1,name:"Freighter",cost:0,hp:100,dmg:0,every:1,slots:0,rarity:1,text:"It has no guns. Keep it alive."}});var ft=4;var U=(r,e,t,n)=>({family:r,light:e,line:t,power:n}),z1=[{fights:[U(1,"#ff9b60","destroyer",1),U(1,"#ff9b60","destroyer+engines destroyer / destroyer+rail",1.22),U(2,"#ef86e8","cruiser+shield destroyer+rail",1.18),U(1,"#ff7654","cruiser+armour / destroyer+hangar / fighters bombers",1.03),U(2,"#a6f279","destroyer+plating destroyer+plating / destroyer+ion",1.02),U(1,"#ff9b60","cruiser+loader / destroyer+swarm / fighters",1.13)],elites:[U(1,"#ff6d5c","cruiser+armour+rail cruiser+shield+loader / / / torpedo",.86),U(2,"#ff6d5c","destroyer+shield destroyer+engines / cruiser+cloak+driver / / ion",.7),U(1,"#ff6d5c","cruiser+armour destroyer+engines destroyer+engines / destroyer+torpedo / bombers / shield",.8)],boss:U(2,"#ff7654","destroyer+shield battleship+armour+rail destroyer+flak / / / driver shield",.59)},{fights:[U(1,"#ffb46f","destroyer+ion destroyer",1),U(2,"#a6f279","cruiser+shield / destroyer+prism",1.08),U(1,"#ffb46f","cruiser+flak / destroyer+hangar / fighters bombers",1.07),U(2,"#ef86e8","cruiser+armour cruiser+armour / destroyer+lance",.82),U(2,"#ffb46f","destroyer+arc destroyer+arc / cruiser+shield",.95),U(1,"#ff9b60","cruiser+engines+rail / destroyer+torpedo / bombers",1.01)],elites:[U(1,"#ff6d5c","cruiser+shield+arc cruiser+armour / medic / / torpedo",.69),U(2,"#ff6d5c","cruiser+shield destroyer+engines / cruiser+cloak+lance / / ion",.68),U(1,"#ff6d5c","cruiser+armour+flak destroyer+stasis / medic / fighters bombers / rail",.73)],boss:U(1,"#ff7654","cruiser+armour battleship+shield+arc / destroyer+torpedo / fighters / ion shield",.56)},{fights:[U(1,"#8ff0d2","cruiser+engines+shield cruiser+engines+rail destroyer+flak / cruiser+torpedo+loader destroyer+ion / fighters+decoys / rail shield",1.09),U(1,"#ffb46f","cruiser+armour+engines cruiser+armour+engines cruiser+armour+loader / cruiser+arc+arc / / torpedo loader",1.18),U(2,"#a6f279","battleship+shield+armour+repair cruiser+shield+shield / cruiser+prism+loader medic+shield / / shield ion",.88),U(1,"#ff9b60","cruiser+flak+armour battleship+armour+flak / cruiser+hangar+swarm destroyer+hangar / fighters bombers+decoys bombers / hangar armour",1.04),U(2,"#8ff0d2","cruiser+plating+shield cruiser+plating+shield / cruiser+stasis+ion cruiser+stasis+ion / / shield ion",1.06),U(1,"#ff9b60","destroyer+engines destroyer+engines destroyer+engines destroyer+engines / destroyer+torpedo destroyer+torpedo destroyer+rail / fighters / engines loader",1.31)],elites:[U(2,"#ff6d5c","battleship+shield+lance+loader cruiser+shield+engines / cruiser+cloak+driver cruiser+cloak+driver / / prism shield",.85),U(1,"#ff6d5c","battleship+armour+repair+repair cruiser+repair+armour / medic+shield cruiser+swarm+loader medic+engines / / repair torpedo",.76),U(2,"#ff6d5c","battleship+reflector+shield+prism cruiser+reflector+shield / cruiser+ion+loader medic+shield / / reflector shield",.94)],boss:U(2,"#ff7654","cruiser+shield+armour battleship+shield+prism+loader battleship+shield+armour / cruiser+cloak+driver medic+shield cruiser+ion+loader / fighters+seekers / swarm shield",.66)},{fights:[U(1,"#c79bff","cruiser+engines+shield battleship+arc+arc+loader cruiser+engines+shield / cruiser+arc+loader medic / / arc shield",.98),U(2,"#a6f279","cruiser+shield+prism battleship+shield+shield+armour cruiser+shield+prism / cruiser+prism+cloak cruiser+ion+loader / / prism shield",.89),U(1,"#ffb46f","battleship+armour+flak+repair cruiser+armour+flak / cruiser+hangar+swarm cruiser+hangar+swarm / fighters+seekers bombers+busters bombers / swarm hangar",.99),U(2,"#ef86e8","battleship+armour+shield+repair battleship+armour+shield+repair cruiser+shield+armour / cruiser+lance+loader medic+shield / / repair lance",.72),U(1,"#ff9b60","battleship+plating+armour+driver cruiser+plating+rail / cruiser+driver+loader cruiser+driver+loader / / driver armour",.99),U(2,"#8ff0d2","cruiser+cloak+ion cruiser+cloak+ion / cruiser+cloak+lance cruiser+cloak+lance medic / / cloak prism",1.07)],elites:[U(2,"#ff6d5c","battleship+shield+cloak+driver battleship+shield+cloak+driver / medic+shield cruiser+lance+loader / / prism ion",1.01),U(1,"#ff6d5c","battleship+armour+repair+engines cruiser+armour+shield / cruiser+gravity+loader medic+shield cruiser+torpedo+loader / bombers+cloak / armour repair",.97),U(2,"#ff6d5c","battleship+stasis+shield+ion cruiser+stasis+shield cruiser+stasis+shield / cruiser+arc+loader medic+shield / / stasis arc",.88)],boss:U(1,"#ff7654","cruiser+armour+engines battleship+shield+arc+loader battleship+armour+repair+flak / cruiser+swarm+loader medic+shield cruiser+torpedo+loader / bombers+armour / flak shield",.84)},{fights:[U(2,"#d6e6f5","battleship+armour+shield+rail cruiser+shield+engines cruiser+shield+engines / cruiser+driver+cloak medic+shield / / lance shield",.9),U(1,"#ffb46f","cruiser+engines+cloak battleship+engines+cloak+driver cruiser+engines+cloak / cruiser+torpedo+cloak cruiser+torpedo+cloak / / driver engines",1.06),U(2,"#a6f279","battleship+shield+prism+loader battleship+shield+prism+loader / cruiser+shield+ion medic+shield cruiser+shield+ion / / prism shield",.88),U(1,"#ff9b60","cruiser+flak+armour battleship+armour+flak+repair cruiser+flak+armour / cruiser+hangar+swarm cruiser+hangar+hangar / fighters+decoys bombers+cloak bombers+busters / hangar swarm",.89),U(1,"#ffb46f","battleship+armour+repair+control battleship+armour+repair+control / medic+shield medic+shield cruiser+repair+shield / / repair armour",.91),U(2,"#ef86e8","cruiser+shield+shard battleship+shield+shard+loader cruiser+shield+shard / cruiser+shard+loader medic / / shard shield",.97)],elites:[U(2,"#ff6d5c","battleship+shield+armour+repair battleship+shield+armour+repair cruiser+shield+prism / medic+shield cruiser+lance+loader cruiser+lance+loader / / shield prism",.69),U(1,"#ff6d5c","battleship+engines+arc+loader battleship+engines+arc+loader / cruiser+swarm+loader medic+engines cruiser+swarm+loader / fighters+seekers bombers+decoys / torpedo engines",.91),U(1,"#ff6d5c","battleship+armour+flak+driver cruiser+engines+driver battleship+armour+flak+driver / medic+shield cruiser+driver+loader / bombers+busters / driver armour",.83)],boss:U(2,"#ff7654","cruiser+shield+armour battleship+shield+lance+loader battleship+shield+armour+repair cruiser+shield+ion / cruiser+cloak+driver medic+shield cruiser+cloak+driver / fighters+cloak / prism shield",.62)},{fights:[U(1,"#ff9b60","cruiser+arc+shield battleship+arc+arc+loader battleship+armour+shield+repair / cruiser+arc+loader medic+shield / / ion arc",.82),U(2,"#c79bff","battleship+shield+cloak+driver cruiser+shield+cloak battleship+shield+cloak+driver / cruiser+prism+loader medic+shield / / lance shield",.82),U(1,"#ffb46f","battleship+armour+flak+repair battleship+armour+flak+swarm / cruiser+hangar+swarm medic+shield cruiser+hangar+swarm / fighters+decoys bombers+cloak bombers+busters+engines / swarm hangar",.79),U(2,"#ef86e8","cruiser+shield+armour battleship+armour+shield+repair battleship+armour+shield+repair cruiser+shield+armour / cruiser+lance+loader medic+repair / / repair shield",.77),U(2,"#a6f279","battleship+reflector+shield+repair battleship+reflector+shield+repair / cruiser+prism+loader medic+shield cruiser+prism+loader / / reflector prism",.66),U(1,"#ff9b60","cruiser+engines+torpedo cruiser+engines+torpedo cruiser+engines+torpedo / cruiser+torpedo+loader cruiser+torpedo+loader medic / bombers+cloak bombers+cloak / torpedo engines",1.08)],elites:[U(2,"#ff6d5c","battleship+shield+prism+loader battleship+shield+armour+repair cruiser+shield+prism / cruiser+cloak+driver medic+shield cruiser+cloak+driver / / prism loader",.7),U(1,"#ff6d5c","battleship+armour+engines+repair battleship+armour+engines+arc cruiser+shield+swarm / cruiser+gravity+loader medic+shield cruiser+torpedo+loader / bombers+busters bombers+decoys / armour repair",.82),U(1,"#ff6d5c","battleship+vortex+shield+armour battleship+armour+shield+repair / cruiser+vortex+loader medic+shield cruiser+vortex+loader / fighters / vortex shield",.76)],boss:U(1,"#ff7654","cruiser+armour+shield battleship+shield+arc+loader battleship+armour+repair+flak cruiser+armour+shield / cruiser+swarm+loader medic+shield cruiser+torpedo+loader / bombers+cloak+busters / swarm shield",.72)},{fights:[U(1,"#ffcf6b","destroyer",1),U(1,"#ffcf6b","destroyer+cloak destroyer / destroyer+torpedo",1.31),U(2,"#a6f279","cruiser+plating destroyer+rail",1.12),U(1,"#ff9b60","destroyer+shield destroyer+shield / destroyer+hangar / bombers",1.02),U(2,"#ef86e8","cruiser+armour / medic destroyer+ion",.91),U(1,"#ffb46f","destroyer+loader destroyer+loader / destroyer+rail / fighters",1.08)],elites:[U(2,"#ff6d5c","cruiser+shield+ion cruiser+armour / destroyer+lance / / shield",.73),U(1,"#ff6d5c","cruiser+engines+rail destroyer+shield / cruiser+torpedo / fighters / loader",.75),U(1,"#ff6d5c","cruiser+armour+plating destroyer+shield / medic cruiser+driver / / armour",.59)],boss:{...U(1,"#ff7654","battleship+armour+rail destroyer+shield / destroyer+torpedo / / torpedo shield",.52),late:"destroyer+rail destroyer+shield / cruiser+torpedo"}},{fights:[U(2,"#ffb0d6","cruiser+shield+reflector cruiser+shield+reflector destroyer+ion / cruiser+prism+loader medic / / shield prism",.89),U(1,"#ffb46f","cruiser+engines+driver cruiser+engines+driver / cruiser+torpedo+loader destroyer+engines / fighters / driver engines",1.22),U(2,"#a6f279","cruiser+cloak+lance cruiser+shield+armour / cruiser+cloak+lance medic+shield / / cloak lance",1.03),U(1,"#ff9b60","cruiser+hangar+swarm cruiser+armour+flak / destroyer+hangar destroyer+hangar / fighters+decoys bombers+decoys / swarm hangar",1.43),U(2,"#ef86e8","cruiser+stasis+shield cruiser+arc+shield cruiser+arc+shield / cruiser+ion+loader medic / / arc ion",.9),U(1,"#ffb46f","battleship+armour+repair+flak cruiser+armour+rail / cruiser+rail+loader cruiser+rail+loader medic / / rail armour",.86)],elites:[U(2,"#ff6d5c","battleship+shield+reflector+prism cruiser+shield+lance / cruiser+lance+loader medic+shield / / shield prism",.87),U(2,"#ff6d5c","battleship+cloak+driver+shield cruiser+cloak+driver / cruiser+cloak+driver medic+shield / / cloak driver",.74),U(1,"#ff6d5c","battleship+armour+arc+loader cruiser+engines+arc / cruiser+swarm+loader medic+engines / bombers+cloak / arc repair",.95)],boss:U(2,"#ff7654","cruiser+shield+cloak battleship+shield+prism+loader battleship+shield+reflector+armour / cruiser+cloak+lance medic+shield cruiser+prism+loader / fighters / prism shield",.59)},{fights:[U(1,"#ffb46f","battleship+armour+plating+rail battleship+armour+plating+rail / cruiser+driver+loader medic+shield / / armour driver",.91),U(1,"#ff9b60","cruiser+armour+plating cruiser+armour+plating cruiser+armour+plating cruiser+armour+plating / cruiser+rail+loader medic+shield cruiser+rail+loader / / repair armour",.9),U(2,"#a6f279","cruiser+cloak+driver battleship+shield+armour+repair cruiser+cloak+driver / cruiser+cloak+torpedo medic+shield / fighters+cloak / cloak driver",.8),U(2,"#ef86e8","battleship+stasis+shield+arc cruiser+shield+arc cruiser+shield+arc / cruiser+ion+loader medic+shield cruiser+ion+loader / / stasis arc",.86),U(1,"#ffb46f","battleship+armour+flak+hangar cruiser+armour+flak / cruiser+hangar+swarm medic+shield cruiser+hangar+swarm / bombers+busters bombers+busters fighters+seekers / hangar swarm",.91),U(1,"#ff9b60","battleship+armour+shield+repair cruiser+shield+rail battleship+armour+shield+repair / cruiser+torpedo+loader medic+repair cruiser+torpedo+loader / / shield torpedo",.77)],elites:[U(1,"#ff6d5c","battleship+armour+plating+repair battleship+armour+plating+driver / cruiser+driver+loader medic+shield cruiser+driver+loader / / driver repair",.7),U(2,"#ff6d5c","battleship+shield+shard+loader battleship+shield+shard+loader / cruiser+prism+loader medic+shield cruiser+prism+loader / / shard shield",.81),U(1,"#ff6d5c","cruiser+engines+shield battleship+armour+repair+engines cruiser+engines+shield / cruiser+gravity+loader medic+shield cruiser+swarm+loader / bombers+armour / torpedo armour",.96)],boss:U(1,"#ff7654","cruiser+armour+shield battleship+armour+shield+repair battleship+armour+shield+repair cruiser+armour+shield / cruiser+driver+loader medic+shield cruiser+arc+loader / fighters / rail shield",.66)},{fights:[U(2,"#ffe7a8","battleship+shield+reflector+armour battleship+shield+reflector+armour / cruiser+lance+loader medic+shield cruiser+lance+loader / / lance shield",.75),U(1,"#ffb46f","cruiser+engines+rail battleship+engines+rail+loader cruiser+engines+rail / cruiser+torpedo+loader medic+engines / fighters+seekers fighters+seekers / engines loader",1.04),U(2,"#a6f279","battleship+shield+prism+shard battleship+shield+prism+shard / cruiser+prism+loader medic+shield cruiser+shard+loader / / prism shard",.78),U(1,"#ff9b60","battleship+armour+repair+control battleship+armour+repair+control cruiser+armour+shield / medic+shield cruiser+arc+loader medic+shield / / arc repair",.77),U(1,"#ffb46f","battleship+armour+flak+hangar battleship+armour+flak+swarm / cruiser+hangar+swarm medic+shield cruiser+hangar+swarm / fighters+decoys bombers+cloak bombers+busters / swarm hangar",.84),U(2,"#ef86e8","cruiser+cloak+driver battleship+cloak+driver+shield battleship+cloak+driver+shield / cruiser+cloak+lance medic+shield cruiser+cloak+lance / / cloak lance",.77)],elites:[U(1,"#ff6d5c","battleship+armour+driver+loader battleship+armour+driver+loader cruiser+armour+shield / cruiser+torpedo+loader medic+shield cruiser+torpedo+loader / / driver torpedo",.8),U(2,"#ff6d5c","battleship+shield+reflector+prism battleship+shield+armour+repair cruiser+shield+prism / cruiser+shard+loader medic+shield cruiser+shard+loader / / reflector shard",.71),U(1,"#ff6d5c","battleship+armour+flak+repair battleship+arc+arc+loader cruiser+engines+shield / cruiser+gravity+loader medic+shield cruiser+arc+loader / bombers+cloak bombers+busters / arc armour",.77)],boss:U(2,"#ff7654","cruiser+shield+armour battleship+shield+reflector+prism battleship+shield+armour+repair cruiser+shield+armour / cruiser+lance+loader medic+shield cruiser+shard+loader / fighters+cloak / lance shield",.62)}];var{min:mr,max:xr,exp:q1,abs:qn,sqrt:Ar,ceil:X1,round:Y1}=Math,be=9,$c=.06,Zc=.08,Jc=.08,Kc=.68,jc=.8;var ae=(r=0,e=0,t=0)=>new B(r,e,t),gr=[0,.034,.034,.034,.031],eh=[1.05,.8,1.15,.84,1.05,.78,1.2,.86,1.1];function vr(r,e,t,n=[0,1,2,3]){let i=Array.from({length:ft},(T,C)=>ze(`${t}/${C}`)),s=be*2.4,o=r.p,c=r.zone,l=ae(),h=ae(),a=ae(),f=ae(),d=ae(),p=T=>{l.fromArray(o,T*3),h.fromArray(o,T*3+3),a.fromArray(o,T*3+6)};function A(T,C,F,Y=1/0,y=!1){let{x:M,y:k,z:L}=C,{x:N,y:H,z:q}=F,W=Y,Z=-1;for(let $=0;$<T.length;$++){let re=T[$]*3,he=o[re],Te=o[re+1],He=o[re+2],si=o[re+3]-he,ri=o[re+4]-Te,oi=o[re+5]-He,ai=o[re+6]-he,li=o[re+7]-Te,ci=o[re+8]-He,bs=H*ci-q*li,Ms=q*ai-N*ci,ws=N*li-H*ai,Wt=si*bs+ri*Ms+oi*ws;if(Wt<1e-14&&Wt>-1e-14)continue;let hi=M-he,fi=k-Te,di=L-He,ui=(hi*bs+fi*Ms+di*ws)/Wt;if(ui<0||ui>1)continue;let Ss=fi*oi-di*ri,Ts=di*si-hi*oi,Es=hi*ri-fi*si,Ps=(N*Ss+H*Ts+q*Es)/Wt;if(Ps<0||ui+Ps>1)continue;let pi=(ai*Ss+li*Ts+ci*Es)/Wt;if(pi>1e-5&&pi<W&&(W=pi,Z=T[$],y))break}return Z<0?null:{t:W,i:Z}}let m=r.solids.map(T=>{let{min:C,max:F}=T.box;return{...T,skin:null,lo:[C.x,C.y,C.z],hi:[F.x,F.y,F.z],long:xr(F.x-C.x,F.y-C.y,F.z-C.z)}}),u=T=>{if(!T.skin){T.skin=[];for(let C=T.start;C<T.end;C+=3)c[C]<32&&T.skin.push(C)}return T.skin};function x(T,C){let F=[],[Y,y,M]=[T.x-C,T.y-C,T.z-C],[k,L,N]=[T.x+C,T.y+C,T.z+C];for(let H of m)if(H.lo[0]<=k&&H.hi[0]>=Y&&H.lo[1]<=L&&H.hi[1]>=y&&H.lo[2]<=N&&H.hi[2]>=M)for(let q of u(H)){let W=q*3;o[W]>k&&o[W+3]>k&&o[W+6]>k||o[W]<Y&&o[W+3]<Y&&o[W+6]<Y||o[W+1]>L&&o[W+4]>L&&o[W+7]>L||o[W+1]<y&&o[W+4]<y&&o[W+7]<y||o[W+2]>N&&o[W+5]>N&&o[W+8]>N||o[W+2]<M&&o[W+5]<M&&o[W+8]<M||F.push(q)}return F}function v(T,C){let F=[T.x,T.y,T.z],Y=[C.x||1e-9,C.y||1e-9,C.z||1e-9];for(let y of m){let M=0,k=1;for(let L=0;L<3;L++){let N=(y.lo[L]-F[L])/Y[L],H=(y.hi[L]-F[L])/Y[L];N<H?(N>M&&(M=N),H<k&&(k=H)):(H>M&&(M=H),N<k&&(k=N))}if(M<=k&&A(u(y),T,C,1,!0))return!0}return!1}let g=[],_=[],w=0;for(let T of m)if(!(T.long<.1||T.jet))for(let C=T.start;C<T.end;C+=3){if(c[C]>31||r.nozzle[C*2]<2)continue;let F=C*3,Y=o[F+3]-o[F],y=o[F+4]-o[F+1],M=o[F+5]-o[F+2],k=o[F+6]-o[F],L=o[F+7]-o[F+1],N=o[F+8]-o[F+2],H=y*N-M*L,q=M*k-Y*N,W=Y*L-y*k,Z=Ar(H*H+q*q+W*W)/2;Z<1e-6||(w+=Z,g.push(C),_.push(w))}let D=T=>{let C=T()*w,F=0,Y=_.length-1;for(;F<Y;){let y=F+Y>>1;_[y]<C?F=y+1:Y=y}return g[F]},I=gr[e]*1.15,z=ae(),E=ae(),b=ae(),S=ae(),R=T=>r.mounts.every(([C,F,Y])=>Math.hypot(T.x-C,T.y-F,T.z-Y)>I+.046)&&r.engines.every(C=>Math.hypot(T.x-C.x,T.y-C.y,T.z-C.z)>I+C.size*.75)&&(r.thrusters??[]).every(C=>Math.hypot(T.x-C.x,T.y-C.y,T.z-C.z)>I*1.2)&&(!r.ramp||Math.hypot(T.x-r.ramp[0],T.y-r.ramp[1],qn(T.z)-r.ramp[2])>I*1.3),O=()=>({p:ae(),n:ae(0,1,0),r:0}),P=Array.from({length:ft},(T,C)=>{if(!n.some(M=>M%ft===C))return Array.from({length:be},O);let F=i[C],Y=[],y=[];for(let[M,k,L]of[[7,-.15,200],[5,-.5,200],[3,-1,600]]){for(let N=0;N<L&&Y.length<s;N++){let H=D(F);p(H);let q=Ar(F()),W=F(),Z=ae().addScaledVector(l,1-q).addScaledVector(h,q*(1-W)).addScaledVector(a,q*W);if(f.subVectors(h,l).cross(d.subVectors(a,l)).normalize(),f.y<k||Z.x<-.44||!R(Z)||Y.some(Te=>Te.p.distanceTo(Z)<I*.55))continue;let $=f.clone();if(v(b.copy(Z).addScaledVector($,.002),$))continue;z.set(1,0,0),qn($.x)>.8&&z.set(0,0,1),z.cross($).normalize(),E.crossVectors($,z),S.copy($).negate();let re=x(Z,I*1.1),he=0;for(let Te=0;Te<8;Te++){let He=Te*Math.PI/4;A(re,b.copy(Z).addScaledVector($,I*.55).addScaledVector(z,Math.cos(He)*I*.85).addScaledVector(E,Math.sin(He)*I*.85),S,I*1.1,!0)&&he++}he>=M&&Y.push({p:Z,n:$,held:he})}if(Y.length>=be*1.5)break}for(let M=0;M<be&&Y.length;M++){let k=null,L=-1/0;for(let N of Y){let H=y.length?mr(...y.map(W=>W.p.distanceTo(N.p))):.3,q=mr(H,.3)*3+.045*N.held+.3*N.n.y-(M<2?qn(N.p.x)*.7:0)+F()*.25-(H<I*2.3?4:0);q>L&&(L=q,k=N)}Y.splice(Y.indexOf(k),1),y.push({p:k.p,n:k.n,r:gr[e]*eh[M]*F.range(.92,1.08)})}for(;y.length<be;)y.push(O());return y});th(r,m,P);for(let[T,C]of P.entries())C.forEach((F,Y)=>{F.r&&nh(r,F,T*be+Y,x(F.p,F.r*1.9),A,i[T])});return P}function th(r,e,t){let i=(l,h)=>l!==h&&l.lo[0]-.0015<=h.hi[0]&&l.hi[0]+.0015>=h.lo[0]&&l.lo[1]-.0015<=h.hi[1]&&l.hi[1]+.0015>=h.lo[1]&&l.lo[2]-.0015<=h.hi[2]&&l.hi[2]+.0015>=h.lo[2],s=[...r.mounts.map(([l,h,a])=>[ae(l,h,a),.05]),...r.engines.map(l=>[ae(l.x,l.y,l.z),l.size*.8]),...(r.thrusters??[]).map(l=>[ae(l.x,l.y,l.z),.016])];if(r.ramp)for(let l of[-1,1])s.push([ae(r.ramp[0],r.ramp[1],l*r.ramp[2]),.03]);let o=t.flatMap((l,h)=>l.map((a,f)=>({...a,code:h*be+f}))).filter(l=>l.r),c=ae();for(let l of e){if(l.long>.11||l.jet||s.some(([a,f])=>l.box.distanceToPoint(a)<f))continue;l.box.getCenter(c);let h=o.filter(a=>l.box.distanceToPoint(a.p)<a.r*.9).sort((a,f)=>a.p.distanceTo(c)-f.p.distanceTo(c))[0];if(!(!h||e.some(a=>i(l,a)&&(a.long<l.long||!e.some(f=>f!==l&&i(a,f))))))for(let a=l.start;a<l.end;a++)r.nozzle[a*2]>=2&&(r.nozzle[a*2+1]=5+h.code/18)}}function nh(r,e,t,n,i,s){let{p:o,n:c,r:l}=e,h=ae(1,0,0);qn(c.x)>.8&&h.set(0,0,1),h.cross(c).normalize();let a=ae().crossVectors(c,h),f=c.clone().negate(),d=7+Math.floor(s()*3),p=s()*7;for(let A=0;A<d;A++){if(s()<.14)continue;let m=p+(A+s.range(-.2,.2))*Math.PI*2/d,u=ae().addScaledVector(h,Math.cos(m)).addScaledVector(a,Math.sin(m)),x=ae().crossVectors(c,u),v=ae().copy(o).addScaledVector(c,l).addScaledVector(u,l*s.range(.84,1)),g=i(n,v,f,l*1.9);if(!g)continue;let _=v.addScaledVector(f,g.t+6e-4),w=r.c,D=[0,1,2].map(C=>w[g.i*3+C]),I=r.zone[g.i]%32,z=xr(...D);if(z>.5)for(let C=0;C<3;C++)D[C]*=.5/z;let E=l*s.range(.3,1)*(s()<.25?1.35:1),b=Math.PI*l/d*s.range(.62,1.05),S=s.range(.25,.9),R=s.range(.5,1.7),O=s.range(-.7,.7),P=s.range(-.4,.4),T=[[0,1],[.45,s.range(.72,.95)],[1,s.range(.12,.55)]].map(([C,F])=>{let Y=S+R*C*.5,y=ae().addScaledVector(u,Math.cos(Y)*E*C).addScaledVector(c,Math.sin(Y)*E*C),M=O*C,k=C===1?P*E*.5:0;return[-1,1].map(L=>y.clone().addScaledVector(x,L*b*F*Math.cos(M)).addScaledVector(c,L*b*F*Math.sin(M)).addScaledVector(u,L*k))});for(let C=0;C<2;C++){let[F,Y]=T[C],[y,M]=T[C+1],k=[0,.45][C],L=[.45,1][C];for(let N of[[[F,k],[Y,k],[M,L]],[[F,k],[M,L],[y,L]],[[F,k],[M,L],[Y,k]],[[F,k],[y,L],[M,L]]]){let H=ae().subVectors(N[1][0],N[0][0]).cross(ae().subVectors(N[2][0],N[0][0]));if(!(H.lengthSq()<1e-16)){H.normalize();for(let[q,W]of N)r.p.push(_.x,_.y,_.z),r.n.push(H.x,H.y,H.z),r.c.push(...D),r.zone.push(I),r.nozzle.push(4+W,8+t),r.tear.push(q.x,q.y,q.z,0)}}}}}var yr=r=>Float32Array.from({length:ft*be*4},(e,t)=>{let n=r[Math.floor(t/4/be)][(t>>2)%be];return[n.p.x,n.p.y,n.p.z,n.r][t%4]}),_r=`
uniform vec4 holes[${ft*be}];
float opened(int i,float wear){return smoothstep(0.,1.,(wear-${$c}-${Zc}*float(i))/${Jc})*(${Kc}+${jc}*wear);}`,Q1=`${_r}
varying vec3 vEye;`,$1=`
  vEye=(cameraPosition-instanceMatrix[3].xyz)*mat3(instanceMatrix)/dot(instanceMatrix[0].xyz,instanceMatrix[0].xyz);
  if(nozzle.x>3.&&nozzle.y>4.5){
    bool plate=nozzle.y>7.5;
    int of=int(plate?nozzle.y-7.5:(nozzle.y-5.)*18.+.5),look=int(mod(worn.y+.5,${ft}.));
    float open=worn.x>0.&&of/${be}==look?opened(of-look*${be},worn.x):0.;
    if(plate?open<=0.:open>.5){gl_Position=vec4(0.,0.,2.,1.);return;}
    if(plate){p+=tear.xyz*open;vLocal=p;}
  }`,Z1=`${_r}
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
  int from=int(mod(kind+.5,${ft}.))*${be};
  float near=9.,smear=9.,R=1.;vec3 at=vec3(0.);float nr=0.;
  for(int i=0;i<${be};i++){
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
  if(smear>4.5&&!torn){sooted=black;return color*(1.-.85*black);}
  vec3 s=(vLocal-at)/R;
  float ragged=noise3(s*1.9+kind+nr*3.1),fray=noise3(s*6.3+nr);
  black=max(black,smoothstep(3.1,1.25,smear+1.5*(ragged-.5)+.7*(smudge-.5)));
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
  float soft=max(fwidth(near)*1.1,.02);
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
}`;var{exp:eA,sin:tA,cos:nA,sqrt:iA,abs:sA,hypot:rA,min:oA,max:aA}=Math;var Ge=(r,e,t)=>new B(r,e,t),{smoothstep:uA}=Ae;function Qn(r,e){return{cuts:[-.302,-.074,.119,.306],slope:r.family?-.3:.23,width:(r.family?[0,.052,.064,.08,.096]:[0,.038,.047,.069,.073])[e],top:[0,.035,.043,.058,.052][e]}}var ih=r=>r.x,Mr=r=>r.y,ps=r=>r.z,wr=16,Sr=32,Tr=64;function Xn(r,e,t,n){let i=!1,s=!1;for(let h of r)for(let a of h)e(a)<t?i=!0:s=!0;if(!s)return[r,[]];if(!i)return[[],r];let o=[],c=[],l=[];for(let h of r){let a=[],f=[],d=h.at(-1),p=e(d)-t;for(let A of h){let m=e(A)-t;if(p<0!=m<0){let u=d.clone().lerp(A,p/(p-m));u.seam=n|d.seam&A.seam,a.push(u),f.push(u),l.push(u)}(m<0?a:f).push(A),d=A,p=m}a.length>2&&(a.interior=h.interior,o.push(a)),f.length>2&&(f.interior=h.interior,c.push(f))}if(l.length>=3){let h=Ge();for(let d of l)h.add(d);h.divideScalar(l.length);let a=e===ps?d=>Math.atan2(d.y-h.y,d.x-h.x):e===Mr?d=>Math.atan2(d.x-h.x,d.z-h.z):d=>Math.atan2(d.z-h.z,d.y-h.y);l.sort((d,p)=>a(d)-a(p));let f=[...l].reverse();f.interior=l.interior=n,o.push(l),c.push(f)}return[o,c]}function br(r,e,t){let n=r%4;return e===Tr?Ge(0,n===3?-1:1,0):e===wr?Ge(0,0,n===1?1:-1):e===Sr?Ge(0,0,n===2?-1:1):Ge(1,t,-.14).normalize().multiplyScalar(e===1<<(r>>2)?1:-1)}function sh(r,e,t,n){let i=e.interior;if(!i&&!e.some((c,l)=>c.seam&e[(l+1)%e.length].seam))return e;let s=Ge(),o=[s];for(let c=0;c<e.length;c++){let l=e[c],h=e[(c+1)%e.length],a=l.seam&h.seam;if(s.add(l),o.push(l),!a)continue;let f=l.distanceTo(h);!i&&f>.009&&r.edges.push({a:l,b:h,id:t,bit:a,steps:Math.ceil(f/r.pitch),color:n,normal:br(t,a,r.layout.slope)});let d=Math.ceil(f/r.pitch);for(let p=1;p<d;p++){let A=l.clone().lerp(h,p/d);A.seam=a,o.push(A)}}return s.divideScalar(e.length),i&&(s.seam=i,s.bend=br(t,i,r.layout.slope).multiplyScalar(-.018)),o.push(o[1]),o}function Er(r,e){for(let{a:t,b:n,id:i,bit:s,normal:o}of r.edges){let c=t.distanceTo(n);if(c<.021||e()>.29)continue;let l=Ge().subVectors(n,t).normalize(),h=Ge().crossVectors(o,l).normalize(),a=Ge().lerpVectors(t,n,e.range(.31,.69)),f=e.range(.022,.067),d=Math.min(c*.47,e.range(.007,.022)),p=e.range(-1.72,1.72),A=e.range(.81,2.4),m;for(let u=0;u<=5;u++){let x=[];for(let v of[-1,1]){let g=u/5*(v===1?.79:1),_=g*A,w=v*d*.5*(1-g*.39),D=a.clone().addScaledVector(l,w).addScaledVector(o,-g*.008);D.seam=s,u&&(D.bend=Ge().addScaledVector(o,g*.008+f*Math.sin(_)/A).addScaledVector(h,f*(1-Math.cos(_))/A+w*Math.sin(g*p)).addScaledVector(l,w*(Math.cos(g*p)-1)),D.heat=u===5?.93:.22),x.push(D)}if(m){let v=[m[0],m[1],x[1],x[0]];r.poly(v,6910071,i,s),r.poly(v.reverse(),4539205,i,s)}m=x}}}function Pr(r,e,t,n){let{cuts:i,width:s,top:o,slope:c}=r.layout,l=a=>ih(a)+c*a.y-.14*a.z;function h(a,f){for(let d of a)r.poly(sh(r,d,f,t),d.interior?2697002:t,f,d.interior)}if(n.length===2&&n[1][0]-n[0][0]<.061&&n[0][3]<.048&&n[0][4]<.066){let a=n[0],f=n[1],d=(a[0]+f[0])*.5,p=(a[1]+f[1])*.5,A=(a[2]+f[2])*.5,m=0;for(;m<4&&d+c*p-.14*A>i[m];)m++;h(e,m*4+(A<-s?1:A>s?2:p>o?3:0));return}for(let a=0;a<5&&e.length;a++){let[f,d]=a===4?[e,[]]:Xn(e,l,i[a],1<<a);if(e=d,!f.length)continue;let[p,A]=Xn(f,ps,-s,wr),[m,u]=Xn(A,ps,s,Sr),[x,v]=Xn(m,Mr,o,Tr);h(x,a*4),h(p,a*4+1),h(u,a*4+2),h(v,a*4+3)}}var pA=Ge();function _t({cuts:r,width:e,top:t,slope:n},i){let s=0;for(;s<4&&i.x+n*i.y-.14*i.z>r[s];)s++;return s*4+(i.z<-e?1:i.z>e?2:i.y>t?3:0)}var $n=(r,e,t)=>new B(r,e,t),{smoothstep:xA}=Ae;var vA=$n(.56,.82,-.48).normalize(),yA=new te;function Cr(r,e){for(let{a:t,b:n,box:i}of r){if(!i.containsPoint(e))continue;let s=(e.x-t[0].x)/(n[0].x-t[0].x),o=!0,c=0,l=0;for(let h=0;h<=t.length;h++){let a=h%t.length,f=t[a].y+(n[a].y-t[a].y)*s-e.y,d=t[a].z+(n[a].z-t[a].z)*s-e.z;if(c*d-l*f<0){o=!1;break}c=f,l=d}if(o)return!0}return!1}function Dr(r,e){let{radius:t,center:n}=e,i=new jt(t,112,64),s=i.attributes.position,o=i.index.array,c=[],l=[],h=r.sections;for(let d=0;d<s.count;d++){let p=$n().fromBufferAttribute(s,d).add(n);p.inside=Cr(h,p),c.push(p)}let a=$n();function f(d,p){let A=$n(),m=0,u=1;for(let x=0;x<7;x++){let v=(m+u)*.5;A.lerpVectors(d,p,v),Cr(h,A)===d.inside?m=v:u=v}return A}for(let d=0;d<o.length;d+=3){let p=c[o[d]],A=c[o[d+2]],m=c[o[d+1]];if(!p.inside&&!A.inside&&!m.inside)continue;let u=[],x=m,v;for(let _ of[p,A,m])_.inside!==x.inside&&(v=f(x,_),u.push(v)),_.inside&&u.push(_),x=_;let g=_t(r.layout,a.copy(p).add(A).add(m).divideScalar(3));v&&l.push({point:v,zone:g}),r.poly(u,4535603,-1-g)}return i.dispose(),l}var{smoothstep:MA,clamp:wA}=Ae,rh=(r,e,t)=>new B(r,e,t);var SA=rh();var{clamp:DA,lerp:RA,smoothstep:IA}=Ae,Ve=(r,e,t)=>new B(r,e,t);var kA=new te,LA=Ve(),BA=Ve(),NA=Ve();var OA=Ve(),FA=Ve(),UA=Ve();var zA=1/1.55;var GA=Ve(),VA=Ve(),HA=Ve(),WA=Ve();var qA=Ve();var{clamp:ZA,smoothstep:JA}=Ae,Ft=(r,e,t)=>new B(r,e,t);var oh=176;var ah=Ft(),lh=Ft(),KA=Ft();var jA=Ft(),eg=Ft(),ch={bank:0,yaw:0,pitch:0,charge:0,turn:0,run:Ft()};var tg=new Float32Array(oh*3);var{clamp:pg}=Ae,Me=(r,e,t)=>new B(r,e,t);var mg=new te,Ag=Me(),gg=Me(),xg=Me(),vg=Me(),yg=Me(),_g=Me(),bg=Me(),Mg=Me(),wg=Me(),Sg=Me(),Tg=Me(),Eg=Me();var Pg=Me();var Cg=Me(),Dg=Me();var{clamp:Wg}=Ae,dt=(r,e,t)=>new B(r,e,t),qg=dt(),Xg=dt(),Yg=dt(),Qg=dt(),$g=dt();var Zg=dt(),Jg=dt(),Kg=dt();var V=(r,e,t)=>new B(r,e,t),{clamp:on,lerp:kr,smoothstep:ms}=Ae,Le=Math.PI*2;function mh(r){let e=2166136261;for(let t=0;t<r.length;t++)e=Math.imul(e^r.charCodeAt(t),16777619);return e>>>0}function ze(r){let e=mh(r),t=()=>{let n=e+=1831565813;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296};return t.pick=n=>n[Math.floor(t()*n.length)],t.range=(n,i)=>n+(i-n)*t(),t}var Sx=new xt(0,0,0,"YXZ"),Tx=V();var Ex=V(),Px=V(),Cx=V();var Dx=V(),Rx=V(),Ix=V();var Ah=[null,{W:.066,H:.05,nose:.5,beam:[[-.46,.8],[-.3,1],[-.02,.88],[.16,.5],[.5,.3]],high:[[-.46,.8],[-.2,1],[.1,.9],[.3,.66],[.5,.42]]},{W:.08,H:.058,nose:.515,beam:[[-.46,.85],[-.28,1.08],[-.05,.82],[.14,.6],[.24,.62],[.34,1.42],[.45,1.36],[.515,.94]],high:[[-.46,.84],[-.25,1.04],[.1,.8],[.24,.78],[.36,.86],[.515,.5]]},{W:.112,H:.08,nose:.35,beam:[[-.46,.82],[-.25,1.02],[.1,1.04],[.27,.86],[.35,.56]],high:[[-.46,.86],[-.2,1],[.12,.92],[.3,.66],[.35,.5]]},{W:.096,H:.062,nose:.5,beam:[[-.46,.96],[-.25,1.06],[.1,.92],[.36,.62],[.5,.36]],high:[[-.46,.9],[-.2,1],[.2,.92],[.4,.62],[.5,.4]]}];function Lr(r,e){let t=1;for(;t<r.length-1&&r[t][0]<e;)t++;let[n,i]=r[t-1],[s,o]=r[t];return kr(i,o,on((e-n)/(s-n),0,1))}function Br(r,e,t,n,i=!1){let s=r.box.bind(r),o=r.loft.bind(r),c=Ah[t],l=c.W*e.arm,h=c.H,a=e.color.clone().lerp(new J(1,.92,.79),.64).multiplyScalar(2.6),f=i?11844276:n.pick([8488325,5988968,6910071,7566186]),d=i?2062922:n.pick([7487539,10123342,6046261,4150627]),p=new J(.25,1,.5).multiplyScalar(2.4),A=y=>h*Lr(c.high,y),m=y=>l*Lr(c.beam,y),u=y=>{y(-1),y(1)},x=[-.458,-.3,-.05,.12,.25,.35,c.nose].filter((y,M,k)=>!M||y>k[M-1]&&y<=c.nose);o(x.map(y=>[y,0,0,A(y)*1.38,m(y)*1.6]),3159612,.48);let v=t>2?11:9,g=(c.nose-.004+.427)/v;for(let y=0;y<v;y++){let M=-.427+y*g,k=M+g-.006,L=(M+k)/2,N=y===3?d:n.pick([f,f,5988968,8488325]),H=(q,W)=>[q,-.002,0,A(q)*1.68*W,m(q)*1.81*W];o([H(M,.92),H(M+.007,1),H(L,1.012),H(k-.007,1),H(k,.896)],N,.63),u(q=>{let W=m(L)*.67*q;s(L,A(L)*.7,W,g*.6,.014,.015,3159612);for(let Z=0;Z<4;Z++)s(M+.018+Z*.013,A(M)*.78,W,.007,.012,.014,Z===1?5988968:1382686)})}u(y=>{for(let M=0;M<14;M++){let k=-.396+M*.052;if(k>c.nose-.05)break;let L=m(k)*y;if(s(k,-.004,L*.89,.05,A(k)*.32,.017,527376),s(k,.008,L*.946,.049,.003,.012,5988968),M%3&&s(k+.006,7e-4,L*.98,.026,.0018,.003,a),t>1)for(let N=0;N<4;N++)s(k-.021+N*.014,-.003,L*.99,.003,A(k)*.24,.004,N%2?5988968:3159612)}});let _=(y,M,k,L,N,H=f)=>{o([[y-N*.5,M,k,L*1.5,L*1.5],[y-N*.32,M,k,L*1.95,L*1.8],[y+N*.12,M,k,L*1.9,L*1.75],[y+N*.42,M,k,L*1.35,L*1.2],[y+N*.5,M,k,L*.8,L*.72]],H,.58);for(let q=0;q<4;q++)s(y-N*.3+q*N*.13,M,k,N*.045,L*2.05,L*1.9,q===2?d:3159612,.6);r.engine(y-N*.5-L*.75,M,k,L,e.color)};i?w():{1:D,2:I,3:z,4:E}[t]();function w(){u(y=>{for(let M of[-.17,-.055]){r.tube(M,.004,y*.094,.098,.074,f,14);for(let k of[-.036,.036])r.tube(M+k,.004,y*.094,.008,.079,d,14);r.tube(M,.004,y*.094,.006,.0785,p,14)}o([[-.42,.004,y*.04,.03,.05],[-.36,.008,y*.09,.03,.07],[-.24,.006,y*.09,.024,.05]],3159612,.5),_(-.33,.004,y*.1,.036,.17),o([[.1,.004,y*.05,.05,.05],[.17,.008,y*.12,.04,.04],[.215,.01,y*.142,.036,.034]],f,.5),r.tube(.215,.01,y*.142,.03,.05,d,12),o([[.22,.01,y*.142,.03,.026],[.36,.012,y*.138,.026,.022],[.45,.01,y*.112,.022,.02]],f,.5),o([[.25,.027,y*.142,.004,.008],[.4,.027,y*.132,.004,.008]],p,.5,4),r.tube(.45,.01,y*.112,.024,.036,d,12),o([[.455,.01,y*.11,.018,.018],[.5,.006,y*.084,.014,.012],[.515,.004,y*.07,.006,.006]],5988968,.5),s(.508,.005,y*.076,.008,.01,.012,p)});for(let y=0;y<4;y++)for(let M of[-1,1])s(.19+y*.044,.034,M*.022,.034,.006,.03,3159612,.4),o([[.177+y*.044,.043,M*.022,.006,.008],[.192+y*.044,.044,M*.022,.009,.02],[.207+y*.044,.043,M*.022,.004,.006]],y%2?f:d,.5,6);for(let y of[-1,1])s(-.1,y*.046,0,.1,.006,.026,p,.2),s(-.1,y*.046,0,.028,.006,.084,p,.2);r.engine(-.5,0,0,.056,e.color)}function D(){u(y=>{o([[-.4,.008,y*.05,.03,.05],[-.33,.012,y*.1,.026,.075],[-.2,.012,y*.1,.022,.06],[-.14,.006,y*.05,.02,.04]],3159612,.5),_(-.29,.012,y*.122,.034,.27),o([[.12,-.002,y*.026,.055,.034],[.34,.002,y*.028,.044,.024],[.5,.006,y*.031,.03,.017],[.525,.004,y*.031,.012,.01]],5988968,.46),s(.41,.006,y*.031,.05,.048,.026,d,.5),s(.3,-.02,y*.044,.16,.008,.006,3159612)}),o([[.1,0,0,.03,.022],[.44,.003,0,.014,.01]],a,.5,6),o([[-.34,-.05,0,.05,.03],[-.29,-.1,0,.075,.018],[-.255,-.142,0,.03,.012]],f,.5),o([[-.3,-.03,0,.07,.026],[-.2,-.05,0,.05,.02],[-.1,-.03,0,.03,.018]],5988968,.5),s(-.262,-.145,0,.075,.02,.028,3159612,.6),s(-.226,-.145,0,.004,.007,.018,a),r.engine(-.505,0,0,.052,e.color)}function I(){for(let y of[-1,1])u(M=>{o([[-.38,y*.012,M*.03,.03,.05],[-.3,y*.044,M*.085,.026,.06],[-.2,y*.044,M*.085,.02,.05],[-.12,y*.012,M*.04,.018,.03]],3159612,.5),_(-.3,y*.058,M*.106,.034,.25,y>0?f:5988968)});u(y=>{o([[.3,0,y*.1,.05,.03],[.35,0,y*.12,.074,.04],[.45,0,y*.118,.07,.038],[.505,0,y*.1,.04,.026]],f,.5);for(let M=0;M<3;M++)s(.355+M*.036,0,y*.122,.022,.082,.044,M===1?d:3159612,.55);s(.5,.014,y*.085,.014,.012,.036,a),s(.5,-.012,y*.085,.016,.01,.046,527376),o([[-.17,-.016,y*.07,.05,.05],[.1,-.02,y*.066,.04,.04],[.26,-.014,y*.05,.022,.02]],5988968,.63)}),s(.505,0,0,.022,.026,.09,1382686,.5);for(let y=0;y<4;y++)s(.516,0,-.03+y*.02,.006,.012,.008,y%3?a:10123342);r.engine(-.5,0,0,.056,e.color)}function z(){u(y=>{o([[.17,0,y*.07,.09,.07],[.3,0,y*.076,.106,.062],[.42,.002,y*.07,.082,.05],[.51,.004,y*.06,.046,.03],[.528,.004,y*.057,.018,.014]],f,.46);for(let M=0;M<4;M++)s(.255+M*.062,0,y*(.077-M*.002),.04,.115-M*.012,.07-M*.004,M===1?d:5988968,.5);o([[.24,0,y*.036,.05,.006],[.49,.002,y*.036,.028,.005]],a,.5,4),o([[-.27,0,y*.118,.03,.05],[.24,0,y*.11,.024,.04]],527376,.5);for(let M of[-1,1])for(let k=0;k<6;k++){let L=-.232+k*.084+(M>0?.02:0);o([[L-.038,M*.031,y*.118,.05,.044],[L-.03,M*.035,y*.13,.058,.05],[L+.032,M*.035,y*.13,.058,.05],[L+.038,M*.031,y*.118,.05,.044]],(k+(M>0))%5===2?d:n.pick([f,8488325,5988968]),.56),k%2&&s(L+.041,0,y*.142,.005,.012,.006,a)}_(-.37,0,y*.108,.05,.2),r.engine(-.49,-.05,y*.046,.042,e.color),r.engine(-.49,.05,y*.046,.042,e.color)}),r.tube(.38,0,0,.24,.024,1382686,8);for(let y=0;y<7;y++)r.tube(.285+y*.034,0,0,.011,.038,y%2?3159612:10123342,8);r.tube(.503,0,0,.008,.016,a,8)}function E(){u(N=>{for(let q of[-1,1])o([[-.33,q*.026,N*.148*.94,.026,.062],[-.26,q*.034,N*.148,.032,.084],[.3,q*.034,N*.148*.98,.032,.08],[.41,q*.026,N*.148*.86,.026,.056],[.46,q*.016,N*.148*.8,.014,.034]],q>0?f:5988968,.77);o([[-.3,0,N*.148*.9,.04,.044],[.38,0,N*.148*.86,.036,.036]],527376,.74);for(let q=0;q<15;q++){let W=-.27+q*.044,Z=N*(.148+.034-Math.max(0,W-.2)*.12);s(W,0,Z,.007,.066,.014,q%5?5988968:d),s(W+.018,.014,Z*.985,.014,.0018,.003,q%3?a:10123342),s(W+.018,-.014,Z*.985,.02,.002,.003,3159612)}for(let q=0;q<5;q++)o([[-.24+q*.13,0,N*.07,.034,.05],[-.2+q*.13,0,N*.112,.026,.05]],3159612,.5);s(.462,0,N*.148*.8,.006,.012,.026,a),_(-.375,0,N*.142,.045,.17),r.engine(-.495,-.018,N*.052,.05,e.color)});let y=.052,M=.0585,k=.0755,L=.079;s(-.0025,M-.006,y,L*5+.01,.012,.088,3159612);for(let N=0;N<=5;N++)s(-.2+N*L,(M+k)/2,y,.011,k-M,.088,N%5?5988968:f,.3);for(let N=0;N<5;N++){let H=-.1605+N*L,q=!N||N===4;if(u(W=>{let Z=y+W*.039;s(H,(M+k)/2-.001,Z,L-.009,k-M-.002,.01,f,.3),q?s(H,k-.004,y+W*.0172,L-.014,.005,.0325,N?5988968:d):s(H,M+.011,Z-W*.0056,L-.02,.0026,.0016,a)}),!q){u(W=>s(H+W*(L/2-.0062),M+.011,y,.0016,.0026,.05,a)),s(H,M+5e-4,y,L-.014,.001,.066,527376);for(let W=0;W<6;W++){let Z=H+(W%2?.0165:-.0165),$=y+(Math.floor(W/2)-1)*.021;s(Z,M+.002,$,.011,.003,.004,3159612),(W*5+N*3)%7!==3&&(o([[Z-.009,M+.0055,$,.003,.004],[Z+.001,M+.006,$,.0038,.0044],[Z+.011,M+.0055,$,8e-4,.001]],W%3?10987682:d,.6,6),o([[Z-.0085,M+.0053,$,.001,.0165],[Z+.003,M+.0053,$,.001,.003]],5988968,.5,4))}}}s(.275,.047,y,.16,.013,.06,3159612,.4);for(let N=0;N<5;N++)s(.217+N*.027,.052,y,.016,.008,.064,N===2?d:N%2?5988968:f,.4);for(let N of[.031,.071]){r.tube(.415,.038,N,.15,.028,5988968,10);for(let H=0;H<4;H++)r.tube(.356+H*.04,.038,N,.012,.034,H===3?d:3159612,10);r.tube(.4915,.038,N,.003,.025,a,10),r.tube(.4935,.038,N,.003,.019,527376,10)}s(.42,.028,y-.012,.12,.012,.05,3159612,.5),s(.507,-.004,0,.012,.03,.05,527376,.5)}let b=t===4?-.19:-.236,S=t===4?-.046:0,R=A(b)*.8,O=(y,M,k,L,N,H,q)=>s(y,M,k,L,N,H,q,.72),P=(y,M,k,L)=>{s(y,L+k/2,M,.0026,k,.0019,3159612),s(y,L+k,M,.003,.0016,.011,5988968),s(y,L+k*.7,M,.0024,.0014,.017,5988968)};if(t===3)O(b,R+.012,0,.2,.03,.1,f),O(b-.01,R+.034,0,.15,.018,.084,8488325),u(y=>{o([[b-.062,R+.07,y*.03,.075,.024],[b+.03,R+.064,y*.03,.062,.026],[b+.058,R+.05,y*.03,.03,.02]],y>0?f:5988968,.6);for(let M=0;M<3;M++)s(b-.004,R+.058+M*.016,y*.0435,.07-M*.012,.0026,.003,a);P(b-.05,y*.03,.05,R+.105),P(b-.03,y*.034,.03,R+.1)}),s(b+.012,R+.074,0,.036,.013,.044,10987682,.6),s(b+.031,R+.074,0,.003,.005,.038,a);else if(t===4){for(let y=0;y<5;y++){let M=R+.018*y;O(b-y*.007,M,S,.17-y*.022,.022,.056-y*.006,y===3?1382686:y===4?10987682:f),y===3&&O(b-.02,M,S,.1,.0028,.043,a)}o([[b+.02,R+.09,S,.02,.02],[b+.034,R+.104,S,.024,.03],[b+.05,R+.1,S,.012,.024]],5988968,.6),s(b-.03,R+.104,S,.006,.03,.05,3159612),P(b-.05,S,.06,R+.085),P(b-.02,S+.012,.04,R+.085)}else{let y=t===1?3:4;for(let M=0;M<y;M++){let k=R+.016*M;O(b-M*.012,k,0,.17-M*.032,.02,.076-M*.012,M===y-1?10987682:M===y-2?1382686:f),M===y-2&&O(b-M*.012+.001,k,0,.1,.0026,.054,a)}P(b-.05,.012,.045,R+.03),P(b-.036,-.014,.03,R+.04),t===2&&u(M=>{o([[b+.03,R+.016,M*.05,.03,.012],[b+.07,R+.014,M*.046,.03,.01]],3159612,.6),s(b+.05,R+.017,M*.054,.032,.02,.003,d)})}let T=t===1?26:t===2?58:t===3?124:170;for(let y=0;y<T;y++){let M=n.range(-.42,c.nose-.12),k=n.range(-.57,.57)*m(M),L=A(M)*.79,N=n.range(.006,.055),H=n.range(.006,.019),q=n.range(.006,.019);t===4&&k>.008&&M>-.2||(s(M,L,k,N,q,H,n.pick([1382686,3159612,5988968,f])),y%3===0&&s(M,L+q*.5,k,N*.79,.0035,H*.46,y%6?8488325:527376),y%5===0&&s(M,-L,k,N,.016,H,5988968))}for(let y=0;y<(t>2?7:4);y++){let M=n.range(-.32,.1),k=n.range(.08,.22),L=n.range(-.5,.5)*m(M+k/2);if(!(t===4&&L>.008))for(let N of[-1,1])s(M+k/2,N*A(M+k/2)*.86,L,k,.005,.0045,y%3?3159612:10123342)}for(let y of[1,-1]){let M=t===4?.135:t===3?.128:.103,k=t===3?.107:t===4?.098:.085;u(N=>{let H=M*N;s(.017,y*(k-.055),H*.72,.087,.031,M*.95,3159612,.6),s(.017,y*(k-.045),H,.077,.055,.07,f,.47),s(.017,y*(k-.023),H,.067,.012,.063,1382686,.39),r.mounts.push([.017,y*k,H])});let L=A(.29)*.96+.031;s(.283,y*(L-.042),0,.113,.052,.082,3159612,.48),s(.283,y*(L-.026),0,.079,.019,.071,f,.55),r.mounts.push([.283,y*L,0])}let C=new J(16752453).multiplyScalar(2.4),F=t===3?.176:t===4?.19:.092,Y=t===3?.061:t===4?.052:.024;r.ramp=[.194,Y+.014,F],u(y=>{let M=y*F;s(.155,Y,M*.62,.068,.024,Math.abs(M)*.85,3159612,.5),s(.155,Y+.006,M,.074,.026,.028,3159612,.5),s(.166,Y+.014,M,.054,.016,.024,d,.55);for(let k=0;k<3;k++)s(.194,Y+.014,M+y*(k-1)*.0065,.006,.008,.0045,C)})}var{sin:Xe,PI:Ye,sqrt:ln,min:ut,max:Nr}=Math,gh=[null,r=>({x:-.5+.88*r,z:.014+.27*(1-r)**1.2,y:-.09*(1-r)**1.2,h:.12+1.05*Xe(Ye*r**1.4),w:.018+.1*Xe(Ye*r**1.4),bank:.22}),r=>({x:-.05+.5*r,z:.012+.262*ln(1-r*r*.995),y:.03*(1-r)**2,h:.16+.82*r**.7*ln(1-r**9),w:.022+.088*r**.8*ln(1-r**9),bank:.12*(1-r)}),r=>{let e=ut(1,r/.34),t=Nr(0,r-.4)/.6;return{x:-.47+.97*r,z:.05+.21*Xe(e*Ye/2)-.17*t**1.5,y:-.012+.03*r*r,h:(.2+1.15*Xe(Ye*ut(1,.16+r*.8))**.9)*ln(1-r**10),w:(.03+.088*Xe(Ye*ut(1,.1+r*.86)))*ln(1-r**12),bank:.42-.3*r}},r=>({x:-.48+.985*r,z:.012+.282*Xe(Ye*r)**.62,y:.012*Xe(Ye*2*r),h:.2+1.2*Xe(Ye*r)**.7,w:.024+.062*Xe(Ye*r)**.8,bank:.34*Xe(Ye*r)})];function Or(r,e,t,n){let i=r.loft.bind(r),s=n.pick([8742992,6705476,6444107,7493965]),o=n.pick([11179904,9864825,11116944]),c=3418920,l=1644827,h=[0,.15,.2,.262,.315][t]*e.arm,a=[0,.05,.058,.081,.066][t],f=ut(1.16,e.fin),d=e.color.clone().multiplyScalar(2.79),p=m=>.014-.028*Math.cos(5*m),A=(m,u)=>[m,p(m),0,u*a*1.54,u*a*1.17];i([A(-.445,.1),A(-.35,.76),A(-.21,1.09),A(-.08,1.12),A(.09,.76),A(.28,.54),A(.42,.01)],l,.49,12);for(let m=0;m<18;m++){let u=-.362+m*.038,x=1.21-.9*Math.abs(u+.118)*1.64;i([A(u,x*.91),A(u+.008,x),A(u+.02,x*.95)],m%5===0?10123342:s,.52,10)}for(let m of[-1,1]){let u=ut(n.range(.98,1.02)*e.arm,(.337-.045*ut(1.12,e.sweep))/[1,.284,.274,.26,.294][t]),x=(E,b=1,S=0)=>{let R=gh[t](ut(1,Nr(0,E)));return[R.x,R.y*f+S,m*R.z*u,a*R.h*b*1.12,R.w*b*ut(1.12,e.sweep),m*R.bank]},v=(E,b,S,R,O,P=0)=>{let T=[];for(let C=0;C<=R;C++)T.push(x(E+(b-E)*C/R,S*(C===0||C===R?.93:1),P));i(T,O,.47,10)};v(0,1,.78,24,c);let g=[0,6,6,8,11][t];for(let E=0;E<g;E++)if(v(E/g+.002,(E+1)/g-.004,1.06,4,E%4===0?s:o),v(E/g+.004,E/g+.012,1.09,2,E%3===1?10123342:c),E>0&&E<g-1){let b=x((E+.15)/g);for(let S=0;S<3;S++){let R=x((E+.14+.12*S)/g,.067,b[3]*.4),O=x((E+.22+.12*S)/g,.035,b[3]*.46);R[2]+=.34*b[4]*m,O[2]+=.34*b[4]*m,i([R,O],S===0&&E%3===0?d:l,.55,6)}}if(t===2)r.engine(-.47,.004,m*.062,.05,e.color,!0),i([[-.44,.004,m*.06,.03,.03],[-.33,.004,m*.05,.05,.05],[-.16,0,m*.03,.02,.03]],s,.5,10);else{let E=x(t===1?.07:.16);r.engine(E[0]-.035,E[1]-.006,E[2]*(t===1?1:.86),t===1?.036:.044,e.color,!0)}let _=x(.62),w=e.color.clone().lerp(new J(12092671),.55).multiplyScalar(2.4),D=_[1]+_[3]*.24,I=_[2];m>0&&(r.ramp=[_[0]+.042,D+.006,Math.abs(I)]),i([[_[0]-.042,D-.006,I,.024,.032],[_[0]+.005,D+.006,I,.03,.038],[_[0]+.042,D+.005,I,.014,.022]],10123342,.48,8),r.box(_[0],_[1]+_[3]*.06,I,.056,Math.max(.024,_[3]*.55),.024,c,.5),r.box(_[0]+.036,D+.006,I,.014,.009,.016,w,.5);let z=(E,b,S)=>i([[E-.2,.001,m*.025,.055,.061],[E-.16,.017,m*b*.39,.05,b*.72],[E-.062,.01,m*b*.7,.041,b*.75],[E,.008,m*b*.76,.016,.04]],S,.52,10);if(t===1)z(-.07,.15,s);else if(t===2)z(-.02,.2,s),z(.29,.19,3159612);else for(let E=0;E<(t===4?3:2);E++)z((t===4?-.13:-.14)+E*.12,.262*u,E?3159612:s);if(t===2)for(let E of[1,-1])i([[-.5,E*.15*f,m*.03,.006,.004],[-.42,E*.105*f,m*.034,.075,.01],[-.33,E*.045,m*.03,.06,.02],[-.24,E*.02,m*.02,.02,.02]],E>0?o:s,.45,8);if(t===3){for(let E=0;E<4;E++){let b=x(.3+E*.115),S=x(.37+E*.115),R=x(.425+E*.115);i([[b[0],b[1]+b[3]*.36,b[2],.02,.02],[S[0],S[1]+S[3]*.52,S[2]*1.015,.05-.006*E,.016],[R[0],R[1]+R[3]*.44,R[2],.014,.008]],E%2?s:o,.45,8)}for(let E=0;E<3;E++){let b=x(.7+E*.085),S=.052-.008*E;i([[b[0]-.03,b[1],b[2]*.93,.03,.05],[b[0],b[1],b[2]*.93-m*S*.55,.024,.045],[b[0]+.045,b[1],b[2]*.93-m*S*1.35,.004,.006]],E%2?10123342:s,.5,8)}}if(t===3){let E=(S,R=1)=>{let O=-.2-.27*S,P=.62+.5*S,T=.03+.145*Math.sin(S*1.7);return[O,.03+T*Math.sin(P+.35)*f,m*T*Math.cos(P)*1.25,(.075-.066*S)*R,(.034-.028*S)*R,m*(.5+.25*S)]},b=(S,R,O,P)=>i(Array.from({length:6},(T,C)=>E(S+(R-S)*C/5,O)),P,.45,10);b(0,1,.8,c);for(let S=0;S<5;S++)b(S/5+.01,(S+1)/5-.015,1.07,S%3?o:s),S&&b(S/5-.006,S/5+.004,1.1,10123342);i([[-.235,.06,m*.036,.022,.02],[-.12,.05,m*.04,.034,.026],[-.02,.03,m*.03,.012,.014]],10123342,.5,8)}if(t===4){let E=.22*f;for(let b=0;b<3;b++){let S=-.362+.071*b,R=E*(1-b*.17),O=m*(.041+.014*b);i([[S-.028,R,O+.046*m,.005,.005],[S+.024,R*.77,O+.041*m,.061,.014],[S+.08,R*.45,O+.026*m,.09,.028],[S+.142,.019,O,.064,.051],[S+.21,.007,O,.016,.022]],b===1?c:o,.42,8),i([[S-.029,R,O+.047*m,.003,.003],[S+.022,R*.86,O+.042*m,.014,.017],[S+.123,.035,O,.022,.023]],s,.43,6)}for(let b=0;b<5;b++){let S=x(.36+b*.085),R=S[2]*.6;i([[S[0]-.03,S[1]-.004,R,.014,.02],[S[0],S[1]-.006,R,.034,.046],[S[0]+.034,S[1]-.004,R,.012,.016]],b%2?s:c,.5,10),r.box(S[0]+.002,S[1]-.024,R,.026,.003,.02,d,.6),i([[S[0]-.006,S[1],R,.008,.012],[S[0]+.004,S[1]+.004,S[2]*.9,.012,.018]],c,.5,6)}}if(t>=2){let E=(b,S,R)=>{let O=x(b),P=O[5],T=S*O[3],C=R*O[4]*m;return O[1]+=T*Math.cos(P)-C*Math.sin(P),O[2]+=C*Math.cos(P)+T*Math.sin(P),O[3]=.0068,O[4]=.0048,O};for(let b=0;b<20;b++){let S=(t===2?.3:.2)+b*.027,R=E(S,.23,.47),O=E(S+.026,.23,.47);i([R,O],l,.52,4);for(let P=0;P<3;P++){let T=E(S+P*.006+.003,.23,.489),C=E(S+P*.006+.006,.23,.489);T[3]=C[3]=.0016,i([T,C],(b+P)%4?d:10123342,.58,4)}}for(let b=0;b<13;b++){let S=.22+b*.035,R=E(S,.495,.14),O=E(S+.023,.495,.14);R[4]=O[4]=.015,i([R,O],b%4?3159612:10123342,.45,4)}}}t===1&&(i([[-.42,.15*f,0,.006,.005],[-.35,.115*f,0,.07,.012],[-.26,.066,0,.09,.022],[-.15,.02,0,.05,.03]],o,.45,8),i([[-.415,.152*f,0,.004,.004],[-.33,.128*f,0,.012,.015],[-.2,.066,0,.012,.02]],10123342,.5,6),i([[-.3,-.05,0,.05,.03],[-.24,-.085,0,.036,.016],[-.14,-.1,0,.008,.005]],s,.5,8)),r.engine(-.428,0,0,a*.88,e.color,!0);for(let m of[1,-1]){for(let u of[1,-1]){let x=u*Math.max(.108,h*.73),v=a*1.41+.021;i([[-.074,-.005,x*.84,.055,.058],[-.011,m*(v*.39),x,.101,.082],[.057,m*(v*.47),x,.095,.064],[.149,-.033,x*.82,.023,.039]],s,.47,10),r.box(.019,m*(v-.03),x,.071,.036,.059,3159612,.49),r.mounts.push([.019,m*v,x])}i([[.186,.002,0,.026,.13],[.274,m*.016,0,.076,.124],[.34,.005,0,.024,.092]],c,.41,10),r.mounts.push([.268,m*.071,0])}}function As(r,e,t){let n=r.loft.bind(r),i=t.pick([3486790,2897476,3354698]),s=t.pick([6118008,5269112,5921908]),o=1447197,c=t.pick([10130616,8824490]),l=e.color.clone().multiplyScalar(1.9),h=e.color.clone().lerp(new J(.02,.02,.05),.55);function a(p,A,m,u,x,v,{belly:g=.38,lift:_=0,sweep:w=0,bank:D=0,mat:I=i,sides:z=6,tip:E=.05}={}){let b=A-p,S=(P,T,C=0)=>[p+b*P,m+_*P+C*x*.06,u+w*P,x*T,v*T*(1+.1*C),D],R=t.range(-1,1);n([S(0,E),S(g*.42,.72,R),S(g,1,-R*.6),S(g+(1-g)*.55,.7,R*.5),S(1,E*.6)],I,.55,z);let O=(P,T,C)=>n([S(P,C*.86),S((P+T)/2,C),S(T,C*.84)],t()<.5?s:i,.5,z);b>.12&&(O(g-.17,g-.03,1.045),O(g+.02,g+.2,.965),n([[p+b*(g-.2),m+_*g,u+w*g,x*1.03,v*.1,D],[p+b*(g+.3),m+_*(g+.3),u+w*(g+.3),x*.86,v*.07,D]],c,.5,4))}let f=(p,A,m,u,x,v,g=l)=>n([[p,m,u,x*.2,v*.2],[p+(A-p)*.35,m,u,x,v],[A,m,u,x*.15,v*.15]],g,.5,6);function d(p,A,m,u){for(let x=0;x<5;x++){let v=(x+.5)*Le/5;n([[p-u*.7,A+Math.cos(v)*u*.72,m+Math.sin(v)*u*.72,u*.2,u*.2],[p+u*.3,A+Math.cos(v)*u*.66,m+Math.sin(v)*u*.66,u*.42,u*.42],[p+u*1.7,A+Math.cos(v)*u*.4,m+Math.sin(v)*u*.4,u*.16,u*.16]],x%2?i:o,.5,5)}r.engine(p+u*.3,A,m,u*.8,e.color,!0)}return{slate:i,pale:s,deep:o,vein:c,light:l,dim:h,stone:a,seam:f,drive:d}}function Fr(r,e,t,n){let i=r.loft.bind(r),s=r.box.bind(r),o=g=>{g(-1),g(1)},{slate:c,pale:l,deep:h,light:a,dim:f,stone:d,seam:p,drive:A}=As(r,e,n);if(t===1)d(-.47,.5,.034,0,.075,.082,{belly:.34,lift:-.02}),d(-.4,.53,-.036,0,.066,.07,{belly:.42,lift:.022,mat:l}),p(-.4,.47,0,0,.02,.05),o(g=>{d(-.36,.12,0,g*.105,.05,.034,{belly:.45,mat:h,sweep:-g*.03}),d(-.5,-.2,g*.02,g*.062,.036,.028,{belly:.5}),p(-.3,.02,0,g*.076,.008,.026,f)}),A(-.45,0,0,.05);else if(t===2){o(g=>{let _=g>0?1:.86;d(-.46,.52*_,.012,g*.086,.17,.064,{belly:.36,sweep:-g*.028,lift:-.01,mat:g>0?c:l}),d(-.3,.34*_,-.074,g*.066,.052,.04,{belly:.4,mat:h,sweep:-g*.014}),d(-.42,.02,.092,g*.07,.05,.03,{belly:.5,lift:.012,mat:l}),p(-.34,.4*_,.012,g*.05,.05,.01),A(-.44,.01,g*.086,.042)});for(let g=0;g<3;g++){let _=-.24+g*.13;i([[_-.04,0,0,.03,.09],[_,.004,0,.062,.13],[_+.045,0,0,.024,.08]],g===1?c:h,.5,6)}p(-.36,.3,.002,0,.034,.034)}else if(t===3){d(-.45,.36,.098,0,.092,.062,{belly:.35,lift:-.032,mat:l}),o(g=>{d(-.48,.525,-.026,g*.118,.074,.086,{belly:.36,sweep:-g*.055,lift:.026,bank:g*.35}),d(-.28,.36,-.066,g*.062,.036,.05,{belly:.42,mat:h,sweep:-g*.02}),p(-.4,.43,-.01,g*.076,.014,.02),A(-.46,-.024,g*.114,.052)}),p(-.42,.33,.012,0,.03,.034);for(let g=0;g<8;g++){let _=-.35+g*.085,w=1-.075*Math.abs(g-2.5);i([[_-.016,.012,0,.03*w,.036*w],[_,.014,0,.062*w,.07*w],[_+.022,.012,0,.026*w,.03*w]],g%3?h:c,.5,6)}for(let g=0;g<9;g++){let _=(g+.5)*Le/9,w=.014+Math.cos(_)*.128,D=Math.sin(_)*.178;if(Math.abs(_-Math.PI)<.5)continue;let I=.15+.07*Math.cos(_*2+e.arm*9);d(-.25-I*.5,-.25+I*.7,w,D,.042,.026,{belly:.42,mat:g%3?c:l,bank:-_}),i([[-.262,w*.84,D*.84,.008,.008],[-.236,w*.84,D*.84,.008,.008]],a,.5,5)}A(-.43,.09,0,.044)}else{d(-.47,.53,0,0,.108,.082,{belly:.32,mat:l}),d(-.38,.2,.088,0,.07,.034,{belly:.36,lift:-.018}),d(-.33,.26,-.082,0,.062,.034,{belly:.4,lift:.016,mat:h}),o(g=>{d(-.45,.42,0,g*.098,.054,.052,{belly:.38,sweep:-g*.03}),p(-.4,.44,0,g*.06,.022,.016),A(-.44,0,g*.096,.05);for(let _=0;_<4;_++)s(-.13+_*.045,0,g*.252,.03,.052,.004,_%2?f:a,.5)});for(let g=0;g<14;g++){let _=(g+.5)*Le/14,w=Math.cos(_)*.158,D=Math.sin(_)*.262;if(Math.abs(w)<.024)continue;let I=.23+.09*Math.sin(g*2.4+e.arm*7);d(-.07-I*.55,-.07+I*.6,w,D,.05,.03,{belly:.4,mat:[c,l,c,h][g%4],bank:-_}),g%2&&p(-.07-I*.3,-.07+I*.34,w*.87,D*.87,.007,.007)}o(g=>{for(let _ of[-.17,-.02])i([[_-.02,0,g*.12,.012,.04],[_,0,g*.18,.016,.07],[_+.02,0,g*.236,.01,.03]],h,.5,6)}),A(-.45,.012,0,.054)}let m=[0,.118,.128,.19,.14][t],u=[0,.096,.13,.13,.15][t];for(let g of[1,-1]){o(w=>{i([[-.09,g*u*.3,w*m*.9,.02,.02],[-.02,g*u*.52,w*m,u*.62,.05],[.05,g*u*.52,w*m,u*.6,.048],[.12,g*u*.32,w*m*.92,.016,.016]],c,.5,6),i([[-.026,g*(u-.03),w*m,.03,.05],[.06,g*(u-.03),w*m,.03,.05]],l,.55),s(.018,g*(u-.047),w*m,.07,.004,.052,f,.5),r.mounts.push([.019,g*u,w*m])});let _=[0,.066,.094,.112,.1][t];i([[.2,g*(_-.045),0,.02,.03],[.25,g*(_-.032),0,.042,.06],[.31,g*(_-.032),0,.04,.056],[.37,g*(_-.05),0,.014,.02]],l,.5,6),t===2&&i([[.18,g*.01,0,.05,.1],[.27,g*.04,0,.09,.05],[.36,g*.01,0,.04,.08]],h,.5,6),r.mounts.push([.275,g*_,0])}let x=[0,.1,.13,.15,.13][t],v=[0,.03,.05,.03,.03][t];r.ramp=[.2,v+.008,x],o(g=>{i([[.1,v,g*x,.014,.014],[.15,v+.006,g*x,.032,.034],[.2,v+.006,g*x,.014,.018]],h,.5,6),s(.196,v+.007,g*x,.008,.008,.012,a,.5)})}var cn=.158;function Ur(r,e,t){let n=r.box.bind(r),i=r.loft.bind(r),s=u=>{u(-1),u(1)},o=e.color.clone().lerp(new J(1,.92,.79),.5).multiplyScalar(2.6),c=new J(1,.56,.2).multiplyScalar(2.7),l=new J(1,.5,.17).multiplyScalar(1.15),h=t.pick([8488325,5988968,6910071]),a=t.pick([7487539,10123342,6046261,4150627]),f=(u,x,v,g,_=0)=>{if(_){i([[u-.0035,x,v,.0055,.007],[u+.0035,x,v,.0055,.007]],g,.6,6),n(u,x,v+_*.009,.003,.003,.012,g),n(u,x,v-_*.005,.019,.0016,.006,5988968);return}i([[u-.011,x,v,.0045,.006],[u+.002,x+5e-4,v,.0058,.0066],[u+.014,x,v,.0012,.0016]],g,.6,6),i([[u-.0105,x-4e-4,v,.0015,.024],[u+.004,x-4e-4,v,.0015,.005]],5988968,.5,4)};i([[-.452,0,0,.066,.13],[-.4,0,0,.088,.17],[0,0,0,.088,.17]],3159612,.6);for(let u=0;u<8;u++){let x=-.437+u*.0545,v=x+.049,g=u?1:.86;i([[x,0,0,.092*g,.176*g],[x+.007,0,0,.101*g,.186*g],[v-.007,0,0,.101,.186],[v,0,0,.092,.176]],u===2?a:t.pick([h,h,5988968,8488325]),.64)}s(u=>{n(.012,0,u*.082,.03,.1,.022,h,.4),n(.022,0,u*.0685,.012,.07,.004,c),n(.012,u*.047,0,.03,.014,.184,h,.4),n(.02,u*.0385,0,.014,.0035,.132,c)}),n(.0045,0,0,.008,.078,.142,527376),i([[0,-.04,0,.014,.17],[.15,-.04,0,.014,.17],[.2,-.038,0,.01,.12]],3159612,.5),n(.09,-.0315,0,.17,.003,.15,527376),s(u=>{for(let x=0;x<5;x++)n(.032+x*.032,-.029,u*.07,.022,.003,.005,c);n(.09,-.034,u*.079,.18,.012,.008,5988968);for(let x=0;x<3;x++)n(.045+x*.044,-.0285,u*.034,.026,.004,.007,3159612),(x+(u>0))%4&&f(.045+x*.044,-.0225,u*.034,x%2?10987682:a)}),s(u=>{let x=u*cn;for(let v of[-1,1]){i([[-.4,v*.029,x,.026,.11],[-.35,v*.039,x,.026,.146],[.4,v*.039,x,.026,.146],[.44,v*.034,x,.018,.136]],v>0?h:5988968,.72);for(let g=0;g<6;g++){let _=-.292+g*.128;i([[_-.061,v*.0535,x,.01,.128],[_-.055,v*.055,x,.015,.136],[_+.055,v*.055,x,.015,.136],[_+.061,v*.0535,x,.01,.128]],g===(u>0?5:1)?a:t.pick([8488325,5988968,h,10987682]),.7)}}i([[-.36,.049,u*.233,.011,.016],[.42,.049,u*.233,.011,.016],[.444,.045,u*.224,.008,.01]],10987682,.5);for(let v=0;v<17;v++)n(-.335+v*.045,.0495,u*.2414,.03,.0042,.003,o);n(.02,0,u*.146,.8,.058,.09,527376),i([[-.36,0,u*.092,.062,.018],[.425,0,u*.092,.062,.018]],h,.4);for(let v=0;v<10;v++)n(.045+v*.04,.0505,u*.0855,.03,.006,.006,c);for(let v=0;v<8;v++)n(.215+v*.026,-.012,u*.0822,.012,.02,.003,v%2?o:527376);for(let v=0;v<8;v++){let g=-.29+v*.084;n(g+.042,0,u*.213,.011,.062,.044,v%3===1?a:5988968,.4),n(g,.0195,u*.1925,.062,.006,.005,c),n(g,-.002,u*.1918,.064,.038,.002,l),n(g,-.0235,u*.213,.066,.004,.038,3159612),n(g,-.0225,u*.2335,.05,.0035,.002,c),n(g,-.0212,u*.212,.052,.001,.024,l),(v*3+(u>0?1:0))%4!==2&&f(g,-.0155,u*.212,v%2?10987682:a,u)}n(-.34,0,u*.205,.03,.062,.056,h,.4),n(.4245,0,x,.02,.05,.112,527376),n(.4352,0,x,.002,.03,.098,l);for(let v of[-1,1])n(.438,v*.0195,x,.005,.004,.104,c),n(.434,0,x+v*.0625,.02,.056,.013,a,.5);for(let v of u>0?[-.055,.305]:[-.2,-.055,.305]){n(v,.063,x,.088,.003,.092,527376),n(v,.0645,x,.074,.004,.078,u*v>0?a:5988968,.2);for(let g of[-1,1])n(v,.0647,x+g*.0425,.078,.0024,.0035,c),n(v+g*.0405,.0647,x,.0035,.0024,.08,c);n(v,.067,x,.074,.0015,.004,3159612)}i([[-.455,0,x,.074,.078],[-.43,0,x,.1,.108],[-.33,0,x,.104,.116],[-.29,0,x,.07,.09]],h,.58);for(let v=0;v<4;v++)n(-.427+v*.028,0,x,.011,.11,.12,v===2?a:3159612,.6);r.engine(-.515,0,x,.084,e.color);for(let v=0;v<4;v++)i([[-.34+v*.1,0,u*.07,.05,.06],[-.3+v*.1,0,u*.1,.044,.06]],3159612,.5)}),n(-.453,0,0,.012,.046,.1,527376),n(-.459,-.0225,0,.006,.003,.09,c),n(-.459,.0225,0,.006,.003,.09,c);let d=-.215,p=cn+.024,A=.072;for(let u=0;u<5;u++){let x=A+.019*u;n(d-u*.006,x,p,.15-u*.02,.022,.05-u*.005,u===3?1382686:u===4?10987682:h,.72),u===3&&n(d-.018,x,p,.092,.003,.0385,o)}i([[d+.012,A+.094,p,.02,.02],[d+.026,A+.108,p,.024,.034],[d+.042,A+.104,p,.012,.026]],5988968,.6);for(let[u,x]of[[-.05,.021],[-.028,.013]])n(d+u,A+.086+x/2,p,.0028,x,.002,3159612),n(d+u,A+.086+x*.8,p,.0028,.0016,.016,5988968);for(let u=0;u<120;u++){let x=u%3===0,v=x?t.range(-.4,-.03):t.range(-.32,.36),g=x?t.range(-.07,.07):(t()<.5?-1:1)*t.range(.105,.205),_=x?.051:.0635;if(!x&&(g>.13&&Math.abs(v-d)<.1||[-.055,.305,g<0?-.2:9].some(z=>Math.abs(v-z)<.072)))continue;let w=t.range(.008,.05),D=t.range(.006,.02),I=t.range(.004,.009);for(let z of u%2?[-1,1]:[1])n(v,z*_,g,w,I,D,t.pick([1382686,3159612,5988968,h]));u%4===0&&n(v,_+I*.5,g,w*.7,.002,D*.5,u%8?8488325:527376)}for(let u of[1,-1])s(x=>{n(.13,u*.07,x*cn,.08,.022,.078,h,.5),n(.13,u*.081,x*cn,.068,.012,.066,1382686,.4),r.mounts.push([.13,u*.1,x*cn])}),n(-.11,u*.063,0,.084,.034,.08,h,.5),n(-.11,u*.081,0,.068,.012,.066,1382686,.4),r.mounts.push([-.11,u*.1,0]);let m=new J(16752453).multiplyScalar(2.4);r.ramp=[.402,-.004,.24],s(u=>{n(.366,-.004,u*.219,.066,.04,.036,a,.5);for(let x=0;x<3;x++)n(.3995,-.004+(x-1)*.0115,u*.222,.004,.007,.012,m)}),r.prow=[.462,0,0]}var xh=[[13802028,13802028,12170402,5075856,11033144],[10768431,12884565,7162428,12298378,5858670],[8351664,13152644,4935800,12159562,11117501]],zr=(r,e,t)=>[vh,yh,_h][e.family](r,e,t,xh[e.family]),Zn=5,it=.116,Ut=-.222;function vh(r,e,t,n){let i=r.box.bind(r),s=r.loft.bind(r),o=v=>{v(-1),v(1)},c=e.color.clone().lerp(new J(1,.92,.79),.6).multiplyScalar(2.6),l=new J(1,.72,.34).multiplyScalar(2.4),h=8488325,a=n[0],f=t.pick(["cccct","cctcc","ctccg","gcctc","ccgcc","tcccg","cgctc","tcctc","ccggc","gccct"]),d=Math.floor(t()*n.length),p=Math.floor(t()*11),A=t()<.5?5:11,m=1+Math.floor(t()*3);r.cargo=[Ut-it*.62,Ut+it*(Zn-.38)],i(.06,0,0,.72,.05,.034,3159612);for(let v of[-1,1]){i(.06,v*.028,0,.7,.008,.022,5988968);for(let g=0;g<14;g++)i(-.25+g*.045,v*.0335,0,.016,.003,.006,g%2?c:527376)}for(let v=0;v<=Zn;v++){let g=Ut-it/2+v*it;i(g,0,0,.012,.022,.3,5988968),o(_=>{i(g,0,_*.083,.012,.116,.007,v%5?3159612:a),i(g,0,_*.15,.016,.128,.008,v%5?5988968:a),i(g,.064,_*.15,.008,.004,.008,l),i(g,-.064,_*.15,.008,.004,.008,l)});for(let _ of[-1,1])i(g,_*.0585,0,.009,.007,.3,v%5?3159612:a)}for(let v=0;v<Zn;v++)f[v]==="g"&&o(g=>{let _=Ut+v*it,w=g*.0835,D=g>0?n[2]:10987682;s([[-1,.2],[-.9,.5],[-.66,.8],[-.3,.97],[0,1],[.3,.97],[.66,.8],[.9,.5],[1,.2]].map(([z,E])=>[_+z*.0515,0,w,.118*E,.118*E]),D,0,16);for(let z of[-.026,.026])r.tube(_+z,0,w,.007,.106,a,16);r.tube(_,0,w,.006,.1205,5988968,16),i(_,0,g*.1435,.02,.022,.006,10123342);for(let z of[-1,1])i(_,z*.06,w,.022,.006,.022,10123342),i(_,z*.0625,w,.008,.003,.008,l)});for(let v=0;v<Zn;v++)for(let g of[-1,1])for(let _=0;_<4;_++){let w=Ut+v*it,D=[-.1165,-.0505,.0505,.1165][_],I=g*.0375,z=f[v]==="t";if(f[v]==="g"||(i(w,g*.0085,D,it-.01,.006,.05,3159612),!z&&(v*7+_*3+(g>0?0:2)+p)%A===4))continue;let E=n[(v*3+_*2+(g>0?0:1)+(_>1?1:0)+d)%n.length],b=it-.019;if(z){let R=b/2,O=_%3?10987682:n[2];s([[w-R,I,D,.058*.5,.058*.5],[w-R+.012,I,D,.058*.94,.058*.94],[w+R-.012,I,D,.058*.94,.058*.94],[w+R,I,D,.058*.5,.058*.5]],O,0,10),o(P=>r.tube(w+P*.026,I,D,.008,.058*1.03,P>0?a:5988968,10)),i(w,I+g*.03,D,.02,.008,.014,10123342),i(w,I+g*.0295,D,b*.86,.0026,.006,3159612);continue}i(w,I,D,b,.051,.06,E),o(S=>{i(w+S*(b/2-.003),I,D,.007,.054,.063,S>0?E:5988968),i(w,I+g*.0262,D+S*.0285,b,.003,.005,E)});for(let S=0;S<6;S++)i(w-b/2+.0145+S*(b-.029)/5,I+g*.0255,D,.0052,.0035,.05,E);if(_%3===0)for(let S=0;S<6;S++)i(w-b/2+.0145+S*(b-.029)/5,I,D+Math.sign(D)*.0302,.0052,.042,.0035,E);i(w+b/2+.0012,I,D,.002,.042,.003,527376),(v+_)%3===0&&i(w+.018,I+g*.0276,D,.022,.0012,.03,10987682)}s([[.36,0,0,.08,.09],[.385,0,0,.1,.16],[.445,0,0,.1,.166],[.478,-.004,0,.074,.13],[.49,-.008,0,.05,.1]],h,.62),s([[.392,.05,0,.03,.1],[.43,.054,0,.034,.104],[.452,.05,0,.02,.09]],10987682,.6),i(.456,.0445,0,.012,.013,.088,c),i(.4835,.006,0,.006,.012,.09,c),o(v=>{i(.418,0,v*.0835,.046,.05,.006,a),i(.418,0,v*.086,.016,.03,.004,527376),i(.468,-.022,v*.036,.03,.02,.026,3159612),i(.4845,-.022,v*.036,.004,.012,.018,l),i(.41,.077,v*.03,.0026,.03,.002,3159612)}),i(.41,.0915,0,.004,.003,.074,5988968),i(.372,0,0,.01,.112,.15,a);let u=Ut+it*(m-.5),x=t()<.5?.062:-.062;o(v=>{for(let g of[-.016,.016])i(u+g,.035,v*.1605,.009,.12,.01,a);i(u,-.022,v*.1605,.06,.014,.013,5988968),i(u,.0975,v*.1605,.05,.008,.012,a)});for(let v of[-.016,.016])i(u+v,.0975,0,.009,.014,.33,a);i(u,.0915,x,.052,.018,.038,3159612),i(u,.079,x,.03,.01,.022,1382686),o(v=>i(u+.016,.106,v*.12,.009,.004,.012,l)),s([[-.452,0,0,.09,.2],[-.43,0,0,.116,.25],[-.32,0,0,.122,.262],[-.29,0,0,.1,.22]],h,.62);for(let v=0;v<3;v++)i(-.415+v*.04,0,0,.016,.13,.272,v===1?a:3159612,.62);o(v=>{s([[-.42,.061,v*.06,.018,.05],[-.36,.066,v*.06,.026,.054],[-.32,.06,v*.06,.012,.04]],5988968,.6),i(-.37,.08,v*.06,.05,.004,.03,527376),i(-.37,-.066,v*.06,.07,.014,.05,1382686),i(-.33,0,v*.134,.03,.03,.004,c),r.engine(-.505,0,v*.082,.076,e.color)}),r.engine(-.505,0,0,.064,e.color),o(v=>{r.tube(-.287,0,v*.05,.016,.09,10123342,12),i(.06,.012,v*.022,.66,.006,.005,10123342)});for(let v=0;v<26;v++){let g=v%2,_=g?t.range(-.43,-.31):t.range(.385,.44),w=t.range(-.1,.1)*(g?1:.65),D=g?.062:.05;if(!(g&&Math.abs(Math.abs(w)-.06)<.034))for(let I of g?[-1,1]:[-1])i(_,I*D,w,t.range(.008,.03),t.range(.004,.009),t.range(.006,.018),t.pick([1382686,3159612,5988968,h]))}}function yh(r,e,t,n){let i=r.loft.bind(r),s=r.box.bind(r),o=P=>{P(-1),P(1)},{sin:c,cos:l,PI:h,min:a,max:f,sqrt:d}=Math,p=t.pick([8742992,6705476,6444107,7493965]),A=t.pick([11179904,9864825,11116944]),m=3418920,u=1644827,x=e.color.clone().multiplyScalar(2.79),v=4+Math.floor(t()*3),g=t()<.5?.5:0,_=t.range(.25,.75),w=Math.floor(t()*n.length),D=t()<.6?Math.floor(t()*v*2):-1,I=-.235,z=.285,E=(z-I)/(v+g);r.cargo=[I-.03,z+.03];let b=P=>.052-.16*(P-.02)**2,S=(P,T)=>[P,b(P),0,.052*T,.046*T];i([-.36,-.22,-.06,.1,.24,.36].map(P=>S(P,.9)),u,.5,10);for(let P=0;P<15;P++){let T=-.315+P*.045;i([S(T,1.02),S(T+.012,1.3),S(T+.03,1.1)],P%4===1?10123342:p,.52,10)}o(P=>{for(let T=0;T<v;T++){let C=(T+.5+(P>0?0:g))/(v+g),F=I+(z-I)*C,Y=1-.5*(C-_)**2-.06*(T%2),y=.0735*Y,M=Math.max(E*1.3,y*1.72),k=.027+y*.93,L=-.006+.012*l(T*2.1+w),N=n[(T*2+(P>0?0:1)+w)%n.length],H=.018,q=($,re=1)=>[F-M/2+M*$,L-.01*$,P*(k+H*($-.5)),2*y*re*.96,2*y*re,P*.5],W=$=>c(h*a(1,.07+.93*$**.86))**.62,Z=($,re)=>i([[F-M*.42,b(F)+$*.006,P*.016,.014,.02],[F-M*.2,L+$*y*.98,P*(k-y*.3),.012,.02],[F+M*.02,L+$*y*.9,P*(k+y*.52),.011,.018],[F+M*.2,L+$*y*.42,P*(k+y*.985),.007,.01]],re,.5,6);if((P>0?0:v)+T===D){Z(1,A),Z(-1,m),i([[F-M*.4,L,P*.03,.03,.02],[F-M*.3,L,P*.05,.05,.05],[F-M*.22,L,P*.055,.02,.03]],m,.5,8);continue}i([0,.1,.24,.42,.6,.78,.92,1].map($=>q($,f(.06,W($)))),N,.5,12),i([-.02,.1,.24,.36].map($=>q($,f(.12,W(f(0,$)))*1.07)),T%2?A:p,.5,12),i([q(.35,W(.36)*1.1),q(.39,W(.4)*1.1)],10123342,.5,12);for(let $=0;$<3;$++){let re=.47+$*.13,he=q(re,W(re));i([[he[0]-.009,he[1]+y*W(re)*.5,he[2]+P*y*W(re)*.84,.005,.008],[he[0]+.009,he[1]+y*W(re+.05)*.5,he[2]+P*(.002+y*W(re+.05)*.84),.005,.008]],$===1?x:u,.5,4)}Z(1,T%2?p:A),Z(-1,m)}});let R=t.range(.74,.86),O=(P,T=1)=>{let C=c(h*a(1,.1+P*.83))**.8*d(1-P**9);return[-.47+R*P,-.066-.02*c(h*P)+.03*P*P,.045+.13*c(a(1,P/.5)*h/2)-.095*f(0,(P-.5)/.5)**2,(.012+.05*C)*T,(.008+.036*C)*T]};o(P=>{let T=(F,Y,y,M)=>i(Array.from({length:5},(k,L)=>{let[N,H,q,W,Z]=O(F+(Y-F)*L/4,y*(L%4?1:.94));return[N,H,P*q,W,Z,-P*.5]}),M,.47,8);T(0,1,.8,m);for(let F=0;F<7;F++)T(F/7+.004,(F+1)/7-.008,1.06,F%3===1?p:A),F&&T(F/7-.006,F/7+.004,1.1,F%2?10123342:m);for(let[F,Y]of[.5,1.02].entries()){let y=(M,k=1)=>{let L=.03+(.13-.024*F)*M;return[-.3-.15*M-.02*F,.03+L*c(Y+.5),P*L*l(Y)*.95,(.06-.05*M)*k,(.026-.02*M)*k,P*(.4+.3*M)]};i([1,.66,.33,0].map(M=>y(M)),F?p:A,.45,8),i([.66,.6].map(M=>y(M,1.12)),10123342,.45,8)}let C=O(.05);i([[-.455,C[1]+.012,P*.088,.03,.03],[-.38,-.04,P*.085,.07,.066],[-.29,-.02,P*.05,.03,.04]],p,.5,10),r.engine(-.478,-.034,P*.088,.054,e.color,!0)}),i([[-.47,.008,0,.07,.07],[-.43,.01,0,.118,.13],[-.34,.014,0,.128,.15],[-.265,.02,0,.09,.096],[-.225,.03,0,.04,.05]],p,.5,12);for(let P=0;P<3;P++){let T=-.428+P*.048;i([[T,.01,0,.128,.15],[T+.012,.01,0,.14,.164],[T+.022,.01,0,.128,.15]],P===1?10123342:m,.5,12)}r.engine(-.495,.008,0,.078,e.color,!0),i([[.29,b(.29),0,.05,.045],[.325,.03,0,.096,.108],[.37,.022,0,.112,.13],[.415,.01,0,.088,.1],[.45,0,0,.03,.034]],p,.5,12);for(let P=0;P<3;P++){let T=.327+P*.034,C=[.103,.117,.1][P];i([[T-.006,.03-.008*P,0,C*.94,C*1.1],[T+.002,.03-.008*P,0,C*1.03,C*1.2],[T+.01,.029-.008*P,0,C*.94,C*1.1]],P===1?10123342:m,.5,12)}i([[.315,.082,0,.01,.012],[.35,.09,0,.022,.03],[.4,.062,0,.03,.034],[.44,.026,0,.012,.014]],A,.46,8),o(P=>{i([[.325,.006,P*.062,.03,.02],[.365,0,P*.086,.056,.03],[.42,-.006,P*.082,.05,.028],[.47,-.014,P*.056,.032,.02],[.515,-.022,P*.018,.006,.005]],A,.46,10),i([[.41,-.005,P*.0835,.054,.031],[.418,-.006,P*.0825,.053,.0305]],10123342,.46,10);for(let T=0;T<3;T++)s(.384+T*.017,.046-.011*T,P*(.036-.004*T),.008,.008,.008,x,.5)})}function _h(r,e,t,n){let i=r.loft.bind(r),s=b=>{b(-1),b(1)},{slate:o,pale:c,deep:l,vein:h,light:a,dim:f,stone:d,seam:p,drive:A}=As(r,e,t),m=t()<.4,u=m?4+Math.floor(t()*2):3+Math.floor(t()*3),x=t.pick([0,.3,-.3,.5]),v=Math.floor(t()*n.length),g=m&&t()<.5?.5:0,_=-.215,w=.305,D=.024;r.cargo=[_-.02,w+.02];function I(b,S,R,O,P,T,C,F){let Y=S-b,y=(k,L)=>[b+Y*k,0,R,O*L,P*L,T],M=Math.min(.24,.032/Y);i([y(0,.58),y(M,1),y(1-M,1),y(1,.58)],C,.5,6);for(let k of[M+.1,.9-M])i([y(k,1.025),y(k+.03,1.025)],h,.5,6);i([y(.34,1.012),y(.5,1.03),y(.66,1.012)],c,.5,6);for(let k=0;k<F;k++){let L=T+t.range(-.5,.5)+(k%2?Math.PI:0),N=b+Y*t.range(.3,.7),H=t.range(.02,.034),q=Math.cos(L)*O*.46,W=R+Math.sin(L)*O*.46;for(let Z=0;Z<3;Z++){let $=.012*(Z-1);i([[N+$-.012,q,W+$,.012,.012],[N+$,q+Math.cos(L)*H*.6,W+$+Math.sin(L)*H*.6,H*1.5,.018],[N+$+.014,q+Math.cos(L)*H*.4,W+$,.01,.01]],Z===1?C:h,.5,5)}}}let z=m?[-1,1]:[0];for(let b of z){let S=u,R=b<0?g:0,O=(w-_)/(S+g),P=m?.148:.272,T=m?.142:.158;for(let C=0;C<S;C++){let F=m?1:1-.09*Math.abs(C-(S-1)*.45),Y=_+O*(C+R),y=b*.086;I(Y+D/2,Y+O-D/2,y,T*F,P*F,x*(C-(S-1)/2)*(b||1),n[(C*2+(b>0?1:0)+v)%n.length],t()<.45?2:0),(C<S-1||g)&&p(Y+O-D*1.3,Y+O+D*1.5,0,y,T*.5,P*.42)}p(_-.07,_+.04,0,b*.07,.026,.04),p(w-.03,w+.07,0,b*.06,.022,.03)}let E=m?.096:.112;for(let[b,S]of[0,Math.PI,Math.PI/2,-Math.PI/2].entries()){let R=Math.cos(S)*E,O=Math.sin(S)*.169,P=t.range(-.02,.1),T=[c,l,o,c][b],C=b<2?[Math.sign(R)*.012,0]:[0,Math.sign(O)*.012];d(-.37+.03*(b%3),P+.06,R-C[0]*.4,O-C[1]*.4,b<2?.022:.034,b<2?.034:.02,{belly:.3,mat:T,lift:C[0]*.9,sweep:C[1]*.9}),d(P-.03,.4-.035*b,R+C[0]*.3,O+C[1]*.3,b<2?.02:.03,b<2?.03:.018,{belly:.36,mat:b%2?o:T,lift:-C[0],sweep:-C[1]})}d(.315,.535,.03,0,.07,.13,{belly:.3,lift:-.018}),d(.325,.5,-.032,0,.062,.11,{belly:.34,lift:.014,mat:c}),p(.33,.5,0,0,.018,.1),s(b=>{d(.31,.45,0,b*.07,.06,.034,{belly:.4,sweep:-b*.022,mat:l}),i([[.372,.006,b*.089,.006,.004],[.4,.005,b*.085,.01,.006],[.425,.004,b*.078,.005,.004]],a,.5,5)}),d(-.46,-.235,0,0,.104,.15,{belly:.45,mat:o});for(let b=0;b<8;b++){let S=(b+.5)*Math.PI/4,R=Math.cos(S)*.088,O=Math.sin(S)*.134,P=.13+.04*Math.sin(b*2.4+v);d(-.36-P*.6,-.36+P*.55,R,O,.04,.03,{belly:.42,mat:b%3?o:c,bank:-S})}s(b=>A(-.43,0,b*.092,.046)),A(-.455,0,0,.056)}var Mh=[.36,-.36];function Jn(r,e,t){let n=new nt(e,t),i=V(),s=V(),o=V(),c=V(),l=r.p,h=1/0;for(let{box:a,start:f,end:d}of r.solids)if(n.intersectsBox(a))for(let p=f*3;p<d*3;p+=9)i.fromArray(l,p),s.fromArray(l,p+3),o.fromArray(l,p+6),n.intersectTriangle(i,s,o,!1,c)&&(h=Math.min(h,e.distanceTo(c)));return h}var wh=[[1.7,0],[-1.7,0],[0,1.7],[0,-1.7]];function Gr(r,e,t,n,i,s,o){let c=i.clone().negate(),l=V(e,t,n).addScaledVector(i,.8),h=Jn(r,l,c);if(!(h<.79))return null;let a=0;for(let[f,d]of wh){let p=l.clone();i.x?(p.y+=f*s,p.z+=d*s):(p.x+=f*s,i.y?p.z+=d*s:p.y+=d*s);let A=Jn(r,p,c);if(A<h-s*1.5)return null;a+=A<h+s*o}return a>2?l.addScaledVector(i,-h):null}function Vr(r,e,t){let n=r.thrusters=[],i=[0,.0125,.0105,.0095,.0085][t],s=(a,f)=>{for(let d of[1.6,4])for(let[p,A,m]of f){let u=[1,-1].map(v=>V(a[0],a[1],a[2]*v)),x=[];for(let[v,g]of[1,-1].entries()){let _=Gr(r,p,A,m*g,u[v],i,d);if(!_||n.some(w=>w.distanceTo(_)<i*5))break;x.push(_)}if(!(x.length<2||x[0].distanceTo(V(x[1].x,x[1].y,-x[1].z))>.03)){x.forEach((v,g)=>n.push(Object.assign(v.addScaledVector(u[g],i*.9),{dx:u[g].x,dy:u[g].y,dz:u[g].z,size:i})));return}}},o=[1,.9,1.1,.78,.66,.54,.42];for(let a of Mh){s([0,0,1],o.flatMap(f=>[0,.02,-.02,.04,-.04].map(d=>[a*f,d,0])));for(let f of[1,-1])s([0,f,0],o.flatMap(d=>[.03,.045,.065,.018,.09,.125,.17].map(p=>[a*d*.94,0,p])))}for(let a of[1,-1])s([0,a,0],[0,.06,-.06,.1,-.12].flatMap(f=>[.075,.1,.055,.14,.18,.22].map(d=>[-.12+f,0,d])));let c=[.035,.055,.08,.11,.145,.18,.215,.25].flatMap(a=>[0,.02,-.02,.04,-.04].map(f=>[0,f,a])).map(a=>[Jn(r,V(.8,a[1],a[2]),V(-1,0,0)),a]).filter(a=>a[0]<.75).sort((a,f)=>a[0]-f[0]),l=n.length;if(s([1,0,0],c.map(a=>a[1])),n.length===l)for(let a=0;a<30&&n.length===l;a++){let f=.36-.05*(a%10),d=[0,.025,-.025][Math.floor(a/10)],p=[];for(let A of[1,-1]){let m=Gr(r,f,d,0,V(0,0,A),i,4);if(!m||n.some(u=>u.distanceTo(m)<i*6)||(m.z+=A*i*.8,Jn(r,V(.9,m.y,m.z),V(-1,0,0))<.9-m.x-i))break;p.push(Object.assign(m,{dx:1,dy:0,dz:0,size:i}))}p.length>1&&n.push(...p)}let h=[5988968,10123342,4012880][e.family];for(let{x:a,y:f,z:d,dx:p,dy:A,dz:m}of n){let u=i,x=-.9*u,v=a+p*x,g=f+A*x,_=d+m*x;if(p){r.box(v-u,g,_,u*3.4,u*1.7,u*1.7,h,.6),r.box(v+u*.75,g,_,u*.3,u,u,1382686,.6);continue}r.box(v,g,_,u*4.6,u*(A?1.3:2),u*(m?1.3:2),h,.6);for(let w of[-1,0,1])r.box(v+w*u*1.35,g+A*u*.62,_+m*u*.62,u*.95,u*(A?.5:1.2),u*(m?.5:1.2),w?3159612:1382686,.55)}}var Zx={pos:V(),vel:V(),rot:new te},Jx={pos:V(),vel:V(),rot:new te},Kx={pos:V(),vel:V(),rot:new te},jx=new te;var e2=V();var Sh=()=>({couple:V(),push:V()});var t2=Sh();var ue=(r,e,t)=>new B(r,e,t),pt=1.85,gs=[0,.0125,.0105,.0095,.0085],Kn={barrel:.092,race:.036,arc:2.24,dip:.17};function Th(r,e,t){return r.some(([n,i,s])=>{let o=i<0?-1:1,c=e.x-n,l=e.z-s,h=Math.hypot(c,l);return(e.y-i)*o<-.03-h*Kn.dip-t?!1:h<Kn.race+.012+t?!0:h>Kn.barrel+.008+t?!1:Math.abs(Math.atan2(l,c))<Kn.arc+Math.asin(Math.min(1,(t+.012)/h))})}var qr=ue(),Eh=ue(),Ph=ue(),Ch=ue(),o2=ue(),Dh=.012,Gt=128,Xr=[["x",1,2],["y",2,0],["z",0,1]],jn=r=>Math.max(0,Math.min(Gt-1,Math.floor(r/Dh)+Gt/2));function Rh({p:r,zone:e,color:t,solids:n}){let i=Xr.map(()=>Array(Gt*Gt)),s=new Int32Array(r.length/9),o=[0,0,0],c=[0,0,0];for(let[l,{start:h,end:a}]of n.entries())for(let f=h/3;f<a/3;f++){let d=f*9;if(s[f]=l,!(e[f*3]>31||e[f*3]<0)){for(let p=0;p<3;p++){let A=r[d+p],m=r[d+p+3],u=r[d+p+6];o[p]=jn(A<m?A<u?A:u:m<u?m:u),c[p]=jn(A>m?A>u?A:u:m>u?m:u)}for(let p=0;p<3;p++){let A=(p+1)%3,m=(p+2)%3,u=i[p];for(let x=o[A];x<=c[A];x++)for(let v=o[m];v<=c[m];v++){let g=x*Gt+v;u[g]?u[g].push(f):u[g]=[f]}}}}return{p:r,zone:e,color:t,solids:n,grids:i,owner:s}}function Vt({p:r,color:e,grids:t,owner:n},i,s){let o=s.x?0:s.y?1:2,[c,l,h]=Xr[o],a=s[c],f=[],d=[i.x,i.y,i.z],p=d[l],A=d[h],m=t[o][jn(p)*Gt+jn(A)];if(!m)return null;for(let v=0;v<m.length;v++){let g=m[v],_=g*9,w=r[_+l]-p,D=r[_+l+3]-p,I=r[_+l+6]-p;if(w>0&&D>0&&I>0||w<0&&D<0&&I<0)continue;let z=r[_+h]-A,E=r[_+h+3]-A,b=r[_+h+6]-A;if(z>0&&E>0&&b>0||z<0&&E<0&&b<0)continue;let S=D*b-E*I,R=I*z-b*w,O=w*E-z*D,P=S+R+O;if(!P||(P>0?S<0||R<0||O<0:S>0||R>0||O>0))continue;let T=((r[_+o]*S+r[_+o+3]*R+r[_+o+6]*O)/P-d[o])*a;T>=0&&f.push({d:T,into:P*a<0,start:n[g],lamp:Math.max(e[_],e[_+1],e[_+2])>1})}if(!f.length)return null;f.sort((v,g)=>v.d-g.d);let u=0,x=f[0].d;for(let[v,g]of f.entries()){let _=!1;for(let w=v-1;w>=0&&g.d-f[w].d<1e-6;w--)f[w].start===g.start&&f[w].into===g.into&&(_=!0);if(!_){if(u<=0&&g.d>x+8e-4)break;u+=g.into?1:-1,x=g.d}}return{d:f[0].d,thick:x-f[0].d,lamp:f[0].lamp}}function Ih({p:r,zone:e,solids:t},n,i){let s=new nt(n,i);for(let{box:o,start:c,end:l}of t)if(s.intersectsBox(o)){for(let h=c*3;h<l*3;h+=9)if(e[h/3]<32&&s.intersectTriangle(qr.fromArray(r,h),Eh.fromArray(r,h+3),Ph.fromArray(r,h+6),!1,Ch))return!0}return!1}var ei=Array.from({length:8},(r,e)=>[Math.cos(e*Math.PI/4),Math.sin(e*Math.PI/4)]),xs=r=>{let e=r.x?ue(0,1,0):ue(1,0,0);return[e,r.clone().cross(e)]},zt={thick:2.6,foot:2.15,rise:.7,tries:[[1,.95],[1,1.7],[.72,1.3],[.72,2.3],[.52,1.6],[.52,2.6],[.4,1.6],[.4,3]]},Yr=(r,e,t)=>Vt(r,e.clone().addScaledVector(t,.8),t.clone().negate());function Hr(r,e,t,n,i,s,o=Yr(r,t,n)){if(!o||o.d>.795||o.lamp||o.thick<zt.thick*i)return null;let c=t.clone().addScaledVector(n,.8),l=n.clone().negate(),h=c.clone().addScaledVector(n,-o.d),[a,f]=xs(n);if(!Qr(e,h,n,i))return null;let d=0,p=o.d+o.thick;for(let A of[zt.foot,zt.foot*.9])for(let[m,u]of ei){let x=Vt(r,c.clone().addScaledVector(a,m*i*A).addScaledVector(f,u*i*A),l);if(!x||x.lamp||x.d<o.d-zt.rise*i||x.d>o.d+s*i||x.thick<zt.thick*i*.75)return null;d=Math.max(d,x.d-o.d),p=Math.min(p,x.d+x.thick)}if(h.skirt=Math.max(1.3,d/i+.25),o.d+h.skirt*i>p)return null;for(let[A,m]of ei){let u=Vt(r,c.clone().addScaledVector(a,A*i*4.4).addScaledVector(f,m*i*4.4),l);if(u&&u.d<o.d-i*1.5)return null}return h}function Qr(r,e,t,n){for(let i=0;i<=10;i+=2)if(Th(r,qr.copy(e).addScaledVector(t,i*n),n*2))return!1;return!0}function Wr(r,e,t,n){let[i,s]=xs(t);for(let o of[0,.13])for(let[c,l]of o?ei:[[0,0],...ei]){let h=e.clone().addScaledVector(i,c*n).addScaledVector(s,l*n).addScaledVector(t,n*.2);if(o?Ih(r,h,t.clone().addScaledVector(i,c*o).addScaledVector(s,l*o).normalize()):Vt(r,h,t))return!1}return!0}var Be=(r,e,t)=>Array.from({length:Math.round(Math.abs(e-r)/t)+1},(n,i)=>r+Math.sign(e-r)*t*i);function $r(r,e,t,n,i=!0){let s=r.thrusters=[],{mounts:o,ramp:c,cargo:l}=r,h=Rh({p:r.p,zone:r.zone,color:r.c,solids:[...r.solids]}),a=gs[t],f=m=>s.every(u=>u.distanceTo(m)>a*7)&&(!l||m.x<l[0]||m.x>l[1])&&(!c||Math.hypot(m.x-c[0],m.y-c[1],Math.abs(m.z)-Math.abs(c[2]))>.045)&&r.engines.every(u=>Math.hypot(m.x-u.x,m.y-u.y,m.z-u.z)>u.size*.8+a*3),d=(m,u,x=null)=>{let v=m.clone().addScaledVector(u,pt*a);s.push(Object.assign(v,{dx:u.x,dy:u.y,dz:u.z,size:a,seat:m,pod:x,skirt:m.skirt}))},p=(m,u)=>{let x=new Map;for(let[v,g]of zt.tries)for(let[_,[w,D,I]]of u.entries()){let z=[];a=gs[t]*v;for(let E of[1,-1]){let b=ue(m[0],m[1],m[2]*E),S=ue(w,D,I*E),R=_*E||E/2;x.has(R)||x.set(R,Yr(h,S,b));let O=Hr(h,o,S,b,a,g,x.get(R));if(!O||!f(O)||!Wr(h,O.clone().addScaledVector(b,pt*a),b,a))break;z.push([O,b])}if(!(z.length<2||Math.abs(z[0][0].y-z[1][0].y)+Math.abs(z[0][0].z+z[1][0].z)>.02)){for(let[E,b]of z)d(E,b);return!0}}return!1},A=(m,u,x)=>m.flatMap(v=>u.map(g=>[v,g,x(v,g)])).sort((v,g)=>g[2]-v[2]);for(let m of[1,-1]){p([0,0,1],A(Be(.44*m,.14*m,.02),Be(-.07,.07,.01),(u,x)=>Math.abs(u)-Math.abs(x)*1.2).map(([u,x])=>[u,x,0]));for(let u of[1,-1])p([0,u,0],A(Be(.44*m,.12*m,.02),Be(.02,.31,.0145),(x,v)=>Math.abs(x)-v*.15).map(([x,v])=>[x,0,v]))}for(let m of[1,-1])p([0,m,0],A(Be(-.24,.12,.03),Be(.05,.31,.0145),(u,x)=>x-Math.abs(u+.05)*.5).map(([u,x])=>[u,0,x]));if(!p([1,0,0],A(Be(.03,.29,.0145),Be(-.05,.05,.01),(m,u)=>{let x=Vt(h,ue(.8,u,m),ue(-1,0,0));return x?.8-x.d-Math.abs(u):-9}).slice(0,90).map(([m,u])=>[0,u,m]))){let m=ue(1,0,0),u=A(Be(.42,-.3,.02),Be(-.108,.108,.012),(_,w)=>_-Math.abs(w)).map(([_,w])=>[_,w,0,0]),x=[-1,1].flatMap(_=>A(Be(.42,-.3,.02),Be(.03,.29,.013),(w,D)=>w-D*.3).map(([w,D])=>[w,0,D,_])),v=(_,w,D,I)=>{let z=[];for(let E of[1,-1]){let b=ue(0,I,I?0:E),S=Hr(h,o,ue(_,w,D*E),b,a,2.2);if(!S||!f(S))return null;S.addScaledVector(b,a*1.15);for(let R of[1.2,2.4,3.6]){let O=Vt(h,S.clone().addScaledVector(m,-R*a).addScaledVector(b,.8),b.clone().negate());if(!O||O.d-.8>a*1.45||O.thick<a)return null}if(!Qr(o,S,m,a)||!Wr(h,S.clone().addScaledVector(m,pt*a),m,a))return null;z.push(S)}return z},g=null;for(let _ of[.8,.55,.42]){a=gs[t]*_;for(let w of[...u,...x])if(g=v(...w))break;if(g){for(let w of g)d(w,m,!0);break}}}for(let m of s){let u=kh(r,m);[Nh,Oh,Fh][e.family](u,n,m.pod,i,-m.skirt),u.done()}}function kh(r,{seat:e,dx:t,dy:n,dz:i,size:s}){let o=ue(t,n,i),[c,l]=xs(o),h=_t(r.layout,e),a=ue(),f=ue(),d=ue(),p=(u,x,v,g=1)=>e.clone().addScaledVector(o,u*s).addScaledVector(c,Math.cos(v)*x*g*s).addScaledVector(l,Math.sin(v)*x*s),A=(u,x,v,g=!1)=>{a.set(0,0,0);for(let w of u)a.add(w);a.divideScalar(u.length),f.subVectors(u[1],u[0]).cross(d.subVectors(u[2],u[0]));let _=f.dot(a.sub(v))>0;r.poly(_===g?[...u].reverse():u,x,h)},m=r.p.length/3;return{at:p,face:A,lathe(u,x,{inward:v=!1,stretch:g=1,phase:_=0,cap:w=null}={}){for(let D=1;D<u.length;D++)for(let I=0;I<x;I++){let z=_+I*2*Math.PI/x,E=_+(I+1)*2*Math.PI/x,[b,S]=u[D-1],[R,O,P]=u[D],T=Math.abs(b-R)<1e-6,C=p(T?b-(v?-1:1):(b+R)*.5-(S-O)*(S+O)*.5/(R-b||1),0,0);A([p(b,S,z,g),p(R,O,z,g),p(R,O,E,g),p(b,S,E,g)],P,C,v)}if(w!==null){let[D,I]=u.at(-1);A(Array.from({length:x},(z,E)=>p(D,I,_+E*2*Math.PI/x,g)),w,p(D-1,0,0))}},body(u,x,v=!1){let g=ue(),_=u[0].length;u.flat().forEach(w=>g.add(w)),g.divideScalar(u.length*_);for(let w=1;w<u.length;w++)for(let D=0;D<_;D++){let I=(D+1)%_;A([u[w-1][D],u[w][D],u[w][I],u[w-1][I]],x[(w+D)%x.length],g)}v&&A(u[0],x[0],g),(v||u.at(-1).length>4)&&A(u.at(-1),x[0],g)},done(){let u=new me,x=r.p.length/3;for(let v=m;v<x;v++)u.expandByPoint(a.fromArray(r.p,v*3));r.solids.push({box:u,start:m,end:x,jet:!0})}}}var hn=Math.PI*2,Lh=9205840,Bh=4609135;function Nh(r,e,t,n,i){let s=n?11:7;if(t?r.lathe([[-4.9,.3,8488325],[-3.7,1.05,8488325],[-2,1.55,8488325],[.12,1.5,5988968]],8,{cap:3159612}):r.lathe([[i,1.82,3159612],[.12,1.82,3159612],[.32,1.64,5988968]],8,{stretch:1.18,phase:hn/16,cap:5988968}),r.lathe([[.1,1.22,8488325],[.7,1.04,8488325]],s,{cap:3159612}),r.lathe([[.5,.5,3159612],[1.1,.68,5988968],[1.56,.91,Lh],[pt,1,Bh],[pt,.87,1382686]],s),r.lathe([[pt,.87,1382686],[1.3,.66,1382686],[.8,.3,527376]],s,{inward:!0,cap:527376}),!!n){for(let o=0;o<4;o++){let c=(o+.5)*hn/4,l=h=>[r.at(.3,1.62,c+h*.055),r.at(1.02,1.02,c+h*.09),r.at(1.32,.76,c+h*.11),r.at(.3,.5,c+h*.17)];r.body([l(-1),l(1)],[3159612,5988968],!0)}if(!t)for(let o of[0,Math.PI]){let l=(h,a)=>Array.from({length:6},(f,d)=>{let p=d*hn/6;return r.at(h,Math.hypot(1.56+Math.cos(p)*a,Math.sin(p)*a),o+Math.atan2(Math.sin(p)*a,1.56+Math.cos(p)*a))});r.body([l(.2,.2),l(.96,.34)],[3159612,1382686])}}}function Oh(r,e,t,n,i){let s=n?11:8;t?r.lathe([[-5.1,.2,11507330],[-3.7,1,11507330],[-2,1.55,10123342],[.3,1.42,11507330],[.74,1.2,10123342]],s,{cap:3159612}):r.lathe([[i,2.12,11507330],[-.05,2.05,11507330],[.34,1.7,11507330],[.7,1.28,10123342]],s,{cap:3159612}),r.lathe([[1.5,.8,3877410],[.8,.42,2890776]],s,{inward:!0,cap:527376});let o=6;for(let c=0;c<o;c++){let l=c*hn/o,h=c%2*.07,a=(f,d,p,A)=>[r.at(f,d,l-p),r.at(f,d*1.03,l),r.at(f,d,l+p),r.at(f,d-A,l)];r.body([a(.4,1.3+h,.6,.3),a(1.05,1.33+h,.6,.24),a(1.6,1.08+h,.36,.15),a(pt+.12,.93+h,.07,.05)],c%2?[11507330]:[10123342])}}function Fh(r,e,t,n,i){t?r.lathe([[-5.2,.1,4012880],[-3,1.35,4012880],[-.6,1.66,2499887],[.2,1.3,4012880]],6,{cap:2499887}):r.lathe([[i,2.05,2499887],[.05,1.9,4012880],[.36,1.4,2499887]],6,{cap:2499887});let c=e.clone().multiplyScalar(1.25/Math.max(e.r,e.g,e.b,.01));r.lathe([[.2,.62,c],[.62,.66,c],[1.12,.06,c]],6);for(let l=0;l<6;l++){let h=(l+.5)*hn/6,a=l%2?1:.76,f=(d,p,A,m)=>[r.at(d,p+m,h),r.at(d,p,h+A),r.at(d,p-m*.7,h),r.at(d,p,h-A)];r.body([f(.1,1.02,.2,.16),f(.8*a,1.24,.3,.24),f((pt+.35)*a,1.42,.02,.02)],l%2?[4012880,2499887]:[2499887,4012880])}}var vs=new Map,Uh=r=>r.isColor?r:(vs.has(r)||vs.set(r,new J(r)),vs.get(r)),fn=class{p=[];n=[];c=[];zone=[];nozzle=[];engines=[];mounts=[];solids=[];tear=[];edges=[];constructor(e,t){this.layout=e,this.pitch=t}poly(e,t,n=0,i=!1){let s=Uh(t),o=e[0],c=V(),l=V();for(let h=2;h<e.length;h++){let a=e[h-1],f=e[h];if(c.subVectors(a,o).cross(l.subVectors(f,o)),!(c.lengthSq()<1e-22)){c.normalize();for(let d of[o,a,f]){this.zone.push(n+32*i),this.p.push(d.x,d.y,d.z),this.n.push(c.x,c.y,c.z),d.bend?this.tear.push(d.bend.x,d.bend.y,d.bend.z,d.seam+(d.heat||0)*.5):this.tear.push(0,0,0,d.seam?d.seam+.5:0),this.c.push(s.r,s.g,s.b);let p=this.port;p?this.nozzle.push((d.y-p.y)/p.r,(d.z-p.z)/p.r):this.nozzle.push(4,4)}}}}loft(e,t,n=.61,i=8){let s,o=[],c=new me,l=this.p.length/3;for(let h=0;h<e.length;h++){let[a,f,d,p,A,m=0]=e[h],u=[],x=Math.cos(m),v=Math.sin(m);for(let g=0;g<i;g++){let _=(g+.5)*Le/i,w=Math.cos(_),D=Math.sin(_);i===8&&(w=Math.sign(w)*(Math.abs(w)>.6?1:n),D=Math.sign(D)*(Math.abs(D)>.6?1:n)),i===4&&(w=Math.sign(w),D=Math.sign(D)),w*=p*.5,D*=A*.5,u.push(V(a,f+w*x-D*v,d+D*x+w*v))}for(let g of u)c.expandByPoint(g);if(!s)o.push([...u].reverse());else for(let g=0;g<i;g++){let _=(g+1)%i;o.push([s[g],s[_],u[_],u[g]])}if(s&&this.cut&&s[0].x!==a){let g=new me().setFromPoints(s).union(new me().setFromPoints(u));g.distanceToPoint(this.cut.center)<=this.cut.radius&&this.sections.push({a:s,b:u,box:g})}h===e.length-1&&o.push(u),s=u}if(this.layout)Pr(this,o,t,e);else for(let h of o)this.poly(h,t);this.solids.push({box:c,start:l,end:this.p.length/3})}box(e,t,n,i,s,o,c,l=0){this.loft([[e-i*.5,t,n,s,o],[e+i*.5,t,n,s,o]],c,l,l?8:4)}tube(e,t,n,i,s,o,c=10){this.loft([[e-i*.5,t,n,s,s],[e+i*.5,t,n,s,s]],o,0,c)}engine(e,t,n,i,s,o=!1){let c=o?18:16,l=(h,a,f,d)=>this.tube(e+i*h,t,n,i*a,i*f,d,c);this.loft([[e,t,n,i,i],[e+.54*i,t,n,i*.87,i*.87],[e+1.6*i,t,n,i*1.14,i*1.14]],3159612,0,c);for(let h=0;h<4;h++)l(.13+.22*h,.071,1.022-h*.016,h%2?5988968:1382686);l(0,.086,1.052,o?10123342:8488325),l(-.032,.053,.91,527376),this.port={y:t,z:n,r:.384*i},l(-.053,.035,.768,s.clone().multiplyScalar(1.33)),this.port=null,this.engines.push({x:e-.08*i,y:t,z:n,size:i})}finish(){let e=new Nt;for(let[t,n]of[["position",this.p],["normal",this.n],["color",this.c]])e.setAttribute(t,new ke(n,3));return e.setAttribute("nozzle",new ke(this.nozzle,2)),e.setAttribute("zone",new ke(this.zone,1)),e.setAttribute("tear",new ke(this.tear,4)),{geo:e,engines:this.engines,mounts:this.mounts,solids:this.solids,edges:this.edges,rim:this.rim,ramp:this.ramp,prow:this.prow&&V(...this.prow),thrusters:this.thrusters??[],...this.sites&&{sites:this.sites,holes:yr(this.sites),scarred:this.scarred}}}};function zh(r,e,t,n){let i=t?4:6,s=e.color.clone().multiplyScalar(3.4),o=n?1.35:1,c=(l,h,a,f,d,p,A,m=0,u=0)=>r.loft([[l,a,f,d*.08,p*.08,u],[l+(h-l)*.35,a,f+m*.35,d,p,u],[h,a,f+m,d*.04,p*.04,u]],A,.55,i);c(-.42,.52,.02,0,.13*o,.12*o,6118008);for(let l of[-1,1])c(-.5,.3,-.01,l*.24*o,.07*o,.13*o,3486790,-l*.1,l*.5),!t&&(c(-.34,.12,.03,l*.12*o,.03,.03,s,-l*.03),n&&c(-.3,.34,-.1,l*.13,.1,.09,1447197,-l*.02),r.engines.push({x:-.46,y:0,z:l*.22*o,size:n?.096:.076}));n&&!t&&(c(-.2,.4,-.12,0,.07,.07,s),c(-.3,.2,.15,0,.1,.04,3486790))}function Gh(r,e,t,n=!1){if(e.family===2){zh(r,e,t,n);return}let i=r.loft.bind(r),s=e.family?11507330:8488325,o=t?4:8,c=n?.31:.206,l=n?.165:.112;i([[-.445,0,0,l,c],[-.155,.012,0,l*1.38,c*1.08],[.51,.014,0,n?.058:.021,n?.09:.032]],5988968,.52,o);for(let h of[-1,1])e.family?i([[-.426,.073,h*(n?.49:.418),.019,.012],[-.22,.025,h*(n?.32:.255),.067,n?.38:.312],[.02,-.005,h*.146,.079,.261],[.29,-.006,h*.12,.028,.081],[.43,0,h*.102,.004,.013]],s,.48,o):(i([[-.364,.002,h*(n?.31:.237),.038,n?.48:.403],[.196,.013,h*(n?.14:.105),.028,.067]],s,.57,4),i([[-.462,.116,h*(n?.19:.144),.174,.021],[-.088,.035,h*.095,.068,.04]],5988968,.54,4)),t||(i([[-.433,.013,h*(n?.145:.112),.114,.117],[.11,.018,h*(n?.125:.099),.066,.059]],3159612,.52),r.box(-.243,.014,h*(n?.145:.111),.23,.112,.125,s,.53),r.box(-.446,.013,h*(n?.145:.112),.016,.064,.077,e.color.clone().multiplyScalar(4),.49),r.tube(.157,-.012,h*.19,.28,.018,1382686,6),n&&(r.tube(.05,-.072,h*.24,.42,.084,3159612,8),r.tube(.26,-.072,h*.24,.06,.058,e.color.clone().multiplyScalar(3.4),8),r.box(-.04,.078,h*.115,.44,.075,.098,e.family?10123342:7487539,.5),r.box(.16,.082,h*.115,.06,.032,.046,e.color.clone().multiplyScalar(2.6),.4),r.box(-.34,.115,h*.26,.18,.13,.022,5988968,.45)),r.engines.push({x:-.45,y:.013,z:h*(n?.145:.112),size:n?.096:.076}));t||i([[-.154,.071,0,.047,.089],[.025,.086,0,.115,.126],[.258,.037,0,.034,.054]],527376,.52)}function Zr(r,e,t,n=!1,i=!1,s=!1,o=!1,c=0){let l=new fn(t?Qn(e,t):null,t>=3?.009:.016),h=ze(o==="freighter"?`haul/${e.family}/${c}`:r.seed+"/yard/"+e.side+"/"+t);if(l.cut=e.ships.find(a=>a.rank===t&&a.breach)?.breach,l.sections=[],t?o==="carrier"&&!e.family?Ur(l,e,h):o==="freighter"?zr(l,e,h):[Br,Or,Fr][e.family](l,e,t,h,o===!0):Gh(l,e,n,i),t&&(s?$r(l,e,t,e.color,s!=="small"):Vr(l,e,t)),t&&s){let a=e.ships.filter(f=>f.rank===t&&(f.medic||!1)===o).map(f=>f.dent??0);l.sites=vr(l,t,`${r.seed}/wounds/${e.side}/${t}/${o}/${c}`,a.length?a:void 0),l.scarred=l.p.length/3}return t&&Er(l,ze(r.seed+"/peel/"+e.side+"/"+t)),l.cut&&(l.rim=Dr(l,l.cut)),l.finish()}function Jr(r){return r.family===2?["ion","lance","rail","ion","lance","rail"]:r.family?["plasma","ion","lance","plasma","ion","lance"]:["cannon","flak","rail","cannon","flak","rail"]}function Kr(r,e=["cannon","plasma","ion"][r.family]){let t=new fn(!1),n=new fn(!1),i=[5988968,11507330,5657452][r.family],o={cannon:.072,rail:.092,flak:.052,plasma:.076,ion:.06,lance:.09}[e]??(r.family?.079:.072),c={cannon:new J(16755268).multiplyScalar(2.6),rail:new J(10148095).multiplyScalar(3.4),flak:new J(16750134).multiplyScalar(2.6),plasma:r.color.clone().multiplyScalar(3.2),ion:new J(7137535).multiplyScalar(3.5),lance:r.color.clone().lerp(new J(1,1,1),.35).multiplyScalar(3.8)}[e]??r.color.clone().multiplyScalar(2.8);function l(a,f,d,p,A=20){for(let m=0;m<A;m++){let u=(x,v)=>V(f*Math.cos(x*Le/A),a+v*d,f*Math.sin(x*Le/A));t.poly([u(m,0),u(m,1),u(m+1,1),u(m+1,0)],p),t.poly([V(0,a+d,0),u(m+1,1),u(m,1)],p)}}let h=e==="rail"||e==="lance"?.034:e==="flak"||e==="ion"?.032:.031;if(l(-.022,h,.009,3159612),l(-.013,h*.9,.005,i),l(-.008,h*.82,.003,1382686),r.family===2){let a=r.color.clone().lerp(c,.35).multiplyScalar(1.3),f=3486790,d=e==="rail";for(let p=0;p<6;p++){let A=(p+.5)*Le/6,m=Math.cos(A)*.024-.004,u=Math.sin(A)*.026;t.loft([[m-.008,-.003,u,.014,.01],[m,.004+.003*(p%2),u,.024,.014],[m+.008,0,u,.012,.008]],p%2?f:i,.5,6)}l(-.004,.017,.004,a,8),n.loft([[-.02,0,0,.012,.02],[.004,0,0,.024,.034],[.034,0,0,.01,.022]],i,.5,6);for(let p of[-1,1]){let A=p*.0105;for(let m of[-1,1])n.loft([[.006,m*.005,A,.006,.007],[.034,m*.0068,A,.0074,.009],[o-(m>0?0:.012),m*.0042,A*.98,.0016,.002]],m>0?i:f,.5,5);if(n.loft([[.02,0,A,.004,.004],[o*.6,0,A,.0062,.0062],[o-.004,0,A,.0022,.0022]],a,.5,6),d)for(let m=0;m<3;m++)n.loft([[.036+m*.015,0,A,.018,.015],[.041+m*.015,0,A,.02,.017]],m%2?f:a,.5,6);e==="ion"&&n.loft([[o-.012,0,A,.004,.004],[o-.004,0,A,.011,.011],[o,0,A,.003,.003]],a,.5,6)}}else if(e==="rail"){t.box(-.016,-.001,0,.042,.022,.054,3159612,.45),t.box(-.02,.011,0,.028,.009,.042,i,.5);for(let a of[-1,1]){t.loft([[-.024,-.002,a*.024,.02,.01],[.008,.002,a*.024,.028,.012],[.02,-.002,a*.024,.016,.009]],i,.55,8);let f=a*.0105;n.box(.016,0,f,.042,.018,.013,3159612,.4),n.box((o+.024)/2,.0045,f,o-.024,.0055,.0065,5988968,.3),n.box((o+.024)/2,-.0045,f,o-.024,.0055,.0065,5988968,.3),n.box((o+.024)/2,0,f,o-.028,.0032,.0036,c);for(let d=0;d<4;d++){let p=.038+d*.017;n.box(p,0,f,.005,.014,.012,d%2?8488325:c,.4)}}}else if(e==="flak"){l(-.005,.029,.013,i,10),l(.008,.021,.008,3159612,10),t.box(-.015,.018,0,.01,.011,.005,5988968),t.box(-.015,.022,0,.005,.004,.018,8488325),t.box(-.013,.022,0,.004,.003,.008,c.clone().multiplyScalar(.45));for(let a of[-1,1]){t.box(-.004,.002,a*.029,.024,.017,.012,3159612,.5);for(let f of[-.006,.006]){let d=a*.0095;n.tube(.014,f,d,.024,.009,1382686,8),n.tube((o+.018)/2,f,d,o-.018,.0056,3159612,8),n.tube(o-.003,f,d,.008,.008,5988968,8)}n.box(.014,0,a*.016,.016,.008,.004,c)}}else if(e==="lance"){t.loft([[-.032,-.002,0,.022,.042],[-.005,.008,0,.03,.05],[.024,-.002,0,.018,.032]],i,.48,10),t.box(-.014,.017,0,.032,.008,.02,10123342,.5),n.box(.016,0,0,.042,.022,.028,3159612,.48),n.tube(.038,0,0,.046,.011,c,10);for(let a of[-1,1]){let f=a*.0115;n.loft([[.018,0,f,.016,.008],[.056,0,f*.95,.011,.006],[o,0,f*.72,.006,.004]],10123342,.45,8),n.box(.052,0,f*.55,.058,.0035,.0035,c)}}else if(e==="ion"){l(-.006,.03,.015,i,12),l(.009,.022,.011,10123342,12),l(.02,.012,.006,c,12),n.tube(.014,0,0,.032,.024,3159612,12);for(let a=0;a<3;a++){let f=.024+a*.012,d=.025-a*.004;n.tube(f,0,0,.005,d,a===1?c:10123342,12)}for(let a of[-1,1]){let f=a*.011;n.tube(o*.62,0,f,o*.68,.0065,3159612,8),n.tube(o-.005,0,f,.01,.0095,c,8)}n.tube(o*.55,.011,0,o*.6,.006,5988968,8)}else if(e==="plasma"){t.loft([[-.028,-.002,0,.024,.052],[0,.006,0,.032,.056],[.018,-.002,0,.02,.042]],i,.5,10);for(let a of[-1,1]){t.box(-.006,.012,a*.022,.028,.007,.007,c);let f=a*.0105;n.tube(.014,0,f,.038,.016,1382686,10),n.tube(.03,0,f,.022,.017,10123342,10),n.tube((o+.032)/2,0,f,o-.032,.0095,3159612,10),n.tube(o-.007,0,f,.014,.013,i,10),n.tube(o-.001,0,f,.004,.009,c,10)}}else{t.box(-.014,.002,0,.036,.024,.054,i,.45),t.box(-.022,.012,0,.018,.009,.036,3159612,.5);for(let a of[-1,1]){t.loft([[-.022,-.002,a*.024,.02,.01],[.002,.001,a*.024,.032,.013],[.016,-.003,a*.024,.018,.009]],i,.6,8),t.box(-.014,.009,a*.021,.018,.004,.007,c);let f=a*.0097;n.tube(.012,0,f,.036,.015,1382686,10),n.tube(.026,0,f,.021,.016,8488325,10),n.tube((o+.032)/2,0,f,o-.032,.0085,3159612,10),n.tube(o-.006,0,f,.012,.012,5988968,10),n.tube(o,0,f,.003,.008,527376,10)}}for(let a of[-1,1])for(let f=0;f<10;f++){let d=p=>V(o,Math.cos((p+.5)*Le/10),Math.sin((p+.5)*Le/10));n.poly([V(o,0,0),d(f),d(f+1)],3159612,a<0?-91:-92)}return{...n.finish(),base:t.finish(),barrel:o,kind:e}}var ti=`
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
`;var b2=ti+`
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
}`,jr=ti+`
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
}`,Vh=jr.replace("float high=",`vec3 w=vec3(d.x*2.3,d.y*31.+curl*2.6,d.z*2.3)+offset;
  float shear=fbm(w*.8);
  stria=.54*fbm(vec3(d.x*2.7,d.y*44.+shear*4.2+curl*2.4,d.z*2.7)+offset)+.46*fbm(vec3(d.x*8.,d.y*118.+shear*11.,d.z*8.)+offset);
  float high=`).replace(".4+.2*sin(lat)+.13*sin(3.2*lat)+.4*(stria-.4)",".4+.13*sin(lat*.7+shear*2.)+.08*sin(2.3*lat+shear*3.)+.85*(stria-.45)").replace("stria*.9+.24*sin(lat*4.)+.4*clouds-.28","(stria-.36)*1.5+.12*sin(lat*1.3)+.22*(shear-.4)");if(Vh.length<jr.length+200)throw Error("Planet shader has changed");var ni=`vec2 coord(vec3 d){return vec2(atan(d.x,-d.z)*.15915494,asin(clamp(d.y,-1.,1.))*.31830989)+.5;}
`;var Hh=`
varying vec3 ray;
uniform sampler2D deepMap, globe;
uniform vec3 sun,starColor,planet,tint,surface,cloud,ringN,moon,moonB;
uniform float size, dustBands, spin,seed,moonSize,ringWidth,biome;
uniform mat3 tilt;
uniform bool screenOutput;
`+ni+`vec3 panorama(sampler2D map,vec2 uv){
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
}`;var M2=Hh.replace("vec3 bg=panorama(deepMap,uv);",`vec3 bg=panorama(deepMap,uv);
  bg=mix(vec3(dot(bg,vec3(.25,.45,.3))),bg,.6)*.74;`).replace("vec3 base=mix(sea,land,tex.r);","vec3 base=mix(sea,land,tex.r);base=mix(vec3(dot(base,vec3(.25,.6,.15))),base,.72);").replace("col+=tint*(.065*lit+","col+=mix(vec3(dot(tint,vec3(.25,.6,.15))),tint,.7)*(.065*lit+").replace("*(.52*exp(-abs(h-1.)*43.)+.14*exp(-abs(h-1.)*8.))","*(.4*exp(-abs(h-1.)*62.)+.07*exp(-abs(h-1.)*9.))");function eo(r,e=.38){let t=r.r*.2126+r.g*.7152+r.b*.0722;return r.lerp(new J(t*1.04,t,t*.95),e)}var P2=ti+`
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
}`;var C2=ni+`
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
}`;var Ht=32,ii=8,D2=`
precision highp sampler2D;
varying vec2 vUv;
uniform sampler2D depths;
uniform vec3 lo,hi,side[${Ht}],top[${Ht}],ahead[${Ht}];
uniform float layer,reach;
void main(){
  vec3 p=mix(lo,hi,vec3(vUv,layer));
  float open=0.;
  for(int i=0;i<${Ht};i++){
    vec2 at=vec2(dot(p,side[i]),dot(p,top[i]))/reach*.5+.5;
    vec2 tile=vec2(float(i%${ii}),float(i/${ii}));
    float seen=textureLod(depths,(tile+at)/vec2(${ii}.,${Ht/ii}.),0.).r;
    open+=smoothstep(-.012,.004,seen-(dot(p,ahead[i])/reach*.5+.5));
  }
  gl_FragColor=vec4(open/${Ht}.);
}`;function to(r,e){let t=r.attributes.position.array,n=r.attributes.normal.array,i=r.attributes.zone.array,s=new Map,o=Math.cos(e),c=a=>Math.round(t[a*3]*8e3)+","+Math.round(t[a*3+1]*8e3)+","+Math.round(t[a*3+2]*8e3);Array.from(i,(a,f)=>a<0||a>31?null:c(f)).forEach((a,f)=>{if(a){let d=s.get(a);d?d.push(f):s.set(a,[f])}});let h=n.slice();for(let a of s.values())for(let f of a){let d=0,p=0,A=0;for(let u of a)n[f*3]*n[u*3]+n[f*3+1]*n[u*3+1]+n[f*3+2]*n[u*3+2]<o||(d+=n[u*3],p+=n[u*3+1],A+=n[u*3+2]);let m=Math.hypot(d,p,A)||1;h[f*3]=d/m,h[f*3+1]=p/m,h[f*3+2]=A/m}n.set(h),r.attributes.normal.needsUpdate=!0}var R2=[new qe(.3,.43,.86,.8),new qe(.24,.46,.9,.76),new qe(.6,.2,.8,.7)];var I2=ni+`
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
`;var B2=Math.PI*(3-Math.sqrt(5));var Wh=`
attribute vec3 strike,origin,ink,tint,radii;
attribute vec4 wave,style;`,O2=Wh+`
varying vec3 vP,vN,vView,vInk,vTint;
varying vec4 vWave,vStyle;
varying vec3 vD;
// Is the camera within the field? Then the near half is behind the lens.
float enclosed(){
  vec3 eye=(cameraPosition-instanceMatrix[3].xyz)*mat3(instanceMatrix)/dot(instanceMatrix[0].xyz,instanceMatrix[0].xyz);
  return 1.-step(1.,length(eye/radii));
}
void main(){
  float age=wave.x,mode=wave.y,beam=wave.w,energy=style.x,reach=style.w;
  vec3 n=normalize(position/(radii*radii)),track=strike-origin;
  float along=clamp(dot(position-origin,track)/max(dot(track,track),1e-6),0.,1.);
  float d=length(position-mix(strike,origin+track*along,beam));
  // The blow pushes a dent that runs outwards as a swell.
  float speed=mix(.62,.42,energy),front=d-age*speed,wide=.05+reach*.22+age*.06;
  float swell=exp(-front*front/(wide*wide))*exp(-age*2.1)*exp(-d*d/(reach*reach)*.5);
  float dent=-exp(-d*d/(reach*reach)*9.)*exp(-age*5.)*cos(age*15.);
  float lift=(swell*.055+dent*.05)*mix(1.,.45,energy)*(.35+reach*1.7);
  if(mode>.5&&mode<1.5){
    // The torn edge curls outwards and the rest of the skin goes slack.
    float torn=d-max(0.,age-.1)*.78;
    lift+=.075*exp(-torn*torn*70.)*smoothstep(.05,.3,age)+.012*sin(d*26.-age*17.)*smoothstep(0.,.2,age);
  }else if(mode>1.5)lift=-.03*(1.-smoothstep(0.,1.5,age));
  vec4 world=instanceMatrix*vec4(position+n*lift,1.);
  gl_Position=projectionMatrix*viewMatrix*world;
  vP=position;vN=normalize(mat3(instanceMatrix)*n);vView=cameraPosition-world.xyz;
  vInk=ink;vTint=tint;vWave=wave;vStyle=style;
  // Close to the lens the skin thins out instead of filling the view.
  vD=vec3(d,enclosed(),mix(.22,1.,smoothstep(.04,.5,length(vView)/length(instanceMatrix[0].xyz))));
}`;var $2=[V(.625,.235,.28),V(.65,.3,.44),V(.63,.255,.38)],Z2=V(.625,.235,.395);var J2=new te,K2=V(),j2=V();var ev=V();var uv=new nt,pv=V(),mv=V(),Av=V(),gv=V(),xv=V(),vv=V(),yv=V(),_v=V(1,0,0),bv=V(.46,0,0),Mv=new te;var wv=V(),Sv=V();var Tv=new Kt,Ev=V();var Xh=V(0,1,0),Yh=V(1,0,0),Qh=V(0,0,1),$h=new te,Zh=new te,Jh=new te,Pv=V(),Cv=V(),Dv=V(),Rv=V(),Iv=new te;function no(r,e,t,n,i,s){i.copy(r.rot),e.y<0&&i.multiply($h.setFromAxisAngle(Yh,Math.PI)),i.multiply(Zh.setFromAxisAngle(Xh,t)),s.copy(i).multiply(Jh.setFromAxisAngle(Qh,n))}var kv=new te,Lv=new te;var Ov=V(),Fv=V(-.24,.963,.12).normalize();var gy={at:.5,each:1/3};var xy=Object.keys(Ot);var ys=[1.9,40,68,112,172];function Kh(r){let e={position:[],normal:[],color:[],nozzle:[],zone:[],tear:[]},t=V(),n=V(),i=[];for(let s of[0,1,2]){for(let{geo:o,at:c,rot:l,gun:h=0,home:a=0,end:f=1/0,scarred:d=f}of r){let p=o.attributes,A=p.zone.array;for(let m=0;m<A.length;m++)A[m]<0||(A[m]>31||m>=d?2:m>=f?1:0)!==s||(t.fromBufferAttribute(p.position,m),n.fromBufferAttribute(p.normal,m),c&&(t.applyQuaternion(l).add(c),n.applyQuaternion(l)),e.position.push(t.x,t.y,t.z),e.normal.push(n.x,n.y,n.z),e.color.push(p.color.getX(m),p.color.getY(m),p.color.getZ(m)),e.nozzle.push(p.nozzle.getX(m),p.nozzle.getY(m)),e.zone.push(h?a:A[m]),h?e.tear.push(h,0,0,0):e.tear.push(p.tear.getX(m),p.tear.getY(m),p.tear.getZ(m),p.tear.getW(m)))}i.push(e.zone.length)}return{position:new Float32Array(e.position),normal:Int8Array.from(e.normal,s=>Math.round(s*127)),color:new Float32Array(e.color),nozzle:new Float32Array(e.nozzle),zone:Float32Array.from(e.zone),tear:new Float32Array(e.tear),skin:i[0],scarred:i[1]}}var io="5-dock",_s=ze(io),jh=[0,1].map(()=>({sweep:_s.range(.8,1.2),arm:_s.range(.88,1.08),fin:_s.range(.9,1.25)}));function so({kind:r,side:e,family:t,light:n,load:i}){let s=Ot[r],o=s.rank??0,c=o&&Qn({family:t},o),l={...jh[e],side:e,sign:1-e*2,family:t,light:n,color:eo(new J(n)),ships:[],wings:[]},a=Zr({seed:io},l,o,!1,r==="bombers",o&&"small",s.pic==="m"||(s.pic??!1),i),f=[{geo:a.geo,end:a.solids.at(-1).end,scarred:a.scarred}],d=new me;if(o){let p=Jr(l),A={rot:new te},m=Object.fromEntries([...new Set(p)].map(u=>[u,Kr(l,u)]));t===1&&to(a.geo,.95),a.mounts.forEach((u,x)=>{let v=V(...u),g=new te,_=new te,w=m[p[x]];no(A,v,-Math.sign(v.z*v.y)*.12,.105,g,_),f.push({geo:w.base.geo,at:v,rot:g,gun:x+1,home:_t(c,v)},{geo:w.geo,at:v,rot:_,gun:x+1,home:_t(c,v)})})}for(let p of a.solids)d.union(p.box);return{...Kh(f),holes:a.holes,low:d.min.toArray(),high:d.max.toArray(),engines:a.engines.map(({x:p,y:A,z:m,size:u})=>({x:p,y:A,z:m,size:u})),edges:Float32Array.from((a.edges??[]).flatMap(({a:p,b:A,id:m,bit:u,normal:x})=>[p.x,p.y,p.z,A.x,A.y,A.z,m,u,x.x,x.y,x.z])),mounts:o?a.mounts:[],jets:a.thrusters.map(({x:p,y:A,z:m,dx:u,dy:x,dz:v})=>({x:p,y:A,z:m,dx:u,dy:x,dz:v})),length:o?ys[o]:ys[0]*(r==="bombers"?1.38:1)}}onmessage=({data:{id:r,...e}})=>{let t=so(e);postMessage({id:r,hull:t},[t.position.buffer,t.normal.buffer,t.color.buffer,t.nozzle.buffer,t.zone.buffer,t.tear.buffer,t.edges.buffer])};
