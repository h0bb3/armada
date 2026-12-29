var ms=1;var gs=3;var li=0,ci=1,hi=2,fi=3,di=4,ui=5,pi=6,mi=7,As=0,xs=1,vs=2;var Ei=1,Ci=2,Ri=3,Pi=4,Di=5,Ii=6,Li=7;var Bi=300;var ys=302;var un=1e3,St=1001,gi=1002;var Ni=1006;var ki=1008;var Oi=1009;var _s=1015;var Ms=1023;var Gt=2300,pn=2301,hn=2302,Ai=2303,xi=2400,vi=2401,yi=2402;var In="",Te="srgb",_i="srgb-linear",Mi="linear",fn="srgb";var bs=35044;var Ut=2e3,bi=2001;function xr(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function vr(o){return ArrayBuffer.isView(o)&&!(o instanceof DataView)}function wi(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}var ji={},mn=null;function ws(o){let e=o[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=o[1];t&&t.isStackTrace?o[0]+=" "+t.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function oe(...o){o=ws(o);let e="THREE."+o.shift();if(mn)mn("warn",e,...o);else{let t=o[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...o)}}function ne(...o){o=ws(o);let e="THREE."+o.shift();if(mn)mn("error",e,...o);else{let t=o[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...o)}}function dn(...o){let e=o.join(" ");e in ji||(ji[e]=!0,oe(...o))}var yr={[li]:li,[hi]:pi,[di]:di,[fi]:ui,[ci]:ci,[pi]:hi,[mi]:mi,[ui]:fi},ht=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}},ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],es=1234567,Ss=Math.PI/180,Fi=180/Math.PI;function qt(){let o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ue[o&255]+ue[o>>8&255]+ue[o>>16&255]+ue[o>>24&255]+"-"+ue[e&255]+ue[e>>8&255]+"-"+ue[e>>16&15|64]+ue[e>>24&255]+"-"+ue[t&63|128]+ue[t>>8&255]+"-"+ue[t>>16&255]+ue[t>>24&255]+ue[n&255]+ue[n>>8&255]+ue[n>>16&255]+ue[n>>24&255]).toLowerCase()}function X(o,e,t){return Math.max(e,Math.min(t,o))}function Ui(o,e){return(o%e+e)%e}function _r(o,e,t,n,i){return n+(o-e)*(i-n)/(t-e)}function Mr(o,e,t){return o!==e?(t-o)/(e-o):0}function zt(o,e,t){return(1-t)*o+t*e}function br(o,e,t,n){return zt(o,e,1-Math.exp(-t*n))}function wr(o,e=1){return e-Math.abs(Ui(o,e*2)-e)}function Sr(o,e,t){return o<=e?0:o>=t?1:(o=(o-e)/(t-e),o*o*(3-2*o))}function Tr(o,e,t){return o<=e?0:o>=t?1:(o=(o-e)/(t-e),o*o*o*(o*(o*6-15)+10))}function Er(o,e){return o+Math.floor(Math.random()*(e-o+1))}function Cr(o,e){return o+Math.random()*(e-o)}function Rr(o){return o*(.5-Math.random())}function Pr(o){o!==void 0&&(es=o);let e=es+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Dr(o){return o*Ss}function Ir(o){return o*Fi}function Lr(o){return o>0&&Number.isInteger(o)&&2**Math.round(Math.log2(o))===o}function Br(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function Ts(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function Nr(o,e,t,n,i){let s=Math.cos,r=Math.sin,a=s(t/2),c=r(t/2),l=s((e+n)/2),h=r((e+n)/2),f=s((e-n)/2),d=r((e-n)/2),u=s((n-e)/2),p=r((n-e)/2);switch(i){case"XYX":o.set(a*h,c*f,c*d,a*l);break;case"YZY":o.set(c*d,a*h,c*f,a*l);break;case"ZXZ":o.set(c*f,c*d,a*h,a*l);break;case"XZX":o.set(a*h,c*p,c*u,a*l);break;case"YXY":o.set(c*u,a*h,c*p,a*l);break;case"ZYZ":o.set(c*p,c*u,a*h,a*l);break;default:oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function zi(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Es(o,e){if(e.constructor===Float32Array)return o;let t=zi(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/t,-1)}function Cs(o,e){if(e.constructor===Float32Array)return o;let t=zi(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*t)}var fe={DEG2RAD:Ss,RAD2DEG:Fi,generateUUID:qt,clamp:X,euclideanModulo:Ui,mapLinear:_r,inverseLerp:Mr,lerp:zt,damp:br,pingpong:wr,smoothstep:Sr,smootherstep:Tr,randInt:Er,randFloat:Cr,randFloatSpread:Rr,seededRandom:Pr,degToRad:Dr,radToDeg:Ir,isPowerOfTwo:Lr,ceilPowerOfTwo:Br,floorPowerOfTwo:Ts,setQuaternionFromProperEuler:Nr,normalize:Cs,denormalize:Es},ge=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=X(this.x,e.x,t.x),this.y=X(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=X(this.x,e,t),this.y=X(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(X(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(X(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Y=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let c=n[i+0],l=n[i+1],h=n[i+2],f=n[i+3],d=s[r+0],u=s[r+1],p=s[r+2],m=s[r+3];if(f!==m||c!==d||l!==u||h!==p){let g=c*d+l*u+h*p+f*m;g<0&&(d=-d,u=-u,p=-p,m=-m,g=-g);let A=1-a;if(g<.9995){let y=Math.acos(g),M=Math.sin(y);A=Math.sin(A*y)/M,a=Math.sin(a*y)/M,c=c*A+d*a,l=l*A+u*a,h=h*A+p*a,f=f*A+m*a}else{c=c*A+d*a,l=l*A+u*a,h=h*A+p*a,f=f*A+m*a;let y=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=y,l*=y,h*=y,f*=y}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],f=s[r],d=s[r+1],u=s[r+2],p=s[r+3];return e[t]=a*p+h*f+c*u-l*d,e[t+1]=c*p+h*d+l*f-a*u,e[t+2]=l*p+h*u+a*d-c*f,e[t+3]=h*p-a*f-c*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,r=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),f=a(s/2),d=c(n/2),u=c(i/2),p=c(s/2);switch(r){case"XYZ":this._x=d*h*f+l*u*p,this._y=l*u*f-d*h*p,this._z=l*h*p+d*u*f,this._w=l*h*f-d*u*p;break;case"YXZ":this._x=d*h*f+l*u*p,this._y=l*u*f-d*h*p,this._z=l*h*p-d*u*f,this._w=l*h*f+d*u*p;break;case"ZXY":this._x=d*h*f-l*u*p,this._y=l*u*f+d*h*p,this._z=l*h*p+d*u*f,this._w=l*h*f-d*u*p;break;case"ZYX":this._x=d*h*f-l*u*p,this._y=l*u*f+d*h*p,this._z=l*h*p-d*u*f,this._w=l*h*f+d*u*p;break;case"YZX":this._x=d*h*f+l*u*p,this._y=l*u*f+d*h*p,this._z=l*h*p-d*u*f,this._w=l*h*f-d*u*p;break;case"XZY":this._x=d*h*f-l*u*p,this._y=l*u*f-d*h*p,this._z=l*h*p+d*u*f,this._w=l*h*f+d*u*p;break;default:oe("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],c=t[9],l=t[2],h=t[6],f=t[10],d=n+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-c)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(n>a&&n>f){let u=2*Math.sqrt(1+n-a-f);this._w=(h-c)/u,this._x=.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(a>f){let u=2*Math.sqrt(1+a-n-f);this._w=(s-l)/u,this._x=(i+r)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+f-n-a);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(X(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,r=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+r*a+i*l-s*c,this._y=i*h+r*c+s*a-n*l,this._z=s*h+r*l+n*c-i*a,this._w=r*h-n*a-i*c-s*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,s=e._z,r=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,s=-s,r=-r,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+s*t,this._w=this._w*c+r*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+s*t,this._w=this._w*c+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ts.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ts.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,r=e.y,a=e.z,c=e.w,l=2*(r*i-a*n),h=2*(a*t-s*i),f=2*(s*n-r*t);return this.x=t+c*l+r*f-a*h,this.y=n+c*h+a*l-s*f,this.z=i+c*f+s*h-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=X(this.x,e.x,t.x),this.y=X(this.y,e.y,t.y),this.z=X(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=X(this.x,e,t),this.y=X(this.y,e,t),this.z=X(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(X(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,r=t.x,a=t.y,c=t.z;return this.x=i*c-s*a,this.y=s*r-n*c,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return qn.copy(this).projectOnVector(e),this.sub(qn)}reflect(e){return this.sub(qn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(X(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qn=new C,ts=new Y,V=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,r,a,c,l)}set(e,t,n,i,s,r,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],d=n[2],u=n[5],p=n[8],m=i[0],g=i[3],A=i[6],y=i[1],M=i[4],x=i[7],_=i[2],E=i[5],R=i[8];return s[0]=r*m+a*y+c*_,s[3]=r*g+a*M+c*E,s[6]=r*A+a*x+c*R,s[1]=l*m+h*y+f*_,s[4]=l*g+h*M+f*E,s[7]=l*A+h*x+f*R,s[2]=d*m+u*y+p*_,s[5]=d*g+u*M+p*E,s[8]=d*A+u*x+p*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*r*h-t*a*l-n*s*h+n*a*c+i*s*l-i*r*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=h*r-a*l,d=a*c-h*s,u=l*s-r*c,p=t*f+n*d+i*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=f*m,e[1]=(i*l-h*n)*m,e[2]=(a*n-i*r)*m,e[3]=d*m,e[4]=(h*t-i*c)*m,e[5]=(i*s-a*t)*m,e[6]=u*m,e[7]=(n*c-l*t)*m,e[8]=(r*t-n*s)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*r+l*a)+r+e,-i*l,i*c,-i*(-l*r+c*a)+a+t,0,0,1),this}scale(e,t){return dn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xn.makeScale(e,t)),this}rotate(e){return dn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xn.makeRotation(-e)),this}translate(e,t){return dn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Xn=new V,ns=new V().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),is=new V().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kr(){let o={enabled:!0,workingColorSpace:_i,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===fn&&(i.r=Ye(i.r),i.g=Ye(i.g),i.b=Ye(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===fn&&(i.r=Tt(i.r),i.g=Tt(i.g),i.b=Tt(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===In?Mi:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return o.define({[_i]:{primaries:e,whitePoint:n,transfer:Mi,toXYZ:ns,fromXYZ:is,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Te},outputColorSpaceConfig:{drawingBufferColorSpace:Te}},[Te]:{primaries:e,whitePoint:n,transfer:fn,toXYZ:ns,fromXYZ:is,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Te}}}),o}var Se=kr();function Ye(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Tt(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}var pt,gn=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{pt===void 0&&(pt=wi("canvas")),pt.width=e.width,pt.height=e.height;let i=pt.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=pt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=wi("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Ye(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ye(t[n]/255)*255):t[n]=Ye(t[n]);return{data:t,width:e.width,height:e.height}}else return oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Or=0,An=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Or++}),this.uuid=qt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?s.push(Yn(i[r].image)):s.push(Yn(i[r]))}else s=Yn(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Yn(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?gn.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(oe("Texture: Unable to serialize Texture."),{})}var Fr=0,Qn=new C,Et=class o extends ht{constructor(e=o.DEFAULT_IMAGE,t=o.DEFAULT_MAPPING,n=St,i=St,s=Ni,r=ki,a=Ms,c=Oi,l=o.DEFAULT_ANISOTROPY,h=In){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fr++}),this.uuid=qt(),this.name="",this.source=new An(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new V,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qn).x}get height(){return this.source.getSize(Qn).y}get depth(){return this.source.getSize(Qn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){oe(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bi)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case un:e.x=e.x-Math.floor(e.x);break;case St:e.x=e.x<0?0:1;break;case gi:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case un:e.y=e.y-Math.floor(e.y);break;case St:e.y=e.y<0?0:1;break;case gi:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Et.DEFAULT_IMAGE=null;Et.DEFAULT_MAPPING=Bi;Et.DEFAULT_ANISOTROPY=1;var Oe=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,c=e.elements,l=c[0],h=c[4],f=c[8],d=c[1],u=c[5],p=c[9],m=c[2],g=c[6],A=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-m)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+m)<.1&&Math.abs(p+g)<.1&&Math.abs(l+u+A-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,x=(u+1)/2,_=(A+1)/2,E=(h+d)/4,R=(f+m)/4,B=(p+g)/4;return M>x&&M>_?M<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(M),i=E/n,s=R/n):x>_?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=E/i,s=B/i):_<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(_),n=R/s,i=B/s),this.set(n,i,s,t),this}let y=Math.sqrt((g-p)*(g-p)+(f-m)*(f-m)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(f-m)/y,this.z=(d-h)/y,this.w=Math.acos((l+u+A-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=X(this.x,e.x,t.x),this.y=X(this.y,e.y,t.y),this.z=X(this.z,e.z,t.z),this.w=X(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=X(this.x,e,t),this.y=X(this.y,e,t),this.z=X(this.z,e,t),this.w=X(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(X(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var Ne=class o{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,a,c,l,h,f,d,u,p,m,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,r,a,c,l,h,f,d,u,p,m,g)}set(e,t,n,i,s,r,a,c,l,h,f,d,u,p,m,g){let A=this.elements;return A[0]=e,A[4]=t,A[8]=n,A[12]=i,A[1]=s,A[5]=r,A[9]=a,A[13]=c,A[2]=l,A[6]=h,A[10]=f,A[14]=d,A[3]=u,A[7]=p,A[11]=m,A[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new o().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/mt.setFromMatrixColumn(e,0).length(),s=1/mt.setFromMatrixColumn(e,1).length(),r=1/mt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let d=r*h,u=r*f,p=a*h,m=a*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=u+p*l,t[5]=d-m*l,t[9]=-a*c,t[2]=m-d*l,t[6]=p+u*l,t[10]=r*c}else if(e.order==="YXZ"){let d=c*h,u=c*f,p=l*h,m=l*f;t[0]=d+m*a,t[4]=p*a-u,t[8]=r*l,t[1]=r*f,t[5]=r*h,t[9]=-a,t[2]=u*a-p,t[6]=m+d*a,t[10]=r*c}else if(e.order==="ZXY"){let d=c*h,u=c*f,p=l*h,m=l*f;t[0]=d-m*a,t[4]=-r*f,t[8]=p+u*a,t[1]=u+p*a,t[5]=r*h,t[9]=m-d*a,t[2]=-r*l,t[6]=a,t[10]=r*c}else if(e.order==="ZYX"){let d=r*h,u=r*f,p=a*h,m=a*f;t[0]=c*h,t[4]=p*l-u,t[8]=d*l+m,t[1]=c*f,t[5]=m*l+d,t[9]=u*l-p,t[2]=-l,t[6]=a*c,t[10]=r*c}else if(e.order==="YZX"){let d=r*c,u=r*l,p=a*c,m=a*l;t[0]=c*h,t[4]=m-d*f,t[8]=p*f+u,t[1]=f,t[5]=r*h,t[9]=-a*h,t[2]=-l*h,t[6]=u*f+p,t[10]=d-m*f}else if(e.order==="XZY"){let d=r*c,u=r*l,p=a*c,m=a*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=d*f+m,t[5]=r*h,t[9]=u*f-p,t[2]=p*f-u,t[6]=a*h,t[10]=m*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ur,e,zr)}lookAt(e,t,n){let i=this.elements;return ve.subVectors(e,t),ve.lengthSq()===0&&(ve.z=1),ve.normalize(),$e.crossVectors(n,ve),$e.lengthSq()===0&&(Math.abs(n.z)===1?ve.x+=1e-4:ve.z+=1e-4,ve.normalize(),$e.crossVectors(n,ve)),$e.normalize(),jt.crossVectors(ve,$e),i[0]=$e.x,i[4]=jt.x,i[8]=ve.x,i[1]=$e.y,i[5]=jt.y,i[9]=ve.y,i[2]=$e.z,i[6]=jt.z,i[10]=ve.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],d=n[9],u=n[13],p=n[2],m=n[6],g=n[10],A=n[14],y=n[3],M=n[7],x=n[11],_=n[15],E=i[0],R=i[4],B=i[8],w=i[12],T=i[1],b=i[5],P=i[9],D=i[13],z=i[2],U=i[6],$=i[10],re=i[14],te=i[3],le=i[7],v=i[11],S=i[15];return s[0]=r*E+a*T+c*z+l*te,s[4]=r*R+a*b+c*U+l*le,s[8]=r*B+a*P+c*$+l*v,s[12]=r*w+a*D+c*re+l*S,s[1]=h*E+f*T+d*z+u*te,s[5]=h*R+f*b+d*U+u*le,s[9]=h*B+f*P+d*$+u*v,s[13]=h*w+f*D+d*re+u*S,s[2]=p*E+m*T+g*z+A*te,s[6]=p*R+m*b+g*U+A*le,s[10]=p*B+m*P+g*$+A*v,s[14]=p*w+m*D+g*re+A*S,s[3]=y*E+M*T+x*z+_*te,s[7]=y*R+M*b+x*U+_*le,s[11]=y*B+M*P+x*$+_*v,s[15]=y*w+M*D+x*re+_*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],c=e[9],l=e[13],h=e[2],f=e[6],d=e[10],u=e[14],p=e[3],m=e[7],g=e[11],A=e[15],y=c*u-l*d,M=a*u-l*f,x=a*d-c*f,_=r*u-l*h,E=r*d-c*h,R=r*f-a*h;return t*(m*y-g*M+A*x)-n*(p*y-g*_+A*E)+i*(p*M-m*_+A*R)-s*(p*x-m*E+g*R)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],a=e[9],c=e[2],l=e[6],h=e[10];return t*(r*h-a*l)-n*(s*h-a*c)+i*(s*l-r*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=e[9],d=e[10],u=e[11],p=e[12],m=e[13],g=e[14],A=e[15],y=t*a-n*r,M=t*c-i*r,x=t*l-s*r,_=n*c-i*a,E=n*l-s*a,R=i*l-s*c,B=h*m-f*p,w=h*g-d*p,T=h*A-u*p,b=f*g-d*m,P=f*A-u*m,D=d*A-u*g,z=y*D-M*P+x*b+_*T-E*w+R*B;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/z;return e[0]=(a*D-c*P+l*b)*U,e[1]=(i*P-n*D-s*b)*U,e[2]=(m*R-g*E+A*_)*U,e[3]=(d*E-f*R-u*_)*U,e[4]=(c*T-r*D-l*w)*U,e[5]=(t*D-i*T+s*w)*U,e[6]=(g*x-p*R-A*M)*U,e[7]=(h*R-d*x+u*M)*U,e[8]=(r*P-a*T+l*B)*U,e[9]=(n*T-t*P-s*B)*U,e[10]=(p*E-m*x+A*y)*U,e[11]=(f*x-h*E-u*y)*U,e[12]=(a*w-r*b-c*B)*U,e[13]=(t*b-n*w+i*B)*U,e[14]=(m*M-p*_-g*y)*U,e[15]=(h*_-f*M+d*y)*U,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,r=e.x,a=e.y,c=e.z,l=s*r,h=s*a;return this.set(l*r+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*r,0,l*c-i*a,h*c+i*r,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,r=t._y,a=t._z,c=t._w,l=s+s,h=r+r,f=a+a,d=s*l,u=s*h,p=s*f,m=r*h,g=r*f,A=a*f,y=c*l,M=c*h,x=c*f,_=n.x,E=n.y,R=n.z;return i[0]=(1-(m+A))*_,i[1]=(u+x)*_,i[2]=(p-M)*_,i[3]=0,i[4]=(u-x)*E,i[5]=(1-(d+A))*E,i[6]=(g+y)*E,i[7]=0,i[8]=(p+M)*R,i[9]=(g-y)*R,i[10]=(1-(d+m))*R,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=mt.set(i[0],i[1],i[2]).length(),a=mt.set(i[4],i[5],i[6]).length(),c=mt.set(i[8],i[9],i[10]).length();s<0&&(r=-r),Pe.copy(this);let l=1/r,h=1/a,f=1/c;return Pe.elements[0]*=l,Pe.elements[1]*=l,Pe.elements[2]*=l,Pe.elements[4]*=h,Pe.elements[5]*=h,Pe.elements[6]*=h,Pe.elements[8]*=f,Pe.elements[9]*=f,Pe.elements[10]*=f,t.setFromRotationMatrix(Pe),n.x=r,n.y=a,n.z=c,this}makePerspective(e,t,n,i,s,r,a=Ut,c=!1){let l=this.elements,h=2*s/(t-e),f=2*s/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i),p,m;if(c)p=s/(r-s),m=r*s/(r-s);else if(a===Ut)p=-(r+s)/(r-s),m=-2*r*s/(r-s);else if(a===bi)p=-r/(r-s),m=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=Ut,c=!1){let l=this.elements,h=2/(t-e),f=2/(n-i),d=-(t+e)/(t-e),u=-(n+i)/(n-i),p,m;if(c)p=1/(r-s),m=r/(r-s);else if(a===Ut)p=-2/(r-s),m=-(r+s)/(r-s);else if(a===bi)p=-1/(r-s),m=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},mt=new C,Pe=new Ne,Ur=new C(0,0,0),zr=new C(1,1,1),$e=new C,jt=new C,ve=new C,ss=new Ne,rs=new Y,ft=class o{constructor(e=0,t=0,n=0,i=o.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],c=i[1],l=i[5],h=i[9],f=i[2],d=i[6],u=i[10];switch(t){case"XYZ":this._y=Math.asin(X(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-X(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(X(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-X(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(X(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-X(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ss.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ss,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rs.setFromEuler(this),this.setFromQuaternion(rs,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ft.DEFAULT_ORDER="XYZ";var xn=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Gr=0,os=new C,gt=new Y,Ve=new Ne,en=new C,Nt=new C,Vr=new C,Hr=new Y,as=new C(1,0,0),ls=new C(0,1,0),cs=new C(0,0,1),hs={type:"added"},Wr={type:"removed"},At={type:"childadded",child:null},Zn={type:"childremoved",child:null},dt=class o extends ht{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gr++}),this.uuid=qt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=o.DEFAULT_UP.clone();let e=new C,t=new ft,n=new Y,i=new C(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ne},normalMatrix:{value:new V}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=o.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=o.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gt.setFromAxisAngle(e,t),this.quaternion.multiply(gt),this}rotateOnWorldAxis(e,t){return gt.setFromAxisAngle(e,t),this.quaternion.premultiply(gt),this}rotateX(e){return this.rotateOnAxis(as,e)}rotateY(e){return this.rotateOnAxis(ls,e)}rotateZ(e){return this.rotateOnAxis(cs,e)}translateOnAxis(e,t){return os.copy(e).applyQuaternion(this.quaternion),this.position.add(os.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(as,e)}translateY(e){return this.translateOnAxis(ls,e)}translateZ(e){return this.translateOnAxis(cs,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ve.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?en.copy(e):en.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Nt.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ve.lookAt(Nt,en,this.up):Ve.lookAt(en,Nt,this.up),this.quaternion.setFromRotationMatrix(Ve),i&&(Ve.extractRotation(i.matrixWorld),gt.setFromRotationMatrix(Ve),this.quaternion.premultiply(gt.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ne("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hs),At.child=e,this.dispatchEvent(At),At.child=null):ne("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wr),Zn.child=e,this.dispatchEvent(Zn),Zn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ve.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ve.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ve),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hs),At.child=e,this.dispatchEvent(At),At.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nt,e,Vr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nt,Hr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];s(e.shapes,f)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(s(e.animations,c))}}if(t){let a=r(e.geometries),c=r(e.materials),l=r(e.textures),h=r(e.images),f=r(e.shapes),d=r(e.skeletons),u=r(e.animations),p=r(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=i,n;function r(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};dt.DEFAULT_UP=new C(0,1,0);dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rs={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Je={h:0,s:0,l:0},tn={h:0,s:0,l:0};function $n(o,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?o+(e-o)*6*t:t<1/2?e:t<2/3?o+(e-o)*6*(2/3-t):o}var q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Te){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Se.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Se.workingColorSpace){return this.r=e,this.g=t,this.b=n,Se.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Se.workingColorSpace){if(e=Ui(e,1),t=X(t,0,1),n=X(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=$n(r,s,e+1/3),this.g=$n(r,s,e),this.b=$n(r,s,e-1/3)}return Se.colorSpaceToWorking(this,i),this}setStyle(e,t=Te){function n(s){s!==void 0&&parseFloat(s)<1&&oe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:oe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Te){let n=Rs[e.toLowerCase()];return n!==void 0?this.setHex(n,t):oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ye(e.r),this.g=Ye(e.g),this.b=Ye(e.b),this}copyLinearToSRGB(e){return this.r=Tt(e.r),this.g=Tt(e.g),this.b=Tt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Te){return Se.workingToColorSpace(pe.copy(this),e),Math.round(X(pe.r*255,0,255))*65536+Math.round(X(pe.g*255,0,255))*256+Math.round(X(pe.b*255,0,255))}getHexString(e=Te){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Se.workingColorSpace){Se.workingToColorSpace(pe.copy(this),t);let n=pe.r,i=pe.g,s=pe.b,r=Math.max(n,i,s),a=Math.min(n,i,s),c,l,h=(a+r)/2;if(a===r)c=0,l=0;else{let f=r-a;switch(l=h<=.5?f/(r+a):f/(2-r-a),r){case n:c=(i-s)/f+(i<s?6:0);break;case i:c=(s-n)/f+2;break;case s:c=(n-i)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Se.workingColorSpace){return Se.workingToColorSpace(pe.copy(this),t),e.r=pe.r,e.g=pe.g,e.b=pe.b,e}getStyle(e=Te){Se.workingToColorSpace(pe.copy(this),e);let t=pe.r,n=pe.g,i=pe.b;return e!==Te?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Je),this.setHSL(Je.h+e,Je.s+t,Je.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Je),e.getHSL(tn);let n=zt(Je.h,tn.h,t),i=zt(Je.s,tn.s,t),s=zt(Je.l,tn.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pe=new q;q.NAMES=Rs;var De=new C,He=new C,Jn=new C,We=new C,xt=new C,vt=new C,fs=new C,Kn=new C,jn=new C,ei=new C,ti=new Oe,ni=new Oe,ii=new Oe,Vt=class o{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),De.subVectors(e,t),i.cross(De);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){De.subVectors(i,t),He.subVectors(n,t),Jn.subVectors(e,t);let r=De.dot(De),a=De.dot(He),c=De.dot(Jn),l=He.dot(He),h=He.dot(Jn),f=r*l-a*a;if(f===0)return s.set(0,0,0),null;let d=1/f,u=(l*c-a*h)*d,p=(r*h-a*c)*d;return s.set(1-u-p,p,u)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,We)===null?!1:We.x>=0&&We.y>=0&&We.x+We.y<=1}static getInterpolation(e,t,n,i,s,r,a,c){return this.getBarycoord(e,t,n,i,We)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,We.x),c.addScaledVector(r,We.y),c.addScaledVector(a,We.z),c)}static getInterpolatedAttribute(e,t,n,i,s,r){return ti.setScalar(0),ni.setScalar(0),ii.setScalar(0),ti.fromBufferAttribute(e,t),ni.fromBufferAttribute(e,n),ii.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(ti,s.x),r.addScaledVector(ni,s.y),r.addScaledVector(ii,s.z),r}static isFrontFacing(e,t,n,i){return De.subVectors(n,t),He.subVectors(e,t),De.cross(He).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return De.subVectors(this.c,this.b),He.subVectors(this.a,this.b),De.cross(He).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return o.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return o.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return o.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return o.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return o.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;xt.subVectors(i,n),vt.subVectors(s,n),Kn.subVectors(e,n);let c=xt.dot(Kn),l=vt.dot(Kn);if(c<=0&&l<=0)return t.copy(n);jn.subVectors(e,i);let h=xt.dot(jn),f=vt.dot(jn);if(h>=0&&f<=h)return t.copy(i);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return r=c/(c-h),t.copy(n).addScaledVector(xt,r);ei.subVectors(e,s);let u=xt.dot(ei),p=vt.dot(ei);if(p>=0&&u<=p)return t.copy(s);let m=u*l-c*p;if(m<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(vt,a);let g=h*p-u*f;if(g<=0&&f-h>=0&&u-p>=0)return fs.subVectors(s,i),a=(f-h)/(f-h+(u-p)),t.copy(i).addScaledVector(fs,a);let A=1/(g+m+d);return r=m*A,a=d*A,t.copy(n).addScaledVector(xt,r).addScaledVector(vt,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},he=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ie.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ie.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ie.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,Ie):Ie.fromBufferAttribute(s,r),Ie.applyMatrix4(e.matrixWorld),this.expandByPoint(Ie);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),nn.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),nn.copy(n.boundingBox)),nn.applyMatrix4(e.matrixWorld),this.union(nn)}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ie),Ie.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(kt),sn.subVectors(this.max,kt),yt.subVectors(e.a,kt),_t.subVectors(e.b,kt),Mt.subVectors(e.c,kt),Ke.subVectors(_t,yt),je.subVectors(Mt,_t),lt.subVectors(yt,Mt);let t=[0,-Ke.z,Ke.y,0,-je.z,je.y,0,-lt.z,lt.y,Ke.z,0,-Ke.x,je.z,0,-je.x,lt.z,0,-lt.x,-Ke.y,Ke.x,0,-je.y,je.x,0,-lt.y,lt.x,0];return!si(t,yt,_t,Mt,sn)||(t=[1,0,0,0,1,0,0,0,1],!si(t,yt,_t,Mt,sn))?!1:(rn.crossVectors(Ke,je),t=[rn.x,rn.y,rn.z],si(t,yt,_t,Mt,sn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ie).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ie).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qe[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qe[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qe[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qe[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qe[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qe[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qe[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qe[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qe),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qe=[new C,new C,new C,new C,new C,new C,new C,new C],Ie=new C,nn=new he,yt=new C,_t=new C,Mt=new C,Ke=new C,je=new C,lt=new C,kt=new C,sn=new C,rn=new C,ct=new C;function si(o,e,t,n,i){for(let s=0,r=o.length-3;s<=r;s+=3){ct.fromArray(o,s);let a=i.x*Math.abs(ct.x)+i.y*Math.abs(ct.y)+i.z*Math.abs(ct.z),c=e.dot(ct),l=t.dot(ct),h=n.dot(ct);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var se=new C,on=new ge,qr=0,ke=class extends ht{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qr++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bs,this.updateRanges=[],this.gpuType=_s,this.version=0,this._normalizationScale=e!==void 0?zi(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXY(t,on.x,on.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)se.fromBufferAttribute(this,t),se.applyMatrix3(e),this.setXYZ(t,se.x,se.y,se.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)se.fromBufferAttribute(this,t),se.applyMatrix4(e),this.setXYZ(t,se.x,se.y,se.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)se.fromBufferAttribute(this,t),se.applyNormalMatrix(e),this.setXYZ(t,se.x,se.y,se.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)se.fromBufferAttribute(this,t),se.transformDirection(e),this.setXYZ(t,se.x,se.y,se.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Es(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Cs(e,this.array)}};var vn=class extends ke{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var yn=class extends ke{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ee=class extends ke{constructor(e,t,n){super(new Float32Array(e),t,n)}},Xr=new he,Ot=new C,ri=new C,_n=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Xr.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ot.subVectors(e,this.center);let t=Ot.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ot,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ri.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ot.copy(e.center).add(ri)),this.expandByPoint(Ot.copy(e.center).sub(ri))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Yr=0,we=new Ne,oi=new dt,bt=new C,ye=new he,Ft=new he,ce=new C,ut=class o extends ht{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yr++}),this.uuid=qt(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xr(e)?yn:vn)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new V().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return we.makeRotationFromQuaternion(e),this.applyMatrix4(we),this}rotateX(e){return we.makeRotationX(e),this.applyMatrix4(we),this}rotateY(e){return we.makeRotationY(e),this.applyMatrix4(we),this}rotateZ(e){return we.makeRotationZ(e),this.applyMatrix4(we),this}translate(e,t,n){return we.makeTranslation(e,t,n),this.applyMatrix4(we),this}scale(e,t,n){return we.makeScale(e,t,n),this.applyMatrix4(we),this}lookAt(e){return oi.lookAt(e),oi.updateMatrix(),this.applyMatrix4(oi.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bt).negate(),this.translate(bt.x,bt.y,bt.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ee(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new he);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];ye.setFromBufferAttribute(s),this.morphTargetsRelative?(ce.addVectors(this.boundingBox.min,ye.min),this.boundingBox.expandByPoint(ce),ce.addVectors(this.boundingBox.max,ye.max),this.boundingBox.expandByPoint(ce)):(this.boundingBox.expandByPoint(ye.min),this.boundingBox.expandByPoint(ye.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(ye.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];Ft.setFromBufferAttribute(a),this.morphTargetsRelative?(ce.addVectors(ye.min,Ft.min),ye.expandByPoint(ce),ce.addVectors(ye.max,Ft.max),ye.expandByPoint(ce)):(ye.expandByPoint(Ft.min),ye.expandByPoint(Ft.max))}ye.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)ce.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(ce));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)ce.fromBufferAttribute(a,l),c&&(bt.fromBufferAttribute(e,l),ce.add(bt)),i=Math.max(i,n.distanceToSquared(ce))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new ke(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let a=[],c=[],l=new Uint8Array(n.count);for(let w=0;w<n.count;w++)a[w]=new C,c[w]=new C;let h=new C,f=new C,d=new C,u=new ge,p=new ge,m=new ge,g=new C,A=new C;function y(w,T,b){l[w]=l[T]=l[b]=1,h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,T),d.fromBufferAttribute(n,b),u.fromBufferAttribute(s,w),p.fromBufferAttribute(s,T),m.fromBufferAttribute(s,b),f.sub(h),d.sub(h),p.sub(u),m.sub(u);let P=1/(p.x*m.y-m.x*p.y);isFinite(P)&&(g.copy(f).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(P),A.copy(d).multiplyScalar(p.x).addScaledVector(f,-m.x).multiplyScalar(P),a[w].add(g),a[T].add(g),a[b].add(g),c[w].add(A),c[T].add(A),c[b].add(A))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let w=0,T=M.length;w<T;++w){let b=M[w],P=b.start,D=b.count;for(let z=P,U=P+D;z<U;z+=3)y(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let x=new C,_=new C,E=new C,R=new C;function B(w){E.fromBufferAttribute(i,w),R.copy(E);let T=a[w];x.copy(T),x.sub(E.multiplyScalar(E.dot(T))).normalize(),_.crossVectors(R,T);let P=_.dot(c[w])<0?-1:1;r.setXYZW(w,x.x,x.y,x.z,P)}for(let w=0,T=n.count;w<T;++w)l[w]&&B(w);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ke(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new C,s=new C,r=new C,a=new C,c=new C,l=new C,h=new C,f=new C;if(e)for(let d=0,u=e.count;d<u;d+=3){let p=e.getX(d+0),m=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,g),h.subVectors(r,s),f.subVectors(i,s),h.cross(f),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,u=t.count;d<u;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),h.subVectors(r,s),f.subVectors(i,s),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ce.fromBufferAttribute(e,t),ce.normalize(),e.setXYZ(t,ce.x,ce.y,ce.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h),u=0,p=0;for(let m=0,g=c.length;m<g;m++){a.isInterleavedBufferAttribute?u=c[m]*a.data.stride+a.offset:u=c[m]*h;for(let A=0;A<h;A++)d[p++]=l[u++]}return new ke(d,h,f)}if(this.index===null)return oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new o,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,f=l.length;h<f;h++){let d=l[h],u=e(d,n);c.push(u)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,c=r.length;a<c;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let u=l[f];h.push(u.toJSON(e.data))}h.length>0&&(i[c]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],f=s[l];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,h=r.length;l<h;l++){let f=r[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Xe=new C,ai=new C,an=new C,ln=new C,Qe=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xe)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xe.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xe.copy(this.origin).addScaledVector(this.direction,t),Xe.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ai.copy(e).add(t).multiplyScalar(.5),an.copy(t).sub(e).normalize(),ln.copy(this.origin).sub(ai);let s=e.distanceTo(t)*.5,r=-this.direction.dot(an),a=ln.dot(this.direction),c=-ln.dot(an),l=ln.lengthSq(),h=Math.abs(1-r*r),f,d,u,p;if(h>0)if(f=r*c-a,d=r*a-c,p=s*h,f>=0)if(d>=-p)if(d<=p){let m=1/h;f*=m,d*=m,u=f*(f+r*d+2*a)+d*(r*f+d+2*c)+l}else d=s,f=Math.max(0,-(r*d+a)),u=-f*f+d*(d+2*c)+l;else d=-s,f=Math.max(0,-(r*d+a)),u=-f*f+d*(d+2*c)+l;else d<=-p?(f=Math.max(0,-(-r*s+a)),d=f>0?-s:Math.min(Math.max(-s,-c),s),u=-f*f+d*(d+2*c)+l):d<=p?(f=0,d=Math.min(Math.max(-s,-c),s),u=d*(d+2*c)+l):(f=Math.max(0,-(r*s+a)),d=f>0?s:Math.min(Math.max(-s,-c),s),u=-f*f+d*(d+2*c)+l);else d=r>0?-s:s,f=Math.max(0,-(r*d+a)),u=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(ai).addScaledVector(an,d),u}intersectSphere(e,t){if(e.radius<0)return null;Xe.subVectors(e.center,this.origin);let n=Xe.dot(this.direction),i=Xe.dot(Xe)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,r,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(s=(e.min.y-d.y)*h,r=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,r=(e.min.y-d.y)*h),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),f>=0?(a=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Xe)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,f=e.x-r.x,d=e.y-r.y,u=e.z-r.z,p=t.x-r.x,m=t.y-r.y,g=t.z-r.z,A=n.x-r.x,y=n.y-r.y,M=n.z-r.z,x=Math.abs(c),_=Math.abs(l),E=Math.abs(h),R,B,w,T,b,P,D,z,U,$,re,te;if(x>=_&&x>=E?(w=c,P=f,U=p,te=A,c>=0?(R=l,B=h,T=d,b=u,D=m,z=g,$=y,re=M):(R=h,B=l,T=u,b=d,D=g,z=m,$=M,re=y)):_>=E?(w=l,P=d,U=m,te=y,l>=0?(R=h,B=c,T=u,b=f,D=g,z=p,$=M,re=A):(R=c,B=h,T=f,b=u,D=p,z=g,$=A,re=M)):(w=h,P=u,U=g,te=M,h>=0?(R=c,B=l,T=f,b=d,D=p,z=m,$=A,re=y):(R=l,B=c,T=d,b=f,D=m,z=p,$=y,re=A)),w===0)return null;let le=R/w,v=B/w,S=1/w,L=T-le*P,O=b-v*P,k=D-le*U,Z=z-v*U,W=$-le*te,K=re-v*te,ee=W*Z-K*k,be=L*K-O*W,Bt=k*O-Z*L;if(i){if(ee<0||be<0||Bt<0)return null}else if((ee<0||be<0||Bt<0)&&(ee>0||be>0||Bt>0))return null;let Hn=ee+be+Bt;if(Hn===0)return null;let Wn=S*(ee*P+be*U+Bt*te);return(Hn>0?Wn<0:Wn>0)?null:this.at(Wn/Hn,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};var Ht=class o extends ut{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(r+a,Math.PI),l=0,h=[],f=new C,d=new C,u=[],p=[],m=[],g=[];for(let A=0;A<=n;A++){let y=[],M=A/n,x=r+M*a,_=e*Math.cos(x),E=Math.sqrt(e*e-_*_),R=0;A===0&&r===0?R=.5/t:A===n&&c===Math.PI&&(R=-.5/t);for(let B=0;B<=t;B++){let w=B/t,T=i+w*s;f.x=-E*Math.cos(T),f.y=_,f.z=E*Math.sin(T),p.push(f.x,f.y,f.z),d.copy(f).normalize(),m.push(d.x,d.y,d.z),g.push(w+R,1-M),y.push(l++)}h.push(y)}for(let A=0;A<n;A++)for(let y=0;y<t;y++){let M=h[A][y+1],x=h[A][y],_=h[A+1][y],E=h[A+1][y+1];(A!==0||r>0)&&u.push(M,x,E),(A!==n-1||c<Math.PI)&&u.push(x,_,E)}this.setIndex(u),this.setAttribute("position",new Ee(p,3)),this.setAttribute("normal",new Ee(m,3)),this.setAttribute("uv",new Ee(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new o(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Ps(o){let e={};for(let t in o){e[t]={};for(let n in o[t]){let i=o[t][n];if(ds(i))i.isRenderTargetTexture?(oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(ds(i[0])){let s=[];for(let r=0,a=i.length;r<a;r++)s[r]=i[r].clone();e[t][n]=s}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Ae(o){let e={};for(let t=0;t<o.length;t++){let n=Ps(o[t]);for(let i in n)e[i]=n[i]}return e}function ds(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function wt(o,e){return!o||o.constructor===e?o:typeof e.BYTES_PER_ELEMENT=="number"?new e(o):Array.prototype.slice.call(o)}function cn(o){return o!==void 0&&o.inTangents!==void 0&&o.outTangents!==void 0}var et=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}for(;n<r;){let a=n+r>>>1;e<t[a]?r=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Mn=class extends et{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xi,endingEnd:xi}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],c=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case vi:s=e,a=2*t-n;break;case yi:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case vi:r=e,c=2*n-t;break;case yi:r=1,c=n+i[1]-i[0];break;default:r=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(n-t)/(i-t),m=p*p,g=m*p,A=-d*g+2*d*m-d*p,y=(1+d)*g+(-1.5-2*d)*m+(-.5+d)*p+1,M=(-1-u)*g+(1.5+u)*m+.5*p,x=u*g-u*m;for(let _=0;_!==a;++_)s[_]=A*r[h+_]+y*r[l+_]+M*r[c+_]+x*r[f+_];return s}},bn=class extends et{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),f=1-h;for(let d=0;d!==a;++d)s[d]=r[l+d]*f+r[c+d]*h;return s}},wn=class extends et{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Sn=class extends et{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-t)/(i-t),m=1-p;for(let g=0;g!==a;++g)s[g]=r[l+g]*m+r[c+g]*p;return s}let d=a*2,u=e-1;for(let p=0;p!==a;++p){let m=r[l+p],g=r[c+p],A=u*d+p*2,y=f[A],M=f[A+1],x=e*d+p*2,_=h[x],E=h[x+1],R=Zr(n,t,y,_,i);s[p]=Ds(R,m,M,E,g)}return s}};function Ds(o,e,t,n,i){let s=1-o;return s*s*s*e+3*s*s*o*t+3*s*o*o*n+o*o*o*i}function Qr(o,e,t,n,i){let s=1-o;return 3*s*s*(t-e)+6*s*o*(n-t)+3*o*o*(i-n)}function Zr(o,e,t,n,i){let s=(o-e)/(i-e);for(let r=0;r<8;r++){let a=Ds(s,e,t,n,i)-o;if(Math.abs(a)<1e-10)break;let c=Qr(s,e,t,n,i);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-a/c))}return s}var _e=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wt(t,this.TimeBufferType),this.values=wt(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:wt(e.times,Array),values:wt(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),cn(e.settings)&&(n.settings={inTangents:wt(e.settings.inTangents,Array),outTangents:wt(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wn(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bn(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mn(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Sn(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Gt:t=this.InterpolantFactoryMethodDiscrete;break;case pn:t=this.InterpolantFactoryMethodLinear;break;case hn:t=this.InterpolantFactoryMethodSmooth;break;case Ai:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return oe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gt;case this.InterpolantFactoryMethodLinear:return pn;case this.InterpolantFactoryMethodSmooth:return hn;case this.InterpolantFactoryMethodBezier:return Ai}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;cn(this.settings)&&(us(this.settings.inTangents,e),us(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;cn(this.settings)&&(ps(this.settings.inTangents,e),ps(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<e;)++s;for(;r!==-1&&n[r]>t;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ne("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(ne("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){ne("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(r!==null&&r>c){ne("KeyframeTrack: Out of order keys.",this,a,c,r),e=!1;break}r=c}if(i!==void 0&&vr(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){ne("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===hn,s=e.length-1,r=1;for(let a=1;a<s;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{let f=a*n,d=f-n,u=f+n;for(let p=0;p!==n;++p){let m=t[f+p];if(m!==t[d+p]||m!==t[u+p]){c=!0;break}}}if(c){if(a!==r){e[r]=e[a];let f=a*n,d=r*n;for(let u=0;u!==n;++u)t[d+u]=t[f+u]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,c=r*n,l=0;l!==n;++l)t[c+l]=t[a+l];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,cn(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function us(o,e){for(let t=0,n=o.length;t!==n;t+=2)o[t]+=e}function ps(o,e){for(let t=0,n=o.length;t!==n;t+=2)o[t]*=e}_e.prototype.ValueTypeName="";_e.prototype.TimeBufferType=Float32Array;_e.prototype.ValueBufferType=Float32Array;_e.prototype.DefaultInterpolation=pn;var tt=class extends _e{constructor(e,t,n){super(e,t,n)}};tt.prototype.ValueTypeName="bool";tt.prototype.ValueBufferType=Array;tt.prototype.DefaultInterpolation=Gt;tt.prototype.InterpolantFactoryMethodLinear=void 0;tt.prototype.InterpolantFactoryMethodSmooth=void 0;var Tn=class extends _e{constructor(e,t,n,i){super(e,t,n,i)}};Tn.prototype.ValueTypeName="color";var En=class extends _e{constructor(e,t,n,i){super(e,t,n,i)}};En.prototype.ValueTypeName="number";var Cn=class extends et{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)Y.slerpFlat(s,0,r,l-a,r,l,c);return s}},Wt=class extends _e{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Cn(this.times,this.values,this.getValueSize(),e)}};Wt.prototype.ValueTypeName="quaternion";Wt.prototype.InterpolantFactoryMethodSmooth=void 0;var nt=class extends _e{constructor(e,t,n){super(e,t,n)}};nt.prototype.ValueTypeName="string";nt.prototype.ValueBufferType=Array;nt.prototype.DefaultInterpolation=Gt;nt.prototype.InterpolantFactoryMethodLinear=void 0;nt.prototype.InterpolantFactoryMethodSmooth=void 0;var Rn=class extends _e{constructor(e,t,n,i){super(e,t,n,i)}};Rn.prototype.ValueTypeName="vector";var Pn=class{constructor(e,t,n){let i=this,s=!1,r=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,r,a),s=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,a),r===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let u=l[f],p=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Is=new Pn,Dn=class{constructor(e){this.manager=e!==void 0?e:Is,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Dn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gi="\\[\\]\\.:\\/",$r=new RegExp("["+Gi+"]","g"),Vi="[^"+Gi+"]",Jr="[^"+Gi.replace("\\.","")+"]",Kr=/((?:WC+[\/:])*)/.source.replace("WC",Vi),jr=/(WCOD+)?/.source.replace("WCOD",Jr),eo=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vi),to=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vi),no=new RegExp("^"+Kr+jr+eo+to+"$"),io=["material","materials","bones","map"],Si=class{constructor(e,t,n){let i=n||j.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},j=class o{constructor(e,t,n){this.path=t,this.parsedPath=n||o.parseTrackName(t),this.node=o.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new o.Composite(e,t,n):new o(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($r,"")}static parseTrackName(e){let t=no.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);io.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=o.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;ne("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};j.Composite=Si;j.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};j.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};j.prototype.GetterByBindingType=[j.prototype._getValue_direct,j.prototype._getValue_array,j.prototype._getValue_arrayElement,j.prototype._getValue_toArray];j.prototype.SetterByBindingTypeAndVersioning=[[j.prototype._setValue_direct,j.prototype._setValue_direct_setNeedsUpdate,j.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[j.prototype._setValue_array,j.prototype._setValue_array_setNeedsUpdate,j.prototype._setValue_array_setMatrixWorldNeedsUpdate],[j.prototype._setValue_arrayElement,j.prototype._setValue_arrayElement_setNeedsUpdate,j.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[j.prototype._setValue_fromArray,j.prototype._setValue_fromArray_setNeedsUpdate,j.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Jc=new Float32Array(1);var Ti=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");var yo=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_o=`#ifdef USE_ALPHAHASH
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
#endif`,Mo=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bo=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wo=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,So=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,To=`#ifdef USE_AOMAP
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
#endif`,Eo=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Co=`#ifdef USE_BATCHING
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
#endif`,Ro=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Po=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Do=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Io=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lo=`#ifdef USE_IRIDESCENCE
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
#endif`,Bo=`#ifdef USE_BUMPMAP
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
#endif`,No=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ko=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Oo=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fo=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Uo=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zo=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Go=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vo=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ho=`#define PI 3.141592653589793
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
} // validated`,Wo=`vec3 transformedNormal = objectNormal;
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
#endif`,qo=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xo=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yo=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qo=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zo="gl_FragColor = linearToOutputTexel( gl_FragColor );",$o=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jo=`#ifdef USE_ENVMAP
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
#endif`,Ko=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,jo=`#ifdef USE_ENVMAP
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
#endif`,ea=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ta=`#ifdef USE_ENVMAP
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
#endif`,na=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ia=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sa=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ra=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,oa=`#ifdef USE_GRADIENTMAP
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
}`,aa=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,la=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ca=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ha=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,fa=`#ifdef USE_ENVMAP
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
#endif`,da=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ua=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pa=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ma=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ga=`PhysicalMaterial material;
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
#endif`,Aa=`uniform sampler2D dfgLUT;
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
}`,xa=`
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
#endif`,va=`#if defined( RE_IndirectDiffuse )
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
#endif`,ya=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_a=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ma=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ba=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wa=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sa=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ta=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ea=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ca=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ra=`#if defined( USE_POINTS_UV )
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
#endif`,Pa=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Da=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ia=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,La=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ba=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Na=`#ifdef USE_MORPHTARGETS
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
#endif`,ka=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Oa=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fa=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ua=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,za=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ga=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Va=`#ifdef USE_NORMALMAP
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
#endif`,Ha=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wa=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qa=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xa=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ya=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qa=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Za=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$a=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ja=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ka=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ja=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,el=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,il=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sl=`float getShadowMask() {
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
}`,rl=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ol=`#ifdef USE_SKINNING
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
#endif`,al=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ll=`#ifdef USE_SKINNING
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
#endif`,cl=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hl=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fl=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dl=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ul=`#ifdef USE_TRANSMISSION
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
#endif`,pl=`#ifdef USE_TRANSMISSION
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
#endif`,ml=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Al=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xl=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vl=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yl=`uniform sampler2D t2D;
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
}`,_l=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ml=`uniform float backgroundBlurriness;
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
}`,bl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wl=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sl=`#include <common>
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
}`,Tl=`#if DEPTH_PACKING == 3200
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
}`,El=`#define DISTANCE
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
}`,Cl=`#define DISTANCE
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
}`,Rl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pl=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dl=`uniform float scale;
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
}`,Il=`uniform vec3 diffuse;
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
}`,Ll=`#include <common>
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
}`,Bl=`uniform vec3 diffuse;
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
}`,Nl=`#define LAMBERT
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
}`,kl=`#define LAMBERT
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
}`,Ol=`#define MATCAP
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
}`,Fl=`#define MATCAP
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
}`,Ul=`#define NORMAL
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
}`,zl=`#define NORMAL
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
}`,Gl=`#define PHONG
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
}`,Vl=`#define PHONG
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
}`,Hl=`#define STANDARD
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
}`,Wl=`#define STANDARD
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
}`,ql=`#define TOON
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
}`,Xl=`#define TOON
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
}`,Yl=`uniform float size;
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
}`,Ql=`uniform vec3 diffuse;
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
}`,Zl=`#include <common>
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
}`,$l=`uniform vec3 color;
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
}`,Jl=`uniform float rotation;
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
}`,Kl=`uniform vec3 diffuse;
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
}`,Q={alphahash_fragment:yo,alphahash_pars_fragment:_o,alphamap_fragment:Mo,alphamap_pars_fragment:bo,alphatest_fragment:wo,alphatest_pars_fragment:So,aomap_fragment:To,aomap_pars_fragment:Eo,batching_pars_vertex:Co,batching_vertex:Ro,begin_vertex:Po,beginnormal_vertex:Do,bsdfs:Io,iridescence_fragment:Lo,bumpmap_pars_fragment:Bo,clipping_planes_fragment:No,clipping_planes_pars_fragment:ko,clipping_planes_pars_vertex:Oo,clipping_planes_vertex:Fo,color_fragment:Uo,color_pars_fragment:zo,color_pars_vertex:Go,color_vertex:Vo,common:Ho,defaultnormal_vertex:Wo,displacementmap_pars_vertex:qo,displacementmap_vertex:Xo,emissivemap_fragment:Yo,emissivemap_pars_fragment:Qo,colorspace_fragment:Zo,colorspace_pars_fragment:$o,envmap_fragment:Jo,envmap_common_pars_fragment:Ko,envmap_pars_fragment:jo,envmap_pars_vertex:ea,envmap_physical_pars_fragment:fa,envmap_vertex:ta,fog_vertex:na,fog_pars_vertex:ia,fog_fragment:sa,fog_pars_fragment:ra,gradientmap_pars_fragment:oa,lightmap_pars_fragment:aa,lights_lambert_fragment:la,lights_lambert_pars_fragment:ca,lights_pars_begin:ha,lights_toon_fragment:da,lights_toon_pars_fragment:ua,lights_phong_fragment:pa,lights_phong_pars_fragment:ma,lights_physical_fragment:ga,lights_physical_pars_fragment:Aa,lights_fragment_begin:xa,lights_fragment_maps:va,lights_fragment_end:ya,lightprobes_pars_fragment:_a,logdepthbuf_fragment:Ma,logdepthbuf_pars_fragment:ba,logdepthbuf_pars_vertex:wa,logdepthbuf_vertex:Sa,map_fragment:Ta,map_pars_fragment:Ea,map_particle_fragment:Ca,map_particle_pars_fragment:Ra,metalnessmap_fragment:Pa,metalnessmap_pars_fragment:Da,morphinstance_vertex:Ia,morphcolor_vertex:La,morphnormal_vertex:Ba,morphtarget_pars_vertex:Na,morphtarget_vertex:ka,normal_fragment_begin:Oa,normal_fragment_maps:Fa,normal_pars_fragment:Ua,normal_pars_vertex:za,normal_vertex:Ga,normalmap_pars_fragment:Va,clearcoat_normal_fragment_begin:Ha,clearcoat_normal_fragment_maps:Wa,clearcoat_pars_fragment:qa,iridescence_pars_fragment:Xa,opaque_fragment:Ya,packing:Qa,premultiplied_alpha_fragment:Za,project_vertex:$a,dithering_fragment:Ja,dithering_pars_fragment:Ka,roughnessmap_fragment:ja,roughnessmap_pars_fragment:el,shadowmap_pars_fragment:tl,shadowmap_pars_vertex:nl,shadowmap_vertex:il,shadowmask_pars_fragment:sl,skinbase_vertex:rl,skinning_pars_vertex:ol,skinning_vertex:al,skinnormal_vertex:ll,specularmap_fragment:cl,specularmap_pars_fragment:hl,tonemapping_fragment:fl,tonemapping_pars_fragment:dl,transmission_fragment:ul,transmission_pars_fragment:pl,uv_pars_fragment:ml,uv_pars_vertex:gl,uv_vertex:Al,worldpos_vertex:xl,background_vert:vl,background_frag:yl,backgroundCube_vert:_l,backgroundCube_frag:Ml,cube_vert:bl,cube_frag:wl,depth_vert:Sl,depth_frag:Tl,distance_vert:El,distance_frag:Cl,equirect_vert:Rl,equirect_frag:Pl,linedashed_vert:Dl,linedashed_frag:Il,meshbasic_vert:Ll,meshbasic_frag:Bl,meshlambert_vert:Nl,meshlambert_frag:kl,meshmatcap_vert:Ol,meshmatcap_frag:Fl,meshnormal_vert:Ul,meshnormal_frag:zl,meshphong_vert:Gl,meshphong_frag:Vl,meshphysical_vert:Hl,meshphysical_frag:Wl,meshtoon_vert:ql,meshtoon_frag:Xl,points_vert:Yl,points_frag:Ql,shadow_vert:Zl,shadow_frag:$l,sprite_vert:Jl,sprite_frag:Kl},N={common:{diffuse:{value:new q(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new V}},envmap:{envMap:{value:null},envMapRotation:{value:new V},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new V}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new V}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new V},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new V},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new V},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new V}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new V}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new V}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new q(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0},uvTransform:{value:new V}},sprite:{diffuse:{value:new q(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}}},Ls={basic:{uniforms:Ae([N.common,N.specularmap,N.envmap,N.aomap,N.lightmap,N.fog]),vertexShader:Q.meshbasic_vert,fragmentShader:Q.meshbasic_frag},lambert:{uniforms:Ae([N.common,N.specularmap,N.envmap,N.aomap,N.lightmap,N.emissivemap,N.bumpmap,N.normalmap,N.displacementmap,N.fog,N.lights,{emissive:{value:new q(0)},envMapIntensity:{value:1}}]),vertexShader:Q.meshlambert_vert,fragmentShader:Q.meshlambert_frag},phong:{uniforms:Ae([N.common,N.specularmap,N.envmap,N.aomap,N.lightmap,N.emissivemap,N.bumpmap,N.normalmap,N.displacementmap,N.fog,N.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Q.meshphong_vert,fragmentShader:Q.meshphong_frag},standard:{uniforms:Ae([N.common,N.envmap,N.aomap,N.lightmap,N.emissivemap,N.bumpmap,N.normalmap,N.displacementmap,N.roughnessmap,N.metalnessmap,N.fog,N.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag},toon:{uniforms:Ae([N.common,N.aomap,N.lightmap,N.emissivemap,N.bumpmap,N.normalmap,N.displacementmap,N.gradientmap,N.fog,N.lights,{emissive:{value:new q(0)}}]),vertexShader:Q.meshtoon_vert,fragmentShader:Q.meshtoon_frag},matcap:{uniforms:Ae([N.common,N.bumpmap,N.normalmap,N.displacementmap,N.fog,{matcap:{value:null}}]),vertexShader:Q.meshmatcap_vert,fragmentShader:Q.meshmatcap_frag},points:{uniforms:Ae([N.points,N.fog]),vertexShader:Q.points_vert,fragmentShader:Q.points_frag},dashed:{uniforms:Ae([N.common,N.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Q.linedashed_vert,fragmentShader:Q.linedashed_frag},depth:{uniforms:Ae([N.common,N.displacementmap]),vertexShader:Q.depth_vert,fragmentShader:Q.depth_frag},normal:{uniforms:Ae([N.common,N.bumpmap,N.normalmap,N.displacementmap,{opacity:{value:1}}]),vertexShader:Q.meshnormal_vert,fragmentShader:Q.meshnormal_frag},sprite:{uniforms:Ae([N.sprite,N.fog]),vertexShader:Q.sprite_vert,fragmentShader:Q.sprite_frag},background:{uniforms:{uvTransform:{value:new V},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Q.background_vert,fragmentShader:Q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new V}},vertexShader:Q.backgroundCube_vert,fragmentShader:Q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Q.cube_vert,fragmentShader:Q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Q.equirect_vert,fragmentShader:Q.equirect_frag},distance:{uniforms:Ae([N.common,N.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Q.distance_vert,fragmentShader:Q.distance_frag},shadow:{uniforms:Ae([N.lights,N.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:Q.shadow_vert,fragmentShader:Q.shadow_frag}};Ls.physical={uniforms:Ae([Ls.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new V},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new V},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new V},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new V},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new V},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new V},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new V},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new V},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new V},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new V},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new V},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new V},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new V}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag};var jl=new V;jl.set(-1,0,0,0,1,0,0,0,1);var cm={[Ei]:"LINEAR_TONE_MAPPING",[Ci]:"REINHARD_TONE_MAPPING",[Ri]:"CINEON_TONE_MAPPING",[Pi]:"ACES_FILMIC_TONE_MAPPING",[Ii]:"AGX_TONE_MAPPING",[Li]:"NEUTRAL_TONE_MAPPING",[Di]:"CUSTOM_TONE_MAPPING"};var hm=new Float32Array(16),fm=new Float32Array(9),dm=new Float32Array(4);var um={[Ei]:"Linear",[Ci]:"Reinhard",[Ri]:"Cineon",[Pi]:"ACESFilmic",[Ii]:"AgX",[Li]:"Neutral",[Di]:"Custom"};var pm={[ms]:"SHADOWMAP_TYPE_PCF",[gs]:"SHADOWMAP_TYPE_VSM"};var mm={[ys]:"ENVMAP_MODE_REFRACTION"};var gm={[As]:"ENVMAP_BLENDING_MULTIPLY",[xs]:"ENVMAP_BLENDING_MIX",[vs]:"ENVMAP_BLENDING_ADD"};var ec=new V;ec.set(-1,0,0,0,1,0,0,0,1);var Am=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);var{sin:vm,cos:ym,sqrt:_m,abs:Mm,max:bm,min:wm,exp:Sm}=Math;var Dm=new C;var{exp:Im,sin:Lm,cos:Bm,sqrt:Nm,abs:km,hypot:Om,min:Fm,max:Um}=Math;var Le=(o,e,t)=>new C(o,e,t),{smoothstep:qm}=fe;function Xt(o,e){return{cuts:[-.302,-.074,.119,.306],slope:o.family?-.3:.23,width:(o.family?[0,.052,.064,.08,.096]:[0,.038,.047,.069,.073])[e],top:[0,.035,.043,.058,.052][e]}}var tc=o=>o.x,ks=o=>o.y,Hi=o=>o.z,Os=16,Fs=32,Us=64;function Ln(o,e,t,n){let i=!1,s=!1;for(let l of o)for(let h of l)e(h)<t?i=!0:s=!0;if(!s)return[o,[]];if(!i)return[[],o];let r=[],a=[],c=[];for(let l of o){let h=[],f=[],d=l.at(-1),u=e(d)-t;for(let p of l){let m=e(p)-t;if(u<0!=m<0){let g=d.clone().lerp(p,u/(u-m));g.seam=n|d.seam&p.seam,h.push(g),f.push(g),c.push(g)}(m<0?h:f).push(p),d=p,u=m}h.length>2&&(h.interior=l.interior,r.push(h)),f.length>2&&(f.interior=l.interior,a.push(f))}if(c.length>=3){let l=Le();for(let d of c)l.add(d);l.divideScalar(c.length);let h=e===Hi?d=>Math.atan2(d.y-l.y,d.x-l.x):e===ks?d=>Math.atan2(d.x-l.x,d.z-l.z):d=>Math.atan2(d.z-l.z,d.y-l.y);c.sort((d,u)=>h(d)-h(u));let f=[...c].reverse();f.interior=c.interior=n,r.push(c),a.push(f)}return[r,a]}function Ns(o,e,t){let n=o%4;return e===Us?Le(0,n===3?-1:1,0):e===Os?Le(0,0,n===1?1:-1):e===Fs?Le(0,0,n===2?-1:1):Le(1,t,-.14).normalize().multiplyScalar(e===1<<(o>>2)?1:-1)}function nc(o,e,t,n){let i=e.interior;if(!i&&!e.some((a,c)=>a.seam&e[(c+1)%e.length].seam))return e;let s=Le(),r=[s];for(let a=0;a<e.length;a++){let c=e[a],l=e[(a+1)%e.length],h=c.seam&l.seam;if(s.add(c),r.push(c),!h)continue;let f=c.distanceTo(l);!i&&f>.009&&o.edges.push({a:c,b:l,id:t,bit:h,steps:Math.ceil(f/o.pitch),color:n,normal:Ns(t,h,o.layout.slope)});let d=Math.ceil(f/o.pitch);for(let u=1;u<d;u++){let p=c.clone().lerp(l,u/d);p.seam=h,r.push(p)}}return s.divideScalar(e.length),i&&(s.seam=i,s.bend=Ns(t,i,o.layout.slope).multiplyScalar(-.018)),r.push(r[1]),r}function zs(o,e){for(let{a:t,b:n,id:i,bit:s,normal:r}of o.edges){let a=t.distanceTo(n);if(a<.021||e()>.29)continue;let c=Le().subVectors(n,t).normalize(),l=Le().crossVectors(r,c).normalize(),h=Le().lerpVectors(t,n,e.range(.31,.69)),f=e.range(.022,.067),d=Math.min(a*.47,e.range(.007,.022)),u=e.range(-1.72,1.72),p=e.range(.81,2.4),m;for(let g=0;g<=5;g++){let A=[];for(let y of[-1,1]){let M=g/5*(y===1?.79:1),x=M*p,_=y*d*.5*(1-M*.39),E=h.clone().addScaledVector(c,_).addScaledVector(r,-M*.008);E.seam=s,g&&(E.bend=Le().addScaledVector(r,M*.008+f*Math.sin(x)/p).addScaledVector(l,f*(1-Math.cos(x))/p+_*Math.sin(M*u)).addScaledVector(c,_*(Math.cos(M*u)-1)),E.heat=g===5?.93:.22),A.push(E)}if(m){let y=[m[0],m[1],A[1],A[0]];o.poly(y,6910071,i,s),o.poly(y.reverse(),4539205,i,s)}m=A}}}function Gs(o,e,t,n){let{cuts:i,width:s,top:r,slope:a}=o.layout,c=h=>tc(h)+a*h.y-.14*h.z;function l(h,f){for(let d of h)o.poly(nc(o,d,f,t),d.interior?2697002:t,f,d.interior)}if(n.length===2&&n[1][0]-n[0][0]<.061&&n[0][3]<.048&&n[0][4]<.066){let h=n[0],f=n[1],d=(h[0]+f[0])*.5,u=(h[1]+f[1])*.5,p=(h[2]+f[2])*.5,m=0;for(;m<4&&d+a*u-.14*p>i[m];)m++;l(e,m*4+(p<-s?1:p>s?2:u>r?3:0));return}for(let h=0;h<5&&e.length;h++){let[f,d]=h===4?[e,[]]:Ln(e,c,i[h],1<<h);if(e=d,!f.length)continue;let[u,p]=Ln(f,Hi,-s,Os),[m,g]=Ln(p,Hi,s,Fs),[A,y]=Ln(m,ks,r,Us);l(A,h*4),l(u,h*4+1),l(g,h*4+2),l(y,h*4+3)}}var Xm=Le();function it({cuts:o,width:e,top:t,slope:n},i){let s=0;for(;s<4&&i.x+n*i.y-.14*i.z>o[s];)s++;return s*4+(i.z<-e?1:i.z>e?2:i.y>t?3:0)}var Bn=(o,e,t)=>new C(o,e,t),{smoothstep:$m}=fe;var Jm=Bn(.56,.82,-.48).normalize(),Km=new Y;function Vs(o,e){for(let{a:t,b:n,box:i}of o){if(!i.containsPoint(e))continue;let s=(e.x-t[0].x)/(n[0].x-t[0].x),r=!0,a=0,c=0;for(let l=0;l<=t.length;l++){let h=l%t.length,f=t[h].y+(n[h].y-t[h].y)*s-e.y,d=t[h].z+(n[h].z-t[h].z)*s-e.z;if(a*d-c*f<0){r=!1;break}a=f,c=d}if(r)return!0}return!1}function Hs(o,e){let{radius:t,center:n}=e,i=new Ht(t,112,64),s=i.attributes.position,r=i.index.array,a=[],c=[],l=o.sections;for(let d=0;d<s.count;d++){let u=Bn().fromBufferAttribute(s,d).add(n);u.inside=Vs(l,u),a.push(u)}let h=Bn();function f(d,u){let p=Bn(),m=0,g=1;for(let A=0;A<7;A++){let y=(m+g)*.5;p.lerpVectors(d,u,y),Vs(l,p)===d.inside?m=y:g=y}return p}for(let d=0;d<r.length;d+=3){let u=a[r[d]],p=a[r[d+2]],m=a[r[d+1]];if(!u.inside&&!p.inside&&!m.inside)continue;let g=[],A=m,y;for(let x of[u,p,m])x.inside!==A.inside&&(y=f(A,x),g.push(y)),x.inside&&g.push(x),A=x;let M=it(o.layout,h.copy(u).add(p).add(m).divideScalar(3));y&&c.push({point:y,zone:M}),o.poly(g,4535603,-1-M)}return i.dispose(),c}var{smoothstep:tg,clamp:ng}=fe,ic=(o,e,t)=>new C(o,e,t);var ig=ic();var{clamp:lg,lerp:cg,smoothstep:hg}=fe,Be=(o,e,t)=>new C(o,e,t);var fg=new Y,dg=Be(),ug=Be(),pg=Be();var mg=Be(),gg=Be(),Ag=Be();var xg=1/1.55;var vg=Be(),yg=Be(),_g=Be(),Mg=Be();var bg=Be();var{clamp:Eg,smoothstep:Cg}=fe,Ct=(o,e,t)=>new C(o,e,t);var sc=176;var rc=Ct(),oc=Ct(),Rg=Ct();var Pg=Ct(),Dg=Ct(),ac={bank:0,yaw:0,pitch:0,charge:0,turn:0,run:Ct()};var Ig=new Float32Array(sc*3);var{clamp:Hg}=fe,xe=(o,e,t)=>new C(o,e,t);var Wg=new Y,qg=xe(),Xg=xe(),Yg=xe(),Qg=xe(),Zg=xe(),$g=xe(),Jg=xe(),Kg=xe(),jg=xe(),eA=xe(),tA=xe(),nA=xe();var iA=xe();var sA=xe(),rA=xe();var{clamp:vA}=fe,st=(o,e,t)=>new C(o,e,t),yA=st(),_A=st(),MA=st(),bA=st(),wA=st();var SA=st(),TA=st(),EA=st();var I=(o,e,t)=>new C(o,e,t),{clamp:Qt,lerp:Xs,smoothstep:qi}=fe,Ce=Math.PI*2;function dc(o){let e=2166136261;for(let t=0;t<o.length;t++)e=Math.imul(e^o.charCodeAt(t),16777619);return e>>>0}function Fe(o){let e=dc(o),t=()=>{let n=e+=1831565813;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296};return t.pick=n=>n[Math.floor(t()*n.length)],t.range=(n,i)=>n+(i-n)*t(),t}var KA=new ft(0,0,0,"YXZ"),jA=I();var e1=I(),t1=I(),n1=I();var i1=I(),s1=I(),r1=I();var uc=[null,{W:.066,H:.05,nose:.5,beam:[[-.46,.8],[-.3,1],[-.02,.88],[.16,.5],[.5,.3]],high:[[-.46,.8],[-.2,1],[.1,.9],[.3,.66],[.5,.42]]},{W:.08,H:.058,nose:.515,beam:[[-.46,.85],[-.28,1.08],[-.05,.82],[.14,.6],[.24,.62],[.34,1.42],[.45,1.36],[.515,.94]],high:[[-.46,.84],[-.25,1.04],[.1,.8],[.24,.78],[.36,.86],[.515,.5]]},{W:.112,H:.08,nose:.35,beam:[[-.46,.82],[-.25,1.02],[.1,1.04],[.27,.86],[.35,.56]],high:[[-.46,.86],[-.2,1],[.12,.92],[.3,.66],[.35,.5]]},{W:.096,H:.062,nose:.5,beam:[[-.46,.96],[-.25,1.06],[.1,.92],[.36,.62],[.5,.36]],high:[[-.46,.9],[-.2,1],[.2,.92],[.4,.62],[.5,.4]]}];function Ys(o,e){let t=1;for(;t<o.length-1&&o[t][0]<e;)t++;let[n,i]=o[t-1],[s,r]=o[t];return Xs(i,r,Qt((e-n)/(s-n),0,1))}function Qs(o,e,t,n,i=!1){let s=i==="carrier";s&&(i=!1);let r=o.box.bind(o),a=o.loft.bind(o),c=uc[t],l=c.W*e.arm,h=c.H,f=e.color.clone().lerp(new q(1,.92,.79),.64).multiplyScalar(2.6),d=i?11844276:n.pick([8488325,5988968,6910071,7566186]),u=i?2062922:n.pick([7487539,10123342,6046261,4150627]),p=new q(.25,1,.5).multiplyScalar(2.4),m=v=>h*Ys(c.high,v),g=v=>l*Ys(c.beam,v),A=v=>{v(-1),v(1)},y=[-.458,-.3,-.05,.12,.25,.35,c.nose].filter((v,S,L)=>!S||v>L[S-1]&&v<=c.nose);a(y.map(v=>[v,0,0,m(v)*1.38,g(v)*1.6]),3159612,.48);let M=t>2?11:9,x=(c.nose-.004+.427)/M;for(let v=0;v<M;v++){let S=-.427+v*x,L=S+x-.006,O=(S+L)/2,k=v===3?u:n.pick([d,d,5988968,8488325]),Z=(W,K)=>[W,-.002,0,m(W)*1.68*K,g(W)*1.81*K];a([Z(S,.92),Z(S+.007,1),Z(O,1.012),Z(L-.007,1),Z(L,.896)],k,.63),A(W=>{let K=g(O)*.67*W;r(O,m(O)*.7,K,x*.6,.014,.015,3159612);for(let ee=0;ee<4;ee++)r(S+.018+ee*.013,m(S)*.78,K,.007,.012,.014,ee===1?5988968:1382686)})}A(v=>{for(let S=0;S<14;S++){let L=-.396+S*.052;if(L>c.nose-.05)break;let O=g(L)*v;if(r(L,-.004,O*.89,.05,m(L)*.32,.017,527376),r(L,.008,O*.946,.049,.003,.012,5988968),S%3&&r(L+.006,7e-4,O*.98,.026,.0018,.003,f),t>1)for(let k=0;k<4;k++)r(L-.021+k*.014,-.003,O*.99,.003,m(L)*.24,.004,k%2?5988968:3159612)}});let _=(v,S,L,O,k,Z=d)=>{a([[v-k*.5,S,L,O*1.5,O*1.5],[v-k*.32,S,L,O*1.95,O*1.8],[v+k*.12,S,L,O*1.9,O*1.75],[v+k*.42,S,L,O*1.35,O*1.2],[v+k*.5,S,L,O*.8,O*.72]],Z,.58);for(let W=0;W<4;W++)r(v-k*.3+W*k*.13,S,L,k*.045,O*2.05,O*1.9,W===2?u:3159612,.6);o.engine(v-k*.5-O*.75,S,L,O,e.color)};i?E():s?T():{1:R,2:B,3:w,4:T}[t]();function E(){A(v=>{for(let S of[-.17,-.055]){o.tube(S,.004,v*.094,.098,.074,d,14);for(let L of[-.036,.036])o.tube(S+L,.004,v*.094,.008,.079,u,14);o.tube(S,.004,v*.094,.006,.0785,p,14)}a([[-.42,.004,v*.04,.03,.05],[-.36,.008,v*.09,.03,.07],[-.24,.006,v*.09,.024,.05]],3159612,.5),_(-.33,.004,v*.1,.036,.17),a([[.1,.004,v*.05,.05,.05],[.17,.008,v*.12,.04,.04],[.215,.01,v*.142,.036,.034]],d,.5),o.tube(.215,.01,v*.142,.03,.05,u,12),a([[.22,.01,v*.142,.03,.026],[.36,.012,v*.138,.026,.022],[.45,.01,v*.112,.022,.02]],d,.5),a([[.25,.027,v*.142,.004,.008],[.4,.027,v*.132,.004,.008]],p,.5,4),o.tube(.45,.01,v*.112,.024,.036,u,12),a([[.455,.01,v*.11,.018,.018],[.5,.006,v*.084,.014,.012],[.515,.004,v*.07,.006,.006]],5988968,.5),r(.508,.005,v*.076,.008,.01,.012,p)});for(let v=0;v<4;v++)for(let S of[-1,1])r(.19+v*.044,.034,S*.022,.034,.006,.03,3159612,.4),a([[.177+v*.044,.043,S*.022,.006,.008],[.192+v*.044,.044,S*.022,.009,.02],[.207+v*.044,.043,S*.022,.004,.006]],v%2?d:u,.5,6);for(let v of[-1,1])r(-.1,v*.046,0,.1,.006,.026,p,.2),r(-.1,v*.046,0,.028,.006,.084,p,.2);o.engine(-.5,0,0,.056,e.color)}function R(){A(v=>{a([[-.4,.008,v*.05,.03,.05],[-.33,.012,v*.1,.026,.075],[-.2,.012,v*.1,.022,.06],[-.14,.006,v*.05,.02,.04]],3159612,.5),_(-.29,.012,v*.122,.034,.27),a([[.12,-.002,v*.026,.055,.034],[.34,.002,v*.028,.044,.024],[.5,.006,v*.031,.03,.017],[.525,.004,v*.031,.012,.01]],5988968,.46),r(.41,.006,v*.031,.05,.048,.026,u,.5),r(.3,-.02,v*.044,.16,.008,.006,3159612)}),a([[.1,0,0,.03,.022],[.44,.003,0,.014,.01]],f,.5,6),a([[-.34,-.05,0,.05,.03],[-.29,-.1,0,.075,.018],[-.255,-.142,0,.03,.012]],d,.5),a([[-.3,-.03,0,.07,.026],[-.2,-.05,0,.05,.02],[-.1,-.03,0,.03,.018]],5988968,.5),r(-.262,-.145,0,.075,.02,.028,3159612,.6),r(-.226,-.145,0,.004,.007,.018,f),o.engine(-.505,0,0,.052,e.color)}function B(){for(let v of[-1,1])A(S=>{a([[-.38,v*.012,S*.03,.03,.05],[-.3,v*.044,S*.085,.026,.06],[-.2,v*.044,S*.085,.02,.05],[-.12,v*.012,S*.04,.018,.03]],3159612,.5),_(-.3,v*.058,S*.106,.034,.25,v>0?d:5988968)});A(v=>{a([[.3,0,v*.1,.05,.03],[.35,0,v*.12,.074,.04],[.45,0,v*.118,.07,.038],[.505,0,v*.1,.04,.026]],d,.5);for(let S=0;S<3;S++)r(.355+S*.036,0,v*.122,.022,.082,.044,S===1?u:3159612,.55);r(.5,.014,v*.085,.014,.012,.036,f),r(.5,-.012,v*.085,.016,.01,.046,527376),a([[-.17,-.016,v*.07,.05,.05],[.1,-.02,v*.066,.04,.04],[.26,-.014,v*.05,.022,.02]],5988968,.63)}),r(.505,0,0,.022,.026,.09,1382686,.5);for(let v=0;v<4;v++)r(.516,0,-.03+v*.02,.006,.012,.008,v%3?f:10123342);o.engine(-.5,0,0,.056,e.color)}function w(){A(v=>{a([[.17,0,v*.07,.09,.07],[.3,0,v*.076,.106,.062],[.42,.002,v*.07,.082,.05],[.51,.004,v*.06,.046,.03],[.528,.004,v*.057,.018,.014]],d,.46);for(let S=0;S<4;S++)r(.255+S*.062,0,v*(.077-S*.002),.04,.115-S*.012,.07-S*.004,S===1?u:5988968,.5);a([[.24,0,v*.036,.05,.006],[.49,.002,v*.036,.028,.005]],f,.5,4),a([[-.27,0,v*.118,.03,.05],[.24,0,v*.11,.024,.04]],527376,.5);for(let S of[-1,1])for(let L=0;L<6;L++){let O=-.232+L*.084+(S>0?.02:0);a([[O-.038,S*.031,v*.118,.05,.044],[O-.03,S*.035,v*.13,.058,.05],[O+.032,S*.035,v*.13,.058,.05],[O+.038,S*.031,v*.118,.05,.044]],(L+(S>0))%5===2?u:n.pick([d,8488325,5988968]),.56),L%2&&r(O+.041,0,v*.142,.005,.012,.006,f)}_(-.37,0,v*.108,.05,.2),o.engine(-.49,-.05,v*.046,.042,e.color),o.engine(-.49,.05,v*.046,.042,e.color)}),o.tube(.38,0,0,.24,.024,1382686,8);for(let v=0;v<7;v++)o.tube(.285+v*.034,0,0,.011,.038,v%2?3159612:10123342,8);o.tube(.503,0,0,.008,.016,f,8)}function T(){A(k=>{for(let W of[-1,1])a([[-.33,W*.026,k*.148*.94,.026,.062],[-.26,W*.034,k*.148,.032,.084],[.3,W*.034,k*.148*.98,.032,.08],[.41,W*.026,k*.148*.86,.026,.056],[.46,W*.016,k*.148*.8,.014,.034]],W>0?d:5988968,.77);a([[-.3,0,k*.148*.9,.04,.044],[.38,0,k*.148*.86,.036,.036]],527376,.74);for(let W=0;W<15;W++){let K=-.27+W*.044,ee=k*(.148+.034-Math.max(0,K-.2)*.12);r(K,0,ee,.007,.066,.014,W%5?5988968:u),r(K+.018,.014,ee*.985,.014,.0018,.003,W%3?f:10123342),r(K+.018,-.014,ee*.985,.02,.002,.003,3159612)}for(let W=0;W<5;W++)a([[-.24+W*.13,0,k*.07,.034,.05],[-.2+W*.13,0,k*.112,.026,.05]],3159612,.5);r(.462,0,k*.148*.8,.006,.012,.026,f),_(-.375,0,k*.142,.045,.17),o.engine(-.495,-.018,k*.052,.05,e.color)});let v=.052,S=.0585,L=.0755,O=.079;r(-.0025,S-.006,v,O*5+.01,.012,.088,3159612);for(let k=0;k<=5;k++)r(-.2+k*O,(S+L)/2,v,.011,L-S,.088,k%5?5988968:d,.3);for(let k=0;k<5;k++){let Z=-.1605+k*O,W=!k||k===4;if(A(K=>{let ee=v+K*.039;r(Z,(S+L)/2-.001,ee,O-.009,L-S-.002,.01,d,.3),W?r(Z,L-.004,v+K*.0172,O-.014,.005,.0325,k?5988968:u):r(Z,S+.011,ee-K*.0056,O-.02,.0026,.0016,f)}),!W){A(K=>r(Z+K*(O/2-.0062),S+.011,v,.0016,.0026,.05,f)),r(Z,S+5e-4,v,O-.014,.001,.066,527376);for(let K=0;K<6;K++){let ee=Z+(K%2?.0165:-.0165),be=v+(Math.floor(K/2)-1)*.021;r(ee,S+.002,be,.011,.003,.004,3159612),(K*5+k*3)%7!==3&&(a([[ee-.009,S+.0055,be,.003,.004],[ee+.001,S+.006,be,.0038,.0044],[ee+.011,S+.0055,be,8e-4,.001]],K%3?10987682:u,.6,6),a([[ee-.0085,S+.0053,be,.001,.0165],[ee+.003,S+.0053,be,.001,.003]],5988968,.5,4))}}}r(.275,.047,v,.16,.013,.06,3159612,.4);for(let k=0;k<5;k++)r(.217+k*.027,.052,v,.016,.008,.064,k===2?u:k%2?5988968:d,.4);for(let k of[.031,.071]){o.tube(.415,.038,k,.15,.028,5988968,10);for(let Z=0;Z<4;Z++)o.tube(.356+Z*.04,.038,k,.012,.034,Z===3?u:3159612,10);o.tube(.4915,.038,k,.003,.025,f,10),o.tube(.4935,.038,k,.003,.019,527376,10)}r(.42,.028,v-.012,.12,.012,.05,3159612,.5),r(.507,-.004,0,.012,.03,.05,527376,.5)}let b=t===4?-.19:-.236,P=t===4?-.046:0,D=m(b)*.8,z=(v,S,L,O,k,Z,W)=>r(v,S,L,O,k,Z,W,.72),U=(v,S,L,O)=>{r(v,O+L/2,S,.0026,L,.0019,3159612),r(v,O+L,S,.003,.0016,.011,5988968),r(v,O+L*.7,S,.0024,.0014,.017,5988968)};if(t===3)z(b,D+.012,0,.2,.03,.1,d),z(b-.01,D+.034,0,.15,.018,.084,8488325),A(v=>{a([[b-.062,D+.07,v*.03,.075,.024],[b+.03,D+.064,v*.03,.062,.026],[b+.058,D+.05,v*.03,.03,.02]],v>0?d:5988968,.6);for(let S=0;S<3;S++)r(b-.004,D+.058+S*.016,v*.0435,.07-S*.012,.0026,.003,f);U(b-.05,v*.03,.05,D+.105),U(b-.03,v*.034,.03,D+.1)}),r(b+.012,D+.074,0,.036,.013,.044,10987682,.6),r(b+.031,D+.074,0,.003,.005,.038,f);else if(t===4){for(let v=0;v<5;v++){let S=D+.018*v;z(b-v*.007,S,P,.17-v*.022,.022,.056-v*.006,v===3?1382686:v===4?10987682:d),v===3&&z(b-.02,S,P,.1,.0028,.043,f)}a([[b+.02,D+.09,P,.02,.02],[b+.034,D+.104,P,.024,.03],[b+.05,D+.1,P,.012,.024]],5988968,.6),r(b-.03,D+.104,P,.006,.03,.05,3159612),U(b-.05,P,.06,D+.085),U(b-.02,P+.012,.04,D+.085)}else{let v=t===1?3:4;for(let S=0;S<v;S++){let L=D+.016*S;z(b-S*.012,L,0,.17-S*.032,.02,.076-S*.012,S===v-1?10987682:S===v-2?1382686:d),S===v-2&&z(b-S*.012+.001,L,0,.1,.0026,.054,f)}U(b-.05,.012,.045,D+.03),U(b-.036,-.014,.03,D+.04),t===2&&A(S=>{a([[b+.03,D+.016,S*.05,.03,.012],[b+.07,D+.014,S*.046,.03,.01]],3159612,.6),r(b+.05,D+.017,S*.054,.032,.02,.003,u)})}let $=t===1?26:t===2?58:t===3?124:170;for(let v=0;v<$;v++){let S=n.range(-.42,c.nose-.12),L=n.range(-.57,.57)*g(S),O=m(S)*.79,k=n.range(.006,.055),Z=n.range(.006,.019),W=n.range(.006,.019);t===4&&L>.008&&S>-.2||(r(S,O,L,k,W,Z,n.pick([1382686,3159612,5988968,d])),v%3===0&&r(S,O+W*.5,L,k*.79,.0035,Z*.46,v%6?8488325:527376),v%5===0&&r(S,-O,L,k,.016,Z,5988968))}for(let v=0;v<(t>2?7:4);v++){let S=n.range(-.32,.1),L=n.range(.08,.22),O=n.range(-.5,.5)*g(S+L/2);if(!(t===4&&O>.008))for(let k of[-1,1])r(S+L/2,k*m(S+L/2)*.86,O,L,.005,.0045,v%3?3159612:10123342)}for(let v of[1,-1]){let S=t===4?.135:t===3?.128:.103,L=t===3?.107:t===4?.098:.085;A(k=>{let Z=S*k;r(.017,v*(L-.055),Z*.72,.087,.031,S*.95,3159612,.6),r(.017,v*(L-.045),Z,.077,.055,.07,d,.47),r(.017,v*(L-.023),Z,.067,.012,.063,1382686,.39),o.mounts.push([.017,v*L,Z])});let O=m(.29)*.96+.031;r(.283,v*(O-.042),0,.113,.052,.082,3159612,.48),r(.283,v*(O-.026),0,.079,.019,.071,d,.55),o.mounts.push([.283,v*O,0])}let re=new q(16752453).multiplyScalar(2.4),te=t===3?.176:t===4?.19:.092,le=t===3?.061:t===4?.052:.024;o.ramp=[.194,le+.014,te],A(v=>{let S=v*te;r(.155,le,S*.62,.068,.024,Math.abs(S)*.85,3159612,.5),r(.155,le+.006,S,.074,.026,.028,3159612,.5),r(.166,le+.014,S,.054,.016,.024,u,.55);for(let L=0;L<3;L++)r(.194,le+.014,S+v*(L-1)*.0065,.006,.008,.0045,re)})}var{sin:Ue,PI:ze,sqrt:Zt,min:rt,max:Zs}=Math,pc=[null,o=>({x:-.5+.88*o,z:.014+.27*(1-o)**1.2,y:-.09*(1-o)**1.2,h:.12+1.05*Ue(ze*o**1.4),w:.018+.1*Ue(ze*o**1.4),bank:.22}),o=>({x:-.05+.5*o,z:.012+.262*Zt(1-o*o*.995),y:.03*(1-o)**2,h:.16+.82*o**.7*Zt(1-o**9),w:.022+.088*o**.8*Zt(1-o**9),bank:.12*(1-o)}),o=>{let e=rt(1,o/.34),t=Zs(0,o-.4)/.6;return{x:-.47+.97*o,z:.05+.21*Ue(e*ze/2)-.17*t**1.5,y:-.012+.03*o*o,h:(.2+1.15*Ue(ze*rt(1,.16+o*.8))**.9)*Zt(1-o**10),w:(.03+.088*Ue(ze*rt(1,.1+o*.86)))*Zt(1-o**12),bank:.42-.3*o}},o=>({x:-.48+.985*o,z:.012+.282*Ue(ze*o)**.62,y:.012*Ue(ze*2*o),h:.2+1.2*Ue(ze*o)**.7,w:.024+.062*Ue(ze*o)**.8,bank:.34*Ue(ze*o)})];function $s(o,e,t,n){let i=o.loft.bind(o),s=n.pick([8742992,6705476,6444107,7493965]),r=n.pick([11179904,9864825,11116944]),a=3418920,c=1644827,l=[0,.15,.2,.262,.315][t]*e.arm,h=[0,.05,.058,.081,.066][t],f=rt(1.16,e.fin),d=e.color.clone().multiplyScalar(2.79),u=m=>.014-.028*Math.cos(5*m),p=(m,g)=>[m,u(m),0,g*h*1.54,g*h*1.17];i([p(-.445,.1),p(-.35,.76),p(-.21,1.09),p(-.08,1.12),p(.09,.76),p(.28,.54),p(.42,.01)],c,.49,12);for(let m=0;m<18;m++){let g=-.362+m*.038,A=1.21-.9*Math.abs(g+.118)*1.64;i([p(g,A*.91),p(g+.008,A),p(g+.02,A*.95)],m%5===0?10123342:s,.52,10)}for(let m of[-1,1]){let g=rt(n.range(.98,1.02)*e.arm,(.337-.045*rt(1.12,e.sweep))/[1,.284,.274,.26,.294][t]),A=(w,T=1,b=0)=>{let P=pc[t](rt(1,Zs(0,w)));return[P.x,P.y*f+b,m*P.z*g,h*P.h*T*1.12,P.w*T*rt(1.12,e.sweep),m*P.bank]},y=(w,T,b,P,D,z=0)=>{let U=[];for(let $=0;$<=P;$++)U.push(A(w+(T-w)*$/P,b*($===0||$===P?.93:1),z));i(U,D,.47,10)};y(0,1,.78,24,a);let M=[0,6,6,8,11][t];for(let w=0;w<M;w++)if(y(w/M+.002,(w+1)/M-.004,1.06,4,w%4===0?s:r),y(w/M+.004,w/M+.012,1.09,2,w%3===1?10123342:a),w>0&&w<M-1){let T=A((w+.15)/M);for(let b=0;b<3;b++){let P=A((w+.14+.12*b)/M,.067,T[3]*.4),D=A((w+.22+.12*b)/M,.035,T[3]*.46);P[2]+=.34*T[4]*m,D[2]+=.34*T[4]*m,i([P,D],b===0&&w%3===0?d:c,.55,6)}}if(t===2)o.engine(-.47,.004,m*.062,.05,e.color,!0),i([[-.44,.004,m*.06,.03,.03],[-.33,.004,m*.05,.05,.05],[-.16,0,m*.03,.02,.03]],s,.5,10);else{let w=A(t===1?.07:.16);o.engine(w[0]-.035,w[1]-.006,w[2]*(t===1?1:.86),t===1?.036:.044,e.color,!0)}let x=A(.62),_=e.color.clone().lerp(new q(12092671),.55).multiplyScalar(2.4),E=x[1]+x[3]*.24,R=x[2];m>0&&(o.ramp=[x[0]+.042,E+.006,Math.abs(R)]),i([[x[0]-.042,E-.006,R,.024,.032],[x[0]+.005,E+.006,R,.03,.038],[x[0]+.042,E+.005,R,.014,.022]],10123342,.48,8),o.box(x[0],x[1]+x[3]*.06,R,.056,Math.max(.024,x[3]*.55),.024,a,.5),o.box(x[0]+.036,E+.006,R,.014,.009,.016,_,.5);let B=(w,T,b)=>i([[w-.2,.001,m*.025,.055,.061],[w-.16,.017,m*T*.39,.05,T*.72],[w-.062,.01,m*T*.7,.041,T*.75],[w,.008,m*T*.76,.016,.04]],b,.52,10);if(t===1)B(-.07,.15,s);else if(t===2)B(-.02,.2,s),B(.29,.19,3159612);else for(let w=0;w<(t===4?3:2);w++)B((t===4?-.13:-.14)+w*.12,.262*g,w?3159612:s);if(t===2)for(let w of[1,-1])i([[-.5,w*.15*f,m*.03,.006,.004],[-.42,w*.105*f,m*.034,.075,.01],[-.33,w*.045,m*.03,.06,.02],[-.24,w*.02,m*.02,.02,.02]],w>0?r:s,.45,8);if(t===3){for(let w=0;w<4;w++){let T=A(.3+w*.115),b=A(.37+w*.115),P=A(.425+w*.115);i([[T[0],T[1]+T[3]*.36,T[2],.02,.02],[b[0],b[1]+b[3]*.52,b[2]*1.015,.05-.006*w,.016],[P[0],P[1]+P[3]*.44,P[2],.014,.008]],w%2?s:r,.45,8)}for(let w=0;w<3;w++){let T=A(.7+w*.085),b=.052-.008*w;i([[T[0]-.03,T[1],T[2]*.93,.03,.05],[T[0],T[1],T[2]*.93-m*b*.55,.024,.045],[T[0]+.045,T[1],T[2]*.93-m*b*1.35,.004,.006]],w%2?10123342:s,.5,8)}}if(t===3){let w=(b,P=1)=>{let D=-.2-.27*b,z=.62+.5*b,U=.03+.145*Math.sin(b*1.7);return[D,.03+U*Math.sin(z+.35)*f,m*U*Math.cos(z)*1.25,(.075-.066*b)*P,(.034-.028*b)*P,m*(.5+.25*b)]},T=(b,P,D,z)=>i(Array.from({length:6},(U,$)=>w(b+(P-b)*$/5,D)),z,.45,10);T(0,1,.8,a);for(let b=0;b<5;b++)T(b/5+.01,(b+1)/5-.015,1.07,b%3?r:s),b&&T(b/5-.006,b/5+.004,1.1,10123342);i([[-.235,.06,m*.036,.022,.02],[-.12,.05,m*.04,.034,.026],[-.02,.03,m*.03,.012,.014]],10123342,.5,8)}if(t===4){let w=.22*f;for(let T=0;T<3;T++){let b=-.362+.071*T,P=w*(1-T*.17),D=m*(.041+.014*T);i([[b-.028,P,D+.046*m,.005,.005],[b+.024,P*.77,D+.041*m,.061,.014],[b+.08,P*.45,D+.026*m,.09,.028],[b+.142,.019,D,.064,.051],[b+.21,.007,D,.016,.022]],T===1?a:r,.42,8),i([[b-.029,P,D+.047*m,.003,.003],[b+.022,P*.86,D+.042*m,.014,.017],[b+.123,.035,D,.022,.023]],s,.43,6)}for(let T=0;T<5;T++){let b=A(.36+T*.085),P=b[2]*.6;i([[b[0]-.03,b[1]-.004,P,.014,.02],[b[0],b[1]-.006,P,.034,.046],[b[0]+.034,b[1]-.004,P,.012,.016]],T%2?s:a,.5,10),o.box(b[0]+.002,b[1]-.024,P,.026,.003,.02,d,.6),i([[b[0]-.006,b[1],P,.008,.012],[b[0]+.004,b[1]+.004,b[2]*.9,.012,.018]],a,.5,6)}}if(t>=2){let w=(T,b,P)=>{let D=A(T),z=D[5],U=b*D[3],$=P*D[4]*m;return D[1]+=U*Math.cos(z)-$*Math.sin(z),D[2]+=$*Math.cos(z)+U*Math.sin(z),D[3]=.0068,D[4]=.0048,D};for(let T=0;T<20;T++){let b=(t===2?.3:.2)+T*.027,P=w(b,.23,.47),D=w(b+.026,.23,.47);i([P,D],c,.52,4);for(let z=0;z<3;z++){let U=w(b+z*.006+.003,.23,.489),$=w(b+z*.006+.006,.23,.489);U[3]=$[3]=.0016,i([U,$],(T+z)%4?d:10123342,.58,4)}}for(let T=0;T<13;T++){let b=.22+T*.035,P=w(b,.495,.14),D=w(b+.023,.495,.14);P[4]=D[4]=.015,i([P,D],T%4?3159612:10123342,.45,4)}}}t===1&&(i([[-.42,.15*f,0,.006,.005],[-.35,.115*f,0,.07,.012],[-.26,.066,0,.09,.022],[-.15,.02,0,.05,.03]],r,.45,8),i([[-.415,.152*f,0,.004,.004],[-.33,.128*f,0,.012,.015],[-.2,.066,0,.012,.02]],10123342,.5,6),i([[-.3,-.05,0,.05,.03],[-.24,-.085,0,.036,.016],[-.14,-.1,0,.008,.005]],s,.5,8)),o.engine(-.428,0,0,h*.88,e.color,!0);for(let m of[1,-1]){for(let g of[1,-1]){let A=g*Math.max(.108,l*.73),y=h*1.41+.021;i([[-.074,-.005,A*.84,.055,.058],[-.011,m*(y*.39),A,.101,.082],[.057,m*(y*.47),A,.095,.064],[.149,-.033,A*.82,.023,.039]],s,.47,10),o.box(.019,m*(y-.03),A,.071,.036,.059,3159612,.49),o.mounts.push([.019,m*y,A])}i([[.186,.002,0,.026,.13],[.274,m*.016,0,.076,.124],[.34,.005,0,.024,.092]],a,.41,10),o.mounts.push([.268,m*.071,0])}}function Js(o,e,t,n){let i=o.loft.bind(o),s=o.box.bind(o),r=n.pick([3486790,2897476,3354698]),a=n.pick([6118008,5269112,5921908]),c=1447197,l=n.pick([10130616,8824490]),h=e.color.clone().multiplyScalar(1.9),f=e.color.clone().lerp(new q(.02,.02,.05),.55),d=x=>{x(-1),x(1)};function u(x,_,E,R,B,w,{belly:T=.38,lift:b=0,sweep:P=0,bank:D=0,mat:z=r,sides:U=6,tip:$=.05}={}){let re=_-x,te=(S,L,O=0)=>[x+re*S,E+b*S+O*B*.06,R+P*S,B*L,w*L*(1+.1*O),D],le=n.range(-1,1);i([te(0,$),te(T*.42,.72,le),te(T,1,-le*.6),te(T+(1-T)*.55,.7,le*.5),te(1,$*.6)],z,.55,U);let v=(S,L,O)=>i([te(S,O*.86),te((S+L)/2,O),te(L,O*.84)],n()<.5?a:r,.5,U);re>.12&&(v(T-.17,T-.03,1.045),v(T+.02,T+.2,.965),i([[x+re*(T-.2),E+b*T,R+P*T,B*1.03,w*.1,D],[x+re*(T+.3),E+b*(T+.3),R+P*(T+.3),B*.86,w*.07,D]],l,.5,4))}let p=(x,_,E,R,B,w,T=h)=>i([[x,E,R,B*.2,w*.2],[x+(_-x)*.35,E,R,B,w],[_,E,R,B*.15,w*.15]],T,.5,6);function m(x,_,E,R){for(let B=0;B<5;B++){let w=(B+.5)*Ce/5;i([[x-R*.7,_+Math.cos(w)*R*.72,E+Math.sin(w)*R*.72,R*.2,R*.2],[x+R*.3,_+Math.cos(w)*R*.66,E+Math.sin(w)*R*.66,R*.42,R*.42],[x+R*1.7,_+Math.cos(w)*R*.4,E+Math.sin(w)*R*.4,R*.16,R*.16]],B%2?r:c,.5,5)}o.engine(x+R*.3,_,E,R*.8,e.color,!0)}if(t===1)u(-.47,.5,.034,0,.075,.082,{belly:.34,lift:-.02}),u(-.4,.53,-.036,0,.066,.07,{belly:.42,lift:.022,mat:a}),p(-.4,.47,0,0,.02,.05),d(x=>{u(-.36,.12,0,x*.105,.05,.034,{belly:.45,mat:c,sweep:-x*.03}),u(-.5,-.2,x*.02,x*.062,.036,.028,{belly:.5}),p(-.3,.02,0,x*.076,.008,.026,f)}),m(-.45,0,0,.05);else if(t===2){d(x=>{let _=x>0?1:.86;u(-.46,.52*_,.012,x*.086,.17,.064,{belly:.36,sweep:-x*.028,lift:-.01,mat:x>0?r:a}),u(-.3,.34*_,-.074,x*.066,.052,.04,{belly:.4,mat:c,sweep:-x*.014}),u(-.42,.02,.092,x*.07,.05,.03,{belly:.5,lift:.012,mat:a}),p(-.34,.4*_,.012,x*.05,.05,.01),m(-.44,.01,x*.086,.042)});for(let x=0;x<3;x++){let _=-.24+x*.13;i([[_-.04,0,0,.03,.09],[_,.004,0,.062,.13],[_+.045,0,0,.024,.08]],x===1?r:c,.5,6)}p(-.36,.3,.002,0,.034,.034)}else if(t===3){u(-.45,.36,.098,0,.092,.062,{belly:.35,lift:-.032,mat:a}),d(x=>{u(-.48,.525,-.026,x*.118,.074,.086,{belly:.36,sweep:-x*.055,lift:.026,bank:x*.35}),u(-.28,.36,-.066,x*.062,.036,.05,{belly:.42,mat:c,sweep:-x*.02}),p(-.4,.43,-.01,x*.076,.014,.02),m(-.46,-.024,x*.114,.052)}),p(-.42,.33,.012,0,.03,.034);for(let x=0;x<8;x++){let _=-.35+x*.085,E=1-.075*Math.abs(x-2.5);i([[_-.016,.012,0,.03*E,.036*E],[_,.014,0,.062*E,.07*E],[_+.022,.012,0,.026*E,.03*E]],x%3?c:r,.5,6)}for(let x=0;x<9;x++){let _=(x+.5)*Ce/9,E=.014+Math.cos(_)*.128,R=Math.sin(_)*.178;if(Math.abs(_-Math.PI)<.5)continue;let B=.15+.07*Math.cos(_*2+e.arm*9);u(-.25-B*.5,-.25+B*.7,E,R,.042,.026,{belly:.42,mat:x%3?r:a,bank:-_}),i([[-.262,E*.84,R*.84,.008,.008],[-.236,E*.84,R*.84,.008,.008]],h,.5,5)}m(-.43,.09,0,.044)}else{u(-.47,.53,0,0,.108,.082,{belly:.32,mat:a}),u(-.38,.2,.088,0,.07,.034,{belly:.36,lift:-.018}),u(-.33,.26,-.082,0,.062,.034,{belly:.4,lift:.016,mat:c}),d(x=>{u(-.45,.42,0,x*.098,.054,.052,{belly:.38,sweep:-x*.03}),p(-.4,.44,0,x*.06,.022,.016),m(-.44,0,x*.096,.05);for(let _=0;_<4;_++)s(-.13+_*.045,0,x*.252,.03,.052,.004,_%2?f:h,.5)});for(let x=0;x<14;x++){let _=(x+.5)*Ce/14,E=Math.cos(_)*.158,R=Math.sin(_)*.262;if(Math.abs(E)<.024)continue;let B=.23+.09*Math.sin(x*2.4+e.arm*7);u(-.07-B*.55,-.07+B*.6,E,R,.05,.03,{belly:.4,mat:[r,a,r,c][x%4],bank:-_}),x%2&&p(-.07-B*.3,-.07+B*.34,E*.87,R*.87,.007,.007)}d(x=>{for(let _ of[-.17,-.02])i([[_-.02,0,x*.12,.012,.04],[_,0,x*.18,.016,.07],[_+.02,0,x*.236,.01,.03]],c,.5,6)}),m(-.45,.012,0,.054)}let g=[0,.118,.128,.19,.14][t],A=[0,.096,.13,.13,.15][t];for(let x of[1,-1]){d(E=>{i([[-.09,x*A*.3,E*g*.9,.02,.02],[-.02,x*A*.52,E*g,A*.62,.05],[.05,x*A*.52,E*g,A*.6,.048],[.12,x*A*.32,E*g*.92,.016,.016]],r,.5,6),i([[-.026,x*(A-.03),E*g,.03,.05],[.06,x*(A-.03),E*g,.03,.05]],a,.55),s(.018,x*(A-.047),E*g,.07,.004,.052,f,.5),o.mounts.push([.019,x*A,E*g])});let _=[0,.066,.094,.112,.1][t];i([[.2,x*(_-.045),0,.02,.03],[.25,x*(_-.032),0,.042,.06],[.31,x*(_-.032),0,.04,.056],[.37,x*(_-.05),0,.014,.02]],a,.5,6),t===2&&i([[.18,x*.01,0,.05,.1],[.27,x*.04,0,.09,.05],[.36,x*.01,0,.04,.08]],c,.5,6),o.mounts.push([.275,x*_,0])}let y=[0,.1,.13,.15,.13][t],M=[0,.03,.05,.03,.03][t];o.ramp=[.2,M+.008,y],d(x=>{i([[.1,M,x*y,.014,.014],[.15,M+.006,x*y,.032,.034],[.2,M+.006,x*y,.014,.018]],c,.5,6),s(.196,M+.007,x*y,.008,.008,.012,h,.5)})}var gc=[.36,-.36];function kn(o,e,t){let n=new Qe(e,t),i=I(),s=I(),r=I(),a=I(),c=o.p,l=1/0;for(let{box:h,start:f,end:d}of o.solids)if(n.intersectsBox(h))for(let u=f*3;u<d*3;u+=9)i.fromArray(c,u),s.fromArray(c,u+3),r.fromArray(c,u+6),n.intersectTriangle(i,s,r,!1,a)&&(l=Math.min(l,e.distanceTo(a)));return l}var Ac=[[1.7,0],[-1.7,0],[0,1.7],[0,-1.7]];function Ks(o,e,t,n,i,s,r){let a=i.clone().negate(),c=I(e,t,n).addScaledVector(i,.8),l=kn(o,c,a);if(!(l<.79))return null;let h=0;for(let[f,d]of Ac){let u=c.clone();i.x?(u.y+=f*s,u.z+=d*s):(u.x+=f*s,i.y?u.z+=d*s:u.y+=d*s);let p=kn(o,u,a);if(p<l-s*1.5)return null;h+=p<l+s*r}return h>2?c.addScaledVector(i,-l):null}function js(o,e,t){let n=o.thrusters=[],i=[0,.0125,.0105,.0095,.0085][t],s=(h,f)=>{for(let d of[1.6,4])for(let[u,p,m]of f){let g=[1,-1].map(y=>I(h[0],h[1],h[2]*y)),A=[];for(let[y,M]of[1,-1].entries()){let x=Ks(o,u,p,m*M,g[y],i,d);if(!x||n.some(_=>_.distanceTo(x)<i*5))break;A.push(x)}if(!(A.length<2||A[0].distanceTo(I(A[1].x,A[1].y,-A[1].z))>.03)){A.forEach((y,M)=>n.push(Object.assign(y.addScaledVector(g[M],i*.9),{dx:g[M].x,dy:g[M].y,dz:g[M].z,size:i})));return}}},r=[1,.9,1.1,.78,.66,.54,.42];for(let h of gc){s([0,0,1],r.flatMap(f=>[0,.02,-.02,.04,-.04].map(d=>[h*f,d,0])));for(let f of[1,-1])s([0,f,0],r.flatMap(d=>[.03,.045,.065,.018,.09,.125,.17].map(u=>[h*d*.94,0,u])))}for(let h of[1,-1])s([0,h,0],[0,.06,-.06,.1,-.12].flatMap(f=>[.075,.1,.055,.14,.18,.22].map(d=>[-.12+f,0,d])));let a=[.035,.055,.08,.11,.145,.18,.215,.25].flatMap(h=>[0,.02,-.02,.04,-.04].map(f=>[0,f,h])).map(h=>[kn(o,I(.8,h[1],h[2]),I(-1,0,0)),h]).filter(h=>h[0]<.75).sort((h,f)=>h[0]-f[0]),c=n.length;if(s([1,0,0],a.map(h=>h[1])),n.length===c)for(let h=0;h<30&&n.length===c;h++){let f=.36-.05*(h%10),d=[0,.025,-.025][Math.floor(h/10)],u=[];for(let p of[1,-1]){let m=Ks(o,f,d,0,I(0,0,p),i,4);if(!m||n.some(g=>g.distanceTo(m)<i*6)||(m.z+=p*i*.8,kn(o,I(.9,m.y,m.z),I(-1,0,0))<.9-m.x-i))break;u.push(Object.assign(m,{dx:1,dy:0,dz:0,size:i}))}u.length>1&&n.push(...u)}let l=[5988968,10123342,4012880][e.family];for(let{x:h,y:f,z:d,dx:u,dy:p,dz:m}of n){let g=i,A=-.9*g,y=h+u*A,M=f+p*A,x=d+m*A;if(u){o.box(y-g,M,x,g*3.4,g*1.7,g*1.7,l,.6),o.box(y+g*.75,M,x,g*.3,g,g,1382686,.6);continue}o.box(y,M,x,g*4.6,g*(p?1.3:2),g*(m?1.3:2),l,.6);for(let _ of[-1,0,1])o.box(y+_*g*1.35,M+p*g*.62,x+m*g*.62,g*.95,g*(p?.5:1.2),g*(m?.5:1.2),_?3159612:1382686,.55)}}var x1={pos:I(),vel:I(),rot:new Y},v1={pos:I(),vel:I(),rot:new Y},y1={pos:I(),vel:I(),rot:new Y},_1=new Y;var M1=I();var xc=()=>({couple:I(),push:I()});var b1=xc();var ae=(o,e,t)=>new C(o,e,t),ot=1.85,Yi=[0,.0125,.0105,.0095,.0085],On={barrel:.092,race:.036,arc:2.24,dip:.17};function vc(o,e,t){return o.some(([n,i,s])=>{let r=i<0?-1:1,a=e.x-n,c=e.z-s,l=Math.hypot(a,c);return(e.y-i)*r<-.03-l*On.dip-t?!1:l<On.race+.012+t?!0:l>On.barrel+.008+t?!1:Math.abs(Math.atan2(c,a))<On.arc+Math.asin(Math.min(1,(t+.012)/l))})}var nr=ae(),yc=ae(),_c=ae(),Mc=ae(),C1=ae(),bc=.012,Fn=128,Qi=[["x",1,2],["y",2,0],["z",0,1]],Pt=o=>Math.max(0,Math.min(Fn-1,Math.floor(o/bc)+Fn/2));function wc({p:o,zone:e,color:t,solids:n}){let i=Qi.map(()=>[]),s=new Int32Array(o.length/9);return n.forEach(({start:r,end:a},c)=>{for(let l=r/3;l<a/3;l++){let h=l*9;s[l]=c,!(e[l*3]>31||e[l*3]<0)&&Qi.forEach(([,f,d],u)=>{let p=Pt(Math.min(o[h+f],o[h+f+3],o[h+f+6])),m=Pt(Math.max(o[h+f],o[h+f+3],o[h+f+6])),g=Pt(Math.min(o[h+d],o[h+d+3],o[h+d+6])),A=Pt(Math.max(o[h+d],o[h+d+3],o[h+d+6]));for(let y=p;y<=m;y++)for(let M=g;M<=A;M++)(i[u][y*Fn+M]??=[]).push(l)})}}),{p:o,zone:e,color:t,solids:n,grids:i,owner:s}}function Dt({p:o,color:e,grids:t,owner:n},i,s){let r=s.x?0:s.y?1:2,[a,c,l]=Qi[r],h=s[a],f=[],d=[i.x,i.y,i.z],u=d[c],p=d[l];for(let A of t[r][Pt(u)*Fn+Pt(p)]??[]){let y=A*9,M=o[y+c]-u,x=o[y+l]-p,_=o[y+c+3]-u,E=o[y+l+3]-p,R=o[y+c+6]-u,B=o[y+l+6]-p,w=_*B-E*R,T=R*x-B*M,b=M*E-x*_,P=w+T+b;if(!P||(P>0?w<0||T<0||b<0:w>0||T>0||b>0))continue;let D=((o[y+r]*w+o[y+r+3]*T+o[y+r+6]*b)/P-d[r])*h;D>=0&&f.push({d:D,into:P*h<0,start:n[A],lamp:Math.max(e[y],e[y+1],e[y+2])>1})}if(!f.length)return null;f.sort((A,y)=>A.d-y.d);let m=0,g=f[0].d;for(let[A,y]of f.entries()){let M=!1;for(let x=A-1;x>=0&&y.d-f[x].d<1e-6;x--)f[x].start===y.start&&f[x].into===y.into&&(M=!0);if(!M){if(m<=0&&y.d>g+8e-4)break;m+=y.into?1:-1,g=y.d}}return{d:f[0].d,thick:g-f[0].d,lamp:f[0].lamp}}function Sc({p:o,zone:e,solids:t},n,i){let s=new Qe(n,i);for(let{box:r,start:a,end:c}of t)if(s.intersectsBox(r)){for(let l=a*3;l<c*3;l+=9)if(e[l/3]<32&&s.intersectTriangle(nr.fromArray(o,l),yc.fromArray(o,l+3),_c.fromArray(o,l+6),!1,Mc))return!0}return!1}var Un=Array.from({length:8},(o,e)=>[Math.cos(e*Math.PI/4),Math.sin(e*Math.PI/4)]),Zi=o=>{let e=o.x?ae(0,1,0):ae(1,0,0);return[e,o.clone().cross(e)]},Rt={thick:2.6,foot:2.15,rise:.7,tries:[[1,.95],[1,1.7],[.72,1.3],[.72,2.3],[.52,1.6],[.52,2.6],[.4,1.6],[.4,3]]};function er(o,e,t,n,i,s){let r=t.clone().addScaledVector(n,.8),a=n.clone().negate(),c=Dt(o,r,a);if(!c||c.d>.795||c.lamp||c.thick<Rt.thick*i)return null;let l=r.clone().addScaledVector(n,-c.d),[h,f]=Zi(n);if(!ir(e,l,n,i))return null;let d=0,u=c.d+c.thick;for(let p of[Rt.foot,Rt.foot*.9])for(let[m,g]of Un){let A=Dt(o,r.clone().addScaledVector(h,m*i*p).addScaledVector(f,g*i*p),a);if(!A||A.lamp||A.d<c.d-Rt.rise*i||A.d>c.d+s*i||A.thick<Rt.thick*i*.75)return null;d=Math.max(d,A.d-c.d),u=Math.min(u,A.d+A.thick)}if(l.skirt=Math.max(1.3,d/i+.25),c.d+l.skirt*i>u)return null;for(let[p,m]of Un){let g=Dt(o,r.clone().addScaledVector(h,p*i*4.4).addScaledVector(f,m*i*4.4),a);if(g&&g.d<c.d-i*1.5)return null}return l}function ir(o,e,t,n){for(let i=0;i<=10;i+=2)if(vc(o,nr.copy(e).addScaledVector(t,i*n),n*2))return!1;return!0}function tr(o,e,t,n){let[i,s]=Zi(t);for(let r of[0,.13])for(let[a,c]of r?Un:[[0,0],...Un]){let l=e.clone().addScaledVector(i,a*n).addScaledVector(s,c*n).addScaledVector(t,n*.2);if(r?Sc(o,l,t.clone().addScaledVector(i,a*r).addScaledVector(s,c*r).normalize()):Dt(o,l,t))return!1}return!0}var Re=(o,e,t)=>Array.from({length:Math.round(Math.abs(e-o)/t)+1},(n,i)=>o+Math.sign(e-o)*t*i);function sr(o,e,t,n,i=!0){let s=o.thrusters=[],{mounts:r,ramp:a}=o,c=wc({p:o.p,zone:o.zone,color:o.c,solids:[...o.solids]}),l=Yi[t],h=p=>s.every(m=>m.distanceTo(p)>l*7)&&(!a||Math.hypot(p.x-a[0],p.y-a[1],Math.abs(p.z)-Math.abs(a[2]))>.045)&&o.engines.every(m=>Math.hypot(p.x-m.x,p.y-m.y,p.z-m.z)>m.size*.8+l*3),f=(p,m,g=null)=>{let A=p.clone().addScaledVector(m,ot*l);s.push(Object.assign(A,{dx:m.x,dy:m.y,dz:m.z,size:l,seat:p,pod:g,skirt:p.skirt}))},d=(p,m)=>{for(let[g,A]of Rt.tries)for(let[y,M,x]of m){let _=[];l=Yi[t]*g;for(let E of[1,-1]){let R=ae(p[0],p[1],p[2]*E),B=er(c,r,ae(y,M,x*E),R,l,A);if(!B||!h(B)||!tr(c,B.clone().addScaledVector(R,ot*l),R,l))break;_.push([B,R])}if(!(_.length<2||Math.abs(_[0][0].y-_[1][0].y)+Math.abs(_[0][0].z+_[1][0].z)>.02)){for(let[E,R]of _)f(E,R);return!0}}return!1},u=(p,m,g)=>p.flatMap(A=>m.map(y=>[A,y,g(A,y)])).sort((A,y)=>y[2]-A[2]);for(let p of[1,-1]){d([0,0,1],u(Re(.44*p,.14*p,.02),Re(-.07,.07,.01),(m,g)=>Math.abs(m)-Math.abs(g)*1.2).map(([m,g])=>[m,g,0]));for(let m of[1,-1])d([0,m,0],u(Re(.44*p,.12*p,.02),Re(.02,.31,.0145),(g,A)=>Math.abs(g)-A*.15).map(([g,A])=>[g,0,A]))}for(let p of[1,-1])d([0,p,0],u(Re(-.24,.12,.03),Re(.05,.31,.0145),(m,g)=>g-Math.abs(m+.05)*.5).map(([m,g])=>[m,0,g]));if(!d([1,0,0],u(Re(.03,.29,.0145),Re(-.05,.05,.01),(p,m)=>{let g=Dt(c,ae(.8,m,p),ae(-1,0,0));return g?.8-g.d-Math.abs(m):-9}).slice(0,90).map(([p,m])=>[0,m,p]))){let p=ae(1,0,0),m=u(Re(.42,-.3,.02),Re(-.108,.108,.012),(M,x)=>M-Math.abs(x)).map(([M,x])=>[M,x,0,0]),g=[-1,1].flatMap(M=>u(Re(.42,-.3,.02),Re(.03,.29,.013),(x,_)=>x-_*.3).map(([x,_])=>[x,0,_,M])),A=(M,x,_,E)=>{let R=[];for(let B of[1,-1]){let w=ae(0,E,E?0:B),T=er(c,r,ae(M,x,_*B),w,l,2.2);if(!T||!h(T))return null;T.addScaledVector(w,l*1.15);for(let b of[1.2,2.4,3.6]){let P=Dt(c,T.clone().addScaledVector(p,-b*l).addScaledVector(w,.8),w.clone().negate());if(!P||P.d-.8>l*1.45||P.thick<l)return null}if(!ir(r,T,p,l)||!tr(c,T.clone().addScaledVector(p,ot*l),p,l))return null;R.push(T)}return R},y=null;for(let M of[.8,.55,.42]){l=Yi[t]*M;for(let x of[...m,...g])if(y=A(...x))break;if(y){for(let x of y)f(x,p,!0);break}}}for(let p of s){let m=Tc(o,p);[Rc,Pc,Dc][e.family](m,n,p.pod,i,-p.skirt),m.done()}}function Tc(o,{seat:e,dx:t,dy:n,dz:i,size:s}){let r=ae(t,n,i),[a,c]=Zi(r),l=it(o.layout,e),h=ae(),f=ae(),d=ae(),u=(g,A,y,M=1)=>e.clone().addScaledVector(r,g*s).addScaledVector(a,Math.cos(y)*A*M*s).addScaledVector(c,Math.sin(y)*A*s),p=(g,A,y,M=!1)=>{h.set(0,0,0);for(let _ of g)h.add(_);h.divideScalar(g.length),f.subVectors(g[1],g[0]).cross(d.subVectors(g[2],g[0]));let x=f.dot(h.sub(y))>0;o.poly(x===M?[...g].reverse():g,A,l)},m=o.p.length/3;return{at:u,face:p,lathe(g,A,{inward:y=!1,stretch:M=1,phase:x=0,cap:_=null}={}){for(let E=1;E<g.length;E++)for(let R=0;R<A;R++){let B=x+R*2*Math.PI/A,w=x+(R+1)*2*Math.PI/A,[T,b]=g[E-1],[P,D,z]=g[E],U=Math.abs(T-P)<1e-6,$=u(U?T-(y?-1:1):(T+P)*.5-(b-D)*(b+D)*.5/(P-T||1),0,0);p([u(T,b,B,M),u(P,D,B,M),u(P,D,w,M),u(T,b,w,M)],z,$,y)}if(_!==null){let[E,R]=g.at(-1);p(Array.from({length:A},(B,w)=>u(E,R,x+w*2*Math.PI/A,M)),_,u(E-1,0,0))}},body(g,A,y=!1){let M=ae(),x=g[0].length;g.flat().forEach(_=>M.add(_)),M.divideScalar(g.length*x);for(let _=1;_<g.length;_++)for(let E=0;E<x;E++){let R=(E+1)%x;p([g[_-1][E],g[_][E],g[_][R],g[_-1][R]],A[(_+E)%A.length],M)}y&&p(g[0],A[0],M),(y||g.at(-1).length>4)&&p(g.at(-1),A[0],M)},done(){let g=new he,A=o.p.length/3;for(let y=m;y<A;y++)g.expandByPoint(h.fromArray(o.p,y*3));o.solids.push({box:g,start:m,end:A,jet:!0})}}}var $t=Math.PI*2,Ec=9205840,Cc=4609135;function Rc(o,e,t,n,i){let s=n?11:7;if(t?o.lathe([[-4.9,.3,8488325],[-3.7,1.05,8488325],[-2,1.55,8488325],[.12,1.5,5988968]],8,{cap:3159612}):o.lathe([[i,1.82,3159612],[.12,1.82,3159612],[.32,1.64,5988968]],8,{stretch:1.18,phase:$t/16,cap:5988968}),o.lathe([[.1,1.22,8488325],[.7,1.04,8488325]],s,{cap:3159612}),o.lathe([[.5,.5,3159612],[1.1,.68,5988968],[1.56,.91,Ec],[ot,1,Cc],[ot,.87,1382686]],s),o.lathe([[ot,.87,1382686],[1.3,.66,1382686],[.8,.3,527376]],s,{inward:!0,cap:527376}),!!n){for(let r=0;r<4;r++){let a=(r+.5)*$t/4,c=l=>[o.at(.3,1.62,a+l*.055),o.at(1.02,1.02,a+l*.09),o.at(1.32,.76,a+l*.11),o.at(.3,.5,a+l*.17)];o.body([c(-1),c(1)],[3159612,5988968],!0)}if(!t)for(let r of[0,Math.PI]){let c=(l,h)=>Array.from({length:6},(f,d)=>{let u=d*$t/6;return o.at(l,Math.hypot(1.56+Math.cos(u)*h,Math.sin(u)*h),r+Math.atan2(Math.sin(u)*h,1.56+Math.cos(u)*h))});o.body([c(.2,.2),c(.96,.34)],[3159612,1382686])}}}function Pc(o,e,t,n,i){let s=n?11:8;t?o.lathe([[-5.1,.2,11507330],[-3.7,1,11507330],[-2,1.55,10123342],[.3,1.42,11507330],[.74,1.2,10123342]],s,{cap:3159612}):o.lathe([[i,2.12,11507330],[-.05,2.05,11507330],[.34,1.7,11507330],[.7,1.28,10123342]],s,{cap:3159612}),o.lathe([[1.5,.8,3877410],[.8,.42,2890776]],s,{inward:!0,cap:527376});let r=6;for(let a=0;a<r;a++){let c=a*$t/r,l=a%2*.07,h=(f,d,u,p)=>[o.at(f,d,c-u),o.at(f,d*1.03,c),o.at(f,d,c+u),o.at(f,d-p,c)];o.body([h(.4,1.3+l,.6,.3),h(1.05,1.33+l,.6,.24),h(1.6,1.08+l,.36,.15),h(ot+.12,.93+l,.07,.05)],a%2?[11507330]:[10123342])}}function Dc(o,e,t,n,i){t?o.lathe([[-5.2,.1,4012880],[-3,1.35,4012880],[-.6,1.66,2499887],[.2,1.3,4012880]],6,{cap:2499887}):o.lathe([[i,2.05,2499887],[.05,1.9,4012880],[.36,1.4,2499887]],6,{cap:2499887});let a=e.clone().multiplyScalar(1.25/Math.max(e.r,e.g,e.b,.01));o.lathe([[.2,.62,a],[.62,.66,a],[1.12,.06,a]],6);for(let c=0;c<6;c++){let l=(c+.5)*$t/6,h=c%2?1:.76,f=(d,u,p,m)=>[o.at(d,u+m,l),o.at(d,u,l+p),o.at(d,u-m*.7,l),o.at(d,u,l-p)];o.body([f(.1,1.02,.2,.16),f(.8*h,1.24,.3,.24),f((ot+.35)*h,1.42,.02,.02)],c%2?[4012880,2499887]:[2499887,4012880])}}var $i=new Map,Ic=o=>o.isColor?o:($i.has(o)||$i.set(o,new q(o)),$i.get(o)),Jt=class{p=[];n=[];c=[];zone=[];nozzle=[];engines=[];mounts=[];solids=[];tear=[];edges=[];constructor(e,t){this.layout=e,this.pitch=t}poly(e,t,n=0,i=!1){let s=Ic(t),r=e[0],a=I(),c=I();for(let l=2;l<e.length;l++){let h=e[l-1],f=e[l];if(a.subVectors(h,r).cross(c.subVectors(f,r)),!(a.lengthSq()<1e-22)){a.normalize();for(let d of[r,h,f]){this.zone.push(n+32*i),this.p.push(d.x,d.y,d.z),this.n.push(a.x,a.y,a.z),d.bend?this.tear.push(d.bend.x,d.bend.y,d.bend.z,d.seam+(d.heat||0)*.5):this.tear.push(0,0,0,d.seam?d.seam+.5:0),this.c.push(s.r,s.g,s.b);let u=this.port;u?this.nozzle.push((d.y-u.y)/u.r,(d.z-u.z)/u.r):this.nozzle.push(4,4)}}}}loft(e,t,n=.61,i=8){let s,r=[],a=new he,c=this.p.length/3;for(let l=0;l<e.length;l++){let[h,f,d,u,p,m=0]=e[l],g=[],A=Math.cos(m),y=Math.sin(m);for(let M=0;M<i;M++){let x=(M+.5)*Ce/i,_=Math.cos(x),E=Math.sin(x);i===8&&(_=Math.sign(_)*(Math.abs(_)>.6?1:n),E=Math.sign(E)*(Math.abs(E)>.6?1:n)),i===4&&(_=Math.sign(_),E=Math.sign(E)),_*=u*.5,E*=p*.5,g.push(I(h,f+_*A-E*y,d+E*A+_*y))}for(let M of g)a.expandByPoint(M);if(!s)r.push([...g].reverse());else for(let M=0;M<i;M++){let x=(M+1)%i;r.push([s[M],s[x],g[x],g[M]])}if(s&&this.cut&&s[0].x!==h){let M=new he().setFromPoints(s).union(new he().setFromPoints(g));M.distanceToPoint(this.cut.center)<=this.cut.radius&&this.sections.push({a:s,b:g,box:M})}l===e.length-1&&r.push(g),s=g}if(this.layout)Gs(this,r,t,e);else for(let l of r)this.poly(l,t);this.solids.push({box:a,start:c,end:this.p.length/3})}box(e,t,n,i,s,r,a,c=0){this.loft([[e-i*.5,t,n,s,r],[e+i*.5,t,n,s,r]],a,c,c?8:4)}tube(e,t,n,i,s,r,a=10){this.loft([[e-i*.5,t,n,s,s],[e+i*.5,t,n,s,s]],r,0,a)}engine(e,t,n,i,s,r=!1){let a=r?18:16,c=(l,h,f,d)=>this.tube(e+i*l,t,n,i*h,i*f,d,a);this.loft([[e,t,n,i,i],[e+.54*i,t,n,i*.87,i*.87],[e+1.6*i,t,n,i*1.14,i*1.14]],3159612,0,a);for(let l=0;l<4;l++)c(.13+.22*l,.071,1.022-l*.016,l%2?5988968:1382686);c(0,.086,1.052,r?10123342:8488325),c(-.032,.053,.91,527376),this.port={y:t,z:n,r:.384*i},c(-.053,.035,.768,s.clone().multiplyScalar(1.33)),this.port=null,this.engines.push({x:e-.08*i,y:t,z:n,size:i})}finish(){let e=new ut;for(let[t,n]of[["position",this.p],["normal",this.n],["color",this.c]])e.setAttribute(t,new Ee(n,3));return e.setAttribute("nozzle",new Ee(this.nozzle,2)),e.setAttribute("zone",new Ee(this.zone,1)),e.setAttribute("tear",new Ee(this.tear,4)),{geo:e,engines:this.engines,mounts:this.mounts,solids:this.solids,edges:this.edges,rim:this.rim,ramp:this.ramp,thrusters:this.thrusters??[]}}};function Lc(o,e,t,n){let i=t?4:6,s=e.color.clone().multiplyScalar(3.4),r=n?1.35:1,a=(c,l,h,f,d,u,p,m=0,g=0)=>o.loft([[c,h,f,d*.08,u*.08,g],[c+(l-c)*.35,h,f+m*.35,d,u,g],[l,h,f+m,d*.04,u*.04,g]],p,.55,i);a(-.42,.52,.02,0,.13*r,.12*r,6118008);for(let c of[-1,1])a(-.5,.3,-.01,c*.24*r,.07*r,.13*r,3486790,-c*.1,c*.5),!t&&(a(-.34,.12,.03,c*.12*r,.03,.03,s,-c*.03),n&&a(-.3,.34,-.1,c*.13,.1,.09,1447197,-c*.02),o.engines.push({x:-.46,y:0,z:c*.22*r,size:n?.096:.076}));n&&!t&&(a(-.2,.4,-.12,0,.07,.07,s),a(-.3,.2,.15,0,.1,.04,3486790))}function Bc(o,e,t,n=!1){if(e.family===2){Lc(o,e,t,n);return}let i=o.loft.bind(o),s=e.family?11507330:8488325,r=t?4:8,a=n?.31:.206,c=n?.165:.112;i([[-.445,0,0,c,a],[-.155,.012,0,c*1.38,a*1.08],[.51,.014,0,n?.058:.021,n?.09:.032]],5988968,.52,r);for(let l of[-1,1])e.family?i([[-.426,.073,l*(n?.49:.418),.019,.012],[-.22,.025,l*(n?.32:.255),.067,n?.38:.312],[.02,-.005,l*.146,.079,.261],[.29,-.006,l*.12,.028,.081],[.43,0,l*.102,.004,.013]],s,.48,r):(i([[-.364,.002,l*(n?.31:.237),.038,n?.48:.403],[.196,.013,l*(n?.14:.105),.028,.067]],s,.57,4),i([[-.462,.116,l*(n?.19:.144),.174,.021],[-.088,.035,l*.095,.068,.04]],5988968,.54,4)),t||(i([[-.433,.013,l*(n?.145:.112),.114,.117],[.11,.018,l*(n?.125:.099),.066,.059]],3159612,.52),o.box(-.243,.014,l*(n?.145:.111),.23,.112,.125,s,.53),o.box(-.446,.013,l*(n?.145:.112),.016,.064,.077,e.color.clone().multiplyScalar(4),.49),o.tube(.157,-.012,l*.19,.28,.018,1382686,6),n&&(o.tube(.05,-.072,l*.24,.42,.084,3159612,8),o.tube(.26,-.072,l*.24,.06,.058,e.color.clone().multiplyScalar(3.4),8),o.box(-.04,.078,l*.115,.44,.075,.098,e.family?10123342:7487539,.5),o.box(.16,.082,l*.115,.06,.032,.046,e.color.clone().multiplyScalar(2.6),.4),o.box(-.34,.115,l*.26,.18,.13,.022,5988968,.45)),o.engines.push({x:-.45,y:.013,z:l*(n?.145:.112),size:n?.096:.076}));t||i([[-.154,.071,0,.047,.089],[.025,.086,0,.115,.126],[.258,.037,0,.034,.054]],527376,.52)}function rr(o,e,t,n=!1,i=!1,s=!1,r=!1){let a=new Jt(t?Xt(e,t):null,t>=3?.009:.016),c=Fe(o.seed+"/yard/"+e.side+"/"+t);return a.cut=e.ships.find(l=>l.rank===t&&l.breach)?.breach,a.sections=[],t?[Qs,$s,Js][e.family](a,e,t,c,e.family?r===!0:r):Bc(a,e,n,i),t&&(s?sr(a,e,t,e.color,s!=="small"):js(a,e,t)),t&&zs(a,Fe(o.seed+"/peel/"+e.side+"/"+t)),a.cut&&(a.rim=Hs(a,a.cut)),a.finish()}function or(o){return o.family===2?["ion","lance","rail","ion","lance","rail"]:o.family?["plasma","ion","lance","plasma","ion","lance"]:["cannon","flak","rail","cannon","flak","rail"]}function ar(o,e=["cannon","plasma","ion"][o.family]){let t=new Jt(!1),n=new Jt(!1),i=[5988968,11507330,5657452][o.family],r={cannon:.072,rail:.092,flak:.052,plasma:.076,ion:.06,lance:.09}[e]??(o.family?.079:.072),a={cannon:new q(16755268).multiplyScalar(2.6),rail:new q(10148095).multiplyScalar(3.4),flak:new q(16750134).multiplyScalar(2.6),plasma:o.color.clone().multiplyScalar(3.2),ion:new q(7137535).multiplyScalar(3.5),lance:o.color.clone().lerp(new q(1,1,1),.35).multiplyScalar(3.8)}[e]??o.color.clone().multiplyScalar(2.8);function c(h,f,d,u,p=20){for(let m=0;m<p;m++){let g=(A,y)=>I(f*Math.cos(A*Ce/p),h+y*d,f*Math.sin(A*Ce/p));t.poly([g(m,0),g(m,1),g(m+1,1),g(m+1,0)],u),t.poly([I(0,h+d,0),g(m+1,1),g(m,1)],u)}}let l=e==="rail"||e==="lance"?.034:e==="flak"||e==="ion"?.032:.031;if(c(-.022,l,.009,3159612),c(-.013,l*.9,.005,i),c(-.008,l*.82,.003,1382686),o.family===2){let h=o.color.clone().lerp(a,.35).multiplyScalar(1.3),f=3486790,d=e==="rail";for(let u=0;u<6;u++){let p=(u+.5)*Ce/6,m=Math.cos(p)*.024-.004,g=Math.sin(p)*.026;t.loft([[m-.008,-.003,g,.014,.01],[m,.004+.003*(u%2),g,.024,.014],[m+.008,0,g,.012,.008]],u%2?f:i,.5,6)}c(-.004,.017,.004,h,8),n.loft([[-.02,0,0,.012,.02],[.004,0,0,.024,.034],[.034,0,0,.01,.022]],i,.5,6);for(let u of[-1,1]){let p=u*.0105;for(let m of[-1,1])n.loft([[.006,m*.005,p,.006,.007],[.034,m*.0068,p,.0074,.009],[r-(m>0?0:.012),m*.0042,p*.98,.0016,.002]],m>0?i:f,.5,5);if(n.loft([[.02,0,p,.004,.004],[r*.6,0,p,.0062,.0062],[r-.004,0,p,.0022,.0022]],h,.5,6),d)for(let m=0;m<3;m++)n.loft([[.036+m*.015,0,p,.018,.015],[.041+m*.015,0,p,.02,.017]],m%2?f:h,.5,6);e==="ion"&&n.loft([[r-.012,0,p,.004,.004],[r-.004,0,p,.011,.011],[r,0,p,.003,.003]],h,.5,6)}}else if(e==="rail"){t.box(-.016,-.001,0,.042,.022,.054,3159612,.45),t.box(-.02,.011,0,.028,.009,.042,i,.5);for(let h of[-1,1]){t.loft([[-.024,-.002,h*.024,.02,.01],[.008,.002,h*.024,.028,.012],[.02,-.002,h*.024,.016,.009]],i,.55,8);let f=h*.0105;n.box(.016,0,f,.042,.018,.013,3159612,.4),n.box((r+.024)/2,.0045,f,r-.024,.0055,.0065,5988968,.3),n.box((r+.024)/2,-.0045,f,r-.024,.0055,.0065,5988968,.3),n.box((r+.024)/2,0,f,r-.028,.0032,.0036,a);for(let d=0;d<4;d++){let u=.038+d*.017;n.box(u,0,f,.005,.014,.012,d%2?8488325:a,.4)}}}else if(e==="flak"){c(-.005,.029,.013,i,10),c(.008,.021,.008,3159612,10),t.box(-.015,.018,0,.01,.011,.005,5988968),t.box(-.015,.022,0,.005,.004,.018,8488325),t.box(-.013,.022,0,.004,.003,.008,a.clone().multiplyScalar(.45));for(let h of[-1,1]){t.box(-.004,.002,h*.029,.024,.017,.012,3159612,.5);for(let f of[-.006,.006]){let d=h*.0095;n.tube(.014,f,d,.024,.009,1382686,8),n.tube((r+.018)/2,f,d,r-.018,.0056,3159612,8),n.tube(r-.003,f,d,.008,.008,5988968,8)}n.box(.014,0,h*.016,.016,.008,.004,a)}}else if(e==="lance"){t.loft([[-.032,-.002,0,.022,.042],[-.005,.008,0,.03,.05],[.024,-.002,0,.018,.032]],i,.48,10),t.box(-.014,.017,0,.032,.008,.02,10123342,.5),n.box(.016,0,0,.042,.022,.028,3159612,.48),n.tube(.038,0,0,.046,.011,a,10);for(let h of[-1,1]){let f=h*.0115;n.loft([[.018,0,f,.016,.008],[.056,0,f*.95,.011,.006],[r,0,f*.72,.006,.004]],10123342,.45,8),n.box(.052,0,f*.55,.058,.0035,.0035,a)}}else if(e==="ion"){c(-.006,.03,.015,i,12),c(.009,.022,.011,10123342,12),c(.02,.012,.006,a,12),n.tube(.014,0,0,.032,.024,3159612,12);for(let h=0;h<3;h++){let f=.024+h*.012,d=.025-h*.004;n.tube(f,0,0,.005,d,h===1?a:10123342,12)}for(let h of[-1,1]){let f=h*.011;n.tube(r*.62,0,f,r*.68,.0065,3159612,8),n.tube(r-.005,0,f,.01,.0095,a,8)}n.tube(r*.55,.011,0,r*.6,.006,5988968,8)}else if(e==="plasma"){t.loft([[-.028,-.002,0,.024,.052],[0,.006,0,.032,.056],[.018,-.002,0,.02,.042]],i,.5,10);for(let h of[-1,1]){t.box(-.006,.012,h*.022,.028,.007,.007,a);let f=h*.0105;n.tube(.014,0,f,.038,.016,1382686,10),n.tube(.03,0,f,.022,.017,10123342,10),n.tube((r+.032)/2,0,f,r-.032,.0095,3159612,10),n.tube(r-.007,0,f,.014,.013,i,10),n.tube(r-.001,0,f,.004,.009,a,10)}}else{t.box(-.014,.002,0,.036,.024,.054,i,.45),t.box(-.022,.012,0,.018,.009,.036,3159612,.5);for(let h of[-1,1]){t.loft([[-.022,-.002,h*.024,.02,.01],[.002,.001,h*.024,.032,.013],[.016,-.003,h*.024,.018,.009]],i,.6,8),t.box(-.014,.009,h*.021,.018,.004,.007,a);let f=h*.0097;n.tube(.012,0,f,.036,.015,1382686,10),n.tube(.026,0,f,.021,.016,8488325,10),n.tube((r+.032)/2,0,f,r-.032,.0085,3159612,10),n.tube(r-.006,0,f,.012,.012,5988968,10),n.tube(r,0,f,.003,.008,527376,10)}}for(let h of[-1,1])for(let f=0;f<10;f++){let d=u=>I(r,Math.cos((u+.5)*Ce/10),Math.sin((u+.5)*Ce/10));n.poly([I(r,0,0),d(f),d(f+1)],3159612,h<0?-91:-92)}return{...n.finish(),base:t.finish(),barrel:r,kind:e}}var zn=`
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
`;var G1=zn+`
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
}`,lr=zn+`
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
}`,Nc=lr.replace("float high=",`vec3 w=vec3(d.x*2.3,d.y*31.+curl*2.6,d.z*2.3)+offset;
  float shear=fbm(w*.8);
  stria=.54*fbm(vec3(d.x*2.7,d.y*44.+shear*4.2+curl*2.4,d.z*2.7)+offset)+.46*fbm(vec3(d.x*8.,d.y*118.+shear*11.,d.z*8.)+offset);
  float high=`).replace(".4+.2*sin(lat)+.13*sin(3.2*lat)+.4*(stria-.4)",".4+.13*sin(lat*.7+shear*2.)+.08*sin(2.3*lat+shear*3.)+.85*(stria-.45)").replace("stria*.9+.24*sin(lat*4.)+.4*clouds-.28","(stria-.36)*1.5+.12*sin(lat*1.3)+.22*(shear-.4)");if(Nc.length<lr.length+200)throw Error("Planet shader has changed");var Gn=`vec2 coord(vec3 d){return vec2(atan(d.x,-d.z)*.15915494,asin(clamp(d.y,-1.,1.))*.31830989)+.5;}
`;var kc=`
varying vec3 ray;
uniform sampler2D deepMap, globe;
uniform vec3 sun,starColor,planet,tint,surface,cloud,ringN,moon,moonB;
uniform float size, dustBands, spin,seed,moonSize,ringWidth,biome;
uniform mat3 tilt;
uniform bool screenOutput;
`+Gn+`vec3 panorama(sampler2D map,vec2 uv){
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
}`;var V1=kc.replace("vec3 bg=panorama(deepMap,uv);",`vec3 bg=panorama(deepMap,uv);
  bg=mix(vec3(dot(bg,vec3(.25,.45,.3))),bg,.6)*.74;`).replace("vec3 base=mix(sea,land,tex.r);","vec3 base=mix(sea,land,tex.r);base=mix(vec3(dot(base,vec3(.25,.6,.15))),base,.72);").replace("col+=tint*(.065*lit+","col+=mix(vec3(dot(tint,vec3(.25,.6,.15))),tint,.7)*(.065*lit+").replace("*(.52*exp(-abs(h-1.)*43.)+.14*exp(-abs(h-1.)*8.))","*(.4*exp(-abs(h-1.)*62.)+.07*exp(-abs(h-1.)*9.))");function cr(o,e=.38){let t=o.r*.2126+o.g*.7152+o.b*.0722;return o.lerp(new q(t*1.04,t,t*.95),e)}var Y1=zn+`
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
}`;var Q1=Gn+`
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
}`;var It=32,Vn=8,Z1=`
precision highp sampler2D;
varying vec2 vUv;
uniform sampler2D depths;
uniform vec3 lo,hi,side[${It}],top[${It}],ahead[${It}];
uniform float layer,reach;
void main(){
  vec3 p=mix(lo,hi,vec3(vUv,layer));
  float open=0.;
  for(int i=0;i<${It};i++){
    vec2 at=vec2(dot(p,side[i]),dot(p,top[i]))/reach*.5+.5;
    vec2 tile=vec2(float(i%${Vn}),float(i/${Vn}));
    float seen=textureLod(depths,(tile+at)/vec2(${Vn}.,${It/Vn}.),0.).r;
    open+=smoothstep(-.012,.004,seen-(dot(p,ahead[i])/reach*.5+.5));
  }
  gl_FragColor=vec4(open/${It}.);
}`;function hr(o,e){let t=o.attributes.position.array,n=o.attributes.normal.array,i=o.attributes.zone.array,s=new Map,r=Math.cos(e),a=h=>Math.round(t[h*3]*8e3)+","+Math.round(t[h*3+1]*8e3)+","+Math.round(t[h*3+2]*8e3);Array.from(i,(h,f)=>h<0||h>31?null:a(f)).forEach((h,f)=>{if(h){let d=s.get(h);d?d.push(f):s.set(h,[f])}});let l=n.slice();for(let h of s.values())for(let f of h){let d=0,u=0,p=0;for(let g of h)n[f*3]*n[g*3]+n[f*3+1]*n[g*3+1]+n[f*3+2]*n[g*3+2]<r||(d+=n[g*3],u+=n[g*3+1],p+=n[g*3+2]);let m=Math.hypot(d,u,p)||1;l[f*3]=d/m,l[f*3+1]=u/m,l[f*3+2]=p/m}n.set(l),o.attributes.normal.needsUpdate=!0}var $1=[new Oe(.3,.43,.86,.8),new Oe(.24,.46,.9,.76),new Oe(.6,.2,.8,.7)];var J1=Gn+`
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
`;var ex=Math.PI*(3-Math.sqrt(5));var Oc=`
attribute vec3 strike,origin,ink,tint,radii;
attribute vec4 wave,style;`,nx=Oc+`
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
}`;var ux=[I(.625,.235,.28),I(.65,.3,.44),I(.63,.255,.38)];var px=new Y,mx=I(),gx=I();var Ax=I();var Dx=new Qe,Ix=I(),Lx=I(),Bx=I(),Nx=I(),kx=I(),Ox=I(),Fx=I(),Ux=I(1,0,0),zx=I(.46,0,0),Gx=new Y;var Vx=I(),Hx=I();var Wx=new Vt,qx=I();var Uc=I(0,1,0),zc=I(1,0,0),Gc=I(0,0,1),Vc=new Y,Hc=new Y,Wc=new Y,Xx=I(),Yx=I(),Qx=I(),Zx=I(),$x=new Y;function fr(o,e,t,n,i,s){i.copy(o.rot),e.y<0&&i.multiply(Vc.setFromAxisAngle(zc,Math.PI)),i.multiply(Hc.setFromAxisAngle(Uc,t)),s.copy(i).multiply(Wc.setFromAxisAngle(Gc,n))}var Jx=new Y,Kx=new Y;var Lt=o=>`${Math.round(100*o)}%`,qc={hammer:{name:"Hammer blow",icon:"driver",from:9,every:11,bite:.45,say:o=>`Every ${o.every} s it takes ${Lt(o.bite)} of a whole hull from the toughest ship in your front row`,tip:"Keep your big ships behind something cheap. With an empty front row it reaches the toughest of all"},core:{name:"Dark core",icon:"gravity",from:8,every:10,share:.3,say:o=>`Every ${o.every} s a black hole takes ${Lt(o.share)} of a whole hull from your flagship, and its shield`,tip:"Thrusters on your flagship take it clear of a part. Without them, win fast"},relay:{name:"Shield relay",icon:"shield",from:6,every:6,say:o=>`Every ${o.every} s all its shields are full again, while its repair ship lives`,tip:"Break through fast: a few great blows, not many small ones"},brood:{name:"Brood",icon:"bomber",from:6,every:9,say:o=>`Every ${o.every} s it launches two more wings of young bombers. They hit hard and die fast`,tip:"Flak and fighters, one more than you would bring elsewhere"},axe:{name:"Execution",icon:"lance",from:6,every:6,under:.45,say:o=>`Every ${o.every} s it destroys a ship of yours that has less than ${Lt(o.under)} hull. Never the flagship`,tip:"Come with whole ships, and leave the damaged ones at home"},mirror:{name:"Mirror hulls",icon:"prism",back:.35,say:o=>`Guns and beams that hit its ships take ${Lt(o.back)} of the damage back`,tip:"Torpedoes, drones, arcs and wings are not thrown back"},frenzy:{name:"Feeding frenzy",icon:"loader",quick:1.6,feast:.08,say:o=>`Its ships fire ${Lt(o.quick-1)} faster, and each of yours that falls gives its flagship ${Lt(o.feast)} hull`,tip:"Keep your fleet together until here, then hit it with everything"}},at=(o,e={})=>{let{say:t,...n}=qc[o];return{key:o,...n,...e}};var Xc=[{key:"hammer",line:"It breaks the strongest first, and the rest give up by themselves.",acts:[at("hammer")],weak:["medic","bombers"]},{key:"eclipse",line:"Nobody has seen its face. There is only a hole where the stars were.",acts:[at("core")],anchor:.5,weak:["engines","repair"]},{key:"warden",line:"It has never lost a gate. It has never opened one either.",acts:[at("relay")],weak:["driver","prism"]},{key:"leviathan",line:"Old, slow and full of young.",acts:[at("brood")],weak:["flak","fighters"]},{key:"executioner",line:"It is patient. It waits until you bleed.",acts:[at("axe")],weak:["cloak","driver"]},{key:"devourer",line:"It put out six suns. Yours is the next.",acts:[at("mirror",{above:.66}),at("core",{above:.33,below:.66,from:0,every:8}),at("frenzy",{below:.33})],anchor:.5,weak:["medic","loader"]}];var Yc=[[0,1],[2,3],[4],[5]],tv=Yc.length-1;var Kt={flagship:{type:"ship",rank:4,name:"Flagship",cost:0,hp:620,dmg:22,every:1.9,slots:2,text:"It leads every battle. If it falls, the game is over."},destroyer:{type:"ship",rank:1,name:"Destroyer",cost:1,hp:155,dmg:9,every:1.45,slots:1,rarity:1,text:"Small, cheap and quick to fire."},cruiser:{type:"ship",rank:2,name:"Cruiser",cost:2,hp:340,dmg:18,every:1.7,slots:2,rarity:1,text:"Tough enough to hold the front."},battleship:{type:"ship",rank:3,name:"Battleship",cost:4,hp:760,dmg:40,every:2.1,slots:3,rarity:2,text:"Heavy guns, thick armour. Its flak kills fighters."},carrier:{type:"ship",rank:3,pic:"carrier",name:"Carrier",cost:3,hp:560,dmg:22,every:1.9,slots:2,rarity:2,deck:!0,text:"It has a hangar of its own: your wings start here and hit {n}% harder."},medic:{type:"ship",rank:1,pic:"m",name:"Repair ship",cost:2,hp:210,dmg:0,every:1,weld:50,per:2.5,slots:1,rarity:2,text:"Mends hurt ships next to it. If it survives, it saves one ship that fell."},fighters:{type:"wing",name:"Fighter wing",cost:1,craft:8,hp:32,dmg:5,every:.5,slots:1,rarity:1,text:"Hunts bombers with double damage."},bombers:{type:"wing",name:"Bomber wing",cost:2,craft:6,hp:44,dmg:28,every:1.7,slots:2,rarity:2,text:"Flies past the front to bomb the biggest ships."},shield:{type:"module",name:"Shield",rarity:1,tag:"+{n} shield",n:140,text:"Soaks up {n}. Ships next to it get {s} each.",gives:"Shield",tip:"It comes back after it breaks. Ion cannons burn it fast, torpedoes go past it.",fact:!0},armour:{type:"module",on:"any",name:"Armour",rarity:1,tag:"+{n}% hull",n:45,text:"{n}% more hull.",gives:"More hull",tip:"Gives most on a big ship in the front."},plating:{type:"module",name:"Plating",rarity:2,tag:"\u2212{n} a hit",n:11,text:"Every shot that hits the hull does {n} less damage, but at least a third. Black holes and boss attacks ignore it.",gives:"Off every hit",tip:"Shrugs off many small hits. One big blow hardly feels it.",fact:!0},engines:{type:"module",on:"any",name:"Thrusters",rarity:1,tag:"{n}% dodge",n:25,max:60,text:"Dodges {n}% of shots, not arcs or drones. Flagship: {n}% off black holes.",gives:"Dodge",tip:"Good on the ship that takes the hits. Bring it to the flagship when they have a black hole."},loader:{type:"module",on:"any",name:"Autoloader",rarity:2,tag:"+{n}% fire rate",n:40,text:"Every weapon on the ship fires {n}% faster.",gives:"Fire rate",tip:"Gives most on a ship with several weapons."},repair:{type:"module",name:"Repair crew",rarity:2,tag:"+{n} hull/s",n:22,text:"Mends {n} hull/s. Ships next to it: {s} each.",gives:"Hull per second",tip:"Pays off in a long battle. One big hit beats it."},hangar:{type:"module",name:"Hangar",rarity:2,tag:"wings hit +{n}%",n:35,text:"Your wings start here and hit {n}% harder.",gives:"Wing damage",tip:"Does nothing without fighters or bombers."},cloak:{type:"module",on:"any",name:"Cloak",rarity:3,tag:"ambush +{n}%",n:60,text:"Hides between shots and strikes {n}% harder. Arcs and drones find ships.",gives:"Ambush",tip:"Goes best with one slow, heavy weapon."},brain:{type:"module",name:"Battle brain",rarity:3,tag:"\u2212{n} command",n:2,step:1,max:3,text:"Runs the ship itself. It takes {n} less command.",gives:"Command saved",tip:"Best on a ship that costs a lot. Saves nothing on the flagship."},rail:{type:"module",weapon:"rail",name:"Rail gun",rarity:1,tag:"{n} every 2.7 s",n:26,every:2.7,text:"{n} damage every 2.7 seconds.",gives:"Damage",tip:"Steady fire at the ships in front."},ion:{type:"module",weapon:"ion",name:"Ion cannon",rarity:1,tag:"{n} every 2 s",n:15,every:2,text:"{n} damage every 2 seconds. Four times that against shields.",gives:"Damage",tip:"Bring it when they have shields."},torpedo:{type:"module",weapon:"missile",name:"Torpedoes",rarity:1,tag:"{n} every 5 s",n:46,every:5,text:"{n} damage every 5 seconds. Goes straight through shields.",gives:"Damage",tip:"Bring it when they hide behind shields."},flak:{type:"module",weapon:"flak",name:"Flak",rarity:1,tag:"kills fighters",n:20,every:1.1,text:"Shoots fighters and bombers out of the sky.",gives:"Damage",tip:"Bring it when they have wings. Without any it helps a little against ships."},lance:{type:"module",weapon:"lance",name:"Lance",rarity:2,tag:"{n} every 3.2 s",n:38,every:3.2,text:"{n} damage every 3.2 seconds, to the weakest ship in reach.",gives:"Damage",tip:"Finishes off ships that are already hurt."},driver:{type:"module",weapon:"driver",name:"Mass driver",rarity:2,tag:"{n} every 8.5 s",n:130,every:8.5,text:"Charges up, then hits for {n}. Every 8.5 seconds.",gives:"Damage",tip:"Goes well with a cloak, which makes the blow even harder."},arc:{type:"module",weapon:"arc",name:"Arc",rarity:2,tag:"{n} to 4 ships",n:32,every:6,text:"Lightning every 6 seconds. {n} damage to each of four ships.",gives:"Damage per ship",tip:"Never misses, and finds cloaked ships.",fact:!0},swarm:{type:"module",weapon:"swarm",name:"Drone swarm",rarity:3,tag:"{n} every 10 s",n:130,every:10,text:"36 drones every 10 seconds. {n} damage behind the front line.",gives:"Damage",tip:"Never misses, and finds cloaked ships.",fact:!0},prism:{type:"module",weapon:"prism",name:"Prism",rarity:3,tag:"{n} every 7 s",n:105,every:7,text:"{n} damage every 7 seconds. Double on shields.",gives:"Damage",tip:"Bring it when they have shields."},vortex:{type:"module",weapon:"vortex",name:"Plasma ring",rarity:3,tag:"{n} and half around",n:78,every:7.5,text:"{n} damage every 7.5 seconds, and half of it to every ship next to the target.",gives:"Damage",tip:"Best against a full front row. It is slow, so a ship that dodges gets away.",fact:!0},shard:{type:"module",weapon:"shard",name:"Needles",rarity:3,tag:"{n} every 9 s",n:108,every:9,text:"{n} damage every 9 seconds, and up to twice that the less hull the target has left.",gives:"Damage",tip:"They dig in where the hull is open already. Let other guns shoot first.",fact:!0},gravity:{type:"module",weapon:"gravity",name:"Black hole",rarity:3,tag:"{n}% of hull, once",n:35,max:60,once:!0,text:"Once per battle: swallows {n}% of what is left of the enemy flagship.",gives:"Of the hull",tip:"Goes through shields, and never kills on its own. It is slow: thrusters on the flagship get partly clear.",fact:!0},decoys:{type:"module",on:"wing",name:"Decoys",rarity:1,tag:"fools {n} shots",n:12,text:"The first {n} shots at the wing hit decoys instead.",gives:"Shots fooled",tip:"Bring them when flak or fighters wait for your wing.",fact:!0},seekers:{type:"module",on:"fighters",weapon:"missile",name:"Seekers",rarity:2,tag:"{n} every 5 s",n:34,every:5,text:"Fighters fire missiles for {n} every 5 seconds, past shields, at any ship.",gives:"Damage",tip:"Gives fighters a punch when there are no bombers to hunt."},busters:{type:"module",on:"bombers",name:"Siege bombs",rarity:2,tag:"+{n}% of hull",n:3,step:1,max:9,text:"Every bomb also tears off {n}% of the hull that is left.",gives:"Of the hull, per bomb",tip:"Best against a flagship or battleship with a lot of armour.",fact:!0},packlink:{type:"module",on:"destroyer",name:"Target link",rarity:2,tag:"+{n}% a destroyer",n:30,step:8,max:110,text:"Hits {n}% harder for every destroyer in the battle, itself too.",gives:"Damage per destroyer",tip:"With four destroyers in the battle it counts four times.",fact:!0},pathfinder:{type:"module",on:"fighters",name:"Pathfinders",rarity:2,tag:"bombers hit +{n}%",n:25,text:"While these fighters fly, your bombers hit {n}% harder.",gives:"Bomber damage",tip:"Bring bombers, and keep the fighters alive. It always counts for Carriers."},stasis:{type:"module",weapon:"ion",name:"Stasis beam",rarity:2,tag:"{n}, and stops guns",n:20,every:5,text:"{n} damage every 5 seconds, four times that against shields. The target holds its fire for 2 seconds.",gives:"Damage",tip:"A big gun that is stopped fires late. Several beams keep a ship quiet.",fact:!0},reflector:{type:"module",name:"Mirror shield",rarity:2,tag:"+{n} shield, hits back",n:130,text:"Soaks up {n}. The damage it stops is saved up and fired back as a beam at a ship that shoots at it.",gives:"Shield",tip:"Put it where they shoot, with shields beside it. Shields that refill give it more to throw back.",fact:!0},longshot:{type:"module",weapon:"missile",name:"Long torpedo",rarity:2,tag:"{n} every 10 s",n:45,every:10,text:"{n} damage every 10 seconds, past shields and past the front, at flagships and battleships.",gives:"Damage",tip:"The front does not stop it. It reaches the flagship from the first shot.",fact:!0},control:{type:"module",name:"Rescue crew",rarity:2,tag:"+{n}% at half hull",n:35,step:5,max:60,text:"Once, when half the hull it began with is gone, the crew brings back {n}% of a full hull. It never breaks up then.",gives:"Hull brought back",tip:"Best on a big ship in the front, and on the flagship. One hit that destroys the ship is too much for it.",fact:!0}};var H=(o,e,t,n)=>({family:o,light:e,line:t,power:n}),hv=[{fights:[H(1,"#ff9b60","destroyer",1),H(1,"#ff9b60","destroyer+engines destroyer / destroyer+rail",1.22),H(2,"#ef86e8","cruiser+shield destroyer+rail",1.18),H(1,"#ff7654","cruiser+armour / destroyer+hangar / fighters bombers",1.03)],elites:[H(1,"#ff6d5c","cruiser+armour+rail cruiser+shield+loader / / / torpedo",.86),H(2,"#ff6d5c","destroyer+shield destroyer+engines / cruiser+cloak+driver / / ion",.7)],boss:H(2,"#ff7654","destroyer+shield battleship+armour+rail destroyer+flak / / / driver shield",.59)},{fights:[H(1,"#ffb46f","destroyer+ion destroyer",1),H(2,"#a6f279","cruiser+shield / destroyer+prism",1.08),H(1,"#ffb46f","cruiser+flak / destroyer+hangar / fighters bombers",1.07),H(2,"#ef86e8","cruiser+armour cruiser+armour / destroyer+lance",.82)],elites:[H(1,"#ff6d5c","cruiser+shield+arc cruiser+armour / medic / / torpedo",.69),H(2,"#ff6d5c","cruiser+shield destroyer+engines / cruiser+cloak+lance / / ion",.68)],boss:H(1,"#ff7654","cruiser+armour battleship+shield+arc / destroyer+torpedo / fighters / ion shield",.56)},{fights:[H(1,"#8ff0d2","cruiser+engines+shield cruiser+engines+rail destroyer+flak / cruiser+torpedo+loader destroyer+ion / fighters+decoys / rail shield",1.09),H(1,"#ffb46f","cruiser+armour+engines cruiser+armour+engines cruiser+armour+loader / cruiser+arc+arc / / torpedo loader",1.18),H(2,"#a6f279","battleship+shield+armour+repair cruiser+shield+shield / cruiser+prism+loader medic+shield / / shield ion",.88),H(1,"#ff9b60","cruiser+flak+armour battleship+armour+flak / cruiser+hangar+swarm destroyer+hangar / fighters bombers+decoys bombers / hangar armour",1.04)],elites:[H(2,"#ff6d5c","battleship+shield+lance+loader cruiser+shield+engines / cruiser+cloak+driver cruiser+cloak+driver / / prism shield",.85),H(1,"#ff6d5c","battleship+armour+repair+repair cruiser+repair+armour / medic+shield cruiser+swarm+loader medic+engines / / repair torpedo",.76)],boss:H(2,"#ff7654","cruiser+shield+armour battleship+shield+prism+loader battleship+shield+armour / cruiser+cloak+driver medic+shield cruiser+ion+loader / fighters+seekers / swarm shield",.66)},{fights:[H(1,"#c79bff","cruiser+engines+shield battleship+arc+arc+loader cruiser+engines+shield / cruiser+arc+loader medic / / arc shield",.98),H(2,"#a6f279","cruiser+shield+prism battleship+shield+shield+armour cruiser+shield+prism / cruiser+prism+cloak cruiser+ion+loader / / prism shield",.89),H(1,"#ffb46f","battleship+armour+flak+repair cruiser+armour+flak / cruiser+hangar+swarm cruiser+hangar+swarm / fighters+seekers bombers+busters bombers / swarm hangar",.99),H(2,"#ef86e8","battleship+armour+shield+repair battleship+armour+shield+repair cruiser+shield+armour / cruiser+lance+loader medic+shield / / repair lance",.72)],elites:[H(2,"#ff6d5c","battleship+shield+cloak+driver battleship+shield+cloak+driver / medic+shield cruiser+lance+loader / / prism ion",1.01),H(1,"#ff6d5c","battleship+armour+repair+engines cruiser+armour+shield / cruiser+gravity+loader medic+shield cruiser+torpedo+loader / bombers+cloak / armour repair",.97)],boss:H(1,"#ff7654","cruiser+armour+engines battleship+shield+arc+loader battleship+armour+repair+flak / cruiser+swarm+loader medic+shield cruiser+torpedo+loader / bombers+armour / flak shield",.84)},{fights:[H(2,"#d6e6f5","battleship+armour+shield+rail cruiser+shield+engines cruiser+shield+engines / cruiser+driver+cloak medic+shield / / lance shield",.9),H(1,"#ffb46f","cruiser+engines+cloak battleship+engines+cloak+driver cruiser+engines+cloak / cruiser+torpedo+cloak cruiser+torpedo+cloak / / driver engines",1.06),H(2,"#a6f279","battleship+shield+prism+loader battleship+shield+prism+loader / cruiser+shield+ion medic+shield cruiser+shield+ion / / prism shield",.88),H(1,"#ff9b60","cruiser+flak+armour battleship+armour+flak+repair cruiser+flak+armour / cruiser+hangar+swarm cruiser+hangar+hangar / fighters+decoys bombers+cloak bombers+busters / hangar swarm",.89)],elites:[H(2,"#ff6d5c","battleship+shield+armour+repair battleship+shield+armour+repair cruiser+shield+prism / medic+shield cruiser+lance+loader cruiser+lance+loader / / shield prism",.69),H(1,"#ff6d5c","battleship+engines+arc+loader battleship+engines+arc+loader / cruiser+swarm+loader medic+engines cruiser+swarm+loader / fighters+seekers bombers+decoys / torpedo engines",.91)],boss:H(2,"#ff7654","cruiser+shield+armour battleship+shield+lance+loader battleship+shield+armour+repair cruiser+shield+ion / cruiser+cloak+driver medic+shield cruiser+cloak+driver / fighters+cloak / prism shield",.62)},{fights:[H(1,"#ff9b60","cruiser+arc+shield battleship+arc+arc+loader battleship+armour+shield+repair / cruiser+arc+loader medic+shield / / ion arc",.82),H(2,"#c79bff","battleship+shield+cloak+driver cruiser+shield+cloak battleship+shield+cloak+driver / cruiser+prism+loader medic+shield / / lance shield",.82),H(1,"#ffb46f","battleship+armour+flak+repair battleship+armour+flak+swarm / cruiser+hangar+swarm medic+shield cruiser+hangar+swarm / fighters+decoys bombers+cloak bombers+busters+engines / swarm hangar",.79),H(2,"#ef86e8","cruiser+shield+armour battleship+armour+shield+repair battleship+armour+shield+repair cruiser+shield+armour / cruiser+lance+loader medic+repair / / repair shield",.77)],elites:[H(2,"#ff6d5c","battleship+shield+prism+loader battleship+shield+armour+repair cruiser+shield+prism / cruiser+cloak+driver medic+shield cruiser+cloak+driver / / prism loader",.7),H(1,"#ff6d5c","battleship+armour+engines+repair battleship+armour+engines+arc cruiser+shield+swarm / cruiser+gravity+loader medic+shield cruiser+torpedo+loader / bombers+busters bombers+decoys / armour repair",.82)],boss:H(1,"#ff7654","cruiser+armour+shield battleship+shield+arc+loader battleship+armour+repair+flak cruiser+armour+shield / cruiser+swarm+loader medic+shield cruiser+torpedo+loader / bombers+cloak+busters / swarm shield",.72)}];var uv=I(),pv=I(-.24,.963,.12).normalize();var dr={carrier:{name:"Carriers",icon:"craft",hue:"#c79bff",of:["fighters","bombers","hangar","decoys","seekers","carrier","pathfinder"],at:[3,5],gives:[.15,.32],say:o=>`Wings have ${Me(o)} more hull and damage`,brief:o=>`wings ${Me(o)} stronger`},ion:{name:"Ion storm",icon:"ion",hue:"#7fd4ff",of:["ion","arc","stasis"],at:[2,3],gives:[.12,.22],say:o=>`Ion and arc hits slow a ship's guns by ${Me(o)} each, up to ${Me(ur)}, for ${pr} s after the last`,brief:o=>`each ion hit slows guns ${Me(o)}`},wall:{name:"Shield wall",icon:"shield",hue:"#86a8ff",of:["shield","reflector"],at:[2,4],gives:[.08,.2],say:o=>`Shields that hold recharge ${Me(o)} every second`,brief:o=>`shields refill ${Me(o)} a second`},siege:{name:"Siege line",icon:"bomber",hue:"#ff9a5c",of:["bombers","torpedo","driver","busters","longshot"],at:[3,5],gives:[.3,.7],say:o=>`Bombers, torpedoes and mass drivers hit battleships and flagships ${Me(o)} harder`,brief:o=>`${Me(o)} more damage to big ships`},pack:{name:"Wolf pack",icon:"fly",hue:"#ffd76a",of:["destroyer","engines","packlink"],at:[3,5],gives:[.35,.75],say:o=>`Destroyers fire ${Me(o)} faster`,brief:o=>`destroyers fire ${Me(o)} faster`},crew:{name:"Engineers",icon:"wrench",hue:"#7fe3a1",of:["medic","repair","armour","control"],at:[3,5],gives:[.006,.014],say:o=>`Every ship mends ${Me(o)} of its hull each second`,brief:o=>`hulls mend ${Me(o)} a second`}},Me=o=>`${Math.round(o*1e3)/10}%`,ur=.5,pr=5,gv=Object.keys(dr);var mr=3,Av={wings:{name:"Carrier command",icon:"craft",good:"Wings cost no command",bad:"Wings have 30% less hull"},ranks:{name:"Close ranks",icon:"cover",good:"Your front row takes 20% less damage",bad:"Your back row deals 20% less, except black holes"},hunters:{name:"Head hunters",icon:"elite",good:"Elites give two ship picks",bad:"One battle in three becomes an elite"},guns:{name:"All power to guns",icon:"hit",good:"Your weapons deal 20% more, except black holes",bad:"Your ships have 15% less hull"},strike:{name:"First strike",icon:"loader",good:"Your fleet fires 30% faster for the first 15\xA0s",bad:"It fires 10% slower after that"},yards:{name:"Salvage crews",icon:"wrench",good:"What falls comes back for free, ships at half hull",bad:"Upgrades cost 15% more"},full:{name:"All hands",icon:"loadouts",good:"Two more ships in every hand",bad:"No Redraw"},light:{name:"Light fleet",icon:"fly",good:"Destroyers get 30% more hull and damage, except black holes",bad:"Battleships cost 1 more command"},hold:{name:"Hold the line",icon:"shield",good:"Your flagship takes 25% less damage",bad:"Your fleet can not retreat"},quarter:{name:"No quarter",icon:"lance",good:"You hit ships with less than half their hull 35% harder",bad:"You hit all others 10% less"},raider:{name:"Privateers",icon:"trade",good:"Battles pay 50% more scrap",bad:"Repairs and rebuilding cost 50% more"},heavy:{name:"Few but heavy",icon:"armour",good:"4 more command",bad:"One card less in every hand"},wolves:{name:"Hunting party",icon:"fly",good:"Destroyers dodge 25% of shots",bad:"Your flagship has 15% less hull"},wave:{name:"First wave",icon:"craft",good:"Wings have 25% more hull and damage",bad:"Your ships deal 10% less, except black holes"},static:{name:"Static field",icon:"ion",good:"Ion, stasis and arc weapons deal 45% more",bad:"All others deal 10% less, except black holes"},bulwark:{name:"Bulwark",icon:"shield",good:"Shields are 40% stronger",bad:"Your ships have 10% less hull"},bombard:{name:"Bombardment",icon:"bomber",good:"Bombers, torpedoes and mass drivers deal 25% more",bad:"The guns of your ships deal 20% less"},haul:{name:"Long haul",icon:"wrench",good:"Repairs mend 60% more hull",bad:"Your weapons deal 10% less, except black holes"},deck:{own:!0,name:"Flight deck",icon:"hangar",good:"Wings deal 15% more, and come back for free when they fall",bad:"Battleships cost 1 more command"},iron:{own:!0,name:"Iron wall",icon:"armour",good:"Battleships cost 1 less command",bad:"Wings cost 1 more command"},shadow:{own:!0,name:"Silent running",icon:"cloak",good:`The enemy holds its fire for the first ${mr}\xA0s`,bad:"Your ships have 10% less hull"}};var Zv={at:.5,each:1/3};var $v=Object.keys(Kt);var Ji=[1.9,40,68,112,172];function Zc(o){let e={position:[],normal:[],color:[],nozzle:[],zone:[],tear:[]},t=I(),n=I(),i=0;for(let s of[!1,!0]){for(let{geo:r,at:a,rot:c,gun:l=0,home:h=0,end:f=1/0}of o){let d=r.attributes,u=d.zone.array;for(let p=0;p<u.length;p++)u[p]<0||(u[p]>31||p>=f)!==s||(t.fromBufferAttribute(d.position,p),n.fromBufferAttribute(d.normal,p),a&&(t.applyQuaternion(c).add(a),n.applyQuaternion(c)),e.position.push(t.x,t.y,t.z),e.normal.push(n.x,n.y,n.z),e.color.push(d.color.getX(p),d.color.getY(p),d.color.getZ(p)),e.nozzle.push(d.nozzle.getX(p),d.nozzle.getY(p)),e.zone.push(l?h:u[p]),l?e.tear.push(l,0,0,0):e.tear.push(d.tear.getX(p),d.tear.getY(p),d.tear.getZ(p),d.tear.getW(p)))}s||(i=e.zone.length)}return{position:new Float32Array(e.position),normal:Int8Array.from(e.normal,s=>Math.round(s*127)),color:new Float32Array(e.color),nozzle:new Float32Array(e.nozzle),zone:Float32Array.from(e.zone),tear:new Float32Array(e.tear),skin:i}}var gr="5-dock",Ki=Fe(gr),$c=[0,1].map(()=>({sweep:Ki.range(.8,1.2),arm:Ki.range(.88,1.08),fin:Ki.range(.9,1.25)}));function Ar({kind:o,side:e,family:t,light:n}){let i=Kt[o],s=i.rank??0,r=s&&Xt({family:t},s),a={...$c[e],side:e,sign:1-e*2,family:t,light:n,color:cr(new q(n)),ships:[],wings:[]},l=rr({seed:gr},a,s,!1,o==="bombers",s&&"small",i.pic==="m"||(i.pic??!1)),h=[{geo:l.geo,end:l.solids.at(-1).end}],f=new he;if(s){let d=or(a),u={rot:new Y},p=Object.fromEntries([...new Set(d)].map(m=>[m,ar(a,m)]));t===1&&hr(l.geo,.95),l.mounts.forEach((m,g)=>{let A=I(...m),y=new Y,M=new Y,x=p[d[g]];fr(u,A,-Math.sign(A.z*A.y)*.12,.105,y,M),h.push({geo:x.base.geo,at:A,rot:y,gun:g+1,home:it(r,A)},{geo:x.geo,at:A,rot:M,gun:g+1,home:it(r,A)})})}for(let d of l.solids)f.union(d.box);return{...Zc(h),low:f.min.toArray(),high:f.max.toArray(),engines:l.engines.map(({x:d,y:u,z:p,size:m})=>({x:d,y:u,z:p,size:m})),edges:Float32Array.from((l.edges??[]).flatMap(({a:d,b:u,id:p,bit:m,normal:g})=>[d.x,d.y,d.z,u.x,u.y,u.z,p,m,g.x,g.y,g.z])),mounts:s?l.mounts:[],jets:l.thrusters.map(({x:d,y:u,z:p,dx:m,dy:g,dz:A})=>({x:d,y:u,z:p,dx:m,dy:g,dz:A})),length:s?Ji[s]:Ji[0]*(o==="bombers"?1.38:1)}}onmessage=({data:{id:o,...e}})=>{let t=Ar(e);postMessage({id:o,hull:t},[t.position.buffer,t.normal.buffer,t.color.buffer,t.nozzle.buffer,t.zone.buffer,t.tear.buffer,t.edges.buffer])};
