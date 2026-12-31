var vs=1;var ys=3;var ui=0,pi=1,mi=2,Ai=3,gi=4,xi=5,vi=6,yi=7,_s=0,bs=1,Ms=2;var Ii=1,Li=2,Bi=3,ki=4,Ni=5,Oi=6,Fi=7;var Ui=300;var ws=302;var xn=1e3,Tt=1001,_i=1002;var zi=1006;var Gi=1008;var Vi=1009;var Ss=1015;var Ts=1023;var Wt=2300,vn=2301,mn=2302,bi=2303,Mi=2400,wi=2401,Si=2402;var On="",Te="srgb",Ti="srgb-linear",Ei="linear",An="srgb";var Es=35044;var Vt=2e3,Pi=2001;function wr(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Sr(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Ci(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}var is={},yn=null;function Ps(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function le(...r){r=Ps(r);let e="THREE."+r.shift();if(yn)yn("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function ie(...r){r=Ps(r);let e="THREE."+r.shift();if(yn)yn("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function gn(...r){let e=r.join(" ");e in is||(is[e]=!0,le(...r))}var Tr={[ui]:ui,[mi]:vi,[gi]:gi,[Ai]:xi,[pi]:pi,[vi]:mi,[yi]:yi,[xi]:Ai},ht=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},pe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ss=1234567,Cs=Math.PI/180,Hi=180/Math.PI;function Qt(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pe[r&255]+pe[r>>8&255]+pe[r>>16&255]+pe[r>>24&255]+"-"+pe[e&255]+pe[e>>8&255]+"-"+pe[e>>16&15|64]+pe[e>>24&255]+"-"+pe[t&63|128]+pe[t>>8&255]+"-"+pe[t>>16&255]+pe[t>>24&255]+pe[n&255]+pe[n>>8&255]+pe[n>>16&255]+pe[n>>24&255]).toLowerCase()}function X(r,e,t){return Math.max(e,Math.min(t,r))}function Wi(r,e){return(r%e+e)%e}function Er(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function Pr(r,e,t){return r!==e?(t-r)/(e-r):0}function Ht(r,e,t){return(1-t)*r+t*e}function Cr(r,e,t,n){return Ht(r,e,1-Math.exp(-t*n))}function Dr(r,e=1){return e-Math.abs(Wi(r,e*2)-e)}function Rr(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function Ir(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Lr(r,e){return r+Math.floor(Math.random()*(e-r+1))}function Br(r,e){return r+Math.random()*(e-r)}function kr(r){return r*(.5-Math.random())}function Nr(r){r!==void 0&&(ss=r);let e=ss+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Or(r){return r*Cs}function Fr(r){return r*Hi}function Ur(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function zr(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Ds(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Gr(r,e,t,n,i){let s=Math.cos,o=Math.sin,a=s(t/2),h=o(t/2),l=s((e+n)/2),c=o((e+n)/2),d=s((e-n)/2),f=o((e-n)/2),p=s((n-e)/2),u=o((n-e)/2);switch(i){case"XYX":r.set(a*c,h*d,h*f,a*l);break;case"YZY":r.set(h*f,a*c,h*d,a*l);break;case"ZXZ":r.set(h*d,h*f,a*c,a*l);break;case"XZX":r.set(a*c,h*u,h*p,a*l);break;case"YXY":r.set(h*p,a*c,h*u,a*l);break;case"ZYZ":r.set(h*u,h*p,a*c,a*l);break;default:le("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function qi(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Rs(r,e){if(e.constructor===Float32Array)return r;let t=qi(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function Is(r,e){if(e.constructor===Float32Array)return r;let t=qi(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}var fe={DEG2RAD:Cs,RAD2DEG:Hi,generateUUID:Qt,clamp:X,euclideanModulo:Wi,mapLinear:Er,inverseLerp:Pr,lerp:Ht,damp:Cr,pingpong:Dr,smoothstep:Rr,smootherstep:Ir,randInt:Lr,randFloat:Br,randFloatSpread:kr,seededRandom:Nr,degToRad:Or,radToDeg:Fr,isPowerOfTwo:Ur,ceilPowerOfTwo:zr,floorPowerOfTwo:Ds,setQuaternionFromProperEuler:Gr,normalize:Is,denormalize:Rs},Ae=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=X(this.x,e.x,t.x),this.y=X(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=X(this.x,e,t),this.y=X(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(X(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(X(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Y=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let h=n[i+0],l=n[i+1],c=n[i+2],d=n[i+3],f=s[o+0],p=s[o+1],u=s[o+2],A=s[o+3];if(d!==A||h!==f||l!==p||c!==u){let m=h*f+l*p+c*u+d*A;m<0&&(f=-f,p=-p,u=-u,A=-A,m=-m);let g=1-a;if(m<.9995){let v=Math.acos(m),_=Math.sin(v);g=Math.sin(g*v)/_,a=Math.sin(a*v)/_,h=h*g+f*a,l=l*g+p*a,c=c*g+u*a,d=d*g+A*a}else{h=h*g+f*a,l=l*g+p*a,c=c*g+u*a,d=d*g+A*a;let v=1/Math.sqrt(h*h+l*l+c*c+d*d);h*=v,l*=v,c*=v,d*=v}}e[t]=h,e[t+1]=l,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],h=n[i+1],l=n[i+2],c=n[i+3],d=s[o],f=s[o+1],p=s[o+2],u=s[o+3];return e[t]=a*u+c*d+h*p-l*f,e[t+1]=h*u+c*f+l*d-a*p,e[t+2]=l*u+c*p+a*f-h*d,e[t+3]=c*u-a*d-h*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,h=Math.sin,l=a(n/2),c=a(i/2),d=a(s/2),f=h(n/2),p=h(i/2),u=h(s/2);switch(o){case"XYZ":this._x=f*c*d+l*p*u,this._y=l*p*d-f*c*u,this._z=l*c*u+f*p*d,this._w=l*c*d-f*p*u;break;case"YXZ":this._x=f*c*d+l*p*u,this._y=l*p*d-f*c*u,this._z=l*c*u-f*p*d,this._w=l*c*d+f*p*u;break;case"ZXY":this._x=f*c*d-l*p*u,this._y=l*p*d+f*c*u,this._z=l*c*u+f*p*d,this._w=l*c*d-f*p*u;break;case"ZYX":this._x=f*c*d-l*p*u,this._y=l*p*d+f*c*u,this._z=l*c*u-f*p*d,this._w=l*c*d+f*p*u;break;case"YZX":this._x=f*c*d+l*p*u,this._y=l*p*d+f*c*u,this._z=l*c*u-f*p*d,this._w=l*c*d-f*p*u;break;case"XZY":this._x=f*c*d-l*p*u,this._y=l*p*d-f*c*u,this._z=l*c*u+f*p*d,this._w=l*c*d+f*p*u;break;default:le("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],h=t[9],l=t[2],c=t[6],d=t[10],f=n+a+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(c-h)*p,this._y=(s-l)*p,this._z=(o-i)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(c-h)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(s+l)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(s-l)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(h+c)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-i)/p,this._x=(s+l)/p,this._y=(h+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(X(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,h=t._y,l=t._z,c=t._w;return this._x=n*c+o*a+i*l-s*h,this._y=i*c+o*h+s*a-n*l,this._z=s*c+o*l+n*h-i*a,this._w=o*c-n*a-i*h-s*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,s=-s,o=-o,a=-a);let h=1-t;if(a<.9995){let l=Math.acos(a),c=Math.sin(l);h=Math.sin(h*l)/c,t=Math.sin(t*l)/c,this._x=this._x*h+n*t,this._y=this._y*h+i*t,this._z=this._z*h+s*t,this._w=this._w*h+o*t,this._onChangeCallback()}else this._x=this._x*h+n*t,this._y=this._y*h+i*t,this._z=this._z*h+s*t,this._w=this._w*h+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rs.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rs.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,h=e.w,l=2*(o*i-a*n),c=2*(a*t-s*i),d=2*(s*n-o*t);return this.x=t+h*l+o*d-a*c,this.y=n+h*c+a*l-s*d,this.z=i+h*d+s*c-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=X(this.x,e.x,t.x),this.y=X(this.y,e.y,t.y),this.z=X(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=X(this.x,e,t),this.y=X(this.y,e,t),this.z=X(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(X(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,h=t.z;return this.x=i*h-s*a,this.y=s*o-n*h,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Zn.copy(this).projectOnVector(e),this.sub(Zn)}reflect(e){return this.sub(Zn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(X(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zn=new C,rs=new Y,H=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,o,a,h,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,h,l)}set(e,t,n,i,s,o,a,h,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=h,c[6]=n,c[7]=o,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],h=n[6],l=n[1],c=n[4],d=n[7],f=n[2],p=n[5],u=n[8],A=i[0],m=i[3],g=i[6],v=i[1],_=i[4],x=i[7],M=i[2],T=i[5],D=i[8];return s[0]=o*A+a*v+h*M,s[3]=o*m+a*_+h*T,s[6]=o*g+a*x+h*D,s[1]=l*A+c*v+d*M,s[4]=l*m+c*_+d*T,s[7]=l*g+c*x+d*D,s[2]=f*A+p*v+u*M,s[5]=f*m+p*_+u*T,s[8]=f*g+p*x+u*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],h=e[6],l=e[7],c=e[8];return t*o*c-t*a*l-n*s*c+n*a*h+i*s*l-i*o*h}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],h=e[6],l=e[7],c=e[8],d=c*o-a*l,f=a*h-c*s,p=l*s-o*h,u=t*d+n*f+i*p;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/u;return e[0]=d*A,e[1]=(i*l-c*n)*A,e[2]=(a*n-i*o)*A,e[3]=f*A,e[4]=(c*t-i*h)*A,e[5]=(i*s-a*t)*A,e[6]=p*A,e[7]=(n*h-l*t)*A,e[8]=(o*t-n*s)*A,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let h=Math.cos(s),l=Math.sin(s);return this.set(n*h,n*l,-n*(h*o+l*a)+o+e,-i*l,i*h,-i*(-l*o+h*a)+a+t,0,0,1),this}scale(e,t){return gn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Jn.makeScale(e,t)),this}rotate(e){return gn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Jn.makeRotation(-e)),this}translate(e,t){return gn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Jn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Jn=new H,os=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),as=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vr(){let r={enabled:!0,workingColorSpace:Ti,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===An&&(i.r=$e(i.r),i.g=$e(i.g),i.b=$e(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===An&&(i.r=Et(i.r),i.g=Et(i.g),i.b=Et(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===On?Ei:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Ti]:{primaries:e,whitePoint:n,transfer:Ei,toXYZ:os,fromXYZ:as,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Te},outputColorSpaceConfig:{drawingBufferColorSpace:Te}},[Te]:{primaries:e,whitePoint:n,transfer:An,toXYZ:os,fromXYZ:as,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Te}}}),r}var Se=Vr();function $e(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Et(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var mt,_n=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mt===void 0&&(mt=Ci("canvas")),mt.width=e.width,mt.height=e.height;let i=mt.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=mt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ci("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=$e(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor($e(t[n]/255)*255):t[n]=$e(t[n]);return{data:t,width:e.width,height:e.height}}else return le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Hr=0,bn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hr++}),this.uuid=Qt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Kn(i[o].image)):s.push(Kn(i[o]))}else s=Kn(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Kn(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?_n.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(le("Texture: Unable to serialize Texture."),{})}var Wr=0,jn=new C,Pt=class r extends ht{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=Tt,i=Tt,s=zi,o=Gi,a=Ts,h=Vi,l=r.DEFAULT_ANISOTROPY,c=On){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wr++}),this.uuid=Qt(),this.name="",this.source=new bn(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=h,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jn).x}get height(){return this.source.getSize(jn).y}get depth(){return this.source.getSize(jn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){le(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){le(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ui)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xn:e.x=e.x-Math.floor(e.x);break;case Tt:e.x=e.x<0?0:1;break;case _i:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xn:e.y=e.y-Math.floor(e.y);break;case Tt:e.y=e.y<0?0:1;break;case _i:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Pt.DEFAULT_IMAGE=null;Pt.DEFAULT_MAPPING=Ui;Pt.DEFAULT_ANISOTROPY=1;var Oe=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,h=e.elements,l=h[0],c=h[4],d=h[8],f=h[1],p=h[5],u=h[9],A=h[2],m=h[6],g=h[10];if(Math.abs(c-f)<.01&&Math.abs(d-A)<.01&&Math.abs(u-m)<.01){if(Math.abs(c+f)<.1&&Math.abs(d+A)<.1&&Math.abs(u+m)<.1&&Math.abs(l+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,x=(p+1)/2,M=(g+1)/2,T=(c+f)/4,D=(d+A)/4,B=(u+m)/4;return _>x&&_>M?_<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(_),i=T/n,s=D/n):x>M?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=T/i,s=B/i):M<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(M),n=D/s,i=B/s),this.set(n,i,s,t),this}let v=Math.sqrt((m-u)*(m-u)+(d-A)*(d-A)+(f-c)*(f-c));return Math.abs(v)<.001&&(v=1),this.x=(m-u)/v,this.y=(d-A)/v,this.z=(f-c)/v,this.w=Math.acos((l+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=X(this.x,e.x,t.x),this.y=X(this.y,e.y,t.y),this.z=X(this.z,e.z,t.z),this.w=X(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=X(this.x,e,t),this.y=X(this.y,e,t),this.z=X(this.z,e,t),this.w=X(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(X(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var ke=class r{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,o,a,h,l,c,d,f,p,u,A,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,h,l,c,d,f,p,u,A,m)}set(e,t,n,i,s,o,a,h,l,c,d,f,p,u,A,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=s,g[5]=o,g[9]=a,g[13]=h,g[2]=l,g[6]=c,g[10]=d,g[14]=f,g[3]=p,g[7]=u,g[11]=A,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/At.setFromMatrixColumn(e,0).length(),s=1/At.setFromMatrixColumn(e,1).length(),o=1/At.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),h=Math.cos(i),l=Math.sin(i),c=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let f=o*c,p=o*d,u=a*c,A=a*d;t[0]=h*c,t[4]=-h*d,t[8]=l,t[1]=p+u*l,t[5]=f-A*l,t[9]=-a*h,t[2]=A-f*l,t[6]=u+p*l,t[10]=o*h}else if(e.order==="YXZ"){let f=h*c,p=h*d,u=l*c,A=l*d;t[0]=f+A*a,t[4]=u*a-p,t[8]=o*l,t[1]=o*d,t[5]=o*c,t[9]=-a,t[2]=p*a-u,t[6]=A+f*a,t[10]=o*h}else if(e.order==="ZXY"){let f=h*c,p=h*d,u=l*c,A=l*d;t[0]=f-A*a,t[4]=-o*d,t[8]=u+p*a,t[1]=p+u*a,t[5]=o*c,t[9]=A-f*a,t[2]=-o*l,t[6]=a,t[10]=o*h}else if(e.order==="ZYX"){let f=o*c,p=o*d,u=a*c,A=a*d;t[0]=h*c,t[4]=u*l-p,t[8]=f*l+A,t[1]=h*d,t[5]=A*l+f,t[9]=p*l-u,t[2]=-l,t[6]=a*h,t[10]=o*h}else if(e.order==="YZX"){let f=o*h,p=o*l,u=a*h,A=a*l;t[0]=h*c,t[4]=A-f*d,t[8]=u*d+p,t[1]=d,t[5]=o*c,t[9]=-a*c,t[2]=-l*c,t[6]=p*d+u,t[10]=f-A*d}else if(e.order==="XZY"){let f=o*h,p=o*l,u=a*h,A=a*l;t[0]=h*c,t[4]=-d,t[8]=l*c,t[1]=f*d+A,t[5]=o*c,t[9]=p*d-u,t[2]=u*d-p,t[6]=a*c,t[10]=A*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qr,e,Xr)}lookAt(e,t,n){let i=this.elements;return ye.subVectors(e,t),ye.lengthSq()===0&&(ye.z=1),ye.normalize(),Je.crossVectors(n,ye),Je.lengthSq()===0&&(Math.abs(n.z)===1?ye.x+=1e-4:ye.z+=1e-4,ye.normalize(),Je.crossVectors(n,ye)),Je.normalize(),rn.crossVectors(ye,Je),i[0]=Je.x,i[4]=rn.x,i[8]=ye.x,i[1]=Je.y,i[5]=rn.y,i[9]=ye.y,i[2]=Je.z,i[6]=rn.z,i[10]=ye.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],h=n[8],l=n[12],c=n[1],d=n[5],f=n[9],p=n[13],u=n[2],A=n[6],m=n[10],g=n[14],v=n[3],_=n[7],x=n[11],M=n[15],T=i[0],D=i[4],B=i[8],w=i[12],b=i[1],E=i[5],P=i[9],O=i[13],G=i[2],V=i[6],Z=i[10],oe=i[14],j=i[3],y=i[7],S=i[11],I=i[15];return s[0]=o*T+a*b+h*G+l*j,s[4]=o*D+a*E+h*V+l*y,s[8]=o*B+a*P+h*Z+l*S,s[12]=o*w+a*O+h*oe+l*I,s[1]=c*T+d*b+f*G+p*j,s[5]=c*D+d*E+f*V+p*y,s[9]=c*B+d*P+f*Z+p*S,s[13]=c*w+d*O+f*oe+p*I,s[2]=u*T+A*b+m*G+g*j,s[6]=u*D+A*E+m*V+g*y,s[10]=u*B+A*P+m*Z+g*S,s[14]=u*w+A*O+m*oe+g*I,s[3]=v*T+_*b+x*G+M*j,s[7]=v*D+_*E+x*V+M*y,s[11]=v*B+_*P+x*Z+M*S,s[15]=v*w+_*O+x*oe+M*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],h=e[9],l=e[13],c=e[2],d=e[6],f=e[10],p=e[14],u=e[3],A=e[7],m=e[11],g=e[15],v=h*p-l*f,_=a*p-l*d,x=a*f-h*d,M=o*p-l*c,T=o*f-h*c,D=o*d-a*c;return t*(A*v-m*_+g*x)-n*(u*v-m*M+g*T)+i*(u*_-A*M+g*D)-s*(u*x-A*T+m*D)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],o=e[5],a=e[9],h=e[2],l=e[6],c=e[10];return t*(o*c-a*l)-n*(s*c-a*h)+i*(s*l-o*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],h=e[6],l=e[7],c=e[8],d=e[9],f=e[10],p=e[11],u=e[12],A=e[13],m=e[14],g=e[15],v=t*a-n*o,_=t*h-i*o,x=t*l-s*o,M=n*h-i*a,T=n*l-s*a,D=i*l-s*h,B=c*A-d*u,w=c*m-f*u,b=c*g-p*u,E=d*m-f*A,P=d*g-p*A,O=f*g-p*m,G=v*O-_*P+x*E+M*b-T*w+D*B;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/G;return e[0]=(a*O-h*P+l*E)*V,e[1]=(i*P-n*O-s*E)*V,e[2]=(A*D-m*T+g*M)*V,e[3]=(f*T-d*D-p*M)*V,e[4]=(h*b-o*O-l*w)*V,e[5]=(t*O-i*b+s*w)*V,e[6]=(m*x-u*D-g*_)*V,e[7]=(c*D-f*x+p*_)*V,e[8]=(o*P-a*b+l*B)*V,e[9]=(n*b-t*P-s*B)*V,e[10]=(u*T-A*x+g*v)*V,e[11]=(d*x-c*T-p*v)*V,e[12]=(a*w-o*E-h*B)*V,e[13]=(t*E-n*w+i*B)*V,e[14]=(A*_-u*M-m*v)*V,e[15]=(c*M-d*_+f*v)*V,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,h=e.z,l=s*o,c=s*a;return this.set(l*o+n,l*a-i*h,l*h+i*a,0,l*a+i*h,c*a+n,c*h-i*o,0,l*h-i*a,c*h+i*o,s*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,h=t._w,l=s+s,c=o+o,d=a+a,f=s*l,p=s*c,u=s*d,A=o*c,m=o*d,g=a*d,v=h*l,_=h*c,x=h*d,M=n.x,T=n.y,D=n.z;return i[0]=(1-(A+g))*M,i[1]=(p+x)*M,i[2]=(u-_)*M,i[3]=0,i[4]=(p-x)*T,i[5]=(1-(f+g))*T,i[6]=(m+v)*T,i[7]=0,i[8]=(u+_)*D,i[9]=(m-v)*D,i[10]=(1-(f+A))*D,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=At.set(i[0],i[1],i[2]).length(),a=At.set(i[4],i[5],i[6]).length(),h=At.set(i[8],i[9],i[10]).length();s<0&&(o=-o),De.copy(this);let l=1/o,c=1/a,d=1/h;return De.elements[0]*=l,De.elements[1]*=l,De.elements[2]*=l,De.elements[4]*=c,De.elements[5]*=c,De.elements[6]*=c,De.elements[8]*=d,De.elements[9]*=d,De.elements[10]*=d,t.setFromRotationMatrix(De),n.x=o,n.y=a,n.z=h,this}makePerspective(e,t,n,i,s,o,a=Vt,h=!1){let l=this.elements,c=2*s/(t-e),d=2*s/(n-i),f=(t+e)/(t-e),p=(n+i)/(n-i),u,A;if(h)u=s/(o-s),A=o*s/(o-s);else if(a===Vt)u=-(o+s)/(o-s),A=-2*o*s/(o-s);else if(a===Pi)u=-o/(o-s),A=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=A,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=Vt,h=!1){let l=this.elements,c=2/(t-e),d=2/(n-i),f=-(t+e)/(t-e),p=-(n+i)/(n-i),u,A;if(h)u=1/(o-s),A=o/(o-s);else if(a===Vt)u=-2/(o-s),A=-(o+s)/(o-s);else if(a===Pi)u=-1/(o-s),A=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=u,l[14]=A,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},At=new C,De=new ke,qr=new C(0,0,0),Xr=new C(1,1,1),Je=new C,rn=new C,ye=new C,ls=new ke,cs=new Y,dt=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],h=i[1],l=i[5],c=i[9],d=i[2],f=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(X(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-X(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(h,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(X(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(h,s));break;case"ZYX":this._y=Math.asin(-X(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(h,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(X(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-X(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:le("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ls.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ls,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cs.setFromEuler(this),this.setFromQuaternion(cs,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dt.DEFAULT_ORDER="XYZ";var Mn=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Yr=0,hs=new C,gt=new Y,We=new ke,on=new C,Ft=new C,Qr=new C,$r=new Y,ds=new C(1,0,0),fs=new C(0,1,0),us=new C(0,0,1),ps={type:"added"},Zr={type:"removed"},xt={type:"childadded",child:null},ei={type:"childremoved",child:null},ft=class r extends ht{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yr++}),this.uuid=Qt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new C,t=new dt,n=new Y,i=new C(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ke},normalMatrix:{value:new H}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gt.setFromAxisAngle(e,t),this.quaternion.multiply(gt),this}rotateOnWorldAxis(e,t){return gt.setFromAxisAngle(e,t),this.quaternion.premultiply(gt),this}rotateX(e){return this.rotateOnAxis(ds,e)}rotateY(e){return this.rotateOnAxis(fs,e)}rotateZ(e){return this.rotateOnAxis(us,e)}translateOnAxis(e,t){return hs.copy(e).applyQuaternion(this.quaternion),this.position.add(hs.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ds,e)}translateY(e){return this.translateOnAxis(fs,e)}translateZ(e){return this.translateOnAxis(us,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(We.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?on.copy(e):on.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ft.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?We.lookAt(Ft,on,this.up):We.lookAt(on,Ft,this.up),this.quaternion.setFromRotationMatrix(We),i&&(We.extractRotation(i.matrixWorld),gt.setFromRotationMatrix(We),this.quaternion.premultiply(gt.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ie("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ps),xt.child=e,this.dispatchEvent(xt),xt.child=null):ie("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zr),ei.child=e,this.dispatchEvent(ei),ei.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),We.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),We.multiply(e.parent.matrixWorld)),e.applyMatrix4(We),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ps),xt.child=e,this.dispatchEvent(xt),xt.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ft,e,Qr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ft,$r,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let h=a.shapes;if(Array.isArray(h))for(let l=0,c=h.length;l<c;l++){let d=h[l];s(e.shapes,d)}else s(e.shapes,h)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let h=0,l=this.material.length;h<l;h++)a.push(s(e.materials,this.material[h]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let h=this.animations[a];i.animations.push(s(e.animations,h))}}if(t){let a=o(e.geometries),h=o(e.materials),l=o(e.textures),c=o(e.images),d=o(e.shapes),f=o(e.skeletons),p=o(e.animations),u=o(e.nodes);a.length>0&&(n.geometries=a),h.length>0&&(n.materials=h),l.length>0&&(n.textures=l),c.length>0&&(n.images=c),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),u.length>0&&(n.nodes=u)}return n.object=i,n;function o(a){let h=[];for(let l in a){let c=a[l];delete c.metadata,h.push(c)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ft.DEFAULT_UP=new C(0,1,0);ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ls={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ke={h:0,s:0,l:0},an={h:0,s:0,l:0};function ti(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Te){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Se.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Se.workingColorSpace){return this.r=e,this.g=t,this.b=n,Se.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Se.workingColorSpace){if(e=Wi(e,1),t=X(t,0,1),n=X(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=ti(o,s,e+1/3),this.g=ti(o,s,e),this.b=ti(o,s,e-1/3)}return Se.colorSpaceToWorking(this,i),this}setStyle(e,t=Te){function n(s){s!==void 0&&parseFloat(s)<1&&le("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:le("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);le("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Te){let n=Ls[e.toLowerCase()];return n!==void 0?this.setHex(n,t):le("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$e(e.r),this.g=$e(e.g),this.b=$e(e.b),this}copyLinearToSRGB(e){return this.r=Et(e.r),this.g=Et(e.g),this.b=Et(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Te){return Se.workingToColorSpace(me.copy(this),e),Math.round(X(me.r*255,0,255))*65536+Math.round(X(me.g*255,0,255))*256+Math.round(X(me.b*255,0,255))}getHexString(e=Te){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Se.workingColorSpace){Se.workingToColorSpace(me.copy(this),t);let n=me.r,i=me.g,s=me.b,o=Math.max(n,i,s),a=Math.min(n,i,s),h,l,c=(a+o)/2;if(a===o)h=0,l=0;else{let d=o-a;switch(l=c<=.5?d/(o+a):d/(2-o-a),o){case n:h=(i-s)/d+(i<s?6:0);break;case i:h=(s-n)/d+2;break;case s:h=(n-i)/d+4;break}h/=6}return e.h=h,e.s=l,e.l=c,e}getRGB(e,t=Se.workingColorSpace){return Se.workingToColorSpace(me.copy(this),t),e.r=me.r,e.g=me.g,e.b=me.b,e}getStyle(e=Te){Se.workingToColorSpace(me.copy(this),e);let t=me.r,n=me.g,i=me.b;return e!==Te?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ke),this.setHSL(Ke.h+e,Ke.s+t,Ke.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ke),e.getHSL(an);let n=Ht(Ke.h,an.h,t),i=Ht(Ke.s,an.s,t),s=Ht(Ke.l,an.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},me=new W;W.NAMES=Ls;var Re=new C,qe=new C,ni=new C,Xe=new C,vt=new C,yt=new C,ms=new C,ii=new C,si=new C,ri=new C,oi=new Oe,ai=new Oe,li=new Oe,qt=class r{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Re.subVectors(e,t),i.cross(Re);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Re.subVectors(i,t),qe.subVectors(n,t),ni.subVectors(e,t);let o=Re.dot(Re),a=Re.dot(qe),h=Re.dot(ni),l=qe.dot(qe),c=qe.dot(ni),d=o*l-a*a;if(d===0)return s.set(0,0,0),null;let f=1/d,p=(l*h-a*c)*f,u=(o*c-a*h)*f;return s.set(1-p-u,u,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Xe)===null?!1:Xe.x>=0&&Xe.y>=0&&Xe.x+Xe.y<=1}static getInterpolation(e,t,n,i,s,o,a,h){return this.getBarycoord(e,t,n,i,Xe)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(s,Xe.x),h.addScaledVector(o,Xe.y),h.addScaledVector(a,Xe.z),h)}static getInterpolatedAttribute(e,t,n,i,s,o){return oi.setScalar(0),ai.setScalar(0),li.setScalar(0),oi.fromBufferAttribute(e,t),ai.fromBufferAttribute(e,n),li.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(oi,s.x),o.addScaledVector(ai,s.y),o.addScaledVector(li,s.z),o}static isFrontFacing(e,t,n,i){return Re.subVectors(n,t),qe.subVectors(e,t),Re.cross(qe).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Re.subVectors(this.c,this.b),qe.subVectors(this.a,this.b),Re.cross(qe).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;vt.subVectors(i,n),yt.subVectors(s,n),ii.subVectors(e,n);let h=vt.dot(ii),l=yt.dot(ii);if(h<=0&&l<=0)return t.copy(n);si.subVectors(e,i);let c=vt.dot(si),d=yt.dot(si);if(c>=0&&d<=c)return t.copy(i);let f=h*d-c*l;if(f<=0&&h>=0&&c<=0&&h-c>0)return o=h/(h-c),t.copy(n).addScaledVector(vt,o);ri.subVectors(e,s);let p=vt.dot(ri),u=yt.dot(ri);if(u>=0&&p<=u)return t.copy(s);let A=p*l-h*u;if(A<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(yt,a);let m=c*u-p*d;if(m<=0&&d-c>=0&&p-u>=0)return ms.subVectors(s,i),a=(d-c)/(d-c+(p-u)),t.copy(i).addScaledVector(ms,a);let g=1/(m+A+f);return o=A*g,a=f*g,t.copy(n).addScaledVector(vt,o).addScaledVector(yt,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},de=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ie.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ie.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ie.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ie):Ie.fromBufferAttribute(s,o),Ie.applyMatrix4(e.matrixWorld),this.expandByPoint(Ie);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ln.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ln.copy(n.boundingBox)),ln.applyMatrix4(e.matrixWorld),this.union(ln)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ie),Ie.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ut),cn.subVectors(this.max,Ut),_t.subVectors(e.a,Ut),bt.subVectors(e.b,Ut),Mt.subVectors(e.c,Ut),je.subVectors(bt,_t),et.subVectors(Mt,bt),lt.subVectors(_t,Mt);let t=[0,-je.z,je.y,0,-et.z,et.y,0,-lt.z,lt.y,je.z,0,-je.x,et.z,0,-et.x,lt.z,0,-lt.x,-je.y,je.x,0,-et.y,et.x,0,-lt.y,lt.x,0];return!ci(t,_t,bt,Mt,cn)||(t=[1,0,0,0,1,0,0,0,1],!ci(t,_t,bt,Mt,cn))?!1:(hn.crossVectors(je,et),t=[hn.x,hn.y,hn.z],ci(t,_t,bt,Mt,cn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ie).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ie).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ye[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ye[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ye[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ye[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ye[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ye[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ye[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ye[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ye),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ye=[new C,new C,new C,new C,new C,new C,new C,new C],Ie=new C,ln=new de,_t=new C,bt=new C,Mt=new C,je=new C,et=new C,lt=new C,Ut=new C,cn=new C,hn=new C,ct=new C;function ci(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){ct.fromArray(r,s);let a=i.x*Math.abs(ct.x)+i.y*Math.abs(ct.y)+i.z*Math.abs(ct.z),h=e.dot(ct),l=t.dot(ct),c=n.dot(ct);if(Math.max(-Math.max(h,l,c),Math.min(h,l,c))>a)return!1}return!0}var ae=new C,dn=new Ae,Jr=0,Ne=class extends ht{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jr++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Es,this.updateRanges=[],this.gpuType=Ss,this.version=0,this._normalizationScale=e!==void 0?qi(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix3(e),this.setXY(t,dn.x,dn.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ae.fromBufferAttribute(this,t),ae.applyMatrix3(e),this.setXYZ(t,ae.x,ae.y,ae.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ae.fromBufferAttribute(this,t),ae.applyMatrix4(e),this.setXYZ(t,ae.x,ae.y,ae.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ae.fromBufferAttribute(this,t),ae.applyNormalMatrix(e),this.setXYZ(t,ae.x,ae.y,ae.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ae.fromBufferAttribute(this,t),ae.transformDirection(e),this.setXYZ(t,ae.x,ae.y,ae.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Rs(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Is(e,this.array)}};var wn=class extends Ne{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Sn=class extends Ne{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ee=class extends Ne{constructor(e,t,n){super(new Float32Array(e),t,n)}},Kr=new de,zt=new C,hi=new C,Tn=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Kr.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zt.subVectors(e,this.center);let t=zt.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(zt,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hi.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zt.copy(e.center).add(hi)),this.expandByPoint(zt.copy(e.center).sub(hi))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},jr=0,we=new ke,di=new ft,wt=new C,_e=new de,Gt=new de,he=new C,ut=class r extends ht{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jr++}),this.uuid=Qt(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wr(e)?Sn:wn)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new H().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return we.makeRotationFromQuaternion(e),this.applyMatrix4(we),this}rotateX(e){return we.makeRotationX(e),this.applyMatrix4(we),this}rotateY(e){return we.makeRotationY(e),this.applyMatrix4(we),this}rotateZ(e){return we.makeRotationZ(e),this.applyMatrix4(we),this}translate(e,t,n){return we.makeTranslation(e,t,n),this.applyMatrix4(we),this}scale(e,t,n){return we.makeScale(e,t,n),this.applyMatrix4(we),this}lookAt(e){return di.lookAt(e),di.updateMatrix(),this.applyMatrix4(di.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wt).negate(),this.translate(wt.x,wt.y,wt.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ee(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new de);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];_e.setFromBufferAttribute(s),this.morphTargetsRelative?(he.addVectors(this.boundingBox.min,_e.min),this.boundingBox.expandByPoint(he),he.addVectors(this.boundingBox.max,_e.max),this.boundingBox.expandByPoint(he)):(this.boundingBox.expandByPoint(_e.min),this.boundingBox.expandByPoint(_e.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(_e.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Gt.setFromBufferAttribute(a),this.morphTargetsRelative?(he.addVectors(_e.min,Gt.min),_e.expandByPoint(he),he.addVectors(_e.max,Gt.max),_e.expandByPoint(he)):(_e.expandByPoint(Gt.min),_e.expandByPoint(Gt.max))}_e.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)he.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(he));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],h=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++)he.fromBufferAttribute(a,l),h&&(wt.fromBufferAttribute(e,l),he.add(wt)),i=Math.max(i,n.distanceToSquared(he))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ne(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],h=[],l=new Uint8Array(n.count);for(let w=0;w<n.count;w++)a[w]=new C,h[w]=new C;let c=new C,d=new C,f=new C,p=new Ae,u=new Ae,A=new Ae,m=new C,g=new C;function v(w,b,E){l[w]=l[b]=l[E]=1,c.fromBufferAttribute(n,w),d.fromBufferAttribute(n,b),f.fromBufferAttribute(n,E),p.fromBufferAttribute(s,w),u.fromBufferAttribute(s,b),A.fromBufferAttribute(s,E),d.sub(c),f.sub(c),u.sub(p),A.sub(p);let P=1/(u.x*A.y-A.x*u.y);isFinite(P)&&(m.copy(d).multiplyScalar(A.y).addScaledVector(f,-u.y).multiplyScalar(P),g.copy(f).multiplyScalar(u.x).addScaledVector(d,-A.x).multiplyScalar(P),a[w].add(m),a[b].add(m),a[E].add(m),h[w].add(g),h[b].add(g),h[E].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let w=0,b=_.length;w<b;++w){let E=_[w],P=E.start,O=E.count;for(let G=P,V=P+O;G<V;G+=3)v(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let x=new C,M=new C,T=new C,D=new C;function B(w){T.fromBufferAttribute(i,w),D.copy(T);let b=a[w];x.copy(b),x.sub(T.multiplyScalar(T.dot(b))).normalize(),M.crossVectors(D,b);let P=M.dot(h[w])<0?-1:1;o.setXYZW(w,x.x,x.y,x.z,P)}for(let w=0,b=n.count;w<b;++w)l[w]&&B(w);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ne(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let i=new C,s=new C,o=new C,a=new C,h=new C,l=new C,c=new C,d=new C;if(e)for(let f=0,p=e.count;f<p;f+=3){let u=e.getX(f+0),A=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,u),s.fromBufferAttribute(t,A),o.fromBufferAttribute(t,m),c.subVectors(o,s),d.subVectors(i,s),c.cross(d),a.fromBufferAttribute(n,u),h.fromBufferAttribute(n,A),l.fromBufferAttribute(n,m),a.add(c),h.add(c),l.add(c),n.setXYZ(u,a.x,a.y,a.z),n.setXYZ(A,h.x,h.y,h.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),c.subVectors(o,s),d.subVectors(i,s),c.cross(d),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)he.fromBufferAttribute(e,t),he.normalize(),e.setXYZ(t,he.x,he.y,he.z)}toNonIndexed(){function e(a,h){let l=a.array,c=a.itemSize,d=a.normalized,f=new l.constructor(h.length*c),p=0,u=0;for(let A=0,m=h.length;A<m;A++){a.isInterleavedBufferAttribute?p=h[A]*a.data.stride+a.offset:p=h[A]*c;for(let g=0;g<c;g++)f[u++]=l[p++]}return new Ne(f,c,d)}if(this.index===null)return le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let h=i[a],l=e(h,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let h=[],l=s[a];for(let c=0,d=l.length;c<d;c++){let f=l[c],p=e(f,n);h.push(p)}t.morphAttributes[a]=h}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,h=o.length;a<h;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let l in h)h[l]!==void 0&&(e[l]=h[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let h in n){let l=n[h];e.data.attributes[h]=l.toJSON(e.data)}let i={},s=!1;for(let h in this.morphAttributes){let l=this.morphAttributes[h],c=[];for(let d=0,f=l.length;d<f;d++){let p=l[d];c.push(p.toJSON(e.data))}c.length>0&&(i[h]=c,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],d=s[l];for(let f=0,p=d.length;f<p;f++)c.push(d[f].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,c=o.length;l<c;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Qe=new C,fi=new C,fn=new C,un=new C,Ze=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qe)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qe.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qe.copy(this.origin).addScaledVector(this.direction,t),Qe.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){fi.copy(e).add(t).multiplyScalar(.5),fn.copy(t).sub(e).normalize(),un.copy(this.origin).sub(fi);let s=e.distanceTo(t)*.5,o=-this.direction.dot(fn),a=un.dot(this.direction),h=-un.dot(fn),l=un.lengthSq(),c=Math.abs(1-o*o),d,f,p,u;if(c>0)if(d=o*h-a,f=o*a-h,u=s*c,d>=0)if(f>=-u)if(f<=u){let A=1/c;d*=A,f*=A,p=d*(d+o*f+2*a)+f*(o*d+f+2*h)+l}else f=s,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*h)+l;else f=-s,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*h)+l;else f<=-u?(d=Math.max(0,-(-o*s+a)),f=d>0?-s:Math.min(Math.max(-s,-h),s),p=-d*d+f*(f+2*h)+l):f<=u?(d=0,f=Math.min(Math.max(-s,-h),s),p=f*(f+2*h)+l):(d=Math.max(0,-(o*s+a)),f=d>0?s:Math.min(Math.max(-s,-h),s),p=-d*d+f*(f+2*h)+l);else f=o>0?-s:s,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*h)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(fi).addScaledVector(fn,f),p}intersectSphere(e,t){if(e.radius<0)return null;Qe.subVectors(e.center,this.origin);let n=Qe.dot(this.direction),i=Qe.dot(Qe)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,h=n+o;return h<0?null:a<0?this.at(h,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,h,l=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),c>=0?(s=(e.min.y-f.y)*c,o=(e.max.y-f.y)*c):(s=(e.max.y-f.y)*c,o=(e.min.y-f.y)*c),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),d>=0?(a=(e.min.z-f.z)*d,h=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,h=(e.min.z-f.z)*d),n>h||a>i)||((a>n||n!==n)&&(n=a),(h<i||i!==i)&&(i=h),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Qe)!==null}intersectTriangle(e,t,n,i,s){let o=this.origin,a=this.direction,h=a.x,l=a.y,c=a.z,d=e.x-o.x,f=e.y-o.y,p=e.z-o.z,u=t.x-o.x,A=t.y-o.y,m=t.z-o.z,g=n.x-o.x,v=n.y-o.y,_=n.z-o.z,x=Math.abs(h),M=Math.abs(l),T=Math.abs(c),D,B,w,b,E,P,O,G,V,Z,oe,j;if(x>=M&&x>=T?(w=h,P=d,V=u,j=g,h>=0?(D=l,B=c,b=f,E=p,O=A,G=m,Z=v,oe=_):(D=c,B=l,b=p,E=f,O=m,G=A,Z=_,oe=v)):M>=T?(w=l,P=f,V=A,j=v,l>=0?(D=c,B=h,b=p,E=d,O=m,G=u,Z=_,oe=g):(D=h,B=c,b=d,E=p,O=u,G=m,Z=g,oe=_)):(w=c,P=p,V=m,j=_,c>=0?(D=h,B=l,b=d,E=f,O=u,G=A,Z=g,oe=v):(D=l,B=h,b=f,E=d,O=A,G=u,Z=v,oe=g)),w===0)return null;let y=D/w,S=B/w,I=1/w,U=b-y*P,k=E-S*P,$=O-y*V,q=G-S*V,ee=Z-y*j,re=oe-S*j,Me=ee*q-re*$,Nt=U*re-k*ee,Ot=$*k-q*U;if(i){if(Me<0||Nt<0||Ot<0)return null}else if((Me<0||Nt<0||Ot<0)&&(Me>0||Nt>0||Ot>0))return null;let Qn=Me+Nt+Ot;if(Qn===0)return null;let $n=I*(Me*P+Nt*V+Ot*j);return(Qn>0?$n<0:$n>0)?null:this.at($n/Qn,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};var Xt=class r extends ut{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let h=Math.min(o+a,Math.PI),l=0,c=[],d=new C,f=new C,p=[],u=[],A=[],m=[];for(let g=0;g<=n;g++){let v=[],_=g/n,x=o+_*a,M=e*Math.cos(x),T=Math.sqrt(e*e-M*M),D=0;g===0&&o===0?D=.5/t:g===n&&h===Math.PI&&(D=-.5/t);for(let B=0;B<=t;B++){let w=B/t,b=i+w*s;d.x=-T*Math.cos(b),d.y=M,d.z=T*Math.sin(b),u.push(d.x,d.y,d.z),f.copy(d).normalize(),A.push(f.x,f.y,f.z),m.push(w+D,1-_),v.push(l++)}c.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let _=c[g][v+1],x=c[g][v],M=c[g+1][v],T=c[g+1][v+1];(g!==0||o>0)&&p.push(_,x,T),(g!==n-1||h<Math.PI)&&p.push(x,M,T)}this.setIndex(p),this.setAttribute("position",new Ee(u,3)),this.setAttribute("normal",new Ee(A,3)),this.setAttribute("uv",new Ee(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Bs(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];if(As(i))i.isRenderTargetTexture?(le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(As(i[0])){let s=[];for(let o=0,a=i.length;o<a;o++)s[o]=i[o].clone();e[t][n]=s}else e[t][n]=i.slice();else e[t][n]=i}}return e}function ge(r){let e={};for(let t=0;t<r.length;t++){let n=Bs(r[t]);for(let i in n)e[i]=n[i]}return e}function As(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function St(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function pn(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var tt=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let h=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(i=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},En=class extends tt{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mi,endingEnd:Mi}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],h=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case wi:s=e,a=2*t-n;break;case Si:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(h===void 0)switch(this.getSettings_().endingEnd){case wi:o=e,h=2*n-t;break;case Si:o=1,h=n+i[1]-i[0];break;default:o=e-1,h=t}let l=(n-t)*.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(h-n),this._offsetPrev=s*c,this._offsetNext=o*c}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,l=h-a,c=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,u=(n-t)/(i-t),A=u*u,m=A*u,g=-f*m+2*f*A-f*u,v=(1+f)*m+(-1.5-2*f)*A+(-.5+f)*u+1,_=(-1-p)*m+(1.5+p)*A+.5*u,x=p*m-p*A;for(let M=0;M!==a;++M)s[M]=g*o[c+M]+v*o[l+M]+_*o[h+M]+x*o[d+M];return s}},Pn=class extends tt{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,l=h-a,c=(n-t)/(i-t),d=1-c;for(let f=0;f!==a;++f)s[f]=o[l+f]*d+o[h+f]*c;return s}},Cn=class extends tt{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Dn=class extends tt{interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,l=h-a,c=this.inTangents,d=this.outTangents;if(!c||!d){let u=(n-t)/(i-t),A=1-u;for(let m=0;m!==a;++m)s[m]=o[l+m]*A+o[h+m]*u;return s}let f=a*2,p=e-1;for(let u=0;u!==a;++u){let A=o[l+u],m=o[h+u],g=p*f+u*2,v=d[g],_=d[g+1],x=e*f+u*2,M=c[x],T=c[x+1],D=to(n,t,v,M,i);s[u]=ks(D,A,_,T,m)}return s}};function ks(r,e,t,n,i){let s=1-r;return s*s*s*e+3*s*s*r*t+3*s*r*r*n+r*r*r*i}function eo(r,e,t,n,i){let s=1-r;return 3*s*s*(t-e)+6*s*r*(n-t)+3*r*r*(i-n)}function to(r,e,t,n,i){let s=(r-e)/(i-e);for(let o=0;o<8;o++){let a=ks(s,e,t,n,i)-r;if(Math.abs(a)<1e-10)break;let h=eo(s,e,t,n,i);if(Math.abs(h)<1e-10)break;s=Math.max(0,Math.min(1,s-a/h))}return s}var be=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=St(t,this.TimeBufferType),this.values=St(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:St(e.times,Array),values:St(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),pn(e.settings)&&(n.settings={inTangents:St(e.settings.inTangents,Array),outTangents:St(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Cn(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Pn(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new En(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Dn(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Wt:t=this.InterpolantFactoryMethodDiscrete;break;case vn:t=this.InterpolantFactoryMethodLinear;break;case mn:t=this.InterpolantFactoryMethodSmooth;break;case bi:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return le("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wt;case this.InterpolantFactoryMethodLinear:return vn;case this.InterpolantFactoryMethodSmooth:return mn;case this.InterpolantFactoryMethodBezier:return bi}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;pn(this.settings)&&(gs(this.settings.inTangents,e),gs(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;pn(this.settings)&&(xs(this.settings.inTangents,e),xs(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ie("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(ie("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let h=n[a];if(typeof h=="number"&&isNaN(h)){ie("KeyframeTrack: Time is not a valid number.",this,a,h),e=!1;break}if(o!==null&&o>h){ie("KeyframeTrack: Out of order keys.",this,a,h,o),e=!1;break}o=h}if(i!==void 0&&Sr(i))for(let a=0,h=i.length;a!==h;++a){let l=i[a];if(isNaN(l)){ie("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===mn,s=e.length-1,o=1;for(let a=1;a<s;++a){let h=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(i)h=!0;else{let d=a*n,f=d-n,p=d+n;for(let u=0;u!==n;++u){let A=t[d+u];if(A!==t[f+u]||A!==t[p+u]){h=!0;break}}}if(h){if(a!==o){e[o]=e[a];let d=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[d+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,h=o*n,l=0;l!==n;++l)t[h+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,pn(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function gs(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]+=e}function xs(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]*=e}be.prototype.ValueTypeName="";be.prototype.TimeBufferType=Float32Array;be.prototype.ValueBufferType=Float32Array;be.prototype.DefaultInterpolation=vn;var nt=class extends be{constructor(e,t,n){super(e,t,n)}};nt.prototype.ValueTypeName="bool";nt.prototype.ValueBufferType=Array;nt.prototype.DefaultInterpolation=Wt;nt.prototype.InterpolantFactoryMethodLinear=void 0;nt.prototype.InterpolantFactoryMethodSmooth=void 0;var Rn=class extends be{constructor(e,t,n,i){super(e,t,n,i)}};Rn.prototype.ValueTypeName="color";var In=class extends be{constructor(e,t,n,i){super(e,t,n,i)}};In.prototype.ValueTypeName="number";var Ln=class extends tt{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=(n-t)/(i-t),l=e*a;for(let c=l+a;l!==c;l+=4)Y.slerpFlat(s,0,o,l-a,o,l,h);return s}},Yt=class extends be{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Ln(this.times,this.values,this.getValueSize(),e)}};Yt.prototype.ValueTypeName="quaternion";Yt.prototype.InterpolantFactoryMethodSmooth=void 0;var it=class extends be{constructor(e,t,n){super(e,t,n)}};it.prototype.ValueTypeName="string";it.prototype.ValueBufferType=Array;it.prototype.DefaultInterpolation=Wt;it.prototype.InterpolantFactoryMethodLinear=void 0;it.prototype.InterpolantFactoryMethodSmooth=void 0;var Bn=class extends be{constructor(e,t,n,i){super(e,t,n,i)}};Bn.prototype.ValueTypeName="vector";var kn=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,h,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){a++,s===!1&&i.onStart!==void 0&&i.onStart(c,o,a),s=!0},this.itemEnd=function(c){o++,i.onProgress!==void 0&&i.onProgress(c,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),h?h(c):c},this.setURLModifier=function(c){return h=c,this},this.addHandler=function(c,d){return l.push(c,d),this},this.removeHandler=function(c){let d=l.indexOf(c);return d!==-1&&l.splice(d,2),this},this.getHandler=function(c){for(let d=0,f=l.length;d<f;d+=2){let p=l[d],u=l[d+1];if(p.global&&(p.lastIndex=0),p.test(c))return u}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ns=new kn,Nn=class{constructor(e){this.manager=e!==void 0?e:Ns,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Nn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xi="\\[\\]\\.:\\/",no=new RegExp("["+Xi+"]","g"),Yi="[^"+Xi+"]",io="[^"+Xi.replace("\\.","")+"]",so=/((?:WC+[\/:])*)/.source.replace("WC",Yi),ro=/(WCOD+)?/.source.replace("WCOD",io),oo=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yi),ao=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yi),lo=new RegExp("^"+so+ro+oo+ao+"$"),co=["material","materials","bones","map"],Di=class{constructor(e,t,n){let i=n||te.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},te=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(no,"")}static parseTrackName(e){let t=lo.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);co.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let h=n(a.children);if(h)return h}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){le("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ie("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ie("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ie("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ie("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){ie("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;ie("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};te.Composite=Di;te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};te.prototype.GetterByBindingType=[te.prototype._getValue_direct,te.prototype._getValue_array,te.prototype._getValue_arrayElement,te.prototype._getValue_toArray];te.prototype.SetterByBindingTypeAndVersioning=[[te.prototype._setValue_direct,te.prototype._setValue_direct_setNeedsUpdate,te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[te.prototype._setValue_array,te.prototype._setValue_array_setNeedsUpdate,te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[te.prototype._setValue_arrayElement,te.prototype._setValue_arrayElement_setNeedsUpdate,te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[te.prototype._setValue_fromArray,te.prototype._setValue_fromArray_setNeedsUpdate,te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ah=new Float32Array(1);var Ri=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");var To=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Eo=`#ifdef USE_ALPHAHASH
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
#endif`,Po=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Co=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Do=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ro=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Io=`#ifdef USE_AOMAP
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
#endif`,Lo=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bo=`#ifdef USE_BATCHING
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
#endif`,ko=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,No=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Oo=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fo=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Uo=`#ifdef USE_IRIDESCENCE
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
#endif`,zo=`#ifdef USE_BUMPMAP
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
#endif`,Go=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vo=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ho=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wo=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qo=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xo=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yo=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qo=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$o=`#define PI 3.141592653589793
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
} // validated`,Zo=`vec3 transformedNormal = objectNormal;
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
#endif`,Jo=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ko=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jo=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ea=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ta="gl_FragColor = linearToOutputTexel( gl_FragColor );",na=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ia=`#ifdef USE_ENVMAP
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
#endif`,sa=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ra=`#ifdef USE_ENVMAP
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
#endif`,oa=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,aa=`#ifdef USE_ENVMAP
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
#endif`,la=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ca=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ha=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,da=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fa=`#ifdef USE_GRADIENTMAP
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
}`,ua=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pa=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ma=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Aa=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ga=`#ifdef USE_ENVMAP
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
#endif`,xa=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,va=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ya=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_a=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ba=`PhysicalMaterial material;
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
#endif`,Ma=`uniform sampler2D dfgLUT;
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
}`,wa=`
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
#endif`,Sa=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ta=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ea=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Pa=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ca=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Da=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ra=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ia=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,La=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ba=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ka=`#if defined( USE_POINTS_UV )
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
#endif`,Na=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Oa=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fa=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ua=`#if defined( USE_MORPHCOLORS )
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
#endif`,za=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ga=`#ifdef USE_MORPHTARGETS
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
#endif`,Va=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ha=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wa=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qa=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xa=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ya=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Qa=`#ifdef USE_NORMALMAP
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
#endif`,$a=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Za=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ja=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ka=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ja=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,el=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tl=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nl=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,il=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sl=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ol=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,al=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ll=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cl=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hl=`float getShadowMask() {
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
}`,dl=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fl=`#ifdef USE_SKINNING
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
#endif`,ul=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pl=`#ifdef USE_SKINNING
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
#endif`,ml=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Al=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gl=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xl=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vl=`#ifdef USE_TRANSMISSION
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
#endif`,yl=`#ifdef USE_TRANSMISSION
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
#endif`,_l=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ml=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wl=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sl=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tl=`uniform sampler2D t2D;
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
}`,El=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pl=`uniform float backgroundBlurriness;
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
}`,Cl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dl=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rl=`#include <common>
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
}`,Il=`#if DEPTH_PACKING == 3200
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
}`,Ll=`#define DISTANCE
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
}`,Bl=`#define DISTANCE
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
}`,kl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nl=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ol=`uniform float scale;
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
}`,Fl=`uniform vec3 diffuse;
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
}`,Ul=`#include <common>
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
}`,zl=`uniform vec3 diffuse;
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
}`,Gl=`#define LAMBERT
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
}`,Vl=`#define LAMBERT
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
}`,Hl=`#define MATCAP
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
}`,Wl=`#define MATCAP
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
}`,ql=`#define NORMAL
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
}`,Xl=`#define NORMAL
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
}`,Yl=`#define PHONG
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
}`,Ql=`#define PHONG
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
}`,$l=`#define STANDARD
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
}`,Zl=`#define STANDARD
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
}`,Jl=`#define TOON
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
}`,Kl=`#define TOON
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
}`,jl=`uniform float size;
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
}`,ec=`uniform vec3 diffuse;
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
}`,tc=`#include <common>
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
}`,nc=`uniform vec3 color;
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
}`,ic=`uniform float rotation;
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
}`,sc=`uniform vec3 diffuse;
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
}`,Q={alphahash_fragment:To,alphahash_pars_fragment:Eo,alphamap_fragment:Po,alphamap_pars_fragment:Co,alphatest_fragment:Do,alphatest_pars_fragment:Ro,aomap_fragment:Io,aomap_pars_fragment:Lo,batching_pars_vertex:Bo,batching_vertex:ko,begin_vertex:No,beginnormal_vertex:Oo,bsdfs:Fo,iridescence_fragment:Uo,bumpmap_pars_fragment:zo,clipping_planes_fragment:Go,clipping_planes_pars_fragment:Vo,clipping_planes_pars_vertex:Ho,clipping_planes_vertex:Wo,color_fragment:qo,color_pars_fragment:Xo,color_pars_vertex:Yo,color_vertex:Qo,common:$o,defaultnormal_vertex:Zo,displacementmap_pars_vertex:Jo,displacementmap_vertex:Ko,emissivemap_fragment:jo,emissivemap_pars_fragment:ea,colorspace_fragment:ta,colorspace_pars_fragment:na,envmap_fragment:ia,envmap_common_pars_fragment:sa,envmap_pars_fragment:ra,envmap_pars_vertex:oa,envmap_physical_pars_fragment:ga,envmap_vertex:aa,fog_vertex:la,fog_pars_vertex:ca,fog_fragment:ha,fog_pars_fragment:da,gradientmap_pars_fragment:fa,lightmap_pars_fragment:ua,lights_lambert_fragment:pa,lights_lambert_pars_fragment:ma,lights_pars_begin:Aa,lights_toon_fragment:xa,lights_toon_pars_fragment:va,lights_phong_fragment:ya,lights_phong_pars_fragment:_a,lights_physical_fragment:ba,lights_physical_pars_fragment:Ma,lights_fragment_begin:wa,lights_fragment_maps:Sa,lights_fragment_end:Ta,lightprobes_pars_fragment:Ea,logdepthbuf_fragment:Pa,logdepthbuf_pars_fragment:Ca,logdepthbuf_pars_vertex:Da,logdepthbuf_vertex:Ra,map_fragment:Ia,map_pars_fragment:La,map_particle_fragment:Ba,map_particle_pars_fragment:ka,metalnessmap_fragment:Na,metalnessmap_pars_fragment:Oa,morphinstance_vertex:Fa,morphcolor_vertex:Ua,morphnormal_vertex:za,morphtarget_pars_vertex:Ga,morphtarget_vertex:Va,normal_fragment_begin:Ha,normal_fragment_maps:Wa,normal_pars_fragment:qa,normal_pars_vertex:Xa,normal_vertex:Ya,normalmap_pars_fragment:Qa,clearcoat_normal_fragment_begin:$a,clearcoat_normal_fragment_maps:Za,clearcoat_pars_fragment:Ja,iridescence_pars_fragment:Ka,opaque_fragment:ja,packing:el,premultiplied_alpha_fragment:tl,project_vertex:nl,dithering_fragment:il,dithering_pars_fragment:sl,roughnessmap_fragment:rl,roughnessmap_pars_fragment:ol,shadowmap_pars_fragment:al,shadowmap_pars_vertex:ll,shadowmap_vertex:cl,shadowmask_pars_fragment:hl,skinbase_vertex:dl,skinning_pars_vertex:fl,skinning_vertex:ul,skinnormal_vertex:pl,specularmap_fragment:ml,specularmap_pars_fragment:Al,tonemapping_fragment:gl,tonemapping_pars_fragment:xl,transmission_fragment:vl,transmission_pars_fragment:yl,uv_pars_fragment:_l,uv_pars_vertex:bl,uv_vertex:Ml,worldpos_vertex:wl,background_vert:Sl,background_frag:Tl,backgroundCube_vert:El,backgroundCube_frag:Pl,cube_vert:Cl,cube_frag:Dl,depth_vert:Rl,depth_frag:Il,distance_vert:Ll,distance_frag:Bl,equirect_vert:kl,equirect_frag:Nl,linedashed_vert:Ol,linedashed_frag:Fl,meshbasic_vert:Ul,meshbasic_frag:zl,meshlambert_vert:Gl,meshlambert_frag:Vl,meshmatcap_vert:Hl,meshmatcap_frag:Wl,meshnormal_vert:ql,meshnormal_frag:Xl,meshphong_vert:Yl,meshphong_frag:Ql,meshphysical_vert:$l,meshphysical_frag:Zl,meshtoon_vert:Jl,meshtoon_frag:Kl,points_vert:jl,points_frag:ec,shadow_vert:tc,shadow_frag:nc,sprite_vert:ic,sprite_frag:sc},F={common:{diffuse:{value:new W(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new W(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new W(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},Os={basic:{uniforms:ge([F.common,F.specularmap,F.envmap,F.aomap,F.lightmap,F.fog]),vertexShader:Q.meshbasic_vert,fragmentShader:Q.meshbasic_frag},lambert:{uniforms:ge([F.common,F.specularmap,F.envmap,F.aomap,F.lightmap,F.emissivemap,F.bumpmap,F.normalmap,F.displacementmap,F.fog,F.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:Q.meshlambert_vert,fragmentShader:Q.meshlambert_frag},phong:{uniforms:ge([F.common,F.specularmap,F.envmap,F.aomap,F.lightmap,F.emissivemap,F.bumpmap,F.normalmap,F.displacementmap,F.fog,F.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Q.meshphong_vert,fragmentShader:Q.meshphong_frag},standard:{uniforms:ge([F.common,F.envmap,F.aomap,F.lightmap,F.emissivemap,F.bumpmap,F.normalmap,F.displacementmap,F.roughnessmap,F.metalnessmap,F.fog,F.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag},toon:{uniforms:ge([F.common,F.aomap,F.lightmap,F.emissivemap,F.bumpmap,F.normalmap,F.displacementmap,F.gradientmap,F.fog,F.lights,{emissive:{value:new W(0)}}]),vertexShader:Q.meshtoon_vert,fragmentShader:Q.meshtoon_frag},matcap:{uniforms:ge([F.common,F.bumpmap,F.normalmap,F.displacementmap,F.fog,{matcap:{value:null}}]),vertexShader:Q.meshmatcap_vert,fragmentShader:Q.meshmatcap_frag},points:{uniforms:ge([F.points,F.fog]),vertexShader:Q.points_vert,fragmentShader:Q.points_frag},dashed:{uniforms:ge([F.common,F.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Q.linedashed_vert,fragmentShader:Q.linedashed_frag},depth:{uniforms:ge([F.common,F.displacementmap]),vertexShader:Q.depth_vert,fragmentShader:Q.depth_frag},normal:{uniforms:ge([F.common,F.bumpmap,F.normalmap,F.displacementmap,{opacity:{value:1}}]),vertexShader:Q.meshnormal_vert,fragmentShader:Q.meshnormal_frag},sprite:{uniforms:ge([F.sprite,F.fog]),vertexShader:Q.sprite_vert,fragmentShader:Q.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Q.background_vert,fragmentShader:Q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:Q.backgroundCube_vert,fragmentShader:Q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Q.cube_vert,fragmentShader:Q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Q.equirect_vert,fragmentShader:Q.equirect_frag},distance:{uniforms:ge([F.common,F.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Q.distance_vert,fragmentShader:Q.distance_frag},shadow:{uniforms:ge([F.lights,F.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:Q.shadow_vert,fragmentShader:Q.shadow_frag}};Os.physical={uniforms:ge([Os.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new H},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag};var rc=new H;rc.set(-1,0,0,0,1,0,0,0,1);var vm={[Ii]:"LINEAR_TONE_MAPPING",[Li]:"REINHARD_TONE_MAPPING",[Bi]:"CINEON_TONE_MAPPING",[ki]:"ACES_FILMIC_TONE_MAPPING",[Oi]:"AGX_TONE_MAPPING",[Fi]:"NEUTRAL_TONE_MAPPING",[Ni]:"CUSTOM_TONE_MAPPING"};var ym=new Float32Array(16),_m=new Float32Array(9),bm=new Float32Array(4);var Mm={[Ii]:"Linear",[Li]:"Reinhard",[Bi]:"Cineon",[ki]:"ACESFilmic",[Oi]:"AgX",[Fi]:"Neutral",[Ni]:"Custom"};var wm={[vs]:"SHADOWMAP_TYPE_PCF",[ys]:"SHADOWMAP_TYPE_VSM"};var Sm={[ws]:"ENVMAP_MODE_REFRACTION"};var Tm={[_s]:"ENVMAP_BLENDING_MULTIPLY",[bs]:"ENVMAP_BLENDING_MIX",[Ms]:"ENVMAP_BLENDING_ADD"};var oc=new H;oc.set(-1,0,0,0,1,0,0,0,1);var Em=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);var{sin:Cm,cos:Dm,sqrt:Rm,abs:Im,max:Lm,min:Bm,exp:km}=Math;var Gm=new C;var{exp:Vm,sin:Hm,cos:Wm,sqrt:qm,abs:Xm,hypot:Ym,min:Qm,max:$m}=Math;var Le=(r,e,t)=>new C(r,e,t),{smoothstep:tA}=fe;function $t(r,e){return{cuts:[-.302,-.074,.119,.306],slope:r.family?-.3:.23,width:(r.family?[0,.052,.064,.08,.096]:[0,.038,.047,.069,.073])[e],top:[0,.035,.043,.058,.052][e]}}var ac=r=>r.x,zs=r=>r.y,Qi=r=>r.z,Gs=16,Vs=32,Hs=64;function Fn(r,e,t,n){let i=!1,s=!1;for(let l of r)for(let c of l)e(c)<t?i=!0:s=!0;if(!s)return[r,[]];if(!i)return[[],r];let o=[],a=[],h=[];for(let l of r){let c=[],d=[],f=l.at(-1),p=e(f)-t;for(let u of l){let A=e(u)-t;if(p<0!=A<0){let m=f.clone().lerp(u,p/(p-A));m.seam=n|f.seam&u.seam,c.push(m),d.push(m),h.push(m)}(A<0?c:d).push(u),f=u,p=A}c.length>2&&(c.interior=l.interior,o.push(c)),d.length>2&&(d.interior=l.interior,a.push(d))}if(h.length>=3){let l=Le();for(let f of h)l.add(f);l.divideScalar(h.length);let c=e===Qi?f=>Math.atan2(f.y-l.y,f.x-l.x):e===zs?f=>Math.atan2(f.x-l.x,f.z-l.z):f=>Math.atan2(f.z-l.z,f.y-l.y);h.sort((f,p)=>c(f)-c(p));let d=[...h].reverse();d.interior=h.interior=n,o.push(h),a.push(d)}return[o,a]}function Us(r,e,t){let n=r%4;return e===Hs?Le(0,n===3?-1:1,0):e===Gs?Le(0,0,n===1?1:-1):e===Vs?Le(0,0,n===2?-1:1):Le(1,t,-.14).normalize().multiplyScalar(e===1<<(r>>2)?1:-1)}function lc(r,e,t,n){let i=e.interior;if(!i&&!e.some((a,h)=>a.seam&e[(h+1)%e.length].seam))return e;let s=Le(),o=[s];for(let a=0;a<e.length;a++){let h=e[a],l=e[(a+1)%e.length],c=h.seam&l.seam;if(s.add(h),o.push(h),!c)continue;let d=h.distanceTo(l);!i&&d>.009&&r.edges.push({a:h,b:l,id:t,bit:c,steps:Math.ceil(d/r.pitch),color:n,normal:Us(t,c,r.layout.slope)});let f=Math.ceil(d/r.pitch);for(let p=1;p<f;p++){let u=h.clone().lerp(l,p/f);u.seam=c,o.push(u)}}return s.divideScalar(e.length),i&&(s.seam=i,s.bend=Us(t,i,r.layout.slope).multiplyScalar(-.018)),o.push(o[1]),o}function Ws(r,e){for(let{a:t,b:n,id:i,bit:s,normal:o}of r.edges){let a=t.distanceTo(n);if(a<.021||e()>.29)continue;let h=Le().subVectors(n,t).normalize(),l=Le().crossVectors(o,h).normalize(),c=Le().lerpVectors(t,n,e.range(.31,.69)),d=e.range(.022,.067),f=Math.min(a*.47,e.range(.007,.022)),p=e.range(-1.72,1.72),u=e.range(.81,2.4),A;for(let m=0;m<=5;m++){let g=[];for(let v of[-1,1]){let _=m/5*(v===1?.79:1),x=_*u,M=v*f*.5*(1-_*.39),T=c.clone().addScaledVector(h,M).addScaledVector(o,-_*.008);T.seam=s,m&&(T.bend=Le().addScaledVector(o,_*.008+d*Math.sin(x)/u).addScaledVector(l,d*(1-Math.cos(x))/u+M*Math.sin(_*p)).addScaledVector(h,M*(Math.cos(_*p)-1)),T.heat=m===5?.93:.22),g.push(T)}if(A){let v=[A[0],A[1],g[1],g[0]];r.poly(v,6910071,i,s),r.poly(v.reverse(),4539205,i,s)}A=g}}}function qs(r,e,t,n){let{cuts:i,width:s,top:o,slope:a}=r.layout,h=c=>ac(c)+a*c.y-.14*c.z;function l(c,d){for(let f of c)r.poly(lc(r,f,d,t),f.interior?2697002:t,d,f.interior)}if(n.length===2&&n[1][0]-n[0][0]<.061&&n[0][3]<.048&&n[0][4]<.066){let c=n[0],d=n[1],f=(c[0]+d[0])*.5,p=(c[1]+d[1])*.5,u=(c[2]+d[2])*.5,A=0;for(;A<4&&f+a*p-.14*u>i[A];)A++;l(e,A*4+(u<-s?1:u>s?2:p>o?3:0));return}for(let c=0;c<5&&e.length;c++){let[d,f]=c===4?[e,[]]:Fn(e,h,i[c],1<<c);if(e=f,!d.length)continue;let[p,u]=Fn(d,Qi,-s,Gs),[A,m]=Fn(u,Qi,s,Vs),[g,v]=Fn(A,zs,o,Hs);l(g,c*4),l(p,c*4+1),l(m,c*4+2),l(v,c*4+3)}}var nA=Le();function st({cuts:r,width:e,top:t,slope:n},i){let s=0;for(;s<4&&i.x+n*i.y-.14*i.z>r[s];)s++;return s*4+(i.z<-e?1:i.z>e?2:i.y>t?3:0)}var zn=(r,e,t)=>new C(r,e,t),{smoothstep:oA}=fe;var aA=zn(.56,.82,-.48).normalize(),lA=new Y;function Xs(r,e){for(let{a:t,b:n,box:i}of r){if(!i.containsPoint(e))continue;let s=(e.x-t[0].x)/(n[0].x-t[0].x),o=!0,a=0,h=0;for(let l=0;l<=t.length;l++){let c=l%t.length,d=t[c].y+(n[c].y-t[c].y)*s-e.y,f=t[c].z+(n[c].z-t[c].z)*s-e.z;if(a*f-h*d<0){o=!1;break}a=d,h=f}if(o)return!0}return!1}function Ys(r,e){let{radius:t,center:n}=e,i=new Xt(t,112,64),s=i.attributes.position,o=i.index.array,a=[],h=[],l=r.sections;for(let f=0;f<s.count;f++){let p=zn().fromBufferAttribute(s,f).add(n);p.inside=Xs(l,p),a.push(p)}let c=zn();function d(f,p){let u=zn(),A=0,m=1;for(let g=0;g<7;g++){let v=(A+m)*.5;u.lerpVectors(f,p,v),Xs(l,u)===f.inside?A=v:m=v}return u}for(let f=0;f<o.length;f+=3){let p=a[o[f]],u=a[o[f+2]],A=a[o[f+1]];if(!p.inside&&!u.inside&&!A.inside)continue;let m=[],g=A,v;for(let x of[p,u,A])x.inside!==g.inside&&(v=d(g,x),m.push(v)),x.inside&&m.push(x),g=x;let _=st(r.layout,c.copy(p).add(u).add(A).divideScalar(3));v&&h.push({point:v,zone:_}),r.poly(m,4535603,-1-_)}return i.dispose(),h}var{smoothstep:dA,clamp:fA}=fe,cc=(r,e,t)=>new C(r,e,t);var uA=cc();var{clamp:xA,lerp:vA,smoothstep:yA}=fe,Be=(r,e,t)=>new C(r,e,t);var _A=new Y,bA=Be(),MA=Be(),wA=Be();var SA=Be(),TA=Be(),EA=Be();var PA=1/1.55;var CA=Be(),DA=Be(),RA=Be(),IA=Be();var LA=Be();var{clamp:FA,smoothstep:UA}=fe,Dt=(r,e,t)=>new C(r,e,t);var hc=176;var dc=Dt(),fc=Dt(),zA=Dt();var GA=Dt(),VA=Dt(),uc={bank:0,yaw:0,pitch:0,charge:0,turn:0,run:Dt()};var HA=new Float32Array(hc*3);var{clamp:ng}=fe,xe=(r,e,t)=>new C(r,e,t);var ig=new Y,sg=xe(),rg=xe(),og=xe(),ag=xe(),lg=xe(),cg=xe(),hg=xe(),dg=xe(),fg=xe(),ug=xe(),pg=xe(),mg=xe();var Ag=xe();var gg=xe(),xg=xe();var{clamp:Ig}=fe,rt=(r,e,t)=>new C(r,e,t),Lg=rt(),Bg=rt(),kg=rt(),Ng=rt(),Og=rt();var Fg=rt(),Ug=rt(),zg=rt();var L=(r,e,t)=>new C(r,e,t),{clamp:Jt,lerp:Zs,smoothstep:$i}=fe,Pe=Math.PI*2;function xc(r){let e=2166136261;for(let t=0;t<r.length;t++)e=Math.imul(e^r.charCodeAt(t),16777619);return e>>>0}function Ue(r){let e=xc(r),t=()=>{let n=e+=1831565813;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296};return t.pick=n=>n[Math.floor(t()*n.length)],t.range=(n,i)=>n+(i-n)*t(),t}var u1=new dt(0,0,0,"YXZ"),p1=L();var m1=L(),A1=L(),g1=L();var x1=L(),v1=L(),y1=L();var vc=[null,{W:.066,H:.05,nose:.5,beam:[[-.46,.8],[-.3,1],[-.02,.88],[.16,.5],[.5,.3]],high:[[-.46,.8],[-.2,1],[.1,.9],[.3,.66],[.5,.42]]},{W:.08,H:.058,nose:.515,beam:[[-.46,.85],[-.28,1.08],[-.05,.82],[.14,.6],[.24,.62],[.34,1.42],[.45,1.36],[.515,.94]],high:[[-.46,.84],[-.25,1.04],[.1,.8],[.24,.78],[.36,.86],[.515,.5]]},{W:.112,H:.08,nose:.35,beam:[[-.46,.82],[-.25,1.02],[.1,1.04],[.27,.86],[.35,.56]],high:[[-.46,.86],[-.2,1],[.12,.92],[.3,.66],[.35,.5]]},{W:.096,H:.062,nose:.5,beam:[[-.46,.96],[-.25,1.06],[.1,.92],[.36,.62],[.5,.36]],high:[[-.46,.9],[-.2,1],[.2,.92],[.4,.62],[.5,.4]]}];function Js(r,e){let t=1;for(;t<r.length-1&&r[t][0]<e;)t++;let[n,i]=r[t-1],[s,o]=r[t];return Zs(i,o,Jt((e-n)/(s-n),0,1))}function Ks(r,e,t,n,i=!1){let s=r.box.bind(r),o=r.loft.bind(r),a=vc[t],h=a.W*e.arm,l=a.H,c=e.color.clone().lerp(new W(1,.92,.79),.64).multiplyScalar(2.6),d=i?11844276:n.pick([8488325,5988968,6910071,7566186]),f=i?2062922:n.pick([7487539,10123342,6046261,4150627]),p=new W(.25,1,.5).multiplyScalar(2.4),u=y=>l*Js(a.high,y),A=y=>h*Js(a.beam,y),m=y=>{y(-1),y(1)},g=[-.458,-.3,-.05,.12,.25,.35,a.nose].filter((y,S,I)=>!S||y>I[S-1]&&y<=a.nose);o(g.map(y=>[y,0,0,u(y)*1.38,A(y)*1.6]),3159612,.48);let v=t>2?11:9,_=(a.nose-.004+.427)/v;for(let y=0;y<v;y++){let S=-.427+y*_,I=S+_-.006,U=(S+I)/2,k=y===3?f:n.pick([d,d,5988968,8488325]),$=(q,ee)=>[q,-.002,0,u(q)*1.68*ee,A(q)*1.81*ee];o([$(S,.92),$(S+.007,1),$(U,1.012),$(I-.007,1),$(I,.896)],k,.63),m(q=>{let ee=A(U)*.67*q;s(U,u(U)*.7,ee,_*.6,.014,.015,3159612);for(let re=0;re<4;re++)s(S+.018+re*.013,u(S)*.78,ee,.007,.012,.014,re===1?5988968:1382686)})}m(y=>{for(let S=0;S<14;S++){let I=-.396+S*.052;if(I>a.nose-.05)break;let U=A(I)*y;if(s(I,-.004,U*.89,.05,u(I)*.32,.017,527376),s(I,.008,U*.946,.049,.003,.012,5988968),S%3&&s(I+.006,7e-4,U*.98,.026,.0018,.003,c),t>1)for(let k=0;k<4;k++)s(I-.021+k*.014,-.003,U*.99,.003,u(I)*.24,.004,k%2?5988968:3159612)}});let x=(y,S,I,U,k,$=d)=>{o([[y-k*.5,S,I,U*1.5,U*1.5],[y-k*.32,S,I,U*1.95,U*1.8],[y+k*.12,S,I,U*1.9,U*1.75],[y+k*.42,S,I,U*1.35,U*1.2],[y+k*.5,S,I,U*.8,U*.72]],$,.58);for(let q=0;q<4;q++)s(y-k*.3+q*k*.13,S,I,k*.045,U*2.05,U*1.9,q===2?f:3159612,.6);r.engine(y-k*.5-U*.75,S,I,U,e.color)};i?M():{1:T,2:D,3:B,4:w}[t]();function M(){m(y=>{for(let S of[-.17,-.055]){r.tube(S,.004,y*.094,.098,.074,d,14);for(let I of[-.036,.036])r.tube(S+I,.004,y*.094,.008,.079,f,14);r.tube(S,.004,y*.094,.006,.0785,p,14)}o([[-.42,.004,y*.04,.03,.05],[-.36,.008,y*.09,.03,.07],[-.24,.006,y*.09,.024,.05]],3159612,.5),x(-.33,.004,y*.1,.036,.17),o([[.1,.004,y*.05,.05,.05],[.17,.008,y*.12,.04,.04],[.215,.01,y*.142,.036,.034]],d,.5),r.tube(.215,.01,y*.142,.03,.05,f,12),o([[.22,.01,y*.142,.03,.026],[.36,.012,y*.138,.026,.022],[.45,.01,y*.112,.022,.02]],d,.5),o([[.25,.027,y*.142,.004,.008],[.4,.027,y*.132,.004,.008]],p,.5,4),r.tube(.45,.01,y*.112,.024,.036,f,12),o([[.455,.01,y*.11,.018,.018],[.5,.006,y*.084,.014,.012],[.515,.004,y*.07,.006,.006]],5988968,.5),s(.508,.005,y*.076,.008,.01,.012,p)});for(let y=0;y<4;y++)for(let S of[-1,1])s(.19+y*.044,.034,S*.022,.034,.006,.03,3159612,.4),o([[.177+y*.044,.043,S*.022,.006,.008],[.192+y*.044,.044,S*.022,.009,.02],[.207+y*.044,.043,S*.022,.004,.006]],y%2?d:f,.5,6);for(let y of[-1,1])s(-.1,y*.046,0,.1,.006,.026,p,.2),s(-.1,y*.046,0,.028,.006,.084,p,.2);r.engine(-.5,0,0,.056,e.color)}function T(){m(y=>{o([[-.4,.008,y*.05,.03,.05],[-.33,.012,y*.1,.026,.075],[-.2,.012,y*.1,.022,.06],[-.14,.006,y*.05,.02,.04]],3159612,.5),x(-.29,.012,y*.122,.034,.27),o([[.12,-.002,y*.026,.055,.034],[.34,.002,y*.028,.044,.024],[.5,.006,y*.031,.03,.017],[.525,.004,y*.031,.012,.01]],5988968,.46),s(.41,.006,y*.031,.05,.048,.026,f,.5),s(.3,-.02,y*.044,.16,.008,.006,3159612)}),o([[.1,0,0,.03,.022],[.44,.003,0,.014,.01]],c,.5,6),o([[-.34,-.05,0,.05,.03],[-.29,-.1,0,.075,.018],[-.255,-.142,0,.03,.012]],d,.5),o([[-.3,-.03,0,.07,.026],[-.2,-.05,0,.05,.02],[-.1,-.03,0,.03,.018]],5988968,.5),s(-.262,-.145,0,.075,.02,.028,3159612,.6),s(-.226,-.145,0,.004,.007,.018,c),r.engine(-.505,0,0,.052,e.color)}function D(){for(let y of[-1,1])m(S=>{o([[-.38,y*.012,S*.03,.03,.05],[-.3,y*.044,S*.085,.026,.06],[-.2,y*.044,S*.085,.02,.05],[-.12,y*.012,S*.04,.018,.03]],3159612,.5),x(-.3,y*.058,S*.106,.034,.25,y>0?d:5988968)});m(y=>{o([[.3,0,y*.1,.05,.03],[.35,0,y*.12,.074,.04],[.45,0,y*.118,.07,.038],[.505,0,y*.1,.04,.026]],d,.5);for(let S=0;S<3;S++)s(.355+S*.036,0,y*.122,.022,.082,.044,S===1?f:3159612,.55);s(.5,.014,y*.085,.014,.012,.036,c),s(.5,-.012,y*.085,.016,.01,.046,527376),o([[-.17,-.016,y*.07,.05,.05],[.1,-.02,y*.066,.04,.04],[.26,-.014,y*.05,.022,.02]],5988968,.63)}),s(.505,0,0,.022,.026,.09,1382686,.5);for(let y=0;y<4;y++)s(.516,0,-.03+y*.02,.006,.012,.008,y%3?c:10123342);r.engine(-.5,0,0,.056,e.color)}function B(){m(y=>{o([[.17,0,y*.07,.09,.07],[.3,0,y*.076,.106,.062],[.42,.002,y*.07,.082,.05],[.51,.004,y*.06,.046,.03],[.528,.004,y*.057,.018,.014]],d,.46);for(let S=0;S<4;S++)s(.255+S*.062,0,y*(.077-S*.002),.04,.115-S*.012,.07-S*.004,S===1?f:5988968,.5);o([[.24,0,y*.036,.05,.006],[.49,.002,y*.036,.028,.005]],c,.5,4),o([[-.27,0,y*.118,.03,.05],[.24,0,y*.11,.024,.04]],527376,.5);for(let S of[-1,1])for(let I=0;I<6;I++){let U=-.232+I*.084+(S>0?.02:0);o([[U-.038,S*.031,y*.118,.05,.044],[U-.03,S*.035,y*.13,.058,.05],[U+.032,S*.035,y*.13,.058,.05],[U+.038,S*.031,y*.118,.05,.044]],(I+(S>0))%5===2?f:n.pick([d,8488325,5988968]),.56),I%2&&s(U+.041,0,y*.142,.005,.012,.006,c)}x(-.37,0,y*.108,.05,.2),r.engine(-.49,-.05,y*.046,.042,e.color),r.engine(-.49,.05,y*.046,.042,e.color)}),r.tube(.38,0,0,.24,.024,1382686,8);for(let y=0;y<7;y++)r.tube(.285+y*.034,0,0,.011,.038,y%2?3159612:10123342,8);r.tube(.503,0,0,.008,.016,c,8)}function w(){m(k=>{for(let q of[-1,1])o([[-.33,q*.026,k*.148*.94,.026,.062],[-.26,q*.034,k*.148,.032,.084],[.3,q*.034,k*.148*.98,.032,.08],[.41,q*.026,k*.148*.86,.026,.056],[.46,q*.016,k*.148*.8,.014,.034]],q>0?d:5988968,.77);o([[-.3,0,k*.148*.9,.04,.044],[.38,0,k*.148*.86,.036,.036]],527376,.74);for(let q=0;q<15;q++){let ee=-.27+q*.044,re=k*(.148+.034-Math.max(0,ee-.2)*.12);s(ee,0,re,.007,.066,.014,q%5?5988968:f),s(ee+.018,.014,re*.985,.014,.0018,.003,q%3?c:10123342),s(ee+.018,-.014,re*.985,.02,.002,.003,3159612)}for(let q=0;q<5;q++)o([[-.24+q*.13,0,k*.07,.034,.05],[-.2+q*.13,0,k*.112,.026,.05]],3159612,.5);s(.462,0,k*.148*.8,.006,.012,.026,c),x(-.375,0,k*.142,.045,.17),r.engine(-.495,-.018,k*.052,.05,e.color)});let y=.052,S=.0585,I=.0755,U=.079;s(-.0025,S-.006,y,U*5+.01,.012,.088,3159612);for(let k=0;k<=5;k++)s(-.2+k*U,(S+I)/2,y,.011,I-S,.088,k%5?5988968:d,.3);for(let k=0;k<5;k++){let $=-.1605+k*U,q=!k||k===4;if(m(ee=>{let re=y+ee*.039;s($,(S+I)/2-.001,re,U-.009,I-S-.002,.01,d,.3),q?s($,I-.004,y+ee*.0172,U-.014,.005,.0325,k?5988968:f):s($,S+.011,re-ee*.0056,U-.02,.0026,.0016,c)}),!q){m(ee=>s($+ee*(U/2-.0062),S+.011,y,.0016,.0026,.05,c)),s($,S+5e-4,y,U-.014,.001,.066,527376);for(let ee=0;ee<6;ee++){let re=$+(ee%2?.0165:-.0165),Me=y+(Math.floor(ee/2)-1)*.021;s(re,S+.002,Me,.011,.003,.004,3159612),(ee*5+k*3)%7!==3&&(o([[re-.009,S+.0055,Me,.003,.004],[re+.001,S+.006,Me,.0038,.0044],[re+.011,S+.0055,Me,8e-4,.001]],ee%3?10987682:f,.6,6),o([[re-.0085,S+.0053,Me,.001,.0165],[re+.003,S+.0053,Me,.001,.003]],5988968,.5,4))}}}s(.275,.047,y,.16,.013,.06,3159612,.4);for(let k=0;k<5;k++)s(.217+k*.027,.052,y,.016,.008,.064,k===2?f:k%2?5988968:d,.4);for(let k of[.031,.071]){r.tube(.415,.038,k,.15,.028,5988968,10);for(let $=0;$<4;$++)r.tube(.356+$*.04,.038,k,.012,.034,$===3?f:3159612,10);r.tube(.4915,.038,k,.003,.025,c,10),r.tube(.4935,.038,k,.003,.019,527376,10)}s(.42,.028,y-.012,.12,.012,.05,3159612,.5),s(.507,-.004,0,.012,.03,.05,527376,.5)}let b=t===4?-.19:-.236,E=t===4?-.046:0,P=u(b)*.8,O=(y,S,I,U,k,$,q)=>s(y,S,I,U,k,$,q,.72),G=(y,S,I,U)=>{s(y,U+I/2,S,.0026,I,.0019,3159612),s(y,U+I,S,.003,.0016,.011,5988968),s(y,U+I*.7,S,.0024,.0014,.017,5988968)};if(t===3)O(b,P+.012,0,.2,.03,.1,d),O(b-.01,P+.034,0,.15,.018,.084,8488325),m(y=>{o([[b-.062,P+.07,y*.03,.075,.024],[b+.03,P+.064,y*.03,.062,.026],[b+.058,P+.05,y*.03,.03,.02]],y>0?d:5988968,.6);for(let S=0;S<3;S++)s(b-.004,P+.058+S*.016,y*.0435,.07-S*.012,.0026,.003,c);G(b-.05,y*.03,.05,P+.105),G(b-.03,y*.034,.03,P+.1)}),s(b+.012,P+.074,0,.036,.013,.044,10987682,.6),s(b+.031,P+.074,0,.003,.005,.038,c);else if(t===4){for(let y=0;y<5;y++){let S=P+.018*y;O(b-y*.007,S,E,.17-y*.022,.022,.056-y*.006,y===3?1382686:y===4?10987682:d),y===3&&O(b-.02,S,E,.1,.0028,.043,c)}o([[b+.02,P+.09,E,.02,.02],[b+.034,P+.104,E,.024,.03],[b+.05,P+.1,E,.012,.024]],5988968,.6),s(b-.03,P+.104,E,.006,.03,.05,3159612),G(b-.05,E,.06,P+.085),G(b-.02,E+.012,.04,P+.085)}else{let y=t===1?3:4;for(let S=0;S<y;S++){let I=P+.016*S;O(b-S*.012,I,0,.17-S*.032,.02,.076-S*.012,S===y-1?10987682:S===y-2?1382686:d),S===y-2&&O(b-S*.012+.001,I,0,.1,.0026,.054,c)}G(b-.05,.012,.045,P+.03),G(b-.036,-.014,.03,P+.04),t===2&&m(S=>{o([[b+.03,P+.016,S*.05,.03,.012],[b+.07,P+.014,S*.046,.03,.01]],3159612,.6),s(b+.05,P+.017,S*.054,.032,.02,.003,f)})}let V=t===1?26:t===2?58:t===3?124:170;for(let y=0;y<V;y++){let S=n.range(-.42,a.nose-.12),I=n.range(-.57,.57)*A(S),U=u(S)*.79,k=n.range(.006,.055),$=n.range(.006,.019),q=n.range(.006,.019);t===4&&I>.008&&S>-.2||(s(S,U,I,k,q,$,n.pick([1382686,3159612,5988968,d])),y%3===0&&s(S,U+q*.5,I,k*.79,.0035,$*.46,y%6?8488325:527376),y%5===0&&s(S,-U,I,k,.016,$,5988968))}for(let y=0;y<(t>2?7:4);y++){let S=n.range(-.32,.1),I=n.range(.08,.22),U=n.range(-.5,.5)*A(S+I/2);if(!(t===4&&U>.008))for(let k of[-1,1])s(S+I/2,k*u(S+I/2)*.86,U,I,.005,.0045,y%3?3159612:10123342)}for(let y of[1,-1]){let S=t===4?.135:t===3?.128:.103,I=t===3?.107:t===4?.098:.085;m(k=>{let $=S*k;s(.017,y*(I-.055),$*.72,.087,.031,S*.95,3159612,.6),s(.017,y*(I-.045),$,.077,.055,.07,d,.47),s(.017,y*(I-.023),$,.067,.012,.063,1382686,.39),r.mounts.push([.017,y*I,$])});let U=u(.29)*.96+.031;s(.283,y*(U-.042),0,.113,.052,.082,3159612,.48),s(.283,y*(U-.026),0,.079,.019,.071,d,.55),r.mounts.push([.283,y*U,0])}let Z=new W(16752453).multiplyScalar(2.4),oe=t===3?.176:t===4?.19:.092,j=t===3?.061:t===4?.052:.024;r.ramp=[.194,j+.014,oe],m(y=>{let S=y*oe;s(.155,j,S*.62,.068,.024,Math.abs(S)*.85,3159612,.5),s(.155,j+.006,S,.074,.026,.028,3159612,.5),s(.166,j+.014,S,.054,.016,.024,f,.55);for(let I=0;I<3;I++)s(.194,j+.014,S+y*(I-1)*.0065,.006,.008,.0045,Z)})}var{sin:Ge,PI:Ve,sqrt:jt,min:ot,max:js}=Math,yc=[null,r=>({x:-.5+.88*r,z:.014+.27*(1-r)**1.2,y:-.09*(1-r)**1.2,h:.12+1.05*Ge(Ve*r**1.4),w:.018+.1*Ge(Ve*r**1.4),bank:.22}),r=>({x:-.05+.5*r,z:.012+.262*jt(1-r*r*.995),y:.03*(1-r)**2,h:.16+.82*r**.7*jt(1-r**9),w:.022+.088*r**.8*jt(1-r**9),bank:.12*(1-r)}),r=>{let e=ot(1,r/.34),t=js(0,r-.4)/.6;return{x:-.47+.97*r,z:.05+.21*Ge(e*Ve/2)-.17*t**1.5,y:-.012+.03*r*r,h:(.2+1.15*Ge(Ve*ot(1,.16+r*.8))**.9)*jt(1-r**10),w:(.03+.088*Ge(Ve*ot(1,.1+r*.86)))*jt(1-r**12),bank:.42-.3*r}},r=>({x:-.48+.985*r,z:.012+.282*Ge(Ve*r)**.62,y:.012*Ge(Ve*2*r),h:.2+1.2*Ge(Ve*r)**.7,w:.024+.062*Ge(Ve*r)**.8,bank:.34*Ge(Ve*r)})];function er(r,e,t,n){let i=r.loft.bind(r),s=n.pick([8742992,6705476,6444107,7493965]),o=n.pick([11179904,9864825,11116944]),a=3418920,h=1644827,l=[0,.15,.2,.262,.315][t]*e.arm,c=[0,.05,.058,.081,.066][t],d=ot(1.16,e.fin),f=e.color.clone().multiplyScalar(2.79),p=A=>.014-.028*Math.cos(5*A),u=(A,m)=>[A,p(A),0,m*c*1.54,m*c*1.17];i([u(-.445,.1),u(-.35,.76),u(-.21,1.09),u(-.08,1.12),u(.09,.76),u(.28,.54),u(.42,.01)],h,.49,12);for(let A=0;A<18;A++){let m=-.362+A*.038,g=1.21-.9*Math.abs(m+.118)*1.64;i([u(m,g*.91),u(m+.008,g),u(m+.02,g*.95)],A%5===0?10123342:s,.52,10)}for(let A of[-1,1]){let m=ot(n.range(.98,1.02)*e.arm,(.337-.045*ot(1.12,e.sweep))/[1,.284,.274,.26,.294][t]),g=(w,b=1,E=0)=>{let P=yc[t](ot(1,js(0,w)));return[P.x,P.y*d+E,A*P.z*m,c*P.h*b*1.12,P.w*b*ot(1.12,e.sweep),A*P.bank]},v=(w,b,E,P,O,G=0)=>{let V=[];for(let Z=0;Z<=P;Z++)V.push(g(w+(b-w)*Z/P,E*(Z===0||Z===P?.93:1),G));i(V,O,.47,10)};v(0,1,.78,24,a);let _=[0,6,6,8,11][t];for(let w=0;w<_;w++)if(v(w/_+.002,(w+1)/_-.004,1.06,4,w%4===0?s:o),v(w/_+.004,w/_+.012,1.09,2,w%3===1?10123342:a),w>0&&w<_-1){let b=g((w+.15)/_);for(let E=0;E<3;E++){let P=g((w+.14+.12*E)/_,.067,b[3]*.4),O=g((w+.22+.12*E)/_,.035,b[3]*.46);P[2]+=.34*b[4]*A,O[2]+=.34*b[4]*A,i([P,O],E===0&&w%3===0?f:h,.55,6)}}if(t===2)r.engine(-.47,.004,A*.062,.05,e.color,!0),i([[-.44,.004,A*.06,.03,.03],[-.33,.004,A*.05,.05,.05],[-.16,0,A*.03,.02,.03]],s,.5,10);else{let w=g(t===1?.07:.16);r.engine(w[0]-.035,w[1]-.006,w[2]*(t===1?1:.86),t===1?.036:.044,e.color,!0)}let x=g(.62),M=e.color.clone().lerp(new W(12092671),.55).multiplyScalar(2.4),T=x[1]+x[3]*.24,D=x[2];A>0&&(r.ramp=[x[0]+.042,T+.006,Math.abs(D)]),i([[x[0]-.042,T-.006,D,.024,.032],[x[0]+.005,T+.006,D,.03,.038],[x[0]+.042,T+.005,D,.014,.022]],10123342,.48,8),r.box(x[0],x[1]+x[3]*.06,D,.056,Math.max(.024,x[3]*.55),.024,a,.5),r.box(x[0]+.036,T+.006,D,.014,.009,.016,M,.5);let B=(w,b,E)=>i([[w-.2,.001,A*.025,.055,.061],[w-.16,.017,A*b*.39,.05,b*.72],[w-.062,.01,A*b*.7,.041,b*.75],[w,.008,A*b*.76,.016,.04]],E,.52,10);if(t===1)B(-.07,.15,s);else if(t===2)B(-.02,.2,s),B(.29,.19,3159612);else for(let w=0;w<(t===4?3:2);w++)B((t===4?-.13:-.14)+w*.12,.262*m,w?3159612:s);if(t===2)for(let w of[1,-1])i([[-.5,w*.15*d,A*.03,.006,.004],[-.42,w*.105*d,A*.034,.075,.01],[-.33,w*.045,A*.03,.06,.02],[-.24,w*.02,A*.02,.02,.02]],w>0?o:s,.45,8);if(t===3){for(let w=0;w<4;w++){let b=g(.3+w*.115),E=g(.37+w*.115),P=g(.425+w*.115);i([[b[0],b[1]+b[3]*.36,b[2],.02,.02],[E[0],E[1]+E[3]*.52,E[2]*1.015,.05-.006*w,.016],[P[0],P[1]+P[3]*.44,P[2],.014,.008]],w%2?s:o,.45,8)}for(let w=0;w<3;w++){let b=g(.7+w*.085),E=.052-.008*w;i([[b[0]-.03,b[1],b[2]*.93,.03,.05],[b[0],b[1],b[2]*.93-A*E*.55,.024,.045],[b[0]+.045,b[1],b[2]*.93-A*E*1.35,.004,.006]],w%2?10123342:s,.5,8)}}if(t===3){let w=(E,P=1)=>{let O=-.2-.27*E,G=.62+.5*E,V=.03+.145*Math.sin(E*1.7);return[O,.03+V*Math.sin(G+.35)*d,A*V*Math.cos(G)*1.25,(.075-.066*E)*P,(.034-.028*E)*P,A*(.5+.25*E)]},b=(E,P,O,G)=>i(Array.from({length:6},(V,Z)=>w(E+(P-E)*Z/5,O)),G,.45,10);b(0,1,.8,a);for(let E=0;E<5;E++)b(E/5+.01,(E+1)/5-.015,1.07,E%3?o:s),E&&b(E/5-.006,E/5+.004,1.1,10123342);i([[-.235,.06,A*.036,.022,.02],[-.12,.05,A*.04,.034,.026],[-.02,.03,A*.03,.012,.014]],10123342,.5,8)}if(t===4){let w=.22*d;for(let b=0;b<3;b++){let E=-.362+.071*b,P=w*(1-b*.17),O=A*(.041+.014*b);i([[E-.028,P,O+.046*A,.005,.005],[E+.024,P*.77,O+.041*A,.061,.014],[E+.08,P*.45,O+.026*A,.09,.028],[E+.142,.019,O,.064,.051],[E+.21,.007,O,.016,.022]],b===1?a:o,.42,8),i([[E-.029,P,O+.047*A,.003,.003],[E+.022,P*.86,O+.042*A,.014,.017],[E+.123,.035,O,.022,.023]],s,.43,6)}for(let b=0;b<5;b++){let E=g(.36+b*.085),P=E[2]*.6;i([[E[0]-.03,E[1]-.004,P,.014,.02],[E[0],E[1]-.006,P,.034,.046],[E[0]+.034,E[1]-.004,P,.012,.016]],b%2?s:a,.5,10),r.box(E[0]+.002,E[1]-.024,P,.026,.003,.02,f,.6),i([[E[0]-.006,E[1],P,.008,.012],[E[0]+.004,E[1]+.004,E[2]*.9,.012,.018]],a,.5,6)}}if(t>=2){let w=(b,E,P)=>{let O=g(b),G=O[5],V=E*O[3],Z=P*O[4]*A;return O[1]+=V*Math.cos(G)-Z*Math.sin(G),O[2]+=Z*Math.cos(G)+V*Math.sin(G),O[3]=.0068,O[4]=.0048,O};for(let b=0;b<20;b++){let E=(t===2?.3:.2)+b*.027,P=w(E,.23,.47),O=w(E+.026,.23,.47);i([P,O],h,.52,4);for(let G=0;G<3;G++){let V=w(E+G*.006+.003,.23,.489),Z=w(E+G*.006+.006,.23,.489);V[3]=Z[3]=.0016,i([V,Z],(b+G)%4?f:10123342,.58,4)}}for(let b=0;b<13;b++){let E=.22+b*.035,P=w(E,.495,.14),O=w(E+.023,.495,.14);P[4]=O[4]=.015,i([P,O],b%4?3159612:10123342,.45,4)}}}t===1&&(i([[-.42,.15*d,0,.006,.005],[-.35,.115*d,0,.07,.012],[-.26,.066,0,.09,.022],[-.15,.02,0,.05,.03]],o,.45,8),i([[-.415,.152*d,0,.004,.004],[-.33,.128*d,0,.012,.015],[-.2,.066,0,.012,.02]],10123342,.5,6),i([[-.3,-.05,0,.05,.03],[-.24,-.085,0,.036,.016],[-.14,-.1,0,.008,.005]],s,.5,8)),r.engine(-.428,0,0,c*.88,e.color,!0);for(let A of[1,-1]){for(let m of[1,-1]){let g=m*Math.max(.108,l*.73),v=c*1.41+.021;i([[-.074,-.005,g*.84,.055,.058],[-.011,A*(v*.39),g,.101,.082],[.057,A*(v*.47),g,.095,.064],[.149,-.033,g*.82,.023,.039]],s,.47,10),r.box(.019,A*(v-.03),g,.071,.036,.059,3159612,.49),r.mounts.push([.019,A*v,g])}i([[.186,.002,0,.026,.13],[.274,A*.016,0,.076,.124],[.34,.005,0,.024,.092]],a,.41,10),r.mounts.push([.268,A*.071,0])}}function tr(r,e,t,n){let i=r.loft.bind(r),s=r.box.bind(r),o=n.pick([3486790,2897476,3354698]),a=n.pick([6118008,5269112,5921908]),h=1447197,l=n.pick([10130616,8824490]),c=e.color.clone().multiplyScalar(1.9),d=e.color.clone().lerp(new W(.02,.02,.05),.55),f=x=>{x(-1),x(1)};function p(x,M,T,D,B,w,{belly:b=.38,lift:E=0,sweep:P=0,bank:O=0,mat:G=o,sides:V=6,tip:Z=.05}={}){let oe=M-x,j=(I,U,k=0)=>[x+oe*I,T+E*I+k*B*.06,D+P*I,B*U,w*U*(1+.1*k),O],y=n.range(-1,1);i([j(0,Z),j(b*.42,.72,y),j(b,1,-y*.6),j(b+(1-b)*.55,.7,y*.5),j(1,Z*.6)],G,.55,V);let S=(I,U,k)=>i([j(I,k*.86),j((I+U)/2,k),j(U,k*.84)],n()<.5?a:o,.5,V);oe>.12&&(S(b-.17,b-.03,1.045),S(b+.02,b+.2,.965),i([[x+oe*(b-.2),T+E*b,D+P*b,B*1.03,w*.1,O],[x+oe*(b+.3),T+E*(b+.3),D+P*(b+.3),B*.86,w*.07,O]],l,.5,4))}let u=(x,M,T,D,B,w,b=c)=>i([[x,T,D,B*.2,w*.2],[x+(M-x)*.35,T,D,B,w],[M,T,D,B*.15,w*.15]],b,.5,6);function A(x,M,T,D){for(let B=0;B<5;B++){let w=(B+.5)*Pe/5;i([[x-D*.7,M+Math.cos(w)*D*.72,T+Math.sin(w)*D*.72,D*.2,D*.2],[x+D*.3,M+Math.cos(w)*D*.66,T+Math.sin(w)*D*.66,D*.42,D*.42],[x+D*1.7,M+Math.cos(w)*D*.4,T+Math.sin(w)*D*.4,D*.16,D*.16]],B%2?o:h,.5,5)}r.engine(x+D*.3,M,T,D*.8,e.color,!0)}if(t===1)p(-.47,.5,.034,0,.075,.082,{belly:.34,lift:-.02}),p(-.4,.53,-.036,0,.066,.07,{belly:.42,lift:.022,mat:a}),u(-.4,.47,0,0,.02,.05),f(x=>{p(-.36,.12,0,x*.105,.05,.034,{belly:.45,mat:h,sweep:-x*.03}),p(-.5,-.2,x*.02,x*.062,.036,.028,{belly:.5}),u(-.3,.02,0,x*.076,.008,.026,d)}),A(-.45,0,0,.05);else if(t===2){f(x=>{let M=x>0?1:.86;p(-.46,.52*M,.012,x*.086,.17,.064,{belly:.36,sweep:-x*.028,lift:-.01,mat:x>0?o:a}),p(-.3,.34*M,-.074,x*.066,.052,.04,{belly:.4,mat:h,sweep:-x*.014}),p(-.42,.02,.092,x*.07,.05,.03,{belly:.5,lift:.012,mat:a}),u(-.34,.4*M,.012,x*.05,.05,.01),A(-.44,.01,x*.086,.042)});for(let x=0;x<3;x++){let M=-.24+x*.13;i([[M-.04,0,0,.03,.09],[M,.004,0,.062,.13],[M+.045,0,0,.024,.08]],x===1?o:h,.5,6)}u(-.36,.3,.002,0,.034,.034)}else if(t===3){p(-.45,.36,.098,0,.092,.062,{belly:.35,lift:-.032,mat:a}),f(x=>{p(-.48,.525,-.026,x*.118,.074,.086,{belly:.36,sweep:-x*.055,lift:.026,bank:x*.35}),p(-.28,.36,-.066,x*.062,.036,.05,{belly:.42,mat:h,sweep:-x*.02}),u(-.4,.43,-.01,x*.076,.014,.02),A(-.46,-.024,x*.114,.052)}),u(-.42,.33,.012,0,.03,.034);for(let x=0;x<8;x++){let M=-.35+x*.085,T=1-.075*Math.abs(x-2.5);i([[M-.016,.012,0,.03*T,.036*T],[M,.014,0,.062*T,.07*T],[M+.022,.012,0,.026*T,.03*T]],x%3?h:o,.5,6)}for(let x=0;x<9;x++){let M=(x+.5)*Pe/9,T=.014+Math.cos(M)*.128,D=Math.sin(M)*.178;if(Math.abs(M-Math.PI)<.5)continue;let B=.15+.07*Math.cos(M*2+e.arm*9);p(-.25-B*.5,-.25+B*.7,T,D,.042,.026,{belly:.42,mat:x%3?o:a,bank:-M}),i([[-.262,T*.84,D*.84,.008,.008],[-.236,T*.84,D*.84,.008,.008]],c,.5,5)}A(-.43,.09,0,.044)}else{p(-.47,.53,0,0,.108,.082,{belly:.32,mat:a}),p(-.38,.2,.088,0,.07,.034,{belly:.36,lift:-.018}),p(-.33,.26,-.082,0,.062,.034,{belly:.4,lift:.016,mat:h}),f(x=>{p(-.45,.42,0,x*.098,.054,.052,{belly:.38,sweep:-x*.03}),u(-.4,.44,0,x*.06,.022,.016),A(-.44,0,x*.096,.05);for(let M=0;M<4;M++)s(-.13+M*.045,0,x*.252,.03,.052,.004,M%2?d:c,.5)});for(let x=0;x<14;x++){let M=(x+.5)*Pe/14,T=Math.cos(M)*.158,D=Math.sin(M)*.262;if(Math.abs(T)<.024)continue;let B=.23+.09*Math.sin(x*2.4+e.arm*7);p(-.07-B*.55,-.07+B*.6,T,D,.05,.03,{belly:.4,mat:[o,a,o,h][x%4],bank:-M}),x%2&&u(-.07-B*.3,-.07+B*.34,T*.87,D*.87,.007,.007)}f(x=>{for(let M of[-.17,-.02])i([[M-.02,0,x*.12,.012,.04],[M,0,x*.18,.016,.07],[M+.02,0,x*.236,.01,.03]],h,.5,6)}),A(-.45,.012,0,.054)}let m=[0,.118,.128,.19,.14][t],g=[0,.096,.13,.13,.15][t];for(let x of[1,-1]){f(T=>{i([[-.09,x*g*.3,T*m*.9,.02,.02],[-.02,x*g*.52,T*m,g*.62,.05],[.05,x*g*.52,T*m,g*.6,.048],[.12,x*g*.32,T*m*.92,.016,.016]],o,.5,6),i([[-.026,x*(g-.03),T*m,.03,.05],[.06,x*(g-.03),T*m,.03,.05]],a,.55),s(.018,x*(g-.047),T*m,.07,.004,.052,d,.5),r.mounts.push([.019,x*g,T*m])});let M=[0,.066,.094,.112,.1][t];i([[.2,x*(M-.045),0,.02,.03],[.25,x*(M-.032),0,.042,.06],[.31,x*(M-.032),0,.04,.056],[.37,x*(M-.05),0,.014,.02]],a,.5,6),t===2&&i([[.18,x*.01,0,.05,.1],[.27,x*.04,0,.09,.05],[.36,x*.01,0,.04,.08]],h,.5,6),r.mounts.push([.275,x*M,0])}let v=[0,.1,.13,.15,.13][t],_=[0,.03,.05,.03,.03][t];r.ramp=[.2,_+.008,v],f(x=>{i([[.1,_,x*v,.014,.014],[.15,_+.006,x*v,.032,.034],[.2,_+.006,x*v,.014,.018]],h,.5,6),s(.196,_+.007,x*v,.008,.008,.012,c,.5)})}var en=.158;function nr(r,e,t){let n=r.box.bind(r),i=r.loft.bind(r),s=m=>{m(-1),m(1)},o=e.color.clone().lerp(new W(1,.92,.79),.5).multiplyScalar(2.6),a=new W(1,.56,.2).multiplyScalar(2.7),h=new W(1,.5,.17).multiplyScalar(1.15),l=t.pick([8488325,5988968,6910071]),c=t.pick([7487539,10123342,6046261,4150627]),d=(m,g,v,_,x=0)=>{if(x){i([[m-.0035,g,v,.0055,.007],[m+.0035,g,v,.0055,.007]],_,.6,6),n(m,g,v+x*.009,.003,.003,.012,_),n(m,g,v-x*.005,.019,.0016,.006,5988968);return}i([[m-.011,g,v,.0045,.006],[m+.002,g+5e-4,v,.0058,.0066],[m+.014,g,v,.0012,.0016]],_,.6,6),i([[m-.0105,g-4e-4,v,.0015,.024],[m+.004,g-4e-4,v,.0015,.005]],5988968,.5,4)};i([[-.452,0,0,.066,.13],[-.4,0,0,.088,.17],[0,0,0,.088,.17]],3159612,.6);for(let m=0;m<8;m++){let g=-.437+m*.0545,v=g+.049,_=m?1:.86;i([[g,0,0,.092*_,.176*_],[g+.007,0,0,.101*_,.186*_],[v-.007,0,0,.101,.186],[v,0,0,.092,.176]],m===2?c:t.pick([l,l,5988968,8488325]),.64)}s(m=>{n(.012,0,m*.082,.03,.1,.022,l,.4),n(.022,0,m*.0685,.012,.07,.004,a),n(.012,m*.047,0,.03,.014,.184,l,.4),n(.02,m*.0385,0,.014,.0035,.132,a)}),n(.0045,0,0,.008,.078,.142,527376),i([[0,-.04,0,.014,.17],[.15,-.04,0,.014,.17],[.2,-.038,0,.01,.12]],3159612,.5),n(.09,-.0315,0,.17,.003,.15,527376),s(m=>{for(let g=0;g<5;g++)n(.032+g*.032,-.029,m*.07,.022,.003,.005,a);n(.09,-.034,m*.079,.18,.012,.008,5988968);for(let g=0;g<3;g++)n(.045+g*.044,-.0285,m*.034,.026,.004,.007,3159612),(g+(m>0))%4&&d(.045+g*.044,-.0225,m*.034,g%2?10987682:c)}),s(m=>{let g=m*en;for(let v of[-1,1]){i([[-.4,v*.029,g,.026,.11],[-.35,v*.039,g,.026,.146],[.4,v*.039,g,.026,.146],[.44,v*.034,g,.018,.136]],v>0?l:5988968,.72);for(let _=0;_<6;_++){let x=-.292+_*.128;i([[x-.061,v*.0535,g,.01,.128],[x-.055,v*.055,g,.015,.136],[x+.055,v*.055,g,.015,.136],[x+.061,v*.0535,g,.01,.128]],_===(m>0?5:1)?c:t.pick([8488325,5988968,l,10987682]),.7)}}i([[-.36,.049,m*.233,.011,.016],[.42,.049,m*.233,.011,.016],[.444,.045,m*.224,.008,.01]],10987682,.5);for(let v=0;v<17;v++)n(-.335+v*.045,.0495,m*.2414,.03,.0042,.003,o);n(.02,0,m*.146,.8,.058,.09,527376),i([[-.36,0,m*.092,.062,.018],[.425,0,m*.092,.062,.018]],l,.4);for(let v=0;v<10;v++)n(.045+v*.04,.0505,m*.0855,.03,.006,.006,a);for(let v=0;v<8;v++)n(.215+v*.026,-.012,m*.0822,.012,.02,.003,v%2?o:527376);for(let v=0;v<8;v++){let _=-.29+v*.084;n(_+.042,0,m*.213,.011,.062,.044,v%3===1?c:5988968,.4),n(_,.0195,m*.1925,.062,.006,.005,a),n(_,-.002,m*.1918,.064,.038,.002,h),n(_,-.0235,m*.213,.066,.004,.038,3159612),n(_,-.0225,m*.2335,.05,.0035,.002,a),n(_,-.0212,m*.212,.052,.001,.024,h),(v*3+(m>0?1:0))%4!==2&&d(_,-.0155,m*.212,v%2?10987682:c,m)}n(-.34,0,m*.205,.03,.062,.056,l,.4),n(.4245,0,g,.02,.05,.112,527376),n(.4352,0,g,.002,.03,.098,h);for(let v of[-1,1])n(.438,v*.0195,g,.005,.004,.104,a),n(.434,0,g+v*.0625,.02,.056,.013,c,.5);for(let v of m>0?[-.055,.305]:[-.2,-.055,.305]){n(v,.063,g,.088,.003,.092,527376),n(v,.0645,g,.074,.004,.078,m*v>0?c:5988968,.2);for(let _ of[-1,1])n(v,.0647,g+_*.0425,.078,.0024,.0035,a),n(v+_*.0405,.0647,g,.0035,.0024,.08,a);n(v,.067,g,.074,.0015,.004,3159612)}i([[-.455,0,g,.074,.078],[-.43,0,g,.1,.108],[-.33,0,g,.104,.116],[-.29,0,g,.07,.09]],l,.58);for(let v=0;v<4;v++)n(-.427+v*.028,0,g,.011,.11,.12,v===2?c:3159612,.6);r.engine(-.515,0,g,.084,e.color);for(let v=0;v<4;v++)i([[-.34+v*.1,0,m*.07,.05,.06],[-.3+v*.1,0,m*.1,.044,.06]],3159612,.5)}),n(-.453,0,0,.012,.046,.1,527376),n(-.459,-.0225,0,.006,.003,.09,a),n(-.459,.0225,0,.006,.003,.09,a);let f=-.215,p=en+.024,u=.072;for(let m=0;m<5;m++){let g=u+.019*m;n(f-m*.006,g,p,.15-m*.02,.022,.05-m*.005,m===3?1382686:m===4?10987682:l,.72),m===3&&n(f-.018,g,p,.092,.003,.0385,o)}i([[f+.012,u+.094,p,.02,.02],[f+.026,u+.108,p,.024,.034],[f+.042,u+.104,p,.012,.026]],5988968,.6);for(let[m,g]of[[-.05,.021],[-.028,.013]])n(f+m,u+.086+g/2,p,.0028,g,.002,3159612),n(f+m,u+.086+g*.8,p,.0028,.0016,.016,5988968);for(let m=0;m<120;m++){let g=m%3===0,v=g?t.range(-.4,-.03):t.range(-.32,.36),_=g?t.range(-.07,.07):(t()<.5?-1:1)*t.range(.105,.205),x=g?.051:.0635;if(!g&&(_>.13&&Math.abs(v-f)<.1||[-.055,.305,_<0?-.2:9].some(B=>Math.abs(v-B)<.072)))continue;let M=t.range(.008,.05),T=t.range(.006,.02),D=t.range(.004,.009);for(let B of m%2?[-1,1]:[1])n(v,B*x,_,M,D,T,t.pick([1382686,3159612,5988968,l]));m%4===0&&n(v,x+D*.5,_,M*.7,.002,T*.5,m%8?8488325:527376)}for(let m of[1,-1])s(g=>{n(.13,m*.07,g*en,.08,.022,.078,l,.5),n(.13,m*.081,g*en,.068,.012,.066,1382686,.4),r.mounts.push([.13,m*.1,g*en])}),n(-.11,m*.063,0,.084,.034,.08,l,.5),n(-.11,m*.081,0,.068,.012,.066,1382686,.4),r.mounts.push([-.11,m*.1,0]);let A=new W(16752453).multiplyScalar(2.4);r.ramp=[.402,-.004,.24],s(m=>{n(.366,-.004,m*.219,.066,.04,.036,c,.5);for(let g=0;g<3;g++)n(.3995,-.004+(g-1)*.0115,m*.222,.004,.007,.012,A)}),r.prow=[.462,0,0]}var bc=[.36,-.36];function Gn(r,e,t){let n=new Ze(e,t),i=L(),s=L(),o=L(),a=L(),h=r.p,l=1/0;for(let{box:c,start:d,end:f}of r.solids)if(n.intersectsBox(c))for(let p=d*3;p<f*3;p+=9)i.fromArray(h,p),s.fromArray(h,p+3),o.fromArray(h,p+6),n.intersectTriangle(i,s,o,!1,a)&&(l=Math.min(l,e.distanceTo(a)));return l}var Mc=[[1.7,0],[-1.7,0],[0,1.7],[0,-1.7]];function ir(r,e,t,n,i,s,o){let a=i.clone().negate(),h=L(e,t,n).addScaledVector(i,.8),l=Gn(r,h,a);if(!(l<.79))return null;let c=0;for(let[d,f]of Mc){let p=h.clone();i.x?(p.y+=d*s,p.z+=f*s):(p.x+=d*s,i.y?p.z+=f*s:p.y+=f*s);let u=Gn(r,p,a);if(u<l-s*1.5)return null;c+=u<l+s*o}return c>2?h.addScaledVector(i,-l):null}function sr(r,e,t){let n=r.thrusters=[],i=[0,.0125,.0105,.0095,.0085][t],s=(c,d)=>{for(let f of[1.6,4])for(let[p,u,A]of d){let m=[1,-1].map(v=>L(c[0],c[1],c[2]*v)),g=[];for(let[v,_]of[1,-1].entries()){let x=ir(r,p,u,A*_,m[v],i,f);if(!x||n.some(M=>M.distanceTo(x)<i*5))break;g.push(x)}if(!(g.length<2||g[0].distanceTo(L(g[1].x,g[1].y,-g[1].z))>.03)){g.forEach((v,_)=>n.push(Object.assign(v.addScaledVector(m[_],i*.9),{dx:m[_].x,dy:m[_].y,dz:m[_].z,size:i})));return}}},o=[1,.9,1.1,.78,.66,.54,.42];for(let c of bc){s([0,0,1],o.flatMap(d=>[0,.02,-.02,.04,-.04].map(f=>[c*d,f,0])));for(let d of[1,-1])s([0,d,0],o.flatMap(f=>[.03,.045,.065,.018,.09,.125,.17].map(p=>[c*f*.94,0,p])))}for(let c of[1,-1])s([0,c,0],[0,.06,-.06,.1,-.12].flatMap(d=>[.075,.1,.055,.14,.18,.22].map(f=>[-.12+d,0,f])));let a=[.035,.055,.08,.11,.145,.18,.215,.25].flatMap(c=>[0,.02,-.02,.04,-.04].map(d=>[0,d,c])).map(c=>[Gn(r,L(.8,c[1],c[2]),L(-1,0,0)),c]).filter(c=>c[0]<.75).sort((c,d)=>c[0]-d[0]),h=n.length;if(s([1,0,0],a.map(c=>c[1])),n.length===h)for(let c=0;c<30&&n.length===h;c++){let d=.36-.05*(c%10),f=[0,.025,-.025][Math.floor(c/10)],p=[];for(let u of[1,-1]){let A=ir(r,d,f,0,L(0,0,u),i,4);if(!A||n.some(m=>m.distanceTo(A)<i*6)||(A.z+=u*i*.8,Gn(r,L(.9,A.y,A.z),L(-1,0,0))<.9-A.x-i))break;p.push(Object.assign(A,{dx:1,dy:0,dz:0,size:i}))}p.length>1&&n.push(...p)}let l=[5988968,10123342,4012880][e.family];for(let{x:c,y:d,z:f,dx:p,dy:u,dz:A}of n){let m=i,g=-.9*m,v=c+p*g,_=d+u*g,x=f+A*g;if(p){r.box(v-m,_,x,m*3.4,m*1.7,m*1.7,l,.6),r.box(v+m*.75,_,x,m*.3,m,m,1382686,.6);continue}r.box(v,_,x,m*4.6,m*(u?1.3:2),m*(A?1.3:2),l,.6);for(let M of[-1,0,1])r.box(v+M*m*1.35,_+u*m*.62,x+A*m*.62,m*.95,m*(u?.5:1.2),m*(A?.5:1.2),M?3159612:1382686,.55)}}var k1={pos:L(),vel:L(),rot:new Y},N1={pos:L(),vel:L(),rot:new Y},O1={pos:L(),vel:L(),rot:new Y},F1=new Y;var U1=L();var wc=()=>({couple:L(),push:L()});var z1=wc();var ce=(r,e,t)=>new C(r,e,t),at=1.85,Zi=[0,.0125,.0105,.0095,.0085],Vn={barrel:.092,race:.036,arc:2.24,dip:.17};function Sc(r,e,t){return r.some(([n,i,s])=>{let o=i<0?-1:1,a=e.x-n,h=e.z-s,l=Math.hypot(a,h);return(e.y-i)*o<-.03-l*Vn.dip-t?!1:l<Vn.race+.012+t?!0:l>Vn.barrel+.008+t?!1:Math.abs(Math.atan2(h,a))<Vn.arc+Math.asin(Math.min(1,(t+.012)/l))})}var ar=ce(),Tc=ce(),Ec=ce(),Pc=ce(),q1=ce(),Cc=.012,Hn=128,Ji=[["x",1,2],["y",2,0],["z",0,1]],It=r=>Math.max(0,Math.min(Hn-1,Math.floor(r/Cc)+Hn/2));function Dc({p:r,zone:e,color:t,solids:n}){let i=Ji.map(()=>[]),s=new Int32Array(r.length/9);return n.forEach(({start:o,end:a},h)=>{for(let l=o/3;l<a/3;l++){let c=l*9;s[l]=h,!(e[l*3]>31||e[l*3]<0)&&Ji.forEach(([,d,f],p)=>{let u=It(Math.min(r[c+d],r[c+d+3],r[c+d+6])),A=It(Math.max(r[c+d],r[c+d+3],r[c+d+6])),m=It(Math.min(r[c+f],r[c+f+3],r[c+f+6])),g=It(Math.max(r[c+f],r[c+f+3],r[c+f+6]));for(let v=u;v<=A;v++)for(let _=m;_<=g;_++)(i[p][v*Hn+_]??=[]).push(l)})}}),{p:r,zone:e,color:t,solids:n,grids:i,owner:s}}function Lt({p:r,color:e,grids:t,owner:n},i,s){let o=s.x?0:s.y?1:2,[a,h,l]=Ji[o],c=s[a],d=[],f=[i.x,i.y,i.z],p=f[h],u=f[l];for(let g of t[o][It(p)*Hn+It(u)]??[]){let v=g*9,_=r[v+h]-p,x=r[v+l]-u,M=r[v+h+3]-p,T=r[v+l+3]-u,D=r[v+h+6]-p,B=r[v+l+6]-u,w=M*B-T*D,b=D*x-B*_,E=_*T-x*M,P=w+b+E;if(!P||(P>0?w<0||b<0||E<0:w>0||b>0||E>0))continue;let O=((r[v+o]*w+r[v+o+3]*b+r[v+o+6]*E)/P-f[o])*c;O>=0&&d.push({d:O,into:P*c<0,start:n[g],lamp:Math.max(e[v],e[v+1],e[v+2])>1})}if(!d.length)return null;d.sort((g,v)=>g.d-v.d);let A=0,m=d[0].d;for(let[g,v]of d.entries()){let _=!1;for(let x=g-1;x>=0&&v.d-d[x].d<1e-6;x--)d[x].start===v.start&&d[x].into===v.into&&(_=!0);if(!_){if(A<=0&&v.d>m+8e-4)break;A+=v.into?1:-1,m=v.d}}return{d:d[0].d,thick:m-d[0].d,lamp:d[0].lamp}}function Rc({p:r,zone:e,solids:t},n,i){let s=new Ze(n,i);for(let{box:o,start:a,end:h}of t)if(s.intersectsBox(o)){for(let l=a*3;l<h*3;l+=9)if(e[l/3]<32&&s.intersectTriangle(ar.fromArray(r,l),Tc.fromArray(r,l+3),Ec.fromArray(r,l+6),!1,Pc))return!0}return!1}var Wn=Array.from({length:8},(r,e)=>[Math.cos(e*Math.PI/4),Math.sin(e*Math.PI/4)]),Ki=r=>{let e=r.x?ce(0,1,0):ce(1,0,0);return[e,r.clone().cross(e)]},Rt={thick:2.6,foot:2.15,rise:.7,tries:[[1,.95],[1,1.7],[.72,1.3],[.72,2.3],[.52,1.6],[.52,2.6],[.4,1.6],[.4,3]]};function rr(r,e,t,n,i,s){let o=t.clone().addScaledVector(n,.8),a=n.clone().negate(),h=Lt(r,o,a);if(!h||h.d>.795||h.lamp||h.thick<Rt.thick*i)return null;let l=o.clone().addScaledVector(n,-h.d),[c,d]=Ki(n);if(!lr(e,l,n,i))return null;let f=0,p=h.d+h.thick;for(let u of[Rt.foot,Rt.foot*.9])for(let[A,m]of Wn){let g=Lt(r,o.clone().addScaledVector(c,A*i*u).addScaledVector(d,m*i*u),a);if(!g||g.lamp||g.d<h.d-Rt.rise*i||g.d>h.d+s*i||g.thick<Rt.thick*i*.75)return null;f=Math.max(f,g.d-h.d),p=Math.min(p,g.d+g.thick)}if(l.skirt=Math.max(1.3,f/i+.25),h.d+l.skirt*i>p)return null;for(let[u,A]of Wn){let m=Lt(r,o.clone().addScaledVector(c,u*i*4.4).addScaledVector(d,A*i*4.4),a);if(m&&m.d<h.d-i*1.5)return null}return l}function lr(r,e,t,n){for(let i=0;i<=10;i+=2)if(Sc(r,ar.copy(e).addScaledVector(t,i*n),n*2))return!1;return!0}function or(r,e,t,n){let[i,s]=Ki(t);for(let o of[0,.13])for(let[a,h]of o?Wn:[[0,0],...Wn]){let l=e.clone().addScaledVector(i,a*n).addScaledVector(s,h*n).addScaledVector(t,n*.2);if(o?Rc(r,l,t.clone().addScaledVector(i,a*o).addScaledVector(s,h*o).normalize()):Lt(r,l,t))return!1}return!0}var Ce=(r,e,t)=>Array.from({length:Math.round(Math.abs(e-r)/t)+1},(n,i)=>r+Math.sign(e-r)*t*i);function cr(r,e,t,n,i=!0){let s=r.thrusters=[],{mounts:o,ramp:a}=r,h=Dc({p:r.p,zone:r.zone,color:r.c,solids:[...r.solids]}),l=Zi[t],c=u=>s.every(A=>A.distanceTo(u)>l*7)&&(!a||Math.hypot(u.x-a[0],u.y-a[1],Math.abs(u.z)-Math.abs(a[2]))>.045)&&r.engines.every(A=>Math.hypot(u.x-A.x,u.y-A.y,u.z-A.z)>A.size*.8+l*3),d=(u,A,m=null)=>{let g=u.clone().addScaledVector(A,at*l);s.push(Object.assign(g,{dx:A.x,dy:A.y,dz:A.z,size:l,seat:u,pod:m,skirt:u.skirt}))},f=(u,A)=>{for(let[m,g]of Rt.tries)for(let[v,_,x]of A){let M=[];l=Zi[t]*m;for(let T of[1,-1]){let D=ce(u[0],u[1],u[2]*T),B=rr(h,o,ce(v,_,x*T),D,l,g);if(!B||!c(B)||!or(h,B.clone().addScaledVector(D,at*l),D,l))break;M.push([B,D])}if(!(M.length<2||Math.abs(M[0][0].y-M[1][0].y)+Math.abs(M[0][0].z+M[1][0].z)>.02)){for(let[T,D]of M)d(T,D);return!0}}return!1},p=(u,A,m)=>u.flatMap(g=>A.map(v=>[g,v,m(g,v)])).sort((g,v)=>v[2]-g[2]);for(let u of[1,-1]){f([0,0,1],p(Ce(.44*u,.14*u,.02),Ce(-.07,.07,.01),(A,m)=>Math.abs(A)-Math.abs(m)*1.2).map(([A,m])=>[A,m,0]));for(let A of[1,-1])f([0,A,0],p(Ce(.44*u,.12*u,.02),Ce(.02,.31,.0145),(m,g)=>Math.abs(m)-g*.15).map(([m,g])=>[m,0,g]))}for(let u of[1,-1])f([0,u,0],p(Ce(-.24,.12,.03),Ce(.05,.31,.0145),(A,m)=>m-Math.abs(A+.05)*.5).map(([A,m])=>[A,0,m]));if(!f([1,0,0],p(Ce(.03,.29,.0145),Ce(-.05,.05,.01),(u,A)=>{let m=Lt(h,ce(.8,A,u),ce(-1,0,0));return m?.8-m.d-Math.abs(A):-9}).slice(0,90).map(([u,A])=>[0,A,u]))){let u=ce(1,0,0),A=p(Ce(.42,-.3,.02),Ce(-.108,.108,.012),(_,x)=>_-Math.abs(x)).map(([_,x])=>[_,x,0,0]),m=[-1,1].flatMap(_=>p(Ce(.42,-.3,.02),Ce(.03,.29,.013),(x,M)=>x-M*.3).map(([x,M])=>[x,0,M,_])),g=(_,x,M,T)=>{let D=[];for(let B of[1,-1]){let w=ce(0,T,T?0:B),b=rr(h,o,ce(_,x,M*B),w,l,2.2);if(!b||!c(b))return null;b.addScaledVector(w,l*1.15);for(let E of[1.2,2.4,3.6]){let P=Lt(h,b.clone().addScaledVector(u,-E*l).addScaledVector(w,.8),w.clone().negate());if(!P||P.d-.8>l*1.45||P.thick<l)return null}if(!lr(o,b,u,l)||!or(h,b.clone().addScaledVector(u,at*l),u,l))return null;D.push(b)}return D},v=null;for(let _ of[.8,.55,.42]){l=Zi[t]*_;for(let x of[...A,...m])if(v=g(...x))break;if(v){for(let x of v)d(x,u,!0);break}}}for(let u of s){let A=Ic(r,u);[kc,Nc,Oc][e.family](A,n,u.pod,i,-u.skirt),A.done()}}function Ic(r,{seat:e,dx:t,dy:n,dz:i,size:s}){let o=ce(t,n,i),[a,h]=Ki(o),l=st(r.layout,e),c=ce(),d=ce(),f=ce(),p=(m,g,v,_=1)=>e.clone().addScaledVector(o,m*s).addScaledVector(a,Math.cos(v)*g*_*s).addScaledVector(h,Math.sin(v)*g*s),u=(m,g,v,_=!1)=>{c.set(0,0,0);for(let M of m)c.add(M);c.divideScalar(m.length),d.subVectors(m[1],m[0]).cross(f.subVectors(m[2],m[0]));let x=d.dot(c.sub(v))>0;r.poly(x===_?[...m].reverse():m,g,l)},A=r.p.length/3;return{at:p,face:u,lathe(m,g,{inward:v=!1,stretch:_=1,phase:x=0,cap:M=null}={}){for(let T=1;T<m.length;T++)for(let D=0;D<g;D++){let B=x+D*2*Math.PI/g,w=x+(D+1)*2*Math.PI/g,[b,E]=m[T-1],[P,O,G]=m[T],V=Math.abs(b-P)<1e-6,Z=p(V?b-(v?-1:1):(b+P)*.5-(E-O)*(E+O)*.5/(P-b||1),0,0);u([p(b,E,B,_),p(P,O,B,_),p(P,O,w,_),p(b,E,w,_)],G,Z,v)}if(M!==null){let[T,D]=m.at(-1);u(Array.from({length:g},(B,w)=>p(T,D,x+w*2*Math.PI/g,_)),M,p(T-1,0,0))}},body(m,g,v=!1){let _=ce(),x=m[0].length;m.flat().forEach(M=>_.add(M)),_.divideScalar(m.length*x);for(let M=1;M<m.length;M++)for(let T=0;T<x;T++){let D=(T+1)%x;u([m[M-1][T],m[M][T],m[M][D],m[M-1][D]],g[(M+T)%g.length],_)}v&&u(m[0],g[0],_),(v||m.at(-1).length>4)&&u(m.at(-1),g[0],_)},done(){let m=new de,g=r.p.length/3;for(let v=A;v<g;v++)m.expandByPoint(c.fromArray(r.p,v*3));r.solids.push({box:m,start:A,end:g,jet:!0})}}}var tn=Math.PI*2,Lc=9205840,Bc=4609135;function kc(r,e,t,n,i){let s=n?11:7;if(t?r.lathe([[-4.9,.3,8488325],[-3.7,1.05,8488325],[-2,1.55,8488325],[.12,1.5,5988968]],8,{cap:3159612}):r.lathe([[i,1.82,3159612],[.12,1.82,3159612],[.32,1.64,5988968]],8,{stretch:1.18,phase:tn/16,cap:5988968}),r.lathe([[.1,1.22,8488325],[.7,1.04,8488325]],s,{cap:3159612}),r.lathe([[.5,.5,3159612],[1.1,.68,5988968],[1.56,.91,Lc],[at,1,Bc],[at,.87,1382686]],s),r.lathe([[at,.87,1382686],[1.3,.66,1382686],[.8,.3,527376]],s,{inward:!0,cap:527376}),!!n){for(let o=0;o<4;o++){let a=(o+.5)*tn/4,h=l=>[r.at(.3,1.62,a+l*.055),r.at(1.02,1.02,a+l*.09),r.at(1.32,.76,a+l*.11),r.at(.3,.5,a+l*.17)];r.body([h(-1),h(1)],[3159612,5988968],!0)}if(!t)for(let o of[0,Math.PI]){let h=(l,c)=>Array.from({length:6},(d,f)=>{let p=f*tn/6;return r.at(l,Math.hypot(1.56+Math.cos(p)*c,Math.sin(p)*c),o+Math.atan2(Math.sin(p)*c,1.56+Math.cos(p)*c))});r.body([h(.2,.2),h(.96,.34)],[3159612,1382686])}}}function Nc(r,e,t,n,i){let s=n?11:8;t?r.lathe([[-5.1,.2,11507330],[-3.7,1,11507330],[-2,1.55,10123342],[.3,1.42,11507330],[.74,1.2,10123342]],s,{cap:3159612}):r.lathe([[i,2.12,11507330],[-.05,2.05,11507330],[.34,1.7,11507330],[.7,1.28,10123342]],s,{cap:3159612}),r.lathe([[1.5,.8,3877410],[.8,.42,2890776]],s,{inward:!0,cap:527376});let o=6;for(let a=0;a<o;a++){let h=a*tn/o,l=a%2*.07,c=(d,f,p,u)=>[r.at(d,f,h-p),r.at(d,f*1.03,h),r.at(d,f,h+p),r.at(d,f-u,h)];r.body([c(.4,1.3+l,.6,.3),c(1.05,1.33+l,.6,.24),c(1.6,1.08+l,.36,.15),c(at+.12,.93+l,.07,.05)],a%2?[11507330]:[10123342])}}function Oc(r,e,t,n,i){t?r.lathe([[-5.2,.1,4012880],[-3,1.35,4012880],[-.6,1.66,2499887],[.2,1.3,4012880]],6,{cap:2499887}):r.lathe([[i,2.05,2499887],[.05,1.9,4012880],[.36,1.4,2499887]],6,{cap:2499887});let a=e.clone().multiplyScalar(1.25/Math.max(e.r,e.g,e.b,.01));r.lathe([[.2,.62,a],[.62,.66,a],[1.12,.06,a]],6);for(let h=0;h<6;h++){let l=(h+.5)*tn/6,c=h%2?1:.76,d=(f,p,u,A)=>[r.at(f,p+A,l),r.at(f,p,l+u),r.at(f,p-A*.7,l),r.at(f,p,l-u)];r.body([d(.1,1.02,.2,.16),d(.8*c,1.24,.3,.24),d((at+.35)*c,1.42,.02,.02)],h%2?[4012880,2499887]:[2499887,4012880])}}var ji=new Map,Fc=r=>r.isColor?r:(ji.has(r)||ji.set(r,new W(r)),ji.get(r)),nn=class{p=[];n=[];c=[];zone=[];nozzle=[];engines=[];mounts=[];solids=[];tear=[];edges=[];constructor(e,t){this.layout=e,this.pitch=t}poly(e,t,n=0,i=!1){let s=Fc(t),o=e[0],a=L(),h=L();for(let l=2;l<e.length;l++){let c=e[l-1],d=e[l];if(a.subVectors(c,o).cross(h.subVectors(d,o)),!(a.lengthSq()<1e-22)){a.normalize();for(let f of[o,c,d]){this.zone.push(n+32*i),this.p.push(f.x,f.y,f.z),this.n.push(a.x,a.y,a.z),f.bend?this.tear.push(f.bend.x,f.bend.y,f.bend.z,f.seam+(f.heat||0)*.5):this.tear.push(0,0,0,f.seam?f.seam+.5:0),this.c.push(s.r,s.g,s.b);let p=this.port;p?this.nozzle.push((f.y-p.y)/p.r,(f.z-p.z)/p.r):this.nozzle.push(4,4)}}}}loft(e,t,n=.61,i=8){let s,o=[],a=new de,h=this.p.length/3;for(let l=0;l<e.length;l++){let[c,d,f,p,u,A=0]=e[l],m=[],g=Math.cos(A),v=Math.sin(A);for(let _=0;_<i;_++){let x=(_+.5)*Pe/i,M=Math.cos(x),T=Math.sin(x);i===8&&(M=Math.sign(M)*(Math.abs(M)>.6?1:n),T=Math.sign(T)*(Math.abs(T)>.6?1:n)),i===4&&(M=Math.sign(M),T=Math.sign(T)),M*=p*.5,T*=u*.5,m.push(L(c,d+M*g-T*v,f+T*g+M*v))}for(let _ of m)a.expandByPoint(_);if(!s)o.push([...m].reverse());else for(let _=0;_<i;_++){let x=(_+1)%i;o.push([s[_],s[x],m[x],m[_]])}if(s&&this.cut&&s[0].x!==c){let _=new de().setFromPoints(s).union(new de().setFromPoints(m));_.distanceToPoint(this.cut.center)<=this.cut.radius&&this.sections.push({a:s,b:m,box:_})}l===e.length-1&&o.push(m),s=m}if(this.layout)qs(this,o,t,e);else for(let l of o)this.poly(l,t);this.solids.push({box:a,start:h,end:this.p.length/3})}box(e,t,n,i,s,o,a,h=0){this.loft([[e-i*.5,t,n,s,o],[e+i*.5,t,n,s,o]],a,h,h?8:4)}tube(e,t,n,i,s,o,a=10){this.loft([[e-i*.5,t,n,s,s],[e+i*.5,t,n,s,s]],o,0,a)}engine(e,t,n,i,s,o=!1){let a=o?18:16,h=(l,c,d,f)=>this.tube(e+i*l,t,n,i*c,i*d,f,a);this.loft([[e,t,n,i,i],[e+.54*i,t,n,i*.87,i*.87],[e+1.6*i,t,n,i*1.14,i*1.14]],3159612,0,a);for(let l=0;l<4;l++)h(.13+.22*l,.071,1.022-l*.016,l%2?5988968:1382686);h(0,.086,1.052,o?10123342:8488325),h(-.032,.053,.91,527376),this.port={y:t,z:n,r:.384*i},h(-.053,.035,.768,s.clone().multiplyScalar(1.33)),this.port=null,this.engines.push({x:e-.08*i,y:t,z:n,size:i})}finish(){let e=new ut;for(let[t,n]of[["position",this.p],["normal",this.n],["color",this.c]])e.setAttribute(t,new Ee(n,3));return e.setAttribute("nozzle",new Ee(this.nozzle,2)),e.setAttribute("zone",new Ee(this.zone,1)),e.setAttribute("tear",new Ee(this.tear,4)),{geo:e,engines:this.engines,mounts:this.mounts,solids:this.solids,edges:this.edges,rim:this.rim,ramp:this.ramp,prow:this.prow&&L(...this.prow),thrusters:this.thrusters??[]}}};function Uc(r,e,t,n){let i=t?4:6,s=e.color.clone().multiplyScalar(3.4),o=n?1.35:1,a=(h,l,c,d,f,p,u,A=0,m=0)=>r.loft([[h,c,d,f*.08,p*.08,m],[h+(l-h)*.35,c,d+A*.35,f,p,m],[l,c,d+A,f*.04,p*.04,m]],u,.55,i);a(-.42,.52,.02,0,.13*o,.12*o,6118008);for(let h of[-1,1])a(-.5,.3,-.01,h*.24*o,.07*o,.13*o,3486790,-h*.1,h*.5),!t&&(a(-.34,.12,.03,h*.12*o,.03,.03,s,-h*.03),n&&a(-.3,.34,-.1,h*.13,.1,.09,1447197,-h*.02),r.engines.push({x:-.46,y:0,z:h*.22*o,size:n?.096:.076}));n&&!t&&(a(-.2,.4,-.12,0,.07,.07,s),a(-.3,.2,.15,0,.1,.04,3486790))}function zc(r,e,t,n=!1){if(e.family===2){Uc(r,e,t,n);return}let i=r.loft.bind(r),s=e.family?11507330:8488325,o=t?4:8,a=n?.31:.206,h=n?.165:.112;i([[-.445,0,0,h,a],[-.155,.012,0,h*1.38,a*1.08],[.51,.014,0,n?.058:.021,n?.09:.032]],5988968,.52,o);for(let l of[-1,1])e.family?i([[-.426,.073,l*(n?.49:.418),.019,.012],[-.22,.025,l*(n?.32:.255),.067,n?.38:.312],[.02,-.005,l*.146,.079,.261],[.29,-.006,l*.12,.028,.081],[.43,0,l*.102,.004,.013]],s,.48,o):(i([[-.364,.002,l*(n?.31:.237),.038,n?.48:.403],[.196,.013,l*(n?.14:.105),.028,.067]],s,.57,4),i([[-.462,.116,l*(n?.19:.144),.174,.021],[-.088,.035,l*.095,.068,.04]],5988968,.54,4)),t||(i([[-.433,.013,l*(n?.145:.112),.114,.117],[.11,.018,l*(n?.125:.099),.066,.059]],3159612,.52),r.box(-.243,.014,l*(n?.145:.111),.23,.112,.125,s,.53),r.box(-.446,.013,l*(n?.145:.112),.016,.064,.077,e.color.clone().multiplyScalar(4),.49),r.tube(.157,-.012,l*.19,.28,.018,1382686,6),n&&(r.tube(.05,-.072,l*.24,.42,.084,3159612,8),r.tube(.26,-.072,l*.24,.06,.058,e.color.clone().multiplyScalar(3.4),8),r.box(-.04,.078,l*.115,.44,.075,.098,e.family?10123342:7487539,.5),r.box(.16,.082,l*.115,.06,.032,.046,e.color.clone().multiplyScalar(2.6),.4),r.box(-.34,.115,l*.26,.18,.13,.022,5988968,.45)),r.engines.push({x:-.45,y:.013,z:l*(n?.145:.112),size:n?.096:.076}));t||i([[-.154,.071,0,.047,.089],[.025,.086,0,.115,.126],[.258,.037,0,.034,.054]],527376,.52)}function hr(r,e,t,n=!1,i=!1,s=!1,o=!1){let a=new nn(t?$t(e,t):null,t>=3?.009:.016),h=Ue(r.seed+"/yard/"+e.side+"/"+t);return a.cut=e.ships.find(l=>l.rank===t&&l.breach)?.breach,a.sections=[],t?o==="carrier"&&!e.family?nr(a,e,h):[Ks,er,tr][e.family](a,e,t,h,o===!0):zc(a,e,n,i),t&&(s?cr(a,e,t,e.color,s!=="small"):sr(a,e,t)),t&&Ws(a,Ue(r.seed+"/peel/"+e.side+"/"+t)),a.cut&&(a.rim=Ys(a,a.cut)),a.finish()}function dr(r){return r.family===2?["ion","lance","rail","ion","lance","rail"]:r.family?["plasma","ion","lance","plasma","ion","lance"]:["cannon","flak","rail","cannon","flak","rail"]}function fr(r,e=["cannon","plasma","ion"][r.family]){let t=new nn(!1),n=new nn(!1),i=[5988968,11507330,5657452][r.family],o={cannon:.072,rail:.092,flak:.052,plasma:.076,ion:.06,lance:.09}[e]??(r.family?.079:.072),a={cannon:new W(16755268).multiplyScalar(2.6),rail:new W(10148095).multiplyScalar(3.4),flak:new W(16750134).multiplyScalar(2.6),plasma:r.color.clone().multiplyScalar(3.2),ion:new W(7137535).multiplyScalar(3.5),lance:r.color.clone().lerp(new W(1,1,1),.35).multiplyScalar(3.8)}[e]??r.color.clone().multiplyScalar(2.8);function h(c,d,f,p,u=20){for(let A=0;A<u;A++){let m=(g,v)=>L(d*Math.cos(g*Pe/u),c+v*f,d*Math.sin(g*Pe/u));t.poly([m(A,0),m(A,1),m(A+1,1),m(A+1,0)],p),t.poly([L(0,c+f,0),m(A+1,1),m(A,1)],p)}}let l=e==="rail"||e==="lance"?.034:e==="flak"||e==="ion"?.032:.031;if(h(-.022,l,.009,3159612),h(-.013,l*.9,.005,i),h(-.008,l*.82,.003,1382686),r.family===2){let c=r.color.clone().lerp(a,.35).multiplyScalar(1.3),d=3486790,f=e==="rail";for(let p=0;p<6;p++){let u=(p+.5)*Pe/6,A=Math.cos(u)*.024-.004,m=Math.sin(u)*.026;t.loft([[A-.008,-.003,m,.014,.01],[A,.004+.003*(p%2),m,.024,.014],[A+.008,0,m,.012,.008]],p%2?d:i,.5,6)}h(-.004,.017,.004,c,8),n.loft([[-.02,0,0,.012,.02],[.004,0,0,.024,.034],[.034,0,0,.01,.022]],i,.5,6);for(let p of[-1,1]){let u=p*.0105;for(let A of[-1,1])n.loft([[.006,A*.005,u,.006,.007],[.034,A*.0068,u,.0074,.009],[o-(A>0?0:.012),A*.0042,u*.98,.0016,.002]],A>0?i:d,.5,5);if(n.loft([[.02,0,u,.004,.004],[o*.6,0,u,.0062,.0062],[o-.004,0,u,.0022,.0022]],c,.5,6),f)for(let A=0;A<3;A++)n.loft([[.036+A*.015,0,u,.018,.015],[.041+A*.015,0,u,.02,.017]],A%2?d:c,.5,6);e==="ion"&&n.loft([[o-.012,0,u,.004,.004],[o-.004,0,u,.011,.011],[o,0,u,.003,.003]],c,.5,6)}}else if(e==="rail"){t.box(-.016,-.001,0,.042,.022,.054,3159612,.45),t.box(-.02,.011,0,.028,.009,.042,i,.5);for(let c of[-1,1]){t.loft([[-.024,-.002,c*.024,.02,.01],[.008,.002,c*.024,.028,.012],[.02,-.002,c*.024,.016,.009]],i,.55,8);let d=c*.0105;n.box(.016,0,d,.042,.018,.013,3159612,.4),n.box((o+.024)/2,.0045,d,o-.024,.0055,.0065,5988968,.3),n.box((o+.024)/2,-.0045,d,o-.024,.0055,.0065,5988968,.3),n.box((o+.024)/2,0,d,o-.028,.0032,.0036,a);for(let f=0;f<4;f++){let p=.038+f*.017;n.box(p,0,d,.005,.014,.012,f%2?8488325:a,.4)}}}else if(e==="flak"){h(-.005,.029,.013,i,10),h(.008,.021,.008,3159612,10),t.box(-.015,.018,0,.01,.011,.005,5988968),t.box(-.015,.022,0,.005,.004,.018,8488325),t.box(-.013,.022,0,.004,.003,.008,a.clone().multiplyScalar(.45));for(let c of[-1,1]){t.box(-.004,.002,c*.029,.024,.017,.012,3159612,.5);for(let d of[-.006,.006]){let f=c*.0095;n.tube(.014,d,f,.024,.009,1382686,8),n.tube((o+.018)/2,d,f,o-.018,.0056,3159612,8),n.tube(o-.003,d,f,.008,.008,5988968,8)}n.box(.014,0,c*.016,.016,.008,.004,a)}}else if(e==="lance"){t.loft([[-.032,-.002,0,.022,.042],[-.005,.008,0,.03,.05],[.024,-.002,0,.018,.032]],i,.48,10),t.box(-.014,.017,0,.032,.008,.02,10123342,.5),n.box(.016,0,0,.042,.022,.028,3159612,.48),n.tube(.038,0,0,.046,.011,a,10);for(let c of[-1,1]){let d=c*.0115;n.loft([[.018,0,d,.016,.008],[.056,0,d*.95,.011,.006],[o,0,d*.72,.006,.004]],10123342,.45,8),n.box(.052,0,d*.55,.058,.0035,.0035,a)}}else if(e==="ion"){h(-.006,.03,.015,i,12),h(.009,.022,.011,10123342,12),h(.02,.012,.006,a,12),n.tube(.014,0,0,.032,.024,3159612,12);for(let c=0;c<3;c++){let d=.024+c*.012,f=.025-c*.004;n.tube(d,0,0,.005,f,c===1?a:10123342,12)}for(let c of[-1,1]){let d=c*.011;n.tube(o*.62,0,d,o*.68,.0065,3159612,8),n.tube(o-.005,0,d,.01,.0095,a,8)}n.tube(o*.55,.011,0,o*.6,.006,5988968,8)}else if(e==="plasma"){t.loft([[-.028,-.002,0,.024,.052],[0,.006,0,.032,.056],[.018,-.002,0,.02,.042]],i,.5,10);for(let c of[-1,1]){t.box(-.006,.012,c*.022,.028,.007,.007,a);let d=c*.0105;n.tube(.014,0,d,.038,.016,1382686,10),n.tube(.03,0,d,.022,.017,10123342,10),n.tube((o+.032)/2,0,d,o-.032,.0095,3159612,10),n.tube(o-.007,0,d,.014,.013,i,10),n.tube(o-.001,0,d,.004,.009,a,10)}}else{t.box(-.014,.002,0,.036,.024,.054,i,.45),t.box(-.022,.012,0,.018,.009,.036,3159612,.5);for(let c of[-1,1]){t.loft([[-.022,-.002,c*.024,.02,.01],[.002,.001,c*.024,.032,.013],[.016,-.003,c*.024,.018,.009]],i,.6,8),t.box(-.014,.009,c*.021,.018,.004,.007,a);let d=c*.0097;n.tube(.012,0,d,.036,.015,1382686,10),n.tube(.026,0,d,.021,.016,8488325,10),n.tube((o+.032)/2,0,d,o-.032,.0085,3159612,10),n.tube(o-.006,0,d,.012,.012,5988968,10),n.tube(o,0,d,.003,.008,527376,10)}}for(let c of[-1,1])for(let d=0;d<10;d++){let f=p=>L(o,Math.cos((p+.5)*Pe/10),Math.sin((p+.5)*Pe/10));n.poly([L(o,0,0),f(d),f(d+1)],3159612,c<0?-91:-92)}return{...n.finish(),base:t.finish(),barrel:o,kind:e}}var qn=`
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
`;var rx=qn+`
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
}`,ur=qn+`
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
}`,Gc=ur.replace("float high=",`vec3 w=vec3(d.x*2.3,d.y*31.+curl*2.6,d.z*2.3)+offset;
  float shear=fbm(w*.8);
  stria=.54*fbm(vec3(d.x*2.7,d.y*44.+shear*4.2+curl*2.4,d.z*2.7)+offset)+.46*fbm(vec3(d.x*8.,d.y*118.+shear*11.,d.z*8.)+offset);
  float high=`).replace(".4+.2*sin(lat)+.13*sin(3.2*lat)+.4*(stria-.4)",".4+.13*sin(lat*.7+shear*2.)+.08*sin(2.3*lat+shear*3.)+.85*(stria-.45)").replace("stria*.9+.24*sin(lat*4.)+.4*clouds-.28","(stria-.36)*1.5+.12*sin(lat*1.3)+.22*(shear-.4)");if(Gc.length<ur.length+200)throw Error("Planet shader has changed");var Xn=`vec2 coord(vec3 d){return vec2(atan(d.x,-d.z)*.15915494,asin(clamp(d.y,-1.,1.))*.31830989)+.5;}
`;var Vc=`
varying vec3 ray;
uniform sampler2D deepMap, globe;
uniform vec3 sun,starColor,planet,tint,surface,cloud,ringN,moon,moonB;
uniform float size, dustBands, spin,seed,moonSize,ringWidth,biome;
uniform mat3 tilt;
uniform bool screenOutput;
`+Xn+`vec3 panorama(sampler2D map,vec2 uv){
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
}`;var ox=Vc.replace("vec3 bg=panorama(deepMap,uv);",`vec3 bg=panorama(deepMap,uv);
  bg=mix(vec3(dot(bg,vec3(.25,.45,.3))),bg,.6)*.74;`).replace("vec3 base=mix(sea,land,tex.r);","vec3 base=mix(sea,land,tex.r);base=mix(vec3(dot(base,vec3(.25,.6,.15))),base,.72);").replace("col+=tint*(.065*lit+","col+=mix(vec3(dot(tint,vec3(.25,.6,.15))),tint,.7)*(.065*lit+").replace("*(.52*exp(-abs(h-1.)*43.)+.14*exp(-abs(h-1.)*8.))","*(.4*exp(-abs(h-1.)*62.)+.07*exp(-abs(h-1.)*9.))");function pr(r,e=.38){let t=r.r*.2126+r.g*.7152+r.b*.0722;return r.lerp(new W(t*1.04,t,t*.95),e)}var dx=qn+`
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
}`;var fx=Xn+`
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
}`;var Bt=32,Yn=8,ux=`
precision highp sampler2D;
varying vec2 vUv;
uniform sampler2D depths;
uniform vec3 lo,hi,side[${Bt}],top[${Bt}],ahead[${Bt}];
uniform float layer,reach;
void main(){
  vec3 p=mix(lo,hi,vec3(vUv,layer));
  float open=0.;
  for(int i=0;i<${Bt};i++){
    vec2 at=vec2(dot(p,side[i]),dot(p,top[i]))/reach*.5+.5;
    vec2 tile=vec2(float(i%${Yn}),float(i/${Yn}));
    float seen=textureLod(depths,(tile+at)/vec2(${Yn}.,${Bt/Yn}.),0.).r;
    open+=smoothstep(-.012,.004,seen-(dot(p,ahead[i])/reach*.5+.5));
  }
  gl_FragColor=vec4(open/${Bt}.);
}`;function mr(r,e){let t=r.attributes.position.array,n=r.attributes.normal.array,i=r.attributes.zone.array,s=new Map,o=Math.cos(e),a=c=>Math.round(t[c*3]*8e3)+","+Math.round(t[c*3+1]*8e3)+","+Math.round(t[c*3+2]*8e3);Array.from(i,(c,d)=>c<0||c>31?null:a(d)).forEach((c,d)=>{if(c){let f=s.get(c);f?f.push(d):s.set(c,[d])}});let l=n.slice();for(let c of s.values())for(let d of c){let f=0,p=0,u=0;for(let m of c)n[d*3]*n[m*3]+n[d*3+1]*n[m*3+1]+n[d*3+2]*n[m*3+2]<o||(f+=n[m*3],p+=n[m*3+1],u+=n[m*3+2]);let A=Math.hypot(f,p,u)||1;l[d*3]=f/A,l[d*3+1]=p/A,l[d*3+2]=u/A}n.set(l),r.attributes.normal.needsUpdate=!0}var px=[new Oe(.3,.43,.86,.8),new Oe(.24,.46,.9,.76),new Oe(.6,.2,.8,.7)];var mx=Xn+`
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
`;var xx=Math.PI*(3-Math.sqrt(5));var Hc=`
attribute vec3 strike,origin,ink,tint,radii;
attribute vec4 wave,style;`,yx=Hc+`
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
}`;var Ix=[L(.625,.235,.28),L(.65,.3,.44),L(.63,.255,.38)],Lx=L(.625,.235,.395);var Bx=new Y,kx=L(),Nx=L();var Ox=L();var Jx=new Ze,Kx=L(),jx=L(),ev=L(),tv=L(),nv=L(),iv=L(),sv=L(),rv=L(1,0,0),ov=L(.46,0,0),av=new Y;var lv=L(),cv=L();var hv=new qt,dv=L();var qc=L(0,1,0),Xc=L(1,0,0),Yc=L(0,0,1),Qc=new Y,$c=new Y,Zc=new Y,fv=L(),uv=L(),pv=L(),mv=L(),Av=new Y;function Ar(r,e,t,n,i,s){i.copy(r.rot),e.y<0&&i.multiply(Qc.setFromAxisAngle(Xc,Math.PI)),i.multiply($c.setFromAxisAngle(qc,t)),s.copy(i).multiply(Zc.setFromAxisAngle(Yc,n))}var gv=new Y,xv=new Y;var pt=r=>`${Math.round(100*r)}%`,Jc={hammer:{name:"Hammer blow",icon:"driver",from:9,every:11,bite:.45,say:r=>`Every ${r.every} s it takes ${pt(r.bite)} of a whole hull from the toughest ship in your front row`,tip:"The back row is out of its reach while anyone stands in front. But a front without your big ship is weaker"},core:{name:"Dark core",icon:"gravity",from:8,every:10,share:.3,say:r=>`Every ${r.every} s a black hole takes ${pt(r.share)} of a whole hull from your flagship, and its shield`,tip:"Thrusters on your flagship take it clear of a part. Without them, win fast"},relay:{name:"Shield relay",icon:"shield",from:6,every:6,say:r=>`Every ${r.every} s all its shields are full again, while its repair ship lives`,tip:"Break through fast: a few great blows, not many small ones"},brood:{name:"Brood",icon:"bomber",from:6,every:9,say:r=>`Every ${r.every} s it launches two more wings of young bombers. They hit hard and die fast`,tip:"Flak and fighters shoot them down"},axe:{name:"Execution",icon:"lance",from:6,every:6,under:.45,say:r=>`Every ${r.every} s it destroys a ship of yours that has less than ${pt(r.under)} hull. Never the flagship`,tip:"Repair your ships before you meet it, the most damaged first"},mirror:{name:"Mirror hulls",icon:"prism",back:.35,say:r=>`Guns and beams that hit its ships take ${pt(r.back)} of the damage back`,tip:"Torpedoes, drones, arcs and wings are not thrown back"},frenzy:{name:"Feeding frenzy",icon:"loader",quick:1.6,feast:.08,say:r=>`Its ships fire ${pt(r.quick-1)} faster, and each of yours that falls gives its flagship ${pt(r.feast)} hull`,tip:"Keep your fleet together until here, then hit it with everything"},tide:{name:"Reinforcements",icon:"waves",from:9,every:9,many:3,say:r=>`Every ${r.every} s another ship jumps in to help it, ${r.many} in all`,tip:"Win before they are all there. Hit hard from the first second"},flash:{name:"Blinding light",icon:"day",from:6,every:9,still:3,bite:.02,say:r=>`Every ${r.every} s it blinds your front row. Those ships can not fire for ${r.still} s`,tip:"Your back row and your wings fire on. But a front without its best guns is weaker"},aegis:{name:"Royal guard",icon:"crown",takes:.6,say:r=>`While one of its battleships lives, all its other ships take ${pt(1-r.takes)} less damage`,tip:"Break the two battleships first. The rest is a court without a guard"}},ve=(r,e={})=>{let{say:t,...n}=Jc[r];return{key:r,...n,...e}};var Kc=[{key:"hammer",line:"It breaks the strongest first, and the rest give up by themselves.",acts:[ve("hammer")],weak:["medic","bombers"]},{key:"eclipse",line:"Nobody has seen its face. There is only a hole where the stars were.",acts:[ve("core")],anchor:.5,weak:["engines","repair"]},{key:"warden",line:"It has never lost a gate. It has never opened one either.",acts:[ve("relay")],weak:["driver","prism"]},{key:"leviathan",line:"Old, slow and full of young.",acts:[ve("brood")],weak:["flak","fighters"]},{key:"executioner",line:"It is patient. It waits until you bleed.",acts:[ve("axe")],weak:["cloak","driver"]},{key:"devourer",line:"It put out six suns. Yours is the next.",acts:[ve("mirror",{above:.66}),ve("core",{above:.33,below:.66,from:0,every:8}),ve("frenzy",{below:.33})],anchor:.5,weak:["medic","loader"]},{key:"harvester",line:"It takes what others leave behind. It is never alone for long.",acts:[ve("tide")],weak:["loader","bombers"]},{key:"mirage",line:"What you see is where it was.",acts:[ve("flash")],weak:["bombers","prism"]},{key:"regent",line:"The king is dead. It has not told anybody.",acts:[ve("aegis")],weak:["loader","driver"]},{key:"sovereign",line:"Every fleet that came here is still here.",acts:[ve("flash",{above:.66}),ve("hammer",{above:.33,below:.66,from:0,every:8}),ve("axe",{below:.33,from:1})],anchor:.5,weak:["bombers","loader"]}];var gr={carrier:{name:"Carriers",icon:"craft",hue:"#c79bff",of:["fighters","bombers","hangar","decoys","seekers","carrier","pathfinder"],at:[3,5],gives:[.15,.32],more:[7,.5],say:r=>`Wings have ${ue(r)} more hull and damage`,brief:r=>`wings ${ue(r)} stronger`},ion:{name:"Ion storm",icon:"ion",hue:"#7fd4ff",of:["ion","arc","stasis"],at:[2,3],gives:[.12,.22],more:[5,.3],say:r=>`Ion and arc hits slow a ship's guns by ${ue(r)} each, up to ${ue(xr+(sn()["ion.most"]??0))}, for ${vr+(sn().thaw??0)} s after the last`,brief:r=>`each ion hit slows guns ${ue(r)}`},wall:{name:"Shield wall",icon:"shield",hue:"#86a8ff",of:["shield","reflector"],at:[2,4],gives:[.08,.2],more:[6,.28],say:r=>`Shields that hold recharge ${ue(r)} every second`,brief:r=>`shields refill ${ue(r)} a second`},siege:{name:"Siege line",icon:"bomber",hue:"#ff9a5c",of:["bombers","torpedo","driver","busters","longshot"],at:[3,5],gives:[.3,.7],more:[7,1],say:r=>`Bombers, torpedoes and mass drivers hit ${sn()["siege.rank"]?"cruisers, ":""}battleships and flagships ${ue(r)} harder`,brief:r=>`${ue(r)} more damage to big ships`},pack:{name:"Wolf pack",icon:"fly",hue:"#ffd76a",of:["destroyer","engines","packlink"],at:[3,5],gives:[.35,.75],more:[7,1],say:r=>`Destroyers fire ${ue(r)} faster`,brief:r=>`destroyers fire ${ue(r)} faster`},crew:{name:"Engineers",icon:"wrench",hue:"#7fe3a1",of:["medic","repair","armour","control"],at:[3,5],gives:[.006,.014],more:[7,.022],say:r=>`Every ship mends ${ue(r)} of its hull each second`,brief:r=>`hulls mend ${ue(r)} a second`},ghost:{sealed:!0,name:"Ghost fleet",icon:"cloak",hue:"#e6e9ff",of:["cloak","lance","shard","swarm","scope"],at:[2,4],gives:[.15,.35],more:[6,.5],say:r=>`For the first ${es+(sn().dusk??0)} s of the battle your weapons hit ${ue(r)} harder`,brief:r=>`first ${es+(sn().dusk??0)} s ${ue(r)} harder`},line:{sealed:!0,name:"Broadside",icon:"gun",hue:"#ff9fd2",of:["battleship","rail","loader","plating","gundeck"],at:[4,6],gives:[.2,.45],more:[8,.62],say:r=>`The guns your ships are built with hit ${ue(r)} harder`,brief:r=>`ship guns ${ue(r)} harder`}},ue=r=>`${Math.round(r*1e3)/10}%`,xr=.5,vr=5,es=10,jc=Object.keys(gr),eh=()=>yr,yr={};var sn=()=>eh()??yr;var _r=3,bv={wings:{name:"Carrier command",icon:"craft",good:"Wings cost no command",bad:"Wings have 30% less hull"},ranks:{name:"Close ranks",icon:"cover",good:"Your front row takes 20% less damage",bad:"Your back row deals 20% less, except black holes"},hunters:{name:"Head hunters",icon:"elite",good:"Elites give two ship picks",bad:"One battle in three becomes an elite"},guns:{name:"All power to guns",icon:"hit",good:"Your weapons deal 20% more, except black holes",bad:"Your ships have 15% less hull"},strike:{name:"First strike",icon:"loader",good:"Your fleet fires 30% faster for the first 15\xA0s",bad:"It fires 10% slower after that"},yards:{name:"Salvage crews",icon:"wrench",good:"What falls comes back for free, ships at half hull",bad:"Upgrades cost 15% more"},full:{name:"All hands",icon:"loadouts",good:"Two more ships in every hand",bad:"No Redraw"},light:{name:"Light fleet",icon:"fly",good:"Destroyers get 30% more hull and damage, except black holes",bad:"Battleships cost 1 more command"},hold:{name:"Hold the line",icon:"shield",good:"Your flagship takes 25% less damage",bad:"Your fleet can not retreat"},quarter:{name:"No quarter",icon:"lance",good:"You hit ships with less than half their hull 35% harder",bad:"You hit all others 10% less"},raider:{name:"Privateers",icon:"trade",good:"Battles pay 50% more scrap",bad:"Repairs and rebuilding cost 50% more"},heavy:{name:"Few but heavy",icon:"armour",good:"4 more command",bad:"One card less in every hand"},charts:{name:"Old charts",icon:"rocks",good:"Mines, lightning and fire hurt your ships half as much",bad:"Repairs and rebuilding cost 25% more"},frontier:{name:"Frontier law",icon:"home",good:"Every system you hold pays 1 more scrap",bad:"Battles pay 15% less scrap"},wolves:{name:"Hunting party",icon:"fly",good:"Destroyers dodge 25% of shots",bad:"Your flagship has 15% less hull"},wave:{name:"First wave",icon:"craft",good:"Wings have 25% more hull and damage",bad:"Your ships deal 10% less, except black holes"},static:{name:"Static field",icon:"ion",good:"Ion, stasis and arc weapons deal 45% more",bad:"All others deal 10% less, except black holes"},bulwark:{name:"Bulwark",icon:"shield",good:"Shields are 40% stronger",bad:"Your ships have 10% less hull"},bombard:{name:"Bombardment",icon:"bomber",good:"Bombers, torpedoes and mass drivers deal 25% more",bad:"The guns of your ships deal 20% less"},haul:{name:"Long haul",icon:"wrench",good:"Repairs mend 60% more hull",bad:"Your weapons deal 10% less, except black holes"},behead:{name:"Cut the head",icon:"lance",good:"Your weapons hit flagships 25% harder, except black holes",bad:"They hit all other ships 10% less"},battle:{name:"Line of battle",icon:"gun",good:"Your front row fires 25% faster",bad:"Your wings deal 25% less"},deck:{own:!0,name:"Flight deck",icon:"hangar",good:"Wings deal 15% more, and come back for free when they fall",bad:"Battleships cost 1 more command"},iron:{own:!0,name:"Iron wall",icon:"armour",good:"Battleships cost 1 less command",bad:"Wings cost 1 more command"},shadow:{own:!0,name:"Silent running",icon:"cloak",good:`The enemy holds its fire for the first ${_r}\xA0s`,bad:"Your ships have 10% less hull"}};var ih=[[0,1,6],[2,3,7],[4,8],[5,9]],Tv=ih.length-1;var kt={flagship:{type:"ship",rank:4,name:"Flagship",cost:0,hp:620,dmg:22,every:1.9,slots:2,text:"It leads every battle. If it falls, the game is over."},destroyer:{type:"ship",rank:1,name:"Destroyer",cost:1,hp:155,dmg:9,every:1.45,slots:1,rarity:1,text:"Small, cheap and quick to fire."},cruiser:{type:"ship",rank:2,name:"Cruiser",cost:2,hp:340,dmg:18,every:1.7,slots:2,rarity:1,text:"Tough enough to hold the front."},battleship:{type:"ship",rank:3,name:"Battleship",cost:4,hp:760,dmg:40,every:2.1,slots:3,rarity:2,text:"Heavy guns, thick armour. Its flak kills fighters."},carrier:{type:"ship",rank:3,pic:"carrier",name:"Carrier",cost:3,hp:560,dmg:22,every:1.9,slots:2,rarity:2,deck:!0,text:"It has a hangar of its own: your wings start here and hit {n}% harder."},medic:{type:"ship",rank:1,pic:"m",name:"Repair ship",cost:2,hp:210,dmg:0,every:1,weld:50,per:2.5,slots:1,rarity:2,text:"Mends hurt ships next to it. If it survives, it saves one ship that fell."},fighters:{type:"wing",name:"Fighter wing",cost:1,craft:8,hp:32,dmg:5,every:.5,slots:1,rarity:1,text:"Hunts bombers with double damage."},bombers:{type:"wing",name:"Bomber wing",cost:2,craft:6,hp:44,dmg:28,every:1.7,slots:2,rarity:2,text:"Flies past the front to bomb the biggest ships."},shield:{type:"module",name:"Shield",rarity:1,tag:"+{n} shield",n:140,text:"Soaks up {n}. Ships next to it get {s} each.",gives:"Shield",tip:"It comes back after it breaks. Ion cannons burn it fast, torpedoes go past it.",fact:!0},armour:{type:"module",on:"any",name:"Armour",rarity:1,tag:"+{n}% hull",n:45,text:"{n}% more hull.",gives:"More hull",tip:"Gives most on a big ship in the front."},plating:{type:"module",name:"Plating",rarity:2,tag:"\u2212{n} a hit",n:11,text:"Every shot that hits the hull does {n} less damage, but at least a third. Black holes and boss attacks ignore it.",gives:"Off every hit",tip:"Shrugs off many small hits. One big blow hardly feels it.",fact:!0},engines:{type:"module",on:"any",name:"Thrusters",rarity:1,tag:"{n}% dodge",n:25,max:60,text:"Dodges {n}% of shots, not arcs or drones. Flagship: {n}% off black holes.",gives:"Dodge",tip:"Good on the ship that takes the hits. Bring it to the flagship when they have a black hole."},loader:{type:"module",on:"any",name:"Autoloader",rarity:2,tag:"+{n}% fire rate",n:40,text:"Every weapon on the ship fires {n}% faster.",gives:"Fire rate",tip:"Gives most on a ship with several weapons."},repair:{type:"module",name:"Repair crew",rarity:2,tag:"+{n} hull/s",n:22,text:"Mends {n} hull/s. Ships next to it: {s} each.",gives:"Hull per second",tip:"Pays off in a long battle. One big hit beats it."},hangar:{type:"module",name:"Hangar",rarity:2,tag:"wings hit +{n}%",n:35,text:"Your wings start here and hit {n}% harder.",gives:"Wing damage",tip:"Does nothing without fighters or bombers."},cloak:{type:"module",on:"any",name:"Cloak",rarity:3,tag:"ambush +{n}%",n:60,text:"Hides between shots and strikes {n}% harder. Arcs and drones find ships.",gives:"Ambush",tip:"Goes best with one slow, heavy weapon."},brain:{type:"module",name:"Battle brain",rarity:3,tag:"\u2212{n} command",n:2,step:1,max:3,text:"Runs the ship itself. It takes {n} less command.",gives:"Command saved",tip:"Best on a ship that costs a lot. Saves nothing on the flagship."},rail:{type:"module",weapon:"rail",name:"Rail gun",rarity:1,tag:"{n} every 2.7 s",n:26,every:2.7,text:"{n} damage every 2.7 seconds.",gives:"Damage",tip:"Steady fire at the ships in front."},ion:{type:"module",weapon:"ion",name:"Ion cannon",rarity:1,tag:"{n} every 2 s",n:15,every:2,text:"{n} damage every 2 seconds. Four times that against shields.",gives:"Damage",tip:"Bring it when they have shields."},torpedo:{type:"module",weapon:"missile",name:"Torpedoes",rarity:1,tag:"{n} every 5 s",n:46,every:5,text:"{n} damage every 5 seconds. Goes straight through shields.",gives:"Damage",tip:"Bring it when they hide behind shields."},flak:{type:"module",weapon:"flak",name:"Flak",rarity:1,tag:"kills fighters",n:20,every:1.1,text:"Shoots fighters and bombers out of the sky.",gives:"Damage",tip:"Bring it when they have wings. Without any it helps a little against ships."},lance:{type:"module",weapon:"lance",name:"Lance",rarity:2,tag:"{n} every 3.2 s",n:38,every:3.2,text:"{n} damage every 3.2 seconds, to the weakest ship in reach.",gives:"Damage",tip:"Finishes off ships that are already hurt."},driver:{type:"module",weapon:"driver",name:"Mass driver",rarity:2,tag:"{n} every 8.5 s",n:130,every:8.5,text:"Charges up, then hits for {n}. Every 8.5 seconds.",gives:"Damage",tip:"Goes well with a cloak, which makes the blow even harder."},arc:{type:"module",weapon:"arc",name:"Arc",rarity:2,tag:"{n} to 4 ships",n:32,every:6,text:"Lightning every 6 seconds. {n} damage to each of four ships.",gives:"Damage per ship",tip:"Never misses, and finds cloaked ships.",fact:!0},swarm:{type:"module",weapon:"swarm",name:"Drone swarm",rarity:3,tag:"{n} every 10 s",n:130,every:10,text:"36 drones every 10 seconds. {n} damage behind the front line.",gives:"Damage",tip:"Never misses, and finds cloaked ships.",fact:!0},prism:{type:"module",weapon:"prism",name:"Prism",rarity:3,tag:"{n} every 7 s",n:105,every:7,text:"{n} damage every 7 seconds. Double on shields.",gives:"Damage",tip:"Bring it when they have shields."},vortex:{type:"module",weapon:"vortex",name:"Plasma ring",rarity:3,tag:"{n} and half around",n:78,every:7.5,text:"{n} damage every 7.5 seconds, and half of it to every ship next to the target.",gives:"Damage",tip:"Best against a full front row. It is slow, so a ship that dodges gets away.",fact:!0},shard:{type:"module",weapon:"shard",name:"Needles",rarity:3,tag:"{n} every 9 s",n:108,every:9,text:"{n} damage every 9 seconds, and up to twice that the less hull the target has left.",gives:"Damage",tip:"They dig in where the hull is open already. Let other guns shoot first.",fact:!0},gravity:{type:"module",weapon:"gravity",name:"Black hole",rarity:3,tag:"{n}% of hull, once",n:35,max:60,once:!0,text:"Once per battle: swallows {n}% of what is left of the enemy flagship.",gives:"Of the hull",tip:"Goes through shields, and never kills on its own. It is slow: thrusters on the flagship get partly clear.",fact:!0},decoys:{type:"module",on:"wing",name:"Decoys",rarity:1,tag:"fools {n} shots",n:12,text:"The first {n} shots at the wing hit decoys instead.",gives:"Shots fooled",tip:"Bring them when flak or fighters wait for your wing.",fact:!0},seekers:{type:"module",on:"fighters",weapon:"missile",name:"Seekers",rarity:2,tag:"{n} every 5 s",n:34,every:5,text:"Fighters fire missiles for {n} every 5 seconds, past shields, at any ship.",gives:"Damage",tip:"Gives fighters a punch when there are no bombers to hunt."},busters:{type:"module",on:"bombers",name:"Siege bombs",rarity:2,tag:"+{n}% of hull",n:3,step:1,max:9,text:"Every bomb also tears off {n}% of the hull that is left.",gives:"Of the hull, per bomb",tip:"Best against a flagship or battleship with a lot of armour.",fact:!0},packlink:{type:"module",on:"destroyer",name:"Target link",rarity:2,tag:"+{n}% a destroyer",n:30,step:8,max:110,text:"Hits {n}% harder for every destroyer in the battle, itself too.",gives:"Damage per destroyer",tip:"With four destroyers in the battle it counts four times.",fact:!0},pathfinder:{type:"module",on:"fighters",name:"Pathfinders",rarity:2,tag:"bombers hit +{n}%",n:25,text:"While these fighters fly, your bombers hit {n}% harder.",gives:"Bomber damage",tip:"Bring bombers, and keep the fighters alive. It always counts for Carriers."},stasis:{type:"module",weapon:"ion",name:"Stasis beam",rarity:2,tag:"{n}, and stops guns",n:26,every:5,text:"{n} damage every 5 seconds, four times that against shields. The target holds its fire for 2 seconds.",gives:"Damage",tip:"A big gun that is stopped fires late. Several beams keep a ship quiet.",fact:!0},reflector:{type:"module",name:"Mirror shield",rarity:2,tag:"+{n} shield, hits back",n:160,text:"Soaks up {n}. The damage it stops is saved up and fired back as a beam at a ship that shoots at it.",gives:"Shield",tip:"Put it where they shoot, with shields beside it. Shields that refill give it more to throw back.",fact:!0},longshot:{type:"module",weapon:"missile",name:"Long torpedo",rarity:2,tag:"{n} every 10 s",n:45,every:10,text:"{n} damage every 10 seconds, past shields and past the front, at flagships and battleships.",gives:"Damage",tip:"The front does not stop it. It reaches the flagship from the first shot.",fact:!0},control:{type:"module",name:"Rescue crew",rarity:2,tag:"+{n}% at half hull",n:25,step:4,max:45,text:"Once, when half the hull it began with is gone, the crew brings back {n}% of a full hull. It never breaks up then.",gives:"Hull brought back",tip:"Best on a big ship in the front, and on the flagship. One hit that destroys the ship is too much for it.",fact:!0},scope:{type:"module",name:"Hunter scope",rarity:2,tag:"+{n}% to the hurt",n:30,text:"The ship hits ships that are already hurt {n}% harder.",gives:"Damage to hurt ships",tip:"Best on a ship with many guns. It does nothing to a shield, or to a hull that is whole."},gundeck:{type:"module",name:"Gun deck",rarity:2,tag:"own guns +{n}%",n:40,text:"The guns the ship is built with hit {n}% harder.",gives:"Own guns",tip:"Best on a battleship or the flagship. A Repair ship has no guns of its own."}};Object.defineProperty(kt,"freighter",{value:{type:"ship",guest:!0,rank:3,pic:"m",frame:1,name:"Freighter",cost:0,hp:100,dmg:0,every:1,slots:0,rarity:1,text:"It has no guns. Keep it alive."}});var R=(r,e,t,n)=>({family:r,light:e,line:t,power:n}),Fv=[{fights:[R(1,"#ff9b60","destroyer",1),R(1,"#ff9b60","destroyer+engines destroyer / destroyer+rail",1.22),R(2,"#ef86e8","cruiser+shield destroyer+rail",1.18),R(1,"#ff7654","cruiser+armour / destroyer+hangar / fighters bombers",1.03),R(2,"#a6f279","destroyer+plating destroyer+plating / destroyer+ion",1.02),R(1,"#ff9b60","cruiser+loader / destroyer+swarm / fighters",1.13)],elites:[R(1,"#ff6d5c","cruiser+armour+rail cruiser+shield+loader / / / torpedo",.86),R(2,"#ff6d5c","destroyer+shield destroyer+engines / cruiser+cloak+driver / / ion",.7),R(1,"#ff6d5c","cruiser+armour destroyer+engines destroyer+engines / destroyer+torpedo / bombers / shield",.8)],boss:R(2,"#ff7654","destroyer+shield battleship+armour+rail destroyer+flak / / / driver shield",.59)},{fights:[R(1,"#ffb46f","destroyer+ion destroyer",1),R(2,"#a6f279","cruiser+shield / destroyer+prism",1.08),R(1,"#ffb46f","cruiser+flak / destroyer+hangar / fighters bombers",1.07),R(2,"#ef86e8","cruiser+armour cruiser+armour / destroyer+lance",.82),R(2,"#ffb46f","destroyer+arc destroyer+arc / cruiser+shield",.95),R(1,"#ff9b60","cruiser+engines+rail / destroyer+torpedo / bombers",1.01)],elites:[R(1,"#ff6d5c","cruiser+shield+arc cruiser+armour / medic / / torpedo",.69),R(2,"#ff6d5c","cruiser+shield destroyer+engines / cruiser+cloak+lance / / ion",.68),R(1,"#ff6d5c","cruiser+armour+flak destroyer+stasis / medic / fighters bombers / rail",.73)],boss:R(1,"#ff7654","cruiser+armour battleship+shield+arc / destroyer+torpedo / fighters / ion shield",.56)},{fights:[R(1,"#8ff0d2","cruiser+engines+shield cruiser+engines+rail destroyer+flak / cruiser+torpedo+loader destroyer+ion / fighters+decoys / rail shield",1.09),R(1,"#ffb46f","cruiser+armour+engines cruiser+armour+engines cruiser+armour+loader / cruiser+arc+arc / / torpedo loader",1.18),R(2,"#a6f279","battleship+shield+armour+repair cruiser+shield+shield / cruiser+prism+loader medic+shield / / shield ion",.88),R(1,"#ff9b60","cruiser+flak+armour battleship+armour+flak / cruiser+hangar+swarm destroyer+hangar / fighters bombers+decoys bombers / hangar armour",1.04),R(2,"#8ff0d2","cruiser+plating+shield cruiser+plating+shield / cruiser+stasis+ion cruiser+stasis+ion / / shield ion",1.06),R(1,"#ff9b60","destroyer+engines destroyer+engines destroyer+engines destroyer+engines / destroyer+torpedo destroyer+torpedo destroyer+rail / fighters / engines loader",1.31)],elites:[R(2,"#ff6d5c","battleship+shield+lance+loader cruiser+shield+engines / cruiser+cloak+driver cruiser+cloak+driver / / prism shield",.85),R(1,"#ff6d5c","battleship+armour+repair+repair cruiser+repair+armour / medic+shield cruiser+swarm+loader medic+engines / / repair torpedo",.76),R(2,"#ff6d5c","battleship+reflector+shield+prism cruiser+reflector+shield / cruiser+ion+loader medic+shield / / reflector shield",.94)],boss:R(2,"#ff7654","cruiser+shield+armour battleship+shield+prism+loader battleship+shield+armour / cruiser+cloak+driver medic+shield cruiser+ion+loader / fighters+seekers / swarm shield",.66)},{fights:[R(1,"#c79bff","cruiser+engines+shield battleship+arc+arc+loader cruiser+engines+shield / cruiser+arc+loader medic / / arc shield",.98),R(2,"#a6f279","cruiser+shield+prism battleship+shield+shield+armour cruiser+shield+prism / cruiser+prism+cloak cruiser+ion+loader / / prism shield",.89),R(1,"#ffb46f","battleship+armour+flak+repair cruiser+armour+flak / cruiser+hangar+swarm cruiser+hangar+swarm / fighters+seekers bombers+busters bombers / swarm hangar",.99),R(2,"#ef86e8","battleship+armour+shield+repair battleship+armour+shield+repair cruiser+shield+armour / cruiser+lance+loader medic+shield / / repair lance",.72),R(1,"#ff9b60","battleship+plating+armour+driver cruiser+plating+rail / cruiser+driver+loader cruiser+driver+loader / / driver armour",.99),R(2,"#8ff0d2","cruiser+cloak+ion cruiser+cloak+ion / cruiser+cloak+lance cruiser+cloak+lance medic / / cloak prism",1.07)],elites:[R(2,"#ff6d5c","battleship+shield+cloak+driver battleship+shield+cloak+driver / medic+shield cruiser+lance+loader / / prism ion",1.01),R(1,"#ff6d5c","battleship+armour+repair+engines cruiser+armour+shield / cruiser+gravity+loader medic+shield cruiser+torpedo+loader / bombers+cloak / armour repair",.97),R(2,"#ff6d5c","battleship+stasis+shield+ion cruiser+stasis+shield cruiser+stasis+shield / cruiser+arc+loader medic+shield / / stasis arc",.88)],boss:R(1,"#ff7654","cruiser+armour+engines battleship+shield+arc+loader battleship+armour+repair+flak / cruiser+swarm+loader medic+shield cruiser+torpedo+loader / bombers+armour / flak shield",.84)},{fights:[R(2,"#d6e6f5","battleship+armour+shield+rail cruiser+shield+engines cruiser+shield+engines / cruiser+driver+cloak medic+shield / / lance shield",.9),R(1,"#ffb46f","cruiser+engines+cloak battleship+engines+cloak+driver cruiser+engines+cloak / cruiser+torpedo+cloak cruiser+torpedo+cloak / / driver engines",1.06),R(2,"#a6f279","battleship+shield+prism+loader battleship+shield+prism+loader / cruiser+shield+ion medic+shield cruiser+shield+ion / / prism shield",.88),R(1,"#ff9b60","cruiser+flak+armour battleship+armour+flak+repair cruiser+flak+armour / cruiser+hangar+swarm cruiser+hangar+hangar / fighters+decoys bombers+cloak bombers+busters / hangar swarm",.89),R(1,"#ffb46f","battleship+armour+repair+control battleship+armour+repair+control / medic+shield medic+shield cruiser+repair+shield / / repair armour",.91),R(2,"#ef86e8","cruiser+shield+shard battleship+shield+shard+loader cruiser+shield+shard / cruiser+shard+loader medic / / shard shield",.97)],elites:[R(2,"#ff6d5c","battleship+shield+armour+repair battleship+shield+armour+repair cruiser+shield+prism / medic+shield cruiser+lance+loader cruiser+lance+loader / / shield prism",.69),R(1,"#ff6d5c","battleship+engines+arc+loader battleship+engines+arc+loader / cruiser+swarm+loader medic+engines cruiser+swarm+loader / fighters+seekers bombers+decoys / torpedo engines",.91),R(1,"#ff6d5c","battleship+armour+flak+driver cruiser+engines+driver battleship+armour+flak+driver / medic+shield cruiser+driver+loader / bombers+busters / driver armour",.83)],boss:R(2,"#ff7654","cruiser+shield+armour battleship+shield+lance+loader battleship+shield+armour+repair cruiser+shield+ion / cruiser+cloak+driver medic+shield cruiser+cloak+driver / fighters+cloak / prism shield",.62)},{fights:[R(1,"#ff9b60","cruiser+arc+shield battleship+arc+arc+loader battleship+armour+shield+repair / cruiser+arc+loader medic+shield / / ion arc",.82),R(2,"#c79bff","battleship+shield+cloak+driver cruiser+shield+cloak battleship+shield+cloak+driver / cruiser+prism+loader medic+shield / / lance shield",.82),R(1,"#ffb46f","battleship+armour+flak+repair battleship+armour+flak+swarm / cruiser+hangar+swarm medic+shield cruiser+hangar+swarm / fighters+decoys bombers+cloak bombers+busters+engines / swarm hangar",.79),R(2,"#ef86e8","cruiser+shield+armour battleship+armour+shield+repair battleship+armour+shield+repair cruiser+shield+armour / cruiser+lance+loader medic+repair / / repair shield",.77),R(2,"#a6f279","battleship+reflector+shield+repair battleship+reflector+shield+repair / cruiser+prism+loader medic+shield cruiser+prism+loader / / reflector prism",.66),R(1,"#ff9b60","cruiser+engines+torpedo cruiser+engines+torpedo cruiser+engines+torpedo / cruiser+torpedo+loader cruiser+torpedo+loader medic / bombers+cloak bombers+cloak / torpedo engines",1.08)],elites:[R(2,"#ff6d5c","battleship+shield+prism+loader battleship+shield+armour+repair cruiser+shield+prism / cruiser+cloak+driver medic+shield cruiser+cloak+driver / / prism loader",.7),R(1,"#ff6d5c","battleship+armour+engines+repair battleship+armour+engines+arc cruiser+shield+swarm / cruiser+gravity+loader medic+shield cruiser+torpedo+loader / bombers+busters bombers+decoys / armour repair",.82),R(1,"#ff6d5c","battleship+vortex+shield+armour battleship+armour+shield+repair / cruiser+vortex+loader medic+shield cruiser+vortex+loader / fighters / vortex shield",.76)],boss:R(1,"#ff7654","cruiser+armour+shield battleship+shield+arc+loader battleship+armour+repair+flak cruiser+armour+shield / cruiser+swarm+loader medic+shield cruiser+torpedo+loader / bombers+cloak+busters / swarm shield",.72)},{fights:[R(1,"#ffcf6b","destroyer",1),R(1,"#ffcf6b","destroyer+cloak destroyer / destroyer+torpedo",1.31),R(2,"#a6f279","cruiser+plating destroyer+rail",1.12),R(1,"#ff9b60","destroyer+shield destroyer+shield / destroyer+hangar / bombers",1.02),R(2,"#ef86e8","cruiser+armour / medic destroyer+ion",.91),R(1,"#ffb46f","destroyer+loader destroyer+loader / destroyer+rail / fighters",1.08)],elites:[R(2,"#ff6d5c","cruiser+shield+ion cruiser+armour / destroyer+lance / / shield",.73),R(1,"#ff6d5c","cruiser+engines+rail destroyer+shield / cruiser+torpedo / fighters / loader",.75),R(1,"#ff6d5c","cruiser+armour+plating destroyer+shield / medic cruiser+driver / / armour",.59)],boss:{...R(1,"#ff7654","battleship+armour+rail destroyer+shield / destroyer+torpedo / / torpedo shield",.52),late:"destroyer+rail destroyer+shield / cruiser+torpedo"}},{fights:[R(2,"#ffb0d6","cruiser+shield+reflector cruiser+shield+reflector destroyer+ion / cruiser+prism+loader medic / / shield prism",.89),R(1,"#ffb46f","cruiser+engines+driver cruiser+engines+driver / cruiser+torpedo+loader destroyer+engines / fighters / driver engines",1.22),R(2,"#a6f279","cruiser+cloak+lance cruiser+shield+armour / cruiser+cloak+lance medic+shield / / cloak lance",1.03),R(1,"#ff9b60","cruiser+hangar+swarm cruiser+armour+flak / destroyer+hangar destroyer+hangar / fighters+decoys bombers+decoys / swarm hangar",1.43),R(2,"#ef86e8","cruiser+stasis+shield cruiser+arc+shield cruiser+arc+shield / cruiser+ion+loader medic / / arc ion",.9),R(1,"#ffb46f","battleship+armour+repair+flak cruiser+armour+rail / cruiser+rail+loader cruiser+rail+loader medic / / rail armour",.86)],elites:[R(2,"#ff6d5c","battleship+shield+reflector+prism cruiser+shield+lance / cruiser+lance+loader medic+shield / / shield prism",.87),R(2,"#ff6d5c","battleship+cloak+driver+shield cruiser+cloak+driver / cruiser+cloak+driver medic+shield / / cloak driver",.74),R(1,"#ff6d5c","battleship+armour+arc+loader cruiser+engines+arc / cruiser+swarm+loader medic+engines / bombers+cloak / arc repair",.95)],boss:R(2,"#ff7654","cruiser+shield+cloak battleship+shield+prism+loader battleship+shield+reflector+armour / cruiser+cloak+lance medic+shield cruiser+prism+loader / fighters / prism shield",.59)},{fights:[R(1,"#ffb46f","battleship+armour+plating+rail battleship+armour+plating+rail / cruiser+driver+loader medic+shield / / armour driver",.91),R(1,"#ff9b60","cruiser+armour+plating cruiser+armour+plating cruiser+armour+plating cruiser+armour+plating / cruiser+rail+loader medic+shield cruiser+rail+loader / / repair armour",.9),R(2,"#a6f279","cruiser+cloak+driver battleship+shield+armour+repair cruiser+cloak+driver / cruiser+cloak+torpedo medic+shield / fighters+cloak / cloak driver",.8),R(2,"#ef86e8","battleship+stasis+shield+arc cruiser+shield+arc cruiser+shield+arc / cruiser+ion+loader medic+shield cruiser+ion+loader / / stasis arc",.86),R(1,"#ffb46f","battleship+armour+flak+hangar cruiser+armour+flak / cruiser+hangar+swarm medic+shield cruiser+hangar+swarm / bombers+busters bombers+busters fighters+seekers / hangar swarm",.91),R(1,"#ff9b60","battleship+armour+shield+repair cruiser+shield+rail battleship+armour+shield+repair / cruiser+torpedo+loader medic+repair cruiser+torpedo+loader / / shield torpedo",.77)],elites:[R(1,"#ff6d5c","battleship+armour+plating+repair battleship+armour+plating+driver / cruiser+driver+loader medic+shield cruiser+driver+loader / / driver repair",.7),R(2,"#ff6d5c","battleship+shield+shard+loader battleship+shield+shard+loader / cruiser+prism+loader medic+shield cruiser+prism+loader / / shard shield",.81),R(1,"#ff6d5c","cruiser+engines+shield battleship+armour+repair+engines cruiser+engines+shield / cruiser+gravity+loader medic+shield cruiser+swarm+loader / bombers+armour / torpedo armour",.96)],boss:R(1,"#ff7654","cruiser+armour+shield battleship+armour+shield+repair battleship+armour+shield+repair cruiser+armour+shield / cruiser+driver+loader medic+shield cruiser+arc+loader / fighters / rail shield",.66)},{fights:[R(2,"#ffe7a8","battleship+shield+reflector+armour battleship+shield+reflector+armour / cruiser+lance+loader medic+shield cruiser+lance+loader / / lance shield",.75),R(1,"#ffb46f","cruiser+engines+rail battleship+engines+rail+loader cruiser+engines+rail / cruiser+torpedo+loader medic+engines / fighters+seekers fighters+seekers / engines loader",1.04),R(2,"#a6f279","battleship+shield+prism+shard battleship+shield+prism+shard / cruiser+prism+loader medic+shield cruiser+shard+loader / / prism shard",.78),R(1,"#ff9b60","battleship+armour+repair+control battleship+armour+repair+control cruiser+armour+shield / medic+shield cruiser+arc+loader medic+shield / / arc repair",.77),R(1,"#ffb46f","battleship+armour+flak+hangar battleship+armour+flak+swarm / cruiser+hangar+swarm medic+shield cruiser+hangar+swarm / fighters+decoys bombers+cloak bombers+busters / swarm hangar",.84),R(2,"#ef86e8","cruiser+cloak+driver battleship+cloak+driver+shield battleship+cloak+driver+shield / cruiser+cloak+lance medic+shield cruiser+cloak+lance / / cloak lance",.77)],elites:[R(1,"#ff6d5c","battleship+armour+driver+loader battleship+armour+driver+loader cruiser+armour+shield / cruiser+torpedo+loader medic+shield cruiser+torpedo+loader / / driver torpedo",.8),R(2,"#ff6d5c","battleship+shield+reflector+prism battleship+shield+armour+repair cruiser+shield+prism / cruiser+shard+loader medic+shield cruiser+shard+loader / / reflector shard",.71),R(1,"#ff6d5c","battleship+armour+flak+repair battleship+arc+arc+loader cruiser+engines+shield / cruiser+gravity+loader medic+shield cruiser+arc+loader / bombers+cloak bombers+busters / arc armour",.77)],boss:R(2,"#ff7654","cruiser+shield+armour battleship+shield+reflector+prism battleship+shield+armour+repair cruiser+shield+armour / cruiser+lance+loader medic+shield cruiser+shard+loader / fighters+cloak / lance shield",.62)}];var Gv=L(),Vv=L(-.24,.963,.12).normalize();var vy={at:.5,each:1/3};var yy=Object.keys(kt);var ts=[1.9,40,68,112,172];function rh(r){let e={position:[],normal:[],color:[],nozzle:[],zone:[],tear:[]},t=L(),n=L(),i=0;for(let s of[!1,!0]){for(let{geo:o,at:a,rot:h,gun:l=0,home:c=0,end:d=1/0}of r){let f=o.attributes,p=f.zone.array;for(let u=0;u<p.length;u++)p[u]<0||(p[u]>31||u>=d)!==s||(t.fromBufferAttribute(f.position,u),n.fromBufferAttribute(f.normal,u),a&&(t.applyQuaternion(h).add(a),n.applyQuaternion(h)),e.position.push(t.x,t.y,t.z),e.normal.push(n.x,n.y,n.z),e.color.push(f.color.getX(u),f.color.getY(u),f.color.getZ(u)),e.nozzle.push(f.nozzle.getX(u),f.nozzle.getY(u)),e.zone.push(l?c:p[u]),l?e.tear.push(l,0,0,0):e.tear.push(f.tear.getX(u),f.tear.getY(u),f.tear.getZ(u),f.tear.getW(u)))}s||(i=e.zone.length)}return{position:new Float32Array(e.position),normal:Int8Array.from(e.normal,s=>Math.round(s*127)),color:new Float32Array(e.color),nozzle:new Float32Array(e.nozzle),zone:Float32Array.from(e.zone),tear:new Float32Array(e.tear),skin:i}}var br="5-dock",ns=Ue(br),oh=[0,1].map(()=>({sweep:ns.range(.8,1.2),arm:ns.range(.88,1.08),fin:ns.range(.9,1.25)}));function Mr({kind:r,side:e,family:t,light:n}){let i=kt[r],s=i.rank??0,o=s&&$t({family:t},s),a={...oh[e],side:e,sign:1-e*2,family:t,light:n,color:pr(new W(n)),ships:[],wings:[]},l=hr({seed:br},a,s,!1,r==="bombers",s&&"small",i.pic==="m"||(i.pic??!1)),c=[{geo:l.geo,end:l.solids.at(-1).end}],d=new de;if(s){let f=dr(a),p={rot:new Y},u=Object.fromEntries([...new Set(f)].map(A=>[A,fr(a,A)]));t===1&&mr(l.geo,.95),l.mounts.forEach((A,m)=>{let g=L(...A),v=new Y,_=new Y,x=u[f[m]];Ar(p,g,-Math.sign(g.z*g.y)*.12,.105,v,_),c.push({geo:x.base.geo,at:g,rot:v,gun:m+1,home:st(o,g)},{geo:x.geo,at:g,rot:_,gun:m+1,home:st(o,g)})})}for(let f of l.solids)d.union(f.box);return{...rh(c),low:d.min.toArray(),high:d.max.toArray(),engines:l.engines.map(({x:f,y:p,z:u,size:A})=>({x:f,y:p,z:u,size:A})),edges:Float32Array.from((l.edges??[]).flatMap(({a:f,b:p,id:u,bit:A,normal:m})=>[f.x,f.y,f.z,p.x,p.y,p.z,u,A,m.x,m.y,m.z])),mounts:s?l.mounts:[],jets:l.thrusters.map(({x:f,y:p,z:u,dx:A,dy:m,dz:g})=>({x:f,y:p,z:u,dx:A,dy:m,dz:g})),length:s?ts[s]:ts[0]*(r==="bombers"?1.38:1)}}onmessage=({data:{id:r,...e}})=>{let t=Mr(e);postMessage({id:r,hull:t},[t.position.buffer,t.normal.buffer,t.color.buffer,t.nozzle.buffer,t.zone.buffer,t.tear.buffer,t.edges.buffer])};
